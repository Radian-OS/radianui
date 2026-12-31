FROM node:20-slim AS base

# Stage 1: Prune the workspace
FROM base AS builder
WORKDIR /app
RUN npm install -g pnpm turbo
COPY . .

RUN turbo prune website --docker

# Stage 2: Install dependencies
FROM base AS installer
WORKDIR /app
RUN npm install -g pnpm
COPY --from=builder /app/out/json/ .
COPY --from=builder /app/out/pnpm-lock.yaml ./pnpm-lock.yaml
RUN pnpm install --frozen-lockfile

# Stage 3: Build the project
COPY --from=builder /app/out/full/ .
RUN npm install -g turbo

ARG BLOG_RELEASE_START
ARG BLOG_BUILD_DATE
ARG NEXT_PUBLIC_DEPLOYMENT_ENV=DEV
ARG NEXT_PUBLIC_WEBSITE_URL=https://radianui.com
ARG NEXT_PUBLIC_BLOCKS_URL=https://blocks.radianui.com
ARG NEXT_PUBLIC_POSTHOG_KEY
ARG NEXT_PUBLIC_AHREFS_ANALYTICS_KEY

ENV NEXT_PUBLIC_DEPLOYMENT_ENV=$NEXT_PUBLIC_DEPLOYMENT_ENV
ENV NEXT_PUBLIC_WEBSITE_URL=$NEXT_PUBLIC_WEBSITE_URL
ENV NEXT_PUBLIC_BLOCKS_URL=$NEXT_PUBLIC_BLOCKS_URL
ENV NEXT_PUBLIC_POSTHOG_KEY=$NEXT_PUBLIC_POSTHOG_KEY
ENV NEXT_PUBLIC_AHREFS_ANALYTICS_KEY=$NEXT_PUBLIC_AHREFS_ANALYTICS_KEY

# Production builds compile only the articles released by the publication calendar.
RUN if [ "$NEXT_PUBLIC_DEPLOYMENT_ENV" = "PROD" ]; then \
      pnpm --filter website exec node --import tsx scripts/schedule-blog-publications.ts prepare "$BLOG_RELEASE_START" "$BLOG_BUILD_DATE" src/content/blog; \
    fi

RUN turbo run build --filter=website...

# Stage 4: Run the app
FROM base AS runner
WORKDIR /app

# Create a non-root user for security
RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs
USER nextjs

COPY --from=installer /app/apps/website/next.config.js .
COPY --from=installer /app/apps/website/package.json .

# Copy the standalone output and static assets
COPY --from=installer --chown=nextjs:nodejs /app/apps/website/.next/standalone ./
COPY --from=installer --chown=nextjs:nodejs /app/apps/website/.next/static ./apps/website/.next/static
COPY --from=installer --chown=nextjs:nodejs /app/apps/website/public ./apps/website/public

ENV PORT=3000
ENV HOSTNAME="0.0.0.0"

EXPOSE 3000

CMD ["node", "apps/website/server.js"]