import * as THREE from 'three';
import { APT } from './architecture.js';

const EYE_HEIGHT = 1.68;
const PLAYER_RADIUS = 0.28;

/**
 * Compute smooth continuous stair surface height for a given X along the South staircase.
 */
export function getStairHeight(x) {
  if (x <= APT.stairStartX) return 0.0;
  if (x <= APT.stairLandStartX) {
    const t = (x - APT.stairStartX) / (APT.stairLandStartX - APT.stairStartX);
    return t * APT.stairLandY;
  }
  if (x <= APT.stairLandEndX) return APT.stairLandY;
  if (x <= APT.stairEndX) {
    const t = (x - APT.stairLandEndX) / (APT.stairEndX - APT.stairLandEndX);
    return APT.stairLandY + t * (APT.mezzFloorY - APT.stairLandY);
  }
  return APT.mezzFloorY;
}

/**
 * Push a 2D circle (px, pz, r) cleanly out of an AABB collider so wall/furniture sliding feels silky smooth.
 */
function resolveCircleAABB(pos, r, box) {
  const cx = THREE.MathUtils.clamp(pos.x, box.minX, box.maxX);
  const cz = THREE.MathUtils.clamp(pos.z, box.minZ, box.maxZ);
  const dx = pos.x - cx;
  const dz = pos.z - cz;
  const distSq = dx * dx + dz * dz;

  if (distSq >= r * r) return;

  if (distSq > 1e-8) {
    const dist = Math.sqrt(distSq);
    const push = r - dist;
    pos.x += (dx / dist) * push;
    pos.z += (dz / dist) * push;
  } else {
    // Circle center penetrated inside box: push out along shallowest axis
    const dLeft = Math.abs(pos.x - box.minX);
    const dRight = Math.abs(box.maxX - pos.x);
    const dTop = Math.abs(pos.z - box.minZ);
    const dBot = Math.abs(box.maxZ - pos.z);
    const minD = Math.min(dLeft, dRight, dTop, dBot);
    if (minD === dLeft) pos.x = box.minX - r;
    else if (minD === dRight) pos.x = box.maxX + r;
    else if (minD === dTop) pos.z = box.minZ - r;
    else pos.z = box.maxZ + r;
  }
}

export class FirstPersonController {
  constructor(camera, domElement, colliders) {
    this.camera = camera;
    this.domElement = domElement;
    this.colliders = colliders;

    // Spawn just inside the closed East entry door under the mezzanine soffit, looking straight West (-X)!
    this.pos = new THREE.Vector3(5.35, 0.0, 0.05); // y = floor elevation under feet
    this.yaw = Math.PI / 2;   // +90 deg looks straight along -X (West ocean!)
    this.pitch = -0.025;      // gentle level gaze toward double-height living room & golden sea
    this.onStairs = false;
    this.bobPhase = 0;

    this.keys = { w: false, a: false, s: false, d: false, shift: false };
    this.isLocked = false;
    this.isDragging = false;
    this.lastMouse = { x: 0, y: 0 };
    this.onLockChange = null;

    this.camera.rotation.order = 'YXZ';
    this._applyCameraTransform(0);
    this._bindEvents();
  }

  _bindEvents() {
    window.addEventListener('keydown', (e) => {
      const k = e.code;
      if (k === 'KeyW' || k === 'ArrowUp') this.keys.w = true;
      if (k === 'KeyS' || k === 'ArrowDown') this.keys.s = true;
      if (k === 'KeyA' || k === 'ArrowLeft') this.keys.a = true;
      if (k === 'KeyD' || k === 'ArrowRight') this.keys.d = true;
      if (k === 'ShiftLeft' || k === 'ShiftRight') this.keys.shift = true;
    });

    window.addEventListener('keyup', (e) => {
      const k = e.code;
      if (k === 'KeyW' || k === 'ArrowUp') this.keys.w = false;
      if (k === 'KeyS' || k === 'ArrowDown') this.keys.s = false;
      if (k === 'KeyA' || k === 'ArrowLeft') this.keys.a = false;
      if (k === 'KeyD' || k === 'ArrowRight') this.keys.d = false;
      if (k === 'ShiftLeft' || k === 'ShiftRight') this.keys.shift = false;
    });

    window.addEventListener('blur', () => {
      this.keys.w = this.keys.a = this.keys.s = this.keys.d = this.keys.shift = false;
      this.isDragging = false;
    });

    document.addEventListener('pointerlockchange', () => {
      this.isLocked = document.pointerLockElement === this.domElement;
      if (!this.isLocked) {
        this.keys.w = this.keys.a = this.keys.s = this.keys.d = false;
      }
      if (this.onLockChange) this.onLockChange(this.isLocked);
    });

    document.addEventListener('mousemove', (e) => {
      if (this.isLocked) {
        this.yaw -= e.movementX * 0.0021;
        this.pitch = THREE.MathUtils.clamp(this.pitch - e.movementY * 0.0021, -1.42, 1.42);
      } else if (this.isDragging) {
        const dx = e.clientX - this.lastMouse.x;
        const dy = e.clientY - this.lastMouse.y;
        this.lastMouse.x = e.clientX;
        this.lastMouse.y = e.clientY;
        this.yaw -= dx * 0.0032;
        this.pitch = THREE.MathUtils.clamp(this.pitch - dy * 0.0032, -1.42, 1.42);
      }
    });

    // Graceful drag-to-look fallback if pointer lock is unavailable
    this.domElement.addEventListener('mousedown', (e) => {
      if (!this.isLocked && e.button === 0) {
        this.isDragging = true;
        this.lastMouse.x = e.clientX;
        this.lastMouse.y = e.clientY;
      }
    });
    window.addEventListener('mouseup', () => {
      this.isDragging = false;
    });
  }

  lock() {
    if (this.domElement.requestPointerLock) {
      try {
        const res = this.domElement.requestPointerLock();
        if (res && typeof res.catch === 'function') res.catch(() => {});
      } catch (_) {}
    }
  }

  unlock() {
    if (document.pointerLockElement && document.exitPointerLock) {
      document.exitPointerLock();
    }
  }

  /**
   * Teleport player cleanly to a specific floor position & look direction (used for verification/testing).
   */
  setPose(x, floorY, z, yaw, pitch = 0) {
    this.pos.set(x, floorY, z);
    this.yaw = yaw;
    this.pitch = THREE.MathUtils.clamp(pitch, -1.42, 1.42);
    this.onStairs = z > 6.60 && x > APT.stairStartX - 0.15 && x < APT.stairEndX + 0.15;
    this._applyCameraTransform(0);
  }

  getZoneName() {
    const { x, y, z } = this.pos;
    if (this.onStairs || (y > 0.35 && y < 2.95)) return '楼梯间';
    if (y >= 2.95) {
      if (z < -4.2) return '二层 · 琴房（架子鼓）';
      if (z > 2.2) return '二层 · 琴房（吉他区）';
      return '二层 · 琴房（三角钢琴）';
    }
    if (x > 1.15 && z < -2.45) return '一层 · 玻璃浴室';
    if (x > 1.2 && z > 2.15) return '一层 · 厨房';
    if (x > 1.1) return '一层 · 玄关';
    if (x < -4.0 && z < -5.0) return '一层 · 窗边主卧';
    if (x > -2.8 && z < -5.8) return '一层 · 电脑书桌';
    if (x < -4.8) return '一层 · 落地窗观景位';
    return '一层 · 挑空客厅';
  }

  update(dt) {
    const moveF = (this.keys.w ? 1 : 0) - (this.keys.s ? 1 : 0);
    const moveR = (this.keys.d ? 1 : 0) - (this.keys.a ? 1 : 0);

    let speed = this.keys.shift ? 4.4 : 2.9;
    let movedDist = 0;

    if (moveF !== 0 || moveR !== 0) {
      const fwdX = -Math.sin(this.yaw);
      const fwdZ = -Math.cos(this.yaw);
      const rightX = Math.cos(this.yaw);
      const rightZ = -Math.sin(this.yaw);

      let vx = fwdX * moveF + rightX * moveR;
      let vz = fwdZ * moveF + rightZ * moveR;
      const len = Math.hypot(vx, vz);
      if (len > 0) {
        vx = (vx / len) * speed * dt;
        vz = (vz / len) * speed * dt;
      }

      // Sub-step movement to prevent corner tunneling at any framerate
      const steps = Math.max(1, Math.ceil(Math.hypot(vx, vz) / 0.12));
      const sx = vx / steps;
      const sz = vz / steps;

      for (let s = 0; s < steps; s++) {
        const prevX = this.pos.x;
        const prevZ = this.pos.z;
        this.pos.x += sx;
        this.pos.z += sz;

        this._resolvePhysics();
        movedDist += Math.hypot(this.pos.x - prevX, this.pos.z - prevZ);
      }
    }

    // Smooth vertical transition along staircase or active floor
    let targetY = this.pos.y > 1.8 ? APT.mezzFloorY : 0.0;
    if (this.onStairs) {
      targetY = getStairHeight(this.pos.x);
    }
    this.pos.y += (targetY - this.pos.y) * Math.min(1, dt * 18.0);

    // Subtle steady breathing/walking head bob (kept refined for architectural clarity)
    if (movedDist > 0.0005) {
      this.bobPhase += movedDist * 3.8;
    }
    const bob = movedDist > 0.0005 ? Math.sin(this.bobPhase) * 0.016 : 0;
    this._applyCameraTransform(bob);
  }

  _resolvePhysics() {
    const r = PLAYER_RADIUS;

    // 1. Clamp strictly inside apartment outer shell (West glass, East entry wall, North/South walls)
    this.pos.x = THREE.MathUtils.clamp(this.pos.x, APT.westX + r + 0.08, APT.eastX - r - 0.06);
    this.pos.z = THREE.MathUtils.clamp(this.pos.z, APT.northZ + r + 0.06, APT.southZ - r - 0.06);

    // 2. Check staircase entry / traversal state
    const inStairCorridorZ = this.pos.z > APT.stairMinZ + 0.02;
    const inStairSpanX = this.pos.x >= APT.stairStartX - 0.16 && this.pos.x <= APT.stairEndX + 0.16;

    if (!this.onStairs) {
      if (inStairCorridorZ && inStairSpanX) {
        // Only enter stairs cleanly from bottom opening (Ground) or top opening (Mezzanine)
        if (this.pos.y < 0.7 && this.pos.x <= APT.stairStartX + 0.25) {
          this.onStairs = true;
        } else if (this.pos.y > 2.55 && this.pos.x >= APT.stairEndX - 0.25) {
          this.onStairs = true;
        }
      }
    } else {
      // Currently on stairs: keep comfortably between the stair handrails (Z in [6.96, 7.66])
      if (this.pos.x < APT.stairStartX - 0.12) {
        this.onStairs = false;
        this.pos.y = Math.min(this.pos.y, 0.15);
      } else if (this.pos.x > APT.stairEndX + 0.12) {
        this.onStairs = false;
        this.pos.y = Math.max(this.pos.y, APT.mezzFloorY - 0.15);
      } else {
        this.pos.z = THREE.MathUtils.clamp(this.pos.z, APT.stairMinZ + r + 0.06, APT.southZ - r - 0.08);
      }
    }

    // 3. Resolve AABB colliders for current floor when not confined inside stair rails
    if (!this.onStairs) {
      const isMezz = this.pos.y > 1.8;
      const list = isMezz ? this.colliders.mezz : this.colliders.ground;
      for (let i = 0; i < list.length; i++) {
        resolveCircleAABB(this.pos, r, list[i]);
      }
      // Re-clamp outer walls after push-out
      this.pos.x = THREE.MathUtils.clamp(this.pos.x, APT.westX + r + 0.08, APT.eastX - r - 0.06);
      this.pos.z = THREE.MathUtils.clamp(this.pos.z, APT.northZ + r + 0.06, APT.southZ - r - 0.06);
    }
  }

  _applyCameraTransform(bob) {
    this.camera.position.set(this.pos.x, this.pos.y + EYE_HEIGHT + bob, this.pos.z);
    this.camera.rotation.y = this.yaw;
    this.camera.rotation.x = this.pitch;
    this.camera.rotation.z = 0;
  }
}
