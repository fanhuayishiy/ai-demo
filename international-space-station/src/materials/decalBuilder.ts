import * as THREE from 'three';
import { AgencyId } from '../data/types';

export interface CurvedDecalOptions {
  /** Radius of the parent cylinder in meters */
  radius: number;
  /** Length of the decal along the horizontal text direction (meters) */
  width: number;
  /** Height of the decal along the vertical upright direction (meters) */
  height: number;
  /** Cylinder axis in the local group frame */
  cylinderAxis: 'x' | 'y' | 'z';
  /** Outward radial direction where the decal sits (must be perpendicular to cylinderAxis) */
  facingDir: THREE.Vector3;
  /** Desired "Up" direction for upright text (must be perpendicular to facingDir) */
  upDir: THREE.Vector3;
  /** Center offset along the cylinder axis in meters */
  axialOffset?: number;
  /** Primary bold module title */
  title: string;
  /** Secondary subtitle / native script */
  subtitle?: string;
  /** Agency emblem to draw on the left */
  agency: AgencyId;
  /** Background tint (semi-transparent metallic plate or clean hull paint) */
  plateBg?: string;
  textColor?: string;
  accentColor?: string;
}

/**
 * Draw authentic minimalist vector agency insignia onto offscreen 2D canvas.
 */
function drawAgencyEmblem(
  ctx: CanvasRenderingContext2D,
  agency: AgencyId,
  cx: number,
  cy: number,
  r: number
): void {
  ctx.save();
  ctx.translate(cx, cy);

  switch (agency) {
    case 'NASA': {
      // Iconic blue meatball with red chevron & white orbit
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.fillStyle = '#0b3d91';
      ctx.fill();
      // White star specks
      ctx.fillStyle = '#ffffff';
      for (const [sx, sy] of [
        [-0.42, -0.35],
        [0.45, -0.4],
        [-0.35, 0.42],
        [0.42, 0.35],
        [0.05, -0.58]
      ]) {
        ctx.beginPath();
        ctx.arc(sx * r, sy * r, r * 0.055, 0, Math.PI * 2);
        ctx.fill();
      }
      // Red vector chevron
      ctx.strokeStyle = '#fc3d21';
      ctx.lineWidth = r * 0.16;
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(-r * 0.68, r * 0.48);
      ctx.lineTo(r * 0.1, -r * 0.56);
      ctx.lineTo(r * 0.72, r * 0.32);
      ctx.stroke();
      // White orbital ring
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = r * 0.08;
      ctx.beginPath();
      ctx.ellipse(0, 0, r * 0.92, r * 0.34, -0.36, 0, Math.PI * 2);
      ctx.stroke();
      // NASA letters
      ctx.fillStyle = '#ffffff';
      ctx.font = `900 ${Math.round(r * 0.56)}px "Segoe UI", Arial, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('NASA', 0, r * 0.04);
      break;
    }

    case 'ESA': {
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.fillStyle = '#003247';
      ctx.fill();
      ctx.strokeStyle = '#6ec1e4';
      ctx.lineWidth = r * 0.08;
      ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.font = `800 ${Math.round(r * 0.76)}px "Segoe UI", Arial, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('esa', 0, r * 0.02);
      break;
    }

    case 'JAXA': {
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.fillStyle = '#00479d';
      ctx.fill();
      // Rising red sun dot + orbit arc
      ctx.fillStyle = '#e60012';
      ctx.beginPath();
      ctx.arc(r * 0.25, -r * 0.36, r * 0.22, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.font = `900 ${Math.round(r * 0.54)}px "Segoe UI", Arial, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('JAXA', 0, r * 0.16);
      break;
    }

    case 'CSA': {
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.fillStyle = '#c8102e';
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.font = `900 ${Math.round(r * 0.6)}px "Segoe UI", Arial, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('CSA', 0, r * 0.04);
      break;
    }

    case 'ROSCOSMOS': {
      // Classic Roscosmos red delta arrow + blue orbit ring
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.fillStyle = '#f2f5f9';
      ctx.fill();
      ctx.strokeStyle = '#1b4f9c';
      ctx.lineWidth = r * 0.12;
      ctx.stroke();
      ctx.fillStyle = '#d8232a';
      ctx.beginPath();
      ctx.moveTo(0, -r * 0.72);
      ctx.lineTo(r * 0.55, r * 0.56);
      ctx.lineTo(0, r * 0.26);
      ctx.lineTo(-r * 0.55, r * 0.56);
      ctx.closePath();
      ctx.fill();
      break;
    }

    case 'SPACEX': {
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.fillStyle = '#0c1322';
      ctx.fill();
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = r * 0.08;
      ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.font = `900 ${Math.round(r * 0.72)}px "Segoe UI", Arial, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('X', 0, r * 0.02);
      break;
    }

    case 'NG': {
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.fillStyle = '#12294a';
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.font = `900 ${Math.round(r * 0.56)}px "Segoe UI", Arial, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('NG', 0, r * 0.04);
      break;
    }

    default: {
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.fillStyle = '#1e293b';
      ctx.fill();
      ctx.fillStyle = '#38bdf8';
      ctx.font = `800 ${Math.round(r * 0.5)}px "Segoe UI", Arial, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(agency.slice(0, 3), 0, 0);
    }
  }

  ctx.restore();
}

function buildDecalTexture(opts: CurvedDecalOptions): THREE.CanvasTexture {
  const W = 768;
  const H = 256;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d')!;

  const plateBg = opts.plateBg ?? 'rgba(236, 241, 248, 0.94)';
  const textColor = opts.textColor ?? '#122036';
  const accentColor = opts.accentColor ?? '#0b3d91';

  ctx.clearRect(0, 0, W, H);

  // Rounded aerospace stencil placard
  const pad = 12;
  const rad = 22;
  ctx.fillStyle = plateBg;
  ctx.beginPath();
  ctx.roundRect(pad, pad, W - pad * 2, H - pad * 2, rad);
  ctx.fill();

  // Accent stripe along top & bottom edge
  ctx.fillStyle = accentColor;
  ctx.fillRect(pad + 20, pad, W - pad * 2 - 40, 10);
  ctx.fillRect(pad + 20, H - pad - 10, W - pad * 2 - 40, 10);

  // Subtle metallic border
  ctx.strokeStyle = 'rgba(30, 50, 80, 0.35)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.roundRect(pad, pad, W - pad * 2, H - pad * 2, rad);
  ctx.stroke();

  // Left agency emblem
  drawAgencyEmblem(ctx, opts.agency, 118, H / 2, 68);

  // Title + Subtitle strictly left-to-right, upright
  ctx.fillStyle = textColor;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';

  if (opts.subtitle) {
    ctx.font = '800 62px "Segoe UI", "Microsoft YaHei", Arial, sans-serif';
    ctx.fillText(opts.title, 214, H * 0.42);
    ctx.fillStyle = accentColor;
    ctx.font = '700 34px "Segoe UI", "Microsoft YaHei", Arial, sans-serif';
    ctx.fillText(opts.subtitle, 216, H * 0.72);
  } else {
    ctx.font = '800 72px "Segoe UI", "Microsoft YaHei", Arial, sans-serif';
    ctx.fillText(opts.title, 214, H * 0.52);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Generates a curved cylindrical hull decal mesh whose normals strictly point OUTWARD
 * and whose UVs guarantee 100% UPRIGHT, UN-MIRRORED, LEFT-TO-RIGHT text on ANY side
 * of ANY horizontal or vertical cylinder!
 *
 * Math proof:
 *   Given unit outward `normalDir` and unit `upDir` (orthogonal):
 *   `rightDir = upDir × normalDir` points strictly to the viewer's RIGHT when looking
 *   at the surface from outside with `upDir` pointing UP.
 *   Quad triangle `(p00, p10, p11)` has normal `rightDir × upDir = +normalDir` (strictly outward!).
 */
export function createCurvedDecalMesh(opts: CurvedDecalOptions): THREE.Mesh {
  const normalDir = opts.facingDir.clone().normalize();
  const upDir = opts.upDir.clone().normalize();
  // Viewer-right when standing outside looking toward the cylinder:
  const rightDir = new THREE.Vector3().crossVectors(upDir, normalDir).normalize();

  const axisVec =
    opts.cylinderAxis === 'x'
      ? new THREE.Vector3(1, 0, 0)
      : opts.cylinderAxis === 'y'
        ? new THREE.Vector3(0, 1, 0)
        : new THREE.Vector3(0, 0, 1);

  const axialOffset = opts.axialOffset ?? 0;
  const r = opts.radius + 0.022; // Crisp offset outside Whipple shell (zero z-fighting)

  // Determine whether the cylinder curves along `upDir` (horizontal cylinder) or along `rightDir` (vertical cylinder)
  const isAxisAlongRight = Math.abs(axisVec.dot(rightDir)) > 0.5;

  const segU = 16;
  const segV = 12;
  const positions: number[] = [];
  const normals: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  const baseCenter = axisVec.clone().multiplyScalar(axialOffset);

  for (let iv = 0; iv <= segV; iv++) {
    const v = iv / segV; // 0 = bottom, 1 = top
    for (let iu = 0; iu <= segU; iu++) {
      const u = iu / segU; // 0 = left, 1 = right
      const pos = new THREE.Vector3();
      const norm = new THREE.Vector3();

      if (isAxisAlongRight) {
        // Horizontal cylinder: u runs linearly along cylinder axis (`rightDir`), v curves around arc (`normalDir`/`upDir`)
        const halfArc = Math.min(Math.PI * 0.42, (opts.height / 2) / r);
        const angle = (v - 0.5) * 2 * halfArc;
        norm
          .copy(normalDir)
          .multiplyScalar(Math.cos(angle))
          .addScaledVector(upDir, Math.sin(angle))
          .normalize();
        pos
          .copy(baseCenter)
          .addScaledVector(rightDir, (u - 0.5) * opts.width)
          .addScaledVector(norm, r);
      } else {
        // Vertical cylinder: v runs linearly along cylinder axis (`upDir`), u curves around arc (`normalDir`/`rightDir`)
        const halfArc = Math.min(Math.PI * 0.42, (opts.width / 2) / r);
        const angle = (u - 0.5) * 2 * halfArc;
        norm
          .copy(normalDir)
          .multiplyScalar(Math.cos(angle))
          .addScaledVector(rightDir, Math.sin(angle))
          .normalize();
        pos
          .copy(baseCenter)
          .addScaledVector(upDir, (v - 0.5) * opts.height)
          .addScaledVector(norm, r);
      }

      positions.push(pos.x, pos.y, pos.z);
      normals.push(norm.x, norm.y, norm.z);
      uvs.push(u, v);
    }
  }

  for (let iv = 0; iv < segV; iv++) {
    for (let iu = 0; iu < segU; iu++) {
      const a = iv * (segU + 1) + iu;
      const b = a + 1;
      const c = a + (segU + 1);
      const d = c + 1;
      // Winding (a, b, d) and (a, d, c) -> cross(b-a, d-a) = rightDir x upDir = +normalDir (strictly outward!)
      indices.push(a, b, d, a, d, c);
    }
  }

  const geom = new THREE.BufferGeometry();
  geom.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geom.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  geom.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geom.setIndex(indices);

  const tex = buildDecalTexture(opts);
  const mat = new THREE.MeshStandardMaterial({
    name: `Decal_${opts.title.replace(/\s+/g, '_')}`,
    map: tex,
    transparent: true,
    roughness: 0.36,
    metalness: 0.12,
    side: THREE.FrontSide,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1
  });

  const mesh = new THREE.Mesh(geom, mat);
  mesh.name = `decal_${opts.title.replace(/\s+/g, '_')}`;
  mesh.castShadow = false;
  mesh.receiveShadow = true;
  return mesh;
}

/**
 * Convenience helper: adds matching 100% upright decals on BOTH opposite flanks of a module cylinder.
 */
export function addDualSideDecals(
  parent: THREE.Group,
  params: {
    radius: number;
    width: number;
    height: number;
    cylinderAxis: 'x' | 'y' | 'z';
    axialOffset?: number;
    title: string;
    subtitle?: string;
    agency: AgencyId;
    plateBg?: string;
    textColor?: string;
    accentColor?: string;
  }
): void {
  const up = new THREE.Vector3(0, 1, 0);
  let dirA: THREE.Vector3;
  let dirB: THREE.Vector3;

  if (params.cylinderAxis === 'z') {
    // Horizontal along Z -> decals on Starboard (+X) and Port (-X), upright along +Y
    dirA = new THREE.Vector3(1, 0, 0);
    dirB = new THREE.Vector3(-1, 0, 0);
  } else if (params.cylinderAxis === 'x') {
    // Horizontal along X -> decals on Forward (-Z) and Aft (+Z), upright along +Y
    dirA = new THREE.Vector3(0, 0, -1);
    dirB = new THREE.Vector3(0, 0, 1);
  } else {
    // Vertical along Y -> decals on Forward (-Z) and Starboard (+X) (or -Z/+Z), upright along +Y
    dirA = new THREE.Vector3(0, 0, -1);
    dirB = new THREE.Vector3(1, 0, 0);
  }

  parent.add(
    createCurvedDecalMesh({
      ...params,
      facingDir: dirA,
      upDir: up
    })
  );
  parent.add(
    createCurvedDecalMesh({
      ...params,
      facingDir: dirB,
      upDir: up
    })
  );
}
