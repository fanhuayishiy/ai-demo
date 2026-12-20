import * as THREE from 'three';
import { LightingMode } from '../data/types';
import { buildEarthTextures } from '../materials/proceduralTextures';

export interface OrbitalEnvironmentSystem {
  envGroup: THREE.Group;
  studioGroup: THREE.Group;
  sunLight: THREE.DirectionalLight;
  setMode: (mode: LightingMode) => void;
  setSunDirection: (dir: THREE.Vector3) => void;
  update: (dt: number) => void;
}

const ATMOSPHERE_VERTEX_SHADER = /* glsl */ `
  varying vec3 vNormalWorld;
  varying vec3 vViewDir;
  void main() {
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vNormalWorld = normalize(mat3(modelMatrix) * normal);
    vViewDir = normalize(cameraPosition - worldPos.xyz);
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

const ATMOSPHERE_FRAGMENT_SHADER = /* glsl */ `
  uniform vec3 uSunDir;
  uniform vec3 uGlowColor;
  varying vec3 vNormalWorld;
  varying vec3 vViewDir;
  void main() {
    float ndotv = clamp(dot(vNormalWorld, vViewDir), 0.0, 1.0);
    float fresnel = pow(1.0 - ndotv, 3.4);
    float sunFactor = smoothstep(-0.35, 0.55, dot(vNormalWorld, normalize(uSunDir)));
    float intensity = fresnel * (0.28 + 0.95 * sunFactor);
    vec3 col = mix(vec3(0.12, 0.45, 0.92), uGlowColor, fresnel);
    gl_FragColor = vec4(col * intensity * 1.35, clamp(intensity, 0.0, 0.95));
  }
`;

/** Builds a clean procedural studio reflection environment using PMREMGenerator */
function buildStudioPMREM(renderer: THREE.WebGLRenderer): THREE.Texture {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x0d1522);

  // Soft overhead & side light panels for metallic specular highlights
  const panelMat1 = new THREE.MeshBasicMaterial({ color: 0xffffff });
  const panelMat2 = new THREE.MeshBasicMaterial({ color: 0x8cc8ff });
  const panelMat3 = new THREE.MeshBasicMaterial({ color: 0xffd79b });

  const topPanel = new THREE.Mesh(new THREE.PlaneGeometry(18, 18), panelMat1);
  topPanel.position.set(0, 12, 0);
  topPanel.rotation.x = Math.PI / 2;
  envScene.add(topPanel);

  const sideBlue = new THREE.Mesh(new THREE.PlaneGeometry(16, 10), panelMat2);
  sideBlue.position.set(-14, -4, 6);
  sideBlue.lookAt(0, 0, 0);
  envScene.add(sideBlue);

  const sideWarm = new THREE.Mesh(new THREE.PlaneGeometry(14, 10), panelMat3);
  sideWarm.position.set(14, 5, -10);
  sideWarm.lookAt(0, 0, 0);
  envScene.add(sideWarm);

  const rt = pmrem.fromScene(envScene, 0.04);
  pmrem.dispose();
  return rt.texture;
}

export function createOrbitalEnvironment(
  scene: THREE.Scene,
  renderer: THREE.WebGLRenderer
): OrbitalEnvironmentSystem {
  const envGroup = new THREE.Group();
  envGroup.name = 'LEO_Orbital_Environment';
  scene.add(envGroup);

  const studioGroup = new THREE.Group();
  studioGroup.name = 'Engineering_Studio_Environment';
  studioGroup.visible = false;
  scene.add(studioGroup);

  // Shared environment reflection map so metallic Whipple shields & MLI gleam in both modes
  const studioEnvMap = buildStudioPMREM(renderer);
  scene.environment = studioEnvMap;
  scene.environmentIntensity = 0.62;

  // =========================================================================
  // 1. Orbital Sun + Earth Albedo Bounce Lighting
  // =========================================================================
  const sunLight = new THREE.DirectionalLight(0xfff5e6, 3.1);
  sunLight.position.set(120, 108, -138);
  sunLight.castShadow = true;
  sunLight.shadow.mapSize.set(2048, 2048);
  sunLight.shadow.camera.near = 10;
  sunLight.shadow.camera.far = 360;
  const d = 72;
  sunLight.shadow.camera.left = -d;
  sunLight.shadow.camera.right = d;
  sunLight.shadow.camera.top = d;
  sunLight.shadow.camera.bottom = -d;
  sunLight.shadow.bias = -0.0005;
  sunLight.shadow.normalBias = 0.06;
  envGroup.add(sunLight);

  // Authentic Earth Albedo Blue Bounce Light shining UP from Nadir (-Y)!
  const earthBounceLight = new THREE.DirectionalLight(0x4b9ae8, 1.05);
  earthBounceLight.position.set(0, -140, 12);
  envGroup.add(earthBounceLight);

  const orbitalHemi = new THREE.HemisphereLight(0x6d82a3, 0x3b7ec7, 0.56);
  envGroup.add(orbitalHemi);

  // =========================================================================
  // 2. Curved 400 km LEO Earth + Dynamic Clouds + Fresnel Atmosphere Shader
  // =========================================================================
  const EARTH_RADIUS = 3800;
  const EARTH_CENTER = new THREE.Vector3(0, -(EARTH_RADIUS + 255), 340);

  const { earthMap, earthRoughness, cloudMap } = buildEarthTextures();

  const earthMesh = new THREE.Mesh(
    new THREE.SphereGeometry(EARTH_RADIUS, 96, 64),
    new THREE.MeshStandardMaterial({
      map: earthMap,
      roughnessMap: earthRoughness,
      roughness: 0.72,
      metalness: 0.06
    })
  );
  earthMesh.position.copy(EARTH_CENTER);
  earthMesh.rotation.set(0.28, -1.1, 0.14);
  envGroup.add(earthMesh);

  const cloudMesh = new THREE.Mesh(
    new THREE.SphereGeometry(EARTH_RADIUS + 8, 96, 64),
    new THREE.MeshStandardMaterial({
      map: cloudMap,
      transparent: true,
      opacity: 0.78,
      depthWrite: false,
      roughness: 0.92,
      metalness: 0.0
    })
  );
  cloudMesh.position.copy(EARTH_CENTER);
  cloudMesh.rotation.set(0.28, -0.9, 0.14);
  envGroup.add(cloudMesh);

  const atmosUniforms = {
    uSunDir: { value: sunLight.position.clone().normalize() },
    uGlowColor: { value: new THREE.Color(0x5ec4ff) }
  };
  const atmosphereMesh = new THREE.Mesh(
    new THREE.SphereGeometry(EARTH_RADIUS + 34, 96, 64),
    new THREE.ShaderMaterial({
      vertexShader: ATMOSPHERE_VERTEX_SHADER,
      fragmentShader: ATMOSPHERE_FRAGMENT_SHADER,
      uniforms: atmosUniforms,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.FrontSide
    })
  );
  atmosphereMesh.position.copy(EARTH_CENTER);
  envGroup.add(atmosphereMesh);

  // =========================================================================
  // 3. Deep-Space Multi-Temperature Starfield
  // =========================================================================
  const starCount = 3600;
  const starPos = new Float32Array(starCount * 3);
  const starCol = new Float32Array(starCount * 3);
  let seed = 4219;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  for (let i = 0; i < starCount; i++) {
    const u = rand();
    const v = rand();
    const theta = u * Math.PI * 2;
    const phi = Math.acos(2 * v - 1);
    const rad = 1800 + rand() * 800;
    starPos[i * 3] = rad * Math.sin(phi) * Math.cos(theta);
    starPos[i * 3 + 1] = rad * Math.cos(phi);
    starPos[i * 3 + 2] = rad * Math.sin(phi) * Math.sin(theta);

    const temp = rand();
    const br = 0.55 + rand() * 0.45;
    if (temp < 0.25) {
      starCol[i * 3] = br * 0.78;
      starCol[i * 3 + 1] = br * 0.88;
      starCol[i * 3 + 2] = br;
    } else if (temp > 0.82) {
      starCol[i * 3] = br;
      starCol[i * 3 + 1] = br * 0.9;
      starCol[i * 3 + 2] = br * 0.72;
    } else {
      starCol[i * 3] = br;
      starCol[i * 3 + 1] = br;
      starCol[i * 3 + 2] = br;
    }
  }
  const starGeom = new THREE.BufferGeometry();
  starGeom.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
  starGeom.setAttribute('color', new THREE.BufferAttribute(starCol, 3));
  const stars = new THREE.Points(
    starGeom,
    new THREE.PointsMaterial({
      size: 2.4,
      vertexColors: true,
      transparent: true,
      opacity: 0.92,
      sizeAttenuation: false
    })
  );
  envGroup.add(stars);

  // =========================================================================
  // 4. Engineering Studio Inspection Lighting + Metric Reference Grid
  // =========================================================================
  const keyStudio = new THREE.DirectionalLight(0xffffff, 2.0);
  keyStudio.position.set(65, 85, -75);
  keyStudio.castShadow = true;
  keyStudio.shadow.mapSize.set(2048, 2048);
  keyStudio.shadow.camera.left = -d;
  keyStudio.shadow.camera.right = d;
  keyStudio.shadow.camera.top = d;
  keyStudio.shadow.camera.bottom = -d;
  studioGroup.add(keyStudio);

  const fillStudio = new THREE.DirectionalLight(0xc2dcf8, 1.15);
  fillStudio.position.set(-70, -35, 65);
  studioGroup.add(fillStudio);

  const rimStudio = new THREE.DirectionalLight(0xffe7c2, 0.85);
  rimStudio.position.set(10, 40, 95);
  studioGroup.add(rimStudio);

  const studioAmbient = new THREE.HemisphereLight(0xdce8f8, 0x263244, 0.78);
  studioGroup.add(studioAmbient);

  // 1:1 Metric 160m x 160m technical reference grid at y = -34 m
  const grid = new THREE.GridHelper(160, 32, 0x3b82f6, 0x1e2d42);
  grid.position.y = -34;
  (grid.material as THREE.Material).transparent = true;
  (grid.material as THREE.Material).opacity = 0.42;
  studioGroup.add(grid);

  const setMode = (mode: LightingMode) => {
    const isOrbital = mode === 'orbital';
    envGroup.visible = isOrbital;
    studioGroup.visible = !isOrbital;
    scene.background = new THREE.Color(isOrbital ? 0x03060c : 0x0d1420);
    scene.environmentIntensity = isOrbital ? 0.56 : 0.95;
  };

  const setSunDirection = (dir: THREE.Vector3) => {
    const unit = dir.clone().normalize();
    sunLight.position.copy(unit).multiplyScalar(220);
    atmosUniforms.uSunDir.value.copy(unit);
  };

  setMode('orbital');

  return {
    envGroup,
    studioGroup,
    sunLight,
    setMode,
    setSunDirection,
    update: (dt: number) => {
      if (envGroup.visible) {
        // Subtle authentic orbital drift of Earth surface and cloud layer (~7.66 km/s orbital sweep)
        earthMesh.rotation.x -= dt * 0.0042;
        cloudMesh.rotation.x -= dt * 0.0051;
        cloudMesh.rotation.y += dt * 0.0014;
      }
    }
  };
}
