// ============================================================================
// CALIBRATED DIAGNOSTIC PLACEMENT BANK
//   * VI_PLACEMENT_BANK: 25 curated questions aligned with KNLTV Bậc 1–5 (A1–C1)
//     for Chinese speakers learning Vietnamese.
//   * ZH_PLACEMENT_BANK: 25 curated questions aligned with HSK 1–5 (A1–C1)
//     for Vietnamese speakers learning Chinese.
//   * 5 skills per level: vocab, grammar, dialogue, reading, listening
//   * ZERO translation spoilers, ZERO ambiguous distractors
// ============================================================================

export const VI_PLACEMENT_BANK = [
  // -------------------- A1 (KNLTV Bậc 1) --------------------
  {
    id: 'vi_a1_vocab',
    level: 'A1',
    skill: 'vocab',
    promptZh: '选择最合适的词填入空格',
    promptVi: 'Chọn từ phù hợp nhất điền vào chỗ trống',
    stem: 'Sáng nay tôi uống một ly ___ sữa đá.',
    options: ['cà phê', 'ghế', 'thứ hai', 'mưa'],
    correctIndex: 0,
    explanationZh: '“cà phê sữa đá” 是越南最常见的冰奶咖啡。',
    explanationVi: '“cà phê sữa đá” là thức uống quen thuộc vào buổi sáng.'
  },
  {
    id: 'vi_a1_grammar',
    level: 'A1',
    skill: 'grammar',
    promptZh: '以下哪句越南语语序正确？（意为“好朋友”）',
    promptVi: 'Câu nào có trật tự từ đúng? (nghĩa là “bạn tốt”)',
    stem: '“一个好朋友”在越南语里应该怎么说？',
    options: ['một người bạn tốt', 'một tốt người bạn', 'một bạn tốt người', 'tốt một người bạn'],
    correctIndex: 0,
    explanationZh: '越南语形容词放在名词后面：bạn（朋友）+ tốt（好）。',
    explanationVi: 'Trong tiếng Việt, tính từ đứng sau danh từ: bạn tốt.'
  },
  {
    id: 'vi_a1_dialogue',
    level: 'A1',
    skill: 'dialogue',
    promptZh: '选择最自然的回答',
    promptVi: 'Chọn câu trả lời tự nhiên nhất',
    stem: 'A: Xin chào, bạn khỏe không?\nB: ___',
    options: ['Cảm ơn bạn, mình khỏe!', 'Tôi mười lăm nghìn.', 'Bây giờ là bảy giờ.', 'Không có gì đâu.'],
    correctIndex: 0,
    explanationZh: '对方问你好不好，最自然的回答是“谢谢，我很好”。',
    explanationVi: 'Đáp lại lời hỏi thăm sức khỏe: “Cảm ơn bạn, mình khỏe!”.'
  },
  {
    id: 'vi_a1_reading',
    level: 'A1',
    skill: 'reading',
    promptZh: '阅读短信息并回答问题',
    promptVi: 'Đọc tin nhắn ngắn và trả lời câu hỏi',
    stem: '“Cửa hàng mở cửa từ 8 giờ sáng đến 9 giờ tối mỗi ngày.”\nCửa hàng đóng cửa lúc mấy giờ?',
    options: ['9 giờ tối', '8 giờ sáng', '12 giờ trưa', '6 giờ chiều'],
    correctIndex: 0,
    explanationZh: '“đến 9 giờ tối” 表示一直营业到晚上九点。',
    explanationVi: 'Cụm “đến 9 giờ tối” cho biết giờ đóng cửa là 21:00.'
  },
  {
    id: 'vi_a1_listen',
    level: 'A1',
    skill: 'listening',
    promptZh: '点击播放听录音，回答问题',
    promptVi: 'Bấm phát để nghe và trả lời câu hỏi',
    stem: 'Một ly trà chanh giá bao nhiêu tiền?',
    audioText: 'Chào bạn, một ly trà chanh giá mười lăm nghìn đồng.',
    audioLang: 'vi-VN',
    options: ['15.000 đồng', '50.000 đồng', '25.000 đồng', '5.000 đồng'],
    correctIndex: 0,
    explanationZh: '录音说“mười lăm nghìn đồng”，即 15,000 越南盾。',
    explanationVi: '“mười lăm nghìn đồng” = 15.000 đồng.'
  },

  // -------------------- A2 (KNLTV Bậc 2) --------------------
  {
    id: 'vi_a2_vocab',
    level: 'A2',
    skill: 'vocab',
    promptZh: '选择最合适的词填入空格',
    promptVi: 'Chọn từ phù hợp nhất điền vào chỗ trống',
    stem: 'Đường hôm nay rất đông, tôi đến công ty ___ mười phút.',
    options: ['muộn', 'rộng', 'mặn', 'sớm nhất'],
    correctIndex: 0,
    explanationZh: '因为路堵，所以到公司迟到了（muộn）十分钟。',
    explanationVi: 'Đường đông → đến công ty muộn 10 phút.'
  },
  {
    id: 'vi_a2_grammar',
    level: 'A2',
    skill: 'grammar',
    promptZh: '选择正确的否定词',
    promptVi: 'Chọn từ phủ định đúng',
    stem: 'A: Em ăn cơm trưa chưa?\nB: Dạ, em ___ ăn.',
    options: ['chưa', 'không phải', 'sẽ', 'được'],
    correctIndex: 0,
    explanationZh: '回答“……了吗？”表示“还没有”，必须用 chưa。',
    explanationVi: 'Câu hỏi với “chưa” trả lời phủ định là “chưa”.'
  },
  {
    id: 'vi_a2_dialogue',
    level: 'A2',
    skill: 'dialogue',
    promptZh: '在餐厅点餐时，哪句话最得体？',
    promptVi: 'Trong quán ăn, câu nào tự nhiên và lịch sự nhất?',
    stem: 'Bạn muốn gọi tính tiền ở quán phở:',
    options: ['Chị ơi, tính tiền giúp em nhé!', 'Chị ơi, đóng cửa lại nhé!', 'Chị ơi, hôm nay thứ mấy?', 'Chị ơi, nhà chị ở đâu?'],
    correctIndex: 0,
    explanationZh: '“tính tiền giúp em nhé” 是越南语里礼貌结账的常用表达。',
    explanationVi: 'Cách gọi thanh toán lịch sự tại quán ăn là “tính tiền giúp em nhé!”.'
  },
  {
    id: 'vi_a2_reading',
    level: 'A2',
    skill: 'reading',
    promptZh: '阅读便条并回答问题',
    promptVi: 'Đọc ghi chú và trả lời câu hỏi',
    stem: '“Hôm nay trời mưa to nên lớp học dời sang thứ Năm lúc 6 giờ chiều tại phòng 204.”\nLớp học mới diễn ra ở đâu?',
    options: ['Phòng 204', 'Phòng 402', 'Ngoài sân', 'Quán cà phê'],
    correctIndex: 0,
    explanationZh: '“tại phòng 204” 明确说明上课地点改到 204 教室。',
    explanationVi: 'Thông tin “tại phòng 204” nêu rõ địa điểm học mới.'
  },
  {
    id: 'vi_a2_listen',
    level: 'A2',
    skill: 'listening',
    promptZh: '点击播放听录音，回答问题',
    promptVi: 'Bấm phát để nghe và trả lời câu hỏi',
    stem: 'Hai người hẹn gặp nhau ở đâu?',
    audioText: 'Chiều nay ba giờ mình gặp nhau ở cổng siêu thị rồi đi mua sách nhé.',
    audioLang: 'vi-VN',
    options: ['Cổng siêu thị', 'Trước nhà ga', 'Trong rạp phim', 'Phòng họp tầng hai'],
    correctIndex: 0,
    explanationZh: '录音里说“gặp nhau ở cổng siêu thị”，即在超市门口见。',
    explanationVi: 'Điểm hẹn trong câu nghe là “cổng siêu thị”.'
  },

  // -------------------- B1 (KNLTV Bậc 3) --------------------
  {
    id: 'vi_b1_vocab',
    level: 'B1',
    skill: 'vocab',
    promptZh: '选择最合适的词填入空格',
    promptVi: 'Chọn từ phù hợp nhất điền vào chỗ trống',
    stem: 'Trước khi ký hợp đồng, chúng ta nên đọc kỹ các ___ quan trọng.',
    options: ['điều khoản', 'thời tiết', 'hành lý', 'nguyên liệu'],
    correctIndex: 0,
    explanationZh: '签合同前应仔细阅读重要条款（điều khoản）。',
    explanationVi: '“điều khoản” nghĩa là các mục quy định trong hợp đồng.'
  },
  {
    id: 'vi_b1_grammar',
    level: 'B1',
    skill: 'grammar',
    promptZh: '越南语区分“好事被动”和“坏事被动”，选出正确的一项',
    promptVi: 'Chọn câu đúng với sắc thái bị động tích cực / tiêu cực',
    stem: 'Tôi ___ quên ví trên xe buýt, nhưng may mắn ___ bác tài xế trả lại.',
    options: ['bị / được', 'được / bị', 'đã / không', 'nên / vì'],
    correctIndex: 0,
    explanationZh: '丢钱包是坏事用 bị，被司机归还是好事用 được。',
    explanationVi: 'Chuyện bất lợi dùng “bị”, chuyện có lợi dùng “được”.'
  },
  {
    id: 'vi_b1_dialogue',
    level: 'B1',
    skill: 'dialogue',
    promptZh: '选择最合适的职场回复',
    promptVi: 'Chọn cách phản hồi phù hợp trong công việc',
    stem: 'Sếp: Báo cáo quý này em gửi trước 5 giờ chiều nhé.\nNhân viên: ___',
    options: ['Dạ vâng, em sẽ hoàn thành và gửi anh đúng giờ ạ.', 'Dạ, em không thích đọc báo.', 'Trời hôm nay mát quá anh nhỉ.', 'Cảm ơn anh, đồ ăn rất ngon.'],
    correctIndex: 0,
    explanationZh: '职场确认截止时间应礼貌承诺“按时完成并发送”。',
    explanationVi: 'Cách đáp lịch sự, rõ trách nhiệm với cấp trên.'
  },
  {
    id: 'vi_b1_reading',
    level: 'B1',
    skill: 'reading',
    promptZh: '阅读通知并选择正确信息',
    promptVi: 'Đọc thông báo và chọn ý đúng',
    stem: '“Do hệ thống bảo trì, ứng dụng sẽ tạm ngừng từ 23:00 đến 01:00 sáng mai. Mọi giao dịch đã xác nhận trước đó không bị ảnh hưởng.”',
    options: ['Các giao dịch đã xác nhận vẫn an toàn.', 'Ứng dụng dừng hoạt động suốt cả ngày mai.', 'Tất cả giao dịch cũ đều bị hủy.', 'Hệ thống bảo trì vào buổi sáng lúc 11 giờ.'],
    correctIndex: 0,
    explanationZh: '句末明确说明此前确认的交易不受影响。',
    explanationVi: 'Thông báo ghi rõ “không bị ảnh hưởng” với giao dịch đã xác nhận.'
  },
  {
    id: 'vi_b1_listen',
    level: 'B1',
    skill: 'listening',
    promptZh: '点击播放听录音，回答问题',
    promptVi: 'Bấm phát để nghe và trả lời câu hỏi',
    stem: 'Tại sao cuộc họp buổi sáng bị dời lại?',
    audioText: 'Alo Minh à, sáng nay giám đốc bị kẹt xe nên cuộc họp dời từ chín giờ sang mười giờ rưỡi nhé.',
    audioLang: 'vi-VN',
    options: ['Giám đốc bị kẹt xe', 'Phòng họp bị mất điện', 'Khách hàng hủy chuyến bay', 'Tài liệu chưa in xong'],
    correctIndex: 0,
    explanationZh: '原因在录音前半句：“giám đốc bị kẹt xe”（经理堵车了）。',
    explanationVi: 'Lý do được nêu trực tiếp: giám đốc bị kẹt xe.'
  },

  // -------------------- B2 (KNLTV Bậc 4) --------------------
  {
    id: 'vi_b2_vocab',
    level: 'B2',
    skill: 'vocab',
    promptZh: '选择最贴切的书面语词汇',
    promptVi: 'Chọn từ phù hợp nhất với văn cảnh trang trọng',
    stem: 'Để dự án đạt hiệu quả cao, các phòng ban cần ___ chặt chẽ với nhau.',
    options: ['phối hợp', 'chứng kiến', 'lãng phí', 'phản đối'],
    correctIndex: 0,
    explanationZh: '“phối hợp chặt chẽ” 意为“紧密配合/协作”，符合项目语境。',
    explanationVi: 'Collocation tự nhiên trong công việc: “phối hợp chặt chẽ”.'
  },
  {
    id: 'vi_b2_grammar',
    level: 'B2',
    skill: 'grammar',
    promptZh: '选择最合适的关联词',
    promptVi: 'Chọn cặp liên từ đúng logic câu',
    stem: '___ chi phí vận chuyển tăng mạnh, công ty vẫn giữ nguyên giá bán để hỗ trợ khách hàng.',
    options: ['Mặc dù', 'Bởi vì', 'Cho nên', 'Miễn là'],
    correctIndex: 0,
    explanationZh: '前后为转折让步关系（运费涨了但售价不变），应用 “Mặc dù”（尽管）。',
    explanationVi: 'Quan hệ nhượng bộ đối lập giữa hai vế nên dùng “Mặc dù”.'
  },
  {
    id: 'vi_b2_dialogue',
    level: 'B2',
    skill: 'dialogue',
    promptZh: '选择既委婉又专业的拒绝方式',
    promptVi: 'Chọn cách từ chối lịch sự và chuyên nghiệp',
    stem: 'Đối tác đề nghị giao hàng sớm hơn 5 ngày nhưng xưởng không kịp. Bạn nên nói:',
    options: [
      'Chúng tôi rất muốn hỗ trợ, tuy nhiên để đảm bảo chất lượng, sớm nhất phải đến thứ Tư tuần sau.',
      'Không làm được đâu, đừng hỏi nữa.',
      'Chắc chắn được hết, có gì tính sau.',
      'Tôi không biết xưởng làm gì cả.'
    ],
    correctIndex: 0,
    explanationZh: '先表达配合意愿，再说明原因和可行时间，才是专业商务沟通。',
    explanationVi: 'Vừa thể hiện thiện chí, vừa nêu rõ lý do và mốc thời gian khả thi.'
  },
  {
    id: 'vi_b2_reading',
    level: 'B2',
    skill: 'reading',
    promptZh: '阅读短评并判断作者观点',
    promptVi: 'Đọc đoạn ngắn và xác định ý chính',
    stem: '“Làm việc từ xa giúp nhân viên tiết kiệm thời gian đi lại, nhưng nếu thiếu giao tiếp rõ ràng thì hiệu suất cả nhóm dễ giảm sút.”',
    options: [
      'Làm việc từ xa có lợi thế nhưng cần giao tiếp tốt.',
      'Làm việc từ xa hoàn toàn không có nhược điểm.',
      'Nhân viên không nên dùng công cụ trao đổi online.',
      'Hiệu suất nhóm luôn tăng dù không nói chuyện.'
    ],
    correctIndex: 0,
    explanationZh: '作者既肯定节省通勤时间，也提醒需要清晰的团队沟通。',
    explanationVi: 'Đoạn văn cân bằng cả ưu điểm và điều kiện cần để đạt hiệu quả.'
  },
  {
    id: 'vi_b2_listen',
    level: 'B2',
    skill: 'listening',
    promptZh: '点击播放听录音，回答问题',
    promptVi: 'Bấm phát để nghe và trả lời câu hỏi',
    stem: 'Khách hàng mong muốn nhà cung cấp cải thiện điều gì?',
    audioText: 'Nhìn chung chất lượng đợt hàng này đạt yêu cầu, nhưng chúng tôi hy vọng lần sau bên bạn cập nhật tiến độ giao hàng thường xuyên hơn.',
    audioLang: 'vi-VN',
    options: [
      'Cập nhật tiến độ giao hàng thường xuyên hơn',
      'Giảm một nửa giá sản phẩm',
      'Đổi sang màu sắc khác cho bao bì',
      'Kéo dài thời hạn bảo hành lên năm năm'
    ],
    correctIndex: 0,
    explanationZh: '录音说“cập nhật tiến độ giao hàng thường xuyên hơn”，即更频繁更新物流进度。',
    explanationVi: 'Khách góp ý về việc cập nhật tiến độ giao hàng.'
  },

  // -------------------- C1 (KNLTV Bậc 5) --------------------
  {
    id: 'vi_c1_vocab',
    level: 'C1',
    skill: 'vocab',
    promptZh: '选择最贴切的高阶词语',
    promptVi: 'Chọn từ học thuật/chính luận phù hợp nhất',
    stem: 'Việc đầu tư vào năng lượng tái tạo mang lại lợi ích ___ cho cả môi trường lẫn nền kinh tế.',
    options: ['bền vững', 'nhất thời', 'mơ hồ', 'tùy tiện'],
    correctIndex: 0,
    explanationZh: '“lợi ích bền vững” 是“可持续利益”，常用于政策与经济论述。',
    explanationVi: 'Kết hợp từ chuẩn: “lợi ích bền vững” (phát triển lâu dài).'
  },
  {
    id: 'vi_c1_grammar',
    level: 'C1',
    skill: 'grammar',
    promptZh: '选择最自然的衔接结构',
    promptVi: 'Chọn cấu trúc câu nối chuẩn văn phong nghị luận',
    stem: '___ chỉ dựa vào kinh nghiệm cũ, doanh nghiệp sẽ khó thích ứng trước sự thay đổi nhanh của thị trường.',
    options: ['Nếu cứ khăng khăng', 'Thà rằng không', 'Chẳng những không', 'Huống chi là'],
    correctIndex: 0,
    explanationZh: '“Nếu cứ khăng khăng…”（如果一味坚持……）准确引出负面假设条件。',
    explanationVi: 'Dẫn mệnh đề giả thiết phê phán sự bảo thủ một cách mạch lạc.'
  },
  {
    id: 'vi_c1_dialogue',
    level: 'C1',
    skill: 'dialogue',
    promptZh: '判断“nước đến chân mới nhảy”的比喻含义',
    promptVi: 'Chọn cách hiểu đúng về thành ngữ tiếng Việt',
    stem: 'Trong câu “Cậu ấy lúc nào cũng nước đến chân mới nhảy”, thành ngữ in đậm có nghĩa là:',
    options: [
      'Đợi đến sát hạn chót mới vội vàng làm việc',
      'Thích bơi lội mỗi khi trời mưa to',
      'Luôn chuẩn bị kỹ lưỡng từ rất sớm',
      'Rất nhanh nhẹn khi tập thể thao'
    ],
    correctIndex: 0,
    explanationZh: '“nước đến chân mới nhảy” 相当于中文的“临时抱佛脚”。',
    explanationVi: 'Nghĩa bóng: để sát nút mới cuống cuồng bắt tay vào làm.'
  },
  {
    id: 'vi_c1_reading',
    level: 'C1',
    skill: 'reading',
    promptZh: '阅读学术短段并推理结论',
    promptVi: 'Đọc đoạn phân tích và suy luận đúng',
    stem: '“Mặc dù AI giúp tăng tốc độ xử lý dữ liệu đáng kể, giá trị cốt lõi vẫn nằm ở khả năng đặt câu hỏi đúng và thẩm định thông tin của con người.”',
    options: [
      'Công nghệ chỉ phát huy tối đa khi đi kèm tư duy phản biện của con người.',
      'AI có thể thay thế hoàn toàn khả năng đánh giá của chuyên gia.',
      'Xử lý dữ liệu nhanh không mang lại bất kỳ lợi ích nào.',
      'Con người nên ngừng sử dụng công cụ số trong phân tích.'
    ],
    correctIndex: 0,
    explanationZh: '段落强调 AI 加速处理，但核心仍在于人类的提问与核验能力。',
    explanationVi: 'Tác giả nhấn mạnh vai trò bổ trợ giữa công nghệ và tư duy con người.'
  },
  {
    id: 'vi_c1_listen',
    level: 'C1',
    skill: 'listening',
    promptZh: '点击播放听录音，判断演讲者态度',
    promptVi: 'Bấm phát để nghe và xác định quan điểm người nói',
    stem: 'Diễn giả nhấn mạnh điều gì khi áp dụng quy trình mới?',
    audioText: 'Chuyển đổi số không đơn thuần là mua phần mềm đắt tiền, mà đòi hỏi cả tổ chức phải thay đổi thói quen phối hợp và chia sẻ dữ liệu minh bạch.',
    audioLang: 'vi-VN',
    options: [
      'Cần thay đổi cách làm việc và chia sẻ dữ liệu minh bạch',
      'Chỉ cần mua phần mềm càng đắt tiền càng tốt',
      'Nên hạn chế chia sẻ thông tin giữa các bộ phận',
      'Chuyển đổi số không liên quan đến thói quen con người'
    ],
    correctIndex: 0,
    explanationZh: '演讲者强调“不单纯买软件，更要改变协作习惯与透明共享数据”。',
    explanationVi: 'Trọng tâm nằm ở thay đổi văn hóa phối hợp và minh bạch dữ liệu.'
  }
];

export const ZH_PLACEMENT_BANK = [
  // -------------------- A1 (HSK 1) --------------------
  {
    id: 'zh_a1_vocab',
    level: 'A1',
    skill: 'vocab',
    promptVi: 'Chọn từ tiếng Trung phù hợp nhất',
    promptZh: '选择最合适的词填入空格',
    stem: '我每天早上都___一杯热茶。',
    options: ['喝', '看', '去', '买书'],
    correctIndex: 0,
    explanationVi: '“喝” nghĩa là uống (喝一杯热茶 = uống một tách trà nóng).',
    explanationZh: '“喝”表示饮用，搭配“一杯热茶”。'
  },
  {
    id: 'zh_a1_grammar',
    level: 'A1',
    skill: 'grammar',
    promptVi: 'Chọn câu tiếng Trung đúng ngữ pháp',
    promptZh: '选择语法正确的句子',
    stem: 'Muốn nói “Tôi không có tiền mặt”:',
    options: ['我没有现金。', '我不有现金。', '我现金没。', '有不我现金。'],
    correctIndex: 0,
    explanationVi: 'Phủ định của động từ 有 bắt buộc dùng 没有, không dùng 不有.',
    explanationZh: '“有”的否定必须用“没有”。'
  },
  {
    id: 'zh_a1_dialogue',
    level: 'A1',
    skill: 'dialogue',
    promptVi: 'Chọn câu đáp tự nhiên nhất',
    promptZh: '选择最自然的回答',
    stem: 'A: 谢谢你帮我！\nB: ___',
    options: ['不客气！', '再见！', '请问几点了？', '我叫小王。'],
    correctIndex: 0,
    explanationVi: 'Khi người khác cảm ơn, đáp lại “不客气！” (Đừng khách sáo!).',
    explanationZh: '别人说谢谢时，常用“不客气”回应。'
  },
  {
    id: 'zh_a1_reading',
    level: 'A1',
    skill: 'reading',
    promptVi: 'Đọc câu sau và trả lời',
    promptZh: '阅读短句并回答',
    stem: '“我明天上午九点去学校。”\nNgười nói đi trường khi nào?',
    options: ['9 giờ sáng mai', '9 giờ tối nay', '7 giờ sáng mai', '9 giờ sáng nay'],
    correctIndex: 0,
    explanationVi: '“明天上午九点” = 9 giờ sáng ngày mai.',
    explanationZh: '“明天上午九点”指第二天早上九点。'
  },
  {
    id: 'zh_a1_listen',
    level: 'A1',
    skill: 'listening',
    promptVi: 'Bấm phát để nghe và trả lời câu hỏi',
    promptZh: '点击播放听录音，回答问题',
    stem: 'Cuốn sách này giá bao nhiêu tiền?',
    audioText: '请问，这本书多少钱？二十五块。',
    audioLang: 'zh-CN',
    options: ['25 tệ', '15 tệ', '52 tệ', '20 tệ'],
    correctIndex: 0,
    explanationVi: 'Câu nghe có “二十五块” = 25 tệ.',
    explanationZh: '录音说“二十五块”。'
  },

  // -------------------- A2 (HSK 2) --------------------
  {
    id: 'zh_a2_vocab',
    level: 'A2',
    skill: 'vocab',
    promptVi: 'Chọn từ phù hợp điền vào chỗ trống',
    promptZh: '选择最合适的词填入空格',
    stem: '外面下雨了，你出门记得带___。',
    options: ['雨伞', '铅笔', '米饭', '手表'],
    correctIndex: 0,
    explanationVi: 'Trời mưa ra ngoài nên nhớ mang theo “雨伞” (cái ô).',
    explanationZh: '下雨出门要带雨伞。'
  },
  {
    id: 'zh_a2_grammar',
    level: 'A2',
    skill: 'grammar',
    promptVi: 'Chọn câu so sánh đúng ngữ pháp',
    promptZh: '选择正确的比字句',
    stem: '“Hôm nay nóng hơn hôm qua nhiều”:',
    options: ['今天比昨天热得多。', '今天比昨天很热。', '今天很比昨天热。', '今天热比昨天多。'],
    correctIndex: 0,
    explanationVi: 'Trong câu chữ 比 không dùng 很 trước tính từ; thêm 得多 ở sau để nhấn mạnh mức độ.',
    explanationZh: '比字句中形容词前不能加“很”，可在后加“得多”。'
  },
  {
    id: 'zh_a2_dialogue',
    level: 'A2',
    skill: 'dialogue',
    promptVi: 'Chọn câu trả lời phù hợp',
    promptZh: '选择最合适的回答',
    stem: 'A: 你去过河内吗？\nB: ___，我去年夏天去过一次。',
    options: ['去过', '没去', '不想去', '正在去'],
    correctIndex: 0,
    explanationVi: 'Hỏi trải nghiệm với 过 và vế sau nói đã từng đi một lần → 去过.',
    explanationZh: '后面说去年去过一次，所以选“去过”。'
  },
  {
    id: 'zh_a2_reading',
    level: 'A2',
    skill: 'reading',
    promptVi: 'Đọc đoạn ngắn và trả lời',
    promptZh: '阅读并回答',
    stem: '“这家饭馆的菜很好吃，但是人太多了，我们去旁边那家吧。”\nVì sao họ không ăn ở quán này?',
    options: ['Vì đông người quá', 'Vì món ăn không ngon', 'Vì giá quá đắt', 'Vì quán đóng cửa'],
    correctIndex: 0,
    explanationVi: '“但是人太多了” nêu rõ lý do là quá đông người.',
    explanationZh: '“人太多了”是换餐厅的原因。'
  },
  {
    id: 'zh_a2_listen',
    level: 'A2',
    skill: 'listening',
    promptVi: 'Bấm phát để nghe và trả lời câu hỏi',
    promptZh: '点击播放听录音，回答问题',
    stem: 'Người nói sẽ đi Thượng Hải bằng phương tiện gì?',
    audioText: '坐飞机太贵了，我打算明天早上坐高铁去上海。',
    audioLang: 'zh-CN',
    options: ['Tàu cao tốc (高铁)', 'Máy bay (飞机)', 'Xe đạp (自行车)', 'Tàu thủy (轮船)'],
    correctIndex: 0,
    explanationVi: '“我打算明天早上坐高铁去上海” → đi tàu cao tốc.',
    explanationZh: '录音里决定“坐高铁去上海”。'
  },

  // -------------------- B1 (HSK 3) --------------------
  {
    id: 'zh_b1_vocab',
    level: 'B1',
    skill: 'vocab',
    promptVi: 'Chọn từ phù hợp điền vào chỗ trống',
    promptZh: '选择最合适的词填入空格',
    stem: '学习语言不仅要背单词，还要经常___说话。',
    options: ['练习', '决定', '照顾', '借'],
    correctIndex: 0,
    explanationVi: '“练习说话” = luyện tập nói.',
    explanationZh: '搭配为“练习说话”。'
  },
  {
    id: 'zh_b1_grammar',
    level: 'B1',
    skill: 'grammar',
    promptVi: 'Chọn trợ từ kết cấu đúng (的 / 得 / 地)',
    promptZh: '选择正确的结构助词',
    stem: '他越南语说___非常流利。',
    options: ['得', '的', '地', '了'],
    correctIndex: 0,
    explanationVi: 'Sau động từ 说 là bổ ngữ chỉ mức độ (非常流利) nên dùng 得.',
    explanationZh: '动词后接程度补语用“得”。'
  },
  {
    id: 'zh_b1_dialogue',
    level: 'B1',
    skill: 'dialogue',
    promptVi: 'Chọn câu đáp phù hợp ngữ cảnh',
    promptZh: '选择最自然的对话回复',
    stem: 'A: 对不起，路上堵车，我迟到了！\nB: ___，我们也是刚到。',
    options: ['没关系', '当然可以', '太贵了', '祝贺你'],
    correctIndex: 0,
    explanationVi: 'Đáp lại lời xin lỗi nhẹ nhàng: “没关系” (Không sao đâu).',
    explanationZh: '对方道歉时回答“没关系”。'
  },
  {
    id: 'zh_b1_reading',
    level: 'B1',
    skill: 'reading',
    promptVi: 'Đọc câu và chọn ý đúng',
    promptZh: '阅读理解',
    stem: '“请把会议室的空调关上，窗户也顺便打开一下。”',
    options: ['Tắt điều hòa và mở cửa sổ.', 'Bật điều hòa và đóng cửa sổ.', 'Dọn dẹp bàn ghế trong phòng.', 'Gọi mọi người vào họp ngay.'],
    correctIndex: 0,
    explanationVi: '“把……关上” = tắt/đóng; “打开” = mở.',
    explanationZh: '意思为关空调并开窗户。'
  },
  {
    id: 'zh_b1_listen',
    level: 'B1',
    skill: 'listening',
    promptVi: 'Bấm phát để nghe và trả lời câu hỏi',
    promptZh: '点击播放听录音，回答问题',
    stem: 'Tối nay hai người định làm gì?',
    audioText: '虽然今天很累，不过周末快到了，晚上我们一边吃饭一边看电影吧。',
    audioLang: 'zh-CN',
    options: ['Vừa ăn tối vừa xem phim', 'Ở nhà ngủ sớm', 'Đi công tác ở Bắc Kinh', 'Tập thể dục ở công viên'],
    correctIndex: 0,
    explanationVi: '“一边吃饭一边看电影” = vừa ăn cơm vừa xem phim.',
    explanationZh: '录音计划“一边吃饭一边看电影”。'
  },

  // -------------------- B2 (HSK 4) --------------------
  {
    id: 'zh_b2_vocab',
    level: 'B2',
    skill: 'vocab',
    promptVi: 'Chọn từ chính xác nhất cho ngữ cảnh',
    promptZh: '选择最合适的词语',
    stem: '这次合作能成功，主要___于双方的互相信任。',
    options: ['得益', '拒绝', '后悔', '误会'],
    correctIndex: 0,
    explanationVi: '“得益于……” = nhờ vào, được hưởng lợi từ…',
    explanationZh: '“得益于”表示因为某有利因素而获益。'
  },
  {
    id: 'zh_b2_grammar',
    level: 'B2',
    skill: 'grammar',
    promptVi: 'Chọn cặp liên từ đúng logic câu',
    promptZh: '选择正确的关联词',
    stem: '___遇到多大的困难，我们都应该坚持下去。',
    options: ['无论', '既然', '于是', '否则'],
    correctIndex: 0,
    explanationVi: '“无论……都……” = cho dù… đều…',
    explanationZh: '“无论……都……”是固定条件搭配。'
  },
  {
    id: 'zh_b2_dialogue',
    level: 'B2',
    skill: 'dialogue',
    promptVi: 'Chọn cách góp ý khéo léo trong công việc',
    promptZh: '选择最得体的职场表达',
    stem: 'Đồng nghiệp làm xong bản thảo nhưng số liệu trang 3 còn thiếu:',
    options: [
      '整体框架很清晰，不过第三页的数据如果再补充一下就更完整了。',
      '你写得太差了，全部重写。',
      '我完全不想看你的文件。',
      '随便交上去吧，没人会看。'
    ],
    correctIndex: 0,
    explanationVi: 'Khen điểm tốt trước, rồi đề xuất bổ sung nhẹ nhàng là cách giao tiếp chuyên nghiệp.',
    explanationZh: '先肯定再提出具体建议更得体。'
  },
  {
    id: 'zh_b2_reading',
    level: 'B2',
    skill: 'reading',
    promptVi: 'Đọc đoạn ngắn và chọn ý đúng nhất',
    promptZh: '阅读短文并选择正确项',
    stem: '“真正的效率并不在于工作时间有多长，而在于能否在有限的时间内抓住重点。”',
    options: [
      'Hiệu quả nằm ở việc tập trung vào trọng tâm trong thời gian có hạn.',
      'Làm việc càng nhiều giờ thì hiệu quả chắc chắn càng cao.',
      'Không cần quan tâm đến thời gian hoàn thành công việc.',
      'Chỉ những việc đơn giản mới cần sắp xếp thứ tự.'
    ],
    correctIndex: 0,
    explanationVi: 'Cấu trúc “并不在于……而在于……” nhấn mạnh vào vế sau (抓住重点).',
    explanationZh: '句子强调“在有限时间内抓住重点”。'
  },
  {
    id: 'zh_b2_listen',
    level: 'B2',
    skill: 'listening',
    promptVi: 'Bấm phát để nghe và trả lời câu hỏi',
    promptZh: '点击播放听录音，回答问题',
    stem: 'Vì sao chuyến bay phải đổi giờ?',
    audioText: '各位旅客请注意，由于目的地机场出现大雾天气，本次航班预计推迟两个小时起飞。',
    audioLang: 'zh-CN',
    options: ['Sân bay đến có sương mù dày', 'Phi công đến muộn', 'Hết nhiên liệu', 'Hành khách chưa lên đủ'],
    correctIndex: 0,
    explanationVi: '“由于目的地机场出现大雾天气” = do sân bay đến có sương mù lớn.',
    explanationZh: '原因是目的地机场出现大雾。'
  },

  // -------------------- C1 (HSK 5) --------------------
  {
    id: 'zh_c1_vocab',
    level: 'C1',
    skill: 'vocab',
    promptVi: 'Chọn thành ngữ/từ ngữ phù hợp nhất',
    promptZh: '选择最恰当的词语',
    stem: '做市场调研必须坚持___的原则，不能只凭主观猜测。',
    options: ['实事求是', '画蛇添足', '半途而废', '井底之蛙'],
    correctIndex: 0,
    explanationVi: '“实事求是” = thực tế khách quan, dựa vào sự thật.',
    explanationZh: '“实事求是”指从实际出发，尊重事实。'
  },
  {
    id: 'zh_c1_grammar',
    level: 'C1',
    skill: 'grammar',
    promptVi: 'Chọn cấu trúc câu trang trọng chính xác',
    promptZh: '选择正确的书面语结构',
    stem: '___在充分沟通的基础上，这项政策才能顺利落地。',
    options: ['只有', '只要', '尽管', '与其'],
    correctIndex: 0,
    explanationVi: '“只有……才……” diễn tả điều kiện cần duy nhất (chỉ khi… mới…).',
    explanationZh: '“只有……才……”表示必要条件。'
  },
  {
    id: 'zh_c1_dialogue',
    level: 'C1',
    skill: 'dialogue',
    promptVi: 'Hiểu nghĩa của thành ngữ “入乡随俗”',
    promptZh: '判断“入乡随俗”的含义',
    stem: 'Trong câu “来到越南工作，最好入乡随俗，多了解当地文化。”, “入乡随俗” nghĩa là:',
    options: [
      'Nhập gia tùy tục, tôn trọng phong tục nơi mình đến',
      'Luôn giữ nguyên thói quen cũ không thay đổi',
      'Chỉ đi du lịch về quê dịp nghỉ lễ',
      'Tránh giao tiếp với người địa phương'
    ],
    correctIndex: 0,
    explanationVi: '“入乡随俗” = Nhập gia tùy tục.',
    explanationZh: '指到新地方后顺应当地风俗习惯。'
  },
  {
    id: 'zh_c1_reading',
    level: 'C1',
    skill: 'reading',
    promptVi: 'Đọc đoạn ngắn và chọn kết luận hợp lý',
    promptZh: '阅读并推理',
    stem: '“盲目追求规模扩张往往掩盖了管理上的隐患；唯有稳步优化内部流程，企业才具备抵御风险的能力。”',
    options: [
      'Tối ưu quy trình nội bộ giúp doanh nghiệp vững vàng trước rủi ro.',
      'Mở rộng quy mô nhanh luôn là cách tốt nhất để thành công.',
      'Quản lý nội bộ không ảnh hưởng đến khả năng chống rủi ro.',
      'Doanh nghiệp nên dừng mọi hoạt động kinh doanh ngay lập tức.'
    ],
    correctIndex: 0,
    explanationVi: 'Vế sau với “唯有……才……” nhấn mạnh tầm quan trọng của việc tối ưu nội bộ.',
    explanationZh: '作者强调稳步优化内部流程的重要性。'
  },
  {
    id: 'zh_c1_listen',
    level: 'C1',
    skill: 'listening',
    promptVi: 'Bấm phát để nghe và xác định ý chính',
    promptZh: '点击播放听录音，判断主旨',
    stem: 'Người nói cho rằng chìa khóa của phát triển bền vững là gì?',
    audioText: '推动可持续发展并非一朝一夕之事，需要企业在技术创新与环境保护之间取得长期平衡。',
    audioLang: 'zh-CN',
    options: [
      'Cân bằng lâu dài giữa đổi mới công nghệ và bảo vệ môi trường',
      'Chỉ tập trung tăng lợi nhuận ngắn hạn',
      'Loại bỏ hoàn toàn mọi công nghệ mới',
      'Hoàn thành mục tiêu môi trường chỉ trong một ngày'
    ],
    correctIndex: 0,
    explanationVi: '“在技术创新与环境保护之间取得长期平衡”.',
    explanationZh: '关键在于技术与环保之间的长期平衡。'
  }
];
