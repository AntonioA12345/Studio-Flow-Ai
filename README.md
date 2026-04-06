# StudioFlow AI Monorepo

Production-oriented foundation for **StudioFlow AI**: an AI-assisted Figma plugin + cloud app that generates premium, Webflow-friendly website sections and pages.

## Tech Stack
- pnpm workspaces + TypeScript monorepo
- `apps/web`: Next.js + Tailwind CSS + shadcn/ui conventions
- `apps/plugin`: Figma plugin runtime + React/TypeScript UI
- Shared packages for types, validation helpers, prompt templates, and UI
- Supabase migrations + edge function stubs

## Repository Structure

```text
studioflow-ai/
  apps/
    web/
    plugin/
  packages/
    core/
    prompts/
    types/
    ui/
  supabase/
    migrations/
    functions/
  docs/
```

## Quick Start

1. Install dependencies:
   ```bash
   pnpm install
   ```
2. Run the web app (default workspace dev command):
   ```bash
   pnpm dev
   ```
3. Build every package/app:
   ```bash
   pnpm build
   ```
4. Typecheck all workspaces:
   ```bash
   pnpm typecheck
   ```

## Workspace Scripts (root)
- `pnpm dev` → Run `apps/web` locally.
- `pnpm dev:all` → Run all workspace `dev` scripts in parallel.
- `pnpm build` → Build all workspaces with a `build` script.
- `pnpm lint` → Run lint scripts where available.
- `pnpm typecheck` → Run TypeScript checks in all workspaces.
- `pnpm format` → Placeholder for formatting hooks where provided.

## Environment Setup
Copy these examples into `.env.local` / `.env` files as needed:
- `apps/web/.env.example`
- `apps/plugin/.env.example`
- `supabase/.env.example`

## Notes
- `apps/plugin/manifest.json` currently blocks external domains (`allowedDomains: ["none"]`) for a secure default.
- Supabase edge function `generate-layout` is scaffolded for future model orchestration.
- Shared contracts live in `@studioflow/types` to keep plugin/web/backend aligned.
