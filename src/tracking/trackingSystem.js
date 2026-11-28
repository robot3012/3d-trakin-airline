import * as THREE from 'three';

export const JOURNEY_STEPS = [
  {
    index: 0,
    name: 'Maqueta JORGE PALACIOS (LIM)',
    desc: 'Vista panorámica del Aeropuerto Internacional JORGE PALACIOS de Lima: pista 16L/34R, nueva torre de control, terminal, viaducto de llegada y aeronaves.',
    mode: 'orbit',
    camPos: new THREE.Vector3(128, 92, 168),
    target: new THREE.Vector3(0, 6, 18),
    passengerStatus: 'Estado: Vista general Aeropuerto JORGE PALACIOS (LIM)',
  },
  {
    index: 1,
    name: 'Llegada al Aeropuerto (Viaducto)',
    desc: 'Llegas en bus AeroDirecto o taxi al viaducto de Salidas del JORGE PALACIOS, cruzas el arco de bienvenida con banderas del Perú hacia las puertas principales.',
    mode: 'walk',
    camPos: new THREE.Vector3(0, 4.95, 147.5),
    target: new THREE.Vector3(0, 5.2, 120),
    passengerStatus: 'Estado: Llegada en AeroDirecto / Taxi • Ingresando al Terminal',
  },
  {
    index: 2,
    name: 'Cola & Mostradores Check-in',
    desc: 'Hall de Salidas LIM: observa el tablero FIDS, kioscos de auto check-in, la cola en zig-zag con viajeros, agentes de LATAM/SKY y cintas de equipaje.',
    mode: 'walk',
    camPos: new THREE.Vector3(-2.0, 4.95, 111.0),
    target: new THREE.Vector3(-18, 4.9, 96.0),
    passengerStatus: 'Estado: Haciendo cola en Check-in • Despachando maleta',
  },
  {
    index: 3,
    name: 'Seguridad, Rayos X y Control',
    desc: 'Zona de Seguridad: escaneo de pase de abordar, carteles de objetos prohibidos, bandejas en Rayos X, arcos detectores y oficiales revisando artículos peligrosos.',
    mode: 'walk',
    camPos: new THREE.Vector3(0, 4.95, 86.2),
    target: new THREE.Vector3(-2.5, 4.75, 73.0),
    passengerStatus: 'Estado: En Control de Seguridad • Revisión Rayos X',
  },
  {
    index: 4,
    name: 'Migraciones Perú (Pasaportes)',
    desc: 'Control Migratorio de Salida: cola ordenada, cabinas de oficiales de Migraciones Perú y puertas biométricas Migracheck.',
    mode: 'walk',
    camPos: new THREE.Vector3(0, 4.95, 63.2),
    target: new THREE.Vector3(0, 4.85, 52.0),
    passengerStatus: 'Estado: Control de Pasaportes • Migraciones Perú',
  },
  {
    index: 5,
    name: 'Duty Free & Plaza Gastronómica',
    desc: 'Recorre el pasillo comercial del JORGE PALACIOS: Duty Free Lima (pisco, perfumes, chocolates) y Perú Plaza Gastronómica antes de ir a tu puerta.',
    mode: 'walk',
    camPos: new THREE.Vector3(0, 4.95, 46.5),
    target: new THREE.Vector3(-4, 4.85, 32.0),
    passengerStatus: 'Estado: Recorriendo Duty Free Lima & Zona Comercial',
  },
  {
    index: 6,
    name: 'Sala Puerta A1 & Manga M-01',
    desc: 'Sala de Embarque Puerta A1 con vista panorámica a la pista 16L/34R. Fila de embarque y acceso directo a la Manga telescópica M-01.',
    mode: 'walk',
    camPos: new THREE.Vector3(0, 4.98, 20.5),
    target: new THREE.Vector3(0, 4.9, -2.0),
    passengerStatus: 'Estado: Embarcando en Puerta A1 → Manga M-01',
  },
  {
    index: 7,
    name: 'Interior de la Nave LA-2462',
    desc: '¡Bienvenido a bordo del vuelo LA-2462 Lima → Madrid! Camina por la cabina, visita el Asiento 4A o entra a la Cabina de Mando.',
    mode: 'walk',
    camPos: new THREE.Vector3(-4.2, 5.05, -5.2),
    target: new THREE.Vector3(-4.2, 4.85, -18.5),
    passengerStatus: 'Estado: A bordo del vuelo LA-2462 • Asiento 4A',
  },
  {
    index: 8,
    name: 'Pistas 16L/34R & Nueva Torre ATC',
    desc: 'Observa despegues, aterrizajes, rodaje y la nueva torre de control de JORGE PALACIOS en vivo. Haz clic en un vuelo a la izquierda para seguirlo.',
    mode: 'orbit',
    camPos: new THREE.Vector3(-92, 38, -32),
    target: new THREE.Vector3(10, 10, -82),
    passengerStatus: 'Estado: Monitoreo Pista 16L/34R y Tráfico en Lima',
  },
];

export const SEAT_4A_VIEW = {
  camPos: new THREE.Vector3(-5.45, 4.72, -11.0),
  target: new THREE.Vector3(-14.5, 4.1, -13.5),
};

export const COCKPIT_VIEW = {
  camPos: new THREE.Vector3(-4.2, 5.0, -1.1),
  target: new THREE.Vector3(-4.2, 4.55, 2.2),
};

export const QUICK_VIEWS = {
  rampGSE: {
    camPos: new THREE.Vector3(-24, 14, -28),
    target: new THREE.Vector3(-7, 3.5, -12),
    mode: 'orbit',
    step: 8,
    desc: 'Handling / Rampa GSE: pushback, cisterna de combustible, camión elevador de catering, cinta de equipaje y limpieza.',
  },
  hangars: {
    camPos: new THREE.Vector3(-42, 30, 32),
    target: new THREE.Vector3(-96, 7, -14),
    mode: 'orbit',
    step: 8,
    desc: 'Hangar de Mantenimiento MRO (con avión en taller y andamios) y plataforma occidental.',
  },
  baggageClaim: {
    camPos: new THREE.Vector3(28, 5.2, 85.2),
    target: new THREE.Vector3(38, 4.3, 78.5),
    mode: 'walk',
    step: 4,
    desc: 'Recojo de Equipaje / Llegadas: carrusel giratorio Cinta 1 con maletas circulando y salida hacia Aduana.',
  },
  securityCheck: {
    camPos: new THREE.Vector3(-3.5, 4.95, 81.5),
    target: new THREE.Vector3(-6.2, 4.4, 71.2),
    mode: 'walk',
    step: 3,
    desc: 'Control de Seguridad: arcos detectores, escáneres de Rayos X con bandejas y revisión secundaria de objetos peligrosos.',
  },
  seat4A: {
    camPos: SEAT_4A_VIEW.camPos,
    target: SEAT_4A_VIEW.target,
    mode: 'walk',
    step: 7,
    desc: 'Vista desde el Asiento 4A (Ventanilla): observa el ala, la turbina girando y la Pista 16L/34R de Lima.',
  },
  cockpit: {
    camPos: COCKPIT_VIEW.camPos,
    target: COCKPIT_VIEW.target,
    mode: 'walk',
    step: 7,
    desc: 'Cabina de Pilotos (Cockpit LA-2462): instrumentación digital SPJC/LIM, palancas de empuje y vista panorámica.',
  },
};

// Complete 3-Macro-Zone Exposition Guide (29 presenter stops covering 100% of the airport!)
export const EXPOSITION_ITEMS = [
  // ================= 1. LADO TIERRA (ZONA PÚBLICA) =================
  {
    id: 'tierra-overview',
    zone: 'tierra',
    zoneLabel: '1. LADO TIERRA • Zona pública',
    title: 'Panorama: Lado Tierra (Entra cualquiera)',
    summary: 'Es la zona pública donde llegas desde la ciudad: vías de acceso, estacionamientos, hotel, carga, hall principal y check-in.',
    camPos: new THREE.Vector3(88, 66, 224),
    target: new THREE.Vector3(0, 6, 132),
    mode: 'orbit',
    cutaway: false,
  },
  {
    id: 'tierra-acceso',
    zone: 'tierra',
    zoneLabel: '1. LADO TIERRA • Zona pública',
    title: 'Acceso vial y zona de descenso',
    summary: 'Viaducto elevado de Salidas y Av. Morales Duárez: llegada de taxis, autos particulares y descenso de pasajeros frente al terminal.',
    camPos: new THREE.Vector3(36, 18, 174),
    target: new THREE.Vector3(0, 4.5, 138),
    mode: 'orbit',
    cutaway: false,
  },
  {
    id: 'tierra-bus',
    zone: 'tierra',
    zoneLabel: '1. LADO TIERRA • Zona pública',
    title: 'Transporte público / Bus aeropuerto',
    summary: 'Paradero expreso AeroDirecto que conecta Lima y Miraflores directamente con la plataforma de ingreso del JORGE PALACIOS.',
    camPos: new THREE.Vector3(-4, 7.5, 160),
    target: new THREE.Vector3(-18, 4.6, 146),
    mode: 'orbit',
    cutaway: false,
  },
  {
    id: 'tierra-parking',
    zone: 'tierra',
    zoneLabel: '1. LADO TIERRA • Zona pública',
    title: 'Estacionamiento de larga estancia',
    summary: 'Zona vehicular con garita y acceso 24h para dejar el auto por días o semanas durante un viaje.',
    camPos: new THREE.Vector3(-34, 24, 212),
    target: new THREE.Vector3(-32, 2, 182),
    mode: 'orbit',
    cutaway: false,
  },
  {
    id: 'tierra-hotel',
    zone: 'tierra',
    zoneLabel: '1. LADO TIERRA • Zona pública',
    title: 'Hotel aeropuerto (Costa del Sol)',
    summary: 'Hotel de 6 pisos conectado mediante un puente peatonal acristalado directo al viaducto del terminal.',
    camPos: new THREE.Vector3(58, 28, 188),
    target: new THREE.Vector3(102, 11, 148),
    mode: 'orbit',
    cutaway: false,
  },
  {
    id: 'tierra-carga',
    zone: 'tierra',
    zoneLabel: '1. LADO TIERRA • Zona pública',
    title: 'Terminal de carga (Mercancías)',
    summary: 'Complejo logístico separado de pasajeros: camiones, contenedores aéreos ULD, montacargas y despacho de mercancía.',
    camPos: new THREE.Vector3(-92, 30, 142),
    target: new THREE.Vector3(-134, 6, 98),
    mode: 'orbit',
    cutaway: false,
  },
  {
    id: 'tierra-hall',
    zone: 'tierra',
    zoneLabel: '1. LADO TIERRA • Zona pública',
    title: 'Hall / Terminal y Pantallas FIDS',
    summary: 'Ingreso principal con puertas automáticas, mural de bienvenida a Lima, kioscos de auto check-in y tablero de vuelos FIDS.',
    camPos: new THREE.Vector3(0, 5.1, 119.0),
    target: new THREE.Vector3(0, 6.2, 107.0),
    mode: 'walk',
    cutaway: false,
  },
  {
    id: 'tierra-info',
    zone: 'tierra',
    zoneLabel: '1. LADO TIERRA • Zona pública',
    title: 'Punto de información (IPERÚ)',
    summary: 'Módulo de orientación turística y asistencia para pasajeros perdidos o con consultas sobre puertas y conexiones.',
    camPos: new THREE.Vector3(-21, 5.0, 117.5),
    target: new THREE.Vector3(-28, 4.9, 114.0),
    mode: 'walk',
    cutaway: false,
  },
  {
    id: 'tierra-checkin',
    zone: 'tierra',
    zoneLabel: '1. LADO TIERRA • Zona pública',
    title: 'Check-in / Facturación y Colas',
    summary: 'Serpentines con viajeros en fila, mostradores donde te entregan tu boarding pass y cintas que reciben tu maleta de bodega.',
    camPos: new THREE.Vector3(-14, 5.2, 108.5),
    target: new THREE.Vector3(-30, 4.8, 95.5),
    mode: 'walk',
    cutaway: false,
  },
  {
    id: 'tierra-tiendas',
    zone: 'tierra',
    zoneLabel: '1. LADO TIERRA • Zona pública',
    title: 'Tiendas, restaurantes y cafés lado tierra',
    summary: 'Zona comercial pública donde todavía pueden acompañarte familiares y amigos antes de cruzar el control de seguridad.',
    camPos: new THREE.Vector3(19, 5.0, 112.0),
    target: new THREE.Vector3(29, 4.8, 116.0),
    mode: 'walk',
    cutaway: false,
  },
  {
    id: 'tierra-servicios',
    zone: 'tierra',
    zoneLabel: '1. LADO TIERRA • Zona pública',
    title: 'Casa de cambio, Farmacia y Capilla',
    summary: 'Servicios esenciales del lado tierra: casa de cambio (USD/EUR/PEN), farmacia 24h con cruz verde y capilla del aeropuerto.',
    camPos: new THREE.Vector3(-36, 5.1, 110.5),
    target: new THREE.Vector3(-47, 4.8, 113.5),
    mode: 'walk',
    cutaway: false,
  },
  {
    id: 'tierra-vip',
    zone: 'tierra',
    zoneLabel: '1. LADO TIERRA • Zona pública',
    title: 'Sala VIP lado tierra',
    summary: 'Lounge de descanso en zona pública para esperar cómodamente antes de facturar o recibir visitantes.',
    camPos: new THREE.Vector3(36.5, 5.1, 111.5),
    target: new THREE.Vector3(46.5, 4.7, 114.0),
    mode: 'walk',
    cutaway: false,
  },

  // ================= 2. FRONTERA (EL FILTRO) =================
  {
    id: 'frontera-seguridad',
    zone: 'frontera',
    zoneLabel: '2. FRONTERA • El filtro',
    title: 'Control de seguridad (Arco y Rayos X)',
    summary: 'Filtro obligatorio: escaneo de boarding pass, carteles de objetos prohibidos, bandejas en Rayos X, arcos detectores y oficiales revisando.',
    camPos: new THREE.Vector3(-1.5, 5.0, 84.5),
    target: new THREE.Vector3(-4.5, 4.6, 73.5),
    mode: 'walk',
    cutaway: false,
  },
  {
    id: 'frontera-migraciones',
    zone: 'frontera',
    zoneLabel: '2. FRONTERA • El filtro',
    title: 'Migraciones / Control de pasaportes',
    summary: 'Aquí te revisan a ti (tu identidad y pasaporte), no a tu maleta: cabinas de oficiales de Migraciones Perú y puertas Migracheck.',
    camPos: new THREE.Vector3(0, 5.0, 62.5),
    target: new THREE.Vector3(0, 4.8, 54.0),
    mode: 'walk',
    cutaway: false,
  },
  {
    id: 'frontera-aduana',
    zone: 'frontera',
    zoneLabel: '2. FRONTERA • El filtro',
    title: 'Aduana (SUNAT — Canal Verde / Rojo)',
    summary: 'Control aduanero real: Canal Verde (nada que declarar), Canal Rojo (declaración), semáforo aleatorio con pulsador, escáner Rayos X y mesas de inspección SUNAT.',
    camPos: new THREE.Vector3(36.5, 5.2, 66.2),
    target: new THREE.Vector3(40.0, 4.6, 56.0),
    mode: 'walk',
    cutaway: false,
  },

  // ================= 3. LADO AIRE (ZONA RESTRINGIDA) =================
  {
    id: 'aire-dutyfree',
    zone: 'aire',
    zoneLabel: '3. LADO AIRE • Zona restringida',
    title: 'Duty Free (Libre de impuestos)',
    summary: 'Ya en zona restringida (sin familiares): tiendas libres de impuestos con perfumes, pisco peruano, chocolates y tecnología.',
    camPos: new THREE.Vector3(-6, 5.1, 44.5),
    target: new THREE.Vector3(-25, 4.7, 39.0),
    mode: 'walk',
    cutaway: false,
  },
  {
    id: 'aire-vip',
    zone: 'aire',
    zoneLabel: '3. LADO AIRE • Zona restringida',
    title: 'Sala VIP lado aire (Hanaq Lounge)',
    summary: 'Salón exclusivo para pasajeros antes de abordar: sillones ejecutivos, buffet, barra y ambiente privado.',
    camPos: new THREE.Vector3(30, 5.1, 43.0),
    target: new THREE.Vector3(44, 4.7, 38.5),
    mode: 'walk',
    cutaway: false,
  },
  {
    id: 'aire-puertas',
    zone: 'aire',
    zoneLabel: '3. LADO AIRE • Zona restringida',
    title: 'Sala de embarque y Puertas (A1–A3)',
    summary: 'Salas con vista panorámica a la plataforma y pista donde esperas tu vuelo y haces la fila de embarque.',
    camPos: new THREE.Vector3(-6, 5.1, 24.0),
    target: new THREE.Vector3(2, 4.9, 13.0),
    mode: 'walk',
    cutaway: false,
  },
  {
    id: 'aire-manga',
    zone: 'aire',
    zoneLabel: '3. LADO AIRE • Zona restringida',
    title: 'Manga / Pasarela telescópica',
    summary: 'Túnel acristalado y articulado que conecta la puerta del terminal directamente con la puerta L1 del avión sin pisar la pista.',
    camPos: new THREE.Vector3(15, 10.5, -12),
    target: new THREE.Vector3(-1.5, 4.8, 1.5),
    mode: 'orbit',
    cutaway: false,
  },
  {
    id: 'aire-bhs',
    zone: 'aire',
    zoneLabel: '3. LADO AIRE • Zona restringida',
    title: 'Sistema de manejo de equipaje (BHS)',
    summary: 'Red automatizada de cintas transportadoras y lectores láser que clasifican y llevan tu maleta sola desde check-in hacia el avión.',
    camPos: new THREE.Vector3(-38, 16, 94),
    target: new THREE.Vector3(-38, 4.0, 78.5),
    mode: 'orbit',
    cutaway: true,
  },
  {
    id: 'aire-recojo',
    zone: 'aire',
    zoneLabel: '3. LADO AIRE • Zona restringida',
    title: 'Recojo de equipaje / Llegadas',
    summary: 'Carrusel giratorio (Cinta 1) donde los pasajeros que aterrizan recogen su maleta antes de pasar por Aduana.',
    camPos: new THREE.Vector3(38, 16, 94),
    target: new THREE.Vector3(38, 4.0, 78.5),
    mode: 'orbit',
    cutaway: true,
  },
  {
    id: 'aire-plataforma',
    zone: 'aire',
    zoneLabel: '3. LADO AIRE • Zona restringida',
    title: 'Plataforma / Apron',
    summary: 'Explanada de concreto con líneas guía amarillas y zonas de seguridad rojas donde se estacionan las aeronaves.',
    camPos: new THREE.Vector3(56, 36, -54),
    target: new THREE.Vector3(-4, 4, -14),
    mode: 'orbit',
    cutaway: false,
  },
  {
    id: 'aire-handling',
    zone: 'aire',
    zoneLabel: '3. LADO AIRE • Zona restringida',
    title: 'Handling (Servicios en tierra GSE)',
    summary: 'Vehículos con matrícula y etiqueta: pushback (GSE-PB01), cisterna JET A-1 (FUEL-01), catering (GSE-CAT04), cinta/carros de maletas y limpieza.',
    camPos: new THREE.Vector3(-25, 11.5, -24),
    target: new THREE.Vector3(-10, 3.6, -13),
    mode: 'orbit',
    cutaway: false,
  },
  {
    id: 'aire-combustible',
    zone: 'aire',
    zoneLabel: '3. LADO AIRE • Zona restringida',
    title: 'Estación de combustible (Granja JET A-1)',
    summary: 'Planta de 3 tanques verticales JET A-1 (UN 1863) con dique de contención, tuberías, isla de carga techada y cisterna FUEL-03 abasteciéndose.',
    camPos: new THREE.Vector3(-118, 22, -16),
    target: new THREE.Vector3(-148, 5, -42),
    mode: 'orbit',
    cutaway: false,
  },
  {
    id: 'aire-umbral-stopway',
    zone: 'aire',
    zoneLabel: '3. LADO AIRE • Zona restringida',
    title: 'Zona de parada, Señal anterior y Umbral desplazado',
    summary: 'En cabecera 16L: Zona de parada con chevrones amarillos, flechas blancas (señal anterior al umbral), barra transversal de umbral desplazado y teclas de umbral.',
    camPos: new THREE.Vector3(-156, 26, -54),
    target: new THREE.Vector3(-144, 0.5, -92),
    mode: 'orbit',
    cutaway: false,
  },
  {
    id: 'aire-pista',
    zone: 'aire',
    zoneLabel: '3. LADO AIRE • Zona restringida',
    title: 'Pista 16L/34R (Designador, Punto visada, Eje y Franja)',
    summary: 'Designador 16L/34R, 3 rayas → Punto de visada (grande) → 2 rayas → 1 raya, eje central discontinuo y franja lateral blanca con márgenes.',
    camPos: new THREE.Vector3(-96, 28, -50),
    target: new THREE.Vector3(-74, 0.5, -92),
    mode: 'orbit',
    cutaway: false,
  },
  {
    id: 'aire-papi-espera',
    zone: 'aire',
    zoneLabel: '3. LADO AIRE • Zona restringida',
    title: 'Luces PAPI (2 blancas / 2 rojas) y Punto de espera',
    summary: 'Sistema PAPI de 4 luces (2 blancas + 2 rojas = senda ideal) junto al Punto de espera (2 líneas continuas + 2 discontinuas, cartel rojo 16L-34R y luces Wig-Wag).',
    camPos: new THREE.Vector3(-62, 13, -46),
    target: new THREE.Vector3(-64, 1.0, -70),
    mode: 'orbit',
    cutaway: false,
  },
  {
    id: 'aire-taxiway',
    zone: 'aire',
    zoneLabel: '3. LADO AIRE • Zona restringida',
    title: 'Calles de rodaje / Taxiway Alpha (A1–A4)',
    summary: 'Caminos de asfalto con línea central amarilla, luces azules de borde y carteles A / A1–A4 que conectan la plataforma con la pista principal.',
    camPos: new THREE.Vector3(78, 22, -30),
    target: new THREE.Vector3(0, 3, -58),
    mode: 'orbit',
    cutaway: false,
  },
  {
    id: 'aire-remoto',
    zone: 'aire',
    zoneLabel: '3. LADO AIRE • Zona restringida',
    title: 'Parqueo remoto (Posiciones R-01 y R-02)',
    summary: 'Posiciones de estacionamiento alejadas sin manga: avión OB-3045-P atendido con escalera móvil (GSE-ST01) y bus de plataforma (BUS-REM01).',
    camPos: new THREE.Vector3(54, 16, 12),
    target: new THREE.Vector3(80, 4, -18),
    mode: 'orbit',
    cutaway: false,
  },
  {
    id: 'aire-ils',
    zone: 'aire',
    zoneLabel: '3. LADO AIRE • Zona restringida',
    title: 'Estaciones ILS (Senda de Planeo GS y Localizador LOC)',
    summary: 'Sistema de aterrizaje instrumental: torre Glide Slope al norte de 16L (guía vertical 3°) y arreglo de antenas Localizer al este (guía lateral de eje).',
    camPos: new THREE.Vector3(-60, 16, -142),
    target: new THREE.Vector3(-86, 5, -121),
    mode: 'orbit',
    cutaway: false,
  },
  {
    id: 'aire-ils-loc',
    zone: 'aire',
    zoneLabel: '3. LADO AIRE • Zona restringida',
    title: 'Estación ILS • Localizador (Cabecera 34R)',
    summary: 'Arreglo de 12 antenas dipolo rojo/blanco alineado exactamente con el eje de pista tras la zona de parada Este, junto a su caseta a cuadros.',
    camPos: new THREE.Vector3(160, 12, -74),
    target: new THREE.Vector3(183, 2.5, -92),
    mode: 'orbit',
    cutaway: false,
  },
  {
    id: 'aire-vor',
    zone: 'aire',
    zoneLabel: '3. LADO AIRE • Zona restringida',
    title: 'Estación VOR / DME (LIM 114.8 MHz)',
    summary: 'Radioayuda omnidireccional Doppler VOR con disco contrapeso elevado, cono central, mástil DME, anillo de 16 antenas y caseta a cuadros.',
    camPos: new THREE.Vector3(16, 15, -142),
    target: new THREE.Vector3(42, 4.5, -125),
    mode: 'orbit',
    cutaway: false,
  },
  {
    id: 'aire-torre',
    zone: 'aire',
    zoneLabel: '3. LADO AIRE • Zona restringida',
    title: 'Torre de control (El Cerebro)',
    summary: 'Nueva Torre JORGE PALACIOS con vista 360° y radar rotativo: coordina y autoriza cada despegue, aterrizaje y rodaje.',
    camPos: new THREE.Vector3(42, 46, 56),
    target: new THREE.Vector3(92, 34, 18),
    mode: 'orbit',
    cutaway: false,
  },
  {
    id: 'aire-hangar',
    zone: 'aire',
    zoneLabel: '3. LADO AIRE • Zona restringida',
    title: 'Hangar de mantenimiento (MRO)',
    summary: 'Taller técnico donde ingresan los aviones para inspecciones, reparaciones estructurales y mantenimiento de motores.',
    camPos: new THREE.Vector3(-48, 20, 14),
    target: new THREE.Vector3(-96, 6, -14),
    mode: 'orbit',
    cutaway: false,
  },
  {
    id: 'aire-bomberos',
    zone: 'aire',
    zoneLabel: '3. LADO AIRE • Zona restringida',
    title: 'Estación de bomberos (SEI / ARFF)',
    summary: 'Cuartel ubicado a menos de 2 minutos de la pista, con carros bomba aeroportuarios con cañón de espuma listos para emergencias.',
    camPos: new THREE.Vector3(96, 18, -74),
    target: new THREE.Vector3(124, 5, -42),
    mode: 'orbit',
    cutaway: false,
  },
  {
    id: 'aire-cockpit',
    zone: 'aire',
    zoneLabel: '3. LADO AIRE • Zona restringida',
    title: 'Cabina de pilotos (Cockpit)',
    summary: 'Puesto de mando del avión LA-2462: pantallas digitales PFD/ND/ECAM, palancas de empuje, mandos y vista frontal a plataforma.',
    camPos: COCKPIT_VIEW.camPos,
    target: COCKPIT_VIEW.target,
    mode: 'walk',
    cutaway: false,
  },
];

export function createTrackingSystem(scene) {
  const routeGroup = new THREE.Group();
  routeGroup.name = 'Tracking3DPath';

  // Full 170m+ continuous glowing tourist boarding path from Arrival Viaduct -> Terminal -> Aircraft!
  const mainPoints = [
    new THREE.Vector3(0, 3.36, 150.0),   // Paradero AeroDirecto / Arco Bienvenida
    new THREE.Vector3(0, 3.36, 138.0),   // Cruce peatonal taxis
    new THREE.Vector3(0, 3.36, 120.0),   // Puertas principales Terminal JORGE PALACIOS
    new THREE.Vector3(0, 3.36, 109.5),   // Lobby FIDS & Auto Check-in
    new THREE.Vector3(-1.4, 3.36, 102.5),// Fila Check-in / Bag Drop
    new THREE.Vector3(0, 3.36, 91.5),    // Acceso e-Gates Seguridad
    new THREE.Vector3(0, 3.36, 83.5),    // Cola de Seguridad & Carteles Prohibidos
    new THREE.Vector3(0, 3.36, 76.8),    // Arco Detector de Metales & Rayos X
    new THREE.Vector3(0, 3.36, 65.5),    // Ingreso Migraciones Perú
    new THREE.Vector3(0, 3.36, 55.2),    // Puertas Biométricas Migracheck
    new THREE.Vector3(0, 3.36, 42.0),    // Duty Free Lima & Plaza Gastronómica
    new THREE.Vector3(0, 3.36, 26.0),    // Sala de Embarque Puerta A1
    new THREE.Vector3(0, 3.38, 12.0),    // Ingreso a Manga M-01
    new THREE.Vector3(0, 3.48, 3.0),     // Mitad de Manga M-01
    new THREE.Vector3(0, 3.56, -3.5),    // Cabina de acople Manga M-01
    new THREE.Vector3(-2.1, 3.56, -3.5), // Puerta L1 del avión
    new THREE.Vector3(-4.2, 3.56, -3.5), // Galley delantero
    new THREE.Vector3(-4.2, 3.56, -11.0),// Fila 4 (Asiento 4A)
    new THREE.Vector3(-4.2, 3.56, -19.5),// Pasillo Cabina Economy
  ];

  const mainCurve = new THREE.CatmullRomCurve3(mainPoints, false, 'catmullrom', 0.12);
  const tubeGeo = new THREE.TubeGeometry(mainCurve, 220, 0.09, 8, false);
  const tubeMat = new THREE.MeshBasicMaterial({
    color: 0x38bdf8,
    transparent: true,
    opacity: 0.78,
  });
  const mainTube = new THREE.Mesh(tubeGeo, tubeMat);
  routeGroup.add(mainTube);

  // Branch forward into Cockpit
  const cockpitBranchCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-4.2, 3.56, -3.5),
    new THREE.Vector3(-4.2, 3.56, -1.5),
    new THREE.Vector3(-4.2, 3.56, -0.3),
  ]);
  const cockpitTube = new THREE.Mesh(
    new THREE.TubeGeometry(cockpitBranchCurve, 24, 0.07, 6, false),
    new THREE.MeshBasicMaterial({ color: 0x10b981, transparent: true, opacity: 0.78 })
  );
  routeGroup.add(cockpitTube);

  // Moving glowing pulse beads travelling along the full tourist route
  const pulseBeads = [];
  const beadGeo = new THREE.SphereGeometry(0.19, 10, 10);
  const beadMat = new THREE.MeshBasicMaterial({ color: 0x67e8f9 });
  for (let i = 0; i < 24; i++) {
    const bead = new THREE.Mesh(beadGeo, beadMat);
    routeGroup.add(bead);
    pulseBeads.push({ mesh: bead, offset: i / 24 });
  }

  // Glowing waypoint floor rings at every tourist checkpoint
  const ringCoords = [
    [0, 3.3, 148.5],   // Arco Bienvenida / Paradero
    [0, 3.3, 120.0],   // Puertas Principales
    [0, 3.3, 104.0],   // Cola Check-in
    [0, 3.3, 89.5],    // e-Gates Boarding Pass
    [0, 3.3, 76.8],    // Arco Seguridad & Rayos X
    [0, 3.3, 55.2],    // Migraciones Perú
    [0, 3.3, 40.0],    // Duty Free & Gastronomía
    [0, 3.3, 14.5],    // Puerta A1
    [0, 3.5, -3.5],    // Cabina Manga
    [-4.2, 3.5, -3.5], // Ingreso Avión L1
    [-4.2, 3.5, -11],  // Asiento 4A
    [-4.2, 3.5, -0.4], // Cockpit
  ];
  const rings = [];
  const ringGeo = new THREE.RingGeometry(0.45, 0.6, 24);
  ringGeo.rotateX(-Math.PI / 2);
  const ringMat = new THREE.MeshBasicMaterial({
    color: 0x10b981,
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 0.74,
  });
  ringCoords.forEach(([rx, ry, rz]) => {
    const r = new THREE.Mesh(ringGeo, ringMat);
    r.position.set(rx, ry, rz);
    routeGroup.add(r);
    rings.push(r);
  });

  scene.add(routeGroup);

  // Full Realistic ~60-second Auto-Tour Waypoints (narrated step-by-step tourist journey!)
  const tourWaypoints = [
    {
      t: 0.00,
      pos: new THREE.Vector3(-4.0, 5.1, 151.0),
      look: new THREE.Vector3(0, 5.5, 128),
      narration: '1/10 Llegada al Aeropuerto JORGE PALACIOS (LIM): bajando del bus AeroDirecto y taxis en el viaducto de Salidas.',
    },
    {
      t: 0.08,
      pos: new THREE.Vector3(0, 5.0, 134.0),
      look: new THREE.Vector3(0, 5.6, 118),
      narration: '2/10 Cruzando la explanada con las banderas del Perú hacia las puertas principales del terminal.',
    },
    {
      t: 0.16,
      pos: new THREE.Vector3(0, 5.0, 115.0),
      look: new THREE.Vector3(-8, 5.4, 102),
      narration: '3/10 Hall de Salidas: revisando el vuelo LA-2462 en el tablero FIDS y los kioscos de auto check-in.',
    },
    {
      t: 0.24,
      pos: new THREE.Vector3(-5.5, 4.95, 104.5),
      look: new THREE.Vector3(-24, 4.8, 96.0),
      narration: '4/10 Cola de Check-in: turistas haciendo fila en los mostradores de LATAM Perú y cintas de equipaje en movimiento.',
    },
    {
      t: 0.32,
      pos: new THREE.Vector3(0, 4.95, 92.5),
      look: new THREE.Vector3(0, 5.1, 82.0),
      narration: '5/10 Control de Tarjeta de Embarque (e-Gates) e ingreso al filtro de Seguridad.',
    },
    {
      t: 0.40,
      pos: new THREE.Vector3(0, 4.95, 84.0),
      look: new THREE.Vector3(-4.5, 4.7, 74.5),
      narration: '6/10 Seguridad y Rayos X: revisa carteles de objetos prohibidos, bandejas en escáner y oficiales con detector manual.',
    },
    {
      t: 0.48,
      pos: new THREE.Vector3(0, 4.95, 74.0),
      look: new THREE.Vector3(-5.5, 4.7, 70.5),
      narration: '6/10 Pasando el arco detector de metales junto a la mesa de inspección secundaria de objetos peligrosos.',
    },
    {
      t: 0.56,
      pos: new THREE.Vector3(0, 4.95, 62.5),
      look: new THREE.Vector3(0, 4.9, 53.5),
      narration: '7/10 Migraciones Perú: control de pasaportes en cabinas y cruce por puertas biométricas Migracheck.',
    },
    {
      t: 0.64,
      pos: new THREE.Vector3(0, 4.95, 45.5),
      look: new THREE.Vector3(-12, 4.85, 36.5),
      narration: '8/10 Zona Comercial: recorriendo Duty Free Lima (pisco, perfumes) y Perú Plaza Gastronómica.',
    },
    {
      t: 0.72,
      pos: new THREE.Vector3(0, 4.95, 29.0),
      look: new THREE.Vector3(1.5, 4.9, 14.0),
      narration: '9/10 Sala de Embarque Puerta A1: fila de embarque Grupo 1 con vista a la Pista 16L/34R.',
    },
    {
      t: 0.79,
      pos: new THREE.Vector3(0, 5.02, 6.0),
      look: new THREE.Vector3(-0.6, 4.95, -3.5),
      narration: '9/10 Caminando por la Manga telescópica M-01 rumbo a la Puerta L1 del vuelo LA-2462.',
    },
    {
      t: 0.85,
      pos: new THREE.Vector3(0, 5.04, -3.5),
      look: new THREE.Vector3(-4.0, 4.95, -3.5),
      narration: '10/10 ¡Bienvenido a bordo! Cruzando la Puerta L1 hacia el interior de la nave.',
    },
    {
      t: 0.90,
      pos: new THREE.Vector3(-4.2, 4.95, -1.0),
      look: new THREE.Vector3(-4.2, 4.55, 2.2),
      narration: '10/10 Visita rápida a la Cabina de Mando (Cockpit) con instrumentación SPJC / LIM lista para despegue.',
    },
    {
      t: 0.95,
      pos: new THREE.Vector3(-4.2, 5.02, -5.5),
      look: new THREE.Vector3(-4.2, 4.85, -17.0),
      narration: '10/10 Avanzando por el pasillo de la cabina hacia tu Asiento 4A sobre el ala.',
    },
    {
      t: 1.00,
      pos: new THREE.Vector3(-5.4, 4.74, -11.0),
      look: new THREE.Vector3(-14.5, 4.15, -13.5),
      narration: '¡Asiento 4A (Ventanilla)! Recorrido completado en el Aeropuerto Internacional JORGE PALACIOS.',
    },
  ];

  function sampleTour(progress) {
    const p = THREE.MathUtils.clamp(progress, 0, 1);
    let seg = 0;
    for (let i = 0; i < tourWaypoints.length - 1; i++) {
      if (p >= tourWaypoints[i].t && p <= tourWaypoints[i + 1].t) {
        seg = i;
        break;
      }
    }
    const a = tourWaypoints[seg];
    const b = tourWaypoints[seg + 1];
    const localU = (p - a.t) / Math.max(0.0001, b.t - a.t);
    const smooth = localU * localU * (3 - 2 * localU);
    return {
      pos: new THREE.Vector3().lerpVectors(a.pos, b.pos, smooth),
      look: new THREE.Vector3().lerpVectors(a.look, b.look, smooth),
      narration: a.narration,
    };
  }

  function detectZone(pos) {
    const { x, y, z } = pos;
    if (y > 18) {
      if (z < -40) {
        return { name: 'Pistas 16L/34R & Nueva Torre ATC', status: 'Estado: Monitoreo aéreo en Lima (LIM)', step: 8 };
      }
      return { name: 'Maqueta JORGE PALACIOS (LIM)', status: 'Estado: Vista general Aeropuerto de Lima', step: 0 };
    }
    // Inside Hero Aircraft LA-2462
    if (x >= -6.4 && x <= -2.1 && z <= 2.5 && z >= -25.5 && y >= 3.2 && y <= 6.8) {
      if (z >= -1.8) {
        return { name: 'Cabina de Mando (Cockpit LA-2462)', status: 'Estado: En Cabina de Mando • SPJC / LIM', step: 7 };
      }
      return { name: 'Interior de la Nave (LA-2462)', status: 'Estado: A bordo del LA-2462 • Asiento 4A', step: 7 };
    }
    // Inside Manga de Conexión M-01
    if (x >= -2.2 && x <= 1.8 && z >= -5.2 && z <= 12.2 && y >= 3.0 && y <= 6.8) {
      return { name: 'Manga de Conexión M-01', status: 'Estado: Cruzando Manga M-01 hacia Puerta L1', step: 6 };
    }
    // Inside 108m JORGE PALACIOS Terminal Building (z = 12..120)
    if (x >= -54 && x <= 54 && z >= 12 && z <= 120.5 && y >= 3.0 && y <= 12.0) {
      if (z >= 91) {
        return { name: 'Terminal LIM • Cola & Check-in', status: 'Estado: En fila de Check-in y entrega de maletas', step: 2 };
      }
      if (z >= 66.5) {
        return { name: 'Terminal LIM • Seguridad y Rayos X', status: 'Estado: Control de Seguridad • Revisión de equipaje', step: 3 };
      }
      if (z >= 49.5) {
        return { name: 'Terminal LIM • Migraciones Perú', status: 'Estado: Control de Pasaportes • Migraciones', step: 4 };
      }
      if (z >= 29) {
        return { name: 'Terminal LIM • Duty Free & Gastronomía', status: 'Estado: Recorriendo Duty Free Lima & Plaza Perú', step: 5 };
      }
      return { name: 'Terminal LIM • Sala de Embarque A1', status: 'Estado: En Sala Puerta A1 • Listo para abordar', step: 6 };
    }
    // Elevated Departures Viaduct / Arrival Plaza (z = 120..156)
    if (x >= -70 && x <= 70 && z > 120.5 && z <= 160) {
      return { name: 'Llegada • Viaducto Salidas LIM', status: 'Estado: Llegada en AeroDirecto / Taxi al Terminal', step: 1 };
    }
    if (z < -40) {
      return { name: 'Plataforma & Pistas 16L/34R', status: 'Estado: Operaciones en Pista 16L/34R Lima', step: 8 };
    }
    return { name: 'Exteriores JORGE PALACIOS (Callao)', status: 'Estado: Acceso exterior Av. Morales Duárez', step: 1 };
  }

  // Interactive 2D Radar Mini-Map (Expanded for full JORGE PALACIOS LIM z ∈ [-135, 175])
  function renderMiniMap(ctx, width, height, cameraPos, cameraDir, flights, elapsed) {
    ctx.clearRect(0, 0, width, height);

    const toMX = (wx) => ((wx + 190) / 380) * width;
    const toMZ = (wz) => ((wz + 135) / 310) * height;

    ctx.fillStyle = '#06101e';
    ctx.fillRect(0, 0, width, height);

    ctx.strokeStyle = 'rgba(56, 189, 248, 0.1)';
    ctx.lineWidth = 1;
    for (let gx = 0; gx <= width; gx += 31) {
      ctx.beginPath();
      ctx.moveTo(gx, 0);
      ctx.lineTo(gx, height);
      ctx.stroke();
    }
    for (let gy = 0; gy <= height; gy += 28) {
      ctx.beginPath();
      ctx.moveTo(0, gy);
      ctx.lineTo(width, gy);
      ctx.stroke();
    }

    // Animated Radar Sweep centered on Nueva Torre ATC (92, 18)
    const tx = toMX(92);
    const tz = toMZ(18);
    const sweepAngle = (elapsed * 1.35) % (Math.PI * 2);
    ctx.save();
    ctx.translate(tx, tz);
    ctx.rotate(sweepAngle);
    const grad = ctx.createRadialGradient(0, 0, 2, 0, 0, 170);
    grad.addColorStop(0, 'rgba(34, 211, 238, 0.22)');
    grad.addColorStop(1, 'rgba(34, 211, 238, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.arc(0, 0, 170, -0.35, 0);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // Runway 16L / 34R
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(toMX(-160), toMZ(-108), toMX(160) - toMX(-160), toMZ(-76) - toMZ(-108));
    ctx.strokeStyle = 'rgba(226, 232, 240, 0.55)';
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(toMX(-154), toMZ(-92));
    ctx.lineTo(toMX(154), toMZ(-92));
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 7.5px JetBrains Mono, monospace';
    ctx.fillText('16L', toMX(-154), toMZ(-90));
    ctx.fillText('34R', toMX(132), toMZ(-90));

    // Taxiway Alpha
    ctx.strokeStyle = 'rgba(250, 204, 21, 0.45)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(toMX(-150), toMZ(-56));
    ctx.lineTo(toMX(150), toMZ(-56));
    ctx.stroke();

    // Expanded Terminal JORGE PALACIOS Blueprint (z = 12..120)
    const tLeft = toMX(-54);
    const tW = toMX(54) - tLeft;
    const tTop = toMZ(12);
    const tH = toMZ(120) - tTop;
    ctx.fillStyle = 'rgba(56, 189, 248, 0.14)';
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.65)';
    ctx.lineWidth = 1.2;
    ctx.fillRect(tLeft, tTop, tW, tH);
    ctx.strokeRect(tLeft, tTop, tW, tH);

    // Internal Zone Divider Lines (Salas / Duty Free / Migraciones / Seguridad / Check-in)
    ctx.strokeStyle = 'rgba(148, 197, 255, 0.28)';
    ctx.lineWidth = 0.8;
    [29, 50, 66, 90].forEach((zz) => {
      ctx.beginPath();
      ctx.moveTo(tLeft, toMZ(zz));
      ctx.lineTo(tLeft + tW, toMZ(zz));
      ctx.stroke();
    });

    // Viaducto de Llegada (z = 120..154)
    ctx.fillStyle = 'rgba(220, 38, 38, 0.18)';
    ctx.fillRect(toMX(-66), toMZ(120), toMX(66) - toMX(-66), toMZ(154) - toMZ(120));

    ctx.fillStyle = '#bae6fd';
    ctx.font = 'bold 7.5px Inter, sans-serif';
    ctx.fillText('JORGE PALACIOS', toMX(-34), toMZ(76));

    // Jet Bridges M-01, M-02, M-03
    ctx.strokeStyle = '#10b981';
    ctx.lineWidth = 2;
    [-38, 0, 38].forEach((gx) => {
      ctx.beginPath();
      ctx.moveTo(toMX(gx), toMZ(12));
      ctx.lineTo(toMX(gx), toMZ(-4));
      ctx.stroke();
    });

    // ATC Tower dot
    ctx.fillStyle = '#22d3ee';
    ctx.beginPath();
    ctx.arc(tx, tz, 3.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.font = '7px JetBrains Mono, monospace';
    ctx.fillText('ATC', tx + 5, tz + 3);

    // Live Aircraft Blips
    flights.forEach((f) => {
      const fx = toMX(f.position.x);
      const fz = toMZ(f.position.z);
      if (fx < -10 || fx > width + 10 || fz < -10 || fz > height + 10) return;

      ctx.fillStyle = f.isHero ? '#10b981' : '#f59e0b';
      ctx.beginPath();
      ctx.arc(fx, fz, f.isHero ? 4 : 3.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = f.isHero ? '#6ee7b7' : '#fde68a';
      ctx.font = 'bold 7.5px JetBrains Mono, monospace';
      ctx.fillText(f.callsign, fx + 5, fz - 3);
    });

    // Player / Camera Position & View Cone
    const px = THREE.MathUtils.clamp(toMX(cameraPos.x), 4, width - 4);
    const pz = THREE.MathUtils.clamp(toMZ(cameraPos.z), 4, height - 4);
    const lookAngle = Math.atan2(cameraDir.z, cameraDir.x);

    ctx.save();
    ctx.translate(px, pz);
    ctx.rotate(lookAngle);
    ctx.fillStyle = 'rgba(56, 189, 248, 0.35)';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.arc(0, 0, 18, -0.45, 0.45);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    ctx.fillStyle = '#38bdf8';
    ctx.beginPath();
    ctx.arc(px, pz, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.4;
    ctx.stroke();
  }

  return {
    routeGroup,
    sampleTour,
    detectZone,
    renderMiniMap,
    setPathVisible(visible) {
      routeGroup.visible = visible;
    },
    update(elapsed) {
      if (!routeGroup.visible) return;
      pulseBeads.forEach((b) => {
        const u = (elapsed * 0.085 + b.offset) % 1;
        mainCurve.getPointAt(u, b.mesh.position);
      });
      const pulseScale = 1 + Math.sin(elapsed * 3.8) * 0.14;
      rings.forEach((r) => {
        r.scale.setScalar(pulseScale);
      });
    },
  };
}
