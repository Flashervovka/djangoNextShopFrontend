# ../frontend/Dockerfile
FROM node:20-alpine AS builder

WORKDIR /app

# ВАЖНО: ARG должны быть ДО COPY и RUN
ARG NEXT_PUBLIC_MEDIA_URL=http://localhost
ARG NEXT_PUBLIC_API_URL=http://localhost/api

# ПРАВИЛЬНЫЙ синтаксис: без обратного слэша, с фигурными скобками
ENV NEXT_PUBLIC_MEDIA_URL=${NEXT_PUBLIC_MEDIA_URL}
ENV NEXT_PUBLIC_API_URL=${NEXT_PUBLIC_API_URL}
ENV API_URL=http://django:8000/api

RUN corepack enable && corepack prepare pnpm@latest --activate

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm install --frozen-lockfile

COPY . .

RUN pnpm build

# --- Этап 2: Запуск ---
FROM node:20-alpine AS runner

WORKDIR /app

RUN corepack enable && corepack prepare pnpm@latest --activate

ENV NODE_ENV=production
ENV API_URL=http://django:8000/api/
ENV HOSTNAME=0.0.0.0

COPY --from=builder /app/package.json ./
COPY --from=builder /app/pnpm-lock.yaml ./
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public

EXPOSE 3000
CMD ["pnpm", "start"]
