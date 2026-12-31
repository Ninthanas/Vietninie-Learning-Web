import { useEffect, useState } from 'react';
import Modal from '../common/Modal';
import Badge from '../common/Badge';
import ProgressBar from '../common/ProgressBar';
import SpeakButton from '../common/SpeakButton';
import { useUI } from '../../hooks/useUI';
import { useLanguage } from '../../hooks/useLanguage';
import { useToast } from '../../hooks/useToast';
import { getPref, logJournalEvent, setPref } from '../../services/storage';
import { stopAll } from '../../services/audio';
import { HSK_OF, KNLTV_OF, LEVELS, SKILL_META, buildPlacementTest, scorePlacement, shouldStopAfter } from '../../utils/placement';

/**
 * Calibrated adaptive placement test:
 *   * VI direction -> KNLTV Bậc 1–5 (A1–C1)
 *   * ZH direction -> HSK 1–5 (A1–C1)
 * 3 balanced questions per level (max 15 items, ~3 min), with toggleable Listening audio
 * and direct self-selection shortcuts.
 */
export default function PlacementModal() {
  const { placementOpen, closePlacement } = useUI();
  const { isVi, learningLang, isLearningZh, pick } = useLanguage();
  const { showToast } = useToast();

  const [phase, setPhase] = useState('intro');
  const [includeListening, setIncludeListening] = useState(true);
  const [questions, setQuestions] = useState([]);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);
  const [showReview, setShowReview] = useState(false);

  useEffect(() => {
    if (placementOpen) {
      setPhase('intro');
      setShowReview(false);
    } else {
      stopAll();
    }
  }, [placementOpen]);

  const start = () => {
    stopAll();
    const qs = buildPlacementTest({ dir: learningLang, isVi, includeListening });
    setQuestions(qs);
    setAnswers({});
    setIndex(0);
    setShowReview(false);
    setPhase('question');
  };

  const levelBadgeText = (lv) => (isLearningZh ? `${lv} · ${HSK_OF[lv]}` : `${lv} · KNLTV ${KNLTV_OF[lv]}`);

  const applyLevel = (level, fromTest = false) => {
    stopAll();
    setPref('sentruc_user_level', level);
    setPref('vietmigo_current_level', level);
    if (!fromTest) {
      setPref('sentruc_placement_level', level);
    }
    closePlacement();
    showToast(
      isVi
        ? `🎯 Đã cập nhật trình độ học thành: ${levelBadgeText(level)}!`
        : `🎯 已将学习等级更新为：${levelBadgeText(level)}！`
    );
  };

  const choose = (q, optionIdx) => {
    stopAll();
    const next = { ...answers, [q.id]: optionIdx };
    setAnswers(next);
    const last = index + 1 >= questions.length;
    if (last || shouldStopAfter(questions, next, index)) {
      const res = scorePlacement(questions, next);
      setPref('sentruc_placement_level', res.recommended_level);
      setPref('sentruc_placement_result', JSON.stringify(res));
      logJournalEvent({
        type: 'placement',
        icon: '🧭',
        titleVi: `Hoàn thành test trình độ: ${res.recommended_level}`,
        titleZh: `完成水平定级测试：${res.recommended_level}`,
        meta: `${res.total_correct}/${res.total_questions}`
      });
      setResult(res);
      setPhase('result');
      return;
    }
    setIndex(index + 1);
  };

  const q = questions[index];
  const savedLevel = getPref('sentruc_placement_level');
  const skillInfo = q ? SKILL_META[q.skill] || SKILL_META.vocab : null;

  return (
    <Modal
      open={placementOpen}
      onClose={closePlacement}
      maxWidth={660}
      header={
        <Badge variant="rose">
          {isLearningZh
            ? pick('🎯 Định vị HSK 1–5 / A1–C1', '🎯 HSK 1–5 / A1–C1 定级')
            : pick('🎯 Định vị KNLTV 1–5 / A1–C1', '🎯 KNLTV 1–5 / A1–C1 定级')}
        </Badge>
      }
    >
      {phase === 'intro' && (
        <div style={{ textAlign: 'center', padding: '8px 6px' }}>
          <div style={{ fontSize: '2.8rem', marginBottom: 8 }}>🧭</div>
          <h2 style={{ fontSize: '1.55rem', fontWeight: 800, marginBottom: 8 }}>
            {isLearningZh
              ? 'Kiểm tra trình độ tiếng Trung (HSK 1–5)'
              : '越南语水平定级测试（KNLTV 1–5 阶）'}
          </h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: 14, lineHeight: 1.6, fontSize: '0.94rem' }}>
            {isLearningZh
              ? 'Tối đa 15 câu (~3 phút), chuẩn hóa theo CEFR A1–C1 / HSK 1–5. Gồm 5 kỹ năng: Từ vựng, Ngữ pháp, Giao tiếp, Đọc hiểu & Nghe hiểu. Tự dừng khi chạm trần.'
              : '最多 15 题（约 3 分钟），对标越南语 6 级能力框架（KNLTV 1–5 / A1–C1）。涵盖词汇、语法、交际、阅读与听力 5 项能力，达到上限自动结束。'}
          </p>

          <label
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              padding: '8px 14px',
              borderRadius: 999,
              border: '1.5px solid var(--border-color)',
              background: 'var(--bg-primary)',
              fontSize: '0.88rem',
              fontWeight: 700,
              cursor: 'pointer',
              marginBottom: 16
            }}
          >
            <input
              type="checkbox"
              checked={includeListening}
              onChange={(e) => setIncludeListening(e.target.checked)}
              style={{ width: 16, height: 16, accentColor: 'var(--btn-bg)' }}
            />
            {pick('Bao gồm câu Nghe hiểu (cần loa/tai nghe)', '包含听力题（需打开声音）')}
          </label>

          {savedLevel && (
            <div style={{ marginBottom: 16, padding: 10, borderRadius: 12, background: 'var(--brand-secondary-soft)', color: 'var(--brand-secondary)', fontWeight: 700, fontSize: '0.9rem' }}>
              🏆 {pick(`Kết quả gần nhất: ${savedLevel}`, `上次定级结果：${savedLevel}`)}
            </div>
          )}

          <div>
            <button type="button" className="btn btn-primary" style={{ padding: '13px 34px', fontSize: '1rem' }} onClick={start}>
              🚀 {pick('Bắt đầu làm bài (~3 phút)', '开始测试（约 3 分钟）')}
            </button>
          </div>

          <div style={{ marginTop: 22, paddingTop: 16, borderTop: '1px dashed var(--border-color)' }}>
            <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)', fontWeight: 700, marginBottom: 8 }}>
              {pick('Đã biết trình độ của mình? Chọn nhanh:', '已经了解自己水平？直接选择：')}
            </div>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 8, flexWrap: 'wrap' }}>
              {LEVELS.map((lv) => (
                <button
                  key={lv}
                  type="button"
                  className="btn btn-sm btn-outline"
                  onClick={() => applyLevel(lv, false)}
                >
                  {lv}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {phase === 'question' && q && (
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginBottom: 8 }}>
            <span style={{ fontWeight: 700, color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
              {pick(`Câu ${index + 1} / ${questions.length}`, `第 ${index + 1} / ${questions.length} 题`)}
            </span>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              <Badge variant="indigo">
                {skillInfo.icon} {pick(skillInfo.vi, skillInfo.zh)}
              </Badge>
              <Badge variant="jade">{levelBadgeText(q.level)}</Badge>
            </div>
          </div>

          <ProgressBar percent={Math.round((index / questions.length) * 100)} height={8} style={{ marginBottom: 18 }} />

          <div style={{ color: 'var(--text-secondary)', fontWeight: 700, fontSize: '0.9rem', marginBottom: 10 }}>
            {q.prompt}
          </div>

          {q.audioText && (
            <div className="placement-audio-box">
              <SpeakButton text={q.audioText} lang={q.audioLang} className="btn btn-sm btn-primary">
                🔊 {pick('Phát câu nghe', '播放音频')}
              </SpeakButton>
              <SpeakButton text={q.audioText} lang={q.audioLang} rate={0.75} className="btn btn-sm btn-outline">
                🐢 {pick('Nghe chậm 0.75x', '慢速 0.75x')}
              </SpeakButton>
            </div>
          )}

          <h3 style={{ fontSize: '1.18rem', fontWeight: 800, marginBottom: 16, lineHeight: 1.6, whiteSpace: 'pre-line' }}>
            {q.stem}
          </h3>

          <div>
            {q.options.map((opt, idx) => (
              <button key={`${q.id}-${idx}`} type="button" className="placement-option-btn" onClick={() => choose(q, idx)}>
                <strong>{String.fromCharCode(65 + idx)}.</strong> {opt}
              </button>
            ))}
            <button type="button" className="placement-option-btn" style={{ opacity: 0.75, borderStyle: 'dashed' }} onClick={() => choose(q, -1)}>
              🤷 {pick('Tôi chưa biết câu này', '我还不确定 / 跳过')}
            </button>
          </div>
        </div>
      )}

      {phase === 'result' && result && (
        <div style={{ textAlign: 'center', padding: '6px 4px' }}>
          <div style={{ fontSize: '2.8rem', marginBottom: 6 }}>🏆</div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 800 }}>
            {pick('Kết quả đánh giá trình độ', '语言水平定级结果')}
          </h2>
          <p style={{ color: 'var(--text-secondary)', marginTop: 4, fontSize: '0.92rem' }}>
            {pick(`Đúng ${result.total_correct} / ${result.total_questions} câu`, `答对 ${result.total_correct} / ${result.total_questions} 题`)}
            {result.skipped > 0 && pick(` · bỏ qua ${result.skipped}`, ` · 跳过 ${result.skipped}`)}
          </p>

          <div style={{ fontSize: '2.5rem', fontWeight: 900, color: 'var(--brand-primary)', margin: '10px 0 2px' }}>
            {result.recommended_level}
          </div>
          <div style={{ fontWeight: 700, color: 'var(--text-secondary)', marginBottom: 12 }}>
            {isLearningZh ? `≈ ${HSK_OF[result.recommended_level]}` : `≈ KNLTV ${KNLTV_OF[result.recommended_level]}`}
          </div>

          <div className="placement-score-grid">
            {(result.level_scores || []).map((ls) => (
              <div key={ls.level} className="placement-score-cell" style={ls.tested ? undefined : { opacity: 0.4 }}>
                <div style={{ fontWeight: 800, fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{ls.level}</div>
                <div style={{ fontWeight: 900, fontSize: '1.1rem', color: 'var(--brand-primary)', margin: '4px 0' }}>
                  {ls.tested ? `${ls.correct}/${ls.total}` : '—'}
                </div>
                <div style={{ fontSize: '0.78rem', fontWeight: 700, color: ls.percentage >= 66 ? '#059669' : '#DC2626' }}>
                  {ls.tested ? `${ls.percentage}%` : ''}
                </div>
              </div>
            ))}
          </div>

          <p style={{ color: 'var(--text-muted)', fontSize: '0.82rem', marginTop: 10 }}>
            {pick('Đạt ≥ 2/3 câu ở một bậc để vượt qua bậc đó.', '每个等级答对 ≥ 2/3 即可通过并进入下一阶。')}
          </p>

          {result.review_items?.length > 0 && (
            <div style={{ textAlign: 'left', marginTop: 14 }}>
              <button
                type="button"
                className="btn btn-sm btn-outline"
                style={{ width: '100%', justifyContent: 'center' }}
                onClick={() => setShowReview((v) => !v)}
              >
                {showReview
                  ? pick('Ẩn giải thích câu chưa đúng', '收起错题解析')
                  : pick(`Xem giải thích ${result.review_items.length} câu chưa đúng`, `查看 ${result.review_items.length} 道错题解析`)}
              </button>
              {showReview && (
                <div style={{ display: 'grid', gap: 8, marginTop: 10, maxHeight: 240, overflowY: 'auto' }}>
                  {result.review_items.map((item) => (
                    <div
                      key={item.id}
                      style={{
                        padding: '10px 12px',
                        borderRadius: 12,
                        background: 'var(--bg-primary)',
                        border: '1px solid var(--border-color)',
                        fontSize: '0.86rem'
                      }}
                    >
                      <div style={{ display: 'flex', gap: 6, marginBottom: 4 }}>
                        <Badge variant="indigo">{item.level}</Badge>
                        <Badge variant="jade">{SKILL_META[item.skill]?.icon} {pick(SKILL_META[item.skill]?.vi, SKILL_META[item.skill]?.zh)}</Badge>
                      </div>
                      <div style={{ fontWeight: 700 }}>{item.stem}</div>
                      <div style={{ color: 'var(--brand-secondary)', fontWeight: 700, marginTop: 3 }}>
                        ✓ {item.correctText}
                      </div>
                      {item.explanation && (
                        <div style={{ color: 'var(--text-secondary)', marginTop: 2 }}>{item.explanation}</div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          <div style={{ display: 'flex', justifyContent: 'center', gap: 10, marginTop: 18, flexWrap: 'wrap' }}>
            <button type="button" className="btn btn-primary" onClick={() => applyLevel(result.recommended_level, true)}>
              ✓ {pick(`Áp dụng ${result.recommended_level}`, `应用推荐等级 ${result.recommended_level}`)}
            </button>
            <button type="button" className="btn btn-outline" onClick={start}>
              🔄 {pick('Làm lại', '重新测试')}
            </button>
          </div>
        </div>
      )}
    </Modal>
  );
}
