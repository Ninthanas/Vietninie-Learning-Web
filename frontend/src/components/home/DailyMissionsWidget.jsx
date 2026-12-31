import { useState, useSyncExternalStore } from 'react';
import { Link } from 'react-router-dom';
import { GardenPlantSvg, RewardChestSvg } from '../common/SceneIllustration';
import CompanionImage from '../common/CompanionImage';
import { getFeaturedZodiac } from '../../data/zodiac';
import { useLanguage } from '../../hooks/useLanguage';
import { useToast } from '../../hooks/useToast';
import { playReward, playWater } from '../../services/sfx';
import {
  CHEST_REWARDS,
  COMPANIONS,
  COMPANION_UNLOCK_COST,
  DAILY_MISSIONS,
  HARVEST_COIN_REWARD,
  PLANT_STAGES,
  TOPIC_LABELS,
  WATERINGS_TO_MATURE,
  WATER_COIN_REWARD,
  WATER_GROWTH_STEP,
  claimMissionReward,
  getClaimedCount,
  getMissionState,
  getMissionsVersion,
  harvestNiNiPlant,
  openDailyChest,
  subscribeMissions,
  unlockCompanion,
  waterNiNiPlant
} from '../../services/missions';

export function useMissions() {
  useSyncExternalStore(subscribeMissions, getMissionsVersion);
  return getMissionState();
}

const SHORT_TITLES = {
  words: { vi: 'Lật 5 thẻ từ', zh: '翻看 5 张词卡' },
  practice: { vi: '1 Quiz / Nghe / Bắn từ', zh: '1 次测验 / 听力 / 战机' },
  explore: { vi: 'Nghe 3 từ hoặc AI', zh: '听 3 词或体验 AI' }
};

const STAGE_SCALES = {
  2: 0.92,
  3: 1,
  4: 1.07
};

function GardenVisual({ plantGrowth, plantStage, alt }) {
  const [failed, setFailed] = useState(false);

  if (failed) return <GardenPlantSvg stage={plantStage} />;

  const isReady = plantGrowth >= 100 || plantStage >= 5;
  const isSeed = plantGrowth <= 0 || plantStage <= 1;
  const src = isReady
    ? './garden/garden-blooming-tree.png'
    : isSeed
      ? './garden/garden-seed-bag.png'
      : './garden/garden-sprout-plot.png';
  const scale = isReady || isSeed ? 1 : (STAGE_SCALES[plantStage] || 1);

  return (
    <img
      src={src}
      alt={alt}
      width={128}
      height={128}
      loading="lazy"
      decoding="async"
      className={`garden-stage-img ${isReady ? 'is-ready' : ''} ${isSeed ? 'is-seed' : ''}`}
      style={{ transform: `scale(${scale})` }}
      onError={() => setFailed(true)}
    />
  );
}

function WaterCanIcon() {
  const [failed, setFailed] = useState(false);
  if (failed) return <span aria-hidden="true">💧</span>;
  return (
    <img
      src="./garden/garden-watering-can.png"
      alt=""
      aria-hidden="true"
      width={26}
      height={26}
      loading="lazy"
      decoding="async"
      className="garden-water-can"
      onError={() => setFailed(true)}
    />
  );
}

export default function DailyMissionsWidget() {
  const { pick } = useLanguage();
  const { showToast } = useToast();
  const state = useMissions();
  const [selectedCompanionId, setSelectedCompanionId] = useState(null);
  const [openHint, setOpenHint] = useState(null);
  const zodiacInfo = getFeaturedZodiac();
  const guardian = zodiacInfo.featured;

  const claimedCount = getClaimedCount(state);
  const stageInfo = PLANT_STAGES.find((s) => s.stage === state.plantStage) || PLANT_STAGES[0];
  const unlockedSet = new Set(state.unlockedCompanions || []);
  const unlockedCount = unlockedSet.size;
  const selectedCompanion = COMPANIONS.find((c) => c.id === selectedCompanionId) || null;
  const canHarvest = state.plantGrowth >= 100;
  const canWater = state.water > 0 && !canHarvest;

  const onClaim = (key) => {
    const res = claimMissionReward(key);
    if (!res) return;
    playReward();
    showToast(pick(`+${res.xp} XP · +${res.coins} Xu · +${res.water} Nước`, `+${res.xp} XP · +${res.coins} 金币 · +${res.water} 水滴`));
  };

  const onOpenChest = (tier) => {
    const res = openDailyChest(tier);
    if (!res) return;
    playReward();
    showToast(pick(`Mở ${res.labelVi}: +${res.coins} Xu · +${res.water} Nước`, `开启${res.labelZh}：+${res.coins} 金币 · +${res.water} 水滴`));
  };

  const onWater = () => {
    const res = waterNiNiPlant();
    if (!res) return;
    if (res.plantGrowth >= 100) playReward();
    else playWater();
    showToast(
      res.plantGrowth >= 100
        ? pick(`Cây chín rộ! +${WATER_COIN_REWARD} Xu — thu hoạch ngay!`, `成熟啦！+${WATER_COIN_REWARD} 金币 — 点击收获！`)
        : pick(`+${WATER_COIN_REWARD} Xu · Cây lớn ${res.plantGrowth}%`, `+${WATER_COIN_REWARD} 金币 · 成长 ${res.plantGrowth}%`)
    );
  };

  const onHarvest = () => {
    const res = harvestNiNiPlant();
    if (!res) return;
    playReward();
    showToast(
      pick(
        `Thu hoạch +${res.bonusCoins} Xu! Dùng ${COMPANION_UNLOCK_COST} Xu để mở Linh thú.`,
        `收获 +${res.bonusCoins} 金币！攒够 ${COMPANION_UNLOCK_COST} 金币即可解锁灵兽。`
      )
    );
  };

  const onUnlockCompanion = (companionId) => {
    const res = unlockCompanion(companionId);
    if (!res) return;
    playReward();
    showToast(
      pick(
        `Đã mở khóa ${res.companion.nameVi}! (-${res.cost} Xu)`,
        `已解锁「${res.companion.nameZh}」！（-${res.cost} 金币）`
      )
    );
  };

  return (
    <section className="home-section">
      <div className="missions-head-row">
        <h2>{pick('Nhiệm vụ hôm nay', '今日任务')}</h2>
        <div className="missions-wallet" aria-label={pick('Phần thưởng', '奖励')}>
          <div
            className={`hint-chip-wrap ${openHint === 'coins' ? 'is-open' : ''}`}
            onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setOpenHint(null); }}
          >
            <button
              type="button"
              className="wallet-chip hint-chip-trigger"
              aria-label={pick('Xu thưởng — xem cách nhận', '金币 — 查看获取方式')}
              aria-describedby="hint-coins-home"
              aria-expanded={openHint === 'coins'}
              onClick={() => setOpenHint((v) => (v === 'coins' ? null : 'coins'))}
            >
              🪙 {state.coins}
            </button>
            <div id="hint-coins-home" className="hint-popover hint-popover--align-start-mobile" role="tooltip">
              <strong>{pick('Cách nhận Xu', '如何获得金币')}</strong>
              <ul>
                <li>{pick('Nhiệm vụ ngày & rương: tối đa 10 Xu/ngày', '每日任务与宝箱：每日最多 10 金币')}</li>
                <li>{pick('Tưới Vườn Ni Ni: +2 Xu mỗi lần', '给小园浇水：每次 +2 金币')}</li>
                <li>{pick('Thu hoạch cây: +50 Xu · 200 Xu mở 1 Linh thú', '收获红果：+50 金币 · 200 金币解锁 1 只灵兽')}</li>
              </ul>
            </div>
          </div>

          <div
            className={`hint-chip-wrap ${openHint === 'water' ? 'is-open' : ''}`}
            onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setOpenHint(null); }}
          >
            <button
              type="button"
              className="wallet-chip hint-chip-trigger"
              aria-label={pick('Giọt nước — xem cách nhận', '水滴 — 查看获取方式')}
              aria-describedby="hint-water-home"
              aria-expanded={openHint === 'water'}
              onClick={() => setOpenHint((v) => (v === 'water' ? null : 'water'))}
            >
              💧 {state.water}
            </button>
            <div id="hint-water-home" className="hint-popover" role="tooltip">
              <strong>{pick('Cách nhận Giọt nước', '如何获得水滴')}</strong>
              <ul>
                <li>{pick('Hoàn thành nhiệm vụ ngày & mở rương: tối đa 10 giọt/ngày', '完成每日任务并开宝箱：每日最多 10 滴水')}</li>
                <li>{pick('Tưới cây không giới hạn miễn còn nước', '有水滴即可随时浇水，无次数上限')}</li>
                <li>{pick('Đủ 50 lần tưới cây chín rộ để thu hoạch', '累计浇水 50 次即可成熟收获')}</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Tier 1: Clean floating Đinh Mùi 2027 Guardian (no box frame / no gradient wall) */}
      <div className="zodiac-float-row">
        <CompanionImage
          id="char_slime_goat_2027"
          src={guardian.image}
          alt={pick(`${guardian.nameVi} ${zodiacInfo.featuredYear}`, `${guardian.nameZh} ${zodiacInfo.featuredYear}`)}
          unlocked
          size={88}
          className="companion-cutout zodiac-cutout"
        />
        <div className="zodiac-float-copy">
          <div className="zodiac-float-title">
            {zodiacInfo.featuredYear} · {pick(guardian.branchVi, guardian.branchZh)}
          </div>
          <p>{pick(guardian.blessingVi, guardian.blessingZh)}</p>
        </div>
        <Link to="/arcade" className="btn btn-sm btn-outline zodiac-arcade-cta">
          {pick('Bắn từ →', '词汇战机 →')}
        </Link>
      </div>

      <div className="missions-shell">
        <div className="card mission-card">
          <div className="chest-track-box">
            <div className="chest-track-top">
              <strong>{claimedCount}/3</strong>
              <span>{pick('Mốc rương · 10 Xu & 10 Nước/ngày', '宝箱进度 · 每日共 10 金币 / 10 水滴')}</span>
            </div>
            <div className="chest-track">
              <div className="chest-bar">
                <div style={{ width: `${Math.round((claimedCount / 3) * 100)}%` }} />
              </div>
              {(['bronze', 'gold']).map((tier) => {
                const cfg = CHEST_REWARDS[tier];
                const opened = state.chestsClaimed[tier];
                const ready = !opened && claimedCount >= cfg.need;
                const chestState = opened ? 'opened' : ready ? 'ready' : 'locked';
                return (
                  <button
                    key={tier}
                    type="button"
                    data-sfx="custom"
                    disabled={!ready}
                    onClick={() => onOpenChest(tier)}
                    className={`chest-btn chest-${chestState}`}
                    title={`${pick(cfg.labelVi, cfg.labelZh)} (+${cfg.coins} Xu, +${cfg.water} Nước)`}
                  >
                    <RewardChestSvg state={chestState} tier={tier} />
                    <small>{opened ? pick('Đã mở', '已开') : ready ? pick('Mở', '领取') : `${cfg.need}/3`}</small>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mission-list">
            {DAILY_MISSIONS.map((m) => {
              const cur = Math.min(m.target, state.counts[m.key] || 0);
              const pct = Math.round((cur / m.target) * 100);
              const isClaimed = state.claimed[m.key];
              const isReady = !isClaimed && cur >= m.target;
              const shortTitle = SHORT_TITLES[m.key];
              return (
                <div key={m.key} className={`mission-row ${isClaimed ? 'is-claimed' : isReady ? 'is-ready' : ''}`}>
                  <div className="mission-body">
                    <div className="mission-title-line">
                      <strong>{shortTitle ? pick(shortTitle.vi, shortTitle.zh) : pick(m.titleVi, m.titleZh)}</strong>
                      <span className="mission-counter">{cur}/{m.target}</span>
                    </div>
                    <div className="progress-bar mission-progress">
                      <div style={{ width: `${pct}%` }} />
                    </div>
                    <span className="mission-reward-line">+{m.coins} Xu · +{m.water} Nước</span>
                  </div>
                  <div className="mission-action">
                    {isClaimed ? (
                      <span className="mission-done-badge">✓</span>
                    ) : isReady ? (
                      <button type="button" data-sfx="custom" className="btn btn-sm btn-gold" onClick={() => onClaim(m.key)}>
                        {pick('Nhận', '领取')}
                      </button>
                    ) : (
                      <Link to={m.to} className="btn btn-sm btn-outline">→</Link>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <aside className="card garden-card">
          <div className="garden-header">
            <strong>{pick('Vườn Ni Ni', 'Ni Ni 小园')}</strong>
            <span className="garden-harvest-count">{pick(`Thu hoạch: ${state.harvestCount}`, `收获 ${state.harvestCount}`)}</span>
          </div>
          <div className="garden-stage">
            <GardenVisual
              plantGrowth={state.plantGrowth}
              plantStage={state.plantStage}
              alt={pick(stageInfo.nameVi, stageInfo.nameZh)}
            />
            <div className="garden-stage-name">{pick(stageInfo.nameVi, stageInfo.nameZh)}</div>
          </div>
          <div className="progress-bar garden-bar">
            <div style={{ width: `${state.plantGrowth}%` }} />
          </div>
          <div className="garden-meta">
            <span>{state.plantGrowth}% ({Math.round(state.plantGrowth / WATER_GROWTH_STEP)}/{WATERINGS_TO_MATURE})</span>
            <span>{pick(`+${WATER_COIN_REWARD} Xu / lần`, `+${WATER_COIN_REWARD} 金币/次`)}</span>
          </div>
          {canHarvest ? (
            <button type="button" data-sfx="custom" className="btn btn-gold garden-btn" onClick={onHarvest}>
              {pick(`Thu hoạch (+${HARVEST_COIN_REWARD} Xu)`, `收获 (+${HARVEST_COIN_REWARD} 金币)`)}
            </button>
          ) : (
            <button type="button" data-sfx="custom" className="btn btn-secondary garden-btn garden-water-btn" disabled={!canWater} onClick={onWater}>
              <WaterCanIcon />
              <span>{canWater ? pick(`Tưới nước (+${WATER_COIN_REWARD} Xu)`, `浇水 (+${WATER_COIN_REWARD} 金币)`) : pick('Cần thêm nước', '需水滴')}</span>
              <span className="garden-water-count">{state.water}</span>
            </button>
          )}

          {/* Tier 2: Floating transparent Slime cutouts */}
          <div className="companion-strip-box">
            <div className="companion-strip-head">
              <span>{pick(`Linh thú ${unlockedCount}/${COMPANIONS.length}`, `灵兽 ${unlockedCount}/${COMPANIONS.length}`)}</span>
              <Link to="/progress" className="companion-more-link">{pick(`${COMPANION_UNLOCK_COST} Xu · Xem →`, `${COMPANION_UNLOCK_COST} 金币 · 图鉴 →`)}</Link>
            </div>
            <div className="companion-strip">
              {COMPANIONS.map((c) => {
                const isUnlocked = unlockedSet.has(c.id);
                const active = selectedCompanionId === c.id;
                return (
                  <button
                    key={c.id}
                    type="button"
                    className={`companion-pill ${isUnlocked ? 'is-unlocked' : 'is-locked'} ${active ? 'is-active' : ''}`}
                    title={isUnlocked ? pick(c.nameVi, c.nameZh) : pick('Chưa mở khóa', '未解锁')}
                    onClick={() => setSelectedCompanionId(active ? null : c.id)}
                  >
                    <CompanionImage
                      id={c.id}
                      src={c.image}
                      alt={isUnlocked ? pick(c.nameVi, c.nameZh) : pick('Linh thú chưa mở', '未解锁灵兽')}
                      unlocked={isUnlocked}
                      size={44}
                      className="companion-cutout"
                    />
                  </button>
                );
              })}
            </div>
            {selectedCompanion && (
              <div className="companion-tip-box">
                {unlockedSet.has(selectedCompanion.id) ? (
                  <>
                    <strong>{pick(selectedCompanion.nameVi, selectedCompanion.nameZh)}</strong>
                    <small>{pick(selectedCompanion.cultureTipVi, selectedCompanion.cultureTipZh)}</small>
                  </>
                ) : (
                  <div className="companion-unlock-row">
                    <small>
                      {pick(TOPIC_LABELS[selectedCompanion.topic]?.vi, TOPIC_LABELS[selectedCompanion.topic]?.zh)} · {state.coins}/{COMPANION_UNLOCK_COST} Xu
                    </small>
                    <button
                      type="button"
                      data-sfx="custom"
                      className="btn btn-sm btn-gold"
                      disabled={state.coins < COMPANION_UNLOCK_COST}
                      onClick={() => onUnlockCompanion(selectedCompanion.id)}
                    >
                      {state.coins >= COMPANION_UNLOCK_COST
                        ? pick(`Mở khóa (${COMPANION_UNLOCK_COST} Xu)`, `解锁 (${COMPANION_UNLOCK_COST} 金币)`)
                        : pick(`Cần ${COMPANION_UNLOCK_COST} Xu (thiếu ${COMPANION_UNLOCK_COST - state.coins})`, `需 ${COMPANION_UNLOCK_COST} 金币（差 ${COMPANION_UNLOCK_COST - state.coins}）`)}
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </aside>
      </div>
    </section>
  );
}
