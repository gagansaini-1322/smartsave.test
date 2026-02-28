(function(){const o=document.createElement("link").relList;if(o&&o.supports&&o.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))t(e);new MutationObserver(e=>{for(const i of e)if(i.type==="childList")for(const r of i.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&t(r)}).observe(document,{childList:!0,subtree:!0});function a(e){const i={};return e.integrity&&(i.integrity=e.integrity),e.referrerPolicy&&(i.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?i.credentials="include":e.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function t(e){if(e.ep)return;e.ep=!0;const i=a(e);fetch(e.href,i)}})();class v{constructor(o,a){this.routes=o,this.app=a,this.currentRoute=null,window.addEventListener("hashchange",()=>this.navigate()),window.addEventListener("load",()=>this.navigate())}getPath(){return window.location.hash.slice(1)||"/"}async navigate(){const o=this.getPath(),a=this.routes[o]||this.routes["/404"]||this.routes["/"],t=document.getElementById("progress-bar");t&&(t.classList.remove("active"),t.offsetWidth,t.classList.add("active")),this.currentRoute&&(this.app.style.opacity="0",this.app.style.transform="translateY(10px)",await this.wait(200));const e=await a();this.app.innerHTML=`<div class="page">${e}</div>`,this.currentRoute=o,this.app.style.transition="opacity 0.4s cubic-bezier(0.16, 1, 0.3, 1), transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)",this.app.style.opacity="1",this.app.style.transform="translateY(0)",document.querySelectorAll(".navbar__links a, .navbar__mobile-menu a").forEach(i=>{const r=i.getAttribute("href");i.classList.toggle("active",r===`#${o}`)}),window.scrollTo({top:0,behavior:"instant"}),this.initScrollReveal(),setTimeout(()=>{t&&t.classList.remove("active"),t.style.width="0%"},1e3),window.dispatchEvent(new CustomEvent("page-loaded",{detail:{path:o}}))}initScrollReveal(){const o=document.querySelectorAll(".reveal");if(!o.length)return;const a=new IntersectionObserver(t=>{t.forEach(e=>{e.isIntersecting&&(e.target.classList.add("visible"),a.unobserve(e.target))})},{threshold:.15,rootMargin:"0px 0px -40px 0px"});o.forEach(t=>a.observe(t))}wait(o){return new Promise(a=>setTimeout(a,o))}}function p(s){window.location.hash=s}function u(){const s=document.getElementById("navbar");s.innerHTML=`
    <div class="navbar">
      <a href="#/" class="navbar__logo">
        <div class="navbar__logo-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <path d="M12 5v10m0 0l-4-4m4 4l4-4M6 17h12"/>
          </svg>
        </div>
        <span>MediaGrab</span>
      </a>
      <div class="navbar__links">
        <a href="#/">Home</a>
        <a href="#/about">About</a>
        <a href="#/contact">Contact</a>
        <a href="#/privacy">Privacy</a>
      </div>
      <a href="#/" class="navbar__cta">Start Downloading</a>
      <button class="navbar__hamburger" id="hamburger-btn" aria-label="Menu">
        <span></span>
        <span></span>
        <span></span>
      </button>
    </div>
    <div class="navbar__mobile-menu" id="mobile-menu">
      <a href="#/">Home</a>
      <a href="#/about">About</a>
      <a href="#/contact">Contact</a>
      <a href="#/privacy">Privacy</a>
    </div>
  `;const o=document.getElementById("hamburger-btn"),a=document.getElementById("mobile-menu");o.addEventListener("click",()=>{o.classList.toggle("open"),a.classList.toggle("open")}),a.querySelectorAll("a").forEach(t=>{t.addEventListener("click",()=>{o.classList.remove("open"),a.classList.remove("open")})}),window.addEventListener("scroll",()=>{const t=s.querySelector(".navbar");window.scrollY>50?t.classList.add("scrolled"):t.classList.remove("scrolled")})}function h(){const s=document.getElementById("footer-root");s.innerHTML=`
    <div class="footer">
      <div class="container">
        <div class="footer__grid">
          <div class="footer__brand">
            <a href="#/" class="navbar__logo" style="margin-bottom: var(--space-2); display: inline-flex;">
              <div class="navbar__logo-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M12 5v10m0 0l-4-4m4 4l4-4M6 17h12"/>
                </svg>
              </div>
              <span>MediaGrab</span>
            </a>
            <p>The fastest way to download media from anywhere on the internet. No login, no hassle, just pure speed.</p>
          </div>
          <div class="footer__col">
            <h4 class="footer__col-title">Product</h4>
            <a href="#/">Downloader</a>
            <a href="#/about">How It Works</a>
            <a href="#">API Access</a>
            <a href="#">Pricing</a>
          </div>
          <div class="footer__col">
            <h4 class="footer__col-title">Company</h4>
            <a href="#/about">About Us</a>
            <a href="#/contact">Contact</a>
            <a href="#">Blog</a>
            <a href="#">Careers</a>
          </div>
          <div class="footer__col">
            <h4 class="footer__col-title">Legal</h4>
            <a href="#/privacy">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">DMCA</a>
            <a href="#">Cookie Policy</a>
          </div>
        </div>
        <div class="footer__bottom">
          <span>© 2026 MediaGrab. All rights reserved.</span>
          <div class="footer__social">
            <a href="#" aria-label="Twitter">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
            </a>
            <a href="#" aria-label="GitHub">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.161 22 16.416 22 12c0-5.523-4.477-10-10-10z"/></svg>
            </a>
            <a href="#" aria-label="Discord">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.317 4.37a19.791 19.791 0 00-4.885-1.515.074.074 0 00-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 00-5.487 0 12.64 12.64 0 00-.617-1.25.077.077 0 00-.079-.037A19.736 19.736 0 003.677 4.37a.07.07 0 00-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 00.031.057 19.9 19.9 0 005.993 3.03.078.078 0 00.084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 00-.041-.106 13.107 13.107 0 01-1.872-.892.077.077 0 01-.008-.128 10.2 10.2 0 00.372-.292.074.074 0 01.077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 01.078.01c.12.098.246.198.373.292a.077.077 0 01-.006.127 12.299 12.299 0 01-1.873.892.077.077 0 00-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 00.084.028 19.839 19.839 0 006.002-3.03.077.077 0 00.032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 00-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.095 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.095 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/></svg>
            </a>
          </div>
        </div>
      </div>
    </div>
  `}function m(){return setTimeout(()=>{const s=document.getElementById("hero-form");s&&s.addEventListener("submit",o=>{o.preventDefault();const t=document.getElementById("hero-url-input").value.trim();t&&(sessionStorage.setItem("downloadUrl",t),p("/download"))})},100),`
    <!-- Hero Section -->
    <section class="hero">
      <div class="hero__bg">
        <div class="hero__shape hero__shape--1"></div>
        <div class="hero__shape hero__shape--2"></div>
        <div class="hero__shape hero__shape--3"></div>
      </div>
      <div class="hero__content">
        <div class="hero__badge">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
          Free &middot; No Login Required
        </div>
        <h1 class="hero__title">
          <span class="hero__title-gradient">Download Anything.</span><br />
          Instantly.
        </h1>
        <p class="hero__desc">
          Paste any link from your favourite platform.<br />
          We'll handle the rest in seconds.
        </p>
        <form id="hero-form" class="hero__input-group">
          <input
            type="url"
            id="hero-url-input"
            class="hero__input"
            placeholder="Paste your link here — https://..."
            required
            autocomplete="off"
          />
          <button type="submit" class="hero__btn hero__btn--pulse">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14m0 0l-6-6m6 6l6-6"/></svg>
            Download
          </button>
        </form>
        <div class="hero__trust">
          <span class="hero__trust-item">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
            100% Free
          </span>
          <span class="hero__trust-item">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
            Private &amp; Secure
          </span>
          <span class="hero__trust-item">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
            Ultra Fast
          </span>
        </div>
      </div>
    </section>

    <!-- Features Section -->
    <section class="section section--center">
      <div class="container">
        <span class="section__label reveal">✦ Features</span>
        <h2 class="section__title reveal reveal-delay-1">Why Choose MediaGrab?</h2>
        <p class="section__subtitle reveal reveal-delay-2">Built for speed, privacy, and simplicity — everything you need, nothing you don't.</p>
        <div class="features-grid">
          <div class="feature-card reveal reveal-delay-1">
            <div class="feature-card__icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
              </svg>
            </div>
            <h3 class="feature-card__title">Lightning Fast</h3>
            <p class="feature-card__desc">Downloads begin instantly. Our optimized pipeline delivers files in seconds, not minutes.</p>
          </div>
          <div class="feature-card reveal reveal-delay-2">
            <div class="feature-card__icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
              </svg>
            </div>
            <h3 class="feature-card__title">Secure Downloads</h3>
            <p class="feature-card__desc">End-to-end encryption, no data stored. Your files are deleted immediately after download.</p>
          </div>
          <div class="feature-card reveal reveal-delay-3">
            <div class="feature-card__icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/>
              </svg>
            </div>
            <h3 class="feature-card__title">No Login Needed</h3>
            <p class="feature-card__desc">Start downloading right away — no account, no signup, no personal data required.</p>
          </div>
          <div class="feature-card reveal reveal-delay-4">
            <div class="feature-card__icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>
              </svg>
            </div>
            <h3 class="feature-card__title">HD Quality</h3>
            <p class="feature-card__desc">Download in the highest available quality — 4K, 1080p, 720p, or choose what suits you best.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Supported Platforms -->
    <section class="section section--center">
      <div class="container">
        <span class="section__label reveal">🌐 Platforms</span>
        <h2 class="section__title reveal reveal-delay-1">Supports Your Favourite Platforms</h2>
        <p class="section__subtitle reveal reveal-delay-2">From social media to video streaming — we've got you covered.</p>
        <div class="platforms-grid reveal">
          <div class="platform-logo">
            <div class="platform-logo__icon">
              <svg viewBox="0 0 24 24" fill="#E1306C"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
            </div>
            <span class="platform-logo__name">Instagram</span>
          </div>
          <div class="platform-logo">
            <div class="platform-logo__icon">
              <svg viewBox="0 0 24 24" fill="#FF0000"><path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
            </div>
            <span class="platform-logo__name">YouTube</span>
          </div>
          <div class="platform-logo">
            <div class="platform-logo__icon">
              <svg viewBox="0 0 24 24" fill="#1DA1F2"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
            </div>
            <span class="platform-logo__name">Twitter / X</span>
          </div>
          <div class="platform-logo">
            <div class="platform-logo__icon">
              <svg viewBox="0 0 24 24" fill="#1877F2"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
            </div>
            <span class="platform-logo__name">Facebook</span>
          </div>
          <div class="platform-logo">
            <div class="platform-logo__icon">
              <svg viewBox="0 0 24 24" fill="#E60023"><path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 01.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12.017 24c6.624 0 11.99-5.367 11.99-11.988C24.007 5.367 18.641 0 12.017 0z"/></svg>
            </div>
            <span class="platform-logo__name">Pinterest</span>
          </div>
        </div>
      </div>
    </section>

    <!-- How It Works -->
    <section class="section section--center">
      <div class="container">
        <span class="section__label reveal">🔄 Process</span>
        <h2 class="section__title reveal reveal-delay-1">How It Works</h2>
        <p class="section__subtitle reveal reveal-delay-2">Three simple steps to download any media. No complexity, no waiting.</p>
        <div class="timeline reveal">
          <div class="timeline-step">
            <div class="timeline-step__number"><span>1</span></div>
            <h3 class="timeline-step__title">Paste Link</h3>
            <p class="timeline-step__desc">Copy the URL of any supported media and paste it into the input field above.</p>
          </div>
          <div class="timeline-step">
            <div class="timeline-step__number"><span>2</span></div>
            <h3 class="timeline-step__title">Processing</h3>
            <p class="timeline-step__desc">We automatically detect the platform, analyse the content, and prepare your options.</p>
          </div>
          <div class="timeline-step">
            <div class="timeline-step__number"><span>3</span></div>
            <h3 class="timeline-step__title">Download</h3>
            <p class="timeline-step__desc">Choose your preferred quality and format, then download instantly to your device.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Banner -->
    <section class="section">
      <div class="container">
        <div class="cta-banner reveal">
          <div class="cta-banner__content">
            <h2 class="cta-banner__title">Ready to Download?</h2>
            <p class="cta-banner__desc">Join millions of users who trust MediaGrab for fast, free, and secure media downloads.</p>
            <a href="#/" class="cta-banner__btn" onclick="document.getElementById('hero-url-input')?.focus()">
              Start Now — It's Free
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  `}function g(){const s=sessionStorage.getItem("downloadUrl")||"https://example.com/media";function o(t){const e=t.toLowerCase();return e.includes("youtube")||e.includes("youtu.be")?{name:"YouTube",icon:"🎬"}:e.includes("instagram")?{name:"Instagram",icon:"📸"}:e.includes("twitter")||e.includes("x.com")?{name:"Twitter / X",icon:"🐦"}:e.includes("facebook")||e.includes("fb.")?{name:"Facebook",icon:"👤"}:e.includes("pinterest")?{name:"Pinterest",icon:"📌"}:e.includes("tiktok")?{name:"TikTok",icon:"🎵"}:{name:"Media",icon:"🔗"}}const a=o(s);return setTimeout(()=>f(a),300),`
    <div class="download-process">
      <div class="container--narrow" style="padding: var(--space-16) var(--space-4);">

        <!-- Step 1: Validating -->
        <div id="process-step-1" class="process-step active">
          <div class="process-loading">
            <div class="circular-loader" id="circular-loader">
              <svg width="120" height="120" viewBox="0 0 120 120">
                <defs>
                  <linearGradient id="loaderGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stop-color="#6366F1"/>
                    <stop offset="100%" stop-color="#A855F7"/>
                  </linearGradient>
                </defs>
                <circle class="circular-loader__track" cx="60" cy="60" r="54"/>
                <circle class="circular-loader__progress" id="loader-progress" cx="60" cy="60" r="54"/>
              </svg>
              <div class="circular-loader__text" id="loader-percent">0%</div>
            </div>
            <div class="process-loading__bar">
              <div class="process-loading__fill" id="loading-fill"></div>
            </div>
            <p class="process-loading__text" id="loading-text">
              <span>Initializing</span><span class="process-loading__dots"></span>
            </p>
            <p style="margin-top: var(--space-4); font-size: var(--font-sm); color: var(--text-muted);">
              ${a.icon} Detected: <strong style="color: var(--text-primary);">${a.name}</strong>
            </p>
          </div>
        </div>

        <!-- Step 2: Processing (Skeleton) -->
        <div id="process-step-2" class="process-step">
          <div style="text-align: center; margin-bottom: var(--space-8);">
            <h2 style="font-size: var(--font-2xl); font-weight: 800; margin-bottom: var(--space-2);">Preparing Your Download</h2>
            <p style="color: var(--text-secondary);">Analysing media and generating options…</p>
          </div>
          <div class="skeleton-cards">
            <div class="skeleton-card">
              <div class="skeleton-thumb"></div>
              <div class="skeleton-line"></div>
              <div class="skeleton-line"></div>
              <div class="skeleton-line" style="width: 40%;"></div>
            </div>
            <div class="skeleton-card" style="animation-delay: 0.3s;">
              <div class="skeleton-thumb"></div>
              <div class="skeleton-line"></div>
              <div class="skeleton-line"></div>
              <div class="skeleton-line" style="width: 55%;"></div>
            </div>
            <div class="skeleton-card" style="animation-delay: 0.6s;">
              <div class="skeleton-thumb"></div>
              <div class="skeleton-line"></div>
              <div class="skeleton-line"></div>
              <div class="skeleton-line" style="width: 35%;"></div>
            </div>
            <div class="skeleton-card" style="animation-delay: 0.9s;">
              <div class="skeleton-thumb"></div>
              <div class="skeleton-line"></div>
              <div class="skeleton-line"></div>
              <div class="skeleton-line" style="width: 65%;"></div>
            </div>
          </div>
        </div>

        <!-- Step 3: Results -->
        <div id="process-step-3" class="process-step">
          <div style="text-align: center; margin-bottom: var(--space-8);">
            <div class="success-check">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="50" stroke-dashoffset="0">
                <polyline points="20 6 9 17 4 12"/>
              </svg>
            </div>
            <h2 style="font-size: var(--font-2xl); font-weight: 800; margin-bottom: var(--space-2);">Ready to Download!</h2>
            <p style="color: var(--text-secondary);">Your media has been processed. Choose a format below.</p>
          </div>

          <!-- Preview -->
          <div class="result-preview">
            <div class="result-preview__media" id="media-preview">
              <div class="result-preview__play-btn">
                <svg viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"/></svg>
              </div>
            </div>
            <div class="result-preview__info">
              <div>
                <p class="result-preview__title" id="result-title">Sample Media Title</p>
                <div class="result-preview__meta">
                  <span>📐 1920×1080</span>
                  <span>⏱ 3:24</span>
                  <span>📁 48.2 MB</span>
                </div>
              </div>
              <span class="premium-badge">⚡ PRO</span>
            </div>
          </div>

          <!-- Download Options -->
          <h3 style="font-size: var(--font-lg); font-weight: 700; margin-bottom: var(--space-4);">Available Formats</h3>
          <div class="download-options" id="download-options">
            <div class="download-card">
              <div class="download-card__info">
                <span class="download-card__quality">MP4 — 1080p <span class="badge">HD</span></span>
                <span class="download-card__size">48.2 MB &middot; Best Quality</span>
              </div>
              <button class="download-card__btn" onclick="simulateDownload(this)">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14m0 0l-6-6m6 6l6-6"/></svg>
                Download
              </button>
            </div>
            <div class="download-card">
              <div class="download-card__info">
                <span class="download-card__quality">MP4 — 720p</span>
                <span class="download-card__size">28.4 MB &middot; Recommended</span>
              </div>
              <button class="download-card__btn" onclick="simulateDownload(this)">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14m0 0l-6-6m6 6l6-6"/></svg>
                Download
              </button>
            </div>
            <div class="download-card">
              <div class="download-card__info">
                <span class="download-card__quality">MP4 — 480p</span>
                <span class="download-card__size">14.1 MB &middot; Compact</span>
              </div>
              <button class="download-card__btn" onclick="simulateDownload(this)">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14m0 0l-6-6m6 6l6-6"/></svg>
                Download
              </button>
            </div>
            <div class="download-card">
              <div class="download-card__info">
                <span class="download-card__quality">MP3 — Audio Only</span>
                <span class="download-card__size">4.8 MB &middot; 320kbps</span>
              </div>
              <button class="download-card__btn" onclick="simulateDownload(this)">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14m0 0l-6-6m6 6l6-6"/></svg>
                Download
              </button>
            </div>
          </div>

          <div style="text-align: center; margin-top: var(--space-10);">
            <a href="#/" style="color: var(--accent-indigo); font-weight: 600; font-size: var(--font-sm);">
              ← Download Another File
            </a>
          </div>
        </div>

      </div>
    </div>
  `}function f(s){const o=document.getElementById("loading-fill"),a=document.getElementById("loading-text"),t=document.getElementById("loader-progress"),e=document.getElementById("loader-percent"),i=2*Math.PI*54,r=[{pct:15,msg:"Checking link",delay:600},{pct:35,msg:"Connecting to "+s.name,delay:800},{pct:55,msg:"Fetching media info",delay:1e3},{pct:75,msg:"Analysing formats",delay:800},{pct:90,msg:"Preparing download options",delay:700},{pct:100,msg:"Almost done",delay:500}];let n=0;function c(){if(n>=r.length){d(2),setTimeout(()=>d(3),2200);return}const l=r[n];o&&(o.style.width=l.pct+"%"),t&&(t.style.strokeDashoffset=i-i*l.pct/100),e&&(e.textContent=l.pct+"%"),a&&(a.innerHTML=`<span>${l.msg}</span><span class="process-loading__dots"></span>`),n++,setTimeout(c,l.delay)}c()}function d(s){document.querySelectorAll(".process-step").forEach(a=>a.classList.remove("active"));const o=document.getElementById(`process-step-${s}`);o&&o.classList.add("active")}window.simulateDownload=function(s){s.innerHTML,s.innerHTML=`
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" style="animation: spin 1s linear infinite;">
      <path d="M21 12a9 9 0 11-6.219-8.56"/>
    </svg>
    Downloading...
  `,s.style.pointerEvents="none",s.style.opacity="0.7",setTimeout(()=>{s.innerHTML=`
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" width="16" height="16">
        <polyline points="20 6 9 17 4 12"/>
      </svg>
      Downloaded!
    `,s.style.background="linear-gradient(135deg, #34D399, #10B981)",s.style.opacity="1"},2500)};function y(){return`
    <div class="container">
      <!-- Hero -->
      <div class="about-hero">
        <span class="section__label reveal">About Us</span>
        <h1 class="about-hero__title reveal reveal-delay-1">
          Built for the <span class="text-gradient">Modern Internet</span>
        </h1>
        <p class="about-hero__subtitle reveal reveal-delay-2">
          MediaGrab was born from a simple frustration: downloading media from the internet shouldn't be complicated, slow, or unsafe.
        </p>
      </div>

      <!-- Mission -->
      <div class="about-section">
        <div class="about-section__content">
          <div class="about-section__text reveal">
            <span class="section__label">🎯 Our Mission</span>
            <h3>Making Downloads <span class="text-gradient">Effortless</span></h3>
            <p>
              We believe that content you've shared or created should be easily accessible. Our mission is to provide the fastest, safest, and most reliable way to download media from anywhere on the internet — completely free.
            </p>
            <p style="margin-top: var(--space-4);">
              With millions of downloads processed every day, MediaGrab is trusted by creators, researchers, archivists, and everyday users around the globe.
            </p>
          </div>
          <div class="about-section__visual reveal reveal-delay-2">
            <svg class="about-section__visual-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="12" cy="12" r="10"/>
              <path d="M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/>
            </svg>
          </div>
        </div>
      </div>

      <!-- Privacy -->
      <div class="about-section">
        <div class="about-section__content" style="direction: rtl;">
          <div class="about-section__text reveal" style="direction: ltr;">
            <span class="section__label">🔒 Privacy First</span>
            <h3>Your Privacy is <span class="text-gradient">Non-Negotiable</span></h3>
            <p>
              We don't track, store, or share your data. Every download session is completely ephemeral — files are processed in memory and deleted immediately after delivery.
            </p>
            <p style="margin-top: var(--space-4);">
              No accounts, no cookies for tracking, no personal data collection. We're built on the principle that downloading media should be as private as it is fast.
            </p>
          </div>
          <div class="about-section__visual reveal reveal-delay-2" style="direction: ltr;">
            <svg class="about-section__visual-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
            </svg>
          </div>
        </div>
      </div>

      <!-- Technology -->
      <div class="about-section" style="border-bottom: 1px solid rgba(99, 102, 241, 0.08); padding-bottom: var(--space-24);">
        <div class="about-section__content">
          <div class="about-section__text reveal">
            <span class="section__label">⚡ Technology</span>
            <h3>Powered by <span class="text-gradient">Speed</span></h3>
            <p>
              MediaGrab runs on a globally distributed edge network, ensuring lightning-fast processing no matter where you are. Our intelligent pipeline automatically detects the platform, retrieves available formats, and serves optimal download options.
            </p>
            <p style="margin-top: var(--space-4);">
              Built with modern web technologies and optimised for performance — every interaction feels instant, every page loads in under 200ms.
            </p>
          </div>
          <div class="about-section__visual reveal reveal-delay-2">
            <svg class="about-section__visual-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round">
              <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
            </svg>
          </div>
        </div>
      </div>
    </div>
  `}function _(){return setTimeout(()=>{const s=document.getElementById("contact-form");s&&s.addEventListener("submit",o=>{o.preventDefault(),s.innerHTML=`
          <div class="form-success">
            <div class="success-check">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="20 6 9 17 4 12"/>
              </svg>
            </div>
            <h3 class="form-success__title">Message Sent!</h3>
            <p class="form-success__desc">Thank you for reaching out. We'll get back to you within 24 hours.</p>
          </div>
        `})},100),`
    <div class="container">
      <div class="contact-section">
        <div style="text-align: center; margin-bottom: var(--space-16);">
          <span class="section__label reveal">💬 Contact</span>
          <h1 class="section__title reveal reveal-delay-1" style="font-size: var(--font-5xl);">Get in Touch</h1>
          <p class="section__subtitle reveal reveal-delay-2" style="margin: 0 auto;">Have a question, suggestion, or just want to say hello? We'd love to hear from you.</p>
        </div>

        <div class="contact-grid">
          <div class="contact-info reveal">
            <h2 class="contact-info__title">Let's <span class="text-gradient">Connect</span></h2>
            <p class="contact-info__desc">
              Whether you've found a bug, have a feature request, or need support — our team is here to help.
            </p>
            <div class="contact-info__items">
              <div class="contact-info__item">
                <div class="contact-info__item-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
                  </svg>
                </div>
                <div class="contact-info__item-text">
                  <strong>Email</strong>
                  <span>hello@mediagrab.io</span>
                </div>
              </div>
              <div class="contact-info__item">
                <div class="contact-info__item-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>
                  </svg>
                </div>
                <div class="contact-info__item-text">
                  <strong>Location</strong>
                  <span>San Francisco, CA</span>
                </div>
              </div>
              <div class="contact-info__item">
                <div class="contact-info__item-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
                  </svg>
                </div>
                <div class="contact-info__item-text">
                  <strong>Response Time</strong>
                  <span>Within 24 hours</span>
                </div>
              </div>
            </div>
          </div>

          <form id="contact-form" class="contact-form reveal reveal-delay-2">
            <div class="form-group">
              <input type="text" class="form-group__input" id="contact-name" placeholder=" " required />
              <label for="contact-name" class="form-group__label">Your Name</label>
            </div>
            <div class="form-group">
              <input type="email" class="form-group__input" id="contact-email" placeholder=" " required />
              <label for="contact-email" class="form-group__label">Email Address</label>
            </div>
            <div class="form-group form-group--textarea">
              <textarea class="form-group__textarea" id="contact-message" placeholder=" " rows="5" required></textarea>
              <label for="contact-message" class="form-group__label">Your Message</label>
            </div>
            <button type="submit" class="form-submit">
              Send Message
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
            </button>
          </form>
        </div>
      </div>
    </div>
  `}function w(){return setTimeout(()=>{const s=document.querySelectorAll(".privacy-sidebar__link"),o=document.querySelectorAll(".privacy-content h2[id]");s.forEach(t=>{t.addEventListener("click",e=>{e.preventDefault();const i=t.getAttribute("href").slice(1),r=document.getElementById(i);r&&(r.scrollIntoView({behavior:"smooth",block:"start"}),s.forEach(n=>n.classList.remove("active")),t.classList.add("active"))})});const a=new IntersectionObserver(t=>{t.forEach(e=>{if(e.isIntersecting){const i=e.target.getAttribute("id");s.forEach(r=>{r.classList.toggle("active",r.getAttribute("href")===`#${i}`)})}})},{rootMargin:"-80px 0px -80% 0px"});o.forEach(t=>a.observe(t))},200),`
    <div class="container">
      <div class="privacy-layout">
        <!-- Sidebar Navigation -->
        <nav class="privacy-sidebar reveal">
          <a href="#overview" class="privacy-sidebar__link active">Overview</a>
          <a href="#data-collection" class="privacy-sidebar__link">Data Collection</a>
          <a href="#data-usage" class="privacy-sidebar__link">How We Use Data</a>
          <a href="#data-storage" class="privacy-sidebar__link">Data Storage</a>
          <a href="#third-party" class="privacy-sidebar__link">Third Parties</a>
          <a href="#cookies" class="privacy-sidebar__link">Cookies</a>
          <a href="#security" class="privacy-sidebar__link">Security</a>
          <a href="#your-rights" class="privacy-sidebar__link">Your Rights</a>
          <a href="#changes" class="privacy-sidebar__link">Policy Changes</a>
          <a href="#contact-privacy" class="privacy-sidebar__link">Contact Us</a>
        </nav>

        <!-- Content -->
        <div class="privacy-content reveal reveal-delay-1">
          <h1>Privacy Policy</h1>
          <p class="privacy-updated">Last updated: February 27, 2026</p>

          <h2 id="overview">Overview</h2>
          <p>
            At MediaGrab, your privacy is our top priority. This Privacy Policy outlines how we handle information when you use our media downloading service. We are committed to transparency and to protecting your personal data.
          </p>
          <p>
            MediaGrab is designed to be a privacy-first platform. We do not require accounts, do not track users across sessions, and do not store downloaded content permanently.
          </p>

          <h2 id="data-collection">Data Collection</h2>
          <p>We collect minimal data necessary to provide our service:</p>
          <ul>
            <li>URLs submitted for processing (temporarily, during the active session only)</li>
            <li>Anonymous, aggregated usage statistics (page views, download counts)</li>
            <li>Technical information (browser type, device type) for optimisation purposes</li>
          </ul>
          <p>We do <strong>not</strong> collect:</p>
          <ul>
            <li>Personal identification information (names, emails) unless voluntarily provided via the contact form</li>
            <li>IP addresses for tracking purposes</li>
            <li>Browsing history or cross-site tracking data</li>
          </ul>

          <h2 id="data-usage">How We Use Data</h2>
          <p>The limited data we collect is used solely for the following purposes:</p>
          <ul>
            <li>Processing your download requests in real-time</li>
            <li>Improving service performance and reliability</li>
            <li>Understanding general usage patterns to enhance the user experience</li>
            <li>Preventing abuse and ensuring fair usage of our platform</li>
          </ul>

          <h2 id="data-storage">Data Storage</h2>
          <p>
            MediaGrab operates on a zero-retention model for user content. URLs and media files processed through our service are handled entirely in-memory and are <strong>never stored permanently</strong>. Temporary data is automatically purged at the end of each session.
          </p>
          <p>
            Aggregated analytics data (which cannot be used to identify individual users) may be retained for up to 90 days for service improvement purposes.
          </p>

          <h2 id="third-party">Third Parties</h2>
          <p>
            We do not sell, trade, or otherwise transfer your data to third parties. We may use privacy-respecting analytics tools to understand aggregate usage patterns. These tools are configured to anonymise all data and comply with international privacy regulations.
          </p>

          <h2 id="cookies">Cookies</h2>
          <p>
            MediaGrab uses only essential cookies required for the proper functioning of the website. We do not use cookies for tracking, advertising, or profiling. You can disable cookies in your browser settings, although this may affect some website functionality.
          </p>

          <h2 id="security">Security</h2>
          <p>
            We implement industry-standard security measures to protect your data during transmission and processing. All connections to MediaGrab are encrypted via TLS/SSL. Our infrastructure is regularly audited for security vulnerabilities.
          </p>

          <h2 id="your-rights">Your Rights</h2>
          <p>You have the following rights regarding your data:</p>
          <ul>
            <li>Right to know what data we collect (outlined in this policy)</li>
            <li>Right to request deletion of any data associated with your contact form submission</li>
            <li>Right to opt out of analytics data collection</li>
            <li>Right to lodge a complaint with a supervisory authority</li>
          </ul>

          <h2 id="changes">Policy Changes</h2>
          <p>
            We may update this Privacy Policy from time to time. Any changes will be posted on this page with an updated revision date. We encourage you to review this policy periodically.
          </p>

          <h2 id="contact-privacy">Contact Us</h2>
          <p>
            If you have any questions about this Privacy Policy or our data practices, please contact us at <a href="mailto:privacy@mediagrab.io" style="color: var(--accent-indigo); text-decoration: underline;">privacy@mediagrab.io</a> or visit our <a href="#/contact" style="color: var(--accent-indigo); text-decoration: underline;">Contact page</a>.
          </p>
        </div>
      </div>
    </div>
  `}u();h();const b={"/":()=>m(),"/download":()=>g(),"/about":()=>y(),"/contact":()=>_(),"/privacy":()=>w()},k=document.getElementById("app");new v(b,k);
