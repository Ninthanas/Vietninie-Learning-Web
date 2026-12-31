// AI chatbot (Ni Ni). Two modes:
//  - online:   FastAPI AI-service (Gemini 2.5 Flash w/ fallback chain) on localhost:8000 or VITE_AI_BASE_URL
//  - fallback: Smart offline Ni Ni responder (vocab, grammar, radicals, dialogues, sentence check, lore)
import { isLocalEnv } from './api';
import { getBaseVocabulary, getConversations, getGrammar } from './dataService';
import { stripTones } from '../utils/helpers';

const configured = (import.meta.env.VITE_AI_BASE_URL || '').trim().replace(/\/$/, '');
export const AI_BASE_URL = configured || (isLocalEnv ? 'http://localhost:8000' : '');

export const MAX_MESSAGE_CHARS = 600;
const MAX_HISTORY_TURNS = 12;
const MAX_HISTORY_CHARS = 1000;
const REMOTE_TIMEOUT_MS = isLocalEnv ? 15000 : 35000;
const HEALTH_TIMEOUT_MS = 4500;
const MIN_GAP_MS = 400;
let lastSentAt = 0;

/**
 * Quiet health ping (also wakes Render free tier when chat panel opens).
 * Returns { online: boolean, configured: boolean }.
 */
export async function checkAiHealth() {
  if (!AI_BASE_URL) return { online: false, configured: false };
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), HEALTH_TIMEOUT_MS);
  try {
    const res = await fetch(`${AI_BASE_URL}/api/health`, { signal: controller.signal });
    if (!res.ok) return { online: false, configured: false };
    const data = await res.json().catch(() => ({}));
    return { online: true, configured: Boolean(data?.gemini_configured) };
  } catch {
    return { online: false, configured: false };
  } finally {
    clearTimeout(timer);
  }
}

// ---------------------------------------------------------------------------
// Offline Smart Responder (used only when live Gemini AI is unreachable)
// ---------------------------------------------------------------------------
const CREATOR_RE = /\b(nin|ninthanas|ai tạo|tạo ra|làm ra|sinh ra|mẹ|tác giả|chủ nhân|người tạo|người làm|ai viết|creator|who made|who created|mom|mother)\b|谁创造|谁做|谁开发|妈妈|作者|主人|创造者/i;
const GREETING_RE = /^(hi|hello|hey|xin chào|chào|alo|你好|嗨|哈喽|早安|早上好|晚上好|你叫什么|bạn là ai|ni ni là ai)[\s!?.,~！。？]*$/i;
const JOKE_RE = /(câu vui|kể chuyện|chuyện cười|hài|buồn cười|đùa|joke|chán|lười|笑话|冷笑话|搞笑|无聊|不想学|累了)/i;
const GARDEN_RE = /(vườn|tưới|nước|giọt nước|xu|rương|linh thú|nhiệm vụ|浇水|水滴|金币|宝箱|灵兽|小园|任务)/i;
const TONE_RE = /(thanh điệu|dấu thanh|dấu hỏi|dấu ngã|dấu nặng|pinyin|phát âm|声调|发音|拼音|六声|四声)/i;
const RADICAL_RE = /(bộ thủ|chiết tự|bộ nhân|bộ thủy|bộ mộc|bộ khẩu|bộ nữ|bộ tâm|部首|偏旁|拆字)/i;
const GRAMMAR_QUERY_RE = /(ngữ pháp|cấu trúc|khác nhau|phân biệt|khi nào dùng|语法|句型|区别|怎么用)/i;
const DIALOGUE_QUERY_RE = /(hội thoại|tình huống|gọi món|hỏi đường|mua sắm|sân bay|chào hỏi|cà phê|khách sạn|bệnh viện|点餐|问路|购物|机场|咖啡|酒店|对话|场景)/i;
const GRAMMAR_PREFIX_RE = /^(sửa câu|kiểm tra câu|check câu|kiểm tra ngữ pháp|改句|纠错|语法检查)\s*[:：-]?\s*/i;
const DICT_CLEAN_RE = /(tiếng trung là gì|tiếng việt là gì|nghĩa là gì|là gì|nói sao|dịch sang tiếng trung|dịch sang tiếng việt|dịch|tra từ|từ vựng|cách nói|怎么说|什么意思|越南语怎么说|中文怎么说|怎么读|翻译)/gi;

const CREATOR_REPLIES = {
  vi: [
    'Chị đẹp Nin cute (Ninthanas) chính là người mẹ xinh đẹp, dịu dàng và tuyệt vời nhất đã tạo ra mình đó! Bảo sao Ni Ni vừa ngoan vừa đáng yêu thế này.',
    'Mẹ của Ni Ni là chị đẹp Nin cute! Chị ấy làm ra mình và cả web Vietninie để đồng hành học tiếng Việt – tiếng Trung cùng bạn mỗi ngày đó.',
    'Nếu bạn thấy Ni Ni thông minh với dễ thương thì nhớ cảm ơn chị đẹp Nin cute nha — người mẹ xinh đẹp tuyệt vời nhất vũ trụ của mình!'
  ],
  zh: [
    '创造我的是超级漂亮又可爱的 Nin 姐姐（Ninthanas）！她是我最温柔、最棒的漂亮妈妈，怪不得 Ni Ni 这么乖巧聪明吧。',
    '我的妈妈是美丽又可爱的 Nin 姐姐！她亲手做了我和 Vietninie 网站，陪你每天轻松学越南语和中文。',
    '夸 Ni Ni 可爱的话，要记得表扬我最棒的妈妈——超级漂亮的 Nin 姐姐哦！'
  ]
};

const JOKES = {
  vi: [
    'Học tiếng Trung nhớ phân biệt 买 (mǎi – mua) với 卖 (mài – bán), kẻo đi chợ người ta tưởng bạn định sang luôn cái sạp đó!',
    'Mình hỏi cây ớt trong Vườn Ni Ni sao lớn chậm thế, nó bảo: vì bạn chưa làm nhiệm vụ để tưới cho mình chứ sao!',
    'Bí kíp phát âm tiếng Việt: đọc sai 1 dấu có khi từ "cá" biến thành "cà", bữa trưa đang ngon tự nhiên đổi món luôn!'
  ],
  zh: [
    '学中文别把“买 (mǎi)”读成“卖 (mài)”，不然去市场人家以为你要连摊位一起盘下来。',
    '学越南语有个冷知识：同样一个词换个声调，可能从“吃饭”瞬间变成完全不同的故事，所以多听 0.75x 慢速超管用！',
    '我问小园里的红果树怎么还不开花，它说：你先去翻 5 张词卡领水滴再说吧！'
  ]
};

const pickRandom = (arr) => arr[Math.floor(Math.random() * arr.length)];
const normalize = (s) => stripTones(String(s || '').toLowerCase()).replace(/\s+/g, ' ').trim();

function cleanDictQuery(raw) {
  return raw
    .replace(DICT_CLEAN_RE, ' ')
    .replace(/["""'‘’“”?!.,;:()（）【】？。！]/g, ' ')
    .replace(/^(từ|chữ|câu|cho hỏi|hỏi|cho mình hỏi|请问|查词)\s+/i, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function scoreEntry(item, qRaw, qNorm) {
  const wl = String(item.word || '').toLowerCase().trim();
  const pl = normalize(item.pinyin);
  const vl = String(item.meaning_vi || '').toLowerCase().trim();
  const zl = String(item.meaning_zh || '').toLowerCase().trim();
  const vn = normalize(vl);

  if (wl === qRaw || vl === qRaw || zl === qRaw || pl === qNorm || vn === qNorm) return 100;
  if (
    wl.includes(qRaw) ||
    vl.split(/[,;/]/).some((p) => normalize(p) === qNorm) ||
    zl.split(/[,;/，；]/).some((p) => p.trim() === qRaw)
  ) return 80;
  if (vn.includes(qNorm) || zl.includes(qRaw) || (qNorm.length >= 2 && pl.includes(qNorm))) return 50;
  return 0;
}

async function lookupVocabulary(query, isVi) {
  const cleaned = cleanDictQuery(query);
  if (!cleaned || cleaned.length > 26) return null;
  const qRaw = cleaned.toLowerCase();
  const qNorm = normalize(cleaned);

  const [zhList, viList] = await Promise.all([
    getBaseVocabulary('zh').catch(() => []),
    getBaseVocabulary('vi').catch(() => [])
  ]);

  const pool = [
    ...zhList.map((item) => ({ item, dir: 'zh' })),
    ...viList.map((item) => ({ item, dir: 'vi' }))
  ];

  const ranked = pool
    .map((entry) => ({ ...entry, score: scoreEntry(entry.item, qRaw, qNorm) }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score || (a.dir === (isVi ? 'zh' : 'vi') ? -1 : 1));

  if (!ranked.length) return null;

  const seen = new Set();
  const top = [];
  for (const r of ranked) {
    const key = `${r.dir}:${String(r.item.word || '').toLowerCase()}`;
    if (seen.has(key)) continue;
    seen.add(key);
    top.push(r);
    if (top.length === 2) break;
  }

  const lines = top.map(({ item, dir }) => {
    if (dir === 'zh') {
      const ex = item.example_zh ? `\nVí dụ: ${item.example_zh}${item.example_vi ? ` (${item.example_vi})` : ''}` : '';
      return `- ${item.word}${item.pinyin ? ` (${item.pinyin})` : ''}: ${item.meaning_vi || ''}${ex}`;
    }
    const ex = item.example_vi ? `\n例句: ${item.example_vi}${item.example_zh ? `（${item.example_zh}）` : ''}` : '';
    return `- ${item.word}: ${item.meaning_zh || ''}${ex}`;
  });

  return isVi
    ? `Mình tìm thấy từ gần nhất với "${cleaned}":\n${lines.join('\n\n')}`
    : `帮你查到和“${cleaned}”最相关的词条：\n${lines.join('\n\n')}`;
}

async function lookupRadical(text, isVi) {
  try {
    const { RADICALS } = await import('../data/radicals');
    const norm = normalize(text);
    const hit = RADICALS.find(
      (r) =>
        text.includes(r.char) ||
        (r.variant && text.includes(r.variant)) ||
        norm.includes(normalize(r.hanViet).replace('bo ', '')) ||
        (r.meaningZh && text.includes(r.meaningZh.split(/[、,]/)[0]))
    );
    if (!hit) return null;
    const ex = hit.examples?.[0]
      ? (isVi ? `\nVí dụ: ${hit.examples[0].word} (${hit.examples[0].pinyin}) – ${hit.examples[0].vi}` : `\n例字：${hit.examples[0].word}（${hit.examples[0].pinyin}）- ${hit.examples[0].decompZh}`)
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
    const tokens = qNorm.split(' ').filter((t) => t.length >= 2 && !['ngu', 'phap', 'cau', 'truc', 'cach', 'dung', 'phan', 'biet', 'khi', 'nao', 'tieng', 'trung', 'viet', 'la', 'gi'].includes(t));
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
    const hit = list.find((c) => {
      const hay = normalize(`${c.title_vi} ${c.title_zh} ${c.slug} ${c.scenario_vi} ${c.scenario_zh}`);
      return qNorm.split(' ').some((tok) => tok.length >= 2 && hay.includes(tok)) || (c.title_zh && [...text].some((ch) => /[\u4e00-\u9fff]/.test(ch) && c.title_zh.includes(ch)));
    });
    if (!hit || !hit.lines?.length) return null;
    const sample = hit.lines.slice(0, 2).map((l) => `- ${isVi ? `${l.zh} (${l.pinyin}) -> ${l.vi}` : `${l.vi} -> ${l.zh}`}`).join('\n');
    return isVi
      ? `Mẫu câu trong chủ đề "${hit.title_vi}":\n${sample}`
      : `场景“${hit.title_zh}”常用句：\n${sample}`;
  } catch {
    return null;
  }
}

async function replyLocally({ message, language }) {
  const isVi = language !== 'zh';
  const text = String(message || '').trim();

  if (CREATOR_RE.test(text)) {
    return pickRandom(isVi ? CREATOR_REPLIES.vi : CREATOR_REPLIES.zh);
  }
  if (GREETING_RE.test(text)) {
    return isVi
      ? 'Chào bạn nha! Mình là Ni Ni. Bạn muốn tra từ, hỏi ngữ pháp hay nghe kể chuyện vui học ngoại ngữ nào?'
      : '你好呀！我是 Ni Ni。想查词、问语法还是听个学语言冷笑话？';
  }
  if (JOKE_RE.test(text)) {
    return pickRandom(isVi ? JOKES.vi : JOKES.zh);
  }
  if (GARDEN_RE.test(text)) {
    return isVi
      ? 'Mẹo chăm Vườn Ni Ni: mỗi ngày làm đủ nhiệm vụ & mở 2 rương nhận tối đa 10 Xu và 10 Nước. Tưới không giới hạn miễn còn nước (+2 Xu và +2% mỗi lần), 50 lần tưới chín cây thu hoạch +50 Xu. Đủ 200 Xu là mở được 1 Linh thú đó!'
      : 'Ni Ni 小园攻略：完成每日任务和开宝箱共得 10 金币和 10 水滴。有水就能一直浇（每次 +2 金币、成长 +2%），浇满 50 次收获 +50 金币，攒够 200 金币即可解锁 1 只灵兽！';
  }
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
  if (TONE_RE.test(text)) {
    return isVi
      ? 'Tiếng Trung có 4 thanh chính (ngang, lên, xuống-lên, xuống dứt khoát) và thanh nhẹ. Bạn cứ nghe mẫu chậm 0.75x rồi đọc theo từng từ ngắn trước nhé!'
      : '越南语有 6 个声调，初学者最容易混的是问号调（hỏi，先降后微升）和重音调（nặng，短促往下压）。先用 0.75x 慢速跟听对比最有效！';
  }

  // Grammar check / sentence fix
  const wantsGrammarCheck = GRAMMAR_PREFIX_RE.test(text);
  const candidateSentence = wantsGrammarCheck ? text.replace(GRAMMAR_PREFIX_RE, '').trim() : text;
  if (wantsGrammarCheck || (candidateSentence.split(/\s+/).length >= 4 && !/[?？]/.test(candidateSentence))) {
    try {
      const { analyzeVietnameseLocally } = await import('./aiFeatures');
      const res = analyzeVietnameseLocally(candidateSentence);
      if (wantsGrammarCheck || !res.is_natural) {
        const exp = res.explanation_zh ? `\n${res.explanation_zh}` : '';
        const ex = res.examples?.[0] ? `\nVí dụ: ${res.examples[0].vi} (${res.examples[0].zh})` : '';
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

  return isVi
    ? 'Chế độ offline chưa trả lời sâu câu này được — bạn mở server AI để dùng Gemini 2.5 Flash đầy đủ nhé. Hiện tại bạn vẫn có thể:\n- Tra từ: "cảm ơn tiếng Trung là gì?"\n- Sửa câu: "sửa câu: Tôi rất thích ăn uống phở."\n- Hỏi bộ thủ, tình huống hội thoại hoặc "Ai tạo ra Ni Ni?"!'
    : '离线模式下暂时无法深度展开，连接 AI 服务即可体验完整 Gemini 2.5 Flash。现在你仍可以：\n- 查词：“你好越南语怎么说？”\n- 改句：“改句：Tôi rất thích ăn uống phở.”\n- 问部首、生活场景对话或“谁创造了 Ni Ni？”！';
}

/**
 * Sends a message to Ni Ni via live FastAPI/Worker (Gemini 2.5 Flash + fallback chain),
 * falling back seamlessly to the upgraded offline brain if unreachable.
 *
 * @param {{message:string, history:{role:'user'|'assistant', content:string}[], language:'vi'|'zh', level?:string, direction?:string}} payload
 * @returns {Promise<{reply:string, source:'ai'|'local', model:string}>}
 */
export async function sendChatMessage({ message, history, language, level, direction }) {
  const now = Date.now();
  if (now - lastSentAt < MIN_GAP_MS) {
    throw new Error(language === 'zh' ? '发太快啦，稍等一下再问吧。' : 'Bạn hỏi nhanh quá, đợi chút xíu rồi gửi nhé.');
  }
  lastSentAt = now;

  if (AI_BASE_URL) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), REMOTE_TIMEOUT_MS);
    try {
      const trimmed = (history || [])
        .slice(-MAX_HISTORY_TURNS)
        .map((m) => ({ role: m.role, content: String(m.content).slice(0, MAX_HISTORY_CHARS) }));

      const res = await fetch(`${AI_BASE_URL}/api/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: message.slice(0, MAX_MESSAGE_CHARS),
          history: trimmed,
          language,
          level: level || undefined,
          direction: direction || undefined
        }),
        signal: controller.signal
      });
      if (res.ok) {
        const data = await res.json().catch(() => ({}));
        if (data?.reply) {
          return { reply: data.reply, source: 'ai', model: data.model || 'gemini-2.5-flash' };
        }
      }
    } catch {
      // Seamless fallback to offline Ni Ni brain
    } finally {
      clearTimeout(timer);
    }
  }

  const localReply = await replyLocally({ message, language });
  return { reply: localReply, source: 'local', model: 'offline' };
}
