import { useEffect, useMemo, useState } from 'react';
import Loading from '../components/common/Loading';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';
import SpeakButton from '../components/common/SpeakButton';
import CompanionImage from '../components/common/CompanionImage';
import MasteryBanner from '../components/progress/MasteryBanner';
import KpiCard from '../components/progress/KpiCard';
import StudyChart from '../components/progress/StudyChart';
import LessonScores from '../components/progress/LessonScores';
import PlacementCard from '../components/progress/PlacementCard';
import { useVocabulary } from '../hooks/useVocabulary';
import { useLanguage } from '../hooks/useLanguage';
import { useProgress } from '../hooks/useProgress';
import { useMissions } from '../components/home/DailyMissionsWidget';
import { useToast } from '../hooks/useToast';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { getDailyJournalNote, saveDailyJournalNote, seedDemoProgress } from '../services/storage';
import { getSavedMistakes, removeSavedMistake, subscribeMistakes } from '../services/aiFeatures';
import { HSK_OF, KNLTV_OF } from '../utils/placement';
import { COMPANIONS, COMPANION_UNLOCK_COST, TOPIC_LABELS, unlockCompanion } from '../services/missions';
import { getFeaturedZodiac } from '../data/zodiac';

const LEVEL_ORDER = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
const HSK_TO_CEFR = { 'HSK 1': 'A1', 'HSK 2': 'A2', 'HSK 3': 'B1', 'HSK 4': 'B2', 'HSK 5': 'C1', 'HSK 6': 'C2' };
const MOODS = [
  { id: 'great', icon: '😊', vi: 'Tốt', zh: '顺畅' },
  { id: 'steady', icon: '🙂', vi: 'Ổn', zh: '平稳' },
  { id: 'tough', icon: '🤔', vi: 'Khó', zh: '需巩固' }
];

const todayIso = () => new Date().toISOString().slice(0, 10);

export default function Progress() {
  const { isLearningZh, learningLang, speechLang, pick } = useLanguage();
  const { items, loading } = useVocabulary();
  const { learned, mistakeCounts, streak, quizAccuracy, last7Days, last14Days, journalEntries } = useProgress();
  const missions = useMissions();
  const { showToast } = useToast();
  const [savedMistakes, setSavedMistakes] = useState(() => getSavedMistakes());
  const today = todayIso();
  const [mood, setMood] = useState(() => getDailyJournalNote(today).mood);
  const [note, setNote] = useState(() => getDailyJournalNote(today).note);
  const zodiacInfo = getFeaturedZodiac();
  const guardian = zodiacInfo.featured;

  useEffect(() => subscribeMistakes(() => setSavedMistakes(getSavedMistakes())), []);
  useDocumentTitle('Vietninie • ' + pick('Nhật ký', '学习日志'));

  const weakWords = useMemo(
    () => items
      .filter((i) => (mistakeCounts[i.id] || 0) > 0)
      .sort((a, b) => (mistakeCounts[b.id] || 0) - (mistakeCounts[a.id] || 0))
      .slice(0, 8),
    [items, mistakeCounts]
  );

  const levelMastery = useMemo(() => {
    const map = {};
    LEVEL_ORDER.forEach((lv) => { map[lv] = { level: lv, total: 0, done: 0 }; });
    items.forEach((item) => {
      const rawLv = String(item.cefr || item.level || 'A1').toUpperCase().trim();
      const lv = map[rawLv] ? rawLv : HSK_TO_CEFR[rawLv];
      if (!lv || !map[lv]) return;
      map[lv].total += 1;
      if (learned.has(item.id)) map[lv].done += 1;
    });
    return LEVEL_ORDER.map((lv) => map[lv]).filter((row) => row.total > 0);
  }, [items, learned]);

  if (loading) {
    return (
      <section className="section-block">
        <div className="container">
          <div className="page-head">
            <h1 className="page-title">{pick('Nhật ký học tập', '学习日志')}</h1>
          </div>
          <Loading />
        </div>
      </section>
    );
  }

  const seed = () => {
    seedDemoProgress(learningLang, items);
    showToast(pick('Đã nạp dữ liệu mẫu.', '已加载演示数据。'));
  };

  const onSaveNote = (e) => {
    e.preventDefault();
    saveDailyJournalNote(today, mood, note);
    showToast(pick('Đã lưu ghi chú.', '已保存。'));
  };

  const onUnlockCompanion = (companionId) => {
    const res = unlockCompanion(companionId);
    if (!res) return;
    showToast(
      pick(
        `Đã mở khóa ${res.companion.nameVi}! (-${res.cost} Xu)`,
        `已解锁「${res.companion.nameZh}」！（-${res.cost} 金币）`
      )
    );
  };

  const day = isLearningZh ? 'ngày' : '天';

  return (
    <section className="section-block">
      <div className="container">
        <div className="page-head">
          <h1 className="page-title">{pick('Nhật ký học tập', '学习日志')}</h1>
        </div>

        <MasteryBanner learned={learned.size} total={items.length} onSeed={seed} />

        <div className="progress-kpi-grid progress-kpi-compact">
          <KpiCard icon="📚" value={learned.size.toLocaleString()} label={pick('Đã thuộc', '已掌握')} />
          <KpiCard icon="🔥" value={`${streak} ${day}`} label={pick('Streak', '连续打卡')} />
          <KpiCard icon="🎯" value={quizAccuracy === null ? '—' : `${quizAccuracy}%`} label={pick('Quiz', '正确率')} />
          <KpiCard icon="🪙" value={missions.coins || 0} label={pick('Xu', '金币')} />
        </div>

        <div className="journal-two-col">
          <div className="card" style={{ padding: 22 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
              <h3 style={{ fontSize: '1.1rem' }}>{pick('Ghi chép hôm nay', '今日随记')}</h3>
              <span className="muted-date">{today}</span>
            </div>
            <div className="journal-mood-pills">
              {MOODS.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  className={`journal-mood-btn ${mood === m.id ? 'active' : ''}`}
                  onClick={() => setMood(m.id)}
                >
                  <span>{m.icon}</span> {pick(m.vi, m.zh)}
                </button>
              ))}
            </div>
            <form onSubmit={onSaveNote} style={{ display: 'flex', gap: 8, marginTop: 12 }}>
              <input
                type="text"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder={pick('Từ nhớ nhất hôm nay...', '今天印象最深的词...')}
                maxLength={200}
                style={{ flex: 1, minWidth: 0, padding: '0 12px' }}
              />
              <Button type="submit" size="sm">{pick('Lưu', '保存')}</Button>
            </form>

            {journalEntries.length > 0 && (
              <>
                <hr style={{ border: 0, borderTop: '1px solid var(--border-color)', margin: '16px 0 12px' }} />
                <div className="journal-timeline">
                  {journalEntries.slice(0, 5).map((ev) => (
                    <div key={ev.id} className="journal-event">
                      <span className="journal-event-icon" aria-hidden="true">{ev.icon || '•'}</span>
                      <div className="journal-event-body">
                        <strong>{pick(ev.titleVi || ev.titleZh, ev.titleZh || ev.titleVi)}</strong>
                        <small>{ev.at?.slice(0, 10)}{ev.meta ? ` · ${ev.meta}` : ''}</small>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>

          <div className="card" style={{ padding: 22 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <h3 style={{ fontSize: '1.1rem' }}>{pick('Theo cấp độ', '各等级掌握度')}</h3>
              <Button size="sm" variant="outline" to="/vocabulary">{pick('Học tiếp', '去背词')}</Button>
            </div>
            <div className="level-mastery-grid">
              {levelMastery.map((row) => {
                const pct = Math.round((row.done / Math.max(1, row.total)) * 100);
                const subTag = isLearningZh
                  ? (HSK_OF[row.level] || (row.level === 'C2' ? 'HSK 6' : ''))
                  : (KNLTV_OF[row.level] ? `KNLTV ${KNLTV_OF[row.level]}` : (row.level === 'C2' ? 'KNLTV Bậc 6' : ''));
                return (
                  <div key={row.level} className="level-mastery-row">
                    <div className="level-mastery-meta">
                      <span><strong>{row.level}</strong> {subTag && <small>· {subTag}</small>}</span>
                      <span>{row.done}/{row.total}</span>
                    </div>
                    <div className="progress-bar">
                      <div style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <StudyChart days={last7Days} days14={last14Days} />

        {/* 2-Tier Companions — floating cutouts, zero noisy boxes */}
        <div className="card" style={{ padding: 22, marginTop: 24 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
            <h3 style={{ fontSize: '1.1rem' }}>{pick('Linh thú', '伴学灵兽')}</h3>
            <span className="muted-date">
              {(missions.unlockedCompanions || []).length}/{COMPANIONS.length} · 🪙 {missions.coins || 0}/{COMPANION_UNLOCK_COST}
            </span>
          </div>

          <div className="zodiac-float-row" style={{ marginBottom: 18 }}>
            <CompanionImage
              id="char_slime_goat_2027"
              src={guardian.image}
              alt={pick(guardian.nameVi, guardian.nameZh)}
              unlocked
              size={72}
              className="companion-cutout zodiac-cutout"
            />
            <div className="zodiac-float-copy">
              <div className="zodiac-float-title">
                {zodiacInfo.featuredYear} · {pick(guardian.branchVi, guardian.branchZh)}
              </div>
              <p>{pick(guardian.blessingVi, guardian.blessingZh)}</p>
            </div>
          </div>

          <div className="companion-grid">
            {COMPANIONS.map((c) => {
              const unlocked = (missions.unlockedCompanions || []).includes(c.id);
              const topicLabel = TOPIC_LABELS[c.topic];
              return (
                <div key={c.id} className={`companion-card ${unlocked ? 'is-unlocked' : 'is-locked'}`}>
                  <CompanionImage
                    id={c.id}
                    src={c.image}
                    alt={unlocked ? pick(c.nameVi, c.nameZh) : pick('Chưa mở', '未解锁')}
                    unlocked={unlocked}
                    size={58}
                    className="companion-cutout"
                  />
                  <div className="companion-card-body">
                    <strong>{unlocked ? pick(c.nameVi, c.nameZh) : '???'}</strong>
                    <small className="companion-topic-label">{pick(topicLabel?.vi, topicLabel?.zh)}</small>
                    {unlocked ? (
                      <small>{pick(c.cultureTipVi, c.cultureTipZh)}</small>
                    ) : (
                      <div className="companion-unlock-row">
                        <small>{missions.coins || 0}/{COMPANION_UNLOCK_COST} Xu</small>
                        <button
                          type="button"
                          className="btn btn-sm btn-gold"
                          disabled={(missions.coins || 0) < COMPANION_UNLOCK_COST}
                          onClick={() => onUnlockCompanion(c.id)}
                        >
                          {(missions.coins || 0) >= COMPANION_UNLOCK_COST
                            ? pick(`Mở khóa · ${COMPANION_UNLOCK_COST} Xu`, `解锁 · ${COMPANION_UNLOCK_COST} 金币`)
                            : pick(`Thiếu ${COMPANION_UNLOCK_COST - (missions.coins || 0)} Xu`, `差 ${COMPANION_UNLOCK_COST - (missions.coins || 0)} 金币`)}
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))', gap: 22, margin: '24px 0' }}>
          <div className="card" style={{ padding: 22 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
              <h3 style={{ fontSize: '1.1rem' }}>{pick('Từ hay nhầm', '易错词汇')}</h3>
              {weakWords.length > 0 && <Button size="sm" variant="outline" to="/quiz?mode=fill_blank">{pick('Ôn', '复习')}</Button>}
            </div>
            {weakWords.length === 0 ? (
              <p className="muted-empty">{pick('Chưa có từ làm sai.', '暂无易错词。')}</p>
            ) : (
              <div style={{ display: 'grid', gap: 8 }}>
                {weakWords.map((w) => (
                  <div key={w.id} className="compact-list-row">
                    <div>
                      <strong>{w.word}</strong>{' '}
                      <Badge variant="rose">{mistakeCounts[w.id]}×</Badge>
                      <div className="muted-sub">{isLearningZh ? w.meaning_vi : w.meaning_zh}</div>
                    </div>
                    <SpeakButton text={w.word} lang={speechLang} className="btn btn-sm btn-outline">🔊</SpeakButton>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="card" style={{ padding: 22 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
              <h3 style={{ fontSize: '1.1rem' }}>{pick(`Lỗi ngữ pháp (${savedMistakes.length})`, `语法错题 (${savedMistakes.length})`)}</h3>
              <Button size="sm" variant="outline" to="/practice?tab=grammar-check">{pick('Sửa câu', '去纠错')}</Button>
            </div>
            {savedMistakes.length === 0 ? (
              <p className="muted-empty">{pick('Chưa có câu đã lưu.', '暂无收藏错题。')}</p>
            ) : (
              <div style={{ display: 'grid', gap: 8 }}>
                {savedMistakes.slice(0, 6).map((item) => (
                  <div key={item.id} className="compact-list-row">
                    <div style={{ flex: 1 }}>
                      <div className="muted-strike">{item.original}</div>
                      <strong style={{ color: 'var(--brand-secondary)' }}>{item.corrected}</strong>
                    </div>
                    <div style={{ display: 'flex', gap: 4 }}>
                      <SpeakButton text={item.corrected} lang="vi-VN" className="btn btn-sm btn-outline">🔊</SpeakButton>
                      <button type="button" onClick={() => removeSavedMistake(item.id)} aria-label={pick('Xóa', '删除')} className="btn-icon-bare">✕</button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: 22, marginTop: 22 }}>
          <LessonScores />
          <PlacementCard />
        </div>
      </div>
    </section>
  );
}
