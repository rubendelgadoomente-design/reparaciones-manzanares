import { Metadata } from 'next';

// Página única hecha a mano (01/12/2026). Tres Cantos NO se añade como pueblo de la web
// para no generar 17 páginas de plantilla más; solo reformas y pintura, que es lo que se busca.
// Precios orientativos pendientes de confirmar con Nacho (Rodrimar).

const PHONE_NUMBER = "919 93 09 63";
const PHONE_RAW = "919930963";
const SLUG = 'reformas-tres-cantos';
const URL = `https://www.reparacionesmanzanares.es/${SLUG}`;
const WA = `https://wa.me/34${PHONE_RAW}?text=${encodeURIComponent('Hola, necesito presupuesto para una reforma en Tres Cantos.')}`;

export const metadata: Metadata = {
  title: { absolute: 'Reformas y Pintores en Tres Cantos | Presupuesto Gratis' },
  description: `Reformas de baño, cocina y pisos completos y pintores en Tres Cantos. Visita y presupuesto cerrado por escrito gratis, un solo interlocutor. Llama al ${PHONE_NUMBER}.`,
  alternates: { canonical: URL }
};

const servicios = [
  { t: 'Reforma de baño', d: 'Cambio de bañera por plato de ducha, alicatado, sanitarios, mueble y fontanería nueva.', p: 'De 5.000 a 9.000 €' },
  { t: 'Reforma de cocina', d: 'Muebles, encimera, alicatado, fontanería y electricidad. Cocinas abiertas al salón.', p: 'De 7.000 a 20.000 €' },
  { t: 'Reforma integral de piso', d: 'Distribución, suelos, puertas, instalaciones, baño y cocina. Llave en mano.', p: 'De 400 a 700 € por m²' },
  { t: 'Pintura de pisos', d: 'Paredes y techos, quitar gotelé y alisar, puertas y radiadores.', p: 'Piso de 80 m²: de 1.200 a 2.000 €' },
  { t: 'Suelos', d: 'Tarima, laminado, porcelánico o vinílico sobre el suelo antiguo o levantándolo.', p: 'Según material, desde 30 € por m²' },
  { t: 'Pequeñas obras', d: 'Alicatar, tapar rozas, cambiar un plato de ducha, arreglos tras una fuga.', p: 'Visita y presupuesto gratis' }
];

const faqs = [
  {
    q: '¿Cuánto cuesta reformar un baño en Tres Cantos?',
    a: 'Una reforma de baño completa en un piso de Tres Cantos suele costar entre 5.000 y 9.000 € sin IVA, según el tamaño y los materiales. Cambiar solo la bañera por un plato de ducha, desde unos 1.200 €. Te damos el precio cerrado tras la visita.'
  },
  {
    q: '¿Cuánto cuesta pintar un piso en Tres Cantos?',
    a: 'Un piso de 80 m² con paredes y techos en blanco o color claro sale entre 1.200 y 2.000 € sin IVA. Sube si hay que quitar gotelé o tapar muchas grietas. La visita es gratis.'
  },
  {
    q: '¿Necesito permiso del ayuntamiento para reformar mi piso en Tres Cantos?',
    a: 'Para reformar el baño, la cocina o el interior del piso sin tocar estructura ni fachada basta normalmente con una Declaración Responsable en el Ayuntamiento de Tres Cantos. Si hay que tocar muros de carga o fachada hace falta proyecto técnico. Te decimos cuál te toca y lo tramitamos nosotros.'
  },
  {
    q: '¿Mi comunidad de vecinos tiene que dar permiso?',
    a: 'Para obras dentro de tu piso no, pero conviene avisar al administrador por el ruido, el uso del ascensor y el contenedor. Si la obra toca bajantes comunes o fachada, sí hace falta. Te ayudamos con el aviso.'
  },
  {
    q: '¿Hacéis también reformas pequeñas?',
    a: 'Sí. Desde cambiar un plato de ducha o alicatar una cocina hasta pintar un piso. Para una obra pequeña la visita y el presupuesto también son gratis.'
  }
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": faqs.map(f => ({ "@type": "Question", "name": f.q, "acceptedAnswer": { "@type": "Answer", "text": f.a } }))
};

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  "name": "Reformas y pintura en Tres Cantos",
  "provider": { "@type": "LocalBusiness", "name": "Reparaciones Manzanares", "telephone": `+34${PHONE_RAW}`, "priceRange": "$$" },
  "areaServed": { "@type": "City", "name": "Tres Cantos" },
  "url": URL
};

export default function ReformasTresCantos() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }} />

      <nav style={{ backgroundColor: '#F1F5F9', borderBottom: '1px solid #E2E8F0', padding: '0.75rem 0' }}>
        <div className="container" style={{ fontSize: '0.85rem', color: '#64748B' }}>
          <a href="/" style={{ color: 'var(--color-primary)', textDecoration: 'none' }}>Inicio</a>
          <span style={{ margin: '0 0.5rem' }}>/</span>
          <span style={{ color: '#94A3B8' }}>Reformas</span>
          <span style={{ margin: '0 0.5rem' }}>/</span>
          <span style={{ fontWeight: 600, color: 'var(--color-primary)' }}>Tres Cantos</span>
        </div>
      </nav>

      <section style={{ backgroundColor: 'var(--color-primary)', color: 'white', padding: '4.5rem 0' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h1 style={{ color: 'white', fontSize: 'clamp(2rem, 5vw, 3rem)', marginBottom: '1rem', lineHeight: 1.15 }}>
            🏗️ Reformas y pintores en <span style={{ color: 'var(--color-accent)' }}>Tres Cantos</span>
          </h1>
          <p style={{ fontSize: '1.15rem', color: '#CBD5E1', maxWidth: '820px', margin: '0 auto', lineHeight: 1.6 }}>
            Baños, cocinas, pisos completos y pintura. Vamos a verlo sin coste, te damos un presupuesto cerrado y por escrito, y hablas siempre con la misma persona de principio a fin.
          </p>
          <div style={{ marginTop: '2.2rem', display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href={`tel:${PHONE_RAW}`} data-track-event="call" data-track-service="reformas-tres-cantos" data-track-location="tres-cantos"
               className="btn btn-accent" style={{ fontSize: '1.1rem', padding: '1rem 2rem' }}>📞 Pedir presupuesto: {PHONE_NUMBER}</a>
            <a href={WA} target="_blank" rel="noopener noreferrer" data-track-event="whatsapp" data-track-service="reformas-tres-cantos" data-track-location="tres-cantos"
               className="btn" style={{ backgroundColor: '#25D366', color: 'white', fontSize: '1.1rem', padding: '1rem 2rem' }}>💬 Consultar por WhatsApp</a>
          </div>
        </div>
      </section>

      <section style={{ padding: '4rem 0', backgroundColor: 'white' }}>
        <div className="container" style={{ maxWidth: '900px', fontSize: '1.08rem', color: 'var(--color-text)', lineHeight: 1.8 }}>
          <h2 style={{ fontSize: '2rem', marginBottom: '1.25rem', color: 'var(--color-primary)' }}>Reformas en Tres Cantos, grandes y pequeñas</h2>
          <p style={{ marginBottom: '1.25rem' }}>
            La mayoría de las viviendas de Tres Cantos son pisos en los sectores del casco (Descubridores, Pintores, Músicos, Oficios, Embarcaciones, Foresta) con 30 o 40 años, y pisos más nuevos en Nuevo Tres Cantos. En los primeros lo que más se pide es renovar el baño y la cocina y, de paso, cambiar tuberías y cuadro eléctrico. En los nuevos, cambiar suelos, abrir la cocina al salón y pintar antes de entrar a vivir.
          </p>
          <p style={{ marginBottom: '1.25rem' }}>
            Nos encargamos de todo: coordinamos albañil, fontanero, electricista y pintor, pedimos el contenedor, tramitamos la Declaración Responsable en el Ayuntamiento y avisamos a tu comunidad. Antes de empezar tienes el precio cerrado y las fechas de inicio y fin por escrito.
          </p>

          <h2 style={{ fontSize: '1.7rem', margin: '2.5rem 0 1.25rem', color: 'var(--color-primary)' }}>Qué hacemos y precios orientativos</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
            {servicios.map(s => (
              <div key={s.t} style={{ padding: '1.25rem', border: '1px solid #E2E8F0', borderRadius: 'var(--radius-md)', backgroundColor: '#F8FAFC' }}>
                <h3 style={{ fontSize: '1.15rem', color: 'var(--color-primary)', marginBottom: '0.4rem' }}>{s.t}</h3>
                <p style={{ fontSize: '0.95rem', color: '#475569', lineHeight: 1.55, marginBottom: '0.6rem' }}>{s.d}</p>
                <p style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--color-primary)', margin: 0 }}>{s.p}</p>
              </div>
            ))}
          </div>
          <p style={{ fontSize: '0.9rem', color: '#64748B', marginTop: '0.9rem' }}>Precios sin IVA, orientativos. El precio exacto te lo damos cerrado tras la visita.</p>

          <h2 style={{ fontSize: '1.7rem', margin: '2.5rem 0 1.25rem', color: 'var(--color-primary)' }}>Pintores en Tres Cantos</h2>
          <p style={{ marginBottom: '1.25rem' }}>
            Pintamos pisos completos, habitaciones sueltas, portales y garajes de comunidades. Antes de pintar tapamos grietas y agujeros, tratamos manchas de humedad y protegemos muebles y suelos. Si tu piso tiene gotelé, lo quitamos o lo alisamos y lo dejamos listo para pintar. Al terminar lo dejamos todo recogido.
          </p>

          <h2 style={{ fontSize: '1.7rem', margin: '2.5rem 0 1.25rem', color: 'var(--color-primary)' }}>Preguntas frecuentes</h2>
          {faqs.map(f => (
            <details key={f.q} style={{ borderBottom: '1px solid #E2E8F0', padding: '1rem 0' }}>
              <summary style={{ fontWeight: 700, color: 'var(--color-primary)', cursor: 'pointer' }}>{f.q}</summary>
              <p style={{ marginTop: '0.75rem', color: '#475569' }}>{f.a}</p>
            </details>
          ))}

          <div style={{ margin: '3rem 0 0', padding: '2rem', backgroundColor: '#F8FAFC', borderLeft: '5px solid var(--color-accent)', borderRadius: 'var(--radius-lg)' }}>
            <h3 style={{ color: 'var(--color-primary)', fontSize: '1.3rem', marginBottom: '0.5rem' }}>📐 ¿Quieres presupuesto para tu reforma en Tres Cantos?</h3>
            <p style={{ fontSize: '0.98rem', color: '#475569', marginBottom: '1.25rem' }}>Cuéntanos qué quieres hacer y te damos cita para verlo. Sin compromiso.</p>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <a href={`tel:${PHONE_RAW}`} data-track-event="call" data-track-service="reformas-tres-cantos-cta" data-track-location="tres-cantos"
                 className="btn btn-accent" style={{ padding: '0.8rem 1.6rem', fontWeight: 700 }}>📞 {PHONE_NUMBER}</a>
              <a href={WA} target="_blank" rel="noopener noreferrer" data-track-event="whatsapp" data-track-service="reformas-tres-cantos-cta" data-track-location="tres-cantos"
                 className="btn" style={{ backgroundColor: '#25D366', color: 'white', padding: '0.8rem 1.6rem', fontWeight: 700 }}>💬 WhatsApp</a>
            </div>
          </div>

          <p style={{ marginTop: '2.5rem', fontSize: '0.95rem', color: '#64748B' }}>
            También hacemos reformas en <a href="/reformas-integrales-colmenar-viejo" style={{ color: 'var(--color-accent)', fontWeight: 600 }}>Colmenar Viejo</a> y <a href="/reformas-integrales-collado-villalba" style={{ color: 'var(--color-accent)', fontWeight: 600 }}>Collado Villalba</a>.
          </p>
        </div>
      </section>
    </>
  );
}
