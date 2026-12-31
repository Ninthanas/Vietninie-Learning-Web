import { useEffect, useMemo, useRef, useState } from 'react';
import Button from '../common/Button';
import Badge from '../common/Badge';
import SpeakButton from '../common/SpeakButton';
import { useLanguage } from '../../hooks/useLanguage';
import { useVocabulary } from '../../hooks/useVocabulary';
import { getUserCefrLevel } from '../../services/storage';
import { stopAll } from '../../services/audio';
import { recordMissionProgress } from '../../services/missions';
import { matchesLevel, pickFields, stripTones } from '../../utils/helpers';

const LEVELS = ['all', 'A1', 'A2', 'B1', 'B2'];
const DIGIT_TO_ZH = {
  0: '零',
  1: '一',
  2: '二',
  3: '三',
  4: '四',
  5: '五',
  6: '六',
  7: '七',
  8: '八',
  9: '九',
  10: '十'
};
const CJK_RE = /[\u4e00-\u9fff]/;

function normalizeChineseText(text = '') {
  return String(text)
    .replace(/\b10\b/g, '十')
    .replace(/\d/g, (d) => DIGIT_TO_ZH[d] || d)
    .replace(/[.,!?;:"'“”‘’()\[\]—–。，！？；：、·\s]/g, '');
}

function tokenize(text = '', isZh = false) {
  const raw = String(text || '');
  if (isZh || CJK_RE.test(raw)) {
    return Array.from(normalizeChineseText(raw)).filter(Boolean);
  }
  return raw
    .replace(/[.,!?;:"'“”‘’()\[\]—–。，！？；：]/g, ' ')
    .split(/\s+/)
    .map((t) => t.trim())
    .filter(Boolean);
}

function compareTranscript(expectedText, actualText, isZh = false) {
  const expected = tokenize(expectedText, isZh);
  const actual = tokenize(actualText, isZh);

  if (isZh || CJK_RE.test(String(expectedText || ''))) {
    const actualSet = new Set(actual);
    return expected.map((ch) => ({
      word: ch,
      status: actualSet.has(ch) ? 'exact' : 'missed'
    }));
  }

  const actualLower = new Set(actual.map((w) => w.toLowerCase()));
  const actualBase = new Set(actual.map((w) => stripTones(w)));
  return expected.map((word) => {
    const low = word.toLowerCase();
    if (actualLower.has(low)) return { word, status: 'exact' };
    if (actualBase.has(stripTones(word))) return { word, status: 'tone' };
    return { word, status: 'missed' };
  });
}

export default function PronunciationPractice() {
  const { isLearningZh, speechLang, pick } = useLanguage();
  const { items } = useVocabulary();
  const [level, setLevel] = useState(() => getUserCefrLevel() || 'A1');
  const [mode, setMode] = useState('sentence'); // 'word' | 'sentence'
  const [index, setIndex] = useState(0);
  const [listening, setListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [interimText, setInterimText] = useState('');
  const [error, setError] = useState('');
  const recRef = useRef(null);
  const manualStopRef = useRef(false);

  const SpeechRecognition =
    typeof window !== 'undefined' ? window.SpeechRecognition || window.webkitSpeechRecognition : null;
  const supported = Boolean(SpeechRecognition);

  const pool = useMemo(() => {
    if (!items.length) return [];
    const base = level === 'all' ? items : items.filter((i) => matchesLevel(i, level));
    const list = (base.length ? base : items).slice(0, 60);
    return list.map((item) => {
      const f = pickFields(item, isLearningZh);
      return {
        id: item.id,
        level: item.level,
        word: item.word,
        pinyin: item.pinyin || '',
        wordMeaning: f.meaning || '',
        sentence: f.exTarget || item.word,
        sentenceMeaning: f.exNative || f.meaning || ''
      };
    });
  }, [items, level, isLearningZh]);

  const current = pool[index % Math.max(1, pool.length)] || null;
  const targetText = current ? (mode === 'word' ? current.word : current.sentence) : '';
  const targetMeaning = current ? (mode === 'word' ? current.wordMeaning : current.sentenceMeaning) : '';

  useEffect(() => {
    setTranscript('');
    setInterimText('');
    setError('');
  }, [index, level, mode, isLearningZh]);

  useEffect(() => () => {
    manualStopRef.current = true;
    try {
      recRef.current?.abort();
    } catch {
      /* ignore */
    }
  }, []);

  const stopRecording = () => {
    manualStopRef.current = true;
    try {
      recRef.current?.stop();
    } catch {
      /* ignore */
    }
    setListening(false);
    setInterimText('');
  };

  const startRecording = () => {
    if (!supported || listening || !current) return;
    stopAll();
    manualStopRef.current = false;
    setError('');
    setTranscript('');
    setInterimText('');
    try {
      const rec = new SpeechRecognition();
      recRef.current = rec;
      rec.lang = speechLang;
      rec.interimResults = true;
      rec.maxAlternatives = 1;
      rec.onresult = (e) => {
        let finalText = '';
        let interim = '';
        for (let i = 0; i < e.results.length; i += 1) {
          const piece = e.results[i]?.[0]?.transcript || '';
          if (e.results[i].isFinal) finalText += piece;
          else interim += piece;
        }
        const combined = (finalText || interim).trim();
        setInterimText(interim.trim());
        if (finalText.trim()) {
          setTranscript(finalText.trim());
          recordMissionProgress('practice', 1);
        } else if (combined) {
          setTranscript(combined);
        }
      };
      rec.onerror = (e) => {
        if (manualStopRef.current && e.error === 'aborted') return;
        if (e.error === 'not-allowed' || e.error === 'service-not-allowed') {
          setError(pick('Vui lòng cấp quyền micro cho trình duyệt rồi thử lại.', '请在浏览器中允许使用麦克风权限后再试。'));
        } else if (e.error === 'audio-capture') {
          setError(pick('Không tìm thấy micro trên thiết bị. Hãy kiểm tra kết nối micro.', '未检测到可用麦克风，请检查设备设置。'));
        } else if (e.error === 'network') {
          setError(pick('Lỗi mạng khi nhận diện giọng nói. Bạn kiểm tra Wi-Fi rồi thử lại nhé.', '语音识别网络异常，请检查网络后重试。'));
        } else if (e.error === 'no-speech') {
          setError(pick('Chưa nghe thấy giọng nói, hãy nói gần micro hơn nhé.', '未检测到语音，请靠近麦克风重试。'));
        } else if (e.error !== 'aborted') {
          setError(pick('Không nhận diện được, bạn hãy thử lại nhé.', '语音识别失败，请稍后重试。'));
        }
      };
      rec.onend = () => {
        setListening(false);
        setInterimText('');
      };
      setListening(true);
      rec.start();
    } catch {
      setListening(false);
      setError(pick('Không khởi động được ghi âm trên trình duyệt này.', '无法在此浏览器中启动录音。'));
    }
  };

  const comparison = useMemo(
    () => (current && transcript ? compareTranscript(targetText, transcript, isLearningZh) : []),
    [current, targetText, transcript, isLearningZh]
  );

  const exactCount = comparison.filter((c) => c.status === 'exact').length;

  return (
    <div style={{ display: 'grid', gap: 20 }}>
      <div className="card" style={{ padding: 24 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginBottom: 12 }}>
          <div>
            <h2 style={{ fontSize: '1.35rem' }}>{pick('Luyện phát âm cơ bản', '基础发音跟读练习')}</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', marginTop: 4 }}>
              {pick(
                'Nghe mẫu, bấm ghi âm đọc lại và đối chiếu từng từ nhận diện được.',
                '先听示范发音，再点击录音跟读，系统会逐词对比识别结果。'
              )}
            </p>
          </div>
          <Badge variant="indigo">{speechLang}</Badge>
        </div>

        <div
          style={{
            padding: '10px 14px',
            borderRadius: 12,
            background: 'var(--brand-gold-soft)',
            borderLeft: '3px solid var(--game-gold-deep)',
            fontSize: '0.86rem',
            lineHeight: 1.55,
            marginBottom: 16
          }}
        >
          {pick(
            'Lưu ý: Tính năng dùng nhận diện giọng nói của trình duyệt để đối chiếu chữ cơ bản, chỉ mang tính luyện tập tham khảo, không phải chấm điểm phát âm chuyên sâu.',
            '提示：本功能使用浏览器语音识别进行基础跟读对比，仅供日常开口练习参考，不作为专业发音评分。'
          )}
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginBottom: 18 }}>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {LEVELS.map((lv) => (
              <button
                key={lv}
                type="button"
                className={`status-pill ${level === lv ? 'active' : ''}`}
                style={{ minHeight: 36, padding: '0 14px', fontSize: '0.86rem' }}
                onClick={() => {
                  setLevel(lv);
                  setIndex(0);
                }}
              >
                {lv === 'all' ? pick('Tất cả', '全部等级') : lv}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', gap: 6 }}>
            <button
              type="button"
              className={`status-pill ${mode === 'word' ? 'active' : ''}`}
              style={{ minHeight: 34, padding: '0 12px', fontSize: '0.84rem' }}
              onClick={() => setMode('word')}
            >
              {pick('Từ ngắn', '单词')}
            </button>
            <button
              type="button"
              className={`status-pill ${mode === 'sentence' ? 'active' : ''}`}
              style={{ minHeight: 34, padding: '0 12px', fontSize: '0.84rem' }}
              onClick={() => setMode('sentence')}
            >
              {pick('Cả câu', '例句')}
            </button>
          </div>
        </div>

        {current && (
          <div
            style={{
              padding: '22px 20px',
              borderRadius: 16,
              background: 'var(--bg-primary)',
              border: '1px solid var(--border-color)',
              display: 'grid',
              gap: 10
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
              <Badge variant="rose">{current.level}</Badge>
              <span style={{ fontSize: '0.84rem', color: 'var(--text-muted)', fontWeight: 700 }}>
                {index % pool.length + 1} / {pool.length}
              </span>
            </div>
            <div style={{ fontSize: mode === 'word' ? '1.85rem' : '1.45rem', fontWeight: 800, lineHeight: 1.4 }}>{targetText}</div>
            {isLearningZh && mode === 'word' && current.pinyin && (
              <div style={{ color: 'var(--brand-primary)', fontWeight: 700, fontSize: '1.02rem' }}>{current.pinyin}</div>
            )}
            <div style={{ color: 'var(--text-secondary)', fontSize: '0.96rem' }}>{targetMeaning}</div>

            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 8 }}>
              <SpeakButton text={targetText} lang={speechLang} className="btn btn-outline">
                🔊 {pick('Nghe mẫu', '听示范发音')}
              </SpeakButton>
              <SpeakButton text={targetText} lang={speechLang} rate={0.75} className="btn btn-outline">
                🐢 0.75x
              </SpeakButton>
              <Button
                onClick={listening ? stopRecording : startRecording}
                disabled={!supported}
              >
                {listening
                  ? pick('⏹ Dừng ghi âm', '⏹ 停止录音')
                  : pick('🎤 Bắt đầu đọc', '🎤 开始跟读')}
              </Button>
              <Button variant="outline" onClick={() => setIndex((i) => i + 1)}>
                {pick('Tiếp →', '换一个 →')}
              </Button>
            </div>

            {listening && (
              <div style={{ fontSize: '0.88rem', color: 'var(--brand-secondary)', fontWeight: 700, marginTop: 4 }}>
                {interimText
                  ? pick(`Đang nghe: ${interimText}`, `正在识别：${interimText}`)
                  : pick('Đang lắng nghe giọng của bạn...', '正在聆听你的声音...')}
              </div>
            )}

            {!supported && (
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.86rem', marginTop: 6 }}>
                {pick(
                  'Trình duyệt hiện tại chưa hỗ trợ nhận diện giọng nói. Bạn nên dùng Chrome hoặc Edge; vẫn có thể bấm nghe mẫu để nhại theo.',
                  '当前浏览器暂不支持语音识别，建议使用 Chrome 或 Edge 浏览器；你仍可点击上方按钮听示范跟读。'
                )}
              </p>
            )}

            {error && (
              <div style={{ color: 'var(--brand-primary)', fontSize: '0.9rem', fontWeight: 700, marginTop: 4 }}>
                {error}
              </div>
            )}
          </div>
        )}
      </div>

      {transcript && (
        <div className="card" style={{ padding: 24, display: 'grid', gap: 14 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
            <h3 style={{ fontSize: '1.15rem' }}>{pick('Kết quả nhận diện cơ bản', '识别对比结果')}</h3>
            <Badge variant="jade">
              {pick(`Khớp ${exactCount}/${comparison.length} ${isLearningZh ? 'chữ' : 'từ'}`, `匹配 ${exactCount}/${comparison.length} 字`)}
            </Badge>
          </div>

          <div style={{ fontSize: '0.92rem', color: 'var(--text-secondary)' }}>
            {pick('Bạn vừa đọc: ', '识别到的内容：')}
            <strong style={{ color: 'var(--text-primary)' }}>{transcript}</strong>
          </div>

          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {comparison.map((item, i) => {
              const styleMap = {
                exact: { bg: 'var(--brand-secondary-soft)', border: 'var(--brand-secondary)', color: 'var(--brand-secondary)' },
                tone: { bg: 'var(--brand-gold-soft)', border: 'var(--game-gold-deep)', color: 'var(--brand-gold)' },
                missed: { bg: 'var(--brand-primary-soft)', border: 'var(--brand-primary)', color: 'var(--brand-primary)' }
              };
              const st = styleMap[item.status];
              return (
                <span
                  key={`${item.word}-${i}`}
                  style={{
                    padding: '6px 12px',
                    borderRadius: 999,
                    background: st.bg,
                    border: `1px solid ${st.border}`,
                    color: st.color,
                    fontWeight: 700,
                    fontSize: '0.95rem'
                  }}
                >
                  {item.word}
                </span>
              );
            })}
          </div>

          <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
            <span>🟢 {isLearningZh ? pick('Khớp chữ Hán', '匹配一致') : pick('Khớp chữ & thanh điệu', '拼写与声调一致')}</span>
            {!isLearningZh && <span>🟡 {pick('Chú ý thanh điệu', '注意声调')}</span>}
            <span>🔴 {pick('Nên nghe lại thêm', '建议多听两遍')}</span>
          </div>
        </div>
      )}
    </div>
  );
}
