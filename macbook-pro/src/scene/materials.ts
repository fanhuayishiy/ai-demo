import * as THREE from 'three';
import { DisplayGlassOption, FinishId } from '../config/specs';

/**
 * Generate a subtle isotropic bead-blasted anodized aluminum micro-grain roughness/bump texture.
 * Keeps reflections silky and satin-matte (never chrome-like, never flat plastic).
 */
function createAluminumMicroGrainTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const img = ctx.createImageData(size, size);
  const d = img.data;
  let seed = 133742;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 0xffffffff;
  };
  for (let i = 0; i < size * size; i++) {
    // Tight micro-bead normal/roughness variation around neutral gray
    const v = 122 + Math.floor((rand() - 0.5) * 26);
    const p = i * 4;
    d[p] = v;
    d[p + 1] = v;
    d[p + 2] = v;
    d[p + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(9, 9);
  tex.anisotropy = 4;
  return tex;
}

/**
 * Procedural bottom-case debossed "MacBook Pro" & single-line A3403 etching texture.
 */
function createBottomEtchingTexture(finish: FinishId): {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} {
  const w = 1024;
  const h = 720;
  const cMap = document.createElement('canvas');
  cMap.width = w;
  cMap.height = h;
  const ctx = cMap.getContext('2d')!;

  const cBump = document.createElement('canvas');
  cBump.width = w;
  cBump.height = h;
  const bCtx = cBump.getContext('2d')!;

  const baseColor = finish === 'space-black' ? '#2c2f34' : '#cfd3d9';
  const debossShade = finish === 'space-black' ? '#1c1e22' : '#a9aeb7';
  const debossHighlight = finish === 'space-black' ? '#3a3e45' : '#e4e7ec';
  const fineText = finish === 'space-black' ? 'rgba(130,136,146,0.38)' : 'rgba(85,90,98,0.42)';

  ctx.fillStyle = baseColor;
  ctx.fillRect(0, 0, w, h);

  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, w, h);

  // Subtle debossed centered "MacBook Pro"
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '500 54px -apple-system, BlinkMacSystemFont, "SF Pro Display", "Helvetica Neue", Arial, sans-serif';

  // Micro rim highlight + recessed fill
  ctx.fillStyle = debossHighlight;
  ctx.fillText('MacBook Pro', w / 2, h / 2 + 1.5);
  ctx.fillStyle = debossShade;
  ctx.fillText('MacBook Pro', w / 2, h / 2);

  bCtx.textAlign = 'center';
  bCtx.textBaseline = 'middle';
  bCtx.font = ctx.font;
  bCtx.fillStyle = '#383838';
  bCtx.fillText('MacBook Pro', w / 2, h / 2);

  // Faint single-line regulatory / model line near rear hinge edge (top of bottom plate in -Z)
  ctx.font = '400 12.5px -apple-system, BlinkMacSystemFont, "SF Pro Text", "Helvetica Neue", Arial, sans-serif';
  ctx.fillStyle = fineText;
  ctx.fillText(
    'Designed by Apple in California  ·  Model A3403  ·  EMC 8892  ·  16-inch M4 Pro (2024)',
    w / 2,
    92
  );

  const map = new THREE.CanvasTexture(cMap);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 8;

  const bumpMap = new THREE.CanvasTexture(cBump);
  bumpMap.anisotropy = 4;
  return { map, bumpMap };
}

/**
 * Procedural 16-inch speaker grille micro-perforation texture set (color + normal + roughness).
 * Staggered laser-drilled micro-hole grid with hardware anisotropic filtering — sharp at macro zoom,
 * zero moiré at normal showcase distances.
 */
function createSpeakerGrilleTextures(finish: FinishId): {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
} {
  const w = 512;
  const h = 2048;

  const cAlbedo = document.createElement('canvas');
  cAlbedo.width = w;
  cAlbedo.height = h;
  const ctxA = cAlbedo.getContext('2d')!;

  const cBump = document.createElement('canvas');
  cBump.width = w;
  cBump.height = h;
  const ctxB = cBump.getContext('2d')!;

  const cRough = document.createElement('canvas');
  cRough.width = w;
  cRough.height = h;
  const ctxR = cRough.getContext('2d')!;

  const deckColor = finish === 'space-black' ? '#2c2f35' : '#cfd3da';
  const rimColor = finish === 'space-black' ? '#3a3e46' : '#dfe3e9';
  const holeColor = finish === 'space-black' ? '#07080a' : '#1b1d22';

  ctxA.fillStyle = deckColor;
  ctxA.fillRect(0, 0, w, h);

  ctxB.fillStyle = '#c8c8c8';
  ctxB.fillRect(0, 0, w, h);

  ctxR.fillStyle = '#5c5c5c'; // ~0.36 roughness on aluminum land
  ctxR.fillRect(0, 0, w, h);

  const cols = 22;
  const rows = 96;
  const padX = 28;
  const padY = 34;
  const stepX = (w - padX * 2) / (cols - 1);
  const stepY = (h - padY * 2) / (rows - 1);
  const holeR = Math.min(stepX, stepY) * 0.29;

  for (let r = 0; r < rows; r++) {
    const offsetX = r % 2 === 1 ? stepX * 0.5 : 0;
    const y = padY + r * stepY;
    for (let c = 0; c < cols; c++) {
      const x = padX + c * stepX + offsetX;
      if (x > w - padX + 2) continue;

      // Subtle machined micro-bevel ring around hole
      ctxA.beginPath();
      ctxA.arc(x, y, holeR * 1.32, 0, Math.PI * 2);
      ctxA.fillStyle = rimColor;
      ctxA.fill();

      // Deep dark micro-perforation
      ctxA.beginPath();
      ctxA.arc(x, y, holeR, 0, Math.PI * 2);
      ctxA.fillStyle = holeColor;
      ctxA.fill();

      // Bump recess
      ctxB.beginPath();
      ctxB.arc(x, y, holeR * 1.15, 0, Math.PI * 2);
      ctxB.fillStyle = '#141414';
      ctxB.fill();

      // High roughness inside dark acoustic cavity
      ctxR.beginPath();
      ctxR.arc(x, y, holeR * 1.05, 0, Math.PI * 2);
      ctxR.fillStyle = '#e8e8e8';
      ctxR.fill();
    }
  }

  const map = new THREE.CanvasTexture(cAlbedo);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 16;
  map.minFilter = THREE.LinearMipmapLinearFilter;

  const bumpMap = new THREE.CanvasTexture(cBump);
  bumpMap.anisotropy = 16;

  const roughnessMap = new THREE.CanvasTexture(cRough);
  roughnessMap.anisotropy = 16;

  return { map, bumpMap, roughnessMap };
}

export class MacBookMaterialLibrary {
  readonly microGrain: THREE.CanvasTexture;

  readonly aluminumBody: THREE.MeshPhysicalMaterial;
  readonly aluminumLid: THREE.MeshPhysicalMaterial;
  readonly aluminumBottom: THREE.MeshPhysicalMaterial;
  readonly aluminumChamfer: THREE.MeshPhysicalMaterial;
  readonly speakerGrille: THREE.MeshStandardMaterial;
  readonly trackpadGlass: THREE.MeshPhysicalMaterial;
  readonly trackpadGroove: THREE.MeshStandardMaterial;
  readonly keyboardWell: THREE.MeshStandardMaterial;
  readonly keycapBody: THREE.MeshStandardMaterial;
  readonly touchIdRing: THREE.MeshPhysicalMaterial;
  readonly screenBezel: THREE.MeshPhysicalMaterial;
  readonly screenGlassOverlay: THREE.MeshPhysicalMaterial;
  readonly screenDimVeil: THREE.MeshBasicMaterial;
  readonly appleLogo: THREE.MeshPhysicalMaterial;
  readonly rubberGasket: THREE.MeshStandardMaterial;
  readonly rubberFoot: THREE.MeshStandardMaterial;
  readonly footCollar: THREE.MeshStandardMaterial;
  readonly hingePlastic: THREE.MeshStandardMaterial;
  readonly ventCavity: THREE.MeshStandardMaterial;
  readonly portCavity: THREE.MeshStandardMaterial;
  readonly portMetalShield: THREE.MeshStandardMaterial;
  readonly portTongue: THREE.MeshStandardMaterial;
  readonly magsafeGoldPin: THREE.MeshStandardMaterial;
  readonly pentalobeScrew: THREE.MeshStandardMaterial;
  readonly cameraLensGlass: THREE.MeshPhysicalMaterial;
  readonly cameraLed: THREE.MeshBasicMaterial;
  readonly capsLockLed: THREE.MeshBasicMaterial;

  private bottomTextures: Record<FinishId, { map: THREE.CanvasTexture; bumpMap: THREE.CanvasTexture }>;
  private speakerTextures: Record<
    FinishId,
    { map: THREE.CanvasTexture; bumpMap: THREE.CanvasTexture; roughnessMap: THREE.CanvasTexture }
  >;

  constructor() {
    this.microGrain = createAluminumMicroGrainTexture();
    this.bottomTextures = {
      'space-black': createBottomEtchingTexture('space-black'),
      silver: createBottomEtchingTexture('silver'),
    };
    this.speakerTextures = {
      'space-black': createSpeakerGrilleTextures('space-black'),
      silver: createSpeakerGrilleTextures('silver'),
    };

    this.aluminumBody = new THREE.MeshPhysicalMaterial({
      color: 0x2c2f34,
      metalness: 0.88,
      roughness: 0.31,
      bumpMap: this.microGrain,
      bumpScale: 0.035,
      clearcoat: 0.08,
      clearcoatRoughness: 0.42,
      envMapIntensity: 1.15,
    });

    this.aluminumLid = new THREE.MeshPhysicalMaterial({
      color: 0x2b2e33,
      metalness: 0.89,
      roughness: 0.30,
      bumpMap: this.microGrain,
      bumpScale: 0.032,
      clearcoat: 0.1,
      clearcoatRoughness: 0.38,
      envMapIntensity: 1.2,
    });

    this.aluminumBottom = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      map: this.bottomTextures['space-black'].map,
      bumpMap: this.bottomTextures['space-black'].bumpMap,
      bumpScale: 0.12,
      metalness: 0.86,
      roughness: 0.33,
      envMapIntensity: 1.05,
    });

    this.aluminumChamfer = new THREE.MeshPhysicalMaterial({
      color: 0x353940,
      metalness: 0.92,
      roughness: 0.22,
      envMapIntensity: 1.35,
    });

    this.speakerGrille = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: this.speakerTextures['space-black'].map,
      bumpMap: this.speakerTextures['space-black'].bumpMap,
      bumpScale: 0.25,
      roughnessMap: this.speakerTextures['space-black'].roughnessMap,
      metalness: 0.82,
      roughness: 0.9,
      envMapIntensity: 1.0,
    });

    this.trackpadGlass = new THREE.MeshPhysicalMaterial({
      color: 0x26292e,
      metalness: 0.22,
      roughness: 0.20,
      clearcoat: 0.45,
      clearcoatRoughness: 0.18,
      reflectivity: 0.55,
      envMapIntensity: 1.05,
    });

    this.trackpadGroove = new THREE.MeshStandardMaterial({
      color: 0x101114,
      metalness: 0.4,
      roughness: 0.65,
    });

    this.keyboardWell = new THREE.MeshStandardMaterial({
      color: 0x121316,
      metalness: 0.58,
      roughness: 0.48,
      envMapIntensity: 0.75,
    });

    this.keycapBody = new THREE.MeshStandardMaterial({
      color: 0x18191d,
      metalness: 0.08,
      roughness: 0.52,
      envMapIntensity: 0.55,
    });

    this.touchIdRing = new THREE.MeshPhysicalMaterial({
      color: 0x141519,
      metalness: 0.85,
      roughness: 0.14,
      clearcoat: 0.7,
      clearcoatRoughness: 0.1,
    });

    this.screenBezel = new THREE.MeshPhysicalMaterial({
      color: 0x090a0c,
      metalness: 0.08,
      roughness: 0.09,
      clearcoat: 0.92,
      clearcoatRoughness: 0.06,
      reflectivity: 0.7,
      envMapIntensity: 0.85,
    });

    // Subtle glass specular reflection layered over live CSS3D macOS display
    this.screenGlassOverlay = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      metalness: 0.05,
      roughness: 0.05,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      transparent: true,
      opacity: 0.065,
      depthWrite: false,
      envMapIntensity: 1.15,
    });

    // Controls perceived screen dimming / sleep / off smoothly in 3D space
    this.screenDimVeil = new THREE.MeshBasicMaterial({
      color: 0x040507,
      transparent: true,
      opacity: 0.04,
      depthWrite: false,
    });

    // Non-illuminated mirror-polished metallic Apple logo on lid exterior
    this.appleLogo = new THREE.MeshPhysicalMaterial({
      color: 0x0b0c0f,
      metalness: 0.96,
      roughness: 0.045,
      clearcoat: 1.0,
      clearcoatRoughness: 0.03,
      envMapIntensity: 1.65,
    });

    this.rubberGasket = new THREE.MeshStandardMaterial({
      color: 0x111215,
      metalness: 0.02,
      roughness: 0.82,
    });

    this.rubberFoot = new THREE.MeshStandardMaterial({
      color: 0x17181c,
      metalness: 0.02,
      roughness: 0.88,
    });

    this.footCollar = new THREE.MeshStandardMaterial({
      color: 0x202227,
      metalness: 0.72,
      roughness: 0.34,
    });

    this.hingePlastic = new THREE.MeshStandardMaterial({
      color: 0x1d2026,
      metalness: 0.24,
      roughness: 0.44,
    });

    this.ventCavity = new THREE.MeshStandardMaterial({
      color: 0x07080a,
      metalness: 0.25,
      roughness: 0.78,
    });

    this.portCavity = new THREE.MeshStandardMaterial({
      color: 0x08090c,
      metalness: 0.35,
      roughness: 0.72,
    });

    this.portMetalShield = new THREE.MeshStandardMaterial({
      color: 0x454952,
      metalness: 0.9,
      roughness: 0.28,
    });

    this.portTongue = new THREE.MeshStandardMaterial({
      color: 0x1b1d22,
      metalness: 0.2,
      roughness: 0.55,
    });

    this.magsafeGoldPin = new THREE.MeshStandardMaterial({
      color: 0xd4b268,
      metalness: 0.95,
      roughness: 0.2,
    });

    this.pentalobeScrew = new THREE.MeshStandardMaterial({
      color: 0x3b3f47,
      metalness: 0.92,
      roughness: 0.26,
    });

    this.cameraLensGlass = new THREE.MeshPhysicalMaterial({
      color: 0x101828,
      metalness: 0.15,
      roughness: 0.04,
      clearcoat: 1.0,
      clearcoatRoughness: 0.02,
      envMapIntensity: 1.6,
    });

    this.cameraLed = new THREE.MeshBasicMaterial({
      color: 0x162418,
    });

    this.capsLockLed = new THREE.MeshBasicMaterial({
      color: 0x18261a,
    });

    this.applyFinish('space-black');
    this.applyDisplayGlass('standard');
  }

  applyFinish(finish: FinishId): void {
    const isBlack = finish === 'space-black';

    // Space Black: deep anodized titanium-charcoal metallic (NOT flat black plastic!)
    // Silver: iconic bright satin bead-blasted aluminum (NOT mirror chrome!)
    this.aluminumBody.color.setHex(isBlack ? 0x2c2f35 : 0xd3d7de);
    this.aluminumBody.metalness = isBlack ? 0.87 : 0.86;
    this.aluminumBody.roughness = isBlack ? 0.30 : 0.27;
    this.aluminumBody.clearcoat = isBlack ? 0.12 : 0.05;
    this.aluminumBody.envMapIntensity = isBlack ? 1.25 : 1.08;

    this.aluminumLid.color.setHex(isBlack ? 0x2a2d33 : 0xd5d9e0);
    this.aluminumLid.metalness = isBlack ? 0.88 : 0.87;
    this.aluminumLid.roughness = isBlack ? 0.29 : 0.26;
    this.aluminumLid.clearcoat = isBlack ? 0.14 : 0.05;
    this.aluminumLid.envMapIntensity = isBlack ? 1.28 : 1.1;

    this.aluminumChamfer.color.setHex(isBlack ? 0x383c44 : 0xe3e7ee);
    this.aluminumChamfer.metalness = 0.92;
    this.aluminumChamfer.roughness = isBlack ? 0.22 : 0.19;

    this.aluminumBottom.map = this.bottomTextures[finish].map;
    this.aluminumBottom.bumpMap = this.bottomTextures[finish].bumpMap;
    this.aluminumBottom.metalness = isBlack ? 0.85 : 0.84;
    this.aluminumBottom.roughness = isBlack ? 0.32 : 0.29;
    this.aluminumBottom.needsUpdate = true;

    this.speakerGrille.map = this.speakerTextures[finish].map;
    this.speakerGrille.bumpMap = this.speakerTextures[finish].bumpMap;
    this.speakerGrille.roughnessMap = this.speakerTextures[finish].roughnessMap;
    this.speakerGrille.metalness = isBlack ? 0.80 : 0.82;
    this.speakerGrille.needsUpdate = true;

    // Etched glass trackpad: distinct sheen and subtle tonal shift from aluminum palm rest
    this.trackpadGlass.color.setHex(isBlack ? 0x22252b : 0xc0c6cf);
    this.trackpadGlass.metalness = isBlack ? 0.22 : 0.25;
    this.trackpadGlass.roughness = isBlack ? 0.21 : 0.19;
    this.trackpadGlass.clearcoat = 0.42;
    this.trackpadGlass.clearcoatRoughness = 0.18;

    // Apple logo: high-gloss dark metallic inlay on BOTH Space Black and Silver (non-glowing!)
    // Matches official R8 reference where Silver's logo reads as dark mirror chrome.
    this.appleLogo.color.setHex(isBlack ? 0x0b0c0f : 0x1a1d22);
    this.appleLogo.metalness = 0.96;
    this.appleLogo.roughness = isBlack ? 0.05 : 0.04;
    this.appleLogo.clearcoat = 1.0;

    this.pentalobeScrew.color.setHex(isBlack ? 0x363a42 : 0xb8bec8);
    this.footCollar.color.setHex(isBlack ? 0x1f2126 : 0x52565e);
    this.portMetalShield.color.setHex(isBlack ? 0x3c4048 : 0x7c828c);
  }

  applyDisplayGlass(glass: DisplayGlassOption): void {
    const isNano = glass === 'nano-texture';
    // Nano-texture scatters reflections into a soft matte micro-etched haze with very low specular glare
    this.screenGlassOverlay.roughness = isNano ? 0.42 : 0.04;
    this.screenGlassOverlay.clearcoat = isNano ? 0.12 : 1.0;
    this.screenGlassOverlay.clearcoatRoughness = isNano ? 0.55 : 0.04;
    this.screenGlassOverlay.opacity = isNano ? 0.045 : 0.068;
    this.screenGlassOverlay.envMapIntensity = isNano ? 0.55 : 1.15;

    this.screenBezel.roughness = isNano ? 0.26 : 0.08;
    this.screenBezel.clearcoat = isNano ? 0.35 : 0.92;
  }

  setHighlight(targetMat: THREE.Material | null, active: boolean): void {
    if (!targetMat || !(targetMat instanceof THREE.MeshStandardMaterial)) return;
    if (active) {
      targetMat.emissive.setHex(0x2255aa);
      targetMat.emissiveIntensity = 0.22;
    } else {
      targetMat.emissive.setHex(0x000000);
      targetMat.emissiveIntensity = 0;
    }
  }

  dispose(): void {
    this.microGrain.dispose();
    Object.values(this.bottomTextures).forEach((t) => {
      t.map.dispose();
      t.bumpMap.dispose();
    });
    Object.values(this.speakerTextures).forEach((t) => {
      t.map.dispose();
      t.bumpMap.dispose();
      t.roughnessMap.dispose();
    });
    const mats = [
      this.aluminumBody,
      this.aluminumLid,
      this.aluminumBottom,
      this.aluminumChamfer,
      this.speakerGrille,
      this.trackpadGlass,
      this.trackpadGroove,
      this.keyboardWell,
      this.keycapBody,
      this.touchIdRing,
      this.screenBezel,
      this.screenGlassOverlay,
      this.screenDimVeil,
      this.appleLogo,
      this.rubberGasket,
      this.rubberFoot,
      this.footCollar,
      this.hingePlastic,
      this.ventCavity,
      this.portCavity,
      this.portMetalShield,
      this.portTongue,
      this.magsafeGoldPin,
      this.pentalobeScrew,
      this.cameraLensGlass,
      this.cameraLed,
      this.capsLockLed,
    ];
    mats.forEach((m) => m.dispose());
  }
}
