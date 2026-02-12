---
paths:
  - "**/*.ts"
  - "**/*.tsx"
  - "**/*.mts"
---

# TypeScript Conventions

## Strict Configuration

- TypeScript strict mode is enabled across all packages
- Never use `// @ts-ignore` or `// @ts-expect-error` without a detailed comment explaining why

## Module System

- ESM only. All packages use `"type": "module"` in package.json
- Use `.js` extensions in relative import paths (TypeScript resolves `.ts` from `.js`)
- Use `import type { ... }` for type-only imports
- Barrel files (`index.ts`) are used for public package APIs only

## Type Safety

- Never use `any`. Use `unknown` and narrow with type guards when the type is genuinely unknown
- Prefer `const` assertions for literal types: `as const`
- Use Zod schemas (from `@mystique/core`) for runtime validation at trust boundaries
- Define return types explicitly on exported functions
- Use discriminated unions over type predicates when modeling variants

## Variable Declarations

- Prefer `const` over `let`. Never use `var`
- Use destructuring for object and array access when it improves readability
- Name boolean variables with `is`, `has`, `should`, `can` prefixes

## Functions

- Prefer arrow functions for callbacks and inline functions
- Use named function declarations for top-level exported functions
- Keep functions focused: one function, one responsibility
- Limit function parameters to 3. Use an options object for more

## Async Patterns

- Use `async/await` over raw Promises and `.then()` chains
- Always handle errors in async functions (try/catch or caller handles)
- Use `Promise.all()` for independent concurrent operations

## Naming

- PascalCase for types, interfaces, classes, enums, and Lit components
- camelCase for variables, functions, methods, and properties
- UPPER_SNAKE_CASE for true constants and environment variable names
- Prefix interfaces with descriptive nouns, not `I` (use `DashboardConfig`, not `IDashboardConfig`)

## Zod Schemas

- Define schemas in `@mystique/core` and infer TypeScript types with `z.infer<typeof schema>`
- Name schemas with a `Schema` suffix: `DashboardConfigSchema`
- Export both the schema and the inferred type from the same module
