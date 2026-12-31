import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../../hooks/useLanguage';
import { LogoMark } from '../mascot/Logo';
import { getUserCefrLevel } from '../../services/storage';
import { MAX_MESSAGE_CHARS, checkAiHealth, resetChatSession, sendChatMessage } from '../../services/chatApi';
import { playChatOpen, playChatReply, playChatSend } from '../../services/sfx';

/** Floating AI chat button + popup panel. Connects to live Gemini 2.5 Flash w/ smart offline fallback. */
export default function ChatWidget() {
  const { isVi, isLearningZh, nativeLang, pick } = useLanguage();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [slowWait, setSlowWait] = useState(false);
  const [aiStatus, setAiStatus] = useState('checking'); // 'checking' | 'ai' | 'local'
  const endRef = useRef(null);

  useEffect(() => {
    if (open) endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading, open]);

  // Wake up Render / probe live Gemini when chat opens
  useEffect(() => {
    if (!open) return undefined;
    let alive = true;
    checkAiHealth().then((res) => {
      if (!alive) return;
      setAiStatus(res.online && res.configured ? 'ai' : 'local');
    });
    return () => { alive = false; };
  }, [open]);

  // Gentle hint when waking cold remote server
  useEffect(() => {
    if (!loading) {
      setSlowWait(false);
      return undefined;
    }
    const id = setTimeout(() => setSlowWait(true), 3500);
    return () => clearTimeout(id);
  }, [loading]);

  const send = async (overrideText) => {
    const text = (overrideText ?? input).trim();
    if (!text || loading) return;
    playChatSend();
    const history = messages.filter((m) => !m.error).map(({ role, content }) => ({ role, content }));
    setMessages((prev) => [...prev, { role: 'user', content: text }]);
    if (!overrideText) setInput('');
    setLoading(true);
    try {
      const res = await sendChatMessage({
        message: text,
        history,
        language: nativeLang,
        level: getUserCefrLevel(),
        direction: isLearningZh ? 'vi_to_zh' : 'zh_to_vi'
      });
      if (res.source === 'ai') setAiStatus('ai');
      else if (res.source === 'local') setAiStatus('local');
      setMessages((prev) => [...prev, { role: 'assistant', content: res.reply, source: res.source }]);
      playChatReply();
    } catch (e) {
      setMessages((prev) => [...prev, { role: 'assistant', content: e.message, error: true }]);
    } finally {
      setLoading(false);
    }
  };

  const onKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      send();
    }
  };

  const toggleOpen = () => {
    setOpen((v) => {
      if (!v) playChatOpen();
      return !v;
    });
  };

  const statusLabel =
    aiStatus === 'ai'
      ? 'Gemini AI'
      : aiStatus === 'local'
        ? pick('Trợ lý nhanh', '快速模式')
        : pick('Đang nối…', '连接中…');

  return (
    <>
      {open && (
        <section className="chat-panel" role="dialog" aria-label="AI chat">
          <header className="chat-header">
            <span className="chat-title">
              <LogoMark size={32} />
              <span className="chat-title-stack">
                <strong>{pick('Ni Ni · Trợ lý AI', 'Ni Ni · AI 助手')}</strong>
                <small className={`chat-status-pill is-${aiStatus}`}>
                  <i aria-hidden="true" />
                  {statusLabel}
                </small>
              </span>
            </span>
            <span className="chat-header-actions">
              {messages.length > 0 && (
                <button
                  type="button"
                  className="chat-reset"
                  onClick={() => {
                    resetChatSession();
                    setMessages([]);
                  }}
                  title={pick('Cuộc trò chuyện mới', '新对话')}
                  aria-label={pick('Làm mới cuộc trò chuyện', '清空对话')}
                >
                  ↺
                </button>
              )}
              <button type="button" className="chat-close" onClick={() => setOpen(false)} aria-label="Close">
                ✕
              </button>
            </span>
          </header>
          <div className="chat-body">
            {messages.length === 0 && (
              <p className="chat-hint">
                {pick(
                  'Chào bạn, mình là Ni Ni! Hỏi mình từ vựng, ngữ pháp, sửa câu hoặc luyện nói nhé.',
                  '你好，我是 Ni Ni！问我词汇、语法、改句或练对话都可以哦。'
                )}
              </p>
            )}
            {messages.map((m, i) => (
              <div key={i} className={`chat-msg ${m.role}${m.error ? ' error' : ''}`}>
                {m.content}
              </div>
            ))}
            {loading && (
              <div className="chat-msg assistant chat-typing-text">
                {slowWait
                  ? pick('Đang đánh thức server AI…', '正在唤醒 AI 服务…')
                  : pick('Ni Ni đang trả lời…', 'Ni Ni 正在思考…')}
              </div>
            )}
            <div ref={endRef} />
          </div>
          <div className="chat-input-row">
            <textarea
              rows={1}
              value={input}
              maxLength={MAX_MESSAGE_CHARS}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={onKeyDown}
              placeholder={pick('Nhập câu hỏi…', '输入问题…')}
            />
            <button type="button" data-sfx="custom" onClick={() => send()} disabled={loading || !input.trim()}>
              {isVi ? 'Gửi' : '发送'}
            </button>
          </div>
        </section>
      )}
      <button
        type="button"
        data-sfx="custom"
        className="chat-fab"
        onClick={toggleOpen}
        aria-label={pick('Mở chat AI', '打开 AI 聊天')}
      >
        {open ? '✕' : (<><LogoMark size={42} /><span className="chat-fab-label">{pick('Hỏi Ni Ni', '问 Ni Ni')}</span></>)}
      </button>
    </>
  );
}
