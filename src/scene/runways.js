import * as THREE from 'three';
import {
  createRunwayTexture,
  createApronTexture,
  createGrassTexture,
  createSignTexture,
  createZoneBannerTexture,
  createSpaceTagTexture,
  createStopwayChevronTexture,
  createHoldShortMarkingTexture,
  createRunwayHoldSignTexture,
  createTaxiwaySignTexture,
} from '../utils/textures.js';

// DISTINCT AIRPORT CAMPUS & AIRFIELD SHAPE:
// - Warm Sandstone & Copper Architectural Base
// - Angled 45° Rapid-Exit Taxiways (A2 / A3) + End Connectors (A1 / A4)
// - Curved Semicircular Landside Plaza + Landscaped Roundabout Boulevard
// - Two Open Side Courtyards with Turquoise Reflecting Pools flanking the Hourglass Terminal Spine
export function buildRunwaysAndGround(scene) {
  const group = new THREE.Group();
  group.name = 'AirportGroundAndRunways_09_27';

  const baseWidth = 380;
  const baseDepth = 324;
  const baseCenterZ = 18;

  // Warm Charcoal-Stone Pedestal with Copper Architectural Rim
  const pedestal = new THREE.Mesh(
    new THREE.BoxGeometry(baseWidth, 5, baseDepth),
    new THREE.MeshStandardMaterial({ color: 0x1c1917, roughness: 0.76, metalness: 0.22 })
  );
  pedestal.position.set(0, -2.55, baseCenterZ);
  pedestal.receiveShadow = true;
  group.add(pedestal);

  const rimMat = new THREE.MeshStandardMaterial({
    color: 0xf59e0b,
    emissive: 0xb45309,
    emissiveIntensity: 0.35,
    roughness: 0.32,
    metalness: 0.72,
  });
  const rimFront = new THREE.Mesh(new THREE.BoxGeometry(baseWidth + 1.2, 0.35, 0.6), rimMat);
  rimFront.position.set(0, -0.25, baseCenterZ + baseDepth / 2);
  const rimBack = rimFront.clone();
  rimBack.position.z = baseCenterZ - baseDepth / 2;
  const rimLeft = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.35, baseDepth + 1.2), rimMat);
  rimLeft.position.set(-baseWidth / 2, -0.25, baseCenterZ);
  const rimRight = rimLeft.clone();
  rimRight.position.x = baseWidth / 2;
  group.add(rimFront, rimBack, rimLeft, rimRight);

  // 1. Warm Mediterranean Highland Terrain (distinct golden-olive ground tone)
  const grass = new THREE.Mesh(
    new THREE.PlaneGeometry(baseWidth - 2, baseDepth - 2),
    new THREE.MeshStandardMaterial({ map: createGrassTexture(), color: 0xd6d3a8, roughness: 0.94, metalness: 0.02 })
  );
  grass.rotation.x = -Math.PI / 2;
  grass.position.set(0, 0, baseCenterZ);
  grass.receiveShadow = true;
  group.add(grass);

  // 2. Sweeping Curved-Edge Apron / Plataforma (Puertas 22, 16, 18)
  const apronMat = new THREE.MeshStandardMaterial({ map: createApronTexture(), roughness: 0.86, metalness: 0.05 });
  const apron = new THREE.Mesh(new THREE.PlaneGeometry(188, 60), apronMat);
  apron.rotation.x = -Math.PI / 2;
  apron.position.set(0, 0.03, -17);
  apron.receiveShadow = true;
  group.add(apron);

  // 3. Calles de Rodaje — Parallel Taxiway Alpha (z = -56) + End Connectors (A1, A4) + ANGLED 45° RAPID-EXIT TAXIWAYS (A2, A3)!
  const asphaltMat = new THREE.MeshStandardMaterial({ color: 0x262d38, roughness: 0.9, metalness: 0.05 });
  const yellowLineMat = new THREE.MeshBasicMaterial({ color: 0xfacc15 });

  const taxiAlpha = new THREE.Mesh(new THREE.PlaneGeometry(320, 15), asphaltMat);
  taxiAlpha.rotation.x = -Math.PI / 2;
  taxiAlpha.position.set(0, 0.035, -56);
  taxiAlpha.receiveShadow = true;
  group.add(taxiAlpha);

  const mainTaxiLine = new THREE.Mesh(new THREE.PlaneGeometry(304, 0.55), yellowLineMat);
  mainTaxiLine.rotation.x = -Math.PI / 2;
  mainTaxiLine.position.set(0, 0.055, -56);
  group.add(mainTaxiLine);

  // End perpendicular connectors A1 (-128) & A4 (+128)
  [-128, 128].forEach((cx) => {
    const conn = new THREE.Mesh(new THREE.PlaneGeometry(14, 38), asphaltMat);
    conn.rotation.x = -Math.PI / 2;
    conn.position.set(cx, 0.036, -74);
    group.add(conn);

    const line = new THREE.Mesh(new THREE.PlaneGeometry(0.55, 28), yellowLineMat);
    line.rotation.x = -Math.PI / 2;
    line.position.set(cx, 0.055, -70);
    group.add(line);
  });

  // Distinct 45-degree High-Speed Rapid-Exit Taxiways A2 (West) & A3 (East)!
  [
    { cx: -50, tilt: 0.42 },
    { cx: 50, tilt: -0.42 },
  ].forEach(({ cx, tilt }) => {
    const rapid = new THREE.Mesh(new THREE.PlaneGeometry(14, 42), asphaltMat);
    rapid.rotation.x = -Math.PI / 2;
    rapid.rotation.z = tilt;
    rapid.position.set(cx, 0.036, -74);
    group.add(rapid);

    const rapidLine = new THREE.Mesh(new THREE.PlaneGeometry(0.55, 34), yellowLineMat);
    rapidLine.rotation.x = -Math.PI / 2;
    rapidLine.rotation.z = tilt;
    rapidLine.position.set(cx, 0.055, -72);
    group.add(rapidLine);

    const apronConn = new THREE.Mesh(new THREE.PlaneGeometry(18, 14), asphaltMat);
    apronConn.rotation.x = -Math.PI / 2;
    apronConn.position.set(cx + (tilt > 0 ? 6 : -6), 0.036, -48);
    group.add(apronConn);
  });

  // Gate Lead-in Lines & Stop Bars (Puerta 22 at x=-42.6, Puerta 16 at x=-4.2, Puerta 18 at x=+34)
  const gateCenters = [-42.6, -4.2, 34];
  const redSafetyMat = new THREE.MeshBasicMaterial({ color: 0xef4444 });
  gateCenters.forEach((gx) => {
    const lead = new THREE.Mesh(new THREE.PlaneGeometry(0.45, 44), yellowLineMat);
    lead.rotation.x = -Math.PI / 2;
    lead.position.set(gx, 0.055, -24);
    group.add(lead);

    const stopBar = new THREE.Mesh(new THREE.PlaneGeometry(5.5, 0.45), yellowLineMat);
    stopBar.rotation.x = -Math.PI / 2;
    stopBar.position.set(gx, 0.056, -2.5);
    group.add(stopBar);

    const safetyLeft = new THREE.Mesh(new THREE.PlaneGeometry(0.25, 38), redSafetyMat);
    safetyLeft.rotation.x = -Math.PI / 2;
    safetyLeft.position.set(gx - 15, 0.054, -17);
    const safetyRight = safetyLeft.clone();
    safetyRight.position.x = gx + 15;
    group.add(safetyLeft, safetyRight);
  });

  // =========================================================================
  // 4. PISTA 09 / 27 + ZONA DE PARADA + PUNTOS DE ESPERA + LUCES PAPI (2B/2R)
  // =========================================================================
  const runway = new THREE.Mesh(
    new THREE.PlaneGeometry(316, 32),
    new THREE.MeshStandardMaterial({ map: createRunwayTexture(), roughness: 0.85, metalness: 0.06 })
  );
  runway.rotation.x = -Math.PI / 2;
  runway.position.set(0, 0.05, -92);
  runway.receiveShadow = true;
  group.add(runway);

  // ZONA DE PARADA (Stopways con chevrones amarillos >>>)
  const stopwayW = new THREE.Mesh(
    new THREE.PlaneGeometry(20, 32),
    new THREE.MeshStandardMaterial({ map: createStopwayChevronTexture(true), roughness: 0.9 })
  );
  stopwayW.rotation.x = -Math.PI / 2;
  stopwayW.position.set(-168, 0.048, -92);
  const stopwayE = new THREE.Mesh(
    new THREE.PlaneGeometry(20, 32),
    new THREE.MeshStandardMaterial({ map: createStopwayChevronTexture(false), roughness: 0.9 })
  );
  stopwayE.rotation.x = -Math.PI / 2;
  stopwayE.position.set(168, 0.048, -92);
  group.add(stopwayW, stopwayE);

  // Franja lateral (shoulders)
  const shoulderMat = new THREE.MeshStandardMaterial({ color: 0x333c48, roughness: 0.92 });
  const shoulderN = new THREE.Mesh(new THREE.PlaneGeometry(358, 3.8), shoulderMat);
  shoulderN.rotation.x = -Math.PI / 2;
  shoulderN.position.set(0, 0.042, -109.9);
  const shoulderS = shoulderN.clone();
  shoulderS.position.z = -74.1;
  group.add(shoulderN, shoulderS);

  // PUNTOS DE ESPERA (Pattern A + Cartel Rojo 09 - 27 + Luces Wig-Wag)
  const holdMarkingMat = new THREE.MeshStandardMaterial({ map: createHoldShortMarkingTexture(), roughness: 0.88 });
  const holdSignMat = new THREE.MeshBasicMaterial({ map: createRunwayHoldSignTexture('09 - 27') });
  const wigWagLights = [];
  const holdSpecs = [
    { cx: -128, code: 'A1', tilt: 0 },
    { cx: -51.5, code: 'A2', tilt: 0.42 },
    { cx: 51.5, code: 'A3', tilt: -0.42 },
    { cx: 128, code: 'A4', tilt: 0 },
  ];

  holdSpecs.forEach(({ cx, code, tilt }) => {
    const holdStrip = new THREE.Mesh(new THREE.PlaneGeometry(14, 2.8), holdMarkingMat);
    holdStrip.rotation.x = -Math.PI / 2;
    holdStrip.rotation.z = tilt;
    holdStrip.position.set(cx, 0.058, -70.6);
    group.add(holdStrip);

    const signBox = new THREE.Group();
    const redBox = new THREE.Mesh(new THREE.BoxGeometry(3.6, 1.15, 0.25), holdSignMat);
    redBox.position.set(0, 0.85, 0);
    const twyBox = new THREE.Mesh(
      new THREE.BoxGeometry(1.5, 1.15, 0.25),
      new THREE.MeshBasicMaterial({ map: createTaxiwaySignTexture(code, true) })
    );
    twyBox.position.set(-2.55, 0.85, 0);
    signBox.add(redBox, twyBox);
    signBox.position.set(cx - 10.6, 0, -70.6);
    group.add(signBox);

    [-8.4, 8.4].forEach((ox) => {
      const wgPole = new THREE.Mesh(
        new THREE.BoxGeometry(0.95, 0.55, 0.4),
        new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.4 })
      );
      wgPole.position.set(cx + ox, 0.45, -70.6);
      const l1Mat = new THREE.MeshBasicMaterial({ color: 0xf59e0b });
      const l2Mat = new THREE.MeshBasicMaterial({ color: 0x451a03 });
      const l1 = new THREE.Mesh(new THREE.SphereGeometry(0.18, 8, 8), l1Mat);
      l1.position.set(cx + ox - 0.22, 0.5, -70.38);
      const l2 = new THREE.Mesh(new THREE.SphereGeometry(0.18, 8, 8), l2Mat);
      l2.position.set(cx + ox + 0.22, 0.5, -70.38);
      group.add(wgPole, l1, l2);
      wigWagLights.push({ l1Mat, l2Mat });
    });
  });

  // Taxiway Alpha signs
  [-88, 0, 88].forEach((tx) => {
    const tSign = new THREE.Mesh(
      new THREE.BoxGeometry(1.6, 1.15, 0.25),
      new THREE.MeshBasicMaterial({ map: createTaxiwaySignTexture('A', false) })
    );
    tSign.position.set(tx, 0.8, -46.8);
    group.add(tSign);
  });

  // Runway & Taxiway Edge Lights
  const bulbGeo = new THREE.SphereGeometry(0.28, 8, 8);
  const dummy = new THREE.Object3D();

  const edgePositions = [];
  for (let x = -152; x <= 152; x += 16) {
    edgePositions.push([x, 0.35, -75.6], [x, 0.35, -108.4]);
  }
  const edgeInst = new THREE.InstancedMesh(bulbGeo, new THREE.MeshBasicMaterial({ color: 0xfffbeb }), edgePositions.length);
  edgePositions.forEach((p, i) => {
    dummy.position.set(p[0], p[1], p[2]);
    dummy.updateMatrix();
    edgeInst.setMatrixAt(i, dummy.matrix);
  });
  group.add(edgeInst);

  const threshPositions = [];
  const endPositions = [];
  for (let z = -105; z <= -79; z += 3.25) {
    threshPositions.push([-127.5, 0.35, z]);
    endPositions.push([157.5, 0.35, z]);
  }
  const threshInst = new THREE.InstancedMesh(bulbGeo, new THREE.MeshBasicMaterial({ color: 0x22c55e }), threshPositions.length);
  threshPositions.forEach((p, i) => {
    dummy.position.set(p[0], p[1], p[2]);
    dummy.updateMatrix();
    threshInst.setMatrixAt(i, dummy.matrix);
  });
  const endInst = new THREE.InstancedMesh(bulbGeo, new THREE.MeshBasicMaterial({ color: 0xef4444 }), endPositions.length);
  endPositions.forEach((p, i) => {
    dummy.position.set(p[0], p[1], p[2]);
    dummy.updateMatrix();
    endInst.setMatrixAt(i, dummy.matrix);
  });
  group.add(threshInst, endInst);

  const taxiPositions = [];
  for (let x = -150; x <= 150; x += 14) {
    if (![-128, -50, 50, 128].some((cx) => Math.abs(x - cx) < 11)) {
      taxiPositions.push([x, 0.3, -63.8]);
    }
    taxiPositions.push([x, 0.3, -48.2]);
  }
  const taxiInst = new THREE.InstancedMesh(bulbGeo, new THREE.MeshBasicMaterial({ color: 0x38bdf8 }), taxiPositions.length);
  taxiPositions.forEach((p, i) => {
    dummy.position.set(p[0], p[1], p[2]);
    dummy.updateMatrix();
    taxiInst.setMatrixAt(i, dummy.matrix);
  });
  group.add(taxiInst);

  // LUCES PAPI (2 BLANCAS y 2 ROJAS = 4 luces en total!)
  const papiGroup = new THREE.Group();
  papiGroup.name = 'LucesPAPI';
  const papiBaseMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.45 });
  const papiHousingMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.4 });
  for (let i = 0; i < 4; i++) {
    const pz = -70.6 + i * 1.9;
    const isWhite = i < 2;
    const padP = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.14, 1.3), papiBaseMat);
    padP.position.set(-76, 0.08, pz);
    const housing = new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.68, 1.05), papiHousingMat);
    housing.position.set(-76, 0.5, pz);
    const lensColor = isWhite ? 0xffffff : 0xff2222;
    const lens = new THREE.Mesh(new THREE.SphereGeometry(0.36, 12, 12), new THREE.MeshBasicMaterial({ color: lensColor }));
    lens.position.set(-76.62, 0.55, pz);
    const topGlow = new THREE.Mesh(new THREE.SphereGeometry(0.28, 10, 10), new THREE.MeshBasicMaterial({ color: lensColor }));
    topGlow.position.set(-76, 0.96, pz);
    papiGroup.add(padP, housing, lens, topGlow);
  }
  group.add(papiGroup);

  // Approach Strobes (West of 09 Stopway)
  const approachStrobes = [];
  for (let i = 0; i < 6; i++) {
    const mat = new THREE.MeshBasicMaterial({ color: 0xe0f2fe });
    const strobe = new THREE.Mesh(new THREE.SphereGeometry(0.42, 8, 8), mat);
    strobe.position.set(-188 + i * 2.2, 0.7, -92);
    group.add(strobe);
    approachStrobes.push({ mesh: strobe, mat, index: i });
  }

  // =========================================================================
  // 5. OPEN LANDSCAPED SIDE COURTYARDS FLANKING THE HOURGLASS TERMINAL SPINE!
  //    (x = -38 and x = +38, z = 55 — Turquoise Reflecting Pools + Cypress Trees)
  // =========================================================================
  const stoneTileMat = new THREE.MeshStandardMaterial({ color: 0xe7dfd5, roughness: 0.7 });
  const waterMat = new THREE.MeshPhysicalMaterial({
    color: 0x0ea5e9,
    roughness: 0.08,
    metalness: 0.25,
    transparent: true,
    opacity: 0.82,
  });
  const copperTrimMat = new THREE.MeshStandardMaterial({ color: 0xc2652a, roughness: 0.35, metalness: 0.6 });

  [-38, 38].forEach((cx) => {
    const patio = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), stoneTileMat);
    patio.rotation.x = -Math.PI / 2;
    patio.position.set(cx, 0.05, 55);
    const poolFrame = new THREE.Mesh(new THREE.BoxGeometry(16, 0.55, 18), stoneTileMat);
    poolFrame.position.set(cx, 0.28, 55);
    const poolWater = new THREE.Mesh(new THREE.PlaneGeometry(14.5, 16.5), waterMat);
    poolWater.rotation.x = -Math.PI / 2;
    poolWater.position.set(cx, 0.58, 55);
    group.add(patio, poolFrame, poolWater);
  });

  // =========================================================================
  // 6. CURVED SEMICIRCULAR LANDSIDE PLAZA, ROUNDABOUT & PUBLIC ACCESS (z = 102..176)
  // =========================================================================
  const roadMat = new THREE.MeshStandardMaterial({ color: 0x292524, roughness: 0.9 });
  const concreteMat = new THREE.MeshStandardMaterial({ color: 0xd6d3d1, roughness: 0.78 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0x44403c, roughness: 0.35, metalness: 0.65 });
  const whiteRoadMat = new THREE.MeshBasicMaterial({ color: 0xf5f5f4 });

  // Ground-level Boulevard & Circular Entry Roundabout at (0, 152)
  const lowerRoad = new THREE.Mesh(new THREE.PlaneGeometry(350, 14), roadMat);
  lowerRoad.rotation.x = -Math.PI / 2;
  lowerRoad.position.set(0, 0.04, 152);
  group.add(lowerRoad);

  for (let x = -164; x <= 164; x += 12) {
    if (Math.abs(x) < 22) continue;
    const dash = new THREE.Mesh(new THREE.PlaneGeometry(5, 0.35), whiteRoadMat);
    dash.rotation.x = -Math.PI / 2;
    dash.position.set(x, 0.06, 152);
    group.add(dash);
  }

  // Iconic Roundabout Ring + Copper Compass Sculpture at (0, 152)
  const roundaboutAsphalt = new THREE.Mesh(new THREE.CylinderGeometry(20, 20, 0.08, 36), roadMat);
  roundaboutAsphalt.position.set(0, 0.05, 152);
  const roundaboutIsland = new THREE.Mesh(new THREE.CylinderGeometry(11, 11.4, 0.55, 32), stoneTileMat);
  roundaboutIsland.position.set(0, 0.28, 152);
  const roundaboutGrass = new THREE.Mesh(new THREE.CylinderGeometry(9.6, 9.6, 0.6, 32), new THREE.MeshStandardMaterial({ color: 0x4d7c0f, roughness: 0.9 }));
  roundaboutGrass.position.set(0, 0.32, 152);
  const monument = new THREE.Mesh(new THREE.TorusGeometry(3.8, 0.38, 10, 28), copperTrimMat);
  monument.position.set(0, 4.4, 152);
  monument.rotation.y = Math.PI / 4;
  group.add(roundaboutAsphalt, roundaboutIsland, roundaboutGrass, monument);

  // Twin Angled Wing Parking Bays flanking the Roundabout (zero cars, pure striped slots)
  [-62, 62].forEach((px) => {
    const lot = new THREE.Mesh(new THREE.PlaneGeometry(58, 18), asphaltMat);
    lot.rotation.x = -Math.PI / 2;
    lot.position.set(px, 0.04, 168);
    group.add(lot);
    for (let sx = -24; sx <= 24; sx += 6) {
      const slot = new THREE.Mesh(new THREE.PlaneGeometry(0.24, 14), whiteRoadMat);
      slot.rotation.x = -Math.PI / 2;
      slot.position.set(px + sx, 0.06, 168);
      group.add(slot);
    }
  });

  // Curved Semicircular Elevated Drop-Off Plaza (y = 3.2, wrapping the South Rotunda!)
  const plazaDeck = new THREE.Mesh(new THREE.CylinderGeometry(52, 53, 0.65, 40, 1, false, -Math.PI / 2, Math.PI), concreteMat);
  plazaDeck.scale.set(1.22, 1, 0.62);
  plazaDeck.position.set(0, 2.875, 102);
  plazaDeck.receiveShadow = true;
  group.add(plazaDeck);

  const esplanadeWalk = new THREE.Mesh(new THREE.CylinderGeometry(36, 36, 0.08, 36, 1, false, -Math.PI / 2, Math.PI), stoneTileMat);
  esplanadeWalk.scale.set(1.2, 1, 0.45);
  esplanadeWalk.position.set(0, 3.22, 102);
  group.add(esplanadeWalk);

  // Curved upper access roadway strip + central zebra crosswalk straight into Main Doors
  const upperRoad = new THREE.Mesh(new THREE.PlaneGeometry(92, 11), roadMat);
  upperRoad.rotation.x = -Math.PI / 2;
  upperRoad.position.set(0, 3.23, 121);
  group.add(upperRoad);

  for (let cz = 116.2; cz <= 125.8; cz += 1.6) {
    const stripe = new THREE.Mesh(new THREE.PlaneGeometry(7.2, 0.8), whiteRoadMat);
    stripe.rotation.x = -Math.PI / 2;
    stripe.position.set(0, 3.25, cz);
    group.add(stripe);
  }

  // Support pillars & sweeping side ramps down to Ground Boulevard
  const pillarGeo = new THREE.CylinderGeometry(0.65, 0.75, 2.9, 12);
  [-48, -28, 0, 28, 48].forEach((px) => {
    const p = new THREE.Mesh(pillarGeo, concreteMat);
    p.position.set(px, 1.45, 127);
    group.add(p);
  });

  [-1, 1].forEach((dir) => {
    const ramp = new THREE.Mesh(new THREE.BoxGeometry(34, 0.6, 11), concreteMat);
    ramp.position.set(dir * 66, 1.45, 122);
    ramp.rotation.z = -dir * Math.atan2(2.9, 34);
    group.add(ramp);
  });

  // Sculptural Copper & Stone Entry Arch Portal at (0, 3.2, 129)
  const archGroup = new THREE.Group();
  archGroup.position.set(0, 3.2, 129);
  const archRing = new THREE.Mesh(new THREE.TorusGeometry(11.5, 0.55, 10, 32, Math.PI), copperTrimMat);
  archRing.scale.set(1, 0.65, 1);
  archGroup.add(archRing);
  const archBeam = new THREE.Mesh(new THREE.BoxGeometry(23.5, 1.8, 0.75), steelMat);
  archBeam.position.set(0, 6.8, 0);
  const archTex = createSignTexture(
    '1) ENTRA AL AEROPUERTO • LADO TIERRA',
    'AEROPUERTO ROTONDA 09/27  •  SALIDAS NACIONALES E INTERNACIONALES',
    '#1c1917',
    '#f59e0b'
  );
  const archSignF = new THREE.Mesh(new THREE.PlaneGeometry(21.8, 1.5), new THREE.MeshBasicMaterial({ map: archTex }));
  archSignF.position.set(0, 6.8, 0.42);
  const archSignB = archSignF.clone();
  archSignB.rotation.y = Math.PI;
  archSignB.position.z = -0.42;
  archGroup.add(archBeam, archSignF, archSignB);
  group.add(archGroup);

  // Mediterranean Slender Cypress Trees (distinct look vs palms & pines!)
  const trunkMat = new THREE.MeshStandardMaterial({ color: 0x573b2c, roughness: 0.9 });
  const cypressMat = new THREE.MeshStandardMaterial({ color: 0x365314, roughness: 0.85 });
  const buildCypress = (tx, tz) => {
    const t = new THREE.Group();
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.26, 1.8, 7), trunkMat);
    trunk.position.y = 0.9;
    const crown = new THREE.Mesh(new THREE.ConeGeometry(1.15, 6.8, 8), cypressMat);
    crown.position.y = 4.6;
    crown.castShadow = true;
    t.add(trunk, crown);
    t.position.set(tx, 0, tz);
    group.add(t);
  };
  [
    [-48, 45], [-48, 65], [-28, 45], [-28, 65],
    [48, 45], [48, 65], [28, 45], [28, 65],
    [-26, 140], [26, 140], [-74, 134], [74, 134], [-96, 152], [96, 152],
  ].forEach(([px, pz]) => buildCypress(px, pz));

  // Clear Outdoor Airside Signage
  const addOutdoorSign = (title, sub, x, y, z, accent = '#38bdf8', w = 12.0) => {
    const s = new THREE.Mesh(
      new THREE.PlaneGeometry(w, w * 0.22),
      new THREE.MeshBasicMaterial({ map: createSpaceTagTexture(title, sub, accent), side: THREE.DoubleSide })
    );
    s.position.set(x, y, z);
    const p = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, y - 0.5, 6), steelMat);
    p.position.set(x, (y - 0.5) / 2, z);
    group.add(s, p);
  };
  addOutdoorSign('PLATAFORMA / APRON', 'RAMPA DE AERONAVES • PUERTAS 22 Y 16', 54, 4.6, -24, '#38bdf8', 11.5);
  addOutdoorSign('CALLE DE RODAJE • TAXIWAY ALPHA', 'SALIDAS RÁPIDAS A2/A3 ↔ PISTA 09/27', -16, 4.4, -46.5, '#facc15', 13.0);
  addOutdoorSign('ZONA DE PARADA (STOPWAY)', 'CHEVRONES AMARILLOS DE EMERGENCIA', -168, 4.6, -73.0, '#facc15', 12.0);
  addOutdoorSign('SEÑAL ANTERIOR + UMBRAL DESPLAZADO', 'FLECHAS BLANCAS + BARRA + UMBRAL 09', -142, 5.2, -112.5, '#38bdf8', 15.0);
  addOutdoorSign('PISTA 09/27 • PUNTO DE VISADA', '3 RAYAS → GRANDE → 2 → 1 • EJE Y FRANJA LATERAL', -72, 5.2, -112.5, '#38bdf8', 15.0);
  addOutdoorSign('LUCES PAPI (2 BLANCAS • 2 ROJAS)', 'INDICADOR DE SENDA (4 LUCES)', -76, 4.2, -62.2, '#ef4444', 12.5);
  addOutdoorSign('PUNTO DE ESPERA • 09 - 27', '2 CONTINUAS + 2 DISCONTINUAS + WIG-WAG', -51.5, 4.2, -67.2, '#ef4444', 13.5);

  // Apron Floodlights
  const poleMat = new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.6, roughness: 0.4 });
  const lampHeadMat = new THREE.MeshBasicMaterial({ color: 0xfef3c7 });
  const floodLights = [];
  [-62, -20, 20, 62].forEach((px) => {
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.28, 16, 8), poleMat);
    pole.position.set(px, 8, 8.5);
    const head = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.6, 0.8), lampHeadMat);
    head.position.set(px, 16.1, 8.1);
    group.add(pole, head);
    const pt = new THREE.PointLight(0xfff3d1, 0, 58, 1.5);
    pt.position.set(px, 15.2, 4);
    group.add(pt);
    floodLights.push(pt);
  });

  // 2-Zone Overlay (LANDSIDE vs AIRSIDE)
  const zonesOverlayGroup = new THREE.Group();
  zonesOverlayGroup.name = 'ExpositionZonesOverlay';

  const addZoneFrame = (xMin, xMax, zMin, zMax, colorHex, yElev = 0.28) => {
    const w = xMax - xMin;
    const d = zMax - zMin;
    const cx = (xMin + xMax) / 2;
    const cz = (zMin + zMax) / 2;
    const tint = new THREE.Mesh(
      new THREE.PlaneGeometry(w, d),
      new THREE.MeshBasicMaterial({ color: colorHex, transparent: true, opacity: 0.08, depthWrite: false })
    );
    tint.rotation.x = -Math.PI / 2;
    tint.position.set(cx, yElev, cz);
    const borderMat = new THREE.MeshBasicMaterial({ color: colorHex });
    const bN = new THREE.Mesh(new THREE.BoxGeometry(w, 0.45, 0.9), borderMat);
    bN.position.set(cx, yElev + 0.2, zMin);
    const bS = bN.clone();
    bS.position.z = zMax;
    const bW = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.45, d), borderMat);
    bW.position.set(xMin, yElev + 0.2, cz);
    const bE = bW.clone();
    bE.position.x = xMax;
    zonesOverlayGroup.add(tint, bN, bS, bW, bE);
  };

  addZoneFrame(-110, 110, 40.5, 176, 0x10b981, 0.28);
  addZoneFrame(-178, 186, -134, 39.5, 0x38bdf8, 0.28);

  const addFloatingZoneBanner = (num, title, sub, bg, border, x, y, z) => {
    const tex = createZoneBannerTexture(num, title, sub, bg, border);
    const board = new THREE.Mesh(new THREE.PlaneGeometry(46, 10.8), new THREE.MeshBasicMaterial({ map: tex, side: THREE.DoubleSide }));
    board.position.set(x, y, z);
    board.rotation.x = -0.32;
    const pole = new THREE.Mesh(
      new THREE.CylinderGeometry(0.18, 0.18, y - 5.5, 6),
      new THREE.MeshBasicMaterial({ color: border, transparent: true, opacity: 0.55 })
    );
    pole.position.set(x, (y - 5.5) / 2, z);
    zonesOverlayGroup.add(board, pole);
  };

  addFloatingZoneBanner('L', 'LANDSIDE', 'ENTRADA → CHECK-IN → MIGRACIONES → SEGURIDAD', '#052e16', '#10b981', 0, 28, 122);
  addFloatingZoneBanner('A', 'AIRSIDE', 'PUERTAS 22 & 16 • PISTA 09/27 • ILS • VOR • TORRE', '#082f49', '#38bdf8', 0, 32, -55);

  group.add(zonesOverlayGroup);
  scene.add(group);

  return {
    group,
    floodLights,
    setZonesOverlayVisible(visible) {
      zonesOverlayGroup.visible = visible;
    },
    update(elapsed) {
      const activeIdx = Math.floor(elapsed * 10) % approachStrobes.length;
      approachStrobes.forEach((s) => {
        const isLit = s.index === activeIdx;
        s.mesh.scale.setScalar(isLit ? 1.85 : 0.7);
        s.mat.color.setHex(isLit ? 0xffffff : 0x38bdf8);
      });

      const wgToggle = Math.sin(elapsed * 7.5) > 0;
      wigWagLights.forEach((w) => {
        w.l1Mat.color.setHex(wgToggle ? 0xfacc15 : 0x451a03);
        w.l2Mat.color.setHex(wgToggle ? 0x451a03 : 0xfacc15);
      });
    },
    setNightIntensity(nightFactor) {
      floodLights.forEach((l) => {
        l.intensity = nightFactor * 42;
      });
      rimMat.emissiveIntensity = 0.25 + nightFactor * 0.9;
    },
  };
}
