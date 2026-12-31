// ============================================================================
// NI NI RESPONDER — stateful script engine + data-backed lookups
// Supports:
//  - Instant deterministic scripts (quiz loop, Vườn Ni Ni economy)
//  - Anti-repeat random selection & follow-up "thêm nữa / 再来一个"
//  - Word of the day & side-by-side comparison across zh + vi + specialized
//  - Radicals, grammar, dialogues, Vietnamese sentence checker, full dictionary
// ============================================================================
import { NINI_FALLBACKS, NINI_SCRIPTS } from '../data/niniScripts';
import { getBaseVocabulary, getConversations, getGrammar, getSpecializedData } from './dataService';
import { stripTones } from '../utils/helpers';

// In-memory per-tab session state (cleared by resetNiniSession)
const recentReplyIndex = new Map();
let lastTopic = null;
let activeQuiz = null;

export function resetNiniSession() {
  recentReplyIndex.clear();
  lastTopic = null;
  activeQuiz = null;
}

// ---------------------------------------------------------------------------
// Regex helpers
// ---------------------------------------------------------------------------
const MORE_RE = /^(thêm|thêm nữa|thêm câu nữa|nữa đi|nữa|câu khác|cái khác|tiếp đi|tiếp|đổi câu|đố tiếp|câu tiếp|next|more|再来一个|再来一句|再来一题|换一个|继续|还有吗|下一题|下一个)[\s!?.,~！。？]*$/i;
const QUIZ_START_RE = /(đố mình|đố vui|đố đi|ra đề|kiểm tra nhanh|hỏi mình|thử tài|tạo quiz|làm quiz|quiz|考考我|出题|来一题|小测验|测测我)/i;
const QUIZ_HINT_RE = /^(gợi ý|cho gợi ý|hint|nhắc chút|提示|给点提示|给个提示)[\s!?.,~！。？]*$/i;
const QUIZ_REVEAL_RE = /^(đáp án|bỏ qua|chịu|chịu thua|không biết|k biết|ko biết|xem đáp án|answer|skip|答案|跳过|不知道|不会|放弃|看答案)[\s!?.,~！。？]*$/i;
const WORD_OF_DAY_RE = /(1 từ hôm nay|một từ hôm nay|từ hôm nay|từ mới hôm nay|học 1 từ|học một từ|dạy mình 1 từ|từ ngẫu nhiên|từ hay hôm nay|每日一词|教我一个词|教我一词|学一个词|随机词|今日一词|推荐一个词)/i;
const COMPARE_RE = /^(?:so sánh|phân biệt|khác nhau giữa)\s+(.+?)\s+(?:và|với|hay|vs\.?)\s+(.+?)[\s?!.,？。！]*$/i;
const COMPARE_ZH_RE = /^(?:比较|区分|辨析)?\s*(.+?)\s*(?:和|与|跟)\s*(.+?)\s*(?:有什么区别|的区别|怎么区分|有什么不同)[\s?!.,？。！]*$/i;
const COMPARE_SUFFIX_VI_RE = /^(.+?)\s+(?:và|với|vs\.?)\s+(.+?)\s+(?:khác gì|khác nhau|khác chỗ nào).*$/i;
const DICT_INTENT_RE = /(tiếng trung là gì|tiếng việt là gì|nghĩa là gì|là gì|nói sao|dịch sang|cách nói|tra từ|怎么说|什么意思|越南语怎么说|中文怎么说|怎么读|翻译)/i;
const RADICAL_RE = /(bộ thủ|chiết tự|bộ nhân|bộ thủy|bộ mộc|bộ khẩu|bộ nữ|bộ tâm|bộ hỏa|bộ thổ|bộ kim|bộ nguyệt|bộ nhật|bộ ngôn|部首|偏旁|拆字)/i;
const GRAMMAR_QUERY_RE = /(ngữ pháp|cấu trúc|khi nào dùng|语法|句型|怎么用)/i;
const DIALOGUE_QUERY_RE = /(hội thoại|tình huống|gọi món|hỏi đường|mua sắm|sân bay|chào hỏi|cà phê|khách sạn|bệnh viện|点餐|问路|购物|机场|咖啡|酒店|对话|场景)/i;
const GRAMMAR_PREFIX_RE = /^(sửa câu|kiểm tra câu|check câu|kiểm tra ngữ pháp|改句|纠错|语法检查)\s*[:：-]?\s*/i;
const DICT_CLEAN_RE = /(tiếng trung là gì|tiếng việt là gì|nghĩa là gì|là gì|nói sao|dịch sang tiếng trung|dịch sang tiếng việt|dịch|tra từ|từ vựng|cách nói|怎么说|什么意思|越南语怎么说|中文怎么说|怎么读|翻译)/gi;

const GARDEN_SCRIPT = NINI_SCRIPTS.find((s) => s.id === 'web_garden');
const SORTED_SCRIPTS = [...NINI_SCRIPTS].sort((a, b) => b.priority - a.priority);

const normalize = (s) =>
  stripTones(String(s || '').toLowerCase())
    .replace(/["""'‘’“”?!.,;:()（）【】？。！]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

function pickNoRepeat(key, arr) {
  if (!arr || !arr.length) return '';
  if (arr.length === 1) return arr[0];
  const prev = recentReplyIndex.get(key);
  let idx = Math.floor(Math.random() * arr.length);
  if (idx === prev) idx = (idx + 1 + Math.floor(Math.random() * (arr.length - 1))) % arr.length;
  recentReplyIndex.set(key, idx);
  return arr[idx];
}

// ---------------------------------------------------------------------------
// Level mapping helpers (A1..C2 <-> HSK 1..6)
// ---------------------------------------------------------------------------
const CEFR_TO_HSK = { A1: 'HSK 1', A2: 'HSK 2', B1: 'HSK 3', B2: 'HSK 4', C1: 'HSK 5', C2: 'HSK 6' };

function filterByLevel(list, targetLang, level) {
  if (!Array.isArray(list) || !list.length) return [];
  if (!level) return list;
  const normLvl = String(level).toUpperCase().trim();
  const wanted = targetLang === 'zh' ? (CEFR_TO_HSK[normLvl] || normLvl) : normLvl;
  const matched = list.filter((item) => String(item.level || '').toUpperCase().trim() === wanted);
  return matched.length >= 4 ? matched : list;
}

// ---------------------------------------------------------------------------
// Interactive 2-turn Mini-Quiz
// ---------------------------------------------------------------------------
async function createQuizQuestion({ language, level, direction }) {
  const isVi = language !== 'zh';
  const targetLang = direction === 'vi_to_zh' ? 'zh' : direction === 'zh_to_vi' ? 'vi' : (isVi ? 'zh' : 'vi');
  const raw = await getBaseVocabulary(targetLang).catch(() => []);
  const pool = filterByLevel(raw, targetLang, level).filter((w) => w?.word && (targetLang === 'zh' ? w.meaning_vi : w.meaning_zh));
  if (!pool.length) {
    return isVi
      ? 'Kho từ chưa kịp tải xong, bạn thử hỏi lại sau một chút nha!'
      : '词库还没加载完，稍等一下再试试哦！';
  }

  const pick = pool[Math.floor(Math.random() * pool.length)];
  const promptWord = pick.word;
  const meaning = targetLang === 'zh' ? pick.meaning_vi : pick.meaning_zh;
  const pinyin = targetLang === 'zh' ? (pick.pinyin || '') : '';
  const accepted = meaning
    .split(/[,;/，；()]/)
    .map((s) => s.trim())
    .filter((s) => s.length >= 1);

  activeQuiz = {
    word: promptWord,
    targetLang,
    meaning,
    pinyin,
    accepted,
    example: targetLang === 'zh' ? (pick.example_zh || '') : (pick.example_vi || ''),
    exampleTrans: targetLang === 'zh' ? (pick.example_vi || '') : (pick.example_zh || ''),
    createdAt: Date.now()
  };
  lastTopic = 'quiz';

  if (isVi) {
    return targetLang === 'zh'
      ? `Thử tài nhanh nha! Từ "${promptWord}"${pinyin ? ` (${pinyin})` : ''} nghĩa là gì? (Gõ "gợi ý" nếu bí hoặc "bỏ qua" để xem đáp án)`
      : `Thử tài nhanh nha! Nghĩa tiếng Trung của "${promptWord}" là gì? (Gõ "gợi ý" hoặc "bỏ qua" nhé)`;
  }
  return targetLang === 'vi'
    ? `来一题小测验！越南语 “${promptWord}” 是什么意思？（卡住了可以说“提示”或“答案”）`
    : `来一题小测验！中文 “${promptWord}”${pinyin ? `（${pinyin}）` : ''} 对应哪个越南语词？（可以说“提示”或“答案”）`;
}

function handleActiveQuizTurn(text, isVi) {
  if (!activeQuiz) return null;
  if (Date.now() - activeQuiz.createdAt > 5 * 60 * 1000) {
    activeQuiz = null;
    return null;
  }

  const q = activeQuiz;
  if (QUIZ_HINT_RE.test(text)) {
    const firstPart = q.accepted[0] || q.meaning;
    const masked = firstPart.length > 2 ? `${firstPart.slice(0, Math.ceil(firstPart.length / 2))}…` : `${firstPart[0]}…`;
    const exHint = q.example ? `\n${isVi ? 'Ngữ cảnh' : '语境'}: ${q.example}` : '';
    return isVi
      ? `Gợi ý nhẹ nè: bắt đầu bằng "${masked}"${q.pinyin && q.targetLang === 'zh' ? ` · pinyin ${q.pinyin}` : ''}${exHint}`
      : `小提示：答案提示 “${masked}”${exHint}`;
  }

  if (QUIZ_REVEAL_RE.test(text)) {
    activeQuiz = null;
    const ex = q.example ? `\n${isVi ? 'Ví dụ' : '例句'}: ${q.example}${q.exampleTrans ? ` (${q.exampleTrans})` : ''}` : '';
    return isVi
      ? `Đáp án là: ${q.word}${q.pinyin ? ` (${q.pinyin})` : ''} = ${q.meaning}.${ex}\nGõ "đố tiếp" để thử câu mới nha!`
      : `答案是：${q.word}${q.pinyin ? `（${q.pinyin}）` : ''} = ${q.meaning}。${ex}\n说“下一题”可以继续挑战哦！`;
  }

  // Yield cleanly if user switches to a different explicit question/intent
  if (
    /[?？]$/.test(text) ||
    text.length > 40 ||
    DICT_INTENT_RE.test(text) ||
    COMPARE_RE.test(text) ||
    COMPARE_ZH_RE.test(text) ||
    GRAMMAR_PREFIX_RE.test(text) ||
    WORD_OF_DAY_RE.test(text) ||
    GARDEN_SCRIPT?.patterns.some((re) => re.test(text)) ||
    NINI_SCRIPTS.find((s) => s.id === 'creator')?.patterns.some((re) => re.test(text))
  ) {
    activeQuiz = null;
    return null;
  }

  const userNorm = normalize(text);
  const rawLower = text.toLowerCase().trim();
  const isCorrect =
    q.accepted.some((ans) => {
      const an = normalize(ans);
      if (!an) return false;
      return userNorm === an || rawLower === ans.toLowerCase() || (an.length >= 2 && userNorm.includes(an)) || (userNorm.length >= 2 && an.includes(userNorm));
    });

  activeQuiz = null;
  const ex = q.example ? `\n${isVi ? 'Ví dụ' : '例句'}: ${q.example}${q.exampleTrans ? ` (${q.exampleTrans})` : ''}` : '';
  if (isCorrect) {
    return isVi
      ? `Chuẩn không cần chỉnh! ${q.word}${q.pinyin ? ` (${q.pinyin})` : ''} = ${q.meaning}.${ex}\nMuốn làm thêm câu nữa thì gõ "đố tiếp" nhé!`
      : `答对啦，真厉害！${q.word}${q.pinyin ? `（${q.pinyin}）` : ''} = ${q.meaning}。${ex}\n想继续就说“下一题”！`;
  }
  return isVi
    ? `Gần trúng rồi nè! Đáp án đúng là "${q.meaning}" cho từ ${q.word}${q.pinyin ? ` (${q.pinyin})` : ''}.${ex}\nKhông sao, gõ "đố tiếp" gỡ lại điểm nhé!`
    : `差一点点！“${q.word}” 的意思是：${q.meaning}。${ex}\n没关系，说“下一题”再战一回合！`;
}

// ---------------------------------------------------------------------------
// Unified Vocabulary Search (zh + vi + specialized)
// ---------------------------------------------------------------------------
function cleanDictQuery(raw) {
  return String(raw || '')
    .replace(DICT_CLEAN_RE, ' ')
    .replace(/["""'‘’“”?!.,;:()（）【】？。！]/g, ' ')
    .replace(/^(từ|chữ|câu|cho hỏi|hỏi|cho mình hỏi|请问|查词)\s+/i, '')
    .replace(/\s+/g, ' ')
    .trim();
}

async function getUnifiedVocabPool() {
  const [zhList, viList, spec] = await Promise.all([
    getBaseVocabulary('zh').catch(() => []),
    getBaseVocabulary('vi').catch(() => []),
    getSpecializedData().catch(() => ({ words: [] }))
  ]);
  const specWords = Array.isArray(spec?.words) ? spec.words : [];
  return [
    ...zhList.map((item) => ({
      dir: 'zh',
      word: item.word || '',
      pinyin: item.pinyin || '',
      meaning_vi: item.meaning_vi || '',
      meaning_zh: item.meaning_zh || '',
      example_zh: item.example_zh || '',
      example_vi: item.example_vi || '',
      explanation: ''
    })),
    ...viList.map((item) => ({
      dir: 'vi',
      word: item.word || '',
      pinyin: item.pinyin || '',
      meaning_vi: item.meaning_vi || '',
      meaning_zh: item.meaning_zh || '',
      example_zh: item.example_zh || '',
      example_vi: item.example_vi || '',
      explanation: ''
    })),
    ...specWords.map((item) => ({
      dir: 'spec',
      word: item.zh || '',
      pinyin: item.pinyin || '',
      meaning_vi: item.vi || '',
      meaning_zh: item.zh || '',
      example_zh: item.example?.zh || '',
      example_vi: item.example?.vi || '',
      explanation: item.explanation || ''
    }))
  ];
}

function scoreUnifiedEntry(item, qRaw, qNorm) {
  const wl = String(item.word || '').toLowerCase().trim();
  const pl = normalize(item.pinyin);
  const vl = String(item.meaning_vi || '').toLowerCase().trim();
  const zl = String(item.meaning_zh || '').toLowerCase().trim();
  const vn = normalize(vl);

  if (wl === qRaw || vl === qRaw || zl === qRaw || (qNorm && pl === qNorm) || (qNorm && vn === qNorm)) return 100;
  if (
    (qRaw && wl.includes(qRaw)) ||
    vl.split(/[,;/]/).some((p) => qNorm && normalize(p) === qNorm) ||
    zl.split(/[,;/，；]/).some((p) => qRaw && p.trim() === qRaw)
  ) return 80;
  if ((qNorm && vn.includes(qNorm)) || (qRaw && zl.includes(qRaw)) || (qNorm.length >= 2 && pl.includes(qNorm))) return 50;
  return 0;
}

function formatEntry(item, isVi) {
  if (item.dir === 'spec') {
    const note = item.explanation ? `\n${isVi ? 'Ghi chú' : '说明'}: ${item.explanation}` : '';
    const ex = item.example_zh ? `\n${isVi ? 'Ví dụ' : '例句'}: ${item.example_zh}${item.example_vi ? ` (${item.example_vi})` : ''}` : '';
    return `- ${item.word}${item.pinyin ? ` (${item.pinyin})` : ''}: ${item.meaning_vi}${note}${ex}`;
  }
  if (item.dir === 'zh') {
    const ex = item.example_zh ? `\n${isVi ? 'Ví dụ' : '例句'}: ${item.example_zh}${item.example_vi ? ` (${item.example_vi})` : ''}` : '';
    return `- ${item.word}${item.pinyin ? ` (${item.pinyin})` : ''}: ${item.meaning_vi}${ex}`;
  }
  const ex = item.example_vi ? `\n${isVi ? 'Ví dụ' : '例句'}: ${item.example_vi}${item.example_zh ? ` (${item.example_zh})` : ''}` : '';
  return `- ${item.word}: ${item.meaning_zh}${ex}`;
}

async function lookupVocabulary(query, isVi) {
  const cleaned = cleanDictQuery(query);
  if (!cleaned || cleaned.length > 26) return null;
  const qRaw = cleaned.toLowerCase();
  const qNorm = normalize(cleaned);
  if (!qRaw) return null;

  const pool = await getUnifiedVocabPool();
  const ranked = pool
    .map((item) => ({ item, score: scoreUnifiedEntry(item, qRaw, qNorm) }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score || (a.item.dir === (isVi ? 'zh' : 'vi') ? -1 : a.item.dir === 'spec' ? 0 : 1));

  if (!ranked.length) return null;

  const seen = new Set();
  const top = [];
  for (const r of ranked) {
    const key = `${r.item.dir}:${String(r.item.word || '').toLowerCase()}`;
    if (seen.has(key)) continue;
    seen.add(key);
    top.push(r.item);
    if (top.length === 2) break;
  }

  const lines = top.map((it) => formatEntry(it, isVi));
  return isVi
    ? `Mình tìm thấy từ gần nhất với "${cleaned}":\n${lines.join('\n\n')}`
    : `帮你查到和“${cleaned}”最相关的词条：\n${lines.join('\n\n')}`;
}

async function lookupComparison(termA, termB, isVi) {
  const aClean = cleanDictQuery(termA);
  const bClean = cleanDictQuery(termB);
  if (!aClean || !bClean) return null;
  const pool = await getUnifiedVocabPool();

  const findBest = (term) => {
    const qRaw = term.toLowerCase();
    const qNorm = normalize(term);
    let best = null;
    let bestScore = 0;
    for (const item of pool) {
      const s = scoreUnifiedEntry(item, qRaw, qNorm);
      if (s > bestScore) {
        bestScore = s;
        best = item;
      }
    }
    return best;
  };

  const hitA = findBest(aClean);
  const hitB = findBest(bClean);
  if (!hitA && !hitB) return null;

  const blocks = [];
  if (hitA) blocks.push(`1. ${formatEntry(hitA, isVi).replace(/^- /, '')}`);
  if (hitB) blocks.push(`2. ${formatEntry(hitB, isVi).replace(/^- /, '')}`);
  if (blocks.length < 2) return null;

  return isVi
    ? `Đặt cạnh nhau cho dễ phân biệt nè:\n${blocks.join('\n\n')}`
    : `把这两个词放一起对比一下：\n${blocks.join('\n\n')}`;
}

async function getWordOfDay({ language, level, direction }) {
  const isVi = language !== 'zh';
  const targetLang = direction === 'vi_to_zh' ? 'zh' : direction === 'zh_to_vi' ? 'vi' : (isVi ? 'zh' : 'vi');
  const raw = await getBaseVocabulary(targetLang).catch(() => []);
  const pool = filterByLevel(raw, targetLang, level).filter((w) => w?.word);
  if (!pool.length) return null;
  const item = pool[Math.floor(Math.random() * pool.length)];
  lastTopic = 'word_of_day';

  if (targetLang === 'zh') {
    const ex = item.example_zh ? `\n${isVi ? 'Ví dụ' : '例句'}: ${item.example_zh}${item.example_vi ? ` (${item.example_vi})` : ''}` : '';
    return isVi
      ? `Từ gợi ý hôm nay (${item.level || 'cơ bản'}):\n${item.word}${item.pinyin ? ` (${item.pinyin})` : ''} — ${item.meaning_vi || ''}${ex}\nMuốn thêm từ khác thì gõ "nữa đi" nha!`
      : `今日推荐词（${item.level || '基础'}）：\n${item.word}${item.pinyin ? `（${item.pinyin}）` : ''} — ${item.meaning_vi || ''}${ex}\n想看下一个就说“再来一个”！`;
  }
  const ex = item.example_vi ? `\n${isVi ? 'Ví dụ' : '例句'}: ${item.example_vi}${item.example_zh ? ` (${item.example_zh})` : ''}` : '';
  return isVi
    ? `Từ tiếng Việt gợi ý hôm nay (${item.level || 'cơ bản'}):\n${item.word} — ${item.meaning_zh || ''}${ex}\nGõ "nữa đi" để đổi từ khác nha!`
    : `今日推荐越南语词（${item.level || '基础'}）：\n${item.word} — ${item.meaning_zh || ''}${ex}\n想换一个就说“再来一个”！`;
}

// ---------------------------------------------------------------------------
// Radicals, Grammar & Dialogue Lookups
// ---------------------------------------------------------------------------
async function lookupRadical(text, isVi) {
  try {
    const { RADICALS } = await import('../data/radicals');
    const norm = normalize(text);
    const hit = RADICALS.find(
      (r) =>
        text.includes(r.char) ||
        (r.variant && text.includes(r.variant)) ||
        norm.includes(normalize(r.hanViet).replace(/^bo\s+/, '')) ||
        (r.meaningZh && text.includes(r.meaningZh.split(/[、,]/)[0]))
    );
    if (!hit) return null;
    const ex = hit.examples?.[0]
      ? (isVi
        ? `\nVí dụ: ${hit.examples[0].word} (${hit.examples[0].pinyin}) – ${hit.examples[0].vi}`
        : `\n例字：${hit.examples[0].word}（${hit.examples[0].pinyin}）- ${hit.examples[0].decompZh}`)
      : '';
    return isVi
      ? `${hit.char}${hit.variant ? ` (${hit.variant})` : ''} — ${hit.hanViet}: ${hit.meaningVi}\nMẹo nhớ: ${hit.mnemonicVi}${ex}`
      : `${hit.char}${hit.variant ? ` (${hit.variant})` : ''} — ${hit.meaningZh}\n记忆：${hit.mnemonicZh}${ex}`;
  } catch {
    return null;
  }
}

async function lookupGrammar(text, isVi) {
  try {
    const list = await getGrammar(isVi ? 'zh' : 'vi');
    if (!Array.isArray(list) || !list.length) return null;
    const qNorm = normalize(text);
    const stop = new Set(['ngu', 'phap', 'cau', 'truc', 'cach', 'dung', 'phan', 'biet', 'khi', 'nao', 'tieng', 'trung', 'viet', 'la', 'gi']);
    const tokens = qNorm.split(' ').filter((t) => t.length >= 2 && !stop.has(t));
    const scored = list
      .map((g) => {
        const hay = normalize(`${g.title || ''} ${g.pattern || ''} ${g.explanation || ''}`);
        const rawHay = `${g.title || ''} ${g.pattern || ''}`;
        let score = 0;
        for (const t of tokens) {
          if (hay.includes(t)) score += 2;
        }
        for (const ch of text) {
          if (/[\u4e00-\u9fff]/.test(ch) && rawHay.includes(ch)) score += 3;
        }
        return { g, score };
      })
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score);

    if (!scored.length) return null;
    const top = scored[0].g;
    const ex = top.examples?.[0]
      ? `\n${isVi ? 'Ví dụ' : '例句'}: ${top.examples[0].zh || top.examples[0].vi || ''}${top.examples[0].pinyin ? ` (${top.examples[0].pinyin})` : ''}`
      : '';
    return `${top.title}\n${top.pattern ? `${top.pattern}\n` : ''}${String(top.explanation || '').slice(0, 220)}${ex}`;
  } catch {
    return null;
  }
}

async function lookupDialogue(text, isVi) {
  try {
    const list = await getConversations();
    if (!Array.isArray(list) || !list.length) return null;
    const qNorm = normalize(text);
    const stop = new Set(['hoi', 'thoai', 'tinh', 'huong', 'cho', 'minh', 'xem', 'mau', 'cau', 've', 'tieng', 'viet', 'trung']);
    const toks = qNorm.split(' ').filter((tok) => tok.length >= 2 && !stop.has(tok));
    const hit = list.find((c) => {
      const hay = normalize(`${c.title_vi} ${c.title_zh} ${c.slug} ${c.scenario_vi} ${c.scenario_zh}`);
      return (
        toks.some((tok) => hay.includes(tok)) ||
        (c.title_zh && [...text].some((ch) => /[\u4e00-\u9fff]/.test(ch) && c.title_zh.includes(ch)))
      );
    });
    if (!hit || !hit.lines?.length) return null;
    const sample = hit.lines
      .slice(0, 2)
      .map((l) => `- ${isVi ? `${l.zh} (${l.pinyin}) -> ${l.vi}` : `${l.vi} -> ${l.zh}`}`)
      .join('\n');
    return isVi
      ? `Mẫu câu trong chủ đề "${hit.title_vi}":\n${sample}`
      : `场景“${hit.title_zh}”常用句：\n${sample}`;
  } catch {
    return null;
  }
}

// ---------------------------------------------------------------------------
// Public API
// ---------------------------------------------------------------------------
function matchScriptById(id, isVi) {
  const script = NINI_SCRIPTS.find((s) => s.id === id);
  if (!script) return null;
  const list = isVi ? script.replies.vi : script.replies.zh;
  return pickNoRepeat(script.id, list);
}

/**
 * Deterministic instant replies that run even when live Gemini AI is online
 * (active mini-quiz turn, new mini-quiz launch, exact Vườn Ni Ni economy).
 */
export async function matchInstantScript({ message, language, level, direction }) {
  const isVi = language !== 'zh';
  const text = String(message || '').trim();
  if (!text) return null;

  // 1. Active quiz turn (hint / reveal / grade)
  const quizTurn = handleActiveQuizTurn(text, isVi);
  if (quizTurn) return { reply: quizTurn, intent: 'quiz_turn' };

  // 2. Explicit mini-quiz launch
  if (QUIZ_START_RE.test(text)) {
    const reply = await createQuizQuestion({ language, level, direction });
    return { reply, intent: 'quiz_start' };
  }

  // 3. Exact Vườn Ni Ni economy script (always accurate numbers)
  if (GARDEN_SCRIPT && GARDEN_SCRIPT.patterns.some((re) => re.test(text))) {
    lastTopic = GARDEN_SCRIPT.id;
    const reply = pickNoRepeat(GARDEN_SCRIPT.id, isVi ? GARDEN_SCRIPT.replies.vi : GARDEN_SCRIPT.replies.zh);
    return { reply, intent: GARDEN_SCRIPT.id };
  }

  return null;
}

/**
 * Full offline/script brain used whenever live Gemini AI is unreachable or skipped.
 */
export async function generateScriptReply({ message, language, level, direction }) {
  const isVi = language !== 'zh';
  const text = String(message || '').trim();
  if (!text) return pickNoRepeat('fallback', isVi ? NINI_FALLBACKS.vi : NINI_FALLBACKS.zh);

  // 1. Instant deterministic scripts first
  const instant = await matchInstantScript({ message: text, language, level, direction });
  if (instant) return instant.reply;

  // 2. Follow-up "thêm nữa / 再来一个"
  if (MORE_RE.test(text) && lastTopic) {
    if (lastTopic === 'quiz') return createQuizQuestion({ language, level, direction });
    if (lastTopic === 'word_of_day') {
      const wod = await getWordOfDay({ language, level, direction });
      if (wod) return wod;
    }
    const prevReply = matchScriptById(lastTopic, isVi);
    if (prevReply) return prevReply;
  }

  // 3. Word of the day
  if (WORD_OF_DAY_RE.test(text)) {
    const wod = await getWordOfDay({ language, level, direction });
    if (wod) return wod;
  }

  // 4. Explicit side-by-side comparison
  const cmpMatch = text.match(COMPARE_RE) || text.match(COMPARE_ZH_RE) || text.match(COMPARE_SUFFIX_VI_RE);
  if (cmpMatch) {
    // Check curated confusion scripts (priority 85) first
    for (const s of SORTED_SCRIPTS) {
      if (s.priority !== 85) continue;
      if (s.patterns.some((re) => re.test(text))) {
        lastTopic = s.repeatable ? s.id : lastTopic;
        return pickNoRepeat(s.id, isVi ? s.replies.vi : s.replies.zh);
      }
    }
    const cmpReply = await lookupComparison(cmpMatch[1], cmpMatch[2], isVi);
    if (cmpReply) return cmpReply;
  }

  // 5. Match structured NINI_SCRIPTS by descending priority
  //    Bypass short social chitchat (priority 90) when user clearly asks dictionary/translation.
  const isDict = DICT_INTENT_RE.test(text);
  for (const s of SORTED_SCRIPTS) {
    if (s.priority === 90 && isDict) continue;
    if (s.patterns.some((re) => re.test(text))) {
      lastTopic = s.repeatable ? s.id : (s.id === 'creator' || s.priority <= 85 ? s.id : lastTopic);
      return pickNoRepeat(s.id, isVi ? s.replies.vi : s.replies.zh);
    }
  }

  // 6. Data-backed lookups
  if (RADICAL_RE.test(text)) {
    const rad = await lookupRadical(text, isVi);
    if (rad) return rad;
  }
  if (GRAMMAR_QUERY_RE.test(text)) {
    const g = await lookupGrammar(text, isVi);
    if (g) return g;
  }
  if (DIALOGUE_QUERY_RE.test(text)) {
    const d = await lookupDialogue(text, isVi);
    if (d) return d;
  }

  // Vietnamese sentence check (explicit prefix OR 4+ words without question mark)
  const wantsGrammarCheck = GRAMMAR_PREFIX_RE.test(text);
  const candidateSentence = wantsGrammarCheck ? text.replace(GRAMMAR_PREFIX_RE, '').trim() : text;
  if (wantsGrammarCheck || (candidateSentence.split(/\s+/).length >= 4 && !/[?？]/.test(candidateSentence))) {
    try {
      const { analyzeVietnameseLocally } = await import('./aiFeatures');
      const res = analyzeVietnameseLocally(candidateSentence);
      if (wantsGrammarCheck || !res.is_natural) {
        const exp = res.explanation_zh ? `\n${res.explanation_zh}` : '';
        const ex = res.examples?.[0] ? `\n${isVi ? 'Ví dụ' : '例句'}: ${res.examples[0].vi} (${res.examples[0].zh})` : '';
        if (res.is_natural) {
          return isVi
            ? `Câu "${candidateSentence}" nghe tự nhiên rồi đó!${ex}`
            : `这句“${candidateSentence}”挺自然的！${ex}`;
        }
        return isVi
          ? `Gợi ý sửa tự nhiên hơn:\n"${res.corrected}"\n${res.issue_summary || ''}${exp}${ex}`
          : `可以改得更自然一些：\n“${res.corrected}”\n${res.issue_summary || ''}${exp}${ex}`;
      }
    } catch {
      /* ignore dynamic load errors */
    }
  }

  const dictReply = await lookupVocabulary(text, isVi);
  if (dictReply) return dictReply;

  // 7. Friendly anti-repeat fallback
  return pickNoRepeat('fallback', isVi ? NINI_FALLBACKS.vi : NINI_FALLBACKS.zh);
}
