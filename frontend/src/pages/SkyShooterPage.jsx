import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Badge from '../components/common/Badge';
import Button from '../components/common/Button';
import { useVocabulary } from '../hooks/useVocabulary';
import { useProgress } from '../hooks/useProgress';
import { useLanguage } from '../hooks/useLanguage';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { speak, stopAll } from '../services/audio';
import { getUserCefrLevel } from '../services/storage';
import { getMissionState, recordArcadeSession } from '../services/missions';
import { matchesLevel } from '../utils/helpers';

const FALLBACK_BANK = [
  { id: 'fb1', zh: '你好', pinyin: 'nǐ hǎo', vi: 'Xin chào', level: 'A1' },
  { id: 'fb2', zh: '茶', pinyin: 'chá', vi: 'Trà', level: 'A1' },
  { id: 'fb3', zh: '谢谢', pinyin: 'xièxie', vi: 'Cảm ơn', level: 'A1' },
  { id: 'fb4', zh: '买', pinyin: 'mǎi', vi: 'Mua', level: 'A1' },
  { id: 'fb5', zh: '卖', pinyin: 'mài', vi: 'Bán', level: 'A1' },
  { id: 'fb6', zh: '河粉', pinyin: 'héfěn', vi: 'Phở', level: 'A1' },
  { id: 'fb7', zh: '朋友', pinyin: 'péngyou', vi: 'Bạn bè', level: 'A1' },
  { id: 'fb8', zh: '水', pinyin: 'shuǐ', vi: 'Nước', level: 'A1' }
];

const LEVEL_OPTIONS = ['all', 'A1', 'A2', 'B1', 'B2', 'C1'];
const CANVAS_W = 860;
const CANVAS_H = 470;
const SHIP_Y = 408;

const toSvgDataUri = (svg) =>
  `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg.trim())}`;

const SHIP_SKINS = {
  star: {
    labelVi: 'Falcon Xanh',
    labelZh: '蓝隼战机',
    bullet: '#7dd3fc',
    accent: '#38bdf8',
    flash: '#fde047',
    src: toSvgDataUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 140" fill="none"><path d="M60 6 L70 36 L82 54 L112 62 L106 86 L86 92 L104 106 L96 114 L78 104 L60 112 L42 104 L24 114 L16 106 L34 92 L14 86 L8 62 L38 54 L50 36 Z" fill="#2563eb" stroke="#0f172a" stroke-width="3"/><path d="M60 8 L69 40 L76 74 L68 106 L60 110 L52 106 L44 74 L51 40 Z" fill="#f8fafc"/><ellipse cx="60" cy="48" rx="6" ry="13" fill="#7dd3fc"/></svg>`)
  },
  lantern: {
    labelVi: 'Vanguard Vàng',
    labelZh: '金焰战机',
    bullet: '#fde047',
    accent: '#f59e0b',
    flash: '#fb7185',
    src: toSvgDataUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 140" fill="none"><path d="M60 6 L72 34 L86 58 L115 92 L106 106 L84 96 L96 116 L84 118 L72 102 L60 110 L48 102 L36 118 L24 116 L36 96 L14 106 L5 92 L34 58 L48 34 Z" fill="#d97706" stroke="#451a03" stroke-width="3"/><path d="M60 6 L70 36 L79 74 L68 104 L60 108 L52 104 L41 74 L50 36 Z" fill="#fef3c7"/><ellipse cx="60" cy="48" rx="6" ry="13" fill="#ef4444"/></svg>`)
  },
  jade: {
    labelVi: 'Ngọc Bạc A-01',
    labelZh: '翠玉战机',
    bullet: '#5eead4',
    accent: '#10b981',
    flash: '#a7f3d0',
    src: toSvgDataUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 140" fill="none"><path d="M60 8 L69 36 L82 60 L114 96 L108 106 L86 92 L82 110 L72 110 L68 96 L60 112 L52 96 L48 110 L38 110 L34 92 L12 106 L6 96 L38 60 L51 36 Z" fill="#e2e8f0" stroke="#0f172a" stroke-width="3"/><ellipse cx="60" cy="48" rx="7.5" ry="16" fill="#0f766e"/></svg>`)
  }
};

const plainKey = (s) => String(s || '').toLowerCase().replace(/[（(].*?[)）]/g, '').replace(/\s+/g, ' ').trim();
const shortLabel = (s, max = 18) => {
  const clean = String(s || '').replace(/\s*[（(][^）)]*[）)]/g, '').trim();
  return clean.length > max ? `${clean.slice(0, max - 1)}…` : clean;
};

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function mapVocabItem(x, isLearningZh) {
  const targetWord = String(x.word || '').trim();
  const cue = String(isLearningZh ? x.meaning_vi : x.meaning_zh || '').trim();
  const cleanCue = cue.replace(/\s*[（(][^）)]*[）)]/g, '').trim();
  return {
    id: `${isLearningZh ? 'zh' : 'vi'}_${x.id}`,
    rawId: x.id,
    word: targetWord,
    sub: isLearningZh ? x.pinyin || '' : '',
    cue: cleanCue,
    label: shortLabel(targetWord, isLearningZh ? 8 : 17),
    normWord: plainKey(targetWord),
    normCue: plainKey(cleanCue)
  };
}

function isUsableArcadeItem(x, isLearningZh) {
  return x.word && x.cue && x.word.length <= (isLearningZh ? 8 : 22) && x.cue.length <= 28;
}

function buildFallbackPool(isLearningZh) {
  return FALLBACK_BANK.map((x) => ({
    id: x.id,
    rawId: x.id,
    word: isLearningZh ? x.zh : x.vi,
    sub: isLearningZh ? x.pinyin : '',
    cue: isLearningZh ? x.vi : x.zh,
    label: isLearningZh ? x.zh : x.vi,
    normWord: plainKey(isLearningZh ? x.zh : x.vi),
    normCue: plainKey(isLearningZh ? x.vi : x.zh)
  }));
}

function buildArcadePool(items, isLearningZh, level, poolMode, learned, review, mistakeCounts) {
  const allValid = (items || [])
    .map((x) => ({ raw: x, mapped: mapVocabItem(x, isLearningZh) }))
    .filter(({ mapped }) => isUsableArcadeItem(mapped, isLearningZh));

  const levelMapped = allValid
    .filter(({ raw }) => level === 'all' || matchesLevel(raw, level))
    .map(({ mapped }) => mapped);

  const fallback = buildFallbackPool(isLearningZh);

  if (poolMode === 'learned') {
    const learnedEntries = allValid
      .filter(({ raw }) => (
        (learned && learned.has(raw.id)) ||
        (review && review.has(raw.id)) ||
        ((mistakeCounts && mistakeCounts[raw.id]) || 0) > 0
      ))
      .sort((a, b) => {
        const aRev = review && review.has(a.raw.id) ? 1 : 0;
        const bRev = review && review.has(b.raw.id) ? 1 : 0;
        if (aRev !== bRev) return bRev - aRev;
        const aErr = (mistakeCounts && mistakeCounts[a.raw.id]) || 0;
        const bErr = (mistakeCounts && mistakeCounts[b.raw.id]) || 0;
        return bErr - aErr;
      })
      .map(({ mapped }) => mapped);

    const learnedCount = learnedEntries.length;
    if (learnedCount >= 6) {
      return { pool: learnedEntries, sourceKind: 'learned', learnedCount };
    }
    if (learnedCount > 0) {
      const seen = new Set(learnedEntries.map((x) => x.id));
      const padSource = levelMapped.length ? levelMapped : allValid.map(({ mapped }) => mapped);
      const combined = [...learnedEntries];
      for (const item of shuffle(padSource)) {
        if (seen.has(item.id)) continue;
        seen.add(item.id);
        combined.push(item);
        if (combined.length >= 12) break;
      }
      if (combined.length < 6) {
        for (const item of fallback) {
          if (seen.has(item.id)) continue;
          seen.add(item.id);
          combined.push(item);
        }
      }
      return { pool: combined, sourceKind: 'learned_padded', learnedCount };
    }
    return {
      pool: levelMapped.length >= 6 ? levelMapped : fallback,
      sourceKind: 'learned_empty',
      learnedCount: 0
    };
  }

  return {
    pool: levelMapped.length >= 6 ? levelMapped : fallback,
    sourceKind: 'level',
    learnedCount: 0
  };
}

function makeWave(pool, prevId) {
  const candidates = pool.filter((x) => x.id !== prevId);
  const target = (candidates.length ? candidates : pool)[Math.floor(Math.random() * (candidates.length || pool.length))];

  const seenWords = new Set([target.normWord]);
  const seenCues = new Set([target.normCue]);
  const distractors = [];
  for (const item of shuffle(pool)) {
    if (item.id === target.id) continue;
    if (seenWords.has(item.normWord) || seenCues.has(item.normCue)) continue;
    if (item.normCue.includes(target.normCue) || target.normCue.includes(item.normCue)) continue;
    seenWords.add(item.normWord);
    seenCues.add(item.normCue);
    distractors.push(item);
    if (distractors.length === 3) break;
  }

  // Top up safely if pool is very small
  if (distractors.length < 3) {
    for (const item of shuffle(pool)) {
      if (item.id === target.id || distractors.some((d) => d.id === item.id)) continue;
      distractors.push(item);
      if (distractors.length === 3) break;
    }
  }

  const choices = shuffle([target, ...distractors]).slice(0, 4);
  const laneW = CANVAS_W / 4;
  const targets = choices.map((item, i) => ({
    lane: i,
    item,
    ok: item.id === target.id,
    label: item.label,
    sub: item.sub,
    x: laneW * i + laneW / 2,
    y: 66 + (i % 2) * 20,
    vy: 24,
    w: 184,
    h: item.sub ? 70 : 58
  }));

  return { target, targets };
}

function drawStarfield(ctx) {
  ctx.fillStyle = '#0B132B';
  ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);
  // Subtle static stars (deterministic coordinates so no flicker)
  ctx.fillStyle = 'rgba(255,255,255,0.45)';
  for (let i = 0; i < 34; i++) {
    const sx = (i * 197 + 41) % CANVAS_W;
    const sy = (i * 131 + 23) % (CANVAS_H - 60);
    ctx.fillRect(sx, sy, i % 3 === 0 ? 2.5 : 1.5, i % 3 === 0 ? 2.5 : 1.5);
  }
  // Subtle danger line above ship
  ctx.strokeStyle = 'rgba(248, 113, 113, 0.28)';
  ctx.setLineDash([8, 8]);
  ctx.beginPath();
  ctx.moveTo(20, SHIP_Y - 52);
  ctx.lineTo(CANVAS_W - 20, SHIP_Y - 52);
  ctx.stroke();
  ctx.setLineDash([]);
}

function drawFallbackShip(ctx, accent) {
  ctx.fillStyle = accent;
  ctx.beginPath();
  ctx.moveTo(0, -44);
  ctx.lineTo(36, 26);
  ctx.lineTo(0, 12);
  ctx.lineTo(-36, 26);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#F8FAFC';
  ctx.beginPath();
  ctx.moveTo(0, -34);
  ctx.lineTo(10, 14);
  ctx.lineTo(-10, 14);
  ctx.closePath();
  ctx.fill();
}

export default function SkyShooterPage() {
  const { items } = useVocabulary();
  const { learned, review, mistakeCounts } = useProgress();
  const { isLearningZh, speechLang, pick } = useLanguage();
  useDocumentTitle('Vietninie • ' + pick('Bắn từ', '词汇战机'));

  const initialMission = useMemo(() => getMissionState(), []);
  const [skin, setSkin] = useState(initialMission.shipSkin || 'star');
  const [poolMode, setPoolMode] = useState('learned');
  const [level, setLevel] = useState(() => getUserCefrLevel() || 'all');
  const [soundOn, setSoundOn] = useState(true);
  const [bestScore, setBestScore] = useState(initialMission.bestShooterScore || 0);
  const [claimedToday, setClaimedToday] = useState(Boolean(initialMission.arcadeRewardClaimedToday));

  const { pool, sourceKind, learnedCount } = useMemo(
    () => buildArcadePool(items, isLearningZh, level, poolMode, learned, review, mistakeCounts),
    [items, isLearningZh, level, poolMode, learned, review, mistakeCounts]
  );

  const canvasRef = useRef(null);
  const gameRef = useRef(null);
  const spritesRef = useRef({});
  const soundRef = useRef(soundOn);
  const speechLangRef = useRef(speechLang);
  const keysRef = useRef({ left: false, right: false });
  const lastHudKeyRef = useRef('');

  useEffect(() => { soundRef.current = soundOn; }, [soundOn]);
  useEffect(() => { speechLangRef.current = speechLang; }, [speechLang]);

  const [hud, setHud] = useState({
    time: 60,
    score: 0,
    combo: 0,
    hits: 0,
    shots: 0,
    acc: 0,
    promptCue: '',
    lanes: [],
    ended: false,
    passed: false,
    rewarded: false
  });

  useEffect(() => {
    Object.entries(SHIP_SKINS).forEach(([k, cfg]) => {
      const img = new Image();
      img.src = cfg.src;
      img.onload = () => { spritesRef.current[k] = img; };
    });
    return () => stopAll();
  }, []);

  const syncHudIfChanged = useCallback((g, force = false) => {
    const time = Math.ceil(Math.max(0, g.time));
    const acc = g.shots > 0 ? Math.round((g.hits / g.shots) * 100) : 0;
    const key = `${time}|${g.score}|${g.combo}|${g.hits}|${g.shots}|${g.target?.id}|${g.ended}`;
    if (!force && lastHudKeyRef.current === key) return;
    lastHudKeyRef.current = key;
    setHud({
      time,
      score: g.score,
      combo: g.combo,
      hits: g.hits,
      shots: g.shots,
      acc,
      promptCue: g.target?.cue || '',
      lanes: g.targets.map((t) => ({ lane: t.lane, label: t.label, id: t.item.id })),
      ended: g.ended,
      passed: g.passed,
      rewarded: g.rewarded
    });
  }, []);

  const startRound = useCallback((chosenSkin = skin) => {
    stopAll();
    const w = makeWave(pool, null);
    const g = {
      skin: chosenSkin,
      pool,
      time: 60,
      score: 0,
      combo: 0,
      shots: 0,
      hits: 0,
      shipX: CANVAS_W / 2,
      targetShipX: CANVAS_W / 2,
      shipTilt: 0,
      shipY: SHIP_Y,
      aim: -Math.PI / 2,
      muzzle: 0,
      bullets: [],
      particles: [],
      target: w.target,
      targets: w.targets,
      ended: false,
      passed: false,
      rewarded: false,
      lastTs: performance.now()
    };
    gameRef.current = g;
    syncHudIfChanged(g, true);
  }, [pool, skin, syncHudIfChanged]);

  const fireTwinBolts = useCallback((g, tx, ty, tg = null) => {
    const angle = Math.atan2(ty - (g.shipY - 26), tx - g.shipX);
    g.aim = angle;
    g.muzzle = 0.12;
    g.shots += 1;
    const speed = 1580;
    const vx = Math.cos(angle) * speed;
    const vy = Math.sin(angle) * speed;
    // Twin wing bolts (offset ±16px) sharing the shot outcome tag
    const shotId = `${Date.now()}_${Math.random()}`;
    g.bullets.push(
      { shotId, isPrimary: true, x: g.shipX - 16, y: g.shipY - 28, tx: tx - 10, ty, vx, vy, tg, trail: [] },
      { shotId, isPrimary: false, x: g.shipX + 16, y: g.shipY - 28, tx: tx + 10, ty, vx, vy, tg, trail: [] }
    );
  }, []);

  const fireAtTarget = useCallback((tg, clickX) => {
    const g = gameRef.current;
    if (!g || g.ended) return;
    const tx = tg ? tg.x : Math.max(48, Math.min(CANVAS_W - 48, clickX ?? g.shipX));
    const ty = tg ? tg.y : 120;
    g.targetShipX = Math.max(54, Math.min(CANVAS_W - 54, tx));
    fireTwinBolts(g, tx, ty, tg);
  }, [fireTwinBolts]);

  const fireStraightUp = useCallback(() => {
    const g = gameRef.current;
    if (!g || g.ended) return;
    const laneW = CANVAS_W / 4;
    const laneIdx = Math.max(0, Math.min(3, Math.floor(g.shipX / laneW)));
    const laneTarget = g.targets.find((t) => t.lane === laneIdx) || null;
    const tx = laneTarget ? laneTarget.x : g.shipX;
    const ty = laneTarget ? laneTarget.y : 40;
    fireTwinBolts(g, tx, ty, laneTarget);
  }, [fireTwinBolts]);

  const handleCanvasMove = (e) => {
    const g = gameRef.current;
    const canvas = canvasRef.current;
    if (!g || !canvas || g.ended) return;
    const r = canvas.getBoundingClientRect();
    const x = (e.clientX - r.left) * (CANVAS_W / r.width);
    g.targetShipX = Math.max(54, Math.min(CANVAS_W - 54, x));
  };

  const handleCanvasPointer = (e) => {
    const g = gameRef.current;
    const canvas = canvasRef.current;
    if (!g || !canvas || g.ended) return;
    const r = canvas.getBoundingClientRect();
    const x = (e.clientX - r.left) * (CANVAS_W / r.width);
    const y = (e.clientY - r.top) * (CANVAS_H / r.height);
    const tg = g.targets.find((t) => Math.abs(x - t.x) <= t.w / 2 + 10 && Math.abs(y - t.y) <= t.h / 2 + 12);
    fireAtTarget(tg || null, x);
  };

  // Keyboard: ArrowLeft/ArrowRight or A/D to glide, Space/Enter to fire up, 1-4 for quick lanes
  useEffect(() => {
    const onDown = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT' || e.target.tagName === 'TEXTAREA') return;
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        keysRef.current.left = true;
        return;
      }
      if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        keysRef.current.right = true;
        return;
      }
      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        fireStraightUp();
        return;
      }
      const idx = ['1', '2', '3', '4'].indexOf(e.key);
      if (idx === -1) return;
      const g = gameRef.current;
      if (g && !g.ended && g.targets[idx]) {
        fireAtTarget(g.targets[idx]);
      }
    };
    const onUp = (e) => {
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') keysRef.current.left = false;
      if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') keysRef.current.right = false;
    };
    window.addEventListener('keydown', onDown);
    window.addEventListener('keyup', onUp);
    return () => {
      window.removeEventListener('keydown', onDown);
      window.removeEventListener('keyup', onUp);
    };
  }, [fireAtTarget, fireStraightUp]);

  // Main animation loop (zero 60fps React setState)
  useEffect(() => {
    startRound(skin);
    let raf = 0;

    const loop = (ts) => {
      const g = gameRef.current;
      const canvas = canvasRef.current;
      if (!g || !canvas) return;
      const ctx = canvas.getContext('2d');
      const dt = Math.min(0.05, Math.max(0, (ts - g.lastTs) / 1000));
      g.lastTs = ts;

      if (!g.ended) {
        g.time = Math.max(0, g.time - dt);

        // Smooth keyboard gliding (ArrowLeft/ArrowRight or A/D)
        const moveDir = (keysRef.current.right ? 1 : 0) - (keysRef.current.left ? 1 : 0);
        if (moveDir !== 0) {
          g.targetShipX = Math.max(54, Math.min(CANVAS_W - 54, g.targetShipX + moveDir * 560 * dt));
        }
        const prevX = g.shipX;
        g.shipX += (g.targetShipX - g.shipX) * Math.min(1, dt * 14);
        const vxShip = dt > 0 ? (g.shipX - prevX) / dt : 0;
        const desiredTilt = Math.max(-0.24, Math.min(0.24, vxShip / 1400));
        g.shipTilt += (desiredTilt - g.shipTilt) * Math.min(1, dt * 12);

        for (const tg of g.targets) {
          tg.y += tg.vy * dt;
          if (tg.y + tg.h / 2 >= SHIP_Y - 52) {
            g.combo = 0;
            const nw = makeWave(g.pool, g.target.id);
            g.target = nw.target;
            g.targets = nw.targets;
            break;
          }
        }

        const nextBullets = [];
        const resolvedShots = new Set();
        for (const b of g.bullets) {
          const trail = [...(b.trail || []), { x: b.x, y: b.y }].slice(-6);
          b.x += b.vx * dt;
          b.y += b.vy * dt;
          b.trail = trail;

          if (Math.hypot(b.tx - b.x, b.ty - b.y) <= 32) {
            if (b.isPrimary && !resolvedShots.has(b.shotId)) {
              resolvedShots.add(b.shotId);
              if (b.tg?.ok) {
                g.hits += 1;
                g.combo += 1;
                g.score += 100 + g.combo * 20;
                if (soundRef.current && b.tg.item?.word) {
                  speak(b.tg.item.word, speechLangRef.current, { bypassDedup: true });
                }
                for (let i = 0; i < 8; i++) {
                  const a = (Math.PI * 2 * i) / 8;
                  g.particles.push({ x: b.tx, y: b.ty, vx: Math.cos(a) * 140, vy: Math.sin(a) * 140, life: 0.35, color: '#4ADE80' });
                }
                const nw = makeWave(g.pool, g.target.id);
                g.target = nw.target;
                g.targets = nw.targets;
              } else if (b.tg) {
                g.combo = 0;
                g.score = Math.max(0, g.score - 25);
                for (let i = 0; i < 6; i++) {
                  const a = (Math.PI * 2 * i) / 6;
                  g.particles.push({ x: b.tx, y: b.ty, vx: Math.cos(a) * 110, vy: Math.sin(a) * 110, life: 0.3, color: '#F87171' });
                }
              }
            }
          } else if (b.y > -20 && b.y < CANVAS_H + 20 && b.x > -20 && b.x < CANVAS_W + 20) {
            nextBullets.push(b);
          }
        }
        g.bullets = nextBullets;

        g.particles = g.particles
          .map((p) => ({ ...p, x: p.x + p.vx * dt, y: p.y + p.vy * dt, life: p.life - dt }))
          .filter((p) => p.life > 0);

        if (g.time <= 0) {
          g.ended = true;
          const res = recordArcadeSession({ score: g.score, hits: g.hits, shots: g.shots, shipSkin: g.skin });
          g.passed = res.passed;
          g.rewarded = res.rewarded;
          setBestScore(res.state.bestShooterScore || 0);
          setClaimedToday(Boolean(res.state.arcadeRewardClaimedToday));
          syncHudIfChanged(g, true);
        } else {
          syncHudIfChanged(g, false);
        }
      }

      const cfg = SHIP_SKINS[g.skin] || SHIP_SKINS.star;
      drawStarfield(ctx);

      // Draw target boxes
      for (const tg of g.targets) {
        ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
        ctx.strokeStyle = cfg.accent;
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.roundRect(tg.x - tg.w / 2, tg.y - tg.h / 2, tg.w, tg.h, 12);
        ctx.fill();
        ctx.stroke();

        // Key shortcut badge (1-4)
        ctx.fillStyle = 'rgba(255,255,255,0.16)';
        ctx.beginPath();
        ctx.roundRect(tg.x - tg.w / 2 + 8, tg.y - tg.h / 2 + 6, 20, 18, 5);
        ctx.fill();
        ctx.fillStyle = cfg.bullet;
        ctx.font = '800 11px system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(String(tg.lane + 1), tg.x - tg.w / 2 + 18, tg.y - tg.h / 2 + 19);

        ctx.fillStyle = '#F8FAFC';
        ctx.font = tg.sub ? '800 22px system-ui, sans-serif' : '800 17px system-ui, sans-serif';
        ctx.fillText(tg.label, tg.x, tg.sub ? tg.y + 4 : tg.y + 7);
        if (tg.sub) {
          ctx.fillStyle = '#CBD5E1';
          ctx.font = '600 12px system-ui, sans-serif';
          ctx.fillText(tg.sub, tg.x, tg.y + 23);
        }
      }

      // Draw twin wing bolts with glowing trails
      for (const b of g.bullets) {
        if (b.trail && b.trail.length > 1) {
          for (let i = 1; i < b.trail.length; i++) {
            const alpha = (i / b.trail.length) * 0.55;
            ctx.strokeStyle = cfg.bullet;
            ctx.globalAlpha = alpha;
            ctx.lineWidth = (i / b.trail.length) * 5;
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.moveTo(b.trail[i - 1].x, b.trail[i - 1].y);
            ctx.lineTo(b.trail[i].x, b.trail[i].y);
            ctx.stroke();
          }
          ctx.globalAlpha = 1;
        }
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(b.x, b.y, 4.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = cfg.bullet;
        ctx.lineWidth = 2.5;
        ctx.stroke();
      }

      // Draw hit particles
      for (const p of g.particles) {
        ctx.globalAlpha = Math.max(0, p.life / 0.35);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 4, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // Draw ship sprite with gentle lateral banking tilt + dual wing muzzle flashes
      const sprite = spritesRef.current[g.skin];
      ctx.save();
      ctx.translate(g.shipX, g.shipY);
      ctx.rotate(g.shipTilt || 0);
      if (sprite) ctx.drawImage(sprite, -42, -50, 84, 100);
      else drawFallbackShip(ctx, cfg.accent);
      if (g.muzzle > 0) {
        g.muzzle = Math.max(0, g.muzzle - dt);
        const rFlash = 10 * (g.muzzle / 0.12);
        ctx.fillStyle = cfg.flash;
        ctx.beginPath();
        ctx.arc(-16, -36, rFlash, 0, Math.PI * 2);
        ctx.arc(16, -36, rFlash, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      raf = requestAnimationFrame(loop);
    };

    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [skin, startRound, syncHudIfChanged]);

  return (
    <section className="section-block">
      <div className="container sky-shooter-shell">
        <div className="page-head">
          <div>
            <Button size="sm" variant="outline" to="/practice" style={{ marginBottom: 8 }}>
              {pick('← Quay lại Luyện tập', '← 返回练习中心')}
            </Button>
            <h1 className="page-title">{pick('Bắn từ', '词汇战机')}</h1>
            <p className="page-sub">
              {pick('Ôn từ đã học · bấm 1–4 hoặc chạm.', '复习已学词汇 · 按 1–4 或点击。')}
            </p>
            {sourceKind === 'learned' && (
              <span className="pastel-chip chip-jade" style={{ marginTop: 6 }}>
                {pick(`Nguồn: ${learnedCount} từ đã học`, `词源：${learnedCount} 个已学词`)}
              </span>
            )}
            {sourceKind === 'learned_padded' && (
              <span className="pastel-chip chip-amber" style={{ marginTop: 6 }}>
                {pick(`Ôn ${learnedCount} từ đã học + bổ sung`, `复习 ${learnedCount} 已学词 + 补充`)}
              </span>
            )}
            {sourceKind === 'learned_empty' && (
              <span className="pastel-chip chip-muted" style={{ marginTop: 6 }}>
                {pick('Chưa đánh dấu từ đã học — đang dùng từ theo cấp độ.', '暂无已学词汇，当前按等级练习。')}
              </span>
            )}
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
            <Badge variant="gold">🏆 {pick(`Kỷ lục: ${bestScore}`, `最高分: ${bestScore}`)}</Badge>
            {claimedToday && <Badge variant="jade">✓ {pick('Đã nhận thưởng hôm nay', '今日奖励已领')}</Badge>}
          </div>
        </div>

        <div className="card shooter-hud-bar">
          <div className="shooter-stats">
            <span>⏱ <strong>{hud.time}s</strong></span>
            <span>✦ <strong>{hud.score}</strong></span>
            <span>🔥 <strong>x{hud.combo}</strong></span>
            <span>🎯 <strong>{hud.acc}%</strong> ({hud.hits}/{hud.shots})</span>
          </div>
          <div className="shooter-controls">
            <select
              aria-label={pick('Nguồn từ vựng', '词库来源')}
              value={poolMode}
              onChange={(e) => setPoolMode(e.target.value)}
              className="filter-select"
              style={{ minHeight: 36, padding: '0 10px' }}
            >
              <option value="learned">{pick('Đã học', '已学词汇')}</option>
              <option value="level">{pick('Theo cấp độ', '按等级')}</option>
            </select>
            <select
              aria-label={pick('Cấp độ', '等级')}
              value={level}
              onChange={(e) => setLevel(e.target.value)}
              className="filter-select"
              style={{ minHeight: 36, padding: '0 10px' }}
            >
              {LEVEL_OPTIONS.map((lv) => (
                <option key={lv} value={lv}>
                  {lv === 'all' ? pick('Mọi cấp', '全部等级') : lv}
                </option>
              ))}
            </select>
            <select
              aria-label={pick('Chọn tàu bay', '战机皮肤')}
              value={skin}
              onChange={(e) => setSkin(e.target.value)}
              className="filter-select"
              style={{ minHeight: 36, padding: '0 10px' }}
            >
              {Object.entries(SHIP_SKINS).map(([k, v]) => (
                <option key={k} value={k}>{pick(v.labelVi, v.labelZh)}</option>
              ))}
            </select>
            <button
              type="button"
              className={`btn btn-sm ${soundOn ? 'btn-outline' : 'btn-primary'}`}
              onClick={() => setSoundOn((v) => !v)}
            >
              {soundOn ? pick('🔊 Đọc từ', '🔊 命中朗读') : pick('🔇 Đã tắt', '🔇 已静音')}
            </button>
            <button type="button" className="btn btn-sm btn-primary" onClick={() => startRound(skin)}>
              {pick('Chơi lại', '再来一局')}
            </button>
          </div>
        </div>

        <div className="shooter-prompt-card">
          <small>{pick('MỤC TIÊU CẦN BẮN', '目标释义')}</small>
          <strong>{hud.promptCue || '…'}</strong>
        </div>

        <div className="shooter-canvas-wrap">
          <canvas
            ref={canvasRef}
            width={CANVAS_W}
            height={CANVAS_H}
            onPointerMove={handleCanvasMove}
            onClick={handleCanvasPointer}
            className="shooter-canvas"
          />
        </div>

        {/* Mobile-friendly & keyboard-synced quick fire buttons */}
        {!hud.ended && hud.lanes.length > 0 && (
          <div className="shooter-quick-lanes" role="group" aria-label={pick('Bắn nhanh theo làn', '快捷射击选项')}>
            {hud.lanes.map((lane) => (
              <button
                key={`${lane.lane}-${lane.id}`}
                type="button"
                className="btn btn-outline shooter-lane-btn"
                onClick={() => {
                  const g = gameRef.current;
                  if (g?.targets[lane.lane]) fireAtTarget(g.targets[lane.lane]);
                }}
              >
                <span className="lane-key">{lane.lane + 1}</span>
                <span>{lane.label}</span>
              </button>
            ))}
          </div>
        )}

        {hud.ended && (
          <div className="card shooter-summary-card">
            <h2>
              {hud.passed
                ? pick('🎉 Hoàn thành xuất sắc!', '🎉 挑战达标！')
                : pick('💪 Chưa đạt mốc 70% & 5 câu trúng', '💪 未达到 70% 与 5 题命中')}
            </h2>
            <p>
              {hud.rewarded
                ? pick(
                  'Đã hoàn thành nhiệm vụ Luyện tập hôm nay (+25 XP)! Về Trang chủ nhận Xu & Nước tưới cây nhé.',
                  '已完成今日练习任务 (+25 XP)！返回首页领取金币和水滴吧。'
                )
                : hud.passed
                  ? pick(
                    'Bạn đã hoàn thành mốc Bắn từ hôm nay rồi. Kỷ lục mới vẫn được lưu!',
                    '今日词汇战机奖励已达成，新最高分仍会自动保存！'
                  )
                  : pick(
                    'Hãy bắn chắc tay hơn ở lượt tiếp theo để hoàn thành nhiệm vụ Luyện tập nhé!',
                    '下一局放稳节奏，达标即可完成今日练习任务！'
                  )}
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 10, flexWrap: 'wrap', marginTop: 12 }}>
              <button type="button" className="btn btn-primary" onClick={() => startRound(skin)}>
                🔄 {pick('Chơi lại', '再来一局')}
              </button>
              <Link to="/" className="btn btn-outline">
                🌱 {pick('Về Vườn Ni Ni', '返回 Ni Ni 小园')}
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
