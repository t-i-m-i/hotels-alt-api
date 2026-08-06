# Hotels Alt API

A small Fastify API serving hotel data, structurally mirrored on `imovum-api`'s
conventions (module layout, TypeBox schemas, raw `pg` pool) but stripped of
auth/Clerk/Resend/OpenAI. Sibling project to `hotels-alt-web-start`.

## Stack

- Package manager: bun (`bun install` / `bun add`)
- Fastify 5, `@sinclair/typebox` for schema validation
- `pg` `Pool` for Postgres access (no ORM) — see `src/db/pool.ts`
- Routes are versioned under `/v1`

## Data

Hotel data lives in a `hotels` table (see `db/000-create-hotels-table.sql`), seeded via
`bun run db:seed` (`scripts/seed.ts`) with the same 5 mock hotels used by the sibling
`hotels-api` (NestJS) project.

**This app requires a real `DATABASE_URL`** — it will not boot without one
(`@fastify/env` fails fast, mirroring imovum-api). Set `DATABASE_URL` in `.env` before
running.

## Getting started

```bash
bun install
cp .env.example .env   # then fill in DATABASE_URL (e.g. a Neon connection string)

# apply the migration against your DB, e.g.:
psql "$DATABASE_URL" -f db/000-create-hotels-table.sql

bun run db:seed
bun run dev             # listens on :4000 by default
```

## Endpoints

- `GET /v1/hotels?search=` — list hotels, optional case-insensitive filter on name/location
- `GET /v1/hotels/:id` — single hotel, 404 if not found
