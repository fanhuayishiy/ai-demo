import * as THREE from 'three';
import { MBP } from '../config/geometry';
import { MacBookMaterialLibrary } from './materials';
import { createRoundedRectShape } from './chassisBuilder';

interface KeySpec {
  code: string;
  label?: string;
  subLabel?: string;
  icon?:
    | 'bright-down'
    | 'bright-up'
    | 'mission'
    | 'spotlight'
    | 'dictation'
    | 'focus'
    | 'rewind'
    | 'play'
    | 'ff'
    | 'mute'
    | 'vol-down'
    | 'vol-up'
    | 'globe'
    | 'touch-id'
    | 'arrow-up'
    | 'arrow-down'
    | 'arrow-left'
    | 'arrow-right';
  topRight?: string;
  topLeft?: string;
  align?: 'center' | 'bl' | 'br';
  wUnits: number; // width in standard 1u units
  row: number;
  xUnits: number; // left edge in units
  halfHeight?: 'top' | 'bottom';
}

/**
 * Exact 78-key US ANSI Magic Keyboard layout for 2024 16-inch MacBook Pro (verified from R7).
 * Total row width = 14.5 units across all 6 rows.
 */
function buildKeyLayout(): KeySpec[] {
  const keys: KeySpec[] = [];

  const pushRow = (
    row: number,
    defs: Omit<KeySpec, 'row' | 'xUnits'>[]
  ) => {
    let cursor = 0;
    for (const d of defs) {
      keys.push({ ...d, row, xUnits: cursor });
      cursor += d.wUnits;
    }
  };

  // Row 0: Full-height Function row (14 keys = 14.5u)
  pushRow(0, [
    { code: 'Escape', label: 'esc', align: 'bl', wUnits: 1.5 },
    { code: 'F1', label: 'F1', icon: 'bright-down', wUnits: 1 },
    { code: 'F2', label: 'F2', icon: 'bright-up', wUnits: 1 },
    { code: 'F3', label: 'F3', icon: 'mission', wUnits: 1 },
    { code: 'F4', label: 'F4', icon: 'spotlight', wUnits: 1 },
    { code: 'F5', label: 'F5', icon: 'dictation', wUnits: 1 },
    { code: 'F6', label: 'F6', icon: 'focus', wUnits: 1 },
    { code: 'F7', label: 'F7', icon: 'rewind', wUnits: 1 },
    { code: 'F8', label: 'F8', icon: 'play', wUnits: 1 },
    { code: 'F9', label: 'F9', icon: 'ff', wUnits: 1 },
    { code: 'F10', label: 'F10', icon: 'mute', wUnits: 1 },
    { code: 'F11', label: 'F11', icon: 'vol-down', wUnits: 1 },
    { code: 'F12', label: 'F12', icon: 'vol-up', wUnits: 1 },
    { code: 'TouchID', icon: 'touch-id', wUnits: 1 },
  ]);

  // Row 1: Number row (14 keys = 14.5u)
  pushRow(1, [
    { code: 'Backquote', label: '`', subLabel: '~', wUnits: 1 },
    { code: 'Digit1', label: '1', subLabel: '!', wUnits: 1 },
    { code: 'Digit2', label: '2', subLabel: '@', wUnits: 1 },
    { code: 'Digit3', label: '3', subLabel: '#', wUnits: 1 },
    { code: 'Digit4', label: '4', subLabel: '$', wUnits: 1 },
    { code: 'Digit5', label: '5', subLabel: '%', wUnits: 1 },
    { code: 'Digit6', label: '6', subLabel: '^', wUnits: 1 },
    { code: 'Digit7', label: '7', subLabel: '&', wUnits: 1 },
    { code: 'Digit8', label: '8', subLabel: '*', wUnits: 1 },
    { code: 'Digit9', label: '9', subLabel: '(', wUnits: 1 },
    { code: 'Digit0', label: '0', subLabel: ')', wUnits: 1 },
    { code: 'Minus', label: '-', subLabel: '_', wUnits: 1 },
    { code: 'Equal', label: '=', subLabel: '+', wUnits: 1 },
    { code: 'Backspace', label: 'delete', align: 'br', wUnits: 1.5 },
  ]);

  // Row 2: QWERTY row (14 keys = 14.5u)
  pushRow(2, [
    { code: 'Tab', label: 'tab', align: 'bl', wUnits: 1.5 },
    { code: 'KeyQ', label: 'Q', wUnits: 1 },
    { code: 'KeyW', label: 'W', wUnits: 1 },
    { code: 'KeyE', label: 'E', wUnits: 1 },
    { code: 'KeyR', label: 'R', wUnits: 1 },
    { code: 'KeyT', label: 'T', wUnits: 1 },
    { code: 'KeyY', label: 'Y', wUnits: 1 },
    { code: 'KeyU', label: 'U', wUnits: 1 },
    { code: 'KeyI', label: 'I', wUnits: 1 },
    { code: 'KeyO', label: 'O', wUnits: 1 },
    { code: 'KeyP', label: 'P', wUnits: 1 },
    { code: 'BracketLeft', label: '[', subLabel: '{', wUnits: 1 },
    { code: 'BracketRight', label: ']', subLabel: '}', wUnits: 1 },
    { code: 'Backslash', label: '\\', subLabel: '|', wUnits: 1 },
  ]);

  // Row 3: ASDF row (13 keys = 14.5u)
  pushRow(3, [
    { code: 'CapsLock', label: 'caps lock', align: 'bl', wUnits: 1.75 },
    { code: 'KeyA', label: 'A', wUnits: 1 },
    { code: 'KeyS', label: 'S', wUnits: 1 },
    { code: 'KeyD', label: 'D', wUnits: 1 },
    { code: 'KeyF', label: 'F', wUnits: 1 },
    { code: 'KeyG', label: 'G', wUnits: 1 },
    { code: 'KeyH', label: 'H', wUnits: 1 },
    { code: 'KeyJ', label: 'J', wUnits: 1 },
    { code: 'KeyK', label: 'K', wUnits: 1 },
    { code: 'KeyL', label: 'L', wUnits: 1 },
    { code: 'Semicolon', label: ';', subLabel: ':', wUnits: 1 },
    { code: 'Quote', label: "'", subLabel: '"', wUnits: 1 },
    { code: 'Enter', label: 'return', align: 'br', wUnits: 1.75 },
  ]);

  // Row 4: ZXCV row (12 keys = 14.5u)
  pushRow(4, [
    { code: 'ShiftLeft', label: 'shift', align: 'bl', wUnits: 2.25 },
    { code: 'KeyZ', label: 'Z', wUnits: 1 },
    { code: 'KeyX', label: 'X', wUnits: 1 },
    { code: 'KeyC', label: 'C', wUnits: 1 },
    { code: 'KeyV', label: 'V', wUnits: 1 },
    { code: 'KeyB', label: 'B', wUnits: 1 },
    { code: 'KeyN', label: 'N', wUnits: 1 },
    { code: 'KeyM', label: 'M', wUnits: 1 },
    { code: 'Comma', label: ',', subLabel: '<', wUnits: 1 },
    { code: 'Period', label: '.', subLabel: '>', wUnits: 1 },
    { code: 'Slash', label: '/', subLabel: '?', wUnits: 1 },
    { code: 'ShiftRight', label: 'shift', align: 'br', wUnits: 2.25 },
  ]);

  // Row 5: Bottom modifier row + Spacebar + Inverted-T Arrows (11 keys = 14.5u)
  // 1 + 1 + 1 + 1.25 + 5.0 + 1.25 + 1 = 11.5u, plus 3.0u inverted-T arrow block = 14.5u!
  pushRow(5, [
    { code: 'Fn', topRight: 'fn', icon: 'globe', wUnits: 1 },
    { code: 'ControlLeft', label: 'control', topRight: '⌃', wUnits: 1 },
    { code: 'AltLeft', label: 'option', topRight: '⌥', wUnits: 1 },
    { code: 'MetaLeft', label: 'command', topRight: '⌘', wUnits: 1.25 },
    { code: 'Space', wUnits: 5.0 },
    { code: 'MetaRight', label: 'command', topLeft: '⌘', wUnits: 1.25 },
    { code: 'AltRight', label: 'option', topLeft: '⌥', wUnits: 1 },
  ]);
  // Inverted-T arrows occupy X in [11.5, 14.5]
  keys.push({ code: 'ArrowLeft', icon: 'arrow-left', wUnits: 1, row: 5, xUnits: 11.5, halfHeight: 'bottom' });
  keys.push({ code: 'ArrowUp', icon: 'arrow-up', wUnits: 1, row: 5, xUnits: 12.5, halfHeight: 'top' });
  keys.push({ code: 'ArrowDown', icon: 'arrow-down', wUnits: 1, row: 5, xUnits: 12.5, halfHeight: 'bottom' });
  keys.push({ code: 'ArrowRight', icon: 'arrow-right', wUnits: 1, row: 5, xUnits: 13.5, halfHeight: 'bottom' });

  return keys;
}

/** Draw crisp vector icons for Apple MacBook Pro function keys & Globe/Arrows */
function drawKeyIcon(
  ctx: CanvasRenderingContext2D,
  icon: NonNullable<KeySpec['icon']>,
  cx: number,
  cy: number,
  size: number,
  color: string
): void {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = Math.max(1.8, size * 0.095);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  switch (icon) {
    case 'bright-down':
    case 'bright-up': {
      const r = icon === 'bright-up' ? size * 0.25 : size * 0.2;
      const rayOut = icon === 'bright-up' ? size * 0.52 : size * 0.4;
      const rayIn = r + size * 0.1;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.stroke();
      for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI) / 4;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(a) * rayIn, cy + Math.sin(a) * rayIn);
        ctx.lineTo(cx + Math.cos(a) * rayOut, cy + Math.sin(a) * rayOut);
        ctx.stroke();
      }
      break;
    }
    case 'mission': {
      // Three miniature stacked desktop rectangles
      ctx.strokeRect(cx - size * 0.44, cy - size * 0.3, size * 0.36, size * 0.28);
      ctx.strokeRect(cx + size * 0.08, cy - size * 0.3, size * 0.36, size * 0.22);
      ctx.strokeRect(cx - size * 0.16, cy + size * 0.08, size * 0.42, size * 0.24);
      break;
    }
    case 'spotlight': {
      const r = size * 0.28;
      ctx.beginPath();
      ctx.arc(cx - size * 0.07, cy - size * 0.07, r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(cx + size * 0.14, cy + size * 0.14);
      ctx.lineTo(cx + size * 0.38, cy + size * 0.38);
      ctx.stroke();
      break;
    }
    case 'dictation': {
      // Minimal microphone glyph
      ctx.beginPath();
      ctx.roundRect(cx - size * 0.14, cy - size * 0.38, size * 0.28, size * 0.44, size * 0.14);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx, cy - size * 0.04, size * 0.28, 0.15 * Math.PI, 0.85 * Math.PI);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(cx, cy + size * 0.24);
      ctx.lineTo(cx, cy + size * 0.4);
      ctx.moveTo(cx - size * 0.18, cy + size * 0.4);
      ctx.lineTo(cx + size * 0.18, cy + size * 0.4);
      ctx.stroke();
      break;
    }
    case 'focus': {
      // Crescent moon
      ctx.beginPath();
      ctx.arc(cx, cy, size * 0.34, 0.35 * Math.PI, 1.75 * Math.PI, false);
      ctx.quadraticCurveTo(cx - size * 0.05, cy, cx + size * 0.16, cy + size * 0.3);
      ctx.closePath();
      ctx.stroke();
      break;
    }
    case 'rewind': {
      const tri = (ox: number) => {
        ctx.beginPath();
        ctx.moveTo(cx + ox, cy - size * 0.24);
        ctx.lineTo(cx + ox - size * 0.34, cy);
        ctx.lineTo(cx + ox, cy + size * 0.24);
        ctx.closePath();
        ctx.stroke();
      };
      tri(0);
      tri(size * 0.36);
      break;
    }
    case 'ff': {
      const tri = (ox: number) => {
        ctx.beginPath();
        ctx.moveTo(cx + ox, cy - size * 0.24);
        ctx.lineTo(cx + ox + size * 0.34, cy);
        ctx.lineTo(cx + ox, cy + size * 0.24);
        ctx.closePath();
        ctx.stroke();
      };
      tri(-size * 0.36);
      tri(0);
      break;
    }
    case 'play': {
      ctx.beginPath();
      ctx.moveTo(cx - size * 0.36, cy - size * 0.24);
      ctx.lineTo(cx - size * 0.04, cy);
      ctx.lineTo(cx - size * 0.36, cy + size * 0.24);
      ctx.closePath();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(cx + size * 0.14, cy - size * 0.23);
      ctx.lineTo(cx + size * 0.14, cy + size * 0.23);
      ctx.moveTo(cx + size * 0.32, cy - size * 0.23);
      ctx.lineTo(cx + size * 0.32, cy + size * 0.23);
      ctx.stroke();
      break;
    }
    case 'mute':
    case 'vol-down':
    case 'vol-up': {
      const ox = icon === 'mute' ? 0 : -size * 0.14;
      ctx.beginPath();
      ctx.moveTo(cx + ox - size * 0.24, cy - size * 0.12);
      ctx.lineTo(cx + ox - size * 0.08, cy - size * 0.12);
      ctx.lineTo(cx + ox + size * 0.1, cy - size * 0.28);
      ctx.lineTo(cx + ox + size * 0.1, cy + size * 0.28);
      ctx.lineTo(cx + ox - size * 0.08, cy + size * 0.12);
      ctx.lineTo(cx + ox - size * 0.24, cy + size * 0.12);
      ctx.closePath();
      ctx.stroke();
      if (icon === 'vol-down' || icon === 'vol-up') {
        ctx.beginPath();
        ctx.arc(cx + ox + size * 0.14, cy, size * 0.18, -0.35 * Math.PI, 0.35 * Math.PI);
        ctx.stroke();
      }
      if (icon === 'vol-up') {
        ctx.beginPath();
        ctx.arc(cx + ox + size * 0.14, cy, size * 0.34, -0.35 * Math.PI, 0.35 * Math.PI);
        ctx.stroke();
      }
      break;
    }
    case 'globe': {
      const r = size * 0.34;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(cx, cy, r * 0.48, r, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(cx - r, cy);
      ctx.lineTo(cx + r, cy);
      ctx.stroke();
      break;
    }
    case 'arrow-up':
    case 'arrow-down':
    case 'arrow-left':
    case 'arrow-right': {
      const s = size * 0.24;
      ctx.beginPath();
      if (icon === 'arrow-up') {
        ctx.moveTo(cx, cy - s * 0.7);
        ctx.lineTo(cx + s, cy + s * 0.65);
        ctx.lineTo(cx - s, cy + s * 0.65);
      } else if (icon === 'arrow-down') {
        ctx.moveTo(cx, cy + s * 0.7);
        ctx.lineTo(cx + s, cy - s * 0.65);
        ctx.lineTo(cx - s, cy - s * 0.65);
      } else if (icon === 'arrow-left') {
        ctx.moveTo(cx - s * 0.75, cy);
        ctx.lineTo(cx + s * 0.6, cy - s * 0.85);
        ctx.lineTo(cx + s * 0.6, cy + s * 0.85);
      } else {
        ctx.moveTo(cx + s * 0.75, cy);
        ctx.lineTo(cx - s * 0.6, cy - s * 0.85);
        ctx.lineTo(cx - s * 0.6, cy + s * 0.85);
      }
      ctx.closePath();
      ctx.fill();
      break;
    }
    case 'touch-id':
      break;
  }
  ctx.restore();
}

/**
 * Render crisp procedural keyboard legend + backlight emissive atlas for all 78 keys.
 * Layout coordinates match physical unit coordinates (14.5u x 6 rows).
 */
function createKeyboardAtlas(keys: KeySpec[]): {
  albedoMap: THREE.CanvasTexture;
  emissiveMap: THREE.CanvasTexture;
} {
  const W = 2048;
  const H = 864;

  const cAlbedo = document.createElement('canvas');
  cAlbedo.width = W;
  cAlbedo.height = H;
  const ctxA = cAlbedo.getContext('2d')!;

  const cEmis = document.createElement('canvas');
  cEmis.width = W;
  cEmis.height = H;
  const ctxE = cEmis.getContext('2d')!;

  ctxA.fillStyle = '#17181c';
  ctxA.fillRect(0, 0, W, H);
  ctxE.fillStyle = '#000000';
  ctxE.fillRect(0, 0, W, H);

  const unitPx = W / 14.5;
  const rowPx = H / 6;
  const fontStack = '-apple-system, BlinkMacSystemFont, "SF Pro Text", "Helvetica Neue", Arial, sans-serif';

  const drawKeyOn = (ctx: CanvasRenderingContext2D, key: KeySpec, inkColor: string, isEmissive: boolean) => {
    const x = key.xUnits * unitPx;
    const w = key.wUnits * unitPx;
    let y = key.row * rowPx;
    let h = rowPx;
    if (key.halfHeight === 'top') {
      h = rowPx * 0.48;
    } else if (key.halfHeight === 'bottom') {
      y += rowPx * 0.52;
      h = rowPx * 0.48;
    }

    const pad = 7;
    const kx = x + pad;
    const ky = y + pad;
    const kw = w - pad * 2;
    const kh = h - pad * 2;

    if (!isEmissive) {
      // Subtle matte keycap surface shading
      ctx.fillStyle = '#191b1f';
      ctx.beginPath();
      ctx.roundRect(kx, ky, kw, kh, 10);
      ctx.fill();
    } else {
      // Subtle warm-white edge bleed around keycap perimeter (authentic MacBook scissor backlight)
      if (key.code !== 'TouchID') {
        ctx.strokeStyle = 'rgba(235, 242, 255, 0.22)';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.roundRect(kx + 1, ky + 1, kw - 2, kh - 2, 10);
        ctx.stroke();
      }
    }

    ctx.fillStyle = inkColor;
    ctx.strokeStyle = inkColor;

    // Function row icons + bottom F1..F12 labels
    if (key.row === 0 && key.icon && key.icon !== 'touch-id') {
      drawKeyIcon(ctx, key.icon, kx + kw * 0.5, ky + kh * 0.42, Math.min(kw, kh) * 0.42, inkColor);
      if (key.label) {
        ctx.font = `500 ${Math.round(kh * 0.16)}px ${fontStack}`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'bottom';
        ctx.fillText(key.label, kx + kw * 0.5, ky + kh - 12);
      }
      return;
    }

    // Fn + Globe key
    if (key.code === 'Fn') {
      ctx.font = `500 ${Math.round(kh * 0.18)}px ${fontStack}`;
      ctx.textAlign = 'right';
      ctx.textBaseline = 'top';
      ctx.fillText('fn', kx + kw - 14, ky + 13);
      drawKeyIcon(ctx, 'globe', kx + 26, ky + kh - 26, 36, inkColor);
      return;
    }

    // Arrow keys
    if (key.icon && key.icon.startsWith('arrow-')) {
      drawKeyIcon(ctx, key.icon, kx + kw * 0.5, ky + kh * 0.5, Math.min(kw, kh) * 0.85, inkColor);
      return;
    }

    // Modifier keys with corner symbol (control, option, command)
    if (key.topRight || key.topLeft) {
      ctx.font = `400 ${Math.round(kh * 0.24)}px ${fontStack}`;
      ctx.textBaseline = 'top';
      if (key.topRight) {
        ctx.textAlign = 'right';
        ctx.fillText(key.topRight, kx + kw - 14, ky + 12);
      }
      if (key.topLeft) {
        ctx.textAlign = 'left';
        ctx.fillText(key.topLeft, kx + 14, ky + 12);
      }
      if (key.label) {
        ctx.font = `400 ${Math.round(kh * 0.175)}px ${fontStack}`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'bottom';
        ctx.fillText(key.label, kx + kw * 0.5, ky + kh - 13);
      }
      return;
    }

    // Dual-character keys (numbers + symbols)
    if (key.subLabel && key.label) {
      ctx.font = `400 ${Math.round(kh * 0.24)}px ${fontStack}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(key.subLabel, kx + kw * 0.5, ky + kh * 0.31);
      ctx.font = `400 ${Math.round(kh * 0.27)}px ${fontStack}`;
      ctx.fillText(key.label, kx + kw * 0.5, ky + kh * 0.69);
      return;
    }

    // Left / right aligned word keys (esc, tab, caps lock, shift, delete, return)
    if (key.align === 'bl' || key.align === 'br') {
      ctx.font = `400 ${Math.round(kh * 0.19)}px ${fontStack}`;
      ctx.textBaseline = 'bottom';
      if (key.align === 'bl') {
        ctx.textAlign = 'left';
        ctx.fillText(key.label ?? '', kx + 15, ky + kh - 14);
      } else {
        ctx.textAlign = 'right';
        ctx.fillText(key.label ?? '', kx + kw - 15, ky + kh - 14);
      }
      return;
    }

    // Standard single letter keys (A-Z)
    if (key.label) {
      ctx.font = `400 ${Math.round(kh * 0.31)}px ${fontStack}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(key.label, kx + kw * 0.5, ky + kh * 0.5);
    }
  };

  for (const key of keys) {
    drawKeyOn(ctxA, key, '#d7dbe4', false);
    drawKeyOn(ctxE, key, '#f5f8ff', true);
  }

  const albedoMap = new THREE.CanvasTexture(cAlbedo);
  albedoMap.colorSpace = THREE.SRGBColorSpace;
  albedoMap.anisotropy = 16;

  const emissiveMap = new THREE.CanvasTexture(cEmis);
  emissiveMap.anisotropy = 8;

  return { albedoMap, emissiveMap };
}

/** Create a beveled rounded-rectangle 3D keycap mesh with exact atlas UVs on top face. */
function createKeycapMesh(
  wMm: number,
  dMm: number,
  hMm: number,
  uvMinX: number,
  uvMaxX: number,
  uvMinY: number,
  uvMaxY: number,
  topMat: THREE.Material,
  sideMat: THREE.Material
): THREE.Group {
  const keyGroup = new THREE.Group();

  // Slightly tapered sculpted keycap body: total height = bevelThickness*2 + depth = 0.22 + 0.54 + 0.22 = 0.98 * hMm!
  const baseShape = createRoundedRectShape(wMm - 0.5, dMm - 0.5, 1.25);
  const bodyGeo = new THREE.ExtrudeGeometry(baseShape, {
    depth: hMm * 0.54,
    bevelEnabled: true,
    bevelThickness: hMm * 0.22,
    bevelSize: 0.26,
    bevelSegments: 2,
    curveSegments: 8,
  });
  bodyGeo.rotateX(-Math.PI / 2);
  const bodyMesh = new THREE.Mesh(bodyGeo, sideMat);
  // Extrude spans Y in [-0.22*h, +0.76*h]; shifting by +0.22*h puts base at 0 and flat top precisely at 0.98*h!
  bodyMesh.position.y = hMm * 0.22;
  bodyMesh.castShadow = false;
  bodyMesh.receiveShadow = true;
  keyGroup.add(bodyMesh);

  // Crisp flat printed legend top face seated cleanly 0.04 mm above flat keycap top (zero burial!)
  const topGeo = new THREE.PlaneGeometry(wMm - 0.3, dMm - 0.3);
  const uv = topGeo.attributes.uv;
  uv.setXY(0, uvMinX, uvMaxY);
  uv.setXY(1, uvMaxX, uvMaxY);
  uv.setXY(2, uvMinX, uvMinY);
  uv.setXY(3, uvMaxX, uvMinY);
  topGeo.rotateX(-Math.PI / 2);

  const topMesh = new THREE.Mesh(topGeo, topMat);
  topMesh.position.y = hMm * 1.02;
  keyGroup.add(topMesh);

  return keyGroup;
}

export interface KeycapRuntime {
  code: string;
  mesh: THREE.Group;
  restY: number;
  pressed: boolean;
  travel: number; // 0..1
}

export interface KeyboardDeckResult {
  group: THREE.Group;
  keycaps: Map<string, KeycapRuntime>;
  touchIdHitMesh: THREE.Mesh;
  trackpadHitMesh: THREE.Mesh;
  highlightRegistry: Map<string, THREE.Object3D>;
  setBacklight: (intensity01: number) => void;
  setCapsLockLed: (on: boolean) => void;
  pressKey: (code: string, down: boolean) => void;
  pulseKey: (code: string) => void;
  updateAnimations: (dt: number) => boolean;
  dispose: () => void;
}

export function buildKeyboardSpeakersAndTrackpad(mats: MacBookMaterialLibrary): KeyboardDeckResult {
  const group = new THREE.Group();
  group.name = 'KeyboardSpeakersTrackpadDeck';
  const highlightRegistry = new Map<string, THREE.Object3D>();
  const keycaps = new Map<string, KeycapRuntime>();

  // ==================== 1. RECESSED BLACK ANODIZED KEYBOARD WELL ====================
  const wellFloorY = MBP.BASE_TOP_Y - MBP.KB_WELL_DEPTH; // 11.05 mm
  const wellShape = createRoundedRectShape(MBP.KB_WELL_W, MBP.KB_WELL_D, MBP.KB_WELL_CORNER_R);
  const wellFloorGeo = new THREE.ShapeGeometry(wellShape, 16);
  wellFloorGeo.rotateX(-Math.PI / 2);
  const wellFloorMesh = new THREE.Mesh(wellFloorGeo, mats.keyboardWell);
  wellFloorMesh.position.set(0, wellFloorY, MBP.KB_WELL_Z_CENTER);
  wellFloorMesh.receiveShadow = true;
  group.add(wellFloorMesh);
  highlightRegistry.set('keyboard', wellFloorMesh);

  // Vertical inner walls lining the keyboard well recess
  const wellWallOuter = createRoundedRectShape(MBP.KB_WELL_W + 1.2, MBP.KB_WELL_D + 1.2, MBP.KB_WELL_CORNER_R + 0.5);
  wellWallOuter.holes.push(
    new THREE.Path(wellShape.getPoints(24).reverse())
  );
  const wellWallGeo = new THREE.ExtrudeGeometry(wellWallOuter, {
    depth: MBP.KB_WELL_DEPTH + 0.04,
    bevelEnabled: false,
    curveSegments: 12,
  });
  wellWallGeo.rotateX(-Math.PI / 2);
  const wellWallMesh = new THREE.Mesh(wellWallGeo, mats.keyboardWell);
  wellWallMesh.position.set(0, wellFloorY, MBP.KB_WELL_Z_CENTER);
  group.add(wellWallMesh);

  // Subtle white keyboard backlight diffuser under-sheet (visible only softly through key gaps!)
  const backlightUnderMat = new THREE.MeshBasicMaterial({
    color: 0xf4f8ff,
    transparent: true,
    opacity: 0.0,
    depthWrite: false,
  });
  const underGlowGeo = new THREE.PlaneGeometry(MBP.KB_WELL_W - 8, MBP.KB_WELL_D - 8);
  underGlowGeo.rotateX(-Math.PI / 2);
  const underGlowMesh = new THREE.Mesh(underGlowGeo, backlightUnderMat);
  underGlowMesh.position.set(0, wellFloorY + 0.08, MBP.KB_WELL_Z_CENTER);
  group.add(underGlowMesh);

  // ==================== 2. ALL 78 INDIVIDUAL 3D KEYCAPS ====================
  const layout = buildKeyLayout();
  const { albedoMap, emissiveMap } = createKeyboardAtlas(layout);

  const keyTopMat = new THREE.MeshStandardMaterial({
    map: albedoMap,
    emissive: new THREE.Color(0xf6f9ff),
    emissiveMap,
    emissiveIntensity: 0.75,
    roughness: 0.54,
    metalness: 0.06,
  });

  const kbInnerW = MBP.KB_WELL_W - 8.4; // 272.6 mm
  const kbInnerD = MBP.KB_WELL_D - 7.6; // 106.4 mm
  const unitW = kbInnerW / 14.5; // ~18.80 mm pitch
  const rowH = kbInnerD / 6; // ~17.73 mm pitch
  const gap = 2.15; // crisp Apple keycap spacing
  const keyH = 1.25; // rises cleanly ~0.1 mm above deck

  const startX = -kbInnerW / 2;
  const startZ = MBP.KB_WELL_Z_CENTER - kbInnerD / 2;

  let touchIdHitMesh!: THREE.Mesh;

  for (const spec of layout) {
    const wMm = spec.wUnits * unitW - gap;
    let dMm = rowH - gap;
    let cx = startX + (spec.xUnits + spec.wUnits * 0.5) * unitW;
    let cz = startZ + (spec.row + 0.5) * rowH;

    // UV cell boundaries in [0, 1] (Canvas y=0 is top => Three.js v=1!)
    const uvMinX = (spec.xUnits + 0.03) / 14.5;
    const uvMaxX = (spec.xUnits + spec.wUnits - 0.03) / 14.5;
    let rowTopFrac = spec.row / 6;
    let rowBotFrac = (spec.row + 1) / 6;

    if (spec.halfHeight === 'top') {
      dMm = (rowH - gap) * 0.465;
      cz = startZ + spec.row * rowH + gap * 0.5 + dMm * 0.5;
      rowBotFrac = (spec.row + 0.48) / 6;
    } else if (spec.halfHeight === 'bottom') {
      dMm = (rowH - gap) * 0.465;
      cz = startZ + (spec.row + 1) * rowH - gap * 0.5 - dMm * 0.5;
      rowTopFrac = (spec.row + 0.52) / 6;
    }

    const uvMaxY = 1 - rowTopFrac - 0.004;
    const uvMinY = 1 - rowBotFrac + 0.004;

    const restY = wellFloorY + 0.05;
    const keyMesh = createKeycapMesh(
      wMm,
      dMm,
      keyH,
      uvMinX,
      uvMaxX,
      uvMinY,
      uvMaxY,
      spec.code === 'TouchID' ? mats.keycapBody : keyTopMat,
      mats.keycapBody
    );
    keyMesh.position.set(cx, restY, cz);

    // Special physical details on Caps Lock (green LED dot) and Touch ID (recessed circular fingerprint ring!)
    if (spec.code === 'CapsLock') {
      const led = new THREE.Mesh(new THREE.CircleGeometry(0.62, 14), mats.capsLockLed);
      led.rotation.x = -Math.PI / 2;
      led.position.set(-wMm * 0.37, keyH * 1.06, -dMm * 0.3);
      keyMesh.add(led);
    }

    if (spec.code === 'TouchID') {
      const outerRing = new THREE.Mesh(new THREE.RingGeometry(4.4, 5.25, 32), mats.touchIdRing);
      outerRing.rotation.x = -Math.PI / 2;
      outerRing.position.y = keyH * 1.06;
      keyMesh.add(outerRing);

      const sensorPad = new THREE.Mesh(
        new THREE.CircleGeometry(4.35, 32),
        new THREE.MeshPhysicalMaterial({
          color: 0x0b0c0f,
          metalness: 0.18,
          roughness: 0.22,
          clearcoat: 0.75,
        })
      );
      sensorPad.rotation.x = -Math.PI / 2;
      sensorPad.position.y = keyH * 1.04;
      keyMesh.add(sensorPad);

      // Clickable invisible hitbox slightly larger for easy user tapping
      touchIdHitMesh = new THREE.Mesh(
        new THREE.BoxGeometry(wMm + 2, 3.0, dMm + 2),
        new THREE.MeshBasicMaterial({ visible: false })
      );
      touchIdHitMesh.name = 'TouchIDPowerKey';
      touchIdHitMesh.position.y = keyH;
      keyMesh.add(touchIdHitMesh);
      highlightRegistry.set('touch-id', outerRing);
    }

    group.add(keyMesh);
    keycaps.set(spec.code, {
      code: spec.code,
      mesh: keyMesh,
      restY,
      pressed: false,
      travel: 0,
    });
  }

  // ==================== 3. 16-INCH WIDE SPEAKER GRILLES ====================
  const speakerGeo = new THREE.PlaneGeometry(MBP.SPEAKER_W, MBP.SPEAKER_D);
  speakerGeo.rotateX(-Math.PI / 2);

  for (const sign of [-1, 1]) {
    const grille = new THREE.Mesh(speakerGeo, mats.speakerGrille);
    grille.name = sign < 0 ? 'LeftSpeakerGrille' : 'RightSpeakerGrille';
    grille.position.set(sign * MBP.SPEAKER_X_CENTER, MBP.BASE_TOP_Y + 0.04, MBP.SPEAKER_Z_CENTER);
    grille.receiveShadow = true;
    group.add(grille);
    if (sign < 0) highlightRegistry.set('speakers', grille);
  }

  // ==================== 4. FORCE TOUCH GLASS TRACKPAD ====================
  const tpGrooveShape = createRoundedRectShape(
    MBP.TRACKPAD_W + 1.0,
    MBP.TRACKPAD_D + 1.0,
    MBP.TRACKPAD_CORNER_R + 0.35
  );
  const tpGrooveGeo = new THREE.ShapeGeometry(tpGrooveShape, 18);
  tpGrooveGeo.rotateX(-Math.PI / 2);
  const tpGrooveMesh = new THREE.Mesh(tpGrooveGeo, mats.trackpadGroove);
  tpGrooveMesh.position.set(0, MBP.BASE_TOP_Y - MBP.TRACKPAD_RECESS - 0.08, MBP.TRACKPAD_Z_CENTER);
  group.add(tpGrooveMesh);

  const tpGlassShape = createRoundedRectShape(MBP.TRACKPAD_W, MBP.TRACKPAD_D, MBP.TRACKPAD_CORNER_R);
  const tpGlassGeo = new THREE.ExtrudeGeometry(tpGlassShape, {
    depth: 0.32,
    bevelEnabled: true,
    bevelSize: 0.16,
    bevelThickness: 0.08,
    bevelSegments: 2,
    curveSegments: 16,
  });
  tpGlassGeo.rotateX(-Math.PI / 2);
  const trackpadHitMesh = new THREE.Mesh(tpGlassGeo, mats.trackpadGlass);
  trackpadHitMesh.name = 'ForceTouchTrackpad';
  trackpadHitMesh.position.set(0, MBP.BASE_TOP_Y - MBP.TRACKPAD_RECESS, MBP.TRACKPAD_Z_CENTER);
  trackpadHitMesh.receiveShadow = true;
  group.add(trackpadHitMesh);
  highlightRegistry.set('trackpad', trackpadHitMesh);

  const pulseTimers = new Map<string, number>();

  return {
    group,
    keycaps,
    touchIdHitMesh,
    trackpadHitMesh,
    highlightRegistry,

    setBacklight(intensity01: number): void {
      const clamped = Math.min(1, Math.max(0, intensity01));
      // Subtle warm-white Apple scissor-switch legend illumination + delicate gap bleed
      keyTopMat.emissiveIntensity = clamped * 1.45;
      backlightUnderMat.opacity = clamped * 0.24;
    },

    setCapsLockLed(on: boolean): void {
      mats.capsLockLed.color.setHex(on ? 0x3ef26d : 0x18261a);
    },

    pressKey(code: string, down: boolean): void {
      const k = keycaps.get(code);
      if (!k) return;
      k.pressed = down;
      if (down) pulseTimers.delete(code);
    },

    pulseKey(code: string): void {
      const k = keycaps.get(code);
      if (!k) return;
      k.pressed = true;
      pulseTimers.set(code, 0.11);
    },

    updateAnimations(dt: number): boolean {
      let anyMoving = false;
      for (const [code, rem] of pulseTimers.entries()) {
        const next = rem - dt;
        if (next <= 0) {
          pulseTimers.delete(code);
          const k = keycaps.get(code);
          if (k) k.pressed = false;
        } else {
          pulseTimers.set(code, next);
          anyMoving = true;
        }
      }

      const maxTravelMm = 0.78;
      for (const k of keycaps.values()) {
        const target = k.pressed ? 1 : 0;
        const diff = target - k.travel;
        if (Math.abs(diff) > 0.004) {
          const speed = k.pressed ? 34 : 20;
          k.travel += diff * Math.min(1, dt * speed);
          k.mesh.position.y = k.restY - k.travel * maxTravelMm;
          anyMoving = true;
        } else if (k.travel !== target) {
          k.travel = target;
          k.mesh.position.y = k.restY - k.travel * maxTravelMm;
        }
      }
      return anyMoving;
    },

    dispose(): void {
      albedoMap.dispose();
      emissiveMap.dispose();
      keyTopMat.dispose();
      backlightUnderMat.dispose();
    },
  };
}
