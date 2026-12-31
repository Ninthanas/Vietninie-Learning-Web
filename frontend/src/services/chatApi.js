// AI chatbot (Ni Ni). Three layers:
//  - script:  Instant deterministic scripts (mini-quiz loop, Vườn Ni Ni economy)
//  - online:  FastAPI AI-service (Gemini 2.5 Flash w/ fallback chain) on localhost:8000 or VITE_AI_BASE_URL
//  - local:   Full bilingual Ni Ni script & dictionary responder (zero-latency fallback)
import { isLocalEnv } from './api';
import { generateScriptReply, matchInstantScript, resetNiniSession } from './niniResponder';

const configured = (import.meta.env.VITE_AI_BASE_URL || '').trim().replace(/\/$/, '');
export const AI_BASE_URL = configured || (isLocalEnv ? 'http://localhost:8000' : '');

export const MAX_MESSAGE_CHARS = 600;
const MAX_HISTORY_TURNS = 12;
const MAX_HISTORY_CHARS = 1000;
const REMOTE_TIMEOUT_MS = isLocalEnv ? 12000 : 15000;
const HEALTH_TIMEOUT_MS = 4500;
const HEALTH_CACHE_MS = 60000;
const MIN_GAP_MS = 400;

let lastSentAt = 0;
let cachedHealth = null; // { online: boolean, configured: boolean, checkedAt: number }

export function resetChatSession() {
  resetNiniSession();
}

/**
 * Quiet health ping (also wakes Render free tier when chat panel opens).
 * Caches result for 60s so offline/sleeping servers never block replies.
 * Returns { online: boolean, configured: boolean }.
 */
export async function checkAiHealth() {
  if (!AI_BASE_URL) {
    cachedHealth = { online: false, configured: false, checkedAt: Date.now() };
    return { online: false, configured: false };
  }
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), HEALTH_TIMEOUT_MS);
  try {
    const res = await fetch(`${AI_BASE_URL}/api/health`, { signal: controller.signal });
    if (!res.ok) {
      cachedHealth = { online: false, configured: false, checkedAt: Date.now() };
      return { online: false, configured: false };
    }
    const data = await res.json().catch(() => ({}));
    const result = { online: true, configured: Boolean(data?.gemini_configured) };
    cachedHealth = { ...result, checkedAt: Date.now() };
    return result;
  } catch {
    cachedHealth = { online: false, configured: false, checkedAt: Date.now() };
    return { online: false, configured: false };
  } finally {
    clearTimeout(timer);
  }
}

function isCachedOffline() {
  return (
    cachedHealth &&
    (!cachedHealth.online || !cachedHealth.configured) &&
    Date.now() - cachedHealth.checkedAt < HEALTH_CACHE_MS
  );
}

/**
 * Sends a message to Ni Ni. Instant deterministic scripts run first;
 * live Gemini AI runs when reachable; full bilingual script brain handles fallback immediately.
 *
 * @param {{message:string, history:{role:'user'|'assistant', content:string}[], language:'vi'|'zh', level?:string, direction?:string}} payload
 * @returns {Promise<{reply:string, source:'script'|'ai'|'local', model:string}>}
 */
export async function sendChatMessage({ message, history, language, level, direction }) {
  const now = Date.now();
  if (now - lastSentAt < MIN_GAP_MS) {
    throw new Error(language === 'zh' ? '发太快啦，稍等一下再问吧。' : 'Bạn hỏi nhanh quá, đợi chút xíu rồi gửi nhé.');
  }
  lastSentAt = now;

  // 1. Instant deterministic scripts (quiz loop, Vườn Ni Ni economy)
  const instant = await matchInstantScript({ message, language, level, direction });
  if (instant?.reply) {
    return { reply: instant.reply, source: 'script', model: 'nini-script' };
  }

  // 2. Live Gemini AI when configured and not recently confirmed offline
  if (AI_BASE_URL && !isCachedOffline()) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), REMOTE_TIMEOUT_MS);
    try {
      const trimmed = (history || [])
        .slice(-MAX_HISTORY_TURNS)
        .map((m) => ({ role: m.role, content: String(m.content).slice(0, MAX_HISTORY_CHARS) }));

      const res = await fetch(`${AI_BASE_URL}/api/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: message.slice(0, MAX_MESSAGE_CHARS),
          history: trimmed,
          language,
          level: level || undefined,
          direction: direction || undefined
        }),
        signal: controller.signal
      });
      if (res.ok) {
        const data = await res.json().catch(() => ({}));
        if (data?.reply) {
          cachedHealth = { online: true, configured: true, checkedAt: Date.now() };
          return { reply: data.reply, source: 'ai', model: data.model || 'gemini-2.5-flash' };
        }
      }
      cachedHealth = { online: false, configured: false, checkedAt: Date.now() };
    } catch {
      cachedHealth = { online: false, configured: false, checkedAt: Date.now() };
    } finally {
      clearTimeout(timer);
    }
  }

  // 3. Full bilingual Ni Ni script & dictionary responder
  const localReply = await generateScriptReply({ message, language, level, direction });
  return { reply: localReply, source: 'local', model: 'nini-script' };
}
