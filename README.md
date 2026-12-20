# ATELIER 7 — Next.js + Node.js + Supabase

```
atelier7/
  web/        Next.js storefront + jacket studio
  server/     Express API: products, orders, enquiries, newsletter
  supabase/   schema.sql + seed.sql
```

## 1. Supabase
1. Open the project at supabase.com.
2. SQL Editor → paste `supabase/setup.sql` → Run. This creates the tables, the product image bucket, and loads the current varsity, bomber, puffer, and denim catalog. You can also run `schema.sql` and then `seed.sql`. If the tables already exist, run `supabase/images.sql` to add product images.
4. Project Settings → API: copy the **Project URL** and the **service_role** key.

If the tables already exist, `npm run seed` in `server/` upserts the catalog.

## 2. Backend (`server/`)
```
cd server && copy .env.example .env     # fill SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, ADMIN_EMAILS
npm install && npm run dev             # http://localhost:4000
```
- `GET  /api/health`
- `GET  /api/products[?style=varsity][&category=bomber-jackets][&featured=1]`
- `GET  /api/products/:slug`
- `POST /api/orders` accepts a design-lab order or a catalog order `{ customer, product: { slug, size }, quantity, payment, notes, ack }`. Cart checkout can send `items: [{ slug, size, quantity }]` instead of `product`. The server recalculates the price. A signed-in order is attached to that account. Guest checkout still works.
- `GET/PUT /api/cart` and `GET/PATCH /api/account` need `Authorization: Bearer <supabase access token>`.
- `GET  /api/orders/track?code=&email=`
- `POST /api/enquiries`
- `POST /api/newsletter`
- Admin, header `Authorization: Bearer <supabase access token>` for an email listed in `ADMIN_EMAILS`:
  - `GET /api/orders`
  - `PATCH /api/orders/:code` `{ "status": "confirmed" }`
  - `GET /api/enquiries`
  - `GET /api/newsletter`
  - `GET /api/admin/products`
  - `POST /api/admin/products`
  - `PATCH /api/admin/products/:slug`
  - `DELETE /api/admin/products/:slug`
  - `POST /api/admin/products/:slug/images` raw JPG, PNG, or WebP body
  - `DELETE /api/admin/products/:slug/images` `{ "url": "..." }`

Statuses: `new` → `confirmed` → `in_production` → `shipped` → `delivered`.

The service-role key lives only here. Never put it in `web/`.

## 3. Frontend (`web/`)
```
cd web && copy .env.example .env     # NEXT_PUBLIC_API_URL, NEXT_PUBLIC_WHATSAPP, NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
npm install && npm run dev           # http://localhost:3000
```
If the API is unreachable the homepage, category grids, and product pages fall back to the local catalog. Place order posts to the API.

Customer pages: `/login`, `/signup`, `/forgot-password`, `/reset-password`, `/cart`, `/profile`. An account is optional. Guests can add to cart and order. Guest carts stay in localStorage. Signed-in carts save to the database. The profile page lists orders for that account, including earlier guest orders with the same email. If the tables are missing, run `supabase/accounts.sql`.

Owner page: `http://localhost:3000/admin`. It is not linked in the store nav. Sign in with the Supabase Auth Gmail and password for an email listed in `ADMIN_EMAILS`. From that page the owner can add, edit, and delete catalog products, and upload product photos. Catalog orders use the live database price. Products without photos keep the generated jacket drawing.

## Deploy
- `web/` → Vercel (root directory `web`, env vars as above).
- `server/` → Render / Railway / Fly (start command `npm start`). Set `CORS_ORIGIN` to your web URL.

## Notes
- Design-lab prices live in `web/lib/jacket.js` (display) and `server/src/price.js` (authoritative). Change both together.
- Catalog prices live in the storefront files and `server/src/catalog.js`. After a catalog edit, run `npm run catalog` in `server/`.
