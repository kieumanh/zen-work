type Store = 'localStorage' | 'sessionStorage';

export function readStored(storage: Store, key: string): unknown {
  try { return JSON.parse(window[storage].getItem(key) || 'null'); } catch { return null; }
}

export function storeValue(storage: Store, key: string, value: unknown) {
  try { window[storage].setItem(key, JSON.stringify(value)); return true; } catch { return false; }
}

export function removeStored(storage: Store, key: string) {
  try { window[storage].removeItem(key); return true; } catch { return false; }
}
