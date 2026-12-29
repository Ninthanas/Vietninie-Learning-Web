import { useEffect, useMemo, useState } from 'react';
import Loading from '../components/common/Loading';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';
import SpeakButton from '../components/common/SpeakButton';
import MasteryBanner from '../components/progress/MasteryBanner';
import KpiCard from '../components/progress/KpiCard';
import StudyChart from '../components/progress/StudyChart';
import LessonScores from '../components/progress/LessonScores';
import PlacementCard from '../components/progress/PlacementCard';
import { useVocabulary } from '../hooks/useVocabulary';
import { useLanguage } from '../hooks/useLanguage';
import { useProgress } from '../hooks/useProgress';
import { useToast } from '../hooks/useToast';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { seedDemoProgress } from '../services/storage';
import { getSavedMistakes, removeSavedMistake, subscribeMistakes } from '../services/aiFeatures';

export default function Progress() {
  const { isLearningZh, learningLang, speechLang, pick } = useLanguage();
  const { items, loading } = useVocabulary();
  const { learned, favorites, review, mistakeCounts, streak, quizAccuracy, last7Days } = useProgress();
  const { showToast } = useToast();
  const [savedMistakes, setSavedMistakes] = useState(() => getSavedMistakes());
  useEffect(() => subscribeMistakes(() => setSavedMistakes(getSavedMistakes())), []);
  useDocumentTitle('Vietninie • ' + pick('Học tập của tôi', '我的学习'));

  const weakWords = useMemo(
    () => items
      .filter((i) => (mistakeCounts[i.id] || 0) > 0)
      .sort((a, b) => (mistakeCounts[b.id] || 0) - (mistakeCounts[a.id] || 0))
      .slice(0, 8),
    [items, mistakeCounts]
  );

  if (loading) return <section className="section-block"><div className="container"><Loading /></div></section>;

  const seed = () => {
    seedDemoProgress(learningLang, items);
    showToast(pick(
      '🎉 Đã nạp dữ liệu tiến độ mẫu: 1.284 từ đã học, 86 yêu thích, 132 cần ôn, Streak 12 ngày!',
      '🎉 已加载演示学习数据：已掌握 1,284 词、收藏 86 词、待复习 132 词，连续打卡 12 天！'
    ));
  };
  const day = isLearningZh ? 'ngày' : '天';

  return (
    <section className="section-block">
      <div className="container">
        <div className="page-head">
          <div>
            <h1 className="page-title">{pick('Học tập của tôi', '我的学习')}</h1>
            <p className="page-sub">
              {pick('Theo dõi tiến độ, từ hay nhầm và sổ tay lỗi ngữ pháp.', '追踪学习进度，集中复习易错词汇与收藏的语法错题。')}
            </p>
          </div>
        </div>

        <MasteryBanner learned={learned.size} total={items.length} onSeed={seed} />

        <div className="progress-kpi-grid">
          <KpiCard icon="📚" value={learned.size.toLocaleString()} label={isLearningZh ? 'Từ vựng đã thuộc' : '已掌握词汇'} />
          <KpiCard icon="❤️" value={favorites.size} label={isLearningZh ? 'Từ vựng Yêu thích' : '收藏夹词汇'} />
          <KpiCard icon="🧠" value={review.size} label={isLearningZh ? 'Cần ôn tập (SRS)' : '待复习词汇 (SRS)'} />
          <KpiCard icon="🔥" value={`${streak} ${day}`} label={isLearningZh ? 'Chuỗi ngày học liên tiếp' : '连续打卡天数'} />
          <KpiCard icon="🎯" value={`${quizAccuracy}%`} label={isLearningZh ? 'Tỷ lệ đúng Quiz' : '测验平均正确率'} />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))', gap: 24, margin: '28px 0' }}>
          <div className="card" style={{ padding: 24 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, flexWrap: 'wrap', marginBottom: 14 }}>
              <h3 style={{ fontSize: '1.2rem' }}>{pick('Từ vựng hay nhầm', '重点易错词汇')}</h3>
              {weakWords.length > 0 && (
                <Button size="sm" variant="outline" to="/quiz?mode=fill_blank">
                  {pick('Luyện ngay', '立即巩固')}
                </Button>
              )}
            </div>
            {weakWords.length === 0 ? (
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: 1.6 }}>
                {pick(
                  'Chưa có từ nào làm sai. Khi bạn làm Quiz hoặc đánh giá "Chưa nhớ" trên Flashcard, từ đó sẽ hiện ở đây để ưu tiên ôn.',
                  '暂无易错词汇。在测验中答错或在闪卡标记“未记住”的词会自动汇总到这里优先复习。'
                )}
              </p>
            ) : (
              <div style={{ display: 'grid', gap: 10 }}>
                {weakWords.map((w) => (
                  <div
                    key={w.id}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: 10,
                      padding: '10px 14px',
                      borderRadius: 12,
                      background: 'var(--bg-primary)',
                      border: '1px solid var(--border-color)'
                    }}
                  >
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                        <strong>{w.word}</strong>
                        <Badge variant="rose">{pick(`Sai ${mistakeCounts[w.id]} lần`, `错 ${mistakeCounts[w.id]} 次`)}</Badge>
                      </div>
                      <div style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', marginTop: 2 }}>
                        {isLearningZh ? w.meaning_vi : w.meaning_zh}
                      </div>
                    </div>
                    <SpeakButton text={w.word} lang={speechLang} className="btn btn-sm btn-outline">🔊</SpeakButton>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="card" style={{ padding: 24 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, flexWrap: 'wrap', marginBottom: 14 }}>
              <h3 style={{ fontSize: '1.2rem' }}>{pick(`Sổ tay lỗi ngữ pháp (${savedMistakes.length})`, `语法错题本 (${savedMistakes.length})`)}</h3>
              <Button size="sm" variant="outline" to="/practice?tab=grammar-check">
                {pick('Sửa câu AI', '去纠错')}
              </Button>
            </div>
            {savedMistakes.length === 0 ? (
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: 1.6 }}>
                {pick(
                  'Chưa có câu nào được lưu. Thử kiểm tra một câu tiếng Việt ở mục Sửa câu AI rồi bấm Lưu lỗi sai nhé.',
                  '还没有收藏的语法错题。去「句子纠错 (AI)」检查一句越南语并点击收藏，方便日后复习。'
                )}
              </p>
            ) : (
              <div style={{ display: 'grid', gap: 10 }}>
                {savedMistakes.slice(0, 6).map((item) => (
                  <div
                    key={item.id}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'flex-start',
                      gap: 10,
                      padding: '10px 14px',
                      borderRadius: 12,
                      background: 'var(--bg-primary)',
                      border: '1px solid var(--border-color)'
                    }}
                  >
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)', textDecoration: 'line-through' }}>
                        {item.original}
                      </div>
                      <div style={{ fontWeight: 800, color: 'var(--brand-secondary)', marginTop: 2 }}>
                        {item.corrected}
                      </div>
                      {item.explanationZh && (
                        <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', marginTop: 4, lineHeight: 1.5 }}>
                          {item.explanationZh}
                        </div>
                      )}
                    </div>
                    <div style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
                      <SpeakButton text={item.corrected} lang="vi-VN" className="btn btn-sm btn-outline">🔊</SpeakButton>
                      <button
                        type="button"
                        onClick={() => removeSavedMistake(item.id)}
                        aria-label={pick('Xóa', '删除')}
                        style={{ border: 0, background: 'none', color: 'var(--text-muted)', cursor: 'pointer', padding: '4px 6px' }}
                      >
                        ✕
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <StudyChart days={last7Days} />

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: 24, marginTop: 28 }}>
          <LessonScores />
          <PlacementCard />
        </div>
      </div>
    </section>
  );
}
