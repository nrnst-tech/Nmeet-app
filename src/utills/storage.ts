import AsyncStorage, {
  createAsyncStorage,
} from '@react-native-async-storage/async-storage';

export const STORAGE_KEYS = {
  REMEMBERED_EMAIL: 'remembered_email',
  HAS_SEEN_SPLASH: 'has_seen_splash',
  DOWNLOADED_FILES: 'downloaded_files',
} as const;

const appStorage =
  typeof createAsyncStorage === 'function'
    ? createAsyncStorage('nmeet')
    : AsyncStorage;

const memoryCache = new Map<string, string>();

export const storage = {
  async getItem(key: string): Promise<string | null> {
    try {
      const value = await appStorage.getItem(key);
      if (value !== null) {
        memoryCache.set(key, value);
        return value;
      }
    } catch (e) {
      console.warn('[storage] getItem failed, falling back to memory:', e);
    }
    return memoryCache.get(key) ?? null;
  },

  async setItem(key: string, value: string): Promise<void> {
    memoryCache.set(key, value);
    try {
      await appStorage.setItem(key, value);
    } catch (e) {
      console.warn('[storage] setItem failed, kept in memory only:', e);
    }
  },

  async removeItem(key: string): Promise<void> {
    memoryCache.delete(key);
    try {
      await appStorage.removeItem(key);
    } catch (e) {
      console.warn('[storage] removeItem failed:', e);
    }
  },
};
