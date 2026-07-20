# Portico — Client Portal SaaS UI

Portfolio-ready client portal: login → dashboard → invoices → mock Stripe checkout → admin.

## Zero config deploy

**No environment variables.** Deploy to Vercel and it works immediately — same idea as Lovable-style demos.

| Needs secrets? | What runs “backend” logic |
|----------------|---------------------------|
| No             | Browser mock auth (`localStorage`) + in-app mock data |

Auth, plan upgrades, invoices, and admin all work in the browser without Supabase, Stripe keys, or a database.

### Vercel settings (if you see 404)

In **Project → Settings → Build & Development**:

- Framework Preset: **Next.js** (not Other)
- Build Command: leave default (`next build`) — no override
- Output Directory: leave **empty** / default (do not set `out` or `.next`)
- Root Directory: leave empty (repo root)
- Env vars: none required

Then **Redeploy** (uncheck “Use existing Build Cache”).

## Demo path

1. Open `/` → Enter the portal  
2. Sign in (any password works; email is prefilled)  
3. Dashboard → Invoices → Billing → Checkout  
4. Admin for the founder/MRR view  

## Local

```bash
npm install
npm run dev
```

## Stack

Next.js 16 · React 19 · Tailwind CSS 4 · TypeScript

## Later (optional)

Wire Supabase + real Stripe when you’re ready — not required for Vercel deploy today.
