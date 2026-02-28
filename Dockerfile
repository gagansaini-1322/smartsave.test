# Use Node.js on Debian slim (glibc-based, needed for yt-dlp binary)
FROM node:18-slim

# Install Python, ffmpeg, curl, and ca-certificates
RUN apt-get update && apt-get install -y --no-install-recommends \
    python3 \
    ffmpeg \
    curl \
    ca-certificates \
    && rm -rf /var/lib/apt/lists/*

# Install yt-dlp standalone binary
RUN curl -L https://github.com/yt-dlp/yt-dlp/releases/latest/download/yt-dlp -o /usr/local/bin/yt-dlp \
    && chmod a+rx /usr/local/bin/yt-dlp \
    && yt-dlp --version

# Set the working directory in the container
WORKDIR /app

# Copy package.json and install dependencies
COPY package*.json ./
RUN npm install --production

# Copy the server code
COPY server.js .

# Expose the API port
EXPOSE 3001

# Start the Express server
CMD ["npm", "run", "server"]
