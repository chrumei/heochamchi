import { ChapterTheory } from '../types/study';

export const CH3_THEORY: ChapterTheory = {
  chapter: 3,
  title: {
    zh: '第三章：文 字',
    pinyin: 'Dì sān zhāng: Wénzì',
    vi: 'Chương 3: Văn tự (Chữ Hán & Quy tắc Bút thuận)',
  },
  subtitle: {
    zh: '汉字演变、六书造字法、结构部件、笔顺与标准化',
    pinyin: 'Hànzì yǎnbiàn, liùshū zàozìfǎ, jiégòu bùjiàn, bǐshùn yǔ biāozhǔnhuà',
    vi: 'Diễn biến chữ Hán, Lục thư, Cấu trúc bộ kiện, Bút thuận & Chuẩn hóa',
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
    {
      id: 'ch3-s1',
      title: {
        zh: '3.1 汉字的性质、演变与“六书”造字法',
        pinyin: '3.1 Hànzì de xìngzhì, yǎnbiàn yǔ "liùshū"',
        vi: '3.1 Tính chất, Diễn biến & Phương pháp tạo chữ "Lục thư"',
      },
      summary: {
        zh: '汉字是世界上持续使用时间最长的表意文字；中国最早成体系的文字是甲骨文；“隶书”是古今汉字的分水岭。',
        pinyin: 'Hànzì shì shìjiè shàng chíxù shǐyòng shíjiān zuì cháng de biǎoyì wénzì; jiǎgǔwén shì zuì zǎo chéng tǐxì de wénzì; lìshū shì gǔjīn Hànzì de fēnshuǐlǐng.',
        vi: 'Chữ Hán là chữ biểu ý dùng lâu đời nhất; Giáp cốt văn là văn tự thành hệ thống sớm nhất; Lệ thư là ranh giới chữ Hán cổ-kim.',
      },
      points: [
        {
          zh: '汉字字体演变顺序：甲骨文 → 金文 → 篆书（大篆、小篆）→ 隶书 → 楷书（以及草书、行书）。秦始皇统一文字推行的是小篆。',
          pinyin: 'Yǎnbiàn shùnxù: Jiǎgǔwén → Jīnwén → Zhuànshū → Lìshū → Kǎishū.',
          vi: 'Thứ tự diễn biến: Giáp cốt → Kim văn → Triện thư (Tần Thủy Hoàng thống nhất dùng Tiểu triện) → Lệ thư → Khải thư.',
        },
        {
          zh: '“六书”造字法：象形、指事、会意、形声（四者为造字法），转注、假借（二者为用字法）。现代汉字中形声字占绝大多数（80%以上）。',
          pinyin: '"Liùshū": Xiàngxíng, zhǐshì, huìyì, xíngshēng (zàozìfǎ); zhuǎnzhù, jiǎjiè (yòngzìfǎ).',
          vi: 'Lục thư: Tượng hình, Chỉ sự, Hội ý, Hình thanh (4 cách tạo chữ); Chuyển chú, Giả tá (2 cách dùng chữ). Chữ Hình thanh chiếm đa số.',
        },
      ],
      table: {
        headers: [
          { zh: '造字法', pinyin: 'Zàozìfǎ', vi: 'Phép tạo chữ' },
          { zh: '核心定义', pinyin: 'Héxīn dìngyì', vi: 'Định nghĩa cốt lõi' },
          { zh: '常考例字', pinyin: 'Chángkǎo lìzì', vi: 'Chữ ví dụ hay thi' },
        ],
        rows: [
          [
            { zh: '象形', pinyin: 'Xiàngxíng', vi: 'Tượng hình' },
            { zh: '描画事物形状', pinyin: 'Miáohuà shìwù xíngzhuàng', vi: 'Vẽ lại hình dáng sự vật' },
            { zh: '日、月、手、鸟、耳、禾、衣、果', pinyin: 'rì, yuè, shǒu, niǎo, ěr, hé, yī, guǒ', vi: 'Nhật, nguyệt, thủ, điểu, nhĩ, hòa, y, quả' },
          ],
          [
            { zh: '指事', pinyin: 'Zhǐshì', vi: 'Chỉ sự' },
            { zh: '用象征性符号或加指示符号', pinyin: 'Yòng xiàngzhēng fúhào huò jiā zhǐshì fúhào', vi: 'Dùng ký hiệu trừu tượng hoặc thêm nét chỉ' },
            { zh: '上、下、刃、本、末、亦、甘、三', pinyin: 'shàng, xià, rèn, běn, mò, yì, gān, sān', vi: 'Thượng, hạ, nhận, bản, mạt, diệc, cam, tam' },
          ],
          [
            { zh: '会意', pinyin: 'Huìyì', vi: 'Hội ý' },
            { zh: '合并两个以上字素表达新义', pinyin: 'Héngbìng zìsù biǎodá xīnyì', vi: 'Ghép nhiều thành tố biểu đạt nghĩa mới' },
            { zh: '休、从、武、尘、林、众、灭、莫、明、信、戒', pinyin: 'xiū, cóng, wǔ, chén, lín, zhòng, miè, mò, míng, xìn, jiè', vi: 'Hưu, tòng, vũ, trần, lâm, chúng, diệt, mạc, minh, tín, giới' },
          ],
          [
            { zh: '形声', pinyin: 'Xíngshēng', vi: 'Hình thanh' },
            { zh: '形旁表义 + 声旁表音', pinyin: 'Xíngpáng biǎoyì + shēngpáng biǎoyīn', vi: 'Bộ hình chỉ nghĩa + bộ thanh chỉ âm' },
            { zh: '江、河、功、基、松、析、溢、泊、清', pinyin: 'jiāng, hé, gōng, jī, sōng, xī, yì, bó, qīng', vi: 'Giang, hà, công, cơ, tùng, tích, dật, bạc, thanh' },
          ],
        ],
      },
    },
    {
      id: 'ch3-s2',
      title: {
        zh: '3.2 现代汉字结构与笔顺规则（高频考题）',
        pinyin: '3.2 Xiàndài Hànzì jiégòu yǔ bǐshùn guīzé',
        vi: '3.2 Cấu trúc chữ Hán & Quy tắc Bút thuận (Trọng tâm thi mới)',
      },
      visualType: 'strokes',
      summary: {
        zh: '汉字字形最小单位是笔画；大于笔画的构字单位是部件。期末考笔顺改为选择题，需牢记七大基本笔顺规则及易错字。',
        pinyin: 'Hànzì zìxíng zuìxiǎo dānwèi shì bǐhuà; dà yú bǐhuà de gòuzì dānwèi shì bùjiàn.',
        vi: 'Đơn vị nhỏ nhất của chữ Hán là nét (bút họa), lớn hơn nét là bộ kiện. Đề thi mới hỏi bút thuận dạng trắc nghiệm.',
      },
      points: [
        {
          zh: '七大基本笔顺规则：① 先横后竖（十）；② 先撇后捺（人）；③ 从上到下（三）；④ 从左到右（林）；⑤ 先外后内（问）；⑥ 先里头后封口（国）；⑦ 先中间后两边（水、小）。',
          pinyin: 'Qī dà jīběn bǐshùn guīzé.',
          vi: '7 quy tắc cơ bản: Ngang trước sổ sau; Phẩy trước mác sau; Trên trước dưới sau; Trái trước phải sau; Ngoài trước trong sau; Vào nhà trước đóng cửa sau; Giữa trước hai bên sau.',
        },
        {
          zh: '易错笔顺重点字：“乃”（第一笔横折折折钩，共2画）、“凹”（5画）、“象”（11画）、“火”（点-短撇-长撇-捺）、“方”（点-横-横折钩-撇）、“万”（横-横折钩-撇）、“门”（点-竖-横折钩）。',
          pinyin: 'Yìcuò bǐshùn zhòngdiǎn zì: nǎi, āo, xiàng, huǒ, fāng, wàn, mén.',
          vi: 'Chữ dễ sai bút thuận: 乃 (2 nét, nét 1 là 横折折折钩), 凹 (5 nét), 象 (11 nét), 火, 方, 万, 门.',
        },
      ],
      examTrap: {
        zh: '注意：“先内后外”不是通用基本规则，只有走之旁（辶）和建之旁（廴）才是先写里面后写外面（如：这、延）！',
        pinyin: 'Zhùyì: "Xiān nèi hòu wài" bù shì tōngyòng jīběn guīzé, zhǐyǒu 辶 hé 廴 cái shì xiān nèi hòu wài!',
        vi: 'Bẫy đề thi: "Trong trước ngoài sau" không phải quy tắc chung (chỉ áp dụng với bộ 辶 và 廴 như 这, 延). Quy tắc chung là Ngoài trước Trong sau.',
      },
    },
    {
      id: 'ch3-s3',
      title: {
        zh: '3.3 汉字的整理与标准化（“四定”）',
        pinyin: '3.3 Hànzì de zhěnglǐ yǔ biāozhǔnhuà ("sìdìng")',
        vi: '3.3 Chỉnh lý & Chuẩn hóa chữ Hán ("Tứ định")',
      },
      summary: {
        zh: '汉字标准化包括“四定”：定量、定形、定音、定序。《现代汉语常用字表》收常用字2500个、次常用字1000个，共3500字。',
        pinyin: 'Hànzì biāozhǔnhuà bāokuò "sìdìng": dìngliàng, dìngxíng, dìngyīn, dìngxù.',
        vi: 'Chuẩn hóa gồm Tứ định: Định lượng (3500 chữ thông dụng), Định hình (chỉnh lý dị thể tự), Định âm (theo âm Bắc Kinh), Định tự (sắp xếp theo hình/âm).',
      },
      points: [
        {
          zh: '第一部以分析汉字形体构造为主、也是第一部按偏旁部首编排的字书是东汉许慎的《说文解字》。',
          pinyin: 'Dì yī bù àn piānpáng bùshǒu biānpái de zìshū shì Dōng Hàn Xǔ Shèn de "Shuōwén Jiězì".',
          vi: 'Cuốn tự thư đầu tiên phân tích cấu tạo chữ và xếp theo bộ thủ là "Thuyết Văn Giải Tự" của Hứa Thận (Đông Hán).',
        },
      ],
      comparison: {
        leftTitle: { zh: '错字 vs 别字', pinyin: 'Cuòzì vs Biézì', vi: 'Chữ sai nét vs Chữ nhầm' },
        rightTitle: { zh: '异体字 vs 异形词', pinyin: 'Yìtǐzì vs Yìxíngcí', vi: 'Dị thể tự vs Dị hình từ' },
        rows: [
          [
            { zh: '错字：增减笔画不成字', pinyin: 'Bù chéngzì', vi: 'Thác tự: viết sai nét không thành chữ' },
            { zh: '异体字：音义同形体异的单个字（泪/淚）', pinyin: 'Dāngè zì', vi: 'Dị thể tự: 2 dạng của 1 chữ đơn (泪/淚)' },
          ],
          [
            { zh: '别字：用错另一个合法字（欢渡春节）', pinyin: 'Yòngcuò zì', vi: 'Biệt tự: viết nhầm chữ khác (欢渡)' },
            { zh: '异形词：同一个词的两种写法（笔画/笔划）', pinyin: 'Tóng yī cí', vi: 'Dị hình từ: 2 cách viết của 1 từ' },
          ],
        ],
      },
    },
  ],
  mindmap: {
    id: 'ch3-root',
    label: { zh: '第三章：文字', pinyin: 'Dì sān zhāng: Wénzì', vi: 'Chương 3: Văn tự' },
    detail: {
      zh: '核心考点：字体演变（隶书分水岭）、六书造字法辨析、七大笔顺规则及易错字笔顺、“四定”标准化。',
      pinyin: 'Héxīn kǎodiǎn: zìtǐ yǎnbiàn, liùshū, bǐshùn guīzé, "sìdìng".',
      vi: 'Trọng tâm thi: Diễn biến thể chữ (Lệ thư là ranh giới), Lục thư, 7 quy tắc bút thuận & chữ dễ sai, Chuẩn hóa "Tứ định".',
    },
    children: [
      {
        id: 'ch3-m1',
        label: { zh: '字体演变（甲→金→篆→隶→楷）', pinyin: 'Zìtǐ yǎnbiàn', vi: 'Diễn biến thể chữ' },
        detail: {
          zh: '最早成体系文字：甲骨文；秦始皇统一文字：小篆；古今汉字分水岭：隶书（打破象形传统）。',
          pinyin: 'Jiǎgǔwén → Jīnwén → Xiǎozhuàn → Lìshū (fēnshuǐlǐng) → Kǎishū.',
          vi: 'Sớm nhất: Giáp cốt văn; Tần thống nhất: Tiểu triện; Ranh giới cổ-kim: Lệ thư.',
        },
        children: [
          {
            id: 'ch3-m1-1',
            label: { zh: '甲骨文(最早) · 小篆(秦统一) · 隶书(分水岭)', pinyin: 'Jiǎgǔwén · Xiǎozhuàn · Lìshū', vi: 'Giáp cốt (sớm nhất) · Tiểu triện (Tần) · Lệ thư (ranh giới)' },
            detail: {
              zh: '甲骨文是最早成体系文字；秦统一推行小篆；隶书打破象形传统，是古今汉字分水岭。',
              pinyin: 'Jiǎgǔwén, Xiǎozhuàn, Lìshū.',
              vi: 'Giáp cốt sớm nhất; Tần thống nhất Tiểu triện; Lệ thư là ranh giới cổ-kim.',
            },
          },
          {
            id: 'ch3-m1-2',
            label: { zh: '楷书(现代印刷) · 行书 · 草书 · 《说文解字》', pinyin: 'Kǎishū · Xíngshū · Cǎoshū', vi: 'Khải thư (in ấn) · Hành thư · Thảo thư' },
            detail: {
              zh: '现代印刷最常见字体是楷书；第一部按偏旁部首编排的字书是东汉许慎《说文解字》。',
              pinyin: 'Yìnshuā chángjiàn Kǎishū; Dōng Hàn Xǔ Shèn "Shuōwén Jiězì".',
              vi: 'Chữ in phổ biến: Khải thư; Tự thư đầu tiên xếp theo bộ thủ: Thuyết Văn Giải Tự (Hứa Thận).',
            },
          },
        ],
      },
      {
        id: 'ch3-m2',
        label: { zh: '六书（4造字 + 2用字）', pinyin: 'Liùshū', vi: 'Lục thư (4 tạo + 2 dùng)' },
        detail: {
          zh: '造字法：象形、指事、会意、形声（现代汉字占绝对多数）；用字法：转注、假借。',
          pinyin: 'Zàozìfǎ: xiàngxíng, zhǐshì, huìyì, xíngshēng; yòngzìfǎ: zhuǎnzhù, jiǎjiè.',
          vi: 'Tạo chữ: Tượng hình, Chỉ sự, Hội ý, Hình thanh; Dùng chữ: Chuyển chú, Giả tá.',
        },
        children: [
          {
            id: 'ch3-m2-1',
            label: { zh: '象形(日/禾/衣/果) · 指事(上/刃/亦)', pinyin: 'Xiàngxíng · Zhǐshì', vi: 'Tượng hình (日/禾/果) · Chỉ sự (上/刃/亦)' },
            detail: {
              zh: '象形描画实物形状；指事用抽象符号或在象形字上加指示符号。',
              pinyin: 'Xiàngxíng miáohuà xíngzhuàng; zhǐshì yòng chōuxiàng fúhào.',
              vi: 'Tượng hình vẽ hình dáng; Chỉ sự dùng ký hiệu trừu tượng.',
            },
          },
          {
            id: 'ch3-m2-2',
            label: { zh: '会意(尘/林/众/灭/戒) · 形声(江/松/清)', pinyin: 'Huìyì · Xíngshēng', vi: 'Hội ý (尘/林/众/灭) · Hình thanh (江/松/清)' },
            detail: {
              zh: '会意合并部件表新义（“莫、明、信”均为会意字）；形声由形旁（表义）+ 声旁（表音）组成，占现代汉字绝大多数。',
              pinyin: 'Huìyì hébìng biǎo xīnyì; xíngshēng = xíngpáng + shēngpáng.',
              vi: 'Hội ý ghép thành tố ra nghĩa mới; Hình thanh = bộ hình + bộ thanh.',
            },
          },
          {
            id: 'ch3-m2-3',
            label: { zh: '转注 · 假借（2种用字法）', pinyin: 'Zhuǎnzhù · Jiǎjiè', vi: 'Chuyển chú · Giả tá (2 phép dùng chữ)' },
            detail: {
              zh: '转注（如“老/考”互训）；假借（只借用已有字的读音来记录同音词，不另造新字）。',
              pinyin: 'Zhuǎnzhù (lǎo/kǎo); jiǎjiè (lìyòng yǐyǒu zì dúyīn).',
              vi: 'Chuyển chú (老/考); Giả tá (mượn âm chữ có sẵn để ghi từ đồng âm).',
            },
          },
        ],
      },
      {
        id: 'ch3-m3',
        label: { zh: '结构单位与笔顺规则', pinyin: 'Jiégòu yǔ bǐshùn', vi: 'Đơn vị cấu trúc & Bút thuận' },
        detail: {
          zh: '最小单位：笔画。记住“先外后内”（问），仅 辶/廴 才是先内后外（这、延）！',
          pinyin: 'Zuìxiǎo dānwèi: bǐhuà. Jìzhù "xiān wài hòu nèi".',
          vi: 'Đơn vị nhỏ nhất: nét. Quy tắc chung là Ngoài trước Trong sau (trừ 辶/廴).',
        },
        children: [
          {
            id: 'ch3-m3-0',
            label: { zh: '笔画(最小) → 部件 → 偏旁 → 部首', pinyin: 'Bǐhuà → Bùjiàn → Piānpáng → Bùshǒu', vi: 'Nét (nhỏ nhất) → Bộ kiện → Thiên bàng → Bộ thủ' },
            detail: {
              zh: '笔画组合方式：相离(二)、相接(人)、相交(十)；结构模式：左右、上下、包围、品字形。',
              pinyin: 'Xiānglí, xiāngjiē, xiāngjiāo.',
              vi: 'Kết hợp nét: Tách rời, Tiếp xúc, Giao nhau; Cấu trúc: Trái-phải, Trên-dưới, Bao quanh.',
            },
          },
          {
            id: 'ch3-m3-1',
            label: { zh: '7大基本笔顺规则', pinyin: 'Qī dà jīběn bǐshùn', vi: '7 Quy tắc bút thuận cơ bản' },
            detail: {
              zh: '先横后竖(十)、先撇后捺(人)、从上到下(三)、从左到右(林)、先外后内(问)、先里头后封口(国)、先中间后两边(水/小)。',
              pinyin: 'Héng-shù, piě-nà, shàng-xià, zuǒ-yòu, wài-nèi, lǐ-fēngkǒu, zhōng-liǎngbiān.',
              vi: 'Ngang-sổ, Phẩy-mác, Trên-dưới, Trái-phải, Ngoài-trong, Vào-đóng, Giữa-hai bên.',
            },
          },
          {
            id: 'ch3-m3-2',
            label: { zh: '高频易错字：乃(2) · 凹(5) · 象(11) · 火 · 方 · 门', pinyin: 'Gāopín yìcuòzì', vi: 'Chữ dễ sai: 乃(2) · 凹(5) · 象(11) · 火 · 方 · 门' },
            detail: {
              zh: '乃：横折折折钩→撇；火：点→短撇→长撇→捺；方：点→横→横折钩→撇；门：点→竖→横折钩。',
              pinyin: 'Nǎi (2), āo (5), xiàng (11).',
              vi: '乃 (nét 1: 横折折折钩); 火 (点-撇-撇-捺); 方 (点-横-横折钩-撇); 门 (点-竖-横折钩).',
            },
          },
        ],
      },
      {
        id: 'ch3-m4',
        label: { zh: '汉字整理与标准化“四定”', pinyin: 'Zhěnglǐ yǔ "sìdìng"', vi: 'Chỉnh lý & Chuẩn hóa "Tứ định"' },
        detail: {
          zh: '整理：简化笔画、精简字数、整理字形；标准化：定量、定形、定音、定序。',
          pinyin: 'Zhěnglǐ (bǐhuà, zìshù, zìxíng); sìdìng (liàng, xíng, yīn, xù).',
          vi: 'Chỉnh lý (nét, số chữ, hình chữ); Chuẩn hóa Tứ định.',
        },
        children: [
          {
            id: 'ch3-m4-0',
            label: { zh: '整理三内容：简化笔画 · 精简字数 · 整理字形', pinyin: 'Zhěnglǐ sān nèiróng', vi: 'Chỉnh lý 3 mặt: Giản nét · Giảm chữ · Sửa hình' },
            detail: {
              zh: '精简字数途径：整理异体字、更改地名生僻字、统一计量单位用字（注意：整理异形词属“定形”）。',
              pinyin: 'Jīngjiǎn zìshù tújìng.',
              vi: 'Tinh giản số chữ: bỏ dị thể tự, đổi chữ hiếm địa danh, thống nhất đơn vị đo.',
            },
          },
          {
            id: 'ch3-m4-1',
            label: { zh: '定量(3500字) · 定形(异体字/异形词)', pinyin: 'Dìngliàng · Dìngxíng', vi: 'Định lượng (3500 chữ) · Định hình' },
            detail: {
              zh: '《现代汉语常用字表》收常用字2500+次常用字1000=3500字；定形整理异体字(泪/淚)和异形词(笔画/笔划)。',
              pinyin: 'Chángyòngzì 3500; zhěnglǐ yìtǐzì hé yìxíngcí.',
              vi: '3500 chữ thông dụng; chỉnh lý dị thể tự và dị hình từ.',
            },
          },
          {
            id: 'ch3-m4-2',
            label: { zh: '定音(北京语音) · 定序(形序/音序)', pinyin: 'Dìngyīn · Dìngxù', vi: 'Định âm (Bắc Kinh) · Định tự (Hình/Âm)' },
            detail: {
              zh: '形序法：部首法、笔画法、号码法；音序法：按汉语拼音字母顺序。',
              pinyin: 'Xíngxùfǎ (bùshǒu, bǐhuà, hàomǎ); yīnxùfǎ (pīnyīn).',
              vi: 'Hình tự pháp (bộ thủ, nét, mã số); Âm tự pháp (Pinyin).',
            },
          },
        ],
      },
    ],
  },
};

export const CH4_THEORY: ChapterTheory = {
  chapter: 4,
  title: {
    zh: '第四章：词 汇',
    pinyin: 'Dì sì zhāng: Cíhuì',
    vi: 'Chương 4: Từ vựng (Trọng tâm nặng)',
  },
  subtitle: {
    zh: '语素与词、词的构造、词义分解聚合、词汇构成与熟语',
    pinyin: 'Yǔsù yǔ cí, cí de gòuzào, cíyì fēnjiě jùhé, cíhuì gòuchéng yǔ shúyǔ',
    vi: 'Hình vị & Từ, Cấu tạo từ, Ngữ nghĩa, Thành phần từ vựng & Thục ngữ',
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
    {
      id: 'ch4-s1',
      title: {
        zh: '4.1 语素、词与词的构造',
        pinyin: '4.1 Yǔsù, cí yǔ cí de gòuzào',
        vi: '4.1 Hình vị, Từ và Cấu tạo từ',
      },
      summary: {
        zh: '语素是语言中最小的音义结合体；词是能独立运用的最小的语言单位。词按构词方式分为单纯词和合成词两大类。',
        pinyin: 'Yǔsù shì yǔyán zhōng zuìxiǎo de yīn yì jiéhétǐ; cí shì néng dúlì yùnyòng de zuìxiǎo de yǔyán dānwèi.',
        vi: 'Hình vị là thể kết hợp âm-nghĩa nhỏ nhất; Từ là đơn vị ngôn ngữ nhỏ nhất dùng độc lập được. Chia thành Từ đơn thuần & Từ hợp thành.',
      },
      points: [
        {
          zh: '单纯词（由一个语素构成）：① 单音节单纯词（人、水）；② 联绵词（双声如伶俐/吩咐/尴尬/忐忑；叠韵如徘徊/从容；非双声叠韵如蝴蝶）；③ 叠音词（猩猩、往往 — 注意：“弟弟、常常”是重叠式合成词！）；④ 音译外来词（咖啡、骆驼）。',
          pinyin: 'Dānchúncí: dānyīnjié, liánmiáncí, diéyīncí, yīnyì wàiláicí.',
          vi: 'Từ đơn thuần (1 hình vị): đơn âm, từ liên miên (song thanh/điệp vận), từ láy âm (猩猩, 往往 — lưu ý 弟弟/常常 là từ ghép trùng điệp!), từ phiên âm.',
        },
        {
          zh: '合成词（由两个以上语素构成）五种复合式：① 联合式（和平、朋友、买卖）；② 偏正式（象牙、电车、烧饼、笔直）；③ 补充式（推翻、改进、摧毁、打倒、提高）；④ 动宾式（司机、出席）；⑤ 主谓式（地震、口吃、年轻）。另有附加式（词根+词缀，如：老师、老虎、瓜子、乱糟糟）。',
          pinyin: 'Héchéngcí wǔ zhǒng fùhéshì: liánhé, piānzhèng, bǔchōng, dòngbīn, zhǔwèi; lìng yǒu fùjiāshì.',
          vi: 'Từ hợp thành: 5 kiểu ghép (Liên hợp, Thiên chính, Bổ sung, Động tân, Chủ vị) + kiểu Phụ gia (gốc từ + phụ tố: 老/子/头).',
        },
      ],
      examTrap: {
        zh: '极易混淆：① “老人、老树”中的“老”是词根（实义），不是词缀；而“老师、老虎、老鼠、老兄”中的“老”才是前缀！② “弟弟、常常”是合成词；“猩猩、往往”才是叠音式单纯词！③ “登陆”不是离合词（洗澡、睡觉、散步是离合词）。',
        pinyin: 'Jíyì hùnxiáo: "Lǎorén" de lǎo shì cígēn; "lǎoshī, lǎohǔ" de lǎo shì qiánzhuì! "Dēnglù" bù shì líhécí.',
        vi: 'Bẫy cực hay ra: "老" trong 老人 là gốc từ, trong 老师/老虎 là tiền tố! 弟弟/常常 là từ hợp thành; 猩猩/往往 là từ đơn thuần! 登陆 không phải từ ly hợp.',
      },
      comparison: {
        leftTitle: { zh: '单纯词（1个语素）', pinyin: 'Dānchúncí', vi: 'Từ đơn thuần (1 hình vị)' },
        rightTitle: { zh: '合成词（≥2个语素）', pinyin: 'Héchéngcí', vi: 'Từ hợp thành (≥2 hình vị)' },
        rows: [
          [
            { zh: '联绵词：伶俐、尴尬、徘徊、蝴蝶', pinyin: 'Liánmiáncí', vi: 'Từ liên miên (không tách nghĩa được)' },
            { zh: '复合式5类：联合·偏正·补充·动宾·主谓', pinyin: 'Fùhéshì 5 lèi', vi: '5 kiểu ghép: Liên hợp, Thiên chính, Bổ sung, Động tân, Chủ vị' },
          ],
          [
            { zh: '叠音词：猩猩、往往', pinyin: 'Diéyīncí', vi: 'Láy âm đơn thuần: 猩猩, 往往' },
            { zh: '重叠式合成词：弟弟、常常', pinyin: 'Chóngdiéshì', vi: 'Trùng điệp hợp thành: 弟弟, 常常' },
          ],
          [
            { zh: '音译外来词：休克、咖啡、骆驼', pinyin: 'Yīnyìcí', vi: 'Phiên âm: 休克, 咖啡, 骆驼' },
            { zh: '附加式：老师(前缀)、瓜子(后缀)、乱糟糟', pinyin: 'Fùjiāshì', vi: 'Phụ gia: 老师, 瓜子, 乱糟糟' },
          ],
        ],
      },
    },
    {
      id: 'ch4-s2',
      title: {
        zh: '4.2 词义的性质、构成与聚合',
        pinyin: '4.2 Cíyì de xìngzhì, gòuchéng yǔ jùhé',
        vi: '4.2 Tính chất, Cấu thành và Tập hợp Nghĩa của từ',
      },
      summary: {
        zh: '词义具有概括性、模糊性、民族性。词义由理性义（概念义）和色彩义（感情色彩、语体色彩、形象色彩）构成。',
        pinyin: 'Cíyì jùyǒu gàikuòxìng, móhuxìng, mínzúxìng; yóu lǐxìngyì hé sècǎiyì gòuchéng.',
        vi: 'Nghĩa từ có tính khái quát, tính mơ hồ, tính dân tộc; gồm Nghĩa lý tính và Nghĩa sắc thái (tình cảm, ngữ thể, hình tượng).',
      },
      points: [
        {
          zh: '本义 vs 基本义：本义是文献记载最早的意义；基本义是现代最常用最主要的意义（基本义比本义更常用，两者不一定一致）。',
          pinyin: 'Běnyì vs Jīběnyì: Jīběnyì shì xiàndài zuì chángyòng de yìyì.',
          vi: 'Nghĩa gốc (cổ nhất) vs Nghĩa cơ bản (dùng phổ biến nhất hiện nay).',
        },
        {
          zh: '同音词 vs 多义词：同音词语音相同而意义毫无联系；多义词是一个词有几个互有联系的义项（现代汉语多义词占多数）。',
          pinyin: 'Tóngyīncí vs Duōyìcí.',
          vi: 'Từ đồng âm (nghĩa không liên hệ) vs Từ đa nghĩa (các nghĩa có liên hệ).',
        },
        {
          zh: '同义词辨析重点：“团结”与“勾结”差别在感情色彩不同；“纸”与“纸张”是词性/集体与个体；绝对反义词（如：完整—残缺，非A即B）vs 相对反义词（快乐—忧愁）。',
          pinyin: 'Tóngyìcí yǔ fǎnyìcí biànxī.',
          vi: 'Phân biệt đồng nghĩa (sắc thái tình cảm, ngữ thể, phạm vi); Trái nghĩa tuyệt đối (完整—残缺) vs tương đối.',
        },
      ],
    },
    {
      id: 'ch4-s3',
      title: {
        zh: '4.3 词汇的构成与熟语',
        pinyin: '4.3 Cíhuì de gòuchéng yǔ shúyǔ',
        vi: '4.3 Cấu thành từ vựng và Thục ngữ',
      },
      summary: {
        zh: '现代汉语词汇由基本词汇（稳固性、全民常用性、能产性）和一般词汇（古语词、方言词、外来词、行业词、隐语等）构成。',
        pinyin: 'Cíhuì yóu jīběn cíhuì hé yībān cíhuì gòuchéng.',
        vi: 'Từ vựng gồm Từ vựng cơ bản (vững chắc nhất) và Từ vựng thông thường (từ cổ, phương ngôn, ngoại lai, ngành nghề, ẩn ngữ).',
      },
      points: [
        {
          zh: '外来词五大类型：音译词（休克）、音译兼意义（可口可乐）、音译加意义（啤酒）、字母词（CT）、借形词（日本汉字词）。注意：“计算机”是自造意译词，不是音译外来词！',
          pinyin: 'Wàiláicí wǔ dà lèixíng.',
          vi: '5 loại từ ngoại lai: Phiên âm, Phiên âm kiêm nghĩa, Phiên âm + nghĩa (啤酒), Từ chữ cái, Mượn hình. Lưu ý: 计算机 không phải từ ngoại lai phiên âm.',
        },
        {
          zh: '熟语四大类：成语（四字为主，书面语，如“青出于蓝”为主谓结构）、惯用语（三字口语为主，如“走后门、碰钉子、背黑锅”）、歇后语（近似谜面+谜底，中间有间歇）、谚语。',
          pinyin: 'Shúyǔ sì dà lèi: chéngyǔ, guànyòngyǔ, xiēhòuyǔ, yànyǔ.',
          vi: '4 loại Thục ngữ: Thành ngữ (4 chữ), Quán dụng ngữ (3 chữ khẩu ngữ: 走后门, 碰钉子, 背黑锅), Yết hậu ngữ (2 vế đố-đáp), Ngạn ngữ.',
        },
      ],
    },
  ],
  mindmap: {
    id: 'ch4-root',
    label: { zh: '第四章：词汇（重点）', pinyin: 'Dì sì zhāng: Cíhuì', vi: 'Chương 4: Từ vựng (Trọng tâm)' },
    detail: {
      zh: '期末复习重中之重！重点：语素与词、单纯词vs合成词6种结构、词义构成与辨析、词汇来源及四大熟语。',
      pinyin: 'Qīmò fùxí zhòng zhōng zhī zhòng!',
      vi: 'Trọng tâm lớn nhất: Hình vị & Từ, Từ đơn thuần vs Từ hợp thành, Nghĩa từ, Thành phần từ vựng & 4 loại Thục ngữ.',
    },
    children: [
      {
        id: 'ch4-m1',
        label: { zh: '语素·词·词的构造', pinyin: 'Yǔsù · cí · gòuzào', vi: 'Hình vị · Từ · Cấu tạo từ' },
        detail: {
          zh: '语素 = 最小音义结合体；词 = 最小能独立运用的语言单位；现代汉语以双音节词为主。',
          pinyin: 'Yǔsù (gòucí) vs Cí (zàojù); shuāngyīnjiécí zhànyōu.',
          vi: 'Hình vị (đơn vị tạo từ) vs Từ (nhỏ nhất dùng độc lập); Từ song âm chiếm ưu thế.',
        },
        children: [
          {
            id: 'ch4-m1-1',
            label: { zh: '单纯词（1语素）：联绵·叠音(猩猩)·音译(骆驼)', pinyin: 'Dānchúncí', vi: 'Từ đơn thuần (1 hình vị): Liên miên · Láy âm · Phiên âm' },
            detail: {
              zh: '易错陷阱：“猩猩、往往”是叠音式单纯词；“弟弟、常常”是重叠式合成词！双声联绵词：伶俐/吩咐/尴尬/忐忑。',
              pinyin: 'Xīngxing/wǎngwǎng (dānchúncí) vs dìdi/chángcháng (héchéngcí).',
              vi: 'Bẫy: 猩猩, 往往 là từ đơn thuần láy âm; 弟弟, 常常 là từ hợp thành!',
            },
          },
          {
            id: 'ch4-m1-2',
            label: { zh: '复合合成词5式：联合·偏正·补充·动宾·主谓', pinyin: 'Fùhé héchéngcí wǔ shì', vi: 'Từ ghép 5 kiểu: Liên hợp·Thiên chính·Bổ sung·Động tân·Chủ vị' },
            detail: {
              zh: '偏正(象牙/笔直)；补充(推翻/改进/摧毁)；动宾(司机/出席)；主谓(地震/年轻/口吃)。注意“登陆”不是离合词！',
              pinyin: 'Piānzhèng, bǔchōng, dòngbīn, zhǔwèi.',
              vi: 'Thiên chính (象牙), Bổ sung (推翻), Động tân (司机), Chủ vị (地震). 登陆 không phải từ ly hợp.',
            },
          },
          {
            id: 'ch4-m1-3',
            label: { zh: '附加式(老师/瓜子) · 离合词(洗澡/散步)', pinyin: 'Fùjiāshì · Líhécí', vi: 'Phụ gia (老师/瓜子) · Từ ly hợp (洗澡/散步)' },
            detail: {
              zh: '陷阱：“老师/老虎”的“老”是前缀，“老人”的“老”是词根！离合词中间可插“了/过”，不能直接带宾语，“登陆”不是离合词。',
              pinyin: 'Lǎoshī (qiánzhuì) vs lǎorén (cígēn); líhécí bù dài bīnyǔ.',
              vi: '老 trong 老师 là tiền tố, trong 老人 là gốc từ! Từ ly hợp không mang tân ngữ trực tiếp.',
            },
          },
        ],
      },
      {
        id: 'ch4-m2',
        label: { zh: '词义系统（性质·构成·聚合）', pinyin: 'Cíyì xìtǒng', vi: 'Hệ thống Nghĩa của từ' },
        detail: {
          zh: '词义三性质与构成，以及词义的分解与聚合关系。',
          pinyin: 'Cíyì xìngzhì, gòuchéng yǔ jùhé.',
          vi: 'Tính chất, cấu thành và tập hợp nghĩa của từ.',
        },
        children: [
          {
            id: 'ch4-m2-0',
            label: { zh: '三性质(概括/模糊/民族) · 理性义+色彩义', pinyin: 'Sān xìngzhì · Lǐxìngyì+Sècǎiyì', vi: '3 Tính chất · Nghĩa lý tính + Sắc thái' },
            detail: {
              zh: '色彩义分：感情色彩(团结/勾结)、语体色彩(母亲/妈妈)、形象色彩(雪白)。',
              pinyin: 'Gǎnqíng, yǔtǐ, xíngxiàng sècǎi.',
              vi: 'Sắc thái gồm: tình cảm, ngữ thể, hình tượng.',
            },
          },
          {
            id: 'ch4-m2-1',
            label: { zh: '本义 vs 基本义(最常用) · 同音词 vs 多义词', pinyin: 'Běnyì vs Jīběnyì', vi: 'Nghĩa gốc vs Nghĩa cơ bản · Đồng âm vs Đa nghĩa' },
            detail: {
              zh: '现代最常用的是“基本义”（不是引申义）；同音词语音同但意义毫无联系；多义词占多数（“好坏”hǎo vs “喜好”hào 是同形异音，不是多义词）。',
              pinyin: 'Jīběnyì zuì chángyòng; duōyìcí zhàn duōshù.',
              vi: 'Dùng phổ biến nhất hiện nay là Nghĩa cơ bản (基本义); Từ đa nghĩa chiếm đa số.',
            },
          },
          {
            id: 'ch4-m2-2',
            label: { zh: '同义词(“团结”vs“勾结”) · 绝对反义词(完整—残缺)', pinyin: 'Tóngyìcí yǔ fǎnyìcí', vi: 'Đồng nghĩa (Sắc thái) · Trái nghĩa tuyệt đối (完整—残缺)' },
            detail: {
              zh: '“团结”与“勾结”差别在感情色彩；“纸”与“纸张”词性/个体与集合不同；“教师—学生”属关系语义场。',
              pinyin: 'Tuánjié vs gōujié: gǎnqíng sècǎi bùtóng.',
              vi: '团结 vs 勾结 khác sắc thái tình cảm; 完整—残缺 là trái nghĩa tuyệt đối.',
            },
          },
        ],
      },
      {
        id: 'ch4-m3',
        label: { zh: '词汇构成与外来词', pinyin: 'Cíhuì gòuchéng yǔ wàiláicí', vi: 'Thành phần từ vựng & Ngoại lai' },
        detail: {
          zh: '基本词汇（最稳固、全民常用、能产）；一般词汇（古语词、方言词、外来词、行业词、隐语）。',
          pinyin: 'Jīběn cíhuì zuì wěngù; yībān cíhuì hán gǔyǔ, fāngyán, wàilái, hángyè, yǐnyǔ.',
          vi: 'Từ vựng cơ bản vững chắc nhất; Từ vựng thông thường gồm 5 nguồn.',
        },
        children: [
          {
            id: 'ch4-m3-0',
            label: { zh: '基本词汇(稳固/常用/能产) · 一般词汇(5来源)', pinyin: 'Jīběn cíhuì · Yībān cíhuì', vi: 'Từ vựng cơ bản · Từ vựng thông thường (5 nguồn)' },
            detail: {
              zh: '基本词汇最稳固；一般词汇含：古语词(历史词+文言词)、方言词、外来词、行业词、隐语。',
              pinyin: 'Jīběn cíhuì zuì wěngù; yībān cíhuì 5 lèi.',
              vi: 'Từ vựng cơ bản vững chắc nhất; Thông thường gồm 5 nguồn.',
            },
          },
          {
            id: 'ch4-m3-1',
            label: { zh: '外来词5类：休克(音译) · 啤酒(音译+意) · 计算机(非外来)', pinyin: 'Wàiláicí wǔ lèi', vi: '5 loại Ngoại lai: 休克 (phiên âm) · 啤酒 (+nghĩa)' },
            detail: {
              zh: '音译(休克)、音译兼意义(可口可乐)、音译加意义(啤酒)、字母词(CT)、借形词。注意：“计算机”是汉语自造词！',
              pinyin: 'Xiūkè (yīnyì), píjiǔ (yīnyì jiā yìyì), jìsuànjī (zìzào).',
              vi: 'Lưu ý: 计算机 là từ tiếng Hán tự tạo, không phải từ ngoại lai phiên âm.',
            },
          },
        ],
      },
      {
        id: 'ch4-m4',
        label: { zh: '四大熟语与词汇规范', pinyin: 'Sì dà shúyǔ yǔ guīfàn', vi: '4 loại Thục ngữ & Quy phạm' },
        detail: {
          zh: '熟语包括成语、惯用语、歇后语、谚语；词汇规范三原则：必要性、普遍性、明确性。',
          pinyin: 'Chéngyǔ, guànyòngyǔ, xiēhòuyǔ, yànyǔ.',
          vi: 'Thục ngữ gồm 4 loại; Quy phạm từ vựng có 3 nguyên tắc.',
        },
        children: [
          {
            id: 'ch4-m4-1',
            label: { zh: '成语(4字书面) · 惯用语(3字口语)', pinyin: 'Chéngyǔ · Guànyòngyǔ', vi: 'Thành ngữ (4 chữ) · Quán dụng ngữ (3 chữ)' },
            detail: {
              zh: '成语如“青出于蓝”(主谓结构)；惯用语如“走后门、碰钉子、背黑锅”(三字动宾口语)。',
              pinyin: 'Chéngyǔ (qīng chū yú lán); guànyòngyǔ (zǒu hòumén).',
              vi: 'Thành ngữ (青出于蓝); Quán dụng ngữ (走后门, 碰钉子, 背黑锅).',
            },
          },
          {
            id: 'ch4-m4-2',
            label: { zh: '歇后语(谜面+底) · 谚语 · 规范三原则', pinyin: 'Xiēhòuyǔ · Yànyǔ · Guīfàn', vi: 'Yết hậu ngữ · Ngạn ngữ · 3 Nguyên tắc' },
            detail: {
              zh: '歇后语中间有间歇；词汇规范三原则：必要性、普遍性、明确性（避免滥用简称和生造新词）。',
              pinyin: 'Bìyàoxìng, pǔbiànxìng, míngquèxìng.',
              vi: 'Yết hậu ngữ có chỗ ngắt; Quy phạm: Cần thiết, Phổ biến, Rõ ràng.',
            },
          },
        ],
      },
    ],
  },
};
