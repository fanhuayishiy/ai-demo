import * as THREE from 'three';
import { DisplayGlassOption, FinishId, PowerState } from '../config/specs';
import { MBP } from '../config/geometry';
import { MacBookMaterialLibrary } from './materials';
import { buildChassisBase } from './chassisBuilder';
import { buildDisplayLid, DisplayBuildResult } from './displayBuilder';
import { buildKeyboardSpeakersAndTrackpad, KeyboardDeckResult } from './keyboardBuilder';

export class MacBookProModel {
  readonly root = new THREE.Group();
  readonly baseGroup = new THREE.Group();
  readonly materials: MacBookMaterialLibrary;
  readonly display: DisplayBuildResult;
  readonly keyboard: KeyboardDeckResult;

  private highlightRegistry = new Map<string, THREE.Object3D>();
  private activeHighlightKey: string | null = null;
  private screenBounceLight: THREE.PointLight;
  private currentLidAngle = 112;

  constructor() {
    this.root.name = 'MacBookPro16_M4Pro_2024';
    this.baseGroup.name = 'MacBookBaseAssembly';
    this.materials = new MacBookMaterialLibrary();

    // 1. Base CNC Chassis + Ports + Vents + Feet + Screws
    const chassis = buildChassisBase(this.materials);
    this.baseGroup.add(chassis.group);
    chassis.highlightRegistry.forEach((obj, k) => this.highlightRegistry.set(k, obj));

    // 2. 78-Key Magic Keyboard + Speakers + Force Touch Trackpad
    this.keyboard = buildKeyboardSpeakersAndTrackpad(this.materials);
    this.baseGroup.add(this.keyboard.group);
    this.keyboard.highlightRegistry.forEach((obj, k) => this.highlightRegistry.set(k, obj));

    this.root.add(this.baseGroup);

    // 3. Hinged Display Lid Assembly (Screen, Bezel, Notch, Camera, Apple Logo, Hinge Barrel)
    this.display = buildDisplayLid(this.materials);
    this.display.highlightRegistry.forEach((obj, k) => this.highlightRegistry.set(k, obj));
    this.root.add(this.display.lidPivotGroup);

    // 4. Subtle Screen Ambient Glow casting gentle wallpaper-tinted fill onto keyboard & palm rest (no pinpoint specular dot!)
    this.screenBounceLight = new THREE.PointLight(0x6da4f5, 0, 520, 1.35);
    this.screenBounceLight.position.set(0, 165, 110);
    this.root.add(this.screenBounceLight);

    this.setLidAngleImmediate(112);
  }

  /** Set physical hinge angle immediately in degrees [0..135] (0 = closed, opening = -rotation.x) */
  setLidAngleImmediate(deg: number): void {
    this.currentLidAngle = Math.min(MBP.MAX_LID_ANGLE_DEG, Math.max(0, deg));
    const rad = THREE.MathUtils.degToRad(this.currentLidAngle);
    this.display.lidPivotGroup.rotation.x = -rad;
    this.display.lidPivotGroup.updateMatrixWorld(true);
  }

  getLidAngle(): number {
    return this.currentLidAngle;
  }

  /** Compute world-space center, orientation, and outward normal of the active display surface */
  getScreenWorldTransform(
    outPos: THREE.Vector3,
    outQuat: THREE.Quaternion,
    outNormal: THREE.Vector3
  ): void {
    this.display.lidPivotGroup.updateMatrixWorld(true);
    outPos.copy(this.display.screenAnchorLocalPos);
    this.display.lidPivotGroup.localToWorld(outPos);

    // Screen plane orientation matches lidPivotGroup rotated by +PI/2 around local X
    const screenLocalQuat = new THREE.Quaternion().setFromAxisAngle(
      new THREE.Vector3(1, 0, 0),
      Math.PI / 2
    );
    this.display.lidPivotGroup.getWorldQuaternion(outQuat);
    outQuat.multiply(screenLocalQuat);

    // Normal of local screen (+Z) transformed by outQuat
    outNormal.set(0, 0, 1).applyQuaternion(outQuat).normalize();
  }

  applyFinish(finish: FinishId): void {
    this.materials.applyFinish(finish);
  }

  applyDisplayGlass(glass: DisplayGlassOption): void {
    this.materials.applyDisplayGlass(glass);
  }

  updateScreenIllumination(
    brightness01: number,
    powerState: PowerState,
    dominantHex: string,
    keyboardBacklight01: number
  ): void {
    const isAwake = powerState === 'desktop' || powerState === 'locked' || powerState === 'booting';
    const openFactor = THREE.MathUtils.smoothstep(this.currentLidAngle, 10, 48);

    // Update dimming veil in 3D space (makes sleeping/closed screen authentic obsidian XDR glass)
    if (!isAwake || this.currentLidAngle < 6) {
      this.materials.screenDimVeil.opacity = 1.0;
    } else if (powerState === 'booting') {
      this.materials.screenDimVeil.opacity = 0.08;
    } else {
      this.materials.screenDimVeil.opacity = (1 - brightness01) * 0.72;
    }

    // Subtle real-time wallpaper color bounce onto keyboard deck & aluminum palm rest (calibrated diffuse fill, no hot dot)
    const bounceStrength = isAwake ? brightness01 * openFactor * (powerState === 'booting' ? 0.15 : 1.0) : 0;
    this.screenBounceLight.color.set(dominantHex);
    this.screenBounceLight.intensity = bounceStrength * 420;

    // Keyboard backlight turns off gracefully when sleeping or lid closed
    const kbFactor = isAwake && this.currentLidAngle > 12 ? keyboardBacklight01 : 0;
    this.keyboard.setBacklight(kbFactor);
  }

  setHighlightedPart(key: string | null): void {
    if (this.activeHighlightKey === key) return;
    if (this.activeHighlightKey) {
      const prevObj = this.highlightRegistry.get(this.activeHighlightKey);
      if (prevObj instanceof THREE.Mesh) {
        this.materials.setHighlight(prevObj.material as THREE.Material, false);
      }
    }
    this.activeHighlightKey = key;
    if (key) {
      const nextObj = this.highlightRegistry.get(key);
      if (nextObj instanceof THREE.Mesh) {
        this.materials.setHighlight(nextObj.material as THREE.Material, true);
      }
    }
  }

  dispose(): void {
    this.keyboard.dispose();
    this.materials.dispose();
    this.root.traverse((obj) => {
      if (obj instanceof THREE.Mesh) {
        obj.geometry.dispose();
      }
    });
  }
}
