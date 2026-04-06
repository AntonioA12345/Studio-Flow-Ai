# StudioFlow AI Architecture

## High-level flow
1. Figma plugin captures user intent and local design context.
2. Plugin sends payload to web backend API.
3. Web backend validates request with `@studioflow/core` and stores job in Supabase.
4. Edge Function performs generation orchestration and returns structured layout JSON.
5. Plugin renders the generated structure into Figma layers.

## Monorepo boundaries
- `apps/web`: SaaS dashboard, auth, billing, API routes.
- `apps/plugin`: Figma runtime + React UI shell.
- `packages/types`: Shared domain contracts.
- `packages/core`: Validation and helper functions.
- `packages/prompts`: Prompt templates and builders.
- `packages/ui`: Shared UI primitives for web experiences.
- `supabase`: Database migrations and edge functions.
