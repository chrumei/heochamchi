import { Writing2MCQuestion } from '../../types/writing2';

export const SENTENCE_ORDER_QUESTIONS: Writing2MCQuestion[] = [
  // ==================== BÀI 1 (Verbatim from ĐÁP ÁN LIÊN CÂU THÀNH ĐOẠN 1-10 ÔN CUỐI) ====================
  {
    id: 'w2-ord-1-1',
    lesson: 1,
    category: 'sentence_order',
    sourceRef: '连句成段 Ôn cuối Bài 1 · (1)',
    prompt: {
      zh: '请将下列句子排列成通顺的段落（个人所得税）：\nA. 并在扣除后支付给税务机关汇入国家预算的金额\nB. 对于还要抚养家属的纳税人，也可按规定享受税收减免\nC. 个人所得税是必须从纳税人的工资和其他收入的一部分中扣除\nD. 现行个人所得税不适用于低于规定纳税水平的低收入者',
      pinyin: 'Qǐng jiāng xiàliè jùzi páiliè chéng tōngshùn de duànluò.',
      vi: 'Sắp xếp các câu sau thành đoạn văn hoàn chỉnh (Thuế thu nhập cá nhân).',
    },
    options: [
      { key: 'A', text: { zh: 'C — A — D — B', pinyin: '', vi: 'C — A — D — B' } },
      { key: 'B', text: { zh: 'C — D — A — B', pinyin: '', vi: 'C — D — A — B' } },
      { key: 'C', text: { zh: 'D — C — A — B', pinyin: '', vi: 'D — C — A — B' } },
      { key: 'D', text: { zh: 'A — C — D — B', pinyin: '', vi: 'A — C — D — B' } },
    ],
    answer: 'A',
    explanation: {
      zh: '正确顺序：个人所得税(C) → 并在扣除后(A) → 现行个人所得税(D) → 对于还要抚养家属(B)。',
      pinyin: 'Zhèngquè shùnxù: C - A - D - B.',
      vi: 'Thứ tự đúng: C → A → D → B.',
    },
    orderDetails: {
      sentences: [
        { text: '个人所得税是必须从纳税人的工资和其他收入的一部分中扣除', vi: 'Thuế thu nhập cá nhân là khoản bắt buộc phải khấu trừ từ một phần tiền lương và các khoản thu nhập khác của người nộp thuế.' },
        { text: '并在扣除后支付给税务机关汇入国家预算的金额', vi: 'Và sau khi khấu trừ thì thanh toán cho cơ quan thuế số tiền đó để nộp vào ngân sách nhà nước.' },
        { text: '现行个人所得税不适用于低于规定纳税水平的低收入者', vi: 'Thuế thu nhập cá nhân hiện hành không áp dụng đối với những người có thu nhập thấp dưới mức quy định nộp thuế.' },
        { text: '对于还要抚养家属的纳税人, 也可按规定享受税收减免', vi: 'Đối với người nộp thuế còn phải nuôi dưỡng người phụ thuộc, cũng có thể được hưởng giảm trừ thuế theo quy định.' },
      ],
      keywordChain: '个人所得税 -> 并在 -> 现行 -> 对于',
      storyTip: 'Đưa ra khái niệm Thuế TNCN (个人所得税) -> Và sau khi (并在) trừ xong đem nộp -> Quy định Hiện hành (现行) tha cho người nghèo -> Đối với (对于) người nuôi cả nhà thì được giảm trừ.',
    },
  },
  {
    id: 'w2-ord-1-2',
    lesson: 1,
    category: 'sentence_order',
    sourceRef: '连句成段 Ôn cuối Bài 1 · (2)',
    prompt: {
      zh: '请将下列句子排列成通顺的段落（日本大米价格）：\nA. 而到了6月份，同比涨幅降至100.2%\nB. 5月份，日本大米价格同比上涨101.7%，创下半个多世纪以来的最大涨幅\nC. 根据通胀报告，日本的大米价格几乎比去年翻了一倍，导致饭团价格飙升了19%，寿司店的寿司价格上涨了6.5%\nD. 不过，目前日本大米价格已有所缓和',
      pinyin: 'Qǐng jiāng xiàliè jùzi páiliè chéng tōngshùn de duànluò.',
      vi: 'Sắp xếp các câu sau thành đoạn văn hoàn chỉnh (Giá gạo Nhật Bản).',
    },
    options: [
      { key: 'A', text: { zh: 'B — C — A — D', pinyin: '', vi: 'B — C — A — D' } },
      { key: 'B', text: { zh: 'C — B — A — D', pinyin: '', vi: 'C — B — A — D' } },
      { key: 'C', text: { zh: 'C — A — B — D', pinyin: '', vi: 'C — A — B — D' } },
      { key: 'D', text: { zh: 'D — C — B — A', pinyin: '', vi: 'D — C — B — A' } },
    ],
    answer: 'B',
    explanation: {
      zh: '正确顺序：根据通胀报告(C) → 5月份(B) → 而到了6月份(A) → 不过，目前(D)。',
      pinyin: 'Zhèngquè shùnxù: C - B - A - D.',
      vi: 'Thứ tự đúng: C → B → A → D.',
    },
    orderDetails: {
      sentences: [
        { text: '根据通胀报告, 日本的大米价格几乎比去年翻了一倍, 导致饭团价格飙升了19%, 寿司店的寿司价格上涨了6.5%', vi: 'Căn cứ theo báo cáo lạm phát, giá gạo của Nhật Bản gần như tăng gấp đôi so với năm ngoái, khiến giá cơm nắm tăng vọt 19%, giá sushi tại các quán sushi tăng 6.5%.' },
        { text: '5月份, 日本大米价格同比上涨101.7%, 创下半个多世纪以来的最大涨幅', vi: 'Vào tháng 5, giá gạo Nhật Bản tăng 101.7% so với cùng kỳ năm ngoái, lập mức tăng kỷ lục lớn nhất trong hơn nửa thế kỷ qua.' },
        { text: '而到了6月份, 同比涨幅降至100.2%', vi: 'Nhưng đến tháng 6, mức tăng so với cùng kỳ đã hạ nhiệt xuống còn 100.2%.' },
        { text: '不过, 目前日本大米价格已有所缓和', vi: 'Tuy nhiên, hiện tại giá gạo của Nhật Bản đã có phần dịu bớt.' },
      ],
      keywordChain: '根据 -> 5月份 -> 而到了 -> 不过',
      storyTip: 'Căn cứ theo (根据) báo cáo tăng gấp đôi -> Đỉnh điểm rơi vào Tháng 5 (5月份) -> Nhưng đến (而到了) tháng 6 thì giảm nhẹ -> Tuy nhiên (不过) hiện tại đã êm đềm trở lại.',
    },
  },
  {
    id: 'w2-ord-1-3',
    lesson: 1,
    category: 'sentence_order',
    sourceRef: '连句成段 Ôn cuối Bài 1 · (3)',
    prompt: {
      zh: '请将下列句子排列成通顺的段落（逆城市化）：\nA. 他们不再一味追求位于城市核心区域的住所\nB. 在一些大城市面临人口压力、空气污染、基础设施过载以及生活节奏压抑的背景下\nC. 而是转向环境更宜居、空气质量更好、节奏相对缓慢的城市边缘或周边地区，甚至选择“逆城市化”迁居至二线城市或乡村生态社区\nD. 一部分拥有强大经济实力的人群正在悄然搬离这些“高密度城市”',
      pinyin: 'Qǐng jiāng xiàliè jùzi páiliè chéng tōngshùn de duànluò.',
      vi: 'Sắp xếp các câu sau thành đoạn văn hoàn chỉnh (Đô thị hóa ngược).',
    },
    options: [
      { key: 'A', text: { zh: 'B — D — A — C', pinyin: '', vi: 'B — D — A — C' } },
      { key: 'B', text: { zh: 'D — B — A — C', pinyin: '', vi: 'D — B — A — C' } },
      { key: 'C', text: { zh: 'B — A — D — C', pinyin: '', vi: 'B — A — D — C' } },
      { key: 'D', text: { zh: 'A — C — B — D', pinyin: '', vi: 'A — C — B — D' } },
    ],
    answer: 'A',
    explanation: {
      zh: '正确顺序：在一些大城市……背景下(B) → 一部分……搬离(D) → 他们不再……(A) → 而是转向……(C)。',
      pinyin: 'Zhèngquè shùnxù: B - D - A - C.',
      vi: 'Thứ tự đúng: B → D → A → C.',
    },
    orderDetails: {
      sentences: [
        { text: '在一些大城市面临人口压力、空气污染、基础设施过载以及生活节奏压抑的背景下', vi: 'Tại một số thành phố lớn trong bối cảnh đang đối mặt với áp lực dân số, ô nhiễm không khí, cơ sở hạ tầng quá tải và nhịp sống ngột ngạt.' },
        { text: '一部分拥有强大经济实力的人群正在悄然搬离这些“高密度城市”', vi: 'Một bộ phận nhóm người có tiềm lực kinh tế mạnh đang âm thầm dọn khỏi những "thành phố mật độ cao" này.' },
        { text: '他们不再一味追求位于城市核心区域的住所', vi: 'Họ không còn mù quáng theo đuổi những nơi cư trú nằm ở khu vực lõi trung tâm thành phố nữa.' },
        { text: '而是转向环境更宜居、空气质量更好、节奏相对缓慢的城市边缘或周边地区, 甚至选择“逆城市化”迁居至二线城市或乡村生态社区', vi: 'Mà là chuyển hướng đến vùng ven hoặc khu vực lân cận thành phố có môi trường sống đáng sống hơn, không khí trong lành hơn, nhịp sống tương đối chậm rãi, thậm chí lựa chọn "đô thị hóa ngược" để dời về các thành phố cấp hai hoặc cộng đồng sinh thái nông thôn.' },
      ],
      keywordChain: '在一些 -> 一部分 -> 他们不再 -> 而是',
      storyTip: 'Tại một số (在一些) thành phố ngột ngạt -> Có Một bộ phận (一部分) đại gia bỏ đi -> Họ không còn (他们不再) chuộng trung tâm -> Mà là (而是) chuyển về ngoại ô, làng quê.',
    },
  },

  // ==================== BÀI 2 ====================
  {
    id: 'w2-ord-2-1',
    lesson: 2,
    category: 'sentence_order',
    sourceRef: '连句成段 Ôn cuối Bài 2 · (1)',
    prompt: {
      zh: '请将下列句子排列成通顺的段落（奶茶询盘）：\nA. 我们从网上搜索得知贵公司是各种奶茶的大型出口商\nB. 如有，请报成本、运费及保险费在内的CIF价格，并请寄送各一份样品\nC. 我们正在寻找一位货源供应商作为我们的长期合作伙伴。特此致函询问贵公司目前是否有香浓原味奶茶和红豆奶茶供应\nD. 我们在胡志明市是一家饮料的大经销商。奶茶是本地年轻人喜爱的饮料之一，市场前景广阔',
      pinyin: 'Qǐng jiāng xiàliè jùzi páiliè chéng tōngshùn de duànluò.',
      vi: 'Sắp xếp các câu sau thành đoạn văn hoàn chỉnh (Hỏi mua Trà sữa).',
    },
    options: [
      { key: 'A', text: { zh: 'A — C — D — B', pinyin: '', vi: 'A — C — D — B' } },
      { key: 'B', text: { zh: 'D — A — C — B', pinyin: '', vi: 'D — A — C — B' } },
      { key: 'C', text: { zh: 'A — D — C — B', pinyin: '', vi: 'A — D — C — B' } },
      { key: 'D', text: { zh: 'A — D — B — C', pinyin: '', vi: 'A — D — B — C' } },
    ],
    answer: 'C',
    explanation: {
      zh: '正确顺序：信息来源(A) → 我方简介(D) → 寻找供应商并询盘(C) → 如有，请报CIF价及寄样(B)。',
      pinyin: 'Zhèngquè shùnxù: A - D - C - B.',
      vi: 'Thứ tự đúng: A → D → C → B.',
    },
    orderDetails: {
      sentences: [
        { text: '我们从网上搜索得知贵公司是各种奶茶的大型出口商', vi: 'Chúng tôi từ trên mạng tìm kiếm được biết quý công ty là nhà xuất khẩu quy mô lớn các loại trà sữa.' },
        { text: '我们在胡志明市是一家饮料的大经销商。奶茶是本地年轻人喜爱的饮料之一, 市场前景广阔', vi: 'Chúng tôi ở TP. Hồ Chí Minh là một nhà phân phối lớn về đồ uống. Trà sữa là một trong những loại thức uống được giới trẻ địa phương ưa chuộng, triển vọng thị trường rất rộng mở.' },
        { text: '我们正在寻找一位货源供应商作为我们的长期合作伙伴。特此致函询问贵公司目前是否有香浓原味奶茶和红豆奶茶供应', vi: 'Chúng tôi đang tìm kiếm một nhà cung cấp nguồn hàng làm đối tác hợp tác lâu dài. Nay đặc biệt gửi thư này để hỏi thăm hiện tại quý công ty có cung ứng trà sữa vị nguyên bản thơm béo và trà sữa đậu đỏ hay không.' },
        { text: '如有, 请报成本、运费及保险费在内的CIF价格, 并请寄送各一份样品', vi: 'Nếu có, xin vui lòng báo giá CIF (đã bao gồm giá thành, cước vận chuyển và phí bảo hiểm), đồng thời gửi cho chúng tôi mỗi loại một phần hàng mẫu.' },
      ],
      keywordChain: '我们从网上 -> 我们在 -> 我们正在 -> 如有',
      storyTip: 'Lên mạng tìm (我们从网上) -> Khoe vị thế Ở HCM (我们在) -> Nói rõ Đang tìm nguồn (我们正在) -> Chốt hạ Nếu có hàng (如有) thì báo giá và gửi mẫu.',
    },
  },
  {
    id: 'w2-ord-2-2',
    lesson: 2,
    category: 'sentence_order',
    sourceRef: '连句成段 Ôn cuối Bài 2 · (2)',
    prompt: {
      zh: '请将下列句子排列成通顺的段落（菊花枸杞茶与薄荷茶）：\nA. 仔细阅读贵公司的商品目录后，我们对菊花枸杞茶和薄荷茶两种商品颇感兴趣\nB. 我们也希望能与贵公司建立业务关系\nC. 特请贵方按以下条件报盘\nD. 贵公司9月10日来函收悉，非常感谢贵公司对我们公司的信任',
      pinyin: 'Qǐng jiāng xiàliè jùzi páiliè chéng tōngshùn de duànluò.',
      vi: 'Sắp xếp các câu sau thành đoạn văn hoàn chỉnh (Trà hoa cúc & Bạc hà).',
    },
    options: [
      { key: 'A', text: { zh: 'D — B — A — C', pinyin: '', vi: 'D — B — A — C' } },
      { key: 'B', text: { zh: 'D — A — B — C', pinyin: '', vi: 'D — A — B — C' } },
      { key: 'C', text: { zh: 'B — D — A — C', pinyin: '', vi: 'B — D — A — C' } },
      { key: 'D', text: { zh: 'A — D — B — C', pinyin: '', vi: 'A — D — B — C' } },
    ],
    answer: 'A',
    explanation: {
      zh: '正确顺序：来函收悉并致谢(D) → 希望建立关系(B) → 对商品颇感兴趣(A) → 特请按以下条件报盘(C)。',
      pinyin: 'Zhèngquè shùnxù: D - B - A - C.',
      vi: 'Thứ tự đúng: D → B → A → C.',
    },
    orderDetails: {
      sentences: [
        { text: '贵公司9月10日来函收悉, 非常感谢贵公司对我们公司的信任', vi: 'Đã nhận được thư gửi đến ngày 10 tháng 9 của quý công ty, vô cùng cảm ơn sự tin tưởng của quý công ty dành cho công ty chúng tôi.' },
        { text: '我们也希望能与贵公司建立业务关系', vi: 'Chúng tôi cũng hy vọng có thể thiết lập quan hệ nghiệp vụ kinh doanh với quý công ty.' },
        { text: '仔细阅读贵公司的商品目录后, 我们对菊花枸杞茶和薄荷茶两种商品颇感兴趣', vi: 'Sau khi đọc kỹ danh mục hàng hóa của quý công ty, chúng tôi cảm thấy khá hứng thú đối với hai mặt hàng là trà hoa cúc kỷ tử và trà bạc hà.' },
        { text: '特请贵方按以下条件报盘', vi: 'Đặc biệt đề nghị quý bên đưa ra báo giá theo các điều kiện dưới đây.' },
      ],
      keywordChain: '贵公司 -> 我们也 -> 仔细阅读 -> 特请',
      storyTip: 'Nhận thư của Quý công ty (贵公司) -> Bày tỏ Chúng tôi cũng (我们也) muốn hợp tác -> Sau khi Đọc kỹ (仔细阅读) catalog -> Đặc biệt yêu cầu (特请) đưa ra báo giá.',
    },
  },
  {
    id: 'w2-ord-2-3',
    lesson: 2,
    category: 'sentence_order',
    sourceRef: '连句成段 Ôn cuối Bài 2 · (3)',
    prompt: {
      zh: '请将下列句子排列成通顺的段落（养生茶）：\nA. 我方对贵方在国际贸易展上的陈列产品深感兴趣\nB. 并请寄送标明价格的各种样品\nC. 恰巧我公司正考虑进口一批养生茶进行试销\nD. 盼望早日收到贵方最优惠实盘\nE. 如贵方商品品质优良、价格有竞争力，我方将考虑大量订货\nF. 因此，特去函询问该产品的规格、品种、包装、价格等详细情况',
      pinyin: 'Qǐng jiāng xiàliè jùzi páiliè chéng tōngshùn de duànluò.',
      vi: 'Sắp xếp các câu sau thành đoạn văn hoàn chỉnh (Trà dưỡng sinh).',
    },
    options: [
      { key: 'A', text: { zh: 'A — C — F — B — E — D', pinyin: '', vi: 'A — C — F — B — E — D' } },
      { key: 'B', text: { zh: 'A — F — C — B — E — D', pinyin: '', vi: 'A — F — C — B — E — D' } },
      { key: 'C', text: { zh: 'C — A — F — B — D — E', pinyin: '', vi: 'C — A — F — B — D — E' } },
      { key: 'D', text: { zh: 'A — C — B — F — E — D', pinyin: '', vi: 'A — C — B — F — E — D' } },
    ],
    answer: 'A',
    explanation: {
      zh: '正确顺序：A → C → F → B → E → D。',
      pinyin: 'Zhèngquè shùnxù: A - C - F - B - E - D.',
      vi: 'Thứ tự đúng: A → C → F → B → E → D.',
    },
    orderDetails: {
      sentences: [
        { text: '我方对贵方在国际贸易展上的陈列产品深感兴趣', vi: 'Bên tôi đối với các sản phẩm trưng bày của quý bên tại triển lãm thương mại quốc tế cảm thấy vô cùng hứng thú.' },
        { text: '恰巧我公司正考虑进口一批养生茶进行试销', vi: 'Vừa hay công ty chúng tôi đang cân nhắc nhập khẩu một lô trà dưỡng sinh để tiến hành bán thử nghiệm.' },
        { text: '因此, 特去函询问该产品的规格、品种、包装、价格等详细情况', vi: 'Vì thế, đặc biệt gửi thư này để hỏi thăm tình hình chi tiết về quy cách, chủng loại, bao bì đóng gói, giá cả của sản phẩm đó.' },
        { text: '并请寄送标明价格的各种样品', vi: 'Đồng thời nhờ gửi cho chúng tôi các loại mẫu mã có ghi chú rõ ràng giá cả.' },
        { text: '如贵方商品品质优良、价格有竞争力, 我方将考虑大量订货', vi: 'Nếu như hàng hóa của quý bên chất lượng tốt, giá cả có tính cạnh tranh, bên tôi sẽ cân nhắc đặt mua số lượng lớn.' },
        { text: '盼望早日收到贵方最优惠实盘', vi: 'Mong mỏi sớm nhận được báo giá chắc chắn (thực bàn) ưu đãi nhất từ quý bên.' },
      ],
      keywordChain: '我方对 -> 恰巧 -> 因此 -> 并请 -> 如贵方 -> 盼望',
      storyTip: 'Ấn tượng hội chợ (我方对) -> Vừa hay (恰巧) cần bán thử -> Vì thế (因此) viết thư hỏi -> Đồng thời nhờ (并请) gửi mẫu -> Nếu bạn (如贵方) ngon tôi mua lớn -> Mong mỏi (盼望) tin tốt lành.',
    },
  },

  // ==================== BÀI 3 ====================
  {
    id: 'w2-ord-3-1',
    lesson: 3,
    category: 'sentence_order',
    sourceRef: '连句成段 Ôn cuối Bài 3 · (1)',
    prompt: {
      zh: '请将下列句子排列成通顺的段落（精白米报盘）：\nA. 精白米500公吨，每吨CIF价为2300美元。于2025年7月上旬装运\nB. 感谢贵公司对本公司精白米的询盘\nC. 以上实盘需由贵公司于6月20日前回复确认\nD. 现我方就如下货物向贵方报盘，以我方最后确认为有效',
      pinyin: 'Qǐng jiāng xiàliè jùzi páiliè chéng tōngshùn de duànluò.',
      vi: 'Sắp xếp các câu sau thành đoạn văn hoàn chỉnh (Báo giá Gạo trắng).',
    },
    options: [
      { key: 'A', text: { zh: 'B — D — A — C', pinyin: '', vi: 'B — D — A — C' } },
      { key: 'B', text: { zh: 'B — A — D — C', pinyin: '', vi: 'B — A — D — C' } },
      { key: 'C', text: { zh: 'D — B — A — C', pinyin: '', vi: 'D — B — A — C' } },
      { key: 'D', text: { zh: 'B — D — C — A', pinyin: '', vi: 'B — D — C — A' } },
    ],
    answer: 'A',
    explanation: {
      zh: '正确顺序：感谢询盘(B) → 现我方报盘(D) → 货物明细与装运(A) → 实盘有效期(C)。',
      pinyin: 'Zhèngquè shùnxù: B - D - A - C.',
      vi: 'Thứ tự đúng: B → D → A → C.',
    },
    orderDetails: {
      sentences: [
        { text: '感谢贵公司对本公司精白米的询盘', vi: 'Cảm ơn quý công ty đã gửi thư hỏi giá đối với mặt hàng gạo trắng tinh chế của công ty chúng tôi.' },
        { text: '现我方就如下货物向贵方报盘, 以我方最后确认为有效', vi: 'Nay bên tôi xin đưa ra báo giá về các hàng hóa dưới đây cho quý bên, giá này có hiệu lực dựa trên sự xác nhận cuối cùng của bên tôi.' },
        { text: '精白米500公吨, 每吨 CIF价为2300美元。于2025年7月上旬装运', vi: 'Mặt hàng gạo trắng 500 tấn, giá CIF mỗi tấn là 2300 USD. Sẽ được bốc hàng vận chuyển vào đầu tháng 7 năm 2025.' },
        { text: '以上实盘需由贵公司于6月20日前回复确认', vi: 'Báo giá cố định trên đây cần được quý công ty hồi đáp xác nhận trước ngày 20 tháng 6.' },
      ],
      keywordChain: '感谢 -> 现我方 -> 精白米 -> 以上',
      storyTip: 'Cảm ơn (感谢) khách hỏi -> Nay bên tôi (现我方) xin báo -> Chi tiết hạt Gạo trắng (精白米) -> Toàn bộ (以上) có hạn trước ngày 20/6.',
    },
  },
  {
    id: 'w2-ord-3-2',
    lesson: 3,
    category: 'sentence_order',
    sourceRef: '连句成段 Ôn cuối Bài 3 · (2)',
    prompt: {
      zh: '请将下列句子排列成通顺的段落（有机食品报盘）：\nA. 另外，我公司还出口各种其他有机食品，随函寄去产品目录，供贵公司参考\nB. 该报价为最优惠价格，恕不接受任何还盘\nC. 希望能尽早收到贵公司的答复\nD. 如果贵方对我公司其他产品有兴趣，请随时与我方联系。我方保证提供最优惠的报盘',
      pinyin: 'Qǐng jiāng xiàliè jùzi páiliè chéng tōngshùn de duànluò.',
      vi: 'Sắp xếp các câu sau thành đoạn văn hoàn chỉnh (Thực phẩm hữu cơ).',
    },
    options: [
      { key: 'A', text: { zh: 'B — A — D — C', pinyin: '', vi: 'B — A — D — C' } },
      { key: 'B', text: { zh: 'A — B — D — C', pinyin: '', vi: 'A — B — D — C' } },
      { key: 'C', text: { zh: 'B — D — A — C', pinyin: '', vi: 'B — D — A — C' } },
      { key: 'D', text: { zh: 'D — A — B — C', pinyin: '', vi: 'D — A — B — C' } },
    ],
    answer: 'A',
    explanation: {
      zh: '正确顺序：该报价……(B) → 另外，……(A) → 如果贵方对其他产品有兴趣(D) → 希望能尽早收到答复(C)。',
      pinyin: 'Zhèngquè shùnxù: B - A - D - C.',
      vi: 'Thứ tự đúng: B → A → D → C.',
    },
    orderDetails: {
      sentences: [
        { text: '该报价为最优惠价格, 恕不接受任何还盘', vi: 'Mức báo giá này là mức giá ưu đãi nhất rồi, xin thứ lỗi không tiếp nhận bất kỳ sự mặc cả (hoàn giá) nào.' },
        { text: '另外, 我公司还出口各种其他有机食品, 随函寄去产品目录, 供贵公司参考', vi: 'Ngoài ra, công ty chúng tôi còn xuất khẩu nhiều loại thực phẩm hữu cơ khác, gửi kèm theo thư danh mục sản phẩm để quý công ty tham khảo.' },
        { text: '如果贵方对我公司其他产品有兴趣, 请随时与我方联系。我方保证提供最优惠的报盘', vi: 'Nếu như quý bên có hứng thú với các sản phẩm khác của công ty chúng tôi, xin vui lòng liên hệ bất cứ lúc nào. Bên tôi cam đoan sẽ cung cấp mức báo giá ưu đãi nhất.' },
        { text: '希望能尽早收到贵公司的答复', vi: 'Hy vọng có thể sớm nhận được câu trả lời từ quý công ty.' },
      ],
      keywordChain: '该报价 -> 另外 -> 如果 -> 希望',
      storyTip: 'Chốt cứng Báo giá này (该报价) cấm mặc cả -> Giới thiệu Ngoài ra (另外) còn món khác -> Nếu như (如果) thích thì bảo tôi -> Rất Hy vọng (希望) sớm có hồi âm.',
    },
  },
  {
    id: 'w2-ord-3-3',
    lesson: 3,
    category: 'sentence_order',
    sourceRef: '连句成段 Ôn cuối Bài 3 · (3)',
    prompt: {
      zh: '请将下列句子排列成通顺的段落（支持定制报盘）：\nA. 本品以极具竞争力的价格供应，品质卓越，支持定制\nB. 尊敬的客户，感谢您的垂询\nC. 本报价有效期至9月1日，期待以此为合作基础，携手实现互利共赢\nD. 现谨就贵方关注的产品，向贵方提供如下报盘',
      pinyin: 'Qǐng jiāng xiàliè jùzi páiliè chéng tōngshùn de duànluò.',
      vi: 'Sắp xếp các câu sau thành đoạn văn hoàn chỉnh (Báo giá hỗ trợ tùy chỉnh).',
    },
    options: [
      { key: 'A', text: { zh: 'B — A — D — C', pinyin: '', vi: 'B — A — D — C' } },
      { key: 'B', text: { zh: 'B — D — A — C', pinyin: '', vi: 'B — D — A — C' } },
      { key: 'C', text: { zh: 'D — B — A — C', pinyin: '', vi: 'D — B — A — C' } },
      { key: 'D', text: { zh: 'B — D — C — A', pinyin: '', vi: 'B — D — C — A' } },
    ],
    answer: 'B',
    explanation: {
      zh: '正确顺序：感谢垂询(B) → 提供如下报盘(D) → 介绍本品优势(A) → 报价有效期与展望(C)。',
      pinyin: 'Zhèngquè shùnxù: B - D - A - C.',
      vi: 'Thứ tự đúng: B → D → A → C.',
    },
    orderDetails: {
      sentences: [
        { text: '尊敬的客户, 感谢您的垂询', vi: 'Kính gửi quý khách hàng, cảm ơn quý khách đã quan tâm thăm hỏi giá cả.' },
        { text: '现谨就贵方关注的产品, 向贵方提供如下报盘', vi: 'Nay xin phép dựa trên sản phẩm mà quý bên quan tâm để cung cấp cho quý bên báo giá như dưới đây.' },
        { text: '本品以极具竞争力的价格供应, 品质卓越, 支持定制', vi: 'Sản phẩm này được cung cấp với mức giá vô cùng cạnh tranh, chất lượng vượt trội, hỗ trợ tùy chỉnh theo yêu cầu.' },
        { text: '本报价有效期至9月1日, 期待以此为合作基础, 携手实现互利共赢', vi: 'Báo giá này có thời hạn hiệu lực đến ngày 1 tháng 9, mong đợi lấy đây làm nền tảng hợp tác, cùng nhau chung tay đạt được đôi bên cùng có lợi.' },
      ],
      keywordChain: '尊敬的 -> 现谨就 -> 本品 -> 本报价',
      storyTip: 'Chào Kính gửi (尊敬的) -> Nay xin phép (现谨就) đưa giá -> Khoe xịn xò của Sản phẩm này (本品) -> Hạn chót của Báo giá này (本报价).',
    },
  },

  // ==================== BÀI 4 ====================
  {
    id: 'w2-ord-4-1',
    lesson: 4,
    category: 'sentence_order',
    sourceRef: '连句成段 Ôn cuối Bài 4 · (1)',
    prompt: {
      zh: '请将下列句子排列成通顺的段落（高出6%还盘）：\nA. 然而经过研究，我方发现您方所报的价格过高\nB. 虽知您方的产品质量过关\nC. 鉴于双方多年的合作\nD. 但与美国同类产品价格相比，您方的价格高出6%\nE. 我方希望您方稍作调整，以促成这笔生意\nF. 您方10月20日寄来的发盘已收悉\nG. 就此次采购事宜',
      pinyin: 'Qǐng jiāng xiàliè jùzi páiliè chéng tōngshùn de duànluò.',
      vi: 'Sắp xếp các câu sau thành đoạn văn hoàn chỉnh (So sánh giá với Mỹ).',
    },
    options: [
      { key: 'A', text: { zh: 'F — G — A — B — D — C — E', pinyin: '', vi: 'F — G — A — B — D — C — E' } },
      { key: 'B', text: { zh: 'F — A — G — B — D — C — E', pinyin: '', vi: 'F — A — G — B — D — C — E' } },
      { key: 'C', text: { zh: 'G — F — A — D — B — C — E', pinyin: '', vi: 'G — F — A — D — B — C — E' } },
      { key: 'D', text: { zh: 'F — G — B — A — D — C — E', pinyin: '', vi: 'F — G — B — A — D — C — E' } },
    ],
    answer: 'A',
    explanation: {
      zh: '正确顺序：F → G → A → B → D → C → E。',
      pinyin: 'Zhèngquè shùnxù: F - G - A - B - D - C - E.',
      vi: 'Thứ tự đúng: F → G → A → B → D → C → E.',
    },
    orderDetails: {
      sentences: [
        { text: '您方10月20日寄来的发盘已收悉', vi: 'Báo giá bên các bạn gửi đến ngày 20 tháng 10 chúng tôi đã nhận được.' },
        { text: '就此次采购事宜', vi: 'Đối với việc mua sắm lần này...' },
        { text: '然而经过研究, 我方发现您方所报的价格过高', vi: 'Tuy nhiên qua nghiên cứu, bên tôi phát hiện mức giá bên các bạn đưa ra quá cao.' },
        { text: '虽知您方的产品质量过关', vi: 'Dẫu biết rằng chất lượng sản phẩm của các bạn đạt tiêu chuẩn kiểm định.' },
        { text: '但与美国同类产品价格相比, 您方的价格高出6%', vi: 'Nhưng so với giá sản phẩm cùng loại của Mỹ, giá bên các bạn lại đắt hơn 6%.' },
        { text: '鉴于双方多年的合作', vi: 'Xét thấy / nể tình việc hợp tác nhiều năm qua giữa hai bên.' },
        { text: '我方希望您方稍作调整, 以促成这笔生意', vi: 'Bên tôi hy vọng bên các bạn điều chỉnh giảm một chút, nhằm thúc đẩy hoàn thành thương vụ làm ăn này.' },
      ],
      keywordChain: '您方 -> 就此次 -> 然而 -> 虽知 -> 但与 -> 鉴于 -> 我方希望',
      storyTip: 'Nhận thư Bên bạn (您方) -> Bàn Về đợt này (就此次) -> Chê Tuy nhiên (然而) giá đắt -> Khen khéo Dẫu biết (虽知) hàng tốt -> Chê tiếp Nhưng so với (但与) hàng Mỹ vẫn đắt hơn -> Nể tình Xét thấy (鉴于) hợp tác lâu năm -> Chốt hạ Bên tôi mong (我方希望) hãy giảm giá đi.',
    },
  },
  {
    id: 'w2-ord-4-2',
    lesson: 4,
    category: 'sentence_order',
    sourceRef: '连句成段 Ôn cuối Bài 4 · (2)',
    prompt: {
      zh: '请将下列句子排列成通顺的段落（保温杯还盘）：\nA. 就此次采购事宜\nB. 感谢贵公司于7月28日发来的报价函\nC. 我方提出以下还盘意见\nD. 并感谢贵方对本公司长期以来的支持与信任\nE. 望贵方予以考虑\nF. 我们已认真审阅了贵方关于保温杯产品的各项报价条款（注：另含“我方认为价格偏高”）',
      pinyin: 'Qǐng jiāng xiàliè jùzi páiliè chéng tōngshùn de duànluò.',
      vi: 'Sắp xếp các câu sau thành đoạn văn hoàn chỉnh (Bình giữ nhiệt).',
    },
    options: [
      { key: 'A', text: { zh: 'B — D — F — 我方认为价格偏高 — C — E', pinyin: '', vi: 'B — D — F — Tôi cho là giá hơi cao — C — E' } },
      { key: 'B', text: { zh: 'D — B — F — 我方认为价格偏高 — C — E', pinyin: '', vi: 'D — B — F — Tôi cho là giá hơi cao — C — E' } },
      { key: 'C', text: { zh: 'B — F — D — 我方认为价格偏高 — E — C', pinyin: '', vi: 'B — F — D — Tôi cho là giá hơi cao — E — C' } },
      { key: 'D', text: { zh: 'B — D — 我方认为价格偏高 — F — C — E', pinyin: '', vi: 'B — D — Tôi cho là giá hơi cao — F — C — E' } },
    ],
    answer: 'A',
    explanation: {
      zh: '正确顺序：感谢贵公司(B) → 并感谢(D) → 我们已认真审阅(F) → 我方认为价格偏高 → 我方提出以下还盘意见(C) → 望贵方予以考虑(E)。',
      pinyin: 'Zhèngquè shùnxù: B - D - F - (偏高) - C - E.',
      vi: 'Thứ tự đúng: 感谢贵公司 -> 并感谢 -> 我们已 -> 我方认为 -> 我方提出 -> 望贵方.',
    },
    orderDetails: {
      sentences: [
        { text: '感谢贵公司于7月28日发来的报价函', vi: 'Cảm ơn quý công ty đã gửi thư báo giá vào ngày 28 tháng 7.' },
        { text: '并感谢贵方对本公司长期以来的支持与信任', vi: 'Và đồng thời cảm ơn sự ủng hộ và tin tưởng lâu nay của quý bên dành cho công ty chúng tôi.' },
        { text: '我们已认真审阅了贵方关于保温杯产品的各项报价条款', vi: 'Chúng tôi đã xem xét kỹ lưỡng từng điều khoản báo giá của quý bên liên quan đến sản phẩm bình giữ nhiệt.' },
        { text: '我方认为价格偏高', vi: 'Bên tôi cho rằng mức giá đưa ra hơi cao.' },
        { text: '我方提出以下还盘意见', vi: 'Bên tôi đưa ra ý kiến trả giá (hoàn giá) như dưới đây.' },
        { text: '望贵方予以考虑', vi: 'Kính mong quý bên xem xét chấp thuận.' },
      ],
      keywordChain: '感谢贵公司 -> 并感谢 -> 我们已 -> 我方认为 -> 我方提出 -> 望贵方',
      storyTip: 'Cảm ơn tập 1 (感谢贵公司) -> Cảm ơn tập 2 (并感谢) -> Đã đọc xong (我们已) -> Chê giá (我方认为) -> Đưa giá mới (我方提出) -> Xin xem xét (望贵方).',
    },
  },
  {
    id: 'w2-ord-4-3',
    lesson: 4,
    category: 'sentence_order',
    sourceRef: '连句成段 Ôn cuối Bài 4 · (3)',
    prompt: {
      zh: '请将下列句子排列成通顺的段落（小型电风扇还盘）：\nA. 若能降低至每台68元\nB. 我方愿将订单数量由500台\nC. 贵方报小型电风扇每台75元\nD. 请予以考虑\nE. 增加至800台',
      pinyin: 'Qǐng jiāng xiàliè jùzi páiliè chéng tōngshùn de duànluò.',
      vi: 'Sắp xếp các câu sau thành đoạn văn hoàn chỉnh (Quạt điện nhỏ).',
    },
    options: [
      { key: 'A', text: { zh: 'C — A — B — E — D', pinyin: '', vi: 'C — A — B — E — D' } },
      { key: 'B', text: { zh: 'A — C — B — E — D', pinyin: '', vi: 'A — C — B — E — D' } },
      { key: 'C', text: { zh: 'C — B — E — A — D', pinyin: '', vi: 'C — B — E — A — D' } },
      { key: 'D', text: { zh: 'C — A — E — B — D', pinyin: '', vi: 'C — A — E — B — D' } },
    ],
    answer: 'A',
    explanation: {
      zh: '正确顺序：贵方报75元(C) → 若能降至68元(A) → 我方愿将数量由500台(B) → 增加至800台(E) → 请予以考虑(D)。',
      pinyin: 'Zhèngquè shùnxù: C - A - B - E - D.',
      vi: 'Thứ tự đúng: C → A → B → E → D.',
    },
    orderDetails: {
      sentences: [
        { text: '贵方报小型电风扇每台75元', vi: 'Quý bên báo giá quạt điện mini mỗi chiếc là 75 tệ.' },
        { text: '若能降低至每台68元', vi: 'Nếu như có thể hạ xuống còn 68 tệ một chiếc.' },
        { text: '我方愿将订单数量由500台', vi: 'Bên tôi sẵn lòng đổi số lượng đặt hàng từ 500 chiếc...' },
        { text: '增加至800台', vi: '...tăng lên thành 800 chiếc.' },
        { text: '请予以考虑', vi: 'Xin vui lòng xem xét điều này.' },
      ],
      keywordChain: '贵方报 -> 若能 -> 我方愿将 -> 增加至 -> 请予以',
      storyTip: 'Giá Bạn báo (贵方报) là 75 -> Nếu có thể (若能) hạ còn 68 -> Thì Tôi sẵn sàng (我方愿将) -> Tăng lên (增加至) 800 cái -> Xin hãy (请予以) chốt nhanh.',
    },
  },

  // ==================== BÀI 5 ====================
  {
    id: 'w2-ord-5-1',
    lesson: 5,
    category: 'sentence_order',
    sourceRef: '连句成段 Ôn cuối Bài 5 · (1)',
    prompt: {
      zh: '请将下列句子排列成通顺的段落（200台冰箱订单）：\nA. 希望我们对您第一次订货的处理，能作为我们愉快买卖的开端\nB. 很高兴收到贵方10月2日第8号200台冰箱的订单，我方即速予办理。货物将按照贵方要求准时运抵\nC. 我们将安排于10月15日以海运运出，并发装运通知函\nD. 如您方对此货还有何要求，请随时与我们联系',
      pinyin: 'Qǐng jiāng xiàliè jùzi páiliè chéng tōngshùn de duànluò.',
      vi: 'Sắp xếp các câu sau thành đoạn văn hoàn chỉnh (Đơn hàng 200 tủ lạnh).',
    },
    options: [
      { key: 'A', text: { zh: 'B — C — A — D', pinyin: '', vi: 'B — C — A — D' } },
      { key: 'B', text: { zh: 'B — A — C — D', pinyin: '', vi: 'B — A — C — D' } },
      { key: 'C', text: { zh: 'C — B — A — D', pinyin: '', vi: 'C — B — A — D' } },
      { key: 'D', text: { zh: 'B — C — D — A', pinyin: '', vi: 'B — C — D — A' } },
    ],
    answer: 'A',
    explanation: {
      zh: '正确顺序：很高兴收到订单(B) → 我们将安排海运(C) → 希望……作为开端(A) → 如还有何要求(D)。',
      pinyin: 'Zhèngquè shùnxù: B - C - A - D.',
      vi: 'Thứ tự đúng: B → C → A → D.',
    },
    orderDetails: {
      sentences: [
        { text: '很高兴收到贵方10月2日第8号200台冰箱的订单, 我方即速予办理。货物将按照贵方要求准时运抵', vi: 'Rất vui mừng nhận được đơn đặt hàng số 8 ngày 2 tháng 10 của quý bên gồm 200 chiếc tủ lạnh, bên tôi lập tức xử lý ngay. Hàng hóa sẽ được vận chuyển đến đúng hẹn theo đúng yêu cầu của quý bên.' },
        { text: '我们将安排于10月15日以海运运出, 并发装运通知函', vi: 'Chúng tôi sẽ sắp xếp vận chuyển xuất hàng bằng đường biển vào ngày 15 tháng 10, đồng thời gửi thư thông báo bốc xếp hàng.' },
        { text: '希望我们对您第一次订货的处理, 能作为我们愉快买卖的开端', vi: 'Hy vọng việc chúng tôi xử lý đơn hàng đầu tiên này của quý khách có thể làm khởi đầu cho những thương vụ buôn bán êm đẹp sau này.' },
        { text: '如您方对此货还有何要求, 请随时与我们联系', vi: 'Nếu như quý bên còn có yêu cầu nào khác đối với lô hàng này, xin vui lòng liên hệ với chúng tôi bất cứ lúc nào.' },
      ],
      keywordChain: '很高兴 -> 我们将 -> 希望我们 -> 如您方',
      storyTip: 'Nhận đơn Rất vui (很高兴) -> Báo lịch Chúng tôi sẽ (我们将) giao -> Lời chúc Hy vọng (希望我们) mở màn may mắn -> Dặn dò Nếu như bạn (如您方) cần gì thì ới.',
    },
  },
  {
    id: 'w2-ord-5-2',
    lesson: 5,
    category: 'sentence_order',
    sourceRef: '连句成段 Ôn cuối Bài 5 · (2)',
    prompt: {
      zh: '请将下列句子排列成通顺的段落（红茶与巴西咖啡）：\nA. 按照贵公司的价格单，随函寄上汇票一份，请查收\nB. 一级红茶500箱；巴西咖啡500袋\nC. 经我方选择，先向贵公司订货如下，请迅速妥善安排\nD. 上述货物，请尽快发货\nE. 贵公司6月5日寄来的样品收悉',
      pinyin: 'Qǐng jiāng xiàliè jùzi páiliè chéng tōngshùn de duànluò.',
      vi: 'Sắp xếp các câu sau thành đoạn văn hoàn chỉnh (Hồng trà & Cà phê Brazil).',
    },
    options: [
      { key: 'A', text: { zh: 'E — C — B — A — D', pinyin: '', vi: 'E — C — B — A — D' } },
      { key: 'B', text: { zh: 'E — B — C — A — D', pinyin: '', vi: 'E — B — C — A — D' } },
      { key: 'C', text: { zh: 'C — E — B — A — D', pinyin: '', vi: 'C — E — B — A — D' } },
      { key: 'D', text: { zh: 'E — C — A — B — D', pinyin: '', vi: 'E — C — A — B — D' } },
    ],
    answer: 'A',
    explanation: {
      zh: '正确顺序：样品收悉(E) → 订货如下(C) → 一级红茶与巴西咖啡(B) → 随函寄上汇票(A) → 请尽快发货(D)。',
      pinyin: 'Zhèngquè shùnxù: E - C - B - A - D.',
      vi: 'Thứ tự đúng: E → C → B → A → D.',
    },
    orderDetails: {
      sentences: [
        { text: '贵公司6月5日寄来的样品收悉', vi: 'Đã nhận được hàng mẫu do quý công ty gửi đến vào ngày 5 tháng 6.' },
        { text: '经我方选择, 先向贵公司订货如下, 请迅速妥善安排', vi: 'Qua lựa chọn của bên tôi, trước mắt đặt hàng của quý công ty theo các mặt hàng dưới đây, phiền quý bên nhanh chóng sắp xếp chu đáo.' },
        { text: '一级红茶500箱; 巴西咖啡500袋', vi: 'Hồng trà loại 1 500 thùng; Cà phê Brazil 500 bao.' },
        { text: '按照贵公司的价格单, 随函寄上汇票一份, 请查收', vi: 'Căn cứ theo bảng giá của quý công ty, chúng tôi gửi kèm theo thư một bản hối phiếu thanh toán, xin vui lòng kiểm tra nhận.' },
        { text: '上述货物, 请尽快发货', vi: 'Các hàng hóa kể trên, xin vui lòng chuyển phát giao hàng càng sớm càng tốt.' },
      ],
      keywordChain: '贵公司 -> 经我方 -> 一级红茶 -> 按照 -> 上述货物',
      storyTip: 'Nhận mẫu của Bạn gửi (贵公司) -> Tôi chọn (经我方) ra mấy món -> Điểm danh Hồng trà (一级红茶) và Cà phê -> Gửi tiền (按照) theo bảng giá -> Hối giục Hàng kể trên (上述货物) giao nhanh lên.',
    },
  },
  {
    id: 'w2-ord-5-3',
    lesson: 5,
    category: 'sentence_order',
    sourceRef: '连句成段 Ôn cuối Bài 5 · (3)',
    prompt: {
      zh: '请将下列句子排列成通顺的段落（决定正式下单）：\nA. 决定正式下单订购\nB. 并期望与贵司在未来业务往来中携手共创更具竞争力的合作模式\nC. 我公司在对贵方所提供的产品性能、质量及市场反馈进行审慎评估后\nD. 实现资源共享、优势互补与双赢发展',
      pinyin: 'Qǐng jiāng xiàliè jùzi páiliè chéng tōngshùn de duànluò.',
      vi: 'Sắp xếp các câu sau thành đoạn văn hoàn chỉnh (Quyết định đặt hàng).',
    },
    options: [
      { key: 'A', text: { zh: 'C — A — B — D', pinyin: '', vi: 'C — A — B — D' } },
      { key: 'B', text: { zh: 'C — B — A — D', pinyin: '', vi: 'C — B — A — D' } },
      { key: 'C', text: { zh: 'A — C — B — D', pinyin: '', vi: 'A — C — B — D' } },
      { key: 'D', text: { zh: 'C — A — D — B', pinyin: '', vi: 'C — A — D — B' } },
    ],
    answer: 'A',
    explanation: {
      zh: '正确顺序：审慎评估后(C) → 决定正式下单(A) → 并期望……合作模式(B) → 实现……双赢发展(D)。',
      pinyin: 'Zhèngquè shùnxù: C - A - B - D.',
      vi: 'Thứ tự đúng: C → A → B → D.',
    },
    orderDetails: {
      sentences: [
        { text: '我公司在对贵方所提供的产品性能、质量及市场反馈进行审慎评估后', vi: 'Công ty chúng tôi sau khi tiến hành đánh giá cẩn trọng về tính năng, chất lượng và phản hồi từ thị trường đối với sản phẩm do quý bên cung cấp.' },
        { text: '决定正式下单订购', vi: 'Quyết định chính thức xuống đơn đặt mua hàng.' },
        { text: '并期望与贵司在未来业务往来中携手共创更具竞争力的合作模式', vi: 'Đồng thời kỳ vọng trong các mối giao dịch làm ăn tương lai sẽ cùng chung tay với quý công ty tạo ra mô hình hợp tác mang tính cạnh tranh hơn.' },
        { text: '实现资源共享、优势互补与双赢发展', vi: 'Hiện thực hóa việc chia sẻ tài nguyên, bổ trợ thế mạnh cho nhau và cùng phát triển đôi bên cùng có lợi (song win).' },
      ],
      keywordChain: '我公司在 -> 决定 -> 并期望 -> 实现',
      storyTip: 'Công ty tôi (我公司在) đánh giá -> Ra Quyết định (决定) đặt hàng -> Và kỳ vọng (并期望) hợp tác -> Để Hiện thực hóa (实现) đôi bên cùng thắng.',
    },
  },

  // ==================== BÀI 7 (Verbatim from ĐÁP ÁN LIÊN CÂU THÀNH ĐOẠN 1-10 ÔN CUỐI) ====================
  {
    id: 'w2-ord-7-1',
    lesson: 7,
    category: 'sentence_order',
    sourceRef: '连句成段 Ôn cuối Bài 7 · (1)',
    prompt: {
      zh: '请将下列句子排列成通顺的段落（催开信用证）：\nA. 合同规定的交货期已临近\nB. 希望能从速办理，以便顺利完成贵方的订单\nC. 但有关信用证我方尚未收到\nD. 我方确信能在规定期限内收到贵方的信用证',
      pinyin: 'Qǐng jiāng xiàliè jùzi páiliè chéng tōngshùn de duànluò.',
      vi: 'Sắp xếp các câu sau thành đoạn văn hoàn chỉnh (Giục mở L/C đúng hạn).',
    },
    options: [
      { key: 'A', text: { zh: 'A — C — B — D', pinyin: '', vi: 'A — C — B — D' } },
      { key: 'B', text: { zh: 'A — B — C — D', pinyin: '', vi: 'A — B — C — D' } },
      { key: 'C', text: { zh: 'C — A — B — D', pinyin: '', vi: 'C — A — B — D' } },
      { key: 'D', text: { zh: 'A — C — D — B', pinyin: '', vi: 'A — C — D — B' } },
    ],
    answer: 'A',
    explanation: {
      zh: '正确顺序：合同规定的交货期已临近(A) → 但有关信用证我方尚未收到(C) → 希望能从速办理(B) → 我方确信……(D)。',
      pinyin: 'Zhèngquè shùnxù: A - C - B - D.',
      vi: 'Thứ tự đúng: A → C → B → D.',
    },
    orderDetails: {
      sentences: [
        { text: '合同规定的交货期已临近', vi: 'Thời hạn giao hàng do hợp đồng quy định đã sắp đến gần.' },
        { text: '但有关信用证我方尚未收到', vi: 'Nhưng thư tín dụng (L/C) có liên quan thì bên tôi vẫn chưa nhận được.' },
        { text: '希望能从速办理，以便顺利完成贵方的订单', vi: 'Hy vọng có thể nhanh chóng làm thủ tục, nhằm thuận lợi hoàn thành đơn đặt hàng của quý bên.' },
        { text: '我方确信能在规定期限内收到贵方的信用证', vi: 'Bên tôi tin chắc rằng có thể nhận được thư tín dụng của quý bên trong thời hạn quy định.' },
      ],
      keywordChain: '合同规定 -> 但有关 -> 希望能 -> 我方确信',
      storyTip: 'Hạn Hợp đồng quy định (合同规定) sắp tới rồi -> Nhưng liên quan (但有关) đến L/C vẫn chưa thấy đâu -> Hy vọng có thể (希望能) làm gấp cho kịp đơn -> Bên tôi tin chắc (我方确信) bạn sẽ gửi đúng hạn.',
    },
  },
  {
    id: 'w2-ord-7-2',
    lesson: 7,
    category: 'sentence_order',
    sourceRef: '连句成段 Ôn cuối Bài 7 · (2)',
    prompt: {
      zh: '请将下列句子排列成通顺的段落（延误开证的后果）：\nA. 任何疏忽都意味着违约\nB. 不言而喻，合同一经签订，即应严肃执行\nC. 现在，我们必须指出，由于贵方在开立信用证上的延误\nD. 给我方造成严重的后果',
      pinyin: 'Qǐng jiāng xiàliè jùzi páiliè chéng tōngshùn de duànluò.',
      vi: 'Sắp xếp các câu sau thành đoạn văn hoàn chỉnh (Cảnh báo hậu quả chậm mở L/C).',
    },
    options: [
      { key: 'A', text: { zh: 'B — A — C — D', pinyin: '', vi: 'B — A — C — D' } },
      { key: 'B', text: { zh: 'A — B — C — D', pinyin: '', vi: 'A — B — C — D' } },
      { key: 'C', text: { zh: 'B — C — A — D', pinyin: '', vi: 'B — C — A — D' } },
      { key: 'D', text: { zh: 'C — D — B — A', pinyin: '', vi: 'C — D — B — A' } },
    ],
    answer: 'A',
    explanation: {
      zh: '正确顺序：不言而喻(B) → 任何疏忽(A) → 现在，我们必须指出(C) → 给我方造成严重的后果(D)。',
      pinyin: 'Zhèngquè shùnxù: B - A - C - D.',
      vi: 'Thứ tự đúng: B → A → C → D.',
    },
    orderDetails: {
      sentences: [
        { text: '不言而喻，合同一经签订，即应严肃执行', vi: 'Không cần nói cũng hiểu, hợp đồng một khi đã ký kết thì phải lập tức nghiêm túc thực hiện.' },
        { text: '任何疏忽都意味着违约', vi: 'Bất kỳ sự sơ suất nào cũng đồng nghĩa với việc vi phạm hợp đồng.' },
        { text: '现在，我们必须指出，由于贵方在开立信用证上的延误', vi: 'Hiện tại, chúng tôi bắt buộc phải chỉ ra rằng, do sự chậm trễ của quý bên trong việc mở thư tín dụng...' },
        { text: '给我方造成严重的后果', vi: '...đã gây ra hậu quả nghiêm trọng cho bên tôi.' },
      ],
      keywordChain: '不言而喻 -> 任何疏忽 -> 现在 -> 给我方',
      storyTip: 'Không cần nói cũng rõ (不言而喻) đã ký là phải làm -> Bất kỳ sơ suất nào (任何疏忽) cũng là vi phạm -> Hiện tại (现在) tôi phải nói thẳng là bạn mở L/C trễ quá -> Gây hậu quả nặng nề cho bên tôi (给我方).',
    },
  },
  {
    id: 'w2-ord-7-3',
    lesson: 7,
    category: 'sentence_order',
    sourceRef: '连句成段 Ôn cuối Bài 7 · (3)',
    prompt: {
      zh: '请将下列句子排列成通顺的段落（冻虾付款提醒）：\nA. 本次交易的货物为冻虾十五吨，总金额为250,000美元\nB. 现我方已按合同约定备妥货物\nC. 根据我方与贵公司签订的供货合同（合同号：ST2025）\nD. 特此致函，就付款事宜予以提醒',
      pinyin: 'Qǐng jiāng xiàliè jùzi páiliè chéng tōngshùn de duànluò.',
      vi: 'Sắp xếp các câu sau thành đoạn văn hoàn chỉnh (Nhắc thanh toán lô hàng Tôm đông lạnh).',
    },
    options: [
      { key: 'A', text: { zh: 'C — A — B — D', pinyin: '', vi: 'C — A — B — D' } },
      { key: 'B', text: { zh: 'C — B — A — D', pinyin: '', vi: 'C — B — A — D' } },
      { key: 'C', text: { zh: 'A — C — B — D', pinyin: '', vi: 'A — C — B — D' } },
      { key: 'D', text: { zh: 'C — A — D — B', pinyin: '', vi: 'C — A — D — B' } },
    ],
    answer: 'A',
    explanation: {
      zh: '正确顺序：根据合同(C) → 本次交易货物与金额(A) → 现我方已备妥货物(B) → 特此致函提醒付款(D)。',
      pinyin: 'Zhèngquè shùnxù: C - A - B - D.',
      vi: 'Thứ tự đúng: C → A → B → D.',
    },
    orderDetails: {
      sentences: [
        { text: '根据我方与贵公司签订的供货合同（合同号：ST2025）', vi: 'Căn cứ theo hợp đồng cung ứng hàng hóa mà bên tôi đã ký kết với quý công ty (Số hợp đồng: ST2025).' },
        { text: '本次交易的货物为冻虾十五吨，总金额为250,000美元', vi: 'Hàng hóa của giao dịch lần này là 15 tấn tôm đông lạnh, tổng kim ngạch là 250.000 USD.' },
        { text: '现我方已按合同约定备妥货物', vi: 'Nay bên tôi đã chuẩn bị sẵn sàng đầy đủ hàng hóa theo đúng thỏa thuận hợp đồng.' },
        { text: '特此致函，就付款事宜予以提醒', vi: 'Nay đặc biệt gửi thư này, để xin nhắc nhở về vấn đề thanh toán tiền hàng.' },
      ],
      keywordChain: '根据我方 -> 本次交易 -> 现我方 -> 特此致函',
      storyTip: 'Căn cứ theo (根据我方) hợp đồng đã ký -> Giao dịch lần này (本次交易) gồm 15 tấn tôm giá 250.000 đô -> Nay bên tôi (现我方) đã gom đủ hàng -> Đặc biệt gửi thư (特此致函) nhắc bạn trả tiền.',
    },
  },

  // ==================== BÀI 8 (Verbatim from ĐÁP ÁN LIÊN CÂU THÀNH ĐOẠN 1-10 ÔN CUỐI) ====================
  {
    id: 'w2-ord-8-1',
    lesson: 8,
    category: 'sentence_order',
    sourceRef: '连句成段 Ôn cuối Bài 8 · (1)',
    prompt: {
      zh: '请将下列句子排列成通顺的段落（公司名称变更通知）：\nA. 若有造成不便的，请大家谅解\nB. 以上，谨此周知，敬祈配合及协助\nC. 最后，我们再以感恩的心，对各客商及厂家在以往给予本公司的支持\nD. 因本公司名称变更而需要各客商及厂家配合办理的事项',
      pinyin: 'Qǐng jiāng xiàliè jùzi páiliè chéng tōngshùn de duànluò.',
      vi: 'Sắp xếp các câu sau thành đoạn văn hoàn chỉnh (Thông báo đổi tên công ty).',
    },
    options: [
      { key: 'A', text: { zh: 'D — A — B — C', pinyin: '', vi: 'D — A — B — C' } },
      { key: 'B', text: { zh: 'D — B — A — C', pinyin: '', vi: 'D — B — A — C' } },
      { key: 'C', text: { zh: 'A — D — B — C', pinyin: '', vi: 'A — D — B — C' } },
      { key: 'D', text: { zh: 'D — A — C — B', pinyin: '', vi: 'D — A — C — B' } },
    ],
    answer: 'A',
    explanation: {
      zh: '正确顺序：因本公司名称变更(D) → 若有造成不便(A) → 以上，谨此周知(B) → 最后，……感恩的心(C)。',
      pinyin: 'Zhèngquè shùnxù: D - A - B - C.',
      vi: 'Thứ tự đúng: D → A → B → C.',
    },
    orderDetails: {
      sentences: [
        { text: '因本公司名称变更而需要各客商及厂家配合办理的事项', vi: 'Các hạng mục công việc cần các khách hàng thương nhân và nhà sản xuất phối hợp xử lý do công ty chúng tôi thay đổi tên gọi.' },
        { text: '若有造成不便的，请大家谅解', vi: 'Nếu có gây ra điều gì bất tiện, kính mong mọi người thông cảm lượng thứ.' },
        { text: '以上，谨此周知，敬祈配合及协助', vi: 'Trên đây, xin trân trọng thông báo rộng rãi, kính mong nhận được sự phối hợp và hỗ trợ.' },
        { text: '最后，我们再以感恩的心，对各客商及厂家在以往给予本公司的支持', vi: 'Cuối cùng, chúng tôi xin một lần nữa dùng tấm lòng biết ơn, đối với sự ủng hộ mà các khách hàng và nhà sản xuất đã dành cho công ty trong thời gian qua...' },
      ],
      keywordChain: '因本公司 -> 若有造成 -> 以上 -> 最后',
      storyTip: 'Do công ty tôi (因本公司) đổi tên nên nhờ mọi người hỗ trợ -> Nếu có gây (若有造成) phiền hà xin thông cảm -> Trên đây (以上) là toàn bộ thông báo -> Cuối cùng (最后) xin gửi lời tri ân sâu sắc.',
    },
  },
  {
    id: 'w2-ord-8-2',
    lesson: 8,
    category: 'sentence_order',
    sourceRef: '连句成段 Ôn cuối Bài 8 · (2)',
    prompt: {
      zh: '请将下列句子排列成通顺的段落（装运通知与保险）：\nA. 则货物越过船舷后的风险仍由受益人承担\nB. 因货物运输和保险分别由不同的当事人操作\nC. 以便进口商保险，否则如漏发通知\nD. 所以受益人有义务向申请人对货物装运情况给予及时、充分的通知',
      pinyin: 'Qǐng jiāng xiàliè jùzi páiliè chéng tōngshùn de duànluò.',
      vi: 'Sắp xếp các câu sau thành đoạn văn hoàn chỉnh (Thông báo giao hàng để mua bảo hiểm).',
    },
    options: [
      { key: 'A', text: { zh: 'B — D — C — A', pinyin: '', vi: 'B — D — C — A' } },
      { key: 'B', text: { zh: 'B — C — D — A', pinyin: '', vi: 'B — C — D — A' } },
      { key: 'C', text: { zh: 'D — B — C — A', pinyin: '', vi: 'D — B — C — A' } },
      { key: 'D', text: { zh: 'B — D — A — C', pinyin: '', vi: 'B — D — A — C' } },
    ],
    answer: 'A',
    explanation: {
      zh: '正确顺序：因货物运输和保险……(B) → 所以受益人有义务……(D) → 以便进口商保险，否则……(C) → 则货物越过船舷后的风险……(A)。',
      pinyin: 'Zhèngquè shùnxù: B - D - C - A.',
      vi: 'Thứ tự đúng: B → D → C → A.',
    },
    orderDetails: {
      sentences: [
        { text: '因货物运输和保险分别由不同的当事人操作', vi: 'Bởi vì việc vận chuyển hàng hóa và mua bảo hiểm được thực hiện riêng biệt bởi các bên đương sự khác nhau.' },
        { text: '所以受益人有义务向申请人对货物装运情况给予及时、充分的通知', vi: 'Cho nên người thụ hưởng (bên bán) có nghĩa vụ gửi thông báo kịp thời và đầy đủ về tình hình bốc xếp hàng hóa cho người mở L/C (bên mua).' },
        { text: '以便进口商保险，否则如漏发通知', vi: 'Nhằm mục đích để nhà nhập khẩu tiến hành mua bảo hiểm, nếu không giả sử gửi sót thông báo...' },
        { text: '则货物越过船舷后的风险仍由受益人承担', vi: '...thì mọi rủi ro sau khi hàng hóa đã vượt qua lan can tàu vẫn sẽ do người thụ hưởng gánh chịu.' },
      ],
      keywordChain: '因货物 -> 所以受益人 -> 以便 -> 则货物',
      storyTip: 'Bởi vì hàng hóa (因货物) chia hai bên tự lo tàu và bảo hiểm -> Cho nên người bán (所以受益人) bắt buộc phải báo lịch tàu -> Nhằm để (以便) người mua kịp mua bảo hiểm -> Nếu quên báo thì hàng hóa (则货物) lên tàu rồi có rủi ro gì bên bán tự chịu.',
    },
  },
  {
    id: 'w2-ord-8-3',
    lesson: 8,
    category: 'sentence_order',
    sourceRef: '连句成段 Ôn cuối Bài 8 · (3)',
    prompt: {
      zh: '请将下列句子排列成通顺的段落（高级厨具破损及补救）：\nA. 因木箱包装不周，部分餐具边缘受损\nB. 现改用加固木箱封装，确保后续装运安全\nC. 第875号高级厨具昨已运抵贵港码头\nD. 我方深表诚挚歉意，并承担全部退换费用',
      pinyin: 'Qǐng jiāng xiàliè jùzi páiliè chéng tōngshùn de duànluò.',
      vi: 'Sắp xếp các câu sau thành đoạn văn hoàn chỉnh (Thông báo sự cố bao bì & Đền bù).',
    },
    options: [
      { key: 'A', text: { zh: 'C — A — D — B', pinyin: '', vi: 'C — A — D — B' } },
      { key: 'B', text: { zh: 'C — D — A — B', pinyin: '', vi: 'C — D — A — B' } },
      { key: 'C', text: { zh: 'A — C — D — B', pinyin: '', vi: 'A — C — D — B' } },
      { key: 'D', text: { zh: 'C — A — B — D', pinyin: '', vi: 'C — A — B — D' } },
    ],
    answer: 'A',
    explanation: {
      zh: '正确顺序：第875号高级厨具昨已运抵(C) → 因木箱包装不周(A) → 我方深表诚挚歉意(D) → 现改用加固木箱(B)。',
      pinyin: 'Zhèngquè shùnxù: C - A - D - B.',
      vi: 'Thứ tự đúng: C → A → D → B.',
    },
    orderDetails: {
      sentences: [
        { text: '第875号高级厨具昨已运抵贵港码头', vi: 'Lô dụng cụ nhà bếp cao cấp số 875 hôm qua đã được vận chuyển cập bến cảng của quý bên.' },
        { text: '因木箱包装不周，部分餐具边缘受损', vi: 'Do khâu đóng gói thùng gỗ chưa chu đáo, phần viền của một số bộ đồ ăn đã bị hư hại.' },
        { text: '我方深表诚挚歉意，并承担全部退换费用', vi: 'Bên tôi xin bày tỏ lời xin lỗi chân thành sâu sắc, đồng thời sẽ gánh chịu toàn bộ chi phí đổi trả hàng.' },
        { text: '现改用加固木箱封装，确保后续装运安全', vi: 'Hiện nay chúng tôi đã đổi sang dùng thùng gỗ gia cố để đóng gói niêm phong, đảm bảo an toàn cho những lần bốc xếp vận chuyển tiếp theo.' },
      ],
      keywordChain: '第875号 -> 因木箱 -> 我方深表 -> 现改用',
      storyTip: 'Lô hàng Số 875 (第875号) vừa cập bến hôm qua -> Do thùng gỗ (因木箱) đóng ẩu nên bị mẻ viền -> Bên tôi xin (我方深表) lỗi và đền bù 100% -> Nay đổi sang (现改用) thùng gỗ gia cố chắc chắn hơn.',
    },
  },

];
