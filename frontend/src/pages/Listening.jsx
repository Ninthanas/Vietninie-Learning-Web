import { useMemo, useState } from 'react';
import Trans from '../components/common/Trans';
import LevelPills from '../components/common/LevelPills';
import Loading from '../components/common/Loading';
import { SceneIllustration } from '../components/common/SceneIllustration';
import ListeningChallenge from '../components/listening/ListeningChallenge';
import { useVocabulary } from '../hooks/useVocabulary';
import { useLanguage } from '../hooks/useLanguage';
import { useToast } from '../hooks/useToast';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { getPref, setPref } from '../services/storage';
import { matchesLevel } from '../utils/helpers';

export default function Listening() {
  const { isVi, pick } = useLanguage();
  const { items, loading } = useVocabulary();
  const { showToast } = useToast();
  const [level, setLevel] = useState(() => getPref('sentruc_listening_level') || getPref('sentruc_placement_level') || 'all');
  const [mode, setMode] = useState('word'); // 'word' | 'sentence'
  const [slow, setSlow] = useState(false);
  useDocumentTitle('Vietninie • ' + pick('Luyện nghe', '听力练习'));

  const pool = useMemo(() => {
    if (!items.length) return [];
    if (!level || level === 'all') return items.slice(0, 80);
    const f = items.filter((i) => matchesLevel(i, level));
    return f.length ? f : items.slice(0, 60);
  }, [items, level]);

  const change = (lvl) => {
    setLevel(lvl);
    setPref('sentruc_listening_level', lvl);
    showToast(isVi ? `🎧 Đã chọn cấp độ nghe: ${lvl.toUpperCase()}` : `🎧 已切换听力等级：${lvl.toUpperCase()}`);
  };

  return (
    <section className="section-block">
      <div className="container">
        <div className="card listening-studio-banner">
          <SceneIllustration variant="listening" height={100} className="listening-banner-art" />
          <div className="listening-banner-copy">
            <span className="practice-eyebrow">{pick('PHÒNG LUYỆN NGHE', '听力精练室')}</span>
            <Trans k="listening" as="h1" style={{ fontSize: '1.9rem', fontWeight: 800, marginTop: 2 }}>
              Phòng Luyện Nghe & Nhận Diện Thanh Điệu
            </Trans>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem', marginTop: 4 }}>
              {pick('Chọn nghe từ vựng hoặc nghe câu thực tế, điều chỉnh tốc độ và xem transcript sau khi trả lời.', '支持听词选义与听句理解，可自由切换慢速精听，答后展开原文并高亮关键词。')}
            </p>
          </div>
        </div>

        <div className="listening-mode-bar">
          <div className="status-pills">
            <button type="button" className={`status-pill ${mode === 'word' ? 'active' : ''}`} onClick={() => setMode('word')}>
              {pick('🎵 Nghe từ vựng', '🎵 听词选义')}
            </button>
            <button type="button" className={`status-pill ${mode === 'sentence' ? 'active' : ''}`} onClick={() => setMode('sentence')}>
              {pick('🗣️ Nghe câu thực tế', '🗣️ 听句理解')}
            </button>
          </div>
          <div className="status-pills">
            <button type="button" className={`status-pill ${!slow ? 'active' : ''}`} onClick={() => setSlow(false)}>
              🐇 {pick('1.0x Chuẩn', '1.0x 标准')}
            </button>
            <button type="button" className={`status-pill ${slow ? 'active' : ''}`} onClick={() => setSlow(true)}>
              🐢 {pick('0.75x Chậm', '0.75x 慢速')}
            </button>
          </div>
        </div>

        <LevelPills value={level} onChange={change} />
        {loading || !pool.length ? (
          <Loading />
        ) : (
          <ListeningChallenge key={`${level}-${mode}`} items={pool} level={level} mode={mode} rate={slow ? 0.75 : 0.92} />
        )}
      </div>
    </section>
  );
}
