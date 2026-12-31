// ============================================================================
// GENTLE UI & MASCOT SOUND EFFECTS (Web Audio API, zero external files)
// Safe on static GitHub Pages, offline, and restricted/headless browsers.
// ============================================================================

const SFX_STORAGE_KEY = 'vietninie_sfx_muted';
const listeners = new Set();

let audioCtx = null;
let initialized = false;

function readMuted() {
  try {
    return typeof localStorage !== 'undefined' && localStorage.getItem(SFX_STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}

export function isSfxEnabled() {
  return !readMuted();
}

export function subscribeSfx(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

function notify() {
  const enabled = isSfxEnabled();
  listeners.forEach((fn) => fn(enabled));
}

export function toggleSfx() {
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(SFX_STORAGE_KEY, readMuted() ? '0' : '1');
    }
  } catch {
    /* ignore storage errors */
  }
  const enabled = isSfxEnabled();
  notify();
  if (enabled) playClick();
  return enabled;
}

function getContext() {
  if (typeof window === 'undefined') return null;
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    try {
      audioCtx = new Ctx();
    } catch {
      return null;
    }
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone({ fromFreq, toFreq = fromFreq, duration = 0.05, delay = 0, type = 'sine', volume = 0.06 }) {
  if (!isSfxEnabled()) return;
  try {
    const ctx = getContext();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(fromFreq, now);
    if (toFreq !== fromFreq) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, toFreq), now + duration);
    }
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + Math.min(0.008, duration * 0.25));
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.015);
  } catch {
    /* ignore audio errors */
  }
}

/** Short soft wooden-bubble tap for buttons & navigation links. */
export function playClick() {
  playTone({ fromFreq: 540, toFreq: 760, duration: 0.036, type: 'sine', volume: 0.055 });
}

/** Playful 2-note rising chirp when poking 3D Ni Ni. */
export function playMascotPoke() {
  playTone({ fromFreq: 587, toFreq: 740, duration: 0.075, delay: 0, type: 'triangle', volume: 0.085 });
  playTone({ fromFreq: 880, toFreq: 1046, duration: 0.095, delay: 0.055, type: 'sine', volume: 0.075 });
}

/** Warm airy chime when opening the Ni Ni chat panel. */
export function playChatOpen() {
  playTone({ fromFreq: 523, toFreq: 659, duration: 0.105, type: 'sine', volume: 0.075 });
}

/** Crisp bubble pop when sending a chat message. */
export function playChatSend() {
  playTone({ fromFreq: 460, toFreq: 640, duration: 0.05, type: 'sine', volume: 0.065 });
}

/** Pleasant 2-note soft bell when Ni Ni replies. */
export function playChatReply() {
  playTone({ fromFreq: 659, duration: 0.08, delay: 0, type: 'sine', volume: 0.065 });
  playTone({ fromFreq: 784, duration: 0.11, delay: 0.055, type: 'sine', volume: 0.07 });
}

/** Bubbly water-drop plop when watering Vườn Ni Ni. */
export function playWater() {
  playTone({ fromFreq: 360, toFreq: 720, duration: 0.06, delay: 0, type: 'sine', volume: 0.08 });
  playTone({ fromFreq: 720, toFreq: 520, duration: 0.065, delay: 0.045, type: 'sine', volume: 0.075 });
}

/** Celebratory 3-note chime for claiming missions, chests, harvests, or unlocking companions. */
export function playReward() {
  playTone({ fromFreq: 523, duration: 0.09, delay: 0, type: 'triangle', volume: 0.075 });
  playTone({ fromFreq: 659, duration: 0.09, delay: 0.065, type: 'triangle', volume: 0.08 });
  playTone({ fromFreq: 784, duration: 0.15, delay: 0.13, type: 'sine', volume: 0.085 });
}

const INTERACTIVE_SELECTOR = 'button, a, [role="button"], [role="tab"], .onboarding-card';

/** Single delegated click listener for subtle button feedback across the app. */
export function initClickSfx() {
  if (initialized || typeof document === 'undefined') return;
  initialized = true;
  document.addEventListener(
    'click',
    (e) => {
      if (!isSfxEnabled()) return;
      const target = e.target;
      if (!(target instanceof Element)) return;
      if (target.closest('[data-sfx="none"], [data-sfx="custom"]')) return;
      const interactive = target.closest(INTERACTIVE_SELECTOR);
      if (!interactive) return;
      if (interactive.hasAttribute('disabled') || interactive.getAttribute('aria-disabled') === 'true') return;
      playClick();
    },
    { passive: true }
  );
}
