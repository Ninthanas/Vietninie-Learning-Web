// Lightweight shared state for background music toggle (AmbientMusic <-> AccountMenu)
const ENABLED_KEY = 'vietninie_bgm_enabled';
const VOLUME_KEY = 'vietninie_bgm_volume';
const EVENT_NAME = 'vietninie:bgm-updated';

export function isBgmEnabled() {
  try {
    return localStorage.getItem(ENABLED_KEY) !== 'false';
  } catch {
    return true;
  }
}

export function getBgmVolume() {
  try {
    const raw = localStorage.getItem(VOLUME_KEY);
    if (raw === null) return 15;
    const n = Number(raw);
    return Number.isFinite(n) ? Math.min(100, Math.max(0, Math.round(n))) : 15;
  } catch {
    return 15;
  }
}

export function setBgmEnabled(next) {
  const val = Boolean(next);
  try {
    localStorage.setItem(ENABLED_KEY, String(val));
  } catch {
    /* ignore */
  }
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(EVENT_NAME, { detail: { enabled: val, volume: getBgmVolume() } }));
  }
  return val;
}

export function setBgmVolume(next) {
  const val = Math.min(100, Math.max(0, Math.round(Number(next) || 0)));
  try {
    localStorage.setItem(VOLUME_KEY, String(val));
  } catch {
    /* ignore */
  }
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(EVENT_NAME, { detail: { enabled: isBgmEnabled(), volume: val } }));
  }
  return val;
}

export function toggleBgm() {
  return setBgmEnabled(!isBgmEnabled());
}

export function subscribeBgm(callback) {
  const onEvent = (e) => callback(e.detail || { enabled: isBgmEnabled(), volume: getBgmVolume() });
  const onStorage = (e) => {
    if (e.key === ENABLED_KEY || e.key === VOLUME_KEY) {
      callback({ enabled: isBgmEnabled(), volume: getBgmVolume() });
    }
  };
  window.addEventListener(EVENT_NAME, onEvent);
  window.addEventListener('storage', onStorage);
  return () => {
    window.removeEventListener(EVENT_NAME, onEvent);
    window.removeEventListener('storage', onStorage);
  };
}
