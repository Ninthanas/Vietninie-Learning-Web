import { useEffect, useState } from 'react';
import Button from '../common/Button';
import SpeakButton from '../common/SpeakButton';
import Badge from '../common/Badge';
import { useLanguage } from '../../hooks/useLanguage';
import { useToast } from '../../hooks/useToast';
import { getPref } from '../../services/storage';
import {
  checkVietnameseGrammar,
  getSavedMistakes,
  removeSavedMistake,
  saveMistake,
  subscribeMistakes
} from '../../services/aiFeatures';

const QUICK_SAMPLES = [
  'Tôi rất thích ăn uống phở.',
  'Đây là của tôi bạn.',
  'Tôi có một cái bạn Việt Nam.',
  'Hôm nay tôi không có bận.'
];

export default function GrammarChecker() {
  const { nativeLang, pick } = useLanguage();
  const { showToast } = useToast();
  const [sentence, setSentence] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [saved, setSaved] = useState(() => getSavedMistakes());
  const level = getPref('sentruc_user_level', 'A1');

  useEffect(() => subscribeMistakes(() => setSaved(getSavedMistakes())), []);

  const runCheck = async (textOverride) => {
    const input = (textOverride ?? sentence).trim();
    if (!input || loading) return;
    if (textOverride) setSentence(textOverride);

    // Block Chinese-character input immediately on client side so Gemini doesn't translate it instead of checking Vietnamese.
    if (/[\u4e00-\u9fff]/.test(input)) {
      const isVi = nativeLang === 'vi';
      setResult({
        original: input,
        is_natural: false,
        validation_error: true,
        corrected: '',
        issue_summary: isVi
          ? 'Vui lòng nhập câu tiếng Việt để kiểm tra'
          : '检测到中文输入，请输入越南语练习句子',
        explanation_zh: isVi
          ? 'Công cụ này dùng để soát lỗi câu tiếng Việt. Bạn hãy nhập một câu tiếng Việt (kể cả câu ngắn vài từ) để mình kiểm tra giúp nhé!'
          : '语法检查功能用于帮你检查越南语句子。请尝试用越南语输入你想表达的话，哪怕只有几个词也可以！',
        examples: [
          { vi: 'Tôi muốn uống cà phê sữa đá.', zh: '我想喝冰奶咖啡。' },
          { vi: 'Cái này bao nhiêu tiền?', zh: '这个多少钱？' }
        ],
        source: 'offline'
      });
      return;
    }

    setLoading(true);
    try {
      const res = await checkVietnameseGrammar({ sentence: input, level, language: nativeLang });
      setResult({ ...res, original: input });
    } finally {
      setLoading(false);
    }
  };

  const handleSave = () => {
    if (!result) return;
    saveMistake(result);
    showToast(pick('Đã lưu vào danh sách lỗi sai của bạn!', '已保存到你的错题本，可在「我的学习」中复习！'));
  };

  return (
    <div style={{ display: 'grid', gap: 20 }}>
      <div className="card" style={{ padding: 24 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
          <div>
            <h2 style={{ fontSize: '1.4rem' }}>{pick('Kiểm tra câu tiếng Việt (AI)', '越南语句子纠错 (AI 语法检查)')}</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem', marginTop: 4 }}>
              {pick(
                'Nhập một câu tiếng Việt bất kỳ để kiểm tra ngữ pháp, trật tự từ và xem giải thích ngắn gọn.',
                '输入一句你想练习的越南语，系统会帮你找出语序或搭配问题，并用简单中文解释。'
              )}
            </p>
          </div>
          <Badge variant="jade">{result?.source === 'ai' ? 'AI Gemini' : pick('Chế độ nhanh', '离线智能分析')}</Badge>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            runCheck();
          }}
          style={{ display: 'grid', gap: 12 }}
        >
          <textarea
            rows={3}
            value={sentence}
            onChange={(e) => setSentence(e.target.value)}
            placeholder={pick('Ví dụ: Tôi rất thích ăn uống phở.', '例如：Tôi rất thích ăn uống phở.')}
            style={{
              width: '100%',
              padding: '12px 14px',
              borderRadius: 'var(--radius-md)',
              border: '1.5px solid var(--border-strong)',
              background: 'var(--bg-primary)',
              color: 'var(--text-primary)',
              font: 'inherit',
              resize: 'vertical'
            }}
          />

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
              <span style={{ fontSize: '0.84rem', color: 'var(--text-muted)', fontWeight: 700 }}>
                {pick('Câu thử:', '试试：')}
              </span>
              {QUICK_SAMPLES.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => runCheck(s)}
                  style={{
                    border: '1px solid var(--border-color)',
                    background: 'var(--bg-primary)',
                    color: 'var(--text-secondary)',
                    borderRadius: 999,
                    padding: '4px 12px',
                    fontSize: '0.82rem',
                    cursor: 'pointer'
                  }}
                >
                  {s}
                </button>
              ))}
            </div>

            <Button type="submit" disabled={loading || !sentence.trim()}>
              {loading ? pick('Đang kiểm tra...', '正在检查...') : pick('Kiểm tra ngay', '立即检查')}
            </Button>
          </div>
        </form>
      </div>

      {result && (
        <div className="card" style={{ padding: 24, borderColor: result.is_natural ? 'var(--brand-secondary)' : 'var(--brand-primary)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginBottom: 14 }}>
            <Badge variant={result.is_natural ? 'jade' : 'rose'}>
              {result.is_natural ? pick('Tự nhiên', '表达自然') : pick('Cần chỉnh nhẹ', '可以更自然')}
            </Badge>
            <div style={{ display: 'flex', gap: 8 }}>
              {result.corrected && !result.validation_error && (
                <SpeakButton text={result.corrected} lang="vi-VN" className="btn btn-sm btn-outline">
                  🔊 {pick('Nghe câu đúng', '听正确发音')}
                </SpeakButton>
              )}
              {!result.is_natural && !result.validation_error && (
                <Button size="sm" variant="outline" onClick={handleSave}>
                  {pick('Lưu lỗi sai', '收藏到错题本')}
                </Button>
              )}
            </div>
          </div>

          {result.corrected && !result.validation_error && (
            <div style={{ marginBottom: 12 }}>
              <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', fontWeight: 700 }}>
                {pick('Câu tự nhiên hơn:', '推荐说法：')}
              </div>
              <div style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--brand-secondary)', marginTop: 4 }}>
                {result.corrected}
              </div>
            </div>
          )}

          {result.issue_summary && (
            <div style={{ fontWeight: 700, marginBottom: 6, color: 'var(--text-primary)' }}>
              {result.issue_summary}
            </div>
          )}

          <p style={{ color: 'var(--text-secondary)', lineHeight: 1.65, marginBottom: 16 }}>
            {result.explanation_zh}
          </p>

          {result.examples?.length > 0 && (
            <div style={{ display: 'grid', gap: 10 }}>
              <div style={{ fontSize: '0.86rem', fontWeight: 800, color: 'var(--text-muted)' }}>
                {pick('Ví dụ tham khảo:', '地道例句参考：')}
              </div>
              {result.examples.map((ex, i) => (
                <div
                  key={i}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 12,
                    padding: '10px 14px',
                    borderRadius: 12,
                    background: 'var(--bg-primary)',
                    border: '1px solid var(--border-color)'
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 700 }}>{ex.vi}</div>
                    <div style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>{ex.zh}</div>
                  </div>
                  <SpeakButton text={ex.vi} lang="vi-VN" className="btn btn-sm btn-outline">
                    🔊
                  </SpeakButton>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {saved.length > 0 && (
        <div className="card" style={{ padding: 22 }}>
          <h3 style={{ marginBottom: 12, fontSize: '1.1rem' }}>
            {pick(`Lỗi sai đã lưu (${saved.length})`, `已收藏的错题 (${saved.length})`)}
          </h3>
          <div style={{ display: 'grid', gap: 10 }}>
            {saved.slice(0, 5).map((item) => (
              <div
                key={item.id}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  gap: 12,
                  padding: '12px 14px',
                  borderRadius: 12,
                  background: 'var(--bg-primary)',
                  border: '1px solid var(--border-color)'
                }}
              >
                <div>
                  <div style={{ fontSize: '0.88rem', color: 'var(--text-muted)', textDecoration: 'line-through' }}>
                    {item.original}
                  </div>
                  <div style={{ fontWeight: 800, color: 'var(--brand-secondary)', marginTop: 2 }}>{item.corrected}</div>
                  {item.explanationZh && (
                    <div style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', marginTop: 4 }}>{item.explanationZh}</div>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => removeSavedMistake(item.id)}
                  aria-label={pick('Xóa', '删除')}
                  style={{ border: 0, background: 'none', color: 'var(--text-muted)', cursor: 'pointer', fontSize: '1rem' }}
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
