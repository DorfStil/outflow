# Outflow: как пользоваться сейчас

Этот репозиторий находится в раннем состоянии. На текущий момент рабочая часть приложения это backend API на NestJS.

## Что уже работает

- `apps/back` - backend-сервис.
- `packages/schemas` - общие Zod-схемы и типы.
- `apps/front` - пока без команд запуска и пользовательского интерфейса.

## Требования

- `Node.js 24` (используется в `apps/back/Dockerfile`).
- `npm`.

## Быстрый запуск

Все команды выполняются из корня репозитория:

```bash
npm install
npm run build:schemas
npm run start:back
```

После запуска API доступен на `http://localhost:3000`.

Если нужен другой порт, задайте переменную окружения:

```bash
PORT=4000 npm run start:back
```

## Как пользоваться API сейчас

У backend включены:

- глобальный префикс `api`;
- версионирование URI c префиксом `v`.

Итоговый базовый путь API: `/api/v1`.

Доступные endpoint'ы:

1. `GET /api/v1/users`
2. `GET /api/v1/users/:id`
3. `POST /api/v1/users`

Примеры:

```bash
curl http://localhost:3000/api/v1/users
# => user list

curl http://localhost:3000/api/v1/users/123
# => user 123

curl -X POST http://localhost:3000/api/v1/users \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com"}'
# => ""
```

Важно: `POST /api/v1/users` пока заглушка и не создает пользователя. База данных пока не используется активным кодом.

## Полезные команды

- Сборка схем и backend: `npm run build`
- Только backend build: `npm run build:back`
- Запуск backend в debug: `npm run start:debug -w @outflow/back`
- Unit-тесты backend: `npm run test:back`

## Структура монорепозитория

- `apps/back` - backend.
- `apps/front` - будущий frontend.
- `packages/schemas` - общие контракты.

## Docker (backend)

Сборка образа из корня:

```bash
docker build -f apps/back/Dockerfile -t outflow-back:latest .
```
