# syntax=docker/dockerfile:1
# Roofpro production image for the VPS (Dokploy): the Next.js standalone server on Node 26 slim, run as `node`.
# Vercel never reads this file; it builds the same repo its own way.

# Node pinned to the version the project develops on (package.json engines: 26.x)
ARG NODE_VERSION=26.15.0

FROM node:${NODE_VERSION}-slim AS base
# pnpm pinned to package.json "packageManager"; Node 25+ ships no corepack, so npm installs it
RUN npm install --global pnpm@10.34.9
ENV NEXT_TELEMETRY_DISABLED=1
WORKDIR /app

# dependencies first, so a code-only change reuses this layer
FROM base AS deps
COPY package.json pnpm-lock.yaml ./
# HUSKY=0: the git hooks have no repo to install into here
RUN --mount=type=cache,id=pnpm-store,target=/root/.local/share/pnpm/store \
    HUSKY=0 pnpm install --frozen-lockfile

# messages (i18n builder) + next build, as `pnpm build` runs everywhere else
FROM base AS build
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN pnpm build

FROM node:${NODE_VERSION}-slim AS runner
WORKDIR /app
ENV NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1 \
    PORT=3000 \
    HOSTNAME=0.0.0.0
# the standalone server plus what it does not trace on its own: static chunks, public/, the share card fonts
COPY --from=build --chown=node:node /app/.next/standalone ./
COPY --from=build --chown=node:node /app/.next/static ./.next/static
COPY --from=build --chown=node:node /app/public ./public
COPY --from=build --chown=node:node /app/src/app/styles/og-fonts ./src/app/styles/og-fonts
# the optimized image cache (a Dokploy volume) must stay writable for the unprivileged user
RUN mkdir -p .next/cache/images && chown -R node:node .next/cache
USER node
EXPOSE 3000
# Swarm waits for this before it sends traffic, and rolls back a container that never passes
HEALTHCHECK --interval=30s --timeout=10s --start-period=30s --retries=3 \
    CMD ["node", "-e", "fetch('http://127.0.0.1:3000/api/health').then((r) => process.exit(r.ok ? 0 : 1), () => process.exit(1))"]
CMD ["node", "server.js"]
