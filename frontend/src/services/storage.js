// ============================================================================
// STORAGE SERVICE (localStorage): learned / favorites / SRS / streak / quiz history
// Every per-direction key takes `dir` ('zh' | 'vi') = current learning language.
// A tiny pub/sub lets React hooks re-render when anything changes.
// ============================================================================
import { pushProgress, pushQuizResult, pushReset } from './api';
import {
  getLocalDateKey,
  recordQuizMission,
  recordVocabMissionAction,
  setMissionJournalLogger
} from './missions';

const listeners = new Set();
let version = 0;

export const subscribe = (fn) => {
  listeners.add(fn);
  return () => listeners.delete(fn);
};
export const getVersion = () => version;
const emit = () => {
  version += 1;
  listeners.forEach((fn) => fn());
};

if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
  window.addEventListener('storage', (e) => {
    if (e.key && e.key.startsWith('sentruc_')) emit();
  });
}

const key = (base, dir) => `sentruc_${base}_${dir}`;

function readJson(k, fallback) {
  try {
    const raw = localStorage.getItem(k);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}
const writeJson = (k, v) => localStorage.setItem(k, JSON.stringify(v));

// ---------------------------------------------------------------- learned
export const getLearnedIds = (dir) => new Set(readJson(key('learned', dir), []));

export function toggleLearned(dir, id) {
  const set = getLearnedIds(dir);
  const numId = Number(id);
  let isLearned = false;
  if (set.has(numId)) {
    set.delete(numId);
  } else {
    set.add(numId);
    isLearned = true;
    logDailyStudy(1, false);
    recordVocabMissionAction('learn_word', numId);
  }
  writeJson(key('learned', dir), [...set]);
  pushProgress('learned', dir, numId, { value: isLearned });
  emit();
  return isLearned;
}

export function markLearned(dir, id, status = true, notify = true) {
  const set = getLearnedIds(dir);
  const numId = Number(id);
  if (status) {
    if (!set.has(numId)) {
      logDailyStudy(1, false);
      recordVocabMissionAction('learn_word', numId);
    }
    set.add(numId);
  } else {
    set.delete(numId);
  }
  writeJson(key('learned', dir), [...set]);
  pushProgress('learned', dir, numId, { value: Boolean(status) });
  if (notify) emit();
}

// ---------------------------------------------------------------- favorites
export const getFavoriteIds = (dir) => new Set(readJson(key('favorites', dir), []));

export function toggleFavorite(dir, id) {
  const set = getFavoriteIds(dir);
  const numId = Number(id);
  let isFav = false;
  if (set.has(numId)) set.delete(numId);
  else {
    set.add(numId);
    isFav = true;
  }
  writeJson(key('favorites', dir), [...set]);
  pushProgress('favorite', dir, numId, { value: isFav });
  emit();
  return isFav;
}

// ---------------------------------------------------------------- SRS
// rating: 1 (5 min) | 2 (1 day) | 3 (3 days) | 4 (7 days)
const SRS_INTERVALS = {
  1: 5 * 60 * 1000,
  2: 24 * 60 * 60 * 1000,
  3: 3 * 24 * 60 * 60 * 1000,
  4: 7 * 24 * 60 * 60 * 1000
};

export const getSrsMap = (dir) => readJson(key('srs', dir), {});

export function recordSrsReview(dir, id, rating) {
  const map = getSrsMap(dir);
  const now = Date.now();
  const prev = map[id] || { reps: 0, rating: 0 };
  map[id] = {
    rating: Number(rating),
    reps: prev.reps + 1,
    lastReviewed: now,
    nextReview: now + (SRS_INTERVALS[rating] || SRS_INTERVALS[2])
  };
  writeJson(key('srs', dir), map);
  pushProgress('srs', dir, id, map[id]);
  if (rating >= 3) {
    markLearned(dir, id, true, false);
    reduceWordMistake(dir, id, false);
  } else if (rating === 1) {
    markLearned(dir, id, false, false);
    recordWordMistake(dir, id, false);
  }
  logDailyStudy(1, false);
  recordVocabMissionAction('learn_word', id);
  emit();
  return map[id];
}

export const getMistakeCounts = (dir) => readJson(key('mistakes', dir), {});

export function recordWordMistake(dir, id, notify = true) {
  const map = getMistakeCounts(dir);
  const k = String(id);
  map[k] = (map[k] || 0) + 1;
  writeJson(key('mistakes', dir), map);
  const srs = getSrsMap(dir);
  srs[k] = {
    rating: 1,
    reps: (srs[k]?.reps || 0) + 1,
    lastReviewed: Date.now(),
    nextReview: Date.now()
  };
  writeJson(key('srs', dir), srs);
  if (notify) emit();
  return map[k];
}

export function reduceWordMistake(dir, id, notify = true) {
  const map = getMistakeCounts(dir);
  const k = String(id);
  if (!map[k]) return 0;
  if (map[k] <= 1) delete map[k];
  else map[k] -= 1;
  writeJson(key('mistakes', dir), map);
  if (notify) emit();
  return map[k] || 0;
}

export function getNeedsReviewIds(dir) {
  const map = getSrsMap(dir);
  const mistakes = getMistakeCounts(dir);
  const now = Date.now();
  const ids = new Set(
    Object.keys(map)
      .filter((id) => map[id].rating <= 2 || map[id].nextReview <= now)
      .map(Number)
  );
  Object.keys(mistakes).forEach((id) => {
    if (mistakes[id] > 0) ids.add(Number(id));
  });
  return ids;
}

// ---------------------------------------------------------------- streak & daily log
export function logDailyStudy(count = 1, notify = true) {
  const today = getLocalDateKey();
  const log = readJson('sentruc_daily_log', {});
  log[today] = (log[today] || 0) + count;
  writeJson('sentruc_daily_log', log);
  updateStreak(today);
  if (notify) emit();
}

function updateStreak(todayStr) {
  const lastDate = localStorage.getItem('sentruc_last_study_date');
  let streak = Number(localStorage.getItem('sentruc_streak') || '1');
  if (!lastDate) streak = 1;
  else if (lastDate !== todayStr) {
    const yesterday = getLocalDateKey(new Date(Date.now() - 86400000));
    streak = lastDate === yesterday ? streak + 1 : 1;
  }
  localStorage.setItem('sentruc_last_study_date', todayStr);
  localStorage.setItem('sentruc_streak', String(streak));
}

export const getStreak = () => Number(localStorage.getItem('sentruc_streak') || '0');

export function getLast7DaysActivity() {
  const log = readJson('sentruc_daily_log', {});
  const result = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date(Date.now() - i * 86400000);
    const iso = getLocalDateKey(d);
    result.push({
      date: iso,
      label: `${d.getDate()}/${d.getMonth() + 1}`,
      count: Number(log[iso] || 0)
    });
  }
  return result;
}

export function getLast14DaysActivity() {
  const log = readJson('sentruc_daily_log', {});
  const result = [];
  for (let i = 13; i >= 0; i--) {
    const d = new Date(Date.now() - i * 86400000);
    const iso = getLocalDateKey(d);
    result.push({
      date: iso,
      label: `${d.getDate()}/${d.getMonth() + 1}`,
      count: Number(log[iso] || 0)
    });
  }
  return result;
}

// ---------------------------------------------------------------- learning journal
const JOURNAL_KEY = 'sentruc_journal_entries';
const NOTES_KEY = 'sentruc_journal_notes';

export const getJournalEntries = () => readJson(JOURNAL_KEY, []);

export function logJournalEvent(entry) {
  try {
    const list = readJson(JOURNAL_KEY, []);
    const item = {
      id: `${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      at: new Date().toISOString(),
      ...entry
    };
    writeJson(JOURNAL_KEY, [item, ...list].slice(0, 60));
    emit();
    return item;
  } catch {
    return null;
  }
}

export function getDailyJournalNote(dateIso = getLocalDateKey()) {
  const map = readJson(NOTES_KEY, {});
  return map[dateIso] || { mood: '', note: '' };
}

setMissionJournalLogger(logJournalEvent);

export function saveDailyJournalNote(dateIso, mood, note) {
  const map = readJson(NOTES_KEY, {});
  map[dateIso] = { mood: mood || '', note: String(note || '').trim().slice(0, 200), updatedAt: new Date().toISOString() };
  writeJson(NOTES_KEY, map);
  emit();
  return map[dateIso];
}

// ---------------------------------------------------------------- quiz history
export function saveQuizResult(mode, score, total) {
  pushQuizResult(localStorage.getItem('sentruc_native_lang') === 'zh' ? 'vi' : 'zh', mode, score, total);
  const history = readJson('sentruc_quiz_history', []);
  history.unshift({
    mode,
    score,
    total,
    accuracy: Math.round((score / Math.max(1, total)) * 100),
    date: new Date().toISOString()
  });
  writeJson('sentruc_quiz_history', history.slice(0, 50));
  logDailyStudy(score, false);
  const { passed } = recordQuizMission(score, total);
  logJournalEvent({
    type: 'quiz',
    icon: passed ? '🏆' : '📝',
    titleVi: `Hoàn thành Quiz (${mode})${passed ? ' · Đạt nhiệm vụ' : ''}`,
    titleZh: `完成互动测验 (${mode})${passed ? ' · 已达标' : ''}`,
    meta: `${score}/${total} (${Math.round((score / Math.max(1, total)) * 100)}%)`
  });
  emit();
}

export function getQuizAverageAccuracy() {
  const history = readJson('sentruc_quiz_history', []);
  if (!history.length) return null;
  return Math.round(history.reduce((acc, h) => acc + h.accuracy, 0) / history.length);
}

// ---------------------------------------------------------------- custom (admin) vocabulary
export const getCustomVocabulary = (dir) => readJson(key('custom_vocab', dir), []);

export function addCustomVocabulary(dir, item) {
  const list = getCustomVocabulary(dir);
  const newItem = { ...item, id: Date.now(), isCustom: true };
  list.unshift(newItem);
  writeJson(key('custom_vocab', dir), list);
  emit();
  return newItem;
}

export function deleteCustomVocabulary(dir, id) {
  writeJson(
    key('custom_vocab', dir),
    getCustomVocabulary(dir).filter((i) => Number(i.id) !== Number(id))
  );
  emit();
}

// ---------------------------------------------------------------- lesson scores (4-step lessons)
export const getLessonScores = () => readJson('sentruc_lesson_scores', {});

export function saveLessonScore(entry) {
  const saved = getLessonScores();
  saved[entry.lesson_id] = entry;
  writeJson('sentruc_lesson_scores', saved);
  const { passed } = recordQuizMission(entry.score, entry.total);
  logJournalEvent({
    type: 'lesson',
    icon: '🎓',
    titleVi: `Hoàn thành bài: ${entry.title_vi || entry.lesson_id}${passed ? ' · Đạt nhiệm vụ' : ''}`,
    titleZh: `完成课程：${entry.title_zh || entry.lesson_id}${passed ? ' · 已达标' : ''}`,
    meta: `${entry.score}/${entry.total}`
  });
  emit();
}

// ---------------------------------------------------------------- settings helpers
export function resetProgress(dir) {
  localStorage.removeItem(key('learned', dir));
  localStorage.removeItem(key('favorites', dir));
  localStorage.removeItem(key('srs', dir));
  localStorage.removeItem(key('mistakes', dir));
  pushReset(dir);
  emit();
}

export function seedDemoProgress(dir, vocab) {
  writeJson(key('learned', dir), vocab.slice(0, 1284).map((i) => i.id));
  writeJson(key('favorites', dir), vocab.slice(0, 86).map((i) => i.id));
  localStorage.setItem('sentruc_streak', '12');
  const srsMap = {};
  vocab.slice(1284, 1416).forEach((item) => {
    srsMap[item.id] = { rating: 2, reps: 2, lastReviewed: Date.now() - 86400000, nextReview: Date.now() - 1000 };
  });
  writeJson(key('srs', dir), srsMap);
  const demoLog = {};
  const demoCounts = [18, 24, 15, 32, 28, 36, 22];
  for (let i = 6; i >= 0; i--) {
    const d = new Date(Date.now() - i * 86400000);
    demoLog[d.toISOString().slice(0, 10)] = demoCounts[6 - i];
  }
  writeJson('sentruc_daily_log', demoLog);
  emit();
}

// ---------------------------------------------------------------- simple string prefs
export const getPref = (name, fallback = '') => localStorage.getItem(name) || fallback;
export const setPref = (name, value) => {
  localStorage.setItem(name, value);
  emit();
};

const LEVEL_MAP = {
  beginner: 'A1',
  elementary: 'A2',
  intermediate: 'B1',
  advanced: 'C1'
};

/** Normalize user's placement or onboarding level to a CEFR tag ('A1'..'C2'). */
export function getUserCefrLevel() {
  const placed = (localStorage.getItem('sentruc_placement_level') || '').toUpperCase().match(/\b([ABC][12])\b/);
  if (placed) return placed[1];
  const raw = (localStorage.getItem('sentruc_user_level') || '').trim();
  const direct = raw.toUpperCase().match(/\b([ABC][12])\b/);
  if (direct) return direct[1];
  return LEVEL_MAP[raw.toLowerCase()] || 'A1';
}

// ---------------------------------------------------------------- server sync helpers
/** Snapshot of the local progress in the shape the API's /sync endpoint expects. */
export const exportProgress = (dir) => ({
  learned: [...getLearnedIds(dir)],
  favorites: [...getFavoriteIds(dir)],
  srs: getSrsMap(dir)
});

/** Replace local progress with the merged copy returned by the server. */
export function importProgress(dir, data) {
  if (!data) return;
  writeJson(key('learned', dir), data.learned || []);
  writeJson(key('favorites', dir), data.favorites || []);
  writeJson(key('srs', dir), data.srs || {});
  emit();
}
