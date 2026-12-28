# Stage 1: Build the React + Vite static bundle
FROM node:22-alpine AS builder

WORKDIR /app

# Copy manifest first for better layer caching
COPY package.json ./

# Use npm install (this repo ships bun.lock, not package-lock.json)
RUN npm install --no-audit --no-fund --legacy-peer-deps

# Copy project source and build into /app/dist
COPY . .
RUN npm run build

# Stage 2: Serve static files cleanly with lightweight Nginx
FROM nginx:1.27-alpine AS runtime

# Replace default site config with SPA + caching + health check config
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy compiled output (includes copied /src/assets images from vite.config.ts)
COPY --from=builder /app/dist /usr/share/nginx/html

EXPOSE 80

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -qO- http://127.0.0.1/healthz >/dev/null || exit 1

CMD ["nginx", "-g", "daemon off;"]
