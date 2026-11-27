import * as THREE from 'three';
import {
  createCarpetTexture,
  createCockpitAvionicsTexture,
  createIFEMapTexture,
  createSpaceTagTexture,
  createAircraftRegTexture,
} from '../utils/textures.js';

function createAerodynamicConeGeometry(radius, length, radialSegs = 28, profilePower = 0.56) {
  const pts = [];
  const steps = 16;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps; // 0 = base (radius), 1 = tip (0)
    const r = radius * Math.pow(1 - t, profilePower);
    const y = t * length;
    pts.push(new THREE.Vector2(Math.max(0.01, r), y));
  }
  const geo = new THREE.LatheGeometry(pts, radialSegs);
  geo.rotateX(Math.PI / 2); // Base at z=0, tip at z=+length
  return geo;
}

export function buildHeroAircraft(scene) {
  const root = new THREE.Group();
  root.name = 'HeroAircraft_LA2485';

  // Positioned at Gate 15: Centerline x = -4.2, Nose facing +z (toward terminal), Floor at y = 3.4
  const CX = -4.2;
  const FLOOR_Y = 3.4;
  const AXIS_Y = 4.55;
  const R_OUT = 2.08;

  root.position.set(CX, 0, 0);

  // Materials
  const whiteHullMat = new THREE.MeshStandardMaterial({
    color: 0xf4f7fb,
    roughness: 0.24,
    metalness: 0.26,
    side: THREE.DoubleSide,
  });
  const liveryIndigoMat = new THREE.MeshStandardMaterial({
    color: 0x1e1b6e,
    roughness: 0.3,
    metalness: 0.32,
  });
  const liveryCoralMat = new THREE.MeshStandardMaterial({
    color: 0xe11d48,
    roughness: 0.32,
    metalness: 0.25,
  });
  const cabinWallMat = new THREE.MeshStandardMaterial({
    color: 0xeceff4,
    roughness: 0.58,
    metalness: 0.05,
    side: THREE.DoubleSide,
  });
  const metalMat = new THREE.MeshStandardMaterial({
    color: 0xcbd5e1,
    roughness: 0.22,
    metalness: 0.84,
  });
  const darkMetalMat = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    roughness: 0.45,
    metalness: 0.65,
  });
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0xbde0fe,
    transparent: true,
    opacity: 0.28,
    roughness: 0.06,
    metalness: 0.1,
    depthWrite: false,
  });
  const carpetTex = createCarpetTexture('#102342', '#1d4073');
  const aisleCarpetMat = new THREE.MeshStandardMaterial({ map: carpetTex, roughness: 0.88 });
  const ifeTex = createIFEMapTexture();
  const ifeMat = new THREE.MeshBasicMaterial({ map: ifeTex });

  const cutawayRoofGroup = new THREE.Group();
  cutawayRoofGroup.name = 'HeroAircraftRoof';
  root.add(cutawayRoofGroup);

  // =========================================================================
  // 1. CABIN FLOOR & LOWER BELLY HULL (z = -24.5 to +1.8)
  // =========================================================================
  const cabinLen = 26.3;
  const cabinMidZ = (-24.5 + 1.8) / 2;

  const floorDeck = new THREE.Mesh(new THREE.BoxGeometry(3.55, 0.18, cabinLen), darkMetalMat);
  floorDeck.position.set(0, FLOOR_Y - 0.09, cabinMidZ);
  floorDeck.receiveShadow = true;
  root.add(floorDeck);

  const carpetPlane = new THREE.Mesh(new THREE.PlaneGeometry(3.45, cabinLen - 0.2), aisleCarpetMat);
  carpetPlane.rotation.x = -Math.PI / 2;
  carpetPlane.position.set(0, FLOOR_Y + 0.01, cabinMidZ);
  carpetPlane.receiveShadow = true;
  root.add(carpetPlane);

  // Glowing floor-path LED strips lining center aisle
  const aisleLedMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
  [-0.44, 0.44].forEach((ax) => {
    const strip = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.02, 22.5), aisleLedMat);
    strip.position.set(ax, FLOOR_Y + 0.02, -13.2);
    root.add(strip);
  });

  // Lower curved belly fuselage shell
  const bellyGeo = new THREE.CylinderGeometry(R_OUT, R_OUT, cabinLen, 28, 1, true, Math.PI * 0.62, Math.PI * 0.76);
  bellyGeo.rotateX(Math.PI / 2);
  const bellyMesh = new THREE.Mesh(bellyGeo, whiteHullMat);
  bellyMesh.position.set(0, AXIS_Y, cabinMidZ);
  bellyMesh.castShadow = true;
  root.add(bellyMesh);

  // Belly dark-indigo fairing accent
  const stripeGeo = new THREE.CylinderGeometry(R_OUT + 0.014, R_OUT + 0.014, cabinLen, 28, 1, true, Math.PI * 0.86, Math.PI * 0.28);
  stripeGeo.rotateX(Math.PI / 2);
  const stripeMesh = new THREE.Mesh(stripeGeo, liveryIndigoMat);
  stripeMesh.position.set(0, AXIS_Y, cabinMidZ);
  root.add(stripeMesh);

  // Aircraft Civil Registration Plates (Matrícula aeronáutica OB-2462-P on fuselage sides, tail & wing!)
  const regMat = new THREE.MeshBasicMaterial({
    map: createAircraftRegTexture('OB-2462-P', 'LATAM PERÚ • VUELO LA-2462', '#dc2626'),
  });
  [-1, 1].forEach((side) => {
    // Rear fuselage registration
    const rearReg = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.92, 3.8), regMat);
    rearReg.position.set(side * 2.05, FLOOR_Y + 1.05, -19.8);
    // Forward fuselage registration near Door L1 / nose
    const fwdReg = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.68, 2.8), regMat);
    fwdReg.position.set(side * 2.04, FLOOR_Y + 0.92, -0.8);
    // Tail fin registration
    const tailReg = new THREE.Mesh(new THREE.PlaneGeometry(2.8, 0.7), regMat);
    tailReg.rotation.y = side > 0 ? Math.PI / 2 : -Math.PI / 2;
    tailReg.position.set(side * 0.22, AXIS_Y + 4.4, -27.2);
    root.add(rearReg, fwdReg, tailReg);
  });
  // Upper Starboard Wing registration (visible from aerial / maqueta view!)
  const wingReg = new THREE.Mesh(new THREE.PlaneGeometry(4.8, 1.2), regMat);
  wingReg.rotation.x = -Math.PI / 2;
  wingReg.rotation.z = -0.35;
  wingReg.position.set(-8.8, FLOOR_Y + 0.22, -15.0);
  root.add(wingReg);

  // Open Starboard Forward Belly Cargo Hold Hatch (receiving the Belt Loader at z = -7.8!)
  const cargoHatchFrame = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.15, 1.85), darkMetalMat);
  cargoHatchFrame.position.set(-1.95, 2.95, -7.8);
  const cargoDoorOpen = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.1, 1.75), whiteHullMat);
  cargoDoorOpen.position.set(-2.35, 3.65, -7.8);
  cargoDoorOpen.rotation.z = -1.15;
  root.add(cargoHatchFrame, cargoDoorOpen);

  // =========================================================================
  // 2. SIDE FUSELAGE WALLS WITH WINDOWS & OPEN DOOR L1
  // =========================================================================
  const buildWallSection = (sideSign, zStart, zEnd, hasWindows = true) => {
    const len = Math.abs(zEnd - zStart);
    if (len < 0.05) return;
    const midZ = (zStart + zEnd) / 2;

    const lowerWall = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.08, len), cabinWallMat);
    lowerWall.position.set(sideSign * 1.88, FLOOR_Y + 0.54, midZ);
    const lowerExt = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.12, len), whiteHullMat);
    lowerExt.position.set(sideSign * 1.98, FLOOR_Y + 0.56, midZ);
    root.add(lowerWall, lowerExt);

    // Exterior airline livery cheatline (Indigo + Coral accent)
    const cheatline = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.22, len), liveryIndigoMat);
    cheatline.position.set(sideSign * 2.03, FLOOR_Y + 0.78, midZ);
    const coralLine = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.08, len), liveryCoralMat);
    coralLine.position.set(sideSign * 2.035, FLOOR_Y + 0.62, midZ);
    root.add(cheatline, coralLine);

    const upperWall = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.7, len), cabinWallMat);
    upperWall.position.set(sideSign * 1.84, FLOOR_Y + 2.1, midZ);
    const upperExt = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.72, len), whiteHullMat);
    upperExt.position.set(sideSign * 1.94, FLOOR_Y + 2.1, midZ);
    root.add(upperWall, upperExt);

    if (hasWindows) {
      const winGlass = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.66, len), glassMat);
      winGlass.position.set(sideSign * 1.92, FLOOR_Y + 1.41, midZ);
      root.add(winGlass);

      const spacing = 1.2;
      const numPillars = Math.max(1, Math.floor(len / spacing));
      for (let i = 0; i <= numPillars; i++) {
        const pz = zStart + (len * i) / numPillars;
        const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.74, 0.44), cabinWallMat);
        pillar.position.set(sideSign * 1.9, FLOOR_Y + 1.41, pz);
        root.add(pillar);
      }
    } else {
      const midSolid = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.72, len), whiteHullMat);
      midSolid.position.set(sideSign * 1.92, FLOOR_Y + 1.41, midZ);
      root.add(midSolid);
    }
  };

  buildWallSection(1, -2.5, 0.6, false);
  buildWallSection(1, -24.5, -4.5, true);
  buildWallSection(-1, -4.5, 0.6, false);
  buildWallSection(-1, -24.5, -4.5, true);

  // Door L1 frame & swung-open exterior cabin plug door
  const doorFrameTop = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.22, 2.05), metalMat);
  doorFrameTop.position.set(1.94, FLOOR_Y + 2.38, -3.5);
  const openDoorPanel = new THREE.Mesh(new THREE.BoxGeometry(0.16, 2.2, 1.1), whiteHullMat);
  openDoorPanel.position.set(2.22, FLOOR_Y + 1.15, -2.18);
  openDoorPanel.rotation.y = 0.25;
  root.add(doorFrameTop, openDoorPanel);

  // =========================================================================
  // 3. REMOVABLE UPPER FUSELAGE ROOF CROWN & OVERHEAD BINS
  // =========================================================================
  const roofShellGeo = new THREE.CylinderGeometry(R_OUT, R_OUT, cabinLen, 28, 1, true, -Math.PI * 0.34, Math.PI * 0.68);
  roofShellGeo.rotateX(Math.PI / 2);
  const roofShell = new THREE.Mesh(roofShellGeo, whiteHullMat);
  roofShell.position.set(0, AXIS_Y, cabinMidZ);
  roofShell.castShadow = true;
  cutawayRoofGroup.add(roofShell);

  // Cabin ceiling Sky Interior LED mood cove strips
  const moodStripMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
  [-0.58, 0.58].forEach((mx) => {
    const cove = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.06, 20.5), moodStripMat);
    cove.position.set(mx, AXIS_Y + 1.72, -13.8);
    cutawayRoofGroup.add(cove);
  });

  // Sculpted Overhead Luggage Bins with latching handles
  const binMat = new THREE.MeshStandardMaterial({ color: 0xf4f7fb, roughness: 0.42 });
  [-1.22, 1.22].forEach((bx) => {
    const bin = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.55, 19.6), binMat);
    bin.position.set(bx, FLOOR_Y + 2.28, -14.5);
    cutawayRoofGroup.add(bin);
  });

  // =========================================================================
  // 4. ORGANIC AERODYNAMIC NOSE CONE & WALKABLE COCKPIT WITH PILOTS!
  // =========================================================================
  const smoothNoseGeo = createAerodynamicConeGeometry(R_OUT * 0.96, 4.4, 28, 0.52);
  const noseCone = new THREE.Mesh(smoothNoseGeo, whiteHullMat);
  noseCone.position.set(0, AXIS_Y - 0.16, 1.65);
  noseCone.castShadow = true;
  root.add(noseCone);

  const cockpitLower = new THREE.Mesh(new THREE.BoxGeometry(3.4, 1.1, 1.4), whiteHullMat);
  cockpitLower.position.set(0, FLOOR_Y + 0.45, 1.15);
  root.add(cockpitLower);

  const cockpitGlassMat = new THREE.MeshPhysicalMaterial({
    color: 0x67e8f9,
    transparent: true,
    opacity: 0.25,
    roughness: 0.06,
    metalness: 0.18,
    depthWrite: false,
  });
  const frontWindshield = new THREE.Mesh(new THREE.BoxGeometry(2.65, 1.05, 0.08), cockpitGlassMat);
  frontWindshield.position.set(0, FLOOR_Y + 1.48, 1.68);
  frontWindshield.rotation.x = -0.34;
  root.add(frontWindshield);

  [-1.25, 0, 1.25].forEach((mx) => {
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.11, 1.1, 0.12), darkMetalMat);
    post.position.set(mx, FLOOR_Y + 1.48, 1.68);
    post.rotation.x = -0.34;
    root.add(post);
  });

  [-1, 1].forEach((side) => {
    const sideWin = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.95, 1.25), cockpitGlassMat);
    sideWin.position.set(side * 1.56, FLOOR_Y + 1.45, 1.12);
    sideWin.rotation.y = side * -0.22;
    root.add(sideWin);
  });

  // Glowing Multi-Screen Glass Cockpit Avionics Dashboard
  const avionicsTex = createCockpitAvionicsTexture();
  const dashBody = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.82, 0.72), darkMetalMat);
  dashBody.position.set(0, FLOOR_Y + 0.72, 1.38);
  const avionicsPanel = new THREE.Mesh(
    new THREE.PlaneGeometry(2.55, 0.56),
    new THREE.MeshBasicMaterial({ map: avionicsTex })
  );
  avionicsPanel.position.set(0, FLOOR_Y + 0.84, 1.01);
  avionicsPanel.rotation.y = Math.PI;
  avionicsPanel.rotation.x = 0.22;
  root.add(dashBody, avionicsPanel);

  // Center throttle quadrant pedestal
  const pedestal = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.65, 1.05), darkMetalMat);
  pedestal.position.set(0, FLOOR_Y + 0.35, 0.72);
  root.add(pedestal);
  [-0.08, 0.08].forEach((tx) => {
    const lever = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.26, 6), metalMat);
    lever.position.set(tx, FLOOR_Y + 0.78, 0.85);
    lever.rotation.x = 0.3;
    const knob = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.04, 0.06), darkMetalMat);
    knob.position.set(tx, FLOOR_Y + 0.9, 0.88);
    root.add(lever, knob);
  });

  // Dual Pilot Seats + Captain & First Officer figures + Control Yokes
  const pilotSeatMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.72 });
  const pilotShirtMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.6 });
  const skinMat = new THREE.MeshStandardMaterial({ color: 0xe8be98, roughness: 0.7 });

  [-0.68, 0.68].forEach((px) => {
    const seat = new THREE.Group();
    const base = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.48, 0.54), pilotSeatMat);
    base.position.y = 0.24;
    const back = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.82, 0.14), pilotSeatMat);
    back.position.set(0, 0.78, -0.22);
    const headrest = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.22, 0.14), pilotSeatMat);
    headrest.position.set(0, 1.24, -0.22);

    // Seated Pilot figure (white uniform shirt + dark shoulders)
    const pTorso = new THREE.Mesh(new THREE.CapsuleGeometry(0.16, 0.34, 6, 8), pilotShirtMat);
    pTorso.position.set(0, 0.78, -0.02);
    const pHead = new THREE.Mesh(new THREE.SphereGeometry(0.145, 10, 10), skinMat);
    pHead.position.set(0, 1.18, 0.02);

    seat.add(base, back, headrest, pTorso, pHead);
    seat.position.set(px, FLOOR_Y, 0.28);
    root.add(seat);

    const yokeStem = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.52, 8), darkMetalMat);
    yokeStem.position.set(px, FLOOR_Y + 0.36, 0.84);
    const yokeBar = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.05, 0.05), darkMetalMat);
    yokeBar.position.set(px, FLOOR_Y + 0.62, 0.84);
    root.add(yokeStem, yokeBar);
  });

  const overheadPanel = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.12, 0.95), darkMetalMat);
  overheadPanel.position.set(0, FLOOR_Y + 2.08, 0.72);
  overheadPanel.rotation.x = 0.25;
  cutawayRoofGroup.add(overheadPanel);

  [-1.25, 1.25].forEach((bx) => {
    const bulk = new THREE.Mesh(new THREE.BoxGeometry(1.15, 2.35, 0.16), cabinWallMat);
    bulk.position.set(bx, FLOOR_Y + 1.18, -1.65);
    root.add(bulk);
  });

  // =========================================================================
  // 5. FORWARD GALLEY, TROLLEY & PASSENGER CABIN SEATS (Rows 1–12)
  // =========================================================================
  const galley = new THREE.Mesh(new THREE.BoxGeometry(0.85, 2.1, 1.6), metalMat);
  galley.position.set(-1.38, FLOOR_Y + 1.05, -3.5);
  const coffeeMaker = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.45, 0.45), darkMetalMat);
  coffeeMaker.position.set(-1.12, FLOOR_Y + 1.22, -3.5);
  // In-flight aluminum drink service cart docked in galley
  const drinkCart = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.92, 0.78), metalMat);
  drinkCart.position.set(-0.78, FLOOR_Y + 0.46, -3.5);
  root.add(galley, coffeeMaker, drinkCart);

  const exitSign = new THREE.Mesh(
    new THREE.BoxGeometry(0.08, 0.18, 0.48),
    new THREE.MeshBasicMaterial({ color: 0x10b981 })
  );
  exitSign.position.set(1.86, FLOOR_Y + 2.3, -3.5);
  root.add(exitSign);

  // Clear Interior Aircraft Space Labels (so during walkthrough you know each section of the plane!)
  const addCabinTag = (title, sub, x, y, z, accent = '#38bdf8', w = 1.6, rotY = 0) => {
    const t = new THREE.Mesh(
      new THREE.PlaneGeometry(w, w * 0.24),
      new THREE.MeshBasicMaterial({ map: createSpaceTagTexture(title, sub, accent), side: THREE.DoubleSide })
    );
    t.position.set(x, y, z);
    t.rotation.y = rotY;
    root.add(t);
  };
  addCabinTag('CABINA DE PILOTOS', 'COCKPIT LA-2462', 0, FLOOR_Y + 2.15, -1.72, '#10b981', 1.45, Math.PI);
  addCabinTag('CLASE BUSINESS', 'FILAS 1 - 3', 0, FLOOR_Y + 2.25, -5.6, '#38bdf8', 1.4, 0);
  addCabinTag('CLASE ECONOMY • ASIENTO 4A', 'VENTANILLA SOBRE EL ALA', 0, FLOOR_Y + 2.25, -10.8, '#facc15', 1.7, 0);

  // Realistic Contoured Airline Seats with Armrests & IFE Route Map Screens (LIM -> MAD!)
  const bizSeatMat = new THREE.MeshStandardMaterial({ color: 0x1e1b6e, roughness: 0.48 });
  const ecoSeatMat = new THREE.MeshStandardMaterial({ color: 0x1e3a5f, roughness: 0.58 });
  const headrestMat = new THREE.MeshStandardMaterial({ color: 0xe11d48, roughness: 0.65 });

  const buildCabinSeat = (x, z, isBusiness) => {
    const s = new THREE.Group();
    const mat = isBusiness ? bizSeatMat : ecoSeatMat;
    const w = isBusiness ? 0.56 : 0.50;

    const leg = new THREE.Mesh(new THREE.BoxGeometry(w * 0.75, 0.36, 0.42), darkMetalMat);
    leg.position.y = 0.18;
    const cushion = new THREE.Mesh(new THREE.BoxGeometry(w, 0.15, 0.52), mat);
    cushion.position.set(0, 0.42, 0);
    const backrest = new THREE.Mesh(new THREE.BoxGeometry(w, 0.88, 0.13), mat);
    backrest.position.set(0, 0.86, -0.22);
    backrest.rotation.x = -0.14;
    const antimacassar = new THREE.Mesh(new THREE.BoxGeometry(w * 0.74, 0.2, 0.145), headrestMat);
    antimacassar.position.set(0, 1.14, -0.25);
    antimacassar.rotation.x = -0.14;
    // Armrests
    [-w / 2, w / 2].forEach((ax) => {
      const arm = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.06, 0.36), darkMetalMat);
      arm.position.set(ax, 0.64, -0.02);
      s.add(arm);
    });
    // Seatback In-Flight Entertainment Display (LIM -> MAD route map!)
    const ife = new THREE.Mesh(new THREE.PlaneGeometry(0.28, 0.17), ifeMat);
    ife.position.set(0, 0.95, -0.295);
    ife.rotation.y = Math.PI;
    ife.rotation.x = 0.14;

    s.add(leg, cushion, backrest, antimacassar, ife);
    s.position.set(x, FLOOR_Y, z);
    root.add(s);
  };

  [-6.0, -7.6, -9.2].forEach((rz) => {
    buildCabinSeat(-1.38, rz, true);
    buildCabinSeat(-0.78, rz, true);
    buildCabinSeat(0.78, rz, true);
    buildCabinSeat(1.38, rz, true);
  });

  for (let row = 0; row < 9; row++) {
    const rz = -11.0 - row * 1.4;
    buildCabinSeat(-1.42, rz, false);
    buildCabinSeat(-0.84, rz, false);
    buildCabinSeat(0.84, rz, false);
    buildCabinSeat(1.42, rz, false);
  }

  const aftWall = new THREE.Mesh(new THREE.BoxGeometry(3.6, 2.5, 0.24), cabinWallMat);
  aftWall.position.set(0, FLOOR_Y + 1.25, -24.4);
  root.add(aftWall);

  const cabinLights = [];
  [0.2, -3.5, -10.5, -18.5].forEach((lz) => {
    const pt = new THREE.PointLight(0xe0f2fe, 5.5, 11, 1.6);
    pt.position.set(0, FLOOR_Y + 2.25, lz);
    root.add(pt);
    cabinLights.push(pt);
  });

  // =========================================================================
  // 6. SMOOTH TAPERED TAIL CONE & STABILIZERS (z = -24.5 to -34.2)
  // =========================================================================
  const tailGeo = createAerodynamicConeGeometry(R_OUT, 9.8, 28, 0.85);
  tailGeo.rotateY(Math.PI); // Tip points toward -z
  const tailCone = new THREE.Mesh(tailGeo, whiteHullMat);
  tailCone.position.set(0, AXIS_Y + 0.18, -24.5);
  tailCone.castShadow = true;
  root.add(tailCone);

  // Swept Vertical Tail Fin (Indigo + Coral stripe livery)
  const tailShape = new THREE.Shape();
  tailShape.moveTo(0, 0);
  tailShape.lineTo(5.8, 0);
  tailShape.lineTo(2.4, 6.6);
  tailShape.lineTo(0.2, 6.6);
  tailShape.closePath();
  const tailExtrude = new THREE.ExtrudeGeometry(tailShape, { depth: 0.34, bevelEnabled: true, bevelThickness: 0.05, bevelSize: 0.05 });
  tailExtrude.rotateY(-Math.PI / 2);
  const tailFin = new THREE.Mesh(tailExtrude, liveryIndigoMat);
  tailFin.position.set(0.17, AXIS_Y + 1.2, -25.4);
  tailFin.castShadow = true;
  root.add(tailFin);

  const hStabShape = new THREE.Shape();
  hStabShape.moveTo(0, 0);
  hStabShape.lineTo(6.0, -2.5);
  hStabShape.lineTo(6.0, -3.5);
  hStabShape.lineTo(0, -2.4);
  hStabShape.closePath();
  const hStabGeo = new THREE.ExtrudeGeometry(hStabShape, { depth: 0.22, bevelEnabled: false });
  hStabGeo.rotateX(Math.PI / 2);
  const hStabR = new THREE.Mesh(hStabGeo, whiteHullMat);
  hStabR.position.set(0.5, AXIS_Y + 0.5, -28.8);
  const hStabL = hStabR.clone();
  hStabL.scale.x = -1;
  hStabL.position.x = -0.5;
  root.add(hStabR, hStabL);

  // =========================================================================
  // 7. SWEPT WINGS, SHARKLETS & HIGH-BYPASS TURBOFAN ENGINES
  // =========================================================================
  const wingShape = new THREE.Shape();
  wingShape.moveTo(0, 0);
  wingShape.lineTo(15.0, -6.3);
  wingShape.lineTo(15.0, -7.8);
  wingShape.lineTo(0, -5.2);
  wingShape.closePath();
  const wingGeo = new THREE.ExtrudeGeometry(wingShape, { depth: 0.36, bevelEnabled: true, bevelThickness: 0.05, bevelSize: 0.05 });
  wingGeo.rotateX(Math.PI / 2);

  const wingPort = new THREE.Mesh(wingGeo, whiteHullMat);
  wingPort.position.set(1.75, FLOOR_Y + 0.15, -10.8);
  wingPort.castShadow = true;
  wingPort.receiveShadow = true;

  const wingStarboard = wingPort.clone();
  wingStarboard.scale.x = -1;
  wingStarboard.position.x = -1.75;
  root.add(wingPort, wingStarboard);

  const buildWinglet = (side, navColor) => {
    const wlet = new THREE.Mesh(new THREE.BoxGeometry(0.16, 1.95, 1.5), liveryCoralMat);
    wlet.position.set(side * 16.75, FLOOR_Y + 0.9, -17.8);
    wlet.rotation.z = -side * 0.22;
    const nav = new THREE.Mesh(
      new THREE.SphereGeometry(0.18, 8, 8),
      new THREE.MeshBasicMaterial({ color: navColor })
    );
    nav.position.set(side * 16.95, FLOOR_Y + 0.25, -17.1);
    root.add(wlet, nav);
  };
  buildWinglet(1, 0xef4444);
  buildWinglet(-1, 0x22c55e);

  const fanRotors = [];
  [-5.8, 5.8].forEach((ex) => {
    const eng = new THREE.Group();
    eng.position.set(ex, FLOOR_Y - 0.85, -11.4);

    const pylon = new THREE.Mesh(new THREE.BoxGeometry(0.45, 1.15, 3.0), metalMat);
    pylon.position.set(0, 0.82, -0.5);

    const nacelle = new THREE.Mesh(
      new THREE.CylinderGeometry(1.14, 1.0, 3.7, 24, 1, true),
      liveryIndigoMat
    );
    nacelle.rotation.x = Math.PI / 2;
    nacelle.castShadow = true;

    const lip = new THREE.Mesh(new THREE.TorusGeometry(1.08, 0.13, 12, 24), metalMat);
    lip.position.z = 1.84;

    const exhaust = new THREE.Mesh(new THREE.ConeGeometry(0.62, 1.5, 16), darkMetalMat);
    exhaust.rotation.x = -Math.PI / 2;
    exhaust.position.z = -2.25;

    const rotor = new THREE.Group();
    rotor.position.z = 1.38;
    const spinner = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.65, 14), darkMetalMat);
    spinner.rotation.x = Math.PI / 2;
    rotor.add(spinner);

    for (let b = 0; b < 14; b++) {
      const blade = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.94, 0.04), metalMat);
      const a = (b / 14) * Math.PI * 2;
      blade.position.set(Math.cos(a) * 0.48, Math.sin(a) * 0.48, -0.1);
      blade.rotation.z = a + Math.PI / 2;
      blade.rotation.y = 0.35;
      rotor.add(blade);
    }
    fanRotors.push(rotor);

    eng.add(pylon, nacelle, lip, exhaust, rotor);
    root.add(eng);
  });

  // =========================================================================
  // 8. DETAILED LANDING GEAR WITH WHEEL-WELL DOORS & CHROME OLEO STRUTS
  // =========================================================================
  const tireMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.92 });
  const buildGear = (gx, gz, wheelRadius, wheelOffset) => {
    const g = new THREE.Group();
    const strut = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.12, 2.55, 12), metalMat);
    strut.position.y = 1.55;
    const door = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.3, 0.95), whiteHullMat);
    door.position.set(0.38, 2.1, 0);
    const wGeo = new THREE.CylinderGeometry(wheelRadius, wheelRadius, 0.3, 16);
    wGeo.rotateZ(Math.PI / 2);
    const rimGeo = new THREE.CylinderGeometry(wheelRadius * 0.48, wheelRadius * 0.48, 0.34, 12);
    rimGeo.rotateZ(Math.PI / 2);
    [-wheelOffset, wheelOffset].forEach((ox) => {
      const w = new THREE.Mesh(wGeo, tireMat);
      w.position.set(ox, wheelRadius, 0);
      const r = new THREE.Mesh(rimGeo, metalMat);
      r.position.set(ox, wheelRadius, 0);
      g.add(w, r);
    });
    g.add(strut, door);
    g.position.set(gx, 0, gz);
    root.add(g);
  };

  buildGear(0, 1.9, 0.42, 0.28);
  buildGear(-3.5, -14.5, 0.58, 0.44);
  buildGear(3.5, -14.5, 0.58, 0.44);

  const beaconMat = new THREE.MeshBasicMaterial({ color: 0xff2222 });
  const topBeacon = new THREE.Mesh(new THREE.SphereGeometry(0.18, 8, 8), beaconMat);
  topBeacon.position.set(0, AXIS_Y + R_OUT + 0.14, -10.5);
  cutawayRoofGroup.add(topBeacon);

  scene.add(root);

  let cutawayTarget = 0;
  let cutawayCurrent = 0;

  return {
    group: root,
    cutawayRoofGroup,
    setCutaway(enabled) {
      cutawayTarget = enabled ? 1 : 0;
    },
    setNightIntensity(nightFactor) {
      cabinLights.forEach((l) => {
        l.intensity = 5.5 + nightFactor * 9.5;
      });
    },
    update(elapsed, dt) {
      fanRotors.forEach((r) => {
        r.rotation.z += dt * 4.8;
      });
      const blink = Math.sin(elapsed * 5.2) > 0.4;
      beaconMat.color.setHex(blink ? 0xff2222 : 0x450a0a);

      cutawayCurrent += (cutawayTarget - cutawayCurrent) * Math.min(1, dt * 6);
      cutawayRoofGroup.position.y = cutawayCurrent * 10;
      cutawayRoofGroup.visible = cutawayCurrent < 0.96;
    },
  };
}
