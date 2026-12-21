export type MacAppId =
  | 'finder'
  | 'safari'
  | 'notes'
  | 'calculator'
  | 'photos'
  | 'settings'
  | 'terminal'
  | 'activity';

export type AppearanceMode = 'dark' | 'light';

export type WallpaperId =
  | 'sequoia-sunrise'
  | 'pro-dark-ribbon'
  | 'pacific-dusk'
  | 'monterey-silk'
  | 'silver-studio';

export interface VfsNode {
  id: string;
  name: string;
  type: 'folder' | 'file';
  parentId: string | null;
  content?: string;
  mime?: string;
  imageDataUrl?: string;
  createdAt: number;
  updatedAt: number;
  trashed?: boolean;
  originalParentId?: string | null;
}

export interface MacNote {
  id: string;
  title: string;
  body: string;
  updatedAt: number;
}

export interface MacPhotoItem {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  resolution: string;
  dataUrl: string;
  userImported?: boolean;
}

export interface MacWindowState {
  id: string;
  appId: MacAppId;
  title: string;
  x: number;
  y: number;
  width: number;
  height: number;
  minWidth: number;
  minHeight: number;
  zIndex: number;
  minimized: boolean;
  maximized: boolean;
  prevRect?: { x: number; y: number; width: number; height: number };
}

export interface MacOSPrefs {
  appearance: AppearanceMode;
  wallpaper: WallpaperId;
  dockSize: number; // 44..72
  dockMagnification: boolean;
  dockAutoHide: boolean;
  wifiEnabled: boolean;
  bluetoothEnabled: boolean;
  focusMode: boolean;
}

export interface MacNotification {
  id: string;
  app: string;
  title: string;
  body: string;
  time: string;
}
