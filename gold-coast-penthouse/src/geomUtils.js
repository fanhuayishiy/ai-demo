import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

/**
 * Create a chamfered/beveled box so raking sunset light catches furniture edges.
 * Automatically aligns UVs proportionally to real meter dimensions when uvScale > 0.
 */
export function createBeveledBox(w, h, d, radius = 0.012, segments = 1, uvScale = 0) {
  const r = Math.min(radius, w * 0.45, h * 0.45, d * 0.45);
  const geo = new RoundedBoxGeometry(w, h, d, Math.min(segments, 1), r);
  if (uvScale > 0) {
    applyBoxMeterUVs(geo, uvScale);
  }
  return geo;
}

/**
 * Re-project UVs on any BufferGeometry using triplanar/box-face world-metric coordinates
 * so wood grain runs along the longest board dimension without stretching.
 */
export function applyBoxMeterUVs(geo, scale = 1.0, grainAlongAxis = 'longest') {
  const pos = geo.attributes.position;
  const norm = geo.attributes.normal;
  const uv = geo.attributes.uv;
  if (!pos || !norm || !uv) return geo;

  geo.computeBoundingBox();
  const size = new THREE.Vector3();
  geo.boundingBox.getSize(size);

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const nx = Math.abs(norm.getX(i));
    const ny = Math.abs(norm.getY(i));
    const nz = Math.abs(norm.getZ(i));

    let u = 0;
    let v = 0;
    if (ny >= nx && ny >= nz) {
      // Top / bottom face: align grain U with longer horizontal axis
      if (grainAlongAxis === 'x' || (grainAlongAxis === 'longest' && size.x >= size.z)) {
        u = x * scale;
        v = z * scale;
      } else {
        u = z * scale;
        v = x * scale;
      }
    } else if (nx >= ny && nx >= nz) {
      // X-facing side: Z and Y
      if (grainAlongAxis === 'y' || (grainAlongAxis === 'longest' && size.y > size.z)) {
        u = y * scale;
        v = z * scale;
      } else {
        u = z * scale;
        v = y * scale;
      }
    } else {
      // Z-facing side: X and Y
      if (grainAlongAxis === 'y' || (grainAlongAxis === 'longest' && size.y > size.x)) {
        u = y * scale;
        v = x * scale;
      } else {
        u = x * scale;
        v = y * scale;
      }
    }
    uv.setXY(i, u, v);
  }
  uv.needsUpdate = true;
  return geo;
}

/**
 * Create a cushion / pillow / duvet mesh with organic depressions or folds.
 */
export function createSculptedCushion(w, h, d, options = {}) {
  const {
    segX = 10,
    segY = 3,
    segZ = 10,
    indentDepth = 0.022,
    indentCount = 1,
    crown = 0.018,
    foldAmp = 0.008,
    seed = 1
  } = options;
  const sx = Math.min(segX, 14);
  const sy = Math.min(segY, 3);
  const sz = Math.min(segZ, 14);

  const geo = new THREE.BoxGeometry(w, h, d, sx, sy, sz);
  const pos = geo.attributes.position;

  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i);
    let y = pos.getY(i);
    let z = pos.getZ(i);

    const nx = x / (w * 0.5); // -1..1
    const ny = y / (h * 0.5); // -1..1
    const nz = z / (d * 0.5); // -1..1

    // Soft pillowed rounding on edges
    const edgeFalloffX = Math.cos(Math.min(1, Math.abs(nx)) * Math.PI * 0.5);
    const edgeFalloffZ = Math.cos(Math.min(1, Math.abs(nz)) * Math.PI * 0.5);
    const radial = Math.sqrt(nx * nx + nz * nz);
    const cornerPinch = Math.max(0, 1 - Math.pow(Math.max(Math.abs(nx), Math.abs(nz)), 4) * 0.28);

    // Round Y slightly at edges
    if (ny > 0) {
      let topOffset = crown * Math.pow(edgeFalloffX * edgeFalloffZ, 0.55);

      // Subtle sitting depression(s)
      if (indentDepth > 0) {
        if (indentCount === 1) {
          const dist2 = nx * nx * 1.6 + (nz - 0.05) * (nz - 0.05) * 1.9;
          topOffset -= indentDepth * Math.exp(-dist2 * 2.6);
        } else {
          for (let k = 0; k < indentCount; k++) {
            const cx = -0.62 + (k / (indentCount - 1)) * 1.24;
            const dx = (nx - cx) * indentCount * 0.85;
            const dz = (nz - 0.05) * 1.75;
            topOffset -= indentDepth * Math.exp(-(dx * dx + dz * dz) * 2.2);
          }
        }
      }

      // Organic fabric micro-folds
      const fold =
        Math.sin(nx * 5.2 + seed * 1.7 + Math.cos(nz * 3.1 + seed)) *
        Math.cos(nz * 4.4 - seed * 0.9) *
        foldAmp *
        (0.4 + 0.6 * edgeFalloffX * edgeFalloffZ);

      y = y * cornerPinch + topOffset + fold;
    } else {
      y *= 0.92 + 0.08 * cornerPinch;
    }

    // Soft bulge on vertical faces
    const sideBulge = 1.0 + 0.025 * Math.cos(ny * Math.PI * 0.5) * (1 - Math.min(1, radial * 0.35));
    x *= sideBulge;
    z *= sideBulge;

    pos.setXYZ(i, x, y, z);
  }

  geo.computeVertexNormals();
  return geo;
}

/**
 * Ground contact shadow decal plane (multiply/dark alpha gradient) for grounded architectural realism.
 */
export function createContactShadow(w, d, opacity = 0.34, shadowTex) {
  const geo = new THREE.PlaneGeometry(w, d);
  geo.rotateX(-Math.PI / 2);
  const mat = new THREE.MeshBasicMaterial({
    map: shadowTex,
    transparent: true,
    opacity,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.renderOrder = 1;
  return mesh;
}

/**
 * Helper to create a mesh with shadows configured cleanly.
 */
export function makeMesh(geo, mat, cast = true, receive = true) {
  const m = new THREE.Mesh(geo, mat);
  m.castShadow = cast;
  m.receiveShadow = receive;
  return m;
}
