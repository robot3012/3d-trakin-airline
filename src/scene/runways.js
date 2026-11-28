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
  group.name = 'AirportGroundAndRunways_09_27';

  // Pedestal Base: 380m x 324m (z ∈ [-144, +180])
  const baseWidth = 380;
  const baseDepth = 324;
  const baseCenterZ = 18;

  const pedestal = new THREE.Mesh(
    new THREE.BoxGeometry(baseWidth, 5, baseDepth),
    new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.72, metalness: 0.25 })
  );
  pedestal.position.set(0, -2.55, baseCenterZ);
  pedestal.receiveShadow = true;
  group.add(pedestal);

  const rimMat = new THREE.MeshStandardMaterial({
    color: 0x22d3ee,
    emissive: 0x0284c7,
    emissiveIntensity: 0.35,
    roughness: 0.3,
    metalness: 0.7,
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

  // 1. Emerald Airfield Grass
  const grass = new THREE.Mesh(
    new THREE.PlaneGeometry(baseWidth - 2, baseDepth - 2),
    new THREE.MeshStandardMaterial({ map: createGrassTexture(), roughness: 0.94, metalness: 0.02 })
  );
  grass.rotation.x = -Math.PI / 2;
  grass.position.set(0, 0, baseCenterZ);
  grass.receiveShadow = true;
  group.add(grass);

  // 2. Concrete Apron / Plataforma (Gates 22 & 16 + East Remote Apron)
  const apron = new THREE.Mesh(
    new THREE.PlaneGeometry(178, 60),
    new THREE.MeshStandardMaterial({ map: createApronTexture(), roughness: 0.88, metalness: 0.05 })
  );
  apron.rotation.x = -Math.PI / 2;
  apron.position.set(0, 0.03, -17);
  apron.receiveShadow = true;
  group.add(apron);

  // 3. Calles de Rodaje — Parallel Taxiway Alpha (z = -56) & 4 Connectors
  const asphaltMat = new THREE.MeshStandardMaterial({ color: 0x262d38, roughness: 0.9, metalness: 0.05 });
  const taxiAlpha = new THREE.Mesh(new THREE.PlaneGeometry(320, 15), asphaltMat);
  taxiAlpha.rotation.x = -Math.PI / 2;
  taxiAlpha.position.set(0, 0.035, -56);
  taxiAlpha.receiveShadow = true;
  group.add(taxiAlpha);

  const connectorXs = [-128, -50, 50, 128];
  connectorXs.forEach((cx) => {
    const conn = new THREE.Mesh(new THREE.PlaneGeometry(14, 38), asphaltMat);
    conn.rotation.x = -Math.PI / 2;
    conn.position.set(cx, 0.036, -74);
    conn.receiveShadow = true;
    group.add(conn);

    if (Math.abs(cx) < 100) {
      const apronConn = new THREE.Mesh(new THREE.PlaneGeometry(16, 14), asphaltMat);
      apronConn.rotation.x = -Math.PI / 2;
      apronConn.position.set(cx, 0.036, -48);
      apronConn.receiveShadow = true;
      group.add(apronConn);
    }
  });

  // Yellow Taxiway Centerlines
  const yellowLineMat = new THREE.MeshBasicMaterial({ color: 0xfacc15 });
  const mainTaxiLine = new THREE.Mesh(new THREE.PlaneGeometry(304, 0.55), yellowLineMat);
  mainTaxiLine.rotation.x = -Math.PI / 2;
  mainTaxiLine.position.set(0, 0.055, -56);
  group.add(mainTaxiLine);

  connectorXs.forEach((cx) => {
    const line = new THREE.Mesh(new THREE.PlaneGeometry(0.55, 28), yellowLineMat);
    line.rotation.x = -Math.PI / 2;
    line.position.set(cx, 0.055, -70);
    group.add(line);
  });

  // Gate Lead-in Lines & Stop Bars (Puerta 22 Nacional at x=-42, Puerta 16 Internacional at x=-4.2, Puerta 18 at x=+34)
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

  // ZONA DE PARADA (Stopways con chevrones amarillos >>> en ambos extremos 09 y 27)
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

  // Franja lateral (paved shoulders along runway + stopways)
  const shoulderMat = new THREE.MeshStandardMaterial({ color: 0x333c48, roughness: 0.92 });
  const shoulderN = new THREE.Mesh(new THREE.PlaneGeometry(358, 3.8), shoulderMat);
  shoulderN.rotation.x = -Math.PI / 2;
  shoulderN.position.set(0, 0.042, -109.9);
  const shoulderS = shoulderN.clone();
  shoulderS.position.z = -74.1;
  group.add(shoulderN, shoulderS);

  // PUNTOS DE ESPERA (Pattern A: 2 continuas + 2 discontinuas + letrero rojo "09 - 27" + luces Wig-Wag!)
  const holdMarkingMat = new THREE.MeshStandardMaterial({ map: createHoldShortMarkingTexture(), roughness: 0.88 });
  const holdSignMat = new THREE.MeshBasicMaterial({ map: createRunwayHoldSignTexture('09 - 27') });
  const wigWagLights = [];
  const taxiCodes = ['A1', 'A2', 'A3', 'A4'];

  connectorXs.forEach((cx, idx) => {
    const holdStrip = new THREE.Mesh(new THREE.PlaneGeometry(14, 2.8), holdMarkingMat);
    holdStrip.rotation.x = -Math.PI / 2;
    holdStrip.position.set(cx, 0.058, -70.6);
    group.add(holdStrip);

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

  // Taxiway Alpha signs
  [-88, 0, 88].forEach((tx) => {
    const tSign = new THREE.Mesh(
      new THREE.BoxGeometry(1.6, 1.15, 0.25),
      new THREE.MeshBasicMaterial({ map: createTaxiwaySignTexture('A', false) })
    );
    tSign.position.set(tx, 0.8, -46.8);
    group.add(tSign);
  });

  // Instanced Runway & Taxiway Edge Lights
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
    if (!connectorXs.some((cx) => Math.abs(x - cx) < 9)) {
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

  // LUCES PAPI (2 BLANCAS y 2 ROJAS = 4 en total!) right beside Runway 09 Aiming Point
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

  // Animated Approach Rabbit Strobes (West of 09 Stopway)
  const approachStrobes = [];
  for (let i = 0; i < 6; i++) {
    const mat = new THREE.MeshBasicMaterial({ color: 0xe0f2fe });
    const strobe = new THREE.Mesh(new THREE.SphereGeometry(0.42, 8, 8), mat);
    strobe.position.set(-188 + i * 2.2, 0.7, -92);
    group.add(strobe);
    approachStrobes.push({ mesh: strobe, mat, index: i });
  }

  // =========================================================================
  // 5. CLEAN LANDSIDE ENTRY PLAZA, DROP-OFF AVENUE & PARKING (z = 102..176)
  // =========================================================================
  const roadMat = new THREE.MeshStandardMaterial({ color: 0x232934, roughness: 0.9 });
  const concreteMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.78 });
  const plazaTileMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.68 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.35, metalness: 0.72 });
  const whiteRoadMat = new THREE.MeshBasicMaterial({ color: 0xe2e8f0 });

  // Ground-level Access Avenue (z = 144) & Public Parking Lot (z = 160..176)
  const lowerRoad = new THREE.Mesh(new THREE.PlaneGeometry(350, 16), roadMat);
  lowerRoad.rotation.x = -Math.PI / 2;
  lowerRoad.position.set(0, 0.04, 144);
  group.add(lowerRoad);

  for (let x = -164; x <= 164; x += 12) {
    const dash = new THREE.Mesh(new THREE.PlaneGeometry(5, 0.35), whiteRoadMat);
    dash.rotation.x = -Math.PI / 2;
    dash.position.set(x, 0.06, 144);
    group.add(dash);
  }

  const parkingLot = new THREE.Mesh(new THREE.PlaneGeometry(140, 18), asphaltMat);
  parkingLot.rotation.x = -Math.PI / 2;
  parkingLot.position.set(0, 0.04, 165);
  group.add(parkingLot);

  // Elevated Departures Drop-off Deck & Entry Plaza right in front of Terminal (y = 3.2, z = 102..134)
  const viaduct = new THREE.Mesh(new THREE.BoxGeometry(126, 0.65, 32), concreteMat);
  viaduct.position.set(0, 2.875, 118);
  viaduct.castShadow = true;
  viaduct.receiveShadow = true;
  group.add(viaduct);

  const esplanade = new THREE.Mesh(new THREE.PlaneGeometry(124, 12), plazaTileMat);
  esplanade.rotation.x = -Math.PI / 2;
  esplanade.position.set(0, 3.22, 108);
  group.add(esplanade);

  const upperRoad = new THREE.Mesh(new THREE.PlaneGeometry(124, 12), roadMat);
  upperRoad.rotation.x = -Math.PI / 2;
  upperRoad.position.set(0, 3.22, 120);
  group.add(upperRoad);

  // Zebra Crosswalk straight into Main Terminal Doors (z = 102)
  for (let cz = 114.6; cz <= 125.0; cz += 1.6) {
    const stripe = new THREE.Mesh(new THREE.PlaneGeometry(7.2, 0.8), whiteRoadMat);
    stripe.rotation.x = -Math.PI / 2;
    stripe.position.set(0, 3.24, cz);
    group.add(stripe);
  }

  const outerIsland = new THREE.Mesh(new THREE.PlaneGeometry(124, 8), plazaTileMat);
  outerIsland.rotation.x = -Math.PI / 2;
  outerIsland.position.set(0, 3.225, 130);
  group.add(outerIsland);

  const railingMat = new THREE.MeshPhysicalMaterial({ color: 0x93c5fd, transparent: true, opacity: 0.36, roughness: 0.15 });
  const railFront = new THREE.Mesh(new THREE.BoxGeometry(126, 1.1, 0.12), railingMat);
  railFront.position.set(0, 3.75, 133.8);
  group.add(railFront);

  const pillarGeo = new THREE.CylinderGeometry(0.65, 0.75, 2.9, 12);
  for (let x = -54; x <= 54; x += 18) {
    const p = new THREE.Mesh(pillarGeo, concreteMat);
    p.position.set(x, 1.45, 128);
    group.add(p);
  }

  // Side ramps down to Access Avenue
  [-1, 1].forEach((dir) => {
    const ramp = new THREE.Mesh(new THREE.BoxGeometry(28, 0.6, 12), concreteMat);
    ramp.position.set(dir * 76.5, 1.45, 121);
    ramp.rotation.z = -dir * Math.atan2(2.9, 28);
    group.add(ramp);
  });

  // Clean Modern Welcome Arch (Distinct Blue/Silver Style!)
  const archGroup = new THREE.Group();
  archGroup.position.set(0, 3.2, 129);
  const archBlueMat = new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.35, metalness: 0.35 });
  [-11, 11].forEach((ax) => {
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.9, 6.8, 0.9), steelMat);
    post.position.set(ax, 3.4, 0);
    const accent = new THREE.Mesh(new THREE.BoxGeometry(0.96, 2.0, 0.96), archBlueMat);
    accent.position.set(ax, 1.0, 0);
    archGroup.add(post, accent);
  });
  const archBeam = new THREE.Mesh(new THREE.BoxGeometry(23.5, 1.8, 0.85), steelMat);
  archBeam.position.set(0, 6.5, 0);
  const archTex = createSignTexture(
    '1) ENTRA AL AEROPUERTO • LADO TIERRA',
    'AEROPUERTO INTERNACIONAL 09/27  •  SALIDAS NACIONALES E INTERNACIONALES',
    '#071b33',
    '#22d3ee'
  );
  const archSignF = new THREE.Mesh(new THREE.PlaneGeometry(21.8, 1.5), new THREE.MeshBasicMaterial({ map: archTex }));
  archSignF.position.set(0, 6.5, 0.46);
  const archSignB = archSignF.clone();
  archSignB.rotation.y = Math.PI;
  archSignB.position.z = -0.46;
  archGroup.add(archBeam, archSignF, archSignB);
  group.add(archGroup);

  // Landside Vehicles (Taxis, Airport Bus & Parking Cars — ALL with bold raised 3D plates!)
  const buildCar = (x, y, z, color, rotY = 0, isBus = false, plateCode = 'A3T-412', plateStyle = 'peru') => {
    const car = new THREE.Group();
    const bodyMat = new THREE.MeshStandardMaterial({ color, roughness: 0.35, metalness: 0.4 });
    const glassMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.1, metalness: 0.8 });
    const wheelMat = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.9 });
    const plateMat = new THREE.MeshBasicMaterial({ map: createLicensePlateTexture(plateCode, plateStyle) });

    if (isBus) {
      const body = new THREE.Mesh(new THREE.BoxGeometry(10.2, 2.55, 2.55), bodyMat);
      body.position.y = 1.6;
      body.castShadow = true;
      const win = new THREE.Mesh(new THREE.BoxGeometry(9.4, 0.95, 2.6), glassMat);
      win.position.y = 2.05;
      const pFront = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.48, 1.3), plateMat);
      pFront.position.set(5.14, 0.72, 0);
      const pRear = pFront.clone();
      pRear.position.x = -5.14;
      const busLblMat = new THREE.MeshBasicMaterial({
        map: createSpaceTagTexture(`BUS AEROPUERTO • ${plateCode}`, 'TRANSPORTE PÚBLICO', '#22d3ee', '#0f172a'),
      });
      const sideL = new THREE.Mesh(new THREE.PlaneGeometry(5.6, 0.78), busLblMat);
      sideL.position.set(0, 1.28, 1.32);
      const sideR = sideL.clone();
      sideR.rotation.y = Math.PI;
      sideR.position.z = -1.32;
      car.add(body, win, pFront, pRear, sideL, sideR);
    } else {
      const body = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.9, 1.9), bodyMat);
      body.position.y = 0.65;
      body.castShadow = true;
      const cabin = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.72, 1.65), glassMat);
      cabin.position.set(-0.2, 1.35, 0);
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
    const offset = isBus ? 3.1 : 1.35;
    const w1 = new THREE.Mesh(wGeo, wheelMat);
    w1.position.set(offset, 0.38, 0);
    const w2 = w1.clone();
    w2.position.x = -offset;
    car.add(w1, w2);

    car.position.set(x, y, z);
    car.rotation.y = rotY;
    group.add(car);
  };

  buildCar(-18, 3.22, 123.5, 0x0284c7, 0, true, 'BUS-101', 'peru');
  buildCar(-26, 3.22, 117.0, 0xfacc15, 0, false, 'A3T-412', 'taxi');
  buildCar(15, 3.22, 117.0, 0xfacc15, 0, false, 'C2M-504', 'taxi');
  buildCar(28, 3.22, 117.0, 0xf8fafc, 0, false, 'F7B-829', 'taxi');

  const carColors = [0xe2e8f0, 0x334155, 0xef4444, 0x2563eb, 0x64748b, 0x10b981];
  const parkPlates = ['D4L-215', 'F1N-843', 'A9C-607', 'B2X-318', 'C7P-954', 'E3V-120', 'A5M-762', 'F9J-401', 'B6T-889', 'C1R-530', 'D8W-244', 'A2S-675'];
  for (let i = 0; i < 12; i++) {
    const col = i % 6;
    const row = Math.floor(i / 6);
    buildCar(-36 + col * 14, 0.05, 161 + row * 8, carColors[i % carColors.length], Math.PI / 2, false, parkPlates[i], 'peru');
  }

  // Temperate Conifer / Pine Trees (distinct modern airfield look vs Lima palms!)
  const trunkMat = new THREE.MeshStandardMaterial({ color: 0x5c4033, roughness: 0.9 });
  const pineMat = new THREE.MeshStandardMaterial({ color: 0x166534, roughness: 0.85 });
  const buildPineTree = (tx, tz) => {
    const p = new THREE.Group();
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.34, 2.2, 7), trunkMat);
    trunk.position.y = 1.1;
    const c1 = new THREE.Mesh(new THREE.ConeGeometry(2.2, 4.4, 8), pineMat);
    c1.position.y = 3.8;
    c1.castShadow = true;
    const c2 = new THREE.Mesh(new THREE.ConeGeometry(1.6, 3.4, 8), pineMat);
    c2.position.y = 5.8;
    p.add(trunk, c1, c2);
    p.position.set(tx, 0, tz);
    group.add(p);
  };
  [
    [-82, 118], [-94, 134], [-78, 158], [82, 118], [94, 134], [78, 158],
    [-46, 137], [46, 137], [-116, 62], [116, 98],
  ].forEach(([px, pz]) => buildPineTree(px, pz));

  // Clear Outdoor Airside & Landside Signage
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
  addOutdoorSign('PLATAFORMA / APRON', 'RAMPA DE AERONAVES Y HANDLING', 52, 4.6, -24, '#38bdf8', 11.5);
  addOutdoorSign('CALLE DE RODAJE • TAXIWAY ALPHA', 'CONEXIÓN PLATAFORMA ↔ PISTA 09/27', -20, 4.4, -46.5, '#facc15', 12.5);
  addOutdoorSign('ZONA DE PARADA (STOPWAY)', 'CHEVRONES AMARILLOS DE EMERGENCIA', -168, 4.6, -73.0, '#facc15', 12.0);
  addOutdoorSign('SEÑAL ANTERIOR + UMBRAL DESPLAZADO', 'FLECHAS BLANCAS + BARRA + UMBRAL 09', -142, 5.2, -112.5, '#38bdf8', 15.0);
  addOutdoorSign('PISTA 09/27 • PUNTO DE VISADA', '3 RAYAS → GRANDE → 2 → 1 • EJE Y FRANJA LATERAL', -72, 5.2, -112.5, '#38bdf8', 15.0);
  addOutdoorSign('LUCES PAPI (2 BLANCAS • 2 ROJAS)', 'INDICADOR DE SENDA (4 LUCES)', -76, 4.2, -62.2, '#ef4444', 12.5);
  addOutdoorSign('PUNTO DE ESPERA • 09 - 27', '2 CONTINUAS + 2 DISCONTINUAS + WIG-WAG', -50, 4.2, -67.2, '#ef4444', 13.5);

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

  // =========================================================================
  // 6. CLEAN 2-ZONE OVERLAY (LANDSIDE vs AIRSIDE)
  // =========================================================================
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

  addZoneFrame(-110, 110, 40.5, 176, 0x10b981, 0.28);  // LANDSIDE
  addZoneFrame(-178, 186, -134, 39.5, 0x38bdf8, 0.28); // AIRSIDE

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

  addFloatingZoneBanner('L', 'LANDSIDE', 'ENTRADA → CHECK-IN → MIGRACIONES → SEGURIDAD', '#052e16', '#10b981', 0, 26, 118);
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
