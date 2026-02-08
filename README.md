# Монорепозиторий Outflow

## Структура workspace

- `apps/back` — бэкенд-сервис
- `apps/front` — фронтенд-приложение
- `packages/schemas` — общие схемы Zod и типы TypeScript

## Правила зависимостей

- Устанавливайте зависимости только из корня репозитория.
- Используйте один lockfile: `package-lock.json` в корне.
- Не создавайте `node_modules` внутри `apps/*` или `packages/*`.
- Общие контракты храните в `packages/schemas`.

## Локальные команды

- Установка всех workspace: `npm install`
- Сборка общих схем: `npm run build:schemas`
- Сборка бэкенда: `npm run build:back`
- Сборка бэкенда вместе со схемами: `npm run build`

## Режим разработки (dev)

- Установите зависимости: `npm install`
- Соберите общие схемы перед запуском backend: `npm run build:schemas`
- Запустите backend в режиме разработки (watch): `npm run start:back`
- Для отладки backend используйте: `npm run start:debug -w @outflow/back`
- Для frontend dev-скрипт пока не настроен в `apps/front/package.json`

## Изоляция production

Используйте установку с указанием workspace, чтобы backend/frontend не подтягивали зависимости друг друга.

- Только production-зависимости бэкенда: `npm run ci:back:prod`
- Только production-зависимости фронтенда: `npm run ci:front:prod`

## Сборка Docker для бэкенда

`apps/back/Dockerfile` копирует только бэкенд и общие схемы.

Соберите образ из корня репозитория:

`docker build -f apps/back/Dockerfile -t outflow-back:latest .`
