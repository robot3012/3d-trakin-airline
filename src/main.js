import './style.css';
import * as THREE from 'three';
import { buildRunwaysAndGround } from './scene/runways.js';
import { buildAirportStructures } from './scene/airportStructures.js';
import { buildTerminal } from './scene/terminal.js';
import { buildJetBridges } from './scene/jetbridges.js';
import { buildHeroAircraft } from './scene/heroAircraft.js';
import { buildAirTraffic } from './scene/airTraffic.js';
import { createTrackingSystem, JOURNEY_STEPS, QUICK_VIEWS, EXPOSITION_ITEMS } from './tracking/trackingSystem.js';
import { createCameraController } from './controls/cameraController.js';

// =========================================================================
// 1. BOOTSTRAP, RESILIENT WEBGL2 SETUP & ERROR REPORTING
// =========================================================================
const container = document.getElementById('canvas-container');
const loaderFill = document.getElementById('loader-fill');
const loaderStatus = document.getElementById('loader-status');
const loaderCard = document.getElementById('loader-card');
const loaderError = document.getElementById('loader-error');
const loaderErrorTitle = document.getElementById('loader-error-title');
const loaderErrorDetail = document.getElementById('loader-error-detail');
const loaderErrorHint = document.getElementById('loader-error-hint');
const btnLoaderRetry = document.getElementById('btn-loader-retry');
const loadingScreen = document.getElementById('loading-screen');

let bootCompleted = false;

const setLoadProgress = (pct, statusText = null) => {
  if (loaderFill) loaderFill.style.width = `${pct}%`;
  if (statusText && loaderStatus) loaderStatus.textContent = statusText;
};

const nextFrame = () =>
  new Promise((resolve) => requestAnimationFrame(() => setTimeout(resolve, 0)));

function showBootError(err, customHint = null) {
  if (bootCompleted) return;
  console.error('[AeroTrack 3D] Error durante la inicialización:', err);
  if (loaderCard) loaderCard.classList.add('has-error');
  if (loaderError) loaderError.classList.remove('hidden');
  if (loaderStatus) {
    loaderStatus.textContent = 'Se detuvo la carga al iniciar la escena 3D.';
  }
  const msg = err instanceof Error ? err.message : String(err || 'Error desconocido');
  if (loaderErrorDetail) loaderErrorDetail.textContent = msg;

  const isWebGLErr = /webgl/i.test(msg);
  if (loaderErrorTitle) {
    loaderErrorTitle.textContent = isWebGLErr
      ? 'WebGL 2 no está disponible en este navegador'
      : 'Error al construir la escena 3D';
  }
  if (loaderErrorHint) {
    loaderErrorHint.textContent =
      customHint ||
      (isWebGLErr
        ? 'Activa la aceleración de gráficos en tu navegador (Chrome/Edge: Configuración → Sistema → "Usar aceleración de gráficos cuando esté disponible") o abre la URL en Chrome/Edge directamente.'
        : 'Revisa la consola del navegador (F12 → Consola) para ver el detalle completo o intenta recargar.');
  }
}

if (btnLoaderRetry) {
  btnLoaderRetry.addEventListener('click', () => window.location.reload());
}

window.addEventListener('error', (event) => {
  if (!bootCompleted) showBootError(event.error || event.message);
});
window.addEventListener('unhandledrejection', (event) => {
  if (!bootCompleted) showBootError(event.reason);
});

function createResilientRenderer() {
  const attempts = [
    { label: 'high-performance + AA', opts: { antialias: true, powerPreference: 'high-performance' }, quality: 'high' },
    { label: 'default + AA', opts: { antialias: true, powerPreference: 'default' }, quality: 'high' },
    { label: 'default sin AA', opts: { antialias: false, powerPreference: 'default' }, quality: 'medium' },
    { label: 'low-power sin AA', opts: { antialias: false, powerPreference: 'low-power', precision: 'mediump' }, quality: 'low' },
    { label: 'básico WebGL2', opts: { antialias: false, alpha: false, depth: true, stencil: false }, quality: 'low' },
  ];

  let lastError = null;
  for (const attempt of attempts) {
    const canvas = document.createElement('canvas');
    try {
      const renderer = new THREE.WebGLRenderer({ canvas, ...attempt.opts });
      if (attempt.quality !== 'high') {
        console.warn(`[AeroTrack 3D] Usando modo gráfico de respaldo (${attempt.label}).`);
      }
      return { renderer, quality: attempt.quality };
    } catch (e) {
      lastError = e;
      console.warn(`[AeroTrack 3D] Falló WebGLRenderer (${attempt.label}):`, e?.message || e);
    }
  }

  // Diagnostic check: see whether WebGL1 exists when WebGL2 failed
  const probe = document.createElement('canvas');
  const hasWebGL1 = Boolean(probe.getContext('webgl') || probe.getContext('experimental-webgl'));
  if (hasWebGL1) {
    throw new Error(
      'WebGL 2 no está disponible (solo WebGL 1). Three.js 0.187 requiere WebGL 2.'
    );
  }
  throw lastError || new Error('Error creating WebGL2 context.');
}

async function initApp() {
  try {
    setLoadProgress(22, 'Inicializando motor gráfico WebGL 3D...');
    await nextFrame();

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x93c5fd);
    scene.fog = new THREE.FogExp2(0xbcd8f5, 0.00145);

    const camera = new THREE.PerspectiveCamera(
      54,
      Math.max(1, window.innerWidth) / Math.max(1, window.innerHeight),
      0.2,
      1200
    );
    camera.position.copy(JOURNEY_STEPS[0].camPos);

    const { renderer, quality } = createResilientRenderer();
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, quality === 'low' ? 1 : 2));
    renderer.shadowMap.enabled = quality !== 'low';
    renderer.shadowMap.type = THREE.PCFShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    container.appendChild(renderer.domElement);

    renderer.domElement.addEventListener('webglcontextlost', (e) => {
      e.preventDefault();
      console.warn('[AeroTrack 3D] Contexto WebGL perdido.');
    });

    // =========================================================================
    // 2. LIGHTING & SKY ATMOSPHERE (DAY / SUNSET / NIGHT)
    // =========================================================================
    const hemiLight = new THREE.HemisphereLight(0xdbeafe, 0x334155, 0.95);
    scene.add(hemiLight);

    const sunLight = new THREE.DirectionalLight(0xfffbeb, 1.9);
    sunLight.position.set(110, 145, 95);
    sunLight.castShadow = quality !== 'low';
    const shadowRes = quality === 'high' ? 2048 : 1024;
    sunLight.shadow.mapSize.set(shadowRes, shadowRes);
    sunLight.shadow.camera.near = 10;
    sunLight.shadow.camera.far = 420;
    const d = 175;
    sunLight.shadow.camera.left = -d;
    sunLight.shadow.camera.right = d;
    sunLight.shadow.camera.top = d;
    sunLight.shadow.camera.bottom = -d;
    sunLight.shadow.bias = -0.0005;
    scene.add(sunLight);

    // Soft stylized drifting clouds overhead
    const cloudsGroup = new THREE.Group();
    const cloudMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.95,
      metalness: 0.0,
      transparent: true,
      opacity: 0.85,
    });
    const clouds = [];
    for (let i = 0; i < 14; i++) {
      const c = new THREE.Group();
      const puffs = 3 + (i % 3);
      for (let p = 0; p < puffs; p++) {
        const puff = new THREE.Mesh(
          new THREE.SphereGeometry(6 + ((i + p) % 4) * 2.5, 10, 8),
          cloudMat
        );
        puff.scale.set(1.5, 0.55, 1.1);
        puff.position.set((p - 1) * 7.5, (p % 2) * 1.4, (p % 3) * 2.5);
        c.add(puff);
      }
      c.position.set(-240 + i * 38, 88 + (i % 4) * 14, -180 + ((i * 53) % 280));
      cloudsGroup.add(c);
      clouds.push(c);
    }
    scene.add(cloudsGroup);

    setLoadProgress(42, 'Construyendo pista 16L/34R, viaducto de llegada y palmeras...');
    await nextFrame();

    // =========================================================================
    // 3. BUILD ALL 3D AIRPORT MODULES
    // =========================================================================
    const runways = buildRunwaysAndGround(scene);
    setLoadProgress(56, 'Construyendo Nueva Torre ATC y Terminal JORGE PALACIOS...');
    await nextFrame();

    const structures = buildAirportStructures(scene);
    const terminal = buildTerminal(scene);
    setLoadProgress(72, 'Conectando mangas telescópicas y aeronave LA-2462...');
    await nextFrame();

    const jetBridges = buildJetBridges(scene);
    const heroAircraft = buildHeroAircraft(scene);
    setLoadProgress(88, 'Activando tráfico aéreo de Lima, radar y recorrido...');
    await nextFrame();

    const airTraffic = buildAirTraffic(scene, heroAircraft.group);
    const tracking = createTrackingSystem(scene);
    const camCtrl = createCameraController(camera, renderer.domElement);

    setLoadProgress(100, '¡Maqueta lista! Iniciando vista 3D...');

// =========================================================================
// 4. TIME OF DAY LIGHTING PRESETS
// =========================================================================
const TIME_PRESETS = {
  day: {
    sky: 0x8bc4f9,
    fog: 0xb6d6f5,
    fogDensity: 0.00125,
    sunColor: 0xfffbeb,
    sunIntensity: 1.95,
    sunPos: [110, 145, 95],
    hemiSky: 0xdbeafe,
    hemiGround: 0x3b4859,
    hemiIntensity: 0.95,
    exposure: 1.08,
    cloudOpacity: 0.85,
    cloudColor: 0xffffff,
    nightFactor: 0.0,
  },
  sunset: {
    sky: 0xea8c55,
    fog: 0xc26d53,
    fogDensity: 0.00175,
    sunColor: 0xff9248,
    sunIntensity: 1.55,
    sunPos: [-165, 38, -60],
    hemiSky: 0xfdba74,
    hemiGround: 0x1e293b,
    hemiIntensity: 0.72,
    exposure: 1.02,
    cloudOpacity: 0.78,
    cloudColor: 0xffd1a9,
    nightFactor: 0.55,
  },
  night: {
    sky: 0x060d1c,
    fog: 0x091326,
    fogDensity: 0.0021,
    sunColor: 0x60a5fa,
    sunIntensity: 0.38,
    sunPos: [-90, 120, 80],
    hemiSky: 0x1e3a5f,
    hemiGround: 0x090f1d,
    hemiIntensity: 0.45,
    exposure: 1.15,
    cloudOpacity: 0.16,
    cloudColor: 0x1e293b,
    nightFactor: 1.0,
  },
};

function applyTimeOfDay(presetKey) {
  const p = TIME_PRESETS[presetKey];
  if (!p) return;
  scene.background.setHex(p.sky);
  scene.fog.color.setHex(p.fog);
  scene.fog.density = p.fogDensity;
  sunLight.color.setHex(p.sunColor);
  sunLight.intensity = p.sunIntensity;
  sunLight.position.set(...p.sunPos);
  hemiLight.color.setHex(p.hemiSky);
  hemiLight.groundColor.setHex(p.hemiGround);
  hemiLight.intensity = p.hemiIntensity;
  renderer.toneMappingExposure = p.exposure;
  cloudMat.opacity = p.cloudOpacity;
  cloudMat.color.setHex(p.cloudColor);

  runways.setNightIntensity(p.nightFactor);
  terminal.setNightIntensity(p.nightFactor);
  heroAircraft.setNightIntensity(p.nightFactor);
}

applyTimeOfDay('day');

// =========================================================================
// 5. UI STATE, HUD CONTROLS & LIVE TRACKING WIRING
// =========================================================================
const zoneNameEl = document.getElementById('zone-name');
const passengerStatusEl = document.getElementById('passenger-status-text');
const tourStepDescEl = document.getElementById('tour-step-desc');
const journeyFillEl = document.getElementById('journey-fill');
const stepNodes = Array.from(document.querySelectorAll('.step-node'));
const walkHintsEl = document.getElementById('walk-hints');
const btnModeOrbit = document.getElementById('btn-mode-orbit');
const btnModeWalk = document.getElementById('btn-mode-walk');
const btnCutaway = document.getElementById('btn-cutaway');
const btnPathGuide = document.getElementById('btn-path-guide');
const btnZonesOverlay = document.getElementById('btn-zones-overlay');
const btnExpoToggle = document.getElementById('btn-expo-toggle');
const expoPanel = document.getElementById('expo-panel');
const btnToggleExpoCollapse = document.getElementById('btn-toggle-expo-collapse');
const expoListEl = document.getElementById('expo-list');
const expoActiveCard = document.getElementById('expo-active-card');
const expoZoneTagEl = document.getElementById('expo-zone-tag');
const expoCounterEl = document.getElementById('expo-counter');
const expoCardTitleEl = document.getElementById('expo-card-title');
const expoCardSummaryEl = document.getElementById('expo-card-summary');
const btnExpoPrev = document.getElementById('btn-expo-prev');
const btnExpoNext = document.getElementById('btn-expo-next');
const expoTabBtns = Array.from(document.querySelectorAll('[data-expo-zone]'));
const btnAutoTour = document.getElementById('btn-auto-tour');
const tourPlayIcon = document.getElementById('tour-play-icon');
const tourPlayLabel = document.getElementById('tour-play-label');
const flightListEl = document.getElementById('flight-list');
const telemetryCard = document.getElementById('telemetry-card');
const telCallsign = document.getElementById('tel-callsign');
const telPhase = document.getElementById('tel-phase');
const telSpeed = document.getElementById('tel-speed');
const telAlt = document.getElementById('tel-alt');
const telHdg = document.getElementById('tel-hdg');
const minimapCanvas = document.getElementById('minimap-canvas');
const minimapCtx = minimapCanvas.getContext('2d');

let isCutaway = false;
let isPathVisible = true;
let isZonesOverlayVisible = true;
let isAutoTourPlaying = false;
let autoTourProgress = 0;
let activeStepIdx = 0;
let activeExpoIdx = 0;
let activeExpoZoneFilter = 'tierra';

function updateModeButtons(activeMode) {
  btnModeOrbit.classList.toggle('active', activeMode === 'orbit');
  btnModeWalk.classList.toggle('active', activeMode === 'walk');
  walkHintsEl.classList.toggle('hidden', activeMode !== 'walk');
}

function updateJourneyStepUI(stepIdx, customDesc = null) {
  activeStepIdx = stepIdx;
  const pct = (stepIdx / (JOURNEY_STEPS.length - 1)) * 100;
  journeyFillEl.style.width = `${pct}%`;

  stepNodes.forEach((node, idx) => {
    node.classList.toggle('active', idx === stepIdx);
    node.classList.toggle('completed', idx < stepIdx);
  });

  if (customDesc) {
    tourStepDescEl.textContent = customDesc;
  } else if (JOURNEY_STEPS[stepIdx]) {
    tourStepDescEl.textContent = JOURNEY_STEPS[stepIdx].desc;
  }
}

function stopAutoTour() {
  if (!isAutoTourPlaying) return;
  isAutoTourPlaying = false;
  btnAutoTour.classList.remove('playing');
  tourPlayIcon.textContent = '▶';
  tourPlayLabel.textContent = 'Recorrido Completo';
}

function goToStep(stepIdx) {
  stopAutoTour();
  telemetryCard.classList.add('hidden');
  updateFlightListHighlight(null);

  const step = JOURNEY_STEPS[stepIdx];
  if (!step) return;

  camCtrl.flyTo(step.camPos, step.target, step.mode, 1.15);
  updateModeButtons(step.mode);
  updateJourneyStepUI(stepIdx);
}

// Step buttons in bottom Journey Tracking Bar
stepNodes.forEach((node) => {
  node.addEventListener('click', () => {
    const idx = Number(node.dataset.step);
    goToStep(idx);
  });
});

// Auto-Tour Full Walkthrough Button
btnAutoTour.addEventListener('click', () => {
  if (isAutoTourPlaying) {
    stopAutoTour();
    camCtrl.setMode('walk');
    updateModeButtons('walk');
    return;
  }
  telemetryCard.classList.add('hidden');
  updateFlightListHighlight(null);
  isAutoTourPlaying = true;
  autoTourProgress = 0;
  camCtrl.setMode('tour');
  updateModeButtons('tour');
  btnAutoTour.classList.add('playing');
  tourPlayIcon.textContent = '⏸';
  tourPlayLabel.textContent = 'Pausar Recorrido';
  tourStepDescEl.textContent = '1/10 Llegada al Aeropuerto JORGE PALACIOS (LIM): viaducto de Salidas, AeroDirecto y taxis...';
});

// Mode Switchers
btnModeOrbit.addEventListener('click', () => {
  stopAutoTour();
  telemetryCard.classList.add('hidden');
  updateFlightListHighlight(null);
  camCtrl.flyTo(JOURNEY_STEPS[0].camPos, JOURNEY_STEPS[0].target, 'orbit', 1.0);
  updateModeButtons('orbit');
  updateJourneyStepUI(0);
});

btnModeWalk.addEventListener('click', () => {
  stopAutoTour();
  telemetryCard.classList.add('hidden');
  updateFlightListHighlight(null);
  if (camera.position.y > 14) {
    goToStep(1);
  } else {
    camCtrl.setMode('walk');
    updateModeButtons('walk');
  }
});

// Roof Cutaway ("Corte Techo") Toggle
function setCutawayState(enabled) {
  isCutaway = enabled;
  btnCutaway.classList.toggle('active', isCutaway);
  terminal.setCutaway(isCutaway);
  jetBridges.setCutaway(isCutaway);
  heroAircraft.setCutaway(isCutaway);
}

btnCutaway.addEventListener('click', () => {
  setCutawayState(!isCutaway);
});

// 3D Macro-Zones Overlay ("3 Zonas": Lado Tierra / Frontera / Lado Aire)
btnZonesOverlay?.addEventListener('click', () => {
  isZonesOverlayVisible = !isZonesOverlayVisible;
  btnZonesOverlay.classList.toggle('active', isZonesOverlayVisible);
  runways.setZonesOverlayVisible(isZonesOverlayVisible);
});

// Exposition Guide Drawer Toggle & Collapse
btnExpoToggle?.addEventListener('click', () => {
  const hidden = expoPanel.classList.toggle('hidden');
  btnExpoToggle.classList.toggle('active', !hidden);
});

btnToggleExpoCollapse?.addEventListener('click', () => {
  const collapsed = expoPanel.classList.toggle('collapsed');
  btnToggleExpoCollapse.textContent = collapsed ? '+' : '−';
});

function renderExpoList() {
  if (!expoListEl) return;
  expoListEl.innerHTML = '';
  EXPOSITION_ITEMS.forEach((item, idx) => {
    if (item.zone !== activeExpoZoneFilter) return;
    const btn = document.createElement('button');
    btn.className = `expo-item${idx === activeExpoIdx ? ' active' : ''}`;
    btn.innerHTML = `
      <span class="expo-item-num">${idx + 1}</span>
      <span>${item.title}</span>
    `;
    btn.addEventListener('click', () => goToExpoItem(idx));
    expoListEl.appendChild(btn);
  });
}

function syncExpoCardUI(idx) {
  const item = EXPOSITION_ITEMS[idx];
  if (!item) return;
  activeExpoIdx = idx;
  activeExpoZoneFilter = item.zone;

  expoTabBtns.forEach((t) => {
    t.classList.toggle('active', t.dataset.expoZone === activeExpoZoneFilter);
  });

  if (expoActiveCard) {
    expoActiveCard.className = `expo-card zone-${item.zone}`;
  }
  if (expoZoneTagEl) expoZoneTagEl.textContent = item.zoneLabel;
  if (expoCounterEl) expoCounterEl.textContent = `${idx + 1} / ${EXPOSITION_ITEMS.length}`;
  if (expoCardTitleEl) expoCardTitleEl.textContent = item.title;
  if (expoCardSummaryEl) expoCardSummaryEl.textContent = item.summary;

  renderExpoList();
}

function goToExpoItem(idx) {
  const wrapped = (idx + EXPOSITION_ITEMS.length) % EXPOSITION_ITEMS.length;
  const item = EXPOSITION_ITEMS[wrapped];
  if (!item) return;

  stopAutoTour();
  telemetryCard.classList.add('hidden');
  updateFlightListHighlight(null);

  setCutawayState(Boolean(item.cutaway));
  camCtrl.flyTo(item.camPos, item.target, item.mode, 1.05);
  updateModeButtons(item.mode);
  tourStepDescEl.textContent = `${item.zoneLabel} — ${item.title}: ${item.summary}`;
  syncExpoCardUI(wrapped);
}

expoTabBtns.forEach((tab) => {
  tab.addEventListener('click', () => {
    activeExpoZoneFilter = tab.dataset.expoZone;
    expoTabBtns.forEach((t) => t.classList.toggle('active', t === tab));
    renderExpoList();
    // Jump smoothly to the first item of that macro-zone for effortless presenting!
    const firstIdx = EXPOSITION_ITEMS.findIndex((it) => it.zone === activeExpoZoneFilter);
    if (firstIdx >= 0) goToExpoItem(firstIdx);
  });
});

btnExpoPrev?.addEventListener('click', () => goToExpoItem(activeExpoIdx - 1));
btnExpoNext?.addEventListener('click', () => goToExpoItem(activeExpoIdx + 1));

syncExpoCardUI(0);

// 3D Route Path Toggle
btnPathGuide.addEventListener('click', () => {
  isPathVisible = !isPathVisible;
  btnPathGuide.classList.toggle('active', isPathVisible);
  tracking.setPathVisible(isPathVisible);
});

// Time of Day Buttons
document.querySelectorAll('[data-time]').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('[data-time]').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    applyTimeOfDay(btn.dataset.time);
  });
});

// Radar Panel Collapse Toggle
const radarPanel = document.getElementById('radar-panel');
const btnToggleRadar = document.getElementById('btn-toggle-radar');
btnToggleRadar.addEventListener('click', () => {
  const collapsed = radarPanel.classList.toggle('collapsed');
  btnToggleRadar.textContent = collapsed ? '+' : '−';
});

// Interactive Jet Bridge A2 Dock/Undock Button
const btnToggleMangaA2 = document.getElementById('btn-toggle-manga-a2');
btnToggleMangaA2.addEventListener('click', () => {
  stopAutoTour();
  const isNowDocked = jetBridges.toggleMangaA2();
  btnToggleMangaA2.textContent = isNowDocked
    ? '🔗 Desacoplar Manga A2 (En Puerta)'
    : '🔗 Acoplar Manga A2 a la Nave';
  telemetryCard.classList.add('hidden');
  updateFlightListHighlight(null);
  // Open airside apron 3/4 view (clear of terminal roof!) showing the telescoping arm & docking seal
  camCtrl.flyTo(new THREE.Vector3(-22, 10.5, -14), new THREE.Vector3(-39, 4.8, -1.5), 'orbit', 0.75);
  updateModeButtons('orbit');
});

// Quick Views Helper (Rampa GSE, Hangares & Carga, Recojo Equipaje, Asiento 4A, Cockpit)
function goToQuickView(viewKey) {
  const v = QUICK_VIEWS[viewKey];
  if (!v) return;
  stopAutoTour();
  telemetryCard.classList.add('hidden');
  updateFlightListHighlight(null);
  camCtrl.flyTo(v.camPos, v.target, v.mode, 1.05);
  updateModeButtons(v.mode);
  updateJourneyStepUI(v.step, v.desc);
}

document.getElementById('btn-view-security')?.addEventListener('click', () => goToQuickView('securityCheck'));
document.getElementById('btn-view-ramp')?.addEventListener('click', () => goToQuickView('rampGSE'));
document.getElementById('btn-view-hangars')?.addEventListener('click', () => goToQuickView('hangars'));
document.getElementById('btn-view-baggage')?.addEventListener('click', () => goToQuickView('baggageClaim'));
document.getElementById('btn-seat-view')?.addEventListener('click', () => goToQuickView('seat4A'));
document.getElementById('btn-cockpit-view')?.addEventListener('click', () => goToQuickView('cockpit'));

// Stop Flight Tracking Button
document.getElementById('btn-stop-flight-track').addEventListener('click', () => {
  camCtrl.stopFlightTracking();
  telemetryCard.classList.add('hidden');
  updateFlightListHighlight(null);
  updateModeButtons('orbit');
});

// Build Live Flight List UI
const flightButtons = new Map();
function buildFlightListUI() {
  flightListEl.innerHTML = '';
  airTraffic.flights.forEach((f) => {
    const btn = document.createElement('button');
    btn.className = 'flight-item';
    btn.innerHTML = `
      <div class="flight-main">
        <span class="flight-code mono">${f.callsign}</span>
        <span class="flight-route">${f.route}</span>
      </div>
      <span class="flight-status ${f.statusClass}" data-phase-el="${f.id}">${f.phase}</span>
    `;
    btn.addEventListener('click', () => {
      stopAutoTour();
      if (f.isHero) {
        goToStep(7);
        return;
      }
      camCtrl.trackFlight(f);
      telemetryCard.classList.remove('hidden');
      updateFlightListHighlight(f.id);
      updateModeButtons('flight');
      updateJourneyStepUI(8, `Haciendo tracking en vivo del vuelo ${f.callsign} (${f.route}).`);
    });
    flightListEl.appendChild(btn);
    flightButtons.set(f.id, btn);
  });
}

function updateFlightListHighlight(activeId) {
  flightButtons.forEach((btn, id) => {
    btn.classList.toggle('tracking', id === activeId);
  });
}

buildFlightListUI();

// =========================================================================
// 5B. SMART DOUBLE-CLICK FOCUS (WITH WALL & ROOF COLLISION AVOIDANCE!)
// =========================================================================
const raycaster = new THREE.Raycaster();
const ndcPointer = new THREE.Vector2();

// Subtle glowing pulse ring showing where the user double-clicked
const focusRingMat = new THREE.MeshBasicMaterial({
  color: 0x38bdf8,
  side: THREE.DoubleSide,
  transparent: true,
  opacity: 0,
  depthTest: false,
});
const focusRing = new THREE.Mesh(new THREE.RingGeometry(0.65, 0.95, 28), focusRingMat);
focusRing.rotation.x = -Math.PI / 2;
focusRing.visible = false;
scene.add(focusRing);
let focusRingTimer = 0;

// Solid building exclusion AABBs so an exterior double-click camera NEVER lands inside or behind a wall/roof!
const BUILDING_OBSTACLES = [
  { xMin: -58, xMax: 58, yMin: 0, yMax: 18.5, zMin: 7.5, zMax: 124.5 },     // Terminal JORGE PALACIOS + Roof
  { xMin: 86, xMax: 126, yMin: 0, yMax: 25, zMin: 132, zMax: 164 },         // Hotel Aeropuerto
  { xMin: -118, xMax: -74, yMin: 0, yMax: 18, zMin: -34, zMax: 6 },         // Hangar MRO
  { xMin: -160, xMax: -108, yMin: 0, yMax: 15, zMin: 74, zMax: 112 },       // Terminal de Carga
  { xMin: 108, xMax: 142, yMin: 0, yMax: 13, zMin: -46, zMax: -24 },        // Estación de Bomberos
  { xMin: 79, xMax: 105, yMin: 0, yMax: 54, zMin: 7, zMax: 29 },            // Nueva Torre ATC
  { xMin: -172, xMax: -132, yMin: 0, yMax: 12, zMin: -63, zMax: -43 },      // Tanques Combustible JET A-1
];

function isInsideBuildingObstacle(pt, ignoreTerminal = false) {
  for (let i = 0; i < BUILDING_OBSTACLES.length; i++) {
    if (ignoreTerminal && i === 0) continue;
    const b = BUILDING_OBSTACLES[i];
    if (pt.x >= b.xMin && pt.x <= b.xMax && pt.y >= b.yMin && pt.y <= b.yMax && pt.z >= b.zMin && pt.z <= b.zMax) {
      return true;
    }
  }
  return false;
}

function isObjectVisibleInHierarchy(obj) {
  let cur = obj;
  while (cur) {
    if (!cur.visible) return false;
    if (cur.name === 'ExpositionZonesOverlay' || cur.name === 'Tracking3DPath') return false;
    cur = cur.parent;
  }
  return true;
}

function getRaycastTargets() {
  return [
    runways.group,
    structures.group,
    terminal.group,
    jetBridges.group,
    heroAircraft.group,
    airTraffic.group,
  ];
}

function hasClearLineOfSight(targetPt, camPt) {
  const dir = new THREE.Vector3().subVectors(camPt, targetPt);
  const dist = dir.length();
  if (dist < 0.5) return true;
  dir.normalize();
  const origin = targetPt.clone().addScaledVector(dir, 1.2);
  raycaster.set(origin, dir);
  raycaster.far = Math.max(0.5, dist - 2.0);
  const hits = raycaster.intersectObjects(getRaycastTargets(), true);
  for (const h of hits) {
    if (!isObjectVisibleInHierarchy(h.object)) continue;
    // Ignore very transparent glass materials when testing wall occlusion
    const mat = h.object.material;
    if (mat && mat.transparent && mat.opacity < 0.45) continue;
    return false;
  }
  return true;
}

function computeSafeFocusView(hitPt) {
  const inTerminalFootprint = hitPt.x >= -54 && hitPt.x <= 54 && hitPt.z >= 11.5 && hitPt.z <= 120.5;
  const inHeroCabin =
    hitPt.x >= -6.6 && hitPt.x <= -1.8 && hitPt.z >= -25.0 && hitPt.z <= 2.5 && hitPt.y >= 3.2 && hitPt.y <= 6.8;

  // 1. Inside Hero Aircraft Cabin (when already exploring inside or clicking seats/cockpit)
  if (inHeroCabin && camera.position.y < 8.5 && camera.position.x >= -7 && camera.position.x <= 1) {
    const target = new THREE.Vector3(-4.2, Math.max(4.5, hitPt.y), THREE.MathUtils.clamp(hitPt.z, -22, 1.5));
    const camZ = hitPt.z < -2 ? Math.min(-2.5, hitPt.z + 3.2) : Math.max(-2.5, hitPt.z - 2.4);
    return {
      camPos: new THREE.Vector3(-4.2, 5.02, camZ),
      target,
      mode: 'walk',
      autoCutaway: false,
    };
  }

  // 2. Clicking on or inside the 108m Terminal JORGE PALACIOS
  if (inTerminalFootprint) {
    const clickedRoofOrFromHigh = hitPt.y > 9.3 || camera.position.y > 14.5;
    if (clickedRoofOrFromHigh || isCutaway) {
      // Lift cutaway automatically so roof NEVER blocks the interior view!
      const target = new THREE.Vector3(
        THREE.MathUtils.clamp(hitPt.x, -48, 48),
        4.4,
        THREE.MathUtils.clamp(hitPt.z, 16, 116)
      );
      const camPos = new THREE.Vector3(
        THREE.MathUtils.clamp(target.x + 10, -52, 52),
        18.5,
        Math.min(132, target.z + 18)
      );
      return { camPos, target, mode: 'orbit', autoCutaway: true };
    }

    // Already walking inside the terminal: keep camera safely inside the same zone compartment (never inside/behind a wall!)
    const target = new THREE.Vector3(
      THREE.MathUtils.clamp(hitPt.x, -50, 50),
      THREE.MathUtils.clamp(hitPt.y, 4.2, 6.2),
      THREE.MathUtils.clamp(hitPt.z, 14, 118)
    );
    const dir = new THREE.Vector3(camera.position.x - target.x, 0, camera.position.z - target.z);
    if (dir.lengthSq() < 0.01) dir.set(0, 0, 1);
    dir.normalize();

    let camX = THREE.MathUtils.clamp(target.x + dir.x * 7.5, -50.5, 50.5);
    let camZ = THREE.MathUtils.clamp(target.z + dir.z * 7.5, 14.5, 117.5);
    // Keep camera on the same side of the internal glass dividers (z = 89.5 and z = 65.5)
    if (target.z > 90 && camZ < 91.5) camZ = 93.0;
    if (target.z <= 89 && target.z >= 66 && (camZ > 88 || camZ < 67.5)) {
      camZ = THREE.MathUtils.clamp(target.z + 6.5, 67.5, 87.8);
    }
    if (target.z < 65 && camZ > 63.8) camZ = 62.5;

    return {
      camPos: new THREE.Vector3(camX, 5.02, camZ),
      target,
      mode: 'walk',
      autoCutaway: false,
    };
  }

  // 3. Exterior Airport Areas (Aircraft, Mangas, Handling, Fuel Station, Fire Station, Hotel, Cargo, Runways, Viaduct)
  const target = new THREE.Vector3(hitPt.x, Math.max(1.8, Math.min(hitPt.y + 1.0, 26)), hitPt.z);
  const baseDir = new THREE.Vector3(camera.position.x - target.x, 0, camera.position.z - target.z);
  if (baseDir.lengthSq() < 0.05) baseDir.set(0.65, 0, -0.75);
  baseDir.normalize();

  // Pick a comfortable framing distance depending on height of clicked object
  const dist = hitPt.y > 6 ? 26 : 18;
  const elev = Math.max(target.y + 7.5, 10.5);

  // Test 8 azimuth offsets around the target and pick the FIRST angle free of walls & line-of-sight obstructions!
  const candidateAngles = [0, 0.78, -0.78, 1.57, -1.57, 2.35, -2.35, Math.PI];
  let bestCam = null;

  for (const ang of candidateAngles) {
    const cos = Math.cos(ang);
    const sin = Math.sin(ang);
    const rx = baseDir.x * cos - baseDir.z * sin;
    const rz = baseDir.x * sin + baseDir.z * cos;
    const cand = new THREE.Vector3(
      THREE.MathUtils.clamp(target.x + rx * dist, -182, 182),
      elev,
      THREE.MathUtils.clamp(target.z + rz * dist, -134, 192)
    );
    if (isInsideBuildingObstacle(cand, false)) continue;
    if (hasClearLineOfSight(target, cand)) {
      bestCam = cand;
      break;
    }
    if (!bestCam) bestCam = cand;
  }

  // Fallback elevated open view if tightly surrounded
  if (!bestCam) {
    bestCam = new THREE.Vector3(target.x + 14, Math.max(elev + 10, 24), target.z - 16);
  }

  return { camPos: bestCam, target, mode: 'orbit', autoCutaway: false };
}

renderer.domElement.addEventListener('dblclick', (e) => {
  const rect = renderer.domElement.getBoundingClientRect();
  ndcPointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
  ndcPointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

  raycaster.setFromCamera(ndcPointer, camera);
  raycaster.far = 650;
  const hits = raycaster.intersectObjects(getRaycastTargets(), true);
  const validHit = hits.find((h) => isObjectVisibleInHierarchy(h.object));
  if (!validHit) return;

  stopAutoTour();
  telemetryCard.classList.add('hidden');
  updateFlightListHighlight(null);

  const view = computeSafeFocusView(validHit.point);
  if (view.autoCutaway && !isCutaway) {
    setCutawayState(true);
  }

  // Show glowing cyan focus pulse ring right where the user double-clicked
  focusRing.position.set(validHit.point.x, validHit.point.y + 0.18, validHit.point.z);
  focusRing.scale.setScalar(1);
  focusRing.visible = true;
  focusRingTimer = 1.2;

  camCtrl.flyTo(view.camPos, view.target, view.mode, 0.85);
  updateModeButtons(view.mode);

  const zone = tracking.detectZone(view.target);
  tourStepDescEl.textContent = `Enfoque rápido (doble clic): ${zone.name} — vista despejada sin muros.`;
});

// Click on Mini-Radar to Jump / Focus Camera to that Airport Coordinate (wall-safe!)
minimapCanvas.addEventListener('click', (e) => {
  const rect = minimapCanvas.getBoundingClientRect();
  const nx = (e.clientX - rect.left) / rect.width;
  const nz = (e.clientY - rect.top) / rect.height;
  const wx = nx * 380 - 190;
  const wz = nz * 310 - 135;

  stopAutoTour();
  telemetryCard.classList.add('hidden');
  updateFlightListHighlight(null);

  const view = computeSafeFocusView(new THREE.Vector3(wx, 4.2, wz));
  if (view.autoCutaway && !isCutaway) {
    setCutawayState(true);
  }
  camCtrl.flyTo(view.camPos, view.target, view.mode, 0.9);
  updateModeButtons(view.mode);
});

// Keyboard shortcuts (R = reset to maqueta, Escape = pause tour / stop flight tracking, PageUp/PageDown or [/] = Exposición)
window.addEventListener('keydown', (e) => {
  if (e.code === 'KeyR') {
    goToStep(0);
  } else if (e.code === 'PageDown' || e.code === 'BracketRight') {
    goToExpoItem(activeExpoIdx + 1);
  } else if (e.code === 'PageUp' || e.code === 'BracketLeft') {
    goToExpoItem(activeExpoIdx - 1);
  } else if (e.code === 'Escape') {
    if (isAutoTourPlaying) {
      stopAutoTour();
      camCtrl.setMode('walk');
      updateModeButtons('walk');
    } else if (camCtrl.getTrackedFlight()) {
      camCtrl.stopFlightTracking();
      telemetryCard.classList.add('hidden');
      updateFlightListHighlight(null);
      updateModeButtons('orbit');
    }
  }
});

// Keep side panels & walk hints positioned cleanly below .hud-top even if top bar wraps!
const hudTopEl = document.querySelector('.hud-top');
function syncHudTopOffset() {
  if (!hudTopEl) return;
  const bottom = Math.ceil(hudTopEl.getBoundingClientRect().bottom + 10);
  document.documentElement.style.setProperty('--hud-top-offset', `${bottom}px`);
}
syncHudTopOffset();
if (hudTopEl && typeof ResizeObserver !== 'undefined') {
  new ResizeObserver(syncHudTopOffset).observe(hudTopEl);
}

// Window Resize Handler
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
  syncHudTopOffset();
});

// =========================================================================
// 6. MAIN ANIMATION LOOP
// =========================================================================
const clock = new THREE.Clock();
const camWorldDir = new THREE.Vector3();
let uiSyncTimer = 0;

let rafId = null;

function animate() {
  const dt = Math.min(clock.getDelta(), 0.05);
  const elapsed = clock.elapsedTime;

  // Drift clouds gently across sky
  clouds.forEach((c, idx) => {
    c.position.x += dt * (1.2 + (idx % 3) * 0.45);
    if (c.position.x > 260) c.position.x = -260;
  });

  // Update airport systems
  runways.update(elapsed);
  structures.update(elapsed);
  terminal.update(dt, elapsed);
  jetBridges.update(dt);
  heroAircraft.update(elapsed, dt);
  airTraffic.update(elapsed);
  tracking.update(elapsed);

  // Animate double-click focus ring pulse
  if (focusRingTimer > 0) {
    focusRingTimer = Math.max(0, focusRingTimer - dt);
    const u = 1 - focusRingTimer / 1.2;
    focusRing.scale.setScalar(1 + u * 2.4);
    focusRingMat.opacity = (1 - u) * 0.85;
    if (focusRingTimer === 0) focusRing.visible = false;
  }

  // Update Auto-Tour or Camera Controller
  if (isAutoTourPlaying) {
    autoTourProgress += dt * 0.0165; // ~60 seconds for full Lima JORGE PALACIOS tourist journey!
    if (autoTourProgress >= 1) {
      autoTourProgress = 1;
      stopAutoTour();
      camCtrl.setMode('walk');
      updateModeButtons('walk');
      tourStepDescEl.textContent = '¡Recorrido completado en el Aeropuerto JORGE PALACIOS! Camina libremente con WASD o explora cualquier zona.';
    } else {
      const sample = tracking.sampleTour(autoTourProgress);
      camera.position.lerp(sample.pos, Math.min(1, dt * 5.2));
      camera.lookAt(sample.look);
      if (sample.narration && tourStepDescEl.textContent !== sample.narration) {
        tourStepDescEl.textContent = sample.narration;
      }
    }
  } else {
    camCtrl.update(dt);
  }

  // Render 3D scene
  renderer.render(scene, camera);

  // Render 2D Live Radar Mini-Map every frame
  camera.getWorldDirection(camWorldDir);
  tracking.renderMiniMap(
    minimapCtx,
    minimapCanvas.width,
    minimapCanvas.height,
    camera.position,
    camWorldDir,
    airTraffic.flights,
    elapsed
  );

  // Sync HUD zone badges & telemetry ~8 times/second
  uiSyncTimer += dt;
  if (uiSyncTimer > 0.12) {
    uiSyncTimer = 0;

    // Live Zone Detection
    const zone = tracking.detectZone(camera.position);
    zoneNameEl.textContent = zone.name;
    passengerStatusEl.textContent = zone.status;

    if (isAutoTourPlaying || camCtrl.getMode() === 'walk') {
      if (zone.step !== activeStepIdx) {
        updateJourneyStepUI(zone.step, isAutoTourPlaying ? tourStepDescEl.textContent : null);
      }
    }

    // Update Flight Phase labels in left panel
    airTraffic.flights.forEach((f) => {
      const el = document.querySelector(`[data-phase-el="${f.id}"]`);
      if (el && el.textContent !== f.phase) {
        el.textContent = f.phase;
      }
    });

    // Update Active Flight Telemetry HUD
    const tf = camCtrl.getTrackedFlight();
    if (tf) {
      telCallsign.textContent = tf.callsign;
      telPhase.textContent = tf.phase;
      telSpeed.textContent = `${tf.speedKt} kt`;
      telAlt.textContent = `${tf.altitudeFt} ft`;
      telHdg.textContent = `${String(tf.headingDeg).padStart(3, '0')}°`;
    }
  }

  rafId = requestAnimationFrame(animate);
}

    // Start loop & fade out loading screen smoothly
    animate();
    bootCompleted = true;
    setTimeout(() => {
      loadingScreen.classList.add('fade-out');
    }, 350);
  } catch (err) {
    showBootError(err);
  }
}

initApp();
