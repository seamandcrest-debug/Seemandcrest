const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: 'Enter a valid email address.' }, { status: 400 });
  }

  const email = String(body?.email || '').trim().toLowerCase();
  if (!EMAIL.test(email) || email.length > 120) {
    return Response.json({ error: 'Enter a valid email address.' }, { status: 400 });
  }

  try {
    const res = await fetch(`${API}/api/newsletter`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      return Response.json(
        { error: data.error || 'Could not save your email. Write to hello@atelier7.com and we will send the offer.' },
        { status: res.status === 400 ? 400 : 503 },
      );
    }
    return Response.json({ ok: true });
  } catch {
    return Response.json(
      { error: 'Could not save your email. Write to hello@atelier7.com and we will send the offer.' },
      { status: 503 },
    );
  }
}
