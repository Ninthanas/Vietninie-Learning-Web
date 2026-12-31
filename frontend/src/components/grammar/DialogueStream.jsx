import { useEffect, useState } from 'react';
import Badge from '../common/Badge';
import SpeakButton from '../common/SpeakButton';
import { useLanguage } from '../../hooks/useLanguage';
import { speakSequence, stopAll } from '../../services/audio';
import { recordMissionProgress } from '../../services/missions';

export default function DialogueStream({ conversation: c }) {
  const { isLearningZh, pick } = useLanguage();
  const [showPinyin, setShowPinyin] = useState(true);
  const [showTranslation, setShowTranslation] = useState(true);
  const [playingMode, setPlayingMode] = useState(null); // null | 'vi' | 'zh' | 'both'
  const [activeLine, setActiveLine] = useState(-1);

  useEffect(() => {
    stopAll();
    setPlayingMode(null);
    setActiveLine(-1);
    return () => stopAll();
  }, [c.id]);

  const stopPlayback = () => {
    stopAll();
    setPlayingMode(null);
    setActiveLine(-1);
  };

  const playMode = (mode) => {
    if (playingMode === mode) {
      stopPlayback();
      return;
    }
    recordMissionProgress('explore', 3);
    const segments = [];
    const lineIndexMap = [];
    c.lines.forEach((line, idx) => {
      if (mode === 'vi') {
        segments.push({ text: line.vi, lang: 'vi-VN' });
        lineIndexMap.push(idx);
      } else if (mode === 'zh') {
        segments.push({ text: line.zh, lang: 'zh-CN' });
        lineIndexMap.push(idx);
      } else {
        const first = isLearningZh ? { text: line.zh, lang: 'zh-CN' } : { text: line.vi, lang: 'vi-VN' };
        const second = isLearningZh ? { text: line.vi, lang: 'vi-VN' } : { text: line.zh, lang: 'zh-CN' };
        segments.push(first, second);
        lineIndexMap.push(idx, idx);
      }
    });

    setPlayingMode(mode);
    speakSequence(segments, 420, (playing, segIdx) => {
      if (!playing) {
        setPlayingMode(null);
        setActiveLine(-1);
      } else {
        setActiveLine(lineIndexMap[segIdx] ?? -1);
      }
    });
  };

  const primaryText = (l) => (isLearningZh ? l.zh : l.vi);
  const secondaryText = (l) => (isLearningZh ? l.vi : l.zh);

  return (
    <div className="grammar-detail-card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12, marginBottom: 16 }}>
        <div>
          <Badge variant="rose">{c.level}</Badge>
          <h2 style={{ fontSize: '1.65rem', fontWeight: 800, marginTop: 8 }}>{isLearningZh ? c.title_vi : c.title_zh}</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem' }}>{isLearningZh ? c.scenario_vi : c.scenario_zh}</p>
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button
            type="button"
            className={`btn btn-sm ${playingMode === 'vi' ? 'btn-primary' : 'btn-outline'}`}
            onClick={() => playMode('vi')}
          >
            {playingMode === 'vi' ? '⏹️ ' : '🇻🇳 '}
            {pick('Nghe tiếng Việt', '听越南语')}
          </button>
          <button
            type="button"
            className={`btn btn-sm ${playingMode === 'zh' ? 'btn-primary' : 'btn-outline'}`}
            onClick={() => playMode('zh')}
          >
            {playingMode === 'zh' ? '⏹️ ' : '🇨🇳 '}
            {pick('Nghe tiếng Trung', '听中文')}
          </button>
          <button
            type="button"
            className={`btn btn-sm ${playingMode === 'both' ? 'btn-gold' : 'btn-primary'}`}
            onClick={() => playMode('both')}
          >
            {playingMode === 'both' ? '⏹️ ' : '🔁 '}
            {pick('Nghe song ngữ', '双语连播')}
          </button>
          {playingMode && (
            <button type="button" className="btn btn-sm btn-outline" onClick={stopPlayback}>
              ⏹️ {pick('Dừng', '停止')}
            </button>
          )}
          <button type="button" className="btn btn-sm btn-outline" onClick={() => setShowPinyin((v) => !v)}>
            {pick(showPinyin ? '🙈 Ẩn Pinyin' : '👁️ Hiện Pinyin', showPinyin ? '🙈 隐藏拼音' : '👁️ 显示拼音')}
          </button>
          <button type="button" className="btn btn-sm btn-outline" onClick={() => setShowTranslation((v) => !v)}>
            {pick(showTranslation ? '🙈 Ẩn bản dịch' : '👁️ Hiện bản dịch', showTranslation ? '🙈 隐藏译文' : '👁️ 显示译文')}
          </button>
        </div>
      </div>

      <div className="dialogue-stream">
        {c.lines.map((line, i) => (
          <div key={i} className={`chat-bubble-row speaker-${line.speaker} ${activeLine === i ? 'is-speaking' : ''}`}>
            <div className="speaker-avatar">{line.name[0]}</div>
            <div className="chat-bubble">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, flexWrap: 'wrap', marginBottom: 6 }}>
                <strong style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{line.name}</strong>
                <div className="bilingual-speak-group">
                  <SpeakButton
                    text={line.vi}
                    lang="vi-VN"
                    className="btn btn-sm btn-outline speak-pill-btn"
                    title={pick('Nghe câu tiếng Việt', '播放越南语')}
                    onAfterSpeak={() => recordMissionProgress('explore', 3)}
                  >
                    🔊 VI
                  </SpeakButton>
                  <SpeakButton
                    text={line.zh}
                    lang="zh-CN"
                    className="btn btn-sm btn-outline speak-pill-btn"
                    title={pick('Nghe câu tiếng Trung', '播放中文')}
                    onAfterSpeak={() => recordMissionProgress('explore', 3)}
                  >
                    🔊 中文
                  </SpeakButton>
                </div>
              </div>
              <div style={{ fontSize: '1.16rem', fontWeight: 800, lineHeight: 1.5 }}>{primaryText(line)}</div>
              {isLearningZh && showPinyin && line.pinyin && (
                <div style={{ color: 'var(--brand-primary)', fontSize: '0.92rem', fontWeight: 600, marginTop: 3 }}>{line.pinyin}</div>
              )}
              {showTranslation && (
                <div style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginTop: 6, paddingTop: 6, borderTop: '1px dashed var(--border-color)', lineHeight: 1.5 }}>
                  <div>{secondaryText(line)}</div>
                  {!isLearningZh && showPinyin && line.pinyin && (
                    <div style={{ color: 'var(--brand-primary)', fontSize: '0.85rem', fontWeight: 600, marginTop: 2 }}>{line.pinyin}</div>
                  )}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
