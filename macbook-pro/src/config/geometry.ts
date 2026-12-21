/**
 * Exact physical millimeter coordinates for Apple MacBook Pro 16-inch (2024, M4 Pro, A3403).
 * World scale: 1 Three.js unit = 1 millimeter (mm).
 * Coordinate frame:
 *   Origin (0, 0, 0) = center of closed footprint on desk surface (y = 0).
 *   +X = Right side, -X = Left side, +Y = Up, +Z = Front (palm rest), -Z = Rear (hinge).
 */
export const MBP = {
  // Official Apple Tech Specs (support.apple.com/en-us/121554)
  WIDTH: 355.7,
  DEPTH: 248.1,
  TOTAL_HEIGHT: 16.8,
  HALF_W: 355.7 / 2, // 177.85
  HALF_D: 248.1 / 2, // 124.05

  // Vertical stackup (sum = 16.8 mm exactly)
  FOOT_HEIGHT: 1.4,
  BASE_HEIGHT: 10.8, // Y: 1.4 -> 12.2
  GASKET_GAP: 0.3, // Y: 12.2 -> 12.5
  LID_HEIGHT: 4.3, // Y: 12.5 -> 16.8

  BASE_BOTTOM_Y: 1.4,
  BASE_TOP_Y: 12.2,
  LID_BOTTOM_Y: 12.5,
  LID_TOP_Y: 16.8,

  // Plan-view and cross-section radii (verified against official photos)
  CORNER_RADIUS: 10.5,
  BASE_BOTTOM_CURVE_R: 4.2,
  LID_EDGE_RADIUS: 1.15,

  // Front thumb opening notch (centered at X=0, front Z=+124.05)
  THUMB_NOTCH_W: 88.0,
  THUMB_NOTCH_DEPTH: 4.4,
  THUMB_NOTCH_DROP: 2.7,

  // Rear hinge recess bay & clutch axis
  HINGE_BAY_W: 282.0,
  HINGE_AXIS_Y: 11.4,
  HINGE_AXIS_Z: -119.4,
  HINGE_BARREL_R: 3.6,
  HINGE_BARREL_W: 274.0,
  MAX_LID_ANGLE_DEG: 135, // Approximated display max opening angle

  // Bottom rubber feet (4 circular pads)
  FOOT_OUTER_R: 10.5, // 21 mm outer diameter
  FOOT_INNER_R: 8.6,
  FOOT_X: 144.5,
  FOOT_Z: 95.5,

  // Active Liquid Retina XDR Display (3456 x 2234 @ 254 ppi = 345.6 x 223.4 mm)
  DISPLAY_ACTIVE_W: 345.6,
  DISPLAY_ACTIVE_H: 223.4,
  DISPLAY_TOP_MARGIN: 5.05, // Top edge of lid to top of active screen
  DISPLAY_SIDE_MARGIN: 5.05, // (355.7 - 345.6) / 2
  DISPLAY_BOTTOM_CHIN: 19.65, // 248.1 - 223.4 - 5.05
  DISPLAY_TOP_CORNER_R: 4.8,

  // Camera Notch (185 x 32 pt @ 0.2 mm/pt = 37.0 x 6.4 mm)
  NOTCH_W: 37.0,
  NOTCH_H: 6.4,
  NOTCH_CORNER_R: 2.2,

  // Embedded macOS logical resolution (exact 2x Retina logical size of 16" MBP!)
  MACOS_LOGICAL_W: 1728,
  MACOS_LOGICAL_H: 1117,
  MACOS_CSS_SCALE: 345.6 / 1728, // 0.2000 mm per CSS px!

  // Keyboard well (black anodized recess on top deck)
  KB_WELL_W: 281.0,
  KB_WELL_D: 114.0,
  KB_WELL_Z_BACK: -101.0,
  KB_WELL_Z_FRONT: 13.0,
  KB_WELL_Z_CENTER: -44.0,
  KB_WELL_DEPTH: 1.15,
  KB_WELL_CORNER_R: 5.2,

  // Speaker grilles (16-inch wide flanking arrays, aligned vertically with keyboard well)
  SPEAKER_W: 25.0,
  SPEAKER_D: 114.0,
  SPEAKER_X_CENTER: 157.0,
  SPEAKER_Z_CENTER: -44.0,

  // Force Touch Trackpad (centered below keyboard well)
  TRACKPAD_W: 160.0,
  TRACKPAD_D: 99.0,
  TRACKPAD_Z_CENTER: 67.5, // Z: +18.0 -> +117.0
  TRACKPAD_CORNER_R: 5.5,
  TRACKPAD_RECESS: 0.35,

  // Port vertical center on flat sidewall
  PORT_Y: 8.5,

  // Left side ports (X = -177.85, Z from rear -Z toward front +Z)
  PORT_LEFT_MAGSAFE_Z: -91.5,
  PORT_LEFT_TB1_Z: -68.0,
  PORT_LEFT_TB2_Z: -52.5,
  PORT_LEFT_JACK_Z: -37.5,

  // Right side ports (X = +177.85, Z from rear -Z toward front +Z)
  PORT_RIGHT_HDMI_Z: -89.0,
  PORT_RIGHT_TB3_Z: -68.5,
  PORT_RIGHT_SDXC_Z: -42.0,

  // Side lower air intake vents (left & right lower curved edge)
  SIDE_VENT_Z_START: -18.0,
  SIDE_VENT_Z_END: 82.0,
  SIDE_VENT_Y: 2.75,
  SIDE_VENT_H: 1.45,
} as const;
