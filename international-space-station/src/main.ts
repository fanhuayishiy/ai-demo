import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { ASSEMBLIES } from './data/issCatalog';
import {
  AssemblyId,
  LightingMode,
  RegisteredPart,
  SolarAuditResult,
  SolarFullCycleAuditResult,
  SolarPanelAuditEntry,
  StationConfigMode
} from './data/types';
import {
  exportFullStationGlbBuffer,
  exportPartGlbBuffer,
  triggerGlbDownload
} from './export/glbExporter';
import { createPBRMaterialPack } from './materials/proceduralTextures';
import { buildROSAndVisiting } from './scene/builders/buildROSAndVisiting';
import { buildTrussAndPowerSystems } from './scene/builders/buildTrussAndMSS';
import { buildUSOSAndIntlLabs } from './scene/builders/buildUSOSAndIntlLabs';
import { createExplosionController } from './scene/explosionController';
import { HighlightManager } from './scene/highlightManager';
import { createSolarKinematicsController } from './scene/kinematicsAndAudit';
import { createOrbitalEnvironment } from './scene/orbitalEnvironment';
import './style.css';
import { AnnotationCollisionAudit, AnnotationOverlay } from './ui/annotationOverlay';
import { HudController, HudStateSnapshot } from './ui/hudController';

declare global {
  interface Window {
    __ISS_APP__: {
      getPartIds: () => string[];
      getActivePartCount: () => number;
      isPartVisible: (partId: string) => boolean;
      getPartPosition: (partId: string) => [number, number, number];
      selectPart: (partId: string, focus?: boolean) => void;
      setPartHidden: (partId: string, hidden: boolean) => void;
      toggleIsolate: (partId: string) => void;
      exitIsolation: () => void;
      setConfigMode: (mode: StationConfigMode) => void;
      setLightingMode: (mode: LightingMode) => void;
      setExplodeInstant: (value: number) => void;
      toggleLocalAssembly: (id: AssemblyId) => boolean;
      resetAssembly: () => void;
      setCameraView: (pos: [number, number, number], target: [number, number, number]) => void;
      focusPartInstant: (partId: string) => void;
      setPanelsCollapsed: (left: boolean, right: boolean) => void;
      setSunPhaseDeg: (deg: number) => void;
      auditSolarClearances: () => SolarAuditResult;
      auditSolarClearancesFullCycle: () => SolarFullCycleAuditResult;
      auditAnnotationsOverlap: () => AnnotationCollisionAudit;
      exportPartGlbBuffer: (partId: string) => Promise<ArrayBuffer>;
      exportFullGlbBuffer: () => Promise<ArrayBuffer>;
    };
  }
}

const DEFAULT_CAM_POS = new THREE.Vector3(88, 52, -98);
const DEFAULT_CAM_TARGET = new THREE.Vector3(0, 1, 5);

function bootstrap(): void {
  const viewportEl = document.getElementById('viewport-container')!;
  const annotationsEl = document.getElementById('annotations-layer')!;
  const hudRootEl = document.getElementById('hud-root')!;

  // =========================================================================
  // 1. Scene, Camera, Renderer, OrbitControls
  // =========================================================================
  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(
    42,
    window.innerWidth / window.innerHeight,
    0.2,
    12000
  );
  camera.position.copy(DEFAULT_CAM_POS);

  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    powerPreference: 'high-performance',
    preserveDrawingBuffer: true
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  viewportEl.appendChild(renderer.domElement);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.065;
  controls.minDistance = 4;
  controls.maxDistance = 320;
  controls.target.copy(DEFAULT_CAM_TARGET);
  controls.update();

  // =========================================================================
  // 2. Dual Lighting / LEO Environment + Procedural PBR Materials
  // =========================================================================
  const environment = createOrbitalEnvironment(scene, renderer);
  const mats = createPBRMaterialPack();

  // =========================================================================
  // 3. Build 1:1 Metric ISS (6 Major Assemblies, 45 Separable Components)
  // =========================================================================
  const stationRoot = new THREE.Group();
  stationRoot.name = 'International_Space_Station_1to1';
  scene.add(stationRoot);

  const parts: RegisteredPart[] = [];
  const partMap = new Map<string, RegisteredPart>();
  const solarAuditEntries: SolarPanelAuditEntry[] = [];

  const registerPart = (part: RegisteredPart) => {
    part.root.userData.partId = part.spec.id;
    for (const m of part.meshes) {
      m.userData.partId = part.spec.id;
    }
    parts.push(part);
    partMap.set(part.spec.id, part);
  };

  const trussHandles = buildTrussAndPowerSystems(
    stationRoot,
    mats,
    registerPart,
    solarAuditEntries
  );
  buildUSOSAndIntlLabs(stationRoot, mats, registerPart);
  buildROSAndVisiting(stationRoot, mats, registerPart, solarAuditEntries);

  // =========================================================================
  // 4. Subsystems: Kinematics, Explosion, Highlights, Annotations, HUD
  // =========================================================================
  const kinematics = createSolarKinematicsController(
    stationRoot,
    trussHandles,
    solarAuditEntries
  );
  const explosion = createExplosionController(scene, parts);
  const highlights = new HighlightManager(parts);

  // Application state
  let configMode: StationConfigMode = 'normal';
  let lightingMode: LightingMode = 'orbital';
  let selectedId: string | null = 'usos_destiny';
  let isolatedId: string | null = null;
  const userHiddenIds = new Set<string>();

  // Smooth camera transition state
  let camAnim: {
    active: boolean;
    targetPos: THREE.Vector3;
    targetLook: THREE.Vector3;
  } = {
    active: false,
    targetPos: DEFAULT_CAM_POS.clone(),
    targetLook: DEFAULT_CAM_TARGET.clone()
  };

  controls.addEventListener('start', () => {
    camAnim.active = false;
  });

  const applyVisibilities = () => {
    for (const part of parts) {
      const allowedByConfig = configMode === 'full' || !part.spec.rotationOnly;
      const hiddenByUser = userHiddenIds.has(part.spec.id);
      const allowedByIsolation = !isolatedId || isolatedId === part.spec.id;
      part.root.visible = allowedByConfig && !hiddenByUser && allowedByIsolation;
    }
    explosion.setGuideLinesVisible(!isolatedId);
  };

  const computeFocusFraming = (partId: string): { pos: THREE.Vector3; look: THREE.Vector3 } | null => {
    const part = partMap.get(partId);
    if (!part) return null;
    stationRoot.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(part.root);
    if (box.isEmpty()) return null;
    const center = box.getCenter(new THREE.Vector3());
    const size = box.getSize(new THREE.Vector3());
    const radius = Math.max(2.6, size.length() * 0.5);
    const dir = camera.position.clone().sub(controls.target).normalize();
    if (dir.lengthSq() < 0.01) dir.set(0.6, 0.4, -0.7).normalize();
    const dist = Math.min(140, Math.max(7.5, radius * 2.55));
    return {
      pos: center.clone().addScaledVector(dir, dist),
      look: center
    };
  };

  const focusPartSmooth = (partId: string) => {
    const frame = computeFocusFraming(partId);
    if (!frame) return;
    camAnim.targetPos.copy(frame.pos);
    camAnim.targetLook.copy(frame.look);
    camAnim.active = true;
  };

  const focusPartInstant = (partId: string) => {
    const frame = computeFocusFraming(partId);
    if (!frame) return;
    camAnim.active = false;
    camera.position.copy(frame.pos);
    controls.target.copy(frame.look);
    controls.update();
  };

  const resetCamera = () => {
    camAnim.targetPos.copy(DEFAULT_CAM_POS);
    camAnim.targetLook.copy(DEFAULT_CAM_TARGET);
    camAnim.active = true;
  };

  const annotations = new AnnotationOverlay(annotationsEl, parts, (partId) => {
    selectPart(partId, true);
  });

  const buildHudSnapshot = (): HudStateSnapshot => {
    const ang = kinematics.getAnglesDeg();
    const localExpanded = {} as Record<AssemblyId, boolean>;
    for (const a of ASSEMBLIES) {
      localExpanded[a.id] = explosion.isLocalAssemblyExpanded(a.id);
    }
    return {
      selectedId,
      isolatedId,
      configMode,
      lightingMode,
      autoSunTrack: kinematics.isAutoTrack(),
      annotationsEnabled: annotations.isEnabled(),
      explodePercent: Math.round(explosion.getGlobalValue() * 100),
      sunPhaseDeg: kinematics.getOrbitalPhaseDeg(),
      alphaDeg: ang.alphaDeg,
      betaDeg: ang.betaDeg,
      localExpanded,
      userHiddenIds
    };
  };

  const selectPart = (partId: string, shouldFocus = false) => {
    if (!partMap.has(partId)) return;
    selectedId = partId;
    highlights.setSelected(partId);
    annotations.setFocusState(selectedId, isolatedId);
    if (shouldFocus) focusPartSmooth(partId);
    hud.syncState(buildHudSnapshot());
  };

  const setConfigMode = (mode: StationConfigMode) => {
    configMode = mode;
    if (
      mode === 'normal' &&
      selectedId &&
      partMap.get(selectedId)?.spec.rotationOnly
    ) {
      selectedId = 'usos_harmony';
      highlights.setSelected(selectedId);
    }
    if (
      mode === 'normal' &&
      isolatedId &&
      partMap.get(isolatedId)?.spec.rotationOnly
    ) {
      isolatedId = null;
    }
    applyVisibilities();
    annotations.setFocusState(selectedId, isolatedId);
    hud.syncState(buildHudSnapshot());
    hud.showToast(
      mode === 'full'
        ? '已切换至「满载轮换构型」（新增天顶龙飞船 2 号与天底天鹅座货运飞船）'
        : '已切换至「常态在轨构型」（43 个核心分件）'
    );
  };

  const setLightingMode = (mode: LightingMode) => {
    lightingMode = mode;
    environment.setMode(mode);
    hud.syncState(buildHudSnapshot());
  };

  const toggleIsolate = (partId: string) => {
    if (!partMap.has(partId)) return;
    if (isolatedId === partId) {
      isolatedId = null;
      applyVisibilities();
      annotations.setFocusState(selectedId, isolatedId);
      hud.syncState(buildHudSnapshot());
      hud.showToast('已退出单件隔离视图');
      return;
    }
    // Ensure isolated part isn't user-hidden
    userHiddenIds.delete(partId);
    selectedId = partId;
    isolatedId = partId;
    highlights.setSelected(partId);
    applyVisibilities();
    annotations.setFocusState(selectedId, isolatedId);
    focusPartSmooth(partId);
    hud.syncState(buildHudSnapshot());
  };

  const exitIsolation = () => {
    if (!isolatedId) return;
    isolatedId = null;
    applyVisibilities();
    annotations.setFocusState(selectedId, isolatedId);
    hud.syncState(buildHudSnapshot());
    hud.showToast('已恢复全站视图');
  };

  const hud = new HudController(hudRootEl, parts, {
    onSelectPart: (partId, focus) => selectPart(partId, focus),
    onFocusPart: (partId) => focusPartSmooth(partId),
    onTogglePartVisibility: (partId) => {
      if (userHiddenIds.has(partId)) {
        userHiddenIds.delete(partId);
      } else {
        userHiddenIds.add(partId);
        if (isolatedId === partId) isolatedId = null;
      }
      applyVisibilities();
      hud.syncState(buildHudSnapshot());
    },
    onToggleIsolatePart: (partId) => toggleIsolate(partId),
    onExitIsolation: () => exitIsolation(),
    onToggleLocalAssembly: (assemblyId) => {
      const expanded = explosion.toggleLocalAssembly(assemblyId);
      hud.syncState(buildHudSnapshot());
      const aName = ASSEMBLIES.find((a) => a.id === assemblyId)?.shortNameZh ?? assemblyId;
      hud.showToast(
        expanded
          ? `局部展开「${aName}」（邻近对接航天器已自动让位）`
          : `已收拢「${aName}」`
      );
    },
    onSetGlobalExplode: (val) => {
      explosion.setGlobalTarget(val);
    },
    onResetAssembly: () => {
      explosion.resetAll();
      hud.syncState(buildHudSnapshot());
      hud.showToast('已全部复位至 0% 组装态');
    },
    onSetConfigMode: (mode) => setConfigMode(mode),
    onSetLightingMode: (mode) => setLightingMode(mode),
    onToggleAutoSunTrack: () => {
      kinematics.setAutoTrack(!kinematics.isAutoTrack());
      hud.syncState(buildHudSnapshot());
    },
    onManualSunPhase: (deg) => {
      kinematics.setAutoTrack(false);
      kinematics.setManualOrbitalPhaseDeg(deg, (sunDir) => environment.setSunDirection(sunDir));
      hud.syncState(buildHudSnapshot());
    },
    onToggleAnnotations: () => {
      annotations.setEnabled(!annotations.isEnabled());
      hud.syncState(buildHudSnapshot());
    },
    onResetCamera: () => resetCamera(),
    onExportFullGlb: async () => {
      hud.showToast('正在生成完整国际空间站 .GLB（已剥离临时高亮材质）...');
      try {
        const buf = await exportFullStationGlbBuffer(
          stationRoot,
          parts,
          configMode,
          highlights
        );
        triggerGlbDownload(buf, `ISS_1to1_${configMode}.glb`);
        hud.showToast(
          `完整空间站 .GLB 导出成功（${(buf.byteLength / 1024 / 1024).toFixed(2)} MB）`,
          'success'
        );
      } catch (err) {
        console.error(err);
        hud.showToast('导出完整 .GLB 失败，请查看控制台', 'warn');
      }
    },
    onExportPartGlb: async (partId) => {
      const part = partMap.get(partId);
      if (!part) return;
      hud.showToast(`正在导出单件「${part.spec.code}」.GLB...`);
      try {
        const buf = await exportPartGlbBuffer(part, highlights);
        triggerGlbDownload(buf, `ISS_${part.spec.id}.glb`);
        hud.showToast(
          `单件「${part.spec.code}」导出成功（${(buf.byteLength / 1024).toFixed(1)} KB）`,
          'success'
        );
      } catch (err) {
        console.error(err);
        hud.showToast('导出单件 .GLB 失败，请查看控制台', 'warn');
      }
    }
  });

  // Initial sync
  highlights.setSelected(selectedId);
  applyVisibilities();
  annotations.setFocusState(selectedId, isolatedId);
  hud.syncState(buildHudSnapshot());

  // =========================================================================
  // 5. Raycasting Pick & Hover on 3D Viewport
  // =========================================================================
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  let pointerDownPos = { x: 0, y: 0 };

  const resolvePartIdFromObject = (obj: THREE.Object3D | null): string | null => {
    let curr: THREE.Object3D | null = obj;
    while (curr) {
      if (typeof curr.userData?.partId === 'string') {
        return curr.userData.partId;
      }
      curr = curr.parent;
    }
    return null;
  };

  const pickPartAtEvent = (e: PointerEvent): string | null => {
    const rect = renderer.domElement.getBoundingClientRect();
    pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);

    const visibleMeshes: THREE.Object3D[] = [];
    for (const p of parts) {
      if (p.root.visible) visibleMeshes.push(p.root);
    }
    const hits = raycaster.intersectObjects(visibleMeshes, true);
    if (hits.length === 0) return null;
    return resolvePartIdFromObject(hits[0].object);
  };

  renderer.domElement.addEventListener('pointerdown', (e) => {
    pointerDownPos = { x: e.clientX, y: e.clientY };
  });

  renderer.domElement.addEventListener('pointerup', (e) => {
    const moved = Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y);
    if (moved > 5) return;
    const hitId = pickPartAtEvent(e);
    if (hitId) {
      selectPart(hitId, false);
    }
  });

  renderer.domElement.addEventListener('pointermove', (e) => {
    if (e.buttons !== 0) {
      highlights.setHovered(null);
      return;
    }
    const hitId = pickPartAtEvent(e);
    highlights.setHovered(hitId);
    renderer.domElement.style.cursor = hitId ? 'pointer' : 'grab';
  });

  // =========================================================================
  // 6. Keyboard Shortcuts (Space: Cycle 0% -> 45% -> 100% -> 0%, Esc: Exit Isolation)
  // =========================================================================
  window.addEventListener('keydown', (e) => {
    const tag = (e.target as HTMLElement | null)?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;

    if (e.code === 'Space') {
      e.preventDefault();
      const target = explosion.getGlobalTarget();
      if (target < 0.22) {
        explosion.setGlobalTarget(0.45);
      } else if (target < 0.72) {
        explosion.setGlobalTarget(1.0);
      } else {
        explosion.resetAll();
      }
      hud.syncState(buildHudSnapshot());
    } else if (e.code === 'Escape') {
      exitIsolation();
    }
  });

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  // =========================================================================
  // 7. Expose Verification & Automation API (`window.__ISS_APP__`)
  // =========================================================================
  window.__ISS_APP__ = {
    getPartIds: () => parts.map((p) => p.spec.id),
    getActivePartCount: () => parts.filter((p) => p.root.visible).length,
    isPartVisible: (partId) => Boolean(partMap.get(partId)?.root.visible),
    getPartPosition: (partId) => {
      const p = partMap.get(partId);
      if (!p) return [0, 0, 0];
      const v = p.root.getWorldPosition(new THREE.Vector3());
      return [Number(v.x.toFixed(3)), Number(v.y.toFixed(3)), Number(v.z.toFixed(3))];
    },
    selectPart: (partId, focus = false) => selectPart(partId, focus),
    setPartHidden: (partId, hidden) => {
      if (hidden) userHiddenIds.add(partId);
      else userHiddenIds.delete(partId);
      applyVisibilities();
      hud.syncState(buildHudSnapshot());
    },
    toggleIsolate: (partId) => toggleIsolate(partId),
    exitIsolation: () => exitIsolation(),
    setConfigMode: (mode) => setConfigMode(mode),
    setLightingMode: (mode) => setLightingMode(mode),
    setExplodeInstant: (value) => {
      explosion.setGlobalInstant(value);
      hud.syncState(buildHudSnapshot());
    },
    toggleLocalAssembly: (id) => {
      const next = explosion.toggleLocalAssembly(id);
      hud.syncState(buildHudSnapshot());
      return next;
    },
    resetAssembly: () => {
      explosion.resetAll();
      explosion.setGlobalInstant(0);
      hud.syncState(buildHudSnapshot());
    },
    setCameraView: (pos, target) => {
      camAnim.active = false;
      camera.position.set(pos[0], pos[1], pos[2]);
      controls.target.set(target[0], target[1], target[2]);
      controls.update();
    },
    focusPartInstant: (partId) => focusPartInstant(partId),
    setPanelsCollapsed: (left, right) => hud.setPanelsCollapsed(left, right),
    setSunPhaseDeg: (deg) => {
      kinematics.setAutoTrack(false);
      kinematics.setManualOrbitalPhaseDeg(deg, (sunDir) => environment.setSunDirection(sunDir));
      hud.syncState(buildHudSnapshot());
    },
    auditSolarClearances: () =>
      kinematics.auditSolarClearances({
        explode: explosion.getGlobalValue(),
        configMode
      }),
    auditSolarClearancesFullCycle: () =>
      kinematics.auditSolarClearancesFullCycle({
        setInstantExplode: (v) => explosion.setGlobalInstant(v),
        getExplode: () => explosion.getGlobalValue(),
        setConfigMode: (m) => {
          configMode = m;
          applyVisibilities();
        },
        getConfigMode: () => configMode
      }),
    auditAnnotationsOverlap: () => annotations.auditCollisions(),
    exportPartGlbBuffer: (partId) => {
      const p = partMap.get(partId);
      if (!p) throw new Error(`Unknown partId: ${partId}`);
      return exportPartGlbBuffer(p, highlights);
    },
    exportFullGlbBuffer: () =>
      exportFullStationGlbBuffer(stationRoot, parts, configMode, highlights)
  };

  // =========================================================================
  // 8. Main Animation Loop
  // =========================================================================
  let prevTime = performance.now();

  const animate = (now: number) => {
    requestAnimationFrame(animate);
    const dt = Math.min(0.05, (now - prevTime) / 1000);
    prevTime = now;

    // Smooth camera focus interpolation
    if (camAnim.active) {
      const k = 1 - Math.exp(-6.5 * dt);
      camera.position.lerp(camAnim.targetPos, k);
      controls.target.lerp(camAnim.targetLook, k);
      if (
        camera.position.distanceTo(camAnim.targetPos) < 0.08 &&
        controls.target.distanceTo(camAnim.targetLook) < 0.08
      ) {
        camAnim.active = false;
      }
    }

    controls.update();
    environment.update(dt);
    kinematics.update(dt, (sunDir) => environment.setSunDirection(sunDir));
    explosion.update(dt);

    const ang = kinematics.getAnglesDeg();
    const anyLocal = ASSEMBLIES.some((a) => explosion.isLocalAssemblyExpanded(a.id));
    hud.updateLiveTelemetry(
      explosion.getGlobalValue() * 100,
      ang.alphaDeg,
      ang.betaDeg,
      kinematics.getOrbitalPhaseDeg(),
      anyLocal
    );

    renderer.render(scene, camera);
    annotations.update(camera, explosion.getGlobalValue());
  };

  requestAnimationFrame(animate);
}

bootstrap();
