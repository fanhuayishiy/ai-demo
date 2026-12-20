import * as THREE from 'three';

export interface PBRMaterialPack {
  sawAmberFront: THREE.MeshStandardMaterial;
  sawAmberBack: THREE.MeshStandardMaterial;
  irosaBlueFront: THREE.MeshStandardMaterial;
  irosaBlueBack: THREE.MeshStandardMaterial;
  rosSolarBlue: THREE.MeshStandardMaterial;
  cygnusUltraFlex: THREE.MeshStandardMaterial;
  whippleHull: THREE.MeshStandardMaterial;
  whippleHullLight: THREE.MeshStandardMaterial;
  rosHullSage: THREE.MeshStandardMaterial;
  rosHullWhite: THREE.MeshStandardMaterial;
  mliGold: THREE.MeshStandardMaterial;
  mliSilver: THREE.MeshStandardMaterial;
  radiatorWhite: THREE.MeshStandardMaterial;
  trussAluminum: THREE.MeshStandardMaterial;
  trussDarkTitanium: THREE.MeshStandardMaterial;
  dockingRingSteel: THREE.MeshStandardMaterial;
  dragonWhiteThermal: THREE.MeshStandardMaterial;
  dragonHeatshieldDark: THREE.MeshStandardMaterial;
  beamFabric: THREE.MeshStandardMaterial;
  cupolaGlass: THREE.MeshPhysicalMaterial;
  cupolaFrame: THREE.MeshStandardMaterial;
  roboticWhite: THREE.MeshStandardMaterial;
  goldJointAccent: THREE.MeshStandardMaterial;
  tankCarbonWhite: THREE.MeshStandardMaterial;
}

function makeCanvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  return [canvas, ctx];
}

function makeTex(
  canvas: HTMLCanvasElement,
  isColor: boolean,
  repeatX = 1,
  repeatY = 1
): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.anisotropy = 8;
  tex.colorSpace = isColor ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/** Seeded deterministic PRNG so procedural textures are reproducible across runs */
function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** 1. SAW Amber-Gold Kapton Photovoltaic Blanket (Color + Bump + Roughness) */
function buildSAWTextures(): {
  color: THREE.CanvasTexture;
  bump: THREE.CanvasTexture;
  roughness: THREE.CanvasTexture;
} {
  const W = 512;
  const H = 1024;
  const [cCol, col] = makeCanvas(W, H);
  const [cBmp, bmp] = makeCanvas(W, H);
  const [cRgh, rgh] = makeCanvas(W, H);
  const rng = mulberry32(101);

  // Amber-copper Kapton backing
  col.fillStyle = '#9c5a18';
  col.fillRect(0, 0, W, H);
  bmp.fillStyle = '#555555';
  bmp.fillRect(0, 0, W, H);
  rgh.fillStyle = '#888888';
  rgh.fillRect(0, 0, W, H);

  const cols = 8;
  const rows = 24;
  const cw = W / cols;
  const ch = H / rows;

  for (let r = 0; r < rows; r++) {
    // Accordion fold hinge band every 3 rows
    const isHinge = r % 3 === 0;
    for (let c = 0; c < cols; c++) {
      const x = c * cw;
      const y = r * ch;
      const shade = 0.92 + rng() * 0.16;
      const cr = Math.min(255, Math.round(188 * shade));
      const cg = Math.min(255, Math.round(118 * shade));
      const cb = Math.min(255, Math.round(32 * shade));

      // Photovoltaic cell face (warm copper-amber silicon sheen)
      const grad = col.createLinearGradient(x, y, x + cw, y + ch);
      grad.addColorStop(0, `rgb(${cr}, ${cg}, ${cb})`);
      grad.addColorStop(0.5, `rgb(${Math.round(cr * 0.82)}, ${Math.round(cg * 0.78)}, ${Math.round(cb * 0.75)})`);
      grad.addColorStop(1, `rgb(${Math.round(cr * 0.96)}, ${Math.round(cg * 0.88)}, ${Math.round(cb * 0.85)})`);
      col.fillStyle = grad;
      col.fillRect(x + 2, y + 2, cw - 4, ch - 4);

      // Fine copper busbar fingers
      col.strokeStyle = 'rgba(245, 198, 108, 0.45)';
      col.lineWidth = 1;
      for (let f = 1; f < 4; f++) {
        col.beginPath();
        col.moveTo(x + 2, y + (ch * f) / 4);
        col.lineTo(x + cw - 2, y + (ch * f) / 4);
        col.stroke();
      }

      // Bump: cells slightly raised above seam grooves
      bmp.fillStyle = '#c8c8c8';
      bmp.fillRect(x + 2, y + 2, cw - 4, ch - 4);

      // Roughness: glossy cells (~0.24), matte Kapton seams (~0.75)
      rgh.fillStyle = '#3c3c3c';
      rgh.fillRect(x + 2, y + 2, cw - 4, ch - 4);
    }

    if (isHinge) {
      col.fillStyle = '#5c3410';
      col.fillRect(0, r * ch - 2, W, 4);
      bmp.fillStyle = '#202020';
      bmp.fillRect(0, r * ch - 2, W, 4);
      rgh.fillStyle = '#cccccc';
      rgh.fillRect(0, r * ch - 2, W, 4);
    }
  }

  // Gold edge border strips
  col.fillStyle = '#d49a3a';
  col.fillRect(0, 0, 8, H);
  col.fillRect(W - 8, 0, 8, H);

  return {
    color: makeTex(cCol, true, 1, 2),
    bump: makeTex(cBmp, false, 1, 2),
    roughness: makeTex(cRgh, false, 1, 2)
  };
}

/** 2. iROSA Deep-Blue Triple-Junction Roll-Out Solar Cells */
function buildIROSATextures(): {
  color: THREE.CanvasTexture;
  bump: THREE.CanvasTexture;
  roughness: THREE.CanvasTexture;
} {
  const W = 512;
  const H = 1024;
  const [cCol, col] = makeCanvas(W, H);
  const [cBmp, bmp] = makeCanvas(W, H);
  const [cRgh, rgh] = makeCanvas(W, H);
  const rng = mulberry32(202);

  col.fillStyle = '#091529';
  col.fillRect(0, 0, W, H);
  bmp.fillStyle = '#404040';
  bmp.fillRect(0, 0, W, H);
  rgh.fillStyle = '#707070';
  rgh.fillRect(0, 0, W, H);

  const cols = 6;
  const rows = 20;
  const cw = W / cols;
  const ch = H / rows;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x = c * cw;
      const y = r * ch;
      const v = 0.88 + rng() * 0.24;
      const cr = Math.round(16 * v);
      const cg = Math.round(44 * v);
      const cb = Math.round(108 * v);

      const g = col.createLinearGradient(x, y, x + cw, y + ch);
      g.addColorStop(0, `rgb(${cr}, ${cg}, ${cb})`);
      g.addColorStop(0.5, `rgb(${Math.round(cr * 1.15)}, ${Math.round(cg * 1.25)}, ${Math.round(cb * 1.22)})`);
      g.addColorStop(1, `rgb(${Math.round(cr * 0.8)}, ${Math.round(cg * 0.9)}, ${Math.round(cb * 0.95)})`);
      col.fillStyle = g;
      col.fillRect(x + 3, y + 3, cw - 6, ch - 6);

      // Chamfered corner busbar accents typical of XTJ GaAs cells
      col.fillStyle = '#7ba7e2';
      col.fillRect(x + 3, y + 3, 5, 5);
      col.fillRect(x + cw - 8, y + ch - 8, 5, 5);

      col.strokeStyle = 'rgba(130, 175, 240, 0.35)';
      col.lineWidth = 1;
      col.beginPath();
      col.moveTo(x + cw * 0.5, y + 3);
      col.lineTo(x + cw * 0.5, y + ch - 3);
      col.stroke();

      bmp.fillStyle = '#d4d4d4';
      bmp.fillRect(x + 3, y + 3, cw - 6, ch - 6);
      rgh.fillStyle = '#2a2a2a';
      rgh.fillRect(x + 3, y + 3, cw - 6, ch - 6);
    }
  }

  // Carbon composite edge strips & central roll-out tension rib
  col.fillStyle = '#1b2434';
  col.fillRect(0, 0, 12, H);
  col.fillRect(W - 12, 0, 12, H);
  col.fillRect(W / 2 - 4, 0, 8, H);

  return {
    color: makeTex(cCol, true, 1, 1),
    bump: makeTex(cBmp, false, 1, 1),
    roughness: makeTex(cRgh, false, 1, 1)
  };
}

/** 3. Russian Rigid Blue Solar Array (Zvezda / Nauka / Soyuz / Progress) */
function buildRussianSolarTextures(): {
  color: THREE.CanvasTexture;
  bump: THREE.CanvasTexture;
} {
  const W = 512;
  const H = 512;
  const [cCol, col] = makeCanvas(W, H);
  const [cBmp, bmp] = makeCanvas(W, H);
  const rng = mulberry32(303);

  col.fillStyle = '#1c2b3e';
  col.fillRect(0, 0, W, H);
  bmp.fillStyle = '#505050';
  bmp.fillRect(0, 0, W, H);

  const cols = 8;
  const rows = 12;
  const cw = W / cols;
  const ch = H / rows;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x = c * cw;
      const y = r * ch;
      const v = 0.9 + rng() * 0.2;
      col.fillStyle = `rgb(${Math.round(30 * v)}, ${Math.round(58 * v)}, ${Math.round(112 * v)})`;
      col.fillRect(x + 2, y + 2, cw - 4, ch - 4);

      col.strokeStyle = 'rgba(180, 210, 245, 0.35)';
      col.lineWidth = 1;
      col.strokeRect(x + 2.5, y + 2.5, cw - 5, ch - 5);

      bmp.fillStyle = '#c0c0c0';
      bmp.fillRect(x + 2, y + 2, cw - 4, ch - 4);
    }
  }

  // Silver structural cross-ribs
  col.fillStyle = '#9aa6b5';
  col.fillRect(0, 0, W, 6);
  col.fillRect(0, H - 6, W, 6);
  col.fillRect(0, H / 2 - 3, W, 6);
  col.fillRect(0, 0, 6, H);
  col.fillRect(W - 6, 0, 6, H);

  return {
    color: makeTex(cCol, true, 1, 2),
    bump: makeTex(cBmp, false, 1, 2)
  };
}

/** 4. Cygnus Circular UltraFlex Fanfold Solar Array */
function buildUltraFlexTexture(): THREE.CanvasTexture {
  const S = 512;
  const [c, ctx] = makeCanvas(S, S);
  const cx = S / 2;
  const cy = S / 2;
  const R = S * 0.48;

  ctx.fillStyle = '#0d1a2e';
  ctx.fillRect(0, 0, S, S);

  const gores = 10;
  for (let i = 0; i < gores; i++) {
    const a0 = (i / gores) * Math.PI * 2;
    const a1 = ((i + 1) / gores) * Math.PI * 2;
    const mid = (a0 + a1) / 2;

    const grad = ctx.createLinearGradient(
      cx + Math.cos(a0) * R,
      cy + Math.sin(a0) * R,
      cx + Math.cos(a1) * R,
      cy + Math.sin(a1) * R
    );
    grad.addColorStop(0, '#122c5c');
    grad.addColorStop(0.5, '#204d99');
    grad.addColorStop(1, '#10244a');

    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, R, a0, a1);
    ctx.closePath();
    ctx.fillStyle = grad;
    ctx.fill();

    // Concentric cell ring arcs
    ctx.strokeStyle = 'rgba(170, 205, 255, 0.35)';
    ctx.lineWidth = 1.5;
    for (let ring = 1; ring <= 6; ring++) {
      ctx.beginPath();
      ctx.arc(cx, cy, (R * ring) / 6, a0 + 0.03, a1 - 0.03);
      ctx.stroke();
    }

    // Radial carbon spar rib
    ctx.strokeStyle = '#b4c2d4';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.cos(a0) * R, cy + Math.sin(a0) * R);
    ctx.stroke();

    // Center crease
    ctx.strokeStyle = 'rgba(10, 20, 40, 0.65)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.cos(mid) * R, cy + Math.sin(mid) * R);
    ctx.stroke();
  }

  // Central hub collar
  ctx.beginPath();
  ctx.arc(cx, cy, R * 0.14, 0, Math.PI * 2);
  ctx.fillStyle = '#c9d2de';
  ctx.fill();
  ctx.strokeStyle = '#606d80';
  ctx.lineWidth = 3;
  ctx.stroke();

  return makeTex(c, true, 1, 1);
}

/** 5. Aluminum-Magnesium Whipple Micrometeoroid Shield (Seams + Rivets + Brushed Grain) */
function buildWhippleTextures(baseTint: string, seamTint: string, seed: number): {
  color: THREE.CanvasTexture;
  bump: THREE.CanvasTexture;
  roughness: THREE.CanvasTexture;
} {
  const W = 1024;
  const H = 512;
  const [cCol, col] = makeCanvas(W, H);
  const [cBmp, bmp] = makeCanvas(W, H);
  const [cRgh, rgh] = makeCanvas(W, H);
  const rng = mulberry32(seed);

  col.fillStyle = baseTint;
  col.fillRect(0, 0, W, H);
  bmp.fillStyle = '#808080';
  bmp.fillRect(0, 0, W, H);
  rgh.fillStyle = '#686868';
  rgh.fillRect(0, 0, W, H);

  const cols = 8;
  const rows = 4;
  const pw = W / cols;
  const ph = H / rows;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x = c * pw;
      const y = r * ph;
      const delta = Math.round((rng() - 0.5) * 16);
      col.fillStyle = `rgba(${delta > 0 ? 255 : 0}, ${delta > 0 ? 255 : 0}, ${delta > 0 ? 255 : 0}, ${Math.abs(delta) / 255})`;
      col.fillRect(x + 2, y + 2, pw - 4, ph - 4);

      // Subtle brushed metallic horizontal streaks
      for (let s = 0; s < 14; s++) {
        const sy = y + 4 + rng() * (ph - 8);
        col.fillStyle = rng() > 0.5 ? 'rgba(255,255,255,0.06)' : 'rgba(20,30,45,0.05)';
        col.fillRect(x + 3, sy, pw - 6, 1.5);
      }

      // Roughness variation per Whipple armor plate
      const rv = Math.round(92 + rng() * 44);
      rgh.fillStyle = `rgb(${rv},${rv},${rv})`;
      rgh.fillRect(x + 2, y + 2, pw - 4, ph - 4);

      // Recessed panel seam
      col.strokeStyle = seamTint;
      col.lineWidth = 2.5;
      col.strokeRect(x + 1, y + 1, pw - 2, ph - 2);
      bmp.strokeStyle = '#282828';
      bmp.lineWidth = 3;
      bmp.strokeRect(x + 1, y + 1, pw - 2, ph - 2);

      // Rivet rows along all 4 edges
      for (let rx = x + 10; rx < x + pw - 6; rx += 16) {
        for (const ry of [y + 8, y + ph - 8]) {
          col.fillStyle = 'rgba(70, 82, 96, 0.55)';
          col.beginPath();
          col.arc(rx, ry, 1.7, 0, Math.PI * 2);
          col.fill();
          bmp.fillStyle = '#e0e0e0';
          bmp.beginPath();
          bmp.arc(rx, ry, 1.8, 0, Math.PI * 2);
          bmp.fill();
        }
      }
      for (let ry = y + 18; ry < y + ph - 12; ry += 18) {
        for (const rx of [x + 8, x + pw - 8]) {
          col.fillStyle = 'rgba(70, 82, 96, 0.55)';
          col.beginPath();
          col.arc(rx, ry, 1.7, 0, Math.PI * 2);
          col.fill();
          bmp.fillStyle = '#e0e0e0';
          bmp.beginPath();
          bmp.arc(rx, ry, 1.8, 0, Math.PI * 2);
          bmp.fill();
        }
      }
    }
  }

  return {
    color: makeTex(cCol, true, 2, 1),
    bump: makeTex(cBmp, false, 2, 1),
    roughness: makeTex(cRgh, false, 2, 1)
  };
}

/** 6. Crinkled Gold / Silver Multi-Layer Insulation (MLI) Foil */
function buildMLITextures(
  palette: [string, string, string],
  seed: number
): {
  color: THREE.CanvasTexture;
  bump: THREE.CanvasTexture;
  roughness: THREE.CanvasTexture;
} {
  const S = 512;
  const [cCol, col] = makeCanvas(S, S);
  const [cBmp, bmp] = makeCanvas(S, S);
  const [cRgh, rgh] = makeCanvas(S, S);
  const rng = mulberry32(seed);

  col.fillStyle = palette[0];
  col.fillRect(0, 0, S, S);
  bmp.fillStyle = '#808080';
  bmp.fillRect(0, 0, S, S);
  rgh.fillStyle = '#484848';
  rgh.fillRect(0, 0, S, S);

  // Faceted crinkle triangles simulating crumpled Kapton foil
  const grid = 16;
  const step = S / grid;
  const pts: Array<Array<[number, number]>> = [];
  for (let y = 0; y <= grid; y++) {
    const row: Array<[number, number]> = [];
    for (let x = 0; x <= grid; x++) {
      const jx = x === 0 || x === grid ? 0 : (rng() - 0.5) * step * 0.65;
      const jy = y === 0 || y === grid ? 0 : (rng() - 0.5) * step * 0.65;
      row.push([x * step + jx, y * step + jy]);
    }
    pts.push(row);
  }

  const drawTri = (p1: [number, number], p2: [number, number], p3: [number, number]) => {
    const pick = rng();
    col.fillStyle = pick < 0.33 ? palette[0] : pick < 0.72 ? palette[1] : palette[2];
    col.beginPath();
    col.moveTo(p1[0], p1[1]);
    col.lineTo(p2[0], p2[1]);
    col.lineTo(p3[0], p3[1]);
    col.closePath();
    col.fill();

    const bv = Math.round(40 + rng() * 190);
    bmp.fillStyle = `rgb(${bv},${bv},${bv})`;
    bmp.beginPath();
    bmp.moveTo(p1[0], p1[1]);
    bmp.lineTo(p2[0], p2[1]);
    bmp.lineTo(p3[0], p3[1]);
    bmp.closePath();
    bmp.fill();

    const rv = Math.round(45 + rng() * 65);
    rgh.fillStyle = `rgb(${rv},${rv},${rv})`;
    rgh.beginPath();
    rgh.moveTo(p1[0], p1[1]);
    rgh.lineTo(p2[0], p2[1]);
    rgh.lineTo(p3[0], p3[1]);
    rgh.closePath();
    rgh.fill();
  };

  for (let y = 0; y < grid; y++) {
    for (let x = 0; x < grid; x++) {
      drawTri(pts[y][x], pts[y][x + 1], pts[y + 1][x + 1]);
      drawTri(pts[y][x], pts[y + 1][x + 1], pts[y + 1][x]);
    }
  }

  // Kapton tape seam crosshairs
  col.strokeStyle = 'rgba(255, 240, 190, 0.28)';
  col.lineWidth = 2;
  col.strokeRect(4, 4, S - 8, S - 8);
  col.beginPath();
  col.moveTo(0, S / 2);
  col.lineTo(S, S / 2);
  col.stroke();

  return {
    color: makeTex(cCol, true, 2, 2),
    bump: makeTex(cBmp, false, 2, 2),
    roughness: makeTex(cRgh, false, 2, 2)
  };
}

/** 7. High-Reflectance Aerospace White Z-93 Thermal Radiator Louvers */
function buildWhiteRadiatorTextures(): {
  color: THREE.CanvasTexture;
  bump: THREE.CanvasTexture;
} {
  const W = 512;
  const H = 1024;
  const [cCol, col] = makeCanvas(W, H);
  const [cBmp, bmp] = makeCanvas(W, H);

  // Pure bright aerospace white Z-93 thermal paint (never dark!)
  col.fillStyle = '#f3f6fb';
  col.fillRect(0, 0, W, H);
  bmp.fillStyle = '#b0b0b0';
  bmp.fillRect(0, 0, W, H);

  // 8 folding radiator sub-panels along length
  const panels = 8;
  const ph = H / panels;
  for (let i = 0; i < panels; i++) {
    const y = i * ph;
    const grad = col.createLinearGradient(0, y, 0, y + ph);
    grad.addColorStop(0, '#f7f9fc');
    grad.addColorStop(0.5, '#edf1f7');
    grad.addColorStop(1, '#e6ebf3');
    col.fillStyle = grad;
    col.fillRect(8, y + 4, W - 16, ph - 8);

    // Fine ammonia coolant tube channels
    for (let tx = 24; tx < W - 20; tx += 18) {
      col.fillStyle = 'rgba(182, 194, 210, 0.45)';
      col.fillRect(tx, y + 6, 3, ph - 12);
      bmp.fillStyle = '#e8e8e8';
      bmp.fillRect(tx, y + 6, 4, ph - 12);
    }

    // Panel hinge seam (light cool silver-grey, keeps overall wing distinctly bright white)
    col.fillStyle = '#c2ccd9';
    col.fillRect(0, y, W, 5);
    bmp.fillStyle = '#404040';
    bmp.fillRect(0, y, W, 5);
  }

  // Light aluminum edge rail
  col.fillStyle = '#d3dbe6';
  col.fillRect(0, 0, 10, H);
  col.fillRect(W - 10, 0, 10, H);

  return {
    color: makeTex(cCol, true, 1, 1),
    bump: makeTex(cBmp, false, 1, 1)
  };
}

/** 8. Russian Thermal Quilt Blanket (Zarya / Zvezda / Nauka signature look) */
function buildRussianThermalQuilt(baseHex: string, quiltHex: string, seed: number): {
  color: THREE.CanvasTexture;
  bump: THREE.CanvasTexture;
} {
  const S = 512;
  const [cCol, col] = makeCanvas(S, S);
  const [cBmp, bmp] = makeCanvas(S, S);
  const rng = mulberry32(seed);

  col.fillStyle = baseHex;
  col.fillRect(0, 0, S, S);
  bmp.fillStyle = '#808080';
  bmp.fillRect(0, 0, S, S);

  const step = 64;
  for (let y = 0; y < S; y += step) {
    for (let x = 0; x < S; x += step) {
      const puff = col.createRadialGradient(
        x + step / 2,
        y + step / 2,
        4,
        x + step / 2,
        y + step / 2,
        step * 0.72
      );
      puff.addColorStop(0, quiltHex);
      puff.addColorStop(1, baseHex);
      col.fillStyle = puff;
      col.fillRect(x + 2, y + 2, step - 4, step - 4);

      const bp = bmp.createRadialGradient(
        x + step / 2,
        y + step / 2,
        2,
        x + step / 2,
        y + step / 2,
        step * 0.65
      );
      bp.addColorStop(0, '#dedede');
      bp.addColorStop(1, '#585858');
      bmp.fillStyle = bp;
      bmp.fillRect(x + 1, y + 1, step - 2, step - 2);

      // Stitch grommet dot
      if (rng() > 0.25) {
        col.fillStyle = 'rgba(40,48,44,0.35)';
        col.beginPath();
        col.arc(x + step / 2, y + step / 2, 2.2, 0, Math.PI * 2);
        col.fill();
      }
    }
  }

  return {
    color: makeTex(cCol, true, 3, 2),
    bump: makeTex(cBmp, false, 3, 2)
  };
}

/** 9. BEAM Expandable Vectran Fabric with Restraint Straps */
function buildBEAMFabricTexture(): { color: THREE.CanvasTexture; bump: THREE.CanvasTexture } {
  const S = 512;
  const [cCol, col] = makeCanvas(S, S);
  const [cBmp, bmp] = makeCanvas(S, S);

  col.fillStyle = '#e7e4dc';
  col.fillRect(0, 0, S, S);
  bmp.fillStyle = '#909090';
  bmp.fillRect(0, 0, S, S);

  // Subtle woven fabric cross-hatch
  col.strokeStyle = 'rgba(160, 154, 140, 0.24)';
  col.lineWidth = 1;
  for (let i = 0; i < S; i += 8) {
    col.beginPath();
    col.moveTo(i, 0);
    col.lineTo(i, S);
    col.moveTo(0, i);
    col.lineTo(S, i);
    col.stroke();
  }

  // Longitudinal quilted lobes & strap bands
  const straps = 8;
  const sw = S / straps;
  for (let i = 0; i < straps; i++) {
    const x = i * sw;
    col.fillStyle = '#cbc6ba';
    col.fillRect(x, 0, 10, S);
    bmp.fillStyle = '#3c3c3c';
    bmp.fillRect(x, 0, 10, S);
  }

  return {
    color: makeTex(cCol, true, 2, 1),
    bump: makeTex(cBmp, false, 2, 1)
  };
}

let cachedPack: PBRMaterialPack | null = null;

export function createPBRMaterialPack(): PBRMaterialPack {
  if (cachedPack) return cachedPack;

  const saw = buildSAWTextures();
  const irosa = buildIROSATextures();
  const rosSolar = buildRussianSolarTextures();
  const ultraFlex = buildUltraFlexTexture();
  const whipple = buildWhippleTextures('#d7dde6', 'rgba(84, 96, 114, 0.55)', 505);
  const whippleLight = buildWhippleTextures('#e6ebf2', 'rgba(110, 122, 138, 0.45)', 506);
  const mliGold = buildMLITextures(['#c9972c', '#e6bd53', '#966b18'], 601);
  const mliSilver = buildMLITextures(['#b7c2cf', '#dce4ee', '#8c99a8'], 602);
  const radWhite = buildWhiteRadiatorTextures();
  const rosSage = buildRussianThermalQuilt('#8f9b8d', '#a9b5a6', 701);
  const rosWhite = buildRussianThermalQuilt('#cfd5db', '#e2e6eb', 702);
  const beamTex = buildBEAMFabricTexture();

  cachedPack = {
    sawAmberFront: new THREE.MeshStandardMaterial({
      name: 'SAW_AmberGold_Front',
      map: saw.color,
      bumpMap: saw.bump,
      bumpScale: 0.03,
      roughnessMap: saw.roughness,
      roughness: 0.34,
      metalness: 0.48
    }),
    sawAmberBack: new THREE.MeshStandardMaterial({
      name: 'SAW_Kapton_Back',
      color: 0x7c4819,
      roughness: 0.62,
      metalness: 0.25
    }),
    irosaBlueFront: new THREE.MeshStandardMaterial({
      name: 'iROSA_DeepBlue_Front',
      map: irosa.color,
      bumpMap: irosa.bump,
      bumpScale: 0.025,
      roughnessMap: irosa.roughness,
      roughness: 0.22,
      metalness: 0.55
    }),
    irosaBlueBack: new THREE.MeshStandardMaterial({
      name: 'iROSA_Carbon_Back',
      color: 0x1a2230,
      roughness: 0.65,
      metalness: 0.3
    }),
    rosSolarBlue: new THREE.MeshStandardMaterial({
      name: 'ROS_RigidSolar_Blue',
      map: rosSolar.color,
      bumpMap: rosSolar.bump,
      bumpScale: 0.02,
      roughness: 0.28,
      metalness: 0.52
    }),
    cygnusUltraFlex: new THREE.MeshStandardMaterial({
      name: 'Cygnus_UltraFlex_Blue',
      map: ultraFlex,
      roughness: 0.26,
      metalness: 0.5,
      side: THREE.DoubleSide
    }),
    whippleHull: new THREE.MeshStandardMaterial({
      name: 'USOS_Whipple_Armor',
      map: whipple.color,
      bumpMap: whipple.bump,
      bumpScale: 0.035,
      roughnessMap: whipple.roughness,
      roughness: 0.42,
      metalness: 0.58
    }),
    whippleHullLight: new THREE.MeshStandardMaterial({
      name: 'USOS_Whipple_Light',
      map: whippleLight.color,
      bumpMap: whippleLight.bump,
      bumpScale: 0.03,
      roughnessMap: whippleLight.roughness,
      roughness: 0.38,
      metalness: 0.48
    }),
    rosHullSage: new THREE.MeshStandardMaterial({
      name: 'ROS_ThermalQuilt_Sage',
      map: rosSage.color,
      bumpMap: rosSage.bump,
      bumpScale: 0.04,
      roughness: 0.72,
      metalness: 0.14
    }),
    rosHullWhite: new THREE.MeshStandardMaterial({
      name: 'ROS_ThermalQuilt_White',
      map: rosWhite.color,
      bumpMap: rosWhite.bump,
      bumpScale: 0.035,
      roughness: 0.66,
      metalness: 0.18
    }),
    mliGold: new THREE.MeshStandardMaterial({
      name: 'MLI_Gold_Kapton',
      map: mliGold.color,
      bumpMap: mliGold.bump,
      bumpScale: 0.06,
      roughnessMap: mliGold.roughness,
      roughness: 0.34,
      metalness: 0.86
    }),
    mliSilver: new THREE.MeshStandardMaterial({
      name: 'MLI_Silver_Foil',
      map: mliSilver.color,
      bumpMap: mliSilver.bump,
      bumpScale: 0.055,
      roughnessMap: mliSilver.roughness,
      roughness: 0.32,
      metalness: 0.82
    }),
    radiatorWhite: new THREE.MeshStandardMaterial({
      name: 'Aerospace_White_Z93_Radiator',
      map: radWhite.color,
      bumpMap: radWhite.bump,
      bumpScale: 0.02,
      color: 0xffffff,
      roughness: 0.54,
      metalness: 0.02,
      envMapIntensity: 0.35
    }),
    trussAluminum: new THREE.MeshStandardMaterial({
      name: 'ITS_Aluminum_Strut',
      color: 0xcbd3de,
      roughness: 0.42,
      metalness: 0.68
    }),
    trussDarkTitanium: new THREE.MeshStandardMaterial({
      name: 'ITS_Titanium_Joint',
      color: 0x525c6c,
      roughness: 0.46,
      metalness: 0.76
    }),
    dockingRingSteel: new THREE.MeshStandardMaterial({
      name: 'CBM_IDSS_Steel',
      color: 0x9aa4b2,
      roughness: 0.36,
      metalness: 0.82
    }),
    dragonWhiteThermal: new THREE.MeshStandardMaterial({
      name: 'Dragon_White_PICA',
      color: 0xf0f4f8,
      roughness: 0.36,
      metalness: 0.08
    }),
    dragonHeatshieldDark: new THREE.MeshStandardMaterial({
      name: 'Dragon_Carbon_Heatshield',
      color: 0x1d222b,
      roughness: 0.62,
      metalness: 0.24
    }),
    beamFabric: new THREE.MeshStandardMaterial({
      name: 'BEAM_Vectran_Fabric',
      map: beamTex.color,
      bumpMap: beamTex.bump,
      bumpScale: 0.05,
      roughness: 0.84,
      metalness: 0.04
    }),
    cupolaGlass: new THREE.MeshPhysicalMaterial({
      name: 'Cupola_FusedQuartz_Glass',
      color: 0x123862,
      roughness: 0.06,
      metalness: 0.15,
      reflectivity: 0.98,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05
    }),
    cupolaFrame: new THREE.MeshStandardMaterial({
      name: 'Cupola_ForgedAluminum',
      color: 0xb9c3d1,
      roughness: 0.4,
      metalness: 0.66
    }),
    roboticWhite: new THREE.MeshStandardMaterial({
      name: 'Robotic_BetaCloth_White',
      color: 0xe9eef4,
      roughness: 0.5,
      metalness: 0.16
    }),
    goldJointAccent: new THREE.MeshStandardMaterial({
      name: 'Robotic_Gold_Joint',
      color: 0xd4a238,
      roughness: 0.32,
      metalness: 0.84
    }),
    tankCarbonWhite: new THREE.MeshStandardMaterial({
      name: 'Quest_HighPressure_Tank',
      color: 0xe6ecf3,
      roughness: 0.3,
      metalness: 0.2
    })
  };

  return cachedPack;
}

/** Procedural 2048x1024 Earth Day + Cloud Textures for Orbital Environment */
export function buildEarthTextures(): {
  earthMap: THREE.CanvasTexture;
  earthRoughness: THREE.CanvasTexture;
  cloudMap: THREE.CanvasTexture;
} {
  const W = 2048;
  const H = 1024;
  const [cEarth, ctx] = makeCanvas(W, H);
  const [cRough, rctx] = makeCanvas(W, H);
  const [cCloud, cctx] = makeCanvas(W, H);
  const rng = mulberry32(9001);

  // Deep ocean gradient
  const oceanGrad = ctx.createLinearGradient(0, 0, 0, H);
  oceanGrad.addColorStop(0, '#dce9f7');
  oceanGrad.addColorStop(0.08, '#143c73');
  oceanGrad.addColorStop(0.5, '#0b2b5e');
  oceanGrad.addColorStop(0.92, '#143c73');
  oceanGrad.addColorStop(1, '#dce9f7');
  ctx.fillStyle = oceanGrad;
  ctx.fillRect(0, 0, W, H);

  // Ocean specular (smooth), land matte
  rctx.fillStyle = '#383838';
  rctx.fillRect(0, 0, W, H);

  // Stylized realistic continent blobs + coastal shelves
  const continents = [
    { x: 0.22, y: 0.34, rx: 0.14, ry: 0.14, c: '#3d6346', d: '#8a7c58' },
    { x: 0.31, y: 0.62, rx: 0.08, ry: 0.15, c: '#2f5c3a', d: '#736e4b' },
    { x: 0.54, y: 0.44, rx: 0.12, ry: 0.16, c: '#7d7350', d: '#b0996c' },
    { x: 0.58, y: 0.28, rx: 0.18, ry: 0.12, c: '#3f5f42', d: '#7f7854' },
    { x: 0.78, y: 0.36, rx: 0.13, ry: 0.13, c: '#486646', d: '#9c8c62' },
    { x: 0.83, y: 0.68, rx: 0.07, ry: 0.08, c: '#9e754a', d: '#bd8c5a' }
  ];

  for (const cont of continents) {
    // Shallow turquoise continental shelf halo
    for (let i = 0; i < 24; i++) {
      const ox = (cont.x + (rng() - 0.5) * cont.rx * 1.4) * W;
      const oy = (cont.y + (rng() - 0.5) * cont.ry * 1.4) * H;
      const rad = (0.025 + rng() * 0.055) * W;
      const shelf = ctx.createRadialGradient(ox, oy, rad * 0.3, ox, oy, rad);
      shelf.addColorStop(0, 'rgba(30, 128, 175, 0.35)');
      shelf.addColorStop(1, 'rgba(11, 43, 94, 0)');
      ctx.fillStyle = shelf;
      ctx.beginPath();
      ctx.arc(ox, oy, rad, 0, Math.PI * 2);
      ctx.fill();
    }

    // Landmass clusters
    for (let i = 0; i < 38; i++) {
      const ox = (cont.x + (rng() - 0.5) * cont.rx * 1.2) * W;
      const oy = (cont.y + (rng() - 0.5) * cont.ry * 1.2) * H;
      const rx = (0.015 + rng() * 0.042) * W;
      const ry = (0.014 + rng() * 0.036) * H;
      ctx.fillStyle = rng() > 0.38 ? cont.c : cont.d;
      ctx.beginPath();
      ctx.ellipse(ox, oy, rx, ry, rng() * Math.PI, 0, Math.PI * 2);
      ctx.fill();

      rctx.fillStyle = '#cfcfcf';
      rctx.beginPath();
      rctx.ellipse(ox, oy, rx, ry, rng() * Math.PI, 0, Math.PI * 2);
      rctx.fill();
    }
  }

  // Dynamic swirling cloud bands
  cctx.clearRect(0, 0, W, H);
  for (let i = 0; i < 240; i++) {
    const cx = rng() * W;
    const cy = H * (0.06 + rng() * 0.88);
    const rx = (0.018 + rng() * 0.09) * W;
    const ry = (0.008 + rng() * 0.03) * H;
    const rot = (rng() - 0.5) * 0.55;
    const g = cctx.createRadialGradient(cx, cy, 2, cx, cy, rx);
    const alpha = 0.24 + rng() * 0.52;
    g.addColorStop(0, `rgba(255, 255, 255, ${alpha})`);
    g.addColorStop(0.55, `rgba(242, 248, 255, ${alpha * 0.55})`);
    g.addColorStop(1, 'rgba(255, 255, 255, 0)');
    cctx.save();
    cctx.translate(cx, cy);
    cctx.rotate(rot);
    cctx.scale(1, ry / rx);
    cctx.fillStyle = g;
    cctx.beginPath();
    cctx.arc(0, 0, rx, 0, Math.PI * 2);
    cctx.fill();
    cctx.restore();
  }

  const earthMap = makeTex(cEarth, true, 1, 1);
  const earthRoughness = makeTex(cRough, false, 1, 1);
  const cloudMap = makeTex(cCloud, true, 1, 1);
  return { earthMap, earthRoughness, cloudMap };
}
