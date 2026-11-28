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
  group.name = 'AirportStructures';

  const whiteConcreteMat = new THREE.MeshStandardMaterial({ color: 0xf5f0ea, roughness: 0.58, metalness: 0.12 });
  const lapBlueMat = new THREE.MeshStandardMaterial({ color: 0xc2652a, roughness: 0.34, metalness: 0.62 }); // Sculptural Copper Accent
  const darkMetalMat = new THREE.MeshStandardMaterial({ color: 0x292524, roughness: 0.42, metalness: 0.55 });
  const metalSilverMat = new THREE.MeshStandardMaterial({ color: 0xdbe4ee, roughness: 0.25, metalness: 0.78 });
  const fireRedMat = new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.38, metalness: 0.25 });
  const fireLimeMat = new THREE.MeshStandardMaterial({ color: 0xa3e635, roughness: 0.35, metalness: 0.2 });
  const safetyYellowMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.45, metalness: 0.2 });
  const coneOrangeMat = new THREE.MeshStandardMaterial({ color: 0xf97316, roughness: 0.5 });
  const tireMat = new THREE.MeshStandardMaterial({ color: 0x0b0f19, roughness: 0.92 });
  const towerGlassMat = new THREE.MeshPhysicalMaterial({
    color: 0x0c2d48,
    roughness: 0.1,
    metalness: 0.28,
    transparent: true,
    opacity: 0.68,
  });

  // Helper: Add Raised 3D Front/Rear/Side License Plate with dark bezel (highly visible!)
  const attachPlate = (parent, code, style, x, y, z, rotY = 0, w = 1.05, h = 0.4) => {
    const pMat = new THREE.MeshBasicMaterial({ map: createLicensePlateTexture(code, style) });
    const plate = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.06), pMat);
    plate.position.set(x, y, z);
    plate.rotation.y = rotY;
    parent.add(plate);
  };

  // Helper: Small crisp floating identification tag above GSE vehicles / structures
  const attachVehicleTag = (parent, title, sub, y, accent = '#38bdf8', w = 4.4) => {
    const tag = new THREE.Mesh(
      new THREE.PlaneGeometry(w, w * 0.23),
      new THREE.MeshBasicMaterial({ map: createSpaceTagTexture(title, sub, accent), side: THREE.DoubleSide })
    );
    tag.position.set(0, y, 0);
    parent.add(tag);
  };

  // =========================================================================
  // 1. SCULPTURAL TULIP / HOURGLASS TORRE DE CONTROL JORGE PALACIOS at (92, 0, 18)
  // =========================================================================
  const tower = new THREE.Group();
  tower.name = 'TorreDeControl';
  tower.position.set(92, 0, 18);

  const towerBase = new THREE.Mesh(new THREE.CylinderGeometry(11.2, 12.4, 6.2, 24), whiteConcreteMat);
  towerBase.position.y = 3.1;
  towerBase.castShadow = true;
  towerBase.receiveShadow = true;
  const baseBand = new THREE.Mesh(new THREE.CylinderGeometry(11.5, 11.5, 1.2, 24), lapBlueMat);
  baseBand.position.y = 5.6;

  // Clear Tower Identification Sign on Base
  const atcSignTex = createSignTexture('TORRE DE CONTROL • ATC LIM', 'CORPAC / LAP  •  CONTROL DE TRÁFICO AÉREO', '#1c1917', '#f59e0b');
  const atcSignW = new THREE.Mesh(new THREE.BoxGeometry(0.28, 2.2, 13.5), new THREE.MeshBasicMaterial({ map: atcSignTex }));
  atcSignW.position.set(-11.6, 4.8, 0);
  const atcSignS = new THREE.Mesh(new THREE.BoxGeometry(15.5, 2.2, 0.28), new THREE.MeshBasicMaterial({ map: atcSignTex }));
  atcSignS.position.set(0, 4.8, 11.6);
  tower.add(towerBase, baseBand, atcSignW, atcSignS);

  // Sculptural Hourglass / Tulip Hyperboloid Shaft
  const tulipPts = [
    new THREE.Vector2(6.4, 6.2),
    new THREE.Vector2(4.2, 16.0),
    new THREE.Vector2(3.0, 26.0),
    new THREE.Vector2(4.0, 35.0),
    new THREE.Vector2(8.0, 42.0),
  ];
  const shaft = new THREE.Mesh(new THREE.LatheGeometry(tulipPts, 28), whiteConcreteMat);
  shaft.castShadow = true;
  tower.add(shaft);

  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const fin = new THREE.Mesh(new THREE.BoxGeometry(0.45, 35, 0.8), lapBlueMat);
    fin.position.set(Math.cos(a) * 4.5, 24.0, Math.sin(a) * 4.5);
    fin.rotation.y = -a;
    tower.add(fin);
  }

  const collar = new THREE.Mesh(new THREE.CylinderGeometry(8.8, 7.8, 1.8, 28), lapBlueMat);
  collar.position.y = 42.6;
  collar.castShadow = true;
  tower.add(collar);

  const consoleMat = new THREE.MeshBasicMaterial({ color: 0x22d3ee });
  const consoleRing = new THREE.Mesh(new THREE.CylinderGeometry(5.0, 5.0, 1.5, 20), consoleMat);
  consoleRing.position.y = 45.2;
  tower.add(consoleRing);

  const glassCab = new THREE.Mesh(new THREE.CylinderGeometry(9.8, 8.4, 4.8, 28), towerGlassMat);
  glassCab.position.y = 46.2;
  tower.add(glassCab);

  const cabRoof = new THREE.Mesh(new THREE.CylinderGeometry(5.6, 11.4, 1.9, 28), darkMetalMat);
  cabRoof.position.y = 49.5;
  cabRoof.castShadow = true;
  const cabRoofTrim = new THREE.Mesh(new THREE.TorusGeometry(11.3, 0.26, 8, 28), lapBlueMat);
  cabRoofTrim.rotation.x = Math.PI / 2;
  cabRoofTrim.position.y = 48.6;
  tower.add(cabRoof, cabRoofTrim);

  const radarPivot = new THREE.Group();
  radarPivot.position.set(0, 51.2, 0);
  const radarMast = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.5, 2.4, 8), darkMetalMat);
  const radarBar = new THREE.Mesh(
    new THREE.BoxGeometry(6.4, 0.85, 0.5),
    new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.35, metalness: 0.4 })
  );
  radarBar.position.y = 1.35;
  radarPivot.add(radarMast, radarBar);
  tower.add(radarPivot);

  const beaconMat = new THREE.MeshBasicMaterial({ color: 0xff2222 });
  const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.5, 10, 10), beaconMat);
  beacon.position.set(3.4, 53.0, 0);
  const antenna = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.12, 3.2, 6), darkMetalMat);
  antenna.position.set(3.4, 51.4, 0);
  tower.add(antenna, beacon);

  group.add(tower);

  // =========================================================================
  // 2. HANGAR DE MANTENIMIENTO MRO at (-96, 0, -14)
  // =========================================================================
  const hangar = new THREE.Group();
  hangar.position.set(-96, 0, -14);

  const hangarWallMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.6, metalness: 0.3 });
  const hangarRoofMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.45, metalness: 0.55 });

  const backWall = new THREE.Mesh(new THREE.BoxGeometry(1.2, 14, 34), hangarWallMat);
  backWall.position.set(-18, 7, 0);
  backWall.castShadow = true;
  const sideN = new THREE.Mesh(new THREE.BoxGeometry(36, 14, 1.2), hangarWallMat);
  sideN.position.set(0, 7, -17);
  sideN.castShadow = true;
  const sideS = sideN.clone();
  sideS.position.z = 17;

  // Distinct Modern Angular Sawtooth / Butterfly Truss Roof for MRO Hangar!
  const hangarRoof = new THREE.Group();
  [-11.5, 0, 11.5].forEach((rz) => {
    const sawSlope = new THREE.Mesh(new THREE.BoxGeometry(37, 0.55, 13.0), hangarRoofMat);
    sawSlope.position.set(0, 15.2, rz);
    sawSlope.rotation.x = 0.24;
    sawSlope.castShadow = true;
    const sawGlass = new THREE.Mesh(new THREE.BoxGeometry(36.5, 2.8, 0.2), towerGlassMat);
    sawGlass.position.set(0, 15.3, rz - 6.2);
    hangarRoof.add(sawSlope, sawGlass);
  });

  const doorL = new THREE.Mesh(new THREE.BoxGeometry(0.8, 13.5, 7), lapBlueMat);
  doorL.position.set(17.8, 6.75, -13.5);
  const doorR = doorL.clone();
  doorR.position.z = 13.5;

  const hangarSignTex = createSignTexture('HANGAR DE MANTENIMIENTO MRO', 'TALLER DE REPARACIÓN DE AERONAVES', '#0f172a', '#38bdf8');
  const hangarSign = new THREE.Mesh(
    new THREE.BoxGeometry(0.24, 2.4, 15.5),
    new THREE.MeshBasicMaterial({ map: hangarSignTex })
  );
  hangarSign.position.set(18.2, 15.2, 0);

  const pad = new THREE.Mesh(
    new THREE.PlaneGeometry(54, 42),
    new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.9 })
  );
  pad.rotation.x = -Math.PI / 2;
  pad.position.set(6, 0.04, 0);

  const maintFuse = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.5, 19, 16), whiteConcreteMat);
  maintFuse.rotation.z = Math.PI / 2;
  maintFuse.position.set(-2, 3.6, 0);
  const maintWings = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.35, 22), metalSilverMat);
  maintWings.position.set(-2, 3.1, 0);
  const maintTail = new THREE.Mesh(new THREE.BoxGeometry(3.5, 5.2, 0.32), lapBlueMat);
  maintTail.position.set(-10.5, 6.4, 0);
  // Registration plate OB-1940-P on maintenance aircraft inside Hangar MRO
  const mRegMat = new THREE.MeshBasicMaterial({ map: createAircraftRegTexture('OB-1940-P', 'MANTENIMIENTO MRO', '#0369a1') });
  const mRegS = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.85, 0.06), mRegMat);
  mRegS.position.set(-5.5, 3.8, 1.54);
  const mRegN = mRegS.clone();
  mRegN.position.z = -1.54;
  hangar.add(mRegS, mRegN);
  [-4.2, 4.2].forEach((sz) => {
    const scaff = new THREE.Mesh(new THREE.BoxGeometry(8, 3.2, 1.6), safetyYellowMat);
    scaff.position.set(2, 1.6, sz);
    hangar.add(scaff);
  });

  hangar.add(backWall, sideN, sideS, hangarRoof, doorL, doorR, hangarSign, pad, maintFuse, maintWings, maintTail);
  group.add(hangar);

  // =========================================================================
  // 3. TERMINAL DE CARGA (Lado Tierra) at (-134, 0, 98) — WITH TRUCK PLATES!
  // =========================================================================
  const cargoGroup = new THREE.Group();
  cargoGroup.name = 'TerminalDeCarga';
  cargoGroup.position.set(-134, 0, 98);

  const cargoPad = new THREE.Mesh(
    new THREE.PlaneGeometry(66, 56),
    new THREE.MeshStandardMaterial({ color: 0x3f4754, roughness: 0.9 })
  );
  cargoPad.rotation.x = -Math.PI / 2;
  cargoPad.position.y = 0.04;

  // Stepped 2-Tier Sculptural Cargo Warehouse
  const warehouse = new THREE.Mesh(new THREE.BoxGeometry(44, 8.5, 28), whiteConcreteMat);
  warehouse.position.set(0, 4.25, -8);
  warehouse.castShadow = true;
  warehouse.receiveShadow = true;
  const whUpper = new THREE.Mesh(new THREE.BoxGeometry(28, 4.5, 18), darkMetalMat);
  whUpper.position.set(-4, 10.75, -10);
  const whStripe = new THREE.Mesh(new THREE.BoxGeometry(44.4, 1.4, 28.4), lapBlueMat);
  whStripe.position.set(0, 7.8, -8);
  cargoGroup.add(whUpper);

  const cargoSignTex = createSignTexture(
    'TERMINAL DE CARGA • CARGO LIM',
    'MERCANCÍAS • CONTENEDORES ULD • LOGÍSTICA',
    '#0f172a',
    '#f59e0b'
  );
  const cargoSign = new THREE.Mesh(
    new THREE.BoxGeometry(22, 2.8, 0.3),
    new THREE.MeshBasicMaterial({ map: cargoSignTex })
  );
  cargoSign.position.set(0, 12.2, 6.2);

  for (let dx = -16; dx <= 16; dx += 8) {
    const bay = new THREE.Mesh(new THREE.BoxGeometry(4.6, 4.2, 0.3), darkMetalMat);
    bay.position.set(dx, 2.4, 6.08);
    cargoGroup.add(bay);
  }

  const palletWoodMat = new THREE.MeshStandardMaterial({ color: 0xa16207, roughness: 0.85 });
  [[-16, 13], [-12, 13], [-8, 13], [-16, 18], [-12, 18]].forEach(([ux, uz]) => {
    const uld = new THREE.Mesh(new THREE.BoxGeometry(2.6, 2.1, 2.4), metalSilverMat);
    uld.position.set(ux, 1.15, uz);
    uld.castShadow = true;
    const baseP = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.2, 2.6), palletWoodMat);
    baseP.position.set(ux, 0.1, uz);
    cargoGroup.add(uld, baseP);
  });

  // Two Semi-Trucks with real plates C5G-774 & C8K-912
  [
    { tx: 6, plate: 'C5G-774' },
    { tx: 15, plate: 'C8K-912' },
  ].forEach(({ tx, plate }) => {
    const truck = new THREE.Group();
    const trailer = new THREE.Mesh(new THREE.BoxGeometry(3.0, 3.6, 11.5), whiteConcreteMat);
    trailer.position.set(0, 2.3, 12.5);
    trailer.castShadow = true;
    const cab = new THREE.Mesh(new THREE.BoxGeometry(2.8, 2.8, 3.0), lapBlueMat);
    cab.position.set(0, 1.9, 19.8);
    attachPlate(truck, plate, 'peru', 0, 0.9, 21.34, 0, 0.9, 0.34);
    attachPlate(truck, plate, 'peru', 0, 0.9, 6.72, Math.PI, 0.9, 0.34);
    truck.position.x = tx;
    cargoGroup.add(truck);
  });

  const fork = new THREE.Group();
  const fBody = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.3, 2.2), new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.4 }));
  fBody.position.y = 0.85;
  const fMast = new THREE.Mesh(new THREE.BoxGeometry(1.1, 2.6, 0.22), darkMetalMat);
  fMast.position.set(0, 1.4, 1.2);
  attachPlate(fork, 'CRG-FK1', 'gse', 0, 0.7, -1.12, Math.PI, 0.62, 0.24);
  fork.add(fBody, fMast);
  fork.position.set(-2, 0, 14);
  fork.rotation.y = -0.6;
  cargoGroup.add(cargoPad, warehouse, whStripe, cargoSign, fork);
  group.add(cargoGroup);

  // =========================================================================
  // 4. REALISTIC AVIATION FUEL TANKER BUILDER (JET A-1 + UN 1863 + PLATES!)
  // =========================================================================
  const buildFuelTanker = (unitCode = 'FUEL-01', withHose = false) => {
    const tanker = new THREE.Group();

    // Heavy multi-axle chassis
    const chassis = new THREE.Mesh(new THREE.BoxGeometry(8.6, 0.55, 2.55), darkMetalMat);
    chassis.position.y = 0.65;
    tanker.add(chassis);

    // 3 pairs of heavy truck tires
    const wGeo = new THREE.CylinderGeometry(0.48, 0.48, 2.75, 14);
    wGeo.rotateX(Math.PI / 2);
    [-3.1, -1.7, 2.9].forEach((wx) => {
      const axle = new THREE.Mesh(wGeo, tireMat);
      axle.position.set(wx, 0.48, 0);
      tanker.add(axle);
    });

    // Detailed White/Red Cab with Windshield, Headlights, Safety Bumper & Beacon
    const cab = new THREE.Mesh(new THREE.BoxGeometry(2.1, 2.15, 2.45), whiteConcreteMat);
    cab.position.set(3.2, 1.85, 0);
    cab.castShadow = true;
    const cabRedBand = new THREE.Mesh(new THREE.BoxGeometry(2.14, 0.45, 2.49), fireRedMat);
    cabRedBand.position.set(3.2, 1.25, 0);
    const windshield = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.92, 2.2), darkMetalMat);
    windshield.position.set(4.22, 2.22, 0);
    const bumper = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.42, 2.55), safetyYellowMat);
    bumper.position.set(4.32, 0.62, 0);
    const amberBeacon = new THREE.Mesh(
      new THREE.CylinderGeometry(0.14, 0.16, 0.24, 10),
      new THREE.MeshBasicMaterial({ color: 0xf59e0b })
    );
    amberBeacon.position.set(3.35, 3.05, 0);
    tanker.add(cab, cabRedBand, windshield, bumper, amberBeacon);

    // Pressurized Cylindrical JET A-1 Aluminum/White Tank + End Caps
    const tankLen = 5.6;
    const tankCyl = new THREE.Mesh(new THREE.CylinderGeometry(1.18, 1.18, tankLen, 20), whiteConcreteMat);
    tankCyl.rotation.z = Math.PI / 2;
    tankCyl.position.set(-1.1, 2.1, 0);
    tankCyl.castShadow = true;
    // Red hazard rings around tank ends
    [-3.7, 1.5].forEach((rx) => {
      const ring = new THREE.Mesh(new THREE.CylinderGeometry(1.205, 1.205, 0.35, 20), fireRedMat);
      ring.rotation.z = Math.PI / 2;
      ring.position.set(rx, 2.1, 0);
      tanker.add(ring);
    });
    // 3 Top Loading Manhole Domes + Top Catwalk & Railings
    [-2.7, -1.1, 0.5].forEach((dx) => {
      const dome = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.36, 0.26, 12), metalSilverMat);
      dome.position.set(dx, 3.32, 0);
      tanker.add(dome);
    });
    const catwalk = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.08, 0.95), darkMetalMat);
    catwalk.position.set(-1.1, 3.3, 0);
    [-0.5, 0.5].forEach((rz) => {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.06, 0.06), safetyYellowMat);
      rail.position.set(-1.1, 3.72, rz);
      tanker.add(rail);
    });
    // Rear vertical steel access ladder
    [-0.25, 0.25].forEach((lz) => {
      const ladderBar = new THREE.Mesh(new THREE.BoxGeometry(0.06, 2.8, 0.06), metalSilverMat);
      ladderBar.position.set(-4.02, 2.2, lz);
      tanker.add(ladderBar);
    });
    // Side Pump Cabinet, Pressure Gauges, Hose Reel & Red Fire Extinguisher
    const pumpBox = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.95, 0.45), metalSilverMat);
    pumpBox.position.set(0.7, 1.15, 1.18);
    const hoseReel = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.35, 12), darkMetalMat);
    hoseReel.rotation.x = Math.PI / 2;
    hoseReel.position.set(-0.5, 1.05, 1.28);
    const extinguisher = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.55, 8), fireRedMat);
    extinguisher.position.set(1.85, 1.15, 1.25);

    // BIG READABLE "COMBUSTIBLE JET A-1 • UN 1863" LABELS ON BOTH SIDES & REAR!
    const fuelLblMat = new THREE.MeshBasicMaterial({ map: createFuelTankLabelTexture(unitCode) });
    const labelL = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 1.5), fuelLblMat);
    labelL.position.set(-1.1, 2.1, 1.22);
    const labelR = labelL.clone();
    labelR.rotation.y = Math.PI;
    labelR.position.z = -1.22;
    const labelBack = new THREE.Mesh(new THREE.PlaneGeometry(1.85, 0.72), fuelLblMat);
    labelBack.rotation.y = -Math.PI / 2;
    labelBack.position.set(-3.96, 2.15, 0);

    // Front & Rear License Plates
    attachPlate(tanker, unitCode, 'gse', 4.46, 0.62, 0, Math.PI / 2, 0.85, 0.32);
    attachPlate(tanker, unitCode, 'gse', -4.34, 0.68, 0, -Math.PI / 2, 0.85, 0.32);

    // Floating crisp role badge above tanker
    attachVehicleTag(tanker, `CISTERNA COMBUSTIBLE • ${unitCode}`, 'JET A-1 • INFLAMABLE UN 1863', 4.55, '#ef4444', 5.2);

    tanker.add(tankCyl, catwalk, pumpBox, hoseReel, extinguisher, labelL, labelR, labelBack);

    if (withHose) {
      // Refueling hose arching up to aircraft wing + 2 orange safety cones!
      const hoseCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-0.5, 1.05, 1.35),
        new THREE.Vector3(0.4, 0.9, 2.3),
        new THREE.Vector3(1.5, 2.4, 3.0),
        new THREE.Vector3(2.2, 3.3, 3.3),
      ]);
      const hoseMesh = new THREE.Mesh(new THREE.TubeGeometry(hoseCurve, 16, 0.065, 8, false), darkMetalMat);
      tanker.add(hoseMesh);

      [[4.9, 1.4], [-4.6, 1.5]].forEach(([cx, cz]) => {
        const cone = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.62, 8), coneOrangeMat);
        cone.position.set(cx, 0.31, cz);
        tanker.add(cone);
      });
    }

    return tanker;
  };

  // =========================================================================
  // 5. ESTACIÓN DE COMBUSTIBLE / GRANJA JET A-1 at (-146, 0, -44)
  // =========================================================================
  const fuelStation = new THREE.Group();
  fuelStation.name = 'EstacionDeCombustible_JetA1';
  fuelStation.position.set(-146, 0, -44);

  // Concrete Fuel Farm Pad + Containment Bund Wall (Dique de Contención)
  const fPad = new THREE.Mesh(
    new THREE.PlaneGeometry(54, 42),
    new THREE.MeshStandardMaterial({ color: 0x3b424d, roughness: 0.9 })
  );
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

  // 2 Sculptural Spherical JET A-1 Hortonspheres on legs + 1 Horizontal Pressure Cylinder!
  [-17, -4].forEach((tx, idx) => {
    const sphere = new THREE.Mesh(new THREE.SphereGeometry(5.1, 24, 18), whiteConcreteMat);
    sphere.position.set(tx, 6.2, -9);
    sphere.castShadow = true;
    const eqBand = new THREE.Mesh(new THREE.TorusGeometry(5.12, 0.24, 8, 28), fireRedMat);
    eqBand.rotation.x = Math.PI / 2;
    eqBand.position.set(tx, 6.2, -9);
    for (let l = 0; l < 4; l++) {
      const a = (l / 4) * Math.PI * 2 + Math.PI / 4;
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, 6.0, 8), darkMetalMat);
      leg.position.set(tx + Math.cos(a) * 3.7, 3.0, -9 + Math.sin(a) * 3.7);
      fuelStation.add(leg);
    }
    const lbl = new THREE.Mesh(
      new THREE.PlaneGeometry(5.6, 2.0),
      new THREE.MeshBasicMaterial({ map: createFuelTankLabelTexture(`ESFERA 0${idx + 1}`) })
    );
    lbl.position.set(tx, 6.2, -3.55);
    const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 13.5, 10), metalSilverMat);
    pipe.rotation.x = Math.PI / 2;
    pipe.position.set(tx, 1.5, 2.2);
    const valve = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.08, 6, 12), fireRedMat);
    valve.position.set(tx, 1.85, 0.5);
    fuelStation.add(sphere, eqBand, lbl, pipe, valve);
  });
  const hTank = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 2.6, 10.5, 20), whiteConcreteMat);
  hTank.rotation.x = Math.PI / 2;
  hTank.position.set(7.5, 3.8, -9);
  hTank.castShadow = true;
  const hStripe = new THREE.Mesh(new THREE.CylinderGeometry(2.64, 2.64, 1.4, 20), fireRedMat);
  hStripe.rotation.x = Math.PI / 2;
  hStripe.position.set(7.5, 3.8, -9);
  const hPipe = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 13.5, 10), metalSilverMat);
  hPipe.rotation.x = Math.PI / 2;
  hPipe.position.set(7.5, 1.5, 2.2);
  fuelStation.add(hTank, hStripe, hPipe);

  // Main Collector Manifold Pipe connecting all 3 tanks into the Tanker Loading Island
  const manifold = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 28, 10), safetyYellowMat);
  manifold.rotation.z = Math.PI / 2;
  manifold.position.set(-6, 1.5, 8.8);
  fuelStation.add(manifold);

  // Tanker Loading Rack Canopy (Isla de Carga de Cisternas) at (x = -4, z = 12)
  const rackRoof = new THREE.Mesh(new THREE.BoxGeometry(16, 0.42, 8.5), fireRedMat);
  rackRoof.position.set(-4, 5.6, 12);
  rackRoof.castShadow = true;
  [[-11, 8.5], [3, 8.5], [-11, 15.5], [3, 15.5]].forEach(([px, pz]) => {
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.22, 5.6, 8), safetyYellowMat);
    col.position.set(px, 2.8, pz);
    fuelStation.add(col);
  });
  // Main Illuminated Station Sign on Loading Canopy
  const fuelStationSignTex = createSignTexture(
    'ESTACIÓN DE COMBUSTIBLE • JET A-1',
    'GRANJA DE TANQUES  •  ISLA DE CARGA  •  UN 1863',
    '#7f1d1d',
    '#facc15'
  );
  const fsSignFront = new THREE.Mesh(
    new THREE.BoxGeometry(15.2, 2.1, 0.26),
    new THREE.MeshBasicMaterial({ map: fuelStationSignTex })
  );
  fsSignFront.position.set(-4, 6.8, 16.2);
  const fsSignBack = fsSignFront.clone();
  fsSignBack.position.z = 7.8;
  fsSignBack.rotation.y = Math.PI;
  fuelStation.add(rackRoof, fsSignFront, fsSignBack);

  // Control Booth & Fire Extinguisher Cart at Fuel Station
  const fBooth = new THREE.Mesh(new THREE.BoxGeometry(5.2, 3.2, 4.2), whiteConcreteMat);
  fBooth.position.set(16, 1.6, 11);
  const fBoothBand = new THREE.Mesh(new THREE.BoxGeometry(5.3, 0.65, 4.3), fireRedMat);
  fBoothBand.position.set(16, 2.85, 11);
  const fBoothSign = new THREE.Mesh(
    new THREE.PlaneGeometry(4.6, 1.0),
    new THREE.MeshBasicMaterial({ map: createSpaceTagTexture('CONTROL COMBUSTIBLE', 'PROHIBIDO FUMAR • SOLO PERSONAL', '#ef4444') })
  );
  fBoothSign.position.set(16, 4.1, 13.15);
  fuelStation.add(fBooth, fBoothBand, fBoothSign);

  // Tanker FUEL-03 parked right under the Loading Island filling up with Jet A-1!
  const tankerStation = buildFuelTanker('FUEL-03', false);
  tankerStation.position.set(-4, 0.05, 12);
  fuelStation.add(tankerStation);

  group.add(fuelStation);

  // =========================================================================
  // 6. ESTACIÓN DE BOMBEROS AEROPORTUARIOS (SEI / ARFF) at (+124, 0, -40)
  // =========================================================================
  const fireGroup = new THREE.Group();
  fireGroup.name = 'EstacionDeBomberos_SEI';
  fireGroup.position.set(124, 0, -40);

  const firePad = new THREE.Mesh(
    new THREE.PlaneGeometry(46, 36),
    new THREE.MeshStandardMaterial({ color: 0x3b424d, roughness: 0.9 })
  );
  firePad.rotation.x = -Math.PI / 2;
  firePad.position.y = 0.04;

  const fireBldg = new THREE.Mesh(new THREE.BoxGeometry(28, 7.2, 16), whiteConcreteMat);
  fireBldg.position.set(0, 3.6, 5);
  fireBldg.castShadow = true;
  // Modern Slanted Cantilevered Red Firehouse Roof
  const fireRedBand = new THREE.Mesh(new THREE.BoxGeometry(31, 0.85, 21), fireRedMat);
  fireRedBand.position.set(0, 7.8, 3.8);
  fireRedBand.rotation.x = 0.1;

  [-8.5, 0, 8.5].forEach((bx) => {
    const bay = new THREE.Mesh(new THREE.BoxGeometry(5.6, 4.6, 0.5), darkMetalMat);
    bay.position.set(bx, 2.3, -2.9);
    fireGroup.add(bay);
  });

  const watchTower = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 3.2, 12.2, 8), fireRedMat);
  watchTower.position.set(12.8, 6.1, 4.5);
  const fireSignTex = createSignTexture(
    'ESTACIÓN DE BOMBEROS • SEI',
    'RESCATE ARFF  •  RESPUESTA < 2 MIN A PISTA 16L/34R',
    '#7f1d1d',
    '#facc15'
  );
  const fireSign = new THREE.Mesh(
    new THREE.BoxGeometry(19, 2.4, 0.25),
    new THREE.MeshBasicMaterial({ map: fireSignTex })
  );
  fireSign.position.set(-1, 8.8, -3.1);
  fireSign.rotation.y = Math.PI;

  const emergencyBeacons = [];
  const buildCrashTender = (fx, fz, unitCode) => {
    const t = new THREE.Group();
    const chassis = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.9, 9.2), darkMetalMat);
    chassis.position.y = 0.85;
    const body = new THREE.Mesh(new THREE.BoxGeometry(3.1, 2.2, 8.6), fireLimeMat);
    body.position.y = 2.35;
    body.castShadow = true;
    const stripe = new THREE.Mesh(new THREE.BoxGeometry(3.18, 0.52, 8.68), fireRedMat);
    stripe.position.y = 2.15;
    const windsh = new THREE.Mesh(new THREE.BoxGeometry(2.9, 1.1, 0.2), darkMetalMat);
    windsh.position.set(0, 2.65, -4.32);
    const cannonBase = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.4, 0.5, 8), darkMetalMat);
    cannonBase.position.set(0, 3.7, -2.5);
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

    // Front & Rear Emergency Plates + Top Identification Tag
    attachPlate(t, unitCode, 'fire', 0, 0.9, -4.64, Math.PI, 0.95, 0.36);
    attachPlate(t, unitCode, 'fire', 0, 0.9, 4.64, 0, 0.95, 0.36);
    attachVehicleTag(t, `BOMBEROS SEI • ${unitCode}`, 'CARRO BOMBA AEROPORTUARIO', 4.75, '#ef4444', 4.8);

    t.add(chassis, body, stripe, windsh, cannonBase, cannonPipe, lRed, lBlue);
    t.position.set(fx, 0, fz);
    return t;
  };

  fireGroup.add(firePad, fireBldg, fireRedBand, watchTower, fireSign);
  fireGroup.add(buildCrashTender(-7.5, -8.5, 'ARFF-01'));
  fireGroup.add(buildCrashTender(2.0, -8.5, 'ARFF-02'));
  group.add(fireGroup);

  // =========================================================================
  // 7. HANDLING / SERVICIOS EN TIERRA GSE — ALL WITH PLATES & LABELS!
  // =========================================================================
  const buildServiceTruck = (color, length = 5.4, height = 2.0, plateCode = 'GSE-01', roleLabel = 'SERVICIO GSE') => {
    const truck = new THREE.Group();
    const mat = new THREE.MeshStandardMaterial({ color, roughness: 0.4, metalness: 0.35 });
    const cabMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.35 });
    const darkMat = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.85 });

    const chassis = new THREE.Mesh(new THREE.BoxGeometry(length, 0.7, 2.2), darkMat);
    chassis.position.y = 0.6;
    truck.add(chassis);

    const cab = new THREE.Mesh(new THREE.BoxGeometry(1.7, height * 0.85, 2.1), cabMat);
    cab.position.set(length * 0.34, 0.95 + height * 0.42, 0);
    cab.castShadow = true;
    truck.add(cab);

    const cargo = new THREE.Mesh(new THREE.BoxGeometry(length * 0.62, height * 0.8, 2.15), mat);
    cargo.position.set(-length * 0.14, 0.95 + height * 0.4, 0);
    cargo.castShadow = true;
    truck.add(cargo);

    const amber = new THREE.Mesh(
      new THREE.SphereGeometry(0.18, 8, 8),
      new THREE.MeshBasicMaterial({ color: 0xf59e0b })
    );
    amber.position.set(length * 0.34, 1.0 + height * 0.9, 0);
    truck.add(amber);

    // Front, Rear & Side GSE Plates (clearly readable from any angle!)
    attachPlate(truck, plateCode, 'gse', length / 2 + 0.06, 0.68, 0, Math.PI / 2, 0.96, 0.36);
    attachPlate(truck, plateCode, 'gse', -length / 2 - 0.06, 0.68, 0, -Math.PI / 2, 0.96, 0.36);
    attachPlate(truck, plateCode, 'gse', length * 0.34, 1.15, 1.1, 0, 0.96, 0.36);
    attachPlate(truck, plateCode, 'gse', length * 0.34, 1.15, -1.1, Math.PI, 0.96, 0.36);
    attachVehicleTag(truck, `${roleLabel} • ${plateCode}`, 'HANDLING GSE', height + 1.45, '#facc15', 4.2);

    return truck;
  };

  // 7a. PUSHBACK Tractor + Yellow Towbar attached to Hero Aircraft LA-2462 nose gear!
  const tug = buildServiceTruck(0xf59e0b, 4.4, 1.15, 'GSE-PB01', 'PUSHBACK');
  tug.position.set(-4.2, 0.05, 7.6);
  tug.rotation.y = Math.PI / 2;
  const towbar = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 3.8, 8), safetyYellowMat);
  towbar.rotation.x = Math.PI / 2;
  towbar.position.set(-4.2, 0.45, 3.8);
  group.add(tug, towbar);

  // 7b. COMBUSTIBLE JET A-1 — Realistic Tanker FUEL-01 refueling Hero Aircraft LA-2462!
  const fuelTruckA1 = buildFuelTanker('FUEL-01', true);
  fuelTruckA1.position.set(-13.6, 0.05, -13.2);
  fuelTruckA1.rotation.y = 0.22;
  group.add(fuelTruckA1);

  // 7c. CATERING Hi-Loader Scissor Truck (GSE-CAT04) raised to Aft Starboard Door!
  const catering = new THREE.Group();
  catering.position.set(-8.6, 0.05, -21.8);
  const catBase = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.7, 6.2), darkMetalMat);
  catBase.position.y = 0.55;
  const catCab = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.6, 1.8), whiteConcreteMat);
  catCab.position.set(0, 1.6, 2.2);
  const strut1 = new THREE.Mesh(new THREE.BoxGeometry(0.18, 3.1, 0.18), new THREE.MeshStandardMaterial({ color: 0xf59e0b }));
  strut1.position.set(0, 2.1, -0.5);
  strut1.rotation.x = 0.55;
  const strut2 = strut1.clone();
  strut2.rotation.x = -0.55;
  const catBox = new THREE.Mesh(new THREE.BoxGeometry(2.35, 2.15, 4.6), whiteConcreteMat);
  catBox.position.set(0, 4.45, -0.6);
  catBox.castShadow = true;
  const catStripe = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.45, 4.64), lapBlueMat);
  catStripe.position.set(0, 4.45, -0.6);
  const catBridge = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.22, 1.8), metalSilverMat);
  catBridge.position.set(1.8, 3.45, 0.2);
  attachPlate(catering, 'GSE-CAT04', 'gse', 0, 0.65, 3.14, 0, 0.8, 0.3);
  attachPlate(catering, 'GSE-CAT04', 'gse', 0, 0.65, -3.14, Math.PI, 0.8, 0.3);
  attachVehicleTag(catering, 'CATERING • GSE-CAT04', 'ABASTECIMIENTO A BORDO', 6.3, '#38bdf8', 4.6);
  catering.add(catBase, catCab, strut1, strut2, catBox, catStripe, catBridge);
  group.add(catering);

  // 7d. EQUIPAJE / MALETAS (Baggage Belt Loader GSE-BL02 + Tractor Train GSE-BAG07)
  const beltLoader = new THREE.Group();
  beltLoader.position.set(-8.2, 0.05, -6.2);
  const blBase = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.7, 4.2), new THREE.MeshStandardMaterial({ color: 0x0ea5e9 }));
  blBase.position.y = 0.5;
  const blRamp = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.18, 5.4), darkMetalMat);
  blRamp.position.set(1.1, 1.65, 0);
  blRamp.rotation.y = Math.PI / 2;
  blRamp.rotation.x = -0.34;
  attachPlate(beltLoader, 'GSE-BL02', 'gse', 0, 0.54, 2.15, 0, 0.92, 0.34);
  attachPlate(beltLoader, 'GSE-BL02', 'gse', 0, 0.54, -2.15, Math.PI, 0.92, 0.34);
  attachVehicleTag(beltLoader, 'CINTA EQUIPAJE • GSE-BL02', 'CARGA A BODEGA', 3.0, '#38bdf8', 4.3);
  beltLoader.add(blBase, blRamp);
  group.add(beltLoader);

  const bagTrain = new THREE.Group();
  bagTrain.position.set(-14.2, 0.05, -2.5);
  const bTractor = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.1, 2.6), safetyYellowMat);
  bTractor.position.set(0, 0.7, 3.4);
  attachPlate(bagTrain, 'GSE-BAG07', 'gse', 0, 0.58, 4.76, 0, 0.92, 0.34);
  attachPlate(bagTrain, 'GSE-BAG07', 'gse', 0.79, 0.72, 3.4, Math.PI / 2, 0.92, 0.34);
  attachPlate(bagTrain, 'GSE-BAG07', 'gse', -0.79, 0.72, 3.4, -Math.PI / 2, 0.92, 0.34);
  attachVehicleTag(bagTrain, 'CARROS MALETAS • GSE-BAG07', 'TRANSPORTE EQUIPAJE', 2.45, '#facc15', 4.5);
  bagTrain.add(bTractor);
  [0, -3.2].forEach((cz) => {
    const cart = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.25, 2.6), metalSilverMat);
    cart.position.set(0, 0.45, cz);
    const luggageColors = [0xdc2626, 0x2563eb, 0x10b981, 0xf59e0b];
    for (let b = 0; b < 4; b++) {
      const m = new THREE.Mesh(
        new THREE.BoxGeometry(0.65, 0.45, 0.75),
        new THREE.MeshStandardMaterial({ color: luggageColors[b] })
      );
      m.position.set(b % 2 === 0 ? -0.38 : 0.38, 0.82, cz + (b < 2 ? -0.55 : 0.55));
      bagTrain.add(m);
    }
    bagTrain.add(cart);
  });
  group.add(bagTrain);

  // 7e. LIMPIEZA (Cabin Cleaning Service Van GSE-CLN05)
  const cleanVan = buildServiceTruck(0x10b981, 4.6, 1.8, 'GSE-CLN05', 'LIMPIEZA CABINA');
  cleanVan.position.set(2.4, 0.05, -16.8);
  cleanVan.rotation.y = -Math.PI / 2;
  group.add(cleanVan);

  // Realistic Fuel Tanker FUEL-02 servicing Gate A3 aircraft + Operations Patrol Truck OPS-LIM03
  const fuelTruckA3 = buildFuelTanker('FUEL-02', true);
  fuelTruckA3.position.set(22.5, 0.05, -14.2);
  fuelTruckA3.rotation.y = 0.4;
  group.add(fuelTruckA3);

  const patrolTruck = buildServiceTruck(0x0ea5e9, 5.6, 1.8, 'OPS-LIM03', 'OPERACIONES RAMPA');
  patrolTruck.position.set(-55, 0.05, -42);
  group.add(patrolTruck);

  // Windsock near runway 16L
  const sockGroup = new THREE.Group();
  sockGroup.position.set(-108, 0, -68);
  const sockPole = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.14, 6.5, 8), darkMetalMat);
  sockPole.position.y = 3.25;
  const sockCone = new THREE.Mesh(
    new THREE.ConeGeometry(0.6, 3.2, 10, 1, true),
    new THREE.MeshStandardMaterial({ color: 0xff5a1f, side: THREE.DoubleSide })
  );
  sockCone.rotation.z = -Math.PI / 2;
  sockCone.position.set(1.7, 6.2, 0);
  sockGroup.add(sockPole, sockCone);
  group.add(sockGroup);

  // =========================================================================
  // 8. ESTACIONES ILS (Instrument Landing System: LOCALIZADOR + SENDA DE PLANEO)
  // =========================================================================
  const checkeredMat = new THREE.MeshStandardMaterial({ map: createCheckeredShelterTexture(), roughness: 0.6 });

  // 8a. ILS LOCALIZER (LOC) — East end past Stopway aligned with Runway 16L/34R centerline (x = 183, z = -92)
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
  locShelter.castShadow = true;
  const locSign = new THREE.Mesh(
    new THREE.PlaneGeometry(11.5, 2.5),
    new THREE.MeshBasicMaterial({
      map: createSpaceTagTexture('ESTACIÓN ILS • LOCALIZADOR (LOC)', 'GUÍA LATERAL DE EJE DE PISTA 16L/34R', '#ef4444'),
      side: THREE.DoubleSide,
    })
  );
  locSign.position.set(0, 5.4, 0);
  locSign.rotation.y = -Math.PI / 2;
  ilsLocGroup.add(locShelter, locSign);
  group.add(ilsLocGroup);

  // 8b. ILS GLIDE SLOPE (GS / Senda de Planeo) — North of Runway 16L Aiming Point (x = -86, z = -121)
  const ilsGsGroup = new THREE.Group();
  ilsGsGroup.name = 'EstacionILS_GlideSlope';
  ilsGsGroup.position.set(-86, 0, -121);

  const gsMast = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.34, 11.5, 8), fireRedMat);
  gsMast.position.y = 5.75;
  gsMast.castShadow = true;
  // White bands on red tower + 3 directional Glide Slope antenna booms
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
  gsShelter.castShadow = true;
  const gsSign = new THREE.Mesh(
    new THREE.PlaneGeometry(12.2, 2.6),
    new THREE.MeshBasicMaterial({
      map: createSpaceTagTexture('ESTACIÓN ILS • SENDA DE PLANEO (GS)', 'GUÍA VERTICAL DE DESCENSO 3° • PISTA 16L', '#ef4444'),
      side: THREE.DoubleSide,
    })
  );
  gsSign.position.set(1.5, 12.8, 0);
  ilsGsGroup.add(gsMast, gsShelter, gsSign);
  group.add(ilsGsGroup);

  // =========================================================================
  // 9. ESTACIÓN VOR / DME (Doppler VOR Circular Counterpoise + Cone + 16 Antennas) at (+42, 0, -125)
  // =========================================================================
  const vorGroup = new THREE.Group();
  vorGroup.name = 'EstacionVOR_DME';
  vorGroup.position.set(42, 0, -125);

  const vorPad = new THREE.Mesh(
    new THREE.CylinderGeometry(8.5, 8.8, 0.22, 24),
    new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.9 })
  );
  vorPad.position.y = 0.11;
  vorGroup.add(vorPad);

  // Support legs under circular Doppler VOR counterpoise platform
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.18, 2.4, 8), darkMetalMat);
    leg.position.set(Math.cos(a) * 5.2, 1.2, Math.sin(a) * 5.2);
    vorGroup.add(leg);
  }

  // Iconic Elevated Circular White Counterpoise Disc
  const counterpoise = new THREE.Mesh(new THREE.CylinderGeometry(6.4, 6.4, 0.32, 28), whiteConcreteMat);
  counterpoise.position.y = 2.45;
  counterpoise.castShadow = true;
  const cpRim = new THREE.Mesh(new THREE.TorusGeometry(6.4, 0.12, 8, 28), fireRedMat);
  cpRim.rotation.x = Math.PI / 2;
  cpRim.position.y = 2.52;

  // Central White Fiberglass VOR Cone + Vertical DME Mast + Red Obstruction Light
  const vorCone = new THREE.Mesh(new THREE.ConeGeometry(2.1, 3.8, 20), whiteConcreteMat);
  vorCone.position.y = 4.4;
  vorCone.castShadow = true;
  const dmeMast = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.18, 3.2, 10), fireRedMat);
  dmeMast.position.y = 7.4;
  const vorBeaconMat = new THREE.MeshBasicMaterial({ color: 0xff2222 });
  const vorBeacon = new THREE.Mesh(new THREE.SphereGeometry(0.28, 8, 8), vorBeaconMat);
  vorBeacon.position.y = 9.1;

  // Ring of 16 Peripheral Doppler VOR Sideband Antennas around Counterpoise Rim
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    const ant = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.2, 1.35, 8), i % 2 === 0 ? whiteConcreteMat : fireRedMat);
    ant.position.set(Math.cos(a) * 5.6, 3.25, Math.sin(a) * 5.6);
    vorGroup.add(ant);
  }

  // Checkered Navigation Equipment Shelter beside VOR
  const vorShelter = new THREE.Mesh(new THREE.BoxGeometry(4.4, 2.8, 3.6), checkeredMat);
  vorShelter.position.set(9.8, 1.4, 1.5);
  vorShelter.castShadow = true;

  const vorSign = new THREE.Mesh(
    new THREE.PlaneGeometry(13.0, 2.7),
    new THREE.MeshBasicMaterial({
      map: createSpaceTagTexture('ESTACIÓN VOR / DME • LIM', 'RADIOAYUDA OMNIDIRECCIONAL 114.8 MHz', '#38bdf8'),
      side: THREE.DoubleSide,
    })
  );
  vorSign.position.set(0, 10.6, 0);

  vorGroup.add(counterpoise, cpRim, vorCone, dmeMast, vorBeacon, vorShelter, vorSign);
  group.add(vorGroup);

  // =========================================================================
  // 10. PARQUEO REMOTO (Posiciones Remotas R-01 & R-02 sin manga + Escalera + Bus!)
  //     Located on East Remote Apron (x = 58..108, z = -36..-4)
  // =========================================================================
  const remoteGroup = new THREE.Group();
  remoteGroup.name = 'ParqueoRemoto';
  remoteGroup.position.set(82, 0, -20);

  const remPad = new THREE.Mesh(
    new THREE.PlaneGeometry(52, 34),
    new THREE.MeshStandardMaterial({ color: 0x4a5360, roughness: 0.88 })
  );
  remPad.rotation.x = -Math.PI / 2;
  remPad.position.y = 0.038;
  remoteGroup.add(remPad);

  // Stand Markings R-01 (x = -10) and R-02 (x = +12)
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
    // Stand ID sign painted on apron
    const standId = new THREE.Mesh(
      new THREE.PlaneGeometry(4.4, 1.3),
      new THREE.MeshBasicMaterial({ map: createSpaceTagTexture(`POSICIÓN R-0${idx + 1}`, 'PARQUEO REMOTO', '#facc15', '#1e293b') })
    );
    standId.rotation.x = -Math.PI / 2;
    standId.position.set(sx, 0.06, 12.2);
    remoteGroup.add(lead, stopB, boxL, boxR, standId);
  });

  // Remote Parked Commercial Airliner OB-3045-P at Stand R-01 (x = -10, no jetbridge!)
  const remPlane = new THREE.Group();
  remPlane.position.set(-10, 0, 2);
  const rpBody = new THREE.Mesh(new THREE.CylinderGeometry(1.55, 1.55, 20, 20), whiteConcreteMat);
  rpBody.rotation.x = Math.PI / 2;
  rpBody.position.set(0, 3.6, -4);
  rpBody.castShadow = true;
  const rpNose = new THREE.Mesh(new THREE.ConeGeometry(1.55, 4.2, 18), whiteConcreteMat);
  rpNose.rotation.x = Math.PI / 2;
  rpNose.position.set(0, 3.55, 8.1);
  const rpTail = new THREE.Mesh(new THREE.ConeGeometry(1.55, 6.2, 18), whiteConcreteMat);
  rpTail.rotation.x = -Math.PI / 2;
  rpTail.position.set(0, 3.7, -17.0);
  const rpFin = new THREE.Mesh(new THREE.BoxGeometry(0.28, 4.8, 3.6), lapBlueMat);
  rpFin.position.set(0, 6.2, -14.8);
  const rpWings = new THREE.Mesh(new THREE.BoxGeometry(23, 0.3, 3.6), whiteConcreteMat);
  rpWings.position.set(0, 3.0, -4.5);
  rpWings.castShadow = true;
  [-4.2, 4.2].forEach((ex) => {
    const eng = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.7, 2.6, 14), lapBlueMat);
    eng.rotation.x = Math.PI / 2;
    eng.position.set(ex, 2.2, -3.5);
    remPlane.add(eng);
  });
  // Registration OB-3045-P on both sides of remote aircraft!
  const rpRegMat = new THREE.MeshBasicMaterial({ map: createAircraftRegTexture('OB-3045-P', 'REMOTO R-01 • LIMA', '#0284c7') });
  [-1, 1].forEach((s) => {
    const rr = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.78, 3.4), rpRegMat);
    rr.position.set(s * 1.6, 3.75, -10.0);
    remPlane.add(rr);
  });
  remPlane.add(rpBody, rpNose, rpTail, rpFin, rpWings);
  remoteGroup.add(remPlane);

  // Mobile Passenger Boarding Stairs (Escalera Móvil GSE-ST01) docked to front door of OB-3045-P!
  const stairs = new THREE.Group();
  stairs.position.set(-5.8, 0, 5.4);
  const stChassis = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.65, 1.8), darkMetalMat);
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

  // Apron Passenger Boarding Bus (BUS-REM01) dropping passengers at Stand R-01!
  const remBus = new THREE.Group();
  remBus.position.set(0.5, 0, 10.5);
  const rbBody = new THREE.Mesh(new THREE.BoxGeometry(9.6, 2.5, 2.7), lapBlueMat);
  rbBody.position.y = 1.6;
  rbBody.castShadow = true;
  const rbWin = new THREE.Mesh(new THREE.BoxGeometry(8.8, 0.95, 2.75), darkMetalMat);
  rbWin.position.y = 2.0;
  attachPlate(remBus, 'BUS-REM01', 'gse', 4.84, 0.72, 0, Math.PI / 2, 1.0, 0.36);
  attachPlate(remBus, 'BUS-REM01', 'gse', -4.84, 0.72, 0, -Math.PI / 2, 1.0, 0.36);
  attachVehicleTag(remBus, 'BUS PLATAFORMA • BUS-REM01', 'TRASLADO A PARQUEO REMOTO', 3.7, '#38bdf8', 5.2);
  remBus.add(rbBody, rbWin);
  remoteGroup.add(remBus);

  // Main Overhead Sign for Parqueo Remoto
  const remSign = new THREE.Mesh(
    new THREE.PlaneGeometry(14.5, 2.8),
    new THREE.MeshBasicMaterial({
      map: createSpaceTagTexture('PARQUEO REMOTO • POSICIONES R-01 / R-02', 'SIN MANGA • EMBARQUE CON BUS Y ESCALERA MÓVIL', '#38bdf8'),
      side: THREE.DoubleSide,
    })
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

      sockCone.rotation.y = Math.sin(elapsed * 2.1) * 0.14;
    },
  };
}
