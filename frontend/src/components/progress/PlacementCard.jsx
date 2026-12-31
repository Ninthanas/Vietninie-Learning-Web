import Button from '../common/Button';
import { useLanguage } from '../../hooks/useLanguage';
import { useUI } from '../../hooks/useUI';
import { useStorageVersion } from '../../hooks/useProgress';
import { getPref } from '../../services/storage';
import { HSK_OF, KNLTV_OF } from '../../utils/placement';

export default function PlacementCard() {
  const { isLearningZh, pick } = useLanguage();
  const { openPlacement } = useUI();
  useStorageVersion(); // re-read the level after the test saves it
  const saved = getPref('sentruc_placement_level', 'A1');
  const label = isLearningZh ? `${saved} · ${HSK_OF[saved] || 'HSK 1'}` : `${saved} · KNLTV ${KNLTV_OF[saved] || 'Bậc 1'}`;
  return (
    <div className="card" style={{ padding: 26 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14, gap: 8, flexWrap: 'wrap' }}>
        <h3>🧭 {pick('Đánh giá trình độ', '水平定级测试')}</h3>
        <Button size="sm" variant="outline" onClick={openPlacement}>🎯 {pick('Làm bài Test', '重新测评')}</Button>
      </div>
      <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', marginBottom: 16 }}>
        {isLearningZh
          ? 'Bài test 3 phút (15 câu) chuẩn hóa HSK 1–5 gồm đủ từ vựng, ngữ pháp, đọc hiểu và nghe.'
          : '约 3 分钟（15 题），对标 KNLTV 1–5 阶，涵盖词汇、语法、交际、阅读与听力。'}
      </p>
      <div style={{ padding: 18, borderRadius: 14, background: 'var(--bg-primary)', border: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
        <div>
          <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>{pick('Trình độ hiện tại:', '当前评定等级：')}</div>
          <div style={{ fontSize: '1.55rem', fontWeight: 900, color: 'var(--brand-primary)' }}>{label}</div>
        </div>
        <Button onClick={openPlacement}>🚀 {pick('Kiểm tra ngay', '立即定级')}</Button>
      </div>
    </div>
  );
}
