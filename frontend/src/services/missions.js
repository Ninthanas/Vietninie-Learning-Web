// ============================================================================
// DAILY MISSIONS, TREASURE CHESTS, NI NI GARDEN & COMPANIONS (Schema v2)
// Single source of truth in localStorage with:
//   * Local timezone date keys (YYYY-MM-DD, no UTC midnight drift)
//   * Anti-spam per-vocab-ID daily deduplication & >= 70% quiz gate
//   * Daily economy cap: 10 coins + 10 water across missions & chests
//   * Slow growth: 50 waterings (+2%/water, +2 coins/water) to mature
//   * Harvest grants +50 coins; each companion costs 200 coins to unlock
//   * Cross-tab synchronization via window 'storage' event
// ============================================================================

export const STORAGE_KEY = 'sentruc_missions_v1';
const MISSION_EVENT = 'vietninie:missions-updated';
const SCHEMA_VERSION = 2;
const VALID_SHIP_SKINS = new Set(['star', 'lantern', 'jade']);

export const WATER_COIN_REWARD = 2;
export const WATER_GROWTH_STEP = 2; // 50 waterings = 100% full maturity
export const WATERINGS_TO_MATURE = 50;
export const HARVEST_COIN_REWARD = 50;
export const COMPANION_UNLOCK_COST = 200;

const listeners = new Set();
let version = 0;
let journalLogger = null;

/** Optional hook registered by storage.js to avoid circular imports. */
export function setMissionJournalLogger(fn) {
  journalLogger = typeof fn === 'function' ? fn : null;
}

function logEvent(entry) {
  if (journalLogger) {
    try {
      journalLogger(entry);
    } catch {
      /* ignore */
    }
  }
}

export const subscribeMissions = (fn) => {
  listeners.add(fn);
  return () => listeners.delete(fn);
};
export const getMissionsVersion = () => version;
const emit = () => {
  version += 1;
  listeners.forEach((fn) => fn());
};

// Cross-tab live sync (safe for SSR / Node unit tests)
if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
  window.addEventListener('storage', (e) => {
    if (e.key === STORAGE_KEY) emit();
  });
}

/** Subscribe to both same-tab CustomEvent and cross-tab storage updates. */
export function subscribeMissionState(callback) {
  const unsub = subscribeMissions(() => callback(readState()));
  if (typeof window === 'undefined' || typeof window.addEventListener !== 'function') {
    return unsub;
  }
  const onCustom = (e) => callback(e.detail || readState());
  window.addEventListener(MISSION_EVENT, onCustom);
  return () => {
    unsub();
    window.removeEventListener(MISSION_EVENT, onCustom);
  };
}

/** Local timezone calendar key YYYY-MM-DD (avoids UTC offset mismatch). */
export function getLocalDateKey(now = new Date()) {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export const TOPIC_LABELS = {
  greeting: { vi: 'Chào hỏi', zh: '日常问候' },
  food: { vi: 'Ẩm thực', zh: '饮食文化' },
  tones: { vi: 'Thanh điệu', zh: '声调发音' },
  zodiac: { vi: 'Linh thú 2027', zh: '2027 灵兽' },
  culture: { vi: 'Văn hóa', zh: '双语文化' }
};

export const COMPANIONS = [
  {
    id: 'char_tea_sprout',
    nameVi: 'Trà Mầm',
    nameZh: '茶芽',
    topic: 'food',
    image: './companions/slime-tea-sprout.png',
    lineVi: 'Uống một ngụm trà, nhớ thêm một từ.',
    lineZh: '喝一口茶，记一个词。',
    cultureTipVi: 'Từ "trà" (茶) là cầu nối Hán–Việt rất dễ nhớ cho cả người Việt lẫn người Trung.',
    cultureTipZh: '“茶 (trà)” 是中越语言里最亲切的同源词之一，一听就记牢！'
  },
  {
    id: 'char_tone_fox',
    nameVi: 'Hồ Thanh',
    nameZh: '声狐',
    topic: 'tones',
    image: './companions/slime-tone-fox.png',
    lineVi: 'Sai một dấu, lệch cả câu chuyện.',
    lineZh: '一调之差，全句生变。',
    cultureTipVi: 'Người Việt quen thanh điệu nhưng dễ nhầm thanh 3 tiếng Trung; người Trung dễ lướt dấu nặng/hỏi tiếng Việt.',
    cultureTipZh: '中国人学越南语最容易混淆问号调（hỏi）和重音调（nặng），多跟读对比更稳！'
  },
  {
    id: 'char_lantern_owl',
    nameVi: 'Cú Đèn Lồng',
    nameZh: '灯笼鸮',
    topic: 'greeting',
    image: './companions/slime-lantern-owl.png',
    lineVi: 'Chào nhau đúng ngữ cảnh là mở khóa thêm bạn mới.',
    lineZh: '对境问候，方得新友。',
    cultureTipVi: 'Trong tiếng Việt, cách xưng hô (anh/chị/em/bạn) thay đổi theo tuổi và mức độ thân thiết.',
    cultureTipZh: '越南语称呼（anh/chị/em/bạn）会随年龄和亲疏关系变化，用对立刻拉近距离。'
  },
  {
    id: 'char_slime_goat_2027',
    nameVi: 'Slime Dê 2027',
    nameZh: '丁未小羊史莱姆',
    topic: 'zodiac',
    image: './companions/slime-goat-2027.png',
    lineVi: 'Đón năm Đinh Mùi, học đều mỗi ngày không lo quên từ!',
    lineZh: '迎接丁未羊年，每天学一点，词汇稳稳记！',
    cultureTipVi: 'Năm 2027 là năm Đinh Mùi (丁未) — Tết Nguyên Đán bắt đầu ngày 06/02/2027.',
    cultureTipZh: '2027 年是丁未羊年，春节从 2027 年 2 月 6 日开始，寓意吉祥顺遂。'
  },
  {
    id: 'char_lotus_crane',
    nameVi: 'Hạc Sen',
    nameZh: '莲鹤',
    topic: 'culture',
    lineVi: 'Học một ngôn ngữ là mở thêm một cánh cửa văn hóa.',
    lineZh: '学一门语言，多一扇看世界的窗。',
    cultureTipVi: 'Nhiều thành ngữ Việt – Trung có cùng hình ảnh (ví dụ: nhập gia tùy tục ⇄ 入乡随俗).',
    cultureTipZh: '中越有许多相通成语，比如“入乡随俗 ⇄ nhập gia tùy tục”，放在语境里最好记！'
  }
];

export const DAILY_MISSIONS = [
  {
    key: 'words',
    target: 5,
    icon: '🃏',
    titleVi: 'Học / lật 5 thẻ từ khác nhau',
    titleZh: '学习或翻转 5 张不同词卡',
    subVi: 'Mỗi từ chỉ tính 1 lần/ngày (chống trùng)',
    subZh: '每个词汇每天仅计 1 次，拒绝刷屏',
    xp: 20,
    coins: 2,
    water: 2,
    to: '/vocabulary?status=review&mode=flashcard'
  },
  {
    key: 'practice',
    target: 1,
    icon: '🎧',
    titleVi: 'Qua 1 Quiz/Bài học (≥70%), Nghe hoặc Bắn từ',
    titleZh: '通过 1 次测验/课程 (≥70%)、听读或战机',
    subVi: 'Quiz ≥70%, Luyện nghe, Phát âm hoặc Bắn từ',
    subZh: '测验≥70%、听力答对、跟读或词汇战机',
    xp: 25,
    coins: 2,
    water: 2,
    to: '/practice'
  },
  {
    key: 'explore',
    target: 3,
    icon: '✨',
    titleVi: 'Nghe 3 từ khác nhau hoặc AI / Hội thoại',
    titleZh: '听 3 个不同词发音或体验 AI / 对话',
    subVi: 'Bấm nghe 3 thẻ từ, sửa câu AI, hội thoại hoặc bộ thủ',
    subZh: '播放 3 个词卡发音、AI 纠错、对话或部首',
    xp: 20,
    coins: 2,
    water: 2,
    to: '/practice?tab=grammar-check'
  }
];

export const CHEST_REWARDS = {
  bronze: { need: 1, xp: 15, coins: 1, water: 1, labelVi: 'Rương Đồng', labelZh: '青铜宝箱' },
  gold: { need: 3, xp: 35, coins: 3, water: 3, labelVi: 'Rương Vàng', labelZh: '黄金宝箱' }
};

export const PLANT_STAGES = [
  { stage: 1, nameVi: 'Hạt giống nhỏ', nameZh: '希望种子', min: 0 },
  { stage: 2, nameVi: 'Mầm non xanh', nameZh: '破土新芽', min: 2 },
  { stage: 3, nameVi: 'Cây xanh lá', nameZh: '茁壮枝叶', min: 50 },
  { stage: 4, nameVi: 'Đơm nụ kết trái', nameZh: '含苞待放', min: 80 },
  { stage: 5, nameVi: 'Cây chín rộ', nameZh: '丰收红果', min: 100 }
];

function defaultState() {
  return {
    schemaVersion: SCHEMA_VERSION,
    date: getLocalDateKey(),
    counts: { words: 0, practice: 0, explore: 0 },
    claimed: { words: false, practice: false, explore: false },
    chestsClaimed: { bronze: false, gold: false },
    coins: 0,
    water: 0,
    bonusXp: 0,
    plantGrowth: 0,
    plantStage: 1,
    harvestCount: 0,
    reviewedIdsToday: [],
    quizPassedToday: false,
    arcadeRewardClaimedToday: false,
    shipSkin: 'star',
    bestShooterScore: 0,
    unlockedCompanions: []
  };
}

function stageFromGrowth(growth) {
  if (growth >= 100) return 5;
  if (growth >= 80) return 4;
  if (growth >= 50) return 3;
  if (growth >= 2) return 2;
  return 1;
}

function migrateState(parsed) {
  const base = defaultState();
  const validCompanionIds = new Set(COMPANIONS.map((c) => c.id));

  const merged = {
    ...base,
    ...parsed,
    schemaVersion: SCHEMA_VERSION,
    counts: {
      words: Number(parsed?.counts?.words || 0),
      practice: Number(parsed?.counts?.practice || 0),
      explore: Number(parsed?.counts?.explore || 0)
    },
    claimed: {
      words: Boolean(parsed?.claimed?.words),
      practice: Boolean(parsed?.claimed?.practice),
      explore: Boolean(parsed?.claimed?.explore)
    },
    chestsClaimed: {
      bronze: Boolean(parsed?.chestsClaimed?.bronze),
      gold: Boolean(parsed?.chestsClaimed?.gold)
    },
    coins: Math.max(0, Number(parsed?.coins || 0)),
    water: Math.max(0, Number(parsed?.water ?? base.water)),
    bonusXp: Math.max(0, Number(parsed?.bonusXp || 0)),
    plantGrowth: Math.min(100, Math.max(0, Number(parsed?.plantGrowth || 0))),
    harvestCount: Math.max(0, Number(parsed?.harvestCount || 0)),
    reviewedIdsToday: Array.isArray(parsed?.reviewedIdsToday) ? parsed.reviewedIdsToday.map(String) : [],
    quizPassedToday: Boolean(parsed?.quizPassedToday),
    arcadeRewardClaimedToday: Boolean(parsed?.arcadeRewardClaimedToday),
    shipSkin: VALID_SHIP_SKINS.has(parsed?.shipSkin) ? parsed.shipSkin : 'star',
    bestShooterScore: Math.max(0, Number(parsed?.bestShooterScore || 0))
  };

  merged.plantStage = stageFromGrowth(merged.plantGrowth);

  // Preserve explicitly unlocked companions saved in sentruc_missions_v1 only
  const unlockedSet = new Set(
    (Array.isArray(parsed?.unlockedCompanions) ? parsed.unlockedCompanions : []).filter((id) =>
      validCompanionIds.has(id)
    )
  );
  merged.unlockedCompanions = [...unlockedSet];

  // Reset ONLY daily progress on local calendar rollover (never auto-grow empty garden slots!)
  const today = getLocalDateKey();
  if (merged.date !== today) {
    merged.date = today;
    merged.counts = { words: 0, practice: 0, explore: 0 };
    merged.claimed = { words: false, practice: false, explore: false };
    merged.chestsClaimed = { bronze: false, gold: false };
    merged.reviewedIdsToday = [];
    merged.quizPassedToday = false;
    merged.arcadeRewardClaimedToday = false;
  }

  return merged;
}

function readState() {
  try {
    if (typeof localStorage === 'undefined') return defaultState();
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return defaultState();
    }
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return defaultState();
    return migrateState(parsed);
  } catch {
    return defaultState();
  }
}

function writeState(next) {
  const payload = { ...next, schemaVersion: SCHEMA_VERSION };
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    }
  } catch {
    /* ignore storage quota */
  }
  emit();
  if (typeof window !== 'undefined' && typeof window.dispatchEvent === 'function' && typeof CustomEvent === 'function') {
    window.dispatchEvent(new CustomEvent(MISSION_EVENT, { detail: payload }));
  }
}

export function getMissionState() {
  return readState();
}

export function getClaimedCount(state = readState()) {
  return DAILY_MISSIONS.filter((m) => state.claimed[m.key]).length;
}

export function hasClaimableMission(state = readState()) {
  return (
    DAILY_MISSIONS.some((m) => !state.claimed[m.key] && (state.counts[m.key] || 0) >= m.target) ||
    Object.entries(CHEST_REWARDS).some(
      ([tier, cfg]) => !state.chestsClaimed[tier] && getClaimedCount(state) >= cfg.need
    )
  );
}

export function recordMissionProgress(key, amount = 1, dedupeToken = null) {
  if (typeof localStorage === 'undefined') return null;
  const def = DAILY_MISSIONS.find((m) => m.key === key);
  if (!def) return null;
  const state = readState();

  if (dedupeToken) {
    if (state.reviewedIdsToday.includes(dedupeToken)) return state;
    state.reviewedIdsToday = [...state.reviewedIdsToday, dedupeToken];
  }

  const prev = Number(state.counts[key] || 0);
  if (prev >= def.target) {
    if (dedupeToken) writeState(state);
    return state;
  }
  state.counts[key] = Math.min(def.target, prev + Math.max(1, amount));
  writeState(state);
  return state;
}

/**
 * Anti-spam vocabulary action tracker:
 *   * 'flip_card' / 'learn_word' -> token `word:<id>`, increments `words` (target 5)
 *   * 'play_audio' -> token `audio:<id>`, increments `explore` (target 3)
 * Returns { state, incremented }.
 */
export function recordVocabMissionAction(action, vocabId) {
  if (typeof localStorage === 'undefined' || vocabId === undefined || vocabId === null) {
    return { state: readState(), incremented: false };
  }
  const key = action === 'play_audio' ? 'explore' : 'words';
  const token = action === 'play_audio' ? `audio:${vocabId}` : `word:${vocabId}`;
  const state = readState();
  if (state.reviewedIdsToday.includes(token)) {
    return { state, incremented: false };
  }
  const def = DAILY_MISSIONS.find((m) => m.key === key);
  const prev = Number(state.counts[key] || 0);
  state.reviewedIdsToday = [...state.reviewedIdsToday, token];
  state.counts[key] = Math.min(def.target, prev + 1);
  writeState(state);
  return { state, incremented: prev < def.target };
}

/**
 * Quiz / 4-step lesson completion gate:
 * Only passes the `practice` mission when score / total >= 0.7 (70%).
 */
export function recordQuizMission(score, total) {
  if (typeof localStorage === 'undefined') return { state: readState(), passed: false };
  const safeTotal = Number(total || 0);
  const ratio = safeTotal > 0 ? Number(score || 0) / safeTotal : 0;
  const state = readState();
  if (ratio < 0.7) {
    return { state, passed: false };
  }
  state.quizPassedToday = true;
  const def = DAILY_MISSIONS.find((m) => m.key === 'practice');
  state.counts.practice = def.target;
  writeState(state);
  return { state, passed: true };
}

/**
 * Sky Shooter Arcade session recorder (strict daily reward cap):
 *   * Always persists `shipSkin` and `bestShooterScore`.
 *   * Completes the existing `practice` mission + grants +25 XP (1x/day)
 *     only when `ratio >= 0.7 && hits >= 5`. Coins & water come strictly
 *     from the 10 coins / 10 water daily mission & chest cap.
 */
export function recordArcadeSession({ score = 0, hits = 0, shots = 0, shipSkin } = {}) {
  const state = readState();
  const safeScore = Math.max(0, Math.round(Number(score || 0)));
  const safeHits = Math.max(0, Number(hits || 0));
  const safeShots = Math.max(0, Number(shots || 0));
  const ratio = safeShots > 0 ? safeHits / safeShots : 0;
  const passed = ratio >= 0.7 && safeHits >= 5;

  if (VALID_SHIP_SKINS.has(shipSkin)) state.shipSkin = shipSkin;
  state.bestShooterScore = Math.max(Number(state.bestShooterScore || 0), safeScore);

  let rewarded = false;
  if (passed && !state.arcadeRewardClaimedToday) {
    rewarded = true;
    state.arcadeRewardClaimedToday = true;
    state.quizPassedToday = true;
    const def = DAILY_MISSIONS.find((m) => m.key === 'practice');
    state.counts.practice = def.target;
    state.bonusXp = (state.bonusXp || 0) + 25;
    logEvent({
      type: 'arcade',
      icon: '🚀',
      titleVi: 'Đạt chuẩn Bắn từ',
      titleZh: '词汇战机达标',
      meta: `${safeScore} pts · ${Math.round(ratio * 100)}% (+25 XP)`
    });
  }

  writeState(state);
  return { state, passed, rewarded, ratio };
}

export function claimMissionReward(key) {
  const def = DAILY_MISSIONS.find((m) => m.key === key);
  if (!def) return null;
  const state = readState();
  if (state.claimed[key] || (state.counts[key] || 0) < def.target) return null;
  state.claimed[key] = true;
  state.bonusXp = (state.bonusXp || 0) + def.xp;
  state.coins = (state.coins || 0) + def.coins;
  state.water = (state.water || 0) + def.water;
  writeState(state);
  logEvent({
    type: 'mission',
    icon: def.icon,
    titleVi: `Nhận thưởng: ${def.titleVi}`,
    titleZh: `领取任务奖励：${def.titleZh}`,
    meta: `+${def.xp} XP · +${def.coins} 🪙 · +${def.water} 💧`
  });
  return { ...def, state };
}

export function openDailyChest(tier) {
  const reward = CHEST_REWARDS[tier];
  if (!reward) return null;
  const state = readState();
  const claimedCount = getClaimedCount(state);
  if (claimedCount < reward.need || state.chestsClaimed[tier]) return null;
  state.chestsClaimed[tier] = true;
  state.bonusXp = (state.bonusXp || 0) + reward.xp;
  state.coins = (state.coins || 0) + reward.coins;
  state.water = (state.water || 0) + reward.water;
  writeState(state);
  logEvent({
    type: 'chest',
    icon: '🎁',
    titleVi: `Mở ${reward.labelVi}`,
    titleZh: `开启${reward.labelZh}`,
    meta: `+${reward.xp} XP · +${reward.coins} 🪙 · +${reward.water} 💧`
  });
  return { ...reward, state };
}

export function waterNiNiPlant() {
  const state = readState();
  if ((state.water || 0) < 1 || (state.plantGrowth || 0) >= 100) return null;
  state.water -= 1;
  state.coins = (state.coins || 0) + WATER_COIN_REWARD;
  state.plantGrowth = Math.min(100, (state.plantGrowth || 0) + WATER_GROWTH_STEP);
  state.plantStage = stageFromGrowth(state.plantGrowth);
  writeState(state);
  return { ...state, coinsEarned: WATER_COIN_REWARD, growthStep: WATER_GROWTH_STEP };
}

export function harvestNiNiPlant() {
  const state = readState();
  if ((state.plantGrowth || 0) < 100) return null;

  const bonusCoins = HARVEST_COIN_REWARD;
  state.coins = (state.coins || 0) + bonusCoins;
  state.bonusXp = (state.bonusXp || 0) + 40;
  state.harvestCount = (state.harvestCount || 0) + 1;
  state.plantGrowth = 0;
  state.plantStage = 1;
  writeState(state);

  logEvent({
    type: 'harvest',
    icon: '🌶️',
    titleVi: `Thu hoạch Vườn Ni Ni (lần ${state.harvestCount})`,
    titleZh: `收获 Ni Ni 小园第 ${state.harvestCount} 茬红果`,
    meta: `+${bonusCoins} 🪙 · +40 XP`
  });

  return { state, bonusCoins };
}

export function unlockCompanion(companionId) {
  const companion = COMPANIONS.find((c) => c.id === companionId);
  if (!companion) return null;
  const state = readState();
  const unlockedSet = new Set(state.unlockedCompanions || []);
  if (unlockedSet.has(companionId)) return null;
  if ((state.coins || 0) < COMPANION_UNLOCK_COST) return null;

  state.coins -= COMPANION_UNLOCK_COST;
  unlockedSet.add(companionId);
  state.unlockedCompanions = [...unlockedSet];
  writeState(state);

  logEvent({
    type: 'companion',
    icon: '🐾',
    titleVi: `Mở khóa Linh thú: ${companion.nameVi} (${companion.nameZh})`,
    titleZh: `解锁灵兽：「${companion.nameZh}」(${companion.nameVi})`,
    meta: `-${COMPANION_UNLOCK_COST} 🪙`
  });

  return { state, companion, cost: COMPANION_UNLOCK_COST };
}
