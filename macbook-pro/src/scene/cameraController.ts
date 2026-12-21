import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { CAMERA_PRESETS, CameraPresetId } from '../config/specs';
import { MBP } from '../config/geometry';
import { appStore } from '../state/store';
import { MacBookProModel } from './macbookModel';

export interface TrackpadInputCallbacks {
  onMove: (nx: number, ny: number) => void;
  onClick: (nx: number, ny: number) => void;
  onWheel: (deltaY: number) => void;
  onLeave: () => void;
  onTouchIdClick: () => void;
  onScreenTap: () => void;
}

export class CameraAndInteractionController {
  readonly controls: OrbitControls;

  private transitioning = false;
  private transitionPos = new THREE.Vector3();
  private transitionTarget = new THREE.Vector3();

  private raycaster = new THREE.Raycaster();
  private pointerNdc = new THREE.Vector2();

  // Direct lid drag state
  private draggingLid = false;
  private dragStartY = 0;
  private dragStartAngle = 112;

  // Trackpad hover & click state
  private pointerDownPos = { x: 0, y: 0 };
  private pointerDownHit: 'trackpad' | 'touchid' | 'screen' | 'lid' | 'none' = 'none';
  private hoveringTrackpad = false;

  private boundPointerDown: (e: PointerEvent) => void;
  private boundPointerMove: (e: PointerEvent) => void;
  private boundPointerUp: (e: PointerEvent) => void;
  private boundWheel: (e: WheelEvent) => void;

  constructor(
    private camera: THREE.PerspectiveCamera,
    private stageElement: HTMLElement,
    private webglDomElement: HTMLElement,
    private model: MacBookProModel,
    private callbacks: TrackpadInputCallbacks
  ) {
    this.controls = new OrbitControls(camera, webglDomElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.075;
    this.controls.enablePan = false;
    this.controls.minDistance = 175;
    this.controls.maxDistance = 1050;
    this.controls.minPolarAngle = 0.08;
    this.controls.maxPolarAngle = Math.PI - 0.14; // allow smooth underside inspection!
    this.controls.autoRotateSpeed = 0.85;

    // Immediately cancel any scripted camera glide or auto-rotate the instant user grabs viewport
    this.controls.addEventListener('start', () => {
      this.transitioning = false;
      if (appStore.getState().autoRotate) {
        appStore.setAutoRotate(false);
      }
      if (appStore.getState().activeCameraPreset !== null) {
        appStore.setCameraPreset(null);
      }
    });

    // Initial Hero 3/4 view (adaptively pulled back on narrow portrait viewports so entire 16" laptop fits cleanly!)
    const hero = CAMERA_PRESETS[0];
    const aspect = this.camera.aspect;
    const initPullback = aspect < 0.7 ? 1.85 : aspect < 1.0 ? 1.45 : aspect < 1.25 ? 1.18 : 1.0;
    const initTarget = new THREE.Vector3(...hero.target);
    if (aspect < 0.9) initTarget.x = 0; // center laptop horizontally when right config drawer is collapsed on mobile
    const initPos = new THREE.Vector3(...hero.position);
    const initOffset = initPos.clone().sub(initTarget).multiplyScalar(initPullback);
    this.camera.position.copy(initTarget).add(initOffset);
    this.controls.target.copy(initTarget);
    this.controls.update();

    this.boundPointerDown = this.handlePointerDown.bind(this);
    this.boundPointerMove = this.handlePointerMove.bind(this);
    this.boundPointerUp = this.handlePointerUp.bind(this);
    this.boundWheel = this.handleWheel.bind(this);

    stageElement.addEventListener('pointerdown', this.boundPointerDown, { passive: true });
    window.addEventListener('pointermove', this.boundPointerMove, { passive: true });
    window.addEventListener('pointerup', this.boundPointerUp, { passive: true });
    stageElement.addEventListener('wheel', this.boundWheel, { passive: false });
  }

  private updateNdc(clientX: number, clientY: number): void {
    const rect = this.stageElement.getBoundingClientRect();
    this.pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    this.pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
  }

  private isEventInsideMacOSDom(target: EventTarget | null): boolean {
    if (!(target instanceof HTMLElement)) return false;
    return !!target.closest('#macos-root');
  }

  private hitTestTrackpad(): { nx: number; ny: number } | null {
    this.raycaster.setFromCamera(this.pointerNdc, this.camera);
    const hits = this.raycaster.intersectObject(this.model.keyboard.trackpadHitMesh, false);
    if (hits.length === 0) return null;
    const localPt = this.model.baseGroup.worldToLocal(hits[0].point.clone());
    // Trackpad spans X in [-80, +80], Z in [67.5 - 49.5, 67.5 + 49.5]
    const nx = (localPt.x + MBP.TRACKPAD_W / 2) / MBP.TRACKPAD_W;
    const ny = (localPt.z - (MBP.TRACKPAD_Z_CENTER - MBP.TRACKPAD_D / 2)) / MBP.TRACKPAD_D;
    return {
      nx: Math.min(1, Math.max(0, nx)),
      ny: Math.min(1, Math.max(0, ny)),
    };
  }

  private handlePointerDown(e: PointerEvent): void {
    if (e.button !== 0) return;
    const state = appStore.getState();
    if (state.mode === 'fullscreen') return;

    // If user is directly clicking inside the live HTML macOS screen in macOS mode, let macOS own it!
    if (state.mode === 'macos' && this.isEventInsideMacOSDom(e.target)) {
      return;
    }

    this.pointerDownPos = { x: e.clientX, y: e.clientY };
    this.pointerDownHit = 'none';
    this.updateNdc(e.clientX, e.clientY);
    this.raycaster.setFromCamera(this.pointerNdc, this.camera);

    // 1. Touch ID Power Key
    if (this.raycaster.intersectObject(this.model.keyboard.touchIdHitMesh, false).length > 0) {
      this.pointerDownHit = 'touchid';
      return;
    }

    // 2. Direct Lid Drag Rim (only in showcase mode so it doesn't interfere with macOS top menu bar)
    if (state.mode === 'showcase') {
      const lidHits = this.raycaster.intersectObject(this.model.display.lidDragHandleMesh, false);
      if (lidHits.length > 0) {
        this.pointerDownHit = 'lid';
        this.draggingLid = true;
        this.dragStartY = e.clientY;
        this.dragStartAngle = appStore.getState().targetLidAngle;
        this.controls.enabled = false;
        appStore.setLidDragging(true);
        document.body.style.cursor = 'ns-resize';
        return;
      }
    }

    // 3. Force Touch Trackpad
    if (this.hitTestTrackpad()) {
      this.pointerDownHit = 'trackpad';
      return;
    }

    // 4. Screen click in showcase mode (quick tap focuses macOS interactive mode!)
    if (
      state.mode === 'showcase' &&
      state.lidAngle > 45 &&
      this.raycaster.intersectObject(this.model.display.screenCutoutMesh, false).length > 0
    ) {
      this.pointerDownHit = 'screen';
    }
  }

  private handlePointerMove(e: PointerEvent): void {
    const state = appStore.getState();
    if (state.mode === 'fullscreen') return;

    // Active direct lid drag
    if (this.draggingLid) {
      const dy = this.dragStartY - e.clientY;
      // Moving mouse UP opens lid (+angle), DOWN closes lid (-angle)
      const nextAngle = Math.min(
        MBP.MAX_LID_ANGLE_DEG,
        Math.max(0, this.dragStartAngle + dy * 0.45)
      );
      appStore.setTargetLidAngle(nextAngle);
      return;
    }

    if (state.mode === 'macos' && this.isEventInsideMacOSDom(e.target)) {
      if (this.hoveringTrackpad) {
        this.hoveringTrackpad = false;
        this.callbacks.onLeave();
      }
      return;
    }

    const rect = this.stageElement.getBoundingClientRect();
    if (
      e.clientX < rect.left ||
      e.clientX > rect.right ||
      e.clientY < rect.top ||
      e.clientY > rect.bottom
    ) {
      return;
    }

    this.updateNdc(e.clientX, e.clientY);

    // Trackpad virtual cursor guidance (works seamlessly in both showcase & macOS modes when lid open!)
    if (state.lidAngle > 35 && state.powerState !== 'off' && state.powerState !== 'sleeping') {
      const tp = this.hitTestTrackpad();
      if (tp) {
        this.hoveringTrackpad = true;
        this.callbacks.onMove(tp.nx, tp.ny);
        this.webglDomElement.style.cursor = 'crosshair';
        return;
      } else if (this.hoveringTrackpad) {
        this.hoveringTrackpad = false;
        this.callbacks.onLeave();
      }
    }

    // Hover feedback for Touch ID & Lid Drag rim in showcase mode
    if (state.mode === 'showcase') {
      this.raycaster.setFromCamera(this.pointerNdc, this.camera);
      if (this.raycaster.intersectObject(this.model.keyboard.touchIdHitMesh, false).length > 0) {
        this.webglDomElement.style.cursor = 'pointer';
      } else if (this.raycaster.intersectObject(this.model.display.lidDragHandleMesh, false).length > 0) {
        this.webglDomElement.style.cursor = 'ns-resize';
      } else {
        this.webglDomElement.style.cursor = 'grab';
      }
    } else {
      this.webglDomElement.style.cursor = 'default';
    }
  }

  private handlePointerUp(e: PointerEvent): void {
    if (this.draggingLid) {
      this.draggingLid = false;
      appStore.setLidDragging(false);
      document.body.style.cursor = '';
      this.controls.enabled = appStore.getState().mode === 'showcase';
      return;
    }

    const dist = Math.hypot(e.clientX - this.pointerDownPos.x, e.clientY - this.pointerDownPos.y);
    if (dist < 6) {
      if (this.pointerDownHit === 'touchid') {
        this.callbacks.onTouchIdClick();
      } else if (this.pointerDownHit === 'trackpad') {
        this.updateNdc(e.clientX, e.clientY);
        const tp = this.hitTestTrackpad();
        if (tp) this.callbacks.onClick(tp.nx, tp.ny);
      } else if (this.pointerDownHit === 'screen' && appStore.getState().mode === 'showcase') {
        this.callbacks.onScreenTap();
      }
    }
    this.pointerDownHit = 'none';
  }

  private handleWheel(e: WheelEvent): void {
    if (this.hoveringTrackpad && appStore.getState().mode === 'macos') {
      e.preventDefault();
      this.callbacks.onWheel(e.deltaY);
    }
  }

  goToPreset(presetId: CameraPresetId): void {
    const preset = CAMERA_PRESETS.find((p) => p.id === presetId);
    if (!preset) return;
    appStore.setAutoRotate(false);
    appStore.setCameraPreset(presetId);

    // Adjust camera distance slightly on narrow mobile screens so the entire 16-inch laptop stays cleanly framed!
    const aspect = this.camera.aspect;
    const mobilePullback = aspect < 0.9 ? 1.48 : aspect < 1.2 ? 1.18 : 1.0;

    const tgt = new THREE.Vector3(...preset.target);
    const pos = new THREE.Vector3(...preset.position);
    const offset = pos.clone().sub(tgt).multiplyScalar(mobilePullback);
    this.transitionTarget.copy(tgt);
    this.transitionPos.copy(tgt).add(offset);
    this.transitioning = true;

    if (typeof preset.recommendedLidAngle === 'number') {
      appStore.setTargetLidAngle(preset.recommendedLidAngle);
    }
  }

  /** Smoothly position camera straight in front of the active display for comfortable macOS interaction */
  enterMacOSFocus(): void {
    appStore.setAutoRotate(false);
    appStore.setTargetLidAngle(108);

    // Calculate ideal perpendicular viewing point facing the tilted 108° screen so it fills ~78% of viewport
    const angleRad = THREE.MathUtils.degToRad(108);
    // Screen center in world coords at 108°:
    // Local anchor = (0, 1.24, 126.70) rotated by -108° around X from hinge (0, 11.4, -119.4)
    const cos = Math.cos(angleRad);
    const sin = Math.sin(angleRad);
    const ly = 1.24;
    const lz = 126.7;
    // Rotation by -angleRad around X: y' = y*cos + z*sin, z' = -y*sin + z*cos
    const sy = MBP.HINGE_AXIS_Y + (ly * cos + lz * sin);
    const sz = MBP.HINGE_AXIS_Z + (-ly * sin + lz * cos);
    // Screen outward normal = (0, -cos, sin) -> at 108° (cos=-0.309, sin=0.951) => (0, +0.309, +0.951)
    const nx = 0;
    const ny = -cos;
    const nz = sin;

    // Fit 345.6 x 223.4 mm screen comfortably below top mode bar while keeping top keyboard row visible!
    const vFovRad = THREE.MathUtils.degToRad(this.camera.fov);
    const hFovRad = 2 * Math.atan(Math.tan(vFovRad / 2) * this.camera.aspect);
    const distV = (MBP.DISPLAY_ACTIVE_H * 1.32) / (2 * Math.tan(vFovRad / 2));
    const distH = (MBP.DISPLAY_ACTIVE_W * 1.2) / (2 * Math.tan(hFovRad / 2));
    const dist = Math.max(distV, distH);

    this.transitionTarget.set(0, sy - 6, sz);
    this.transitionPos.set(nx * dist, sy - 6 + ny * dist, sz + nz * dist);
    this.transitioning = true;
    this.controls.enabled = false;
  }

  exitMacOSFocus(): void {
    this.controls.enabled = true;
    this.goToPreset('hero');
  }

  setModeEnabled(mode: 'showcase' | 'macos' | 'fullscreen'): void {
    this.controls.enabled = mode === 'showcase' && !this.draggingLid;
  }

  setAutoRotate(enabled: boolean): void {
    this.controls.autoRotate = enabled;
    if (enabled) this.transitioning = false;
  }

  update(dt: number): boolean {
    let active = false;

    if (this.transitioning) {
      const k = 1 - Math.exp(-dt * 6.8);
      this.camera.position.lerp(this.transitionPos, k);
      this.controls.target.lerp(this.transitionTarget, k);
      const dist =
        this.camera.position.distanceTo(this.transitionPos) +
        this.controls.target.distanceTo(this.transitionTarget);
      if (dist < 0.45) {
        this.camera.position.copy(this.transitionPos);
        this.controls.target.copy(this.transitionTarget);
        this.transitioning = false;
      }
      active = true;
    }

    if (this.controls.enabled || this.transitioning) {
      this.controls.update();
    }
    return active || this.controls.autoRotate;
  }

  dispose(): void {
    this.stageElement.removeEventListener('pointerdown', this.boundPointerDown);
    window.removeEventListener('pointermove', this.boundPointerMove);
    window.removeEventListener('pointerup', this.boundPointerUp);
    this.stageElement.removeEventListener('wheel', this.boundWheel);
    this.controls.dispose();
  }
}
