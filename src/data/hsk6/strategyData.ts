export interface BookComparisonRow {
  criterion: string;
  similarity?: string;
  book1Text?: string;
  book2Text?: string;
}

export interface OverlappingTopicPair {
  id: number;
  topic: string;
  b1Refs: string;
  b2Refs: string;
  sharedCoreZh: string;
  noteVi: string;
}

export interface Part1SubtypeRule {
  id: 'joke' | 'argument' | 'exposition' | 'newWord' | 'news';
  zhTitle: string;
  viTitle: string;
  countHint: string;
  clueInOptions: string;
  answerSpot: string;
  exampleZh: string;
  exampleVi: string;
  colorClass: string;
}

export interface Part1TrapRule {
  id: string;
  zhTitle: string;
  viTitle: string;
  howItTraps: string;
  exampleZh: string;
  exampleVi: string;
  counterMeasure: string;
}

export interface SignalWordGroup {
  id: string;
  zhTitle: string;
  viTitle: string;
  keywordsZh: string[];
  part1Tip: string;
  sampleSentenceZh: string;
  sampleSentenceVi: string;
}

export interface SprintTaskItem {
  id: string;
  day: 1 | 2 | 3;
  session: 'Sáng' | 'Chiều' | 'Tối';
  duration: string;
  title: string;
  detail: string;
  actionTab?: 'theory' | 'practice' | 'exam';
}

export const HSK6_BOOK_OVERVIEW = {
  b1: {
    titleZh: '新汉语水平考试精讲精练 HSK（六级）',
    titleVi: 'Tinh Giảng Tinh Luyện HSK 6',
    scope: '8 Đề mô phỏng (400 câu · 194 đơn vị)',
    highlight: 'Thiên về luyện đề tổng hợp sát chuẩn thi thật; nặng học thuật, khoa học – y tế – kinh tế vĩ mô.',
  },
  b2: {
    titleZh: '新汉语水平考试 HSK（六级）攻略·听力',
    titleVi: 'Tân HSK 6 Công Lược – Nghe',
    scope: 'Luyện kỹ năng từng dạng (193 câu) + 5 Đề mô phỏng (250 câu · tổng 225 đơn vị)',
    highlight: 'Phân rã rõ 5 dạng bài Phần 1, giàu truyện cười, thành ngữ/điển cố và phỏng vấn người nổi tiếng có thật.',
  },
  sharedVocabCount: 94,
  totalUniqueVocab: 2662,
  coreSelectedVocab: 500,
  totalTopicUnits: 419,
};

export const HSK6_BOOK_SIMILARITIES: BookComparisonRow[] = [
  {
    criterion: 'Cấu trúc đề chuẩn',
    similarity: 'Mỗi đề mô phỏng đều 50 câu / 3 phần: Phần 1 (C1–15: 15 đoạn ngắn), Phần 2 (C16–30: 3 bài phỏng vấn × 5 câu), Phần 3 (C31–50: 6–7 đoạn văn × 2–4 câu).',
  },
  {
    criterion: '5 dạng bài Phần 1',
    similarity: 'Đều xoay quanh: Thuyết minh (chiếm nhiều nhất, đặc biệt sức khỏe & khoa học), Nghị luận, Truyện cười/Tình huống, Giải thích từ mới/thành ngữ, và Tin tức/Số liệu.',
  },
  {
    criterion: '4 cơ chế bẫy đáp án',
    similarity: 'Đều dùng 4 kiểu bẫy: (1) Bẫy câu mở đầu (首句干扰), (2) Bẫy ghép chữ nửa vời (似是而非), (3) Tuyệt đối hóa & tráo phạm vi (只/必须/所有), (4) Đảo chủ thể hoặc đảo nhân quả.',
  },
  {
    criterion: 'Trục từ khóa tín hiệu',
    similarity: 'Đều xoay quanh 6 nhóm tín hiệu báo đáp án: Chuyển ngoặt (然而/其实/并非如此), Nhân quả (导致/从而), Định nghĩa (是指/被称为), Khái quát (可见/这说明), Điều kiện (只有……才) và Câu cuối lật ý.',
  },
  {
    criterion: '7 Đại chủ đề nghe',
    similarity: 'Phủ đủ 7 trục: Y tế–Sức khỏe; Khoa học–Tự nhiên; Kinh tế–Quản trị; Văn hóa–Ẩm thực; Xã hội–Giáo dục; Tâm lý–Triết lý–Ngụ ngôn; Truyện cười–Đời sống–Tin tức.',
  },
  {
    criterion: '94 từ vựng giao thoa',
    similarity: 'Lặp lại dày đặc ở cả 2 cuốn các từ lõi như 矿物质, 激励, 消耗, 吃亏, 概率, 保障, 栖息, 沮丧, 淘汰, 本能, 发酵, 骄傲, 狭窄, 热量, 紊乱, 灵魂, 猎物, 惊慌.',
  },
];

export const HSK6_BOOK_DIFFERENCES: BookComparisonRow[] = [
  {
    criterion: 'Mục tiêu & Cấu trúc sách',
    book1Text: 'Tập trung luyện đề trực diện (8 đề = 400 câu), phần Giải đề đặt ở cuối sách.',
    book2Text: 'Đi từ Chiến lược từng phần + Luyện tăng cường (193 câu) rồi mới vào 5 đề mô phỏng (250 câu).',
  },
  {
    criterion: 'Đặc trưng Phần 1 (Đoạn ngắn)',
    book1Text: 'Tỷ trọng Thuyết minh y khoa – sinh học – kinh tế & Nghị luận rất cao; ít truyện cười.',
    book2Text: 'Tách rõ 5 dạng; mật độ truyện cười (笑话) cực dày + nhiều thành ngữ & điển cố Trung Hoa (乐不思蜀, 滥竽充数, 亡羊补牢...).',
  },
  {
    criterion: 'Phần 2 (Phỏng vấn)',
    book1Text: 'Phần lớn là chuyên gia/nhân vật ẩn danh bàn về hiện tượng xã hội – kinh tế (doanh nghiệp gia đình, Starbucks, tộc Kiến, sắc chẩn...).',
    book2Text: 'Đa số phỏng vấn nhân vật có thật nổi tiếng: Mạc Ngôn, Châu Tinh Trì, Jack Ma, Lý Ngạn Hoành, Vương Gia Vệ, Dương Lệ Bình, Đặng Á Bình...',
  },
  {
    criterion: 'Phần 3 (Đoạn văn dài)',
    book1Text: 'Nặng khoa học – y sinh – lịch sử văn hóa & quản trị doanh nghiệp (nguyên lý thùng gỗ, định luật Parkinson, khảo sát 500 HR, gen nghiện rượu...).',
    book2Text: 'Thiên mạnh về truyện ngụ ngôn – triết lý sống – tâm lý vượt nghịch cảnh và bài học tư duy ngược chiều.',
  },
  {
    criterion: 'Hệ thống đáp án kèm theo',
    book1Text: 'Chủ yếu có transcript và bảng chữ cái đáp án A/B/C/D.',
    book2Text: 'Có đủ đề trắc nghiệm 4 lựa chọn A/B/C/D + đáp án + lời giải trích câu chốt và phân tích từng phương án bẫy.',
  },
];

export const HSK6_OVERLAPPING_TOPICS: OverlappingTopicPair[] = [
  {
    id: 1,
    topic: 'Cá mập săn mồi & giữ bình tĩnh (trùng gần như nguyên bản)',
    b1Refs: 'B1 · Đề 8 · C31–32',
    b2Refs: 'B2 · Đề 3 · C47–50',
    sharedCoreZh: '潜水衣 · 感应波 · 攻击性 · 猎物 · 逃生 · 浑身发抖',
    noteVi: 'Cá mập cảm nhận nhịp tim hoảng loạn; giữ bình tĩnh là cách thoát hiểm.',
  },
  {
    id: 2,
    topic: 'Kẹt tay vì tham lam không chịu buông (song hành mô-típ)',
    b1Refs: 'B1 · Đề 8 · C33–35 (Cậu bé & đồng xu)',
    b2Refs: 'B2 · Đề 5 · C34–37 (Con khỉ & anh đào)',
    sharedCoreZh: '卡住 · 舍不得放手 · 退一步海阔天空',
    noteVi: 'Thò tay vào bình/lọ hẹp, nắm chặt đồ nên rút không ra — bài học buông bỏ.',
  },
  {
    id: 3,
    topic: 'Khen nỗ lực vs khen thông minh ở trẻ nhỏ',
    b1Refs: 'B1 · Đề 7 · C10',
    b2Refs: 'B2 · P1 Tăng cường · C32',
    sharedCoreZh: '激励 · 努力过程 · 挫折 · 持久',
    noteVi: 'Khen quá trình nỗ lực giúp trẻ bền chí khi gặp khó; khen thông minh dễ làm trẻ nản.',
  },
  {
    id: 4,
    topic: 'Lễ nghi danh thiếp & giao tiếp lịch sự',
    b1Refs: 'B1 · Đề 3 · C41–43 & Đề 6 · C10',
    b2Refs: 'B2 · P1-TC40, P1-TC23 & P2 Chu Tư Mẫn',
    sharedCoreZh: '名片 · 礼仪 · 恭敬 · 正视 · 东张西望',
    noteVi: 'Nhận danh thiếp phải xem kỹ bằng 2 tay; nói chuyện cần nhìn thẳng người đối diện.',
  },
  {
    id: 5,
    topic: 'Nước khoáng & nguyên tắc uống nước đúng cách',
    b1Refs: 'B1 · Đề 3 · C3, Đề 7 · C9, Đề 8 · C1',
    b2Refs: 'B2 · P1-VD3, P1-LT3-1, Đề 5 · C15',
    sharedCoreZh: '矿物质 · 矿泉水 · 补充水分 · 因人而异',
    noteVi: 'Không đợi khát mới uống; uống nước tùy thể trạng (vận động viên, cao huyết áp...).',
  },
  {
    id: 6,
    topic: 'Sữa đậu nành & Đậu phụ Trung Hoa',
    b1Refs: 'B1 · Đề 2 · C11 & Đề 3 · C35–37',
    b2Refs: 'B2 · P1-TC24, Đề 2 · C7 & Đề 3 · C13',
    sharedCoreZh: '豆浆 · 豆腐 · 发酵 · 蛋白质 · 美容',
    noteVi: 'Đạm thực vật chất lượng cao, dễ tiêu hóa, làm đẹp và món đậu phụ thối truyền thống.',
  },
  {
    id: 7,
    topic: 'Văn hóa Trà, Ấm tử sa & Cách pha trà',
    b1Refs: 'B1 · Đề 6 · C1, Đề 8 · C4 & C47–50',
    b2Refs: 'B2 · P1-TC30 & Đề 4 · C10',
    sharedCoreZh: '紫砂壶 · 茶馆 · 喝早茶 · 氧化',
    noteVi: 'Từ lịch sử quán trà Ngụy–Tấn, ấm tử sa, trà sáng Quảng Đông đến tránh uống trà để qua đêm.',
  },
  {
    id: 8,
    topic: 'Giấc ngủ, đồng hồ sinh học & Giấc mơ',
    b1Refs: 'B1 · Đề 1-C10, Đề 4-C4/C7, Đề 5-C2, Đề 7-C2, Đề 8-C12',
    b2Refs: 'B2 · Đề 2 · C48–50',
    sharedCoreZh: '睡眠规律 · 紊乱 · 脑细胞 · 有梦睡眠',
    noteVi: 'Ngủ quá lâu hại tim; thức khuya rối loạn hormone; nằm mơ giúp bảo vệ tế bào não.',
  },
  {
    id: 9,
    topic: 'Lý Tiểu Long & Triết lý võ thuật Trung Hoa',
    b1Refs: 'B1 · Đề 3 · C21–25 & Đề 8 · C21–25',
    b2Refs: 'B2 · Đề 2 · C16–20 (Châu Tinh Trì) & C34–37 (Thái Cực Quyền)',
    sharedCoreZh: '截拳道 · 太极拳 · 偶像 · 创造力',
    noteVi: 'Xuất hiện ở cả 2 cuốn như biểu tượng trí tuệ vận động và bản sắc văn hóa.',
  },
  {
    id: 10,
    topic: 'Giáo dục con một & Sức chịu đựng thất bại',
    b1Refs: 'B1 · Đề 2-C26–30 & Đề 4-C12',
    b2Refs: 'B2 · P1-TC41 & P3-TC4–6',
    sharedCoreZh: '独生子女 · 承受能力 · 挫折 · 迁就',
    noteVi: 'Không chiều chuộng quá mức; cần tập khả năng chịu thua và giúp đỡ người khác từ nhỏ.',
  },
  {
    id: 11,
    topic: 'Yoga, Vận động & Giải tỏa căng thẳng/trầm cảm',
    b1Refs: 'B1 · Đề 5 · C21–25 & Đề 6 · C3',
    b2Refs: 'B2 · P1-TC7, P3-TC1–3 & P3-TC62–65',
    sharedCoreZh: '缓解压力 · 心态平和 · 血清素 · 舒缓',
    noteVi: 'Yoga phù hợp cả nam giới; vận động đạp xe giúp tiết hormone vui vẻ giảm trầm cảm.',
  },
  {
    id: 12,
    topic: 'Bảo vệ mắt (dùng máy tính & kính râm)',
    b1Refs: 'B1 · Đề 6 · C14',
    b2Refs: 'B2 · P1-TC4 & P3-TC56–58',
    sharedCoreZh: '眼球 · 干眼症 · 吃力 · 紫外线',
    noteVi: 'Chớp mắt/nghiêng màn hình, ăn vừng chín giảm khô mắt; kính râm quá tối hại mắt.',
  },
  {
    id: 13,
    topic: 'Phẫu thuật thẩm mỹ & Dưỡng da tự nhiên',
    b1Refs: 'B1 · Đề 5 · C14 & Đề 6 · C5',
    b2Refs: 'B2 · P1-LT3-3, TC12, Đề 2-C5, Đề 3-C5',
    sharedCoreZh: '人造美女 · 麻醉风险 · 润肤 · 过于频繁',
    noteVi: 'B1 cảnh báo rủi ro gây mê khi thẩm mỹ; B2 chia sẻ mẹo rửa mặt đúng cách, ăn hạnh nhân/cà chua.',
  },
  {
    id: 14,
    topic: 'Phỏng vấn tuyển dụng & Chuyển mình công sở',
    b1Refs: 'B1 · Đề 6 · C35–38 (Khảo sát 500 HR)',
    b2Refs: 'B2 · P1-LT3-5, Đề 4 · C5 & Đề 5 · C11',
    sharedCoreZh: '简历 · 求职信 · 应聘职位 · 团队协作',
    noteVi: 'Viết CV súc tích dưới 2 trang kèm thư xin việc; khảo sát thực tế tiêu chí nhà tuyển dụng.',
  },
  {
    id: 15,
    topic: 'Phá vỡ tư duy lối mòn & Góc nhìn tích cực',
    b1Refs: 'B1 · Đề 1-C2, Đề 2-C43–46, Đề 4-C39–41',
    b2Refs: 'B2 · Đề 1-C44–50, Đề 3-C34–36, Đề 4-C38–40, Đề 5-C38–40',
    sharedCoreZh: '思维定势 · 逆向思维 · 角度 · 沮丧',
    noteVi: 'Từ mở cửa sổ khác, bán lược cho nhà sư, định luật xe rác đến mở rộng tuýp kem 1mm, bán ô che nắng.',
  },
  {
    id: 16,
    topic: 'Tập tính động vật: Muỗi, Cá & Ngụ ngôn rừng xanh',
    b1Refs: 'B1 · Đề 2-C12, Đề 3-C11, Đề 4-C10, Đề 6-C15, Đề 7-C31–32',
    b2Refs: 'B2 · Đề 1-C12, Đề 3-C37–40, Đề 4-C3 & C13',
    sharedCoreZh: '本能 · 栖息 · 觅食 · 传播疾病',
    noteVi: 'Muỗi thích áo tối màu & mùi cơ thể; cá thông minh biết giao tiếp; sói mẹ khôn ngoan sinh tồn.',
  },
];

export const HSK6_PART1_SUBTYPES: Part1SubtypeRule[] = [
  {
    id: 'joke',
    zhTitle: '笑话或幽默故事类',
    viTitle: '1. Truyện cười / Tình huống hài (~3 câu/đề)',
    countHint: 'Rất dày trong Công Lược (B2)',
    clueInOptions: '4 đáp án là tình huống hoặc hành động đời thường cụ thể (nhà không có chó, ghế mới sơn, quên ô...).',
    answerSpot: 'Đáp án nằm ở CÂU CUỐI CÙNG (nơi bật ra "笑点" / cú lật). Không vội chọn theo bối cảnh câu 1!',
    exampleZh: '“这个椅子刚刷了油漆，我想看看你站起来会是什么样子。”',
    exampleVi: '“Ghế này vừa mới quét sơn xong, cháu muốn xem lúc chú đứng dậy trông sẽ ra sao.” -> Chốt D.',
    colorClass: 'border-amber-300 bg-amber-50/70 text-amber-900',
  },
  {
    id: 'argument',
    zhTitle: '议论文类短文',
    viTitle: '2. Nghị luận / Triết lý (~5 câu/đề)',
    countHint: 'Chiếm ~30% Phần 1 ở cả 2 sách',
    clueInOptions: '4 đáp án mang tính khuyên nhủ, đánh giá, đạo lý (công bằng rất quan trọng, nên khen nỗ lực...).',
    answerSpot: 'Nghe kỹ CÂU ĐẦU và CÂU CUỐI, bắt chữ chuyển ý/kết luận: 认为、但、其实、不是……而是……、因此、可见.',
    exampleZh: '机会并不是越多越好……但当你有很多机会时，你在很多时间里都在犹豫。',
    exampleVi: 'Cơ hội không phải càng nhiều càng tốt... mà càng nhiều càng khiến con người do dự.',
    colorClass: 'border-indigo-300 bg-indigo-50/70 text-indigo-900',
  },
  {
    id: 'exposition',
    zhTitle: '说明文类短文',
    viTitle: '3. Thuyết minh khoa học & sức khỏe (~4–5 câu/đề)',
    countHint: 'Tỷ trọng lớn nhất (>40%) trong Tinh Giảng (B1)',
    clueInOptions: '4 đáp án nói về công dụng thực phẩm, bệnh lý, cơ chế sinh học, phong tục (uống nước, vitamin A, đậu phụ...).',
    answerSpot: 'Cảnh giác câu 1 nêu QUAN NIỆM SAI phổ biến (`很多人认为`), đáp án nằm ngay sau `并不是 / 事实上 / 并非如此 / 但是`.',
    exampleZh: '很多人认为药酒就是保健酒，事实并非如此。',
    exampleVi: 'Nhiều người cho rằng rượu thuốc chính là rượu bổ, thực tế hoàn toàn không phải vậy.',
    colorClass: 'border-emerald-300 bg-emerald-50/70 text-emerald-900',
  },
  {
    id: 'newWord',
    zhTitle: '介绍新词或难词',
    viTitle: '4. Giải thích từ mới / Khái niệm / Thành ngữ (1–2 câu/đề)',
    countHint: 'Dạng bắt buộc xuất hiện trong mọi đề',
    clueInOptions: '4 đáp án lặp lại cùng một khái niệm/thành ngữ trong ngoặc kép (“春运”、 “黑客”、 “乐不思蜀”...).',
    answerSpot: 'Nằm ngay ở câu định nghĩa đầu hoặc cuối đoạn, đi sau `是指`、`意思是`、`被称为`、`就是`、`即`.',
    exampleZh: '“春运”的“春”是指春节，“运”是指运输……',
    exampleVi: 'Chữ "Xuân" trong Xuân vận chỉ Tết Nguyên đán, chữ "Vận" chỉ vận chuyển.',
    colorClass: 'border-purple-300 bg-purple-50/70 text-purple-900',
  },
  {
    id: 'news',
    zhTitle: '新闻报道类',
    viTitle: '5. Bản tin thời sự & số liệu (~1–2 câu/đề)',
    countHint: 'Ngắn gọn nhưng dễ bẫy số liệu',
    clueInOptions: '4 đáp án có mốc ngày giờ, nhiệt độ, tỷ lệ %, địa danh, sự kiện (tuyết ngừng rơi, giảm 6–7 độ, giá nhà...).',
    answerSpot: 'CÂU ĐẦU TIÊN khái quát toàn bộ tin; tốc ký nhanh con số & cẩn thận bẫy đổi địa điểm/đơn vị.',
    exampleZh: '沈阳持续一夜的皑皑大雪已于今天上午九时左右停止。',
    exampleVi: 'Trận tuyết lớn suốt đêm ở Thẩm Dương đã ngừng vào khoảng 9h sáng nay.',
    colorClass: 'border-sky-300 bg-sky-50/70 text-sky-900',
  },
];

export const HSK6_PART1_TRAPS: Part1TrapRule[] = [
  {
    id: 'trap-1',
    zhTitle: '首句干扰陷阱',
    viTitle: '1. Bẫy câu mở đầu (Chọn ngay cái vừa nghe ở giây đầu)',
    howItTraps: 'Đoạn văn cố tình đưa một định kiến phổ biến hoặc bối cảnh đánh lạc hướng ở câu 1 rồi lật kèo ở câu 2 hoặc câu cuối.',
    exampleZh: '太阳镜颜色越深越护眼这种观点是错误的。',
    exampleVi: 'Quan điểm "kính râm càng tối màu càng bảo vệ mắt" là SAI lầm -> Đáp án sai hay lặp lại vế đầu.',
    counterMeasure: 'Hễ nghe `很多人认为 / 传统观点 / 民间有……的说法`, lập tức đợi chữ `但 / 事实上 / 并非如此` mới chốt.',
  },
  {
    id: 'trap-2',
    zhTitle: '似是而非陷阱',
    viTitle: '2. Bẫy ghép chữ nghe quen tai (Đúng từ nhưng sai quan hệ)',
    howItTraps: 'Đáp án nhiễu nhặt đúng 2–3 danh từ có xuất hiện trong băng rồi ghép thành một nhận định nghe rất xuôi tai.',
    exampleZh: 'Bài có "小孩" và "椅子" -> Bẫy ghi "小孩想坐那个椅子" (thực tế: ghế mới sơn).',
    exampleVi: 'Nghe thấy trẻ con và cái ghế không có nghĩa là đứa trẻ muốn ngồi ghế.',
    counterMeasure: 'Kiểm tra cả ĐỘNG TỪ và LOGIC hành động chứ không khoanh theo từ vựng rời rạc.',
  },
  {
    id: 'trap-3',
    zhTitle: '绝对化与偷换范围',
    viTitle: '3. Bẫy tuyệt đối hóa & đánh tráo phạm vi',
    howItTraps: 'Chèn `只、必须、所有、最、一定` vào phương án hoặc phóng đại bộ phận thành toàn bộ (1 điểm đăng ký xe -> cả thành phố; 40 di sản TQ -> thế giới).',
    exampleZh: '“东方城的上牌点日均500多辆” ≠ “南京市日均上车牌500多辆”。',
    exampleVi: 'Số liệu của một điểm đăng ký xe không phải của toàn thành phố Nam Kinh.',
    counterMeasure: 'Liếc thấy `只 / 必须 / 所有 / 最 / 绝对` trong A/B/C/D -> nghi ngờ ngay 80% là phương án nhiễu.',
  },
  {
    id: 'trap-4',
    zhTitle: '主客颠倒与因果倒置',
    viTitle: '4. Bẫy đảo chủ thể & đảo ngược nhân quả',
    howItTraps: 'Đoạn văn so sánh 2 đối tượng A và B (`前者……后者……`, `而`) hoặc A gây ra B, đáp án đổi ngược vị trí cho nhau.',
    exampleZh: '药酒治疗疾病，保健酒没有治疗作用；高热泉水兴奋神经，低热泉水抑制神经。',
    exampleVi: 'Đảo ngược công dụng giữa rượu thuốc và rượu bổ, hoặc giữa người thắng và kẻ thua.',
    counterMeasure: 'Khi nghe so sánh 2 đối tượng, ghi ký hiệu nhanh `A+ / B-` vào nháp để không bị lộn chiều.',
  },
];

export const HSK6_SIGNAL_GROUPS: SignalWordGroup[] = [
  {
    id: 'sig-1',
    zhTitle: '转折与反驳（重要程度 ★★★★★）',
    viTitle: 'Nhóm 1: Chuyển ngoặt & Bác bỏ (Quan trọng nhất Phần 1)',
    keywordsZh: ['但是 / 可是 / 然而 / 却', '其实 / 事实上 / 并非如此', '……是错误的 / 毫无根据', '并不是……而是……', '虽然 / 尽管 / 诚然……但……', '人们原以为……其实……'],
    part1Tip: '90% câu thuyết minh sức khỏe & nghị luận giấu đáp án NGAY SAU các từ này (câu 2 hoặc câu cuối).',
    sampleSentenceZh: '很多人认为药酒就是保健酒，事实并非如此。',
    sampleSentenceVi: 'Nhiều người tưởng rượu thuốc là rượu bổ, thực tế không phải vậy.',
  },
  {
    id: 'sig-2',
    zhTitle: '因果与目的',
    viTitle: 'Nhóm 2: Nguyên nhân – Kết quả & Mục đích',
    keywordsZh: ['因为 / 由于 / 之所以……是因为', '这跟……有很大关系', '因此 / 所以 / 结果就是', '导致 / 致使 / 从而 / 使得', '其目的在于 / 为了…… / 以便'],
    part1Tip: 'Chốt lý do xảy ra sự việc; đề phòng bẫy đảo chiều Nguyên nhân ↔ Kết quả.',
    sampleSentenceZh: '全球生态失衡是诱发癌症的重要原因。',
    sampleSentenceVi: 'Mất cân bằng sinh thái toàn cầu là nguyên nhân quan trọng gây ung thư.',
  },
  {
    id: 'sig-3',
    zhTitle: '新词与难词定义',
    viTitle: 'Nhóm 3: Định nghĩa từ mới, khái niệm & thành ngữ (Dạng 4)',
    keywordsZh: ['……的意思是', '……是指 / 就是指', '所谓……', '……，即……', '被称为 / 叫做 / 又叫', '比喻……'],
    part1Tip: 'Nghe thấy là bắt ngay câu định nghĩa kế tiếp — gần như nằm ở câu đầu hoặc câu cuối đoạn.',
    sampleSentenceZh: '一日三餐经常胡乱吃吃。如今，这样的人被称为“两餐半人”。',
    sampleSentenceVi: 'Ba bữa thường ăn qua loa. Nay những người như vậy được gọi là "người hai bữa rưỡi".',
  },
  {
    id: 'sig-4',
    zhTitle: '概括与结论',
    viTitle: 'Nhóm 4: Khái quát, Kết luận & Luận điểm chuyên gia',
    keywordsZh: ['总而言之 / 总之 / 可见', '这说明 / 因此可以说', '毫无疑问 / 归根结底', '专家指出 / 研究表明 / 实验证明', '关键在于 / 不可一概而论'],
    part1Tip: 'Xuất hiện ở cuối đoạn Nghị luận hoặc Thuyết minh thí nghiệm — tóm gọn đúng nội dung đáp án đúng.',
    sampleSentenceZh: '这说明，视情况而定，不可一概而论。',
    sampleSentenceVi: 'Điều này cho thấy cần tùy tình huống mà xét, không thể vơ đũa cả nắm.',
  },
  {
    id: 'sig-5',
    zhTitle: '强调、条件与范围限制',
    viTitle: 'Nhóm 5: Điều kiện cần, Nhấn mạnh & Giới hạn phạm vi',
    keywordsZh: ['只有……才…… / 只要……就……', '必须 / 一定要 / 切忌 / 不宜', '特别是 / 尤其是 / 不仅……而且', '唯一 / 适度 / 并不意味着', '除了……外 / 大部分 / 一小部分'],
    part1Tip: 'Bẫy đề hay xóa các từ giới hạn (`适度`, `只有`, `并不`) để biến thành câu sai tuyệt đối.',
    sampleSentenceZh: '最大限度的储蓄增长率绝不是最优的，只有适度的才容易带来较大增长。',
    sampleSentenceVi: 'Tiết kiệm tối đa tuyệt đối không tối ưu; chỉ mức độ vừa phải mới thúc đẩy tăng trưởng tốt.',
  },
  {
    id: 'sig-6',
    zhTitle: '笑点转折与新闻数据',
    viTitle: 'Nhóm 6: Tín hiệu lật mở Truyện cười & Bản tin Số liệu',
    keywordsZh: ['见状 / 笑着说 / 答道 / 大叫道', '突然 / 不料 / 原来 / 居然', '本报讯 / 据统计 / 据估计', '截至 / 历时 / 占……% / 增加了……倍'],
    part1Tip: 'Truyện cười: đợi động từ dẫn thoại ở câu cuối (`笑着说 / 答道`). Tin tức: tập trung cao độ câu đầu + ghi nhanh con số.',
    sampleSentenceZh: '他笑着说：“因为班上考试出榜，总是把我放在最后。”',
    sampleSentenceVi: 'Nó cười bảo: "Vì lúc lớp yết bảng điểm thi, bao giờ tên con cũng đứng bét."',
  },
];

export const HSK6_SPRINT_SCHEDULE: SprintTaskItem[] = [
  {
    id: 'd1-sang',
    day: 1,
    session: 'Sáng',
    duration: '60–90 phút',
    title: 'Nắm 6 nhóm Tín hiệu & Học 120 từ Giao thoa 2 cuốn',
    detail: 'Đọc bảng 6 nhóm Từ khóa Tín hiệu, rồi mở mục Từ vựng -> Ngày 1 (120 từ lặp lại ở cả 2 sách) để thuộc lòng mặt chữ & âm đọc.',
    actionTab: 'theory',
  },
  {
    id: 'd1-chieu',
    day: 1,
    session: 'Chiều',
    duration: '60–90 phút',
    title: 'Cày 3 chủ đề "vua" Phần 1 (Y tế · Khoa học · Tâm lý)',
    detail: 'Vào mục Từ vựng -> Ngày 2, lọc riêng 3 chủ đề xuất hiện dày đặc nhất. Dùng chế độ Che nghĩa + bấm Nghe phát âm để lọc ra từ hay quên.',
    actionTab: 'practice',
  },
  {
    id: 'd1-toi',
    day: 1,
    session: 'Tối',
    duration: '45 phút',
    title: 'Luyện mắt 3 giây phân loại đề & tránh 4 bẫy Phần 1',
    detail: 'Vào tab Luyện Phần 1, tập liếc 4 đáp án A/B/C/D đoán ngay 1 trong 5 dạng đề trước khi bấm Nghe đoạn ngắn.',
    actionTab: 'exam',
  },
  {
    id: 'd2-sang',
    day: 2,
    session: 'Sáng',
    duration: '60–90 phút',
    title: 'Phủ nốt 4 chủ đề còn lại (Kinh tế · Văn hóa · Xã hội · Thời sự)',
    detail: 'Hoàn tất 4 nhóm chủ đề còn lại trong phần Từ vựng Ngày 2, đánh dấu sao mọi từ chưa nhớ ngay trong 2 giây.',
    actionTab: 'practice',
  },
  {
    id: 'd2-chieu',
    day: 2,
    session: 'Chiều',
    duration: '60 phút',
    title: 'Diệt gọn 45 Từ mới Dạng 4 & 75 Thành ngữ 4 chữ',
    detail: 'Vào mục Từ vựng -> Ngày 3 và mục So sánh -> 20 chủ đề trùng lặp giữa 2 cuốn để nắm trọn điển cố, thuật ngữ mới và ngụ ngôn hay thi lại.',
    actionTab: 'practice',
  },
  {
    id: 'd2-toi',
    day: 2,
    session: 'Tối',
    duration: '45 phút',
    title: 'Thực chiến 20–30 câu Phần 1 bằng giọng đọc + tốc độ thi',
    detail: 'Làm trọn 1 lượt chế độ Nghe thử Phần 1, rèn phản xạ bắt từ khóa chuyển ngoặt ở câu 2 và câu thoại chốt ở câu cuối.',
    actionTab: 'exam',
  },
  {
    id: 'd3-sang',
    day: 3,
    session: 'Sáng',
    duration: '60 phút',
    title: 'Tổng duyệt nhóm "Từ cần ôn lại" bằng Flashcard & Quiz nhanh',
    detail: 'Mở bộ lọc "Chỉ từ đã đánh dấu khó" trong mục Từ vựng, dùng chế độ Flashcard lật thẻ + Trắc nghiệm phản xạ nghĩa cho tới khi sạch sổ đỏ.',
    actionTab: 'practice',
  },
  {
    id: 'd3-chieu',
    day: 3,
    session: 'Chiều',
    duration: '50 phút',
    title: 'Giữ nhịp tai thực chiến & Kỷ luật bỏ câu trượt',
    detail: 'Làm lại các câu sai trong Sổ tay lỗi sai Phần 1; nhớ nguyên tắc phòng thi: trượt 1 câu phải bỏ ngay để nhìn 4 đáp án câu kế tiếp.',
    actionTab: 'exam',
  },
  {
    id: 'd3-toi',
    day: 3,
    session: 'Tối',
    duration: '20 phút',
    title: 'Đọc nhẩm 6 Tín hiệu & 4 Bẫy rồi nghỉ ngơi sớm',
    detail: 'Không nhồi từ lạ mới sát giờ thi; rà nhanh bảng 6 tín hiệu để giữ đầu óc minh mẫn vào phòng thi sáng hôm sau.',
    actionTab: 'theory',
  },
];
