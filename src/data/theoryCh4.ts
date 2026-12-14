import { ChapterTheory } from '../types/study';

export const CH4_THEORY: ChapterTheory = {
  chapter: 4,
  title: {
    zh: '第四章：词 汇',
    pinyin: 'Dì sì zhāng: Cíhuì',
    vi: 'Chương 4: Từ vựng (Trọng tâm nặng · P.101–156)',
  },
  subtitle: {
    zh: '4.1 词汇概述 · 4.2 词的构造 · 4.3 词义（含4.3.4聚合） · 4.4 词汇构成 · 4.5 熟语 · 4.6 发展与规范',
    pinyin: '4.1 Cíhuì gàishù · 4.2 Cí de gòuzào · 4.3 Cíyì · 4.4 Cíhuì gòuchéng · 4.5 Shúyǔ · 4.6 Fāzhǎn yǔ guīfàn',
    vi: 'Sắp xếp chuẩn 100% theo Mục lục sách (4.1–4.6) để tra soát đối chiếu từng mục và số trang',
  },
  weightTag: '重点章节',
  colorScheme: {
    bg: '#F0FDF4',
    border: '#BBF7D0',
    accent: '#15803D',
    badgeBg: '#DCFCE7',
    badgeText: '#166534',
  },
  sections: [
    // =========================================================================
    // 4.1 词汇概述 (P.101–107)
    // =========================================================================
    {
      id: 'ch4-s1',
      pageTag: 'P.101–107',
      title: {
        zh: '4.1 词汇概述',
        pinyin: '4.1 Cíhuì gàishù',
        vi: '4.1 Khái quát Từ vựng (P.101–107)',
      },
      summary: {
        zh: '词汇是词的总汇（非单个词）。4.1 按书目包含：4.1.1 语素（最小音义结合体）、4.1.2 词（最小独立运用单位，含离合词）、4.1.3 短语（自由/固定）、4.1.4 缩略语（简称/统括）。',
        pinyin: 'Cíhuì shì cí de zǒnghuì. Bāokuò 4.1.1 Yǔsù, 4.1.2 Cí, 4.1.3 Duǎnyǔ, 4.1.4 Suōlüèyǔ.',
        vi: 'Từ vựng là tổng thể các từ. Gồm 4 mục đúng sách: 4.1.1 Hình vị, 4.1.2 Từ (kèm từ ly hợp), 4.1.3 Đoản ngữ, 4.1.4 Từ rút gọn.',
        hybrid: 'Gồm đúng 4 tiểu mục sách (P.101–107): 4.1.1 语素 · 4.1.2 词 (và 离合词) · 4.1.3 短语 · 4.1.4 缩略语.',
      },
      points: [
        {
          zh: '4.1.1 语素是最小的音义结合体。可按音节数（单音节/双音节/多音节，注意花儿/甭为一音双语素）、构词能力（自由/半自由/不自由）及构词作用（词根/词缀）分类。',
          pinyin: 'Yǔsù shì zuìxiǎo yīn yì jiéhétǐ; fēn zìyóu, bànzìyóu, bù zìyóu yǔsù.',
          vi: '4.1.1 Hình vị (âm-nghĩa nhỏ nhất): chia theo âm tiết (lưu ý 花儿/甭 = 1 âm 2 hình vị), năng lực tạo từ (tự do/bán tự do/không tự do), vai trò (gốc/phụ tố).',
        },
        {
          zh: '4.1.2 词是能独立运用的最小语言单位，现代汉语以双音节词为主；词与词汇是个体与集体关系。特殊词“离合词”（动宾式如洗澡/见面，动补式如离开/推翻）单用是词、插入成分是短语，不能直接带宾语。',
          pinyin: 'Cí shì néng dúlì yùnyòng de zuìxiǎo dānwèi; líhécí kě chārù chéngfèn dàn bù zhíjiē dài bīnyǔ.',
          vi: '4.1.2 Từ (đơn vị nhỏ nhất dùng độc lập, song âm chủ đạo); Từ ly hợp (động-tân/động-bổ) chèn thành phần được thành đoản ngữ, không mang trực tiếp tân ngữ.',
        },
        {
          zh: '4.1.3 短语分自由短语（如红纸、搭车）与固定短语（专有名称 + 熟语）。4.1.4 缩略语分简称（五式：北大/扫盲/清华/中小学/奥运会）和统括（四美、三好）。',
          pinyin: 'Duǎnyǔ fēn zìyóu/gùdìng; suōlüèyǔ fēn jiǎnchēng hé tǒngkuò.',
          vi: '4.1.3 Đoản ngữ (Tự do vs Cố định); 4.1.4 Từ rút gọn gồm 简称 (5 cách viết tắt) và 统括 (gộp số: 四美).',
        },
      ],
      examTrap: {
        zh: '易错陷阱：① 1汉字≠1音节≠1语素（“花儿”2字1音节2语素；“甭”1字1音节2语素；“蜻蜓”2字2音节1语素）；② “登陆”不能拆，不是离合词；③ “搭车/修路/看报/红花”是短语，“出席/黑板”是词。',
        pinyin: 'Huār (1 yīn 2 yǔsù); dēnglù bú shì líhécí; chūxí shì cí.',
        vi: 'Bẫy thi: 花儿 (1 âm 2 hình vị), 蜻蜓 (2 âm 1 hình vị); 登陆 KHÔNG phải từ ly hợp; 搭车/红花 là đoản ngữ ≠ 出席/黑板 là từ.',
        hybrid: 'Bẫy: 花儿/甭 [1 âm 2 hình vị] · 蜻蜓 [2 âm 1 hình vị] ｜ 登陆 ≠ 离合词 ｜ 搭车/红花 [短语] ≠ 出席/黑板 [词].',
      },
      structured: {
        quickAnchor: {
          title: {
            zh: '4.1 词汇概述 10秒速记',
            pinyin: '4.1 Sùjì kuàngjià',
            vi: 'Khung nhớ nhanh 4.1 (P.101–107)',
            hybrid: 'Khung nhớ nhanh 4.1 (4 tiểu mục chuẩn sách):',
          },
          lines: [
            {
              label: { zh: '4.1.1 语素', pinyin: 'Yǔsù', vi: '4.1.1 Hình vị', hybrid: '4.1.1 语素' },
              formula: {
                zh: '音节(单/双/多) · 能力(自由/半自由/不自由) · 地位(词根/词缀)',
                pinyin: 'Yīnjié (3) · Nénglì (3) · Dìwèi (2)',
                vi: 'Âm tiết (Đơn/Đôi/Đa) · Khả năng (Tự do/Bán tự do/Không tự do) · Vị trí (Gốc/Phụ tố)',
                hybrid: 'Âm tiết (单/双/多) · Năng lực (自由/半自由/不自由) · Vai trò (词根/词缀)',
              },
            },
            {
              label: { zh: '4.1.2 词·离合', pinyin: 'Cí · Líhécí', vi: '4.1.2 Từ & Ly hợp', hybrid: '4.1.2 词 & 离合词' },
              formula: {
                zh: '最小独立运用单位(实词/虚词) ｜ 离合词：动宾+动补，可插“了/过”，禁直带宾语',
                pinyin: 'Shící/xūcí ｜ Líhécí: dòngbīn/dòngbǔ, bù dài bīnyǔ',
                vi: 'Nhỏ nhất dùng độc lập (Thực/Hư) ｜ Ly hợp: Động-tân/Động-bổ, chèn 了/过, cấm tân ngữ trực tiếp',
                hybrid: 'Độc lập nhỏ nhất (实/虚) ｜ 离合词 (动宾/动补): chèn được, cấm trực tiếp tân ngữ',
              },
            },
            {
              label: { zh: '4.1.3–4 短语/缩略', pinyin: 'Duǎnyǔ/Suōlüèyǔ', vi: '4.1.3–4 Đoản ngữ/Viết tắt', hybrid: '4.1.3–4 短语 · 缩略语' },
              formula: {
                zh: '短语：自由 + 固定(专名+熟语) ｜ 缩略语：简称(5式) + 统括(数字概括)',
                pinyin: 'Zìyóu/gùdìng ｜ Jiǎnchēng (5) + Tǒngkuò',
                vi: 'Đoản ngữ: Tự do + Cố định (Tên riêng + Thục ngữ) ｜ Rút gọn: 简称 (5 cách) + 统括 (gộp số)',
                hybrid: '短语 (自由 + 固定[专名/熟语]) ｜ 缩略语 (简称 5 cách + 统括 gộp số)',
              },
            },
          ],
        },
        blocks: [
          {
            id: 'ch4-4-1-1',
            code: '4.1.1',
            pageTag: 'P.101–103',
            title: { zh: '语素（三种分类角度）', pinyin: 'Yǔsù', vi: 'Hình vị (3 góc độ phân loại)', hybrid: '语素 (Hình vị — đơn vị âm-nghĩa nhỏ nhất)' },
            badge: { zh: '3角度', vi: '3 góc độ' },
            definition: {
              zh: '语言中最小的音义结合体（“蜻”“蜓”单用无意义，合为“蜻蜓”才是一个语素）',
              pinyin: 'Yǔyán zhōng zuìxiǎo de yīn yì jiéhétǐ.',
              vi: 'Thể kết hợp âm-nghĩa nhỏ nhất ("蜻", "蜓" đứng riêng vô nghĩa, ghép "蜻蜓" mới là 1 hình vị)',
              hybrid: 'Thể kết hợp âm-nghĩa nhỏ nhất ("蜻"/"蜓" lẻ vô nghĩa → "蜻蜓" = 1 hình vị).',
            },
            columns: 3,
            cards: [
              {
                id: 'ch4-4-1-1-c1',
                tag: '4.1.1.1',
                title: { zh: '按音节数量分', pinyin: 'Àn yīnjié shùliàng', vi: 'Theo số âm tiết', hybrid: 'Theo số âm tiết (3 loại)' },
                core: {
                  zh: '单音节（多数；特例1音2语素：花儿 huār、甭=不用、叵=不可）、双音节（蜘蛛/尴尬）、多音节（冰淇淋/奥林匹克）',
                  pinyin: 'Dān/shuāng/duō yīnjié; tèli: huār, béng.',
                  vi: 'Đơn (đa số; đặc biệt 1 âm 2 hình vị: 花儿, 甭, 叵), Song (蜘蛛/尴尬), Đa (冰淇淋)',
                  hybrid: '单音节 (đa số; bẫy: 花儿/甭 = 1 âm 2 hình vị) · 双音节 (蜘蛛) · 多音节 (巧克力)',
                },
                example: { zh: '“水”=1音1语素；“花儿”=1音2语素；“琵琶”=2音1语素', pinyin: 'shuǐ; huār; pípa', vi: '水(1-1); 花儿(1-2); 琵琶(2-1)', hybrid: 'VD: 水(1 âm-1 HV) · 花儿(1 âm-2 HV) · 琵琶(2 âm-1 HV)' },
              },
              {
                id: 'ch4-4-1-1-c2',
                tag: '4.1.1.2',
                title: { zh: '按构词能力分', pinyin: 'Àn gòucí nénglì', vi: 'Theo năng lực tạo từ', hybrid: 'Theo năng lực tạo từ (3 loại)' },
                core: {
                  zh: '① 自由语素/成词（可单用）；② 半自由语素（古为词，今不能单用但位置可前可后）；③ 不自由语素（词缀，位置固定且虚化）',
                  pinyin: 'Zìyóu (chéngcí), bànzìyóu, bù zìyóu.',
                  vi: '① Tự do/Thành từ; ② Bán tự do (cổ là từ, nay ko dùng lẻ, vị trí trước/sau linh hoạt); ③ Không tự do (phụ tố, vị trí cố định)',
                  hybrid: '① 自由/成词 (độc lập thành từ) · ② 半自由 (ko đứng lẻ, vị trí tự do) · ③ 不自由 (vị trí cố định)',
                },
                example: {
                  zh: '自由：火、人、山、水 ｜ 半自由：习、语、民、丽 ｜ 不自由：阿-/初-/-们/-者/-化',
                  pinyin: 'huǒ, rén, shān, shuǐ; xí, yǔ, mín, lì; ā-, chū-, -men, -zhě, -huà',
                  vi: 'Tự do: 火、人、山、水; Bán: 习、语、民、丽; Ko tự do: 阿-/初-/-们/-者/-化',
                  hybrid: 'VD: 火、人、山、水 [tự do] · 习、语、民、丽 [bán tự do] · 阿-/初-/-们/-化 [ko tự do]',
                },
                tone: 'accent',
              },
              {
                id: 'ch4-4-1-1-c3',
                tag: '4.1.1.3',
                title: { zh: '按作用与地位分', pinyin: 'Àn zuòyòng dìwèi', vi: 'Theo vai trò & vị trí', hybrid: 'Theo vai trò cấu tạo (2 loại)' },
                core: {
                  zh: '① 词根（词的核心意义，如“一律/第一”的“一”）；② 词缀（附加语法/类属意义，分前缀、后缀）',
                  pinyin: 'Cígēn (héxīn) yǔ cízhuì (qiánzhuì/hòuzhuì).',
                  vi: '① Gốc từ (mang nghĩa cốt lõi); ② Phụ tố (tiền tố trước gốc, hậu tố sau gốc)',
                  hybrid: '① 词根 (gốc từ cốt lõi) · ② 词缀 (tiền tố 阿-/老- · hậu tố -头/-子)',
                },
                example: { zh: '前缀：阿姨、老师、老虎 ｜ 后缀：木头、裤子', pinyin: 'Āyí, lǎoshī; mùtou, kùzi', vi: 'Tiền tố: 阿/老; Hậu tố: 头/子', hybrid: 'VD: 前缀 (阿姨/老师) ｜ 后缀 (木头/裤子)' },
              },
            ],
          },
          {
            id: 'ch4-4-1-2',
            code: '4.1.2',
            pageTag: 'P.104',
            title: { zh: '词（含离合词）', pinyin: 'Cí (hán líhécí)', vi: 'Từ (bao gồm Từ ly hợp)', hybrid: '词 & 离合词 (Từ & Từ ly hợp)' },
            badge: { zh: '高频考点', vi: 'Trọng tâm' },
            definition: {
              zh: '代表一定意义的、最小的能够独立运用的语言单位（一般不能扩展插入成分）；分实词与虚词',
              pinyin: 'Zuìxiǎo de nénggòu dúlì yùnyòng de yǔyán dānwèi.',
              vi: 'Đơn vị ngôn ngữ nhỏ nhất dùng độc lập được (không chèn thêm yếu tố vào giữa); chia Thực từ & Hư từ',
              hybrid: 'Nhỏ nhất dùng độc lập (双音节词 chủ đạo); chia 实词 (có nghĩa thực) vs 虚词 (chỉ ngữ pháp).',
            },
            columns: 2,
            cards: [
              {
                id: 'ch4-4-1-2-c1',
                tag: '1',
                title: { zh: '词的性质与边界', pinyin: 'Cí de xìngzhì', vi: 'Ranh giới của Từ', hybrid: 'Từ vs Đoản ngữ & Từ vựng' },
                core: {
                  zh: '“最小”指不可扩展（“伟大”≠“伟和大”）；词与词汇是个体与集体关系（词汇不能指单个的词）',
                  pinyin: 'Bù kě kuòzhǎn; cí (gètǐ) vs cíhuì (jítǐ).',
                  vi: 'Không thể tách mở rộng ("伟大" ≠ *"伟和大"); 词 [cá thể] ≠ 词汇 [tập thể]',
                  hybrid: 'Không tách mở rộng ("伟大" ≠ *"伟和大"); 词 [cá thể] ≠ 词汇 [tập thể]',
                },
                example: { zh: '词：出席、黑板 ｜ 短语：搭车、修路、红花', pinyin: 'Chūxí vs dāchē', vi: 'Từ: 出席, 黑板 ｜ Đoản ngữ: 搭车, 修路', hybrid: 'VD: Từ (出席/黑板) ≠ Đoản ngữ (搭车/修路/红花)' },
              },
              {
                id: 'ch4-4-1-2-c2',
                tag: '2',
                title: { zh: '离合词（动宾式 & 动补式）', pinyin: 'Líhécí', vi: 'Từ ly hợp (Động-tân & Động-bổ)', hybrid: '离合词 (Động-tân & Động-bổ)' },
                core: {
                  zh: '单用是词，插入成分后是短语（吃亏→吃过亏）；不可直接带宾语（*见面他）；重叠为 AAB',
                  pinyin: 'Dòngbīnshì / dòngbǔshì; kě chārù, bù dài bīnyǔ.',
                  vi: 'Đứng riêng là Từ, chèn thêm thành phần thành Đoản ngữ; Cấm trực tiếp mang tân ngữ; Lặp AAB',
                  hybrid: 'Hợp = Từ (吃亏) · Ly = Đoản ngữ (吃过亏); Cấm mang tân ngữ (*见面他); Lặp AAB',
                },
                example: {
                  zh: '动宾：洗澡/见面/理发/吃苦 ｜ 动补：离开/推翻/提高（“登陆”不是离合词！）',
                  pinyin: 'Xǐzǎo, jiànmiàn; líkāi, tuīfān (dēnglù bú shì)',
                  vi: 'Động-tân: 洗澡/见面; Động-bổ: 离开/推翻 (登陆 không phải!)',
                  hybrid: '动宾: 洗澡/见面/理发 ｜ 动补: 离开/提高 (Bẫy: 登陆 ≠ 离合词)',
                },
                tone: 'accent',
              },
            ],
          },
          {
            id: 'ch4-4-1-3',
            code: '4.1.3',
            pageTag: 'P.104–105',
            title: { zh: '短语（自由短语 vs 固定短语）', pinyin: 'Duǎnyǔ', vi: 'Đoản ngữ (Tự do vs Cố định)', hybrid: '短语 (Đoản ngữ: Tự do vs Cố định)' },
            badge: { zh: '2类', vi: '2 loại' },
            definition: {
              zh: '词和词的语法组合，可单说单用但不是“最小”的独立运用单位',
              pinyin: 'Cí yǔ cí de yǔfǎ zǔhé.',
              vi: 'Tổ hợp ngữ pháp của từ với từ, dùng độc lập được nhưng không phải đơn vị nhỏ nhất',
              hybrid: 'Tổ hợp ngữ pháp của từ + từ (có thể đứng độc lập nhưng KHÔNG phải đơn vị nhỏ nhất).',
            },
            columns: 2,
            cards: [
              {
                id: 'ch4-4-1-3-c1',
                tag: '4.1.3.1',
                title: { zh: '自由短语', pinyin: 'Zìyóu duǎnyǔ', vi: 'Đoản ngữ tự do', hybrid: '自由短语 (Đoản ngữ tự do)' },
                core: {
                  zh: '根据表达需要临时组合，成分可替换或拆改',
                  pinyin: 'Línshí zǔhé, kě tìhuàn.',
                  vi: 'Ghép lâm thời theo nhu cầu biểu đạt, thay thế hoặc tách đổi được',
                  hybrid: 'Ghép lâm thời theo nhu cầu giao tiếp, có thể thay thế từ bên trong',
                },
                example: { zh: '红纸、大箱子、风景优美、主持会议', pinyin: 'hóngzhǐ, dà xiāngzi, zhǔchí huìyì', vi: 'giấy đỏ, thùng lớn, phong cảnh đẹp, chủ trì họp', hybrid: 'VD: 红纸、大箱子、风景优美、主持会议' },
              },
              {
                id: 'ch4-4-1-3-c2',
                tag: '4.1.3.2',
                title: { zh: '固定短语', pinyin: 'Gùdìng duǎnyǔ', vi: 'Đoản ngữ cố định', hybrid: '固定短语 (Đoản ngữ cố định)' },
                core: {
                  zh: '组合定型（不可随意增减/换序），造句时相当于一个词；含 (1) 专有名称 & (2) 熟语',
                  pinyin: 'Dìngxíng, xiāngdāng yú yī gè cí; zhuānmíng yǔ shúyǔ.',
                  vi: 'Định hình chặt (không đổi thứ tự như 满城风雨≠满市风雨); gồm Tên riêng & Thục ngữ (4.5)',
                  hybrid: 'Định hình cố định, dùng như 1 từ; gồm (1) 专有名称 (tên riêng) & (2) 熟语 (mục 4.5)',
                },
                example: { zh: '专名：北京大学 ｜ 熟语：成语、惯用语、歇后语、谚语', pinyin: 'Běijīng Dàxué; shúyǔ', vi: 'Tên riêng: ĐH Bắc Kinh; Thục ngữ: 4 loại', hybrid: 'VD: 专名 (学校/机关名) · 熟语 (成语/惯用语/歇后语/谚语)' },
              },
            ],
          },
          {
            id: 'ch4-4-1-4',
            code: '4.1.4',
            pageTag: 'P.105–107',
            title: { zh: '缩略语（简称 vs 统括）', pinyin: 'Suōlüèyǔ', vi: 'Từ rút gọn (Giản xưng vs Thống quát)', hybrid: '缩略语 (Từ rút gọn: 简称 & 统括)' },
            badge: { zh: '2类', vi: '2 loại' },
            definition: {
              zh: '经过压缩省略的较长名称或习用短语，分为“简称”和“统括”两类',
              pinyin: 'Jīngguò yāsuō shěnglüè de cíyǔ, fēn jiǎnchēng hé tǒngkuò.',
              vi: 'Rút ngắn cụm từ/tên gọi dài để tiện xưng gọi, chia làm Giản xưng (4.1.4.1) và Thống quát (4.1.4.2)',
              hybrid: 'Rút gọn từ cụm dài, gồm 2 loại: 4.1.4.1 简称 (tên viết tắt) & 4.1.4.2 统括 (gộp bằng số).',
            },
            columns: 2,
            cards: [
              {
                id: 'ch4-4-1-4-c1',
                tag: '4.1.4.1',
                title: { zh: '简称（五种方式）', pinyin: 'Jiǎnchēng', vi: 'Giản xưng (5 cách rút gọn)', hybrid: '简称 (5 cách rút ghép)' },
                core: {
                  zh: '(1) 各取前素；(2) 前取前、后取后；(3) 省前/后半；(4) 省并列相同语素；(5) 取音译词首字',
                  pinyin: 'Wǔ zhǒng jiǎnchēng fāngshì.',
                  vi: '(1) Lấy đầu+đầu; (2) Đầu+cuối; (3) Bỏ nửa; (4) Gộp trùng; (5) Chữ đầu ngoại lai',
                  hybrid: '(1) Đầu+đầu (北大) · (2) Đầu+cuối (扫盲/高校) · (3) Bỏ nửa (清华) · (4) Gộp trùng (中小学) · (5) Âm đầu ngoại lai (奥运会)',
                },
                example: { zh: '北京大学→北大；扫除文盲→扫盲；清华大学→清华；中学小学→中小学', pinyin: 'Běidà, sǎománg, Qīnghuá, zhōngxiǎoxué', vi: '北大, 扫盲, 清华, 中小学', hybrid: 'VD: 北大 · 环保 · 扫盲 · 外长 · 清华 · 奥运会' },
              },
              {
                id: 'ch4-4-1-4-c2',
                tag: '4.1.4.2',
                title: { zh: '统括（数字概括）', pinyin: 'Tǒngkuò', vi: 'Thống quát (khái quát bằng số)', hybrid: '统括 (Gộp bằng con số)' },
                core: {
                  zh: '用数字把并列多项的共同语素概括在一起',
                  pinyin: 'Yòng shùzì gàikuò gòngtóng chéngfèn.',
                  vi: 'Dùng con số gộp các yếu tố chung có cấu trúc song song',
                  hybrid: 'Dùng con số gộp chung các mục có yếu tố giống nhau',
                },
                example: { zh: '四美（心灵/语言/行为/环境美）、三好、五讲', pinyin: 'Sìměi, sānhǎo, wǔjiǎng', vi: 'Tứ mỹ (Tâm hồn/Ngôn ngữ/Hành vi/Môi trường đẹp), Tam hảo', hybrid: 'VD: 四美 (tâm hồn·ngôn ngữ·hành vi·môi trường đẹp) · 三好' },
              },
            ],
          },
        ],
      },
    },

    // =========================================================================
    // 4.2 词的构造 (P.108–114)
    // =========================================================================
    {
      id: 'ch4-s2',
      pageTag: 'P.108–114',
      title: {
        zh: '4.2 词的构造',
        pinyin: '4.2 Cí de gòuzào',
        vi: '4.2 Cấu tạo Từ (P.108–114)',
      },
      summary: {
        zh: '按语素数量分为：4.2.1 单纯词（1个语素：单音节 + 多音节4类[联绵/叠音/音译/拟声]）和 4.2.2 合成词（≥2个语素：复合式5小类 + 重叠式2小类 + 附加式3小类）。',
        pinyin: 'Fēnwéi 4.2.1 Dānchúncí (1 yǔsù) hé 4.2.2 Héchéngcí (≥2 yǔsù: fùhéshì, chóngdiéshì, fùjiāshì).',
        vi: 'Chia theo số hình vị: 4.2.1 Từ đơn thuần (1 hình vị: đơn âm + 4 loại đa âm) & 4.2.2 Từ hợp thành (≥2 hình vị: Ghép 5 kiểu + Trùng điệp 2 kiểu + Phụ gia 3 kiểu).',
        hybrid: '4.2.1 单纯词 (1 hình vị: 单音节 + 多音节 4 loại) ｜ 4.2.2 合成词 (≥2 hình vị: 复合 5 · 重叠 2 · 附加 3).',
      },
      points: [
        {
          zh: '4.2.1 单纯词由1个语素构成（不可拆解单字意义），分单音节词与多音节词（图4-1：联绵词、叠音词、音译外来词、拟声词）。联绵词分双声、叠韵、其他三类。',
          pinyin: 'Dānchúncí fēn dānyīnjié hé duōyīnjié (liánmián, diéyīn, yīnyì, nǐshēng).',
          vi: '4.2.1 Từ đơn thuần (1 hình vị) gồm Đơn âm tiết & Đa âm tiết (4 loại theo 图4-1: Liên miên [song thanh/điệp vận/khác], Láy âm, Phiên âm, Tượng thanh).',
        },
        {
          zh: '4.2.2.1 复合式合成词分5类：联合式（分同义/反义/相关/偏义复词4小类）、偏正式、补充式、动宾式、主谓式。',
          pinyin: 'Fùhéshì fēn liánhé (4 xiǎolèi), piānzhèng, bǔchōng, dòngbīn, zhǔwèi.',
          vi: '4.2.2.1 Kiểu ghép 5 loại: Liên hợp (4 tiểu loại, chú ý 偏义复词 như 忘记/国家/质量), Thiên chính, Bổ sung, Động tân, Chủ vị.',
        },
        {
          zh: '4.2.2.2 重叠式（AA式如爸爸/常常，AABB式如口口声声）；4.2.2.3 附加式/派生式（前缀+词根如老师，词根+后缀如刀子/绿化，词根+叠音词缀如绿油油/乱糟糟）。',
          pinyin: 'Chóngdiéshì (AA/AABB); fùjiāshì (qiánzhuì+gēn / gēn+hòuzhuì / gēn+diéyīnzhuì).',
          vi: '4.2.2.2 Trùng điệp (AA, AABB); 4.2.2.3 Phụ gia (Tiền tố+gốc, Gốc+hậu tố, Gốc+hậu tố láy âm như 乱糟糟).',
        },
      ],
      examTrap: {
        zh: '高频考题：① “猩猩、往往、悄悄”是叠音单纯词（单字无义），而“弟弟、常常、试试”是重叠式合成词（词根有义）！② “老人”的“老”是词根，“老师/老虎”的“老”是前缀！③ 联合式中的偏义复词（如“忘记、窗户、质量”）只有一个词根保留意义。',
        pinyin: 'Xīngxing (diéyīn dānchún) vs dìdi (chóngdié héchéng); lǎorén vs lǎoshī.',
        vi: 'Bẫy thi: 猩猩/往往 = láy âm đơn thuần ≠ 弟弟/常常 = trùng điệp hợp thành; 老人 [老=gốc từ] ≠ 老师/老虎 [老=tiền tố]; 忘记/窗户 = 偏义复词.',
        hybrid: 'Bẫy: 猩猩/往往 [叠音单纯词] ≠ 弟弟/常常 [重叠合成词] ｜ 老人 [gốc] ≠ 老师 [tiền tố] ｜ 忘记/国家/窗户 [偏义复词].',
      },
      structured: {
        quickAnchor: {
          title: {
            zh: '4.2 词的构造 10秒速记',
            pinyin: '4.2 Sùjì kuàngjià',
            vi: 'Khung nhớ nhanh 4.2 (P.108–114)',
            hybrid: 'Khung nhớ nhanh 4.2 (Đồ hình 图4-1 & 图4-2):',
          },
          lines: [
            {
              label: { zh: '4.2.1 单纯词', pinyin: 'Dānchúncí', vi: '4.2.1 Đơn thuần', hybrid: '4.2.1 单纯词 (1 HV)' },
              formula: {
                zh: '单音节(人/水) + 多音节4类：联绵(双声/叠韵/其他) · 叠音(猩猩) · 音译(咖啡) · 拟声(哗啦)',
                pinyin: 'Dān + Duō 4 lèi: liánmián, diéyīn, yīnyì, nǐshēng',
                vi: 'Đơn âm + Đa âm 4 loại: Liên miên (song/điệp/khác) · Láy âm (猩猩) · Phiên âm (咖啡) · Tượng thanh (哗啦)',
                hybrid: '单音节 + 多音节 4 loại: 联绵 (双声/叠韵/其他) · 叠音 (猩猩) · 音译 (咖啡) · 拟声 (哗啦)',
              },
            },
            {
              label: { zh: '4.2.2 合成词', pinyin: 'Héchéngcí', vi: '4.2.2 Hợp thành', hybrid: '4.2.2 合成词 (≥2 HV)' },
              formula: {
                zh: '复合(联合/偏正/补充/动宾/主谓) + 重叠(AA/AABB) + 附加(前+根 / 根+后 / 根+叠音缀)',
                pinyin: 'Fùhé (5) + Chóngdié (2) + Fùjiā (3)',
                vi: 'Ghép (5 kiểu) + Trùng điệp (AA/AABB) + Phụ gia (3 kiểu)',
                hybrid: '复合 (联合/偏正/补充/动宾/主谓) + 重叠 (AA/AABB) + 附加 (前+根 / 根+后 / 根+叠音)',
              },
            },
          ],
        },
        blocks: [
          {
            id: 'ch4-4-2-1',
            code: '4.2.1',
            pageTag: 'P.108–110',
            title: { zh: '单纯词（1个语素）', pinyin: 'Dānchúncí', vi: 'Từ đơn thuần (1 hình vị)', hybrid: '单纯词 (1 hình vị — 图4-1)' },
            badge: { zh: '单音 + 4类多音', vi: 'Đơn âm + 4 loại đa âm' },
            definition: {
              zh: '由一个语素单独构成的词，不可拆开解释各音节意义（按音节分 4.2.1.1 单音节 & 4.2.1.2 多音节）',
              pinyin: 'Yóu yī gè yǔsù dāndú gòuchéng de cí.',
              vi: 'Từ do 1 hình vị cấu tạo, các âm tiết tách lẻ không có nghĩa (gồm 4.2.1.1 Đơn âm & 4.2.1.2 Đa âm)',
              hybrid: '1 hình vị tạo thành (tách chữ lẻ vô nghĩa): 4.2.1.1 单音节 & 4.2.1.2 多音节 (4 loại).',
            },
            columns: 2,
            cards: [
              {
                id: 'ch4-4-2-1-c1',
                tag: '4.2.1.1',
                title: { zh: '单音节单纯词', pinyin: 'Dānyīnjié dānchúncí', vi: 'Đơn thuần đơn âm tiết', hybrid: '单音节单纯词 (Đơn âm tiết)' },
                core: { zh: '由一个单音节语素构成', pinyin: 'Yī gè dānyīnjié yǔsù.', vi: '1 âm tiết = 1 hình vị = 1 từ', hybrid: '1 âm tiết = 1 hình vị = 1 từ' },
                example: { zh: '人、看、红、山、水、走、吗', pinyin: 'rén, kàn, hóng, shān, shuǐ', vi: 'người, nhìn, đỏ, núi, nước', hybrid: 'VD: 人、看、红、山、水、走、吗' },
              },
              {
                id: 'ch4-4-2-1-c2',
                tag: '(1)',
                title: { zh: '联绵词（3小类）', pinyin: 'Liánmiáncí', vi: 'Từ liên miên (3 tiểu loại)', hybrid: '多音节 (1) 联绵词 (3 tiểu loại)' },
                core: {
                  zh: 'a. 双声（声母同）；b. 叠韵（韵母/韵尾同）；c. 其他（声韵均不同/不相近）',
                  pinyin: 'a. Shuāngshēng; b. Diéyùn; c. Qítā.',
                  vi: 'a. Song thanh (cùng thanh mẫu); b. Điệp vận (cùng vận/vần); c. Khác (声韵均不同)',
                  hybrid: 'a. 双声 [cùng thanh mẫu] · b. 叠韵 [cùng vận mẫu] · c. 其他 [khác cả 2]',
                },
                example: {
                  zh: '双声：伶俐/吩咐/尴尬/忐忑 ｜ 叠韵：从容/蜻蜓/徘徊/骆驼 ｜ 其他：蝴蝶/珊瑚/芙蓉',
                  pinyin: 'Línglì/fēnfù/gāngà/tǎntè; cóngróng/qīngtíng/páihuái; húdié/shānhú',
                  vi: 'Song thanh: 伶俐/吩咐/尴尬/忐忑; Điệp vận: 从容/蜻蜓/徘徊; Khác: 蝴蝶/珊瑚',
                  hybrid: '双声(伶俐/吩咐/尴尬/忐忑) · 叠韵(从容/蜻蜓/徘徊) · 其他(蝴蝶/珊瑚)',
                },
              },
              {
                id: 'ch4-4-2-1-c3',
                tag: '(2)',
                title: { zh: '叠音词', pinyin: 'Diéyīncí', vi: 'Từ láy âm (đơn thuần)', hybrid: '多音节 (2) 叠音词 (Láy âm đơn thuần)' },
                core: {
                  zh: '两个相同音节重叠才表一个整体意义，单说一音无义',
                  pinyin: 'Liǎng gè xiāngtóng yīnjié diéyòng cái yǒuyì.',
                  vi: 'Lặp 2 âm giống nhau mới có nghĩa, tách 1 âm vô nghĩa (khác 重叠式 hợp thành!)',
                  hybrid: 'Lặp 2 âm giống nhau mới có nghĩa, tách 1 âm vô nghĩa (≠ 重叠式)',
                },
                example: { zh: '猩猩、往往、悄悄、苍苍、孜孜（≠ 弟弟、常常）', pinyin: 'xīngxing, wǎngwǎng, qiāoqiāo', vi: 'đười ươi, thường thường, lặng lẽ (≠ 弟弟/常常)', hybrid: 'VD: 猩猩、往往、悄悄、孜孜 (≠ 弟弟、常常)' },
                tone: 'accent',
              },
              {
                id: 'ch4-4-2-1-c4',
                tag: '(3)-(4)',
                title: { zh: '音译外来词 & 拟声词', pinyin: 'Yīnyì wàiláicí & Nǐshēngcí', vi: 'Từ phiên âm & Từ tượng thanh', hybrid: '多音节 (3) 音译外来词 & (4) 拟声词' },
                core: {
                  zh: '(3) 用汉字译写外语读音；(4) 模拟各种声音，整体为一个语素',
                  pinyin: 'Yīnyì wàilái dúyīn; mónǐ shēngyīn.',
                  vi: '(3) Phiên âm tiếng nước ngoài (整体=1 hình vị); (4) Mô phỏng âm thanh',
                  hybrid: '(3) 音译外来词 [phiên âm nước ngoài] · (4) 拟声词 [mô phỏng âm thanh]',
                },
                example: { zh: '音译：吉他/咖啡/沙发/奥林匹克 ｜ 拟声：哗啦/叮当/扑通/乒乓', pinyin: 'kāfēi, shāfā; huālā, dīngdāng', vi: 'Phiên âm: 咖啡/沙发; Tượng thanh: 哗啦/叮当', hybrid: '音译(吉他/咖啡/沙发) ｜ 拟声(哗啦/叮当/扑通)' },
              },
            ],
          },
          {
            id: 'ch4-4-2-2',
            code: '4.2.2',
            pageTag: 'P.110–114',
            title: { zh: '合成词（≥2个语素）', pinyin: 'Héchéngcí', vi: 'Từ hợp thành (≥2 hình vị)', hybrid: '合成词 (≥2 hình vị — 图4-2)' },
            badge: { zh: '复合5 · 重叠2 · 附加3', vi: 'Ghép 5 · Lặp 2 · Phụ gia 3' },
            groups: [
              {
                id: 'ch4-4-2-2-g1',
                code: '4.2.2.1',
                title: { zh: '复合式（词根+词根 · 5大类）', pinyin: 'Fùhéshì (5 dà lèi)', vi: 'Kiểu ghép ngữ căn (5 loại chính)', hybrid: '4.2.2.1 复合式 (Ghép 2+ gốc từ · 5 kiểu)' },
                countTag: { zh: '5类', vi: '5 loại' },
                items: [
                  {
                    id: 'ch4-4-2-2-a1',
                    tag: '(1)',
                    title: { zh: '联合式（4小类）', pinyin: 'Liánhéshì', vi: 'Liên hợp (4 tiểu loại)', hybrid: '联合式 (Đẳng lập · 4 tiểu loại)' },
                    core: {
                      zh: 'a. 同义(语言/朋友)；b. 反义(买卖/开关)；c. 相关(水土/江山)；d. 偏义复词(一词根失义)',
                      pinyin: 'Tóngyì, fǎnyì, xiāngguān, piānyì.',
                      vi: 'a. Đồng nghĩa; b. Trái nghĩa; c. Liên quan; d. Thiên nghĩa (1 gốc mất nghĩa)',
                      hybrid: 'a. 同义(语言) · b. 反义(开关) · c. 相关(江山) · d. 偏义(1 gốc mất nghĩa)',
                    },
                    example: { zh: '偏义复词：忘记、国家、质量、窗户、睡觉、动静', pinyin: 'wàngjì, guójiā, zhìliàng, chuānghu', vi: 'Thiên nghĩa: 忘记, 国家, 质量, 窗户, 睡觉', hybrid: 'Bẫy 偏义复词: 忘记 · 国家 · 质量 · 窗户 · 睡觉' },
                    tone: 'accent',
                  },
                  {
                    id: 'ch4-4-2-2-a2',
                    tag: '(2)',
                    title: { zh: '偏正式', pinyin: 'Piānzhèngshì', vi: 'Thiên chính (trước bổ nghĩa sau)', hybrid: '偏正式 (Trước phụ, sau chính)' },
                    core: { zh: '前一词根限制或修饰后一词根，以后一词根为主', pinyin: 'Qián xiūshì hòu.', vi: 'Gốc trước hạn định/tu sức cho gốc sau', hybrid: 'Gốc trước bổ nghĩa cho gốc trung tâm sau' },
                    example: { zh: '公园、白菜、象牙、电车、宣纸、烧饼、笔直、雪白', pinyin: 'gōngyuán, xiàngyá, bǐzhí', vi: 'công viên, ngà voi, xe điện, giấy Tuyên, thẳng tắp', hybrid: 'VD: 公园、白菜、象牙、电车、宣纸、烧饼、笔直' },
                  },
                  {
                    id: 'ch4-4-2-2-a3',
                    tag: '(3)',
                    title: { zh: '补充式', pinyin: 'Bǔchōngshì', vi: 'Bổ sung (sau bổ kết quả/lượng)', hybrid: '补充式 (Sau bổ kết quả/lượng)' },
                    core: { zh: '后一词根补充说明前一词根的结果、趋向或计量', pinyin: 'Hòu bǔchōng qián.', vi: 'Gốc sau bổ sung kết quả cho động từ (hoặc đơn vị cho danh từ)', hybrid: 'Gốc sau bổ kết quả cho động từ (推翻) hoặc đơn vị (车辆)' },
                    example: { zh: '推翻、改进、摧毁、打倒、提高 ｜ 车辆、人口', pinyin: 'tuīfān, gǎijìn, cuīhuǐ, tígāo', vi: 'lật đổ, cải tiến, phá hủy, nâng cao', hybrid: 'VD: 推翻、改进、摧毁、打倒、提高 ｜ 车辆' },
                  },
                  {
                    id: 'ch4-4-2-2-a4',
                    tag: '(4)',
                    title: { zh: '动宾式', pinyin: 'Dòngbīnshì', vi: 'Động tân (hành động + đối tượng)', hybrid: '动宾式 (Hành động + đối tượng)' },
                    core: { zh: '前一词根表动作行为，后一词根表动作支配的对象', pinyin: 'Dòngzuò + duìxiàng.', vi: 'Trước là động tác, sau là đối tượng chịu tác động', hybrid: 'Trước động từ + sau tân ngữ chịu tác động' },
                    example: { zh: '司机、出席、关心、注意、结果', pinyin: 'sījī, chūxí, guānxīn', vi: 'tài xế, tham dự, quan tâm', hybrid: 'VD: 司机、出席、关心、注意' },
                  },
                  {
                    id: 'ch4-4-2-2-a5',
                    tag: '(5)',
                    title: { zh: '主谓式', pinyin: 'Zhǔwèishì', vi: 'Chủ vị (chủ thể + trần thuật)', hybrid: '主谓式 (Chủ thể + vị ngữ)' },
                    core: { zh: '前一词根是被陈述对象，后一词根对它进行陈述说明', pinyin: 'Zhǔyǔ + wèiyǔ.', vi: 'Trước là chủ thể, sau miêu tả/trần thuật cho trước', hybrid: 'Trước là chủ thể + sau trần thuật trạng thái/hành động' },
                    example: { zh: '地震、年轻、口吃、眼红、心疼', pinyin: 'dìzhèn, niánqīng, kǒuchī', vi: 'động đất, trẻ tuổi, nói lắp', hybrid: 'VD: 地震、年轻、口吃、眼红' },
                  },
                ],
              },
              {
                id: 'ch4-4-2-2-g2',
                code: '4.2.2.2–3',
                title: { zh: '重叠式（AA/AABB）& 附加式/派生式（3类）', pinyin: 'Chóngdiéshì & Fùjiāshì', vi: 'Trùng điệp (2 kiểu) & Phụ gia (3 kiểu)', hybrid: '4.2.2.2 重叠式 & 4.2.2.3 附加式 (派生式)' },
                countTag: { zh: '2类', vi: '2 nhóm' },
                items: [
                  {
                    id: 'ch4-4-2-2-b1',
                    tag: '4.2.2.2',
                    title: { zh: '重叠式（AA式 · AABB式）', pinyin: 'Chóngdiéshì', vi: 'Trùng điệp (AA · AABB)', hybrid: '重叠式 (AA式 · AABB式)' },
                    core: {
                      zh: '相同语素重叠而成（每一半本身就是语素）：(1) AA式；(2) AABB式',
                      pinyin: 'Xiāngtóng yǔsù chóngdié.',
                      vi: 'Lặp cùng hình vị có nghĩa gốc: (1) Kiểu AA; (2) Kiểu AABB',
                      hybrid: 'Lặp cùng 1 hình vị (mỗi nửa tự có nghĩa): (1) AA式 · (2) AABB式',
                    },
                    example: { zh: 'AA：爸爸、哥哥、试试、常常 ｜ AABB：口口声声、堂堂正正', pinyin: 'bàba, chángcháng; kǒukǒushēngshēng', vi: 'AA: bố, thường xuyên; AABB: hùng hồn, đường hoàng', hybrid: 'VD: AA (爸爸/试试/常常) ｜ AABB (口口声声/堂堂正正)' },
                  },
                  {
                    id: 'ch4-4-2-2-b2',
                    tag: '4.2.2.3',
                    title: { zh: '附加式（派生式 · 3类）', pinyin: 'Fùjiāshì (Pàishēngshì)', vi: 'Phụ gia / Phái sinh (3 loại)', hybrid: '附加式 / 派生式 (3 loại)' },
                    core: {
                      zh: '(1) 前缀+词根；(2) 词根+后缀；(3) 词根+叠音词缀（乱糟糟）',
                      pinyin: 'Qiánzhuì+gēn / gēn+hòuzhuì / gēn+diéyīnzhuì.',
                      vi: '(1) Tiền tố+gốc; (2) Gốc+hậu tố; (3) Gốc+hậu tố láy âm (乱糟糟)',
                      hybrid: '(1) 前缀+词根 (老/阿/小) · (2) 词根+后缀 (子/儿/化) · (3) 词根+叠音词缀',
                    },
                    example: {
                      zh: '阿姨/老师 ｜ 刀子/绿化 ｜ 绿油油/乱糟糟（陷阱：“老人”是偏正式，非附加式！）',
                      pinyin: 'āyí, lǎoshī; dāozi; lǜyóuyóu, luànzāozāo',
                      vi: '阿姨/老师; 刀子; 绿油油/乱糟糟 ("老人" không phải phụ gia)',
                      hybrid: 'VD: 老师/阿姨 · 刀子/绿化 · 绿油油/乱糟糟 (Bẫy: 老人 = 偏正式!)',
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
    // 4.3 词义 (P.114–133) — 4.3.1, 4.3.2, 4.3.3, 4.3.4
    // =========================================================================
    {
      id: 'ch4-s3',
      pageTag: 'P.114–133',
      title: {
        zh: '4.3 词义（性质·构成·分解·聚合）',
        pinyin: '4.3 Cíyì',
        vi: '4.3 Nghĩa từ (P.114–133 · Đủ 4 tiểu mục 4.3.1–4.3.4)',
      },
      summary: {
        zh: '4.3 涵盖词义全部核心理论：4.3.1 词义的性质（概括/模糊/民族）、4.3.2 词义的构成（理性义+色彩义）、4.3.3 词义的分解（义项/单多义/同音词/义素）、4.3.4 词义的聚合（语义场/同义词/反义词 P.125–133）。',
        pinyin: '4.3 Bāokuò: 4.3.1 Xìngzhì, 4.3.2 Gòuchéng, 4.3.3 Fēnjiě, 4.3.4 Jùhé.',
        vi: 'Đầy đủ 4 mục sách: 4.3.1 Tính chất · 4.3.2 Cấu thành · 4.3.3 Phân giải (Nghĩa vị/Đơn-Đa nghĩa/Đồng âm/Nghĩa tố) · 4.3.4 Tập hợp nghĩa từ (Tr.125–133).',
        hybrid: 'Đủ 4 mục sách (P.114–133): 4.3.1 性质 · 4.3.2 构成 · 4.3.3 分解 · 4.3.4 聚合 (语义场 · 同义词 · 反义词).',
      },
      points: [
        {
          zh: '4.3.1 词义三大性质：概括性、模糊性（深浅/上午中午界限不绝对）、民族性。4.3.2 词义构成：理性义/概念义（实词必备）+ 色彩义/附属义（感情、语体、形象六类感官/动态色彩）。',
          pinyin: 'Sān xìngzhì (gàikuò/móhu/mínzú); lǐxìngyì + sècǎiyì.',
          vi: '4.3.1 3 tính chất (Khái quát, Mơ hồ, Dân tộc); 4.3.2 Cấu thành: Nghĩa lý tính (bắt buộc) + Sắc thái (Tình cảm, Ngữ thể, Hình tượng).',
        },
        {
          zh: '4.3.3 词义分解：4.3.3.1 义项（词典释义最小单位）；4.3.3.2 单义词 vs 4.3.3.3 多义词（占多数；含本义、基本义[现代最常用 ★]、转义[引申义/比喻义]）；4.3.3.4 同音词（同形同音/异形同音）；4.3.3.5 义素（最小语义单位，对比分析[+]/[-]）。',
          pinyin: '4.3.3 Fēnjiě: yìxiàng, dānyì/duōyì, tóngyīn, yìsù.',
          vi: '4.3.3 Phân giải: Nghĩa vị → Đơn/Đa nghĩa (Bản nghĩa, Cơ bản ★, Dẫn thân, Ẩn dụ) → Đồng âm (đồng/dị hình) → Nghĩa tố ([+]/[-]).',
        },
        {
          zh: '4.3.4 词义聚合（P.125–133）：4.3.4.1 语义场（层次性：类属/顺序/关系）；4.3.4.2 同义词（等义/近义 + 辨析理性4点·色彩3点·语法2点 + 作用）；4.3.4.3 反义词（绝对/相对 + 构成3条件）。',
          pinyin: '4.3.4 Jùhé: Yǔyìchǎng + Tóngyìcí + Fǎnyìcí.',
          vi: '4.3.4 Tập hợp nghĩa từ (P.125–133): Trường nghĩa (3) + Từ đồng nghĩa (2 loại + 4-3-2) + Từ trái nghĩa (2 loại + 3 điều kiện).',
        },
      ],
      examTrap: {
        zh: '高频陷阱：① 现代最常用的是“基本义”（不是“引申义”）；② “好坏(hǎo)”与“喜好(hào)”读音不同，是同形异音词，不是多义词；③ “教师—学生”属关系义场；④ “团结—勾结”属感情色彩不同；⑤ “完整—残缺”是绝对反义词；⑥ “甜—不甜”不是反义词。',
        pinyin: 'Jīběnyì zuì chángyòng; hǎo vs hào shì tóngxíng yìyīncí; tián ≠ bùtián.',
        vi: 'Bẫy thi: Dùng nhiều nhất = 基本义 (≠ 引申义); 好(hǎo)/好(hào) = đồng hình dị âm (≠ đa nghĩa); 教师—学生 [quan hệ]; 完整—残缺 [tuyệt đối]; 甜 ≠ 不甜.',
        hybrid: 'Chốt bẫy 4.3: Thường dùng nhất = 基本义 (≠ 引申义) ｜ 好(hǎo)/好(hào) = 同形异音 (≠ 多义) ｜ 团结/勾结 [感情] ｜ 完整/残缺 [绝对] ｜ 甜 ≠ 不甜.',
      },
      structured: {
        quickAnchor: {
          title: {
            zh: '4.3 词义（含4.3.4）10秒速记框架',
            pinyin: '4.3 Sùjì kuàngjià',
            vi: 'Khung nhớ siêu tốc 4.3 (Đặc biệt 4.3.4 trong 10 giây)',
            hybrid: 'Khung nhớ siêu tốc 4.3 (và 4.3.4 trong 10 giây):',
          },
          lines: [
            {
              label: { zh: '4.3.1–3 性质/解', pinyin: 'Xìngzhì/Gòuchéng/Fēnjiě', vi: '4.3.1–3 Tính/Cấu/Giải', hybrid: '4.3.1–3 性质·构成·分解' },
              formula: {
                zh: '性质(概括/模糊/民族) ｜ 构成(理性+色彩) ｜ 分解(义项 · 本/基本/引申/比喻 · 同音 · 义素[+/-])',
                pinyin: 'Sān xìngzhì ｜ Lǐxìng + sècǎi ｜ Yìxiàng, duōyì, tóngyīn, yìsù',
                vi: 'Tính chất(3) ｜ Cấu thành(Lý tính + Sắc thái) ｜ Phân giải(Nghĩa vị · 4 loại nghĩa · Đồng âm · Nghĩa tố)',
                hybrid: '性质(概括/模糊/民族) ｜ 构成(理性+色彩) ｜ 分解(义项 · 本/基本★/引申/比喻 · 同音 · 义素)',
              },
            },
            {
              label: { zh: '4.3.4.1 语义场', pinyin: 'Yǔyìchǎng', vi: '4.3.4.1 Trường nghĩa', hybrid: '4.3.4.1 语义场' },
              formula: {
                zh: '类属 + 顺序 + 关系（层次性）',
                pinyin: 'Lèishǔ + Shùnxù + Guānxì',
                vi: 'Loại thuộc + Thứ tự + Quan hệ (tầng bậc)',
                hybrid: '类属 + 顺序 + 关系',
              },
            },
            {
              label: { zh: '4.3.4.2 同义词', pinyin: 'Tóngyìcí', vi: '4.3.4.2 Đồng nghĩa', hybrid: '4.3.4.2 同义词' },
              formula: {
                zh: '等义 + 近义 ｜ 辨析：理性(轻重/范围/个集/侧重) + 色彩(感情/语体/形象) + 语法(词性/搭配)',
                pinyin: 'Děngyì + Jìnyì ｜ Lǐxìng (4) + Sècǎi (3) + Yǔfǎ (2)',
                vi: 'Đẳng nghĩa + Cận nghĩa ｜ Phân biệt: Lý tính (4) + Sắc thái (3) + Ngữ pháp (2)',
                hybrid: '等义 + 近义 ｜ 辨析：理性 (轻重/范围/个集/侧重) + 色彩 (感情/语体/形象) + 语法 (词性/搭配)',
              },
            },
            {
              label: { zh: '4.3.4.3 反义词', pinyin: 'Fǎnyìcí', vi: '4.3.4.3 Trái nghĩa', hybrid: '4.3.4.3 反义词' },
              formula: {
                zh: '绝对(无中间) + 相对(有中间) ｜ 条件：同范畴 + 词对词 + 非一对一',
                pinyin: 'Juéduì + Xiāngduì ｜ Tóng fànchóu + Cí duì cí + Fēi yī duì yī',
                vi: 'Tuyệt đối (ko trung gian) + Tương đối (có trung gian) ｜ ĐK: Cùng phạm trù + Từ-với-từ + Không 1-1',
                hybrid: '绝对 (无中间) + 相对 (有中间) ｜ 条件：同范畴 + 词对词 + 非一对一',
              },
            },
          ],
        },
        blocks: [
          // 4.3.1 词义的性质 (P.115)
          {
            id: 'ch4-4-3-1',
            code: '4.3.1',
            pageTag: 'P.115',
            title: { zh: '词义的性质', pinyin: 'Cíyì de xìngzhì', vi: 'Tính chất của Nghĩa từ', hybrid: '词义的性质 (3 tính chất)' },
            badge: { zh: '3性质', vi: '3 tính chất' },
            columns: 3,
            cards: [
              {
                id: 'ch4-4-3-1-c1',
                tag: '4.3.1.1',
                title: { zh: '概括性', pinyin: 'Gàikuòxìng', vi: 'Tính khái quát', hybrid: '概括性 (Khái quát)' },
                core: { zh: '概括同类事物的共同特征，而非专指某一个体', pinyin: 'Gàikuò gòngtóng tèzhēng.', vi: 'Khái quát đặc trưng chung của cả loại sự vật', hybrid: 'Khái quát đặc trưng chung (như 水果 chỉ chung các quả)' },
                example: { zh: '“水果”概括一切含水多的果实', pinyin: 'shuǐguǒ, dàxué', vi: '水果, 大学', hybrid: 'VD: 水果、大学、拥护' },
              },
              {
                id: 'ch4-4-3-1-c2',
                tag: '4.3.1.2',
                title: { zh: '模糊性', pinyin: 'Móhuxìng', vi: 'Tính mơ hồ', hybrid: '模糊性 (Mơ hồ)' },
                core: { zh: '词义界限不绝对明确，具有相对性', pinyin: 'Jièxiàn bù míngquè, xiāngduìxìng.', vi: 'Ranh giới nghĩa không cắt đứt tuyệt đối', hybrid: 'Ranh giới giữa hai đầu có tính tương đối' },
                example: { zh: '“深/浅、大/小、上午/中午/下午”', pinyin: 'shēn/qiǎn; shàngwǔ/xiàwǔ', vi: 'sâu/nông, sáng/trưa/chiều', hybrid: 'VD: 深/浅 · 大/小 · 上午/中午/下午' },
              },
              {
                id: 'ch4-4-3-1-c3',
                tag: '4.3.1.3',
                title: { zh: '民族性', pinyin: 'Mínzúxìng', vi: 'Tính dân tộc', hybrid: '民族性 (Dân tộc)' },
                core: { zh: '不同民族在词义划分和文化背景上存在差异', pinyin: 'Wénhuà yǔ rènshi chāyì.', vi: 'Khác biệt cách gọi & nền văn hóa giữa các dân tộc', hybrid: 'Khác cách chia khái niệm & ẩn chứa văn hóa riêng' },
                example: { zh: '“叔叔/大伯” vs uncle；吃醋、红娘、铁饭碗', pinyin: 'shūshu vs uncle; chīcù', vi: '叔叔 vs uncle; 吃醋, 红娘, 铁饭碗', hybrid: 'VD: 叔叔/爷爷 vs uncle/grandfather · 吃醋 · 铁饭碗' },
              },
            ],
          },

          // 4.3.2 词义的构成 (P.116–118)
          {
            id: 'ch4-4-3-2',
            code: '4.3.2',
            pageTag: 'P.116–118',
            title: { zh: '词义的构成（理性义 + 色彩义）', pinyin: 'Cíyì de gòuchéng', vi: 'Cấu thành Nghĩa từ', hybrid: '词义的构成 (理性义 + 色彩义)' },
            badge: { zh: '2大类', vi: '2 thành phần' },
            definition: {
              zh: '一个词可以没有色彩义，但实词不能没有理性义（概念义）',
              pinyin: 'Kěyǐ méiyǒu sècǎiyì, bù néng méiyǒu lǐxìngyì.',
              vi: 'Một từ có thể không có nghĩa sắc thái, nhưng thực từ KHÔNG thể thiếu nghĩa lý tính',
              hybrid: 'Từ có thể thiếu 色彩义, nhưng thực từ KHÔNG thể thiếu 理性义.',
            },
            columns: 2,
            cards: [
              {
                id: 'ch4-4-3-2-c1',
                tag: '4.3.2.1',
                title: { zh: '理性义（概念义）', pinyin: 'Lǐxìngyì (Gàiniànyì)', vi: 'Nghĩa lý tính (khái niệm)', hybrid: '理性义 / 概念义 (Cốt lõi bắt buộc)' },
                core: { zh: '指明词所表示事物的范围，词典释义主要是理性义', pinyin: 'Biǎoshì gàiniàn nèiróng.', vi: 'Phản ánh nội dung khái niệm sự vật (nội dung giải thích từ điển)', hybrid: 'Phản ánh nội dung khái niệm (phần định nghĩa trong từ điển)' },
                example: { zh: '【人】能制造并使用工具的高等动物', pinyin: 'Rén: gāoděng dòngwù.', vi: 'Người: động vật bậc cao biết chế tạo công cụ', hybrid: 'VD: 【人】động vật bậc cao... 【和蔼】thái độ ôn hòa' },
              },
              {
                id: 'ch4-4-3-2-c2',
                tag: '4.3.2.2',
                title: { zh: '色彩义（附属义 · 3类）', pinyin: 'Sècǎiyì (Fùshǔyì)', vi: 'Nghĩa sắc thái (3 loại)', hybrid: '色彩义 / 附属义 (感情 · 语体 · 形象)' },
                core: {
                  zh: '(1) 感情色彩（褒/贬/中）；(2) 语体色彩（口语/书面）；(3) 形象色彩（视觉/听觉/味觉/触觉/嗅觉/动态）',
                  pinyin: 'Gǎnqíng, yǔtǐ, xíngxiàng sècǎi.',
                  vi: '(1) Tình cảm (Khen/Chê/Trung); (2) Ngữ thể (Nói/Viết); (3) Hình tượng (thị/thính/vị/xúc/khứu/động)',
                  hybrid: '(1) 感情 [褒/贬/中] · (2) 语体 [口/书] · (3) 形象 [6 giác quan/động]',
                },
                example: { zh: '团结[褒]/勾结[贬]；母亲[书面]/妈妈[口语]；雪白/哗啦啦/香喷喷', pinyin: 'tuánjié/gōujié; mǔqīn/māma; xuěbái', vi: '团结/勾结; 母亲/妈妈; 雪白', hybrid: 'VD: 团结[褒]/勾结[贬] · 母亲[书]/妈妈[口] · 雪白/香喷喷' },
                tone: 'positive',
              },
            ],
          },

          // 4.3.3 词义的分解 (P.118–125)
          {
            id: 'ch4-4-3-3',
            code: '4.3.3',
            pageTag: 'P.118–125',
            title: { zh: '词义的分解（义项·单多义·同音·义素）', pinyin: 'Cíyì de fēnjiě', vi: 'Phân giải Nghĩa từ', hybrid: '词义的分解 (5 mục con 4.3.3.1–4.3.3.5)' },
            badge: { zh: '5小节', vi: '5 tiểu mục' },
            definition: {
              zh: '4.3.3.1 义项：词典分项解释最小单位（词义增加不算新词）；4.3.3.2 单义词（较少，如电视/椅子）vs 4.3.3.3 多义词（现代汉语占多数）',
              pinyin: 'Yìxiàng shì cídiǎn shìyì zuìxiǎo dānwèi; duōyìcí zhàn duōshù.',
              vi: '4.3.3.1 Nghĩa vị = đơn vị giải thích nhỏ nhất (thêm nghĩa ≠ từ mới); 4.3.3.2 Đơn nghĩa (ít) vs 4.3.3.3 Đa nghĩa (đa số)',
              hybrid: '义项 = đơn vị giải thích nhỏ nhất (thêm nghĩa ≠ tạo từ mới) ｜ 单义词 (ít: 电视) vs 多义词 (đa số).',
            },
            columns: 2,
            cards: [
              {
                id: 'ch4-4-3-3-c1',
                tag: '4.3.3.3',
                title: { zh: '多义词之本义 & 基本义', pinyin: 'Běnyì & Jīběnyì', vi: 'Nghĩa gốc & Nghĩa cơ bản', hybrid: '4.3.3.3 多义词：本义 vs 基本义 ★' },
                core: {
                  zh: '(1) 本义：文献记载最早的意义；(2) 基本义：现代最常用、最主要的意义（未必与本义一致）',
                  pinyin: 'Běnyì (zuì zǎo) vs Jīběnyì (xiàndài zuì chángyòng).',
                  vi: '(1) Bản nghĩa: cổ nhất trong văn tự; (2) Cơ bản: thường dùng nhất hiện nay (quan trọng hơn bản nghĩa)',
                  hybrid: '(1) 本义 [cổ nhất] vs (2) 基本义 [DÙNG NHIỀU NHẤT hiện đại ★]',
                },
                example: { zh: '“兵”：本义=武器，基本义=士兵；“封”：本义=培育树木，基本义=封闭', pinyin: 'Bīng: wǔqì vs shìbīng', vi: '兵: bản=vũ khí, cơ bản=lính', hybrid: 'VD: 兵 [bản=vũ khí / cơ bản=lính] · 割/圆 [2 nghĩa trùng]' },
                tone: 'positive',
              },
              {
                id: 'ch4-4-3-3-c2',
                tag: '4.3.3.3(3)',
                title: { zh: '转义：引申义 & 比喻义', pinyin: 'Zhuǎnyì: Yǐnshēnyì & Bǐyùyì', vi: 'Chuyển nghĩa: Dẫn thân & Ẩn dụ', hybrid: '转义：a. 引申义 & b. 比喻义' },
                core: {
                  zh: 'a. 引申义：直接推演出的新义；b. 比喻义：通过比喻固定下来的新义',
                  pinyin: 'Yǐnshēnyì (tuīyǎn) vs Bǐyùyì (bǐyù gùdìng).',
                  vi: 'a. Dẫn thân: suy trực tiếp từ nghĩa gốc/cơ bản; b. Ẩn dụ: ví von lâu ngày cố định thành nghĩa mới',
                  hybrid: 'a. 引申义 [suy diễn trực tiếp] · b. 比喻义 [ví von cố định thành nghĩa]',
                },
                example: { zh: '引申：深(距离→程度)、光(光线→光明) ｜ 比喻：包袱(思想负担)、窝(坏人居处)', pinyin: 'Shēn; bāofu, wō', vi: 'Dẫn thân: 深, 光; Ẩn dụ: 包袱, 窝', hybrid: 'VD: 引申 (深/光/嫩) ｜ 比喻 (包袱/窝)' },
              },
              {
                id: 'ch4-4-3-3-c3',
                tag: '4.3.3.4',
                title: { zh: '同音词（同形 vs 异形）', pinyin: 'Tóngyīncí', vi: 'Từ đồng âm (đồng hình vs dị hình)', hybrid: '4.3.3.4 同音词 (≠ 多义词 & 同形异音)' },
                core: {
                  zh: '语音相同而意义毫无联系：(1) 同形同音词；(2) 异形同音词（易产生谐音双关或歧义）',
                  pinyin: 'Yǔyīn xiāngtóng, yìyì wú guānlián.',
                  vi: 'Âm giống nhau, nghĩa KHÔNG liên hệ: (1) Đồng hình đồng âm; (2) Dị hình đồng âm',
                  hybrid: 'Âm giống, nghĩa KHÔNG liên hệ: (1) 同形同音 · (2) 异形同音',
                },
                example: {
                  zh: '同形：花(鲜花/花钱)、翡翠 ｜ 异形：著名/注明、工事/公事（注意：“好hǎo/好hào”读音不同，是同形异音词！）',
                  pinyin: 'Huā; zhùmíng/zhùmíng; hǎo vs hào',
                  vi: 'Đồng hình: 花; Dị hình: 著名/注明 (好 hǎo/hào là đồng hình dị âm!)',
                  hybrid: 'VD: 花 [đồng hình] · 著名/注明 [dị hình] (Bẫy: 好hǎo/好hào ≠ đa nghĩa!)',
                },
                tone: 'negative',
              },
              {
                id: 'ch4-4-3-3-c4',
                tag: '4.3.3.5',
                title: { zh: '义素 & 义素分析', pinyin: 'Yìsù yǔ yìsù fēnxī', vi: 'Nghĩa tố & Phân tích nghĩa tố', hybrid: '4.3.3.5 义素 (Đơn vị ngữ nghĩa nhỏ nhất)' },
                core: {
                  zh: '对义项再分解得到的最小语义单位（语义特征），通过对比列出 [+]/[-] 共同与区别特征',
                  pinyin: 'Zuìxiǎo yǔyì dānwèi, [+]/[-] duìbǐ fēnxī.',
                  vi: 'Đơn vị ngữ nghĩa nhỏ nhất (nét nghĩa), phân tích đối chiếu bằng dấu [+]/[-] nét chung & khu biệt',
                  hybrid: 'Đơn vị nghĩa nhỏ nhất, phân tích đối chiếu [+]/[-] nét chung & khu biệt',
                },
                example: { zh: '男人=[+人][+男性][+成年]；鞋子[-有筒][+着地] vs 靴子[+有筒][+着地] vs 袜子[+有筒][-着地]', pinyin: 'Nánrén, xiézi/xuēzi/wàzi', vi: '男人; 鞋子/靴子/袜子; 凳子/椅子/转椅', hybrid: 'VD: 男人[+人][+男性][+成年] · 鞋子/靴子/袜子 · 凳子/椅子/转椅' },
              },
            ],
          },

          // 4.3.4.1 语义场 (P.125–126)
          {
            id: 'ch4-3-4-1',
            code: '4.3.4.1',
            pageTag: 'P.125–126',
            title: {
              zh: '语义场（4.3.4 词义的聚合 ①）',
              pinyin: '4.3.4.1 Yǔyìchǎng',
              vi: 'Trường nghĩa (Mục 1 của 4.3.4)',
              hybrid: '语义场 (Trường nghĩa — 4.3.4 ①)',
            },
            badge: { zh: '3类 · 层次性', vi: '3 loại · Tầng bậc' },
            definition: {
              zh: '根据词义的共同点和关系划分出的类（具有层次性；同一词在不同语义场中意义受制约不同）',
              pinyin: 'Gēnjù cíyì de gòngtóngdiǎn hé guānxì huàfēn chū de lèi (jùyǒu céngcìxìng).',
              vi: 'Phân loại dựa theo điểm chung và quan hệ của nghĩa từ (có tính tầng bậc 层次性)',
              hybrid: 'Định nghĩa: 根据词义的共同点和关系划分出的类（có tính tầng bậc 层次性; gồm 3 loại）',
            },
            columns: 3,
            cards: [
              {
                id: 'ch4-3-4-1-c1',
                tag: '1',
                title: { zh: '类属义场', pinyin: 'Lèishǔ yìchǎng', vi: 'Trường nghĩa loại thuộc', hybrid: '类属义场 (Loại thuộc)' },
                core: { zh: '成员同属一个较大的类', pinyin: 'Chéngyuán tóngshǔ yī gè jiàodà de lèi.', vi: 'Thành viên cùng thuộc một phạm trù lớn hơn', hybrid: 'Thành viên cùng thuộc một loại lớn hơn' },
                example: { zh: '锅、碗、瓢、盆 → 厨具类', pinyin: 'Guō, wǎn, piáo, pén → chújù lèi.', vi: 'Nồi, bát, muôi, chậu → đồ bếp', hybrid: 'VD: 锅、碗、瓢、盆 → 厨具类' },
              },
              {
                id: 'ch4-3-4-1-c2',
                tag: '2',
                title: { zh: '顺序义场', pinyin: 'Shùnxù yìchǎng', vi: 'Trường nghĩa thứ tự', hybrid: '顺序义场 (Thứ tự)' },
                core: { zh: '成员按固定顺序排列', pinyin: 'Chéngyuán àn gùdìng shùnxù páiliè.', vi: 'Thành viên sắp xếp theo thứ tự cố định', hybrid: 'Thành viên sắp xếp theo trình tự cố định' },
                example: { zh: '春、夏、秋、冬；小学、中学、大学', pinyin: 'Chūn, xià, qiū, dōng; xiǎoxué, zhōngxué, dàxué.', vi: 'Xuân, hạ, thu, đông; Tiểu học, trung học, đại học', hybrid: 'VD: 春、夏、秋、冬；小学、中学、大学' },
              },
              {
                id: 'ch4-3-4-1-c3',
                tag: '3',
                title: { zh: '关系义场', pinyin: 'Guānxì yìchǎng', vi: 'Trường nghĩa quan hệ', hybrid: '关系义场 (Quan hệ)' },
                core: {
                  zh: '一般由两个成员组成，处于关系两端、互相对立又互相依赖',
                  pinyin: 'Chǔyú guānxì liǎngduān, hùxiāng duìlì yòu yīlài.',
                  vi: 'Thường gồm 2 thành viên ở hai đầu quan hệ, vừa đối lập vừa phụ thuộc nhau',
                  hybrid: 'Thường gồm 2 thành viên ở hai đầu quan hệ, vừa đối lập vừa phụ thuộc nhau',
                },
                example: { zh: '老师—学生；买—卖', pinyin: 'Lǎoshī—xuésheng; mǎi—mài.', vi: 'Giáo viên—học sinh; mua—bán', hybrid: 'VD: 老师—学生；买—卖' },
                tone: 'accent',
              },
            ],
          },

          // 4.3.4.2 同义词 (P.127–131)
          {
            id: 'ch4-3-4-2',
            code: '4.3.4.2',
            pageTag: 'P.127–131',
            title: {
              zh: '同义词（4.3.4 词义的聚合 ②）',
              pinyin: '4.3.4.2 Tóngyìcí',
              vi: 'Từ đồng nghĩa (Mục 2 của 4.3.4)',
              hybrid: '同义词 (Từ đồng nghĩa — 4.3.4 ②)',
            },
            badge: { zh: '2类 + 3方面辨析', vi: '2 loại + 3 phương diện' },
            definition: {
              zh: '意义相同或相近的一组词',
              pinyin: 'Yìyì xiāngtóng huò xiāngjìn de yī zǔ cí.',
              vi: 'Một nhóm từ có nghĩa giống nhau hoặc gần giống nhau',
              hybrid: 'Định nghĩa: 意义相同或相近的一组词（gồm 2 loại）',
            },
            columns: 2,
            cards: [
              {
                id: 'ch4-3-4-2-c1',
                tag: '(1)',
                title: { zh: '等义词', pinyin: 'Děngyìcí', vi: 'Từ đẳng nghĩa', hybrid: '(1) 等义词 (Đẳng nghĩa)' },
                core: { zh: '意义完全相同的词', pinyin: 'Yìyì wánquán xiāngtóng de cí.', vi: 'Từ có nghĩa hoàn toàn giống nhau', hybrid: 'Từ có nghĩa hoàn toàn giống nhau' },
                example: { zh: '大夫—医生；洋灰—水泥', pinyin: 'Dàifu—yīshēng; yánghuī—shuǐní.', vi: 'Bác sĩ (đại phu—y sinh); Xi măng', hybrid: 'VD: 大夫—医生；洋灰—水泥' },
              },
              {
                id: 'ch4-3-4-2-c2',
                tag: '(2)',
                title: { zh: '近义词', pinyin: 'Jìnyìcí', vi: 'Từ cận nghĩa', hybrid: '(2) 近义词 (Cận nghĩa)' },
                core: { zh: '意义相近、存在细微差异的词', pinyin: 'Yìyì xiāngjìn, cúnzài chāyì de cí.', vi: 'Từ có nghĩa gần giống nhưng có điểm khác biệt', hybrid: 'Từ có nghĩa gần nhau, tồn tại điểm khác biệt' },
                example: { zh: '亲热—亲切；烦恼—苦恼', pinyin: 'Qīnrè—qīnqiè; fánnǎo—kǔnǎo.', vi: 'Thân nhiệt—thân thiết; phiền não—khổ não', hybrid: 'VD: 亲热—亲切；烦恼—苦恼' },
              },
            ],
            groups: [
              {
                id: 'ch4-3-4-2-ga',
                code: 'a.',
                title: { zh: '理性意义的差别', pinyin: 'Lǐxìng yìyì de chābié', vi: 'Khác biệt về nghĩa lý tính', hybrid: 'a. 理性意义的差别 (Nghĩa lý tính)' },
                countTag: { zh: '4点', vi: '4 điểm' },
                items: [
                  {
                    id: 'ch4-3-4-2-a1',
                    tag: 'a1',
                    title: { zh: '意义轻重不同', pinyin: 'Yìyì qīngzhòng bùtóng', vi: 'Mức độ nặng nhẹ khác nhau', hybrid: '意义轻重不同 (Mức độ nặng nhẹ)' },
                    core: { zh: '轻与重的程度差异', pinyin: 'Qīng yǔ zhòng chéngdù chāyì.', vi: 'Khác biệt mức độ nhẹ hay nặng', hybrid: 'Khác biệt về mức độ nhẹ – nặng' },
                    example: { zh: '损害[轻] — 损伤[重]；优良 — 优秀 — 优异', pinyin: 'Sǔnhài — sǔnshāng; yōuliáng — yōuxiù — yōuyì.', vi: '损害 [nhẹ] — 损伤 [nặng]; 优良 — 优秀 — 优异', hybrid: 'VD: 损害 [nhẹ] — 损伤 [nặng]; 优良 — 优秀 — 优异' },
                  },
                  {
                    id: 'ch4-3-4-2-a2',
                    tag: 'a2',
                    title: { zh: '词义范围大小不同', pinyin: 'Cíyì fànwéi dàxiǎo bùtóng', vi: 'Phạm vi nghĩa rộng hẹp khác nhau', hybrid: '词义范围大小不同 (Phạm vi rộng hẹp)' },
                    core: { zh: '指称范围宽窄不同', pinyin: 'Fànwéi kuānzhǎi bùtóng.', vi: 'Phạm vi bao quát rộng hay hẹp', hybrid: 'Phạm vi bao quát rộng – hẹp khác nhau' },
                    example: { zh: '时代[广] — 时期[狭]；边疆 — 边境 — 边界', pinyin: 'Shídài — shíqī; biānjiāng — biānjìng — biānjiè.', vi: '时代 [rộng] — 时期 [hẹp]; 边疆 — 边境 — 边界', hybrid: 'VD: 时代 [rộng] — 时期 [hẹp]; 边疆 — 边境 — 边界' },
                  },
                  {
                    id: 'ch4-3-4-2-a3',
                    tag: 'a3',
                    title: { zh: '个体与集体不同', pinyin: 'Gètǐ yǔ jítǐ bùtóng', vi: 'Cá thể và tập thể khác nhau', hybrid: '个体与集体不同 (Cá thể & Tập thể)' },
                    core: { zh: '单指个体还是总括集体', pinyin: 'Gètǐ háishì jítǐ.', vi: 'Chỉ sự vật đơn lẻ hay tổng hợp tập thể', hybrid: 'Chỉ đơn vị cá thể hay khái quát tập thể' },
                    example: { zh: '河[个体] — 河流[集体]；树 — 树木（纸 — 纸张）', pinyin: 'Hé — héliú; shù — shùmù.', vi: '河 [cá thể] — 河流 [tập thể]; 树 — 树木', hybrid: 'VD: 河 [cá thể] — 河流 [tập thể]; 树 — 树木' },
                  },
                  {
                    id: 'ch4-3-4-2-a4',
                    tag: 'a4',
                    title: { zh: '词义侧重点不同', pinyin: 'Cíyì cèzhòngdiǎn bùtóng', vi: 'Trọng tâm ý nghĩa khác nhau', hybrid: '词义侧重点不同 (Điểm nhấn nghĩa)' },
                    core: { zh: '词义强调的侧面不同', pinyin: 'Qiángdiào de cèmiàn bùtóng.', vi: 'Mỗi từ nhấn vào một khía cạnh riêng', hybrid: 'Mỗi từ nhấn mạnh một khía cạnh khác nhau' },
                    example: { zh: '补偿[重“偿”] — 补助[重“助”]', pinyin: 'Bǔcháng — bǔzhù.', vi: '补偿 [trọng 偿: bồi thường] — 补助 [trọng 助: trợ cấp]', hybrid: 'VD: 补偿 [trọng 偿: bồi thường] — 补助 [trọng 助: trợ cấp]' },
                  },
                ],
              },
              {
                id: 'ch4-3-4-2-gb',
                code: 'b.',
                title: { zh: '色彩方面的差别', pinyin: 'Sècǎi fāngmiàn de chābié', vi: 'Khác biệt về mặt sắc thái', hybrid: 'b. 色彩方面的差别 (Sắc thái)' },
                countTag: { zh: '3点', vi: '3 điểm' },
                items: [
                  {
                    id: 'ch4-3-4-2-b1',
                    tag: 'b1',
                    title: { zh: '感情色彩不同', pinyin: 'Gǎnqíng sècǎi bùtóng', vi: 'Sắc thái tình cảm (褒/中/贬)', hybrid: '感情色彩不同 (Khen / Trung tính / Chê)' },
                    core: { zh: '褒义 / 中性 / 贬义态度差别', pinyin: 'Bāoyì / zhōngxìng / biǎnyì.', vi: 'Khác biệt thái độ khen ngợi, trung tính hay chê bai', hybrid: '褒义 (khen) / 中性 (trung tính) / 贬义 (chê)' },
                    example: { zh: '成果 / 结果 / 后果；果断 / 决断 / 武断', pinyin: 'Chéngguǒ / jiéguǒ / hòuguǒ; guǒduàn / juéduàn / wǔduàn.', vi: '成果(tốt) / 结果(trung) / 后果(xấu); 果断 / 决断 / 武断', hybrid: 'VD: 褒义 (成果、果断) / 中性 (结果、决断) / 贬义 (后果、武断)' },
                    tone: 'positive',
                  },
                  {
                    id: 'ch4-3-4-2-b2',
                    tag: 'b2',
                    title: { zh: '语体色彩不同', pinyin: 'Yǔtǐ sècǎi bùtóng', vi: 'Sắc thái ngữ thể (口语 ↔ 书面语)', hybrid: '语体色彩不同 (Khẩu ngữ ↔ Văn viết)' },
                    core: { zh: '口语色彩 ↔ 书面语色彩', pinyin: 'Kǒuyǔ ↔ shūmiànyǔ.', vi: 'Dùng trong giao tiếp hàng ngày hay văn bản trang trọng', hybrid: '口语 (nói thường ngày) ↔ 书面语 (văn viết trang trọng)' },
                    example: { zh: '商量、害怕[口语] ↔ 商榷、畏惧[书面语]', pinyin: 'Shāngliang, hàipà ↔ shāngquè, wèijù.', vi: '商量, 害怕 [khẩu ngữ] ↔ 商榷, 畏惧 [văn viết]', hybrid: 'VD: 口语 (商量、害怕) ↔ 书面语 (商榷、畏惧)' },
                  },
                  {
                    id: 'ch4-3-4-2-b3',
                    tag: 'b3',
                    title: { zh: '形象色彩不同', pinyin: 'Xíngxiàng sècǎi bùtóng', vi: 'Sắc thái hình tượng (比喻 ↔ 直陈)', hybrid: '形象色彩不同 (Hình tượng ↔ Trực tiếp)' },
                    core: { zh: '带形象比喻 ↔ 直陈表述', pinyin: 'Dài xíngxiàng bǐyù ↔ zhíchén.', vi: 'Gợi hình ảnh ẩn dụ sinh động hay nêu trực tiếp', hybrid: '带形象比喻 (có hình ảnh ví von) ↔ 直陈 (nêu thẳng)' },
                    example: { zh: '汗颜、眉目[形象] ↔ 惭愧、头绪[直陈]', pinyin: 'Hànyán, méimù ↔ cánkuì, tóuxù.', vi: '汗颜, 眉目 [hình tượng] ↔ 惭愧, 头绪 [nêu thẳng]', hybrid: 'VD: 汗颜、眉目 [hình ảnh] ↔ 惭愧、头绪 [nêu thẳng]' },
                  },
                ],
              },
              {
                id: 'ch4-3-4-2-gc',
                code: 'c.',
                title: { zh: '语法功能方面的差别', pinyin: 'Yǔfǎ gōngnéng fāngmiàn de chābié', vi: 'Khác biệt về chức năng ngữ pháp', hybrid: 'c. 语法功能方面的差别 (Chức năng ngữ pháp)' },
                countTag: { zh: '2点', vi: '2 điểm' },
                items: [
                  {
                    id: 'ch4-3-4-2-gc1',
                    tag: 'c1',
                    title: { zh: '词性不同', pinyin: 'Cíxìng bùtóng', vi: 'Từ loại khác nhau', hybrid: '词性不同 (Khác từ loại)' },
                    core: { zh: '所属词类及句法功能不同', pinyin: 'Suǒshǔ cílèi bùtóng.', vi: 'Thuộc từ loại khác nhau (động từ, tính từ, phó từ...)', hybrid: 'Thuộc từ loại khác nhau nên vị trí trong câu khác nhau' },
                    example: { zh: '节约[动] — 节俭[形]；忽然[副] — 突然[形]', pinyin: 'Jiéyuē [dòng] — jiéjiǎn [xíng]; hūrán [fù] — tūrán [xíng].', vi: '节约 [động] — 节俭 [tính]; 忽然 [phó] — 突然 [tính]', hybrid: 'VD: 节约[动] — 节俭[形]; 忽然[副] — 突然[形]' },
                  },
                  {
                    id: 'ch4-3-4-2-gc2',
                    tag: 'c2',
                    title: { zh: '搭配对象不同', pinyin: 'Dāpèi duìxiàng bùtóng', vi: 'Đối tượng kết hợp khác nhau', hybrid: '搭配对象不同 (Khác đối tượng đi kèm)' },
                    core: { zh: '习惯搭配的词语范围不同（抽象 vs 具体）', pinyin: 'Dāpèi cíyǔ fànwéi bùtóng.', vi: 'Đi kèm từ trừu tượng hay sự vật cụ thể khác nhau', hybrid: 'Thói quen kết hợp từ khác nhau (trừu tượng vs cụ thể)' },
                    example: { zh: '树立[抽象：榜样/理想] — 竖立[具体：旗杆/纪念碑]', pinyin: 'Shùlì [chōuxiàng] — shùlì [jùtǐ].', vi: '树立 [trừu tượng] — 竖立 [cụ thể]', hybrid: 'VD: 树立 [trừu tượng] — 竖立 [cụ thể]' },
                  },
                ],
              },
            ],
            effect: {
              zh: '作用：使表达精确严密、避免重复、委婉含蓄、加强语势。',
              pinyin: 'Zuòyòng: shǐ biǎodá jīngquè yánmì, bìmiǎn chóngfù, wěiwǎn, jiāqiáng yǔshì.',
              vi: 'Tác dụng: Diễn đạt chính xác chặt chẽ, tránh lặp từ, nói uyển chuyển, tăng ngữ khí.',
              hybrid: 'Tác dụng (作用): 使表达精确严密 (chính xác chặt chẽ)、避免重复 (tránh lặp)、委婉 (uyển chuyển)、加强语势 (tăng ngữ thế).',
            },
          },

          // 4.3.4.3 反义词 (P.131–133)
          {
            id: 'ch4-3-4-3',
            code: '4.3.4.3',
            pageTag: 'P.131–133',
            title: {
              zh: '反义词（4.3.4 词义的聚合 ③）',
              pinyin: '4.3.4.3 Fǎnyìcí',
              vi: 'Từ trái nghĩa (Mục 3 của 4.3.4)',
              hybrid: '反义词 (Từ trái nghĩa — 4.3.4 ③)',
            },
            badge: { zh: '2类 + 3条件', vi: '2 loại + 3 điều kiện' },
            definition: {
              zh: '两个意义相反或相对的词',
              pinyin: 'Liǎng gè yìyì xiāngfǎn huò xiāngduì de cí.',
              vi: 'Hai từ có nghĩa trái ngược hoặc đối lập nhau',
              hybrid: 'Định nghĩa: 两个意义相反或相对的词（gồm 2 loại）',
            },
            columns: 2,
            cards: [
              {
                id: 'ch4-3-4-3-c1',
                tag: '(1)',
                title: { zh: '绝对反义词', pinyin: 'Juéduì fǎnyìcí', vi: 'Trái nghĩa tuyệt đối', hybrid: '(1) 绝对反义词 (Tuyệt đối)' },
                core: {
                  zh: '不存在中间状态，非此即彼',
                  pinyin: 'Bù cúnzài zhōngjiān zhuàngtài, fēi cǐ jí bǐ.',
                  vi: 'Không tồn tại trạng thái trung gian, không A thì B',
                  hybrid: 'Không có trạng thái trung gian, 非此即彼 (không A thì B)',
                },
                example: {
                  zh: '正—反、男—女、生—死、完整—残缺',
                  pinyin: 'Zhèng—fǎn, nán—nǚ, shēng—sǐ, wánzhěng—cánquē.',
                  vi: 'Chính—phản, nam—nữ, sống—chết, hoàn chỉnh—khiếm khuyết',
                  hybrid: 'VD: 正—反、男—女、生—死、完整—残缺',
                },
                tone: 'negative',
              },
              {
                id: 'ch4-3-4-3-c2',
                tag: '(2)',
                title: { zh: '相对反义词', pinyin: 'Xiāngduì fǎnyìcí', vi: 'Trái nghĩa tương đối', hybrid: '(2) 相对反义词 (Tương đối)' },
                core: {
                  zh: '存在中间过渡状态',
                  pinyin: 'Cúnzài zhōngjiān zhuàngtài.',
                  vi: 'Có tồn tại trạng thái trung gian ở giữa',
                  hybrid: 'Có tồn tại trạng thái trung gian ở giữa',
                },
                example: {
                  zh: '苦—甜（有“不苦不甜”）、大—小、高—低',
                  pinyin: 'Kǔ—tián (yǒu "bù kǔ bù tián"), dà—xiǎo, gāo—dī.',
                  vi: 'Đắng—ngọt (có "không đắng không ngọt"), lớn—nhỏ, cao—thấp',
                  hybrid: 'VD: 苦—甜 [có 不苦不甜]、大—小、高—低',
                },
              },
            ],
            checklist: {
              title: {
                zh: '构成反义词的3个条件',
                pinyin: 'Gòuchéng fǎnyìcí de 3 gè tiáojiàn',
                vi: '3 điều kiện cấu thành từ trái nghĩa',
                hybrid: '3 điều kiện cấu thành (构成条件):',
              },
              items: [
                {
                  id: 'ch4-3-4-3-k1',
                  label: { zh: '1. 同一意义范畴', pinyin: 'Tóngyī yìyì fànchóu', vi: '1. Cùng một phạm trù nghĩa', hybrid: '1. 同一意义范畴 (Cùng phạm trù nghĩa)' },
                  detail: {
                    zh: '必须在同一语义维度上对立，不同范畴不能构成反义词',
                    pinyin: 'Bìxū zài tóngyī fànchóu shàng duìlì.',
                    vi: 'Phải đối lập trên cùng một trục nghĩa; khác phạm trù thì không phải',
                    hybrid: 'Phải đối lập trên cùng trục nghĩa; khác phạm trù thì loại',
                  },
                  example: {
                    zh: '早—晚（同属时间 ✓）；短—大（不同范畴 ✗）',
                    pinyin: 'Zǎo—wǎn (shíjiān); duǎn—dà (bùtóng fànchóu).',
                    vi: '早—晚 (cùng thời gian ✓); 短—大 (khác phạm trù ✗)',
                    hybrid: 'VD: 早—晚 [cùng phạm trù thời gian ✓]; 短—大 [khác phạm trù ✗]',
                  },
                },
                {
                  id: 'ch4-3-4-3-k2',
                  label: { zh: '2. 词与词的关系', pinyin: 'Cí yǔ cí de guānxì', vi: '2. Quan hệ giữa từ với từ', hybrid: '2. 词与词的关系 (Từ với từ)' },
                  detail: {
                    zh: '必须是词和词相对；带否定词构成的是短语，不算反义词',
                    pinyin: 'Cí duì cí; fǒudìng duǎnyǔ bù suàn.',
                    vi: 'Phải là từ đối từ; dạng phủ định là đoản ngữ nên không tính',
                    hybrid: 'Phải là từ + từ; dạng phủ định là đoản ngữ nên KHÔNG tính',
                  },
                  example: {
                    zh: '甜 ≠ 不甜（“不甜”是偏正/状中短语）',
                    pinyin: 'Tián ≠ bù tián ("bù tián" shì duǎnyǔ).',
                    vi: '甜 ≠ 不甜 ("不甜" là đoản ngữ)',
                    hybrid: 'VD: 甜 ≠ 不甜 ("不甜" là đoản ngữ)',
                  },
                },
                {
                  id: 'ch4-3-4-3-k3',
                  label: { zh: '3. 非完全一对一固定', pinyin: 'Fēi wánquán yī duì yī gùdìng', vi: '3. Không hoàn toàn 1-đối-1 cố định', hybrid: '3. 非完全一对一固定 (Không 1-1 cố định)' },
                  detail: {
                    zh: '因多义词和同义词存在，一个词可有多个反义词',
                    pinyin: 'Yīn duōyìcí/tóngyìcí, yī cí kě yǒu duō gè fǎnyìcí.',
                    vi: 'Do hiện tượng đa nghĩa / đồng nghĩa nên 1 từ có thể có nhiều từ trái nghĩa',
                    hybrid: 'Do đa nghĩa / đồng nghĩa nên 1 từ có thể có nhiều từ trái nghĩa',
                  },
                  example: {
                    zh: '老 ↔ 少 / 新 / 嫩',
                    pinyin: 'Lǎo ↔ shào / xīn / nèn.',
                    vi: '老 (già/cũ) ↔ 少 (trẻ) / 新 (mới) / 嫩 (non)',
                    hybrid: 'VD: 老 ↔ 少 / 新 / 嫩',
                  },
                },
              ],
            },
            effect: {
              zh: '作用：形成鲜明对比、概括整体概念（如“开关、大小”）、增强语言表现力。',
              pinyin: 'Zuòyòng: duìbǐ yìngchèn, gàikuò zhěngtǐ, zēngqiáng biǎoxiànlì.',
              vi: 'Tác dụng: Tạo tương phản, gộp thành từ chỉ tổng thể (开关/大小), tăng sức biểu cảm.',
              hybrid: 'Tác dụng (bổ sung): Tạo tương phản (对比映衬)、khái quát toàn thể (开关、大小)、tăng sức biểu cảm.',
            },
          },
        ],
      },
    },

    // =========================================================================
    // 4.4 词汇的构成 (P.134–140)
    // =========================================================================
    {
      id: 'ch4-s4',
      pageTag: 'P.134–140',
      title: {
        zh: '4.4 词汇的构成',
        pinyin: '4.4 Cíhuì de gòuchéng',
        vi: '4.4 Thành phần Từ vựng (P.134–140)',
      },
      summary: {
        zh: '现代汉语词汇由 4.4.1 基本词汇（稳固性、普遍性、能产性）和 4.4.2 一般词汇（古语词、方言词、外来词5类、行业词、隐语）组成，二者相互依存、相互渗透。',
        pinyin: 'Yóu 4.4.1 Jīběn cíhuì (3 tèdiǎn) hé 4.4.2 Yībān cíhuì (5 láiyuán) zǔchéng.',
        vi: 'Từ vựng gồm 4.4.1 Từ vựng cơ bản (3 đặc điểm) & 4.4.2 Từ vựng thông thường (5 nguồn), nương tựa và chuyển hóa lẫn nhau.',
        hybrid: '4.4.1 基本词汇 (稳固/普遍/能产) + 4.4.2 一般词汇 (古语/方言/外来 5类/行业/隐语).',
      },
      points: [
        {
          zh: '4.4.1 基本词汇三大特点：稳固性（最稳固不易变化）、普遍性（全民常用，不受地域阶级限制）、能产性（构词能力强，如“人”构成近300词）。',
          pinyin: 'Jīběn cíhuì: wěngùxìng, pǔbiànxìng, néngchǎnxìng.',
          vi: '4.4.1 Từ vựng cơ bản: Tính vững chắc (bền nhất!), Tính phổ biến, Tính sản sinh (như chữ 人 tạo gần 300 từ).',
        },
        {
          zh: '4.4.2 一般词汇（数量大、灵活性强）五大来源：古语词（历史词+文言词）、方言词、外来词、行业词、隐语（失去秘密性可进入全民共用语）。',
          pinyin: 'Yībān cíhuì 5 lèi: gǔyǔcí, fāngyáncí, wàiláicí, hángyècí, yǐnyǔ.',
          vi: '4.4.2 Từ vựng thông thường (5 nguồn): Từ cổ (lịch sử + văn ngôn), Phương ngôn, Ngoại lai, Ngành nghề, Ẩn ngữ.',
        },
        {
          zh: '外来词五类：音译词（休克）、音译兼意义（可口可乐）、音译加意译（啤酒/卡片）、字母外来词（CT/T恤）、借形词（借自日语汉字词：干部/经济/教育）。',
          pinyin: 'Wàiláicí wǔ lèi.',
          vi: 'Ngoại lai 5 loại: Phiên âm thuần, Kiêm nghĩa, Phiên âm + nghĩa, Chữ cái, Mượn hình Nhật.',
        },
      ],
      examTrap: {
        zh: '高频考题：① 最稳固的是“基本词汇”；② “计算机”是汉语自造意译词，不是音译外来词；③ “鼎、状元”是历史词（事物已消亡），“足、观、铭记”是文言词（书面语）；④ “辅助、辅音”属行业词，“浪漫”属外来词。',
        pinyin: 'Jīběn cíhuì zuì wěngù; jìsuànjī bú shì wàiláicí; dǐng(lìshǐ) vs zú(wényán).',
        vi: 'Bẫy thi: Vững nhất = 基本词汇; 计算机 KHÔNG phải từ ngoại lai; 鼎/状元 [Lịch sử] ≠ 足/观/铭记 [Văn ngôn].',
        hybrid: 'Bẫy 4.4: Vững nhất = 基本词汇 ｜ 计算机 ≠ 外来词 ｜ 鼎/状元 [历史词] ≠ 足/观 [文言词].',
      },
      structured: {
        quickAnchor: {
          title: {
            zh: '4.4 词汇构成 10秒速记',
            pinyin: '4.4 Sùjì kuàngjià',
            vi: 'Khung nhớ nhanh 4.4 (P.134–140)',
            hybrid: 'Khung nhớ nhanh 4.4 (Cơ bản & Thông thường):',
          },
          lines: [
            {
              label: { zh: '4.4.1 基本词汇', pinyin: 'Jīběn cíhuì', vi: '4.4.1 Cơ bản', hybrid: '4.4.1 基本词汇' },
              formula: {
                zh: '4.4.1.1 稳固性（最稳固） + 4.4.1.2 普遍性 + 4.4.1.3 能产性',
                pinyin: 'Wěngùxìng + Pǔbiànxìng + Néngchǎnxìng',
                vi: 'Vững chắc (nhất!) + Phổ biến + Sản sinh (tạo nhiều từ mới)',
                hybrid: '稳固性 (vững nhất!) + 普遍性 (toàn dân) + 能产性 (tạo từ mạnh)',
              },
            },
            {
              label: { zh: '4.4.2 一般词汇', pinyin: 'Yībān cíhuì', vi: '4.4.2 Thông thường', hybrid: '4.4.2 一般词汇 (5)' },
              formula: {
                zh: '古语词(历史+文言) · 方言词 · 外来词(5类) · 行业词 · 隐语',
                pinyin: 'Gǔyǔ, fāngyán, wàilái, hángyè, yǐnyǔ',
                vi: 'Từ cổ (lịch sử+văn ngôn) · Phương ngôn · Ngoại lai (5) · Ngành nghề · Ẩn ngữ',
                hybrid: '古语(历史+文言) · 方言 · 外来 (音译/兼义/加义/字母/借形) · 行业 · 隐语',
              },
            },
          ],
        },
        blocks: [
          {
            id: 'ch4-4-4-1',
            code: '4.4.1',
            pageTag: 'P.134–135',
            title: { zh: '基本词汇（三大特点）', pinyin: 'Jīběn cíhuì', vi: 'Từ vựng cơ bản (3 đặc điểm)', hybrid: '基本词汇 (3 đặc điểm chuẩn sách)' },
            badge: { zh: '3特点', vi: '3 đặc điểm' },
            definition: {
              zh: '词汇中最主要的部分，生命力强、使用频率高；与一般词汇相互依存、相互渗透转化',
              pinyin: 'Cíhuì zhōng zuì zhǔyào de bùfen; yǔ yībān cíhuì xiānghù yīcún.',
              vi: 'Phần cốt lõi nhất của từ vựng; nương tựa & chuyển hóa qua lại với từ vựng thông thường',
              hybrid: 'Cốt lõi nhất của từ vựng; nương tựa & chuyển hóa qua lại với 一般词汇.',
            },
            columns: 3,
            cards: [
              {
                id: 'ch4-4-4-1-c1',
                tag: '4.4.1.1',
                title: { zh: '稳固性（最稳固 ★）', pinyin: 'Wěngùxìng', vi: 'Tính vững chắc ★', hybrid: '稳固性 (Vững chắc nhất ★)' },
                core: { zh: '千百年来稳定服务社会，极不易变化', pinyin: 'Qiānbǎinián bù yì biànhuà.', vi: 'Tồn tại hàng nghìn năm từ Giáp cốt đến nay', hybrid: 'Tồn tại bền vững hàng nghìn năm, rất khó biến đổi' },
                example: { zh: '上、下、日、月、山、水、马、牛', pinyin: 'shàng, xià, rì, yuè, shān, shuǐ', vi: 'trên, dưới, mặt trời, trăng, núi, nước', hybrid: 'VD: 上、下、日、月、山、水、马、牛' },
                tone: 'positive',
              },
              {
                id: 'ch4-4-4-1-c2',
                tag: '4.4.1.2',
                title: { zh: '普遍性（全民常用）', pinyin: 'Pǔbiànxìng', vi: 'Tính phổ biến', hybrid: '普遍性 (Toàn dân thường dùng)' },
                core: { zh: '流行地域广、频率高，不受阶级/行业/地域限制', pinyin: 'Bù shòu jiējí dìyù xiànzhì.', vi: 'Phổ biến mọi vùng miền, tầng lớp, ngành nghề', hybrid: 'Tần suất cao, không giới hạn vùng miền hay ngành nghề' },
                example: { zh: '水、火、父、母、好、坏、我、你', pinyin: 'shuǐ, huǒ, fù, mǔ, hǎo, huài', vi: 'nước, lửa, cha, mẹ, tốt, xấu', hybrid: 'VD: 水、火、父、母、好、坏、我、你' },
              },
              {
                id: 'ch4-4-4-1-c3',
                tag: '4.4.1.3',
                title: { zh: '能产性', pinyin: 'Néngchǎnxìng', vi: 'Tính sản sinh', hybrid: '能产性 (Khả năng tạo từ mạnh)' },
                core: { zh: '作为词根构词能力极强，能派生大批合成词', pinyin: 'Gòucí nénglì qiáng.', vi: 'Làm gốc tạo hàng loạt từ ghép mới', hybrid: 'Làm gốc ghép tạo rất nhiều từ hợp thành mới' },
                example: { zh: '“人”可构成近300词：爱人/工人/人体/人民', pinyin: 'Àirén, gōngrén, réntǐ, rénmín', vi: 'Chữ 人 tạo gần 300 từ: 爱人, 工人, 人民', hybrid: 'VD: 人 → 爱人/工人/人体/人物 (~300 từ)' },
              },
            ],
          },
          {
            id: 'ch4-4-4-2',
            code: '4.4.2',
            pageTag: 'P.136–140',
            title: { zh: '一般词汇（五大来源）', pinyin: 'Yībān cíhuì', vi: 'Từ vựng thông thường (5 nguồn)', hybrid: '一般词汇 (5 nguồn 4.4.2.1–4.4.2.5)' },
            badge: { zh: '5来源', vi: '5 nguồn' },
            definition: {
              zh: '基本词汇以外的词汇，数量占绝大多数，特点是灵活性大（易随社会增减）',
              pinyin: 'Jīběn cíhuì yǐwài de cíhuì, shùliàng zhàn duōshù.',
              vi: 'Gồm mọi từ ngoài từ vựng cơ bản, số lượng áp đảo, tính linh hoạt cao',
              hybrid: 'Chiếm đại đa số vốn từ, tính linh hoạt cao (gồm 5 nguồn chính).',
            },
            columns: 2,
            cards: [
              {
                id: 'ch4-4-4-2-c1',
                tag: '4.4.2.1',
                title: { zh: '古语词（历史词 vs 文言词）', pinyin: 'Gǔyǔcí', vi: 'Từ cổ (Lịch sử vs Văn ngôn)', hybrid: '4.4.2.1 古语词 (历史词 vs 文言词)' },
                core: {
                  zh: '(1) 历史词：古代存在、今已消亡的事物；(2) 文言词：事物仍在但被现代词代替，仅用于书面',
                  pinyin: 'Lìshǐcí (xiāowáng) vs wényáncí (shūmiàn).',
                  vi: '(1) Lịch sử: sự vật đã mất; (2) Văn ngôn: sự vật còn nhưng chỉ dùng trong văn viết',
                  hybrid: '(1) 历史词 [sự vật đã mất] · (2) 文言词 [sự vật còn, dùng trong văn viết]',
                },
                example: { zh: '历史：鼎、状元、太监、秀才 ｜ 文言：足、观、铭记、逝世', pinyin: 'dǐng, zhuàngyuan; zú, guān, míngjì', vi: 'Lịch sử: 鼎, 状元; Văn ngôn: 足, 观, 铭记', hybrid: '历史(鼎/状元/太监) ｜ 文言(足/观/铭记/逝世)' },
                tone: 'accent',
              },
              {
                id: 'ch4-4-4-2-c2',
                tag: '4.4.2.2/4/5',
                title: { zh: '方言词 · 行业词 · 隐语', pinyin: 'Fāngyán · Hángyè · Yǐnyǔ', vi: 'Phương ngôn · Ngành nghề · Ẩn ngữ', hybrid: '4.4.2.2 方言 · 4.4.2.4 行业 · 4.4.2.5 隐语' },
                core: {
                  zh: '方言词（普通话吸收的方言词）；行业词（特定职业专语，不受地域限）；隐语（内部暗语，公开后进入共同语）',
                  pinyin: 'Fāngyáncí, hángyècí, yǐnyǔ.',
                  vi: 'Phương ngôn (tiếng vùng miền); Ngành nghề (thuật ngữ nghề); Ẩn ngữ (tiếng lóng nhóm kín)',
                  hybrid: '方言 (tiếng địa phương) · 行业 (chuyên ngành) · 隐语 (tiếng lóng nhóm kín)',
                },
                example: { zh: '方言：俺/啥/尴尬 ｜ 行业：辅音/音位 ｜ 隐语：黄货/挂彩/洗手', pinyin: 'ǎn/shá; fǔyīn; xǐshǒu', vi: 'Phương ngôn: 俺/啥; Ngành nghề: 辅音; Ẩn ngữ: 挂彩/洗手', hybrid: '方言(俺/啥/尴尬) · 行业(辅音) · 隐语(挂彩/洗手)' },
              },
            ],
            groups: [
              {
                id: 'ch4-4-4-2-g1',
                code: '4.4.2.3',
                title: { zh: '外来词五大类型（高频辨析）', pinyin: 'Wàiláicí wǔ dà lèixíng', vi: '5 loại Từ ngoại lai', hybrid: '4.4.2.3 外来词 (5 loại thường thi)' },
                countTag: { zh: '5类', vi: '5 loại' },
                items: [
                  {
                    id: 'ch4-4-4-2-w1',
                    tag: '(1)',
                    title: { zh: '音译词', pinyin: 'Yīnyìcí', vi: 'Phiên âm thuần', hybrid: '(1) 音译词 (Phiên âm thuần)' },
                    core: { zh: '纯用汉字模仿外语读音', pinyin: 'Chún yīnyì.', vi: 'Chỉ mượn âm đọc nước ngoài', hybrid: 'Chỉ mô phỏng âm đọc nước ngoài' },
                    example: { zh: '休克、咖啡、浪漫、沙发', pinyin: 'xiūkè, kāfēi, làngmàn', vi: 'sốc, cà phê, lãng mạn, sô-pha', hybrid: 'VD: 休克、咖啡、浪漫、沙发' },
                  },
                  {
                    id: 'ch4-4-4-2-w2',
                    tag: '(2)',
                    title: { zh: '音译兼意译（音兼义）', pinyin: 'Yīnyì jiān yìyì', vi: 'Phiên âm kiêm nghĩa', hybrid: '(2) 音译兼意义 (Vừa âm vừa nghĩa)' },
                    core: { zh: '汉字既谐原音又巧合表意', pinyin: 'Jì xiéyīn yòu biǎoyì.', vi: 'Chữ Hán vừa giống âm vừa gợi đúng nghĩa', hybrid: 'Chữ Hán vừa giống âm vừa gợi nghĩa hay' },
                    example: { zh: '可口可乐、迷你、俱乐部、基因', pinyin: 'kěkǒukělè, mínǐ, jùlèbù', vi: 'Coca-Cola, mini, câu lạc bộ, gen', hybrid: 'VD: 可口可乐、迷你、俱乐部、基因' },
                  },
                  {
                    id: 'ch4-4-4-2-w3',
                    tag: '(3)',
                    title: { zh: '音译加意译（音加义）', pinyin: 'Yīnyì jiā yìyì', vi: 'Phiên âm + từ chỉ loại', hybrid: '(3) 音译加意义 (Âm + gốc Hán chỉ loại)' },
                    core: { zh: '一半表音 + 一半汉语类属语素表意', pinyin: 'Yīnyì + lèishǔ yǔsù.', vi: 'Nửa phiên âm + nửa chữ Hán chỉ loại', hybrid: 'Nửa phiên âm + nửa chữ Hán chỉ loại sự vật' },
                    example: { zh: '啤酒、卡车、卡片、芭蕾舞', pinyin: 'píjiǔ, kǎchē, kǎpiàn, bālěiwǔ', vi: 'bia, xe tải, thẻ, múa ba-lê', hybrid: 'VD: 啤酒、卡车、卡片、芭蕾舞' },
                  },
                  {
                    id: 'ch4-4-4-2-w4',
                    tag: '(4)-(5)',
                    title: { zh: '字母外来词 & 借形词', pinyin: 'Zìmǔ wàiláicí & Jièxíngcí', vi: 'Từ chữ cái & Mượn hình Nhật', hybrid: '(4) 字母外来词 & (5) 借形词' },
                    core: {
                      zh: '(4) 外文字母或字母+汉字；(5) 借用日语汉字新词读汉音（注意：“计算机”是汉语自造词！）',
                      pinyin: 'Zìmǔcí / Rìběn Hànzìcí (jìsuànjī bú shì).',
                      vi: '(4) Chữ Latin/chữ Latin+Hán; (5) Mượn chữ Hán Nhật đọc âm Hán (Bẫy: 计算机 là tự tạo!)',
                      hybrid: '(4) 字母词 [CT/T恤] · (5) 借形词 [mượn chữ Hán Nhật] (Bẫy: 计算机 ≠ ngoại lai!)',
                    },
                    example: { zh: '字母：CT、GDP、T恤 ｜ 借形：教育、革命、经济、文化', pinyin: 'CT, T-xù; jiàoyù, jīngjì', vi: 'CT, T恤; 教育, 经济', hybrid: '字母(CT/GDP/T恤) ｜ 借形(教育/革命/经济/文化)' },
                  },
                ],
              },
            ],
          },
        ],
      },
    },

    // =========================================================================
    // 4.5 熟语 (P.140–153)
    // =========================================================================
    {
      id: 'ch4-s5',
      pageTag: 'P.140–153',
      title: {
        zh: '4.5 熟语',
        pinyin: '4.5 Shúyǔ',
        vi: '4.5 Thục ngữ (P.140–153)',
      },
      summary: {
        zh: '熟语是语言中习用的固定短语，包括：4.5.1 成语（四字书面凝固）、4.5.2 惯用语（三字口语动宾可拆）、4.5.3 歇后语（谜面+谜底两分）、4.5.4 谚语（民间单/复句）。',
        pinyin: 'Shúyǔ bāokuò 4.5.1 Chéngyǔ, 4.5.2 Guànyòngyǔ, 4.5.3 Xiēhòuyǔ, 4.5.4 Yànyǔ.',
        vi: 'Thục ngữ là cụm từ cố định quen dùng, gồm 4 loại đúng sách: 4.5.1 Thành ngữ, 4.5.2 Quán dụng ngữ, 4.5.3 Yết hậu ngữ, 4.5.4 Ngạn ngữ.',
        hybrid: '4 loại Thục ngữ (P.140–153): 4.5.1 成语 (4 chữ) · 4.5.2 惯用语 (3 chữ) · 4.5.3 歇后语 (2 vế) · 4.5.4 谚语 (câu).',
      },
      points: [
        {
          zh: '4.5.1 成语：书面色彩强，特点为意义整体性与结构凝固性；来源多历史故事/寓言/诗文；如“青出于蓝”为主谓结构。',
          pinyin: 'Chéngyǔ: sìzìgé, shūmiànyǔ, yìyì zhěngtǐ, jiégòu nínggù.',
          vi: '4.5.1 Thành ngữ: thiên về văn viết, nghĩa tổng thể & kết cấu cố định chặt (4 chữ; VD: 青出于蓝 là kết cấu Chủ-Vị).',
        },
        {
          zh: '4.5.2 惯用语：多三字格动宾短语，口语生动、可插成分（如“碰了个大钉子”）；例：走后门、碰钉子、背黑锅、穿小鞋。',
          pinyin: 'Guànyòngyǔ: sānzìgé dòngbīn, kǒuyǔ, kě chārù chéngfèn.',
          vi: '4.5.2 Quán dụng ngữ: đa số 3 chữ động-tân, khẩu ngữ, chèn thành phần được (碰了个大钉子).',
        },
        {
          zh: '4.5.3 歇后语：谜面+谜底结构双合，中间有停顿，分喻意歇后语（泥菩萨过河——自身难保）和谐音歇后语（外甥打灯笼——照舅/旧）。4.5.4 谚语：民间流传的完整单/复句。',
          pinyin: 'Xiēhòuyǔ (yùyì/xiéyīn); yànyǔ (dānjù/fùjù).',
          vi: '4.5.3 Yết hậu ngữ (Ẩn dụ vs Đồng âm); 4.5.4 Ngạn ngữ (câu đơn/phức dân gian đúc kết kinh nghiệm).',
        },
      ],
      examTrap: {
        zh: '高频考题：① “走后门、碰钉子、背黑锅”属于“惯用语”（不是成语也不是谚语！）；② “青出于蓝”内部结构是“主谓结构”；③ 歇后语重点在后半部分，分喻意与谐音两类。',
        pinyin: 'Zǒu hòumén/pèng dīngzi shì guànyòngyǔ; qīng chū yú lán shì zhǔwèi.',
        vi: 'Bẫy thi: 走后门/碰钉子/背黑锅 = 惯用语 (≠ 成语); 青出于蓝 = kết cấu Chủ-Vị (主谓).',
        hybrid: 'Bẫy 4.5: 走后门/碰钉子/背黑锅 = 惯用语 (≠ 成语/谚语) ｜ 青出于蓝 = Chủ-Vị ｜ 歇后语 = 喻意 + 谐音.',
      },
      structured: {
        quickAnchor: {
          title: {
            zh: '4.5 熟语 10秒对比速记',
            pinyin: '4.5 Sùjì kuàngjià',
            vi: 'Khung đối chiếu nhanh 4.5 (P.140–153)',
            hybrid: 'Khung nhớ nhanh 4 loại Thục ngữ (đối xứng 4 tiêu chí):',
          },
          lines: [
            {
              label: { zh: '成语 vs 惯用语', pinyin: 'Chéngyǔ vs Guànyòngyǔ', vi: 'Thành vs Quán dụng', hybrid: '4.5.1 成语 vs 4.5.2 惯用语' },
              formula: {
                zh: '成语(4字·书面·不可拆·典故) ↔ 惯用语(3字动宾·口语·可插成分)',
                pinyin: 'Chéngyǔ (4zì, shūmiàn, nínggù) ↔ Guànyòngyǔ (3zì, kǒuyǔ, línghuó)',
                vi: 'Thành ngữ (4 chữ, văn viết, cố định chặt) ↔ Quán dụng ngữ (3 chữ động-tân, khẩu ngữ, chèn được)',
                hybrid: '成语 [4 chữ · văn viết · ko tách] ↔ 惯用语 [3 chữ động-tân · khẩu ngữ · chèn được]',
              },
            },
            {
              label: { zh: '歇后语 vs 谚语', pinyin: 'Xiēhòuyǔ vs Yànyǔ', vi: 'Yết hậu vs Ngạn ngữ', hybrid: '4.5.3 歇后语 vs 4.5.4 谚语' },
              formula: {
                zh: '歇后语(谜面+谜底·有间歇：喻意+谐音) ↔ 谚语(单句/复句·民间经验)',
                pinyin: 'Xiēhòuyǔ (mímiàn+mídǐ) ↔ Yànyǔ (dānjù/fùjù)',
                vi: 'Yết hậu ngữ (Đố+Đáp có chỗ ngắt: Ẩn dụ + Đồng âm) ↔ Ngạn ngữ (Câu đơn/phức dân gian)',
                hybrid: '歇后语 [2 vế 谜面+谜底: 喻意/谐音] ↔ 谚语 [Câu đơn/phức dân gian]',
              },
            },
          ],
        },
        blocks: [
          {
            id: 'ch4-4-5-all',
            code: '4.5.1–4.5.4',
            pageTag: 'P.140–153',
            title: { zh: '熟语四大类逐节对照', pinyin: 'Shúyǔ sì dà lèi', vi: '4 loại Thục ngữ theo đúng mục sách', hybrid: '4 loại Thục ngữ (4.5.1 → 4.5.4)' },
            badge: { zh: '4节对比', vi: '4 mục đối xứng' },
            columns: 2,
            cards: [
              {
                id: 'ch4-4-5-1',
                tag: '4.5.1',
                title: { zh: '成语（P.140–144）', pinyin: 'Chéngyǔ', vi: 'Thành ngữ (P.140–144)', hybrid: '4.5.1 成语 (Thành ngữ)' },
                core: {
                  zh: '特点：(1) 意义整体性；(2) 结构凝固性（多4字书面语，一般不可换序增减）',
                  pinyin: 'Yìyì zhěngtǐxìng, jiégòu nínggùxìng; shūmiànyǔ.',
                  vi: '2 đặc điểm: Nghĩa tổng thể + Kết cấu cố định chặt (4 chữ, văn viết, nhiều điển cố)',
                  hybrid: 'Đặc điểm: 意义整体性 + 结构凝固性 (4 chữ, 书面语, không tùy tiện tách)',
                },
                example: { zh: '“青出于蓝”（主谓结构）；破釜沉舟、胸有成竹', pinyin: 'Qīng chū yú lán; pòfǔchénzhōu', vi: '青出于蓝 (Chủ-Vị); 破釜沉舟', hybrid: 'VD: 青出于蓝 [主谓结构] · 破釜沉舟 · 胸有成竹' },
              },
              {
                id: 'ch4-4-5-2',
                tag: '4.5.2',
                title: { zh: '惯用语（P.144–147）', pinyin: 'Guànyòngyǔ', vi: 'Quán dụng ngữ (P.144–147)', hybrid: '4.5.2 惯用语 (Quán dụng ngữ)' },
                core: {
                  zh: '比喻/借代手法的三字格动宾短语；口语浓；中间可插成分扩展',
                  pinyin: 'Sānzìgé dòngbīn, kǒuyǔ, kě chārù.',
                  vi: '3 chữ động-tân dùng ẩn dụ/hoán dụ; khẩu ngữ; chèn được thành phần vào giữa',
                  hybrid: '3 chữ động-tân, khẩu ngữ; chèn thêm được (碰了个大钉子)',
                },
                example: { zh: '走后门、碰钉子、背黑锅、穿小鞋、开绿灯', pinyin: 'zǒu hòumén, pèng dīngzi, bēi hēiguō', vi: 'đi cửa sau, vấp trở ngại, gánh tội thay', hybrid: 'VD: 走后门 · 碰钉子 · 背黑锅 · 穿小鞋' },
                tone: 'accent',
              },
              {
                id: 'ch4-4-5-3',
                tag: '4.5.3',
                title: { zh: '歇后语（P.147–150）', pinyin: 'Xiēhòuyǔ', vi: 'Yết hậu ngữ (P.147–150)', hybrid: '4.5.3 歇后语 (Yết hậu ngữ)' },
                core: {
                  zh: '结构双合（谜面 + 间歇 + 谜底），重点在后半；分：(1) 喻意歇后语；(2) 谐音歇后语',
                  pinyin: 'Mímiàn + mídǐ; yùyì yǔ xiéyīn.',
                  vi: '2 vế (đố + đáp, có chỗ ngắt); trọng tâm vế sau; 2 loại: Ẩn dụ & Đồng âm',
                  hybrid: '2 vế (谜面 + 谜底) có chỗ ngắt; 2 loại: 喻意 (ẩn dụ) & 谐音 (đồng âm)',
                },
                example: { zh: '喻意：泥菩萨过河——自身难保 ｜ 谐音：外甥打灯笼——照舅（旧）', pinyin: 'Ní púsà guò hé; zhào jiù', vi: 'Bồ tát đất qua sông; Đèn lồng—chiếu cậu (như cũ)', hybrid: '喻意(泥菩萨过河——自身难保) ｜ 谐音(照舅[旧])' },
              },
              {
                id: 'ch4-4-5-4',
                tag: '4.5.4',
                title: { zh: '谚语（P.150–153）', pinyin: 'Yànyǔ', vi: 'Ngạn ngữ / Tục ngữ (P.150–153)', hybrid: '4.5.4 谚语 (Ngạn ngữ)' },
                core: {
                  zh: '民间口头流传的固定语句（形式为单句或复句），通俗而含生活哲理',
                  pinyin: 'Mínjiān liúchuán de dānjù huò fùjù.',
                  vi: 'Câu nói dân gian (dạng câu đơn hoặc câu phức), đúc kết kinh nghiệm & triết lý',
                  hybrid: 'Câu nói dân gian (单句 hoặc 复句) đúc kết kinh nghiệm/triết lý',
                },
                example: { zh: '众人拾柴火焰高；好汉流血不流泪；人无远虑，必有近忧', pinyin: 'Zhòngrén shí chái huǒyàn gāo', vi: 'Nhiều người góp củi lửa cháy cao', hybrid: 'VD: 众人拾柴火焰高 · 人无远虑，必有近忧' },
              },
            ],
          },
        ],
      },
    },

    // =========================================================================
    // 4.6 词汇的发展变化和规范 (P.154–156)
    // =========================================================================
    {
      id: 'ch4-s6',
      pageTag: 'P.154–156',
      title: {
        zh: '4.6 词汇的发展变化和规范',
        pinyin: '4.6 Cíhuì de fāzhǎn biànhuà hé guīfàn',
        vi: '4.6 Phát triển biến đổi & Quy phạm Từ vựng (P.154–156)',
      },
      summary: {
        zh: '4.6.1 词汇的发展变化包括新词产生、旧词消亡（部分复活）、词义演变（扩大/缩小/转移）；4.6.2 词汇规范遵守三原则（必要性、普遍性、明确性）并避免四类不规范用法。',
        pinyin: '4.6.1 Fāzhǎn biànhuà (xīncí, jiùcí, cíyì yǎnbiàn) hé 4.6.2 Cíhuì guīfàn (3 yuánzé).',
        vi: '4.6.1 Phát triển biến đổi (từ mới sinh, từ cũ mất, 3 đường biến đổi nghĩa: mở rộng/thu hẹp/chuyển di); 4.6.2 Quy phạm từ vựng (3 nguyên tắc).',
        hybrid: '4.6.1 词汇的发展变化 (新词 · 旧词 · 词义演变 3 hướng) ｜ 4.6.2 词汇的规范 (3 nguyên tắc).',
      },
      points: [
        {
          zh: '4.6.1 词汇发展三大表现：4.6.1.1 新词的产生（电脑/正能量）；4.6.1.2 旧词的消亡（鼎/太师，部分可复活如当铺/股份）；4.6.1.3 词义的演变（扩大、缩小、转移）。',
          pinyin: 'Xīncí chǎnshēng, jiùcí xiāowáng, cíyì yǎnbiàn.',
          vi: '4.6.1 Phát triển từ vựng: Từ mới xuất hiện, Từ cũ tiêu vong (có thể phục sinh), Diễn biến nghĩa từ (3 hướng).',
        },
        {
          zh: '4.6.1.3 词义演变的三种途径：扩大（脸/河/航/收获）、缩小（臭/狱/子/金）、转移（闻/涕/走/乖）。',
          pinyin: 'Kuòdà (liǎn, hé), suōxiǎo (chòu, yù), zhuǎnyí (wén, tì).',
          vi: '4.6.1.3 Diễn biến nghĩa từ: Mở rộng (脸/河/航), Thu hẹp (臭/狱/金), Chuyển di (闻/涕/走).',
        },
        {
          zh: '4.6.2 词汇规范三条基本原则：必要性、普遍性、明确性；同时避免滥用简称、滥用网络语言、随意破开双音词、生造新词。',
          pinyin: 'Guīfàn sān yuánzé: bìyàoxìng, pǔbiànxìng, míngquèxìng.',
          vi: '4.6.2 3 nguyên tắc quy phạm: Tính cần thiết, Tính phổ biến, Tính rõ ràng; tránh lạm dụng viết tắt/từ mạng/tách từ/tự bịa từ.',
        },
      ],
      examTrap: {
        zh: '高频考题：① “脸”是词义扩大（两颊→全脸）；“臭/狱”是缩小；“闻/涕”是转移（注意：教材中“词义的演变”在 4.6.1.3，不在 4.3！）；② 规范三原则：必要性、普遍性、明确性。',
        pinyin: 'Liǎn(kuòdà), chòu(suōxiǎo), wén(zhuǎnyí); guīfàn sān yuánzé.',
        vi: 'Bẫy: 脸 [Mở rộng], 臭/狱 [Thu hẹp], 闻/涕 [Chuyển di] — nằm ở mục 4.6.1.3 sách giáo trình! 3 nguyên tắc quy phạm: 必要性, 普遍性, 明确性.',
        hybrid: 'Lưu ý tra sách: “词义演变” nằm ở 4.6.1.3 (P.155)! 脸[扩大] · 臭/狱[缩小] · 闻/涕[转移] ｜ 规范: 必要/普遍/明确.',
      },
      structured: {
        quickAnchor: {
          title: {
            zh: '4.6 发展变化与规范 10秒速记',
            pinyin: '4.6 Sùjì kuàngjià',
            vi: 'Khung nhớ nhanh 4.6 (P.154–156)',
            hybrid: 'Khung nhớ nhanh 4.6 (Diễn biến & Quy phạm):',
          },
          lines: [
            {
              label: { zh: '4.6.1 发展变化', pinyin: 'Fāzhǎn biànhuà', vi: '4.6.1 Phát triển', hybrid: '4.6.1 发展变化' },
              formula: {
                zh: '新词产生 + 旧词消亡(可复活) + 词义演变：扩大(脸/河) / 缩小(臭/狱) / 转移(闻/涕)',
                pinyin: 'Xīncí + Jiùcí + Kuòdà/suōxiǎo/zhuǎnyí',
                vi: 'Từ mới + Từ cũ mất(tái sinh) + Biến nghĩa: Mở rộng(脸/河) / Thu hẹp(臭/狱) / Chuyển di(闻/涕)',
                hybrid: '新词 + 旧词 + 词义演变 [扩大(脸/河) · 缩小(臭/狱) · 转移(闻/涕)]',
              },
            },
            {
              label: { zh: '4.6.2 词汇规范', pinyin: 'Cíhuì guīfàn', vi: '4.6.2 Quy phạm', hybrid: '4.6.2 词汇规范' },
              formula: {
                zh: '三原则：必要性 + 普遍性 + 明确性（忌：滥用简称、网络语、破开词、生造词）',
                pinyin: 'Bìyàoxìng + Pǔbiànxìng + Míngquèxìng',
                vi: '3 nguyên tắc: Cần thiết + Phổ biến + Rõ ràng (tránh viết tắt bừa, từ mạng, tách từ, bịa từ)',
                hybrid: '3 nguyên tắc: 必要性 + 普遍性 + 明确性 (4 điều tránh)',
              },
            },
          ],
        },
        blocks: [
          {
            id: 'ch4-4-6-1',
            code: '4.6.1',
            pageTag: 'P.154–156',
            title: { zh: '词汇的发展变化（新词 · 旧词 · 词义演变）', pinyin: 'Cíhuì de fāzhǎn biànhuà', vi: 'Phát triển biến đổi từ vựng', hybrid: '4.6.1 词汇的发展变化 (3 mặt)' },
            badge: { zh: '3方面', vi: '3 phương diện' },
            columns: 3,
            cards: [
              {
                id: 'ch4-4-6-1-c1',
                tag: '4.6.1.1',
                title: { zh: '新词的产生', pinyin: 'Xīncí de chǎnshēng', vi: 'Sản sinh từ mới', hybrid: '新词的产生 (Từ mới ra đời)' },
                core: { zh: '随社会新事物新现象出现而产生', pinyin: 'Suí xīn shìwù chūxiàn.', vi: 'Xuất hiện theo sự vật/hiện tượng mới của xã hội', hybrid: 'Xuất hiện cùng sự vật mới trong xã hội' },
                example: { zh: '电脑、网友、微信、正能量、蜗居', pinyin: 'diànnǎo, wǎngyǒu, Wēixìn', vi: 'máy tính, cư dân mạng, WeChat, năng lượng tích cực', hybrid: 'VD: 电脑、网友、微信、正能量' },
              },
              {
                id: 'ch4-4-6-1-c2',
                tag: '4.6.1.2',
                title: { zh: '旧词的消亡（与复活）', pinyin: 'Jiùcí de xiāowáng', vi: 'Tiêu vong (và phục sinh)', hybrid: '旧词的消亡 (Từ cũ mất đi/tái sinh)' },
                core: { zh: '旧事物消失使词被淘汰；社会变化后部分旧词可复活', pinyin: 'Bèi táotài huò zhòngxīn fùhuó.', vi: 'Bị đào thải khi sự vật cũ mất; một số có thể dùng lại', hybrid: 'Bị đào thải khi sự vật cũ mất; có thể phục sinh lại' },
                example: { zh: '消亡：鼎、太师、寡人 ｜ 复活：当铺、股份、艺人', pinyin: 'dǐng, tàishī; dāngpù, gǔfèn', vi: 'Mất: 鼎, 太师; Tái sinh: 当铺, 股份', hybrid: 'Mất(鼎/太师) · Tái sinh(当铺/股份/艺人)' },
              },
              {
                id: 'ch4-4-6-1-c3',
                tag: '4.6.1.3',
                title: { zh: '词义的演变（3途径）', pinyin: 'Cíyì de yǎnbiàn', vi: 'Diễn biến nghĩa từ (3 hướng)', hybrid: '4.6.1.3 词义演变 (扩大 · 缩小 · 转移)' },
                core: {
                  zh: '(1) 扩大（小→大）；(2) 缩小（大→小）；(3) 转移（甲类→乙类相关）',
                  pinyin: 'Kuòdà, suōxiǎo, zhuǎnyí.',
                  vi: '(1) Mở rộng (hẹp→rộng); (2) Thu hẹp (rộng→hẹp); (3) Chuyển di (A→B liên quan)',
                  hybrid: '(1) 扩大 [hẹp→rộng] · (2) 缩小 [rộng→hẹp] · (3) 转移 [chuyển đối tượng]',
                },
                example: { zh: '扩大：脸/河/航 ｜ 缩小：臭/狱/金 ｜ 转移：闻/涕/走', pinyin: 'liǎn, chòu, wén', vi: 'Mở rộng: 脸/河; Thu hẹp: 臭/狱; Chuyển di: 闻/涕', hybrid: '扩大(脸/河) · 缩小(臭/狱) · 转移(闻/涕/走)' },
                tone: 'accent',
              },
            ],
          },
          {
            id: 'ch4-4-6-2',
            code: '4.6.2',
            pageTag: 'P.156',
            title: { zh: '现代汉语词汇的规范', pinyin: 'Cíhuì de guīfàn', vi: 'Quy phạm từ vựng tiếng Hán hiện đại', hybrid: '4.6.2 词汇的规范 (3 nguyên tắc)' },
            badge: { zh: '3原则', vi: '3 nguyên tắc' },
            checklist: {
              title: { zh: '词汇规范三条基本原则（及使用注意）', pinyin: 'Sān tiáo jīběn yuánzé', vi: '3 nguyên tắc cơ bản quy phạm từ vựng', hybrid: '3 nguyên tắc bắt buộc (và điều cần tránh):' },
              items: [
                {
                  id: 'ch4-4-6-2-k1',
                  label: { zh: '1. 必要性', pinyin: 'Bìyàoxìng', vi: '1. Tính cần thiết', hybrid: '1. 必要性 (Tính cần thiết)' },
                  detail: { zh: '考虑在普通话词汇中有无存在必要、表达是否必不可少，不生造新词', pinyin: 'Bù shēngzào xīncí.', vi: 'Thật sự cần thiết cho biểu đạt mới dùng, không tự bịa từ mới', hybrid: 'Thật sự cần biểu đạt mới dùng, không tự bịa từ mới' },
                },
                {
                  id: 'ch4-4-6-2-k2',
                  label: { zh: '2. 普遍性', pinyin: 'Pǔbiànxìng', vi: '2. Tính phổ biến', hybrid: '2. 普遍性 (Tính phổ biến)' },
                  detail: { zh: '选用普通话普遍使用的词语，忌滥用生僻简称与网络语言', pinyin: 'Jì lànyòng jiǎnchēng hé wǎngluò yǔyán.', vi: 'Chọn từ phổ biến toàn dân, tránh lạm dụng viết tắt và ngôn ngữ mạng', hybrid: 'Được số đông phổ biến chấp nhận, tránh viết tắt bừa & từ mạng' },
                },
                {
                  id: 'ch4-4-6-2-k3',
                  label: { zh: '3. 明确性', pinyin: 'Míngquèxìng', vi: '3. Tính rõ ràng', hybrid: '3. 明确性 (Tính rõ ràng)' },
                  detail: { zh: '选用意义明确、易懂易接受的词语，不要随意把词破开使用', pinyin: 'Bù suíyì pòkāi shǐyòng.', vi: 'Nghĩa rõ ràng dễ hiểu, không tùy tiện tách phá từ đôi', hybrid: 'Nghĩa rõ ràng không gây hiểu nhầm, không tùy tiện tách phá từ' },
                },
              ],
            },
          },
        ],
      },
    },
  ],
  mindmap: {
    id: 'ch4-root',
    label: { zh: '第四章：词汇（P.101–156）', pinyin: 'Dì sì zhāng: Cíhuì', vi: 'Chương 4: Từ vựng (Chuẩn mục lục 4.1–4.6)' },
    detail: {
      zh: '按教材六节体系构建：4.1 词汇概述 · 4.2 词的构造 · 4.3 词义 · 4.4 词汇构成 · 4.5 熟语 · 4.6 发展与规范。',
      pinyin: '4.1–4.6 Liù jié tǐxì.',
      vi: 'Đúng 6 mục lớn trong giáo trình: 4.1 Khái quát · 4.2 Cấu tạo · 4.3 Nghĩa từ · 4.4 Thành phần · 4.5 Thục ngữ · 4.6 Phát triển & Quy phạm.',
    },
    children: [
      {
        id: 'ch4-m1',
        label: { zh: '4.1 词汇概述（语素·词·短语·缩略语）', pinyin: '4.1 Cíhuì gàishù', vi: '4.1 Khái quát (Hình vị·Từ·Đoản ngữ·Rút gọn)' },
        detail: {
          zh: '4.1.1 语素(3分类)；4.1.2 词(含离合词动宾/动补)；4.1.3 短语(自由/固定)；4.1.4 缩略语(简称/统括)。',
          pinyin: 'Yǔsù, cí (líhécí), duǎnyǔ, suōlüèyǔ.',
          vi: 'Hình vị (3 góc độ), Từ & Ly hợp (động-tân/động-bổ), Đoản ngữ (tự do/cố định), Rút gọn (giản xưng/thống quát).',
        },
        children: [
          {
            id: 'ch4-m1-1',
            label: { zh: '4.1.1 语素(花儿=1音2素) · 4.1.2 离合词(≠登陆)', pinyin: 'Yǔsù · Líhécí', vi: '4.1.1 Hình vị · 4.1.2 Từ ly hợp' },
            detail: {
              zh: '离合词单用为词、插入为短语，禁直接带宾语；“登陆”不是离合词；“搭车”是短语，“出席”是词。',
              pinyin: 'Líhécí bù dài bīnyǔ; dēnglù bú shì.',
              vi: 'Từ ly hợp không mang tân ngữ trực tiếp; 登陆 không phải ly hợp; 搭车 là đoản ngữ, 出席 là từ.',
            },
          },
          {
            id: 'ch4-m1-2',
            label: { zh: '4.1.3 短语(自由/固定) · 4.1.4 缩略语(简称5式/统括)', pinyin: 'Duǎnyǔ · Suōlüèyǔ', vi: '4.1.3 Đoản ngữ · 4.1.4 Từ rút gọn' },
            detail: {
              zh: '固定短语含专名与熟语；简称如北大/扫盲/清华，统括如四美。',
              pinyin: 'Gùdìng duǎnyǔ; jiǎnchēng yǔ tǒngkuò.',
              vi: 'Đoản ngữ cố định gồm Tên riêng & Thục ngữ; Giản xưng 5 cách + Thống quát (四美).',
            },
          },
        ],
      },
      {
        id: 'ch4-m2',
        label: { zh: '4.2 词的构造（单纯词 vs 合成词）', pinyin: '4.2 Cí de gòuzào', vi: '4.2 Cấu tạo từ (Đơn thuần vs Hợp thành)' },
        detail: {
          zh: '4.2.1 单纯词(单音节 + 多音节4类)；4.2.2 合成词(复合5式 + 重叠AA/AABB + 附加3类)。',
          pinyin: 'Dānchúncí (1) vs Héchéngcí (≥2).',
          vi: 'Đơn thuần (1 hình vị: đơn + 4 đa) vs Hợp thành (≥2 hình vị: Ghép 5 + Trùng điệp 2 + Phụ gia 3).',
        },
        children: [
          {
            id: 'ch4-m2-0',
            label: { zh: '4.2.1 单纯词：联绵(双/叠/他) · 叠音(猩猩) · 音译 · 拟声', pinyin: '4.2.1 Dānchúncí', vi: '4.2.1 Đơn thuần: Liên miên · Láy âm · Phiên âm · Tượng thanh' },
            detail: {
              zh: '陷阱：“猩猩/往往”是叠音单纯词，“弟弟/常常”是重叠合成词！双声联绵：伶俐/吩咐/尴尬/忐忑。',
              pinyin: 'Xīngxing vs dìdi; shuāngshēng.',
              vi: 'Bẫy: 猩猩/往往 = láy âm đơn thuần ≠ 弟弟/常常 = trùng điệp hợp thành.',
            },
          },
          {
            id: 'ch4-m2-1',
            label: { zh: '4.2.2 合成词：复合5(联合含偏义) + 重叠2 + 附加3', pinyin: '4.2.2 Héchéngcí', vi: '4.2.2 Hợp thành: Ghép 5 + Trùng điệp 2 + Phụ gia 3' },
            detail: {
              zh: '联合(含偏义复词:忘记/窗户)、偏正(象牙)、补充(推翻)、动宾(司机)、主谓(地震/口吃)；附加“老师(缀)≠老人(根)”、“乱糟糟”。',
              pinyin: 'Fùhé, chóngdié, fùjiā.',
              vi: 'Ghép 5 kiểu (chú ý 偏义复词 忘记/窗户); Phụ gia: 老师(tiền tố) ≠ 老人(gốc), 乱糟糟(gốc+điệp âm).',
            },
          },
        ],
      },
      {
        id: 'ch4-m3',
        label: { zh: '4.3 词义（性质·构成·分解·4.3.4聚合）', pinyin: '4.3 Cíyì', vi: '4.3 Nghĩa từ (Tính·Cấu·Giải·4.3.4 Tập hợp)' },
        detail: {
          zh: '4.3.1 性质(概括/模糊/民族)；4.3.2 构成(理性+色彩)；4.3.3 分解(义项/多义/同音/义素)；4.3.4 聚合(语义场/同义/反义)。',
          pinyin: '4.3.1–4.3.4.',
          vi: '4.3.1 Tính chất (3) · 4.3.2 Cấu thành (2) · 4.3.3 Phân giải (5) · 4.3.4 Tập hợp nghĩa từ (3).',
        },
        children: [
          {
            id: 'ch4-m3-0',
            label: { zh: '4.3.1–4.3.3：基本义(最常用) · 同音词(≠多义) · 义素', pinyin: '4.3.1–4.3.3', vi: '4.3.1–4.3.3: Cơ bản ★ · Đồng âm · Nghĩa tố' },
            detail: {
              zh: '现代最常用的是基本义(非引申义)；“好坏(hǎo)”vs“喜好(hào)”是同形异音；义素用[+]/[-]对比。',
              pinyin: 'Jīběnyì, tóngyīncí, yìsù.',
              vi: 'Thường dùng nhất = 基本义; 好hǎo/好hào = đồng hình dị âm; Nghĩa tố [+]/[-].',
            },
          },
          {
            id: 'ch4-m3-1',
            label: { zh: '4.3.4.1 语义场 · 4.3.4.2 同义词(4-3-2) · 4.3.4.3 反义词', pinyin: '4.3.4 Cíyì jùhé', vi: '4.3.4 Trường nghĩa · Đồng nghĩa · Trái nghĩa' },
            detail: {
              zh: '语义场(类属/顺序/关系)；同义(等义/近义；理性4+色彩3+语法2)；反义(绝对/相对；同范畴+词对词[甜≠不甜]+非一对一)。',
              pinyin: 'Yǔyìchǎng, tóngyìcí, fǎnyìcí.',
              vi: 'Trường nghĩa (3) · Đồng nghĩa (4-3-2) · Trái nghĩa (Tuyệt/Tương đối + 3 ĐK).',
            },
          },
        ],
      },
      {
        id: 'ch4-m4',
        label: { zh: '4.4 词汇构成 · 4.5 熟语 · 4.6 发展与规范', pinyin: '4.4–4.6', vi: '4.4 Thành phần · 4.5 Thục ngữ · 4.6 Phát triển & Quy phạm' },
        detail: {
          zh: '基本词汇(稳固/普遍/能产) + 一般5来源(外来词5类)；熟语4类；演变(扩/缩/转)与规范3原则。',
          pinyin: '4.4 + 4.5 + 4.6.',
          vi: 'Từ cơ bản + Thông thường (5 nguồn) · 4 Thục ngữ · Biến đổi nghĩa (4.6.1.3) & 3 nguyên tắc quy phạm.',
        },
        children: [
          {
            id: 'ch4-m4-0',
            label: { zh: '4.4 基本(稳固★) · 外来词5类(计算机≠外来) · 古语(历史/文言)', pinyin: '4.4 Cíhuì gòuchéng', vi: '4.4 Cơ bản (vững★) · Ngoại lai 5 loại · Cổ ngữ' },
            detail: {
              zh: '音译(休克)、兼义(可乐)、加义(啤酒)、字母(CT)、借形(经济)；“鼎/状元”历史词，“足/观”文言词。',
              pinyin: 'Jīběn + Yībān cíhuì.',
              vi: '5 loại ngoại lai (计算机 tự tạo); 鼎/状元 (lịch sử) vs 足/观 (văn ngôn).',
            },
          },
          {
            id: 'ch4-m4-1',
            label: { zh: '4.5 熟语4类 · 4.6 词义演变(扩/缩/转) & 规范3原则', pinyin: '4.5 Shúyǔ · 4.6 Fāzhǎn guīfàn', vi: '4.5 4 Thục ngữ · 4.6 Biến đổi & Quy phạm' },
            detail: {
              zh: '成语(青出于蓝-主谓)、惯用语(走后门/碰钉子)、歇后语(喻意/谐音)、谚语；演变：扩大(脸/河)、缩小(臭/狱)、转移(闻/涕)；规范：必要/普遍/明确。',
              pinyin: 'Shúyǔ 4 lèi; yǎnbiàn 3 lèi; guīfàn 3 yuánzé.',
              vi: 'Thành ngữ (青出于蓝), Quán dụng (走后门/碰钉子), Yết hậu, Ngạn ngữ; Biến nghĩa 3 hướng (4.6.1.3); Quy phạm 3 nguyên tắc.',
            },
          },
        ],
      },
    ],
  },
};
