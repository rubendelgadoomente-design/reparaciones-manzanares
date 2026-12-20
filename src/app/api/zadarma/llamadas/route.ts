import { NextResponse } from 'next/server';
import { sql } from '@vercel/postgres';
import { checkAuth } from '@/lib/crmAuth';
import { zadarmaConfigurado, zadarmaGet, ultimos9, numerosIgnorados } from '@/lib/zadarmaApi';

// Resumen de llamadas ENTRANTES por mes, sacado de las estadísticas de la centralita de Zadarma.
// Es la fuente fiable (cuenta todas, aunque no hayan creado contacto en el CRM).
// No cuenta los números de ZADARMA_IGNORAR (móvil personal, pruebas).
//
// Zadarma limita mucho las consultas de estadísticas por minuto, así que:
// - Los meses ya cerrados se piden UNA vez y se guardan en la tabla zadarma_llamadas_mes.
// - En cada carga se piden como mucho 2 meses: el mes en curso y un mes antiguo que falte.
//   Así el histórico se va completando solo en las siguientes cargas.
// - El resultado se guarda 10 min en memoria.

const MESES = 6;
const CONSULTAS_POR_CARGA = 2;
const CACHE_MS = 10 * 60 * 1000;
let cache: { at: number; datos: any } | null = null;

type Mes = {
  mes: string;
  llamadas: number;
  contestadas: number;
  perdidas: number;
  personas: number;
  segundosContestadas: number;
  grabadas: number;
};

function clave(d: Date): string {
  return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0');
}

function fechaMadrid(d: Date): string {
  return d.toLocaleString('sv-SE', { timeZone: 'Europe/Madrid' }).slice(0, 19);
}

function ultimoDia(mes: string): string {
  const [y, m] = mes.split('-').map(Number);
  const d = new Date(Date.UTC(y, m, 0));
  return mes + '-' + String(d.getUTCDate()).padStart(2, '0');
}

function esVerdad(v: unknown): boolean {
  return v === true || v === 'true' || v === 1 || v === '1';
}

async function asegurarTabla() {
  await sql`
    CREATE TABLE IF NOT EXISTS zadarma_llamadas_mes (
      mes VARCHAR(7) PRIMARY KEY,
      data JSONB NOT NULL,
      cerrado BOOLEAN NOT NULL DEFAULT FALSE,
      updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
    );
  `;
}

// Pide a Zadarma las llamadas de un mes y devuelve el resumen.
async function resumirMes(mes: string, ahora: Date, ignorar: string[]): Promise<Mes> {
  const start = mes + '-01 00:00:00';
  const end = mes === clave(ahora) ? fechaMadrid(ahora) : ultimoDia(mes) + ' 23:59:59';

  const r = await zadarmaGet('/v1/statistics/pbx/', { start, end, version: '2', limit: '1000' });
  const filas: any[] = Array.isArray(r.stats) ? r.stats : [];
  if (!Array.isArray(r.stats)) console.warn('Zadarma statistics/pbx sin "stats". Claves:', Object.keys(r).join(','));
  console.log(`Zadarma statistics/pbx ${mes}: ${filas.length} filas` + (filas[0] ? ` (campos: ${Object.keys(filas[0]).join(',')})` : ''));

  // Una llamada puede tener varias filas (suena en varias extensiones): agrupamos por pbx_call_id.
  // Las entrantes tienen un pbx_call_id que empieza por "in_".
  const llamadas = new Map<string, { tel: string; contestada: boolean; segundos: number; grabada: boolean }>();
  for (const f of filas) {
    const id = String(f.pbx_call_id || f.call_id || '');
    if (id && !id.startsWith('in_')) continue;
    const tel = ultimos9(f.clid);
    if (tel && ignorar.includes(tel)) continue;
    const contestada = f.disposition === 'answered';
    const segundos = contestada ? parseInt(f.seconds, 10) || 0 : 0;
    const previa = llamadas.get(id || String(llamadas.size));
    if (previa) {
      previa.contestada = previa.contestada || contestada;
      previa.segundos = Math.max(previa.segundos, segundos);
      previa.grabada = previa.grabada || esVerdad(f.is_recorded);
    } else {
      llamadas.set(id || String(llamadas.size), { tel, contestada, segundos, grabada: esVerdad(f.is_recorded) });
    }
  }

  const m: Mes = { mes, llamadas: 0, contestadas: 0, perdidas: 0, personas: 0, segundosContestadas: 0, grabadas: 0 };
  const tels = new Set<string>();
  for (const ll of Array.from(llamadas.values())) {
    m.llamadas++;
    if (ll.contestada) {
      m.contestadas++;
      m.segundosContestadas += ll.segundos;
    } else {
      m.perdidas++;
    }
    if (ll.grabada) m.grabadas++;
    if (ll.tel) tels.add(ll.tel);
  }
  m.personas = tels.size;
  return m;
}

export async function GET(request: Request) {
  const authError = checkAuth(request);
  if (authError) return authError;
  if (!zadarmaConfigurado()) {
    return NextResponse.json({ error: 'Falta ZADARMA_KEY en Vercel' }, { status: 503 });
  }

  const forzar = new URL(request.url).searchParams.get('refrescar') === '1';
  if (cache && !forzar && Date.now() - cache.at < CACHE_MS) {
    return NextResponse.json(cache.datos);
  }

  const ahora = new Date();
  const actual = clave(ahora);
  const meses: string[] = [];
  for (let i = MESES - 1; i >= 0; i--) meses.push(clave(new Date(ahora.getFullYear(), ahora.getMonth() - i, 1)));

  try {
    await asegurarTabla();
    const { rows } = await sql`SELECT mes, data, cerrado FROM zadarma_llamadas_mes;`;
    const guardados = new Map<string, { data: Mes; cerrado: boolean }>(rows.map(r => [r.mes, { data: r.data, cerrado: r.cerrado }]));

    // Primero el mes en curso; después el mes antiguo más reciente que falte (o que no esté cerrado).
    // Un mes antiguo con 0 llamadas no se da por cerrado: con "Actualizar" se vuelve a mirar.
    const antiguos = meses.filter(m => m !== actual).reverse();
    const pendientes = [actual]
      .concat(antiguos.filter(m => !guardados.has(m)))
      .concat(forzar ? antiguos.filter(m => guardados.has(m) && !guardados.get(m)!.cerrado) : [])
      .slice(0, CONSULTAS_POR_CARGA);

    const ignorar = numerosIgnorados();
    let aviso = '';
    for (const mes of pendientes) {
      try {
        const resumen = await resumirMes(mes, ahora, ignorar);
        const cerrado = mes !== actual && resumen.llamadas > 0;
        await sql`
          INSERT INTO zadarma_llamadas_mes (mes, data, cerrado, updated_at)
          VALUES (${mes}, ${JSON.stringify(resumen)}, ${cerrado}, NOW())
          ON CONFLICT (mes) DO UPDATE SET data = EXCLUDED.data, cerrado = EXCLUDED.cerrado, updated_at = NOW();
        `;
        guardados.set(mes, { data: resumen, cerrado });
      } catch (e: any) {
        const msg = String(e?.message || e);
        console.error(`Error leyendo ${mes} de Zadarma:`, msg);
        if (/rate limit/i.test(msg)) {
          aviso = 'Zadarma limita las consultas por minuto. Pulsa "Actualizar" en un par de minutos para completar el histórico.';
          break;
        }
        throw e;
      }
    }

    const faltan = meses.filter(m => !guardados.has(m)).length;
    if (!aviso && faltan) aviso = `Cargando histórico: faltan ${faltan} mes(es). Pulsa "Actualizar" en un minuto para traer el siguiente.`;

    const datos = {
      meses: meses.map(m => guardados.get(m)?.data || null).filter(Boolean),
      faltan,
      aviso,
      actualizado: ahora.toISOString(),
    };
    if (!faltan && !aviso) cache = { at: Date.now(), datos };
    return NextResponse.json(datos);
  } catch (error: any) {
    console.error('Error leyendo estadísticas de Zadarma:', error);
    return NextResponse.json({ error: String(error?.message || 'Error con Zadarma') }, { status: 502 });
  }
}
