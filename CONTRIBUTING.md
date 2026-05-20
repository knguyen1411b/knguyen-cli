# Contributing Guide

Thanks for your interest in contributing.

## Development Setup

1. Install dependencies:

```bash
pnpm install
```

2. Run type checks and lint:

```bash
pnpm typecheck
pnpm lint
```

3. Run the CLI locally:

```bash
pnpm dev create my-app
```

## Contribution Workflow

1. Fork and create a feature branch.
2. Keep changes focused and minimal.
3. Ensure checks pass locally:

```bash
pnpm typecheck
pnpm lint
```

4. Commit with clear messages.
5. Open a pull request with:
    - Problem statement
    - What changed
    - How to test

## Code Style

- Follow ESLint and Prettier rules.
- Prefer small, maintainable functions.
- Avoid unrelated refactors in the same PR.

## Reporting Issues

When opening an issue, include:

- Expected behavior
- Actual behavior
- Steps to reproduce
- Environment details (Node.js, package manager, OS)
