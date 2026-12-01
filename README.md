# AURORA GT

An interactive, Mongolian-language concept-car showcase built with React, Tailwind CSS, Three.js, and a Node.js API backed by Supabase.

## Requirements

- Node.js 20.19+ or 22.12+
- npm
- A Supabase project for saving test-drive requests

## Run locally

```bash
npm install
cp .env.example .env
npm run dev
```

Vite serves the website at [http://localhost:5173](http://localhost:5173), and the Express API runs at `http://localhost:3001`. The site and 3D showcase work without Supabase credentials. Configure Supabase to enable the test-drive request form.

## Supabase setup

In the Supabase SQL editor, create the requests table:

```sql
create table public.test_drive_requests (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  phone text not null,
  created_at timestamptz not null default now()
);

alter table public.test_drive_requests enable row level security;
```

Set `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` in `.env`. The service-role key is only used by the server; do not expose it through a `VITE_` variable. The API accepts `POST /api/test-drive` requests and writes them to Supabase.

## Commands

- `npm run dev` — start Vite and the API together
- `npm run build` — type-check and create the production frontend build
- `npm run start` — start the API server
- `npm run preview` — preview the production frontend build
