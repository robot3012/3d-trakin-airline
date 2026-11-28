import * as THREE from 'three';
import {
  createSignTexture,
  createFuelTankLabelTexture,
  createSpaceTagTexture,
  createAircraftRegTexture,
  createCheckeredShelterTexture,
} from '../utils/textures.js';

// COMPLETELY REARRANGED & RESTYLED AIRSIDE CAMPUS (ZERO vehicles, ZERO people, STATIC parked jets!):
// - East Tulip/Hourglass ATC Tower (x = +82, z = +18)
// - East-North Sawtooth Cantilever MRO Hangar (x = +126, z = -14) with static OB-194-MRO
// - West-North Cantilevered ARFF Fire Station SEI (x = -128, z = -40)
// - West Angled Parqueo Remoto R-01/R-02 (x = -84, z = -18) with static OB-304-REM
// - West-South Stepped Logistics Cargo Terminal (x = -122, z = +42)
// - East-South Spherical + Pressurized JET A-1 Fuel Farm (x = +148, z = +44)
// - Scientifically placed ILS (LOC + GS) & VOR/DME
// - Static parked aircraft at Puerta 22 (OB-220-NAC)
export function buildAirportStructures(scene) {
  const group = new THREE.Group();
  group.name = 'AirportStructures_Static';

  const warmWhiteMat = new THREE.MeshStandardMaterial({ color: 0xf5f0ea, roughness: 0.58, metalness: 0.12 });
  const slateDarkMat = new THREE.MeshStandardMaterial({ color: 0x292524, roughness: 0.42, metalness: 0.52 });
  const copperMat = new THREE.MeshStandardMaterial({ color: 0xc2652a, roughness: 0.34, metalness: 0.62 });
  const metalSilverMat = new THREE.MeshStandardMaterial({ color: 0xdbe4ee, roughness: 0.25, metalness: 0.78 });
  const fireRedMat = new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.38, metalness: 0.25 });
  const safetyYellowMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.45, metalness: 0.2 });
  const tireMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.92 });
  const glassCabMat = new THREE.MeshPhysicalMaterial({
    color: 0x0c4a6e,
    roughness: 0.08,
    metalness: 0.32,
    transparent: true,
    opacity: 0.72,
  });

  // Clean reusable STATIC parked jet (zero movement, zero people!)
  const buildStaticParkedJet = ({ reg, subtitle, tailColor = 0xc2652a, accentHex = '#c2652a', scale = 1.0 }) => {
    const jet = new THREE.Group();
    jet.name = `StaticAircraft_${reg}`;
    const tailMat = new THREE.MeshStandardMaterial({ color: tailColor, roughness: 0.34, metalness: 0.3 });

    const fuse = new THREE.Mesh(new THREE.CylinderGeometry(1.65, 1.65, 21.5, 22), warmWhiteMat);
    fuse.rotation.x = Math.PI / 2;
    fuse.position.set(0, 3.65, -2.0);
    fuse.castShadow = true;

    const nose = new THREE.Mesh(new THREE.ConeGeometry(1.65, 4.6, 20), warmWhiteMat);
    nose.rotation.x = Math.PI / 2;
    nose.position.set(0, 3.55, 11.05);
    nose.castShadow = true;

    const windshield = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.55, 1.2), slateDarkMat);
    windshield.position.set(0, 4.35, 9.6);

    const tailCone = new THREE.Mesh(new THREE.ConeGeometry(1.65, 6.8, 20), warmWhiteMat);
    tailCone.rotation.x = -Math.PI / 2;
    tailCone.position.set(0, 3.78, -16.15);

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

    const hStab = new THREE.Mesh(new THREE.BoxGeometry(10.2, 0.22, 2.2), warmWhiteMat);
    hStab.position.set(0, 4.15, -16.8);

    const wingShape = new THREE.Shape();
    wingShape.moveTo(0, 0);
    wingShape.lineTo(12.2, -4.8);
    wingShape.lineTo(12.2, -6.1);
    wingShape.lineTo(0, -4.0);
    wingShape.closePath();
    const wingGeo = new THREE.ExtrudeGeometry(wingShape, { depth: 0.32, bevelEnabled: false });
    wingGeo.rotateX(Math.PI / 2);
    const wingL = new THREE.Mesh(wingGeo, warmWhiteMat);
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

    [[0, 9.2], [-3.1, -3.4], [3.1, -3.4]].forEach(([gx, gz]) => {
      const strut = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 2.2, 8), metalSilverMat);
      strut.position.set(gx, 1.35, gz);
      const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.55, 12), tireMat);
      wheel.rotation.z = Math.PI / 2;
      wheel.position.set(gx, 0.42, gz);
      jet.add(strut, wheel);
    });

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
  // 1. SCULPTURAL TULIP / HOURGLASS TORRE DE CONTROL (EAST SIDE at x = +82, z = +18)
  // =========================================================================
  const tower = new THREE.Group();
  tower.name = 'TorreDeControl';
  tower.position.set(82, 0, 18);

  // Circular podium base
  const towerBase = new THREE.Mesh(new THREE.CylinderGeometry(11, 12.2, 5.8, 24), warmWhiteMat);
  towerBase.position.y = 2.9;
  towerBase.castShadow = true;
  const baseBand = new THREE.Mesh(new THREE.CylinderGeometry(11.3, 11.3, 1.1, 24), copperMat);
  baseBand.position.y = 5.3;

  const atcSign = new THREE.Mesh(
    new THREE.BoxGeometry(14, 2.1, 0.26),
    new THREE.MeshBasicMaterial({ map: createSignTexture('TORRE DE CONTROL • ATC', 'CONTROL DE PISTA 09 / 27 Y TRÁFICO AÉREO', '#1c1917', '#f59e0b') })
  );
  atcSign.position.set(0, 4.4, 11.6);
  tower.add(towerBase, baseBand, atcSign);

  // Hourglass hyperboloid / tulip shaft using LatheGeometry!
  const tulipPts = [
    new THREE.Vector2(6.2, 5.8),
    new THREE.Vector2(4.1, 14.0),
    new THREE.Vector2(2.9, 23.0),
    new THREE.Vector2(3.8, 31.5),
    new THREE.Vector2(7.6, 37.5),
  ];
  const tulipGeo = new THREE.LatheGeometry(tulipPts, 28);
  const tulipShaft = new THREE.Mesh(tulipGeo, warmWhiteMat);
  tulipShaft.castShadow = true;
  tower.add(tulipShaft);

  // 6 Vertical Copper Exoskeleton Ribs hugging the Hourglass Tower!
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const rib = new THREE.Mesh(new THREE.BoxGeometry(0.45, 31, 0.75), copperMat);
    rib.position.set(Math.cos(a) * 4.4, 21.5, Math.sin(a) * 4.4);
    rib.rotation.y = -a;
    tower.add(rib);
  }

  // Circular Panoramic Glass Cab + Flared Copper Saucer Roof
  const cabFloorRing = new THREE.Mesh(new THREE.CylinderGeometry(8.6, 7.6, 1.4, 28), copperMat);
  cabFloorRing.position.y = 38.2;
  const consoleRing = new THREE.Mesh(new THREE.CylinderGeometry(4.6, 4.6, 1.3, 20), new THREE.MeshBasicMaterial({ color: 0x38bdf8 }));
  consoleRing.position.y = 40.4;
  const glassCab = new THREE.Mesh(new THREE.CylinderGeometry(9.6, 8.2, 4.6, 28), glassCabMat);
  glassCab.position.y = 41.2;
  const cabRoof = new THREE.Mesh(new THREE.CylinderGeometry(5.5, 11.2, 1.8, 28), slateDarkMat);
  cabRoof.position.y = 44.5;
  const cabRoofTrim = new THREE.Mesh(new THREE.TorusGeometry(11.1, 0.25, 8, 28), copperMat);
  cabRoofTrim.rotation.x = Math.PI / 2;
  cabRoofTrim.position.y = 43.7;
  tower.add(cabFloorRing, consoleRing, glassCab, cabRoof, cabRoofTrim);

  // Static dome radar antenna + red beacon
  const radome = new THREE.Mesh(new THREE.SphereGeometry(2.0, 16, 14), warmWhiteMat);
  radome.position.set(0, 46.8, 0);
  const beaconMat = new THREE.MeshBasicMaterial({ color: 0xff2222 });
  const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.48, 10, 10), beaconMat);
  beacon.position.set(3.2, 47.6, 0);
  tower.add(radome, beacon);
  group.add(tower);

  // =========================================================================
  // 2. MANTENIMIENTO Y HANGARES (EAST-NORTH Sawtooth Cantilever MRO at x = +126, z = -14)
  // =========================================================================
  const hangar = new THREE.Group();
  hangar.name = 'MantenimientoYHangares';
  hangar.position.set(126, 0, -14);

  const pad = new THREE.Mesh(new THREE.PlaneGeometry(54, 44), new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.9 }));
  pad.rotation.x = -Math.PI / 2;
  pad.position.set(-5, 0.04, 0);

  // Back wall on East (+18), open doors facing West (-18) toward Apron!
  const backWall = new THREE.Mesh(new THREE.BoxGeometry(1.2, 14, 36), warmWhiteMat);
  backWall.position.set(18, 7.0, 0);
  const sideN = new THREE.Mesh(new THREE.BoxGeometry(36, 14, 1.2), warmWhiteMat);
  sideN.position.set(0, 7.0, -18);
  const sideS = sideN.clone();
  sideS.position.z = 18;

  // Distinct Modern Angular Sawtooth / Butterfly Truss Roof (not curved Quonset!)
  [-12, 0, 12].forEach((rz) => {
    const sawSlope = new THREE.Mesh(new THREE.BoxGeometry(37, 0.55, 13.5), slateDarkMat);
    sawSlope.position.set(0, 15.2, rz);
    sawSlope.rotation.x = 0.24;
    sawSlope.castShadow = true;
    const sawGlass = new THREE.Mesh(new THREE.BoxGeometry(36.5, 3.0, 0.2), glassCabMat);
    sawGlass.position.set(0, 15.3, rz - 6.4);
    hangar.add(sawSlope, sawGlass);
  });

  const doorL = new THREE.Mesh(new THREE.BoxGeometry(0.8, 13.5, 7.2), copperMat);
  doorL.position.set(-17.8, 6.75, -14.2);
  const doorR = doorL.clone();
  doorR.position.z = 14.2;

  const hangarSign = new THREE.Mesh(
    new THREE.BoxGeometry(0.24, 2.4, 16),
    new THREE.MeshBasicMaterial({ map: createSignTexture('MANTENIMIENTO Y HANGARES MRO', 'TALLER AERONÁUTICO • AERONAVE EN REVISIÓN', '#1c1917', '#f59e0b') })
  );
  hangarSign.position.set(-18.2, 15.0, 0);

  const hLine = new THREE.Mesh(new THREE.PlaneGeometry(40, 0.45), new THREE.MeshBasicMaterial({ color: 0xfacc15 }));
  hLine.rotation.x = -Math.PI / 2;
  hLine.position.set(-2, 0.06, 0);
  [-7.5, 7.5].forEach((sz) => {
    const scaff = new THREE.Mesh(new THREE.BoxGeometry(10, 3.2, 2.0), safetyYellowMat);
    scaff.position.set(2, 1.6, sz);
    hangar.add(scaff);
  });

  const hangarJet = buildStaticParkedJet({
    reg: 'OB-194-MRO',
    subtitle: 'MANTENIMIENTO MRO',
    tailColor: 0xc2652a,
    accentHex: '#c2652a',
    scale: 0.84,
  });
  hangarJet.rotation.y = -Math.PI / 2; // Nose facing West out of hangar doors!
  hangarJet.position.set(0, 0, 0);

  hangar.add(pad, backWall, sideN, sideS, doorL, doorR, hangarSign, hLine, hangarJet);
  group.add(hangar);

  // =========================================================================
  // 3. TERMINAL DE CARGA (WEST-SOUTH Stepped Logistics Complex at x = -122, z = +42)
  // =========================================================================
  const cargoGroup = new THREE.Group();
  cargoGroup.name = 'TerminalDeCarga';
  cargoGroup.position.set(-122, 0, 42);

  const cargoPad = new THREE.Mesh(new THREE.PlaneGeometry(60, 52), new THREE.MeshStandardMaterial({ color: 0x3f4754, roughness: 0.9 }));
  cargoPad.rotation.x = -Math.PI / 2;
  cargoPad.position.y = 0.04;

  // Stepped 2-tier warehouse silhouette
  const whLower = new THREE.Mesh(new THREE.BoxGeometry(44, 8.5, 28), warmWhiteMat);
  whLower.position.set(0, 4.25, -6);
  whLower.castShadow = true;
  const whUpper = new THREE.Mesh(new THREE.BoxGeometry(28, 4.5, 18), slateDarkMat);
  whUpper.position.set(-4, 10.75, -8);
  const whCopperBand = new THREE.Mesh(new THREE.BoxGeometry(44.4, 1.3, 28.4), copperMat);
  whCopperBand.position.set(0, 7.8, -6);

  const cargoSign = new THREE.Mesh(
    new THREE.BoxGeometry(22, 2.8, 0.3),
    new THREE.MeshBasicMaterial({ map: createSignTexture('TERMINAL DE CARGA', 'NAVE LOGÍSTICA • MUELLES Y CONTENEDORES ULD', '#1c1917', '#f59e0b') })
  );
  cargoSign.position.set(0, 10.6, 8.2);

  for (let dx = -15; dx <= 15; dx += 7.5) {
    const bay = new THREE.Mesh(new THREE.BoxGeometry(4.4, 4.2, 0.3), slateDarkMat);
    bay.position.set(dx, 2.4, 8.08);
    const laneLine = new THREE.Mesh(new THREE.PlaneGeometry(0.25, 12), new THREE.MeshBasicMaterial({ color: 0xfacc15 }));
    laneLine.rotation.x = -Math.PI / 2;
    laneLine.position.set(dx + 3.6, 0.06, 14.5);
    cargoGroup.add(bay, laneLine);
  }

  const palletWoodMat = new THREE.MeshStandardMaterial({ color: 0xa16207, roughness: 0.85 });
  [[-14, 15], [-10, 15], [-6, 15]].forEach(([ux, uz]) => {
    const uld = new THREE.Mesh(new THREE.BoxGeometry(2.6, 2.1, 2.4), metalSilverMat);
    uld.position.set(ux, 1.15, uz);
    const baseP = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.2, 2.6), palletWoodMat);
    baseP.position.set(ux, 0.1, uz);
    cargoGroup.add(uld, baseP);
  });

  cargoGroup.add(cargoPad, whLower, whUpper, whCopperBand, cargoSign);
  group.add(cargoGroup);

  // =========================================================================
  // 4. ESTACIONES DE COMBUSTIBLE (EAST-SOUTH Spherical Hortonspheres + Horizontal Tanks at x = +148, z = +44)
  // =========================================================================
  const fuelStation = new THREE.Group();
  fuelStation.name = 'EstacionDeCombustible_JetA1';
  fuelStation.position.set(148, 0, 44);

  const fPad = new THREE.Mesh(new THREE.PlaneGeometry(54, 44), new THREE.MeshStandardMaterial({ color: 0x3b424d, roughness: 0.9 }));
  fPad.rotation.x = -Math.PI / 2;
  fPad.position.y = 0.04;
  fuelStation.add(fPad);

  // Containment Bund Wall
  const bundMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.8 });
  const bundN = new THREE.Mesh(new THREE.BoxGeometry(38, 1.3, 0.65), bundMat);
  bundN.position.set(0, 0.65, -16.5);
  const bundS = bundN.clone();
  bundS.position.z = -1.5;
  const bundW = new THREE.Mesh(new THREE.BoxGeometry(0.65, 1.3, 15.6), bundMat);
  bundW.position.set(-19, 0.65, -9);
  const bundE = bundW.clone();
  bundE.position.x = 19;
  fuelStation.add(bundN, bundS, bundW, bundE);

  // 2 Distinct Spherical JET A-1 Storage Tanks (Hortonspheres on legs!) + 1 Horizontal Pressure Cylinder
  [-11, 2].forEach((sx, idx) => {
    const sphere = new THREE.Mesh(new THREE.SphereGeometry(5.2, 24, 18), warmWhiteMat);
    sphere.position.set(sx, 6.2, -9);
    sphere.castShadow = true;
    const eqBand = new THREE.Mesh(new THREE.TorusGeometry(5.22, 0.25, 8, 28), fireRedMat);
    eqBand.rotation.x = Math.PI / 2;
    eqBand.position.set(sx, 6.2, -9);
    for (let l = 0; l < 4; l++) {
      const a = (l / 4) * Math.PI * 2 + Math.PI / 4;
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, 6.0, 8), slateDarkMat);
      leg.position.set(sx + Math.cos(a) * 3.8, 3.0, -9 + Math.sin(a) * 3.8);
      fuelStation.add(leg);
    }
    const lbl = new THREE.Mesh(
      new THREE.PlaneGeometry(5.6, 2.0),
      new THREE.MeshBasicMaterial({ map: createFuelTankLabelTexture(`ESFERA 0${idx + 1}`) })
    );
    lbl.position.set(sx, 6.2, -3.5);
    const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 13.5, 10), metalSilverMat);
    pipe.rotation.x = Math.PI / 2;
    pipe.position.set(sx, 1.5, 2.2);
    fuelStation.add(sphere, eqBand, lbl, pipe);
  });

  // Horizontal cylindrical JET A-1 tank on cradles
  const hTank = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 2.6, 10.5, 20), warmWhiteMat);
  hTank.rotation.x = Math.PI / 2;
  hTank.position.set(13, 3.8, -9);
  hTank.castShadow = true;
  const hStripe = new THREE.Mesh(new THREE.CylinderGeometry(2.64, 2.64, 1.4, 20), fireRedMat);
  hStripe.rotation.x = Math.PI / 2;
  hStripe.position.set(13, 3.8, -9);
  fuelStation.add(hTank, hStripe);

  // Dispatch Island Canopy
  const rackRoof = new THREE.Mesh(new THREE.BoxGeometry(16, 0.42, 8.5), fireRedMat);
  rackRoof.position.set(-2, 5.6, 12);
  [[-9, 8.5], [5, 8.5], [-9, 15.5], [5, 15.5]].forEach(([px, pz]) => {
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.22, 5.6, 8), safetyYellowMat);
    col.position.set(px, 2.8, pz);
    fuelStation.add(col);
  });
  const fsSign = new THREE.Mesh(
    new THREE.BoxGeometry(15.2, 2.1, 0.26),
    new THREE.MeshBasicMaterial({ map: createSignTexture('ESTACIONES DE COMBUSTIBLE • JET A-1', 'TANQUES ESFÉRICOS • ISLA DE DESPACHO • UN 1863', '#7f1d1d', '#facc15') })
  );
  fsSign.position.set(-2, 6.8, 16.2);
  fuelStation.add(rackRoof, fsSign);
  group.add(fuelStation);

  // =========================================================================
  // 5. BOMBEROS AERONÁUTICOS (WEST-NORTH Cantilevered Fire Station SEI at x = -128, z = -40)
  // =========================================================================
  const fireGroup = new THREE.Group();
  fireGroup.name = 'EstacionDeBomberos_SEI';
  fireGroup.position.set(-128, 0, -40);

  const firePad = new THREE.Mesh(new THREE.PlaneGeometry(46, 36), new THREE.MeshStandardMaterial({ color: 0x3b424d, roughness: 0.9 }));
  firePad.rotation.x = -Math.PI / 2;
  firePad.position.y = 0.04;
  const fireBldg = new THREE.Mesh(new THREE.BoxGeometry(28, 7.2, 16), warmWhiteMat);
  fireBldg.position.set(0, 3.6, 5);
  // Slanted modern cantilevered red firehouse roof!
  const fireRoof = new THREE.Mesh(new THREE.BoxGeometry(31, 0.8, 21), fireRedMat);
  fireRoof.position.set(0, 7.8, 3.8);
  fireRoof.rotation.x = 0.1;
  [-8.5, 0, 8.5].forEach((bx) => {
    const bay = new THREE.Mesh(new THREE.BoxGeometry(5.6, 4.6, 0.5), slateDarkMat);
    bay.position.set(bx, 2.3, -2.9);
    const bayLine = new THREE.Mesh(new THREE.PlaneGeometry(0.28, 12), new THREE.MeshBasicMaterial({ color: 0xfacc15 }));
    bayLine.rotation.x = -Math.PI / 2;
    bayLine.position.set(bx, 0.06, -9.5);
    fireGroup.add(bay, bayLine);
  });
  const watchTower = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 3.2, 12.2, 8), fireRedMat);
  watchTower.position.set(-13.2, 6.1, 4);
  const fireSign = new THREE.Mesh(
    new THREE.BoxGeometry(19, 2.4, 0.25),
    new THREE.MeshBasicMaterial({ map: createSignTexture('BOMBEROS AERONÁUTICOS • SEI', 'CUARTEL DE RESCATE ARFF • A 2 MIN DE PISTA 09/27', '#7f1d1d', '#facc15') })
  );
  fireSign.position.set(1, 9.4, -3.5);
  fireSign.rotation.y = Math.PI;
  fireGroup.add(firePad, fireBldg, fireRoof, watchTower, fireSign);
  group.add(fireGroup);

  // =========================================================================
  // 6. ESTACIONES ILS (LOCALIZADOR LOC + SENDA DE PLANEO GS)
  // =========================================================================
  const checkeredMat = new THREE.MeshStandardMaterial({ map: createCheckeredShelterTexture(), roughness: 0.6 });

  const ilsLocGroup = new THREE.Group();
  ilsLocGroup.name = 'EstacionILS_Localizer';
  ilsLocGroup.position.set(183, 0, -92);
  const locBeam = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.45, 22), warmWhiteMat);
  locBeam.position.set(0, 2.2, 0);
  ilsLocGroup.add(locBeam);
  for (let z = -10; z <= 10; z += 2.0) {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 2.2, 6), warmWhiteMat);
    leg.position.set(0, 1.1, z);
    const dipole = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.22, 0.22), fireRedMat);
    dipole.position.set(-0.6, 2.55, z);
    const tip = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.16, 0.9), warmWhiteMat);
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
    const band = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 1.1, 8), warmWhiteMat);
    band.position.y = hy;
    const boom = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.25, 0.25), warmWhiteMat);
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
  // 7. ESTACIÓN VOR / DME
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
  const counterpoise = new THREE.Mesh(new THREE.CylinderGeometry(6.4, 6.4, 0.32, 28), warmWhiteMat);
  counterpoise.position.y = 2.45;
  const cpRim = new THREE.Mesh(new THREE.TorusGeometry(6.4, 0.12, 8, 28), fireRedMat);
  cpRim.rotation.x = Math.PI / 2;
  cpRim.position.y = 2.52;
  const vorCone = new THREE.Mesh(new THREE.ConeGeometry(2.1, 3.8, 20), warmWhiteMat);
  vorCone.position.y = 4.4;
  const dmeMast = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.18, 3.2, 10), fireRedMat);
  dmeMast.position.y = 7.4;
  const vorBeaconMat = new THREE.MeshBasicMaterial({ color: 0xff2222 });
  const vorBeacon = new THREE.Mesh(new THREE.SphereGeometry(0.28, 8, 8), vorBeaconMat);
  vorBeacon.position.y = 9.1;
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    const ant = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.2, 1.35, 8), i % 2 === 0 ? warmWhiteMat : fireRedMat);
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
  // 8. PARQUEO REMOTO (WEST APRON Angled Stands R-01 & R-02 at x = -84, z = -18)
  // =========================================================================
  const remoteGroup = new THREE.Group();
  remoteGroup.name = 'ParqueoRemoto';
  remoteGroup.position.set(-84, 0, -18);

  const remPad = new THREE.Mesh(new THREE.PlaneGeometry(48, 34), new THREE.MeshStandardMaterial({ color: 0x4a5360, roughness: 0.88 }));
  remPad.rotation.x = -Math.PI / 2;
  remPad.position.y = 0.038;
  remoteGroup.add(remPad);

  const yellowPaintMat = new THREE.MeshBasicMaterial({ color: 0xfacc15 });
  const redPaintMat = new THREE.MeshBasicMaterial({ color: 0xef4444 });
  [-11, 11].forEach((sx, idx) => {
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

  const remoteJet = buildStaticParkedJet({
    reg: 'OB-304-REM',
    subtitle: 'PARQUEO REMOTO R-01',
    tailColor: 0x0284c7,
    accentHex: '#0284c7',
    scale: 0.9,
  });
  remoteJet.position.set(-11, 0, -2.5);
  remoteGroup.add(remoteJet);

  const remSign = new THREE.Mesh(
    new THREE.PlaneGeometry(14.5, 2.8),
    new THREE.MeshBasicMaterial({ map: createSpaceTagTexture('PARQUEO REMOTO • POSICIONES R-01 / R-02', 'ESTACIONAMIENTO EN PLATAFORMA OESTE SIN MANGA', '#38bdf8'), side: THREE.DoubleSide })
  );
  remSign.position.set(0, 8.8, 15.0);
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
  gate22Jet.position.set(-42.6, 0, -9.5);
  group.add(gate22Jet);

  scene.add(group);

  return {
    group,
    update(elapsed) {
      const blink = Math.sin(elapsed * 4.5) > 0;
      beaconMat.color.setHex(blink ? 0xff2222 : 0x450a0a);
      vorBeaconMat.color.setHex(blink ? 0xff2222 : 0x450a0a);
    },
  };
}
