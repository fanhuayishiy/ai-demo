import * as THREE from 'three';
import { MBP } from '../config/geometry';
import { MacBookMaterialLibrary } from './materials';

/** Create a 2D rounded rectangle THREE.Shape centered at (cx, cy). */
export function createRoundedRectShape(
  w: number,
  h: number,
  r: number,
  cx = 0,
  cy = 0
): THREE.Shape {
  const s = new THREE.Shape();
  const x0 = cx - w / 2;
  const x1 = cx + w / 2;
  const y0 = cy - h / 2;
  const y1 = cy + h / 2;
  const cr = Math.min(r, w / 2, h / 2);

  s.moveTo(x0 + cr, y0);
  s.lineTo(x1 - cr, y0);
  s.quadraticCurveTo(x1, y0, x1, y0 + cr);
  s.lineTo(x1, y1 - cr);
  s.quadraticCurveTo(x1, y1, x1 - cr, y1);
  s.lineTo(x0 + cr, y1);
  s.quadraticCurveTo(x0, y1, x0, y1 - cr);
  s.lineTo(x0, y0 + cr);
  s.quadraticCurveTo(x0, y0, x0 + cr, y0);
  return s;
}

/** Create a clockwise hole Path for rounded rect / stadium cutouts. */
function createRoundedRectHole(cx: number, cy: number, w: number, h: number, r: number): THREE.Path {
  const p = new THREE.Path();
  const x0 = cx - w / 2;
  const x1 = cx + w / 2;
  const y0 = cy - h / 2;
  const y1 = cy + h / 2;
  const cr = Math.min(r, w / 2, h / 2);

  p.moveTo(x0 + cr, y0);
  p.quadraticCurveTo(x0, y0, x0, y0 + cr);
  p.lineTo(x0, y1 - cr);
  p.quadraticCurveTo(x0, y1, x0 + cr, y1);
  p.lineTo(x1 - cr, y1);
  p.quadraticCurveTo(x1, y1, x1, y1 - cr);
  p.lineTo(x1, y0 + cr);
  p.quadraticCurveTo(x1, y0, x1 - cr, y0);
  p.lineTo(x0 + cr, y0);
  return p;
}

/** Create authentic trapezoidal HDMI Type-A opening Path (wider top, tapered bottom). */
function createHdmiPath(cx: number, cy: number, w: number, h: number, asShape = false): THREE.Shape | THREE.Path {
  const hw = w / 2;
  const hh = h / 2;
  const stepY = hh * 0.25;
  const insetBottom = 1.65;

  const pts: [number, number][] = [
    [cx - hw, cy + hh],
    [cx + hw, cy + hh],
    [cx + hw, cy - stepY],
    [cx + hw - insetBottom, cy - hh],
    [cx - hw + insetBottom, cy - hh],
    [cx - hw, cy - stepY],
  ];

  const path = asShape ? new THREE.Shape() : new THREE.Path();
  if (asShape) {
    path.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) path.lineTo(pts[i][0], pts[i][1]);
    path.closePath();
  } else {
    // Clockwise hole winding
    path.moveTo(pts[0][0], pts[0][1]);
    for (let i = pts.length - 1; i >= 1; i--) path.lineTo(pts[i][0], pts[i][1]);
    path.closePath();
  }
  return path;
}

/**
 * Sample ordered perimeter points (CCW from top-down view, X-Z plane) around a rounded rectangle.
 * Extra dense sampling along front thumb notch and rear hinge bay edges for CNC sharpness.
 */
function samplePerimeterXZ(halfW: number, halfD: number, cornerR: number): { x: number; z: number }[] {
  const pts: { x: number; z: number }[] = [];
  const arcSegs = 14;

  const pushArc = (cx: number, cz: number, startA: number, endA: number) => {
    for (let i = 0; i <= arcSegs; i++) {
      const a = startA + ((endA - startA) * i) / arcSegs;
      pts.push({ x: cx + Math.cos(a) * cornerR, z: cz + Math.sin(a) * cornerR });
    }
  };

  // Front-right corner (+X, +Z) -> Front-left (-X, +Z) -> Rear-left (-X, -Z) -> Rear-right (+X, -Z)
  // 1. Front-right arc (0 to PI/2)
  pushArc(halfW - cornerR, halfD - cornerR, 0, Math.PI / 2);

  // 2. Front edge (+Z), with dense sampling across thumb notch [-48, +48]
  const frontXs = [
    halfW - cornerR - 12,
    80,
    54,
    47,
    44,
    40,
    34,
    24,
    12,
    0,
    -12,
    -24,
    -34,
    -40,
    -44,
    -47,
    -54,
    -80,
    -(halfW - cornerR - 12),
  ];
  for (const x of frontXs) pts.push({ x, z: halfD });

  // 3. Front-left arc (PI/2 to PI)
  pushArc(-(halfW - cornerR), halfD - cornerR, Math.PI / 2, Math.PI);

  // 4. Left edge (-X), exact breakpoints at Z = +112 and Z = -112 for clean port sidewall insertion
  pts.push({ x: -halfW, z: 112 });
  pts.push({ x: -halfW, z: -112 });

  // 5. Rear-left arc (PI to 3PI/2)
  pushArc(-(halfW - cornerR), -(halfD - cornerR), Math.PI, Math.PI * 1.5);

  // 6. Rear edge (-Z), exact breakpoints around rear hinge bay [-141, +141]
  const rearXs = [-146, -142, -140, -100, -50, 0, 50, 100, 140, 142, 146];
  for (const x of rearXs) pts.push({ x, z: -halfD });

  // 7. Rear-right arc (3PI/2 to 2PI)
  pushArc(halfW - cornerR, -(halfD - cornerR), Math.PI * 1.5, Math.PI * 2);

  // 8. Right edge (+X), exact breakpoints at Z = -112 and Z = +112
  pts.push({ x: halfW, z: -112 });
  pts.push({ x: halfW, z: 112 });

  return pts;
}

/** Smooth raised-cosine pill factor for the front CNC thumb scoop (1 inside center, 0 outside). */
function thumbNotchProfile(x: number): number {
  const halfFlat = 35.0;
  const halfTotal = MBP.THUMB_NOTCH_W / 2; // 44.0
  const ax = Math.abs(x);
  if (ax >= halfTotal) return 0;
  if (ax <= halfFlat) return 1;
  const t = (ax - halfFlat) / (halfTotal - halfFlat);
  return 0.5 * (1 + Math.cos(Math.PI * t));
}

/**
 * Build the sculpted CNC unibody aluminum outer skirt (smooth curved bottom belly + vertical walls + top micro-bevel),
 * automatically omitting the left & right flat port panels so real punched ShapeGeometry plates snap seamlessly in place.
 */
function buildSculptedUnibodySkirt(): THREE.BufferGeometry {
  const rBottom = MBP.BASE_BOTTOM_CURVE_R; // 4.2 mm
  const yBot = MBP.BASE_BOTTOM_Y; // 1.4
  const yCurveTop = yBot + rBottom; // 5.6
  const yWallTop = MBP.BASE_TOP_Y - 0.35; // 11.85
  const yTop = MBP.BASE_TOP_Y; // 12.2

  // Cross-section stations: [y, horizontalInset]
  const stations: [number, number][] = [];
  const curveSteps = 9;
  for (let i = 0; i <= curveSteps; i++) {
    const theta = (Math.PI / 2) * (i / curveSteps); // 0 = bottom flat inset, PI/2 = vertical wall
    const y = yCurveTop - rBottom * Math.cos(theta);
    const inset = rBottom * (1 - Math.sin(theta));
    stations.push([y, inset]);
  }
  const wallStartIdx = stations.length - 1; // index where y === yCurveTop, inset === 0
  stations.push([8.5, 0]); // mid-wall station
  stations.push([yWallTop, 0]);
  const wallEndIdx = stations.length - 1; // index where y === yWallTop
  stations.push([yWallTop + 0.22, 0.14]);
  stations.push([yTop, 0.35]);

  const ringCount = stations.length;
  const baseRings = stations.map(([, inset]) =>
    samplePerimeterXZ(MBP.HALF_W - inset, MBP.HALF_D - inset, Math.max(2.0, MBP.CORNER_RADIUS - inset))
  );
  const segCount = baseRings[0].length;

  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let r = 0; r < ringCount; r++) {
    const [sy] = stations[r];
    const ring = baseRings[r];
    for (let s = 0; s < segCount; s++) {
      let { x, z } = ring[s];
      let y = sy;

      // Sculpt authentic front CNC thumb opening notch seamlessly into upper front lip
      if (z > MBP.HALF_D - 10 && sy > 8.6) {
        const p = thumbNotchProfile(x);
        if (p > 0) {
          const heightFactor = Math.min(1, (sy - 8.6) / (yTop - 8.6));
          y -= MBP.THUMB_NOTCH_DROP * p * Math.pow(heightFactor, 1.25);
          z -= MBP.THUMB_NOTCH_DEPTH * p * Math.pow(heightFactor, 0.9);
        }
      }

      // Rear hinge bay cutout step-down on top rim
      if (z < -MBP.HALF_D + 6 && Math.abs(x) <= 141.5 && sy > 7.5) {
        const edgeFade = Math.abs(x) > 139.5 ? (141.5 - Math.abs(x)) / 2 : 1;
        y = sy - (sy - 6.8) * edgeFade;
      }

      positions.push(x, y, z);
      uvs.push((x + MBP.HALF_W) / MBP.WIDTH, (y - yBot) / MBP.BASE_HEIGHT);
    }
  }

  for (let r = 0; r < ringCount - 1; r++) {
    const inFlatSideBand = r >= wallStartIdx && r < wallEndIdx;
    for (let s = 0; s < segCount; s++) {
      const nextS = (s + 1) % segCount;
      const p0 = baseRings[wallStartIdx][s];
      const p1 = baseRings[wallStartIdx][nextS];

      // Omit the exact straight left & right sidewall port windows (|z| <= 112) so real hole-punched plates fit seamlessly
      if (inFlatSideBand) {
        const isLeftPortSpan =
          Math.abs(p0.x + MBP.HALF_W) < 0.05 &&
          Math.abs(p1.x + MBP.HALF_W) < 0.05 &&
          Math.max(Math.abs(p0.z), Math.abs(p1.z)) <= 112.05;
        const isRightPortSpan =
          Math.abs(p0.x - MBP.HALF_W) < 0.05 &&
          Math.abs(p1.x - MBP.HALF_W) < 0.05 &&
          Math.max(Math.abs(p0.z), Math.abs(p1.z)) <= 112.05;
        if (isLeftPortSpan || isRightPortSpan) continue;
      }

      const a = r * segCount + s;
      const b = r * segCount + nextS;
      const c = (r + 1) * segCount + nextS;
      const d = (r + 1) * segCount + s;
      // Outward facing winding (CCW seen from outside)
      indices.push(a, d, b);
      indices.push(b, d, c);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Build the flat top aluminum deck plate (Y = 12.2) with real punched openings for:
 * - Keyboard Well (281 x 114 mm)
 * - Force Touch Trackpad (160 x 99 mm)
 * - Front CNC thumb scoop contour
 * - Rear hinge recess bay
 */
function buildTopDeckPlate(): THREE.BufferGeometry {
  const inset = 0.35;
  const hw = MBP.HALF_W - inset;
  const hd = MBP.HALF_D - inset;
  const r = MBP.CORNER_RADIUS - inset;

  // Shape coordinates: sx = world X, sy = -world Z (after rotateX(-PI/2): x = sx, y = 0, z = -sy)
  const shape = new THREE.Shape();

  // Start rear-right ear corner (sy = +hd corresponds to z = -hd)
  // Rear edge has hinge recess bay for |x| <= 141, recessed forward to z = -114 (sy = +114)
  shape.moveTo(141, hd);
  shape.lineTo(hw - r, hd);
  shape.quadraticCurveTo(hw, hd, hw, hd - r);
  shape.lineTo(hw, -(hd - r));
  shape.quadraticCurveTo(hw, -hd, hw - r, -hd);

  // Front edge (sy = -hd corresponds to z = +hd) with smooth thumb scoop indentation
  shape.lineTo(44, -hd);
  const steps = 16;
  for (let i = 0; i <= steps; i++) {
    const x = 44 - (88 * i) / steps;
    const scoop = thumbNotchProfile(x) * MBP.THUMB_NOTCH_DEPTH;
    shape.lineTo(x, -(hd - scoop));
  }
  shape.lineTo(-(hw - r), -hd);
  shape.quadraticCurveTo(-hw, -hd, -hw, -(hd - r));
  shape.lineTo(-hw, hd - r);
  shape.quadraticCurveTo(-hw, hd, -(hw - r), hd);
  shape.lineTo(-141, hd);
  // Step forward around hinge bay
  shape.lineTo(-141, 113.8);
  shape.lineTo(141, 113.8);
  shape.closePath();

  // Punch real keyboard well opening (world z center = -44 => sy = +44)
  shape.holes.push(
    createRoundedRectHole(0, -MBP.KB_WELL_Z_CENTER, MBP.KB_WELL_W, MBP.KB_WELL_D, MBP.KB_WELL_CORNER_R)
  );

  // Punch real Force Touch trackpad opening (world z center = +67.5 => sy = -67.5)
  shape.holes.push(
    createRoundedRectHole(
      0,
      -MBP.TRACKPAD_Z_CENTER,
      MBP.TRACKPAD_W + 0.9,
      MBP.TRACKPAD_D + 0.9,
      MBP.TRACKPAD_CORNER_R + 0.3
    )
  );

  const geo = new THREE.ShapeGeometry(shape, 18);
  geo.rotateX(-Math.PI / 2);
  geo.translate(0, MBP.BASE_TOP_Y, 0);
  return geo;
}

/**
 * Build left & right flat sidewall panels (|Z| <= 112, Y in [5.6, 11.85])
 * with REAL punched port openings + 3D recessed metallic cavities + authentic internal connector detail.
 */
function buildSidewallsAndPorts(
  mats: MacBookMaterialLibrary,
  highlightRegistry: Map<string, THREE.Object3D>
): THREE.Group {
  const group = new THREE.Group();
  const yBot = MBP.BASE_BOTTOM_Y + MBP.BASE_BOTTOM_CURVE_R; // 5.6
  const yTop = MBP.BASE_TOP_Y - 0.35; // 11.85
  const wallH = yTop - yBot; // 6.25
  const yMid = (yBot + yTop) / 2;
  const portLocalY = MBP.PORT_Y - yMid; // vertical offset on wall panel

  // Helper to build a deep 3D recessed sleeve + back wall behind a cutout
  const addRecessedPort = (
    side: 'left' | 'right',
    zPos: number,
    outerShape: THREE.Shape,
    depth: number,
    cavityMat: THREE.Material,
    rimMat: THREE.Material,
    key?: string
  ): THREE.Group => {
    const portGroup = new THREE.Group();
    const xSurface = side === 'left' ? -MBP.HALF_W : MBP.HALF_W;
    const inwardSign = side === 'left' ? 1 : -1;

    // Extrude hollow perimeter wall inward using an outer wrapper with inner cutout
    const rimPad = 0.55;
    const box = new THREE.Shape();
    const bb = new THREE.Box2().setFromPoints(outerShape.getPoints(24));
    const minX = bb.min.x - rimPad;
    const maxX = bb.max.x + rimPad;
    const minY = bb.min.y - rimPad;
    const maxY = bb.max.y + rimPad;
    box.moveTo(minX, minY);
    box.lineTo(maxX, minY);
    box.lineTo(maxX, maxY);
    box.lineTo(minX, maxY);
    box.closePath();

    // Hole in sleeve
    const hole = new THREE.Path(outerShape.getPoints(28).reverse());
    box.holes.push(hole);

    // Metallic chamfered sleeve extending inward from surface
    const sleeveGeo = new THREE.ExtrudeGeometry(box, {
      depth,
      bevelEnabled: false,
      curveSegments: 16,
    });
    // Orient local +Z inward along X axis
    if (side === 'left') {
      sleeveGeo.rotateY(Math.PI / 2);
    } else {
      sleeveGeo.rotateY(-Math.PI / 2);
    }
    const sleeveMesh = new THREE.Mesh(sleeveGeo, rimMat);
    sleeveMesh.position.set(xSurface + inwardSign * 0.04, MBP.PORT_Y, zPos);
    portGroup.add(sleeveMesh);

    // Dark recessed backplate closing the port cavity
    const backGeo = new THREE.PlaneGeometry(maxX - minX + 0.6, maxY - minY + 0.6);
    if (side === 'left') {
      backGeo.rotateY(-Math.PI / 2);
    } else {
      backGeo.rotateY(Math.PI / 2);
    }
    const backMesh = new THREE.Mesh(backGeo, cavityMat);
    backMesh.position.set(xSurface + inwardSign * depth, MBP.PORT_Y, zPos);
    portGroup.add(backMesh);

    if (key) {
      highlightRegistry.set(key, sleeveMesh);
    }
    return portGroup;
  };

  // ==================== LEFT SIDEWALL (X = -177.85) ====================
  // Panel shape coords: u = world Z (-112..+112), v = world Y - yMid
  // rotateY(-PI/2) maps local +X (u) -> +Z, local +Y (v) -> +Y, local +Z (normal) -> -X (outward!)
  const leftShape = new THREE.Shape();
  leftShape.moveTo(-112, -wallH / 2);
  leftShape.lineTo(112, -wallH / 2);
  leftShape.lineTo(112, wallH / 2);
  leftShape.lineTo(-112, wallH / 2);
  leftShape.closePath();

  // 1. MagSafe 3 hole (Z = -91.5, 15.6 x 3.8 mm, pill r=1.8)
  leftShape.holes.push(createRoundedRectHole(MBP.PORT_LEFT_MAGSAFE_Z, portLocalY, 15.6, 3.8, 1.8));
  // 2. Thunderbolt 5 #1 (Z = -68.0, 8.9 x 3.1 mm, stadium r=1.5)
  leftShape.holes.push(createRoundedRectHole(MBP.PORT_LEFT_TB1_Z, portLocalY, 8.9, 3.1, 1.5));
  // 3. Thunderbolt 5 #2 (Z = -52.5, 8.9 x 3.1 mm, stadium r=1.5)
  leftShape.holes.push(createRoundedRectHole(MBP.PORT_LEFT_TB2_Z, portLocalY, 8.9, 3.1, 1.5));
  // 4. 3.5 mm Headphone Jack (Z = -37.5, diameter 3.6 mm)
  const jackHole = new THREE.Path();
  jackHole.absarc(MBP.PORT_LEFT_JACK_Z, portLocalY, 1.8, 0, Math.PI * 2, true);
  leftShape.holes.push(jackHole);

  const leftGeo = new THREE.ShapeGeometry(leftShape, 20);
  leftGeo.rotateY(-Math.PI / 2);
  const leftWall = new THREE.Mesh(leftGeo, mats.aluminumBody);
  leftWall.position.set(-MBP.HALF_W, yMid, 0);
  leftWall.castShadow = true;
  leftWall.receiveShadow = true;
  group.add(leftWall);

  // MagSafe 3 interior cavity + 5 gold spring-pin contacts (verified from R6 official photo)
  const magsafeGroup = addRecessedPort(
    'left',
    MBP.PORT_LEFT_MAGSAFE_Z,
    createRoundedRectShape(15.6, 3.8, 1.8),
    3.2,
    mats.portCavity,
    mats.aluminumChamfer,
    'port-magsafe'
  );
  // Dark inner contact bar + 5 gold pins
  const msBar = new THREE.Mesh(new THREE.BoxGeometry(1.0, 1.6, 10.6), mats.portTongue);
  msBar.position.set(-MBP.HALF_W + 2.55, MBP.PORT_Y, MBP.PORT_LEFT_MAGSAFE_Z);
  magsafeGroup.add(msBar);
  const pinGeo = new THREE.CylinderGeometry(0.32, 0.32, 0.7, 12);
  pinGeo.rotateZ(Math.PI / 2);
  for (let i = -2; i <= 2; i++) {
    const pin = new THREE.Mesh(pinGeo, mats.magsafeGoldPin);
    pin.position.set(-MBP.HALF_W + 2.05, MBP.PORT_Y, MBP.PORT_LEFT_MAGSAFE_Z + i * 1.65);
    magsafeGroup.add(pin);
  }
  group.add(magsafeGroup);

  // Thunderbolt 5 #1 & #2 interior sleeves + central contact tongues
  for (const [idx, zPos] of [MBP.PORT_LEFT_TB1_Z, MBP.PORT_LEFT_TB2_Z].entries()) {
    const tb = addRecessedPort(
      'left',
      zPos,
      createRoundedRectShape(8.9, 3.1, 1.5),
      4.8,
      mats.portCavity,
      mats.portMetalShield,
      idx === 0 ? 'port-tb-left' : undefined
    );
    const tongue = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.65, 6.2), mats.portTongue);
    tongue.position.set(-MBP.HALF_W + 2.8, MBP.PORT_Y, zPos);
    tb.add(tongue);
    group.add(tb);
  }

  // 3.5 mm Headphone Jack deep barrel
  const jackBarrel = new THREE.Mesh(
    new THREE.CylinderGeometry(1.78, 1.78, 5.2, 24, 1, true),
    mats.portCavity
  );
  jackBarrel.rotation.z = Math.PI / 2;
  jackBarrel.position.set(-MBP.HALF_W + 2.6, MBP.PORT_Y, MBP.PORT_LEFT_JACK_Z);
  jackBarrel.material = mats.portCavity.clone();
  (jackBarrel.material as THREE.MeshStandardMaterial).side = THREE.BackSide;
  group.add(jackBarrel);
  const jackCap = new THREE.Mesh(new THREE.CircleGeometry(1.8, 20), mats.portCavity);
  jackCap.rotation.y = -Math.PI / 2;
  jackCap.position.set(-MBP.HALF_W + 5.1, MBP.PORT_Y, MBP.PORT_LEFT_JACK_Z);
  group.add(jackCap);

  // ==================== RIGHT SIDEWALL (X = +177.85) ====================
  // rotateY(+PI/2) maps local +X (u) -> -Z, local +Y (v) -> +Y, local +Z (normal) -> +X (outward!)
  // Therefore u = -worldZ!
  const rightShape = new THREE.Shape();
  rightShape.moveTo(-112, -wallH / 2);
  rightShape.lineTo(112, -wallH / 2);
  rightShape.lineTo(112, wallH / 2);
  rightShape.lineTo(-112, wallH / 2);
  rightShape.closePath();

  // 1. HDMI (world Z = -89.0 => u = +89.0), 14.5 x 4.6 mm trapezoidal opening
  rightShape.holes.push(createHdmiPath(-MBP.PORT_RIGHT_HDMI_Z, portLocalY, 14.5, 4.6, false));
  // 2. Thunderbolt 5 #3 (world Z = -68.5 => u = +68.5), 8.9 x 3.1 mm
  rightShape.holes.push(createRoundedRectHole(-MBP.PORT_RIGHT_TB3_Z, portLocalY, 8.9, 3.1, 1.5));
  // 3. SDXC Card Slot (world Z = -42.0 => u = +42.0), 25.0 x 2.4 mm
  rightShape.holes.push(createRoundedRectHole(-MBP.PORT_RIGHT_SDXC_Z, portLocalY, 25.0, 2.4, 1.1));

  const rightGeo = new THREE.ShapeGeometry(rightShape, 20);
  rightGeo.rotateY(Math.PI / 2);
  const rightWall = new THREE.Mesh(rightGeo, mats.aluminumBody);
  rightWall.position.set(MBP.HALF_W, yMid, 0);
  rightWall.castShadow = true;
  rightWall.receiveShadow = true;
  group.add(rightWall);

  // HDMI recessed trapezoidal shroud + central blade
  const hdmiGroup = addRecessedPort(
    'right',
    MBP.PORT_RIGHT_HDMI_Z,
    createHdmiPath(0, 0, 14.5, 4.6, true) as THREE.Shape,
    5.0,
    mats.portCavity,
    mats.portMetalShield,
    'port-hdmi'
  );
  const hdmiBlade = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.9, 10.6), mats.portTongue);
  hdmiBlade.position.set(MBP.HALF_W - 2.9, MBP.PORT_Y + 0.15, MBP.PORT_RIGHT_HDMI_Z);
  hdmiGroup.add(hdmiBlade);
  group.add(hdmiGroup);

  // Right Thunderbolt 5 #3
  const tb3 = addRecessedPort(
    'right',
    MBP.PORT_RIGHT_TB3_Z,
    createRoundedRectShape(8.9, 3.1, 1.5),
    4.8,
    mats.portCavity,
    mats.portMetalShield
  );
  const tb3Tongue = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.65, 6.2), mats.portTongue);
  tb3Tongue.position.set(MBP.HALF_W - 2.8, MBP.PORT_Y, MBP.PORT_RIGHT_TB3_Z);
  tb3.add(tb3Tongue);
  group.add(tb3);

  // SDXC Card Slot deep recessed channel
  const sdxcGroup = addRecessedPort(
    'right',
    MBP.PORT_RIGHT_SDXC_Z,
    createRoundedRectShape(25.0, 2.4, 1.1),
    5.2,
    mats.portCavity,
    mats.aluminumChamfer,
    'port-sdxc'
  );
  // Subtle recessed dark guide rail inside SDXC
  const sdRail = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.55, 22.8), mats.portTongue);
  sdRail.position.set(MBP.HALF_W - 3.6, MBP.PORT_Y - 0.45, MBP.PORT_RIGHT_SDXC_Z);
  sdxcGroup.add(sdRail);
  group.add(sdxcGroup);

  return group;
}

/**
 * Build lower side air intake slots, rear hinge valley & exhaust fins, bottom aluminum plate,
 * 4 circular rubber feet, and 8 P5 Pentalobe screws.
 */
function buildBottomVentsFeetAndHingeBay(mats: MacBookMaterialLibrary): THREE.Group {
  const group = new THREE.Group();

  // 1. Removable Bottom Cover Plate (Y = 1.4, facing -Y) with debossed "MacBook Pro"
  const inset = MBP.BASE_BOTTOM_CURVE_R; // 4.2 mm
  const bw = MBP.WIDTH - inset * 2;
  const bd = MBP.DEPTH - inset * 2;
  const br = Math.max(2.5, MBP.CORNER_RADIUS - inset);

  const bottomShape = createRoundedRectShape(bw, bd, br);
  const bottomGeo = new THREE.ShapeGeometry(bottomShape, 18);
  // Normalize UVs cleanly to [0, 1] for centered debossed logo texture
  const posAttr = bottomGeo.attributes.position;
  const uvArr = new Float32Array(posAttr.count * 2);
  for (let i = 0; i < posAttr.count; i++) {
    const px = posAttr.getX(i);
    const py = posAttr.getY(i);
    uvArr[i * 2] = (px + bw / 2) / bw;
    uvArr[i * 2 + 1] = (py + bd / 2) / bd;
  }
  bottomGeo.setAttribute('uv', new THREE.BufferAttribute(uvArr, 2));
  bottomGeo.rotateX(Math.PI / 2); // face -Y cleanly (top of texture aligns with rear -Z)
  const bottomPlate = new THREE.Mesh(bottomGeo, mats.aluminumBottom);
  bottomPlate.position.y = MBP.BASE_BOTTOM_Y;
  bottomPlate.receiveShadow = true;
  group.add(bottomPlate);

  // Subtle dark perimeter bottom-cover seam groove
  const seamOuter = createRoundedRectShape(bw - 4.0, bd - 4.0, Math.max(2.0, br - 1.5));
  seamOuter.holes.push(createRoundedRectHole(0, 0, bw - 4.8, bd - 4.8, Math.max(1.5, br - 2.0)));
  const seamGeo = new THREE.ShapeGeometry(seamOuter, 16);
  seamGeo.rotateX(Math.PI / 2);
  const seamMesh = new THREE.Mesh(seamGeo, mats.trackpadGroove);
  seamMesh.position.y = MBP.BASE_BOTTOM_Y - 0.03;
  group.add(seamMesh);

  // 2. Four Circular Rubber Feet (extending from Y = 1.4 down to Y = 0.0)
  const footCoords: [number, number][] = [
    [-MBP.FOOT_X, -MBP.FOOT_Z],
    [MBP.FOOT_X, -MBP.FOOT_Z],
    [-MBP.FOOT_X, MBP.FOOT_Z],
    [MBP.FOOT_X, MBP.FOOT_Z],
  ];
  const collarGeo = new THREE.CylinderGeometry(MBP.FOOT_OUTER_R - 0.9, MBP.FOOT_OUTER_R, 0.75, 32);
  const padGeo = new THREE.CylinderGeometry(MBP.FOOT_INNER_R - 0.5, MBP.FOOT_INNER_R, MBP.FOOT_HEIGHT, 32);

  for (const [fx, fz] of footCoords) {
    const footGroup = new THREE.Group();
    footGroup.position.set(fx, 0, fz);

    const collar = new THREE.Mesh(collarGeo, mats.footCollar);
    collar.position.y = MBP.BASE_BOTTOM_Y - 0.36;
    collar.castShadow = true;
    footGroup.add(collar);

    const pad = new THREE.Mesh(padGeo, mats.rubberFoot);
    pad.position.y = MBP.FOOT_HEIGHT / 2;
    pad.castShadow = true;
    pad.receiveShadow = true;
    footGroup.add(pad);

    group.add(footGroup);
  }

  // 3. Eight P5 Pentalobe External Screws (4 front, 4 rear — verified from R11)
  const screwCoords: [number, number][] = [
    [-116, 109.5],
    [-40, 109.5],
    [40, 109.5],
    [116, 109.5],
    [-116, -109.5],
    [-40, -109.5],
    [40, -109.5],
    [116, -109.5],
  ];
  const screwHeadGeo = new THREE.CylinderGeometry(1.18, 1.18, 0.16, 16);
  const starGeo = new THREE.CylinderGeometry(0.42, 0.32, 0.12, 5);

  for (const [sx, sz] of screwCoords) {
    const head = new THREE.Mesh(screwHeadGeo, mats.pentalobeScrew);
    head.position.set(sx, MBP.BASE_BOTTOM_Y - 0.04, sz);
    group.add(head);

    const star = new THREE.Mesh(starGeo, mats.portCavity);
    star.position.set(sx, MBP.BASE_BOTTOM_Y - 0.09, sz);
    group.add(star);
  }

  // 4. Side Lower Air Intake Vents (left & right lower beveled edges, neatly recessed flush with lower arc)
  const ventLen = MBP.SIDE_VENT_Z_END - MBP.SIDE_VENT_Z_START; // 100 mm
  const ventZ = (MBP.SIDE_VENT_Z_START + MBP.SIDE_VENT_Z_END) / 2; // +32 mm
  const ventGeo = new THREE.BoxGeometry(2.2, 1.25, ventLen);
  for (const sign of [-1, 1]) {
    const vent = new THREE.Mesh(ventGeo, mats.ventCavity);
    vent.position.set(sign * (MBP.HALF_W - 2.35), MBP.SIDE_VENT_Y - 0.12, ventZ);
    vent.rotation.z = sign * 0.48;
    group.add(vent);
  }

  // 5. Rear Hinge Bay & Thermal Exhaust Fin Channel (X in [-141, +141], Z in [-124, -113.5])
  const hingeBayBack = new THREE.Mesh(
    new THREE.BoxGeometry(MBP.HINGE_BAY_W, 5.4, 10.6),
    mats.ventCavity
  );
  hingeBayBack.position.set(0, 7.6, -118.9);
  group.add(hingeBayBack);

  // Vertical recessed exhaust louver ribs visible from rear & hinge close-up
  const finGeo = new THREE.BoxGeometry(1.1, 3.8, 2.4);
  const finCount = 28;
  const finInst = new THREE.InstancedMesh(finGeo, mats.hingePlastic, finCount);
  const dummy = new THREE.Object3D();
  for (let i = 0; i < finCount; i++) {
    const x = -126 + (252 * i) / (finCount - 1);
    dummy.position.set(x, 6.9, -122.4);
    dummy.updateMatrix();
    finInst.setMatrixAt(i, dummy.matrix);
  }
  finInst.instanceMatrix.needsUpdate = true;
  group.add(finInst);

  // Side cheeks closing the two rear aluminum ears flanking the hinge bay
  const cheekGeo = new THREE.BoxGeometry(0.6, 5.8, 10.4);
  for (const sign of [-1, 1]) {
    const cheek = new THREE.Mesh(cheekGeo, mats.aluminumBody);
    cheek.position.set(sign * 141.0, 9.2, -118.9);
    group.add(cheek);
  }

  // 6. Front Thumb Scoop Interior Floor Backing (closes top deck to curved front lip cleanly)
  const scoopBack = new THREE.Mesh(
    new THREE.BoxGeometry(MBP.THUMB_NOTCH_W - 4, 2.4, 6.2),
    mats.aluminumChamfer
  );
  scoopBack.position.set(0, MBP.BASE_TOP_Y - 1.55, MBP.HALF_D - 2.8);
  group.add(scoopBack);

  return group;
}

export interface ChassisBuildResult {
  group: THREE.Group;
  highlightRegistry: Map<string, THREE.Object3D>;
}

export function buildChassisBase(mats: MacBookMaterialLibrary): ChassisBuildResult {
  const group = new THREE.Group();
  group.name = 'MacBookBaseChassis';
  const highlightRegistry = new Map<string, THREE.Object3D>();

  // 1. Sculpted CNC Unibody Skirt
  const skirtGeo = buildSculptedUnibodySkirt();
  const skirtMesh = new THREE.Mesh(skirtGeo, mats.aluminumBody);
  skirtMesh.name = 'UnibodySkirt';
  skirtMesh.castShadow = true;
  skirtMesh.receiveShadow = true;
  group.add(skirtMesh);

  // 2. Top Deck Aluminum Plate (with keyboard well + trackpad cutouts)
  const deckGeo = buildTopDeckPlate();
  const deckMesh = new THREE.Mesh(deckGeo, mats.aluminumBody);
  deckMesh.name = 'TopDeckPlate';
  deckMesh.castShadow = true;
  deckMesh.receiveShadow = true;
  group.add(deckMesh);

  // 3. Left & Right Hole-Punched Sidewalls + Deep Recessed 3D Ports
  group.add(buildSidewallsAndPorts(mats, highlightRegistry));

  // 4. Bottom Plate, Debossed Logo, Feet, 8 Pentalobe Screws, Intake & Exhaust Vents
  group.add(buildBottomVentsFeetAndHingeBay(mats));

  return { group, highlightRegistry };
}
