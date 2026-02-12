---
paths:
  - "packages/**"
  - "examples/**"
  - "turbo.json"
  - "package.json"
---

# Monorepo Patterns

## Workspace Structure

This is a pnpm monorepo managed by Turborepo. Workspaces defined in `pnpm-workspace.yaml`: `packages/*` and `examples/*`.

## Dependency Graph (acyclic)

- `@mystique/core` -- zero internal dependencies (leaf package)
- `@mystique/adapters` -- depends on `@mystique/core`
- `@mystique/ai` -- depends on `@mystique/core`
- `@mystique/web` -- depends on `@mystique/core`
- `@mystique/server` -- depends on `@mystique/core`, `@mystique/adapters`, `@mystique/ai`
- `examples/demo-app` -- can depend on any `@mystique/*` package

## Adding Dependencies

- Add to the specific package: `pnpm --filter @mystique/core add zod`
- Root devDependencies only: `pnpm add -Dw turbo`
- Inter-package deps use `"workspace:*"` protocol

## Turborepo

- `build` depends on `^build` (upstream first)
- `test` depends on `build`
- Bypass cache: `pnpm turbo run build --force`
- Filter: `pnpm turbo run build --filter=@mystique/web`

## Package Conventions

- `"type": "module"` in every package
- `"exports"` field defines the public API surface
- tsup config: ESM only, `dts: true`, entry `src/index.ts`
- Import from sibling packages via their public API only
