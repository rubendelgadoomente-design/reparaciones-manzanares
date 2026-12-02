export interface PortfolioItem {
  id: string;
  img: string;
  title: string;
  place: string;
  desc: string;
  alt: string;
  titleAttr: string;
  width: number;
  height: number;
}

export const portfolioItems: PortfolioItem[] = [
  {
    id: "tejado-teja-arabe-chalet",
    img: "/trabajos/tejados/tejado-chalet-terminado.webp",
    title: "Reparación de Tejado de Teja Árabe",
    place: "Sierra de Madrid",
    desc: "Retirada de la teja dañada, nueva base y recolocación de teja árabe en chalet con arcos.",
    alt: "Chalet con el tejado de teja árabe reparado y terminado en la Sierra de Madrid",
    titleAttr: "Reparación de tejado de teja árabe en chalet",
    width: 901,
    height: 1200
  },
  {
    id: "bano-mampara-espejo-led",
    img: "/trabajos/banos/reforma-bano-mampara-espejo-led.webp",
    title: "Reforma de Baño Completa",
    place: "Sierra de Madrid",
    desc: "Alicatado nuevo, ducha de obra con mampara de cristal, espejo con luz LED y radiador toallero.",
    alt: "Baño reformado con mampara de cristal y espejo con luz LED en la Sierra de Madrid",
    titleAttr: "Reforma de baño con ducha y mampara",
    width: 901,
    height: 1200
  },
  {
    id: "reforma-salon-suelo-madera",
    img: "/trabajos/reformas/reforma-salon-suelo-madera.webp",
    title: "Reforma de Salón con Suelo Nuevo",
    place: "Sierra de Madrid",
    desc: "Suelo de madera nuevo, paredes alisadas y pintadas e iluminación renovada.",
    alt: "Salón reformado con suelo de madera y paredes pintadas en la Sierra de Madrid",
    titleAttr: "Reforma de salón con suelo de madera",
    width: 900,
    height: 1200
  },
  {
    id: "piscina-manzanares",
    img: "/trabajos/reforma-piscina-manzanares-el-real.jpg",
    title: "Rehabilitación Integral de Piscina",
    place: "Manzanares el Real",
    desc: "Impermeabilización, sustitución de tuberías del vaso y solado exterior en chalet perimetral.",
    alt: "Reforma integral de piscina y pavimentación exterior en Manzanares el Real",
    titleAttr: "Obra de piscina y solado exterior en Manzanares el Real",
    width: 800,
    height: 600
  },
  {
    id: "cocina-soto",
    img: "/trabajos/reforma-cocina-moderna-blanca.jpg",
    title: "Instalación de Fontanería de Cocina",
    place: "Soto del Real",
    desc: "Montaje de tomas multicapa, desagües de fregadero y lavavajillas en cocina moderna.",
    alt: "Instalación de fontanería de cocina moderna en Soto del Real",
    titleAttr: "Montaje de fontanería y tomas en cocina de Soto del Real",
    width: 800,
    height: 600
  },
  {
    id: "porche-colmenar",
    img: "/trabajos/cerramiento-porche-madera-exterior.jpg",
    title: "Instalación Estructural en Porche",
    place: "Colmenar Viejo",
    desc: "Estructura de madera tratada y fijación de aislamiento térmico exterior en jardín.",
    alt: "Cerramiento estructural de porche de madera exterior en Colmenar Viejo",
    titleAttr: "Estructura de madera para porche exterior en Colmenar Viejo",
    width: 800,
    height: 600
  },
  {
    id: "muro-miraflores",
    img: "/trabajos/construccion-muro-piedra-rustica.jpg",
    title: "Construcción de Muro de Cierre",
    place: "Miraflores de la Sierra",
    desc: "Muro tradicional de piedra de granito local para cierre perimetral de parcela.",
    alt: "Construcción de muro rústico de piedra de granito en Miraflores de la Sierra",
    titleAttr: "Mano de obra en muro de piedra tradicional en Miraflores",
    width: 800,
    height: 600
  },
  {
    id: "solado-moralzarzal",
    img: "/trabajos/solado-porcelanico-jardin-piscina.jpg",
    title: "Pavimentación Exterior Porcelánica",
    place: "Moralzarzal",
    desc: "Solado antideslizante alrededor de piscina con sumideros integrados en chalet.",
    alt: "Solado porcelánico antideslizante exterior para piscina en Moralzarzal",
    titleAttr: "Pavimentación y solado exterior en moralzarzal",
    width: 800,
    height: 600
  },
  {
    id: "techo-guadarrama",
    img: "/trabajos/cerramiento-porche-madera-interior.jpg",
    title: "Aislamiento de Techo en Porche",
    place: "Guadarrama",
    desc: "Montaje de friso de madera de pino y canalizaciones eléctricas ocultas en porche.",
    alt: "Aislamiento de techo interior de porche en madera en Guadarrama",
    titleAttr: "Acabado de friso de madera interior en Guadarrama",
    width: 800,
    height: 600
  },
  {
    id: "muro-alpedrete",
    img: "/trabajos/construccion-muro-bloques-jardin.jpg",
    title: "Muro de Contención de Tierras",
    place: "Alpedrete",
    desc: "Construcción con bloques de hormigón y drenaje perimetral para jardín en pendiente.",
    alt: "Muro de contención de bloques de hormigón para jardín en Alpedrete",
    titleAttr: "Construcción de muro divisor de bloques en Alpedrete",
    width: 800,
    height: 600
  },
  {
    id: "patio-elboalo",
    img: "/trabajos/reforma-piscina-solado-exterior.jpg",
    title: "Borde de Piscina y Césped",
    place: "El Boalo",
    desc: "Reforma perimetral de piedra de coronación y césped artificial de alta gama.",
    alt: "Instalación de césped artificial y borde de piscina en El Boalo",
    titleAttr: "Reforma de jardín y coronación de piscina en El Boalo",
    width: 800,
    height: 600
  },
  {
    id: "bano-suite-lujo",
    img: "/Reforma baño/WhatsApp Image 2026-08-12 at 16.48.36.jpeg",
    title: "Reforma de Baño Suite Premium",
    place: "Collado Villalba",
    desc: "Alicatado porcelánico imitación mármol Calacatta, grifería dorada empotrada, mueble suspendido doble lavabo y espejo LED circular.",
    alt: "Reforma de baño suite premium con mármol Calacatta y grifería dorada en Collado Villalba",
    titleAttr: "Diseño y reforma de baño suite de lujo en Collado Villalba",
    width: 800,
    height: 1067
  },
  {
    id: "loft-integral-colmenar",
    img: "/Reforma loft/4121cd8b-b4fb-444f-b33e-8d576bbb7d7c.jpg",
    title: "Reforma Integral de Loft de 2 Plantas",
    place: "Colmenar Viejo",
    desc: "Rehabilitación de espacio diáfano con estructura metálica de escalera, falsos techos fonoabsorbentes y nueva red eléctrica y de fontanería.",
    alt: "Reforma integral de loft de dos plantas con estructura metálica en Colmenar Viejo",
    titleAttr: "Obra de reforma integral de loft en Colmenar Viejo",
    width: 800,
    height: 1067
  },
  {
    id: "bano-crema-loft",
    img: "/Reforma loft/20125d07-f8cb-4576-aca6-9c71f003da3e.jpg",
    title: "Reforma de Baño con Plato a Ras de Suelo",
    place: "Manzanares el Real",
    desc: "Plato de ducha extraplano de resina, Mampara de cristal fijo de seguridad, mueble suspendido de madera y radiador toallero negro.",
    alt: "Reforma de baño con ducha a ras de suelo y toallero negro en Manzanares el Real",
    titleAttr: "Reforma de baño moderno con plato a ras de suelo en Manzanares el Real",
    width: 800,
    height: 1067
  }
];

