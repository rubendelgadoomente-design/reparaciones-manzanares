import { NextResponse } from 'next/server';
import { checkAuth } from '@/lib/crmAuth';
import { zadarmaConfigurado, zadarmaGet, ultimos9, numerosIgnorados } from '@/lib/zadarmaApi';

// Resumen de llamadas ENTRANTES por mes, sacado de las estadísticas de la centralita de Zadarma.
// Es la fuente fiable (cuenta todas, aunque no hayan creado contacto en el CRM).
// No cuenta los números de ZADARMA_IGNORAR (móvil personal, pruebas).
// Zadarma limita las consultas de estadísticas por minuto: guardamos el resultado 30 min
// y pedimos solo los últimos 6 meses (una consulta por mes).

const MESES = 6;
const CACHE_MS = 30 * 60 * 1000;
let cache: { at: number; datos: any } | null = null;

function ymd(d: Date): string {
  return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
}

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

  try {
    // Pedimos mes a mes: con periodos largos Zadarma devuelve la lista vacía.
    // Sin filtro call_type: las entrantes se reconocen porque su pbx_call_id empieza por "in_".
    const filas: any[] = [];
    const diagnostico: Record<string, number> = {};
    for (let i = 0; i < MESES; i++) {
      const desde = new Date(inicio.getFullYear(), inicio.getMonth() + i, 1);
      const hasta = new Date(inicio.getFullYear(), inicio.getMonth() + i + 1, 1);
      const start = ymd(desde) + ' 00:00:00';
      const end = hasta > ahora ? fechaMadrid(ahora) : ymd(new Date(hasta.getTime() - 86400000)) + ' 23:59:59';
      let total = 0;
      for (let pagina = 0; pagina < 3; pagina++) {
        const r = await zadarmaGet('/v1/statistics/pbx/', {
          start,
          end,
          version: '2',
          skip: String(pagina * 1000),
          limit: '1000',
        });
        const lote = Array.isArray(r.stats) ? r.stats : [];
        if (!Array.isArray(r.stats)) console.warn('Zadarma statistics/pbx sin "stats". Claves:', Object.keys(r));
        filas.push(...lote);
        total += lote.length;
        if (lote.length < 1000) break;
      }
      diagnostico[start.slice(0, 7)] = total;
    }
    console.log('Zadarma statistics/pbx filas por mes:', JSON.stringify(diagnostico));
    if (filas.length) {
      console.log('Zadarma statistics/pbx campos de una fila:', Object.keys(filas[0]).join(','));
    } else {
      // Diagnóstico: ¿aparecen las llamadas en las estadísticas generales (no de centralita)?
      try {
        const g = await zadarmaGet('/v1/statistics/', { start: ymd(new Date(ahora.getFullYear(), ahora.getMonth(), 1)) + ' 00:00:00', end: fechaMadrid(ahora) });
        const lista = Array.isArray(g.stats) ? g.stats : [];
        console.log('Zadarma statistics (general) este mes:', lista.length, 'filas. Claves respuesta:', Object.keys(g).join(','), lista[0] ? 'Campos: ' + Object.keys(lista[0]).join(',') : '');
      } catch (e: any) {
        console.log('Zadarma statistics (general) error:', e?.message);
      }
    }

    // Una llamada puede tener varias filas (suena en varias extensiones): agrupamos por pbx_call_id.
    const ignorar = numerosIgnorados();
    const llamadas = new Map<string, { mes: string; tel: string; contestada: boolean; segundos: number; grabada: boolean }>();
    for (const f of filas) {
      const pbxId = String(f.pbx_call_id || '');
      if (pbxId && !pbxId.startsWith('in_')) continue; // saliente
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
