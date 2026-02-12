# Mystique

Mystique is an open-source AI-native dashboard generator. It takes natural-language descriptions of data and visualizations and produces interactive dashboards using web components and charts.

## Tech Stack

- **Language**: TypeScript (strict mode, ESM throughout)
- **Package Manager**: pnpm
- **Monorepo Tool**: Turborepo
- **Build Tool**: tsup (library packages)
- **Schema Validation**: Zod
- **Web Components**: Lit
- **Charting**: Apache ECharts
- **AI Integration**: Vercel AI SDK (provider-agnostic: Claude, OpenAI, Ollama)
- **HTTP Server**: Hono
- **Database**: SQLite via better-sqlite3
- **Demo App**: Next.js

## Monorepo Structure

```
packages/
  core/         @mystique/core      Zod schemas, adapter interfaces, shared types
  adapters/     @mystique/adapters  REST adapter, Static JSON adapter
  ai/           @mystique/ai        Vercel AI SDK integration, prompt templates
  web/          @mystique/web       Lit web components, ECharts renderers
  server/       @mystique/server    Hono API server, SQLite persistence
examples/
  demo-app/     Next.js demo application
```

## Commands

- `pnpm install` -- Install all dependencies
- `pnpm build` -- Build all packages (via Turborepo)
- `pnpm dev` -- Start development mode across packages
- `pnpm test` -- Run test suite across all packages
- `pnpm lint` -- Lint all packages
- `pnpm typecheck` -- Run TypeScript type checking across all packages
- `pnpm clean` -- Remove build artifacts

### Per-Package Commands

Run from the workspace root using Turborepo filtering:

- `pnpm turbo run build --filter=@mystique/core` -- Build a single package
- `pnpm turbo run test --filter=@mystique/ai` -- Test a single package

## Architecture

### Data Flow

1. User provides a natural-language prompt describing desired dashboard
2. `@mystique/ai` sends the prompt to an LLM via Vercel AI SDK
3. The LLM returns a structured dashboard specification (validated by Zod schemas from `@mystique/core`)
4. `@mystique/web` renders the specification as Lit web components with ECharts
5. `@mystique/adapters` fetch live data from REST endpoints or static JSON
6. `@mystique/server` provides the HTTP API and persists dashboards in SQLite

### Key Design Decisions

- All inter-package contracts are defined as Zod schemas in `@mystique/core`
- Adapters implement a common interface from `@mystique/core` so new data sources are pluggable
- Web components are framework-agnostic and can be used in any HTML page
- The Vercel AI SDK allows swapping LLM providers without code changes
- The server is stateless except for SQLite persistence

## Code Style

See @.claude/rules/typescript.md for TypeScript conventions.
See @.claude/rules/monorepo.md for monorepo patterns.
See @.claude/rules/testing.md for testing patterns.
See @.claude/rules/code-quality.md for code quality standards.

## Do NOT

- Import between packages except through their public API (package.json exports)
- Use CommonJS syntax (require/module.exports) anywhere
- Commit `.env` files or hardcoded API keys
- Modify generated files in `dist/` directories
- Add dependencies to the root package.json unless they are devDependencies for tooling
- Use `npm` or `yarn` commands (this project uses pnpm)
