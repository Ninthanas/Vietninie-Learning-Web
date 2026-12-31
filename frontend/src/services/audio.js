// ============================================================================
// AUDIO ENGINE — single-source TTS (no echo): native Web Speech voice first,
// otherwise Youdao / Google TTS stream. Ported 1:1 from the legacy app.js.
// ============================================================================
let sharedAudio = null;
let unlocked = false;
let playRequestId = 0;
let lastSpeakTime = 0;
let lastSpeakText = '';

function ensureNoReferrer() {
  if (!document.querySelector('meta[name="referrer"]')) {
    const meta = document.createElement('meta');
    meta.name = 'referrer';
    meta.content = 'no-referrer';
    document.head.appendChild(meta);
  }
}

function getAudioElement() {
  if (!sharedAudio) {
    sharedAudio = new Audio();
    sharedAudio.preload = 'auto';
    sharedAudio.setAttribute('playsinline', '');
    sharedAudio.setAttribute('webkit-playsinline', '');
    try {
      sharedAudio.referrerPolicy = 'no-referrer';
    } catch (e) {
      /* ignore */
    }
  }
  return sharedAudio;
}

let sequenceTimer = null;

export function stopAll() {
  playRequestId += 1;
  if (sequenceTimer) {
    clearTimeout(sequenceTimer);
    sequenceTimer = null;
  }
  if ('speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch (e) {
      /* ignore */
    }
  }
  if (sharedAudio) {
    try {
      sharedAudio.onplaying = null;
      sharedAudio.onerror = null;
      sharedAudio.onended = null;
      sharedAudio.pause();
      sharedAudio.removeAttribute('src');
      sharedAudio.load();
    } catch (e) {
      /* ignore */
    }
  }
}

function unlockMobileAudio() {
  if (unlocked) return;
  unlocked = true;
  ensureNoReferrer();
  const audio = getAudioElement();
  try {
    audio.src = 'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';
    const p = audio.play();
    if (p !== undefined) {
      p.then(() => {
        audio.pause();
        audio.currentTime = 0;
      }).catch(() => {});
    }
  } catch (e) {
    /* ignore */
  }
}

/** Call once at startup (main.jsx). */
export function initAudio() {
  if ('speechSynthesis' in window && window.speechSynthesis.onvoiceschanged !== undefined) {
    window.speechSynthesis.onvoiceschanged = () => window.speechSynthesis.getVoices();
  }
  document.addEventListener('touchstart', unlockMobileAudio, { once: true, passive: true });
  document.addEventListener('click', unlockMobileAudio, { once: true, passive: true });
}

function hasNativeVoiceFor(langCode = 'vi-VN') {
  if (!('speechSynthesis' in window)) return false;
  try {
    const prefix = langCode.toLowerCase().slice(0, 2);
    return (window.speechSynthesis.getVoices() || []).some((v) => v.lang && v.lang.toLowerCase().startsWith(prefix));
  } catch (e) {
    return false;
  }
}

function speakStreamOnly(text, langCode, reqId, options = {}) {
  if (reqId !== playRequestId) return;
  const { rate = 0.92, onEnd } = options;
  if ('speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch (e) {
      /* ignore */
    }
  }
  const isVi = langCode.toLowerCase().startsWith('vi');
  const encoded = encodeURIComponent(text);
  const primaryUrl = `https://dict.youdao.com/dictvoice?audio=${encoded}&le=${isVi ? 'vi' : 'zh'}`;
  const backupUrl = `https://translate.googleapis.com/translate_tts?ie=UTF-8&q=${encoded}&tl=${isVi ? 'vi' : 'zh-CN'}&client=gtx`;
  const audio = getAudioElement();
  let triedBackup = false;
  let finished = false;
  const done = () => {
    if (finished || reqId !== playRequestId) return;
    finished = true;
    if (onEnd) onEnd();
  };

  audio.playbackRate = rate < 0.85 ? 0.82 : 1.0;
  audio.onended = done;
  audio.onerror = () => {
    if (reqId !== playRequestId) return;
    if (triedBackup) {
      done();
      return;
    }
    triedBackup = true;
    audio.src = backupUrl;
    audio.playbackRate = rate < 0.85 ? 0.82 : 1.0;
    audio.play().catch(done);
  };
  audio.src = primaryUrl;
  audio.play().catch(() => {
    if (reqId !== playRequestId) return;
    if (!triedBackup) {
      triedBackup = true;
      audio.src = backupUrl;
      audio.playbackRate = rate < 0.85 ? 0.82 : 1.0;
      audio.play().catch(done);
    } else {
      done();
    }
  });
}

function speakNativeOnly(text, langCode, reqId, options = {}) {
  if (reqId !== playRequestId) return;
  const { rate = 0.92, onEnd } = options;
  try {
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = langCode;
    utter.rate = rate;
    const voices = window.speechSynthesis.getVoices() || [];
    const prefix = langCode.toLowerCase().slice(0, 2);
    const voice =
      voices.find((v) => v.lang && v.lang.toLowerCase().startsWith(prefix) && v.localService) ||
      voices.find((v) => v.lang && v.lang.toLowerCase().startsWith(prefix));
    if (voice) utter.voice = voice;
    let finished = false;
    const done = () => {
      if (finished || reqId !== playRequestId) return;
      finished = true;
      if (onEnd) onEnd();
    };
    utter.onend = done;
    utter.onerror = () => {
      if (reqId === playRequestId) speakStreamOnly(text, langCode, reqId, options);
    };
    window.speechSynthesis.speak(utter);
  } catch (e) {
    speakStreamOnly(text, langCode, reqId, options);
  }
}

export function speak(text, langCode = 'zh-CN', options = {}) {
  if (!text) {
    if (options.onEnd) options.onEnd();
    return;
  }
  const clean = String(text).trim();
  const now = Date.now();
  if (!options.bypassDedup && clean === lastSpeakText && now - lastSpeakTime < 350) return; // anti double-click echo
  lastSpeakText = clean;
  lastSpeakTime = now;

  ensureNoReferrer();
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('vietninie:tts-speak'));
  }
  stopAll();
  const reqId = playRequestId;
  if (hasNativeVoiceFor(langCode)) speakNativeOnly(clean, langCode, reqId, options);
  else speakStreamOnly(clean, langCode, reqId, options);
}

/**
 * Plays an ordered array of `{ text, lang, rate }` segments back-to-back
 * with zero echo. Calling `stopAll()` or `speak()` cancels cleanly.
 */
export function speakSequence(segments, gapMs = 380, onStateChange) {
  const valid = (segments || []).filter((s) => s && String(s.text || '').trim());
  stopAll();
  if (!valid.length) {
    if (onStateChange) onStateChange(false, -1);
    return;
  }
  ensureNoReferrer();
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('vietninie:tts-speak'));
  }
  const seqId = playRequestId;

  const playAt = (i) => {
    if (seqId !== playRequestId) return;
    if (i >= valid.length) {
      if (onStateChange) onStateChange(false, -1);
      return;
    }
    const seg = valid[i];
    if (onStateChange) onStateChange(true, i);
    const next = () => {
      if (seqId !== playRequestId) return;
      sequenceTimer = setTimeout(() => playAt(i + 1), gapMs);
    };
    const opts = { rate: seg.rate || 0.92, onEnd: next };
    const clean = String(seg.text).trim();
    if (hasNativeVoiceFor(seg.lang)) speakNativeOnly(clean, seg.lang, seqId, opts);
    else speakStreamOnly(clean, seg.lang, seqId, opts);
  };

  playAt(0);
}
