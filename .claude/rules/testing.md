---
paths:
  - "**/*.test.ts"
  - "**/*.spec.ts"
  - "**/tests/**"
---

# Testing Patterns

## Framework

- Vitest as the test runner (fast, ESM-native, TypeScript support)
- `.test.ts` for unit tests, `.spec.ts` for integration tests

## Structure

Use Arrange-Act-Assert pattern consistently:

```typescript
import { describe, it, expect } from 'vitest';

describe('ComponentName', () => {
  it('should describe expected behavior in plain English', () => {
    // Arrange
    const input = createTestInput();
    // Act
    const result = component.method(input);
    // Assert
    expect(result).toEqual(expectedOutput);
  });
});
```

## Conventions

- Descriptive test names: `it('should return empty array when no dashboards exist')`
- Prefer `toEqual` for deep equality, `toBe` for primitives
- Never mock `@mystique/core` Zod schemas -- always validate against real schemas
- Mock external services (LLM APIs, HTTP, SQLite) at adapter boundaries
- Reset mocks in `beforeEach` with `vi.restoreAllMocks()`

## Package-Specific

- **Zod schemas**: Test both valid and invalid inputs, edge cases
- **Lit components**: Use `@open-wc/testing`, `await el.updateComplete` after changes
- **Hono server**: Use `app.request()` for integration tests
- **AI integration**: Mock at Vercel AI SDK provider level, test prompt templates
