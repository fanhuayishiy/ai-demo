import {
  AppearanceMode,
  MacAppId,
  MacNote,
  MacNotification,
  MacOSPrefs,
  MacPhotoItem,
  MacWindowState,
  WallpaperId,
} from './types';
import { createBuiltInPhotos, WALLPAPERS } from './wallpapers';
import { vfs } from './vfs';
import { clearProjectNamespaceKeys, loadJSON, removeKey, saveJSON, STORAGE_KEYS } from '../state/storage';
import { appStore } from '../state/store';
import { MBP } from '../config/geometry';

export const DEFAULT_MACOS_PREFS: MacOSPrefs = {
  appearance: 'dark',
  wallpaper: 'sequoia-sunrise',
  dockSize: 56,
  dockMagnification: true,
  dockAutoHide: false,
  wifiEnabled: true,
  bluetoothEnabled: true,
  focusMode: false,
};

const DEFAULT_NOTES: MacNote[] = [
  {
    id: 'note-1',
    title: 'MacBook Pro 16" M4 Pro 体验记录',
    body:
      'Apple M4 Pro（14 核中央处理器 + 20 核图形处理器）带来 273GB/s 统一内存带宽与三个 Thunderbolt 5 端口。\n\nLiquid Retina XDR 屏幕在 1000 尼特持续全屏亮度与 120Hz ProMotion 刷新率下，剪辑 ProRes 与查看 P3 摄影样张非常通透。',
    updatedAt: Date.now() - 1000 * 60 * 42,
  },
  {
    id: 'note-2',
    title: '快捷操作与键盘联动',
    body:
      '- Command/Ctrl + Space：打开 Spotlight 聚焦搜索\n- Command/Ctrl + W：关闭当前活动窗口\n- Command/Ctrl + M：最小化当前窗口\n- Command/Ctrl + N：在备忘录或 Finder 中新建内容\n- 轻点三维键盘右上角 Touch ID：锁屏 / 休眠 / 唤醒演示',
    updatedAt: Date.now() - 1000 * 60 * 180,
  },
];

const APP_WINDOW_DEFAULTS: Record<
  MacAppId,
  { title: string; width: number; height: number; minWidth: number; minHeight: number }
> = {
  finder: { title: '访达', width: 920, height: 590, minWidth: 620, minHeight: 400 },
  safari: { title: 'Safari 浏览器', width: 1060, height: 690, minWidth: 660, minHeight: 440 },
  notes: { title: '备忘录', width: 860, height: 570, minWidth: 580, minHeight: 380 },
  calculator: { title: '计算器', width: 320, height: 486, minWidth: 300, minHeight: 460 },
  photos: { title: '照片', width: 960, height: 640, minWidth: 640, minHeight: 440 },
  settings: { title: '系统设置', width: 880, height: 610, minWidth: 660, minHeight: 460 },
  terminal: { title: '终端 — creator@MacBook-Pro', width: 780, height: 500, minWidth: 500, minHeight: 340 },
  activity: { title: '活动监视器（模拟）', width: 820, height: 540, minWidth: 580, minHeight: 400 },
};

type OSListener = () => void;

class MacOSStore {
  prefs: MacOSPrefs;
  windows: MacWindowState[] = [];
  activeWindowId: string | null = null;
  notes: MacNote[];
  photos: MacPhotoItem[];
  notifications: MacNotification[];

  // System overlays
  spotlightOpen = false;
  controlCenterOpen = false;
  notificationCenterOpen = false;
  launchpadOpen = false;
  appleMenuOpen = false;

  // Settings tab navigation
  activeSettingsPane = 'about';
  // Finder current folder & selected file preview
  finderFolderId = 'desktop';
  finderViewMode: 'icons' | 'list' = 'icons';

  private zCounter = 10;
  private listeners = new Set<OSListener>();

  constructor() {
    const savedPrefs = loadJSON<Partial<MacOSPrefs> | null>(STORAGE_KEYS.MACOS_PREFS, null);
    this.prefs = { ...DEFAULT_MACOS_PREFS, ...(savedPrefs ?? {}) };

    const savedNotes = loadJSON<MacNote[] | null>(STORAGE_KEYS.MACOS_NOTES, null);
    this.notes = Array.isArray(savedNotes) && savedNotes.length > 0 ? savedNotes : structuredClone(DEFAULT_NOTES);

    const builtIns = createBuiltInPhotos();
    const savedUserPhotos = loadJSON<MacPhotoItem[] | null>(STORAGE_KEYS.MACOS_PHOTOS, null);
    this.photos = [...builtIns, ...(Array.isArray(savedUserPhotos) ? savedUserPhotos : [])];

    this.notifications = [
      {
        id: 'notif-1',
        app: '系统提示',
        title: 'MacBook Pro (16 英寸，2024)',
        body: '当前正运行于 MAC//PRO 三维融合模拟体验环境，支持实体键盘与三维触控板联动。',
        time: '刚刚',
      },
      {
        id: 'notif-2',
        app: 'Liquid Retina XDR',
        title: 'ProMotion 自适应刷新率已就绪',
        body: '3456 × 2234 · 254 ppi · P3 广色域。可在「系统设置」切换壁纸与亮度。',
        time: '2 分钟前',
      },
    ];

    // Sync initial wallpaper color bounce to 3D laptop
    this.syncWallpaperDominantColor();

    // Open a clean welcome Finder window by default so the desktop looks alive immediately
    this.openApp('finder');
  }

  subscribe(cb: OSListener): () => void {
    this.listeners.add(cb);
    return () => this.listeners.delete(cb);
  }

  emit(): void {
    this.listeners.forEach((l) => l());
  }

  private syncWallpaperDominantColor(): void {
    const meta = WALLPAPERS.find((w) => w.id === this.prefs.wallpaper) ?? WALLPAPERS[0];
    appStore.setScreenDominantColor(meta.dominantHex);
  }

  setPrefs(partial: Partial<MacOSPrefs>): void {
    this.prefs = { ...this.prefs, ...partial };
    saveJSON(STORAGE_KEYS.MACOS_PREFS, this.prefs);
    if (partial.wallpaper) {
      this.syncWallpaperDominantColor();
    }
    this.emit();
  }

  setAppearance(mode: AppearanceMode): void {
    this.setPrefs({ appearance: mode });
  }

  setWallpaper(id: WallpaperId): void {
    this.setPrefs({ wallpaper: id });
  }

  closeAllOverlays(): void {
    if (
      !this.spotlightOpen &&
      !this.controlCenterOpen &&
      !this.notificationCenterOpen &&
      !this.launchpadOpen &&
      !this.appleMenuOpen
    ) {
      return;
    }
    this.spotlightOpen = false;
    this.controlCenterOpen = false;
    this.notificationCenterOpen = false;
    this.launchpadOpen = false;
    this.appleMenuOpen = false;
    this.emit();
  }

  toggleOverlay(
    which: 'spotlight' | 'controlCenter' | 'notificationCenter' | 'launchpad' | 'appleMenu'
  ): void {
    const map = {
      spotlight: 'spotlightOpen',
      controlCenter: 'controlCenterOpen',
      notificationCenter: 'notificationCenterOpen',
      launchpad: 'launchpadOpen',
      appleMenu: 'appleMenuOpen',
    } as const;
    const next = !this[map[which]];
    this.spotlightOpen = false;
    this.controlCenterOpen = false;
    this.notificationCenterOpen = false;
    this.launchpadOpen = false;
    this.appleMenuOpen = false;
    this[map[which]] = next;
    this.emit();
  }

  openApp(appId: MacAppId, opts?: { settingsPane?: string; folderId?: string }): MacWindowState {
    if (opts?.settingsPane) this.activeSettingsPane = opts.settingsPane;
    if (opts?.folderId) this.finderFolderId = opts.folderId;

    this.closeAllOverlays();

    const existing = this.windows.find((w) => w.appId === appId);
    if (existing) {
      existing.minimized = false;
      existing.zIndex = ++this.zCounter;
      this.activeWindowId = existing.id;
      this.emit();
      return existing;
    }

    const def = APP_WINDOW_DEFAULTS[appId];
    const cascade = (this.windows.length % 5) * 34;
    const x = Math.min(
      MBP.MACOS_LOGICAL_W - def.width - 40,
      Math.max(48, Math.round((MBP.MACOS_LOGICAL_W - def.width) / 2 - 40 + cascade))
    );
    const y = Math.min(
      MBP.MACOS_LOGICAL_H - def.height - 110,
      Math.max(54, Math.round((MBP.MACOS_LOGICAL_H - def.height) / 2 - 48 + cascade))
    );

    const win: MacWindowState = {
      id: `win_${appId}_${Date.now()}`,
      appId,
      title: def.title,
      x,
      y,
      width: def.width,
      height: def.height,
      minWidth: def.minWidth,
      minHeight: def.minHeight,
      zIndex: ++this.zCounter,
      minimized: false,
      maximized: false,
    };
    this.windows.push(win);
    this.activeWindowId = win.id;
    this.emit();
    return win;
  }

  focusWindow(id: string): void {
    const w = this.windows.find((win) => win.id === id);
    if (!w) return;
    w.minimized = false;
    w.zIndex = ++this.zCounter;
    this.activeWindowId = w.id;
    this.emit();
  }

  closeWindow(id: string): void {
    this.windows = this.windows.filter((w) => w.id !== id);
    if (this.activeWindowId === id) {
      const top = [...this.windows]
        .filter((w) => !w.minimized)
        .sort((a, b) => b.zIndex - a.zIndex)[0];
      this.activeWindowId = top?.id ?? null;
    }
    this.emit();
  }

  minimizeWindow(id: string): void {
    const w = this.windows.find((win) => win.id === id);
    if (!w) return;
    w.minimized = true;
    if (this.activeWindowId === id) {
      const top = [...this.windows]
        .filter((win) => !win.minimized)
        .sort((a, b) => b.zIndex - a.zIndex)[0];
      this.activeWindowId = top?.id ?? null;
    }
    this.emit();
  }

  toggleMaximizeWindow(id: string): void {
    const w = this.windows.find((win) => win.id === id);
    if (!w) return;
    if (w.maximized && w.prevRect) {
      w.x = w.prevRect.x;
      w.y = w.prevRect.y;
      w.width = w.prevRect.width;
      w.height = w.prevRect.height;
      w.maximized = false;
    } else {
      w.prevRect = { x: w.x, y: w.y, width: w.width, height: w.height };
      w.x = 12;
      w.y = 42;
      w.width = MBP.MACOS_LOGICAL_W - 24;
      w.height = MBP.MACOS_LOGICAL_H - (this.prefs.dockAutoHide ? 56 : 132);
      w.maximized = true;
    }
    w.zIndex = ++this.zCounter;
    this.activeWindowId = w.id;
    this.emit();
  }

  moveResizeWindow(id: string, x: number, y: number, width: number, height: number): void {
    const w = this.windows.find((win) => win.id === id);
    if (!w) return;
    const clampedW = Math.min(MBP.MACOS_LOGICAL_W - 16, Math.max(w.minWidth, width));
    const clampedH = Math.min(MBP.MACOS_LOGICAL_H - 52, Math.max(w.minHeight, height));
    const clampedX = Math.min(MBP.MACOS_LOGICAL_W - 120, Math.max(-clampedW + 120, x));
    const clampedY = Math.min(MBP.MACOS_LOGICAL_H - 96, Math.max(38, y));
    w.x = Math.round(clampedX);
    w.y = Math.round(clampedY);
    w.width = Math.round(clampedW);
    w.height = Math.round(clampedH);
    w.maximized = false;
  }

  getActiveAppTitle(): string {
    const active = this.windows.find((w) => w.id === this.activeWindowId && !w.minimized);
    if (!active) return '访达';
    return APP_WINDOW_DEFAULTS[active.appId].title.split(' ')[0];
  }

  // Notes CRUD
  createNote(): MacNote {
    const n: MacNote = {
      id: `note_${Date.now()}`,
      title: '新建备忘录',
      body: '',
      updatedAt: Date.now(),
    };
    this.notes.unshift(n);
    saveJSON(STORAGE_KEYS.MACOS_NOTES, this.notes);
    this.emit();
    return n;
  }

  updateNote(id: string, title: string, body: string): void {
    const n = this.notes.find((item) => item.id === id);
    if (!n) return;
    n.title = title;
    n.body = body;
    n.updatedAt = Date.now();
    saveJSON(STORAGE_KEYS.MACOS_NOTES, this.notes);
  }

  deleteNote(id: string): void {
    this.notes = this.notes.filter((n) => n.id !== id);
    if (this.notes.length === 0) {
      this.notes.push({
        id: `note_${Date.now()}`,
        title: '新建备忘录',
        body: '',
        updatedAt: Date.now(),
      });
    }
    saveJSON(STORAGE_KEYS.MACOS_NOTES, this.notes);
    this.emit();
  }

  // Photos local import
  addImportedPhoto(title: string, dataUrl: string): MacPhotoItem {
    const item: MacPhotoItem = {
      id: `photo_user_${Date.now()}`,
      title,
      subtitle: '本地导入图片（仅保存在浏览器沙箱）',
      date: new Date().toLocaleDateString('zh-CN'),
      resolution: '导入图像',
      dataUrl,
      userImported: true,
    };
    this.photos.push(item);
    const userOnly = this.photos.filter((p) => p.userImported);
    saveJSON(STORAGE_KEYS.MACOS_PHOTOS, userOnly);
    this.emit();
    return item;
  }

  dismissNotification(id: string): void {
    this.notifications = this.notifications.filter((n) => n.id !== id);
    this.emit();
  }

  pushNotification(app: string, title: string, body: string): void {
    this.notifications.unshift({
      id: `notif_${Date.now()}`,
      app,
      title,
      body,
      time: '刚刚',
    });
    if (this.notifications.length > 8) this.notifications.pop();
    this.emit();
  }

  /** Reset macOS preferences ONLY (appearance, wallpaper, dock) */
  resetSystemPreferences(): void {
    removeKey(STORAGE_KEYS.MACOS_PREFS);
    this.prefs = { ...DEFAULT_MACOS_PREFS };
    this.syncWallpaperDominantColor();
    this.emit();
  }

  /** Clear simulated user data (VFS files, Notes, imported Photos) after user confirmation */
  clearSimulatedUserData(): void {
    clearProjectNamespaceKeys([
      STORAGE_KEYS.MACOS_VFS,
      STORAGE_KEYS.MACOS_NOTES,
      STORAGE_KEYS.MACOS_PHOTOS,
    ]);
    vfs.resetToDefaults();
    this.notes = structuredClone(DEFAULT_NOTES);
    this.photos = createBuiltInPhotos();
    this.windows = [];
    this.activeWindowId = null;
    this.openApp('finder');
    this.emit();
  }
}

export const osStore = new MacOSStore();
