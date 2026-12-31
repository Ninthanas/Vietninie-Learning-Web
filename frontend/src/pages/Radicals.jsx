import { useMemo, useState } from 'react';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';
import SpeakButton from '../components/common/SpeakButton';
import RadicalIllustration from '../components/radicals/RadicalIllustration';
import { RADICAL_GROUPS, RADICALS } from '../data/radicals';
import { useLanguage } from '../hooks/useLanguage';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { speak } from '../services/audio';
import { recordMissionProgress } from '../services/missions';
import { shuffle, stripTones } from '../utils/helpers';

const LEARNED_KEY = 'vietninie_learned_radicals';

function loadLearned() {
  try {
    const raw = localStorage.getItem(LEARNED_KEY);
    return new Set(raw ? JSON.parse(raw) : []);
  } catch {
    return new Set();
  }
}

function saveLearned(set) {
  try {
    localStorage.setItem(LEARNED_KEY, JSON.stringify([...set]));
  } catch {
    /* ignore */
  }
}

function buildRadicalQuiz(count = 10) {
  const picked = shuffle(RADICALS).slice(0, count);
  return picked.map((r, i) => {
    const distractors = shuffle(RADICALS.filter((x) => x.id !== r.id)).slice(0, 3);
    const options = shuffle([r, ...distractors]);
    const correctIdx = options.findIndex((o) => o.id === r.id);
    if (i % 2 === 0) {
      return { type: 'meaning', radical: r, options, correctIdx };
    }
    const ex = r.examples[0];
    return { type: 'example', radical: r, example: ex, options, correctIdx };
  });
}

export default function Radicals() {
  const { pick } = useLanguage();
  useDocumentTitle('Vietninie • ' + pick('50 Bộ thủ chữ Hán', '50个核心汉字部首'));

  const [mode, setMode] = useState('cards'); // 'cards' | 'flashcard' | 'quiz'
  const [group, setGroup] = useState('all');
  const [status, setStatus] = useState('all'); // 'all' | 'learned' | 'unlearned'
  const [query, setQuery] = useState('');
  const [learned, setLearned] = useState(() => loadLearned());

  // Flashcard state
  const [cardIdx, setCardIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);

  // Quiz state
  const [questions, setQuestions] = useState(() => buildRadicalQuiz(10));
  const [qIdx, setQIdx] = useState(0);
  const [qScore, setQScore] = useState(0);
  const [chosen, setChosen] = useState(null);

  const toggleLearned = (id) => {
    setLearned((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      saveLearned(next);
      return next;
    });
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const qNo = stripTones(q);
    return RADICALS.filter((r) => {
      if (group !== 'all' && r.group !== group) return false;
      if (status === 'learned' && !learned.has(r.id)) return false;
      if (status === 'unlearned' && learned.has(r.id)) return false;
      if (!q) return true;
      return (
        r.char.includes(q) ||
        (r.variant && r.variant.includes(q)) ||
        r.pinyin.toLowerCase().includes(q) ||
        stripTones(r.pinyin).includes(qNo) ||
        stripTones(r.hanViet).includes(qNo) ||
        stripTones(r.meaningVi).includes(qNo) ||
        r.meaningZh.includes(q) ||
        r.examples.some((ex) => ex.word.includes(q) || stripTones(ex.vi).includes(qNo) || ex.zh.includes(q))
      );
    });
  }, [group, status, query, learned]);

  const activeCard = filtered[cardIdx % Math.max(1, filtered.length)] || null;
  const currentQ = questions[qIdx];

  const handleQuizPick = (optIdx) => {
    if (chosen !== null) return;
    setChosen(optIdx);
    recordMissionProgress('explore', 3);
    if (optIdx === currentQ.correctIdx) setQScore((s) => s + 1);
  };

  const restartQuiz = () => {
    setQuestions(buildRadicalQuiz(10));
    setQIdx(0);
    setQScore(0);
    setChosen(null);
  };

  const pct = Math.round((learned.size / RADICALS.length) * 100);

  return (
    <section className="section-block">
      <div className="container">
        <div className="page-head">
          <div>
            <Button size="sm" variant="outline" to="/vocabulary" style={{ marginBottom: 10 }}>
              {pick('← Quay lại Từ vựng', '← 返回词库')}
            </Button>
            <h1 className="page-title">
              {pick('50 Bộ Thủ Chữ Hán (Minh Họa)', '50 个核心汉字部首（图解）')}
            </h1>
            <p className="page-sub">
              {pick(
                `Hiểu nguồn gốc hình ảnh & chiết tự giúp nhớ nhanh ~80% chữ Hán HSK. Đã nhớ: ${learned.size}/${RADICALS.length} (${pct}%).`,
                `通过象形插图与拆字记忆，轻松掌握约 80% 常用汉字。已掌握：${learned.size}/${RADICALS.length}（${pct}%）。`
              )}
            </p>
          </div>
          <div style={{ minWidth: 180 }}>
            <div className="progress-bar" aria-label={pick('Tiến độ bộ thủ', '部首掌握进度')}>
              <span style={{ width: `${pct}%` }} />
            </div>
          </div>
        </div>

        {/* Mode Tabs */}
        <div className="status-pills" role="tablist" style={{ marginBottom: 18 }}>
          <button type="button" role="tab" aria-selected={mode === 'cards'} className={`status-pill ${mode === 'cards' ? 'active' : ''}`} onClick={() => setMode('cards')}>
            {pick('Thẻ minh họa', '图解卡片')}
          </button>
          <button type="button" role="tab" aria-selected={mode === 'flashcard'} className={`status-pill ${mode === 'flashcard' ? 'active' : ''}`} onClick={() => { setMode('flashcard'); setCardIdx(0); setFlipped(false); }}>
            {pick('Flashcard tượng hình', '象形闪卡')}
          </button>
          <button type="button" role="tab" aria-selected={mode === 'quiz'} className={`status-pill ${mode === 'quiz' ? 'active' : ''}`} onClick={() => { setMode('quiz'); restartQuiz(); }}>
            {pick('Quiz bộ thủ', '部首测验')}
          </button>
        </div>

        {mode !== 'quiz' && (
          <div style={{ display: 'grid', gap: 12, marginBottom: 22 }}>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
              <input
                type="search"
                value={query}
                onChange={(e) => { setQuery(e.target.value); setCardIdx(0); }}
                placeholder={pick('Tìm bộ thủ (氵, thủy, nước, mộc, river...)', '搜索部首（氵、水、rén、river...）')}
                style={{ flex: '1 1 260px', padding: '0 14px' }}
              />
              <select
                className="filter-select"
                aria-label={pick('Trạng thái', '状态')}
                value={status}
                onChange={(e) => { setStatus(e.target.value); setCardIdx(0); }}
              >
                <option value="all">{pick('Tất cả (50)', '全部 (50)')}</option>
                <option value="learned">{pick(`Đã nhớ (${learned.size})`, `已掌握 (${learned.size})`)}</option>
                <option value="unlearned">{pick(`Chưa nhớ (${RADICALS.length - learned.size})`, `未学习 (${RADICALS.length - learned.size})`)}</option>
              </select>
            </div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <button
                type="button"
                className={`status-pill ${group === 'all' ? 'active' : ''}`}
                style={{ minHeight: 36, padding: '0 14px', fontSize: '0.86rem' }}
                onClick={() => { setGroup('all'); setCardIdx(0); }}
              >
                {pick('Tất cả nhóm', '全部分类')}
              </button>
              {RADICAL_GROUPS.map((g) => (
                <button
                  key={g.id}
                  type="button"
                  className={`status-pill ${group === g.id ? 'active' : ''}`}
                  style={{ minHeight: 36, padding: '0 14px', fontSize: '0.86rem' }}
                  onClick={() => { setGroup(g.id); setCardIdx(0); }}
                >
                  {pick(g.vi, g.zh)}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Mode 1: Illustrated Cards Grid */}
        {mode === 'cards' && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 315px), 1fr))', gap: 18 }}>
            {filtered.map((r) => {
              const isDone = learned.has(r.id);
              return (
                <article
                  key={r.id}
                  className="card"
                  style={{
                    padding: 18,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 12,
                    borderColor: isDone ? 'var(--brand-secondary)' : undefined
                  }}
                >
                  <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
                    <RadicalIllustration visualKey={r.visualKey} group={r.group} size={76} label={r.hanViet} />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 8 }}>
                        <div>
                          <span style={{ fontSize: '2.1rem', fontWeight: 800, fontFamily: "'Noto Sans SC', sans-serif", lineHeight: 1 }} lang="zh">
                            {r.char}
                          </span>
                          {r.variant && (
                            <span style={{ marginLeft: 6, fontSize: '1.1rem', color: 'var(--brand-primary)', fontWeight: 700 }} lang="zh">
                              ({r.variant})
                            </span>
                          )}
                        </div>
                        <SpeakButton text={r.char} lang="zh-CN" className="btn btn-sm btn-outline" style={{ minHeight: 32, padding: '2px 8px' }}>
                          🔊
                        </SpeakButton>
                      </div>
                      <div style={{ fontWeight: 800, fontSize: '0.96rem', marginTop: 4 }}>
                        {pick(r.hanViet, `${r.char} 字旁`)} · <span style={{ color: 'var(--brand-primary)' }}>{r.pinyin}</span>
                      </div>
                      <div style={{ display: 'flex', gap: 6, marginTop: 4, flexWrap: 'wrap' }}>
                        <Badge variant="jade">{pick(`${r.strokes} nét`, `${r.strokes} 画`)}</Badge>
                        {isDone && <Badge variant="indigo">{pick('Đã nhớ', '已掌握')}</Badge>}
                      </div>
                    </div>
                  </div>

                  <div style={{ fontWeight: 700, color: 'var(--text-primary)', fontSize: '0.98rem' }}>
                    {pick(`Nghĩa: ${r.meaningVi}`, `含义：${r.meaningZh}`)}
                  </div>

                  <div
                    style={{
                      background: 'var(--bg-primary)',
                      borderLeft: '3px solid var(--brand-primary)',
                      padding: '8px 12px',
                      borderRadius: 10,
                      fontSize: '0.86rem',
                      color: 'var(--text-secondary)',
                      lineHeight: 1.55
                    }}
                  >
                    💡 {pick(r.mnemonicVi, r.mnemonicZh)}
                  </div>

                  <div style={{ display: 'grid', gap: 6 }}>
                    {r.examples.map((ex) => (
                      <button
                        key={ex.word}
                        type="button"
                        onClick={() => speak(ex.word, 'zh-CN')}
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          gap: 8,
                          width: '100%',
                          textAlign: 'left',
                          padding: '7px 10px',
                          borderRadius: 10,
                          border: '1px solid var(--border-color)',
                          background: 'var(--bg-secondary)',
                          color: 'var(--text-primary)',
                          cursor: 'pointer',
                          font: 'inherit'
                        }}
                      >
                        <div style={{ minWidth: 0 }}>
                          <span style={{ fontWeight: 800, fontSize: '1.05rem', marginRight: 6 }} lang="zh">{ex.word}</span>
                          <span style={{ color: 'var(--brand-primary)', fontSize: '0.82rem', fontWeight: 600 }}>{ex.pinyin}</span>
                          <span style={{ color: 'var(--text-secondary)', fontSize: '0.82rem' }}> — {pick(ex.vi, ex.zh)}</span>
                          <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', marginTop: 1 }}>
                            {pick(ex.decompVi, ex.decompZh)}
                          </div>
                        </div>
                        <span aria-hidden="true" style={{ fontSize: '0.9rem' }}>🔊</span>
                      </button>
                    ))}
                  </div>

                  <Button
                    size="sm"
                    variant={isDone ? 'secondary' : 'outline'}
                    onClick={() => toggleLearned(r.id)}
                    style={{ marginTop: 'auto' }}
                  >
                    {isDone ? pick('✓ Đã thuộc bộ này', '✓ 已掌握此部首') : pick('+ Đánh dấu đã nhớ', '+ 标记为已掌握')}
                  </Button>
                </article>
              );
            })}
          </div>
        )}

        {/* Mode 2: Illustrated Flip Flashcard */}
        {mode === 'flashcard' && (
          <div style={{ maxWidth: 540, marginInline: 'auto', display: 'grid', gap: 16 }}>
            {!activeCard ? (
              <div className="card" style={{ padding: 28, textAlign: 'center' }}>
                {pick('Không có bộ thủ nào trong bộ lọc hiện tại.', '当前筛选下没有部首。')}
              </div>
            ) : (
              <>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Badge variant="indigo">{(cardIdx % filtered.length) + 1} / {filtered.length}</Badge>
                  <Badge variant="jade">{pick(`${activeCard.strokes} nét`, `${activeCard.strokes} 画`)}</Badge>
                </div>

                <div
                  className="card"
                  role="button"
                  tabIndex={0}
                  onClick={() => setFlipped((f) => !f)}
                  onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && setFlipped((f) => !f)}
                  style={{
                    padding: '32px 24px',
                    minHeight: 340,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    textAlign: 'center',
                    gap: 14,
                    cursor: 'pointer'
                  }}
                >
                  {!flipped ? (
                    <>
                      <Badge variant="rose">{pick('Nhấn vào thẻ để xem nghĩa & mẹo nhớ', '点击卡片翻转查看含义与记忆法')}</Badge>
                      <RadicalIllustration visualKey={activeCard.visualKey} group={activeCard.group} size={118} label={activeCard.hanViet} />
                      <div style={{ fontSize: '3.6rem', fontWeight: 800, fontFamily: "'Noto Sans SC', sans-serif", lineHeight: 1 }} lang="zh">
                        {activeCard.char}
                        {activeCard.variant && <span style={{ fontSize: '1.8rem', color: 'var(--brand-primary)', marginLeft: 10 }}>({activeCard.variant})</span>}
                      </div>
                      <SpeakButton text={activeCard.char} lang="zh-CN" className="btn btn-sm btn-outline" stopPropagation>
                        🔊 {pick('Nghe phát âm', '听发音')}
                      </SpeakButton>
                    </>
                  ) : (
                    <>
                      <div style={{ fontSize: '1.6rem', fontWeight: 800 }}>
                        {activeCard.char} {activeCard.variant ? `(${activeCard.variant})` : ''} · <span style={{ color: 'var(--brand-primary)' }}>{activeCard.pinyin}</span>
                      </div>
                      <div style={{ fontWeight: 800, fontSize: '1.15rem', color: 'var(--brand-secondary)' }}>
                        {pick(`${activeCard.hanViet} — ${activeCard.meaningVi}`, activeCard.meaningZh)}
                      </div>
                      <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.6, maxWidth: 440 }}>
                        💡 {pick(activeCard.mnemonicVi, activeCard.mnemonicZh)}
                      </p>
                      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'center', marginTop: 4 }}>
                        {activeCard.examples.map((ex) => (
                          <button
                            key={ex.word}
                            type="button"
                            className="btn btn-sm btn-outline"
                            onClick={(e) => { e.stopPropagation(); speak(ex.word, 'zh-CN'); }}
                          >
                            {ex.word} ({ex.pinyin}) — {pick(ex.vi, ex.zh)}
                          </button>
                        ))}
                      </div>
                    </>
                  )}
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap' }}>
                  <Button variant="outline" onClick={() => { setCardIdx((i) => (i - 1 + filtered.length) % filtered.length); setFlipped(false); }}>
                    {pick('← Bộ trước', '← 上一个')}
                  </Button>
                  <Button variant={learned.has(activeCard.id) ? 'secondary' : 'primary'} onClick={() => toggleLearned(activeCard.id)}>
                    {learned.has(activeCard.id) ? pick('✓ Đã nhớ', '✓ 已掌握') : pick('Đánh dấu đã nhớ', '标记已掌握')}
                  </Button>
                  <Button variant="outline" onClick={() => { setCardIdx((i) => (i + 1) % filtered.length); setFlipped(false); }}>
                    {pick('Bộ tiếp →', '下一个 →')}
                  </Button>
                </div>
              </>
            )}
          </div>
        )}

        {/* Mode 3: Illustrated Radical Quiz */}
        {mode === 'quiz' && (
          <div className="quiz-arena" style={{ maxWidth: 680, marginInline: 'auto' }}>
            {!currentQ ? (
              <div style={{ textAlign: 'center', padding: '24px 0' }}>
                <h2 style={{ fontSize: '1.8rem' }}>{pick('Hoàn thành Quiz Bộ Thủ!', '部首测验完成！')}</h2>
                <p style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--brand-primary)', margin: '12px 0' }}>
                  {pick(`Điểm số: ${qScore} / ${questions.length}`, `得分：${qScore} / ${questions.length}`)}
                </p>
                <Button onClick={restartQuiz}>{pick('Làm đề mới', '再来一局')}</Button>
              </div>
            ) : (
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
                  <Badge variant="rose">{pick(`Câu ${qIdx + 1} / ${questions.length}`, `第 ${qIdx + 1} / ${questions.length} 题`)}</Badge>
                  <Badge variant="jade">{pick(`Điểm: ${qScore}`, `得分：${qScore}`)}</Badge>
                </div>

                {currentQ.type === 'meaning' ? (
                  <div style={{ textAlign: 'center', display: 'grid', justifyItems: 'center', gap: 10, marginBottom: 18 }}>
                    <p style={{ fontWeight: 700, color: 'var(--text-secondary)' }}>
                      {pick('Nhìn hình minh họa & bộ thủ này — ý nghĩa của nó là gì?', '看图猜部首：这个部首表示什么意思？')}
                    </p>
                    <RadicalIllustration visualKey={currentQ.radical.visualKey} group={currentQ.radical.group} size={96} label={currentQ.radical.char} />
                    <div style={{ fontSize: '2.8rem', fontWeight: 800, lineHeight: 1 }} lang="zh">
                      {currentQ.radical.char} {currentQ.radical.variant && <small style={{ fontSize: '1.4rem', color: 'var(--brand-primary)' }}>({currentQ.radical.variant})</small>}
                    </div>
                  </div>
                ) : (
                  <div style={{ textAlign: 'center', display: 'grid', justifyItems: 'center', gap: 8, marginBottom: 18 }}>
                    <p style={{ fontWeight: 700, color: 'var(--text-secondary)' }}>
                      {pick('Chữ Hán sau đây thuộc hoặc chứa bộ thủ nào?', '下面这个汉字包含哪个核心部首？')}
                    </p>
                    <div style={{ fontSize: '3.2rem', fontWeight: 800 }} lang="zh">{currentQ.example.word}</div>
                    <div style={{ color: 'var(--brand-primary)', fontWeight: 700 }}>
                      {currentQ.example.pinyin} — {pick(currentQ.example.vi, currentQ.example.zh)}
                    </div>
                  </div>
                )}

                <div className="quiz-options-grid">
                  {currentQ.options.map((opt, idx) => {
                    let cls = 'quiz-opt-btn';
                    if (chosen !== null) {
                      if (idx === currentQ.correctIdx) cls += ' correct';
                      else if (idx === chosen) cls += ' wrong';
                    }
                    return (
                      <button key={opt.id} type="button" className={cls} disabled={chosen !== null} onClick={() => handleQuizPick(idx)}>
                        {currentQ.type === 'meaning'
                          ? `${String.fromCharCode(65 + idx)}. ${pick(`${opt.hanViet} — ${opt.meaningVi}`, `${opt.meaningZh} (${opt.pinyin})`)}`
                          : `${String.fromCharCode(65 + idx)}. ${opt.char}${opt.variant ? ` (${opt.variant})` : ''} — ${pick(opt.meaningVi, opt.meaningZh)}`}
                      </button>
                    );
                  })}
                </div>

                {chosen !== null && (
                  <div style={{ marginTop: 18, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
                    <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', flex: 1 }}>
                      💡 {pick(currentQ.radical.mnemonicVi, currentQ.radical.mnemonicZh)}
                    </span>
                    <Button size="sm" onClick={() => { setChosen(null); setQIdx((i) => i + 1); }}>
                      {qIdx + 1 === questions.length ? pick('Xem kết quả', '查看结果') : pick('Câu tiếp →', '下一题 →')}
                    </Button>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
