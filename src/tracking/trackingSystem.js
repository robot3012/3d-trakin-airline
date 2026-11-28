import * as THREE from 'three';

export const JOURNEY_STEPS = [
  {
    index: 0,
    name: 'Maqueta Aeropuerto 09/27',
    desc: 'Vista general del aeropuerto: Landside (pasos 1 al 6) y Airside (Pista 09/27, ILS, VOR, PAPI, Torre, Hangares, Carga, Combustible y Bomberos).',
    mode: 'orbit',
    camPos: new THREE.Vector3(124, 88, 152),
    target: new THREE.Vector3(0, 6, 8),
    passengerStatus: 'Estado: Vista general Aeropuerto 09/27',
  },
  {
    index: 1,
    name: '1) Entra al Aeropuerto — Lado Tierra',
    desc: 'Accedes por la vía pública Lado Tierra al viaducto de entrada e ingresas por las puertas principales al Hall.',
    mode: 'walk',
    camPos: new THREE.Vector3(0, 4.95, 126.5),
    target: new THREE.Vector3(0, 5.2, 100),
    passengerStatus: 'Paso 1: Ingresando al aeropuerto (Lado Tierra)',
  },
  {
    index: 2,
    name: '2) Check-in — Maleta y Boarding Pass',
    desc: 'Haces fila en los mostradores de Check-in: entregas tu maleta en la cinta y recibes tu boarding pass.',
    mode: 'walk',
    camPos: new THREE.Vector3(-4, 4.95, 89.5),
    target: new THREE.Vector3(-24, 4.8, 78.5),
    passengerStatus: 'Paso 2: Check-in • Maleta entregada y Boarding Pass listo',
  },
  {
    index: 3,
    name: '3) Migraciones de Salida',
    desc: 'Control de pasaportes y documentos de viaje en las cabinas de Migraciones de Salida.',
    mode: 'walk',
    camPos: new THREE.Vector3(0, 4.95, 69.5),
    target: new THREE.Vector3(0, 4.85, 60.5),
    passengerStatus: 'Paso 3: Pasando Migraciones de Salida',
  },
  {
    index: 4,
    name: '4) Control de Seguridad — El Arco',
    desc: 'Pones mochila, celular, correa y casaca en la bandeja → pasan por Rayos X → cruzas el arco detector → recoges tus cosas.',
    mode: 'walk',
    camPos: new THREE.Vector3(0, 4.95, 53.5),
    target: new THREE.Vector3(1.2, 4.7, 43.0),
    passengerStatus: 'Paso 4: Control de Seguridad • Bandeja, Rayos X y El Arco',
  },
  {
    index: 5,
    name: '5) Sala de Embarque Nacional (Puerta 22)',
    desc: 'Caminas al Ala Nacional hacia la Puerta 22 y abordas el avión estático OB-220-NAC por la manga.',
    mode: 'walk',
    camPos: new THREE.Vector3(-34, 4.95, 29.0),
    target: new THREE.Vector3(-38, 4.85, 10.0),
    passengerStatus: 'Paso 5: Sala Nacional • Puerta 22 • Abordaje',
  },
  {
    index: 6,
    name: '6) Sala Internacional (Puerta 16) & Abordaje',
    desc: 'Caminas al Ala Internacional hacia la Puerta 16, cruzas la manga telescópica y subes al avión estático OB-160-INT.',
    mode: 'walk',
    camPos: new THREE.Vector3(0, 4.98, 22.0),
    target: new THREE.Vector3(0, 4.9, -2.0),
    passengerStatus: 'Paso 6: Sala Internacional • Puerta 16 → Subir al avión',
  },
  {
    index: 7,
    name: 'AIRSIDE • Pista 09/27 y Radioayudas',
    desc: 'Explora la pista 09/27 (umbral desplazado, punto de visada, zona de parada, PAPI, punto de espera), ILS, VOR, parqueo remoto y servicios.',
    mode: 'orbit',
    camPos: new THREE.Vector3(-115, 34, -46),
    target: new THREE.Vector3(-60, 2, -92),
    passengerStatus: 'AIRSIDE: Pista 09/27, ILS, VOR y Plataforma',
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
  securityCheck: {
    camPos: new THREE.Vector3(1.5, 4.95, 52.0),
    target: new THREE.Vector3(2.4, 4.4, 44.5),
    mode: 'walk',
    step: 4,
    desc: 'Control de Seguridad: bandejas (mochila, celular, correa, casaca) pasando por Rayos X, El Arco y mesa de recojo.',
  },
  baggageClaim: {
    camPos: new THREE.Vector3(-16, 5.0, 84.5),
    target: new THREE.Vector3(-30, 4.5, 77.5),
    mode: 'walk',
    step: 2,
    desc: 'Mostradores de Check-in: entrega de maleta en cinta y emisión de boarding pass.',
  },
  rampGSE: {
    camPos: new THREE.Vector3(-25, 11.5, -24),
    target: new THREE.Vector3(-10, 3.6, -13),
    mode: 'orbit',
    step: 7,
    desc: 'Rampa / Plataforma con aeronaves estacionadas en Puerta 22 y Puerta 16 junto a las mangas.',
  },
  hangars: {
    camPos: new THREE.Vector3(76, 20, 16),
    target: new THREE.Vector3(126, 6, -14),
    mode: 'orbit',
    step: 7,
    desc: 'Mantenimiento y Hangares MRO (Sector Este) con techo dientes de sierra y aeronave estática OB-194-MRO.',
  },
  seat4A: {
    camPos: SEAT_4A_VIEW.camPos,
    target: SEAT_4A_VIEW.target,
    mode: 'walk',
    step: 6,
    desc: 'Abordaje completado — Vista desde el Asiento 4A mirando el ala y la Pista 09/27.',
  },
  cockpit: {
    camPos: COCKPIT_VIEW.camPos,
    target: COCKPIT_VIEW.target,
    mode: 'walk',
    step: 6,
    desc: 'Cabina de pilotos (Cockpit) del vuelo internacional Puerta 16.',
  },
};

// Clean 2-Tab Exposition Guide matching the exact LANDSIDE (1–6) & AIRSIDE (20 items) outline!
export const EXPOSITION_ITEMS = [
  // ================= LANDSIDE (1–6) =================
  {
    id: 'ls-1-entrada',
    zone: 'landside',
    zoneLabel: 'LANDSIDE • Paso 1 de 6',
    title: '1) Entra al aeropuerto — Lado Tierra',
    summary: 'Acceso público Lado Tierra con viaducto de entrada e ingreso principal al Hall de Salidas con pantallas de vuelos.',
    camPos: new THREE.Vector3(0, 5.1, 127.0),
    target: new THREE.Vector3(0, 5.4, 98.0),
    mode: 'walk',
    cutaway: false,
  },
  {
    id: 'ls-2-checkin',
    zone: 'landside',
    zoneLabel: 'LANDSIDE • Paso 2 de 6',
    title: '2) Check-in — Maleta y Boarding Pass',
    summary: 'Dejas tu maleta en la cinta transportadora del mostrador y el agente te entrega tu boarding pass (tarjeta de embarque).',
    camPos: new THREE.Vector3(-10, 5.1, 88.5),
    target: new THREE.Vector3(-28, 4.7, 77.5),
    mode: 'walk',
    cutaway: false,
  },
  {
    id: 'ls-3-migraciones',
    zone: 'landside',
    zoneLabel: 'LANDSIDE • Paso 3 de 6',
    title: '3) Migraciones de salida',
    summary: 'Control de pasaportes y documentos de viaje en las cabinas de oficiales de Migraciones antes de pasar a seguridad.',
    camPos: new THREE.Vector3(0, 5.0, 69.5),
    target: new THREE.Vector3(0, 4.8, 61.5),
    mode: 'walk',
    cutaway: false,
  },
  {
    id: 'ls-4-seguridad',
    zone: 'landside',
    zoneLabel: 'LANDSIDE • Paso 4 de 6',
    title: '4) Control de seguridad — El arco',
    summary: 'Pones mochila, celular, correa y casaca en la bandeja → pasan por Rayos X → pasas por el arco detector → recoges tus cosas.',
    camPos: new THREE.Vector3(0.5, 5.0, 53.2),
    target: new THREE.Vector3(1.5, 4.5, 44.0),
    mode: 'walk',
    cutaway: false,
  },
  {
    id: 'ls-5-nacional',
    zone: 'landside',
    zoneLabel: 'LANDSIDE • Paso 5 de 6',
    title: '5) Sala de embarque Nacional (Puerta 22)',
    summary: 'Caminas hacia el Ala Nacional hasta la Puerta 22 y subes por la manga al avión estático OB-220-NAC.',
    camPos: new THREE.Vector3(-32, 5.0, 31.0),
    target: new THREE.Vector3(-38, 4.8, 12.0),
    mode: 'walk',
    cutaway: false,
  },
  {
    id: 'ls-6-internacional',
    zone: 'landside',
    zoneLabel: 'LANDSIDE • Paso 6 de 6',
    title: '6) Sala de embarque Internacional (Puerta 16)',
    summary: 'Caminas hacia el Ala Internacional hasta la Puerta 16, cruzas la manga telescópica y subes al avión estático OB-160-INT.',
    camPos: new THREE.Vector3(0, 5.0, 23.0),
    target: new THREE.Vector3(0, 4.9, 2.0),
    mode: 'walk',
    cutaway: false,
  },

  // ================= AIRSIDE (ALL 20 ELEMENTS!) =================
  {
    id: 'as-umbral-stopway',
    zone: 'airside',
    zoneLabel: 'AIRSIDE • Pista 09/27',
    title: 'Zona de parada, Señal anterior y Umbral desplazado',
    summary: 'En cabecera 09: Zona de parada (chevrones amarillos), señal anterior al umbral (flechas blancas), umbral desplazado (barra transversal) y teclas de umbral.',
    camPos: new THREE.Vector3(-156, 26, -54),
    target: new THREE.Vector3(-144, 0.5, -92),
    mode: 'orbit',
    cutaway: false,
  },
  {
    id: 'as-pista-marcas',
    zone: 'airside',
    zoneLabel: 'AIRSIDE • Pista 09/27',
    title: 'Designador 09/27, Punto de visada, Eje y Franja lateral',
    summary: 'Designadores 09 y 27, secuencia 3 rayas → Punto de visada (grande) → 2 rayas → 1 raya, eje de pista discontinuo y franja lateral blanca.',
    camPos: new THREE.Vector3(-96, 28, -50),
    target: new THREE.Vector3(-74, 0.5, -92),
    mode: 'orbit',
    cutaway: false,
  },
  {
    id: 'as-papi',
    zone: 'airside',
    zoneLabel: 'AIRSIDE • Pista 09/27',
    title: 'Luces PAPI (2 blancas y 2 rojas = 4 luces)',
    summary: 'Indicador visual de senda de aproximación con 4 cajas (2 luces blancas + 2 luces rojas indicando descenso correcto de 3°).',
    camPos: new THREE.Vector3(-92, 9, -62),
    target: new THREE.Vector3(-76, 0.8, -68),
    mode: 'orbit',
    cutaway: false,
  },
  {
    id: 'as-espera-rodaje',
    zone: 'airside',
    zoneLabel: 'AIRSIDE • Rodaje',
    title: 'Punto de espera (09-27) y Calles de rodaje',
    summary: 'Calles de rodaje Alpha (A1–A4) con línea amarilla, luces azules y Puntos de espera (2 líneas continuas + 2 discontinuas, cartel rojo 09-27 y luces Wig-Wag).',
    camPos: new THREE.Vector3(-42, 14, -48),
    target: new THREE.Vector3(-50, 0.8, -70),
    mode: 'orbit',
    cutaway: false,
  },
  {
    id: 'as-plataforma',
    zone: 'airside',
    zoneLabel: 'AIRSIDE • Operaciones',
    title: 'Rampa / Plataforma (Puertas 22, 16 y 18)',
    summary: 'Plataforma de concreto de estacionamiento con líneas guía amarillas, barras de parada, perímetros rojos y mangas telescópicas.',
    camPos: new THREE.Vector3(-26, 18, -32),
    target: new THREE.Vector3(-8, 3.8, -10),
    mode: 'orbit',
    cutaway: false,
  },
  {
    id: 'as-torre',
    zone: 'airside',
    zoneLabel: 'AIRSIDE • Control',
    title: 'Torre de control (ATC)',
    summary: 'Torre escultórica tipo tulipán con exoesqueleto de cobre y cabina panorámica circular (Sector Este): controla la Pista 09/27.',
    camPos: new THREE.Vector3(36, 42, 58),
    target: new THREE.Vector3(82, 28, 18),
    mode: 'orbit',
    cutaway: false,
  },
  {
    id: 'as-remoto',
    zone: 'airside',
    zoneLabel: 'AIRSIDE • Estacionamiento',
    title: 'Parqueo remoto (Posiciones R-01 y R-02)',
    summary: 'Posiciones remotas de estacionamiento en Plataforma Oeste sin manga telescópica con avión estático OB-304-REM en R-01.',
    camPos: new THREE.Vector3(-56, 20, 14),
    target: new THREE.Vector3(-84, 3, -18),
    mode: 'orbit',
    cutaway: false,
  },
  {
    id: 'as-ils-gs',
    zone: 'airside',
    zoneLabel: 'AIRSIDE • Radioayudas',
    title: 'Estación ILS — Senda de Planeo (GS)',
    summary: 'Torre de antenas rojo/blanco al norte del punto de visada 09 que transmite la guía vertical de descenso de 3° junto a su caseta a cuadros.',
    camPos: new THREE.Vector3(-60, 16, -142),
    target: new THREE.Vector3(-86, 5, -121),
    mode: 'orbit',
    cutaway: false,
  },
  {
    id: 'as-ils-loc',
    zone: 'airside',
    zoneLabel: 'AIRSIDE • Radioayudas',
    title: 'Estación ILS — Localizador (LOC)',
    summary: 'Arreglo de 12 antenas dipolo alineado con el eje de pista tras la zona de parada Este (cabecera 27) que da la guía lateral exacta.',
    camPos: new THREE.Vector3(160, 12, -74),
    target: new THREE.Vector3(183, 2.5, -92),
    mode: 'orbit',
    cutaway: false,
  },
  {
    id: 'as-vor',
    zone: 'airside',
    zoneLabel: 'AIRSIDE • Radioayudas',
    title: 'Estación VOR / DME',
    summary: 'Radioayuda omnidireccional Doppler VOR con disco contrapeso circular, cono central, mástil DME y anillo de 16 antenas.',
    camPos: new THREE.Vector3(16, 15, -142),
    target: new THREE.Vector3(42, 4.5, -125),
    mode: 'orbit',
    cutaway: false,
  },
  {
    id: 'as-hangares',
    zone: 'airside',
    zoneLabel: 'AIRSIDE • Soporte Técnico',
    title: 'Mantenimiento y Hangares (MRO)',
    summary: 'Hangar moderno con techo dientes de sierra (Sector Este-Norte), plataforma técnica, andamios y aeronave estática OB-194-MRO.',
    camPos: new THREE.Vector3(76, 20, 16),
    target: new THREE.Vector3(126, 6, -14),
    mode: 'orbit',
    cutaway: false,
  },
  {
    id: 'as-carga',
    zone: 'airside',
    zoneLabel: 'AIRSIDE • Logística',
    title: 'Terminal de carga',
    summary: 'Complejo logístico escalonado (Sector Oeste) con plataforma, 5 muelles de carga y contenedores ULD.',
    camPos: new THREE.Vector3(-82, 26, 86),
    target: new THREE.Vector3(-122, 6, 42),
    mode: 'orbit',
    cutaway: false,
  },
  {
    id: 'as-combustible',
    zone: 'airside',
    zoneLabel: 'AIRSIDE • Suministro',
    title: 'Estaciones de combustible (Granja JET A-1)',
    summary: 'Tanques esféricos Hortonsphere y tanque horizontal JET A-1 (UN 1863) en Sector Este con dique de contención e isla de despacho.',
    camPos: new THREE.Vector3(114, 22, 82),
    target: new THREE.Vector3(148, 6, 44),
    mode: 'orbit',
    cutaway: false,
  },
  {
    id: 'as-bomberos',
    zone: 'airside',
    zoneLabel: 'AIRSIDE • Emergencias',
    title: 'Bomberos aeronáuticos (SEI / ARFF)',
    summary: 'Cuartel de rescate con techo en voladizo, 3 bahías y torre de vigilancia (Sector Oeste-Norte) a menos de 2 min de la pista 09/27.',
    camPos: new THREE.Vector3(-96, 18, -74),
    target: new THREE.Vector3(-128, 5, -40),
    mode: 'orbit',
    cutaway: false,
  },
];

export function createTrackingSystem(scene) {
  const routeGroup = new THREE.Group();
  routeGroup.name = 'Tracking3DPath';

  // Main continuous Landside -> Puerta 16 Internacional -> Manga path (pure infrastructure)
  const mainPoints = [
    new THREE.Vector3(0, 3.36, 128.0),   // 1) Entra al aeropuerto
    new THREE.Vector3(0, 3.36, 102.0),   // Puertas principales
    new THREE.Vector3(0, 3.36, 85.0),    // 2) Check-in
    new THREE.Vector3(0, 3.36, 72.0),    // 3) Migraciones de salida
    new THREE.Vector3(0, 3.36, 62.5),    // Cabinas Migraciones
    new THREE.Vector3(0, 3.36, 54.0),    // 4) Seguridad: bandejas
    new THREE.Vector3(0, 3.36, 46.8),    // El Arco detector
    new THREE.Vector3(0, 3.36, 40.5),    // Recoge tus cosas
    new THREE.Vector3(0, 3.36, 26.0),    // 6) Sala Internacional Puerta 16
    new THREE.Vector3(0, 3.38, 12.0),    // Manga Puerta 16
    new THREE.Vector3(0, 3.56, -3.5),    // Cabina Manga
    new THREE.Vector3(-4.2, 3.56, -3.5), // Puerta L1 del avión estático
    new THREE.Vector3(-4.2, 3.56, -11.0),// Interior del avión (Asiento 4A)
  ];

  const mainCurve = new THREE.CatmullRomCurve3(mainPoints, false, 'catmullrom', 0.12);
  const mainTube = new THREE.Mesh(
    new THREE.TubeGeometry(mainCurve, 200, 0.09, 8, false),
    new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.78 })
  );
  routeGroup.add(mainTube);

  // Branch West to 5) Sala Nacional — Puerta 22!
  const natBranchCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 3.36, 36.5),
    new THREE.Vector3(-20, 3.36, 34.0),
    new THREE.Vector3(-38, 3.36, 26.0),
    new THREE.Vector3(-38, 3.36, 12.0),
  ]);
  const natTube = new THREE.Mesh(
    new THREE.TubeGeometry(natBranchCurve, 48, 0.08, 6, false),
    new THREE.MeshBasicMaterial({ color: 0xf59e0b, transparent: true, opacity: 0.82 })
  );
  routeGroup.add(natTube);

  const pulseBeads = [];
  const beadGeo = new THREE.SphereGeometry(0.19, 10, 10);
  const beadMat = new THREE.MeshBasicMaterial({ color: 0x67e8f9 });
  for (let i = 0; i < 20; i++) {
    const bead = new THREE.Mesh(beadGeo, beadMat);
    routeGroup.add(bead);
    pulseBeads.push({ mesh: bead, offset: i / 20 });
  }

  const ringCoords = [
    [0, 3.3, 126.0], [0, 3.3, 102.0], [0, 3.3, 83.0],
    [0, 3.3, 62.5], [0, 3.3, 46.8], [-38, 3.3, 14.5],
    [0, 3.3, 14.5], [0, 3.5, -3.5],
  ];
  const rings = [];
  const ringGeo = new THREE.RingGeometry(0.45, 0.6, 24);
  ringGeo.rotateX(-Math.PI / 2);
  const ringMat = new THREE.MeshBasicMaterial({ color: 0x10b981, side: THREE.DoubleSide, transparent: true, opacity: 0.74 });
  ringCoords.forEach(([rx, ry, rz]) => {
    const r = new THREE.Mesh(ringGeo, ringMat);
    r.position.set(rx, ry, rz);
    routeGroup.add(r);
    rings.push(r);
  });
  scene.add(routeGroup);

  // Full 6-Step Landside -> Abordaje Auto-Tour
  const tourWaypoints = [
    { t: 0.00, pos: new THREE.Vector3(0, 5.1, 128.0), look: new THREE.Vector3(0, 5.4, 102), narration: '1) Entra al aeropuerto — Lado Tierra: cruzando el viaducto hacia las puertas principales.' },
    { t: 0.14, pos: new THREE.Vector3(0, 5.0, 98.0), look: new THREE.Vector3(-12, 5.2, 82), narration: '2) Check-in: observa las pantallas de vuelos, dejas tu maleta en la cinta y te dan tu boarding pass.' },
    { t: 0.28, pos: new THREE.Vector3(-4, 4.95, 83.0), look: new THREE.Vector3(-22, 4.8, 77), narration: '2) Mostradores de Check-in: entrega de maleta y emisión de boarding pass.' },
    { t: 0.42, pos: new THREE.Vector3(0, 4.95, 69.5), look: new THREE.Vector3(0, 4.85, 60), narration: '3) Migraciones de salida: control de pasaportes en cabinas antes de seguridad.' },
    { t: 0.56, pos: new THREE.Vector3(0, 4.95, 53.5), look: new THREE.Vector3(2.0, 4.6, 46), narration: '4) Control de seguridad: pones mochila, celular, correa y casaca en la bandeja para Rayos X.' },
    { t: 0.68, pos: new THREE.Vector3(0, 4.95, 45.0), look: new THREE.Vector3(0, 4.8, 38), narration: '4) Pasas por El Arco detector de metales y recoges tus cosas al salir.' },
    { t: 0.78, pos: new THREE.Vector3(-14, 4.98, 31.0), look: new THREE.Vector3(-36, 4.85, 14), narration: '5) Sala de embarque Nacional — Puerta 22 y pasarela de abordaje.' },
    { t: 0.90, pos: new THREE.Vector3(0, 4.98, 19.0), look: new THREE.Vector3(0, 4.9, -2), narration: '6) Sala de embarque Internacional — Puerta 16 hacia la manga de abordaje.' },
    { t: 0.95, pos: new THREE.Vector3(0, 5.04, -3.2), look: new THREE.Vector3(-4.2, 4.95, -3.5), narration: '6) Abordaje: cruzando la manga hacia la puerta del avión estático OB-160-INT.' },
    { t: 1.00, pos: new THREE.Vector3(-4.2, 4.95, -8.5), look: new THREE.Vector3(-4.2, 4.6, -16.0), narration: '¡Abordaje completado en el avión de Puerta 16! Todo estático y listo para explorar.' },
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
      if (z < -35) return { name: 'AIRSIDE • Pista 09/27 y Radioayudas', status: 'AIRSIDE: Pista 09/27, PAPI, ILS, VOR', step: 7 };
      return { name: 'Maqueta Aeropuerto 09/27', status: 'Vista general Landside & Airside', step: 0 };
    }
    if (x >= -6.4 && x <= -2.1 && z <= 2.5 && z >= -25.5 && y >= 3.2 && y <= 6.8) {
      return { name: 'Abordaje • Interior del Avión (Puerta 16)', status: 'Paso 6: A bordo del avión OB-160-INT', step: 6 };
    }
    if (x >= -2.2 && x <= 1.8 && z >= -5.2 && z <= 12.2 && y >= 3.0 && y <= 6.8) {
      return { name: 'Abordaje • Manga Puerta 16', status: 'Paso 6: Pasarela telescópica hacia el avión', step: 6 };
    }
    if (x >= -54 && x <= 54 && z >= 12 && z <= 102.5 && y >= 3.0 && y <= 12.0) {
      if (z >= 90) return { name: '1) Entra al Aeropuerto — Hall', status: 'Paso 1: Lado Tierra — Entrada', step: 1 };
      if (z >= 73) return { name: '2) Check-in — Maleta y Boarding Pass', status: 'Paso 2: Facturación y maletas', step: 2 };
      if (z >= 57) return { name: '3) Migraciones de Salida', status: 'Paso 3: Control de pasaportes', step: 3 };
      if (z >= 39) return { name: '4) Control de Seguridad — El Arco', status: 'Paso 4: Bandeja, Rayos X y Arco', step: 4 };
      if (x < -11) return { name: '5) Sala Nacional — Puerta 22', status: 'Paso 5: Embarque Nacional Puerta 22', step: 5 };
      return { name: '6) Sala Internacional — Puerta 16', status: 'Paso 6: Embarque Internacional Puerta 16', step: 6 };
    }
    if (z > 102.5 && z <= 145) {
      return { name: '1) Acceso Lado Tierra', status: 'Paso 1: Llegada al aeropuerto', step: 1 };
    }
    return { name: 'AIRSIDE • Pista 09/27 y Servicios', status: 'AIRSIDE: Plataforma, Pista 09/27, ILS, VOR', step: 7 };
  }

  function renderMiniMap(ctx, width, height, cameraPos, cameraDir, flights, elapsed) {
    ctx.clearRect(0, 0, width, height);
    const toMX = (wx) => ((wx + 190) / 380) * width;
    const toMZ = (wz) => ((wz + 140) / 315) * height;

    ctx.fillStyle = '#06101e';
    ctx.fillRect(0, 0, width, height);

    ctx.strokeStyle = 'rgba(56, 189, 248, 0.1)';
    ctx.lineWidth = 1;
    for (let gx = 0; gx <= width; gx += 31) {
      ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, height); ctx.stroke();
    }
    for (let gy = 0; gy <= height; gy += 28) {
      ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(width, gy); ctx.stroke();
    }

    // Radar sweep centered on East Tulip ATC Tower (+82, 18)
    const tx = toMX(82);
    const tz = toMZ(18);
    const sweepAngle = (elapsed * 1.35) % (Math.PI * 2);
    ctx.save();
    ctx.translate(tx, tz);
    ctx.rotate(sweepAngle);
    const grad = ctx.createRadialGradient(0, 0, 2, 0, 0, 170);
    grad.addColorStop(0, 'rgba(245, 158, 11, 0.24)');
    grad.addColorStop(1, 'rgba(245, 158, 11, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 170, -0.35, 0); ctx.closePath(); ctx.fill();
    ctx.restore();

    // Runway 09 / 27
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(toMX(-168), toMZ(-108), toMX(168) - toMX(-168), toMZ(-76) - toMZ(-108));
    ctx.strokeStyle = 'rgba(226, 232, 240, 0.55)';
    ctx.setLineDash([4, 4]);
    ctx.beginPath(); ctx.moveTo(toMX(-154), toMZ(-92)); ctx.lineTo(toMX(154), toMZ(-92)); ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 8px JetBrains Mono, monospace';
    ctx.fillText('09', toMX(-154), toMZ(-90));
    ctx.fillText('27', toMX(136), toMZ(-90));

    // Taxiway Alpha + Angled Rapid-Exit Taxiways A2 & A3
    ctx.strokeStyle = 'rgba(250, 204, 21, 0.5)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(toMX(-150), toMZ(-56)); ctx.lineTo(toMX(150), toMZ(-56));
    ctx.moveTo(toMX(-42), toMZ(-56)); ctx.lineTo(toMX(-58), toMZ(-92));
    ctx.moveTo(toMX(42), toMZ(-56)); ctx.lineTo(toMX(58), toMZ(-92));
    ctx.stroke();

    // Distinct Hourglass / T-Rotunda Terminal Blueprint (Wide Airside Wing + Narrow Spine + South Rotunda)
    ctx.fillStyle = 'rgba(245, 158, 11, 0.16)';
    ctx.strokeStyle = 'rgba(245, 158, 11, 0.72)';
    ctx.lineWidth = 1.2;
    // Airside Gull-Wing Pier
    ctx.fillRect(toMX(-56), toMZ(12), toMX(56) - toMX(-56), toMZ(38) - toMZ(12));
    ctx.strokeRect(toMX(-56), toMZ(12), toMX(56) - toMX(-56), toMZ(38) - toMZ(12));
    // Narrow Glass Spine
    ctx.fillRect(toMX(-20), toMZ(38), toMX(20) - toMX(-20), toMZ(72) - toMZ(38));
    ctx.strokeRect(toMX(-20), toMZ(38), toMX(20) - toMX(-20), toMZ(72) - toMZ(38));
    // South Check-in Rotunda
    ctx.fillRect(toMX(-46), toMZ(72), toMX(46) - toMX(-46), toMZ(102) - toMZ(72));
    ctx.strokeRect(toMX(-46), toMZ(72), toMX(46) - toMX(-46), toMZ(102) - toMZ(72));
    ctx.fillStyle = '#fde68a';
    ctx.font = 'bold 7px Inter, sans-serif';
    ctx.fillText('P22 NAC', toMX(-48), toMZ(28));
    ctx.fillStyle = '#bae6fd';
    ctx.fillText('P16 INT', toMX(4), toMZ(28));

    // East ATC Tower dot
    ctx.fillStyle = '#f59e0b';
    ctx.beginPath(); ctx.arc(tx, tz, 3.2, 0, Math.PI * 2); ctx.fill();
    ctx.font = '7px JetBrains Mono, monospace';
    ctx.fillText('ATC', tx + 5, tz + 3);

    // Flights
    flights.forEach((f) => {
      const fx = toMX(f.position.x);
      const fz = toMZ(f.position.z);
      if (fx < -10 || fx > width + 10 || fz < -10 || fz > height + 10) return;
      ctx.fillStyle = f.isHero ? '#10b981' : '#f59e0b';
      ctx.beginPath(); ctx.arc(fx, fz, f.isHero ? 4 : 3.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = f.isHero ? '#6ee7b7' : '#fde68a';
      ctx.font = 'bold 7.5px JetBrains Mono, monospace';
      ctx.fillText(f.callsign, fx + 5, fz - 3);
    });

    // Camera Dot
    const px = THREE.MathUtils.clamp(toMX(cameraPos.x), 4, width - 4);
    const pz = THREE.MathUtils.clamp(toMZ(cameraPos.z), 4, height - 4);
    const lookAngle = Math.atan2(cameraDir.z, cameraDir.x);
    ctx.save();
    ctx.translate(px, pz);
    ctx.rotate(lookAngle);
    ctx.fillStyle = 'rgba(56, 189, 248, 0.35)';
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 18, -0.45, 0.45); ctx.closePath(); ctx.fill();
    ctx.restore();
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath(); ctx.arc(px, pz, 4, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 1.4; ctx.stroke();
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
        const u = (elapsed * 0.095 + b.offset) % 1;
        mainCurve.getPointAt(u, b.mesh.position);
      });
      const pulseScale = 1 + Math.sin(elapsed * 3.8) * 0.14;
      rings.forEach((r) => r.scale.setScalar(pulseScale));
    },
  };
}
