FROM node:22-slim

WORKDIR /app

RUN corepack enable && corepack prepare pnpm@10.33.0 --activate

COPY package.json pnpm-lock.yaml* ./
COPY vendor ./vendor
COPY patches ./patches

RUN pnpm install --prod --no-frozen-lockfile

COPY . .

ENV NODE_ENV=production
ENV PORT=7860
EXPOSE 7860

CMD ["node", "src/server.js"]
