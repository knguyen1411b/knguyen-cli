# NestJS Template

Production-oriented NestJS 11 API template used by `knguyen-cli create`.

## What's Included

- NestJS with Fastify adapter
- Prisma ORM setup (`prisma/schema.prisma`, seed script)
- Modular structure (`src/modules`, `src/core`, `src/common`)
- ESLint + Prettier defaults
- Husky + lint-staged pre-commit checks
- Docker + docker-compose files
- GitHub Actions CI workflow

## Quick Start

```bash
pnpm install
pnpm db:generate
pnpm start:dev
```

## Environment

Copy and adjust environment variables before running locally:

```bash
cp .env.example .env
```

## Scripts

- `pnpm start` - start app
- `pnpm start:dev` - start in watch mode
- `pnpm build` - build project
- `pnpm start:prod` - run compiled app
- `pnpm lint` - run ESLint
- `pnpm typecheck` - run TypeScript checks
- `pnpm format` - format with Prettier
- `pnpm db:generate` - generate Prisma client
- `pnpm db:migrate` - run Prisma migrations
- `pnpm db:studio` - open Prisma Studio
- `pnpm db:seed` - run seed script

## Template Structure

```text
src/modules/             # Feature modules (auth, user, health)
src/core/                # Infrastructure (config, prisma, mail, security)
src/common/              # Shared guards, pipes, interceptors, filters
prisma/                  # Prisma schema and seed
.github/workflows/       # CI workflow
.husky/                  # Git hooks
Dockerfile               # Container build
docker-compose.yml       # Local container orchestration
```

## Optional Components in CLI

When generating a new project with the CLI, you can keep or remove:

- `prettier`
- `husky + lint-staged`
- `docker`
- `github-actions`

> [!TIP]
> Run `knguyen-cli create my-api` and use `Space` to toggle components before pressing `Enter`.
