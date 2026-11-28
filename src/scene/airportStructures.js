import * as THREE from 'three';
import {
  createSignTexture,
  createFuelTankLabelTexture,
  createSpaceTagTexture,
  createAircraftRegTexture,
  createCheckeredShelterTexture,
} from '../utils/textures.js';

// STATIC AIRPORT INFRASTRUCTURE + STATIC PARKED AIRCRAFT (ZERO moving planes, ZERO vehicles, ZERO people!)
export function buildAirportStructures(scene) {
  const group = new THREE.Group();
  group.name = 'AirportStructures_Static';

  const whiteConcreteMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.62, metalness: 0.12 });
  const slateDarkMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.42, metalness: 0.55 });
  const tealAccentMat = new THREE.MeshStandardMaterial({ color: 0x0d9488, roughness: 0.35, metalness: 0.4 });
  const metalSilverMat = new THREE.MeshStandardMaterial({ color: 0xdbe4ee, roughness: 0.25, metalness: 0.78 });
  const fireRedMat = new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.38, metalness: 0.25 });
  const safetyYellowMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.45, metalness: 0.2 });
  const greenGlassMat = new THREE.MeshPhysicalMaterial({
    color: 0x134e4a,
    roughness: 0.08,
    metalness: 0.3,
    transparent: true,
    opacity: 0.7,
  });
  const tireMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.92 });

  // Clean reusable STATIC parked commercial jet (zero animation, zero movement, zero people!)
  const buildStaticParkedJet = ({ reg, subtitle, tailColor = 0x0d9488, accentHex = '#0d9488', scale = 1.0 }) => {
    const jet = new THREE.Group();
    jet.name = `StaticAircraft_${reg}`;
    const tailMat = new THREE.MeshStandardMaterial({ color: tailColor, roughness: 0.34, metalness: 0.3 });

    // Fuselage (+z = nose, -z = tail)
    const fuse = new THREE.Mesh(new THREE.CylinderGeometry(1.65, 1.65, 21.5, 22), whiteConcreteMat);
    fuse.rotation.x = Math.PI / 2;
    fuse.position.set(0, 3.65, -2.0);
    fuse.castShadow = true;

    const nose = new THREE.Mesh(new THREE.ConeGeometry(1.65, 4.6, 20), whiteConcreteMat);
    nose.rotation.x = Math.PI / 2;
    nose.position.set(0, 3.55, 11.05);
    nose.castShadow = true;

    const windshield = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.55, 1.2), slateDarkMat);
    windshield.position.set(0, 4.35, 9.6);

    const tailCone = new THREE.Mesh(new THREE.ConeGeometry(1.65, 6.8, 20), whiteConcreteMat);
    tailCone.rotation.x = -Math.PI / 2;
    tailCone.position.set(0, 3.78, -16.15);

    // Swept vertical tail fin & horizontal stabilizers
    const finShape = new THREE.Shape();
    finShape.moveTo(0, 0);
    finShape.lineTo(4.6, 0);
    finShape.lineTo(2.1, 5.4);
    finShape.lineTo(0.2, 5.4);
    finShape.closePath();
    const finGeo = new THREE.ExtrudeGeometry(finShape, { depth: 0.28, bevelEnabled: false });
    finGeo.rotateY(-Math.PI / 2);
    const fin = new THREE.Mesh(finGeo, tailMat);
    fin.position.set(0.14, 4.7, -14.2);
    fin.castShadow = true;

    const hStab = new THREE.Mesh(new THREE.BoxGeometry(10.2, 0.22, 2.2), whiteConcreteMat);
    hStab.position.set(0, 4.15, -16.8);

    // Swept wings + winglets + 2 turbofan engines
    const wingShape = new THREE.Shape();
    wingShape.moveTo(0, 0);
    wingShape.lineTo(12.2, -4.8);
    wingShape.lineTo(12.2, -6.1);
    wingShape.lineTo(0, -4.0);
    wingShape.closePath();
    const wingGeo = new THREE.ExtrudeGeometry(wingShape, { depth: 0.32, bevelEnabled: false });
    wingGeo.rotateX(Math.PI / 2);
    const wingL = new THREE.Mesh(wingGeo, whiteConcreteMat);
    wingL.position.set(1.4, 3.1, 0.4);
    wingL.castShadow = true;
    const wingR = wingL.clone();
    wingR.scale.x = -1;
    wingR.position.x = -1.4;

    [-1, 1].forEach((side) => {
      const wlet = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.5, 1.15), tailMat);
      wlet.position.set(side * 13.6, 3.7, -5.2);
      wlet.rotation.z = -side * 0.22;
      const eng = new THREE.Mesh(new THREE.CylinderGeometry(0.88, 0.78, 3.1, 18), tailMat);
      eng.rotation.x = Math.PI / 2;
      eng.position.set(side * 4.8, 2.25, -0.4);
      const intake = new THREE.Mesh(new THREE.CylinderGeometry(0.82, 0.82, 0.22, 18), slateDarkMat);
      intake.rotation.x = Math.PI / 2;
      intake.position.set(side * 4.8, 2.25, 1.12);
      jet.add(wlet, eng, intake);
    });

    // Landing gear struts & tires
    [[0, 9.2], [-3.1, -3.4], [3.1, -3.4]].forEach(([gx, gz]) => {
      const strut = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 2.2, 8), metalSilverMat);
      strut.position.set(gx, 1.35, gz);
      const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.55, 12), tireMat);
      wheel.rotation.z = Math.PI / 2;
      wheel.position.set(gx, 0.42, gz);
      jet.add(strut, wheel);
    });

    // Registration plate on both sides of fuselage
    const regMat = new THREE.MeshBasicMaterial({ map: createAircraftRegTexture(reg, subtitle, accentHex) });
    [-1, 1].forEach((side) => {
      const plate = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.82, 3.6), regMat);
      plate.position.set(side * 1.68, 3.85, -8.5);
      jet.add(plate);
    });

    jet.add(fuse, nose, windshield, tailCone, fin, hStab, wingL, wingR);
    jet.scale.setScalar(scale);
    return jet;
  };

  // =========================================================================
  // 1. TORRE DE CONTROL (ATC — West Hexagonal Architectural Tower at x = -80, z = 24)
  // =========================================================================
  const tower = new THREE.Group();
  tower.name = 'TorreDeControl';
  tower.position.set(-80, 0, 24);

  const towerBase = new THREE.Mesh(new THREE.BoxGeometry(18, 6.5, 15), slateDarkMat);
  towerBase.position.y = 3.25;
  towerBase.castShadow = true;
  const baseAccent = new THREE.Mesh(new THREE.BoxGeometry(18.3, 1.2, 15.3), tealAccentMat);
  baseAccent.position.y = 5.6;

  const atcSign = new THREE.Mesh(
    new THREE.BoxGeometry(14, 2.1, 0.26),
    new THREE.MeshBasicMaterial({ map: createSignTexture('TORRE DE CONTROL • ATC', 'CONTROL DE PISTA 09 / 27 Y TRÁFICO AÉREO', '#0f172a', '#22d3ee') })
  );
  atcSign.position.set(0, 4.4, 7.75);
  tower.add(towerBase, baseAccent, atcSign);

  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(3.2, 5.0, 30, 6), slateDarkMat);
  shaft.position.y = 20.5;
  shaft.castShadow = true;
  const shaftGlass = new THREE.Mesh(new THREE.BoxGeometry(1.4, 28, 7.6), greenGlassMat);
  shaftGlass.position.set(0, 20.5, 0);
  tower.add(shaft, shaftGlass);

  const collar = new THREE.Mesh(new THREE.CylinderGeometry(7.8, 4.2, 3.2, 8), tealAccentMat);
  collar.position.y = 36.8;
  const consoleRing = new THREE.Mesh(new THREE.CylinderGeometry(4.8, 4.8, 1.4, 8), new THREE.MeshBasicMaterial({ color: 0x22d3ee }));
  consoleRing.position.y = 40.4;
  const glassCab = new THREE.Mesh(new THREE.CylinderGeometry(9.0, 7.4, 4.6, 8), greenGlassMat);
  glassCab.position.y = 41.2;
  const cabRoof = new THREE.Mesh(new THREE.CylinderGeometry(6.8, 9.8, 1.5, 8), slateDarkMat);
  cabRoof.position.y = 44.3;
  tower.add(collar, consoleRing, glassCab, cabRoof);

  const radarPivot = new THREE.Group();
  radarPivot.position.set(0, 46.0, 0);
  const radarMast = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.48, 2.2, 8), slateDarkMat);
  const radarBar = new THREE.Mesh(new THREE.BoxGeometry(6.2, 0.82, 0.48), whiteConcreteMat);
  radarBar.position.y = 1.3;
  radarPivot.add(radarMast, radarBar);
  tower.add(radarPivot);

  const beaconMat = new THREE.MeshBasicMaterial({ color: 0xff2222 });
  const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.48, 10, 10), beaconMat);
  beacon.position.set(3.2, 47.8, 0);
  tower.add(beacon);
  group.add(tower);

  // =========================================================================
  // 2. MANTENIMIENTO Y HANGARES (Clean MRO Hangar Infrastructure at x = -112, z = -14)
  // =========================================================================
  const hangar = new THREE.Group();
  hangar.name = 'MantenimientoYHangares';
  hangar.position.set(-112, 0, -14);

  const hangarWallMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.6, metalness: 0.3 });
  const pad = new THREE.Mesh(new THREE.PlaneGeometry(56, 44), new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.9 }));
  pad.rotation.x = -Math.PI / 2;
  pad.position.set(6, 0.04, 0);

  const backWall = new THREE.Mesh(new THREE.BoxGeometry(1.2, 13.5, 36), hangarWallMat);
  backWall.position.set(-18, 6.75, 0);
  const sideN = new THREE.Mesh(new THREE.BoxGeometry(36, 13.5, 1.2), hangarWallMat);
  sideN.position.set(0, 6.75, -18);
  const sideS = sideN.clone();
  sideS.position.z = 18;
  const roofGeo = new THREE.CylinderGeometry(18.5, 18.5, 37, 20, 1, false, 0, Math.PI);
  roofGeo.rotateZ(Math.PI / 2);
  roofGeo.scale(1, 0.36, 1);
  const hangarRoof = new THREE.Mesh(roofGeo, slateDarkMat);
  hangarRoof.position.set(0, 13.4, 0);

  const doorL = new THREE.Mesh(new THREE.BoxGeometry(0.8, 13.0, 7.5), tealAccentMat);
  doorL.position.set(17.8, 6.5, -14.2);
  const doorR = doorL.clone();
  doorR.position.z = 14.2;

  const hangarSign = new THREE.Mesh(
    new THREE.BoxGeometry(0.24, 2.4, 16),
    new THREE.MeshBasicMaterial({ map: createSignTexture('MANTENIMIENTO Y HANGARES MRO', 'INFRAESTRUCTURA DE TALLER AERONÁUTICO', '#0f172a', '#22d3ee') })
  );
  hangarSign.position.set(18.2, 14.8, 0);

  // Static aircraft parked inside MRO Hangar + yellow workstands
  const hLine = new THREE.Mesh(new THREE.PlaneGeometry(42, 0.45), new THREE.MeshBasicMaterial({ color: 0xfacc15 }));
  hLine.rotation.x = -Math.PI / 2;
  hLine.position.set(2, 0.06, 0);
  [-7.5, 7.5].forEach((sz) => {
    const scaff = new THREE.Mesh(new THREE.BoxGeometry(10, 3.2, 2.0), safetyYellowMat);
    scaff.position.set(-2, 1.6, sz);
    hangar.add(scaff);
  });
  const hangarJet = buildStaticParkedJet({
    reg: 'OB-194-MRO',
    subtitle: 'MANTENIMIENTO MRO',
    tailColor: 0x0d9488,
    accentHex: '#0d9488',
    scale: 0.84,
  });
  hangarJet.rotation.y = Math.PI / 2; // Nose facing East out of open hangar doors
  hangarJet.position.set(0, 0, 0);

  hangar.add(pad, backWall, sideN, sideS, hangarRoof, doorL, doorR, hangarSign, hLine, hangarJet);
  group.add(hangar);

  // =========================================================================
  // 3. TERMINAL DE CARGA (Clean Cargo Warehouse Infrastructure at x = +122, z = 44)
  // =========================================================================
  const cargoGroup = new THREE.Group();
  cargoGroup.name = 'TerminalDeCarga';
  cargoGroup.position.set(122, 0, 44);

  const cargoPad = new THREE.Mesh(new THREE.PlaneGeometry(62, 54), new THREE.MeshStandardMaterial({ color: 0x3f4754, roughness: 0.9 }));
  cargoPad.rotation.x = -Math.PI / 2;
  cargoPad.position.y = 0.04;

  const warehouse = new THREE.Mesh(new THREE.BoxGeometry(42, 11, 26), hangarWallMat);
  warehouse.position.set(0, 5.5, -8);
  warehouse.castShadow = true;
  const whStripe = new THREE.Mesh(new THREE.BoxGeometry(42.4, 1.6, 26.4), tealAccentMat);
  whStripe.position.set(0, 9.6, -8);

  const cargoSign = new THREE.Mesh(
    new THREE.BoxGeometry(22, 2.8, 0.3),
    new THREE.MeshBasicMaterial({ map: createSignTexture('TERMINAL DE CARGA', 'NAVE LOGÍSTICA • MUELLES Y CONTENEDORES ULD', '#0f172a', '#f59e0b') })
  );
  cargoSign.position.set(0, 12.2, 5.2);

  for (let dx = -15; dx <= 15; dx += 7.5) {
    const bay = new THREE.Mesh(new THREE.BoxGeometry(4.4, 4.2, 0.3), slateDarkMat);
    bay.position.set(dx, 2.4, 5.08);
    // Painted loading dock lane stripes
    const laneLine = new THREE.Mesh(new THREE.PlaneGeometry(0.25, 12), new THREE.MeshBasicMaterial({ color: 0xfacc15 }));
    laneLine.rotation.x = -Math.PI / 2;
    laneLine.position.set(dx + 3.6, 0.06, 11.5);
    cargoGroup.add(bay, laneLine);
  }

  // Static air-cargo ULD containers on pallets (pure cargo facility fixtures)
  const palletWoodMat = new THREE.MeshStandardMaterial({ color: 0xa16207, roughness: 0.85 });
  [[-15, 12], [-11, 12], [-7, 12]].forEach(([ux, uz]) => {
    const uld = new THREE.Mesh(new THREE.BoxGeometry(2.6, 2.1, 2.4), metalSilverMat);
    uld.position.set(ux, 1.15, uz);
    const baseP = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.2, 2.6), palletWoodMat);
    baseP.position.set(ux, 0.1, uz);
    cargoGroup.add(uld, baseP);
  });

  cargoGroup.add(cargoPad, warehouse, whStripe, cargoSign);
  group.add(cargoGroup);

  // =========================================================================
  // 4. ESTACIONES DE COMBUSTIBLE (Granja JET A-1 — Pure Infrastructure at x = -148, z = -44)
  // =========================================================================
  const fuelStation = new THREE.Group();
  fuelStation.name = 'EstacionDeCombustible_JetA1';
  fuelStation.position.set(-148, 0, -44);

  const fPad = new THREE.Mesh(new THREE.PlaneGeometry(54, 42), new THREE.MeshStandardMaterial({ color: 0x3b424d, roughness: 0.9 }));
  fPad.rotation.x = -Math.PI / 2;
  fPad.position.y = 0.04;
  fuelStation.add(fPad);

  // Containment Bund Wall (Dique de Contención)
  const bundMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.8 });
  const bundN = new THREE.Mesh(new THREE.BoxGeometry(36, 1.3, 0.65), bundMat);
  bundN.position.set(-6, 0.65, -16.5);
  const bundS = bundN.clone();
  bundS.position.z = -1.5;
  const bundW = new THREE.Mesh(new THREE.BoxGeometry(0.65, 1.3, 15.6), bundMat);
  bundW.position.set(-24, 0.65, -9);
  const bundE = bundW.clone();
  bundE.position.x = 12;
  fuelStation.add(bundN, bundS, bundW, bundE);

  // 3 Giant Vertical JET A-1 Storage Tanks + Pipelines & Valves
  [-18, -6, 6].forEach((tx, idx) => {
    const tCyl = new THREE.Mesh(new THREE.CylinderGeometry(4.6, 4.6, 9.2, 24), whiteConcreteMat);
    tCyl.position.set(tx, 4.6, -9);
    tCyl.castShadow = true;
    const tStripe = new THREE.Mesh(new THREE.CylinderGeometry(4.64, 4.64, 1.2, 24), fireRedMat);
    tStripe.position.set(tx, 7.6, -9);
    const tDome = new THREE.Mesh(new THREE.ConeGeometry(4.75, 1.4, 24), metalSilverMat);
    tDome.position.set(tx, 9.9, -9);
    const tRail = new THREE.Mesh(new THREE.TorusGeometry(4.4, 0.08, 6, 24), safetyYellowMat);
    tRail.rotation.x = Math.PI / 2;
    tRail.position.set(tx, 9.8, -9);
    const lbl = new THREE.Mesh(
      new THREE.PlaneGeometry(5.6, 2.0),
      new THREE.MeshBasicMaterial({ map: createFuelTankLabelTexture(`TANQUE 0${idx + 1}`) })
    );
    lbl.position.set(tx, 4.8, -4.32);
    const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 13.5, 10), metalSilverMat);
    pipe.rotation.x = Math.PI / 2;
    pipe.position.set(tx, 1.5, 2.2);
    const valve = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.08, 6, 12), fireRedMat);
    valve.position.set(tx, 1.85, 0.5);
    fuelStation.add(tCyl, tStripe, tDome, tRail, lbl, pipe, valve);
  });

  // Collector Manifold + Covered Fuel Dispatch Island (Isla de Carga) + Control Cabin
  const manifold = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 28, 10), safetyYellowMat);
  manifold.rotation.z = Math.PI / 2;
  manifold.position.set(-6, 1.5, 8.8);
  const rackRoof = new THREE.Mesh(new THREE.BoxGeometry(16, 0.42, 8.5), fireRedMat);
  rackRoof.position.set(-4, 5.6, 12);
  [[-11, 8.5], [3, 8.5], [-11, 15.5], [3, 15.5]].forEach(([px, pz]) => {
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.22, 5.6, 8), safetyYellowMat);
    col.position.set(px, 2.8, pz);
    fuelStation.add(col);
  });
  const fsSign = new THREE.Mesh(
    new THREE.BoxGeometry(15.2, 2.1, 0.26),
    new THREE.MeshBasicMaterial({ map: createSignTexture('ESTACIONES DE COMBUSTIBLE • JET A-1', 'TANQUES DE ALMACENAMIENTO • ISLA DE DESPACHO • UN 1863', '#7f1d1d', '#facc15') })
  );
  fsSign.position.set(-4, 6.8, 16.2);

  const fBooth = new THREE.Mesh(new THREE.BoxGeometry(5.2, 3.2, 4.2), whiteConcreteMat);
  fBooth.position.set(16, 1.6, 11);
  const fBoothBand = new THREE.Mesh(new THREE.BoxGeometry(5.3, 0.65, 4.3), fireRedMat);
  fBoothBand.position.set(16, 2.85, 11);
  fuelStation.add(manifold, rackRoof, fsSign, fBooth, fBoothBand);
  group.add(fuelStation);

  // =========================================================================
  // 5. BOMBEROS AERONÁUTICOS (SEI / ARFF — Pure Station Building at x = +126, z = -40)
  // =========================================================================
  const fireGroup = new THREE.Group();
  fireGroup.name = 'EstacionDeBomberos_SEI';
  fireGroup.position.set(126, 0, -40);

  const firePad = new THREE.Mesh(new THREE.PlaneGeometry(46, 36), new THREE.MeshStandardMaterial({ color: 0x3b424d, roughness: 0.9 }));
  firePad.rotation.x = -Math.PI / 2;
  firePad.position.y = 0.04;
  const fireBldg = new THREE.Mesh(new THREE.BoxGeometry(28, 7.2, 16), whiteConcreteMat);
  fireBldg.position.set(0, 3.6, 5);
  const fireRedBand = new THREE.Mesh(new THREE.BoxGeometry(28.4, 1.8, 16.4), fireRedMat);
  fireRedBand.position.set(0, 6.2, 5);
  [-8.5, 0, 8.5].forEach((bx) => {
    const bay = new THREE.Mesh(new THREE.BoxGeometry(5.6, 4.6, 0.5), slateDarkMat);
    bay.position.set(bx, 2.3, -2.9);
    const bayLine = new THREE.Mesh(new THREE.PlaneGeometry(0.28, 12), new THREE.MeshBasicMaterial({ color: 0xfacc15 }));
    bayLine.rotation.x = -Math.PI / 2;
    bayLine.position.set(bx, 0.06, -9.5);
    fireGroup.add(bay, bayLine);
  });
  const watchTower = new THREE.Mesh(new THREE.BoxGeometry(4.5, 11.5, 4.5), fireRedMat);
  watchTower.position.set(12.2, 5.75, 5);
  const fireSign = new THREE.Mesh(
    new THREE.BoxGeometry(19, 2.4, 0.25),
    new THREE.MeshBasicMaterial({ map: createSignTexture('BOMBEROS AERONÁUTICOS • SEI', 'CUARTEL DE RESCATE ARFF • A 2 MIN DE PISTA 09/27', '#7f1d1d', '#facc15') })
  );
  fireSign.position.set(-1, 8.8, -3.1);
  fireSign.rotation.y = Math.PI;
  fireGroup.add(firePad, fireBldg, fireRedBand, watchTower, fireSign);
  group.add(fireGroup);

  // =========================================================================
  // 6. ESTACIONES ILS (LOCALIZADOR LOC + SENDA DE PLANEO GS)
  // =========================================================================
  const checkeredMat = new THREE.MeshStandardMaterial({ map: createCheckeredShelterTexture(), roughness: 0.6 });

  const ilsLocGroup = new THREE.Group();
  ilsLocGroup.name = 'EstacionILS_Localizer';
  ilsLocGroup.position.set(183, 0, -92);
  const locBeam = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.45, 22), whiteConcreteMat);
  locBeam.position.set(0, 2.2, 0);
  ilsLocGroup.add(locBeam);
  for (let z = -10; z <= 10; z += 2.0) {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 2.2, 6), whiteConcreteMat);
    leg.position.set(0, 1.1, z);
    const dipole = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.22, 0.22), fireRedMat);
    dipole.position.set(-0.6, 2.55, z);
    const tip = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.16, 0.9), whiteConcreteMat);
    tip.position.set(-1.5, 2.55, z);
    ilsLocGroup.add(leg, dipole, tip);
  }
  const locShelter = new THREE.Mesh(new THREE.BoxGeometry(3.8, 2.8, 4.6), checkeredMat);
  locShelter.position.set(2.8, 1.4, -8.5);
  const locSign = new THREE.Mesh(
    new THREE.PlaneGeometry(11.5, 2.5),
    new THREE.MeshBasicMaterial({ map: createSpaceTagTexture('ESTACIÓN ILS • LOCALIZADOR (LOC)', 'GUÍA LATERAL DE EJE DE PISTA 09/27', '#ef4444'), side: THREE.DoubleSide })
  );
  locSign.position.set(0, 5.4, 0);
  locSign.rotation.y = -Math.PI / 2;
  ilsLocGroup.add(locShelter, locSign);
  group.add(ilsLocGroup);

  const ilsGsGroup = new THREE.Group();
  ilsGsGroup.name = 'EstacionILS_GlideSlope';
  ilsGsGroup.position.set(-86, 0, -121);
  const gsMast = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.34, 11.5, 8), fireRedMat);
  gsMast.position.y = 5.75;
  [3.0, 6.2, 9.4].forEach((hy) => {
    const band = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 1.1, 8), whiteConcreteMat);
    band.position.y = hy;
    const boom = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.25, 0.25), whiteConcreteMat);
    boom.position.set(-1.2, hy, 0);
    const dish = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.95, 1.6), fireRedMat);
    dish.position.set(-2.4, hy, 0);
    ilsGsGroup.add(band, boom, dish);
  });
  const gsShelter = new THREE.Mesh(new THREE.BoxGeometry(4.2, 2.8, 3.6), checkeredMat);
  gsShelter.position.set(3.8, 1.4, 0);
  const gsSign = new THREE.Mesh(
    new THREE.PlaneGeometry(12.2, 2.6),
    new THREE.MeshBasicMaterial({ map: createSpaceTagTexture('ESTACIÓN ILS • SENDA DE PLANEO (GS)', 'GUÍA VERTICAL DE DESCENSO 3° • PISTA 09', '#ef4444'), side: THREE.DoubleSide })
  );
  gsSign.position.set(1.5, 12.8, 0);
  ilsGsGroup.add(gsMast, gsShelter, gsSign);
  group.add(ilsGsGroup);

  // =========================================================================
  // 7. ESTACIÓN VOR / DME (Doppler VOR Circular Counterpoise + Cone + 16 Antennas)
  // =========================================================================
  const vorGroup = new THREE.Group();
  vorGroup.name = 'EstacionVOR_DME';
  vorGroup.position.set(42, 0, -125);
  const vorPad = new THREE.Mesh(new THREE.CylinderGeometry(8.5, 8.8, 0.22, 24), new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.9 }));
  vorPad.position.y = 0.11;
  vorGroup.add(vorPad);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.18, 2.4, 8), slateDarkMat);
    leg.position.set(Math.cos(a) * 5.2, 1.2, Math.sin(a) * 5.2);
    vorGroup.add(leg);
  }
  const counterpoise = new THREE.Mesh(new THREE.CylinderGeometry(6.4, 6.4, 0.32, 28), whiteConcreteMat);
  counterpoise.position.y = 2.45;
  const cpRim = new THREE.Mesh(new THREE.TorusGeometry(6.4, 0.12, 8, 28), fireRedMat);
  cpRim.rotation.x = Math.PI / 2;
  cpRim.position.y = 2.52;
  const vorCone = new THREE.Mesh(new THREE.ConeGeometry(2.1, 3.8, 20), whiteConcreteMat);
  vorCone.position.y = 4.4;
  const dmeMast = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.18, 3.2, 10), fireRedMat);
  dmeMast.position.y = 7.4;
  const vorBeaconMat = new THREE.MeshBasicMaterial({ color: 0xff2222 });
  const vorBeacon = new THREE.Mesh(new THREE.SphereGeometry(0.28, 8, 8), vorBeaconMat);
  vorBeacon.position.y = 9.1;
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    const ant = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.2, 1.35, 8), i % 2 === 0 ? whiteConcreteMat : fireRedMat);
    ant.position.set(Math.cos(a) * 5.6, 3.25, Math.sin(a) * 5.6);
    vorGroup.add(ant);
  }
  const vorShelter = new THREE.Mesh(new THREE.BoxGeometry(4.4, 2.8, 3.6), checkeredMat);
  vorShelter.position.set(9.8, 1.4, 1.5);
  const vorSign = new THREE.Mesh(
    new THREE.PlaneGeometry(13.0, 2.7),
    new THREE.MeshBasicMaterial({ map: createSpaceTagTexture('ESTACIÓN VOR / DME', 'RADIOAYUDA OMNIDIRECCIONAL 114.8 MHz', '#38bdf8'), side: THREE.DoubleSide })
  );
  vorSign.position.set(0, 10.6, 0);
  vorGroup.add(counterpoise, cpRim, vorCone, dmeMast, vorBeacon, vorShelter, vorSign);
  group.add(vorGroup);

  // =========================================================================
  // 8. PARQUEO REMOTO (Pure Remote Parking Stands R-01 & R-02 — ZERO planes/vehicles!)
  // =========================================================================
  const remoteGroup = new THREE.Group();
  remoteGroup.name = 'ParqueoRemoto';
  remoteGroup.position.set(82, 0, -20);

  const remPad = new THREE.Mesh(new THREE.PlaneGeometry(52, 34), new THREE.MeshStandardMaterial({ color: 0x4a5360, roughness: 0.88 }));
  remPad.rotation.x = -Math.PI / 2;
  remPad.position.y = 0.038;
  remoteGroup.add(remPad);

  const yellowPaintMat = new THREE.MeshBasicMaterial({ color: 0xfacc15 });
  const redPaintMat = new THREE.MeshBasicMaterial({ color: 0xef4444 });
  [-10, 12].forEach((sx, idx) => {
    const lead = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 26), yellowPaintMat);
    lead.rotation.x = -Math.PI / 2;
    lead.position.set(sx, 0.055, -2);
    const stopB = new THREE.Mesh(new THREE.PlaneGeometry(5.0, 0.42), yellowPaintMat);
    stopB.rotation.x = -Math.PI / 2;
    stopB.position.set(sx, 0.056, 8);
    const boxL = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 26), redPaintMat);
    boxL.rotation.x = -Math.PI / 2;
    boxL.position.set(sx - 9.5, 0.054, -2);
    const boxR = boxL.clone();
    boxR.position.x = sx + 9.5;
    const standId = new THREE.Mesh(
      new THREE.PlaneGeometry(4.8, 1.3),
      new THREE.MeshBasicMaterial({ map: createSpaceTagTexture(`POSICIÓN R-0${idx + 1}`, 'PARQUEO REMOTO', '#facc15', '#1e293b') })
    );
    standId.rotation.x = -Math.PI / 2;
    standId.position.set(sx, 0.06, 12.2);
    remoteGroup.add(lead, stopB, boxL, boxR, standId);
  });

  // Static aircraft parked at Parqueo Remoto R-01 (no vehicles!)
  const remoteJet = buildStaticParkedJet({
    reg: 'OB-304-REM',
    subtitle: 'PARQUEO REMOTO R-01',
    tailColor: 0x0284c7,
    accentHex: '#0284c7',
    scale: 0.92,
  });
  remoteJet.position.set(-10, 0, -2.5);
  remoteGroup.add(remoteJet);

  const remSign = new THREE.Mesh(
    new THREE.PlaneGeometry(14.5, 2.8),
    new THREE.MeshBasicMaterial({ map: createSpaceTagTexture('PARQUEO REMOTO • POSICIONES R-01 / R-02', 'ESTACIONAMIENTO EN PLATAFORMA SIN MANGA', '#38bdf8'), side: THREE.DoubleSide })
  );
  remSign.position.set(1, 8.8, 15.0);
  remoteGroup.add(remSign);
  group.add(remoteGroup);

  // =========================================================================
  // 9. STATIC PARKED AIRCRAFT AT PUERTA 22 (NACIONAL)
  // =========================================================================
  const gate22Jet = buildStaticParkedJet({
    reg: 'OB-220-NAC',
    subtitle: 'PUERTA 22 • NACIONAL',
    tailColor: 0xd97706,
    accentHex: '#d97706',
    scale: 0.96,
  });
  gate22Jet.position.set(-42.6, 0, -9.5); // Aligned cleanly with Manga Puerta 22 seal (-40.9, -3.5)
  group.add(gate22Jet);

  scene.add(group);

  return {
    group,
    update(elapsed) {
      radarPivot.rotation.y = elapsed * 1.4;
      const blink = Math.sin(elapsed * 4.5) > 0;
      beaconMat.color.setHex(blink ? 0xff2222 : 0x450a0a);
      vorBeaconMat.color.setHex(blink ? 0xff2222 : 0x450a0a);
    },
  };
}
