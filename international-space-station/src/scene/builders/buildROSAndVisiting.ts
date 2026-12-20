import * as THREE from 'three';
import { PART_SPEC_MAP } from '../../data/issCatalog';
import { RegisteredPart, SolarPanelAuditEntry } from '../../data/types';
import { addDualSideDecals, createCurvedDecalMesh } from '../../materials/decalBuilder';
import { PBRMaterialPack } from '../../materials/proceduralTextures';
import {
  collectMeshes,
  makePressurizedModule,
  makeRoboticArm,
  makeStrut
} from '../geometryHelpers';

/** Helper to build a pair of symmetric Russian rigid blue solar wings extending ±X */
function buildRigidSolarWingPair(params: {
  rootXOffset: number;
  wingLength: number;
  wingWidth: number;
  mats: PBRMaterialPack;
  idPrefix: string;
  labelPrefix: string;
  groupKey: string;
  solarAuditEntries: SolarPanelAuditEntry[];
  /** Tilt angle around X so panels face toward orbital Sun cleanly */
  tiltX?: number;
}): THREE.Group {
  const g = new THREE.Group();
  const { rootXOffset, wingLength, wingWidth, mats, idPrefix, labelPrefix, groupKey } = params;
  const tiltX = params.tiltX ?? 0.32;

  for (const side of [-1, 1] as const) {
    const wingPivot = new THREE.Group();
    wingPivot.position.set(side * rootXOffset, 0, 0);
    wingPivot.rotation.x = tiltX;
    g.add(wingPivot);

    // Rotary root yoke
    const yoke = new THREE.Mesh(
      new THREE.CylinderGeometry(0.18, 0.22, 0.55, 12),
      mats.trussDarkTitanium
    );
    yoke.rotation.z = Math.PI / 2;
    yoke.position.x = side * 0.25;
    wingPivot.add(yoke);

    // Rigid solar blanket panel
    const panel = new THREE.Mesh(
      new THREE.BoxGeometry(wingLength, 0.06, wingWidth),
      mats.rosSolarBlue
    );
    panel.name = `${idPrefix}_${side < 0 ? 'Port' : 'Stbd'}`;
    panel.position.x = side * (0.45 + wingLength / 2);
    panel.castShadow = true;
    panel.receiveShadow = true;
    wingPivot.add(panel);

    // Metallic perimeter frame spars
    for (const fz of [-wingWidth / 2, wingWidth / 2]) {
      const spar = new THREE.Mesh(
        new THREE.BoxGeometry(wingLength + 0.1, 0.09, 0.08),
        mats.trussAluminum
      );
      spar.position.set(side * (0.45 + wingLength / 2), 0, fz);
      wingPivot.add(spar);
    }

    params.solarAuditEntries.push({
      id: panel.name,
      label: `${labelPrefix} ${side < 0 ? '左' : '右'}翼`,
      kind: 'spacecraft_solar',
      groupKey,
      mesh: panel
    });
  }

  return g;
}

/** Builds a SpaceX Crew Dragon Capsule mesh group along local +Y (nose at y = 0, heatshield base at y = +4.5) */
function buildDragonCapsuleMeshes(mats: PBRMaterialPack): THREE.Group {
  const g = new THREE.Group();

  // Openable nose cone lip & IDSS ring at y = 0..0.4
  const dockCollar = new THREE.Mesh(
    new THREE.CylinderGeometry(0.76, 0.92, 0.45, 24),
    mats.dockingRingSteel
  );
  dockCollar.position.y = 0.22;
  g.add(dockCollar);

  // Iconic open hinged nose cone cap folded neatly to side (as when docked to ISS!)
  const openCap = new THREE.Mesh(
    new THREE.SphereGeometry(0.86, 20, 12, 0, Math.PI * 2, 0, Math.PI * 0.42),
    mats.dragonWhiteThermal
  );
  openCap.position.set(0.95, 0.32, 0);
  openCap.rotation.z = -Math.PI * 0.62;
  g.add(openCap);

  // Main ballistic gumdrop pressure hull (Lathe profile from y = 0.4 to y = 4.25, radius 0.92 -> 2.00)
  const pts: THREE.Vector2[] = [
    new THREE.Vector2(0.88, 0.4),
    new THREE.Vector2(1.24, 1.05),
    new THREE.Vector2(1.62, 2.0),
    new THREE.Vector2(1.88, 3.0),
    new THREE.Vector2(1.99, 3.95),
    new THREE.Vector2(1.95, 4.25),
    new THREE.Vector2(1.4, 4.48),
    new THREE.Vector2(0.01, 4.5)
  ];
  const hull = new THREE.Mesh(new THREE.LatheGeometry(pts, 32), mats.dragonWhiteThermal);
  hull.castShadow = true;
  hull.receiveShadow = true;
  g.add(hull);

  // Dark PICA-X heatshield rim at base (y = 3.88..4.5)
  const shield = new THREE.Mesh(
    new THREE.CylinderGeometry(1.97, 2.01, 0.52, 32),
    mats.dragonHeatshieldDark
  );
  shield.position.y = 4.02;
  g.add(shield);

  // 4 SuperDraco launch-escape thruster nacelles around perimeter
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const pod = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.24, 1.05, 8, 12),
      mats.dragonWhiteThermal
    );
    pod.position.set(Math.cos(ang) * 1.78, 2.75, Math.sin(ang) * 1.78);
    pod.rotation.z = Math.cos(ang) * -0.16;
    pod.rotation.x = Math.sin(ang) * 0.16;
    g.add(pod);
  }

  // Crew cabin dark windows
  for (const ang of [0, Math.PI * 0.5, Math.PI, Math.PI * 1.5]) {
    const win = new THREE.Mesh(
      new THREE.CylinderGeometry(0.18, 0.18, 0.12, 16),
      mats.cupolaGlass
    );
    win.position.set(Math.cos(ang) * 1.48, 1.75, Math.sin(ang) * 1.48);
    win.rotation.z = Math.PI / 2;
    win.rotation.y = -ang;
    g.add(win);
  }

  return g;
}

/** Builds a SpaceX Crew Dragon Unpressurized Trunk along local +Y (y = 0..3.6 m, R = 2.0 m) */
function buildDragonTrunkMeshes(mats: PBRMaterialPack): THREE.Group {
  const g = new THREE.Group();

  // Half-cylinder white thermal radiator exterior (theta: π -> 2π)
  const radHalf = new THREE.Mesh(
    new THREE.CylinderGeometry(1.99, 1.99, 3.55, 24, 1, true, Math.PI, Math.PI),
    mats.radiatorWhite
  );
  radHalf.position.y = 1.78;
  radHalf.castShadow = true;
  g.add(radHalf);

  // Half-cylinder deep-blue flush solar cell exterior (theta: 0 -> π)
  const solarHalf = new THREE.Mesh(
    new THREE.CylinderGeometry(2.01, 2.01, 3.55, 24, 1, true, 0, Math.PI),
    mats.irosaBlueFront
  );
  solarHalf.position.y = 1.78;
  solarHalf.castShadow = true;
  g.add(solarHalf);

  // Inner dark hollow cylinder backing + top/bottom structural rings
  const inner = new THREE.Mesh(
    new THREE.CylinderGeometry(1.88, 1.88, 3.5, 24, 1, true),
    mats.dragonHeatshieldDark
  );
  inner.material = mats.dragonHeatshieldDark.clone();
  (inner.material as THREE.MeshStandardMaterial).side = THREE.BackSide;
  inner.position.y = 1.78;
  g.add(inner);

  for (const ry of [0.06, 3.52]) {
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(1.96, 0.08, 10, 32),
      mats.dockingRingSteel
    );
    ring.rotation.x = Math.PI / 2;
    ring.position.y = ry;
    g.add(ring);
  }

  // 4 Iconic aerodynamic stabilization fins
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2;
    const fin = new THREE.Mesh(
      new THREE.BoxGeometry(0.12, 2.3, 0.56),
      mats.dragonWhiteThermal
    );
    fin.position.set(Math.cos(ang) * 2.18, 2.25, Math.sin(ang) * 2.18);
    fin.rotation.y = -ang + Math.PI / 2;
    g.add(fin);
  }

  return g;
}

/**
 * Builds Group 5 (Russian Orbital Segment, 8 parts)
 * and Group 6 (Visiting Crew & Cargo Spacecraft, 8 parts).
 */
export function buildROSAndVisiting(
  stationRoot: THREE.Group,
  mats: PBRMaterialPack,
  registerPart: (part: RegisteredPart) => void,
  solarAuditEntries: SolarPanelAuditEntry[]
): void {
  // =========================================================================
  // 30. PMA-1 Conical Adapter — Unity Aft (+9.735) to Zarya Forward (+11.595)
  // =========================================================================
  {
    const g = new THREE.Group();
    g.name = 'ros_pma1';
    g.position.set(0, 0, 10.665);

    const cone = new THREE.Mesh(
      new THREE.CylinderGeometry(0.84, 1.04, 1.86, 24),
      mats.mliSilver
    );
    cone.rotation.x = Math.PI / 2;
    cone.castShadow = true;
    g.add(cone);

    for (const sz of [-0.9, 0.9]) {
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(sz < 0 ? 1.02 : 0.84, 0.09, 10, 24),
        mats.dockingRingSteel
      );
      ring.position.z = sz;
      g.add(ring);
    }

    stationRoot.add(g);
    registerPart({
      spec: PART_SPEC_MAP.get('ros_pma1')!,
      root: g,
      basePosition: g.position.clone(),
      explode: {
        stage1Offset: new THREE.Vector3(0, 0, 9.5),
        stage2Offset: new THREE.Vector3(0, 0, 1.8),
        localOffset: new THREE.Vector3(0, 0, 4.5),
        yieldFromAssemblies: {
          usos: new THREE.Vector3(0, 0, 5.5)
        },
        guideParentId: 'usos_unity'
      },
      meshes: collectMeshes(g),
      annotationOffset: new THREE.Vector3(0, 1.6, 0)
    });
  }

  // =========================================================================
  // 31. Zarya (FGB) — z in [+11.595, +24.155], center (0, 0, +17.875)
  // =========================================================================
  {
    const g = new THREE.Group();
    g.name = 'ros_zarya';
    g.position.set(0, 0, 17.875);

    // Forward spherical docking node (z_local = -4.425 -> world z = +13.45, R = 1.45 m)
    const fwdSphere = new THREE.Mesh(
      new THREE.SphereGeometry(1.45, 24, 18),
      mats.rosHullWhite
    );
    fwdSphere.position.z = -4.425;
    fwdSphere.castShadow = true;
    g.add(fwdSphere);

    // Forward docking neck from sphere to PMA-1 (-6.28 .. -5.6)
    const neck = new THREE.Mesh(
      new THREE.CylinderGeometry(0.84, 1.05, 0.9, 20),
      mats.dockingRingSteel
    );
    neck.rotation.x = Math.PI / 2;
    neck.position.z = -5.85;
    g.add(neck);

    // Stepped Russian FGB hull: narrow forward section + wide main storage body + aft transition
    const fwdCyl = new THREE.Mesh(
      new THREE.CylinderGeometry(1.52, 1.82, 3.2, 28),
      mats.rosHullWhite
    );
    fwdCyl.rotation.x = Math.PI / 2;
    fwdCyl.position.z = -1.75;
    fwdCyl.castShadow = true;
    g.add(fwdCyl);

    const mainBody = new THREE.Mesh(
      new THREE.CylinderGeometry(2.05, 2.05, 5.8, 32),
      mats.rosHullSage
    );
    mainBody.rotation.x = Math.PI / 2;
    mainBody.position.z = 2.65;
    mainBody.castShadow = true;
    mainBody.receiveShadow = true;
    g.add(mainBody);

    const aftCone = new THREE.Mesh(
      new THREE.CylinderGeometry(2.05, 1.38, 1.25, 28),
      mats.rosHullWhite
    );
    aftCone.rotation.x = Math.PI / 2;
    aftCone.position.z = 5.72;
    g.add(aftCone);

    // External propellant tank ring + stowed/retracted original solar wing boxes on flanks
    for (let i = 0; i < 8; i++) {
      const ang = (i * Math.PI) / 4;
      const tank = new THREE.Mesh(
        new THREE.CylinderGeometry(0.24, 0.24, 3.8, 12),
        mats.mliSilver
      );
      tank.rotation.x = Math.PI / 2;
      tank.position.set(Math.cos(ang) * 2.12, Math.sin(ang) * 2.12, 2.5);
      g.add(tank);
    }

    for (const side of [-1, 1]) {
      const stowedWing = new THREE.Mesh(
        new THREE.BoxGeometry(0.65, 1.45, 2.6),
        mats.rosHullWhite
      );
      stowedWing.position.set(side * 2.28, 0, -0.35);
      g.add(stowedWing);
    }

    addDualSideDecals(g, {
      radius: 2.05,
      width: 2.8,
      height: 0.9,
      cylinderAxis: 'z',
      axialOffset: 2.65,
      title: 'ZARYA · ЗАРЯ',
      subtitle: 'FGB · ROSCOSMOS',
      agency: 'ROSCOSMOS',
      accentColor: '#b91c1c'
    });

    stationRoot.add(g);
    registerPart({
      spec: PART_SPEC_MAP.get('ros_zarya')!,
      root: g,
      basePosition: g.position.clone(),
      explode: {
        stage1Offset: new THREE.Vector3(0, 0, 11.5),
        stage2Offset: new THREE.Vector3(0, 0, 5.2),
        localOffset: new THREE.Vector3(0, 0, 8.5),
        yieldFromAssemblies: {
          usos: new THREE.Vector3(0, 0, 5.5)
        },
        guideParentId: 'ros_pma1'
      },
      meshes: collectMeshes(g),
      annotationOffset: new THREE.Vector3(0, 2.9, 1.5)
    });
  }

  // =========================================================================
  // 32. Zvezda Service Module — z in [+24.155, +37.255], center (0, 0, +30.705)
  // =========================================================================
  {
    const g = new THREE.Group();
    g.name = 'ros_zvezda';
    g.position.set(0, 0, 30.705);

    // Forward transfer sphere at z_local = -5.105 (world z = +25.60, mounts Poisk +Y & Nauka -Y)
    const xferSphere = new THREE.Mesh(
      new THREE.SphereGeometry(1.52, 24, 18),
      mats.rosHullWhite
    );
    xferSphere.position.z = -5.105;
    xferSphere.castShadow = true;
    g.add(xferSphere);

    // Forward narrow work compartment (dia 2.9 m, L = 3.3 m)
    const fwdWork = new THREE.Mesh(
      new THREE.CylinderGeometry(1.45, 1.45, 3.3, 28),
      mats.rosHullWhite
    );
    fwdWork.rotation.x = Math.PI / 2;
    fwdWork.position.z = -2.1;
    fwdWork.castShadow = true;
    g.add(fwdWork);

    // Taper transition cone
    const flare = new THREE.Mesh(
      new THREE.CylinderGeometry(2.175, 1.45, 1.2, 28),
      mats.rosHullSage
    );
    flare.rotation.x = Math.PI / 2;
    flare.position.z = 0.15;
    g.add(flare);

    // Large aft work compartment (dia 4.35 m, R = 2.175, L = 3.8 m)
    const largeWork = new THREE.Mesh(
      new THREE.CylinderGeometry(2.175, 2.175, 3.8, 32),
      mats.rosHullSage
    );
    largeWork.rotation.x = Math.PI / 2;
    largeWork.position.z = 2.65;
    largeWork.castShadow = true;
    largeWork.receiveShadow = true;
    g.add(largeWork);

    // Unpressurized propulsion skirt + twin main orbit-reboost engine bells + aft docking collar
    const propSkirt = new THREE.Mesh(
      new THREE.CylinderGeometry(1.78, 2.15, 1.85, 28),
      mats.rosHullWhite
    );
    propSkirt.rotation.x = Math.PI / 2;
    propSkirt.position.z = 5.45;
    g.add(propSkirt);

    for (const ex of [-0.72, 0.72]) {
      const nozzle = new THREE.Mesh(
        new THREE.CylinderGeometry(0.22, 0.38, 0.72, 16),
        mats.trussDarkTitanium
      );
      nozzle.rotation.x = Math.PI / 2;
      nozzle.position.set(ex, -0.35, 6.45);
      g.add(nozzle);
    }

    const aftDock = new THREE.Mesh(
      new THREE.CylinderGeometry(0.95, 1.15, 0.52, 20),
      mats.dockingRingSteel
    );
    aftDock.rotation.x = Math.PI / 2;
    aftDock.position.z = 6.38;
    g.add(aftDock);

    // Zvezda's iconic pair of rigid blue solar wings (total span 29.7 m -> each wing 12.2 m long × 3.2 m wide!)
    const zvezdaSolar = buildRigidSolarWingPair({
      rootXOffset: 2.15,
      wingLength: 12.2,
      wingWidth: 3.1,
      mats,
      idPrefix: 'Zvezda_Solar',
      labelPrefix: '星辰号太阳翼',
      groupKey: 'ros_zvezda',
      solarAuditEntries,
      tiltX: 0.38
    });
    zvezdaSolar.position.set(0, 0.15, -1.7);
    g.add(zvezdaSolar);

    addDualSideDecals(g, {
      radius: 2.175,
      width: 2.8,
      height: 0.92,
      cylinderAxis: 'z',
      axialOffset: 2.65,
      title: 'ZVEZDA · ЗВЕЗДА',
      subtitle: 'SERVICE MODULE',
      agency: 'ROSCOSMOS',
      accentColor: '#b91c1c'
    });

    stationRoot.add(g);
    registerPart({
      spec: PART_SPEC_MAP.get('ros_zvezda')!,
      root: g,
      basePosition: g.position.clone(),
      explode: {
        stage1Offset: new THREE.Vector3(0, 0, 11.5),
        stage2Offset: new THREE.Vector3(0, 0, 11.5),
        localOffset: new THREE.Vector3(0, 0, 15.0),
        yieldFromAssemblies: {
          usos: new THREE.Vector3(0, 0, 5.5)
        },
        guideParentId: 'ros_zarya'
      },
      meshes: collectMeshes(g),
      annotationOffset: new THREE.Vector3(0, 3.2, 2.2)
    });
  }

  // =========================================================================
  // 33. Nauka (MLM) — Zvezda Forward Sphere Nadir (-Y), y in [-14.62, -1.50], center (0, -8.06, +25.60)
  // =========================================================================
  {
    const g = new THREE.Group();
    g.name = 'ros_nauka';
    g.position.set(0, -8.06, 25.6);

    // Upper narrow cylinder + stepped main wide lab cylinder + nadir docking collar
    const upper = new THREE.Mesh(
      new THREE.CylinderGeometry(1.48, 1.92, 4.2, 28),
      mats.rosHullWhite
    );
    upper.position.y = 4.35;
    upper.castShadow = true;
    g.add(upper);

    const mainLab = new THREE.Mesh(
      new THREE.CylinderGeometry(2.12, 2.12, 6.8, 32),
      mats.rosHullSage
    );
    mainLab.position.y = -0.7;
    mainLab.castShadow = true;
    mainLab.receiveShadow = true;
    g.add(mainLab);

    const nadirDome = new THREE.Mesh(
      new THREE.CylinderGeometry(2.12, 1.32, 2.1, 28),
      mats.rosHullWhite
    );
    nadirDome.position.y = -5.15;
    g.add(nadirDome);

    // Nauka Science Airlock drum mounted on Forward (-Z) flank
    const sciAirlock = new THREE.Mesh(
      new THREE.CylinderGeometry(0.68, 0.72, 1.55, 20),
      mats.whippleHullLight
    );
    sciAirlock.rotation.x = Math.PI / 2;
    sciAirlock.position.set(0, -3.2, -2.25);
    g.add(sciAirlock);

    // Nauka External White Thermal Radiator deployed on Aft (+Z) flank
    const naukaRad = new THREE.Mesh(
      new THREE.BoxGeometry(1.9, 5.4, 0.1),
      mats.radiatorWhite
    );
    naukaRad.position.set(0, -1.6, 2.55);
    g.add(naukaRad);

    // Nauka Twin Rigid Blue Solar Wings (span 23.9 m -> each wing 9.35 m × 2.6 m, at y_world = -9.60)
    const naukaSolar = buildRigidSolarWingPair({
      rootXOffset: 2.12,
      wingLength: 9.35,
      wingWidth: 2.6,
      mats,
      idPrefix: 'Nauka_Solar',
      labelPrefix: '科学号太阳翼',
      groupKey: 'ros_nauka',
      solarAuditEntries,
      tiltX: 0.35
    });
    naukaSolar.position.set(0, -1.55, 0);
    g.add(naukaSolar);

    // Upright vertical decals on Starboard (+X) & Forward (-Z)
    g.add(
      createCurvedDecalMesh({
        radius: 2.12,
        width: 2.6,
        height: 0.88,
        cylinderAxis: 'y',
        facingDir: new THREE.Vector3(0, 0, -1),
        upDir: new THREE.Vector3(0, 1, 0),
        axialOffset: 0.4,
        title: 'NAUKA · НАУКА',
        subtitle: 'MLM · ROSCOSMOS',
        agency: 'ROSCOSMOS',
        accentColor: '#b91c1c'
      })
    );
    g.add(
      createCurvedDecalMesh({
        radius: 2.12,
        width: 2.6,
        height: 0.88,
        cylinderAxis: 'y',
        facingDir: new THREE.Vector3(1, 0, 0),
        upDir: new THREE.Vector3(0, 1, 0),
        axialOffset: 0.4,
        title: 'NAUKA · НАУКА',
        subtitle: 'MLM · ROSCOSMOS',
        agency: 'ROSCOSMOS',
        accentColor: '#b91c1c'
      })
    );

    stationRoot.add(g);
    registerPart({
      spec: PART_SPEC_MAP.get('ros_nauka')!,
      root: g,
      basePosition: g.position.clone(),
      explode: {
        stage1Offset: new THREE.Vector3(0, 0, 11.5),
        stage2Offset: new THREE.Vector3(0, -4.8, 11.5),
        localOffset: new THREE.Vector3(0, -4.8, 15.0),
        yieldFromAssemblies: {
          usos: new THREE.Vector3(0, 0, 5.5)
        },
        guideParentId: 'ros_zvezda'
      },
      meshes: collectMeshes(g),
      annotationOffset: new THREE.Vector3(-2.8, 0, -2.0)
    });
  }

  // =========================================================================
  // 34. European Robotic Arm (ERA, 11.3 m) — bolted flush onto Nauka main hull
  // =========================================================================
  {
    const g = new THREE.Group();
    g.name = 'ros_era';
    // Flush on Nauka's 2.12 m radius main cylinder (dx=1.98, dz=-0.75 -> r=2.117 m!)
    g.position.set(1.98, -7.2, 24.85);

    // Baseplate mounting flange anchored directly onto Nauka wall
    const baseMount = new THREE.Mesh(
      new THREE.CylinderGeometry(0.32, 0.38, 0.36, 16),
      mats.goldJointAccent
    );
    baseMount.rotation.z = Math.PI / 2;
    baseMount.position.set(-0.08, 0, 0);
    g.add(baseMount);

    // 11.3 m symmetric 7-DOF carbon-white arm folded gracefully along Nauka's forward-starboard side
    const eraPts = [
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0.55, 0.45, -0.55),
      new THREE.Vector3(2.4, 2.8, -2.6), // ~4.2 m upper boom
      new THREE.Vector3(1.1, -1.2, -3.5), // ~4.3 m lower boom
      new THREE.Vector3(0.35, -1.9, -2.9)
    ];
    g.add(makeRoboticArm({ points: eraPts, boomRadius: 0.13, mats }));

    stationRoot.add(g);
    registerPart({
      spec: PART_SPEC_MAP.get('ros_era')!,
      root: g,
      basePosition: g.position.clone(),
      explode: {
        stage1Offset: new THREE.Vector3(0, 0, 11.5),
        stage2Offset: new THREE.Vector3(4.5, -4.8, 8.8),
        localOffset: new THREE.Vector3(4.8, -4.8, 12.2),
        yieldFromAssemblies: {
          usos: new THREE.Vector3(0, 0, 5.5)
        },
        guideParentId: 'ros_nauka'
      },
      meshes: collectMeshes(g),
      annotationOffset: new THREE.Vector3(2.5, 1.8, -3.6)
    });
  }

  // =========================================================================
  // 35. Prichal (UM 6-Port Spherical Node) — Nauka Nadir (-Y), y in [-19.53, -14.62], center (0, -17.08, +25.60)
  // =========================================================================
  {
    const g = new THREE.Group();
    g.name = 'ros_prichal';
    g.position.set(0, -17.08, 25.6);

    // Iconic 3.30 m diameter spherical node hull
    const sphere = new THREE.Mesh(
      new THREE.SphereGeometry(1.65, 28, 22),
      mats.rosHullWhite
    );
    sphere.castShadow = true;
    sphere.receiveShadow = true;
    g.add(sphere);

    // 6 Docking Port Collars (Zenith, Nadir, +X, -X, +Z, -Z)
    const dirs: Array<[number, number, number, [number, number, number]]> = [
      [0, 1.98, 0, [0, 0, 0]],
      [0, -1.98, 0, [0, 0, 0]],
      [1.82, 0, 0, [0, 0, Math.PI / 2]],
      [-1.82, 0, 0, [0, 0, Math.PI / 2]],
      [0, 0, 1.82, [Math.PI / 2, 0, 0]],
      [0, 0, -1.82, [Math.PI / 2, 0, 0]]
    ];
    for (const [dx, dy, dz, rot] of dirs) {
      const collar = new THREE.Mesh(
        new THREE.CylinderGeometry(0.68, 0.78, 0.85, 20),
        mats.dockingRingSteel
      );
      collar.position.set(dx, dy, dz);
      collar.rotation.set(rot[0], rot[1], rot[2]);
      g.add(collar);
    }

    stationRoot.add(g);
    registerPart({
      spec: PART_SPEC_MAP.get('ros_prichal')!,
      root: g,
      basePosition: g.position.clone(),
      explode: {
        stage1Offset: new THREE.Vector3(0, 0, 11.5),
        stage2Offset: new THREE.Vector3(0, -9.8, 11.5),
        localOffset: new THREE.Vector3(0, -9.8, 15.0),
        yieldFromAssemblies: {
          usos: new THREE.Vector3(0, 0, 5.5)
        },
        guideParentId: 'ros_nauka'
      },
      meshes: collectMeshes(g),
      annotationOffset: new THREE.Vector3(2.4, 0, 0)
    });
  }

  // =========================================================================
  // 36. Rassvet (MRM-1) — Zarya Forward Sphere Nadir (-Y), y in [-7.45, -1.45], center (0, -4.45, +13.45)
  // =========================================================================
  {
    const g = new THREE.Group();
    g.name = 'ros_rassvet';
    g.position.set(0, -4.45, 13.45);

    g.add(
      makePressurizedModule({
        length: 6.0,
        radius: 1.175,
        axis: 'y',
        hullMat: mats.rosHullWhite,
        endCapMat: mats.rosHullSage,
        ringMat: mats.dockingRingSteel,
        coneLength: 0.55
      })
    );

    stationRoot.add(g);
    registerPart({
      spec: PART_SPEC_MAP.get('ros_rassvet')!,
      root: g,
      basePosition: g.position.clone(),
      explode: {
        stage1Offset: new THREE.Vector3(0, 0, 11.5),
        stage2Offset: new THREE.Vector3(0, -4.6, 5.2),
        localOffset: new THREE.Vector3(0, -4.8, 8.5),
        yieldFromAssemblies: {
          usos: new THREE.Vector3(0, 0, 5.5)
        },
        guideParentId: 'ros_zarya'
      },
      meshes: collectMeshes(g),
      annotationOffset: new THREE.Vector3(1.8, -1.2, 0)
    });
  }

  // =========================================================================
  // 37. Poisk (MRM-2) — Zvezda Forward Sphere Zenith (+Y), y in [+1.50, +5.55], center (0, +3.525, +25.60)
  // =========================================================================
  {
    const g = new THREE.Group();
    g.name = 'ros_poisk';
    g.position.set(0, 3.525, 25.6);

    g.add(
      makePressurizedModule({
        length: 4.05,
        radius: 1.275,
        axis: 'y',
        hullMat: mats.rosHullWhite,
        endCapMat: mats.rosHullSage,
        ringMat: mats.dockingRingSteel,
        coneLength: 0.48
      })
    );

    // Side EVA hatches & Strela boom canister
    for (const s of [-1, 1]) {
      const hatch = new THREE.Mesh(
        new THREE.CylinderGeometry(0.54, 0.54, 0.25, 16),
        mats.dockingRingSteel
      );
      hatch.rotation.z = Math.PI / 2;
      hatch.position.set(s * 1.28, 0.2, 0);
      g.add(hatch);
    }

    stationRoot.add(g);
    registerPart({
      spec: PART_SPEC_MAP.get('ros_poisk')!,
      root: g,
      basePosition: g.position.clone(),
      explode: {
        stage1Offset: new THREE.Vector3(0, 0, 11.5),
        stage2Offset: new THREE.Vector3(0, 4.8, 11.5),
        localOffset: new THREE.Vector3(0, 4.8, 15.0),
        yieldFromAssemblies: {
          usos: new THREE.Vector3(0, 0, 5.5)
        },
        guideParentId: 'ros_zvezda'
      },
      meshes: collectMeshes(g),
      annotationOffset: new THREE.Vector3(0, 2.5, 0)
    });
  }

  // =========================================================================
  // GROUP 6: VISITING SPACECRAFT (8 parts, supporting Normal vs Full Rotation!)
  // =========================================================================

  // 38. Crew Dragon #1 — Capsule (docked at Harmony Forward IDA-2, z = -13.935 -> -18.435)
  {
    const g = new THREE.Group();
    g.name = 'vv_dragon1_capsule';
    g.position.set(0, 0, -13.935);

    const cap = buildDragonCapsuleMeshes(mats);
    // Rotate +Y axis to point Forward (-Z) so nose (y=0) mates at z=-13.935 and heatshield is at z=-18.435!
    cap.rotation.x = -Math.PI / 2;
    g.add(cap);

    addDualSideDecals(g, {
      radius: 1.72,
      width: 1.8,
      height: 0.56,
      cylinderAxis: 'z',
      axialOffset: -2.4,
      title: 'DRAGON',
      subtitle: 'SPACEX · CREW',
      agency: 'SPACEX',
      accentColor: '#0284c7'
    });

    stationRoot.add(g);
    registerPart({
      spec: PART_SPEC_MAP.get('vv_dragon1_capsule')!,
      root: g,
      basePosition: g.position.clone(),
      explode: {
        stage1Offset: new THREE.Vector3(0, 0, -11.5),
        stage2Offset: new THREE.Vector3(0, 0, -3.5),
        localOffset: new THREE.Vector3(0, 0, -6.5),
        yieldFromAssemblies: {
          usos: new THREE.Vector3(0, 0, -9.0)
        },
        guideParentId: 'usos_harmony'
      },
      meshes: collectMeshes(g),
      annotationOffset: new THREE.Vector3(0, 2.5, -2.2)
    });
  }

  // 39. Crew Dragon #1 — Unpressurized Trunk (z = -18.435 -> -22.035)
  {
    const g = new THREE.Group();
    g.name = 'vv_dragon1_trunk';
    g.position.set(0, 0, -18.435);

    const trk = buildDragonTrunkMeshes(mats);
    trk.rotation.x = -Math.PI / 2;
    // Rotate solar half-cylinder to face Zenith/Starboard sun cleanly
    trk.rotation.y = Math.PI * 0.15;
    g.add(trk);

    stationRoot.add(g);
    registerPart({
      spec: PART_SPEC_MAP.get('vv_dragon1_trunk')!,
      root: g,
      basePosition: g.position.clone(),
      explode: {
        stage1Offset: new THREE.Vector3(0, 0, -11.5),
        stage2Offset: new THREE.Vector3(0, 0, -8.5),
        localOffset: new THREE.Vector3(0, 0, -11.5),
        yieldFromAssemblies: {
          usos: new THREE.Vector3(0, 0, -9.0)
        },
        guideParentId: 'vv_dragon1_capsule'
      },
      meshes: collectMeshes(g),
      annotationOffset: new THREE.Vector3(0, 2.5, -1.8)
    });
  }

  // 40, 41, 42. Soyuz MS (3 Separable Modules: BO + SA + PAO) at Prichal Nadir (0, -19.53, +25.60)
  {
    // 40. Soyuz MS Orbital Module (BO): y = -19.53 .. -22.18
    const bo = new THREE.Group();
    bo.name = 'vv_soyuz_bo';
    bo.position.set(0, -20.855, 25.6);

    const probe = new THREE.Mesh(
      new THREE.CylinderGeometry(0.42, 0.56, 0.6, 16),
      mats.dockingRingSteel
    );
    probe.position.y = 1.08;
    bo.add(probe);

    const sphere = new THREE.Mesh(
      new THREE.SphereGeometry(1.13, 24, 18),
      mats.rosHullSage
    );
    sphere.scale.y = 1.05;
    sphere.castShadow = true;
    bo.add(sphere);

    // Kurs-NA rendezvous radar dish + whip antennas
    const dish = new THREE.Mesh(
      new THREE.CylinderGeometry(0.32, 0.12, 0.16, 14),
      mats.whippleHullLight
    );
    dish.position.set(0, 0.65, -1.22);
    dish.rotation.x = Math.PI / 2;
    bo.add(dish);

    stationRoot.add(bo);
    registerPart({
      spec: PART_SPEC_MAP.get('vv_soyuz_bo')!,
      root: bo,
      basePosition: bo.position.clone(),
      explode: {
        stage1Offset: new THREE.Vector3(0, -6.5, 11.5),
        stage2Offset: new THREE.Vector3(0, -10.0, 11.5),
        localOffset: new THREE.Vector3(0, -4.5, 0),
        yieldFromAssemblies: {
          ros: new THREE.Vector3(0, -13.0, 15.0),
          usos: new THREE.Vector3(0, 0, 5.5)
        },
        guideParentId: 'ros_prichal'
      },
      meshes: collectMeshes(bo),
      annotationOffset: new THREE.Vector3(-1.8, 0, 0)
    });

    // 41. Soyuz MS Descent Module (SA): y = -22.18 .. -24.42
    const sa = new THREE.Group();
    sa.name = 'vv_soyuz_sa';
    sa.position.set(0, -23.3, 25.6);

    // Classic Soyuz bell-shaped headlight descent capsule
    const saPts: THREE.Vector2[] = [
      new THREE.Vector2(0.58, 1.12),
      new THREE.Vector2(0.88, 0.68),
      new THREE.Vector2(1.06, 0.05),
      new THREE.Vector2(1.09, -0.58),
      new THREE.Vector2(0.82, -1.04),
      new THREE.Vector2(0.01, -1.12)
    ];
    const bell = new THREE.Mesh(new THREE.LatheGeometry(saPts, 28), mats.rosHullSage);
    bell.castShadow = true;
    sa.add(bell);

    // Dark ablative heatshield base
    const saHeat = new THREE.Mesh(
      new THREE.SphereGeometry(1.08, 24, 12, 0, Math.PI * 2, Math.PI * 0.72, Math.PI * 0.28),
      mats.dragonHeatshieldDark
    );
    saHeat.position.y = -0.18;
    sa.add(saHeat);

    // Vzor periscope sight
    const vzor = new THREE.Mesh(
      new THREE.CylinderGeometry(0.14, 0.14, 0.45, 12),
      mats.dockingRingSteel
    );
    vzor.rotation.x = Math.PI / 2;
    vzor.position.set(0, 0.2, -1.12);
    sa.add(vzor);

    stationRoot.add(sa);
    registerPart({
      spec: PART_SPEC_MAP.get('vv_soyuz_sa')!,
      root: sa,
      basePosition: sa.position.clone(),
      explode: {
        stage1Offset: new THREE.Vector3(0, -6.5, 11.5),
        stage2Offset: new THREE.Vector3(0, -13.5, 11.5),
        localOffset: new THREE.Vector3(0, -8.2, 0),
        yieldFromAssemblies: {
          ros: new THREE.Vector3(0, -13.0, 15.0),
          usos: new THREE.Vector3(0, 0, 5.5)
        },
        guideParentId: 'vv_soyuz_bo'
      },
      meshes: collectMeshes(sa),
      annotationOffset: new THREE.Vector3(-2.1, 0, 0)
    });

    // 42. Soyuz MS Propulsion/Service Module (PAO) + 10.7 m Solar Wings: y = -24.42 .. -26.72
    const pao = new THREE.Group();
    pao.name = 'vv_soyuz_pao';
    pao.position.set(0, -25.57, 25.6);

    const paoUpper = new THREE.Mesh(
      new THREE.CylinderGeometry(1.06, 1.12, 1.3, 24),
      mats.rosHullSage
    );
    paoUpper.position.y = 0.5;
    paoUpper.castShadow = true;
    pao.add(paoUpper);

    // Iconic white thermal radiator skirt & flared aft propulsion ring
    const paoRadiator = new THREE.Mesh(
      new THREE.CylinderGeometry(1.14, 1.36, 1.0, 24),
      mats.radiatorWhite
    );
    paoRadiator.position.y = -0.62;
    pao.add(paoRadiator);

    const skdNozzle = new THREE.Mesh(
      new THREE.CylinderGeometry(0.24, 0.42, 0.52, 16),
      mats.trussDarkTitanium
    );
    skdNozzle.position.y = -1.25;
    pao.add(skdNozzle);

    // Soyuz 10.7 m twin rigid blue solar wings (each 3.95 m × 1.45 m)
    const soyuzSolar = buildRigidSolarWingPair({
      rootXOffset: 1.12,
      wingLength: 3.95,
      wingWidth: 1.45,
      mats,
      idPrefix: 'Soyuz_Solar',
      labelPrefix: '联盟号 MS 太阳翼',
      groupKey: 'vv_soyuz_pao',
      solarAuditEntries,
      tiltX: 0.42
    });
    soyuzSolar.position.y = -0.15;
    pao.add(soyuzSolar);

    stationRoot.add(pao);
    registerPart({
      spec: PART_SPEC_MAP.get('vv_soyuz_pao')!,
      root: pao,
      basePosition: pao.position.clone(),
      explode: {
        stage1Offset: new THREE.Vector3(0, -6.5, 11.5),
        stage2Offset: new THREE.Vector3(0, -17.5, 11.5),
        localOffset: new THREE.Vector3(0, -12.4, 0),
        yieldFromAssemblies: {
          ros: new THREE.Vector3(0, -13.0, 15.0),
          usos: new THREE.Vector3(0, 0, 5.5)
        },
        guideParentId: 'vv_soyuz_sa'
      },
      meshes: collectMeshes(pao),
      annotationOffset: new THREE.Vector3(3.2, -0.5, 0)
    });
  }

  // =========================================================================
  // 43. Progress MS Cargo Craft — Zvezda Aft (+Z), z in [+37.255, +44.485], center (0, 0, +40.87)
  // =========================================================================
  {
    const g = new THREE.Group();
    g.name = 'vv_progress_ms';
    g.position.set(0, 0, 40.87);

    // Forward dry cargo dome (z_local = -3.6 .. -1.1)
    const cargo = new THREE.Mesh(
      new THREE.SphereGeometry(1.12, 22, 18),
      mats.rosHullWhite
    );
    cargo.scale.z = 1.25;
    cargo.position.z = -2.1;
    cargo.castShadow = true;
    g.add(cargo);

    // Mid refueling tank bay (z_local = -0.9 .. +1.2)
    const fuelBay = new THREE.Mesh(
      new THREE.CylinderGeometry(1.06, 1.06, 2.1, 24),
      mats.rosHullSage
    );
    fuelBay.rotation.x = Math.PI / 2;
    fuelBay.position.z = 0.15;
    g.add(fuelBay);

    // Aft white radiator & propulsion module (z_local = +1.2 .. +3.5)
    const prop = new THREE.Mesh(
      new THREE.CylinderGeometry(1.36, 1.1, 2.25, 24),
      mats.radiatorWhite
    );
    prop.rotation.x = Math.PI / 2;
    prop.position.z = 2.32;
    g.add(prop);

    const nozzle = new THREE.Mesh(
      new THREE.CylinderGeometry(0.24, 0.42, 0.52, 16),
      mats.trussDarkTitanium
    );
    nozzle.rotation.x = Math.PI / 2;
    nozzle.position.z = 3.55;
    g.add(nozzle);

    // Twin 10.7 m rigid solar wings at z_local = +2.2 (world z = +43.07 -> 15 m aft of Zvezda's wings!)
    const progSolar = buildRigidSolarWingPair({
      rootXOffset: 1.15,
      wingLength: 3.95,
      wingWidth: 1.45,
      mats,
      idPrefix: 'Progress_Solar',
      labelPrefix: '进步号 MS 太阳翼',
      groupKey: 'vv_progress_ms',
      solarAuditEntries,
      tiltX: 0.42
    });
    progSolar.position.z = 2.2;
    g.add(progSolar);

    stationRoot.add(g);
    registerPart({
      spec: PART_SPEC_MAP.get('vv_progress_ms')!,
      root: g,
      basePosition: g.position.clone(),
      explode: {
        stage1Offset: new THREE.Vector3(0, 0, 17.5),
        stage2Offset: new THREE.Vector3(0, 0, 15.5),
        localOffset: new THREE.Vector3(0, 0, 7.5),
        yieldFromAssemblies: {
          ros: new THREE.Vector3(0, 0, 19.5),
          usos: new THREE.Vector3(0, 0, 5.5)
        },
        guideParentId: 'ros_zvezda'
      },
      meshes: collectMeshes(g),
      annotationOffset: new THREE.Vector3(0, 2.4, 1.8)
    });
  }

  // =========================================================================
  // 44. Crew Dragon #2 (Full Rotation Mode) — Harmony Zenith IDA-3 (0, +5.20, -7.62)
  // =========================================================================
  {
    const g = new THREE.Group();
    g.name = 'vv_dragon2';
    g.position.set(0, 5.2, -7.62);

    const cap = buildDragonCapsuleMeshes(mats);
    g.add(cap);

    // Trunk sits on top (+Y = 4.5 .. 8.1) and separates along +Y during Stage 2 / local explode!
    const trkGroup = new THREE.Group();
    trkGroup.position.set(0, 4.5, 0);
    const trk = buildDragonTrunkMeshes(mats);
    trkGroup.add(trk);
    g.add(trkGroup);

    g.add(
      createCurvedDecalMesh({
        radius: 1.72,
        width: 1.8,
        height: 0.56,
        cylinderAxis: 'y',
        facingDir: new THREE.Vector3(0, 0, -1),
        upDir: new THREE.Vector3(0, 1, 0),
        axialOffset: 2.4,
        title: 'DRAGON 2',
        subtitle: 'SPACEX · IDA-3',
        agency: 'SPACEX',
        accentColor: '#0284c7'
      })
    );

    stationRoot.add(g);
    registerPart({
      spec: PART_SPEC_MAP.get('vv_dragon2')!,
      root: g,
      basePosition: g.position.clone(),
      explode: {
        stage1Offset: new THREE.Vector3(0, 6.0, -5.5),
        stage2Offset: new THREE.Vector3(0, 3.5, -2.5),
        localOffset: new THREE.Vector3(0, 6.2, 0),
        yieldFromAssemblies: {
          usos: new THREE.Vector3(0, 2.5, -5.5)
        },
        guideParentId: 'usos_harmony'
      },
      meshes: collectMeshes(g),
      onExplodeUpdate: (_s1, s2, localAmt) => {
        trkGroup.position.y = 4.5 + Math.max(s2, localAmt) * 3.8;
      },
      annotationOffset: new THREE.Vector3(2.4, 5.0, 0)
    });
  }

  // =========================================================================
  // 45. Cygnus Enhanced (Full Rotation Mode) — Unity Nadir (0, -2.285, +7.00)
  //     Features iconic twin 3.7 m diameter circular fanfold UltraFlex solar arrays!
  // =========================================================================
  {
    const g = new THREE.Group();
    g.name = 'vv_cygnus';
    g.position.set(0, -2.285, 7.0);

    // Pressurized Cargo Module (PCM, L = 5.1 m, dia 3.07 m -> y = -0.15 .. -5.25)
    const pcm = makePressurizedModule({
      length: 5.1,
      radius: 1.535,
      axis: 'y',
      hullMat: mats.whippleHullLight,
      endCapMat: mats.whippleHull,
      ringMat: mats.dockingRingSteel,
      coneLength: 0.5,
      addHandrails: false
    });
    pcm.position.y = -2.6;
    g.add(pcm);

    // Service Module wrapped in crinkled gold MLI (L = 1.65 m -> y = -5.15 .. -6.80)
    const sm = new THREE.Mesh(
      new THREE.CylinderGeometry(1.38, 1.18, 1.65, 24),
      mats.mliGold
    );
    sm.position.y = -5.95;
    sm.castShadow = true;
    g.add(sm);

    const eng = new THREE.Mesh(
      new THREE.CylinderGeometry(0.28, 0.45, 0.45, 16),
      mats.trussDarkTitanium
    );
    eng.position.y = -6.92;
    g.add(eng);

    // Twin Iconic Circular 3.7 m Diameter UltraFlex Fanfold Solar Arrays (at y_local = -5.60, x = ±3.85)
    for (const side of [-1, 1] as const) {
      // Extending boom strut from Service Module out to fan hub
      g.add(
        makeStrut(
          new THREE.Vector3(side * 1.32, -5.6, 0),
          new THREE.Vector3(side * 3.85, -5.6, 0),
          0.08,
          mats.trussAluminum,
          8
        )
      );

      // Circular UltraFlex solar disc (diameter 3.7 m -> R = 1.85 m, thickness 0.05 m)
      const disc = new THREE.Mesh(
        new THREE.CylinderGeometry(1.85, 1.85, 0.05, 32),
        mats.cygnusUltraFlex
      );
      disc.name = `Cygnus_UltraFlex_${side < 0 ? 'Port' : 'Stbd'}`;
      disc.position.set(side * 3.85, -5.6, 0);
      // Tilt gracefully toward orbital sun (Z-facing with 25° tilt, flat thickness along local Y)
      disc.rotation.x = Math.PI * 0.35;
      disc.castShadow = true;
      disc.receiveShadow = true;
      g.add(disc);

      solarAuditEntries.push({
        id: disc.name,
        label: `天鹅座 UltraFlex 圆盘翼(${side < 0 ? '左' : '右'})`,
        kind: 'spacecraft_solar',
        groupKey: 'vv_cygnus',
        mesh: disc
      });
    }

    g.add(
      createCurvedDecalMesh({
        radius: 1.535,
        width: 2.1,
        height: 0.72,
        cylinderAxis: 'y',
        facingDir: new THREE.Vector3(0, 0, -1),
        upDir: new THREE.Vector3(0, 1, 0),
        axialOffset: -2.6,
        title: 'CYGNUS',
        subtitle: 'NORTHROP GRUMMAN',
        agency: 'NG',
        accentColor: '#1e3a8a'
      })
    );

    stationRoot.add(g);
    registerPart({
      spec: PART_SPEC_MAP.get('vv_cygnus')!,
      root: g,
      basePosition: g.position.clone(),
      explode: {
        stage1Offset: new THREE.Vector3(0, -6.0, 4.5),
        stage2Offset: new THREE.Vector3(0, -3.5, 2.0),
        localOffset: new THREE.Vector3(0, -6.5, 0),
        yieldFromAssemblies: {
          usos: new THREE.Vector3(0, -3.5, 4.5)
        },
        guideParentId: 'usos_unity'
      },
      meshes: collectMeshes(g),
      annotationOffset: new THREE.Vector3(0, -7.4, 0)
    });
  }
}
