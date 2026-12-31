import { useLanguage } from '../../hooks/useLanguage';
import { formatScript } from '../../services/chineseScript';
import { extractTargetTerms, splitHighlightedText } from '../../utils/highlight';

function HighlightedSegments({ text, terms, isChinese }) {
  const parts = splitHighlightedText(text, terms, { isChinese });
  return parts.map((p, i) =>
    p.match ? (
      <mark key={i} className="vocab-hl">
        {p.text}
      </mark>
    ) : (
      <span key={i}>{p.text}</span>
    )
  );
}

/**
 * Renders an example sentence with the target vocabulary word gently highlighted
 * (soft warm tint + crisp underline) while preserving 简/繁 Chinese script switching.
 */
export default function HighlightedExample({ text, word, isChinese = false }) {
  const { scriptMode } = useLanguage();
  if (!text) return null;

  if (!isChinese) {
    const terms = extractTargetTerms(word);
    return <HighlightedSegments text={text} terms={terms} isChinese={false} />;
  }

  const rawTerms = extractTargetTerms(word);
  const { main, trad } = formatScript(text, scriptMode);

  // Build script-matched candidate terms for main (simplified/traditional) and trad annotation
  const mainTerms = [...new Set(rawTerms.flatMap((t) => {
    const f = formatScript(t, scriptMode);
    return [t, f.main];
  }))].filter(Boolean);

  const tradTerms = trad
    ? [...new Set(rawTerms.flatMap((t) => {
        const f = formatScript(t, 'traditional');
        return [t, f.main];
      }))].filter(Boolean)
    : [];

  return (
    <>
      <HighlightedSegments text={main} terms={mainTerms} isChinese />
      {trad && (
        <>
          {' '}
          <span className="vocab-hl-trad">
            (繁: <HighlightedSegments text={trad} terms={tradTerms} isChinese />)
          </span>
        </>
      )}
    </>
  );
}
