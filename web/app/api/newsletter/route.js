import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const FILE = path.join(process.cwd(), '.newsletter-signups.json');

async function readSignups() {
  try {
    const raw = await readFile(FILE, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    if (err && err.code === 'ENOENT') return [];
    throw err;
  }
}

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
    const signups = await readSignups();
    if (!signups.some((row) => row.email === email)) {
      signups.push({ email, createdAt: new Date().toISOString(), offer: 'first-order-10' });
      await mkdir(path.dirname(FILE), { recursive: true });
      await writeFile(FILE, JSON.stringify(signups, null, 2));
    }
    return Response.json({ ok: true });
  } catch {
    return Response.json(
      { error: 'Could not save your email. Write to hello@atelier7.com and we will send the offer.' },
      { status: 500 },
    );
  }
}
