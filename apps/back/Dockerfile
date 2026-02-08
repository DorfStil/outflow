FROM node:24-alpine AS deps
WORKDIR /app

COPY package.json package-lock.json ./
COPY apps/back/package.json apps/back/package.json
COPY packages/schemas/package.json packages/schemas/package.json

RUN npm ci --workspace=@outflow/schemas --workspace=@outflow/back --include-workspace-root=false --no-audit --no-fund

FROM deps AS build
WORKDIR /app

COPY apps/back apps/back
COPY packages/schemas packages/schemas

RUN npm run build -w @outflow/schemas && npm run build -w @outflow/back

FROM node:24-alpine AS runtime
WORKDIR /app
ENV NODE_ENV=production

COPY package.json package-lock.json ./
COPY apps/back/package.json apps/back/package.json
COPY packages/schemas/package.json packages/schemas/package.json

RUN npm ci --omit=dev --workspace=@outflow/schemas --workspace=@outflow/back --include-workspace-root=false --no-audit --no-fund

COPY --from=build /app/apps/back/dist apps/back/dist
COPY --from=build /app/packages/schemas/dist packages/schemas/dist

CMD ["node", "apps/back/dist/main.js"]
