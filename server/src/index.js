import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import rateLimit from 'express-rate-limit';
import { z } from 'zod';
import { randomBytes } from 'node:crypto';
import { STYLES, LEATHERS, unitPrice } from './price.js';
import { db, checkConnection } from './supabase.js';

const { PORT = 4000, CORS_ORIGIN = 'http://localhost:3000' } = process.env;
const adminEmails = () => String(process.env.ADMIN_EMAILS || '')
  .split(',')
  .map((email) => email.trim().toLowerCase())
  .filter(Boolean);
const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL', '4XL', '5XL', '6XL'];
const STATUSES = ['new', 'confirmed', 'in_production', 'shipped', 'delivered'];
const PAYMENTS = ['Cash on delivery', 'Bank transfer', 'Card'];

const app = express();
app.use(cors({ origin: CORS_ORIGIN.split(',').map((s) => s.trim()) }));
app.use(express.json({ limit: '100kb' }));
const needDb = (_req, res, next) => (db ? next() : res.status(503).json({ error: 'Database not configured' }));
const dbFail = (res, error, fallback) => {
  console.error(error);
  if (error?.code === '42P01' || error?.code === 'PGRST205') {
    return res.status(503).json({ error: 'Database tables are missing. Run supabase/setup.sql and supabase/accounts.sql in the Supabase SQL editor.' });
  }
  if (error?.code === '42703' || error?.code === 'PGRST204') {
    return res.status(503).json({ error: 'Database columns are missing. Run supabase/images.sql and supabase/accounts.sql in the Supabase SQL editor.' });
  }
  return res.status(500).json({ error: fallback });
};
const needAdmin = async (req, res, next) => {
  try {
    const header = req.get('authorization') || '';
    const token = header.startsWith('Bearer ') ? header.slice(7).trim() : '';
    if (!token) return res.status(401).json({ error: 'Unauthorized' });
    const allowed = adminEmails();
    if (!allowed.length) return res.status(503).json({ error: 'Admin login is not configured' });
    const { data, error } = await db.auth.getUser(token);
    const email = String(data?.user?.email || '').trim().toLowerCase();
    if (error || !data?.user || !allowed.includes(email)) {
      return res.status(401).json({ error: 'Unauthorized' });
    }
    next();
  } catch (error) {
    console.error(error);
    res.status(401).json({ error: 'Unauthorized' });
  }
};
const readUser = async (req) => {
  try {
    const header = req.get('authorization') || '';
    const token = header.startsWith('Bearer ') ? header.slice(7).trim() : '';
    if (!token || !db) return null;
    const { data, error } = await db.auth.getUser(token);
    if (error || !data?.user) return null;
    return data.user;
  } catch {
    return null;
  }
};
const needUser = async (req, res, next) => {
  const user = await readUser(req);
  if (!user) return res.status(401).json({ error: 'Sign in required' });
  req.user = user;
  next();
};
const emptyCart = () => ({ catalog: [], design: [] });
const asCart = (value) => ({
  catalog: Array.isArray(value?.catalog) ? value.catalog : [],
  design: Array.isArray(value?.design) ? value.design : [],
});
async function ensureProfile(user, extra = {}) {
  const email = String(user.email || '').trim().toLowerCase();
  const full_name = String(extra.full_name ?? user.user_metadata?.full_name ?? '').trim();
  const phone = String(extra.phone ?? '').trim();
  const row = { id: user.id, email, full_name, phone };
  const { data: existing } = await db.from('profiles').select('id,full_name,phone').eq('id', user.id).maybeSingle();
  if (!existing) {
    const { data, error } = await db.from('profiles').insert(row).select('id,email,full_name,phone,created_at').maybeSingle();
    if (error) throw error;
    return data;
  }
  if (extra.full_name !== undefined || extra.phone !== undefined) {
    const { data, error } = await db.from('profiles').update({
      full_name: extra.full_name !== undefined ? full_name : existing.full_name,
      phone: extra.phone !== undefined ? phone : existing.phone,
      email,
    }).eq('id', user.id).select('id,email,full_name,phone,created_at').maybeSingle();
    if (error) throw error;
    return data;
  }
  const { data, error } = await db.from('profiles').select('id,email,full_name,phone,created_at').eq('id', user.id).maybeSingle();
  if (error) throw error;
  return data;
}
async function pricedCatalog(items) {
  const lines = [];
  for (const item of items) {
    const { data, error } = await db.from('products')
      .select('slug,name,style,price,color_name,images')
      .eq('slug', item.slug)
      .eq('active', true)
      .maybeSingle();
    if (error) throw error;
    if (!data) {
      const missing = new Error('Unknown product');
      missing.status = 400;
      throw missing;
    }
    const quantity = Math.min(10, Math.max(1, Number(item.quantity || 1)));
    lines.push({
      slug: data.slug,
      name: data.name,
      size: item.size,
      quantity,
      price: data.price,
      style: data.style,
      colorName: data.color_name,
      image: Array.isArray(data.images) ? data.images[0] || '' : '',
    });
  }
  return lines;
}

const PRODUCT_COLS = 'slug,name,style,leather,leather_label,color_name,price,rating,reviews,category,featured,sort,images';
const IMAGE_BUCKET = 'product-images';
const IMAGE_TYPES = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
};
const MAX_PRODUCT_IMAGES = 8;
const imageBody = express.raw({ type: Object.keys(IMAGE_TYPES), limit: '5mb' });
const publicImageUrl = (path) => `${String(process.env.SUPABASE_URL || '').replace(/\/$/, '')}/storage/v1/object/public/${IMAGE_BUCKET}/${path}`;
const imagePathFromUrl = (url) => {
  const marker = `/storage/v1/object/public/${IMAGE_BUCKET}/`;
  const value = String(url || '');
  const at = value.indexOf(marker);
  return at >= 0 ? decodeURIComponent(value.slice(at + marker.length)) : '';
};
const asImages = (value) => (Array.isArray(value) ? value.filter((item) => typeof item === 'string' && item) : []);
async function removeStoredImages(urls) {
  const paths = asImages(urls).map(imagePathFromUrl).filter(Boolean);
  if (!paths.length) return;
  const { error } = await db.storage.from(IMAGE_BUCKET).remove(paths);
  if (error) console.error(error);
}
const ADMIN_PRODUCT_COLS = `${PRODUCT_COLS},active`;
const PRODUCT_CATEGORIES = [
  'varsity-jackets',
  'bomber-jackets',
  'puffer-jackets',
  'denim-jackets',
  'varsity-jackets/wool-leather',
  'varsity-jackets/all-wool',
  'varsity-jackets/faux-leather',
  'varsity-jackets/all-leather',
  'varsity-jackets/hooded',
  'varsity-jackets/retro',
  'varsity-jackets/satin',
  'varsity-jackets/fleece',
  'varsity-jackets/cotton-twill',
];
const styleForCategory = (category) => {
  if (category === 'bomber-jackets') return 'bomber';
  if (category === 'puffer-jackets') return 'puffer';
  if (category === 'denim-jackets') return 'denim';
  return 'varsity';
};
const ProductBody = z.object({
  slug: z.string().trim().toLowerCase().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/).min(2).max(80),
  name: z.string().trim().min(2).max(80),
  leather: z.enum(LEATHERS),
  leather_label: z.string().trim().min(2).max(60),
  color_name: z.string().trim().min(2).max(30),
  price: z.number().int().min(1).max(20000),
  rating: z.number().min(0).max(5).optional().default(4.5),
  reviews: z.number().int().min(0).max(100000).optional().default(0),
  category: z.enum(PRODUCT_CATEGORIES),
  featured: z.boolean().optional().default(false),
  sort: z.number().int().min(0).max(10000).optional().default(0),
  active: z.boolean().optional().default(true),
});
const ProductPatch = ProductBody.omit({ slug: true }).partial();

app.get('/api/health', async (_req, res) => {
  const c = await checkConnection();
  res.status(c.ok ? 200 : 503).json({ ok: c.ok, db: c.ok, ...(c.ok ? {} : { error: c.error }) });
});

app.get('/api/products', needDb, async (req, res) => {
  let q = db.from('products').select(PRODUCT_COLS).eq('active', true).order('sort');
  if (req.query.style) q = q.eq('style', String(req.query.style));
  if (req.query.category) q = q.eq('category', String(req.query.category));
  if (req.query.featured === '1' || req.query.featured === 'true') q = q.eq('featured', true);
  const { data, error } = await q;
  if (error) return dbFail(res, error, 'Could not load products');
  res.json({ products: data });
});

app.get('/api/products/:slug', needDb, async (req, res) => {
  const { data, error } = await db.from('products')
    .select(PRODUCT_COLS)
    .eq('slug', String(req.params.slug))
    .eq('active', true)
    .maybeSingle();
  if (error) return dbFail(res, error, 'Could not load product');
  if (!data) return res.status(404).json({ error: 'Product not found' });
  res.json({ product: data });
});

const Customer = z.object({
  name: z.string().trim().min(2).max(80),
  phone: z.string().regex(/^\+?[\d\s()-]{7,20}$/),
  email: z.string().email().max(120),
  country: z.string().trim().min(2).max(60),
  city: z.string().trim().min(2).max(60),
  address: z.string().trim().min(5).max(200),
});

const Design = z.object({
  style: z.enum(STYLES), leatherType: z.enum(LEATHERS),
  finish: z.string().max(20), colorName: z.string().max(30),
  color: z.string().regex(/^#[0-9a-f]{6}$/i),
  custom: z.number().optional(), measure: z.number().optional(),
  collar: z.string().max(20), zipper: z.string().max(20), pockets: z.string().max(20), cuffs: z.string().max(20),
  monogram: z.string().max(12), patches: z.array(z.string().max(20)).max(4), size: z.string().max(8),
}).passthrough();

const DesignOrder = z.object({
  customer: Customer,
  design: Design,
  quantity: z.number().int().min(1).max(10),
  payment: z.enum(PAYMENTS),
  notes: z.string().max(1000).optional().default(''),
  ack: z.literal(true),
});

const CatalogItem = z.object({
  slug: z.string().trim().min(2).max(80),
  size: z.enum(SIZES),
  quantity: z.number().int().min(1).max(10).optional().default(1),
});
const CatalogOrder = z.object({
  customer: Customer,
  product: z.object({
    slug: z.string().trim().min(2).max(80),
    size: z.enum(SIZES),
  }).optional(),
  items: z.array(CatalogItem).min(1).max(20).optional(),
  quantity: z.number().int().min(1).max(10).optional().default(1),
  payment: z.enum(PAYMENTS),
  notes: z.string().max(1000).optional().default(''),
  ack: z.literal(true),
}).refine((value) => Boolean(value.product || value.items?.length));
const CartBody = z.object({
  items: z.object({
    catalog: z.array(z.object({
      slug: z.string().trim().min(2).max(80),
      size: z.enum(SIZES),
      quantity: z.number().int().min(1).max(10).optional().default(1),
    })).max(30).optional().default([]),
    design: z.array(z.record(z.any())).max(20).optional().default([]),
  }),
});
const ProfilePatch = z.object({
  full_name: z.string().trim().min(2).max(80).optional(),
  phone: z.string().trim().max(30).optional(),
});

app.post('/api/orders', rateLimit({ windowMs: 60_000, limit: 10 }), needDb, async (req, res) => {
  const catalog = CatalogOrder.safeParse(req.body);
  const design = DesignOrder.safeParse(req.body);
  if (!catalog.success && !design.success) {
    return res.status(400).json({ error: 'Invalid order', details: (req.body?.product || req.body?.items ? catalog : design).error.flatten() });
  }

  const code = 'ORD-' + randomBytes(4).toString('hex').toUpperCase();
  const user = await readUser(req);

  if (catalog.success) {
    const o = catalog.data;
    const requested = o.items?.length
      ? o.items
      : [{ slug: o.product.slug, size: o.product.size, quantity: o.quantity }];
    let lines;
    try {
      lines = await pricedCatalog(requested);
    } catch (error) {
      if (error.status === 400) return res.status(400).json({ error: 'Unknown product' });
      return dbFail(res, error, 'Could not load product');
    }
    const quantity = lines.reduce((sum, line) => sum + line.quantity, 0);
    if (quantity < 1 || quantity > 50) return res.status(400).json({ error: 'Check the cart quantities' });
    const total = lines.reduce((sum, line) => sum + line.price * line.quantity, 0);
    const first = lines[0];
    const { error } = await db.from('orders').insert({
      order_code: code,
      customer: o.customer,
      design: {
        kind: 'catalog',
        slug: first.slug,
        name: first.name,
        size: first.size,
        price: first.price,
        style: first.style,
        colorName: first.colorName,
        items: lines,
      },
      quantity,
      total,
      payment: o.payment,
      notes: o.notes,
      kind: 'catalog',
      product_slug: first.slug,
      size: lines.length === 1 ? first.size : 'mixed',
      user_id: user?.id || null,
    });
    if (error) return dbFail(res, error, 'Could not save order');
    if (user) {
      try { await ensureProfile(user); } catch (profileError) { console.error(profileError); }
      await db.from('carts').upsert({ user_id: user.id, items: emptyCart(), updated_at: new Date().toISOString() });
    }
    return res.status(201).json({ id: code, total });
  }

  const o = design.data;
  const total = unitPrice(o.design) * o.quantity; // never trust a client-sent price
  const { error } = await db.from('orders').insert({
    order_code: code,
    customer: o.customer,
    design: o.design,
    quantity: o.quantity,
    total,
    payment: o.payment,
    notes: o.notes,
    kind: 'design',
    size: o.design.size,
    user_id: user?.id || null,
  });
  if (error) return dbFail(res, error, 'Could not save order');
  if (user) {
    try { await ensureProfile(user); } catch (profileError) { console.error(profileError); }
  }
  res.status(201).json({ id: code, total });
});

app.get('/api/cart', needDb, needUser, async (req, res) => {
  const { data, error } = await db.from('carts').select('items').eq('user_id', req.user.id).maybeSingle();
  if (error) return dbFail(res, error, 'Could not load cart');
  res.json({ items: asCart(data?.items) });
});

app.put('/api/cart', needDb, needUser, async (req, res) => {
  const parsed = CartBody.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: 'Check the cart items' });
  try {
    await ensureProfile(req.user);
    const catalog = parsed.data.items.catalog.length ? await pricedCatalog(parsed.data.items.catalog) : [];
    const items = { catalog, design: parsed.data.items.design };
    const { error } = await db.from('carts').upsert({
      user_id: req.user.id,
      items,
      updated_at: new Date().toISOString(),
    });
    if (error) return dbFail(res, error, 'Could not save cart');
    res.json({ items });
  } catch (error) {
    if (error.status === 400) return res.status(400).json({ error: 'Unknown product' });
    return dbFail(res, error, 'Could not save cart');
  }
});

app.get('/api/account', needDb, needUser, async (req, res) => {
  try {
    const profile = await ensureProfile(req.user);
    const email = String(req.user.email || '').trim().toLowerCase();
    const { data, error } = await db.from('orders')
      .select('order_code,status,created_at,quantity,total,payment,kind,product_slug,size,design,customer,user_id')
      .order('created_at', { ascending: false })
      .limit(100);
    if (error) return dbFail(res, error, 'Could not load orders');
    const orders = (data || [])
      .filter((row) => row.user_id === req.user.id || String(row.customer?.email || '').toLowerCase() === email)
      .map((row) => ({
        code: row.order_code,
        status: row.status,
        created_at: row.created_at,
        quantity: row.quantity,
        total: row.total,
        payment: row.payment,
        kind: row.kind,
        product_slug: row.product_slug,
        size: row.size,
        name: row.design?.name || row.product_slug,
        style: row.design?.style,
        items: Array.isArray(row.design?.items) ? row.design.items : [],
      }));
    res.json({ profile, orders });
  } catch (error) {
    return dbFail(res, error, 'Could not load profile');
  }
});

app.patch('/api/account', needDb, needUser, async (req, res) => {
  const parsed = ProfilePatch.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: 'Check the profile fields' });
  try {
    const profile = await ensureProfile(req.user, parsed.data);
    res.json({ profile });
  } catch (error) {
    return dbFail(res, error, 'Could not save profile');
  }
});

const Enquiry = z.object({
  kind: z.enum(['bulk', 'contact']),
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().email().max(120),
  phone: z.string().trim().max(30).optional().default(''),
  organization: z.string().trim().max(140).optional().default(''),
  quantity: z.number().int().min(0).max(100000).optional(),
  style: z.string().max(60).optional().default(''),
  deadline: z.string().max(40).optional().default(''),
  topic: z.string().max(60).optional().default(''),
  message: z.string().trim().min(5).max(2000),
});

app.post('/api/enquiries', rateLimit({ windowMs: 60_000, limit: 5 }), needDb, async (req, res) => {
  const p = Enquiry.safeParse(req.body);
  if (!p.success) return res.status(400).json({ error: 'Please check the form fields', details: p.error.flatten() });
  const { kind, ...payload } = p.data;
  const { error } = await db.from('enquiries').insert({ kind, email: payload.email, payload });
  if (error) return dbFail(res, error, 'Could not save your message');
  res.status(201).json({ ok: true });
});

const Newsletter = z.object({
  email: z.string().trim().email().max(120),
});

app.post('/api/newsletter', rateLimit({ windowMs: 60_000, limit: 8 }), needDb, async (req, res) => {
  const p = Newsletter.safeParse(req.body);
  if (!p.success) return res.status(400).json({ error: 'Enter a valid email address.' });
  const email = p.data.email.toLowerCase();
  const { error } = await db.from('newsletter_signups').upsert(
    { email, offer: 'first-order-10' },
    { onConflict: 'email', ignoreDuplicates: true },
  );
  if (error) return dbFail(res, error, 'Could not save your email. Write to hello@atelier7.com and we will send the offer.');
  res.status(201).json({ ok: true });
});

// Public tracking: requires both the order code and the email it was placed with.
app.get('/api/orders/track', rateLimit({ windowMs: 60_000, limit: 20 }), needDb, async (req, res) => {
  const code = String(req.query.code || '').trim().toUpperCase();
  const email = String(req.query.email || '').trim().toLowerCase();
  if (!/^ORD-[0-9A-F]{8}$/.test(code) || !email) return res.status(400).json({ error: 'Order number and email are required' });
  const { data, error } = await db.from('orders')
    .select('order_code,status,created_at,quantity,total,customer,kind,product_slug,size')
    .eq('order_code', code).maybeSingle();
  if (error) return dbFail(res, error, 'Tracking is unavailable');
  if (!data || String(data.customer?.email || '').toLowerCase() !== email) {
    return res.status(404).json({ error: 'No order found with that number and email' });
  }
  res.json({
    order: {
      code: data.order_code,
      status: data.status,
      created_at: data.created_at,
      quantity: data.quantity,
      total: data.total,
      kind: data.kind,
      product_slug: data.product_slug,
      size: data.size,
    },
  });
});

// Owner view: Authorization: Bearer <supabase access token> for an email in ADMIN_EMAILS
app.get('/api/orders', needDb, needAdmin, async (_req, res) => {
  const { data, error } = await db.from('orders').select('*').order('created_at', { ascending: false }).limit(100);
  if (error) return dbFail(res, error, 'Could not load orders');
  res.json({ orders: data });
});

app.patch('/api/orders/:code', needDb, needAdmin, async (req, res) => {
  const code = String(req.params.code || '').trim().toUpperCase();
  const status = String(req.body?.status || '');
  if (!/^ORD-[0-9A-F]{8}$/.test(code) || !STATUSES.includes(status)) {
    return res.status(400).json({ error: 'Order code and a valid status are required' });
  }
  const { data, error } = await db.from('orders').update({ status }).eq('order_code', code).select('order_code,status').maybeSingle();
  if (error) return dbFail(res, error, 'Could not update order');
  if (!data) return res.status(404).json({ error: 'Order not found' });
  res.json({ order: data });
});

app.get('/api/enquiries', needDb, needAdmin, async (_req, res) => {
  const { data, error } = await db.from('enquiries').select('*').order('created_at', { ascending: false }).limit(100);
  if (error) return dbFail(res, error, 'Could not load enquiries');
  res.json({ enquiries: data });
});

app.get('/api/newsletter', needDb, needAdmin, async (_req, res) => {
  const { data, error } = await db.from('newsletter_signups').select('email,offer,created_at').order('created_at', { ascending: false }).limit(500);
  if (error) return dbFail(res, error, 'Could not load newsletter signups');
  res.json({ signups: data });
});

app.get('/api/admin/products', needDb, needAdmin, async (_req, res) => {
  const { data, error } = await db.from('products').select(ADMIN_PRODUCT_COLS).order('sort').order('name');
  if (error) return dbFail(res, error, 'Could not load products');
  res.json({ products: data });
});

app.post('/api/admin/products', needDb, needAdmin, async (req, res) => {
  const parsed = ProductBody.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: 'Check the product fields', details: parsed.error.flatten() });
  const row = { ...parsed.data, style: styleForCategory(parsed.data.category) };
  const { data, error } = await db.from('products').insert(row).select(ADMIN_PRODUCT_COLS).maybeSingle();
  if (error?.code === '23505') return res.status(409).json({ error: 'That product slug already exists' });
  if (error) return dbFail(res, error, 'Could not add product');
  res.status(201).json({ product: data });
});

app.patch('/api/admin/products/:slug', needDb, needAdmin, async (req, res) => {
  const slug = String(req.params.slug || '').trim().toLowerCase();
  const parsed = ProductPatch.safeParse(req.body);
  if (!slug || !parsed.success) return res.status(400).json({ error: 'Check the product fields' });
  const patch = { ...parsed.data };
  if (patch.category) patch.style = styleForCategory(patch.category);
  if (!Object.keys(patch).length) return res.status(400).json({ error: 'No product changes sent' });
  const { data, error } = await db.from('products').update(patch).eq('slug', slug).select(ADMIN_PRODUCT_COLS).maybeSingle();
  if (error) return dbFail(res, error, 'Could not update product');
  if (!data) return res.status(404).json({ error: 'Product not found' });
  res.json({ product: data });
});

app.delete('/api/admin/products/:slug', needDb, needAdmin, async (req, res) => {
  const slug = String(req.params.slug || '').trim().toLowerCase();
  if (!slug) return res.status(400).json({ error: 'Product slug is required' });
  const { data: existing, error: loadError } = await db.from('products').select('slug,images').eq('slug', slug).maybeSingle();
  if (loadError) return dbFail(res, loadError, 'Could not delete product');
  if (!existing) return res.status(404).json({ error: 'Product not found' });
  const { data, error } = await db.from('products').delete().eq('slug', slug).select('slug').maybeSingle();
  if (error) return dbFail(res, error, 'Could not delete product');
  if (!data) return res.status(404).json({ error: 'Product not found' });
  await removeStoredImages(existing.images);
  const listed = await db.storage.from(IMAGE_BUCKET).list(slug);
  const leftover = (listed.data || []).map((file) => `${slug}/${file.name}`);
  if (leftover.length) await db.storage.from(IMAGE_BUCKET).remove(leftover);
  res.json({ ok: true, slug: data.slug });
});

app.post('/api/admin/products/:slug/images', needDb, needAdmin, imageBody, async (req, res) => {
  const slug = String(req.params.slug || '').trim().toLowerCase();
  const type = String(req.get('content-type') || '').split(';')[0].trim().toLowerCase();
  const ext = IMAGE_TYPES[type];
  if (!slug || !ext) return res.status(400).json({ error: 'Use a JPG, PNG, or WebP image' });
  if (!Buffer.isBuffer(req.body) || !req.body.length) return res.status(400).json({ error: 'Choose an image file' });
  const { data: product, error: loadError } = await db.from('products').select('slug,images').eq('slug', slug).maybeSingle();
  if (loadError) return dbFail(res, loadError, 'Could not load product');
  if (!product) return res.status(404).json({ error: 'Product not found' });
  const images = asImages(product.images);
  if (images.length >= MAX_PRODUCT_IMAGES) return res.status(400).json({ error: 'A product can have up to 8 images' });
  const path = `${slug}/${Date.now()}-${randomBytes(4).toString('hex')}.${ext}`;
  const uploaded = await db.storage.from(IMAGE_BUCKET).upload(path, req.body, { contentType: type, upsert: false });
  if (uploaded.error) {
    console.error(uploaded.error);
    return res.status(500).json({ error: 'Could not upload image' });
  }
  const url = publicImageUrl(path);
  const next = [...images, url];
  const { data, error } = await db.from('products').update({ images: next }).eq('slug', slug).select(ADMIN_PRODUCT_COLS).maybeSingle();
  if (error) {
    await db.storage.from(IMAGE_BUCKET).remove([path]);
    return dbFail(res, error, 'Could not save image');
  }
  res.status(201).json({ product: data, url });
});

app.delete('/api/admin/products/:slug/images', needDb, needAdmin, async (req, res) => {
  const slug = String(req.params.slug || '').trim().toLowerCase();
  const url = String(req.body?.url || '').trim();
  if (!slug || !url) return res.status(400).json({ error: 'Product slug and image URL are required' });
  const { data: product, error: loadError } = await db.from('products').select('slug,images').eq('slug', slug).maybeSingle();
  if (loadError) return dbFail(res, loadError, 'Could not load product');
  if (!product) return res.status(404).json({ error: 'Product not found' });
  const images = asImages(product.images);
  if (!images.includes(url)) return res.status(404).json({ error: 'Image not found' });
  const next = images.filter((item) => item !== url);
  const { data, error } = await db.from('products').update({ images: next }).eq('slug', slug).select(ADMIN_PRODUCT_COLS).maybeSingle();
  if (error) return dbFail(res, error, 'Could not remove image');
  await removeStoredImages([url]);
  res.json({ product: data });
});

app.listen(PORT, async () => {
  console.log(`API on http://localhost:${PORT}`);
  const c = await checkConnection();
  console.log(c.ok ? 'Supabase: connected' : `Supabase: ${c.error}`);
});
