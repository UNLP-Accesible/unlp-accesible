# syntax=docker/dockerfile:1

# Base image pinned by digest (Dependabot "docker" updates keep it current).
FROM node:22-alpine@sha256:2dcba0c1231f6aeb65339ab6c76a46f4c1e5f697de5a48243abdcbf50edbc498 AS deps

WORKDIR /app
ENV COREPACK_ENABLE_DOWNLOAD_PROMPT=0
ENV NEXT_TELEMETRY_DISABLED=1

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml* ./
RUN corepack enable && pnpm install --frozen-lockfile

FROM deps AS development

COPY --chown=node:node . .
RUN mkdir -p .next && chown node:node /app /app/.next
USER node

CMD [ "node_modules/.bin/next", "dev" ]

FROM deps AS build

# Only PUBLIC values may be build arguments: they are recorded in the image
# history and provenance. Never add secrets (SANITY_API_READ_TOKEN) here; the
# token is injected at runtime only.
ARG NEXT_PUBLIC_SANITY_PROJECT_ID
ARG NEXT_PUBLIC_SANITY_DATASET
# Optional: extra hosts that CMS forms may post to (comma separated).
ARG NEXT_PUBLIC_FORM_ACTION_HOSTS
ENV NEXT_PUBLIC_SANITY_PROJECT_ID=${NEXT_PUBLIC_SANITY_PROJECT_ID}
ENV NEXT_PUBLIC_SANITY_DATASET=${NEXT_PUBLIC_SANITY_DATASET}
ENV NEXT_PUBLIC_FORM_ACTION_HOSTS=${NEXT_PUBLIC_FORM_ACTION_HOSTS}

COPY . .
RUN pnpm build

FROM node:22-alpine@sha256:2dcba0c1231f6aeb65339ab6c76a46f4c1e5f697de5a48243abdcbf50edbc498 AS production

WORKDIR /app

# The standalone server only needs `node`: drop the package managers and their
# bundled dependencies to reduce the attack surface.
RUN apk upgrade --no-cache \
  && rm -rf /usr/local/lib/node_modules /opt/yarn* \
    /usr/local/bin/npm /usr/local/bin/npx /usr/local/bin/corepack \
    /usr/local/bin/yarn /usr/local/bin/yarnpkg

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV PORT=3000
ENV HOSTNAME="0.0.0.0"

COPY --from=build /app/public ./public
# Output file tracing: https://nextjs.org/docs/app/api-reference/config/next-config-js/output
COPY --from=build --chown=node:node /app/.next/standalone ./
COPY --from=build --chown=node:node /app/.next/static ./.next/static

USER node

EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=10s --start-period=30s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:3000/').then(r => process.exit(r.status < 500 ? 0 : 1), () => process.exit(1))"

CMD [ "node", "server.js" ]
