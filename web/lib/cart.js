import { getAccessToken } from './account';

const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';
const KEY = 'a7cart';
const DESIGN_KEY = 'a7cart-design';
const OWNER_KEY = 'a7cart-owner';

let catalog = [];
let design = [];
let ready = false;
let syncQueue = Promise.resolve();
const subs = new Set();

function emit() {
  subs.forEach((fn) => fn());
}

function readJson(key, fallback) {
  try {
    const value = JSON.parse(localStorage.getItem(key) || 'null');
    return value ?? fallback;
  } catch {
    return fallback;
  }
}

function writeLocal() {
  localStorage.setItem(KEY, JSON.stringify(catalog));
  localStorage.setItem(DESIGN_KEY, JSON.stringify(design));
}

function catalogKey(item) {
  return `${item.slug}|${item.size}`;
}

export function mergeCatalog(base, extra) {
  const map = new Map();
  [...base, ...extra].forEach((item) => {
    if (!item?.slug || !item?.size) return;
    const key = catalogKey(item);
    const prev = map.get(key);
    const quantity = Math.min(10, (prev?.quantity || 0) + Number(item.quantity || 1));
    map.set(key, {
      slug: item.slug,
      size: item.size,
      quantity,
      name: item.name || prev?.name || item.slug,
      price: Number(item.price ?? prev?.price ?? 0),
      colorName: item.colorName || prev?.colorName || '',
      image: item.image || prev?.image || '',
    });
  });
  return [...map.values()];
}

async function saveRemote() {
  const token = await getAccessToken();
  if (!token) return;
  await fetch(`${API}/api/cart`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ items: { catalog, design } }),
  });
}

export function hydrateCart() {
  if (typeof window === 'undefined' || ready) return;
  catalog = Array.isArray(readJson(KEY, [])) ? readJson(KEY, []) : [];
  design = Array.isArray(readJson(DESIGN_KEY, [])) ? readJson(DESIGN_KEY, []) : [];
  ready = true;
  emit();
}

export function getCart() {
  return { catalog, design, ready };
}

export function subscribeCart(fn) {
  subs.add(fn);
  return () => subs.delete(fn);
}

async function syncNow(session) {
  hydrateCart();
  if (!session?.access_token) {
    writeLocal();
    emit();
    return;
  }
  const owner = session.user?.id || '';
  try {
    const r = await fetch(`${API}/api/cart`, {
      headers: { Authorization: `Bearer ${session.access_token}` },
    });
    if (!r.ok) throw new Error('Could not load cart');
    const data = await r.json();
    const remoteCatalog = Array.isArray(data.items?.catalog) ? data.items.catalog : [];
    const remoteDesign = Array.isArray(data.items?.design) ? data.items.design : [];
    const alreadyOwned = owner && localStorage.getItem(OWNER_KEY) === owner;
    if (alreadyOwned) {
      catalog = remoteCatalog;
      design = remoteDesign;
    } else {
      catalog = mergeCatalog(remoteCatalog, catalog);
      design = remoteDesign.length ? remoteDesign : design;
      if (owner) localStorage.setItem(OWNER_KEY, owner);
      writeLocal();
      await saveRemote();
      emit();
      return;
    }
    writeLocal();
  } catch {
    writeLocal();
  }
  emit();
}

export function syncCartForSession(session) {
  const run = syncQueue.then(() => syncNow(session), () => syncNow(session));
  syncQueue = run.catch(() => {});
  return run;
}

export function releaseCartSession() {
  catalog = [];
  design = [];
  ready = true;
  localStorage.removeItem(KEY);
  localStorage.removeItem(DESIGN_KEY);
  localStorage.removeItem(OWNER_KEY);
  emit();
}

export async function addCatalogItem(item) {
  hydrateCart();
  catalog = mergeCatalog(catalog, [{ ...item, quantity: item.quantity || 1 }]);
  writeLocal();
  emit();
  await saveRemote();
}

export async function updateCatalogItem(slug, size, quantity) {
  hydrateCart();
  catalog = catalog
    .map((item) => (item.slug === slug && item.size === size ? { ...item, quantity } : item))
    .filter((item) => item.quantity > 0);
  writeLocal();
  emit();
  await saveRemote();
}

export async function removeCatalogItem(slug, size) {
  hydrateCart();
  catalog = catalog.filter((item) => !(item.slug === slug && item.size === size));
  writeLocal();
  emit();
  await saveRemote();
}

export async function clearCatalogCart() {
  hydrateCart();
  catalog = [];
  writeLocal();
  emit();
  await saveRemote();
}

export async function setDesignCart(next) {
  hydrateCart();
  design = Array.isArray(next) ? next : [];
  writeLocal();
  emit();
  await saveRemote();
}

export function catalogCount() {
  return catalog.reduce((sum, item) => sum + Number(item.quantity || 0), 0);
}
