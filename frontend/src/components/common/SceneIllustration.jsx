import { useState } from 'react';

// ============================================================================
// ORIGINAL VIETNINIE INLINE SVG ILLUSTRATIONS
// Clean, warm, zero-external-request vector covers inspired by modern
// illustrated learning cards (coral, amber, jade, indigo, warm cream).
// ============================================================================

const COVERS = {
  vocab: {
    bg: 'linear-gradient(135deg, #FFE4E1 0%, #FFD0CB 100%)',
    darkBg: 'linear-gradient(135deg, #4A1E1B 0%, #311414 100%)',
    svg: (
      <>
        <rect x="24" y="18" width="56" height="68" rx="10" fill="#FFFFFF" stroke="#C41E17" strokeWidth="2.5" transform="rotate(-6 52 52)" />
        <rect x="38" y="14" width="58" height="70" rx="10" fill="#FFF7F6" stroke="#C41E17" strokeWidth="2.5" transform="rotate(6 67 49)" />
        <text x="67" y="54" textAnchor="middle" fontSize="26" fontWeight="800" fill="#C41E17" transform="rotate(6 67 49)">词</text>
        <line x1="50" y1="68" x2="84" y2="68" stroke="#F0A5A0" strokeWidth="4" strokeLinecap="round" transform="rotate(6 67 49)" />
        <circle cx="96" cy="24" r="6" fill="#FFC83D" stroke="#92400E" strokeWidth="2" />
      </>
    )
  },
  grammar: {
    bg: 'linear-gradient(135deg, #E8ECFF 0%, #D5DCFF 100%)',
    darkBg: 'linear-gradient(135deg, #252A54 0%, #191D3A 100%)',
    svg: (
      <>
        <rect x="18" y="20" width="84" height="60" rx="12" fill="#FFFFFF" stroke="#4F46E5" strokeWidth="2.5" />
        <rect x="28" y="32" width="22" height="10" rx="5" fill="#4F46E5" />
        <rect x="55" y="32" width="37" height="10" rx="5" fill="#C7D2FE" />
        <rect x="28" y="50" width="34" height="10" rx="5" fill="#FFC83D" />
        <rect x="67" y="50" width="25" height="10" rx="5" fill="#A5B4FC" />
        <circle cx="96" cy="22" r="8" fill="#047857" />
        <path d="m92 22 3 3 5-6" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </>
    )
  },
  practice: {
    bg: 'linear-gradient(135deg, #FEF3C7 0%, #FDE68A 100%)',
    darkBg: 'linear-gradient(135deg, #4A3712 0%, #2F220B 100%)',
    svg: (
      <>
        <circle cx="60" cy="50" r="30" fill="#FFFFFF" stroke="#D97706" strokeWidth="2.5" />
        <path d="M62 28 45 54h13l-3 18 19-26H60l2-18Z" fill="#FFC83D" stroke="#92400E" strokeWidth="2.2" strokeLinejoin="round" />
        <circle cx="28" cy="30" r="5" fill="#D7261E" />
        <circle cx="93" cy="68" r="6" fill="#047857" />
      </>
    )
  },
  journal: {
    bg: 'linear-gradient(135deg, #DCFCE7 0%, #BBF7D0 100%)',
    darkBg: 'linear-gradient(135deg, #123D2B 0%, #0D291D 100%)',
    svg: (
      <>
        <rect x="26" y="14" width="66" height="72" rx="10" fill="#FFFFFF" stroke="#047857" strokeWidth="2.5" />
        <rect x="26" y="14" width="12" height="72" rx="4" fill="#10B981" />
        <rect x="46" y="28" width="34" height="7" rx="3.5" fill="#D1FAE5" />
        <rect x="46" y="42" width="24" height="18" rx="4" fill="#FDE68A" />
        <path d="m52 51 4 4 7-8" fill="none" stroke="#92400E" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="46" y="67" width="36" height="6" rx="3" fill="#A7F3D0" />
      </>
    )
  },
  radicals: {
    bg: 'linear-gradient(135deg, #FFE4D6 0%, #FFD4BE 100%)',
    darkBg: 'linear-gradient(135deg, #4B2516 0%, #2E160D 100%)',
    svg: (
      <>
        <rect x="20" y="18" width="36" height="36" rx="8" fill="#FFFFFF" stroke="#C2410C" strokeWidth="2.2" />
        <text x="38" y="44" textAnchor="middle" fontSize="22" fontWeight="800" fill="#C2410C">氵</text>
        <rect x="64" y="18" width="36" height="36" rx="8" fill="#FFFFFF" stroke="#047857" strokeWidth="2.2" />
        <text x="82" y="44" textAnchor="middle" fontSize="22" fontWeight="800" fill="#047857">木</text>
        <rect x="42" y="48" width="36" height="36" rx="8" fill="#FFF7ED" stroke="#C41E17" strokeWidth="2.5" />
        <text x="60" y="74" textAnchor="middle" fontSize="22" fontWeight="800" fill="#C41E17">口</text>
      </>
    )
  },
  'grammar-check': {
    bg: 'linear-gradient(135deg, #FFE8E6 0%, #FFD3CE 100%)',
    darkBg: 'linear-gradient(135deg, #4A1F1D 0%, #2F1413 100%)',
    svg: (
      <>
        <rect x="16" y="22" width="76" height="54" rx="12" fill="#FFFFFF" stroke="#C41E17" strokeWidth="2.5" />
        <line x1="28" y1="40" x2="62" y2="40" stroke="#F87171" strokeWidth="5" strokeLinecap="round" strokeDasharray="6 6" />
        <line x1="28" y1="56" x2="78" y2="56" stroke="#10B981" strokeWidth="5" strokeLinecap="round" />
        <circle cx="94" cy="30" r="13" fill="#047857" stroke="#FFFFFF" strokeWidth="3" />
        <path d="m88 30 4 4 8-8" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      </>
    )
  },
  'ai-chat': {
    bg: 'linear-gradient(135deg, #E0E7FF 0%, #C7D2FE 100%)',
    darkBg: 'linear-gradient(135deg, #222952 0%, #161B38 100%)',
    svg: (
      <>
        <rect x="14" y="18" width="60" height="36" rx="14" fill="#FFFFFF" stroke="#4F46E5" strokeWidth="2.5" />
        <circle cx="32" cy="36" r="3.5" fill="#4F46E5" />
        <circle cx="44" cy="36" r="3.5" fill="#4F46E5" />
        <circle cx="56" cy="36" r="3.5" fill="#4F46E5" />
        <rect x="46" y="48" width="60" height="34" rx="14" fill="#D7261E" />
        <line x1="60" y1="61" x2="92" y2="61" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
        <line x1="60" y1="71" x2="80" y2="71" stroke="#FFC83D" strokeWidth="4" strokeLinecap="round" />
      </>
    )
  },
  pronunciation: {
    bg: 'linear-gradient(135deg, #CCFBF1 0%, #99F6E4 100%)',
    darkBg: 'linear-gradient(135deg, #113C38 0%, #0C2926 100%)',
    svg: (
      <>
        <rect x="46" y="18" width="28" height="44" rx="14" fill="#0F766E" />
        <rect x="52" y="24" width="16" height="18" rx="8" fill="#5EEAD4" opacity="0.55" />
        <path d="M36 48a24 24 0 0 0 48 0" fill="none" stroke="#0F766E" strokeWidth="4" strokeLinecap="round" />
        <line x1="60" y1="72" x2="60" y2="82" stroke="#0F766E" strokeWidth="4" strokeLinecap="round" />
        <line x1="46" y1="82" x2="74" y2="82" stroke="#0F766E" strokeWidth="4" strokeLinecap="round" />
        <path d="M22 36v18M15 41v8M98 36v18M105 41v8" stroke="#14B8A6" strokeWidth="4" strokeLinecap="round" />
      </>
    )
  },
  quiz: {
    bg: 'linear-gradient(135deg, #FEF9C3 0%, #FDE047 100%)',
    darkBg: 'linear-gradient(135deg, #4A3D10 0%, #2F260A 100%)',
    svg: (
      <>
        <path d="M40 20h40v22c0 12-9 22-20 22s-20-10-20-22V20Z" fill="#FFC83D" stroke="#92400E" strokeWidth="2.5" />
        <path d="M40 26h-10c0 12 5 18 12 18M80 26h10c0 12-5 18-12 18" fill="none" stroke="#92400E" strokeWidth="2.5" strokeLinecap="round" />
        <rect x="55" y="64" width="10" height="12" fill="#92400E" />
        <rect x="44" y="74" width="32" height="9" rx="4" fill="#92400E" />
        <path d="m60 30 3 6 6.5.9-4.7 4.5 1.1 6.5-5.9-3.1-5.9 3.1 1.1-6.5-4.7-4.5 6.5-.9Z" fill="#FFFFFF" />
      </>
    )
  },
  listening: {
    bg: 'linear-gradient(135deg, #DBEAFE 0%, #BFDBFE 100%)',
    darkBg: 'linear-gradient(135deg, #1E3254 0%, #14223A 100%)',
    svg: (
      <>
        <path d="M30 56a30 30 0 0 1 60 0" fill="none" stroke="#1D4ED8" strokeWidth="7" strokeLinecap="round" />
        <rect x="20" y="48" width="18" height="30" rx="8" fill="#1D4ED8" />
        <rect x="82" y="48" width="18" height="30" rx="8" fill="#1D4ED8" />
        <path d="M48 64v12M56 58v24M64 62v16M72 66v8" stroke="#D7261E" strokeWidth="4" strokeLinecap="round" />
      </>
    )
  },
  conversation: {
    bg: 'linear-gradient(135deg, #FCE7F3 0%, #FBCFE8 100%)',
    darkBg: 'linear-gradient(135deg, #4A1B35 0%, #301122 100%)',
    svg: (
      <>
        <circle cx="38" cy="40" r="14" fill="#BE185D" />
        <path d="M18 78c2-15 10-22 20-22s18 7 20 22" fill="#BE185D" />
        <circle cx="82" cy="42" r="14" fill="#047857" />
        <path d="M62 78c2-15 10-22 20-22s18 7 20 22" fill="#047857" />
        <rect x="46" y="14" width="28" height="16" rx="8" fill="#FFFFFF" stroke="#BE185D" strokeWidth="2" />
        <text x="60" y="26" textAnchor="middle" fontSize="10" fontWeight="800" fill="#BE185D">你好</text>
      </>
    )
  },
  arcade: {
    bg: 'linear-gradient(135deg, #0F172A 0%, #1E293B 100%)',
    darkBg: 'linear-gradient(135deg, #0B1120 0%, #1E1B4B 100%)',
    svg: (
      <>
        <circle cx="22" cy="24" r="2.2" fill="#FDE047" />
        <circle cx="98" cy="20" r="2" fill="#7DD3FC" />
        <circle cx="102" cy="64" r="2.5" fill="#F9A8D4" />
        <circle cx="18" cy="70" r="1.8" fill="#5EEAD4" />
        <rect x="20" y="18" width="28" height="18" rx="6" fill="rgba(56,189,248,0.22)" stroke="#38BDF8" strokeWidth="2" />
        <rect x="72" y="16" width="28" height="18" rx="6" fill="rgba(250,204,21,0.22)" stroke="#FACC15" strokeWidth="2" />
        <line x1="60" y1="32" x2="60" y2="48" stroke="#FDE047" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M60 44 L70 64 L88 74 L82 84 L68 78 L60 88 L52 78 L38 84 L32 74 L50 64 Z" fill="#3B82F6" stroke="#E0F2FE" strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M60 48 L66 66 L60 80 L54 66 Z" fill="#F8FAFC" />
      </>
    )
  }
};

export function SceneIllustration({ variant = 'vocab', className = '', height = 96 }) {
  const def = COVERS[variant] || COVERS.vocab;
  return (
    <div
      className={`scene-cover scene-cover-${variant} ${className}`}
      style={{ '--cover-bg': def.bg, '--cover-bg-dark': def.darkBg, height }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 120 100" className="scene-cover-svg" fill="none">
        {def.svg}
      </svg>
    </div>
  );
}

/** 5-stage Ni Ni chili/lotus plant for daily quest watering motivation. */
export function GardenPlantSvg({ stage = 1 }) {
  return (
    <svg viewBox="0 0 140 120" className="garden-svg" aria-hidden="true">
      {/* Warm sunlight glow */}
      <circle cx="70" cy="48" r="38" fill="rgba(255, 200, 61, 0.2)" />
      {/* Clay terracotta pot */}
      <path d="M44 82h52l-7 28H51l-7-28Z" fill="#D97757" stroke="#7C2D12" strokeWidth="2.5" strokeLinejoin="round" />
      <rect x="38" y="74" width="64" height="11" rx="5" fill="#E88F71" stroke="#7C2D12" strokeWidth="2.5" />
      {/* Soil */}
      <ellipse cx="70" cy="75" rx="26" ry="4" fill="#5C3A2E" />

      {/* Stage 1: Seed */}
      {stage === 1 && (
        <>
          <ellipse cx="70" cy="71" rx="8" ry="6" fill="#A16207" stroke="#713F12" strokeWidth="2" />
          <path d="M68 68c1-4 4-6 6-6" stroke="#15803D" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        </>
      )}

      {/* Stage 2: Sprout */}
      {stage >= 2 && (
        <path
          d={stage === 2 ? 'M70 74V54' : stage === 3 ? 'M70 74V38' : 'M70 74V28'}
          stroke="#15803D"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
      )}

      {stage === 2 && (
        <>
          <path d="M70 58c-12-2-18-10-16-14 8-2 15 4 16 14Z" fill="#22C55E" stroke="#14532D" strokeWidth="2" />
          <path d="M70 56c12-2 18-10 16-14-8-2-15 4-16 14Z" fill="#4ADE80" stroke="#14532D" strokeWidth="2" />
        </>
      )}

      {/* Stage 3+: Lush leaves */}
      {stage >= 3 && (
        <>
          <path d="M70 56c-18-2-26-12-22-18 11-2 20 6 22 18Z" fill="#22C55E" stroke="#14532D" strokeWidth="2" />
          <path d="M70 54c18-2 26-12 22-18-11-2-20 6-22 18Z" fill="#16A34A" stroke="#14532D" strokeWidth="2" />
          <path d="M70 40c-14-3-20-12-16-16 9-1 15 6 16 16Z" fill="#4ADE80" stroke="#14532D" strokeWidth="2" />
          <path d="M70 39c14-3 20-12 16-16-9-1-15 6-16 16Z" fill="#22C55E" stroke="#14532D" strokeWidth="2" />
        </>
      )}

      {/* Stage 4: Blooming golden/coral flowers */}
      {stage === 4 && (
        <>
          <circle cx="70" cy="24" r="9" fill="#FFC83D" stroke="#92400E" strokeWidth="2" />
          <circle cx="70" cy="24" r="4" fill="#FFFFFF" />
          <circle cx="46" cy="40" r="6" fill="#FF9E98" stroke="#9F1239" strokeWidth="1.8" />
          <circle cx="94" cy="39" r="6" fill="#FF9E98" stroke="#9F1239" strokeWidth="1.8" />
        </>
      )}

      {/* Stage 5: Ripe glowing red chili fruits ready to harvest! */}
      {stage >= 5 && (
        <>
          <path d="M52 46c-5 8-3 18 5 20 4-6 3-15-5-20Z" fill="#D7261E" stroke="#7F1D1D" strokeWidth="2" />
          <path d="M88 45c5 8 3 18-5 20-4-6-3-15 5-20Z" fill="#D7261E" stroke="#7F1D1D" strokeWidth="2" />
          <path d="M70 18c-8 10-7 22 0 26 7-4 8-16 0-26Z" fill="#EF4444" stroke="#7F1D1D" strokeWidth="2" />
          <path d="M70 12v8" stroke="#14532D" strokeWidth="3" strokeLinecap="round" />
          <circle cx="34" cy="24" r="3" fill="#FFC83D" />
          <circle cx="106" cy="26" r="3.5" fill="#FFC83D" />
          <circle cx="102" cy="14" r="2.2" fill="#D7261E" />
        </>
      )}
    </svg>
  );
}

/** Vibrant 2D game-art treasure chest (bronze/red & gold/purple, closed/open). */
export function RewardChestSvg({ state = 'locked', tier = 'bronze' }) {
  const [failed, setFailed] = useState(false);
  const isOpen = state === 'opened';
  const chestTier = tier === 'gold' ? 'gold' : 'bronze';
  const src = failed
    ? (isOpen ? './icons/chest-open.svg' : './icons/chest-closed.svg')
    : `./icons/chest-${chestTier}-${isOpen ? 'open' : 'closed'}.png`;
  const size = chestTier === 'gold' ? 50 : 46;
  return (
    <img
      src={src}
      alt=""
      width={size}
      height={size}
      loading="lazy"
      decoding="async"
      aria-hidden="true"
      className={`chest-svg-img chest-svg-${state}`}
      draggable={false}
      onError={() => setFailed(true)}
    />
  );
}

/** 4 bilingual Companion Spirit portraits unlocked by harvesting Vườn Ni Ni. */
const COMPANION_ART = {
  char_tea_sprout: {
    bg: '#DCFCE7',
    svg: (
      <>
        <ellipse cx="32" cy="40" rx="16" ry="12" fill="#86EFAC" stroke="#14532D" strokeWidth="2.4" />
        <path d="M22 33c0-10 6-16 10-18 2 6-1 13-10 18Z" fill="#22C55E" stroke="#14532D" strokeWidth="2" />
        <path d="M42 33c0-10-6-16-10-18-2 6 1 13 10 18Z" fill="#4ADE80" stroke="#14532D" strokeWidth="2" />
        <circle cx="26" cy="40" r="2.6" fill="#14532D" />
        <circle cx="38" cy="40" r="2.6" fill="#14532D" />
        <path d="M28 45c2 2 6 2 8 0" fill="none" stroke="#14532D" strokeWidth="2" strokeLinecap="round" />
      </>
    )
  },
  char_tone_fox: {
    bg: '#FFEDD5',
    svg: (
      <>
        <path d="M16 26 20 10l11 10Z" fill="#F97316" stroke="#7C2D12" strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M48 26 44 10 33 20Z" fill="#F97316" stroke="#7C2D12" strokeWidth="2.2" strokeLinejoin="round" />
        <ellipse cx="32" cy="36" rx="17" ry="15" fill="#FB923C" stroke="#7C2D12" strokeWidth="2.4" />
        <path d="M18 39c6 8 22 8 28 0-3 10-25 10-28 0Z" fill="#FFF7ED" />
        <circle cx="26" cy="34" r="2.6" fill="#2A1514" />
        <circle cx="38" cy="34" r="2.6" fill="#2A1514" />
        <circle cx="32" cy="40" r="2.5" fill="#7C2D12" />
      </>
    )
  },
  char_lantern_owl: {
    bg: '#FEE2E2',
    svg: (
      <>
        <ellipse cx="32" cy="35" rx="17" ry="18" fill="#EF4444" stroke="#7F1D1D" strokeWidth="2.4" />
        <circle cx="25" cy="31" r="6.5" fill="#FFFBEB" stroke="#7F1D1D" strokeWidth="2" />
        <circle cx="39" cy="31" r="6.5" fill="#FFFBEB" stroke="#7F1D1D" strokeWidth="2" />
        <circle cx="25" cy="31" r="2.8" fill="#2A1514" />
        <circle cx="39" cy="31" r="2.8" fill="#2A1514" />
        <path d="M29 37h6l-3 5-3-5Z" fill="#FFC83D" stroke="#92400E" strokeWidth="1.8" strokeLinejoin="round" />
        <rect x="26" y="13" width="12" height="5" rx="2.5" fill="#FFC83D" stroke="#92400E" strokeWidth="1.8" />
      </>
    )
  },
  char_lotus_crane: {
    bg: '#E0E7FF',
    svg: (
      <>
        <circle cx="32" cy="34" r="16" fill="#FFFFFF" stroke="#4338CA" strokeWidth="2.3" />
        <path d="M20 44c4-7 20-7 24 0" fill="#FBCFE8" stroke="#9D174D" strokeWidth="1.8" />
        <path d="M32 14c4 4 4 10 0 14-4-4-4-10 0-14Z" fill="#F472B6" stroke="#9D174D" strokeWidth="1.8" />
        <circle cx="26" cy="33" r="2.4" fill="#312E81" />
        <circle cx="38" cy="33" r="2.4" fill="#312E81" />
        <path d="M30 38h4l-2 3-2-3Z" fill="#F59E0B" />
      </>
    )
  }
};

export function CompanionAvatarSvg({ id, unlocked = false, size = 44 }) {
  const def = COMPANION_ART[id] || COMPANION_ART.char_tea_sprout;
  return (
    <svg viewBox="0 0 64 64" width={size} height={size} className={`companion-svg ${unlocked ? 'is-unlocked' : 'is-locked'}`} aria-hidden="true">
      <circle cx="32" cy="32" r="30" fill={unlocked ? def.bg : '#E5E7EB'} stroke={unlocked ? '#2A1514' : '#9CA3AF'} strokeWidth="2.4" />
      {unlocked ? (
        def.svg
      ) : (
        <text x="32" y="40" textAnchor="middle" fontSize="24" fontWeight="900" fill="#6B7280">?</text>
      )}
    </svg>
  );
}
