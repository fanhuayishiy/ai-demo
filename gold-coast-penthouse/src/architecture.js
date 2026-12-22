import * as THREE from 'three';
import { createBeveledBox, applyBoxMeterUVs, makeMesh } from './geomUtils.js';

export const APT = {
  westX: -6.5,
  eastX: 6.5,
  northZ: -8.0,
  southZ: 8.0,
  height: 6.8,
  mezzX: 0.5,
  mezzSoffitY: 2.95,
  mezzFloorY: 3.25,
  stairMinZ: 6.62,
  stairStartX: -1.6,
  stairLandStartX: 0.92,
  stairLandEndX: 2.12,
  stairEndX: 4.64,
  stairLandY: 1.625
};

/**
 * Custom GLSL shader for the two-story West curtain wall glass:
 * - Crystal-clear daytime transparency with physical Fresnel
 * - Dynamic nighttime interior reflections (from baked/periodic interior CubeCamera)
 * - Multi-layer GPU exterior raindrops & wind-slanted sliding streaks (light rain -> heavy rain -> typhoon)
 */
function createWestWindowMaterial() {
  const uniforms = {
    uTime: { value: 0 },
    uRainAmount: { value: 0 },      // 0 dry, 0.35 light rain, 0.85 heavy, 1.0 typhoon
    uWindTilt: { value: 0 },        // horizontal slant on window glass (-Z/+Z)
    uNightReflect: { value: 0.08 }, // rises smoothly at dusk/night when interior is lit
    uSunDir: { value: new THREE.Vector3(-0.98, 0.08, -0.14).normalize() },
    uSunColor: { value: new THREE.Color(0xffb46b) },
    uSkyColor: { value: new THREE.Color(0x88b4dc) },
    uAmbientWarm: { value: new THREE.Color(0xffcf94) },
    uLightning: { value: 0 },
    uEnvMap: { value: null },
    uHasEnv: { value: 0 }
  };

  const vertexShader = /* glsl */ `
    varying vec3 vWorldPos;
    varying vec2 vMeters;
    void main() {
      vec4 wp = modelMatrix * vec4(position, 1.0);
      vWorldPos = wp.xyz;
      // vMeters: horizontal along window (Z) and vertical (Y) in real meters
      vMeters = vec2(wp.z, wp.y);
      gl_Position = projectionMatrix * viewMatrix * wp;
    }
  `;

  const fragmentShader = /* glsl */ `
    uniform float uTime;
    uniform float uRainAmount;
    uniform float uWindTilt;
    uniform float uNightReflect;
    uniform vec3 uSunDir;
    uniform vec3 uSunColor;
    uniform vec3 uSkyColor;
    uniform vec3 uAmbientWarm;
    uniform float uLightning;
    uniform samplerCube uEnvMap;
    uniform float uHasEnv;

    varying vec3 vWorldPos;
    varying vec2 vMeters;

    float hash21(vec2 p) {
      p = fract(p * vec2(123.34, 456.21));
      p += dot(p, p + 45.32);
      return fract(p.x * p.y);
    }

    // Procedural sliding raindrop layer returning (normalOffsetXY, trailMask)
    vec3 rainLayer(vec2 uv, float t, float slideSpeed, float density) {
      vec2 aspect = vec2(2.6, 1.0);
      vec2 st = uv * aspect;
      st.y += t * slideSpeed;
      vec2 id = floor(st);
      vec2 gv = fract(st) - 0.5;

      float n = hash21(id);
      if (n > density) return vec3(0.0);

      float phase = t * (0.9 + n * 1.4) + n * 6.2831;
      float w = uv.y * 10.0;
      float x = (n - 0.5) * 0.65;
      x += (0.35 - abs(x)) * sin(3.0 * w + n * 6.0) * pow(sin(w), 4.0) * 0.45;
      float y = -sin(phase + sin(phase + sin(phase) * 0.5)) * 0.40;
      y -= (gv.x - x) * (gv.x - x);

      vec2 dropPos = (gv - vec2(x, y)) / aspect;
      float drop = smoothstep(0.052, 0.018, length(dropPos));

      vec2 trailPos = (gv - vec2(x, t * slideSpeed * 0.25)) / aspect;
      trailPos.y = (fract(trailPos.y * 8.0) - 0.5) / 8.0;
      float trail = smoothstep(0.026, 0.008, length(trailPos));
      float fogTrail = smoothstep(-0.04, 0.04, dropPos.y);
      fogTrail *= smoothstep(0.45, y, gv.y);
      trail *= fogTrail;
      fogTrail *= smoothstep(0.045, 0.025, abs(dropPos.x));

      vec2 offset = dropPos * drop * 22.0 + trailPos * trail * 10.0;
      float mask = clamp(drop + trail * 0.65 + fogTrail * 0.22, 0.0, 1.0);
      return vec3(offset, mask);
    }

    // Static fine droplets (prominent in light rain)
    vec3 staticDrops(vec2 uv, float t, float density) {
      vec2 st = uv * 18.0;
      vec2 id = floor(st);
      vec2 gv = fract(st) - 0.5;
      float n = hash21(id);
      if (n > density) return vec3(0.0);
      vec2 jitter = vec2(hash21(id + 17.3), hash21(id + 91.7)) - 0.5;
      vec2 d = gv - jitter * 0.55;
      float life = fract(t * 0.08 + n * 7.3);
      float fade = smoothstep(0.0, 0.12, life) * smoothstep(1.0, 0.72, life);
      float r = 0.16 + 0.14 * hash21(id + 33.1);
      float m = smoothstep(r, r * 0.35, length(d)) * fade;
      return vec3(d * m * 3.8, m);
    }

    void main() {
      // Base glass normal facing East (+X, into the room)
      vec3 N = vec3(1.0, 0.0, 0.0);
      vec3 V = normalize(cameraPosition - vWorldPos);
      float ndv = clamp(dot(N, V), 0.0, 1.0);
      float fresnel = 0.03 + 0.97 * pow(1.0 - ndv, 4.5);

      // Raindrop coordinates (true-to-life 1-3cm architectural glass rain beads & rivulets!)
      vec2 rUV = vMeters * vec2(2.15, 2.15);
      rUV.x += vMeters.y * uWindTilt * 0.55;

      vec2 dropGrad = vec2(0.0);
      float dropMask = 0.0;
      float streakMask = 0.0;

      if (uRainAmount > 0.02) {
        // Fast high-clarity exterior droplets (single crisp static layer + single merged streak layer)
        float staticDens = clamp(uRainAmount * 1.15, 0.0, 0.72);
        vec3 s1 = staticDrops(rUV * 1.35, uTime, staticDens);
        float lightFade = smoothstep(0.02, 0.28, uRainAmount);
        dropGrad += s1.xy * lightFade;
        dropMask += s1.z * lightFade;

        float heavy = smoothstep(0.30, 0.85, uRainAmount);
        if (heavy > 0.01) {
          float spd = mix(0.30, 0.88, uRainAmount);
          vec3 l1 = rainLayer(rUV * 1.45, uTime, spd, mix(0.28, 0.88, heavy));
          dropGrad += l1.xy * heavy;
          streakMask = clamp(l1.z * heavy, 0.0, 1.0);
          dropMask = clamp(dropMask + streakMask, 0.0, 1.0);
        }
      }

      // Perturbed normal from water droplets
      vec3 rainN = normalize(vec3(1.0, -dropGrad.y * 0.45, -dropGrad.x * 0.45));

      // Interior reflection (samples baked interior CubeMap + warm fallback gradient)
      vec3 reflDir = reflect(-V, rainN);
      vec3 interiorRefl = uAmbientWarm * (0.14 + 0.12 * smoothstep(-0.3, 0.5, reflDir.y));
      if (uHasEnv > 0.5) {
        vec3 envCol = textureCube(uEnvMap, reflDir).rgb;
        interiorRefl = mix(interiorRefl, envCol, 0.92);
      }

      // Subtle architectural vertical glass tint & sun specular glint on glass/raindrops
      vec3 H_sun = normalize(V - uSunDir);
      float dropSpec = pow(max(dot(rainN, normalize(V + normalize(vec3(0.4, 0.5, 0.0)))), 0.0), 48.0);
      float sunGlint = pow(max(dot(rainN, normalize(V + vec3(0.35, max(0.08, uSunDir.y + 0.25), -uSunDir.z * 0.4))), 0.0), 96.0);

      // Droplet refraction/rim light catches sky, sun, lightning, and warm indoor light
      vec3 dropCol = uSkyColor * (0.48 + 0.35 * dropSpec)
                   + uSunColor * sunGlint * 1.6
                   + uAmbientWarm * uNightReflect * 0.45
                   + vec3(0.85, 0.92, 1.0) * uLightning * 1.4;

      // Subtle glass sheen from interior lights at night (much more visible at night than day!)
      float glassReflectWeight = mix(0.035 + fresnel * 0.14, 0.20 + fresnel * 0.52, uNightReflect);

      vec3 color = interiorRefl * (0.55 + 0.75 * uNightReflect) + uSkyColor * 0.08 * (1.0 - uNightReflect);
      // Rain wet film + sparkling beads/trails
      float wetFilm = uRainAmount * 0.055;
      color = mix(color, dropCol, clamp(dropMask * 0.85, 0.0, 0.92));

      float alpha = clamp(glassReflectWeight + wetFilm + dropMask * (0.22 + 0.26 * streakMask), 0.025, 0.72);
      gl_FragColor = vec4(color, alpha);
    }
  `;

  const mat = new THREE.ShaderMaterial({
    uniforms,
    vertexShader,
    fragmentShader,
    transparent: true,
    depthWrite: false,
    side: THREE.FrontSide
  });

  return { material: mat, uniforms };
}

/**
 * Build the complete 50th-floor architectural shell, mezzanine, staircase,
 * West two-story curtain wall, exterior tower facade below, and collision boxes.
 */
export function buildArchitecture(scene, mats, colliders) {
  const group = new THREE.Group();
  group.name = 'Architecture';
  scene.add(group);

  const {
    westX, eastX, northZ, southZ, height,
    mezzX, mezzSoffitY, mezzFloorY,
    stairMinZ, stairStartX, stairLandStartX, stairLandEndX, stairEndX, stairLandY
  } = APT;

  const widthZ = southZ - northZ; // 16.0
  const depthX = eastX - westX;   // 13.0

  // Helper to place a box and optionally register collider
  const addBox = (w, h, d, x, y, z, mat, opts = {}) => {
    const {
      cast = true,
      receive = true,
      bevel = 0,
      uvScale = 0,
      grain = 'longest',
      colFloor = null // 'ground' | 'mezz' | 'both' | null
    } = opts;
    const geo = bevel > 0 ? createBeveledBox(w, h, d, bevel, 2, uvScale) : new THREE.BoxGeometry(w, h, d);
    if (bevel === 0 && uvScale > 0) applyBoxMeterUVs(geo, uvScale, grain);
    const mesh = makeMesh(geo, mat, cast, receive);
    mesh.position.set(x, y, z);
    group.add(mesh);

    if (colFloor) {
      const box = { minX: x - w * 0.5, maxX: x + w * 0.5, minZ: z - d * 0.5, maxZ: z + d * 0.5 };
      if (colFloor === 'ground' || colFloor === 'both') colliders.ground.push(box);
      if (colFloor === 'mezz' || colFloor === 'both') colliders.mezz.push(box);
    }
    return mesh;
  };

  // =========================================================================
  // 1. GROUND FLOOR OAK FLOORING (split around bathroom stone footprint)
  // Bathroom footprint: X in [1.2, 6.5], Z in [-8.0, -2.5]
  // =========================================================================
  // West main floor (X: -6.5..+1.2, Z: -8.0..+8.0) -> 7.7m x 16.0m
  addBox(7.7, 0.20, 16.0, -2.65, -0.10, 0.0, mats.oakFloor, {
    cast: false, receive: true, uvScale: 1.0, grain: 'x'
  });
  // East floor south of bathroom (X: +1.2..+6.5, Z: -2.5..+8.0) -> 5.3m x 10.5m
  addBox(5.3, 0.20, 10.5, 3.85, -0.10, 2.75, mats.oakFloor, {
    cast: false, receive: true, uvScale: 1.0, grain: 'x'
  });
  // Bathroom travertine stone floor (X: +1.2..+6.5, Z: -8.0..-2.5) -> 5.3m x 5.5m
  addBox(5.3, 0.20, 5.5, 3.85, -0.098, -5.25, mats.bathStoneTile, {
    cast: false, receive: true, uvScale: 0.72
  });
  // Slim brushed-brass floor threshold strips along bathroom perimeter
  addBox(5.32, 0.006, 0.03, 3.85, 0.003, -2.5, mats.brushedBrass, { cast: false, receive: true });
  addBox(0.03, 0.006, 5.52, 1.2, 0.003, -5.25, mats.brushedBrass, { cast: false, receive: true });

  // =========================================================================
  // 2. PERIMETER WALLS & DOUBLE-HEIGHT CEILING
  // =========================================================================
  const wallT = 0.26;
  // East Entry Wall (X = +6.5)
  addBox(wallT, height + 0.4, widthZ + 0.5, eastX + wallT * 0.5, height * 0.5, 0, mats.wallPlaster, {
    cast: true, receive: true, uvScale: 0.35
  });
  // North Side Wall (Z = -8.0)
  addBox(depthX + 0.5, height + 0.4, wallT, 0, height * 0.5, northZ - wallT * 0.5, mats.wallPlaster, {
    cast: true, receive: true, uvScale: 0.35
  });
  // South Side Wall (Z = +8.0)
  addBox(depthX + 0.5, height + 0.4, wallT, 0, height * 0.5, southZ + wallT * 0.5, mats.wallPlaster, {
    cast: true, receive: true, uvScale: 0.35
  });
  // Full Double-Height Roof / Ceiling Slab (Y = 6.80)
  addBox(depthX + 0.6, 0.35, widthZ + 0.6, 0, height + 0.175, 0, mats.ceilingPlaster, {
    cast: true, receive: true
  });

  // Architectural walnut baseboards along East, North, South walls (outside bathroom)
  addBox(0.02, 0.09, 10.5, eastX - 0.01, 0.045, 2.75, mats.walnutMatte, { cast: false, receive: true });
  addBox(7.7, 0.09, 0.02, -2.65, 0.045, northZ + 0.01, mats.walnutMatte, { cast: false, receive: true });
  addBox(depthX, 0.09, 0.02, 0, 0.045, southZ - 0.01, mats.walnutMatte, { cast: false, receive: true });

  // Mezzanine wall baseboards
  addBox(0.02, 0.08, widthZ, eastX - 0.01, mezzFloorY + 0.04, 0, mats.walnutMatte, { cast: false, receive: true });
  addBox(6.0, 0.08, 0.02, 3.5, mezzFloorY + 0.04, northZ + 0.01, mats.walnutMatte, { cast: false, receive: true });

  // =========================================================================
  // 3. FIXED CLOSED ENTRY DOOR (East wall X = +6.5, Z = -0.62..+0.62)
  // =========================================================================
  const doorGroup = new THREE.Group();
  doorGroup.position.set(eastX - 0.03, 0, 0.0);
  group.add(doorGroup);
  // Dark bronze door surround frame
  const dFrameTop = makeMesh(createBeveledBox(0.10, 0.07, 1.38, 0.008), mats.darkBronzeFrame);
  dFrameTop.position.set(0, 2.48, 0);
  doorGroup.add(dFrameTop);
  for (const sz of [-0.66, 0.66]) {
    const jamb = makeMesh(createBeveledBox(0.10, 2.52, 0.07, 0.008), mats.darkBronzeFrame);
    jamb.position.set(0, 1.26, sz);
    doorGroup.add(jamb);
  }
  // Solid walnut door slab
  const doorSlab = makeMesh(createBeveledBox(0.06, 2.44, 1.24, 0.008, 2, 0.8), mats.walnut);
  doorSlab.position.set(0.01, 1.22, 0);
  doorGroup.add(doorSlab);
  // Decorative subtle brass vertical inlay & architectural pull handle
  const doorInlay = makeMesh(new THREE.BoxGeometry(0.008, 2.38, 0.016), mats.brushedBrass);
  doorInlay.position.set(-0.022, 1.22, -0.34);
  doorGroup.add(doorInlay);
  const handleBar = makeMesh(new THREE.CylinderGeometry(0.012, 0.012, 0.72, 16), mats.brushedBrass);
  handleBar.position.set(-0.068, 1.15, -0.44);
  doorGroup.add(handleBar);
  for (const hy of [0.88, 1.42]) {
    const standoff = makeMesh(new THREE.CylinderGeometry(0.01, 0.01, 0.055, 12), mats.brushedBrass);
    standoff.rotation.z = Math.PI / 2;
    standoff.position.set(-0.04, hy, -0.44);
    doorGroup.add(standoff);
  }

  // =========================================================================
  // 4. MEZZANINE FLOOR SLAB (East Half X: +0.5..+6.5, Y: 2.95..3.25)
  // Cutout along Z: +6.55..+8.0, X: +0.5..+4.65 for Stairwell headroom
  // =========================================================================
  const slabThick = mezzFloorY - mezzSoffitY; // 0.30m
  // Main Mezzanine Structural Slab (X: +0.5..+6.5, Z: -8.0..+6.55) -> 6.0m x 14.55m
  // Underside ceiling soffit (plaster)
  addBox(6.0, 0.16, 14.55, 3.5, mezzSoffitY + 0.08, -0.725, mats.ceilingPlaster, {
    cast: true, receive: true
  });
  // Top finished oak floor layer
  addBox(6.0, 0.14, 14.55, 3.5, mezzFloorY - 0.07, -0.725, mats.oakFloor, {
    cast: true, receive: true, uvScale: 1.0, grain: 'x'
  });

  // Top Stair Arrival Landing Slab (X: +4.64..+6.50, Z: +6.55..+8.00) -> 1.86m x 1.45m
  addBox(1.86, 0.16, 1.45, 5.57, mezzSoffitY + 0.08, 7.275, mats.ceilingPlaster, {
    cast: true, receive: true
  });
  addBox(1.86, 0.14, 1.45, 5.57, mezzFloorY - 0.07, 7.275, mats.oakFloor, {
    cast: true, receive: true, uvScale: 1.0, grain: 'x'
  });

  // Crisp Walnut Fascia & Brass Trim along exposed Mezzanine Edge (X = +0.50 & Stairwell Z = +6.55)
  addBox(0.05, slabThick + 0.01, 14.58, mezzX - 0.01, mezzSoffitY + slabThick * 0.5, -0.72, mats.walnut, {
    bevel: 0.008, uvScale: 0.8
  });
  addBox(0.018, 0.022, 14.60, mezzX - 0.036, mezzFloorY - 0.01, -0.72, mats.brushedBrass, { cast: false });
  addBox(4.18, slabThick + 0.01, 0.05, 2.57, mezzSoffitY + slabThick * 0.5, 6.55, mats.walnut, {
    bevel: 0.008, uvScale: 0.8
  });

  // =========================================================================
  // 5. KITCHEN / STAIR SEPARATION WALL (Z = +6.55, X: +1.0..+6.5, Y: 0..2.95)
  // =========================================================================
  addBox(5.55, mezzSoffitY, 0.14, 3.725, mezzSoffitY * 0.5, 6.54, mats.wallPlaster, {
    cast: true, receive: true, uvScale: 0.4, colFloor: 'ground'
  });

  // =========================================================================
  // 6. MEZZANINE LOW TRANSPARENT GLASS BALUSTRADE (Y = 3.25..4.20m)
  // =========================================================================
  const railH = 0.96;
  // Base shoe channel (brushed brass)
  addBox(0.055, 0.055, 14.56, mezzX + 0.04, mezzFloorY + 0.027, -0.73, mats.brushedBrass);
  addBox(4.14, 0.055, 0.055, 2.58, mezzFloorY + 0.027, 6.52, mats.brushedBrass);

  // West Mezzanine clear glass balustrade panels (5 wide panels along Z = -8.0..+6.55)
  const westRailGlass = makeMesh(new THREE.BoxGeometry(0.016, railH - 0.06, 14.50), mats.bathGlass, false, false);
  westRailGlass.position.set(mezzX + 0.04, mezzFloorY + 0.05 + (railH - 0.06) * 0.5, -0.75);
  westRailGlass.renderOrder = 3;
  group.add(westRailGlass);
  // Subtle green glass top/edge highlight strip
  addBox(0.020, 0.012, 14.50, mezzX + 0.04, mezzFloorY + railH - 0.015, -0.75, mats.glassEdge, { cast: false });
  // Slim walnut & brushed brass cap rail (lets eye see straight to horizon)
  addBox(0.042, 0.026, 14.56, mezzX + 0.04, mezzFloorY + railH + 0.005, -0.73, mats.brushedBrass, { bevel: 0.006 });

  // Stairwell Mezzanine glass balustrade along Z = +6.52 (X: +0.54..+4.64)
  const stairRailGlass = makeMesh(new THREE.BoxGeometry(4.10, railH - 0.06, 0.016), mats.bathGlass, false, false);
  stairRailGlass.position.set(2.59, mezzFloorY + 0.05 + (railH - 0.06) * 0.5, 6.52);
  stairRailGlass.renderOrder = 3;
  group.add(stairRailGlass);
  addBox(4.14, 0.026, 0.042, 2.58, mezzFloorY + railH + 0.005, 6.52, mats.brushedBrass, { bevel: 0.006 });

  // Mezzanine balustrade colliders (prevent falling off mezzanine or into stairwell!)
  colliders.mezz.push({ minX: westX, maxX: mezzX + 0.14, minZ: northZ, maxZ: southZ });
  colliders.mezz.push({ minX: mezzX, maxX: stairEndX - 0.02, minZ: 6.42, maxZ: 6.66 });

  // =========================================================================
  // 7. ARCHITECTURAL STAIRCASE WITH TREADS, LANDING & HANDRAIL (South Wall)
  // Lower flight: 9 risers X: -1.60 -> +0.92 (Y: 0 -> 1.625)
  // Landing: X: +0.92 -> +2.12 (Y: 1.625)
  // Upper flight: 9 risers X: +2.12 -> +4.64 (Y: 1.625 -> 3.25)
  // =========================================================================
  const stairGroup = new THREE.Group();
  stairGroup.name = 'Staircase';
  group.add(stairGroup);

  const stairCenterZ = 7.31;
  const stairW = 1.32; // Z: 6.65..7.97
  const lowerSteps = 9;
  const upperSteps = 9;
  const stepRise = stairLandY / lowerSteps; // 0.18056m
  const stepRun = (stairLandStartX - stairStartX) / lowerSteps; // 0.28m

  // Lower treads
  for (let i = 0; i < lowerSteps; i++) {
    const tx = stairStartX + (i + 0.5) * stepRun;
    const ty = (i + 1) * stepRise;
    const tread = makeMesh(createBeveledBox(stepRun + 0.04, 0.058, stairW, 0.008, 2, 1.0), mats.oakTrim);
    tread.position.set(tx, ty - 0.029, stairCenterZ);
    stairGroup.add(tread);
    // Subtle dark-bronze structural riser support bracket under tread
    const riser = makeMesh(new THREE.BoxGeometry(0.03, stepRise - 0.04, stairW - 0.18), mats.darkBronzeFrame);
    riser.position.set(tx - stepRun * 0.32, ty - stepRise * 0.5 - 0.01, stairCenterZ);
    stairGroup.add(riser);
  }

  // Intermediate Landing Platform (平台)
  const landLen = stairLandEndX - stairLandStartX; // 1.20m
  const landing = makeMesh(createBeveledBox(landLen + 0.06, 0.09, stairW + 0.04, 0.01, 2, 0.8), mats.oakTrim);
  landing.position.set((stairLandStartX + stairLandEndX) * 0.5, stairLandY - 0.045, stairCenterZ);
  stairGroup.add(landing);
  // Landing steel frame support column tucked against South wall & kitchen wall
  const landBeam = makeMesh(new THREE.BoxGeometry(landLen, 0.14, 0.08), mats.darkBronzeFrame);
  landBeam.position.set((stairLandStartX + stairLandEndX) * 0.5, stairLandY - 0.14, 6.72);
  stairGroup.add(landBeam);
  const landPost = makeMesh(new THREE.BoxGeometry(0.08, stairLandY - 0.1, 0.08), mats.darkBronzeFrame);
  landPost.position.set(stairLandStartX + 0.04, (stairLandY - 0.1) * 0.5, 6.66);
  stairGroup.add(landPost);

  // Upper treads
  for (let i = 0; i < upperSteps; i++) {
    const tx = stairLandEndX + (i + 0.5) * stepRun;
    const ty = stairLandY + (i + 1) * stepRise;
    const tread = makeMesh(createBeveledBox(stepRun + 0.04, 0.058, stairW, 0.008, 2, 1.0), mats.oakTrim);
    tread.position.set(tx, ty - 0.029, stairCenterZ);
    stairGroup.add(tread);
    const riser = makeMesh(new THREE.BoxGeometry(0.03, stepRise - 0.04, stairW - 0.18), mats.darkBronzeFrame);
    riser.position.set(tx - stepRun * 0.32, ty - stepRise * 0.5 - 0.01, stairCenterZ);
    stairGroup.add(riser);
  }

  // Diagonal architectural dark-bronze steel stringer beams under both flights
  const addBeamBetween = (p1, p2, w, h, mat) => {
    const dir = new THREE.Vector3().subVectors(p2, p1);
    const len = dir.length();
    const mid = new THREE.Vector3().addVectors(p1, p2).multiplyScalar(0.5);
    const mesh = makeMesh(new THREE.BoxGeometry(len, h, w), mat);
    mesh.position.copy(mid);
    mesh.rotation.z = Math.atan2(dir.y, dir.x);
    stairGroup.add(mesh);
    return mesh;
  };

  for (const sz of [6.76, 7.86]) {
    addBeamBetween(
      new THREE.Vector3(stairStartX, -0.06, sz),
      new THREE.Vector3(stairLandStartX, stairLandY - 0.12, sz),
      0.065, 0.16, mats.darkBronzeFrame
    );
    addBeamBetween(
      new THREE.Vector3(stairLandEndX, stairLandY - 0.12, sz),
      new THREE.Vector3(stairEndX, mezzFloorY - 0.12, sz),
      0.065, 0.16, mats.darkBronzeFrame
    );
  }

  // Sleek Handrails (扶手) — brushed brass + slender vertical dark-bronze balusters on open North side (Z = 6.66)
  // plus wall-mounted handrail along South wall (Z = 7.91)
  const addHandrail = (zPos, withPosts) => {
    const hOff = 0.94;
    const p0 = new THREE.Vector3(stairStartX, hOff, zPos);
    const p1 = new THREE.Vector3(stairLandStartX, stairLandY + hOff, zPos);
    const p2 = new THREE.Vector3(stairLandEndX, stairLandY + hOff, zPos);
    const p3 = new THREE.Vector3(stairEndX, mezzFloorY + hOff, zPos);
    addBeamBetween(p0, p1, 0.036, 0.036, mats.brushedBrass);
    addBeamBetween(p1, p2, 0.036, 0.036, mats.brushedBrass);
    addBeamBetween(p2, p3, 0.036, 0.036, mats.brushedBrass);

    if (withPosts) {
      // Posts along lower flight & landing
      for (let i = 0; i <= 5; i++) {
        const t = i / 5;
        const px = THREE.MathUtils.lerp(stairStartX + 0.06, stairLandStartX, t);
        const baseY = THREE.MathUtils.lerp(0.02, stairLandY, t);
        const post = makeMesh(new THREE.CylinderGeometry(0.011, 0.011, hOff, 10), mats.darkBronzeFrame);
        post.position.set(px, baseY + hOff * 0.5, zPos);
        stairGroup.add(post);
      }
      // Posts along landing
      for (const px of [stairLandStartX + 0.6, stairLandEndX]) {
        const post = makeMesh(new THREE.CylinderGeometry(0.011, 0.011, hOff, 10), mats.darkBronzeFrame);
        post.position.set(px, stairLandY + hOff * 0.5, zPos);
        stairGroup.add(post);
      }
      // Posts along upper flight
      for (let i = 1; i <= 5; i++) {
        const t = i / 5;
        const px = THREE.MathUtils.lerp(stairLandEndX, stairEndX, t);
        const baseY = THREE.MathUtils.lerp(stairLandY, mezzFloorY, t);
        const post = makeMesh(new THREE.CylinderGeometry(0.011, 0.011, hOff, 10), mats.darkBronzeFrame);
        post.position.set(px, baseY + hOff * 0.5, zPos);
        stairGroup.add(post);
      }
      // Subtle lower-flight clear glass infill panel
      const gShape = new THREE.Shape();
      gShape.moveTo(stairStartX, 0.06);
      gShape.lineTo(stairLandStartX, stairLandY + 0.04);
      gShape.lineTo(stairLandStartX, stairLandY + hOff - 0.02);
      gShape.lineTo(stairStartX, hOff - 0.02);
      gShape.closePath();
      const glassPanel = new THREE.Mesh(new THREE.ShapeGeometry(gShape), mats.bathGlass);
      glassPanel.position.z = zPos;
      glassPanel.renderOrder = 3;
      stairGroup.add(glassPanel);
    } else {
      // Wall brackets for South handrail
      for (const [bx, by] of [
        [stairStartX + 0.2, 0.14 + hOff],
        [stairLandStartX - 0.1, stairLandY - 0.06 + hOff],
        [stairLandEndX + 0.1, stairLandY + 0.06 + hOff],
        [stairEndX - 0.2, mezzFloorY - 0.12 + hOff]
      ]) {
        const brk = makeMesh(new THREE.BoxGeometry(0.025, 0.025, 0.08), mats.darkBronzeFrame);
        brk.position.set(bx, by, zPos + 0.04);
        stairGroup.add(brk);
      }
    }
  };
  addHandrail(6.66, true);
  addHandrail(7.91, false);

  // Ground-floor collider for stair open north side (prevents walking sideways through lower flight!)
  colliders.ground.push({ minX: stairStartX, maxX: 1.0, minZ: 6.56, maxZ: 6.72 });

  // =========================================================================
  // 8. WEST TWO-STORY CURTAIN WALL WINDOW (X = -6.50, Z = -8.0..+8.0, Y = 0..6.8)
  // Opaque slim mullions cast crisp long shadows; glass pane does NOT cast shadow!
  // =========================================================================
  const winGroup = new THREE.Group();
  winGroup.name = 'WestCurtainWall';
  group.add(winGroup);

  // Slim dark-bronze vertical structural mullions (5 wide panoramic bays: 3.2m each)
  const mullionZ = [-8.0, -4.8, -1.6, 1.6, 4.8, 8.0];
  for (const mz of mullionZ) {
    const mullion = makeMesh(new THREE.BoxGeometry(0.18, height, 0.085), mats.darkBronzeFrame, true, true);
    mullion.position.set(westX - 0.04, height * 0.5, mz);
    winGroup.add(mullion);
  }
  // Horizontal floor sill (ultra-slim flush profile so downward 50th-floor street view is 100% unobstructed!),
  // mezzanine transom (Y = 3.12), and top header
  for (const [ty, th] of [[0.02, 0.04], [3.12, 0.13], [height - 0.05, 0.10]]) {
    const transom = makeMesh(new THREE.BoxGeometry(0.14, th, widthZ + 0.1), mats.darkBronzeFrame, true, true);
    transom.position.set(westX - 0.02, ty, 0);
    winGroup.add(transom);
  }
  // Subtle flush interior oak window sill strip along West base
  const sillLedge = makeMesh(createBeveledBox(0.16, 0.024, widthZ, 0.005, 2, 1.0), mats.oakTrim, false, true);
  sillLedge.position.set(westX + 0.08, 0.012, 0);
  winGroup.add(sillLedge);

  // West Window Custom Glass Shader Pane (castShadow = false so sunlight pours straight through!)
  const westGlass = createWestWindowMaterial();
  const glassMesh = new THREE.Mesh(new THREE.PlaneGeometry(widthZ, height), westGlass.material);
  glassMesh.rotation.y = Math.PI / 2; // Normal faces +X (into room)
  glassMesh.position.set(westX - 0.01, height * 0.5, 0);
  glassMesh.castShadow = false;
  glassMesh.receiveShadow = false;
  glassMesh.renderOrder = 10;
  winGroup.add(glassMesh);

  // =========================================================================
  // 9. EXTERIOR 50-STORY TOWER FACADE DESCENDING BELOW OUR WINDOW
  // Gives real dizzying architectural height when looking straight down at the glass
  // =========================================================================
  const towerMat = new THREE.MeshStandardMaterial({
    color: 0x2c3038,
    roughness: 0.45,
    metalness: 0.45
  });
  const towerGlassMat = new THREE.MeshStandardMaterial({
    color: 0x1a2838,
    roughness: 0.15,
    metalness: 0.78
  });
  // Main tower shaft flush behind our West curtain wall (does NOT protrude outward to block downward street view!)
  const shaft = new THREE.Mesh(new THREE.BoxGeometry(16, 154.6, 24), towerGlassMat);
  shaft.position.set(1.65, -77.65, 0);
  shaft.castShadow = false;
  shaft.receiveShadow = false;
  group.add(shaft);

  // Subtle flush architectural spandrel bands starting 3.6m below our floor (visible looking straight down)
  const finGeo = new THREE.BoxGeometry(0.22, 0.24, 22);
  const finInst = new THREE.InstancedMesh(finGeo, towerMat, 22);
  const dummy = new THREE.Object3D();
  for (let f = 0; f < 22; f++) {
    dummy.position.set(westX + 0.06, -3.5 - f * 3.4, 0);
    dummy.updateMatrix();
    finInst.setMatrixAt(f, dummy.matrix);
  }
  finInst.instanceMatrix.needsUpdate = true;
  group.add(finInst);

  // =========================================================================
  // 10. ARCHITECTURAL RECESSED CEILING TRIM & COVE STRIPS
  // =========================================================================
  const downlightPositions = [
    // Entry foyer & under mezzanine
    [5.2, mezzSoffitY - 0.005, 0.0],
    [3.2, mezzSoffitY - 0.005, 0.0],
    [1.4, mezzSoffitY - 0.005, 0.0],
    // Kitchen
    [3.2, mezzSoffitY - 0.005, 3.7],
    [5.0, mezzSoffitY - 0.005, 4.2],
    // Bathroom
    [3.0, mezzSoffitY - 0.005, -3.5],
    [3.8, mezzSoffitY - 0.005, -6.2],
    // Double-height ceiling
    [-3.5, height - 0.005, -5.5],
    [-3.5, height - 0.005, -1.2],
    [-3.5, height - 0.005, 3.2],
    [-1.2, height - 0.005, 3.2],
    // Mezzanine studio ceiling
    [2.6, height - 0.005, -0.4],
    [4.4, height - 0.005, -5.6],
    [4.4, height - 0.005, 3.8]
  ];
  const ringGeo = new THREE.CylinderGeometry(0.065, 0.065, 0.015, 12);
  const bulbGeo = new THREE.CylinderGeometry(0.042, 0.042, 0.018, 12);
  const ringInst = new THREE.InstancedMesh(ringGeo, mats.matteBlackMetal, downlightPositions.length);
  const bulbInst = new THREE.InstancedMesh(bulbGeo, mats.emissiveWarmStrip, downlightPositions.length);
  for (let i = 0; i < downlightPositions.length; i++) {
    const [lx, ly, lz] = downlightPositions[i];
    dummy.position.set(lx, ly, lz);
    dummy.rotation.set(0, 0, 0);
    dummy.scale.set(1, 1, 1);
    dummy.updateMatrix();
    ringInst.setMatrixAt(i, dummy.matrix);
    dummy.position.set(lx, ly - 0.004, lz);
    dummy.updateMatrix();
    bulbInst.setMatrixAt(i, dummy.matrix);
  }
  ringInst.instanceMatrix.needsUpdate = true;
  bulbInst.instanceMatrix.needsUpdate = true;
  group.add(ringInst, bulbInst);

  return {
    group,
    westGlass
  };
}
