import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

export function createCameraController(camera, domElement) {
  const orbit = new OrbitControls(camera, domElement);
  orbit.enableDamping = true;
  orbit.dampingFactor = 0.065;
  orbit.maxPolarAngle = Math.PI * 0.49;
  orbit.minDistance = 8;
  orbit.maxDistance = 380;
  orbit.target.set(0, 6, 18);

  let mode = 'orbit'; // 'orbit' | 'walk' | 'tour' | 'flight'
  let walkYaw = Math.PI; // Facing -Z initially
  let walkPitch = 0;

  // Transition state
  let transition = null;

  // Flight tracking state
  let trackedFlight = null;

  // Keyboard & drag-look input state for Walk mode
  const keys = new Set();
  let isDragging = false;
  let lastMouseX = 0;
  let lastMouseY = 0;

  window.addEventListener('keydown', (e) => {
    keys.add(e.code);
  });
  window.addEventListener('keyup', (e) => {
    keys.delete(e.code);
  });

  domElement.addEventListener('pointerdown', (e) => {
    if (mode === 'walk') {
      isDragging = true;
      lastMouseX = e.clientX;
      lastMouseY = e.clientY;
    }
  });

  window.addEventListener('pointermove', (e) => {
    if (!isDragging || mode !== 'walk') return;
    const dx = e.clientX - lastMouseX;
    const dy = e.clientY - lastMouseY;
    lastMouseX = e.clientX;
    lastMouseY = e.clientY;

    walkYaw -= dx * 0.0042;
    walkPitch = THREE.MathUtils.clamp(walkPitch - dy * 0.0038, -Math.PI * 0.42, Math.PI * 0.42);
  });

  window.addEventListener('pointerup', () => {
    isDragging = false;
  });

  // Compute exact realistic eye elevation for any (x, z) while walking
  function getWalkEyeHeight(x, z) {
    // Inside Hero Aircraft AT-101 cabin/cockpit
    if (x >= -6.3 && x <= -2.0 && z >= -24.5 && z <= 1.8) {
      return 3.4 + 1.62;
    }
    // Inside Manga A1 Docking Cab
    if (x >= -2.2 && x <= 1.4 && z >= -4.7 && z <= -2.3) {
      return 3.4 + 1.62;
    }
    // Inside Manga A1 sloped telescoping corridor (z = 12 -> -2.4)
    if (x >= -1.35 && x <= 1.35 && z >= -2.4 && z <= 12.2) {
      const u = THREE.MathUtils.clamp((12.0 - z) / 14.4, 0, 1);
      return 3.2 + u * 0.2 + 1.62;
    }
    // Inside 108m JORGE PALACIOS Terminal or Elevated Departures Viaduct (z = 12..154.5)
    if (x >= -66 && x <= 66 && z >= 12.0 && z <= 154.5) {
      return 3.2 + 1.68;
    }
    // Ground level (apron/tarmac/runway observation)
    return 1.85;
  }

  function syncWalkAnglesFromLookAt(fromPos, lookTarget) {
    const dir = new THREE.Vector3().subVectors(lookTarget, fromPos).normalize();
    walkYaw = Math.atan2(-dir.x, -dir.z);
    walkPitch = Math.asin(THREE.MathUtils.clamp(dir.y, -0.95, 0.95));
  }

  function applyWalkOrientation() {
    camera.rotation.order = 'YXZ';
    camera.rotation.y = walkYaw;
    camera.rotation.x = walkPitch;
    camera.rotation.z = 0;
  }

  function setMode(newMode) {
    mode = newMode;
    if (mode === 'orbit') {
      trackedFlight = null;
      orbit.enabled = true;
    } else if (mode === 'walk') {
      trackedFlight = null;
      orbit.enabled = false;
      const forward = new THREE.Vector3();
      camera.getWorldDirection(forward);
      syncWalkAnglesFromLookAt(camera.position, camera.position.clone().add(forward));
      // If coming from high orbit view, gently drop to JORGE PALACIOS Tourist Arrival Plaza
      if (camera.position.y > 14) {
        camera.position.set(0, 4.95, 147.5);
        syncWalkAnglesFromLookAt(camera.position, new THREE.Vector3(0, 5.2, 120));
      }
      applyWalkOrientation();
    } else if (mode === 'tour') {
      trackedFlight = null;
      orbit.enabled = false;
    } else if (mode === 'flight') {
      orbit.enabled = false;
    }
  }

  function flyTo(camPos, lookTarget, targetMode = 'orbit', duration = 1.15) {
    trackedFlight = null;
    orbit.enabled = false;
    const startLook = new THREE.Vector3();
    if (mode === 'orbit') {
      startLook.copy(orbit.target);
    } else {
      const d = new THREE.Vector3();
      camera.getWorldDirection(d);
      startLook.copy(camera.position).add(d.multiplyScalar(12));
    }

    transition = {
      elapsed: 0,
      duration,
      startPos: camera.position.clone(),
      endPos: camPos.clone(),
      startLook,
      endLook: lookTarget.clone(),
      targetMode,
    };
  }

  function trackFlight(flight) {
    transition = null;
    trackedFlight = flight;
    mode = 'flight';
    orbit.enabled = false;
  }

  function stopFlightTracking() {
    trackedFlight = null;
    setMode('orbit');
  }

  function update(dt) {
    // 1. Smooth Camera Fly-To Transition
    if (transition) {
      transition.elapsed += dt;
      const u = Math.min(1, transition.elapsed / transition.duration);
      // Cubic ease-in-out
      const ease = u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;

      camera.position.lerpVectors(transition.startPos, transition.endPos, ease);
      const curLook = new THREE.Vector3().lerpVectors(transition.startLook, transition.endLook, ease);
      camera.lookAt(curLook);

      if (u >= 1) {
        const destMode = transition.targetMode;
        const endLook = transition.endLook.clone();
        const endPos = transition.endPos.clone();
        transition = null;
        mode = destMode;
        if (destMode === 'orbit') {
          orbit.target.copy(endLook);
          orbit.enabled = true;
          orbit.update();
        } else if (destMode === 'walk') {
          orbit.enabled = false;
          syncWalkAnglesFromLookAt(endPos, endLook);
          applyWalkOrientation();
        }
      }
      return;
    }

    // 2. Live Flight Chase Camera
    if (mode === 'flight' && trackedFlight) {
      const targetPos = trackedFlight.position.clone();
      let desiredCam;
      if (trackedFlight.isHero) {
        // Orbiting showcase view around Hero Aircraft AT-101 & Manga A1
        desiredCam = new THREE.Vector3(16, 13, -18);
      } else {
        // Dynamic side-rear tracking offset following flying/taxiing aircraft
        desiredCam = new THREE.Vector3(targetPos.x - 24, Math.max(9, targetPos.y + 11), targetPos.z + 28);
      }
      camera.position.lerp(desiredCam, Math.min(1, dt * 3.5));
      camera.lookAt(targetPos);
      return;
    }

    // 3. Orbit Mode
    if (mode === 'orbit') {
      orbit.update();
      return;
    }

    // 4. First-Person Walk Mode (WASD + Arrows + Mouse Drag Look)
    if (mode === 'walk') {
      const isFast = keys.has('ShiftLeft') || keys.has('ShiftRight');
      const speed = isFast ? 12.5 : 6.2;

      const forward = new THREE.Vector3(-Math.sin(walkYaw), 0, -Math.cos(walkYaw));
      const right = new THREE.Vector3(Math.cos(walkYaw), 0, -Math.sin(walkYaw));
      const move = new THREE.Vector3();

      if (keys.has('KeyW') || keys.has('ArrowUp')) move.add(forward);
      if (keys.has('KeyS') || keys.has('ArrowDown')) move.sub(forward);
      if (keys.has('KeyD') || keys.has('ArrowRight')) move.add(right);
      if (keys.has('KeyA') || keys.has('ArrowLeft')) move.sub(right);

      if (move.lengthSq() > 0) {
        move.normalize().multiplyScalar(speed * dt);
        camera.position.x = THREE.MathUtils.clamp(camera.position.x + move.x, -172, 172);
        camera.position.z = THREE.MathUtils.clamp(camera.position.z + move.z, -120, 188);
      }

      const desiredY = getWalkEyeHeight(camera.position.x, camera.position.z);
      camera.position.y += (desiredY - camera.position.y) * Math.min(1, dt * 8);
      applyWalkOrientation();
    }
  }

  return {
    orbit,
    getMode: () => mode,
    getTrackedFlight: () => trackedFlight,
    setMode,
    flyTo,
    trackFlight,
    stopFlightTracking,
    update,
  };
}
