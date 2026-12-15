const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

export async function fetchProducts() {
  const r = await fetch(`${API}/api/products`);
  if (!r.ok) throw new Error('products');
  return (await r.json()).products;
}
export async function postEnquiry(enquiry) {
  const r = await fetch(`${API}/api/enquiries`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(enquiry),
  });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(j.error || 'Could not send your message');
  return j;
}
export async function trackOrder(code, email) {
  const r = await fetch(`${API}/api/orders/track?code=${encodeURIComponent(code)}&email=${encodeURIComponent(email)}`);
  const j = await r.json().catch(() => ({}));
  if (!r.ok) { const e = new Error(j.error || 'Tracking is unavailable right now'); e.status = r.status; throw e; }
  return j.order;
}
export async function postOrder(order) {
  const r = await fetch(`${API}/api/orders`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(order),
  });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(j.error || 'Could not place the order');
  return j;
}
