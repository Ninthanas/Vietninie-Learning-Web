import { lazy, Suspense, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import SpotlightCard from '../components/home/SpotlightCard';
import Faq from '../components/home/Faq';
import { LogoMark } from '../components/mascot/Logo';

const Mascot3D = lazy(() => import('../components/mascot/Mascot3D'));
import Button from '../components/common/Button';
import { useVocabulary } from '../hooks/useVocabulary';
import { useProgress } from '../hooks/useProgress';
import { useLanguage } from '../hooks/useLanguage';
import { useUI } from '../hooks/useUI';
import { useAuth } from '../hooks/useAuth';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { getTopics } from '../services/dataService';
import { getUserCefrLevel } from '../services/storage';
import { getSavedMistakes, subscribeMistakes } from '../services/aiFeatures';
import { topicStats, cleanTopicName } from '../utils/topics';

function BubbleIcon({ d, fill }) {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d={d} fill={fill} stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round" /></svg>
  );
}

const SAYINGS = [
  ['今天学十分钟吧！', 'Hôm nay mình học 10 phút nhé!'],
  ['你好，我是 Ni Ni！', 'Chào bạn, mình là Ni Ni!'],
  ['每天一点点，进步大大！', 'Mỗi ngày một chút, tiến bộ thật nhiều!'],
  ['加油！你可以的！', 'Cố lên! Bạn làm được mà!']
];

/** The 3D mascot loads after the page is interactive; until then (or on data-saver) a flat Ni Ni face is shown. */
function MascotStage() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (navigator.connection?.saveData) return undefined;
    const run = () => setReady(true);
    const id = 'requestIdleCallback' in window ? window.requestIdleCallback(run, { timeout: 1500 }) : setTimeout(run, 400);
    return () => ('cancelIdleCallback' in window ? window.cancelIdleCallback(id) : clearTimeout(id));
  }, []);
  const flat = <div className="home-mascot home-mascot-flat"><LogoMark size={190} /></div>;
  return ready ? <Suspense fallback={flat}><MascotStage /></Suspense> : flat;
}

function NiNiSays() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((n) => (n + 1) % SAYINGS.length), 6000);
    return () => clearInterval(id);
  }, []);
  return (
    <div className="nini-says" role="status" aria-live="polite" key={i}>
      <span lang="zh">{SAYINGS[i][0]}</span>
      <span>{SAYINGS[i][1]}</span>
    </div>
  );
}

function QuickSearch() {
  const navigate = useNavigate();
  const { isLearningZh, pick } = useLanguage();
  const [q, setQ] = useState('');
  const samples = isLearningZh ? ['你好', '学习', '谢谢'] : ['xin chào', 'cảm ơn', 'tạm biệt'];
  const go = (text) => {
    const v = (text ?? q).trim();
    if (v) navigate(`/vocabulary?q=${encodeURIComponent(v)}`);
  };
  return (
    <section className="home-section">
      <h2>{isLearningZh ? 'Tra chữ Hán, từ tiếng Trung' : '快速查词'}</h2>
      <form className="quick-search" onSubmit={(e) => { e.preventDefault(); go(); }}>
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={isLearningZh ? 'Gõ chữ Hán, pinyin hoặc tiếng Việt...' : '输入越南语或中文词汇...'}
          aria-label={pick('Tra từ', '查词')}
        />
        <button type="submit" className="btn btn-primary">{pick('Tra từ', '查词')}</button>
      </form>
      <div className="quick-samples">
        <span>{pick('Thử:', '试试：')}</span>
        {samples.map((s) => <button key={s} type="button" lang={isLearningZh ? 'zh' : 'vi'} onClick={() => go(s)}>{s}</button>)}
      </div>
    </section>
  );
}

const ZONES = [
  { to: '/vocabulary', zh: '词', titleVi: 'Từ vựng', titleZh: '词汇', subVi: 'Học theo chủ đề', subZh: '按主题记忆词汇' },
  { to: '/grammar', zh: '语', titleVi: 'Ngữ pháp', titleZh: '语法', subVi: 'Theo cấp độ', subZh: '实用句型与例句' },
  { to: '/practice', zh: '练', titleVi: 'Luyện tập', titleZh: '练习', subVi: 'Quiz · Nghe · Hội thoại', subZh: '测验 · 听力 · 对话' },
  { to: '/progress', zh: '学', titleVi: 'Học tập', titleZh: '我的学习', subVi: 'Tiến độ & từ đã lưu', subZh: '进度追踪与错题巩固' }
];

export default function Home() {
  const { items } = useVocabulary();
  const { learned, review, mistakeCounts } = useProgress();
  const { isLearningZh, pick } = useLanguage();
  const { openLessons, openPlacement } = useUI();
  const { isLoggedIn, user } = useAuth();
  const [savedMistakes, setSavedMistakes] = useState(() => getSavedMistakes());
  useEffect(() => subscribeMistakes(() => setSavedMistakes(getSavedMistakes())), []);
  useDocumentTitle('Vietninie 越学越辣');

  const userCefr = getUserCefrLevel();
  const stats = topicStats(getTopics(), items, learned);
  const current =
    stats.find((s) => s.done > 0 && s.done < s.total) ||
    stats.find((s) => s.done < s.total && (s.topic.cefr || '').toUpperCase() === userCefr) ||
    stats.find((s) => s.done < s.total) ||
    stats[0];
  const name = isLoggedIn ? user.display_name || user.username : '';
  const weakCount = Object.values(mistakeCounts || {}).filter((n) => n > 0).length;

  const tasks = [
    {
      to: '/vocabulary?status=review&mode=flashcard',
      title: review.size
        ? pick(`Ôn ${review.size} từ cần ôn`, `复习 ${review.size} 个待巩固词汇`)
        : pick('Ôn lại từ đã học', '复习已学词汇'),
      meta: weakCount > 0
        ? pick(`Có ${weakCount} từ hay nhầm`, `含 ${weakCount} 个高频错词`)
        : pick('Lặp lại ngắt quãng', '间隔重复'),
      done: review.size === 0 && learned.size > 0
    },
    {
      to: savedMistakes.length > 0 ? '/progress' : '/practice?tab=grammar-check',
      title: savedMistakes.length > 0
        ? pick(`Ôn ${savedMistakes.length} lỗi ngữ pháp`, `巩固 ${savedMistakes.length} 道语法错题`)
        : pick('Sửa câu & ngữ pháp AI', 'AI 句子纠错与造句'),
      meta: savedMistakes.length > 0
        ? pick('Từ sổ tay lỗi sai', '来自我的错题本')
        : pick('3 phút luyện tập', '3 分钟练习')
    },
    {
      to: '/practice?tab=pronunciation',
      title: pick('Luyện hội thoại & phát âm', 'AI 情景对话与跟读'),
      meta: pick('5 phút phản xạ', '5 分钟开口练习')
    }
  ];

  return (
    <div className="home-wrap container">
      <section className="home-top">
        <div className="home-top-main">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
            <p className="home-hello" style={{ margin: 0 }}>{pick(`Chào ${name || 'bạn'}!`, `你好，${name || '朋友'}！`)}</p>
            <button
              type="button"
              onClick={openPlacement}
              title={pick('Bấm để làm bài kiểm tra trình độ', '点击进行水平定级测试')}
              style={{
                border: '1px solid var(--border-strong)',
                background: 'var(--brand-primary-soft)',
                color: 'var(--brand-primary)',
                borderRadius: 999,
                padding: '2px 10px',
                fontSize: '0.78rem',
                fontWeight: 800,
                cursor: 'pointer'
              }}
            >
              {pick(`Trình độ: ${userCefr}`, `当前水平：${userCefr}`)}
            </button>
          </div>
          <h1 className="home-title">{pick('Hôm nay học gì nào?', '今天学什么好呢？')}</h1>

          {current && (
            <div className="card continue-card">
              <div className="continue-meta">
                <span>{learned.size ? pick('HỌC TIẾP', '继续学习') : pick('BẮT ĐẦU', '开始学习')} · {isLearningZh ? current.topic.level : current.topic.cefr}</span>
                <span>{current.done}/{current.total} {pick('từ', '词')}</span>
              </div>
              <h2 className="continue-name">{cleanTopicName(isLearningZh ? current.topic.vi : current.topic.zh)}</h2>
              {current.samples.length > 0 && (
                <div className="continue-words" aria-hidden="true">
                  {current.samples.map((w) => <span key={w}>{w}</span>)}
                </div>
              )}
              <div className="progress-bar" role="progressbar" aria-label={pick('Tiến độ chủ đề', '主题进度')} aria-valuemin={0} aria-valuemax={100} aria-valuenow={current.pct}>
                <div style={{ width: `${current.pct}%` }} />
              </div>
              <div className="continue-actions">
                <Button to={`/vocabulary?topic=${current.topic.key}`} className="continue-btn">{pick('Học tiếp', '继续学习')}</Button>
                <Button variant="outline" onClick={openLessons}>{pick('Khoá học 4 bước', '4步课程')}</Button>
              </div>
            </div>
          )}
        </div>

        <div className="home-stage" aria-label="Ni Ni">
          <div className="home-stage-glow" aria-hidden="true" />
          <Mascot3D className="home-mascot" zoom={7.6} />
          <span className="stage-chip stage-chip-a"><BubbleIcon d="M12 2c1 3.5 5 5.5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-6 1-9Z" fill="#F97316" />{pick('Giữ streak mỗi ngày', '保持每日打卡')}</span>
          <span className="stage-chip stage-chip-b"><BubbleIcon d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9L12 3Z" fill="#FFC83D" />{pick('Nhận XP khi học', '学习赚取 XP')}</span>
          <span className="stage-chip stage-chip-c"><BubbleIcon d="M12 15a6 6 0 1 0 0-12 6 6 0 0 0 0 12Zm-3 2-1.5 5 4.5-2.5 4.5 2.5L15 17" fill="#D7261E" />{pick('Mở huy hiệu mới', '解锁新徽章')}</span>
          <NiNiSays />
          <p className="stage-hint">{pick('Bấm vào Ni Ni để chào bạn', '点击 Ni Ni 打个招呼')}</p>
        </div>
      </section>

      <section className="home-section">
        <h2>{pick('Nhiệm vụ hôm nay', '今日任务')}</h2>
        <div className="task-grid">
          {tasks.map((t) => (
            <Link key={t.title} to={t.to} className="card task-card">
              <span className={`task-dot ${t.done ? 'done' : ''}`} aria-hidden="true">
                {t.done && <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12 5 5L20 7" /></svg>}
              </span>
              <span><strong>{t.title}</strong><small>{t.meta}</small></span>
            </Link>
          ))}
        </div>
      </section>

      <div className="home-discover-grid">
        <QuickSearch />

        <section className="home-section">
          <h2>{pick('Từ của ngày', '每日一词')}</h2>
          <SpotlightCard items={items} />
        </section>
      </div>

      <section className="home-section home-zones">
        <h2>{pick('Khám phá', '探索更多')}</h2>
        <div className="zone-grid">
          {ZONES.map((z) => (
            <Link key={z.to} to={z.to} className="card zone-card">
              <span className="zone-char" lang="zh" aria-hidden="true">{z.zh}</span>
              <strong>{pick(z.titleVi, z.titleZh)}</strong>
              <small>{pick(z.subVi, z.subZh)}</small>
            </Link>
          ))}
        </div>
        <Link
          to="/radicals"
          className="card"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 14,
            padding: '16px 22px',
            textDecoration: 'none',
            color: 'var(--text-primary)',
            flexWrap: 'wrap'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <span className="zone-char" lang="zh" aria-hidden="true" style={{ fontSize: '2rem' }}>部</span>
            <div>
              <strong style={{ display: 'block', fontSize: '1.08rem' }}>
                {pick('50 Bộ thủ chữ Hán minh họa', '50 个汉字偏旁部首图解')}
              </strong>
              <small style={{ color: 'var(--text-muted)' }}>
                {pick('Học qua hình ảnh tượng hình, chiết tự HSK, Flashcard & Quiz', '象形插图、拆字记忆、闪卡与小测验')}
              </small>
            </div>
          </div>
          <span className="btn btn-sm btn-outline">{pick('Khám phá →', '去学习 →')}</span>
        </Link>
      </section>
      <Faq />
    </div>
  );
}
