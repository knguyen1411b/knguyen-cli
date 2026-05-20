# Changelog

All notable changes to this project will be documented in this file.

The format is based on Keep a Changelog, and this project follows Semantic Versioning.

## [0.0.4] - 2026-05-20

### Changed

- Removed root Husky setup completely.
- Removed root lint-staged pre-commit workflow.

## [0.0.3] - 2026-05-20

### Changed

- Re-published package under scoped name `@knguyen1411b/cli`.
- Kept CLI command name as `knguyen-cli`.

## [0.0.2] - 2026-05-20

### Changed

- Reworked npm-facing `README.md` with a cleaner structure and clearer quick-start instructions.
- Standardized command naming to `knguyen-cli` in docs and usage examples.
- Switched publish target package name to `@knguyen1411b/cli`.

## [0.0.1] - 2026-05-20

### Added

- New `create` command flow: `knguyen-cli create [project-name]`.
- Interactive project setup:
    - Project name prompt first (if not provided).
    - Template selection (`nextjs` or `nestjs`).
    - Multi-select components with `Space`/`Enter`.
- Optional scaffold components:
    - `prettier`
    - `husky + lint-staged`
    - `docker`
    - `github-actions`
- Root tooling and governance files:
    - ESLint + Prettier + Husky setup
    - `SECURITY.md`
    - `LICENSE`
    - `CODE_OF_CONDUCT.md`
    - `CONTRIBUTING.md`

### Changed

- Refactored CLI source into modular structure:
    - `src/commands`
    - `src/config`
    - `src/types`
    - `src/utils`
- Standardized all CLI user-facing text to English.
- Added template-specific README files:
    - `templates/nextjs/README.md`
    - `templates/nestjs/README.md`
- Updated root `README.md` with full usage and project structure docs.
