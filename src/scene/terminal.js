import * as THREE from 'three';
import {
  createTerrazzoTexture,
  createFIDSTexture,
  createSignTexture,
  createProhibitedItemsTexture,
  createXrayScreenTexture,
  createPeruMuralTexture,
  createExchangeBoardTexture,
  createSpaceTagTexture,
  createCustomsChannelTexture,
} from '../utils/textures.js';

export function buildTerminal(scene) {
  const group = new THREE.Group();
  group.name = 'AirportTerminal_JorgeChavez';

  // Expanded Terminal Footprint: x ∈ [-54, +54] (108m wide), z ∈ [12, 120] (108m deep!)
  const FLOOR_Y = 3.2;
  const WALL_H = 7.2; // Curtain walls up to y = 10.4
  const Z_MIN = 12;
  const Z_MAX = 120;
  const DEPTH = Z_MAX - Z_MIN; // 108m
  const Z_MID = (Z_MIN + Z_MAX) / 2; // 66

  // Shared Materials
  const terrazzoTex = createTerrazzoTexture();
  const floorMat = new THREE.MeshStandardMaterial({
    map: terrazzoTex,
    roughness: 0.34,
    metalness: 0.08,
  });
  const lowerSubMat = new THREE.MeshStandardMaterial({
    color: 0x292524,
    roughness: 0.78,
    metalness: 0.2,
  });
  const wallMat = new THREE.MeshStandardMaterial({
    color: 0xe7dfd5, // Warm travertine architectural cream-stone
    roughness: 0.62,
    metalness: 0.08,
  });
  const copperMat = new THREE.MeshStandardMaterial({
    color: 0xc2652a, // Sculptural architectural copper accent
    roughness: 0.34,
    metalness: 0.65,
  });
  const woodMat = new THREE.MeshStandardMaterial({
    color: 0x9c6637,
    roughness: 0.62,
    metalness: 0.08,
  });
  const steelMat = new THREE.MeshStandardMaterial({
    color: 0x475569,
    roughness: 0.35,
    metalness: 0.72,
  });
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0xbfe3ff,
    transparent: true,
    opacity: 0.3,
    roughness: 0.08,
    metalness: 0.12,
    depthWrite: false,
  });
  const darkDeskMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.45 });
  const accentBlueMat = new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.35, metalness: 0.25 });
  const peruRedMat = new THREE.MeshStandardMaterial({ color: 0xb91c1c, roughness: 0.38, metalness: 0.2 });
  const beltMat = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.85 });
  const trayMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.5 });
  const metalChromeMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.25, metalness: 0.8 });

  // Shared Person Geometries & Materials (for fast 60fps crowds!)
  const headGeo = new THREE.SphereGeometry(0.18, 10, 8);
  const torsoGeo = new THREE.CapsuleGeometry(0.19, 0.48, 5, 8);
  const legsGeo = new THREE.CylinderGeometry(0.16, 0.14, 0.74, 8);
  const bagGeo = new THREE.BoxGeometry(0.28, 0.56, 0.42);
  const backpackGeo = new THREE.BoxGeometry(0.3, 0.42, 0.18);
  const skinMat = new THREE.MeshStandardMaterial({ color: 0xe8bc8e, roughness: 0.7 });
  const pantsMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.8 });
  const highVisVestMat = new THREE.MeshStandardMaterial({
    color: 0xd9f99d,
    emissive: 0x84cc16,
    emissiveIntensity: 0.35,
    roughness: 0.4,
  });
  const officerUniformMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.65 });
  const migraShirtMat = new THREE.MeshStandardMaterial({ color: 0x1d4ed8, roughness: 0.6 });
  const agentShirtMat = new THREE.MeshStandardMaterial({ color: 0x991b1b, roughness: 0.55 });
  const touristShirts = [0x2563eb, 0xe11d48, 0x059669, 0xd97706, 0x7c3aed, 0x0284c7, 0xec4899, 0x14b8a6].map(
    (c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.7 })
  );
  const bagColors = [0x0ea5e9, 0xdc2626, 0xf59e0b, 0x334155, 0x10b981, 0x6366f1].map(
    (c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.42, metalness: 0.2 })
  );

  const animatedPeople = [];
  const animatedBags = [];
  const animatedTrays = [];
  const carouselBags = [];
  const bhsBags = [];

  // Helper: Double-sided crisp module/space label so during walkthrough you always know where you are!
  const addSpaceLabel = (title, sub, x, y, z, accent = '#38bdf8', w = 4.6, rotY = 0) => {
    const lbl = new THREE.Mesh(
      new THREE.PlaneGeometry(w, w * 0.22),
      new THREE.MeshBasicMaterial({
        map: createSpaceTagTexture(title, sub, accent),
        side: THREE.DoubleSide,
      })
    );
    lbl.position.set(x, y, z);
    lbl.rotation.y = rotY;
    group.add(lbl);
    return lbl;
  };

  // Reusable Human Figure Builder (Tourist / Security Officer / Migration Officer / Airline Agent)
  const buildPerson = (px, pz, role = 'tourist', rotY = Math.PI, seed = 0, withBag = true) => {
    const p = new THREE.Group();

    const head = new THREE.Mesh(headGeo, skinMat);
    head.position.y = 1.56;

    let tMat = touristShirts[seed % touristShirts.length];
    if (role === 'security') tMat = highVisVestMat;
    else if (role === 'migration') tMat = migraShirtMat;
    else if (role === 'agent') tMat = agentShirtMat;

    const torso = new THREE.Mesh(torsoGeo, tMat);
    torso.position.y = 1.05;

    const legs = new THREE.Mesh(legsGeo, pantsMat);
    legs.position.y = 0.37;
    p.add(head, torso, legs);

    if (role === 'security') {
      // Dark security cap + handheld metal detector wand!
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.2, 0.1, 8), officerUniformMat);
      cap.position.y = 1.72;
      const wandArm = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, 0.42), officerUniformMat);
      wandArm.position.set(0.24, 1.15, 0.22);
      const wand = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.04, 0.34), darkDeskMat);
      wand.position.set(0.24, 1.15, 0.52);
      const wandTip = new THREE.Mesh(
        new THREE.BoxGeometry(0.08, 0.05, 0.12),
        new THREE.MeshBasicMaterial({ color: 0xef4444 })
      );
      wandTip.position.set(0.24, 1.15, 0.68);
      p.add(cap, wandArm, wand, wandTip);
    } else if (role === 'tourist' && withBag) {
      if (seed % 2 === 0) {
        const bag = new THREE.Mesh(bagGeo, bagColors[seed % bagColors.length]);
        bag.position.set(0.38, 0.28, 0.06);
        p.add(bag);
      } else {
        const pack = new THREE.Mesh(backpackGeo, bagColors[(seed + 2) % bagColors.length]);
        pack.position.set(0, 1.08, -0.22);
        p.add(pack);
      }
    }

    p.position.set(px, FLOOR_Y, pz);
    p.rotation.y = rotY;
    group.add(p);
    animatedPeople.push({ mesh: p, baseY: FLOOR_Y, phase: seed * 1.17 });
    return p;
  };

  // Reusable Queue Tensabarrier (Stanchions + Retractable Belt)
  const postGeo = new THREE.CylinderGeometry(0.04, 0.04, 0.95, 8);
  const postBaseGeo = new THREE.CylinderGeometry(0.16, 0.18, 0.05, 10);
  const buildQueueLine = (points, strapHex = 0xdc2626) => {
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
        const len = Math.hypot(dx, dz);
        const strap = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.07, len), strapMat);
        strap.position.set((x + nx) / 2, FLOOR_Y + 0.84, (z + nz) / 2);
        strap.rotation.y = Math.atan2(dx, dz);
        group.add(strap);
      }
    }
  };

  // =========================================================================
  // 1. LOWER SUBSTRUCTURE & MAIN CONCOURSE FLOOR (z = 12..120)
  // =========================================================================
  const lowerBase = new THREE.Mesh(new THREE.BoxGeometry(108, 3.05, DEPTH), lowerSubMat);
  lowerBase.position.set(0, 1.525, Z_MID);
  lowerBase.receiveShadow = true;
  lowerBase.castShadow = true;
  group.add(lowerBase);

  // Lower apron baggage/service bays on airside
  for (let x = -44; x <= 44; x += 14) {
    const bay = new THREE.Mesh(
      new THREE.BoxGeometry(4.5, 2.4, 0.2),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.6 })
    );
    bay.position.set(x, 1.2, Z_MIN - 0.05);
    group.add(bay);
  }

  // Polished Terrazzo Concourse Floor (108m x 108m)
  const concourseFloor = new THREE.Mesh(new THREE.BoxGeometry(108, 0.2, DEPTH), floorMat);
  concourseFloor.position.set(0, FLOOR_Y - 0.1, Z_MID);
  concourseFloor.receiveShadow = true;
  group.add(concourseFloor);

  // Subtle floor directional runner carpet strip down main tourist spine (visual guidance)
  const spineStripMat = new THREE.MeshStandardMaterial({ color: 0xd9cbb8, roughness: 0.55 });
  const spineStrip = new THREE.Mesh(new THREE.PlaneGeometry(7.5, DEPTH - 2), spineStripMat);
  spineStrip.rotation.x = -Math.PI / 2;
  spineStrip.position.set(0, FLOOR_Y + 0.006, Z_MID);
  spineStrip.receiveShadow = true;
  group.add(spineStrip);

  // =========================================================================
  // 2. PERIMETER GLASS CURTAIN WALLS & STRUCTURAL COLUMNS
  // =========================================================================
  const addGlassSegment = (x1, x2, z, yBot = FLOOR_Y, h = WALL_H) => {
    const w = Math.abs(x2 - x1);
    if (w < 0.1) return;
    const cx = (x1 + x2) / 2;
    const panel = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.16), glassMat);
    panel.position.set(cx, yBot + h / 2, z);
    group.add(panel);

    const topBeam = new THREE.Mesh(new THREE.BoxGeometry(w, 0.26, 0.3), copperMat);
    topBeam.position.set(cx, yBot + h, z);
    const botBeam = new THREE.Mesh(new THREE.BoxGeometry(w, 0.22, 0.28), steelMat);
    botBeam.position.set(cx, yBot + 0.11, z);
    group.add(topBeam, botBeam);

    const cols = Math.max(1, Math.round(w / 6));
    for (let i = 0; i <= cols; i++) {
      const mx = x1 + (w * i) / cols;
      const mullion = new THREE.Mesh(new THREE.BoxGeometry(0.16, h, 0.26), steelMat);
      mullion.position.set(mx, yBot + h / 2, z);
      group.add(mullion);
    }
  };

  // South Main Entrance Facade (z = 120) with wide sliding door portal x ∈ [-6.5, +6.5]
  addGlassSegment(-54, -6.5, Z_MAX);
  addGlassSegment(6.5, 54, Z_MAX);
  addGlassSegment(-6.5, 6.5, Z_MAX, FLOOR_Y + 3.6, WALL_H - 3.6);

  const doorHeader = new THREE.Mesh(new THREE.BoxGeometry(13.4, 0.4, 0.48), copperMat);
  doorHeader.position.set(0, FLOOR_Y + 3.6, Z_MAX);
  group.add(doorHeader);

  // Curved Semicircular Rotunda Entry Canopy & Copper Arch Rim (distinct sculptural design!)
  const archCanopy = new THREE.Mesh(
    new THREE.CylinderGeometry(18, 18, 0.45, 28, 1, false, -Math.PI / 2, Math.PI),
    wallMat
  );
  archCanopy.position.set(0, FLOOR_Y + 5.1, Z_MAX);
  archCanopy.castShadow = true;
  const archRim = new THREE.Mesh(new THREE.TorusGeometry(18, 0.28, 8, 28, Math.PI), copperMat);
  archRim.rotation.x = Math.PI / 2;
  archRim.position.set(0, FLOOR_Y + 5.1, Z_MAX);
  group.add(archCanopy, archRim);

  const entranceSignTex = createSignTexture(
    'JORGE PALACIOS  •  LIMA (LIM)',
    'SALIDAS NACIONALES E INTERNACIONALES  •  CHECK-IN',
    '#1c1917',
    '#f59e0b'
  );
  const entranceSign = new THREE.Mesh(
    new THREE.BoxGeometry(20, 2.5, 0.24),
    new THREE.MeshBasicMaterial({ map: entranceSignTex })
  );
  entranceSign.position.set(0, FLOOR_Y + 6.5, Z_MAX + 9.2);
  group.add(entranceSign);

  // Sculptural Rounded Glass Wingtip Rotundas on East & West Airside Concourse (x = ±54, z = 28)
  [-54, 54].forEach((ex) => {
    const capBase = new THREE.Mesh(new THREE.CylinderGeometry(14, 14.4, 3.05, 24), lowerSubMat);
    capBase.position.set(ex, 1.525, 28);
    const capFloor = new THREE.Mesh(new THREE.CylinderGeometry(14, 14, 0.2, 24), floorMat);
    capFloor.position.set(ex, FLOOR_Y - 0.1, 28);
    const capGlass = new THREE.Mesh(new THREE.CylinderGeometry(13.8, 13.8, WALL_H, 24, 1, true), glassMat);
    capGlass.position.set(ex, FLOOR_Y + WALL_H / 2, 28);
    const capRing = new THREE.Mesh(new THREE.TorusGeometry(13.9, 0.26, 8, 28), copperMat);
    capRing.rotation.x = Math.PI / 2;
    capRing.position.set(ex, FLOOR_Y + WALL_H, 28);
    group.add(capBase, capFloor, capGlass, capRing);
  });

  // North Airside Panoramic Facade (z = 12) with 3 Gate Portals (A2, A1, A3)
  addGlassSegment(-54, -39.6, Z_MIN);
  addGlassSegment(-36.4, -1.6, Z_MIN);
  addGlassSegment(1.6, 36.4, Z_MIN);
  addGlassSegment(39.6, 54, Z_MIN);
  [-38, 0, 38].forEach((gx) => {
    addGlassSegment(gx - 1.6, gx + 1.6, Z_MIN, FLOOR_Y + 3.0, WALL_H - 3.0);
    const frameTop = new THREE.Mesh(new THREE.BoxGeometry(3.5, 0.28, 0.4), accentBlueMat);
    frameTop.position.set(gx, FLOOR_Y + 3.0, Z_MIN);
    group.add(frameTop);
  });

  // East & West Architectural Side Walls (x = ±54)
  [-54, 54].forEach((wx) => {
    const endWall = new THREE.Mesh(new THREE.BoxGeometry(0.45, WALL_H, DEPTH), wallMat);
    endWall.position.set(wx, FLOOR_Y + WALL_H / 2, Z_MID);
    endWall.castShadow = true;
    endWall.receiveShadow = true;
    group.add(endWall);
  });

  // Interior Architectural Columns (spaced cleanly away from walkways)
  const colGeo = new THREE.CylinderGeometry(0.44, 0.5, WALL_H, 12);
  const colMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.4, metalness: 0.2 });
  for (const cx of [-44, -22, 22, 44]) {
    for (const cz of [20, 40, 62, 84, 108]) {
      const col = new THREE.Mesh(colGeo, colMat);
      col.position.set(cx, FLOOR_Y + WALL_H / 2, cz);
      col.castShadow = true;
      group.add(col);
    }
  }

  // =========================================================================
  // 3. ZONE A: LOBBY DE INGRESO, AUTO CHECK-IN & MURAL PERÚ (z = 109..120)
  // =========================================================================
  // Overhead Peruvian Welcome Mural right inside Main Doors (z = 116)
  const muralTex = createPeruMuralTexture();
  const mural = new THREE.Mesh(
    new THREE.BoxGeometry(18, 3.2, 0.22),
    new THREE.MeshBasicMaterial({ map: muralTex })
  );
  mural.position.set(0, FLOOR_Y + 5.2, 115.5);
  group.add(mural);

  // Giant Central FIDS Board (Departures Lima LIM) at z = 108.5
  const fidsTex = createFIDSTexture();
  const fidsFrame = new THREE.Mesh(new THREE.BoxGeometry(12.2, 4.4, 0.35), darkDeskMat);
  fidsFrame.position.set(0, FLOOR_Y + 4.8, 108.5);
  const fidsScreenFront = new THREE.Mesh(
    new THREE.PlaneGeometry(11.6, 3.9),
    new THREE.MeshBasicMaterial({ map: fidsTex })
  );
  fidsScreenFront.position.set(0, FLOOR_Y + 4.8, 108.7);
  const fidsScreenBack = fidsScreenFront.clone();
  fidsScreenBack.rotation.y = Math.PI;
  fidsScreenBack.position.z = 108.3;
  group.add(fidsFrame, fidsScreenFront, fidsScreenBack);

  // Self Check-in Kiosks (Auto-Facturación) flanking the Lobby entrance
  const kioskScreenMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
  [-15, -12, -9, 9, 12, 15].forEach((kx, idx) => {
    const k = new THREE.Group();
    const stand = new THREE.Mesh(new THREE.BoxGeometry(0.65, 1.55, 0.55), darkDeskMat);
    stand.position.y = 0.775;
    const scr = new THREE.Mesh(new THREE.PlaneGeometry(0.48, 0.42), kioskScreenMat);
    scr.position.set(0, 1.25, 0.29);
    const trim = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.14, 0.58), idx < 3 ? peruRedMat : accentBlueMat);
    trim.position.y = 1.56;
    k.add(stand, scr, trim);
    k.position.set(kx, FLOOR_Y, 113.5);
    group.add(k);
  });
  addSpaceLabel('AUTO CHECK-IN (KIOSCOS)', 'IMPRIME TU BOARDING PASS', -12, FLOOR_Y + 2.65, 113.5, '#10b981', 4.6);
  addSpaceLabel('AUTO CHECK-IN (KIOSCOS)', 'IMPRIME TU BOARDING PASS', 12, FLOOR_Y + 2.65, 113.5, '#10b981', 4.6);
  addSpaceLabel('HALL PRINCIPAL • SALIDAS', 'LADO TIERRA — ZONA PÚBLICA', 0, FLOOR_Y + 3.65, 118.2, '#10b981', 6.2);

  // IPERÚ Tourist Information Desk on West Lobby
  const infoDesk = new THREE.Mesh(new THREE.CylinderGeometry(2.2, 2.2, 1.15, 16), peruRedMat);
  infoDesk.position.set(-28, FLOOR_Y + 0.575, 114);
  const infoSignTex = createSignTexture('IPERÚ • INFORMACIÓN', 'TURISMO & ASISTENCIA AL VIAJERO', '#7f1d1d', '#facc15');
  const infoSign = new THREE.Mesh(
    new THREE.BoxGeometry(5.0, 1.0, 0.18),
    new THREE.MeshBasicMaterial({ map: infoSignTex })
  );
  infoSign.position.set(-28, FLOOR_Y + 3.2, 114);
  group.add(infoDesk, infoSign);
  buildPerson(-28, 113.2, 'agent', 0, 1, false);

  // --- LADO TIERRA SERVICES: CASA DE CAMBIO, FARMACIA 24H, CAPILLA (West Lobby x = -52..-35) ---
  // 1) Casa de Cambio (x = -48, z = 116.5)
  const cambioDesk = new THREE.Mesh(new THREE.BoxGeometry(4.6, 1.15, 1.8), darkDeskMat);
  cambioDesk.position.set(-48, FLOOR_Y + 0.575, 116.5);
  const cambioGlass = new THREE.Mesh(new THREE.BoxGeometry(4.5, 1.4, 0.12), glassMat);
  cambioGlass.position.set(-48, FLOOR_Y + 1.85, 115.7);
  const exchangeBoard = new THREE.Mesh(
    new THREE.BoxGeometry(3.2, 1.8, 0.12),
    new THREE.MeshBasicMaterial({ map: createExchangeBoardTexture() })
  );
  exchangeBoard.position.set(-48, FLOOR_Y + 2.4, 117.6);
  group.add(cambioDesk, cambioGlass, exchangeBoard);
  buildPerson(-48, 116.8, 'agent', Math.PI, 102, false);

  // 2) Farmacia 24H (x = -39, z = 116.5) with glowing 3D Green Cross!
  const pharmDesk = new THREE.Mesh(new THREE.BoxGeometry(4.8, 1.15, 1.6), wallMat);
  pharmDesk.position.set(-39, FLOOR_Y + 0.575, 116.5);
  const greenCrossMat = new THREE.MeshBasicMaterial({ color: 0x22c55e });
  const crossV = new THREE.Mesh(new THREE.BoxGeometry(0.32, 1.1, 0.14), greenCrossMat);
  crossV.position.set(-39, FLOOR_Y + 3.4, 115.6);
  const crossH = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.32, 0.14), greenCrossMat);
  crossH.position.set(-39, FLOOR_Y + 3.4, 115.6);
  const pharmSignTex = createSignTexture('FARMACIA 24H', 'BOTICA Y PRIMEROS AUXILIOS', '#052e16', '#22c55e');
  const pharmSign = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.9, 0.14), new THREE.MeshBasicMaterial({ map: pharmSignTex }));
  pharmSign.position.set(-39, FLOOR_Y + 2.4, 117.4);
  group.add(pharmDesk, crossV, crossH, pharmSign);

  // 3) Capilla del Aeropuerto (x = -48.5, z = 108.5) — peaceful chapel with stained glass & wooden pews
  const chapelBg = new THREE.Mesh(new THREE.BoxGeometry(0.35, 4.2, 6.2), woodMat);
  chapelBg.position.set(-53.2, FLOOR_Y + 2.1, 108.5);
  const stainedGlass = new THREE.Mesh(
    new THREE.PlaneGeometry(2.4, 3.2),
    new THREE.MeshBasicMaterial({ color: 0xf59e0b, transparent: true, opacity: 0.72 })
  );
  stainedGlass.rotation.y = Math.PI / 2;
  stainedGlass.position.set(-52.95, FLOOR_Y + 2.2, 108.5);
  const altarCrossV = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.35, 0.12), new THREE.MeshStandardMaterial({ color: 0xfef3c7 }));
  altarCrossV.position.set(-52.7, FLOOR_Y + 2.1, 108.5);
  const altarCrossH = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.12, 0.8), new THREE.MeshStandardMaterial({ color: 0xfef3c7 }));
  altarCrossH.position.set(-52.7, FLOOR_Y + 2.4, 108.5);
  [-50.5, -48.6].forEach((px) => {
    const pew = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.85, 3.8), woodMat);
    pew.position.set(px, FLOOR_Y + 0.425, 108.5);
    group.add(pew);
  });
  const chapelSignTex = createSignTexture('CAPILLA', 'ESPACIO DE PAZ Y REFLEXIÓN', '#451a03', '#f59e0b');
  const chapelSign = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.8, 0.14), new THREE.MeshBasicMaterial({ map: chapelSignTex }));
  chapelSign.position.set(-49, FLOOR_Y + 3.6, 111.5);
  group.add(chapelBg, stainedGlass, altarCrossV, altarCrossH, chapelSign);

  // --- LADO TIERRA: TIENDAS, RESTAURANTES Y CAFÉS (x = +22..+37, z = 110..118) ---
  const landCafeCounter = new THREE.Mesh(new THREE.BoxGeometry(9.5, 1.15, 2.0), woodMat);
  landCafeCounter.position.set(28, FLOOR_Y + 0.575, 116.5);
  const landCafeSignTex = createSignTexture('CAFÉS & TIENDAS • LADO TIERRA', 'ZONA PÚBLICA PARA FAMILIA Y VIAJEROS', '#451a03', '#10b981');
  const landCafeSign = new THREE.Mesh(new THREE.BoxGeometry(9.5, 1.15, 0.16), new THREE.MeshBasicMaterial({ map: landCafeSignTex }));
  landCafeSign.position.set(28, FLOOR_Y + 3.4, 116.5);
  group.add(landCafeCounter, landCafeSign);
  for (const tx of [24, 28, 32]) {
    const tbl = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.7, 0.08, 12), woodMat);
    tbl.position.set(tx, FLOOR_Y + 0.78, 112.5);
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.22, 0.75, 8), darkDeskMat);
    leg.position.set(tx, FLOOR_Y + 0.38, 112.5);
    group.add(tbl, leg);
  }
  buildPerson(25.2, 112.5, 'tourist', Math.PI * 0.4, 108, true);
  buildPerson(31.2, 112.5, 'tourist', -Math.PI * 0.4, 109, false);

  // --- LADO TIERRA: SALA VIP LADO TIERRA (x = +40..+52, z = 109..118) ---
  const vipLandCarpet = new THREE.Mesh(
    new THREE.PlaneGeometry(12.5, 9.0),
    new THREE.MeshStandardMaterial({ color: 0x3b2f2f, roughness: 0.85 })
  );
  vipLandCarpet.rotation.x = -Math.PI / 2;
  vipLandCarpet.position.set(46.2, FLOOR_Y + 0.02, 113.5);
  const vipLandGlass = new THREE.Mesh(new THREE.BoxGeometry(0.14, 3.2, 9.0), glassMat);
  vipLandGlass.position.set(40.0, FLOOR_Y + 1.6, 113.5);
  const vipLandSignTex = createSignTexture('SALA VIP • LADO TIERRA', 'LOUNGE PÚBLICO ANTES DE SEGURIDAD', '#1e1b4b', '#f59e0b');
  const vipLandSign = new THREE.Mesh(new THREE.BoxGeometry(6.8, 1.05, 0.16), new THREE.MeshBasicMaterial({ map: vipLandSignTex }));
  vipLandSign.position.set(46.2, FLOOR_Y + 3.6, 109.2);
  const sofaMat = new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.65 });
  for (const sx of [43.5, 48.5]) {
    const sofa = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.75, 1.1), sofaMat);
    sofa.position.set(sx, FLOOR_Y + 0.38, 114.5);
    group.add(sofa);
  }
  group.add(vipLandCarpet, vipLandGlass, vipLandSign);

  // =========================================================================
  // 4. ZONE B: COLA & MOSTRADORES DE CHECK-IN + CINTAS DE EQUIPAJE (z = 92..107)
  // =========================================================================
  const buildCheckInBank = (startX, count, airlineLabel, subLabel, colorHex, zCounter = 95.2) => {
    const bank = new THREE.Group();
    const frontMat = new THREE.MeshStandardMaterial({ color: colorHex, roughness: 0.4, metalness: 0.2 });
    const monitorMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });

    for (let i = 0; i < count; i++) {
      const dx = startX + i * 4.0;
      const desk = new THREE.Mesh(new THREE.BoxGeometry(2.7, 1.15, 1.15), darkDeskMat);
      desk.position.set(dx, FLOOR_Y + 0.575, zCounter);
      desk.castShadow = true;
      const frontTrim = new THREE.Mesh(new THREE.BoxGeometry(2.74, 0.28, 1.2), frontMat);
      frontTrim.position.set(dx, FLOOR_Y + 0.96, zCounter);
      const mon = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.45, 0.08), monitorMat);
      mon.position.set(dx - 0.5, FLOOR_Y + 1.42, zCounter - 0.15);

      // Baggage scale & animated conveyor belt behind desk
      const belt = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.36, 3.6), beltMat);
      belt.position.set(dx + 1.85, FLOOR_Y + 0.18, zCounter - 0.7);
      bank.add(desk, frontTrim, mon, belt);

      // Animated suitcase sliding on every other conveyor belt!
      if (i % 2 === 0) {
        const movingBag = new THREE.Mesh(bagGeo, bagColors[(i + Math.abs(startX)) % bagColors.length]);
        movingBag.position.set(dx + 1.85, FLOOR_Y + 0.64, zCounter + 0.5);
        group.add(movingBag);
        animatedBags.push({
          mesh: movingBag,
          zStart: zCounter + 0.7,
          zEnd: zCounter - 2.2,
          speed: 0.38,
          phase: (i * 0.31) % 1,
        });
      }

      // Check-in Airline Agent behind counter!
      if (i % 2 === 0) {
        buildPerson(dx, zCounter - 1.05, 'agent', 0, i + 3, false);
      }
    }

    const bankW = count * 4.0;
    const centerX = startX + (count - 1) * 2.0 + 0.4;
    const backdrop = new THREE.Mesh(new THREE.BoxGeometry(bankW, 3.6, 0.35), wallMat);
    backdrop.position.set(centerX, FLOOR_Y + 1.8, zCounter - 2.6);
    bank.add(backdrop);

    const signTex = createSignTexture(airlineLabel, subLabel, '#0f172a', `#${colorHex.toString(16).padStart(6, '0')}`);
    const sign = new THREE.Mesh(
      new THREE.BoxGeometry(bankW * 0.82, 1.3, 0.16),
      new THREE.MeshBasicMaterial({ map: signTex })
    );
    sign.position.set(centerX, FLOOR_Y + 2.85, zCounter - 2.35);
    bank.add(sign);

    group.add(bank);
  };

  // West Bank: LATAM PERÚ (x = -42..-18)
  buildCheckInBank(-42, 6, 'LATAM PERÚ • CHECK-IN', 'VUELOS MADRID • MIAMI • CUSCO', 0xe11d48, 95.2);
  // East Bank: SKY AIRLINE & IBERIA (x = +18..+42)
  buildCheckInBank(18, 6, 'SKY / IBERIA / KLM', 'FACTURACIÓN Y EQUIPAJE', 0x0ea5e9, 95.2);

  // Center Bag Drop / Priority Check-in Island (x = -11..-4 & +4..+11) leaving center lane open!
  buildCheckInBank(-12, 2, 'BAG DROP • RÁPIDO', 'ENTREGA DE MALETAS', 0x10b981, 95.2);
  buildCheckInBank(6, 2, 'CHECK-IN PRIORITARIO', 'PASAJEROS CON RESERVA', 0xf59e0b, 95.2);

  // REAL ZIG-ZAG CHECK-IN QUEUE STANCHIONS (Cola para Check-in!)
  // West LATAM zig-zag serpentín (z = 99..106)
  buildQueueLine([[-38, 105.5], [-20, 105.5]], 0xe11d48);
  buildQueueLine([[-38, 103.0], [-24, 103.0]], 0xe11d48);
  buildQueueLine([[-34, 100.5], [-20, 100.5]], 0xe11d48);
  buildQueueLine([[-38, 105.5], [-38, 99.5]], 0xe11d48);
  buildQueueLine([[-20, 105.5], [-20, 99.5]], 0xe11d48);

  // East SKY/Iberia zig-zag serpentín
  buildQueueLine([[20, 105.5], [38, 105.5]], 0x0ea5e9);
  buildQueueLine([[24, 103.0], [38, 103.0]], 0x0ea5e9);
  buildQueueLine([[20, 100.5], [34, 100.5]], 0x0ea5e9);

  // Central Tourist Queue Corridor (leads tourist smoothly past Check-in queue!)
  buildQueueLine([[-3.6, 105.5], [-3.6, 98.5]], 0x10b981);
  buildQueueLine([[3.6, 105.5], [3.6, 98.5]], 0x10b981);

  // Overhead Queue Sign
  const qCheckinTex = createSignTexture('FILA CHECK-IN Y EQUIPAJE', 'TENGA LISTO SU DNI / PASAPORTE Y MALETA', '#0c2240', '#f59e0b');
  const qCheckinSign = new THREE.Mesh(
    new THREE.BoxGeometry(9.6, 1.35, 0.16),
    new THREE.MeshBasicMaterial({ map: qCheckinTex })
  );
  qCheckinSign.position.set(-29, FLOOR_Y + 4.4, 105.5);
  group.add(qCheckinSign);

  // Crowd of Tourists Waiting in Check-in Queues!
  const checkinQueueSpots = [
    [-35, 104.2, Math.PI * 0.5], [-31, 104.2, Math.PI * 0.5], [-27, 104.2, Math.PI * 0.5], [-23, 104.2, Math.PI * 0.5],
    [-25, 101.8, -Math.PI * 0.5], [-29, 101.8, -Math.PI * 0.5], [-33, 101.8, -Math.PI * 0.5],
    [-34, 97.6, Math.PI], [-26, 97.6, Math.PI], [-10, 97.4, Math.PI], [8, 97.4, Math.PI],
    [24, 104.2, Math.PI * 0.5], [29, 104.2, Math.PI * 0.5], [33, 104.2, Math.PI * 0.5],
    [32, 101.8, -Math.PI * 0.5], [27, 101.8, -Math.PI * 0.5], [22, 97.6, Math.PI],
    [-2.0, 103.5, Math.PI], [2.1, 101.2, Math.PI],
  ];
  checkinQueueSpots.forEach(([x, z, rot], idx) => {
    buildPerson(x, z, 'tourist', rot, idx + 1, true);
  });

  // =========================================================================
  // 5. ZONE C: CONTROL DE BOARDING PASS & SEGURIDAD — RAYOS X Y OBJETOS PELIGROSOS (z = 68..90)
  // =========================================================================
  // Glass divider between Check-in Hall and Security Zone (z = 89.5)
  addGlassSegment(-54, -15, 89.5, FLOOR_Y, 3.8);
  addGlassSegment(15, 54, 89.5, FLOOR_Y, 3.8);

  // Overhead Main Security Entrance Sign at z = 89.5
  const secBannerTex = createSignTexture(
    'CONTROL DE SEGURIDAD • RAYOS X',
    'REVISIÓN DE EQUIPAJE DE MANO Y OBJETOS PROHIBIDOS',
    '#0b1d38',
    '#f59e0b'
  );
  const secBanner = new THREE.Mesh(
    new THREE.BoxGeometry(13.5, 1.65, 0.2),
    new THREE.MeshBasicMaterial({ map: secBannerTex })
  );
  secBanner.position.set(0, FLOOR_Y + 4.8, 89.5);
  group.add(secBanner);

  // Electronic Boarding Pass e-Gates at z = 89.5 (leaving wide center gap x ∈ [-1.6, 1.6] for smooth passage)
  [-11, -7.5, -4, 4, 7.5, 11].forEach((gx) => {
    const gateBox = new THREE.Mesh(new THREE.BoxGeometry(0.45, 1.15, 1.35), darkDeskMat);
    gateBox.position.set(gx, FLOOR_Y + 0.575, 89.5);
    const scannerGlow = new THREE.Mesh(
      new THREE.BoxGeometry(0.32, 0.06, 0.32),
      new THREE.MeshBasicMaterial({ color: 0x10b981 })
    );
    scannerGlow.position.set(gx, FLOOR_Y + 1.18, 89.8);
    group.add(gateBox, scannerGlow);
  });
  // Access Officer (chaleco amarillo) checking TUUA & boarding passes at e-Gates!
  buildPerson(2.5, 89.0, 'security', 0, 10, false);
  // Crisp floating "TUUA" label right above the yellow-vest officer!
  addSpaceLabel('TUUA', 'CONTROL DE TARIFA DE EMBARQUE', 2.5, FLOOR_Y + 2.28, 89.0, '#facc15', 2.4);
  addSpaceLabel('PUERTAS e-GATES • CONTROL TUUA', 'ESCANEA TU BOARDING PASS Y TUUA', -1.2, FLOOR_Y + 2.85, 89.5, '#f59e0b', 5.4);

  // HUGE PROHIBITED / DANGEROUS ITEMS INFORMATION BOARDS (z = 85.8)!
  const prohibTex = createProhibitedItemsTexture();
  [-8.5, 8.5].forEach((px) => {
    const stand = new THREE.Mesh(new THREE.BoxGeometry(0.16, 2.4, 0.16), steelMat);
    stand.position.set(px, FLOOR_Y + 1.2, 85.8);
    const board = new THREE.Mesh(
      new THREE.BoxGeometry(3.6, 2.2, 0.14),
      new THREE.MeshBasicMaterial({ map: prohibTex })
    );
    board.position.set(px, FLOOR_Y + 1.85, 85.8);
    group.add(stand, board);
  });

  // Security Queue Stanchions (Yellow & Black caution belts!)
  buildQueueLine([[-16, 86.2], [-3.2, 86.2]], 0xfacc15);
  buildQueueLine([[-16, 83.4], [-5.2, 83.4]], 0xfacc15);
  buildQueueLine([[3.2, 86.2], [16, 86.2]], 0xfacc15);
  buildQueueLine([[5.2, 83.4], [16, 83.4]], 0xfacc15);

  // Tourists waiting in Security Queue (preparing backpacks/liquids)
  [
    [-12, 84.8, Math.PI * 0.5], [-8.5, 84.8, Math.PI * 0.5], [-5.5, 82.0, Math.PI],
    [12, 84.8, -Math.PI * 0.5], [8.5, 84.8, -Math.PI * 0.5], [5.5, 82.0, Math.PI],
    [-1.8, 84.2, Math.PI],
  ].forEach(([x, z, rot], idx) => buildPerson(x, z, 'tourist', rot, idx + 12, true));

  // 4 FULL SECURITY SCREENING LANES (z = 73..80)
  // Center walk lane x = 0 passes cleanly through Arch #2 (or between Arch #2 & #3)
  const xrayScreenTex = createXrayScreenTexture();
  const buildSecurityLane = (lx, idx, alertMode = false) => {
    const lane = new THREE.Group();
    const archMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.4, metalness: 0.5 });

    // Walk-through Metal Detector Arch
    const postL = new THREE.Mesh(new THREE.BoxGeometry(0.28, 2.4, 0.8), archMat);
    postL.position.set(lx - 1.05, FLOOR_Y + 1.2, 76.8);
    const postR = postL.clone();
    postR.position.x = lx + 1.05;
    const archTop = new THREE.Mesh(new THREE.BoxGeometry(2.38, 0.34, 0.84), archMat);
    archTop.position.set(lx, FLOOR_Y + 2.52, 76.8);
    const statusLed = new THREE.Mesh(
      new THREE.BoxGeometry(1.65, 0.12, 0.88),
      new THREE.MeshBasicMaterial({ color: alertMode ? 0xf59e0b : 0x10b981 })
    );
    statusLed.position.set(lx, FLOOR_Y + 2.52, 76.8);

    // X-Ray Luggage Scanner Tunnel + Roller Conveyor Tables beside Arch
    const xBeltX = lx + 2.65;
    const xrayBody = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.65, 2.7), darkDeskMat);
    xrayBody.position.set(xBeltX, FLOOR_Y + 0.825, 76.8);
    const xrayStripe = new THREE.Mesh(new THREE.BoxGeometry(1.54, 0.16, 2.74), peruRedMat);
    xrayStripe.position.set(xBeltX, FLOOR_Y + 1.48, 76.8);
    const xrayBelt = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.82, 7.4), steelMat);
    xrayBelt.position.set(xBeltX, FLOOR_Y + 0.41, 76.8);

    // X-Ray Operator Monitor showing live false-color scan of bag/laptop/prohibited bottle!
    const monStand = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.65, 0.12), darkDeskMat);
    monStand.position.set(xBeltX + 0.95, FLOOR_Y + 1.1, 76.0);
    const monScreen = new THREE.Mesh(
      new THREE.BoxGeometry(0.85, 0.56, 0.08),
      new THREE.MeshBasicMaterial({ map: xrayScreenTex })
    );
    monScreen.position.set(xBeltX + 0.95, FLOOR_Y + 1.52, 76.0);
    monScreen.rotation.y = -0.35;

    // Animated Grey Security Tray with Backpack/Laptop rolling through the X-Ray!
    const trayGroup = new THREE.Group();
    const tray = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.12, 0.56), trayMat);
    const item = new THREE.Mesh(
      new THREE.BoxGeometry(0.45, 0.24, 0.34),
      bagColors[idx % bagColors.length]
    );
    item.position.y = 0.18;
    trayGroup.add(tray, item);
    trayGroup.position.set(xBeltX, FLOOR_Y + 0.88, 80.0);
    group.add(trayGroup);
    animatedTrays.push({
      mesh: trayGroup,
      zStart: 80.2,
      zEnd: 73.4,
      speed: 0.28,
      phase: idx * 0.27,
    });

    lane.add(postL, postR, archTop, statusLed, xrayBody, xrayStripe, xrayBelt, monStand, monScreen);
    group.add(lane);

    // Security Officer stationed right after the Metal Detector Arch with handheld wand!
    buildPerson(lx - 1.55, 74.6, 'security', Math.PI * 0.35, 30 + idx, false);
    // Security Officer watching the X-Ray screen!
    buildPerson(xBeltX + 1.45, 75.4, 'security', -Math.PI * 0.5, 40 + idx, false);
    // Clear Lane Label above each Metal Detector & X-Ray unit
    addSpaceLabel(`SEGURIDAD • LÍNEA ${idx + 1}`, 'ARCO DETECTOR + RAYOS X', lx + 1.1, FLOOR_Y + 3.45, 76.8, '#f59e0b', 4.4);
  };

  buildSecurityLane(-16, 0, false);
  buildSecurityLane(-6.5, 1, true);  // Secondary inspection active!
  buildSecurityLane(0.0, 2, false);  // Main central arch our tourist walks right through!
  buildSecurityLane(10.5, 3, false);

  // Secondary Inspection Table for Dangerous / Prohibited Items at (-5.5, z = 71.2)!
  const inspectTable = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.92, 1.15), darkDeskMat);
  inspectTable.position.set(-6.5, FLOOR_Y + 0.46, 71.2);
  const openBag = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.32, 0.45), bagColors[1]);
  openBag.position.set(-6.8, FLOOR_Y + 1.08, 71.2);
  const redBin = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.72, 0.55), peruRedMat);
  redBin.position.set(-4.5, FLOOR_Y + 0.36, 71.2);
  const inspSignTex = createSignTexture('INSPECCIÓN SECUNDARIA', 'REVISIÓN DE ARTÍCULOS PELIGROSOS', '#7f1d1d', '#facc15');
  const inspSign = new THREE.Mesh(
    new THREE.BoxGeometry(3.6, 0.75, 0.12),
    new THREE.MeshBasicMaterial({ map: inspSignTex })
  );
  inspSign.position.set(-6.5, FLOOR_Y + 2.35, 71.2);
  group.add(inspectTable, openBag, redBin, inspSign);
  // Officer inspecting a tourist's bag at the secondary table!
  buildPerson(-6.8, 70.1, 'security', 0, 50, false);
  buildPerson(-6.4, 72.4, 'tourist', Math.PI, 51, false);

  // =========================================================================
  // 5B. SISTEMA DE MANEJO DE EQUIPAJE (BHS) — West Visible Plant (x = -51..-24, z = 70..87)
  //     Automated conveyor loop carrying luggage by itself with green laser barcode readers!
  // =========================================================================
  const bhsFloor = new THREE.Mesh(
    new THREE.PlaneGeometry(26, 17),
    new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.75 })
  );
  bhsFloor.rotation.x = -Math.PI / 2;
  bhsFloor.position.set(-38, FLOOR_Y + 0.02, 78.5);
  const bhsGlassWall = new THREE.Mesh(new THREE.BoxGeometry(0.14, 3.4, 17), glassMat);
  bhsGlassWall.position.set(-25, FLOOR_Y + 1.7, 78.5);
  const bhsSignTex = createSignTexture(
    'SISTEMA MANEJO EQUIPAJE (BHS)',
    'CINTAS AUTOMÁTICAS + LECTORES LÁSER HACIA PLATAFORMA',
    '#0f172a',
    '#38bdf8'
  );
  const bhsSign = new THREE.Mesh(new THREE.BoxGeometry(11.5, 1.35, 0.18), new THREE.MeshBasicMaterial({ map: bhsSignTex }));
  bhsSign.position.set(-38, FLOOR_Y + 4.3, 86.5);
  group.add(bhsFloor, bhsGlassWall, bhsSign);

  // Rectangular automated BHS belt loop around (-38, 78.5) with radius rx = 8.5, rz = 5.0
  const bhsTrackN = new THREE.Mesh(new THREE.BoxGeometry(18.2, 0.55, 1.25), beltMat);
  bhsTrackN.position.set(-38, FLOOR_Y + 0.65, 73.5);
  const bhsTrackS = bhsTrackN.clone();
  bhsTrackS.position.z = 83.5;
  const bhsTrackW = new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.55, 11.2), beltMat);
  bhsTrackW.position.set(-46.5, FLOOR_Y + 0.65, 78.5);
  const bhsTrackE = bhsTrackW.clone();
  bhsTrackE.position.x = -29.5;
  group.add(bhsTrackN, bhsTrackS, bhsTrackW, bhsTrackE);

  // Green laser barcode scanner arch spanning the BHS belt
  const bhsArch = new THREE.Mesh(new THREE.BoxGeometry(1.8, 1.7, 1.5), darkDeskMat);
  bhsArch.position.set(-38, FLOOR_Y + 1.35, 73.5);
  const bhsLaser = new THREE.Mesh(
    new THREE.BoxGeometry(0.08, 0.9, 1.1),
    new THREE.MeshBasicMaterial({ color: 0x22c55e, transparent: true, opacity: 0.72 })
  );
  bhsLaser.position.set(-38, FLOOR_Y + 1.3, 73.5);
  group.add(bhsArch, bhsLaser);

  // 8 Animated Suitcases gliding automatically around the BHS conveyor circuit!
  for (let i = 0; i < 8; i++) {
    const bMesh = new THREE.Mesh(bagGeo, bagColors[i % bagColors.length]);
    bMesh.scale.set(1.2, 0.85, 1.2);
    group.add(bMesh);
    bhsBags.push({ mesh: bMesh, offset: i / 8 });
  }

  // =========================================================================
  // 5C. RECOJO DE EQUIPAJE / LLEGADAS (Carrusel Giratorio Cinta 1) — East (x = +24..+51, z = 70..87)
  // =========================================================================
  const claimSignTex = createSignTexture(
    'RECOJO DE EQUIPAJE • LLEGADAS',
    'CINTA CARRUSEL 1  •  VUELO IB-6650 MIAMI',
    '#082f49',
    '#38bdf8'
  );
  const claimSign = new THREE.Mesh(new THREE.BoxGeometry(11.5, 1.35, 0.18), new THREE.MeshBasicMaterial({ map: claimSignTex }));
  claimSign.position.set(38, FLOOR_Y + 4.3, 86.2);
  group.add(claimSign);

  // Rotating Oval Baggage Claim Carousel centered at (38, FLOOR_Y, 78.5)
  const carCenter = new THREE.Mesh(new THREE.BoxGeometry(13.5, 1.1, 4.4), steelMat);
  carCenter.position.set(38, FLOOR_Y + 0.55, 78.5);
  const carBeltOuter = new THREE.Mesh(new THREE.BoxGeometry(16.6, 0.55, 7.6), beltMat);
  carBeltOuter.position.set(38, FLOOR_Y + 0.35, 78.5);
  const carEndW = new THREE.Mesh(new THREE.CylinderGeometry(3.8, 3.8, 0.55, 18), beltMat);
  carEndW.position.set(29.7, FLOOR_Y + 0.35, 78.5);
  const carEndE = carEndW.clone();
  carEndE.position.x = 46.3;
  group.add(carBeltOuter, carEndW, carEndE, carCenter);

  // 8 Suitcases smoothly orbiting the Baggage Claim Carousel!
  for (let i = 0; i < 8; i++) {
    const cBag = new THREE.Mesh(bagGeo, bagColors[(i + 2) % bagColors.length]);
    cBag.scale.set(1.15, 0.9, 1.15);
    group.add(cBag);
    carouselBags.push({ mesh: cBag, angleOffset: (i / 8) * Math.PI * 2 });
  }
  // Arriving passengers standing around the carousel waiting for their suitcases!
  [
    [32, 83.4, Math.PI], [38, 83.6, Math.PI], [44, 83.4, Math.PI],
    [34, 73.4, 0], [42, 73.4, 0],
  ].forEach(([px, pz, rot], idx) => buildPerson(px, pz, 'tourist', rot, idx + 120, false));

  // =========================================================================
  // 6. ZONE D: MIGRACIONES PERÚ — CONTROL DE PASAPORTES (z = 50..66)
  // =========================================================================
  addGlassSegment(-54, -18, 65.5, FLOOR_Y, 3.8);
  addGlassSegment(18, 54, 65.5, FLOOR_Y, 3.8);

  const migraBannerTex = createSignTexture(
    'MIGRACIONES PERÚ  •  CONTROL DE PASAPORTES',
    'PERUANOS  •  EXTRANJEROS  •  PUERTAS BIOMÉTRICAS MIGRACHECK',
    '#0a224a',
    '#38bdf8'
  );
  const migraBanner = new THREE.Mesh(
    new THREE.BoxGeometry(15.5, 1.65, 0.2),
    new THREE.MeshBasicMaterial({ map: migraBannerTex })
  );
  migraBanner.position.set(0, FLOOR_Y + 4.8, 65.5);
  group.add(migraBanner);

  // Migration Queue Stanchions (Blue belts)
  buildQueueLine([[-16, 62.6], [-3.2, 62.6]], 0x2563eb);
  buildQueueLine([[3.2, 62.6], [16, 62.6]], 0x2563eb);
  [
    [-12, 61.2, Math.PI], [-8, 61.2, Math.PI], [8, 61.2, Math.PI], [12, 61.2, Math.PI],
    [-11, 58.2, Math.PI], [11, 58.2, Math.PI],
  ].forEach(([x, z, rot], idx) => buildPerson(x, z, 'tourist', rot, idx + 60, true));

  // 6 Passport Control Booths (3 West, 3 East) with Migration Officers inside!
  const buildMigraBooth = (bx, label) => {
    const b = new THREE.Group();
    const base = new THREE.Mesh(new THREE.BoxGeometry(2.4, 1.15, 2.2), darkDeskMat);
    base.position.y = 0.575;
    const glassFront = new THREE.Mesh(new THREE.BoxGeometry(2.35, 1.45, 0.1), glassMat);
    glassFront.position.set(0, 1.88, 1.05);
    const roof = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.18, 2.3), accentBlueMat);
    roof.position.y = 2.68;
    const bTex = createSignTexture(label, 'CONTROL MIGRATORIO', '#0b1d38', '#38bdf8');
    const sign = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.52, 0.1), new THREE.MeshBasicMaterial({ map: bTex }));
    sign.position.set(0, 2.95, 1.1);
    b.add(base, glassFront, roof, sign);
    b.position.set(bx, FLOOR_Y, 55.2);
    group.add(b);

    // Migration officer inside booth
    buildPerson(bx, 55.0, 'migration', 0, Math.abs(bx), false);
  };

  buildMigraBooth(-15, 'EXTRANJEROS 1');
  buildMigraBooth(-10, 'EXTRANJEROS 2');
  buildMigraBooth(-5.5, 'PERUANOS 1');
  buildMigraBooth(5.5, 'PERUANOS 2');
  buildMigraBooth(10, 'EXTRANJEROS 3');
  buildMigraBooth(15, 'TRIPULACIÓN');

  // Center Biometric Migracheck e-Gates (x = -2.2 and +2.2, open walkthrough at x = 0!)
  [-2.2, 2.2].forEach((ex) => {
    const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.42, 1.35, 2.4), darkDeskMat);
    pillar.position.set(ex, FLOOR_Y + 0.675, 55.2);
    const camLight = new THREE.Mesh(
      new THREE.BoxGeometry(0.28, 0.28, 0.1),
      new THREE.MeshBasicMaterial({ color: 0x22d3ee })
    );
    camLight.position.set(ex, FLOOR_Y + 1.55, 56.2);
    group.add(pillar, camLight);
  });
  addSpaceLabel('MIGRACHECK • PUERTAS BIOMÉTRICAS', 'ESCANEO DE PASAPORTE', 0, FLOOR_Y + 2.85, 55.2, '#38bdf8', 5.4);

  // =========================================================================
  // 6B. ADUANA REAL (SUNAT ADUANAS PERÚ — Canal Verde / Canal Rojo, Semáforo,
  //     Escáner Rayos X de Maletas Grandes, Mesas Inox e Inspección!) at x = +23..+52, z = 51..66
  // =========================================================================
  const aduanaBannerTex = createSignTexture(
    'SUNAT • ADUANAS PERÚ',
    'CONTROL ADUANERO DE EQUIPAJE  •  DECLARACIÓN JURADA',
    '#172554',
    '#facc15'
  );
  const aduanaBanner = new THREE.Mesh(new THREE.BoxGeometry(18, 1.65, 0.24), new THREE.MeshBasicMaterial({ map: aduanaBannerTex }));
  aduanaBanner.position.set(37.5, FLOOR_Y + 5.1, 64.2);
  group.add(aduanaBanner);

  // Colored floor corridors: Canal Verde (x = 27..35) & Canal Rojo (x = 39..49)
  const greenLaneFloor = new THREE.Mesh(
    new THREE.PlaneGeometry(7.6, 13.5),
    new THREE.MeshStandardMaterial({ color: 0x166534, roughness: 0.75 })
  );
  greenLaneFloor.rotation.x = -Math.PI / 2;
  greenLaneFloor.position.set(30.5, FLOOR_Y + 0.02, 57.5);

  const redLaneFloor = new THREE.Mesh(
    new THREE.PlaneGeometry(10.5, 13.5),
    new THREE.MeshStandardMaterial({ color: 0x7f1d1d, roughness: 0.75 })
  );
  redLaneFloor.rotation.x = -Math.PI / 2;
  redLaneFloor.position.set(44.5, FLOOR_Y + 0.02, 57.5);
  group.add(greenLaneFloor, redLaneFloor);

  // Overhead Portal Arch with Canal Verde & Canal Rojo Illuminated Signs
  [26.5, 34.8, 39.0, 50.0].forEach((px) => {
    const col = new THREE.Mesh(new THREE.BoxGeometry(0.32, 3.6, 0.32), steelMat);
    col.position.set(px, FLOOR_Y + 1.8, 62.0);
    group.add(col);
  });
  const greenChSign = new THREE.Mesh(
    new THREE.BoxGeometry(7.6, 1.35, 0.2),
    new THREE.MeshBasicMaterial({ map: createCustomsChannelTexture(true) })
  );
  greenChSign.position.set(30.6, FLOOR_Y + 3.4, 62.0);
  const redChSign = new THREE.Mesh(
    new THREE.BoxGeometry(10.2, 1.35, 0.2),
    new THREE.MeshBasicMaterial({ map: createCustomsChannelTexture(false) })
  );
  redChSign.position.set(44.5, FLOOR_Y + 3.4, 62.0);
  group.add(greenChSign, redChSign);

  // Iconic JORGE PALACIOS Random Customs Traffic Light (Semáforo Aduanero con Pulsador!)
  const semGroup = new THREE.Group();
  semGroup.position.set(36.9, FLOOR_Y, 60.5);
  const semPole = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.16, 2.7, 10), darkDeskMat);
  semPole.position.y = 1.35;
  const semHousing = new THREE.Mesh(new THREE.BoxGeometry(0.75, 1.45, 0.55), darkDeskMat);
  semHousing.position.y = 2.35;
  const aduanaGreenLampMat = new THREE.MeshBasicMaterial({ color: 0x22c55e });
  const aduanaRedLampMat = new THREE.MeshBasicMaterial({ color: 0x450a0a });
  const semGreen = new THREE.Mesh(new THREE.SphereGeometry(0.24, 12, 12), aduanaGreenLampMat);
  semGreen.position.set(0, 2.68, 0.28);
  const semRed = new THREE.Mesh(new THREE.SphereGeometry(0.24, 12, 12), aduanaRedLampMat);
  semRed.position.set(0, 2.02, 0.28);
  const pushPedestal = new THREE.Mesh(new THREE.BoxGeometry(0.45, 1.05, 0.45), steelMat);
  pushPedestal.position.set(0, 0.525, 0.55);
  const pushBtn = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.08, 10), new THREE.MeshBasicMaterial({ color: 0xfacc15 }));
  pushBtn.position.set(0, 1.08, 0.55);
  semGroup.add(semPole, semHousing, semGreen, semRed, pushPedestal, pushBtn);
  group.add(semGroup);
  addSpaceLabel('SEMÁFORO ADUANERO', 'PRESIONA EL BOTÓN (VERDE / ROJO)', 36.9, FLOOR_Y + 3.65, 59.5, '#facc15', 4.4);

  // Canal Verde: Free exit corridor with stantions + passenger leaving with suitcase
  buildQueueLine([[26.8, 61.5], [26.8, 52.0]], 0x22c55e);
  buildQueueLine([[34.4, 61.5], [34.4, 52.0]], 0x22c55e);
  buildPerson(30.5, 58.2, 'tourist', Math.PI, 136, true);
  buildPerson(30.8, 54.0, 'tourist', Math.PI, 137, true);

  // Canal Rojo: Large Checked-Luggage Customs X-Ray Scanner + Stainless Steel Inspection Tables!
  const cXrayBody = new THREE.Mesh(new THREE.BoxGeometry(2.1, 1.9, 3.2), darkDeskMat);
  cXrayBody.position.set(41.2, FLOOR_Y + 0.95, 57.5);
  const cXrayTrim = new THREE.Mesh(new THREE.BoxGeometry(2.14, 0.22, 3.24), peruRedMat);
  cXrayTrim.position.set(41.2, FLOOR_Y + 1.75, 57.5);
  const cXrayBelt = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.72, 7.6), beltMat);
  cXrayBelt.position.set(41.2, FLOOR_Y + 0.36, 57.5);
  const cXrayMon = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.62, 0.08), new THREE.MeshBasicMaterial({ map: xrayScreenTex }));
  cXrayMon.position.set(42.8, FLOOR_Y + 1.55, 56.8);
  cXrayMon.rotation.y = -0.35;
  group.add(cXrayBody, cXrayTrim, cXrayBelt, cXrayMon);
  addSpaceLabel('ESCÁNER RAYOS-X ADUANAS', 'EQUIPAJE FACTURADO', 41.2, FLOOR_Y + 2.65, 57.5, '#ef4444', 4.2);

  // Long Stainless-Steel Customs Inspection Table + Open Suitcases + Declaration Desk + Seized Goods Bin
  const inoxTable = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.96, 1.5), metalChromeMat);
  inoxTable.position.set(46.8, FLOOR_Y + 0.48, 55.2);
  const openSuitcase1 = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.34, 0.58), bagColors[1]);
  openSuitcase1.position.set(45.5, FLOOR_Y + 1.13, 55.2);
  const openSuitcase2 = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.32, 0.55), bagColors[3]);
  openSuitcase2.position.set(47.6, FLOOR_Y + 1.12, 55.2);
  const declPaper = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.03, 0.48), wallMat);
  declPaper.position.set(46.6, FLOOR_Y + 0.98, 55.4);
  const seizedBin = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.85, 0.75), peruRedMat);
  seizedBin.position.set(49.8, FLOOR_Y + 0.425, 53.6);
  group.add(inoxTable, openSuitcase1, openSuitcase2, declPaper, seizedBin);
  addSpaceLabel('MESA INSPECCIÓN SUNAT', 'DECLARACIÓN Y REVISIÓN DE EQUIPAJE', 46.8, FLOOR_Y + 2.45, 54.4, '#ef4444', 4.8);

  // SUNAT Customs Officers (uniformed) + Travelers undergoing inspection
  buildPerson(45.5, 53.8, 'migration', 0, 130, false);
  buildPerson(47.8, 53.8, 'migration', 0, 131, false);
  buildPerson(43.1, 56.5, 'migration', -Math.PI * 0.5, 132, false);
  buildPerson(45.6, 56.6, 'tourist', Math.PI, 135, true);
  buildPerson(47.6, 56.6, 'tourist', Math.PI, 138, false);

  // =========================================================================
  // 7. ZONE E: DUTY FREE LIMA, ARTESANÍAS & PERÚ PLAZA GASTRONÓMICA (z = 29..48)
  // =========================================================================
  // West: DUTY FREE LIMA walkthrough retail zone (x = -46..-8, z = 32..46)
  const dutyFreeGroup = new THREE.Group();
  const dfHeaderTex = createSignTexture('DUTY FREE LIMA', 'PERFUMES • PISCO PERUANO • CHOCOLATES • TECNOLOGÍA', '#0f172a', '#f59e0b');
  const dfHeader = new THREE.Mesh(new THREE.BoxGeometry(16, 1.5, 0.2), new THREE.MeshBasicMaterial({ map: dfHeaderTex }));
  dfHeader.position.set(-24, FLOOR_Y + 4.3, 45.5);
  dutyFreeGroup.add(dfHeader);

  // Illuminated retail shelves
  const shelfMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.4 });
  const productColors = [0xf59e0b, 0xec4899, 0x38bdf8, 0xa855f7, 0xdc2626];
  [-38, -28, -18, -10].forEach((sx, sIdx) => {
    const rack = new THREE.Mesh(new THREE.BoxGeometry(1.2, 2.2, 9.5), shelfMat);
    rack.position.set(sx, FLOOR_Y + 1.1, 38.5);
    const topLight = new THREE.Mesh(
      new THREE.BoxGeometry(1.26, 0.14, 9.56),
      new THREE.MeshBasicMaterial({ color: 0xfef3c7 })
    );
    topLight.position.set(sx, FLOOR_Y + 2.24, 38.5);
    dutyFreeGroup.add(rack, topLight);

    // Colorful product displays along rack
    for (let pz = 34.8; pz <= 42.2; pz += 1.8) {
      const prod = new THREE.Mesh(
        new THREE.BoxGeometry(1.32, 0.42, 0.65),
        new THREE.MeshStandardMaterial({ color: productColors[(sIdx + Math.round(pz)) % productColors.length], roughness: 0.35 })
      );
      prod.position.set(sx, FLOOR_Y + 1.35, pz);
      dutyFreeGroup.add(prod);
    }
  });
  group.add(dutyFreeGroup);

  // East-Center: PERÚ PLAZA GASTRONÓMICA & CAFÉ DE CUSCO (x = +10..+32, z = 32..46)
  const gastroTex = createSignTexture('PERÚ PLAZA GASTRONÓMICA', 'CAFÉ DE CUSCO • SANGUCHERÍA • CEVICHE BAR', '#451a03', '#f59e0b');
  const gastroSign = new THREE.Mesh(new THREE.BoxGeometry(12.5, 1.4, 0.2), new THREE.MeshBasicMaterial({ map: gastroTex }));
  gastroSign.position.set(20, FLOOR_Y + 4.3, 45.5);
  group.add(gastroSign);

  const cafeCounter = new THREE.Mesh(new THREE.BoxGeometry(13, 1.15, 2.4), woodMat);
  cafeCounter.position.set(20, FLOOR_Y + 0.575, 34);
  const cafeCanopy = new THREE.Mesh(new THREE.BoxGeometry(13.5, 0.35, 3.2), darkDeskMat);
  cafeCanopy.position.set(20, FLOOR_Y + 3.4, 34);
  group.add(cafeCounter, cafeCanopy);

  for (const tx of [14, 21, 28]) {
    for (const tz of [39.5, 43.5]) {
      const tblTop = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.75, 0.08, 12), woodMat);
      tblTop.position.set(tx, FLOOR_Y + 0.78, tz);
      const tblLeg = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.25, 0.76, 8), darkDeskMat);
      tblLeg.position.set(tx, FLOOR_Y + 0.38, tz);
      group.add(tblTop, tblLeg);
    }
  }

  // Far-East Airside: SALA VIP LADO AIRE • HANAQ LOUNGE (x = +34..+52, z = 32..47)
  const vipAirFloor = new THREE.Mesh(
    new THREE.PlaneGeometry(18, 15),
    new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.65 })
  );
  vipAirFloor.rotation.x = -Math.PI / 2;
  vipAirFloor.position.set(43.5, FLOOR_Y + 0.02, 39.5);
  const vipAirGlass = new THREE.Mesh(new THREE.BoxGeometry(0.16, 3.5, 15), glassMat);
  vipAirGlass.position.set(34.5, FLOOR_Y + 1.75, 39.5);
  const vipAirSignTex = createSignTexture('SALA VIP LADO AIRE • HANAQ', 'LOUNGE EXCLUSIVO PASAJEROS • BUFFET Y BAR', '#0f172a', '#facc15');
  const vipAirSign = new THREE.Mesh(new THREE.BoxGeometry(11.2, 1.35, 0.18), new THREE.MeshBasicMaterial({ map: vipAirSignTex }));
  vipAirSign.position.set(43.5, FLOOR_Y + 4.2, 46.2);
  const vipChairMat = new THREE.MeshStandardMaterial({ color: 0xd6cfc2, roughness: 0.55 });
  for (const vx of [38, 43.5, 49]) {
    for (const vz of [36.5, 42.5]) {
      const armchair = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.85, 1.3), vipChairMat);
      armchair.position.set(vx, FLOOR_Y + 0.43, vz);
      group.add(armchair);
    }
  }
  const vipBar = new THREE.Mesh(new THREE.BoxGeometry(12, 1.15, 1.4), darkDeskMat);
  vipBar.position.set(43.5, FLOOR_Y + 0.575, 33.2);
  group.add(vipAirFloor, vipAirGlass, vipAirSign, vipBar);
  buildPerson(39.5, 37.8, 'tourist', 0.4, 145, false);
  buildPerson(46.0, 41.2, 'tourist', -0.6, 146, false);
  // Shoppers & diners in Duty Free & Plaza Gastronómica
  [
    [-14, 41.5, 0.4], [-22, 37.0, -0.5], [-32, 40.5, 0.2],
    [15.2, 39.5, -Math.PI * 0.5], [23.2, 43.5, -Math.PI * 0.5], [31.2, 39.5, Math.PI],
  ].forEach(([x, z, rot], idx) => buildPerson(x, z, 'tourist', rot, idx + 75, true));

  // Overhead Directional Sign to Gates at z = 30
  const toGatesTex = createSignTexture('↑ SALAS DE EMBARQUE • PUERTAS A1 - A3', 'VUELO LA-2462 MADRID  →  PUERTA A1 / MANGA M-01', '#081529', '#10b981');
  const toGatesSign = new THREE.Mesh(new THREE.BoxGeometry(13, 1.5, 0.18), new THREE.MeshBasicMaterial({ map: toGatesTex }));
  toGatesSign.position.set(0, FLOOR_Y + 4.8, 30);
  group.add(toGatesSign);

  // =========================================================================
  // 8. ZONE F: SALA DE EMBARQUE PANORÁMICA PUERTAS A1, A2, A3 (z = 12..28)
  // =========================================================================
  const gateInfos = [
    { x: 0, title: 'PUERTA A1 • VUELO LA-2462', sub: 'MADRID (MAD) • EMBARCANDO POR MANGA M-01', accent: '#10b981' },
    { x: -38, title: 'PUERTA A2 • VUELO IB-6650', sub: 'MIAMI (MIA) • MANGA M-02 EN PREPARACIÓN', accent: '#38bdf8' },
    { x: 38, title: 'PUERTA A3 • VUELO AV-024', sub: 'BOGOTÁ (BOG) • MANGA M-03 CONECTADA', accent: '#f59e0b' },
  ];

  gateInfos.forEach((g, idx) => {
    const gTex = createSignTexture(g.title, g.sub, '#081529', g.accent);
    const gSign = new THREE.Mesh(
      new THREE.BoxGeometry(7.8, 1.45, 0.2),
      new THREE.MeshBasicMaterial({ map: gTex })
    );
    gSign.position.set(g.x, FLOOR_Y + 4.25, 12.6);
    group.add(gSign);

    const podium = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.15, 1.0), darkDeskMat);
    podium.position.set(g.x + 3.4, FLOOR_Y + 0.575, 14.6);
    const podiumTrim = new THREE.Mesh(new THREE.BoxGeometry(2.64, 0.24, 1.04), idx === 0 ? peruRedMat : accentBlueMat);
    podiumTrim.position.set(g.x + 3.4, FLOOR_Y + 0.98, 14.6);
    group.add(podium, podiumTrim);

    // Gate Boarding Agent scanning boarding passes!
    buildPerson(g.x + 3.4, 13.7, 'agent', 0, idx + 90, false);
  });

  // Boarding Queue at Gate A1 (Grupo 1 / Grupo 2 right beside Manga M-01 entrance!)
  buildQueueLine([[1.8, 22.0], [1.8, 14.2]], 0x10b981);
  buildQueueLine([[4.8, 22.0], [4.8, 15.8]], 0x10b981);
  buildPerson(3.3, 16.5, 'tourist', Math.PI, 95, true);
  buildPerson(3.3, 18.4, 'tourist', Math.PI, 96, true);
  buildPerson(3.3, 20.3, 'tourist', Math.PI, 97, true);

  // Waiting Lounge Rows of Airport Seats facing Runway 16L/34R windows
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

  [-26, -15, 15, 26].forEach((sx) => {
    buildSeatRow(sx, 16.5, 6);
    buildSeatRow(sx, 20.5, 6);
    buildSeatRow(sx, 24.5, 6);
  });

  // Indoor Planters lining the main JORGE PALACIOS concourse
  const planterMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.4 });
  const leafMat = new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.8 });
  [
    [-7, 114], [7, 114], [-6.5, 48], [6.5, 48],
    [-6.5, 34], [6.5, 34], [-7, 22], [7, 22],
  ].forEach(([px, pz]) => {
    const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 0.78, 0.82, 10), planterMat);
    pot.position.set(px, FLOOR_Y + 0.41, pz);
    const bush = new THREE.Mesh(new THREE.DodecahedronGeometry(0.92, 1), leafMat);
    bush.position.set(px, FLOOR_Y + 1.5, pz);
    group.add(pot, bush);
  });

  // =========================================================================
  // 9. ICONIC SCULPTURAL ROOF: CENTRAL GLASS DOME + BARREL VAULT + GULL-WING PIER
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

  // (A) South Check-in & Entry Hall Roof (z = 88..124) + Iconic Geodesic Copper-Ribbed Glass Dome!
  const southRoof = new THREE.Mesh(new THREE.BoxGeometry(110, 0.55, 36), roofShellMat);
  southRoof.position.set(0, FLOOR_Y + WALL_H + 0.3, 106);
  southRoof.castShadow = true;
  const southFascia = new THREE.Mesh(new THREE.BoxGeometry(110.6, 0.72, 36.6), copperMat);
  southFascia.position.set(0, FLOOR_Y + WALL_H + 0.15, 106);
  roofGroup.add(southRoof, southFascia);

  const domeGeo = new THREE.SphereGeometry(20, 24, 14, 0, Math.PI * 2, 0, Math.PI * 0.48);
  domeGeo.scale(1.18, 0.46, 0.96);
  const domeGlass = new THREE.Mesh(domeGeo, domeGlassMat);
  domeGlass.position.set(0, FLOOR_Y + WALL_H + 0.45, 106);
  roofGroup.add(domeGlass);

  for (let r = 0; r < 8; r++) {
    const rib = new THREE.Mesh(new THREE.TorusGeometry(20.1, 0.26, 8, 32, Math.PI), copperMat);
    rib.scale.set(1.18, 0.46, 0.96);
    rib.rotation.y = (r / 8) * Math.PI;
    rib.position.set(0, FLOOR_Y + WALL_H + 0.45, 106);
    roofGroup.add(rib);
  }
  const oculus = new THREE.Mesh(new THREE.TorusGeometry(4.6, 0.38, 10, 24), copperMat);
  oculus.rotation.x = Math.PI / 2;
  oculus.position.set(0, FLOOR_Y + WALL_H + 9.2, 106);
  roofGroup.add(oculus);

  // (B) Central Frontier Wing Roof (z = 44..88): Twin Flat Copper-Trim Side Decks + Central Glass Barrel Vault!
  [-36, 36].forEach((sx) => {
    const sideDeck = new THREE.Mesh(new THREE.BoxGeometry(36, 0.5, 44), roofShellMat);
    sideDeck.position.set(sx, FLOOR_Y + WALL_H + 0.3, 66);
    sideDeck.castShadow = true;
    const trim = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.65, 44.2), copperMat);
    trim.position.set(sx + (sx < 0 ? -18.1 : 18.1), FLOOR_Y + WALL_H + 0.2, 66);
    roofGroup.add(sideDeck, trim);
  });

  const spineVaultGeo = new THREE.CylinderGeometry(20.8, 20.8, 46, 20, 1, true, -Math.PI * 0.38, Math.PI * 0.76);
  spineVaultGeo.rotateX(Math.PI / 2);
  spineVaultGeo.scale(1, 0.25, 1);
  const spineVault = new THREE.Mesh(spineVaultGeo, domeGlassMat);
  spineVault.position.set(0, FLOOR_Y + WALL_H - 1.1, 66);
  roofGroup.add(spineVault);

  for (let rz = 46; rz <= 86; rz += 8) {
    const archRib = new THREE.Mesh(new THREE.TorusGeometry(20.9, 0.24, 8, 24, Math.PI * 0.76), copperMat);
    archRib.rotation.z = Math.PI * 0.12;
    archRib.scale.set(1, 0.25, 1);
    archRib.position.set(0, FLOOR_Y + WALL_H - 1.1, rz);
    roofGroup.add(archRib);
  }

  // (C) Sculpted Sweeping Butterfly / Gull-Wing Roof Shells over Airside Concourse (z = 10..44)
  [-1, 1].forEach((side) => {
    const wingRoof = new THREE.Mesh(new THREE.BoxGeometry(62, 0.55, 35), roofShellMat);
    wingRoof.position.set(side * 32, FLOOR_Y + WALL_H + 2.3, 27);
    wingRoof.rotation.z = side * 0.085;
    wingRoof.castShadow = true;

    const wingEdgeN = new THREE.Mesh(new THREE.BoxGeometry(62.6, 0.65, 0.55), copperMat);
    wingEdgeN.position.set(side * 32, FLOOR_Y + WALL_H + 2.3, 9.6);
    wingEdgeN.rotation.z = side * 0.085;
    const wingEdgeS = wingEdgeN.clone();
    wingEdgeS.position.z = 44.4;

    const tipCap = new THREE.Mesh(new THREE.CylinderGeometry(15.2, 15.2, 0.55, 24), roofShellMat);
    tipCap.position.set(side * 54, FLOOR_Y + WALL_H + 4.1, 28);
    tipCap.rotation.z = side * 0.085;

    roofGroup.add(wingRoof, wingEdgeN, wingEdgeS, tipCap);
  });

  // Dramatic Central Copper Sky-Arch crowning Puerta A1
  const centerArch = new THREE.Mesh(new THREE.TorusGeometry(19, 0.48, 10, 32, Math.PI), copperMat);
  centerArch.scale.set(1, 0.44, 1);
  centerArch.position.set(0, FLOOR_Y + WALL_H + 0.5, 12.2);
  roofGroup.add(centerArch);

  group.add(roofGroup);

  // =========================================================================
  // 10. INTERIOR TERMINAL WARM ARCHITECTURAL LIGHTING
  // =========================================================================
  const interiorLights = [];
  const lightCoords = [
    [-26, 108], [26, 108],
    [0, 82],
    [0, 56],
    [-24, 38], [24, 38],
    [0, 18],
  ];
  lightCoords.forEach(([lx, lz]) => {
    const pt = new THREE.PointLight(0xfff4e0, 18, 52, 1.45);
    pt.position.set(lx, FLOOR_Y + 6.4, lz);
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
        l.intensity = 16 + nightFactor * 30;
      });
    },
    update(dt) {
      elapsedAnim += dt;
      cutawayCurrent += (cutawayTarget - cutawayCurrent) * Math.min(1, dt * 6);
      roofGroup.position.y = cutawayCurrent * 22;
      roofGroup.visible = cutawayCurrent < 0.96;

      // Animate suitcases gliding along check-in conveyor belts
      animatedBags.forEach((b) => {
        const u = (elapsedAnim * b.speed + b.phase) % 1;
        b.mesh.position.z = b.zStart + (b.zEnd - b.zStart) * u;
      });

      // Animate grey trays rolling through X-Ray security scanners
      animatedTrays.forEach((t) => {
        const u = (elapsedAnim * t.speed + t.phase) % 1;
        t.mesh.position.z = t.zStart + (t.zEnd - t.zStart) * u;
      });

      // Animate Baggage Claim Carousel (Cinta 1 — smooth oval orbit!)
      carouselBags.forEach((cb) => {
        const a = elapsedAnim * 0.55 + cb.angleOffset;
        cb.mesh.position.set(
          38 + Math.cos(a) * 8.6,
          FLOOR_Y + 0.92,
          78.5 + Math.sin(a) * 3.1
        );
        cb.mesh.rotation.y = -a;
      });

      // Animate Automated BHS Baggage Handling System loop (rectangular circuit!)
      bhsBags.forEach((bb) => {
        const u = (elapsedAnim * 0.14 + bb.offset) % 1;
        let bx = -38;
        let bz = 78.5;
        if (u < 0.32) {
          const s = u / 0.32;
          bx = -46.5 + s * 17.0;
          bz = 73.5;
        } else if (u < 0.5) {
          const s = (u - 0.32) / 0.18;
          bx = -29.5;
          bz = 73.5 + s * 10.0;
        } else if (u < 0.82) {
          const s = (u - 0.5) / 0.32;
          bx = -29.5 - s * 17.0;
          bz = 83.5;
        } else {
          const s = (u - 0.82) / 0.18;
          bx = -46.5;
          bz = 83.5 - s * 10.0;
        }
        bb.mesh.position.set(bx, FLOOR_Y + 1.15, bz);
      });

      // Animate SUNAT Customs Random Traffic Light (alternates Green / Red smoothly!)
      const isGreenLit = Math.sin(elapsedAnim * 1.4) >= 0;
      aduanaGreenLampMat.color.setHex(isGreenLit ? 0x22c55e : 0x052e16);
      aduanaRedLampMat.color.setHex(isGreenLit ? 0x450a0a : 0xef4444);

      // Subtle living motion for queuing tourists & officers
      animatedPeople.forEach((p) => {
        p.mesh.position.y = p.baseY + Math.sin(elapsedAnim * 2.2 + p.phase) * 0.015;
      });
    },
  };
}
