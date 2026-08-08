# Hotels Alt API

A small Fastify API serving hotel data. Sibling project to
`hotels-alt-web-start`.

## Why this project

Building REST APIs with Fastify is my biggest professional project to
date. This small demo only exercises a tiny slice of that work, but it
exists to show the Fastify side of things — a real (if minimal) Fastify
API with schema validation and a Postgres-backed data layer, rather than
another mocked backend.

## Stack

- Package manager: bun (`bun install` / `bun add`)
- Fastify 5, `@sinclair/typebox` for schema validation
- `pg` `Pool` for Postgres access (no ORM) — see `src/db/pool.ts`
- Routes are versioned under `/v1`

## Data

Hotel data lives in a `hotels` table (see `db/000-create-hotels-table.sql`), seeded via
`bun run db:seed` (`scripts/seed.ts`) with the same 5 mock hotels used by the sibling
`hotels-api` (NestJS) project.

This app is developed against [Neon](https://neon.tech) (serverless
Postgres), but any regular PostgreSQL database works fine — it's just a
`DATABASE_URL` connection string.

**This app requires a real `DATABASE_URL`** — it will not boot without one
(`@fastify/env` fails fast). Set `DATABASE_URL` in `.env` before running.

## Running it locally

```bash
bun install
cp .env.example .env   # then fill in DATABASE_URL (e.g. a Neon connection string)

# apply the migration against your DB, e.g.:
psql "$DATABASE_URL" -f db/000-create-hotels-table.sql

# fish shell
# migrate initial schema
psql (grep DATABASE_URL .env | cut -d '=' -f2- | tr -d '"') -f db/000-create-hotels-table.sql
# check
psql (grep DATABASE_URL .env | cut -d '=' -f2- | tr -d '"') -c '\d hotels'
# or
psql (grep DATABASE_URL .env | cut -d '=' -f2- | tr -d '"')
# psql commands:
# - \dt — list tables
# - \d hotels — describe its columns
# - SELECT * FROM hotels; — check the seeded rows
# - \q — quit back to the shell

bun run db:seed
bun run dev             # listens on :4000 by default
```

## Endpoints

- `GET /v1/hotels?search=` — list hotels, optional case-insensitive filter on name/location
- `GET /v1/hotels/:id` — single hotel, 404 if not found
