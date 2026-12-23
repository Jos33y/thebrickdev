# syntax=docker/dockerfile:1

# ── Build stage: install everything, build the client, pre-render pages ──
FROM node:24-alpine AS build
WORKDIR /app

# Vite bakes VITE_ variables into the browser bundle at build time.
# In Coolify, tick "Build Variable" on both so they are passed here.
# Only the publishable key belongs here, never the secret key.
ARG VITE_SUPABASE_URL
ARG VITE_SUPABASE_PUBLISHABLE_KEY
ENV VITE_SUPABASE_URL=$VITE_SUPABASE_URL \
    VITE_SUPABASE_PUBLISHABLE_KEY=$VITE_SUPABASE_PUBLISHABLE_KEY

COPY package.json package-lock.json ./
# --include=dev: Vite, React and the other build packages live in
# devDependencies, and must install even if NODE_ENV=production is passed in.
RUN npm ci --include=dev --no-audit --no-fund

COPY . .
RUN npm run build

# ── Runtime stage: only what server.js imports (express, Supabase client) ──
FROM node:24-alpine AS runtime
WORKDIR /app
ENV NODE_ENV=production \
    PORT=3000

COPY package.json package-lock.json ./
RUN npm ci --omit=dev --no-audit --no-fund && npm cache clean --force

COPY --from=build /app/dist ./dist
COPY server.js ./
COPY watch ./watch

# Run as the unprivileged "node" user that ships with the image.
USER node

EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=5s --start-period=15s --retries=3 \
  CMD wget -qO- http://127.0.0.1:3000/healthz || exit 1

CMD ["node", "server.js"]
