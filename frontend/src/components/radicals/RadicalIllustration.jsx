// ============================================================================
// Crisp inline SVG pictographic illustrations for all 50 core Chinese radicals.
// 100% vector & offline-friendly for GitHub Pages static deployment.
// ============================================================================

const BG_PALETTE = {
  human: '#FFF1EC',
  nature: '#EBF7FF',
  living: '#FFF8E3',
  culture: '#F3EEFF',
  action: '#EAFBF1'
};

function renderGlyph(key) {
  switch (key) {
    case 'person':
      return (
        <>
          <circle cx="50" cy="24" r="9" fill="#E05A47" />
          <path d="M50 35 L31 76 M50 35 L69 76" stroke="#2A1514" strokeWidth="7" strokeLinecap="round" />
          <path d="M36 52 L64 46" stroke="#E05A47" strokeWidth="5.5" strokeLinecap="round" />
        </>
      );
    case 'woman':
      return (
        <>
          <circle cx="50" cy="22" r="8" fill="#E05A47" />
          <path d="M50 31 L36 66 L64 66 Z" fill="#FF9F94" stroke="#2A1514" strokeWidth="3.5" strokeLinejoin="round" />
          <path d="M29 45 Q50 54 71 45" fill="none" stroke="#2A1514" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M40 76 L62 76" stroke="#2A1514" strokeWidth="4" strokeLinecap="round" />
        </>
      );
    case 'child':
      return (
        <>
          <circle cx="50" cy="26" r="13" fill="#FFD1B8" stroke="#2A1514" strokeWidth="3.5" />
          <circle cx="45" cy="25" r="1.8" fill="#2A1514" />
          <circle cx="55" cy="25" r="1.8" fill="#2A1514" />
          <path d="M46 31 Q50 35 54 31" fill="none" stroke="#C41E17" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M27 50 Q50 42 73 50" fill="none" stroke="#2A1514" strokeWidth="5.5" strokeLinecap="round" />
          <path d="M41 44 L44 77 Q50 82 56 77 L59 44" fill="#90D5FF" stroke="#2A1514" strokeWidth="3.5" strokeLinejoin="round" />
        </>
      );
    case 'mouth':
      return (
        <>
          <rect x="20" y="30" width="60" height="40" rx="14" fill="#FF8A80" stroke="#2A1514" strokeWidth="4.5" />
          <rect x="28" y="38" width="44" height="10" rx="4" fill="#FFF" />
          <path d="M35 62 Q50 53 65 62" fill="#D7261E" />
        </>
      );
    case 'eye':
      return (
        <>
          <path d="M12 50 Q50 18 88 50 Q50 82 12 50 Z" fill="#FFF" stroke="#2A1514" strokeWidth="4.5" strokeLinejoin="round" />
          <circle cx="50" cy="50" r="14" fill="#4A90D9" stroke="#2A1514" strokeWidth="3" />
          <circle cx="50" cy="50" r="6" fill="#2A1514" />
          <circle cx="55" cy="45" r="3" fill="#FFF" />
        </>
      );
    case 'heart':
      return (
        <>
          <path d="M50 78 C20 58 14 38 26 26 C36 16 47 22 50 32 C53 22 64 16 74 26 C86 38 80 58 50 78 Z" fill="#E63946" stroke="#2A1514" strokeWidth="4" strokeLinejoin="round" />
          <path d="M33 34 Q36 27 43 30" fill="none" stroke="#FFF" strokeWidth="3.5" strokeLinecap="round" opacity="0.85" />
        </>
      );
    case 'hand':
      return (
        <>
          <path d="M30 56 V34 C30 28 38 28 38 34 V48 V22 C38 16 46 16 46 22 V46 V20 C46 14 54 14 54 20 V46 V26 C54 20 62 20 62 26 V50 L68 42 C72 37 79 42 74 49 L62 68 C58 76 52 80 44 80 C34 80 30 72 30 56 Z" fill="#FFD1B8" stroke="#2A1514" strokeWidth="3.8" strokeLinejoin="round" />
        </>
      );
    case 'foot':
      return (
        <>
          <path d="M34 18 L48 18 L48 50 Q50 58 68 58 Q80 58 80 68 Q80 78 62 78 L34 78 Q24 78 26 62 Z" fill="#FFD1B8" stroke="#2A1514" strokeWidth="4" strokeLinejoin="round" />
          <path d="M22 83 H78" stroke="#2A1514" strokeWidth="3.5" strokeLinecap="round" strokeDasharray="6 6" />
        </>
      );
    case 'ear':
      return (
        <>
          <path d="M34 28 C34 14 68 14 68 38 C68 52 60 56 58 68 C56 80 42 84 36 74" fill="#FFD1B8" stroke="#2A1514" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M44 36 C44 27 58 28 57 41 C56 50 47 52 46 62" fill="none" stroke="#C46A4A" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M75 38 Q82 48 75 58" fill="none" stroke="#4A90D9" strokeWidth="3.5" strokeLinecap="round" />
        </>
      );
    case 'flesh':
      return (
        <>
          <ellipse cx="50" cy="52" rx="31" ry="23" fill="#E86A6A" stroke="#2A1514" strokeWidth="4" />
          <ellipse cx="50" cy="52" rx="22" ry="14" fill="#F8A5A5" stroke="#2A1514" strokeWidth="2.5" />
          <circle cx="44" cy="52" r="5" fill="#FFF" stroke="#2A1514" strokeWidth="2.5" />
        </>
      );
    case 'sun':
      return (
        <>
          {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
            <line key={a} x1="50" y1="14" x2="50" y2="23" stroke="#F59E0B" strokeWidth="5" strokeLinecap="round" transform={`rotate(${a} 50 50)`} />
          ))}
          <circle cx="50" cy="50" r="21" fill="#FCD34D" stroke="#2A1514" strokeWidth="4" />
          <circle cx="50" cy="50" r="5" fill="#F59E0B" />
        </>
      );
    case 'moon':
      return (
        <>
          <path d="M62 20 A30 30 0 1 0 76 68 A23 23 0 1 1 62 20 Z" fill="#FDE68A" stroke="#2A1514" strokeWidth="4" strokeLinejoin="round" />
          <circle cx="72" cy="28" r="3.5" fill="#F59E0B" />
          <circle cx="80" cy="40" r="2.2" fill="#F59E0B" />
        </>
      );
    case 'water':
      return (
        <>
          <path d="M16 42 Q33 28 50 42 T84 42" fill="none" stroke="#0EA5E9" strokeWidth="6" strokeLinecap="round" />
          <path d="M16 60 Q33 46 50 60 T84 60" fill="none" stroke="#0284C7" strokeWidth="6" strokeLinecap="round" />
          <path d="M50 72 Q58 84 50 88 Q42 84 50 72 Z" fill="#38BDF8" stroke="#2A1514" strokeWidth="2.5" />
          <circle cx="28" cy="24" r="5" fill="#38BDF8" />
          <circle cx="70" cy="22" r="4" fill="#0EA5E9" />
        </>
      );
    case 'fire':
      return (
        <>
          <path d="M50 14 C64 32 76 46 72 64 C69 77 59 84 50 84 C36 84 26 73 28 57 C30 43 40 36 42 26 C46 31 47 36 50 14 Z" fill="#F97316" stroke="#2A1514" strokeWidth="4" strokeLinejoin="round" />
          <path d="M50 42 C58 53 62 61 60 70 C58 76 54 79 50 79 C43 79 39 73 40 65 C41 58 46 52 50 42 Z" fill="#FDE047" />
        </>
      );
    case 'tree':
      return (
        <>
          <circle cx="50" cy="34" r="21" fill="#4ADE80" stroke="#2A1514" strokeWidth="3.5" />
          <circle cx="34" cy="40" r="13" fill="#22C55E" stroke="#2A1514" strokeWidth="3" />
          <circle cx="66" cy="40" r="13" fill="#22C55E" stroke="#2A1514" strokeWidth="3" />
          <path d="M50 42 V78 M50 56 L36 45 M50 56 L64 45 M50 74 L34 84 M50 74 L66 84" stroke="#78350F" strokeWidth="5.5" strokeLinecap="round" />
        </>
      );
    case 'earth':
      return (
        <>
          <path d="M16 74 H84" stroke="#2A1514" strokeWidth="5" strokeLinecap="round" />
          <path d="M26 74 Q50 38 74 74 Z" fill="#D97706" stroke="#2A1514" strokeWidth="4" strokeLinejoin="round" />
          <path d="M50 52 V24" stroke="#15803D" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M50 34 Q36 28 38 19 Q48 21 50 34 Z" fill="#4ADE80" stroke="#2A1514" strokeWidth="2.5" />
          <path d="M50 38 Q64 32 62 23 Q52 25 50 38 Z" fill="#22C55E" stroke="#2A1514" strokeWidth="2.5" />
        </>
      );
    case 'mountain':
      return (
        <>
          <path d="M12 76 L32 38 L46 62 L52 22 L66 56 L76 42 L88 76 Z" fill="#34D399" stroke="#2A1514" strokeWidth="4" strokeLinejoin="round" />
          <path d="M48 34 L52 22 L57 34 L52 38 Z" fill="#FFF" />
          <path d="M12 76 H88" stroke="#2A1514" strokeWidth="4" strokeLinecap="round" />
        </>
      );
    case 'stone':
      return (
        <>
          <path d="M18 22 H78 L26 22 V78" fill="none" stroke="#64748B" strokeWidth="6" strokeLinecap="round" />
          <path d="M38 56 L50 38 L76 42 L82 64 L68 78 L42 74 Z" fill="#94A3B8" stroke="#2A1514" strokeWidth="4" strokeLinejoin="round" />
          <path d="M48 48 L60 52 L54 64" fill="none" stroke="#E2E8F0" strokeWidth="3" strokeLinecap="round" />
        </>
      );
    case 'field':
      return (
        <>
          <rect x="20" y="22" width="60" height="56" rx="8" fill="#86EFAC" stroke="#2A1514" strokeWidth="4.5" />
          <path d="M50 22 V78 M20 50 H80" stroke="#78350F" strokeWidth="4.5" />
          <rect x="26" y="28" width="18" height="16" rx="2" fill="#4ADE80" />
          <rect x="56" y="56" width="18" height="16" rx="2" fill="#4ADE80" />
        </>
      );
    case 'rain':
      return (
        <>
          <path d="M26 48 A14 14 0 0 1 36 24 A18 18 0 0 1 68 28 A12 12 0 0 1 74 48 Z" fill="#CBD5E1" stroke="#2A1514" strokeWidth="4" strokeLinejoin="round" />
          <line x1="34" y1="58" x2="29" y2="74" stroke="#0EA5E9" strokeWidth="4.5" strokeLinecap="round" />
          <line x1="50" y1="58" x2="45" y2="78" stroke="#0284C7" strokeWidth="4.5" strokeLinecap="round" />
          <line x1="66" y1="58" x2="61" y2="74" stroke="#0EA5E9" strokeWidth="4.5" strokeLinecap="round" />
        </>
      );
    case 'roof':
      return (
        <>
          <circle cx="50" cy="22" r="5" fill="#C41E17" />
          <path d="M14 54 L50 24 L86 54" fill="none" stroke="#C41E17" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M26 50 V78 H74 V50" fill="#FEF3C7" stroke="#2A1514" strokeWidth="4" strokeLinejoin="round" />
          <rect x="43" y="58" width="14" height="20" rx="2" fill="#92400E" />
        </>
      );
    case 'door':
      return (
        <>
          <rect x="20" y="20" width="28" height="60" rx="4" fill="#F59E0B" stroke="#2A1514" strokeWidth="4" />
          <rect x="52" y="20" width="28" height="60" rx="4" fill="#FBBF24" stroke="#2A1514" strokeWidth="4" />
          <circle cx="42" cy="52" r="3.5" fill="#2A1514" />
          <circle cx="58" cy="52" r="3.5" fill="#2A1514" />
        </>
      );
    case 'car':
      return (
        <>
          <path d="M20 56 L28 34 H72 L80 56 Z" fill="#EF4444" stroke="#2A1514" strokeWidth="4" strokeLinejoin="round" />
          <rect x="14" y="52" width="72" height="18" rx="7" fill="#DC2626" stroke="#2A1514" strokeWidth="4" />
          <rect x="32" y="38" width="36" height="13" rx="3" fill="#BAE6FD" stroke="#2A1514" strokeWidth="2.5" />
          <circle cx="30" cy="72" r="9" fill="#334155" stroke="#2A1514" strokeWidth="3.5" />
          <circle cx="70" cy="72" r="9" fill="#334155" stroke="#2A1514" strokeWidth="3.5" />
        </>
      );
    case 'food':
      return (
        <>
          <path d="M22 48 H78 C78 70 66 80 50 80 C34 80 22 70 22 48 Z" fill="#FFF" stroke="#2A1514" strokeWidth="4" />
          <path d="M28 48 Q50 28 72 48 Z" fill="#FEF3C7" stroke="#2A1514" strokeWidth="3" />
          <path d="M38 22 Q41 28 38 33 M50 18 Q53 24 50 29 M62 22 Q65 28 62 33" fill="none" stroke="#F97316" strokeWidth="3" strokeLinecap="round" />
          <line x1="60" y1="36" x2="84" y2="20" stroke="#92400E" strokeWidth="4" strokeLinecap="round" />
        </>
      );
    case 'clothes':
      return (
        <>
          <path d="M34 22 L14 38 L24 50 L32 44 V78 H68 V44 L76 50 L86 38 L66 22 Q50 34 34 22 Z" fill="#60A5FA" stroke="#2A1514" strokeWidth="4" strokeLinejoin="round" />
          <path d="M40 26 L50 40 L60 26" fill="none" stroke="#FFF" strokeWidth="3" strokeLinejoin="round" />
        </>
      );
    case 'cloth':
      return (
        <>
          <line x1="18" y1="24" x2="82" y2="24" stroke="#78350F" strokeWidth="6" strokeLinecap="round" />
          <rect x="30" y="24" width="40" height="52" rx="6" fill="#FDE68A" stroke="#2A1514" strokeWidth="4" />
          <line x1="30" y1="62" x2="70" y2="62" stroke="#F59E0B" strokeWidth="4" />
          <line x1="36" y1="76" x2="36" y2="83" stroke="#2A1514" strokeWidth="3" strokeLinecap="round" />
          <line x1="50" y1="76" x2="50" y2="83" stroke="#2A1514" strokeWidth="3" strokeLinecap="round" />
          <line x1="64" y1="76" x2="64" y2="83" stroke="#2A1514" strokeWidth="3" strokeLinecap="round" />
        </>
      );
    case 'knife':
      return (
        <>
          <path d="M24 72 L66 22 C76 30 74 44 62 56 L42 74 Z" fill="#CBD5E1" stroke="#2A1514" strokeWidth="4" strokeLinejoin="round" />
          <path d="M20 76 L34 62" stroke="#92400E" strokeWidth="8" strokeLinecap="round" />
          <circle cx="23" cy="73" r="2.5" fill="#FCD34D" />
        </>
      );
    case 'horse':
      return (
        <>
          <path d="M28 74 V50 C28 36 42 26 58 24 L74 30 L72 40 L58 38 V52 L72 74" fill="none" stroke="#92400E" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M26 42 Q40 20 56 22" fill="none" stroke="#2A1514" strokeWidth="4" strokeLinecap="round" />
          <circle cx="62" cy="30" r="2.5" fill="#2A1514" />
        </>
      );
    case 'bird':
      return (
        <>
          <ellipse cx="48" cy="54" rx="22" ry="16" fill="#FBBF24" stroke="#2A1514" strokeWidth="4" />
          <circle cx="62" cy="40" r="12" fill="#FCD34D" stroke="#2A1514" strokeWidth="3.5" />
          <path d="M74 38 L84 42 L74 46 Z" fill="#F97316" stroke="#2A1514" strokeWidth="2.5" />
          <circle cx="65" cy="38" r="2.2" fill="#2A1514" />
          <path d="M18 72 H82" stroke="#78350F" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M40 54 Q48 44 56 54" fill="none" stroke="#B45309" strokeWidth="3.5" strokeLinecap="round" />
        </>
      );
    case 'fish':
      return (
        <>
          <path d="M16 50 C26 28 58 26 70 50 C58 74 26 72 16 50 Z" fill="#38BDF8" stroke="#2A1514" strokeWidth="4" strokeLinejoin="round" />
          <path d="M68 50 L86 34 V66 Z" fill="#0EA5E9" stroke="#2A1514" strokeWidth="3.5" strokeLinejoin="round" />
          <circle cx="30" cy="46" r="3.5" fill="#2A1514" />
          <path d="M42 40 Q48 50 42 60 M52 42 Q58 50 52 58" fill="none" stroke="#E0F2FE" strokeWidth="2.8" strokeLinecap="round" />
        </>
      );
    case 'speech':
      return (
        <>
          <path d="M18 26 H82 V62 H44 L26 78 V62 H18 Z" fill="#FFF" stroke="#2A1514" strokeWidth="4" strokeLinejoin="round" />
          <line x1="32" y1="38" x2="68" y2="38" stroke="#8B5CF6" strokeWidth="4.5" strokeLinecap="round" />
          <line x1="32" y1="50" x2="58" y2="50" stroke="#C4B5FD" strokeWidth="4.5" strokeLinecap="round" />
        </>
      );
    case 'shell':
      return (
        <>
          <path d="M50 20 C72 20 82 40 74 68 L50 80 L26 68 C18 40 28 20 50 20 Z" fill="#FDE68A" stroke="#2A1514" strokeWidth="4" strokeLinejoin="round" />
          <path d="M50 20 V80 M34 26 Q42 52 44 76 M66 26 Q58 52 56 76" fill="none" stroke="#B45309" strokeWidth="3" />
        </>
      );
    case 'gold':
      return (
        <>
          <path d="M22 68 L34 38 H66 L78 68 Z" fill="#FBBF24" stroke="#2A1514" strokeWidth="4" strokeLinejoin="round" />
          <path d="M36 46 H64 L70 62 H30 Z" fill="#FDE047" />
          <path d="M50 18 L53 26 L61 28 L53 31 L50 38 L47 31 L39 28 L47 26 Z" fill="#F59E0B" />
        </>
      );
    case 'bamboo':
      return (
        <>
          <line x1="38" y1="18" x2="38" y2="82" stroke="#16A34A" strokeWidth="7" strokeLinecap="round" />
          <line x1="62" y1="24" x2="62" y2="82" stroke="#22C55E" strokeWidth="7" strokeLinecap="round" />
          <path d="M33 40 H43 M33 62 H43 M57 46 H67 M57 66 H67" stroke="#2A1514" strokeWidth="3" />
          <path d="M38 30 Q22 22 18 36 Q30 38 38 30 Z M62 34 Q78 26 82 40 Q70 42 62 34 Z" fill="#4ADE80" stroke="#2A1514" strokeWidth="2.5" />
        </>
      );
    case 'grass':
      return (
        <>
          <path d="M18 76 H82" stroke="#78350F" strokeWidth="5" strokeLinecap="round" />
          <path d="M34 74 Q28 48 18 36 M34 74 Q40 46 46 28 M66 74 Q58 48 52 34 M66 74 Q74 48 82 32" fill="none" stroke="#16A34A" strokeWidth="5.5" strokeLinecap="round" />
          <circle cx="50" cy="24" r="6" fill="#F43F5E" />
        </>
      );
    case 'silk':
      return (
        <>
          <path d="M34 24 C20 34 66 36 52 48 C38 60 76 58 60 74 C44 86 24 70 42 54" fill="none" stroke="#EC4899" strokeWidth="6" strokeLinecap="round" />
          <circle cx="34" cy="24" r="5" fill="#F9A8D4" stroke="#2A1514" strokeWidth="2.5" />
        </>
      );
    case 'power':
      return (
        <>
          <path d="M26 68 C26 42 42 26 62 24 C74 23 78 36 68 44 C56 54 46 42 56 34" fill="none" stroke="#EA580C" strokeWidth="8" strokeLinecap="round" />
          <path d="M22 72 L46 72" stroke="#2A1514" strokeWidth="5" strokeLinecap="round" />
          <path d="M68 58 L76 76 M58 66 L80 68" stroke="#F59E0B" strokeWidth="4" strokeLinecap="round" />
        </>
      );
    case 'script':
      return (
        <>
          <rect x="24" y="18" width="52" height="64" rx="8" fill="#FFF" stroke="#2A1514" strokeWidth="4" />
          <text x="50" y="54" textAnchor="middle" fontSize="34" fontWeight="800" fill="#7C3AED" fontFamily="'Noto Sans SC', sans-serif">文</text>
          <line x1="34" y1="70" x2="66" y2="70" stroke="#DDD6FE" strokeWidth="4" strokeLinecap="round" />
        </>
      );
    case 'sound':
      return (
        <>
          <circle cx="36" cy="64" r="10" fill="#8B5CF6" stroke="#2A1514" strokeWidth="3.5" />
          <circle cx="64" cy="56" r="10" fill="#A78BFA" stroke="#2A1514" strokeWidth="3.5" />
          <path d="M46 64 V28 L74 20 V56" fill="none" stroke="#2A1514" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    case 'see':
      return (
        <>
          <rect x="26" y="20" width="48" height="32" rx="10" fill="#FFF" stroke="#2A1514" strokeWidth="4" />
          <circle cx="50" cy="36" r="9" fill="#6366F1" />
          <circle cx="50" cy="36" r="4" fill="#2A1514" />
          <path d="M38 52 L28 78 M62 52 L74 78" stroke="#2A1514" strokeWidth="5" strokeLinecap="round" />
        </>
      );
    case 'walk_road':
      return (
        <>
          <path d="M18 80 Q32 52 50 56 T82 22" fill="none" stroke="#10B981" strokeWidth="14" strokeLinecap="round" opacity="0.35" />
          <path d="M18 80 Q32 52 50 56 T82 22" fill="none" stroke="#059669" strokeWidth="5" strokeLinecap="round" strokeDasharray="8 6" />
          <circle cx="82" cy="22" r="6" fill="#EF4444" stroke="#2A1514" strokeWidth="2.5" />
        </>
      );
    case 'step':
      return (
        <>
          <ellipse cx="38" cy="36" rx="9" ry="14" transform="rotate(-15 38 36)" fill="#34D399" stroke="#2A1514" strokeWidth="3" />
          <ellipse cx="62" cy="64" rx="9" ry="14" transform="rotate(-15 62 64)" fill="#10B981" stroke="#2A1514" strokeWidth="3" />
          <path d="M24 20 L34 24 M70 78 L80 72" stroke="#2A1514" strokeWidth="3" strokeLinecap="round" />
        </>
      );
    case 'run':
      return (
        <>
          <circle cx="58" cy="24" r="8" fill="#10B981" stroke="#2A1514" strokeWidth="3" />
          <path d="M52 34 L42 54 L26 70 M42 54 L66 60 L64 78 M32 42 L54 38 L70 46" fill="none" stroke="#2A1514" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M16 48 H28 M12 60 H24" stroke="#059669" strokeWidth="3.5" strokeLinecap="round" />
        </>
      );
    case 'right_hand':
      return (
        <>
          <path d="M28 62 L52 34 C60 26 72 34 64 44 L44 68" fill="#FFD1B8" stroke="#2A1514" strokeWidth="4" strokeLinecap="round" />
          <path d="M26 36 Q42 50 70 70" fill="none" stroke="#059669" strokeWidth="5.5" strokeLinecap="round" />
          <circle cx="72" cy="30" r="6" fill="#FCD34D" />
        </>
      );
    case 'shelter':
      return (
        <>
          <path d="M18 32 H82 V44 H28 V78 H18 Z" fill="#F97316" stroke="#2A1514" strokeWidth="3.5" strokeLinejoin="round" />
          <rect x="40" y="48" width="34" height="30" rx="4" fill="#FEF3C7" stroke="#2A1514" strokeWidth="3.5" />
          <line x1="40" y1="58" x2="74" y2="58" stroke="#D97706" strokeWidth="3" />
        </>
      );
    case 'sick':
      return (
        <>
          <rect x="20" y="54" width="60" height="18" rx="6" fill="#FCA5A5" stroke="#2A1514" strokeWidth="3.5" />
          <path d="M20 72 V80 M80 72 V80" stroke="#2A1514" strokeWidth="4.5" strokeLinecap="round" />
          <circle cx="34" cy="44" r="9" fill="#FFD1B8" stroke="#2A1514" strokeWidth="3" />
          <rect x="52" y="22" width="22" height="22" rx="6" fill="#FFF" stroke="#2A1514" strokeWidth="3" />
          <path d="M63 27 V39 M57 33 H69" stroke="#DC2626" strokeWidth="4" strokeLinecap="round" />
        </>
      );
    case 'altar':
      return (
        <>
          <path d="M24 38 H76 M32 50 H68 M50 50 V78 M36 78 L50 58 L64 78" fill="none" stroke="#9333EA" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="50" cy="24" r="8" fill="#FCD34D" stroke="#2A1514" strokeWidth="3" />
        </>
      );
    case 'cave':
      return (
        <>
          <path d="M16 78 V48 C16 24 84 24 84 48 V78 Z" fill="#94A3B8" stroke="#2A1514" strokeWidth="4" />
          <path d="M32 78 V56 C32 38 68 38 68 56 V78 Z" fill="#1E293B" />
          <circle cx="50" cy="54" r="8" fill="#FEF08A" opacity="0.9" />
        </>
      );
    case 'mound':
      return (
        <>
          <path d="M16 78 L34 62 H48 V46 H64 V30 H84 V78 Z" fill="#34D399" stroke="#2A1514" strokeWidth="4" strokeLinejoin="round" />
          <circle cx="30" cy="30" r="8" fill="#FCD34D" stroke="#2A1514" strokeWidth="2.5" />
        </>
      );
    case 'enclosure':
    default:
      return (
        <>
          <rect x="18" y="18" width="64" height="64" rx="10" fill="none" stroke="#16A34A" strokeWidth="6" />
          <rect x="34" y="34" width="32" height="32" rx="6" fill="#BBF7D0" stroke="#2A1514" strokeWidth="3.5" />
          <circle cx="50" cy="50" r="7" fill="#16A34A" />
        </>
      );
  }
}

export default function RadicalIllustration({ visualKey, group = 'nature', size = 76, label = '' }) {
  const bg = BG_PALETTE[group] || BG_PALETTE.nature;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      role="img"
      aria-label={label || visualKey}
      style={{
        flexShrink: 0,
        borderRadius: 18,
        background: bg,
        border: '1.5px solid var(--border-color)'
      }}
    >
      {renderGlyph(visualKey)}
    </svg>
  );
}
