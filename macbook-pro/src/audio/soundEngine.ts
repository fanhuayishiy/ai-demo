import { appStore } from '../state/store';

/**
 * Original procedural Web Audio API sound synthesizer.
 * Zero external audio assets — 100% offline capable.
 */
class SoundEngine {
  private ctx: AudioContext | null = null;

  private ensureContext(): AudioContext | null {
    const { muted, volume } = appStore.getState();
    if (muted || volume <= 0.001) return null;
    if (!this.ctx) {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AC) return null;
      try {
        this.ctx = new AC();
      } catch {
        return null;
      }
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private getGainScale(): number {
    const { muted, volume } = appStore.getState();
    return muted ? 0 : Math.min(1, Math.max(0, volume));
  }

  /** Warm, resonant original startup chord (F-major-9 inspired studio harmonic pad) */
  playStartupChime(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const vol = this.getGainScale() * 0.16;
    const now = ctx.currentTime;
    const freqs = [174.61, 261.63, 349.23, 440.0, 523.25];

    const master = ctx.createGain();
    master.gain.setValueAtTime(0.0001, now);
    master.gain.exponentialRampToValueAtTime(vol, now + 0.06);
    master.gain.exponentialRampToValueAtTime(0.0001, now + 2.3);
    master.connect(ctx.destination);

    freqs.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = idx < 2 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(f, now);
      g.gain.setValueAtTime(idx === 0 ? 0.35 : 0.22 / (idx * 0.45 + 0.55), now);
      osc.connect(g);
      g.connect(master);
      osc.start(now);
      osc.stop(now + 2.4);
    });
  }

  /** Crisp damped scissor-switch keycap tap */
  playKeyTap(pitchJitter = 0): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const vol = this.getGainScale() * 0.075;
    const now = ctx.currentTime;

    // Short filtered noise burst + subtle woody thock
    const bufferSize = Math.floor(ctx.sampleRate * 0.022);
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.22));
    }

    const src = ctx.createBufferSource();
    src.buffer = noiseBuffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1650 + pitchJitter * 180, now);
    filter.Q.setValueAtTime(1.4, now);

    const g = ctx.createGain();
    g.gain.setValueAtTime(vol, now);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.024);

    src.connect(filter);
    filter.connect(g);
    g.connect(ctx.destination);
    src.start(now);
  }

  /** Subtle crisp glass Force Touch click */
  playTrackpadClick(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const vol = this.getGainScale() * 0.09;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(420, now);
    osc.frequency.exponentialRampToValueAtTime(115, now + 0.018);

    const g = ctx.createGain();
    g.gain.setValueAtTime(vol, now);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.022);

    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.025);
  }

  /** Soft macOS-style glass notification chime */
  playSystemAlert(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const vol = this.getGainScale() * 0.09;
    const now = ctx.currentTime;

    [880, 1318.5].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + i * 0.045);

      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, now + i * 0.045);
      g.gain.linearRampToValueAtTime(vol * (i === 0 ? 0.7 : 0.5), now + i * 0.045 + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.045 + 0.24);

      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(now + i * 0.045);
      osc.stop(now + i * 0.045 + 0.26);
    });
  }
}

export const soundEngine = new SoundEngine();
