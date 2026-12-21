import { MacAppId } from './types';
import { osStore } from './osStore';
import { vfs } from './vfs';
import { getWallpaperDataUrl, WALLPAPERS } from './wallpapers';
import { appStore } from '../state/store';
import { soundEngine } from '../audio/soundEngine';
import { MBP } from '../config/geometry';
import { AppInstance, createFinderApp } from './apps/finder';
import { createSafariApp } from './apps/safari';
import { createNotesApp } from './apps/notes';
import { createCalculatorApp } from './apps/calculator';
import { createPhotosApp } from './apps/photos';
import { createSettingsApp } from './apps/settings';
import { createTerminalApp } from './apps/terminal';
import { createActivityMonitorApp } from './apps/activityMonitor';

interface DockAppItem {
  id: MacAppId | 'launchpad' | 'trash';
  label: string;
  svg: string;
}

const APP_ICONS: DockAppItem[] = [
  {
    id: 'finder',
    label: '访达',
    svg: `<svg viewBox="0 0 64 64"><defs><linearGradient id="icF" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#58b9ff"/><stop offset="100%" stop-color="#1c74e6"/></linearGradient></defs><rect width="64" height="64" rx="15" fill="url(#icF)"/><path d="M32 6h22c5.5 0 10 4.5 10 10v32c0 5.5-4.5 10-10 10H32V6z" fill="#e6f2ff" opacity=".95"/><path d="M35 16c-5 11-5 20-2 27h6" stroke="#1c74e6" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="21" cy="25" r="2.6" fill="#0d2b5c"/><circle cx="44" cy="25" r="2.6" fill="#0d2b5c"/><path d="M18 40c6 7 22 7 28 0" stroke="#0d2b5c" stroke-width="3.2" fill="none" stroke-linecap="round"/></svg>`,
  },
  {
    id: 'launchpad',
    label: '启动台',
    svg: `<svg viewBox="0 0 64 64"><rect width="64" height="64" rx="15" fill="#2c313c"/><rect x="12" y="12" width="11" height="11" rx="3" fill="#ff5f57"/><rect x="26.5" y="12" width="11" height="11" rx="3" fill="#febc2e"/><rect x="41" y="12" width="11" height="11" rx="3" fill="#28c840"/><rect x="12" y="26.5" width="11" height="11" rx="3" fill="#38bdf8"/><rect x="26.5" y="26.5" width="11" height="11" rx="3" fill="#818cf8"/><rect x="41" y="26.5" width="11" height="11" rx="3" fill="#f472b6"/><rect x="12" y="41" width="11" height="11" rx="3" fill="#fb923c"/><rect x="26.5" y="41" width="11" height="11" rx="3" fill="#2dd4bf"/><rect x="41" y="41" width="11" height="11" rx="3" fill="#e2e8f0"/></svg>`,
  },
  {
    id: 'safari',
    label: 'Safari 浏览器',
    svg: `<svg viewBox="0 0 64 64"><defs><linearGradient id="icS" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#3bc5ff"/><stop offset="100%" stop-color="#166ce8"/></linearGradient></defs><rect width="64" height="64" rx="15" fill="#f6f8fb"/><circle cx="32" cy="32" r="24" fill="url(#icS)"/><polygon points="32,14 37,32 32,37 27,32" fill="#ff453a" transform="rotate(38 32 32)"/><polygon points="32,50 27,32 32,27 37,32" fill="#ffffff" transform="rotate(38 32 32)"/><circle cx="32" cy="32" r="2.5" fill="#d9e2ec"/></svg>`,
  },
  {
    id: 'notes',
    label: '备忘录',
    svg: `<svg viewBox="0 0 64 64"><rect width="64" height="64" rx="15" fill="#fcfbf7"/><path d="M0 15C0 6.7 6.7 0 15 0h34c8.3 0 15 6.7 15 15v5H0v-5z" fill="#f5c23b"/><line x1="8" y1="30" x2="56" y2="30" stroke="#e4e0d5" stroke-width="2"/><line x1="8" y1="41" x2="56" y2="41" stroke="#e4e0d5" stroke-width="2"/><line x1="8" y1="52" x2="44" y2="52" stroke="#e4e0d5" stroke-width="2"/></svg>`,
  },
  {
    id: 'photos',
    label: '照片',
    svg: `<svg viewBox="0 0 64 64"><rect width="64" height="64" rx="15" fill="#ffffff"/><ellipse cx="32" cy="18" rx="6.5" ry="11" fill="#ff6b35" opacity=".88"/><ellipse cx="44" cy="24" rx="6.5" ry="11" fill="#f7c948" opacity=".88" transform="rotate(45 44 24)"/><ellipse cx="46" cy="36" rx="6.5" ry="11" fill="#52c41a" opacity=".85" transform="rotate(90 46 36)"/><ellipse cx="40" cy="46" rx="6.5" ry="11" fill="#13c2c2" opacity=".85" transform="rotate(135 40 46)"/><ellipse cx="32" cy="46" rx="6.5" ry="11" fill="#1890ff" opacity=".85"/><ellipse cx="20" cy="40" rx="6.5" ry="11" fill="#722ed1" opacity=".85" transform="rotate(45 20 40)"/><ellipse cx="18" cy="28" rx="6.5" ry="11" fill="#eb2f96" opacity=".85" transform="rotate(90 18 28)"/><ellipse cx="24" cy="20" rx="6.5" ry="11" fill="#f5222d" opacity=".85" transform="rotate(135 24 20)"/></svg>`,
  },
  {
    id: 'calculator',
    label: '计算器',
    svg: `<svg viewBox="0 0 64 64"><rect width="64" height="64" rx="15" fill="#23252a"/><rect x="10" y="10" width="44" height="14" rx="4" fill="#15161a"/><circle cx="17" cy="34" r="5" fill="#50535b"/><circle cx="32" cy="34" r="5" fill="#50535b"/><circle cx="47" cy="34" r="5" fill="#ff9f0a"/><circle cx="17" cy="48" r="5" fill="#50535b"/><circle cx="32" cy="48" r="5" fill="#50535b"/><circle cx="47" cy="48" r="5" fill="#ff9f0a"/></svg>`,
  },
  {
    id: 'terminal',
    label: '终端',
    svg: `<svg viewBox="0 0 64 64"><rect width="64" height="64" rx="15" fill="#16181d" stroke="#3c404a" stroke-width="2"/><path d="M16 23l11 9-11 9" stroke="#e2e8f0" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><line x1="31" y1="41" x2="47" y2="41" stroke="#38bdf8" stroke-width="4" stroke-linecap="round"/></svg>`,
  },
  {
    id: 'activity',
    label: '活动监视器',
    svg: `<svg viewBox="0 0 64 64"><rect width="64" height="64" rx="15" fill="#14191f" stroke="#2c3540" stroke-width="2"/><path d="M8 36h12l6-16 8 28 6-18 5 6h11" stroke="#34d399" stroke-width="3.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  },
  {
    id: 'settings',
    label: '系统设置',
    svg: `<svg viewBox="0 0 64 64"><defs><linearGradient id="icSt" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#c9ced6"/><stop offset="100%" stop-color="#7c828c"/></linearGradient></defs><rect width="64" height="64" rx="15" fill="url(#icSt)"/><circle cx="32" cy="32" r="16" fill="none" stroke="#2b2e34" stroke-width="7" stroke-dasharray="6.5 4.2"/><circle cx="32" cy="32" r="8" fill="#e6e9ef" stroke="#2b2e34" stroke-width="3"/></svg>`,
  },
];

const TRASH_SVG = `<svg viewBox="0 0 64 64"><rect width="64" height="64" rx="15" fill="rgba(255,255,255,0.12)"/><path d="M18 18h28l-3 34a4 4 0 0 1-4 3.5H25a4 4 0 0 1-4-3.5L18 18z" fill="#cbd2dc" stroke="#8b94a2" stroke-width="2"/><line x1="26" y1="24" x2="27" y2="49" stroke="#7d8694" stroke-width="2"/><line x1="32" y1="24" x2="32" y2="49" stroke="#7d8694" stroke-width="2"/><line x1="38" y1="24" x2="37" y2="49" stroke="#7d8694" stroke-width="2"/><rect x="15" y="13" width="34" height="5" rx="2.5" fill="#dde3ec"/></svg>`;

// Cross-platform razor-sharp Apple & macOS SF-Symbol-style vector SVGs (zero missing glyphs on Windows/Linux!)
const APPLE_SVG = `<svg viewBox="0 0 100 100" class="mac-sym-apple" aria-hidden="true"><path fill="currentColor" d="M76.5 53.5c-.1-11.7 9.6-17.4 10-17.7-5.5-8-14-9.1-17-9.3-7.2-.7-14.1 4.3-17.8 4.3-3.7 0-9.4-4.2-15.5-4.1-7.9.1-15.2 4.6-19.2 11.6-8.2 14.3-2.1 35.4 5.8 46.9 3.9 5.6 8.5 11.9 14.6 11.7 5.9-.2 8.1-3.8 15.2-3.8 7.1 0 9.1 3.8 15.3 3.7 6.4-.1 10.4-5.8 14.2-11.4 4.5-6.6 6.4-13 6.5-13.3-.2-.1-12-4.6-12.1-18.6zM64.8 19.6c3.3-4 5.5-9.6 4.9-15.2-4.8.2-10.6 3.2-14 7.2-3 3.5-5.6 9.2-4.9 14.6 5.3.4 10.7-2.7 14-6.6z"/></svg>`;
const BATTERY_SVG = `<svg viewBox="0 0 28 14" class="mac-sym-bat" aria-hidden="true"><rect x="1" y="1.5" width="22" height="11" rx="3" fill="none" stroke="currentColor" stroke-width="1.5" opacity="0.88"/><rect x="3" y="3.5" width="18" height="7" rx="1.4" fill="currentColor"/><path d="M24.8 4.6v4.8a1.4 1.4 0 0 0 1.2-1.4V6a1.4 1.4 0 0 0-1.2-1.4z" fill="currentColor" opacity="0.72"/></svg>`;
const WIFI_SVG = `<svg viewBox="0 0 20 16" class="mac-sym-ico" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" d="M2.2 5.4a11.5 11.5 0 0 1 15.6 0M5 8.4a7.5 7.5 0 0 1 10 0M7.8 11.4a3.6 3.6 0 0 1 4.4 0"/><circle cx="10" cy="14" r="1.25" fill="currentColor"/></svg>`;
const WIFI_OFF_SVG = `<svg viewBox="0 0 20 16" class="mac-sym-ico" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" opacity="0.45" d="M2.2 5.4a11.5 11.5 0 0 1 15.6 0M5 8.4a7.5 7.5 0 0 1 10 0"/><line x1="3" y1="2" x2="17" y2="14" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>`;
const SEARCH_SVG = `<svg viewBox="0 0 18 18" class="mac-sym-ico" aria-hidden="true"><circle cx="7.8" cy="7.8" r="5.2" fill="none" stroke="currentColor" stroke-width="1.7"/><line x1="11.7" y1="11.7" x2="15.8" y2="15.8" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`;
const CONTROL_SVG = `<svg viewBox="0 0 20 18" class="mac-sym-ico" aria-hidden="true"><rect x="2" y="2.5" width="16" height="5.2" rx="2.6" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="14.4" cy="5.1" r="1.6" fill="currentColor"/><rect x="2" y="10.3" width="16" height="5.2" rx="2.6" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="5.6" cy="12.9" r="1.6" fill="currentColor"/></svg>`;

export class MacOSDesktopRoot {
  readonly element: HTMLDivElement;

  private appInstances = new Map<string, AppInstance>();
  private windowNodes = new Map<string, HTMLDivElement>();
  private wallpaperLayer: HTMLDivElement;
  private menuBarEl: HTMLElement;
  private desktopIconsEl: HTMLDivElement;
  private windowsLayerEl: HTMLDivElement;
  private dockWrapEl: HTMLDivElement;
  private overlayLayerEl: HTMLDivElement;
  private powerOverlayEl: HTMLDivElement;
  private contextMenuEl: HTMLDivElement;
  private virtualCursorEl: HTMLDivElement;

  private clockTimer = 0;
  private bootTimer = 0;
  private virtualCursorPos = { x: MBP.MACOS_LOGICAL_W / 2, y: MBP.MACOS_LOGICAL_H / 2 };

  constructor() {
    this.element = document.createElement('div');
    this.element.id = 'macos-root';
    this.element.className = 'macos-root theme-dark';
    this.element.tabIndex = 0;

    this.wallpaperLayer = document.createElement('div');
    this.wallpaperLayer.className = 'mac-wallpaper';

    this.menuBarEl = document.createElement('header');
    this.menuBarEl.className = 'mac-menubar';

    this.desktopIconsEl = document.createElement('div');
    this.desktopIconsEl.className = 'mac-desktop-icons';

    this.windowsLayerEl = document.createElement('div');
    this.windowsLayerEl.className = 'mac-windows-layer';

    this.dockWrapEl = document.createElement('div');
    this.dockWrapEl.className = 'mac-dock-wrap';

    this.overlayLayerEl = document.createElement('div');
    this.overlayLayerEl.className = 'mac-overlay-layer';

    this.contextMenuEl = document.createElement('div');
    this.contextMenuEl.className = 'mac-context-menu hidden';

    this.powerOverlayEl = document.createElement('div');
    this.powerOverlayEl.className = 'mac-power-overlay hidden';

    this.virtualCursorEl = document.createElement('div');
    this.virtualCursorEl.className = 'mac-virtual-cursor hidden';
    this.virtualCursorEl.innerHTML = `<svg viewBox="0 0 24 24" width="24" height="24"><path d="M4 2l14 11.5-6.1 1.1 3.3 6.2-2.6 1.4-3.3-6.2L4 20.5V2z" fill="#111" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg>`;

    this.element.append(
      this.wallpaperLayer,
      this.desktopIconsEl,
      this.windowsLayerEl,
      this.menuBarEl,
      this.dockWrapEl,
      this.overlayLayerEl,
      this.contextMenuEl,
      this.powerOverlayEl,
      this.virtualCursorEl
    );

    // Desktop click dismisses overlays & context menu
    this.element.addEventListener('pointerdown', (e) => {
      const tgt = e.target as HTMLElement;
      if (!tgt.closest('.mac-context-menu')) {
        this.hideContextMenu();
      }
      if (
        !tgt.closest('.mac-overlay-panel') &&
        !tgt.closest('.mac-menubar') &&
        !tgt.closest('.mac-dock-item')
      ) {
        osStore.closeAllOverlays();
      }
    });

    // Desktop right-click context menu
    this.element.addEventListener('contextmenu', (e) => {
      const tgt = e.target as HTMLElement;
      if (tgt.closest('.mac-window') || tgt.closest('.mac-menubar') || tgt.closest('.mac-dock')) {
        return;
      }
      e.preventDefault();
      this.showContextMenu(e.clientX, e.clientY);
    });

    // Subscribe to OS, VFS, and Hardware stores
    osStore.subscribe(() => this.syncAll());
    vfs.subscribe(() => this.renderDesktopIcons());
    appStore.subscribe((_, changed) => {
      if (changed.has('powerState')) this.renderPowerOverlay();
      if (
        changed.has('screenBrightness') ||
        changed.has('keyboardBacklight') ||
        changed.has('volume') ||
        changed.has('muted') ||
        changed.has('mode')
      ) {
        this.renderMenuBar();
        if (osStore.controlCenterOpen) this.renderOverlays();
      }
    });

    this.syncAll();
    this.renderPowerOverlay();

    this.clockTimer = window.setInterval(() => {
      this.updateLiveClocks();
    }, 15000);
  }

  /** Trigger authentic simulated Apple boot progress sequence */
  triggerBootSequence(): void {
    window.clearTimeout(this.bootTimer);
    appStore.setPowerState('booting');
    soundEngine.playStartupChime();
    this.renderPowerOverlay();
    this.bootTimer = window.setTimeout(() => {
      if (appStore.getState().powerState === 'booting') {
        appStore.setPowerState('locked');
      }
    }, 1750);
  }

  /** Touch ID key press demonstration cycle */
  handleTouchIdPress(): void {
    const state = appStore.getState();
    soundEngine.playTrackpadClick();

    if (state.lidAngle < 20) {
      appStore.setTargetLidAngle(108);
    }

    if (state.powerState === 'off') {
      this.triggerBootSequence();
    } else if (state.powerState === 'sleeping') {
      appStore.setPowerState('locked');
      soundEngine.playSystemAlert();
    } else if (state.powerState === 'locked') {
      appStore.setPowerState('desktop');
      soundEngine.playSystemAlert();
    } else if (state.powerState === 'desktop') {
      appStore.setPowerState('locked');
    }
  }

  /** Handle keyboard shortcuts when macOS has user focus (never aggressively hijacks reserved browser shortcuts) */
  handleKeyDown(e: KeyboardEvent): boolean {
    const state = appStore.getState();
    if (state.powerState === 'locked') {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        appStore.setPowerState('desktop');
        soundEngine.playSystemAlert();
        return true;
      }
      return false;
    }
    if (state.powerState !== 'desktop') return false;

    const mod = e.metaKey || e.ctrlKey;

    if (e.key === 'Escape') {
      if (
        osStore.spotlightOpen ||
        osStore.controlCenterOpen ||
        osStore.notificationCenterOpen ||
        osStore.launchpadOpen ||
        osStore.appleMenuOpen
      ) {
        e.preventDefault();
        osStore.closeAllOverlays();
        return true;
      }
    }

    // Cmd/Ctrl + Space -> Spotlight
    if (mod && e.code === 'Space') {
      e.preventDefault();
      osStore.toggleOverlay('spotlight');
      return true;
    }

    // Cmd/Ctrl + W -> Close active window (only inside macOS/fullscreen mode so user can close browser tab in showcase!)
    if (mod && e.key.toLowerCase() === 'w' && state.mode !== 'showcase') {
      if (osStore.activeWindowId) {
        e.preventDefault();
        osStore.closeWindow(osStore.activeWindowId);
        return true;
      }
    }

    // Cmd/Ctrl + M -> Minimize active window
    if (mod && e.key.toLowerCase() === 'm') {
      if (osStore.activeWindowId) {
        e.preventDefault();
        osStore.minimizeWindow(osStore.activeWindowId);
        return true;
      }
    }

    // Cmd/Ctrl + N -> New item inside active app
    if (mod && e.key.toLowerCase() === 'n' && state.mode !== 'showcase') {
      const activeWin = osStore.windows.find((w) => w.id === osStore.activeWindowId && !w.minimized);
      if (activeWin) {
        const inst = this.appInstances.get(activeWin.id);
        if (inst?.onNewAction) {
          e.preventDefault();
          inst.onNewAction();
          return true;
        }
      }
    }

    // Forward to active app (e.g. Calculator numeric keys, Photos arrow keys) when not typing inside a text input
    const tag = (document.activeElement?.tagName ?? '').toLowerCase();
    const isTyping = tag === 'input' || tag === 'textarea';
    if (!isTyping && osStore.activeWindowId) {
      const inst = this.appInstances.get(osStore.activeWindowId);
      if (inst?.onKeyDown && inst.onKeyDown(e)) {
        e.preventDefault();
        return true;
      }
    }
    return false;
  }

  // ==================== 3D FORCE TOUCH TRACKPAD VIRTUAL CURSOR ====================
  moveTrackpadCursor(nx: number, ny: number): void {
    this.virtualCursorPos.x = Math.round(nx * MBP.MACOS_LOGICAL_W);
    this.virtualCursorPos.y = Math.round(ny * MBP.MACOS_LOGICAL_H);
    this.virtualCursorEl.classList.remove('hidden');
    this.virtualCursorEl.style.transform = `translate3d(${this.virtualCursorPos.x}px, ${this.virtualCursorPos.y}px, 0)`;
  }

  hideTrackpadCursor(): void {
    this.virtualCursorEl.classList.add('hidden');
  }

  clickTrackpadCursor(nx: number, ny: number): void {
    this.moveTrackpadCursor(nx, ny);
    soundEngine.playTrackpadClick();

    // Locate live DOM element inside #macos-root directly under the projected virtual cursor!
    const rect = this.virtualCursorEl.getBoundingClientRect();
    const cx = rect.left + 2;
    const cy = rect.top + 2;
    const stack = document.elementsFromPoint(cx, cy);
    for (const candidate of stack) {
      if (
        candidate instanceof HTMLElement &&
        candidate !== this.virtualCursorEl &&
        !this.virtualCursorEl.contains(candidate) &&
        this.element.contains(candidate)
      ) {
        candidate.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, clientX: cx, clientY: cy }));
        candidate.click();
        if (candidate instanceof HTMLInputElement || candidate instanceof HTMLTextAreaElement) {
          candidate.focus();
        }
        break;
      }
    }
  }

  scrollTrackpadCursor(deltaY: number): void {
    const rect = this.virtualCursorEl.getBoundingClientRect();
    const stack = document.elementsFromPoint(rect.left + 2, rect.top + 2);
    for (const candidate of stack) {
      if (
        candidate instanceof HTMLElement &&
        this.element.contains(candidate) &&
        candidate.scrollHeight > candidate.clientHeight + 4
      ) {
        candidate.scrollTop += deltaY * 0.7;
        break;
      }
    }
  }

  private getLogicalScale(): { sx: number; sy: number; rect: DOMRect } {
    const rect = this.element.getBoundingClientRect();
    return {
      sx: rect.width > 10 ? MBP.MACOS_LOGICAL_W / rect.width : 1,
      sy: rect.height > 10 ? MBP.MACOS_LOGICAL_H / rect.height : 1,
      rect,
    };
  }

  private createAppInstance(appId: MacAppId): AppInstance {
    switch (appId) {
      case 'finder':
        return createFinderApp();
      case 'safari':
        return createSafariApp();
      case 'notes':
        return createNotesApp();
      case 'calculator':
        return createCalculatorApp();
      case 'photos':
        return createPhotosApp();
      case 'settings':
        return createSettingsApp();
      case 'terminal':
        return createTerminalApp();
      case 'activity':
        return createActivityMonitorApp();
    }
  }

  private syncAll(): void {
    // Theme & Wallpaper
    this.element.classList.toggle('theme-dark', osStore.prefs.appearance === 'dark');
    this.element.classList.toggle('theme-light', osStore.prefs.appearance === 'light');
    this.wallpaperLayer.style.backgroundImage = `url("${getWallpaperDataUrl(osStore.prefs.wallpaper)}")`;

    this.renderMenuBar();
    this.renderDesktopIcons();
    this.syncWindows();
    this.renderDock();
    this.renderOverlays();
  }

  private formatMenuClock(): string {
    const now = new Date();
    const days = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
    const m = now.getMonth() + 1;
    const d = now.getDate();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    return `${m}月${d}日 ${days[now.getDay()]} ${hh}:${mm}`;
  }

  private updateLiveClocks(): void {
    const el = this.menuBarEl.querySelector('.mac-clock-text');
    if (el) el.textContent = this.formatMenuClock();
    const lockTime = this.powerOverlayEl.querySelector('.lock-clock-time');
    if (lockTime) {
      const now = new Date();
      lockTime.textContent = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    }
  }

  private renderMenuBar(): void {
    const appTitle = osStore.getActiveAppTitle();
    const isFullscreen = appStore.getState().mode === 'fullscreen';
    const wifiOn = osStore.prefs.wifiEnabled;

    this.menuBarEl.innerHTML = `
      <div class="mac-mb-left">
        <button class="mac-mb-btn apple-btn ${osStore.appleMenuOpen ? 'active' : ''}" data-mb="apple" title="Apple 菜单">${APPLE_SVG}</button>
        <span class="mac-mb-app">${appTitle}</span>
        <button class="mac-mb-btn" data-mb-act="new">文件</button>
        <button class="mac-mb-btn" data-mb-act="finder">前往</button>
        <button class="mac-mb-btn" data-mb-act="settings">设置</button>
        <button class="mac-mb-btn" data-mb-act="about">关于</button>
      </div>

      <!-- Exact 210px clear safe zone aligned behind the physical 185px camera notch! -->
      <div class="mac-mb-notch-spacer" aria-hidden="true"></div>

      <div class="mac-mb-right">
        ${
          isFullscreen
            ? `<button class="mac-mb-exit-fs" data-mb-act="exit-fs">返回三维视图</button>`
            : ''
        }
        <span class="mac-mb-status" title="电池 100%（电源已连接模拟）"><span>100%</span>${BATTERY_SVG}</span>
        <button class="mac-mb-btn icon-only" data-mb="control" title="Wi-Fi 6E">${wifiOn ? WIFI_SVG : WIFI_OFF_SVG}</button>
        <button class="mac-mb-btn icon-only ${osStore.spotlightOpen ? 'active' : ''}" data-mb="spotlight" title="Spotlight 聚焦搜索 (⌘Space)">${SEARCH_SVG}</button>
        <button class="mac-mb-btn icon-only ${osStore.controlCenterOpen ? 'active' : ''}" data-mb="control" title="控制中心">${CONTROL_SVG}</button>
        <button class="mac-mb-btn mac-clock-btn ${osStore.notificationCenterOpen ? 'active' : ''}" data-mb="notif" title="通知中心">
          <span class="mac-clock-text">${this.formatMenuClock()}</span>
        </button>
      </div>
    `;

    this.menuBarEl.querySelector('[data-mb="apple"]')?.addEventListener('click', (e) => {
      e.stopPropagation();
      osStore.toggleOverlay('appleMenu');
    });
    this.menuBarEl.querySelector('[data-mb="spotlight"]')?.addEventListener('click', (e) => {
      e.stopPropagation();
      osStore.toggleOverlay('spotlight');
    });
    this.menuBarEl.querySelectorAll('[data-mb="control"]').forEach((b) =>
      b.addEventListener('click', (e) => {
        e.stopPropagation();
        osStore.toggleOverlay('controlCenter');
      })
    );
    this.menuBarEl.querySelector('[data-mb="notif"]')?.addEventListener('click', (e) => {
      e.stopPropagation();
      osStore.toggleOverlay('notificationCenter');
    });
    this.menuBarEl.querySelector('[data-mb-act="new"]')?.addEventListener('click', () => {
      const activeWin = osStore.windows.find((w) => w.id === osStore.activeWindowId && !w.minimized);
      const inst = activeWin ? this.appInstances.get(activeWin.id) : null;
      if (inst?.onNewAction) inst.onNewAction();
      else osStore.openApp('finder');
    });
    this.menuBarEl.querySelector('[data-mb-act="finder"]')?.addEventListener('click', () => osStore.openApp('finder'));
    this.menuBarEl.querySelector('[data-mb-act="settings"]')?.addEventListener('click', () =>
      osStore.openApp('settings', { settingsPane: 'appearance' })
    );
    this.menuBarEl.querySelector('[data-mb-act="about"]')?.addEventListener('click', () =>
      osStore.openApp('settings', { settingsPane: 'about' })
    );
    this.menuBarEl.querySelector('[data-mb-act="exit-fs"]')?.addEventListener('click', () => {
      appStore.setMode('macos');
    });
  }

  private renderDesktopIcons(): void {
    const items = vfs.getChildren('desktop');
    this.desktopIconsEl.innerHTML = items
      .map(
        (n) => `
      <button class="mac-desk-icon" data-desk-id="${n.id}" title="双击打开 ${n.name}">
        <div class="mac-desk-glyph">${n.type === 'folder' ? '📁' : n.imageDataUrl ? '🖼️' : '📄'}</div>
        <span class="mac-desk-label">${escapeHtml(n.name)}</span>
      </button>`
      )
      .join('');

    this.desktopIconsEl.querySelectorAll<HTMLButtonElement>('[data-desk-id]').forEach((btn) => {
      btn.addEventListener('dblclick', () => {
        const node = vfs.getNode(btn.dataset.deskId!);
        if (!node) return;
        if (node.type === 'folder') {
          osStore.openApp('finder', { folderId: node.id });
        } else {
          osStore.openApp('finder', { folderId: 'desktop' });
        }
      });
    });
  }

  private syncWindows(): void {
    const aliveIds = new Set(osStore.windows.map((w) => w.id));

    // Remove closed window DOMs & dispose app instances
    for (const [id, dom] of this.windowNodes.entries()) {
      if (!aliveIds.has(id)) {
        dom.remove();
        this.windowNodes.delete(id);
        this.appInstances.get(id)?.dispose?.();
        this.appInstances.delete(id);
      }
    }

    // Create or update open windows without destroying live inner state (scroll/inputs!)
    for (const win of osStore.windows) {
      let winEl = this.windowNodes.get(win.id);
      if (!winEl) {
        winEl = document.createElement('div');
        winEl.className = 'mac-window opening';
        winEl.dataset.winId = win.id;

        const titlebar = document.createElement('div');
        titlebar.className = 'mac-win-titlebar';
        titlebar.innerHTML = `
          <div class="mac-traffic-lights">
            <button class="tl red" data-tl="close" title="关闭"><span>×</span></button>
            <button class="tl yellow" data-tl="min" title="最小化"><span>−</span></button>
            <button class="tl green" data-tl="max" title="全屏/还原"><span>⤢</span></button>
          </div>
          <div class="mac-win-title">${escapeHtml(win.title)}</div>
          <div class="mac-win-spacer"></div>
        `;

        const body = document.createElement('div');
        body.className = 'mac-win-body';
        const appInst = this.createAppInstance(win.appId);
        this.appInstances.set(win.id, appInst);
        body.appendChild(appInst.element);

        const resizeSe = document.createElement('div');
        resizeSe.className = 'mac-win-resize se';

        winEl.append(titlebar, body, resizeSe);
        this.windowsLayerEl.appendChild(winEl);
        this.windowNodes.set(win.id, winEl);

        requestAnimationFrame(() => winEl?.classList.remove('opening'));

        // Focus on press
        winEl.addEventListener('pointerdown', () => {
          if (osStore.activeWindowId !== win.id) osStore.focusWindow(win.id);
        });

        // Traffic light controls
        titlebar.querySelector('[data-tl="close"]')?.addEventListener('click', (e) => {
          e.stopPropagation();
          osStore.closeWindow(win.id);
        });
        titlebar.querySelector('[data-tl="min"]')?.addEventListener('click', (e) => {
          e.stopPropagation();
          osStore.minimizeWindow(win.id);
        });
        titlebar.querySelector('[data-tl="max"]')?.addEventListener('click', (e) => {
          e.stopPropagation();
          osStore.toggleMaximizeWindow(win.id);
        });
        titlebar.addEventListener('dblclick', (e) => {
          if ((e.target as HTMLElement).closest('.mac-traffic-lights')) return;
          osStore.toggleMaximizeWindow(win.id);
        });

        // Window Dragging (CSS3D & Fullscreen scale-aware!)
        titlebar.addEventListener('pointerdown', (e) => {
          if (e.button !== 0 || (e.target as HTMLElement).closest('.mac-traffic-lights')) return;
          e.preventDefault();
          osStore.focusWindow(win.id);
          const { sx, sy } = this.getLogicalScale();
          const startX = e.clientX;
          const startY = e.clientY;
          const origX = win.x;
          const origY = win.y;

          const onMove = (ev: PointerEvent) => {
            const dx = (ev.clientX - startX) * sx;
            const dy = (ev.clientY - startY) * sy;
            osStore.moveResizeWindow(win.id, origX + dx, origY + dy, win.width, win.height);
            winEl!.style.left = `${win.x}px`;
            winEl!.style.top = `${win.y}px`;
          };
          const onUp = () => {
            window.removeEventListener('pointermove', onMove);
            window.removeEventListener('pointerup', onUp);
          };
          window.addEventListener('pointermove', onMove);
          window.addEventListener('pointerup', onUp);
        });

        // Window Resizing (bottom-right corner)
        resizeSe.addEventListener('pointerdown', (e) => {
          if (e.button !== 0) return;
          e.preventDefault();
          e.stopPropagation();
          osStore.focusWindow(win.id);
          const { sx, sy } = this.getLogicalScale();
          const startX = e.clientX;
          const startY = e.clientY;
          const origW = win.width;
          const origH = win.height;

          const onMove = (ev: PointerEvent) => {
            const dw = (ev.clientX - startX) * sx;
            const dh = (ev.clientY - startY) * sy;
            osStore.moveResizeWindow(win.id, win.x, win.y, origW + dw, origH + dh);
            winEl!.style.width = `${win.width}px`;
            winEl!.style.height = `${win.height}px`;
          };
          const onUp = () => {
            window.removeEventListener('pointermove', onMove);
            window.removeEventListener('pointerup', onUp);
          };
          window.addEventListener('pointermove', onMove);
          window.addEventListener('pointerup', onUp);
        });
      }

      // Sync geometry, visibility, and active focus class
      winEl.style.left = `${win.x}px`;
      winEl.style.top = `${win.y}px`;
      winEl.style.width = `${win.width}px`;
      winEl.style.height = `${win.height}px`;
      winEl.style.zIndex = String(win.zIndex);
      winEl.classList.toggle('minimized', win.minimized);
      winEl.classList.toggle('active', osStore.activeWindowId === win.id && !win.minimized);
    }
  }

  private renderDock(): void {
    const size = osStore.prefs.dockSize;
    const autoHide = osStore.prefs.dockAutoHide;
    const runningSet = new Set(osStore.windows.map((w) => w.appId));

    this.dockWrapEl.classList.toggle('auto-hide', autoHide);
    this.dockWrapEl.innerHTML = `
      <nav class="mac-dock" style="--dock-size:${size}px" aria-label="程序坞">
        ${APP_ICONS.map((item) => {
          const isRunning = item.id !== 'launchpad' && runningSet.has(item.id as MacAppId);
          return `
            <button class="mac-dock-item" data-dock="${item.id}" title="${item.label}">
              <span class="mac-dock-tooltip">${item.label}</span>
              <span class="mac-dock-icon">${item.svg}</span>
              <span class="mac-dock-dot ${isRunning ? 'on' : ''}"></span>
            </button>`;
        }).join('')}
        <div class="mac-dock-sep"></div>
        <button class="mac-dock-item" data-dock="trash" title="废纸篓">
          <span class="mac-dock-tooltip">废纸篓 (${vfs.getTrash().length})</span>
          <span class="mac-dock-icon">${TRASH_SVG}</span>
          <span class="mac-dock-dot"></span>
        </button>
      </nav>
    `;

    const dockEl = this.dockWrapEl.querySelector<HTMLElement>('.mac-dock')!;
    const dockBtns = Array.from(dockEl.querySelectorAll<HTMLButtonElement>('.mac-dock-item'));

    dockBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.dock!;
        soundEngine.playTrackpadClick();
        if (id === 'launchpad') {
          osStore.toggleOverlay('launchpad');
        } else if (id === 'trash') {
          osStore.openApp('finder', { folderId: 'trash' });
        } else {
          osStore.openApp(id as MacAppId);
        }
      });
    });

    // Smooth macOS Dock magnification wave
    if (osStore.prefs.dockMagnification) {
      dockEl.addEventListener('pointermove', (e) => {
        for (const btn of dockBtns) {
          const r = btn.getBoundingClientRect();
          const cx = r.left + r.width / 2;
          const dist = Math.abs(e.clientX - cx);
          const influence = Math.max(0, 1 - dist / (r.width * 2.4));
          const scale = 1 + influence * influence * 0.42;
          btn.style.transform = `translateY(${-influence * 10}px) scale(${scale.toFixed(3)})`;
        }
      });
      dockEl.addEventListener('pointerleave', () => {
        for (const btn of dockBtns) btn.style.transform = '';
      });
    }
  }

  private renderOverlays(): void {
    this.overlayLayerEl.innerHTML = '';

    // 1. Apple Menu dropdown
    if (osStore.appleMenuOpen) {
      const menu = document.createElement('div');
      menu.className = 'mac-overlay-panel mac-apple-menu';
      menu.innerHTML = `
        <button data-am="about">关于本机</button>
        <div class="mac-menu-sep"></div>
        <button data-am="settings">系统设置...</button>
        <button data-am="activity">活动监视器（模拟）</button>
        <div class="mac-menu-sep"></div>
        <button data-am="fullscreen">${appStore.getState().mode === 'fullscreen' ? '退出全屏系统模式' : '进入全屏系统模式'}</button>
        <div class="mac-menu-sep"></div>
        <button data-am="sleep">睡眠（演示）</button>
        <button data-am="restart">重新启动（开机动画）</button>
        <button data-am="lock">锁定屏幕</button>
      `;
      menu.querySelector('[data-am="about"]')?.addEventListener('click', () =>
        osStore.openApp('settings', { settingsPane: 'about' })
      );
      menu.querySelector('[data-am="settings"]')?.addEventListener('click', () =>
        osStore.openApp('settings', { settingsPane: 'appearance' })
      );
      menu.querySelector('[data-am="activity"]')?.addEventListener('click', () => osStore.openApp('activity'));
      menu.querySelector('[data-am="fullscreen"]')?.addEventListener('click', () => {
        osStore.closeAllOverlays();
        appStore.setMode(appStore.getState().mode === 'fullscreen' ? 'macos' : 'fullscreen');
      });
      menu.querySelector('[data-am="sleep"]')?.addEventListener('click', () => {
        osStore.closeAllOverlays();
        appStore.setPowerState('sleeping');
      });
      menu.querySelector('[data-am="restart"]')?.addEventListener('click', () => {
        osStore.closeAllOverlays();
        this.triggerBootSequence();
      });
      menu.querySelector('[data-am="lock"]')?.addEventListener('click', () => {
        osStore.closeAllOverlays();
        appStore.setPowerState('locked');
      });
      this.overlayLayerEl.appendChild(menu);
    }

    // 2. Spotlight Search
    if (osStore.spotlightOpen) {
      const panel = document.createElement('div');
      panel.className = 'mac-overlay-panel mac-spotlight';
      panel.innerHTML = `
        <div class="spot-input-row">
          <span class="spot-ico">🔍</span>
          <input class="spot-input" type="text" placeholder="聚焦搜索：应用、文稿、备忘录或算式（如 24*1024）..." autocomplete="off" />
        </div>
        <div class="spot-results"></div>
      `;
      const input = panel.querySelector<HTMLInputElement>('.spot-input')!;
      const resultsEl = panel.querySelector<HTMLDivElement>('.spot-results')!;

      const updateResults = (qRaw: string) => {
        const q = qRaw.trim().toLowerCase();
        const rows: { icon: string; title: string; sub: string; run: () => void }[] = [];

        // Safe math evaluator for pure arithmetic expressions
        if (/^[0-9+\-*/().\s]+$/.test(q) && /[+\-*/]/.test(q)) {
          try {
            const val = Function(`"use strict"; return (${q});`)();
            if (typeof val === 'number' && Number.isFinite(val)) {
              rows.push({
                icon: '🧮',
                title: `= ${Number(val.toPrecision(12))}`,
                sub: '计算器即时结果',
                run: () => osStore.openApp('calculator'),
              });
            }
          } catch {
            // ignore
          }
        }

        // Apps
        for (const a of APP_ICONS) {
          if (a.id === 'launchpad') continue;
          if (!q || a.label.toLowerCase().includes(q) || a.id.includes(q)) {
            rows.push({
              icon: '⚡',
              title: a.label,
              sub: '应用程序',
              run: () => osStore.openApp(a.id as MacAppId),
            });
          }
        }

        // Virtual files
        if (q) {
          for (const node of vfs.searchAll(q).slice(0, 5)) {
            rows.push({
              icon: node.type === 'folder' ? '📁' : '📄',
              title: node.name,
              sub: vfs.getPath(node.id),
              run: () =>
                osStore.openApp('finder', {
                  folderId: node.type === 'folder' ? node.id : node.parentId ?? 'desktop',
                }),
            });
          }
          for (const note of osStore.notes.filter((n) => n.title.toLowerCase().includes(q)).slice(0, 3)) {
            rows.push({
              icon: '📝',
              title: note.title,
              sub: '备忘录',
              run: () => osStore.openApp('notes'),
            });
          }
        }

        resultsEl.innerHTML = rows
          .slice(0, 8)
          .map(
            (r, idx) => `
          <button class="spot-row ${idx === 0 ? 'first' : ''}" data-sidx="${idx}">
            <span class="spot-row-ico">${r.icon}</span>
            <span class="spot-row-title">${escapeHtml(r.title)}</span>
            <span class="spot-row-sub">${escapeHtml(r.sub)}</span>
          </button>`
          )
          .join('');

        resultsEl.querySelectorAll<HTMLButtonElement>('[data-sidx]').forEach((b) => {
          b.addEventListener('click', () => {
            rows[Number(b.dataset.sidx)].run();
            soundEngine.playTrackpadClick();
          });
        });

        input.onkeydown = (ev) => {
          if (ev.key === 'Enter' && rows[0]) {
            ev.preventDefault();
            rows[0].run();
          }
        };
      };

      input.addEventListener('input', () => updateResults(input.value));
      updateResults('');
      this.overlayLayerEl.appendChild(panel);
      setTimeout(() => input.focus(), 10);
    }

    // 3. Control Center (linked to real 3D MacBook Pro brightness, keyboard backlight & volume!)
    if (osStore.controlCenterOpen) {
      const s = appStore.getState();
      const p = osStore.prefs;
      const cc = document.createElement('div');
      cc.className = 'mac-overlay-panel mac-control-center';
      cc.innerHTML = `
        <div class="cc-grid">
          <button class="cc-tile ${p.wifiEnabled ? 'on' : ''}" data-cc="wifi">
            <span class="cc-ico">${WIFI_SVG}</span>
            <div><strong>Wi-Fi 6E</strong><small>${p.wifiEnabled ? 'Studio-5G' : '已关闭'}</small></div>
          </button>
          <button class="cc-tile ${p.bluetoothEnabled ? 'on' : ''}" data-cc="bt">
            <span class="cc-ico">ᛒ</span>
            <div><strong>蓝牙 5.3</strong><small>${p.bluetoothEnabled ? '已开启' : '已关闭'}</small></div>
          </button>
          <button class="cc-tile ${p.focusMode ? 'on' : ''}" data-cc="focus">
            <span class="cc-ico">🌙</span>
            <div><strong>专注模式</strong><small>${p.focusMode ? '勿扰中' : '关闭'}</small></div>
          </button>
          <button class="cc-tile ${p.appearance === 'dark' ? 'on' : ''}" data-cc="theme">
            <span class="cc-ico">${p.appearance === 'dark' ? '🌒' : '☀️'}</span>
            <div><strong>外观</strong><small>${p.appearance === 'dark' ? '深色模式' : '浅色模式'}</small></div>
          </button>
        </div>

        <div class="cc-slider-card">
          <div class="cc-slider-head"><span>显示器亮度</span><span>${Math.round(s.screenBrightness * 100)}%</span></div>
          <input type="range" min="15" max="100" value="${Math.round(s.screenBrightness * 100)}" data-cc-r="bright" />
        </div>

        <div class="cc-slider-card">
          <div class="cc-slider-head"><span>键盘背光（三维联动）</span><span>${Math.round(s.keyboardBacklight * 100)}%</span></div>
          <input type="range" min="0" max="100" value="${Math.round(s.keyboardBacklight * 100)}" data-cc-r="kb" />
        </div>

        <div class="cc-slider-card">
          <div class="cc-slider-head"><span>声音输出</span><span>${s.muted ? '静音' : `${Math.round(s.volume * 100)}%`}</span></div>
          <input type="range" min="0" max="100" value="${s.muted ? 0 : Math.round(s.volume * 100)}" data-cc-r="vol" />
        </div>
      `;

      cc.querySelector('[data-cc="wifi"]')?.addEventListener('click', () =>
        osStore.setPrefs({ wifiEnabled: !p.wifiEnabled })
      );
      cc.querySelector('[data-cc="bt"]')?.addEventListener('click', () =>
        osStore.setPrefs({ bluetoothEnabled: !p.bluetoothEnabled })
      );
      cc.querySelector('[data-cc="focus"]')?.addEventListener('click', () =>
        osStore.setPrefs({ focusMode: !p.focusMode })
      );
      cc.querySelector('[data-cc="theme"]')?.addEventListener('click', () =>
        osStore.setAppearance(p.appearance === 'dark' ? 'light' : 'dark')
      );
      cc.querySelector<HTMLInputElement>('[data-cc-r="bright"]')?.addEventListener('input', (e) =>
        appStore.setScreenBrightness(Number((e.target as HTMLInputElement).value) / 100)
      );
      cc.querySelector<HTMLInputElement>('[data-cc-r="kb"]')?.addEventListener('input', (e) =>
        appStore.setKeyboardBacklight(Number((e.target as HTMLInputElement).value) / 100)
      );
      cc.querySelector<HTMLInputElement>('[data-cc-r="vol"]')?.addEventListener('input', (e) =>
        appStore.setVolume(Number((e.target as HTMLInputElement).value) / 100)
      );

      this.overlayLayerEl.appendChild(cc);
    }

    // 4. Notification Center
    if (osStore.notificationCenterOpen) {
      const now = new Date();
      const nc = document.createElement('div');
      nc.className = 'mac-overlay-panel mac-notif-center';
      nc.innerHTML = `
        <div class="nc-widget-cal">
          <div class="nc-cal-month">${now.getMonth() + 1} 月 · ${now.getFullYear()}</div>
          <div class="nc-cal-day">${now.getDate()}</div>
          <div class="nc-cal-sub">MacBook Pro 16" · M4 Pro</div>
        </div>
        <div class="nc-section-title">通知中心</div>
        ${
          osStore.notifications.length === 0
            ? `<div class="nc-empty">暂无未读通知</div>`
            : osStore.notifications
                .map(
                  (n) => `
              <div class="nc-card">
                <div class="nc-card-top">
                  <strong>${escapeHtml(n.app)}</strong>
                  <span>${escapeHtml(n.time)}</span>
                  <button class="nc-dismiss" data-dismiss="${n.id}" title="关闭">×</button>
                </div>
                <div class="nc-card-title">${escapeHtml(n.title)}</div>
                <div class="nc-card-body">${escapeHtml(n.body)}</div>
              </div>`
                )
                .join('')
        }
      `;
      nc.querySelectorAll<HTMLButtonElement>('[data-dismiss]').forEach((b) =>
        b.addEventListener('click', () => osStore.dismissNotification(b.dataset.dismiss!))
      );
      this.overlayLayerEl.appendChild(nc);
    }

    // 5. Launchpad full-screen app picker
    if (osStore.launchpadOpen) {
      const lp = document.createElement('div');
      lp.className = 'mac-overlay-panel mac-launchpad';
      lp.innerHTML = `
        <input class="lp-search" type="search" placeholder="搜索应用程序" />
        <div class="lp-grid">
          ${APP_ICONS.filter((a) => a.id !== 'launchpad')
            .map(
              (a) => `
            <button class="lp-item" data-lp="${a.id}">
              <span class="lp-icon">${a.svg}</span>
              <span class="lp-label">${a.label}</span>
            </button>`
            )
            .join('')}
        </div>
      `;
      const lpSearch = lp.querySelector<HTMLInputElement>('.lp-search')!;
      lpSearch.addEventListener('input', () => {
        const q = lpSearch.value.trim().toLowerCase();
        lp.querySelectorAll<HTMLButtonElement>('.lp-item').forEach((item) => {
          const match = !q || item.textContent!.toLowerCase().includes(q) || item.dataset.lp!.includes(q);
          item.style.display = match ? '' : 'none';
        });
      });
      lp.querySelectorAll<HTMLButtonElement>('.lp-item').forEach((b) =>
        b.addEventListener('click', () => {
          osStore.openApp(b.dataset.lp as MacAppId);
          soundEngine.playTrackpadClick();
        })
      );
      lp.addEventListener('click', (e) => {
        if (e.target === lp) osStore.closeAllOverlays();
      });
      this.overlayLayerEl.appendChild(lp);
    }
  }

  private renderPowerOverlay(): void {
    const p = appStore.getState().powerState;
    if (p === 'desktop') {
      this.powerOverlayEl.classList.add('hidden');
      this.powerOverlayEl.innerHTML = '';
      return;
    }

    this.powerOverlayEl.classList.remove('hidden');

    if (p === 'off' || p === 'sleeping') {
      this.powerOverlayEl.style.backgroundImage = '';
      this.powerOverlayEl.className = 'mac-power-overlay dark-sleep';
      this.powerOverlayEl.innerHTML = `
        <div class="sleep-hint">
          <div class="sleep-logo">${APPLE_SVG}</div>
          <p>${p === 'sleeping' ? '模拟休眠中 · 轻点屏幕、Touch ID 或打开上盖以唤醒' : '已关机 · 轻点 Touch ID 或此处开机演示'}</p>
        </div>
      `;
      this.powerOverlayEl.onclick = () => {
        if (p === 'off') this.triggerBootSequence();
        else {
          appStore.setPowerState('locked');
          soundEngine.playSystemAlert();
        }
      };
      return;
    }

    if (p === 'booting') {
      this.powerOverlayEl.style.backgroundImage = '';
      this.powerOverlayEl.className = 'mac-power-overlay booting';
      this.powerOverlayEl.onclick = null;
      this.powerOverlayEl.innerHTML = `
        <div class="boot-apple">${APPLE_SVG}</div>
        <div class="boot-bar"><div class="boot-bar-fill"></div></div>
        <div class="boot-sub">macOS Sequoia · 模拟开机演示</div>
      `;
      return;
    }

    // Lock Screen (macOS Sequoia centered large typography clock + Touch ID unlock)
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    const dateText = now.toLocaleDateString('zh-CN', { month: 'long', day: 'numeric', weekday: 'long' });

    this.powerOverlayEl.className = 'mac-power-overlay lock-screen';
    this.powerOverlayEl.onclick = null;
    this.powerOverlayEl.style.backgroundImage = `url("${getWallpaperDataUrl(osStore.prefs.wallpaper)}")`;
    this.powerOverlayEl.innerHTML = `
      <div class="lock-top">
        <div class="lock-clock-date">${dateText}</div>
        <div class="lock-clock-time">${hh}:${mm}</div>
      </div>
      <div class="lock-user">
        <div class="lock-avatar">M4</div>
        <div class="lock-name">M4 Pro 创作者</div>
        <button class="lock-unlock-btn" data-lock="unlock">轻触 Touch ID 或点击进入桌面</button>
        <div class="lock-actions">
          <button data-lock="sleep">睡眠</button>
          <button data-lock="restart">重新启动</button>
        </div>
      </div>
    `;
    this.powerOverlayEl.querySelector('[data-lock="unlock"]')?.addEventListener('click', () => {
      appStore.setPowerState('desktop');
      soundEngine.playSystemAlert();
    });
    this.powerOverlayEl.querySelector('[data-lock="sleep"]')?.addEventListener('click', () => {
      appStore.setPowerState('sleeping');
    });
    this.powerOverlayEl.querySelector('[data-lock="restart"]')?.addEventListener('click', () => {
      this.triggerBootSequence();
    });
  }

  private showContextMenu(clientX: number, clientY: number): void {
    const { sx, sy, rect } = this.getLogicalScale();
    const lx = Math.min(MBP.MACOS_LOGICAL_W - 210, Math.max(12, (clientX - rect.left) * sx));
    const ly = Math.min(MBP.MACOS_LOGICAL_H - 220, Math.max(44, (clientY - rect.top) * sy));

    this.contextMenuEl.style.left = `${lx}px`;
    this.contextMenuEl.style.top = `${ly}px`;
    this.contextMenuEl.classList.remove('hidden');
    this.contextMenuEl.innerHTML = `
      <button data-cm="new-folder">新建文件夹</button>
      <button data-cm="new-file">新建文本文稿</button>
      <div class="mac-menu-sep"></div>
      <button data-cm="wallpaper">更改墙纸...</button>
      <button data-cm="next-wp">切换下一张壁纸</button>
      <div class="mac-menu-sep"></div>
      <button data-cm="about">关于本机</button>
      <button data-cm="lock">锁定屏幕</button>
    `;
    this.contextMenuEl.querySelector('[data-cm="new-folder"]')?.addEventListener('click', () => {
      vfs.createFolder('desktop', '新建文件夹');
      this.hideContextMenu();
    });
    this.contextMenuEl.querySelector('[data-cm="new-file"]')?.addEventListener('click', () => {
      vfs.createFile('desktop', '桌面笔记.txt', '通过桌面右键菜单新建的虚拟文稿。\n');
      this.hideContextMenu();
    });
    this.contextMenuEl.querySelector('[data-cm="wallpaper"]')?.addEventListener('click', () => {
      osStore.openApp('settings', { settingsPane: 'wallpaper' });
      this.hideContextMenu();
    });
    this.contextMenuEl.querySelector('[data-cm="next-wp"]')?.addEventListener('click', () => {
      const idx = WALLPAPERS.findIndex((w) => w.id === osStore.prefs.wallpaper);
      osStore.setWallpaper(WALLPAPERS[(idx + 1) % WALLPAPERS.length].id);
      this.hideContextMenu();
    });
    this.contextMenuEl.querySelector('[data-cm="about"]')?.addEventListener('click', () => {
      osStore.openApp('settings', { settingsPane: 'about' });
      this.hideContextMenu();
    });
    this.contextMenuEl.querySelector('[data-cm="lock"]')?.addEventListener('click', () => {
      appStore.setPowerState('locked');
      this.hideContextMenu();
    });
  }

  private hideContextMenu(): void {
    this.contextMenuEl.classList.add('hidden');
  }

  dispose(): void {
    window.clearInterval(this.clockTimer);
    window.clearTimeout(this.bootTimer);
    this.appInstances.forEach((inst) => inst.dispose?.());
  }
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
