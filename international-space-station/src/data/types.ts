import * as THREE from 'three';

export type AssemblyId =
  | 'truss_mss'
  | 'power_thermal'
  | 'usos'
  | 'intl_labs'
  | 'ros'
  | 'visiting';

export type AgencyId =
  | 'NASA'
  | 'ESA'
  | 'JAXA'
  | 'CSA'
  | 'ROSCOSMOS'
  | 'SPACEX'
  | 'NG'
  | 'NANORACKS'
  | 'BIGELOW';

export type StationConfigMode = 'normal' | 'full';
export type LightingMode = 'orbital' | 'studio';

export interface AssemblyMeta {
  id: AssemblyId;
  nameZh: string;
  nameEn: string;
  shortNameZh: string;
  accentColor: string;
  descriptionZh: string;
}

export interface PartSpec {
  id: string;
  assemblyId: AssemblyId;
  nameZh: string;
  nameEn: string;
  code: string;
  agency: AgencyId;
  agencyLabelZh: string;
  launchYear: string;
  dimensions: string;
  mass: string;
  volumeOrPower: string;
  volumeOrPowerLabel: string;
  summaryZh: string;
  highlightsZh: string[];
  /** Present only in 'full' (满载轮换) configuration mode */
  rotationOnly?: boolean;
  /** Default 3D annotation priority (higher = kept first when avoiding overlap) */
  annotationPriority?: number;
  /** Whether to show a 3D label for this part in default overview */
  featuredAnnotation?: boolean;
}

export interface ExplodeSpec {
  /** Stage 1 (0 -> 45%): major assembly / truss / vehicle separation offset in meters */
  stage1Offset: THREE.Vector3;
  /** Stage 2 (45 -> 100%): fine component disassembly offset in meters (added on top of stage 1) */
  stage2Offset: THREE.Vector3;
  /** Local-assembly-only offset when this part's assembly is locally expanded (0 -> 1) */
  localOffset: THREE.Vector3;
  /** Optional neighbor-yield offsets triggered when ANOTHER assembly is locally expanded */
  yieldFromAssemblies?: Partial<Record<AssemblyId, THREE.Vector3>>;
  /** World-space origin point for axial guide line in assembled state (computed dynamically from parent or anchor) */
  guideParentId?: string;
  /** Local anchor on this part for guide line & annotation */
  anchorLocal?: THREE.Vector3;
  /** If true, offsets are applied in parent's local frame (e.g. inside SARJ pivot) */
  inParentFrame?: boolean;
}

export interface RegisteredPart {
  spec: PartSpec;
  root: THREE.Group;
  basePosition: THREE.Vector3;
  explode: ExplodeSpec;
  meshes: THREE.Mesh[];
  /** Custom sub-animations during Stage 2 / local explode (e.g. Dragon #2 trunk or EATCS L/R split) */
  onExplodeUpdate?: (
    stage1: number,
    stage2: number,
    localAmount: number,
    localMap: Record<AssemblyId, number>
  ) => void;
  /** Annotation anchor offset in part's local space */
  annotationOffset: THREE.Vector3;
}

export interface SolarPanelAuditEntry {
  id: string;
  label: string;
  kind: 'saw' | 'irosa' | 'spacecraft_solar' | 'radiator' | 'truss_core';
  groupKey: string;
  mesh: THREE.Mesh;
}

export interface SolarOverlapRecord {
  a: string;
  b: string;
  alphaDeg: number;
  betaDeg: number;
  explode: number;
  configMode: StationConfigMode;
}

export interface SolarAuditResult {
  checkedPanels: number;
  checkedPairs: number;
  overlaps: SolarOverlapRecord[];
}

export interface SolarFullCycleAuditResult {
  totalStatesTested: number;
  totalPairsChecked: number;
  overlaps: SolarOverlapRecord[];
}
