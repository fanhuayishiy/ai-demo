/**
 * Dedicated localStorage persistence wrapper for MAC//PRO showcase & simulated macOS.
 * Strictly isolated under our own namespace prefix. Never calls localStorage.clear().
 */
export const STORAGE_PREFIX = 'macpro16_m4pro_2024_v1:';

export const STORAGE_KEYS = {
  SHOWCASE: `${STORAGE_PREFIX}showcase`,
  MACOS_PREFS: `${STORAGE_PREFIX}macos_prefs`,
  MACOS_VFS: `${STORAGE_PREFIX}macos_vfs`,
  MACOS_NOTES: `${STORAGE_PREFIX}macos_notes`,
  MACOS_PHOTOS: `${STORAGE_PREFIX}macos_photos`,
} as const;

let storageAvailableCache: boolean | null = null;

export function isStorageAvailable(): boolean {
  if (storageAvailableCache !== null) return storageAvailableCache;
  try {
    const testKey = `${STORAGE_PREFIX}__probe__`;
    window.localStorage.setItem(testKey, '1');
    window.localStorage.removeItem(testKey);
    storageAvailableCache = true;
  } catch {
    storageAvailableCache = false;
  }
  return storageAvailableCache;
}

export function loadJSON<T>(key: string, fallback: T): T {
  if (!isStorageAvailable()) return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as T;
    return parsed ?? fallback;
  } catch {
    return fallback;
  }
}

export function saveJSON<T>(key: string, value: T): boolean {
  if (!isStorageAvailable()) return false;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export function removeKey(key: string): void {
  if (!isStorageAvailable()) return;
  try {
    window.localStorage.removeItem(key);
  } catch {
    // ignore
  }
}

export function clearProjectNamespaceKeys(keys: string[]): void {
  if (!isStorageAvailable()) return;
  for (const key of keys) {
    if (key.startsWith(STORAGE_PREFIX)) {
      removeKey(key);
    }
  }
}
