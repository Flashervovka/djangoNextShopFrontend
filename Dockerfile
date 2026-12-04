# --- Этап 1: Сборка ---
FROM node:20-alpine AS builder

WORKDIR /app

# Включаем pnpm через corepack (он встроен в node 20)
RUN corepack enable && corepack prepare pnpm@latest --activate

# Копируем файлы зависимостей (важно: lock-файл и pnpm-workspace.yaml обязателен!)
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./

# Устанавливаем зависимости строго по lock-файлу
RUN pnpm install --frozen-lockfile

# Копируем исходный код
COPY . .

# Переменная для сборки (попадёт в бандл браузера)
ENV NEXT_PUBLIC_API_URL=http://localhost:8000/api

RUN pnpm build

# --- Этап 2: Запуск ---
FROM node:20-alpine AS runner

WORKDIR /app

RUN corepack enable && corepack prepare pnpm@latest --activate

ENV NODE_ENV=production
ENV API_URL=http://django:8000/api/
ENV HOSTNAME=0.0.0.0

# Копируем только нужное для запуска
COPY --from=builder /app/package.json ./
COPY --from=builder /app/pnpm-lock.yaml ./
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public

EXPOSE 3000

CMD ["pnpm", "start"]