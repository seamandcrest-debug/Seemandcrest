import 'dotenv/config';
import { CATALOG } from '../src/catalog.js';
import { db, checkConnection } from '../src/supabase.js';

const OLD = ['midnight-biker', 'cognac-racer', 'olive-bomber', 'heritage-trucker', 'burgundy-varsity', 'cafe-long-coat', 'suede-trucker', 'vegan-moto'];

const health = await checkConnection();
if (!health.ok) {
  console.error(health.error);
  process.exit(1);
}

const rows = CATALOG.map((p, i) => ({ ...p, sort: i + 1, active: true }));
const { error } = await db.from('products').upsert(rows, { onConflict: 'slug' });
if (error) {
  console.error(error.message);
  process.exit(1);
}

const { error: hideError } = await db.from('products').update({ active: false }).in('slug', OLD);
if (hideError) {
  console.error(hideError.message);
  process.exit(1);
}

const { count, error: countError } = await db.from('products').select('slug', { count: 'exact', head: true }).eq('active', true);
if (countError) {
  console.error(countError.message);
  process.exit(1);
}

console.log(`Seeded catalog. Active products: ${count}`);
