# Portico — Client Portal SaaS

Login → dashboard → invoices → checkout → admin, backed by **Supabase**.

## Zero friction deploy

Anon URL + key are embedded as fallbacks (safe for public clients), so **Vercel needs no env vars**. Optional overrides:

```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

## What Supabase powers

| Feature | Backend |
|---------|---------|
| Sign up / sign in | Supabase Auth |
| Profile + plan (Free/Pro) | `profiles` table |
| Invoices | `invoices` |
| Admin clients / MRR | `clients` |
| Dashboard chart / activity | `revenue_months`, `activity_events` |

Checkout is still mock Stripe UI, but **upgrading writes `plan = pro` to your profile**.

## Demo tip

In Supabase → **Authentication → Providers → Email**, turn **Confirm email** OFF so signups log in instantly.

## Local

```bash
npm install
npm run dev
```

## Stack

Next.js 16 · React 19 · Tailwind 4 · Supabase Auth + Postgres
