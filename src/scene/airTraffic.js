import * as THREE from 'three';
import { createAircraftRegTexture } from '../utils/textures.js';

function createSmoothCone(radius, length, radialSegs = 22, power = 0.54) {
  const pts = [];
  for (let i = 0; i <= 12; i++) {
    const t = i / 12;
    const r = radius * Math.pow(1 - t, power);
    pts.push(new THREE.Vector2(Math.max(0.01, r), t * length));
  }
  const geo = new THREE.LatheGeometry(pts, radialSegs);
  geo.rotateX(Math.PI / 2);
  return geo;
}

function createExteriorAirliner(liveryHex = 0x1e1b6e, accentHex = 0xe11d48, scale = 0.92, regCode = 'OB-2019-P', airlineSub = 'LIMA • SPJC') {
  const plane = new THREE.Group();

  const whiteMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.24, metalness: 0.25 });
  const liveryMat = new THREE.MeshStandardMaterial({ color: liveryHex, roughness: 0.3, metalness: 0.32 });
  const accentMat = new THREE.MeshStandardMaterial({ color: accentHex, roughness: 0.34, metalness: 0.25 });
  const metalMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.24, metalness: 0.8 });
  const glassMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.08, metalness: 0.88 });
  const tireMat = new THREE.MeshStandardMaterial({ color: 0x0b0f19, roughness: 0.92 });

  // Fuselage aligned along +Z
  const body = new THREE.Mesh(new THREE.CylinderGeometry(1.9, 1.9, 25, 24), whiteMat);
  body.rotation.x = Math.PI / 2;
  body.position.set(0, 4.3, -10.5);
  body.castShadow = true;
  plane.add(body);

  // Side livery stripe + cabin window row band
  const stripe = new THREE.Mesh(new THREE.CylinderGeometry(1.925, 1.925, 24.5, 24, 1, true), liveryMat);
  stripe.rotation.x = Math.PI / 2;
  stripe.position.set(0, 4.05, -10.5);
  stripe.scale.set(1, 0.2, 1);
  const winBand = new THREE.Mesh(new THREE.CylinderGeometry(1.92, 1.92, 22, 24, 1, true), glassMat);
  winBand.rotation.x = Math.PI / 2;
  winBand.position.set(0, 4.55, -11);
  winBand.scale.set(1, 0.14, 1);
  plane.add(stripe, winBand);

  // Smooth aerodynamic parabolic nose cone
  const nose = new THREE.Mesh(createSmoothCone(1.9, 5.1, 24, 0.52), whiteMat);
  nose.position.set(0, 4.25, 2.0);
  nose.castShadow = true;
  plane.add(nose);

  // Cockpit windshield visor
  const visor = new THREE.Mesh(new THREE.BoxGeometry(2.35, 0.62, 1.2), glassMat);
  visor.position.set(0, 4.95, 2.8);
  visor.rotation.x = 0.28;
  plane.add(visor);

  // Smooth tapered tail cone
  const tailGeo = createSmoothCone(1.9, 9.2, 24, 0.85);
  tailGeo.rotateY(Math.PI);
  const tail = new THREE.Mesh(tailGeo, whiteMat);
  tail.position.set(0, 4.35, -23.0);
  tail.castShadow = true;
  plane.add(tail);

  // Swept Vertical Tail Fin
  const finShape = new THREE.Shape();
  finShape.moveTo(0, 0);
  finShape.lineTo(5.2, 0);
  finShape.lineTo(2.1, 6.2);
  finShape.lineTo(0.2, 6.2);
  finShape.closePath();
  const finGeo = new THREE.ExtrudeGeometry(finShape, { depth: 0.3, bevelEnabled: true, bevelThickness: 0.04, bevelSize: 0.04 });
  finGeo.rotateY(-Math.PI / 2);
  const fin = new THREE.Mesh(finGeo, liveryMat);
  fin.position.set(0.15, 5.4, -23.5);
  fin.castShadow = true;
  plane.add(fin);

  // Horizontal Stabilizers
  const hShape = new THREE.Shape();
  hShape.moveTo(0, 0);
  hShape.lineTo(5.6, -2.2);
  hShape.lineTo(5.6, -3.2);
  hShape.lineTo(0, -2.1);
  hShape.closePath();
  const hGeo = new THREE.ExtrudeGeometry(hShape, { depth: 0.2, bevelEnabled: false });
  hGeo.rotateX(Math.PI / 2);
  const hR = new THREE.Mesh(hGeo, whiteMat);
  hR.position.set(0.5, 4.8, -26.8);
  const hL = hR.clone();
  hL.scale.x = -1;
  hL.position.x = -0.5;
  plane.add(hR, hL);

  // Swept Main Wings
  const wShape = new THREE.Shape();
  wShape.moveTo(0, 0);
  wShape.lineTo(14.2, -5.8);
  wShape.lineTo(14.2, -7.2);
  wShape.lineTo(0, -4.8);
  wShape.closePath();
  const wGeo = new THREE.ExtrudeGeometry(wShape, { depth: 0.32, bevelEnabled: true, bevelThickness: 0.04, bevelSize: 0.04 });
  wGeo.rotateX(Math.PI / 2);
  const wPort = new THREE.Mesh(wGeo, whiteMat);
  wPort.position.set(1.5, 3.6, -9.2);
  wPort.castShadow = true;
  const wStbd = wPort.clone();
  wStbd.scale.x = -1;
  wStbd.position.x = -1.5;
  plane.add(wPort, wStbd);

  // Winglets + Nav Lights
  [-1, 1].forEach((side) => {
    const wl = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.75, 1.3), accentMat);
    wl.position.set(side * 15.7, 4.35, -15.8);
    wl.rotation.z = -side * 0.22;
    const nav = new THREE.Mesh(
      new THREE.SphereGeometry(0.22, 8, 8),
      new THREE.MeshBasicMaterial({ color: side === 1 ? 0xef4444 : 0x22c55e })
    );
    nav.position.set(side * 15.9, 3.8, -15.2);
    plane.add(wl, nav);
  });

  // Twin High-Bypass Turbofan Engines with Metallic Intake Lips
  [-5.2, 5.2].forEach((ex) => {
    const nac = new THREE.Mesh(new THREE.CylinderGeometry(1.02, 0.9, 3.4, 20), liveryMat);
    nac.rotation.x = Math.PI / 2;
    nac.position.set(ex, 2.55, -10.2);
    nac.castShadow = true;
    const lip = new THREE.Mesh(new THREE.TorusGeometry(0.96, 0.1, 10, 20), metalMat);
    lip.position.set(ex, 2.55, -8.52);
    const core = new THREE.Mesh(new THREE.CylinderGeometry(0.84, 0.84, 3.46, 16), glassMat);
    core.rotation.x = Math.PI / 2;
    core.position.set(ex, 2.55, -10.2);
    plane.add(nac, lip, core);
  });

  // Landing Gear
  const gearGroup = new THREE.Group();
  const addWheelSet = (gx, gz, r) => {
    const strut = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.1, 2.4, 8), metalMat);
    strut.position.set(gx, 1.4, gz);
    const w = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 0.65, 12), tireMat);
    w.rotation.z = Math.PI / 2;
    w.position.set(gx, r, gz);
    gearGroup.add(strut, w);
  };
  addWheelSet(0, 2.0, 0.4);
  addWheelSet(-3.2, -13.0, 0.55);
  addWheelSet(3.2, -13.0, 0.55);
  plane.add(gearGroup);

  const headlight = new THREE.Mesh(
    new THREE.SphereGeometry(0.24, 8, 8),
    new THREE.MeshBasicMaterial({ color: 0xffffff })
  );
  headlight.position.set(0, 2.3, 2.5);
  plane.add(headlight);

  // Aircraft Civil Registration Plates (Matrícula en ambos lados del fuselaje y sobre el ala!)
  const regHex = `#${accentHex.toString(16).padStart(6, '0')}`;
  const regMat = new THREE.MeshBasicMaterial({ map: createAircraftRegTexture(regCode, airlineSub, regHex) });
  [-1, 1].forEach((side) => {
    const sideReg = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.92, 4.0), regMat);
    sideReg.position.set(side * 1.96, 4.42, -18.0);
    plane.add(sideReg);
  });
  const wingReg = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 1.15), regMat);
  wingReg.rotation.x = -Math.PI / 2;
  wingReg.rotation.z = -0.35;
  wingReg.position.set(-8.2, 3.68, -13.6);
  plane.add(wingReg);

  plane.scale.setScalar(scale);
  plane.userData.gearGroup = gearGroup;
  return plane;
}

export function buildAirTraffic(scene, heroAircraftGroup) {
  const group = new THREE.Group();
  group.name = 'AirTrafficJorgeChavez';

  // --- 1. PARKED AIRCRAFT AT PUERTA 22 (NACIONAL) & PUERTA 18 (INTERNACIONAL) ---
  const plane14 = createExteriorAirliner(0xd97706, 0xfacc15, 0.92, 'OB-220-N', 'NACIONAL • PUERTA 22');
  plane14.position.set(-42.0, 0, -0.2);
  group.add(plane14);

  const plane16 = createExteriorAirliner(0x0284c7, 0x38bdf8, 0.92, 'N784AV', 'INTERNACIONAL • PUERTA 18');
  plane16.position.set(34.0, 0, -0.2);
  group.add(plane16);

  // --- 2. LIVE ANIMATED AIRCRAFT ON RUNWAY 09/27 & TAXIWAY ALPHA ---
  const takeoffPlane = createExteriorAirliner(0x0d9488, 0x22d3ee, 0.88, 'CC-AZQ', 'PISTA 09 • DESPEGUE');
  group.add(takeoffPlane);

  const landingPlane = createExteriorAirliner(0x0284c7, 0xf59e0b, 0.88, 'OB-2198-P', 'PISTA 09 • ATERRIZAJE');
  group.add(landingPlane);

  const taxiPlane = createExteriorAirliner(0xdc2626, 0xf59e0b, 0.85, 'HK-5312', 'RODAJE • TAXIWAY A');
  group.add(taxiPlane);

  const smokeMat = new THREE.MeshBasicMaterial({
    color: 0xe2e8f0,
    transparent: true,
    opacity: 0,
  });
  const smokePuff = new THREE.Mesh(new THREE.SphereGeometry(1.8, 10, 10), smokeMat);
  smokePuff.position.set(-108, 0.8, -92);
  group.add(smokePuff);

  scene.add(group);

  const flights = [
    {
      id: 'INT-160',
      callsign: 'INT-160',
      route: 'Puerta 16 • Internacional',
      phase: 'Embarcando',
      statusClass: 'status-boarding',
      speedKt: 0,
      altitudeFt: 0,
      headingDeg: 180,
      position: new THREE.Vector3(-4.2, 4.5, -12),
      mesh: heroAircraftGroup,
      isHero: true,
    },
    {
      id: 'AV-090',
      callsign: 'AV-090',
      route: 'Pista 09 • Despegue',
      phase: 'Despegando',
      statusClass: 'status-takeoff',
      speedKt: 145,
      altitudeFt: 0,
      headingDeg: 90,
      position: new THREE.Vector3(-135, 0, -92),
      mesh: takeoffPlane,
      isHero: false,
    },
    {
      id: 'SK-274',
      callsign: 'SK-274',
      route: 'Pista 09 • Aterrizaje',
      phase: 'Aproximación',
      statusClass: 'status-landing',
      speedKt: 132,
      altitudeFt: 450,
      headingDeg: 90,
      position: new THREE.Vector3(-210, 28, -92),
      mesh: landingPlane,
      isHero: false,
    },
    {
      id: 'IB-410',
      callsign: 'IB-410',
      route: 'Rodaje Alpha → Puerta 18',
      phase: 'En Rodaje',
      statusClass: 'status-taxi',
      speedKt: 18,
      altitudeFt: 0,
      headingDeg: 340,
      position: new THREE.Vector3(60, 0, -56),
      mesh: taxiPlane,
      isHero: false,
    },
  ];

  function updateTakeoffLoop(t) {
    const cycle = (t % 36) / 36;
    const f = flights[1];
    let x = -142;
    let y = 0;
    let z = -92;
    let pitch = 0;
    let roll = 0;
    let yaw = Math.PI / 2;

    if (cycle < 0.32) {
      const u = cycle / 0.32;
      const eased = u * u;
      x = -144 + eased * 188;
      y = 0;
      z = -92;
      if (u > 0.78) {
        const rotU = (u - 0.78) / 0.22;
        pitch = -rotU * 0.24;
        y = rotU * rotU * 4.5;
      }
      f.phase = u > 0.75 ? 'Rotación / Despegue' : 'Carrera Pista 16L';
      f.speedKt = Math.round(18 + eased * 145);
      f.altitudeFt = Math.round(y * 3.28);
      f.headingDeg = 160;
      takeoffPlane.userData.gearGroup.visible = true;
    } else if (cycle < 0.56) {
      const u = (cycle - 0.32) / 0.24;
      x = 44 + u * 210;
      y = 4.5 + u * 54;
      z = -92;
      pitch = -0.22;
      f.phase = 'Ascenso Inicial';
      f.speedKt = Math.round(163 + u * 65);
      f.altitudeFt = Math.round(y * 12);
      f.headingDeg = 160;
      takeoffPlane.userData.gearGroup.visible = u < 0.25;
    } else if (cycle < 0.88) {
      const u = (cycle - 0.56) / 0.32;
      const angle = u * Math.PI;
      const cx = 10;
      const cz = -170;
      const rx = 244;
      const rz = 78;
      x = cx + Math.cos(angle) * rx;
      z = cz - Math.sin(angle) * rz;
      y = 58.5 - u * 18;
      const dx = -Math.sin(angle) * rx;
      const dz = -Math.cos(angle) * rz;
      yaw = Math.atan2(dx, dz);
      pitch = 0.04;
      roll = -0.34 * Math.sin(angle);
      f.phase = 'Viraje Circuito LIM';
      f.speedKt = 218;
      f.altitudeFt = Math.round(y * 14);
      f.headingDeg = (Math.round((yaw * 180) / Math.PI) + 360) % 360;
      takeoffPlane.userData.gearGroup.visible = false;
    } else {
      const u = (cycle - 0.88) / 0.12;
      x = -136 - u * 8;
      z = -56 - u * 36;
      y = 0;
      yaw = Math.atan2(-8, -36);
      if (u > 0.7) yaw = Math.PI / 2;
      f.phase = 'Alineando Pista 16L';
      f.speedKt = 15;
      f.altitudeFt = 0;
      f.headingDeg = 160;
      takeoffPlane.userData.gearGroup.visible = true;
    }

    takeoffPlane.position.set(x, y, z);
    takeoffPlane.rotation.order = 'YXZ';
    takeoffPlane.rotation.set(pitch, yaw, roll);
    f.position.set(x, y + 4.5, z);
  }

  function updateLandingLoop(t) {
    const cycle = ((t + 18) % 36) / 36;
    const f = flights[2];
    let x = -220;
    let y = 32;
    let z = -92;
    let pitch = 0.06;
    let yaw = Math.PI / 2;
    let smokeAlpha = 0;

    if (cycle < 0.42) {
      const u = cycle / 0.42;
      x = -295 + u * 187;
      y = Math.pow(1 - u, 1.35) * 44;
      z = -92;
      pitch = u > 0.86 ? -0.07 : 0.06;
      f.phase = u > 0.85 ? 'Contacto Pista 16L' : 'Aproximación Final';
      f.speedKt = Math.round(148 - u * 22);
      f.altitudeFt = Math.round(y * 12);
      f.headingDeg = 160;
      landingPlane.userData.gearGroup.visible = true;
    } else if (cycle < 0.72) {
      const u = (cycle - 0.42) / 0.30;
      const eased = 1 - Math.pow(1 - u, 1.8);
      x = -108 + eased * 244;
      y = 0;
      z = -92;
      pitch = 0;
      if (u < 0.14) {
        smokeAlpha = (1 - u / 0.14) * 0.65;
        smokePuff.scale.setScalar(1 + u * 16);
      }
      f.phase = 'Frenado en Pista';
      f.speedKt = Math.round(126 * (1 - eased) + 18);
      f.altitudeFt = 0;
      f.headingDeg = 160;
    } else if (cycle < 0.84) {
      const u = (cycle - 0.72) / 0.12;
      x = 136;
      z = -92 + u * 36;
      y = 0;
      yaw = 0;
      pitch = 0;
      f.phase = 'Desalojando Pista';
      f.speedKt = 16;
      f.altitudeFt = 0;
      f.headingDeg = 250;
    } else {
      const u = (cycle - 0.84) / 0.16;
      x = 136 - u * 96;
      z = -56;
      y = 0;
      yaw = -Math.PI / 2;
      pitch = 0;
      f.phase = 'Rodaje a Puerta 14';
      f.speedKt = 15;
      f.altitudeFt = 0;
      f.headingDeg = 340;
    }

    smokeMat.opacity = smokeAlpha;
    landingPlane.position.set(x, y, z);
    landingPlane.rotation.order = 'YXZ';
    landingPlane.rotation.set(pitch, yaw, 0);
    f.position.set(x, y + 4.5, z);
  }

  function updateTaxiLoop(t) {
    const cycle = (t % 42) / 42;
    const f = flights[3];
    let x;
    let yaw;
    if (cycle < 0.5) {
      const u = cycle * 2;
      x = -110 + u * 205;
      yaw = Math.PI / 2;
      f.headingDeg = 160;
    } else {
      const u = (cycle - 0.5) * 2;
      x = 95 - u * 205;
      yaw = -Math.PI / 2;
      f.headingDeg = 340;
    }
    taxiPlane.position.set(x, 0, -56);
    taxiPlane.rotation.set(0, yaw, 0);
    f.position.set(x, 4.5, -56);
    f.speedKt = 18;
  }

  updateTakeoffLoop(0);
  updateLandingLoop(0);
  updateTaxiLoop(0);

  return {
    group,
    flights,
    update(elapsed) {
      updateTakeoffLoop(elapsed);
      updateLandingLoop(elapsed);
      updateTaxiLoop(elapsed);
    },
  };
}
