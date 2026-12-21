import * as THREE from 'three';
import { MBP } from '../config/geometry';
import { MacBookMaterialLibrary } from './materials';
import { createRoundedRectShape } from './chassisBuilder';

/**
 * Build crisp vector Apple silhouette logo (upright, bite on right +X, leaf top +Y).
 * Scaled cleanly to ~42 mm tall centered on the 16-inch MacBook Pro aluminum lid.
 */
function createAppleLogoShapes(): THREE.Shape[] {
  const scale = 0.44; // maps ~100-unit SVG design space to ~44 mm tall
  const cx = 50;
  const cy = 54;
  const pt = (x: number, y: number): [number, number] => [(x - cx) * scale, (cy - y) * scale];

  // Classic balanced bitten apple body silhouette
  const body = new THREE.Shape();
  body.moveTo(...pt(76.5, 53.5));
  body.bezierCurveTo(...pt(76.4, 41.8), ...pt(86.1, 36.1), ...pt(86.5, 35.8));
  body.bezierCurveTo(...pt(81.0, 27.8), ...pt(72.5, 26.7), ...pt(69.5, 26.5));
  body.bezierCurveTo(...pt(62.3, 25.8), ...pt(55.4, 30.8), ...pt(51.7, 30.8));
  body.bezierCurveTo(...pt(48.0, 30.8), ...pt(42.3, 26.6), ...pt(36.2, 26.7));
  body.bezierCurveTo(...pt(28.3, 26.8), ...pt(21.0, 31.3), ...pt(17.0, 38.3));
  body.bezierCurveTo(...pt(8.8, 52.6), ...pt(14.9, 73.7), ...pt(22.8, 85.2));
  body.bezierCurveTo(...pt(26.7, 90.8), ...pt(31.3, 97.1), ...pt(37.4, 96.9));
  body.bezierCurveTo(...pt(43.3, 96.7), ...pt(45.5, 93.1), ...pt(52.6, 93.1));
  body.bezierCurveTo(...pt(59.7, 93.1), ...pt(61.7, 96.9), ...pt(67.9, 96.8));
  body.bezierCurveTo(...pt(74.3, 96.7), ...pt(78.3, 91.0), ...pt(82.1, 85.4));
  body.bezierCurveTo(...pt(86.6, 78.8), ...pt(88.5, 72.4), ...pt(88.6, 72.1));
  body.bezierCurveTo(...pt(88.4, 72.0), ...pt(76.6, 67.5), ...pt(76.5, 53.5));
  body.closePath();

  // Detached tilted leaf above top indentation
  const leaf = new THREE.Shape();
  leaf.moveTo(...pt(64.8, 19.6));
  leaf.bezierCurveTo(...pt(68.1, 15.6), ...pt(70.3, 10.0), ...pt(69.7, 4.4));
  leaf.bezierCurveTo(...pt(64.9, 4.6), ...pt(59.1, 7.6), ...pt(55.7, 11.6));
  leaf.bezierCurveTo(...pt(52.7, 15.1), ...pt(50.1, 20.8), ...pt(50.8, 26.2));
  leaf.bezierCurveTo(...pt(56.1, 26.6), ...pt(61.5, 23.5), ...pt(64.8, 19.6));
  leaf.closePath();

  return [body, leaf];
}

/**
 * Create the black glass bezel face with an EXACT active-screen aperture hole:
 * - Rounded top corners (R = 4.8 mm)
 * - Sharp 90° bottom corners
 * - Authentic centered top camera notch (37.0 x 6.4 mm, R = 2.2 mm bottom corners)
 */
function createDisplayBezelGeometry(activeCenterOffsetY: number): THREE.BufferGeometry {
  const outerW = MBP.WIDTH - 2.4;
  const outerH = MBP.DEPTH - 2.4;
  const outerR = MBP.CORNER_RADIUS - 1.2;

  const shape = createRoundedRectShape(outerW, outerH, outerR, 0, 0);

  // Active display aperture centered at (0, activeCenterOffsetY)
  // Shape coords: +Y = toward front/top edge of lid, -Y = toward hinge/chin
  const hw = MBP.DISPLAY_ACTIVE_W / 2; // 172.8
  const hh = MBP.DISPLAY_ACTIVE_H / 2; // 111.7
  const cy = activeCenterOffsetY;
  const yBot = cy - hh;
  const yTop = cy + hh;
  const rTop = MBP.DISPLAY_TOP_CORNER_R; // 4.8

  const nhw = MBP.NOTCH_W / 2; // 18.5
  const nh = MBP.NOTCH_H; // 6.4
  const nr = MBP.NOTCH_CORNER_R; // 2.2

  // Clockwise hole winding for ShapeGeometry
  const hole = new THREE.Path();
  // Start bottom-left sharp corner -> go up left edge -> top-left curve -> notch -> top-right curve -> bottom-right sharp corner
  hole.moveTo(-hw, yBot);
  hole.lineTo(-hw, yTop - rTop);
  hole.quadraticCurveTo(-hw, yTop, -hw + rTop, yTop);
  // Across top-left edge to notch left shoulder
  hole.lineTo(-nhw - 1.0, yTop);
  hole.quadraticCurveTo(-nhw, yTop, -nhw, yTop - 1.0);
  // Down left side of notch -> rounded bottom-left corner of notch
  hole.lineTo(-nhw, yTop - nh + nr);
  hole.quadraticCurveTo(-nhw, yTop - nh, -nhw + nr, yTop - nh);
  // Across bottom of notch -> rounded bottom-right corner of notch
  hole.lineTo(nhw - nr, yTop - nh);
  hole.quadraticCurveTo(nhw, yTop - nh, nhw, yTop - nh + nr);
  // Up right side of notch -> top-right shoulder
  hole.lineTo(nhw, yTop - 1.0);
  hole.quadraticCurveTo(nhw, yTop, nhw + 1.0, yTop);
  // Across top-right edge -> rounded top-right corner
  hole.lineTo(hw - rTop, yTop);
  hole.quadraticCurveTo(hw, yTop, hw, yTop - rTop);
  // Down right edge -> bottom-right sharp corner -> close to bottom-left
  hole.lineTo(hw, yBot);
  hole.closePath();

  shape.holes.push(hole);
  return new THREE.ShapeGeometry(shape, 18);
}

/**
 * Custom WebGL alpha punch-through shader:
 * Writes depth normally (so anything in front of the screen properly occludes it),
 * while writing vec4(0,0,0,0) with NoBlending so the synchronized CSS3D macOS DOM shines cleanly through!
 */
function createScreenCutoutMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    vertexShader: `
      void main() {
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      void main() {
        gl_FragColor = vec4(0.0, 0.0, 0.0, 0.0);
      }
    `,
    transparent: true,
    blending: THREE.NoBlending,
    depthTest: true,
    depthWrite: true,
    side: THREE.FrontSide,
  });
}

export interface DisplayBuildResult {
  lidPivotGroup: THREE.Group;
  screenAnchorLocalPos: THREE.Vector3;
  screenGlassMesh: THREE.Mesh;
  screenDimMesh: THREE.Mesh;
  screenCutoutMesh: THREE.Mesh;
  lidDragHandleMesh: THREE.Mesh;
  highlightRegistry: Map<string, THREE.Object3D>;
}

export function buildDisplayLid(mats: MacBookMaterialLibrary): DisplayBuildResult {
  const lidPivotGroup = new THREE.Group();
  lidPivotGroup.name = 'MacBookLidPivot';
  lidPivotGroup.position.set(0, MBP.HINGE_AXIS_Y, MBP.HINGE_AXIS_Z);

  const highlightRegistry = new Map<string, THREE.Object3D>();

  // Local coordinates inside lidPivotGroup when closed (angle = 0°):
  // Z: rear = -4.65, front = +243.45, center = +119.40 (depth = 248.1 mm)
  // Y: bottom = +1.10 (glass side), top = +5.40 (aluminum back side), height = 4.30 mm
  const zCenter = MBP.HALF_D - 4.65; // +119.40
  const yBottom = MBP.LID_BOTTOM_Y - MBP.HINGE_AXIS_Y; // +1.10
  const yTop = MBP.LID_TOP_Y - MBP.HINGE_AXIS_Y; // +5.40

  // 1. Sculpted CNC Aluminum Lid Shell (ExtrudeGeometry with clean top-rim bevel)
  const bevel = 1.05;
  const shellShape = createRoundedRectShape(
    MBP.WIDTH - bevel * 2,
    MBP.DEPTH - bevel * 2,
    MBP.CORNER_RADIUS - bevel
  );
  const lidCoreThickness = MBP.LID_HEIGHT - bevel - 0.15; // leaves smooth curved outer top bevel + crisp flat glass seat
  const shellGeo = new THREE.ExtrudeGeometry(shellShape, {
    depth: lidCoreThickness,
    bevelEnabled: true,
    bevelSegments: 6,
    steps: 1,
    bevelSize: bevel,
    bevelThickness: bevel,
    curveSegments: 22,
  });
  // ExtrudeGeometry extrudes from z=0 to z=+depth with bevels at [-bevelThickness, depth+bevelThickness].
  // Flatten the bottom bevel on the screen-facing side (z < 0) so the lid sits flush against the rubber gasket!
  const posAttr = shellGeo.attributes.position;
  for (let i = 0; i < posAttr.count; i++) {
    const zVal = posAttr.getZ(i);
    if (zVal < 0) {
      // Tighten bottom edge bevel to a subtle 0.25 mm CNC micro-chamfer
      posAttr.setZ(i, zVal * 0.24);
    }
  }
  shellGeo.computeVertexNormals();
  // Rotate so extrusion +Z points along local +Y (from glass face up to lid back!)
  shellGeo.rotateX(-Math.PI / 2);
  // Shift so inner front aluminum wall sits cleanly BEHIND the screen cutout & glass stack (yBottom + 0.48 -> yTop)
  const bb = new THREE.Box3().setFromBufferAttribute(shellGeo.attributes.position as THREE.BufferAttribute);
  const scaleY = (yTop - (yBottom + 0.48)) / (bb.max.y - bb.min.y);
  shellGeo.scale(1, scaleY, 1);
  shellGeo.computeBoundingBox();
  const yShift = yBottom + 0.48 - shellGeo.boundingBox!.min.y;
  shellGeo.translate(0, yShift, zCenter);

  const lidShellMesh = new THREE.Mesh(shellGeo, mats.aluminumLid);
  lidShellMesh.name = 'LidAluminumShell';
  lidShellMesh.castShadow = true;
  lidShellMesh.receiveShadow = true;
  lidPivotGroup.add(lidShellMesh);

  // 2. Perimeter Black Rubber Screen Gasket Lip (subtle 1.2 mm ring seated at yBottom)
  const gasketOuter = createRoundedRectShape(MBP.WIDTH - 0.7, MBP.DEPTH - 0.7, MBP.CORNER_RADIUS - 0.4);
  const gasketInner = new THREE.Path(
    createRoundedRectShape(MBP.WIDTH - 2.6, MBP.DEPTH - 2.6, MBP.CORNER_RADIUS - 1.3)
      .getPoints(32)
      .reverse()
  );
  gasketOuter.holes.push(gasketInner);
  const gasketGeo = new THREE.ExtrudeGeometry(gasketOuter, {
    depth: 0.35,
    bevelEnabled: false,
    curveSegments: 16,
  });
  gasketGeo.rotateX(Math.PI / 2); // extrude toward -Y slightly from yBottom+0.25 down to yBottom-0.1
  const gasketMesh = new THREE.Mesh(gasketGeo, mats.rubberGasket);
  gasketMesh.position.set(0, yBottom + 0.26, zCenter);
  lidPivotGroup.add(gasketMesh);

  // 3. Rear Mirror-Polished Metallic Apple Logo (flush inlaid at yTop, upright & right-handed when viewed from rear!)
  const logoShapes = createAppleLogoShapes();
  const logoGeo = new THREE.ExtrudeGeometry(logoShapes, {
    depth: 0.09,
    bevelEnabled: false,
    curveSegments: 24,
  });
  // Transform upright 2D logo (+X bite, +Y leaf, +Z normal) -> (-X bite, +Z leaf, +Y outward normal)
  logoGeo.rotateY(Math.PI);
  logoGeo.rotateX(Math.PI / 2);
  const logoMesh = new THREE.Mesh(logoGeo, mats.appleLogo);
  logoMesh.name = 'AppleLogoInlay';
  logoMesh.position.set(0, yTop + 0.02, zCenter);
  lidPivotGroup.add(logoMesh);

  // 4. Active Screen Center Position in lidPivotGroup Local Space
  // Top edge of lid is z = +243.45. Top margin = 5.05 mm -> top of active display is z = 238.40.
  // Active height = 223.4 mm -> bottom of active display is z = 15.00.
  // Center Z of active display = (238.40 + 15.00) / 2 = 126.70 mm!
  const activeCenterZ = 243.45 - MBP.DISPLAY_TOP_MARGIN - MBP.DISPLAY_ACTIVE_H / 2; // 126.70
  const activeOffsetFromLidCenter = activeCenterZ - zCenter; // +7.30 mm toward top/front

  // 5. Black Glass Bezel + Rounded Top Corners + Camera Notch (faces local -Y => +Z when open!)
  const bezelGeo = createDisplayBezelGeometry(activeOffsetFromLidCenter);
  // Rotate +PI/2 around X: plane +X stays +X, plane +Y maps to local +Z (top of screen), normal +Z maps to local -Y!
  bezelGeo.rotateX(Math.PI / 2);
  const bezelMesh = new THREE.Mesh(bezelGeo, mats.screenBezel);
  bezelMesh.name = 'DisplayBlackBezel';
  bezelMesh.position.set(0, yBottom + 0.04, zCenter);
  bezelMesh.renderOrder = 2;
  lidPivotGroup.add(bezelMesh);
  highlightRegistry.set('screen-bezel', bezelMesh);

  // 6. 12MP Center Stage Camera Optical Assembly inside the Notch
  const notchCenterZ = 243.45 - MBP.DISPLAY_TOP_MARGIN - MBP.NOTCH_H / 2; // 235.20
  const cameraGroup = new THREE.Group();
  cameraGroup.name = 'CenterStageCameraModule';
  cameraGroup.position.set(0, yBottom + 0.01, notchCenterZ);

  // Outer anodized camera bezel ring
  const camOuterRing = new THREE.Mesh(
    new THREE.RingGeometry(1.15, 1.55, 24),
    mats.touchIdRing
  );
  camOuterRing.rotation.x = Math.PI / 2;
  cameraGroup.add(camOuterRing);

  // Inner optical multi-coated sapphire glass dome
  const camLens = new THREE.Mesh(
    new THREE.CircleGeometry(1.15, 24),
    mats.cameraLensGlass
  );
  camLens.rotation.x = Math.PI / 2;
  camLens.position.y = 0.01;
  cameraGroup.add(camLens);

  // Tiny centered blue-violet aperture reflection pupil
  const camPupil = new THREE.Mesh(
    new THREE.CircleGeometry(0.46, 16),
    new THREE.MeshBasicMaterial({ color: 0x203568 })
  );
  camPupil.rotation.x = Math.PI / 2;
  camPupil.position.y = -0.01;
  cameraGroup.add(camPupil);

  // Subtle ambient light sensor dark dot (left of lens) & green privacy LED (right of lens)
  const alsDot = new THREE.Mesh(new THREE.CircleGeometry(0.42, 14), mats.portCavity);
  alsDot.rotation.x = Math.PI / 2;
  alsDot.position.set(-4.6, -0.01, 0);
  cameraGroup.add(alsDot);

  const privacyLed = new THREE.Mesh(new THREE.CircleGeometry(0.36, 14), mats.cameraLed);
  privacyLed.rotation.x = Math.PI / 2;
  privacyLed.position.set(4.6, -0.01, 0);
  cameraGroup.add(privacyLed);

  lidPivotGroup.add(cameraGroup);
  highlightRegistry.set('notch', camOuterRing);

  // 7. WebGL Alpha Punch-Through Cutout Mesh (exact active screen rectangle: cleanly IN FRONT of lidShell yBottom+0.48, BEHIND bezel yBottom+0.04!)
  const screenCutoutGeo = new THREE.PlaneGeometry(MBP.DISPLAY_ACTIVE_W + 0.4, MBP.DISPLAY_ACTIVE_H + 0.4);
  screenCutoutGeo.rotateX(Math.PI / 2);
  const screenCutoutMesh = new THREE.Mesh(screenCutoutGeo, createScreenCutoutMaterial());
  screenCutoutMesh.name = 'ScreenAlphaCutout';
  screenCutoutMesh.position.set(0, yBottom + 0.24, activeCenterZ);
  screenCutoutMesh.renderOrder = 1; // renders AFTER opaque studio floor & lidShell, punches alpha=0 window to CSS3D!
  lidPivotGroup.add(screenCutoutMesh);

  // 8. Brightness / Sleep Dimming Veil + Real Specular Glass Reflection Layer OVER the punched cutout
  const glassPlaneGeo = new THREE.PlaneGeometry(MBP.DISPLAY_ACTIVE_W - 0.1, MBP.DISPLAY_ACTIVE_H - 0.1);
  glassPlaneGeo.rotateX(Math.PI / 2);

  const screenDimMesh = new THREE.Mesh(glassPlaneGeo, mats.screenDimVeil);
  screenDimMesh.name = 'ScreenDimVeil';
  screenDimMesh.position.set(0, yBottom + 0.15, activeCenterZ);
  screenDimMesh.renderOrder = 3;
  lidPivotGroup.add(screenDimMesh);

  const screenGlassMesh = new THREE.Mesh(glassPlaneGeo, mats.screenGlassOverlay);
  screenGlassMesh.name = 'ScreenSpecularGlass';
  screenGlassMesh.position.set(0, yBottom + 0.10, activeCenterZ);
  screenGlassMesh.renderOrder = 4;
  lidPivotGroup.add(screenGlassMesh);

  // 9. Black Cylindrical Clutch Hinge Barrel (connects lid seamlessly into rear hinge recess bay!)
  const hingeBarrelGeo = new THREE.CylinderGeometry(
    MBP.HINGE_BARREL_R,
    MBP.HINGE_BARREL_R,
    MBP.HINGE_BARREL_W,
    24
  );
  hingeBarrelGeo.rotateZ(Math.PI / 2);
  const hingeBarrel = new THREE.Mesh(hingeBarrelGeo, mats.hingePlastic);
  hingeBarrel.name = 'ClutchHingeBarrel';
  hingeBarrel.position.set(0, 0.25, -0.35);
  hingeBarrel.castShadow = true;
  lidPivotGroup.add(hingeBarrel);

  // Precision aluminum bridge skirt connecting hinge barrel to lower rear chin of lid
  const hingeBridge = new THREE.Mesh(
    new THREE.BoxGeometry(MBP.HINGE_BARREL_W, 2.2, 5.2),
    mats.hingePlastic
  );
  hingeBridge.position.set(0, 1.35, 1.6);
  lidPivotGroup.add(hingeBridge);

  // 10. Invisible ergonomic raycast strip along the top edge of the lid for direct mouse lid-dragging!
  const dragStripGeo = new THREE.BoxGeometry(MBP.WIDTH, 9.0, 22.0);
  const dragStripMat = new THREE.MeshBasicMaterial({ visible: false });
  const lidDragHandleMesh = new THREE.Mesh(dragStripGeo, dragStripMat);
  lidDragHandleMesh.name = 'LidDragHandle';
  lidDragHandleMesh.position.set(0, yBottom + 2.5, 236.0);
  lidPivotGroup.add(lidDragHandleMesh);

  const screenAnchorLocalPos = new THREE.Vector3(0, yBottom + 0.24, activeCenterZ);

  return {
    lidPivotGroup,
    screenAnchorLocalPos,
    screenGlassMesh,
    screenDimMesh,
    screenCutoutMesh,
    lidDragHandleMesh,
    highlightRegistry,
  };
}
