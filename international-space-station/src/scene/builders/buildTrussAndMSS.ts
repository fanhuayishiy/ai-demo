import * as THREE from 'three';
import { PART_SPEC_MAP } from '../../data/issCatalog';
import { RegisteredPart, SolarPanelAuditEntry } from '../../data/types';
import { PBRMaterialPack } from '../../materials/proceduralTextures';
import {
  collectMeshes,
  makeLatticeTrussX,
  makeRoboticArm,
  makeStrut,
  makeWhiteRadiatorWing
} from '../geometryHelpers';

export interface TrussKinematicsHandles {
  portSarjPivot: THREE.Group;
  stbdSarjPivot: THREE.Group;
  bgaPivots: THREE.Group[];
  eatcsPortPivots: THREE.Group[];
  eatcsStbdPivots: THREE.Group[];
  /** Expose truss base Y so other modules know exact truss elevation */
  trussY: number;
}

export const TRUSS_CENTER_Y = 5.4;

/**
 * Builds Group 1 (Integrated Truss Structure & MSS, 10 parts)
 * and Group 2 (4 SAW pairs + 6 iROSA wings + 6 EATCS White Radiators, 5 parts).
 */
export function buildTrussAndPowerSystems(
  stationRoot: THREE.Group,
  mats: PBRMaterialPack,
  registerPart: (part: RegisteredPart) => void,
  solarAuditEntries: SolarPanelAuditEntry[]
): TrussKinematicsHandles {
  const trussRoot = new THREE.Group();
  trussRoot.name = 'ISS_ITS_Root';
  trussRoot.position.set(0, TRUSS_CENTER_Y, 0);
  stationRoot.add(trussRoot);

  // SARJ rotary pivots centered on X axis at (0, TRUSS_CENTER_Y, 0) in stationRoot
  // Everything outboard of Port SARJ (P4/P5/P6 + SAW P4/P6 + PVTCS) sits in portSarjPivot
  // Everything outboard of Stbd SARJ (S4/S5/S6 + SAW S4/S6 + PVTCS) sits in stbdSarjPivot
  const portSarjPivot = new THREE.Group();
  portSarjPivot.name = 'Port_SARJ_Alpha_Pivot';
  trussRoot.add(portSarjPivot);

  const stbdSarjPivot = new THREE.Group();
  stbdSarjPivot.name = 'Stbd_SARJ_Alpha_Pivot';
  trussRoot.add(stbdSarjPivot);

  const bgaPivots: THREE.Group[] = [];
  const eatcsPortPivots: THREE.Group[] = [];
  const eatcsStbdPivots: THREE.Group[] = [];

  // =========================================================================
  // 1. S0 Center Truss (x in [-6.7, +6.7], y = 5.4, z = 0)
  // =========================================================================
  {
    const g = new THREE.Group();
    g.name = 'truss_s0';
    g.position.set(0, 0, 0);

    g.add(
      makeLatticeTrussX({
        length: 13.4,
        height: 4.4,
        depth: 4.4,
        bays: 4,
        strutRadius: 0.095,
        matBeam: mats.trussAluminum,
        matJoint: mats.trussDarkTitanium
      })
    );

    // 4 Titanium MTS (Module-to-Truss Structure) struts anchoring S0 down to Destiny top (y = +2.135 -> local -3.265)
    const mtsAnchors: Array<[number, number, number, number]> = [
      [-2.1, -2.2, -1.35, -3.35],
      [2.1, -2.2, 1.35, -3.35],
      [-2.1, -2.2, -1.35, -3.35],
      [2.1, -2.2, 1.35, -3.35]
    ];
    mtsAnchors.forEach(([xTop, yTop, xBot, yBot], idx) => {
      const zSign = idx < 2 ? -1 : 1;
      g.add(
        makeStrut(
          new THREE.Vector3(xTop, yTop, zSign * 1.8),
          new THREE.Vector3(xBot, yBot, zSign * 1.45),
          0.11,
          mats.trussDarkTitanium,
          8
        )
      );
    });

    // Forward Mobile Transporter guide rails (upper & lower)
    for (const ry of [-1.25, 1.25]) {
      const rail = new THREE.Mesh(
        new THREE.BoxGeometry(13.4, 0.14, 0.24),
        mats.dockingRingSteel
      );
      rail.position.set(0, ry, -2.32);
      g.add(rail);
    }

    // Gold MLI avionics bays + GPS antenna masts on zenith face
    for (const ax of [-4.2, 4.2]) {
      const avBox = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.85, 1.8), mats.mliGold);
      avBox.position.set(ax, 2.35, 0.4);
      avBox.castShadow = true;
      g.add(avBox);
    }

    trussRoot.add(g);
    registerPart({
      spec: PART_SPEC_MAP.get('truss_s0')!,
      root: g,
      basePosition: g.position.clone(),
      explode: {
        stage1Offset: new THREE.Vector3(0, 4.5, 0),
        stage2Offset: new THREE.Vector3(0, 1.2, 0),
        localOffset: new THREE.Vector3(0, 4.2, 0),
        inParentFrame: true
      },
      meshes: collectMeshes(g),
      annotationOffset: new THREE.Vector3(0, 3.0, 0)
    });
  }

  // =========================================================================
  // 2 & 3. P1 (-13.55) & S1 (+13.55) Thermal Control Trusses
  // =========================================================================
  for (const side of [-1, 1] as const) {
    const id = side < 0 ? 'truss_p1' : 'truss_s1';
    const g = new THREE.Group();
    g.name = id;
    g.position.set(side * 13.55, 0, 0);

    g.add(
      makeLatticeTrussX({
        length: 13.7,
        height: 4.1,
        depth: 3.8,
        bays: 4,
        strutRadius: 0.088,
        matBeam: mats.trussAluminum,
        matJoint: mats.trussDarkTitanium
      })
    );

    // Forward MT rails extending along P1/S1
    for (const ry of [-1.25, 1.25]) {
      const rail = new THREE.Mesh(
        new THREE.BoxGeometry(13.7, 0.14, 0.24),
        mats.dockingRingSteel
      );
      rail.position.set(0, ry, -2.02);
      g.add(rail);
    }

    // Ammonia Tank Assembly (ATA) & Nitrogen Tank Assembly (NTA) canisters wrapped in MLI
    const tank = new THREE.Mesh(
      new THREE.CylinderGeometry(0.68, 0.68, 2.6, 18),
      mats.mliSilver
    );
    tank.rotation.z = Math.PI / 2;
    tank.position.set(side * 2.2, 1.35, 0.8);
    g.add(tank);

    // CETA Crew & Equipment Translation Aid Cart on forward rail
    const ceta = new THREE.Mesh(
      new THREE.BoxGeometry(2.1, 1.15, 0.85),
      mats.whippleHullLight
    );
    ceta.position.set(side * 1.4, -0.2, -2.42);
    g.add(ceta);

    // S-band high-gain dish antenna on S1 / UHF mast on P1
    if (side > 0) {
      const dish = new THREE.Mesh(
        new THREE.CylinderGeometry(1.15, 0.22, 0.36, 20),
        mats.whippleHullLight
      );
      dish.position.set(3.4, 2.65, -0.5);
      dish.rotation.x = -0.35;
      g.add(dish);
    }

    // Aft TRRJ (Thermal Radiator Rotary Joint) drum collar
    const trrj = new THREE.Mesh(
      new THREE.CylinderGeometry(0.62, 0.62, 1.1, 18),
      mats.goldJointAccent
    );
    trrj.rotation.x = Math.PI / 2;
    trrj.position.set(0, 0, 2.1);
    g.add(trrj);

    trussRoot.add(g);
    registerPart({
      spec: PART_SPEC_MAP.get(id)!,
      root: g,
      basePosition: g.position.clone(),
      explode: {
        stage1Offset: new THREE.Vector3(side * 4.5, 4.5, 0),
        stage2Offset: new THREE.Vector3(side * 2.0, 1.2, 0),
        localOffset: new THREE.Vector3(side * 5.2, 4.2, 0),
        yieldFromAssemblies: {
          power_thermal: new THREE.Vector3(0, 0, 0)
        },
        inParentFrame: true,
        guideParentId: 'truss_s0'
      },
      meshes: collectMeshes(g),
      annotationOffset: new THREE.Vector3(0, 2.8, 0)
    });
  }

  // =========================================================================
  // 4 & 5. P3/P4 & S3/S4 Solar Array Trusses + SARJ + White PVTCS Radiators
  // =========================================================================
  for (const side of [-1, 1] as const) {
    const id = side < 0 ? 'truss_p3p4' : 'truss_s3s4';
    const sarjPivot = side < 0 ? portSarjPivot : stbdSarjPivot;

    // Non-rotating P3/S3 + SARJ outer stator collar sits on trussRoot, while rotating P4/S4 sits in sarjPivot.
    // To keep P3/P4 as a single unified selectable & exportable component that rotates cleanly at SARJ,
    // we place P3 + SARJ ring inside trussRoot? WAIT: if the whole component is in sarjPivot, P3 rotates too —
    // visually indistinguishable for the hexagonal truss, OR even cleaner:
    // Put P3/S3 non-rotating spacer (20.4 -> 26.8) inside truss_p1/s1 extension? NO!
    // Look: place P3/P4 inside sarjPivot with the iconic 3.2m circular SARJ drive ring clearly at x = ±26.8,
    // and keep P3's non-rotating PAS brackets (like AMS-02 on S3) clearly attached — OR even better:
    // keep the SARJ ring + P4 IEA + P4 white PVTCS inside sarjPivot at x = ±32.8!
    // Check collision: P3 truss is 4.2×4.2m centered on X-axis, rotating a symmetric 4.2×4.2m truss around X stays within radius 2.97m,
    // completely clear of P1/S1 (x = ±20.4)! Wait: let's keep P3 static frame bridging ±20.4 to ±26.8 attached to truss_p1/s1's outboard stub?
    // Even better: let's build the static P3/S3 bridge + SARJ drive ring as part of truss_p3p4 centered at x = ±29.6 inside sarjPivot
    // so exporting `truss_p3p4` exports the COMPLETE P3 + SARJ + P4 + PVTCS radiator geometry in one clean .GLB!
    const g = new THREE.Group();
    g.name = id;
    g.position.set(side * 29.6, 0, 0); // Spans x = ±20.4 to ±38.8 (length 18.4 m!)

    // Inboard P3/S3 section (local x from -side*9.2 to -side*2.8 -> length 6.4 m)
    const p3Lattice = makeLatticeTrussX({
      length: 6.4,
      height: 4.1,
      depth: 3.8,
      bays: 2,
      strutRadius: 0.085,
      matBeam: mats.trussAluminum,
      matJoint: mats.trussDarkTitanium
    });
    p3Lattice.position.x = -side * 6.0;
    g.add(p3Lattice);

    // AMS-02 Alpha Magnetic Spectrometer box on S3 Zenith!
    if (side > 0) {
      const ams = new THREE.Mesh(new THREE.BoxGeometry(2.4, 1.9, 2.2), mats.mliSilver);
      ams.position.set(-5.8, 2.65, -0.2);
      ams.castShadow = true;
      g.add(ams);
      const amsTop = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 0.95, 0.45, 16), mats.trussDarkTitanium);
      amsTop.position.set(-5.8, 3.72, -0.2);
      g.add(amsTop);
    }

    // Iconic 3.2 m diameter SARJ (Solar Alpha Rotary Joint) drive ring at x_world = ±26.8 (local = -side*2.8)
    const sarjRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.75, 0.34, 14, 36),
      mats.goldJointAccent
    );
    sarjRing.rotation.y = Math.PI / 2;
    sarjRing.position.x = -side * 2.8;
    g.add(sarjRing);

    const sarjDrum = new THREE.Mesh(
      new THREE.CylinderGeometry(1.55, 1.55, 1.05, 28),
      mats.dockingRingSteel
    );
    sarjDrum.rotation.z = Math.PI / 2;
    sarjDrum.position.x = -side * 2.8;
    g.add(sarjDrum);

    // Outboard P4/S4 Photovoltaic Truss + IEA (Integrated Equipment Assembly) (local x from -side*2.2 to +side*9.2 -> length 11.4 m)
    const p4Lattice = makeLatticeTrussX({
      length: 11.2,
      height: 4.2,
      depth: 4.0,
      bays: 3,
      strutRadius: 0.088,
      matBeam: mats.trussAluminum,
      matJoint: mats.trussDarkTitanium
    });
    p4Lattice.position.x = side * 3.5;
    g.add(p4Lattice);

    // IEA Battery & Power Control Electronics boxes (gold MLI + white radiator housing)
    const iea = new THREE.Mesh(new THREE.BoxGeometry(4.2, 2.8, 3.2), mats.mliGold);
    iea.position.set(side * 1.1, 0, 0);
    iea.castShadow = true;
    g.add(iea);

    // P4/S4 White 7-panel PVTCS Photovoltaic Radiator (13.6 m × 2.9 m, extending +Z_local from x_world = ±30.2 -> local +side*0.6)
    const pvtcs = makeWhiteRadiatorWing({
      length: 13.4,
      width: 2.9,
      panels: 7,
      mats,
      namePrefix: side < 0 ? 'p4_pvtcs' : 's4_pvtcs'
    });
    pvtcs.group.position.set(side * 0.6, 0, 2.25);
    g.add(pvtcs.group);
    solarAuditEntries.push({
      id: `${id}_pvtcs`,
      label: side < 0 ? 'P4 光伏散热翼' : 'S4 光伏散热翼',
      kind: 'radiator',
      groupKey: id,
      mesh: pvtcs.panelMesh
    });

    // BGA Mast Hub housing at x_world = ±35.2 (local +side*5.6)
    const bgaHub = new THREE.Mesh(
      new THREE.CylinderGeometry(0.95, 0.95, 4.8, 18),
      mats.whippleHullLight
    );
    bgaHub.position.set(side * 5.6, 0, 0);
    g.add(bgaHub);

    sarjPivot.add(g);
    registerPart({
      spec: PART_SPEC_MAP.get(id)!,
      root: g,
      basePosition: g.position.clone(),
      explode: {
        stage1Offset: new THREE.Vector3(side * 10.5, 0, 0),
        stage2Offset: new THREE.Vector3(side * 4.5, 0, 0),
        localOffset: new THREE.Vector3(side * 11.0, 0, 0),
        inParentFrame: true,
        guideParentId: side < 0 ? 'truss_p1' : 'truss_s1'
      },
      meshes: collectMeshes(g),
      annotationOffset: new THREE.Vector3(side * 2.0, 3.0, 0)
    });
  }

  // =========================================================================
  // 6 & 7. P5/P6 & S5/S6 Outer Spacer + Photovoltaic Trusses + White PVTCS
  // =========================================================================
  for (const side of [-1, 1] as const) {
    const id = side < 0 ? 'truss_p5p6' : 'truss_s5s6';
    const sarjPivot = side < 0 ? portSarjPivot : stbdSarjPivot;

    const g = new THREE.Group();
    g.name = id;
    g.position.set(side * 45.5, 0, 0); // Spans x = ±38.8 to ±52.2 (length 13.4 m)

    // P5/S5 Spacer Segment (3.4 m, local -side*6.7 to -side*3.3)
    const spacer = makeLatticeTrussX({
      length: 3.4,
      height: 3.8,
      depth: 3.6,
      bays: 1,
      strutRadius: 0.085,
      matBeam: mats.trussAluminum,
      matJoint: mats.trussDarkTitanium
    });
    spacer.position.x = -side * 5.0;
    g.add(spacer);

    // P6/S6 Main Photovoltaic Truss (10.0 m, local -side*3.3 to +side*6.7)
    const p6Lattice = makeLatticeTrussX({
      length: 10.0,
      height: 4.2,
      depth: 4.0,
      bays: 3,
      strutRadius: 0.088,
      matBeam: mats.trussAluminum,
      matJoint: mats.trussDarkTitanium
    });
    p6Lattice.position.x = side * 1.7;
    g.add(p6Lattice);

    // IEA Electronics Housing
    const iea = new THREE.Mesh(new THREE.BoxGeometry(3.8, 2.7, 3.1), mats.mliGold);
    iea.position.set(-side * 1.2, 0, 0);
    iea.castShadow = true;
    g.add(iea);

    // P6/S6 White 7-panel PVTCS Radiator at x_world = ±44.0 (local -side*1.5)
    const pvtcs = makeWhiteRadiatorWing({
      length: 13.4,
      width: 2.9,
      panels: 7,
      mats,
      namePrefix: side < 0 ? 'p6_pvtcs' : 's6_pvtcs'
    });
    pvtcs.group.position.set(-side * 1.5, 0, 2.25);
    g.add(pvtcs.group);
    solarAuditEntries.push({
      id: `${id}_pvtcs`,
      label: side < 0 ? 'P6 光伏散热翼' : 'S6 光伏散热翼',
      kind: 'radiator',
      groupKey: id,
      mesh: pvtcs.panelMesh
    });

    // BGA Mast Hub housing at x_world = ±48.8 (local +side*3.3)
    const bgaHub = new THREE.Mesh(
      new THREE.CylinderGeometry(0.95, 0.95, 4.8, 18),
      mats.whippleHullLight
    );
    bgaHub.position.set(side * 3.3, 0, 0);
    g.add(bgaHub);

    sarjPivot.add(g);
    registerPart({
      spec: PART_SPEC_MAP.get(id)!,
      root: g,
      basePosition: g.position.clone(),
      explode: {
        stage1Offset: new THREE.Vector3(side * 18.0, 0, 0),
        stage2Offset: new THREE.Vector3(side * 8.5, 0, 0),
        localOffset: new THREE.Vector3(side * 18.5, 0, 0),
        inParentFrame: true,
        guideParentId: side < 0 ? 'truss_p3p4' : 'truss_s3s4'
      },
      meshes: collectMeshes(g),
      annotationOffset: new THREE.Vector3(side * 2.0, 3.0, 0)
    });
  }

  // =========================================================================
  // 8, 9, 10. Mobile Servicing System (MBS, Canadarm2 17.6m, Dextre)
  // =========================================================================
  {
    // 8. MBS (Mobile Base System) riding on S0/P1 forward MT rail
    const mbs = new THREE.Group();
    mbs.name = 'mss_mbs';
    mbs.position.set(-4.8, 0, -3.55);

    const chassis = new THREE.Mesh(new THREE.BoxGeometry(5.6, 2.5, 2.2), mats.whippleHullLight);
    chassis.castShadow = true;
    chassis.receiveShadow = true;
    mbs.add(chassis);

    // Rail clamping bogie arms connecting back to S0/P1 rail
    for (const bx of [-2.0, 2.0]) {
      const bogie = new THREE.Mesh(new THREE.BoxGeometry(0.75, 2.75, 1.3), mats.trussDarkTitanium);
      bogie.position.set(bx, 0, 1.15);
      mbs.add(bogie);
    }

    // 4 PDGF grapple fixtures on MBS face
    for (const [px, py] of [
      [-1.8, 1.32],
      [1.8, 1.32],
      [-1.6, -1.32],
      [1.6, -1.32]
    ]) {
      const pdgf = new THREE.Mesh(
        new THREE.CylinderGeometry(0.32, 0.36, 0.24, 14),
        mats.goldJointAccent
      );
      pdgf.position.set(px, py, -0.4);
      mbs.add(pdgf);
    }

    trussRoot.add(mbs);
    registerPart({
      spec: PART_SPEC_MAP.get('mss_mbs')!,
      root: mbs,
      basePosition: mbs.position.clone(),
      explode: {
        stage1Offset: new THREE.Vector3(0, 4.5, -2.5),
        stage2Offset: new THREE.Vector3(0, 3.0, -4.5),
        localOffset: new THREE.Vector3(0, 6.2, -4.5),
        inParentFrame: true,
        guideParentId: 'truss_s0'
      },
      meshes: collectMeshes(mbs),
      annotationOffset: new THREE.Vector3(0, 2.0, -1.5)
    });

    // 9. Canadarm2 (17.6 m 7-DOF SSRMS) anchored on MBS starboard-top PDGF
    const arm = new THREE.Group();
    arm.name = 'mss_canadarm2';
    arm.position.set(-3.0, 1.4, -3.95);

    // Two 7.1 m main carbon-white booms + shoulder/elbow/wrist joints = 17.6 m total reach!
    const armPts = [
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0.4, 1.1, -0.6),
      new THREE.Vector3(4.6, 5.2, -3.8), // 7.1 m upper boom
      new THREE.Vector3(5.2, 5.4, -4.2), // elbow joint offset
      new THREE.Vector3(9.4, 1.5, -7.8), // 7.1 m lower boom arching forward above Harmony/Destiny
      new THREE.Vector3(9.8, 0.7, -8.3)
    ];
    arm.add(makeRoboticArm({ points: armPts, boomRadius: 0.19, mats }));

    trussRoot.add(arm);
    registerPart({
      spec: PART_SPEC_MAP.get('mss_canadarm2')!,
      root: arm,
      basePosition: arm.position.clone(),
      explode: {
        stage1Offset: new THREE.Vector3(0, 4.5, -2.5),
        stage2Offset: new THREE.Vector3(2.8, 6.8, -6.5),
        localOffset: new THREE.Vector3(2.5, 8.8, -6.5),
        inParentFrame: true,
        guideParentId: 'mss_mbs'
      },
      meshes: collectMeshes(arm),
      annotationOffset: new THREE.Vector3(5.0, 5.8, -4.0)
    });

    // 10. Dextre (SPDM Dual-Arm Dexterous Manipulator) parked on MBS port PDGF
    const dextre = new THREE.Group();
    dextre.name = 'mss_dextre';
    dextre.position.set(-6.6, 1.45, -3.95);

    // Central torso & tool holster
    const torso = new THREE.Mesh(
      new THREE.CylinderGeometry(0.42, 0.48, 2.9, 14),
      mats.roboticWhite
    );
    torso.position.y = 1.5;
    torso.castShadow = true;
    dextre.add(torso);

    const shoulderBar = new THREE.Mesh(
      new THREE.BoxGeometry(2.35, 0.44, 0.56),
      mats.mliGold
    );
    shoulderBar.position.y = 2.65;
    dextre.add(shoulderBar);

    // Left & Right 3.5 m dexterous arms
    for (const s of [-1, 1]) {
      dextre.add(
        makeRoboticArm({
          points: [
            new THREE.Vector3(s * 1.15, 2.65, 0),
            new THREE.Vector3(s * 2.1, 2.1, -1.1),
            new THREE.Vector3(s * 1.45, 1.05, -2.2)
          ],
          boomRadius: 0.11,
          mats
        })
      );
    }

    trussRoot.add(dextre);
    registerPart({
      spec: PART_SPEC_MAP.get('mss_dextre')!,
      root: dextre,
      basePosition: dextre.position.clone(),
      explode: {
        stage1Offset: new THREE.Vector3(0, 4.5, -2.5),
        stage2Offset: new THREE.Vector3(-4.2, 6.4, -6.0),
        localOffset: new THREE.Vector3(-4.2, 8.4, -6.0),
        inParentFrame: true,
        guideParentId: 'mss_mbs'
      },
      meshes: collectMeshes(dextre),
      annotationOffset: new THREE.Vector3(0, 3.4, -1.2)
    });
  }

  // =========================================================================
  // GROUP 2: 4 SAW PAIRS (8 WINGS + 6 iROSA) + EATCS WHITE RADIATORS (5 parts)
  // =========================================================================
  interface SawPairConfig {
    id: string;
    side: -1 | 1;
    xPos: number;
    parentTrussId: string;
    zenithChannel: string;
    nadirChannel: string;
    hasIrosaZenith: boolean;
    hasIrosaNadir: boolean;
    trussStage1X: number;
    trussStage2X: number;
    trussLocalX: number;
  }

  const sawConfigs: SawPairConfig[] = [
    {
      id: 'saw_p6',
      side: -1,
      xPos: -48.8,
      parentTrussId: 'truss_p5p6',
      zenithChannel: '2B',
      nadirChannel: '4B',
      hasIrosaZenith: true,
      hasIrosaNadir: true,
      trussStage1X: -18.0,
      trussStage2X: -8.5,
      trussLocalX: -18.5
    },
    {
      id: 'saw_p4',
      side: -1,
      xPos: -35.2,
      parentTrussId: 'truss_p3p4',
      zenithChannel: '2A',
      nadirChannel: '4A',
      hasIrosaZenith: false,
      hasIrosaNadir: true,
      trussStage1X: -10.5,
      trussStage2X: -4.5,
      trussLocalX: -11.0
    },
    {
      id: 'saw_s4',
      side: 1,
      xPos: 35.2,
      parentTrussId: 'truss_s3s4',
      zenithChannel: '1A',
      nadirChannel: '3A',
      hasIrosaZenith: true,
      hasIrosaNadir: true,
      trussStage1X: 10.5,
      trussStage2X: 4.5,
      trussLocalX: 11.0
    },
    {
      id: 'saw_s6',
      side: 1,
      xPos: 48.8,
      parentTrussId: 'truss_s5s6',
      zenithChannel: '1B',
      nadirChannel: '3B',
      hasIrosaZenith: true,
      hasIrosaNadir: false,
      trussStage1X: 18.0,
      trussStage2X: 8.5,
      trussLocalX: 18.5
    }
  ];

  // Shared 6-face material array for SAW blankets: +Z face = Amber-Gold PV front, -Z face = Kapton back
  const sawBoxMaterials: THREE.Material[] = [
    mats.trussDarkTitanium,
    mats.trussDarkTitanium,
    mats.trussDarkTitanium,
    mats.trussDarkTitanium,
    mats.sawAmberFront, // +Z face (active photovoltaic sun-facing front!)
    mats.sawAmberBack   // -Z face (Kapton rear!)
  ];

  const irosaBoxMaterials: THREE.Material[] = [
    mats.trussDarkTitanium,
    mats.trussDarkTitanium,
    mats.trussDarkTitanium,
    mats.trussDarkTitanium,
    mats.irosaBlueFront, // +Z face (active deep-blue iROSA sun-facing front!)
    mats.irosaBlueBack   // -Z face (carbon backing!)
  ];

  for (const cfg of sawConfigs) {
    const sarjPivot = cfg.side < 0 ? portSarjPivot : stbdSarjPivot;
    const partRoot = new THREE.Group();
    partRoot.name = cfg.id;
    partRoot.position.set(cfg.xPos, 0, 0);

    // BGA pivot rotates BOTH wings of this pair around local Y (mast axis) for Beta tracking
    const bgaPivot = new THREE.Group();
    bgaPivot.name = `${cfg.id}_BGA_Pivot`;
    partRoot.add(bgaPivot);
    bgaPivots.push(bgaPivot);

    // Build Zenith (+1) and Nadir (-1) wings of this pair
    const wingSubGroups: Array<{ group: THREE.Group; dir: 1 | -1 }> = [];
    for (const dir of [1, -1] as const) {
      const ch = dir > 0 ? cfg.zenithChannel : cfg.nadirChannel;
      const hasIrosa = dir > 0 ? cfg.hasIrosaZenith : cfg.hasIrosaNadir;
      const wingGroup = new THREE.Group();
      wingGroup.name = `wing_${ch}`;
      bgaPivot.add(wingGroup);
      wingSubGroups.push({ group: wingGroup, dir });

      // Mast Canister & BGA Drive Ring at |y| = 2.45 .. 3.55
      const canister = new THREE.Mesh(
        new THREE.CylinderGeometry(0.68, 0.72, 1.3, 18),
        mats.whippleHullLight
      );
      canister.position.y = dir * 2.95;
      wingGroup.add(canister);

      const bgaRing = new THREE.Mesh(
        new THREE.CylinderGeometry(0.84, 0.84, 0.34, 18),
        mats.goldJointAccent
      );
      bgaRing.position.y = dir * 2.38;
      wingGroup.add(bgaRing);

      // Central Deployable Lattice Mast extending from |y| = 3.55 to 36.6
      const mastLen = 33.05;
      const mast = new THREE.Mesh(
        new THREE.BoxGeometry(0.46, mastLen, 0.46),
        mats.trussAluminum
      );
      mast.position.y = dir * (3.55 + mastLen / 2);
      wingGroup.add(mast);

      // Tip Spreader Bar + Blanket Box Base Bar
      for (const barY of [3.58, 36.62]) {
        const spreader = new THREE.Mesh(
          new THREE.BoxGeometry(11.4, 0.24, 0.28),
          mats.whippleHull
        );
        spreader.position.y = dir * barY;
        wingGroup.add(spreader);
      }

      // Twin Parallel Amber-Gold Flexible SAW Blankets flanking central mast:
      // Each blanket: width 4.85 m, length 32.8 m, thickness 0.06 m
      // Centered at x = ±3.275 m -> spans x in [-5.70, -0.85] and [+0.85, +5.70] (total width = 11.40 m!)
      for (const bSide of [-1, 1] as const) {
        const blanket = new THREE.Mesh(
          new THREE.BoxGeometry(4.85, 32.8, 0.06),
          sawBoxMaterials
        );
        blanket.name = `SAW_${ch}_${bSide < 0 ? 'L' : 'R'}`;
        blanket.position.set(bSide * 3.275, dir * 20.1, 0);
        blanket.castShadow = true;
        blanket.receiveShadow = true;
        wingGroup.add(blanket);

        solarAuditEntries.push({
          id: blanket.name,
          label: `SAW ${ch} 翼(${bSide < 0 ? '左' : '右'}幅)`,
          kind: 'saw',
          groupKey: cfg.id,
          mesh: blanket
        });
      }

      // Optional Deployed iROSA Deep-Blue Roll-Out Solar Array (18.2 m × 5.8 m)
      // Mounted on triangular modification bracket attached to canister base,
      // offset +0.75 m on sun-facing (+Z) side and canted 10° AWAY from legacy SAW blanket!
      if (hasIrosa) {
        const irosaLen = 18.2;
        const irosaWidth = 5.8;
        const cantRad = THREE.MathUtils.degToRad(10);

        const irosaAssembly = new THREE.Group();
        irosaAssembly.name = `iROSA_${ch}`;
        // Hinge anchored at base |y| = 3.9 m, z = +0.78 m
        irosaAssembly.position.set(0, dir * 3.9, 0.78);
        // Cant AWAY from legacy SAW (+Z):
        // For Zenith wing (+Y): rotating +X by +10° moves (+Y) toward (+Z)! Wait: check right-hand rule!
        // R_x(+theta) * (0, y, 0) = (0, y*cos(theta), +y*sin(theta)) -> YES!
        // For Nadir wing (-Y): R_x(-theta) * (0, -y, 0) = (0, -y*cos(theta), +y*sin(theta)) -> ALSO moves toward +Z!
        // Therefore rotation.x = dir * cantRad strictly cants BOTH Zenith and Nadir iROSAs outward into +Z (sunward, away from SAW)!
        irosaAssembly.rotation.x = dir * cantRad;
        wingGroup.add(irosaAssembly);

        // Triangular steel mounting struts from canister (0, 3.1, 0.35) to iROSA hinge (0, 3.9, 0.78)
        for (const sx of [-1.2, 1.2]) {
          wingGroup.add(
            makeStrut(
              new THREE.Vector3(sx * 0.5, dir * 3.0, 0.32),
              new THREE.Vector3(sx, dir * 3.9, 0.78),
              0.065,
              mats.trussDarkTitanium,
              6
            )
          );
        }

        // Base roll-out canister bar
        const baseBar = new THREE.Mesh(
          new THREE.CylinderGeometry(0.18, 0.18, irosaWidth + 0.3, 12),
          mats.whippleHullLight
        );
        baseBar.rotation.z = Math.PI / 2;
        irosaAssembly.add(baseBar);

        // Deep-blue iROSA photovoltaic blanket (centered at y = dir * irosaLen / 2 in irosaAssembly)
        const irosaPanel = new THREE.Mesh(
          new THREE.BoxGeometry(irosaWidth, irosaLen, 0.06),
          irosaBoxMaterials
        );
        irosaPanel.name = `iROSA_Blanket_${ch}`;
        irosaPanel.position.set(0, dir * (irosaLen / 2 + 0.12), 0);
        irosaPanel.castShadow = true;
        irosaPanel.receiveShadow = true;
        irosaAssembly.add(irosaPanel);

        // Twin carbon-composite tension booms along edges
        for (const bx of [-irosaWidth / 2 - 0.06, irosaWidth / 2 + 0.06]) {
          const boom = new THREE.Mesh(
            new THREE.CylinderGeometry(0.055, 0.055, irosaLen + 0.2, 8),
            mats.trussDarkTitanium
          );
          boom.position.set(bx, dir * (irosaLen / 2 + 0.12), 0);
          irosaAssembly.add(boom);
        }

        solarAuditEntries.push({
          id: irosaPanel.name,
          label: `iROSA ${ch} 卷展翼`,
          kind: 'irosa',
          groupKey: cfg.id,
          mesh: irosaPanel
        });
      }
    }

    sarjPivot.add(partRoot);
    registerPart({
      spec: PART_SPEC_MAP.get(cfg.id)!,
      root: partRoot,
      basePosition: partRoot.position.clone(),
      explode: {
        // Stage 1: follows parent truss cleanly; Stage 2: wings also separate slightly further outward along X and mast Y
        stage1Offset: new THREE.Vector3(cfg.trussStage1X, 0, 0),
        stage2Offset: new THREE.Vector3(cfg.trussStage2X + cfg.side * 3.5, 0, 0),
        localOffset: new THREE.Vector3(cfg.side * 5.0, 0, 0),
        // Auto-yield when truss_mss locally expands so solar wings ride with their parent trusses!
        yieldFromAssemblies: {
          truss_mss: new THREE.Vector3(cfg.trussLocalX, 0, 0)
        },
        inParentFrame: true,
        guideParentId: cfg.parentTrussId
      },
      meshes: collectMeshes(partRoot),
      onExplodeUpdate: (_s1, s2, localAmt) => {
        const sep = Math.max(s2, localAmt) * 4.5;
        for (const w of wingSubGroups) {
          w.group.position.y = w.dir * sep;
        }
      },
      annotationOffset: new THREE.Vector3(0, 22, 0)
    });
  }

  // =========================================================================
  // 15. EATCS Main White Thermal Control Radiators (P1 Loop B + S1 Loop A)
  // =========================================================================
  {
    const radRoot = new THREE.Group();
    radRoot.name = 'rad_eatcs';
    radRoot.position.set(0, 0, 0);

    const portCluster = new THREE.Group();
    portCluster.name = 'EATCS_Port_Cluster';
    const stbdCluster = new THREE.Group();
    stbdCluster.name = 'EATCS_Stbd_Cluster';
    radRoot.add(portCluster, stbdCluster);

    const xs = [9.8, 13.55, 17.3];
    for (const side of [-1, 1] as const) {
      const cluster = side < 0 ? portCluster : stbdCluster;
      const pivotArr = side < 0 ? eatcsPortPivots : eatcsStbdPivots;
      xs.forEach((ax, idx) => {
        const pivot = new THREE.Group();
        pivot.position.set(side * ax, 0, 2.35);
        const wing = makeWhiteRadiatorWing({
          length: 13.4,
          width: 3.0,
          panels: 8,
          mats,
          namePrefix: side < 0 ? `eatcs_p1_${idx + 1}` : `eatcs_s1_${idx + 1}`
        });
        pivot.add(wing.group);
        cluster.add(pivot);
        pivotArr.push(pivot);

        solarAuditEntries.push({
          id: `EATCS_${side < 0 ? 'P1' : 'S1'}_${idx + 1}`,
          label: `${side < 0 ? 'P1' : 'S1'} 白色主散热翼 #${idx + 1}`,
          kind: 'radiator',
          groupKey: 'rad_eatcs',
          mesh: wing.panelMesh
        });
      });
    }

    trussRoot.add(radRoot);
    registerPart({
      spec: PART_SPEC_MAP.get('rad_eatcs')!,
      root: radRoot,
      basePosition: radRoot.position.clone(),
      explode: {
        stage1Offset: new THREE.Vector3(0, 4.5, 0),
        stage2Offset: new THREE.Vector3(0, 1.2, 6.5),
        localOffset: new THREE.Vector3(0, 0, 7.5),
        yieldFromAssemblies: {
          truss_mss: new THREE.Vector3(0, 4.2, 0)
        },
        inParentFrame: true,
        guideParentId: 'truss_s0'
      },
      meshes: collectMeshes(radRoot),
      onExplodeUpdate: (s1, s2, localAmt, localMap) => {
        // Keep port & stbd radiator clusters aligned with P1 & S1 X displacement in all modes!
        const xShift = s1 * 4.5 + s2 * 2.0 + localMap.truss_mss * 5.2;
        const zSplit = Math.max(s2, localAmt) * 1.5;
        portCluster.position.set(-xShift, 0, zSplit);
        stbdCluster.position.set(xShift, 0, zSplit);
      },
      annotationOffset: new THREE.Vector3(13.55, 1.8, 9.5)
    });
  }

  return {
    portSarjPivot,
    stbdSarjPivot,
    bgaPivots,
    eatcsPortPivots,
    eatcsStbdPivots,
    trussY: TRUSS_CENTER_Y
  };
}
