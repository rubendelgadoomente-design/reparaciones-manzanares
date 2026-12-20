import { NextResponse } from 'next/server';
import { checkAuth } from '@/lib/crmAuth';
import { zadarmaConfigurado, zadarmaGet, ultimos9, numerosIgnorados } from '@/lib/zadarmaApi';

// Resumen de llamadas ENTRANTES por mes, sacado de las estadísticas de la centralita de Zadarma.
// Es la fuente fiable (cuenta todas, aunque no hayan creado contacto en el CRM).
// No cuenta los números de ZADARMA_IGNORAR (móvil personal, pruebas).
// Zadarma solo permite 3 consultas de estadísticas por minuto: guardamos el resultado 30 min.

const MESES = 12;
const CACHE_MS = 30 * 60 * 1000;
let cache: { at: number; datos: any } | null = null;

function fechaMadrid(d: Date): string {
  return d.toLocaleString('sv-SE', { timeZone: 'Europe/Madrid' }).slice(0, 19);
}

type Mes = {
  mes: string;
  llamadas: number;
  contestadas: number;
  perdidas: number;
  personas: number;
  segundosContestadas: number;
  grabadas: number;
};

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
  const inicio = new Date(ahora.getFullYear(), ahora.getMonth() - (MESES - 1), 1);
  const start = fechaMadrid(inicio).slice(0, 10) + ' 00:00:00';
  const end = fechaMadrid(ahora);

  try {
    // Una fila por tramo de llamada; paginamos de 1000 en 1000 (máximo 3 páginas por los límites).
    const filas: any[] = [];
    for (let pagina = 0; pagina < 3; pagina++) {
      const r = await zadarmaGet('/v1/statistics/pbx/', {
        start,
        end,
        version: '2',
        call_type: 'in',
        skip: String(pagina * 1000),
        limit: '1000',
      });
      const lote = Array.isArray(r.stats) ? r.stats : [];
      filas.push(...lote);
      if (lote.length < 1000) break;
    }

    // Una llamada puede tener varias filas (suena en varias extensiones): agrupamos por pbx_call_id.
    const ignorar = numerosIgnorados();
    const llamadas = new Map<string, { mes: string; tel: string; contestada: boolean; segundos: number; grabada: boolean }>();
    for (const f of filas) {
      const tel = ultimos9(f.clid);
      if (tel && ignorar.includes(tel)) continue;
      const id = String(f.pbx_call_id || f.call_id || Math.random());
      const contestada = f.disposition === 'answered';
      const segundos = parseInt(f.seconds, 10) || 0;
      const previa = llamadas.get(id);
      if (previa) {
        previa.contestada = previa.contestada || contestada;
        previa.segundos = Math.max(previa.segundos, contestada ? segundos : 0);
        previa.grabada = previa.grabada || f.is_recorded === true || f.is_recorded === 'true' || f.is_recorded === 1;
      } else {
        llamadas.set(id, {
          mes: String(f.callstart || '').slice(0, 7),
          tel,
          contestada,
          segundos: contestada ? segundos : 0,
          grabada: f.is_recorded === true || f.is_recorded === 'true' || f.is_recorded === 1,
        });
      }
    }

    const porMes = new Map<string, Mes & { tels: Set<string> }>();
    for (let i = 0; i < MESES; i++) {
      const d = new Date(inicio.getFullYear(), inicio.getMonth() + i, 1);
      const clave = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0');
      porMes.set(clave, { mes: clave, llamadas: 0, contestadas: 0, perdidas: 0, personas: 0, segundosContestadas: 0, grabadas: 0, tels: new Set() });
    }
    for (const ll of Array.from(llamadas.values())) {
      const m = porMes.get(ll.mes);
      if (!m) continue;
      m.llamadas++;
      if (ll.contestada) {
        m.contestadas++;
        m.segundosContestadas += ll.segundos;
      } else {
        m.perdidas++;
      }
      if (ll.grabada) m.grabadas++;
      if (ll.tel) m.tels.add(ll.tel);
    }

    const meses: Mes[] = Array.from(porMes.values()).map(({ tels, ...m }) => ({ ...m, personas: tels.size }));
    const datos = { meses, actualizado: ahora.toISOString() };
    cache = { at: Date.now(), datos };
    return NextResponse.json(datos);
  } catch (error: any) {
    console.error('Error leyendo estadísticas de Zadarma:', error);
    return NextResponse.json({ error: String(error?.message || 'Error con Zadarma') }, { status: 502 });
  }
}
