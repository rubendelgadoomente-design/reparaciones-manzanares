import { NextResponse } from 'next/server';
import { checkAuth } from '@/lib/crmAuth';
import { zadarmaConfigurado, zadarmaGet } from '@/lib/zadarmaApi';

// Devuelve un enlace temporal (10 min) a la grabación de una llamada de Zadarma.
// El CRM lo pide al pulsar "Escuchar"; el audio se queda en Zadarma, no lo copiamos.

export async function GET(request: Request) {
  const authError = checkAuth(request);
  if (authError) return authError;
  if (!zadarmaConfigurado()) {
    return NextResponse.json({ error: 'Falta ZADARMA_KEY en Vercel' }, { status: 503 });
  }

  const pbx = (new URL(request.url).searchParams.get('pbx') || '').trim();
  if (!/^[\w.-]{3,120}$/.test(pbx)) {
    return NextResponse.json({ error: 'Llamada no válida' }, { status: 400 });
  }

  try {
    const r = await zadarmaGet('/v1/pbx/record/request/', { pbx_call_id: pbx, lifetime: '600' });
    const enlaces: string[] = (Array.isArray(r.links) ? r.links : [r.link]).filter(
      (l: unknown) => typeof l === 'string' && l.startsWith('https://')
    );
    if (!enlaces.length) return NextResponse.json({ error: 'sin_grabacion' }, { status: 404 });
    return NextResponse.json({ enlaces });
  } catch (error: any) {
    // Zadarma responde con error cuando la llamada no se grabó o la grabación ya se borró.
    console.error('Error pidiendo grabación a Zadarma:', error);
    return NextResponse.json({ error: 'sin_grabacion', detalle: String(error?.message || '') }, { status: 404 });
  }
}
