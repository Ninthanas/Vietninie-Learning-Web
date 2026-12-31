// ============================================================================
// PLACEMENT TEST — Calibrated 5-level diagnostic engine
//   * VI learning direction: aligned with KNLTV Bậc 1–5 (CEFR A1–C1)
//   * ZH learning direction: aligned with HSK 1–5 (CEFR A1–C1)
//   * 3 balanced questions per tier (max 15 questions, ~3 minutes)
//   * Skills: vocab, grammar, dialogue, reading, listening (toggleable)
//   * Adaptive stop when learner reaches their ceiling
// ============================================================================
import { VI_PLACEMENT_BANK, ZH_PLACEMENT_BANK } from '../data/placementBank.js';

export const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1'];
export const HSK_OF = { A1: 'HSK 1', A2: 'HSK 2', B1: 'HSK 3', B2: 'HSK 4', C1: 'HSK 5' };
export const KNLTV_OF = { A1: 'Bậc 1', A2: 'Bậc 2', B1: 'Bậc 3', B2: 'Bậc 4', C1: 'Bậc 5' };
export const PASS_RATIO = 0.66; // >= 2 / 3 per tier
const PER_LEVEL = 3;

export const SKILL_META = {
  vocab: { icon: '📝', vi: 'Từ vựng', zh: '词汇' },
  grammar: { icon: '📐', vi: 'Ngữ pháp', zh: '语法' },
  dialogue: { icon: '💬', vi: 'Giao tiếp', zh: '交际' },
  reading: { icon: '📖', vi: 'Đọc hiểu', zh: '阅读' },
  listening: { icon: '🎧', vi: 'Nghe hiểu', zh: '听力' }
};

function shuffle(list) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function withShuffledOptions(q, isVi) {
  const correctText = q.options[q.correctIndex];
  const options = shuffle(q.options);
  return {
    id: q.id,
    level: q.level,
    skill: q.skill,
    prompt: isVi ? q.promptVi : q.promptZh,
    stem: q.stem,
    audioText: q.audioText || null,
    audioLang: q.audioLang || null,
    options,
    correct_index: options.indexOf(correctText),
    correctText,
    explanation: isVi ? q.explanationVi : q.explanationZh
  };
}

/**
 * Build a calibrated placement test (max 15 items: 3 per tier from A1 -> C1).
 * `dir`: language being learned ('vi' | 'zh')
 * `isVi`: UI language is Vietnamese
 * `includeListening`: include 1 listening item per level (can disable in quiet spaces)
 */
export function buildPlacementTest({ dir = 'vi', isVi = false, includeListening = true } = {}) {
  const bank = dir === 'zh' ? ZH_PLACEMENT_BANK : VI_PLACEMENT_BANK;
  const out = [];

  LEVELS.forEach((level) => {
    const tierItems = bank.filter((q) => q.level === level);
    const listeningItems = tierItems.filter((q) => q.skill === 'listening');
    const nonListening = shuffle(tierItems.filter((q) => q.skill !== 'listening'));

    let picked;
    if (includeListening && listeningItems.length > 0) {
      picked = shuffle([...nonListening.slice(0, PER_LEVEL - 1), listeningItems[0]]);
    } else {
      picked = nonListening.slice(0, PER_LEVEL);
    }

    picked.forEach((q) => out.push(withShuffledOptions(q, isVi)));
  });

  return out;
}

export function levelScores(questions, answers) {
  return LEVELS.map((level) => {
    const asked = questions.filter((q) => q.level === level && answers[q.id] !== undefined);
    const correct = asked.filter((q) => answers[q.id] === q.correct_index).length;
    return {
      level,
      tested: asked.length > 0,
      correct,
      total: asked.length,
      percentage: asked.length ? Math.round((correct / asked.length) * 100) : 0
    };
  });
}

/** Highest tier reached through an unbroken chain of passed tiers (>= 66% / 2 of 3). */
export function scorePlacement(questions, answers) {
  const scores = levelScores(questions, answers);
  let rec = 'A1';
  for (const s of scores) {
    if (!s.tested || s.percentage < PASS_RATIO * 100) break;
    rec = s.level;
  }

  const reviewItems = questions
    .filter((q) => answers[q.id] !== undefined && answers[q.id] !== q.correct_index)
    .map((q) => ({
      id: q.id,
      level: q.level,
      skill: q.skill,
      stem: q.stem,
      audioText: q.audioText,
      correctText: q.correctText,
      chosenText: answers[q.id] === -1 ? null : q.options[answers[q.id]],
      explanation: q.explanation
    }));

  return {
    recommended_level: rec,
    level_scores: scores,
    total_correct: scores.reduce((n, s) => n + s.correct, 0),
    total_questions: scores.reduce((n, s) => n + s.total, 0),
    skipped: questions.filter((q) => answers[q.id] === -1).length,
    review_items: reviewItems,
    taken_at: new Date().toISOString()
  };
}

/** Adaptive stop right after finishing a 3-question tier block. */
export function shouldStopAfter(questions, answers, index) {
  const next = questions[index + 1];
  const cur = questions[index];
  if (!next || next.level === cur.level) return false;
  const scores = levelScores(questions, answers).filter((s) => s.tested);
  const last = scores[scores.length - 1];
  const prev = scores[scores.length - 2];
  if (scores.length === 1 && last.percentage < PASS_RATIO * 100) return true;
  return !!prev && prev.percentage < PASS_RATIO * 100 && last.percentage < PASS_RATIO * 100;
}
