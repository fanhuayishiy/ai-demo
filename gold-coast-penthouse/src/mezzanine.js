import * as THREE from 'three';
import { createBeveledBox, createContactShadow, makeMesh } from './geomUtils.js';
import { APT } from './architecture.js';

/**
 * Create the authentic Steinway & Sons Model D-274 Concert Grand Piano (2.74m length x 1.57m width).
 * Local coordinates:
 *   - Keyboard front along local -Z (z ≈ 0), tail extends along local +Z (to z = +2.74)
 *   - Straight Bass Spine on local +X (x = +0.785) -> Hinge side of lid!
 *   - Curved S-Bentside on local -X -> Open raised lid faces local -X (West ocean!)
 */
function createSteinwayD274(mats) {
  const piano = new THREE.Group();
  piano.name = 'SteinwayD274';

  const bodyBottomY = 0.69;
  const rimH = 0.295; // rim top at Y = 0.985m

  // Authentic Steinway D-274 S-curve contour in 2D (x = width, y = length along +Z after rotateX(PI/2))
  // Note: ExtrudeGeometry extrudes in +Z; when rotated X by +PI/2, shape +Y maps to world +Z and extrude +Z maps to world -Y.
  // Instead, use rotateX(-PI/2): shape (x, y) -> world (x, 0, -y), extrude +Z -> world +Y!
  // So shape y = -z_local! That way extrude goes straight UP (+Y)!
  const makeD274Shape = (inset = 0) => {
    const s = new THREE.Shape();
    const halfW = 0.785 - inset;
    const zFront = 0.0 + inset;
    const zTail = 2.74 - inset;
    const zCheekEnd = 0.56;
    const waistX = -0.34 + inset * 0.8;
    const tailCX = 0.28;
    const tailR = 0.505 - inset;

    // Start at front-right (treble cheek, -X, zFront) -> y = -zFront
    s.moveTo(-halfW, -zFront);
    // Straight treble cheek side going back
    s.lineTo(-halfW, -zCheekEnd);
    // Iconic Steinway sweeping S-curve bentside inward toward waist, then curving around circular tail
    s.bezierCurveTo(
      -halfW, -(zCheekEnd + 0.36),
      waistX - 0.14, -1.25,
      waistX, -1.68
    );
    s.bezierCurveTo(
      waistX + 0.08, -2.05,
      tailCX - tailR, -2.28,
      tailCX - tailR, -(zTail - tailR)
    );
    // Smooth semicircular tail around to straight bass spine (+halfW)
    s.absarc(tailCX, -(zTail - tailR), tailR, Math.PI, 0, true);
    // Straight bass spine forward back to front-left (+halfW, -zFront)
    s.lineTo(halfW, -zFront);
    s.closePath();
    return s;
  };

  // 1. Solid Lower Case / Soundboard Structural Floor
  const baseGeo = new THREE.ExtrudeGeometry(makeD274Shape(0.015), {
    depth: 0.085,
    bevelEnabled: true,
    bevelThickness: 0.012,
    bevelSize: 0.012,
    bevelSegments: 2,
    curveSegments: 20
  });
  baseGeo.rotateX(-Math.PI / 2);
  const baseMesh = makeMesh(baseGeo, mats.pianoBlackLacquer);
  baseMesh.position.y = bodyBottomY;
  piano.add(baseMesh);

  // 2. Hollow Curved Concert Outer Rim (with glossy beveled upper edge!)
  const rimShape = makeD274Shape(0);
  const rimHole = makeD274Shape(0.055);
  rimShape.holes.push(rimHole);
  const rimGeo = new THREE.ExtrudeGeometry(rimShape, {
    depth: rimH - 0.07,
    bevelEnabled: true,
    bevelThickness: 0.008,
    bevelSize: 0.006,
    bevelSegments: 2,
    curveSegments: 20
  });
  rimGeo.rotateX(-Math.PI / 2);
  const rimMesh = makeMesh(rimGeo, mats.pianoBlackLacquer);
  rimMesh.position.y = bodyBottomY + 0.07;
  piano.add(rimMesh);

  // 3. Spruce Soundboard Inside Rim
  const sbGeo = new THREE.ShapeGeometry(makeD274Shape(0.062), 32);
  sbGeo.rotateX(-Math.PI / 2);
  const sbMesh = makeMesh(sbGeo, mats.pianoSoundboard, false, true);
  sbMesh.position.y = bodyBottomY + 0.115;
  piano.add(sbMesh);

  // 4. Gold Cast-Iron Harp Plate (金色铸铁板) with circular acoustic lightening holes & structural ribs
  const harpShape = makeD274Shape(0.085);
  for (const [hx, hz, hr] of [
    [0.42, 1.95, 0.09],
    [0.14, 2.20, 0.08],
    [0.48, 1.50, 0.075],
    [0.02, 1.75, 0.068]
  ]) {
    const hole = new THREE.Path();
    hole.absarc(hx, -hz, hr, 0, Math.PI * 2, true);
    harpShape.holes.push(hole);
  }
  const harpGeo = new THREE.ExtrudeGeometry(harpShape, {
    depth: 0.024,
    bevelEnabled: true,
    bevelThickness: 0.005,
    bevelSize: 0.005,
    bevelSegments: 1,
    curveSegments: 18
  });
  harpGeo.rotateX(-Math.PI / 2);
  const harpMesh = makeMesh(harpGeo, mats.pianoGoldHarp, true, true);
  harpMesh.position.y = bodyBottomY + 0.145;
  piano.add(harpMesh);

  // Sculpted cast-iron structural struts across the gold harp
  const addStrut = (x1, z1, x2, z2, y) => {
    const dx = x2 - x1;
    const dz = z2 - z1;
    const len = Math.hypot(dx, dz);
    const strut = makeMesh(createBeveledBox(0.032, 0.034, len, 0.006), mats.pianoGoldHarp);
    strut.position.set((x1 + x2) * 0.5, y, (z1 + z2) * 0.5);
    strut.rotation.y = Math.atan2(dx, dz);
    piano.add(strut);
  };
  const harpTopY = bodyBottomY + 0.185;
  addStrut(-0.56, 0.42, 0.08, 2.48, harpTopY);
  addStrut(-0.08, 0.42, 0.56, 2.42, harpTopY);
  addStrut(0.42, 0.42, 0.64, 2.28, harpTopY);
  addStrut(-0.66, 0.55, 0.66, 0.55, harpTopY + 0.01); // pinblock bar

  // 5. Overstrung Bundles of Piano Strings (成束琴弦: steel treble + diagonal copper-wound bass!)
  const steelStringMat = new THREE.MeshStandardMaterial({ color: 0xd8dce2, metalness: 0.96, roughness: 0.18 });
  const copperStringMat = new THREE.MeshStandardMaterial({ color: 0xc97b42, metalness: 0.92, roughness: 0.24 });

  // Treble & mid steel string fan (instanced slender cylinders!)
  const strGeo = new THREE.CylinderGeometry(0.0018, 0.0018, 1.0, 6);
  strGeo.rotateX(Math.PI / 2);
  const trebleCount = 46;
  const trebleInst = new THREE.InstancedMesh(strGeo, steelStringMat, trebleCount);
  const dummy = new THREE.Object3D();
  for (let i = 0; i < trebleCount; i++) {
    const t = i / (trebleCount - 1);
    const sx = THREE.MathUtils.lerp(-0.62, 0.48, t);
    const sz = 0.56;
    const ex = THREE.MathUtils.lerp(-0.26, 0.56, t);
    const ez = THREE.MathUtils.lerp(1.05, 2.46, Math.pow(t, 0.72));
    const dx = ex - sx;
    const dz = ez - sz;
    const len = Math.hypot(dx, dz);
    dummy.position.set((sx + ex) * 0.5, harpTopY + 0.015, (sz + ez) * 0.5);
    dummy.rotation.set(0, Math.atan2(dx, dz), 0);
    dummy.scale.set(1, 1, len);
    dummy.updateMatrix();
    trebleInst.setMatrixAt(i, dummy.matrix);
  }
  trebleInst.instanceMatrix.needsUpdate = true;
  piano.add(trebleInst);

  // Overstrung copper-wound bass string fan crossing cleanly above the tenor strings!
  const bassCount = 20;
  const bassInst = new THREE.InstancedMesh(strGeo, copperStringMat, bassCount);
  for (let i = 0; i < bassCount; i++) {
    const t = i / (bassCount - 1);
    const sx = THREE.MathUtils.lerp(0.28, 0.65, t);
    const sz = 0.56;
    const ex = THREE.MathUtils.lerp(-0.18, 0.25, t);
    const ez = THREE.MathUtils.lerp(1.88, 2.52, t);
    const dx = ex - sx;
    const dz = ez - sz;
    const len = Math.hypot(dx, dz);
    dummy.position.set((sx + ex) * 0.5, harpTopY + 0.036, (sz + ez) * 0.5);
    dummy.rotation.set(0, Math.atan2(dx, dz), 0);
    dummy.scale.set(1.5, 1.5, len);
    dummy.updateMatrix();
    bassInst.setMatrixAt(i, dummy.matrix);
  }
  bassInst.instanceMatrix.needsUpdate = true;
  piano.add(bassInst);

  // Row of Felt Dampers + Red Felt Nameboard Rail
  const damperBar = makeMesh(createBeveledBox(1.18, 0.025, 0.05, 0.005), mats.pianoBlackKey);
  damperBar.position.set(0.02, harpTopY + 0.048, 0.68);
  piano.add(damperBar);

  // 6. KEYBED & EXACT 88-KEY CONCERT KEYBOARD (52 White Keys + 36 Black Keys!)
  // Keybed extends slightly forward to z = -0.25
  const keybed = makeMesh(createBeveledBox(1.57, 0.075, 0.42, 0.008), mats.pianoBlackLacquer);
  keybed.position.set(0, bodyBottomY + 0.015, -0.09);
  piano.add(keybed);

  // Glossy cheek blocks left (+X bass) and right (-X treble)
  for (const cx of [-0.70, 0.70]) {
    const cheek = makeMesh(createBeveledBox(0.165, 0.145, 0.34, 0.008), mats.pianoBlackLacquer);
    cheek.position.set(cx, bodyBottomY + 0.125, -0.10);
    piano.add(cheek);
  }
  // Open fallboard standing vertically behind keys with subtle gold Steinway inlay
  const fallboard = makeMesh(createBeveledBox(1.24, 0.14, 0.028, 0.005), mats.pianoBlackLacquer);
  fallboard.position.set(0, bodyBottomY + 0.165, 0.065);
  piano.add(fallboard);
  const logoBar = makeMesh(new THREE.BoxGeometry(0.18, 0.012, 0.004), mats.brushedBrass, false);
  logoBar.position.set(0, bodyBottomY + 0.165, 0.049);
  piano.add(logoBar);
  // Red felt strip right at key back
  const redFelt = makeMesh(new THREE.BoxGeometry(1.235, 0.014, 0.018), mats.pianoRedFelt, false);
  redFelt.position.set(0, bodyBottomY + 0.088, 0.042);
  piano.add(redFelt);

  // Exact 88-Key Arrangement:
  // Pianist faces +Z (looking into the piano), so LEFT = +X (Bass A0) and RIGHT = -X (Treble C8)!
  // Let's double check! Standing at z = -0.6 looking toward +Z:
  // Forward = (0,0,+1), Up = (0,1,0) -> Forward x Up = (-1, 0, 0) = RIGHT!
  // So Bass (A0) is at +X (+0.612m), moving toward Treble (C8) at -X (-0.612m)!
  const totalKeyW = 1.224;
  const whiteCount = 52;
  const whitePitch = totalKeyW / whiteCount; // 0.02354m
  const whiteW = whitePitch - 0.0016;        // crisp 1.6mm dark seam between every white key!
  const whiteLen = 0.152;
  const whiteH = 0.022;
  const keyBaseY = bodyBottomY + 0.065;
  const keyCenterZ = -0.042;

  // Dark sub-chassis right beneath keys so key gaps read crisp & dark!
  const keyGapBed = makeMesh(new THREE.BoxGeometry(totalKeyW + 0.01, 0.012, whiteLen + 0.01), mats.matteBlackMetal, false);
  keyGapBed.position.set(0, keyBaseY - 0.005, keyCenterZ);
  piano.add(keyGapBed);

  const wKeyGeo = createBeveledBox(whiteW, whiteH, whiteLen, 0.0022, 1);
  const whiteInst = new THREE.InstancedMesh(wKeyGeo, mats.pianoWhiteKey, whiteCount);
  whiteInst.castShadow = true;
  whiteInst.receiveShadow = true;

  // Determine which of the 52 white keys (starting on A0: note index 0=A, 1=B, 2=C, 3=D, 4=E, 5=F, 6=G)
  // have a black key immediately to their RIGHT (toward treble, -X):
  // A->A#, C->C#, D->D#, F->F#, G->G#  (B and E do NOT, and the final C8 has none!)
  const blackPositions = [];
  for (let i = 0; i < whiteCount; i++) {
    const xPos = totalKeyW * 0.5 - (i + 0.5) * whitePitch;
    dummy.position.set(xPos, keyBaseY + whiteH * 0.5, keyCenterZ);
    dummy.rotation.set(0, 0, 0);
    dummy.scale.set(1, 1, 1);
    dummy.updateMatrix();
    whiteInst.setMatrixAt(i, dummy.matrix);

    const noteInOctave = i % 7; // 0:A, 1:B, 2:C, 3:D, 4:E, 5:F, 6:G
    if (i < whiteCount - 1 && noteInOctave !== 1 && noteInOctave !== 4) {
      // Exact musical black key offset between white key i and i+1
      const bx = xPos - whitePitch * 0.5;
      blackPositions.push(bx);
    }
  }
  whiteInst.instanceMatrix.needsUpdate = true;
  piano.add(whiteInst);

  // Assert 36 black keys! (blackPositions.length === 36)
  const bKeyGeo = createBeveledBox(0.0125, 0.016, 0.095, 0.002, 1);
  const blackInst = new THREE.InstancedMesh(bKeyGeo, mats.pianoBlackKey, blackPositions.length);
  blackInst.castShadow = true;
  blackInst.receiveShadow = true;
  for (let i = 0; i < blackPositions.length; i++) {
    dummy.position.set(blackPositions[i], keyBaseY + whiteH + 0.005, keyCenterZ + 0.027);
    dummy.rotation.set(0, 0, 0);
    dummy.scale.set(1, 1, 1);
    dummy.updateMatrix();
    blackInst.setMatrixAt(i, dummy.matrix);
  }
  blackInst.instanceMatrix.needsUpdate = true;
  piano.add(blackInst);

  // 7. MUSIC DESK (谱架) + OPEN SHEET MUSIC
  const deskGroup = new THREE.Group();
  deskGroup.position.set(0, bodyBottomY + rimH + 0.01, 0.25);
  deskGroup.rotation.x = -0.34;
  piano.add(deskGroup);
  const deskLedge = makeMesh(createBeveledBox(0.92, 0.022, 0.045, 0.004), mats.pianoBlackLacquer);
  deskGroup.add(deskLedge);
  const deskBack = makeMesh(createBeveledBox(0.86, 0.28, 0.014, 0.004), mats.pianoBlackLacquer);
  deskBack.position.set(0, 0.15, 0.018);
  deskGroup.add(deskBack);
  const sheet = makeMesh(new THREE.BoxGeometry(0.46, 0.31, 0.005), mats.sheetMusic, false, true);
  sheet.position.set(0, 0.165, 0.006);
  deskGroup.add(sheet);

  // 8. RAISED CONCERT GRAND LID (掀起的琴盖) & PROP STICK (撑杆)
  // Hinged along the straight East Bass Spine (x = +0.785), raised ~38 deg opening toward West (-X)!
  const lidPivot = new THREE.Group();
  lidPivot.position.set(0.785, bodyBottomY + rimH, 0);
  // Rotate around Z by -0.64 rad (-36.7 deg): points at negative X rise cleanly UP (+Y)!
  // Let's verify: (x, y) rotated by angle θ around Z: y' = x*sin(θ) + y*cos(θ).
  // For x = -1.5 (treble side), to lift y' UP (>0), sin(θ) must be NEGATIVE -> θ = -0.64 rad!
  lidPivot.rotation.z = -0.64;
  piano.add(lidPivot);

  const lidGeo = new THREE.ExtrudeGeometry(makeD274Shape(-0.008), {
    depth: 0.022,
    bevelEnabled: true,
    bevelThickness: 0.006,
    bevelSize: 0.006,
    bevelSegments: 2,
    curveSegments: 20
  });
  lidGeo.rotateX(-Math.PI / 2);
  const lidMesh = makeMesh(lidGeo, mats.pianoBlackLacquer, true, true);
  // Offset lid so its straight bass edge (+0.785) sits right on the hinge pivot (x = 0)
  lidMesh.position.set(-0.785, 0, 0);
  lidPivot.add(lidMesh);

  // Brass hinges along straight spine
  for (const hz of [0.45, 1.35, 2.25]) {
    const hinge = makeMesh(new THREE.BoxGeometry(0.022, 0.018, 0.06), mats.brushedBrass);
    hinge.position.set(0.785, bodyBottomY + rimH + 0.004, hz);
    piano.add(hinge);
  }

  // Concert Prop Stick (撑杆) connecting curved treble rim to raised lid underside!
  const propBase = new THREE.Vector3(-0.62, bodyBottomY + rimH - 0.02, 0.88);
  // Point on lid underside at local x = -1.35 from hinge (+0.785):
  const lidDist = 1.35;
  const propTop = new THREE.Vector3(
    0.785 - Math.cos(0.64) * lidDist,
    bodyBottomY + rimH + Math.sin(0.64) * lidDist,
    0.88
  );
  const propVec = new THREE.Vector3().subVectors(propTop, propBase);
  const propLen = propVec.length();
  const propStick = makeMesh(new THREE.CylinderGeometry(0.011, 0.015, propLen, 12), mats.pianoBlackLacquer);
  propStick.position.copy(propBase).addScaledVector(propVec, 0.5);
  propStick.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), propVec.clone().normalize());
  piano.add(propStick);
  const propTip = makeMesh(new THREE.SphereGeometry(0.016, 10, 10), mats.brushedBrass);
  propTip.position.copy(propTop);
  piano.add(propTip);

  // 9. THREE CONCERT LEGS WITH BRASS CASTERS
  const legPositions = [
    [-0.64, 0.16],  // front-treble
    [0.64, 0.16],   // front-bass
    [0.28, 2.38]    // rear tail
  ];
  for (const [lx, lz] of legPositions) {
    const cap = makeMesh(createBeveledBox(0.14, 0.07, 0.14, 0.01), mats.pianoBlackLacquer);
    cap.position.set(lx, bodyBottomY - 0.035, lz);
    piano.add(cap);
    const shaft = makeMesh(createBeveledBox(0.095, 0.56, 0.095, 0.014), mats.pianoBlackLacquer);
    shaft.position.set(lx, 0.37, lz);
    piano.add(shaft);
    const casterYoke = makeMesh(new THREE.CylinderGeometry(0.038, 0.044, 0.055, 14), mats.brushedBrass);
    casterYoke.position.set(lx, 0.075, lz);
    piano.add(casterYoke);
    const wheel = makeMesh(new THREE.CylinderGeometry(0.035, 0.035, 0.024, 16), mats.brushedBrass);
    wheel.rotation.z = Math.PI / 2;
    wheel.position.set(lx, 0.035, lz);
    piano.add(wheel);
  }

  // 10. PEDAL LYRE & THREE BRASS PEDALS (三踏板)
  const lyre = new THREE.Group();
  lyre.position.set(0, 0, 0.24);
  piano.add(lyre);
  for (const px of [-0.11, 0.11]) {
    const post = makeMesh(createBeveledBox(0.036, 0.56, 0.036, 0.005), mats.pianoBlackLacquer);
    post.position.set(px, 0.41, 0);
    lyre.add(post);
  }
  const pedalBox = makeMesh(createBeveledBox(0.32, 0.10, 0.09, 0.008), mats.pianoBlackLacquer);
  pedalBox.position.set(0, 0.11, 0);
  lyre.add(pedalBox);
  // Diagonal rear lyre stay rods
  for (const px of [-0.08, 0.08]) {
    const stay = makeMesh(new THREE.CylinderGeometry(0.008, 0.008, 0.65, 8), mats.pianoBlackLacquer);
    stay.position.set(px, 0.40, 0.24);
    stay.rotation.x = 0.68;
    lyre.add(stay);
  }
  // Three brass pedals (Una Corda, Sostenuto, Sustain) + brass vertical rods
  for (const px of [-0.085, 0, 0.085]) {
    const ped = makeMesh(createBeveledBox(0.030, 0.016, 0.13, 0.005), mats.brushedBrass);
    ped.position.set(px, 0.085, -0.075);
    ped.rotation.x = 0.12;
    lyre.add(ped);
    const rod = makeMesh(new THREE.CylinderGeometry(0.004, 0.004, 0.54, 8), mats.brushedBrass);
    rod.position.set(px * 0.65, 0.41, 0.01);
    lyre.add(rod);
  }

  // 11. TUFTED CONCERT PIANO BENCH (琴凳) positioned naturally behind keyboard
  const bench = new THREE.Group();
  bench.position.set(0, 0, -0.58);
  piano.add(bench);
  const bFrame = makeMesh(createBeveledBox(0.76, 0.075, 0.38, 0.008), mats.pianoBlackLacquer);
  bFrame.position.y = 0.43;
  bench.add(bFrame);
  const bCush = makeMesh(createBeveledBox(0.74, 0.065, 0.36, 0.022, 3), mats.darkLeather);
  bCush.position.y = 0.495;
  bench.add(bCush);
  for (const [bx, bz] of [[-0.33, -0.14], [0.33, -0.14], [-0.33, 0.14], [0.33, 0.14]]) {
    const bLeg = makeMesh(createBeveledBox(0.042, 0.41, 0.042, 0.005), mats.pianoBlackLacquer);
    bLeg.position.set(bx, 0.205, bz);
    bench.add(bLeg);
  }
  for (const kx of [-0.40, 0.40]) {
    const knob = makeMesh(new THREE.CylinderGeometry(0.022, 0.022, 0.025, 14), mats.pianoBlackLacquer);
    knob.rotation.z = Math.PI / 2;
    knob.position.set(kx, 0.43, 0);
    bench.add(knob);
  }

  return piano;
}

/**
 * Gibson Les Paul Style Single-Cutaway Electric Guitar on A-Frame Stand
 * Heritage Cherry Sunburst maple top, dual humbuckers, 3+3 tuners.
 */
function createLesPaulOnStand(mats) {
  const group = new THREE.Group();
  group.name = 'GibsonLesPaul';

  // A-Frame Guitar Stand
  for (const sx of [-0.14, 0.14]) {
    const legF = makeMesh(new THREE.CylinderGeometry(0.008, 0.008, 0.42, 8), mats.matteBlackMetal);
    legF.position.set(sx, 0.20, -0.08);
    legF.rotation.x = 0.32;
    group.add(legF);
    const legB = makeMesh(new THREE.CylinderGeometry(0.008, 0.008, 0.42, 8), mats.matteBlackMetal);
    legB.position.set(sx, 0.20, 0.08);
    legB.rotation.x = -0.32;
    group.add(legB);
    const cradle = makeMesh(new THREE.CylinderGeometry(0.011, 0.011, 0.14, 8), mats.darkLeather);
    cradle.rotation.x = Math.PI / 2;
    cradle.position.set(sx, 0.09, -0.13);
    group.add(cradle);
  }
  const standBar = makeMesh(new THREE.CylinderGeometry(0.009, 0.009, 0.28, 8), mats.matteBlackMetal);
  standBar.rotation.z = Math.PI / 2;
  standBar.position.set(0, 0.39, 0);
  group.add(standBar);

  // Guitar Assembly leaning back ~12 degrees on stand
  const gtr = new THREE.Group();
  gtr.position.set(0, 0.10, -0.09);
  gtr.rotation.x = -0.20;
  group.add(gtr);

  // Authentic Single-Cutaway Les Paul Body Shape (X: width ~0.33m, Y: length ~0.44m)
  const lp = new THREE.Shape();
  lp.moveTo(0, 0);
  // Lower bout right (treble side, +X)
  lp.bezierCurveTo(0.14, 0.0, 0.175, 0.07, 0.168, 0.145);
  // Waist right
  lp.bezierCurveTo(0.16, 0.20, 0.105, 0.23, 0.108, 0.275);
  // Single-cutaway sharp horn on treble side (+X)!
  lp.bezierCurveTo(0.112, 0.315, 0.145, 0.34, 0.132, 0.375);
  lp.bezierCurveTo(0.115, 0.405, 0.078, 0.38, 0.068, 0.348);
  // Cutaway pocket into neck heel
  lp.bezierCurveTo(0.058, 0.332, 0.032, 0.34, 0.030, 0.425);
  // Neck joint across to bass upper bout (-X, full rounded shoulder, no cutaway!)
  lp.lineTo(-0.032, 0.425);
  lp.bezierCurveTo(-0.085, 0.432, -0.135, 0.395, -0.135, 0.335);
  // Waist left
  lp.bezierCurveTo(-0.135, 0.285, -0.102, 0.255, -0.106, 0.22);
  // Lower bout left
  lp.bezierCurveTo(-0.115, 0.17, -0.175, 0.14, -0.170, 0.075);
  lp.bezierCurveTo(-0.165, 0.02, -0.10, 0.0, 0, 0);

  // Normalize UVs cleanly onto [0, 1] so Sunburst radial gradient centers on the guitar top!
  const bodyGeo = new THREE.ExtrudeGeometry(lp, {
    depth: 0.044,
    bevelEnabled: true,
    bevelThickness: 0.010,
    bevelSize: 0.008,
    bevelSegments: 4,
    curveSegments: 28
  });
  bodyGeo.computeBoundingBox();
  const bb = bodyGeo.boundingBox;
  const uvAttr = bodyGeo.attributes.uv;
  const posAttr = bodyGeo.attributes.position;
  for (let i = 0; i < posAttr.count; i++) {
    const u = (posAttr.getX(i) - bb.min.x) / (bb.max.x - bb.min.x);
    const v = (posAttr.getY(i) - bb.min.y) / (bb.max.y - bb.min.y);
    uvAttr.setXY(i, u, v);
  }
  uvAttr.needsUpdate = true;

  // Dual material: Sunburst top cap [0], rich Mahogany sides/back [1]
  const bodyMesh = makeMesh(bodyGeo, [mats.lesPaulSunburst, mats.mahogany]);
  bodyMesh.position.z = -0.022;
  gtr.add(bodyMesh);

  // Cream Pickguard on treble side
  const pg = makeMesh(createBeveledBox(0.082, 0.165, 0.004, 0.002), mats.linenIvory);
  pg.position.set(0.078, 0.26, 0.036);
  pg.rotation.z = -0.08;
  gtr.add(pg);

  // Dual Chrome-Covered Humbuckers (双拾音器) + cream bezels
  for (const py of [0.225, 0.342]) {
    const bezel = makeMesh(createBeveledBox(0.088, 0.045, 0.012, 0.002), mats.linenIvory);
    bezel.position.set(0, py, 0.034);
    gtr.add(bezel);
    const cover = makeMesh(createBeveledBox(0.072, 0.034, 0.016, 0.003), mats.chrome);
    cover.position.set(0, py, 0.037);
    gtr.add(cover);
  }

  // Tune-o-Matic Bridge & Stopbar Tailpiece
  const bridge = makeMesh(createBeveledBox(0.084, 0.014, 0.014, 0.002), mats.chrome);
  bridge.position.set(0, 0.165, 0.038);
  gtr.add(bridge);
  const tailpiece = makeMesh(createBeveledBox(0.088, 0.016, 0.014, 0.003), mats.chrome);
  tailpiece.position.set(0, 0.118, 0.036);
  gtr.add(tailpiece);

  // 4 Gold Speed Knobs + Upper Bout 3-Way Toggle Switch
  for (const [kx, ky] of [[0.068, 0.135], [0.112, 0.115], [0.068, 0.082], [0.112, 0.062]]) {
    const knob = makeMesh(new THREE.CylinderGeometry(0.012, 0.013, 0.015, 14), mats.brushedBrass);
    knob.rotation.x = Math.PI / 2;
    knob.position.set(kx, ky, 0.038);
    gtr.add(knob);
  }
  const toggle = makeMesh(new THREE.CylinderGeometry(0.004, 0.005, 0.022, 10), mats.linenIvory);
  toggle.rotation.x = Math.PI / 2;
  toggle.position.set(-0.078, 0.36, 0.039);
  gtr.add(toggle);

  // Mahogany Neck & Bound Rosewood Fretboard
  const neck = makeMesh(createBeveledBox(0.048, 0.46, 0.024, 0.008), mats.mahogany);
  neck.position.set(0, 0.62, 0.014);
  gtr.add(neck);
  const fretb = makeMesh(createBeveledBox(0.050, 0.46, 0.008, 0.002), mats.rosewood);
  fretb.position.set(0, 0.61, 0.028);
  gtr.add(fretb);
  // Subtle fret inlays
  for (let f = 0; f < 8; f++) {
    const inlay = makeMesh(new THREE.BoxGeometry(0.024, 0.009, 0.002), mats.linenIvory, false);
    inlay.position.set(0, 0.43 + f * 0.048, 0.033);
    gtr.add(inlay);
  }

  // Angled Classic Gibson Headstock with 3+3 Tuning Pegs (两侧各三枚弦钮)!
  const head = new THREE.Group();
  head.position.set(0, 0.85, 0.020);
  head.rotation.x = -0.22;
  gtr.add(head);
  const headSlab = makeMesh(createBeveledBox(0.076, 0.16, 0.016, 0.004), mats.pianoBlackLacquer);
  headSlab.position.y = 0.078;
  head.add(headSlab);
  // 3 tuners on LEFT (-X) and 3 tuners on RIGHT (+X)!
  for (let i = 0; i < 3; i++) {
    const ty = 0.036 + i * 0.042;
    for (const side of [-1, 1]) {
      const shaft = makeMesh(new THREE.CylinderGeometry(0.003, 0.003, 0.026, 8), mats.chrome);
      shaft.rotation.z = Math.PI / 2;
      shaft.position.set(side * 0.048, ty, 0);
      head.add(shaft);
      const peg = makeMesh(createBeveledBox(0.016, 0.012, 0.007, 0.002), mats.linenIvory);
      peg.position.set(side * 0.062, ty, 0);
      head.add(peg);
      const post = makeMesh(new THREE.CylinderGeometry(0.004, 0.004, 0.016, 8), mats.chrome);
      post.rotation.x = Math.PI / 2;
      post.position.set(side * 0.022, ty, 0.012);
      head.add(post);
    }
  }

  // 6 Fine Metallic Guitar Strings
  const strMat = new THREE.MeshStandardMaterial({ color: 0xe6e8ee, metalness: 0.95, roughness: 0.2 });
  for (let s = 0; s < 6; s++) {
    const sx = -0.020 + s * 0.008;
    const str = new THREE.Mesh(new THREE.CylinderGeometry(0.0009, 0.0009, 0.72, 5), strMat);
    str.position.set(sx, 0.51, 0.036);
    gtr.add(str);
  }

  return group;
}

/**
 * 4-String Long-Scale Electric Bass on Independent Stand
 * Distinctly longer neck (~1.18m total height vs guitar's ~1.00m), 4 thicker strings, 4-in-line tuners.
 */
function createElectricBassOnStand(mats) {
  const group = new THREE.Group();
  group.name = 'FourStringBass';

  // Independent Stand
  for (const sx of [-0.14, 0.14]) {
    const legF = makeMesh(new THREE.CylinderGeometry(0.008, 0.008, 0.44, 8), mats.matteBlackMetal);
    legF.position.set(sx, 0.21, -0.08);
    legF.rotation.x = 0.30;
    group.add(legF);
    const legB = makeMesh(new THREE.CylinderGeometry(0.008, 0.008, 0.44, 8), mats.matteBlackMetal);
    legB.position.set(sx, 0.21, 0.08);
    legB.rotation.x = -0.30;
    group.add(legB);
    const cradle = makeMesh(new THREE.CylinderGeometry(0.011, 0.011, 0.14, 8), mats.darkLeather);
    cradle.rotation.x = Math.PI / 2;
    cradle.position.set(sx, 0.09, -0.13);
    group.add(cradle);
  }

  const bass = new THREE.Group();
  bass.position.set(0, 0.10, -0.09);
  bass.rotation.x = -0.19;
  group.add(bass);

  // Double-cutaway offset J-Bass silhouette
  const bs = new THREE.Shape();
  bs.moveTo(0, 0);
  bs.bezierCurveTo(0.15, 0.0, 0.18, 0.08, 0.165, 0.16);
  bs.bezierCurveTo(0.15, 0.23, 0.10, 0.27, 0.115, 0.32);
  bs.bezierCurveTo(0.135, 0.36, 0.135, 0.40, 0.105, 0.415);
  bs.bezierCurveTo(0.075, 0.425, 0.06, 0.365, 0.032, 0.375);
  bs.lineTo(0.026, 0.43);
  bs.lineTo(-0.028, 0.43);
  bs.bezierCurveTo(-0.055, 0.38, -0.085, 0.47, -0.125, 0.485);
  bs.bezierCurveTo(-0.165, 0.49, -0.155, 0.40, -0.12, 0.33);
  bs.bezierCurveTo(-0.105, 0.28, -0.14, 0.22, -0.175, 0.14);
  bs.bezierCurveTo(-0.195, 0.06, -0.12, 0.0, 0, 0);

  const bGeo = new THREE.ExtrudeGeometry(bs, {
    depth: 0.042,
    bevelEnabled: true,
    bevelThickness: 0.009,
    bevelSize: 0.008,
    bevelSegments: 3,
    curveSegments: 24
  });
  const body = makeMesh(bGeo, mats.bassBody);
  body.position.z = -0.021;
  bass.add(body);

  // Cream Pickguard + Chrome Control Plate
  const pg = makeMesh(createBeveledBox(0.14, 0.21, 0.004, 0.002), mats.linenIvory);
  pg.position.set(0.035, 0.27, 0.034);
  bass.add(pg);
  const ctrl = makeMesh(createBeveledBox(0.042, 0.125, 0.006, 0.002), mats.chrome);
  ctrl.position.set(0.092, 0.145, 0.035);
  ctrl.rotation.z = 0.22;
  bass.add(ctrl);

  // Dual J-Bass Single-Coil Pickups & Heavy Chrome Bass Bridge
  for (const py of [0.185, 0.295]) {
    const pu = makeMesh(createBeveledBox(0.092, 0.020, 0.015, 0.002), mats.matteBlackMetal);
    pu.position.set(0, py, 0.035);
    bass.add(pu);
  }
  const bridge = makeMesh(createBeveledBox(0.082, 0.044, 0.015, 0.002), mats.chrome);
  bridge.position.set(0, 0.092, 0.036);
  bass.add(bridge);

  // Noticeably Longer 34" Maple/Rosewood Bass Neck (~0.62m!)
  const neck = makeMesh(createBeveledBox(0.044, 0.63, 0.024, 0.008), mats.oakTrim);
  neck.position.set(0, 0.72, 0.014);
  bass.add(neck);
  const fb = makeMesh(createBeveledBox(0.046, 0.62, 0.008, 0.002), mats.rosewood);
  fb.position.set(0, 0.71, 0.027);
  bass.add(fb);

  // Classic 4-in-line Bass Headstock with Large Clover Tuners
  const head = makeMesh(createBeveledBox(0.082, 0.20, 0.016, 0.006), mats.oakTrim);
  head.position.set(0.012, 1.12, 0.015);
  bass.add(head);
  for (let i = 0; i < 4; i++) {
    const ty = 1.045 + i * 0.044;
    const shaft = makeMesh(new THREE.CylinderGeometry(0.004, 0.004, 0.032, 8), mats.chrome);
    shaft.rotation.z = Math.PI / 2;
    shaft.position.set(-0.046, ty, 0.015);
    bass.add(shaft);
    const clover = makeMesh(createBeveledBox(0.022, 0.024, 0.006, 0.003), mats.chrome);
    clover.position.set(-0.066, ty, 0.015);
    bass.add(clover);
  }

  // 4 Thick Metallic Bass Strings
  const bStrMat = new THREE.MeshStandardMaterial({ color: 0xd0d4dc, metalness: 0.94, roughness: 0.24 });
  for (let s = 0; s < 4; s++) {
    const sx = -0.0165 + s * 0.011;
    const str = new THREE.Mesh(new THREE.CylinderGeometry(0.0016 + (3 - s) * 0.0003, 0.0016, 0.96, 6), bStrMat);
    str.position.set(sx, 0.57, 0.036);
    bass.add(str);
  }

  return group;
}

/**
 * Wired Effects Pedalboard (接好线的效果器踏板板) with stomp footswitches, knobs,
 * colored glowing indicator LEDs, patch cables, and instrument lead to the guitar amp.
 */
function createPedalboard(mats) {
  const pb = new THREE.Group();
  pb.name = 'Pedalboard';

  // Angled matte-black aluminum rail board
  const base = makeMesh(createBeveledBox(0.68, 0.045, 0.34, 0.006), mats.matteBlackMetal);
  base.position.set(0, 0.032, 0);
  base.rotation.x = 0.14;
  pb.add(base);

  const pedalSpecs = [
    { x: -0.25, z: 0.06, col: 0xd88c28, led: 0x33ff66, knobs: 3 }, // Overdrive
    { x: -0.10, z: 0.06, col: 0x26828e, led: 0x38d9ff, knobs: 4 }, // Chorus
    { x: 0.05,  z: 0.06, col: 0x30589c, led: 0x5aa6ff, knobs: 4 }, // Delay
    { x: 0.20,  z: 0.06, col: 0x623980, led: 0xff4d6d, knobs: 3 }, // Reverb
    { x: -0.18, z: -0.09, col: 0xa42828, led: 0xff9f1c, knobs: 3 }, // Fuzz
    { x: 0.04,  z: -0.09, col: 0x1a1c20, led: 0x4cff8f, knobs: 2 }  // Chromatic Tuner
  ];

  const cableMat = new THREE.MeshStandardMaterial({ color: 0x141518, roughness: 0.72 });

  for (let i = 0; i < pedalSpecs.length; i++) {
    const p = pedalSpecs[i];
    const pGroup = new THREE.Group();
    const yOff = 0.055 + (-p.z) * 0.14;
    pGroup.position.set(p.x, yOff, p.z);
    pGroup.rotation.x = 0.14;
    pb.add(pGroup);

    const pMat = new THREE.MeshStandardMaterial({ color: p.col, roughness: 0.34, metalness: 0.32 });
    const box = makeMesh(createBeveledBox(0.088, 0.038, 0.118, 0.005), pMat);
    box.position.y = 0.019;
    pGroup.add(box);

    // Chrome footswitch stomp button (脚钉)
    const nut = makeMesh(new THREE.CylinderGeometry(0.008, 0.009, 0.008, 8), mats.chrome);
    nut.position.set(0, 0.041, 0.034);
    pGroup.add(nut);
    const stomp = makeMesh(new THREE.CylinderGeometry(0.0055, 0.0055, 0.014, 10), mats.chrome);
    stomp.position.set(0, 0.048, 0.034);
    pGroup.add(stomp);

    // Control Knobs (旋钮)
    for (let k = 0; k < p.knobs; k++) {
      const kx = p.knobs === 2 ? -0.02 + k * 0.04 : -0.028 + (k / (p.knobs - 1)) * 0.056;
      const knob = makeMesh(new THREE.CylinderGeometry(0.007, 0.008, 0.012, 10), mats.matteBlackMetal);
      knob.position.set(kx, 0.044, -0.032);
      pGroup.add(knob);
    }

    // Glowing colored LED indicator (彩色指示灯)
    const led = new THREE.Mesh(
      new THREE.SphereGeometry(0.0045, 8, 8),
      new THREE.MeshBasicMaterial({ color: p.led })
    );
    led.position.set(0, 0.040, -0.004);
    pGroup.add(led);

    // Patch cables linking adjacent front-row pedals
    if (i < 3) {
      const next = pedalSpecs[i + 1];
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(p.x + 0.046, yOff + 0.018, p.z),
        new THREE.Vector3((p.x + next.x) * 0.5, yOff + 0.026, p.z - 0.022),
        new THREE.Vector3(next.x - 0.046, yOff + 0.018, next.z)
      ]);
      pb.add(makeMesh(new THREE.TubeGeometry(curve, 10, 0.0036, 6, false), cableMat, false));
    }
  }

  // Instrument patch cable snaking cleanly across oak floor from pedalboard directly into the Guitar Tube Amp!
  // Under pedalboard rotation.y = -PI/2 at (3.52, 0, 3.85): local (x,y,z) -> world (3.52 - z, y, 3.85 + x)
  const leadCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.24, 0.055, -0.09),
    new THREE.Vector3(-0.38, 0.012, -0.42),
    new THREE.Vector3(-0.62, 0.010, -1.08),
    new THREE.Vector3(-0.88, 0.012, -1.78),
    new THREE.Vector3(-0.93, 0.545, -2.06)
  ]);
  pb.add(makeMesh(new THREE.TubeGeometry(leadCurve, 28, 0.0055, 8, false), cableMat, false));

  return pb;
}

/**
 * Complete 5-Piece Acoustic Drum Kit (底鼓、军鼓、通鼓、踩镲、吊镲、鼓凳、踏板、金属支架)
 * Centered around drummer sitting at local (+0.65, 0, 0) facing -X (West toward ocean!).
 */
function createDrumKit(mats) {
  const kit = new THREE.Group();
  kit.name = 'AcousticDrumKit';

  // Dark woven studio drum rug underneath
  const rug = makeMesh(createBeveledBox(2.55, 0.014, 2.35, 0.005), mats.rugDrum, false, true);
  rug.position.set(0.12, 0.007, 0);
  kit.add(rug);

  const addDrumShell = (radius, depth, x, y, z, rx, ry, rz, frontDark = false) => {
    const g = new THREE.Group();
    g.position.set(x, y, z);
    g.rotation.set(rx, ry, rz);
    kit.add(g);

    const shell = makeMesh(new THREE.CylinderGeometry(radius, radius, depth, 28, 1, true), mats.drumShell);
    g.add(shell);
    const headTop = makeMesh(new THREE.CircleGeometry(radius - 0.003, 28), mats.drumHead, false, true);
    headTop.rotation.x = -Math.PI / 2;
    headTop.position.y = depth * 0.5 - 0.004;
    g.add(headTop);
    const headBot = makeMesh(new THREE.CircleGeometry(radius - 0.003, 28), frontDark ? mats.drumHeadFront : mats.drumHead, false, true);
    headBot.rotation.x = Math.PI / 2;
    headBot.position.y = -depth * 0.5 + 0.004;
    g.add(headBot);

    // Chrome tension hoops & instanced tension rods (saves ~40 draw calls across the 5 drums!)
    for (const hy of [-depth * 0.49, depth * 0.49]) {
      const hoop = makeMesh(new THREE.TorusGeometry(radius + 0.005, 0.008, 6, 22), mats.chrome, false);
      hoop.rotation.x = Math.PI / 2;
      hoop.position.y = hy;
      g.add(hoop);
    }
    const lugCount = radius > 0.24 ? 10 : 8;
    const lugGeo = new THREE.CylinderGeometry(0.003, 0.003, depth * 0.96, 5);
    const lugInst = new THREE.InstancedMesh(lugGeo, mats.chrome, lugCount);
    const lDum = new THREE.Object3D();
    for (let l = 0; l < lugCount; l++) {
      const a = (l / lugCount) * Math.PI * 2;
      lDum.position.set(Math.cos(a) * (radius + 0.012), 0, Math.sin(a) * (radius + 0.012));
      lDum.updateMatrix();
      lugInst.setMatrixAt(l, lDum.matrix);
    }
    lugInst.instanceMatrix.needsUpdate = true;
    g.add(lugInst);
    return g;
  };

  // 1. 22" Bass Drum / Kick (底鼓) centered at (-0.18, 0.30, 0), axis along X (facing West!)
  addDrumShell(0.29, 0.46, -0.18, 0.31, 0, 0, 0, Math.PI / 2, true);
  // Bass drum telescopic chrome spurs
  for (const sz of [-0.30, 0.30]) {
    const spur = makeMesh(new THREE.CylinderGeometry(0.006, 0.005, 0.34, 8), mats.chrome);
    spur.position.set(-0.24, 0.14, sz * 1.15);
    spur.rotation.x = sz > 0 ? -0.45 : 0.45;
    kit.add(spur);
  }
  // Bass Drum Kick Pedal (底鼓踏板) + Beater on drummer's (+X) side
  const kPedBase = makeMesh(createBeveledBox(0.28, 0.015, 0.11, 0.003), mats.matteBlackMetal);
  kPedBase.position.set(0.20, 0.022, 0);
  kit.add(kPedBase);
  const kPedBoard = makeMesh(createBeveledBox(0.24, 0.012, 0.085, 0.003), mats.brushedSteel);
  kPedBoard.position.set(0.21, 0.055, 0);
  kPedBoard.rotation.z = 0.26;
  kit.add(kPedBoard);
  const beaterRod = makeMesh(new THREE.CylinderGeometry(0.004, 0.004, 0.26, 8), mats.chrome);
  beaterRod.position.set(0.11, 0.20, 0);
  beaterRod.rotation.z = -0.18;
  kit.add(beaterRod);
  const beaterHead = makeMesh(new THREE.CylinderGeometry(0.020, 0.020, 0.032, 12), mats.linenIvory);
  beaterHead.rotation.z = Math.PI / 2;
  beaterHead.position.set(0.085, 0.31, 0);
  kit.add(beaterHead);

  // 2. Twin Rack Toms (高音/中音通鼓) mounted on central chrome mount post above kick
  const tomPost = makeMesh(new THREE.CylinderGeometry(0.014, 0.016, 0.28, 10), mats.chrome);
  tomPost.position.set(-0.14, 0.72, 0);
  kit.add(tomPost);
  addDrumShell(0.155, 0.20, -0.06, 0.84, 0.20, -0.18, 0, -0.35);  // High Tom (12")
  addDrumShell(0.175, 0.22, -0.08, 0.82, -0.20, 0.18, 0, -0.35);  // Mid Tom (13")

  // 3. 16" Floor Tom (落地通鼓) on drummer's right (-Z side) with 3 chrome legs
  addDrumShell(0.21, 0.38, 0.34, 0.50, -0.44, 0, 0, -0.06);
  for (let l = 0; l < 3; l++) {
    const a = (l / 3) * Math.PI * 2 + 0.4;
    const leg = makeMesh(new THREE.CylinderGeometry(0.006, 0.005, 0.56, 8), mats.chrome);
    leg.position.set(0.34 + Math.cos(a) * 0.22, 0.28, -0.44 + Math.sin(a) * 0.22);
    kit.add(leg);
  }

  // 4. 14" Snare Drum (军鼓) on chrome tripod stand (drummer's left-front, +Z side)
  const addTripodStand = (x, z, height) => {
    const shaft = makeMesh(new THREE.CylinderGeometry(0.011, 0.013, height, 10), mats.chrome);
    shaft.position.set(x, height * 0.5 + 0.05, z);
    kit.add(shaft);
    const collarY = 0.24;
    const collar = makeMesh(new THREE.CylinderGeometry(0.020, 0.020, 0.036, 10), mats.matteBlackMetal);
    collar.position.set(x, collarY, z);
    kit.add(collar);
    for (let l = 0; l < 3; l++) {
      const a = (l / 3) * Math.PI * 2;
      const pTop = new THREE.Vector3(x, collarY, z);
      const pFoot = new THREE.Vector3(x + Math.cos(a) * 0.22, 0.012, z + Math.sin(a) * 0.22);
      const v = new THREE.Vector3().subVectors(pFoot, pTop);
      const leg = makeMesh(new THREE.CylinderGeometry(0.006, 0.006, v.length(), 8), mats.chrome);
      leg.position.copy(pTop).addScaledVector(v, 0.5);
      leg.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), v.clone().normalize());
      kit.add(leg);
    }
  };
  addTripodStand(0.28, 0.26, 0.54);
  const snare = addDrumShell(0.185, 0.145, 0.28, 0.68, 0.26, 0.04, 0, -0.10);
  // Make snare shell gleaming brushed steel!
  snare.children[0].material = mats.brushedSteel;

  // 5. Hi-Hat Stand & Twin 14" Spun-Bronze Cymbals (踩镲 + 脚踏板)
  addTripodStand(0.30, 0.62, 0.94);
  const hhRod = makeMesh(new THREE.CylinderGeometry(0.004, 0.004, 0.22, 8), mats.chrome);
  hhRod.position.set(0.30, 1.06, 0.62);
  kit.add(hhRod);
  for (const hy of [0.965, 0.992]) {
    const hh = makeMesh(new THREE.ConeGeometry(0.18, 0.018, 28, 1, true), mats.cymbalBronze);
    hh.position.set(0.30, hy, 0.62);
    if (hy < 0.98) hh.rotation.x = Math.PI;
    kit.add(hh);
  }
  const hhPed = makeMesh(createBeveledBox(0.22, 0.012, 0.075, 0.002), mats.brushedSteel);
  hhPed.position.set(0.42, 0.05, 0.58);
  hhPed.rotation.set(0, -0.3, 0.24);
  kit.add(hhPed);

  // 6. Crash & Ride Cymbals (吊镲) on Tall Chrome Boom Stands
  const addCymbalStand = (sx, sz, cy, radius, tiltX, tiltZ) => {
    addTripodStand(sx, sz, cy - 0.06);
    const cym = makeMesh(new THREE.ConeGeometry(radius, 0.028, 32, 1, true), mats.cymbalBronze);
    cym.position.set(sx, cy, sz);
    cym.rotation.set(tiltX, 0, tiltZ);
    kit.add(cym);
    const bell = makeMesh(new THREE.SphereGeometry(radius * 0.22, 14, 8, 0, Math.PI * 2, 0, Math.PI * 0.45), mats.cymbalBronze);
    bell.position.set(sx, cy + 0.008, sz);
    bell.rotation.set(tiltX, 0, tiltZ);
    kit.add(bell);
  };
  addCymbalStand(-0.20, 0.62, 1.28, 0.22, -0.14, -0.22); // Left Crash (18")
  addCymbalStand(-0.26, -0.62, 1.18, 0.27, 0.16, -0.20); // Ride (21")
  addCymbalStand(0.12, -0.78, 1.34, 0.20, 0.18, -0.16);  // Right Crash (16")

  // 7. Round Padded Leather Drum Throne (鼓凳)
  addTripodStand(0.74, 0.02, 0.46);
  const throneSeat = makeMesh(new THREE.CylinderGeometry(0.175, 0.17, 0.085, 24), mats.darkLeather);
  throneSeat.position.set(0.74, 0.53, 0.02);
  kit.add(throneSeat);

  return kit;
}

/**
 * Build the complete Mezzanine Music Studio (Y = 3.25m, X: +0.55..+6.5, Z: -8.0..+6.55)
 */
export function buildMezzanine(scene, mats, colliders, practicalLights) {
  const root = new THREE.Group();
  root.name = 'MezzanineStudio';
  root.position.y = APT.mezzFloorY; // Everything placed relative to Mezzanine floor Y = 0 -> world Y = 3.25!
  scene.add(root);

  const shadowTex = mats.textures.contactShadowTex;
  const addShadow = (w, d, x, z, opacity = 0.34) => {
    const s = createContactShadow(w, d, opacity, shadowTex);
    s.position.set(x, 0.005, z);
    root.add(s);
  };
  const addCol = (minX, maxX, minZ, maxZ) => {
    colliders.mezz.push({ minX, maxX, minZ, maxZ });
  };
  const registerLight = (light, baseIntensity, nightBoost = 1.7) => {
    root.add(light);
    practicalLights.push({ light, baseIntensity, nightBoost, isCool: false });
    return light;
  };

  // =========================================================================
  // 1. HERO: STEINWAY & SONS D-274 CONCERT GRAND PIANO (2.74m)
  // Positioned center-front overlooking double-height hall & West ocean!
  // Bench at North side (Z ≈ -2.1), tail sweeps South (Z ≈ +1.2), raised lid opens WEST!
  // =========================================================================
  const piano = createSteinwayD274(mats);
  piano.position.set(2.55, 0, -1.52);
  piano.rotation.y = -0.10; // Slight subtle 6-deg turn toward the sunset window for gleaming side reflection!
  root.add(piano);
  addShadow(2.25, 3.35, 2.55, -0.20, 0.38);

  // Piano + bench colliders (leaving generous 1.0m+ walkway on West rail side, behind bench, and East!)
  addCol(1.66, 3.45, -1.78, 1.32); // Piano body
  addCol(2.12, 3.00, -2.36, -1.86); // Piano bench (leaves Z: -3.8..-2.4 open behind bench!)

  // =========================================================================
  // 2. GIBSON LES PAUL + 4-STRING BASS + PEDALBOARD + AMPS (South Mezzanine: Z: +2.2..+5.5)
  // =========================================================================
  const lesPaul = createLesPaulOnStand(mats);
  lesPaul.position.set(4.65, 0, 3.32);
  lesPaul.rotation.y = -Math.PI * 0.58; // Faces West/North-West into studio light
  root.add(lesPaul);
  addShadow(0.55, 0.55, 4.65, 3.32, 0.28);

  const bass = createElectricBassOnStand(mats);
  bass.position.set(4.65, 0, 4.48);
  bass.rotation.y = -Math.PI * 0.46;
  root.add(bass);
  addShadow(0.55, 0.55, 4.65, 4.48, 0.28);

  // Wired Effects Pedalboard on floor in front of guitar & guitarist playing zone!
  const pedalboard = createPedalboard(mats);
  pedalboard.position.set(3.52, 0, 3.85);
  pedalboard.rotation.y = -Math.PI * 0.5;
  root.add(pedalboard);

  // Guitar Tube Amp (吉他音箱) at X = +5.75, Z = +2.92
  const gAmp = new THREE.Group();
  gAmp.position.set(5.78, 0, 2.92);
  gAmp.rotation.y = -Math.PI * 0.52;
  root.add(gAmp);
  addShadow(0.85, 0.48, 5.78, 2.92, 0.36);
  const gCab = makeMesh(createBeveledBox(0.72, 0.62, 0.32, 0.015), mats.darkLeather);
  gCab.position.y = 0.31;
  gAmp.add(gCab);
  const gGrille = makeMesh(new THREE.BoxGeometry(0.65, 0.44, 0.015), mats.linenTaupe, false, true);
  gGrille.position.set(0, 0.27, 0.158);
  gAmp.add(gGrille);
  const gPanel = makeMesh(new THREE.BoxGeometry(0.65, 0.095, 0.018), mats.brushedBrass);
  gPanel.position.set(0, 0.545, 0.158);
  gAmp.add(gPanel);
  for (let k = 0; k < 6; k++) {
    const knob = makeMesh(new THREE.CylinderGeometry(0.011, 0.012, 0.016, 10), mats.matteBlackMetal);
    knob.rotation.x = Math.PI / 2;
    knob.position.set(-0.22 + k * 0.075, 0.545, 0.172);
    gAmp.add(knob);
  }
  // Glowing ruby pilot jewel light
  const gPilot = new THREE.Mesh(
    new THREE.SphereGeometry(0.008, 8, 8),
    new THREE.MeshBasicMaterial({ color: 0xff3b30 })
  );
  gPilot.position.set(0.26, 0.545, 0.170);
  gAmp.add(gPilot);

  // Bass Amp Cabinet + Head (贝斯音箱) at X = +5.78, Z = +4.46
  const bAmp = new THREE.Group();
  bAmp.position.set(5.78, 0, 4.46);
  bAmp.rotation.y = -Math.PI * 0.48;
  root.add(bAmp);
  addShadow(0.82, 0.54, 5.78, 4.46, 0.38);
  const bCab = makeMesh(createBeveledBox(0.64, 0.72, 0.42, 0.014), mats.matteBlackMetal);
  bCab.position.y = 0.36;
  bAmp.add(bCab);
  const bGrille = makeMesh(new THREE.BoxGeometry(0.58, 0.64, 0.015), mats.linenCharcoal, false, true);
  bGrille.position.set(0, 0.36, 0.208);
  bAmp.add(bGrille);
  const bHead = makeMesh(createBeveledBox(0.58, 0.16, 0.32, 0.01), mats.brushedSteel);
  bHead.position.y = 0.80;
  bAmp.add(bHead);
  const bLed = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.014, 0.008), new THREE.MeshBasicMaterial({ color: 0x4cc9f0 }));
  bLed.position.set(-0.14, 0.80, 0.162);
  bAmp.add(bLed);

  addCol(4.35, 6.25, 2.52, 5.00);

  // =========================================================================
  // 3. COMPLETE ACOUSTIC DRUM KIT (North Mezzanine: X: +3.1..+5.5, Z: -7.1..-4.6)
  // =========================================================================
  const drums = createDrumKit(mats);
  drums.position.set(4.15, 0, -5.85);
  drums.rotation.y = 0.14;
  root.add(drums);
  addCol(3.05, 5.25, -6.95, -4.75);

  // =========================================================================
  // 4. STUDIO MONITORS, MIXING CREDENZA & WALNUT ACOUSTIC PANELS
  // =========================================================================
  // Walnut Studio Credenza against East Wall behind Piano (X: +5.95, Z: -1.5..+0.8)
  const cred = makeMesh(createBeveledBox(0.56, 0.76, 2.25, 0.012, 2, 0.8), mats.walnut);
  cred.position.set(6.14, 0.38, -0.35);
  root.add(cred);
  addShadow(0.75, 2.38, 6.14, -0.35, 0.34);
  // Audio interface / compact analog console on credenza
  const iface = makeMesh(createBeveledBox(0.28, 0.055, 0.52, 0.006), mats.matteBlackMetal);
  iface.position.set(6.10, 0.788, -0.35);
  root.add(iface);
  const vuGlow = new THREE.Mesh(new THREE.BoxGeometry(0.015, 0.025, 0.14), mats.emissiveWarmStrip);
  vuGlow.position.set(5.96, 0.79, -0.35);
  root.add(vuGlow);

  // Pair of Studio Reference Monitors (监听音箱) on isolation floor stands flanking credenza
  for (const [mz, rotY] of [[-1.78, -Math.PI * 0.42], [1.08, -Math.PI * 0.58]]) {
    const mon = new THREE.Group();
    mon.position.set(5.85, 0, mz);
    mon.rotation.y = rotY;
    root.add(mon);
    const sBase = makeMesh(createBeveledBox(0.30, 0.022, 0.30, 0.004), mats.matteBlackMetal);
    sBase.position.y = 0.011;
    mon.add(sBase);
    const sCol = makeMesh(new THREE.CylinderGeometry(0.022, 0.026, 0.96, 12), mats.matteBlackMetal);
    sCol.position.y = 0.50;
    mon.add(sCol);
    const mCab = makeMesh(createBeveledBox(0.26, 0.38, 0.28, 0.010), mats.matteBlackMetal);
    mCab.position.y = 1.17;
    mon.add(mCab);
    // Iconic studio monitor driver cone + waveguide tweeter
    const cone = makeMesh(new THREE.CylinderGeometry(0.088, 0.058, 0.018, 22), mats.brushedBrass);
    cone.rotation.x = Math.PI / 2;
    cone.position.set(0, 1.11, 0.142);
    mon.add(cone);
    const dustCap = makeMesh(new THREE.SphereGeometry(0.028, 12, 8), mats.matteBlackMetal);
    dustCap.position.set(0, 1.11, 0.148);
    mon.add(dustCap);
    const tw = makeMesh(new THREE.CylinderGeometry(0.032, 0.024, 0.012, 16), mats.darkBronzeFrame);
    tw.rotation.x = Math.PI / 2;
    tw.position.set(0, 1.26, 0.142);
    mon.add(tw);
    const powerDot = new THREE.Mesh(new THREE.SphereGeometry(0.005, 8, 8), mats.emissiveWarmStrip);
    powerDot.position.set(0, 1.32, 0.144);
    mon.add(powerDot);
  }
  addCol(5.60, 6.50, -2.05, 1.35);

  // Architectural Walnut-Slat Acoustic Treatment Panels (吸音板) — tasteful rhythm on East & North studio walls
  for (const pz of [-5.8, -3.2, -0.35, 2.9, 4.6]) {
    const panel = makeMesh(createBeveledBox(0.045, 2.45, 1.35, 0.006), mats.acousticPanel, true, true);
    panel.position.set(6.46, 1.68, pz);
    root.add(panel);
  }
  for (const px of [2.1, 4.1]) {
    const panel = makeMesh(createBeveledBox(1.45, 2.45, 0.045, 0.006), mats.acousticPanel, true, true);
    panel.position.set(px, 1.68, -7.96);
    root.add(panel);
  }

  // =========================================================================
  // 5. WARM STUDIO ARCHITECTURAL LIGHTING (2800K)
  // =========================================================================
  // Linear brass chandelier floating cleanly over the Steinway D-274 (Y = 2.65 above mezzanine floor)
  const chandBar = makeMesh(new THREE.CylinderGeometry(0.016, 0.016, 2.20, 16), mats.brushedBrass);
  chandBar.rotation.x = Math.PI / 2;
  chandBar.position.set(2.55, 2.62, -0.30);
  root.add(chandBar);
  const chandGlow = makeMesh(new THREE.BoxGeometry(0.020, 0.014, 2.10), mats.emissiveWarmStrip, false);
  chandGlow.position.set(2.55, 2.605, -0.30);
  root.add(chandGlow);
  for (const cz of [-1.15, 0.55]) {
    const wire = makeMesh(new THREE.CylinderGeometry(0.003, 0.003, 0.93, 8), mats.darkBronzeFrame, false);
    wire.position.set(2.55, 3.08, cz);
    root.add(wire);
  }

  // Consolidated Warm Mezzanine Studio Hero PointLight (2800K, illuminates Steinway harp, drums & guitars cleanly!)
  const pianoLight = new THREE.PointLight(0xffcf94, 4.8, 14.5, 1.45);
  pianoLight.position.set(3.2, 2.75, -0.5);
  registerLight(pianoLight, 3.6, 1.85);

  return { root, piano };
}
