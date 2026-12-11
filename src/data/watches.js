import heroTourbillon from '../assets/images/hero-tourbillon.jpg';
import watchAurelia from '../assets/images/watch-automatic-aurelia.jpg';
import watchSkeleton from '../assets/images/watch-skeleton-calibre.jpg';
import watchTourbillon from '../assets/images/watch-tourbillon-souverain.jpg';
import watchChronograph from '../assets/images/watch-chronograph-valkyrie.jpg';
import watchNocturne from '../assets/images/watch-limited-nocturne.jpg';
import watchSolaris from '../assets/images/watch-automatic-solaris.jpg';
import watchMonolith from '../assets/images/watch-monolith-steel.jpg';
import watchSkeletonObsidian from '../assets/images/watch-skeleton-obsidian.jpg';
import watchChronoEmerald from '../assets/images/watch-chrono-emerald.jpg';
import watchLimitedMoonphase from '../assets/images/watch-limited-moonphase.jpg';
import detailMovement from '../assets/images/detail-movement-macro.jpg';
import detailAtelier from '../assets/images/detail-atelier-craft.jpg';

export const WATCHES = [
  {
    id: 'vc-tourbillon-x1',
    slug: 'souverain-tourbillon-x1',
    name: 'Souverain Tourbillon X\u20111',
    reference: 'REF. VC-01.TI.AU',
    collectionId: 'tourbillon',
    collectionName: 'Tourbillon',
    price: 148000,
    featured: true,
    badge: 'Pieza Insignia de Atelier',
    material: 'Titanio Grado 5 y Oro Champagne 18k',
    materialCategory: 'Titanio',
    movement: 'Calibre VC-01 Tourbillon Volante',
    movementType: 'Tourbillon Volante Manual',
    diameter: '41,5 mm',
    thickness: '9,4 mm',
    waterResistance: '50 m / 5 ATM',
    powerReserve: '78 Horas',
    frequency: '28.800 alt/h (4 Hz)',
    jewels: '33 Rubíes',
    availability: 'Disponible bajo Asignación',
    stockCount: 2,
    image: heroTourbillon,
    gallery: [
      {
        src: heroTourbillon,
        label: 'Perfil Arquitectónico Frontal',
        caption: 'Caja octogonal en titanio grado 5 con bisel biselado en oro champagne satinado.',
      },
      {
        src: detailMovement,
        label: 'Macro del Calibre VC-01',
        caption: 'Puentes en rutenio oscuro con Côtes de Genève biselados a mano y tren de engranajes dorado.',
      },
      {
        src: detailAtelier,
        label: 'Ensamblaje en Ginebra',
        caption: 'Cada jaula de tourbillon volante requiere 42 horas de pulido manual por un solo maestro relojero.',
      },
    ],
    shortDescription:
      'Tourbillon volante calado que une arquitectura en titanio grado 5 cepillado con cálidos biseles en oro 18k.',
    description:
      'El Souverain Tourbillon X‑1 es la expresión más pura del lenguaje horológico contemporáneo de Maison Valencourt. Alojado en una caja octogonal escultórica de 41,5 mm en titanio grado 5 con biseles de oro sólido 18k, su Calibre VC-01 suspendido revela una jaula de tourbillon volante de 60 segundos a las seis en punto.',
    storytelling: {
      inspiration:
        'Concebido como un puente arquitectónico entre la ingeniería alpina de precisión y el modernismo escultórico, el X‑1 elimina todo plano superfluo para que la luz atraviese libremente los puentes biselados y el cristal de zafiro.',
      engineering:
        'Con un peso de solo 0,29 gramos, la jaula de tourbillon en titanio oscila a 4 Hz mientras un doble barrilete ofrece 78 horas de par lineal, manteniendo una precisión cronométrica de -1/+2 segundos diarios.',
      craftsmanship:
        'Cada ángulo interior se bisela manualmente con madera de genciana y pasta de diamante en nuestro taller de Ginebra: más de 180 horas de acabado artesanal visibles a través del cristal de zafiro antirreflejos.',
    },
  },
  {
    id: 'vc-monolith-40',
    slug: 'monolith-noir-40',
    name: 'Monolith Noir 40',
    reference: 'REF. VC-12.ST.BK',
    collectionId: 'automatic-watches',
    collectionName: 'Relojes Automáticos',
    price: 24500,
    featured: true,
    badge: 'Edición Insignia',
    material: 'Acero 904L Gunmetal Cepillado',
    materialCategory: 'Acero',
    movement: 'Calibre VC-12 Automático',
    movementType: 'Automático de Cuerda Bidireccional',
    diameter: '40,0 mm',
    thickness: '8,6 mm',
    waterResistance: '100 m / 10 ATM',
    powerReserve: '72 Horas',
    frequency: '28.800 alt/h (4 Hz)',
    jewels: '29 Rubíes',
    availability: 'En Stock — Envío Asegurado en 24 h',
    stockCount: 5,
    image: watchMonolith,
    gallery: [
      {
        src: watchMonolith,
        label: 'Esfera Gunmetal Rayos de Sol',
        caption: 'Acero 904L cepillado monocromático con esfera radial en grafito e índices bastón biselados.',
      },
      {
        src: detailMovement,
        label: 'Arquitectura Calibre VC-12',
        caption: 'Rotor bidireccional de tungsteno que alimenta dos barriletes para 72 horas de autonomía.',
      },
      {
        src: detailAtelier,
        label: 'Regulado en Cinco Posiciones',
        caption: 'Ajustado individualmente en nuestro observatorio de Ginebra antes de su certificación.',
      },
    ],
    shortDescription:
      'Minimalismo monolítico forjado en acero 904L gunmetal cepillado con esfera radial obsidiana.',
    description:
      'Reducido a la pureza horológica absoluta, el Monolith Noir 40 equilibra superficies nítidas en acero satinado con una hipnótica esfera radial en grafito oscuro. Impulsado por nuestro fiable Calibre VC-12, cada segundo avanza con una fluidez silenciosa.',
    storytelling: {
      inspiration:
        'Inspirado en la disciplina serena de la arquitectura brutalista y el reflejo lunar sobre el lago Lemán, donde la sobriedad amplifica cada microdestello sobre el acero.',
      engineering:
        'Un volante libre en Glucydur acoplado a una espiral antimagnética de silicio garantiza una estabilidad inquebrantable frente a cambios térmicos y campos magnéticos.',
      craftsmanship:
        'El cepillado satinado vertical y los biseles pulidos a espejo fluyen sin interrupción desde las asas de la caja hasta cada eslabón individual del brazalete integrado en acero 904L.',
    },
  },
  {
    id: 'vc-skeleton-x09',
    slug: 'calibre-x09-openworked',
    name: 'Calibre X\u201109 Openworked',
    reference: 'REF. VC-09.TI.SK',
    collectionId: 'skeleton-watches',
    collectionName: 'Relojes Esqueleto',
    price: 68900,
    featured: true,
    badge: 'Alta Relojería',
    material: 'Titanio Grado 5 Satinado',
    materialCategory: 'Titanio',
    movement: 'Calibre VC-09 Esqueleto Doble Volante',
    movementType: 'Automático Calado',
    diameter: '41,0 mm',
    thickness: '9,1 mm',
    waterResistance: '50 m / 5 ATM',
    powerReserve: '70 Horas',
    frequency: '21.600 alt/h (3 Hz)',
    jewels: '36 Rubíes',
    availability: 'En Stock — Lote Limitado',
    stockCount: 3,
    image: watchSkeleton,
    gallery: [
      {
        src: watchSkeleton,
        label: 'Celosía de Titanio Calada',
        caption: 'Puentes geométricos en antracita que enmarcan el barrilete dorado y el órgano regulador.',
      },
      {
        src: detailMovement,
        label: 'Tren de Engranajes Expuesto',
        caption: 'Radios calados biselados a mano que revelan pivotes de rubí y ruedas doradas.',
      },
      {
        src: detailAtelier,
        label: 'Biselado Artesanal',
        caption: 'Más de 65 ángulos interiores de puentes terminados a mano en Ginebra.',
      },
    ],
    shortDescription:
      'Calibre esqueleto arquitectónico suspendido dentro de una caja integrada de titanio grado 5 satinado.',
    description:
      'El Calibre X‑09 Openworked transforma la ingeniería mecánica en escultura cinética. Fresado en titanio grado 5 sólido, sus puentes geométricos simétricos exponen el volante oscilante, los cojinetes de rubí y el barrilete directamente desde la esfera.',
    storytelling: {
      inspiration:
        'Nacido de las estructuras reticulares aeroespaciales y los puentes colgantes modernos, donde eliminar masa revela la verdadera fuerza estructural y belleza visual.',
      engineering:
        'El análisis por elementos finitos permitió retirar el 62 % del material de la platina aumentando a la vez la rigidez torsional frente a impactos de hasta 5.000 G.',
      craftsmanship:
        'Cada puente recibe un tratamiento galvánico NAC en antracita oscura contrastado con ruedas cepilladas, creando una profundidad cautivadora desde cualquier ángulo.',
    },
  },
  {
    id: 'vc-aurelia-39',
    slug: 'aurelia-perpetual-39',
    name: 'Aurelia Perpetual 39',
    reference: 'REF. VC-04.AU.BK',
    collectionId: 'automatic-watches',
    collectionName: 'Relojes Automáticos',
    price: 38400,
    featured: true,
    badge: 'Clásico de Atelier',
    material: 'Oro Champagne 18k',
    materialCategory: 'Oro 18k',
    movement: 'Calibre VC-04 Automático Ultrafino',
    movementType: 'Automático con Micro-Rotor',
    diameter: '39,0 mm',
    thickness: '7,4 mm',
    waterResistance: '30 m / 3 ATM',
    powerReserve: '68 Horas',
    frequency: '28.800 alt/h (4 Hz)',
    jewels: '31 Rubíes',
    availability: 'En Stock — Envío Asegurado en 24 h',
    stockCount: 4,
    image: watchAurelia,
    gallery: [
      {
        src: watchAurelia,
        label: 'Perfil de Vestir en Oro 18k',
        caption: 'Caja satinada en oro 18k acompañada de una esfera lacada en obsidiana rayos de sol.',
      },
      {
        src: detailMovement,
        label: 'Calibre Ultrafino VC-04',
        caption: 'Movimiento de solo 3,2 mm decorado con perlado circular y Côtes de Genève.',
      },
      {
        src: detailAtelier,
        label: 'Correa de Aligátor Cosida a Mano',
        caption: 'Piel obsidiana mate flexible con cierre desplegable en oro sólido 18k.',
      },
    ],
    shortDescription:
      'Reloj de vestir ultrafino en oro 18k que combina una esfera obsidiana profunda con agujas dauphine facetadas.',
    description:
      'Elegancia atemporal destilada en 7,4 milímetros. El Aurelia Perpetual 39 une el cálido oro 18k con una esfera obsidiana rayos de sol, índices aplicados en oro macizo y una discreta ventana de fecha enmarcada a las seis.',
    storytelling: {
      inspiration:
        'Un homenaje a los cronómetros de gala ginebrinos de mediados del siglo XX, reproporcionado con asas más afiladas y contrastes satinados contemporáneos.',
      engineering:
        'Un micro-rotor descentrado en oro macizo de 22k se integra al ras de los puentes del movimiento, eliminando grosor mientras ofrece 68 horas de reserva continua.',
      craftsmanship:
        'Las agujas dauphine están talladas con diamante en dos facetas para capturar incluso la luz más tenue sobre la esfera negra lacada.',
    },
  },
  {
    id: 'vc-valkyrie-chrono',
    slug: 'valkyrie-rattrapante',
    name: 'Valkyrie Rattrapante',
    reference: 'REF. VC-77.CE.TI',
    collectionId: 'chronograph',
    collectionName: 'Cronógrafo',
    price: 54200,
    featured: true,
    badge: 'Cronómetro Certificado',
    material: 'Cerámica Negra y Titanio Cepillado',
    materialCategory: 'Cerámica',
    movement: 'Calibre VC-77 Cronógrafo Rattrapante',
    movementType: 'Cronógrafo Automático Rueda de Pilares',
    diameter: '42,0 mm',
    thickness: '11,2 mm',
    waterResistance: '100 m / 10 ATM',
    powerReserve: '65 Horas',
    frequency: '36.000 alt/h (5 Hz)',
    jewels: '39 Rubíes',
    availability: 'En Stock — Envío Asegurado en 24 h',
    stockCount: 3,
    image: watchChronograph,
    gallery: [
      {
        src: watchChronograph,
        label: 'Esfera Tri-Compax de Alta Precisión',
        caption: 'Bisel taquimétrico en cerámica mate con tres subesferas concéntricas enmarcadas en oro 18k.',
      },
      {
        src: detailMovement,
        label: 'Calibre 5 Hz con Rueda de Pilares',
        caption: 'El acoplamiento por embrague vertical elimina cualquier salto de la aguja al activar el cronógrafo.',
      },
      {
        src: detailAtelier,
        label: 'Calibración de Pulsadores',
        caption: 'Pulsadores dobles en titanio calibrados para una respuesta mecánica nítida y precisa.',
      },
    ],
    shortDescription:
      'Cronógrafo de alta frecuencia de 5 Hz con rueda de pilares en cerámica mate y subesferas perfiladas.',
    description:
      'Diseñado para el cronometraje de resistencia y los coleccionistas exigentes, el Valkyrie Rattrapante combina un bisel de cerámica de óxido de circonio resistente a rayaduras con tres contadores profundos de acabado caracol.',
    storytelling: {
      inspiration:
        'Arraigado en los instrumentos de cronometraje de resistencia a gran altitud, donde la legibilidad instantánea exige geometría de alto contraste y precisión táctil.',
      engineering:
        'Latiendo a 36.000 alternancias por hora, el Calibre VC-77 mide intervalos parciales a la décima de segundo mediante una rueda de pilares mecanizada y embrague vertical sin fricción.',
      craftsmanship:
        'Los microsurcos concéntricos dentro de cada subesfera absorben los reflejos parásitos, permitiendo una lectura cristalina bajo cualquier iluminación.',
    },
  },
  {
    id: 'vc-nocturne-25',
    slug: 'nocturne-meteorite-25',
    name: 'Nocturne Meteorite 1/25',
    reference: 'REF. VC-88.FC.MT',
    collectionId: 'limited-editions',
    collectionName: 'Ediciones Limitadas',
    price: 112000,
    featured: true,
    badge: 'Limitado a 25 Piezas',
    material: 'Carbono Forjado y Meteorito Gibeon',
    materialCategory: 'Carbono Forjado',
    movement: 'Calibre VC-88 Cuerda Manual',
    movementType: 'Cuerda Manual de Alto Par',
    diameter: '41,5 mm',
    thickness: '9,8 mm',
    waterResistance: '50 m / 5 ATM',
    powerReserve: '96 Horas',
    frequency: '28.800 alt/h (4 Hz)',
    jewels: '30 Rubíes',
    availability: 'Solo 2 Piezas Disponibles',
    stockCount: 2,
    image: watchNocturne,
    gallery: [
      {
        src: watchNocturne,
        label: 'Esfera de Meteorito Gibeon Natural',
        caption: 'Cada lámina revela patrones cristalinos Widmanstätten únicos forjados durante milenios en el espacio.',
      },
      {
        src: detailMovement,
        label: 'Calibre de 4 Días y Doble Barrilete',
        caption: 'Puentes en titanio oscurecido que ofrecen 96 horas de reserva cronométrica estable.',
      },
      {
        src: detailAtelier,
        label: 'Edición Numerada Individualmente',
        caption: 'Fondo grabado a mano con el número de serie de coleccionista XX / 25.',
      },
    ],
    shortDescription:
      'Caja ultraligera de carbono forjado marmolado que enmarca una auténtica esfera de meteorito Gibeon.',
    description:
      'No pueden existir dos Nocturne Meteorite idénticos. Tallada a partir de auténtico meteorito hierro-níquel extraterrestre y tratada para revelar formaciones cristalinas Widmanstätten, la esfera reposa en un chasis ultraligero de carbono forjado.',
    storytelling: {
      inspiration:
        'Una meditación sobre la permanencia cósmica, uniendo metalurgia interestelar milenaria con compuestos aeroespaciales de carbono del siglo XXI.',
      engineering:
        'Las capas de carbono forjado a alta presión logran un peso total de caja de solo 34 gramos mientras resguardan un calibre manual de doble barrilete con cuatro días completos de reserva.',
      craftsmanship:
        'Cada lámina de meteorito se estabiliza manualmente en seis baños minerales antes de remachar individualmente los índices aplicados de oro 18k sobre la estructura férrica.',
    },
  },
  {
    id: 'vc-celeste-tourbillon',
    slug: 'celeste-tourbillon-bleu',
    name: 'Celeste Tourbillon Bleu',
    reference: 'REF. VC-02.PT.BL',
    collectionId: 'tourbillon',
    collectionName: 'Tourbillon',
    price: 164500,
    featured: false,
    badge: 'Gran Complicación',
    material: 'Platino 950 y Bisel de Oro 18k',
    materialCategory: 'Platino',
    movement: 'Calibre VC-02 Tourbillon Volante',
    movementType: 'Tourbillon Volante Manual',
    diameter: '40,5 mm',
    thickness: '8,9 mm',
    waterResistance: '30 m / 3 ATM',
    powerReserve: '80 Horas',
    frequency: '21.600 alt/h (3 Hz)',
    jewels: '34 Rubíes',
    availability: 'Disponible bajo Asignación',
    stockCount: 1,
    image: watchTourbillon,
    gallery: [
      {
        src: watchTourbillon,
        label: 'Guilloché Rayos de Sol Azul Medianoche',
        caption: 'Esfera guilloché azul zafiro torneada a mano centrada sobre un tourbillon volante.',
      },
      {
        src: detailMovement,
        label: 'Vista Trasera Calibre VC-02',
        caption: 'Fondo de zafiro de exhibición mostrando el puente de acero con pulido negro.',
      },
      {
        src: detailAtelier,
        label: 'Herencia Artesanal en Torno',
        caption: 'Tallado manualmente en un torno centenario de Guilloché en Ginebra.',
      },
    ],
    shortDescription:
      'Esfera azul medianoche con guilloché artesanal coronada por un bisel en oro 18k y tourbillon volante a las 6.',
    description:
      'El Celeste Tourbillon Bleu celebra los oficios artísticos clásicos de Ginebra. Su hipnótica esfera azul zafiro está grabada a mano en un torno antiguo antes de recibir siete capas de laca translúcida en torno al tourbillon volante.',
    storytelling: {
      inspiration:
        'Evoca los reflejos crepusculares sobre los glaciares alpinos, combinando tonos azul zafiro profundo con la serenidad del platino 950 cepillado.',
      engineering:
        'Un tourbillon volante invertido sin puente superior ofrece una ventana despejada hacia el escape oscilante y el volante de inercia variable.',
      craftsmanship:
        'Los surcos del guilloché irradian matemáticamente desde el centro del tourbillon, requiriendo tres días completos de trabajo manual por cada esfera.',
    },
  },
  {
    id: 'vc-solaris-40',
    slug: 'solaris-integrated-40',
    name: 'Solaris Integrated 40',
    reference: 'REF. VC-18.WG.AU',
    collectionId: 'automatic-watches',
    collectionName: 'Relojes Automáticos',
    price: 46800,
    featured: false,
    badge: 'Favorito de Coleccionistas',
    material: 'Oro Blanco 18k y Acero Cepillado',
    materialCategory: 'Oro Blanco',
    movement: 'Calibre VC-18 Automático Micro-Rotor',
    movementType: 'Automático de Cuerda Bidireccional',
    diameter: '40,0 mm',
    thickness: '8,1 mm',
    waterResistance: '100 m / 10 ATM',
    powerReserve: '72 Horas',
    frequency: '28.800 alt/h (4 Hz)',
    jewels: '32 Rubíes',
    availability: 'En Stock — Envío Asegurado en 24 h',
    stockCount: 4,
    image: watchSolaris,
    gallery: [
      {
        src: watchSolaris,
        label: 'Bisel Octogonal y Esfera Radiante',
        caption: 'Bisel octogonal arquitectónico con tornillos hexagonales alineados y esfera satinada.',
      },
      {
        src: detailMovement,
        label: 'Calibre VC-18 con Micro-Rotor',
        caption: 'Micro-rotor en platino macizo que mantiene una silueta esbelta de 8,1 mm.',
      },
      {
        src: detailAtelier,
        label: 'Articulación Integrada de Eslabones',
        caption: 'Eslabones biselados a mano esculpidos para adaptarse con suavidad líquida a la muñeca.',
      },
    ],
    shortDescription:
      'Reloj escultórico de brazalete integrado y bisel octogonal que ilumina una esfera satinada con rayos de sol.',
    description:
      'Con su inconfundible bisel satinado de ocho lados y brazalete integrado continuo, el Solaris Integrated 40 impone presencia inmediata. Su esfera radiante contrasta con índices y agujas aplicados en antracita ahumado.',
    storytelling: {
      inspiration:
        'Reinterpreta la arquitectura deportiva de lujo de los años setenta a través de tolerancias de micromecanizado actuales medidas a la micra.',
      engineering:
        'Una corona atornillada con doble junta asegura 100 metros de hermeticidad sin sumar volumen al perfil estilizado de 8,1 mm.',
      craftsmanship:
        'Más de 140 biseles distintos a lo largo de la caja y el brazalete capturan la luz direccional con fluidez geométrica impecable.',
    },
  },
  {
    id: 'vc-eclipse-skeleton',
    slug: 'eclipse-carbon-skeleton',
    name: 'Eclipse Carbon Skeleton',
    reference: 'REF. VC-31.FC.SK',
    collectionId: 'skeleton-watches',
    collectionName: 'Relojes Esqueleto',
    price: 79500,
    featured: false,
    badge: 'Nuevo Lanzamiento',
    material: 'Carbono Forjado y Titanio Oscuro',
    materialCategory: 'Carbono Forjado',
    movement: 'Calibre VC-31 Esqueleto Espiral Azul',
    movementType: 'Automático Calado',
    diameter: '41,5 mm',
    thickness: '9,3 mm',
    waterResistance: '50 m / 5 ATM',
    powerReserve: '72 Horas',
    frequency: '28.800 alt/h (4 Hz)',
    jewels: '35 Rubíes',
    availability: 'En Stock — Lote Exclusivo',
    stockCount: 3,
    image: watchSkeletonObsidian,
    gallery: [
      {
        src: watchSkeletonObsidian,
        label: 'Arquitectura Carbono y Cobalto',
        caption: 'Caja marmolada de carbono forjado con puentes calados antracita y espiral en azul cobalto.',
      },
      {
        src: detailMovement,
        label: 'Macro del Calibre VC-31',
        caption: 'Puentes geométricos fresados y biselados a mano con engranaje suspendido.',
      },
      {
        src: detailAtelier,
        label: 'Ajuste en Taller de Ginebra',
        caption: 'Ensamblado y equilibrado individualmente en cinco posiciones.',
      },
    ],
    shortDescription:
      'Calibre esqueleto de vanguardia en carbono forjado marmolado con volante azul cobalto y brazalete integrado.',
    description:
      'El Eclipse Carbon Skeleton lleva la arquitectura abierta a su punto más radical. Su caja octogonal en carbono forjado ultraligero se fusiona con un brazalete de titanio oscuro cepillado y puentes calados que destacan el latido azul cobalto del órgano regulador.',
    storytelling: {
      inspiration:
        'Inspirado en la aeronáutica furtiva y los eclipses totales, donde la geometría oscura concentra toda la atención en el corazón mecánico.',
      engineering:
        'La espiral de silicio tratada en azul cobalto ofrece inmunidad magnética total mientras mantiene una oscilación isócrona de 4 Hz.',
      craftsmanship:
        'Cada fibra de carbono forjado dibuja un patrón irrepetible alrededor del bisel octogonal, rematado con ocho tornillos de titanio alineados.',
    },
  },
  {
    id: 'vc-aetheris-emerald',
    slug: 'aetheris-chrono-verde',
    name: 'Aetheris Chrono Verde',
    reference: 'REF. VC-54.ST.EM',
    collectionId: 'chronograph',
    collectionName: 'Cronógrafo',
    price: 44900,
    featured: false,
    badge: 'Edición Especial',
    material: 'Acero 904L y Cerámica Negra',
    materialCategory: 'Acero',
    movement: 'Calibre VC-54 Cronógrafo Integrado',
    movementType: 'Cronógrafo Automático Rueda de Pilares',
    diameter: '41,0 mm',
    thickness: '10,8 mm',
    waterResistance: '100 m / 10 ATM',
    powerReserve: '68 Horas',
    frequency: '36.000 alt/h (5 Hz)',
    jewels: '37 Rubíes',
    availability: 'En Stock — Envío Asegurado en 24 h',
    stockCount: 4,
    image: watchChronoEmerald,
    gallery: [
      {
        src: watchChronoEmerald,
        label: 'Esfera Esmeralda Rayos de Sol',
        caption: 'Esfera verde esmeralda profundo con tres contadores rodeados en plata pulida.',
      },
      {
        src: detailMovement,
        label: 'Calibre VC-54 de 5 Hz',
        caption: 'Cronógrafo de alta frecuencia con embrague vertical y rueda de pilares.',
      },
      {
        src: detailAtelier,
        label: 'Acabado Satinado 904L',
        caption: 'Bisel de cerámica oscura y pulsadores biselados a mano.',
      },
    ],
    shortDescription:
      'Cronógrafo deportivo de lujo en acero 904L cepillado con hipnótica esfera verde esmeralda rayos de sol.',
    description:
      'El Aetheris Chrono Verde combina la robustez deportiva del acero 904L satinado y un bisel en cerámica negra mate con una vibrante esfera verde esmeralda profundo que reacciona a cada ángulo de luz.',
    storytelling: {
      inspiration:
        'Un tributo a los bosques alpinos tras la lluvia y a los cronógrafos clásicos de gran turismo de los años sesenta.',
      engineering:
        'El calibre integrado VC-54 mide décimas de segundo con una precisión de 5 Hz y una reserva continua de 68 horas.',
      craftsmanship:
        'Siete capas de laca translúcida esmeralda se aplican sobre un cepillado radial finísimo antes de engastar los anillos plateados de cada subesfera.',
    },
  },
  {
    id: 'vc-lunaris-moonphase',
    slug: 'lunaris-phase-15',
    name: 'Lunaris Phase 1/15',
    reference: 'REF. VC-91.PT.AV',
    collectionId: 'limited-editions',
    collectionName: 'Ediciones Limitadas',
    price: 88200,
    featured: false,
    badge: 'Limitado a 15 Piezas',
    material: 'Platino 950 y Aventurina Azul',
    materialCategory: 'Platino',
    movement: 'Calibre VC-91 Fase Lunar Astronómica',
    movementType: 'Automático Astronómico',
    diameter: '40,0 mm',
    thickness: '8,4 mm',
    waterResistance: '30 m / 3 ATM',
    powerReserve: '72 Horas',
    frequency: '28.800 alt/h (4 Hz)',
    jewels: '34 Rubíes',
    availability: 'Solo 2 Piezas Disponibles',
    stockCount: 2,
    image: watchLimitedMoonphase,
    gallery: [
      {
        src: watchLimitedMoonphase,
        label: 'Esfera Aventurina Estrellada',
        caption: 'Cristal de aventurina azul medianoche con luna esculpida en plata maciza a las seis.',
      },
      {
        src: detailMovement,
        label: 'Tren Astronómico de Precisión',
        caption: 'Mecanismo lunar calibrado con exactitud astronómica de 122 años sin corrección.',
      },
      {
        src: detailAtelier,
        label: 'Edición Numerada en Platino 950',
        caption: 'Cada caja de platino se pule a espejo a mano y se numera sobre 15 ejemplares.',
      },
    ],
    shortDescription:
      'Reloj astronómico en platino 950 con esfera de cristal de aventurina estrellada y fase lunar de precisión.',
    description:
      'El Lunaris Phase 1/15 captura el firmamento nocturno dentro de una caja ultrafina en platino 950. Su esfera de auténtica aventurina azul destella como un cielo estrellado alrededor de una luna tridimensional grabada en plata.',
    storytelling: {
      inspiration:
        'Creado para celebrar las noches despejadas sobre los observatorios astronómicos suizos del siglo XIX.',
      engineering:
        'Su tren de engranajes de 135 dientes reproduce el ciclo sinódico lunar con tal exactitud que solo requiere un ajuste de un día cada 122 años.',
      craftsmanship:
        'El disco lunar está micrograbado en relieve sobre plata maciza y rodeado por una esfera de aventurina tallada y pulida a mano.',
    },
  },
];

export const ATELIER_MEDIA = {
  movementMacro: detailMovement,
  atelierCraft: detailAtelier,
};
