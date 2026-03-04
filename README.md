# Journey Builder (React + Vite)

Fetch a blueprint graph, render it as a table, and manage prefill mappings for downstream forms.

## Features

- Table-based blueprint view with prefill actions per node
- Dynamic form field prefilling from global data and prerequisite forms
- DFS-based upstream traversal for transitive prerequisites
- Type-safe TypeScript implementation
- Modern tooling (Vite, Vitest, ESLint)

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation & Local Development

1. **Clone and install:**

   ```bash
   git clone <repository-url>
   cd journey-builder
   npm install
   ```

2. **Environment** (see `.env.example`):

   ```
   VITE_API_URL=http://localhost:3000
   VITE_TENANT_ID=123
   VITE_BLUEPRINT_ID=123
   ```

3. **Start the dev server:**
   ```bash
   npm run dev
   ```
   Open **http://localhost:5173**

### Available Scripts

| Command                 | Description              |
| ----------------------- | ------------------------ |
| `npm run dev`           | Start development server |
| `npm test`              | Run tests (watch)        |
| `npm run test:run`      | Run tests once           |
| `npm run test:ui`       | Run tests with Vitest UI |
| `npm run test:coverage` | Run tests with coverage  |
| `npm run build`         | Production build         |
| `npm run preview`       | Preview production build |

### Backend Setup

The app expects a backend that serves the blueprint graph. For local development you can use the challenge server:

```bash
git clone https://github.com/mosaic-avantos/frontendchallengeserver
cd frontendchallengeserver
npm start
```

Backend runs at **http://localhost:3000**. Set `VITE_API_URL` in `.env` to match.

## Project Layout

- `src/App.tsx`, `main.tsx`: app shell and entry; `BlueprintProvider` wraps the app and fetches the blueprint.
- `src/services/`: axios-based client and blueprint fetch (`blueprintService.ts`).
- `src/context/`: `BlueprintContext` (state) and `BlueprintProvider` (fetch on mount, `setFieldMapping` / `clearMapping`).
- `src/components/`: `NodeTable` (blueprint table + prefill actions), `PrefillModal`, `PrefillForm`, `PrefillFormField`, `PrefillFormDrawer` (source picker).
- `src/hooks/`: `useBlueprint` (context consumer), `useBlueprintTraverser` (direct/transitive prerequisites, global data, form fields).
- `src/constants/`: global data sources (`ActionProperties`, `ClientOrganizationProperties`).
- `src/types/`: blueprint and context types; `src/routes/`: route/endpoint helpers.
- `src/test/`: `mockData`, `test-utils`, `setup`;

## Extending with New Data Sources

- **Upstream / global data**: `useBlueprintTraverser` exposes `getGlobalData`, `getDirectPrerequisites`, `getTransitivePrerequisites`, and `getAllData`. Transitive prerequisites are resolved with **DFS** (stack-based, with visited set). To add new global sources, extend the constants (e.g. `ActionProperties`, `ClientOrganizationProperties`) and include them in `getGlobalData` in the traverser hook; the picker consumes that data, so UI stays unchanged.
- **Prefill updates**: Graph and mappings live in `BlueprintContext`; use `setFieldMapping` and `clearMapping` from the provider. Selection is local to the page and passed into prefill components.
- **Field mapping**: `setFieldMapping(fieldKey, sourcePath, selectedNodeId)` and `clearMapping(fieldKey, selectedNodeId)`; both require `selectedNodeId` to apply.

## Patterns to Notice

- **State**: Context for blueprint + loading/error + field mappings; Service is called in `BlueprintProvider` on mount.
- **Testing**: Reusable render with `@/test/test-utils` (BlueprintContext wrapper) and shared mocks in `mockData.ts` (`createMockBlueprint`, `createMockNode`, `createMockForm`).
- **Traversal**: Traverser hook centralizes prerequisite resolution and data grouping for the prefill UI.

## API

Set `VITE_API_URL` to your backend. Blueprint is fetched from:

`GET /api/v1/{tenantId}/actions/blueprints/{actionBlueprintId}/graph`

## Tests

Vitest + React Testing Library. Tests are colocated (components, hooks, context, service). Run with `npm run test` (watch) or `npm run test:run`. Graph/context tests use `src/test/mockData.ts` and `test-utils.tsx`.

## Tech Stack

- **Frontend**: React 19, TypeScript
- **Build**: Vite
- **UI**: MUI (Material UI)
- **Testing**: Vitest, React Testing Library, jsdom
- **Lint**: ESLint

## Contributing

1. Run tests for new changes (`npm run test:run`).
2. Keep TypeScript strict and avoid `any`.
3. Follow existing structure (components, hooks, context, services).
4. Update this README for new setup or scripts.
