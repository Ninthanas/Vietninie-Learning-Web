import { useEffect, useMemo, useState } from 'react';
import Badge from '../common/Badge';
import SpeakButton from '../common/SpeakButton';
import HighlightedExample from '../common/HighlightedExample';
import { useLanguage } from '../../hooks/useLanguage';
import { useToast } from '../../hooks/useToast';
import { speak } from '../../services/audio';
import { recordMissionProgress } from '../../services/missions';
import { shuffle } from '../../utils/helpers';

export default function ListeningChallenge({ items, level, mode = 'word', rate = 0.92 }) {
  const { isLearningZh, speechLang, pick } = useLanguage();
  const { showToast } = useToast();
  const [idx, setIdx] = useState(0);
  const [verdicts, setVerdicts] = useState({}); // optionId -> 'correct' | 'wrong'
  const [answered, setAnswered] = useState(false);

  useEffect(() => setIdx(0), [items, mode]);

  const current = items[idx % items.length];
  const options = useMemo(
    () => shuffle([current, ...shuffle(items.filter((i) => i.id !== current.id)).slice(0, 3)]),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [current.id, items]
  );

  const sentence = (isLearningZh ? current.example_zh : current.example_vi) || current.word;
  const translation = (isLearningZh ? current.example_vi : current.example_zh) || (isLearningZh ? current.meaning_vi : current.meaning_zh);
  const mainAudioText = mode === 'sentence' ? sentence : current.word;

  useEffect(() => {
    setVerdicts({});
    setAnswered(false);
    const id = setTimeout(() => speak(mainAudioText, speechLang, { rate }), 280);
    return () => clearTimeout(id);
  }, [current.id, mode, speechLang]); // eslint-disable-line react-hooks/exhaustive-deps

  const verify = (opt) => {
    const ok = opt.id === current.id;
    setVerdicts((v) => ({ ...v, [opt.id]: ok ? 'correct' : 'wrong' }));
    setAnswered(true);
    if (ok) {
      recordMissionProgress('practice', 1);
      showToast(pick('🎉 Chính xác! Tai nghe rất nhạy!', '🎉 听力完全正确！'));
    } else {
      showToast(pick('💡 Hãy thử nghe chậm 0.75x và xem transcript bên dưới nhé!', '💡 试试 0.75x 慢速播放并查看下方原文！'));
    }
  };

  return (
    <div className="quiz-arena" style={{ textAlign: 'center' }}>
      <div style={{ display: 'flex', justifyContent: 'center', gap: 8, alignItems: 'center', flexWrap: 'wrap', marginBottom: 12 }}>
        <Badge variant="rose">🎯 {pick('Cấp độ', '等级')}: {level === 'all' ? current.level || pick('Tổng hợp', '综合') : level.toUpperCase()}</Badge>
        <Badge variant="indigo">{mode === 'sentence' ? pick('Nghe câu thực tế', '听句理解') : pick('Nghe từ vựng', '听词选义')}</Badge>
        <Badge variant="jade">{pick('Câu', '题目')} {(idx % items.length) + 1} / {items.length}</Badge>
      </div>
      <h2 style={{ margin: '10px 0 8px' }}>
        🎧 {mode === 'sentence' ? pick('Nghe cả câu và chọn từ khóa xuất hiện trong câu', '听完整例句并选出句中核心词') : pick('Nghe phát âm và chọn đáp án chính xác', '听标准发音并选择正确词条')}
      </h2>
      <p style={{ color: 'var(--text-secondary)', marginBottom: 22 }}>
        {pick('Bạn có thể nghe lại hoặc chuyển tốc độ chậm 0.75x ở thanh công cụ bên trên.', '可随时重播，或在上方切换 0.75x 慢速精听。')}
      </p>

      <div style={{ display: 'flex', justifyContent: 'center', gap: 14, marginBottom: 24, flexWrap: 'wrap' }}>
        <SpeakButton text={mainAudioText} lang={speechLang} rate={rate} className="btn btn-primary" style={{ padding: '14px 28px', fontSize: '1.02rem' }}>
          🔊 {mode === 'sentence' ? pick('Phát câu nghe', '播放例句音频') : pick('Phát từ vựng', '播放单词音频')}
        </SpeakButton>
        <SpeakButton text={mainAudioText} lang={speechLang} rate={0.75} className="btn btn-outline" style={{ padding: '14px 22px' }}>
          🐢 {pick('Nghe chậm 0.75x', '慢速 0.75x')}
        </SpeakButton>
        {mode === 'word' && (
          <SpeakButton text={sentence} lang={speechLang} rate={rate} className="btn btn-outline" style={{ padding: '14px 22px' }}>
            🗣️ {pick('Nghe thêm câu ví dụ', '听完整例句')}
          </SpeakButton>
        )}
      </div>

      <div className="quiz-options-grid">
        {options.map((opt) => (
          <button key={opt.id} type="button" className={`quiz-opt-btn ${verdicts[opt.id] || ''}`} onClick={() => verify(opt)}>
            {isLearningZh ? `${opt.word} (${opt.pinyin}) — ${opt.meaning_vi}` : `${opt.word} — ${opt.meaning_zh}`}
          </button>
        ))}
      </div>

      {answered && (
        <div className="listening-transcript-card">
          <div className="listening-transcript-label">📄 {pick('Transcript & Từ khóa', '听力原文与关键词')}</div>
          <div className="listening-transcript-text">
            <HighlightedExample text={sentence} word={current.word} isChinese={isLearningZh} />
          </div>
          {translation && <div className="listening-transcript-sub">{translation}</div>}
        </div>
      )}

      <div style={{ marginTop: 24, display: 'flex', justifyContent: 'center', gap: 12 }}>
        <button type="button" className="btn btn-outline" onClick={() => setIdx((i) => i + 1)}>
          {pick('Câu nghe tiếp theo →', '下一题听力 →')}
        </button>
      </div>
    </div>
  );
}
