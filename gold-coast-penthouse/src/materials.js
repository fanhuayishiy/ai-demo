import * as THREE from 'three';

function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

function configureTexture(canvas, { repeatX = 1, repeatY = 1, srgb = true, wrap = THREE.RepeatWrapping } = {}) {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = wrap;
  tex.wrapT = wrap;
  tex.repeat.set(repeatX, repeatY);
  tex.anisotropy = 8;
  tex.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Warm European oak plank flooring (color + roughness + bump)
 * Grain strictly runs horizontally (along U axis) per plank.
 */
function buildOakFloorTextures() {
  const w = 1024;
  const h = 1024;
  const cCol = makeCanvas(w, h);
  const cRough = makeCanvas(w, h);
  const cBump = makeCanvas(w, h);
  const gCol = cCol.getContext('2d');
  const gRough = cRough.getContext('2d');
  const gBump = cBump.getContext('2d');
  const rand = mulberry32(4219);

  const plankRows = 8;
  const plankH = h / plankRows;

  for (let row = 0; row < plankRows; row++) {
    const y0 = Math.floor(row * plankH);
    const ph = Math.ceil(plankH);
    const joints = [Math.floor(rand() * 300 + 80), Math.floor(rand() * 350 + 560)];

    // Draw plank segments across row
    const segs = [
      [0, joints[0]],
      [joints[0], joints[1]],
      [joints[1], w]
    ];

    for (let s = 0; s < segs.length; s++) {
      const [x0, x1] = segs[s];
      const sw = x1 - x0;
      // Warm honey-oat oak base with natural board-to-board variation
      const tone = (rand() - 0.5) * 18;
      const r = Math.min(255, Math.max(0, 179 + tone));
      const g = Math.min(255, Math.max(0, 138 + tone * 0.85));
      const b = Math.min(255, Math.max(0, 96 + tone * 0.65));

      gCol.fillStyle = `rgb(${r | 0},${g | 0},${b | 0})`;
      gCol.fillRect(x0, y0, sw, ph);

      const baseRough = 108 + (rand() - 0.5) * 24; // ~0.42 satin-oiled oak
      gRough.fillStyle = `rgb(${baseRough | 0},${baseRough | 0},${baseRough | 0})`;
      gRough.fillRect(x0, y0, sw, ph);

      gBump.fillStyle = 'rgb(140,140,140)';
      gBump.fillRect(x0, y0, sw, ph);

      // Longitudinal oak grain fibers & cathedral streaks along U
      const grainLines = 42;
      for (let k = 0; k < grainLines; k++) {
        const ly = y0 + rand() * ph;
        const dark = (rand() - 0.45) * 26;
        const alpha = 0.08 + rand() * 0.16;
        gCol.strokeStyle = dark < 0 ? `rgba(72,46,24,${alpha})` : `rgba(225,192,148,${alpha * 0.7})`;
        gCol.lineWidth = 0.8 + rand() * 2.2;
        gCol.beginPath();
        const waveAmp = 1.2 + rand() * 3.5;
        const waveFreq = 0.008 + rand() * 0.015;
        const phase = rand() * Math.PI * 2;
        for (let px = x0; px <= x1; px += 16) {
          const py = ly + Math.sin(px * waveFreq + phase) * waveAmp;
          if (px === x0) gCol.moveTo(px, py);
          else gCol.lineTo(px, py);
        }
        gCol.stroke();

        // Matching grain micro-bump & roughness
        gBump.strokeStyle = dark < 0 ? 'rgba(95,95,95,0.22)' : 'rgba(175,175,175,0.16)';
        gBump.lineWidth = 1.1;
        gBump.beginPath();
        gBump.moveTo(x0, ly);
        gBump.lineTo(x1, ly);
        gBump.stroke();

        const rVar = dark < 0 ? 155 : 95;
        gRough.strokeStyle = `rgba(${rVar},${rVar},${rVar},0.18)`;
        gRough.lineWidth = 1.6;
        gRough.beginPath();
        gRough.moveTo(x0, ly);
        gRough.lineTo(x1, ly);
        gRough.stroke();
      }

      // Fine wood pore ticks
      for (let p = 0; p < 85; p++) {
        const px = x0 + rand() * sw;
        const py = y0 + rand() * ph;
        const plen = 8 + rand() * 26;
        gCol.fillStyle = 'rgba(78,50,28,0.16)';
        gCol.fillRect(px, py, Math.min(plen, x1 - px), 1);
      }
    }

    // Horizontal beveled plank seam
    gCol.fillStyle = 'rgba(56,37,20,0.62)';
    gCol.fillRect(0, y0, w, 2);
    gCol.fillStyle = 'rgba(235,204,162,0.16)';
    gCol.fillRect(0, y0 + 2, w, 1);

    gBump.fillStyle = 'rgb(30,30,30)';
    gBump.fillRect(0, y0, w, 2);
    gRough.fillStyle = 'rgb(215,215,215)';
    gRough.fillRect(0, y0, w, 2);

    // Vertical end-butt joints
    for (const jx of joints) {
      gCol.fillStyle = 'rgba(54,35,19,0.58)';
      gCol.fillRect(jx, y0, 2, ph);
      gBump.fillStyle = 'rgb(35,35,35)';
      gBump.fillRect(jx, y0, 2, ph);
      gRough.fillStyle = 'rgb(210,210,210)';
      gRough.fillRect(jx, y0, 2, ph);
    }
  }

  return {
    map: configureTexture(cCol, { srgb: true }),
    roughnessMap: configureTexture(cRough, { srgb: false }),
    bumpMap: configureTexture(cBump, { srgb: false })
  };
}

/**
 * Rich American Walnut wood grain along U axis (color + roughness + bump)
 */
function buildWalnutTextures(seed = 813, withKnifeMarks = false) {
  const w = 512;
  const h = 512;
  const cCol = makeCanvas(w, h);
  const cBump = makeCanvas(w, h);
  const gCol = cCol.getContext('2d');
  const gBump = cBump.getContext('2d');
  const rand = mulberry32(seed);

  gCol.fillStyle = '#5c3f2c';
  gCol.fillRect(0, 0, w, h);
  gBump.fillStyle = '#888888';
  gBump.fillRect(0, 0, w, h);

  // Subtle heartwood bands
  for (let i = 0; i < 160; i++) {
    const y = rand() * h;
    const isDark = rand() > 0.36;
    const alpha = 0.08 + rand() * 0.24;
    gCol.strokeStyle = isDark ? `rgba(38,22,12,${alpha})` : `rgba(132,94,63,${alpha * 0.75})`;
    gCol.lineWidth = 1 + rand() * 4.5;
    gCol.beginPath();
    const amp = 2 + rand() * 8;
    const freq = 0.008 + rand() * 0.016;
    const ph = rand() * Math.PI * 2;
    for (let x = 0; x <= w; x += 12) {
      const py = y + Math.sin(x * freq + ph) * amp;
      if (x === 0) gCol.moveTo(x, py);
      else gCol.lineTo(x, py);
    }
    gCol.stroke();

    gBump.strokeStyle = isDark ? 'rgba(90,90,90,0.22)' : 'rgba(170,170,170,0.16)';
    gBump.lineWidth = 1.4;
    gBump.beginPath();
    gBump.moveTo(0, y);
    gBump.lineTo(w, y);
    gBump.stroke();
  }

  // Used cutting board knife marks
  if (withKnifeMarks) {
    for (let i = 0; i < 120; i++) {
      const cx = w * 0.5 + (rand() - 0.5) * w * 0.55;
      const cy = h * 0.5 + (rand() - 0.5) * h * 0.55;
      const ang = (rand() - 0.5) * 0.75 + Math.PI * 0.35;
      const len = 18 + rand() * 58;
      gCol.strokeStyle = `rgba(182,146,112,${0.12 + rand() * 0.22})`;
      gCol.lineWidth = 0.7 + rand() * 0.9;
      gCol.beginPath();
      gCol.moveTo(cx - Math.cos(ang) * len * 0.5, cy - Math.sin(ang) * len * 0.5);
      gCol.lineTo(cx + Math.cos(ang) * len * 0.5, cy + Math.sin(ang) * len * 0.5);
      gCol.stroke();

      gBump.strokeStyle = 'rgba(40,40,40,0.32)';
      gBump.lineWidth = 1.0;
      gBump.beginPath();
      gBump.moveTo(cx - Math.cos(ang) * len * 0.5, cy - Math.sin(ang) * len * 0.5);
      gBump.lineTo(cx + Math.cos(ang) * len * 0.5, cy + Math.sin(ang) * len * 0.5);
      gBump.stroke();
    }
  }

  return {
    map: configureTexture(cCol, { srgb: true }),
    bumpMap: configureTexture(cBump, { srgb: false })
  };
}

/**
 * Cream-white architectural plaster wall texture (subtle tonal warmth & micro-plaster bump)
 */
function buildPlasterTextures() {
  const w = 512;
  const h = 512;
  const cCol = makeCanvas(w, h);
  const cBump = makeCanvas(w, h);
  const gCol = cCol.getContext('2d');
  const gBump = cBump.getContext('2d');
  const rand = mulberry32(991);

  gCol.fillStyle = '#efe9de';
  gCol.fillRect(0, 0, w, h);
  gBump.fillStyle = '#808080';
  gBump.fillRect(0, 0, w, h);

  // Soft cloudy trowel variation
  for (let i = 0; i < 140; i++) {
    const x = rand() * w;
    const y = rand() * h;
    const r = 24 + rand() * 86;
    const grad = gCol.createRadialGradient(x, y, 2, x, y, r);
    const warm = rand() > 0.5 ? 'rgba(255,250,242,0.06)' : 'rgba(205,194,178,0.055)';
    grad.addColorStop(0, warm);
    grad.addColorStop(1, 'rgba(239,233,222,0)');
    gCol.fillStyle = grad;
    gCol.fillRect(x - r, y - r, r * 2, r * 2);
  }

  // Fine mineral plaster speckle for bump
  const img = gBump.getImageData(0, 0, w, h);
  const d = img.data;
  for (let i = 0; i < d.length; i += 4) {
    const n = 122 + ((rand() * 14) | 0);
    d[i] = d[i + 1] = d[i + 2] = n;
    d[i + 3] = 255;
  }
  gBump.putImageData(img, 0, 0);

  return {
    map: configureTexture(cCol, { repeatX: 3, repeatY: 2, srgb: true }),
    bumpMap: configureTexture(cBump, { repeatX: 3, repeatY: 2, srgb: false })
  };
}

/**
 * Honed Light Travertine / Limestone (for kitchen counter & luxury bathroom)
 */
function buildTravertineTextures(withTiles = false) {
  const w = 512;
  const h = 512;
  const cCol = makeCanvas(w, h);
  const cBump = makeCanvas(w, h);
  const gCol = cCol.getContext('2d');
  const gBump = cBump.getContext('2d');
  const rand = mulberry32(withTiles ? 3307 : 3301);

  gCol.fillStyle = '#e7dfd2';
  gCol.fillRect(0, 0, w, h);
  gBump.fillStyle = '#888888';
  gBump.fillRect(0, 0, w, h);

  // Flowing mineral sedimentary veins
  for (let i = 0; i < 95; i++) {
    const y = rand() * h;
    const alpha = 0.06 + rand() * 0.14;
    const lighter = rand() > 0.48;
    gCol.strokeStyle = lighter ? `rgba(250,246,238,${alpha})` : `rgba(176,162,143,${alpha})`;
    gCol.lineWidth = 1.5 + rand() * 8;
    gCol.beginPath();
    const amp = 3 + rand() * 12;
    const freq = 0.006 + rand() * 0.012;
    const ph = rand() * Math.PI * 2;
    for (let x = 0; x <= w; x += 16) {
      const py = y + Math.sin(x * freq + ph) * amp;
      if (x === 0) gCol.moveTo(x, py);
      else gCol.lineTo(x, py);
    }
    gCol.stroke();
  }

  // Travertine pores
  for (let i = 0; i < 240; i++) {
    const x = rand() * w;
    const y = rand() * h;
    const lw = 3 + rand() * 14;
    gCol.fillStyle = 'rgba(155,140,122,0.16)';
    gCol.fillRect(x, y, lw, 1.5);
    gBump.fillStyle = 'rgba(65,65,65,0.28)';
    gBump.fillRect(x, y, lw, 1.5);
  }

  if (withTiles) {
    // Large-format hotel stone slabs (2x2 per tile)
    gCol.strokeStyle = 'rgba(148,138,125,0.55)';
    gCol.lineWidth = 2;
    gBump.strokeStyle = 'rgb(30,30,30)';
    gBump.lineWidth = 2.5;
    for (const pos of [0, 256]) {
      gCol.beginPath();
      gCol.moveTo(0, pos);
      gCol.lineTo(w, pos);
      gCol.moveTo(pos, 0);
      gCol.lineTo(pos, h);
      gCol.stroke();

      gBump.beginPath();
      gBump.moveTo(0, pos);
      gBump.lineTo(w, pos);
      gBump.moveTo(pos, 0);
      gBump.lineTo(pos, h);
      gBump.stroke();
    }
  }

  return {
    map: configureTexture(cCol, { srgb: true }),
    bumpMap: configureTexture(cBump, { srgb: false })
  };
}

/**
 * Woven Linen Fabric texture (sofa, cushions, bedding, rugs)
 */
function buildLinenTextures(baseHex = '#ddd4c5', weaveScale = 4) {
  const w = 256;
  const h = 256;
  const cCol = makeCanvas(w, h);
  const cBump = makeCanvas(w, h);
  const gCol = cCol.getContext('2d');
  const gBump = cBump.getContext('2d');
  const rand = mulberry32(7721);

  gCol.fillStyle = baseHex;
  gCol.fillRect(0, 0, w, h);
  gBump.fillStyle = '#808080';
  gBump.fillRect(0, 0, w, h);

  for (let y = 0; y < h; y += 3) {
    const shade = (rand() - 0.5) * 16;
    gCol.fillStyle = shade > 0 ? `rgba(255,252,245,${0.04 + rand() * 0.08})` : `rgba(85,72,58,${0.04 + rand() * 0.08})`;
    gCol.fillRect(0, y, w, 1.6);
    gBump.fillStyle = y % 6 === 0 ? 'rgba(175,175,175,0.45)' : 'rgba(90,90,90,0.45)';
    gBump.fillRect(0, y, w, 1.5);
  }
  for (let x = 0; x < w; x += 3) {
    const shade = (rand() - 0.5) * 16;
    gCol.fillStyle = shade > 0 ? `rgba(255,252,245,${0.04 + rand() * 0.08})` : `rgba(85,72,58,${0.04 + rand() * 0.08})`;
    gCol.fillRect(x, 0, 1.6, h);
    gBump.fillStyle = x % 6 === 0 ? 'rgba(165,165,165,0.38)' : 'rgba(95,95,95,0.38)';
    gBump.fillRect(x, 0, 1.5, h);
  }

  return {
    map: configureTexture(cCol, { repeatX: weaveScale, repeatY: weaveScale, srgb: true }),
    bumpMap: configureTexture(cBump, { repeatX: weaveScale, repeatY: weaveScale, srgb: false })
  };
}

/**
 * Brushed Brass directional streaks bump/roughness
 */
function buildBrushedMetalTexture() {
  const w = 256;
  const h = 256;
  const c = makeCanvas(w, h);
  const g = c.getContext('2d');
  const rand = mulberry32(5502);
  g.fillStyle = '#707070';
  g.fillRect(0, 0, w, h);
  for (let y = 0; y < h; y++) {
    const v = 90 + ((rand() * 70) | 0);
    g.fillStyle = `rgb(${v},${v},${v})`;
    g.fillRect(0, y, w, 1);
  }
  return configureTexture(c, { repeatX: 2, repeatY: 2, srgb: false });
}

/**
 * Gibson Les Paul Heritage Cherry Sunburst carved flame maple texture
 */
function buildSunburstTexture() {
  const w = 512;
  const h = 512;
  const c = makeCanvas(w, h);
  const g = c.getContext('2d');

  // Radial sunburst from warm golden-amber center to deep cherry-crimson rim
  const grad = g.createRadialGradient(w * 0.5, h * 0.54, w * 0.06, w * 0.5, h * 0.52, w * 0.54);
  grad.addColorStop(0.0, '#f4b542');
  grad.addColorStop(0.32, '#e28624');
  grad.addColorStop(0.62, '#b22f12');
  grad.addColorStop(0.84, '#5a0e09');
  grad.addColorStop(1.0, '#270505');
  g.fillStyle = grad;
  g.fillRect(0, 0, w, h);

  // Flame maple horizontal tiger stripes
  for (let y = 0; y < h; y += 3) {
    const wave = Math.sin(y * 0.22) * 0.5 + 0.5;
    g.fillStyle = wave > 0.5 ? `rgba(255,220,130,${0.09 * wave})` : `rgba(55,14,4,${0.12 * (1 - wave)})`;
    g.fillRect(0, y, w, 2);
  }
  return configureTexture(c, { srgb: true, wrap: THREE.ClampToEdgeWrapping });
}

/**
 * Spun bronze cymbal radial lathe groove texture
 */
function buildCymbalTexture() {
  const s = 512;
  const c = makeCanvas(s, s);
  const g = c.getContext('2d');
  const cx = s * 0.5;
  const cy = s * 0.5;
  g.fillStyle = '#d8b468';
  g.fillRect(0, 0, s, s);
  for (let r = 8; r < s * 0.5; r += 2) {
    const shade = Math.sin(r * 0.7) > 0 ? 'rgba(255,238,185,0.22)' : 'rgba(130,92,32,0.20)';
    g.strokeStyle = shade;
    g.lineWidth = 1.2;
    g.beginPath();
    g.arc(cx, cy, r, 0, Math.PI * 2);
    g.stroke();
  }
  // Anisotropic specular starburst highlight bake
  const rand = mulberry32(4141);
  for (let i = 0; i < 180; i++) {
    const ang = rand() * Math.PI * 2;
    const rad = 28 + rand() * (s * 0.44);
    g.fillStyle = 'rgba(110,78,28,0.14)';
    g.beginPath();
    g.arc(cx + Math.cos(ang) * rad, cy + Math.sin(ang) * rad, 2.5, 0, Math.PI * 2);
    g.fill();
  }
  return configureTexture(c, { srgb: true, wrap: THREE.ClampToEdgeWrapping });
}

/**
 * Acoustic Walnut Slat Panel over dark charcoal felt
 */
function buildAcousticPanelTextures() {
  const w = 512;
  const h = 512;
  const cCol = makeCanvas(w, h);
  const cBump = makeCanvas(w, h);
  const gCol = cCol.getContext('2d');
  const gBump = cBump.getContext('2d');

  // Dark charcoal acoustic felt backing
  gCol.fillStyle = '#232428';
  gCol.fillRect(0, 0, w, h);
  gBump.fillStyle = '#202020';
  gBump.fillRect(0, 0, w, h);

  const slats = 16;
  const pitch = w / slats;
  const slatW = pitch * 0.64;
  for (let i = 0; i < slats; i++) {
    const x = i * pitch + (pitch - slatW) * 0.5;
    gCol.fillStyle = i % 2 === 0 ? '#694730' : '#5e3f2a';
    gCol.fillRect(x, 0, slatW, h);
    gCol.fillStyle = 'rgba(220,175,130,0.14)';
    gCol.fillRect(x, 0, 2, h);
    gCol.fillStyle = 'rgba(20,12,6,0.35)';
    gCol.fillRect(x + slatW - 2, 0, 2, h);

    gBump.fillStyle = '#e8e8e8';
    gBump.fillRect(x, 0, slatW, h);
  }
  return {
    map: configureTexture(cCol, { repeatX: 1, repeatY: 1, srgb: true }),
    bumpMap: configureTexture(cBump, { repeatX: 1, repeatY: 1, srgb: false })
  };
}

/**
 * Detailed local ultrawide monitor desktop screen (DAW + Studio + Coastal Dusk Wallpaper)
 */
function buildMonitorScreenTexture() {
  const w = 1536;
  const h = 448;
  const c = makeCanvas(w, h);
  const g = c.getContext('2d');

  // Subtle twilight coastal wallpaper gradient
  const bg = g.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, '#0c1628');
  bg.addColorStop(0.55, '#172742');
  bg.addColorStop(1, '#2a2238');
  g.fillStyle = bg;
  g.fillRect(0, 0, w, h);

  // Subtle horizon glow in wallpaper
  const glow = g.createRadialGradient(w * 0.52, h * 0.52, 20, w * 0.52, h * 0.52, 420);
  glow.addColorStop(0, 'rgba(240,165,98,0.28)');
  glow.addColorStop(0.5, 'rgba(78,136,214,0.12)');
  glow.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = glow;
  g.fillRect(0, 0, w, h);

  // Left Window: Code / Synth Patch Editor
  const drawWin = (x, y, ww, wh, title) => {
    g.fillStyle = 'rgba(14, 18, 28, 0.88)';
    g.fillRect(x, y, ww, wh);
    g.strokeStyle = 'rgba(130, 175, 235, 0.24)';
    g.lineWidth = 1.5;
    g.strokeRect(x, y, ww, wh);
    g.fillStyle = 'rgba(28, 36, 52, 0.95)';
    g.fillRect(x, y, ww, 26);
    // Traffic light dots
    ['#e56b6f', '#e8b959', '#67c288'].forEach((col, idx) => {
      g.fillStyle = col;
      g.beginPath();
      g.arc(x + 14 + idx * 14, y + 13, 4, 0, Math.PI * 2);
      g.fill();
    });
    g.fillStyle = 'rgba(220, 232, 248, 0.78)';
    g.font = '12px Consolas, monospace';
    g.fillText(title, x + 64, y + 17);
  };

  // Window 1: Audio DAW (Center-Left)
  drawWin(38, 28, 690, 355, 'GoldCoast_Session.als — 118 BPM · 48kHz · Steinway D-274 + Les Paul');
  const trackColors = ['#4ea8de', '#e09f3e', '#e76f51', '#72b01d', '#9b72cf', '#48bfe3'];
  for (let t = 0; t < 6; t++) {
    const ty = 68 + t * 48;
    g.fillStyle = 'rgba(24,31,45,0.9)';
    g.fillRect(50, ty, 128, 40);
    g.fillStyle = trackColors[t];
    g.fillRect(50, ty, 5, 40);
    g.fillStyle = 'rgba(218,228,242,0.8)';
    g.font = '11px sans-serif';
    const names = ['Steinway D-274', 'Les Paul Lead', 'Jazz Bass DI', 'Room Drum OH', 'Ocean Ambience', 'Master Bus'];
    g.fillText(names[t], 62, ty + 24);

    // Clip waveform blocks
    for (let b = 0; b < 4; b++) {
      const bx = 192 + b * 130 + ((t * 23) % 35);
      const bw = 96 + ((t * 17 + b * 11) % 28);
      if (bx + bw > 715) continue;
      g.fillStyle = trackColors[t] + '33';
      g.fillRect(bx, ty + 3, bw, 34);
      g.strokeStyle = trackColors[t];
      g.lineWidth = 1;
      g.strokeRect(bx, ty + 3, bw, 34);
      g.beginPath();
      for (let wx = bx + 4; wx < bx + bw - 4; wx += 4) {
        const amp = Math.abs(Math.sin(wx * 0.14 + t * 2.1) * Math.cos(wx * 0.05 + b)) * 13;
        g.moveTo(wx, ty + 20 - amp);
        g.lineTo(wx, ty + 20 + amp);
      }
      g.stroke();
    }
  }
  // Playhead
  g.strokeStyle = '#ffd166';
  g.lineWidth = 2;
  g.beginPath();
  g.moveTo(418, 60);
  g.lineTo(418, 372);
  g.stroke();

  // Window 2: Spectrum Analyzer & EQ (Right-Center)
  drawWin(750, 28, 440, 225, 'Pro-Q Spectrum & Spatial Reverb');
  g.strokeStyle = 'rgba(92, 168, 255, 0.14)';
  for (let gx = 770; gx < 1175; gx += 40) {
    g.beginPath();
    g.moveTo(gx, 66);
    g.lineTo(gx, 236);
    g.stroke();
  }
  g.fillStyle = 'rgba(78, 195, 255, 0.22)';
  g.strokeStyle = '#62d6ff';
  g.lineWidth = 2;
  g.beginPath();
  g.moveTo(770, 234);
  for (let x = 770; x <= 1172; x += 6) {
    const t = (x - 770) / 402;
    const curve = Math.sin(t * Math.PI) * 70 + Math.sin(t * 14) * 18 + Math.cos(t * 27) * 8;
    g.lineTo(x, 228 - Math.max(8, curve));
  }
  g.lineTo(1172, 234);
  g.closePath();
  g.fill();
  g.stroke();

  // Window 3: Code / Coastal Telemetry (Far Right)
  drawWin(1210, 28, 290, 355, 'renderer.glsl — Shader Editor');
  const codeCols = ['#7cc6fe', '#c792ea', '#ecc48d', '#addb67', '#89ddff'];
  for (let l = 0; l < 18; l++) {
    const ly = 72 + l * 16;
    const indent = (l % 4) * 14;
    let cx = 1228 + indent;
    for (let tok = 0; tok < 3 + (l % 3); tok++) {
      const tw = 22 + ((l * 19 + tok * 31) % 44);
      if (cx + tw > 1485) break;
      g.fillStyle = codeCols[(l + tok) % codeCols.length];
      g.globalAlpha = 0.72;
      g.fillRect(cx, ly, tw, 6);
      cx += tw + 8;
    }
  }
  g.globalAlpha = 1;

  // Bottom-Center Mini Weather / Clock Widget
  drawWin(750, 268, 440, 115, 'Surfers Paradise · Level 50 Telemetry');
  g.fillStyle = '#f5d29c';
  g.font = 'bold 28px sans-serif';
  g.fillText('24°C  SW 12kt', 776, 336);
  g.fillStyle = 'rgba(180,210,245,0.8)';
  g.font = '14px sans-serif';
  g.fillText('Swell 1.2m · Tide Rising · Sunset 18:00', 776, 362);

  // Bottom Taskbar
  g.fillStyle = 'rgba(10, 14, 22, 0.92)';
  g.fillRect(0, h - 40, w, 40);
  for (let i = 0; i < 8; i++) {
    g.fillStyle = i === 2 ? '#62d6ff' : 'rgba(190,215,245,0.35)';
    g.fillRect(w * 0.5 - 120 + i * 32, h - 29, 18, 18);
  }

  return configureTexture(c, { srgb: true, wrap: THREE.ClampToEdgeWrapping });
}

/**
 * Contact Shadow soft rounded rectangle / oval texture
 */
function buildContactShadowTexture() {
  const s = 256;
  const c = makeCanvas(s, s);
  const g = c.getContext('2d');
  const grad = g.createRadialGradient(s * 0.5, s * 0.5, s * 0.12, s * 0.5, s * 0.5, s * 0.48);
  grad.addColorStop(0, 'rgba(14, 11, 8, 0.92)');
  grad.addColorStop(0.55, 'rgba(14, 11, 8, 0.52)');
  grad.addColorStop(1, 'rgba(14, 11, 8, 0.0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, s, s);
  return configureTexture(c, { srgb: true, wrap: THREE.ClampToEdgeWrapping });
}

/**
 * Woven Area Rug Texture (living room & bedroom)
 */
function buildRugTexture(primary = '#d8cec0', accent = '#b8aa96', dark = false) {
  const s = 512;
  const c = makeCanvas(s, s);
  const g = c.getContext('2d');
  const rand = mulberry32(dark ? 6061 : 6067);

  g.fillStyle = primary;
  g.fillRect(0, 0, s, s);

  for (let y = 0; y < s; y += 3) {
    g.fillStyle = y % 6 === 0 ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.07)';
    g.fillRect(0, y, s, 1.5);
  }
  for (let x = 0; x < s; x += 4) {
    g.fillStyle = rand() > 0.5 ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.05)';
    g.fillRect(x, 0, 2, s);
  }

  // Subtle architectural border lines
  g.strokeStyle = accent;
  g.lineWidth = 10;
  g.strokeRect(24, 24, s - 48, s - 48);
  g.lineWidth = 2;
  g.strokeRect(42, 42, s - 84, s - 84);

  return configureTexture(c, { srgb: true, wrap: THREE.ClampToEdgeWrapping });
}

/**
 * Sheet Music texture for the Steinway D-274 music desk
 */
function buildSheetMusicTexture() {
  const w = 512;
  const h = 384;
  const c = makeCanvas(w, h);
  const g = c.getContext('2d');
  g.fillStyle = '#f5efe2';
  g.fillRect(0, 0, w, h);
  // Center spine shadow
  const spine = g.createLinearGradient(w * 0.46, 0, w * 0.54, 0);
  spine.addColorStop(0, 'rgba(0,0,0,0)');
  spine.addColorStop(0.5, 'rgba(60,48,35,0.22)');
  spine.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = spine;
  g.fillRect(w * 0.45, 0, w * 0.1, h);

  const rand = mulberry32(8888);
  for (const pageX of [28, 282]) {
    for (let st = 0; st < 6; st++) {
      const sy = 44 + st * 52;
      g.strokeStyle = 'rgba(42,38,34,0.55)';
      g.lineWidth = 1;
      for (let ln = 0; ln < 5; ln++) {
        g.beginPath();
        g.moveTo(pageX, sy + ln * 5);
        g.lineTo(pageX + 200, sy + ln * 5);
        g.stroke();
      }
      // Notes
      g.fillStyle = '#22201d';
      for (let n = 0; n < 14; n++) {
        const nx = pageX + 12 + n * 13.5;
        const ny = sy + ((rand() * 24) | 0);
        g.beginPath();
        g.ellipse(nx, ny, 3.2, 2.2, -0.3, 0, Math.PI * 2);
        g.fill();
        g.fillRect(nx + 2.5, ny - 14, 1, 14);
      }
    }
  }
  return configureTexture(c, { srgb: true, wrap: THREE.ClampToEdgeWrapping });
}

/**
 * Master Material Library (all local procedural PBR textures, zero external requests)
 */
export function createMaterialLibrary() {
  const oak = buildOakFloorTextures();
  const walnut = buildWalnutTextures(813, false);
  const cuttingBoardTex = buildWalnutTextures(899, true);
  const plaster = buildPlasterTextures();
  const travertineSlab = buildTravertineTextures(false);
  const travertineTile = buildTravertineTextures(true);
  const linenWarm = buildLinenTextures('#dfd6c8', 5);
  const linenIvory = buildLinenTextures('#ebe5da', 4);
  const linenTaupe = buildLinenTextures('#b7a995', 4);
  const linenCharcoal = buildLinenTextures('#4a4946', 4);
  const brushedBump = buildBrushedMetalTexture();
  const sunburst = buildSunburstTexture();
  const cymbalTex = buildCymbalTexture();
  const acoustic = buildAcousticPanelTextures();
  const monitorTex = buildMonitorScreenTexture();
  const contactShadowTex = buildContactShadowTexture();
  const rugLivingTex = buildRugTexture('#dbd1c2', '#bca990', false);
  const rugBedTex = buildRugTexture('#e3dbd0', '#c7baa8', false);
  const rugDrumTex = buildRugTexture('#2e2f33', '#494744', true);
  const sheetMusicTex = buildSheetMusicTexture();

  // Floor oak texture scaled for 1m UVs (tile roughly every 2.2m)
  const oakFloorMap = oak.map.clone();
  oakFloorMap.needsUpdate = true;
  oakFloorMap.repeat.set(0.42, 0.42);
  const oakFloorRough = oak.roughnessMap.clone();
  oakFloorRough.needsUpdate = true;
  oakFloorRough.repeat.set(0.42, 0.42);
  const oakFloorBump = oak.bumpMap.clone();
  oakFloorBump.needsUpdate = true;
  oakFloorBump.repeat.set(0.42, 0.42);

  const mats = {
    textures: {
      contactShadowTex,
      monitorTex,
      sheetMusicTex
    },

    oakFloor: new THREE.MeshStandardMaterial({
      map: oakFloorMap,
      roughnessMap: oakFloorRough,
      bumpMap: oakFloorBump,
      bumpScale: 0.008,
      roughness: 0.92, // multiplied by roughnessMap (~0.42 -> ~0.39 satin oak)
      metalness: 0.02
    }),

    oakTrim: new THREE.MeshStandardMaterial({
      map: oak.map,
      roughnessMap: oak.roughnessMap,
      bumpMap: oak.bumpMap,
      bumpScale: 0.005,
      roughness: 0.88,
      metalness: 0.02
    }),

    wallPlaster: new THREE.MeshStandardMaterial({
      map: plaster.map,
      bumpMap: plaster.bumpMap,
      bumpScale: 0.004,
      roughness: 0.91,
      metalness: 0.0
    }),

    ceilingPlaster: new THREE.MeshStandardMaterial({
      color: 0xf4efe6,
      bumpMap: plaster.bumpMap,
      bumpScale: 0.003,
      roughness: 0.94,
      metalness: 0.0
    }),

    walnut: new THREE.MeshStandardMaterial({
      map: walnut.map,
      bumpMap: walnut.bumpMap,
      bumpScale: 0.006,
      roughness: 0.42,
      metalness: 0.03
    }),

    walnutMatte: new THREE.MeshStandardMaterial({
      map: walnut.map,
      bumpMap: walnut.bumpMap,
      bumpScale: 0.005,
      roughness: 0.56,
      metalness: 0.02
    }),

    cuttingBoard: new THREE.MeshStandardMaterial({
      map: cuttingBoardTex.map,
      bumpMap: cuttingBoardTex.bumpMap,
      bumpScale: 0.01,
      roughness: 0.62,
      metalness: 0.01
    }),

    brushedBrass: new THREE.MeshStandardMaterial({
      color: 0xd6b06c,
      bumpMap: brushedBump,
      bumpScale: 0.003,
      roughness: 0.25,
      metalness: 0.92
    }),

    chrome: new THREE.MeshStandardMaterial({
      color: 0xe6e8ec,
      roughness: 0.12,
      metalness: 0.96
    }),

    brushedSteel: new THREE.MeshStandardMaterial({
      color: 0xb9bec5,
      bumpMap: brushedBump,
      bumpScale: 0.0025,
      roughness: 0.30,
      metalness: 0.88
    }),

    darkBronzeFrame: new THREE.MeshStandardMaterial({
      color: 0x262422,
      roughness: 0.34,
      metalness: 0.72
    }),

    matteBlackMetal: new THREE.MeshStandardMaterial({
      color: 0x1b1c1f,
      roughness: 0.42,
      metalness: 0.55
    }),

    // Honed light stone for counters & vanity
    stoneCounter: new THREE.MeshStandardMaterial({
      map: travertineSlab.map,
      bumpMap: travertineSlab.bumpMap,
      bumpScale: 0.003,
      roughness: 0.30,
      metalness: 0.02
    }),

    // Travertine stone tile for bathroom walls & floor
    bathStoneTile: new THREE.MeshStandardMaterial({
      map: travertineTile.map,
      bumpMap: travertineTile.bumpMap,
      bumpScale: 0.006,
      roughness: 0.44,
      metalness: 0.02
    }),

    // Vitreous ceramic glaze for oversized freestanding bathtub
    tubCeramic: new THREE.MeshPhysicalMaterial({
      color: 0xfbf9f5,
      roughness: 0.08,
      metalness: 0.0,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      reflectivity: 0.92
    }),

    // Bathroom interior crystal clear architectural glass wall (fast crisp Standard PBR — zero clearcoat overdraw lag!)
    bathGlass: new THREE.MeshStandardMaterial({
      color: 0xeef7f6,
      roughness: 0.04,
      metalness: 0.14,
      transparent: true,
      opacity: 0.20,
      envMapIntensity: 1.35,
      depthWrite: false,
      side: THREE.DoubleSide
    }),

    // Polished green-tinted beveled edge of low-iron architectural glass (distinct edge specular!)
    glassEdge: new THREE.MeshStandardMaterial({
      color: 0x7cb8ad,
      roughness: 0.06,
      metalness: 0.22,
      transparent: true,
      opacity: 0.74,
      envMapIntensity: 1.4
    }),

    // Calm shimmering spa bath water (distinct reflection from glass & ceramic!)
    bathWater: new THREE.MeshPhysicalMaterial({
      color: 0x8ecbc7,
      roughness: 0.025,
      metalness: 0.04,
      transparent: true,
      opacity: 0.78,
      clearcoat: 1.0,
      clearcoatRoughness: 0.02,
      reflectivity: 1.0,
      bumpMap: plaster.bumpMap,
      bumpScale: 0.0025
    }),

    mirror: new THREE.MeshStandardMaterial({
      color: 0xdce2e6,
      roughness: 0.03,
      metalness: 0.98
    }),

    linenSofa: new THREE.MeshStandardMaterial({
      map: linenWarm.map,
      bumpMap: linenWarm.bumpMap,
      bumpScale: 0.009,
      roughness: 0.92,
      metalness: 0.0
    }),

    linenIvory: new THREE.MeshStandardMaterial({
      map: linenIvory.map,
      bumpMap: linenIvory.bumpMap,
      bumpScale: 0.008,
      roughness: 0.90,
      metalness: 0.0
    }),

    linenTaupe: new THREE.MeshStandardMaterial({
      map: linenTaupe.map,
      bumpMap: linenTaupe.bumpMap,
      bumpScale: 0.008,
      roughness: 0.92,
      metalness: 0.0
    }),

    linenAccentRust: new THREE.MeshStandardMaterial({
      color: 0xa6694a,
      bumpMap: linenWarm.bumpMap,
      bumpScale: 0.009,
      roughness: 0.91,
      metalness: 0.0
    }),

    linenCharcoal: new THREE.MeshStandardMaterial({
      map: linenCharcoal.map,
      bumpMap: linenCharcoal.bumpMap,
      bumpScale: 0.009,
      roughness: 0.93,
      metalness: 0.0
    }),

    darkLeather: new THREE.MeshStandardMaterial({
      color: 0x1d1b1a,
      bumpMap: plaster.bumpMap,
      bumpScale: 0.004,
      roughness: 0.36,
      metalness: 0.05
    }),

    rugLiving: new THREE.MeshStandardMaterial({
      map: rugLivingTex,
      bumpMap: linenWarm.bumpMap,
      bumpScale: 0.012,
      roughness: 0.96,
      metalness: 0.0
    }),

    rugBed: new THREE.MeshStandardMaterial({
      map: rugBedTex,
      bumpMap: linenIvory.bumpMap,
      bumpScale: 0.012,
      roughness: 0.96,
      metalness: 0.0
    }),

    rugDrum: new THREE.MeshStandardMaterial({
      map: rugDrumTex,
      bumpMap: linenCharcoal.bumpMap,
      bumpScale: 0.012,
      roughness: 0.96,
      metalness: 0.0
    }),

    // Steinway D-274 Gloss Black Concert Polyester Lacquer (deep mirror jet-black catching crisp West window highlight!)
    pianoBlackLacquer: new THREE.MeshPhysicalMaterial({
      color: 0x030305,
      roughness: 0.032,
      metalness: 0.01,
      clearcoat: 1.0,
      clearcoatRoughness: 0.014,
      reflectivity: 1.0,
      envMapIntensity: 0.72
    }),

    pianoGoldHarp: new THREE.MeshStandardMaterial({
      color: 0xc89e4e,
      bumpMap: plaster.bumpMap,
      bumpScale: 0.002,
      roughness: 0.28,
      metalness: 0.88
    }),

    pianoWhiteKey: new THREE.MeshStandardMaterial({
      color: 0xfaf7f0,
      roughness: 0.14,
      metalness: 0.04
    }),

    pianoBlackKey: new THREE.MeshStandardMaterial({
      color: 0x161618,
      roughness: 0.36,
      metalness: 0.02
    }),

    pianoRedFelt: new THREE.MeshStandardMaterial({
      color: 0x7a161c,
      roughness: 0.95,
      metalness: 0.0
    }),

    pianoSoundboard: new THREE.MeshStandardMaterial({
      color: 0xd9a760,
      map: oak.map,
      roughness: 0.36,
      metalness: 0.02
    }),

    sheetMusic: new THREE.MeshStandardMaterial({
      map: sheetMusicTex,
      roughness: 0.86,
      metalness: 0.0
    }),

    // Gibson Les Paul Sunburst (glossy clearcoat feel via crisp low-roughness Standard PBR)
    lesPaulSunburst: new THREE.MeshStandardMaterial({
      map: sunburst,
      roughness: 0.11,
      metalness: 0.12
    }),

    mahogany: new THREE.MeshStandardMaterial({
      color: 0x4b1d12,
      roughness: 0.22,
      metalness: 0.06
    }),

    rosewood: new THREE.MeshStandardMaterial({
      color: 0x3b2218,
      map: walnut.map,
      roughness: 0.62,
      metalness: 0.02
    }),

    bassBody: new THREE.MeshStandardMaterial({
      color: 0x1d354d,
      roughness: 0.14,
      metalness: 0.28
    }),

    drumShell: new THREE.MeshStandardMaterial({
      color: 0x5c2b18,
      map: walnut.map,
      roughness: 0.16,
      metalness: 0.10
    }),

    drumHead: new THREE.MeshStandardMaterial({
      color: 0xedeae3,
      roughness: 0.68,
      metalness: 0.0
    }),

    drumHeadFront: new THREE.MeshStandardMaterial({
      color: 0x18181b,
      roughness: 0.22,
      metalness: 0.04
    }),

    cymbalBronze: new THREE.MeshStandardMaterial({
      map: cymbalTex,
      roughness: 0.20,
      metalness: 0.94,
      side: THREE.DoubleSide
    }),

    acousticPanel: new THREE.MeshStandardMaterial({
      map: acoustic.map,
      bumpMap: acoustic.bumpMap,
      bumpScale: 0.022,
      roughness: 0.72,
      metalness: 0.02
    }),

    // Emissive warm 2700-3000K fixtures
    emissiveWarmShade: new THREE.MeshStandardMaterial({
      color: 0xefe3ce,
      emissive: 0xffc684,
      emissiveIntensity: 1.1,
      roughness: 0.85
    }),

    emissiveWarmStrip: new THREE.MeshStandardMaterial({
      color: 0xfff0d4,
      emissive: 0xffc882,
      emissiveIntensity: 2.2,
      roughness: 0.2
    }),

    // Monitor glowing screen (cool desktop glow)
    monitorScreen: new THREE.MeshStandardMaterial({
      map: monitorTex,
      emissiveMap: monitorTex,
      emissive: new THREE.Color(0xdbeeff),
      emissiveIntensity: 1.25,
      roughness: 0.18,
      metalness: 0.05
    }),

    tvScreen: new THREE.MeshStandardMaterial({
      color: 0x0a0b0e,
      roughness: 0.08,
      metalness: 0.18
    }),

    plantLeaf: new THREE.MeshStandardMaterial({
      color: 0x3b5836,
      roughness: 0.62,
      metalness: 0.0,
      side: THREE.DoubleSide
    })
  };

  return mats;
}
