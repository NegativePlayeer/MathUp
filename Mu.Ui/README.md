# Mu.Ui

Frontend for MathUp: React + TypeScript + Vite, Tailwind CSS, shadcn/ui (Radix), TanStack Query and Orval.

## Run locally

1. Start Mu.Api with the `http` profile (http://localhost:5123).
2. `pnpm install`
3. `pnpm api:generate`: generates the API client. Required, because it is not in git.
4. `pnpm dev`, then open http://localhost:5173

Vite proxies requests to `/api` to Mu.Api (see `vite.config.ts`), so no CORS setup is needed.

## API client (Orval)

`src/api/generated` holds types and TanStack Query hooks generated from the Mu.Api OpenAPI spec (`orval.config.ts`). It is in `.gitignore`.

> ⚠️ **After every backend change to endpoints or DTOs, start Mu.Api and run `pnpm api:generate` again.** Otherwise the frontend types no longer match the API.

Don't edit generated files by hand: the next generation overwrites them.

## Scripts

| Script | What it does |
| --- | --- |
| `pnpm dev` | Dev server with hot reload |
| `pnpm build` | Type check + production build (needs the generated client) |
| `pnpm lint` | Oxlint |
| `pnpm api:generate` | Regenerate the API client (Mu.Api must be running) |
