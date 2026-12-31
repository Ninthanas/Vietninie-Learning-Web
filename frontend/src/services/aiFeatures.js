import { AI_BASE_URL } from './chatApi';
import { recordMissionProgress } from './missions';

const MISTAKES_KEY = 'vietninie_saved_mistakes';
const listeners = new Set();

export const subscribeMistakes = (fn) => {
  listeners.add(fn);
  return () => listeners.delete(fn);
};

function notifyMistakes() {
  listeners.forEach((fn) => fn());
}

export function getSavedMistakes() {
  try {
    const raw = localStorage.getItem(MISTAKES_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveMistake(entry) {
  const list = getSavedMistakes();
  const normalized = (entry.original || '').trim().toLowerCase();
  const filtered = list.filter((item) => (item.original || '').trim().toLowerCase() !== normalized);
  const next = [
    {
      id: Date.now(),
      original: entry.original,
      corrected: entry.corrected,
      explanationZh: entry.explanation_zh || entry.explanationZh || '',
      issueSummary: entry.issue_summary || entry.issueSummary || '',
      examples: entry.examples || [],
      savedAt: new Date().toISOString().slice(0, 10)
    },
    ...filtered
  ].slice(0, 50);
  localStorage.setItem(MISTAKES_KEY, JSON.stringify(next));
  notifyMistakes();
  return next;
}

export function removeSavedMistake(id) {
  const next = getSavedMistakes().filter((item) => item.id !== id);
  localStorage.setItem(MISTAKES_KEY, JSON.stringify(next));
  notifyMistakes();
  return next;
}

// ---------------------------------------------------------------------------
// Offline rule-based Vietnamese checker (works 100% on static GitHub Pages)
// ---------------------------------------------------------------------------
// Unicode-safe word boundaries (JS `\b` only works for ASCII letters and breaks on Vietnamese diacritics)
const WB_START = '(?<=^|[\\s,.!?;:"\'“”‘’()\\[\\]])';
const WB_END = '(?=$|[\\s,.!?;:"\'“”‘’()\\[\\]])';
const viRegex = (body) => new RegExp(`${WB_START}${body}${WB_END}`, 'i');

const GRAMMAR_RULES = [
  {
    pattern: viRegex('ăn uống\\s+(phở|cơm|bún|mì|bánh|cháo|lẩu|đồ ăn|món)'),
    replace: (_, food) => `ăn ${food}`,
    issue_summary: '动宾搭配不够自然（多加了“uống”）',
    explanation_zh:
      '“ăn uống”表示泛指“吃喝”，后面一般不直接接具体食物。想表达“吃河粉/吃饭”，直接用“ăn + 食物”更自然。',
    examples: [
      { vi: 'Tôi rất thích ăn phở bò.', zh: '我非常喜欢吃牛肉河粉。' },
      { vi: 'Trưa nay bạn muốn ăn cơm hay ăn bún?', zh: '今天中午你想吃米饭还是吃米粉？' }
    ]
  },
  {
    pattern: viRegex('ăn\\s+(thuốc|vitamin|thuốc cảm)'),
    replace: (_, med) => `uống ${med}`,
    issue_summary: '动词搭配错误（吃药用 uống）',
    explanation_zh:
      '中文说“吃药”，但越南语里吃药固定使用“uống thuốc”（喝药），不用“ăn thuốc”。',
    examples: [
      { vi: 'Bạn nhớ uống thuốc đúng giờ nhé.', zh: '记得按时吃药哦。' },
      { vi: 'Tôi vừa uống thuốc cảm rồi.', zh: '我刚吃过感冒药了。' }
    ]
  },
  {
    pattern: viRegex('ăn\\s+(trà|cà phê|nước|bia|sữa)'),
    replace: (_, drink) => `uống ${drink}`,
    issue_summary: '动词搭配错误（喝饮品要用 uống）',
    explanation_zh: '茶、咖啡、水、啤酒、牛奶等饮品应搭配动词“uống”（喝），而不是“ăn”（吃）。',
    examples: [
      { vi: 'Sáng nào tôi cũng uống cà phê.', zh: '我每天早上都喝咖啡。' },
      { vi: 'Bạn muốn uống trà hay nước lọc?', zh: '你想喝茶还是白开水？' }
    ]
  },
  {
    pattern: viRegex('uống\\s+(phở|cơm|bún|bánh mì)'),
    replace: (_, food) => `ăn ${food}`,
    issue_summary: '动词搭配错误（吃主食用 ăn）',
    explanation_zh: '越南语里吃河粉、米饭、米粉、法棍面包通常用“ăn”，即使河粉有汤也习惯说“ăn phở”。',
    examples: [
      { vi: 'Sáng nay tôi ăn bánh mì trứng.', zh: '今天早上我吃了鸡蛋法棍。' },
      { vi: 'Mình đi ăn phở nhé!', zh: '我们去吃河粉吧！' }
    ]
  },
  {
    pattern: viRegex('của tôi\\s+(bạn|mẹ|bố|ba|anh|chị|em|nhà|xe|sách|tên|công ty|giáo viên)'),
    replace: (_, noun) => `${noun} của tôi`,
    issue_summary: '语序与中文相反（中心语要在“của”前面）',
    explanation_zh:
      '越南语的定语通常放在名词后面。中文说“我的朋友”，越南语要说“bạn của tôi”，不能把“của tôi”放在名词前面。',
    examples: [
      { vi: 'Đây là bạn của tôi.', zh: '这是我的朋友。' },
      { vi: 'Nhà của tôi ở gần đây.', zh: '我家在这附近。' }
    ]
  },
  {
    pattern: viRegex('một\\s+cái\\s+(bạn|người|giáo viên|học sinh|bác sĩ|nhân viên)'),
    replace: (_, person) => (person.toLowerCase() === 'người' ? 'một người' : `một người ${person}`),
    issue_summary: '量词使用不当（指人不用 cái）',
    explanation_zh:
      '“cái”主要用来修饰物品，不能用于指人。指人时常用“người”（如 một người bạn）或直接用职业名词。',
    examples: [
      { vi: 'Tôi có một người bạn Việt Nam.', zh: '我有一个越南朋友。' },
      { vi: 'Cô ấy là một giáo viên rất tốt.', zh: '她是一位很好的老师。' }
    ]
  },
  {
    pattern: viRegex('(hai|ba|nhiều|mấy)\\s+cái\\s+(người|bạn|học sinh|giáo viên)'),
    replace: (_, num, person) => (person.toLowerCase() === 'người' ? `${num} người` : `${num} người ${person}`),
    issue_summary: '量词使用不当（多人同样不用 cái）',
    explanation_zh: '在“hai / ba / nhiều / mấy”后面指人时，也应使用“người”，不用物品量词“cái”。',
    examples: [
      { vi: 'Tôi có nhiều người bạn ở Hà Nội.', zh: '我在河内有很多朋友。' },
      { vi: 'Phòng này có ba người học sinh mới.', zh: '这个班有三名新学生。' }
    ]
  },
  {
    pattern: viRegex('rất\\s+(ngon|đẹp|tốt|vui|thích|khó|dễ|đắt|rẻ)\\s+(lắm|quá)'),
    replace: (_, adj) => `rất ${adj}`,
    issue_summary: '程度副词重复（rất 和 lắm/quá 不要同时用）',
    explanation_zh:
      '“rất + 形容词”和“形容词 + lắm/quá”都表示“很/太”，日常表达中二选一即可，不需要叠用。',
    examples: [
      { vi: 'Món phở này rất ngon.', zh: '这碗河粉很好吃。' },
      { vi: 'Hôm nay trời đẹp quá!', zh: '今天天气真好啊！' }
    ]
  },
  {
    pattern: viRegex('không có\\s+(tốt|đẹp|đắt|rẻ|khỏe|vui|ngon|khó|dễ|bận|rảnh)'),
    replace: (_, adj) => `không ${adj}`,
    issue_summary: '否定词多加了“có”',
    explanation_zh:
      '在越南语形容词前面表达否定，直接用“không + 形容词”即可，不需要像中文“没那么贵”那样加上“có”。',
    examples: [
      { vi: 'Món này không đắt lắm đâu.', zh: '这道菜不算太贵。' },
      { vi: 'Hôm nay tôi không bận.', zh: '今天我不忙。' }
    ]
  },
  {
    pattern: viRegex('tôi\\s+là\\s+tên\\s+'),
    replace: () => 'tên tôi là ',
    issue_summary: '自我介绍语序不够自然',
    explanation_zh: '表达“我叫……”应说“tên tôi là …”或“tôi tên là …”，不用“tôi là tên”。',
    examples: [
      { vi: 'Xin chào, tên tôi là Minh.', zh: '你好，我叫阿明。' },
      { vi: 'Tôi tên là Lan, rất vui được gặp bạn.', zh: '我叫阿兰，很高兴认识你。' }
    ]
  },
  {
    pattern: viRegex('học tập\\s+(tiếng Việt|tiếng Trung|tiếng Anh|ngoại ngữ)'),
    replace: (_, lang) => `học ${lang}`,
    issue_summary: '动词“học tập”后面通常不直接加具体语言',
    explanation_zh:
      '“học tập”偏书面且常单独使用（学习），具体说“学越南语”时，用简短自然的“học tiếng Việt”。',
    examples: [
      { vi: 'Tôi đang học tiếng Việt mỗi ngày.', zh: '我每天都在学越南语。' },
      { vi: 'Bạn học tiếng Việt bao lâu rồi?', zh: '你学越南语多久了？' }
    ]
  },
  {
    pattern: viRegex('(hôm qua|tuần trước|năm ngoái)([^.!?]*)(?<=^|\\s)sẽ(?=$|\\s)'),
    replace: (full) => full.replace(/(?<=^|\s)sẽ(?=$|\s)/i, 'đã'),
    issue_summary: '时间词与时态标记不一致',
    explanation_zh:
      '句中出现了过去时间（如 hôm qua 昨天），后面的动作应使用表示过去的“đã”，而不是表示将来的“sẽ”。',
    examples: [
      { vi: 'Hôm qua tôi đã đi siêu thị.', zh: '昨天我去了超市。' },
      { vi: 'Ngày mai tôi sẽ đi làm sớm.', zh: '明天我会早点去上班。' }
    ]
  },
  {
    pattern: viRegex('(ngày mai|tuần sau|năm sau)([^.!?]*)(?<=^|\\s)đã(?=$|\\s)'),
    replace: (full) => full.replace(/(?<=^|\s)đã(?=$|\s)/i, 'sẽ'),
    issue_summary: '时间词与时态标记不一致（将来时间配 sẽ）',
    explanation_zh:
      '句中出现了将来时间（如 ngày mai 明天），后面的动作应使用表示将来的“sẽ”，而不是表示过去的“đã”。',
    examples: [
      { vi: 'Ngày mai tôi sẽ đi Hà Nội.', zh: '明天我将去河内。' },
      { vi: 'Tuần sau chúng tôi sẽ họp online.', zh: '下周我们将开线上会议。' }
    ]
  },
  {
    pattern: viRegex('đi\\s+đến\\s+ở\\s+'),
    replace: () => 'đi đến ',
    issue_summary: '介词重复（đi đến 后无需再加 ở）',
    explanation_zh: '表达“去某地”直接用“đi đến + 地点”，不需要再叠加“ở”。',
    examples: [
      { vi: 'Chiều nay tôi đi đến công ty.', zh: '今天下午我去公司。' },
      { vi: 'Bạn đi đến sân bay bằng xe gì?', zh: '你坐什么车去机场？' }
    ]
  },
  {
    pattern: viRegex('ở tại'),
    replace: () => 'ở',
    issue_summary: '介词重复（ở 和 tại 只需用一个）',
    explanation_zh:
      '“ở”和“tại”都表示“在……”，日常口语中只用“ở”就非常自然了，连用“ở tại”会显得重复。',
    examples: [
      { vi: 'Tôi sống ở Hà Nội.', zh: '我住在河内。' },
      { vi: 'Mình gặp nhau ở quán cà phê nhé.', zh: '我们在咖啡店见面吧。' }
    ]
  }
].filter((r) => !r.skip);

function capitalizeSentence(text) {
  const trimmed = text.trim();
  if (!trimmed) return '';
  return trimmed.charAt(0).toUpperCase() + trimmed.slice(1);
}

export function analyzeVietnameseLocally(rawSentence, language = 'zh') {
  const isVi = language === 'vi';
  const sentence = (rawSentence || '').trim();
  if (!sentence) {
    return {
      is_natural: false,
      corrected: '',
      issue_summary: isVi ? 'Vui lòng nhập câu tiếng Việt' : '请输入越南语句子',
      explanation_zh: isVi
        ? 'Hãy nhập một câu tiếng Việt bạn muốn kiểm tra vào ô phía trên.'
        : '请在输入框中输入一句你想检查的越南语。',
      examples: [],
      source: 'offline'
    };
  }

  if (/[\u4e00-\u9fff]/.test(sentence)) {
    return {
      is_natural: false,
      corrected: '',
      validation_error: true,
      issue_summary: isVi ? 'Vui lòng nhập câu tiếng Việt để kiểm tra' : '检测到中文输入，请输入越南语练习句子',
      explanation_zh: isVi
        ? 'Công cụ này dùng để soát lỗi câu tiếng Việt. Bạn hãy nhập một câu tiếng Việt (kể cả vài từ ngắn) để kiểm tra nhé!'
        : '语法检查功能用于帮你检查越南语句子。请尝试用越南语输入你想表达的话，哪怕只有几个词也可以！',
      examples: [
        { vi: 'Tôi muốn uống cà phê sữa đá.', zh: '我想喝冰奶咖啡。' },
        { vi: 'Cái này bao nhiêu tiền?', zh: '这个多少钱？' }
      ],
      source: 'offline'
    };
  }

  for (const rule of GRAMMAR_RULES) {
    if (rule.pattern.test(sentence)) {
      const corrected = capitalizeSentence(sentence.replace(rule.pattern, rule.replace));
      return {
        is_natural: false,
        corrected,
        issue_summary: rule.issue_summary,
        explanation_zh: rule.explanation_zh,
        examples: rule.examples,
        source: 'offline'
      };
    }
  }

  const hasDiacritics = /[ăâđêôơưáàảãạắằẳẵặấầẩẫậéèẻẽẹếềểễệíìỉĩịóòỏõọốồổỗộớờởỡợúùủũụứừửữựýỳỷỹỵ]/i.test(sentence);
  if (!hasDiacritics && sentence.split(/\s+/).length >= 2) {
    return {
      is_natural: false,
      corrected: capitalizeSentence(sentence),
      issue_summary: isVi ? 'Câu đang thiếu dấu thanh tiếng Việt' : '句子缺少越南语声调符号',
      explanation_zh: isVi
        ? 'Trật tự từ khá ổn rồi! Bạn nhớ thêm đầy đủ dấu thanh và chữ có mũ/móc (ă, â, đ, ê, ô, ơ, ư) để câu chính xác nghĩa nhé.'
        : '你的词序看起来不错！不过越南语的六个声调和字母变音（如 ă, â, đ, ê, ô, ơ, ư）会改变词义，建议加上完整声调后再读一读。',
      examples: [
        { vi: 'Xin chào, tôi là người Trung Quốc.', zh: '你好，我是中国人。' },
        { vi: 'Tôi rất thích ăn phở Việt Nam.', zh: '我非常喜欢吃越南河粉。' }
      ],
      source: 'offline'
    };
  }

  return {
    is_natural: true,
    corrected: capitalizeSentence(sentence),
    issue_summary: isVi ? 'Cấu trúc câu cơ bản tự nhiên!' : '句子结构基本自然！',
    explanation_zh: isVi
      ? 'Câu này rõ nghĩa và đúng trật tự cơ bản. Bạn có thể bấm nghe mẫu để luyện ngữ điệu hoặc thử viết câu dài hơn nhé.'
      : '从基础语法和常见搭配来看，这句话表达清晰自然。你可以点击发音按钮听一听语调，或者再试试用更长的句子练习。',
    examples: [
      { vi: 'Hôm nay thời tiết rất đẹp.', zh: '今天天气很好。' },
      { vi: 'Bạn có thể nói chậm hơn một chút không?', zh: '你可以说慢一点吗？' }
    ],
    source: 'offline'
  };
}

export async function checkVietnameseGrammar({ sentence, level = 'A1', language = 'zh' }) {
  recordMissionProgress('explore', 3);
  if (/[\u4e00-\u9fff]/.test(String(sentence || ''))) {
    return analyzeVietnameseLocally(sentence, language);
  }
  if (AI_BASE_URL) {
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 8000);
      const res = await fetch(`${AI_BASE_URL}/api/ai/grammar-check`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sentence: sentence.trim(), level, language }),
        signal: controller.signal
      });
      clearTimeout(timer);
      if (res.ok) {
        const data = await res.json();
        return { ...data, source: 'ai' };
      }
    } catch {
      // Fall back smoothly to local analyzer for static/offline resilience
    }
  }
  return analyzeVietnameseLocally(sentence, language);
}

// ---------------------------------------------------------------------------
// AI Conversation Practice (6 scenarios + static HTML fallback)
// ---------------------------------------------------------------------------
export const CONVERSATION_TOPICS = [
  {
    id: 'food',
    titleZh: '点餐 · Quán ăn',
    titleVi: 'Gọi món ăn',
    descZh: '在越南餐厅点河粉、咖啡并询问价格',
    descVi: 'Gọi phở, cà phê và hỏi giá tại quán',
    partnerRoleZh: '店员',
    openerVi: 'Chào bạn! Hôm nay bạn muốn ăn hay uống gì ạ?',
    openerZh: '你好！请问今天你想吃点什么或喝点什么？',
    starterHintVi: 'Cho tôi một bát phở bò và một ly cà phê sữa đá.',
    starterHintZh: '给我一碗牛肉河粉和一杯冰奶咖啡。'
  },
  {
    id: 'shopping',
    titleZh: '购物 · Mua sắm',
    titleVi: 'Mua sắm',
    descZh: '问价钱、挑选颜色尺码与礼貌砍价',
    descVi: 'Hỏi giá, chọn màu và mặc cả nhẹ nhàng',
    partnerRoleZh: '店主',
    openerVi: 'Chào bạn, bạn đang tìm mua gì vậy? Cứ xem tự nhiên nhé!',
    openerZh: '你好，你想买点什么呢？随便看看哦！',
    starterHintVi: 'Cái áo này bao nhiêu tiền vậy?',
    starterHintZh: '这件衣服多少钱？'
  },
  {
    id: 'intro',
    titleZh: '自我介绍 · Làm quen',
    titleVi: 'Giới thiệu bản thân',
    descZh: '介绍名字、国籍与学习越南语的原因',
    descVi: 'Nói tên, quốc tịch và sở thích',
    partnerRoleZh: '越南新朋友',
    openerVi: 'Xin chào! Rất vui được gặp bạn. Bạn tên là gì thế?',
    openerZh: '你好！很高兴认识你。你叫什么名字？',
    starterHintVi: 'Chào bạn, tôi tên là Minh. Tôi là người Trung Quốc.',
    starterHintZh: '你好，我叫 Minh。我是中国人。'
  },
  {
    id: 'directions',
    titleZh: '问路 · Hỏi đường',
    titleVi: 'Hỏi đường',
    descZh: '询问地铁站、咖啡店或超市怎么走',
    descVi: 'Hỏi đường đến quán cà phê hoặc siêu thị',
    partnerRoleZh: '热心路人',
    openerVi: 'Chào bạn, trông bạn đang tìm đường phải không? Mình giúp gì được không?',
    openerZh: '你好，看你好像在找路对吗？需要帮忙吗？',
    starterHintVi: 'Xin lỗi, cho tôi hỏi đường đi đến siêu thị gần nhất?',
    starterHintZh: '不好意思，请问去最近的超市怎么走？'
  },
  {
    id: 'friends',
    titleZh: '朋友聊天 · Trò chuyện',
    titleVi: 'Trò chuyện với bạn bè',
    descZh: '聊聊周末计划、天气与喜欢吃的菜',
    descVi: 'Nói về cuối tuần, thời tiết và sở thích',
    partnerRoleZh: '好朋友 Lan',
    openerVi: 'Cuối tuần này bạn có rảnh không? Mình đi uống cà phê nhé!',
    openerZh: '这周末你有空吗？我们去喝咖啡吧！',
    starterHintVi: 'Cuối tuần này tôi rảnh. Mình hẹn nhau lúc 9 giờ nhé.',
    starterHintZh: '这周末我有空。我们约9点吧。'
  },
  {
    id: 'daily',
    titleZh: '日常对话 · Hằng ngày',
    titleVi: 'Giao tiếp hằng ngày',
    descZh: '打招呼、问近况与简单告别',
    descVi: 'Chào hỏi, hỏi thăm công việc và sức khỏe',
    partnerRoleZh: '同事/邻居',
    openerVi: 'Chào buổi sáng! Hôm nay công việc của bạn thế nào?',
    openerZh: '早上好！今天你的工作怎么样？',
    starterHintVi: 'Chào buổi sáng! Hôm nay tôi hơi bận nhưng rất vui.',
    starterHintZh: '早上好！今天我有点忙，但很开心。'
  }
];

function localConversationTurn({ topicId, message, history, finish }) {
  const topic = CONVERSATION_TOPICS.find((t) => t.id === topicId) || CONVERSATION_TOPICS[0];
  const check = message ? analyzeVietnameseLocally(message) : null;
  const gentle_correction = check && !check.is_natural ? `小提示：试试说 “${check.corrected}” —— ${check.issue_summary}` : null;

  if (finish) {
    const userTurns = (history || []).filter((m) => m.role === 'user').length + (message ? 1 : 0);
    return {
      reply_vi: 'Cảm ơn bạn đã trò chuyện cùng mình hôm nay! Hẹn gặp lại nhé!',
      reply_zh: '谢谢你今天和我聊天！下次见哦！',
      gentle_correction,
      feedback_summary: `做得很好！你在「${topic.titleZh}」场景中完成了 ${userTurns} 轮越南语对话练习。建议记住刚才练习的常用句型，多点击发音跟读几次会更顺口。`,
      source: 'offline'
    };
  }

  const lower = (message || '').toLowerCase();
  let reply_vi = 'Hay quá! Bạn nói tiếp đi, mình đang nghe đây.';
  let reply_zh = '太棒了！请继续说，我在听呢。';

  if (topic.id === 'food') {
    if (lower.includes('phở') || lower.includes('bún') || lower.includes('cơm')) {
      reply_vi = 'Dạ có ngay ạ! Bạn muốn uống thêm trà đá hay cà phê sữa đá không?';
      reply_zh = '好的，马上来！您想再喝点冰茶还是冰奶咖啡吗？';
    } else if (lower.includes('bao nhiêu') || lower.includes('tiền') || lower.includes('tính')) {
      reply_vi = 'Tổng cộng là 65.000 đồng ạ. Bạn ăn ngon miệng nhé!';
      reply_zh = '一共是 65,000 越南盾。祝您用餐愉快！';
    } else if (lower.includes('cà phê') || lower.includes('trà') || lower.includes('nước')) {
      reply_vi = 'Dạ vâng, bạn muốn ít đường hay nhiều đá ạ?';
      reply_zh = '好的，您要少糖还是多冰呢？';
    } else {
      reply_vi = 'Quán mình có phở bò, bún chả và cà phê rất ngon. Bạn chọn món nào ạ?';
      reply_zh = '我们店有牛肉河粉、烤肉米粉和非常好喝的咖啡，您选哪一道呢？';
    }
  } else if (topic.id === 'shopping') {
    if (lower.includes('bao nhiêu') || lower.includes('giá')) {
      reply_vi = 'Cái này giá 250.000 đồng ạ. Nếu bạn lấy hai cái mình giảm chút cho nhé!';
      reply_zh = '这个价格是 250,000 越南盾。如果你买两件我可以给你优惠一点哦！';
    } else if (lower.includes('đắt') || lower.includes('giảm')) {
      reply_vi = 'Vậy mình để cho bạn giá 220.000 đồng nhé, đẹp lắm luôn!';
      reply_zh = '那我算你 220,000 越南盾吧，真的很划算好看！';
    } else {
      reply_vi = 'Bạn thích màu trắng hay màu đen? Mình có đủ size từ S đến L đó.';
      reply_zh = '你喜欢白色还是黑色？我们从 S 到 L 码都有哦。';
    }
  } else if (topic.id === 'intro') {
    if (lower.includes('tên') || lower.includes('trung quốc') || lower.includes('mình là') || lower.includes('tôi là')) {
      reply_vi = 'Rất vui được làm quen! Tiếng Việt của bạn tốt lắm. Bạn học tiếng Việt bao lâu rồi?';
      reply_zh = '很高兴认识你！你的越南语真不错。你学越南语多久了？';
    } else {
      reply_vi = 'Bạn đến Việt Nam du lịch hay làm việc vậy?';
      reply_zh = '你是来越南旅游还是工作的呢？';
    }
  } else if (topic.id === 'directions') {
    if (lower.includes('ở đâu') || lower.includes('đường') || lower.includes('siêu thị') || lower.includes('cà phê')) {
      reply_vi = 'Bạn đi thẳng khoảng 200 mét, rồi rẽ phải ở ngã tư là thấy ngay nhé!';
      reply_zh = '你直走大约 200 米，然后在十字路口右转就能看到了！';
    } else if (lower.includes('cảm ơn')) {
      reply_vi = 'Không có gì đâu! Chúc bạn đi đường vui vẻ nhé.';
      reply_zh = '不客气！祝你一路顺风。';
    } else {
      reply_vi = 'Gần đây đi bộ rất tiện. Bạn muốn đi bộ hay gọi xe?';
      reply_zh = '这附近走路很方便。你是想走路还是打车呢？';
    }
  } else if (topic.id === 'friends') {
    if (lower.includes('rảnh') || lower.includes('được') || lower.includes('ok') || lower.includes('giờ')) {
      reply_vi = 'Tuyệt vời! Vậy sáng Chủ nhật mình gặp nhau ở quán cà phê cũ nhé!';
      reply_zh = '太好了！那我们周日上午在老地方咖啡店见吧！';
    } else {
      reply_vi = 'Hôm nay bạn làm việc có mệt không? Tối nay bạn định ăn gì?';
      reply_zh = '今天工作累不累？今晚你打算吃什么？';
    }
  } else {
    if (lower.includes('khỏe') || lower.includes('tốt') || lower.includes('vui') || lower.includes('bận')) {
      reply_vi = 'Nghe vậy mình cũng vui lây! Hôm nay trời mát mẻ quá ha.';
      reply_zh = '听你这么说我也开心！今天天气真凉爽啊。';
    } else {
      reply_vi = 'Chiều nay bạn có kế hoạch gì chưa?';
      reply_zh = '今天下午你有什么安排吗？';
    }
  }

  return {
    reply_vi,
    reply_zh,
    gentle_correction,
    feedback_summary: null,
    source: 'offline'
  };
}

export async function sendAiConversationTurn({ topicId, message, history, level = 'A1', finish = false }) {
  recordMissionProgress('explore', 3);
  const topic = CONVERSATION_TOPICS.find((t) => t.id === topicId) || CONVERSATION_TOPICS[0];
  if (AI_BASE_URL) {
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 9000);
      const res = await fetch(`${AI_BASE_URL}/api/ai/conversation`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic: `${topic.titleVi} (${topic.titleZh})`,
          message,
          history: (history || []).map((m) => ({ role: m.role, content: m.content })),
          level,
          finish,
          language: 'zh'
        }),
        signal: controller.signal
      });
      clearTimeout(timer);
      if (res.ok) {
        const data = await res.json();
        return { ...data, source: 'ai' };
      }
    } catch {
      // Fall back smoothly to local conversation partner on static HTML
    }
  }
  return localConversationTurn({ topicId, message, history, finish });
}
