// api/proxy.js — proxy aman khusus api.nexadev.my.id untuk Vercel (tanpa PHP).
// Dipakai oleh palltols.html via PROXY='/api/proxy' sebagai jalur "proxy sendiri".
// Whitelist ketat: hanya https + host api.nexadev.my.id (sama dengan proxy.php).
const ALLOWED_HOST = 'api.nexadev.my.id';

export default async function handler(req, res) {
  // CORS (opsional — deployment statis biasanya same-origin)
  res.setHeader('Access-Control-Allow-Origin', '*');
  if (req.method === 'OPTIONS') { res.status(204).end(); return; }
  if (req.method !== 'GET') { res.status(405).json({ error: 'method tidak diizinkan' }); return; }

  // Validasi URL target
  const raw = Array.isArray(req.query.url) ? req.query.url[0] : req.query.url;
  let target;
  try { target = new URL(String(raw || '')); }
  catch { res.status(400).json({ error: 'url tidak valid' }); return; }
  if (target.protocol !== 'https:' || target.hostname !== ALLOWED_HOST) {
    res.status(400).json({ error: 'host tidak diizinkan' }); return;
  }

  // Teruskan respons upstream apa adanya (status + content-type + badan biner/JSON)
  try {
    const r = await fetch(target, {
      redirect: 'follow',
      signal: AbortSignal.timeout(25000),
      headers: { 'user-agent': 'Mozilla/5.0 PallTols' },
    });
    const buf = Buffer.from(await r.arrayBuffer());
    const ct = r.headers.get('content-type');
    if (ct) res.setHeader('Content-Type', ct);        // gambar tetap jadi gambar
    res.setHeader('Cache-Control', 'public, max-age=60');
    res.status(r.status).send(buf);
  } catch (e) {
    res.status(502).json({ error: 'gagal terhubung ke API', detail: String(e?.message || e) });
  }
}

export const config = { maxDuration: 30 };
