import * as THREE from 'three';
import { createCarpetTexture, createSignTexture } from '../utils/textures.js';

export function buildJetBridges(scene) {
  const group = new THREE.Group();
  group.name = 'JetBridges';

  const carpetTex = createCarpetTexture('#173054', '#234c80');
  const carpetMat = new THREE.MeshStandardMaterial({ map: carpetTex, roughness: 0.85 });
  const frameMat = new THREE.MeshStandardMaterial({ color: 0xdbe4ee, roughness: 0.4, metalness: 0.45 });
  const darkMetalMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.5, metalness: 0.65 });
  const canopyMat = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.88, metalness: 0.1 });
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0xcbe8ff,
    transparent: true,
    opacity: 0.34,
    roughness: 0.08,
    metalness: 0.1,
    depthWrite: false,
  });
  const ledStripMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
  const ceilingLedMat = new THREE.MeshBasicMaterial({ color: 0xf0f9ff });
  const yellowSafetyMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.5 });

  const cutawayRoofs = [];

  // Helper to build a bogie wheel assembly underneath a jet bridge
  function buildBogie(x, z, topY) {
    const bogie = new THREE.Group();
    const legH = topY - 0.65;
    [-0.95, 0.95].forEach((ox) => {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.18, legH, 10), darkMetalMat);
      leg.position.set(ox, 0.65 + legH / 2, 0);
      leg.castShadow = true;
      bogie.add(leg);
    });
    const axle = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.32, 0.45), yellowSafetyMat);
    axle.position.set(0, 0.65, 0);
    bogie.add(axle);

    const wheelGeo = new THREE.CylinderGeometry(0.55, 0.55, 0.36, 14);
    wheelGeo.rotateZ(Math.PI / 2);
    [-1.15, 1.15].forEach((wx) => {
      const w = new THREE.Mesh(wheelGeo, canopyMat);
      w.position.set(wx, 0.55, 0);
      w.castShadow = true;
      bogie.add(w);
    });

    bogie.position.set(x, 0, z);
    return bogie;
  }

  // --- 1. WALKABLE HERO JET BRIDGE (MANGA A1 at x = 0, z = 12 -> -3.5) ---
  const buildWalkableMangaA1 = () => {
    const mGroup = new THREE.Group();
    mGroup.name = 'MangaA1';

    const startZ = 12.0;
    const endZ = -2.4; // Tunnel stops at -2.4, followed by Docking Cab (-2.4 to -4.6)
    const length = startZ - endZ; // 14.4m
    const midZ = (startZ + endZ) / 2;
    const startY = 3.2;
    const endY = 3.4;
    const midY = (startY + endY) / 2;
    const slope = Math.atan2(endY - startY, length);

    const tunnel = new THREE.Group();
    tunnel.position.set(0, midY, midZ);
    tunnel.rotation.x = slope;

    const innerW = 2.5;
    const innerH = 2.7;

    // Floor slab with carpet
    const floor = new THREE.Mesh(new THREE.BoxGeometry(innerW + 0.3, 0.24, length + 0.2), darkMetalMat);
    floor.position.y = -0.12;
    floor.castShadow = true;
    const carpet = new THREE.Mesh(new THREE.PlaneGeometry(innerW, length + 0.15), carpetMat);
    carpet.rotation.x = -Math.PI / 2;
    carpet.position.y = 0.01;
    carpet.receiveShadow = true;
    tunnel.add(floor, carpet);

    // Removable roof of jet bridge (for cutaway mode)
    const roof = new THREE.Mesh(new THREE.BoxGeometry(innerW + 0.36, 0.22, length + 0.2), frameMat);
    roof.position.y = innerH + 0.11;
    roof.castShadow = true;
    tunnel.add(roof);
    cutawayRoofs.push(roof);

    // Ceiling glowing light strip
    const ceilLed = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.05, length - 0.6), ceilingLedMat);
    ceilLed.position.y = innerH - 0.02;
    tunnel.add(ceilLed);
    cutawayRoofs.push(ceilLed);

    // Glass side walls + lower kickboard + structural ribs + LED handrail strips
    [-1, 1].forEach((side) => {
      const sx = side * (innerW / 2 + 0.06);
      const kick = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.62, length), frameMat);
      kick.position.set(sx, 0.31, 0);
      const glass = new THREE.Mesh(new THREE.BoxGeometry(0.08, innerH - 0.72, length), glassMat);
      glass.position.set(sx, 0.62 + (innerH - 0.72) / 2, 0);
      const topRail = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.14, length), frameMat);
      topRail.position.set(sx, innerH - 0.05, 0);

      // Glowing cyan handrail inside the manga
      const handrail = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.06, length - 0.4), ledStripMat);
      handrail.position.set(side * (innerW / 2 - 0.06), 0.96, 0);

      tunnel.add(kick, glass, topRail, handrail);
    });

    // External metallic ribs along the telescoping corridor
    for (let rz = -length / 2 + 0.6; rz <= length / 2 - 0.4; rz += 2.2) {
      [-1, 1].forEach((side) => {
        const rib = new THREE.Mesh(new THREE.BoxGeometry(0.2, innerH + 0.2, 0.16), darkMetalMat);
        rib.position.set(side * (innerW / 2 + 0.1), innerH / 2, rz);
        tunnel.add(rib);
      });
    }

    mGroup.add(tunnel);

    // Terminal Rotunda Connector Column at (0, 0, 11.4)
    const rotundaCol = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.25, 3.1, 14), darkMetalMat);
    rotundaCol.position.set(0, 1.55, 11.2);
    mGroup.add(rotundaCol);

    // Docking Cab / 90-degree Turn Vestibule at (x = 0, z = -3.5, y = 3.4)
    // Open on South (+z, connects to tunnel) and West (-x, connects to Aircraft Door L1 at x = -2.15!)
    const cab = new THREE.Group();
    cab.position.set(0, 3.4, -3.5);

    const cabFloor = new THREE.Mesh(new THREE.BoxGeometry(3.75, 0.24, 2.3), darkMetalMat);
    cabFloor.position.set(-0.56, -0.12, 0);
    const cabCarpet = new THREE.Mesh(new THREE.PlaneGeometry(3.75, 2.2), carpetMat);
    cabCarpet.rotation.x = -Math.PI / 2;
    cabCarpet.position.set(-0.56, 0.015, 0);
    cab.add(cabFloor, cabCarpet);

    const cabRoof = new THREE.Mesh(new THREE.BoxGeometry(3.75, 0.22, 2.4), frameMat);
    cabRoof.position.set(-0.56, innerH + 0.11, 0);
    cab.add(cabRoof);
    cutawayRoofs.push(cabRoof);

    // North wall of cab (z = -1.15) with panoramic window looking at runway!
    const cabNorthKick = new THREE.Mesh(new THREE.BoxGeometry(3.65, 0.65, 0.14), frameMat);
    cabNorthKick.position.set(-0.52, 0.325, -1.15);
    const cabNorthGlass = new THREE.Mesh(new THREE.BoxGeometry(3.65, innerH - 0.75, 0.08), glassMat);
    cabNorthGlass.position.set(-0.52, 0.65 + (innerH - 0.75) / 2, -1.15);
    cab.add(cabNorthKick, cabNorthGlass);

    // East wall of cab (x = +1.3)
    const cabEastWall = new THREE.Mesh(new THREE.BoxGeometry(0.16, innerH, 2.3), frameMat);
    cabEastWall.position.set(1.3, innerH / 2, 0);
    cab.add(cabEastWall);

    // South wall of West extension (x ∈ [-2.2, -1.25], z = +1.15)
    const cabSouthExt = new THREE.Mesh(new THREE.BoxGeometry(1.15, innerH, 0.14), frameMat);
    cabSouthExt.position.set(-1.78, innerH / 2, 1.15);
    cab.add(cabSouthExt);

    // Welcome Aboard Sign inside the Docking Cab facing South (+z)
    const welcomeTex = createSignTexture('PUERTA 16 • INTERNACIONAL', '← ABORDAJE VUELO INT-160 • SUBIR AL AVIÓN', '#082f49', '#38bdf8');
    const welcomeSign = new THREE.Mesh(
      new THREE.BoxGeometry(2.3, 0.56, 0.08),
      new THREE.MeshBasicMaterial({ map: welcomeTex })
    );
    welcomeSign.position.set(0, 2.28, -1.06);
    cab.add(welcomeSign);

    // Jetbridge Operator Control Console pedestal in corner of docking cab
    const opConsole = new THREE.Mesh(new THREE.BoxGeometry(0.45, 1.05, 0.42), darkMetalMat);
    opConsole.position.set(0.95, 0.525, -0.82);
    const opScreen = new THREE.Mesh(
      new THREE.PlaneGeometry(0.32, 0.22),
      new THREE.MeshBasicMaterial({ color: 0x10b981 })
    );
    opScreen.position.set(0.95, 1.07, -0.82);
    opScreen.rotation.x = -Math.PI / 2 + 0.3;
    cab.add(opConsole, opScreen);

    // Pleated Rubber Accordion Canopy Seal hugging Hero Aircraft Fuselage at x = -2.15
    for (let i = 0; i < 4; i++) {
      const rx = -1.95 - i * 0.14;
      const topArch = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.22, 2.42), canopyMat);
      topArch.position.set(rx, innerH + 0.05, 0);
      const sideN = new THREE.Mesh(new THREE.BoxGeometry(0.11, innerH + 0.1, 0.18), canopyMat);
      sideN.position.set(rx, innerH / 2, -1.18);
      const sideS = sideN.clone();
      sideS.position.z = 1.18;
      cab.add(topArch, sideN, sideS);
    }

    // Interior warm light inside the Manga
    const mangaLight = new THREE.PointLight(0xe0f2fe, 9, 18, 1.6);
    mangaLight.position.set(0, 2.3, 0);
    cab.add(mangaLight);

    mGroup.add(cab);

    // Bogie wheels supporting Manga A1 under the docking cab
    mGroup.add(buildBogie(0, -2.5, 3.25));

    group.add(mGroup);
  };

  buildWalkableMangaA1();

  // --- 2. EXTERIOR / INTERACTIVE MANGAS FOR GATES A2 (x = -38) & A3 (x = +38) ---
  function buildStandardManga(gateX, name) {
    const mRoot = new THREE.Group();
    mRoot.name = name;
    mRoot.position.set(gateX, 0, 12.0);

    // Fixed rotunda column at gate
    const rotunda = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.4, 3.1, 14), frameMat);
    rotunda.position.set(0, 4.7, -0.5);
    const rotBase = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 1.1, 3.2, 12), darkMetalMat);
    rotBase.position.set(0, 1.6, -0.5);
    mRoot.add(rotunda, rotBase);

    // Pivoting & Telescoping Bridge Arm
    const armPivot = new THREE.Group();
    armPivot.position.set(0, 0, -0.5);

    const outerTube = new THREE.Mesh(new THREE.BoxGeometry(2.65, 2.85, 8.5), frameMat);
    outerTube.position.set(0, 4.7, -4.6);
    outerTube.castShadow = true;

    const glassBand = new THREE.Mesh(new THREE.BoxGeometry(2.7, 1.35, 7.8), glassMat);
    glassBand.position.set(0, 4.9, -4.6);
    armPivot.add(outerTube, glassBand);

    // Inner telescoping extension + docking cab + bogie
    const teleGroup = new THREE.Group();
    const innerTube = new THREE.Mesh(new THREE.BoxGeometry(2.35, 2.55, 7.6), frameMat);
    innerTube.position.set(0, 4.75, -11.2);
    innerTube.castShadow = true;

    const dockHead = new THREE.Mesh(new THREE.BoxGeometry(3.8, 2.75, 2.4), frameMat);
    dockHead.position.set(-0.9, 4.8, -15.0);
    const seal = new THREE.Mesh(new THREE.BoxGeometry(0.65, 2.75, 2.5), canopyMat);
    seal.position.set(-2.9, 4.8, -15.0);

    const bogie = buildBogie(0, -14.2, 3.35);

    teleGroup.add(innerTube, dockHead, seal, bogie);
    armPivot.add(teleGroup);
    mRoot.add(armPivot);
    group.add(mRoot);

    return { mRoot, armPivot, teleGroup };
  }

  const mangaA2 = buildStandardManga(-38, 'MangaA2');
  buildStandardManga(38, 'MangaA3');

  scene.add(group);

  let mangaA2Docked = true;
  let mangaA2Progress = 1; // 1 = docked, 0 = retracted

  return {
    group,
    toggleMangaA2() {
      mangaA2Docked = !mangaA2Docked;
      return mangaA2Docked;
    },
    isMangaA2Docked() {
      return mangaA2Docked;
    },
    setCutaway(enabled) {
      cutawayRoofs.forEach((m) => {
        m.visible = !enabled;
      });
    },
    update(dt) {
      const target = mangaA2Docked ? 1 : 0;
      mangaA2Progress += (target - mangaA2Progress) * Math.min(1, dt * 1.45);
      // Smoothly retract telescoping section & swing slightly away when undocked
      mangaA2.teleGroup.position.z = (1 - mangaA2Progress) * 3.8;
      mangaA2.armPivot.rotation.y = (1 - mangaA2Progress) * -0.18;
    },
  };
}
