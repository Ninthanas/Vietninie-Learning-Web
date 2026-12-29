// ============================================================================
// 50 Essential Chinese Radicals (HSK 1–6 high-frequency core)
// Curated following HSK pedagogy & tiengtrungthuonghai.vn character breakdown.
// ============================================================================

export const RADICAL_GROUPS = [
  { id: 'human', vi: 'Con người & Cơ thể', zh: '人与身体' },
  { id: 'nature', vi: 'Thiên nhiên & Đất trời', zh: '自然与天地' },
  { id: 'living', vi: 'Đời sống, Đồ vật & Động vật', zh: '生活与动物' },
  { id: 'culture', vi: 'Ngôn ngữ, Tiền tài & Tri thức', zh: '语言与文化' },
  { id: 'action', vi: 'Di chuyển, Không gian & Trạng thái', zh: '动作与空间' }
];

export const RADICALS = [
  // ---- Group 1: Human & Body (1–10) ----
  {
    id: 1, char: '人', variant: '亻', pinyin: 'rén', strokes: 2, group: 'human', visualKey: 'person',
    hanViet: 'Bộ Nhân (Nhân đứng)',
    meaningVi: 'Người, con người',
    meaningZh: '人、人类',
    mnemonicVi: 'Hai nét xiên giống dáng người đang đứng hoặc bước đi. Khi đứng bên trái chữ, nó gọn lại thành “亻” (nhân đứng).',
    mnemonicZh: '两笔斜画如站立行走的人影。放在字左边时变形为单人旁“亻”。',
    examples: [
      { word: '你', pinyin: 'nǐ', vi: 'Bạn', zh: '你', decompVi: '亻(người) + 尔 (âm đọc)', decompZh: '亻(人) + 尔(声旁)' },
      { word: '他', pinyin: 'tā', vi: 'Anh ấy', zh: '他', decompVi: '亻(người) + 也 (âm đọc)', decompZh: '亻(人) + 也(声旁)' },
      { word: '休', pinyin: 'xiū', vi: 'Nghỉ ngơi', zh: '休息', decompVi: '亻(người) + 木 (cây: tựa cây nghỉ)', decompZh: '亻(人) + 木(倚树而歇)' }
    ]
  },
  {
    id: 2, char: '女', variant: '', pinyin: 'nǚ', strokes: 3, group: 'human', visualKey: 'woman',
    hanViet: 'Bộ Nữ',
    meaningVi: 'Phụ nữ, con gái',
    meaningZh: '女性、女子',
    mnemonicVi: 'Mô phỏng dáng người phụ nữ uyển chuyển ngồi quỳ chắp tay lịch sự thời cổ đại.',
    mnemonicZh: '象形古代端庄跪坐、双手交叠的女子形象。',
    examples: [
      { word: '妈', pinyin: 'mā', vi: 'Mẹ', zh: '妈妈', decompVi: '女 (phụ nữ) + 马 (âm đọc ma)', decompZh: '女(女性) + 马(声旁)' },
      { word: '好', pinyin: 'hǎo', vi: 'Tốt, khỏe', zh: '好', decompVi: '女 (mẹ) + 子 (con: điều tốt đẹp)', decompZh: '女(母) + 子(儿：美好)' },
      { word: '姐', pinyin: 'jiě', vi: 'Chị gái', zh: '姐姐', decompVi: '女 (con gái) + 且 (âm đọc)', decompZh: '女(女性) + 且(声旁)' }
    ]
  },
  {
    id: 3, char: '子', variant: '', pinyin: 'zǐ', strokes: 3, group: 'human', visualKey: 'child',
    hanViet: 'Bộ Tử',
    meaningVi: 'Con cái, trẻ em',
    meaningZh: '孩子、后代',
    mnemonicVi: 'Giống em bé đầu tròn, dang hai tay nhỏ, phần dưới quấn trong tã.',
    mnemonicZh: '像圆头、张开双臂、下身裹在襁褓中的小宝宝。',
    examples: [
      { word: '学', pinyin: 'xué', vi: 'Học tập', zh: '学习', decompVi: 'Phần trên (tri thức) + 子 (đứa trẻ học)', decompZh: '上部(启蒙) + 子(孩子学习)' },
      { word: '字', pinyin: 'zì', vi: 'Chữ viết', zh: '汉字', decompVi: '宀 (mái nhà) + 子 (con cái sinh sôi như chữ)', decompZh: '宀(屋) + 子(如子繁衍)' },
      { word: '孩', pinyin: 'hái', vi: 'Trẻ con', zh: '孩子', decompVi: '子 (trẻ nhỏ) + 亥 (âm đọc)', decompZh: '子(小孩) + 亥(声旁)' }
    ]
  },
  {
    id: 4, char: '口', variant: '', pinyin: 'kǒu', strokes: 3, group: 'human', visualKey: 'mouth',
    hanViet: 'Bộ Khẩu',
    meaningVi: 'Cái miệng, cửa mở',
    meaningZh: '嘴巴、开口',
    mnemonicVi: 'Hình chữ nhật mở như khuôn miệng khi nói, ăn, uống hoặc gọi tên.',
    mnemonicZh: '方框正像张开的嘴巴，多与吃、喝、说、问有关。',
    examples: [
      { word: '吃', pinyin: 'chī', vi: 'Ăn', zh: '吃饭', decompVi: '口 (miệng) + 乞 (âm đọc)', decompZh: '口(嘴) + 乞(声旁)' },
      { word: '喝', pinyin: 'hē', vi: 'Uống', zh: '喝水', decompVi: '口 (miệng) + 曷 (âm đọc)', decompZh: '口(嘴) + 曷(声旁)' },
      { word: '问', pinyin: 'wèn', vi: 'Hỏi', zh: '问题', decompVi: '门 (cửa) + 口 (miệng: ghé cửa hỏi)', decompZh: '门(门) + 口(张口询问)' }
    ]
  },
  {
    id: 5, char: '目', variant: '', pinyin: 'mù', strokes: 5, group: 'human', visualKey: 'eye',
    hanViet: 'Bộ Mục',
    meaningVi: 'Đôi mắt, nhìn xem',
    meaningZh: '眼睛、看',
    mnemonicVi: 'Hãy xoay ngang chữ 目 — bạn sẽ thấy ngay hình con mắt với hai đường mi và con ngươi ở giữa.',
    mnemonicZh: '把“目”横过来看，就像一只带眼眶和眼珠的眼睛。',
    examples: [
      { word: '看', pinyin: 'kàn', vi: 'Nhìn, xem', zh: '看见', decompVi: '手 (tay che nắng) + 目 (mắt nhìn xa)', decompZh: '手(遮阳光) + 目(眼望)' },
      { word: '眼', pinyin: 'yǎn', vi: 'Mắt', zh: '眼睛', decompVi: '目 (mắt) + 艮 (âm đọc)', decompZh: '目(眼) + 艮(声旁)' },
      { word: '睡', pinyin: 'shuì', vi: 'Ngủ', zh: '睡觉', decompVi: '目 (mắt) + 垂 (mi mắt rủ xuống)', decompZh: '目(眼) + 垂(眼皮垂下)' }
    ]
  },
  {
    id: 6, char: '心', variant: '忄', pinyin: 'xīn', strokes: 4, group: 'human', visualKey: 'heart',
    hanViet: 'Bộ Tâm (Tâm đứng)',
    meaningVi: 'Trái tim, cảm xúc, suy nghĩ',
    meaningZh: '心脏、心情、思维',
    mnemonicVi: 'Bộ 心 giống trái tim đang đập ở dưới chữ; khi chuyển sang bên trái thì biến thành “忄” (tâm đứng).',
    mnemonicZh: '“心”像跳动的心脏，放在左边时写成竖心旁“忄”。',
    examples: [
      { word: '想', pinyin: 'xiǎng', vi: 'Nghĩ, nhớ, muốn', zh: '想念', decompVi: '相 (hình bóng) + 心 (trong tim)', decompZh: '相(形象) + 心(放在心里)' },
      { word: '忙', pinyin: 'máng', vi: 'Bận rộn', zh: '忙碌', decompVi: '忄(tâm) + 亡 (âm đọc)', decompZh: '忄(心) + 亡(声旁)' },
      { word: '快', pinyin: 'kuài', vi: 'Nhanh, vui vẻ', zh: '快乐', decompVi: '忄(cảm xúc) + 夬 (âm đọc)', decompZh: '忄(心情) + 夬(声旁)' }
    ]
  },
  {
    id: 7, char: '手', variant: '扌', pinyin: 'shǒu', strokes: 4, group: 'human', visualKey: 'hand',
    hanViet: 'Bộ Thủ (Tài gảy)',
    meaningVi: 'Bàn tay, động tác của tay',
    meaningZh: '手、手部动作',
    mnemonicVi: 'Ba nét ngang như các ngón tay xòe ra. Đứng bên trái chữ biến thành “扌” — gặp bộ này thường là động tác tay.',
    mnemonicZh: '像张开的五指手掌，位于左边时写作提手旁“扌”。',
    examples: [
      { word: '打', pinyin: 'dǎ', vi: 'Đánh, gọi điện', zh: '打电话', decompVi: '扌(tay) + 丁 (âm đọc)', decompZh: '扌(手) + 丁(声旁)' },
      { word: '找', pinyin: 'zhǎo', vi: 'Tìm kiếm', zh: '寻找', decompVi: '扌(tay) + 戈 (cầm công cụ tìm)', decompZh: '扌(手) + 戈(声义)' },
      { word: '拿', pinyin: 'ná', vi: 'Cầm, lấy', zh: '拿起', decompVi: '合 (khép lại) + 手 (tay nắm lấy)', decompZh: '合(合拢) + 手(用手取)' }
    ]
  },
  {
    id: 8, char: '足', variant: '⻊', pinyin: 'zú', strokes: 7, group: 'human', visualKey: 'foot',
    hanViet: 'Bộ Túc',
    meaningVi: 'Chân, bàn chân, bước chạy',
    meaningZh: '脚、腿部动作',
    mnemonicVi: 'Phần trên là đầu gối tròn (口), phần dưới là cẳng chân và bàn chân đang bước đi.',
    mnemonicZh: '上部像膝盖，下部像伸开的小腿和脚掌。',
    examples: [
      { word: '跑', pinyin: 'pǎo', vi: 'Chạy', zh: '跑步', decompVi: '⻊(chân) + 包 (âm đọc)', decompZh: '⻊(脚) + 包(声旁)' },
      { word: '跳', pinyin: 'tiào', vi: 'Nhảy', zh: '跳舞', decompVi: '⻊(chân) + 兆 (âm đọc)', decompZh: '⻊(脚) + 兆(声旁)' },
      { word: '路', pinyin: 'lù', vi: 'Con đường', zh: '马路', decompVi: '⻊(bước chân) + 各 (mỗi người đi)', decompZh: '⻊(脚) + 各(各自走的路)' }
    ]
  },
  {
    id: 9, char: '耳', variant: '', pinyin: 'ěr', strokes: 6, group: 'human', visualKey: 'ear',
    hanViet: 'Bộ Nhĩ',
    meaningVi: 'Tai, lắng nghe',
    meaningZh: '耳朵、听觉',
    mnemonicVi: 'Đường khung dài cùng các nếp bên trong mô phỏng đúng vành tai người nhìn nghiêng.',
    mnemonicZh: '外框与横画勾勒出侧看的人耳轮廓。',
    examples: [
      { word: '听', pinyin: 'tīng', vi: 'Nghe (giản thể)', zh: '听见', decompVi: '口 (miệng nói) + 斤 (âm đọc); phồn thể 聽 có 耳', decompZh: '口 + 斤；繁体“聽”含耳旁' },
      { word: '聊', pinyin: 'liáo', vi: 'Trò chuyện', zh: '聊天', decompVi: '耳 (tai nghe) + 卯 (âm đọc)', decompZh: '耳(听) + 卯(声旁)' },
      { word: '聪', pinyin: 'cōng', vi: 'Thông minh', zh: '聪明', decompVi: '耳 (tai nhạy) + 总 (âm đọc)', decompZh: '耳(耳聪) + 总(声旁)' }
    ]
  },
  {
    id: 10, char: '肉', variant: '月', pinyin: 'ròu', strokes: 6, group: 'human', visualKey: 'flesh',
    hanViet: 'Bộ Nhục (Nguyệt nhục)',
    meaningVi: 'Thịt, bộ phận cơ thể',
    meaningZh: '肉类、身体部位',
    mnemonicVi: 'Khi nằm bên trái hoặc dưới chữ, bộ Nhục viết giống chữ “月” (nhục nguyệt), thường chỉ bộ phận cơ thể.',
    mnemonicZh: '作偏旁时写作“月”（肉月旁），多与身体器官或肉类相关。',
    examples: [
      { word: '脸', pinyin: 'liǎn', vi: 'Khuôn mặt', zh: '洗脸', decompVi: '月 (thịt/cơ thể) + 佥 (âm đọc)', decompZh: '月(肉) + 佥(声旁)' },
      { word: '腿', pinyin: 'tuǐ', vi: 'Đùi, chân', zh: '双腿', decompVi: '月 (cơ thể) + 退 (âm đọc)', decompZh: '月(肉) + 退(声旁)' },
      { word: '胖', pinyin: 'pàng', vi: 'Béo, mập', zh: '发胖', decompVi: '月 (thịt) + 半 (âm đọc)', decompZh: '月(肉) + 半(声旁)' }
    ]
  },

  // ---- Group 2: Nature & Sky (11–20) ----
  {
    id: 11, char: '日', variant: '', pinyin: 'rì', strokes: 4, group: 'nature', visualKey: 'sun',
    hanViet: 'Bộ Nhật',
    meaningVi: 'Mặt trời, ngày, thời gian',
    meaningZh: '太阳、白昼、日期',
    mnemonicVi: 'Ngày xưa mặt trời vẽ hình tròn có chấm ở giữa; khi thành chữ vuông biến thành “日”.',
    mnemonicZh: '古文字画圆日中间一点，方化后写作“日”，多表光亮或时间。',
    examples: [
      { word: '明', pinyin: 'míng', vi: 'Sáng, ngày mai', zh: '明天', decompVi: '日 (mặt trời) + 月 (mặt trăng: sáng rõ)', decompZh: '日(太阳) + 月(月亮：明亮)' },
      { word: '晴', pinyin: 'qíng', vi: 'Trời nắng', zh: '晴天', decompVi: '日 (mặt trời) + 青 (trời xanh)', decompZh: '日(太阳) + 青(蓝天晴朗)' },
      { word: '早', pinyin: 'zǎo', vi: 'Sớm', zh: '早上', decompVi: '日 (mặt trời mọc) + 十 (trên ngọn cây)', decompZh: '日(旭日) + 十(升上树梢)' }
    ]
  },
  {
    id: 12, char: '月', variant: '', pinyin: 'yuè', strokes: 4, group: 'nature', visualKey: 'moon',
    hanViet: 'Bộ Nguyệt',
    meaningVi: 'Mặt trăng, tháng',
    meaningZh: '月亮、月份',
    mnemonicVi: 'Dáng trăng lưỡi liềm thanh mảnh mọc lên vào buổi tối.',
    mnemonicZh: '象形弯弯的月牙，表示月亮或时间上的月份。',
    examples: [
      { word: '期', pinyin: 'qī', vi: 'Tuần, kỳ hạn', zh: '星期', decompVi: '其 (âm đọc) + 月 (chu kỳ mặt trăng)', decompZh: '其(声旁) + 月(时间周期)' },
      { word: '望', pinyin: 'wàng', vi: 'Ngắm nhìn, hy vọng', zh: '希望', decompVi: '亡 + 月 (trăng rằm) + 王', decompZh: '含“月”，如仰望明月' },
      { word: '朗', pinyin: 'lǎng', vi: 'Sáng sủa, trong trẻo', zh: '晴朗', decompVi: '良 (tốt đẹp) + 月 (ánh trăng sáng)', decompZh: '良(声旁) + 月(明朗)' }
    ]
  },
  {
    id: 13, char: '水', variant: '氵', pinyin: 'shuǐ', strokes: 4, group: 'nature', visualKey: 'water',
    hanViet: 'Bộ Thủy (Ba chấm thủy)',
    meaningVi: 'Nước, sông biển, chất lỏng',
    meaningZh: '水、江河、液体',
    mnemonicVi: 'Giống dòng suối uốn lượn. Khi ghép bên trái chữ, nó gọn thành 3 giọt nước “氵” (ba chấm thủy).',
    mnemonicZh: '像奔流的河水，放在左边简化为三点水“氵”。',
    examples: [
      { word: '河', pinyin: 'hé', vi: 'Con sông', zh: '河流', decompVi: '氵(nước) + 可 (âm đọc)', decompZh: '氵(水) + 可(声旁)' },
      { word: '海', pinyin: 'hǎi', vi: 'Biển cả', zh: '大海', decompVi: '氵(nước) + 每 (âm đọc)', decompZh: '氵(水) + 每(声旁)' },
      { word: '洗', pinyin: 'xǐ', vi: 'Rửa, giặt', zh: '洗手', decompVi: '氵(nước) + 先 (âm đọc)', decompZh: '氵(水) + 先(声旁)' }
    ]
  },
  {
    id: 14, char: '火', variant: '灬', pinyin: 'huǒ', strokes: 4, group: 'nature', visualKey: 'fire',
    hanViet: 'Bộ Hỏa (Bốn chấm hỏa)',
    meaningVi: 'Lửa, nhiệt, nấu nướng',
    meaningZh: '火焰、热量、烹饪',
    mnemonicVi: 'Hai nét phẩy/chấm hai bên như tia lửa bắn ra từ ngọn lửa chính. Ở đáy chữ biến thành 4 chấm “灬”.',
    mnemonicZh: '像跳跃的火苗，位于字底时常写作四点底“灬”。',
    examples: [
      { word: '热', pinyin: 'rè', vi: 'Nóng', zh: '很热', decompVi: '执 (âm đọc) + 灬 (lửa nóng)', decompZh: '执(声旁) + 灬(火焰)' },
      { word: '灯', pinyin: 'dēng', vi: 'Cái đèn', zh: '灯光', decompVi: '火 (ánh lửa) + 丁 (âm đọc)', decompZh: '火(光) + 丁(声旁)' },
      { word: '烧', pinyin: 'shāo', vi: 'Đốt, kho, nấu', zh: '发烧', decompVi: '火 (lửa) + 尧 (âm đọc)', decompZh: '火(热) + 尧(声旁)' }
    ]
  },
  {
    id: 15, char: '木', variant: '', pinyin: 'mù', strokes: 4, group: 'nature', visualKey: 'tree',
    hanViet: 'Bộ Mộc',
    meaningVi: 'Cây cối, gỗ',
    meaningZh: '树木、木头',
    mnemonicVi: 'Nét ngang là cành cây, nét sổ là thân cây, hai nét xiên phía dưới là rễ bám chặt đất.',
    mnemonicZh: '横画是树枝，竖画是树干，撇捺如树根扎地。',
    examples: [
      { word: '林', pinyin: 'lín', vi: 'Rừng cây', zh: '树林', decompVi: '木 + 木 (hai cây ghép thành rừng)', decompZh: '双木并立成林' },
      { word: '杯', pinyin: 'bēi', vi: 'Cái cốc, ly', zh: '杯子', decompVi: '木 (gỗ làm cốc xưa) + 不 (âm đọc)', decompZh: '木(古木杯) + 不(声旁)' },
      { word: '校', pinyin: 'xiào', vi: 'Trường học', zh: '学校', decompVi: '木 (gỗ dựng trường) + 交 (âm đọc)', decompZh: '木(校舍) + 交(声旁)' }
    ]
  },
  {
    id: 16, char: '土', variant: '', pinyin: 'tǔ', strokes: 3, group: 'nature', visualKey: 'earth',
    hanViet: 'Bộ Thổ',
    meaningVi: 'Đất, mặt đất, địa điểm',
    meaningZh: '泥土、大地、地方',
    mnemonicVi: 'Nét ngang dài dưới cùng là mặt đất; phía trên là ụ đất hoặc mầm cây nhô lên.',
    mnemonicZh: '下横是地面，上竖短横像堆起的土块或破土幼苗。',
    examples: [
      { word: '坐', pinyin: 'zuò', vi: 'Ngồi', zh: '请坐', decompVi: '人 + 人 (hai người) + 土 (ngồi trên đất)', decompZh: '双人坐在土上' },
      { word: '地', pinyin: 'dì', vi: 'Mặt đất, nơi', zh: '地方', decompVi: '土 (đất) + 也 (âm đọc)', decompZh: '土(大地) + 也(声旁)' },
      { word: '城', pinyin: 'chéng', vi: 'Thành phố', zh: '城市', decompVi: '土 (đắp tường thành) + 成 (âm đọc)', decompZh: '土(城墙) + 成(声旁)' }
    ]
  },
  {
    id: 17, char: '山', variant: '', pinyin: 'shān', strokes: 3, group: 'nature', visualKey: 'mountain',
    hanViet: 'Bộ Sơn',
    meaningVi: 'Núi, đồi cao',
    meaningZh: '山峰、山脉',
    mnemonicVi: 'Ba nét thẳng nhô lên như dãy núi ba đỉnh trùng điệp giữa mây trời.',
    mnemonicZh: '三道竖画高低起伏，如绵延的三座山峰。',
    examples: [
      { word: '山', pinyin: 'shān', vi: 'Ngọn núi', zh: '爬山', decompVi: 'Tượng hình 3 đỉnh núi', decompZh: '象形三峰并立' },
      { word: '出', pinyin: 'chū', vi: 'Đi ra ngoài', zh: '出去', decompVi: 'Hai ngọn nhô ra khỏi thung lũng', decompZh: '如足走出洞穴或山谷' },
      { word: '岁', pinyin: 'suì', vi: 'Tuổi, năm', zh: '几岁', decompVi: '山 (đỉnh cao) + 夕 (đêm qua đi)', decompZh: '山 + 夕(岁月流转)' }
    ]
  },
  {
    id: 18, char: '石', variant: '', pinyin: 'shí', strokes: 5, group: 'nature', visualKey: 'stone',
    hanViet: 'Bộ Thạch',
    meaningVi: 'Đá, sỏi, cứng rắn',
    meaningZh: '石头、岩石',
    mnemonicVi: 'Nét ngang + phẩy là vách núi đá (厂), khối vuông “口” bên dưới là tảng đá nằm dưới vách.',
    mnemonicZh: '“厂”像悬崖峭壁，下方“口”是崖下大石。',
    examples: [
      { word: '码', pinyin: 'mǎ', vi: 'Số, mã số', zh: '号码', decompVi: '石 (quả cân đá xưa) + 马 (âm đọc)', decompZh: '石(石砝码) + 马(声旁)' },
      { word: '碗', pinyin: 'wǎn', vi: 'Cái bát, chén', zh: '一碗饭', decompVi: '石 (đồ gốm đá) + 宛 (âm đọc)', decompZh: '石(陶瓷) + 宛(声旁)' },
      { word: '破', pinyin: 'pò', vi: 'Vỡ, rách', zh: '打破', decompVi: '石 (đá) + 皮 (âm đọc)', decompZh: '石(石裂) + 皮(声旁)' }
    ]
  },
  {
    id: 19, char: '田', variant: '', pinyin: 'tián', strokes: 5, group: 'nature', visualKey: 'field',
    hanViet: 'Bộ Điền',
    meaningVi: 'Ruộng đồng, đất canh tác',
    meaningZh: '农田、耕地',
    mnemonicVi: 'Nhìn từ trên cao xuống, mảnh ruộng được chia làm 4 ô vuông thẳng tắp bởi bờ ruộng.',
    mnemonicZh: '像俯瞰整齐划分成四格的农田。',
    examples: [
      { word: '男', pinyin: 'nán', vi: 'Nam giới, đàn ông', zh: '男生', decompVi: '田 (ruộng) + 力 (sức lực: làm đồng)', decompZh: '田(农田) + 力(出力耕作)' },
      { word: '画', pinyin: 'huà', vi: 'Vẽ, bức tranh', zh: '画画', decompVi: 'Khung + 田 (vẽ đường ranh ruộng)', decompZh: '如勾画田界而成画' },
      { word: '界', pinyin: 'jiè', vi: 'Ranh giới, thế giới', zh: '世界', decompVi: '田 (ruộng) + 介 (phân chia ranh)', decompZh: '田(田地) + 介(分界)' }
    ]
  },
  {
    id: 20, char: '雨', variant: '', pinyin: 'yǔ', strokes: 8, group: 'nature', visualKey: 'rain',
    hanViet: 'Bộ Vũ',
    meaningVi: 'Mưa, hiện tượng thời tiết',
    meaningZh: '雨水、天气现象',
    mnemonicVi: 'Bầu trời mây che ở trên, bên trong là 4 hạt mưa tí tách rơi xuống.',
    mnemonicZh: '上部横框像乌云天空，四点像落下的雨滴。',
    examples: [
      { word: '雪', pinyin: 'xuě', vi: 'Tuyết rơi', zh: '下雪', decompVi: '雨 (thời tiết) + 彐 (quét gọn được)', decompZh: '雨(天气) + 彐(可扫之雪)' },
      { word: '云', pinyin: 'yún', vi: 'Đám mây', zh: '白云', decompVi: 'Từ phồn thể 雲 chứa bộ 雨', decompZh: '繁体“雲”含雨字头' },
      { word: '零', pinyin: 'líng', vi: 'Số không (0)', zh: '零度', decompVi: '雨 (mưa lất phất) + 令 (âm đọc)', decompZh: '雨(雨落) + 令(声旁)' }
    ]
  },

  // ---- Group 3: Living, Objects & Animals (21–30) ----
  {
    id: 21, char: '宀', variant: '', pinyin: 'mián', strokes: 3, group: 'living', visualKey: 'roof',
    hanViet: 'Bộ Miên',
    meaningVi: 'Mái nhà, che chở',
    meaningZh: '房屋、屋顶',
    mnemonicVi: 'Dấu chấm trên cùng là đỉnh nóc, nét ngang hai bên rủ xuống như mái nhà ấm cúng.',
    mnemonicZh: '顶部一点是屋脊，两侧下垂如遮风挡雨的屋顶。',
    examples: [
      { word: '家', pinyin: 'jiā', vi: 'Nhà, gia đình', zh: '回家', decompVi: '宀 (mái nhà) + 豕 (con heo nuôi trong nhà)', decompZh: '宀(屋) + 豕(猪：古人家有猪)' },
      { word: '安', pinyin: 'ān', vi: 'Bình an, yên tĩnh', zh: '安静', decompVi: '宀 (mái nhà) + 女 (người phụ nữ ở trong nhà yên ổn)', decompZh: '宀(屋) + 女(安居室内)' },
      { word: '客', pinyin: 'kè', vi: 'Khách', zh: '客人', decompVi: '宀 (mái nhà) + 各 (mỗi người đến thăm)', decompZh: '宀(屋) + 各(来访之人)' }
    ]
  },
  {
    id: 22, char: '门', variant: '門', pinyin: 'mén', strokes: 3, group: 'living', visualKey: 'door',
    hanViet: 'Bộ Môn',
    meaningVi: 'Cửa lớn, cổng',
    meaningZh: '大门、入口',
    mnemonicVi: 'Hai cánh cửa mở ra hai bên, nhìn vào bên trong thấy khoảng sân nhà.',
    mnemonicZh: '像左右两扇对开的大门。',
    examples: [
      { word: '们', pinyin: 'men', vi: 'Các, chúng (số nhiều)', zh: '我们', decompVi: '亻(người) + 门 (âm đọc)', decompZh: '亻(人) + 门(声旁)' },
      { word: '间', pinyin: 'jiān', vi: 'Gian phòng, khoảng giữa', zh: '房间', decompVi: '门 (cửa) + 日 (ánh nắng lọt qua khe cửa)', decompZh: '门(门缝) + 日(阳光透入)' },
      { word: '开', pinyin: 'kāi', vi: 'Mở ra', zh: '开门', decompVi: 'Từ động tác mở hai cánh cửa', decompZh: '如推开双扇门栓' }
    ]
  },
  {
    id: 23, char: '车', variant: '車', pinyin: 'chē', strokes: 4, group: 'living', visualKey: 'car',
    hanViet: 'Bộ Xa',
    meaningVi: 'Xe cộ, phương tiện',
    meaningZh: '车辆、交通工具',
    mnemonicVi: 'Phát triển từ hình chiếc xe ngựa cổ nhìn từ trên xuống, có trục và bánh xe.',
    mnemonicZh: '由古代俯视马车造型演变而来。',
    examples: [
      { word: '汽', pinyin: 'qì', vi: 'Ô tô (汽车)', zh: '汽车', decompVi: '氵(hơi nước) + 气 (khí)', decompZh: '氵+ 气，常配“车”' },
      { word: '轮', pinyin: 'lún', vi: 'Bánh xe, lượt', zh: '车轮', decompVi: '车 (xe) + 仑 (âm đọc)', decompZh: '车(车辆) + 仑(声旁)' },
      { word: '轻', pinyin: 'qīng', vi: 'Nhẹ nhàng', zh: '年轻', decompVi: '车 (chiếc xe nhẹ) + 巠 (âm đọc)', decompZh: '车(轻车) + 巠(声旁)' }
    ]
  },
  {
    id: 24, char: '食', variant: '饣', pinyin: 'shí', strokes: 9, group: 'living', visualKey: 'food',
    hanViet: 'Bộ Thực',
    meaningVi: 'Thức ăn, ăn uống',
    meaningZh: '食物、饮食',
    mnemonicVi: 'Phần trên là nắp nồi thơm lừng, phần dưới là bát cơm. Ghép bên trái viết gọn thành “饣”.',
    mnemonicZh: '原像盖着盖子的食碗，在左边时写作食字旁“饣”。',
    examples: [
      { word: '饭', pinyin: 'fàn', vi: 'Cơm, bữa ăn', zh: '米饭', decompVi: '饣(thức ăn) + 反 (âm đọc)', decompZh: '饣(食物) + 反(声旁)' },
      { word: '饿', pinyin: 'è', vi: 'Đói bụng', zh: '很饿', decompVi: '饣(thức ăn) + 我 (âm đọc)', decompZh: '饣(食) + 我(声旁)' },
      { word: '馆', pinyin: 'guǎn', vi: 'Quán ăn, nhà hàng', zh: '饭馆', decompVi: '饣(ẩm thực) + 官 (âm đọc)', decompZh: '饣(食) + 官(声旁)' }
    ]
  },
  {
    id: 25, char: '衣', variant: '衤', pinyin: 'yī', strokes: 6, group: 'living', visualKey: 'clothes',
    hanViet: 'Bộ Y',
    meaningVi: 'Quần áo, trang phục',
    meaningZh: '衣服、服饰',
    mnemonicVi: 'Cổ áo ở trên, hai vạt áo mở rộng sang hai bên. Đứng bên trái chữ biến thành “衤” (chú ý có 2 dấu chấm, khác 礻 chỉ có 1 chấm).',
    mnemonicZh: '像交领上衣，偏旁写作衣字旁“衤”（两点，区别于“礻”）。',
    examples: [
      { word: '衬', pinyin: 'chèn', vi: 'Áo sơ mi (衬衫)', zh: '衬衫', decompVi: '衤(áo) + 寸 (âm đọc)', decompZh: '衤(衣) + 寸(声旁)' },
      { word: '裤', pinyin: 'kù', vi: 'Cái quần', zh: '裤子', decompVi: '衤(trang phục) + 库 (âm đọc)', decompZh: '衤(衣) + 库(声旁)' },
      { word: '被', pinyin: 'bèi', vi: 'Cái chăn / bị', zh: '被子', decompVi: '衤(vải vóc) + 皮 (âm đọc)', decompZh: '衤(衣) + 皮(声旁)' }
    ]
  },
  {
    id: 26, char: '巾', variant: '', pinyin: 'jīn', strokes: 3, group: 'living', visualKey: 'cloth',
    hanViet: 'Bộ Cân',
    meaningVi: 'Cái khăn, vải vóc',
    meaningZh: '毛巾、布帛',
    mnemonicVi: 'Giống chiếc khăn vắt ngay ngắn trên thanh ngang buông hai đầu xuống.',
    mnemonicZh: '像垂挂在木横杆上的一条布巾。',
    examples: [
      { word: '帮', pinyin: 'bāng', vi: 'Giúp đỡ', zh: '帮忙', decompVi: '邦 (âm đọc) + 巾 (dùng khăn dải bó buộc giúp nhau)', decompZh: '邦(声旁) + 巾(布帛)' },
      { word: '师', pinyin: 'shī', vi: 'Thầy cô giáo', zh: '老师', decompVi: 'Nét phải chứa 巾 (lá cờ dẫn đường)', decompZh: '右含“巾”（古时军旗/师表）' },
      { word: '帽', pinyin: 'mào', vi: 'Cái mũ, nón', zh: '帽子', decompVi: '巾 (vải) + 冒 (đội lên đầu)', decompZh: '巾(布) + 冒(戴于头顶)' }
    ]
  },
  {
    id: 27, char: '刀', variant: '刂', pinyin: 'dāo', strokes: 2, group: 'living', visualKey: 'knife',
    hanViet: 'Bộ Đao (Đao đứng)',
    meaningVi: 'Con dao, cắt chia',
    meaningZh: '刀子、切割',
    mnemonicVi: 'Cong như lưỡi dao sắc. Khi đứng bên phải chữ rút gọn thành 2 nét thẳng “刂” (đao đứng).',
    mnemonicZh: '像一把弯弯的刀刃，在字右边时写作立刀旁“刂”。',
    examples: [
      { word: '分', pinyin: 'fēn', vi: 'Phút, chia ra', zh: '分钟', decompVi: '八 (tách hai bên) + 刀 (dùng dao chia)', decompZh: '八(分开) + 刀(用刀切开)' },
      { word: '别', pinyin: 'bié', vi: 'Đừng, khác biệt', zh: '别客气', decompVi: '另 + 刂 (dùng dao tách riêng ra)', decompZh: '另 + 刂(分开)' },
      { word: '利', pinyin: 'lì', vi: 'Lợi ích, sắc bén', zh: '顺利', decompVi: '禾 (lúa) + 刂 (dao cắt thu hoạch)', decompZh: '禾(庄稼) + 刂(割禾获利)' }
    ]
  },
  {
    id: 28, char: '马', variant: '馬', pinyin: 'mǎ', strokes: 3, group: 'living', visualKey: 'horse',
    hanViet: 'Bộ Mã',
    meaningVi: 'Con ngựa',
    meaningZh: '马匹、奔跑',
    mnemonicVi: 'Chữ phồn thể 馬 thấy rõ bờm ngựa và bốn chân; chữ giản thể 马 rút gọn thành đường cong thân ngựa và nét ngang.',
    mnemonicZh: '繁体“馬”像鬃毛与四足俱全的马，简体“马”更加简练流畅。',
    examples: [
      { word: '吗', pinyin: 'ma', vi: 'Không? (câu hỏi)', zh: '好吗', decompVi: '口 (hỏi bằng miệng) + 马 (âm đọc ma)', decompZh: '口(疑问语气) + 马(声旁)' },
      { word: '骑', pinyin: 'qí', vi: 'Cưỡi (xe/ngựa)', zh: '骑车', decompVi: '马 (ngựa) + 奇 (âm đọc)', decompZh: '马(坐骑) + 奇(声旁)' },
      { word: '验', pinyin: 'yàn', vi: 'Kiểm nghiệm', zh: '经验', decompVi: '马 (ngựa) + 佥 (âm đọc)', decompZh: '马(古试马) + 佥(声旁)' }
    ]
  },
  {
    id: 29, char: '鸟', variant: '鳥', pinyin: 'niǎo', strokes: 5, group: 'living', visualKey: 'bird',
    hanViet: 'Bộ Điểu',
    meaningVi: 'Loài chim, gia cầm',
    meaningZh: '鸟类、飞禽',
    mnemonicVi: 'Dấu chấm trên là mào chim, thân bầu có mắt ở trong, nét ngang dài dưới cùng là cành cây chim đậu.',
    mnemonicZh: '像一只站在树枝上的小鸟，上部有羽冠和小眼睛。',
    examples: [
      { word: '鸡', pinyin: 'jī', vi: 'Con gà', zh: '鸡蛋', decompVi: '又 (âm đọc) + 鸟 (gia cầm)', decompZh: '又 + 鸟(禽类)' },
      { word: '鸭', pinyin: 'yā', vi: 'Con vịt', zh: '烤鸭', decompVi: '甲 (âm đọc) + 鸟 (loài chim bơi)', decompZh: '甲(声旁) + 鸟(禽类)' },
      { word: '鸣', pinyin: 'míng', vi: 'Chim hót, kêu', zh: '鸣叫', decompVi: '口 (mỏ kêu) + 鸟 (chim)', decompZh: '口(鸣叫) + 鸟(鸟儿)' }
    ]
  },
  {
    id: 30, char: '鱼', variant: '魚', pinyin: 'yú', strokes: 8, group: 'living', visualKey: 'fish',
    hanViet: 'Bộ Ngư',
    meaningVi: 'Con cá',
    meaningZh: '鱼类、水产',
    mnemonicVi: 'Chóp tam giác ở đầu là đầu cá, chữ 田 ở giữa là vảy cá, nét ngang dài ở đáy là chiếc đuôi.',
    mnemonicZh: '上像鱼头，中如鱼身鱼鳞，底横似舒展的鱼尾。',
    examples: [
      { word: '鱼', pinyin: 'yú', vi: 'Con cá', zh: '吃鱼', decompVi: 'Chữ tượng hình chú cá hoàn chỉnh', decompZh: '象形游鱼之状' },
      { word: '鲜', pinyin: 'xiān', vi: 'Tươi ngon', zh: '新鲜', decompVi: '鱼 (cá) + 羊 (cừu: kết hợp vị tươi ngon nhất)', decompZh: '鱼 + 羊(合为鲜美)' },
      { word: '虾', pinyin: 'xiā', vi: 'Con tôm', zh: '虾仁', decompVi: 'Từ thủy sản đi kèm 海鲜 (cạnh chữ 鱼)', decompZh: '常与鱼组成海鲜菜肴' }
    ]
  },

  // ---- Group 4: Language, Money & Knowledge (31–40) ----
  {
    id: 31, char: '言', variant: '讠', pinyin: 'yán', strokes: 7, group: 'culture', visualKey: 'speech',
    hanViet: 'Bộ Ngôn (Ngôn rút gọn)',
    meaningVi: 'Lời nói, ngôn ngữ',
    meaningZh: '说话、语言',
    mnemonicVi: 'Phát triển từ âm thanh phát ra từ miệng. Khi đứng bên trái chữ giản thể, nó viết nhanh thành “讠”.',
    mnemonicZh: '像口中发出的声音，简体在左边写作言字旁“讠”。',
    examples: [
      { word: '说', pinyin: 'shuō', vi: 'Nói', zh: '说话', decompVi: '讠(lời nói) + 兑 (âm đọc)', decompZh: '讠(言) + 兑(声旁)' },
      { word: '请', pinyin: 'qǐng', vi: 'Xin, mời', zh: '请问', decompVi: '讠(lời nói lịch sự) + 青 (âm đọc)', decompZh: '讠(言) + 青(声旁)' },
      { word: '语', pinyin: 'yǔ', vi: 'Ngôn ngữ', zh: '越南语', decompVi: '讠(lời nói) + 吾 (âm đọc)', decompZh: '讠(言) + 吾(声旁)' }
    ]
  },
  {
    id: 32, char: '贝', variant: '貝', pinyin: 'bèi', strokes: 4, group: 'culture', visualKey: 'shell',
    hanViet: 'Bộ Bối',
    meaningVi: 'Vỏ sò, tiền bạc, giá trị',
    meaningZh: '贝壳、钱财、贸易',
    mnemonicVi: 'Thời cổ đại vỏ sò là tiền tệ. Vì thế chữ nào có “贝” hầu như đều liên quan đến tiền, mua bán, đắt rẻ.',
    mnemonicZh: '古代用贝壳作货币，因此带“贝”的字多与钱财、买卖有关。',
    examples: [
      { word: '贵', pinyin: 'guì', vi: 'Đắt, quý giá', zh: '太贵了', decompVi: '中 (âm) + 一 + 贝 (nhiều tiền)', decompZh: '含“贝”(价值高)' },
      { word: '买', pinyin: 'mǎi', vi: 'Mua', zh: '买东西', decompVi: 'Phồn thể 買: dùng tiền 貝 mua đồ', decompZh: '繁体“買”含贝(花钱)' },
      { word: '费', pinyin: 'fèi', vi: 'Chi phí, tốn', zh: '费用', decompVi: '弗 (tiêu đi) + 贝 (tiền bạc)', decompZh: '弗(散去) + 贝(钱财)' }
    ]
  },
  {
    id: 33, char: '金', variant: '钅', pinyin: 'jīn', strokes: 8, group: 'culture', visualKey: 'gold',
    hanViet: 'Bộ Kim',
    meaningVi: 'Kim loại, vàng bạc, tiền',
    meaningZh: '金属、金银、货币',
    mnemonicVi: 'Mái che trên 2 hạt vàng nằm trong lòng đất. Ghép bên trái chữ giản thể gọn thành “钅”.',
    mnemonicZh: '原像土中埋藏的金粒，简体偏旁写作金字旁“钅”。',
    examples: [
      { word: '钱', pinyin: 'qián', vi: 'Tiền bạc', zh: '多少钱', decompVi: '钅(kim loại/tiền xu) + 戋 (âm đọc)', decompZh: '钅(金属) + 戋(声旁)' },
      { word: '钟', pinyin: 'zhōng', vi: 'Đồng hồ, phút', zh: '分钟', decompVi: '钅(đồng hồ kim loại) + 中 (âm đọc)', decompZh: '钅(铜钟) + 中(声旁)' },
      { word: '银', pinyin: 'yín', vi: 'Bạc, ngân hàng', zh: '银行', decompVi: '钅(kim loại) + 艮 (âm đọc)', decompZh: '钅(金属) + 艮(声旁)' }
    ]
  },
  {
    id: 34, char: '竹', variant: '⺮', pinyin: 'zhú', strokes: 6, group: 'culture', visualKey: 'bamboo',
    hanViet: 'Bộ Trúc',
    meaningVi: 'Tre, trúc, đồ làm bằng tre',
    meaningZh: '竹子、竹制品',
    mnemonicVi: 'Giống hai cành trúc lá rủ xuống thanh thoát. Khi đội trên đầu chữ thu gọn thành “⺮”.',
    mnemonicZh: '像两株垂叶的翠竹，放在字头时写作竹字头“⺮”。',
    examples: [
      { word: '笔', pinyin: 'bǐ', vi: 'Cây bút', zh: '毛笔', decompVi: '⺮ (thân tre) + 毛 (lông thú làm ngòi)', decompZh: '⺮(竹管) + 毛(毫毛)' },
      { word: '笑', pinyin: 'xiào', vi: 'Cười', zh: '微笑', decompVi: '⺮ (tre gió lay) + 夭 (nghiêng đầu vui vẻ)', decompZh: '⺮(摇曳) + 夭(欢喜)' },
      { word: '筷', pinyin: 'kuài', vi: 'Đôi đũa', zh: '筷子', decompVi: '⺮ (làm bằng tre) + 快 (âm đọc)', decompZh: '⺮(竹制) + 快(声旁)' }
    ]
  },
  {
    id: 35, char: '艹', variant: '艸', pinyin: 'cǎo', strokes: 3, group: 'culture', visualKey: 'grass',
    hanViet: 'Bộ Thảo (Thảo đầu)',
    meaningVi: 'Cỏ cây, hoa lá, rau quả',
    meaningZh: '花草、植物、蔬菜',
    mnemonicVi: 'Nét ngang như mặt đất, hai nét sổ nhỏ như hai mầm cỏ xanh vừa nhú lên.',
    mnemonicZh: '像地面上冒出的两棵小嫩芽，多指植物与蔬菜。',
    examples: [
      { word: '茶', pinyin: 'chá', vi: 'Trà', zh: '喝茶', decompVi: '艹 (lá cây trà) + 人 + 木 (hái lá trên cây)', decompZh: '艹(嫩叶) + 人 + 木(草木)' },
      { word: '花', pinyin: 'huā', vi: 'Bông hoa / tiêu tiền', zh: '鲜花', decompVi: '艹 (cỏ cây) + 化 (nở hoa)', decompZh: '艹(植物) + 化(声旁)' },
      { word: '菜', pinyin: 'cài', vi: 'Rau, món ăn', zh: '越南菜', decompVi: '艹 (rau xanh) + 采 (hái rau)', decompZh: '艹(草本) + 采(采摘)' }
    ]
  },
  {
    id: 36, char: '糸', variant: '纟', pinyin: 'sī', strokes: 6, group: 'culture', visualKey: 'silk',
    hanViet: 'Bộ Mịch / Tơ',
    meaningVi: 'Sợi tơ, dây nối, kết nối',
    meaningZh: '丝线、绳索、连接',
    mnemonicVi: 'Mô phỏng bó sợi tơ tằm xoắn lại với nhau. Giản thể viết nhanh thành “纟”.',
    mnemonicZh: '像一束缠绕的丝线，简体左边写作绞丝旁“纟”。',
    examples: [
      { word: '红', pinyin: 'hóng', vi: 'Màu đỏ', zh: '红色', decompVi: '纟(tơ nhuộm màu) + 工 (âm đọc)', decompZh: '纟(丝绸) + 工(声旁)' },
      { word: '给', pinyin: 'gěi', vi: 'Cho, đưa cho', zh: '给你', decompVi: '纟(cung cấp) + 合 (âm đọc)', decompZh: '纟(供给) + 合(声旁)' },
      { word: '练', pinyin: 'liàn', vi: 'Luyện tập', zh: '练习', decompVi: '纟(luyện tơ) + 东 (âm đọc)', decompZh: '纟(丝) + 东(声旁)' }
    ]
  },
  {
    id: 37, char: '力', variant: '', pinyin: 'lì', strokes: 2, group: 'culture', visualKey: 'power',
    hanViet: 'Bộ Lực',
    meaningVi: 'Sức lực, năng lực, làm việc',
    meaningZh: '力量、努力、能力',
    mnemonicVi: 'Mô phỏng lưỡi cày gỗ hoặc cánh tay gồng cơ bắp khỏe khoắn.',
    mnemonicZh: '像用力挥舞的手臂或古时耕地用的耒具。',
    examples: [
      { word: '办', pinyin: 'bàn', vi: 'Làm, xử lý', zh: '怎么办', decompVi: '力 (ra sức) + hai giọt mồ hôi', decompZh: '力(用力) + 两点(汗水)' },
      { word: '加', pinyin: 'jiā', vi: 'Thêm vào, cố lên', zh: '加油', decompVi: '力 (sức lực) + 口 (hô vang thêm sức)', decompZh: '力(力量) + 口(助威)' },
      { word: '努', pinyin: 'nǔ', vi: 'Nỗ lực', zh: '努力', decompVi: '奴 (âm đọc) + 力 (dùng hết sức)', decompZh: '奴(声旁) + 力(出力)' }
    ]
  },
  {
    id: 38, char: '文', variant: '', pinyin: 'wén', strokes: 4, group: 'culture', visualKey: 'script',
    hanViet: 'Bộ Văn',
    meaningVi: 'Chữ viết, văn hóa, nghệ thuật',
    meaningZh: '文字、文化、文章',
    mnemonicVi: 'Mô phỏng hoa văn vẽ trên ngực người thời cổ đại, sau mở rộng thành văn chương và ngôn ngữ.',
    mnemonicZh: '古象形胸前有花纹的人，后引申为文字与文化。',
    examples: [
      { word: '文', pinyin: 'wén', vi: 'Tiếng/chữ (中文)', zh: '中文', decompVi: 'Chỉ hệ thống chữ viết, văn học', decompZh: '表示语言文字与文化' },
      { word: '化', pinyin: 'huà', vi: 'Văn hóa (文化)', zh: '文化', decompVi: 'Ghép với 文 thành 文化 (văn hóa)', decompZh: '常与“文”组成“文化”' },
      { word: '刘', pinyin: 'liú', vi: 'Họ Lưu', zh: '姓刘', decompVi: '文 (âm đọc) + 刂 (đao)', decompZh: '文 + 刂(常见姓氏)' }
    ]
  },
  {
    id: 39, char: '音', variant: '', pinyin: 'yīn', strokes: 9, group: 'culture', visualKey: 'sound',
    hanViet: 'Bộ Âm',
    meaningVi: 'Âm thanh, giọng nói, nhạc điệu',
    meaningZh: '声音、音乐、读音',
    mnemonicVi: 'Gồm 立 (đứng/phát lên) đặt trên 日 (miệng phát ra âm thanh vang dội).',
    mnemonicZh: '上部“立”配下部“日”，象征开口发出的清晰声响。',
    examples: [
      { word: '音', pinyin: 'yīn', vi: 'Âm thanh, âm nhạc', zh: '音乐', decompVi: '立 + 日: âm thanh vang lên', decompZh: '声韵之象' },
      { word: '意', pinyin: 'yì', vi: 'Ý nghĩa, tâm ý', zh: '意思', decompVi: '音 (âm thanh lời nói) + 心 (ý nghĩ trong tim)', decompZh: '音(声) + 心(心意)' },
      { word: '拼', pinyin: 'pīn', vi: 'Ghép âm (拼音)', zh: '拼音', decompVi: 'Ghép cùng 音 thành Pinyin', decompZh: '常与“音”组成“拼音”' }
    ]
  },
  {
    id: 40, char: '见', variant: '見', pinyin: 'jiàn', strokes: 4, group: 'culture', visualKey: 'see',
    hanViet: 'Bộ Kiến',
    meaningVi: 'Nhìn thấy, gặp gỡ, ý kiến',
    meaningZh: '看见、见面、意见',
    mnemonicVi: 'Con mắt to (目) đặt trên đôi chân (儿) — nghĩa là đôi mắt đang bước đi nhìn ngắm xung quanh.',
    mnemonicZh: '上部是眼睛，下部是双腿，表示睁眼看见、见面。',
    examples: [
      { word: '见', pinyin: 'jiàn', vi: 'Gặp gỡ, thấy', zh: '再见', decompVi: 'Nhìn thấy và gặp lại', decompZh: '目 + 儿(看见)' },
      { word: '觉', pinyin: 'jué', vi: 'Cảm thấy, ngủ', zh: '觉得', decompVi: 'Phần trên + 见 (nhận thấy trong lòng)', decompZh: '下含“见”(察觉)' },
      { word: '观', pinyin: 'guān', vi: 'Quan sát, tham quan', zh: '参观', decompVi: '又 + 见 (dùng mắt quan sát kỹ)', decompZh: '又 + 见(细看)' }
    ]
  },

  // ---- Group 5: Movement, Space & State (41–50) ----
  {
    id: 41, char: '辶', variant: '辵', pinyin: 'chuò', strokes: 3, group: 'action', visualKey: 'walk_road',
    hanViet: 'Bộ Sước (Quai xước)',
    meaningVi: 'Bước đi, đường xá, xa gần',
    meaningZh: '行走、道路、远近',
    mnemonicVi: 'Nét cong dài ở dưới nâng đỡ cả chữ giống con đường uốn lượn để bước chân đi qua.',
    mnemonicZh: '像蜿蜒的道路托住右上方部件，多与行走、距离有关。',
    examples: [
      { word: '这', pinyin: 'zhè', vi: 'Đây, cái này', zh: '这里', decompVi: '辶 (đường đi) + 文 (âm đọc)', decompZh: '辶(路径) + 文' },
      { word: '进', pinyin: 'jìn', vi: 'Đi vào, tiến lên', zh: '进来', decompVi: '辶 (bước đi) + 井 (âm đọc)', decompZh: '辶(行走) + 井(声旁)' },
      { word: '远', pinyin: 'yuǎn', vi: 'Xa xôi', zh: '很远', decompVi: '辶 (con đường) + 元 (âm đọc)', decompZh: '辶(距离) + 元(声旁)' }
    ]
  },
  {
    id: 42, char: '彳', variant: '', pinyin: 'chì', strokes: 3, group: 'action', visualKey: 'step',
    hanViet: 'Bộ Xích (Nhân kép)',
    meaningVi: 'Bước chân, đi lại, ngã tư',
    meaningZh: '脚步、行走',
    mnemonicVi: 'Gồm hai nét phẩy như dấu bước chân nối tiếp nhau trên phố (khác với 亻 chỉ có một nét).',
    mnemonicZh: '像连续迈出的小脚步，双人旁“彳”多与行走相关。',
    examples: [
      { word: '很', pinyin: 'hěn', vi: 'Rất', zh: '很好', decompVi: '彳(bước) + 艮 (âm đọc)', decompZh: '彳 + 艮(声旁)' },
      { word: '往', pinyin: 'wǎng', vi: 'Hướng về, đi tới', zh: '往前走', decompVi: '彳(bước đi) + 主 (âm đọc)', decompZh: '彳(行走) + 主(声旁)' },
      { word: '得', pinyin: 'dé', vi: 'Nhận được / trợ từ', zh: '觉得', decompVi: '彳(bước ra) + 旦 + 寸 (tay cầm được)', decompZh: '含“彳”(有所得)' }
    ]
  },
  {
    id: 43, char: '走', variant: '', pinyin: 'zǒu', strokes: 7, group: 'action', visualKey: 'run',
    hanViet: 'Bộ Tẩu',
    meaningVi: 'Đi bộ, rời đi, chạy',
    meaningZh: '走路、奔跑',
    mnemonicVi: 'Trên là 土 (mặt đất), dưới là bước chân nhanh thoăn thoắt sải trên mặt đường.',
    mnemonicZh: '上部像奔跑挥臂的人，下部像迈开的脚掌。',
    examples: [
      { word: '走', pinyin: 'zǒu', vi: 'Đi bộ', zh: '走路', decompVi: 'Hành động bước đi trên đường', decompZh: '表示步行离开' },
      { word: '起', pinyin: 'qǐ', vi: 'Thức dậy, bắt đầu', zh: '起床', decompVi: '走 (cất bước) + 己 (âm đọc)', decompZh: '走(起身) + 己(声旁)' },
      { word: '越', pinyin: 'yuè', vi: 'Vượt qua, Việt (越南)', zh: '越南', decompVi: '走 (vượt lên) + 戉 (âm đọc)', decompZh: '走(跨越) + 戉(声旁)' }
    ]
  },
  {
    id: 44, char: '又', variant: '', pinyin: 'yòu', strokes: 2, group: 'action', visualKey: 'right_hand',
    hanViet: 'Bộ Hựu',
    meaningVi: 'Bàn tay phải, lặp lại nữa',
    meaningZh: '右手、再次',
    mnemonicVi: 'Hình bàn tay phải 3 ngón vươn ra. Sau được dùng nhiều với nghĩa “lại nữa”.',
    mnemonicZh: '象形伸出的右手，常引申为“再次、双份”。',
    examples: [
      { word: '友', pinyin: 'yǒu', vi: 'Bạn bè', zh: '朋友', decompVi: 'Hai bàn tay nắm lấy nhau', decompZh: '双手相交为友' },
      { word: '双', pinyin: 'shuāng', vi: 'Đôi, cặp', zh: '一双', decompVi: '又 + 又 (hai bàn tay = một đôi)', decompZh: '两手并列成双' },
      { word: '欢', pinyin: 'huān', vi: 'Vui vẻ, thích', zh: '喜欢', decompVi: '又 (tay vẫy chào) + 欠 (mở miệng cười)', decompZh: '又 + 欠(欢喜)' }
    ]
  },
  {
    id: 45, char: '广', variant: '廣', pinyin: 'guǎng', strokes: 3, group: 'action', visualKey: 'shelter',
    hanViet: 'Bộ Nghiễm',
    meaningVi: 'Mái hiên rộng, tòa nhà, tiệm',
    meaningZh: '宽敞房屋、店面',
    mnemonicVi: 'Giống mái nhà dựa vách núi rộng rãi, che một bên cho người buôn bán nghỉ chân.',
    mnemonicZh: '像宽敞的半敞屋顶，多用于商店、广场、厨房等场所字。',
    examples: [
      { word: '店', pinyin: 'diàn', vi: 'Cửa hàng, tiệm', zh: '商店', decompVi: '广 (nhà bán hàng) + 占 (âm đọc)', decompZh: '广(店铺) + 占(声旁)' },
      { word: '床', pinyin: 'chuáng', vi: 'Cái giường', zh: '起床', decompVi: '广 (trong nhà) + 木 (giường bằng gỗ)', decompZh: '广(屋内) + 木(木床)' },
      { word: '座', pinyin: 'zuò', vi: 'Chỗ ngồi', zh: '座位', decompVi: '广 (mái nhà) + 坐 (ngồi)', decompZh: '广(屋) + 坐(坐下)' }
    ]
  },
  {
    id: 46, char: '疒', variant: '', pinyin: 'nè', strokes: 5, group: 'action', visualKey: 'sick',
    hanViet: 'Bộ Nạch',
    meaningVi: 'Bệnh tật, đau ốm',
    meaningZh: '疾病、疼痛',
    mnemonicVi: 'Mái nhà kèm hình người nằm trên giường bệnh ở bên trái — hễ gặp bộ này là liên quan sức khỏe, đau ốm.',
    mnemonicZh: '像人卧于床榻之上，凡带“疒”的字多与生病、疼痒有关。',
    examples: [
      { word: '病', pinyin: 'bìng', vi: 'Bệnh, ốm', zh: '生病', decompVi: '疒 (ốm đau) + 丙 (âm đọc)', decompZh: '疒(疾病) + 丙(声旁)' },
      { word: '疼', pinyin: 'téng', vi: 'Đau nhức', zh: '头疼', decompVi: '疒 (đau) + 冬 (âm đọc)', decompZh: '疒(痛) + 冬(声旁)' },
      { word: '瘦', pinyin: 'shòu', vi: 'Gầy, ốm', zh: '变瘦', decompVi: '疒 (bệnh/gầy) + 叟 (âm đọc)', decompZh: '疒(病) + 叟(声旁)' }
    ]
  },
  {
    id: 47, char: '示', variant: '礻', pinyin: 'shì', strokes: 5, group: 'action', visualKey: 'altar',
    hanViet: 'Bộ Thị (Kỳ)',
    meaningVi: 'Cúng tế, chúc phúc, bày tỏ',
    meaningZh: '祭祀、祝福、表示',
    mnemonicVi: 'Mô phỏng bàn thờ lễ tế thời cổ. Khi đứng bên trái chữ gọn thành “礻” (chỉ có 1 chấm, khác 衤 2 chấm).',
    mnemonicZh: '原像祭坛，作偏旁时写作示字旁“礻”（一点，常表祝福或礼仪）。',
    examples: [
      { word: '祝', pinyin: 'zhù', vi: 'Chúc mừng', zh: '祝你', decompVi: '礻(cầu chúc) + 兄 (người cầu nguyện)', decompZh: '礻(祈福) + 兄(跪祝)' },
      { word: '礼', pinyin: 'lǐ', vi: 'Lễ phép, quà tặng', zh: '礼物', decompVi: '礻(nghi lễ) + 乚', decompZh: '礻(礼仪) + 乚' },
      { word: '票', pinyin: 'piào', vi: 'Tấm vé, hóa đơn', zh: '机票', decompVi: '覀 + 示 (tờ giấy chứng nhận)', decompZh: '下含“示”' }
    ]
  },
  {
    id: 48, char: '穴', variant: '', pinyin: 'xué', strokes: 5, group: 'action', visualKey: 'cave',
    hanViet: 'Bộ Huyệt',
    meaningVi: 'Hang động, chỗ trống, cửa sổ',
    meaningZh: '洞穴、空旷、窗户',
    mnemonicVi: 'Mái nhà (宀) thêm khoảng mở (八) bên dưới như cửa hang hoặc khung cửa sổ đón gió.',
    mnemonicZh: '屋顶“宀”下加“八”，像敞开的洞口或窗户。',
    examples: [
      { word: '空', pinyin: 'kōng', vi: 'Trống rỗng, bầu trời', zh: '空气', decompVi: '穴 (hang trống) + 工 (âm đọc)', decompZh: '穴(空间) + 工(声旁)' },
      { word: '穿', pinyin: 'chuān', vi: 'Mặc, xỏ qua', zh: '穿衣服', decompVi: '穴 (xuyên lỗ) + 牙 (đâm qua)', decompZh: '穴(洞) + 牙(穿过)' },
      { word: '窗', pinyin: 'chuāng', vi: 'Cửa sổ', zh: '窗户', decompVi: '穴 (lỗ mở tường) + 囱 (ống/cửa lấy sáng)', decompZh: '穴(洞口) + 囱(采光)' }
    ]
  },
  {
    id: 49, char: '阝', variant: '阜/邑', pinyin: 'fù / yì', strokes: 2, group: 'action', visualKey: 'mound',
    hanViet: 'Bộ Phụ (trái) / Ấp (phải)',
    meaningVi: 'Gò đất, cầu thang / thành thị',
    meaningZh: '左土山阶梯 / 右城邑',
    mnemonicVi: 'Nằm bên TRÁI chữ là Phụ (gò đất, bậc thang); nằm bên PHẢI chữ là Ấp (vùng đất, thành thị).',
    mnemonicZh: '在左边称“左耳旁（阜）”，多与山阶有关；在右边称“右耳旁（邑）”，多与地名城邑有关。',
    examples: [
      { word: '院', pinyin: 'yuàn', vi: 'Sân, bệnh viện', zh: '医院', decompVi: '阝(trái: tường/bậc) + 完 (âm đọc)', decompZh: '左阝(院墙) + 完(声旁)' },
      { word: '阳', pinyin: 'yáng', vi: 'Mặt trời, ánh dương', zh: '太阳', decompVi: '阝(trái: sườn đồi) + 日 (nắng chiếu)', decompZh: '左阝(山坡) + 日(阳光)' },
      { word: '都', pinyin: 'dōu', vi: 'Đều / thủ đô (dū)', zh: '都是', decompVi: '者 (âm đọc) + 阝(phải: kinh đô)', decompZh: '者(声旁) + 右阝(城邑)' }
    ]
  },
  {
    id: 50, char: '囗', variant: '', pinyin: 'wéi', strokes: 3, group: 'action', visualKey: 'enclosure',
    hanViet: 'Bộ Vi (Vây quanh)',
    meaningVi: 'Bao quanh, đất nước, khu vườn',
    meaningZh: '围绕、疆界、园区',
    mnemonicVi: 'Khung vuông lớn bao bọc trọn vẹn chữ bên trong như bức tường thành bảo vệ đất nước hay khu vườn.',
    mnemonicZh: '大口框把内部部件整个围住，像城墙围起的国境或庭院。',
    examples: [
      { word: '国', pinyin: 'guó', vi: 'Đất nước', zh: '中国', decompVi: '囗 (biên giới) + 玉 (ngọc báu bên trong)', decompZh: '囗(疆界) + 玉(宝玉)' },
      { word: '园', pinyin: 'yuán', vi: 'Khu vườn, công viên', zh: '公园', decompVi: '囗 (tường rào) + 元 (âm đọc)', decompZh: '囗(围墙) + 元(声旁)' },
      { word: '回', pinyin: 'huí', vi: 'Quay về', zh: '回家', decompVi: 'Hai vòng xoáy quay trở lại vị trí cũ', decompZh: '内外回环，意为返回' }
    ]
  }
];
