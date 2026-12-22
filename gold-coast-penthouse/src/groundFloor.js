import * as THREE from 'three';
import {
  createBeveledBox,
  createSculptedCushion,
  createContactShadow,
  makeMesh
} from './geomUtils.js';

/**
 * Build all Ground Floor interiors with real metric proportions, beveled edges,
 * contact shadows, local practical lights, and exact walkways (>= 1.1m).
 */
export function buildGroundFloor(scene, mats, colliders, practicalLights) {
  const root = new THREE.Group();
  root.name = 'GroundFloor';
  scene.add(root);

  const shadowTex = mats.textures.contactShadowTex;

  const addCol = (minX, maxX, minZ, maxZ) => {
    colliders.ground.push({ minX, maxX, minZ, maxZ });
  };

  const addShadow = (w, d, x, z, opacity = 0.34, y = 0.004) => {
    const s = createContactShadow(w, d, opacity, shadowTex);
    s.position.set(x, y, z);
    root.add(s);
  };

  const registerLight = (light, baseIntensity, nightBoost = 1.65, isCool = false) => {
    root.add(light);
    practicalLights.push({ light, baseIntensity, nightBoost, isCool });
    return light;
  };

  // =========================================================================
  // 1. KITCHEN (South-East, Left looking West from Entry: X: +1.7..+6.5, Z: +2.4..+6.47)
  // =========================================================================
  const kitchen = new THREE.Group();
  kitchen.name = 'Kitchen';
  root.add(kitchen);

  // --- East Wall Millwork (X: +5.78..+6.48, Z: +2.45..+6.45) ---
  // Built-in Refrigerator (Z: +2.48..+3.36, height 2.32m)
  const fridgeBody = makeMesh(createBeveledBox(0.72, 2.30, 0.88, 0.014), mats.brushedSteel);
  fridgeBody.position.set(6.12, 1.15, 2.92);
  kitchen.add(fridgeBody);
  // French door seams + bottom freezer seam
  const fSeamV = makeMesh(new THREE.BoxGeometry(0.015, 1.56, 0.012), mats.matteBlackMetal, false);
  fSeamV.position.set(5.76, 1.50, 2.92);
  kitchen.add(fSeamV);
  const fSeamH = makeMesh(new THREE.BoxGeometry(0.015, 0.014, 0.88), mats.matteBlackMetal, false);
  fSeamH.position.set(5.76, 0.72, 2.92);
  kitchen.add(fSeamH);
  // Recessed handles + water/ice dispenser alcove
  for (const hz of [2.85, 2.99]) {
    const hdl = makeMesh(new THREE.CylinderGeometry(0.009, 0.009, 0.62, 12), mats.chrome);
    hdl.position.set(5.73, 1.32, hz);
    kitchen.add(hdl);
  }
  const fzHdl = makeMesh(new THREE.CylinderGeometry(0.009, 0.009, 0.56, 12), mats.chrome);
  fzHdl.rotation.x = Math.PI / 2;
  fzHdl.position.set(5.73, 0.62, 2.92);
  kitchen.add(fzHdl);
  const disp = makeMesh(new THREE.BoxGeometry(0.03, 0.28, 0.18), mats.matteBlackMetal, false);
  disp.position.set(5.76, 1.46, 2.68);
  kitchen.add(disp);

  // Tall Built-in Oven Tower (Z: +3.38..+4.18, height 2.32m)
  const ovenCab = makeMesh(createBeveledBox(0.70, 2.30, 0.78, 0.01, 2, 0.8), mats.walnut);
  ovenCab.position.set(6.13, 1.15, 3.78);
  kitchen.add(ovenCab);
  // Main built-in oven door (eye-level dark glass + steel handle + subtle clock display)
  const ovenGlass = makeMesh(createBeveledBox(0.04, 0.58, 0.62, 0.006), mats.tvScreen);
  ovenGlass.position.set(5.77, 1.16, 3.78);
  kitchen.add(ovenGlass);
  const ovenTrim = makeMesh(new THREE.BoxGeometry(0.03, 0.09, 0.62), mats.matteBlackMetal, false);
  ovenTrim.position.set(5.77, 1.49, 3.78);
  kitchen.add(ovenTrim);
  const ovenClock = makeMesh(new THREE.BoxGeometry(0.01, 0.025, 0.09), mats.emissiveWarmStrip, false);
  ovenClock.position.set(5.752, 1.49, 3.78);
  kitchen.add(ovenClock);
  const ovenHandle = makeMesh(new THREE.CylinderGeometry(0.010, 0.010, 0.52, 12), mats.brushedSteel);
  ovenHandle.rotation.x = Math.PI / 2;
  ovenHandle.position.set(5.72, 1.38, 3.78);
  kitchen.add(ovenHandle);
  // Upper built-in speed oven / microwave
  const microGlass = makeMesh(createBeveledBox(0.04, 0.36, 0.62, 0.006), mats.tvScreen);
  microGlass.position.set(5.77, 1.75, 3.78);
  kitchen.add(microGlass);
  // Cabinet header panel above fridge/oven up to soffit (Y = 2.30..2.95)
  const tallHeader = makeMesh(createBeveledBox(0.70, 0.65, 1.70, 0.008, 2, 0.8), mats.walnut);
  tallHeader.position.set(6.13, 2.625, 3.33);
  kitchen.add(tallHeader);

  // East Prep Counter Run (Z: +4.18..+6.45)
  const eastBase = makeMesh(createBeveledBox(0.68, 0.86, 2.26, 0.008, 2, 0.8), mats.walnut);
  eastBase.position.set(6.14, 0.43, 5.32);
  kitchen.add(eastBase);
  const eastTop = makeMesh(createBeveledBox(0.72, 0.045, 2.28, 0.006, 2, 0.7), mats.stoneCounter);
  eastTop.position.set(6.12, 0.882, 5.32);
  kitchen.add(eastTop);
  const eastSplash = makeMesh(new THREE.BoxGeometry(0.025, 0.64, 2.28), mats.stoneCounter, false, true);
  eastSplash.position.set(6.47, 1.22, 5.32);
  kitchen.add(eastSplash);
  // East Upper Cabinets (Y: 1.54..2.95) + Under-Cabinet LED Strip
  const eastUpper = makeMesh(createBeveledBox(0.42, 1.40, 2.26, 0.008, 2, 0.8), mats.walnut);
  eastUpper.position.set(6.27, 2.24, 5.32);
  kitchen.add(eastUpper);
  const eastLed = makeMesh(new THREE.BoxGeometry(0.02, 0.012, 2.10), mats.emissiveWarmStrip, false);
  eastLed.position.set(6.16, 1.535, 5.32);
  kitchen.add(eastLed);

  // --- South Cooking Counter Run (X: +1.70..+5.78, Z: +5.78..+6.46) ---
  const southBase = makeMesh(createBeveledBox(4.08, 0.86, 0.68, 0.008, 2, 0.8), mats.walnut);
  southBase.position.set(3.74, 0.43, 6.12);
  kitchen.add(southBase);
  // Subtle drawer gap lines
  for (const dx of [2.4, 3.25, 4.25, 5.05]) {
    const seam = makeMesh(new THREE.BoxGeometry(0.008, 0.82, 0.012), mats.matteBlackMetal, false);
    seam.position.set(dx, 0.44, 5.775);
    kitchen.add(seam);
  }
  const southTop = makeMesh(createBeveledBox(4.10, 0.045, 0.72, 0.006, 2, 0.7), mats.stoneCounter);
  southTop.position.set(3.74, 0.882, 6.10);
  kitchen.add(southTop);
  const southSplash = makeMesh(new THREE.BoxGeometry(4.12, 0.66, 0.025), mats.stoneCounter, false, true);
  southSplash.position.set(3.74, 1.22, 6.45);
  kitchen.add(southSplash);
  // South Upper Cabinets (Y: 1.55..2.95) + Range Hood + Under-Cabinet LED Strip
  const southUpper = makeMesh(createBeveledBox(4.08, 1.38, 0.42, 0.008, 2, 0.8), mats.walnut);
  southUpper.position.set(3.74, 2.25, 6.26);
  kitchen.add(southUpper);
  const hoodSlot = makeMesh(new THREE.BoxGeometry(0.92, 0.03, 0.34), mats.brushedSteel, false);
  hoodSlot.position.set(3.65, 1.555, 6.20);
  kitchen.add(hoodSlot);
  const southLed = makeMesh(new THREE.BoxGeometry(3.85, 0.012, 0.022), mats.emissiveWarmStrip, false);
  southLed.position.set(3.74, 1.552, 6.14);
  kitchen.add(southLed);

  // Recessed Black Glass Induction Cooktop (灶具)
  const cooktop = makeMesh(createBeveledBox(0.86, 0.014, 0.52, 0.003), mats.tvScreen, false, true);
  cooktop.position.set(3.65, 0.908, 6.08);
  kitchen.add(cooktop);
  const burnerRingMat = new THREE.MeshBasicMaterial({ color: 0x62666e });
  for (const [bx, bz, br] of [
    [3.42, 5.98, 0.085],
    [3.42, 6.19, 0.072],
    [3.86, 5.99, 0.105],
    [3.88, 6.19, 0.068]
  ]) {
    const ring = new THREE.Mesh(new THREE.RingGeometry(br - 0.005, br, 28), burnerRingMat);
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(bx, 0.917, bz);
    kitchen.add(ring);
  }
  // Brushed stainless stockpot on rear-right burner & matte black kettle on left
  const pot = makeMesh(new THREE.CylinderGeometry(0.105, 0.10, 0.12, 24), mats.brushedSteel);
  pot.position.set(3.86, 0.975, 5.99);
  kitchen.add(pot);
  const potLid = makeMesh(new THREE.CylinderGeometry(0.108, 0.108, 0.012, 24), mats.chrome);
  potLid.position.set(3.86, 1.04, 5.99);
  kitchen.add(potLid);
  const potKnob = makeMesh(new THREE.CylinderGeometry(0.018, 0.014, 0.024, 14), mats.brushedBrass);
  potKnob.position.set(3.86, 1.058, 5.99);
  kitchen.add(potKnob);

  const kettle = makeMesh(new THREE.CylinderGeometry(0.065, 0.082, 0.15, 20), mats.matteBlackMetal);
  kettle.position.set(3.42, 0.99, 6.19);
  kitchen.add(kettle);
  const kettleLid = makeMesh(new THREE.CylinderGeometry(0.055, 0.062, 0.015, 16), mats.walnut);
  kettleLid.position.set(3.42, 1.072, 6.19);
  kitchen.add(kettleLid);

  // Spice jars & olive oil bottle along South counter
  const oilMat = new THREE.MeshStandardMaterial({ color: 0x6f7b2c, roughness: 0.16, transparent: true, opacity: 0.85 });
  const oilBottle = makeMesh(new THREE.CylinderGeometry(0.028, 0.032, 0.22, 12), oilMat, false);
  oilBottle.position.set(4.32, 1.015, 6.26);
  kitchen.add(oilBottle);
  const crock = makeMesh(new THREE.CylinderGeometry(0.055, 0.052, 0.15, 14), mats.stoneCounter, false);
  crock.position.set(4.52, 0.98, 6.24);
  kitchen.add(crock);

  // Colliders for East & South kitchen counters
  addCol(5.74, 6.50, 2.42, 6.50);
  addCol(1.68, 6.50, 5.74, 6.50);

  // --- Kitchen Island (X: +1.85..+4.45, Z: +3.25..+4.30, Y = 0.90m) ---
  addShadow(2.9, 1.35, 3.15, 3.78, 0.38);
  // Split walnut island cabinetry cleanly around the recessed undermount sink cavity (X: 2.08..2.72, Z: 3.50..4.02)!
  const islandBaseE = makeMesh(createBeveledBox(1.68, 0.84, 0.96, 0.012, 2, 0.8), mats.walnut);
  islandBaseE.position.set(3.56, 0.44, 3.78);
  kitchen.add(islandBaseE);
  const islandBaseW = makeMesh(createBeveledBox(0.18, 0.84, 0.96, 0.010, 2, 0.8), mats.walnut);
  islandBaseW.position.set(1.98, 0.44, 3.78);
  kitchen.add(islandBaseW);
  const islandUnderSink = makeMesh(createBeveledBox(0.68, 0.65, 0.96, 0.010, 2, 0.8), mats.walnut);
  islandUnderSink.position.set(2.40, 0.345, 3.78);
  kitchen.add(islandUnderSink);
  const islandApronN = makeMesh(createBeveledBox(0.68, 0.22, 0.20, 0.008, 2, 0.8), mats.walnut);
  islandApronN.position.set(2.40, 0.75, 3.40);
  kitchen.add(islandApronN);
  const islandApronS = makeMesh(createBeveledBox(0.68, 0.22, 0.24, 0.008, 2, 0.8), mats.walnut);
  islandApronS.position.set(2.40, 0.75, 4.14);
  kitchen.add(islandApronS);
  // Subtle dark recessed toe-kick
  const toeKick = makeMesh(new THREE.BoxGeometry(2.42, 0.08, 0.88), mats.darkBronzeFrame);
  toeKick.position.set(3.15, 0.04, 3.78);
  kitchen.add(toeKick);
  // Mitered thick stone countertop split around recessed undermount sink (sink at X: 2.08..2.72, Z: 3.50..4.02)
  const topH = 0.052;
  const topY = 0.885;
  // Right/Center clean prep & espresso surface (X: 2.72..4.48, Z: 3.22..4.34)
  const topRight = makeMesh(createBeveledBox(1.76, topH, 1.12, 0.007, 2, 0.7), mats.stoneCounter);
  topRight.position.set(3.60, topY, 3.78);
  kitchen.add(topRight);
  // Left rim of sink (X: 1.82..2.08)
  const topLeft = makeMesh(createBeveledBox(0.26, topH, 1.12, 0.007, 2, 0.7), mats.stoneCounter);
  topLeft.position.set(1.95, topY, 3.78);
  kitchen.add(topLeft);
  // North & South rims of sink (X: 2.08..2.72)
  const topN = makeMesh(createBeveledBox(0.66, topH, 0.28, 0.006, 2, 0.7), mats.stoneCounter);
  topN.position.set(2.40, topY, 3.36);
  kitchen.add(topN);
  const topS = makeMesh(createBeveledBox(0.66, topH, 0.32, 0.006, 2, 0.7), mats.stoneCounter);
  topS.position.set(2.40, topY, 4.18);
  kitchen.add(topS);

  // Undermount Sink Basin (X: 2.08..2.72, Z: 3.50..4.02, recessed Y: 0.68..0.88)
  const sinkFloor = makeMesh(new THREE.BoxGeometry(0.64, 0.02, 0.52), mats.brushedSteel, false, true);
  sinkFloor.position.set(2.40, 0.70, 3.76);
  kitchen.add(sinkFloor);
  for (const [sx, sz, sw, sd] of [
    [2.08, 3.76, 0.016, 0.52],
    [2.72, 3.76, 0.016, 0.52],
    [2.40, 3.50, 0.64, 0.016],
    [2.40, 4.02, 0.64, 0.016]
  ]) {
    const swall = makeMesh(new THREE.BoxGeometry(sw, 0.19, sd), mats.brushedSteel, false, true);
    swall.position.set(sx, 0.79, sz);
    kitchen.add(swall);
  }
  const drain = makeMesh(new THREE.CylinderGeometry(0.036, 0.036, 0.01, 18), mats.darkBronzeFrame, false);
  drain.position.set(2.40, 0.712, 3.76);
  kitchen.add(drain);

  // Sculpted Brushed-Brass High-Arc Kitchen Faucet (龙头)
  const faucetGroup = new THREE.Group();
  faucetGroup.position.set(2.40, 0.91, 3.42);
  kitchen.add(faucetGroup);
  const fBase = makeMesh(new THREE.CylinderGeometry(0.022, 0.026, 0.04, 16), mats.brushedBrass);
  fBase.position.y = 0.02;
  faucetGroup.add(fBase);
  const fCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0.02, 0),
    new THREE.Vector3(0, 0.28, 0),
    new THREE.Vector3(0, 0.37, 0.06),
    new THREE.Vector3(0, 0.36, 0.16),
    new THREE.Vector3(0, 0.27, 0.20)
  ]);
  const fTube = makeMesh(new THREE.TubeGeometry(fCurve, 20, 0.011, 12, false), mats.brushedBrass);
  faucetGroup.add(fTube);
  const fLever = makeMesh(new THREE.CylinderGeometry(0.005, 0.005, 0.09, 10), mats.brushedBrass);
  fLever.rotation.z = -Math.PI / 2.6;
  fLever.position.set(0.05, 0.08, 0);
  faucetGroup.add(fLever);

  // Clean open stone prep zone in middle (X: 2.82..3.42) — intentionally uncluttered!

  // Used Walnut Cutting Board (用过的砧板) + Chef's Knife + Halved Lemon (X: 3.58, Z: 3.56)
  const board = makeMesh(createBeveledBox(0.38, 0.026, 0.27, 0.006, 2, 2.2), mats.cuttingBoard);
  board.position.set(3.56, 0.924, 3.55);
  board.rotation.y = 0.08;
  kitchen.add(board);
  // Chef's knife resting naturally on board
  const blade = makeMesh(new THREE.BoxGeometry(0.18, 0.003, 0.036), mats.chrome);
  blade.position.set(3.62, 0.941, 3.50);
  blade.rotation.y = -0.35;
  kitchen.add(blade);
  const kHandle = makeMesh(createBeveledBox(0.11, 0.016, 0.022, 0.005), mats.walnut);
  kHandle.position.set(3.49, 0.945, 3.55);
  kHandle.rotation.y = -0.35;
  kitchen.add(kHandle);
  // Fresh lemon halves
  const lemonMat = new THREE.MeshStandardMaterial({ color: 0xe8c43a, roughness: 0.55 });
  const lemon = makeMesh(new THREE.SphereGeometry(0.026, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.55), lemonMat);
  lemon.position.set(3.52, 0.938, 3.62);
  kitchen.add(lemon);

  // Italian Espresso Coffee Machine (咖啡机) + 2 Ceramic Coffee Cups (X: 4.10, Z: 3.92)
  const esp = new THREE.Group();
  esp.position.set(4.12, 0.91, 3.92);
  esp.rotation.y = -Math.PI * 0.65;
  kitchen.add(esp);
  const espBody = makeMesh(createBeveledBox(0.30, 0.35, 0.28, 0.012), mats.brushedSteel);
  espBody.position.set(0, 0.185, -0.02);
  esp.add(espBody);
  const espHead = makeMesh(createBeveledBox(0.28, 0.11, 0.12, 0.008), mats.chrome);
  espHead.position.set(0, 0.28, 0.14);
  esp.add(espHead);
  const espDrip = makeMesh(createBeveledBox(0.30, 0.035, 0.16, 0.005), mats.matteBlackMetal);
  espDrip.position.set(0, 0.02, 0.13);
  esp.add(espDrip);
  const espPorta = makeMesh(new THREE.CylinderGeometry(0.032, 0.028, 0.035, 16), mats.chrome);
  espPorta.position.set(0, 0.20, 0.15);
  esp.add(espPorta);
  const espHandle = makeMesh(new THREE.CylinderGeometry(0.011, 0.013, 0.14, 12), mats.walnut);
  espHandle.rotation.x = Math.PI / 2;
  espHandle.position.set(0, 0.20, 0.24);
  esp.add(espHandle);
  // Pressure gauge + warm power indicator
  const gauge = makeMesh(new THREE.CylinderGeometry(0.024, 0.024, 0.01, 18), mats.linenIvory);
  gauge.rotation.x = Math.PI / 2;
  gauge.position.set(0.07, 0.28, 0.201);
  esp.add(gauge);
  const espLed = new THREE.Mesh(new THREE.SphereGeometry(0.006, 8, 8), mats.emissiveWarmStrip);
  espLed.position.set(-0.08, 0.29, 0.202);
  esp.add(espLed);

  // Two ceramic espresso/latte cups & saucers nearby
  const cupMat = new THREE.MeshStandardMaterial({ color: 0xf4eee4, roughness: 0.18 });
  const coffeeMat = new THREE.MeshStandardMaterial({ color: 0x3b2314, roughness: 0.12 });
  for (const [cx, cz] of [[3.88, 3.60], [3.98, 3.48]]) {
    const saucer = makeMesh(new THREE.CylinderGeometry(0.056, 0.044, 0.008, 14), cupMat, false);
    saucer.position.set(cx, 0.915, cz);
    kitchen.add(saucer);
    const cup = makeMesh(new THREE.CylinderGeometry(0.038, 0.028, 0.062, 14), cupMat, false);
    cup.position.set(cx, 0.950, cz);
    kitchen.add(cup);
    const crema = new THREE.Mesh(new THREE.CircleGeometry(0.034, 12), coffeeMat);
    crema.rotation.x = -Math.PI / 2;
    crema.position.set(cx, 0.976, cz);
    kitchen.add(crema);
  }

  // Two sleek linear brass kitchen island pendants hanging from mezzanine soffit (Y = 2.95 -> 2.08)
  const islandBar = makeMesh(new THREE.CylinderGeometry(0.016, 0.016, 1.85, 12), mats.brushedBrass, false);
  islandBar.rotation.z = Math.PI / 2;
  islandBar.position.set(3.15, 2.08, 3.78);
  kitchen.add(islandBar);
  const islandGlow = makeMesh(new THREE.BoxGeometry(1.78, 0.012, 0.018), mats.emissiveWarmStrip, false);
  islandGlow.position.set(3.15, 2.065, 3.78);
  kitchen.add(islandGlow);
  for (const rx of [2.5, 3.8]) {
    const wire = makeMesh(new THREE.CylinderGeometry(0.003, 0.003, 0.87, 6), mats.darkBronzeFrame, false);
    wire.position.set(rx, 2.515, 3.78);
    kitchen.add(wire);
  }
  // Consolidated warm Kitchen + Foyer glow PointLight (2800K, covers island, backsplash & entry!)
  const islandLight = new THREE.PointLight(0xffcf94, 3.8, 9.5, 1.65);
  islandLight.position.set(3.85, 2.05, 4.35);
  registerLight(islandLight, 3.2, 1.8);

  // Two minimalist walnut & linen bar stools on north side of island (Z = 2.94)
  for (const sx of [2.55, 3.75]) {
    const stool = new THREE.Group();
    stool.position.set(sx, 0, 2.96);
    kitchen.add(stool);
    const seat = makeMesh(createSculptedCushion(0.39, 0.065, 0.37, { indentDepth: 0.008 }), mats.linenTaupe);
    seat.position.y = 0.65;
    stool.add(seat);
    for (const [lx, lz] of [[-0.15, -0.14], [0.15, -0.14], [-0.15, 0.14], [0.15, 0.14]]) {
      const leg = makeMesh(new THREE.CylinderGeometry(0.012, 0.010, 0.63, 10), mats.walnut);
      leg.position.set(lx, 0.315, lz);
      stool.add(leg);
    }
    const footrest = makeMesh(new THREE.BoxGeometry(0.31, 0.014, 0.014), mats.brushedBrass);
    footrest.position.set(0, 0.22, 0.14);
    stool.add(footrest);
    addShadow(0.46, 0.44, sx, 2.96, 0.25);
  }
  addCol(1.80, 4.50, 2.75, 4.35);

  // =========================================================================
  // 2. LUXURY HOTEL-SUITE GLASS BATHROOM (North-East: X: +1.2..+6.5, Z: -8.0..-2.5)
  // =========================================================================
  const bath = new THREE.Group();
  bath.name = 'GlassBathroom';
  root.add(bath);

  // Travertine stone cladding on bathroom interior solid walls
  const bathNorthWall = makeMesh(new THREE.BoxGeometry(5.30, 2.95, 0.04), mats.bathStoneTile, false, true);
  bathNorthWall.position.set(3.85, 1.475, -7.97);
  bath.add(bathNorthWall);
  const bathEastWall = makeMesh(new THREE.BoxGeometry(0.04, 2.95, 5.50), mats.bathStoneTile, false, true);
  bathEastWall.position.set(6.47, 1.475, -5.25);
  bath.add(bathEastWall);
  // West solid stone pier (X = +1.22, Z: -8.0..-5.35) hiding shower & housing backlit niche
  const bathWestPier = makeMesh(createBeveledBox(0.18, 2.95, 2.65, 0.008, 2, 0.65), mats.bathStoneTile);
  bathWestPier.position.set(1.24, 1.475, -6.675);
  bath.add(bathWestPier);
  addCol(1.14, 1.34, -8.0, -5.35);

  // East-side stone doorway jamb (X: +6.05..+6.50, Z = -2.50) leaving clean 1.30m entrance (X: +4.75..+6.05)
  const bathDoorJamb = makeMesh(createBeveledBox(0.46, 2.95, 0.14, 0.008, 2, 0.65), mats.bathStoneTile);
  bathDoorJamb.position.set(6.27, 1.475, -2.50);
  bath.add(bathDoorJamb);
  addCol(6.04, 6.50, -2.58, -2.42);

  // --- CRYSTAL-CLEAR FLOOR-TO-CEILING BATHROOM GLASS WALLS ---
  // Slim floor & ceiling dark-bronze tracks
  const southGlassTrackB = makeMesh(new THREE.BoxGeometry(3.55, 0.028, 0.032), mats.darkBronzeFrame);
  southGlassTrackB.position.set(2.975, 0.014, -2.50);
  bath.add(southGlassTrackB);
  const southGlassTrackT = makeMesh(new THREE.BoxGeometry(3.55, 0.032, 0.032), mats.darkBronzeFrame);
  southGlassTrackT.position.set(2.975, 2.934, -2.50);
  bath.add(southGlassTrackT);
  const westGlassTrackB = makeMesh(new THREE.BoxGeometry(0.032, 0.028, 2.86), mats.darkBronzeFrame);
  westGlassTrackB.position.set(1.20, 0.014, -3.93);
  bath.add(westGlassTrackB);
  const westGlassTrackT = makeMesh(new THREE.BoxGeometry(0.032, 0.032, 2.86), mats.darkBronzeFrame);
  westGlassTrackT.position.set(1.20, 2.934, -3.93);
  bath.add(westGlassTrackT);

  // Main South Glass Panel (X: +1.20..+4.75, Z = -2.50, facing foyer — full clear view of tub!)
  const southGlass = makeMesh(new THREE.BoxGeometry(3.54, 2.90, 0.016), mats.bathGlass, false, false);
  southGlass.position.set(2.97, 1.47, -2.50);
  southGlass.renderOrder = 4;
  bath.add(southGlass);
  // Distinct polished beveled green-tinted GLASS EDGE at the independent doorway opening (X = +4.75)
  const glassEdgeStrip = makeMesh(new THREE.BoxGeometry(0.016, 2.90, 0.020), mats.glassEdge, false, false);
  glassEdgeStrip.position.set(4.745, 1.47, -2.50);
  glassEdgeStrip.renderOrder = 5;
  bath.add(glassEdgeStrip);
  // Corner miter edge highlight at (X = +1.20, Z = -2.50)
  const cornerEdgeStrip = makeMesh(new THREE.BoxGeometry(0.020, 2.90, 0.020), mats.glassEdge, false, false);
  cornerEdgeStrip.position.set(1.20, 1.47, -2.50);
  cornerEdgeStrip.renderOrder = 5;
  bath.add(cornerEdgeStrip);

  // West Corner Clear Glass Panel (X = +1.20, Z: -5.35..-2.50)
  const westGlass = makeMesh(new THREE.BoxGeometry(0.016, 2.90, 2.84), mats.bathGlass, false, false);
  westGlass.position.set(1.20, 1.47, -3.93);
  westGlass.renderOrder = 4;
  bath.add(westGlass);

  // Bathroom glass wall colliders (independent open doorway at X: 4.75..6.05 is completely passable!)
  addCol(1.18, 4.76, -2.55, -2.45);
  addCol(1.16, 1.24, -5.35, -2.45);

  // --- OVERSIZED FREESTANDING SOAKING TUB (long edge flush against South glass!) ---
  // X: +1.80..+3.95 (2.15m long), Z: -3.72..-2.62 (1.10m wide)
  const tubGroup = new THREE.Group();
  tubGroup.position.set(2.88, 0, -3.18);
  bath.add(tubGroup);
  addShadow(2.28, 1.24, 2.88, -3.18, 0.42);

  // Create genuine sculptural stadium-oval bathtub shell via ExtrudeGeometry with inner hollow!
  const makeStadiumPath = (len, wid) => {
    const r = wid * 0.5;
    const straight = Math.max(0.01, len - wid) * 0.5;
    const shape = new THREE.Shape();
    shape.absarc(-straight, 0, r, Math.PI * 0.5, Math.PI * 1.5, false);
    shape.lineTo(straight, -r);
    shape.absarc(straight, 0, r, -Math.PI * 0.5, Math.PI * 0.5, false);
    shape.lineTo(-straight, r);
    return shape;
  };

  // Tub base solid floor
  const tubBaseShape = makeStadiumPath(2.04, 0.98);
  const tubBaseGeo = new THREE.ExtrudeGeometry(tubBaseShape, {
    depth: 0.14,
    bevelEnabled: true,
    bevelThickness: 0.03,
    bevelSize: 0.03,
    bevelSegments: 2,
    curveSegments: 18
  });
  tubBaseGeo.rotateX(-Math.PI / 2);
  const tubBaseMesh = makeMesh(tubBaseGeo, mats.tubCeramic, true, true);
  tubBaseMesh.position.y = 0.03;
  tubGroup.add(tubBaseMesh);

  // Hollow sculptural tub walls (outer stadium minus inner cavity!)
  const outerTubShape = makeStadiumPath(2.14, 1.08);
  const innerTubHole = makeStadiumPath(1.92, 0.86);
  outerTubShape.holes.push(innerTubHole);
  const tubWallGeo = new THREE.ExtrudeGeometry(outerTubShape, {
    depth: 0.46,
    bevelEnabled: true,
    bevelThickness: 0.038,
    bevelSize: 0.032,
    bevelSegments: 2,
    curveSegments: 20
  });
  tubWallGeo.rotateX(-Math.PI / 2);
  const tubWallMesh = makeMesh(tubWallGeo, mats.tubCeramic, true, true);
  tubWallMesh.position.y = 0.13;
  tubGroup.add(tubWallMesh);

  // Subtle brass overflow plate inside tub wall
  const overflow = makeMesh(new THREE.BoxGeometry(0.01, 0.018, 0.07), mats.brushedBrass, false);
  overflow.position.set(0.955, 0.51, 0);
  tubGroup.add(overflow);

  // Calm Reflective Spa Water Surface inside the tub (Y = 0.51m)
  const waterShape = makeStadiumPath(1.93, 0.87);
  const waterGeo = new THREE.ShapeGeometry(waterShape, 32);
  waterGeo.rotateX(-Math.PI / 2);
  const bathWaterMesh = new THREE.Mesh(waterGeo, mats.bathWater);
  bathWaterMesh.position.y = 0.515;
  bathWaterMesh.renderOrder = 2;
  tubGroup.add(bathWaterMesh);

  addCol(1.75, 4.02, -3.76, -2.58);

  // Floor-Mounted Brushed-Brass Tub Filler (落地龙头) beside East end of tub
  const filler = new THREE.Group();
  filler.position.set(4.18, 0, -3.18);
  bath.add(filler);
  const fPlate = makeMesh(new THREE.CylinderGeometry(0.07, 0.075, 0.018, 20), mats.brushedBrass);
  fPlate.position.y = 0.009;
  filler.add(fPlate);
  const fPost = makeMesh(new THREE.CylinderGeometry(0.022, 0.024, 0.86, 18), mats.brushedBrass);
  fPost.position.y = 0.44;
  filler.add(fPost);
  const fSpoutCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0.84, 0),
    new THREE.Vector3(-0.08, 0.94, 0),
    new THREE.Vector3(-0.24, 0.92, 0),
    new THREE.Vector3(-0.32, 0.80, 0)
  ]);
  const fSpout = makeMesh(new THREE.TubeGeometry(fSpoutCurve, 18, 0.014, 12, false), mats.brushedBrass);
  filler.add(fSpout);
  // Handheld wand on side bracket
  const wand = makeMesh(new THREE.CylinderGeometry(0.013, 0.011, 0.20, 12), mats.brushedBrass);
  wand.position.set(0.055, 0.72, 0.05);
  filler.add(wand);

  // Travertine Spa Stool & Folded Plush Linen Bath Towels (浴巾)
  const stoolTop = makeMesh(new THREE.CylinderGeometry(0.20, 0.19, 0.44, 24), mats.stoneCounter);
  stoolTop.position.set(4.18, 0.22, -3.76);
  bath.add(stoolTop);
  for (let t = 0; t < 2; t++) {
    const towel = makeMesh(createSculptedCushion(0.32, 0.058, 0.24, { crown: 0.012, indentDepth: 0 }), mats.linenIvory);
    towel.position.set(4.18, 0.468 + t * 0.054, -3.76);
    towel.rotation.y = t * 0.16;
    bath.add(towel);
  }
  // Draped towel over the West end of the tub rim
  const drapedTowel = makeMesh(createSculptedCushion(0.30, 0.035, 0.42, { crown: 0.01, indentDepth: 0 }), mats.linenTaupe);
  drapedTowel.position.set(1.85, 0.625, -3.18);
  drapedTowel.rotation.z = 0.08;
  bath.add(drapedTowel);

  // --- DOUBLE-BASIN VANITY & BACKLIT MIRROR CABINET (North Wall: X: +2.35..+5.55, Z: -7.95..-7.28) ---
  const vanBase = makeMesh(createBeveledBox(3.15, 0.48, 0.58, 0.01, 2, 0.8), mats.walnut);
  vanBase.position.set(3.95, 0.58, -7.64);
  bath.add(vanBase);
  const vanTop = makeMesh(createBeveledBox(3.20, 0.055, 0.62, 0.008, 2, 0.7), mats.stoneCounter);
  vanTop.position.set(3.95, 0.85, -7.62);
  bath.add(vanTop);
  // Subtle under-vanity warm toe light strip
  const vanUnderLed = makeMesh(new THREE.BoxGeometry(2.90, 0.014, 0.02), mats.emissiveWarmStrip, false);
  vanUnderLed.position.set(3.95, 0.335, -7.45);
  bath.add(vanUnderLed);

  // Two sculptural oval ceramic vessel basins + wall-mounted brushed brass faucets
  for (const bx of [3.15, 4.75]) {
    const basinOuter = makeMesh(new THREE.CylinderGeometry(0.24, 0.19, 0.13, 24), mats.tubCeramic);
    basinOuter.scale.set(1.22, 1, 0.85);
    basinOuter.position.set(bx, 0.94, -7.58);
    bath.add(basinOuter);
    const basinInner = makeMesh(new THREE.CylinderGeometry(0.21, 0.16, 0.09, 20), mats.stoneCounter, false);
    basinInner.scale.set(1.22, 1, 0.85);
    basinInner.position.set(bx, 0.965, -7.58);
    bath.add(basinInner);
    // Wall-mounted brushed-brass spout
    const spout = makeMesh(new THREE.CylinderGeometry(0.011, 0.011, 0.22, 12), mats.brushedBrass);
    spout.rotation.x = Math.PI / 2;
    spout.position.set(bx, 1.12, -7.84);
    bath.add(spout);
    const mixer = makeMesh(new THREE.CylinderGeometry(0.022, 0.022, 0.04, 14), mats.brushedBrass);
    mixer.rotation.x = Math.PI / 2;
    mixer.position.set(bx + 0.14, 1.12, -7.93);
    bath.add(mixer);
  }

  // Double Backlit Mirror Cabinet (双台盆镜柜: X: +2.40..+5.50, Y: 1.24..2.32)
  const mirBackglow = makeMesh(new THREE.BoxGeometry(3.16, 1.14, 0.02), mats.emissiveWarmStrip, false);
  mirBackglow.position.set(3.95, 1.78, -7.935);
  bath.add(mirBackglow);
  const mirCab = makeMesh(createBeveledBox(3.08, 1.06, 0.14, 0.008), mats.walnut);
  mirCab.position.set(3.95, 1.78, -7.86);
  bath.add(mirCab);
  for (const mx of [3.18, 4.72]) {
    const pane = makeMesh(new THREE.BoxGeometry(1.46, 1.00, 0.015), mats.mirror, false, false);
    pane.position.set(mx, 1.78, -7.785);
    bath.add(pane);
    const brassFrame = makeMesh(new THREE.BoxGeometry(1.49, 1.03, 0.012), mats.brushedBrass, false);
    brassFrame.position.set(mx, 1.78, -7.795);
    bath.add(brassFrame);
  }
  addCol(2.30, 5.60, -8.0, -7.25);

  // --- BACKLIT RECESSED WALL NICHES (壁龛灯) on East Bathroom Wall ---
  const nicheFrame = makeMesh(createBeveledBox(0.16, 0.56, 2.10, 0.008), mats.bathStoneTile);
  nicheFrame.position.set(6.40, 1.48, -5.25);
  bath.add(nicheFrame);
  const nicheInner = makeMesh(new THREE.BoxGeometry(0.08, 0.44, 1.94), mats.walnutMatte, false, true);
  nicheInner.position.set(6.35, 1.48, -5.25);
  bath.add(nicheInner);
  const nicheLed = makeMesh(new THREE.BoxGeometry(0.025, 0.015, 1.90), mats.emissiveWarmStrip, false);
  nicheLed.position.set(6.34, 1.69, -5.25);
  bath.add(nicheLed);
  // Spa amber bottles & rolled towels inside niche
  const amberGlass = new THREE.MeshStandardMaterial({ color: 0x7c3e12, roughness: 0.16, transparent: true, opacity: 0.85 });
  for (const [nz, nh] of [[-5.85, 0.19], [-5.73, 0.15], [-5.62, 0.17]]) {
    const btl = makeMesh(new THREE.CylinderGeometry(0.026, 0.028, nh, 10), amberGlass, false);
    btl.position.set(6.32, 1.27 + nh * 0.5, nz);
    bath.add(btl);
  }
  for (let r = 0; r < 3; r++) {
    const roll = makeMesh(new THREE.CylinderGeometry(0.055, 0.055, 0.24, 12), mats.linenIvory, false);
    roll.rotation.z = Math.PI / 2;
    roll.position.set(6.32, 1.32 + (r === 2 ? 0.095 : 0), -4.75 + (r === 2 ? 0.06 : r * 0.12));
    bath.add(roll);
  }
  // Brushed brass heated towel rail below niche
  for (const ty of [0.85, 1.05]) {
    const rail = makeMesh(new THREE.CylinderGeometry(0.01, 0.01, 0.72, 10), mats.brushedBrass, false);
    rail.rotation.x = Math.PI / 2;
    rail.position.set(6.36, ty, -3.75);
    bath.add(rail);
  }
  const hungTowel = makeMesh(createBeveledBox(0.045, 0.56, 0.44, 0.015), mats.linenIvory, false);
  hungTowel.position.set(6.35, 0.78, -3.75);
  bath.add(hungTowel);

  // Walk-in Rain Shower in NW corner of bathroom (X: +1.35..+2.10, Z: -7.9..-6.2)
  const showerHead = makeMesh(new THREE.CylinderGeometry(0.16, 0.16, 0.016, 18), mats.brushedBrass, false);
  showerHead.position.set(1.68, 2.55, -7.25);
  bath.add(showerHead);
  const showerStem = makeMesh(new THREE.CylinderGeometry(0.012, 0.012, 0.40, 10), mats.brushedBrass, false);
  showerStem.position.set(1.68, 2.75, -7.25);
  bath.add(showerStem);
  const showerGlass = makeMesh(new THREE.BoxGeometry(0.014, 2.40, 1.45), mats.bathGlass, false, false);
  showerGlass.position.set(2.14, 1.20, -7.22);
  showerGlass.renderOrder = 4;
  bath.add(showerGlass);

  // Consolidated Warm Luxury Spa PointLight illuminating tub, double vanity, travertine & niches (2900K)
  const bathSpaLight = new THREE.PointLight(0xffd29c, 4.2, 8.8, 1.6);
  bathSpaLight.position.set(3.95, 2.35, -5.05);
  registerLight(bathSpaLight, 3.2, 1.8);

  // =========================================================================
  // 3. LIVING ROOM (Center-South Double-Height Hall: X: -5.4..-0.7, Z: +1.6..+7.9)
  // =========================================================================
  const living = new THREE.Group();
  living.name = 'LivingRoom';
  root.add(living);

  // Large Woven Linen Area Rug (X: -4.9..-0.8, Z: +1.8..+6.1)
  const livingRug = makeMesh(createBeveledBox(4.10, 0.016, 4.30, 0.006), mats.rugLiving, false, true);
  livingRug.position.set(-2.85, 0.008, 3.95);
  living.add(livingRug);

  // Deep Modular Linen L-Sofa (facing WEST toward ocean + SOUTH wing toward TV!)
  const sofa = new THREE.Group();
  living.add(sofa);
  addShadow(1.35, 3.65, -1.25, 3.65, 0.38, 0.018);
  addShadow(2.45, 1.30, -2.75, 2.48, 0.36, 0.018);

  // Main West-facing sofa plinth (X: -1.78..-0.74, Z: +1.96..+5.36, 3.40m long!)
  const sofaPlinth1 = makeMesh(createBeveledBox(1.04, 0.16, 3.40, 0.014, 2, 0.9), mats.walnut);
  sofaPlinth1.position.set(-1.26, 0.14, 3.66);
  sofa.add(sofaPlinth1);
  // Chaise / North wing plinth (X: -3.76..-1.78, Z: +1.96..+3.00)
  const sofaPlinth2 = makeMesh(createBeveledBox(2.00, 0.16, 1.04, 0.014, 2, 0.9), mats.walnut);
  sofaPlinth2.position.set(-2.78, 0.14, 2.48);
  sofa.add(sofaPlinth2);
  // Slender brushed-brass legs
  for (const [lx, lz] of [
    [-0.82, 2.04], [-0.82, 3.66], [-0.82, 5.28],
    [-1.70, 5.28], [-3.68, 2.04], [-3.68, 2.92]
  ]) {
    const sleg = makeMesh(new THREE.CylinderGeometry(0.016, 0.012, 0.08, 10), mats.brushedBrass);
    sleg.position.set(lx, 0.04, lz);
    sofa.add(sleg);
  }

  // Deep sculpted seat cushions WITH realistic sitting depressions (沙发坐垫有压痕)!
  for (let i = 0; i < 3; i++) {
    const cz = 2.52 + i * 1.12;
    const seatCush = makeMesh(
      createSculptedCushion(0.96, 0.22, 1.08, { indentDepth: 0.028, crown: 0.022, foldAmp: 0.008, seed: i + 3 }),
      mats.linenSofa
    );
    seatCush.position.set(-1.31, 0.33, cz);
    sofa.add(seatCush);
  }
  for (let i = 0; i < 2; i++) {
    const cx = -2.28 - i * 0.98;
    const seatCush = makeMesh(
      createSculptedCushion(0.95, 0.22, 0.96, { indentDepth: 0.026, crown: 0.022, foldAmp: 0.008, seed: i + 11 }),
      mats.linenSofa
    );
    seatCush.position.set(cx, 0.33, 2.53);
    sofa.add(seatCush);
  }

  // Upholstered backrest frames & sculpted back cushions
  const backEast = makeMesh(createBeveledBox(0.22, 0.56, 3.40, 0.03), mats.linenSofa);
  backEast.position.set(-0.85, 0.50, 3.66);
  sofa.add(backEast);
  const backNorth = makeMesh(createBeveledBox(2.04, 0.56, 0.22, 0.03), mats.linenSofa);
  backNorth.position.set(-2.76, 0.50, 2.07);
  sofa.add(backNorth);
  // Armrests at ends
  const armSouth = makeMesh(createBeveledBox(1.04, 0.38, 0.18, 0.03), mats.linenSofa);
  armSouth.position.set(-1.26, 0.42, 5.27);
  sofa.add(armSouth);
  const armWest = makeMesh(createBeveledBox(0.18, 0.38, 1.04, 0.03), mats.linenSofa);
  armWest.position.set(-3.69, 0.42, 2.48);
  sofa.add(armWest);

  // Plump backrest cushions
  for (let i = 0; i < 3; i++) {
    const bc = makeMesh(
      createSculptedCushion(0.22, 0.42, 1.02, { indentDepth: 0.015, crown: 0.02, foldAmp: 0.01, seed: i + 21 }),
      mats.linenSofa
    );
    bc.position.set(-1.04, 0.62, 2.55 + i * 1.08);
    bc.rotation.z = 0.14;
    sofa.add(bc);
  }
  for (let i = 0; i < 2; i++) {
    const bc = makeMesh(
      createSculptedCushion(0.92, 0.42, 0.22, { indentDepth: 0.015, crown: 0.02, foldAmp: 0.01, seed: i + 31 }),
      mats.linenSofa
    );
    bc.position.set(-2.28 - i * 0.96, 0.62, 2.26);
    bc.rotation.x = 0.14;
    sofa.add(bc);
  }

  // Accent Throw Pillows (抱枕) — warm rust, ivory, taupe
  const pillowSpecs = [
    [-1.18, 0.58, 2.38, 0.2, 0.45, 0.15, mats.linenAccentRust],
    [-1.16, 0.57, 3.45, 0.12, 0.18, 0.22, mats.linenIvory],
    [-1.18, 0.58, 4.92, -0.15, -0.35, 0.18, mats.linenTaupe],
    [-2.42, 0.57, 2.40, 0.22, -0.25, -0.1, mats.linenAccentRust],
    [-3.40, 0.58, 2.44, 0.18, 0.35, -0.14, mats.linenIvory]
  ];
  for (const [px, py, pz, rx, ry, rz, mat] of pillowSpecs) {
    const pil = makeMesh(
      createSculptedCushion(0.42, 0.38, 0.13, { crown: 0.045, indentDepth: 0.008, foldAmp: 0.009 }),
      mat
    );
    pil.position.set(px, py, pz);
    pil.rotation.set(rx, ry, rz);
    sofa.add(pil);
  }
  addCol(-1.82, -0.70, 1.92, 5.40);
  addCol(-3.82, -1.75, 1.92, 3.06);

  // Low Oak & Travertine Coffee Table (茶几: X: -4.05..-2.65, Z: +3.95..+5.05)
  addShadow(1.55, 1.25, -3.35, 4.50, 0.34, 0.019);
  const ctTop = makeMesh(createBeveledBox(1.38, 0.048, 1.04, 0.018, 3, 0.8), mats.stoneCounter);
  ctTop.position.set(-3.35, 0.35, 4.50);
  living.add(ctTop);
  for (const cx of [-3.72, -2.98]) {
    const ped = makeMesh(new THREE.CylinderGeometry(0.15, 0.16, 0.32, 24), mats.walnut);
    ped.position.set(cx, 0.17, 4.50);
    living.add(ped);
  }
  // Art books & ceramic tray on coffee table
  const book1 = makeMesh(createBeveledBox(0.32, 0.028, 0.24, 0.003), mats.linenCharcoal);
  book1.position.set(-3.58, 0.388, 4.38);
  book1.rotation.y = 0.12;
  living.add(book1);
  const book2 = makeMesh(createBeveledBox(0.28, 0.022, 0.21, 0.003), mats.linenIvory);
  book2.position.set(-3.56, 0.413, 4.39);
  book2.rotation.y = 0.28;
  living.add(book2);
  const tray = makeMesh(new THREE.CylinderGeometry(0.17, 0.16, 0.018, 28), mats.walnut);
  tray.position.set(-3.04, 0.383, 4.62);
  living.add(tray);
  const vase = makeMesh(new THREE.CylinderGeometry(0.032, 0.058, 0.16, 18), mats.tubCeramic);
  vase.position.set(-3.08, 0.47, 4.60);
  living.add(vase);
  const candle = makeMesh(new THREE.CylinderGeometry(0.036, 0.036, 0.075, 16), mats.brushedBrass);
  candle.position.set(-2.96, 0.428, 4.68);
  living.add(candle);
  addCol(-4.08, -2.62, 3.94, 5.06);

  // Architectural Linen Floor Lamp (落地灯: X: -1.02, Z: +5.72)
  const flGroup = new THREE.Group();
  flGroup.position.set(-1.02, 0, 5.72);
  living.add(flGroup);
  addShadow(0.55, 0.55, -1.02, 5.72, 0.28, 0.018);
  const flBase = makeMesh(new THREE.CylinderGeometry(0.19, 0.21, 0.032, 24), mats.stoneCounter);
  flBase.position.y = 0.016;
  flGroup.add(flBase);
  const flStem = makeMesh(new THREE.CylinderGeometry(0.012, 0.015, 1.56, 14), mats.brushedBrass);
  flStem.position.y = 0.80;
  flGroup.add(flStem);
  const flShade = makeMesh(new THREE.CylinderGeometry(0.20, 0.26, 0.34, 28, 1, true), mats.emissiveWarmShade, false);
  flShade.position.y = 1.62;
  flGroup.add(flShade);
  const flCap = new THREE.Mesh(new THREE.CircleGeometry(0.195, 24), mats.emissiveWarmShade);
  flCap.rotation.x = Math.PI / 2;
  flCap.position.y = 1.72;
  flGroup.add(flCap);
  const floorLampLight = new THREE.PointLight(0xffc682, 3.6, 8.5, 1.7);
  floorLampLight.position.set(-1.02, 1.64, 5.72);
  registerLight(floorLampLight, 2.5, 1.9);

  // --- 77" TV & LOW WALNUT MEDIA CONSOLE against South Side Wall (Z = +7.38..+7.95, X: -5.3..-2.5) ---
  addShadow(2.95, 0.65, -3.90, 7.66, 0.34);
  const tvConsole = makeMesh(createBeveledBox(2.84, 0.40, 0.48, 0.012, 2, 0.8), mats.walnut);
  tvConsole.position.set(-3.90, 0.30, 7.68);
  living.add(tvConsole);
  const tvTopStone = makeMesh(createBeveledBox(2.86, 0.026, 0.50, 0.006, 2, 0.7), mats.stoneCounter);
  tvTopStone.position.set(-3.90, 0.512, 7.68);
  living.add(tvTopStone);
  for (const lx of [-5.15, -3.90, -2.65]) {
    for (const lz of [7.50, 7.86]) {
      const leg = makeMesh(new THREE.CylinderGeometry(0.012, 0.010, 0.10, 10), mats.brushedBrass);
      leg.position.set(lx, 0.05, lz);
      living.add(leg);
    }
  }
  // Wall-mounted 77" OLED TV (facing North -Z, preserving 100% West ocean view!)
  const tvBezel = makeMesh(createBeveledBox(1.74, 1.00, 0.032, 0.005), mats.matteBlackMetal);
  tvBezel.position.set(-3.90, 1.38, 7.91);
  living.add(tvBezel);
  const tvPanel = makeMesh(new THREE.PlaneGeometry(1.70, 0.96), mats.tvScreen, false, false);
  tvPanel.rotation.y = Math.PI;
  tvPanel.position.set(-3.90, 1.38, 7.892);
  living.add(tvPanel);
  // Subtle soundbar on media console
  const soundbar = makeMesh(createBeveledBox(1.12, 0.068, 0.095, 0.012), mats.linenCharcoal);
  soundbar.position.set(-3.90, 0.56, 7.66);
  living.add(soundbar);
  addCol(-5.36, -2.44, 7.38, 8.0);

  // Indoor sculptural olive tree in sunny South-West corner (X: -5.85, Z: +7.25)
  const planter = makeMesh(new THREE.CylinderGeometry(0.24, 0.19, 0.44, 22), mats.stoneCounter);
  planter.position.set(-5.86, 0.22, 7.25);
  living.add(planter);
  const soil = makeMesh(new THREE.CylinderGeometry(0.21, 0.21, 0.04, 16), mats.walnutMatte, false);
  soil.position.set(-5.86, 0.42, 7.25);
  living.add(soil);
  const trunkCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-5.86, 0.42, 7.25),
    new THREE.Vector3(-5.82, 1.05, 7.20),
    new THREE.Vector3(-5.88, 1.65, 7.24)
  ]);
  const trunk = makeMesh(new THREE.TubeGeometry(trunkCurve, 12, 0.028, 8, false), mats.walnutMatte);
  living.add(trunk);
  for (const [ox, oy, oz, r] of [
    [-5.88, 1.78, 7.22, 0.30],
    [-5.64, 1.56, 7.10, 0.24],
    [-6.05, 1.54, 7.36, 0.23],
    [-5.76, 1.92, 7.35, 0.22],
    [-5.96, 1.44, 7.05, 0.20]
  ]) {
    const canopy = makeMesh(new THREE.DodecahedronGeometry(r, 1), mats.plantLeaf);
    canopy.position.set(ox, oy, oz);
    canopy.scale.set(1.1, 0.78, 1.0);
    living.add(canopy);
  }
  addCol(-6.15, -5.56, 6.95, 7.55);

  // =========================================================================
  // 4. MASTER WINDOW-SIDE BED (North-West Corner: X: -6.32..-4.28, Z: -7.85..-5.58)
  // One long edge (2.25m) flush right against the West window fixed glass!
  // =========================================================================
  const bed = new THREE.Group();
  bed.name = 'MasterBed';
  root.add(bed);

  // Soft wool bedroom area rug underneath
  const bedRug = makeMesh(createBeveledBox(3.15, 0.015, 3.10, 0.006), mats.rugBed, false, true);
  bedRug.position.set(-4.85, 0.008, -6.38);
  bed.add(bedRug);
  addShadow(2.22, 2.40, -5.30, -6.70, 0.38, 0.018);

  // Low walnut platform frame + padded architectural headboard against North wall
  const bedBase = makeMesh(createBeveledBox(2.08, 0.22, 2.28, 0.016, 2, 0.9), mats.walnut);
  bedBase.position.set(-5.30, 0.17, -6.70);
  bed.add(bedBase);
  const headboard = makeMesh(createBeveledBox(2.38, 1.08, 0.14, 0.03), mats.linenTaupe);
  headboard.position.set(-5.30, 0.64, -7.86);
  bed.add(headboard);
  const hbTrim = makeMesh(createBeveledBox(2.42, 1.12, 0.05, 0.012, 2, 0.8), mats.walnut);
  hbTrim.position.set(-5.30, 0.64, -7.93);
  bed.add(hbTrim);

  // Thick Plush Mattress (厚床垫: Y = 0.28..0.58)
  const mattress = makeMesh(createBeveledBox(1.98, 0.30, 2.16, 0.045, 3), mats.linenIvory);
  mattress.position.set(-5.30, 0.43, -6.68);
  bed.add(mattress);

  // Sculpted Linen Duvet with natural draped folds (床品有自然褶皱)!
  const duvet = makeMesh(
    createSculptedCushion(2.06, 0.16, 1.66, {
      segX: 24,
      segZ: 24,
      indentDepth: 0.012,
      indentCount: 2,
      crown: 0.04,
      foldAmp: 0.022,
      seed: 44
    }),
    mats.linenIvory
  );
  duvet.position.set(-5.30, 0.56, -6.38);
  bed.add(duvet);
  // Folded taupe linen throw runner across foot of bed (sits cleanly above duvet folds!)
  const runner = makeMesh(
    createSculptedCushion(2.10, 0.052, 0.54, {
      segX: 20,
      segZ: 10,
      indentDepth: 0,
      crown: 0.014,
      foldAmp: 0.008,
      seed: 55
    }),
    mats.linenTaupe
  );
  runner.position.set(-5.30, 0.672, -5.88);
  bed.add(runner);

  // 4 Layered Plump Sleeping & Euro Pillows
  for (const px of [-5.76, -4.84]) {
    const euroP = makeMesh(
      createSculptedCushion(0.76, 0.40, 0.18, { crown: 0.05, indentDepth: 0.008, foldAmp: 0.01 }),
      mats.linenTaupe
    );
    euroP.position.set(px, 0.74, -7.62);
    euroP.rotation.x = 0.22;
    bed.add(euroP);

    const sleepP = makeMesh(
      createSculptedCushion(0.74, 0.20, 0.44, { crown: 0.045, indentDepth: 0.014, foldAmp: 0.01 }),
      mats.linenIvory
    );
    sleepP.position.set(px, 0.67, -7.32);
    sleepP.rotation.x = 0.08;
    bed.add(sleepP);
  }

  // Nightstand & Brass Bedside Reading Lamp (阅读灯) on East side of Bed (X: -3.76, Z: -7.52)
  const ns = makeMesh(createBeveledBox(0.56, 0.46, 0.48, 0.012, 2, 0.8), mats.walnut);
  ns.position.set(-3.78, 0.28, -7.56);
  bed.add(ns);
  const nsTop = makeMesh(createBeveledBox(0.58, 0.024, 0.50, 0.006, 2, 0.7), mats.stoneCounter);
  nsTop.position.set(-3.78, 0.52, -7.56);
  bed.add(nsTop);
  // Warm reading lamp
  const rlBase = makeMesh(new THREE.CylinderGeometry(0.08, 0.095, 0.025, 18), mats.brushedBrass);
  rlBase.position.set(-3.78, 0.545, -7.60);
  bed.add(rlBase);
  const rlStem = makeMesh(new THREE.CylinderGeometry(0.01, 0.01, 0.36, 12), mats.brushedBrass);
  rlStem.position.set(-3.78, 0.72, -7.60);
  bed.add(rlStem);
  const rlShade = makeMesh(new THREE.CylinderGeometry(0.10, 0.145, 0.18, 22), mats.emissiveWarmShade, false);
  rlShade.position.set(-3.78, 0.90, -7.60);
  bed.add(rlShade);
  const bedLampLight = new THREE.PointLight(0xffc37c, 2.4, 5.2, 1.8);
  bedLampLight.position.set(-3.78, 0.92, -7.50);
  registerLight(bedLampLight, 1.7, 1.95);

  addCol(-6.45, -4.22, -8.0, -5.50);
  addCol(-4.10, -3.46, -7.85, -7.28);

  // =========================================================================
  // 5. COMPUTER DESK WORKSTATION (North Side Wall: X: -2.35..+0.25, Z: -7.90..-7.02)
  // =========================================================================
  const desk = new THREE.Group();
  desk.name = 'ComputerWorkstation';
  root.add(desk);

  addShadow(2.70, 1.00, -1.05, -7.45, 0.34);
  // Thick chamfered walnut tabletop (grain runs lengthwise along X!)
  const deskTop = makeMesh(createBeveledBox(2.58, 0.044, 0.86, 0.008, 2, 0.9), mats.walnut);
  deskTop.position.set(-1.05, 0.74, -7.46);
  desk.add(deskTop);
  // Matte-black architectural steel desk frames
  for (const dx of [-2.22, 0.12]) {
    for (const dz of [-7.80, -7.12]) {
      const leg = makeMesh(new THREE.BoxGeometry(0.045, 0.72, 0.045), mats.matteBlackMetal);
      leg.position.set(dx, 0.36, dz);
      desk.add(leg);
    }
    const crossbar = makeMesh(new THREE.BoxGeometry(0.045, 0.036, 0.72), mats.matteBlackMetal);
    crossbar.position.set(dx, 0.04, -7.46);
    desk.add(crossbar);
  }

  // Oversized Charcoal Felt Desk Mat (大桌垫)
  const deskMat = makeMesh(createBeveledBox(1.16, 0.006, 0.48, 0.003), mats.linenCharcoal, false, true);
  deskMat.position.set(-1.12, 0.765, -7.36);
  desk.add(deskMat);

  // Articulated Monitor Arm (支架) clamped to rear desk edge
  const clamp = makeMesh(createBeveledBox(0.09, 0.09, 0.09, 0.006), mats.matteBlackMetal);
  clamp.position.set(-1.12, 0.77, -7.85);
  desk.add(clamp);
  const armPost = makeMesh(new THREE.CylinderGeometry(0.022, 0.024, 0.36, 14), mats.matteBlackMetal);
  armPost.position.set(-1.12, 0.96, -7.84);
  desk.add(armPost);
  const armSeg = makeMesh(createBeveledBox(0.04, 0.045, 0.24, 0.008), mats.matteBlackMetal);
  armSeg.position.set(-1.12, 1.07, -7.73);
  armSeg.rotation.x = -0.18;
  desk.add(armSeg);

  // 49" Curved Super-Ultrawide Monitor (超宽显示器) mounted cleanly on the monitor arm at Z = -7.62!
  // Note: CylinderGeometry theta=PI places arc center at local -Z (-monRadius),
  // so positioning center at Z = -7.62 + monRadius places the curved screen RIGHT on the arm facing South (+Z)!
  const monRadius = 1.95;
  const monArc = 0.62; // ~1.21m wide curved screen
  const monH = 0.36;
  const screenGeo = new THREE.CylinderGeometry(
    monRadius, monRadius, monH, 32, 1, true, Math.PI - monArc * 0.5, monArc
  );
  // Flip screen UVs horizontally & render BackSide (concave inner face facing +Z toward the desk chair!)
  const suv = screenGeo.attributes.uv;
  for (let i = 0; i < suv.count; i++) {
    suv.setX(i, 1.0 - suv.getX(i));
  }
  suv.needsUpdate = true;
  mats.monitorScreen.side = THREE.BackSide;
  const screenMesh = new THREE.Mesh(screenGeo, mats.monitorScreen);
  screenMesh.position.set(-1.12, 1.09, -7.61 + monRadius);
  desk.add(screenMesh);

  // Monitor rear curved dark aluminum housing directly behind the screen
  const shellGeo = new THREE.CylinderGeometry(
    monRadius + 0.016, monRadius + 0.016, monH + 0.022, 32, 1, true,
    Math.PI - monArc * 0.5 - 0.008, monArc + 0.016
  );
  const shellMat = mats.matteBlackMetal.clone();
  shellMat.side = THREE.DoubleSide;
  const shellMesh = makeMesh(shellGeo, shellMat, true, true);
  shellMesh.position.set(-1.12, 1.09, -7.61 + monRadius);
  desk.add(shellMesh);

  // Cool-white/blue monitor glow casting faint night light onto keycaps & desk!
  const monitorLight = new THREE.PointLight(0xa8d4ff, 0.95, 2.8, 2.0);
  monitorLight.position.set(-1.12, 1.04, -7.32);
  registerLight(monitorLight, 0.45, 2.4, true);

  // Mechanical Keyboard (机械键盘) with sculpted keycap clusters & subtle deck glow
  const kbGroup = new THREE.Group();
  kbGroup.position.set(-1.20, 0.77, -7.34);
  desk.add(kbGroup);
  const kbCase = makeMesh(createBeveledBox(0.38, 0.020, 0.135, 0.004), mats.matteBlackMetal);
  kbCase.position.y = 0.010;
  kbCase.rotation.x = 0.06;
  kbGroup.add(kbCase);
  // Keycap rows (sculpted 65% mechanical layout — single InstancedMesh = 1 draw call instead of 63!)
  const keyBaseGeo = new THREE.BoxGeometry(1, 0.010, 0.017);
  const keyMat = new THREE.MeshStandardMaterial({ roughness: 0.48 });
  const keySpecs = [];
  const colLight = new THREE.Color(0xe6e1d8);
  const colDark = new THREE.Color(0x3b3e46);
  const colAcc = new THREE.Color(0xc26342);
  for (let row = 0; row < 5; row++) {
    const kz = -0.048 + row * 0.024;
    const cols = row === 4 ? 7 : 14;
    for (let col = 0; col < cols; col++) {
      let kw = 0.018;
      let kx = -0.165 + col * 0.0252;
      if (row === 4 && col === 3) {
        kw = 0.115;
        kx = -0.025;
      } else if (row === 4 && col > 3) {
        kx = 0.055 + (col - 4) * 0.036;
      }
      const isAcc = (row === 0 && col === 0) || (row === 2 && col === 13);
      const isMod = col === 0 || col === cols - 1 || row === 4;
      keySpecs.push({ kx, ky: 0.024 - row * 0.0012, kz, kw, col: isAcc ? colAcc : isMod ? colDark : colLight });
    }
  }
  const keyInst = new THREE.InstancedMesh(keyBaseGeo, keyMat, keySpecs.length);
  keyInst.receiveShadow = true;
  const kDummy = new THREE.Object3D();
  for (let i = 0; i < keySpecs.length; i++) {
    const ks = keySpecs[i];
    kDummy.position.set(ks.kx, ks.ky, ks.kz);
    kDummy.scale.set(ks.kw, 1, 1);
    kDummy.updateMatrix();
    keyInst.setMatrixAt(i, kDummy.matrix);
    keyInst.setColorAt(i, ks.col);
  }
  keyInst.instanceMatrix.needsUpdate = true;
  keyInst.instanceColor.needsUpdate = true;
  kbGroup.add(keyInst);

  // Sculpted Wireless Mouse (鼠标)
  const mouse = makeMesh(new THREE.SphereGeometry(0.034, 16, 12), mats.matteBlackMetal);
  mouse.scale.set(0.88, 0.52, 1.55);
  mouse.position.set(-0.82, 0.782, -7.33);
  desk.add(mouse);

  // Walnut & Brass Headphone Stand + Studio Headphones (耳机架)
  const hpStand = new THREE.Group();
  hpStand.position.set(-2.06, 0.76, -7.42);
  desk.add(hpStand);
  hpStand.add(makeMesh(new THREE.CylinderGeometry(0.062, 0.068, 0.014, 18), mats.walnut));
  const hpStem = makeMesh(new THREE.CylinderGeometry(0.007, 0.007, 0.25, 10), mats.brushedBrass);
  hpStem.position.y = 0.13;
  hpStand.add(hpStem);
  const hpBand = makeMesh(new THREE.TorusGeometry(0.082, 0.012, 10, 20, Math.PI), mats.darkLeather);
  hpBand.position.y = 0.185;
  hpStand.add(hpBand);
  for (const sx of [-0.082, 0.082]) {
    const cup = makeMesh(new THREE.CylinderGeometry(0.044, 0.044, 0.036, 16), mats.matteBlackMetal);
    cup.rotation.z = Math.PI / 2;
    cup.position.set(sx, 0.145, 0);
    hpStand.add(cup);
  }

  // Pair of Angled Desktop Studio Speakers (桌面音箱)
  for (const [sx, rotY] of [[-1.84, 0.26], [-0.40, -0.26]]) {
    const spk = new THREE.Group();
    spk.position.set(sx, 0.76, -7.62);
    spk.rotation.y = rotY;
    desk.add(spk);
    const cab = makeMesh(createBeveledBox(0.15, 0.23, 0.18, 0.008), mats.matteBlackMetal);
    cab.position.y = 0.125;
    cab.rotation.x = -0.10;
    spk.add(cab);
    const woof = makeMesh(new THREE.CylinderGeometry(0.046, 0.042, 0.012, 18), mats.brushedBrass);
    woof.rotation.x = Math.PI / 2;
    woof.position.set(0, 0.095, 0.092);
    spk.add(woof);
    const tweet = makeMesh(new THREE.SphereGeometry(0.016, 12, 10), mats.darkBronzeFrame);
    tweet.position.set(0, 0.18, 0.086);
    spk.add(tweet);
  }

  // Tempered-Glass Desktop PC Tower (主机) at right end of desk (X: +0.02, Z: -7.45)
  const pc = new THREE.Group();
  pc.position.set(0.02, 0.762, -7.48);
  desk.add(pc);
  const pcChassis = makeMesh(createBeveledBox(0.22, 0.44, 0.44, 0.008), mats.matteBlackMetal);
  pcChassis.position.y = 0.22;
  pc.add(pcChassis);
  // Subtle internal warm/cool LED bar & dual front cooling rings visible on left side
  const pcLedBar = new THREE.Mesh(
    new THREE.BoxGeometry(0.008, 0.012, 0.24),
    new THREE.MeshBasicMaterial({ color: 0x7bc8ff })
  );
  pcLedBar.position.set(-0.112, 0.22, 0.02);
  pc.add(pcLedBar);
  for (const fy of [0.14, 0.30]) {
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(0.048, 0.056, 20),
      new THREE.MeshBasicMaterial({ color: 0xffd296, side: THREE.DoubleSide })
    );
    ring.position.set(0, fy, 0.222);
    pc.add(ring);
  }

  // Ergonomic Swivel Chair in front of Desk (X: -1.12, Z: -6.48)
  const chair = new THREE.Group();
  chair.position.set(-1.12, 0, -6.48);
  chair.rotation.y = 0.22;
  desk.add(chair);
  addShadow(0.68, 0.68, -1.12, -6.48, 0.28);
  const chCol = makeMesh(new THREE.CylinderGeometry(0.024, 0.028, 0.36, 12), mats.matteBlackMetal);
  chCol.position.y = 0.24;
  chair.add(chCol);
  for (let a = 0; a < 5; a++) {
    const ang = (a / 5) * Math.PI * 2;
    const spoke = makeMesh(new THREE.BoxGeometry(0.03, 0.024, 0.30), mats.matteBlackMetal);
    spoke.position.set(Math.sin(ang) * 0.14, 0.055, Math.cos(ang) * 0.14);
    spoke.rotation.y = ang;
    chair.add(spoke);
  }
  const chSeat = makeMesh(createSculptedCushion(0.49, 0.075, 0.46, { indentDepth: 0.015 }), mats.darkLeather);
  chSeat.position.y = 0.45;
  chair.add(chSeat);
  const chBack = makeMesh(createBeveledBox(0.46, 0.56, 0.055, 0.022), mats.darkLeather);
  chBack.position.set(0, 0.78, 0.22);
  chBack.rotation.x = 0.12;
  chair.add(chBack);
  for (const ax of [-0.26, 0.26]) {
    const arm = makeMesh(createBeveledBox(0.045, 0.03, 0.24, 0.008), mats.matteBlackMetal);
    arm.position.set(ax, 0.64, 0.04);
    chair.add(arm);
  }

  addCol(-2.38, 0.26, -8.0, -7.00);
  addCol(-1.46, -0.78, -6.82, -6.14);

  // =========================================================================
  // 6. ENTRY FOYER ACCENTS & AMBIENT WARM FILL UNDER MEZZANINE
  // =========================================================================
  // Entry sculptural console table along East wall just south of door (X: +6.25, Z: +1.15..+2.05)
  const fConsole = makeMesh(createBeveledBox(0.36, 0.80, 1.02, 0.01, 2, 0.8), mats.walnut);
  fConsole.position.set(6.28, 0.40, 1.56);
  root.add(fConsole);
  const fBowl = makeMesh(new THREE.CylinderGeometry(0.11, 0.07, 0.06, 20), mats.stoneCounter);
  fBowl.position.set(6.26, 0.83, 1.56);
  root.add(fBowl);
  // Warm framed coastal abstract artwork above entry console
  const artFrame = makeMesh(createBeveledBox(0.035, 0.96, 0.76, 0.005), mats.walnut);
  artFrame.position.set(6.47, 1.62, 1.56);
  root.add(artFrame);
  const artCanvas = makeMesh(new THREE.BoxGeometry(0.018, 0.88, 0.68), mats.linenIvory, false);
  artCanvas.position.set(6.458, 1.62, 1.56);
  root.add(artCanvas);
  addCol(6.06, 6.50, 1.02, 2.10);

  return {
    root,
    bathWaterMesh
  };
}
