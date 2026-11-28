import * as THREE from 'three';
import {
  createTerrazzoTexture,
  createFIDSTexture,
  createSignTexture,
  createProhibitedItemsTexture,
  createXrayScreenTexture,
  createSpaceTagTexture,
} from '../utils/textures.js';

// DISTINCT ARCHITECTURAL SHAPE: "Hourglass / T-Rotunda + Butterfly Gull-Wing Concourse"
// - South Circular Domed Atrium Rotunda (Check-in & Entry Hall, z = 72..102)
// - Narrow Glazed Central Spine (Migraciones & Seguridad, x ∈ [-20, +20], z = 38..72) with open side courtyards
// - Wide Sweeping Gull-Wing Airside Concourse (Sala Nacional Puerta 22 & Sala Internacional Puerta 16, x ∈ [-58, +58], z = 12..38)
// - Pure static architecture (ZERO people, ZERO moving vehicles)
export function buildTerminal(scene) {
  const group = new THREE.Group();
  group.name = 'AirportTerminal_Rotunda_09_27';

  const FLOOR_Y = 3.2;
  const WALL_H = 7.0;
  const Z_MIN = 12;
  const Z_MAX = 102;

  // Distinct Warm Modern Architectural Palette (Travertine White + Copper/Terracotta + Deep Sapphire)
  const floorMat = new THREE.MeshStandardMaterial({ map: createTerrazzoTexture(), roughness: 0.3, metalness: 0.08 });
  const warmStoneMat = new THREE.MeshStandardMaterial({ color: 0xe7dfd5, roughness: 0.65, metalness: 0.08 });
  const plinthMat = new THREE.MeshStandardMaterial({ color: 0x292524, roughness: 0.78, metalness: 0.2 });
  const copperMat = new THREE.MeshStandardMaterial({ color: 0xc2652a, roughness: 0.34, metalness: 0.65 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.32, metalness: 0.72 });
  const amberMat = new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.35, metalness: 0.25 });
  const blueMat = new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.35, metalness: 0.25 });
  const darkDeskMat = new THREE.MeshStandardMaterial({ color: 0x1c1917, roughness: 0.45 });
  const beltMat = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.85 });
  const trayMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.5 });
  const metalChromeMat = new THREE.MeshStandardMaterial({ color: 0xd6d3d1, roughness: 0.25, metalness: 0.8 });
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0xdbeafe,
    transparent: true,
    opacity: 0.3,
    roughness: 0.08,
    metalness: 0.14,
    depthWrite: false,
  });

  const bagGeo = new THREE.BoxGeometry(0.28, 0.56, 0.42);
  const bagColors = [0x0ea5e9, 0xdc2626, 0xf59e0b, 0x334155, 0x10b981, 0x6366f1].map(
    (c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.42 })
  );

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

  // =========================================================================
  // 1. SCULPTURAL 3-PART HOURGLASS / T-ROTUNDA FLOORPLATE & PLINTH
  // =========================================================================
  const addFootprintBlock = (w, d, cx, cz) => {
    const base = new THREE.Mesh(new THREE.BoxGeometry(w, 3.05, d), plinthMat);
    base.position.set(cx, 1.525, cz);
    base.receiveShadow = true;
    const slab = new THREE.Mesh(new THREE.BoxGeometry(w, 0.2, d), floorMat);
    slab.position.set(cx, FLOOR_Y - 0.1, cz);
    slab.receiveShadow = true;
    group.add(base, slab);
  };

  // (A) South Check-in & Entry Rotunda Wing: x ∈ [-46, +46] (92m), z ∈ [72, 102] (30m) + Curved Semicircular Entry Apron
  addFootprintBlock(92, 30, 0, 87);
  const entryCylBase = new THREE.Mesh(new THREE.CylinderGeometry(24, 24.5, 3.05, 32, 1, false, -Math.PI / 2, Math.PI), plinthMat);
  entryCylBase.position.set(0, 1.525, 96);
  const entryCylFloor = new THREE.Mesh(new THREE.CylinderGeometry(24, 24, 0.2, 32, 1, false, -Math.PI / 2, Math.PI), floorMat);
  entryCylFloor.position.set(0, FLOOR_Y - 0.1, 96);
  group.add(entryCylBase, entryCylFloor);

  // (B) Narrow Central Glass Bridge Spine (Migraciones & Seguridad): x ∈ [-20, +20] (40m!), z ∈ [38, 72] (34m)
  addFootprintBlock(40, 34, 0, 55);

  // (C) Wide Sweeping Airside Concourse Pier (Puerta 22 & Puerta 16): x ∈ [-56, +56] (112m), z ∈ [12, 38] (26m)
  addFootprintBlock(112, 26, 0, 25);

  // Rounded Architectural Wingtip Endcaps at West (x = -56) and East (x = +56) of Airside Concourse!
  [-56, 56].forEach((ex) => {
    const capBase = new THREE.Mesh(new THREE.CylinderGeometry(13, 13.4, 3.05, 24), plinthMat);
    capBase.position.set(ex, 1.525, 25);
    const capFloor = new THREE.Mesh(new THREE.CylinderGeometry(13, 13, 0.2, 24), floorMat);
    capFloor.position.set(ex, FLOOR_Y - 0.1, 25);
    const capGlass = new THREE.Mesh(new THREE.CylinderGeometry(12.8, 12.8, WALL_H, 24, 1, true), glassMat);
    capGlass.position.set(ex, FLOOR_Y + WALL_H / 2, 25);
    const capRing = new THREE.Mesh(new THREE.TorusGeometry(12.9, 0.24, 8, 28), copperMat);
    capRing.rotation.x = Math.PI / 2;
    capRing.position.set(ex, FLOOR_Y + WALL_H, 25);
    group.add(capBase, capFloor, capGlass, capRing);
  });

  // Colored Airside Floor Zones (Amber = Sala Nacional Puerta 22 | Blue = Sala Internacional Puerta 16)
  const natFloorTint = new THREE.Mesh(
    new THREE.PlaneGeometry(45, 24),
    new THREE.MeshStandardMaterial({ color: 0xfef3c7, roughness: 0.65, transparent: true, opacity: 0.48 })
  );
  natFloorTint.rotation.x = -Math.PI / 2;
  natFloorTint.position.set(-34, FLOOR_Y + 0.015, 25);

  const intFloorTint = new THREE.Mesh(
    new THREE.PlaneGeometry(62, 24),
    new THREE.MeshStandardMaterial({ color: 0xdbeafe, roughness: 0.65, transparent: true, opacity: 0.48 })
  );
  intFloorTint.rotation.x = -Math.PI / 2;
  intFloorTint.position.set(22, FLOOR_Y + 0.015, 25);
  group.add(natFloorTint, intFloorTint);

  // =========================================================================
  // 2. CURTAIN WALLS FOLLOWING THE DISTINCT HOURGLASS / T-ROTUNDA SHAPE
  // =========================================================================
  const addGlassSegmentX = (x1, x2, z, yBot = FLOOR_Y, h = WALL_H) => {
    const w = Math.abs(x2 - x1);
    if (w < 0.1) return;
    const cx = (x1 + x2) / 2;
    const panel = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.16), glassMat);
    panel.position.set(cx, yBot + h / 2, z);
    const topBeam = new THREE.Mesh(new THREE.BoxGeometry(w, 0.26, 0.3), copperMat);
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

  const addGlassSegmentZ = (x, z1, z2, yBot = FLOOR_Y, h = WALL_H) => {
    const d = Math.abs(z2 - z1);
    if (d < 0.1) return;
    const cz = (z1 + z2) / 2;
    const panel = new THREE.Mesh(new THREE.BoxGeometry(0.16, h, d), glassMat);
    panel.position.set(x, yBot + h / 2, cz);
    const topBeam = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.26, d), copperMat);
    topBeam.position.set(x, yBot + h, cz);
    const botBeam = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.22, d), steelMat);
    botBeam.position.set(x, yBot + 0.11, cz);
    group.add(panel, topBeam, botBeam);
    const cols = Math.max(1, Math.round(d / 6));
    for (let i = 0; i <= cols; i++) {
      const mullion = new THREE.Mesh(new THREE.BoxGeometry(0.26, h, 0.16), steelMat);
      mullion.position.set(x, yBot + h / 2, z1 + (d * i) / cols);
      group.add(mullion);
    }
  };

  // South Main Entrance Wall (z = 102, x ∈ [-46, +46]) + Arched Entry Portal
  addGlassSegmentX(-46, -6.5, Z_MAX);
  addGlassSegmentX(6.5, 46, Z_MAX);
  addGlassSegmentX(-6.5, 6.5, Z_MAX, FLOOR_Y + 3.8, WALL_H - 3.8);
  const doorHeader = new THREE.Mesh(new THREE.BoxGeometry(13.4, 0.4, 0.5), copperMat);
  doorHeader.position.set(0, FLOOR_Y + 3.8, Z_MAX);

  // Curved Arch Canopy projecting over Landside Entrance
  const archCanopy = new THREE.Mesh(new THREE.CylinderGeometry(16, 16, 0.45, 28, 1, false, -Math.PI / 2, Math.PI), warmStoneMat);
  archCanopy.position.set(0, FLOOR_Y + 5.2, Z_MAX);
  const archRim = new THREE.Mesh(new THREE.TorusGeometry(16, 0.26, 8, 28, Math.PI), copperMat);
  archRim.rotation.x = Math.PI / 2;
  archRim.position.set(0, FLOOR_Y + 5.2, Z_MAX);
  const entranceSign = new THREE.Mesh(
    new THREE.BoxGeometry(18.5, 2.3, 0.24),
    new THREE.MeshBasicMaterial({ map: createSignTexture('AEROPUERTO ROTONDA 09/27', '1) ENTRADA PRINCIPAL • LADO TIERRA', '#1c1917', '#f59e0b') })
  );
  entranceSign.position.set(0, FLOOR_Y + 6.6, Z_MAX + 8.5);
  group.add(doorHeader, archCanopy, archRim, entranceSign);

  // Check-in Rotunda East & West Walls + Step-in shoulders at z = 72
  addGlassSegmentZ(-46, 72, 102);
  addGlassSegmentZ(46, 72, 102);
  addGlassSegmentX(-46, -20, 72);
  addGlassSegmentX(20, 46, 72);

  // Narrow Glass Bridge Spine Side Walls (x = -20 and x = +20, z = 38..72) overlooking Open Side Courtyards!
  addGlassSegmentZ(-20, 38, 72);
  addGlassSegmentZ(20, 38, 72);

  // Concourse Step-out South Walls (z = 38, x = -56..-20 and +20..+56)
  addGlassSegmentX(-56, -20, 38);
  addGlassSegmentX(20, 56, 38);

  // North Airside Panoramic Facade (z = 12, x ∈ [-56, +56]) with Portals for Puerta 22 (x=-38), Puerta 16 (x=0), Puerta 18 (x=+38)
  addGlassSegmentX(-56, -39.6, Z_MIN);
  addGlassSegmentX(-36.4, -1.6, Z_MIN);
  addGlassSegmentX(1.6, 36.4, Z_MIN);
  addGlassSegmentX(39.6, 56, Z_MIN);
  [-38, 0, 38].forEach((gx) => {
    addGlassSegmentX(gx - 1.6, gx + 1.6, Z_MIN, FLOOR_Y + 3.0, WALL_H - 3.0);
    const frameTop = new THREE.Mesh(new THREE.BoxGeometry(3.5, 0.3, 0.42), gx < 0 ? amberMat : blueMat);
    frameTop.position.set(gx, FLOOR_Y + 3.0, Z_MIN);
    group.add(frameTop);
  });

  // Sculptural Y-Branching Interior Architectural Columns
  const colGeo = new THREE.CylinderGeometry(0.36, 0.46, WALL_H, 12);
  [[-38, 86], [-18, 86], [18, 86], [38, 86], [-18, 56], [18, 56], [-44, 24], [-18, 24], [18, 24], [44, 24]].forEach(([cx, cz]) => {
    const col = new THREE.Mesh(colGeo, warmStoneMat);
    col.position.set(cx, FLOOR_Y + WALL_H / 2, cz);
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 0.38, 0.8, 12), copperMat);
    cap.position.set(cx, FLOOR_Y + WALL_H - 0.4, cz);
    group.add(col, cap);
  });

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
  addSpaceLabel('1) ENTRA AL AEROPUERTO', 'LADO TIERRA • ROTONDA DE INGRESO Y PANTALLAS', 0, FLOOR_Y + 3.4, 99.5, '#10b981', 6.8);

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
      const bp = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.04, 0.16), warmStoneMat);
      bp.position.set(dx + 0.4, FLOOR_Y + 1.18, 78.8);
      const belt = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.36, 3.6), beltMat);
      belt.position.set(dx + 1.85, FLOOR_Y + 0.18, 77.8);
      group.add(desk, trim, mon, bp, belt);

      // Static suitcase placed on conveyor belt
      if (i % 2 === 0) {
        const staticBag = new THREE.Mesh(bagGeo, bagColors[(i + Math.abs(startX)) % bagColors.length]);
        staticBag.position.set(dx + 1.85, FLOOR_Y + 0.64, 78.0);
        group.add(staticBag);
      }
    }
    const bankW = count * 4.0;
    const centerX = startX + (count - 1) * 2.0 + 0.4;
    const backdrop = new THREE.Mesh(new THREE.BoxGeometry(bankW, 3.5, 0.35), warmStoneMat);
    backdrop.position.set(centerX, FLOOR_Y + 1.75, 75.8);
    const sign = new THREE.Mesh(
      new THREE.BoxGeometry(bankW * 0.84, 1.3, 0.16),
      new THREE.MeshBasicMaterial({ map: createSignTexture(label, sub, '#1c1917', `#${colorHex.toString(16).padStart(6, '0')}`) })
    );
    sign.position.set(centerX, FLOOR_Y + 2.8, 76.05);
    group.add(backdrop, sign);
  };

  buildCheckInBank(-38, 6, '2) CHECK-IN • VUELOS NACIONALES', 'DEJAS TU MALETA • RECIBES BOARDING PASS', 0xd97706);
  buildCheckInBank(14, 6, '2) CHECK-IN • VUELOS INTERNACIONALES', 'DEJAS TU MALETA • RECIBES BOARDING PASS', 0x0284c7);

  buildQueueLine([[-36, 86.5], [-18, 86.5]], 0xd97706);
  buildQueueLine([[-36, 83.5], [-22, 83.5]], 0xd97706);
  buildQueueLine([[18, 86.5], [36, 86.5]], 0x0284c7);
  buildQueueLine([[22, 83.5], [36, 83.5]], 0x0284c7);
  addSpaceLabel('2) CHECK-IN • FACTURACIÓN', 'DEJAS TU MALETA Y TE DAN BOARDING PASS', 0, FLOOR_Y + 4.4, 83.0, '#10b981', 7.2);

  // =========================================================================
  // PASO 3: MIGRACIONES DE SALIDA (Narrow Glass Spine z = 58..72, x ∈ [-20, +20])
  // =========================================================================
  const migraBanner = new THREE.Mesh(
    new THREE.BoxGeometry(15.5, 1.65, 0.2),
    new THREE.MeshBasicMaterial({ map: createSignTexture('3) MIGRACIONES DE SALIDA', 'CONTROL DE PASAPORTES Y DOCUMENTOS DE VIAJE', '#0a224a', '#38bdf8') })
  );
  migraBanner.position.set(0, FLOOR_Y + 4.6, 72.0);
  group.add(migraBanner);

  buildQueueLine([[-16, 68.5], [-3.2, 68.5]], 0x2563eb);
  buildQueueLine([[3.2, 68.5], [16, 68.5]], 0x2563eb);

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
  };
  buildMigraBooth(-15, 'MIGRACIONES 1');
  buildMigraBooth(-10, 'MIGRACIONES 2');
  buildMigraBooth(-5.5, 'MIGRACIONES 3');
  buildMigraBooth(5.5, 'MIGRACIONES 4');
  buildMigraBooth(10, 'MIGRACIONES 5');
  buildMigraBooth(15, 'TRIPULACIÓN');
  addSpaceLabel('PASO CENTRAL • MIGRACIONES', 'PRESENTA TU PASAPORTE Y BOARDING PASS', 0, FLOOR_Y + 2.8, 62.5, '#38bdf8', 5.2);

  // =========================================================================
  // PASO 4: CONTROL DE SEGURIDAD — EL ARCO Y BANDEJAS (z = 39..56, x ∈ [-20, +20])
  // =========================================================================
  const secBanner = new THREE.Mesh(
    new THREE.BoxGeometry(15.5, 1.65, 0.2),
    new THREE.MeshBasicMaterial({ map: createSignTexture('4) CONTROL DE SEGURIDAD • EL ARCO', 'BANDEJA (MOCHILA, CELULAR, CORREA, CASACA) → RAYOS X → ARCO → RECOGE TUS COSAS', '#1c1917', '#f59e0b') })
  );
  secBanner.position.set(0, FLOOR_Y + 4.6, 56.0);
  group.add(secBanner);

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

    const xBeltX = lx + 2.65;
    const xrayBody = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.65, 2.7), darkDeskMat);
    xrayBody.position.set(xBeltX, FLOOR_Y + 0.825, 46.8);
    const xrayBelt = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.82, 8.8), steelMat);
    xrayBelt.position.set(xBeltX, FLOOR_Y + 0.41, 46.8);
    const monScreen = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.56, 0.08), new THREE.MeshBasicMaterial({ map: xrayScreenTex }));
    monScreen.position.set(xBeltX + 0.95, FLOOR_Y + 1.52, 46.0);
    monScreen.rotation.y = -0.35;
    group.add(xrayBody, xrayBelt, monScreen);

    // Static Grey Tray with 3D Backpack, Phone, Belt & Jacket on the X-Ray Belt!
    const trayGroup = new THREE.Group();
    const tray = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.12, 0.62), trayMat);
    const backpack = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.24, 0.36), bagColors[idx % bagColors.length]);
    backpack.position.set(-0.2, 0.18, 0);
    const jacket = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.12, 0.34), new THREE.MeshStandardMaterial({ color: 0x1e3a8a }));
    jacket.position.set(0.18, 0.12, -0.06);
    const phone = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.025, 0.14), darkDeskMat);
    phone.position.set(0.16, 0.2, 0.16);
    const beltLoop = new THREE.Mesh(new THREE.TorusGeometry(0.07, 0.02, 6, 10), new THREE.MeshStandardMaterial({ color: 0x78350f }));
    beltLoop.rotation.x = Math.PI / 2;
    beltLoop.position.set(0.3, 0.12, 0.15);
    trayGroup.add(tray, backpack, jacket, phone, beltLoop);
    trayGroup.position.set(xBeltX, FLOOR_Y + 0.88, 49.4);
    group.add(trayGroup);

    addSpaceLabel(`EL ARCO • LÍNEA ${idx + 1}`, 'BANDEJA → RAYOS X → ARCO', lx + 1.1, FLOOR_Y + 3.45, 46.8, '#f59e0b', 4.3);
  };

  buildSecurityLane(-13, 0);
  buildSecurityLane(0.0, 1);
  buildSecurityLane(11.5, 2);

  addSpaceLabel('RECOGE TUS COSAS AQUÍ', 'MOCHILA • CELULAR • CORREA • CASACA', 0, FLOOR_Y + 2.6, 41.5, '#10b981', 5.8);

  // =========================================================================
  // PASO 5 (SALA NACIONAL • PUERTA 22) & PASO 6 (SALA INTERNACIONAL • PUERTA 16)
  // =========================================================================
  const wingDivider = new THREE.Mesh(new THREE.BoxGeometry(0.16, 3.6, 26), glassMat);
  wingDivider.position.set(-11, FLOOR_Y + 1.8, 25);
  group.add(wingDivider);

  const natBanner = new THREE.Mesh(
    new THREE.BoxGeometry(15, 1.65, 0.22),
    new THREE.MeshBasicMaterial({ map: createSignTexture('5) SALA DE EMBARQUE NACIONAL', 'PUERTA 22  •  VUELO NAC-220  •  ABORDAJE AL AVIÓN', '#451a03', '#f59e0b') })
  );
  natBanner.position.set(-34, FLOOR_Y + 4.8, 35.5);
  group.add(natBanner);

  const gate22Sign = new THREE.Mesh(
    new THREE.BoxGeometry(8.2, 1.45, 0.2),
    new THREE.MeshBasicMaterial({ map: createSignTexture('PUERTA 22 • NACIONAL', 'ABORDAJE AL AVIÓN ESTÁTICO OB-220-NAC', '#451a03', '#f59e0b') })
  );
  gate22Sign.position.set(-38, FLOOR_Y + 4.2, 12.6);
  const podium22 = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.15, 1.0), darkDeskMat);
  podium22.position.set(-34.6, FLOOR_Y + 0.575, 14.6);
  const podium22Trim = new THREE.Mesh(new THREE.BoxGeometry(2.64, 0.24, 1.04), amberMat);
  podium22Trim.position.set(-34.6, FLOOR_Y + 0.98, 14.6);
  group.add(gate22Sign, podium22, podium22Trim);

  const intBanner = new THREE.Mesh(
    new THREE.BoxGeometry(16, 1.65, 0.22),
    new THREE.MeshBasicMaterial({ map: createSignTexture('6) SALA DE EMBARQUE INTERNACIONAL', 'PUERTA 16  •  VUELO INT-160  •  ABORDAJE AL AVIÓN', '#082f49', '#38bdf8') })
  );
  intBanner.position.set(14, FLOOR_Y + 4.8, 35.5);
  group.add(intBanner);

  const gate16Sign = new THREE.Mesh(
    new THREE.BoxGeometry(8.2, 1.45, 0.2),
    new THREE.MeshBasicMaterial({ map: createSignTexture('PUERTA 16 • INTERNACIONAL', 'ABORDAJE AL AVIÓN ESTÁTICO OB-160-INT', '#082f49', '#38bdf8') })
  );
  gate16Sign.position.set(0, FLOOR_Y + 4.2, 12.6);
  const podium16 = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.15, 1.0), darkDeskMat);
  podium16.position.set(3.4, FLOOR_Y + 0.575, 14.6);
  const podium16Trim = new THREE.Mesh(new THREE.BoxGeometry(2.64, 0.24, 1.04), blueMat);
  podium16Trim.position.set(3.4, FLOOR_Y + 0.98, 14.6);
  group.add(gate16Sign, podium16, podium16Trim);
  buildQueueLine([[1.8, 22.0], [1.8, 14.2]], 0x38bdf8);
  buildQueueLine([[4.8, 22.0], [4.8, 15.8]], 0x38bdf8);

  const gate18Sign = new THREE.Mesh(
    new THREE.BoxGeometry(7.2, 1.35, 0.2),
    new THREE.MeshBasicMaterial({ map: createSignTexture('PUERTA 18 • INTERNACIONAL', 'SALA DE EMBARQUE ESTE', '#082f49', '#38bdf8') })
  );
  gate18Sign.position.set(38, FLOOR_Y + 4.2, 12.6);
  group.add(gate18Sign);

  const seatMat = new THREE.MeshStandardMaterial({ color: 0x7c2d12, roughness: 0.58 });
  const frameMat = new THREE.MeshStandardMaterial({ color: 0xa8a29e, metalness: 0.65, roughness: 0.35 });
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
  // 3. ICONIC SCULPTURAL ROOF: CENTRAL GLASS DOME + BARREL SPINE + GULL-WING PIER
  //    (All removable cleanly with Corte Techo!)
  // =========================================================================
  const roofGroup = new THREE.Group();
  roofGroup.name = 'TerminalRoof';
  const roofShellMat = new THREE.MeshStandardMaterial({ color: 0xf5f0ea, roughness: 0.32, metalness: 0.22 });
  const domeGlassMat = new THREE.MeshPhysicalMaterial({
    color: 0xbae6fd,
    transparent: true,
    opacity: 0.42,
    roughness: 0.08,
    metalness: 0.15,
  });

  // (A) South Check-in Roof Wing + Dramatic Ribbed Geodesic Glass Dome over Entry Rotunda!
  const southRoof = new THREE.Mesh(new THREE.BoxGeometry(96, 0.55, 32), roofShellMat);
  southRoof.position.set(0, FLOOR_Y + WALL_H + 0.3, 87);
  southRoof.castShadow = true;
  const southFascia = new THREE.Mesh(new THREE.BoxGeometry(96.6, 0.72, 32.6), copperMat);
  southFascia.position.set(0, FLOOR_Y + WALL_H + 0.15, 87);
  roofGroup.add(southRoof, southFascia);

  // Iconic Central Glass Atrium Dome (radius 18m, height 8.5m above roof!)
  const domeGeo = new THREE.SphereGeometry(18, 24, 14, 0, Math.PI * 2, 0, Math.PI * 0.48);
  domeGeo.scale(1.15, 0.46, 0.95);
  const domeGlass = new THREE.Mesh(domeGeo, domeGlassMat);
  domeGlass.position.set(0, FLOOR_Y + WALL_H + 0.4, 88);
  roofGroup.add(domeGlass);

  // Copper structural ribs crisscrossing the Dome + crowning oculus ring
  for (let r = 0; r < 8; r++) {
    const rib = new THREE.Mesh(new THREE.TorusGeometry(18.1, 0.24, 8, 32, Math.PI), copperMat);
    rib.scale.set(1.15, 0.46, 0.95);
    rib.rotation.y = (r / 8) * Math.PI;
    rib.position.set(0, FLOOR_Y + WALL_H + 0.4, 88);
    roofGroup.add(rib);
  }
  const oculus = new THREE.Mesh(new THREE.TorusGeometry(4.2, 0.35, 10, 24), copperMat);
  oculus.rotation.x = Math.PI / 2;
  oculus.position.set(0, FLOOR_Y + WALL_H + 8.3, 88);
  roofGroup.add(oculus);

  // (B) Arched Translucent Glass Barrel-Vault Roof over Narrow Central Spine (z = 38..72, x ∈ [-20, +20])
  const spineVaultGeo = new THREE.CylinderGeometry(20.8, 20.8, 36, 20, 1, true, -Math.PI * 0.38, Math.PI * 0.76);
  spineVaultGeo.rotateX(Math.PI / 2);
  spineVaultGeo.scale(1, 0.22, 1);
  const spineVault = new THREE.Mesh(spineVaultGeo, domeGlassMat);
  spineVault.position.set(0, FLOOR_Y + WALL_H - 1.2, 55);
  roofGroup.add(spineVault);

  for (let rz = 40; rz <= 70; rz += 6) {
    const archRib = new THREE.Mesh(new THREE.TorusGeometry(20.9, 0.24, 8, 24, Math.PI * 0.76), copperMat);
    archRib.rotation.z = Math.PI * 0.12;
    archRib.scale.set(1, 0.22, 1);
    archRib.position.set(0, FLOOR_Y + WALL_H - 1.2, rz);
    roofGroup.add(archRib);
  }

  // (C) Sculpted Sweeping Butterfly / Gull-Wing Roof Shells over Airside Concourse (z = 10..40, x ∈ [-68, +68])
  [-1, 1].forEach((side) => {
    const wingRoof = new THREE.Mesh(new THREE.BoxGeometry(64, 0.55, 31), roofShellMat);
    wingRoof.position.set(side * 33, FLOOR_Y + WALL_H + 2.2, 25);
    wingRoof.rotation.z = side * 0.085; // Swoops upward dramatically toward both wingtips!
    wingRoof.castShadow = true;

    const wingEdge = new THREE.Mesh(new THREE.BoxGeometry(64.6, 0.65, 0.55), copperMat);
    wingEdge.position.set(side * 33, FLOOR_Y + WALL_H + 2.2, 9.6);
    wingEdge.rotation.z = side * 0.085;

    const wingEdgeS = wingEdge.clone();
    wingEdgeS.position.z = 40.4;

    // Rounded wingtip roof disc
    const tipCap = new THREE.Mesh(new THREE.CylinderGeometry(14.6, 14.6, 0.55, 24), roofShellMat);
    tipCap.position.set(side * 56, FLOOR_Y + WALL_H + 4.1, 25);
    tipCap.rotation.z = side * 0.085;

    roofGroup.add(wingRoof, wingEdge, wingEdgeS, tipCap);
  });

  // Dramatic Central Copper Sky-Arch crowning Puerta 16
  const centerArch = new THREE.Mesh(new THREE.TorusGeometry(18, 0.45, 10, 32, Math.PI), copperMat);
  centerArch.scale.set(1, 0.42, 1);
  centerArch.position.set(0, FLOOR_Y + WALL_H + 0.5, 12.2);
  roofGroup.add(centerArch);

  group.add(roofGroup);

  // Interior Lighting
  const interiorLights = [];
  [[-26, 86], [26, 86], [0, 64], [0, 47], [-32, 24], [18, 24]].forEach(([lx, lz]) => {
    const pt = new THREE.PointLight(0xfff7ed, 18, 52, 1.45);
    pt.position.set(lx, FLOOR_Y + 5.8, lz);
    group.add(pt);
    interiorLights.push(pt);
  });

  scene.add(group);

  let cutawayTarget = 0;
  let cutawayCurrent = 0;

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
      cutawayCurrent += (cutawayTarget - cutawayCurrent) * Math.min(1, dt * 6);
      roofGroup.position.y = cutawayCurrent * 24;
      roofGroup.visible = cutawayCurrent < 0.96;
    },
  };
}
