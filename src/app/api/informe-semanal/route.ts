import { NextResponse } from 'next/server';
import crypto from 'crypto';
import { sql } from '@vercel/postgres';
import { zadarmaConfigurado, zadarmaGet, ultimos9, numerosIgnorados } from '@/lib/zadarmaApi';

// Números de un periodo para el informe SEO semanal automático (solo lectura).
// Devuelve SOLO recuentos: contactos del CRM, llamadas entrantes de Zadarma y
// pulsaciones de Llamar/WhatsApp de la web. Ni nombres, ni teléfonos, ni direcciones.
//
// Uso: GET /api/informe-semanal?clave=...&desde=AAAA-MM-DD&hasta=AAAA-MM-DD (ambos incluidos)
// La clave va en la URL porque quien lo lee (la tarea programada) no puede poner cabeceras.
// Variable de entorno: INFORME_KEY (Vercel → Settings → Environment Variables).
// Si no está definida, la ruta queda cerrada.

const INFORME_KEY = (process.env.INFORME_KEY || '').trim();
const MAX_DIAS = 100;

function safeEqual(a: string, b: string): boolean {
  const ha = crypto.createHash('sha256').update(a).digest();
  const hb = crypto.createHash('sha256').update(b).digest();
  return crypto.timingSafeEqual(ha, hb);
}

const esFecha = (s: string) => /^\d{4}-\d{2}-\d{2}$/.test(s) && !isNaN(Date.parse(s));

function contar(map: Record<string, number>, clave: unknown) {
  const k = String(clave || 'Sin indicar').slice(0, 80);
  map[k] = (map[k] || 0) + 1;
}

function grupoPagina(pagina: string): string {
  const slug = pagina.replace(/^\/+|\/+$/g, '');
  if (slug === '') return 'Portada';
  if (slug.startsWith('blog')) return 'Blog';
  if (slug === 'contacto') return 'Contacto';
  return slug;
}

async function contactosCrm(desde: string, hasta: string) {
  const { rows } = await sql`
    SELECT data FROM crm_leads
    WHERE data->>'fecha' >= ${desde} AND data->>'fecha' <= ${hasta};
  `;
  const r = { total: 0, porServicio: {} as Record<string, number>, porOrigen: {} as Record<string, number>, porEstado: {} as Record<string, number> };
  for (const { data } of rows) {
    r.total++;
    contar(r.porServicio, data?.servicio);
    contar(r.porOrigen, data?.origen);
    contar(r.porEstado, data?.estado);
  }
  return r;
}

async function pulsacionesWeb(desde: string, hasta: string) {
  const { rows } = await sql`
    SELECT tipo, pagina, COUNT(*)::int AS total
    FROM web_clicks
    WHERE (created_at AT TIME ZONE 'Europe/Madrid')::date BETWEEN ${desde}::date AND ${hasta}::date
    GROUP BY tipo, pagina;
  `;
  const r = { llamar: 0, whatsapp: 0, porPagina: {} as Record<string, { llamar: number; whatsapp: number }> };
  for (const f of rows) {
    const clave = f.tipo === 'call' ? 'llamar' : 'whatsapp';
    r[clave] += f.total;
    const g = grupoPagina(f.pagina);
    if (!r.porPagina[g]) r.porPagina[g] = { llamar: 0, whatsapp: 0 };
    r.porPagina[g][clave] += f.total;
  }
  return r;
}

// Mismos criterios que /api/zadarma/llamadas: solo entrantes ("in_"), sin los números
// de ZADARMA_IGNORAR, y una llamada con varias filas cuenta una vez.
async function llamadasZadarma(desde: string, hasta: string) {
  if (!zadarmaConfigurado()) return { error: 'Falta ZADARMA_KEY en Vercel' };
  const filas: any[] = [];
  for (let pagina = 0; pagina < 3; pagina++) {
    const r = await zadarmaGet('/v1/statistics/pbx/', {
      start: desde + ' 00:00:00',
      end: hasta + ' 23:59:59',
      version: '2',
      skip: String(pagina * 1000),
      limit: '1000',
    });
    const lote = Array.isArray(r.stats) ? r.stats : [];
    filas.push(...lote);
    if (lote.length < 1000) break;
  }
  const ignorar = numerosIgnorados();
  const llamadas = new Map<string, { tel: string; contestada: boolean }>();
  for (const f of filas) {
    const pbxId = String(f.pbx_call_id || '');
    if (pbxId && !pbxId.startsWith('in_')) continue;
    const tel = ultimos9(f.clid);
    if (tel && ignorar.includes(tel)) continue;
    const id = String(f.pbx_call_id || f.call_id || Math.random());
    const contestada = f.disposition === 'answered';
    const previa = llamadas.get(id);
    if (previa) previa.contestada = previa.contestada || contestada;
    else llamadas.set(id, { tel, contestada });
  }
  const lista = Array.from(llamadas.values());
  return {
    llamadas: lista.length,
    contestadas: lista.filter(l => l.contestada).length,
    perdidas: lista.filter(l => !l.contestada).length,
    personas: new Set(lista.map(l => l.tel).filter(Boolean)).size,
  };
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const clave = searchParams.get('clave') || '';
  if (!INFORME_KEY) return NextResponse.json({ error: 'Informe no configurado' }, { status: 503 });
  if (!clave || !safeEqual(clave, INFORME_KEY)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const desde = searchParams.get('desde') || '';
  const hasta = searchParams.get('hasta') || '';
  if (!esFecha(desde) || !esFecha(hasta) || desde > hasta) {
    return NextResponse.json({ error: 'Parámetros desde y hasta (AAAA-MM-DD) obligatorios' }, { status: 400 });
  }
  if ((Date.parse(hasta) - Date.parse(desde)) / 86400000 > MAX_DIAS) {
    return NextResponse.json({ error: `Periodo máximo ${MAX_DIAS} días` }, { status: 400 });
  }

  const resultado: Record<string, any> = { desde, hasta, generado: new Date().toISOString() };
  const partes: [string, () => Promise<any>][] = [
    ['contactosCrm', () => contactosCrm(desde, hasta)],
    ['pulsacionesWeb', () => pulsacionesWeb(desde, hasta)],
    ['llamadasZadarma', () => llamadasZadarma(desde, hasta)],
  ];
  // Cada parte por separado: si falla una, las otras se devuelven igual.
  for (const [nombre, fn] of partes) {
    try {
      resultado[nombre] = await fn();
    } catch (error: any) {
      console.error(`Informe semanal, error en ${nombre}:`, error);
      resultado[nombre] = { error: String(error?.message || 'Error') };
    }
  }
  return NextResponse.json(resultado, { headers: { 'Cache-Control': 'no-store' } });
}
