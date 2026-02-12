# Mystique

> **Experimental** - This project is in early development. APIs, schemas, and features may change without notice.

**AI-native dashboard generator.** Describe what you need, get embeddable dashboards.

Mystique turns natural language prompts into fully functional, interactive dashboards delivered as framework-agnostic web components. No drag-and-drop builders. No static templates. Just describe what you want to see.

```
"Show me monthly revenue as a line chart and top products as a bar chart"
```

Mystique generates a validated JSON config, fetches your data through pluggable adapters, and renders interactive ECharts dashboards you can embed anywhere.

---

## Why Mystique?

Static dashboards are dead. They're brittle, expensive to maintain, and can't adapt to changing questions. Mystique takes a different approach:

- **Config as the centerpiece** - A Zod-validated JSON schema defines every dashboard. LLMs generate it, the server stores it, web components consume it.
- **AI-first, not AI-bolted-on** - Built from the ground up around structured LLM output, not a legacy tool with a chatbot slapped on.
- **Embeddable web components** - `<mystique-dashboard>` works in React, Vue, Svelte, plain HTML - anywhere custom elements work.
- **Pluggable everything** - Data adapters, LLM providers, chart types. Bring your own data source, bring your own model.
- **Self-hosted** - Your data stays on your infrastructure. Single Docker container, SQLite by default.

## Quick Start

### Run with Docker

```bash
docker run -p 3000:3000 -e ANTHROPIC_API_KEY=sk-... ghcr.io/mystique/mystique:latest
```

### Run from source

```bash
git clone https://github.com/your-org/mystique.git
cd mystique
pnpm install
pnpm build
pnpm --filter @mystique/server dev
```

Open `http://localhost:3000` and start describing dashboards.

### Embed in your app

```html
<script type="module" src="https://unpkg.com/@mystique/web"></script>

<mystique-dashboard
  config='{"version":"1.0.0","metadata":{"title":"Sales"},"dataSources":[...],"charts":[...],"layout":{"type":"grid","columns":12},"positions":[...]}'
></mystique-dashboard>
```

## Architecture

Mystique is a TypeScript monorepo with clear separation of concerns:

```
packages/
  core/       Zod schemas, adapter interfaces, shared types
  ai/         Vercel AI SDK integration (Claude, OpenAI, Ollama)
  adapters/   Data source adapters (REST API, Static JSON)
  web/        Lit + ECharts web components
  server/     Hono API server + SQLite storage

examples/
  demo-app/   Next.js demo application
```

### The Flow

```
User prompt
    |
    v
@mystique/ai        generates structured JSON config via LLM
    |
    v
@mystique/core       validates config against Zod schema
    |
    v
@mystique/server     stores config, orchestrates data fetching
    |
    v
@mystique/adapters   fetches data from configured sources
    |
    v
@mystique/web        renders interactive ECharts in web components
```

### Config Schema

The dashboard config is the contract between all packages:

```json
{
  "version": "1.0.0",
  "metadata": { "title": "Sales Dashboard" },
  "dataSources": [
    { "id": "api", "type": "rest", "config": { "url": "https://..." } }
  ],
  "charts": [
    {
      "id": "revenue",
      "type": "line",
      "title": "Monthly Revenue",
      "dataSourceId": "api",
      "dataMapping": { "xField": "month", "yField": "revenue" }
    }
  ],
  "layout": { "type": "grid", "columns": 12 },
  "positions": [{ "chartId": "revenue", "col": 1, "row": 1, "width": 12, "height": 6 }],
  "theme": "light"
}
```

## Tech Stack

| Layer | Technology | Why |
|-------|-----------|-----|
| Schemas | **Zod** | Runtime validation + TypeScript types from one source |
| LLM | **Vercel AI SDK** | Provider-agnostic structured output |
| Components | **Lit** + **ECharts** | 5KB framework, Shadow DOM, rich charts |
| Server | **Hono** | Lightweight, runs anywhere |
| Database | **SQLite** | Zero-config, self-hosted |
| Build | **Turborepo** + **tsup** | Fast monorepo builds |
| Demo | **Next.js** | Full-featured example app |

### LLM Providers

Mystique supports any LLM through the Vercel AI SDK:

| Provider | Package | Status |
|----------|---------|--------|
| Anthropic Claude | `@ai-sdk/anthropic` | Supported |
| OpenAI | `@ai-sdk/openai` | Supported |
| Ollama (local) | `ollama-ai-provider` | Supported |

Set your provider via environment variables:

```bash
# Claude (default)
MYSTIQUE_LLM_PROVIDER=anthropic
ANTHROPIC_API_KEY=sk-ant-...

# OpenAI
MYSTIQUE_LLM_PROVIDER=openai
OPENAI_API_KEY=sk-...

# Ollama (local, no API key needed)
MYSTIQUE_LLM_PROVIDER=ollama
OLLAMA_BASE_URL=http://localhost:11434
```

## Writing a Data Adapter

Implement the `DataAdapter` interface to connect any data source:

```typescript
import { BaseDataAdapter, type DataAdapterResult } from '@mystique/core';

export class MyAdapter extends BaseDataAdapter {
  readonly type = 'my-source';
  readonly name = 'My Data Source';

  validateConfig(config: Record<string, unknown>): boolean {
    // validate adapter-specific config
    return true;
  }

  async fetch(): Promise<DataAdapterResult> {
    // fetch and return data
    return {
      data: [{ x: 1, y: 42 }],
      metadata: { fetchedAt: new Date().toISOString(), recordCount: 1 },
    };
  }
}
```

Register it:

```typescript
import { globalAdapterRegistry } from '@mystique/core';
import { MyAdapter } from './my-adapter';

globalAdapterRegistry.register('my-source', (config) => {
  const adapter = new MyAdapter();
  adapter.configure(config);
  return adapter;
});
```

## Development

### Prerequisites

- Node.js >= 20
- pnpm (`npm install -g pnpm` or via Corepack: `corepack enable`)

### Setup

```bash
pnpm install        # install all dependencies
pnpm build          # build all packages
pnpm dev            # start all packages in dev mode
```

### Package-specific commands

```bash
pnpm --filter @mystique/core build
pnpm --filter @mystique/server dev
pnpm --filter @mystique/web build
```

### Project structure

```
mystique/
  package.json          Root workspace config
  turbo.json            Build pipeline
  tsconfig.base.json    Shared TypeScript config
  packages/
    core/               Schemas + interfaces (no runtime deps beyond Zod)
    ai/                 LLM integration
    adapters/           Data source adapters
    web/                Web components
    server/             HTTP API + storage
  examples/
    demo-app/           Next.js demo
```

## Contributing

Contributions are welcome. Here's how to get started:

1. **Fork and clone** the repo
2. **Pick an issue** or open one to discuss your idea
3. **Create a branch** from `main`
4. **Follow the conventions** - check `.claude/` for project rules and patterns
5. **Write tests** for new functionality
6. **Submit a PR** with a clear description of what and why

### Areas where help is needed

- **New chart types** - Pie, Scatter, Gauge, Heatmap renderers in `@mystique/web`
- **New data adapters** - GraphQL, PostgreSQL, MySQL, CSV, Google Sheets
- **Prompt engineering** - Better system prompts for more accurate config generation
- **Accessibility** - ARIA labels, keyboard navigation in web components
- **Documentation** - Guides, tutorials, API reference

### Code conventions

- ESM-only (`"type": "module"`)
- Strict TypeScript (no `any`, prefer `const`, explicit return types on public APIs)
- Zod schemas as the single source of truth for types
- Workspace dependencies use `workspace:*` protocol

## License

[MIT](LICENSE)
