import * as THREE from 'three';
import { PBRMaterialPack } from '../materials/proceduralTextures';

/** Creates a cylindrical strut connecting point a to point b */
export function makeStrut(
  a: THREE.Vector3,
  b: THREE.Vector3,
  radius: number,
  mat: THREE.Material,
  radialSegments = 6
): THREE.Mesh {
  const dir = new THREE.Vector3().subVectors(b, a);
  const len = dir.length();
  const geom = new THREE.CylinderGeometry(radius, radius, len, radialSegments);
  const mesh = new THREE.Mesh(geom, mat);
  mesh.position.copy(a).add(b).multiplyScalar(0.5);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

/**
 * Builds an authentic open-lattice aerospace truss segment along the X axis
 * with corner longerons, bay frame rings, and alternating diagonal cross-bracing.
 */
export function makeLatticeTrussX(params: {
  length: number;
  height: number;
  depth: number;
  bays: number;
  strutRadius?: number;
  matBeam: THREE.Material;
  matJoint: THREE.Material;
  addCoreBus?: boolean;
}): THREE.Group {
  const g = new THREE.Group();
  const { length, height, depth, bays, matBeam, matJoint } = params;
  const r = params.strutRadius ?? 0.085;
  const hx = length / 2;
  const hy = height / 2;
  const hz = depth / 2;

  // 4 corner longerons running full length along X
  const corners: Array<[number, number]> = [
    [-hy, -hz],
    [hy, -hz],
    [hy, hz],
    [-hy, hz]
  ];
  for (const [cy, cz] of corners) {
    g.add(
      makeStrut(
        new THREE.Vector3(-hx, cy, cz),
        new THREE.Vector3(hx, cy, cz),
        r * 1.15,
        matBeam,
        8
      )
    );
  }

  const bayLen = length / bays;
  for (let i = 0; i <= bays; i++) {
    const x = -hx + i * bayLen;
    // Rectangular cross-frame at each bay station
    for (let c = 0; c < 4; c++) {
      const [y1, z1] = corners[c];
      const [y2, z2] = corners[(c + 1) % 4];
      g.add(
        makeStrut(
          new THREE.Vector3(x, y1, z1),
          new THREE.Vector3(x, y2, z2),
          r * 0.9,
          matBeam,
          6
        )
      );
      // Corner titanium node gusset
      const node = new THREE.Mesh(new THREE.BoxGeometry(r * 3.1, r * 3.1, r * 3.1), matJoint);
      node.position.set(x, y1, z1);
      g.add(node);
    }

    // Diagonal cross-bracing on all 4 truss faces
    if (i < bays) {
      const xNext = x + bayLen;
      const flip = i % 2 === 0;
      const xa = flip ? x : xNext;
      const xb = flip ? xNext : x;
      // Forward (-Z) & Aft (+Z) diagonals
      g.add(makeStrut(new THREE.Vector3(xa, -hy, -hz), new THREE.Vector3(xb, hy, -hz), r * 0.72, matBeam, 6));
      g.add(makeStrut(new THREE.Vector3(xb, -hy, hz), new THREE.Vector3(xa, hy, hz), r * 0.72, matBeam, 6));
      // Zenith (+Y) & Nadir (-Y) diagonals
      g.add(makeStrut(new THREE.Vector3(xa, hy, -hz), new THREE.Vector3(xb, hy, hz), r * 0.72, matBeam, 6));
      g.add(makeStrut(new THREE.Vector3(xb, -hy, -hz), new THREE.Vector3(xa, -hy, hz), r * 0.72, matBeam, 6));
    }
  }

  // Internal utility cable/ammonia conduit spine
  if (params.addCoreBus !== false) {
    const bus = new THREE.Mesh(
      new THREE.BoxGeometry(length * 0.96, height * 0.24, depth * 0.26),
      matJoint
    );
    bus.castShadow = true;
    bus.receiveShadow = true;
    g.add(bus);
  }

  return g;
}

/**
 * Builds a pressurized cylindrical ISS module hull with tapered end cones,
 * CBM berthing rings, Whipple reinforcement ribs, and external EVA handrails.
 */
export function makePressurizedModule(params: {
  length: number;
  radius: number;
  axis: 'x' | 'y' | 'z';
  hullMat: THREE.Material;
  endCapMat: THREE.Material;
  ringMat: THREE.Material;
  coneLength?: number;
  addRibs?: number;
  addHandrails?: boolean;
  portFlanges?: Array<'posX' | 'negX' | 'posY' | 'negY' | 'posZ' | 'negZ'>;
}): THREE.Group {
  const g = new THREE.Group();
  const coneL = params.coneLength ?? Math.min(0.62, params.length * 0.14);
  const bodyL = Math.max(0.4, params.length - coneL * 2);
  const r = params.radius;
  const endR = r * 0.64;

  // Build along local Y, then orient to requested axis
  const core = new THREE.Group();

  const body = new THREE.Mesh(new THREE.CylinderGeometry(r, r, bodyL, 36), params.hullMat);
  body.castShadow = true;
  body.receiveShadow = true;
  core.add(body);

  // Positive & Negative end cones + CBM hatch collars
  for (const sign of [-1, 1]) {
    const cone = new THREE.Mesh(
      new THREE.CylinderGeometry(sign > 0 ? endR : r, sign > 0 ? r : endR, coneL, 32),
      params.endCapMat
    );
    cone.position.y = sign * (bodyL / 2 + coneL / 2);
    cone.castShadow = true;
    cone.receiveShadow = true;
    core.add(cone);

    const cbm = new THREE.Mesh(
      new THREE.CylinderGeometry(endR * 0.88, endR * 0.88, 0.14, 24),
      params.ringMat
    );
    cbm.position.y = sign * (params.length / 2 - 0.05);
    core.add(cbm);
  }

  // Structural reinforcement girth rings placed near ends so central curved decals remain 100% unobstructed
  const ribCount = params.addRibs ?? 2;
  const ribOffsets =
    ribCount <= 0
      ? []
      : ribCount === 1
        ? [0.42]
        : ribCount === 2
          ? [-0.42, 0.42]
          : [-0.44, -0.32, 0.32, 0.44];
  for (const t of ribOffsets) {
    const rib = new THREE.Mesh(
      new THREE.TorusGeometry(r + 0.025, 0.042, 8, 36),
      params.ringMat
    );
    rib.rotation.x = Math.PI / 2;
    rib.position.y = t * bodyL;
    core.add(rib);
  }

  // External EVA handrail strips
  if (params.addHandrails !== false && bodyL > 1.8) {
    for (let a = 0; a < 4; a++) {
      const ang = (a * Math.PI) / 2 + Math.PI / 4;
      const rail = new THREE.Mesh(
        new THREE.CylinderGeometry(0.022, 0.022, bodyL * 0.78, 6),
        params.ringMat
      );
      rail.position.set(Math.cos(ang) * (r + 0.09), 0, Math.sin(ang) * (r + 0.09));
      core.add(rail);
    }
  }

  if (params.axis === 'z') {
    core.rotation.x = Math.PI / 2;
  } else if (params.axis === 'x') {
    core.rotation.z = -Math.PI / 2;
  }
  g.add(core);

  // Optional radial CBM berthing port flanges on node modules
  if (params.portFlanges) {
    const portR = Math.min(1.08, r * 0.52);
    for (const face of params.portFlanges) {
      const flange = new THREE.Mesh(
        new THREE.CylinderGeometry(portR, portR * 1.08, 0.24, 24),
        params.ringMat
      );
      if (face === 'posX') {
        flange.rotation.z = -Math.PI / 2;
        flange.position.x = r - 0.04;
      } else if (face === 'negX') {
        flange.rotation.z = Math.PI / 2;
        flange.position.x = -(r - 0.04);
      } else if (face === 'posY') {
        flange.position.y = r - 0.04;
      } else if (face === 'negY') {
        flange.position.y = -(r - 0.04);
      } else if (face === 'posZ') {
        flange.rotation.x = Math.PI / 2;
        flange.position.z = r - 0.04;
      } else if (face === 'negZ') {
        flange.rotation.x = -Math.PI / 2;
        flange.position.z = -(r - 0.04);
      }
      g.add(flange);
    }
  }

  return g;
}

/**
 * Builds an aerospace high-reflectance WHITE Z-93 thermal radiator wing
 * consisting of articulated rectangular panels + scissor deployment beam.
 */
export function makeWhiteRadiatorWing(params: {
  length: number;
  width: number;
  panels: number;
  mats: PBRMaterialPack;
  namePrefix: string;
}): { group: THREE.Group; panelMesh: THREE.Mesh } {
  const g = new THREE.Group();
  const { length, width, panels, mats, namePrefix } = params;

  // Main aerospace-white Z-93 thermal louver sheet (extending along +Z from 0 to length)
  const panelGeom = new THREE.BoxGeometry(width, 0.08, length);
  const panelMesh = new THREE.Mesh(panelGeom, mats.radiatorWhite);
  panelMesh.name = `${namePrefix}_louver_panel`;
  panelMesh.position.set(0, 0, length / 2);
  panelMesh.castShadow = true;
  panelMesh.receiveShadow = true;
  g.add(panelMesh);

  // Scissor deployment beam along center (+Y slight offset) + white edge rails
  const beam = new THREE.Mesh(
    new THREE.BoxGeometry(0.16, 0.14, length),
    mats.trussAluminum
  );
  beam.position.set(0, 0.05, length / 2);
  g.add(beam);

  // Hinge divider bars between individual radiator panels
  const step = length / panels;
  for (let i = 0; i <= panels; i++) {
    const bar = new THREE.Mesh(
      new THREE.BoxGeometry(width + 0.06, 0.11, 0.06),
      mats.trussAluminum
    );
    bar.position.set(0, 0, i * step);
    g.add(bar);
  }

  // Base fluid header & rotary deployment box
  const baseBox = new THREE.Mesh(
    new THREE.BoxGeometry(width * 0.96, 0.48, 0.42),
    mats.whippleHullLight
  );
  baseBox.position.set(0, 0, -0.18);
  g.add(baseBox);

  return { group: g, panelMesh };
}

/**
 * Builds an articulated multi-joint space robotic arm (Canadarm2 / JEMRMS / ERA).
 */
export function makeRoboticArm(params: {
  points: THREE.Vector3[];
  boomRadius: number;
  mats: PBRMaterialPack;
}): THREE.Group {
  const g = new THREE.Group();
  const { points, boomRadius, mats } = params;

  for (let i = 0; i < points.length - 1; i++) {
    const a = points[i];
    const b = points[i + 1];
    g.add(makeStrut(a, b, boomRadius, mats.roboticWhite, 12));

    // Gold/titanium servo joint housing at each vertex
    const joint = new THREE.Mesh(
      new THREE.SphereGeometry(boomRadius * 1.48, 12, 12),
      mats.goldJointAccent
    );
    joint.position.copy(a);
    g.add(joint);

    // Camera / electronics pod near mid-elbow
    if (i === Math.floor(points.length / 2) - 1) {
      const camPod = new THREE.Mesh(
        new THREE.BoxGeometry(boomRadius * 2.4, boomRadius * 2.0, boomRadius * 3.0),
        mats.trussDarkTitanium
      );
      camPod.position.copy(a).lerp(b, 0.5).add(new THREE.Vector3(0, boomRadius * 1.6, 0));
      g.add(camPod);
    }
  }

  // Symmetric LEE (Latching End Effector) cylinders at both ends
  for (const idx of [0, points.length - 1]) {
    const end = points[idx];
    const adj = idx === 0 ? points[1] : points[points.length - 2];
    const dir = new THREE.Vector3().subVectors(end, adj).normalize();
    const lee = new THREE.Mesh(
      new THREE.CylinderGeometry(boomRadius * 1.38, boomRadius * 1.38, boomRadius * 3.4, 14),
      mats.dockingRingSteel
    );
    lee.position.copy(end);
    lee.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
    g.add(lee);
  }

  return g;
}

/** Collects all meshes inside a group for selection/highlight registration */
export function collectMeshes(root: THREE.Object3D): THREE.Mesh[] {
  const list: THREE.Mesh[] = [];
  root.traverse((obj) => {
    if ((obj as THREE.Mesh).isMesh) {
      list.push(obj as THREE.Mesh);
    }
  });
  return list;
}
