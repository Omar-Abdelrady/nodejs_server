# Open Source Node.js Server

Production-ready Node.js server starter using Express + TypeScript + Sequelize + PostgreSQL with dependency injection and repository pattern.

## Features

- Express 5 API with TypeScript strict mode
- Dependency injection with `tsyringe`
- Repository pattern for data access
- Service + controller layering
- Security middleware:
  - `helmet` headers hardening
  - configurable CORS
  - IP blocklist middleware
  - in-memory rate limiter with temporary IP blocking
  - disabled `x-powered-by`
- Request compression + logging (`morgan`)
- Centralized 404 and error handling
- Docker + Docker Compose support

## Project Structure

```text
src/
  app.ts
  server.ts
  container/
  config/
  controllers/
  services/
  routes/
  middlewares/
  interfaces/
  DB/
    models/
    repositories/
    migrations/
```

## Quick Start

1. Install dependencies:

```bash
npm install
```

2. Create your env file:

```bash
cp .env.example .env
```

3. Run database migrations (if needed):

```bash
npm run db:migrate
```

4. Start development server:

```bash
npm run dev
```

Server runs on `http://localhost:3000`.

## Environment Variables

Core:

- `NODE_ENV` - `development` | `test` | `production`
- `PORT` - server port
- `DB_NAME`, `DB_USER`, `DB_PASS`, `DB_HOST`, `DB_PORT` - Postgres config

Security:

- `CORS_ORIGINS` - comma-separated allowed origins (`http://localhost:3000,http://localhost:5173`)
- `BODY_LIMIT` - request payload limit (`1mb`)
- `TRUST_PROXY` - `true` when behind reverse proxy
- `BLOCKED_IPS` - comma-separated IP blocklist
- `RATE_LIMIT_WINDOW_MS` - rate-limit time window in ms
- `RATE_LIMIT_MAX_REQUESTS` - max requests allowed per IP in the window
- `RATE_LIMIT_BLOCK_DURATION_MS` - temporary block time after exceeding limit
- `RATE_LIMIT_WHITELIST_IPS` - comma-separated IPs bypassing rate limit

## Scripts

- `npm run dev` - run with nodemon + ts-node
- `npm run build` - compile TypeScript to `dist/`
- `npm start` - run compiled build
- `npm test` - run Jest tests
- `npm run lint` - run ESLint
- `npm run lint:fix` - auto-fix lint issues
- `npm run db:migrate` - apply pending migrations
- `npm run db:migrate:undo` - revert the latest migration
- `npm run db:migrate:undo:all` - revert all migrations
- `npm run db:seed` - run all seeders
- `npm run db:seed:undo` - revert all seeders
- `npm run db:create` - create database
- `npm run db:drop` - drop database

## API Endpoints

Base path: `/api`

- `GET /health` - health check
- `GET /users`
- `GET /users/:id`
- `POST /users`
- `PUT /users/:id`
- `DELETE /users/:id`

## Docker

Build and run with Compose:

```bash
docker compose up --build
```

Stop services:

```bash
docker compose down
```

## Architecture Notes

- Controllers handle HTTP only.
- Services contain business rules.
- Repositories encapsulate DB operations.
- DI container wires concrete classes to interfaces/tokens.

This keeps the codebase testable and easy to extend for open-source contributions.

## License

MIT
