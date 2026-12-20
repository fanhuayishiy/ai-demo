import * as THREE from 'three';
import { OBB } from 'three/examples/jsm/math/OBB.js';
import {
  SolarAuditResult,
  SolarFullCycleAuditResult,
  SolarOverlapRecord,
  SolarPanelAuditEntry,
  StationConfigMode
} from '../data/types';
import { TrussKinematicsHandles } from './builders/buildTrussAndMSS';

export interface SolarKinematicsController {
  /** Set SARJ Alpha (radians) & BGA Beta (radians) directly */
  setAngles: (alphaRad: number, betaRad: number) => void;
  /** Compute exact SARJ Alpha & BGA Beta to aim active +Z solar blankets straight at `sunDir` */
  trackSunVector: (sunDir: THREE.Vector3) => { alphaRad: number; betaRad: number };
  /** Current angles in degrees for HUD readout */
  getAnglesDeg: () => { alphaDeg: number; betaDeg: number };
  /** Animate continuous orbital sun-tracking cycle when autoTrack is enabled */
  update: (dt: number, onSunDirChange: (dir: THREE.Vector3) => void) => void;
  setAutoTrack: (enabled: boolean) => void;
  isAutoTrack: () => boolean;
  setManualOrbitalPhaseDeg: (phaseDeg: number, onSunDirChange: (dir: THREE.Vector3) => void) => void;
  getOrbitalPhaseDeg: () => number;
  /** Audit current pose for any 3D OBB interference across all solar panels & radiators */
  auditSolarClearances: (meta?: {
    explode?: number;
    configMode?: StationConfigMode;
  }) => SolarAuditResult;
  /** Exhaustive full-cycle audit across SARJ 0..330°, BGA -45..+45°, explode 0%/45%/100%, and normal/full configs */
  auditSolarClearancesFullCycle: (helpers: {
    setInstantExplode: (val: number) => void;
    getExplode: () => number;
    setConfigMode: (mode: StationConfigMode) => void;
    getConfigMode: () => StationConfigMode;
  }) => SolarFullCycleAuditResult;
}

function isObjectEffectivelyVisible(obj: THREE.Object3D): boolean {
  let curr: THREE.Object3D | null = obj;
  while (curr) {
    if (!curr.visible) return false;
    curr = curr.parent;
  }
  return true;
}

/**
 * Computes an exact world-space 3D Oriented Bounding Box (OBB) for a Mesh.
 */
function buildMeshWorldOBB(mesh: THREE.Mesh): OBB {
  const geom = mesh.geometry;
  if (!geom.boundingBox) {
    geom.computeBoundingBox();
  }
  const obb = new OBB();
  obb.fromBox3(geom.boundingBox!);
  obb.applyMatrix4(mesh.matrixWorld);
  return obb;
}

export function createSolarKinematicsController(
  stationRoot: THREE.Group,
  handles: TrussKinematicsHandles,
  auditEntries: SolarPanelAuditEntry[]
): SolarKinematicsController {
  let currentAlpha = 0;
  let currentBeta = 0;
  let autoTrack = false;
  // Default hero orbital phase so Sun shines from forward-starboard-zenith (0.56, 0.52, -0.64)
  let orbitalPhaseRad = THREE.MathUtils.degToRad(39);
  const orbitalBetaAngleRad = THREE.MathUtils.degToRad(34);

  const computeSunDirFromPhase = (phaseRad: number): THREE.Vector3 => {
    // Orbital Sun sweeps around Y-Z orbital plane while maintaining solar Beta angle along +X
    const sx = Math.sin(orbitalBetaAngleRad);
    const cosB = Math.cos(orbitalBetaAngleRad);
    const sy = Math.sin(phaseRad) * cosB;
    const sz = -Math.cos(phaseRad) * cosB;
    return new THREE.Vector3(sx, sy, sz).normalize();
  };

  const applyAnglesToScene = (alphaRad: number, betaRad: number) => {
    currentAlpha = alphaRad;
    currentBeta = betaRad;

    // 1. SARJ Alpha rotates outboard truss assemblies (P4/P5/P6 and S4/S5/S6) around X axis
    handles.portSarjPivot.rotation.x = alphaRad;
    handles.stbdSarjPivot.rotation.x = alphaRad;

    // 2. BGA Beta rotates each SAW pair + its 10°-canted iROSA around its mast axis (local Y)
    for (const bga of handles.bgaPivots) {
      bga.rotation.y = betaRad;
    }

    // 3. TRRJ rotates P1/S1 EATCS white radiators gently edge-on to Sun around Z (bounded ±28° to maintain clean hub clearance)
    const trrjAngle = Math.sin(alphaRad) * THREE.MathUtils.degToRad(24);
    for (const p of handles.eatcsPortPivots) {
      p.rotation.z = trrjAngle;
    }
    for (const s of handles.eatcsStbdPivots) {
      s.rotation.z = -trrjAngle;
    }
  };

  const trackSunVector = (sunDir: THREE.Vector3) => {
    const unit = sunDir.clone().normalize();
    // Exact analytical inverse kinematics proved in design:
    // n_world = R_x(alpha) * R_y(beta) * (0,0,1) = (sin(beta), -sin(alpha)*cos(beta), cos(alpha)*cos(beta))
    const beta = Math.asin(THREE.MathUtils.clamp(unit.x, -0.96, 0.96));
    const alpha = Math.atan2(-unit.y, unit.z);
    applyAnglesToScene(alpha, beta);
    return { alphaRad: alpha, betaRad: beta };
  };

  // Initialize to hero sunlit angle immediately
  trackSunVector(computeSunDirFromPhase(orbitalPhaseRad));

  const auditSolarClearances = (meta?: {
    explode?: number;
    configMode?: StationConfigMode;
  }): SolarAuditResult => {
    stationRoot.updateMatrixWorld(true);

    const activeEntries = auditEntries.filter((e) => isObjectEffectivelyVisible(e.mesh));
    const obbs = activeEntries.map((e) => ({
      entry: e,
      obb: buildMeshWorldOBB(e.mesh)
    }));

    const overlaps: SolarOverlapRecord[] = [];
    let checkedPairs = 0;

    const alphaDeg = Math.round(THREE.MathUtils.radToDeg(currentAlpha));
    const betaDeg = Math.round(THREE.MathUtils.radToDeg(currentBeta));
    const explode = meta?.explode ?? 0;
    const configMode = meta?.configMode ?? 'normal';

    for (let i = 0; i < obbs.length; i++) {
      for (let j = i + 1; j < obbs.length; j++) {
        const A = obbs[i];
        const B = obbs[j];

        // At least one of the two must be a solar panel (SAW, iROSA, or spacecraft solar wing)
        const aIsSolar = A.entry.kind !== 'radiator' && A.entry.kind !== 'truss_core';
        const bIsSolar = B.entry.kind !== 'radiator' && B.entry.kind !== 'truss_core';
        if (!aIsSolar && !bIsSolar) continue;

        checkedPairs++;
        if (A.obb.intersectsOBB(B.obb, -1e-4)) {
          overlaps.push({
            a: A.entry.id,
            b: B.entry.id,
            alphaDeg,
            betaDeg,
            explode,
            configMode
          });
        }
      }
    }

    const solarCount = activeEntries.filter(
      (e) => e.kind !== 'radiator' && e.kind !== 'truss_core'
    ).length;

    return {
      checkedPanels: solarCount,
      checkedPairs,
      overlaps
    };
  };

  const auditSolarClearancesFullCycle = (helpers: {
    setInstantExplode: (val: number) => void;
    getExplode: () => number;
    setConfigMode: (mode: StationConfigMode) => void;
    getConfigMode: () => StationConfigMode;
  }): SolarFullCycleAuditResult => {
    const savedAlpha = currentAlpha;
    const savedBeta = currentBeta;
    const savedExplode = helpers.getExplode();
    const savedMode = helpers.getConfigMode();

    const allOverlaps: SolarOverlapRecord[] = [];
    let totalStatesTested = 0;
    let totalPairsChecked = 0;

    const modes: StationConfigMode[] = ['normal', 'full'];
    const explodeLevels = [0, 0.45, 1.0];
    const alphaStepsDeg = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330];
    const betaStepsDeg = [-45, 0, 45];

    try {
      for (const mode of modes) {
        helpers.setConfigMode(mode);
        for (const exp of explodeLevels) {
          helpers.setInstantExplode(exp);
          for (const aDeg of alphaStepsDeg) {
            for (const bDeg of betaStepsDeg) {
              applyAnglesToScene(
                THREE.MathUtils.degToRad(aDeg),
                THREE.MathUtils.degToRad(bDeg)
              );
              const res = auditSolarClearances({ explode: exp, configMode: mode });
              totalStatesTested++;
              totalPairsChecked += res.checkedPairs;
              if (res.overlaps.length > 0) {
                allOverlaps.push(...res.overlaps);
              }
            }
          }
        }
      }
    } finally {
      helpers.setConfigMode(savedMode);
      helpers.setInstantExplode(savedExplode);
      applyAnglesToScene(savedAlpha, savedBeta);
      stationRoot.updateMatrixWorld(true);
    }

    return {
      totalStatesTested,
      totalPairsChecked,
      overlaps: allOverlaps
    };
  };

  return {
    setAngles: applyAnglesToScene,
    trackSunVector,
    getAnglesDeg: () => ({
      alphaDeg: Math.round(((THREE.MathUtils.radToDeg(currentAlpha) % 360) + 360) % 360),
      betaDeg: Math.round(THREE.MathUtils.radToDeg(currentBeta))
    }),
    update: (dt: number, onSunDirChange: (dir: THREE.Vector3) => void) => {
      if (!autoTrack) return;
      orbitalPhaseRad = (orbitalPhaseRad + dt * 0.32) % (Math.PI * 2);
      const sunDir = computeSunDirFromPhase(orbitalPhaseRad);
      trackSunVector(sunDir);
      onSunDirChange(sunDir);
    },
    setAutoTrack: (enabled: boolean) => {
      autoTrack = enabled;
    },
    isAutoTrack: () => autoTrack,
    setManualOrbitalPhaseDeg: (phaseDeg: number, onSunDirChange: (dir: THREE.Vector3) => void) => {
      orbitalPhaseRad = THREE.MathUtils.degToRad(phaseDeg);
      const sunDir = computeSunDirFromPhase(orbitalPhaseRad);
      trackSunVector(sunDir);
      onSunDirChange(sunDir);
    },
    getOrbitalPhaseDeg: () =>
      Math.round(((THREE.MathUtils.radToDeg(orbitalPhaseRad) % 360) + 360) % 360),
    auditSolarClearances,
    auditSolarClearancesFullCycle
  };
}
