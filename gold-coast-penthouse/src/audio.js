import * as THREE from 'three';
import { APT } from './architecture.js';

/**
 * 100% Offline Procedural Web Audio Spatial Soundscape:
 * - Distant muffled ocean surf (filtered through closed 50th-floor glazing, clearer near West glass)
 * - Coastal high-rise wind pressure & subtle seal whistle
 * - Close-up crisp rain patter & stochastic raindrops tapping the outer glass
 * - Faint distant low-pass coastal traffic hum
 * - Distance-delayed rolling low-frequency thunder
 * - 3D stereo-panned distance-attenuated helicopter rotor pass-by
 */
export class SoundscapeEngine {
  constructor() {
    this.ctx = null;
    this.started = false;
    this.volume = 0.75;
    this.muted = false;
    this.dropCooldown = 0;
    this.nodes = {};
  }

  init() {
    if (this.started) {
      if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
      return;
    }
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    this.ctx = ctx;
    this.started = true;

    // Master output bus
    const master = ctx.createGain();
    master.gain.value = this.muted ? 0 : this.volume;
    master.connect(ctx.destination);
    this.nodes.master = master;

    // Generate shared reusable stereo-friendly noise buffers (pink/brown/white)
    const makeNoiseBuffer = (type, seconds = 5) => {
      const len = Math.floor(ctx.sampleRate * seconds);
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = buf.getChannelData(0);
      let b0 = 0, b1 = 0, b2 = 0, lastOut = 0;
      for (let i = 0; i < len; i++) {
        const white = Math.random() * 2 - 1;
        if (type === 'white') {
          data[i] = white * 0.5;
        } else if (type === 'pink') {
          b0 = 0.99765 * b0 + white * 0.099046;
          b1 = 0.96300 * b1 + white * 0.2965164;
          b2 = 0.57000 * b2 + white * 1.0526913;
          data[i] = (b0 + b1 + b2 + white * 0.1848) * 0.12;
        } else {
          // brown noise
          lastOut = (lastOut + 0.02 * white) / 1.02;
          data[i] = lastOut * 2.8;
        }
      }
      return buf;
    };

    const pinkBuf = makeNoiseBuffer('pink', 6);
    const brownBuf = makeNoiseBuffer('brown', 6);
    const whiteBuf = makeNoiseBuffer('white', 4);
    this.nodes.whiteBuf = whiteBuf;
    this.nodes.brownBuf = brownBuf;

    const makeLoop = (buf) => {
      const src = ctx.createBufferSource();
      src.buffer = buf;
      src.loop = true;
      src.start();
      return src;
    };

    // 1. DISTANT MUFFLED OCEAN SURF (closed high-rise glazing -> warm lowpass 240-580Hz + slow surf LFO)
    const oceanSrc = makeLoop(brownBuf);
    const oceanFilter = ctx.createBiquadFilter();
    oceanFilter.type = 'lowpass';
    oceanFilter.frequency.value = 340;
    oceanFilter.Q.value = 0.6;
    const oceanWaveGain = ctx.createGain();
    oceanWaveGain.gain.value = 0.55;
    // Slow LFO breathing like rhythmic rolling Pacific swells
    const surfLfo = ctx.createOscillator();
    surfLfo.frequency.value = 0.12;
    const surfLfoDepth = ctx.createGain();
    surfLfoDepth.gain.value = 0.22;
    surfLfo.connect(surfLfoDepth).connect(oceanWaveGain.gain);
    surfLfo.start();
    const oceanGain = ctx.createGain();
    oceanGain.gain.value = 0.12;
    oceanSrc.connect(oceanFilter).connect(oceanWaveGain).connect(oceanGain).connect(master);
    this.nodes.oceanFilter = oceanFilter;
    this.nodes.oceanGain = oceanGain;

    // 2. COASTAL HIGH-RISE WIND (low pressure rumble + faint window-frame whistle in strong gales)
    const windSrc = makeLoop(pinkBuf);
    const windLow = ctx.createBiquadFilter();
    windLow.type = 'bandpass';
    windLow.frequency.value = 145;
    windLow.Q.value = 1.4;
    const windGain = ctx.createGain();
    windGain.gain.value = 0.04;
    windSrc.connect(windLow).connect(windGain).connect(master);

    const whistleSrc = makeLoop(whiteBuf);
    const whistleFilt = ctx.createBiquadFilter();
    whistleFilt.type = 'bandpass';
    whistleFilt.frequency.value = 620;
    whistleFilt.Q.value = 14.0;
    const whistleGain = ctx.createGain();
    whistleGain.gain.value = 0.0;
    whistleSrc.connect(whistleFilt).connect(whistleGain).connect(master);
    this.nodes.windLow = windLow;
    this.nodes.windGain = windGain;
    this.nodes.whistleFilt = whistleFilt;
    this.nodes.whistleGain = whistleGain;

    // 3. CLOSE-UP RAIN ON WEST GLASS (closer & crisper 1.6-4.8kHz patter vs muffled distant ocean!)
    const rainSrc = makeLoop(whiteBuf);
    const rainBand = ctx.createBiquadFilter();
    rainBand.type = 'bandpass';
    rainBand.frequency.value = 2800;
    rainBand.Q.value = 0.7;
    const rainGain = ctx.createGain();
    rainGain.gain.value = 0.0;
    rainSrc.connect(rainBand).connect(rainGain).connect(master);
    this.nodes.rainBand = rainBand;
    this.nodes.rainGain = rainGain;

    // 4. FAINT DISTANT COASTAL TRAFFIC HUM (160-320Hz muffled rumble)
    const trafSrc = makeLoop(pinkBuf);
    const trafFilt = ctx.createBiquadFilter();
    trafFilt.type = 'bandpass';
    trafFilt.frequency.value = 210;
    trafFilt.Q.value = 0.9;
    const trafGain = ctx.createGain();
    trafGain.gain.value = 0.025;
    trafSrc.connect(trafFilt).connect(trafGain).connect(master);
    this.nodes.trafFilt = trafFilt;
    this.nodes.trafGain = trafGain;

    // 5. SPATIAL HELICOPTER ROTOR ENGINE (blade-slap AM thump + stereo panner!)
    const heliSrc = makeLoop(brownBuf);
    const heliFilt = ctx.createBiquadFilter();
    heliFilt.type = 'bandpass';
    heliFilt.frequency.value = 95;
    heliFilt.Q.value = 1.6;
    const heliBladeGain = ctx.createGain();
    heliBladeGain.gain.value = 0.5;
    const heliLfo = ctx.createOscillator();
    heliLfo.type = 'triangle';
    heliLfo.frequency.value = 14.5; // realistic 2-blade coastal helicopter thump!
    const heliLfoAmt = ctx.createGain();
    heliLfoAmt.gain.value = 0.45;
    heliLfo.connect(heliLfoAmt).connect(heliBladeGain.gain);
    heliLfo.start();
    const heliPan = ctx.createStereoPanner();
    const heliGain = ctx.createGain();
    heliGain.gain.value = 0.0;
    heliSrc.connect(heliFilt).connect(heliBladeGain).connect(heliPan).connect(heliGain).connect(master);
    this.nodes.heliPan = heliPan;
    this.nodes.heliGain = heliGain;
    this.nodes.heliLfo = heliLfo;
  }

  setVolume(val) {
    this.volume = THREE.MathUtils.clamp(val, 0, 1);
    this._syncMaster();
  }

  setMuted(m) {
    this.muted = !!m;
    this._syncMaster();
  }

  _syncMaster() {
    if (!this.ctx || !this.nodes.master) return;
    const target = this.muted ? 0 : this.volume;
    this.nodes.master.gain.setTargetAtTime(target, this.ctx.currentTime, 0.05);
  }

  /**
   * Individual crisp raindrop glass tap burst (clearer and closer near the West glass!)
   */
  _playGlassDrop(proximity, rainIntensity) {
    const ctx = this.ctx;
    if (!ctx || !this.nodes.whiteBuf) return;
    const now = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = this.nodes.whiteBuf;
    const startOff = Math.random() * 2.5;

    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 1900 + Math.random() * 3400;
    bp.Q.value = 4.5 + Math.random() * 4.0;

    const env = ctx.createGain();
    const peak = (0.018 + rainIntensity * 0.045) * (0.28 + 0.95 * proximity);
    env.gain.setValueAtTime(0.0001, now);
    env.gain.exponentialRampToValueAtTime(peak, now + 0.004);
    env.gain.exponentialRampToValueAtTime(0.0001, now + 0.028 + Math.random() * 0.025);

    const pan = ctx.createStereoPanner();
    pan.pan.value = (Math.random() - 0.5) * 0.85;

    src.connect(bp).connect(env).connect(pan).connect(this.nodes.master);
    src.start(now, startOff, 0.07);
  }

  /**
   * Play distant rolling low-frequency thunder triggered after lightning flash delay!
   */
  playThunder({ pan = 0, intensity = 0.8 }) {
    if (!this.started || !this.ctx || this.ctx.state !== 'running') return;
    const ctx = this.ctx;
    const now = ctx.currentTime;

    // Deep sub-bass rolling rumble through swept low-pass filter
    const src = ctx.createBufferSource();
    src.buffer = this.nodes.brownBuf;
    src.loop = true;

    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(240 + intensity * 160, now);
    lp.frequency.exponentialRampToValueAtTime(62, now + 4.8);

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.001, now);
    env.gain.linearRampToValueAtTime(0.45 * intensity, now + 0.16);
    // Secondary rolling reverberation swell
    env.gain.linearRampToValueAtTime(0.24 * intensity, now + 0.95);
    env.gain.linearRampToValueAtTime(0.32 * intensity, now + 1.65);
    env.gain.exponentialRampToValueAtTime(0.001, now + 5.8);

    const panner = ctx.createStereoPanner();
    panner.pan.value = THREE.MathUtils.clamp(pan, -0.85, 0.85);

    src.connect(lp).connect(env).connect(panner).connect(this.nodes.master);
    src.start(now, Math.random() * 2.0, 6.0);
  }

  /**
   * Update continuous environmental audio parameters every frame based on player window proximity,
   * weather state, time-of-day, and 3D helicopter position.
   */
  update(dt, time, camera, weather, solar, heliState) {
    if (!this.started || !this.ctx || this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime;

    // Distance from closed West curtain wall window (X = -6.5): 1.0 right at glass, 0.0 deep by East entry!
    const distToWin = Math.max(0, camera.position.x - APT.westX);
    const winProx = THREE.MathUtils.clamp(1.0 - distToWin / 12.0, 0, 1);

    // 1. Ocean surf: stays muffled & distant behind 50th-floor glass, deepens with waveHeight & proximity
    const oceanCutoff = 220 + winProx * 230 + weather.waveHeight * 45;
    const oceanLvl = (0.075 + weather.waveHeight * 0.048) * (0.48 + 0.58 * winProx);
    this.nodes.oceanFilter.frequency.setTargetAtTime(oceanCutoff, now, 0.12);
    this.nodes.oceanGain.gain.setTargetAtTime(oceanLvl, now, 0.12);

    // 2. Coastal wind + typhoon glass whistle
    const windNorm = THREE.MathUtils.clamp(weather.windSpeed / 26.0, 0, 1.1);
    const gust = 0.82 + 0.18 * Math.sin(time * 0.75) + 0.1 * Math.sin(time * 1.9);
    const windLvl = (0.015 + windNorm * windNorm * 0.28) * gust * (0.55 + 0.55 * winProx);
    this.nodes.windLow.frequency.setTargetAtTime(110 + windNorm * 140, now, 0.15);
    this.nodes.windGain.gain.setTargetAtTime(windLvl, now, 0.15);

    const whistleAmt = THREE.MathUtils.smoothstep(windNorm, 0.42, 1.0) * 0.032 * gust * (0.4 + 0.6 * winProx);
    this.nodes.whistleFilt.frequency.setTargetAtTime(540 + gust * 140, now, 0.2);
    this.nodes.whistleGain.gain.setTargetAtTime(whistleAmt, now, 0.15);

    // 3. Rain on glass: notably CLOSER & CRISPER than muffled surf/traffic, especially right beside the glass!
    const rainAmt = weather.rain;
    const rainLvl = rainAmt * (0.045 + 0.165 * winProx * winProx + 0.04 * rainAmt);
    this.nodes.rainBand.frequency.setTargetAtTime(2200 + winProx * 1400 - rainAmt * 400, now, 0.1);
    this.nodes.rainGain.gain.setTargetAtTime(rainLvl, now, 0.1);

    // Stochastic crisp glass raindrops
    if (rainAmt > 0.05) {
      this.dropCooldown -= dt;
      if (this.dropCooldown <= 0) {
        this._playGlassDrop(winProx, rainAmt);
        const rate = 2.5 + rainAmt * 18.0; // sparse distinct drops in light rain, rich patter in heavy rain!
        this.dropCooldown = (0.35 + Math.random() * 1.1) / rate;
      }
    }

    // 4. Faint distant coastal traffic hum
    const trafDay = 0.45 + 0.55 * solar.dayFactor;
    const trafLvl = (0.014 + weather.wetness * 0.012) * trafDay * (0.45 + 0.65 * winProx);
    this.nodes.trafFilt.frequency.setTargetAtTime(175 + weather.wetness * 140 + winProx * 65, now, 0.15);
    this.nodes.trafGain.gain.setTargetAtTime(trafLvl, now, 0.15);

    // 5. Spatial Helicopter Rotor tracking 3D bearing & distance relative to player's facing direction!
    if (heliState && heliState.active) {
      const toHeli = new THREE.Vector3().subVectors(heliState.worldPos, camera.position);
      const dist = toHeli.length();
      const right = new THREE.Vector3(1, 0, 0).applyQuaternion(camera.quaternion);
      const pan = THREE.MathUtils.clamp(toHeli.clone().normalize().dot(right) * 0.95, -0.95, 0.95);
      const atten = THREE.MathUtils.clamp(1.0 - (dist - 480) / 1350, 0, 1);
      const heliLvl = atten * atten * 0.24 * (0.55 + 0.55 * winProx);
      this.nodes.heliPan.pan.setTargetAtTime(pan, now, 0.08);
      this.nodes.heliGain.gain.setTargetAtTime(heliLvl, now, 0.08);
      // Subtle Doppler-like rotor pitch shift as it passes
      this.nodes.heliLfo.frequency.setTargetAtTime(14.0 + atten * 1.6, now, 0.2);
    } else {
      this.nodes.heliGain.gain.setTargetAtTime(0.0, now, 0.2);
    }
  }
}
