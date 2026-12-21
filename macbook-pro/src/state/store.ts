import {
  CameraPresetId,
  DisplayGlassOption,
  FinishId,
  HardwareConfig,
  InteractionMode,
  MemoryOption,
  PowerState,
  QualityMode,
  StorageOption,
  StudioPresetId,
} from '../config/specs';
import { MBP } from '../config/geometry';
import { isStorageAvailable, loadJSON, removeKey, saveJSON, STORAGE_KEYS } from './storage';

export interface ShowcasePersistedState {
  config: HardwareConfig;
  studio: StudioPresetId;
  screenBrightness: number; // 0..1
  keyboardBacklight: number; // 0..1
  muted: boolean;
  volume: number; // 0..1
  quality: QualityMode;
}

export interface AppState extends ShowcasePersistedState {
  // Transient runtime states (intentionally NOT restored mid-transition)
  lidAngle: number; // current physical angle in degrees (0..135)
  targetLidAngle: number; // unified target lid angle state
  lidDragging: boolean;
  powerState: PowerState;
  mode: InteractionMode;
  activeCameraPreset: CameraPresetId | null;
  autoRotate: boolean;
  showHotspots: boolean;
  activeHotspotId: string | null;
  hudImmersive: boolean; // hide outer showcase panels
  configPanelOpen: boolean;
  storageWarning: boolean;
  screenDominantColor: string;
}

export const DEFAULT_SHOWCASE_PERSISTED: ShowcasePersistedState = {
  config: {
    finish: 'space-black',
    memoryGB: 24,
    storageGB: 1024,
    displayGlass: 'standard',
  },
  studio: 'midnight',
  screenBrightness: 0.92,
  keyboardBacklight: 0.45,
  muted: false,
  volume: 0.65,
  quality: 'high',
};

function sanitizePersisted(raw: Partial<ShowcasePersistedState> | null): ShowcasePersistedState {
  if (!raw || typeof raw !== 'object') return structuredClone(DEFAULT_SHOWCASE_PERSISTED);
  const cfg = raw.config ?? DEFAULT_SHOWCASE_PERSISTED.config;
  const finish: FinishId = cfg.finish === 'silver' ? 'silver' : 'space-black';
  const memoryGB: MemoryOption = cfg.memoryGB === 48 ? 48 : 24;
  const storageGB: StorageOption = ([512, 1024, 2048, 4096] as const).includes(cfg.storageGB as StorageOption)
    ? (cfg.storageGB as StorageOption)
    : 1024;
  const displayGlass: DisplayGlassOption = cfg.displayGlass === 'nano-texture' ? 'nano-texture' : 'standard';
  const studio: StudioPresetId = (['apple-studio', 'midnight', 'cinematic', 'natural'] as const).includes(
    raw.studio as StudioPresetId
  )
    ? (raw.studio as StudioPresetId)
    : 'midnight';
  const clamp01 = (v: unknown, fb: number) =>
    typeof v === 'number' && Number.isFinite(v) ? Math.min(1, Math.max(0, v)) : fb;

  return {
    config: { finish, memoryGB, storageGB, displayGlass },
    studio,
    screenBrightness: clamp01(raw.screenBrightness, 0.92),
    keyboardBacklight: clamp01(raw.keyboardBacklight, 0.45),
    muted: typeof raw.muted === 'boolean' ? raw.muted : false,
    volume: clamp01(raw.volume, 0.65),
    quality: raw.quality === 'balanced' ? 'balanced' : 'high',
  };
}

type Listener = (state: AppState, changed: Set<keyof AppState>) => void;

class AppStore {
  private state: AppState;
  private listeners = new Set<Listener>();

  constructor() {
    const saved = sanitizePersisted(loadJSON<Partial<ShowcasePersistedState> | null>(STORAGE_KEYS.SHOWCASE, null));
    this.state = {
      ...saved,
      lidAngle: 112,
      targetLidAngle: 112,
      lidDragging: false,
      powerState: 'desktop',
      mode: 'showcase',
      activeCameraPreset: 'hero',
      autoRotate: false,
      showHotspots: false,
      activeHotspotId: null,
      hudImmersive: false,
      configPanelOpen: true,
      storageWarning: !isStorageAvailable(),
      screenDominantColor: '#3a78c9',
    };
  }

  getState(): Readonly<AppState> {
    return this.state;
  }

  subscribe(listener: Listener): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  private emit(changed: (keyof AppState)[], persist = false): void {
    if (persist) {
      const ok = saveJSON<ShowcasePersistedState>(STORAGE_KEYS.SHOWCASE, {
        config: this.state.config,
        studio: this.state.studio,
        screenBrightness: this.state.screenBrightness,
        keyboardBacklight: this.state.keyboardBacklight,
        muted: this.state.muted,
        volume: this.state.volume,
        quality: this.state.quality,
      });
      if (!ok && !this.state.storageWarning) {
        this.state.storageWarning = true;
        changed.push('storageWarning');
      }
    }
    const set = new Set<keyof AppState>(changed);
    for (const l of this.listeners) {
      l(this.state, set);
    }
  }

  setConfig(partial: Partial<HardwareConfig>): void {
    this.state.config = { ...this.state.config, ...partial };
    this.emit(['config'], true);
  }

  setStudio(studio: StudioPresetId): void {
    if (this.state.studio === studio) return;
    this.state.studio = studio;
    this.emit(['studio'], true);
  }

  setScreenBrightness(value: number): void {
    const clamped = Math.min(1, Math.max(0.08, value));
    if (Math.abs(this.state.screenBrightness - clamped) < 0.001) return;
    this.state.screenBrightness = clamped;
    this.emit(['screenBrightness'], true);
  }

  setKeyboardBacklight(value: number): void {
    const clamped = Math.min(1, Math.max(0, value));
    if (Math.abs(this.state.keyboardBacklight - clamped) < 0.001) return;
    this.state.keyboardBacklight = clamped;
    this.emit(['keyboardBacklight'], true);
  }

  setMuted(muted: boolean): void {
    if (this.state.muted === muted) return;
    this.state.muted = muted;
    this.emit(['muted'], true);
  }

  setVolume(volume: number): void {
    const clamped = Math.min(1, Math.max(0, volume));
    this.state.volume = clamped;
    if (clamped > 0 && this.state.muted) {
      this.state.muted = false;
      this.emit(['volume', 'muted'], true);
    } else {
      this.emit(['volume'], true);
    }
  }

  setQuality(quality: QualityMode): void {
    if (this.state.quality === quality) return;
    this.state.quality = quality;
    this.emit(['quality'], true);
  }

  setTargetLidAngle(deg: number, immediate = false): void {
    const clamped = Math.min(MBP.MAX_LID_ANGLE_DEG, Math.max(0, deg));
    const changed: (keyof AppState)[] = ['targetLidAngle'];
    this.state.targetLidAngle = clamped;
    if (immediate) {
      this.state.lidAngle = clamped;
      changed.push('lidAngle');
    }
    this.emit(changed, false);
  }

  /** Called by the 3D render loop as lid smoothly damps toward targetLidAngle */
  syncCurrentLidAngle(deg: number): void {
    const clamped = Math.min(MBP.MAX_LID_ANGLE_DEG, Math.max(0, deg));
    const prev = this.state.lidAngle;
    this.state.lidAngle = clamped;
    const changed: (keyof AppState)[] = ['lidAngle'];

    // Automatic lid-close sleep & lid-open wake demonstration behavior
    if (clamped <= 7 && prev > 7) {
      if (this.state.powerState === 'desktop' || this.state.powerState === 'locked') {
        this.state.powerState = 'sleeping';
        changed.push('powerState');
      }
      if (this.state.mode === 'macos') {
        this.state.mode = 'showcase';
        changed.push('mode');
      }
    } else if (clamped >= 16 && prev < 16 && this.state.powerState === 'sleeping') {
      this.state.powerState = 'locked';
      changed.push('powerState');
    }

    this.emit(changed, false);
  }

  setLidDragging(dragging: boolean): void {
    if (this.state.lidDragging === dragging) return;
    this.state.lidDragging = dragging;
    this.emit(['lidDragging'], false);
  }

  setPowerState(powerState: PowerState): void {
    if (this.state.powerState === powerState) return;
    this.state.powerState = powerState;
    this.emit(['powerState'], false);
  }

  setMode(mode: InteractionMode): void {
    if (this.state.mode === mode) return;
    const changed: (keyof AppState)[] = ['mode'];
    this.state.mode = mode;
    if (mode !== 'showcase') {
      this.state.autoRotate = false;
      this.state.showHotspots = false;
      this.state.activeHotspotId = null;
      changed.push('autoRotate', 'showHotspots', 'activeHotspotId');
      if (this.state.targetLidAngle < 85) {
        this.state.targetLidAngle = 108;
        changed.push('targetLidAngle');
      }
      if (this.state.powerState === 'sleeping' || this.state.powerState === 'off') {
        this.state.powerState = 'locked';
        changed.push('powerState');
      }
    }
    this.emit(changed, false);
  }

  setCameraPreset(preset: CameraPresetId | null): void {
    this.state.activeCameraPreset = preset;
    this.emit(['activeCameraPreset'], false);
  }

  setAutoRotate(enabled: boolean): void {
    if (this.state.autoRotate === enabled) return;
    this.state.autoRotate = enabled;
    this.emit(['autoRotate'], false);
  }

  setShowHotspots(show: boolean): void {
    if (this.state.showHotspots === show) return;
    this.state.showHotspots = show;
    if (!show) this.state.activeHotspotId = null;
    this.emit(['showHotspots', 'activeHotspotId'], false);
  }

  setActiveHotspot(id: string | null): void {
    if (this.state.activeHotspotId === id) return;
    this.state.activeHotspotId = id;
    this.emit(['activeHotspotId'], false);
  }

  setHudImmersive(immersive: boolean): void {
    if (this.state.hudImmersive === immersive) return;
    this.state.hudImmersive = immersive;
    this.emit(['hudImmersive'], false);
  }

  setConfigPanelOpen(open: boolean): void {
    if (this.state.configPanelOpen === open) return;
    this.state.configPanelOpen = open;
    this.emit(['configPanelOpen'], false);
  }

  setScreenDominantColor(hex: string): void {
    if (this.state.screenDominantColor === hex) return;
    this.state.screenDominantColor = hex;
    this.emit(['screenDominantColor'], false);
  }

  resetShowcaseDefaults(): void {
    removeKey(STORAGE_KEYS.SHOWCASE);
    const def = structuredClone(DEFAULT_SHOWCASE_PERSISTED);
    this.state.config = def.config;
    this.state.studio = def.studio;
    this.state.screenBrightness = def.screenBrightness;
    this.state.keyboardBacklight = def.keyboardBacklight;
    this.state.muted = def.muted;
    this.state.volume = def.volume;
    this.state.quality = def.quality;
    this.state.targetLidAngle = 112;
    this.state.autoRotate = false;
    this.state.showHotspots = false;
    this.state.activeHotspotId = null;
    this.state.activeCameraPreset = 'hero';
    this.emit(
      [
        'config',
        'studio',
        'screenBrightness',
        'keyboardBacklight',
        'muted',
        'volume',
        'quality',
        'targetLidAngle',
        'autoRotate',
        'showHotspots',
        'activeHotspotId',
        'activeCameraPreset',
      ],
      false
    );
  }
}

export const appStore = new AppStore();
