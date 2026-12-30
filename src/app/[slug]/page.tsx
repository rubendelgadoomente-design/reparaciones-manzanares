import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { locations, services, slugify, locationsData } from '@/data/seoData';
import { CalculadoraCaldera, CalculadoraAire } from '@/components/Calculadoras';
import Testimonios, { Review } from '@/components/Testimonios';

const PHONE_NUMBER = "919 93 09 63";
const PHONE_RAW = "919930963";
// Sin minutos concretos: no prometemos un tiempo de llegada que no controlamos
const LLEGADA = "Te damos hora de llegada al llamar";

// Generate all 165 URLs (11 services * 15 locations) at build time dynamically (SSG)
export function generateStaticParams() {
  const params: { slug: string }[] = [];
  services.forEach(service => {
    locations.forEach(location => {
      params.push({ slug: `${service.slugBase}-${slugify(location)}` });
    });
  });
  return params;
}

// Dynamic SEO tags
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const resolvedParams = await params;
  const { service, locationData } = decodeSlug(resolvedParams.slug);
  if (!service || !locationData) return { title: 'Página no encontrada' };

  const location = locationData.name;
  // Título: máximo 60 caracteres para que Google no lo corte. Se elige la primera opción que cabe.
  // Va con "absolute" para que el layout no le añada " | Reparaciones Manzanares" (26 caracteres más).
  const fit = (...options: string[]) => options.find(t => t.length <= 60) ?? options[options.length - 1];

  // Custom high-CTR titles and descriptions by service category
  const isReforma = service.id.startsWith('reformas');
  const isCerrajeria = service.id === 'cerrajeria';
  const isFontaneria = service.id === 'fontaneria';
  const isManitas = service.id === 'manitas';
  const isTejados = service.id === 'tejados';

  let title = fit(`${service.title} en ${location} | Presupuesto Cerrado`, `${service.title} en ${location}`);
  let description = `¿Avería en ${location}? ${LLEGADA}. Tarifas claras, sin intermediarios ni costes ocultos. Llama ahora: ${PHONE_NUMBER}.`;

  if (isCerrajeria) {
    title = fit(`Cerrajero Urgente en ${location} 24h | Apertura Sin Romper`, `Cerrajero 24h en ${location} | Apertura Sin Romper`, `Cerrajero Urgente 24h en ${location}`);
    description = `¿Llaves dentro o cerradura rota en ${location}? Apertura de puertas sin daños, cambio de bombines y cerraduras 24h. ${LLEGADA}: ${PHONE_NUMBER}.`;
  } else if (isFontaneria) {
    title = fit(`Fontanero Urgente en ${location} | Desatascos y Fugas`, `Fontanero en ${location} | Desatascos y Fugas`, `Fontanero y Desatascos en ${location}`);
    description = `¿Fuga de agua o desagüe atascado en ${location}? Desatascos y desatrancos con máquina, fugas y termos. ${LLEGADA}: ${PHONE_NUMBER}.`;
  } else if (service.id === 'electricidad') {
    title = fit(`Electricista Urgente en ${location} | Averías y Cuadros`, `Electricista Urgente en ${location}`);
    description = `Electricista en ${location}: apagones, saltos del diferencial, cortocircuitos, cuadros eléctricos y boletines (CIE). Tarifas claras. ${LLEGADA}: ${PHONE_NUMBER}.`;
  } else if (service.id === 'persianas') {
    title = fit(`Reparación de Persianas en ${location} | Mosquiteras`, `Reparación de Persianas en ${location}`);
    description = `Reparación de persianas y mosquiteras en ${location}: cintas rotas, lamas, ejes y motores. Precio cerrado antes de empezar y sin intermediarios: ${PHONE_NUMBER}.`;
  } else if (isManitas) {
    title = fit(`Manitas a Domicilio en ${location} | Arreglos Rápidos`, `Manitas a Domicilio en ${location}`);
    description = `Manitas profesional en ${location}. Arreglos rápidos del hogar: colgar lámparas, montaje de muebles, persianas y pequeños arreglos. Llama al ${PHONE_NUMBER}.`;
  } else if (isTejados) {
    title = fit(`Reparación de Tejados en ${location} | Goteras y Panel Sándwich`, `Reparación de Tejados en ${location} | Goteras`, `Reparación de Tejados en ${location}`);
    description = `¿Goteras o tejas rotas en ${location}? Reparamos tejados y hacemos el cambio integral con panel sándwich imitación teja. Visita y presupuesto gratis: ${PHONE_NUMBER}.`;
  } else if (service.id === 'radon') {
    title = fit(`Medición de Gas Radón en ${location} | Test y Mitigación`, `Medición de Gas Radón en ${location}`);
    description = `Medición de gas radón en ${location} con detectores homologados y, si los niveles salen altos, soluciones para reducirlo. Presupuesto sin compromiso: ${PHONE_NUMBER}.`;
  } else if (service.id === 'cerramientos') {
    title = fit(`Ventanas y Cerramientos en ${location} | Aluminio y PVC`, `Ventanas de Aluminio y PVC en ${location}`);
    description = `Ventanas, puertas y cerramientos de aluminio y PVC en ${location}. Visita de medición y presupuesto cerrado sin compromiso. Llama al ${PHONE_NUMBER}.`;
  } else if (service.id === 'toldos') {
    title = fit(`Toldos en ${location} | Instalación y Reparación`, `Toldos en ${location}`);
    description = `Instalación y reparación de toldos y pérgolas en ${location}: lonas, brazos y motores. Visita y presupuesto cerrado sin compromiso: ${PHONE_NUMBER}.`;
  } else if (isReforma) {
    title = fit(`${service.title} en ${location} | Presupuesto Gratis`, `${service.title} en ${location}`);
    description = `¿Planeas una ${service.name.toLowerCase()} en ${location}? Presupuesto cerrado y gratuito, sin sorpresas. Coordinamos todos los gremios con un único interlocutor. Llama al ${PHONE_NUMBER}.`;
  }

  // Ajustes puntuales por página según Search Console
  const pageOverrides: Record<string, { title: string; description: string }> = {
    'cerrajero-colmenar-viejo': {
      title: 'Cerrajeros en Colmenar Viejo 24h | Apertura sin Romper',
      description: 'Cerrajeros 24h en Colmenar Viejo: abrimos puertas sin romper, cambiamos bombines y cerraduras, también en acorazadas. Llama al ' + PHONE_NUMBER + '.'
    },
    'cerrajero-collado-villalba': {
      title: 'Cerrajeros en Collado Villalba 24h | Apertura sin Romper',
      description: 'Cerrajería urgente en Collado Villalba: aperturas sin romper, cambio de bombín y cerraduras de portal y garaje. 24h: ' + PHONE_NUMBER + '.'
    },
    'cerrajero-manzanares-el-real': {
      title: 'Cerrajeros en Manzanares el Real 24h | Apertura sin Romper',
      description: 'Cerrajeros 24h en Manzanares el Real: abrimos puertas sin romper, cambio de bombín y cerraduras de casa, portal y garaje. Llama al ' + PHONE_NUMBER + '.'
    },
    'cerrajero-guadarrama': {
      title: 'Cerrajeros en Guadarrama 24h | Apertura sin Romper',
      description: 'Cerrajeros 24h en Guadarrama: abrimos puertas sin romper, cerraduras bloqueadas por el frío y cambio de bombín. 24h: ' + PHONE_NUMBER + '.'
    },
    'electricista-collado-villalba': {
      title: 'Electricista Urgente en Collado Villalba | Averías y Cuadros',
      description: `¿Avería eléctrica en Collado Villalba? Cuadros, cortocircuitos y boletines con tarifas claras. ${LLEGADA}: ${PHONE_NUMBER}.`
    },
    'persianista-miraflores-de-la-sierra': {
      title: 'Persianas y Mosquiteras en Miraflores de la Sierra',
      description: `Reparación de persianas y mosquiteras en Miraflores de la Sierra: cintas rotas, lamas caídas, motores y mallas. Precio cerrado sin intermediarios: ${PHONE_NUMBER}.`
    },
    'persianista-mataelpino': {
      title: 'Reparación de Persianas en Mataelpino | Precio Cerrado',
      description: `¿Persiana atascada, cinta rota o lamas caídas en Mataelpino? La arreglamos en tu casa con precio cerrado antes de empezar. Llama al ${PHONE_NUMBER}.`
    },
    'persianista-manzanares-el-real': {
      title: 'Persianas y Mosquiteras en Manzanares el Real',
      description: `Reparación de persianas y mosquiteras en Manzanares el Real: cintas rotas, lamas caídas, ejes, motores y mallas. Precio cerrado sin intermediarios: ${PHONE_NUMBER}.`
    },
    'fontanero-soto-del-real': {
      title: 'Desatascos y Fontanero Urgente en Soto del Real',
      description: `Desatascos y desatrancos en Soto del Real: fregaderos, inodoros, bajantes y arquetas, con máquina. Fugas y fontanería urgente. ${LLEGADA}: ${PHONE_NUMBER}.`
    },
    'fontanero-cercedilla': {
      title: 'Desatascos y Desatrancos en Cercedilla | Fontanero',
      description: `¿Desagüe, inodoro o arqueta atascados en Cercedilla? Desatrancos con máquina, fugas y fontanería urgente. ${LLEGADA}: ${PHONE_NUMBER}.`
    },
    'fontanero-colmenar-viejo': {
      title: 'Desatascos Urgentes en Colmenar Viejo | Fontanero',
      description: `Fontanero en Colmenar Viejo: fugas de agua, desatascos con máquina, termos y grifos. Presupuesto claro antes de empezar. Llama al ${PHONE_NUMBER}.`
    },
    'electricista-guadarrama': {
      title: 'Electricista Urgente en Guadarrama | Averías y Cuadros',
      description: `Electricista en Guadarrama: saltos del diferencial, apagones tras tormentas, cuadros y boletines en chalets y segundas residencias. Llama al ${PHONE_NUMBER}.`
    },
    'cerramientos-pvc-collado-villalba': {
      title: 'Ventanas de Aluminio en Collado Villalba | Cerramientos',
      description: `Ventanas, puertas y cerramientos de aluminio en Collado Villalba, con rotura de puente térmico. Medición y presupuesto cerrado sin compromiso: ${PHONE_NUMBER}.`
    },
    'cerramientos-pvc-colmenar-viejo': {
      title: 'Ventanas de Aluminio en Colmenar Viejo | Cerramientos',
      description: `Ventanas, puertas y cerramientos de aluminio en Colmenar Viejo, con rotura de puente térmico. Medición y presupuesto cerrado sin compromiso: ${PHONE_NUMBER}.`
    },
    'cerramientos-pvc-guadarrama': {
      title: 'Ventanas de Aluminio en Guadarrama | Cerramientos',
      description: `Ventanas, puertas y cerramientos de aluminio en Guadarrama, con rotura de puente térmico. Medición y presupuesto cerrado sin compromiso: ${PHONE_NUMBER}.`
    },
    // Búsquedas con más volumen de la zona (Ubersuggest, 01/12/2026)
    'pintor-collado-villalba': {
      title: 'Pintores en Collado Villalba | Pisos, Chalets y Fachadas',
      description: `Pintores en Collado Villalba: pisos, chalets, fachadas y comunidades. Visita y presupuesto cerrado gratis, protegemos muebles y suelos. Llama al ${PHONE_NUMBER}.`
    },
    'reformas-integrales-collado-villalba': {
      title: 'Reformas en Collado Villalba | Baños, Cocinas e Integrales',
      description: `Reformas en Collado Villalba: baños, cocinas, pisos y chalets completos. Visita y presupuesto cerrado por escrito gratis, un solo interlocutor. Llama al ${PHONE_NUMBER}.`
    },
    'reformas-integrales-colmenar-viejo': {
      title: 'Reformas en Colmenar Viejo | Baños, Cocinas e Integrales',
      description: `Reformas en Colmenar Viejo: baños, cocinas, pisos y chalets completos. Visita y presupuesto cerrado por escrito gratis, un solo interlocutor. Llama al ${PHONE_NUMBER}.`
    },
    'reformas-integrales-moralzarzal': {
      title: 'Reformas en Moralzarzal | Baños, Cocinas e Integrales',
      description: `Reformas en Moralzarzal: baños, cocinas, pisos y chalets completos. Visita y presupuesto cerrado por escrito gratis, un solo interlocutor. Llama al ${PHONE_NUMBER}.`
    },
    'reformas-integrales-guadarrama': {
      title: 'Reformas en Guadarrama | Baños, Cocinas e Integrales',
      description: `Reformas en Guadarrama: baños, cocinas, chalets y segundas residencias. Visita y presupuesto cerrado por escrito gratis, un solo interlocutor. Llama al ${PHONE_NUMBER}.`
    }
  };
  const override = pageOverrides[resolvedParams.slug];
  if (override) {
    title = override.title;
    description = override.description;
  }

  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical: `https://www.reparacionesmanzanares.es/${resolvedParams.slug}`
    }
  };
}

// Servicios que se venden con visita y presupuesto, no como urgencia 24h
const PROJECT_SERVICES = ['radon', 'cerramientos', 'pintura'];

// Urgencias sin servicio nocturno (Nacho no atiende 24h, 20/12/2026): no prometer "24h".
const SIN_24H = ['fontaneria', 'electricidad', 'calderas'];

// Contenido extra para páginas concretas (según Search Console)
type PageExtra = { h1?: string; heading: string; paragraphs: string[]; faqs: { q: string; a: string }[] };

const aluminioExtra = (loc: string): PageExtra => ({
  h1: `Ventanas y Cerramientos de Aluminio`,
  heading: `Ventanas de aluminio en ${loc}`,
  paragraphs: [
    `En ${loc} instalamos ventanas, puertas balconeras y cerramientos de terraza de aluminio con rotura de puente térmico (RPT). Es la opción más pedida en la sierra: aísla del frío casi como el PVC, aguanta mejor el sol y el paso de los años, y admite perfiles más finos y más colores.`,
    `Medimos en tu casa, te explicamos las opciones (corredera, abatible, oscilobatiente, con o sin persiana) y te damos un presupuesto cerrado por escrito antes de empezar. También cambiamos solo la puerta de entrada o cerramos una terraza o un porche de aluminio y cristal.`
  ],
  faqs: [
    {
      q: `¿Merece la pena cambiar a ventanas de aluminio con rotura de puente térmico en ${loc}?`,
      a: `Sí, sobre todo si tus ventanas son de aluminio antiguo sin rotura de puente térmico o tienen vidrio simple. Con aluminio RPT y doble vidrio notarás menos frío junto a la ventana, menos condensación en invierno y menos gasto de calefacción.`
    },
    {
      q: `¿Hacéis cerramientos de terraza y puertas de aluminio en ${loc}?`,
      a: `Sí. Además de ventanas, cerramos terrazas y porches con aluminio y cristal y cambiamos puertas de entrada y balconeras. Te visitamos, medimos y te damos presupuesto cerrado sin compromiso.`
    }
  ]
});

const desatascosExtra = (loc: string, palabra: string): PageExtra => ({
  heading: `${palabra} en ${loc}`,
  paragraphs: [
    `Si en ${loc} se te ha atascado el fregadero, el inodoro, la ducha, una bajante o la arqueta del jardín, te lo desatascamos con máquina desatascadora y dejamos el desagüe funcionando y comprobado antes de irnos. En chalets con parcela el problema suele estar en las arquetas, por grasas o por raíces que se cuelan en la tubería.`,
    `Antes de empezar te decimos el precio. Y si el atasco está fuera de tu parcela, en la red general del municipio, te lo decimos claro para que avises al ayuntamiento o al Canal y no pagues por algo que no te toca.`
  ],
  faqs: [
    {
      q: `¿Desatascáis arquetas y desagües de chalets en ${loc}?`,
      a: `Sí. Desatascamos arquetas, bajantes, inodoros, fregaderos y duchas con máquina desatascadora. En urbanizaciones con mucho arbolado es habitual que las raíces se metan en la tubería de la arqueta; lo detectamos y te explicamos cómo evitar que vuelva a pasar.`
    },
    {
      q: `¿Cómo sé si el atasco es mío o de la red general en ${loc}?`,
      a: `Si se atasca un solo desagüe, el problema está en tu casa. Si se atascan varios a la vez o rebosa la arqueta del jardín, puede estar en la acometida o en la red general. Lo comprobamos en la visita y, si es de la red municipal, te lo decimos para que no pagues una reparación que no te corresponde.`
    }
  ]
});

// El Boalo: Google no mostraba /fontanero-el-boalo (0 impresiones a 23/12) y usaba la de cerrajero.
const fontaneroBoaloExtra: PageExtra = {
  heading: 'Fontanero en El Boalo, Cerceda y Mataelpino',
  paragraphs: [
    'Damos servicio de fontanería en todo el municipio: el casco de El Boalo, San Muriel, El Reajo del Roble, Cerceda y Mataelpino. Arreglamos fugas de agua, tuberías reventadas por las heladas, cisternas y grifos que gotean, termos eléctricos y desagües atascados.',
    'En las casas con parcela de El Boalo lo que más vemos en invierno son tuberías y llaves de jardín reventadas por el hielo, y arquetas atascadas por raíces. Si tienes una fuga, cierra la llave general y llámanos: te damos hora de llegada al llamar y el precio antes de empezar.'
  ],
  faqs: [
    {
      q: '¿Qué hago si se me revienta una tubería por la helada en El Boalo?',
      a: 'Cierra la llave general de paso (suele estar junto al contador o en la arqueta de la entrada) y, si el agua llega a enchufes o al cuadro, baja el interruptor general de la luz. Después llámanos: localizamos la rotura, cambiamos el tramo dañado y te explicamos cómo proteger esa tubería para el resto del invierno.'
    },
    {
      q: '¿También vais a Cerceda y Mataelpino?',
      a: 'Sí. Cerceda y Mataelpino son parte del municipio de El Boalo y vamos a los tres núcleos y a sus urbanizaciones con el mismo precio y las mismas condiciones.'
    }
  ]
};

// Persianas en pueblos donde Google enseñaba otra página (cerrajero, manitas) en vez de la de persianas (30/12/2026).
const persianasExtra = (loc: string, local: string): PageExtra => ({
  heading: `Reparación de persianas en ${loc}`,
  paragraphs: [
    `En ${loc} reparamos persianas en casa: cintas rotas, lamas caídas o partidas, persianas atascadas o que suben torcidas, ejes y poleas, y motores que no responden. También arreglamos y cambiamos mosquiteras. Te decimos el precio cerrado antes de empezar y casi siempre lo dejamos arreglado en la misma visita.`,
    local
  ],
  faqs: [
    {
      q: `¿Cuánto cuesta arreglar una persiana en ${loc}?`,
      a: `Depende de lo que esté roto: cambiar una cinta es lo más sencillo y barato; cambiar lamas, el eje o motorizarla cuesta más. Al llamar nos cuentas qué le pasa y te damos una idea del precio, y en casa te lo confirmamos cerrado antes de tocar nada.`
    },
    {
      q: `¿Vale la pena motorizar las persianas de una casa en ${loc}?`,
      a: `En persianas grandes o pesadas, sí: el motor se mete dentro del eje, se acaban las cintas rotas y puedes subirlas y bajarlas con un interruptor o un mando. Se puede hacer en la persiana que ya tienes, sin obra.`
    }
  ]
});

// Páginas de reformas con más búsquedas: texto propio, precios orientativos y preguntas locales.
// Precios orientativos estimados el 01/12/2026, pendientes de confirmar con Nacho (Rodrimar).
const reformasExtra = (loc: string, intro: string, local: string, faqLocal: { q: string; a: string }): PageExtra => ({
  h1: `Reformas`,
  heading: `Reformas en ${loc}: qué hacemos y cuánto cuesta`,
  paragraphs: [
    intro,
    local,
    `Precios orientativos en ${loc} (sin IVA, según materiales y estado de la vivienda): reforma de baño completa de 5.000 a 9.000 €; cambio de bañera por plato de ducha desde 1.200 €; reforma de cocina de 7.000 a 20.000 €; pintura de un piso de 80 m² de 1.200 a 2.000 €; reforma integral de piso de 400 a 700 € por m². Te damos el precio exacto, cerrado y por escrito, después de la visita.`,
    `Tú hablas siempre con una sola persona, de la visita a la entrega de llaves. Coordinamos albañil, fontanero, electricista y pintor, nos ocupamos del contenedor y de la Declaración Responsable en el Ayuntamiento de ${loc}, y te damos fecha de inicio y de fin antes de empezar.`
  ],
  faqs: [
    {
      q: `¿Cuánto cuesta reformar un baño en ${loc}?`,
      a: `Una reforma de baño completa (quitar alicatado, plato de ducha, sanitarios, mueble, grifería, fontanería nueva y alicatado) suele costar entre 5.000 y 9.000 € sin IVA, según el tamaño y los materiales. Si solo quieres cambiar la bañera por un plato de ducha, desde unos 1.200 €. Te damos el precio cerrado tras la visita.`
    },
    {
      q: `¿Necesito permiso del ayuntamiento para una reforma en ${loc}?`,
      a: `Para reformar un baño, una cocina o el interior de un piso sin tocar estructura ni fachada basta, normalmente, con una Declaración Responsable de obra menor en el Ayuntamiento de ${loc}. Si la obra toca muros de carga, fachada o cubierta hace falta proyecto técnico. Te decimos cuál te toca y lo tramitamos nosotros.`
    },
    faqLocal
  ]
});

const pintoresExtra = (loc: string): PageExtra => ({
  h1: `Pintores`,
  heading: `Pintores en ${loc}: pisos, chalets y fachadas`,
  paragraphs: [
    `Pintamos pisos, chalets, locales y comunidades de vecinos en ${loc}: paredes y techos, quitar gotelé y alisar, puertas y radiadores, garajes y fachadas. Antes de pintar tapamos grietas y agujeros, tratamos las manchas de humedad y protegemos muebles y suelos con plástico y cinta. Al terminar, lo dejamos todo recogido y limpio.`,
    `En ${loc} pintamos a menudo pisos de Los Belgas, Parque de la Coruña o el centro antes de alquilarlos o de entrar a vivir, y chalets de Fontenebro, Cantos Altos o Las Suertes, donde las fachadas sufren con el hielo y el sol de la sierra. Para fuera usamos pintura transpirable y antihumedad, que aguanta mejor los inviernos.`,
    `Precios orientativos (sin IVA): pintar un piso de 80 m² con techos, de 1.200 a 2.000 €; una habitación, desde 250 €; quitar gotelé y alisar, de 8 a 14 € por m²; fachada de chalet, según altura y estado, desde 15 € por m². Te damos el precio cerrado tras la visita, que es gratis.`
  ],
  faqs: [
    {
      q: `¿Cuánto cuesta pintar un piso en ${loc}?`,
      a: `Un piso de 80 m² con paredes y techos en blanco o un color claro suele salir entre 1.200 y 2.000 € sin IVA. Sube si hay que quitar gotelé, tapar muchas grietas o pintar con colores oscuros. Lo vemos en tu casa y te damos el precio cerrado.`
    },
    {
      q: `¿Quitáis el gotelé en ${loc}?`,
      a: `Sí. Quitamos el gotelé o lo tapamos con una capa de pasta, lijamos para dejar la pared lisa y después pintamos. En un piso completo se suele hacer en 4 o 5 días.`
    }
  ]
});

// Cerrajería de urgencia (Kevin): las tres búsquedas de cerrajero con más volumen de la zona.
const cerrajeroExtra = (loc: string, local: string, faqLocal: { q: string; a: string }): PageExtra => ({
  h1: `Cerrajeros 24h`,
  heading: `Cerrajeros en ${loc}: aperturas, cambio de bombín y cerraduras`,
  paragraphs: [
    `¿Te has quedado fuera de casa en ${loc}? Abrimos puertas de piso, chalet, garaje y trastero las 24 horas, también fines de semana y festivos. Si la puerta solo está cerrada de golpe, la abrimos sin romper nada; si tiene las vueltas echadas o el bombín está roto, te explicamos las opciones antes de tocarla.`,
    local,
    `Al llamar te damos una hora de llegada real. El precio depende del tipo de puerta y de cerradura, así que el cerrajero lo valora al llegar y te lo dice antes de empezar. Si hay que cambiar el bombín o la cerradura, también te da el precio en el momento y tú decides.`
  ],
  faqs: [
    {
      q: `¿Cuánto cuesta abrir una puerta en ${loc}?`,
      a: `Una puerta cerrada de golpe (sin vueltas de llave) es la apertura más sencilla y la más barata. Si tiene las vueltas echadas, es una puerta acorazada o es de noche o festivo, el precio sube. El cerrajero te dice el precio al ver la puerta, antes de empezar, para que no haya sorpresas.`
    },
    {
      q: `He perdido las llaves en ${loc}, ¿tengo que cambiar la cerradura?`,
      a: `Si las llaves pueden estar en manos de otra persona (por ejemplo, si te han robado el bolso con el DNI), sí: lo más seguro es cambiar el bombín ese mismo día. Si solo se han perdido, cambiar el bombín es barato y te quita la duda. Lo hacemos al momento después de la apertura.`
    },
    faqLocal
  ]
});

// Tejados (Nacho): temporada fuerte de noviembre a febrero.
const tejadosExtra = (loc: string, local: string, faqLocal: { q: string; a: string }): PageExtra => ({
  heading: `Tejados en ${loc}: goteras, tejas rotas y cambio de tejado`,
  paragraphs: [
    local,
    `Antes de dar precio subimos al tejado, buscamos de dónde entra el agua y te enseñamos fotos de lo que hemos visto. Si basta con cambiar unas tejas o sellar la chimenea, te lo decimos y no te vendemos un tejado nuevo. Si el tejado ya no aguanta más parches, te proponemos el cambio integral con panel sándwich imitación teja, que aísla del frío y pesa mucho menos que la teja cerámica.`,
    `Precios orientativos en ${loc} (sin IVA): reparación de una gotera o cambio de tejas sueltas, desde 150 €; limpieza de canalones, según metros y altura; cambio integral de tejado con panel sándwich, entre 50 y 90 € por m² según el estado de la madera y los remates. El precio exacto te lo damos cerrado y por escrito después de la visita, que es gratis.`
  ],
  faqs: [
    {
      q: `¿Venís a ver una gotera en ${loc} aunque sea pequeña?`,
      a: `Sí. Una gotera pequeña es el mejor momento para arreglarla: si se deja, el agua pudre la madera de debajo y la reparación sale mucho más cara. Vamos, la localizamos y te damos el precio en la misma visita.`
    },
    faqLocal
  ]
});

// Fontanero Colmenar Viejo: la página con más impresiones de la web (Search Console, dic. 2026).
// Búsquedas de fugas de agua y desatascos en la 2ª página de Google.
const fontaneroColmenarExtra: PageExtra = {
  heading: `Fugas de agua y desatascos en Colmenar Viejo`,
  paragraphs: [
    `¿Te ha llegado una factura del Canal más alta de lo normal, ves una mancha de humedad en el techo o el contador gira con todos los grifos cerrados? Es casi seguro una fuga. En Colmenar Viejo buscamos de dónde sale el agua antes de picar, para abrir solo donde hace falta y no levantarte medio baño o media cocina.`,
    `Reparamos fugas en tuberías empotradas, en la acometida del jardín, en termos y calentadores, en cisternas que no paran de cargar y en grifos que gotean. En pisos de La Estación, Los Arcos o el centro lo más habitual son las tuberías antiguas bajo el suelo del baño o la cocina; en los chalets de Adelfillas, El Mirador o San Andrés, la tubería enterrada del jardín y la arqueta.`,
    `También desatascamos fregaderos, inodoros, duchas, bajantes y arquetas con máquina desatascadora, y te dejamos el desagüe comprobado antes de irnos. Antes de empezar cualquier trabajo te decimos el precio.`
  ],
  faqs: [
    {
      q: `¿Cómo sé si tengo una fuga de agua en casa en Colmenar Viejo?`,
      a: `Cierra todos los grifos y mira el contador: si sigue girando, hay una fuga. Otras señales son una factura del Canal más alta de lo habitual, manchas de humedad en paredes o techos, el suelo que se levanta o el ruido de agua correr cuando nadie está usando nada.`
    },
    {
      q: `¿Tenéis que romper mucho para arreglar una fuga en Colmenar Viejo?`,
      a: `No más de lo necesario. Primero localizamos por dónde sale el agua y después abrimos solo en ese punto. Así la reparación es más rápida y barata, y el arreglo de alicatado o de suelo es mínimo.`
    },
    {
      q: `La fuga viene del vecino de arriba, ¿qué hago?`,
      a: `Avisa al vecino y, si tenéis seguro de hogar, a vuestras aseguradoras. Nosotros localizamos la fuga y la reparamos, y te dejamos fotos y un parte del trabajo por si el seguro lo pide.`
    }
  ]
};

// Reformas de cocinas en Collado Villalba (Search Console, dic. 2026: "reforma de cocina en collado villalba").
// Precios orientativos estimados (los mismos del blog de cocinas), pendientes de confirmar con Nacho.
const cocinasVillalbaExtra: PageExtra = {
  heading: `Reformas de cocinas en Collado Villalba: qué incluye y cuánto cuesta`,
  paragraphs: [
    `Reformamos cocinas en Collado Villalba de principio a fin: quitamos la cocina vieja y el alicatado, renovamos fontanería y electricidad, ponemos suelo y paredes nuevas, montamos los muebles y la encimera y dejamos los electrodomésticos conectados. Lo hacemos tanto en pisos de Los Belgas, Parque de la Coruña o el centro como en chalets de Fontenebro, Cantos Altos o Las Suertes.`,
    `Precios orientativos en Collado Villalba (sin IVA, según tamaño y materiales): una cocina de 10 m² en gama media sale por unos 12.000 € sin electrodomésticos; en general, entre 7.000 y 20.000 € según la gama de muebles y encimera. Si solo quieres cambiar muebles y encimera sin obra, sale bastante más barato. Te damos el precio exacto, cerrado y por escrito, después de la visita, que es gratis.`,
    `Tú hablas con una sola persona de la visita a la entrega. Coordinamos albañil, fontanero, electricista y montador, nos ocupamos del escombro y de la Declaración Responsable en el Ayuntamiento de Collado Villalba, y te damos fecha de inicio y de fin antes de empezar.`
  ],
  faqs: [
    {
      q: `¿Cuánto tarda una reforma de cocina en Collado Villalba?`,
      a: `Una reforma completa suele llevar de 2 a 4 semanas de obra, según si hay que mover tomas de agua o tirar tabiques. Los muebles se encargan antes de empezar para que estés sin cocina el menor tiempo posible.`
    },
    {
      q: `¿Puedo abrir la cocina al salón en Collado Villalba?`,
      a: `Sí, en muchos casos. Si el tabique no es de carga, abrir la cocina al salón es una obra habitual. Si hay que mover desagües, lo valoramos en la visita. Te decimos qué permiso hace falta en el Ayuntamiento de Collado Villalba y lo tramitamos nosotros.`
    }
  ]
};

const pageExtras: Record<string, PageExtra> = {
  'cerrajero-colmenar-viejo': cerrajeroExtra(
    'Colmenar Viejo',
    `Trabajamos en todo Colmenar Viejo: pisos de La Estación, Los Arcos, Santa Teresa o el centro, y chalets y adosados de Adelfillas, El Mirador o San Andrés. En los pisos lo más habitual es el portazo con las llaves dentro y el bombín que se atasca; en los chalets, además, la puerta de la parcela, el garaje y los candados del trastero o de la caseta.`,
    {
      q: `¿Abrís puertas acorazadas y de garaje en Colmenar Viejo?`,
      a: `Sí. Abrimos puertas acorazadas, blindadas, de garaje y de trastero, además de las de piso normales. En una puerta acorazada te explicamos antes qué método vamos a usar y qué habría que cambiar después, si hiciera falta.`
    }
  ),
  'cerrajero-collado-villalba': cerrajeroExtra(
    'Collado Villalba',
    `Trabajamos en todo Collado Villalba: pisos y portales de Los Belgas, Parque de la Coruña, El Gorronal o Villalba Pueblo, y chalets de Fontenebro, Cantos Altos o Las Suertes. En los bloques de pisos atendemos tanto viviendas como puertas de portal y de garaje comunitario, y en los chalets también la puerta de la parcela y la del garaje.`,
    {
      q: `¿Atendéis a comunidades de vecinos en Collado Villalba?`,
      a: `Sí. Cambiamos cerraduras de portal, de garaje comunitario y de cuartos de contadores. Si eres administrador de fincas o presidente de la comunidad, llámanos y te damos presupuesto.`
    }
  ),
  'cerrajero-guadarrama': cerrajeroExtra(
    'Guadarrama',
    `Trabajamos en todo Guadarrama, del casco antiguo y el Paseo de la Alameda a Prado San Juan, La Serranilla o Vallefresnos. Muchas casas de Guadarrama son segundas residencias: es habitual llegar el fin de semana y que la cerradura no gire por el frío o el óxido, o que se hayan quedado las llaves en Madrid. Abrimos y, si hace falta, cambiamos el bombín en el momento.`,
    {
      q: `La cerradura no gira por el frío, ¿qué hago?`,
      a: `No fuerces la llave, porque se puede partir dentro. Calienta un poco la llave (nunca la cerradura con fuego) e inténtalo con suavidad. Si no gira, llámanos: abrimos sin romper y, si el bombín está dañado por el hielo o el óxido, lo cambiamos al momento.`
    }
  ),
  'reparacion-tejados-collado-villalba': tejadosExtra(
    'Collado Villalba',
    `En Collado Villalba reparamos sobre todo tejados de chalets y adosados de Fontenebro, Cantos Altos, Las Suertes o Altavista, muchos de teja cerámica con 30 o 40 años. Con las heladas, las tejas se vuelven porosas y se rompen, y la cumbrera se mueve con el viento: es lo que más goteras da en la planta de arriba.`,
    {
      q: `¿Arregláis también los canalones y bajantes en Collado Villalba?`,
      a: `Sí. Limpiamos canalones atascados por hojas (muy habitual en las urbanizaciones con pinos), recolocamos los que se han soltado y cambiamos los tramos rotos. Un canalón atascado es una causa frecuente de humedades en la fachada.`
    }
  ),
  'reparacion-tejados-colmenar-viejo': tejadosExtra(
    'Colmenar Viejo',
    `En Colmenar Viejo trabajamos tanto en casas antiguas del casco histórico, con teja árabe y estructura de madera, como en chalets y adosados de Adelfillas, El Mirador o San Andrés. En las casas antiguas revisamos siempre la madera antes de presupuestar, porque una gotera vieja puede haberla dañado sin que se vea desde dentro.`,
    {
      q: `¿Hacéis tejados de porches, garajes y naves en Colmenar Viejo?`,
      a: `Sí. Además de viviendas, reparamos y cambiamos tejados de porches, garajes, casetas y naves pequeñas. En estos casos el panel sándwich es una opción muy práctica porque se instala rápido y aísla bien.`
    }
  ),
  'reparacion-tejados-guadarrama': tejadosExtra(
    'Guadarrama',
    `En Guadarrama la nieve se queda días en el tejado y el hielo abre las juntas: después de cada invierno salen goteras nuevas, sobre todo junto a chimeneas, limahoyas y cumbreras. Muchas casas son segundas residencias y la gotera se descubre tarde, cuando el techo ya tiene mancha. Por eso recomendamos una revisión del tejado en otoño.`,
    {
      q: `Tengo una segunda residencia en Guadarrama, ¿podéis revisar el tejado sin que yo esté?`,
      a: `Sí. Quedamos para que nos abras o nos dejes acceso a la parcela, subimos al tejado y te mandamos por WhatsApp las fotos y el presupuesto. Si hay que reparar, te damos fecha y te avisamos al terminar con fotos del trabajo hecho.`
    }
  ),
  'pintor-collado-villalba': pintoresExtra('Collado Villalba'),
  'reformas-integrales-collado-villalba': reformasExtra(
    'Collado Villalba',
    `En Collado Villalba hacemos reformas de todos los tamaños: desde cambiar la bañera por un plato de ducha o renovar una cocina, hasta la reforma completa de un piso o de un chalet. Te visitamos sin coste, medimos y te damos un presupuesto cerrado y por escrito, con lo que incluye y lo que no.`,
    `Muchos pisos de Los Belgas, Parque de la Coruña o Villalba Pueblo tienen 40 o 50 años: tuberías antiguas, instalación eléctrica sin actualizar y baños con bañera. En esos casos conviene cambiar fontanería y electricidad a la vez que el baño o la cocina, porque luego sale mucho más caro. En los chalets de Fontenebro, Cantos Altos o Las Suertes son habituales la reforma de cocinas abiertas al salón y el aislamiento.`,
    {
      q: `¿Hacéis reformas pequeñas en Collado Villalba o solo obras grandes?`,
      a: `Hacemos las dos. Desde cambiar un plato de ducha, alicatar una cocina o pintar un piso, hasta reformas integrales de pisos y chalets. Para una obra pequeña la visita y el presupuesto también son gratis.`
    }
  ),
  'reformas-integrales-colmenar-viejo': reformasExtra(
    'Colmenar Viejo',
    `En Colmenar Viejo hacemos reformas de baño, de cocina y reformas completas de pisos y chalets, además de trabajos más pequeños como alicatar, cambiar suelos o pintar. Te visitamos sin coste, medimos y te damos un presupuesto cerrado y por escrito.`,
    `En los pisos de La Estación, Los Arcos o el centro lo más habitual es reformar baño y cocina, y aprovechar para cambiar tuberías y cuadro eléctrico. En las zonas nuevas como Adelfillas o El Mirador se piden sobre todo cambios de suelo, cocinas abiertas y mejoras de aislamiento. En las casas antiguas del casco histórico revisamos antes humedades y cubierta, que es lo que más sorpresas da.`,
    {
      q: `¿Cuánto cuesta reformar una cocina en Colmenar Viejo?`,
      a: `Una cocina completa de unos 10 m², con muebles de gama media, encimera, alicatado, fontanería y electricidad nuevas, suele costar entre 9.000 y 14.000 € sin IVA, sin electrodomésticos. Con gama alta o cambios de distribución puede llegar a 20.000 €.`
    }
  ),
  'reformas-integrales-guadarrama': reformasExtra(
    'Guadarrama',
    `En Guadarrama hacemos reformas de baño y cocina, reformas completas de chalets y segundas residencias, y trabajos más pequeños como alicatar, cambiar suelos o pintar. Te visitamos sin coste y te damos un presupuesto cerrado y por escrito.`,
    `Muchas casas de Guadarrama se construyeron como segunda residencia y ahora se usan todo el año. Lo que más se pide al reformarlas es aislar del frío (fachadas, ventanas y techos), cambiar la calefacción y poner al día baños y cocinas. También revisamos humedades y tejado antes de empezar, porque con la nieve y el hielo de la sierra son lo primero que falla.`,
    {
      q: `¿Podéis reformar una segunda residencia en Guadarrama mientras no estoy?`,
      a: `Sí. Es muy habitual. Nos dejas las llaves, te mandamos fotos del avance por WhatsApp y solo te pedimos que vengas a decidir los acabados y a la entrega. El precio y las fechas quedan cerrados por escrito antes de empezar.`
    }
  ),
  'reformas-integrales-moralzarzal': reformasExtra(
    'Moralzarzal',
    `En Moralzarzal hacemos reformas de baño y cocina, reformas completas de pisos y chalets, y trabajos más pequeños como alicatar, cambiar suelos o pintar. Te visitamos sin coste, medimos y te damos un presupuesto cerrado y por escrito, con lo que incluye y lo que no.`,
    `En Moralzarzal hay sobre todo chalets y adosados con 20 o 30 años: baños con bañera, cocinas cerradas y ventanas que dejan pasar el frío. Lo que más se pide es cambiar la bañera por plato de ducha, abrir la cocina al salón y mejorar el aislamiento. En las casas con parcela revisamos antes humedades y tejado, que con los inviernos de la sierra es lo primero que da guerra.`,
    {
      q: `¿Cuánto se tarda en reformar un baño en Moralzarzal?`,
      a: `Una reforma de baño completa suele llevar entre 7 y 12 días laborables, según el tamaño y si hay que cambiar tuberías. Un cambio de bañera por plato de ducha se hace en 1 o 2 días. Te damos fecha de inicio y de fin por escrito antes de empezar.`
    }
  ),
  'reformas-integrales-navacerrada': reformasExtra(
    'Navacerrada',
    `En Navacerrada hacemos reformas completas de chalets, pisos y casas de segunda residencia, y también trabajos más pequeños: cambiar la bañera por un plato de ducha, renovar una cocina, cambiar suelos o pintar. Te visitamos sin coste, medimos y te damos un presupuesto cerrado y por escrito, con lo que incluye y lo que no.`,
    `Muchas casas de Navacerrada, en el casco, en La Barranca o en la urbanización Reajo del Cabo, se hicieron hace décadas para pasar el verano y hoy se viven todo el año. Al reformarlas lo que más se pide es aislar del frío (fachada, ventanas y techos), cambiar la calefacción y poner al día baños y cocinas. Con la nieve y el hielo del puerto, revisamos antes tejado y humedades, que es lo que más sorpresas da.`,
    {
      q: `¿Podéis hacer la reforma de mi casa de Navacerrada si no vivo allí?`,
      a: `Sí, es muy habitual. Nos dejas las llaves, te mandamos fotos del avance por WhatsApp y solo te pedimos que vengas a elegir acabados y a la entrega. Precio y fechas quedan cerrados por escrito antes de empezar.`
    }
  ),
  'fontanero-el-boalo': fontaneroBoaloExtra,
  'persianista-el-boalo': persianasExtra(
    'El Boalo',
    `Vamos al casco de El Boalo, a San Muriel y a El Reajo del Roble, y también a Cerceda y Mataelpino. En las casas de la zona, con el frío del invierno, lo que más vemos son persianas que se congelan o se atascan, cintas gastadas y cajones que dejan pasar el aire: si hace falta, aislamos el cajón para que no se escape el calor.`
  ),
  'persianista-cerceda': persianasExtra(
    'Cerceda',
    `Damos servicio en todo Cerceda: Las Portilleras, Los Berrocales, El Terronal, la urbanización El Guerrero y el centro. En los chalets de la zona hay muchas persianas grandes de aluminio y de PVC con años: cambiamos lamas sueltas, ejes doblados y, si quieres, las motorizamos para que no vuelva a romperse la cinta.`
  ),
  'persianista-becerril-de-la-sierra': persianasExtra(
    'Becerril de la Sierra',
    `Vamos al casco urbano, a Las Mercedes, El Carrizo, Vista Real y Los Escoriales. En Becerril abundan las casas con ventanales y persianas pesadas, que son las que más rompen la cinta: te proponemos cambiarla o poner un motor, según lo que uses la persiana y lo que quieras gastar.`
  ),
  'persianista-alpedrete': persianasExtra(
    'Alpedrete',
    `Damos servicio en todo Alpedrete: Mataespesa, Los Llanos, El Cañal, Valdencina, Los Negrales, La Laja y la zona de la Estación. En pisos y adosados lo más habitual son cintas rotas y lamas partidas; en chalets, motores que fallan y persianas de terraza que se descuelgan.`
  ),
  'fontanero-soto-del-real': desatascosExtra('Soto del Real', 'Desatascos'),
  'fontanero-cercedilla': desatascosExtra('Cercedilla', 'Desatascos y desatrancos'),
  'cerramientos-pvc-collado-villalba': aluminioExtra('Collado Villalba'),
  'cerramientos-pvc-colmenar-viejo': aluminioExtra('Colmenar Viejo'),
  'cerramientos-pvc-guadarrama': aluminioExtra('Guadarrama'),
  'fontanero-colmenar-viejo': fontaneroColmenarExtra,
  'reformas-cocinas-collado-villalba': cocinasVillalbaExtra
};

// Reverse search to decode the slug
function decodeSlug(slug: string) {
  for (const s of services) {
    for (const l of locationsData) {
      if (`${s.slugBase}-${slugify(l.name)}` === slug) {
        return { service: s, locationData: l };
      }
    }
  }
  return { service: null, locationData: null };
}

// Contextual linking function
function injectContextualLinks(text: string, currentLocationName: string) {
  let modifiedText = text;
  
  // Map keywords to their corresponding target services
  const keywordMapping = [
    { key: "fontanero", serviceSlug: "fontanero" },
    { key: "fontanería", serviceSlug: "fontanero" },
    { key: "electricista", serviceSlug: "electricista" },
    { key: "electricidad", serviceSlug: "electricista" },
    { key: "cerrajero", serviceSlug: "cerrajero" },
    { key: "cerrajería", serviceSlug: "cerrajero" },
    { key: "persianista", serviceSlug: "persianista" },
    { key: "persianas", serviceSlug: "persianista" },
    { key: "caldera", serviceSlug: "reparacion-calderas" },
    { key: "calderas", serviceSlug: "reparacion-calderas" },
    { key: "aire acondicionado", serviceSlug: "aire-acondicionado" },
    { key: "climatización", serviceSlug: "aire-acondicionado" },
    { key: "manitas", serviceSlug: "manitas" },
    { key: "reparaciones del hogar", serviceSlug: "reparaciones-hogar" },
    { key: "reformas de cocinas", serviceSlug: "reformas-cocinas" },
    { key: "reformas de baños", serviceSlug: "reformas-banos" },
    { key: "reformas integrales", serviceSlug: "reformas-integrales" }
  ];
  
  const locationSlug = slugify(currentLocationName);
  const replacedSlugs = new Set<string>();
  
  keywordMapping.forEach(({ key, serviceSlug }) => {
    if (replacedSlugs.has(serviceSlug)) return;
    
    // Regexp focusing on word boundaries, case-insensitive
    const regex = new RegExp(`\\b(${key})\\b`, 'i');
    
    if (regex.test(modifiedText)) {
      modifiedText = modifiedText.replace(regex, (match) => {
        replacedSlugs.add(serviceSlug);
        return `<a href="/${serviceSlug}-${locationSlug}" style="color: var(--color-accent); font-weight: 700; text-decoration: underline;">${match}</a>`;
      });
    }
  });
  
  return modifiedText;
}

// Trust signals block
function TrustSignals({ isReforma, sin24h = false }: { isReforma: boolean, sin24h?: boolean }) {
  const signals = isReforma ? [
    { icon: "📐", text: "Visita y Medición Gratis" },
    { icon: "👷", text: "Coordinación de Oficios" },
    { icon: "📋", text: "Presupuesto Cerrado" },
    { icon: "📝", text: "Garantías de 3 Años" },
    { icon: "⏱️", text: "Cumplimiento de Plazos" },
    { icon: "💳", text: "Financiación a Medida" }
  ] : [
    { icon: "⚡", text: sin24h ? "Atención urgente" : "Atención urgente 24h" },
    { icon: "👷", text: "Técnicos certificados" },
    { icon: "📋", text: "Presupuesto cerrado" },
    { icon: "📝", text: "Garantía de 6 meses" },
    { icon: "⏱️", text: "Hora de llegada al llamar" },
    { icon: "💳", text: "Pago con tarjeta" }
  ];
  
  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))',
      gap: '1rem',
      margin: '2.5rem 0',
      padding: '1.5rem',
      backgroundColor: '#F8FAFC',
      borderRadius: 'var(--radius-md)',
      border: '1px solid #E2E8F0',
      boxShadow: 'var(--shadow-sm)'
    }}>
      {signals.map((sig, idx) => (
        <div key={idx} style={{ 
          display: 'flex', 
          flexDirection: 'column', 
          alignItems: 'center', 
          textAlign: 'center', 
          gap: '0.4rem' 
        }}>
          <span style={{ fontSize: '1.8rem', display: 'block' }}>{sig.icon}</span>
          <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#334155', lineHeight: 1.25 }}>
            {sig.text}
          </span>
        </div>
      ))}
    </div>
  );
}

// Inline CTA Component
function CTAInline({ serviceName, location, idx, isReforma, sin24h = false }: { serviceName: string, location: string, idx: number, isReforma: boolean, sin24h?: boolean }) {
  if (isReforma) {
    return (
      <div style={{
        margin: '2.5rem 0',
        padding: '2.5rem',
        backgroundColor: '#F8FAFC',
        borderLeft: '5px solid var(--color-accent)',
        borderRadius: 'var(--radius-lg)',
        boxShadow: 'var(--shadow-sm)'
      }}>
        <h4 style={{ color: 'var(--color-primary)', fontSize: '1.3rem', marginBottom: '0.5rem', fontWeight: 800 }}>
          📐 ¿Deseas solicitar presupuesto para tu reforma de {serviceName.toLowerCase()} en {location}?
        </h4>
        <p style={{ fontSize: '0.95rem', color: '#475569', marginBottom: '1.5rem', lineHeight: 1.6 }}>
          Ofrecemos visitas de medición y asesoramiento técnico sin ningún coste. Te entregaremos un presupuesto detallado, desglosado y cerrado por escrito.
        </p>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <a href={`tel:${PHONE_RAW}`} 
             data-track-event="call"
             data-track-service={`${slugify(serviceName)}-cta-${idx}`}
             data-track-location={slugify(location)}
             className="btn btn-accent" 
             style={{ padding: '0.8rem 1.8rem', fontSize: '1rem', fontWeight: 700 }}>
            📞 Solicitar Presupuesto: {PHONE_NUMBER}
          </a>
          <a href={`https://wa.me/34${PHONE_RAW}?text=Hola,%20necesito%20presupuesto%20para%20una%20reforma%20de%20${encodeURIComponent(serviceName.toLowerCase())}%20en%20${encodeURIComponent(location)}.`} 
             target="_blank" 
             rel="noopener noreferrer" 
             data-track-event="whatsapp"
             data-track-service={`${slugify(serviceName)}-cta-${idx}`}
             data-track-location={slugify(location)}
             className="btn" 
             style={{ backgroundColor: '#25D366', color: 'white', padding: '0.8rem 1.8rem', fontSize: '1rem', fontWeight: 700 }}>
            💬 Consultar por WhatsApp
          </a>
        </div>
      </div>
    );
  }

  return (
    <div style={{
      margin: '2.5rem 0',
      padding: '2.5rem',
      backgroundColor: '#F8FAFC',
      borderLeft: '5px solid var(--color-accent)',
      borderRadius: 'var(--radius-lg)',
      boxShadow: 'var(--shadow-sm)'
    }}>
      <h4 style={{ color: 'var(--color-primary)', fontSize: '1.3rem', marginBottom: '0.5rem', fontWeight: 800 }}>
        🔧 ¿Necesitas solucionar una avería de {serviceName.toLowerCase()} en {location}?
      </h4>
      <p style={{ fontSize: '0.95rem', color: '#475569', marginBottom: '1.5rem', lineHeight: 1.6 }}>
        No corras riesgos. En <strong>Reparaciones Manzanares</strong> {sin24h ? 'atendemos tu urgencia lo antes posible, con hora de llegada al llamar' : 'garantizamos asistencia inmediata de urgencias 24 horas'} y presupuesto cerrado sin compromiso.
      </p>
      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
        <a href={`tel:${PHONE_RAW}`} 
           data-track-event="call"
           data-track-service={`${slugify(serviceName)}-cta-${idx}`}
           data-track-location={slugify(location)}
           className="btn btn-accent" 
           style={{ padding: '0.8rem 1.8rem', fontSize: '1rem', fontWeight: 700 }}>
          📞 Llamar Técnico: {PHONE_NUMBER}
        </a>
        <a href={`https://wa.me/34${PHONE_RAW}?text=Hola,%20necesito%20informaci%C3%B3n%20sobre%20un%20servicio%20de%20reparaci%C3%B3n%20en%20${encodeURIComponent(location)}.`} 
           target="_blank" 
           rel="noopener noreferrer" 
           data-track-event="whatsapp"
           data-track-service={`${slugify(serviceName)}-cta-${idx}`}
           data-track-location={slugify(location)}
           className="btn" 
           style={{ backgroundColor: '#25D366', color: 'white', padding: '0.8rem 1.8rem', fontSize: '1rem', fontWeight: 700 }}>
          💬 WhatsApp Express
        </a>
      </div>
    </div>
  );
}

// Generic price guide table
function ServicePriceTable({ serviceName }: { serviceName: string }) {
  const priceGuide: Record<string, { service: string, price: string, time: string }[]> = {
    "fontaneria": [
      { service: "Desatasco de tuberías sencillo", price: "Desde 60€", time: "30-50 min" },
      { service: "Localización de fugas ocultas", price: "Bajo presupuesto", time: "1-2 horas" },
      { service: "Cambio de grifería o llaves", price: "Desde 50€", time: "20-40 min" },
      { service: "Reparación de cisterna WC", price: "Desde 65€", time: "30-60 min" }
    ],
    "electricidad": [
      { service: "Localización de cortocircuitos", price: "Desde 70€", time: "40-90 min" },
      { service: "Sustitución de diferencial", price: "Desde 80€", time: "30-50 min" },
      { service: "Instalación de cuadro eléctrico", price: "Desde 180€", time: "2-4 horas" },
      { service: "Boletín eléctrico oficial (CIE)", price: "Desde 150€", time: "24-48 horas" }
    ],
    "calderas": [
      { service: "Mantenimiento y revisión RITE", price: "Desde 90€", time: "1-2 horas" },
      { service: "Limpieza de quemador / inyectores", price: "Desde 75€", time: "45-75 min" },
      { service: "Reparación de bomba circuladora", price: "Desde 110€", time: "1-2 horas" },
      { service: "Instalación de caldera condensación", price: "Bajo presupuesto", time: "1 día" }
    ],
    "cerrajeria": [
      { service: "Apertura de puerta sin romper", price: "Desde 55€", time: "15-30 min" },
      { service: "Cambio de bombín anti-bumping", price: "Desde 80€", time: "20-45 min" },
      { service: "Instalación de cerrojo suplemento", price: "Desde 95€", time: "30-60 min" },
      { service: "Instalación de escudo protector", price: "Desde 120€", time: "1-2 horas" }
    ],
    "reformas-integrales": [
      { service: "Reforma completa piso (hasta 70m²)", price: "Desde 18.000€", time: "6-8 semanas" },
      { service: "Reforma completa chalet (hasta 120m²)", price: "Desde 29.000€", time: "8-12 semanas" },
      { service: "Renovación de tabiquería y pladur", price: "Desde 45€/m²", time: "Variable" },
      { service: "Aislamiento térmico de paredes (lana de roca)", price: "Desde 28€/m²", time: "Variable" }
    ],
    "reformas-cocinas": [
      { service: "Reforma de cocina estándar (mano de obra + fontanería/luz)", price: "Desde 3.500€", time: "2 semanas" },
      { service: "Mobiliario a medida con herrajes Blum", price: "Desde 2.900€", time: "1 semana" },
      { service: "Encimera de Silestone o Granito nacional", price: "Desde 1.200€", time: "3 días" },
      { service: "Enchufes y adecuación eléctrica según REBT", price: "Desde 450€", time: "2 días" }
    ],
    "cerramientos": [
      { service: "Ventana de aluminio con rotura de puente térmico", price: "Según medidas", time: "3-5 semanas fabricación" },
      { service: "Puerta balconera o de entrada de aluminio", price: "Según medidas", time: "3-5 semanas fabricación" },
      { service: "Cerramiento de terraza o porche", price: "Bajo presupuesto", time: "1-3 días de montaje" }
    ],
    "tejados": [
      { service: "Revisión de tejado y diagnóstico de goteras", price: "Gratis con presupuesto", time: "1 visita" },
      { service: "Reparación de gotera puntual / tejas rotas", price: "Desde 150€", time: "1 día" },
      { service: "Limpieza de canalones y bajantes", price: "Bajo presupuesto", time: "Medio día" },
      { service: "Cambio integral con panel sándwich imitación teja", price: "50-90€/m²", time: "1-2 semanas" }
    ],
    "reformas-banos": [
      { service: "Cambio de bañera por plato de ducha (Kit completo)", price: "Desde 890€", time: "24-48 horas" },
      { service: "Reforma de baño estándar (alicatado + sanitarios)", price: "Desde 2.600€", time: "5-7 días" },
      { service: "Impermeabilización de ducha y plato de resina", price: "Desde 550€", time: "1 día" },
      { service: "Instalación de inodoro suspendido con cisterna Geberit", price: "Desde 750€", time: "1 día" }
    ]
  };

  const list = priceGuide[serviceName.toLowerCase()] || [
    { service: "Reparación básica de avería", price: "Desde 50€", time: "30-60 min" },
    { service: "Mantenimiento preventivo general", price: "Desde 60€", time: "1-2 horas" },
    { service: "Sustitución de componentes", price: "Bajo presupuesto", time: "1-2 horas" }
  ];

  return (
    <div style={{ margin: '3rem 0' }}>
      <h3 style={{ fontSize: '1.4rem', color: 'var(--color-primary)', marginBottom: '1rem', fontWeight: 700 }}>
        📊 Tarifas Orientativas del Servicio
      </h3>
      <p style={{ fontSize: '0.95rem', color: '#64748B', marginBottom: '1.5rem', lineHeight: 1.6 }}>
        Precios aproximados del mercado para las intervenciones más usuales en la zona. Ofrecemos presupuestos cerrados.
      </p>
      <table className="price-table">
        <thead>
          <tr>
            <th>Tipo de Trabajo</th>
            <th>Precio Estimado</th>
            <th>Tiempo Medio</th>
          </tr>
        </thead>
        <tbody>
          {list.map((item, idx) => (
            <tr key={idx}>
              <td style={{ fontWeight: 600 }}>{item.service}</td>
              <td style={{ color: 'var(--color-accent)', fontWeight: 700 }}>{item.price}</td>
              <td>{item.time}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// Local architects and aparejadores recommendations block
function ArchitectsSection({ location }: { location: string }) {
  return (
    <div style={{
      marginTop: '3.5rem',
      padding: '2.5rem',
      backgroundColor: '#F8FAFC',
      border: '1px solid #E2E8F0',
      borderRadius: 'var(--radius-lg)',
      boxShadow: 'var(--shadow-sm)'
    }}>
      <h3 style={{ fontSize: '1.4rem', color: 'var(--color-primary)', marginBottom: '1.5rem', fontWeight: 800 }}>
        📐 Dirección Técnica y Proyectos de Arquitectura en {location}
      </h3>
      <p style={{ fontSize: '1rem', color: '#475569', lineHeight: 1.7, marginBottom: '1.5rem' }}>
        Para proyectos de reforma integral que afecten a elementos estructurales (muros de carga, vigas), cambios de fachadas, cubiertas o que requieran **Proyecto de Edificación y visado técnico** en el Ayuntamiento de {location}, colaboramos de forma estrecha con los principales estudios de arquitectura e interiorismo locales.
      </p>
      <p style={{ fontSize: '0.95rem', color: '#64748B', lineHeight: 1.7, margin: 0, fontStyle: 'italic', borderLeft: '3px solid var(--color-accent)', paddingLeft: '1rem' }}>
        ¿Eres arquitecto, arquitecto técnico (aparejador) o diseñador de interiores y realizas obras en {location}? Ponte en contacto con nosotros. Colaboramos en la ejecución material de obras de albañilería, fontanería y electricidad, asegurando enlaces de recomendación mutua y condiciones preferenciales.
      </p>
    </div>
  );
}

export default async function ServiceLocationPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const { service, locationData } = decodeSlug(resolvedParams.slug);
  if (!service || !locationData) notFound();

  const location = locationData.name;
  const baseUrl = 'https://www.reparacionesmanzanares.es';
  const slug = resolvedParams.slug;
  const isTejados = service.id === 'tejados';
  const isReforma = service.id.startsWith('reformas') || isTejados;
  const pageExtra = pageExtras[slug];
  const isProyecto = PROJECT_SERVICES.includes(service.id);

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Inicio",
        "item": baseUrl
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": service.name,
        "item": isReforma && !isTejados ? `${baseUrl}/reformas-integrales-manzanares-el-real` : `${baseUrl}/${service.slugBase}-manzanares-el-real`
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": location,
        "item": `${baseUrl}/${slug}`
      }
    ]
  };

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": `${service.title} en ${location}`,
    "description": service.description,
    "provider": {
      "@type": "LocalBusiness",
      "name": "Reparaciones Manzanares",
      "telephone": `+34${PHONE_RAW}`,
      "priceRange": "$$",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": location,
        "addressRegion": "Madrid",
        "addressCountry": "ES"
      }
    },
    "areaServed": {
      "@type": "City",
      "name": location
    },
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": service.name,
      "itemListElement": service.tasks.map(task => ({
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": task
        }
      }))
    }
  };

  // Enriched localized FAQs (15 original FAQs + 4 hyper-local FAQs = 19 FAQs total)
  const localFAQs = isReforma ? [
    {
      q: `¿Realizáis presupuestos de ${service.name.toLowerCase()} en ${location} sin compromiso?`,
      a: `Sí, realizamos visitas técnicas de medición y presupuesto completamente gratuitas en todo ${location}. Nuestros técnicos locales te asesorarán y te entregarán un presupuesto cerrado por escrito con el desglose de materiales y mano de obra.`
    },
    {
      q: `¿Cuánto tardáis en iniciar una obra de ${service.name.toLowerCase()} en ${location}?`,
      a: `Una vez aceptado el presupuesto y definida la fecha en el contrato de obra, solemos iniciar los trabajos en un plazo de 7 a 15 días, coordinando la solicitud de contenedores de escombro y los permisos municipales necesarios en {location}.`
    },
    {
      q: `¿Os encargáis de la tramitación de las licencias de obra en ${location}?`,
      a: `Sí. Para tu tranquilidad, gestionamos toda la documentación técnica para la presentación de la Declaración Responsable de obra menor o proyecto de obra en el Ayuntamiento de ${location}, asegurando cumplir la ordenanza urbanística local.`
    },
    {
      q: `¿Qué garantía tienen los trabajos de reformas de ${service.name.toLowerCase()} en ${location}?`,
      a: `Todas nuestras reformas en ${location} están totalmente garantizadas. Ofrecemos 3 años de garantía en todas las instalaciones y elementos mecánicos (según ley), y 1 año para acabados y remates de pintura o carpintería.`
    }
  ] : isProyecto ? [
    {
      q: `¿Hacéis visita y presupuesto de ${service.name.toLowerCase()} en ${location} sin compromiso?`,
      a: `Sí. Vamos a verlo a tu casa en ${location}, te explicamos las opciones y te damos un presupuesto cerrado por escrito antes de empezar, sin compromiso.`
    },
    {
      q: `¿Trabajáis en todas las urbanizaciones y barrios de ${location}?`,
      a: `Sí. Trabajamos en todo el casco urbano de ${location} y en las urbanizaciones como ${locationData.neighborhoods}.`
    }
  ] : [
    SIN_24H.includes(service.id) ? {
      q: `¿Atendéis urgencias de ${service.name.toLowerCase()} en ${location}?`,
      a: `Sí. Atendemos urgencias de ${service.name.toLowerCase()} en ${location} y alrededores lo antes posible, también en fin de semana. Al llamar te decimos a qué hora podemos ir.`
    } : {
      q: `¿Atendéis urgencias de ${service.name.toLowerCase()} en ${location} las 24 horas?`,
      a: `Sí, por supuesto. Nuestro equipo de técnicos de ${service.name.toLowerCase()} atiende de forma urgente las 24 horas del día en ${location} y todas sus zonas de influencia, incluyendo festivos y fines de semana.`
    },
    {
      q: `¿Cuánto tardáis en llegar para solucionar una avería en ${location}?`,
      a: `Depende de la hora y de dónde esté en ese momento el técnico más cercano. Al llamar te damos una hora de llegada real y, si surge cualquier retraso, te avisamos. Nos movemos a diario ${locationData.localReferences}.`
    },
    {
      q: `¿Os desplazáis a todas las urbanizaciones y barrios de ${location}?`,
      a: `Sí. Prestamos asistencia técnica directa en todo el casco urbano de ${location} y en las urbanizaciones perimetrales como ${locationData.neighborhoods}.`
    },
    {
      q: `¿Cuánto cobráis por el desplazamiento de un ${service.title.toLowerCase()} en ${location}?`,
      a: `En Reparaciones Manzanares el desplazamiento del profesional es 100% gratuito siempre y cuando se acepte el presupuesto cerrado de la reparación.`
    }
  ];

  const allFAQs = [...(pageExtra?.faqs ?? []), ...service.faqs, ...localFAQs];

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": allFAQs.map(faq => ({
      "@type": "Question",
      "name": faq.q.replace(/{location}/g, location),
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.a.replace(/{location}/g, location)
      }
    }))
  };

  // Prepare and inject contextual links in description text
  const paragraphs = service.longDescription.map((p) => {
    const rawParagraph = p.replace(/{location}/g, location)
                          .replace(/la Sierra de Madrid/g, location)
                          .replace(/la zona norte de Madrid/g, `${location} y alrededores`);
    return injectContextualLinks(rawParagraph, location);
  });

  // Split description paragraphs
  const firstBatch = paragraphs.slice(0, 2);
  const secondBatch = paragraphs.slice(2, 5);
  const thirdBatch = paragraphs.slice(5);

  // Filter actual real reviews matching location or service
  const realReviews: Review[] = [
    {
      name: "Sergio Alderpass",
      city: "Miraflores de la Sierra",
      service: "Electricidad",
      date: "12 de Junio, 2026",
      rating: 5,
      text: "Les llamé porque se me fue la luz en casa en Miraflores y no conseguía encontrar el problema. Vinieron bastante rápido, dieron con la avería enseguida y lo dejaron todo funcionando. Recomendables 100%!"
    },
    {
      name: "Velofer merca",
      city: "Manzanares el Real",
      service: "Fontanería",
      date: "14 de Junio, 2026",
      rating: 5,
      text: "Tuve una fuga de agua en casa y, como vivo en Manzanares el Real, buscaba a alguien que pudiera venir rápido. Contacté con ellos por WhatsApp, respondieron enseguida y solucionaron el problema sin complicaciones. Muy contento con el servicio y con el trato recibido"
    }
  ];

  const applicableReviews = realReviews.filter(rev => 
    rev.city.toLowerCase() === location.toLowerCase() || 
    rev.service.toLowerCase() === service.name.toLowerCase()
  );

  const otherLocations = locationsData.filter(loc => loc.name !== location);
  const otherServices = services.filter(srv => srv.id !== service.id);

  // Future review schema markup (empty in this stage as we are preparing reviews setup without fictive data)
  const reviewJsonLd = applicableReviews.length > 0 ? {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": `${service.title} en ${location}`,
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "5",
      "reviewCount": applicableReviews.length.toString()
    },
    "review": applicableReviews.map(rev => ({
      "@type": "Review",
      "author": {
        "@type": "Person",
        "name": rev.name
      },
      "datePublished": "2026-06-12",
      "reviewBody": rev.text,
      "reviewRating": {
        "@type": "Rating",
        "ratingValue": rev.rating.toString(),
        "bestRating": "5"
      }
    }))
  } : null;

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      {reviewJsonLd && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(reviewJsonLd) }} />
      )}

      {/* BREADCRUMBS */}
      <nav style={{ backgroundColor: '#F1F5F9', borderBottom: '1px solid #E2E8F0', padding: '0.75rem 0' }}>
        <div className="container" style={{ fontSize: '0.85rem', color: '#64748B' }}>
          <a href="/" style={{ color: 'var(--color-primary)', textDecoration: 'none' }}>Inicio</a>
          <span style={{ margin: '0 0.5rem' }}>/</span>
          <span style={{ color: '#94A3B8' }}>{service.name}</span>
          <span style={{ margin: '0 0.5rem' }}>/</span>
          <span style={{ fontWeight: 600, color: 'var(--color-primary)' }}>{location}</span>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section style={{ backgroundColor: 'var(--color-primary)', color: 'white', padding: '5rem 0' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h1 style={{ color: 'white', fontSize: '3rem', marginBottom: '1rem', lineHeight: 1.15 }}>
             {service.emoji} {pageExtra?.h1 ?? service.title} en <span style={{ color: 'var(--color-accent)' }}>{location}</span>
          </h1>
          <p style={{ fontSize: '1.2rem', color: '#CBD5E1', maxWidth: '850px', margin: '0 auto', lineHeight: 1.6 }}>
            {isTejados
              ? `Reparación de goteras, sustitución de tejas y cambio integral de tejado con panel sándwich imitación teja en ${location}. Subimos a revisar tu cubierta y te damos presupuesto cerrado sin compromiso.`
              : isReforma 
              ? `Estudio de reformas, diseño de interiores y obras a medida en ${location}. Te ofrecemos asesoramiento técnico profesional, proyectos de medición gratuitos y presupuesto cerrado por contrato.`
              : isProyecto
              ? `Te visitamos en ${location}, valoramos el trabajo y te damos un presupuesto cerrado por escrito, sin compromiso. Un único interlocutor de principio a fin.`
              : `${SIN_24H.includes(service.id) ? 'Servicio técnico urgente.' : 'Servicio técnico urgente las 24h.'} Solucionamos averías en ${location} (con desplazamientos rápidos por ${locationData.localReferences}) con operarios autorizados. Al llamar te damos una hora de llegada real.`
            }
          </p>
          <div style={{ marginTop: '2.5rem', display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
             <a href={`tel:${PHONE_RAW}`} 
                data-track-event="call"
                data-track-service={service.id}
                data-track-location={location}
                className="btn btn-accent animate-pulse" style={{ fontSize: '1.1rem', padding: '1rem 2rem' }}>
               {isReforma ? `📞 Solicitar Presupuesto` : `📞 Llamar Técnico: ${PHONE_NUMBER}`}
             </a>
             <a href={isReforma
                ? `https://wa.me/34${PHONE_RAW}?text=Hola,%20necesito%20presupuesto%20para%20una%20reforma%20de%20${encodeURIComponent(service.name.toLowerCase())}%20en%20${encodeURIComponent(location)}.`
                : `https://wa.me/34${PHONE_RAW}?text=Hola,%20necesito%20asistencia%20de%20${encodeURIComponent(service.name.toLowerCase())}%20en%20${encodeURIComponent(location)}.`
             } 
                target="_blank"
                rel="noopener noreferrer"
                data-track-event="whatsapp"
                data-track-service={service.id}
                data-track-location={location}
                className="btn animate-pulse-wa" style={{ backgroundColor: '#25D366', color: 'white', fontSize: '1.1rem', padding: '1rem 2rem' }}>
               {isReforma ? `💬 Consultar por WhatsApp` : `💬 WhatsApp Express`}
             </a>
          </div>
        </div>
      </section>

      {/* PILLAR PAGE CONTENT */}
      <section style={{ padding: '5rem 0', backgroundColor: 'white' }}>
         <div className="container" style={{ maxWidth: '1100px' }}>
           <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4rem', alignItems: 'start' }}>
              
              {/* Text content area */}
              <div style={{ flex: '1 1 600px', fontSize: '1.1rem', color: 'var(--color-text)', lineHeight: 1.8 }}>
                <h2 style={{ fontSize: '2.2rem', marginBottom: '1.5rem', color: 'var(--color-primary)' }}>
                  {isReforma 
                    ? `Proyectos y reformas de ${service.name.toLowerCase()} en ${location}`
                    : `Operarios autorizados de ${service.name.toLowerCase()} en ${location}`
                  }
                </h2>
                
                <p style={{ marginBottom: '1.5rem' }}>
                  Como profesionales certificados en el sector de {service.name.toLowerCase()} en <strong>{location}</strong>, cubrimos cada calle, barrio y zona residencial de la localidad, incluyendo {locationData.neighborhoods}.
                </p>

                <p style={{ marginBottom: '2rem', fontStyle: 'italic', paddingLeft: '1rem', borderLeft: '3px solid var(--color-accent)', color: 'var(--color-text-muted)' }}>
                  {locationData.uniqueContent}
                </p>

                {pageExtra && (
                  <div style={{ marginBottom: '2rem' }}>
                    <h3 style={{ fontSize: '1.6rem', marginBottom: '1rem', color: 'var(--color-primary)' }}>{pageExtra.heading}</h3>
                    {pageExtra.paragraphs.map((p, i) => (
                      <p key={`extra-${i}`} style={{ marginBottom: '1.25rem' }}>{p}</p>
                    ))}
                  </div>
                )}

                {/* TRUST SIGNALS BLOCK */}
                <TrustSignals isReforma={isReforma} sin24h={SIN_24H.includes(service.id)} />

                {/* Render First Batch of Description paragraphs */}
                {firstBatch.map((p, i) => (
                  <p key={`fb-${i}`} style={{ marginBottom: '1.5rem' }} dangerouslySetInnerHTML={{ __html: p }}></p>
                ))}

                {/* REAL WORK PHOTOS (services with gallery) */}
                {service.gallery && service.gallery.length > 0 && (
                  <div style={{ margin: '3rem 0' }}>
                    <h3 style={{ fontSize: '1.4rem', color: 'var(--color-primary)', marginBottom: '1rem', fontWeight: 700 }}>
                      📸 Trabajos reales de {service.name.toLowerCase()} de nuestro equipo
                    </h3>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: '0.75rem' }}>
                      {service.gallery.map((img) => (
                        <img
                          key={img.src}
                          src={img.src}
                          alt={img.alt}
                          title={img.alt}
                          loading="lazy"
                          style={{ width: '100%', height: '180px', objectFit: 'cover', borderRadius: 'var(--radius-md)', display: 'block' }}
                        />
                      ))}
                    </div>
                  </div>
                )}

                {/* CALCULATORS - Rendered dynamically */}
                {service.id === 'calderas' && (
                  <div style={{ margin: '3rem 0' }}>
                    <CalculadoraCaldera />
                  </div>
                )}
                {service.id === 'climatizacion' && (
                  <div style={{ margin: '3rem 0' }}>
                    <CalculadoraAire />
                  </div>
                )}

                {/* CTA 1 */}
                <CTAInline serviceName={service.name} location={location} idx={1} isReforma={isReforma} sin24h={SIN_24H.includes(service.id)} />

                {/* Render Second Batch of Description paragraphs */}
                {secondBatch.map((p, i) => (
                  <p key={`sb-${i}`} style={{ marginBottom: '1.5rem' }} dangerouslySetInnerHTML={{ __html: p }}></p>
                ))}

                {/* PRICE GUIDES TABLE */}
                <ServicePriceTable serviceName={service.id} />

                {/* CTA 2 */}
                <CTAInline serviceName={service.name} location={location} idx={2} isReforma={isReforma} sin24h={SIN_24H.includes(service.id)} />

                {/* Render Third Batch of Description paragraphs */}
                {thirdBatch.map((p, i) => (
                  <p key={`tb-${i}`} style={{ marginBottom: '1.5rem' }} dangerouslySetInnerHTML={{ __html: p }}></p>
                ))}

                {/* LOCAL ARCHITECTS COLLABORATION SECTION */}
                {isReforma && <ArchitectsSection location={location} />}
                
                {!isReforma && (
                  <div style={{ marginTop: '2.5rem', padding: '2rem', backgroundColor: '#F8FAFC', borderRadius: 'var(--radius-lg)', borderLeft: '4px solid var(--color-accent)' }}>
                    <h4 style={{ marginBottom: '1rem', color: 'var(--color-primary)', fontWeight: 700 }}>⚠️ Recomendación de Seguridad en {location}</h4>
                    <p style={{ fontSize: '0.95rem', color: '#475569', margin: 0 }}>
                      Ante sospechas de fugas de gas, escapes de agua severos o calentamiento del cuadro eléctrico, corte inmediatamente el suministro general en la llave de paso o en el interruptor de control de potencia y ventile. Esto prevendrá riesgos antes de la llegada de nuestro técnico autorizado.
                    </p>
                  </div>
                )}
              </div>

              {/* Sidebar card */}
              <div style={{ flex: '1 1 300px', backgroundColor: '#F8FAFC', padding: '2.5rem', borderRadius: 'var(--radius-lg)', border: '1px solid #E2E8F0', position: 'sticky', top: '90px' }}>
                <h3 style={{ fontSize: '1.4rem', marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--color-primary)' }}>
                  <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="var(--color-accent)" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  {isReforma ? 'Servicios de Obra' : 'Trabajos Habituales'}
                </h3>
                <ul style={{ listStyle: 'none', padding: 0, marginBottom: '2rem' }}>
                  {service.tasks.map((task, i) => (
                    <li key={i} style={{ marginBottom: '1.2rem', display: 'flex', alignItems: 'flex-start', gap: '0.75rem', fontSize: '1rem', color: '#334155', lineHeight: 1.4 }}>
                      <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="#10B981" strokeWidth={2.5} style={{ flexShrink: 0, marginTop: '2px' }}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                      <span>{task} en {location}</span>
                    </li>
                  ))}
                </ul>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <a href={`tel:${PHONE_RAW}`} 
                     data-track-event="call"
                     data-track-service={service.id}
                     data-track-location={location}
                     className="btn btn-accent" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem', padding: '1rem', fontSize: '1.1rem', fontWeight: 700 }}>
                    {isReforma ? '📞 Pedir Presupuesto' : '📞 Llamar Técnico ahora'}
                  </a>
                  <a href={isReforma
                     ? `https://wa.me/34${PHONE_RAW}?text=Hola,%20necesito%20presupuesto%20para%20una%20reforma%20de%20${encodeURIComponent(service.name.toLowerCase())}%20en%20${encodeURIComponent(location)}.`
                     : `https://wa.me/34${PHONE_RAW}?text=Hola,%20necesito%20informaci%C3%B3n%20sobre%20un%20servicio%20de%20reparaci%C3%B3n%20en%20${encodeURIComponent(location)}.`
                  }
                     target="_blank"
                     rel="noopener noreferrer"
                     data-track-event="whatsapp"
                     data-track-service={service.id}
                     data-track-location={location}
                     className="btn" style={{ backgroundColor: '#25D366', color: 'white', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem', padding: '1rem', fontSize: '1.1rem', fontWeight: 700 }}>
                    💬 Enviar WhatsApp
                  </a>
                </div>
              </div>

           </div>
         </div>
      </section>

      {/* REVIEWS TESTIMONIALS SECTION */}
      <Testimonios reviews={applicableReviews} />

      {/* SERVICE SPECIFIC LOCALIZED FAQS */}
      <section style={{ padding: '5rem 0', backgroundColor: '#F8FAFC', borderTop: '1px solid #E2E8F0', borderBottom: '1px solid #E2E8F0' }}>
        <div className="container" style={{ maxWidth: '900px' }}>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem', textAlign: 'center', color: 'var(--color-primary)' }}>
            Preguntas Frecuentes sobre {service.name} en {location}
          </h2>
          <p style={{ color: '#64748B', fontSize: '1.1rem', textAlign: 'center', marginBottom: '3.5rem' }}>
            Respuestas de nuestro equipo técnico sobre averías habituales, precios y cobertura.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {allFAQs.map((faq, i) => {
              const localizedQ = faq.q.replace(/{location}/g, location);
              const localizedA = faq.a.replace(/{location}/g, location);
              
              return (
                <details key={i} style={{ backgroundColor: 'white', border: '1px solid #E2E8F0', borderRadius: 'var(--radius-lg)', padding: '1.5rem', cursor: 'pointer', boxShadow: 'var(--shadow-sm)' }}>
                  <summary style={{ fontSize: '1.15rem', fontWeight: 600, color: '#334155', listStyle: 'none', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    {localizedQ}
                    <span style={{ color: 'var(--color-accent)', fontSize: '1.5rem', fontWeight: 400 }}>+</span>
                  </summary>
                  <p style={{ marginTop: '1rem', color: '#475569', lineHeight: 1.7, fontSize: '1.05rem' }}>
                    {localizedA}
                  </p>
                </details>
              );
            })}
          </div>
        </div>
      </section>

      {/* MESH INTERNAL LINKING: SERVICES IN SAME LOCATION */}
      <section style={{ padding: '5rem 0', backgroundColor: '#F8FAFC', borderBottom: '1px solid #E2E8F0' }}>
        <div className="container" style={{ maxWidth: '950px', margin: '0 auto', textAlign: 'center' }}>
          <h3 style={{ fontSize: '1.3rem', color: 'var(--color-primary)', marginBottom: '1.5rem', fontWeight: 800 }}>
            🛠️ Otros servicios técnicos en {location}:
          </h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0.75rem' }}>
            {otherServices.map((srv) => {
              const srvSlug = `${srv.slugBase}-${slugify(location)}`;
              return (
                <Link 
                  key={srv.id} 
                  href={`/${srvSlug}`}
                  style={{
                    backgroundColor: 'white',
                    border: '1px solid #E2E8F0',
                    borderRadius: '8px',
                    padding: '0.6rem 1.2rem',
                    fontSize: '0.9rem',
                    color: 'var(--color-primary)',
                    fontWeight: 600,
                    textDecoration: 'none',
                    transition: 'all 0.2s ease',
                    boxShadow: 'var(--shadow-sm)'
                  }}
                  className="nearby-link"
                >
                  {srv.emoji} {srv.title} en {location}
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* MESH INTERNAL LINKING: SAME SERVICE IN OTHER LOCATIONS */}
      <section style={{ padding: '5rem 0', backgroundColor: '#FFFFFF' }}>
        <div className="container" style={{ maxWidth: '950px', margin: '0 auto', textAlign: 'center' }}>
          <h3 style={{ fontSize: '1.3rem', color: 'var(--color-primary)', marginBottom: '1.5rem', fontWeight: 800 }}>
            📍 Otras localidades con servicio de {service.name.toLowerCase()}:
          </h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0.75rem' }}>
            {otherLocations.map((loc) => {
              const nearbySlug = `${service.slugBase}-${slugify(loc.name)}`;
              return (
                <Link 
                  key={loc.name} 
                  href={`/${nearbySlug}`}
                  style={{
                    backgroundColor: '#F8FAFC',
                    border: '1px solid #E2E8F0',
                    borderRadius: '30px',
                    padding: '0.5rem 1rem',
                    fontSize: '0.85rem',
                    color: 'var(--color-primary)',
                    fontWeight: 500,
                    textDecoration: 'none',
                    transition: 'all 0.2s ease',
                    boxShadow: 'var(--shadow-sm)'
                  }}
                  className="nearby-link"
                >
                  {service.title} en {loc.name}
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* POWERFUL FINAL CTA SECTION */}
      <section style={{ padding: '6rem 0', backgroundColor: 'var(--color-primary)', color: 'white', textAlign: 'center' }}>
        <div className="container" style={{ maxWidth: '800px' }}>
          <span style={{ color: 'var(--color-accent)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', fontSize: '0.9rem', display: 'block', marginBottom: '0.75rem' }}>
            {isReforma ? 'Presupuesto de Obra Cerrado y por Escrito' : 'Servicio Técnico Profesional Garantizado'}
          </span>
          <h2 style={{ fontSize: '3rem', marginBottom: '1.5rem', color: 'white' }}>
            {isReforma 
              ? `¿Planeas reformar tu cocina, baño o vivienda en ${location}?`
              : `¿Tienes una urgencia técnica en tu hogar de ${location}?`
            }
          </h2>
          <p style={{ fontSize: '1.25rem', color: '#CBD5E1', marginBottom: '3rem', lineHeight: 1.6 }}>
            {isReforma
              ? `Coordinamos todos los oficios de principio a fin, redactamos la memoria para la licencia del ayuntamiento y te ofrecemos 3 años de garantía en todas las instalaciones.`
              : `No dejes que el problema empeore y cause daños mayores. Llámanos o contáctanos por WhatsApp. Desplazamos un técnico local homologado a tu domicilio en ${location} de forma inmediata.`
            }
          </p>
          <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href={`tel:${PHONE_RAW}`} 
               data-track-event="call"
               data-track-service={`${slugify(service.name)}-final`}
               data-track-location={slugify(location)}
               className="btn btn-accent animate-pulse" 
               style={{ fontSize: '1.2rem', padding: '1.2rem 2.5rem' }}>
              {isReforma ? `📞 Solicitar Visita Gratis` : `📞 Llamar ahora: ${PHONE_NUMBER}`}
            </a>
            <a href={isReforma
               ? `https://wa.me/34${PHONE_RAW}?text=Hola,%20necesito%20visita%20para%20presupuesto%20de%20reforma%20en%20${encodeURIComponent(location)}.`
               : `https://wa.me/34${PHONE_RAW}?text=Hola,%20necesito%20asistencia%20urgente%20de%20${encodeURIComponent(service.name.toLowerCase())}%20en%20${encodeURIComponent(location)}.`
            } 
               target="_blank" 
               rel="noopener noreferrer" 
               data-track-event="whatsapp"
               data-track-service={`${slugify(service.name)}-final`}
               data-track-location={slugify(location)}
               className="btn" 
               style={{ backgroundColor: '#25D366', color: 'white', fontSize: '1.2rem', padding: '1.2rem 2.5rem' }}>
              {isReforma ? `💬 Consultar por WhatsApp` : `💬 Contactar por WhatsApp`}
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
