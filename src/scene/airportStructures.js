import * as THREE from 'three';
import {
  createSignTexture,
  createLicensePlateTexture,
  createFuelTankLabelTexture,
  createSpaceTagTexture,
  createAircraftRegTexture,
  createCheckeredShelterTexture,
} from '../utils/textures.js';

export function buildAirportStructures(scene) {
  const group = new THREE.Group();
  group.name = 'AirportStructures_09_27';

  const whiteConcreteMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.62, metalness: 0.12 });
  const slateDarkMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.42, metalness: 0.55 });
  const tealAccentMat = new THREE.MeshStandardMaterial({ color: 0x0d9488, roughness: 0.35, metalness: 0.4 });
  const lapBlueMat = new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.35, metalness: 0.45 });
  const metalSilverMat = new THREE.MeshStandardMaterial({ color: 0xdbe4ee, roughness: 0.25, metalness: 0.78 });
  const fireRedMat = new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.38, metalness: 0.25 });
  const fireLimeMat = new THREE.MeshStandardMaterial({ color: 0xa3e635, roughness: 0.35, metalness: 0.2 });
  const safetyYellowMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.45, metalness: 0.2 });
  const coneOrangeMat = new THREE.MeshStandardMaterial({ color: 0xf97316, roughness: 0.5 });
  const tireMat = new THREE.MeshStandardMaterial({ color: 0x0b0f19, roughness: 0.92 });
  const greenGlassMat = new THREE.MeshPhysicalMaterial({
    color: 0x134e4a,
    roughness: 0.08,
    metalness: 0.3,
    transparent: true,
    opacity: 0.7,
  });

  const attachPlate = (parent, code, style, x, y, z, rotY = 0, w = 1.05, h = 0.4) => {
    const pMat = new THREE.MeshBasicMaterial({ map: createLicensePlateTexture(code, style) });
    const plate = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.06), pMat);
    plate.position.set(x, y, z);
    plate.rotation.y = rotY;
    parent.add(plate);
  };

  const attachVehicleTag = (parent, title, sub, y, accent = '#38bdf8', w = 4.4) => {
    const tag = new THREE.Mesh(
      new THREE.PlaneGeometry(w, w * 0.23),
      new THREE.MeshBasicMaterial({ map: createSpaceTagTexture(title, sub, accent), side: THREE.DoubleSide })
    );
    tag.position.set(0, y, 0);
    parent.add(tag);
  };

  // =========================================================================
  // 1. DISTINCT MODERN ANGULAR TORRE DE CONTROL (West side at x = -80, z = 24!)
  // =========================================================================
  const tower = new THREE.Group();
  tower.name = 'TorreDeControl';
  tower.position.set(-80, 0, 24);

  const towerBase = new THREE.Mesh(new THREE.BoxGeometry(18, 6.5, 15), slateDarkMat);
  towerBase.position.y = 3.25;
  towerBase.castShadow = true;
  const baseAccent = new THREE.Mesh(new THREE.BoxGeometry(18.3, 1.2, 15.3), tealAccentMat);
  baseAccent.position.y = 5.6;

  const atcSignTex = createSignTexture('TORRE DE CONTROL • ATC', 'CONTROL DE PISTA 09 / 27 Y TRÁFICO AÉREO', '#0f172a', '#22d3ee');
  const atcSign = new THREE.Mesh(new THREE.BoxGeometry(14, 2.1, 0.26), new THREE.MeshBasicMaterial({ map: atcSignTex }));
  atcSign.position.set(0, 4.4, 7.75);
  tower.add(towerBase, baseAccent, atcSign);

  // Distinct hexagonal tapered dark-slate & silver tower shaft
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(3.2, 5.0, 30, 6), slateDarkMat);
  shaft.position.y = 20.5;
  shaft.castShadow = true;
  const shaftGlass = new THREE.Mesh(new THREE.BoxGeometry(1.4, 28, 7.6), greenGlassMat);
  shaftGlass.position.set(0, 20.5, 0);
  tower.add(shaft, shaftGlass);

  // Cantilevered octagonal observation deck & emerald-tinted panoramic cab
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
  // 2. MANTENIMIENTO Y HANGARES (Twin MRO Bays at x = -112, z = -14)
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
    new THREE.MeshBasicMaterial({ map: createSignTexture('MANTENIMIENTO Y HANGARES MRO', 'TALLER DE INSPECCIÓN Y REPARACIÓN', '#0f172a', '#22d3ee') })
  );
  hangarSign.position.set(18.2, 14.8, 0);

  // Aircraft OB-1940-P inside Hangar MRO
  const maintFuse = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.5, 19, 16), whiteConcreteMat);
  maintFuse.rotation.z = Math.PI / 2;
  maintFuse.position.set(-2, 3.6, 0);
  const maintWings = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.35, 22), metalSilverMat);
  maintWings.position.set(-2, 3.1, 0);
  const maintTail = new THREE.Mesh(new THREE.BoxGeometry(3.5, 5.2, 0.32), tealAccentMat);
  maintTail.position.set(-10.5, 6.4, 0);
  const mRegMat = new THREE.MeshBasicMaterial({ map: createAircraftRegTexture('OB-1940-P', 'MANTENIMIENTO MRO', '#0d9488') });
  const mRegS = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.85, 0.06), mRegMat);
  mRegS.position.set(-5.5, 3.8, 1.54);
  const mRegN = mRegS.clone();
  mRegN.position.z = -1.54;
  [-4.2, 4.2].forEach((sz) => {
    const scaff = new THREE.Mesh(new THREE.BoxGeometry(8, 3.2, 1.6), safetyYellowMat);
    scaff.position.set(2, 1.6, sz);
    hangar.add(scaff);
  });

  hangar.add(pad, backWall, sideN, sideS, hangarRoof, doorL, doorR, hangarSign, maintFuse, maintWings, maintTail, mRegS, mRegN);
  group.add(hangar);

  // =========================================================================
  // 3. TERMINAL DE CARGA (East Logistics Zone at x = +122, z = 44!)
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
    new THREE.MeshBasicMaterial({ map: createSignTexture('TERMINAL DE CARGA', 'MERCANCÍAS • CONTENEDORES ULD • LOGÍSTICA', '#0f172a', '#f59e0b') })
  );
  cargoSign.position.set(0, 12.2, 5.2);

  for (let dx = -15; dx <= 15; dx += 7.5) {
    const bay = new THREE.Mesh(new THREE.BoxGeometry(4.4, 4.2, 0.3), slateDarkMat);
    bay.position.set(dx, 2.4, 5.08);
    cargoGroup.add(bay);
  }

  const palletWoodMat = new THREE.MeshStandardMaterial({ color: 0xa16207, roughness: 0.85 });
  [[-15, 12], [-11, 12], [-7, 12], [-15, 17], [-11, 17]].forEach(([ux, uz]) => {
    const uld = new THREE.Mesh(new THREE.BoxGeometry(2.6, 2.1, 2.4), metalSilverMat);
    uld.position.set(ux, 1.15, uz);
    const baseP = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.2, 2.6), palletWoodMat);
    baseP.position.set(ux, 0.1, uz);
    cargoGroup.add(uld, baseP);
  });

  [
    { tx: 6, plate: 'C5G-774' },
    { tx: 15, plate: 'C8K-912' },
  ].forEach(({ tx, plate }) => {
    const truck = new THREE.Group();
    const trailer = new THREE.Mesh(new THREE.BoxGeometry(3.0, 3.6, 11.5), whiteConcreteMat);
    trailer.position.set(0, 2.3, 12);
    const cab = new THREE.Mesh(new THREE.BoxGeometry(2.8, 2.8, 3.0), lapBlueMat);
    cab.position.set(0, 1.9, 19.3);
    attachPlate(truck, plate, 'peru', 0, 0.9, 20.84, 0, 0.96, 0.36);
    attachPlate(truck, plate, 'peru', 0, 0.9, 6.22, Math.PI, 0.96, 0.36);
    truck.position.x = tx;
    cargoGroup.add(truck);
  });

  const fork = new THREE.Group();
  const fBody = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.3, 2.2), new THREE.MeshStandardMaterial({ color: 0xf59e0b }));
  fBody.position.y = 0.85;
  const fMast = new THREE.Mesh(new THREE.BoxGeometry(1.1, 2.6, 0.22), slateDarkMat);
  fMast.position.set(0, 1.4, 1.2);
  attachPlate(fork, 'CRG-FK1', 'gse', 0, 0.7, -1.14, Math.PI, 0.78, 0.28);
  fork.add(fBody, fMast);
  fork.position.set(-2, 0, 13.5);
  fork.rotation.y = -0.6;
  cargoGroup.add(cargoPad, warehouse, whStripe, cargoSign, fork);
  group.add(cargoGroup);

  // =========================================================================
  // 4. REALISTIC JET A-1 FUEL TANKER BUILDER + ESTACIÓN DE COMBUSTIBLE
  // =========================================================================
  const buildFuelTanker = (unitCode = 'FUEL-01', withHose = false) => {
    const tanker = new THREE.Group();
    const chassis = new THREE.Mesh(new THREE.BoxGeometry(8.6, 0.55, 2.55), slateDarkMat);
    chassis.position.y = 0.65;
    tanker.add(chassis);

    const wGeo = new THREE.CylinderGeometry(0.48, 0.48, 2.75, 14);
    wGeo.rotateX(Math.PI / 2);
    [-3.1, -1.7, 2.9].forEach((wx) => {
      const axle = new THREE.Mesh(wGeo, tireMat);
      axle.position.set(wx, 0.48, 0);
      tanker.add(axle);
    });

    const cab = new THREE.Mesh(new THREE.BoxGeometry(2.1, 2.15, 2.45), whiteConcreteMat);
    cab.position.set(3.2, 1.85, 0);
    const cabRedBand = new THREE.Mesh(new THREE.BoxGeometry(2.14, 0.45, 2.49), fireRedMat);
    cabRedBand.position.set(3.2, 1.25, 0);
    const windshield = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.92, 2.2), slateDarkMat);
    windshield.position.set(4.22, 2.22, 0);
    const bumper = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.42, 2.55), safetyYellowMat);
    bumper.position.set(4.32, 0.62, 0);
    const amberBeacon = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 0.24, 10), new THREE.MeshBasicMaterial({ color: 0xf59e0b }));
    amberBeacon.position.set(3.35, 3.05, 0);
    tanker.add(cab, cabRedBand, windshield, bumper, amberBeacon);

    const tankCyl = new THREE.Mesh(new THREE.CylinderGeometry(1.18, 1.18, 5.6, 20), whiteConcreteMat);
    tankCyl.rotation.z = Math.PI / 2;
    tankCyl.position.set(-1.1, 2.1, 0);
    tankCyl.castShadow = true;
    [-3.7, 1.5].forEach((rx) => {
      const ring = new THREE.Mesh(new THREE.CylinderGeometry(1.205, 1.205, 0.35, 20), fireRedMat);
      ring.rotation.z = Math.PI / 2;
      ring.position.set(rx, 2.1, 0);
      tanker.add(ring);
    });
    [-2.7, -1.1, 0.5].forEach((dx) => {
      const dome = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.36, 0.26, 12), metalSilverMat);
      dome.position.set(dx, 3.32, 0);
      tanker.add(dome);
    });
    const catwalk = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.08, 0.95), slateDarkMat);
    catwalk.position.set(-1.1, 3.3, 0);
    [-0.5, 0.5].forEach((rz) => {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.06, 0.06), safetyYellowMat);
      rail.position.set(-1.1, 3.72, rz);
      tanker.add(rail);
    });

    const fuelLblMat = new THREE.MeshBasicMaterial({ map: createFuelTankLabelTexture(unitCode) });
    const labelL = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 1.5), fuelLblMat);
    labelL.position.set(-1.1, 2.1, 1.22);
    const labelR = labelL.clone();
    labelR.rotation.y = Math.PI;
    labelR.position.z = -1.22;

    attachPlate(tanker, unitCode, 'gse', 4.48, 0.62, 0, Math.PI / 2, 0.95, 0.36);
    attachPlate(tanker, unitCode, 'gse', -4.36, 0.68, 0, -Math.PI / 2, 0.95, 0.36);
    attachVehicleTag(tanker, `CISTERNA COMBUSTIBLE • ${unitCode}`, 'JET A-1 • INFLAMABLE UN 1863', 4.55, '#ef4444', 5.2);
    tanker.add(tankCyl, catwalk, labelL, labelR);

    if (withHose) {
      const hoseCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-0.5, 1.05, 1.35),
        new THREE.Vector3(0.4, 0.9, 2.3),
        new THREE.Vector3(1.5, 2.4, 3.0),
        new THREE.Vector3(2.2, 3.3, 3.3),
      ]);
      tanker.add(new THREE.Mesh(new THREE.TubeGeometry(hoseCurve, 16, 0.065, 8, false), slateDarkMat));
      [[4.9, 1.4], [-4.6, 1.5]].forEach(([cx, cz]) => {
        const cone = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.62, 8), coneOrangeMat);
        cone.position.set(cx, 0.31, cz);
        tanker.add(cone);
      });
    }
    return tanker;
  };

  // ESTACIÓN DE COMBUSTIBLE JET A-1 at (-148, 0, -44)
  const fuelStation = new THREE.Group();
  fuelStation.name = 'EstacionDeCombustible_JetA1';
  fuelStation.position.set(-148, 0, -44);

  const fPad = new THREE.Mesh(new THREE.PlaneGeometry(54, 42), new THREE.MeshStandardMaterial({ color: 0x3b424d, roughness: 0.9 }));
  fPad.rotation.x = -Math.PI / 2;
  fPad.position.y = 0.04;
  fuelStation.add(fPad);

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

  [-18, -6, 6].forEach((tx, idx) => {
    const tCyl = new THREE.Mesh(new THREE.CylinderGeometry(4.6, 4.6, 9.2, 24), whiteConcreteMat);
    tCyl.position.set(tx, 4.6, -9);
    tCyl.castShadow = true;
    const tStripe = new THREE.Mesh(new THREE.CylinderGeometry(4.64, 4.64, 1.2, 24), fireRedMat);
    tStripe.position.set(tx, 7.6, -9);
    const tDome = new THREE.Mesh(new THREE.ConeGeometry(4.75, 1.4, 24), metalSilverMat);
    tDome.position.set(tx, 9.9, -9);
    const lbl = new THREE.Mesh(
      new THREE.PlaneGeometry(5.6, 2.0),
      new THREE.MeshBasicMaterial({ map: createFuelTankLabelTexture(`TANQUE 0${idx + 1}`) })
    );
    lbl.position.set(tx, 4.8, -4.32);
    const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 13.5, 10), metalSilverMat);
    pipe.rotation.x = Math.PI / 2;
    pipe.position.set(tx, 1.5, 2.2);
    fuelStation.add(tCyl, tStripe, tDome, lbl, pipe);
  });

  const rackRoof = new THREE.Mesh(new THREE.BoxGeometry(16, 0.42, 8.5), fireRedMat);
  rackRoof.position.set(-4, 5.6, 12);
  [[-11, 8.5], [3, 8.5], [-11, 15.5], [3, 15.5]].forEach(([px, pz]) => {
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.22, 5.6, 8), safetyYellowMat);
    col.position.set(px, 2.8, pz);
    fuelStation.add(col);
  });
  const fsSign = new THREE.Mesh(
    new THREE.BoxGeometry(15.2, 2.1, 0.26),
    new THREE.MeshBasicMaterial({ map: createSignTexture('ESTACIÓN DE COMBUSTIBLE • JET A-1', 'GRANJA DE TANQUES • ISLA DE CARGA • UN 1863', '#7f1d1d', '#facc15') })
  );
  fsSign.position.set(-4, 6.8, 16.2);
  const tankerStation = buildFuelTanker('FUEL-03', false);
  tankerStation.position.set(-4, 0.05, 12);
  fuelStation.add(rackRoof, fsSign, tankerStation);
  group.add(fuelStation);

  // =========================================================================
  // 5. BOMBEROS AERONÁUTICOS (SEI / ARFF) at (+126, 0, -40)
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
    fireGroup.add(bay);
  });
  const watchTower = new THREE.Mesh(new THREE.BoxGeometry(4.5, 11.5, 4.5), fireRedMat);
  watchTower.position.set(12.2, 5.75, 5);
  const fireSign = new THREE.Mesh(
    new THREE.BoxGeometry(19, 2.4, 0.25),
    new THREE.MeshBasicMaterial({ map: createSignTexture('BOMBEROS AERONÁUTICOS • SEI', 'RESCATE ARFF • RESPUESTA < 2 MIN A PISTA 09/27', '#7f1d1d', '#facc15') })
  );
  fireSign.position.set(-1, 8.8, -3.1);
  fireSign.rotation.y = Math.PI;

  const emergencyBeacons = [];
  const buildCrashTender = (fx, fz, unitCode) => {
    const t = new THREE.Group();
    const chassis = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.9, 9.2), slateDarkMat);
    chassis.position.y = 0.85;
    const body = new THREE.Mesh(new THREE.BoxGeometry(3.1, 2.2, 8.6), fireLimeMat);
    body.position.y = 2.35;
    const stripe = new THREE.Mesh(new THREE.BoxGeometry(3.18, 0.52, 8.68), fireRedMat);
    stripe.position.y = 2.15;
    const cannonPipe = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.16, 2.2, 8), metalSilverMat);
    cannonPipe.rotation.x = Math.PI / 2 - 0.18;
    cannonPipe.position.set(0, 3.95, -3.5);
    const redLightMat = new THREE.MeshBasicMaterial({ color: 0xef4444 });
    const blueLightMat = new THREE.MeshBasicMaterial({ color: 0x3b82f6 });
    const lRed = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.28, 0.35), redLightMat);
    lRed.position.set(-0.65, 3.6, -3.6);
    const lBlue = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.28, 0.35), blueLightMat);
    lBlue.position.set(0.65, 3.6, -3.6);
    emergencyBeacons.push({ redMat: redLightMat, blueMat: blueLightMat });
    attachPlate(t, unitCode, 'fire', 0, 0.9, -4.64, Math.PI, 1.0, 0.38);
    attachPlate(t, unitCode, 'fire', 0, 0.9, 4.64, 0, 1.0, 0.38);
    attachVehicleTag(t, `BOMBEROS SEI • ${unitCode}`, 'CARRO BOMBA AEROPORTUARIO', 4.75, '#ef4444', 4.8);
    t.add(chassis, body, stripe, cannonPipe, lRed, lBlue);
    t.position.set(fx, 0, fz);
    return t;
  };
  fireGroup.add(firePad, fireBldg, fireRedBand, watchTower, fireSign, buildCrashTender(-7.5, -8.5, 'ARFF-01'), buildCrashTender(2.0, -8.5, 'ARFF-02'));
  group.add(fireGroup);

  // =========================================================================
  // 6. HANDLING GSE AROUND HERO AIRCRAFT + PATROL
  // =========================================================================
  const buildServiceTruck = (color, length = 5.4, height = 2.0, plateCode = 'GSE-01', roleLabel = 'SERVICIO GSE') => {
    const truck = new THREE.Group();
    const chassis = new THREE.Mesh(new THREE.BoxGeometry(length, 0.7, 2.2), slateDarkMat);
    chassis.position.y = 0.6;
    const cab = new THREE.Mesh(new THREE.BoxGeometry(1.7, height * 0.85, 2.1), whiteConcreteMat);
    cab.position.set(length * 0.34, 0.95 + height * 0.42, 0);
    const cargo = new THREE.Mesh(new THREE.BoxGeometry(length * 0.62, height * 0.8, 2.15), new THREE.MeshStandardMaterial({ color, roughness: 0.4 }));
    cargo.position.set(-length * 0.14, 0.95 + height * 0.4, 0);
    const amber = new THREE.Mesh(new THREE.SphereGeometry(0.18, 8, 8), new THREE.MeshBasicMaterial({ color: 0xf59e0b }));
    amber.position.set(length * 0.34, 1.0 + height * 0.9, 0);
    attachPlate(truck, plateCode, 'gse', length / 2 + 0.06, 0.68, 0, Math.PI / 2, 0.96, 0.36);
    attachPlate(truck, plateCode, 'gse', -length / 2 - 0.06, 0.68, 0, -Math.PI / 2, 0.96, 0.36);
    attachVehicleTag(truck, `${roleLabel} • ${plateCode}`, 'HANDLING GSE', height + 1.45, '#facc15', 4.2);
    truck.add(chassis, cab, cargo, amber);
    return truck;
  };

  const tug = buildServiceTruck(0xf59e0b, 4.4, 1.15, 'GSE-PB01', 'PUSHBACK');
  tug.position.set(-4.2, 0.05, 7.6);
  tug.rotation.y = Math.PI / 2;
  const towbar = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 3.8, 8), safetyYellowMat);
  towbar.rotation.x = Math.PI / 2;
  towbar.position.set(-4.2, 0.45, 3.8);
  group.add(tug, towbar);

  const fuelTruck1 = buildFuelTanker('FUEL-01', true);
  fuelTruck1.position.set(-13.6, 0.05, -13.2);
  fuelTruck1.rotation.y = 0.22;
  group.add(fuelTruck1);

  const patrolTruck = buildServiceTruck(0x0ea5e9, 5.4, 1.8, 'OPS-0927', 'OPERACIONES RAMPA');
  patrolTruck.position.set(-55, 0.05, -42);
  group.add(patrolTruck);

  // =========================================================================
  // 7. ESTACIONES ILS (LOCALIZADOR LOC + SENDA DE PLANEO GS)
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
  // 8. ESTACIÓN VOR / DME (Doppler VOR Circular Counterpoise + Cone + 16 Antennas)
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
  // 9. PARQUEO REMOTO (Posiciones R-01 & R-02 sin manga + Escalera + Bus!)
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
      new THREE.PlaneGeometry(4.4, 1.3),
      new THREE.MeshBasicMaterial({ map: createSpaceTagTexture(`POSICIÓN R-0${idx + 1}`, 'PARQUEO REMOTO', '#facc15', '#1e293b') })
    );
    standId.rotation.x = -Math.PI / 2;
    standId.position.set(sx, 0.06, 12.2);
    remoteGroup.add(lead, stopB, boxL, boxR, standId);
  });

  const remPlane = new THREE.Group();
  remPlane.position.set(-10, 0, 2);
  const rpBody = new THREE.Mesh(new THREE.CylinderGeometry(1.55, 1.55, 20, 20), whiteConcreteMat);
  rpBody.rotation.x = Math.PI / 2;
  rpBody.position.set(0, 3.6, -4);
  const rpNose = new THREE.Mesh(new THREE.ConeGeometry(1.55, 4.2, 18), whiteConcreteMat);
  rpNose.rotation.x = Math.PI / 2;
  rpNose.position.set(0, 3.55, 8.1);
  const rpTail = new THREE.Mesh(new THREE.ConeGeometry(1.55, 6.2, 18), whiteConcreteMat);
  rpTail.rotation.x = -Math.PI / 2;
  rpTail.position.set(0, 3.7, -17.0);
  const rpFin = new THREE.Mesh(new THREE.BoxGeometry(0.28, 4.8, 3.6), tealAccentMat);
  rpFin.position.set(0, 6.2, -14.8);
  const rpWings = new THREE.Mesh(new THREE.BoxGeometry(23, 0.3, 3.6), whiteConcreteMat);
  rpWings.position.set(0, 3.0, -4.5);
  const rpRegMat = new THREE.MeshBasicMaterial({ map: createAircraftRegTexture('OB-3045-P', 'PARQUEO REMOTO R-01', '#0d9488') });
  [-1, 1].forEach((s) => {
    const rr = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.78, 3.4), rpRegMat);
    rr.position.set(s * 1.6, 3.75, -10.0);
    remPlane.add(rr);
  });
  remPlane.add(rpBody, rpNose, rpTail, rpFin, rpWings);
  remoteGroup.add(remPlane);

  const stairs = new THREE.Group();
  stairs.position.set(-5.8, 0, 5.4);
  const stChassis = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.65, 1.8), slateDarkMat);
  stChassis.position.y = 0.5;
  const stRamp = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.25, 1.55), metalSilverMat);
  stRamp.position.set(-0.3, 1.9, 0);
  stRamp.rotation.z = -0.58;
  const stPlat = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.22, 1.7), safetyYellowMat);
  stPlat.position.set(-2.4, 3.25, 0);
  attachPlate(stairs, 'GSE-ST01', 'gse', 2.24, 0.55, 0, Math.PI / 2, 0.84, 0.3);
  attachVehicleTag(stairs, 'ESCALERA MÓVIL • GSE-ST01', 'EMBARQUE REMOTO', 4.4, '#facc15', 4.4);
  stairs.add(stChassis, stRamp, stPlat);
  remoteGroup.add(stairs);

  const remBus = new THREE.Group();
  remBus.position.set(0.5, 0, 10.5);
  const rbBody = new THREE.Mesh(new THREE.BoxGeometry(9.6, 2.5, 2.7), lapBlueMat);
  rbBody.position.y = 1.6;
  const rbWin = new THREE.Mesh(new THREE.BoxGeometry(8.8, 0.95, 2.75), slateDarkMat);
  rbWin.position.y = 2.0;
  attachPlate(remBus, 'BUS-REM01', 'gse', 4.84, 0.72, 0, Math.PI / 2, 1.0, 0.36);
  attachPlate(remBus, 'BUS-REM01', 'gse', -4.84, 0.72, 0, -Math.PI / 2, 1.0, 0.36);
  attachVehicleTag(remBus, 'BUS PLATAFORMA • BUS-REM01', 'TRASLADO PARQUEO REMOTO', 3.7, '#38bdf8', 5.2);
  remBus.add(rbBody, rbWin);
  remoteGroup.add(remBus);

  const remSign = new THREE.Mesh(
    new THREE.PlaneGeometry(14.5, 2.8),
    new THREE.MeshBasicMaterial({ map: createSpaceTagTexture('PARQUEO REMOTO • POSICIONES R-01 / R-02', 'SIN MANGA • BUS Y ESCALERA MÓVIL', '#38bdf8'), side: THREE.DoubleSide })
  );
  remSign.position.set(1, 8.8, 15.0);
  remoteGroup.add(remSign);
  group.add(remoteGroup);

  scene.add(group);

  return {
    group,
    update(elapsed) {
      radarPivot.rotation.y = elapsed * 1.4;
      const blink = Math.sin(elapsed * 4.5) > 0;
      beaconMat.color.setHex(blink ? 0xff2222 : 0x450a0a);
      vorBeaconMat.color.setHex(blink ? 0xff2222 : 0x450a0a);

      const flash = Math.sin(elapsed * 10) > 0;
      emergencyBeacons.forEach((b) => {
        b.redMat.color.setHex(flash ? 0xff2222 : 0x450a0a);
        b.blueMat.color.setHex(flash ? 0x172554 : 0x3b82f6);
      });

      const t = (elapsed * 0.045) % 1;
      const xPos = t < 0.5 ? -70 + t * 2 * 140 : 70 - (t - 0.5) * 2 * 140;
      patrolTruck.position.x = xPos;
      patrolTruck.rotation.y = t < 0.5 ? 0 : Math.PI;
    },
  };
}
