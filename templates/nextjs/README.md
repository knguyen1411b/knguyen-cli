# Next.js Template

Production-ready Next.js 16 template used by `knguyen-cli create`.

## What's Included

- Next.js App Router with TypeScript
- React Query setup (`app/providers.tsx`)
- Tailwind CSS v4 + PostCSS
- ESLint + Prettier defaults
- Husky + lint-staged pre-commit checks
- Docker + docker-compose files
- GitHub Actions CI workflow

## Quick Start

```bash
pnpm install
pnpm dev
```

Open `http://localhost:3000`.

## Scripts

- `pnpm dev` - start development server
- `pnpm build` - build for production
- `pnpm start` - run production build
- `pnpm lint` - run ESLint
- `pnpm typecheck` - run TypeScript checks
- `pnpm format` - format with Prettier

## Template Structure

```text
app/                    # App Router pages, layout, providers
.github/workflows/      # CI workflow
.husky/                 # Git hooks
Dockerfile              # Container build
docker-compose.yml      # Local container orchestration
```

## Optional Components in CLI

When generating a new project with the CLI, you can keep or remove:

- `prettier`
- `husky + lint-staged`
- `docker`
- `github-actions`

> [!TIP]
> Run `knguyen-cli create my-app` and use `Space` to toggle components before pressing `Enter`.
