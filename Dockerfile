FROM node:22-alpine

RUN apk add --no-cache python3 make g++ git

WORKDIR /app

ENV COREPACK_ENABLE_DOWNLOAD_PROMPT=0
RUN corepack enable

ENV NODE_OPTIONS=--max-old-space-size=4096

COPY package.json pnpm-lock.yaml ./
COPY patches ./patches

RUN pnpm install --frozen-lockfile --config.dangerouslyAllowAllBuilds=true

ARG CACHEBUST=1
COPY . .

# Entry needs a ./ prefix, and esbuild must be told about the @shared alias.
RUN pnpm exec vite build && \
    pnpm exec esbuild ./server/_core/index.ts \
      --platform=node --packages=external \
      --bundle --format=esm --outdir=dist \
      --alias:@shared=./shared \
      --alias:@=./client/src

EXPOSE 3000
CMD ["pnpm", "start"]