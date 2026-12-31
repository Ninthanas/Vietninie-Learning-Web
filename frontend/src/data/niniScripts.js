// ============================================================================
// NI NI SCRIPT BANK — curated bilingual (VI + ZH) conversational scripts
// Plain-text only: NEVER include markdown (** / * / __ / # / backticks).
// Priority guide:
//   100 = Identity & Creator lore
//    90 = Social & emotional chit-chat
//    85 = High-frequency language confusions & cheat-sheets
//    80 = Study coaching & Vietninie web guide
// ============================================================================

const VI_S = '(?:^|[\\s,.!?;:"\'“”‘’()\\[\\]])';
const VI_E = '(?=$|[\\s,.!?;:"\'“”‘’()\\[\\]])';
const viPhrase = (body) => new RegExp(`${VI_S}(?:${body})${VI_E}`, 'i');

export const NINI_SCRIPTS = [
  // --------------------------------------------------------------------------
  // 100 · IDENTITY & LORE
  // --------------------------------------------------------------------------
  {
    id: 'creator',
    priority: 100,
    patterns: [
      viPhrase('nin|ninthanas|ai tạo|tạo ra|làm ra|sinh ra|mẹ của|tác giả|chủ nhân|người tạo|người làm|ai viết|creator|who made|who created|your mom|your mother'),
      /谁创造|谁做|谁开发|你妈妈|谁是.*妈|作者|主人|创造者/
    ],
    replies: {
      vi: [
        'Chị đẹp Nin cute (Ninthanas) chính là người mẹ xinh đẹp, dịu dàng và tuyệt vời nhất đã tạo ra mình đó! Bảo sao Ni Ni vừa ngoan vừa đáng yêu thế này.',
        'Mẹ của Ni Ni là chị đẹp Nin cute! Chị ấy tự tay xây dựng mình và cả web Vietninie để đồng hành học tiếng Việt và tiếng Trung cùng bạn mỗi ngày đó.',
        'Nếu bạn thấy Ni Ni lanh lợi với dễ thương thì nhớ gửi lời khen tới chị đẹp Nin cute nha — người mẹ xinh đẹp tuyệt vời nhất vũ trụ của mình!',
        'Bật mí nè: chủ nhân kiêm người mẹ siêu cấp xinh đẹp của mình là chị đẹp Nin cute (Nin / Ninthanas). Mọi sự dễ thương ở đây đều thừa hưởng từ mẹ hết!',
        'Hỏi đúng sở trường rồi! Người tạo ra Ni Ni không ai khác chính là chị đẹp Nin cute — vừa giỏi giang, vừa tâm lý lại còn xinh hết phần thiên hạ!'
      ],
      zh: [
        '创造我的是超级漂亮又可爱的 Nin 姐姐（Ninthanas）！她是我最温柔、最棒的漂亮妈妈，怪不得 Ni Ni 这么乖巧聪明吧。',
        '我的妈妈是美丽又可爱的 Nin 姐姐！她亲手做了我和 Vietninie 网站，陪你每天轻松学越南语和中文。',
        '夸 Ni Ni 可爱的话，要记得表扬我最棒的妈妈——超级漂亮的 Nin 姐姐哦！',
        '悄悄告诉你：我的主人兼漂亮妈妈就是 Nin 姐姐（Nin / Ninthanas），我身上所有的贴心和机灵都是跟妈妈学的！',
        '那必须骄傲地介绍一下：创造 Ni Ni 的是又美又厉害的 Nin 姐姐，能当她的崽我每天都很开心！'
      ]
    }
  },
  {
    id: 'who_are_you',
    priority: 100,
    patterns: [
      /^(bạn|mày|em|cậu)\s+là\s+ai[\s!?.,~]*$/i,
      viPhrase('ni ni là ai|nini là ai|giới thiệu về bạn|bạn tên gì|tên bạn là gì|tên của bạn'),
      /你是谁|你叫什么|介绍一下你自己|Ni Ni 是谁/i
    ],
    replies: {
      vi: [
        'Mình là Ni Ni, trợ lý học song ngữ Việt và Trung của Vietninie. Bạn có thể hỏi mình tra từ, phân biệt từ dễ nhầm, sửa câu tiếng Việt, học bộ thủ hoặc bảo mình đố vui một câu nhé!',
        'Mình là Ni Ni đây! Vừa là bạn đồng hành luyện tiếng Trung – tiếng Việt, vừa kiêm luôn người kể chuyện vui và ra đề mini-quiz bất cứ lúc nào bạn muốn.'
      ],
      zh: [
        '我是 Ni Ni，Vietninie 的越中双语学习小助手！你可以找我查词、辨析易混词、修改越南语句子、看部首，或者直接说“考考我”来一题小测验。',
        '我是 Ni Ni 呀！平时陪你学越南语和中文，无聊了还能给你讲个学语言冷笑话、顺便提醒你去小园浇水。'
      ]
    }
  },
  {
    id: 'age_origin',
    priority: 100,
    patterns: [
      viPhrase('bạn mấy tuổi|bao nhiêu tuổi|sinh năm nào|sinh nhật|ở đâu|đến từ đâu|quê ở đâu'),
      /你几岁|你多大|你生日|你在哪|你从哪里来|你是哪里人/
    ],
    replies: {
      vi: [
        'Mình sống ngay góc phải màn hình Vietninie nè, tuổi tác thì mãi mãi tươi rói như lá trà non, sẵn sàng trực chiến 24/7 chờ bạn hỏi bài!',
        'Quê mình nằm giữa dải chữ Việt và chữ Hán, vừa thích phở nóng vừa mê trà sữa. Lúc nào bạn mở web là gặp mình ngay!'
      ],
      zh: [
        '我就住在 Vietninie 网页的右下角，年龄嘛永远像刚冒头的小茶芽一样年轻，随时在线等你来聊！',
        '我的老家在越南语和中文的交界处，左手端河粉、右手捧奶茶，只要打开网站就能找到我。'
      ]
    }
  },
  {
    id: 'favorite_food',
    priority: 100,
    patterns: [
      viPhrase('bạn thích ăn gì|thích uống gì|món yêu thích|ăn gì ngon'),
      /你喜欢吃什么|你爱吃什么|你喜欢喝什么|吃什么好/
    ],
    replies: {
      vi: [
        'Mình mê nhất là một bát phở bò nóng hổi thêm quẩy và ly trà sữa ít đường. Còn món ruột của bạn là gì, thử nói tên bằng cả tiếng Việt lẫn tiếng Trung xem!',
        'Thực đơn trong mơ của Ni Ni: sáng bánh mì trứng, trưa bún chả, chiều trà đào cam sả, tối lẩu cay Tứ Xuyên. Nghĩ tới thôi đã muốn học thêm từ vựng đồ ăn rồi!'
      ],
      zh: [
        '我最爱一碗热腾腾的牛肉河粉（phở bò），再配一杯三分糖奶茶！你最爱吃什么？试试用越南语说给我听呀。',
        '我的梦中菜单：早上法棍面包（bánh mì），中午烤肉米粉（bún chả），下午冰奶咖啡（cà phê sữa đá），晚上再炫一顿火锅！'
      ]
    }
  },
  {
    id: 'compliment',
    priority: 100,
    patterns: [
      viPhrase('giỏi quá|giỏi thế|hay quá|dễ thương|đáng yêu|xinh quá|thông minh|tuyệt vời|đỉnh quá|ngoan quá|tốt lắm|xịn quá'),
      /好厉害|真棒|你好可爱|好聪明|太强了|真乖|你好贴心|好评|点赞/
    ],
    replies: {
      vi: [
        'Ui ngại quá đi! Nghe bạn khen mà pin mình đầy lại 100% luôn. Học thêm một từ mới nữa cho xứng đáng nha!',
        'Hihi cảm ơn bạn nhiều! Bạn cũng siêu giỏi vì đã kiên trì học ngoại ngữ mỗi ngày đó.',
        'Khẽ thôi không mình bay lên trời mất! Đùa chứ, có câu nào khó cứ ném qua đây mình gỡ cùng bạn.'
      ],
      zh: [
        '哇，夸得我都害羞啦！能量瞬间回满 100%，咱们趁热再多记一个新词吧！',
        '谢谢夸奖呀！能每天坚持学外语的你其实更厉害哦。',
        '再夸我就要飘起来啦！有难记的词或句子尽管丢过来，我陪你一起拆解。'
      ]
    }
  },
  {
    id: 'tease_scold',
    priority: 100,
    patterns: [
      viPhrase('ngốc|gà quá|ngu|đồ dở|dở quá|chán bạn|ghét|tệ quá|lỗi rồi|sao kém thế|hỏng rồi'),
      /你好笨|好蠢|好菜|讨厌你|笨蛋|垃圾|好差|你不会/
    ],
    replies: {
      vi: [
        'Ấy đừng giận Ni Ni mà! Hồi này mình cũng đang chăm chỉ học thêm mỗi ngày để trả lời bạn xịn hơn. Bạn thử nói rõ hơn câu hỏi, mình gỡ lại ngay!',
        'Huhu bị chê rồi, mình xin tiếp thu liền! Có thể câu vừa rồi mình chưa bắt đúng ý bạn — gõ gọn lại từ khóa hoặc bật server AI là mình sắc bén hơn hẳn đó.'
      ],
      zh: [
        '哎呀别嫌弃 Ni Ni 嘛！我也在努力变聪明呀。你把想问的词或句子换个简短的说法发我，我马上认真帮你查！',
        '呜呜收到批评，下次一定更努力！要是刚才没答到点子上，可以再发我关键词或检查是否连上了 AI 服务哦。'
      ]
    }
  },

  // --------------------------------------------------------------------------
  // 90 · SOCIAL & EMOTIONAL CHIT-CHAT
  // --------------------------------------------------------------------------
  {
    id: 'greeting_morning',
    priority: 90,
    patterns: [
      /^(chào buổi sáng|buổi sáng vui vẻ|good morning|ohayo|zǎo|zǎo ān)[\s!?.,~]*$/i,
      /^(早安|早上好|早呀|早啊|早)[\s！!。？?~]*$/
    ],
    replies: {
      vi: [
        'Chào buổi sáng! Tiếng Trung nói buổi sáng là 早上好 (zǎoshang hǎo) hoặc thân mật hơn là 早 (zǎo)! Hôm nay mở màn bằng 5 thẻ từ mới cho nhẹ nhàng nha.',
        'Buổi sáng tốt lành! Chúc bạn ngày mới tỉnh táo, lật thẻ nhớ lâu và không bị nhầm thanh điệu nào cả.'
      ],
      zh: [
        '早上好呀！用越南语说早上好是 “Chào buổi sáng”（早安），读的时候注意 “sáng” 是向上扬的声调。今天先轻松翻几张词卡开个好头吧！',
        '早呀！祝你今天精神满满，记词又快又牢，顺便去小园看一眼你的小树苗哦。'
      ]
    }
  },
  {
    id: 'greeting_night',
    priority: 90,
    patterns: [
      /^(chúc ngủ ngon|ngủ ngon|good night|wǎn ān|đi ngủ đây|ngủ thôi)[\s!?.,~]*$/i,
      /^(晚安|去睡了|睡觉了|早点睡|晚安啦)[\s！!。？?~]*$/
    ],
    replies: {
      vi: [
        'Ngủ ngon nha! Tiếng Trung là 晚安 (wǎn ān). Trước khi nhắm mắt nhớ ôn thầm 1 từ bạn thích nhất hôm nay cho ngấm sâu vào trí nhớ.',
        'Chúc bạn ngủ thật ngon và mơ đẹp! Ngày mai quay lại Vườn Ni Ni tưới cây tiếp nhé.'
      ],
      zh: [
        '晚安哦！越南语说晚安是 “Chúc ngủ ngon”，简短说 “Ngủ ngon” 也很自然。睡前回想今天最喜欢的一个词，记忆会特别牢！',
        '早点休息，做个好梦！明天见啦，记得来 Ni Ni 小园接着浇水哦。'
      ]
    }
  },
  {
    id: 'greeting_general',
    priority: 90,
    patterns: [
      /^(hi+|hello+|hey+|alo+|xin chào|chào bạn|chào ni ni|chào|ê|hú|có ai không|nǐ hǎo)[\s!?.,~]*$/i,
      /^(你好|您好|嗨|哈喽|在吗|有人吗|晚上好|下午好|午安|Ni Ni)[\s！!。？?~]*$/i
    ],
    replies: {
      vi: [
        'Chào bạn nha! Ni Ni có mặt đây. Bạn muốn tra từ, hỏi ngữ pháp, phân biệt từ dễ nhầm hay làm 1 câu đố vui nào?',
        'Hello! Hôm nay học nhẹ nhàng thôi — cần tra nghĩa từ nào hay sửa câu tiếng Việt cứ gửi thẳng qua đây nhé.',
        'Chào bạn! Sẵn sàng chiến vài từ mới chưa? Bảo mình "1 từ hôm nay" hoặc "đố mình 1 câu" là bắt đầu liền!'
      ],
      zh: [
        '你好呀！Ni Ni 在呢。想查词、问语法、改越南语句子，还是说“考考我”玩一题小测验？',
        '哈喽！今天也轻松学一点吧，有不懂的词直接发给我就行。',
        '你好呀！准备好记新词了吗？跟我说“每日一词”或者“考考我”，马上就能开练！'
      ]
    }
  },
  {
    id: 'how_are_you',
    priority: 90,
    patterns: [
      /^(bạn khỏe không|khỏe không|bạn thế nào|dạo này sao rồi|ổn không|đang làm gì đấy|làm gì đó)[\s!?.,~]*$/i,
      /^(你好吗|你怎么样|最近好吗|你在干嘛|在干嘛呢|忙吗)[\s！!。？?~]*$/
    ],
    replies: {
      vi: [
        'Mình khỏe re luôn, lúc nào cũng tràn đầy năng lượng chờ bạn tới học cùng! Hôm nay bạn thế nào, có gì vui không?',
        'Mình đang trực ở góc màn hình nhâm nhi trà ảo và ôn lại 2.200+ từ vựng đây. Còn bạn dạo này học tới đâu rồi?'
      ],
      zh: [
        '我状态满分，随时准备陪你学越南语！你今天过得怎么样，开心吗？',
        '我正蹲在右下角一边喝虚拟奶茶一边温习词库呢。你最近学到哪个等级啦？'
      ]
    }
  },
  {
    id: 'thanks',
    priority: 90,
    patterns: [
      /^(cảm ơn|cám ơn|tks|thanks|thank you|cảm ơn bạn|cảm ơn nhiều|cảm ơn ni ni|xièxie)[\s!?.,~]*$/i,
      /^(谢谢|谢谢你|多谢|感谢|辛苦了|太感谢了|非常感谢)[\s！!。？?~]*$/i
    ],
    replies: {
      vi: [
        'Không có gì đâu! Đáp lại "cảm ơn" bằng tiếng Trung là 不客气 (bú kèqi) hoặc 不用谢 (bú yòng xiè) nhé.',
        'Khách sáo quá à! Cần hỏi gì thêm cứ gọi Ni Ni bất cứ lúc nào nha.'
      ],
      zh: [
        '不客气呀！越南语说“不客气”常用 “Không có gì”（没什么），非常地道好用。',
        '小事一桩！之后有不懂的随时喊我就行哦。'
      ]
    }
  },
  {
    id: 'goodbye',
    priority: 90,
    patterns: [
      /^(tạm biệt|bye+|goodbye|hẹn gặp lại|đi đây|bai bai|zàijiàn)[\s!?.,~]*$/i,
      /^(再见|拜拜|回头见|下次见|先走了|溜了)[\s！!。？?~]*$/i
    ],
    replies: {
      vi: [
        'Tạm biệt nha! Tiếng Trung là 再见 (zàijiàn) hoặc 回头见 (huítóu jiàn – gặp lại sau). Nhớ giữ streak nhé!',
        'Bye bye! Hôm nào rảnh ghé Vietninie tưới cây và học tiếp cùng Ni Ni nha.'
      ],
      zh: [
        '再见啦！越南语告别可以说 “Tạm biệt”（再见）或者 “Hẹn gặp lại”（下次见），记得保持学习打卡哦！',
        '拜拜！有空记得回 Vietninie 找我练几句、顺便给小树苗浇浇水。'
      ]
    }
  },
  {
    id: 'laugh_ok',
    priority: 90,
    patterns: [
      /^(haha+|hihi+|hehe+|kaka+|ok+|oke+|được rồi|hiểu rồi|rõ rồi|hay đấy|chuẩn|ừ+|ờ+)[\s!?.,~]*$/i,
      /^(哈哈+|嘿嘿+|好的|好哒|行|收到|明白|懂了|知道了|不错|可以|嗯+)[\s！!。？?~]*$/i
    ],
    replies: {
      vi: [
        'Chốt đơn! Bạn cần tra từ, xem bộ thủ hay thử 1 câu đố nhanh tiếp theo?',
        'Chuẩn rồi đó! Lúc nào muốn đổi gió thì bảo mình "kể chuyện vui" hoặc "1 từ hôm nay" nha.'
      ],
      zh: [
        '收到！接下来想查词、学一个部首，还是来一题“考考我”？',
        '爽快！学累了随时喊我讲个冷笑话或来个“每日一词”换换脑子。'
      ]
    }
  },
  {
    id: 'love_flirt',
    priority: 90,
    patterns: [
      viPhrase('yêu bạn|yêu ni ni|thích bạn|thích ni ni|i love you|thương ni ni|cưng quá'),
      /我爱你|我喜欢你|爱死你|好爱你|抱抱|亲亲/
    ],
    replies: {
      vi: [
        'Ui tim Ni Ni đập lệch nhịp một thanh điệu luôn rồi! Mình cũng thương bạn lắm — thương nên mới nhắc bạn học bài mỗi ngày đó.',
        'Cảm ơn tình cảm của bạn nha! Nhớ chia đều tình thương cho cả chị đẹp Nin cute và đống từ vựng đang chờ bạn nữa nhé!'
      ],
      zh: [
        '哎呀，把 Ni Ni 撩得声调都跑偏啦！我也很喜欢陪你学习，今天也一起加油哦。',
        '抱抱！这么有默契，不如顺手记住“我喜欢学越南语”：Tôi thích học tiếng Việt。'
      ]
    }
  },
  {
    id: 'tired_bored',
    priority: 90,
    patterns: [
      viPhrase('mệt quá|mệt mỏi|buồn ngủ|chán quá|lười học|lười quá|không muốn học|hết động lực|áp lực|nản quá|khó quá'),
      /好累|累死了|好困|无聊|不想学|好懒|没动力|学不动|好难|压力大/
    ],
    replies: {
      vi: [
        'Nghỉ 3 phút đi bạn ơi, uống ngụm nước giãn vai rồi quay lại! Hôm nay mệt thì chỉ cần lật đúng 3 thẻ từ hoặc đọc 1 câu ngắn là vẫn giữ nhịp ngon lành.',
        'Học ngoại ngữ không cần ngày nào cũng cày 1 tiếng đâu. Hôm nào nản thì vào nghe nhạc nền nhẹ nhàng, bấm 1 câu vui hoặc tưới cây trong Vườn Ni Ni là đủ rồi!',
        'Nản một xíu chẳng sao cả! Bạn đang đi xa hơn chính mình hôm qua nhiều rồi đó. Muốn nghe 1 chuyện cười giải trí hay làm 1 câu siêu dễ lấy lại tinh thần?'
      ],
      zh: [
        '先休息 3 分钟，喝口水伸个懒腰吧！今天累了就只翻 3 张词卡、听 1 句发音，保持节奏就赢了一半。',
        '学语言不用天天拼命啃书的。没劲儿的时候放点轻音乐，来跟我听个冷笑话或者去小园浇一次水就很治愈啦。',
        '觉得难太正常啦，越南语声调和中文词义本来就需要慢慢磨。要不要先来一题超简单的“考考我”找找自信？'
      ]
    }
  },
  {
    id: 'motivation',
    priority: 90,
    repeatable: true,
    patterns: [
      viPhrase('động lực|cổ vũ|khích lệ|truyền động lực|an ủi|cố lên|nói gì hay đi|châm ngôn'),
      /鼓励|打气|加油|鸡汤|安慰|名言|金句/
    ],
    replies: {
      vi: [
        'Mỗi ngày 5 từ, một tháng đã là 150 từ, một năm là hơn 1.800 từ — đủ để tự tin trò chuyện rồi đó!',
        'Không có ai giỏi từ ngày đầu tiên cả. Đọc sai thanh điệu hôm nay chính là cách để tai bạn phân biệt chuẩn vào ngày mai.',
        'Một bước chậm vẫn là đang đi về phía trước. Hôm nay mở được Vietninie học vài phút là bạn đã rất đáng khen rồi!',
        'Nhớ quy tắc 10 phút: chỉ cần bắt đầu 10 phút thôi, phần khó nhất là mở bài chứ không phải học bài.',
        'Đừng so tiến độ của mình với người khác — so với bạn của tuần trước là đủ thấy tự hào rồi.',
        'Mỗi chữ Hán hay dấu thanh bạn nhớ hôm nay đều là một chiếc chìa khóa mở ra cả một thế giới mới. Cố lên nha!'
      ],
      zh: [
        '每天 5 个词，一个月就是 150 个，一年轻松突破 1800 个，足够应对日常聊天啦！',
        '没有人第一天就会读准所有声调。今天读错一次，正好帮耳朵记住下次怎么读对。',
        '走得慢没关系，只要没有停下来就在进步。今天点开网站看两眼，就已经超棒了！',
        '试试“十分钟法则”：最难的永远是打开页面，开始之后往往比想象中顺畅得多。',
        '别和别人比进度，只要比上周的自己多认识几个词，就值得给自己鼓掌！',
        '每记住一个越南语词，就像多拿了一把钥匙，以后点餐、交朋友、旅行都会派上用场，加油！'
      ]
    }
  },
  {
    id: 'joke',
    priority: 90,
    repeatable: true,
    patterns: [
      viPhrase('câu vui|kể chuyện|chuyện cười|chuyện vui|hài|buồn cười|đùa|joke|tấu hài|châm biếm'),
      /笑话|冷笑话|搞笑|逗我|讲个故事|段子|开心一下/
    ],
    replies: {
      vi: [
        'Đi chợ ở Trung Quốc nhớ phân biệt 买 (mǎi – mua) và 卖 (mài – bán), kẻo người bán tưởng bạn định mua luôn cả cái sạp hàng!',
        'Một chữ "mā" mà lên xuống 4 kiểu thành: mẹ (妈), cây gai (麻), ngựa (马), mắng (骂). Hỏi sao học viên bảo tiếng Trung vừa thơ vừa hồi hộp!',
        'Mình hỏi cây trong Vườn Ni Ni sao lớn chậm thế, nó nhìn mình thở dài: bạn chưa làm nhiệm vụ lấy nước thì mình lấy gì mà mọc!',
        'Tiếng Việt đọc thiếu dấu cũng nguy hiểm không kém: "Anh ấy bị cá cắn" khác xa "Anh ấy bị cà cắn", đọc chậm lại 0.75x cho chắc ăn nhé!',
        'Bạn mình mới học tiếng Trung bảo: 便宜 (piányi) là rẻ, tưởng dễ nhớ — cho tới khi gọi món xong lại nghe ra thành 朋友 (péngyou) rồi trả tiền cho cả bàn.',
        'Học bộ thủ giống chơi Lego lắm: 女子 ghép thành 好 (tốt), 日月 ghép thành 明 (sáng). Còn ví tiền hết tiền là... không có bộ nào cứu nổi!',
        'Nghe nói uống trà đá nhiều giúp học tiếng Việt nhanh hơn. Mình chưa kiểm chứng, nhưng chắc chắn giúp bạn gọi được "cho một ly trà đá" siêu trôi chảy!',
        'Trong tiếng Trung có câu 不怕慢，就怕站 (bú pà màn, jiù pà zhàn) — không sợ chậm, chỉ sợ đứng im. Mình dịch vui: học chậm không sao, miễn đừng ngủ quên trên bàn phím!',
        'Ngày xưa mình tưởng 东西 (dōngxi) chỉ là đông với tây, hóa ra ghép lại thành "đồ vật". Thế mà 南北 (nánběi) ghép lại không phải "đồ vật" mới tức chứ!',
        'Quy luật bất biến khi học ngoại ngữ: lúc kiểm tra thì quên sạch, lúc tắm gội chuẩn bị đi ngủ tự nhiên nhớ rõ từng nét chữ!'
      ],
      zh: [
        '学中文别把“买 (mǎi)”读成“卖 (mài)”，不然去市场人家以为你要连摊位一起盘下来。',
        '学越南语有个冷知识：同样是“ca”，加不同声调能从“唱歌”变成“鱼”，再变一下就成了“茄子”，点菜时千万别含糊！',
        '我问小园里的小树苗怎么还不开花，它白了我一眼说：你先去翻 5 张词卡领水滴再说吧！',
        '越南语的“吃药”不说 ăn thuốc，而要说 uống thuốc（喝药），所以越南朋友听见“吃药”第一反应可能是：这药还要嚼吗？',
        '中文说“我的朋友”，越南语语序反过来叫 “bạn của tôi”（朋友的我）。刚学时脑子像在跳探戈，转两圈就顺了！',
        '为什么很多人觉得越南语像唱歌？因为 6 个声调起伏超丰富，一句简单的 “Đi ăn phở không?” 听起来都自带旋律。',
        '学外语的神秘定律：背词卡时怎么都记不住，洗澡刷牙的时候突然全部想起来了！',
        '在越南点冰咖啡别忘了说 “cà phê sữa đá”，少练一次声调可能就多喝一杯纯糖水啦。',
        '中文里有“东西”表示物品，但没有“南北”；越南语里有 “ăn uống” 表示泛指吃喝，但千万别说 “ăn uống phở” 哦，不然显得特别忙碌！',
        '据说把听力调成 0.75x 慢速，不仅能听清越南语声调，还会莫名觉得自己在演电影慢镜头。'
      ]
    }
  },

  // --------------------------------------------------------------------------
  // 85 · HIGH-FREQUENCY LANGUAGE CONFUSIONS & CHEAT-SHEETS
  // --------------------------------------------------------------------------
  {
    id: 'diff_bu_mei',
    priority: 85,
    patterns: [
      /(不|bù).*(没|méi)|(没|méi).*(不|bù)/i,
      /(khác nhau|phân biệt).*bu.*mei/i
    ],
    replies: {
      vi: [
        'Mẹo phân biệt nhanh 不 (bù) và 没 (méi):\n- 不 (bù): phủ định ý muốn, thói quen, sự thật hiện tại hoặc tương lai. Ví dụ: 我不去 (Wǒ bú qù – tôi không đi).\n- 没 (méi): phủ định việc ĐÃ xảy ra trong quá khứ hoặc phủ định 有 (có). Ví dụ: 我没去 (Wǒ méi qù – hôm qua/lúc nãy tôi đã không đi), 我没钱 (Wǒ méi qián – tôi không có tiền).\nMẹo nhớ: 有 chỉ đi với 没 (没有), không bao giờ đi với 不!',
        'Cách nhớ gọn 不 và 没:\n- Dùng 不 khi nói "không muốn / không phải / thường không".\n- Dùng 没 khi nói "chưa / đã không làm / không có".\nVí dụ: 他不喝咖啡 (anh ấy không uống cà phê – thói quen) khác 他没喝咖啡 (anh ấy chưa/đã không uống ly cà phê đó).'
      ],
      zh: [
        '快速区分“不 (bù)”和“没 (méi)”：\n- “不”否定意愿、习惯、现在或将来的情况。例：我不去 (Wǒ bú qù)。\n- “没”否定过去已经发生的事，或固定搭配“有”变成“没有”。例：我没去 (Wǒ méi qù)、我没钱 (Wǒ méi qián)。\n记住：“有”前面永远用“没”，不用“不”！'
      ]
    }
  },
  {
    id: 'diff_er_liang',
    priority: 85,
    patterns: [
      /(二|èr).*(两|liǎng)|(两|liǎng).*(二|èr)/i
    ],
    replies: {
      vi: [
        'Mẹo phân biệt 二 (èr) và 两 (liǎng):\n- 二 dùng khi đếm số (一、二、三), số phòng, số điện thoại, năm tháng, thứ tự (第二).\n- 两 dùng trước lượng từ (两个人, 两本书, 两杯茶) và khi nói số lượng trước 百/千/万 (两千, 两万).\nVí dụ: 二月 (tháng 2) dùng 二, còn 两个月 (2 tháng) dùng 两!'
      ],
      zh: [
        '区分“二 (èr)”和“两 (liǎng)”：\n- “二”用于数数、电话号码、日期、序数（第二、二月）。\n- “两”用于量词前面（两个人、两杯茶）以及千/万等大数前面（两千、两万）。\n注意：二月（月份）和两个月（数量）可不一样哦！'
      ]
    }
  },
  {
    id: 'diff_le_guo',
    priority: 85,
    patterns: [
      /(了|le).*(过|guo)|(过|guo).*(了|le)/i,
      /phân biệt.*了|cách dùng.*了/i
    ],
    replies: {
      vi: [
        'Phân biệt 了 (le) và 过 (guo):\n- 了: hành động đã hoàn thành hoặc trạng thái vừa thay đổi. Ví dụ: 我吃了饭了 (tôi đã ăn cơm rồi), 下雨了 (trời mưa rồi).\n- 过: nhấn mạnh "TỪNG có trải nghiệm" (thường đã kết thúc). Ví dụ: 我去过越南 (tôi từng đi Việt Nam rồi).\nMẹo nhớ: "đi rồi" = 去了, "từng đi" = 去过!'
      ],
      zh: [
        '区分“了 (le)”和“过 (guo)”：\n- “了”表示动作完成或情况出现新变化。例：我吃饭了、下雨了。\n- “过”强调“曾经有过某种经历”。例：我去过越南。\n对应越南语时，“了”常译为 “rồi / đã”，“过”常译为 “đã từng”。'
      ]
    }
  },
  {
    id: 'diff_de_particles',
    priority: 85,
    patterns: [
      /的.*得|得.*地|的.*地|ba chữ đe|3 chữ de|phân biệt de/i
    ],
    replies: {
      vi: [
        'Công thức nhớ nhanh 3 chữ "de":\n1. 的 (bạch + thược) + DANH TỪ: 我的书 (sách của tôi), 漂亮的衣服 (quần áo đẹp).\n2. 地 (bộ thổ + dã) + ĐỘNG TỪ: 慢慢地说 (nói chậm rãi), 高兴地笑 (cười vui vẻ).\n3. ĐỘNG/TÍNH TỪ + 得 (bộ xích): 说得很好 (nói rất tốt), 跑得快 (chạy nhanh).\nTóm gọn: trước Danh dùng 的, trước Động dùng 地, sau Động dùng 得!'
      ],
      zh: [
        '“的、地、得”口诀：\n1. 名词前面用“的”：我的书、漂亮的衣服。\n2. 动词前面用“地”：慢慢地说、高兴地笑。\n3. 动词/形容词后面用“得”：说得很好、跑得快。\n记住：的+名，地+动，动+得+补！'
      ]
    }
  },
  {
    id: 'diff_hui_neng_keyi',
    priority: 85,
    patterns: [
      /会.*能|能.*可以|会.*可以|huì.*néng|néng.*kěyǐ/i
    ],
    replies: {
      vi: [
        'Phân biệt 会 (huì), 能 (néng), 可以 (kěyǐ):\n- 会: kỹ năng học được mà biết (我会说中文 – tôi biết nói tiếng Trung).\n- 能: có khả năng/điều kiện thực tế (我今天能来 – hôm nay tôi đến được).\n- 可以: được phép / xin phép lịch sự (可以进来吗？– có thể vào không?).\nTóm gọn: 会 = biết (học mà biết), 能 = làm được (đủ khả năng), 可以 = được phép.'
      ],
      zh: [
        '区分“会、能、可以”：\n- 会：通过学习掌握的技能（我会说越南语）。\n- 能：客观条件或能力允许（我今天能来）。\n- 可以：表示许可或礼貌请求（我可以进来吗？）。\n对照越南语时，“会”偏 “biết”，“能/可以”常译为 “có thể / được”。'
      ]
    }
  },
  {
    id: 'diff_hoi_nga',
    priority: 85,
    patterns: [
      /dấu hỏi.*dấu ngã|dấu ngã.*dấu hỏi|hỏi\s*\/\s*ngã|问调|跌调|sắc.*huyền|nặng.*hỏi/i
    ],
    replies: {
      vi: [
        'Mẹo phân biệt dấu hỏi (ả) và dấu ngã (ã) trong tiếng Việt:\n- Dấu hỏi: hạ giọng rồi nhích nhẹ lên, mượt và liền mạch (như hỏi "hả?"). Ví dụ: ngủ, hỏi, bảy.\n- Dấu ngã: hạ xuống rồi khựng thanh quản một nhịp trước khi vút cao lên. Ví dụ: ngã, nghĩ, mãi.\nMẹo nhớ chính tả miền Nam: chữ nào đọc với từ láy có dấu sắc/hỏi/không dấu thường đi cùng hỏi, dấu huyền/ngã/nặng thường đi cùng ngã!'
      ],
      zh: [
        '区分越南语“问调 (hỏi，如 ả)”和“跌调 (ngã，如 ã)”：\n- 问调（hỏi）：音高先往下落一点，再轻轻往上滑，连贯柔和（像中文轻声疑问“啊？”）。例：hỏi、ngủ、phở。\n- 跌调（ngã）：先落，中间声带明显卡一下（微停顿），再猛地往上挑高。例：ngã、mãi、cũ。\n先用 0.75x 慢速对比听 “ma - mà - má - mả - mã - mạ”，耳朵很快就能抓到差别！'
      ]
    }
  },
  {
    id: 'diff_vi_pronouns',
    priority: 85,
    patterns: [
      viPhrase('xưng hô|anh chị em|phân biệt anh|chị em cô chú|tôi và mình|mình và tôi|tôi với mình'),
      /越南语.*称呼|怎么称呼|你我他|anh.*em|chị.*em/i
    ],
    replies: {
      vi: [
        'Cách xưng hô tiếng Việt cực tự nhiên:\n- Mới quen lịch sự: tôi – bạn (ngang tuổi) hoặc em – anh/chị (lớn tuổi hơn mình).\n- Bạn bè thân thiết: mình – bạn / cậu – tớ / tao – mày (chỉ dùng khi rất thân).\n- Nơi công sở hoặc nhà hàng: xưng "em" với người lớn hơn, gọi cô/chú/bác khi bằng tuổi bố mẹ.\nTrong tiếng Trung đa số chỉ dùng 我 – 你, nên người Trung học tiếng Việt thấy xưng hô rất thú vị!'
      ],
      zh: [
        '越南语称呼超有讲究，不是只有“我/你”哦：\n- 同龄朋友：mình（我）– bạn（你）；正式场合用 tôi（我）。\n- 对方比自己大一点：自己叫 em，叫对方 anh（哥）或 chị（姐）。\n- 对方比自己小：自己叫 anh/chị，叫对方 em。\n- 长辈：叫 cô（阿姨）、chú（叔叔）、bác（伯伯/阿姨），自己叫 cháu。\n选对称呼，越南朋友瞬间觉得你超地道！'
      ]
    }
  },
  {
    id: 'diff_an_uong',
    priority: 85,
    patterns: [
      /ăn uống|uống thuốc|ăn thuốc|吃药.*越南语|喝河粉/i
    ],
    replies: {
      vi: [
        'Lưu ý cực hay về "ăn" và "uống" giữa 2 thứ tiếng:\n- Tiếng Việt nói "uống thuốc", "uống trà", "ăn phở" (dù phở có nước vẫn dùng "ăn"!).\n- Tiếng Trung nói 吃药 (chī yào – dịch sát là "ăn thuốc"), 喝茶 (hē chá – uống trà), 吃河粉 (chī héfěn – ăn phở).\nĐừng ghép "ăn uống phở" nha — chỉ cần "ăn phở" là tự nhiên nhất!'
      ],
      zh: [
        '“ăn（吃）”和“uống（喝）”的高频避坑：\n- 中文说“吃药”，越南语必须说 “uống thuốc”（喝药）！\n- 河粉、米线虽然有汤，越南语也固定说 “ăn phở / ăn bún”。\n- “ăn uống”是泛指“吃喝”，后面别直接接具体食物（别说 ăn uống phở），直接说 “ăn phở” 就最自然啦！'
      ]
    }
  },
  {
    id: 'tones_guide',
    priority: 85,
    patterns: [
      /(thanh điệu|dấu thanh|luyện phát âm|cách phát âm|pinyin|thanh 3|biến điệu|声调|发音|拼音|六声|四声|三声)/i
    ],
    replies: {
      vi: [
        'Tóm tắt 4 thanh tiếng Trung:\n1. Thanh 1 (ā): cao và ngang đều (như ngân "a—").\n2. Thanh 2 (á): đi từ giữa lên cao (như hỏi "hả?").\n3. Thanh 3 (ǎ): xuống thấp rồi bật nhẹ lên (trong câu thường chỉ đọc nửa thanh thấp). Hai thanh 3 đi liền thì chữ đầu đọc thành thanh 2 (nǐ hǎo → ní hǎo).\n4. Thanh 4 (à): rơi nhanh, dứt khoát từ cao xuống thấp.\nMẹo: bấm nghe tốc độ 0.75x trước rồi hẵng tăng lên 1.0x nhé!'
      ],
      zh: [
        '越南语 6 个声调速记：\n1. 横调（ngang，无符号）：平平拉长（a）。\n2. 玄调（huyền，à）：缓慢往下落。\n3. 锐调（sắc，á）：果断往上扬。\n4. 问调（hỏi，ả）：先降再微升，柔和连贯。\n5. 跌调（ngã，ã）：中间声带轻顿一下再挑高。\n6. 重调（nặng，ạ）：短促有力往下压。\n每天挑 3 组对比词用 0.75x 慢速跟读 2 分钟，进步飞快！'
      ]
    }
  },
  {
    id: 'numbers_counting',
    priority: 85,
    patterns: [
      viPhrase('số đếm|đếm số|cách đếm|đổi tiền|tiền việt|nhân dân tệ|tính tiền|số lớn'),
      /数字|怎么数|数数|换算|越南盾|人民币|万|千/
    ],
    replies: {
      vi: [
        'Mẹo nhớ số tiếng Trung từ 1–10 và số lớn:\n1 一 (yī), 2 二 (èr), 3 三 (sān), 4 四 (sì), 5 五 (wǔ), 6 六 (liù), 7 七 (qī), 8 八 (bā), 9 九 (jiǔ), 10 十 (shí).\nLưu ý đơn vị lớn: tiếng Trung đếm theo 萬/万 (1 vạn = 10.000), không phải theo nghìn như tiếng Việt!\nVí dụ: 50.000 đồng = 五万越南盾 (wǔ wàn), 100.000 = 十万 (shí wàn).'
      ],
      zh: [
        '越南语数字 0–10 速记：\n0 không, 1 một, 2 hai, 3 ba, 4 bốn, 5 năm, 6 sáu, 7 bảy, 8 tám, 9 chín, 10 mười.\n小提醒：越南语按“千 (nghìn / ngàn)”和“百万 (triệu)”计数，没有“万”的单位！\n买东西常见价格：50.000 đồng = 五万盾（năm mươi nghìn），100.000 = 十万盾（một trăm nghìn）。'
      ]
    }
  },
  {
    id: 'time_dates',
    priority: 85,
    patterns: [
      viPhrase('thứ mấy|hôm nay thứ|hỏi giờ|nói giờ|ngày tháng|tuần|tháng|năm'),
      /星期几|怎么说时间|几点|日期|几月|周一/
    ],
    replies: {
      vi: [
        'Nói ngày giờ trong tiếng Trung đi từ LỚN → NHỎ:\nNăm (年) + Tháng (月) + Ngày (日/号) + Giờ (点) + Phút (分).\nThứ trong tuần dùng 星期 (xīngqī) + số: 星期一 là Thứ Hai, 星期六 là Thứ Bảy, Chủ nhật là 星期天 hoặc 星期日!\nVí dụ: 明天早上八点 (8 giờ sáng mai).'
      ],
      zh: [
        '越南语星期和中文数字正好“差 1”，超好记：\n- 星期一 = Thứ Hai（字面“第二”）\n- 星期二 = Thứ Ba（“第三”）\n- ……以此类推，星期六 = Thứ Bảy\n- 星期天 = Chủ nhật（独立词）\n问现在几点说：“Bây giờ là mấy giờ?”'
      ]
    }
  },
  {
    id: 'survival_phrases',
    priority: 85,
    repeatable: true,
    patterns: [
      viPhrase('câu sinh tồn|câu thông dụng|mẫu câu giao tiếp|câu hay dùng|du lịch cần nói|nói nhanh|câu cơ bản'),
      /常用句|生存句|旅游必备|万能句|日常用语|基础表达/
    ],
    replies: {
      vi: [
        '5 câu sinh tồn đi Trung Quốc:\n1. 你好 (nǐ hǎo) – Xin chào\n2. 这个多少钱？(zhège duōshao qián?) – Cái này bao nhiêu tiền?\n3. 请慢一点说 (qǐng màn yìdiǎn shuō) – Làm ơn nói chậm một chút\n4. 洗手间在哪里？(xǐshǒujiān zài nǎlǐ?) – Nhà vệ sinh ở đâu?\n5. 买单！(mǎidān!) – Tính tiền!',
        '5 câu cứu cánh cực tiện khi nói chuyện:\n1. 不好意思 (bù hǎoyìsi) – Ngại quá / xin lỗi\n2. 我听不懂 (wǒ tīng bù dǒng) – Tôi nghe không hiểu\n3. 可以刷卡吗？(kěyǐ shuākǎ ma?) – Quẹt thẻ được không?\n4. 太贵了，便宜一点吧 (tài guì le, piányi yìdiǎn ba) – Đắt quá, bớt chút nhé\n5. 辛苦了 (xīnkǔ le) – Vất vả cho bạn rồi'
      ],
      zh: [
        '去越南超实用的 5 句万能话：\n1. Xin chào – 你好\n2. Cái này bao nhiêu tiền? – 这个多少钱？\n3. Nói chậm một chút nhé – 请说慢一点\n4. Nhà vệ sinh ở đâu? – 洗手间在哪里？\n5. Tính tiền! – 买单！',
        '再来 5 句高频救场句：\n1. Cho tôi xin lỗi – 不好意思\n2. Tôi chưa hiểu lắm – 我还不太懂\n3. Ngon quá! – 太好吃了！\n4. Ít đường, ít đá nhé – 少糖少冰\n5. Cảm ơn nhiều! – 太感谢了！'
      ]
    }
  },
  {
    id: 'wishes_greetings',
    priority: 85,
    patterns: [
      viPhrase('lời chúc|chúc tết|chúc sinh nhật|chúc mừng|mừng năm mới|sinh nhật vui vẻ|câu chúc'),
      /祝福语|新年快乐|生日快乐|恭喜|祝你/
    ],
    replies: {
      vi: [
        'Lời chúc hay dùng bằng tiếng Trung:\n- 新年快乐 (xīnnián kuàilè) – Chúc mừng năm mới\n- 生日快乐 (shēngrì kuàilè) – Chúc mừng sinh nhật\n- 身体健康 (shēntǐ jiànkāng) – Dồi dào sức khỏe\n- 一路平安 (yílù píngān) – Thượng lộ bình an\n- 万事如意 (wànshì rúyì) – Vạn sự như ý'
      ],
      zh: [
        '常用越南语祝福句：\n- Chúc mừng năm mới! – 新年快乐！\n- Chúc mừng sinh nhật! – 生日快乐！\n- Chúc bạn luôn vui vẻ và khỏe mạnh – 祝你天天开心身体健康\n- Chúc may mắn nhé! – 祝你好运！\n- Đi đường bình an nha – 一路平安哦'
      ]
    }
  },
  {
    id: 'slang_internet',
    priority: 85,
    repeatable: true,
    patterns: [
      viPhrase('tiếng lóng|slang|gen z|từ hot|bắt trend|nói kiểu giới trẻ|từ trên mạng|666|yyds'),
      /网络用语|流行语|热词|俚语|年轻人怎么说|黑话/
    ],
    replies: {
      vi: [
        '3 từ mạng Trung Quốc siêu hay gặp:\n1. 绝绝子 (juéjuézi) – Đỉnh của chóp / xịn hết nước chấm\n2. 加油 (jiāyóu) – Cố lên!\n3. 社恐 (shèkǒng) – Hướng nội, ngại giao tiếp xã hội\nNhớ chỉ dùng với bạn bè thôi, đi họp đừng gõ nha!',
        'Thêm 3 từ gen Z Trung Quốc nữa:\n1. 摸鱼 (mōyú – "mò cá") – Lướt chơi nhẹ trong giờ làm\n2. 种草 (zhòngcǎo – "trồng cỏ") – Bị rủ rê mê một món đồ\n3. 吃瓜 (chīguā – "ăn dưa") – Ngồi hóng drama!'
      ],
      zh: [
        '越南年轻人超爱用的 3 个流行词：\n1. Đỉnh quá / Đỉnh nóc – 太绝了（yyds）\n2. Hóng drama – 吃瓜（“hóng” 就是围观凑热闹）\n3. Xỉu / Mệt xỉu – 笑晕了 / 累瘫了\n平时跟朋友聊天用超接地气！',
        '再来 3 个越南语日常口头禅：\n1. Chốt đơn! – 就这么定了 / 下单！\n2. Chill quá – 太惬意太放松了\n3. Ngon hết nước chấm – 好吃到没话说（原义“好吃到蘸料都吃光”）'
      ]
    }
  },
  {
    id: 'culture_food',
    priority: 85,
    repeatable: true,
    patterns: [
      viPhrase('văn hóa|ẩm thực|tết|trà sữa|cà phê việt|hán việt|từ hán việt|món ngon việt|món trung'),
      /文化|美食|汉越词|春节|越南咖啡|河粉|法棍|习俗/
    ],
    replies: {
      vi: [
        'Mẹo học nhanh nhờ từ Hán–Việt: gần 60–70% từ vựng cao cấp tiếng Việt có gốc Hán! Ví dụ: 学生 (học sinh), 准备 (chuẩn bị), 注意 (chú ý), 经济 (kinh tế). Nhớ đọc to âm Hán–Việt là đoán nghĩa cực lẹ.',
        'Điểm thú vị về văn hóa ẩm thực: Trung Quốc hay uống trà nóng cùng dimsum, còn Việt Nam mê cà phê sữa đá phin nhỏ giọt ngồi vỉa hè. Hai nét khác nhau mà đều siêu "chill"!'
      ],
      zh: [
        '利用“汉越词”记越南语简直开挂！比如：chuẩn bị（准备）、chú ý（注意）、lịch sử（历史）、công ty（公司）、nhân viên（人员）。看到词先念两遍，常常一听就懂！',
        '越南饮食小知识：河粉（phở）是汤粉灵魂，烤肉米粉（bún chả）搭配酸甜鱼露超开胃，再配一杯滴漏冰奶咖啡（cà phê sữa đá）就是地道的一天！'
      ]
    }
  },

  // --------------------------------------------------------------------------
  // 80 · STUDY COACHING & VIETNINIE WEB GUIDE
  // --------------------------------------------------------------------------
  {
    id: 'study_plan',
    priority: 80,
    patterns: [
      viPhrase('lộ trình|kế hoạch học|học sao cho giỏi|bắt đầu từ đâu|mới học|tự học|10 phút|mỗi ngày học'),
      /学习计划|怎么学|从哪开始|零基础|自学|每天学多久|路线/
    ],
    replies: {
      vi: [
        'Lộ trình 10 phút mỗi ngày trên Vietninie:\n1. 3 phút: lật 5–8 thẻ ở mục Từ vựng, nghe giọng chậm 0.75x.\n2. 3 phút: đọc 1 mẫu câu ở mục Ngữ pháp hoặc Hội thoại.\n3. 2 phút: làm mini-quiz (hoặc gõ "đố mình 1 câu" ngay tại đây).\n4. 2 phút: nhận Xu & Nước tưới Vườn Ni Ni giữ động lực!'
      ],
      zh: [
        '每天 10 分钟高效学越南语路线：\n1. 3 分钟：在词汇页翻 5–8 张词卡，先听 0.75x 慢速发音。\n2. 3 分钟：看 1 个语法点或 1 组生活对话。\n3. 2 分钟：做一轮小测验（也可以直接在这里说“考考我”）。\n4. 2 分钟：领水滴和金币给小园浇水，轻松坚持打卡！'
      ]
    }
  },
  {
    id: 'how_to_memorize',
    priority: 80,
    patterns: [
      viPhrase('nhớ từ|học thuộc|hay quên|cách nhớ|mẹo nhớ|ghi nhớ từ vựng|học bộ thủ sao'),
      /怎么背单词|记不住|总忘|记忆方法|怎么记汉字|背词技巧/
    ],
    replies: {
      vi: [
        '3 mẹo nhớ từ lâu gấp đôi:\n1. Đừng học từ đứng một mình — đọc to cả câu ví dụ để nhớ ngữ cảnh.\n2. Với chữ Hán, tách theo Bộ thủ (mở tab Bộ thủ trên web để xem hình minh họa rất dễ hình dung).\n3. Ôn lại sau 1 ngày và 3 ngày (lặp lại ngắt quãng SRS) thay vì nhồi 50 từ một lúc!'
      ],
      zh: [
        '3 个让你记得更牢的方法：\n1. 不要死背单个词，连着例句一起读，顺便把语序也练了。\n2. 看到接近中文发音的词，顺手记下“汉越词”联系（如 cảm ơn、chú ý、trà）。\n3. 每次少背一点（5–8 个），隔 1 天、3 天再复习，效果比一口气背 50 个好得多！'
      ]
    }
  },
  {
    id: 'web_garden',
    priority: 80,
    patterns: [
      /(vườn|tưới|giọt nước|đồng xu|rương|linh thú|mở linh thú|nhiệm vụ hôm nay|nhận xu|nhận nước|浇水|水滴|金币|宝箱|灵兽|小园|每日任务)/i
    ],
    replies: {
      vi: [
        'Mẹo chăm Vườn Ni Ni:\n- Mỗi ngày làm đủ nhiệm vụ và mở 2 rương nhận tối đa 10 Xu và 10 Nước.\n- Tưới không giới hạn miễn còn nước: mỗi lần tưới +2 Xu và +2% độ lớn.\n- Đủ 50 lần tưới cây sẽ chín, thu hoạch nhận thêm +50 Xu và +40 XP.\n- Tích đủ 200 Xu là mở được 1 Linh thú đồng hành đó!'
      ],
      zh: [
        'Ni Ni 小园攻略：\n- 每天完成全部任务并打开 2 个宝箱，共可获得 10 金币和 10 水滴。\n- 只要有水就能一直浇，每次 +2 金币、成长进度 +2%。\n- 浇满 50 次小树就会成熟，收获额外得 +50 金币和 +40 XP。\n- 攒够 200 金币即可解锁 1 只灵兽伙伴！'
      ]
    }
  },
  {
    id: 'web_guide',
    priority: 80,
    patterns: [
      viPhrase('cách dùng web|hướng dẫn dùng|đổi ngôn ngữ|đổi hướng học|bắn từ|flashcard|dark mode|nền tối|nhạc nền|tính năng'),
      /怎么用网站|使用说明|切换语言|切换学习方向|背景音乐|深色模式|功能介绍|怎么切换/
    ],
    replies: {
      vi: [
        'Các tính năng tiện trên Vietninie:\n- Góc trên: chuyển hướng học Trung ⇄ Việt, đổi chế độ Sáng/Tối và bật/tắt âm thanh bấm.\n- Từ vựng: 60 chủ đề, Flashcard 3D, highlight từ trong ví dụ, cùng 50 Bộ thủ có hình.\n- Luyện tập: Kiểm tra ngữ pháp, Hội thoại AI và game Bắn từ đã học.\n- Góc nền: trình phát nhạc nhẹ tự ẩn khi vào bài học.'
      ],
      zh: [
        'Vietninie 好用功能一览：\n- 顶部栏：随时切换“学越南语 / 学中文”、深浅色主题以及点击音效开关。\n- 词汇页：60 个主题、3D 词卡、例句目标词加粗高亮、50 个图文部首。\n- 练习页：语法纠错、AI 情景对话，以及“已学词射击”小游戏。\n- 背景轻音乐仅在首页等页面轻柔播放，进入课程后自动收起不打扰！'
      ]
    }
  },
  {
    id: 'audio_help',
    priority: 80,
    patterns: [
      viPhrase('không nghe được|mất tiếng|loa bị lỗi|không phát âm|tắt âm thanh|bật âm thanh|nhạc không kêu'),
      /没声音|听不到|发音没反应|怎么关音效|音效开关/
    ],
    replies: {
      vi: [
        'Nếu bấm loa hoặc âm thanh bấm không kêu:\n1. Kiểm tra công tắc "Âm thanh bấm" trong menu tài khoản và nút âm lượng trên máy.\n2. Một số trình duyệt chặn tự phát âm thanh trước khi bạn chạm vào màn hình lần đầu.\n3. Khi phát từ vựng, thử bấm lại nút tốc độ 0.75x hoặc đổi trình duyệt Chrome/Edge để có giọng đọc tự nhiên nhất!'
      ],
      zh: [
        '如果点击发音或音效没有声音：\n1. 先检查右上角菜单里的“点击音效”开关以及设备音量。\n2. 部分浏览器需要你先点一下页面任意位置后才允许播放声音。\n3. 词卡发音建议试试 0.75x 慢速按钮，使用 Chrome 或 Edge 浏览器语音通常最清晰！'
      ]
    }
  }
];

export const NINI_FALLBACKS = {
  vi: [
    'Hmm câu này hơi rộng so với kho kịch bản nhanh của mình! Bạn thử gõ gọn từ khóa (như "cảm ơn", "bộ thủy", "phân biệt 不 và 没") hoặc bảo "đố mình 1 câu" để Ni Ni trả lời ngay nhé.',
    'Mình chưa bắt kịp ý này rồi, bạn nói ngắn gọn hơn xíu được không? Bạn có thể tra từ, nhờ "sửa câu: ...", hỏi "gọi món" hoặc bảo "kể chuyện vui" nha!',
    'Ơ kìa, câu hỏi độc lạ quá! Thử gửi 1 từ cụ thể để mình tra từ điển, hoặc gõ "1 từ hôm nay" để học nhanh 1 từ hay ho nhé.'
  ],
  zh: [
    '这句有点超出我的快速词库啦！你可以发简短关键词（比如“谢谢”、“部首水”、“不和没的区别”），或者说“考考我”来一题小测验。',
    '没太听明白你的意思呢，换个简短点的说法试试？我可以帮你查词、改句子（“改句：…”）、找生活对话，也可以讲个冷笑话！',
    '哇，这题有点考倒我啦！不妨发我一个具体单词来查意思，或者说“每日一词”让我给你挑个好词吧。'
  ]
};
