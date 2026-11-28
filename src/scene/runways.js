import * as THREE from 'three';
import {
  createRunwayTexture,
  createApronTexture,
  createGrassTexture,
  createSignTexture,
  createZoneBannerTexture,
  createLicensePlateTexture,
  createSpaceTagTexture,
  createStopwayChevronTexture,
  createHoldShortMarkingTexture,
  createRunwayHoldSignTexture,
  createTaxiwaySignTexture,
} from '../utils/textures.js';

export function buildRunwaysAndGround(scene) {
  const group = new THREE.Group();
  group.name = 'AirportGroundAndRunways';

  // 1. Expanded Architectural Maqueta Pedestal Base (Lima JORGE PALACIOS LIM)
  // Covers z ∈ [-144, +196] (depth 340) so runways stay at z = -92 while terminal & arrival plaza expand south!
  const baseWidth = 380;
  const baseDepth = 340;
  const baseCenterZ = 26;

  const pedestalGeo = new THREE.BoxGeometry(baseWidth, 5, baseDepth);
  const pedestalMat = new THREE.MeshStandardMaterial({
    color: 0x1c1917,
    roughness: 0.76,
    metalness: 0.22,
  });
  const pedestal = new THREE.Mesh(pedestalGeo, pedestalMat);
  pedestal.position.set(0, -2.55, baseCenterZ);
  pedestal.receiveShadow = true;
  group.add(pedestal);

  // Warm Copper-Gold architectural rim around the maqueta base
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

  // 2. Warm Mediterranean-Andean Highland Airfield Terrain
  const grassTex = createGrassTexture();
  const grassMat = new THREE.MeshStandardMaterial({
    map: grassTex,
    color: 0xd6d3a8,
    roughness: 0.94,
    metalness: 0.02,
  });
  const grass = new THREE.Mesh(new THREE.PlaneGeometry(baseWidth - 2, baseDepth - 2), grassMat);
  grass.rotation.x = -Math.PI / 2;
  grass.position.set(0, 0, baseCenterZ);
  grass.receiveShadow = true;
  group.add(grass);

  // 3. Concrete Apron / Tarmac (Plataforma)
  const apronTex = createApronTexture();
  const apronMat = new THREE.MeshStandardMaterial({
    map: apronTex,
    roughness: 0.88,
    metalness: 0.05,
  });
  const apron = new THREE.Mesh(new THREE.PlaneGeometry(182, 62), apronMat);
  apron.rotation.x = -Math.PI / 2;
  apron.position.set(0, 0.03, -17);
  apron.receiveShadow = true;
  group.add(apron);

  // 4. Parallel Taxiway Alpha (z = -56) & Connectors
  const asphaltMat = new THREE.MeshStandardMaterial({
    color: 0x262d38,
    roughness: 0.9,
    metalness: 0.05,
  });
  const taxiAlpha = new THREE.Mesh(new THREE.PlaneGeometry(320, 15), asphaltMat);
  taxiAlpha.rotation.x = -Math.PI / 2;
  taxiAlpha.position.set(0, 0.035, -56);
  taxiAlpha.receiveShadow = true;
  group.add(taxiAlpha);

  const connectorXs = [-128, -50, 50, 128];
  const yellowLineMat = new THREE.MeshBasicMaterial({ color: 0xfacc15 });

  // End perpendicular connectors A1 (-128) & A4 (+128) + Angled 45° Rapid-Exit Taxiways A2 & A3!
  [-128, 128].forEach((cx) => {
    const conn = new THREE.Mesh(new THREE.PlaneGeometry(14, 38), asphaltMat);
    conn.rotation.x = -Math.PI / 2;
    conn.position.set(cx, 0.036, -74);
    conn.receiveShadow = true;
    group.add(conn);

    const line = new THREE.Mesh(new THREE.PlaneGeometry(0.55, 28), yellowLineMat);
    line.rotation.x = -Math.PI / 2;
    line.position.set(cx, 0.055, -70);
    group.add(line);
  });

  [
    { cx: -50, tilt: 0.42 },
    { cx: 50, tilt: -0.42 },
  ].forEach(({ cx, tilt }) => {
    const rapid = new THREE.Mesh(new THREE.PlaneGeometry(14, 42), asphaltMat);
    rapid.rotation.x = -Math.PI / 2;
    rapid.rotation.z = tilt;
    rapid.position.set(cx, 0.036, -74);
    rapid.receiveShadow = true;
    group.add(rapid);

    const rapidLine = new THREE.Mesh(new THREE.PlaneGeometry(0.55, 34), yellowLineMat);
    rapidLine.rotation.x = -Math.PI / 2;
    rapidLine.rotation.z = tilt;
    rapidLine.position.set(cx, 0.055, -72);
    group.add(rapidLine);

    const apronConn = new THREE.Mesh(new THREE.PlaneGeometry(18, 14), asphaltMat);
    apronConn.rotation.x = -Math.PI / 2;
    apronConn.position.set(cx + (tilt > 0 ? 6 : -6), 0.036, -48);
    apronConn.receiveShadow = true;
    group.add(apronConn);
  });

  // Yellow Taxiway Alpha Centerline
  const mainTaxiLine = new THREE.Mesh(new THREE.PlaneGeometry(304, 0.55), yellowLineMat);
  mainTaxiLine.rotation.x = -Math.PI / 2;
  mainTaxiLine.position.set(0, 0.055, -56);
  group.add(mainTaxiLine);

  // Gate Lead-in Lines & Parking Stop Bars (Gates A1, A2, A3)
  const gateCenters = [-42, -4.2, 34];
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

    const boxW = 30;
    const boxD = 38;
    const safetyLeft = new THREE.Mesh(new THREE.PlaneGeometry(0.25, boxD), redSafetyMat);
    safetyLeft.rotation.x = -Math.PI / 2;
    safetyLeft.position.set(gx - boxW / 2, 0.054, -17);
    const safetyRight = safetyLeft.clone();
    safetyRight.position.x = gx + boxW / 2;
    group.add(safetyLeft, safetyRight);
  });

  // 5. Main Runway 16L/34R (z = -92) + Zonas de Parada (Stopways) + Puntos de Espera
  const runwayTex = createRunwayTexture();
  const runwayMat = new THREE.MeshStandardMaterial({
    map: runwayTex,
    roughness: 0.85,
    metalness: 0.06,
  });
  const runway = new THREE.Mesh(new THREE.PlaneGeometry(316, 32), runwayMat);
  runway.rotation.x = -Math.PI / 2;
  runway.position.set(0, 0.05, -92);
  runway.receiveShadow = true;
  group.add(runway);

  // ZONA DE PARADA (Stopway / Blast Pad with ICAO Yellow Chevrons >>>) at BOTH runway ends!
  const stopwayW = new THREE.Mesh(
    new THREE.PlaneGeometry(20, 32),
    new THREE.MeshStandardMaterial({ map: createStopwayChevronTexture(true), roughness: 0.9 })
  );
  stopwayW.rotation.x = -Math.PI / 2;
  stopwayW.position.set(-168, 0.048, -92);
  stopwayW.receiveShadow = true;

  const stopwayE = new THREE.Mesh(
    new THREE.PlaneGeometry(20, 32),
    new THREE.MeshStandardMaterial({ map: createStopwayChevronTexture(false), roughness: 0.9 })
  );
  stopwayE.rotation.x = -Math.PI / 2;
  stopwayE.position.set(168, 0.048, -92);
  stopwayE.receiveShadow = true;
  group.add(stopwayW, stopwayE);

  // Franja lateral — Runway paved shoulders (North & South along runway + stopways)
  const shoulderMat = new THREE.MeshStandardMaterial({ color: 0x333c48, roughness: 0.92 });
  const shoulderN = new THREE.Mesh(new THREE.PlaneGeometry(358, 3.8), shoulderMat);
  shoulderN.rotation.x = -Math.PI / 2;
  shoulderN.position.set(0, 0.042, -109.9);
  const shoulderS = shoulderN.clone();
  shoulderS.position.z = -74.1;
  group.add(shoulderN, shoulderS);

  // PUNTOS DE ESPERA (ICAO Pattern A Holding Position Markings + Red "16L - 34R" Signs + Wig-Wag Lights!)
  const holdMarkingMat = new THREE.MeshStandardMaterial({ map: createHoldShortMarkingTexture(), roughness: 0.88 });
  const holdSignMat = new THREE.MeshBasicMaterial({ map: createRunwayHoldSignTexture('16L - 34R') });
  const wigWagLights = [];
  const taxiCodes = ['A1', 'A2', 'A3', 'A4'];

  connectorXs.forEach((cx, idx) => {
    // 4-stripe Pattern A holding position painted across connector right before Runway 16L/34R
    const holdStrip = new THREE.Mesh(new THREE.PlaneGeometry(14, 2.8), holdMarkingMat);
    holdStrip.rotation.x = -Math.PI / 2;
    holdStrip.position.set(cx, 0.058, -70.6);
    group.add(holdStrip);

    // Mandatory Red/White Hold-Short Sign "16L - 34R" + Taxiway Location Sign "A1..A4"
    const signBox = new THREE.Group();
    const redBox = new THREE.Mesh(new THREE.BoxGeometry(3.6, 1.15, 0.25), holdSignMat);
    redBox.position.set(0, 0.85, 0);
    const twyBox = new THREE.Mesh(
      new THREE.BoxGeometry(1.5, 1.15, 0.25),
      new THREE.MeshBasicMaterial({ map: createTaxiwaySignTexture(taxiCodes[idx], true) })
    );
    twyBox.position.set(-2.55, 0.85, 0);
    signBox.add(redBox, twyBox);
    signBox.position.set(cx - 10.2, 0, -70.6);
    group.add(signBox);

    // Dual Flashing Amber Wig-Wag Runway Guard Lights on both sides of holding position
    [-8.0, 8.0].forEach((ox) => {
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

  // Taxiway Alpha Location Signs ("A") along main Taxiway Alpha
  [-88, 0, 88].forEach((tx) => {
    const tSign = new THREE.Mesh(
      new THREE.BoxGeometry(1.6, 1.15, 0.25),
      new THREE.MeshBasicMaterial({ map: createTaxiwaySignTexture('A', false) })
    );
    tSign.position.set(tx, 0.8, -46.8);
    group.add(tSign);
  });

  // 6. Runway & Taxiway Lighting (Instanced)
  const bulbGeo = new THREE.SphereGeometry(0.28, 8, 8);
  const runwayEdgeLightsMat = new THREE.MeshBasicMaterial({ color: 0xfffbeb });
  const taxiBlueMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
  const thresholdGreenMat = new THREE.MeshBasicMaterial({ color: 0x22c55e });
  const endRedMat = new THREE.MeshBasicMaterial({ color: 0xef4444 });

  const edgePositions = [];
  for (let x = -152; x <= 152; x += 16) {
    edgePositions.push([x, 0.35, -75.6], [x, 0.35, -108.4]);
  }
  const edgeInst = new THREE.InstancedMesh(bulbGeo, runwayEdgeLightsMat, edgePositions.length);
  const dummy = new THREE.Object3D();
  edgePositions.forEach((p, i) => {
    dummy.position.set(p[0], p[1], p[2]);
    dummy.updateMatrix();
    edgeInst.setMatrixAt(i, dummy.matrix);
  });
  group.add(edgeInst);

  // Green threshold lights at displaced 16L threshold (x = -126) & Red end lights at 34R (x = +157.5)
  const threshPositions = [];
  const endPositions = [];
  for (let z = -105; z <= -79; z += 3.25) {
    threshPositions.push([-127.5, 0.35, z]);
    endPositions.push([157.5, 0.35, z]);
  }
  const threshInst = new THREE.InstancedMesh(bulbGeo, thresholdGreenMat, threshPositions.length);
  threshPositions.forEach((p, i) => {
    dummy.position.set(p[0], p[1], p[2]);
    dummy.updateMatrix();
    threshInst.setMatrixAt(i, dummy.matrix);
  });
  const endInst = new THREE.InstancedMesh(bulbGeo, endRedMat, endPositions.length);
  endPositions.forEach((p, i) => {
    dummy.position.set(p[0], p[1], p[2]);
    dummy.updateMatrix();
    endInst.setMatrixAt(i, dummy.matrix);
  });
  group.add(threshInst, endInst);

  const taxiPositions = [];
  for (let x = -150; x <= 150; x += 14) {
    if (!connectorXs.some((cx) => Math.abs(x - cx) < 9)) {
      taxiPositions.push([x, 0.3, -63.8]);
    }
    taxiPositions.push([x, 0.3, -48.2]);
  }
  const taxiInst = new THREE.InstancedMesh(bulbGeo, taxiBlueMat, taxiPositions.length);
  taxiPositions.forEach((p, i) => {
    dummy.position.set(p[0], p[1], p[2]);
    dummy.updateMatrix();
    taxiInst.setMatrixAt(i, dummy.matrix);
  });
  group.add(taxiInst);

  // LUCES PAPI (Precision Approach Path Indicator — 2 BLANCAS y 2 ROJAS, 4 unidades en total!)
  // Positioned right beside Runway 16L Aiming Point (x = -76, z = -70.5..-64.5)
  const papiGroup = new THREE.Group();
  papiGroup.name = 'LucesPAPI';
  const papiBaseMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.45 });
  const papiHousingMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.4 });
  for (let i = 0; i < 4; i++) {
    const pz = -70.6 + i * 1.9;
    const isWhite = i < 2; // 2 blancas (más cercanas a pista) + 2 rojas (exteriores) = ¡en senda ideal 3°!
    const padP = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.14, 1.3), papiBaseMat);
    padP.position.set(-76, 0.08, pz);
    const housing = new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.68, 1.05), papiHousingMat);
    housing.position.set(-76, 0.5, pz);
    const lensColor = isWhite ? 0xffffff : 0xff2222;
    const lens = new THREE.Mesh(
      new THREE.SphereGeometry(0.36, 12, 12),
      new THREE.MeshBasicMaterial({ color: lensColor })
    );
    lens.position.set(-76.62, 0.55, pz);
    // Top-visible colored dome indicator so 2 white + 2 red are unmistakable from aerial/orbit view too!
    const topGlow = new THREE.Mesh(
      new THREE.SphereGeometry(0.28, 10, 10),
      new THREE.MeshBasicMaterial({ color: lensColor })
    );
    topGlow.position.set(-76, 0.96, pz);
    papiGroup.add(padP, housing, lens, topGlow);
  }
  group.add(papiGroup);

  // Animated Approach Rabbit Strobes (West of Stopway)
  const approachStrobes = [];
  for (let i = 0; i < 6; i++) {
    const mat = new THREE.MeshBasicMaterial({ color: 0xe0f2fe });
    const strobe = new THREE.Mesh(new THREE.SphereGeometry(0.42, 8, 8), mat);
    strobe.position.set(-188 + i * 2.2, 0.7, -92);
    group.add(strobe);
    approachStrobes.push({ mesh: strobe, mat, index: i });
  }

  // =========================================================================
  // 7. LANDSIDE ARRIVAL PLAZA (AV. MORALES DUÁREZ / VIADUCTO SALIDAS LIMA)
  //    Terminal entrance is at z = 120 (floor y = 3.2).
  //    Viaduct Drop-off & Tourist Arrival Boulevard runs z = 120 to z = 160!
  // =========================================================================
  const roadMat = new THREE.MeshStandardMaterial({ color: 0x232934, roughness: 0.9 });
  const concreteMat = new THREE.MeshStandardMaterial({ color: 0xb0a99f, roughness: 0.82 });
  const plazaTileMat = new THREE.MeshStandardMaterial({ color: 0xd6cfc2, roughness: 0.72 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.35, metalness: 0.72 });
  const whiteRoadMat = new THREE.MeshBasicMaterial({ color: 0xe2e8f0 });

  // Lower Avenue (Av. Morales Duárez / Faucett) at z = 164
  const lowerRoad = new THREE.Mesh(new THREE.PlaneGeometry(360, 20), roadMat);
  lowerRoad.rotation.x = -Math.PI / 2;
  lowerRoad.position.set(0, 0.04, 164);
  lowerRoad.receiveShadow = true;
  group.add(lowerRoad);

  for (let x = -168; x <= 168; x += 12) {
    const dash = new THREE.Mesh(new THREE.PlaneGeometry(5, 0.35), whiteRoadMat);
    dash.rotation.x = -Math.PI / 2;
    dash.position.set(x, 0.06, 164);
    group.add(dash);
  }

  // Parking Lot South (z = 176..194)
  const parkingLot = new THREE.Mesh(new THREE.PlaneGeometry(160, 18), asphaltMat);
  parkingLot.rotation.x = -Math.PI / 2;
  parkingLot.position.set(0, 0.04, 185);
  parkingLot.receiveShadow = true;
  group.add(parkingLot);

  // Elevated Departures Viaduct & Tourist Drop-Off Plaza (y = 3.2, z = 120..154)
  const viaduct = new THREE.Mesh(new THREE.BoxGeometry(132, 0.65, 34), concreteMat);
  viaduct.position.set(0, 2.875, 137);
  viaduct.castShadow = true;
  viaduct.receiveShadow = true;
  group.add(viaduct);

  // Pedestrian Esplanade right outside Terminal Doors (z = 120..133)
  const esplanade = new THREE.Mesh(new THREE.PlaneGeometry(128, 13), plazaTileMat);
  esplanade.rotation.x = -Math.PI / 2;
  esplanade.position.set(0, 3.22, 126.5);
  esplanade.receiveShadow = true;
  group.add(esplanade);

  // Departures Drop-off Roadway on Viaduct (z = 133..146)
  const upperRoad = new THREE.Mesh(new THREE.PlaneGeometry(130, 13), roadMat);
  upperRoad.rotation.x = -Math.PI / 2;
  upperRoad.position.set(0, 3.22, 139.5);
  upperRoad.receiveShadow = true;
  group.add(upperRoad);

  // Zebra Crosswalk connecting AeroDirecto / Taxi Drop-off Island (z = 148) to Terminal Doors (z = 120)!
  for (let cz = 134.2; cz <= 144.8; cz += 1.6) {
    const stripe = new THREE.Mesh(new THREE.PlaneGeometry(7.2, 0.8), whiteRoadMat);
    stripe.rotation.x = -Math.PI / 2;
    stripe.position.set(0, 3.24, cz);
    group.add(stripe);
  }

  // Outer Tourist Arrival Island / AeroDirecto Bus Stop Platform (z = 146..154)
  const busIsland = new THREE.Mesh(new THREE.PlaneGeometry(128, 8), plazaTileMat);
  busIsland.rotation.x = -Math.PI / 2;
  busIsland.position.set(0, 3.225, 150);
  busIsland.receiveShadow = true;
  group.add(busIsland);

  // Glass safety balustrade along viaduct outer edge
  const railingMat = new THREE.MeshPhysicalMaterial({
    color: 0x93c5fd,
    transparent: true,
    opacity: 0.36,
    roughness: 0.15,
  });
  const railFront = new THREE.Mesh(new THREE.BoxGeometry(132, 1.1, 0.12), railingMat);
  railFront.position.set(0, 3.75, 153.8);
  group.add(railFront);

  // Support pillars beneath elevated viaduct
  const pillarGeo = new THREE.CylinderGeometry(0.7, 0.8, 2.9, 12);
  for (let x = -56; x <= 56; x += 18) {
    const p = new THREE.Mesh(pillarGeo, concreteMat);
    p.position.set(x, 1.45, 148);
    p.castShadow = true;
    group.add(p);
  }

  // Side ramps descending from viaduct to Av. Morales Duárez
  const buildRamp = (dir) => {
    const rampLen = 30;
    const ramp = new THREE.Mesh(new THREE.BoxGeometry(rampLen, 0.6, 13), concreteMat);
    const angle = Math.atan2(2.9, rampLen);
    ramp.position.set(dir * (66 + rampLen / 2 - 0.5), 1.45, 141);
    ramp.rotation.z = -dir * angle;
    ramp.castShadow = true;
    ramp.receiveShadow = true;
    group.add(ramp);
  };
  buildRamp(-1);
  buildRamp(1);

  // Sculptural Curved Copper-Ring Welcome Arch over Tourist Arrival ("JORGE PALACIOS • LIMA - PERÚ")
  const archGroup = new THREE.Group();
  archGroup.position.set(0, 3.2, 148.5);
  const redPeruMat = new THREE.MeshStandardMaterial({ color: 0xb91c1c, roughness: 0.35, metalness: 0.25 });
  const copperTrimMat = new THREE.MeshStandardMaterial({ color: 0xc2652a, roughness: 0.34, metalness: 0.65 });
  const archCopperRing = new THREE.Mesh(new THREE.TorusGeometry(12.2, 0.58, 10, 32, Math.PI), copperTrimMat);
  archCopperRing.scale.set(1, 0.66, 1);
  archGroup.add(archCopperRing);
  const archBeam = new THREE.Mesh(new THREE.BoxGeometry(24.5, 1.85, 0.85), steelMat);
  archBeam.position.set(0, 7.1, 0);
  archBeam.castShadow = true;
  const welcomeArchTex = createSignTexture(
    'AEROPUERTO INTERNACIONAL JORGE PALACIOS',
    'LIMA - PERÚ (LIM)  •  INGRESO DE PASAJEROS Y SALIDAS',
    '#1c1917',
    '#f59e0b'
  );
  const archSignFront = new THREE.Mesh(
    new THREE.PlaneGeometry(22.6, 1.55),
    new THREE.MeshBasicMaterial({ map: welcomeArchTex })
  );
  archSignFront.position.set(0, 7.1, 0.46);
  const archSignBack = archSignFront.clone();
  archSignBack.rotation.y = Math.PI;
  archSignBack.position.z = -0.46;
  archGroup.add(archBeam, archSignFront, archSignBack);
  group.add(archGroup);

  // Turquoise Reflecting Pools & Stone Courtyards flanking Terminal East & West (x = ±70, z = 82)
  const waterPoolMat = new THREE.MeshPhysicalMaterial({
    color: 0x0ea5e9,
    roughness: 0.08,
    metalness: 0.25,
    transparent: true,
    opacity: 0.84,
  });
  [-70, 70].forEach((cx) => {
    const patio = new THREE.Mesh(new THREE.PlaneGeometry(24, 34), plazaTileMat);
    patio.rotation.x = -Math.PI / 2;
    patio.position.set(cx, 0.05, 82);
    const poolFrame = new THREE.Mesh(new THREE.BoxGeometry(14, 0.55, 22), plazaTileMat);
    poolFrame.position.set(cx, 0.28, 82);
    const poolWater = new THREE.Mesh(new THREE.PlaneGeometry(12.5, 20.5), waterPoolMat);
    poolWater.rotation.x = -Math.PI / 2;
    poolWater.position.set(cx, 0.58, 82);
    group.add(patio, poolFrame, poolWater);
  });

  // Sculptural Copper Compass Monument on Central Avenue Island at (0, 164)
  const monumentRing = new THREE.Mesh(new THREE.TorusGeometry(3.6, 0.34, 10, 28), copperTrimMat);
  monumentRing.position.set(0, 4.0, 164);
  monumentRing.rotation.y = Math.PI / 4;
  const monumentPed = new THREE.Mesh(new THREE.CylinderGeometry(5.5, 6.0, 0.5, 24), plazaTileMat);
  monumentPed.position.set(0, 0.25, 164);
  group.add(monumentRing, monumentPed);

  // AeroDirecto Bus Shelter at (-18, 3.2, 150)
  const shelter = new THREE.Group();
  shelter.position.set(-18, 3.2, 150);
  const shRoof = new THREE.Mesh(new THREE.BoxGeometry(11, 0.24, 3.2), steelMat);
  shRoof.position.y = 3.1;
  const shBack = new THREE.Mesh(new THREE.BoxGeometry(10.6, 2.6, 0.1), railingMat);
  shBack.position.set(0, 1.5, 1.45);
  [-5, 0, 5].forEach((px) => {
    const p = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 3.1, 8), steelMat);
    p.position.set(px, 1.55, 1.4);
    shelter.add(p);
  });
  const busStopSignTex = createSignTexture('PARADERO AERODIRECTO', 'BUS EXPRESO DESDE MIRAFLORES / LIMA', '#0c4a6e', '#facc15');
  const busStopSign = new THREE.Mesh(
    new THREE.BoxGeometry(5.2, 0.9, 0.15),
    new THREE.MeshBasicMaterial({ map: busStopSignTex })
  );
  busStopSign.position.set(0, 3.55, -1.4);
  shelter.add(shRoof, shBack, busStopSign);
  group.add(shelter);

  // Peruvian Flag Poles (Rojo - Blanco - Rojo) flanking Entrance Plaza!
  const flagMeshes = [];
  const flagWhiteMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, side: THREE.DoubleSide });
  const flagRedMat = new THREE.MeshStandardMaterial({ color: 0xd91023, side: THREE.DoubleSide });
  [-16, 16].forEach((fx) => {
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.12, 9.5, 8), steelMat);
    pole.position.set(fx, 3.2 + 4.75, 129);
    group.add(pole);

    const flag = new THREE.Group();
    flag.position.set(fx, 3.2 + 8.6, 129);
    const leftR = new THREE.Mesh(new THREE.PlaneGeometry(0.85, 1.5), flagRedMat);
    leftR.position.x = 0.45;
    const midW = new THREE.Mesh(new THREE.PlaneGeometry(0.85, 1.5), flagWhiteMat);
    midW.position.x = 1.3;
    const rightR = new THREE.Mesh(new THREE.PlaneGeometry(0.85, 1.5), flagRedMat);
    rightR.position.x = 2.15;
    flag.add(leftR, midW, rightR);
    group.add(flag);
    flagMeshes.push(flag);
  });

  // Luggage Trolley Rack right outside main entrance doors
  const buildTrolley = (tx, tz) => {
    const t = new THREE.Group();
    const base = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.08, 1.05), steelMat);
    base.position.y = 0.24;
    const handle = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.95, 0.06), steelMat);
    handle.position.set(0, 0.72, 0.48);
    const bag = new THREE.Mesh(
      new THREE.BoxGeometry(0.56, 0.48, 0.65),
      new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.45 })
    );
    bag.position.set(0, 0.52, -0.08);
    t.add(base, handle, bag);
    t.position.set(tx, 3.22, tz);
    group.add(t);
  };
  buildTrolley(-8.5, 126.5);
  buildTrolley(-7.2, 126.5);
  buildTrolley(8.2, 127.0);

  // Exterior Arriving Tourists walking from Taxis / AeroDirecto toward Main Entrance!
  const buildExteriorTourist = (px, pz, shirtHex, rotY = Math.PI) => {
    const p = new THREE.Group();
    const head = new THREE.Mesh(
      new THREE.SphereGeometry(0.18, 10, 10),
      new THREE.MeshStandardMaterial({ color: 0xe6b88a, roughness: 0.7 })
    );
    head.position.y = 1.58;
    const torso = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.19, 0.48, 6, 8),
      new THREE.MeshStandardMaterial({ color: shirtHex, roughness: 0.7 })
    );
    torso.position.y = 1.06;
    const legs = new THREE.Mesh(
      new THREE.CylinderGeometry(0.16, 0.14, 0.74, 8),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.8 })
    );
    legs.position.y = 0.37;
    const bag = new THREE.Mesh(
      new THREE.BoxGeometry(0.3, 0.58, 0.44),
      new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.4 })
    );
    bag.position.set(0.4, 0.29, 0.05);
    p.add(head, torso, legs, bag);
    p.position.set(px, 3.22, pz);
    p.rotation.y = rotY;
    group.add(p);
  };
  buildExteriorTourist(-3.6, 145.5, 0x2563eb, Math.PI * 0.9);
  buildExteriorTourist(2.8, 142.0, 0x059669, Math.PI);
  buildExteriorTourist(-1.8, 134.0, 0xe11d48, Math.PI);
  buildExteriorTourist(4.2, 128.5, 0xd97706, Math.PI * 1.1);
  buildExteriorTourist(-14.0, 147.5, 0x7c3aed, Math.PI * 0.7);

  // Vehicles: AeroDirecto Buses, Lima Authorized Taxis, and Parked Cars — ALL WITH REAL PLATES!
  const buildCar = (x, y, z, color, rotY = 0, isBus = false, plateCode = 'A3T-412', plateStyle = 'peru') => {
    const car = new THREE.Group();
    const bodyMat = new THREE.MeshStandardMaterial({ color, roughness: 0.35, metalness: 0.4 });
    const glassMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.1, metalness: 0.8 });
    const wheelMat = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.9 });
    const plateMat = new THREE.MeshBasicMaterial({ map: createLicensePlateTexture(plateCode, plateStyle) });

    if (isBus) {
      const body = new THREE.Mesh(new THREE.BoxGeometry(10.4, 2.6, 2.6), bodyMat);
      body.position.y = 1.6;
      body.castShadow = true;
      const stripe = new THREE.Mesh(new THREE.BoxGeometry(10.45, 0.45, 2.64), redPeruMat);
      stripe.position.y = 1.05;
      const win = new THREE.Mesh(new THREE.BoxGeometry(9.6, 0.95, 2.65), glassMat);
      win.position.y = 2.05;
      // Prominent raised 3D front & rear license plates on bus (zero Z-fighting)
      const pFront = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.48, 1.32), plateMat);
      pFront.position.set(5.24, 0.72, 0);
      const pRear = pFront.clone();
      pRear.position.x = -5.24;
      // Side bus banner label
      const busLblMat = new THREE.MeshBasicMaterial({
        map: createSpaceTagTexture(`BUS AERODIRECTO • ${plateCode}`, 'TRANSPORTE PÚBLICO LIMA', '#facc15', '#0c4a6e'),
      });
      const sideL = new THREE.Mesh(new THREE.PlaneGeometry(5.6, 0.78), busLblMat);
      sideL.position.set(0, 1.32, 1.35);
      const sideR = sideL.clone();
      sideR.rotation.y = Math.PI;
      sideR.position.z = -1.35;
      car.add(body, stripe, win, pFront, pRear, sideL, sideR);
    } else {
      const body = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.9, 1.9), bodyMat);
      body.position.y = 0.65;
      body.castShadow = true;
      const cabin = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.72, 1.65), glassMat);
      cabin.position.set(-0.2, 1.35, 0);
      if (plateStyle === 'taxi') {
        const sign = new THREE.Mesh(
          new THREE.BoxGeometry(0.45, 0.22, 0.8),
          new THREE.MeshBasicMaterial({ color: 0xfef08a })
        );
        sign.position.set(-0.1, 1.82, 0);
        car.add(sign);
      }
      // Raised 3D front, rear & Peruvian side-door plates on every car & taxi!
      const pFront = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.36, 0.96), plateMat);
      pFront.position.set(2.14, 0.56, 0);
      const pRear = pFront.clone();
      pRear.position.x = -2.14;
      const pDoorL = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.38, 0.05), plateMat);
      pDoorL.position.set(-0.2, 0.7, 0.97);
      const pDoorR = pDoorL.clone();
      pDoorR.position.z = -0.97;
      car.add(body, cabin, pFront, pRear, pDoorL, pDoorR);
    }
    const wGeo = new THREE.CylinderGeometry(0.38, 0.38, 2.05, 10);
    wGeo.rotateX(Math.PI / 2);
    const offset = isBus ? 3.2 : 1.35;
    const w1 = new THREE.Mesh(wGeo, wheelMat);
    w1.position.set(offset, 0.38, 0);
    const w2 = w1.clone();
    w2.position.x = -offset;
    car.add(w1, w2);

    car.position.set(x, y, z);
    car.rotation.y = rotY;
    group.add(car);
  };

  // AeroDirecto buses & Lima Taxis dropping off passengers on the Elevated Viaduct!
  buildCar(-17, 3.22, 143.2, 0x0284c7, 0, true, 'A8P-901', 'peru');
  buildCar(22, 3.22, 143.2, 0x0ea5e9, 0, true, 'B4R-332', 'peru');
  buildCar(-26, 3.22, 136.5, 0xfacc15, 0, false, 'A3T-412', 'taxi');
  buildCar(-14, 3.22, 136.5, 0xf8fafc, 0, false, 'F7B-829', 'taxi');
  buildCar(14, 3.22, 136.5, 0xfacc15, 0, false, 'C2M-504', 'taxi');
  buildCar(34, 3.22, 136.5, 0x10b981, 0, false, 'B9K-118', 'taxi');

  // Parked cars in South Parking Lot + Long-Stay Parking Signage & Entry Booth
  const carColors = [0xe2e8f0, 0x334155, 0xef4444, 0x2563eb, 0x64748b, 0x10b981, 0xf59e0b];
  const parkPlates = [
    'D4L-215', 'F1N-843', 'A9C-607', 'B2X-318', 'C7P-954',
    'E3V-120', 'A5M-762', 'F9J-401', 'B6T-889', 'C1R-530',
    'D8W-244', 'A2S-675', 'F4K-912', 'B1H-308', 'C9L-447',
    'E6N-781', 'A7Q-159', 'F3D-620', 'B8G-905', 'C4Z-283',
  ];
  for (let i = 0; i < 20; i++) {
    const col = i % 10;
    const row = Math.floor(i / 10);
    buildCar(-54 + col * 12, 0.05, 180 + row * 9, carColors[i % carColors.length], Math.PI / 2, false, parkPlates[i], 'peru');
  }

  // Outdoor Place Labels (so during recorrido/exposición every outdoor area has its clear name!)
  const addOutdoorSign = (title, sub, x, y, z, accent = '#38bdf8', rotY = 0, w = 10.5) => {
    const s = new THREE.Mesh(
      new THREE.PlaneGeometry(w, w * 0.22),
      new THREE.MeshBasicMaterial({ map: createSpaceTagTexture(title, sub, accent), side: THREE.DoubleSide })
    );
    s.position.set(x, y, z);
    s.rotation.y = rotY;
    const p = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, y - 0.5, 6), steelMat);
    p.position.set(x, (y - 0.5) / 2, z);
    group.add(s, p);
  };

  addOutdoorSign('ACCESO VIAL • AV. MORALES DUÁREZ', 'INGRESO DESDE LA CIUDAD DE LIMA', 34, 4.4, 155.5, '#10b981', 0, 12.0);
  addOutdoorSign('ZONA DE DESCENSO • TAXIS Y AUTOS', 'VIADUCTO SALIDAS • NIVEL 2', 26, 6.4, 132.5, '#10b981', 0, 10.5);
  addOutdoorSign('PLATAFORMA / APRON', 'ESTACIONAMIENTO DE AERONAVES Y HANDLING', 52, 4.6, -24, '#38bdf8', 0, 12.0);
  addOutdoorSign('CALLE DE RODAJE • TAXIWAY ALPHA', 'CONEXIÓN PLATAFORMA ↔ PISTA 16L/34R', -20, 4.4, -46.5, '#facc15', 0, 12.5);
  addOutdoorSign('ZONA DE PARADA (STOPWAY)', 'CHEVRONES AMARILLOS DE EMERGENCIA', -168, 4.6, -73.0, '#facc15', 0, 12.0);
  addOutdoorSign('SEÑAL ANTERIOR + UMBRAL DESPLAZADO', 'FLECHAS BLANCAS + BARRA TRANSVERSAL + UMBRAL 16L', -142, 5.2, -112.5, '#38bdf8', 0, 15.0);
  addOutdoorSign('PUNTO DE VISADA • 3 → GRANDE → 2 → 1', 'DESIGNADOR 16L • EJE Y FRANJA LATERAL', -72, 5.2, -112.5, '#38bdf8', 0, 14.5);
  addOutdoorSign('LUCES PAPI (2 BLANCAS • 2 ROJAS)', 'INDICADOR DE SENDA DE APROXIMACIÓN (4 LUCES)', -76, 4.2, -62.2, '#ef4444', 0, 13.0);
  addOutdoorSign('PUNTO DE ESPERA • 16L-34R', '2 LÍNEAS CONTINUAS + 2 DISCONTINUAS + WIG-WAG', -50, 4.2, -67.2, '#ef4444', 0, 13.5);

  // Estacionamiento de Larga Estancia (Gatehouse, Barrier & Illuminated Sign)
  const parkingBooth = new THREE.Group();
  parkingBooth.position.set(-68, 0, 176);
  const boothBody = new THREE.Mesh(new THREE.BoxGeometry(3.2, 2.8, 3.2), concreteMat);
  boothBody.position.y = 1.4;
  const boothWin = new THREE.Mesh(new THREE.BoxGeometry(3.3, 1.0, 3.3), railingMat);
  boothWin.position.y = 1.85;
  const barrierArm = new THREE.Mesh(
    new THREE.BoxGeometry(4.2, 0.14, 0.14),
    new THREE.MeshBasicMaterial({ color: 0xfacc15 })
  );
  barrierArm.position.set(3.6, 1.05, 0);
  const parkSignTex = createSignTexture(
    'ESTACIONAMIENTO LARGA ESTANCIA',
    'ACCESO 24H  •  TARIFA DIARIA  •  LADO TIERRA',
    '#064e3b',
    '#10b981'
  );
  const parkSign = new THREE.Mesh(
    new THREE.BoxGeometry(14, 2.2, 0.28),
    new THREE.MeshBasicMaterial({ map: parkSignTex })
  );
  parkSign.position.set(16, 4.2, -1);
  [-1, 1].forEach((s) => {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.18, 4.2, 8), steelMat);
    post.position.set(16 + s * 5.8, 2.1, -1);
    parkingBooth.add(post);
  });
  parkingBooth.add(boothBody, boothWin, barrierArm, parkSign);
  group.add(parkingBooth);

  // =========================================================================
  // 8. HOTEL AEROPUERTO (COSTA DEL SOL WYNDHAM LIMA — Conectado por Puente!)
  // =========================================================================
  const hotelGroup = new THREE.Group();
  hotelGroup.name = 'HotelAeropuerto';
  hotelGroup.position.set(106, 0, 148);

  const hotelFacadeMat = new THREE.MeshStandardMaterial({ color: 0xebe3d5, roughness: 0.55, metalness: 0.12 });
  const hotelGlassMat = new THREE.MeshPhysicalMaterial({
    color: 0x38bdf8,
    roughness: 0.12,
    metalness: 0.35,
    transparent: true,
    opacity: 0.72,
  });
  const hotelAccentMat = new THREE.MeshStandardMaterial({ color: 0x0c4a6e, roughness: 0.38, metalness: 0.35 });

  // 6-story modern hotel main tower
  const hotelMain = new THREE.Mesh(new THREE.BoxGeometry(34, 21, 24), hotelFacadeMat);
  hotelMain.position.y = 10.5;
  hotelMain.castShadow = true;
  hotelMain.receiveShadow = true;
  hotelGroup.add(hotelMain);

  // Horizontal illuminated glass window bands per floor (6 floors)
  for (let fl = 0; fl < 6; fl++) {
    const band = new THREE.Mesh(new THREE.BoxGeometry(34.4, 1.85, 24.4), hotelGlassMat);
    band.position.y = 3.2 + fl * 3.1;
    hotelGroup.add(band);
  }

  // Rooftop crown & illuminated Hotel Sign facing Terminal + Viaduct
  const hotelCrown = new THREE.Mesh(new THREE.BoxGeometry(35, 1.4, 25), hotelAccentMat);
  hotelCrown.position.y = 21.6;
  const hotelSignTex = createSignTexture(
    'HOTEL AEROPUERTO LIMA',
    'COSTA DEL SOL  •  CONEXIÓN DIRECTA AL TERMINAL',
    '#0c4a6e',
    '#facc15'
  );
  const hotelSignF = new THREE.Mesh(
    new THREE.BoxGeometry(24, 3.0, 0.3),
    new THREE.MeshBasicMaterial({ map: hotelSignTex })
  );
  hotelSignF.position.set(0, 23.8, -12.1);
  hotelSignF.rotation.y = Math.PI;
  const hotelSignS = hotelSignF.clone();
  hotelSignS.position.z = 12.1;
  hotelSignS.rotation.y = 0;
  hotelGroup.add(hotelCrown, hotelSignF, hotelSignS);

  // Elevated Glass Skybridge linking Hotel Aeropuerto directly to Departures Viaduct (x = 66..89, y = 3.2..6.5)
  const skybridgeFloor = new THREE.Mesh(new THREE.BoxGeometry(24, 0.4, 4.2), concreteMat);
  skybridgeFloor.position.set(-28, 3.2, -6);
  const skybridgeGlass = new THREE.Mesh(new THREE.BoxGeometry(24, 2.8, 3.9), railingMat);
  skybridgeGlass.position.set(-28, 4.8, -6);
  const skybridgeRoof = new THREE.Mesh(new THREE.BoxGeometry(24.4, 0.28, 4.4), hotelAccentMat);
  skybridgeRoof.position.set(-28, 6.3, -6);
  hotelGroup.add(skybridgeFloor, skybridgeGlass, skybridgeRoof);

  group.add(hotelGroup);

  // =========================================================================
  // 9. ZONAS DE EXPOSICIÓN 3D OVERLAY (1. LADO TIERRA | 2. FRONTERA | 3. LADO AIRE)
  // =========================================================================
  const zonesOverlayGroup = new THREE.Group();
  zonesOverlayGroup.name = 'ExpositionZonesOverlay';

  const addZoneFrame = (xMin, xMax, zMin, zMax, colorHex, yElev = 0.28) => {
    const w = xMax - xMin;
    const d = zMax - zMin;
    const cx = (xMin + xMax) / 2;
    const cz = (zMin + zMax) / 2;

    // Glowing translucent floor tint
    const tint = new THREE.Mesh(
      new THREE.PlaneGeometry(w, d),
      new THREE.MeshBasicMaterial({
        color: colorHex,
        transparent: true,
        opacity: 0.08,
        depthWrite: false,
      })
    );
    tint.rotation.x = -Math.PI / 2;
    tint.position.set(cx, yElev, cz);

    // Crisp glowing border beams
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

  // 1. LADO TIERRA (Verde — Público: z = 90..194)
  addZoneFrame(-172, 145, 90.5, 194, 0x10b981, 0.28);
  // 2. FRONTERA (Ámbar — Filtro: Seguridad, Migraciones y Aduana: z = 50..90)
  addZoneFrame(-58, 58, 50.5, 90.0, 0xf59e0b, 3.35);
  // 3. LADO AIRE (Celeste — Restringido: Salas, Mangas, Plataforma, Pistas, Torre, Hangar, Bomberos: z = -126..49.5)
  addZoneFrame(-172, 172, -126, 49.5, 0x38bdf8, 0.28);

  // Floating 3D Exposition Zone Headers (high above so visible in Maqueta aerial view!)
  const addFloatingZoneBanner = (num, title, sub, bg, border, x, y, z) => {
    const tex = createZoneBannerTexture(num, title, sub, bg, border);
    const mat = new THREE.MeshBasicMaterial({ map: tex, side: THREE.DoubleSide });
    const board = new THREE.Mesh(new THREE.PlaneGeometry(46, 10.8), mat);
    board.position.set(x, y, z);
    // Slight tilt so readable from aerial camera
    board.rotation.x = -0.32;
    const pole = new THREE.Mesh(
      new THREE.CylinderGeometry(0.18, 0.18, y - 5.5, 6),
      new THREE.MeshBasicMaterial({ color: border, transparent: true, opacity: 0.55 })
    );
    pole.position.set(x, (y - 5.5) / 2, z);
    zonesOverlayGroup.add(board, pole);
  };

  addFloatingZoneBanner('1', 'LADO TIERRA', 'ZONA PÚBLICA • ENTRA CUALQUIERA', '#052e16', '#10b981', 0, 26, 155);
  addFloatingZoneBanner('2', 'FRONTERA', 'FILTRO • SEGURIDAD, MIGRACIONES Y ADUANA', '#451a03', '#f59e0b', 0, 29, 70);
  addFloatingZoneBanner('3', 'LADO AIRE', 'ZONA RESTRINGIDA • SOLO PASAJEROS Y PERSONAL', '#082f49', '#38bdf8', 0, 32, -55);

  zonesOverlayGroup.visible = true;
  group.add(zonesOverlayGroup);

  // Slender Mediterranean Cypress Trees (distinct modern landscaping!)
  const cypressTrunkMat = new THREE.MeshStandardMaterial({ color: 0x573b2c, roughness: 0.9 });
  const cypressLeafMat = new THREE.MeshStandardMaterial({ color: 0x365314, roughness: 0.85 });
  const buildPalmTree = (tx, tz, yBase = 0) => {
    const tree = new THREE.Group();
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.26, 1.8, 7), cypressTrunkMat);
    trunk.position.y = 0.9;
    const crown = new THREE.Mesh(new THREE.ConeGeometry(1.2, 7.2, 8), cypressLeafMat);
    crown.position.y = 4.8;
    crown.castShadow = true;
    tree.add(trunk, crown);
    tree.position.set(tx, yBase, tz);
    group.add(tree);
  };

  [
    [-82, 148], [-98, 152], [-76, 174], [-96, 178],
    [82, 148], [98, 152], [76, 174], [96, 178],
    [-42, 156], [-22, 156], [22, 156], [42, 156],
    [-112, 72], [-116, 108], [112, 72], [116, 108],
  ].forEach(([px, pz]) => buildPalmTree(px, pz, 0));

  // Apron Floodlight Poles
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

      // Gentle Pacific coastal breeze on Peruvian flags
      flagMeshes.forEach((f, idx) => {
        f.rotation.y = Math.sin(elapsed * 2.4 + idx) * 0.16;
      });

      // Alternating amber Wig-Wag Runway Guard Lights at all 4 Holding Positions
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
