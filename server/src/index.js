import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import rateLimit from 'express-rate-limit';
import { createClient } from '@supabase/supabase-js';
import { z } from 'zod';
import { randomBytes } from 'node:crypto';
import { STYLES, LEATHERS, unitPrice } from './price.js';

const { PORT = 4000, SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, CORS_ORIGIN = 'http://localhost:3000', ADMIN_TOKEN } = process.env;
const db = SUPABASE_URL && SUPABASE_SERVICE_ROLE_KEY
  ? createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false } })
  : null;

const app = express();
app.use(cors({ origin: CORS_ORIGIN.split(',').map((s) => s.trim()) }));
app.use(express.json({ limit: '100kb' }));
const needDb = (_req, res, next) => (db ? next() : res.status(503).json({ error: 'Database not configured' }));

app.get('/api/health', (_req, res) => res.json({ ok: true, db: !!db }));

app.get('/api/products', needDb, async (req, res) => {
  let q = db.from('products')
    .select('slug,name,style,leather,leather_label,color_name,price,rating')
    .eq('active', true).order('sort');
  if (req.query.style) q = q.eq('style', String(req.query.style));
  const { data, error } = await q;
  if (error) return res.status(500).json({ error: error.message });
  res.json({ products: data });
});

const Design = z.object({
  style: z.enum(STYLES), leatherType: z.enum(LEATHERS),
  finish: z.string().max(20), colorName: z.string().max(30),
  color: z.string().regex(/^#[0-9a-f]{6}$/i),
  custom: z.number().optional(), measure: z.number().optional(),
  collar: z.string().max(20), zipper: z.string().max(20), pockets: z.string().max(20), cuffs: z.string().max(20),
  monogram: z.string().max(12), patches: z.array(z.string().max(20)).max(4), size: z.string().max(5),
}).passthrough();

const Order = z.object({
  customer: z.object({
    name: z.string().trim().min(2).max(80),
    phone: z.string().regex(/^\+?[\d\s()-]{7,20}$/),
    email: z.string().email().max(120),
    country: z.string().trim().min(2).max(60),
    city: z.string().trim().min(2).max(60),
    address: z.string().trim().min(5).max(200),
  }),
  design: Design,
  quantity: z.number().int().min(1).max(10),
  payment: z.enum(['Cash on delivery', 'Bank transfer', 'Card']),
  notes: z.string().max(1000).optional().default(''),
  ack: z.literal(true),
});

app.post('/api/orders', rateLimit({ windowMs: 60_000, limit: 10 }), needDb, async (req, res) => {
  const p = Order.safeParse(req.body);
  if (!p.success) return res.status(400).json({ error: 'Invalid order', details: p.error.flatten() });
  const o = p.data;
  const total = unitPrice(o.design) * o.quantity; // never trust a client-sent price
  const code = 'ORD-' + randomBytes(4).toString('hex').toUpperCase();
  const { error } = await db.from('orders').insert({
    order_code: code, customer: o.customer, design: o.design,
    quantity: o.quantity, total, payment: o.payment, notes: o.notes,
  });
  if (error) { console.error(error); return res.status(500).json({ error: 'Could not save order' }); }
  res.status(201).json({ id: code, total });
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
  if (error) { console.error(error); return res.status(500).json({ error: 'Could not save your message' }); }
  res.status(201).json({ ok: true });
});

// Public tracking: requires both the order code and the email it was placed with.
app.get('/api/orders/track', rateLimit({ windowMs: 60_000, limit: 20 }), needDb, async (req, res) => {
  const code = String(req.query.code || '').trim().toUpperCase();
  const email = String(req.query.email || '').trim().toLowerCase();
  if (!/^ORD-[0-9A-F]{8}$/.test(code) || !email) return res.status(400).json({ error: 'Order number and email are required' });
  const { data, error } = await db.from('orders')
    .select('order_code,status,created_at,quantity,total,customer')
    .eq('order_code', code).maybeSingle();
  if (error) return res.status(500).json({ error: 'Tracking is unavailable' });
  if (!data || String(data.customer?.email || '').toLowerCase() !== email) {
    return res.status(404).json({ error: 'No order found with that number and email' });
  }
  res.json({ order: { code: data.order_code, status: data.status, created_at: data.created_at, quantity: data.quantity, total: data.total } });
});

// Owner view: curl -H "x-admin-token: <ADMIN_TOKEN>" http://localhost:4000/api/orders
app.get('/api/orders', needDb, async (req, res) => {
  if (!ADMIN_TOKEN || req.get('x-admin-token') !== ADMIN_TOKEN) return res.status(401).json({ error: 'Unauthorized' });
  const { data, error } = await db.from('orders').select('*').order('created_at', { ascending: false }).limit(100);
  if (error) return res.status(500).json({ error: error.message });
  res.json({ orders: data });
});

app.listen(PORT, () => console.log(`API on :${PORT} (db ${db ? 'connected' : 'NOT configured'})`));
