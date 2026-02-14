# Outflow

Монорепозиторий сервиса учета расходов.

Сейчас реализована backend-часть на NestJS (`apps/back`) и пакет общих Zod-схем (`packages/schemas`).
`apps/front` пока без UI и без скриптов запуска.

## Стек

- Node.js 24
- npm workspaces
- NestJS 11
- Prisma + PostgreSQL 16
- Zod

## Структура

- `apps/back` - backend API
- `apps/front` - заготовка фронтенда
- `packages/schemas` - общие схемы/типы

## Быстрый старт (локально)

1. Установить зависимости:

```bash
npm install
```

2. Поднять PostgreSQL:

```bash
docker compose up -d db
```

3. Создать env-файл backend:

```bash
cp apps/back/.env.example apps/back/.env
```

4. Собрать пакет общих схем (обязательный шаг перед запуском backend):

```bash
npm run build:schemas
```

5. Сгенерировать Prisma Client и применить миграции:

```bash
npm run prisma:generate -w @outflow/back
npm run prisma:migrate:dev -w @outflow/back
```

6. Запустить backend в режиме разработки:

```bash
npm run start:back
```

API по умолчанию доступен на `http://localhost:3000`.
Swagger: `http://localhost:3000/swagger`.

Если вы меняли код в `packages/schemas`, пересоберите пакет:

```bash
npm run build:schemas
```

## API (v1)

Глобальный префикс: `/api`

Версионирование URI: `/v1`

Базовый путь: `/api/v1`

Эндпоинты пользователей:

- `GET /api/v1/users` - список пользователей
- `GET /api/v1/users/:id` - пользователь по UUID
- `POST /api/v1/users` - создать пользователя
- `DELETE /api/v1/users/:id` - удалить пользователя

Пример создания пользователя:

```bash
curl -X POST http://localhost:3000/api/v1/users \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"StrongPass123!"}'
```

## Команды из корня

- `npm run build` - сборка `@outflow/schemas` и `@outflow/back`
- `npm run build:schemas` - сборка схем
- `npm run build:back` - сборка backend
- `npm run start:back` - запуск backend в watch-режиме
- `npm run test:back` - unit-тесты backend

Полезные команды backend:

- `npm run start:debug -w @outflow/back`
- `npm run prisma:generate -w @outflow/back`
- `npm run prisma:migrate:dev -w @outflow/back`
- `npm run prisma:validate -w @outflow/back`

## Docker

Сборка backend-образа из корня:

```bash
docker build -f apps/back/Dockerfile -t outflow-back:latest .
```

## Частые проблемы

Ошибка при запуске backend:

`Cannot find module '@outflow/schemas'`

или ошибки DTO вида:

- `Property 'email' does not exist on type 'CreateUserDto'`
- `Property 'password' does not exist on type 'CreateUserDto'`

Причина: не собран пакет `@outflow/schemas` (нет актуального `dist`).

Решение:

```bash
npm run build:schemas
npm run start:back
```
