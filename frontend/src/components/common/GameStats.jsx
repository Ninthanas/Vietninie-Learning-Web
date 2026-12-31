import { useState } from 'react';
import { useProgress } from '../../hooks/useProgress';
import { useMissions } from '../home/DailyMissionsWidget';
import { useLanguage } from '../../hooks/useLanguage';

const XP_PER_WORD = 10;
const XP_PER_LEVEL = 200;

/** Streak + XP + Coins chips derived from real learned words and mission rewards. */
export default function GameStats() {
  const { learned, streak } = useProgress();
  const missions = useMissions();
  const { pick } = useLanguage();
  const [coinsHintOpen, setCoinsHintOpen] = useState(false);
  const xp = learned.size * XP_PER_WORD + (missions.bonusXp || 0);
  const level = Math.floor(xp / XP_PER_LEVEL) + 1;
  return (
    <div className="game-stats" aria-label={pick('Streak, XP và Xu', '连续打卡、XP 与金币')}>
      <span className="game-chip game-chip-streak" title={pick('Chuỗi ngày học liên tiếp', '连续打卡天数')}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2c1 3.5 5 5.5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-6 1-9Z" fill="#F97316" stroke="#2B1B17" strokeWidth="1.5" strokeLinejoin="round" /></svg>
        {streak}
      </span>
      <span className="game-chip game-chip-xp" title={`Lv ${level}`}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9L12 3Z" fill="#FFB703" stroke="#2B1B17" strokeWidth="1.5" strokeLinejoin="round" /></svg>
        {xp}<small>XP · Lv {level}</small>
      </span>
      <div
        className={`hint-chip-wrap ${coinsHintOpen ? 'is-open' : ''}`}
        onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setCoinsHintOpen(false); }}
      >
        <button
          type="button"
          className="game-chip game-chip-coins hint-chip-trigger"
          aria-label={pick('Xu thưởng — xem cách nhận', '金币 — 查看获取方式')}
          aria-describedby="hint-coins-nav"
          aria-expanded={coinsHintOpen}
          onClick={() => setCoinsHintOpen((v) => !v)}
        >
          🪙 {missions.coins || 0}
        </button>
        <div id="hint-coins-nav" className="hint-popover" role="tooltip">
          <strong>{pick('Cách nhận Xu', '如何获得金币')}</strong>
          <ul>
            <li>{pick('Nhiệm vụ ngày & rương: tối đa 10 Xu/ngày', '每日任务与宝箱：每日最多 10 金币')}</li>
            <li>{pick('Tưới Vườn Ni Ni: +2 Xu mỗi lần', '给小园浇水：每次 +2 金币')}</li>
            <li>{pick('Thu hoạch cây: +50 Xu · 200 Xu mở 1 Linh thú', '收获红果：+50 金币 · 200 金币解锁 1 只灵兽')}</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
