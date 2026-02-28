// ═══════════════════════════════════════════════════════════
// SmartSave.io — Backend Server (Express + yt-dlp)
// ═══════════════════════════════════════════════════════════

import express from 'express';
import cors from 'cors';
import { execFile, spawn } from 'child_process';
import { promisify } from 'util';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';
import os from 'os';
import crypto from 'crypto';

const execFileAsync = promisify(execFile);
const __dirname = path.dirname(fileURLToPath(import.meta.url));

const app = express();
const PORT = process.env.PORT || 3001;

// ── yt-dlp + ffmpeg binary paths ──
// Render Linux containers might return 'linux', but we can also just check if we are in '/app' (our Docker WORKDIR)
const isLinux = os.platform() === 'linux' || __dirname.includes('/app');
const YT_DLP_PATH = isLinux ? '/usr/local/bin/yt-dlp' : path.join(__dirname, 'bin', 'yt-dlp.exe');
const FFMPEG_DIR = isLinux ? '/usr/bin' : path.join(__dirname, 'bin');

// ── Background Download Jobs ──
const downloadJobs = new Map();

// Cleanup stale jobs every hour
setInterval(() => {
    const now = Date.now();
    for (const [jobId, job] of downloadJobs.entries()) {
        if (now - job.createdAt > 3600 * 1000) {
            try { fs.rmSync(job.tmpDir, { recursive: true, force: true }); } catch (e) { }
            downloadJobs.delete(jobId);
        }
    }
}, 3600 * 1000);

// ── Middleware ──
// Allow frontend from localhost (dev) or vercel.app (production)
app.use(cors({
    origin: ['http://localhost:5173', 'http://127.0.0.1:5173', /\.vercel\.app$/],
    methods: ['GET', 'POST']
}));
app.use(express.json());

// ── Rate limiting (simple in-memory) ──
const requestCounts = new Map();
const RATE_LIMIT = 20;
const RATE_WINDOW = 60 * 1000;

function rateLimit(req, res, next) {
    const ip = req.ip || req.connection.remoteAddress;
    const now = Date.now();
    const entry = requestCounts.get(ip);

    if (!entry || now - entry.start > RATE_WINDOW) {
        requestCounts.set(ip, { count: 1, start: now });
        return next();
    }

    if (entry.count >= RATE_LIMIT) {
        return res.status(429).json({
            error: 'Too many requests. Please wait a moment and try again.',
            retryAfter: Math.ceil((entry.start + RATE_WINDOW - now) / 1000)
        });
    }

    entry.count++;
    next();
}

// ── URL Validation ──
function isValidUrl(str) {
    try {
        const url = new URL(str);
        return ['http:', 'https:'].includes(url.protocol);
    } catch {
        return false;
    }
}

// ── Check yt-dlp exists ──
function checkYtDlp() {
    if (fs.existsSync(YT_DLP_PATH)) {
        return true;
    }

    console.error('');
    console.error('═══════════════════════════════════════════════════');
    console.error(`  yt-dlp NOT FOUND at: ${YT_DLP_PATH}`);
    console.error('═══════════════════════════════════════════════════');
    console.error('');
    return false;
}

// ═════════════════════════════════════════════════════════
// API: Get media info — returns ALL formats
// ═════════════════════════════════════════════════════════
app.post('/api/info', rateLimit, async (req, res) => {
    const { url } = req.body;

    if (!url || !isValidUrl(url)) {
        return res.status(400).json({ error: 'Please provide a valid URL.' });
    }

    if (!checkYtDlp()) {
        return res.status(500).json({ error: 'Server not configured. yt-dlp binary is missing.' });
    }

    try {
        const { stdout } = await execFileAsync(YT_DLP_PATH, [
            '--dump-json',
            '--no-download',
            '--no-warnings',
            '--no-playlist',
            '--ffmpeg-location', FFMPEG_DIR,
            url
        ], { timeout: 30000, maxBuffer: 10 * 1024 * 1024 });

        const info = JSON.parse(stdout);

        // ── Build ALL video qualities (including video-only with auto-merge) ──
        const videoFormats = [];
        const audioFormats = [];
        const seenVideoHeights = new Set();
        const seenAudio = new Set();

        if (info.formats) {
            // First pass: collect all video formats
            for (const f of info.formats) {
                if (!f.url) continue;

                const hasVideo = f.vcodec && f.vcodec !== 'none';
                const hasAudio = f.acodec && f.acodec !== 'none';
                const ext = (f.ext || 'mp4').toUpperCase();
                const size = f.filesize || f.filesize_approx || null;
                const note = f.format_note || '';

                // ANY format with video (we'll auto-merge audio if needed)
                if (hasVideo) {
                    const height = f.height || 0;
                    const key = `${height}p`;

                    // Keep best format per resolution (prefer combined, then highest bitrate)
                    if (!seenVideoHeights.has(key) && height > 0) {
                        seenVideoHeights.add(key);
                        videoFormats.push({
                            type: 'video',
                            // If video-only, use merge format: "videoId+bestaudio"
                            format_id: hasAudio ? f.format_id : `${f.format_id}+bestaudio`,
                            ext: f.ext || 'mp4',
                            quality: key,
                            height: height,
                            fps: f.fps || null,
                            filesize: size,
                            label: `${ext} — ${key}${f.fps && f.fps > 30 ? ' ' + f.fps + 'fps' : ''}`,
                            note: note,
                            hasAudio: true
                        });
                    }
                }
                // Audio only
                else if (hasAudio && !hasVideo) {
                    const abr = f.abr || f.tbr || 0;
                    const key = `audio-${Math.round(abr)}-${f.ext}`;

                    if (!seenAudio.has(key) && abr > 0) {
                        seenAudio.add(key);
                        audioFormats.push({
                            type: 'audio',
                            format_id: f.format_id,
                            ext: f.ext || 'mp3',
                            quality: `${Math.round(abr)}kbps`,
                            abr: Math.round(abr),
                            filesize: size,
                            label: `${ext} — ${Math.round(abr)}kbps`,
                            note: note,
                            hasAudio: true
                        });
                    }
                }
            }
        }

        // Sort video by height descending, audio by bitrate descending
        videoFormats.sort((a, b) => b.height - a.height);
        audioFormats.sort((a, b) => b.abr - a.abr);

        // Add "Best Quality" auto-merged at top of video list
        videoFormats.unshift({
            type: 'video',
            format_id: 'bestvideo+bestaudio/best',
            ext: 'mp4',
            quality: 'Best',
            height: info.height || 9999,
            filesize: null,
            label: '🌟 Best Quality (auto-merged)',
            note: 'Highest video + audio combined',
            hasAudio: true,
            isBest: true
        });

        const platform = detectPlatform(url);

        res.json({
            success: true,
            data: {
                title: info.title || 'Untitled',
                thumbnail: info.thumbnail || null,
                duration: info.duration || 0,
                uploader: info.uploader || info.channel || 'Unknown',
                platform: platform,
                width: info.width || null,
                height: info.height || null,
                videoFormats: videoFormats,
                audioFormats: audioFormats
            }
        });

    } catch (err) {
        console.error('yt-dlp error:', err.message);

        if (err.message.includes('timeout')) {
            return res.status(408).json({ error: 'Request timed out. Please try again.' });
        }
        if (err.stderr && err.stderr.includes('Unsupported URL')) {
            return res.status(400).json({ error: 'This URL is not supported.' });
        }

        res.status(500).json({
            error: 'Could not process this URL. It may be unsupported or the content may be private.'
        });
    }
});

// ═════════════════════════════════════════════════════════
// API: Prepare Download (Starts Background Job)
// ═════════════════════════════════════════════════════════
app.get('/api/prepare-download', rateLimit, (req, res) => {
    const { url, format_id } = req.query;

    if (!url || !isValidUrl(url)) {
        return res.status(400).json({ error: 'Please provide a valid URL.' });
    }
    if (!checkYtDlp()) {
        return res.status(500).json({ error: 'Server not configured.' });
    }

    const jobId = crypto.randomBytes(8).toString('hex');
    const tmpDir = path.join(os.tmpdir(), 'smartsave_' + jobId);
    fs.mkdirSync(tmpDir, { recursive: true });

    const outputTemplate = path.join(tmpDir, '%(title)s.%(ext)s');

    // Store job state
    downloadJobs.set(jobId, {
        status: 'processing',
        createdAt: Date.now(),
        tmpDir: tmpDir,
        file: null,
        error: null
    });

    res.json({ success: true, jobId: jobId });

    console.log(`[Job ${jobId}] Starting: format=${format_id || 'best'}, url=${url}`);

    // Spawn yt-dlp in background
    const args = [
        '-f', format_id || 'best',
        '--no-warnings',
        '--no-playlist',
        '--merge-output-format', 'mp4',
        '--ffmpeg-location', FFMPEG_DIR,
        '-o', outputTemplate,
        url
    ];

    const ytdlp = spawn(YT_DLP_PATH, args);
    let stderrData = '';

    ytdlp.stderr.on('data', (data) => {
        stderrData += data.toString();
        const output = data.toString().trim();
        // Extract progress if needed in future
    });

    ytdlp.on('close', (code) => {
        const job = downloadJobs.get(jobId);
        if (!job) return;

        if (code === 0) {
            try {
                const files = fs.readdirSync(tmpDir);
                if (files.length > 0) {
                    job.status = 'ready';
                    job.file = path.join(tmpDir, files[0]);
                    console.log(`[Job ${jobId}] Complete: ${files[0]}`);
                } else {
                    job.status = 'error';
                    job.error = 'No file found after processing.';
                }
            } catch (err) {
                job.status = 'error';
                job.error = err.message;
            }
        } else {
            console.error(`[Job ${jobId}] Error: ${stderrData}`);
            job.status = 'error';
            job.error = 'Download failed or URL unsupported.';
            try { fs.rmSync(tmpDir, { recursive: true, force: true }); } catch (e) { }
        }
    });

    ytdlp.on('error', (err) => {
        console.error(`[Job ${jobId}] Spawn Error:`, err);
        const job = downloadJobs.get(jobId);
        if (job) {
            job.status = 'error';
            job.error = err.message;
        }
    });
});

// ═════════════════════════════════════════════════════════
// API: Download Status
// ═════════════════════════════════════════════════════════
app.get('/api/download-status', (req, res) => {
    const { jobId } = req.query;
    const job = downloadJobs.get(jobId);

    if (!job) {
        return res.status(404).json({ error: 'Job not found or expired.' });
    }

    res.json({
        status: job.status,
        error: job.error
    });
});

// ═════════════════════════════════════════════════════════
// API: Fetch Finished Download
// ═════════════════════════════════════════════════════════
app.get('/api/download', (req, res) => {
    const { jobId } = req.query;
    const job = downloadJobs.get(jobId);

    if (!job || job.status !== 'ready' || !job.file) {
        return res.status(400).json({ error: 'Download not ready or expired.' });
    }

    const filename = path.basename(job.file).replace(/[<>:"|?*]/g, '_');
    const stat = fs.statSync(job.file);

    res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
    res.setHeader('Content-Type', 'application/octet-stream');
    res.setHeader('Content-Length', stat.size);

    const fileStream = fs.createReadStream(job.file);
    fileStream.pipe(res);

    fileStream.on('end', () => {
        // Cleanup after successful download
        try { fs.rmSync(job.tmpDir, { recursive: true, force: true }); } catch (e) { }
        downloadJobs.delete(jobId);
        console.log(`[Job ${jobId}] Downloaded by client and cleaned up.`);
    });

    fileStream.on('error', (err) => {
        console.error(`[Job ${jobId}] Stream error:`, err);
        try { fs.rmSync(job.tmpDir, { recursive: true, force: true }); } catch (e) { }
        downloadJobs.delete(jobId);
    });
});

// ═════════════════════════════════════════════════════════
// API: Health check
// ═════════════════════════════════════════════════════════
app.get('/api/health', (req, res) => {
    res.json({
        status: 'ok',
        ytDlpReady: checkYtDlp(),
        timestamp: new Date().toISOString()
    });
});

// ── Helpers ──
function detectPlatform(url) {
    const lower = url.toLowerCase();
    if (lower.includes('youtube') || lower.includes('youtu.be')) return 'YouTube';
    if (lower.includes('instagram')) return 'Instagram';
    if (lower.includes('twitter') || lower.includes('x.com')) return 'Twitter / X';
    if (lower.includes('facebook') || lower.includes('fb.')) return 'Facebook';
    if (lower.includes('pinterest')) return 'Pinterest';
    if (lower.includes('tiktok')) return 'TikTok';
    if (lower.includes('reddit')) return 'Reddit';
    if (lower.includes('vimeo')) return 'Vimeo';
    return 'Media';
}

// ── Start Server ──
app.listen(PORT, '0.0.0.0', () => {
    console.log('');
    console.log('═══════════════════════════════════════════════════');
    console.log(`  🚀  SmartSave.io API running on PORT ${PORT}`);
    console.log(`  🖥️  Environment: ${isLinux ? 'Linux (Render)' : 'Windows (Local)'}`);
    console.log('═══════════════════════════════════════════════════');

    if (checkYtDlp()) {
        console.log(`  ✅  yt-dlp binary found at: ${isLinux ? 'Global Path' : YT_DLP_PATH}`);
    } else {
        console.log(`  ❌  CRITICAL ERROR: yt-dlp binary missing at ${isLinux ? 'Global Path' : YT_DLP_PATH}`);
    }

    console.log('');
});
