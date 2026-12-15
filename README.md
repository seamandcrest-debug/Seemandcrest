# ATELIER 7 — Next.js + Node.js + Supabase

```
atelier7/
  web/        Next.js 14 (App Router) storefront + jacket studio
  server/     Node.js (Express) API: products + orders
  supabase/   schema.sql (tables, RLS, 8 seed products)
```

## 1. Supabase
1. Create a project at supabase.com.
2. SQL Editor → paste `supabase/schema.sql` → Run. This creates `products` and `orders` and seeds the 8 products.
3. Project Settings → API: copy the **Project URL** and the **service_role** key.

## 2. Backend (`server/`)
```
cd server && cp .env.example .env     # fill SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, ADMIN_TOKEN
npm install && npm run dev            # http://localhost:4000
```
- `GET  /api/health`
- `GET  /api/products[?style=biker]`
- `POST /api/orders` validates the order (zod), **recalculates the price on the server**, saves it to Supabase, returns `{ id, total }`
- `GET  /api/orders` with header `x-admin-token: <ADMIN_TOKEN>` lists the latest 100 orders

The service-role key lives only here. Never put it in `web/`.

## 3. Frontend (`web/`)
```
cd web && cp .env.example .env.local  # NEXT_PUBLIC_API_URL, NEXT_PUBLIC_WHATSAPP (digits only, e.g. 923001234567)
npm install && npm run dev            # http://localhost:3000
```
If the API is unreachable the products grid falls back to `web/lib/seed.js`.

## Editing products
Add or edit rows in the Supabase `products` table (Table Editor). `style` must be one of
`biker, racer, bomber, trucker, varsity, cafe`; `leather` one of `cow, lamb, goat, buff, suede, pu`;
`color_name` one of the names in `COL` in `web/lib/jacket.js` (Black, Dark Brown, Tan, Cognac, Burgundy, Navy, Olive, Grey, Cream, Red).

## Deploy
- `web/` → Vercel (root directory `web`, env vars as above).
- `server/` → Render / Railway / Fly (start command `npm start`). Set `CORS_ORIGIN` to your web URL.

## Notes
- Prices live in two places: `web/lib/jacket.js` (display) and `server/src/price.js` (authoritative). Change both together.
- `web/lib/studio.js` is the configurator engine ported from the single-file prototype; React components handle the nav, hero, products, cart, order form and footer.
- Brand text is `BRAND` in `web/lib/jacket.js`; the footer is branded seamandcrest.
