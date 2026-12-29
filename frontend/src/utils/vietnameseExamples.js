// ============================================================================
// Natural Vietnamese example sentences & boilerplate filter
// Keeps clean fallback handling for custom/user-added words without examples.
// ============================================================================

const BOILERPLATE_EX_RE = /Ở Việt Nam,\s*chuyện liên quan đến/i;
const GENERIC_NOTE_RE = /越南语实用词汇\s*\([A-C][12]\).*日常高频交际场景/;

export const isBoilerplateExample = (text = '') => BOILERPLATE_EX_RE.test(String(text));
export const isGenericUsageNote = (text = '') => GENERIC_NOTE_RE.test(String(text));

function cleanZhMeaning(meaning = '') {
  return String(meaning).replace(/[（(][^）)]*[）)]/g, '').trim() || String(meaning).trim();
}

/**
 * Returns { vi, zh } example sentences for a Vietnamese vocabulary item.
 * Reads directly from the upgraded dataset, with a gentle fallback only for
 * custom words or any legacy boilerplate entry.
 */
export function getNaturalExamples(item) {
  if (!item) return { vi: '', zh: '' };
  const rawVi = String(item.example_vi || '').trim();
  const rawZh = String(item.example_zh || '').trim();
  if (rawVi && !isBoilerplateExample(rawVi)) {
    return { vi: rawVi, zh: rawZh };
  }
  const w = String(item.word || '').trim();
  const zh = cleanZhMeaning(item.meaning_zh);
  return {
    vi: `Bạn đã biết cách dùng “${w}” trong câu tiếng Việt chưa?`,
    zh: `你知道怎么在越南语句子中使用“${zh}”吗？`
  };
}
