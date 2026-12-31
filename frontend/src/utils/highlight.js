// Unicode-safe target-word highlighter for both Chinese and Vietnamese example sentences.
const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/**
 * Extract clean candidate surface forms from a dictionary headword.
 * Strips parenthetical glosses and splits slash/comma-separated variants.
 */
export function extractTargetTerms(rawWord) {
  const cleaned = String(rawWord || '')
    .replace(/[（(][^）)]*[）)]/g, ' ')
    .trim();
  if (!cleaned) return [];
  const parts = cleaned
    .split(/[\/／、;；|]/)
    .map((p) => p.trim())
    .filter((p) => p.length > 0);
  const unique = [...new Set(parts.length ? parts : [cleaned])];
  return unique.sort((a, b) => b.length - a.length);
}

/**
 * Split `sentence` into [{ text, match }] segments where matches of `targetWord`
 * (or any string in `terms`) are flagged with `match: true`.
 */
export function splitHighlightedText(sentence, targetWord, { isChinese = false } = {}) {
  const text = String(sentence || '');
  if (!text) return [];

  const terms = Array.isArray(targetWord)
    ? targetWord.filter(Boolean).sort((a, b) => b.length - a.length)
    : extractTargetTerms(targetWord);

  if (!terms.length) return [{ text, match: false }];

  const escaped = terms.map(escapeRe).join('|');
  let re;
  if (isChinese) {
    re = new RegExp(`(${escaped})`, 'g');
  } else {
    // Unicode letter/number lookarounds so Vietnamese diacritics behave cleanly
    // and we never highlight a short word inside another word.
    re = new RegExp(`(?<![\\p{L}\\p{N}])(${escaped})(?![\\p{L}\\p{N}])`, 'giu');
  }

  const out = [];
  let lastIndex = 0;
  let m;
  while ((m = re.exec(text)) !== null) {
    if (m.index > lastIndex) {
      out.push({ text: text.slice(lastIndex, m.index), match: false });
    }
    out.push({ text: m[0], match: true });
    lastIndex = m.index + m[0].length;
    if (m[0].length === 0) re.lastIndex += 1;
  }
  if (lastIndex < text.length) {
    out.push({ text: text.slice(lastIndex), match: false });
  }
  return out.length ? out : [{ text, match: false }];
}
