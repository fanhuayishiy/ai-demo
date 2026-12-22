import * as THREE from 'three';

export const WEATHER_PRESETS = {
  clear: {
    name: '晴天',
    desc: '晴朗微风 · 海面金光',
    cloudCover: 0.14,
    cloudShadows: 0.10,
    sunOcclusion: 0.0,
    fogDensity: 0.00018,
    hazeWarmth: 0.12,
    coldTint: 0.0,
    stormDark: 0.0,
    windSpeed: 3.8,
    windTilt: 0.12,
    rain: 0.0,
    snow: 0.0,
    waveHeight: 1.0,
    chop: 0.32,
    whitecaps: 0.14,
    wetness: 0.0,
    lightningRate: 0.0,
    beachActivity: 1.0,
    walkActivity: 1.0
  },
  cloudy: {
    name: '多云',
    desc: '流云掠海 · 柔和天光',
    cloudCover: 0.72,
    cloudShadows: 0.90,
    sunOcclusion: 0.50,
    fogDensity: 0.00028,
    hazeWarmth: 0.08,
    coldTint: 0.10,
    stormDark: 0.18,
    windSpeed: 6.0,
    windTilt: 0.22,
    rain: 0.0,
    snow: 0.0,
    waveHeight: 1.30,
    chop: 0.48,
    whitecaps: 0.22,
    wetness: 0.0,
    lightningRate: 0.0,
    beachActivity: 0.78,
    walkActivity: 0.88
  },
  light_rain: {
    name: '小雨',
    desc: '细雨点窗 · 海岸微湿',
    cloudCover: 0.86,
    cloudShadows: 0.35,
    sunOcclusion: 0.80,
    fogDensity: 0.00050,
    hazeWarmth: 0.0,
    coldTint: 0.22,
    stormDark: 0.42,
    windSpeed: 7.2,
    windTilt: 0.30,
    rain: 0.36,
    snow: 0.0,
    waveHeight: 1.55,
    chop: 0.62,
    whitecaps: 0.32,
    wetness: 0.48,
    lightningRate: 0.0,
    beachActivity: 0.14,
    walkActivity: 0.40
  },
  heavy_rain: {
    name: '大雨',
    desc: '雨柱滑落 · 街面映灯',
    cloudCover: 0.96,
    cloudShadows: 0.20,
    sunOcclusion: 0.94,
    fogDensity: 0.00090,
    hazeWarmth: 0.0,
    coldTint: 0.28,
    stormDark: 0.68,
    windSpeed: 12.0,
    windTilt: 0.58,
    rain: 0.86,
    snow: 0.0,
    waveHeight: 2.25,
    chop: 0.92,
    whitecaps: 0.56,
    wetness: 0.96,
    lightningRate: 0.0,
    beachActivity: 0.02,
    walkActivity: 0.10
  },
  thunderstorm: {
    name: '雷暴雨',
    desc: '闪电照云 · 远雷滚动',
    cloudCover: 1.0,
    cloudShadows: 0.15,
    sunOcclusion: 0.97,
    fogDensity: 0.00112,
    hazeWarmth: 0.0,
    coldTint: 0.34,
    stormDark: 0.84,
    windSpeed: 16.5,
    windTilt: 0.76,
    rain: 0.94,
    snow: 0.0,
    waveHeight: 2.95,
    chop: 1.25,
    whitecaps: 0.78,
    wetness: 1.0,
    lightningRate: 1.0,
    beachActivity: 0.0,
    walkActivity: 0.04
  },
  light_snow: {
    name: '小雪',
    desc: '轻雪飘飞 · 冷色海天',
    cloudCover: 0.82,
    cloudShadows: 0.25,
    sunOcclusion: 0.70,
    fogDensity: 0.00068,
    hazeWarmth: 0.0,
    coldTint: 0.76,
    stormDark: 0.28,
    windSpeed: 4.8,
    windTilt: 0.24,
    rain: 0.0,
    snow: 0.38,
    waveHeight: 1.15,
    chop: 0.42,
    whitecaps: 0.18,
    wetness: 0.18,
    lightningRate: 0.0,
    beachActivity: 0.03,
    walkActivity: 0.32
  },
  heavy_snow: {
    name: '大雪',
    desc: '风雪斜飞 · 视距骤降',
    cloudCover: 0.98,
    cloudShadows: 0.10,
    sunOcclusion: 0.92,
    fogDensity: 0.00188,
    hazeWarmth: 0.0,
    coldTint: 1.0,
    stormDark: 0.46,
    windSpeed: 14.0,
    windTilt: 0.82,
    rain: 0.0,
    snow: 1.0,
    waveHeight: 1.80,
    chop: 0.82,
    whitecaps: 0.38,
    wetness: 0.26,
    lightningRate: 0.0,
    beachActivity: 0.0,
    walkActivity: 0.06
  },
  haze: {
    name: '雾霾',
    desc: '空气滞浊 · 远景渐隐',
    cloudCover: 0.46,
    cloudShadows: 0.18,
    sunOcclusion: 0.58,
    fogDensity: 0.00245,
    hazeWarmth: 0.90,
    coldTint: 0.0,
    stormDark: 0.26,
    windSpeed: 2.0,
    windTilt: 0.06,
    rain: 0.0,
    snow: 0.0,
    waveHeight: 0.82,
    chop: 0.22,
    whitecaps: 0.08,
    wetness: 0.0,
    lightningRate: 0.0,
    beachActivity: 0.42,
    walkActivity: 0.54
  },
  typhoon: {
    name: '台风',
    desc: '狂风掀树 · 巨浪白沫',
    cloudCover: 1.0,
    cloudShadows: 0.10,
    sunOcclusion: 0.98,
    fogDensity: 0.00148,
    hazeWarmth: 0.0,
    coldTint: 0.32,
    stormDark: 0.82,
    windSpeed: 28.0,
    windTilt: 1.25,
    rain: 1.0,
    snow: 0.0,
    waveHeight: 4.5,
    chop: 1.85,
    whitecaps: 1.0,
    wetness: 1.0,
    lightningRate: 0.35,
    beachActivity: 0.0,
    walkActivity: 0.0
  }
};

const NUMERIC_KEYS = [
  'cloudCover', 'cloudShadows', 'sunOcclusion', 'fogDensity',
  'hazeWarmth', 'coldTint', 'stormDark', 'windSpeed', 'windTilt',
  'rain', 'snow', 'waveHeight', 'chop', 'whitecaps', 'wetness',
  'lightningRate', 'beachActivity', 'walkActivity'
];

/**
 * Compute physically coherent West-setting solar direction & lighting colors for any hour [0, 24).
 * Sunrise ~06:00 East (+X), Noon 12:00 Overhead-North, Sunset 18:00 Due West (-X) over the ocean!
 * Default 17:40 (17.67) places the sun ~4.5 deg above the Western sea horizon for dramatic golden shafts.
 */
export function computeSolarState(hour) {
  const h = ((hour % 24) + 24) % 24;
  // Angle along solar day: 6:00 -> 0 (East), 12:00 -> PI/2 (Noon), 18:00 -> PI (West sunset)
  const dayAngle = ((h - 6.0) / 12.0) * Math.PI;
  const sinElev = Math.sin(dayAngle);
  const cosAz = Math.cos(dayAngle); // +1 at 6:00 East (+X), 0 at noon, -1 at 18:00 West (-X)

  // Slight Southern-Hemisphere (Gold Coast) northward tilt at noon (~22 deg)
  const elev = Math.asin(THREE.MathUtils.clamp(sinElev * 0.92, -0.95, 0.95));
  const cosE = Math.cos(elev);
  const sunX = cosAz * cosE;
  const sunY = Math.sin(elev);
  // Slight gentle north offset at sunset so sun sits near center-north of the wide panoramic West window
  const sunZ = -0.34 * Math.sin(Math.max(0, dayAngle)) - 0.07;

  const sunDir = new THREE.Vector3(sunX, sunY, sunZ).normalize();
  const elevDeg = THREE.MathUtils.radToDeg(Math.asin(THREE.MathUtils.clamp(sunDir.y, -1, 1)));

  // Smooth daylight, sunset glow, twilight, and night curves
  const dayFactor = THREE.MathUtils.smoothstep(elevDeg, -2.5, 16.0);
  const directSunFactor = THREE.MathUtils.smoothstep(elevDeg, -0.9, 1.8);
  const sunsetFactor =
    THREE.MathUtils.smoothstep(elevDeg, -7.5, 1.0) *
    (1.0 - THREE.MathUtils.smoothstep(elevDeg, 6.0, 22.0));
  const blueHourFactor =
    THREE.MathUtils.smoothstep(elevDeg, -14.0, -3.5) *
    (1.0 - THREE.MathUtils.smoothstep(elevDeg, -2.0, 4.0));
  const nightFactor = 1.0 - THREE.MathUtils.smoothstep(elevDeg, -9.0, 1.5);

  // Sun color transitions physically: deep crimson-orange near horizon -> warm gold -> crisp 5600K daylight
  const sunColor = new THREE.Color();
  const cHorizon = new THREE.Color(0xff5e24);
  const cGolden = new THREE.Color(0xffb15c);
  const cDay = new THREE.Color(0xfff4e4);
  if (elevDeg < 6.5) {
    sunColor.lerpColors(cHorizon, cGolden, THREE.MathUtils.smoothstep(elevDeg, -1.0, 6.5));
  } else {
    sunColor.lerpColors(cGolden, cDay, THREE.MathUtils.smoothstep(elevDeg, 6.5, 26.0));
  }

  // Sky zenith & horizon base colors before weather modulation
  const zenithDay = new THREE.Color(0x2862a8);
  const zenithSunset = new THREE.Color(0x243b6b);
  const zenithNight = new THREE.Color(0x050914);
  const skyZenith = new THREE.Color().lerpColors(zenithNight, zenithSunset, THREE.MathUtils.smoothstep(elevDeg, -11, 0));
  skyZenith.lerp(zenithDay, THREE.MathUtils.smoothstep(elevDeg, 2, 22));

  const horizDay = new THREE.Color(0x9ec8e8);
  const horizSunset = new THREE.Color(0xff8e47);
  const horizBlue = new THREE.Color(0x2d4874);
  const horizNight = new THREE.Color(0x0c1524);
  const skyHorizon = new THREE.Color().lerpColors(horizNight, horizBlue, THREE.MathUtils.smoothstep(elevDeg, -14, -5));
  skyHorizon.lerp(horizSunset, sunsetFactor * 0.92);
  skyHorizon.lerp(horizDay, THREE.MathUtils.smoothstep(elevDeg, 6, 24));

  // Readable Chinese phase label
  let phaseLabel = '深夜';
  if (h >= 5.2 && h < 6.4) phaseLabel = '黎明';
  else if (h >= 6.4 && h < 9.5) phaseLabel = '清晨';
  else if (h >= 9.5 && h < 15.2) phaseLabel = '正午';
  else if (h >= 15.2 && h < 17.3) phaseLabel = '午后';
  else if (h >= 17.3 && h < 17.88) phaseLabel = '日落前';
  else if (h >= 17.88 && h < 18.14) phaseLabel = '落日入海';
  else if (h >= 18.14 && h < 18.55) phaseLabel = '晚霞余晖';
  else if (h >= 18.55 && h < 19.35) phaseLabel = '蓝调时刻';

  return {
    hour: h,
    sunDir,
    elevDeg,
    dayFactor,
    directSunFactor,
    sunsetFactor,
    blueHourFactor,
    nightFactor,
    sunColor,
    skyZenith,
    skyHorizon,
    phaseLabel
  };
}

/**
 * Stateful weather interpolator + stochastic lightning & delayed thunder scheduler.
 */
export class WeatherController {
  constructor(initialKey = 'clear') {
    this.targetKey = initialKey;
    this.current = { ...WEATHER_PRESETS[initialKey] };
    // Smooth multi-second transition rate (~3.5s to reach ~97%)
    this.transitionRate = 1.0;

    // Lightning state
    this.lightningFlash = 0;
    this.lightningCooldown = 3.0;
    this.lightningPos = new THREE.Vector3(-1200, 120, -200);
    this.pendingThunders = []; // { delay, distance, pan, intensity }
    this.onThunder = null;
  }

  setWeather(key, immediate = false) {
    if (!WEATHER_PRESETS[key]) return;
    this.targetKey = key;
    if (immediate) {
      Object.assign(this.current, WEATHER_PRESETS[key]);
      this.lightningCooldown = 1.6;
    } else if (key === 'thunderstorm') {
      // Trigger a dramatic first strike promptly after switching into thunderstorm
      this.lightningCooldown = Math.min(this.lightningCooldown, 1.8);
    }
  }

  triggerLightningNow() {
    const dist = 1200 + Math.random() * 2400; // 1.2km - 3.6km offshore
    const zPos = (Math.random() - 0.5) * 2600;
    this.lightningPos.set(-dist, 160 + Math.random() * 140, zPos);
    this.lightningFlash = 1.0;
    // Physically delayed thunder (~1.1s to 4.4s mapped cleanly from storm distance!)
    const delay = THREE.MathUtils.clamp(dist / 820, 0.9, 4.4);
    const pan = THREE.MathUtils.clamp(zPos / 1800, -0.85, 0.85);
    const intensity = THREE.MathUtils.clamp(1.25 - dist / 4200, 0.45, 1.0);
    this.pendingThunders.push({ delay, distance: dist, pan, intensity });
  }

  update(dt) {
    const target = WEATHER_PRESETS[this.targetKey];
    const alpha = 1.0 - Math.exp(-dt * this.transitionRate);
    for (const k of NUMERIC_KEYS) {
      this.current[k] = THREE.MathUtils.lerp(this.current[k], target[k], alpha);
    }
    this.current.name = target.name;
    this.current.desc = target.desc;

    // Decay lightning flash with realistic double-flicker tail
    if (this.lightningFlash > 0.001) {
      this.lightningFlash = Math.max(0, this.lightningFlash - dt * 4.2);
    }

    // Schedule storm lightning
    if (this.current.lightningRate > 0.15) {
      this.lightningCooldown -= dt * this.current.lightningRate;
      if (this.lightningCooldown <= 0) {
        this.triggerLightningNow();
        this.lightningCooldown = 4.5 + Math.random() * 6.5;
      }
    }

    // Fire delayed thunder callbacks
    for (let i = this.pendingThunders.length - 1; i >= 0; i--) {
      const th = this.pendingThunders[i];
      th.delay -= dt;
      if (th.delay <= 0) {
        if (this.onThunder) this.onThunder(th);
        this.pendingThunders.splice(i, 1);
      }
    }
  }
}
