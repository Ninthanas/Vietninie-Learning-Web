import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import Button from '../components/common/Button';
import { SceneIllustration } from '../components/common/SceneIllustration';
import GrammarChecker from '../components/practice/GrammarChecker';
import AiConversation from '../components/practice/AiConversation';
import PronunciationPractice from '../components/practice/PronunciationPractice';
import { useLanguage } from '../hooks/useLanguage';
import { useProgress } from '../hooks/useProgress';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

const MODES = [
  { to: '/quiz', variant: 'quiz', titleVi: 'Quiz', titleZh: '互动测验', textVi: 'Trắc nghiệm từ và câu.', textZh: '词汇与例句选择。' },
  { to: '/listening', variant: 'listening', titleVi: 'Luyện nghe', titleZh: '听力练习', textVi: 'Nghe chậm 0.75x & transcript.', textZh: '支持慢速精听与原文。' },
  { to: '/conversation', variant: 'conversation', titleVi: 'Hội thoại mẫu', titleZh: '情景对话', textVi: '17 tình huống song ngữ.', textZh: '17 大双语生活场景。' },
  { to: '/arcade', variant: 'arcade', titleVi: 'Bắn từ', titleZh: '词汇战机', textVi: 'Ôn nhanh từ đã học.', textZh: '射击巩固已学词汇。' }
];

export default function Practice() {
  const { review } = useProgress();
  const { pick } = useLanguage();
  const [params, setParams] = useSearchParams();
  const initialTab = ['overview', 'grammar-check', 'ai-chat', 'pronunciation'].includes(params.get('tab')) ? params.get('tab') : 'overview';
  const [tab, setTab] = useState(initialTab);
  useDocumentTitle('Vietninie • ' + pick('Luyện tập', '练习'));

  const switchTab = (next) => {
    setTab(next);
    setParams(next === 'overview' ? {} : { tab: next }, { replace: true });
  };

  return (
    <section className="section-block">
      <div className="container">
        <div className="page-head">
          <h1 className="page-title">{pick('Luyện tập', '练习')}</h1>
        </div>

        <div className="status-pills" role="tablist" style={{ marginBottom: 20 }}>
          <button type="button" role="tab" aria-selected={tab === 'overview'} className={`status-pill ${tab === 'overview' ? 'active' : ''}`} onClick={() => switchTab('overview')}>
            {pick('Tất cả', '全部')}
          </button>
          <button type="button" role="tab" aria-selected={tab === 'grammar-check'} className={`status-pill ${tab === 'grammar-check' ? 'active' : ''}`} onClick={() => switchTab('grammar-check')}>
            {pick('Sửa câu', '句子纠错')}
          </button>
          <button type="button" role="tab" aria-selected={tab === 'ai-chat'} className={`status-pill ${tab === 'ai-chat' ? 'active' : ''}`} onClick={() => switchTab('ai-chat')}>
            {pick('Hội thoại AI', '情景对话')}
          </button>
          <button type="button" role="tab" aria-selected={tab === 'pronunciation'} className={`status-pill ${tab === 'pronunciation' ? 'active' : ''}`} onClick={() => switchTab('pronunciation')}>
            {pick('Phát âm', '发音跟读')}
          </button>
        </div>

        {tab === 'grammar-check' ? (
          <GrammarChecker />
        ) : tab === 'ai-chat' ? (
          <AiConversation />
        ) : tab === 'pronunciation' ? (
          <PronunciationPractice />
        ) : (
          <>
            <div className="card practice-slim-bar">
              <strong>
                {review.size
                  ? pick(`${review.size} từ đến hạn ôn tập`, `${review.size} 个待复习词汇`)
                  : pick('Ôn lại từ đã học', '复习已学词汇')}
              </strong>
              <Button size="sm" to="/vocabulary?status=review&mode=flashcard">
                {pick('Ôn ngay →', '开始复习 →')}
              </Button>
            </div>

            <div className="practice-featured-grid">
              <button type="button" className="card practice-featured-card" onClick={() => switchTab('ai-chat')}>
                <SceneIllustration variant="ai-chat" height={96} className="practice-featured-art" />
                <div className="practice-featured-body">
                  <div className="practice-clean-head">
                    <h3>{pick('Hội thoại AI', 'AI 情景对话')}</h3>
                    <span className="cta-arrow">→</span>
                  </div>
                  <p>{pick('Tập nói chuyện theo 6 tình huống đời thường.', '在点餐、问路等 6 个场景里自然对话。')}</p>
                </div>
              </button>

              <button type="button" className="card practice-featured-card" onClick={() => switchTab('grammar-check')}>
                <SceneIllustration variant="grammar-check" height={96} className="practice-featured-art" />
                <div className="practice-featured-body">
                  <div className="practice-clean-head">
                    <h3>{pick('Sửa câu AI', '句子纠错')}</h3>
                    <span className="cta-arrow">→</span>
                  </div>
                  <p>{pick('Dán câu của bạn để soát lỗi và sửa tự nhiên hơn.', '检查语序与用词搭配，给出地道改法。')}</p>
                </div>
              </button>
            </div>

            <div className="practice-drills-head">
              <h2>{pick('Bài tập nhanh', '日常训练')}</h2>
            </div>

            <div className="practice-grid practice-grid-compact">
              <button type="button" className="card practice-card-clean" onClick={() => switchTab('pronunciation')}>
                <SceneIllustration variant="pronunciation" height={72} />
                <div className="practice-card-body">
                  <div className="practice-clean-head">
                    <h3>{pick('Phát âm', '发音跟读')}</h3>
                    <span className="cta-arrow">→</span>
                  </div>
                  <p>{pick('Nghe mẫu và ghi âm đối chiếu.', '听示范并跟读对比。')}</p>
                </div>
              </button>

              <Link to="/quiz?mode=fill_blank" className="card practice-card-clean">
                <SceneIllustration variant="vocab" height={72} />
                <div className="practice-card-body">
                  <div className="practice-clean-head">
                    <h3>{pick('Ôn từ sai', '错词复习')}</h3>
                    <span className="cta-arrow">→</span>
                  </div>
                  <p>{pick('Ưu tiên các từ bạn hay nhầm.', '优先巩固易错词汇。')}</p>
                </div>
              </Link>

              {MODES.map((m) => (
                <Link key={m.to} to={m.to} className="card practice-card-clean">
                  <SceneIllustration variant={m.variant} height={72} />
                  <div className="practice-card-body">
                    <div className="practice-clean-head">
                      <h3>{pick(m.titleVi, m.titleZh)}</h3>
                      <span className="cta-arrow">→</span>
                    </div>
                    <p>{pick(m.textVi, m.textZh)}</p>
                  </div>
                </Link>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
