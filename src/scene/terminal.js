import * as THREE from 'three';
import {
  createTerrazzoTexture,
  createFIDSTexture,
  createSignTexture,
  createProhibitedItemsTexture,
  createXrayScreenTexture,
  createSpaceTagTexture,
} from '../utils/textures.js';

export function buildTerminal(scene) {
  const group = new THREE.Group();
  group.name = 'AirportTerminal_Basic_09_27';

  // Clean Didactic Terminal: x ∈ [-54, +54] (108m wide), z ∈ [12, 102] (90m deep)
  const FLOOR_Y = 3.2;
  const WALL_H = 6.8;
  const Z_MIN = 12;
  const Z_MAX = 102;
  const DEPTH = Z_MAX - Z_MIN; // 90m
  const Z_MID = (Z_MIN + Z_MAX) / 2; // 57

  const floorMat = new THREE.MeshStandardMaterial({ map: createTerrazzoTexture(), roughness: 0.32, metalness: 0.1 });
  const lowerSubMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.78, metalness: 0.25 });
  const wallMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.58, metalness: 0.12 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.32, metalness: 0.75 });
  const tealMat = new THREE.MeshStandardMaterial({ color: 0x0d9488, roughness: 0.35, metalness: 0.3 });
  const amberMat = new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.35, metalness: 0.25 });
  const blueMat = new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.35, metalness: 0.25 });
  const darkDeskMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.45 });
  const beltMat = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.85 });
  const trayMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.5 });
  const metalChromeMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.25, metalness: 0.8 });
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0xbfe3ff,
    transparent: true,
    opacity: 0.3,
    roughness: 0.08,
    metalness: 0.12,
    depthWrite: false,
  });

  // Shared human figure assets
  const headGeo = new THREE.SphereGeometry(0.18, 10, 8);
  const torsoGeo = new THREE.CapsuleGeometry(0.19, 0.48, 5, 8);
  const legsGeo = new THREE.CylinderGeometry(0.16, 0.14, 0.74, 8);
  const bagGeo = new THREE.BoxGeometry(0.28, 0.56, 0.42);
  const skinMat = new THREE.MeshStandardMaterial({ color: 0xe8bc8e, roughness: 0.7 });
  const pantsMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.8 });
  const secVestMat = new THREE.MeshStandardMaterial({ color: 0xd9f99d, emissive: 0x84cc16, emissiveIntensity: 0.35 });
  const migraMat = new THREE.MeshStandardMaterial({ color: 0x1d4ed8, roughness: 0.6 });
  const agentMat = new THREE.MeshStandardMaterial({ color: 0x0d9488, roughness: 0.55 });
  const touristShirts = [0x2563eb, 0xe11d48, 0x059669, 0xd97706, 0x7c3aed, 0x0284c7].map(
    (c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.7 })
  );
  const bagColors = [0x0ea5e9, 0xdc2626, 0xf59e0b, 0x334155, 0x10b981, 0x6366f1].map(
    (c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.42 })
  );

  const animatedPeople = [];
  const animatedBags = [];
  const animatedTrays = [];

  const addSpaceLabel = (title, sub, x, y, z, accent = '#38bdf8', w = 5.0, rotY = 0) => {
    const lbl = new THREE.Mesh(
      new THREE.PlaneGeometry(w, w * 0.22),
      new THREE.MeshBasicMaterial({ map: createSpaceTagTexture(title, sub, accent), side: THREE.DoubleSide })
    );
    lbl.position.set(x, y, z);
    lbl.rotation.y = rotY;
    group.add(lbl);
    return lbl;
  };

  const buildPerson = (px, pz, role = 'tourist', rotY = Math.PI, seed = 0, withBag = true) => {
    const p = new THREE.Group();
    const head = new THREE.Mesh(headGeo, skinMat);
    head.position.y = 1.56;
    const tMat = role === 'security' ? secVestMat : role === 'migration' ? migraMat : role === 'agent' ? agentMat : touristShirts[seed % touristShirts.length];
    const torso = new THREE.Mesh(torsoGeo, tMat);
    torso.position.y = 1.05;
    const legs = new THREE.Mesh(legsGeo, pantsMat);
    legs.position.y = 0.37;
    p.add(head, torso, legs);
    if (role === 'tourist' && withBag) {
      const bag = new THREE.Mesh(bagGeo, bagColors[seed % bagColors.length]);
      bag.position.set(0.38, 0.28, 0.06);
      p.add(bag);
    }
    p.position.set(px, FLOOR_Y, pz);
    p.rotation.y = rotY;
    group.add(p);
    animatedPeople.push({ mesh: p, baseY: FLOOR_Y, phase: seed * 1.15 });
    return p;
  };

  const postGeo = new THREE.CylinderGeometry(0.04, 0.04, 0.95, 8);
  const postBaseGeo = new THREE.CylinderGeometry(0.16, 0.18, 0.05, 10);
  const buildQueueLine = (points, strapHex = 0x0ea5e9) => {
    const strapMat = new THREE.MeshBasicMaterial({ color: strapHex });
    for (let i = 0; i < points.length; i++) {
      const [x, z] = points[i];
      const post = new THREE.Mesh(postGeo, metalChromeMat);
      post.position.set(x, FLOOR_Y + 0.475, z);
      const base = new THREE.Mesh(postBaseGeo, darkDeskMat);
      base.position.set(x, FLOOR_Y + 0.025, z);
      group.add(post, base);
      if (i < points.length - 1) {
        const [nx, nz] = points[i + 1];
        const dx = nx - x;
        const dz = nz - z;
        const strap = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.07, Math.hypot(dx, dz)), strapMat);
        strap.position.set((x + nx) / 2, FLOOR_Y + 0.84, (z + nz) / 2);
        strap.rotation.y = Math.atan2(dx, dz);
        group.add(strap);
      }
    }
  };

  // 1. Base Substructure & Modern Cool-Marble Floor (z = 12..102)
  const lowerBase = new THREE.Mesh(new THREE.BoxGeometry(108, 3.05, DEPTH), lowerSubMat);
  lowerBase.position.set(0, 1.525, Z_MID);
  lowerBase.receiveShadow = true;
  const concourseFloor = new THREE.Mesh(new THREE.BoxGeometry(108, 0.2, DEPTH), floorMat);
  concourseFloor.position.set(0, FLOOR_Y - 0.1, Z_MID);
  concourseFloor.receiveShadow = true;
  group.add(lowerBase, concourseFloor);

  // Colored Airside Floor Zones (Amber = Sala Nacional Puerta 22 | Blue = Sala Internacional Puerta 16)
  const natFloorTint = new THREE.Mesh(
    new THREE.PlaneGeometry(46, 26),
    new THREE.MeshStandardMaterial({ color: 0xfef3c7, roughness: 0.65, transparent: true, opacity: 0.45 })
  );
  natFloorTint.rotation.x = -Math.PI / 2;
  natFloorTint.position.set(-30, FLOOR_Y + 0.015, 25);

  const intFloorTint = new THREE.Mesh(
    new THREE.PlaneGeometry(58, 26),
    new THREE.MeshStandardMaterial({ color: 0xdbeafe, roughness: 0.65, transparent: true, opacity: 0.45 })
  );
  intFloorTint.rotation.x = -Math.PI / 2;
  intFloorTint.position.set(24, FLOOR_Y + 0.015, 25);
  group.add(natFloorTint, intFloorTint);

  // 2. Perimeter Glass Curtain Walls
  const addGlassSegment = (x1, x2, z, yBot = FLOOR_Y, h = WALL_H) => {
    const w = Math.abs(x2 - x1);
    if (w < 0.1) return;
    const cx = (x1 + x2) / 2;
    const panel = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.16), glassMat);
    panel.position.set(cx, yBot + h / 2, z);
    const topBeam = new THREE.Mesh(new THREE.BoxGeometry(w, 0.24, 0.28), steelMat);
    topBeam.position.set(cx, yBot + h, z);
    const botBeam = new THREE.Mesh(new THREE.BoxGeometry(w, 0.22, 0.28), steelMat);
    botBeam.position.set(cx, yBot + 0.11, z);
    group.add(panel, topBeam, botBeam);
    const cols = Math.max(1, Math.round(w / 6));
    for (let i = 0; i <= cols; i++) {
      const mullion = new THREE.Mesh(new THREE.BoxGeometry(0.16, h, 0.26), steelMat);
      mullion.position.set(x1 + (w * i) / cols, yBot + h / 2, z);
      group.add(mullion);
    }
  };

  // South Main Entrance Wall (z = 102)
  addGlassSegment(-54, -6.5, Z_MAX);
  addGlassSegment(6.5, 54, Z_MAX);
  addGlassSegment(-6.5, 6.5, Z_MAX, FLOOR_Y + 3.6, WALL_H - 3.6);
  const doorHeader = new THREE.Mesh(new THREE.BoxGeometry(13.4, 0.36, 0.45), tealMat);
  doorHeader.position.set(0, FLOOR_Y + 3.6, Z_MAX);
  const canopy = new THREE.Mesh(new THREE.BoxGeometry(40, 0.42, 8.5), steelMat);
  canopy.position.set(0, FLOOR_Y + 4.8, Z_MAX + 4.2);
  const entranceSign = new THREE.Mesh(
    new THREE.BoxGeometry(18, 2.3, 0.24),
    new THREE.MeshBasicMaterial({ map: createSignTexture('AEROPUERTO INTERNACIONAL 09/27', '1) ENTRADA PRINCIPAL • LADO TIERRA', '#071b33', '#22d3ee') })
  );
  entranceSign.position.set(0, FLOOR_Y + 6.1, Z_MAX + 4.8);
  group.add(doorHeader, canopy, entranceSign);

  // North Airside Panoramic Facade (z = 12) with Portals for Puerta 22 (x=-38), Puerta 16 (x=0), Puerta 18 (x=+38)
  addGlassSegment(-54, -39.6, Z_MIN);
  addGlassSegment(-36.4, -1.6, Z_MIN);
  addGlassSegment(1.6, 36.4, Z_MIN);
  addGlassSegment(39.6, 54, Z_MIN);
  [-38, 0, 38].forEach((gx) => {
    addGlassSegment(gx - 1.6, gx + 1.6, Z_MIN, FLOOR_Y + 3.0, WALL_H - 3.0);
    const frameTop = new THREE.Mesh(new THREE.BoxGeometry(3.5, 0.28, 0.4), gx < 0 ? amberMat : blueMat);
    frameTop.position.set(gx, FLOOR_Y + 3.0, Z_MIN);
    group.add(frameTop);
  });

  [-54, 54].forEach((wx) => {
    const endWall = new THREE.Mesh(new THREE.BoxGeometry(0.45, WALL_H, DEPTH), wallMat);
    endWall.position.set(wx, FLOOR_Y + WALL_H / 2, Z_MID);
    group.add(endWall);
  });

  // Interior Columns
  const colGeo = new THREE.CylinderGeometry(0.4, 0.46, WALL_H, 12);
  for (const cx of [-44, -22, 22, 44]) {
    for (const cz of [20, 40, 62, 84]) {
      const col = new THREE.Mesh(colGeo, wallMat);
      col.position.set(cx, FLOOR_Y + WALL_H / 2, cz);
      group.add(col);
    }
  }

  // =========================================================================
  // PASO 1: ENTRA AL AEROPUERTO — HALL PRINCIPAL & FIDS (z = 90..102)
  // =========================================================================
  const fidsFrame = new THREE.Mesh(new THREE.BoxGeometry(11.8, 4.2, 0.35), darkDeskMat);
  fidsFrame.position.set(0, FLOOR_Y + 4.6, 94.5);
  const fidsFront = new THREE.Mesh(new THREE.PlaneGeometry(11.2, 3.7), new THREE.MeshBasicMaterial({ map: createFIDSTexture() }));
  fidsFront.position.set(0, FLOOR_Y + 4.6, 94.7);
  const fidsBack = fidsFront.clone();
  fidsBack.rotation.y = Math.PI;
  fidsBack.position.z = 94.3;
  group.add(fidsFrame, fidsFront, fidsBack);
  addSpaceLabel('1) ENTRA AL AEROPUERTO', 'LADO TIERRA • PANTALLAS DE VUELOS', 0, FLOOR_Y + 3.4, 99.5, '#10b981', 6.4);

  // =========================================================================
  // PASO 2: CHECK-IN — DEJAS TU MALETA Y TE DAN TU BOARDING PASS (z = 74..90)
  // =========================================================================
  const buildCheckInBank = (startX, count, label, sub, colorHex) => {
    const frontMat = new THREE.MeshStandardMaterial({ color: colorHex, roughness: 0.4 });
    const monitorMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
    for (let i = 0; i < count; i++) {
      const dx = startX + i * 4.0;
      const desk = new THREE.Mesh(new THREE.BoxGeometry(2.7, 1.15, 1.15), darkDeskMat);
      desk.position.set(dx, FLOOR_Y + 0.575, 78.5);
      const trim = new THREE.Mesh(new THREE.BoxGeometry(2.74, 0.28, 1.2), frontMat);
      trim.position.set(dx, FLOOR_Y + 0.96, 78.5);
      const mon = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.45, 0.08), monitorMat);
      mon.position.set(dx - 0.5, FLOOR_Y + 1.42, 78.35);
      // Boarding pass printer on counter!
      const bp = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.04, 0.16), wallMat);
      bp.position.set(dx + 0.4, FLOOR_Y + 1.18, 78.8);
      const belt = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.36, 3.6), beltMat);
      belt.position.set(dx + 1.85, FLOOR_Y + 0.18, 77.8);
      group.add(desk, trim, mon, bp, belt);

      if (i % 2 === 0) {
        const movingBag = new THREE.Mesh(bagGeo, bagColors[(i + Math.abs(startX)) % bagColors.length]);
        movingBag.position.set(dx + 1.85, FLOOR_Y + 0.64, 79.0);
        group.add(movingBag);
        animatedBags.push({ mesh: movingBag, zStart: 79.2, zEnd: 76.2, speed: 0.38, phase: (i * 0.31) % 1 });
        buildPerson(dx, 77.4, 'agent', 0, i + 2, false);
      }
    }
    const bankW = count * 4.0;
    const centerX = startX + (count - 1) * 2.0 + 0.4;
    const backdrop = new THREE.Mesh(new THREE.BoxGeometry(bankW, 3.5, 0.35), wallMat);
    backdrop.position.set(centerX, FLOOR_Y + 1.75, 75.8);
    const sign = new THREE.Mesh(
      new THREE.BoxGeometry(bankW * 0.84, 1.3, 0.16),
      new THREE.MeshBasicMaterial({ map: createSignTexture(label, sub, '#0f172a', `#${colorHex.toString(16).padStart(6, '0')}`) })
    );
    sign.position.set(centerX, FLOOR_Y + 2.8, 76.05);
    group.add(backdrop, sign);
  };

  buildCheckInBank(-40, 6, '2) CHECK-IN • VUELOS NACIONALES', 'DEJAS TU MALETA • RECIBES BOARDING PASS', 0xd97706);
  buildCheckInBank(16, 6, '2) CHECK-IN • VUELOS INTERNACIONALES', 'DEJAS TU MALETA • RECIBES BOARDING PASS', 0x0284c7);

  // Queue stanchions & waiting travelers in Check-in
  buildQueueLine([[-36, 86.5], [-18, 86.5]], 0xd97706);
  buildQueueLine([[-36, 83.5], [-22, 83.5]], 0xd97706);
  buildQueueLine([[18, 86.5], [36, 86.5]], 0x0284c7);
  buildQueueLine([[22, 83.5], [36, 83.5]], 0x0284c7);
  [[-33, 85.0], [-28, 85.0], [-23, 85.0], [-28, 81.5], [22, 85.0], [28, 85.0], [33, 85.0], [26, 81.5]].forEach(([x, z], i) =>
    buildPerson(x, z, 'tourist', Math.PI, i + 1, true)
  );
  addSpaceLabel('2) CHECK-IN • FACTURACIÓN', 'DEJAS TU MALETA Y TE DAN BOARDING PASS', 0, FLOOR_Y + 4.4, 83.0, '#10b981', 7.2);

  // =========================================================================
  // PASO 3: MIGRACIONES DE SALIDA (z = 58..72) — Exact order requested!
  // =========================================================================
  addGlassSegment(-54, -18, 72.0, FLOOR_Y, 3.6);
  addGlassSegment(18, 54, 72.0, FLOOR_Y, 3.6);

  const migraBanner = new THREE.Mesh(
    new THREE.BoxGeometry(15.5, 1.65, 0.2),
    new THREE.MeshBasicMaterial({ map: createSignTexture('3) MIGRACIONES DE SALIDA', 'CONTROL DE PASAPORTES Y DOCUMENTOS DE VIAJE', '#0a224a', '#38bdf8') })
  );
  migraBanner.position.set(0, FLOOR_Y + 4.6, 72.0);
  group.add(migraBanner);

  buildQueueLine([[-16, 68.5], [-3.2, 68.5]], 0x2563eb);
  buildQueueLine([[3.2, 68.5], [16, 68.5]], 0x2563eb);
  [[-12, 67.0], [-8, 67.0], [8, 67.0], [12, 67.0]].forEach(([x, z], i) => buildPerson(x, z, 'tourist', Math.PI, i + 30, true));

  const buildMigraBooth = (bx, label) => {
    const b = new THREE.Group();
    const base = new THREE.Mesh(new THREE.BoxGeometry(2.4, 1.15, 2.2), darkDeskMat);
    base.position.y = 0.575;
    const gFront = new THREE.Mesh(new THREE.BoxGeometry(2.35, 1.45, 0.1), glassMat);
    gFront.position.set(0, 1.88, 1.05);
    const roof = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.18, 2.3), blueMat);
    roof.position.y = 2.68;
    const sign = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.52, 0.1), new THREE.MeshBasicMaterial({ map: createSignTexture(label, 'PASAPORTES', '#0b1d38', '#38bdf8') }));
    sign.position.set(0, 2.95, 1.1);
    b.add(base, gFront, roof, sign);
    b.position.set(bx, FLOOR_Y, 62.5);
    group.add(b);
    buildPerson(bx, 62.3, 'migration', 0, Math.abs(bx), false);
  };
  buildMigraBooth(-15, 'MIGRACIONES 1');
  buildMigraBooth(-10, 'MIGRACIONES 2');
  buildMigraBooth(-5.5, 'MIGRACIONES 3');
  buildMigraBooth(5.5, 'MIGRACIONES 4');
  buildMigraBooth(10, 'MIGRACIONES 5');
  buildMigraBooth(15, 'TRIPULACIÓN');
  addSpaceLabel('PASO CENTRAL • MIGRACIONES', 'PRESENTA TU PASAPORTE Y BOARDING PASS', 0, FLOOR_Y + 2.8, 62.5, '#38bdf8', 5.2);

  // =========================================================================
  // PASO 4: CONTROL DE SEGURIDAD — EL ARCO Y BANDEJAS (z = 39..56)
  //   Pones mochila, celular, correa, casaca -> Rayos X -> El Arco -> Recoges tus cosas!
  // =========================================================================
  addGlassSegment(-54, -17, 56.0, FLOOR_Y, 3.6);
  addGlassSegment(17, 54, 56.0, FLOOR_Y, 3.6);

  const secBanner = new THREE.Mesh(
    new THREE.BoxGeometry(15.5, 1.65, 0.2),
    new THREE.MeshBasicMaterial({ map: createSignTexture('4) CONTROL DE SEGURIDAD • EL ARCO', 'BANDEJA (MOCHILA, CELULAR, CORREA, CASACA) → RAYOS X → ARCO → RECOGE TUS COSAS', '#0b1d38', '#f59e0b') })
  );
  secBanner.position.set(0, FLOOR_Y + 4.6, 56.0);
  group.add(secBanner);

  // Instruction Boards showing: Mochila, Celular, Correa, Casaca!
  const trayGuideTex = createProhibitedItemsTexture();
  [-9.5, 9.5].forEach((px) => {
    const stand = new THREE.Mesh(new THREE.BoxGeometry(0.16, 2.4, 0.16), steelMat);
    stand.position.set(px, FLOOR_Y + 1.2, 53.5);
    const board = new THREE.Mesh(new THREE.BoxGeometry(3.8, 2.3, 0.14), new THREE.MeshBasicMaterial({ map: trayGuideTex }));
    board.position.set(px, FLOOR_Y + 1.85, 53.5);
    group.add(stand, board);
  });

  const xrayScreenTex = createXrayScreenTexture();
  const buildSecurityLane = (lx, idx) => {
    // 4a. Metal Detector Arch ("El Arco")
    const archMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.4, metalness: 0.5 });
    const postL = new THREE.Mesh(new THREE.BoxGeometry(0.28, 2.4, 0.8), archMat);
    postL.position.set(lx - 1.05, FLOOR_Y + 1.2, 46.8);
    const postR = postL.clone();
    postR.position.x = lx + 1.05;
    const archTop = new THREE.Mesh(new THREE.BoxGeometry(2.38, 0.34, 0.84), archMat);
    archTop.position.set(lx, FLOOR_Y + 2.52, 46.8);
    const led = new THREE.Mesh(new THREE.BoxGeometry(1.65, 0.12, 0.88), new THREE.MeshBasicMaterial({ color: 0x10b981 }));
    led.position.set(lx, FLOOR_Y + 2.52, 46.8);
    group.add(postL, postR, archTop, led);

    // 4b. X-Ray Scanner Tunnel + Preparation Table (Before) + Pickup Table ("Recoge tus cosas" After)
    const xBeltX = lx + 2.65;
    const xrayBody = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.65, 2.7), darkDeskMat);
    xrayBody.position.set(xBeltX, FLOOR_Y + 0.825, 46.8);
    const xrayBelt = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.82, 8.8), steelMat);
    xrayBelt.position.set(xBeltX, FLOOR_Y + 0.41, 46.8);
    const monScreen = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.56, 0.08), new THREE.MeshBasicMaterial({ map: xrayScreenTex }));
    monScreen.position.set(xBeltX + 0.95, FLOOR_Y + 1.52, 46.0);
    monScreen.rotation.y = -0.35;
    group.add(xrayBody, xrayBelt, monScreen);

    // Animated Grey Tray with 3D Backpack, Phone, Belt & Jacket rolling through X-Ray!
    const trayGroup = new THREE.Group();
    const tray = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.12, 0.62), trayMat);
    // Mochila (backpack)
    const backpack = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.24, 0.36), bagColors[idx % bagColors.length]);
    backpack.position.set(-0.2, 0.18, 0);
    // Casaca (folded jacket)
    const jacket = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.12, 0.34), new THREE.MeshStandardMaterial({ color: 0x1e3a8a }));
    jacket.position.set(0.18, 0.12, -0.06);
    // Celular (smartphone)
    const phone = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.025, 0.14), darkDeskMat);
    phone.position.set(0.16, 0.2, 0.16);
    // Correa (coiled belt)
    const beltLoop = new THREE.Mesh(new THREE.TorusGeometry(0.07, 0.02, 6, 10), new THREE.MeshStandardMaterial({ color: 0x78350f }));
    beltLoop.rotation.x = Math.PI / 2;
    beltLoop.position.set(0.3, 0.12, 0.15);
    trayGroup.add(tray, backpack, jacket, phone, beltLoop);
    trayGroup.position.set(xBeltX, FLOOR_Y + 0.88, 50.8);
    group.add(trayGroup);
    animatedTrays.push({ mesh: trayGroup, zStart: 51.0, zEnd: 42.6, speed: 0.28, phase: idx * 0.27 });

    buildPerson(lx - 1.5, 44.8, 'security', Math.PI * 0.35, 50 + idx, false);
    addSpaceLabel(`EL ARCO • LÍNEA ${idx + 1}`, 'BANDEJA → RAYOS X → ARCO', lx + 1.1, FLOOR_Y + 3.45, 46.8, '#f59e0b', 4.3);
  };

  buildSecurityLane(-13, 0);
  buildSecurityLane(0.0, 1);  // Center walkable arch!
  buildSecurityLane(11.5, 2);

  // "Recoge tus cosas" Pickup Bench right after the Security Arches (z = 41.2)
  addSpaceLabel('RECOGE TUS COSAS AQUÍ', 'MOCHILA • CELULAR • CORREA • CASACA', 0, FLOOR_Y + 2.6, 41.5, '#10b981', 5.8);

  // =========================================================================
  // PASO 5 (SALA NACIONAL • PUERTA 22) & PASO 6 (SALA INTERNACIONAL • PUERTA 16)
  //   Clean glass divider at x = -11 separating National Wing (West) vs International Wing (East)!
  // =========================================================================
  const wingDivider = new THREE.Mesh(new THREE.BoxGeometry(0.16, 3.6, 26), glassMat);
  wingDivider.position.set(-11, FLOOR_Y + 1.8, 25);
  group.add(wingDivider);

  // --- 5) SALA DE EMBARQUE NACIONAL • PUERTA 22 (West Wing x = -52..-12, z = 12..38) ---
  const natBanner = new THREE.Mesh(
    new THREE.BoxGeometry(15, 1.65, 0.22),
    new THREE.MeshBasicMaterial({ map: createSignTexture('5) SALA DE EMBARQUE NACIONAL', 'PUERTA 22  •  VUELO NAC-220  •  ABORDAJE AL AVIÓN', '#451a03', '#f59e0b') })
  );
  natBanner.position.set(-34, FLOOR_Y + 4.8, 35.5);
  group.add(natBanner);

  const gate22Sign = new THREE.Mesh(
    new THREE.BoxGeometry(8.2, 1.45, 0.2),
    new THREE.MeshBasicMaterial({ map: createSignTexture('PUERTA 22 • NACIONAL', 'ABORDAJE VUELO NAC-220 → SUBIR AL AVIÓN', '#451a03', '#f59e0b') })
  );
  gate22Sign.position.set(-38, FLOOR_Y + 4.2, 12.6);
  const podium22 = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.15, 1.0), darkDeskMat);
  podium22.position.set(-34.6, FLOOR_Y + 0.575, 14.6);
  const podium22Trim = new THREE.Mesh(new THREE.BoxGeometry(2.64, 0.24, 1.04), amberMat);
  podium22Trim.position.set(-34.6, FLOOR_Y + 0.98, 14.6);
  group.add(gate22Sign, podium22, podium22Trim);
  buildPerson(-34.6, 13.7, 'agent', 0, 70, false);
  buildPerson(-36.5, 16.5, 'tourist', Math.PI, 71, true);
  buildPerson(-36.5, 18.5, 'tourist', Math.PI, 72, true);

  // --- 6) SALA DE EMBARQUE INTERNACIONAL • PUERTA 16 (Center/East Wing x = -10..+52, z = 12..38) ---
  const intBanner = new THREE.Mesh(
    new THREE.BoxGeometry(16, 1.65, 0.22),
    new THREE.MeshBasicMaterial({ map: createSignTexture('6) SALA DE EMBARQUE INTERNACIONAL', 'PUERTA 16  •  VUELO INT-160  •  ABORDAJE AL AVIÓN', '#082f49', '#38bdf8') })
  );
  intBanner.position.set(14, FLOOR_Y + 4.8, 35.5);
  group.add(intBanner);

  const gate16Sign = new THREE.Mesh(
    new THREE.BoxGeometry(8.2, 1.45, 0.2),
    new THREE.MeshBasicMaterial({ map: createSignTexture('PUERTA 16 • INTERNACIONAL', 'ABORDAJE VUELO INT-160 → SUBIR AL AVIÓN', '#082f49', '#38bdf8') })
  );
  gate16Sign.position.set(0, FLOOR_Y + 4.2, 12.6);
  const podium16 = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.15, 1.0), darkDeskMat);
  podium16.position.set(3.4, FLOOR_Y + 0.575, 14.6);
  const podium16Trim = new THREE.Mesh(new THREE.BoxGeometry(2.64, 0.24, 1.04), blueMat);
  podium16Trim.position.set(3.4, FLOOR_Y + 0.98, 14.6);
  group.add(gate16Sign, podium16, podium16Trim);
  buildPerson(3.4, 13.7, 'agent', 0, 80, false);
  buildQueueLine([[1.8, 22.0], [1.8, 14.2]], 0x38bdf8);
  buildQueueLine([[4.8, 22.0], [4.8, 15.8]], 0x38bdf8);
  buildPerson(3.3, 16.5, 'tourist', Math.PI, 81, true);
  buildPerson(3.3, 18.4, 'tourist', Math.PI, 82, true);

  // Secondary International Gate 18 at x = +38
  const gate18Sign = new THREE.Mesh(
    new THREE.BoxGeometry(7.2, 1.35, 0.2),
    new THREE.MeshBasicMaterial({ map: createSignTexture('PUERTA 18 • INTERNACIONAL', 'VUELO IB-410 • EN PREPARACIÓN', '#082f49', '#38bdf8') })
  );
  gate18Sign.position.set(38, FLOOR_Y + 4.2, 12.6);
  group.add(gate18Sign);

  // Waiting Lounge Seat Rows in BOTH National (West) and International (East) Wings!
  const seatMat = new THREE.MeshStandardMaterial({ color: 0x1e3a5f, roughness: 0.55 });
  const frameMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.7, roughness: 0.3 });
  const buildSeatRow = (cx, cz, count = 6) => {
    const row = new THREE.Group();
    const beam = new THREE.Mesh(new THREE.BoxGeometry(count * 0.95, 0.12, 0.25), frameMat);
    beam.position.set(0, 0.42, 0);
    row.add(beam);
    for (let i = 0; i < count; i++) {
      const sx = (i - (count - 1) / 2) * 0.92;
      const cushion = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.12, 0.62), seatMat);
      cushion.position.set(sx, 0.52, 0);
      const back = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.65, 0.12), seatMat);
      back.position.set(sx, 0.88, 0.28);
      row.add(cushion, back);
    }
    row.position.set(cx, FLOOR_Y, cz);
    group.add(row);
  };
  [-24, 16, 28].forEach((sx) => {
    buildSeatRow(sx, 17.5, 6);
    buildSeatRow(sx, 22.5, 6);
    buildSeatRow(sx, 27.5, 6);
  });

  // =========================================================================
  // DISTINCT MODERN FLAT CANTILEVERED SKYLIGHT ROOF (Removable with Corte Techo!)
  // =========================================================================
  const roofGroup = new THREE.Group();
  roofGroup.name = 'TerminalRoof';
  const roofMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.32, metalness: 0.38 });
  const skylightMat = new THREE.MeshPhysicalMaterial({ color: 0xbae6fd, transparent: true, opacity: 0.42, roughness: 0.1 });

  // Sleek modern horizontal cantilevered flat roof deck with 4 wide glass skylight bands (totally distinct from main's curved wood roof!)
  const roofZStarts = [8, 28, 48, 68, 88];
  roofZStarts.forEach((zs, i) => {
    const slab = new THREE.Mesh(new THREE.BoxGeometry(114, 0.45, 16), roofMat);
    slab.position.set(0, FLOOR_Y + WALL_H + 0.3, zs + 8);
    slab.castShadow = true;
    roofGroup.add(slab);
    if (i < roofZStarts.length - 1) {
      const sky = new THREE.Mesh(new THREE.BoxGeometry(110, 0.18, 4.2), skylightMat);
      sky.position.set(0, FLOOR_Y + WALL_H + 0.35, zs + 18);
      roofGroup.add(sky);
    }
  });
  // Teal architectural roof fascia trim around the perimeter
  const fasciaS = new THREE.Mesh(new THREE.BoxGeometry(114.5, 0.72, 0.45), tealMat);
  fasciaS.position.set(0, FLOOR_Y + WALL_H + 0.35, Z_MAX + 4.2);
  const fasciaN = fasciaS.clone();
  fasciaN.position.z = Z_MIN - 4.2;
  roofGroup.add(fasciaS, fasciaN);
  group.add(roofGroup);

  // Interior Lighting
  const interiorLights = [];
  [[-26, 86], [26, 86], [0, 64], [0, 47], [-32, 24], [18, 24]].forEach(([lx, lz]) => {
    const pt = new THREE.PointLight(0xf0f9ff, 18, 52, 1.45);
    pt.position.set(lx, FLOOR_Y + 5.8, lz);
    group.add(pt);
    interiorLights.push(pt);
  });

  scene.add(group);

  let cutawayTarget = 0;
  let cutawayCurrent = 0;
  let elapsedAnim = 0;

  return {
    group,
    roofGroup,
    setCutaway(enabled) {
      cutawayTarget = enabled ? 1 : 0;
    },
    setNightIntensity(nightFactor) {
      interiorLights.forEach((l) => {
        l.intensity = 16 + nightFactor * 28;
      });
    },
    update(dt) {
      elapsedAnim += dt;
      cutawayCurrent += (cutawayTarget - cutawayCurrent) * Math.min(1, dt * 6);
      roofGroup.position.y = cutawayCurrent * 22;
      roofGroup.visible = cutawayCurrent < 0.96;

      animatedBags.forEach((b) => {
        const u = (elapsedAnim * b.speed + b.phase) % 1;
        b.mesh.position.z = b.zStart + (b.zEnd - b.zStart) * u;
      });
      animatedTrays.forEach((t) => {
        const u = (elapsedAnim * t.speed + t.phase) % 1;
        t.mesh.position.z = t.zStart + (t.zEnd - t.zStart) * u;
      });
      animatedPeople.forEach((p) => {
        p.mesh.position.y = p.baseY + Math.sin(elapsedAnim * 2.2 + p.phase) * 0.015;
      });
    },
  };
}
