// ============================================================================
// AUDIO ENGINE — single-source TTS (no echo): native Web Speech voice first
// (with watchdog fallback), otherwise reliable stream TTS (Google for VI,
// Youdao + Google fallback for ZH).
// ============================================================================
let sharedAudio = null;
let unlocked = false;
let playRequestId = 0;
let lastSpeakTime = 0;
let lastSpeakText = '';
let activeUtterance = null;
let speakStartTimer = null;
let nativeWatchdogTimer = null;
let sequenceTimer = null;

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
    } catch {
      /* ignore */
    }
  }
  return sharedAudio;
}

function clearTimers() {
  if (sequenceTimer) {
    clearTimeout(sequenceTimer);
    sequenceTimer = null;
  }
  if (speakStartTimer) {
    clearTimeout(speakStartTimer);
    speakStartTimer = null;
  }
  if (nativeWatchdogTimer) {
    clearTimeout(nativeWatchdogTimer);
    nativeWatchdogTimer = null;
  }
}

export function stopAll() {
  playRequestId += 1;
  clearTimers();
  activeUtterance = null;
  if ('speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      /* ignore */
    }
  }
  if (sharedAudio) {
    try {
      sharedAudio.onplaying = null;
      sharedAudio.onerror = null;
      sharedAudio.onended = null;
      sharedAudio.pause();
      sharedAudio.currentTime = 0;
    } catch {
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
  } catch {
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
  } catch {
    return false;
  }
}

function buildStreamUrls(text, langCode) {
  const isVi = langCode.toLowerCase().startsWith('vi');
  const encoded = encodeURIComponent(text);
  if (isVi) {
    // Youdao dictvoice returns HTTP 500 for le=vi — always use Google TTS for Vietnamese.
    return [
      `https://translate.googleapis.com/translate_tts?ie=UTF-8&q=${encoded}&tl=vi&client=gtx`,
      `https://translate.googleapis.com/translate_tts?ie=UTF-8&q=${encoded}&tl=vi&client=tw-ob`
    ];
  }
  return [
    `https://dict.youdao.com/dictvoice?audio=${encoded}&le=zh`,
    `https://translate.googleapis.com/translate_tts?ie=UTF-8&q=${encoded}&tl=zh-CN&client=gtx`
  ];
}

function speakStreamOnly(text, langCode, reqId, options = {}) {
  if (reqId !== playRequestId) return;
  const { rate = 0.92, onEnd } = options;
  if ('speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      /* ignore */
    }
  }
  const urls = buildStreamUrls(text, langCode);
  const audio = getAudioElement();
  let urlIndex = 0;
  let finished = false;
  const done = () => {
    if (finished || reqId !== playRequestId) return;
    finished = true;
    if (onEnd) onEnd();
  };

  const tryPlay = () => {
    if (reqId !== playRequestId) return;
    if (urlIndex >= urls.length) {
      done();
      return;
    }
    const nextUrl = urls[urlIndex++];
    audio.onended = done;
    audio.onerror = () => {
      if (reqId !== playRequestId) return;
      tryPlay();
    };
    audio.src = nextUrl;
    audio.playbackRate = rate < 0.85 ? 0.82 : 1.0;
    const p = audio.play();
    if (p !== undefined) {
      p.catch(() => {
        if (reqId !== playRequestId) return;
        tryPlay();
      });
    }
  };

  tryPlay();
}

function speakNativeOnly(text, langCode, reqId, options = {}) {
  if (reqId !== playRequestId) return;
  const { rate = 0.92, onEnd } = options;
  const fallback = () => {
    if (reqId !== playRequestId) return;
    clearTimeout(nativeWatchdogTimer);
    nativeWatchdogTimer = null;
    activeUtterance = null;
    try {
      window.speechSynthesis.cancel();
    } catch {
      /* ignore */
    }
    speakStreamOnly(text, langCode, reqId, options);
  };

  try {
    const synth = window.speechSynthesis;
    const needsDelay = Boolean(synth.speaking || synth.pending);
    if (synth.paused) {
      try {
        synth.resume();
      } catch {
        /* ignore */
      }
    }

    const startSpeech = () => {
      if (reqId !== playRequestId) return;
      try {
        if (synth.paused) synth.resume();
        const utter = new SpeechSynthesisUtterance(text);
        utter.lang = langCode;
        utter.rate = rate;
        const voices = synth.getVoices() || [];
        const prefix = langCode.toLowerCase().slice(0, 2);
        const voice =
          voices.find((v) => v.lang && v.lang.toLowerCase().startsWith(prefix) && v.localService) ||
          voices.find((v) => v.lang && v.lang.toLowerCase().startsWith(prefix));
        if (voice) utter.voice = voice;

        let started = false;
        let finished = false;
        const clearWatchdog = () => {
          if (nativeWatchdogTimer) {
            clearTimeout(nativeWatchdogTimer);
            nativeWatchdogTimer = null;
          }
        };
        const done = () => {
          if (finished || reqId !== playRequestId) return;
          finished = true;
          clearWatchdog();
          if (activeUtterance === utter) activeUtterance = null;
          if (onEnd) onEnd();
        };

        utter.onstart = () => {
          started = true;
          clearWatchdog();
        };
        utter.onend = done;
        utter.onerror = () => {
          if (finished || reqId !== playRequestId) return;
          clearWatchdog();
          fallback();
        };

        // Keep reference alive so GC does not drop onend in Chrome/Edge
        activeUtterance = utter;
        nativeWatchdogTimer = setTimeout(() => {
          if (!started && !finished && reqId === playRequestId) {
            fallback();
          }
        }, 1600);

        synth.speak(utter);
      } catch {
        fallback();
      }
    };

    if (needsDelay) {
      speakStartTimer = setTimeout(startSpeech, 60);
    } else {
      startSpeech();
    }
  } catch {
    fallback();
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
