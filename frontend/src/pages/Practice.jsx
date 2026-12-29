import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import Button from '../components/common/Button';
import GrammarChecker from '../components/practice/GrammarChecker';
import AiConversation from '../components/practice/AiConversation';
import PronunciationPractice from '../components/practice/PronunciationPractice';
import { useLanguage } from '../hooks/useLanguage';
import { useProgress } from '../hooks/useProgress';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

const MODES = [
  {
    to: '/quiz',
    zh: '测',
    titleVi: 'Quiz',
    titleZh: '互动测验',
    textVi: 'Chọn đáp án đúng cho từ và câu. Chọn chủ đề hoặc cấp độ trước khi vào.',
    textZh: '根据词汇或例句选择正确答案，支持按主题与等级练习。',
    metaVi: '5–10 phút',
    metaZh: '5–10 分钟'
  },
  {
    to: '/listening',
    zh: '听',
    titleVi: 'Luyện nghe',
    titleZh: '听力练习',
    textVi: 'Nghe một đoạn rồi trả lời câu hỏi. Có thể nghe lại.',
    textZh: '收听越南语/中文片段并回答问题，支持反复播放。',
    metaVi: '3–5 phút',
    metaZh: '3–5 分钟'
  },
  {
    to: '/conversation',
    zh: '话',
    titleVi: 'Hội thoại mẫu',
    titleZh: '情景例句',
    textVi: 'Xem các tình huống giao tiếp mẫu kèm phát âm từng câu.',
    textZh: '查看点餐、问路、工作等经典双语对话并跟读。',
    metaVi: '5–8 phút',
    metaZh: '5–8 分钟'
  }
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
          <div>
            <h1 className="page-title">{pick('Luyện tập', '练习中心')}</h1>
            <p className="page-sub">
              {pick('Chọn một kiểu luyện tập để củng cố từ vựng và phản xạ.', '选择适合你的练习：纠错、情景对话、测验或复习生词。')}
            </p>
          </div>
        </div>

        <div className="status-pills" role="tablist" style={{ marginBottom: 22 }}>
          <button type="button" role="tab" aria-selected={tab === 'overview'} className={`status-pill ${tab === 'overview' ? 'active' : ''}`} onClick={() => switchTab('overview')}>
            {pick('Tổng quan luyện tập', '综合练习')}
          </button>
          <button type="button" role="tab" aria-selected={tab === 'grammar-check'} className={`status-pill ${tab === 'grammar-check' ? 'active' : ''}`} onClick={() => switchTab('grammar-check')}>
            {pick('Sửa câu AI', '句子纠错 (AI)')}
          </button>
          <button type="button" role="tab" aria-selected={tab === 'ai-chat'} className={`status-pill ${tab === 'ai-chat' ? 'active' : ''}`} onClick={() => switchTab('ai-chat')}>
            {pick('Hội thoại AI', 'AI 情景对话')}
          </button>
          <button type="button" role="tab" aria-selected={tab === 'pronunciation'} className={`status-pill ${tab === 'pronunciation' ? 'active' : ''}`} onClick={() => switchTab('pronunciation')}>
            {pick('Luyện phát âm', '发音跟读')}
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
            <div className="card practice-hero">
              <div>
                <span className="practice-eyebrow">{pick('GỢI Ý CHO BẠN', '为你推荐')}</span>
                <h2>
                  {review.size
                    ? pick(`Ôn ${review.size} từ sắp quên`, `复习 ${review.size} 个待巩固词汇`)
                    : pick('Ôn lại từ đã học', '复习已学词汇')}
                </h2>
                <p>{pick('Ưu tiên các từ bạn hay làm sai và từ đến hạn ôn tập (SRS).', '优先复习高频错词与到期记忆词汇 (SRS)。')}</p>
              </div>
              <Button to="/vocabulary?status=review&mode=flashcard" className="practice-cta">
                {pick('Ôn ngay', '立即复习')}
              </Button>
            </div>

            <div className="practice-grid" style={{ marginBottom: 22, gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 250px), 1fr))' }}>
              <button type="button" className="card practice-card" style={{ textAlign: 'left', cursor: 'pointer', font: 'inherit' }} onClick={() => switchTab('grammar-check')}>
                <span className="zone-char" lang="zh" aria-hidden="true">改</span>
                <h3>{pick('Kiểm tra ngữ pháp AI', 'AI 句子纠错')}</h3>
                <p>{pick('Nhập câu tiếng Việt để nhận sửa lỗi, giải thích ngắn gọn và ví dụ tự nhiên.', '输入越南语句子，快速检查语序、搭配并查看简明中文解释。')}</p>
                <small>{pick('Có thể lưu lỗi sai', '支持收藏错题')}</small>
                <span className="btn btn-primary practice-start">{pick('Thử ngay', '开始检查')}</span>
              </button>

              <button type="button" className="card practice-card" style={{ textAlign: 'left', cursor: 'pointer', font: 'inherit' }} onClick={() => switchTab('ai-chat')}>
                <span className="zone-char" lang="zh" aria-hidden="true">聊</span>
                <h3>{pick('Luyện hội thoại AI', 'AI 情景对话')}</h3>
                <p>{pick('Đóng vai gọi món, mua sắm, hỏi đường, trò chuyện và nhận góp ý nhẹ nhàng.', '模拟点餐、购物、问路等真实对话，在交流中自然提升。')}</p>
                <small>{pick('6 tình huống đời sống', '6 个实用场景')}</small>
                <span className="btn btn-primary practice-start">{pick('Vào hội thoại', '开始对话')}</span>
              </button>

              <button type="button" className="card practice-card" style={{ textAlign: 'left', cursor: 'pointer', font: 'inherit' }} onClick={() => switchTab('pronunciation')}>
                <span className="zone-char" lang="zh" aria-hidden="true">读</span>
                <h3>{pick('Luyện phát âm cơ bản', '基础发音跟读')}</h3>
                <p>{pick('Nghe mẫu, ghi âm đọc lại và đối chiếu từ & thanh điệu ngay trên trình duyệt.', '听示范发音并录音跟读，对照识别结果练习语调。')}</p>
                <small>{pick('Công cụ tham khảo cơ bản', '浏览器基础识别')}</small>
                <span className="btn btn-outline practice-start">{pick('Thử đọc ngay', '开始跟读')}</span>
              </button>

              <Link to="/quiz?mode=fill_blank" className="card practice-card">
                <span className="zone-char" lang="zh" aria-hidden="true">词</span>
                <h3>{pick('Ôn từ thông minh', '智能词汇复习')}</h3>
                <p>{pick('Trắc nghiệm, điền từ vào chỗ trống và ưu tiên các từ bạn hay sai.', '结合选择题、选词填空与错词优先复习，记得更牢。')}</p>
                <small>{pick('Ưu tiên từ hay sai', '错词优先')}</small>
                <span className="btn btn-outline practice-start">{pick('Luyện ngay', '开始练习')}</span>
              </Link>
            </div>

            <div className="practice-grid">
              {MODES.map((m) => (
                <Link key={m.to} to={m.to} className="card practice-card">
                  <span className="zone-char" lang="zh" aria-hidden="true">{m.zh}</span>
                  <h3>{pick(m.titleVi, m.titleZh)}</h3>
                  <p>{pick(m.textVi, m.textZh)}</p>
                  <small>{pick(m.metaVi, m.metaZh)}</small>
                  <span className="btn btn-outline practice-start">{pick('Bắt đầu', '开始练习')}</span>
                </Link>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
