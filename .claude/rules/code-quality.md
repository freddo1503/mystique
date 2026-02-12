# Code Quality Standards

## Error Handling

- Use typed errors: extend `Error` with a descriptive class name
- Include context in error messages: what failed and with what input
- Use Zod `.safeParse()` at trust boundaries, return structured errors
- HTTP endpoints return structured JSON error responses

## Documentation

- JSDoc on all public API functions with `@param`, `@returns`, `@throws`
- Describe *why*, not just *what*

## File Organization

- One primary export per file
- Group by feature, not by file type
- Keep files under 300 lines
- Kebab-case file names: `dashboard-config.ts`

## Git Practices

- Conventional commits: `feat:`, `fix:`, `refactor:`, `test:`, `docs:`, `chore:`
- Atomic commits: one logical change per commit

## Security

- Never hardcode API keys or credentials
- Environment variables for all secrets (`.env` files are gitignored)
- Validate all user input at server boundary
- Parameterized queries for SQLite
- Sanitize HTML in web components to prevent XSS

## Performance

- Lazy-load ECharts modules in `@mystique/web`
- Use Lit reactive properties to minimize DOM updates
- Streaming responses from Vercel AI SDK when available
