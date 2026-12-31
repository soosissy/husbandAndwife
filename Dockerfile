FROM node:22-bookworm-slim
WORKDIR /app
RUN corepack enable
COPY . .
RUN corepack prepare pnpm@10.26.1 --activate && pnpm install --no-frozen-lockfile
RUN pnpm build
ENV NODE_ENV=production
ENV PORT=5000
EXPOSE 5000
CMD ["node", "dist/index.cjs"]
