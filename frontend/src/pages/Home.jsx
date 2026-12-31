import { lazy, Suspense, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import SpotlightCard from '../components/home/SpotlightCard';
import DailyMissionsWidget from '../components/home/DailyMissionsWidget';
import { SceneIllustration } from '../components/common/SceneIllustration';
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
import { topicStats, cleanTopicName } from '../utils/topics';

function BubbleIcon({ d, fill }) {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d={d} fill={fill} stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round" /></svg>
  );
}

const SAYINGS = [
  ['今天学五个词就够了，别卷啦！', 'Hôm nay học 5 từ thôi, đừng áp lực nha!'],
  ['妈妈说我是最乖的辣椒：Nin 姐姐超级可爱！', 'Mẹ Nin cute bảo mình là quả ớt ngoan nhất đó!'],
  ['声调读错没关系，别把“买”喊成“卖”就行。', 'Đọc lệch thanh không sao, đừng mua thành bán là được.'],
  ['学累了去小园浇浇水，植物比你还会摸鱼。', 'Mỏi mắt ghé vườn tưới cây đi, cây chờ khát rồi kìa.'],
  ['背单词就像吃粉，热乎着记才香！', 'Học từ vựng giống ăn phở vậy, nóng hổi mới dễ vào!'],
  ['听不清可以点 0.75x，慢点来不丢人。', 'Nghe chưa rõ cứ bấm 0.75x chậm lại, có gì ngại đâu.'],
  ['Ni Ni 是 Nin 姐姐生的，聪明又漂亮不是吹的。', 'Chị đẹp Nin cute tạo ra mình, bảo sao mình ngoan ghê!'],
  ['刚学的词不用，明天它就会悄悄搬家。', 'Từ mới học mà không ôn, mai nó dọn nhà đi mất đó.'],
  ['打卡断了没关系，重新点亮也是一条好汉！', 'Đứt streak chút xíu không sao, học lại vẫn là siêu nhân!'],
  ['“好辣”不是骂你，是在夸你越学越辣。', 'Cay quá không phải chê đâu, là khen bạn càng học càng giỏi!'],
  ['今天不想学？那点我一下听个响也行。', 'Lười học hả? Vậy bấm vào mình nghe kêu bíp cho vui.'],
  ['喝口水、伸个懒腰，再刷一轮闪卡！', 'Uống ngụm nước, vươn vai cái rồi lật thêm vài thẻ nhé!'],
  ['越南语六个声调，中文四个声调，加起来刚好凑十全十美！', 'Tiếng Việt 6 dấu + tiếng Trung 4 thanh = 10 điểm hoàn hảo!'],
  ['你好，我是 Ni Ni！点我换一句冷笑话。', 'Chào bạn, mình là Ni Ni! Bấm vào mình đổi câu mới nha.']
];

function NiNiSays({ index }) {
  return (
    <div className="nini-says" role="status" aria-live="polite" key={index}>
      <span lang="zh">{SAYINGS[index][0]}</span>
      <span>{SAYINGS[index][1]}</span>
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
  { to: '/vocabulary', variant: 'vocab', titleVi: 'Từ vựng', titleZh: '词汇', subVi: 'Theo chủ đề', subZh: '主题词库' },
  { to: '/grammar', variant: 'grammar', titleVi: 'Ngữ pháp', titleZh: '语法', subVi: 'Theo cấp độ', subZh: '分级句型' },
  { to: '/practice', variant: 'practice', titleVi: 'Luyện tập', titleZh: '练习', subVi: 'Quiz · Nghe · Game', subZh: '测验 · 听力 · 战机' },
  { to: '/progress', variant: 'journal', titleVi: 'Nhật ký', titleZh: '学习日志', subVi: 'Tiến độ & lỗi sai', subZh: '进度与错题' }
];

export default function Home() {
  const { items } = useVocabulary();
  const { learned } = useProgress();
  const { isLearningZh, pick } = useLanguage();
  const { openLessons, openPlacement } = useUI();
  const { isLoggedIn, user } = useAuth();
  const [sayingIdx, setSayingIdx] = useState(0);
  useDocumentTitle('Vietninie 越学越辣');

  useEffect(() => {
    const id = setInterval(() => setSayingIdx((n) => (n + 1) % SAYINGS.length), 6500);
    return () => clearInterval(id);
  }, [sayingIdx]);

  const pokeNiNi = () => {
    setSayingIdx((prev) => {
      if (SAYINGS.length <= 1) return 0;
      let next = prev;
      while (next === prev) next = Math.floor(Math.random() * SAYINGS.length);
      return next;
    });
  };

  const userCefr = getUserCefrLevel();
  const stats = topicStats(getTopics(), items, learned);
  const current =
    stats.find((s) => s.done > 0 && s.done < s.total) ||
    stats.find((s) => s.done < s.total && (s.topic.cefr || '').toUpperCase() === userCefr) ||
    stats.find((s) => s.done < s.total) ||
    stats[0];
  const name = isLoggedIn ? user.display_name || user.username : '';

  return (
    <div className="home-wrap container">
      <section className="home-top">
        <div className="home-top-main">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
            <p className="home-hello" style={{ margin: 0 }}>{pick(`Chào ${name || 'bạn'}!`, `你好，${name || '朋友'}！`)}</p>
            <button
              type="button"
              className="home-level-chip"
              onClick={openPlacement}
              title={pick('Bấm để làm bài kiểm tra trình độ', '点击进行水平定级测试')}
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
          <Mascot3D className="home-mascot" zoom={7.6} onPoke={pokeNiNi} />
          <span className="stage-chip stage-chip-a"><BubbleIcon d="M12 2c1 3.5 5 5.5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-6 1-9Z" fill="#F97316" />{pick('Giữ streak mỗi ngày', '保持每日打卡')}</span>
          <span className="stage-chip stage-chip-b"><BubbleIcon d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9L12 3Z" fill="#FFC83D" />{pick('Nhận XP khi học', '学习赚取 XP')}</span>
          <span className="stage-chip stage-chip-c"><BubbleIcon d="M12 15a6 6 0 1 0 0-12 6 6 0 0 0 0 12Zm-3 2-1.5 5 4.5-2.5 4.5 2.5L15 17" fill="#D7261E" />{pick('Mở huy hiệu mới', '解锁新徽章')}</span>
          <NiNiSays index={sayingIdx} />
          <p className="stage-hint">{pick('Chạm vào Ni Ni thử xem', '点点 Ni Ni 试试')}</p>
        </div>
      </section>

      <DailyMissionsWidget />

      <div className="home-discover-grid">
        <div className="home-discover-left">
          <QuickSearch />
          <Link to="/radicals" className="card radicals-feature-banner">
            <SceneIllustration variant="radicals" height={64} className="radicals-banner-art" />
            <div style={{ flex: '1 1 180px' }}>
              <strong style={{ display: 'block', fontSize: '1.02rem' }}>
                {pick('50 Bộ thủ chữ Hán', '50 个汉字部首')}
              </strong>
              <small style={{ color: 'var(--text-muted)' }}>
                {pick('Chiết tự, hình minh họa & Quiz', '象形图解与小测验')}
              </small>
            </div>
            <span className="btn btn-sm btn-outline">→</span>
          </Link>
        </div>

        <section className="home-section">
          <h2>{pick('Từ của ngày', '每日一词')}</h2>
          <SpotlightCard items={items} />
        </section>
      </div>

      <section className="home-section home-zones">
        <h2>{pick('Lối tắt', '快速入口')}</h2>
        <div className="zone-grid">
          {ZONES.map((z) => (
            <Link key={z.to} to={z.to} className="card zone-card zone-card-visual">
              <SceneIllustration variant={z.variant} height={82} />
              <div className="zone-card-body">
                <strong>{pick(z.titleVi, z.titleZh)}</strong>
                <small>{pick(z.subVi, z.subZh)}</small>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <Faq />
    </div>
  );
}
