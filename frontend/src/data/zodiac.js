// ============================================================================
// 12 LUNAR ZODIAC GUARDIANS (Tier 1 — separate from unlockedCompanions!)
// Uses local calendar date key (YYYY-MM-DD, never toISOString()) matched
// against Tết Nguyên Đán / 春节 boundaries.
// ============================================================================
import { getLocalDateKey } from '../services/missions.js';

export const TET_DATES = {
  2024: '2024-02-10',
  2025: '2025-01-29',
  2026: '2026-02-17',
  2027: '2027-02-06',
  2028: '2028-01-26',
  2029: '2029-02-13',
  2030: '2030-02-03',
  2031: '2031-01-23',
  2032: '2032-02-11',
  2033: '2033-01-31',
  2034: '2034-02-19',
  2035: '2035-02-08'
};

export const ZODIAC_12 = [
  { key: 'rat', emoji: '🐭', nameVi: 'Tý (Chuột)', nameZh: '鼠 (子)', branchVi: 'Tý', branchZh: '子' },
  { key: 'ox', emoji: '🐮', nameVi: 'Sửu (Trâu)', nameZh: '牛 (丑)', branchVi: 'Sửu', branchZh: '丑' },
  { key: 'tiger', emoji: '🐯', nameVi: 'Dần (Hổ)', nameZh: '虎 (寅)', branchVi: 'Dần', branchZh: '寅' },
  { key: 'cat_rabbit', emoji: '🐰', nameVi: 'Mão (Mèo/Thỏ)', nameZh: '兔 (卯)', branchVi: 'Mão', branchZh: '卯' },
  { key: 'dragon', emoji: '🐲', nameVi: 'Thìn (Rồng)', nameZh: '龙 (辰)', branchVi: 'Thìn', branchZh: '辰' },
  { key: 'snake', emoji: '🐍', nameVi: 'Tỵ (Rắn)', nameZh: '蛇 (巳)', branchVi: 'Tỵ', branchZh: '巳' },
  { key: 'horse', emoji: '🐴', nameVi: 'Ngọ (Ngựa)', nameZh: '马 (午)', branchVi: 'Ngọ', branchZh: '午' },
  {
    key: 'goat',
    emoji: '🐐',
    nameVi: 'Mùi (Dê)',
    nameZh: '羊 (未)',
    branchVi: 'Đinh Mùi',
    branchZh: '丁未',
    year: 2027,
    image: './companions/zodiac-goat-2027.png',
    blessingVi: 'Chúc bạn năm Đinh Mùi 2027 học đâu nhớ đó, giao tiếp tự tin!',
    blessingZh: '丁未羊年大吉，越学越顺，自信开口！'
  },
  { key: 'monkey', emoji: '🐵', nameVi: 'Thân (Khỉ)', nameZh: '猴 (申)', branchVi: 'Thân', branchZh: '申' },
  { key: 'rooster', emoji: '🐔', nameVi: 'Dậu (Gà)', nameZh: '鸡 (酉)', branchVi: 'Dậu', branchZh: '酉' },
  { key: 'dog', emoji: '🐶', nameVi: 'Tuất (Chó)', nameZh: '狗 (戌)', branchVi: 'Tuất', branchZh: '戌' },
  { key: 'pig', emoji: '🐷', nameVi: 'Hợi (Heo)', nameZh: '猪 (亥)', branchVi: 'Hợi', branchZh: '亥' }
];

/** Compute lunar year based on local date vs Tết Nguyên Đán start date. */
export function getLunarYear(now = new Date()) {
  const key = getLocalDateKey(now);
  const gYear = now.getFullYear();
  const tetDate = TET_DATES[gYear];
  if (tetDate && key < tetDate) return gYear - 1;
  return gYear;
}

/** Return the zodiac entry for a given lunar year (2020 = Rat index 0). */
export function getZodiacForLunarYear(lunarYear) {
  const idx = ((lunarYear - 2020) % 12 + 12) % 12;
  return ZODIAC_12[idx];
}

/**
 * Returns the current lunar zodiac AND the featured Guardian Spotlight.
 * For 2026 (approaching Tết 2027) and throughout lunar year 2027 (Đinh Mùi),
 * showcases `./companions/zodiac-goat-2027.png` prominently without tying
 * it to `unlockedCompanions` so user progress never resets across years.
 */
export function getFeaturedZodiac(now = new Date()) {
  const lunarYear = getLunarYear(now);
  const current = getZodiacForLunarYear(lunarYear);
  const goat2027 = ZODIAC_12.find((z) => z.key === 'goat');
  const featured = current.image ? current : goat2027;
  const isUpcoming = lunarYear < 2027;
  return {
    lunarYear,
    current,
    featured,
    isUpcoming,
    featuredYear: featured.year || lunarYear,
    tetDate: TET_DATES[2027]
  };
}
