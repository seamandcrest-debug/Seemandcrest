'use client';
import { useEffect, useMemo, useState } from 'react';
import { adminRequest, adminUploadImage } from '../lib/api';
import { supabase } from '../lib/supabase';
import { ORDER_STATUSES } from '../lib/support';

const CATEGORIES = [
  ['varsity-jackets', 'Varsity Jackets'],
  ['varsity-jackets/wool-leather', 'Wool Leather'],
  ['varsity-jackets/all-wool', 'All Wool'],
  ['varsity-jackets/faux-leather', 'Faux Leather'],
  ['varsity-jackets/all-leather', 'Full Leather'],
  ['varsity-jackets/hooded', 'Hooded Style'],
  ['varsity-jackets/retro', 'Retro Style'],
  ['varsity-jackets/satin', 'Polyester Satin'],
  ['varsity-jackets/fleece', 'Cotton Fleece'],
  ['varsity-jackets/cotton-twill', 'Cotton Twill'],
  ['bomber-jackets', 'Bomber Jackets'],
  ['puffer-jackets', 'Puffer Jackets'],
  ['denim-jackets', 'Denim Jackets'],
];
const LEATHERS = [
  ['cow', 'Cowhide'],
  ['lamb', 'Lambskin'],
  ['goat', 'Goatskin'],
  ['buff', 'Buffalo'],
  ['suede', 'Suede'],
  ['pu', 'Vegan PU'],
];
const EMPTY_PRODUCT = {
  slug: '',
  name: '',
  category: 'bomber-jackets',
  leather: 'cow',
  leather_label: '',
  color_name: '',
  price: '',
  rating: '4.5',
  reviews: '0',
  featured: false,
  active: true,
  sort: '0',
};

function money(value) {
  return `$${Number(value || 0).toFixed(0)}`;
}

function productPayload(form) {
  return {
    slug: form.slug.trim().toLowerCase(),
    name: form.name.trim(),
    category: form.category,
    leather: form.leather,
    leather_label: form.leather_label.trim(),
    color_name: form.color_name.trim(),
    price: Number(form.price),
    rating: Number(form.rating),
    reviews: Number(form.reviews),
    featured: Boolean(form.featured),
    active: Boolean(form.active),
    sort: Number(form.sort || 0),
  };
}

const IMAGE_ACCEPT = 'image/jpeg,image/png,image/webp';
const IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

function ProductImages({ images = [], pending = [], onPick, onRemove, onRemovePending, disabled }) {
  return (
    <div className="admin-images">
      <span>Product images</span>
      <div className="admin-image-list">
        {images.map((url) => (
          <div key={url} className="admin-image">
            <img src={url} alt="" />
            {onRemove ? (
              <button type="button" className="btn" onClick={() => onRemove(url)} disabled={disabled}>Remove</button>
            ) : null}
          </div>
        ))}
        {pending.map((item, index) => (
          <div key={item.preview} className="admin-image">
            <img src={item.preview} alt="" />
            <button type="button" className="btn" onClick={() => onRemovePending(index)} disabled={disabled}>Remove</button>
          </div>
        ))}
      </div>
      <input
        type="file"
        accept={IMAGE_ACCEPT}
        multiple
        disabled={disabled}
        onChange={(e) => {
          onPick([...e.target.files]);
          e.target.value = '';
        }}
      />
      <p>JPG, PNG, or WebP. Up to 8 images, 5 MB each. The first image is the store photo.</p>
    </div>
  );
}

function takeImageFiles(files, currentCount) {
  const next = [];
  for (const file of files) {
    if (!IMAGE_TYPES.includes(file.type)) throw new Error('Use a JPG, PNG, or WebP image.');
    if (file.size > 5 * 1024 * 1024) throw new Error('Each image must be 5 MB or smaller.');
    next.push(file);
  }
  if (currentCount + next.length > 8) throw new Error('A product can have up to 8 images.');
  return next;
}

function ProductFields({ form, setForm, slugLocked }) {
  const set = (key, value) => setForm((current) => ({ ...current, [key]: value }));
  return (
    <>
      <div className="ef-row">
        <label>
          Name
          <input value={form.name} onChange={(e) => set('name', e.target.value)} required />
        </label>
        <label>
          Slug
          <input
            value={form.slug}
            onChange={(e) => set('slug', e.target.value)}
            required
            disabled={slugLocked}
          />
        </label>
      </div>
      <div className="ef-row">
        <label>
          Category
          <select value={form.category} onChange={(e) => set('category', e.target.value)}>
            {CATEGORIES.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
          </select>
        </label>
        <label>
          Leather
          <select value={form.leather} onChange={(e) => set('leather', e.target.value)}>
            {LEATHERS.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
          </select>
        </label>
      </div>
      <div className="ef-row">
        <label>
          Material label
          <input value={form.leather_label} onChange={(e) => set('leather_label', e.target.value)} required />
        </label>
        <label>
          Colour
          <input value={form.color_name} onChange={(e) => set('color_name', e.target.value)} required />
        </label>
      </div>
      <div className="ef-row">
        <label>
          Price
          <input type="number" min="1" value={form.price} onChange={(e) => set('price', e.target.value)} required />
        </label>
        <label>
          Sort
          <input type="number" min="0" value={form.sort} onChange={(e) => set('sort', e.target.value)} />
        </label>
      </div>
      <div className="ef-row">
        <label>
          Rating
          <input type="number" min="0" max="5" step="0.1" value={form.rating} onChange={(e) => set('rating', e.target.value)} />
        </label>
        <label>
          Reviews
          <input type="number" min="0" value={form.reviews} onChange={(e) => set('reviews', e.target.value)} />
        </label>
      </div>
      <div className="admin-checks">
        <label>
          <input type="checkbox" checked={form.featured} onChange={(e) => set('featured', e.target.checked)} />
          Featured on homepage
        </label>
        <label>
          <input type="checkbox" checked={form.active} onChange={(e) => set('active', e.target.checked)} />
          Visible in the store
        </label>
      </div>
    </>
  );
}

export default function AdminPanel() {
  const [session, setSession] = useState(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [tab, setTab] = useState('orders');
  const [orders, setOrders] = useState([]);
  const [enquiries, setEnquiries] = useState([]);
  const [signups, setSignups] = useState([]);
  const [products, setProducts] = useState([]);
  const [query, setQuery] = useState('');
  const [draft, setDraft] = useState(EMPTY_PRODUCT);
  const [draftFiles, setDraftFiles] = useState([]);
  const [editing, setEditing] = useState('');
  const [editForm, setEditForm] = useState(EMPTY_PRODUCT);
  const [editImages, setEditImages] = useState([]);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [ready, setReady] = useState(false);

  async function load(accessToken = session?.access_token) {
    if (!accessToken) return;
    setBusy(true);
    setError('');
    try {
      const [orderData, enquiryData, newsData, productData] = await Promise.all([
        adminRequest('/api/orders', accessToken),
        adminRequest('/api/enquiries', accessToken),
        adminRequest('/api/newsletter', accessToken),
        adminRequest('/api/admin/products', accessToken),
      ]);
      setOrders(orderData.orders || []);
      setEnquiries(enquiryData.enquiries || []);
      setSignups(newsData.signups || []);
      setProducts(productData.products || []);
    } catch (err) {
      if (err.status === 401) {
        await supabase?.auth.signOut();
        setSession(null);
        setError('This account cannot open admin.');
      } else {
        setError(err.message || 'Could not load admin data');
      }
      setOrders([]);
      setEnquiries([]);
      setSignups([]);
      setProducts([]);
    }
    setBusy(false);
  }

  useEffect(() => {
    if (!supabase) {
      setError('Admin login is not configured.');
      setReady(true);
      return undefined;
    }
    let active = true;
    supabase.auth.getSession().then(({ data }) => {
      if (!active) return;
      setSession(data.session || null);
      setReady(true);
    });
    const { data: sub } = supabase.auth.onAuthStateChange((_event, next) => {
      setSession(next);
    });
    return () => {
      active = false;
      sub.subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (session?.access_token) load(session.access_token);
  }, [session?.access_token]);

  async function signIn(e) {
    e.preventDefault();
    if (!supabase) return;
    setBusy(true);
    setError('');
    const { data, error: signError } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });
    if (signError || !data.session) {
      setError(signError?.message === 'Email not confirmed'
        ? 'Confirm this email in Supabase first.'
        : 'Email or password is wrong.');
      setBusy(false);
      return;
    }
    setPassword('');
    setSession(data.session);
  }

  async function updateStatus(code, status) {
    setBusy(true);
    setError('');
    try {
      await adminRequest(`/api/orders/${encodeURIComponent(code)}`, session.access_token, {
        method: 'PATCH',
        body: JSON.stringify({ status }),
      });
      setOrders((rows) => rows.map((row) => (row.order_code === code ? { ...row, status } : row)));
    } catch (err) {
      setError(err.message || 'Could not update status');
    }
    setBusy(false);
  }

  async function addProduct(e) {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      const { product } = await adminRequest('/api/admin/products', session.access_token, {
        method: 'POST',
        body: JSON.stringify(productPayload(draft)),
      });
      let saved = product;
      for (const item of draftFiles) {
        const uploaded = await adminUploadImage(product.slug, session.access_token, item.file);
        saved = uploaded.product;
      }
      draftFiles.forEach((item) => URL.revokeObjectURL(item.preview));
      setProducts((rows) => [...rows, saved].sort((a, b) => a.sort - b.sort || a.name.localeCompare(b.name)));
      setDraft(EMPTY_PRODUCT);
      setDraftFiles([]);
    } catch (err) {
      setError(err.message || 'Could not add product');
    }
    setBusy(false);
  }

  function startEdit(product) {
    setEditing(product.slug);
    setEditForm({
      slug: product.slug,
      name: product.name,
      category: product.category,
      leather: product.leather,
      leather_label: product.leather_label || '',
      color_name: product.color_name,
      price: String(product.price),
      rating: String(product.rating ?? 4.5),
      reviews: String(product.reviews ?? 0),
      featured: Boolean(product.featured),
      active: product.active !== false,
      sort: String(product.sort ?? 0),
    });
    setEditImages(Array.isArray(product.images) ? product.images : []);
  }

  function pickDraftFiles(files) {
    try {
      const next = takeImageFiles(files, draftFiles.length);
      setDraftFiles((rows) => [...rows, ...next.map((file) => ({ file, preview: URL.createObjectURL(file) }))]);
      setError('');
    } catch (err) {
      setError(err.message);
    }
  }

  function removeDraftFile(index) {
    setDraftFiles((rows) => {
      const copy = [...rows];
      const [removed] = copy.splice(index, 1);
      if (removed) URL.revokeObjectURL(removed.preview);
      return copy;
    });
  }

  async function addEditImages(files) {
    setBusy(true);
    setError('');
    try {
      const next = takeImageFiles(files, editImages.length);
      let images = editImages;
      let product = null;
      for (const file of next) {
        const uploaded = await adminUploadImage(editing, session.access_token, file);
        product = uploaded.product;
        images = Array.isArray(product.images) ? product.images : images;
      }
      setEditImages(images);
      if (product) setProducts((rows) => rows.map((row) => (row.slug === product.slug ? product : row)));
    } catch (err) {
      setError(err.message || 'Could not upload image');
    }
    setBusy(false);
  }

  async function removeEditImage(url) {
    setBusy(true);
    setError('');
    try {
      const { product } = await adminRequest(`/api/admin/products/${encodeURIComponent(editing)}/images`, session.access_token, {
        method: 'DELETE',
        body: JSON.stringify({ url }),
      });
      setEditImages(Array.isArray(product.images) ? product.images : []);
      setProducts((rows) => rows.map((row) => (row.slug === product.slug ? product : row)));
    } catch (err) {
      setError(err.message || 'Could not remove image');
    }
    setBusy(false);
  }

  async function saveProduct(e) {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      const payload = productPayload(editForm);
      delete payload.slug;
      const { product } = await adminRequest(`/api/admin/products/${encodeURIComponent(editing)}`, session.access_token, {
        method: 'PATCH',
        body: JSON.stringify(payload),
      });
      setProducts((rows) => rows.map((row) => (row.slug === product.slug ? product : row)));
      setEditing('');
    } catch (err) {
      setError(err.message || 'Could not update product');
    }
    setBusy(false);
  }

  async function removeProduct(slug) {
    if (!window.confirm(`Delete ${slug} from the store?`)) return;
    setBusy(true);
    setError('');
    try {
      await adminRequest(`/api/admin/products/${encodeURIComponent(slug)}`, session.access_token, {
        method: 'DELETE',
      });
      setProducts((rows) => rows.filter((row) => row.slug !== slug));
      if (editing === slug) setEditing('');
    } catch (err) {
      setError(err.message || 'Could not delete product');
    }
    setBusy(false);
  }

  async function signOut() {
    await supabase?.auth.signOut();
    setSession(null);
    setPassword('');
    setOrders([]);
    setEnquiries([]);
    setSignups([]);
    setProducts([]);
    setError('');
  }

  const visibleProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return products;
    return products.filter((product) => (
      product.name.toLowerCase().includes(q)
      || product.slug.includes(q)
      || String(product.category || '').includes(q)
    ));
  }, [products, query]);

  if (!ready) {
    return <p>Checking sign-in…</p>;
  }

  if (!session) {
    return (
      <form className="ef admin-login" onSubmit={signIn}>
        <label>
          Gmail
          <input
            type="email"
            autoComplete="username"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </label>
        <label>
          Password
          <input
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </label>
        {error ? <p className="pp-order-error" role="alert">{error}</p> : null}
        <p className="auth-forgot">
          <a
            className="btn ghost"
            href={email.trim() ? `/forgot-password?email=${encodeURIComponent(email.trim())}&next=/admin` : '/forgot-password?next=/admin'}
          >
            Forgot password
          </a>
        </p>
        <button className="btn acc" type="submit" disabled={busy || !email.trim() || !password}>
          {busy ? 'Signing in…' : 'Sign in'}
        </button>
      </form>
    );
  }

  return (
    <div className="admin">
      <div className="admin-bar">
        <div className="admin-tabs" role="tablist" aria-label="Admin sections">
          {[
            ['orders', `Orders (${orders.length})`],
            ['products', `Products (${products.length})`],
            ['enquiries', `Enquiries (${enquiries.length})`],
            ['newsletter', `Newsletter (${signups.length})`],
          ].map(([id, label]) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={tab === id}
              className={tab === id ? 'on' : undefined}
              onClick={() => setTab(id)}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="admin-actions">
          <button type="button" className="btn" onClick={() => load()} disabled={busy}>Refresh</button>
          <button type="button" className="btn" onClick={signOut}>Sign out</button>
        </div>
      </div>
      {error ? <p className="pp-order-error" role="alert">{error}</p> : null}

      {tab === 'orders' ? (
        <div className="admin-list">
          {orders.length ? orders.map((order) => (
            <article key={order.order_code} className="admin-card">
              <div>
                <p className="qo-kicker">{order.order_code}</p>
                <h2>{order.customer?.name || 'Customer'}</h2>
                <p>{order.customer?.email} · {order.customer?.phone}</p>
                <p>
                  {order.kind === 'catalog'
                    ? (Array.isArray(order.design?.items) && order.design.items.length > 1
                      ? order.design.items.map((item) => `${item.name} · Size ${item.size} · Qty ${item.quantity}`).join(' · ')
                      : `${order.design?.name || order.product_slug} · Size ${order.size || '—'}`)
                    : `Design lab · ${order.design?.style || 'custom'} · Size ${order.size || order.design?.size || '—'}`}
                </p>
                <p>{order.quantity} × {money(order.total)} · {order.payment}</p>
                <p>{order.customer?.address}, {order.customer?.city}, {order.customer?.country}</p>
                {order.notes ? <p>Notes: {order.notes}</p> : null}
              </div>
              <label>
                Status
                <select
                  value={order.status}
                  disabled={busy}
                  onChange={(e) => updateStatus(order.order_code, e.target.value)}
                >
                  {ORDER_STATUSES.map(([value, label]) => (
                    <option key={value} value={value}>{label}</option>
                  ))}
                </select>
              </label>
            </article>
          )) : <p>No orders yet.</p>}
        </div>
      ) : null}

      {tab === 'products' ? (
        <div className="admin-products">
          <form className="ef" onSubmit={addProduct}>
            <h2>Add product</h2>
            <ProductFields form={draft} setForm={setDraft} />
            <ProductImages
              pending={draftFiles}
              onPick={pickDraftFiles}
              onRemovePending={removeDraftFile}
              disabled={busy}
            />
            <button className="btn acc" type="submit" disabled={busy}>Add product</button>
          </form>
          <label className="admin-search">
            Search products
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Name, slug, or category" />
          </label>
          <div className="admin-list">
            {visibleProducts.length ? visibleProducts.map((product) => (
              <article key={product.slug} className="admin-card admin-product">
                {editing === product.slug ? (
                  <form className="ef" onSubmit={saveProduct}>
                    <ProductFields form={editForm} setForm={setEditForm} slugLocked />
                    <ProductImages
                      images={editImages}
                      onPick={addEditImages}
                      onRemove={removeEditImage}
                      disabled={busy}
                    />
                    <div className="admin-actions">
                      <button className="btn acc" type="submit" disabled={busy}>Save</button>
                      <button className="btn" type="button" onClick={() => setEditing('')} disabled={busy}>Cancel</button>
                    </div>
                  </form>
                ) : (
                  <>
                    <div>
                      {product.images?.[0] ? <img className="admin-thumb" src={product.images[0]} alt="" /> : null}
                      <p className="qo-kicker">{product.category} · {product.slug}</p>
                      <h2>{product.name}</h2>
                      <p>{product.leather_label} · {product.color_name} · {money(product.price)}</p>
                      <p>{product.rating} ({product.reviews}) · {product.featured ? 'Featured' : 'Not featured'} · {product.active === false ? 'Hidden' : 'Visible'}</p>
                      <p>{Array.isArray(product.images) && product.images.length ? `${product.images.length} image${product.images.length === 1 ? '' : 's'}` : 'No images yet'}</p>
                    </div>
                    <div className="admin-actions">
                      <button type="button" className="btn" onClick={() => startEdit(product)} disabled={busy}>Edit</button>
                      <button type="button" className="btn" onClick={() => removeProduct(product.slug)} disabled={busy}>Delete</button>
                    </div>
                  </>
                )}
              </article>
            )) : <p>No products match that search.</p>}
          </div>
        </div>
      ) : null}

      {tab === 'enquiries' ? (
        <div className="admin-list">
          {enquiries.length ? enquiries.map((row) => (
            <article key={row.id} className="admin-card">
              <div>
                <p className="qo-kicker">{row.kind}</p>
                <h2>{row.payload?.name || row.email}</h2>
                <p>{row.email}{row.payload?.phone ? ` · ${row.payload.phone}` : ''}</p>
                {row.payload?.organization ? <p>{row.payload.organization}</p> : null}
                {row.payload?.quantity ? <p>Quantity: {row.payload.quantity}</p> : null}
                <p>{row.payload?.message}</p>
              </div>
            </article>
          )) : <p>No enquiries yet.</p>}
        </div>
      ) : null}

      {tab === 'newsletter' ? (
        <div className="admin-list">
          {signups.length ? signups.map((row) => (
            <article key={row.email} className="admin-card">
              <div>
                <h2>{row.email}</h2>
                <p>{row.offer} · {new Date(row.created_at).toLocaleString()}</p>
              </div>
            </article>
          )) : <p>No newsletter signups yet.</p>}
        </div>
      ) : null}
    </div>
  );
}
