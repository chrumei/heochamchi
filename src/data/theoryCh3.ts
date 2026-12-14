import { ChapterTheory } from '../types/study';

export const CH3_THEORY: ChapterTheory = {
  chapter: 3,
  title: {
    zh: '第三章：文 字',
    pinyin: 'Dì sān zhāng: Wénzì',
    vi: 'Chương 3: Văn tự (Chữ Hán & Bút thuận · P.68–100)',
  },
  subtitle: {
    zh: '3.1 汉字概述 · 3.2 汉字字体 · 3.3 造字法 · 3.4 现代结构与笔顺 · 3.5 整理 · 3.6 标准化',
    pinyin: '3.1 Gàishù · 3.2 Zìtǐ · 3.3 Zàozìfǎ · 3.4 Jiégòu bǐshùn · 3.5 Zhěnglǐ · 3.6 Biāozhǔnhuà',
    vi: 'Sắp xếp chuẩn 100% theo Mục lục sách (3.1–3.6) để tra soát từng mục và số trang',
  },
  weightTag: '笔顺必考',
  colorScheme: {
    bg: '#FAF5FF',
    border: '#E9D5FF',
    accent: '#7E22CE',
    badgeBg: '#F3E8FF',
    badgeText: '#6B21A8',
  },
  sections: [
    // =========================================================================
    // 3.1 汉字概述 (P.68–71)
    // =========================================================================
    {
      id: 'ch3-s1',
      pageTag: 'P.68–71',
      title: {
        zh: '3.1 汉字概述',
        pinyin: '3.1 Hànzì gàishù',
        vi: '3.1 Khái quát về Chữ Hán (P.68–71)',
      },
      summary: {
        zh: '本节按书目分：3.1.1 文字和语言（文字从属于语言，有形/音/义三要素）、3.1.2 汉字的性质（表意兼表音的语素—音节文字）、3.1.3 汉字的特点（5大优点 + 3大缺点）。',
        pinyin: '3.1.1 Wénzì hé yǔyán · 3.1.2 Hànzì de xìngzhì · 3.1.3 Hànzì de tèdiǎn.',
        vi: 'Gồm đúng 3 mục sách: 3.1.1 Chữ viết & Ngôn ngữ (Hình–Âm–Nghĩa), 3.1.2 Tính chất chữ Hán (hình vị–âm tiết, cổ biểu ý/hiện đại ý âm), 3.1.3 Đặc điểm (5 ưu điểm + 3 nhược điểm).',
        hybrid: 'Đủ 3 tiểu mục sách (P.68–71): 3.1.1 文字和语言 · 3.1.2 汉字的性质 (语素—音节 / 意音) · 3.1.3 特点 (5优+3缺).',
      },
      points: [
        {
          zh: '3.1.1 文字是记录语言的书写符号系统，从属于语言、约定俗成，是最重要的辅助性交际工具，突破时间与空间限制；汉字具有形、音、义三要素。',
          pinyin: 'Wénzì shì shūxiě fúhào xìtǒng, fǔzhùxìng jiāojì gōngjù, jùyǒu xíng, yīn, yì.',
          vi: '3.1.1 Chữ viết phụ thuộc vào ngôn ngữ, là công cụ giao tiếp bổ trợ quan trọng nhất vượt không gian và thời gian; chữ Hán gồm 3 yếu tố Hình–Âm–Nghĩa.',
        },
        {
          zh: '3.1.2 汉字是世界上持续使用时间最长的文字。按记录单位是语素—音节文字（90%以上记语素，几乎100%记音节）；按表达方式，古代是表意文字，现代是意音文字。',
          pinyin: 'Yǔsù—yīnjié wénzì; gǔdài biǎoyì, xiàndài yìyīn wénzì.',
          vi: '3.1.2 Chữ Hán dùng liên tục lâu nhất thế giới. Theo đơn vị là văn tự hình vị–âm tiết; theo biểu đạt: cổ đại biểu ý, hiện đại ý–âm.',
        },
        {
          zh: '3.1.3 优点（5点）：形音义结合体、孳生能力强、构词能力强、超越时代、超越方言；缺点（3点）：数量多、结构复杂（560基础部件）、缺乏完备表音系统。',
          pinyin: 'Yōudiǎn (5): xíng yīn yì, zīshēng, gòucí, chāoyuè shídài/fāngyán; Quēdiǎn (3).',
          vi: '3.1.3 5 ưu điểm (Hình-âm-nghĩa, sinh chữ, cấu tạo từ, vượt thời đại, vượt phương ngôn) + 3 nhược điểm (số lượng nhiều, cấu trúc phức tạp, thiếu hệ thống biểu âm hoàn bị).',
        },
      ],
      examTrap: {
        zh: '高频陷阱：① “汉字是只表意不表音的文字” → 错（现代汉字80%以上为形声字，声旁能表音，应为意音文字/表意体系）；② 汉字总数统计在8万以上，《汉语大字典》收 54,678 个，常用+次常用字共 3,500 个；③ 记录多音节语素（如 蜻蜓）或音译词的单个汉字无独立字义。',
        pinyin: 'Hànzì fēi "zhǐ biǎoyì bù biǎoyīn"; zǒngshù 8 wàn+, chángyòngzì 3,500.',
        vi: 'Bẫy thi: Câu “chữ Hán CHỈ biểu ý không biểu âm” → SAI! Tổng chữ thống kê >8 vạn (Hán ngữ Đại tự điển 54.678, thông dụng 3.500). Chữ ghi từ đơn âm tiết đa âm như 蜻 / 蜓 đứng riêng không có nghĩa.',
        hybrid: 'Bẫy 3.1: “只表意不表音” [SAI] ｜ 总数 >8万 (大字典 54,678 · 常用 3,500) ｜ 蜻 / 蜓 / 音译字 đơn lẻ không mang nghĩa chữ.',
      },
      structured: {
        quickAnchor: {
          title: {
            zh: '3.1 汉字概述 10秒速记',
            pinyin: '3.1 Sùjì kuàngjià',
            vi: 'Khung nhớ nhanh 3.1 (P.68–71)',
            hybrid: 'Khung nhớ nhanh 3.1 (3 tiểu mục chuẩn sách):',
          },
          lines: [
            {
              label: { zh: '3.1.1–2 性质', pinyin: 'Xìngzhì', vi: '3.1.1–2 Bản chất', hybrid: '3.1.1–2 文字语言 · 性质' },
              formula: {
                zh: '辅助性交际工具 · 形音义统一 ｜ 单位=语素—音节(90%/100%) ｜ 方法=古表意·今意音',
                pinyin: 'Fǔzhù jiāojì · xíng yīn yì ｜ Yǔsù—yīnjié · gǔ biǎoyì / jīn yìyīn',
                vi: 'Công cụ giao tiếp bổ trợ · Hình-Âm-Nghĩa ｜ Đơn vị=Hình vị–Âm tiết ｜ Cổ=Biểu ý · Nay=Ý–Âm',
                hybrid: '辅助交际 · 形音义 ｜ 单位: 语素—音节(90%/100%) ｜ 方法: 古表意 · 今意音(表意体系)',
              },
            },
            {
              label: { zh: '3.1.3.1 优点(5)', pinyin: 'Yōudiǎn (5)', vi: '3.1.3.1 Ưu điểm (5)', hybrid: '3.1.3.1 五大优点' },
              formula: {
                zh: '形音义结合 + 孳生强 + 构词强 + 超越时代(读《论语》) + 超越方言(七大方言互通)',
                pinyin: 'Xíng yīn yì + zīshēng + gòucí + chāoyuè shídài + chāoyuè fāngyán',
                vi: 'Hình-âm-nghĩa + Sinh chữ mạnh + Ghép từ mạnh + Vượt thời đại + Vượt phương ngôn',
                hybrid: '形音义结合 + 孳生强 + 构词强 + 超越时代(nghĩa đổi chậm) + 超越方言(đọc khác viết chung)',
              },
            },
            {
              label: { zh: '3.1.3.2 缺点(3)', pinyin: 'Quēdiǎn (3)', vi: '3.1.3.2 Nhược điểm (3)', hybrid: '3.1.3.2 三大缺点' },
              formula: {
                zh: '数量多(总8万+/大字典54,678/通用7,000/常用3,500) + 结构复杂(560基础部件) + 缺完备表音',
                pinyin: 'Shùliàng duō + jiégòu fùzá (560) + quēfá biǎoyīn xìtǒng',
                vi: 'Số lượng nhiều (tổng 8 vạn+/54.678/7.000/3.500) + Phức tạp (560 bộ kiện) + Thiếu hệ biểu âm hoàn bị',
                hybrid: '数量多(8万+/54,678/7,000/3,500) + 结构复杂(560基础部件) + 缺完备表音系统',
              },
            },
          ],
        },
        blocks: [
          {
            id: 'ch3-3-1-1',
            code: '3.1.1–3.1.2',
            pageTag: 'P.68–69',
            title: { zh: '文字与语言 & 汉字的双重性质', pinyin: 'Wénzì yǔ yǔyán & xìngzhì', vi: 'Chữ viết, Ngôn ngữ & Tính chất chữ Hán', hybrid: '3.1.1–2 文字与语言 & 汉字性质' },
            badge: { zh: '核心概念', vi: 'Cốt lõi' },
            definition: {
              zh: '世界文字大类分“表意文字”与“表音/拼音文字”两类（期中卷）；具体而言，汉字是“表意兼表音的语素—音节文字”',
              pinyin: 'Biǎoyì wénzì vs biǎoyīn wénzì; biǎoyì jiān biǎoyīn de yǔsù—yīnjié wénzì.',
              vi: 'Khái quát chia văn tự thế giới thành Biểu ý vs Biểu âm (đề giữa kỳ); cụ thể, chữ Hán hiện đại là “văn tự hình vị–âm tiết biểu ý kiêm biểu âm”',
              hybrid: 'Thế giới chia 2 hệ: 表意 vs 表音(拼音) ｜ Cụ thể: 汉字 = 表意兼表音的语素—音节文字 ★.',
            },
            columns: 3,
            cards: [
              {
                id: 'ch3-3-1-1-c1',
                tag: '3.1.1',
                title: { zh: '文字从属于语言（辅助交际工具）', pinyin: 'Wénzì cóngshǔ yú yǔyán', vi: 'Chữ phụ thuộc ngôn ngữ', hybrid: '文字 = 辅助性交际工具' },
                core: {
                  zh: '语言是基础（有无文字都能口头交际），文字将口语转为书面语，打破时间空间限制、促进规范化',
                  pinyin: 'Tūpò shíkōng xiànzhì, cùjìn guīfànhuà.',
                  vi: 'Ngôn ngữ là nền tảng; chữ viết chuyển khẩu ngữ thành văn viết, vượt rào cản thời gian–không gian, giúp chuẩn hóa ngôn ngữ',
                  hybrid: 'Từ thuộc 语言 · Chuyển khẩu ngữ→văn viết · Vượt 时间/空间 · Hình-Âm-Nghĩa thống nhất',
                },
              },
              {
                id: 'ch3-3-1-1-c2',
                tag: '3.1.2(上)',
                title: { zh: '记录单位：语素—音节文字', pinyin: 'Yǔsù—yīnjié wénzì', vi: 'Đơn vị: Hình vị–Âm tiết', hybrid: '按记录单位：语素—音节文字' },
                core: {
                  zh: '90%以上汉字记录一个语素，几乎100%记录一个音节；但同音字多（同一音节写为不同汉字）',
                  pinyin: '90%+ jì yǔsù, 100% jì yīnjié.',
                  vi: '>90% ghi 1 hình vị, ~100% ghi 1 âm tiết; khác chữ âm tiết thuần ở chỗ 1 âm tiết viết nhiều chữ',
                  hybrid: '90%+ ghi 语素 · ~100% ghi 音节 ｜ Khác âm tiết thuần: 1 âm dǎo → 岛 / 倒 / 导 / 捣 / 蹈 / 祷',
                },
                example: { zh: '“岛”在“岛国/海岛”中均为语素；dǎo 对应 岛/倒/导/捣/蹈/祷', pinyin: 'dǎo: dǎo, dào, dǎo...', vi: '岛 là 1 hình vị, nhưng âm dǎo ứng với 岛, 倒, 导, 捣, 蹈, 祷', hybrid: 'VD: 岛 (1 hình vị & âm dǎo) vs 倒 / 导 / 捣 / 蹈 / 祷' },
                tone: 'accent',
              },
              {
                id: 'ch3-3-1-1-c3',
                tag: '3.1.2(下)',
                title: { zh: '表达方法：古表意 → 今意音', pinyin: 'Gǔ biǎoyì → jīn yìyīn', vi: 'Biểu đạt: Cổ biểu ý → Nay ý–âm', hybrid: '按表达方式：古表意 → 今意音' },
                core: {
                  zh: '古代汉字字形不含表音成分（表意文字）；现代汉字表音成分大增（意音文字），简称“语素文字”或“意音文字”',
                  pinyin: 'Gǔ biǎoyì wénzì; xiàndài yìyīn wénzì.',
                  vi: 'Chữ Hán cổ là chữ biểu ý; chữ Hán hiện đại có nhiều yếu tố biểu âm (hình thanh) nên là chữ ý–âm',
                  hybrid: 'Cổ đại = 表意文字 (chưa có thanh bàng) ｜ Hiện đại = 意音文字 (hình thanh tăng mạnh)',
                },
                example: { zh: '陷阱：“汉字是只表意不表音的文字” → 错！（期中第11题）', pinyin: 'Bù shì zhǐ biǎoyì bù biǎoyīn.', vi: 'Bẫy giữa kỳ #11: “Chữ Hán chỉ biểu ý không biểu âm” → SAI!', hybrid: 'Bẫy đề GK #11: “只表意不表音” [SAI vì hiện đại >80% hình thanh]' },
                tone: 'negative',
              },
            ],
          },
          {
            id: 'ch3-3-1-2',
            code: '3.1.3',
            pageTag: 'P.69–71',
            title: { zh: '汉字的五大优点与三大缺点', pinyin: 'Wǔ dà yōudiǎn yǔ sān dà quēdiǎn', vi: '5 Ưu điểm & 3 Nhược điểm của Chữ Hán', hybrid: '3.1.3 汉字特点：5 大优点 vs 3 大缺点' },
            badge: { zh: '5优 · 3缺', vi: '5 ưu · 3 nhược' },
            columns: 2,
            groups: [
              {
                id: 'ch3-3-1-2-g1',
                code: '3.1.3.1',
                title: { zh: '五大优点', pinyin: 'Wǔ dà yōudiǎn', vi: '5 Ưu điểm', hybrid: '3.1.3.1 优点 (5 điểm)' },
                countTag: { zh: '5点', vi: '5 điểm' },
                items: [
                  {
                    id: 'ch3-3-1-2-c1',
                    tag: '(1)–(3)',
                    title: { zh: '形音义结合 · 孳生力强 · 构词力强', pinyin: 'Xíng yīn yì · zīshēng · gòucí', vi: 'Hình-âm-nghĩa · Sinh chữ · Ghép từ', hybrid: '(1) 形音义 · (2) 孳生 · (3) 构词' },
                    core: {
                      zh: '① 形音义结合（多音节语素与音译字例外）；② 笔画偏旁组合造字力强；③ 单字自由组合成复合词适应现代需要',
                      pinyin: 'Xíng yīn yì, zīshēng nénglì qiáng, gòucí nénglì qiáng.',
                      vi: '① Hội đủ hình-âm-nghĩa (trừ chữ ghi âm tiết đa âm/phiên âm); ② Tổ hợp nét/bộ tạo nhiều chữ; ③ Ghép từ phức linh hoạt',
                      hybrid: '① 形音义 (trừ 蜻蜓/音译字) · ② 笔画偏旁孳生强 · ③ 自由组合复合词强',
                    },
                    tone: 'positive',
                  },
                  {
                    id: 'ch3-3-1-2-c2',
                    tag: '(4)–(5)',
                    title: { zh: '超越时代 & 超越方言', pinyin: 'Chāoyuè shídài & chāoyuè fāngyán', vi: 'Vượt thời đại & Vượt phương ngôn', hybrid: '(4) 超越时代 & (5) 超越方言' },
                    core: {
                      zh: '超时代：语素义演变比语音慢，现代人可直读两千年前《论语》《孟子》；超方言：七大方言读音异但书面汉字通用',
                      pinyin: 'Yǔsù yì biàn màn; qī fāngyán shūmiànyǔ hùtōng.',
                      vi: 'Vượt thời đại: nghĩa đổi chậm hơn âm nên đọc được sách cổ 2.000 năm; Vượt phương ngôn: phát âm khác nhưng viết chung chữ vẫn hiểu',
                      hybrid: '超时代 (nghĩa đổi chậm → đọc《论语》) · 超方言 (7 phương ngôn đọc khác vẫn thông văn viết)',
                    },
                    tone: 'positive',
                  },
                ],
              },
              {
                id: 'ch3-3-1-2-g2',
                code: '3.1.3.2',
                title: { zh: '三大缺点', pinyin: 'Sān dà quēdiǎn', vi: '3 Nhược điểm', hybrid: '3.1.3.2 缺点 (3 điểm)' },
                countTag: { zh: '3点', vi: '3 điểm' },
                items: [
                  {
                    id: 'ch3-3-1-2-c3',
                    tag: '(1)',
                    title: { zh: '数量多（各字表核心数字 ★）', pinyin: 'Shùliàng duō', vi: 'Số lượng quá lớn (các mốc số)', hybrid: '(1) 数量多 (Mốc số hay thi ★)' },
                    core: {
                      zh: '《汉语大字典》54,678字；《现代汉语通用字表》7,000字；《现代汉语常用字表》常用2,500 + 次常用1,000 = 3,500字',
                      pinyin: '54,678 / 7,000 / 3,500.',
                      vi: 'Hán ngữ Đại tự điển: 54.678; Thông dụng tự biểu: 7.000; Thường dụng tự biểu: 2.500 + 1.000 = 3.500 (tổng thống kê >8 vạn)',
                      hybrid: '总 >8万 ｜ 《汉语大字典》54,678 ｜ 《通用字表》7,000 ｜ 《常用字表》2,500+1,000 = 3,500',
                    },
                    tone: 'negative',
                  },
                  {
                    id: 'ch3-3-1-2-c4',
                    tag: '(2)–(3)',
                    title: { zh: '结构复杂 & 缺乏完备表音系统', pinyin: 'Jiégòu fùzá & quē biǎoyīn', vi: 'Cấu trúc phức tạp & Thiếu hệ biểu âm', hybrid: '(2) 结构复杂 & (3) 缺表音系统' },
                    core: {
                      zh: '② 现代汉字基础部件多达 560 个且组合方式繁多；③ 虽为意音文字，见生字仍不一定能读准音',
                      pinyin: 'Jīchǔ bùjiàn 560 gè; jiàn shēngzì bù yīdìng néng dúzhǔn.',
                      vi: '② Bộ kiện cơ bản tới 560, cách ghép đa dạng; ③ Thấy chữ lạ không chắc đọc đúng âm dù có thanh bàng',
                      hybrid: '② 基础部件 560 个, tổ hợp phức tạp · ③ Gặp chữ lạ khó đoán đúng âm',
                    },
                    tone: 'negative',
                  },
                ],
              },
            ],
          },
        ],
      },
    },

    // =========================================================================
    // 3.2 汉字的字体 (P.71–83)
    // =========================================================================
    {
      id: 'ch3-s2',
      pageTag: 'P.71–83',
      title: {
        zh: '3.2 汉字的字体',
        pinyin: '3.2 Hànzì de zìtǐ',
        vi: '3.2 Các thể chữ Hán & Diễn biến (P.71–83)',
      },
      summary: {
        zh: '本节包含：3.2.1 汉字的形成（半坡/大汶口陶器符号与甲骨文）、3.2.2 汉字字体的演变（古汉字5体→近现代汉字4体，“隶书”为分水岭）、3.2.3 现行汉字字体（楷/行与印刷体）。',
        pinyin: '3.2.1 Xíngchéng · 3.2.2 Zìtǐ yǎnbiàn · 3.2.3 Xiànxíng zìtǐ.',
        vi: 'Gồm đúng 3 mục sách: 3.2.1 Hình thành chữ Hán, 3.2.2 Diễn biến thể chữ (Cổ Hán tự → Cận hiện đại, Lệ thư là ranh giới), 3.2.3 Thể chữ hiện hành & kiểu in ấn.',
        hybrid: 'Đủ 3 tiểu mục sách (P.71–83): 3.2.1 形成 · 3.2.2 演变 (古5体→近现代4体, 隶书=分水岭★) · 3.2.3 现行字体.',
      },
      points: [
        {
          zh: '3.2.1 汉字起源可追溯到五六千年前（陕西西安半坡、山东大汶口刻划符号），最早成体系的古代汉字资料是三千多年前（1899年发现）的商代甲骨文。',
          pinyin: 'Bànpō (5–6000 nián), Dàwènkǒu (5000+ nián); Jiǎgǔwén shì zuìzǎo chéngtǐxì wénzì.',
          vi: '3.2.1 Ký hiệu gốm Bán Pha/Đại Vấn Khẩu (5–6 nghìn năm); Giáp cốt văn (phát hiện 1899 tại An Dương) là văn tự thành hệ thống sớm nhất.',
        },
        {
          zh: '3.2.2 古汉字（甲骨文、金文、大篆、六国文字、小篆） → 近现代汉字（隶书、楷书、草书、行书）。正统字体：甲、金、小篆、隶、楷；辅助字体：草、行；分水岭：隶书（隶变）。',
          pinyin: 'Gǔ Hànzì (5) → Jìnxiàndài (4); zhèngtǒng (5), fǔzhù (2); fēnshuǐlǐng = lìshū.',
          vi: '3.2.2 Cổ (Giáp, Kim, Đại triện, Lục quốc, Tiểu triện) → Cận hiện đại (Lệ, Khải, Thảo, Hành). Chính thống: Giáp-Kim-Tiểu triện-Lệ-Khải; ranh giới cổ-kim: Lệ thư.',
        },
        {
          zh: '3.2.3 现行正式字体是楷书，通用辅助字体是行书。印刷常用宋体（正文）、仿宋体、楷体、黑体（标题）；字号从大到小由初号到八号。',
          pinyin: 'Zhèngshì: kǎishū; fǔzhù: xíngshū; zhèngwén Sòngtǐ, biāotí Hēitǐ.',
          vi: '3.2.3 Chính thức hiện hành: Khải thư; bổ trợ: Hành thư. In ấn: nội dung dùng Tống thể, tiêu đề dùng Hắc thể.',
        },
      ],
      examTrap: {
        zh: '高频陷阱：① 秦始皇统一文字（首次以行政命令推行）用的是“小篆”，不是隶书；② 战国第一次大变革是“大篆被六国文字取代”（P.96 Đ/S #5=√）；③ 隶变使汉字失去象形传统；④ 狂草丧失交际价值，仅作书法艺术。',
        pinyin: 'Qín Shǐhuáng tǒngyī yòng Xiǎozhuàn (fēi Lìshū); Kuángcǎo shīqù jiāojì jiàzhí.',
        vi: 'Bẫy thi: Tần Thủy Hoàng thống nhất chữ dùng 小篆 (KHÔNG phải Lệ thư); Chiến Quốc cải cách lần 1 là chữ Lục quốc thay Đại triện (P.96 #5 = √); Cuồng thảo mất giá trị giao tiếp.',
        hybrid: 'Bẫy 3.2: 秦统一 = 小篆 (KHÔNG phải 隶书!) ｜ 战国变革 = 六国文字 thay 大篆 (P.96 #5=√) ｜ 狂草 mất giá trị giao tiếp.',
      },
      structured: {
        quickAnchor: {
          title: {
            zh: '3.2 汉字的字体 10秒速记',
            pinyin: '3.2 Sùjì kuàngjià',
            vi: 'Khung nhớ nhanh 3.2 (P.71–83)',
            hybrid: 'Khung nhớ nhanh 3.2 (Diễn biến & Vai trò):',
          },
          lines: [
            {
              label: { zh: '3.2.1 起源', pinyin: 'Qǐyuán', vi: '3.2.1 Khởi nguồn', hybrid: '3.2.1 形成' },
              formula: {
                zh: '半坡(5–6千年) · 大汶口(5千年+) → 最早成体系：1899安阳小屯村 甲骨文',
                pinyin: 'Bànpō · Dàwènkǒu → Jiǎgǔwén (1899)',
                vi: 'Bán Pha · Đại Vấn Khẩu → Chữ thành hệ thống sớm nhất: Giáp cốt văn (1899)',
                hybrid: '半坡/大汶口 (5–6 nghìn năm) → 成体系最早 = 甲骨文 (1899 小屯村)',
              },
            },
            {
              label: { zh: '3.2.2 演变链', pinyin: 'Yǎnbiàn liàn', vi: '3.2.2 Chuỗi diễn biến', hybrid: '3.2.2 古5体 → 隶变 → 近现代4体' },
              formula: {
                zh: '[古] 甲骨(商) → 金文(周) → 大篆(秦) / 六国文字 → 小篆(秦统一) ｜ 【隶变分水岭】 ｜ [近现] 隶书 → 楷书 / 草书 / 行书',
                pinyin: 'Jiǎ → Jīn → Dàzhuàn/Liùguó → Xiǎozhuàn | Lìbiàn | Lì → Kǎi/Cǎo/Xíng',
                vi: '[Cổ] Giáp → Kim → Đại triện/Lục quốc → Tiểu triện ｜ [Lệ biến] ｜ [Cận-nay] Lệ → Khải / Thảo / Hành',
                hybrid: '古[甲→金→大篆/六国→小篆] ｜ 【隶变分水岭★】 ｜ 近现[隶→楷/草/行] ｜ 动力=实用',
              },
            },
            {
              label: { zh: '3.2.3 现行·印刷', pinyin: 'Xiànxíng · Yìnshuā', vi: '3.2.3 Hiện hành & In', hybrid: '3.2.3 现行 & 印刷体' },
              formula: {
                zh: '正式=楷书 · 辅助=行书 ｜ 印刷：正文=宋体 · 标题=黑体 (初号→八号) · 3特点=笔画简/异体废/字形一致',
                pinyin: 'Kǎishū / Xíngshū ｜ Sòngtǐ (zhèngwén) · Hēitǐ (biāotí)',
                vi: 'Chính thức=Khải · Bổ trợ=Hành ｜ In ấn: Nội dung=Tống thể · Tiêu đề=Hắc thể',
                hybrid: '正式=楷书 · 辅助=行书 ｜ 正文=宋体 · 标题=黑体 (初号→八号)',
              },
            },
          ],
        },
        blocks: [
          {
            id: 'ch3-3-2-1',
            code: '3.2.1–3.2.2',
            pageTag: 'P.71–81',
            title: { zh: '汉字字体的演变（古汉字阶段 vs 近现代阶段）', pinyin: 'Hànzì zìtǐ de yǎnbiàn', vi: 'Diễn biến 9 thể chữ (Cổ Hán tự vs Cận hiện đại)', hybrid: '3.2.1–2 字体演变 (古汉字 5 体 → 近现代 4 体)' },
            badge: { zh: '5古 + 4近现', vi: '9 thể chữ' },
            definition: {
              zh: '正统地位（5种）：甲骨文、金文、小篆、隶书、楷书；辅助字体：草书、行书；五大变革内在动力：“实用”（P.95 #10）',
              pinyin: 'Zhèngtǒng: jiǎ, jīn, xiǎozhuàn, lì, kǎi; nèizài dònglì: shíyòng.',
              vi: '5 thể chính thống: Giáp, Kim, Tiểu triện, Lệ, Khải; 2 thể bổ trợ: Thảo, Hành; động lực biến đổi nội tại: TÍNH THỰC DỤNG (实用)',
              hybrid: '正统 5 体(甲·金·小篆·隶·楷) ｜ 辅助 2 体(草·行) ｜ 演变内在动力 = 实用 ★.',
            },
            columns: 2,
            groups: [
              {
                id: 'ch3-3-2-1-g1',
                code: '古汉字',
                title: { zh: '古汉字阶段（象形传统）', pinyin: 'Gǔ Hànzì jiēduàn', vi: 'Giai đoạn Cổ Hán tự (5 thể)', hybrid: '古汉字阶段 (甲·金·大篆·六国·小篆)' },
                countTag: { zh: '5体', vi: '5 thể' },
                items: [
                  {
                    id: 'ch3-3-2-1-c1',
                    tag: '3.2.2.1',
                    title: { zh: '甲骨文（商代后期 · 前14–11世纪）', pinyin: 'Jiǎgǔwén', vi: 'Giáp cốt văn (Sớm nhất thành hệ thống)', hybrid: '甲骨文 · 1899 小屯村 (殷墟/卜辞/殷契)' },
                    core: {
                      zh: '最早成体系文字，刻于龟甲兽骨（殷墟文字/卜辞/殷契/契文）；已发掘16万+片、约4,500单字（已识约1,700）。特点：图画味浓、笔画细硬、未全定型、大小不一、有合文与表音成分',
                      pinyin: 'Zuìzǎo chéngtǐxì; 16 wàn+ piàn, 4,500 zì.',
                      vi: 'Thành hệ thống sớm nhất, khắc mai rùa xương thú; >16 vạn mảnh, ~4.500 chữ (~1.700 giải mã); nét mảnh cứng, chưa định hình, to nhỏ không đều',
                      hybrid: '成体系最早 · 16万+片 / 4,500字(识1,700) · 图画味浓/细硬/未定型/有合文 & 表音',
                    },
                    tone: 'accent',
                  },
                  {
                    id: 'ch3-3-2-1-c2',
                    tag: '3.2.2.2',
                    title: { zh: '金文（周代 · 钟鼎文）', pinyin: 'Jīnwén (Zhōngdǐngwén)', vi: 'Kim văn / Chung đỉnh văn', hybrid: '金文 · 周代青铜器 (钟鼎文)' },
                    core: {
                      zh: '铸于商周青铜器（西周最盛），周代标准字体；已发现3,000+字（考释2,000+）。特点：象形减弱趋线条化、笔画圆肥、定型提高、整体竖长且均匀一致',
                      pinyin: 'Zhōudài tōngxíng biāozhǔn; bǐhuà yuánféi.',
                      vi: 'Đúc trên đồ đồng thời Chu (Tây Chu thịnh nhất); >3.000 chữ; nét tròn béo, dáng thuôn dài đều đặn, ít tượng hình hơn Giáp cốt',
                      hybrid: '周代标准 · 3,000+字 · 趋线条化/笔画圆肥/竖长均匀',
                    },
                  },
                  {
                    id: 'ch3-3-2-1-c3',
                    tag: '3.2.2.3–4',
                    title: { zh: '大篆（秦国） & 六国文字（战国）', pinyin: 'Dàzhuàn & Liùguó wénzì', vi: 'Đại triện & Chữ Lục quốc', hybrid: '大篆 (籀文/石鼓文) · 六国文字 (第一次大变革)' },
                    core: {
                      zh: '大篆：春秋战国秦国字体，以籀文（《史籀篇》）和石鼓文为代表，均称工整；六国文字：齐/楚/燕/韩/赵/魏用字（写法不一、简体流行、出现鸟虫书）',
                      pinyin: 'Dàzhuàn (Zhòuwén/Shígǔwén); Liùguó (Qí/Chǔ/Yān/Hán/Zhào/Wèi).',
                      vi: 'Đại triện (nước Tần: Trứu văn, Thạch cổ văn); Lục quốc (6 nước Chiến Quốc thay Đại triện → dị thể nhiều, xuất hiện Điểu trùng thư)',
                      hybrid: '大篆=秦(籀文/石鼓文) ｜ 六国(齐楚燕韩赵魏)=战国大变革取代大篆, 简体/鸟虫书',
                    },
                  },
                  {
                    id: 'ch3-3-2-1-c4',
                    tag: '3.2.2.5',
                    title: { zh: '小篆（秦代 · 秦篆）', pinyin: 'Xiǎozhuàn', vi: 'Tiểu triện (Tần thống nhất)', hybrid: '小篆 ★ · 秦始皇统一文字 (《说文解字》9,353字)' },
                    core: {
                      zh: '秦始皇首次以行政命令在大篆基础上推行的标准字体，古汉字最后阶段；许慎《说文解字》9,353字多以小篆为字头。特点：笔画线条化、粗细一致、方块竖长、结构统一',
                      pinyin: 'Qín Shǐhuáng tǒngyī; gǔ Hànzì zuìhòu jiēduàn; Shuōwén Jiězì.',
                      vi: 'Tần Thủy Hoàng ban hành chuẩn hóa lần 1; giai đoạn cuối Cổ Hán tự; Thuyết Văn Giải Tự (9.353 chữ) lưu giữ trọn vẹn nhất',
                      hybrid: '秦朝行政统一标准 · 古汉字末期 · 《说文》9,353字头 · 圆转线条化/竖长方形',
                    },
                    tone: 'positive',
                  },
                ],
              },
              {
                id: 'ch3-3-2-1-g2',
                code: '近现代汉字',
                title: { zh: '近现代汉字阶段（隶变之后）', pinyin: 'Jìnxiàndài Hànzì jiēduàn', vi: 'Giai đoạn Cận–Hiện đại (4 thể)', hybrid: '近现代汉字阶段 (隶·楷·草·行)' },
                countTag: { zh: '4体', vi: '4体' },
                items: [
                  {
                    id: 'ch3-3-2-1-c5',
                    tag: '3.2.2.6 ★',
                    title: { zh: '隶书（古今汉字的分水岭 · 隶变）', pinyin: 'Lìshū (Fēnshuǐlǐng)', vi: 'Lệ thư (Ranh giới Cổ–Kim)', hybrid: '隶书 ★ · 古今汉字分水岭 (“隶变”)' },
                    core: {
                      zh: '由小篆简化而成，分秦隶（古隶，笔画平直带篆意）和汉隶（今隶，笔势舒展带“波磔”）。“隶变”三大变化：圆转→平直方折；改造偏旁；失去象形面貌',
                      pinyin: 'Qínlì (gǔlì) vs Hànlì (jīnlì, bōzhé); dǎpò xiàngxíng chuántǒng.',
                      vi: 'Chia Tần lệ (cổ lệ) & Hán lệ (kim lệ, có nét ba trắc 波磔). “Lệ biến” bẻ thẳng đường cong, cải tạo thiên bàng, xóa tính tượng hình → nền tảng chữ hiện đại',
                      hybrid: '秦隶(近篆) vs 汉隶(有波磔) ｜ 隶变: 圆→方折 · 改偏旁 · 破象形 (Đề P.100 #29)',
                    },
                    tone: 'accent',
                  },
                  {
                    id: 'ch3-3-2-1-c6',
                    tag: '3.2.2.7',
                    title: { zh: '楷书（真书 / 正书）', pinyin: 'Kǎishū', vi: 'Khải thư (Chuẩn lâu nhất)', hybrid: '楷书 (真书/正书) · 现行正式字体 ★' },
                    core: {
                      zh: '兴于汉末、盛于魏晋南北朝，沿用至今、通用最长的标准字体；由隶书演变，去掉波磔改平直、扁正改方正',
                      pinyin: 'Tōngyòng zuìcháng de biāozhǔn zìtǐ.',
                      vi: 'Hưng khởi cuối Hán, thịnh Ngụy Tấn Nam Bắc Triều, dùng lâu dài nhất; bỏ nét ba trắc thành ngay ngắn vuông vức',
                      hybrid: '汉末→魏晋盛 · 用最久 · 去波磔改方正 · Chính thức & In ấn phổ biến nhất (P.99 #21)',
                    },
                    tone: 'positive',
                  },
                  {
                    id: 'ch3-3-2-1-c7',
                    tag: '3.2.2.8',
                    title: { zh: '草书（章草 · 今草 · 狂草）', pinyin: 'Cǎoshū', vi: 'Thảo thư (3 giai đoạn)', hybrid: '草书：章草 (隶) → 今草 (楷) → 狂草 (唐 · 艺术)' },
                    core: {
                      zh: '章草（东汉章帝，源于隶书，带波磔、字字独立）→ 今草（东汉末，源于楷书，字字呼应）→ 狂草（唐代，一笔到底，失去交际价值，仅作书法艺术）',
                      pinyin: 'Zhāngcǎo → Jīncǎo → Kuángcǎo (shīqù jiāojì jiàzhí).',
                      vi: 'Chương thảo (từ Lệ thư, từng chữ rời) → Kim thảo (từ Khải thư, nối nét) → Cuồng thảo (Đường, mất giá trị giao tiếp)',
                      hybrid: '章草(东汉隶·字独立) → 今草(东汉末楷·呼应) → 狂草(唐·失交际价值, 纯书法)',
                    },
                  },
                  {
                    id: 'ch3-3-2-1-c8',
                    tag: '3.2.2.9',
                    title: { zh: '行书（最广的日常辅助字体）', pinyin: 'Xíngshū', vi: 'Hành thư (Thông dụng nhất)', hybrid: '行书 · 日常用处最广的辅助字体' },
                    core: {
                      zh: '始于东汉末年楷书之后，介于楷书与草书之间（近楷不拘、近草不放），好写好认、各字独立，日常用处最广',
                      pinyin: 'Jièyú kǎi hé cǎo zhījiān, yòngchù zuìguǎng.',
                      vi: 'Giữa Khải và Thảo, nét liên nhưng chữ độc lập, dễ viết dễ đọc, là thể bổ trợ dùng rộng nhất trong đời sống',
                      hybrid: '东汉末 · 近楷不拘 / 近草不放 · 日常手写/辅助用处最广',
                    },
                  },
                ],
              },
            ],
            effect: {
              zh: '字体演变四大总趋势（由繁趋简）：① 图画象形 → 符号化；② 绘画线条 → 横竖撇点折五类笔画；③ 结构逐步简化；④ 异体字逐步减少。',
              pinyin: 'Yóu fán qū jiǎn sì dà qūshì.',
              vi: '4 xu hướng diễn biến (từ phồn sang giản): Tượng hình → Ký hiệu; Đường vẽ → 5 loại nét cơ bản; Cấu trúc đơn giản dần; Giảm dị thể tự.',
              hybrid: 'Xu hướng 由繁趋简: 图画→符号 · 线条→横竖撇点折 · 结构简化 · 异体减少.',
            },
          },
          {
            id: 'ch3-3-2-2',
            code: '3.2.3',
            pageTag: 'P.82–83',
            title: { zh: '现行汉字的字体（书写体 & 印刷体）', pinyin: 'Xiànxíng Hànzì de zìtǐ', vi: 'Thể chữ Hán hiện hành (Viết tay & In ấn)', hybrid: '3.2.3 现行汉字：正式=楷书 · 印刷正文=宋体 / 标题=黑体' },
            badge: { zh: '现行体', vi: 'Hiện hành' },
            columns: 2,
            cards: [
              {
                id: 'ch3-3-2-2-c1',
                tag: '书写与定位',
                title: { zh: '现行三特点 & 楷/行定位', pinyin: 'Sān tèdiǎn yǔ kǎi/xíng', vi: '3 đặc điểm hiện hành & Khải/Hành', hybrid: '正式=楷书 · 辅助=行书 (3 đặc điểm)' },
                core: {
                  zh: '正式字体=楷书，辅助字体=行书（隶/篆/甲/金仅用于书法、图章、牌匾）。三特点：笔画简单、异体废除、字形一致',
                  pinyin: 'Bǐhuà jiǎndān, yìtǐ fèichú, zìxíng yīzhì.',
                  vi: 'Chính thức=Khải thư, bổ trợ=Hành thư (các thể cổ chỉ dùng thư pháp/con dấu/biển hiệu). 3 đặc điểm: nét giản đơn, bỏ dị thể, hình chữ thống nhất',
                  hybrid: '正式=楷书 · 辅助=行书 · Cổ=书法/图章 ｜ 3特点: 笔画简单 · 异体废除 · 字形一致',
                },
              },
              {
                id: 'ch3-3-2-2-c2',
                tag: '印刷体 ★',
                title: { zh: '常用印刷体与字号（期中必考）', pinyin: 'Yìnshuātǐ yǔ zìhào', vi: 'Kiểu chữ in & Cỡ chữ (Hay thi)', hybrid: '印刷体：正文=宋体 · 标题=黑体 (表3-1)' },
                core: {
                  zh: '四大常用印刷体：宋体（报刊图书正文最常用）、黑体（标题最常用）、仿宋体、楷体；字号由大到小：初号 → 小初 → 一号…八号',
                  pinyin: 'Zhèngwén Sòngtǐ, biāotí Hēitǐ; Fǎngsòngtǐ, Kǎitǐ.',
                  vi: 'Nội dung sách báo dùng 宋体; Tiêu đề dùng 黑体 (đề giữa kỳ câu #10); ngoài ra có 仿宋体, 楷体; cỡ từ 初号 đến 八号',
                  hybrid: '报刊正文 = 宋体 · 标题 = 黑体 (Đề GK #10) · kèm 仿宋体/楷体 · Cỡ 初号→八号',
                },
                tone: 'accent',
              },
            ],
          },
        ],
      },
    },

    // =========================================================================
    // 3.3 汉字的造字法 (P.83–89)
    // =========================================================================
    {
      id: 'ch3-s3',
      pageTag: 'P.83–89',
      title: {
        zh: '3.3 汉字的造字法',
        pinyin: '3.3 Hànzì de zàozìfǎ',
        vi: '3.3 Phương pháp tạo chữ ("Lục thư" · P.83–89)',
      },
      summary: {
        zh: '“六书”中 3.3.1 象形、3.3.2 指事、3.3.3 会意、3.3.4 形声为四种造字法；转注、假借为两种用字法。现代汉字中形声字占绝大多数（约四分之三声旁古今音有别）。',
        pinyin: 'Xiàngxíng, zhǐshì, huìyì, xíngshēng (4 zàozìfǎ); zhuǎnzhù, jiǎjiè (2 yòngzìfǎ).',
        vi: 'Lục thư gồm 4 phép tạo chữ (3.3.1 Tượng hình, 3.3.2 Chỉ sự, 3.3.3 Hội ý, 3.3.4 Hình thanh) và 2 phép dùng chữ (Chuyển chú, Giả tá).',
        hybrid: '“六书” = 4 造字法 (3.3.1 象形 · 3.3.2 指事 · 3.3.3 会意 · 3.3.4 形声 ★) + 2 用字法 (转注 · 假借).',
      },
      points: [
        {
          zh: '3.3.1 象形（独体字，描画实物形状，如 人、鸟、日、车、雨、泉、山、牛、手、耳、禾、衣、果）与 3.3.2 指事（独体字，用象征符号或加提示符号，如 上、下、朱、甘、刃、亦、立、母）。',
          pinyin: 'Xiàngxíng & Zhǐshì jūn wéi dútǐzì.',
          vi: '3.3.1 Tượng hình & 3.3.2 Chỉ sự đều là chữ ĐỘC THỂ (独体字). Chỉ sự dùng ký hiệu trừu tượng hoặc thêm nét chỉ thị.',
        },
        {
          zh: '3.3.3 会意（合体字，合并两个及以上象形/指事字表新义，如 明、森、休、涉、取、武、兵、宿、尘、笔、从、众、灭、莫、信、戒）。',
          pinyin: 'Huìyì wéi hétǐzì.',
          vi: '3.3.3 Hội ý là chữ HỢP THỂ (合体字), ghép ≥2 thành tố biểu ý tạo nghĩa mới.',
        },
        {
          zh: '3.3.4 形声（合体字，形旁表义类 + 声旁表读音，“以事为名，取譬相成”）：能产性极强，现代汉字绝大部分是形声字，结构分八大类；约3/4形声字声旁与今音不完全相同。',
          pinyin: 'Xíngshēng (8 jiégòu), néngchǎnxìng jíqiáng; 3/4 shēngpáng dúyīn yǒuyì.',
          vi: '3.3.4 Hình thanh = Hình bàng (nghĩa) + Thanh bàng (âm), năng suất cao nhất, có 8 kiểu kết cấu; ~3/4 thanh bàng đọc khác âm hiện đại.',
        },
      ],
      examTrap: {
        zh: '高频陷阱：① 莫、明、信、休、析、泪、笔、戒、从 均为会意字（“睡”在 P.95 填空 #5 答案标为“会意兼形声”）；② “卡”在课文 P.86 归入指事字（上/下共用一横），但练习 P.97/P.166 第6题标为会意字；③ 教材 P.166 第11题“不是形声字”错印为 D（清），语学上“泪”为会意；④ 艰/难/劝/对 中的“又”是记号（既非形旁又非声旁）。',
        pinyin: 'Mò/míng/xìn/xiū/xī/lèi = huìyì; kǎ; "yòu" = jìhào.',
        vi: 'Bẫy thi: 莫, 明, 信, 休, 析, 泪 đều là Hội ý (睡 = 会意兼形声); 卡 sách P.86 xếp Chỉ sự nhưng bài tập P.97/P.166 câu #6 chọn Hội ý; P.166 câu #11 in nhầm D(清); chữ 又 trong 艰/难/劝/对 không phải hình/thanh bàng!',
        hybrid: 'Bẫy 3.3: 莫/明/信/休/析/泪 = 会意 ｜ 睡 = 会意兼形声 ｜ 卡 [P.86指事 vs P.97/P.166#6会意] ｜ 艰/难/劝/对 の“又” = 记号(既非形又非声).',
      },
      structured: {
        quickAnchor: {
          title: {
            zh: '3.3 六书造字法 10秒速记',
            pinyin: '3.3 Sùjì kuàngjià',
            vi: 'Khung nhớ nhanh 3.3 (P.83–89)',
            hybrid: 'Khung nhớ nhanh 3.3 (4 tạo + 2 dùng + 8 vị trí Hình thanh):',
          },
          lines: [
            {
              label: { zh: '独体 (2法)', pinyin: 'Dútǐzì', vi: 'Độc thể (2 phép)', hybrid: '独体字 (2 phép)' },
              formula: {
                zh: '3.3.1 象形(画实物：日/鸟/手/耳/禾/衣/果) ｜ 3.3.2 指事(抽象/加指示：上/下/刃/亦/甘/朱/立/母)',
                pinyin: 'Xiàngxíng vs Zhǐshì.',
                vi: '3.3.1 Tượng hình (vẽ vật) ｜ 3.3.2 Chỉ sự (ký hiệu/thêm nét chỉ)',
                hybrid: '3.3.1 象形 [vẽ vật: 日/鸟/手/耳/禾/衣/果] · 3.3.2 指事 [ký hiệu chỉ: 上/下/刃/亦/甘/朱/立]',
              },
            },
            {
              label: { zh: '合体 (2法)', pinyin: 'Hétǐzì', vi: 'Hợp thể (2 phép)', hybrid: '合体字 (2 phép)' },
              formula: {
                zh: '3.3.3 会意(义+义：明/休/森/尘/灭/莫/信/戒) ｜ 3.3.4 形声(形+声：左/右/上/下/外/内/形角/声角)',
                pinyin: 'Huìyì vs Xíngshēng.',
                vi: '3.3.3 Hội ý (ghép nghĩa) ｜ 3.3.4 Hình thanh (Hình+Thanh, 8 vị trí)',
                hybrid: '3.3.3 会意 [nghĩa+nghĩa: 明/休/森/尘/莫/信/戒] · 3.3.4 形声 [形+声: 8 vị trí ★]',
              },
            },
            {
              label: { zh: '用字 (2法)', pinyin: 'Yòngzìfǎ', vi: 'Dùng chữ (2 phép)', hybrid: '用字法 (2 phép)' },
              formula: {
                zh: '转注(同部首互训：老/考) · 假借(仅借音记录同音词，不造新字)',
                pinyin: 'Zhuǎnzhù · Jiǎjiè.',
                vi: 'Chuyển chú (cùng bộ giải thích nhau: 老/考) · Giả tá (mượn âm chữ có sẵn ghi từ đồng âm)',
                hybrid: '转注 (老/考) · 假借 (mượn âm chữ có sẵn, không tạo chữ mới · P.96 Đ/S #4=√)',
              },
            },
          ],
        },
        blocks: [
          {
            id: 'ch3-3-3-1',
            code: '3.3.1–3.3.4',
            pageTag: 'P.83–88',
            title: { zh: '“六书”：四造字法 + 二用字法', pinyin: 'Liùshū zàozì yǔ yòngzì', vi: 'Lục thư: 4 phép tạo chữ & 2 phép dùng chữ', hybrid: '3.3 六书 (4 造字法 + 2 用字法)' },
            badge: { zh: '4造+2用', vi: '6 phép' },
            definition: {
              zh: '象形、指事、会意只关联“义”而未及“音”；形声兼顾音义两要素（形旁表义、声旁表音，且声旁与字义无关）',
              pinyin: 'Xíngshēng jiāngù yīn yì liǎng yàosù.',
              vi: 'Tượng hình, Chỉ sự, Hội ý chỉ gắn với NGHĨA; Hình thanh kết hợp cả ÂM và NGHĨA (thanh bàng không liên quan đến nghĩa)',
              hybrid: '象/指/会 chỉ liên hệ 意义 ｜ 形声 kết hợp cả 语音 (声旁, không liên quan nghĩa) + 语义 (形旁).',
            },
            columns: 2,
            cards: [
              {
                id: 'ch3-3-3-1-c1',
                tag: '3.3.1 独体',
                title: { zh: '象形（描绘事物形状）', pinyin: 'Xiàngxíng', vi: 'Tượng hình (Độc thể)', hybrid: '3.3.1 象形 [Độc thể · Vẽ hình dáng]' },
                core: {
                  zh: '描画事物形状的造字法，全为独体字，是汉字基本构件，但无法表达复杂事物与抽象概念',
                  pinyin: 'Quán wéi dútǐzì, wúfǎ biǎodá chōuxiàng gàiniàn.',
                  vi: 'Vẽ dáng sự vật, đều là chữ độc thể và bộ kiện nền tảng; hạn chế không tả được khái niệm trừu tượng',
                  hybrid: 'Đều là 独体字 · Bộ kiện nền · Không diễn đạt được khái niệm trừu tượng',
                },
                example: { zh: '教材：人 / 鸟 / 日 / 车 / 雨 / 泉 / 山 / 牛 ｜ 常考：手 / 耳 / 禾 / 衣 / 果 / 鱼 / 燕', pinyin: 'rén, niǎo, rì, chē, shǒu, ěr, hé, yī, guǒ.', vi: '人, 鸟, 日, 车, 雨, 泉, 山, 牛; đề thi: 手, 鸟, 耳, 禾, 衣, 果, 燕', hybrid: 'Sách: 人/鸟/日/车/雨/泉/山/牛 ｜ Thi: 手/耳/禾/衣/果/燕' },
              },
              {
                id: 'ch3-3-3-1-c2',
                tag: '3.3.2 独体',
                title: { zh: '指事（象征符号 / 加提示符号）', pinyin: 'Zhǐshì', vi: 'Chỉ sự (Độc thể)', hybrid: '3.3.2 指事 [Độc thể · Ký hiệu chỉ thị]' },
                core: {
                  zh: '用象征符号或给象形字加提示符号（提示部分本身不成字），全为独体字，数量比象形字少',
                  pinyin: 'Yòng chōuxiàng fúhào huò jiā tíshì fúhào; dútǐzì.',
                  vi: 'Dùng ký hiệu tượng trưng hoặc thêm nét chỉ thị lên chữ tượng hình; đều là chữ độc thể, số lượng ít hơn Tượng hình',
                  hybrid: 'Dùng 抽象符号 hoặc thêm nét chỉ (nét thêm không thành chữ) · 独体字 · Ít hơn 象形',
                },
                example: { zh: '教材：上 / 下 / 朱 / 甘 / 刃 / 亦 / 立 / 母 / 一 / 二 / 本 / 末 / 三（及 P.86 列 卡）', pinyin: 'shàng, xià, zhū, gān, rèn, yì, lì, mǔ, sān.', vi: '上, 下, 朱, 甘, 刃, 亦, 立, 母, 一, 二, 三, 本, 末 (lưu ý 卡: P.86 Chỉ sự / P.97 Hội ý)', hybrid: 'Sách: 上/下/朱/甘/刃/亦/立/母/本/末/三 ｜ Chú ý 卡 (P.86 指事 vs P.97 会意)' },
              },
              {
                id: 'ch3-3-3-1-c3',
                tag: '3.3.3 合体',
                title: { zh: '会意（合并表意部件表新义）', pinyin: 'Huìyì', vi: 'Hội ý (Hợp thể)', hybrid: '3.3.3 会意 [Hợp thể · Ghép ≥2 thành tố]' },
                core: {
                  zh: '由两个及以上象形/指事字（部件本身可成字）组合，各成分均表意并产生新义，突破象形局限可表部分抽象义',
                  pinyin: 'Héchéng xīnyì, gè chéngfèn jūn biǎoyì.',
                  vi: 'Ghép ≥2 yếu tố biểu ý thành nghĩa mới (khác Chỉ sự ở chỗ thành phần hợp thành vốn là chữ/bộ biểu ý), toàn chữ là hợp thể',
                  hybrid: 'Các thiên bàng đều biểu ý · 合体字 · Vượt tượng hình nhưng vẫn khó tả nghĩa quá trừu tượng',
                },
                example: { zh: '教材：明 / 森 / 休 / 涉 / 取 / 武 / 兵 / 宿 / 尘 / 笔 ｜ 必考：从 / 众 / 灭 / 莫 / 信 / 戒 / 析 / 泪', pinyin: 'míng, sēn, xiū, wǔ, chén, cóng, zhòng, miè, mò, xìn, jiè.', vi: '明, 森, 休, 涉, 取, 武, 兵, 宿, 尘, 笔; hay thi: 从, 众, 灭, 莫, 信, 戒, 析, 泪 (睡=会意兼形声)', hybrid: 'Sách: 明/森/休/涉/武/兵/宿/尘/笔 ｜ Hay thi: 从/众/灭/莫/信/戒/析/泪 (睡=会意兼形声)' },
                tone: 'accent',
              },
              {
                id: 'ch3-3-3-1-c4',
                tag: '3.3.4 合体 ★',
                title: { zh: '形声（形旁 + 声旁）与转注 · 假借', pinyin: 'Xíngshēng yǔ zhuǎnzhù / jiǎjiè', vi: 'Hình thanh & Chuyển chú / Giả tá', hybrid: '3.3.4 形声 [形旁+声旁] & 转注 · 假借' },
                core: {
                  zh: '形声（“以事为名，取譬相成”）：形旁只表笼统意义类属，约3/4声旁今音与整字不完全相同；但能产性极强（>80%）。转注（老/考互训）、假借（借同音字记词）为用字法',
                  pinyin: 'Xíngpáng+shēngpáng; 3/4 shēngpáng dúyīn bùtóng; zhuǎnzhù/jiǎjiè.',
                  vi: 'Hình thanh: Hình bàng chỉ loại nghĩa khái quát, ~3/4 thanh bàng đọc khác âm nay, năng suất cao nhất (>80%). Chuyển chú & Giả tá là 2 phép dùng chữ',
                  hybrid: '形声: 能产性最强(>80%) · ~3/4 声旁 khác âm nay ｜ 用字: 转注(老/考) · 假借(chỉ mượn âm)',
                },
                example: { zh: '同声旁“分”：芬 / 纷 / 汾 / 份 ｜ 同形旁“木”：松 / 杨 / 枝 / 材 ｜ “又”记号：艰 / 难 / 劝 / 对', pinyin: 'fēn: fēn, fēn, fén, fèn; mù: sōng, yáng, zhī, cái.', vi: 'Cùng thanh 分: 芬/纷/汾/份; Cùng hình 木: 松/杨/枝/材; Bộ 又 ở 艰/难/劝/对 là ký hiệu giản hóa', hybrid: '声旁 分→芬/纷/汾/份 ｜ 形旁 木→松/杨/枝/材 ｜ Bẫy 又(艰/难/劝/对)=记号' },
                tone: 'positive',
              },
            ],
          },
          {
            id: 'ch3-3-3-2',
            code: '3.3.4 表',
            pageTag: 'P.87–88',
            title: { zh: '形声字八种结构位置', pinyin: 'Xíngshēngzì bā zhǒng jiégòu', vi: '8 vị trí kết cấu chữ Hình thanh', hybrid: '3.3.4 形声字 8 种位置 (Bắt buộc thuộc ví dụ sách)' },
            badge: { zh: '8种位置', vi: '8 kiểu' },
            columns: 2,
            cards: [
              {
                id: 'ch3-3-3-2-c1',
                tag: '1–2 左右型',
                title: { zh: '左形右声 vs 右形左声', pinyin: 'Zuǒxíng yòushēng vs Yòuxíng zuǒshēng', vi: 'Trái hình phải thanh vs Phải hình trái thanh', hybrid: '左形右声 vs 右形左声' },
                core: {
                  zh: '左形右声（最常见）与右形左声（形在右侧）',
                  pinyin: 'Zuǒxíng yòushēng vs yòuxíng zuǒshēng.',
                  vi: 'Trái hình phải thanh (phổ biến nhất) đối xứng với Phải hình trái thanh',
                  hybrid: '左形右声 [trái nghĩa·phải âm] vs 右形左声 [phải nghĩa·trái âm]',
                },
                example: {
                  zh: '左形右声：妈(女+马) · 板(木+反) · 岭 · 扶 · 依 ｜ 右形左声：歌(欠+哥) · 期(月+其) · 政 · 顶 · 刊',
                  pinyin: 'mā, bǎn, lǐng vs gē, qī, zhèng, dǐng.',
                  vi: 'Trái-hình: 妈, 板, 岭, 扶, 依; Phải-hình: 歌, 期, 政, 顶, 刊',
                  hybrid: '左形右声: 妈/板/岭/扶 ｜ 右形左声: 歌/期/政/顶/刊',
                },
              },
              {
                id: 'ch3-3-3-2-c2',
                tag: '3–4 上下型',
                title: { zh: '上形下声 vs 下形上声', pinyin: 'Shàngxíng xiàshēng vs Xiàxíng shàngshēng', vi: 'Trên hình dưới thanh vs Dưới hình trên thanh', hybrid: '上形下声 vs 下形上声' },
                core: {
                  zh: '形旁居上或形旁居下的上下结构形声字',
                  pinyin: 'Shàngxíng xiàshēng vs xiàxíng shàngshēng.',
                  vi: 'Hình bàng ở trên hoặc ở dưới',
                  hybrid: '上形下声 [trên nghĩa·dưới âm] vs 下形上声 [dưới nghĩa·trên âm]',
                },
                example: {
                  zh: '上形下声：景(日+京) · 爸(父+巴) · 芳 · 花 · 荆 ｜ 下形上声：赏(贝+尚) · 型(土+刑) · 哀(衣+口? P.97 C)',
                  pinyin: 'jǐng, bà, fāng, huā vs shǎng, xíng, āi.',
                  vi: 'Trên-hình: 景, 爸, 芳, 花, 荆; Dưới-hình: 赏, 型, 哀',
                  hybrid: '上形下声: 景/爸/芳/花/荆 ｜ 下形上声: 赏/型/哀',
                },
              },
              {
                id: 'ch3-3-3-2-c3',
                tag: '5–6 内外型',
                title: { zh: '外形内声 vs 内形外声', pinyin: 'Wàixíng nèishēng vs Nèixíng wàishēng', vi: 'Ngoài hình trong thanh vs Trong hình ngoài thanh', hybrid: '外形内声 vs 内形外声' },
                core: {
                  zh: '外框表义里表音，或里核表义外框表音',
                  pinyin: 'Wàixíng nèishēng vs nèixíng wàishēng.',
                  vi: 'Vỏ ngoài chỉ nghĩa (túi/viên) hoặc lõi trong chỉ nghĩa (khẩu/ngôn)',
                  hybrid: '外形内声 [ngoài nghĩa·trong âm] vs 内形外声 [trong nghĩa·ngoài âm]',
                },
                example: {
                  zh: '外形内声：衷(衣+中) · 园(口+元) · 阁 ｜ 内形外声：问(口+门) · 辩(讠+辡) · 闻(耳+门)',
                  pinyin: 'zhōng, yuán, gé vs wèn, biàn, wén.',
                  vi: 'Ngoài-hình: 衷, 园, 阁; Trong-hình: 问, 辩, 闻',
                  hybrid: '外形内声: 衷/园/阁 ｜ 内形外声: 问/辩/闻 (chú ý P.98 #15 đáp án 闻·闯=A)',
                },
              },
              {
                id: 'ch3-3-3-2-c4',
                tag: '7–8 占角型',
                title: { zh: '形占一角 vs 声占一角', pinyin: 'Xíng zhàn yījiǎo vs Shēng zhàn yījiǎo', vi: 'Hình chiếm một góc vs Thanh chiếm một góc', hybrid: '形占一角 vs 声占一角 (Bẫy P.98 #13)' },
                core: {
                  zh: '形旁或声旁仅占字形一角（既非纯左右也非纯上下）',
                  pinyin: 'Xíng/shēng zhàn yījiǎo.',
                  vi: 'Hình bàng hoặc Thanh bàng chỉ nằm ở một góc của chữ',
                  hybrid: '形占一角 [hình ở 1 góc] vs 声占一角 [thanh ở 1 góc]',
                },
                example: {
                  zh: '形占一角：载(车) · 颖(禾) · 赖 ｜ 声占一角：赶(干) · 近(斤) · 修 ｜ 考题 P.98 #13：修、荆、颖、赖',
                  pinyin: 'zài, yǐng, lài vs gǎn, jìn, xiū.',
                  vi: 'Hình-1-góc: 载, 颖, 赖; Thanh-1-góc: 赶, 近, 修 (P.98 #13 nhóm 修, 荆, 颖, 赖)',
                  hybrid: '形占一角: 载/颖/赖 ｜ 声占一角: 赶/近/修 (P.98 #13: 修、荆、颖、赖)',
                },
                tone: 'accent',
              },
            ],
          },
        ],
      },
    },

    // =========================================================================
    // 3.4 现代汉字的结构 (P.89–91)
    // =========================================================================
    {
      id: 'ch3-s4',
      pageTag: 'P.89–91',
      visualType: 'strokes',
      title: {
        zh: '3.4 现代汉字的结构',
        pinyin: '3.4 Xiàndài Hànzì de jiégòu',
        vi: '3.4 Cấu trúc Chữ Hán hiện đại & Quy tắc Bút thuận (P.89–91)',
      },
      summary: {
        zh: '本节按书目分：3.4.1 结构单位（笔画[6单一+26复合，7条笔顺规则] 与 部件[560基础部件，对比偏旁/部首]）和 3.4.2 结构关系（空间关系3种 + 方位关系3大类）。',
        pinyin: '3.4.1 Jiégòu dānwèi (bǐhuà, bùjiàn) · 3.4.2 Jiégòu guānxì (kōngjiān, fāngwèi).',
        vi: 'Gồm đúng 2 mục sách: 3.4.1 Đơn vị cấu trúc (Nét viết: 6 đơn + 26 phức, 7 quy tắc bút thuận; Bộ kiện vs Thiên bàng/Bộ thủ) & 3.4.2 Quan hệ cấu trúc (Không gian & Phương vị).',
        hybrid: 'Đủ 2 tiểu mục sách (P.89–91): 3.4.1 结构单位 (笔画 6+26 / 7笔顺 · 部件 560) · 3.4.2 结构关系 (空间 3 + 方位 3).',
      },
      points: [
        {
          zh: '3.4.1.1 笔画是构成字形的最小连笔单位：单一笔画6种（横、竖、撇、点、捺、提）+ 复合笔画26种。七大基本笔顺规则：先横后竖、先撇后捺、先上后下、先左后右、先外后内、先中间后两边、先进去后关门（先里头后封口）。',
          pinyin: 'Bǐhuà: 6 dānyī + 26 fùhé; 7 jīběn bǐshùn guīzé.',
          vi: '3.4.1.1 Nét là đơn vị nhỏ nhất (6 nét đơn + 26 nét phức). 7 quy tắc bút thuận cơ bản (Ngang-sổ, Phẩy-mác, Trên-dưới, Trái-phải, Ngoài-trong, Giữa-hai bên, Vào trước đóng sau).',
        },
        {
          zh: '3.4.1.2 部件（由笔画组成，分独体成字部件与不成字部件，有组合层次如 邵=刀+口→召+阝）。区分：部件（现代字形切分，如“解”末级4部件）≠ 偏旁（传统合体字一级切分）≠ 部首（字典归类）。',
          pinyin: 'Bùjiàn vs piānpáng vs bùshǒu.',
          vi: '3.4.1.2 Bộ kiện (gồm thành chữ & không thành chữ; chữ 解 tách cấp cuối ra 4 bộ kiện). Phân biệt Bộ kiện ≠ Thiên bàng ≠ Bộ thủ.',
        },
        {
          zh: '3.4.2 结构关系：空间关系 3 种（相离、相接、相交）；方位关系 3 大类（左右/左中右、上下/上中下、内外[全包围 与 六种半包围]）。',
          pinyin: 'Kōngjiān (xiānglí/xiāngjiē/xiāngjiāo); Fāngwèi (zuǒyòu/shàngxià/nèiwài).',
          vi: '3.4.2 Quan hệ không gian (Tách rời, Tiếp xúc, Giao nhau) & Phương vị (Trái-phải, Trên-dưới, Trong-ngoài [toàn phần & bán bao quanh]).',
        },
      ],
      examTrap: {
        zh: '高频陷阱：① “先内后外”不是基本笔顺规则（仅 辶/廴 如 这、延 例外），且教材 P.89 正文错印“先撇后竖”（应为先横后竖）、P.166 第26题答案错印 D（实际错误项是 B.先内后外）；② “街”有 3 部件（彳·圭·亍），偏旁与部件不对应；③ “可、函”均为包围结构，“忐”为上下结构（P.98 #18）；④ “乃”2画第一笔是“横折折折钩”（P.166 第30题误印 C）。',
        pinyin: '"Xiān nèi hòu wài" bú shì jīběn guīzé; kě/hán = bāowéi; nǎi (2 huà).',
        vi: 'Bẫy thi: “Trong trước ngoài sau” KHÔNG phải quy tắc chung (chỉ bộ 辶/廴); 街 có 3 bộ kiện không tương ứng thiên bàng; 可 và 函 đều là BAO QUANH (bán bao quanh); chữ 乃 (2 nét) nét 1 là 横折折折钩 (lưu ý sách P.166 #26/#30 có lỗi in đáp án).',
        hybrid: 'Bẫy 3.4: “先内后外” [SAI, chỉ 辶/廴] ｜ 街 = 3部件(彳圭亍) ｜ 可/函 = 包围 · 忐 = 上下 ｜ 乃(2画: 横折折折钩→撇) · 凹(5画) · 象(11画).',
      },
      structured: {
        quickAnchor: {
          title: {
            zh: '3.4 结构与笔顺 10秒速记',
            pinyin: '3.4 Sùjì kuàngjià',
            vi: 'Khung nhớ nhanh 3.4 (P.89–91)',
            hybrid: 'Khung nhớ nhanh 3.4 (Đơn vị · Quan hệ · Bút thuận thi):',
          },
          lines: [
            {
              label: { zh: '3.4.1 单位', pinyin: 'Dānwèi', vi: '3.4.1 Đơn vị', hybrid: '3.4.1 笔画 · 部件 · 偏旁 · 部首' },
              formula: {
                zh: '笔画(最小: 6单一+26复合) → 部件(560 · 解=4末级 · 街≠偏旁) → 偏旁(合体1级) → 部首(查字)',
                pinyin: 'Bǐhuà (6+26) → Bùjiàn (560) → Piānpáng → Bùshǒu',
                vi: 'Nét (6 đơn+26 phức) → Bộ kiện (560 · 解=4 · 街≠thiên bàng) → Thiên bàng → Bộ thủ',
                hybrid: '笔画(最小: 6单+26复) → 部件(解=4末级 · 街=彳圭亍) → 偏旁(合体1级) → 部首(字典)',
              },
            },
            {
              label: { zh: '3.4.2 关系', pinyin: 'Guānxì', vi: '3.4.2 Quan hệ', hybrid: '3.4.2 空间(3) & 方位(3)' },
              formula: {
                zh: '空间：相离(二/森) · 相接(上/呆) · 相交(十/艾) ｜ 方位：左右(现/彬) · 上下(台/高) · 内外(全:国 / 半:厅·这·司·同·区·凶·可·函)',
                pinyin: 'Xiānglí/xiāngjiē/xiāngjiāo ｜ Zuǒyòu/shàngxià/nèiwài',
                vi: 'Không gian: Tách(二/森) · Tiếp(上/呆) · Giao(十/艾) ｜ Phương vị: Trái-phải · Trên-dưới · Trong-ngoài (全/半)',
                hybrid: '空间(相离二/相接呆/相交十) ｜ 方位(左右/上下[忐]/内外[国·可·函])',
              },
            },
            {
              label: { zh: '易错笔顺 ★', pinyin: 'Yìcuò bǐshùn', vi: 'Chữ hay thi bút thuận', hybrid: 'Bút thuận hay thi trắc nghiệm ★' },
              formula: {
                zh: '乃(2: 横折折折钩→撇) · 凹(5: 2笔横折折) · 象(11) · 火(点撇撇捺) · 方(点横钩撇) · 必(点卧钩点撇点) · 义(点撇捺)',
                pinyin: 'Nǎi, āo, xiàng, huǒ, fāng, bì, yì.',
                vi: '乃(2) · 凹(5) · 象(11) · 火(点-短撇-长撇-捺) · 方(点-横-钩-撇) · 必(点-卧钩-点-撇-点) · 义(点-撇-捺)',
                hybrid: '乃(2: 横折折折钩) · 凹(5: 2笔横折折) · 必(点卧钩点撇点) · 火(点撇撇捺) · 母(3笔点) · 义(点撇捺)',
              },
            },
          ],
        },
        blocks: [
          {
            id: 'ch3-3-4-1',
            code: '3.4.1',
            pageTag: 'P.89–90',
            title: { zh: '结构单位（笔画 & 部件 · 易错笔顺高频清单）', pinyin: 'Jiégòu dānwèi yǔ bǐshùn', vi: 'Đơn vị cấu trúc & Danh sách bút thuận hay thi', hybrid: '3.4.1 结构单位 (笔画 6+26 · 部件 · 易错笔顺 ★)' },
            badge: { zh: '笔顺必考', vi: 'Trọng tâm thi' },
            definition: {
              zh: '现代汉字结构单位只有两个：笔画（最小连笔单位）与部件（由笔画组成，分能成字与不能成字两类）',
              pinyin: 'Bǐhuà (zuìxiǎo) hé bùjiàn.',
              vi: 'Đơn vị cấu trúc chữ Hán hiện đại gồm 2 cấp: NÉT (đơn vị liên bút nhỏ nhất) và BỘ KIỆN (tổ hợp nét)',
              hybrid: '2 cấp cấu trúc: 笔画 [最小连笔: 6单一+26复合] & 部件 [560 cơ bản].',
            },
            columns: 2,
            cards: [
              {
                id: 'ch3-3-4-1-c1',
                tag: '3.4.1.1',
                title: { zh: '笔画分类 & 七大基本笔顺规则', pinyin: 'Bǐhuà fēnlèi yǔ 7 guīzé', vi: 'Phân loại nét & 7 Quy tắc bút thuận', hybrid: '笔画 (6单+26复) & 7 基本笔顺规则' },
                core: {
                  zh: '单一笔画(6)：横(一)、竖(丨)、撇(丿)、点(丶)、捺(㇏)、提(㇀)；复合笔画(26)。基本规则：先横后竖、先撇后捺、从上到下、从左到右、先外后内、先中间后两边、先里头后封口',
                  pinyin: '6 dānyī + 26 fùhé; 7 jīběn guīzé.',
                  vi: '6 nét đơn (Ngang, Sổ, Phẩy, Chấm, Mác, Hất) + 26 nét phức. 7 quy tắc chuẩn (Ngang-sổ, Phẩy-mác, Trên-dưới, Trái-phải, Ngoài-trong, Giữa-2 bên, Vào-đóng)',
                  hybrid: '6 单一(横竖撇点捺提) + 26 复合 ｜ 7 规则: 横竖/撇捺/上下/左右/外内(问)/中两边(水)/里封口(国)',
                },
                example: {
                  zh: '例外与陷阱：只有 辶 / 廴 先内后外（这、延）；“先内后外”不是通用规则！（P.99 #26）',
                  pinyin: '辶/廴 xiān nèi hòu wài.',
                  vi: 'Ngoại lệ: chỉ bộ 辶 / 廴 viết trong trước ngoài sau (这, 延). Quy tắc chung là Ngoài trước Trong sau!',
                  hybrid: 'Bẫy: chỉ 辶/廴 (这/延) viết 先内后外; quy tắc chung là 先外后内 (问)!',
                },
                tone: 'accent',
              },
              {
                id: 'ch3-3-4-1-c2',
                tag: '3.4.1.2',
                title: { zh: '部件 vs 偏旁 vs 部首', pinyin: 'Bùjiàn vs Piānpáng vs Bùshǒu', vi: 'Bộ kiện vs Thiên bàng vs Bộ thủ', hybrid: '部件 vs 偏旁 vs 部首 (P.98 #17/#24)' },
                core: {
                  zh: '部件：字形切分构字单位（能成字如 牛/口/寸/立；不成字如 氵/阝/灬；切分有层次如 邵→召+阝→刀+口+阝）；偏旁：合体字一级形/声旁；部首：字典归类符号',
                  pinyin: 'Bùjiàn (jīchǔ 560), piānpáng (hétǐ 1 jí), bùshǒu (zìdiǎn).',
                  vi: 'Bộ kiện (cấp cuối của 解 = 4; thành chữ 牛/口/寸/立 vs không thành chữ 氵/阝); Thiên bàng (cấp 1 truyền thống); Bộ thủ (tra từ điển)',
                  hybrid: '部件 [tách cấp: 邵→召+阝; 解=4末级] ｜ 偏旁 [合体1级] ｜ 部首 [tra từ điển] ｜ 街(彳圭亍) 偏旁≠部件',
                },
                example: { zh: 'P.98 #17：街（左中右3部件）偏旁与部件不对应；P.99 #24：“解”末级部件数 = 4 个', pinyin: 'Jiē (3 bùjiàn); Jiě (4 mòjí bùjiàn).', vi: '街 (3 bộ kiện 彳·圭·亍) thiên bàng không tương ứng bộ kiện; 解 tách cấp cuối = 4 bộ kiện', hybrid: 'P.98 #17: 街 (3 bộ kiện, thiên bàng≠bộ kiện) ｜ P.99 #24: 解 = 4 末级部件' },
              },
            ],
            checklist: {
              title: { zh: '期末/期中高频易错字笔顺清单（选择题必背）', pinyin: 'Gāopín yìcuòzì bǐshùn qīngdān', vi: 'Danh sách chữ dễ sai Bút thuận hay ra trắc nghiệm', hybrid: 'Danh sách chữ hay thi trắc nghiệm Bút thuận & Số nét:' },
              items: [
                {
                  id: 'ch3-3-4-1-k1',
                  label: { zh: '乃(2) · 凹(5) · 象(11) · 姨(9)', pinyin: 'Nǎi, āo, xiàng, yí', vi: '乃(2) · 凹(5) · 象(11) · 姨(9)', hybrid: '乃(2) · 凹(5) · 象(11) · 姨(9)' },
                  detail: {
                    zh: '乃：第1笔 横折折折钩，第2笔 撇；凹：竖、横折折、竖、横折、横（第2笔横折折）；姨=女(3)+夷(6)=9画',
                    pinyin: 'Nǎi (2): héngzhézhézhégōu, piě; āo (5): shù, héngzhézhé...',
                    vi: '乃 (2 nét: 横折折折钩→撇); 凹 (5 nét: nét 2 là 横折折); 象 (11 nét); 姨 (女3+夷6=9 nét)',
                    hybrid: '乃 [1笔=横折折折钩] · 凹 [2笔=横折折] · 象 [11画] · 姨 [9画: 女3+夷6]',
                  },
                },
                {
                  id: 'ch3-3-4-1-k2',
                  label: { zh: '火(4) · 方(4) · 万(3) · 门(3)', pinyin: 'Huǒ, fāng, wàn, mén', vi: '火(4) · 方(4) · 万(3) · 门(3)', hybrid: '火(4) · 方(4) · 万(3) · 门(3)' },
                  detail: {
                    zh: '火：点、短撇、长撇、捺；方：点、横、横折钩、撇（第3笔钩）；万：横、横折钩、撇；门：点、竖、横折钩',
                    pinyin: 'Huǒ, fāng, wàn, mén.',
                    vi: '火(点-短撇-长撇-捺); 方(点-横-横折钩-撇); 万(横-横折钩-撇); 门(点-竖-横折钩)',
                    hybrid: '火 [点撇撇捺] · 方 [点横钩撇] · 万 [横钩撇] · 门 [点竖钩]',
                  },
                },
                {
                  id: 'ch3-3-4-1-k3',
                  label: { zh: '必(5) · 义(3) · 母(5) · 为(4)', pinyin: 'Bì, yì, mǔ, wèi', vi: '必(5) · 义(3) · 母(5) · 为(4)', hybrid: '必(5) · 义(3) · 母(5) · 为(4)' },
                  detail: {
                    zh: '必：点、卧钩、点、撇、点；义：点、撇、捺（先点后撇）；母：竖折、横折钩、点、横、点（第3笔点）；为：点、撇、横折钩、点',
                    pinyin: 'Bì, yì, mǔ, wèi.',
                    vi: '必(点-卧钩-点-撇-点); 义(点-撇-捺); 母(竖折-横折钩-点-横-点); 为(点-撇-横折钩-点)',
                    hybrid: '必 [点卧钩点撇点] · 义 [先点→撇捺] · 母 [3笔点→横→点] · 为 [先点→撇→钩→点]',
                  },
                },
                {
                  id: 'ch3-3-4-1-k4',
                  label: { zh: '长(4) · 比(4) · 北(5) · 里(7) · 非(8) · 再(6)', pinyin: 'Cháng, bǐ, běi, lǐ, fēi, zài', vi: '长(4) · 比(4) · 北(5) · 里(7) · 非(8) · 再(6)', hybrid: '长 · 比 · 北 · 里 · 非 · 再' },
                  detail: {
                    zh: '长(撇横竖提捺)；比(横竖提撇竖弯钩)；北(第3笔提)；里(竖横折横横·竖·横横，第5笔竖)；非(先左竖三横再右竖三横)；再(第4笔中竖)',
                    pinyin: 'Cháng, bǐ, běi, lǐ, fēi, zài.',
                    vi: '长(撇-横-竖提-捺); 比(1笔横); 北(3笔提); 里(5笔竖); 非(左竖3横→右竖3横); 再(4笔中竖)',
                    hybrid: '长(撇横竖提捺) · 比(1横) · 北(3提) · 里(5竖) · 非(左竖三横→右) · 再(4竖)',
                  },
                },
              ],
            },
          },
          {
            id: 'ch3-3-4-2',
            code: '3.4.2',
            pageTag: 'P.90–91',
            title: { zh: '结构关系（空间关系 3 种 & 方位关系 3 类）', pinyin: 'Jiégòu guānxì', vi: 'Quan hệ cấu trúc (Không gian & Phương vị)', hybrid: '3.4.2 结构关系：空间 3 种 & 方位 3 类' },
            badge: { zh: '3空间·3方位', vi: 'Không gian & Phương vị' },
            columns: 2,
            groups: [
              {
                id: 'ch3-3-4-2-g1',
                code: '3.4.2.1',
                title: { zh: '空间关系（笔画间 & 部件间 3 种）', pinyin: 'Kōngjiān guānxì', vi: '3.4.2.1 Quan hệ không gian (3 loại)', hybrid: '3.4.2.1 空间关系 (笔画 & 部件 chung 3 loại)' },
                countTag: { zh: '3种', vi: '3 loại' },
                items: [
                  {
                    id: 'ch3-3-4-2-c1',
                    tag: '相离',
                    title: { zh: '相离关系（互不接触）', pinyin: 'Xiānglí guānxì', vi: 'Tách rời (không chạm nhau)', hybrid: '相离 (Tách rời)' },
                    core: { zh: '笔画或部件互不接触', pinyin: 'Hù bù jiēchù.', vi: 'Các nét hoặc bộ kiện tách rời nhau hoàn toàn', hybrid: 'Nét / Bộ kiện không chạm nhau' },
                    example: { zh: '二（两笔相离）、森（三个“木”相离）、八、川', pinyin: 'èr, sēn, bā, chuān.', vi: '二 (2 nét), 森 (3 chữ 木), 八, 川', hybrid: 'VD: 二 (nét) · 森 (bộ kiện) · 八 · 川' },
                  },
                  {
                    id: 'ch3-3-4-2-c2',
                    tag: '相接',
                    title: { zh: '相接关系（一端接触）', pinyin: 'Xiāngjiē guānxì', vi: 'Tiếp xúc (chạm đầu nét)', hybrid: '相接 (Tiếp xúc)' },
                    core: { zh: '一笔画或部件接触另一部分的边缘，不穿过', pinyin: 'Yī duān jiēchù.', vi: 'Đầu nét/bộ kiện chạm vào phần khác nhưng không cắt xuyên qua', hybrid: 'Chạm nhau tại điểm tiếp xúc, không cắt qua' },
                    example: { zh: '上（竖与两横相接）、呆（“口”与“木”相接）、人、工', pinyin: 'shàng, dāi, rén, gōng.', vi: '上 (sổ chạm 2 ngang), 呆 (口 chạm 木), 人, 工', hybrid: 'VD: 上 (nét) · 呆 (口+木) · 人 · 工' },
                  },
                  {
                    id: 'ch3-3-4-2-c3',
                    tag: '相交',
                    title: { zh: '相交关系（交叉穿过）', pinyin: 'Xiāngjiāo guānxì', vi: 'Giao nhau (cắt xuyên qua)', hybrid: '相交 (Giao nhau)' },
                    core: { zh: '笔画与笔画互相交叉穿过', pinyin: 'Hùxiāng jiāochā.', vi: 'Các nét cắt chéo xuyên qua nhau', hybrid: 'Các nét cắt ngang qua nhau' },
                    example: { zh: '十（两笔相交）、艾（上横穿两竖，下撇捺相交）、九、力', pinyin: 'shí, ài, jiǔ, lì.', vi: '十 (2 nét giao), 艾 (ngang xuyên 2 sổ, phẩy mác giao), 九, 力', hybrid: 'VD: 十 · 艾 · 九 · 力' },
                  },
                ],
              },
              {
                id: 'ch3-3-4-2-g2',
                code: '3.4.2.2',
                title: { zh: '方位关系（合体字三大结构模式）', pinyin: 'Fāngwèi guānxì', vi: '3.4.2.2 Quan hệ phương vị (3 nhóm)', hybrid: '3.4.2.2 方位关系 (左右 · 上下 · 内外/包围)' },
                countTag: { zh: '3大类', vi: '3 nhóm' },
                items: [
                  {
                    id: 'ch3-3-4-2-c4',
                    tag: '左右·上下',
                    title: { zh: '左右结构 & 上下结构', pinyin: 'Zuǒyòu & Shàngxià', vi: 'Trái–phải & Trên–dưới', hybrid: '左右 (左中右) & 上下 (上中下)' },
                    core: {
                      zh: '左右并列（二分/左中右三分）；上下重叠（二分/上中下三分，以及品字形）',
                      pinyin: 'Zuǒyòu bìngliè; shàngxià chóngdié.',
                      vi: 'Trái–phải (2 phần / 3 phần trái-giữa-phải); Trên–dưới (2 phần / 3 phần trên-giữa-dưới)',
                      hybrid: '左右 [现/吸/松 · 彬/树/辩] ｜ 上下 [台/是/患/忐 · 高/意/莫]',
                    },
                    example: { zh: '左右：现、吸、彬、树、街 ｜ 上下：台、是、忐、高、意、莫', pinyin: 'xiàn, bīn, jiē; tái, tǎn, gāo.', vi: 'Trái-phải: 现, 彬, 街; Trên-dưới: 台, 是, 忐, 高, 莫', hybrid: 'VD: 彬/街(左中右) · 忐(上下) · 莫(上中下)' },
                  },
                  {
                    id: 'ch3-3-4-2-c5',
                    tag: '内外·包围',
                    title: { zh: '内外结构（全包围 & 六种半包围）', pinyin: 'Nèiwài (quán/bàn bāowéi)', vi: 'Trong–ngoài (Bao quanh toàn/bán phần)', hybrid: '内外结构 = 全包围 + 6 种半包围 ★' },
                    core: {
                      zh: '全包围（四面围住）与半包围（两面或三面包围：上左、下左、上右、上左右、上左下、左下右）',
                      pinyin: 'Quán bāowéi hé liù zhǒng bàn bāowéi.',
                      vi: 'Toàn phần (4 mặt) & Bán bao quanh (2 hoặc 3 mặt: trên-trái, dưới-trái, trên-phải, trên-trái-phải, trên-trái-dưới, trái-dưới-phải)',
                      hybrid: '全[国/回/园] ｜ 半[厅/病 · 起/这 · 司/可 · 同/问 · 区/臣 · 凶/函]',
                    },
                    example: {
                      zh: 'P.98 #18 考点：“可”（上右半包围）、“忐”（上下）、“函”（左下右半包围）→ 包围、上下、包围',
                      pinyin: 'Kě (bāowéi), tǎn (shàngxià), hán (bāowéi).',
                      vi: 'Bẫy P.98 #18: 可 (bao quanh) · 忐 (trên-dưới) · 函 (bao quanh)',
                      hybrid: 'Bẫy P.98 #18: 可(包围) · 忐(上下) · 函(包围) ★',
                    },
                    tone: 'accent',
                  },
                ],
              },
            ],
          },
        ],
      },
    },

    // =========================================================================
    // 3.5 汉字的整理 (P.92–93)
    // =========================================================================
    {
      id: 'ch3-s5',
      pageTag: 'P.92–93',
      title: {
        zh: '3.5 汉字的整理',
        pinyin: '3.5 Hànzì de zhěnglǐ',
        vi: '3.5 Chỉnh lý Chữ Hán (P.92–93)',
      },
      summary: {
        zh: '从20世纪50年代开始系统整理，按书目包含三大方面：3.5.1 简化笔画（1956方案 / 1986总表 2,235字及三大简化法）、3.5.2 精简字数（3途径与整理异体字3原则）、3.5.3 整理字形（1988通用字表 7,000字）。',
        pinyin: '3.5.1 Jiǎnhuà bǐhuà · 3.5.2 Jīngjiǎn zìshù · 3.5.3 Zhěnglǐ zìxíng.',
        vi: 'Gồm đúng 3 mục sách (bắt đầu từ 1956): 3.5.1 Giản hóa nét (2.235 chữ, 3 nhóm phương pháp), 3.5.2 Tinh giản số chữ (3 con đường), 3.5.3 Chỉnh lý hình chữ (1988 bảng 7.000 chữ).',
        hybrid: 'Đủ 3 tiểu mục sách (P.92–93): 3.5.1 简化笔画 (1956/1986) · 3.5.2 精简字数 (3途径) · 3.5.3 整理字形 (1988).',
      },
      points: [
        {
          zh: '3.5.1 1956年公布《汉字简化方案》（简化字代替繁体字从1956年开始）；1986年公布《简化字总表》共2,235字（第一表350不类推、第二表132可类推+14简化偏旁、第三表1,753类推字）。',
          pinyin: '1956 fāng\'àn; 1986 zǒngbiǎo 2,235 zì (350 + 132 + 1,753).',
          vi: '3.5.1 1956 ban hành Phương án giản hóa chữ Hán; 1986 Tổng biểu 2.235 chữ (Bảng 1: 350 không loại suy, Bảng 2: 132+14 bộ loại suy, Bảng 3: 1.753 chữ loại suy).',
        },
        {
          zh: '3.5.2 精简字数三条途径：整理异体字（原则：从俗、从简、布局合理）、更改地名生僻字、统一计量单位名称。',
          pinyin: 'Jīngjiǎn zìshù 3 tújìng: yìtǐzì, dìmíng shēngpìzì, jìliàng dānwèi.',
          vi: '3.5.2 Tinh giản số chữ 3 con đường: chỉnh lý dị thể tự (theo thông dụng, theo nét ít, bố cục hợp lý), đổi chữ hiếm địa danh, thống nhất đơn vị đo.',
        },
        {
          zh: '3.5.3 1988年发布《现代汉语通用字表》（7,000字），规定印刷体字形标准、笔画数、笔顺和笔形次序。',
          pinyin: '1988 Xiàndài Hànyǔ Tōngyòngzìbiǎo (7,000 zì).',
          vi: '3.5.3 Năm 1988 ban hành Bảng chữ thông dụng (7.000 chữ), quy định chuẩn hình chữ in, số nét và bút thuận.',
        },
      ],
      examTrap: {
        zh: '高频陷阱：① “整理异形词”属于“定形”（3.6.2），不属于“精简字数”（P.99 #23）！② 第一表简化字如“兒→儿”不可作为偏旁类推，故“倪”右边不能写成“儿”；③ “體→体”属换简单会意字，“書→书 / 為→为 / 長→长”属草书楷化，“葉→叶 / 穀→谷”属同音替代。',
        pinyin: 'Zhěnglǐ yìxíngcí bù shǔyú jīngjiǎn zìshù; ér/ní bù lèituī.',
        vi: 'Bẫy thi: “Chỉnh lý dị hình từ” KHÔNG thuộc Tinh giản số chữ (thuộc 3.6.2 Định hình)! Chữ Bảng 1 như 兒→儿 không dùng loại suy bộ phận (倪 không đổi thành 儿); 葉→叶 là thay đồng âm, 書→书 là khải hóa thảo thư.',
        hybrid: 'Bẫy 3.5: 整理异形词 ≠ 精简字数 (P.99 #23) ｜ 兒→儿 Bảng 1 không loại suy cho 倪 ｜ 草书楷化(書/為/長) vs 同音替代(穀/鬥/葉).',
      },
      structured: {
        quickAnchor: {
          title: {
            zh: '3.5 汉字的整理 10秒速记',
            pinyin: '3.5 Sùjì kuàngjià',
            vi: 'Khung nhớ nhanh 3.5 (P.92–93)',
            hybrid: 'Khung nhớ nhanh 3.5 (3 mặt chỉnh lý & phương pháp giản hóa):',
          },
          lines: [
            {
              label: { zh: '3.5.1 简化笔画', pinyin: 'Jiǎnhuà bǐhuà', vi: '3.5.1 Giản nét', hybrid: '3.5.1 简化笔画 (1956/1986)' },
              formula: {
                zh: '1956《方案》→ 1986《总表》2,235字 (350+132[+14偏旁]+1,753) ｜ 三大法：省略 / 换偏旁 / 整字替换',
                pinyin: '1956→1986 (2,235); shěnglüè / huàn piānpáng / zhěngzì.',
                vi: '1956 Phương án → 1986 Tổng biểu 2.235 (350+132+1.753) ｜ 3 nhóm: Lược bỏ / Đổi bộ / Thay cả chữ',
                hybrid: '1956《方案》→ 1986《总表》2,235(350+132+1,753) ｜ 3 nhóm cách: 原形省略 / 更换偏旁 / 整字替换',
              },
            },
            {
              label: { zh: '3.5.2 精简字数', pinyin: 'Jīngjiǎn zìshù', vi: '3.5.2 Giảm chữ', hybrid: '3.5.2 精简字数 (3途径)' },
              formula: {
                zh: '① 整理异体字(从俗·从简·布局合理) · ② 改地名生僻字 · ③ 统一计量单位 (注：不含异形词!)',
                pinyin: 'Yìtǐzì (3 yuánzé) + dìmíng + jìliàng dānwèi.',
                vi: '① Chỉnh dị thể tự (Từ tục/Từ giản/Bố cục) · ② Đổi chữ địa danh · ③ Thống nhất đơn vị đo',
                hybrid: '① 整理异体字(从俗/从简/布局合理) · ② 地名生僻字 · ③ 计量单位 [Bẫy: 不含异形词!]',
              },
            },
            {
              label: { zh: '3.5.3 整理字形', pinyin: 'Zhěnglǐ zìxíng', vi: '3.5.3 Chỉnh hình', hybrid: '3.5.3 整理字形 (1988)' },
              formula: {
                zh: '1988《现代汉语通用字表》(7,000字)：定印刷体字形标准、笔画数、笔顺、笔形次序',
                pinyin: '1988 Tōngyòngzìbiǎo (7,000 zì).',
                vi: '1988 Bảng chữ thông dụng (7.000 chữ): chuẩn hóa hình chữ in, số nét, bút thuận',
                hybrid: '1988《通用字表》(7,000字): chuẩn hình chữ in · số nét · bút thuận',
              },
            },
          ],
        },
        blocks: [
          {
            id: 'ch3-3-5-1',
            code: '3.5.1',
            pageTag: 'P.92–93',
            title: { zh: '简化笔画：《简化字总表》与简化方法', pinyin: 'Jiǎnhuà bǐhuà fāngfǎ', vi: 'Giản hóa nét chữ & Các phương pháp giản hóa', hybrid: '3.5.1 简化笔画 (Tổng biểu 2,235 & 3 Nhóm phương pháp)' },
            badge: { zh: '1956 / 1986', vi: 'Giản hóa' },
            columns: 3,
            cards: [
              {
                id: 'ch3-3-5-1-c1',
                tag: '方法一',
                title: { zh: '原形省略（5种省法）', pinyin: 'Yuánxíng shěnglüè', vi: 'Lược bỏ trên nguyên hình (5 cách)', hybrid: '1. 原形省略 (Lược trên chữ gốc)' },
                core: {
                  zh: '删大半、删一半、删小部分、保留轮廓、删后略变形',
                  pinyin: 'Shān dàbàn, yībàn, xiǎobùfen, liú lúnkuò, lüè biànxíng.',
                  vi: 'Xóa phần lớn, xóa một nửa, xóa phần nhỏ, giữ khung ngoài, xóa kèm biến đổi nhẹ',
                  hybrid: 'Xóa大半 / 一半 / 小部分 / 保留轮廓 / 删后变形',
                },
                example: {
                  zh: '醫→医、術→术、滅→灭 ｜ 號→号、雲→云 ｜ 婦→妇 ｜ 廣→广、齒→齿 ｜ 愛→爱、傘→伞',
                  pinyin: 'yī, shù, miè, hào, yún, fù, guǎng, chǐ, ài, sǎn.',
                  vi: '醫→医, 術→术, 號→号, 雲→云, 婦→妇, 廣→广, 齒→齿, 愛→爱, 傘→伞',
                  hybrid: '醫→医 · 雲→云 · 婦→妇 · 廣→广 · 齒→齿 · 愛→爱',
                },
              },
              {
                id: 'ch3-3-5-1-c2',
                tag: '方法二',
                title: { zh: '更换偏旁（3种换法）', pinyin: 'Gēnghuàn piānpáng', vi: 'Đổi thiên bàng (3 cách)', hybrid: '2. 更换偏旁 (Đổi bộ phận)' },
                core: {
                  zh: '更换声旁、更换形旁、换用简单符号（如“又/×”）',
                  pinyin: 'Huàn shēngpáng, xíngpáng, jiǎndān fúhào.',
                  vi: 'Đổi thanh bàng đơn giản hơn, đổi hình bàng, hoặc thay bằng ký hiệu đơn giản (như 又)',
                  hybrid: 'Đổi 声旁 / 形旁 / 换简单符号 (又 / ×)',
                },
                example: {
                  zh: '换声：艦→舰、憶→忆、撲→扑 ｜ 换形：颳→刮、願→愿 ｜ 符号：僅→仅、戲→戏、趙→赵',
                  pinyin: 'jiàn, yì, pū, guā, yuàn, jǐn, xì, zhào.',
                  vi: '艦→舰, 憶→忆, 颳→刮, 願→愿, 僅→仅, 戲→戏, 趙→赵',
                  hybrid: '艦→舰(换声) · 願→愿(换形) · 僅→仅/戲→戏/趙→赵(符号)',
                },
              },
              {
                id: 'ch3-3-5-1-c3',
                tag: '方法三',
                title: { zh: '整字替换（4种换法）', pinyin: 'Zhěngzì tìhuàn', vi: 'Thay cả chữ (4 cách)', hybrid: '3. 整字替换 (Thay toàn bộ chữ)' },
                core: {
                  zh: '换简单会意字、换简单形声字、同音/近音替代、草书楷化',
                  pinyin: 'Huìyì, xíngshēng, tóngyīn dàitì, cǎoshū kǎihuà.',
                  vi: 'Dùng chữ Hội ý đơn giản, Hình thanh đơn giản, chữ đồng âm/cận âm, hoặc Khải hóa Thảo thư',
                  hybrid: '会意 / 形声 đơn giản · 同音近音替代 · 草书楷化 ★',
                },
                example: {
                  zh: '会意：體→体、竈→灶 ｜ 形声：響→响、護→护 ｜ 同音：穀→谷、鬥→斗、葉→叶 ｜ 草书楷化：書→书、為→为、長→长',
                  pinyin: 'tǐ, xiǎng, gǔ, dòu, yè, shū, wèi, cháng.',
                  vi: '體→体, 響→响, 穀→谷, 鬥→斗, 葉→叶, 書→书, 為→为, 長→长',
                  hybrid: '體→体 · 響→响 · 穀/葉→谷/叶(同音) · 書/為/長→书/为/长(草书楷化)',
                },
                tone: 'accent',
              },
            ],
          },
          {
            id: 'ch3-3-5-2',
            code: '3.5.2–3.5.3',
            pageTag: 'P.93',
            title: { zh: '精简字数（3途径 + 异体3原则） & 整理字形', pinyin: 'Jīngjiǎn zìshù yǔ zhěnglǐ zìxíng', vi: 'Tinh giản số chữ & Chỉnh lý hình chữ', hybrid: '3.5.2 精简字数 (3途径) & 3.5.3 整理字形' },
            badge: { zh: '3途径·3原则', vi: '3 đường · 3 nguyên tắc' },
            columns: 2,
            cards: [
              {
                id: 'ch3-3-5-2-c1',
                tag: '3.5.2',
                title: { zh: '精简字数三途径 & 整理异体字三原则', pinyin: 'Jīngjiǎn zìshù & yìtǐzì', vi: '3 con đường giảm chữ & 3 nguyên tắc Dị thể tự', hybrid: '3.5.2 精简字数 (3途径 + 异体3原则)' },
                core: {
                  zh: '三途径：整理异体字、更改地名生僻字、统一计量单位名称（废“哩/瓩”）。异体字整理三原则：从俗、从简、布局合理',
                  pinyin: 'Cóngsú, cóngjiǎn, bùjú hélǐ.',
                  vi: '3 đường: Dị thể tự, đổi chữ hiếm địa danh, thống nhất đơn vị đo (bỏ 哩/瓩). 3 nguyên tắc chọn: Từ tục (phổ biến), Từ giản (ít nét), Bố cục hợp lý',
                  hybrid: '途径: 异体字 · 地名生僻字 · 计量单位 ｜ 异体原则: 从俗 · 从简 · 布局合理',
                },
                example: {
                  zh: '从俗：同(仝)、因(因)；从简：瓮(甕)、岳(嶽)；布局合理：略(畧)、峰(峯)',
                  pinyin: 'tóng, yīn, wèng, yuè, lüè, fēng.',
                  vi: 'Từ tục: 同(仝); Từ giản: 瓮(甕), 岳(嶽); Bố cục hợp lý: 略(畧), 峰(峯)',
                  hybrid: '从俗 同(仝) · 从简 瓮(甕)/岳(嶽) · 布局 略(畧)/峰(峯)',
                },
              },
              {
                id: 'ch3-3-5-2-c2',
                tag: '3.5.3',
                title: { zh: '整理字形（1988《现代汉语通用字表》）', pinyin: 'Zhěnglǐ zìxíng', vi: 'Chỉnh lý hình chữ (1988)', hybrid: '3.5.3 整理字形 (1988 通用字表 7,000字)' },
                core: {
                  zh: '消除宋体与楷体等印刷体内部字形不统一；1988年国家语委与新闻出版署联合发布，明确 7,000 字标准字形、笔画数、笔顺与笔形次序',
                  pinyin: '7,000 zì biāozhǔn zìxíng, bǐhuàshù, bǐshùn.',
                  vi: 'Thống nhất khác biệt giữa kiểu in Tống và Khải; quy định chuẩn hình chữ, số nét và bút thuận cho 7.000 chữ',
                  hybrid: '1988 发布《通用字表》(7,000字) → quy định chuẩn 字形 · 笔画数 · 笔顺 · 笔形次序',
                },
              },
            ],
          },
        ],
      },
    },

    // =========================================================================
    // 3.6 汉字的标准化 (P.94)
    // =========================================================================
    {
      id: 'ch3-s6',
      pageTag: 'P.94',
      title: {
        zh: '3.6 汉字的标准化（“四定”）',
        pinyin: '3.6 Hànzì de biāozhǔnhuà ("sìdìng")',
        vi: '3.6 Chuẩn hóa Chữ Hán — "Tứ định" (P.94)',
      },
      summary: {
        zh: '汉字标准化简称“四定”：3.6.1 定量（3,500常用字）、3.6.2 定形（异体字+异形词；区分错字/别字）、3.6.3 定音（北京语音审异读词）、3.6.4 定序（形序法·音序法·义序法）。',
        pinyin: 'Dìngliàng, dìngxíng, dìngyīn, dìngxù.',
        vi: 'Chuẩn hóa “Tứ định”: 3.6.1 Định lượng (3.500 chữ), 3.6.2 Định hình (dị thể tự + dị hình từ; thác tự vs biệt tự), 3.6.3 Định âm (theo âm Bắc Kinh), 3.6.4 Định tự (Hình/Âm/Nghĩa).',
        hybrid: 'Đủ 4 tiểu mục “四定” (P.94): 3.6.1 定量 · 3.6.2 定形 (异体/异形词 · 错/别字) · 3.6.3 定音 · 3.6.4 定序.',
      },
      points: [
        {
          zh: '3.6.1 定量：《现代汉语常用字表》收常用字 2,500 个 + 次常用字 1,000 个 = 共 3,500 个。',
          pinyin: '2,500 + 1,000 = 3,500 gè.',
          vi: '3.6.1 Định lượng: Bảng chữ thường dùng gồm 2.500 thường dụng + 1.000 thứ thường dụng = 3.500 chữ.',
        },
        {
          zh: '3.6.2 定形：一是进一步整理异体字（单字：泪/淚），二是整理异形词（同词：笔画/笔划）。并严防错字（增减笔画不成字）与别字（写错成另一个合法字，如欢渡春节）。',
          pinyin: 'Yìtǐzì + yìxíngcí; cuòzì vs biézì.',
          vi: '3.6.2 Định hình: chỉnh lý dị thể tự (1 chữ) & dị hình từ (1 từ); phân biệt chữ sai nét (错字) với viết nhầm chữ khác (别字).',
        },
        {
          zh: '3.6.3 定音：以北京语音为标准审定异读词字音（如“粳米”读 jīngmǐ）。3.6.4 定序：形序法（部首法[东汉许慎《说文解字》首创]、笔画法、号码法如四角号码）、音序法（按汉语拼音字母顺序，同音以笔画辅之）、义序法（现代一般不用）。',
          pinyin: 'Dìngyīn (Běijīng yǔyīn); Dìngxù: xíngxùfǎ (3), yīnxùfǎ (pīnyīn), yìxùfǎ.',
          vi: '3.6.3 Định âm theo âm Bắc Kinh (VD: 粳米 jīngmǐ). 3.6.4 Định tự: Hình tự pháp (bộ thủ/số nét/mã số), Âm tự pháp (Pinyin), Nghĩa tự pháp (ít dùng).',
        },
      ],
      examTrap: {
        zh: '高频陷阱：① 《说文解字》作者是东汉“许慎”，不是班固（P.96 Đ/S #1=×）；② 最常见错别字错误：写错字 > 写别字（P.96 Đ/S #8=√）；③ 按拼音排序属“音序法”，不属于形序法（P.99 #25）；④ “粳米”标准读 jīngmǐ，不读 gěngmǐ（P.96 Đ/S #10）。',
        pinyin: 'Xǔ Shèn "Shuōwén Jiězì"; cuòzì > biézì; jīngmǐ.',
        vi: 'Bẫy thi: Thuyết Văn Giải Tự của 许慎 (Đông Hán), không phải Ban Cố; Trong thác tự và biệt tự, phổ biến nhất là viết thác tự (错字, P.96 #8 = √); Xếp theo Pinyin là ÂM TỰ PHÁP; 粳米 đọc chuẩn jīngmǐ.',
        hybrid: 'Bẫy 3.6: 《说文解字》= 东汉许慎 (≠ 班固) ｜ 最常见 = 写错字 (P.96 #8=√) ｜ 按拼音 = 音序法 (≠ 形序法) ｜ 粳米 = jīngmǐ.',
      },
      structured: {
        quickAnchor: {
          title: {
            zh: '3.6 标准化“四定” 10秒速记',
            pinyin: '3.6 Sìdìng sùjì',
            vi: 'Khung nhớ nhanh 3.6 (P.94)',
            hybrid: 'Khung nhớ nhanh 3.6 (“四定” đối xứng):',
          },
          lines: [
            {
              label: { zh: '定量 · 定形', pinyin: 'Dìngliàng · Dìngxíng', vi: 'Định lượng · Định hình', hybrid: '3.6.1 定量 & 3.6.2 定形' },
              formula: {
                zh: '定量=常用2,500+次常用1,000=3,500 ｜ 定形=异体字(单字泪/淚)+异形词(同词笔画/笔划)',
                pinyin: '3,500 zì ｜ Yìtǐzì + yìxíngcí.',
                vi: 'Định lượng = 2.500 + 1.000 = 3.500 ｜ Định hình = Dị thể tự (1 chữ) + Dị hình từ (1 từ)',
                hybrid: '定量 [3,500 = 2,500+1,000] ｜ 定形 [异体字(泪/淚) + 异形词(笔画/笔划)]',
              },
            },
            {
              label: { zh: '定音 · 定序', pinyin: 'Dìngyīn · Dìngxù', vi: 'Định âm · Định tự', hybrid: '3.6.3 定音 & 3.6.4 定序' },
              formula: {
                zh: '定音=北京语音(审异读词如粳米jīngmǐ) ｜ 定序=形序(部首/笔画/号码) + 音序(拼音) + 义序(不用)',
                pinyin: 'Dìngyīn (Běijīng) ｜ Dìngxù: xíng(3) + yīn(pīnyīn) + yì.',
                vi: 'Định âm = Bắc Kinh (粳米 jīngmǐ) ｜ Định tự = Hình(bộ thủ/nét/mã) + Âm(Pinyin) + Nghĩa(bỏ)',
                hybrid: '定音 [北京语音 · 粳米 jīngmǐ] ｜ 定序 [形序(部首/笔画/号码) · 音序(拼音) · 义序]',
              },
            },
            {
              label: { zh: '错字 vs 别字', pinyin: 'Cuòzì vs Biézì', vi: 'Thác tự vs Biệt tự', hybrid: '错字 vs 别字 & 一形一音一义' },
              formula: {
                zh: '错字(增减笔画不成字，最常见) vs 别字(写错成别字如欢渡) ｜ 栀(1形1音1义) vs 恶/差/和(多音多义)',
                pinyin: 'Cuòzì vs biézì; zhī vs è/chà/hé.',
                vi: '错字 (sai nét không thành chữ) vs 别字 (nhầm chữ khác như 欢渡) ｜ 栀 (1-1-1) vs 恶/差/和 (đa âm đa nghĩa)',
                hybrid: '错字 [不成字, hay gặp] vs 别字 [欢渡春节] ｜ 栀 [1形1音1义] vs 恶/差/和 [多音多义]',
              },
            },
          ],
        },
        blocks: [
          {
            id: 'ch3-3-6-1',
            code: '3.6.1–3.6.4',
            pageTag: 'P.94',
            title: { zh: '汉字标准化“四定”（定量 · 定形 · 定音 · 定序）', pinyin: 'Sìdìng biāozhǔnhuà', vi: 'Chuẩn hóa "Tứ định" (4 phương diện)', hybrid: '3.6.1–4 汉字标准化“四定”' },
            badge: { zh: '四定', vi: 'Tứ định' },
            columns: 2,
            cards: [
              {
                id: 'ch3-3-6-1-c1',
                tag: '3.6.1 定量',
                title: { zh: '定量（规定现行用字数量）', pinyin: 'Dìngliàng', vi: 'Định lượng (3.500 chữ thường dùng)', hybrid: '3.6.1 定量 (3,500 常用字)' },
                core: {
                  zh: '规定现代汉语常用、通用及专业用字数量。《现代汉语常用字表》收常用字 2,500 个、次常用字 1,000 个（共 3,500 个）',
                  pinyin: '2,500 + 1,000 = 3,500 gè.',
                  vi: 'Quy định số lượng chữ dùng: Bảng chữ thường dùng 2.500 + Thứ thường dùng 1.000 = 3.500 chữ (P.99 #20)',
                  hybrid: '《现代汉语常用字表》: 常用 2,500 + 次常用 1,000 = 3,500 个 (P.99 #20)',
                },
              },
              {
                id: 'ch3-3-6-1-c2',
                tag: '3.6.2 定形',
                title: { zh: '定形（异体字 + 异形词）', pinyin: 'Dìngxíng', vi: 'Định hình (Dị thể tự + Dị hình từ)', hybrid: '3.6.2 定形 (异体字 + 异形词)' },
                core: {
                  zh: '主要两项工作：① 进一步整理异体字（同音同义不同形的单个字）；② 整理异形词（同一个词的不同写法）',
                  pinyin: 'Zhěnglǐ yìtǐzì hé yìxíngcí.',
                  vi: '2 việc chính: ① Chỉnh lý dị thể tự (1 chữ đơn: 泪/淚); ② Chỉnh lý dị hình từ (1 từ: 笔画/笔划, 交代/交待)',
                  hybrid: '① 异体字 [单字: 泪/淚] · ② 异形词 [同词: 笔画/笔划 · 交代/交待 · 标志/标识]',
                },
                tone: 'accent',
              },
              {
                id: 'ch3-3-6-1-c3',
                tag: '3.6.3 定音',
                title: { zh: '定音（统一标准读音）', pinyin: 'Dìngyīn', vi: 'Định âm (Chuẩn Bắc Kinh)', hybrid: '3.6.3 定音 (北京语音 · 异读词)' },
                core: {
                  zh: '以北京语音为标准确定现代汉语用字标准读音，重点审定异读词的字音（如统读音）',
                  pinyin: 'Yǐ Běijīng yǔyīn wéi biāozhǔn, shěndìng yìdúcí.',
                  vi: 'Lấy ngữ âm Bắc Kinh làm chuẩn định âm đọc thống nhất, trọng tâm là các từ dị độc',
                  hybrid: 'Lấy 北京语音 làm chuẩn · Trọng tâm: 审定异读词 (VD: 粳米 đọc jīngmǐ, không đọc gěngmǐ)',
                },
              },
              {
                id: 'ch3-3-6-1-c4',
                tag: '3.6.4 定序',
                title: { zh: '定序（形序法 · 音序法 · 义序法）', pinyin: 'Dìngxù', vi: 'Định tự (3 phép sắp xếp)', hybrid: '3.6.4 定序 (形序法 3 · 音序法 · 义序法)' },
                core: {
                  zh: '形序法（部首法[东汉许慎《说文解字》首创]、笔画法[笔画数+笔形]、号码法[四角号码]）；音序法（按汉语拼音字母顺序）；义序法（一般不用）',
                  pinyin: 'Xíngxùfǎ (bùshǒu, bǐhuà, hàomǎ); yīnxùfǎ (pīnyīn); yìxùfǎ.',
                  vi: 'Hình tự pháp (Bộ thủ [Thuyết Văn Giải Tự], Số nét/Nét bút, Mã số [Tứ giác hào mã]); Âm tự pháp (Pinyin); Nghĩa tự pháp (ít dùng)',
                  hybrid: '形序法 [部首法《说文》· 笔画法 · 四角号码] ｜ 音序法 [汉语拼音字母] ｜ 义序法 [少用]',
                },
                tone: 'positive',
              },
            ],
          },
          {
            id: 'ch3-3-6-2',
            code: '形音义规范',
            pageTag: 'P.96–99',
            title: { zh: '规范分辨：错字 vs 别字 & 字形音义对应', pinyin: 'Cuòzì vs Biézì & Xíng-yīn-yì', vi: 'Phân biệt Thác tự vs Biệt tự & Quan hệ Hình–Âm–Nghĩa', hybrid: 'Bẫy đề thi: 错字 vs 别字 & 形音义关系' },
            badge: { zh: '高频辨析', vi: 'Hay thi' },
            columns: 2,
            cards: [
              {
                id: 'ch3-3-6-2-c1',
                tag: '错字 vs 别字',
                title: { zh: '错字（不成字） vs 别字（写错别字）', pinyin: 'Cuòzì vs Biézì', vi: 'Chữ sai nét (错字) vs Chữ nhầm (别字)', hybrid: '错字 [Không thành chữ] vs 别字 [Nhầm sang chữ khác]' },
                core: {
                  zh: '错字：增减或改错笔画写成“不成字”；别字（白字）：用错另一个合法汉字。教材 P.96 #8 指出两者中最常见的是“写错字”',
                  pinyin: 'Cuòzì (bù chéngzì) vs biézì (yòngcuò lìng yī zì).',
                  vi: '错字: viết sai/thêm/bớt nét không thành chữ; 别字: viết nhầm sang chữ hợp lệ khác. Theo sách P.96 #8: hay gặp nhất là viết 错字',
                  hybrid: '错字 [sai nét không thành chữ · phổ biến hơn] vs 别字 [nhầm chữ khác có thật]',
                },
                example: { zh: '正确：欢度春节 ｜ 别字：欢渡春节（P.96 Đ/S #9）', pinyin: 'huāndù chūnjié (dù vs dù).', vi: 'Đúng: 欢度春节 (độ=trải qua thời gian) | Biệt tự: 欢渡春节 (độ=qua sông)', hybrid: '✓ 欢度春节 vs ✗ 欢渡春节 [别字] (P.96 #9)' },
                tone: 'negative',
              },
              {
                id: 'ch3-3-6-2-c2',
                tag: '形音义对应',
                title: { zh: '一形一音一义 vs 一形多音多义', pinyin: 'Yī xíng yī yīn yī yì vs duōyīn duōyì', vi: '1 Hình 1 Âm 1 Nghĩa vs Đa âm đa nghĩa', hybrid: '形音义对应：一形一音一义 vs 多音多义' },
                core: {
                  zh: '单个汉字与音/义常非一对一：存在一形一音一义（单音单义），也有一形多音多义（不同读音对应不同词义）',
                  pinyin: 'Yī xíng yī yīn yī yì vs duōyīn duōyì.',
                  vi: 'Chữ đơn và âm/nghĩa có thể 1 hình-1 âm-1 nghĩa hoặc 1 hình-nhiều âm-nhiều nghĩa',
                  hybrid: '一形一音一义 (P.99 #22) vs 一形多音多义 (P.98 #16)',
                },
                example: {
                  zh: '一形一音一义：栀(zhī) ｜ 全多音多义：恶(è/ě/wù) · 差(chà/chā/chāi/cī) · 和(hé/hè/huó/huò)',
                  pinyin: 'zhī vs è/ě/wù, chà/chā/chāi, hé/hè/huó.',
                  vi: '1 hình-1 âm-1 nghĩa: 栀 (zhī); Đa âm đa nghĩa: 恶, 差, 和',
                  hybrid: '一形一音一义: 栀(zhī) ｜ 多音多义: 恶 · 差 · 和 (P.98 #16)',
                },
              },
            ],
          },
        ],
      },
    },
  ],
  mindmap: {
    id: 'ch3-root',
    label: { zh: '第三章：文字', pinyin: 'Dì sān zhāng: Wénzì', vi: 'Chương 3: Văn tự' },
    detail: {
      zh: '按教材六节体系：3.1 概述（性质与优缺点）、3.2 字体演变（隶书分水岭）、3.3 六书造字、3.4 结构笔顺、3.5 整理、3.6 四定标准化。',
      pinyin: '3.1 Gàishù · 3.2 Zìtǐ · 3.3 Liùshū · 3.4 Jiégòu bǐshùn · 3.5 Zhěnglǐ · 3.6 Sìdìng.',
      vi: 'Theo đúng 6 mục giáo trình: 3.1 Khái quát, 3.2 Thể chữ, 3.3 Lục thư, 3.4 Cấu trúc & Bút thuận, 3.5 Chỉnh lý, 3.6 Chuẩn hóa Tứ định.',
    },
    children: [
      {
        id: 'ch3-m1',
        label: { zh: '3.1 概述：性质（语素-音节 / 意音）与优缺', pinyin: '3.1 Gàishù', vi: '3.1 Khái quát (Tính chất & Ưu/Nhược)' },
        detail: {
          zh: '辅助交际工具（形音义三要素）；5大优点（形音义、孳生、构词、超时代、超方言）+ 3大缺点（8万+/54,678/3,500、560基础部件、缺完备表音）。',
          pinyin: 'Yǔsù—yīnjié, yìyīn wénzì; 5 yōudiǎn + 3 quēdiǎn.',
          vi: 'Hình vị-âm tiết & Ý-âm; 5 ưu điểm + 3 nhược điểm (tổng >8 vạn, 560 bộ kiện, thiếu biểu âm hoàn bị).',
        },
      },
      {
        id: 'ch3-m2',
        label: { zh: '3.2 字体演变（古5体 → 隶变 → 近现4体）', pinyin: '3.2 Zìtǐ yǎnbiàn', vi: '3.2 Diễn biến thể chữ' },
        detail: {
          zh: '最早成体系：甲骨文；秦统一：小篆（《说文》9,353字）；古今分水岭：隶书（隶变）；现行正式：楷书（正文宋体/标题黑体）；日常辅助：行书。',
          pinyin: 'Jiǎ → Jīn → Dàzhuàn/Liùguó → Xiǎozhuàn | Lìshū (fēnshuǐlǐng) → Kǎi/Cǎo/Xíng.',
          vi: 'Sớm nhất: Giáp cốt; Tần thống nhất: Tiểu triện; Ranh giới cổ-kim: Lệ thư; Chính thức: Khải thư; Bổ trợ rộng nhất: Hành thư.',
        },
        children: [
          {
            id: 'ch3-m2-1',
            label: { zh: '甲骨(1899/4500) · 金文(周) · 大篆(秦)/六国 · 小篆(秦统一)', pinyin: 'Gǔ Hànzì', vi: 'Cổ Hán tự (Giáp · Kim · Đại/Lục quốc · Tiểu triện)' },
            detail: {
              zh: '战国大变革是六国文字取代大篆；秦始皇首次以行政命令推行小篆。',
              pinyin: 'Liùguó qǔdài Dàzhuàn; Qín tǒngyī Xiǎozhuàn.',
              vi: 'Chiến Quốc: Lục quốc thay Đại triện; Tần thống nhất: Tiểu triện.',
            },
          },
          {
            id: 'ch3-m2-2',
            label: { zh: '隶书(秦隶/汉隶波磔) · 楷书(正式) · 草书(章/今/狂) · 行书(辅助)', pinyin: 'Jìnxiàndài Hànzì', vi: 'Cận hiện đại (Lệ · Khải · Thảo · Hành)' },
            detail: {
              zh: '狂草失去交际价值；现行印刷正文常用宋体、标题常用黑体（初号→八号）。',
              pinyin: 'Kuángcǎo shīqù jiāojì; Sòngtǐ / Hēitǐ.',
              vi: 'Cuồng thảo mất giá trị giao tiếp; in ấn正文 dùng Tống thể, tiêu đề dùng Hắc thể.',
            },
          },
        ],
      },
      {
        id: 'ch3-m3',
        label: { zh: '3.3 六书（4造字 + 2用字）', pinyin: '3.3 Liùshū', vi: '3.3 Lục thư (4 tạo + 2 dùng)' },
        detail: {
          zh: '独体字：象形、指事；合体字：会意、形声（>80%，8种结构，约3/4声旁今音不同）；用字法：转注、假借。',
          pinyin: 'Dútǐ: xiàngxíng, zhǐshì; Hétǐ: huìyì, xíngshēng; Yòngzì: zhuǎnzhù, jiǎjiè.',
          vi: 'Độc thể: Tượng hình, Chỉ sự; Hợp thể: Hội ý, Hình thanh (8 vị trí); Dùng chữ: Chuyển chú, Giả tá.',
        },
        children: [
          {
            id: 'ch3-m3-1',
            label: { zh: '象形(人/鸟/手/耳/禾/果) · 指事(上/下/刃/亦/朱/甘)', pinyin: 'Xiàngxíng · Zhǐshì', vi: 'Tượng hình · Chỉ sự' },
            detail: {
              zh: '“卡”在课文 P.86 列为指事（上/下共用一横），在练习 P.97 #6 归为会意字。',
              pinyin: 'Kǎ: P.86 zhǐshì vs P.97 huìyì.',
              vi: 'Chữ 卡 ở P.86 xếp Chỉ sự nhưng bài tập P.97 #6 chọn Hội ý.',
            },
          },
          {
            id: 'ch3-m3-2',
            label: { zh: '会意(明/休/尘/灭/莫/信/戒/析/泪) · 形声(8结构)', pinyin: 'Huìyì · Xíngshēng', vi: 'Hội ý · Hình thanh (8 kiểu)' },
            detail: {
              zh: '左/右/上/下/外/内/形占一角(载颖赖)/声占一角(赶近修)；“艰/难/劝/对”中“又”是记号非声非形。',
              pinyin: '8 jiégòu; "yòu" shì jìhào.',
              vi: '8 vị trí; bộ 又 trong 艰/难/劝/对 là ký hiệu giản hóa, không phải hình hay thanh bàng.',
            },
          },
        ],
      },
      {
        id: 'ch3-m4',
        label: { zh: '3.4 结构与笔顺规则', pinyin: '3.4 Jiégòu yǔ bǐshùn', vi: '3.4 Cấu trúc & Bút thuận' },
        detail: {
          zh: '结构单位（笔画6单一+26复合；部件560）；空间（相离/相接/相交）；方位（左右/上下/内外）；7笔顺规则（仅 辶/廴 先内后外）。',
          pinyin: 'Bǐhuà, bùjiàn; xiānglí/jiē/jiāo; 7 bǐshùn.',
          vi: 'Nét (6 đơn+26 phức) & Bộ kiện (560); Không gian (tách/tiếp/giao); Phương vị & 7 quy tắc bút thuận.',
        },
        children: [
          {
            id: 'ch3-m4-1',
            label: { zh: '7基本笔顺 & 易错字：乃(2) · 凹(5) · 象(11) · 必(5) · 义(3) · 火 · 方 · 门', pinyin: 'Bǐshùn yǔ yìcuòzì', vi: '7 Quy tắc & Chữ dễ sai' },
            detail: {
              zh: '乃(横折折折钩→撇)、凹(2笔横折折)、必(点卧钩点撇点)、义(点撇捺)、母(3笔点)、北(3笔提)、里(5笔竖)、再(4笔竖)。',
              pinyin: 'Nǎi, āo, bì, yì, mǔ, běi, lǐ, zài.',
              vi: 'Ghi nhớ đúng thứ tự nét của 乃, 凹, 必, 义, 母, 北, 里, 再 để làm trắc nghiệm.',
            },
          },
          {
            id: 'ch3-m4-2',
            label: { zh: '空间(相离二/相接呆/相交十) · 方位(可·函=包围 · 忐=上下 · 街=3部件)', pinyin: 'Kōngjiān · Fāngwèi', vi: 'Không gian & Phương vị' },
            detail: {
              zh: '“解”末级部件=4个；“街”左中右3部件（彳·圭·亍）偏旁与部件不对应。',
              pinyin: 'Jiě (4), jiē (3).',
              vi: '解 tách cấp cuối = 4 bộ kiện; 街 = 3 bộ kiện 彳·圭·亍.',
            },
          },
        ],
      },
      {
        id: 'ch3-m5',
        label: { zh: '3.5 整理 & 3.6 标准化“四定”', pinyin: '3.5 Zhěnglǐ & 3.6 Sìdìng', vi: '3.5 Chỉnh lý & 3.6 Chuẩn hóa Tứ định' },
        detail: {
          zh: '整理（1956方案/1986总表2,235字；精简3途径；1988通用7,000字）；四定（定量3,500、定形异体/异形词、定音北京语音、定序形/音/义）。',
          pinyin: '1956/1986/1988; Dìngliàng (3500), Dìngxíng, Dìngyīn, Dìngxù.',
          vi: 'Chỉnh lý (1956/1986/1988); Tứ định (Định lượng 3.500, Định hình, Định âm, Định tự).',
        },
        children: [
          {
            id: 'ch3-m5-1',
            label: { zh: '整理3方面 & 简化3大类方法', pinyin: 'Zhěnglǐ & Jiǎnhuà fāngfǎ', vi: 'Chỉnh lý 3 mặt & 3 nhóm giản hóa' },
            detail: {
              zh: '省略 / 换偏旁 / 整字替换（含草书楷化 書/為/長、同音替代 穀/鬥/葉）；整理异形词属定形，不属精简字数！',
              pinyin: 'Shěnglüè, huàn piānpáng, zhěngzì tìhuàn.',
              vi: 'Lược bỏ / Đổi thiên bàng / Thay cả chữ; chỉnh lý dị hình từ thuộc Định hình, không thuộc Tinh giản số chữ.',
            },
          },
          {
            id: 'ch3-m5-2',
            label: { zh: '错字(不成字, 最常见) vs 别字(欢渡) · 《说文解字》许慎', pinyin: 'Cuòzì vs Biézì', vi: 'Thác tự vs Biệt tự · Thuyết Văn (Hứa Thận)' },
            detail: {
              zh: '定序：形序法（部首、笔画、号码）vs 音序法（拼音字母，不属形序法）；定音如 粳米 jīngmǐ。',
              pinyin: 'Xíngxùfǎ vs yīnxùfǎ; jīngmǐ.',
              vi: 'Hình tự pháp (bộ thủ, nét, mã số) ≠ Âm tự pháp (Pinyin); 粳米 đọc jīngmǐ.',
            },
          },
        ],
      },
    ],
  },
};
