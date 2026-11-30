/**
 * Tiny localStorage wrapper.
 *
 * Third-party browsers, Safari private mode, embedded webviews and strict
 * privacy settings can all throw on access. Analytics and consent must never
 * break the page because of that, so every call is guarded.
 */

export function readStorage(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function writeStorage(key: string, value: string): boolean {
  try {
    window.localStorage.setItem(key, value);
    return true;
  } catch {
    return false;
  }
}
