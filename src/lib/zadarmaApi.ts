import crypto from 'crypto';

// Llamadas a la API de Zadarma (https://zadarma.com/support/api/).
// Variables de entorno (Vercel → Settings → Environment Variables):
// - ZADARMA_KEY: la clave "Key" de la API de Zadarma.
// - ZADARMA_SECRET: la clave "Secret" (la misma que ya usan los avisos de llamadas).

const KEY = (process.env.ZADARMA_KEY || '').trim();
const SECRET = (process.env.ZADARMA_SECRET || '').trim();

export function zadarmaConfigurado(): boolean {
  return Boolean(KEY && SECRET);
}

// Igual que http_build_query de PHP: parámetros ordenados, espacios como "+".
function construirQuery(params: Record<string, string>): string {
  const ordenados = Object.keys(params).sort();
  const q = new URLSearchParams();
  ordenados.forEach(k => q.append(k, params[k]));
  return q.toString();
}

// Firma: base64(hmac_sha1_hex(metodo + query + md5(query), secret)).
export function firmaZadarma(metodo: string, query: string): string {
  const md5 = crypto.createHash('md5').update(query).digest('hex');
  const hex = crypto.createHmac('sha1', SECRET).update(metodo + query + md5).digest('hex');
  return Buffer.from(hex).toString('base64');
}

export async function zadarmaGet(metodo: string, params: Record<string, string>): Promise<any> {
  const query = construirQuery(params);
  const res = await fetch(`https://api.zadarma.com${metodo}${query ? '?' + query : ''}`, {
    headers: { Authorization: `${KEY}:${firmaZadarma(metodo, query)}` },
    cache: 'no-store',
  });
  let datos: any = null;
  try {
    datos = await res.json();
  } catch {
    // respuesta sin JSON
  }
  if (!res.ok || !datos || datos.status !== 'success') {
    const msg = (datos && (datos.message || datos.error)) || `HTTP ${res.status}`;
    throw new Error(`Zadarma: ${msg}`);
  }
  return datos;
}

export function ultimos9(tel: string): string {
  return String(tel || '').replace(/\D/g, '').slice(-9);
}

export function numerosIgnorados(): string[] {
  return (process.env.ZADARMA_IGNORAR || '')
    .split(',')
    .map(n => ultimos9(n))
    .filter(n => n.length === 9);
}
