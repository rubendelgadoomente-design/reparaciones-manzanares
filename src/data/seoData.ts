export interface LocationData {
  name: string;
  timeToArrive: string;
  localReferences: string;
  neighborhoods: string;
  uniqueContent: string;
  nearbyLocations: string[];
}

export const locationsData: LocationData[] = [
  {
    "name": "Manzanares el Real",
    "timeToArrive": "15 minutos",
    "localReferences": "cerca del Castillo de los Mendoza y los accesos a La Pedriza",
    "neighborhoods": "casco antiguo, urbanización Peña El Gato, El Mirador, Los Tomillares, El Caloco, La Pedriza, y la zona de la Ermita de Nuestra Señora de la Peña Sacra",
    "uniqueContent": "Como empresa local con sede y raíces en Manzanares el Real, conocemos en profundidad cada calle y urbanización de este histórico municipio a los pies de La Pedriza. Damos servicio en el núcleo urbano cerca del Castillo de los Mendoza, así como en las zonas residenciales más alejadas como El Mirador, Peña El Gato, El Caloco o Los Tomillares. Las viviendas de esta zona, que combinan chalets unifamiliares con jardines y edificaciones tradicionales de piedra, suelen requerir servicios especializados de desatascos por raíces, mantenimiento de acometidas generales de agua, y boletines eléctricos para ampliaciones de potencia. Nuestro compromiso es ofrecer a los vecinos de Manzanares un servicio inmediato, sin intermediarios, a precios competitivos y con la máxima garantía profesional.",
    "nearbyLocations": [
      "Soto del Real",
      "El Boalo",
      "Cerceda",
      "Colmenar Viejo"
    ]
  },
  {
    "name": "Colmenar Viejo",
    "timeToArrive": "20 minutos",
    "localReferences": "junto a la Basílica y el Parque de los Héroes",
    "neighborhoods": "La Estación, El Mirador, Los Arcos, Adelfillas, San Andrés, Portachuelo, Santa Teresa, El Cerrillo, y el casco histórico",
    "uniqueContent": "Colmenar Viejo es uno de los mayores núcleos de población a los que damos cobertura desde la M-607. Nos desplazamos con rapidez a las nuevas zonas residenciales de Adelfillas y El Mirador, además de las calles estrechas y tradicionales del centro histórico, la Basílica de la Asunción de Nuestra Señora o el Parque de los Héroes. Los problemas más habituales aquí incluyen la baja presión de agua en las plantas superiores de pisos, fallos de calefacción en viviendas que usan gas natural, e incidencias de cortocircuitos en instalaciones del barrio de La Estación o Los Arcos. Contamos con un equipo técnico especializado en desatascos de bajantes comunitarias y reparación de calderas multimarca listo para intervenir los 365 días del año.",
    "nearbyLocations": [
      "Manzanares el Real",
      "Soto del Real",
      "Moralzarzal",
      "Collado Villalba"
    ]
  },
  {
    "name": "Collado Villalba",
    "timeToArrive": "15 minutos",
    "localReferences": "por el eje de la A-6 y el polígono P-29",
    "neighborhoods": "Los Belgas, Parque de la Coruña, Villalba Pueblo, El Gorronal, Cantos Altos, Las Suertes, Fontenebro, Altavista, y el área del Polígono P-29",
    "uniqueContent": "Collado Villalba, considerada la capital comercial y neurálgica de la sierra, requiere un servicio de urgencias ágil debido a su alta densidad de comercios y comunidades de vecinos. Atendemos a clientes residenciales y comerciales en el Polígono P-29, El Gorronal, Los Belgas y Parque de la Coruña. Las viviendas en Villalba Pueblo o las exclusivas parcelas de Fontenebro presentan retos diferentes, desde averías eléctricas complejas hasta mantenimiento de calderas de gasoil de gran capacidad. Ofrecemos a los vecinos de Collado Villalba soluciones eficaces, como inspección de tuberías con cámara en locales del centro y servicios urgentes de cerrajería en caso de pérdida de llaves o persianas bloqueadas.",
    "nearbyLocations": [
      "Alpedrete",
      "Moralzarzal",
      "Guadarrama",
      "Los Molinos"
    ,
      "Colmenar Viejo"
    ]
  },
  {
    "name": "Moralzarzal",
    "timeToArrive": "15 minutos",
    "localReferences": "junto a la Plaza de Toros cubierta y la carretera de Mataelpino",
    "neighborhoods": "casco urbano, Las Hachuelas, urbanización El Retamar, La Oca, Capellanía, Olivar de Mirabal, Las Penuelas, y Los Jarales",
    "uniqueContent": "En Moralzarzal prestamos un servicio cercano y eficiente a todas las familias de este dinámico municipio. Nos desplazamos por la carretera de Mataelpino y la M-607 para dar cobertura rápida en Las Hachuelas, El Retamar, Capellanía y Olivar de Mirabal. Al tratarse de una zona con abundantes chalets familiares con sistemas de calefacción individual, las averías más recurrentes en invierno son los bloqueos de calderas de gasoil y gas natural, así como las fugas en circuitos de calefacción por suelo radiante. Al llamar te damos una hora de llegada real, con tarifas locales transparentes y repuestos de alta calidad para que la tranquilidad de tu hogar no se vea interrumpida por una avería inesperada.",
    "nearbyLocations": [
      "Collado Villalba",
      "Alpedrete",
      "Cerceda",
      "El Boalo"
    ,
      "Colmenar Viejo"
    ]
  },
  {
    "name": "Alpedrete",
    "timeToArrive": "20 minutos",
    "localReferences": "cerca de las antiguas canteras de piedra y el Ayuntamiento",
    "neighborhoods": "Mataespesa, Los Llanos, El Cañal, Valdencina, Los Negrales, La Laja, y la zona de la Estación",
    "uniqueContent": "Nuestra cobertura en Alpedrete abarca desde las tradicionales construcciones de piedra del casco antiguo hasta las urbanizaciones de Mataespesa, Los Llanos y Los Negrales. Conocemos perfectamente la infraestructura hídrica y eléctrica local, lo que nos permite resolver averías de forma más rápida y precisa. Los problemas de presión, calcificación de tuberías y mantenimiento de termos eléctricos son comunes en las viviendas de esta zona. Además, las instalaciones eléctricas de los chalets de Mataespesa requieren con frecuencia revisiones de cuadros y actualización de sistemas diferenciales para evitar saltos inesperados de luz. Garantizamos un servicio profesional y te damos hora de llegada al llamar.",
    "nearbyLocations": [
      "Collado Villalba",
      "Guadarrama",
      "Navacerrada",
      "Moralzarzal"
    ]
  },
  {
    "name": "Guadarrama",
    "timeToArrive": "25 minutos",
    "localReferences": "junto a la Plaza Mayor y la antigua carretera de Los Leones",
    "neighborhoods": "Prado San Juan, La Serranilla, Vallefresnos, Las Cabezuelas, Los Jarales, el casco antiguo y el área del Paseo de la Alameda",
    "uniqueContent": "Guadarrama se caracteriza por inviernos muy fríos que exigen que las calderas y los sistemas de fontanería funcionen a la perfección. Damos asistencia urgente en urbanizaciones como La Serranilla, Vallefresnos y Prado San Juan, además de en los comercios del centro histórico. Nos especializamos en la reparación inmediata de calderas Junkers, Saunier Duval y Baxi, así como en desatascos de tuberías exteriores congeladas y reparación de humedades. Si vives en la zona del Paseo de la Alameda o en las laderas residenciales, nuestros técnicos locales te garantizarán una atención rápida sin costes de desplazamiento desorbitados y con total garantía oficial.",
    "nearbyLocations": [
      "Alpedrete",
      "Los Molinos",
      "Collado Villalba",
      "Navacerrada"
    ]
  },
  {
    "name": "Cerceda",
    "timeToArrive": "10 minutos",
    "localReferences": "por la rotonda principal y el nudo de la M-607",
    "neighborhoods": "Las Portilleras, Los Berrocales, El Terronal, urbanización El Guerrero, y el centro urbano en torno al nudo de la M-607",
    "uniqueContent": "Cerceda representa un punto estratégico para nuestro equipo técnico. Gracias a su cercanía a la M-607, llegamos con rapidez a cualquier aviso en Las Portilleras, Los Berrocales o El Terronal. Muchos chalets de la zona cuentan con amplios jardines que requieren mantenimiento en las arquetas de saneamiento y sistemas de riego para evitar fugas subterráneas. También ofrecemos reparaciones de electricidad en cuadros de luz exteriores y sustitución de bombines de seguridad por modelos anti-bumping en puertas de entrada de chalets, asegurando la tranquilidad de los vecinos de este apacible núcleo de El Boalo.",
    "nearbyLocations": [
      "El Boalo",
      "Mataelpino",
      "Manzanares el Real",
      "Moralzarzal"
    ,
      "Colmenar Viejo"
    ]
  },
  {
    "name": "El Boalo",
    "timeToArrive": "10 minutos",
    "localReferences": "cerca de la ermita de San Isidro y a las faldas de La Maliciosa",
    "neighborhoods": "casco urbano principal, El Reajo del Roble, El Cerrillo, urbanización San Muriel, y la zona de la Ermita de San Isidro",
    "uniqueContent": "En El Boalo, situado a las faldas de La Maliciosa, prestamos un servicio especializado en viviendas unifamiliares e instalaciones rurales. Cubrimos el núcleo urbano principal, San Muriel y El Reajo del Roble. Entendemos las particularidades de los sistemas de calefacción de la zona (aerotermia, pellets, gasoil y gas natural) y realizamos mantenimientos exhaustivos para prevenir averías por congelación. Nuestros fontaneros y electricistas locales resuelven desde problemas de derivaciones eléctricas causadas por humedad en jardines hasta desatascos en bajantes obstruidas por raíces o sedimentos minerales típicos del agua de la sierra.",
    "nearbyLocations": [
      "Cerceda",
      "Mataelpino",
      "Manzanares el Real",
      "Moralzarzal"
    ,
      "Colmenar Viejo"
    ]
  },
  {
    "name": "Mataelpino",
    "timeToArrive": "15 minutos",
    "localReferences": "junto a la plaza del pueblo y los inicios de las rutas de montaña",
    "neighborhoods": "el centro histórico, El Berzalejo, Vista Real, urbanización Los Portalillos, y las laderas altas de la montaña",
    "uniqueContent": "Mataelpino destaca por su altitud, lo que expone a sus viviendas a bajas temperaturas invernales extremas. Por ello, nuestro servicio en Vista Real, El Berzalejo y Los Portalillos está altamente especializado en la reparación de calderas de urgencia y protección de tuberías de agua. Solucionamos roturas de tuberías exteriores por heladas en tiempo récord y purgado de circuitos de calefacción que no calientan uniformemente. También ofrecemos servicios de cerrajería para abrir cerraduras bloqueadas por el frío y automatización de persianas para mejorar el aislamiento térmico de los hogares de Mataelpino.",
    "nearbyLocations": [
      "El Boalo",
      "Cerceda",
      "Becerril de la Sierra",
      "Navacerrada"
    ]
  },
  {
    "name": "Becerril de la Sierra",
    "timeToArrive": "20 minutos",
    "localReferences": "a un paso del Paseo de San Sebastián y la Iglesia",
    "neighborhoods": "casco urbano, Las Mercedes, El Carrizo, Vista Real, Los Escoriales, y la zona del Cerro de las Cabezas",
    "uniqueContent": "Becerril de la Sierra es un destino residencial destacado en el que atendemos incidencias de fontanería, calefacción y electricidad tanto en viviendas de fin de semana como de residencia habitual. Damos cobertura en Las Mercedes, El Carrizo y Los Escoriales. Realizamos sustitución de calderas antiguas por modelos de condensación de bajo consumo, reparación de fugas de agua ocultas mediante geófonos y renovación de cuadros eléctricos antiguos sin toma de tierra para adaptarlos a las normativas de seguridad actuales de la Comunidad de Madrid.",
    "nearbyLocations": [
      "Mataelpino",
      "Navacerrada",
      "Moralzarzal",
      "Cerceda"
    ]
  },
  {
    "name": "Navacerrada",
    "timeToArrive": "25 minutos",
    "localReferences": "cerca del acceso al embalse y la subida al puerto de montaña",
    "neighborhoods": "casco histórico, urbanización Reajo del Cabo, La Barranca, el entorno del Embalse de Navacerrada, y la zona del Puerto",
    "uniqueContent": "Como uno de los municipios más altos y turísticos de la sierra madrileña, Navacerrada exige un servicio de reparaciones rápido y altamente técnico, capaz de operar bajo condiciones climáticas adversas de nieve y hielo. Asistimos a comercios de restauración del centro y a chalets residenciales del Reajo del Cabo y del Embalse. Nos encargamos de desatascos urgentes en redes de saneamiento, puestas a punto de quemadores de calderas de gasoil, reparación de termos eléctricos de alta capacidad y servicios de cerrajería de urgencia para locales y viviendas las 24 horas.",
    "nearbyLocations": [
      "Becerril de la Sierra",
      "Cercedilla",
      "Los Molinos",
      "Mataelpino"
    ]
  },
  {
    "name": "Cercedilla",
    "timeToArrive": "30 minutos",
    "localReferences": "junto a la estación de tren y el inicio del Valle de la Fuenfría",
    "neighborhoods": "Los Gavilanes, Las Dehesas, Camorritos, El Ventorrillo, el centro del pueblo y las inmediaciones de la estación",
    "uniqueContent": "Cercedilla, con su emblemático Valle de la Fuenfría y zonas históricas como Camorritos, Las Dehesas y Los Gavilanes, cuenta con nuestro equipo técnico especializado en edificaciones antiguas y de montaña. Atendemos problemas de instalaciones eléctricas obsoletas que sufren sobrecargas por el uso de radiadores eléctricos, averías en calderas de biomasa y leña, y fugas de agua en tuberías de cobre o plomo antiguas. Nos desplazamos hasta allí proporcionando soluciones modernas que respetan la estética y estructura tradicional de piedra de estas emblemáticas viviendas serranas.",
    "nearbyLocations": [
      "Los Molinos",
      "Navacerrada",
      "Becerril de la Sierra"
    ]
  },
  {
    "name": "Los Molinos",
    "timeToArrive": "25 minutos",
    "localReferences": "cerca de la parroquia de la Purísima Concepción",
    "neighborhoods": "casco urbano, barrio de la Estación, Matarrubia, San José, Majadillas, y las faldas de La Peñota",
    "uniqueContent": "Los Molinos goza de una ubicación privilegiada en la sierra, donde ofrecemos asistencia de mantenimiento general y reparaciones del hogar en Matarrubia, San José y el barrio de la Estación. Atendemos incidencias resolviendo problemas de atascos en fregaderos y baños, averías de fontanería en jardines y piscinas, y cortocircuitos eléctricos. También prestamos un servicio especializado de persianas, cambiando cintas deshilachadas o lamas rotas que suelen estropearse por la exposición al viento del puerto de Guadarrama.",
    "nearbyLocations": [
      "Guadarrama",
      "Cercedilla",
      "Navacerrada",
      "Alpedrete"
    ]
  },
  {
    "name": "Miraflores de la Sierra",
    "timeToArrive": "25 minutos",
    "localReferences": "junto a la histórica Fuente Nueva y el puerto de la Morcuera",
    "neighborhoods": "casco antiguo, urbanización Los Endrinales, El Lanchar, Las Playas, y el entorno de la carretera de Soto",
    "uniqueContent": "Miraflores de la Sierra, situado junto al histórico puerto de la Morcuera y la Fuente Nueva, tiene una alta demanda de mantenimiento en segundas residencias. Atendemos avisos en Los Endrinales, El Lanchar y el centro urbano. Nos especializamos en la puesta a punto de calderas que han estado apagadas durante largas temporadas, reparación de cisternas y fugas de agua en baños y cocinas, y cambio de cerraduras para mejorar la seguridad antirrobo con bombines de alta protección. Garantizamos un trabajo rápido, limpio y con repuestos originales homologados.",
    "nearbyLocations": [
      "Soto del Real",
      "Manzanares el Real",
      "Colmenar Viejo"
    ]
  },
  {
    "name": "Soto del Real",
    "timeToArrive": "15 minutos",
    "localReferences": "cerca del anillo ciclista y el viaducto",
    "neighborhoods": "casco urbano, Peña Real, Sotosierra, urbanización La Santillana, Lomas de Soto, y Los Rancajales",
    "uniqueContent": "En Soto del Real, un municipio residencial de gran tamaño junto al embalse de Santillana, realizamos intervenciones diarias en Sotosierra, Peña Real y Lomas de Soto. Nos tienes muy cerca, en Manzanares el Real. Las familias de Soto confían en nosotros para el mantenimiento de calderas de gas condensación de marcas líderes (Vaillant, Junkers), instalación de cuadros eléctricos con protección contra sobretensiones permanentes y transitorias, y servicios de fontanería para corregir la cal en tuberías y cambiar grifería. Ofrecemos presupuestos sin compromiso y una garantía inigualable de satisfacción.",
    "nearbyLocations": [
      "Manzanares el Real",
      "Miraflores de la Sierra",
      "Colmenar Viejo",
      "El Boalo"
    ]
  },
  ];

export const locations = locationsData.map(l => l.name);

export interface ServiceFAQ {
  q: string;
  a: string;
}

export interface Service {
  id: string;
  name: string;
  title: string;
  slugBase: string;
  emoji: string;
  description: string;
  longDescription: string[];
  tasks: string[];
  faqs: ServiceFAQ[];
  gallery?: { src: string; alt: string }[];
}

export const services: Service[] = [
  {
    "id": "fontaneria",
    "name": "Fontanería",
    "title": "Fontanero Urgente",
    "slugBase": "fontanero",
    "emoji": "💧",
    "description": "Servicio rápido de fontanería: desatascos, fugas de agua, cambio de grifería y sanitarios.",
    "longDescription": [
      "Las averías en los sistemas de fontanería doméstica y comercial requieren siempre de una rápida y precisa intervención técnica para mitigar siniestros de gravedad en las estructuras de la vivienda. En la zona norte de Madrid, las instalaciones de suministro de agua potable y saneamiento están expuestas a retos particulares derivados de la configuración geológica local y los contrastes climáticos. Un atasco en una arqueta o una fisura por dilatación térmica puede derivar de forma repentina en filtraciones severas que afecten a la habitabilidad.",
      "La dureza y composición mineral de los recursos hídricos en determinadas zonas de la sierra puede favorecer la calcificación progresiva de la red de tuberías de cobre o la degradación de materiales antiguos como el plomo. Esto acelera la aparición de fugas ocultas que reducen notablemente el caudal disponible y causan molestas pérdidas de presión en los sanitarios del inmueble. El uso de materiales poliméricos de última generación, tales como el polietileno reticulado (PEX) y el multicapa, proporciona una flexibilidad y resistencia excepcionales contra las heladas de la montaña.",
      "Para la localización exacta de pérdidas de caudal sin intervenciones destructivas innecesarias, empleamos instrumentación de alta tecnología que incluye geófonos de contacto por ultrasonidos, correladores electroacústicos y cámaras termográficas de alta definición. Este despliegue instrumental nos permite precisar de forma milimétrica el punto exacto de la rotura bajo soleras o tras tabiques. De esta forma minimizamos la necesidad de picar paramentos y reducimos drásticamente los plazos de ejecución del trabajo.",
      "Los desatascos y desatrancos son de los avisos más habituales en la sierra. Desatascamos fregaderos, inodoros, duchas, bañeras, bajantes y arquetas con máquina desatascadora de espiral, incluidas las arquetas de la parcela, donde se acumulan grasas, toallitas y raíces de los árboles del jardín. Antes de empezar te decimos el precio, y al terminar comprobamos que el agua corre con normalidad. Si el atasco está en la red general del municipio, te lo decimos claramente para que no pagues algo que no te corresponde.",
      "Nuestra empresa colabora estrechamente con proveedores líderes en el sector para ofrecer componentes y repuestos que cumplan con los más estrictos estándares de durabilidad y ahorro de agua. Recomendamos e instalamos griferías ecológicas y sistemas de descarga de marcas reputadas como Roca, Grohe, Tres, Hansgrohe y mecanismos de alimentación y evacuación Geberit. Esto garantiza no solo un correcto comportamiento funcional, sino también una reducción directa en el consumo de agua del hogar.",
      "Asimismo, el mantenimiento e instalación de sistemas de producción de agua caliente sanitaria (ACS), como termos eléctricos con calderines vitrificados de las marcas Junkers, Ariston o Fleck, forman parte fundamental de nuestra actividad habitual. Analizamos las necesidades volumétricas de cada familia y configuramos ánodos de magnesio específicos para proteger el equipo contra la corrosión electrolítica y acumulación de sedimentos calcáreos en las resistencias de calentamiento.",
      "Atendemos urgencias de fontanería lo antes posible, con hora de llegada al llamar, y ofrecemos planes de mantenimiento preventivo para comunidades de vecinos y locales de restauración. La limpieza periódica de arquetas resulta esencial para evitar retornos indeseados de aguas fecales y proliferación de olores insalubres. La respuesta rápida de un instalador autorizado garantiza la seguridad de su hogar."
    ],
    "tasks": [
      "Detección y reparación de fugas de agua ocultas",
      "Desatascos y desatrancos de fregaderos, inodoros, bajantes y arquetas",
      "Cambio de grifería, cisternas y sanitarios",
      "Reparación y sustitución de tuberías (cobre, PVC, multicapa)",
      "Solución de humedades por filtraciones",
      "Instalación de termos eléctricos y calentadores",
      "Reformas integrales de baño y cocina",
      "Averías urgentes"
    ],
    "faqs": [
      {
        "q": "¿Hacéis desatrancos en chalets y casas de la sierra?",
        "a": "Sí, los atascos de la vivienda y de la parcela: fregaderos, inodoros, duchas, bajantes y arquetas, que es donde suelen acumularse grasas, toallitas y raíces. Usamos máquina desatascadora de espiral y comprobamos que el agua corre antes de irnos. Te damos el precio antes de empezar. Los atascos de la red general o las limpiezas con camión cisterna no los hacemos."
      },
      {
        "q": "¿Qué diferencia hay entre un desatasco y un desatranco?",
        "a": "Ninguna en la práctica: son dos formas de llamar a lo mismo, eliminar la obstrucción de una tubería o desagüe para que el agua vuelva a correr. En unas zonas se dice desatasco y en otras desatranco."
      },
      {
        "q": "¿Qué es y cómo se soluciona el efecto del golpe de ariete en las tuberías?",
        "a": "El golpe de ariete ocurre cuando se cierra un grifo o electroválvula de forma brusca, generando una onda de presión que se propaga por la tubería, produciendo un fuerte ruido metálico. Para solucionarlo e impedir que dañe las uniones, instalamos amortiguadores mecánicos de golpe de ariete o válvulas reductoras de presión ajustadas."
      },
      {
        "q": "¿Por qué mi fregadero tarda tanto en tragar agua y cómo puedo evitarlo?",
        "a": "La acumulación de restos orgánicos, grasas y jabones crea una película adherente en el sifón que reduce el diámetro útil. Para prevenirlo, evite verter aceites, use rejillas protectoras en la válvula y realice limpiezas mensuales con agua hirviendo. Si persiste, aplicamos desatascos mecánicos con espirales flexibles."
      },
      {
        "q": "¿Qué diferencias existen entre una tubería de cobre y una de multicapa y cuál es mejor?",
        "a": "El cobre es un material tradicional de gran rigidez y propiedades antibacterianas, pero es vulnerable a aguas ácidas y a la congelación. El multicapa (PEX-Al-PEX) combina polietileno y aluminio, resistiendo la corrosión, aislando mejor térmicamente y soportando dilataciones por heladas, siendo ideal en la sierra."
      },
      {
        "q": "¿Cómo actuáis ante una fuga de agua urgente en una comunidad de vecinos?",
        "a": "Al recibir el aviso, nuestro fontanero acude lo antes posible (te damos hora al llamar) y localiza la llave de paso de sección o la general de la finca para detener el siniestro. Posteriormente, empleamos geófonos para determinar el punto de fuga en la bajante o ramal comunitario, ejecutando la reparación en el menor tiempo posible."
      },
      {
        "q": "¿Cuáles son las ventajas de instalar un descalcificador en una vivienda unifamiliar?",
        "a": "El descalcificador elimina los iones de calcio y magnesio mediante resinas de intercambio iónico. Sus ventajas incluyen la protección de calderas y electrodomésticos frente a depósitos de cal, el mantenimiento del rendimiento térmico de los termos, un menor uso de detergentes y el cuidado de la piel y cabello."
      },
      {
        "q": "¿Qué es una arqueta y por qué requiere un mantenimiento o limpieza periódica?",
        "a": "Las arquetas son depósitos de registro donde se unen las tuberías de saneamiento de un edificio. Con el tiempo acumulan lodos, grasas y sólidos que forman tapones. Limpiarlas anualmente con agua a presión evita atascos generales, desbordamientos de aguas residuales dentro de la vivienda y la aparición de plagas."
      },
      {
        "q": "¿Por qué sale agua con un color marrón o turbio al abrir el grifo por la mañana?",
        "a": "Suele deberse a la oxidación interna de antiguas tuberías de hierro galvanizado o al arrastre de sedimentos tras trabajos en la red de distribución. Recomendamos dejar correr el agua unos minutos. Si el problema es continuo en su red privada, evaluamos la renovación de las líneas por materiales modernos."
      },
      {
        "q": "¿Qué debo hacer inmediatamente si detecto una inundación en el sótano o garaje?",
        "a": "Lo principal es cortar el suministro de electricidad desde el cuadro general para evitar cortocircuitos o electrocución. Cierre la llave general de paso del agua. A continuación, llámenos para movilizar bombas de achique de gran caudal y técnicos que localicen y reparen la tubería rota de inmediato."
      },
      {
        "q": "¿Cómo se realiza la detección de fugas ocultas mediante tecnología de geófono?",
        "a": "El geófono es un amplificador acústico que capta las vibraciones y el sonido característico de alta frecuencia generado por el agua a presión al salir por una fisura. Permite al técnico rastrear el trazado de la tubería bajo el suelo y delimitar con precisión milimétrica el punto exacto de la fuga."
      },
      {
        "q": "¿Qué ventajas ofrece el cambio de bañera por plato de ducha a nivel de instalación de fontanería?",
        "a": "Además de mejorar la accesibilidad, permite reconfigurar las tomas de agua con tuberías multicapa empotradas, renovar la válvula de desagüe por una de gran caudal autolimpiable y actualizar la grifería a un sistema termostático que ahorra hasta un 40% de energía y agua al mantener la temperatura estable."
      },
      {
        "q": "¿Por qué la cisterna del inodoro gotea continuamente y cómo repercute en mi factura?",
        "a": "Generalmente se debe al desgaste de la junta de estanqueidad del descargador o a un fallo en la válvula de llenado que no corta el paso a tiempo. Un goteo continuo puede desperdiciar entre 500 y 1.000 litros de agua al día, incrementando notablemente el importe de la factura de agua si no se repara pronto."
      },
      {
        "q": "¿Qué vida útil tiene un termo eléctrico y cómo puedo prolongarla?",
        "a": "Un termo eléctrico tiene una vida útil media de 7 a 12 años. Para prolongarla, es imprescindible sustituir el ánodo de magnesio cada uno o dos años (según la dureza del agua) para evitar la corrosión del calderín de acero y realizar limpiezas periódicas de la resistencia eléctrica acumuladora."
      },
      {
        "q": "¿Qué es un bote sifónico y cómo se realiza su limpieza para eliminar malos olores?",
        "a": "Es un pequeño depósito empotrado en el suelo del baño que conecta los desagües del lavabo, bidé y ducha, manteniendo una barrera de agua para evitar que los olores del colector salgan al exterior. Se limpia desenroscando la tapa embellecedora y retirando manualmente los residuos acumulados en su interior."
      },
      {
        "q": "¿Hacéis desatascos urgentes en chalets y urbanizaciones?",
        "a": "Sí. Desatascamos fregaderos, inodoros, duchas, bajantes y arquetas de la parcela con máquina desatascadora, y comprobamos que el desagüe queda funcionando antes de irnos. Si el atasco está en la red general del municipio, te lo decimos con claridad para que no pagues por algo que no te corresponde."
      },
      {
        "q": "¿Qué garantía tienen las reparaciones de fontanería urgente según la normativa de la Comunidad de Madrid?",
        "a": "Todas nuestras reparaciones y asistencias técnicas tienen una garantía mínima por escrito de 3 meses en mano de obra y de 2 años en los materiales e instalaciones nuevas que suministramos, de acuerdo con la legislación vigente de consumo y ordenación de servicios en la Comunidad de Madrid."
      }
    ]
  },
  {
    "id": "electricidad",
    "name": "Electricidad",
    "title": "Electricista Urgente",
    "slugBase": "electricista",
    "emoji": "⚡",
    "description": "Solución a apagones, cortocircuitos, cuadros eléctricos y boletines oficiales.",
    "longDescription": [
      "Las instalaciones eléctricas de baja tensión en los entornos residenciales y comerciales demandan una rigurosa planificación y mantenimiento preventivo para mitigar riesgos de incendio y electrocución. Una red de distribución eléctrica mal dimensionada o envejecida puede verse comprometida bajo condiciones de alta demanda estacional. En España, toda instalación debe ajustarse estrictamente a las especificaciones técnicas recogidas en el Reglamento Electrotécnico de Baja Tensión (REBT), lo cual asegura un alto nivel de protección frente a incidentes.",
      "Los cortocircuitos y las derivaciones a tierra constituyen las anomalías más frecuentes en el entorno doméstico. Un cortocircuito se origina cuando se produce un contacto directo y accidental entre conductores activos de distinta polaridad (fase y neutro), disparando la intensidad de corriente en milisegundos. Por su parte, la derivación de corriente es una fuga no deseada de energía hacia las masas metálicas o la tierra, generalmente provocada por fallos en los aislamientos de electrodomésticos como hornos, lavadoras o bombas de piscina.",
      "Para garantizar una protección efectiva, el cuadro general de mando y protección (CGMP) debe contar con dispositivos mecánicos de corte automático de alta sensibilidad. Entre ellos, el interruptor magnetotérmico actúa por efectos térmicos frente a sobrecargas y magnéticos frente a cortocircuitos, limitando los daños por sobrecalentamiento en las líneas. Asimismo, los interruptores diferenciales miden la diferencia de intensidad entre la corriente de entrada y de salida; una discrepancia superior a 30 miliamperios interrumpe el flujo eléctrico para evitar daños personales.",
      "La red de tierra de una edificación es un canal de seguridad pasiva imprescindible. Su función es canalizar las corrientes de fuga fortuitas hacia el subsuelo mediante picas de cobre de alta conductividad enterradas. Para verificar la efectividad y la resistencia ohmica de esta conexión, empleamos telurómetros digitales calibrados. Si la resistencia de tierra supera los límites normativos, se incrementa el riesgo de que una persona reciba una descarga directa al entrar en contacto con una carcasa metálica defectuosa.",
      "Como instaladores eléctricos autorizados por la Dirección General de Industria de la Comunidad de Madrid, realizamos la tramitación oficial de boletines eléctricos (Certificado de Instalación Eléctrica - CIE). Este documento oficial certifica que la instalación está libre de fallos y cumple con la normativa vigente. Es necesario para gestiones de aumento de potencia, cambios de titularidad, altas de suministro y adaptaciones técnicas obligatorias en locales comerciales.",
      "Para las reformas y canalizaciones de cableado, empleamos componentes de fabricantes de primer nivel internacional que aseguran una excelente disipación térmica y durabilidad a largo plazo. Trabajamos con marcas de prestigio como Schneider Electric, Hager, Legrand, Siemens y Simon para mecanismos y protecciones. El tendido de cables libres de halógenos y de nula propagación de llama es obligatorio en todos nuestros trabajos de renovación.",
      "Además, asesoramos e implementamos soluciones avanzadas de eficiencia energética, como el diseño de iluminación LED integrada, sistemas de automatización residencial y puntos de recarga de vehículos eléctricos (VE). La correcta instalación de una estación de carga requiere la aplicación de la instrucción técnica ITC-BT-52, integrando protecciones específicas contra sobretensiones permanentes y transitorias para proteger la electrónica interna del coche."
    ],
    "tasks": [
      "Localización y reparación de cortocircuitos",
      "Solución a apagones y saltos del diferencial",
      "Sustitución y modernización de cuadros eléctricos",
      "Emisión de boletines eléctricos oficiales (CIE)",
      "Instalación de iluminación LED interior y exterior",
      "Puntos de recarga para vehículos eléctricos",
      "Cableado y nuevas líneas eléctricas",
      "Revisión de instalaciones eléctricas antiguas"
    ],
    "faqs": [
      {
        "q": "¿Qué diferencia hay entre un cortocircuito y una derivación de corriente?",
        "a": "Un cortocircuito es la unión directa entre dos cables activos (fase y neutro) sin resistencia, disparando la corriente y haciendo saltar el magnetotérmico. Una derivación de corriente es la fuga de electricidad desde un conductor hacia la toma de tierra o chasis metálico por mal aislamiento, haciendo saltar el interruptor diferencial."
      },
      {
        "q": "¿Por qué salta el diferencial y no el magnetotérmico cuando enciendo la lavadora?",
        "a": "Porque la lavadora presenta un fallo de aislamiento interno (la resistencia de calentamiento suele derivar agua a la carcasa). Esto provoca una fuga de corriente a tierra que el interruptor diferencial detecta inmediatamente como una corriente de fuga peligrosa, cortando la luz para evitar descargas al usuario."
      },
      {
        "q": "¿Qué es un diferencial superinmunizado y cuándo es aconsejable su instalación?",
        "a": "Es un diferencial electrónico con filtros de alta frecuencia que discrimina entre fugas reales de corriente y perturbaciones lógicas introducidas por equipos informáticos, iluminación LED y variadores de velocidad. Se recomienda en oficinas, locales comerciales y viviendas con muchos dispositivos electrónicos para evitar saltos intempestivos."
      },
      {
        "q": "¿En qué consiste un boletín eléctrico oficial (CIE) y cuánto tiempo tarda en registrarse?",
        "a": "El CIE es el documento oficial firmado por un electricista autorizado que certifica la seguridad de la instalación. Requiere inspección de aislamiento, resistencia de tierra y tiempos de salto diferencial. Su registro telemático en la Comunidad de Madrid suele completarse en 24 a 48 horas una vez verificado el cumplimiento."
      },
      {
        "q": "¿Cómo sé si mi instalación eléctrica cumple con la normativa actual REBT?",
        "a": "Una instalación segura debe poseer cableado de cobre canalizado bajo tubos protectores autoextinguibles, cuadro general con diferencial de 30mA y magnetotérmicos independientes para iluminación, enchufes y electrodomésticos, y tomas de tierra funcionales. Las instalaciones antiguas de cable rígido paralelo o hilos de algodón deben sustituirse."
      },
      {
        "q": "¿Por qué es obligatorio instalar un protector contra sobretensiones permanentes y transitorias?",
        "a": "Las sobretensiones transitorias (causadas por rayos) e industriales permanentes (debidas a fallos en el neutro de la distribuidora) pueden quemar la electrónica de toda la casa. El protector contra sobretensiones desvía a tierra estos picos de tensión extremos y corta el suministro si la tensión sube de forma continuada."
      },
      {
        "q": "¿Qué es la potencia contratada y cómo sé si necesito aumentarla o reducirla?",
        "a": "Es la cantidad máxima de energía eléctrica que puede demandar a la vez. Si al encender varios electrodomésticos salta el limitador (ICP o contador digital), necesita un aumento de potencia. Hacemos un estudio de cargas para calcular el término de potencia ideal y evitar que pague de más en su factura mensual."
      },
      {
        "q": "¿Qué problemas puede causar un cableado antiguo de hilo de algodón o sin canalizar?",
        "a": "El envejecimiento degrada la cubierta protectora, dejando el cobre expuesto a cortocircuitos y sobrecalentamientos que inician fuegos. Además, al no estar canalizados en tubos corrugados, no se pueden reponer las líneas ni añadir tomas de tierra, lo que vulnera gravemente los estándares de seguridad obligatorios."
      },
      {
        "q": "¿Cómo funciona la recarga de un vehículo eléctrico y qué requisitos técnicos tiene su instalación?",
        "a": "Se instala una estación de carga o Wallbox conectada al cuadro general por una línea independiente de cobre con sus correspondientes protecciones magnetotérmicas, diferenciales tipo A y detector de corriente continua (RDC-DD). El sistema modula dinámicamente la potencia de carga según el consumo instantáneo de la vivienda."
      },
      {
        "q": "¿Qué debo hacer si se produce un apagón completo en mi vivienda de forma repentina?",
        "a": "Primero compruebe si sus vecinos tienen luz o si el alumbrado público funciona. Si el corte es solo suyo, revise el cuadro general. Si todas las palancas están arriba, puede que el ICP de su contador digital se haya bloqueado por exceso de potencia; baje el interruptor general, espere 5 segundos y vuelva a subirlo."
      },
      {
        "q": "¿Qué es un telurómetro y por qué es vital para comprobar la red de tierras?",
        "a": "Es un aparato de medición eléctrica que inyecta una corriente conocida en el suelo a través de picas auxiliares para medir la resistencia ohmica del electrodo de puesta a tierra. Es crucial porque una resistencia demasiado alta impediría que la corriente de fuga llegue a tierra con rapidez, anulando las protecciones."
      },
      {
        "q": "¿Podéis independizar circuitos eléctricos en una cocina para evitar que salten las protecciones?",
        "a": "Sí, es una reforma habitual. Separamos la cocina en circuitos independientes: C3 (horno y vitrocerámica), C4 (lavadora, lavavajillas y termo) y C5 (enchufes de encimera y nevera). Cada circuito se dota de su propio cableado de sección adecuada (hasta 6 mm²) y su magnetotérmico específico en el cuadro."
      },
      {
        "q": "¿Qué es un interruptor de control de potencia (ICP) y dónde se ubica actualmente con los nuevos contadores digitales?",
        "a": "El ICP controlaba que la demanda no superase la potencia contratada. Antiguamente era un aparato físico en el cuadro de la vivienda. En la actualidad, esta función está integrada directamente en el software de los nuevos contadores digitales telegestionados que se encuentran en el cuarto de contadores centralizado."
      },
      {
        "q": "¿Qué precauciones hay que tomar con las instalaciones eléctricas exteriores en jardines y piscinas?",
        "a": "Deben contar con un grado de protección frente al agua elevado (mínimo IP65 en mecanismos y focos). Las líneas de alimentación deben protegerse con diferenciales independientes de alta sensibilidad (incluso de 10mA en entornos húmedos) y discurrir por canalizaciones corrugadas de doble pared de alta resistencia."
      },
      {
        "q": "¿Hacéis instalaciones y boletines eléctricos para la instalación de placas solares fotovoltaicas?",
        "a": "Sí. Ejecutamos la instalación de la parte eléctrica de los sistemas fotovoltaicos, conectando inversores, protecciones de corriente continua y alterna, y sistemas de inyección cero. Al finalizar, emitimos el Certificado de Instalación Eléctrica necesario para legalizar la instalación de autoconsumo."
      }
    ]
  },
  {
    "id": "calderas",
    "name": "Calderas",
    "title": "Reparación de Calderas",
    "slugBase": "reparacion-calderas",
    "emoji": "🔥",
    "description": "Servicio técnico multimarca: mantenimiento y reparación de calderas de gas, gasoil y biomasa.",
    "longDescription": [
      "Los sistemas de calefacción centralizada e individual basados en calderas de combustión son indispensables para garantizar el confort de los hogares frente a las rigurosas temperaturas invernales de la zona norte de Madrid. Una interrupción accidental del suministro térmico o de agua caliente sanitaria en periodos de heladas extremas constituye una incidencia crítica. El mantenimiento preventivo y la respuesta inmediata ante fallos de ignición o circulación resultan cruciales para prevenir daños estructurales por congelación en las tuberías.",
      "Las calderas murales de condensación a gas representan el estándar tecnológico de eficiencia actual gracias a su capacidad de recuperar el calor latente de los humos de combustión. Este proceso, que enfría los gases de escape por debajo del punto de rocío, permite alcanzar rendimientos energéticos superiores al 100% sobre el poder calorífico inferior (PCI). Por el contrario, en muchas viviendas unifamiliares de las afueras, las calderas de pie de gasoil y biomasa (pellets o leña) son muy valoradas por su alta inercia térmica.",
      "Las averías mecánicas y electrónicas en calderas suelen manifestarse a través de anomalías en el encendido o por pérdidas de presión constantes en los circuitos de calefacción. Un bloqueo recurrente por código de error (como bloqueo de falta de llama o sobretemperatura) puede derivar de un electrodo de ionización desgastado, una obstrucción en el conducto de evacuación de humos o una acumulación excesiva de carbonilla en el quemador. Estos fallos técnicos requieren un desmontaje, limpieza y ajuste por parte de un operario especializado.",
      "El correcto funcionamiento del circuito de calefacción por agua caliente depende críticamente de componentes clave como la bomba circuladora de velocidad variable, el intercambiador de placas secundario y el vaso de expansión de membrana. Este último absorbe los cambios volumétricos sufridos por el fluido portador de calor debido al incremento térmico, protegiendo las soldaduras de la caldera de sobrepresiones. Si la válvula de seguridad de 3 bares gotea de forma continuada, suele ser síntoma de que el vaso de expansión ha perdido su precarga de nitrógeno.",
      "Conforme a las directrices recogidas en el Reglamento de Instalaciones Térmicas en los Edificios (RITE), el titular de la instalación es responsable de contratar inspecciones periódicas obligatorias de los aparatos térmicos. El mantenimiento bienal para calderas de gas y anual para calderas de gasoil asegura que el quemador funciona con una mezcla estequiométrica óptima. Esto minimiza las emisiones de monóxido de carbono (CO) a la atmósfera y optimiza el consumo de combustible de la vivienda.",
      "Nuestros profesionales prestan asistencia como servicio técnico multimarca altamente cualificado para intervenir calderas de las marcas dominantes del mercado español, como Junkers/Bosch, Saunier Duval, Vaillant, Baxi, Ferroli, Cointra, Viessmann o Chaffoteaux. Disponemos de repuestos originales homologados y de herramientas de análisis de combustión digitalizadas para realizar puestas en marcha inmediatas con certificados de emisión de gases normalizados.",
      "Asimismo, asesoramos en la modernización de salas de calderas y en la transición hacia sistemas de climatización sostenibles de alta eficiencia como la aerotermia y la hibridación térmica solar. La instalación de termostatos de control modulantes inteligentes con protocolo OpenTherm favorece una regulación lineal de la llama de la caldera en lugar del tradicional funcionamiento de parada y arranque. De esta forma se reduce el estrés de los componentes mecánicos y se consigue un importante ahorro energético."
    ],
    "tasks": [
      "Reparación de errores y averías en calderas de gas",
      "Mantenimiento anual obligatorio con certificado oficial",
      "Cambio e instalación de calderas nuevas (gas, gasoil, biomasa)",
      "Puesta a punto y limpieza de quemadores",
      "Sustitución de piezas: intercambiadores, bombas, placas electrónicas",
      "Reparación de radiadores y circuitos de calefacción",
      "Instalación de termostatos inteligentes",
      "Asesoramiento en subvenciones Plan Renove"
    ],
    "faqs": [
      {
        "q": "¿Por qué pierde presión mi caldera y cómo puedo restablecerla de forma segura?",
        "a": "La pérdida de presión suele deberse a una fuga de agua en el circuito de calefacción (radiadores o tuberías), a un fallo en la válvula de seguridad o a la pérdida de aire en el vaso de expansión. Para restablecerla en frío, abra lentamente la llave de llenado ubicada bajo la caldera hasta situar el manómetro entre 1,2 y 1,5 bares."
      },
      {
        "q": "¿Qué diferencia hay entre la revisión obligatoria del gas y el mantenimiento de la caldera según el RITE?",
        "a": "La revisión oficial del gas la realiza la distribuidora cada 5 años para verificar el contador y la ausencia de fugas en la instalación común. El mantenimiento de la caldera (según el RITE) es responsabilidad del usuario e implica que un técnico autorizado limpie y revise el aparato y su combustión para asegurar la eficiencia."
      },
      {
        "q": "¿Por qué mi caldera no arranca pero en la pantalla no aparece ningún código de error?",
        "a": "Puede deberse a un fallo de comunicación con el termostato de ambiente (sin pilas o dañado), a que la caldera no detecta la demanda de calefacción por un flujostato defectuoso o a un fusible fundido en la placa de control electrónica. Verificamos la continuidad del circuito de maniobra para identificar el componente roto."
      },
      {
        "q": "¿Cuál es el rango de presión idóneo en frío para el circuito de calefacción de una caldera?",
        "a": "El rango óptimo de presión en frío debe situarse estrictamente entre 1,0 y 1,5 bares. Si la presión es inferior a 0,8 bares, la caldera se bloqueará por falta de presión para evitar daños. Si es superior a 3,0 bares, la válvula de seguridad se activará expulsando agua para despresurizar el circuito."
      },
      {
        "q": "¿Por qué los radiadores están calientes arriba pero fríos por la parte inferior?",
        "a": "Este síntoma suele indicar una acumulación de aire en la parte superior del radiador, lo que impide que el agua caliente ocupe todo el volumen del emisor térmico. Se soluciona purgando el radiador por su válvula de purga hasta que salga solo agua continua. Tras purgar, verifique la presión de la caldera."
      },
      {
        "q": "¿Cómo se purgan los radiadores de agua y con qué frecuencia debe realizarse?",
        "a": "Se debe realizar al menos una vez al año, antes del inicio de la temporada invernal. Con la calefacción apagada y los radiadores fríos, introduzca un destornillador plano o llave de purga en el tornillo del radiador y gírelo hasta que salga el aire atrapado. Vuelva a cerrar cuando salga agua y rellene la presión de la caldera."
      },
      {
        "q": "¿Qué es un vaso de expansión y qué ocurre si se queda sin aire o se rompe su membrana?",
        "a": "Es un depósito esférico con una membrana interna de goma que separa una cámara de nitrógeno y el agua del circuito. Sirve para absorber la dilatación del agua al calentarse. Si se rompe, la presión de la caldera subirá de golpe hasta los 3 bares al encender la calefacción, provocando que gotee agua por la válvula."
      },
      {
        "q": "¿Qué vida útil media tiene una caldera de gas y cuándo compensa cambiarla por una nueva?",
        "a": "La vida útil de una caldera de gas ronda los 12 a 15 años. Compensa cambiarla por una caldera de condensación moderna si las reparaciones son recurrentes y costosas, o si tiene más de 12 años, ya que los nuevos modelos reducen el gasto de combustible hasta un 30% mensual y tienen emisiones contaminantes muy bajas."
      },
      {
        "q": "¿Cómo influye un termostato modulante inteligente (como Tado o Nest) en el consumo de gas?",
        "a": "A diferencia de los termostatos ON/OFF habituales, los modulantes se comunican con la caldera para indicarle la temperatura exacta requerida, permitiendo que la caldera module la potencia de su llama de forma progresiva. Esto reduce las arrancadas bruscas, prolongando la vida del aparato y ahorrando hasta un 15% adicional de gas."
      },
      {
        "q": "¿Por qué sale agua templada o fría cuando abro el grifo pero la calefacción funciona perfectamente?",
        "a": "Es una avería típica provocada por un fallo en la válvula de tres vías, que se queda atascada en posición de calefacción y no desvía el flujo de agua caliente hacia el intercambiador de placas de ACS. También puede ser causado por una calcificación severa del propio intercambiador secundario."
      },
      {
        "q": "¿Qué es el bloque de seguridad o electroválvula de gas y cómo actúa ante una fuga interna?",
        "a": "Es un dispositivo electromecánico de solenoide que mantiene abierta la entrada de gas solo cuando recibe corriente eléctrica de la placa. Si los sensores de la caldera detectan que no hay llama (electrodo de ionización) o que hay un sobrecalentamiento, retiran la corriente al solenoide, cerrando la válvula mecánicamente en milisegundos."
      },
      {
        "q": "¿Qué combustible es más eficiente para un chalet grande en la sierra: gas, gasoil o aerotermia?",
        "a": "Para chalets grandes y aislados con inviernos fríos, la aerotermia con suelo radiante es la solución más eficiente energéticamente a largo plazo. Sin embargo, si la instalación tiene radiadores tradicionales, las calderas de gas de condensación de alta potencia o las calderas de gasoil siguen ofreciendo un alto rendimiento calorífico inmediato."
      },
      {
        "q": "¿Qué mantenimiento especial requiere una caldera de gasoil en comparación con una de gas natural?",
        "a": "Las calderas de gasoil generan muchos más residuos de combustión. Requieren anualmente la limpieza profunda de los pasos de humos del cuerpo de fundición, la sustitución de la boquilla pulverizadora del quemador, la limpieza del prefiltro de gasoil, el reglaje de los electrodos y el análisis de la opacidad de los humos."
      },
      {
        "q": "¿Qué es la condensación en una caldera y por qué necesita una tubería de desagüe permanente?",
        "a": "La condensación es el cambio de estado del vapor de agua de los gases de combustión a líquido al enfriarse en el intercambiador primario. Este líquido (condensados) es ligeramente ácido y debe ser canalizado de forma permanente mediante tuberías de PVC o polipropileno hacia un desagüe de la vivienda para evitar corrosión."
      },
      {
        "q": "¿Cómo puedo solicitar las subvenciones del Plan Renove de Calderas en la Comunidad de Madrid?",
        "a": "Para solicitar el Plan Renove, la sustitución debe realizarse por una caldera de condensación eficiente mediante una empresa instaladora adherida a la campaña. Nos encargamos de tramitar toda la documentación técnica e instalar la caldera de acuerdo con los requisitos legales para que reciba la bonificación correspondiente."
      }
    ]
  },
  {
    "id": "cerrajeria",
    "name": "Cerrajería",
    "title": "Cerrajero Urgente",
    "slugBase": "cerrajero",
    "emoji": "🔑",
    "description": "Apertura de puertas sin romper, cambio de cerraduras, bombines y escudos de seguridad.",
    "longDescription": [
      "La cerrajería técnica orientada a la seguridad física residencial constituye el pilar fundamental para salvaguardar la integridad de los inmuebles y sus ocupantes. Los accesos mecánicos de una edificación sufren un desgaste continuado por fricción mecánica y efectos ambientales adversos en zonas de alta montaña. Una cerradura bloqueada o un bombín desgastado incrementan la vulnerabilidad ante intentos de intrusión no autorizados y provocan situaciones de desamparo al dejar a los usuarios fuera de su hogar.",
      "En el campo de los robos residenciales, los intrusos recurren a técnicas de manipulación no destructivas muy sofisticadas, como el bumping y el impresionismo. El bumping consiste en introducir una llave tallada en posiciones límite y golpearla para alinear los contrapitones del cilindro por efecto de inercia física, permitiendo el giro en segundos. El impresionismo, a su vez, captura las deformaciones de la llave en láminas de cera para duplicarla. Ambas técnicas exigen la actualización de los bombines obsoletos por sistemas tecnológicamente inmunes.",
      "Para contrarrestar estas amenazas, instalamos cilindros de perfil europeo de alta gama con pasadores de acero endurecido y pitones telescópicos multieje. Estos cilindros modernos cuentan con sistemas anti-rotura, que rompen una sección sacrificable programada para evitar la extracción de la cerradura con mordazas, y protección anti-taladro en el rotor. El uso de patentes de llave con copia controlada mediante tarjeta de propiedad garantiza que ningún establecimiento pueda duplicar las llaves sin consentimiento.",
      "Las cerraduras mecánicas se clasifican según sus puntos de anclaje de seguridad. Las cerraduras monopunto son comunes en puertas de interior, pero para la puerta principal recomendamos cerraduras multipunto con 3 o 5 puntos de anclaje equipadas con bulones redondos de acero cementado. La instalación de cerrojos auxiliares con sistemas de bloqueo interno e indicaciones ópticas complementa la seguridad física de los cerramientos, aumentando exponencialmente los tiempos de resistencia ante ataques.",
      "El escudo de protección acorazado es un elemento metálico macizo imprescindible que envuelve la cara exterior del bombín para evitar que sea atacado con herramientas agresivas. Los escudos de seguridad modernos están fabricados en acero al manganeso de alta dureza y fijados con tornillos de acero pasantes desde el interior de la vivienda. Esto impide que los ladrones puedan arrancar el cilindro mediante extractores o taladrar el núcleo directamente.",
      "Trabajamos con las marcas de mayor prestigio internacional de seguridad física y cierres homologados. Nuestro catálogo incluye soluciones avanzadas de fabricantes líderes como Tesa, Fichet, Dormakaba (Kaba), Mul-T-Lock, Cisa, Mauer, Lince, Abus, Yale y MCM. El uso de estos fabricantes de renombre asegura una excelente durabilidad de los resortes internos y un comportamiento óptimo ante intentos de apalancamiento.",
      "En el ámbito de las urgencias de cerrajería de 24 horas, priorizamos los métodos de apertura no invasivos para evitar daños innecesarios en la carpintería. Técnicas especializadas como la apertura por resbalón (en portazos) o el ganzuado técnico son ejecutadas con herramientas de precisión. En casos de rotura interna de mecanismos, nuestros cerrajeros realizan aperturas mecánicas limpias y sustituyen la cerradura en el acto para dejar la vivienda completamente segura antes de finalizar la asistencia."
    ],
    "tasks": [
      "Apertura de puertas urgente 24h (sin destrozos)",
      "Cambio de cerraduras y bombines de seguridad",
      "Instalación de cerrojos anti-bumping",
      "Reparación de cierres metálicos y persianas de local",
      "Apertura de vehículos y cajas fuertes",
      "Instalación de escudos protectores acorazados",
      "Igualamiento y amaestramiento de llaves",
      "Desahucios y lanzamientos judiciales"
    ],
    "faqs": [
      {
        "q": "¿Qué es la técnica del 'bumping' y cómo sé si mi cerradura actual es vulnerable?",
        "a": "El bumping consiste en golpear una llave especial modificada dentro del bombín para alinear los pistones internos por impacto y girar el mecanismo sin dañarlo. Su cerradura es muy vulnerable si el bombín tiene más de 8 años, carece de certificación anti-bumping certificada o la llave es de tipo serreta tradicional."
      },
      {
        "q": "¿Qué diferencia hay entre una puerta blindada y una puerta acorazada en términos de seguridad?",
        "a": "Una puerta blindada es de estructura de madera con un par de planchas de acero finas en su interior, lo que la hace susceptible de ser apalancada. Una puerta acorazada posee estructura, marco y hoja fabricados íntegramente en acero electrocincado, revestida con paneles de madera estéticos, ofreciendo una resistencia al ataque muy superior."
      },
      {
        "q": "Me he dejado las llaves puestas por dentro. ¿Se puede abrir la puerta sin destrozar la cerradura?",
        "a": "Sí. Si la puerta no tiene las vueltas echadas (solo portazo), nuestros cerrajeros utilizan técnicas limpias como el deslizamiento del resbalón con láminas profesionales. Esto permite abrir la puerta en pocos minutos sin causar ningún tipo de rasguño o daño en el marco, la puerta o la cerradura."
      },
      {
        "q": "¿Qué ventajas aporta instalar un cerrojo de seguridad tipo Fac o Lince en mi puerta de entrada?",
        "a": "Añadir un cerrojo de seguridad (especialmente de tipo anti-bumping y con cadena retenedora) introduce un segundo punto de cierre independiente en la puerta. Esto dificulta el apalancamiento, obliga al ladrón a duplicar el tiempo de ataque y ofrece una excelente protección visual disuasoria desde el exterior."
      },
      {
        "q": "¿Qué es una llave incopiable o patente de llave y qué es la tarjeta de propiedad del bombín?",
        "a": "Es una llave con derechos de patente vigentes que impide legal y técnicamente la fabricación de copias de llaves en bruto no autorizadas. Para realizar duplicados, es obligatorio presentar físicamente la tarjeta de propiedad plástica del bombín en un centro técnico autorizado, que validará la autenticidad."
      },
      {
        "q": "¿Cómo protege un escudo protector acorazado el cilindro de mi cerradura frente a ataques violentos?",
        "a": "El escudo acorazado está fabricado de aleaciones de acero al manganeso que resisten el corte con corona, el taladro directo y la extracción. Su forma cónica impide el agarre con mordazas de presión, y se atornilla firmemente con espárragos pasantes desde el interior, protegiendo el núcleo de la cerradura."
      },
      {
        "q": "¿Qué es el amaestramiento o igualamiento de llaves y cuándo es útil para una comunidad o chalet?",
        "a": "El igualamiento consiste en adaptar varios bombines para que funcionen con la misma llave (útil para abrir puerta de entrada, garaje y trastero en un chalet). El amaestramiento permite que una llave maestra abra todos los accesos (ideal para comunidades de vecinos, conserjes o empresas con jerarquías de paso)."
      },
      {
        "q": "Mi llave gira pero la puerta no se abre. ¿Qué pieza interna se ha roto y cómo se repara?",
        "a": "Suele indicar la rotura del embrague o leva del bombín, o la fractura del cuadradillo o engranaje interno del cuerpo de la cerradura (caja de transmisión). Para solucionarlo, debemos realizar la apertura técnica del sistema mediante técnicas específicas y sustituir el componente interno dañado."
      },
      {
        "q": "¿Qué debo hacer si me roban las llaves del coche o de casa para evitar intrusiones?",
        "a": "Debe proceder al cambio de bombín de seguridad de forma inmediata para anular las llaves perdidas. Si su cerradura permite el recodificado, un cerrajero puede adaptar los gorjas o pistones de la cerradura actual para que funcione con llaves nuevas y anule el juego de llaves anterior."
      },
      {
        "q": "¿Qué mantenimiento necesita el bombín de mi puerta para evitar que la llave se atasque?",
        "a": "Nunca se debe aplicar aceite convencional o grasa grasa, ya que atrapan el polvo y obstruyen los pitones. Utilice lubricantes en polvo a base de grafito seco para bombines, introduciendo una pequeña cantidad en la ranura del cilindro e insertando la llave repetidas veces para distribuirlo de forma homogénea."
      },
      {
        "q": "¿En qué consisten las cerraduras invisibles controladas por mando o aplicación móvil?",
        "a": "Son cerraduras electrónicas auxiliares que se instalan en el interior de la puerta y carecen de elementos visibles desde el exterior. Se abren mediante radiofrecuencia con mandos encriptados con código evolutivo anti-copia o bluetooth desde el móvil, impidiendo que el intruso sepa de su existencia."
      },
      {
        "q": "¿Cuánto tiempo tarda un cerrajero de urgencia en llegar a mi vivienda en la Sierra de Madrid?",
        "a": "Gracias a que contamos con cerrajeros distribuidos de forma permanente en varios municipios de la zona norte, al llamar te damos una hora de llegada real y te avisamos si surge un retraso. Estamos operativos para aperturas y urgencias mecánicas las 24 horas del día, todos los días del año."
      },
      {
        "q": "¿Qué es el sistema de doble embrague en un bombín y por qué es altamente recomendable?",
        "a": "Un bombín con doble embrague permite abrir la puerta desde el exterior con su llave incluso si se ha dejado otra llave metida por dentro. Evita quedarse bloqueado accidentalmente por portazos con las llaves puestas y la necesidad de llamar a un cerrajero de urgencia para abrirla en esos casos."
      },
      {
        "q": "¿Cómo se reparan o sustituyen los cierres metálicos y persianas de seguridad de locales comerciales?",
        "a": "Evaluamos el estado de los ejes de torsión, los muelles de compensación y las poleas metálicas. En caso de atasco, sustituimos los muelles destensados o las poleas rotas. Si el motor de eje central ha fallado, cambiamos el motor tubular e instalamos electrofrenos y sistemas de desbloqueo de emergencia manual."
      },
      {
        "q": "¿Qué validez legal tienen vuestras aperturas judiciales y desahucios ante notario?",
        "a": "Nuestras intervenciones en lanzamientos judiciales cumplen escrupulosamente con el protocolo procesal requerido. Acudimos en la fecha y hora indicadas junto a la comisión judicial o procuradores, realizamos la apertura forzosa del inmueble y cambiamos la cerradura entregando el nuevo juego de llaves de inmediato."
      }
    ]
  },
  {
    "id": "persianas",
    "name": "Persianas",
    "title": "Reparación de Persianas",
    "slugBase": "persianista",
    "emoji": "🪟",
    "description": "Reparación de cintas, lamas, motores y tambores de persianas domésticas y comerciales.",
    "longDescription": [
      "Las persianas enrollables domésticas e industriales desempeñan un rol estratégico en la gestión del confort térmico, el control de la radiancia solar y la intimidad de las edificaciones residenciales. Un elemento mecánico de oscurecimiento averiado o desgastado no solo altera el bienestar interior, sino que incide de manera negativa en la demanda energética del inmueble. El mantenimiento especializado de estos sistemas evita la pérdida innecesaria de calefacción a través de los huecos acristalados de las fachadas.",
      "Las persianas se fabrican en diversos materiales adaptados a distintas necesidades operativas y climáticas. Las lamas de PVC son económicas y ligeras, pero pueden volverse quebradizas bajo temperaturas extremas. Las persianas de aluminio extrusionado inyectadas con espuma de poliuretano de alta densidad ofrecen una rigidez estructural y un aislamiento acústico e hidrófugo excepcionales. Asimismo, para locales de pública concurrencia se emplean cierres metálicos de seguridad de varilla o lamas autoblocantes.",
      "Los fallos mecánicos más comunes en los sistemas enrollables residenciales suelen localizarse en los componentes de izado y guiado. El desgaste abrasivo en la cinta o cordón debido al rozamiento en el pasacintas, la rotura de los flejes de sujeción al eje metálico y el desalineamiento lateral de las lamas individuales provocan atascos. Forzar una persiana trabada puede resultar en la deformación irreversible del eje de soporte o en la rotura de los carriles laterales de guiado.",
      "El registro o cajón de la persiana constituye uno de los mayores puntos críticos de pérdida térmica (puente térmico) si carece de un sellado estanco. Para mitigar esta transferencia de temperatura no deseada, realizamos el reacondicionamiento técnico de los cajones mediante la instalación de planchas de aislamiento reflexivo flexible o paneles de poliestireno extruido (XPS). De este modo, evitamos filtraciones de aire frío y corrientes de aire en las habitaciones de la vivienda.",
      "La motorización de persianas antiguas aporta considerables ventajas en términos de ergonomía y conservación del sistema. La instalación de motores tubulares introducidos en el interior del tubo de enrollamiento elimina las fuerzas de tracción bruscas y asimétricas que se aplican manualmente con la cinta. Los motores modernos disponen de reguladores mecánicos o electrónicos de fin de carrera que detienen el movimiento de forma precisa para proteger las lamas de compresiones excesivas.",
      "Utilizamos componentes mecánicos y automatismos de marcas líderes en el sector, como Somfy, Cherubini, Came, Nice, Becker y lamas de alta resistencia a la intemperie de extrusión nacional. Estos componentes garantizan un funcionamiento silencioso, menor consumo eléctrico y una compatibilidad total con instalaciones domóticas inalámbricas (sistemas de control por voz o mediante programadores de horario inteligente).",
      "También reparamos y cambiamos mosquiteras: enrollables, plisadas, correderas y fijas. En la sierra son imprescindibles de mayo a octubre, y casi siempre se pueden arreglar sin cambiarlas enteras: sustituimos la malla rota, el muelle de las enrollables, las guías o los cepillos. Si el marco está doblado o el modelo ya no tiene repuestos, te la hacemos nueva a medida para la ventana o la puerta.",
      "Para los comercios, reparamos y motorizamos persianas de local y cierres metálicos enrollables de gran peso. Realizamos el equilibrado dinámico del conjunto mediante la sustitución de muelles helicoidales fatigados y poleas con rodamientos de bolas desgastados. De esta forma, garantizamos que el motor central no trabaje sobrecargado, previniendo averías eléctricas imprevistas en los momentos de apertura o cierre del negocio comercial."
    ],
    "tasks": [
      "Cambio de cintas, cuerdas y cables",
      "Sustitución de lamas de PVC y aluminio",
      "Reparación de motores de persianas",
      "Arreglo de persianas descolgadas o atascadas",
      "Instalación de persianas nuevas completas",
      "Motorización de persianas antiguas",
      "Cambio de recogedores, poleas y topes",
      "Reparación y cambio de mosquiteras a medida",
      "Mantenimiento de cierres metálicos de comercios"
    ],
    "faqs": [
      {
        "q": "¿Arregláis mosquiteras o hay que cambiarlas enteras?",
        "a": "Casi siempre se pueden arreglar: cambiamos la malla, el muelle de las enrollables, las guías o los cepillos. Solo recomendamos cambiarla entera si el marco está doblado o el modelo ya no tiene repuestos, y en ese caso la hacemos a medida. Te damos el precio antes de hacer nada."
      },
      {
        "q": "¿Qué tipo de mosquitera es mejor para una ventana o una puerta de terraza?",
        "a": "Para ventanas, la enrollable es la más práctica porque se recoge cuando no la usas. Para puertas de terraza o salidas al jardín, la plisada o la corredera, que dejan pasar sin agacharse y aguantan mejor el uso diario. En la visita te enseñamos las opciones y el precio de cada una."
      },
      {
        "q": "¿Por qué mi persiana se sube torcida o se atasca al intentar enrollarla en el tambor?",
        "a": "Suele deberse a la rotura de uno de los tirantes o flejes que sujetan el paño de lamas al eje metálico, a un desalineamiento lateral de las lamas que chocan con las guías, o al desgaste de las poleas del tambor. Al subir, el peso se reparte de forma desigual inclinando y bloqueando la persiana."
      },
      {
        "q": "¿Qué ventajas tienen las lamas de aluminio térmico frente a las tradicionales lamas de PVC?",
        "a": "Las lamas de aluminio están inyectadas con espuma de poliuretano que actúa como aislante térmico y acústico frente al exterior. A diferencia del PVC, no se deforman ni decoloran por la radiación solar directa, son mucho más resistentes frente a granizadas o fuertes vientos, y ofrecen una mayor durabilidad general."
      },
      {
        "q": "¿Es posible cambiar la cinta o cordón deshilachado sin tener que desmontar toda la persiana?",
        "a": "Sí. Para cambiar la cinta, abrimos la tapa del cajón de la persiana, bajamos el paño completamente, bloqueamos el disco del eje y retiramos la cinta vieja del pasacintas y del recogedor inferior. Procedemos a colocar la cinta nueva con la tensión adecuada del muelle helicoidal del recogedor en pocos minutos."
      },
      {
        "q": "¿Qué es una persiana autoblocante de seguridad y cómo funciona para evitar robos?",
        "a": "Es una persiana cuyas lamas de aluminio de extrusión están unidas por perfiles intermedios especiales de bloqueo. Si se intenta levantar la persiana desde el exterior, las lamas rotan y se expanden contra las guías laterales, bloqueando por completo la persiana y evitando el acceso físico indeseado."
      },
      {
        "q": "¿Qué mantenimiento preventivo básico puedo hacerle a mis persianas para prolongar su vida útil?",
        "a": "Recomendamos limpiar periódicamente las lamas con agua y jabón neutro para evitar que el polvo atasque las guías, aspirar los carriles laterales para retirar suciedad y aplicar periódicamente un spray lubricante de silicona seca en las guías y poleas mecánicas del tambor."
      },
      {
        "q": "¿Cómo se calcula la potencia o par motor (en Nm) necesario para motorizar una persiana pesada?",
        "a": "Se calcula multiplicando el peso total del paño de persiana (unos 4-6 kg/m² para aluminio y 10 kg/m² para madera) por el radio del eje de enrollamiento y aplicando un factor de seguridad. Por lo general, un motor de 10 o 15 Nm es ideal para persianas domésticas normales, mientras que cierres pesados requieren más potencia."
      },
      {
        "q": "¿Por qué hace tanto ruido mi persiana al subir o bajar y cómo puedo eliminar los chirridos?",
        "a": "El ruido excesivo es causado por la fricción de las lamas contra las guías metálicas desprovistas de felpudos aislantes, o por la falta de lubricación en los soportes del eje. Se corrige instalando tiras de felpa autoadhesivas en las guías y lubricando los cojinetes metálicos del tambor superior."
      },
      {
        "q": "¿Qué debo hacer si se rompen los tirantes metálicos internos que sujetan el eje de la persiana?",
        "a": "Debe retirar la tapa de registro del tambor y sustituir los tirantes rotos por unos nuevos de acero o cinta reforzada. Es una reparación sencilla pero crucial para evitar que la persiana se descuelgue por completo del eje de enrollamiento y cause daños mayores."
      },
      {
        "q": "¿Cómo afecta un cajón de persiana mal aislado al gasto de calefacción en invierno en la sierra?",
        "a": "Un cajón de persiana sin aislamiento térmico se comporta como una entrada constante de aire frío hacia el interior de la vivienda (puente térmico). Al sellar el cajón con paneles aislantes específicos, se reduce notablemente la pérdida de calor, consiguiendo un ahorro de hasta el 10% en calefacción."
      },
      {
        "q": "¿Se pueden cambiar lamas individuales dañadas por granizo o viento sin sustituir todo el paño?",
        "a": "Sí. Si la persiana es de lamas encajables de PVC o aluminio, abrimos el cajón, extraemos el paño de las guías, deslizamos lateralmente la lama rota para retirarla y colocamos una nueva lama idéntica del mismo fabricante, volviendo a colgar y nivelar el conjunto."
      },
      {
        "q": "¿Qué es un motor de persiana con detección de obstáculos y por qué evita roturas mecánicas?",
        "a": "Es un motor inteligente que incorpora sensores de resistencia. Si detecta un objeto obstaculizando el recorrido de bajada (como una silla o maceta) o si las lamas están bloqueadas por el hielo en las guías, detiene el motor y revierte el giro para evitar que las lamas se doblen o rompan."
      },
      {
        "q": "¿Qué diferencia de precio hay entre motorizar una persiana con cable y una con mando a distancia?",
        "a": "La motorización por cable requiere canalizaciones eléctricas empotradas o canaletas hasta un pulsador de pared, siendo más económica en material pero costosa en instalación. Los motores vía radio reciben la alimentación y se controlan por mando a distancia, facilitando el montaje y la domotización."
      },
      {
        "q": "¿Qué vida útil media tiene una persiana enrollable y un motor tubular instalado profesionalmente?",
        "a": "Una persiana de aluminio térmico de buena calidad dura entre 15 y 20 años en condiciones normales. Los motores tubulares de fabricantes reconocidos como Somfy poseen una vida útil media de 10 a 15 años de uso diario continuo sin precisar mantenimiento interno."
      },
      {
        "q": "¿Cómo solucionáis el bloqueo de un cierre metálico enrollable de un local comercial?",
        "a": "Acudimos con carácter de urgencia. Inspeccionamos el sistema de compensación de muelles (que suele tener espirales rotos), desbloqueamos el electrofreno del motor, alineamos las guías laterales atascadas por golpes y sustituimos las poleas desgastadas para restaurar el movimiento seguro."
      },
      {
        "q": "¿Qué tipos de guías y felpudos aislantes instaláis para mitigar el ruido del viento en la persiana?",
        "a": "Instalamos guías con cámaras de aire y felpas internas de pelo de polipropileno de alta densidad que amortiguan los movimientos oscilatorios del paño causados por las fuertes ráfagas de viento habituales en la sierra de Madrid, reduciendo drásticamente los ruidos molestos por la noche."
      }
    ]
  },
  {
    "id": "climatizacion",
    "name": "Aire Acondicionado",
    "title": "Aire Acondicionado",
    "slugBase": "aire-acondicionado",
    "emoji": "❄️",
    "description": "Instalación, carga de gas, limpieza de filtros y reparación de fugas en splits y conductos.",
    "longDescription": [
      "Los sistemas de aire acondicionado y bombas de calor desempeñan un papel fundamental en la climatización integral de espacios habitables y de trabajo, permitiendo un control exacto de la temperatura, la humedad relativa y la pureza del aire interior. En la actualidad, el diseño térmico de los edificios exige equipos altamente eficientes que minimicen el consumo eléctrico bajo condiciones ambientales extremas. Un equipo de climatización mal mantenido o con fugas mecánicas disminuye drásticamente su eficiencia y puede dañar el compresor de forma definitiva.",
      "La implantación de la tecnología Inverter ha revolucionado la climatización al regular la frecuencia eléctrica del motor del compresor de forma progresiva. A diferencia de los sistemas tradicionales de parada y arranque (ON/OFF), los compresores Inverter adaptan de manera constante su velocidad de rotación para compensar la carga térmica de la estancia. Esto se traduce en una temperatura de confort muy estable, la supresión de picos de consumo de corriente en el arranque y un ahorro energético de hasta el 50% anual.",
      "Existen diferentes tipologías de sistemas adaptados a las características estructurales de cada vivienda o comercio. Los equipos tipo split de pared son los más extendidos por su sencillez de instalación; los sistemas multi-split permiten conectar múltiples unidades interiores a una única unidad exterior condensadora. Por su parte, la climatización por conductos ocultos bajo falso techo, equipada con rejillas de impulsión y retorno zonificadas, ofrece una distribución del aire uniforme e invisible a la vista.",
      "La higiene y el mantenimiento de los intercambiadores térmicos de las unidades interiores resultan vitales para garantizar la calidad del aire y evitar problemas respiratorios. El serpentín evaporador y la bandeja de condensados acumulan humedad residual constante durante el funcionamiento en modo refrigeración. Esto crea un ambiente propicio para el desarrollo de colonias de mohos, bacterias y esporas de hongos que dispersan olores desagradables y reducen la transferencia de calor del equipo.",
      "Los gases refrigerantes utilizados en los ciclos de compresión de vapor han evolucionado para reducir su impacto sobre la capa de ozono y el calentamiento global. Las directivas de la Unión Europea promueven la sustitución del antiguo refrigerante R410A por el gas ecológico R32. Este gas posee un potencial de calentamiento atmosférico (PCA) un 67% inferior, requiere una menor carga por equipo y ofrece un mayor rendimiento térmico en calefacción y refrigeración.",
      "Las pérdidas de gas en los circuitos frigoríficos son averías comunes originadas por vibraciones, corrosión galvánica o defectos en las uniones abocardadas de las tuberías de cobre. Para localizar microfugas en los circuitos de refrigeración, realizamos pruebas de estanqueidad presurizando el sistema con nitrógeno seco a alta presión o empleando detectores electrónicos de gas refrigerante sensibles a fugas inferiores a 3 gramos al año.",
      "Colaboramos y somos instaladores autorizados de las marcas líderes en tecnología de climatización a nivel mundial, como Daikin, Mitsubishi Electric, Fujitsu, Panasonic, Toshiba, LG y Samsung. La instalación correcta de estas marcas, respetando las distancias de seguridad recomendadas para la disipación térmica de las unidades exteriores y el guiado de los desagües por gravedad, asegura la máxima vida útil y el menor nivel sonoro de la instalación."
    ],
    "tasks": [
      "Instalación de aire acondicionado split y conductos",
      "Carga de gas refrigerante con detector de fugas",
      "Mantenimiento preventivo y limpieza de filtros",
      "Reparación de fugas de agua en la unidad interior",
      "Sustitución de compresores y placas electrónicas",
      "Desinfección de equipos contra hongos y bacterias",
      "Traslado de equipos de aire acondicionado",
      "Asesoramiento en eficiencia energética y aerotermia"
    ],
    "faqs": [
      {
        "q": "¿Por qué mi equipo de aire acondicionado huele mal cuando empieza a funcionar en verano?",
        "a": "Se debe a la acumulación de bacterias, levaduras y esporas de moho en el serpentín evaporador y en la bandeja colectora de condensados, que retienen humedad constante. Solucionamos este problema aplicando desinfectantes químicos de grado hospitalario y limpiando en profundidad la bandeja de drenaje."
      },
      {
        "q": "¿Qué es la tecnología Inverter y por qué ahorra energía eléctrica en mi factura mensual?",
        "a": "La tecnología Inverter modula de forma continua la velocidad del compresor para adaptarla a la demanda térmica de la estancia. Evita los arranques y paradas constantes de los sistemas tradicionales, que consumen picos de corriente elevados, reduciendo la factura eléctrica hasta en un 50%."
      },
      {
        "q": "¿Cómo sé si el aire acondicionado ha perdido el gas refrigerante R32 o R410A?",
        "a": "Los síntomas principales son: el equipo echa aire a temperatura ambiente pero no enfría ni calienta, se forma escarcha en las tuberías de cobre de la unidad exterior o en el evaporador interior, o el compresor realiza arranques intermitentes muy cortos. Procedemos a buscar y sellar la fuga antes de rellenar."
      },
      {
        "q": "¿Por qué el agua gotea por la unidad interior del split de pared y cómo se repara el atasco?",
        "a": "Ocurre cuando el conducto de desagüe de condensados (que funciona por gravedad) está obstruido por polvo y lodos acumulados, o la bandeja de condensados está agrietada o desnivelada. Para repararlo, desatascamos el conducto mediante aire comprimido o sondas de limpieza y nivelamos de nuevo el split."
      },
      {
        "q": "¿Qué es la bomba de calor y hasta qué temperatura exterior de invierno sigue siendo eficiente en la sierra?",
        "a": "Es un ciclo de refrigeración reversible que extrae calor del aire exterior y lo transfiere al interior. Las bombas de calor inverter modernas con tecnología de inyección de vapor de marcas líderes siguen siendo muy eficientes incluso a temperaturas exteriores de hasta -15°C en invierno."
      },
      {
        "q": "¿Cómo se realiza una correcta desinfección de hongos y bacterias en el evaporador de un split?",
        "a": "Retiramos los filtros mecánicos y la carcasa exterior plástica. Aplicamos un limpiador espumoso biodegradable de amplio espectro en las aletas de aluminio del serpentín, dejamos actuar 10 minutos y aclaramos con agua a presión. Pulverizamos posteriormente un bactericida-fungicida y ponemos el equipo en modo ventilación."
      },
      {
        "q": "¿Cuál es la temperatura de consigna recomendada para mantener el confort sin disparar el consumo?",
        "a": "En modo refrigeración en verano, la temperatura de consigna ideal se sitúa entre los 24°C y 26°C. Cada grado de descenso por debajo de este rango incrementa el consumo eléctrico de la instalación aproximadamente entre un 7% y un 8%, sometiendo además al compresor a un mayor desgaste."
      },
      {
        "q": "¿Qué diferencia hay entre un sistema de aire acondicionado split y un sistema por conductos zonificado?",
        "a": "El split climatiza una sola estancia mediante una unidad de pared visible. El sistema por conductos climatiza toda la vivienda a través de conductos de fibra de vidrio ocultos en el falso techo. Un sistema zonificado añade rejillas motorizadas termostáticas independientes que regulan el caudal de aire habitación por habitación."
      },
      {
        "q": "¿Por qué hace un ruido excesivo la unidad exterior instalada en la fachada o terraza?",
        "a": "Las causas más comunes son la pérdida de elasticidad de los silentblocks (soportes de goma antivibración) bajo las patas del equipo, un desequilibrio en las aspas del ventilador provocado por suciedad o una holgura mecánica en los anclajes del compresor. Sustituimos los soportes elásticos para silenciarla."
      },
      {
        "q": "¿Es obligatorio que la instalación del equipo de aire acondicionado la realice un instalador certificado?",
        "a": "Sí. Según el Real Decreto 115/2017, la instalación de cualquier equipo que contenga gases fluorados debe ser realizada obligatoriamente por un profesional con carné de manipulador de gases fluorados y contratando a una empresa instaladora autorizada para asegurar la estanqueidad y evitar multas."
      },
      {
        "q": "¿Qué es el COP y el EER (o SCOP y SEER) y cómo determinan la eficiencia energética de un aire?",
        "a": "Son coeficientes de rendimiento. El EER mide el rendimiento en frío y el COP en calor. Sus versiones estacionales (SEER y SCOP) consideran las variaciones de temperatura de todo el año. Cuanto mayores sean estos números (por ejemplo, SEER de 8.5), mayor eficiencia tiene el equipo y menos electricidad consume."
      },
      {
        "q": "¿Qué mantenimiento básico requiere la unidad exterior de aire acondicionado que está a la intemperie?",
        "a": "Se debe limpiar periódicamente la batería de condensación (la rejilla trasera de aluminio) utilizando un cepillo suave o aire soplado para retirar hojas, polvo y pelusas que obstruyen el flujo de aire. Además, verifique periódicamente que el tubo de desagüe no esté bloqueado y los cables eléctricos no estén agrietados por el sol."
      },
      {
        "q": "¿Qué son los filtros purificadores de aire (HEPA, plasma o carbón activo) y cuándo cambiarlos?",
        "a": "Son filtros que retienen micropartículas de polvo, polen, alérgenos y eliminan olores nocivos del flujo de aire recirculado. Los filtros HEPA y de carbón activo se deben sustituir cada 6 o 12 meses (según el uso del equipo), ya que la saturación de partículas obstruye el flujo de aire y reduce el rendimiento."
      },
      {
        "q": "¿Se puede instalar un aire acondicionado en una fachada exterior si hay normativas estéticas del ayuntamiento?",
        "a": "La instalación en fachadas suele estar sujeta a las ordenanzas estéticas del ayuntamiento local y a los estatutos de la comunidad de propietarios. En muchos casos, se requiere instalar las unidades exteriores integradas en terrazas interiores o usar rejillas del mismo color que la fachada para minimizar su impacto visual."
      },
      {
        "q": "¿Qué ocurre si el ventilador de la unidad exterior se bloquea o gira a menos revoluciones?",
        "a": "Si el ventilador exterior falla, no se puede disipar el calor extraído del interior del inmueble. La presión del refrigerante subirá de golpe en el condensador, provocando que los sensores de presión activen la protección electrónica y bloqueen por completo la caldera o split de aire de forma automática."
      }
    ]
  },
  {
    "id": "manitas",
    "name": "Manitas a Domicilio",
    "title": "Manitas a Domicilio",
    "slugBase": "manitas",
    "emoji": "🛠️",
    "description": "Pequeñas reparaciones del hogar: montaje de muebles, colgar cuadros, lámparas y arreglos generales.",
    "longDescription": [
      "El servicio de manitas y reparaciones generales del hogar representa una solución eficaz para resolver esas múltiples pequeñas incidencias domésticas cotidianas que, a pesar de no requerir grandes intervenciones constructivas, demandan conocimientos prácticos específicos y el uso de herramientas profesionales. La acumulación de pequeñas anomalías como grifos que gotean, persianas desalineadas o estanterías inestables desmerece el valor del inmueble y resta bienestar a las familias en su día a día.",
      "Contar con un reparador multioficios con experiencia asegura la resolución de tareas complejas que implican habilidades de carpintería, fontanería básica, cerrajería y electricidad. La correcta ejecución de un trabajo aparentemente sencillo, como taladrar una pared para fijar cargas pesadas, exige el uso de detectores digitales de subsuperficie para evitar perforar canalizaciones ocultas de agua, gas o electricidad, garantizando la seguridad en el hogar.",
      "En el ámbito del equipamiento de interiores, el montaje de mobiliario modular comercial en kit (de marcas populares como IKEA, Leroy Merlin o Conforama) suele constituir una tarea laboriosa y confusa. Nuestros operarios se encargan de ensamblar de forma limpia y precisa armarios empotrados, cómodas, mesas y estanterías complejas. Aseguramos el correcto nivelado de las bisagras cazoleta y el anclaje obligatorio anti-vuelco a la estructura de la pared para seguridad de los más pequeños.",
      "Para trabajos en paramentos y tabiquería, disponemos de una amplia gama de fijaciones mecánicas y químicas adaptadas a cada tipo de superficie, ya sea ladrillo hueco, hormigón armado, yeso laminado (Pladur) o muros de piedra tradicional serrana. Empleamos tacos basculantes de acero para colgar de forma segura soportes articulados de televisores de gran formato, espejos de gran peso, cortinas, estores y accesorios de baño, previniendo caídas accidentales.",
      "El mantenimiento preventivo de juntas de dilatación e impermeabilización higiénica en las zonas húmedas es otra tarea crítica que realizamos con asiduidad. Retiramos la silicona vieja ennegrecida por mohos y hongos en bañeras, encimeras y platos de ducha, aplicando cordones homogéneos de silicona ácida o neutra con aditivos fungicidas de alta calidad. De esta forma, evitamos filtraciones de humedad destructivas hacia las estancias adyacentes.",
      "Las pequeñas intervenciones de carpintería de madera engloban el cepillado inferior de puertas de paso y de entrada que rozan el pavimento debido a deformaciones estructurales por cambios estacionales de humedad, el encolado de sillas y cajones descoyuntados y el ajuste o sustitución de guías correderas metálicas en cajoneras de dormitorios. Estos arreglos devuelven la comodidad funcional al mobiliario de la vivienda de forma inmediata.",
      "Asimismo, prestamos un servicio especializado de adecuación del hogar para personas de la tercera edad o con movilidad reducida. Realizamos la instalación de barras de apoyo y asideros de acero inoxidable en bañeras y pasillos, elevadores de inodoros, rampas de acceso portátiles y la fijación de pavimentos antideslizantes. De esta forma se eliminan barreras arquitectónicas en el aseo y la cocina, incrementando notablemente la autonomía personal."
    ],
    "tasks": [
      "Montaje de muebles (IKEA, Leroy Merlin, etc.)",
      "Colgar cuadros, espejos, cortinas and estores",
      "Instalación de lámparas, apliques y ventiladores de techo",
      "Sellado de bañeras y platos de ducha con silicona",
      "Reparación de persianas y ajuste de puertas",
      "Instalación de soportes para TV y baldas",
      "Arreglo de cisternas y cambio de grifos sencillos",
      "Pequeños arreglos de pintura y tapado de agujeros"
    ],
    "faqs": [
      {
        "q": "¿Qué tipo de trabajos puede resolver un manitas a domicilio en una sola visita?",
        "a": "Un manitas puede abordar en una sola visita una lista variada de pequeñas tareas: colgar cuadros y espejos, montar estanterías y muebles en kit, sustituir enchufes o lámparas, reparar persianas atascadas, cambiar el mecanismo de descarga de una cisterna, ajustar puertas que rozan y sellar la bañera con silicona."
      },
      {
        "q": "¿Cómo os aseguráis de no perforar un cable eléctrico o tubería de agua al taladrar una pared?",
        "a": "Antes de taladrar cualquier superficie, nuestros profesionales utilizan detectores de metales y cables de corriente digitalizados. Estos escáneres detectan con total precisión cables eléctricos activos, tuberías de cobre o montantes metálicos tras tabiques de Pladur, previniendo perforaciones accidentales costosas."
      },
      {
        "q": "¿Qué herramientas profesionales de precisión trae el manitas a mi casa para garantizar un buen acabado?",
        "a": "Nuestros técnicos acuden provistos de maletines con taladros percutores a batería de primeras marcas, niveles láser autonivelantes de 360 grados, atornilladores de precisión con control de par, detectores de tuberías, ingletadoras portátiles y todo tipo de herrajes, tacos y tornillería especializada para cada superficie."
      },
      {
        "q": "¿Podéis ayudarme a montar un armario empotrado o vestidor modular complejo de gran tamaño?",
        "a": "Sí. Somos especialistas en el ensamblaje de grandes estructuras modulares de almacenamiento, como los armarios PAX de IKEA. Nos encargamos del montaje de los cuerpos, la instalación de puertas batientes o correderas, cajones, baldas y, sobre todo, de su perfecto nivelado y fijación segura a la pared."
      },
      {
        "q": "¿Qué tipo de silicona utilizáis para sellar los sanitarios y cuánto tarda en secarse del todo?",
        "a": "Utilizamos silicona neutra o ácida de alta calidad con fungicida antimoho integrado (marca Fischer o Quilosa). Dependiendo de la humedad y la temperatura ambiental, el secado superficial tarda unos 30 minutos, pero requiere un tiempo de curado completo de 24 horas antes de poder utilizar la ducha o bañera con agua."
      },
      {
        "q": "¿Cómo se reparan las puertas de madera de paso que rozan en el suelo por dilatación térmica?",
        "a": "Desmontamos la puerta de sus bisagras. Si el roce es leve, podemos colocar arandelas de latón en los pernios para elevarla unos milímetros. Si el roce es severo o el suelo se ha deformado, cepillamos el borde inferior de la puerta de madera utilizando un cepillo eléctrico de carpintero, retirando el material exacto para que cierre bien."
      },
      {
        "q": "¿Qué tipo de anclajes o tacos son recomendables para colgar cargas pesadas sobre tabiques de cartón-yeso (Pladur)?",
        "a": "Para Pladur utilizamos tacos metálicos de expansión por paraguas (tipo Molly) que reparten el peso en una gran superficie trasera del panel, o tacos basculantes de gravedad para techos. Si la carga es extremadamente pesada (como un termo de agua), localizamos los montantes metálicos internos del tabique con imanes o ultrasonidos."
      },
      {
        "q": "¿Podéis realizar el montaje e instalación de un ventilador de techo de forma segura?",
        "a": "Sí. Evaluamos el tipo de techo (bovedilla de hormigón, escayola o Pladur) para instalar el soporte metálico con las fijaciones adecuadas (tacos de expansión metálicos o anclajes químicos). Realizamos la conexión eléctrica de las líneas de alimentación e instalamos los equilibradores en las aspas para evitar oscilaciones."
      },
      {
        "q": "¿Qué incluye vuestro servicio de instalación de soportes articulados para televisores planos?",
        "a": "Incluye el asesoramiento sobre la altura ideal de visualización, la perforación limpia del tabique con nivelación láser del soporte de acero, la fijación con tacos de gran resistencia adecuados a la pared, el montaje del televisor en el soporte, la conexión de cables y el tendido ordenado mediante canaletas plásticas si se solicita."
      },
      {
        "q": "¿Cómo ayudáis a mejorar la seguridad en el hogar para personas de la tercera edad?",
        "a": "Instalamos asideros ergonómicos y barras de apoyo antideslizantes de acero inoxidable en duchas e inodoros, eliminamos alfombras fijándolas al suelo, instalamos rampas modulares de aluminio, aumentamos la iluminación en zonas de paso con apliques LED automatizados con sensores de movimiento y fijamos estanterías a la pared."
      },
      {
        "q": "¿Hacéis pequeños arreglos de pintura tras humedades localizadas o para tapar agujeros?",
        "a": "Sí, realizamos trabajos de pintura de pequeña envergadura: saneamos paredes tras filtraciones de agua aplicando imprimaciones impermeables antimanchas, tapamos y lijamos agujeros de tacos antiguos y aplicamos pintura plástica del mismo tono en techos de baños, cocinas o paredes individuales."
      },
      {
        "q": "¿Qué coste tiene el desplazamiento y cómo facturáis si hay varias tareas independientes?",
        "a": "En Manzanares y municipios colindantes el desplazamiento es gratuito. Facturamos mediante presupuesto cerrado por tareas completas para evitar sorpresas o por horas con una tarifa base para listas de micro-tareas variadas. Esto permite al cliente agrupar varios arreglos y rentabilizar al máximo la visita."
      },
      {
        "q": "¿Podéis cambiar bombillas halógenas antiguas por focos LED empotrables de bajo consumo?",
        "a": "Sí. Retiramos los focos halógenos y sus transformadores antiguos de corriente alterna, adaptamos el diámetro del hueco del falso techo si es necesario, instalamos los nuevos focos LED con conexión directa a 230V y sustituimos los mecanismos reguladores tradicionales por otros compatibles con tecnología LED."
      },
      {
        "q": "¿Qué tengo que hacer si el mueble que he comprado viene con piezas defectuosas o faltan tornillos?",
        "a": "Nuestros manitas disponen siempre de un stock completo de tornillos, espigas de madera, herrajes de unión y piezas de ferretería habituales. En la mayoría de los casos podemos resolver la falta de tornillería en el momento. Si falta una pieza estructural clave del mueble, le ayudamos a tramitar la reclamación."
      },
      {
        "q": "¿Realizáis ajustes y arreglos en los cajones deslizantes de cocinas que se han salido de sus guías?",
        "a": "Sí. Desmontamos el cajón y las guías metálicas de los laterales del mueble de cocina. Si están dobladas o con los rodamientos rotos, las sustituimos por guías telescópicas nuevas con cierre amortiguado soft-close. Nivelamos todo el conjunto para que el cajón se deslice de forma suave y sin trompicones."
      }
    ]
  },
  {
    "id": "reparaciones-hogar",
    "name": "Reparaciones del Hogar",
    "title": "Reparaciones del Hogar",
    "slugBase": "reparaciones-hogar",
    "emoji": "🏠",
    "description": "Servicio de reparaciones generales y mantenimiento del hogar en la Sierra de Madrid.",
    "longDescription": [
      "El mantenimiento preventivo y correctivo de los elementos constructivos y de habitabilidad del hogar constituye una tarea ineludible para preservar el valor de mercado del inmueble y asegurar un ambiente seguro para los inquilinos. En la Sierra de Madrid, las inclemencias meteorológicas estacionales imponen un castigo severo a los acabados exteriores de los edificios. Las lluvias persistentes y los ciclos de hielo y deshielo aceleran el agrietamiento de morteros, la degradación de soleras y el deterioro de carpinterías de madera.",
      "Las filtraciones de agua por impermeabilizaciones deficientes representan una de las principales patologías de la edificación. Si no se tratan a tiempo, pueden comprometer la armadura de hormigón de forjados y pilares. Nos encargamos de la rehabilitación técnica de cubiertas, terrazas, balcones y azoteas utilizando sistemas modernos de impermeabilización líquida con membranas de poliuretano impermeables, láminas asfálticas elastómeras de gran resistencia y resinas elásticas reforzadas con fibra de vidrio.",
      "Los pavimentos y revestimientos cerámicos de exterior sufren con frecuencia desprendimientos y roturas debido a la congelación del agua filtrada en las juntas de colocación (heladicidad). Para corregirlo, procedemos al levantamiento de las piezas cerámicas agrietadas, el saneado del soporte mecánico y la colocación de nuevas baldosas mediante adhesivos cementosos flexibles tipo C2TES1 de alta adherencia y rejuntado con morteros hidrófugos antimoho de base cementosa.",
      "La carpintería metálica y de PVC también requiere ajustes mecánicos periódicos. Las ventanas oscilobatientes y correderas pueden sufrir desajustes por el peso de los acristalamientos dobles con cámara de aire (tipo Climalit). Esto provoca rozamientos al cerrar y fugas térmicas que incrementan la demanda de calefacción. Nuestros técnicos realizan la alineación de las hojas mediante el ajuste de los herrajes y bisagras de cazoleta, y proceden a la sustitución de burletes de goma desgastados.",
      "La instalación de complementos de seguridad y confort en el hogar engloba la colocación a medida de mosquiteras enrollables o plisadas de aluminio para evitar la entrada de insectos, el montaje de mamparas de ducha de vidrio templado de seguridad con perfiles expansores de estanqueidad y la colocación de barandillas o pasamanos en escaleras. Ejecutamos estos trabajos con total garantía de solidez mecánica y acabados de gran limpieza.",
      "Coordinamos de manera ágil y centralizada a diferentes profesionales técnicos (albañiles, fontaneros, pintores, cerrajeros y electricistas) para acometer pequeñas reformas de actualización de baños o cocinas en plazos mínimos y sin las molestias típicas de las grandes obras. El cliente cuenta con un único interlocutor técnico que planifica las fases del trabajo, optimiza los costes de los materiales y garantiza por escrito la calidad de los acabados de la vivienda.",
      "Ofrecemos un catálogo integral de servicios y contratos de mantenimiento preventivo para propietarios de viviendas individuales, administradores de fincas y segundas residencias que pasan largas temporadas desocupadas en invierno. La inspección periódica de tejados, la limpieza de canalones obstruidos por hojas y la comprobación de los sistemas de fontanería y calefacción antes del invierno son claves para evitar costosas intervenciones urgentes."
    ],
    "tasks": [
      "Pequeñas reparaciones de carpintería y bricolaje",
      "Reparación e instalación de persianas domésticas",
      "Montaje de muebles y estanterías",
      "Sellado de juntas de silicona en cocinas y baños",
      "Instalación de accesorios del hogar (cuadros, cortinas, lámparas)",
      "Mantenimiento básico general de la vivienda"
    ],
    "faqs": [
      {
        "q": "¿En qué consiste exactamente el servicio de reparaciones generales del hogar que ofrecéis?",
        "a": "Es un servicio integral multioficios que abarca pequeñas reformas y reparaciones del hogar: sustitución de azulejos rotos, impermeabilización de terrazas, reparación de persianas, montaje de muebles, colocación de mosquiteras, sellado de juntas sanitarias, instalación de mamparas y arreglos de fontanería y electricidad básica."
      },
      {
        "q": "¿Cómo se soluciona el problema de baldosas de terraza que se agrietan o levantan por el frío del invierno?",
        "a": "Se debe a que el agua de lluvia penetra bajo las juntas y al congelarse se expande, levantando las piezas. Lo reparamos picando la solera dañada, aplicando una membrana impermeabilizante flexible y volviendo a colocar las baldosas con un cemento cola flexible especial para exteriores (clase C2) y rejuntado impermeable."
      },
      {
        "q": "¿Qué métodos de impermeabilización rápida recomendáis para evitar goteras en tejados y terrazas?",
        "a": "Recomendamos el uso de membranas líquidas de poliuretano o poliurea. Al aplicarse en frío de forma líquida, se adaptan a cualquier geometría de terraza o tejado sin juntas de unión, creando una barrera elástica continua 100% impermeable que soporta el tránsito peatonal y las dilataciones por el sol."
      },
      {
        "q": "¿Podéis instalar mamparas de ducha de vidrio templado a medida y asegurar su estanqueidad total?",
        "a": "Sí. Instalamos mamparas de todas las marcas y medidas. Para asegurar la estanqueidad, instalamos perfiles de compensación de aluminio integrados en la pared, burletes magnéticos de cierre hermético y sellamos las juntas exteriores de la mampara exclusivamente con silicona ácida translúcida antimoho."
      },
      {
        "q": "¿Cómo se reparan los agujeros de tacos en paredes de azulejos sin que queden marcas antiestéticas?",
        "a": "Si el azulejo no está roto, limpiamos el interior del agujero, lo rellenamos con masilla epoxi bicomponente de alta resistencia del color del azulejo y pulimos la superficie. Si el azulejo está muy dañado, picamos la pieza individual con cuidado y colocamos una nueva baldosa de repuesto del mismo lote."
      },
      {
        "q": "¿Qué tipo de burletes o aislantes instaláis para mitigar las corrientes de aire frío bajo la puerta principal?",
        "a": "Instalamos burletes de cepillo de aluminio con goma de neopreno flexible ajustables en la parte inferior de la puerta, o burletes de espuma autoadhesivos de silicona de alta recuperación en los marcos laterales de las puertas y ventanas. Esto evita filtraciones de aire frío y mejora el aislamiento acústico de la vivienda."
      },
      {
        "q": "¿Por qué es importante revisar las canalizaciones de agua pluvial y canalones antes de la temporada de otoño?",
        "a": "La caída de hojas secas, nidos de pájaros y nidos de insectos acumula suciedad en los canalones pluviales. Con las primeras lluvias de otoño, las bajantes se atascan y desbordan el agua hacia la fachada o bajo las tejas del alero, originando humedades y goteras severas dentro de la vivienda."
      },
      {
        "q": "¿Hacéis reparaciones en persianas motorizadas que se quedan bloqueadas o no responden al mando?",
        "a": "Sí. Revisamos la instalación eléctrica, el receptor de radio y el motor tubular. Si el motor recibe corriente pero no gira, suele ser por un condensador de arranque agotado o engranajes desgastados, en cuyo caso sustituimos el motor tubular por uno nuevo compatible y ajustamos los fines de carrera de la persiana."
      },
      {
        "q": "¿Cómo se realiza la correcta sustitución y sellado de juntas de silicona deterioradas en encimeras de cocina?",
        "a": "Retiramos físicamente la silicona vieja cortándola con un cúter y aplicando un gel eliminador de residuos de silicona. Limpiamos y desinfectamos la junta con alcohol isopropílico. Una vez seco, aplicamos un cordón continuo de silicona neutra apta para contacto alimentario y lo perfilamos con agua jabonosa para un acabado perfecto."
      },
      {
        "q": "¿Qué materiales de construcción recomendáis para reparaciones exteriores en casas con fachadas de piedra serrana?",
        "a": "Para rejuntar y reparar muros de piedra tradicionales de la sierra, utilizamos morteros de cal hidráulica natural (NHL). A diferencia del cemento tradicional, la cal hidráulica es transpirable, permite que el muro expulse la humedad y posee una elasticidad que absorbe los movimientos del terreno sin agrietarse."
      },
      {
        "q": "¿Podéis instalar mosquiteras a medida en ventanas correderas, abatibles o de tipo buhardilla?",
        "a": "Sí, instalamos todo tipo de mosquiteras de aluminio a medida. Mosquiteras correderas sencillas que encajan en el propio carril de la ventana, mosquiteras enrollables de cajetín superior para ventanas abatibles y mosquiteras plisadas o magnéticas ideales para puertas de terraza o ventanas abuhardilladas tipo Velux."
      },
      {
        "q": "¿Qué ocurre si la avería a reparar requiere permisos municipales o licencias de obras menores?",
        "a": "Para pequeñas reparaciones y mantenimiento de habitabilidad interior no se requiere licencia de obras. Si la intervención implica andamios exteriores o reformas estructurales mayores, le redactamos la memoria técnica necesaria y tramitamos la solicitud de declaración responsable en el ayuntamiento correspondiente."
      },
      {
        "q": "¿Cómo coordináis a varios profesionales (fontanero, electricista, etc.) para terminar un trabajo rápido?",
        "a": "Disponemos de un equipo propio multidisciplinar y un gestor de obras que planifica el calendario de intervención paso a paso. Así evitamos tiempos muertos: por ejemplo, el fontanero realiza el tendido, el electricista el cableado y el albañil el tapiado y alicatado en días consecutivos y coordinados."
      },
      {
        "q": "¿Qué garantías de mano de obra y de materiales ofrecéis para reparaciones no urgentes en el hogar?",
        "a": "Ofrecemos una garantía de 3 meses en todas las reparaciones de mano de obra (conforme a la normativa de la Comunidad de Madrid) y de 3 años en todas las instalaciones y equipos nuevos que suministramos (según la Ley General para la Defensa de los Consumidores y Usuarios vigente en España)."
      },
      {
        "q": "¿Cómo puedo contratar un mantenimiento periódico preventivo para mi vivienda habitual o de alquiler?",
        "a": "Póngase en contacto con nosotros para realizar una primera visita de inspección gratuita. Evaluamos el estado general del inmueble (tejados, caldera, saneamiento, electricidad) y le proponemos un plan de visitas periódicas semestrales o anuales adaptado a sus necesidades y presupuesto para prevenir averías graves."
      }
    ]
  },
  {
    "id": "reformas-integrales",
    "name": "Reformas Integrales",
    "title": "Reformas Integrales",
    "slugBase": "reformas-integrales",
    "emoji": "🏗️",
    "description": "Servicio de reformas integrales de viviendas y chalets en la Sierra de Madrid con diseño, coordinación de oficios y licencias.",
    "longDescription": [
      "Acometer una reforma integral de una vivienda en la Sierra de Madrid es una decisión importante que requiere un alto nivel de planificación técnica y una coordinación impecable de todos los oficios implicados. La climatología invernal de la comarca, con temperaturas extremas y heladas continuas, exige que los aislamientos térmicos, las instalaciones de calefacción y la impermeabilización exterior de la casa se diseñen siguiendo los más estrictos criterios de eficiencia. Una vivienda mal aislada o con humedades estructurales puede suponer costes energéticos desorbitados durante el invierno.",
      "La fase inicial de demolición y desescombro es crítica y debe ejecutarse con total seguridad. Nos encargamos del desmontaje de tabiquería interior, falsos techos, pavimentos y revestimientos antiguos, así como de la gestión y transporte de escombros a vertederos autorizados de la Comunidad de Madrid. Tramitamos de forma directa la colocación de contenedores y las licencias urbanísticas necesarias ante el ayuntamiento de {location}, ya sea mediante Declaración Responsable de obra menor o Proyectos de edificación mayor.",
      "Toda reforma integral de calidad pasa por la renovación completa de las redes de instalaciones invisibles. Sustituimos en su totalidad las antiguas tuberías de plomo, hierro o cobre por modernos sistemas de tuberías multicapa y polietileno reticulado (PEX) para fontanería y calefacción. En el apartado eléctrico, reestructuramos el cableado con conductores libres de halógenos de nula propagación de llama y dimensionamos el nuevo cuadro general (CGMP) para soportar las cargas de electrodomésticos modernos, climatización y puntos de carga de vehículos.",
      "El aislamiento de la envolvente térmica es el pilar del ahorro energético en la sierra. Para ello, instalamos trasdosados de placas de yeso laminado (tipo Pladur) con cámaras de aire rellenas de lana de roca de alta densidad o planchas de poliestireno extruido (XPS). Este tratamiento en techos y muros exteriores actúa como una barrera contra el frío extremo y el calor del verano, reduciendo notablemente la demanda de calefacción de la caldera de condensación o el sistema de aerotermia.",
      "Para los revestimientos y pavimentos de la vivienda, recomendamos la colocación de suelos porcelánicos de gran formato o tarimas flotantes laminadas con clasificación de resistencia AC5 o superior. Estos materiales ofrecen una excelente conductividad térmica (ideal si se instala suelo radiante) y una alta resistencia al desgaste diario. El alicatado de baños y cocinas se ejecuta con adhesivos cementosos flexibles tipo C2, garantizando la durabilidad de las piezas frente a pequeños movimientos estructurales de la casa.",
      "La carpintería interior y exterior es el último elemento clave del aislamiento. Instalamos puertas de paso macizas lacadas y ventanas de aluminio o PVC con rotura de puente térmico (RPT) y doble acristalamiento con cámara de gas argón y tratamiento bajo emisivo (tipo Climalit). Esto evita las condensaciones en los cristales en invierno y las fugas de calor, mejorando el confort acústico e impidiendo la entrada de corrientes de aire frío de la sierra.",
      "Colaboramos estrechamente con arquitectos y aparejadores colegiados de {location} para garantizar que las reformas que implican cambios de distribución, demolición de muros de carga o ampliaciones de volumen cumplan estrictamente con las ordenanzas municipales de edificación. Ofrecemos al cliente una gestión llave en mano, con un único interlocutor que coordina el calendario de albañilería, fontanería, electricidad y acabados, garantizando un presupuesto cerrado por escrito y una entrega en los plazos pactados."
    ],
    "tasks": [
      "Diseño, planificación y gestión de reformas integrales llave en mano",
      "Renovación completa de redes de fontanería, electricidad y saneamiento",
      "Aislamiento térmico y acústico con lana de roca y placas de pladur",
      "Demoliciones seguras, desescombro y tramitación de licencias municipales",
      "Colocación de suelos porcelánicos, microcemento y tarimas flotantes",
      "Carpintería exterior de aluminio/PVC de alta eficiencia con doble vidrio",
      "Pintura decorativa y alisado de paredes con materiales transpirables",
      "Coordinación de oficios bajo la dirección de técnicos titulados"
    ],
    "faqs": [
      {
        "q": "¿Qué trámites y licencias municipales se necesitan para hacer una reforma integral en {location}?",
        "a": "Para reformas interiores que no afectan a la estructura, fachadas o elementos comunes, se suele tramitar una Declaración Responsable de obra menor en el Ayuntamiento de {location}. Si se modifican elementos estructurales (como muros de carga) o se amplía la vivienda, se requiere un Proyecto de Obra Mayor firmado por un arquitecto y visado por su colegio oficial."
      },
      {
        "q": "¿Cuánto tiempo suele tardar la ejecución completa de una reforma integral de vivienda?",
        "a": "El plazo de ejecución depende de los metros cuadrados y la complejidad técnica, pero para un piso o chalet medio de unos 90-120 m² el tiempo estimado oscila entre las 8 y 12 semanas. En nuestro contrato de obra fijamos un calendario detallado por fases y una penalización por retrasos para garantizar el cumplimiento del plazo."
      },
      {
        "q": "¿Cómo se garantiza que la demolición de un tabique no afecte a la estructura del edificio?",
        "a": "Antes de demoler cualquier paramento, nuestro arquitecto o aparejador realiza un estudio estructural para verificar si se trata de un simple tabique divisor o de un muro de carga. Si es un muro de carga o un tabique que ha asumido peso con los años, diseñamos e instalamos un apeo estructural metálico (viga IPN/HEB) calculado para transferir las cargas de forma segura."
      },
      {
        "q": "¿Qué ventajas ofrece instalar calefacción por suelo radiante en una reforma integral en la sierra?",
        "a": "El suelo radiante funciona a baja temperatura (agua a 35-45°C frente a los 70°C de los radiadores convencionales), lo que genera un ahorro energético del 20-30%. Además, distribuye el calor de forma uniforme por radiación desde el suelo, elimina los radiadores visualmente y proporciona un confort excepcional, siendo ideal combinado con aerotermia."
      },
      {
        "q": "¿Qué tipo de aislamiento térmico recomendáis para reformar un chalet de piedra antiguo?",
        "a": "En chalets de piedra tradicionales, donde no se quiere alterar la fachada exterior de granito, aplicamos un aislamiento por el interior mediante trasdosado autoportante de pladur con lana de roca de alta densidad o placas de poliestireno extruido (XPS), incorporando una barrera de vapor para evitar condensaciones internas en invierno."
      },
      {
        "q": "¿Es posible modificar la ubicación de la cocina y los baños a otra zona de la casa?",
        "a": "Sí, es posible, pero está condicionado por la gravedad y la distancia a las bajantes principales de saneamiento. Las tuberías de desagüe de inodoros necesitan una pendiente mínima del 2% y un diámetro de 110 mm. Si la distancia es muy grande, instalamos bombas de evacuación forzada o trituradores sanitarios (tipo Sanitrit) ocultos en los tabiques."
      },
      {
        "q": "¿Qué diferencia hay entre una declaración responsable y una licencia de obra tradicional?",
        "a": "La Declaración Responsable permite iniciar las obras al día siguiente de su presentación y pago de tasas en el Ayuntamiento de {location}, ya que el propietario declara que cumple la normativa bajo su responsabilidad. La licencia tradicional exige que los técnicos municipales revisen y aprueben el proyecto previamente, lo que puede demorar el inicio varios meses."
      },
      {
        "q": "¿Cómo se coordina el trabajo de los diferentes oficios para evitar retrasos e incoherencias?",
        "a": "Contamos con un Jefe de Obra dedicado en {location} que planifica los solapes de los operarios: demoliciones, replanteo de tabiques, tendido de fontanería/electricidad, enyesado, alicatado, montaje de carpintería y acabados. De este modo, cada oficio entra en el momento exacto en que el anterior ha terminado y preparado su zona de trabajo."
      },
      {
        "q": "¿Qué tipo de pintura recomendáis para el acabado final de las paredes tras una reforma?",
        "a": "Recomendamos pinturas plásticas de alta calidad, con base al agua, lavables y con certificación ecológica de bajas emisiones (COVs). En zonas propensas a la condensación o muros de piedra, aplicamos pinturas al silicato o de cal natural, las cuales son transpirables y evitan la proliferación de moho y bacterias de forma natural."
      },
      {
        "q": "¿Cómo se realiza el cambio y renovación de las ventanas para evitar fugas de calefacción?",
        "a": "Retiramos los marcos antiguos de madera o hierro por completo. Colocamos premarcos de aluminio o PVC bien anclados y aislamos el contorno perimetral con espuma de poliuretano de alta densidad y selladores elásticos de poliuretano exteriores. Instalamos ventanas con rotura de puente térmico y vidrios bajo emisivos con gas argón."
      },
      {
        "q": "¿Qué garantías de obra ofrecéis por escrito una vez finalizada la reforma integral?",
        "a": "De acuerdo con la Ley de Ordenación de la Edificación (LOE) en España, ofrecemos 1 año de garantía para defectos de acabado, 3 años para defectos que afecten a la habitabilidad (instalaciones de fontanería, electricidad, humedades) y 10 años para fallos estructurales que comprometan la estabilidad del edificio."
      },
      {
        "q": "¿Cómo gestionáis la recogida y el reciclaje de los escombros de la demolición?",
        "a": "Solicitamos las tasas de contenedores en el Ayuntamiento de {location} y contratamos un servicio homologado de recogida. Los escombros son transportados a plantas de reciclaje autorizadas de la Comunidad de Madrid, donde se clasifican (cerámica, yeso, hormigón, metales) y se nos emite el certificado oficial de gestión de residuos."
      },
      {
        "q": "¿Es necesario cambiar toda la instalación eléctrica si solo quiero reformar la cocina y baños?",
        "a": "Si la instalación tiene más de 25 años o los cables son de hilo rígido antiguo con aislamiento de tela o PVC antiguo sin toma de tierra, la normativa exige su renovación total por seguridad. En cualquier caso, para la cocina y baños es obligatorio instalar líneas independientes con sección adecuada y protecciones diferenciales."
      },
      {
        "q": "¿Qué formas de pago y financiación ofrecéis para las reformas integrales?",
        "a": "Establecemos un calendario de pagos por certificaciones de obra en base a los avances reales (por ejemplo: un 20% al inicio, 30% tras instalaciones y tabiques, 30% tras alicatados y yesos, y el 20% restante a la entrega y conformidad). Colaboramos con entidades financieras locales para ofrecer opciones de financiación a medida."
      },
      {
        "q": "¿Hacéis reformas integrales en locales comerciales y oficinas en la Sierra de Madrid?",
        "a": "Sí, realizamos reformas comerciales adaptadas a normativas de accesibilidad, protección contra incendios y aislamiento acústico. Nos encargamos del proyecto técnico de actividad, la adecuación de las instalaciones eléctricas comerciales e industriales y la tramitación de licencias de apertura express en {location}."
      }
    ],
    "gallery": [
      { "src": "/trabajos/reformas/reforma-salon-suelo-madera.webp", "alt": "Salón reformado con suelo de madera y paredes pintadas" },
      { "src": "/trabajos/reformas/reforma-pared-revestimiento-piedra.webp", "alt": "Pared revestida con porcelánico efecto piedra en la reforma de un salón" },
      { "src": "/trabajos/reformas/reforma-suelo-laminado-iluminacion.webp", "alt": "Estancia reformada con suelo laminado e iluminación nueva" },
      { "src": "/trabajos/reformas/solado-porcelanico-imitacion-madera.webp", "alt": "Suelo porcelánico imitación madera recién colocado en una reforma" },
      { "src": "/trabajos/reformas/reforma-local-diafano.webp", "alt": "Local reformado con tabiquería y falso techo nuevos" },
      { "src": "/trabajos/reformas/reforma-integral-demolicion.webp", "alt": "Reforma integral en fase de demolición y nuevas instalaciones" }
    ]
  },
  {
    "id": "reformas-cocinas",
    "name": "Reformas de Cocinas",
    "title": "Reformas de Cocinas",
    "slugBase": "reformas-cocinas",
    "emoji": "🍳",
    "description": "Servicio de diseño y reforma de cocinas americanas y a medida en la Sierra de Madrid con materiales premium y fontanería certificada.",
    "longDescription": [
      "La cocina se ha convertido en el verdadero núcleo de la vida familiar en los hogares actuales de la Sierra de Madrid. Planificar su reforma requiere conjugar una estética premium con una distribución ergonómica y unas instalaciones técnicas impecables que resistan el uso diario durante décadas. En chalets y pisos de la zona norte de Madrid, las cocinas modernas suelen abrirse hacia el salón (concepto de cocina americana), lo que demanda un tratamiento especial en la extracción de humos y la integración visual de los acabados de carpintería.",
      "El punto de partida para una cocina duradera es la renovación integral de la fontanería y los desagües. En Reparaciones Manzanares sustituimos las antiguas tuberías metálicas por instalaciones de multicapa crimpadas con tomas independientes y llaves de corte individuales para fregadero, lavavajillas y lavadora. Configuramos los desagües con pendientes óptimas de PVC y sifones de registro autolimpiables que evitan retornos de agua y los molestos olores en el fregadero.",
      "Dado que la cocina es la estancia de la vivienda con mayor concentración de consumo eléctrico, diseñamos el cableado y las protecciones siguiendo el Reglamento Electrotécnico (REBT). Instalamos circuitos independientes y separados para el horno y placa de cocción (línea C3 de 6 mm²), lavadora y lavavajillas (líneas C4 de 4 mm²) y enchufes de encimera y luces (líneas C5 de 2,5 mm²). De este modo, se garantiza el uso simultáneo de electrodomésticos de alta potencia sin que salten las protecciones térmicas.",
      "La encimera es la superficie expuesta a mayor desgaste, calor e impactos. Recomendamos la instalación de materiales porcelánicos de última generación como Dekton o Neolith, o superficies de cuarzo compacto de marcas reconocidas como Silestone y Compac. Estos materiales destacan por su nula porosidad, resistencia absoluta al rayado y facilidad de limpieza frente a manchas de ácidos o aceites. Para un estilo más tradicional, el granito natural con tratamientos hidrófugos sigue siendo una opción muy duradera.",
      "El mobiliario de cocina se diseña a medida maximizando la capacidad de almacenamiento mediante muebles altos hasta el techo y cajoneras con guías metálicas de extracción total y sistemas de freno y amortiguación de marcas premium como Blum o Hettich. Los cascos o estructuras de los muebles se fabrican con tableros de alta densidad con tratamientos hidrófugos de alta resistencia para prevenir deformaciones por humedad en las zonas cercanas al fregadero.",
      "El revestimiento de las paredes y el pavimento deben ser fáciles de limpiar y resistentes a grasas. Los azulejos cerámicos rectificados y los suelos porcelánicos antideslizantes Clase 2 son las opciones preferidas por su durabilidad. La iluminación se proyecta de forma dual: tiras de luz LED cálida empotradas bajo los muebles altos para iluminar directamente la encimera de trabajo sin sombras, y focos LED empotrados en el falso techo de escayola para la iluminación general.",
      "Nos encargamos de toda la gestión de la reforma en {location}, desde el diseño y renderizado inicial en 3D para que visualices tu nueva cocina antes de empezar, hasta la demolición de azulejos antiguos, desescombro, trabajos de albañilería, fontanería, electricidad y el montaje final del mobiliario y conexión de electrodomésticos, garantizando un acabado perfecto y un presupuesto cerrado por contrato."
    ],
    "tasks": [
      "Diseño en 3D y reforma integral de cocinas a medida y americanas",
      "Instalación de fontanería y desagües con tuberías multicapa",
      "Renovación eléctrica de potencia según normativa REBT para cocinas",
      "Suministro e instalación de encimeras de Silestone, Dekton y granito",
      "Montaje de muebles de cocina hidrófugos con herrajes Blum",
      "Alicatado de paredes y solado porcelánico antideslizante",
      "Instalación de sistemas de extracción de humos y campanas decorativas",
      "Montaje y conexión de placas, hornos, fregaderos y electrodomésticos"
    ],
    "faqs": [
      {
        "q": "¿Cuáles son las ventajas de una cocina americana abierta al salón y cómo se controlan los olores?",
        "a": "Una cocina americana amplía visualmente el espacio y aporta luminosidad y sociabilidad al hogar. Para evitar que los olores y humos invadan el salón, instalamos campanas extractoras de alta capacidad con motores perimetrales silenciosos y conductos de evacuación de 150 mm sin codos pronunciados, o campanas de recirculación activa con filtros de carbón activo de alta densidad."
      },
      {
        "q": "¿Cuánto tiempo se tarda en realizar la reforma completa de una cocina?",
        "a": "Para una cocina estándar de unos 8-12 m², el plazo de ejecución oscila entre 2 y 3 semanas. Durante la primera semana realizamos la demolición, fontanería, electricidad, yeso y alicatado. En la segunda semana se instala el mobiliario y la encimera, y en los últimos días realizamos las conexiones de electrodomésticos y remates de pintura."
      },
      {
        "q": "¿Qué material es mejor para la encimera de la cocina: Silestone, Dekton o Granito?",
        "a": "El Silestone (cuarzo) es muy estético y resistente a manchas, pero sensible al calor directo extremo. El Dekton (porcelánico) resiste temperaturas extremas, rayado y manchas de forma absoluta, permitiendo apoyar ollas calientes sin problemas. El granito natural ofrece un diseño único y gran dureza, pero requiere sellados periódicos contra la porosidad."
      },
      {
        "q": "¿Es obligatorio cambiar toda la instalación eléctrica al reformar la cocina?",
        "a": "Sí, según la normativa eléctrica española (REBT), al realizar una reforma de cocina es obligatorio actualizar los circuitos a las líneas independientes correspondientes (C3, C4, C5), sustituir los enchufes antiguos por bases con toma de tierra a distancias seguras de las zonas de agua y actualizar las protecciones en el cuadro general."
      },
      {
        "q": "¿Cómo se previene la humedad y el hinchamiento en los muebles bajo el fregadero?",
        "a": "Utilizamos tableros hidrófugos de alta calidad con recubrimiento de melamina de alta presión y cantos termosellados con cola PUR (poliuretano reactivo), que es impermeable. Además, colocamos una bandeja protectora de aluminio o plástico ABS en la base del mueble bajo el fregadero para recoger goteos accidentales de agua."
      },
      {
        "q": "¿Se puede mover la zona de cocción o el fregadero de sitio dentro de la cocina?",
        "a": "Sí, se puede mover. La zona de cocción requiere desviar la toma de corriente de alta potencia y el conducto de extracción. El fregadero se puede desplazar siempre que mantengamos una pendiente mínima de caída hacia la bajante general. Si se traslada a una isla central, pasamos las tuberías y desagües empotrados bajo el pavimento."
      },
      {
        "q": "¿Qué tipo de iluminación es la recomendada para trabajar cómodamente en la encimera?",
        "a": "La mejor opción es instalar tiras de luces LED de tono neutro (4000K) empotradas en perfiles de aluminio bajo los muebles altos. Esto proporciona una luz continua, homogénea y sin sombras sobre la zona de preparación de alimentos. Se complementa con focos LED empotrados en el techo para la iluminación general."
      },
      {
        "q": "¿Cómo se realiza el alicatado de paredes y qué tipo de azulejo es el más duradero?",
        "a": "Aplicamos cemento cola flexible (clase C2) peinado con llana dentada sobre la pared nivelada. El azulejo porcelánico rectificado (con cantos cortados a 90°) es el más duradero e higiénico, ya que permite juntas mínimas de 1,5 mm donde apenas se acumula suciedad, facilitando la limpieza y evitando la aparición de manchas de grasa."
      },
      {
        "q": "¿Podéis encargaros de comprar e integrar los electrodomésticos en los muebles?",
        "a": "Sí. Ofrecemos un servicio llave en mano donde nos encargamos de suministrar, montar e integrar electrodomésticos panelables (lavavajillas, frigoríficos, lavadoras) de marcas de confianza como Bosch, Siemens, Balay o Teka, asegurando que queden perfectamente alineados y enrasados con el diseño del mobiliario."
      },
      {
        "q": "¿Qué tipo de fregadero es mejor instalar: bajo encimera o encastrado superior?",
        "a": "En encimeras de piedra natural, Silestone o Dekton, la mejor opción es el fregadero bajo encimera (pegado por debajo). Esto elimina los bordes superiores, permitiendo limpiar la encimera arrastrando los restos directamente al fregadero de forma higiénica. El fregadero encastrado superior se reserva para encimeras laminadas de madera."
      },
      {
        "q": "¿Qué garantía tiene el mobiliario y la encimera instalados en mi cocina?",
        "a": "Ofrecemos 3 años de garantía en la instalación y mano de obra de montaje. El mobiliario a medida cuenta con una garantía de fábrica contra deformaciones de hasta 5 años, y fabricantes de encimeras como Cosentino (Silestone y Dekton) ofrecen garantías directas al cliente de hasta 25 años registrando el producto."
      },
      {
        "q": "¿Cómo se tramita el permiso de obra para reformar una cocina en {location}?",
        "a": "Al tratarse de una reforma interior sin cambios estructurales, tramitamos una Declaración Responsable de obra menor en el Ayuntamiento de {location}, pagando las tasas correspondientes. Nos encargamos de redactar la memoria descriptiva y de adjuntar el plano de distribución antes y después para su presentación oficial."
      },
      {
        "q": "¿Qué altura deben tener los muebles y la encimera para una ergonomía correcta?",
        "a": "La altura estándar de la encimera oscila entre 88 y 92 cm desde el suelo, adaptada a la estatura del usuario y sumando el zócalo inferior (10-15 cm), la altura del mueble bajo (70-80 cm) y el espesor de la encimera (2-3 cm). Esto permite trabajar con la espalda recta sin forzar los brazos."
      },
      {
        "q": "¿Hacéis reformas de cocinas comerciales para restaurantes en la Sierra de Madrid?",
        "a": "Sí. Realizamos reformas de cocinas industriales adaptadas a normativas higiénico-sanitarias y de seguridad contra incendios, instalando suelos antideslizantes Clase 3 con sumideros de rejilla, paredes alicatadas hasta el techo, campanas extractoras con sistemas de extinción automática de incendios y conductos EI30."
      },
      {
        "q": "¿Se puede instalar una encimera de madera maciza en la cocina y qué mantenimiento tiene?",
        "a": "Sí, aporta gran calidez, pero requiere un mantenimiento continuo. Debe ser madera tratada (roble, haya) y sellada con aceites o barnices hidrófugos de grado alimentario para evitar que absorba agua y bacterias. Requiere lijados y barnizados periódicos y evitar apoyar ollas calientes directamente."
      }
    ]
  },
  {
    "id": "reformas-banos",
    "name": "Reformas de Baños",
    "title": "Reformas de Baños",
    "slugBase": "reformas-banos",
    "emoji": "🛁",
    "description": "Servicio de reforma de baños, cambio de bañera por plato de ducha y fontanería empotrada en la Sierra de Madrid.",
    "longDescription": [
      "La reforma del cuarto de baño es una de las mejoras de habitabilidad más demandadas y rentables en los hogares de la Sierra de Madrid. Con el paso de los años, las instalaciones de agua caliente y saneamiento sufren un desgaste severo que puede derivar en fugas silenciosas y molestas humedades por filtración. En viviendas de cierta antigüedad, la sustitución de las antiguas tuberías de plomo o hierro galvanizado resulta imprescindible para garantizar la salubridad y la seguridad del circuito hidráulico.",
      "El trabajo más solicitado es el cambio de bañera por un plato de ducha extraplano. Este cambio mejora drásticamente la accesibilidad para personas de movilidad reducida y optimiza el espacio útil del baño. Instalamos platos de ducha de resinas minerales antideslizantes (con certificación Clase 3) con acabados texturizados de pizarra que ofrecen una pisada cálida, segura y con pendientes de evacuación de agua óptimas para evitar desbordamientos.",
      "La impermeabilización del vaso de la ducha es la fase técnica más crítica de toda la reforma. En Reparaciones Manzanares aplicamos sistemas de impermeabilización líquida elástica mediante membranas de poliuretano o láminas impermeables flexibles de polietileno adheridas a las paredes y el suelo antes de colocar el azulejo. Esto crea un vaso estanco continuo que impide que la humedad se filtre a los tabiques adyacentes o al techo de la planta inferior de la vivienda.",
      "Sustituimos las tuberías empotradas antiguas por sistemas multicapa aislados térmicamente para evitar pérdidas de calor del agua en invierno. Instalamos griferías empotradas en pared de alta calidad y columnas de ducha termostáticas con sistemas antiquemaduras de marcas líderes como Roca, Grohe o Tres. Las griferías termostáticas regulan de forma automática la mezcla de agua fría y caliente, ahorrando hasta un 40% de agua y energía.",
      "Para ganar espacio visual y facilitar la limpieza diaria, la tendencia actual es la instalación de inodoros suspendidos con cisternas empotradas en la pared de marcas como Geberit. El mecanismo de descarga queda oculto tras un tabique de yeso laminado hidrófugo, dejando visible únicamente el pulsador de descarga de doble flujo de agua. Esto genera una estética limpia, diáfana y moderna en cuartos de baño de reducidas dimensiones.",
      "El solado y alicatado se ejecuta utilizando baldosas porcelánicas antideslizantes de baja porosidad aplicadas con cemento cola flexible especial para ambientes húmedos. La iluminación se diseña combinando focos LED empotrados en el techo con protección contra la humedad (IP65) sobre la zona de la ducha, y espejos de baño retroiluminados LED con sistemas antivaho integrados para evitar la condensación del vapor tras el baño.",
      "Realizamos todo el proceso de reforma en {location} con total limpieza y rapidez (completando la obra en una semana en la mayoría de los casos), encargándonos de la retirada de sanitarios antiguos, desescombro, instalación de nuevas tomas de fontanería, electricidad de seguridad para zonas húmedas, alicatado, y el montaje de la nueva mampara de vidrio templado de seguridad a medida y muebles de baño."
    ],
    "tasks": [
      "Reforma integral de cuartos de baño y aseos a medida",
      "Cambio de bañera por plato de ducha de resina antideslizante Clase 3",
      "Impermeabilización de paredes y suelos de ducha con láminas flexibles",
      "Sustitución de tuberías de plomo o hierro antiguas por multicapa",
      "Instalación de inodoros suspendidos y cisternas empotradas Geberit",
      "Montaje de columnas de ducha termostáticas y griferías empotradas",
      "Alicatado de paredes y colocación de suelos cerámicos antideslizantes",
      "Montaje de mamparas de ducha de vidrio de seguridad y muebles de baño"
    ],
    "faqs": [
      {
        "q": "¿Cuáles son las ventajas de cambiar la bañera por un plato de ducha de resina?",
        "a": "Las ventajas principales son la seguridad (elimina barreras físicas previniendo caídas), la accesibilidad, el ahorro de agua (las duchas consumen hasta un 70% menos de agua que un baño) y la ganancia de espacio útil en el baño. Los platos de resina mineral Clase 3 son extraplanos, antideslizantes y muy fáciles de limpiar al no tener juntas de poro abierto."
      },
      {
        "q": "¿Cuánto tiempo se tarda en reformar un baño completo?",
        "a": "Una reforma integral de un cuarto de baño estándar de unos 4-6 m² se completa en un plazo de 5 a 7 días hábiles. El cambio simple de bañera por plato de ducha con alicatado de la zona afectada se ejecuta en un tiempo récord de solo 24 a 48 horas, reduciendo las molestias al mínimo para los habitantes de la vivienda."
      },
      {
        "q": "¿Cómo se garantiza que no haya goteras ni humedades tras cambiar la ducha?",
        "a": "La clave está en la impermeabilización de las paredes y el suelo antes del alicatado. Limpiamos y saneamos la zona, instalamos una válvula de desagüe de gran caudal con junta elástica y aplicamos una membrana impermeable continua líquida o una lámina geotextil impermeable termosellada en las esquinas y a una altura mínima de 1,80 metros en las paredes de la ducha."
      },
      {
        "q": "¿Qué es un inodoro suspendido y qué ventajas tiene su instalación?",
        "a": "Es un inodoro cuya taza queda suspendida en el aire anclada a una estructura metálica oculta en la pared, donde también se empotra la cisterna. Sus ventajas son estéticas (diseño moderno y diáfano), espaciales (ahorra hasta 10-15 cm de fondo) e higiénicas (permite limpiar el suelo del baño debajo del inodoro de forma cómoda y sin juntas)."
      },
      {
        "q": "¿Cómo se controla la condensación y el vaho en baños sin ventana al exterior?",
        "a": "Instalamos extractores de baño eléctricos silenciosos con compuerta antirretorno conectados al encendido de la luz o controlados por un sensor de humedad (higrostato) que se activa automáticamente al detectar vapor. Además, recomendamos instalar espejos con láminas antivaho traseras que evitan la condensación mediante una resistencia térmica."
      },
      {
        "q": "¿Qué tipo de baldosa es la recomendada para el suelo del baño para evitar resbalones?",
        "a": "La normativa de edificación exige baldosas cerámicas o porcelánicas con un coeficiente de resistencia al deslizamiento Clase 3 (antideslizante alto) para suelos de ducha y Clase 2 para el resto del baño. Estos suelos tienen una textura ligeramente rugosa que proporciona adherencia incluso cuando están mojados o tienen restos de jabón."
      },
      {
        "q": "¿Hacéis reformas de baños sin necesidad de picar ni quitar los azulejos antiguos?",
        "a": "Sí, es posible realizar una reforma sin escombros mediante el revestimiento de los azulejos antiguos con materiales modernos como microcemento o placas decorativas de resina y composite de gran formato que se pegan directamente sobre la cerámica vieja, o aplicando suelos de vinilo click impermeables, ahorrando costes y tiempo."
      },
      {
        "q": "¿Qué tipo de grifería recomendáis para la ducha: monomando o termostática?",
        "a": "Recomendamos la grifería termostática. Cuenta con dos mandos independientes (uno para el caudal y otro para la temperatura exacta en grados). Su cartucho interno regula la mezcla de agua fría y caliente de forma instantánea ante cambios de presión en la casa, ahorrando hasta un 40% de agua al no tener que regular la temperatura manualmente."
      },
      {
        "q": "¿Es necesario pedir algún permiso de obra para cambiar la bañera por plato de ducha en {location}?",
        "a": "Para el cambio de bañera por plato de ducha o reformas de acabados interiores no estructurales en {location}, solo se requiere presentar una Declaración Responsable de obra menor en el Ayuntamiento. Nos encargamos de tramitar este documento adjuntando el presupuesto descriptivo para cumplir con la normativa local."
      },
      {
        "q": "¿Se puede empotrar la grifería de la ducha en la pared de un baño y qué mantenimiento tiene?",
        "a": "Sí, la grifería empotrada es muy estética y limpia. Para su mantenimiento, instalamos cuerpos empotrados de marcas premium que disponen de cartuchos intercambiables accesibles directamente desde el exterior desmontando la placa embellecedora, sin necesidad de tener que picar la pared o los azulejos en caso de avería."
      },
      {
        "q": "¿Qué anchura mínima debe tener una mampara de ducha para evitar que se salga el agua?",
        "a": "Para duchas con plato rectangular y mampara de panel fijo abierto (tipo walk-in), el cristal fijo debe tener una anchura mínima de 90 a 110 cm para garantizar que las salpicaduras no salgan. En platos de ducha más pequeños, se requiere una mampara cerrada con puertas correderas o abatibles con perfiles de goma magnéticos."
      },
      {
        "q": "¿Cómo se realiza el cambio de la bajante de desagüe comunitaria si está deteriorada?",
        "a": "Si detectamos que la bajante comunitaria de fibrocemento (uralita) o PVC antiguo está rota, coordinamos con el administrador de la finca. Como instaladores autorizados, retiramos el tramo dañado (siguiendo protocolos específicos de desamiantado si es uralita) y colocamos un nuevo tramo de PVC insonorizado."
      },
      {
        "q": "¿Qué tipo de muebles de baño soportan mejor la humedad y el vaho continuo?",
        "a": "Recomendamos muebles fabricados con tableros de partículas de alta densidad con cantos aplacados con cola de poliuretano reactivo (PUR) o tableros de contrachapado marino. Los muebles suspendidos (anclados a la pared) son los mejores porque no tocan el suelo mojado y permiten ventilar la base del mueble de forma natural."
      },
      {
        "q": "¿Qué garantía tienen los trabajos de fontanería e impermeabilización del baño?",
        "a": "Nuestras impermeabilizaciones y fontanerías empotradas nuevas tienen una garantía de 3 años ante cualquier filtración o fallo de materiales. La mano de obra de instalación ordinaria cuenta con 3 meses de garantía por escrito, y los sanitarios, mamparas y griferías disponen de la garantía oficial del fabricante de 3 años."
      },
      {
        "q": "¿Hacéis reformas de baños adaptados para personas mayores o con minusvalías en {location}?",
        "a": "Sí, nos especializamos en baños adaptados siguiendo el código de accesibilidad: instalamos platos de ducha a ras de suelo sin escalón, griferías con mandos de palanca gerontológica, asientos de ducha abatibles, barras de apoyo antideslizantes ancladas a la pared e inodoros con alturas especiales para facilitar la transferencia."
      }
    ],
    "gallery": [
      { "src": "/trabajos/banos/reforma-bano-ducha-mueble-suspendido.webp", "alt": "Baño reformado con ducha, mueble suspendido y radiador toallero" },
      { "src": "/trabajos/banos/reforma-bano-mampara-espejo-led.webp", "alt": "Baño reformado con mampara de cristal y espejo con luz LED" },
      { "src": "/trabajos/banos/reforma-bano-banera-suelo-madera.webp", "alt": "Baño reformado con bañera y suelo imitación madera" },
      { "src": "/trabajos/banos/reforma-bano-lavabo-inodoro.webp", "alt": "Baño reformado con mueble de lavabo, espejo e inodoro nuevos" },
      { "src": "/trabajos/banos/reforma-bano-alicatado-en-obra.webp", "alt": "Operarios alicatando las paredes en la reforma de un baño" }
    ]
  }
  ,
  {
    "id": "pintura",
    "name": "Pintura",
    "title": "Pintor a Domicilio",
    "slugBase": "pintor",
    "emoji": "🖌️",
    "description": "Servicio de pintura interior y exterior: habitaciones, fachadas, garajes y locales comerciales. Presupuesto gratis.",
    "longDescription": [
      "La pintura es uno de los trabajos del hogar con mayor impacto visual y uno de los más demandados en la Sierra de Madrid. Tanto en viviendas unifamiliares, chalets y apartamentos como en locales comerciales y comunidades de vecinos, una buena mano de pintura renueva completamente el aspecto del inmueble y lo protege frente a la humedad y las condiciones climatológicas de la sierra.",
      "En Reparaciones Manzanares contamos con pintores profesionales con amplia experiencia en trabajos de interior y exterior. Utilizamos pinturas plásticas, al temple, acrílicas y esmaltes de primeras marcas como Bruguer, Jotun, Valentine y Titanlux, adaptando el producto a cada superficie: paredes de yeso, ladrillo visto, hierro, madera o fachadas de mortero.",
      "Para trabajos en fachadas de chalets y edificios, realizamos una preparación exhaustiva: eliminamos el revestimiento deteriorado, saneamos las grietas con masilla de poliuretano y aplicamos imprimación fijadora antes de las manos de acabado. De esta forma garantizamos una adherencia óptima y una durabilidad superior a 8 años en condiciones normales de exposición.",
      "En interiores, nuestra especialidad incluye el pintado de techos y paredes con pintura plástica mate o satinada, la aplicación de pinturas ecológicas de bajas emisiones para habitaciones infantiles, y el barnizado y lacado de puertas, ventanas y rodapiés. También realizamos efectos decorativos como estuco veneciano y técnicas de esponjado.",
      "Ofrecemos presupuesto gratuito y sin compromiso en el mismo día. Nuestro equipo protege todos los muebles y suelos con plásticos y lonas antes de comenzar, dejando el espacio completamente limpio al finalizar el trabajo."
    ],
    "tasks": [
      "Pintura de habitaciones, salones y zonas comunes",
      "Pintura de fachadas y exteriores de chalets",
      "Pintura de garajes y sótanos con esmalte epoxi",
      "Pintura de locales comerciales y oficinas",
      "Barnizado y lacado de puertas y ventanas",
      "Eliminación de humedades y manchas antes de pintar",
      "Aplicación de gotelé o texturizados",
      "Pintura de comunidades de vecinos"
    ],
    "faqs": [
      {
        "q": "¿Cuánto tiempo se tarda en pintar un piso completo de 80 m²?",
        "a": "Un piso de 80 m² con 3 habitaciones, salón, cocina y 2 baños suele tardar entre 2 y 3 días laborales con un equipo de 2 pintores. Esto incluye la preparación de superficies, imprimación y dos manos de acabado. Los tiempos pueden variar si hay trabajos previos de saneamiento o técnicas decorativas especiales."
      },
      {
        "q": "¿Qué diferencia hay entre pintura mate, satinada y brillante?",
        "a": "La pintura mate absorbe la luz y disimula mejor las imperfecciones, ideal para techos y dormitorios. La satinada tiene un ligero brillo, es más lavable y resistente a la humedad, perfecta para salones y pasillos. La brillante o esmalte es muy resistente al lavado, recomendada para puertas, ventanas y rodapiés."
      },
      {
        "q": "¿Es necesario preparar la pared antes de pintar?",
        "a": "Sí, la preparación es fundamental. Antes de pintar sellamos grietas con masilla, lijamos las zonas irregulares, aplicamos imprimación en superficies porosas o manchadas y protegemos bordes con cinta de carrocero. Sin esta preparación la pintura no adhiere bien y el acabado es deficiente."
      },
      {
        "q": "¿Podéis pintar la fachada de mi chalet en la sierra?",
        "a": "Sí, realizamos trabajos de pintura de fachadas en toda la Sierra de Madrid. Usamos pinturas transpirables y antihumedad especialmente formuladas para soportar las bajas temperaturas y la humedad de la montaña. Antes de pintar saneamos grietas y aplicamos hidrofugante si es necesario."
      },
      {
        "q": "¿Cuántas manos de pintura son necesarias para un buen acabado?",
        "a": "Como mínimo son necesarias 2 manos de pintura de acabado, precedidas de una imprimación. En paredes con manchas de humedad o cambios de color oscuro a claro, puede ser necesaria una mano adicional de sellador para garantizar una cobertura total y uniforme."
      },
      {
        "q": "¿Hacéis presupuestos gratuitos para comunidades de vecinos?",
        "a": "Sí, ofrecemos presupuesto gratuito y sin compromiso para comunidades de propietarios. Visitamos las instalaciones, medimos las superficies a pintar (escaleras, rellanos, garajes y fachadas) y entregamos un presupuesto detallado que puede presentarse en la junta de propietarios para su aprobación."
      }
    ]
  },
  {
    "id": "cerramientos",
    "name": "Cerramientos",
    "title": "Cerramientos de PVC y Aluminio",
    "slugBase": "cerramientos-pvc",
    "emoji": "🪟",
    "description": "Instalación y sustitución de cerramientos de PVC, aluminio y ventanas de alta eficiencia energética. Presupuesto gratis.",
    "longDescription": [
      "Los cerramientos de PVC y aluminio son una de las reformas con mayor retorno de inversión en viviendas de la Sierra de Madrid. La diferencia de temperatura entre el interior calefactado y el exterior puede superar los 20ºC en localidades como Navacerrada, Guadarrama o Cercedilla, lo que hace que unas ventanas antiguas sean responsables directas de pérdidas de calor de hasta el 30% y facturas de calefacción desorbitadas.",
      "En Reparaciones Manzanares trabajamos con fabricantes líderes del sector para ofrecer soluciones de alto rendimiento energético: ventanas y puertas de PVC con perfiles de 5 y 6 cámaras, sistemas de aluminio con rotura de puente térmico (RPT) y acristalamiento doble o triple con gas argón y vidrios bajo emisivos (Low-E). Todos nuestros productos cuentan con certificación CE.",
      "El proceso de instalación incluye la retirada y gestión del cerramiento antiguo, el replanteo y nivelación del nuevo marco, el sellado perimetral con espuma de poliuretano y silicona neutra, y la colocación de herrajes y accesorios. Nuestros instaladores certificados garantizan la estanqueidad al agua y al aire y el cumplimiento del Código Técnico de la Edificación (CTE DB-HE).",
      "También realizamos la instalación de persianas enrollables de aluminio con cajón térmico, contraventanas de lamas, rejas de seguridad, mosquiteras plisadas y enrollables, y sistemas de cierre de terrazas y galerías con cortinas de cristal o techos acristalados correderos.",
      "Ofrecemos visita de medición gratuita y presupuesto detallado en 24 horas. La instalación de ventanas de alta eficiencia energética puede acogerse a deducciones en el IRPF de hasta el 20% y a subvenciones del programa de rehabilitación energética."
    ],
    "tasks": [
      "Sustitución de ventanas antiguas por PVC o aluminio con RPT",
      "Instalación de vidrios dobles y triples con gas argón",
      "Cierre de terrazas y galerías con cortinas de cristal",
      "Instalación de persianas enrollables y contraventanas",
      "Mosquiteras plisadas, enrollables y de aluminio",
      "Rejas de seguridad forjadas y de acero inoxidable",
      "Puertas de entrada y balconeras de alta seguridad",
      "Techos acristalados y pérgolas bioclimáticas"
    ],
    "faqs": [
      {
        "q": "¿Qué diferencia hay entre una ventana de PVC y una de aluminio con rotura de puente térmico?",
        "a": "El PVC tiene de forma inherente una muy baja conductividad térmica gracias a sus múltiples cámaras de aire interiores, lo que lo convierte en un excelente aislante sin tratamientos adicionales. El aluminio con RPT incorpora una barrera de poliamida que interrumpe el puente térmico del metal, ofreciendo un aislamiento comparable al PVC con mayor resistencia mecánica y más opciones estéticas. En la sierra, ambos son excelentes."
      },
      {
        "q": "¿Cuánto se puede ahorrar en la factura de calefacción cambiando las ventanas antiguas?",
        "a": "En viviendas de la Sierra de Madrid con ventanas de aluminio antiguas sin rotura de puente térmico o con vidrio simple, el cambio a ventanas de PVC o aluminio con RPT y vidrio doble bajo emisivo puede suponer un ahorro de entre el 25% y el 40% en la factura anual de calefacción."
      },
      {
        "q": "¿Se necesita licencia de obra para cambiar las ventanas?",
        "a": "En la mayoría de los municipios de la Sierra de Madrid, la sustitución de ventanas por otras del mismo tamaño requiere únicamente una comunicación de obra menor al ayuntamiento, con coste mínimo. Si se modifica el tamaño del hueco o afecta a fachadas protegidas puede necesitarse licencia. Nosotros gestionamos todos los trámites necesarios."
      },
      {
        "q": "¿Es posible cerrar la terraza de mi chalet para ganar espacio habitable en invierno?",
        "a": "Sí, el cierre de terrazas con cortinas de cristal templado o con sistemas de carpintería de aluminio es una de las soluciones más demandadas en la sierra. Permite ampliar los m² útiles de la vivienda durante todo el año. En función del tamaño y el sistema elegido, el precio oscila entre 1.500 y 6.000 €. Ofrecemos visita y presupuesto gratuito."
      },
      {
        "q": "¿Con qué plazo de entrega e instalación trabajan?",
        "a": "El plazo habitual desde la firma del presupuesto hasta la instalación es de 3 a 5 semanas, tiempo necesario para la fabricación a medida de los perfiles y vidrios. La instalación en sí de una vivienda con 8-12 ventanas se realiza en 1 o 2 días laborales."
      },
      {
        "q": "¿Qué garantía tienen los cerramientos instalados?",
        "a": "Todos nuestros cerramientos tienen garantía de 10 años en perfiles y herrajes principales, 5 años en sellados y juntas de estanqueidad, y 2 años en la mano de obra de instalación. Los vidrios están cubiertos por la garantía del fabricante de 5 años."
      }
    ]
  },
  {
    "id": "puertas-garaje",
    "name": "Puertas de Garaje",
    "title": "Puertas de Garaje Automáticas",
    "slugBase": "puertas-garaje",
    "emoji": "🚗",
    "description": "Instalación y reparación de puertas de garaje automáticas, seccionales, basculantes y peatonales. Mandos y motores.",
    "longDescription": [
      "Las puertas de garaje automáticas son uno de los elementos con mayor uso diario en una vivienda unifamiliar o chalet de la Sierra de Madrid. Una puerta que no abre o no cierra correctamente supone un problema de seguridad inmediato para el propietario. Nuestro equipo técnico se desplaza a domicilio para diagnosticar y reparar todo tipo de averías en puertas de garaje, desde un motor bloqueado hasta un muelle de torsión roto.",
      "Las puertas seccionales, formadas por paneles articulados que se elevan en posición horizontal bajo el techo del garaje, son las más demandadas en los chalets modernos de la sierra por su excelente aislamiento térmico y acústico. Las puertas basculantes de una sola hoja son más económicas y habituales en garajes de menor tamaño.",
      "El motor es el corazón del sistema de automatización. Los motores de techo y los motores de brazo deben revisarse periódicamente para garantizar que el freno electromagnético funciona correctamente y que los finales de carrera están bien ajustados.",
      "Instalamos y revisamos fotocélulas de seguridad que detienen y revierten el movimiento de la puerta al detectar la presencia de una persona bajo el dintel. Configuramos la fuerza máxima de cierre del motor para que se detenga al encontrar resistencia.",
      "Programamos mandos nuevos compatibles con las principales marcas del mercado (Came, Nice, Faac, Somfy, Ditec) sin necesidad de sustituir el motor. También instalamos puertas peatonales motorizadas en los accesos secundarios de parcelas y jardines de chalets."
    ],
    "tasks": [
      "Reparación de puertas de garaje seccionales y basculantes",
      "Sustitución y ajuste de muelles de torsión y cables",
      "Instalación de motores automáticos para puertas nuevas",
      "Programación de mandos a distancia y receptores",
      "Revisión y ajuste de fotocélulas de seguridad",
      "Instalación de puertas peatonales motorizadas",
      "Mantenimiento preventivo de automatismos",
      "Sustitución de paneles y guías dañadas"
    ],
    "faqs": [
      {
        "q": "¿Por qué mi puerta de garaje seccional no sube del todo o se queda a medio camino?",
        "a": "Generalmente se debe a un muelle de torsión roto o destensado, a un final de carrera superior mal ajustado en el motor, o a un tramo de guía doblado por un golpe. Acudimos a diagnosticar y reparar la causa exacta del bloqueo."
      },
      {
        "q": "¿Puedo programar el mando de mi puerta de garaje sin llamar a un técnico?",
        "a": "Depende del modelo. Muchos motores permiten la autoprogramación presionando el botón de aprendizaje del receptor durante unos segundos. En sistemas más antiguos o con receptores averiados, la programación requiere acceder al cuadro electrónico."
      },
      {
        "q": "¿Es peligroso cambiar un muelle de torsión de una puerta de garaje uno mismo?",
        "a": "Sí, es muy peligroso. Los muelles de torsión almacenan una enorme cantidad de energía mecánica cuando están tensados y pueden liberarse de forma violenta causando lesiones graves. Es imprescindible que lo realice un técnico especializado."
      },
      {
        "q": "¿Qué mantenimiento preventivo básico debo hacerle a mi puerta de garaje automática?",
        "a": "Lubricar cada 6 meses los carriles de guía, las bisagras y los rodamientos con spray de silicona, revisar el tensado de los cables de acero y comprobar que las fotocélulas funcionan correctamente."
      },
      {
        "q": "¿Cuánto tarda la instalación de una puerta de garaje seccional nueva completa?",
        "a": "La instalación de una puerta seccional completa en un garaje estándar de 2,5 x 2 metros se completa en 4 a 6 horas con nuestro equipo de 2 técnicos. Retiramos la puerta antigua y gestionamos su reciclaje."
      },
      {
        "q": "¿Qué diferencia hay entre una puerta de garaje seccional y una basculante?",
        "a": "La seccional se compone de paneles articulados que se elevan al techo sin ocupar espacio exterior. La basculante es un panel rígido de una pieza que gira hacia afuera al abrir, necesitando un espacio libre delante de al menos 1,5 metros."
      },
      {
        "q": "¿Podéis instalar una puerta de garaje en una apertura de medidas no estándar?",
        "a": "Sí. Trabajamos con fabricantes que producen puertas a medida. Solo necesitamos las medidas exactas del hueco y el espacio disponible para las guías, el muelle y el motor."
      },
      {
        "q": "¿Instaláis también puertas peatonales automáticas para jardines y parcelas?",
        "a": "Sí. Instalamos puertas peatonales de aluminio o PVC con automatismos de brazo articulado para accesos secundarios de jardines y chalets, alargando la vida del motor principal del garaje."
      }
    ],
    "gallery": [
      { "src": "/trabajos/exteriores/puerta-garaje-seccional-negra.webp", "alt": "Garaje con puerta seccional negra y solado exterior nuevo" }
    ]
  },
  {
    "id": "toldos",
    "name": "Toldos y Pérgolas",
    "title": "Instalación y Reparación de Toldos",
    "slugBase": "toldos",
    "emoji": "☀️",
    "description": "Instalación, reparación y motorización de toldos, capotas y pérgolas en la Sierra de Madrid. Presupuesto sin compromiso.",
    "longDescription": [
      "Aunque la Sierra de Madrid es conocida por sus inviernos fríos, la radiación solar directa durante la primavera y el verano hace imprescindible contar con sistemas de protección solar efectivos. Un toldo bien dimensionado no solo proporciona sombra en terrazas y porches, sino que reduce la temperatura interior de la vivienda hasta en 5 grados, suponiendo un ahorro energético considerable en aire acondicionado.",
      "Trabajamos con los principales fabricantes para ofrecer soluciones a medida: toldos de brazo invisible (extensibles) ideales para terrazas sin obstáculos, toldos con cofre que protegen la lona y el mecanismo durante los duros meses de invierno, capotas para ventanas, y toldos verticales o cortavientos, muy demandados en la sierra para cerrar porches y protegerlos de las rachas de viento.",
      "El viento es precisamente el mayor enemigo de los toldos en localidades como Navacerrada, Becerril o Guadarrama. Por ello, recomendamos la instalación de toldos motorizados equipados con sensores climáticos (anemómetros). Estos sistemas detectan automáticamente cuando la velocidad del viento supera el umbral de seguridad y recogen el toldo de forma autónoma, incluso si no hay nadie en casa, evitando roturas en los brazos articulados o desgarros en la tela.",
      "No siempre es necesario instalar un toldo nuevo. Si el mecanismo de su toldo actual (brazos y soportes) está en buenas condiciones pero la tela está descolorida, rota o pasada por el sol y la lluvia, ofrecemos un servicio rápido y económico de cambio de lona. Trabajamos con lonas acrílicas de primera calidad, impermeables y con tratamiento antimoho y protección UV.",
      "Para quienes buscan crear espacios habitables en el exterior durante todo el año, somos especialistas en el diseño e instalación de pérgolas bioclimáticas de aluminio. Sus lamas orientables permiten regular la luz y la ventilación en verano, y se cierran herméticamente en caso de lluvia, convirtiéndose en una extensión perfecta del salón hacia el jardín."
    ],
    "tasks": [
      "Instalación de toldos extensibles, punto recto y cofre",
      "Sustitución y cambio de lonas a medida (acrílicas/PVC)",
      "Motorización de toldos manuales antiguos",
      "Instalación de sensores de viento (anemómetros) y sol",
      "Reparación de brazos articulados y mecanismos atascados",
      "Diseño e instalación de pérgolas bioclimáticas",
      "Toldos verticales y cortavientos para cerramiento de porches"
    ],
    "faqs": [
      {
        "q": "¿Se puede cambiar solo la tela del toldo sin cambiar toda la estructura?",
        "a": "Sí, absolutamente. Si el herraje (brazos y tubo) funciona bien, realizar un cambio de lona es la opción más económica e inteligente. Retiramos la lona vieja, medimos, y colocamos la nueva lona acrílica en el mismo día, dejando el toldo como nuevo."
      },
      {
        "q": "¿Es posible ponerle motor a un toldo de manivela que ya tengo instalado?",
        "a": "Sí. La mayoría de los toldos manuales se pueden motorizar. Introducimos un motor tubular dentro del eje de enrollamiento existente, lo conectamos a la corriente y le entregamos un mando a distancia. Es una reforma rápida que mejora enormemente el confort."
      },
      {
        "q": "¿Qué pasa si me dejo el toldo abierto y hay tormenta o mucho viento en la sierra?",
        "a": "Si el toldo es manual o no tiene sensores, el viento fuerte puede partir los brazos o arrancar los anclajes de la pared. Para evitarlo, instalamos sensores de viento (anemómetros) en los toldos motorizados, que envían una señal de recogida automática en cuanto detectan rachas peligrosas."
      },
      {
        "q": "¿Qué diferencia hay entre un toldo normal y un toldo con cofre?",
        "a": "El toldo con cofre incluye un cajón de aluminio hermético. Cuando el toldo se recoge por completo, tanto la lona como los brazos articulados quedan guardados dentro del cajón. En zonas de montaña, esto es vital para proteger el toldo de la nieve, el hielo y la lluvia durante todo el invierno, duplicando su vida útil."
      },
      {
        "q": "¿Cuánto se tarda en instalar un toldo a medida?",
        "a": "Desde que aceptamos el presupuesto y tomamos medidas exactas, el plazo de fabricación de la estructura y la lona a medida suele ser de 2 a 3 semanas. La instalación en su domicilio se realiza en apenas un par de horas."
      },
      {
        "q": "¿Qué mantenimiento requiere un toldo o pérgola?",
        "a": "Muy poco. Recomendamos no recoger el toldo si la lona está mojada por la lluvia (dejarlo secar primero para evitar moho), lavar la lona una vez al año con agua y jabón neutro (sin máquinas a presión), y revisar anualmente la tornillería de los anclajes a la fachada."
      }
    ],
    "gallery": [
      { "src": "/trabajos/exteriores/pergola-madera-solera.webp", "alt": "Pérgola de madera sobre solera nueva en jardín" },
      { "src": "/trabajos/exteriores/porche-madera-cesped-natural.webp", "alt": "Porche de madera junto a césped natural en jardín" },
      { "src": "/trabajos/exteriores/porche-solado-bajo-terraza.webp", "alt": "Porche solado bajo terraza con canaleta de desagüe" }
    ]
  },
  {
    "id": "tejados",
    "name": "Tejados",
    "title": "Reparación de Tejados y Cubiertas",
    "slugBase": "reparacion-tejados",
    "emoji": "🏠",
    "description": "Reparación de goteras, sustitución de tejas y cambio integral de tejado con panel sándwich imitación teja en chalets de la Sierra de Madrid. Visita y presupuesto gratis.",
    "longDescription": [
      "El tejado es la parte de la vivienda que más sufre en la Sierra de Madrid. Las heladas del invierno, la nieve acumulada en la cubierta, las rachas de viento y los cambios bruscos de temperatura entre el día y la noche rompen tejas, abren juntas y desplazan las piezas de la cumbrera. El resultado son goteras, manchas de humedad en los techos de la planta alta y, con el tiempo, vigas y tableros de madera dañados.",
      "Reparamos todo tipo de averías en tejados de teja, pizarra y panel sándwich de chalets y viviendas unifamiliares: localización y reparación de goteras, sustitución de tejas rotas o desplazadas, recibido de cumbreras y limatesas, sellado de encuentros con chimeneas y paredes, y reparación de canalones y bajantes. Antes de presupuestar subimos a la cubierta, revisamos el estado real del tejado y te enseñamos fotos de lo que hemos encontrado.",
      "Cuando el tejado tiene muchos años, las tejas están porosas o la estructura de debajo ha empezado a ceder, parchear ya no sale a cuenta. En esos casos realizamos el cambio integral del tejado con panel sándwich imitación teja: retiramos la teja antigua, revisamos y sustituimos la madera o los rastreles dañados, y colocamos paneles de chapa con núcleo aislante de poliuretano que imitan la teja árabe tradicional.",
      "El panel sándwich es la solución más demandada en la sierra por tres motivos: pesa mucho menos que la teja cerámica (descarga la estructura del chalet), aísla del frío y del calor desde el primer día y se instala muy rápido, de modo que la vivienda queda cubierta en pocos días. Rematamos cumbreras, aleros, chimeneas y encuentros con piezas específicas del mismo color para que el acabado sea estanco y estético.",
      "También hacemos limpieza de canalones y revisiones preventivas antes del invierno, impermeabilización de terrazas y cubiertas planas, y tejados de porches, garajes y casetas. Todos los trabajos se realizan con línea de vida, arnés y medios de seguridad para trabajos en altura.",
      "La visita de revisión y el presupuesto son gratuitos y sin compromiso. Te entregamos un presupuesto cerrado por escrito, con el detalle de la retirada de escombros y la gestión de residuos incluida, para que no haya sorpresas al final de la obra."
    ],
    "tasks": [
      "Reparación de goteras y filtraciones",
      "Sustitución de tejas rotas o desplazadas",
      "Cambio integral de tejado con panel sándwich imitación teja",
      "Recibido de cumbreras, limatesas y aleros",
      "Sellado de chimeneas y encuentros con paredes",
      "Reparación y limpieza de canalones y bajantes",
      "Impermeabilización de terrazas y cubiertas planas",
      "Tejados de porches, garajes y casetas"
    ],
    "faqs": [
      {
        "q": "¿Qué es el panel sándwich imitación teja y por qué se usa tanto en la sierra?",
        "a": "Es un panel formado por dos chapas de acero lacado con un núcleo aislante de poliuretano, con la cara exterior moldeada y pintada imitando la teja árabe. Pesa mucho menos que la teja cerámica, aísla del frío y del calor y se instala en pocos días, por lo que es ideal para renovar tejados de chalets de la Sierra de Madrid sin cargar la estructura."
      },
      {
        "q": "¿Cuánto cuesta cambiar un tejado por panel sándwich?",
        "a": "Depende de los metros, del estado de la estructura de madera y de los remates (cumbreras, chimeneas, aleros). Como referencia, el cambio integral con retirada de la teja antigua suele moverse entre 50 y 90 € por metro cuadrado. Tras la visita gratuita te damos un presupuesto cerrado por escrito."
      },
      {
        "q": "¿Se puede reparar solo una gotera o hay que cambiar el tejado entero?",
        "a": "En la mayoría de los casos una gotera se soluciona reparando la zona afectada: sustituyendo tejas rotas, recolocando piezas desplazadas o sellando el encuentro con la chimenea. Solo recomendamos el cambio integral cuando las tejas están muy deterioradas, hay goteras en varios puntos o la madera de debajo está dañada."
      },
      {
        "q": "¿Cuánto se tarda en cambiar un tejado completo?",
        "a": "Un tejado de chalet de tamaño medio (100-150 m²) con panel sándwich se renueva normalmente en una o dos semanas, según el estado de la estructura y el tiempo. Trabajamos por zonas para que la vivienda no quede descubierta por la noche ni con riesgo de lluvia."
      },
      {
        "q": "¿Necesito licencia para reparar o cambiar el tejado?",
        "a": "Una reparación puntual suele requerir solo una comunicación de obra menor o declaración responsable en el ayuntamiento. El cambio integral de cubierta puede necesitar licencia según el municipio y si se modifica la estructura. Te indicamos qué trámite corresponde en tu localidad antes de empezar."
      },
      {
        "q": "¿Cada cuánto conviene revisar el tejado?",
        "a": "Recomendamos una revisión al año, idealmente en otoño antes de las primeras heladas y nevadas, y siempre después de un temporal fuerte de viento. Una revisión a tiempo con limpieza de canalones evita goteras y reparaciones mucho más caras."
      }
    ],
    "gallery": [
      { "src": "/trabajos/tejados/tejado-panel-sandwich-retirada-teja-antigua.jpg", "alt": "Retirada de teja antigua y colocación de panel sándwich imitación teja en chalet" },
      { "src": "/trabajos/tejados/tejado-panel-sandwich-colocacion.jpg", "alt": "Operario colocando panel sándwich en el cambio integral de un tejado" },
      { "src": "/trabajos/tejados/tejado-panel-sandwich-remate-chimenea.jpg", "alt": "Remate de chimenea en tejado de panel sándwich imitación teja" },
      { "src": "/trabajos/tejados/tejado-panel-sandwich-cumbrera.jpg", "alt": "Colocación de cumbrera en tejado de panel sándwich" },
      { "src": "/trabajos/tejados/tejado-panel-sandwich-imitacion-teja-terminado.jpg", "alt": "Tejado de panel sándwich imitación teja terminado" },
      { "src": "/trabajos/tejados/cambio-integral-tejado-chalet-terminado.jpg", "alt": "Cambio integral de tejado de chalet terminado con panel sándwich" },
      { "src": "/trabajos/tejados/tejado-pizarra-impermeabilizacion-limahoya.jpg", "alt": "Impermeabilización de limahoya y encuentros en tejado de pizarra" },
      { "src": "/trabajos/tejados/tejado-pizarra-sellado-chimenea.jpg", "alt": "Reparación y sellado de chimenea en tejado de pizarra" },
      { "src": "/trabajos/tejados/tejado-chalet-terminado.webp", "alt": "Chalet con el tejado de teja árabe reparado y terminado" },
      { "src": "/trabajos/tejados/tejado-chalet-blanco-reparacion.webp", "alt": "Operarios reparando el tejado de teja árabe de un chalet" },
      { "src": "/trabajos/tejados/tejado-operario-colocando-teja.webp", "alt": "Operario colocando teja árabe en la cubierta de un chalet" },
      { "src": "/trabajos/tejados/tejado-retirada-teja-antigua.webp", "alt": "Retirada de la teja antigua para rehacer un tejado de teja árabe" },
      { "src": "/trabajos/tejados/tejado-teja-arabe-faldon-reparado.webp", "alt": "Faldón de tejado de teja árabe tras la reparación" },
      { "src": "/trabajos/tejados/tejado-teja-arabe-chalet-con-piscina.webp", "alt": "Tejado de teja árabe revisado y reparado en chalet con piscina" }
    ]
  },
  {
    "id": "radon",
    "name": "Gas Radón",
    "title": "Medición y Mitigación de Gas Radón",
    "slugBase": "gas-radon",
    "emoji": "☢️",
    "description": "Medición profesional de niveles de gas radón y sistemas de mitigación en viviendas y chalets de la Sierra de Madrid.",
    "longDescription": [
      "El gas radón es un gas radiactivo de origen natural, incoloro e inodoro, que se genera por la desintegración del uranio presente en las rocas graníticas del subsuelo. La Sierra de Madrid está clasificada como zona de riesgo medio-alto de radón según el mapa del Consejo de Seguridad Nuclear (CSN), precisamente porque toda la cadena montañosa del Guadarrama se asienta sobre un sustrato de granito y gneis que libera radón de forma continua a la atmósfera.",
      "El radón penetra en el interior de las viviendas a través de grietas en la solera, juntas entre el suelo y la pared, huecos alrededor de tuberías y cables que atraviesan la cimentación, y sumideros o arquetas sin sifón. Al ser más denso que el aire, tiende a acumularse en las estancias más bajas de la vivienda: sótanos, plantas bajas, garajes y bodegas. En chalets unifamiliares con solera directa sobre el terreno, las concentraciones pueden superar ampliamente el nivel de referencia de 300 Bq/m³ establecido por la normativa española.",
      "La exposición prolongada al gas radón es la segunda causa de cáncer de pulmón después del tabaquismo, según la Organización Mundial de la Salud (OMS). No produce síntomas inmediatos ni se detecta sin instrumentación específica, lo que lo convierte en un riesgo silencioso especialmente peligroso en viviendas donde se pasan muchas horas (dormitorios, salones y despachos de teletrabajo). Es un problema de salud pública que afecta a miles de viviendas en la Sierra de Madrid sin que sus propietarios lo sepan.",
      "El primer paso imprescindible es realizar una medición profesional de la concentración de radón en el interior de la vivienda. Utilizamos detectores pasivos de trazas nucleares (CR-39) homologados y calibrados por laboratorios acreditados, que se colocan durante un período mínimo de tres meses en las estancias habitables de la planta baja. También disponemos de monitores electrónicos continuos de radón que proporcionan lecturas en tiempo real para diagnósticos rápidos y comprobaciones post-intervención.",
      "Si la medición confirma niveles superiores a 300 Bq/m³, diseñamos e instalamos el sistema de mitigación más adecuado para cada vivienda. Las soluciones técnicas incluyen: la despresurización del terreno bajo la solera mediante la instalación de un punto de extracción (sumidero activo conectado a un ventilador centrífugo que expulsa el radón al exterior por encima de la cubierta), el sellado de grietas y juntas en la cimentación con resinas epoxi flexibles, la instalación de membranas anti-radón en reformas de solera, y la mejora de la ventilación natural o forzada de las estancias afectadas.",
      "El Código Técnico de la Edificación (CTE), en su Documento Básico de Salubridad (DB-HS6), establece desde 2019 la obligatoriedad de protección frente al radón en edificios de nueva construcción y en rehabilitaciones integrales situados en municipios de zona I y zona II del mapa de radón de España. Numerosos municipios de la Sierra de Madrid están clasificados en estas zonas, incluyendo Manzanares el Real, Cercedilla, Navacerrada, Becerril de la Sierra, Miraflores de la Sierra, El Boalo, Moralzarzal y Guadarrama.",
      "Ofrecemos un servicio integral de diagnóstico, proyecto y ejecución llave en mano. Desde la medición inicial hasta la verificación post-intervención con informe técnico acreditativo. Nuestro objetivo es reducir la concentración de radón por debajo de 300 Bq/m³ (nivel de referencia español) y preferiblemente por debajo de 100 Bq/m³ (recomendación de la OMS). Emitimos certificado de medición que puede ser requerido en operaciones de compraventa de vivienda o por la normativa municipal."
    ],
    "tasks": [
      "Medición profesional de gas radón con detectores homologados",
      "Diagnóstico del nivel de riesgo y vías de entrada del radón",
      "Instalación de sistemas de despresurización del terreno (sumidero activo)",
      "Sellado de grietas, juntas y penetraciones en solera y cimentación",
      "Instalación de membranas anti-radón en reformas de solera",
      "Mejora de ventilación en sótanos y plantas bajas",
      "Verificación post-intervención y emisión de certificado",
      "Asesoramiento sobre normativa CTE DB-HS6"
    ],
    "faqs": [
      {
        "q": "¿Cómo sé si mi casa tiene un problema de gas radón?",
        "a": "Es imposible saberlo sin medir. El radón es invisible, inodoro e insípido. La única forma de conocer la concentración real en tu vivienda es instalar un detector de radón durante un mínimo de 3 meses. Si tu casa está en la Sierra de Madrid, sobre terreno granítico, y especialmente si tiene sótano o planta baja con solera directamente sobre el terreno, la probabilidad de tener niveles elevados es alta."
      },
      {
        "q": "¿A partir de qué nivel de radón debo preocuparme y actuar?",
        "a": "La normativa española (CTE DB-HS6) establece el nivel de referencia en 300 Bq/m³. La OMS recomienda actuar a partir de 100 Bq/m³. Si tu medición supera los 300 Bq/m³ es obligatorio mitigar en edificios sujetos al CTE. Entre 100 y 300 Bq/m³ es muy recomendable actuar, especialmente si hay niños o personas con problemas respiratorios en la vivienda."
      },
      {
        "q": "¿Por qué la Sierra de Madrid tiene más radón que otras zonas?",
        "a": "Porque toda la Sierra de Guadarrama se asienta sobre un macizo de granito y gneis. Estas rocas contienen uranio de forma natural, cuya desintegración radiactiva produce gas radón. El radón se filtra por las fisuras de la roca hacia la superficie y se acumula en el interior de los edificios. Cuanto más granito hay bajo tu casa, mayor es la emisión potencial de radón."
      },
      {
        "q": "¿En qué consiste el sistema de despresurización del terreno para eliminar el radón?",
        "a": "Se practica un orificio a través de la solera de la vivienda hasta alcanzar la capa de grava bajo la cimentación. Se instala un tubo de PVC conectado a un ventilador de bajo consumo que extrae el aire cargado de radón del subsuelo y lo expulsa por encima de la cubierta del edificio, impidiendo que entre en las estancias habitables. Es el sistema más eficaz y puede reducir los niveles de radón entre un 80% y un 99%."
      },
      {
        "q": "¿Cuánto cuesta medir el radón en una vivienda de la Sierra de Madrid?",
        "a": "Una medición profesional con detectores pasivos CR-39 colocados durante 3 meses cuesta entre 80 € y 150 € (incluyendo el análisis del laboratorio acreditado y el informe). Una medición rápida con monitor electrónico continuo durante 48-72 horas tiene un coste de entre 100 € y 200 €. La medición de larga duración es más fiable porque el radón fluctúa con la presión atmosférica y las estaciones."
      },
      {
        "q": "¿Cuánto cuesta instalar un sistema de mitigación de radón?",
        "a": "El coste depende del tipo de vivienda y el sistema elegido. Un sistema de despresurización activa del terreno (sumidero + ventilador + conducto de evacuación) en un chalet unifamiliar cuesta entre 1.500 € y 3.500 €. El sellado de grietas y juntas como medida complementaria añade entre 300 € y 800 €. El consumo eléctrico del ventilador es mínimo, unos 30-50 € al año."
      },
      {
        "q": "¿Necesito un certificado de radón para vender mi casa?",
        "a": "Actualmente en España no es obligatorio presentar un certificado de medición de radón en la compraventa de viviendas, pero la tendencia regulatoria apunta a que lo será en los próximos años, como ya ocurre con el certificado energético. En cualquier caso, cada vez más compradores informados solicitan este dato, especialmente en zonas graníticas como la Sierra de Madrid."
      },
      {
        "q": "¿Puedo ventilar simplemente abriendo ventanas para reducir el radón?",
        "a": "Abrir ventanas reduce temporalmente la concentración de radón, pero no es una solución viable a largo plazo porque en invierno las temperaturas de la sierra hacen imposible mantener las ventanas abiertas. Además, al cerrarlas, los niveles vuelven a subir en pocas horas. Los sistemas de mitigación activa funcionan de forma continua y automática sin necesidad de ventilar manualmente ni perder calefacción."
      }
    ]
  }
];
// Helper to slugify names (e.g. "Colmenar Viejo" -> "colmenar-viejo")
export function slugify(text: string) {
  return text
    .toString()
    .toLowerCase()
    .normalize('NFD') // split accented characters
    .replace(/[\u0300-\u036f]/g, '') // remove accents
    .replace(/\s+/g, '-') // replace spaces with hyphens
    .replace(/[^\w\-]+/g, '') // remove non-word chars
    .replace(/\-\-+/g, '-') // replace multiple hyphens
    .replace(/^-+/, '') // trim start
    .replace(/-+$/, ''); // trim end
}

