import Badge from '../common/Badge';
import SpeakButton from '../common/SpeakButton';
import ScriptText from '../common/ScriptText';
import HighlightedExample from '../common/HighlightedExample';
import { useLanguage } from '../../hooks/useLanguage';
import { useUI } from '../../hooks/useUI';
import { getScriptPair } from '../../services/chineseScript';
import { pickFields } from '../../utils/helpers';

/** "Từ vựng hôm nay": rotates by day of month through the first 15 words. */
export default function SpotlightCard({ items }) {
  const { isLearningZh } = useLanguage();
  const { openInsight } = useUI();
  if (!items.length) return <div className="daily-word-spotlight" />;

  const item = items[new Date().getDate() % Math.min(15, items.length)] || items[0];
  const f = pickFields(item, isLearningZh);
  const sp = getScriptPair(isLearningZh ? item.word : f.meaning);

  return (
    <div className="daily-word-spotlight">
      <div className="spotlight-head">
        <div className="spotlight-badges">
          <Badge variant="rose">{item.level}</Badge>
          {isLearningZh && (sp.differs ? <Badge variant="gold" title="Chữ Phồn thể (Đài Loan/Hồng Kông)">繁: {sp.trad}</Badge> : <Badge variant="jade">简·繁同字</Badge>)}
        </div>
        <SpeakButton text={item.word} lang={f.speechLang} className="btn btn-sm btn-primary">🔊 {isLearningZh ? 'Nghe' : '听发音'}</SpeakButton>
      </div>
      <div className="spotlight-hanzi">{isLearningZh ? <ScriptText text={item.word} /> : item.word}</div>
      {f.phonetic && <div className="spotlight-pinyin">{f.phonetic}</div>}
      <div className="spotlight-meaning">{isLearningZh ? f.meaning : <ScriptText text={f.meaning} />}</div>
      <div className="spotlight-example">
        <div className="spotlight-example-target">
          <HighlightedExample text={f.exTarget} word={item.word} isChinese={isLearningZh} />
        </div>
        <div>{f.exNative}</div>
      </div>
      <button type="button" className="btn btn-sm btn-outline spotlight-cta" onClick={() => openInsight(item.id)}>
        {isLearningZh ? 'Xem chi tiết từ' : '查看词条详情'}
      </button>
    </div>
  );
}
