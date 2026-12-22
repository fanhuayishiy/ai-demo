import * as THREE from 'three';
import { createMaterialLibrary } from './materials.js';
import { buildArchitecture } from './architecture.js';
import { buildGroundFloor } from './groundFloor.js';
import { buildMezzanine } from './mezzanine.js';
import { buildExterior } from './exterior.js';
import { computeSolarState, WeatherController, WEATHER_PRESETS } from './weather.js';
import { FirstPersonController } from './controls.js';
import { SoundscapeEngine } from './audio.js';

// =========================================================================
// 1. RENDERER, SCENE & CAMERA
// =========================================================================
const canvas = document.getElementById('scene-canvas');
const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: true,
  powerPreference: 'high-performance'
});
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.04;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
// Huge GPU boost: update shadow map ONLY when sun actually moves (>0.08 deg) instead of every frame!
renderer.shadowMap.autoUpdate = false;
renderer.shadowMap.needsUpdate = true;
renderer.setSize(window.innerWidth, window.innerHeight);

const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0xd8a888, 0.00018);

const camera = new THREE.PerspectiveCamera(58, window.innerWidth / window.innerHeight, 0.08, 12000);

// =========================================================================
// 2. MATERIALS, COLLIDERS & WORLD CONSTRUCTION
// =========================================================================
const mats = createMaterialLibrary();
const colliders = { ground: [], mezz: [] };
const practicalLights = [];

const arch = buildArchitecture(scene, mats, colliders);
const ground = buildGroundFloor(scene, mats, colliders, practicalLights);
const mezz = buildMezzanine(scene, mats, colliders, practicalLights);
const exterior = buildExterior(scene);

// =========================================================================
// 3. UNIFIED PHYSICAL LIGHTING (SHARED SOLAR DIRECTION!)
// =========================================================================
// Primary Solar Directional Light (casts crisp long window-mullion & furniture shadows!)
const sunLight = new THREE.DirectionalLight(0xffb466, 4.2);
sunLight.castShadow = true;
sunLight.shadow.mapSize.set(1024, 1024);
sunLight.shadow.camera.left = -10.5;
sunLight.shadow.camera.right = 10.5;
sunLight.shadow.camera.top = 8.5;
sunLight.shadow.camera.bottom = -8.5;
sunLight.shadow.camera.near = 10.0;
sunLight.shadow.camera.far = 52.0;
sunLight.shadow.bias = -0.00045;
sunLight.shadow.normalBias = 0.026;
sunLight.target.position.set(0.5, 1.5, 0.0);
scene.add(sunLight, sunLight.target);

// Sky / Warm Oak Bounce Hemisphere Light (retains spatial depth under mezzanine soffit!)
const hemiLight = new THREE.HemisphereLight(0x9ec0e6, 0x7c5e42, 0.72);
scene.add(hemiLight);

// Soft Directional Sky Radiosity Fill entering through the West Curtain Wall
const windowBounceLight = new THREE.DirectionalLight(0xffcb99, 0.95);
windowBounceLight.position.set(-16, 4.2, 0.0);
windowBounceLight.target.position.set(3.5, 1.8, 0.0);
scene.add(windowBounceLight, windowBounceLight.target);

// Subtle Mezzanine Studio & Double-Height Indirect Bounce Fill
const ambientLift = new THREE.AmbientLight(0xfff1e0, 0.14);
scene.add(ambientLift);

// Thunderstorm Interior Flash Light (flashes cool blue through West window on lightning strikes!)
const lightningLight = new THREE.DirectionalLight(0xcbe4ff, 0.0);
lightningLight.position.set(-18, 5.5, 0.0);
lightningLight.target.position.set(2.0, 1.5, 0.0);
scene.add(lightningLight, lightningLight.target);

// =========================================================================
// 4. REAL-TIME PMREM ENVIRONMENT & NIGHT WINDOW INTERIOR REFLECTION CUBEMAP
// =========================================================================
const pmremGenerator = new THREE.PMREMGenerator(renderer);
pmremGenerator.compileCubemapShader();

const cubeRT = new THREE.WebGLCubeRenderTarget(64, {
  type: THREE.UnsignedByteType,
  generateMipmaps: true,
  minFilter: THREE.LinearMipmapLinearFilter
});
const envCubeCam = new THREE.CubeCamera(0.25, 9500, cubeRT);
// Center of double-height hall: captures BOTH the bright West sunset curtain wall (for piano gloss!)
// AND the warm lit living room / kitchen / mezzanine (for night glass interior reflection!)
envCubeCam.position.set(-1.6, 2.8, 0.0);
scene.add(envCubeCam);

let currentEnvRT = null;
let lastEnvHash = '';
let envCooldown = 0;
let lastShadowSunDir = new THREE.Vector3(0, 1, 0);

function updateEnvironmentReflections(force = false) {
  // Temporarily hide West glass pane & tiny exterior crowds/particles during 6-face capture (4x faster!)
  const westWall = arch.group.getObjectByName('WestCurtainWall');
  let glassPane = null;
  if (westWall) {
    glassPane = westWall.children.find((c) => c.material === arch.westGlass.material);
    if (glassPane) glassPane.visible = false;
  }
  const hiddenStates = exterior.envHideGroups.map((g) => {
    const prev = g.visible;
    g.visible = false;
    return [g, prev];
  });

  envCubeCam.update(renderer, scene);

  if (glassPane) glassPane.visible = true;
  for (const [g, prev] of hiddenStates) g.visible = prev;

  // Bind raw interior/exterior cubemap to West window glass shader for authentic night reflections
  arch.westGlass.uniforms.uEnvMap.value = cubeRT.texture;
  arch.westGlass.uniforms.uHasEnv.value = 1.0;

  // Bake physically filtered PMREM environment for Steinway gloss black, brass, ceramic tub, water & oak!
  const nextRT = pmremGenerator.fromCubemap(cubeRT.texture);
  scene.environment = nextRT.texture;
  if (currentEnvRT) currentEnvRT.dispose();
  currentEnvRT = nextRT;
}

// =========================================================================
// 5. CONTROLLERS, WEATHER, TIME & WEB AUDIO
// =========================================================================
const controller = new FirstPersonController(camera, canvas, colliders);
const weatherCtrl = new WeatherController('clear');
const audio = new SoundscapeEngine();

weatherCtrl.onThunder = (event) => {
  audio.playThunder(event);
};

const state = {
  timeOfDay: 17.67,    // Default: 17:40 (~20 mins before 18:00 golden sunset!)
  timeRunning: true,
  timeSpeed: 0.011,    // Gentle meditative auto-flow (~1 sim-min every 5.4s)
  quality: 'medium',
  qualityScale: 0.82,
  entered: false,
  elapsed: 0
};

function applyQuality(level, manual = false) {
  state.quality = level;
  if (manual) state.autoScaled = true;
  const dpr = window.devicePixelRatio || 1;
  if (level === 'low') {
    renderer.setPixelRatio(Math.min(dpr, 0.75));
    sunLight.castShadow = false;
    state.qualityScale = 0.45;
  } else if (level === 'high') {
    renderer.setPixelRatio(Math.min(dpr, 1.5));
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.set(2048, 2048);
    state.qualityScale = 1.0;
  } else {
    // Medium (default): crisp 1:1 native pixel ratio + 1024 tight-frustum shadow map -> locked 60 FPS!
    renderer.setPixelRatio(Math.min(dpr, 1.0));
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.set(1024, 1024);
    state.qualityScale = 0.80;
  }
  if (sunLight.shadow.map) {
    sunLight.shadow.map.dispose();
    sunLight.shadow.map = null;
  }
  renderer.shadowMap.needsUpdate = true;
  renderer.setSize(window.innerWidth, window.innerHeight, false);
}
applyQuality('medium', false);

// =========================================================================
// 6. CLEAN CHINESE UI & EVENT BINDINGS
// =========================================================================
const ui = {
  splash: document.getElementById('splash'),
  btnEnter: document.getElementById('btn-enter'),
  panel: document.getElementById('panel'),
  btnResume: document.getElementById('btn-resume'),
  hudPill: document.getElementById('hud-pill'),
  hudTime: document.getElementById('hud-time'),
  hudWeather: document.getElementById('hud-weather'),
  hudZone: document.getElementById('hud-zone'),
  hudFps: document.getElementById('hud-fps'),
  panelZone: document.getElementById('panel-zone'),
  crosshair: document.getElementById('crosshair'),
  timeSlider: document.getElementById('time-slider'),
  timeDisplay: document.getElementById('time-display'),
  timePhase: document.getElementById('time-phase'),
  btnTimeToggle: document.getElementById('btn-time-toggle'),
  weatherDesc: document.getElementById('weather-desc'),
  weatherBtns: Array.from(document.querySelectorAll('.btn-weather')),
  qualityBtns: Array.from(document.querySelectorAll('.seg-btn')),
  volumeSlider: document.getElementById('volume-slider'),
  volumeDisplay: document.getElementById('volume-display'),
  btnMute: document.getElementById('btn-mute'),
  fpsBadge: document.getElementById('fps-badge')
};

function formatClock(hour) {
  const hNorm = ((hour % 24) + 24) % 24;
  const hh = Math.floor(hNorm);
  const mm = Math.floor((hNorm - hh) * 60);
  return `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`;
}

function showPanel(open) {
  if (!state.entered) return;
  ui.panel.classList.toggle('hidden', !open);
  ui.hudPill.classList.toggle('hidden', open);
  ui.crosshair.classList.toggle('active', !open);
}

controller.onLockChange = (locked) => {
  if (state.entered) {
    showPanel(!locked);
  }
};

function enterExperience() {
  state.entered = true;
  ui.splash.classList.add('hidden');
  audio.init();
  showPanel(false);
  controller.lock();
}

ui.btnEnter.addEventListener('click', enterExperience);
ui.btnResume.addEventListener('click', () => {
  audio.init();
  showPanel(false);
  controller.lock();
});

// Clicking the canvas directly after initial entry re-locks smoothly when panel is hidden
canvas.addEventListener('click', () => {
  if (state.entered && ui.panel.classList.contains('hidden') && !controller.isLocked) {
    audio.init();
    controller.lock();
  }
});

// Escape key opens panel even when pointer lock wasn't supported/active
window.addEventListener('keydown', (e) => {
  if (e.code === 'Escape' && state.entered && !controller.isLocked) {
    const isHidden = ui.panel.classList.contains('hidden');
    showPanel(isHidden);
  }
});

// Time Slider & Controls
ui.timeSlider.addEventListener('input', () => {
  state.timeOfDay = parseFloat(ui.timeSlider.value);
  envCooldown = Math.min(envCooldown, 0.12);
});

ui.btnTimeToggle.addEventListener('click', () => {
  state.timeRunning = !state.timeRunning;
  ui.btnTimeToggle.textContent = state.timeRunning ? '暂停时间' : '自动流逝';
  ui.btnTimeToggle.classList.toggle('active', state.timeRunning);
});

document.querySelectorAll('.time-jump').forEach((btn) => {
  btn.addEventListener('click', () => {
    state.timeOfDay = parseFloat(btn.dataset.time);
    ui.timeSlider.value = state.timeOfDay.toFixed(2);
    envCooldown = 0;
  });
});

// 9 Weather Presets
ui.weatherBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    const key = btn.dataset.weather;
    weatherCtrl.setWeather(key, false);
    ui.weatherBtns.forEach((b) => b.classList.toggle('active', b === btn));
    ui.weatherDesc.textContent = WEATHER_PRESETS[key].desc;
    ui.hudWeather.textContent = WEATHER_PRESETS[key].name;
  });
});

// Quality Switch
ui.qualityBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    const q = btn.dataset.quality;
    applyQuality(q, true);
    ui.qualityBtns.forEach((b) => b.classList.toggle('active', b === btn));
  });
});

// Audio Volume & Mute
ui.volumeSlider.addEventListener('input', () => {
  const v = parseInt(ui.volumeSlider.value, 10);
  ui.volumeDisplay.textContent = `${v}%`;
  audio.setVolume(v / 100);
  if (audio.muted && v > 0) {
    audio.setMuted(false);
    ui.btnMute.textContent = '静音';
    ui.btnMute.classList.remove('active');
  }
});

ui.btnMute.addEventListener('click', () => {
  audio.init();
  audio.setMuted(!audio.muted);
  ui.btnMute.textContent = audio.muted ? '已静音' : '静音';
  ui.btnMute.classList.toggle('active', audio.muted);
});

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight, false);
});

// =========================================================================
// 7. SCENE LIGHTING & SIMULATION UPDATE LOOP
// =========================================================================
function updateLightingAndShaders(dt, solar, weather, fogColor) {
  const sunVis = solar.directSunFactor * (1.0 - weather.sunOcclusion * 0.94);

  // Sync Solar Directional Light to exact shared sunDir!
  sunLight.position.copy(solar.sunDir).multiplyScalar(34.0);
  sunLight.color.copy(solar.sunColor);
  // Stronger golden shaft when sun shines through West glass (sunDir.x < 0)
  const westFacingBoost = THREE.MathUtils.smoothstep(-solar.sunDir.x, -0.05, 0.25);
  sunLight.intensity = sunVis * (3.2 + 2.4 * westFacingBoost) * (1.0 - weather.stormDark * 0.65);

  // Trigger shadow-map re-bake ONLY when sun moves noticeably (> ~0.08 deg) and is shining!
  if (sunLight.intensity > 0.02 && lastShadowSunDir.distanceToSquared(solar.sunDir) > 0.0000025) {
    lastShadowSunDir.copy(solar.sunDir);
    renderer.shadowMap.needsUpdate = true;
  }

  // Sky Hemisphere & West Window Indirect Radiosity Bounce
  const skyFill = new THREE.Color().copy(solar.skyHorizon).lerp(fogColor, 0.45);
  const skyLum = (0.14 + 0.86 * solar.dayFactor) * (1.0 - weather.stormDark * 0.48);
  hemiLight.color.copy(skyFill);
  hemiLight.groundColor.setRGB(
    0.42 * (0.35 + 0.65 * solar.dayFactor) + 0.14 * solar.nightFactor,
    0.32 * (0.35 + 0.65 * solar.dayFactor) + 0.10 * solar.nightFactor,
    0.22 * (0.35 + 0.65 * solar.dayFactor) + 0.07 * solar.nightFactor
  );
  hemiLight.intensity = 0.28 + 0.72 * skyLum;

  windowBounceLight.color.copy(skyFill).lerp(solar.sunColor, solar.sunsetFactor * 0.48);
  windowBounceLight.intensity = (0.12 + 1.15 * skyLum) * (1.0 - weather.stormDark * 0.4);

  // Subtle exposure adaptation: keeps sunset rich & night warm-luminous without clipping
  renderer.toneMappingExposure = THREE.MathUtils.lerp(1.02, 1.16, solar.nightFactor * 0.75 + weather.stormDark * 0.25);

  // Interior Warm Practical Lights (2700-3000K) & Cool Monitor Glow (Three.js r174 physical candela!)
  const indoorNeed = THREE.MathUtils.clamp(
    0.55 + solar.nightFactor * 1.15 + weather.stormDark * 0.65 + solar.sunsetFactor * 0.25,
    0.45,
    1.85
  );
  for (const item of practicalLights) {
    if (item.isCool) {
      // Ultrawide desktop screen faint cool glow stands out distinctly on keycaps at night!
      item.light.intensity = item.baseIntensity * (1.2 + solar.nightFactor * 4.5 + weather.stormDark * 1.2);
    } else {
      item.light.intensity = item.baseIntensity * 3.4 * indoorNeed;
    }
  }
  mats.emissiveWarmShade.emissiveIntensity = 0.75 + indoorNeed * 0.95;
  mats.emissiveWarmStrip.emissiveIntensity = 1.45 + indoorNeed * 1.35;

  // Thunderstorm interior lightning flash!
  const flash = weatherCtrl.lightningFlash;
  lightningLight.intensity = flash * 8.5;

  // Update West Curtain Wall Glass Shader (day clarity, night interior reflection, exterior raindrops!)
  const wgu = arch.westGlass.uniforms;
  wgu.uTime.value = state.elapsed;
  wgu.uRainAmount.value = weather.rain;
  wgu.uWindTilt.value = weather.windTilt;
  // Nighttime interior reflection rises clearly when exterior darkens while interior lights glow!
  wgu.uNightReflect.value = THREE.MathUtils.clamp(
    solar.nightFactor * 0.88 + weather.stormDark * 0.28 * (1.0 - solar.dayFactor * 0.5),
    0.04,
    0.94
  );
  wgu.uSunDir.value.copy(solar.sunDir);
  wgu.uSunColor.value.copy(solar.sunColor);
  wgu.uSkyColor.value.copy(fogColor);
  wgu.uLightning.value = flash;

  // Gentle live shimmer on luxury bathroom soaking tub water surface
  if (mats.bathWater.bumpMap) {
    mats.bathWater.bumpMap.offset.set(state.elapsed * 0.015, Math.sin(state.elapsed * 0.45) * 0.012);
  }
}

// Initial deterministic frame update + initial PMREM bake before first render!
const initSolar = computeSolarState(state.timeOfDay);
const initExt = exterior.update(0.016, 0, initSolar, weatherCtrl.current, 0, weatherCtrl.lightningPos, state.qualityScale);
updateLightingAndShaders(0.016, initSolar, weatherCtrl.current, initExt.fogColor);
updateEnvironmentReflections(true);

let lastTime = performance.now();
let fpsFrames = 0;
let fpsAcc = 0;
let uiTimer = 0;

function animate(now) {
  requestAnimationFrame(animate);

  const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
  lastTime = now;
  state.elapsed += dt;

  // Advance continuous 24h time if running
  if (state.timeRunning) {
    state.timeOfDay = (state.timeOfDay + dt * state.timeSpeed) % 24.0;
  }

  // Update Weather smooth transitions & lightning scheduler
  weatherCtrl.update(dt);
  const weather = weatherCtrl.current;
  const solar = computeSolarState(state.timeOfDay);

  // Update Player First-Person Movement & Collision
  controller.update(dt);

  // Update Gold Coast Exterior World (ocean, sky, beach, traffic, palms, boats, helicopter, rain/snow)
  const { fogColor } = exterior.update(
    dt,
    state.elapsed,
    solar,
    weather,
    weatherCtrl.lightningFlash,
    weatherCtrl.lightningPos,
    state.qualityScale
  );

  // Update Unified Lighting, Window Rain/Reflection Shader & Water Shimmer
  updateLightingAndShaders(dt, solar, weather, fogColor);

  // Throttled PMREM & Interior Reflection Cubemap refresh ONLY on meaningful lighting shifts (zero hitching!)
  envCooldown -= dt;
  const envHash = `${Math.round(solar.elevDeg * 0.25)}_${Math.round(weather.stormDark * 3)}_${Math.round(weather.cloudCover * 3)}_${Math.round(weather.hazeWarmth * 3)}`;
  if (envHash !== lastEnvHash && envCooldown <= 0) {
    lastEnvHash = envHash;
    envCooldown = state.quality === 'low' ? 4.5 : 2.8;
    updateEnvironmentReflections(false);
  }

  // Update Spatial Offline Web Audio Soundscape
  audio.update(dt, state.elapsed, camera, weather, solar, exterior.heliState);

  // Render Frame
  renderer.render(scene, camera);

  // Lightweight HUD & FPS refresh (~4 Hz)
  fpsFrames++;
  fpsAcc += dt;
  uiTimer += dt;
  if (uiTimer >= 0.25) {
    uiTimer = 0;
    const clockStr = formatClock(state.timeOfDay);
    const zoneStr = controller.getZoneName();
    ui.hudTime.textContent = clockStr;
    ui.hudZone.textContent = zoneStr.replace(/^.*?·\s*/, '');
    ui.panelZone.textContent = zoneStr;
    ui.timeDisplay.textContent = clockStr;
    ui.timePhase.textContent = solar.phaseLabel;
    if (document.activeElement !== ui.timeSlider) {
      ui.timeSlider.value = state.timeOfDay.toFixed(2);
    }
    if (fpsAcc >= 0.75) {
      const fps = Math.round(fpsFrames / fpsAcc);
      ui.fpsBadge.textContent = `${fps} FPS`;
      if (ui.hudFps) ui.hudFps.textContent = `${fps} FPS`;
      // Smart auto-resolution guard for slow integrated/software webviews if user hasn't manually overridden quality
      if (!state.autoScaled && state.elapsed > 2.2 && fps < 26 && state.quality === 'medium') {
        state.autoScaled = true;
        const curPR = renderer.getPixelRatio();
        renderer.setPixelRatio(Math.max(0.70, curPR * 0.75));
        renderer.setSize(window.innerWidth, window.innerHeight, false);
      }
      fpsFrames = 0;
      fpsAcc = 0;
    }
  }
}

requestAnimationFrame(animate);

// =========================================================================
// 8. DIAGNOSTIC / VERIFICATION HOOK (zero UI overhead)
// =========================================================================
window.__PENTHOUSE__ = {
  getState: () => ({
    pos: { x: controller.pos.x, y: controller.pos.y, z: controller.pos.z },
    yaw: controller.yaw,
    pitch: controller.pitch,
    zone: controller.getZoneName(),
    timeOfDay: state.timeOfDay,
    weather: weatherCtrl.targetKey,
    audioStarted: audio.started,
    renderCalls: renderer.info.render.calls,
    renderTriangles: renderer.info.render.triangles,
    threeVersion: typeof __THREE_VERSION__ !== 'undefined' ? __THREE_VERSION__ : '0.174.0'
  }),
  enter: () => {
    state.entered = true;
    ui.splash.classList.add('hidden');
    showPanel(false);
    audio.init();
  },
  openPanel: (open = true) => {
    state.entered = true;
    ui.splash.classList.add('hidden');
    showPanel(open);
  },
  setTime: (h, running = false) => {
    state.timeOfDay = ((h % 24) + 24) % 24;
    state.timeRunning = running;
    ui.timeSlider.value = state.timeOfDay.toFixed(2);
    const solar = computeSolarState(state.timeOfDay);
    const ext = exterior.update(0.016, state.elapsed, solar, weatherCtrl.current, 0, weatherCtrl.lightningPos, state.qualityScale);
    updateLightingAndShaders(0.016, solar, weatherCtrl.current, ext.fogColor);
    renderer.shadowMap.needsUpdate = true;
    updateEnvironmentReflections(true);
  },
  setWeather: (key, immediate = true) => {
    weatherCtrl.setWeather(key, immediate);
    ui.weatherBtns.forEach((b) => b.classList.toggle('active', b.dataset.weather === key));
    if (WEATHER_PRESETS[key]) {
      ui.weatherDesc.textContent = WEATHER_PRESETS[key].desc;
      ui.hudWeather.textContent = WEATHER_PRESETS[key].name;
    }
    const solar = computeSolarState(state.timeOfDay);
    const ext = exterior.update(0.016, state.elapsed, solar, weatherCtrl.current, weatherCtrl.lightningFlash, weatherCtrl.lightningPos, state.qualityScale);
    updateLightingAndShaders(0.016, solar, weatherCtrl.current, ext.fogColor);
    updateEnvironmentReflections(true);
  },
  setPose: (x, floorY, z, yaw, pitch = 0) => {
    controller.setPose(x, floorY, z, yaw, pitch);
  },
  triggerLightning: () => {
    weatherCtrl.triggerLightningNow();
  }
};
