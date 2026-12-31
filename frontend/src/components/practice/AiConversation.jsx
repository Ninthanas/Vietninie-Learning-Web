import { useState } from 'react';
import Button from '../common/Button';
import Badge from '../common/Badge';
import SpeakButton from '../common/SpeakButton';
import { useLanguage } from '../../hooks/useLanguage';
import { getPref } from '../../services/storage';
import { CONVERSATION_TOPICS, sendAiConversationTurn } from '../../services/aiFeatures';

export default function AiConversation() {
  const { pick } = useLanguage();
  const level = getPref('sentruc_user_level', 'A1');

  const [topic, setTopic] = useState(CONVERSATION_TOPICS[0]);
  const [messages, setMessages] = useState(() => [
    {
      role: 'assistant',
      content: CONVERSATION_TOPICS[0].openerVi,
      zh: CONVERSATION_TOPICS[0].openerZh
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const selectTopic = (nextTopic) => {
    setTopic(nextTopic);
    setMessages([
      {
        role: 'assistant',
        content: nextTopic.openerVi,
        zh: nextTopic.openerZh
      }
    ]);
    setInput('');
    setFeedback(null);
  };

  const sendMessage = async (textOverride, finish = false) => {
    const text = (textOverride ?? input).trim();
    if (!finish && (!text || loading)) return;

    const history = messages.map((m) => ({ role: m.role, content: m.content }));
    if (text) {
      setMessages((prev) => [...prev, { role: 'user', content: text }]);
      setInput('');
    }
    setLoading(true);
    try {
      const res = await sendAiConversationTurn({
        topicId: topic.id,
        message: text,
        history,
        level,
        finish
      });
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: res.reply_vi,
          zh: res.reply_zh,
          tip: res.gentle_correction
        }
      ]);
      if (res.feedback_summary) {
        setFeedback(res.feedback_summary);
      }
    } finally {
      setLoading(false);
    }
  };

  const userTurns = messages.filter((m) => m.role === 'user').length;

  return (
    <div style={{ display: 'grid', gap: 20 }}>
      <div className="card" style={{ padding: 20 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
          <div>
            <h2 style={{ fontSize: '1.35rem' }}>{pick('Luyện hội thoại theo tình huống', 'AI 情景对话练习')}</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: 2 }}>
              {pick('Chọn một tình huống và trả lời bằng tiếng Việt như đang trò chuyện thật.', '选择一个日常场景，用越南语回复，AI 伙伴会自然接话并温和提示。')}
            </p>
          </div>
          <Badge variant="indigo">{topic.partnerRoleZh}</Badge>
        </div>

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {CONVERSATION_TOPICS.map((t) => {
            const active = t.id === topic.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => selectTopic(t)}
                className={`status-pill ${active ? 'active' : ''}`}
                style={{ minHeight: 38, padding: '0 14px', fontSize: '0.88rem' }}
              >
                {pick(t.titleVi, t.titleZh)}
              </button>
            );
          })}
        </div>
      </div>

      <div className="card" style={{ padding: 22, display: 'grid', gap: 16 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
          <div>
            <strong>{pick(topic.titleVi, topic.titleZh)}</strong>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{pick(topic.descVi, topic.descZh)}</div>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <Button size="sm" variant="outline" onClick={() => selectTopic(topic)}>
              {pick('Bắt đầu lại', '重新开始')}
            </Button>
            {userTurns > 0 && !feedback && (
              <Button size="sm" onClick={() => sendMessage('', true)} disabled={loading}>
                {pick('Kết thúc & Xem nhận xét', '结束并查看点评')}
              </Button>
            )}
          </div>
        </div>

        <div style={{ display: 'grid', gap: 12, maxHeight: 380, overflowY: 'auto', paddingRight: 4 }}>
          {messages.map((m, i) => {
            const isUser = m.role === 'user';
            return (
              <div key={i} style={{ display: 'grid', justifyItems: isUser ? 'end' : 'start', gap: 6 }}>
                <div
                  style={{
                    maxWidth: '85%',
                    padding: '12px 16px',
                    borderRadius: 16,
                    background: isUser ? 'var(--btn-bg)' : 'var(--bg-primary)',
                    color: isUser ? '#fff' : 'var(--text-primary)',
                    border: isUser ? 'none' : '1px solid var(--border-color)'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap' }}>
                    <span style={{ fontWeight: 700, fontSize: '1rem', flex: '1 1 180px' }}>{m.content}</span>
                    <div className="bilingual-speak-group">
                      <SpeakButton
                        text={m.content}
                        lang="vi-VN"
                        className={isUser ? 'btn btn-sm speak-pill-user' : 'btn btn-sm btn-outline speak-pill-btn'}
                        title={pick('Nghe tiếng Việt', '听越南语')}
                      >
                        🔊 VI
                      </SpeakButton>
                      {!isUser && m.zh && (
                        <SpeakButton
                          text={m.zh}
                          lang="zh-CN"
                          className="btn btn-sm btn-outline speak-pill-btn"
                          title={pick('Nghe tiếng Trung', '听中文')}
                        >
                          🔊 中文
                        </SpeakButton>
                      )}
                    </div>
                  </div>
                  {m.zh && (
                    <div style={{ fontSize: '0.86rem', color: isUser ? 'rgba(255,255,255,0.88)' : 'var(--text-secondary)', marginTop: 4 }}>{m.zh}</div>
                  )}
                </div>

                {m.tip && (
                  <div
                    style={{
                      maxWidth: '85%',
                      padding: '8px 12px',
                      borderRadius: 12,
                      background: 'var(--brand-gold-soft)',
                      color: 'var(--text-primary)',
                      fontSize: '0.84rem',
                      borderLeft: '3px solid var(--game-gold-deep)'
                    }}
                  >
                    {m.tip}
                  </div>
                )}
              </div>
            );
          })}
          {loading && <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>…</div>}
        </div>

        {feedback && (
          <div
            style={{
              padding: '14px 16px',
              borderRadius: 14,
              background: 'var(--brand-secondary-soft)',
              border: '1px solid var(--brand-secondary)'
            }}
          >
            <strong style={{ color: 'var(--brand-secondary)' }}>{pick('Nhận xét buổi luyện tập', '本次对话反馈')}</strong>
            <p style={{ marginTop: 4, fontSize: '0.94rem', lineHeight: 1.6 }}>{feedback}</p>
          </div>
        )}

        {!feedback && (
          <div style={{ display: 'grid', gap: 10 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
              <span>{pick('Gợi ý trả lời:', '参考回复：')}</span>
              <button
                type="button"
                onClick={() => setInput(topic.starterHintVi)}
                style={{
                  border: '1px dashed var(--border-strong)',
                  background: 'var(--bg-primary)',
                  color: 'var(--text-primary)',
                  borderRadius: 999,
                  padding: '4px 12px',
                  fontSize: '0.82rem',
                  cursor: 'pointer'
                }}
              >
                {topic.starterHintVi} ({topic.starterHintZh})
              </button>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage();
              }}
              style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={pick('Nhập câu trả lời bằng tiếng Việt...', '用越南语输入你的回答...')}
                style={{ flex: '1 1 240px', padding: '0 14px' }}
              />
              <Button type="submit" disabled={loading || !input.trim()}>
                {pick('Gửi', '发送')}
              </Button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
