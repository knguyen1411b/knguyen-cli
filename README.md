# @knguyen1411b/cli

Scaffold production-ready **Next.js** and **NestJS** projects in seconds with optional tooling presets.

## Why @knguyen1411b/cli

- Fast bootstrap with sensible defaults
- Interactive setup flow for project name, template, and optional tooling
- Works for both frontend (`nextjs`) and backend (`nestjs`) starters
- Ships with ready-to-use project templates

## Install

Run directly with `npx`:

```bash
npx @knguyen1411b/cli@latest create my-app
```

Or install globally:

```bash
npm i -g @knguyen1411b/cli
knguyen-cli create my-app
```

## Quick Start

```bash
knguyen-cli create my-app
```

Flow:

1. Enter project name (if not provided in command)
2. Select template: `nextjs` or `nestjs`
3. Toggle optional components with `Space`
4. Press `Enter` to generate

## Command

```bash
knguyen-cli create [project-name] [options]
```

Options:

- `-t, --template <template>`: `nextjs | nestjs`
- `--no-prettier`
- `--no-husky`
- `--no-docker`
- `--no-github-actions`

> [!TIP]
> Skip all interactive prompts by passing `project-name`, `--template`, and any `--no-*` flags you want.

## What Gets Generated

Template options:

- `nextjs` (Next.js App Router + TypeScript + Tailwind)
- `nestjs` (NestJS + Fastify + Prisma starter structure)

Optional components:

- `prettier`
- `husky + lint-staged`
- `docker`
- `github-actions`

## Local Development (CLI)

```bash
pnpm install
pnpm lint
pnpm build
pnpm dev create demo-app
```

## Project Layout

```text
src/
  commands/             # CLI command registration
  config/               # Feature and template metadata
  types/                # Shared types
  utils/                # Prompt and scaffold logic
templates/
  nextjs/
  nestjs/
```

Template docs:

- [Next.js template README](./templates/nextjs/README.md)
- [NestJS template README](./templates/nestjs/README.md)
