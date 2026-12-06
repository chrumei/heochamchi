import { Writing2MCQuestion } from '../../types/writing2';

/**
 * Bổ sung thêm câu hỏi từ vựng (五、(一) 用恰当的词语填空) từ giáo trình Bài 1–10
 */
export const MC_VOCAB_EXTRA: Writing2MCQuestion[] = [
  // Bài 1
  {
    id: 'w2-voc-1-2',
    lesson: 1,
    category: 'vocab_fill',
    sourceRef: '教材 P.12 · 五、(一) 2',
    prompt: {
      zh: '这（　　）汽车是针对年轻女孩设计的。',
      pinyin: 'Zhè ( ) qìchē shì zhēnduì niánqīng nǚhái shèjì de.',
      vi: 'Chọn lượng từ thích hợp:',
    },
    options: [
      { key: 'A', text: { zh: '款', pinyin: 'kuǎn', vi: 'kiểu, mẫu' } },
      { key: 'B', text: { zh: '宗', pinyin: 'zōng', vi: 'vụ (tai nạn)' } },
      { key: 'C', text: { zh: '目', pinyin: 'mù', vi: 'lưới sàng' } },
      { key: 'D', text: { zh: '打', pinyin: 'dá', vi: 'tá (12 cái)' } },
    ],
    answer: 'A',
    explanation: { zh: '“这款汽车”指这一款式的汽车。', pinyin: 'Zhè kuǎn qìchē.', vi: '款: kiểu, mẫu sản phẩm.' },
  },
  {
    id: 'w2-voc-1-3',
    lesson: 1,
    category: 'vocab_fill',
    sourceRef: '教材 P.12 · 五、(一) 3',
    prompt: {
      zh: '公司刚研发出的减肥药共糅合了三大（　　）药物。',
      pinyin: 'Gōngsī gāng yánfā chū de jiǎnféiyào gòng róuhé le sān dà ( ) yàowù.',
      vi: 'Điền từ thích hợp:',
    },
    options: [
      { key: 'A', text: { zh: '经典', pinyin: 'jīngdiǎn', vi: 'kinh điển, truyền thống' } },
      { key: 'B', text: { zh: '独家', pinyin: 'dújiā', vi: 'độc quyền' } },
      { key: 'C', text: { zh: '新颖', pinyin: 'xīnyǐng', vi: 'mới mẻ' } },
      { key: 'D', text: { zh: '意向', pinyin: 'yìxiàng', vi: 'ý muốn' } },
    ],
    answer: 'A',
    explanation: { zh: '“三大经典药物”符合“秉承/糅合经典”的语境。', pinyin: 'Jīngdiǎn yàowù.', vi: '经典 (kinh điển, truyền thống).' },
  },
  {
    id: 'w2-voc-1-6',
    lesson: 1,
    category: 'vocab_fill',
    sourceRef: '教材 P.12 · 五、(一) 6',
    prompt: {
      zh: '由于现代工业的快速发展，食品（　　）已成为食品不可少的成分。',
      pinyin: 'Shípǐn ( ) yǐ chéngwéi shípǐn bùkěshǎo de chéngfèn.',
      vi: 'Điền từ thích hợp:',
    },
    options: [
      { key: 'A', text: { zh: '添加剂', pinyin: 'tiānjiājì', vi: 'chất phụ gia' } },
      { key: 'B', text: { zh: '代理权', pinyin: 'dàilǐquán', vi: 'quyền đại lý' } },
      { key: 'C', text: { zh: '法人', pinyin: 'fǎrén', vi: 'pháp nhân' } },
      { key: 'D', text: { zh: '精华', pinyin: 'jīnghuá', vi: 'tinh hoa' } },
    ],
    answer: 'A',
    explanation: { zh: '“食品添加剂”指 phụ gia thực phẩm。', pinyin: 'Shípǐn tiānjiājì.', vi: '食品添加剂 (phụ gia thực phẩm).' },
  },

  // Bài 2
  {
    id: 'w2-voc-2-2',
    lesson: 2,
    category: 'vocab_fill',
    sourceRef: '教材 P.25 · 五、(一) 2',
    prompt: {
      zh: '货架上（　　）了各种商品的价格。',
      pinyin: 'Huòjià shàng ( ) le gèzhǒng shāngpǐn de jiàgé.',
      vi: 'Điền từ thích hợp:',
    },
    options: [
      { key: 'A', text: { zh: '标明', pinyin: 'biāomíng', vi: 'ghi rõ, niêm yết' } },
      { key: 'B', text: { zh: '搜索', pinyin: 'sōusuǒ', vi: 'tìm kiếm' } },
      { key: 'C', text: { zh: '专营', pinyin: 'zhuānyíng', vi: 'chuyên kinh doanh' } },
      { key: 'D', text: { zh: '领先', pinyin: 'lǐngxiān', vi: 'dẫn đầu' } },
    ],
    answer: 'A',
    explanation: { zh: '“标明价格”是固定搭配。', pinyin: 'Biāomíng jiàgé.', vi: '标明价格 (ghi rõ giá cả).' },
  },
  {
    id: 'w2-voc-2-3',
    lesson: 2,
    category: 'vocab_fill',
    sourceRef: '教材 P.25 · 五、(一) 3',
    prompt: {
      zh: '我们正在寻找燕窝的（　　），请有货源者直接联系我们。',
      pinyin: 'Wǒmen zhèngzài xúnzhǎo yànwō de ( )...',
      vi: 'Điền từ thích hợp:',
    },
    options: [
      { key: 'A', text: { zh: '供应商', pinyin: 'gōngyìngshāng', vi: 'nhà cung cấp' } },
      { key: 'B', text: { zh: '参数', pinyin: 'cānshù', vi: 'thông số' } },
      { key: 'C', text: { zh: '前景', pinyin: 'qiánjǐng', vi: 'triển vọng' } },
      { key: 'D', text: { zh: '报盘', pinyin: 'bàopán', vi: 'báo giá' } },
    ],
    answer: 'A',
    explanation: { zh: '“寻找……的供应商”是询盘常用表达。', pinyin: 'Xúnzhǎo gōngyìngshāng.', vi: '供应商 (nhà cung cấp).' },
  },

  // Bài 3
  {
    id: 'w2-voc-3-3',
    lesson: 3,
    category: 'vocab_fill',
    sourceRef: '教材 P.35 · 五、(一) 4',
    prompt: {
      zh: '你方昨日的（　　）收悉，兹寄去面额为200美元的支票一张。',
      pinyin: 'Nǐfāng zuórì de ( ) shōuxī...',
      vi: 'Điền từ thích hợp:',
    },
    options: [
      { key: 'A', text: { zh: '来函', pinyin: 'láihán', vi: 'thư gửi đến' } },
      { key: 'B', text: { zh: '复到', pinyin: 'fùdào', vi: 'hồi âm đến' } },
      { key: 'C', text: { zh: '抛光', pinyin: 'pāoguāng', vi: 'đánh bóng' } },
      { key: 'D', text: { zh: '起订量', pinyin: 'qǐdìngliàng', vi: 'MOQ' } },
    ],
    answer: 'A',
    explanation: { zh: '“来函收悉”意为收到对方的来信。', pinyin: 'Láihán shōuxī.', vi: '来函收悉 (đã nhận được thư gửi đến).' },
  },
  {
    id: 'w2-voc-3-9',
    lesson: 3,
    category: 'vocab_fill',
    sourceRef: '教材 P.36 · 五、(一) 9',
    prompt: {
      zh: '在商业合作中，合同上的承诺才真正（　　）。',
      pinyin: 'Hétong shàng de chéngnuò cái zhēnzhèng ( ).',
      vi: 'Điền từ thích hợp:',
    },
    options: [
      { key: 'A', text: { zh: '算数', pinyin: 'suànshù', vi: 'có giá trị, có hiệu lực' } },
      { key: 'B', text: { zh: '旺盛', pinyin: 'wàngshèng', vi: 'sôi động' } },
      { key: 'C', text: { zh: '抛光', pinyin: 'pāoguāng', vi: 'đánh bóng' } },
      { key: 'D', text: { zh: '遍布', pinyin: 'biànbù', vi: 'rộng khắp' } },
    ],
    answer: 'A',
    explanation: { zh: '“算数”意为有效、作数。', pinyin: 'Zhēnzhèng suànshù.', vi: '算数 (có hiệu lực).' },
  },

  // Bài 4
  {
    id: 'w2-voc-4-1',
    lesson: 4,
    category: 'vocab_fill',
    sourceRef: '教材 P.47 · 五、(一) 1',
    prompt: {
      zh: '若公司对滞销的商品不（　　）出售，恐怕损失会更大。',
      pinyin: 'Ruò gōngsī duì zhìxiāo de shāngpǐn bù ( ) chūshòu...',
      vi: 'Điền từ thích hợp:',
    },
    options: [
      { key: 'A', text: { zh: '降价', pinyin: 'jiàngjià', vi: 'giảm giá' } },
      { key: 'B', text: { zh: '预计', pinyin: 'yùjì', vi: 'dự kiến' } },
      { key: 'C', text: { zh: '讲究', pinyin: 'jiǎngjiu', vi: 'chú trọng' } },
      { key: 'D', text: { zh: '盼复', pinyin: 'pànfù', vi: 'mong hồi âm' } },
    ],
    answer: 'A',
    explanation: { zh: '滞销商品需“降价出售”以减少损失。', pinyin: 'Jiàngjià chūshòu.', vi: '降价出售 (bán giảm giá).' },
  },
  {
    id: 'w2-voc-4-8',
    lesson: 4,
    category: 'vocab_fill',
    sourceRef: '教材 P.47 · 五、(一) 8',
    prompt: {
      zh: '张总给这家公司投资的（　　）达300万美元，因此张总是大股东。',
      pinyin: 'Zhāng zǒng gěi zhè jiā gōngsī tóuzī de ( ) dá 300 wàn Měiyuán.',
      vi: 'Điền từ thích hợp:',
    },
    options: [
      { key: 'A', text: { zh: '总额', pinyin: 'zǒng\'é', vi: 'tổng số tiền' } },
      { key: 'B', text: { zh: '面料', pinyin: 'miànliào', vi: 'chất liệu vải' } },
      { key: 'C', text: { zh: '低于', pinyin: 'dīyú', vi: 'thấp hơn' } },
      { key: 'D', text: { zh: '颇', pinyin: 'pō', vi: 'rất' } },
    ],
    answer: 'A',
    explanation: { zh: '“投资的总额达300万美元”。', pinyin: 'Tóuzī de zǒng\'é.', vi: '总额 (tổng số tiền).' },
  },

  // Bài 5
  {
    id: 'w2-voc-5-1',
    lesson: 5,
    category: 'vocab_fill',
    sourceRef: '教材 P.59 · 五、(一) 1',
    prompt: {
      zh: '为了提醒对方查收，在信中，买方总要写上“（　　）寄去XXX号订单”。',
      pinyin: 'Mǎifāng zǒng yào xiě shàng “( ) jìqù XXX hào dìngdān”.',
      vi: 'Điền từ thích hợp:',
    },
    options: [
      { key: 'A', text: { zh: '随函', pinyin: 'suíhán', vi: 'đính kèm theo thư' } },
      { key: 'B', text: { zh: '擅自', pinyin: 'shànzì', vi: 'tự ý' } },
      { key: 'C', text: { zh: '审慎', pinyin: 'shěnshèn', vi: 'thận trọng' } },
      { key: 'D', text: { zh: '双赢', pinyin: 'shuāngyíng', vi: 'cùng thắng' } },
    ],
    answer: 'A',
    explanation: { zh: '“随函寄去……”表示随信附上订单或文件。', pinyin: 'Suíhán jìqù.', vi: '随函 (kèm theo thư).' },
  },
  {
    id: 'w2-voc-5-4',
    lesson: 5,
    category: 'vocab_fill',
    sourceRef: '教材 P.59 · 五、(一) 4',
    prompt: {
      zh: '我们的团队正在（　　）新产品的市场接受度，以决定是否订购这批货。',
      pinyin: 'Wǒmen de tuánduì zhèngzài ( ) xīn chǎnpǐn de shìchǎng jiēshòudù.',
      vi: 'Điền từ thích hợp:',
    },
    options: [
      { key: 'A', text: { zh: '评估', pinyin: 'pínggū', vi: 'đánh giá, thẩm định' } },
      { key: 'B', text: { zh: '共创', pinyin: 'gòngchuàng', vi: 'cùng kiến tạo' } },
      { key: 'C', text: { zh: '悉数', pinyin: 'xīshù', vi: 'toàn bộ' } },
      { key: 'D', text: { zh: '谢忱', pinyin: 'xièchén', vi: 'lòng biết ơn' } },
    ],
    answer: 'A',
    explanation: { zh: '“评估……接受度”是常用商务搭配。', pinyin: 'Pínggū shìchǎng jiēshòudù.', vi: '评估 (đánh giá, thẩm định).' },
  },

  // Bài 6
  {
    id: 'w2-voc-6-4',
    lesson: 6,
    category: 'vocab_fill',
    sourceRef: '教材 P.70 · 五、(一) 4',
    prompt: {
      zh: '贵司提出的理赔方案十分（　　），我方完全接受。',
      pinyin: 'Guìsī tíchū de lǐpéi fāng\'àn shífēn ( ).',
      vi: 'Điền từ thích hợp:',
    },
    options: [
      { key: 'A', text: { zh: '得当', pinyin: 'dédàng', vi: 'thỏa đáng, hợp lý' } },
      { key: 'B', text: { zh: '严峻', pinyin: 'yánjùn', vi: 'gay go' } },
      { key: 'C', text: { zh: '突发', pinyin: 'tūfā', vi: 'đột xuất' } },
      { key: 'D', text: { zh: '运抵', pinyin: 'yùndǐ', vi: 'vận chuyển đến' } },
    ],
    answer: 'A',
    explanation: { zh: '“方案十分得当”意为方案非常合理妥当。', pinyin: 'Shífēn dédàng.', vi: '得当 (thỏa đáng, hợp lý).' },
  },
  {
    id: 'w2-voc-6-6',
    lesson: 6,
    category: 'vocab_fill',
    sourceRef: '教材 P.70 · 五、(一) 6',
    prompt: {
      zh: '火灾发生后，我们第一时间采取了多项（　　）措施，努力把损失降到最低。',
      pinyin: 'Cǎiqǔ le duō xiàng ( ) cuòshī.',
      vi: 'Điền từ thích hợp:',
    },
    options: [
      { key: 'A', text: { zh: '补救', pinyin: 'bǔjiù', vi: 'khắc phục, cứu vãn' } },
      { key: 'B', text: { zh: '结清', pinyin: 'jiéqīng', vi: 'kết toán' } },
      { key: 'C', text: { zh: '俯允', pinyin: 'fǔyǔn', vi: 'chấp thuận' } },
      { key: 'D', text: { zh: '赐复', pinyin: 'cìfù', vi: 'phúc đáp' } },
    ],
    answer: 'A',
    explanation: { zh: '“补救措施”指事故后的挽救办法。', pinyin: 'Bǔjiù cuòshī.', vi: '补救措施 (biện pháp khắc phục).' },
  },

  // Bài 7
  {
    id: 'w2-voc-7-3',
    lesson: 7,
    category: 'vocab_fill',
    sourceRef: '教材 P.82 · 五、(一) 3',
    prompt: {
      zh: '本月底以前，如未能将货款（　　），我方将按合同规定向您方提出索赔。',
      pinyin: 'Rú wèinéng jiāng huòkuǎn ( )...',
      vi: 'Điền từ thích hợp:',
    },
    options: [
      { key: 'A', text: { zh: '结清', pinyin: 'jiéqīng', vi: 'thanh toán hết' } },
      { key: 'B', text: { zh: '缓解', pinyin: 'huǎnjiě', vi: 'giảm bớt' } },
      { key: 'C', text: { zh: '积压', pinyin: 'jīyā', vi: 'tồn đọng' } },
      { key: 'D', text: { zh: '珍视', pinyin: 'zhēnshì', vi: 'trân trọng' } },
    ],
    answer: 'A',
    explanation: { zh: '“将货款结清”是固定搭配。', pinyin: 'Jiāng huòkuǎn jiéqīng.', vi: '结清 (kết toán, thanh toán hết).' },
  },

  // Bài 8
  {
    id: 'w2-voc-8-10',
    lesson: 8,
    category: 'vocab_fill',
    sourceRef: '教材 P.94 · 五、(一) 10',
    prompt: {
      zh: '董事会对公司总收入的减少（　　）关注。',
      pinyin: 'Dǒngshìhuì duì gōngsī zǒng shōurù de jiǎnshǎo ( ) guānzhù.',
      vi: 'Điền từ thích hợp:',
    },
    options: [
      { key: 'A', text: { zh: '甚为', pinyin: 'shènwéi', vi: 'vô cùng, cực kỳ' } },
      { key: 'B', text: { zh: '开往', pinyin: 'kāiwǎng', vi: 'đi tới' } },
      { key: 'C', text: { zh: '附上', pinyin: 'fùshàng', vi: 'đính kèm' } },
      { key: 'D', text: { zh: '收悉', pinyin: 'shōuxī', vi: 'nhận được' } },
    ],
    answer: 'A',
    explanation: { zh: '“甚为关注”意为非常关注。', pinyin: 'Shènwéi guānzhù.', vi: '甚为关注 (vô cùng quan tâm).' },
  },

  // Bài 9
  {
    id: 'w2-voc-9-1',
    lesson: 9,
    category: 'vocab_fill',
    sourceRef: '教材 P.104 · 五、(一) 1',
    prompt: {
      zh: '该品牌的销售网络已经（　　）全国三十多个省市。',
      pinyin: 'Gāi pǐnpái de xiāoshòu wǎngluò yǐjīng ( ) quánguó...',
      vi: 'Điền từ thích hợp:',
    },
    options: [
      { key: 'A', text: { zh: '覆盖', pinyin: 'fùgài', vi: 'bao phủ' } },
      { key: 'B', text: { zh: '投保', pinyin: 'tóubǎo', vi: 'mua bảo hiểm' } },
      { key: 'C', text: { zh: '垫付', pinyin: 'diànfù', vi: 'ứng trước' } },
      { key: 'D', text: { zh: '盗窃', pinyin: 'dàoqiè', vi: 'trộm cắp' } },
    ],
    answer: 'A',
    explanation: { zh: '“销售网络覆盖全国”是常见搭配。', pinyin: 'Fùgài quánguó.', vi: '覆盖 (bao phủ).' },
  },
  {
    id: 'w2-voc-9-9',
    lesson: 9,
    category: 'vocab_fill',
    sourceRef: '教材 P.105 · 五、(一) 9',
    prompt: {
      zh: '公司为员工购买医疗保险，以便他们在生病时（　　）经济压力。',
      pinyin: 'Yǐbiàn tāmen zài shēngbìng shí ( ) jīngjì yālì.',
      vi: 'Điền từ thích hợp:',
    },
    options: [
      { key: 'A', text: { zh: '免受', pinyin: 'miǎnshòu', vi: 'tránh khỏi (chịu...)' } },
      { key: 'B', text: { zh: '破碎', pinyin: 'pòsuì', vi: 'vỡ' } },
      { key: 'C', text: { zh: '碰撞', pinyin: 'pèngzhuàng', vi: 'va đập' } },
      { key: 'D', text: { zh: '雨淋', pinyin: 'yǔlín', vi: 'ướt mưa' } },
    ],
    answer: 'A',
    explanation: { zh: '“免受经济压力”意为避免遭受经济压力。', pinyin: 'Miǎnshòu jīngjì yālì.', vi: '免受 (tránh bị).' },
  },

  // Bài 10
  {
    id: 'w2-voc-10-3',
    lesson: 10,
    category: 'vocab_fill',
    sourceRef: '教材 P.119 · 五、(一) 3',
    prompt: {
      zh: '（　　）是用来识别纳税人的号码，可以说是个人或公司、组织的第二张身份证。',
      pinyin: '( ) shì yònglái shíbié nàshuìrén de hàomǎ.',
      vi: 'Điền từ thích hợp:',
    },
    options: [
      { key: 'A', text: { zh: '税号', pinyin: 'shuìhào', vi: 'mã số thuế' } },
      { key: 'B', text: { zh: '罚息', pinyin: 'fáxī', vi: 'lãi phạt' } },
      { key: 'C', text: { zh: '违约金', pinyin: 'wéiyuējīn', vi: 'tiền phạt vi phạm' } },
      { key: 'D', text: { zh: '裁决', pinyin: 'cáijué', vi: 'phán quyết' } },
    ],
    answer: 'A',
    explanation: { zh: '“税号”即纳税人识别号（Mã số thuế）。', pinyin: 'Shuìhào.', vi: '税号 (mã số thuế).' },
  },
  {
    id: 'w2-voc-10-9',
    lesson: 10,
    category: 'vocab_fill',
    sourceRef: '教材 P.119 · 五、(一) 9',
    prompt: {
      zh: '双方经过多轮谈判仍然（　　），只好暂时中止合作。',
      pinyin: 'Shuāngfāng jīngguò duō lún tánpàn réngrán ( )...',
      vi: 'Điền từ thích hợp:',
    },
    options: [
      { key: 'A', text: { zh: '无果', pinyin: 'wúguǒ', vi: 'không có kết quả' } },
      { key: 'B', text: { zh: '转售', pinyin: 'zhuǎnshòu', vi: 'bán lại' } },
      { key: 'C', text: { zh: '索偿', pinyin: 'suǒcháng', vi: 'đòi bồi thường' } },
      { key: 'D', text: { zh: '执', pinyin: 'zhí', vi: 'giữ' } },
    ],
    answer: 'A',
    explanation: { zh: '“谈判无果”意为谈判没有结果。', pinyin: 'Tánpàn wúguǒ.', vi: '无果 (không có kết quả).' },
  },
];
