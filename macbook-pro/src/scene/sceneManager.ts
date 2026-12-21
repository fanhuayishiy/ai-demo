import * as THREE from 'three';
import { CSS3DObject, CSS3DRenderer } from 'three/examples/jsm/renderers/CSS3DRenderer.js';
import { MBP } from '../config/geometry';
import { PRODUCT_HOTSPOTS, STUDIO_PRESETS } from '../config/specs';
import { appStore } from '../state/store';
import { MacBookProModel } from './macbookModel';
import { StudioEnvironment } from './studioEnv';
import { CameraAndInteractionController, TrackpadInputCallbacks } from './cameraController';

export interface HotspotProjection {
  id: string;
  x: number;
  y: number;
  visible: boolean;
}

export class SceneManager {
  readonly scene: THREE.Scene;
  readonly cssScene: THREE.Scene;
  readonly camera: THREE.PerspectiveCamera;
  readonly webglRenderer: THREE.WebGLRenderer;
  readonly cssRenderer: CSS3DRenderer;
  readonly model: MacBookProModel;
  readonly studio: StudioEnvironment;
  readonly cameraCtrl: CameraAndInteractionController;

  private cssScreenObject: CSS3DObject;
  private cssMountWrapper: HTMLDivElement;
  private rafId = 0;
  private lastTime = 0;
  private disposed = false;

  // Reusable math vectors (zero GC allocations per frame)
  private tmpPos = new THREE.Vector3();
  private tmpQuat = new THREE.Quaternion();
  private tmpNormal = new THREE.Vector3();
  private tmpToCam = new THREE.Vector3();
  private tmpProj = new THREE.Vector3();

  private onHotspotsProjected?: (list: HotspotProjection[]) => void;
  private boundResize: () => void;

  // Telemetry for performance & automated verification
  private frameTimes: number[] = [];

  constructor(
    private stageEl: HTMLElement,
    private webglHostEl: HTMLElement,
    private cssHostEl: HTMLElement,
    macosDomRoot: HTMLElement,
    trackpadCallbacks: TrackpadInputCallbacks
  ) {
    this.scene = new THREE.Scene();
    this.cssScene = new THREE.Scene();

    const width = Math.max(1, stageEl.clientWidth);
    const height = Math.max(1, stageEl.clientHeight);

    this.camera = new THREE.PerspectiveCamera(34, width / height, 8, 5500);

    // WebGL Renderer with transparent alpha for Z-occluded CSS3D screen aperture punch-through
    this.webglRenderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
      premultipliedAlpha: true,
    });
    this.webglRenderer.setClearColor(0x000000, 0);
    this.webglRenderer.outputColorSpace = THREE.SRGBColorSpace;
    this.webglRenderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.webglRenderer.toneMappingExposure = 1.12;
    this.webglRenderer.shadowMap.enabled = true;
    this.webglRenderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.webglRenderer.setSize(width, height);
    this.applyQuality(appStore.getState().quality);
    webglHostEl.appendChild(this.webglRenderer.domElement);

    // CSS3D Renderer synchronized 1:1 with the Three.js PerspectiveCamera
    this.cssRenderer = new CSS3DRenderer();
    this.cssRenderer.setSize(width, height);
    this.cssRenderer.domElement.style.position = 'absolute';
    this.cssRenderer.domElement.style.inset = '0';
    this.cssRenderer.domElement.style.overflow = 'hidden';
    cssHostEl.appendChild(this.cssRenderer.domElement);

    // Build high-fidelity MacBook Pro 16" 2024 M4 Pro 3D Model
    this.model = new MacBookProModel();
    this.scene.add(this.model.root);

    // Mount live 1728x1117 macOS DOM inside a dedicated CSS3D wrapper synced to the physical screen!
    this.cssMountWrapper = document.createElement('div');
    this.cssMountWrapper.className = 'css3d-screen-mount';
    this.cssMountWrapper.style.width = `${MBP.MACOS_LOGICAL_W}px`;
    this.cssMountWrapper.style.height = `${MBP.MACOS_LOGICAL_H}px`;
    this.cssMountWrapper.appendChild(macosDomRoot);

    this.cssScreenObject = new CSS3DObject(this.cssMountWrapper);
    this.cssScreenObject.scale.setScalar(MBP.MACOS_CSS_SCALE); // exact 0.2 mm/px => 345.6 x 223.4 mm!
    this.cssScene.add(this.cssScreenObject);

    // Build 4 commercial studio HDR environments
    this.studio = new StudioEnvironment(this.webglRenderer, this.scene);

    // Camera + Orbit + Lid Drag + Trackpad Raycaster
    this.cameraCtrl = new CameraAndInteractionController(
      this.camera,
      stageEl,
      this.webglRenderer.domElement,
      this.model,
      trackpadCallbacks
    );

    // Sync initial persisted showcase state
    const initial = appStore.getState();
    this.model.applyFinish(initial.config.finish);
    this.model.applyDisplayGlass(initial.config.displayGlass);
    this.model.setLidAngleImmediate(initial.lidAngle);
    this.studio.applyPreset(initial.studio, true);
    this.applyStudioBackdrop(initial.studio);
    this.syncIllumination();

    // Subscribe to global store updates
    appStore.subscribe((state, changed) => {
      if (changed.has('config')) {
        this.model.applyFinish(state.config.finish);
        this.model.applyDisplayGlass(state.config.displayGlass);
      }
      if (changed.has('studio')) {
        this.studio.applyPreset(state.studio, false);
        this.applyStudioBackdrop(state.studio);
      }
      if (
        changed.has('screenBrightness') ||
        changed.has('powerState') ||
        changed.has('screenDominantColor') ||
        changed.has('keyboardBacklight')
      ) {
        this.syncIllumination();
      }
      if (changed.has('autoRotate')) {
        this.cameraCtrl.setAutoRotate(state.autoRotate);
      }
      if (changed.has('quality')) {
        this.applyQuality(state.quality);
      }
      if (changed.has('activeHotspotId')) {
        const hs = PRODUCT_HOTSPOTS.find((h) => h.id === state.activeHotspotId);
        this.model.setHighlightedPart(hs ? hs.highlightKey : null);
      }
      if (changed.has('mode')) {
        this.handleModeChange(state.mode);
      }
    });

    this.boundResize = this.handleResize.bind(this);
    window.addEventListener('resize', this.boundResize);

    // Expose read-only diagnostic hook for automated validation
    (window as unknown as Record<string, unknown>).__MACPRO_DEBUG__ = {
      getLidAngle: () => this.model.getLidAngle(),
      getTargetLidAngle: () => appStore.getState().targetLidAngle,
      setLidAngle: (deg: number) => appStore.setTargetLidAngle(deg),
      goToPreset: (id: string) => this.cameraCtrl.goToPreset(id as never),
      getAvgFps: () => this.getAverageFps(),
      isCssScreenVisible: () => this.cssScreenObject.visible,
      getCameraPos: () => this.camera.position.toArray(),
    };

    this.lastTime = performance.now();
    this.tick(this.lastTime);
  }

  getCssMountWrapper(): HTMLDivElement {
    return this.cssMountWrapper;
  }

  setHotspotProjector(cb: (list: HotspotProjection[]) => void): void {
    this.onHotspotsProjected = cb;
  }

  private applyStudioBackdrop(studioId: keyof typeof STUDIO_PRESETS): void {
    const meta = STUDIO_PRESETS[studioId];
    this.stageEl.style.background = meta.bgCss;
    document.documentElement.dataset.studioTheme = meta.theme;
  }

  private applyQuality(quality: 'high' | 'balanced'): void {
    const maxDpr = quality === 'high' ? 2 : 1.25;
    this.webglRenderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr));
    this.webglRenderer.shadowMap.enabled = quality === 'high';
  }

  private syncIllumination(): void {
    const s = appStore.getState();
    this.model.updateScreenIllumination(
      s.screenBrightness,
      s.powerState,
      s.screenDominantColor,
      s.keyboardBacklight
    );
  }

  private handleModeChange(mode: 'showcase' | 'macos' | 'fullscreen'): void {
    this.cameraCtrl.setModeEnabled(mode);
    // In macOS mode, WebGL canvas ignores pointer events so mouse clicks go straight to CSS3D macOS DOM!
    this.webglHostEl.style.pointerEvents = mode === 'macos' ? 'none' : 'auto';
    this.cssHostEl.style.pointerEvents = mode === 'macos' ? 'auto' : 'none';

    if (mode === 'macos') {
      this.cameraCtrl.enterMacOSFocus();
    } else if (mode === 'showcase') {
      this.cameraCtrl.exitMacOSFocus();
    }
  }

  private handleResize(): void {
    const width = Math.max(1, this.stageEl.clientWidth);
    const height = Math.max(1, this.stageEl.clientHeight);
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.webglRenderer.setSize(width, height);
    this.cssRenderer.setSize(width, height);
    if (appStore.getState().mode === 'macos') {
      this.cameraCtrl.enterMacOSFocus();
    }
  }

  private projectHotspots(): void {
    if (!this.onHotspotsProjected) return;
    const state = appStore.getState();
    if (!state.showHotspots || state.mode !== 'showcase') {
      this.onHotspotsProjected([]);
      return;
    }

    const w = this.stageEl.clientWidth;
    const h = this.stageEl.clientHeight;
    const out: HotspotProjection[] = [];

    for (const hs of PRODUCT_HOTSPOTS) {
      this.tmpProj.set(...hs.anchor);
      if (hs.attachTo === 'lid') {
        this.model.display.lidPivotGroup.localToWorld(this.tmpProj);
      } else {
        this.model.baseGroup.localToWorld(this.tmpProj);
      }
      this.tmpProj.project(this.camera);
      const visible =
        this.tmpProj.z > -1 &&
        this.tmpProj.z < 1 &&
        Math.abs(this.tmpProj.x) <= 1.05 &&
        Math.abs(this.tmpProj.y) <= 1.05;

      out.push({
        id: hs.id,
        x: (this.tmpProj.x * 0.5 + 0.5) * w,
        y: (-this.tmpProj.y * 0.5 + 0.5) * h,
        visible,
      });
    }
    this.onHotspotsProjected(out);
  }

  getAverageFps(): number {
    if (this.frameTimes.length < 2) return 0;
    const avgMs = this.frameTimes.reduce((a, b) => a + b, 0) / this.frameTimes.length;
    return avgMs > 0 ? Math.round(1000 / avgMs) : 0;
  }

  private tick(now: number): void {
    if (this.disposed) return;
    this.rafId = requestAnimationFrame((t) => this.tick(t));

    const dtMs = Math.min(50, Math.max(1, now - this.lastTime));
    this.lastTime = now;
    const dt = dtMs / 1000;

    this.frameTimes.push(dtMs);
    if (this.frameTimes.length > 60) this.frameTimes.shift();

    const state = appStore.getState();

    // Pause heavy 3D WebGL rendering while user is in full-viewport 2D macOS Fullscreen Mode!
    if (state.mode === 'fullscreen') {
      this.cssScreenObject.visible = false;
      return;
    }

    // 1. Unified damped lid hinge kinematics (single source of truth, zero conflicting animations)
    const curAngle = this.model.getLidAngle();
    const targetAngle = state.targetLidAngle;
    const angleDiff = targetAngle - curAngle;
    if (Math.abs(angleDiff) > 0.015) {
      const rate = state.lidDragging ? 26 : 8.5;
      const nextAngle = curAngle + angleDiff * (1 - Math.exp(-dt * rate));
      this.model.setLidAngleImmediate(nextAngle);
      appStore.syncCurrentLidAngle(nextAngle);
      this.syncIllumination();
    } else if (curAngle !== targetAngle) {
      this.model.setLidAngleImmediate(targetAngle);
      appStore.syncCurrentLidAngle(targetAngle);
      this.syncIllumination();
    }

    // 2. Smooth keycap press animations & studio light crossfades & camera glides
    this.model.keyboard.updateAnimations(dt);
    this.studio.update(dt);
    this.cameraCtrl.update(dt);
    this.studio.updateFloorVisibility(this.camera.position.y);

    // 3. Synchronize CSS3D macOS Screen Transform & strict backface/closed culling!
    this.model.getScreenWorldTransform(this.tmpPos, this.tmpQuat, this.tmpNormal);
    this.cssScreenObject.position.copy(this.tmpPos);
    this.cssScreenObject.quaternion.copy(this.tmpQuat);

    this.tmpToCam.subVectors(this.camera.position, this.tmpPos).normalize();
    const facingDot = this.tmpNormal.dot(this.tmpToCam);
    const isAwake =
      state.powerState === 'desktop' ||
      state.powerState === 'locked' ||
      state.powerState === 'booting';
    const shouldShowScreen = facingDot > 0.02 && this.model.getLidAngle() > 3.5 && isAwake;

    this.cssScreenObject.visible = shouldShowScreen;
    this.cssMountWrapper.style.visibility = shouldShowScreen ? 'visible' : 'hidden';
    // Toggle alpha punch-through cutout cleanly when screen is facing away or turned off!
    this.model.display.screenCutoutMesh.visible = shouldShowScreen;

    // 4. Render synchronized WebGL + CSS3D frames
    if (shouldShowScreen) {
      this.cssRenderer.render(this.cssScene, this.camera);
    }
    this.webglRenderer.render(this.scene, this.camera);

    // 5. Project 3D product hotspots onto screen space
    this.projectHotspots();
  }

  dispose(): void {
    this.disposed = true;
    cancelAnimationFrame(this.rafId);
    window.removeEventListener('resize', this.boundResize);
    this.cameraCtrl.dispose();
    this.studio.dispose();
    this.model.dispose();
    this.webglRenderer.dispose();
  }
}
