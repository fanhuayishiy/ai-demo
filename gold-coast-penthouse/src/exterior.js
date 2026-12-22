import * as THREE from 'three';

const SEA_Y = -155.0;

function seededRand(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * 1. Analytical Atmospheric Sky Dome with Sunset Disc, Volumetric Clouds, Stars & Lightning Flash
 */
function createSkyDome() {
  const uniforms = {
    uTime: { value: 0 },
    uSunDir: { value: new THREE.Vector3(-0.98, 0.08, -0.10).normalize() },
    uSunColor: { value: new THREE.Color(0xffad58) },
    uZenithColor: { value: new THREE.Color(0x284e82) },
    uHorizonColor: { value: new THREE.Color(0xff924a) },
    uFogColor: { value: new THREE.Color(0xdba886) },
    uFogDensity: { value: 0.0002 },
    uCloudCover: { value: 0.14 },
    uStormDark: { value: 0.0 },
    uHazeWarmth: { value: 0.1 },
    uColdTint: { value: 0.0 },
    uDayFactor: { value: 0.6 },
    uSunsetFactor: { value: 0.9 },
    uNightFactor: { value: 0.0 },
    uSunOcclusion: { value: 0.0 },
    uWindOffset: { value: new THREE.Vector2(0, 0) },
    uLightning: { value: 0.0 },
    uLightningDir: { value: new THREE.Vector3(-0.9, 0.12, -0.15).normalize() }
  };

  const vertexShader = /* glsl */ `
    varying vec3 vWorldDir;
    void main() {
      vec4 wp = modelMatrix * vec4(position, 1.0);
      vWorldDir = normalize(position);
      gl_Position = projectionMatrix * viewMatrix * wp;
    }
  `;

  const fragmentShader = /* glsl */ `
    uniform float uTime;
    uniform vec3 uSunDir;
    uniform vec3 uSunColor;
    uniform vec3 uZenithColor;
    uniform vec3 uHorizonColor;
    uniform vec3 uFogColor;
    uniform float uFogDensity;
    uniform float uCloudCover;
    uniform float uStormDark;
    uniform float uHazeWarmth;
    uniform float uColdTint;
    uniform float uDayFactor;
    uniform float uSunsetFactor;
    uniform float uNightFactor;
    uniform float uSunOcclusion;
    uniform vec2 uWindOffset;
    uniform float uLightning;
    uniform vec3 uLightningDir;

    varying vec3 vWorldDir;

    float hash(vec2 p) {
      return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
    }

    float noise(vec2 p) {
      vec2 i = floor(p);
      vec2 f = fract(p);
      vec2 u = f * f * (3.0 - 2.0 * f);
      return mix(
        mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
        mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
        u.y
      );
    }

    float fbm(vec2 p) {
      float v = 0.0;
      float a = 0.54;
      mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
      for (int i = 0; i < 4; i++) {
        v += a * noise(p);
        p = rot * p * 2.04 + vec2(1.7, 9.2);
        a *= 0.48;
      }
      return v;
    }

    void main() {
      vec3 dir = normalize(vWorldDir);
      float elev = dir.y;
      float hFactor = pow(1.0 - clamp(elev, 0.0, 1.0), 3.4);

      // Base sky gradient
      vec3 sky = mix(uZenithColor, uHorizonColor, hFactor);

      // Weather color modulation (storm slate, winter cold, smog amber)
      vec3 stormZen = mix(vec3(0.05, 0.07, 0.11), vec3(0.18, 0.22, 0.28), uDayFactor);
      vec3 stormHor = mix(vec3(0.08, 0.10, 0.15), vec3(0.32, 0.36, 0.42), uDayFactor);
      sky = mix(sky, mix(stormZen, stormHor, hFactor), uStormDark * 0.82);
      sky = mix(sky, mix(vec3(0.45, 0.52, 0.60), vec3(0.70, 0.75, 0.80), hFactor) * (0.22 + 0.78 * uDayFactor), uColdTint * 0.55);
      sky = mix(sky, mix(vec3(0.50, 0.46, 0.40), vec3(0.76, 0.66, 0.54), hFactor) * (0.18 + 0.82 * uDayFactor), uHazeWarmth * 0.65);

      // Solar Mie glow & Sunset golden band along western horizon
      float sunDot = max(dot(dir, normalize(uSunDir)), 0.0);
      float sunVis = (1.0 - uSunOcclusion * 0.88);
      float mieWide = pow(sunDot, 5.0) * (0.38 + 0.62 * uSunsetFactor) * (1.0 - uNightFactor * 0.92);
      float mieTight = pow(sunDot, 42.0) * 0.85 * sunVis * (1.0 - uNightFactor);
      sky += uSunColor * (mieWide * (1.0 - uStormDark * 0.65) + mieTight);

      // Crisp Solar Disc (submerges smoothly behind the sea horizon line elev >= -0.002!)
      float ang = acos(clamp(dot(dir, normalize(uSunDir)), -1.0, 1.0));
      float discRadius = 0.021; // ~1.2 deg cinematic apparent sun size over open ocean
      float disc = smoothstep(discRadius, discRadius * 0.76, ang);
      float aboveHorizon = smoothstep(-0.005, 0.003, elev);
      float discStrength = disc * aboveHorizon * (1.0 - uSunOcclusion * 0.94);
      vec3 sunDiscCol = mix(vec3(1.0, 0.42, 0.14), vec3(1.0, 0.96, 0.86), smoothstep(0.0, 0.25, uSunDir.y));
      sky = mix(sky, sunDiscCol * 5.2, discStrength);

      // Twinkling stars & subtle moon at clear night
      if (uNightFactor > 0.05 && elev > 0.02) {
        vec2 starUV = floor(dir.xz / (elev + 0.18) * 165.0);
        float st = hash(starUV);
        float starMask = smoothstep(0.9965, 0.9998, st) * uNightFactor * (1.0 - uCloudCover * 0.92) * smoothstep(0.02, 0.25, elev);
        float twinkle = 0.65 + 0.35 * sin(uTime * 2.5 + st * 90.0);
        sky += vec3(0.82, 0.90, 1.0) * starMask * twinkle * 1.3;

        // Soft silver moon high in western-south sky at night
        vec3 moonDir = normalize(vec3(-0.78, 0.42, 0.44));
        float mAng = acos(clamp(dot(dir, moonDir), -1.0, 1.0));
        float moonDisc = smoothstep(0.015, 0.012, mAng) * uNightFactor * (1.0 - uCloudCover * 0.85);
        float moonHalo = pow(max(dot(dir, moonDir), 0.0), 48.0) * 0.25 * uNightFactor * (1.0 - uCloudCover * 0.7);
        sky += vec3(0.75, 0.84, 0.98) * (moonDisc * 2.2 + moonHalo);
      }

      // Multi-layer volumetric-feeling drifting procedural clouds
      if (elev > 0.004 && uCloudCover > 0.02) {
        vec2 cloudUV = dir.xz / (elev + 0.14) * 0.58 + uWindOffset;
        float n1 = fbm(cloudUV * 1.25);
        float n2 = fbm(cloudUV * 2.4 - uWindOffset * 0.45 + vec2(3.1, 1.4));
        float cDensity = n1 * 0.68 + n2 * 0.32;
        float thresh = mix(0.74, 0.26, uCloudCover);
        float cloudAlpha = smoothstep(thresh, thresh + 0.24, cDensity) * smoothstep(0.004, 0.14, elev);

        // Cloud lighting: sunset coral/gold rim on sunward side, brooding slate in storms
        vec3 cloudBright = mix(vec3(0.24, 0.28, 0.36), vec3(0.95, 0.93, 0.90), uDayFactor);
        cloudBright = mix(cloudBright, uSunColor * 1.25, uSunsetFactor * (0.55 + 0.45 * pow(sunDot, 3.0)));
        vec3 cloudDark = mix(vec3(0.05, 0.07, 0.11), vec3(0.36, 0.40, 0.46), uDayFactor);
        cloudDark = mix(cloudDark, vec3(0.10, 0.12, 0.17), uStormDark);
        cloudBright = mix(cloudBright, vec3(0.26, 0.30, 0.36) * (0.25 + 0.75 * uDayFactor), uStormDark * 0.78);

        float lit = clamp((n1 - n2 * 0.38) * 1.45 + pow(sunDot, 4.0) * 0.55, 0.0, 1.0);
        vec3 cloudCol = mix(cloudDark, cloudBright, lit);

        // Internal thunderstorm cloud flash centered around lightning direction!
        float flashGlow = pow(max(dot(dir, normalize(uLightningDir)), 0.0), 4.0);
        cloudCol += vec3(0.72, 0.86, 1.0) * uLightning * (0.65 + 2.4 * flashGlow);

        sky = mix(sky, cloudCol, cloudAlpha * mix(0.75, 0.96, uCloudCover));
      }

      // Horizon atmospheric fog/haze blend (merges sky cleanly into ocean horizon!)
      float horizonFog = smoothstep(0.18 + uFogDensity * 180.0, -0.02, elev);
      float fogBlend = clamp(horizonFog * (0.28 + uFogDensity * 380.0), 0.0, 0.95);
      sky = mix(sky, uFogColor, fogBlend);

      gl_FragColor = vec4(sky, 1.0);
    }
  `;

  const geo = new THREE.SphereGeometry(6800, 32, 20);
  const mat = new THREE.ShaderMaterial({
    uniforms,
    vertexShader,
    fragmentShader,
    side: THREE.BackSide,
    depthWrite: false
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.frustumCulled = false;
  return { mesh, uniforms };
}

/**
 * 2. Adaptive-Resolution Gold Coast Ocean with Multi-Swell Gerstner Waves,
 * Shallow Turquoise -> Deep Sapphire Gradient, Breaking Surf Foam,
 * Drifting Cloud Shadows, and Shimmering Broken Golden Sun Glitter Path!
 */
function createOcean() {
  const segX = 96;
  const segZ = 84;
  const positions = new Float32Array((segX + 1) * (segZ + 1) * 3);
  const uvs = new Float32Array((segX + 1) * (segZ + 1) * 2);
  const indices = [];

  // X runs from -170m (near shore swash) out to -6500m (open western horizon) with high nearshore density!
  // Z runs from -6400m to +6400m with highest density near center (-900..+900)!
  let ptr = 0;
  let uptr = 0;
  for (let iz = 0; iz <= segZ; iz++) {
    const vz = (iz / segZ) * 2.0 - 1.0; // -1..1
    // Non-linear stretch keeping center detailed
    const z = Math.sign(vz) * (Math.abs(vz) * 750.0 + Math.pow(Math.abs(vz), 3.1) * 5650.0);
    for (let ix = 0; ix <= segX; ix++) {
      const vx = ix / segX; // 0..1
      const x = -194.0 - (vx * 260.0 + Math.pow(vx, 2.7) * 6080.0);
      positions[ptr++] = x;
      positions[ptr++] = SEA_Y;
      positions[ptr++] = z;
      uvs[uptr++] = vx;
      uvs[uptr++] = iz / segZ;
    }
  }
  for (let iz = 0; iz < segZ; iz++) {
    for (let ix = 0; ix < segX; ix++) {
      const a = iz * (segX + 1) + ix;
      const b = a + 1;
      const c = a + (segX + 1);
      const d = c + 1;
      indices.push(a, b, c, b, d, c);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  geo.setIndex(indices);

  const uniforms = {
    uTime: { value: 0 },
    uSunDir: { value: new THREE.Vector3(-0.98, 0.08, -0.10).normalize() },
    uSunColor: { value: new THREE.Color(0xffad58) },
    uSkyZenith: { value: new THREE.Color(0x284e82) },
    uSkyHorizon: { value: new THREE.Color(0xff924a) },
    uFogColor: { value: new THREE.Color(0xdba886) },
    uFogDensity: { value: 0.0002 },
    uWaveHeight: { value: 1.0 },
    uChop: { value: 0.35 },
    uWhitecaps: { value: 0.14 },
    uCloudShadows: { value: 0.10 },
    uWindOffset: { value: new THREE.Vector2(0, 0) },
    uDayFactor: { value: 0.6 },
    uSunsetFactor: { value: 0.9 },
    uNightFactor: { value: 0.0 },
    uSunOcclusion: { value: 0.0 },
    uColdTint: { value: 0.0 },
    uLightning: { value: 0.0 }
  };

  const vertexShader = /* glsl */ `
    uniform float uTime;
    uniform float uWaveHeight;
    uniform float uChop;

    varying vec3 vWorldPos;
    varying float vCrest;
    varying float vShoreDist;

    void main() {
      vec3 p = position;
      // Shore edge lies around X = -204 (westward negative X is deeper sea)
      float shoreDist = max(0.0, -p.x - 204.0);
      vShoreDist = shoreDist;

      // Attenuate vertical displacement smoothly right at sand edge so water meets beach cleanly
      float depthScale = smoothstep(0.0, 55.0, shoreDist);
      float distAtten = exp(-shoreDist * 0.00018);

      // 4 layered Gerstner-like Pacific ground swells + oblique wind waves propagating East (+X) toward shore!
      float w1 = sin(p.x * 0.048 - uTime * 1.35 + p.z * 0.008);
      float w2 = sin(p.x * 0.082 - uTime * 1.95 - p.z * 0.024);
      float w3 = sin(p.x * 0.145 - uTime * 2.55 + p.z * 0.068);
      float w4 = sin(p.x * 0.026 - uTime * 0.92 - p.z * 0.011);

      float h = (w1 * 0.44 + w2 * 0.28 + w3 * 0.16 * uChop + w4 * 0.34) * uWaveHeight * depthScale * distAtten;
      // Nearshore shoaling wave ridge lift
      float surfWave = sin(shoreDist * 0.135 + uTime * 2.15 + sin(p.z * 0.025) * 1.3);
      float shoal = smoothstep(130.0, 12.0, shoreDist) * smoothstep(0.0, 14.0, shoreDist);
      h += max(0.0, surfWave) * 0.72 * shoal * (0.7 + 0.35 * uWaveHeight);

      p.y += h;
      vCrest = clamp((h / max(0.45, uWaveHeight)) * 0.5 + 0.5, 0.0, 1.0);

      vec4 wp = modelMatrix * vec4(p, 1.0);
      vWorldPos = wp.xyz;
      gl_Position = projectionMatrix * viewMatrix * wp;
    }
  `;

  const fragmentShader = /* glsl */ `
    uniform float uTime;
    uniform vec3 uSunDir;
    uniform vec3 uSunColor;
    uniform vec3 uSkyZenith;
    uniform vec3 uSkyHorizon;
    uniform vec3 uFogColor;
    uniform float uFogDensity;
    uniform float uWaveHeight;
    uniform float uChop;
    uniform float uWhitecaps;
    uniform float uCloudShadows;
    uniform vec2 uWindOffset;
    uniform float uDayFactor;
    uniform float uSunsetFactor;
    uniform float uNightFactor;
    uniform float uSunOcclusion;
    uniform float uColdTint;
    uniform float uLightning;

    varying vec3 vWorldPos;
    varying float vCrest;
    varying float vShoreDist;

    float hash(vec2 p) {
      return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
    }

    float noise(vec2 p) {
      vec2 i = floor(p);
      vec2 f = fract(p);
      vec2 u = f * f * (3.0 - 2.0 * f);
      return mix(
        mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
        mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
        u.y
      );
    }

    // Fast single-pass analytic ocean normal (replaces 3x finite-difference noise loops -> 3x GPU speedup!)
    vec2 waveGradient(vec2 p, float t, float chop) {
      float gx = 0.0;
      float gz = 0.0;
      // Primary Pacific ground swells moving East (+x)
      float p1 = p.x * 0.052 - t * 1.38 + p.y * 0.009;
      float c1 = cos(p1) * 0.55;
      gx += c1 * 0.052; gz += c1 * 0.009;

      float p2 = p.x * 0.095 - t * 2.02 - p.y * 0.032;
      float c2 = cos(p2) * 0.34;
      gx += c2 * 0.095; gz -= c2 * 0.032;

      // Cross wind waves
      float ch1 = 0.7 + chop * 0.6;
      float p3 = p.x * 0.21 - t * 2.95 + p.y * 0.14;
      float c3 = cos(p3) * 0.19 * ch1;
      gx += c3 * 0.21; gz += c3 * 0.14;

      float ch2 = 0.6 + chop * 0.8;
      float p4 = p.x * 0.44 - t * 3.75 - p.y * 0.31;
      float c4 = cos(p4) * 0.11 * ch2;
      gx += c4 * 0.44; gz -= c4 * 0.31;

      // High-frequency crisp capillary ripples for broken sparkling golden sun path
      float p5 = p.x * 0.92 - t * 4.4 + p.y * 0.68;
      float c5 = cos(p5) * 0.055 * ch2;
      gx += c5 * 0.92; gz += c5 * 0.68;

      float p6 = p.x * 1.55 - t * 5.2 - p.y * 1.15;
      float c6 = cos(p6) * 0.032 * ch2;
      gx += c6 * 1.55; gz -= c6 * 1.15;

      // Organic micro-facet jitter (just 1 noise lookup!)
      float capN = noise(p * 0.38 + vec2(-t * 1.2, t * 0.35)) - 0.5;
      gx += capN * 0.18 * ch1;
      gz += (noise(p * 0.42 + vec2(-t * 1.0, -t * 0.45)) - 0.5) * 0.18 * ch1;

      return vec2(gx, gz);
    }

    void main() {
      vec3 V = normalize(cameraPosition - vWorldPos);
      float camDist = length(cameraPosition - vWorldPos);
      vec2 wpXZ = vWorldPos.xz;

      vec2 grad = waveGradient(wpXZ, uTime, uChop);
      float slopeAmp = (0.55 + 0.38 * clamp(uWaveHeight * 0.55, 0.4, 2.2)) * exp(-camDist * 0.00018);
      vec3 N = normalize(vec3(-grad.x * slopeAmp, 1.0, -grad.y * slopeAmp));

      vec3 L = normalize(uSunDir);
      float ndv = clamp(dot(N, V), 0.001, 1.0);
      float fresnel = 0.02 + 0.98 * pow(1.0 - ndv, 4.8);

      // Water optical body color: deep Prussian sapphire offshore -> vibrant turquoise shallow near beach
      float shallowMask = exp(-vShoreDist * 0.0085);
      vec3 deepCol = vec3(0.016, 0.068, 0.135);
      vec3 shallowCol = vec3(0.045, 0.265, 0.275);
      vec3 bodyCol = mix(deepCol, shallowCol, shallowMask);

      // Desaturate / chill water in snow or storm weather
      bodyCol = mix(bodyCol, vec3(0.04, 0.08, 0.11), uColdTint * 0.55);

      // Sunlit ambient & backlit subsurface turquoise scatter through wave crests!
      float lightLevel = 0.08 + 0.92 * uDayFactor * (1.0 - uSunOcclusion * 0.48);
      float sss = pow(clamp(dot(V, -L + N * 0.4), 0.0, 1.0), 3.0) * vCrest * (1.0 - uNightFactor);
      vec3 waterCol = bodyCol * lightLevel * (1.0 + 0.45 * uSunsetFactor)
                    + vec3(0.06, 0.34, 0.30) * sss * (0.45 + 0.55 * shallowMask) * (1.0 - uSunOcclusion * 0.7);

      // Sky reflection based on Fresnel viewing angle
      vec3 R = reflect(-V, N);
      float rElev = clamp(R.y, 0.0, 1.0);
      vec3 skyRefl = mix(uSkyHorizon, uSkyZenith, pow(rElev, 0.65));
      skyRefl += uSunColor * pow(max(dot(R, L), 0.0), 6.0) * 0.55 * (1.0 - uNightFactor) * (1.0 - uSunOcclusion * 0.7);
      skyRefl += vec3(0.75, 0.88, 1.0) * uLightning * 0.85;

      vec3 col = mix(waterCol, skyRefl, clamp(fresnel * 0.92, 0.04, 0.94));

      // Drifting Cloud Shadows across the ocean surface (prominent in Cloudy weather!)
      if (uCloudShadows > 0.02) {
        vec2 csUV = wpXZ * 0.00095 + uWindOffset * 0.65;
        float cMask = smoothstep(0.42, 0.72, noise(csUV) * 0.65 + noise(csUV * 2.3) * 0.35);
        col *= 1.0 - cMask * uCloudShadows * 0.44 * uDayFactor;
      }

      // === SHIMMERING GOLDEN SUN GLITTER PATH (breaks, flashes & reforms with wave normals!) ===
      float sunAbove = smoothstep(-0.025, 0.015, uSunDir.y) * (1.0 - uSunOcclusion * 0.92);
      if (sunAbove > 0.005) {
        vec3 H = normalize(L + V);
        float ndh = max(dot(N, H), 0.0);
        // Tight mirror-like crest sparkles + wider warm molten path
        float sparkle = pow(ndh, 380.0) * 9.5;
        float pathGlow = pow(ndh, 48.0) * 1.45;
        float broadSheen = pow(ndh, 12.0) * 0.28 * uSunsetFactor;
        // Modulate slightly with fine noise so individual wave facets dance and break apart
        float glintBreak = smoothstep(0.28, 0.82, noise(wpXZ * 0.55 + vec2(-uTime * 1.7, uTime * 0.6)));
        vec3 sunGlint = uSunColor * (sparkle * (0.55 + 0.85 * glintBreak) + pathGlow + broadSheen) * sunAbove;
        col += sunGlint;
      }

      // Subtle moonlight sheen on clear nights
      if (uNightFactor > 0.1) {
        vec3 moonDir = normalize(vec3(-0.78, 0.42, 0.44));
        vec3 Hm = normalize(moonDir + V);
        float mSpec = pow(max(dot(N, Hm), 0.0), 140.0) * 0.75 + pow(max(dot(N, Hm), 0.0), 24.0) * 0.14;
        col += vec3(0.68, 0.80, 0.98) * mSpec * uNightFactor * (1.0 - uSunOcclusion * 0.85);
      }

      // === LAYERED NEARSHORE BREAKING SURF LINES (一层层推上岸的浪) ===
      float zCurve = sin(wpXZ.y * 0.018) * 7.5 + sin(wpXZ.y * 0.047 + 1.2) * 3.0;
      float sDist = vShoreDist + zCurve;
      float foamNoise = noise(wpXZ * 0.16 + vec2(-uTime * 0.6, 0.0)) * 0.6 + noise(wpXZ * 0.45) * 0.4;

      // 3-4 parallel rhythmic rolling surf crests approaching the beach!
      float surfBandZone = smoothstep(125.0, 22.0, sDist) * smoothstep(-4.0, 10.0, sDist);
      float surfPhase = sDist * 0.135 + uTime * 1.45 + foamNoise * 1.2;
      float breaker = smoothstep(0.66, 0.95, sin(surfPhase)) * surfBandZone;
      // Trailing lacy foam behind each breaking line
      float lace = smoothstep(0.55, 0.88, sin(surfPhase - 0.55) * 0.7 + foamNoise * 0.55) * surfBandZone * 0.52;
      // Shoreline swash edge foam washing onto wet sand
      float swashEdge = smoothstep(16.0, 0.0, sDist + sin(uTime * 1.45 + wpXZ.y * 0.03) * 4.0) * (0.55 + 0.45 * foamNoise);

      // Open-ocean whitecaps in heavy wind / typhoon!
      float openCaps = smoothstep(0.76 - uWhitecaps * 0.28, 0.96 - uWhitecaps * 0.16, vCrest * 0.65 + foamNoise * 0.52)
                     * uWhitecaps * smoothstep(35.0, 140.0, sDist);

      float totalFoam = clamp(breaker * 0.95 + lace + swashEdge * 0.90 + openCaps * 0.88, 0.0, 1.0);
      vec3 foamCol = mix(vec3(0.28, 0.34, 0.42), vec3(0.95, 0.96, 0.98), 0.25 + 0.75 * uDayFactor);
      foamCol = mix(foamCol, vec3(1.0, 0.84, 0.70), uSunsetFactor * 0.58 * (1.0 - uSunOcclusion * 0.75));
      foamCol += vec3(0.7, 0.85, 1.0) * uLightning * 0.7;
      col = mix(col, foamCol, totalFoam);

      // Atmospheric perspective distance fog (blends seamlessly into horizon sky!)
      float fogAmt = 1.0 - exp(-pow(camDist * uFogDensity * 1.15, 1.35));
      col = mix(col, uFogColor, clamp(fogAmt, 0.0, 0.97));

      // Clean feathered alpha only at the very inland sand edge so waves feather onto wet sand
      float edgeAlpha = smoothstep(-2.0, 4.5, vShoreDist + sin(uTime * 1.45 + wpXZ.y * 0.03) * 3.5);
      gl_FragColor = vec4(col, edgeAlpha);
    }
  `;

  const mat = new THREE.ShaderMaterial({
    uniforms,
    vertexShader,
    fragmentShader,
    transparent: true,
    depthWrite: true
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.frustumCulled = false;
  return { mesh, uniforms };
}

/**
 * 3. Wide Gold Coast Golden Sandy Beach with Synchronized Receding Wet-Sand Mirror Reflection!
 */
function createBeach() {
  // X spans -114 (promenade seawall) out to -238 (underwater slope), Z spans -2800 to +2800
  const geo = new THREE.PlaneGeometry(126, 5600, 36, 48);
  geo.rotateX(-Math.PI / 2);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const lx = pos.getX(i); // -63..+63
    const wx = -177.0 + lx; // -240.. -114
    // Smooth beach profile: -151.65 at seawall (X=-114) sloping down to -155.0 at water edge (X=-204) -> -157.5 underwater
    const t = THREE.MathUtils.clamp((-114.0 - wx) / 126.0, 0, 1);
    const wy = -151.65 - Math.pow(t, 1.15) * 5.2;
    pos.setXYZ(i, wx, wy, pos.getZ(i));
  }
  geo.computeVertexNormals();

  const uniforms = {
    uTime: { value: 0 },
    uSunDir: { value: new THREE.Vector3(-0.98, 0.08, -0.10).normalize() },
    uSunColor: { value: new THREE.Color(0xffad58) },
    uSkyHorizon: { value: new THREE.Color(0xff924a) },
    uFogColor: { value: new THREE.Color(0xdba886) },
    uFogDensity: { value: 0.0002 },
    uDayFactor: { value: 0.6 },
    uSunsetFactor: { value: 0.9 },
    uSunOcclusion: { value: 0.0 },
    uWetness: { value: 0.0 },
    uCloudShadows: { value: 0.10 },
    uWindOffset: { value: new THREE.Vector2(0, 0) }
  };

  const vertexShader = /* glsl */ `
    varying vec3 vWorldPos;
    varying vec3 vNormal;
    void main() {
      vNormal = normalize(normalMatrix * normal);
      vec4 wp = modelMatrix * vec4(position, 1.0);
      vWorldPos = wp.xyz;
      gl_Position = projectionMatrix * viewMatrix * wp;
    }
  `;

  const fragmentShader = /* glsl */ `
    uniform float uTime;
    uniform vec3 uSunDir;
    uniform vec3 uSunColor;
    uniform vec3 uSkyHorizon;
    uniform vec3 uFogColor;
    uniform float uFogDensity;
    uniform float uDayFactor;
    uniform float uSunsetFactor;
    uniform float uSunOcclusion;
    uniform float uWetness;
    uniform float uCloudShadows;
    uniform vec2 uWindOffset;

    varying vec3 vWorldPos;
    varying vec3 vNormal;

    float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
    float noise(vec2 p) {
      vec2 i = floor(p); vec2 f = fract(p);
      vec2 u = f * f * (3.0 - 2.0 * f);
      return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
                 mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
    }

    void main() {
      vec3 V = normalize(cameraPosition - vWorldPos);
      float camDist = length(cameraPosition - vWorldPos);
      vec2 xz = vWorldPos.xz;

      // Natural golden Gold Coast quartz sand variation + subtle wind ripples
      float grain = noise(xz * 0.25) * 0.55 + noise(xz * 1.1) * 0.45;
      vec3 drySand = mix(vec3(0.84, 0.74, 0.56), vec3(0.94, 0.85, 0.68), grain);
      vec3 wetSand = drySand * vec3(0.42, 0.37, 0.31); // darker saturated receding wet sand!

      // Synchronized shoreline wet-swash zone (X around -184..-210)
      float swashWave = sin(uTime * 1.45 + xz.y * 0.03) * 3.8 + sin(xz.y * 0.018) * 6.0;
      float distFromWater = (xz.x + 203.0) + swashWave; // positive moving inland
      float wetSwash = smoothstep(22.0, 1.5, distFromWater);
      // Rain also darkens and dampens the whole beach!
      float totalWet = clamp(max(wetSwash, uWetness * 0.72), 0.0, 1.0);

      vec3 albedo = mix(drySand, wetSand, totalWet);

      // Direct + warm golden grazing sunset light + sky ambient so wide golden sand reads bright & sunlit!
      vec3 L = normalize(uSunDir);
      float ndl = max(dot(vec3(0.05, 1.0, 0.0), L), 0.0);
      float grazingSun = smoothstep(-0.02, 0.08, L.y) * (0.28 + 0.72 * ndl);
      float sunVis = (1.0 - uSunOcclusion * 0.85);
      vec3 skyAmb = mix(vec3(0.06, 0.08, 0.13), vec3(0.58, 0.56, 0.54), uDayFactor);
      vec3 lightCol = uSunColor * grazingSun * sunVis * 1.25
                    + skyAmb * (1.0 + 0.38 * uSunsetFactor);

      vec3 col = albedo * lightCol;

      // Cloud shadows drifting over the beach
      if (uCloudShadows > 0.02) {
        vec2 csUV = xz * 0.00095 + uWindOffset * 0.65;
        float cMask = smoothstep(0.42, 0.72, noise(csUV) * 0.65 + noise(csUV * 2.3) * 0.35);
        col *= 1.0 - cMask * uCloudShadows * 0.40 * uDayFactor;
      }

      // Thin glossy water film reflection on receding wet sand!
      float fresnel = 0.04 + 0.96 * pow(1.0 - clamp(V.y, 0.0, 1.0), 4.0);
      float filmRefl = wetSwash * (0.28 + 0.65 * fresnel) + uWetness * 0.18 * fresnel;
      vec3 H = normalize(L + V);
      float wetSpec = pow(max(H.y, 0.0), 64.0) * sunVis * 1.8;
      vec3 skySheet = uSkyHorizon * (0.45 + 0.55 * uDayFactor) + uSunColor * wetSpec;
      col = mix(col, skySheet, clamp(filmRefl * 0.62, 0.0, 0.68));

      // Atmospheric perspective distance fog
      float fogAmt = 1.0 - exp(-pow(camDist * uFogDensity * 1.15, 1.35));
      col = mix(col, uFogColor, clamp(fogAmt, 0.0, 0.96));

      gl_FragColor = vec4(col, 1.0);
    }
  `;

  const mat = new THREE.ShaderMaterial({ uniforms, vertexShader, fragmentShader });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.frustumCulled = false;
  return { mesh, uniforms };
}

/**
 * 4. Coastal Esplanade Highway (Wet-Reactive Asphalt Reflecting Headlights/Taillights!) + Promenade
 */
function createEsplanadeAndRoad() {
  const group = new THREE.Group();

  // Coastal Ground Base / Urban Podium behind road (X: -64..+450, Z: -2600..+2600)
  const groundMat = new THREE.MeshStandardMaterial({ color: 0x4a4d50, roughness: 0.90 });
  const urbanBase = new THREE.Mesh(new THREE.PlaneGeometry(520, 5200), groundMat);
  urbanBase.rotation.x = -Math.PI / 2;
  urbanBase.position.set(196, SEA_Y + 3.4, 0);
  group.add(urbanBase);

  // Palm-Lined Sandstone Promenade & Grass Verge (X: -88..-116, Y = -151.6)
  const grassMat = new THREE.MeshStandardMaterial({ color: 0x456b38, roughness: 0.90 });
  const turfStrip = new THREE.Mesh(new THREE.PlaneGeometry(16, 4800), grassMat);
  turfStrip.rotation.x = -Math.PI / 2;
  turfStrip.position.set(-107, SEA_Y + 3.45, 0);
  group.add(turfStrip);

  const walkMat = new THREE.MeshStandardMaterial({ color: 0xd6cab6, roughness: 0.80 });
  const boardwalk = new THREE.Mesh(new THREE.PlaneGeometry(12, 4800), walkMat);
  boardwalk.rotation.x = -Math.PI / 2;
  boardwalk.position.set(-93.5, SEA_Y + 3.52, 0);
  group.add(boardwalk);

  // 4-Lane Coastal Highway (X: -64..-88, width 24m, Y = -151.5) with Custom Wet-Road Shader!
  const roadUniforms = {
    uWetness: { value: 0.0 },
    uNightFactor: { value: 0.0 },
    uDayFactor: { value: 0.6 },
    uSunDir: { value: new THREE.Vector3(-0.98, 0.08, -0.10).normalize() },
    uSunColor: { value: new THREE.Color(0xffad58) },
    uSkyHorizon: { value: new THREE.Color(0xff924a) },
    uFogColor: { value: new THREE.Color(0xdba886) },
    uFogDensity: { value: 0.0002 }
  };

  const roadMat = new THREE.ShaderMaterial({
    uniforms: roadUniforms,
    vertexShader: /* glsl */ `
      varying vec3 vWorldPos;
      varying vec2 vRoadUV;
      void main() {
        vRoadUV = uv;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uWetness;
      uniform float uNightFactor;
      uniform float uDayFactor;
      uniform vec3 uSunDir;
      uniform vec3 uSunColor;
      uniform vec3 uSkyHorizon;
      uniform vec3 uFogColor;
      uniform float uFogDensity;
      varying vec3 vWorldPos;
      varying vec2 vRoadUV;

      void main() {
        vec3 V = normalize(cameraPosition - vWorldPos);
        float camDist = length(cameraPosition - vWorldPos);
        float u = vRoadUV.x; // 0 (West beach side X=-68) to 1 (East building side X=-46)
        float z = vWorldPos.z;

        // Dry charcoal asphalt darkens sharply when wet
        vec3 asphalt = mix(vec3(0.20, 0.21, 0.23), vec3(0.055, 0.062, 0.075), uWetness);

        // Central landscaped divider strip (u in 0.45..0.55)
        float median = smoothstep(0.44, 0.46, u) * smoothstep(0.56, 0.54, u);
        asphalt = mix(asphalt, vec3(0.18, 0.28, 0.14), median);

        // Crisp dashed lane lines in each 2-lane carriageway
        float dash = step(0.45, fract(z * 0.075));
        float laneW = smoothstep(0.015, 0.004, abs(u - 0.225)) * dash;
        float laneE = smoothstep(0.015, 0.004, abs(u - 0.775)) * dash;
        float edgeLines = smoothstep(0.016, 0.005, abs(u - 0.04)) + smoothstep(0.016, 0.005, abs(u - 0.96));
        asphalt = mix(asphalt, vec3(0.76, 0.74, 0.70), clamp(laneW + laneE + edgeLines * 0.85, 0.0, 1.0) * (1.0 - median));

        // Base illumination + periodic warm coastal streetlamp pools along the road!
        float lampCycle = abs(fract(z * 0.025) - 0.5) * 2.0;
        float lampPool = exp(-lampCycle * lampCycle * 10.0) * (0.25 + 0.75 * uNightFactor);
        vec3 col = asphalt * (0.14 + 0.86 * uDayFactor) + vec3(1.0, 0.74, 0.42) * lampPool * (0.22 + 0.65 * uWetness);

        // Glossy wet asphalt mirror reflections of sky & elongated streetlamp streaks!
        float fresnel = 0.05 + 0.95 * pow(1.0 - clamp(V.y, 0.0, 1.0), 3.6);
        vec3 wetRefl = uSkyHorizon * (0.24 + 0.48 * uDayFactor) + vec3(1.0, 0.72, 0.36) * lampPool * 0.95;
        col = mix(col, wetRefl, uWetness * (0.16 + 0.55 * fresnel) * (1.0 - median));

        // Atmospheric fog
        float fogAmt = 1.0 - exp(-pow(camDist * uFogDensity * 1.15, 1.35));
        col = mix(col, uFogColor, clamp(fogAmt, 0.0, 0.96));
        gl_FragColor = vec4(col, 1.0);
      }
    `
  });

  const roadMesh = new THREE.Mesh(new THREE.PlaneGeometry(24, 4600), roadMat);
  roadMesh.rotation.x = -Math.PI / 2;
  roadMesh.position.set(-76.0, SEA_Y + 3.55, 0);
  group.add(roadMesh);

  // Glowing Coastal Streetlamp Orbs along median & promenade
  const lampCount = 72;
  const lampOrbGeo = new THREE.SphereGeometry(0.45, 8, 6);
  const lampOrbMat = new THREE.MeshBasicMaterial({ color: 0xffcf88 });
  const lampInst = new THREE.InstancedMesh(lampOrbGeo, lampOrbMat, lampCount);
  const poleGeo = new THREE.CylinderGeometry(0.12, 0.16, 8.5, 6);
  const poleMat = new THREE.MeshStandardMaterial({ color: 0x3b4048, roughness: 0.6 });
  const poleInst = new THREE.InstancedMesh(poleGeo, poleMat, lampCount);
  const dummy = new THREE.Object3D();
  for (let i = 0; i < lampCount; i++) {
    const lz = -1400 + i * 40;
    const lx = i % 2 === 0 ? -76.0 : -88.5;
    dummy.position.set(lx, SEA_Y + 3.55 + 4.25, lz);
    dummy.updateMatrix();
    poleInst.setMatrixAt(i, dummy.matrix);
    dummy.position.set(lx, SEA_Y + 3.55 + 8.6, lz);
    dummy.updateMatrix();
    lampInst.setMatrixAt(i, dummy.matrix);
  }
  poleInst.instanceMatrix.needsUpdate = true;
  lampInst.instanceMatrix.needsUpdate = true;
  group.add(poleInst, lampInst);

  return { group, roadUniforms, lampOrbMat };
}

/**
 * 5. Instanced Swaying Gold Coast Palm Trees (wind-driven vertex bend!)
 */
function createPalmTrees() {
  const rand = seededRand(2026);
  const count = 160;

  // Build unified palm tree geometry (slightly curved trunk + radiating lush palm frond canopy!)
  // Encode normalized height in vertex color R so vertex shader bends the crown strongly while keeping base rooted!
  const windUniforms = {
    uTime: { value: 0 },
    uWindSpeed: { value: 3.8 },
    uDayFactor: { value: 0.6 },
    uSunsetColor: { value: new THREE.Color(0xffb470) },
    uSunsetFactor: { value: 0.9 },
    uFogColor: { value: new THREE.Color(0xdba886) },
    uFogDensity: { value: 0.0002 }
  };

  // Create Trunk InstancedMesh + Frond Crown InstancedMesh sharing synchronized wind shader!
  const makeWindMat = (baseColor, isFoliage) =>
    new THREE.ShaderMaterial({
      uniforms: {
        ...windUniforms,
        uBaseColor: { value: new THREE.Color(baseColor) },
        uIsFoliage: { value: isFoliage ? 1.0 : 0.0 }
      },
      vertexShader: /* glsl */ `
        uniform float uTime;
        uniform float uWindSpeed;
        uniform float uIsFoliage;
        varying vec3 vWorldPos;
        varying vec3 vNormal;
        varying float vHeight;

        void main() {
          vec3 p = position;
          // Instance world origin
          vec4 instOrigin = instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
          float phase = instOrigin.z * 0.045 + instOrigin.x * 0.07;

          // Height above trunk base (0..13m)
          float hNorm = clamp((p.y + (uIsFoliage > 0.5 ? 9.5 : 0.0)) / 12.0, 0.0, 1.3);
          vHeight = hNorm;

          // Consistent coastal gale bend along +Z (South) & +X (inland onshore) proportional to windSpeed!
          float gust = 0.72 + 0.28 * sin(uTime * (1.2 + uWindSpeed * 0.16) + phase)
                     + 0.14 * sin(uTime * (2.6 + uWindSpeed * 0.24) + phase * 1.9);
          float bend = hNorm * hNorm * uWindSpeed * 0.145 * gust;
          p.z += bend * 0.88;
          p.x += bend * 0.42;
          p.y -= bend * bend * 0.06;

          // Frond flutter in strong wind / typhoon
          if (uIsFoliage > 0.5) {
            float tip = length(position.xz);
            p.y += sin(uTime * (2.5 + uWindSpeed * 0.35) + phase + tip) * tip * uWindSpeed * 0.015;
          }

          vec4 wp = modelMatrix * instanceMatrix * vec4(p, 1.0);
          vWorldPos = wp.xyz;
          vNormal = normalize(mat3(instanceMatrix) * normal);
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: /* glsl */ `
        uniform vec3 uBaseColor;
        uniform float uDayFactor;
        uniform vec3 uSunsetColor;
        uniform float uSunsetFactor;
        uniform vec3 uFogColor;
        uniform float uFogDensity;
        varying vec3 vWorldPos;
        varying vec3 vNormal;
        varying float vHeight;

        void main() {
          float camDist = length(cameraPosition - vWorldPos);
          float lit = 0.42 + 0.58 * max(dot(normalize(vNormal), normalize(vec3(-0.85, 0.52, -0.1))), 0.0);
          vec3 col = uBaseColor * lit * (0.14 + 0.86 * uDayFactor);
          col += uSunsetColor * 0.14 * uSunsetFactor * vHeight;

          float fogAmt = 1.0 - exp(-pow(camDist * uFogDensity * 1.15, 1.35));
          col = mix(col, uFogColor, clamp(fogAmt, 0.0, 0.96));
          gl_FragColor = vec4(col, 1.0);
        }
      `,
      side: isFoliage ? THREE.DoubleSide : THREE.FrontSide
    });

  // Tapered palm trunk (base at y = 0, top at y = 10.5m)
  const trunkGeo = new THREE.CylinderGeometry(0.24, 0.42, 10.5, 7);
  trunkGeo.translate(0, 5.25, 0);

  // Lush multi-frond palm crown built by merging 7 arching diamond fronds around the crown center!
  const frondVerts = [];
  const frondNorms = [];
  const frondCount = 8;
  for (let f = 0; f < frondCount; f++) {
    const a = (f / frondCount) * Math.PI * 2;
    const ca = Math.cos(a);
    const sa = Math.sin(a);
    const len = 3.8 + (f % 2) * 0.7;
    const wid = 1.15;
    const archY = 1.05;
    const tipY = -0.85;
    // Frond vertices (root, mid-left, mid-right, tip) -> 2 triangles
    const p0 = [0, 0.2, 0];
    const pL = [ca * len * 0.48 - sa * wid, archY, sa * len * 0.48 + ca * wid];
    const pR = [ca * len * 0.48 + sa * wid, archY, sa * len * 0.48 - ca * wid];
    const pT = [ca * len, tipY, sa * len];
    for (const tri of [[p0, pL, pR], [pL, pT, pR]]) {
      for (const v of tri) {
        frondVerts.push(v[0], v[1], v[2]);
        frondNorms.push(ca * 0.3, 0.92, sa * 0.3);
      }
    }
  }
  const crownGeo = new THREE.BufferGeometry();
  crownGeo.setAttribute('position', new THREE.Float32BufferAttribute(frondVerts, 3));
  crownGeo.setAttribute('normal', new THREE.Float32BufferAttribute(frondNorms, 3));

  const trunkInst = new THREE.InstancedMesh(trunkGeo, makeWindMat(0x6b5845, false), count);
  const crownInst = new THREE.InstancedMesh(crownGeo, makeWindMat(0x2e5b2e, true), count);
  const dummy = new THREE.Object3D();

  for (let i = 0; i < count; i++) {
    // Cluster palms beautifully along the promenade grass verge (X: -100..-113), highway median (X: -76), and roadside verge (X: -60..-63)!
    let x;
    const band = i % 5;
    if (band === 0) x = -76.0 + (rand() - 0.5) * 1.4;
    else if (band <= 3) x = -100.0 - rand() * 13.0;
    else x = -59.5 - rand() * 3.5;

    const z = -980 + (i / count) * 1960 + (rand() - 0.5) * 18;
    const sc = 0.85 + rand() * 0.48;
    const rotY = rand() * Math.PI * 2;

    dummy.position.set(x, SEA_Y + 3.48, z);
    dummy.rotation.set((rand() - 0.5) * 0.08, rotY, (rand() - 0.5) * 0.08);
    dummy.scale.set(sc, sc, sc);
    dummy.updateMatrix();
    trunkInst.setMatrixAt(i, dummy.matrix);

    dummy.position.set(x, SEA_Y + 3.48 + 10.2 * sc, z);
    dummy.updateMatrix();
    crownInst.setMatrixAt(i, dummy.matrix);
  }
  trunkInst.instanceMatrix.needsUpdate = true;
  crownInst.instanceMatrix.needsUpdate = true;

  const group = new THREE.Group();
  group.add(trunkInst, crownInst);
  return { group, windUniforms };
}

/**
 * 6. Instanced Australian Left-Hand Coastal Traffic (bidirectional lanes, headway spacing,
 * bright headlights & vivid red taillights + wet-road reflection pools at night/rain!)
 */
function createTraffic() {
  const rand = seededRand(9012);
  const count = 64;
  const cars = [];

  // Australian Left-Hand Traffic along North (-Z) / South (+Z) coastal highway (X: -64..-88):
  // Southbound (+Z): keep left = East side (X = -67.2, -71.2)
  // Northbound (-Z): keep left = West side (X = -80.8, -84.8)
  const lanes = [
    { x: -67.2, dir: 1, baseSpd: 14.5 },
    { x: -71.2, dir: 1, baseSpd: 19.0 },
    { x: -80.8, dir: -1, baseSpd: 19.5 },
    { x: -84.8, dir: -1, baseSpd: 14.0 }
  ];

  const palette = [
    0xf0f0ec, 0x262930, 0x8e96a0, 0xb83028, 0x264b78, 0xd8c8a8, 0x3b4e42, 0xc8a24a
  ];

  const perLane = count / lanes.length;
  for (let l = 0; l < lanes.length; l++) {
    const lane = lanes[l];
    for (let k = 0; k < perLane; k++) {
      // Evenly spaced with organic jitter so cars maintain clean headways
      const z = -900 + (k / perLane) * 1800 + (rand() - 0.5) * 42;
      cars.push({
        laneIdx: l,
        x: lane.x + (rand() - 0.5) * 0.4,
        z,
        dir: lane.dir,
        speed: lane.baseSpd * (0.86 + rand() * 0.28),
        len: 4.5 + rand() * 1.1,
        wid: 1.95 + rand() * 0.25,
        color: new THREE.Color(palette[(rand() * palette.length) | 0])
      });
    }
  }

  const bodyGeo = new THREE.BoxGeometry(1.0, 1.0, 1.0);
  const bodyMat = new THREE.MeshStandardMaterial({ roughness: 0.28, metalness: 0.45 });
  const bodyInst = new THREE.InstancedMesh(bodyGeo, bodyMat, count);
  const cabinInst = new THREE.InstancedMesh(bodyGeo, new THREE.MeshStandardMaterial({ color: 0x1c222b, roughness: 0.15, metalness: 0.6 }), count);

  // Headlight & taillight glowing bars + road-glare glow quads on asphalt!
  const lightBarGeo = new THREE.BoxGeometry(1.6, 0.36, 0.24);
  const headMat = new THREE.MeshBasicMaterial({ color: 0xfff4d6 });
  const tailMat = new THREE.MeshBasicMaterial({ color: 0xff2b20 });
  const headInst = new THREE.InstancedMesh(lightBarGeo, headMat, count);
  const tailInst = new THREE.InstancedMesh(lightBarGeo, tailMat, count);

  // Soft elliptical wet-road headlight/taillight glow texture
  const pCan = document.createElement('canvas');
  pCan.width = 64;
  pCan.height = 64;
  const pg = pCan.getContext('2d');
  const pGrad = pg.createRadialGradient(32, 32, 2, 32, 32, 30);
  pGrad.addColorStop(0.0, 'rgba(255,255,255,1.0)');
  pGrad.addColorStop(0.45, 'rgba(255,255,255,0.45)');
  pGrad.addColorStop(1.0, 'rgba(255,255,255,0.0)');
  pg.fillStyle = pGrad;
  pg.fillRect(0, 0, 64, 64);
  const poolTex = new THREE.CanvasTexture(pCan);

  // Soft wet-road headlight/taillight pool decals lying right above asphalt
  const poolGeo = new THREE.PlaneGeometry(3.4, 15.0);
  poolGeo.rotateX(-Math.PI / 2);
  const headPoolMat = new THREE.MeshBasicMaterial({ map: poolTex, color: 0xffe4ad, transparent: true, opacity: 0.0, blending: THREE.AdditiveBlending, depthWrite: false });
  const tailPoolMat = new THREE.MeshBasicMaterial({ map: poolTex, color: 0xff2818, transparent: true, opacity: 0.0, blending: THREE.AdditiveBlending, depthWrite: false });
  const headPoolInst = new THREE.InstancedMesh(poolGeo, headPoolMat, count);
  const tailPoolInst = new THREE.InstancedMesh(poolGeo, tailPoolMat, count);

  for (let i = 0; i < count; i++) {
    bodyInst.setColorAt(i, cars[i].color);
  }
  bodyInst.instanceColor.needsUpdate = true;

  const group = new THREE.Group();
  group.add(bodyInst, cabinInst, headInst, tailInst, headPoolInst, tailPoolInst);

  const dummy = new THREE.Object3D();
  const roadY = SEA_Y + 3.58;

  const update = (dt, nightFactor, wetness) => {
    const lightsOn = Math.max(nightFactor * 1.15, wetness * 0.7);
    const lightScale = lightsOn > 0.12 ? 1.0 : 0.001;
    headPoolMat.opacity = THREE.MathUtils.clamp(lightsOn * (0.14 + wetness * 0.34), 0, 0.52);
    tailPoolMat.opacity = THREE.MathUtils.clamp(lightsOn * (0.16 + wetness * 0.38), 0, 0.56);

    for (let i = 0; i < count; i++) {
      const c = cars[i];
      c.z += c.dir * c.speed * dt;
      if (c.z > 920) c.z -= 1840;
      if (c.z < -920) c.z += 1840;

      // Body
      dummy.position.set(c.x, roadY + 0.65, c.z);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(c.wid, 0.92, c.len);
      dummy.updateMatrix();
      bodyInst.setMatrixAt(i, dummy.matrix);

      // Cabin
      dummy.position.set(c.x, roadY + 1.32, c.z - c.dir * 0.3);
      dummy.scale.set(c.wid * 0.84, 0.58, c.len * 0.52);
      dummy.updateMatrix();
      cabinInst.setMatrixAt(i, dummy.matrix);

      // Headlights at front (+dir * len/2), taillights at rear (-dir * len/2)
      dummy.scale.set(lightScale, lightScale, lightScale);
      dummy.position.set(c.x, roadY + 0.68, c.z + c.dir * (c.len * 0.5 + 0.06));
      dummy.updateMatrix();
      headInst.setMatrixAt(i, dummy.matrix);

      dummy.position.set(c.x, roadY + 0.72, c.z - c.dir * (c.len * 0.5 + 0.06));
      dummy.updateMatrix();
      tailInst.setMatrixAt(i, dummy.matrix);

      // Road light reflections stretched ahead & behind vehicle (dramatic on wet night road!)
      const poolStretch = 0.65 + wetness * 1.15;
      dummy.scale.set(1.0, 1.0, poolStretch);
      dummy.position.set(c.x, roadY + 0.08, c.z + c.dir * (c.len * 0.5 + 5.2 * poolStretch));
      dummy.updateMatrix();
      headPoolInst.setMatrixAt(i, dummy.matrix);

      dummy.position.set(c.x, roadY + 0.08, c.z - c.dir * (c.len * 0.5 + 3.8 * poolStretch));
      dummy.updateMatrix();
      tailPoolInst.setMatrixAt(i, dummy.matrix);
    }

    bodyInst.instanceMatrix.needsUpdate = true;
    cabinInst.instanceMatrix.needsUpdate = true;
    headInst.instanceMatrix.needsUpdate = true;
    tailInst.instanceMatrix.needsUpdate = true;
    headPoolInst.instanceMatrix.needsUpdate = true;
    tailPoolInst.instanceMatrix.needsUpdate = true;
  };

  return { group, update };
}

/**
 * 7. Promenade Walkers/Joggers, Beachgoers & Beach Umbrellas (weather & day-aware!)
 */
function createShoreLife() {
  const rand = seededRand(4411);
  const walkerCount = 72;
  const beachCount = 66;
  const umbrellaCount = 30;

  // Stylized high-readability human figure (crisp silhouette from 50 floors up)
  const personGeo = new THREE.CapsuleGeometry(0.36, 1.25, 4, 8);
  personGeo.translate(0, 1.0, 0);
  const personMat = new THREE.MeshStandardMaterial({ roughness: 0.78 });
  const walkerInst = new THREE.InstancedMesh(personGeo, personMat, walkerCount);
  const beachInst = new THREE.InstancedMesh(personGeo, personMat, beachCount);

  // Beach umbrellas (colorful coastal parasols)
  const umbGeo = new THREE.ConeGeometry(1.75, 0.55, 10);
  umbGeo.translate(0, 2.0, 0);
  const umbMat = new THREE.MeshStandardMaterial({ roughness: 0.85, side: THREE.DoubleSide });
  const umbInst = new THREE.InstancedMesh(umbGeo, umbMat, umbrellaCount);

  const clothCols = [0xf2ece0, 0xd85a4a, 0x3b72a8, 0xe8b24c, 0x2c343e, 0x5c8c72, 0xe87b64];
  const walkers = [];
  for (let i = 0; i < walkerCount; i++) {
    const isJogger = rand() > 0.62;
    walkers.push({
      x: -88.8 - rand() * 9.5,
      z: (rand() - 0.5) * 900,
      dir: rand() > 0.5 ? 1 : -1,
      speed: isJogger ? 3.1 + rand() * 0.9 : 1.15 + rand() * 0.55,
      phase: rand() * Math.PI * 2,
      thresh: i / walkerCount
    });
    walkerInst.setColorAt(i, new THREE.Color(clothCols[(rand() * clothCols.length) | 0]));
  }
  walkerInst.instanceColor.needsUpdate = true;

  const beachers = [];
  for (let i = 0; i < beachCount; i++) {
    const bx = -124 - rand() * 68;
    const t = THREE.MathUtils.clamp((-114.0 - bx) / 126.0, 0, 1);
    const by = -151.65 - Math.pow(t, 1.15) * 5.2;
    beachers.push({
      x: bx,
      y: by,
      z: (rand() - 0.5) * 760,
      driftDir: rand() > 0.5 ? 1 : -1,
      speed: rand() > 0.55 ? 0.55 + rand() * 0.5 : 0.0,
      thresh: i / beachCount
    });
    beachInst.setColorAt(i, new THREE.Color(clothCols[(rand() * clothCols.length) | 0]));
  }
  beachInst.instanceColor.needsUpdate = true;

  const umbrellas = [];
  const umbCols = [0xe85d4a, 0x2e82b8, 0xf2c14e, 0xf5f0e4, 0x3ca38c];
  for (let i = 0; i < umbrellaCount; i++) {
    const ux = -126 - rand() * 48;
    const t = THREE.MathUtils.clamp((-114.0 - ux) / 126.0, 0, 1);
    const uy = -151.65 - Math.pow(t, 1.15) * 5.2;
    umbrellas.push({
      x: ux,
      y: uy,
      z: (rand() - 0.5) * 620,
      thresh: i / umbrellaCount
    });
    umbInst.setColorAt(i, new THREE.Color(umbCols[i % umbCols.length]));
  }
  umbInst.instanceColor.needsUpdate = true;

  const group = new THREE.Group();
  group.add(walkerInst, beachInst, umbInst);
  const dummy = new THREE.Object3D();

  let lastUmbEff = -1;
  let lifeAcc = 0;

  const update = (dt, time, walkActivity, beachActivity, dayFactor) => {
    const effWalk = walkActivity * (0.28 + 0.72 * dayFactor);
    const effBeach = beachActivity * THREE.MathUtils.smoothstep(dayFactor, 0.08, 0.45);

    // Static beach umbrellas only update GPU matrices when weather/day visibility actually changes!
    if (Math.abs(effBeach - lastUmbEff) > 0.015) {
      lastUmbEff = effBeach;
      for (let i = 0; i < umbrellaCount; i++) {
        const u = umbrellas[i];
        const vis = u.thresh < effBeach ? 1.0 : 0.0;
        dummy.position.set(u.x, u.y, u.z);
        dummy.rotation.set(0, 0, 0);
        dummy.scale.set(vis, vis, vis);
        dummy.updateMatrix();
        umbInst.setMatrixAt(i, dummy.matrix);
      }
      umbInst.instanceMatrix.needsUpdate = true;
    }

    // Throttle 155m-distant pedestrian updates to ~30 Hz (imperceptible from 50th floor, halves matrix upload cost!)
    lifeAcc += dt;
    if (lifeAcc < 0.032) return;
    const stepDt = lifeAcc;
    lifeAcc = 0;

    for (let i = 0; i < walkerCount; i++) {
      const w = walkers[i];
      w.z += w.dir * w.speed * stepDt;
      if (w.z > 460) w.z -= 920;
      if (w.z < -460) w.z += 920;
      const vis = w.thresh < effWalk ? 1.0 : 0.0;
      const bob = Math.abs(Math.sin(time * (w.speed * 2.8) + w.phase)) * 0.16;
      dummy.position.set(w.x, SEA_Y + 3.52 + bob, w.z);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(vis, vis, vis);
      dummy.updateMatrix();
      walkerInst.setMatrixAt(i, dummy.matrix);
    }
    walkerInst.instanceMatrix.needsUpdate = true;

    for (let i = 0; i < beachCount; i++) {
      const b = beachers[i];
      b.z += b.driftDir * b.speed * stepDt;
      if (b.z > 390) b.z -= 780;
      if (b.z < -390) b.z += 780;
      const vis = b.thresh < effBeach ? 1.0 : 0.0;
      dummy.position.set(b.x, b.y, b.z);
      dummy.scale.set(vis, vis, vis);
      dummy.updateMatrix();
      beachInst.setMatrixAt(i, dummy.matrix);
    }
    beachInst.instanceMatrix.needsUpdate = true;
  };

  return { group, update };
}

/**
 * 8. Distant Coastal High-Rise Skyline (framed cleanly on North & South flanks,
 * keeping central Western ocean horizon completely open!)
 */
function createDistantSkyline() {
  const rand = seededRand(7123);
  const count = 88;
  const geo = new THREE.BoxGeometry(1, 1, 1);
  geo.translate(0, 0.5, 0);

  // Subtle facade window grid texture that glows warmly at dusk/night!
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 256;
  const g = c.getContext('2d');
  g.fillStyle = '#4c5564';
  g.fillRect(0, 0, 128, 256);
  const cEm = document.createElement('canvas');
  cEm.width = 128;
  cEm.height = 256;
  const gEm = cEm.getContext('2d');
  gEm.fillStyle = '#000000';
  gEm.fillRect(0, 0, 128, 256);

  for (let y = 6; y < 250; y += 10) {
    for (let x = 6; x < 122; x += 12) {
      g.fillStyle = rand() > 0.3 ? '#6d7a8a' : '#3a4250';
      g.fillRect(x, y, 8, 5);
      if (rand() > 0.62) {
        gEm.fillStyle = rand() > 0.35 ? '#ffd69a' : '#c8e0ff';
        gEm.fillRect(x, y, 8, 5);
      }
    }
  }
  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  const emMap = new THREE.CanvasTexture(cEm);
  emMap.colorSpace = THREE.SRGBColorSpace;

  const mat = new THREE.MeshStandardMaterial({
    map,
    emissiveMap: emMap,
    emissive: new THREE.Color(0xffd79e),
    emissiveIntensity: 0.2,
    roughness: 0.65,
    metalness: 0.25
  });

  const inst = new THREE.InstancedMesh(geo, mat, count);
  const dummy = new THREE.Object3D();

  for (let i = 0; i < count; i++) {
    // Half far North (Z: -380..-2200), half far South (Z: +380..+2200) — central West sea open!
    const side = i < count / 2 ? -1 : 1;
    const distZ = 380 + Math.pow(rand(), 1.25) * 1850;
    // Gentle coastal bay curve so far buildings recede softly toward west/east
    const bayCurveX = Math.pow(distZ / 2200, 1.8) * 180;
    const bx = -12 - bayCurveX + rand() * 140;
    const bw = 22 + rand() * 26;
    const bd = 22 + rand() * 28;
    const bh = 55 + Math.pow(rand(), 1.4) * 175;

    dummy.position.set(bx, SEA_Y + 3.0, side * distZ);
    dummy.rotation.set(0, (rand() - 0.5) * 0.2, 0);
    dummy.scale.set(bw, bh, bd);
    dummy.updateMatrix();
    inst.setMatrixAt(i, dummy.matrix);
  }
  inst.instanceMatrix.needsUpdate = true;

  return { mesh: inst, material: mat };
}

/**
 * 9. Ocean Boats with Animated Fading V-Wake & Occasional Distant Helicopter
 */
function createBoatsAndHelicopter() {
  const group = new THREE.Group();

  // --- Boats with V-shaped fading foamy wake ---
  const wakeMat = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uDayFactor: { value: 0.6 },
      uFogColor: { value: new THREE.Color(0xdba886) },
      uFogDensity: { value: 0.0002 }
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      varying vec3 vWorldPos;
      void main() {
        vUv = uv;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform float uDayFactor;
      uniform vec3 uFogColor;
      uniform float uFogDensity;
      varying vec2 vUv;
      varying vec3 vWorldPos;
      void main() {
        // vUv.y = 1 at stern, 0 at tail end where wake fades smoothly out!
        float along = vUv.y;
        float spread = abs(vUv.x - 0.5) * 2.0;
        float vEdge = 1.0 - along * 0.88;
        float arm = smoothstep(0.24, 0.02, abs(spread - vEdge * 0.72));
        float centerFoam = smoothstep(0.32, 0.0, spread) * pow(along, 1.4);
        float ripple = 0.75 + 0.25 * sin(along * 42.0 - uTime * 5.0);
        float alpha = (arm * 0.75 + centerFoam * 0.55) * pow(along, 0.85) * smoothstep(1.0, 0.94, along) * ripple;

        float camDist = length(cameraPosition - vWorldPos);
        float fogAmt = 1.0 - exp(-pow(camDist * uFogDensity * 1.15, 1.35));
        vec3 col = mix(vec3(0.38, 0.45, 0.52), vec3(0.95, 0.97, 0.99), 0.25 + 0.75 * uDayFactor);
        col = mix(col, uFogColor, clamp(fogAmt, 0.0, 0.95));
        gl_FragColor = vec4(col, alpha * 0.72);
      }
    `,
    transparent: true,
    depthWrite: false
  });

  const boats = [];
  const boatConfigs = [
    { x: -460, z: -220, dir: 1, speed: 9.5, scale: 1.0 },
    { x: -840, z: 360, dir: -1, speed: 12.0, scale: 1.35 },
    { x: -1320, z: -580, dir: 1, speed: 8.0, scale: 1.65 }
  ];

  const hullMat = new THREE.MeshStandardMaterial({ color: 0xf4f3ee, roughness: 0.35 });
  const darkTrim = new THREE.MeshStandardMaterial({ color: 0x1e2c3e, roughness: 0.3 });

  for (const cfg of boatConfigs) {
    const b = new THREE.Group();
    const hull = new THREE.Mesh(new THREE.BoxGeometry(4.2, 2.2, 16.0), hullMat);
    hull.position.y = 0.9;
    b.add(hull);
    const cabin = new THREE.Mesh(new THREE.BoxGeometry(3.2, 2.4, 7.5), darkTrim);
    cabin.position.set(0, 2.8, -1.0);
    b.add(cabin);
    const navLight = new THREE.Mesh(new THREE.SphereGeometry(0.45, 6, 6), new THREE.MeshBasicMaterial({ color: 0xfff2c6 }));
    navLight.position.set(0, 4.4, -1.0);
    b.add(navLight);

    // Trailing V-wake plane behind stern (-Z in local space when sailing +Z)
    const wake = new THREE.Mesh(new THREE.PlaneGeometry(24, 150), wakeMat);
    wake.rotation.x = -Math.PI / 2;
    wake.position.set(0, 0.35, -83);
    b.add(wake);

    b.scale.setScalar(cfg.scale);
    b.rotation.y = cfg.dir > 0 ? 0 : Math.PI;
    b.position.set(cfg.x, SEA_Y + 0.1, cfg.z);
    group.add(b);
    boats.push({ mesh: b, ...cfg, navLight });
  }

  // --- Occasional Distant Coastal Helicopter (spinning main & tail rotors + strobe!) ---
  const heli = new THREE.Group();
  const heliBodyMat = new THREE.MeshStandardMaterial({ color: 0x2a3342, roughness: 0.35, metalness: 0.45 });
  const heliAccentMat = new THREE.MeshStandardMaterial({ color: 0xd9483b, roughness: 0.35 });
  const fuse = new THREE.Mesh(new THREE.CapsuleGeometry(1.55, 4.6, 6, 12), heliBodyMat);
  fuse.rotation.x = Math.PI / 2;
  heli.add(fuse);
  const stripe = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.55, 4.2), heliAccentMat);
  heli.add(stripe);
  const tailBoom = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.62, 6.2, 8), heliBodyMat);
  tailBoom.rotation.x = Math.PI / 2;
  tailBoom.position.set(0, 0.3, -5.2);
  heli.add(tailBoom);
  const tailFin = new THREE.Mesh(new THREE.BoxGeometry(0.25, 2.2, 1.3), heliAccentMat);
  tailFin.position.set(0, 0.9, -8.0);
  heli.add(tailFin);

  // Main spinning rotor hub + twin long blades
  const mainRotor = new THREE.Group();
  mainRotor.position.set(0, 1.9, 0.4);
  const bladeMat = new THREE.MeshBasicMaterial({ color: 0x16181c, transparent: true, opacity: 0.78 });
  const b1 = new THREE.Mesh(new THREE.BoxGeometry(11.5, 0.08, 0.45), bladeMat);
  const b2 = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.08, 11.5), bladeMat);
  mainRotor.add(b1, b2);
  heli.add(mainRotor);

  // Tail rotor
  const tailRotor = new THREE.Mesh(new THREE.BoxGeometry(0.12, 2.1, 0.25), bladeMat);
  tailRotor.position.set(0.35, 0.9, -8.0);
  heli.add(tailRotor);

  // Blinking red anti-collision beacon
  const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.45, 8, 8), new THREE.MeshBasicMaterial({ color: 0xff2a20 }));
  beacon.position.set(0, -1.65, 0);
  heli.add(beacon);

  heli.scale.setScalar(1.35);
  heli.visible = false;
  group.add(heli);

  // Helicopter flight schedule (first pass after ~16s so observant visitors spot it, then every ~55-75s)
  const heliState = {
    active: false,
    cooldown: 18.0,
    x: -640,
    y: -15,
    z: -1600,
    dir: 1,
    speed: 44.0,
    worldPos: new THREE.Vector3(-640, -15, -1600)
  };

  const update = (dt, time, waveHeight, weatherWind) => {
    wakeMat.uniforms.uTime.value = time;

    // Boats bob gently with swells and hide/thin out slightly during severe typhoon
    for (const b of boats) {
      b.z += b.dir * b.speed * dt;
      if (b.z > 1950) b.z = -1950;
      if (b.z < -1950) b.z = 1950;
      const pitch = Math.sin(time * 1.4 + b.x * 0.03) * 0.03 * waveHeight;
      b.mesh.position.set(b.x, SEA_Y + 0.1 + Math.sin(time * 1.3 + b.z * 0.01) * 0.35 * waveHeight, b.z);
      b.mesh.rotation.x = pitch;
    }

    // Helicopter (grounded in extreme typhoon wind > 22 m/s!)
    if (!heliState.active) {
      if (weatherWind < 20.0) {
        heliState.cooldown -= dt;
        if (heliState.cooldown <= 0) {
          heliState.active = true;
          heliState.dir = Math.random() > 0.5 ? 1 : -1;
          heliState.x = -520 - Math.random() * 380;
          heliState.y = -32 + Math.random() * 68; // well below/around 50th floor altitude!
          heliState.z = -heliState.dir * 1650;
          heli.rotation.y = heliState.dir > 0 ? 0 : Math.PI;
          heli.visible = true;
        }
      }
    } else {
      heliState.z += heliState.dir * heliState.speed * dt;
      heli.position.set(heliState.x, heliState.y + Math.sin(time * 0.9) * 1.2, heliState.z);
      heliState.worldPos.copy(heli.position);
      mainRotor.rotation.y += dt * 32.0;
      tailRotor.rotation.x += dt * 48.0;
      beacon.visible = Math.sin(time * 7.0) > 0.25;
      if (Math.abs(heliState.z) > 1750) {
        heliState.active = false;
        heli.visible = false;
        heliState.cooldown = 52 + Math.random() * 28;
      }
    }
  };

  return { group, wakeMat, heliState, update };
}

/**
 * 10. 100% GPU Vertex-Shader Exterior Precipitation (ZERO per-frame JS loops or buffer uploads!)
 * Rain streaks & snowflakes strictly confined to X < -7.8 (NEVER enters apartment!)
 */
function createPrecipitationAndLightning() {
  const group = new THREE.Group();
  const rand = seededRand(5151);

  // --- GPU EXTERIOR RAIN STREAKS (X strictly in [-70, -8.0]) ---
  const rainCount = 2000;
  const rPos = new Float32Array(rainCount * 6);
  const rMeta = new Float32Array(rainCount * 6); // (speed, endFlag [0=bot, 1=top], rank [0..1]) per vertex
  for (let i = 0; i < rainCount; i++) {
    const rx = -8.0 - Math.pow(rand(), 1.65) * 62.0;
    const ry = rand() * 54.0;
    const rz = rand() * 58.0;
    const spd = 24.0 + rand() * 14.0;
    const rank = i / rainCount;
    for (let v = 0; v < 2; v++) {
      const idx = (i * 2 + v) * 3;
      rPos[idx + 0] = rx;
      rPos[idx + 1] = ry;
      rPos[idx + 2] = rz;
      rMeta[idx + 0] = spd;
      rMeta[idx + 1] = v;
      rMeta[idx + 2] = rank;
    }
  }
  const rainGeo = new THREE.BufferGeometry();
  rainGeo.setAttribute('position', new THREE.BufferAttribute(rPos, 3));
  rainGeo.setAttribute('aMeta', new THREE.BufferAttribute(rMeta, 3));

  const rainUniforms = {
    uTime: { value: 0 },
    uDensity: { value: 0 },
    uWindZ: { value: 0 },
    uStreakLen: { value: 1.4 },
    uSpeedScale: { value: 1.0 },
    uOpacity: { value: 0.0 }
  };
  const rainMat = new THREE.ShaderMaterial({
    uniforms: rainUniforms,
    vertexShader: /* glsl */ `
      attribute vec3 aMeta;
      uniform float uTime;
      uniform float uDensity;
      uniform float uWindZ;
      uniform float uStreakLen;
      uniform float uSpeedScale;
      varying float vKeep;
      void main() {
        float spd = aMeta.x * uSpeedScale;
        float isTop = aMeta.y;
        float rank = aMeta.z;
        vKeep = step(rank, uDensity);

        float y = mod(position.y - uTime * spd, 54.0) - 28.0;
        float z = mod(position.z + uTime * uWindZ, 58.0) - 29.0;
        float dz = (uWindZ / max(spd, 1.0)) * uStreakLen;
        vec3 wp = vec3(position.x, y + isTop * uStreakLen, z - isTop * dz);
        gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uOpacity;
      varying float vKeep;
      void main() {
        if (vKeep < 0.5) discard;
        gl_FragColor = vec4(0.82, 0.89, 0.96, uOpacity);
      }
    `,
    transparent: true,
    depthWrite: false
  });
  const rainMesh = new THREE.LineSegments(rainGeo, rainMat);
  rainMesh.frustumCulled = false;
  rainMesh.visible = false;
  group.add(rainMesh);

  // --- GPU EXTERIOR SNOWFLAKES (X strictly in [-80, -8.2]) ---
  const snowCount = 2000;
  const sPos = new Float32Array(snowCount * 3);
  const sMeta = new Float32Array(snowCount * 3); // (speedScale, phase, rank)
  for (let i = 0; i < snowCount; i++) {
    sPos[i * 3 + 0] = -8.2 - Math.pow(rand(), 1.45) * 72.0;
    sPos[i * 3 + 1] = rand() * 48.0;
    sPos[i * 3 + 2] = rand() * 64.0;
    sMeta[i * 3 + 0] = 0.7 + rand() * 0.9;
    sMeta[i * 3 + 1] = rand() * 6.2831;
    sMeta[i * 3 + 2] = i / snowCount;
  }
  const snowGeo = new THREE.BufferGeometry();
  snowGeo.setAttribute('position', new THREE.BufferAttribute(sPos, 3));
  snowGeo.setAttribute('aMeta', new THREE.BufferAttribute(sMeta, 3));

  const snowUniforms = {
    uTime: { value: 0 },
    uDensity: { value: 0 },
    uWindZ: { value: 0 },
    uFallSpeed: { value: 2.2 },
    uSize: { value: 18.0 },
    uOpacity: { value: 0.0 }
  };
  const snowMat = new THREE.ShaderMaterial({
    uniforms: snowUniforms,
    vertexShader: /* glsl */ `
      attribute vec3 aMeta;
      uniform float uTime;
      uniform float uDensity;
      uniform float uWindZ;
      uniform float uFallSpeed;
      uniform float uSize;
      varying float vKeep;
      void main() {
        vKeep = step(aMeta.z, uDensity);
        float y = mod(position.y - uTime * uFallSpeed * aMeta.x, 48.0) - 24.0;
        float z = mod(position.z + uTime * uWindZ + sin(uTime * 1.4 + aMeta.y) * 1.2, 64.0) - 32.0;
        vec4 mv = viewMatrix * vec4(position.x, y, z, 1.0);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = clamp(uSize * (16.0 / max(-mv.z, 2.0)), 1.5, 10.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uOpacity;
      varying float vKeep;
      void main() {
        if (vKeep < 0.5) discard;
        float d = length(gl_PointCoord - 0.5);
        float a = smoothstep(0.5, 0.12, d) * uOpacity;
        if (a < 0.02) discard;
        gl_FragColor = vec4(0.96, 0.98, 1.0, a);
      }
    `,
    transparent: true,
    depthWrite: false
  });
  const snowMesh = new THREE.Points(snowGeo, snowMat);
  snowMesh.frustumCulled = false;
  snowMesh.visible = false;
  group.add(snowMesh);

  // --- JAGGED 3D DISTANT LIGHTNING BOLT ---
  const boltGeo = new THREE.BufferGeometry();
  const boltVerts = new Float32Array(18 * 3);
  boltGeo.setAttribute('position', new THREE.BufferAttribute(boltVerts, 3));
  const boltMat = new THREE.LineBasicMaterial({
    color: 0xdaf0ff,
    transparent: true,
    opacity: 0.0
  });
  const boltMesh = new THREE.Line(boltGeo, boltMat);
  boltMesh.frustumCulled = false;
  group.add(boltMesh);

  let lastFlash = 0;

  const update = (dt, time, weather, dayFactor, lightningFlash, lightningPos, qualityScale) => {
    // 1. GPU Rain Streaks (ZERO JS particle loop!)
    const rainAmt = weather.rain;
    rainMesh.visible = rainAmt > 0.02;
    if (rainMesh.visible) {
      rainUniforms.uTime.value = time;
      rainUniforms.uDensity.value = THREE.MathUtils.clamp(rainAmt * 1.1, 0.18, 1.0) * qualityScale;
      rainUniforms.uWindZ.value = weather.windTilt * 16.5;
      rainUniforms.uStreakLen.value = 0.85 + rainAmt * 1.45;
      rainUniforms.uSpeedScale.value = 0.85 + rainAmt * 0.65;
      rainUniforms.uOpacity.value = THREE.MathUtils.clamp(rainAmt * (0.28 + 0.34 * dayFactor + lightningFlash * 0.45), 0, 0.72);
    }

    // 2. GPU Snowflakes (ZERO JS particle loop!)
    const snowAmt = weather.snow;
    snowMesh.visible = snowAmt > 0.02;
    if (snowMesh.visible) {
      snowUniforms.uTime.value = time;
      snowUniforms.uDensity.value = THREE.MathUtils.clamp(snowAmt * 1.05, 0.2, 1.0) * qualityScale;
      snowUniforms.uWindZ.value = weather.windTilt * 8.5;
      snowUniforms.uFallSpeed.value = 1.5 + snowAmt * 2.2;
      snowUniforms.uSize.value = 5.5 + snowAmt * 4.5;
      snowUniforms.uOpacity.value = THREE.MathUtils.clamp(snowAmt * (0.48 + 0.42 * dayFactor), 0, 0.90);
    }

    // 3. Lightning Bolt geometry regenerated cleanly on fresh flash peak
    if (lightningFlash > 0.75 && lastFlash <= 0.75) {
      const arr = boltGeo.attributes.position.array;
      let bx = lightningPos.x;
      let by = lightningPos.y + 180;
      let bz = lightningPos.z;
      for (let i = 0; i < 18; i++) {
        arr[i * 3 + 0] = bx;
        arr[i * 3 + 1] = by;
        arr[i * 3 + 2] = bz;
        by -= 30.0;
        bx += (Math.random() - 0.5) * 45;
        bz += (Math.random() - 0.5) * 70;
      }
      boltGeo.attributes.position.needsUpdate = true;
    }
    lastFlash = lightningFlash;
    boltMesh.visible = lightningFlash > 0.08;
    boltMat.opacity = THREE.MathUtils.clamp(lightningFlash * 1.2, 0, 1);
  };

  return { group, update };
}

/**
 * Master Exterior World Builder (Gold Coast 50th-floor panorama!)
 */
export function buildExterior(scene) {
  const root = new THREE.Group();
  root.name = 'GoldCoastExterior';
  scene.add(root);

  const sky = createSkyDome();
  const ocean = createOcean();
  const beach = createBeach();
  const esplanade = createEsplanadeAndRoad();
  const palms = createPalmTrees();
  const traffic = createTraffic();
  const life = createShoreLife();
  const skyline = createDistantSkyline();
  const boats = createBoatsAndHelicopter();
  const precip = createPrecipitationAndLightning();

  root.add(
    sky.mesh,
    ocean.mesh,
    beach.mesh,
    esplanade.group,
    palms.group,
    traffic.group,
    life.group,
    skyline.mesh,
    boats.group,
    precip.group
  );

  const windOffset = new THREE.Vector2(0, 0);
  const fogColor = new THREE.Color();

  const update = (dt, time, solar, weather, lightningFlash, lightningPos, qualityScale = 1.0) => {
    // Advance cloud & cloud-shadow drift coherently with wind speed
    const drift = dt * (0.008 + weather.windSpeed * 0.0022);
    windOffset.x += drift * 0.45;
    windOffset.y += drift * 0.90;

    // Unified atmospheric horizon fog color reacting to time-of-day AND weather (haze, snow, storm!)
    fogColor.copy(solar.skyHorizon);
    const stormGrey = new THREE.Color(0x28323e).multiplyScalar(0.24 + 0.76 * solar.dayFactor);
    fogColor.lerp(stormGrey, weather.stormDark * 0.78);
    const hazeAmber = new THREE.Color(0xb8a38b).multiplyScalar(0.20 + 0.80 * solar.dayFactor);
    fogColor.lerp(hazeAmber, weather.hazeWarmth * 0.72);
    const snowMist = new THREE.Color(0xc4d0dc).multiplyScalar(0.24 + 0.76 * solar.dayFactor);
    fogColor.lerp(snowMist, weather.coldTint * 0.65);

    // Sync scene FogExp2 for distant skyscrapers & urban elements
    if (scene.fog) {
      scene.fog.color.copy(fogColor);
      scene.fog.density = weather.fogDensity * 0.95;
    }

    // Update Sky Dome
    const su = sky.uniforms;
    su.uTime.value = time;
    su.uSunDir.value.copy(solar.sunDir);
    su.uSunColor.value.copy(solar.sunColor);
    su.uZenithColor.value.copy(solar.skyZenith);
    su.uHorizonColor.value.copy(solar.skyHorizon);
    su.uFogColor.value.copy(fogColor);
    su.uFogDensity.value = weather.fogDensity;
    su.uCloudCover.value = weather.cloudCover;
    su.uStormDark.value = weather.stormDark;
    su.uHazeWarmth.value = weather.hazeWarmth;
    su.uColdTint.value = weather.coldTint;
    su.uDayFactor.value = solar.dayFactor;
    su.uSunsetFactor.value = solar.sunsetFactor;
    su.uNightFactor.value = solar.nightFactor;
    su.uSunOcclusion.value = weather.sunOcclusion;
    su.uWindOffset.value.copy(windOffset);
    su.uLightning.value = lightningFlash;
    su.uLightningDir.value.copy(lightningPos).normalize();

    // Update Ocean Shader
    const ou = ocean.uniforms;
    ou.uTime.value = time;
    ou.uSunDir.value.copy(solar.sunDir);
    ou.uSunColor.value.copy(solar.sunColor);
    ou.uSkyZenith.value.copy(solar.skyZenith);
    ou.uSkyHorizon.value.copy(fogColor);
    ou.uFogColor.value.copy(fogColor);
    ou.uFogDensity.value = weather.fogDensity;
    ou.uWaveHeight.value = weather.waveHeight;
    ou.uChop.value = weather.chop;
    ou.uWhitecaps.value = weather.whitecaps;
    ou.uCloudShadows.value = weather.cloudShadows;
    ou.uWindOffset.value.copy(windOffset);
    ou.uDayFactor.value = solar.dayFactor;
    ou.uSunsetFactor.value = solar.sunsetFactor;
    ou.uNightFactor.value = solar.nightFactor;
    ou.uSunOcclusion.value = weather.sunOcclusion;
    ou.uColdTint.value = weather.coldTint;
    ou.uLightning.value = lightningFlash;

    // Update Beach Wet-Sand Shader
    const bu = beach.uniforms;
    bu.uTime.value = time;
    bu.uSunDir.value.copy(solar.sunDir);
    bu.uSunColor.value.copy(solar.sunColor);
    bu.uSkyHorizon.value.copy(fogColor);
    bu.uFogColor.value.copy(fogColor);
    bu.uFogDensity.value = weather.fogDensity;
    bu.uDayFactor.value = solar.dayFactor;
    bu.uSunsetFactor.value = solar.sunsetFactor;
    bu.uSunOcclusion.value = weather.sunOcclusion;
    bu.uWetness.value = weather.wetness;
    bu.uCloudShadows.value = weather.cloudShadows;
    bu.uWindOffset.value.copy(windOffset);

    // Update Road Shader & Streetlamps
    const ru = esplanade.roadUniforms;
    ru.uWetness.value = weather.wetness;
    ru.uNightFactor.value = solar.nightFactor;
    ru.uDayFactor.value = solar.dayFactor;
    ru.uSunDir.value.copy(solar.sunDir);
    ru.uSunColor.value.copy(solar.sunColor);
    ru.uSkyHorizon.value.copy(fogColor);
    ru.uFogColor.value.copy(fogColor);
    ru.uFogDensity.value = weather.fogDensity;
    const lampBrightness = 0.25 + 0.75 * Math.max(solar.nightFactor, weather.stormDark * 0.65);
    esplanade.lampOrbMat.color.setRGB(1.0 * lampBrightness, 0.81 * lampBrightness, 0.52 * lampBrightness);

    // Update Palm Wind Bend
    const pu = palms.windUniforms;
    pu.uTime.value = time;
    pu.uWindSpeed.value = weather.windSpeed;
    pu.uDayFactor.value = solar.dayFactor;
    pu.uSunsetColor.value.copy(solar.sunColor);
    pu.uSunsetFactor.value = solar.sunsetFactor;
    pu.uFogColor.value.copy(fogColor);
    pu.uFogDensity.value = weather.fogDensity;

    // Update Skyline night glow
    skyline.material.emissiveIntensity = 0.05 + 1.35 * solar.nightFactor + 0.3 * weather.stormDark;

    // Update Boats wake uniforms
    boats.wakeMat.uniforms.uDayFactor.value = solar.dayFactor;
    boats.wakeMat.uniforms.uFogColor.value.copy(fogColor);
    boats.wakeMat.uniforms.uFogDensity.value = weather.fogDensity;

    // Update Dynamic Entities
    traffic.update(dt, solar.nightFactor, weather.wetness);
    life.update(dt, time, weather.walkActivity, weather.beachActivity, solar.dayFactor);
    boats.update(dt, time, weather.waveHeight, weather.windSpeed);
    precip.update(dt, time, weather, solar.dayFactor, lightningFlash, lightningPos, qualityScale);

    return { fogColor };
  };

  return {
    root,
    sky,
    ocean,
    heliState: boats.heliState,
    envHideGroups: [precip.group, life.group, traffic.group],
    update
  };
}
