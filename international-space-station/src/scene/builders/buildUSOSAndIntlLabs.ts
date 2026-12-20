import * as THREE from 'three';
import { PART_SPEC_MAP } from '../../data/issCatalog';
import { RegisteredPart } from '../../data/types';
import { addDualSideDecals, createCurvedDecalMesh } from '../../materials/decalBuilder';
import { PBRMaterialPack } from '../../materials/proceduralTextures';
import {
  collectMeshes,
  makeLatticeTrussX,
  makePressurizedModule,
  makeRoboticArm
} from '../geometryHelpers';

/**
 * Helper to build a Pressurized Mating Adapter (PMA) + International Docking Adapter (IDA) stack
 * extending along local +Y from y = 0 to y = 2.96 m.
 */
function buildPMAWithIDA(mats: PBRMaterialPack): THREE.Group {
  const g = new THREE.Group();

  // PMA tapered conical tunnel (L = 1.86 m, radius 0.92 -> 0.78)
  const pmaCone = new THREE.Mesh(
    new THREE.CylinderGeometry(0.78, 0.94, 1.86, 24),
    mats.trussDarkTitanium
  );
  pmaCone.position.y = 0.93;
  pmaCone.castShadow = true;
  pmaCone.receiveShadow = true;
  g.add(pmaCone);

  // Silver MLI wrap band around PMA waist
  const pmaWrap = new THREE.Mesh(
    new THREE.CylinderGeometry(0.84, 0.9, 0.92, 24),
    mats.mliSilver
  );
  pmaWrap.position.y = 0.95;
  g.add(pmaWrap);

  // IDA (International Docking Adapter, L = 1.10 m, core R = 0.80, outer target ring R = 1.15)
  const idaBody = new THREE.Mesh(
    new THREE.CylinderGeometry(0.82, 0.8, 0.94, 24),
    mats.whippleHullLight
  );
  idaBody.position.y = 1.86 + 0.47;
  idaBody.castShadow = true;
  g.add(idaBody);

  // IDSS active docking petals & laser retroreflector ring at y = 2.90 m
  const idssRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.86, 0.11, 10, 28),
    mats.dockingRingSteel
  );
  idssRing.rotation.x = Math.PI / 2;
  idssRing.position.y = 2.86;
  g.add(idssRing);

  // 3 IDSS guide petals
  for (let i = 0; i < 3; i++) {
    const ang = (i * Math.PI * 2) / 3;
    const petal = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.18, 0.12), mats.goldJointAccent);
    petal.position.set(Math.cos(ang) * 0.92, 2.9, Math.sin(ang) * 0.92);
    petal.rotation.y = -ang;
    g.add(petal);
  }

  return g;
}

/**
 * Builds Group 3 (US Orbital Segment, 9 parts) and Group 4 (ESA/JAXA International Labs, 5 parts).
 */
export function buildUSOSAndIntlLabs(
  stationRoot: THREE.Group,
  mats: PBRMaterialPack,
  registerPart: (part: RegisteredPart) => void
): void {
  // =========================================================================
  // 16. Harmony (Node 2) — z in [-10.975, -4.265], center (0, 0, -7.62)
  // =========================================================================
  {
    const g = new THREE.Group();
    g.name = 'usos_harmony';
    g.position.set(0, 0, -7.62);

    g.add(
      makePressurizedModule({
        length: 6.71,
        radius: 2.24,
        axis: 'z',
        hullMat: mats.whippleHull,
        endCapMat: mats.whippleHullLight,
        ringMat: mats.dockingRingSteel,
        portFlanges: ['posX', 'negX', 'posY', 'negY']
      })
    );

    // PMA-2 + IDA-2 extending Forward (-Z) from z_local = -3.355 to -6.315 (world z = -13.935)
    const pma2 = buildPMAWithIDA(mats);
    pma2.rotation.x = -Math.PI / 2;
    pma2.position.set(0, 0, -3.355);
    g.add(pma2);

    // PMA-3 + IDA-3 extending Zenith (+Y) from y_local = +2.24 to +5.20 (world y = +5.20)
    const pma3 = buildPMAWithIDA(mats);
    pma3.position.set(0, 2.24, 0);
    g.add(pma3);

    // Upright curved decals on Starboard (+X) & Port (-X) slightly forward of radial CBM ports
    addDualSideDecals(g, {
      radius: 2.24,
      width: 2.3,
      height: 0.78,
      cylinderAxis: 'z',
      axialOffset: -1.65,
      title: 'HARMONY',
      subtitle: 'NODE 2 · NASA',
      agency: 'NASA',
      accentColor: '#0b3d91'
    });

    stationRoot.add(g);
    registerPart({
      spec: PART_SPEC_MAP.get('usos_harmony')!,
      root: g,
      basePosition: g.position.clone(),
      explode: {
        stage1Offset: new THREE.Vector3(0, 0, -5.5),
        stage2Offset: new THREE.Vector3(0, 0, -2.5),
        localOffset: new THREE.Vector3(0, 0, -5.5),
        guideParentId: 'usos_destiny'
      },
      meshes: collectMeshes(g),
      annotationOffset: new THREE.Vector3(0, 3.6, -2.0)
    });
  }

  // =========================================================================
  // 17. Destiny (US Laboratory) — Core Origin (0, 0, 0), z in [-4.265, +4.265]
  // =========================================================================
  {
    const g = new THREE.Group();
    g.name = 'usos_destiny';
    g.position.set(0, 0, 0);

    g.add(
      makePressurizedModule({
        length: 8.53,
        radius: 2.135,
        axis: 'z',
        hullMat: mats.whippleHull,
        endCapMat: mats.whippleHullLight,
        ringMat: mats.dockingRingSteel,
        addRibs: 3
      })
    );

    // WORF 20-inch Optical Research Window on Nadir (-Y) face with hinged debris shutter
    const worfFrame = new THREE.Mesh(
      new THREE.CylinderGeometry(0.46, 0.54, 0.24, 24),
      mats.trussDarkTitanium
    );
    worfFrame.position.set(0, -2.14, -0.4);
    g.add(worfFrame);

    const worfGlass = new THREE.Mesh(
      new THREE.CylinderGeometry(0.34, 0.34, 0.26, 24),
      mats.cupolaGlass
    );
    worfGlass.position.set(0, -2.14, -0.4);
    g.add(worfGlass);

    // Top S0 MTS mounting pads on Zenith (+Y) hull
    for (const sx of [-1.35, 1.35]) {
      for (const sz of [-1.45, 1.45]) {
        const pad = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.22, 0.5), mats.trussDarkTitanium);
        pad.position.set(sx, 2.08, sz);
        g.add(pad);
      }
    }

    // Upright decals on Starboard (+X) and Port (-X)
    addDualSideDecals(g, {
      radius: 2.135,
      width: 3.1,
      height: 1.0,
      cylinderAxis: 'z',
      axialOffset: 0,
      title: 'DESTINY',
      subtitle: 'U.S. LAB · NASA',
      agency: 'NASA',
      accentColor: '#0b3d91'
    });

    stationRoot.add(g);
    registerPart({
      spec: PART_SPEC_MAP.get('usos_destiny')!,
      root: g,
      basePosition: g.position.clone(),
      explode: {
        stage1Offset: new THREE.Vector3(0, 0, 0),
        stage2Offset: new THREE.Vector3(0, 0, 0),
        localOffset: new THREE.Vector3(0, 0, 0)
      },
      meshes: collectMeshes(g),
      annotationOffset: new THREE.Vector3(0, -2.8, 0)
    });
  }

  // =========================================================================
  // 18. Unity (Node 1) + Z1 Zenith Truss — z in [+4.265, +9.735], center (0, 0, +7.00)
  // =========================================================================
  {
    const g = new THREE.Group();
    g.name = 'usos_unity';
    g.position.set(0, 0, 7.0);

    g.add(
      makePressurizedModule({
        length: 5.47,
        radius: 2.285,
        axis: 'z',
        hullMat: mats.whippleHullLight,
        endCapMat: mats.whippleHull,
        ringMat: mats.dockingRingSteel,
        portFlanges: ['posX', 'negX', 'posY', 'negY']
      })
    );

    // Z1 Truss (4.2 × 4.2 × 4.2 m) mounted atop Unity Zenith (y = +2.285 .. +6.5)
    const z1 = new THREE.Group();
    z1.position.set(0, 4.35, 0);
    z1.add(
      makeLatticeTrussX({
        length: 4.1,
        height: 4.0,
        depth: 4.0,
        bays: 2,
        strutRadius: 0.08,
        matBeam: mats.trussAluminum,
        matJoint: mats.trussDarkTitanium
      })
    );

    // 4 Control Moment Gyroscopes (CMG spheres inside Z1)
    for (const cx of [-0.9, 0.9]) {
      for (const cz of [-0.9, 0.9]) {
        const cmg = new THREE.Mesh(new THREE.SphereGeometry(0.55, 16, 16), mats.mliGold);
        cmg.position.set(cx, 0, cz);
        z1.add(cmg);
      }
    }

    // Ku-band high-gain dish atop Z1
    const kuDish = new THREE.Mesh(
      new THREE.CylinderGeometry(1.05, 0.16, 0.34, 24),
      mats.whippleHullLight
    );
    kuDish.position.set(0, 2.65, 0.5);
    kuDish.rotation.x = 0.25;
    z1.add(kuDish);
    g.add(z1);

    // Upright decals on Starboard/Port upper flanks
    addDualSideDecals(g, {
      radius: 2.285,
      width: 2.1,
      height: 0.72,
      cylinderAxis: 'z',
      axialOffset: 1.5,
      title: 'UNITY',
      subtitle: 'NODE 1 · NASA',
      agency: 'NASA',
      accentColor: '#0b3d91'
    });

    stationRoot.add(g);
    registerPart({
      spec: PART_SPEC_MAP.get('usos_unity')!,
      root: g,
      basePosition: g.position.clone(),
      explode: {
        stage1Offset: new THREE.Vector3(0, 0, 4.5),
        stage2Offset: new THREE.Vector3(0, 0, 2.0),
        localOffset: new THREE.Vector3(0, 0, 4.5),
        guideParentId: 'usos_destiny'
      },
      meshes: collectMeshes(g),
      annotationOffset: new THREE.Vector3(0, 6.8, 0)
    });
  }

  // =========================================================================
  // 20. Quest Joint Airlock — Unity Starboard (+X), center (+5.035, 0, +7.00)
  // =========================================================================
  {
    const g = new THREE.Group();
    g.name = 'usos_quest';
    g.position.set(5.035, 0, 7.0);

    // Equipment Lock (larger cylinder, inboard -X half: x_local -2.75 .. +0.65, L = 3.4 m, R = 2.0 m)
    const eqLock = makePressurizedModule({
      length: 3.4,
      radius: 2.0,
      axis: 'x',
      hullMat: mats.whippleHull,
      endCapMat: mats.whippleHullLight,
      ringMat: mats.dockingRingSteel,
      coneLength: 0.35
    });
    eqLock.position.x = -1.05;
    g.add(eqLock);

    // Crew Lock (narrower cylinder, outboard +X half: x_local +0.65 .. +2.75, L = 2.1 m, R = 1.05 m)
    const crewLock = makePressurizedModule({
      length: 2.1,
      radius: 1.05,
      axis: 'x',
      hullMat: mats.whippleHullLight,
      endCapMat: mats.dockingRingSteel,
      ringMat: mats.dockingRingSteel,
      coneLength: 0.25,
      addHandrails: false
    });
    crewLock.position.x = 1.7;
    g.add(crewLock);

    // Iconic 4 High-Pressure O2 / N2 Spherical Gas Tanks strapped around the Crew Lock!
    const tankAngles = [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];
    tankAngles.forEach((ang, idx) => {
      const tank = new THREE.Mesh(
        new THREE.SphereGeometry(0.48, 20, 16),
        idx % 2 === 0 ? mats.tankCarbonWhite : mats.mliGold
      );
      tank.position.set(1.55, Math.sin(ang) * 1.48, Math.cos(ang) * 1.48);
      tank.castShadow = true;
      g.add(tank);

      // Tank mounting collar
      const strap = new THREE.Mesh(
        new THREE.TorusGeometry(0.49, 0.04, 8, 20),
        mats.trussDarkTitanium
      );
      strap.position.copy(tank.position);
      strap.rotation.y = Math.PI / 2;
      g.add(strap);
    });

    addDualSideDecals(g, {
      radius: 2.0,
      width: 2.1,
      height: 0.72,
      cylinderAxis: 'x',
      axialOffset: -1.05,
      title: 'QUEST',
      subtitle: 'JOINT AIRLOCK',
      agency: 'NASA',
      accentColor: '#0b3d91'
    });

    stationRoot.add(g);
    registerPart({
      spec: PART_SPEC_MAP.get('usos_quest')!,
      root: g,
      basePosition: g.position.clone(),
      explode: {
        stage1Offset: new THREE.Vector3(0, 0, 4.5),
        stage2Offset: new THREE.Vector3(5.8, 0, 2.0),
        localOffset: new THREE.Vector3(5.8, 0, 4.5),
        guideParentId: 'usos_unity'
      },
      meshes: collectMeshes(g),
      annotationOffset: new THREE.Vector3(1.2, 2.6, 0)
    });
  }

  // =========================================================================
  // 21. Tranquility (Node 3) — Unity Port (-X), center (-5.64, 0, +7.00)
  // =========================================================================
  {
    const g = new THREE.Group();
    g.name = 'usos_tranquility';
    g.position.set(-5.64, 0, 7.0);

    g.add(
      makePressurizedModule({
        length: 6.71,
        radius: 2.24,
        axis: 'x',
        hullMat: mats.whippleHull,
        endCapMat: mats.whippleHullLight,
        ringMat: mats.dockingRingSteel,
        portFlanges: ['posZ', 'negZ', 'posY', 'negY']
      })
    );

    // PDGF parked on Zenith port
    const pdgf = new THREE.Mesh(
      new THREE.CylinderGeometry(0.45, 0.52, 0.35, 16),
      mats.goldJointAccent
    );
    pdgf.position.set(0, 2.38, 0);
    g.add(pdgf);

    addDualSideDecals(g, {
      radius: 2.24,
      width: 2.3,
      height: 0.78,
      cylinderAxis: 'x',
      axialOffset: -1.65,
      title: 'TRANQUILITY',
      subtitle: 'NODE 3 · NASA',
      agency: 'NASA',
      accentColor: '#0b3d91'
    });

    stationRoot.add(g);
    registerPart({
      spec: PART_SPEC_MAP.get('usos_tranquility')!,
      root: g,
      basePosition: g.position.clone(),
      explode: {
        stage1Offset: new THREE.Vector3(0, 0, 4.5),
        stage2Offset: new THREE.Vector3(-5.2, 0, 2.0),
        localOffset: new THREE.Vector3(-5.5, 0, 4.5),
        guideParentId: 'usos_unity'
      },
      meshes: collectMeshes(g),
      annotationOffset: new THREE.Vector3(0, 2.8, 0)
    });
  }

  // =========================================================================
  // 19. PMM Leonardo — Tranquility Forward (-Z), center (-5.64, 0, +1.46)
  //     (Official post-May 2015 NASA configuration, freeing Unity Nadir for Cygnus!)
  // =========================================================================
  {
    const g = new THREE.Group();
    g.name = 'usos_pmm';
    g.position.set(-5.64, 0, 1.46);

    g.add(
      makePressurizedModule({
        length: 6.6,
        radius: 2.24,
        axis: 'z',
        hullMat: mats.whippleHullLight,
        endCapMat: mats.mliSilver,
        ringMat: mats.dockingRingSteel,
        addRibs: 3
      })
    );

    addDualSideDecals(g, {
      radius: 2.24,
      width: 2.7,
      height: 0.9,
      cylinderAxis: 'z',
      axialOffset: 0,
      title: 'LEONARDO',
      subtitle: 'PMM · NASA / ASI',
      agency: 'NASA',
      accentColor: '#1d4ed8'
    });

    stationRoot.add(g);
    registerPart({
      spec: PART_SPEC_MAP.get('usos_pmm')!,
      root: g,
      basePosition: g.position.clone(),
      explode: {
        stage1Offset: new THREE.Vector3(0, 0, 4.5),
        stage2Offset: new THREE.Vector3(-5.2, 0, -4.5),
        localOffset: new THREE.Vector3(-5.5, 0, -2.5),
        guideParentId: 'usos_tranquility'
      },
      meshes: collectMeshes(g),
      annotationOffset: new THREE.Vector3(-2.4, 2.2, 0)
    });
  }

  // =========================================================================
  // 22. Cupola — Tranquility Nadir (-Y), center (-5.64, -2.24, +7.00)
  //     Iconic 7-window observation dome (1 circular nadir + 6 trapezoidal) + open shutters!
  // =========================================================================
  {
    const g = new THREE.Group();
    g.name = 'usos_cupola';
    g.position.set(-5.64, -2.24, 7.0);

    // Base forging collar ring (dia 2.95 m, height 0.42 m)
    const baseRing = new THREE.Mesh(
      new THREE.CylinderGeometry(1.48, 1.44, 0.42, 24),
      mats.cupolaFrame
    );
    baseRing.position.y = -0.21;
    baseRing.castShadow = true;
    g.add(baseRing);

    // Hexagonal tapered dome shell (height 1.08 m, bottom top-cap radius 0.88 m)
    const domeShell = new THREE.Mesh(
      new THREE.CylinderGeometry(1.42, 0.92, 1.05, 6),
      mats.cupolaFrame
    );
    domeShell.position.y = -0.94;
    domeShell.castShadow = true;
    g.add(domeShell);

    // Central circular 80 cm Nadir Earth-facing main window (Window #7)
    const nadirGlass = new THREE.Mesh(
      new THREE.CylinderGeometry(0.46, 0.46, 0.08, 24),
      mats.cupolaGlass
    );
    nadirGlass.position.y = -1.48;
    g.add(nadirGlass);

    const nadirBezel = new THREE.Mesh(
      new THREE.TorusGeometry(0.48, 0.06, 10, 24),
      mats.trussDarkTitanium
    );
    nadirBezel.rotation.x = Math.PI / 2;
    nadirBezel.position.y = -1.48;
    g.add(nadirBezel);

    // 6 Trapezoidal Side Observation Windows + Hinged Protective Metal Shutters (open 65°)
    for (let i = 0; i < 6; i++) {
      const ang = (i * Math.PI) / 3 + Math.PI / 6;
      const winGroup = new THREE.Group();
      winGroup.rotation.y = ang;
      g.add(winGroup);

      // Sloped trapezoidal window pane hugging each face of the hexagonal frustum
      // Face center at r = 1.06 m, y = -0.92 m, slope = atan2(1.42 - 0.92, 1.05) ≈ 25.4°
      const slope = Math.atan2(0.5, 1.05);
      const trapShape = new THREE.Shape();
      trapShape.moveTo(-0.46, 0.34);
      trapShape.lineTo(0.46, 0.34);
      trapShape.lineTo(0.32, -0.34);
      trapShape.lineTo(-0.32, -0.34);
      trapShape.closePath();

      const paneGeom = new THREE.ExtrudeGeometry(trapShape, {
        depth: 0.05,
        bevelEnabled: false
      });
      const pane = new THREE.Mesh(paneGeom, mats.cupolaGlass);
      pane.position.set(0, -0.92, 1.04);
      pane.rotation.x = slope;
      winGroup.add(pane);

      // Outer dark titanium window frame mullions
      const frame = new THREE.Mesh(
        new THREE.BoxGeometry(0.98, 0.09, 0.09),
        mats.trussDarkTitanium
      );
      frame.position.set(0, -0.56, 1.24);
      winGroup.add(frame);

      // Hinged protective aluminum shutter door swung open at the top hinge!
      const shutterPivot = new THREE.Group();
      shutterPivot.position.set(0, -0.54, 1.27);
      // Open outward so both the shiny shutter & dark-blue quartz glass are unmistakably visible!
      shutterPivot.rotation.x = -Math.PI * 0.44;
      const shutter = new THREE.Mesh(
        new THREE.BoxGeometry(0.84, 0.66, 0.05),
        mats.whippleHullLight
      );
      shutter.position.set(0, -0.33, 0.03);
      shutter.castShadow = true;
      shutterPivot.add(shutter);
      winGroup.add(shutterPivot);
    }

    stationRoot.add(g);
    registerPart({
      spec: PART_SPEC_MAP.get('usos_cupola')!,
      root: g,
      basePosition: g.position.clone(),
      explode: {
        stage1Offset: new THREE.Vector3(0, 0, 4.5),
        stage2Offset: new THREE.Vector3(-5.2, -4.5, 2.0),
        localOffset: new THREE.Vector3(-5.5, -4.8, 4.5),
        guideParentId: 'usos_tranquility'
      },
      meshes: collectMeshes(g),
      annotationOffset: new THREE.Vector3(0, -2.0, 0)
    });
  }

  // =========================================================================
  // 23. BEAM (Bigelow Expandable Activity Module) — Tranquility Aft (+Z), center (-5.64, 0, +11.245)
  // =========================================================================
  {
    const g = new THREE.Group();
    g.name = 'usos_beam';
    g.position.set(-5.64, 0, 11.245);

    // Rounded pill-shaped expandable Vectran habitat (L = 4.01 m, R = 1.615 m)
    const core = new THREE.Group();
    const mid = new THREE.Mesh(
      new THREE.CylinderGeometry(1.615, 1.615, 2.1, 28),
      mats.beamFabric
    );
    mid.castShadow = true;
    mid.receiveShadow = true;
    core.add(mid);

    for (const s of [-1, 1]) {
      const dome = new THREE.Mesh(
        new THREE.SphereGeometry(1.615, 24, 14, 0, Math.PI * 2, s > 0 ? 0 : Math.PI / 2, Math.PI / 2),
        mats.beamFabric
      );
      dome.scale.y = 0.58;
      dome.position.y = s * 1.05;
      core.add(dome);
    }
    const cbmCollar = new THREE.Mesh(
      new THREE.CylinderGeometry(1.02, 1.08, 0.45, 20),
      mats.dockingRingSteel
    );
    cbmCollar.position.y = -1.85;
    core.add(cbmCollar);

    core.rotation.x = Math.PI / 2;
    g.add(core);

    addDualSideDecals(g, {
      radius: 1.615,
      width: 1.6,
      height: 0.56,
      cylinderAxis: 'z',
      axialOffset: 0,
      title: 'BEAM',
      subtitle: 'EXPANDABLE',
      agency: 'BIGELOW',
      accentColor: '#475569'
    });

    stationRoot.add(g);
    registerPart({
      spec: PART_SPEC_MAP.get('usos_beam')!,
      root: g,
      basePosition: g.position.clone(),
      explode: {
        stage1Offset: new THREE.Vector3(0, 0, 4.5),
        stage2Offset: new THREE.Vector3(-5.2, 0, 7.2),
        localOffset: new THREE.Vector3(-5.5, 0, 9.8),
        guideParentId: 'usos_tranquility'
      },
      meshes: collectMeshes(g),
      annotationOffset: new THREE.Vector3(0, 2.0, 0)
    });
  }

  // =========================================================================
  // 24. Bishop Commercial Airlock — Tranquility Port (-X), center (-9.895, 0, +7.00)
  // =========================================================================
  {
    const g = new THREE.Group();
    g.name = 'usos_bishop';
    g.position.set(-9.895, 0, 7.0);

    // Bell-shaped airlock dome extending toward -X (L = 1.80 m, base R = 1.005 m)
    const bell = new THREE.Group();
    const base = new THREE.Mesh(
      new THREE.CylinderGeometry(0.95, 1.005, 1.0, 24),
      mats.whippleHullLight
    );
    base.position.y = 0.4;
    base.castShadow = true;
    bell.add(base);

    const cap = new THREE.Mesh(
      new THREE.SphereGeometry(0.95, 24, 14, 0, Math.PI * 2, 0, Math.PI / 2),
      mats.mliSilver
    );
    cap.scale.y = 0.85;
    cap.position.y = 0.9;
    bell.add(cap);

    // Top Canadarm2 grapple fixture on bell apex
    const grapple = new THREE.Mesh(
      new THREE.CylinderGeometry(0.28, 0.34, 0.22, 14),
      mats.goldJointAccent
    );
    grapple.position.y = 1.72;
    bell.add(grapple);

    // Orient bell apex toward -X (Port)
    bell.rotation.z = Math.PI / 2;
    bell.position.x = 0.9;
    g.add(bell);

    stationRoot.add(g);
    registerPart({
      spec: PART_SPEC_MAP.get('usos_bishop')!,
      root: g,
      basePosition: g.position.clone(),
      explode: {
        stage1Offset: new THREE.Vector3(0, 0, 4.5),
        stage2Offset: new THREE.Vector3(-9.8, 0, 2.0),
        localOffset: new THREE.Vector3(-10.2, 0, 4.5),
        guideParentId: 'usos_tranquility'
      },
      meshes: collectMeshes(g),
      annotationOffset: new THREE.Vector3(-1.0, 1.4, 0)
    });
  }

  // =========================================================================
  // GROUP 4: INTERNATIONAL PARTNER LABS (ESA Columbus + JAXA Kibo 4-part)
  // =========================================================================

  // 25. Columbus (ESA) — Harmony Starboard (+X), center (+5.675, 0, -7.62)
  {
    const g = new THREE.Group();
    g.name = 'lab_columbus';
    g.position.set(5.675, 0, -7.62);

    g.add(
      makePressurizedModule({
        length: 6.87,
        radius: 2.24,
        axis: 'x',
        hullMat: mats.whippleHull,
        endCapMat: mats.whippleHullLight,
        ringMat: mats.dockingRingSteel,
        addRibs: 3
      })
    );

    // Columbus External Payload Facility (CEPF) & Bartolomeo platform on outboard (+X) endcone
    const bartolomeo = new THREE.Mesh(
      new THREE.BoxGeometry(1.1, 1.5, 2.2),
      mats.mliGold
    );
    bartolomeo.position.set(3.45, -0.35, -0.45);
    bartolomeo.castShadow = true;
    g.add(bartolomeo);

    for (const py of [1.15, -1.15]) {
      const cepf = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.72, 0.95), mats.whippleHullLight);
      cepf.position.set(3.3, py, 0.55);
      g.add(cepf);
    }

    // Upright ESA Columbus decals on BOTH Forward (-Z) & Aft (+Z) flanks
    addDualSideDecals(g, {
      radius: 2.24,
      width: 3.1,
      height: 1.02,
      cylinderAxis: 'x',
      axialOffset: 0,
      title: 'COLUMBUS',
      subtitle: 'ESA · EUROPEAN LAB',
      agency: 'ESA',
      accentColor: '#003247'
    });

    stationRoot.add(g);
    registerPart({
      spec: PART_SPEC_MAP.get('lab_columbus')!,
      root: g,
      basePosition: g.position.clone(),
      explode: {
        stage1Offset: new THREE.Vector3(3.5, 0, -5.5),
        stage2Offset: new THREE.Vector3(5.5, 0, -2.5),
        localOffset: new THREE.Vector3(6.8, 0, 0),
        yieldFromAssemblies: {
          usos: new THREE.Vector3(0, 0, -5.5)
        },
        guideParentId: 'usos_harmony'
      },
      meshes: collectMeshes(g),
      annotationOffset: new THREE.Vector3(0.4, 2.8, 0)
    });
  }

  // 26. Kibo PM (JAXA Pressurized Module) — Harmony Port (-X), center (-7.835, 0, -7.62)
  {
    const g = new THREE.Group();
    g.name = 'lab_kibo_pm';
    g.position.set(-7.835, 0, -7.62);

    g.add(
      makePressurizedModule({
        length: 11.19,
        radius: 2.2,
        axis: 'x',
        hullMat: mats.whippleHullLight,
        endCapMat: mats.whippleHull,
        ringMat: mats.dockingRingSteel,
        addRibs: 4,
        portFlanges: ['posY']
      })
    );

    // Kibo science airlock drum on outboard (-X) endplate
    const airlock = new THREE.Mesh(
      new THREE.CylinderGeometry(0.68, 0.72, 0.9, 20),
      mats.dockingRingSteel
    );
    airlock.rotation.z = Math.PI / 2;
    airlock.position.set(-5.65, -0.35, 0);
    g.add(airlock);

    // Upright JAXA KIBO decals on BOTH Forward (-Z) & Aft (+Z) flanks
    addDualSideDecals(g, {
      radius: 2.2,
      width: 3.6,
      height: 1.05,
      cylinderAxis: 'x',
      axialOffset: -0.6,
      title: 'KIBO · きぼう',
      subtitle: 'JAXA · JEM-PM',
      agency: 'JAXA',
      accentColor: '#00479d'
    });

    stationRoot.add(g);
    registerPart({
      spec: PART_SPEC_MAP.get('lab_kibo_pm')!,
      root: g,
      basePosition: g.position.clone(),
      explode: {
        stage1Offset: new THREE.Vector3(-3.5, 0, -5.5),
        stage2Offset: new THREE.Vector3(-4.5, 0, -2.5),
        localOffset: new THREE.Vector3(-5.8, 0, 0),
        yieldFromAssemblies: {
          usos: new THREE.Vector3(0, 0, -5.5)
        },
        guideParentId: 'usos_harmony'
      },
      meshes: collectMeshes(g),
      annotationOffset: new THREE.Vector3(-1.0, -2.9, 0)
    });
  }

  // 27. Kibo ELM-PS (Zenith Logistics Module) — atop Kibo PM at (-6.50, +4.30, -7.62)
  {
    const g = new THREE.Group();
    g.name = 'lab_kibo_elm';
    g.position.set(-6.5, 4.3, -7.62);

    g.add(
      makePressurizedModule({
        length: 4.2,
        radius: 2.2,
        axis: 'y',
        hullMat: mats.whippleHullLight,
        endCapMat: mats.whippleHull,
        ringMat: mats.dockingRingSteel,
        coneLength: 0.42
      })
    );

    // Upright decals on vertical cylinder (Forward -Z and Port -X)
    g.add(
      createCurvedDecalMesh({
        radius: 2.2,
        width: 2.4,
        height: 0.85,
        cylinderAxis: 'y',
        facingDir: new THREE.Vector3(0, 0, -1),
        upDir: new THREE.Vector3(0, 1, 0),
        title: 'ELM-PS',
        subtitle: 'JAXA · KIBO',
        agency: 'JAXA',
        accentColor: '#00479d'
      })
    );
    g.add(
      createCurvedDecalMesh({
        radius: 2.2,
        width: 2.4,
        height: 0.85,
        cylinderAxis: 'y',
        facingDir: new THREE.Vector3(0, 0, 1),
        upDir: new THREE.Vector3(0, 1, 0),
        title: 'ELM-PS',
        subtitle: 'JAXA · KIBO',
        agency: 'JAXA',
        accentColor: '#00479d'
      })
    );

    stationRoot.add(g);
    registerPart({
      spec: PART_SPEC_MAP.get('lab_kibo_elm')!,
      root: g,
      basePosition: g.position.clone(),
      explode: {
        stage1Offset: new THREE.Vector3(-3.5, 0, -5.5),
        stage2Offset: new THREE.Vector3(-4.5, 4.8, -2.5),
        localOffset: new THREE.Vector3(-5.8, 4.6, 0),
        yieldFromAssemblies: {
          usos: new THREE.Vector3(0, 0, -5.5)
        },
        guideParentId: 'lab_kibo_pm'
      },
      meshes: collectMeshes(g),
      annotationOffset: new THREE.Vector3(0, 2.7, 0)
    });
  }

  // 28. Kibo JEM-EF (Exposed Facility "Space Porch") — Port end of Kibo PM at (-16.23, -0.20, -7.62)
  {
    const g = new THREE.Group();
    g.name = 'lab_kibo_ef';
    g.position.set(-16.23, -0.2, -7.62);

    // Main exposed box deck (5.6 × 1.15 × 4.6 m)
    const deck = new THREE.Mesh(
      new THREE.BoxGeometry(5.5, 1.15, 4.5),
      mats.whippleHullLight
    );
    deck.castShadow = true;
    deck.receiveShadow = true;
    g.add(deck);

    // Open perimeter frame rails + EFU docking flange on +X side
    const efuCollar = new THREE.Mesh(
      new THREE.CylinderGeometry(0.75, 0.85, 0.45, 18),
      mats.dockingRingSteel
    );
    efuCollar.rotation.z = Math.PI / 2;
    efuCollar.position.set(2.8, 0.2, 0);
    g.add(efuCollar);

    // 8 Detailed Exposed Scientific Payload Units (MAXI, CALET, NICER/OCO-3 style boxes wrapped in gold/silver MLI & white louvers)
    const payloadCoords: Array<[number, number, number, number, number, THREE.Material]> = [
      [-1.7, 1.1, -1.45, 1.2, 1.1, mats.mliGold],
      [0.0, 1.0, -1.5, 1.2, 0.95, mats.whippleHull],
      [1.6, 1.15, -1.45, 1.1, 1.2, mats.mliSilver],
      [-1.7, 1.05, 1.45, 1.2, 1.0, mats.whippleHullLight],
      [0.1, 1.25, 1.45, 1.3, 1.35, mats.mliGold],
      [1.7, 0.95, 1.45, 1.0, 0.85, mats.mliSilver],
      [-2.8, 0.2, -0.9, 0.85, 1.1, mats.radiatorWhite],
      [-2.8, 0.2, 0.95, 0.85, 1.1, mats.mliGold]
    ];
    for (const [px, py, pz, sx, sy, mat] of payloadCoords) {
      const box = new THREE.Mesh(new THREE.BoxGeometry(sx, sy, 1.1), mat);
      box.position.set(px, py, pz);
      box.castShadow = true;
      g.add(box);
    }

    stationRoot.add(g);
    registerPart({
      spec: PART_SPEC_MAP.get('lab_kibo_ef')!,
      root: g,
      basePosition: g.position.clone(),
      explode: {
        stage1Offset: new THREE.Vector3(-3.5, 0, -5.5),
        stage2Offset: new THREE.Vector3(-10.2, 0, -2.5),
        localOffset: new THREE.Vector3(-11.8, 0, 0),
        yieldFromAssemblies: {
          usos: new THREE.Vector3(0, 0, -5.5)
        },
        guideParentId: 'lab_kibo_pm'
      },
      meshes: collectMeshes(g),
      annotationOffset: new THREE.Vector3(-1.5, 2.2, 0)
    });
  }

  // 29. Kibo JEMRMS (10 m Main Arm + 2.2 m Small Fine Arm) — (-13.10, +1.50, -5.85)
  {
    const g = new THREE.Group();
    g.name = 'lab_kibo_rms';
    g.position.set(-13.1, 1.5, -5.85);

    // 10.0 m Main Arm reaching out over JEM-EF
    const mainArmPts = [
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(-0.3, 0.7, 0.3),
      new THREE.Vector3(-4.2, 2.5, -0.5), // ~4.6 m upper boom
      new THREE.Vector3(-8.4, 0.8, -1.6), // ~4.7 m lower boom
      new THREE.Vector3(-9.1, 0.2, -1.8)  // wrist + SFA fine arm tip
    ];
    g.add(makeRoboticArm({ points: mainArmPts, boomRadius: 0.135, mats }));

    // 2.2 m Small Fine Arm (SFA) docked at tip
    g.add(
      makeRoboticArm({
        points: [
          new THREE.Vector3(-9.1, 0.2, -1.8),
          new THREE.Vector3(-8.5, -0.6, -2.4),
          new THREE.Vector3(-7.6, -0.9, -2.0)
        ],
        boomRadius: 0.075,
        mats
      })
    );

    stationRoot.add(g);
    registerPart({
      spec: PART_SPEC_MAP.get('lab_kibo_rms')!,
      root: g,
      basePosition: g.position.clone(),
      explode: {
        stage1Offset: new THREE.Vector3(-3.5, 0, -5.5),
        stage2Offset: new THREE.Vector3(-7.2, 4.2, -1.0),
        localOffset: new THREE.Vector3(-8.2, 4.4, 2.2),
        yieldFromAssemblies: {
          usos: new THREE.Vector3(0, 0, -5.5)
        },
        guideParentId: 'lab_kibo_pm'
      },
      meshes: collectMeshes(g),
      annotationOffset: new THREE.Vector3(-4.5, 3.1, -0.8)
    });
  }
}
