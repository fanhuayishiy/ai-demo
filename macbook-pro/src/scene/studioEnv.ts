import * as THREE from 'three';
import { StudioPresetId } from '../config/specs';
import { MBP } from '../config/geometry';

interface StudioLightTarget {
  keyColor: THREE.Color;
  keyIntensity: number;
  keyPos: THREE.Vector3;
  fillColor: THREE.Color;
  fillIntensity: number;
  fillPos: THREE.Vector3;
  rimColor: THREE.Color;
  rimIntensity: number;
  rimPos: THREE.Vector3;
  hemiSky: THREE.Color;
  hemiGround: THREE.Color;
  hemiIntensity: number;
  floorColor: THREE.Color;
  floorOpacity: number;
  shadowOpacity: number;
  aoOpacity: number;
  exposure: number;
}

const PRESET_TARGETS: Record<StudioPresetId, StudioLightTarget> = {
  'apple-studio': {
    keyColor: new THREE.Color(0xffffff),
    keyIntensity: 2.3,
    keyPos: new THREE.Vector3(240, 480, 320),
    fillColor: new THREE.Color(0xf2f6ff),
    fillIntensity: 1.35,
    fillPos: new THREE.Vector3(-360, 260, 220),
    rimColor: new THREE.Color(0xffffff),
    rimIntensity: 1.25,
    rimPos: new THREE.Vector3(-120, 310, -420),
    hemiSky: new THREE.Color(0xffffff),
    hemiGround: new THREE.Color(0xd8dde6),
    hemiIntensity: 1.15,
    floorColor: new THREE.Color(0xe8ebf0),
    floorOpacity: 0.72,
    shadowOpacity: 0.24,
    aoOpacity: 0.38,
    exposure: 1.08,
  },
  midnight: {
    keyColor: new THREE.Color(0xf4f8ff),
    keyIntensity: 2.45,
    keyPos: new THREE.Vector3(280, 440, 310),
    fillColor: new THREE.Color(0x9fb8e8),
    fillIntensity: 0.92,
    fillPos: new THREE.Vector3(-360, 210, 240),
    rimColor: new THREE.Color(0xdbe8ff),
    rimIntensity: 2.1,
    rimPos: new THREE.Vector3(-160, 260, -440),
    hemiSky: new THREE.Color(0x8899bc),
    hemiGround: new THREE.Color(0x161922),
    hemiIntensity: 0.65,
    floorColor: new THREE.Color(0x0c0e14),
    floorOpacity: 0.85,
    shadowOpacity: 0.56,
    aoOpacity: 0.72,
    exposure: 1.12,
  },
  cinematic: {
    keyColor: new THREE.Color(0xfff4e6),
    keyIntensity: 2.65,
    keyPos: new THREE.Vector3(360, 380, 240),
    fillColor: new THREE.Color(0xb8c8df),
    fillIntensity: 1.05,
    fillPos: new THREE.Vector3(-390, 220, 180),
    rimColor: new THREE.Color(0xd6e4f8),
    rimIntensity: 2.55,
    rimPos: new THREE.Vector3(-220, 240, -430),
    hemiSky: new THREE.Color(0x8a95a8),
    hemiGround: new THREE.Color(0x16161a),
    hemiIntensity: 0.48,
    floorColor: new THREE.Color(0x0b0c10),
    floorOpacity: 0.88,
    shadowOpacity: 0.64,
    aoOpacity: 0.78,
    exposure: 1.08,
  },
  natural: {
    keyColor: new THREE.Color(0xfff6e8),
    keyIntensity: 2.35,
    keyPos: new THREE.Vector3(-340, 420, 340),
    fillColor: new THREE.Color(0xdfecff),
    fillIntensity: 1.2,
    fillPos: new THREE.Vector3(360, 280, 160),
    rimColor: new THREE.Color(0xfff4e4),
    rimIntensity: 1.15,
    rimPos: new THREE.Vector3(160, 280, -390),
    hemiSky: new THREE.Color(0xfaf4ea),
    hemiGround: new THREE.Color(0xcbc2b4),
    hemiIntensity: 1.0,
    floorColor: new THREE.Color(0xe3dcd0),
    floorOpacity: 0.75,
    shadowOpacity: 0.28,
    aoOpacity: 0.44,
    exposure: 1.06,
  },
};

/**
 * Generate a softbox studio HDR-like environment map via PMREMGenerator.
 * Large clean rectangular luminous panels give CNC aluminum authentic Apple-commercial reflections.
 */
function buildStudioEnvMap(
  pmrem: THREE.PMREMGenerator,
  preset: StudioPresetId
): THREE.Texture {
  const envScene = new THREE.Scene();

  const isLight = preset === 'apple-studio' || preset === 'natural';
  const bgColor =
    preset === 'apple-studio'
      ? 0xdce1ea
      : preset === 'natural'
      ? 0xd7cfc3
      : preset === 'cinematic'
      ? 0x0a0d14
      : 0x0e121b;
  envScene.background = new THREE.Color(bgColor);

  const addPanel = (
    w: number,
    h: number,
    color: number,
    intensity: number,
    pos: [number, number, number],
    lookAt: [number, number, number] = [0, 0, 0]
  ) => {
    const mat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(color).multiplyScalar(intensity),
      side: THREE.DoubleSide,
    });
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
    m.position.set(...pos);
    m.lookAt(...lookAt);
    envScene.add(m);
  };

  if (preset === 'apple-studio') {
    // Broad overhead white cyclorama softbox + clean lateral fill strips
    addPanel(28, 20, 0xffffff, 2.8, [0, 16, 2]);
    addPanel(16, 10, 0xf6f9ff, 2.2, [-18, 8, 8]);
    addPanel(16, 10, 0xffffff, 2.0, [18, 9, 6]);
    addPanel(24, 7, 0xffffff, 2.6, [0, 10, -18]);
    addPanel(30, 30, 0xd9dee6, 0.9, [0, -12, 0]);
  } else if (preset === 'midnight') {
    // High-contrast sculpted overhead softbox + sleek grazing rim strips
    addPanel(22, 9, 0xffffff, 3.6, [2, 16, 4]);
    addPanel(10, 14, 0xd8e6ff, 2.5, [-18, 7, 6]);
    addPanel(8, 12, 0xeef3ff, 2.2, [19, 8, -4]);
    addPanel(24, 5.5, 0xcbdcff, 3.2, [0, 7, -18]);
    addPanel(26, 26, 0x161b26, 0.5, [0, -12, 0]);
  } else if (preset === 'cinematic') {
    // Dramatic warm studio key softbox on right + crisp silver-cool rim on left/rear (keeps Space Black neutral graphite!)
    addPanel(16, 10, 0xfff0dc, 3.9, [16, 13, 8]);
    addPanel(12, 16, 0xcad8ec, 2.3, [-18, 6, -4]);
    addPanel(26, 4.5, 0xdce7f8, 3.4, [-4, 9, -18]);
    addPanel(18, 6, 0xffffff, 1.9, [0, 17, 2]);
    addPanel(24, 24, 0x12141a, 0.45, [0, -12, 0]);
  } else {
    // Natural window daylight from left-front + warm ivory ceiling bounce
    addPanel(18, 15, 0xfff8ec, 3.2, [-17, 10, 11]);
    addPanel(24, 18, 0xf6f4ef, 2.1, [0, 17, 0]);
    addPanel(14, 10, 0xdceaff, 1.8, [18, 8, 4]);
    addPanel(20, 6, 0xfff3e0, 2.0, [4, 9, -18]);
    addPanel(28, 28, 0xcbc2b4, 0.85, [0, -12, 0]);
  }

  // Subtle dark floor horizon ring in light scenes so metallic edges show refined contrast
  if (isLight) {
    addPanel(40, 3.5, 0x7f8794, 0.5, [0, 1.5, 20]);
    addPanel(40, 3.5, 0x7f8794, 0.45, [0, 1.5, -20]);
  }

  const rt = pmrem.fromScene(envScene, 0.035);
  // Dispose temporary env geometries/materials
  envScene.traverse((obj) => {
    if (obj instanceof THREE.Mesh) {
      obj.geometry.dispose();
      (obj.material as THREE.Material).dispose();
    }
  });
  return rt.texture;
}

/** Procedural soft grounded ambient-occlusion contact shadow beneath the laptop & 4 feet. */
function createContactShadowTexture(): THREE.CanvasTexture {
  const w = 512;
  const h = 384;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  ctx.clearRect(0, 0, w, h);

  // Broad soft chassis underside occlusion
  const cx = w / 2;
  const cy = h / 2;
  ctx.save();
  ctx.filter = 'blur(26px)';
  ctx.fillStyle = 'rgba(0, 0, 0, 0.48)';
  ctx.beginPath();
  ctx.roundRect(cx - 178, cy - 122, 356, 244, 18);
  ctx.fill();
  ctx.restore();

  // Tighter darker core occlusion directly under bottom belly
  ctx.save();
  ctx.filter = 'blur(10px)';
  ctx.fillStyle = 'rgba(0, 0, 0, 0.55)';
  ctx.beginPath();
  ctx.roundRect(cx - 166, cy - 110, 332, 220, 14);
  ctx.fill();
  ctx.restore();

  // Sharp grounded contact shadow dots directly beneath each of the 4 circular feet
  ctx.save();
  ctx.filter = 'blur(3px)';
  ctx.fillStyle = 'rgba(0, 0, 0, 0.85)';
  const fx = 144.5;
  const fz = 95.5;
  for (const [dx, dz] of [
    [-fx, -fz],
    [fx, -fz],
    [-fx, fz],
    [fx, fz],
  ]) {
    ctx.beginPath();
    ctx.arc(cx + dx, cy + dz, 12.5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 4;
  return tex;
}

export class StudioEnvironment {
  readonly group = new THREE.Group();
  private pmrem: THREE.PMREMGenerator;
  private envMaps = new Map<StudioPresetId, THREE.Texture>();

  private keyLight: THREE.DirectionalLight;
  private fillLight: THREE.DirectionalLight;
  private rimLight: THREE.DirectionalLight;
  private hemiLight: THREE.HemisphereLight;
  private floorMesh: THREE.Mesh;
  private floorMat: THREE.MeshStandardMaterial;
  private shadowCatcherMat: THREE.ShadowMaterial;
  private contactShadowMat: THREE.MeshBasicMaterial;
  private contactShadowTex: THREE.CanvasTexture;

  private activePreset: StudioPresetId = 'midnight';
  private currentExposure = 1.12;
  private targetState: StudioLightTarget = PRESET_TARGETS.midnight;

  constructor(private renderer: THREE.WebGLRenderer, private scene: THREE.Scene) {
    this.group.name = 'StudioEnvironment';
    this.pmrem = new THREE.PMREMGenerator(renderer);
    this.pmrem.compileEquirectangularShader();

    // Key directional soft light casting crisp-soft grounded shadow
    this.keyLight = new THREE.DirectionalLight(0xffffff, 2.4);
    this.keyLight.position.set(280, 440, 310);
    this.keyLight.castShadow = true;
    this.keyLight.shadow.mapSize.set(2048, 2048);
    this.keyLight.shadow.camera.near = 80;
    this.keyLight.shadow.camera.far = 1400;
    const d = 340;
    this.keyLight.shadow.camera.left = -d;
    this.keyLight.shadow.camera.right = d;
    this.keyLight.shadow.camera.top = d;
    this.keyLight.shadow.camera.bottom = -d;
    this.keyLight.shadow.bias = -0.00045;
    this.keyLight.shadow.normalBias = 0.6;
    this.keyLight.shadow.radius = 4;
    this.group.add(this.keyLight);

    // Fill soft light
    this.fillLight = new THREE.DirectionalLight(0x9fb8e8, 0.9);
    this.fillLight.position.set(-360, 210, 240);
    this.group.add(this.fillLight);

    // Sculpting rim/contour light
    this.rimLight = new THREE.DirectionalLight(0xdbe8ff, 2.1);
    this.rimLight.position.set(-160, 260, -440);
    this.group.add(this.rimLight);

    // Subtle hemisphere fill
    this.hemiLight = new THREE.HemisphereLight(0x8899bc, 0x161922, 0.65);
    this.group.add(this.hemiLight);

    // Subtle matte studio pedestal surface fading softly into CSS studio gradient
    const floorGeo = new THREE.CircleGeometry(1050, 64);
    floorGeo.rotateX(-Math.PI / 2);
    // Radial alpha fade texture so floor edges melt seamlessly into stage backdrop
    const fadeCanvas = document.createElement('canvas');
    fadeCanvas.width = 256;
    fadeCanvas.height = 256;
    const fctx = fadeCanvas.getContext('2d')!;
    const grad = fctx.createRadialGradient(128, 128, 24, 128, 128, 126);
    grad.addColorStop(0, 'rgba(255,255,255,1)');
    grad.addColorStop(0.55, 'rgba(255,255,255,0.65)');
    grad.addColorStop(1, 'rgba(255,255,255,0)');
    fctx.fillStyle = grad;
    fctx.fillRect(0, 0, 256, 256);
    const fadeTex = new THREE.CanvasTexture(fadeCanvas);

    this.floorMat = new THREE.MeshStandardMaterial({
      color: 0x0c0e14,
      roughness: 0.78,
      metalness: 0.08,
      alphaMap: fadeTex,
      transparent: true,
      opacity: 0.85,
      depthWrite: true,
    });
    this.floorMesh = new THREE.Mesh(floorGeo, this.floorMat);
    this.floorMesh.position.y = -0.35;
    this.floorMesh.receiveShadow = true;
    this.floorMesh.renderOrder = 0;
    this.group.add(this.floorMesh);

    // Dedicated real shadow catcher plane right at desk surface y = -0.15
    const shadowPlaneGeo = new THREE.PlaneGeometry(1400, 1400);
    shadowPlaneGeo.rotateX(-Math.PI / 2);
    this.shadowCatcherMat = new THREE.ShadowMaterial({
      opacity: 0.56,
      depthWrite: false,
    });
    const shadowCatcher = new THREE.Mesh(shadowPlaneGeo, this.shadowCatcherMat);
    shadowCatcher.position.y = -0.18;
    shadowCatcher.receiveShadow = true;
    shadowCatcher.renderOrder = 0;
    this.group.add(shadowCatcher);

    // Contact AO shadow plane right under the 4 rubber feet (y = -0.06)
    this.contactShadowTex = createContactShadowTexture();
    const aoGeo = new THREE.PlaneGeometry(512, 384);
    aoGeo.rotateX(-Math.PI / 2);
    this.contactShadowMat = new THREE.MeshBasicMaterial({
      map: this.contactShadowTex,
      transparent: true,
      opacity: 0.72,
      depthWrite: false,
    });
    const aoMesh = new THREE.Mesh(aoGeo, this.contactShadowMat);
    aoMesh.position.y = -0.06;
    aoMesh.renderOrder = 0;
    this.group.add(aoMesh);

    this.scene.add(this.group);
    this.applyPreset('midnight', true);
  }

  private getOrBuildEnv(preset: StudioPresetId): THREE.Texture {
    let tex = this.envMaps.get(preset);
    if (!tex) {
      tex = buildStudioEnvMap(this.pmrem, preset);
      this.envMaps.set(preset, tex);
    }
    return tex;
  }

  applyPreset(preset: StudioPresetId, immediate = false): void {
    this.activePreset = preset;
    this.targetState = PRESET_TARGETS[preset];
    this.scene.environment = this.getOrBuildEnv(preset);

    if (immediate) {
      const t = this.targetState;
      this.keyLight.color.copy(t.keyColor);
      this.keyLight.intensity = t.keyIntensity;
      this.keyLight.position.copy(t.keyPos);
      this.fillLight.color.copy(t.fillColor);
      this.fillLight.intensity = t.fillIntensity;
      this.fillLight.position.copy(t.fillPos);
      this.rimLight.color.copy(t.rimColor);
      this.rimLight.intensity = t.rimIntensity;
      this.rimLight.position.copy(t.rimPos);
      this.hemiLight.color.copy(t.hemiSky);
      this.hemiLight.groundColor.copy(t.hemiGround);
      this.hemiLight.intensity = t.hemiIntensity;
      this.floorMat.color.copy(t.floorColor);
      this.floorMat.opacity = t.floorOpacity;
      this.shadowCatcherMat.opacity = t.shadowOpacity;
      this.contactShadowMat.opacity = t.aoOpacity;
      this.currentExposure = t.exposure;
      this.renderer.toneMappingExposure = t.exposure;
    }
  }

  /** Hide floor when viewing directly from below so underside inspection is crystal clear */
  updateFloorVisibility(cameraY: number): void {
    const showFloor = cameraY > -8;
    this.floorMesh.visible = showFloor;
    this.contactShadowMat.visible = showFloor;
    this.shadowCatcherMat.visible = showFloor;
  }

  update(dt: number): boolean {
    const k = 1 - Math.exp(-dt * 5.5);
    const t = this.targetState;

    const diff =
      Math.abs(this.keyLight.intensity - t.keyIntensity) +
      Math.abs(this.rimLight.intensity - t.rimIntensity) +
      Math.abs(this.currentExposure - t.exposure) +
      this.keyLight.position.distanceTo(t.keyPos) * 0.01;

    if (diff < 0.004) return false;

    this.keyLight.color.lerp(t.keyColor, k);
    this.keyLight.intensity += (t.keyIntensity - this.keyLight.intensity) * k;
    this.keyLight.position.lerp(t.keyPos, k);

    this.fillLight.color.lerp(t.fillColor, k);
    this.fillLight.intensity += (t.fillIntensity - this.fillLight.intensity) * k;
    this.fillLight.position.lerp(t.fillPos, k);

    this.rimLight.color.lerp(t.rimColor, k);
    this.rimLight.intensity += (t.rimIntensity - this.rimLight.intensity) * k;
    this.rimLight.position.lerp(t.rimPos, k);

    this.hemiLight.color.lerp(t.hemiSky, k);
    this.hemiLight.groundColor.lerp(t.hemiGround, k);
    this.hemiLight.intensity += (t.hemiIntensity - this.hemiLight.intensity) * k;

    this.floorMat.color.lerp(t.floorColor, k);
    this.floorMat.opacity += (t.floorOpacity - this.floorMat.opacity) * k;
    this.shadowCatcherMat.opacity += (t.shadowOpacity - this.shadowCatcherMat.opacity) * k;
    this.contactShadowMat.opacity += (t.aoOpacity - this.contactShadowMat.opacity) * k;
    this.currentExposure += (t.exposure - this.currentExposure) * k;
    this.renderer.toneMappingExposure = this.currentExposure;
    return true;
  }

  getActivePreset(): StudioPresetId {
    return this.activePreset;
  }

  dispose(): void {
    this.envMaps.forEach((tex) => tex.dispose());
    this.envMaps.clear();
    this.contactShadowTex.dispose();
    this.pmrem.dispose();
  }
}

export { MBP };
