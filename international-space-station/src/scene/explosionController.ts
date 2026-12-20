import * as THREE from 'three';
import { ASSEMBLIES } from '../data/issCatalog';
import { AssemblyId, RegisteredPart } from '../data/types';

export interface ExplosionController {
  /** Smoothly animate global explosion toward target (0..1) */
  setGlobalTarget: (t: number) => void;
  /** Snap global explosion immediately (used by automated audits) */
  setGlobalInstant: (t: number) => void;
  getGlobalValue: () => number;
  getGlobalTarget: () => number;
  /** Toggle or set local explosion for a single major assembly (0 or 1) */
  setLocalAssemblyTarget: (assemblyId: AssemblyId, expanded: boolean) => void;
  toggleLocalAssembly: (assemblyId: AssemblyId) => boolean;
  isLocalAssemblyExpanded: (assemblyId: AssemblyId) => boolean;
  /** Reset BOTH global explosion and ALL 6 local assembly explosions to 0 */
  resetAll: () => void;
  /** Advance smooth easing and update part transforms + 3D dashed axial guide lines */
  update: (dt: number) => void;
  /** Force immediate transform application from current values */
  applyNow: () => void;
  /** Toggle visibility of 3D axial guide lines (hidden cleanly during GLB export) */
  setGuideLinesVisible: (visible: boolean) => void;
}

const SMOOTH_SPEED = 7.5;

export function createExplosionController(
  scene: THREE.Scene,
  parts: RegisteredPart[]
): ExplosionController {
  const partMap = new Map<string, RegisteredPart>(parts.map((p) => [p.spec.id, p]));

  let globalCurrent = 0;
  let globalTarget = 0;

  const localCurrent: Record<AssemblyId, number> = {
    truss_mss: 0,
    power_thermal: 0,
    usos: 0,
    intl_labs: 0,
    ros: 0,
    visiting: 0
  };
  const localTarget: Record<AssemblyId, number> = { ...localCurrent };

  // Pre-allocate 3D dashed axial guide lines connecting displaced parts to their mating parents
  const maxLines = parts.length;
  const linePositions = new Float32Array(maxLines * 2 * 3);
  const lineGeom = new THREE.BufferGeometry();
  lineGeom.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));
  const lineMat = new THREE.LineDashedMaterial({
    color: 0x56ccf2,
    dashSize: 0.75,
    gapSize: 0.45,
    transparent: true,
    opacity: 0.72
  });
  const guideLines = new THREE.LineSegments(lineGeom, lineMat);
  guideLines.name = 'ISS_Explosion_GuideLines';
  guideLines.frustumCulled = false;
  guideLines.visible = false;
  scene.add(guideLines);

  let guideLinesAllowed = true;
  const tmpWorldA = new THREE.Vector3();
  const tmpWorldB = new THREE.Vector3();
  const tmpOffset = new THREE.Vector3();

  const applyTransforms = () => {
    // Two-stage nonlinear decomposition:
    // Stage 1: 0% -> 45% (major assemblies, truss segments, visiting spacecraft)
    // Stage 2: 45% -> 100% (fine component-level disassembly)
    const stage1 = THREE.MathUtils.clamp(globalCurrent / 0.45, 0, 1);
    const stage2 = THREE.MathUtils.clamp((globalCurrent - 0.45) / 0.55, 0, 1);

    let anyExploded = globalCurrent > 0.004;
    for (const a of ASSEMBLIES) {
      if (localCurrent[a.id] > 0.004) anyExploded = true;
    }

    for (const part of parts) {
      const localSelf = localCurrent[part.spec.assemblyId];
      tmpOffset.set(0, 0, 0);

      // Blend global two-stage explosion and per-assembly local explosion smoothly
      // (using max-weighted combination so expanding locally while partially exploded never over-shoots awkwardly)
      if (globalCurrent > 0.0001) {
        tmpOffset.addScaledVector(part.explode.stage1Offset, stage1);
        tmpOffset.addScaledVector(part.explode.stage2Offset, stage2);
      }

      if (localSelf > 0.0001) {
        // Remaining local contribution on top of global displacement
        const localScale = localSelf * (1 - globalCurrent * 0.65);
        tmpOffset.addScaledVector(part.explode.localOffset, localScale);
      }

      // Automatic neighbor spacecraft / adjacent assembly yield to guarantee ZERO clipping!
      if (part.explode.yieldFromAssemblies) {
        for (const [triggerId, yieldVec] of Object.entries(part.explode.yieldFromAssemblies)) {
          const triggerAmt = localCurrent[triggerId as AssemblyId];
          if (triggerAmt > 0.0001 && yieldVec) {
            // Avoid double-yielding if global explode is already separating everything
            const yieldFactor = triggerAmt * (1 - stage1 * 0.85);
            tmpOffset.addScaledVector(yieldVec, yieldFactor);
          }
        }
      }

      part.root.position.copy(part.basePosition).add(tmpOffset);

      if (part.onExplodeUpdate) {
        part.onExplodeUpdate(stage1, stage2, localSelf, localCurrent);
      }
    }

    // Update 3D dashed axial guide lines
    if (!anyExploded || !guideLinesAllowed) {
      guideLines.visible = false;
      return;
    }

    // Ensure world matrices reflect latest displaced positions
    scene.updateMatrixWorld(true);

    let segCount = 0;
    const posAttr = lineGeom.getAttribute('position') as THREE.BufferAttribute;

    for (const part of parts) {
      if (!part.root.visible) continue;
      const parentId = part.explode.guideParentId;
      if (!parentId) continue;
      const parentPart = partMap.get(parentId);
      if (!parentPart || !parentPart.root.visible) continue;

      // Only draw guide line if this part actually displaced relative to its parent
      part.root.getWorldPosition(tmpWorldA);
      parentPart.root.getWorldPosition(tmpWorldB);
      const dist = tmpWorldA.distanceTo(tmpWorldB);
      if (dist < 0.25) continue;

      const idx = segCount * 6;
      linePositions[idx] = tmpWorldB.x;
      linePositions[idx + 1] = tmpWorldB.y;
      linePositions[idx + 2] = tmpWorldB.z;
      linePositions[idx + 3] = tmpWorldA.x;
      linePositions[idx + 4] = tmpWorldA.y;
      linePositions[idx + 5] = tmpWorldA.z;
      segCount++;
    }

    lineGeom.setDrawRange(0, segCount * 2);
    posAttr.needsUpdate = true;
    guideLines.computeLineDistances();
    guideLines.visible = segCount > 0;
  };

  return {
    setGlobalTarget: (t: number) => {
      globalTarget = THREE.MathUtils.clamp(t, 0, 1);
    },
    setGlobalInstant: (t: number) => {
      globalTarget = THREE.MathUtils.clamp(t, 0, 1);
      globalCurrent = globalTarget;
      applyTransforms();
    },
    getGlobalValue: () => globalCurrent,
    getGlobalTarget: () => globalTarget,
    setLocalAssemblyTarget: (assemblyId: AssemblyId, expanded: boolean) => {
      localTarget[assemblyId] = expanded ? 1 : 0;
    },
    toggleLocalAssembly: (assemblyId: AssemblyId) => {
      const next = localTarget[assemblyId] < 0.5;
      localTarget[assemblyId] = next ? 1 : 0;
      return next;
    },
    isLocalAssemblyExpanded: (assemblyId: AssemblyId) => localTarget[assemblyId] >= 0.5,
    resetAll: () => {
      globalTarget = 0;
      for (const a of ASSEMBLIES) {
        localTarget[a.id] = 0;
      }
    },
    update: (dt: number) => {
      const factor = 1 - Math.exp(-SMOOTH_SPEED * Math.min(dt, 0.1));
      let dirty = false;

      if (Math.abs(globalCurrent - globalTarget) > 0.0004) {
        globalCurrent += (globalTarget - globalCurrent) * factor;
        dirty = true;
      } else if (globalCurrent !== globalTarget) {
        globalCurrent = globalTarget;
        dirty = true;
      }

      for (const a of ASSEMBLIES) {
        const diff = localTarget[a.id] - localCurrent[a.id];
        if (Math.abs(diff) > 0.0004) {
          localCurrent[a.id] += diff * factor;
          dirty = true;
        } else if (localCurrent[a.id] !== localTarget[a.id]) {
          localCurrent[a.id] = localTarget[a.id];
          dirty = true;
        }
      }

      if (dirty || guideLines.visible) {
        applyTransforms();
      }
    },
    applyNow: applyTransforms,
    setGuideLinesVisible: (visible: boolean) => {
      guideLinesAllowed = visible;
      if (!visible) guideLines.visible = false;
      else applyTransforms();
    }
  };
}
