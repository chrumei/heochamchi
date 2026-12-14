import { ChapterTheory } from '../types/study';

export const CH2_THEORY: ChapterTheory = {
  chapter: 2,
  title: {
    zh: '第二章：语 音',
    pinyin: 'Dì èr zhāng: Yǔyīn',
    vi: 'Chương 2: Ngữ âm (Trọng tâm nặng · P.19–61)',
  },
  subtitle: {
    zh: '2.1 语音概述 · 2.2 普通话语音系统（声韵调与音节） · 2.3 音变 · 2.4 语调',
    pinyin: '2.1 Yǔyīn gàishù · 2.2 Pǔtōnghuà yǔyīn xìtǒng · 2.3 Yīnbiàn · 2.4 Yǔdiào',
    vi: 'Sắp xếp chuẩn 100% theo Mục lục sách (2.1–2.4) để tra soát từng mục và số trang',
  },
  weightTag: '重点章节',
  colorScheme: {
    bg: '#FFF1F2',
    border: '#FECDD3',
    accent: '#E11D48',
    badgeBg: '#FFE4E6',
    badgeText: '#BE123C',
  },
  sections: [
    // =========================================================================
    // 2.1 语音概述 (P.19–28)
    // =========================================================================
    {
      id: 'ch2-s1',
      pageTag: 'P.19–28',
      title: {
        zh: '2.1 语音概述',
        pinyin: '2.1 Yǔyīn gàishù',
        vi: '2.1 Khái quát về Ngữ âm (P.19–28)',
      },
      summary: {
        zh: '语音是人的发音器官发出的具有一定意义的社会现象。包含 2.1.1 什么是语音、2.1.2 语音的性质（物理/生理/社会[本质]）、2.1.3 语音单位（音素/音节/音位）、2.1.4 国际音标（IPA）。',
        pinyin: 'Yǔyīn jùyǒu wùlǐ, shēnglǐ, shèhuì (běnzhì) sān shǔxìng; dānwèi hán yīnsù, yīnjié, yīnwèi; yǐ IPA jìyīn.',
        vi: 'Gồm đủ 4 mục sách: 2.1.1 Khái niệm ngữ âm, 2.1.2 3 thuộc tính (Xã hội là bản chất), 2.1.3 Đơn vị (Âm tố/Âm tiết/Âm vị), 2.1.4 Phiên âm quốc tế IPA.',
        hybrid: 'Đủ 4 mục sách (P.19–28): 2.1.1 什么是语音 · 2.1.2 三性质 (社会=本质★) · 2.1.3 音素/音节/音位 · 2.1.4 国际音标.',
      },
      points: [
        {
          zh: '2.1.1–2.1.2 语音必备两条件：“人的发音器官”与“具有一定意义”。社会属性是本质属性；物理四要素（音高/音强/音长/音色）；发音器官分肺部、声带、共鸣器官（咽腔/口腔/鼻腔），耳朵是听觉器官。',
          pinyin: 'Shèhuì shǔxìng shì běnzhì; wùlǐ sì yàosù; ěrduo bú shì fāyīn qìguān.',
          vi: '2.1.1–2.1.2 Điều kiện: cơ quan phát âm + có nghĩa. Thuộc tính xã hội là bản chất; 4 yếu tố vật lý; 3 phần cơ quan phát âm (tai là cơ quan thính giác!).',
        },
        {
          zh: '2.1.3 音素（按音色划分最小单位，[ ]，分元音/辅音） vs 音位（按辨义功能划分最小单位，/ /，社会属性；普通话有 6 个元音音位、22 个辅音音位）。',
          pinyin: 'Yīnsù (wùlǐ yīnsè) vs Yīnwèi (biànyì gōngnéng): 6 yuányīn + 22 fǔyīn yīnwèi.',
          vi: '2.1.3 Âm tố [ ] (chia theo âm sắc) vs Âm vị / / (chức năng phân biệt nghĩa; gồm 6 nguyên âm vị & 22 phụ âm vị).',
        },
        {
          zh: '2.1.4 国际音标（IPA，1888年公布）：一符一音，写于方括号 [ ] 内（如 b[p]、p[pʰ]、zh[tʂ]、ch[tʂʰ]、j[tɕ]、q[tɕʰ]、x[ɕ]、ng[ŋ]）。',
          pinyin: 'IPA (1888): yī fú yī yīn, fàng zài [ ] nèi.',
          vi: '2.1.4 IPA (1888): 1 ký hiệu = 1 âm, đặt trong [ ].',
        },
      ],
      examTrap: {
        zh: '高频陷阱：① 耳朵不是发音器官，是听觉器官；② 咳嗽/打喷嚏/风声都不是语音；③ “大意”与“大衣”读音不同主要因音高（声调）不同，而音素不同的根本决定因素是音色；④ 拼音字母 i 表示 3 个音位：[i]、[ɿ]、[ʅ]。',
        pinyin: 'Ěrduo bú shì fāyīn qìguān; yīngāo juédìng shēngdiào; yīnsè qūbié yīnsù; zìmǔ i biǎoshì 3 gè yīnwèi.',
        vi: 'Bẫy thi: Tai ≠ cơ quan phát âm; Ho/ngáp/gió ≠ ngữ âm; 大意/大衣 khác âm do Cao độ (音高); Âm tố khác nhau do Âm sắc (音色); Chữ i đại diện 3 âm vị.',
        hybrid: 'Bẫy 2.1: Tai ≠ cơ quan phát âm ｜ Ho/gió ≠ ngữ âm ｜ 大意/大衣 khác do 音高 ｜ Âm tố khác do 音色 ｜ Chữ i = 3 âm vị [i]/[ɿ]/[ʅ].',
      },
      structured: {
        quickAnchor: {
          title: {
            zh: '2.1 语音概述 10秒速记',
            pinyin: '2.1 Sùjì kuàngjià',
            vi: 'Khung nhớ nhanh 2.1 (P.19–28)',
            hybrid: 'Khung nhớ nhanh 2.1 (4 tiểu mục sách):',
          },
          lines: [
            {
              label: { zh: '2.1.1–2 性质', pinyin: 'Xìngzhì', vi: '2.1.1–2 Thuộc tính', hybrid: '2.1.1–2 概念·性质' },
              formula: {
                zh: '语音=发音器官+意义 ｜ 物理(高/强/长/色) · 生理(肺/声带/共鸣) · 社会(本质★)',
                pinyin: 'Wùlǐ (4) · Shēnglǐ (3) · Shèhuì (běnzhì)',
                vi: 'Cơ quan phát âm + nghĩa ｜ Vật lý(Cao/Cường/Trường/Sắc) · Sinh lý(Phổi/Dây thanh/Cộng hưởng) · Xã hội(Bản chất★)',
                hybrid: 'Phát âm + nghĩa ｜ 物理(高/强/长/色) · 生理(肺/声带/共鸣) · 社会(本质★)',
              },
            },
            {
              label: { zh: '2.1.3 语音单位', pinyin: 'Yǔyīn dānwèi', vi: '2.1.3 Đơn vị', hybrid: '2.1.3 音素·音节·音位' },
              formula: {
                zh: '音素[ ](音色·元/辅) · 音节(最小自然听感) · 音位/ /(辨义：6元+22辅)',
                pinyin: 'Yīnsù · Yīnjié · Yīnwèi (6 yuán + 22 fǔ)',
                vi: 'Âm tố [ ] (âm sắc) · Âm tiết (tự nhiên) · Âm vị / / (phân biệt nghĩa: 6 nguyên + 22 phụ)',
                hybrid: '音素 [âm sắc: Nguyên/Phụ] · 音节 [tự nhiên] · 音位 [phân nghĩa: 6 nguyên + 22 phụ]',
              },
            },
            {
              label: { zh: '2.1.4 IPA', pinyin: 'Guójì yīnbiāo', vi: '2.1.4 IPA', hybrid: '2.1.4 国际音标' },
              formula: {
                zh: '1888年公布 · 一符一音 · b[p], p[pʰ], zh[tʂ], j[tɕ], ng[ŋ]',
                pinyin: '1888 IPA: b[p], p[pʰ], zh[tʂ], j[tɕ], ng[ŋ]',
                vi: 'Công bố 1888 · 1 ký hiệu = 1 âm · b[p], p[pʰ], zh[tʂ], j[tɕ], ng[ŋ]',
                hybrid: '1888 IPA · 1 ký hiệu = 1 âm · Chú ý bật hơi [ʰ] & ng[ŋ]',
              },
            },
          ],
        },
        blocks: [
          {
            id: 'ch2-2-1-1',
            code: '2.1.1–2.1.2',
            pageTag: 'P.19–23',
            title: { zh: '语音定义与三大属性', pinyin: 'Dìngyì yǔ sān dà shǔxìng', vi: 'Khái niệm & 3 thuộc tính của Ngữ âm', hybrid: '什么是语音 & 三大属性 (物理·生理·社会)' },
            badge: { zh: '3属性', vi: '3 thuộc tính' },
            definition: {
              zh: '语音是由人的发音器官发出来的具有一定意义的声音（风声、咳嗽声均不是语音）；社会属性是语音的本质属性',
              pinyin: 'Fāyīn qìguān + yìyì; shèhuì shǔxìng shì běnzhì.',
              vi: 'Âm thanh do cơ quan phát âm người phát ra và mang ý nghĩa; Thuộc tính xã hội là bản chất',
              hybrid: 'Điều kiện bắt buộc: 人的发音器官 + 具有一定意义 ｜ 本质属性 = 社会属性 ★.',
            },
            columns: 3,
            cards: [
              {
                id: 'ch2-2-1-1-c1',
                tag: '2.1.2.1',
                title: { zh: '物理属性（四要素）', pinyin: 'Wùlǐ shǔxìng', vi: 'Thuộc tính vật lý (4 yếu tố)', hybrid: '物理属性 (Cao · Cường · Trường · Sắc)' },
                core: {
                  zh: '音高(频率Hz→声调)；音强(振幅→轻重音)；音长(久暂→轻声)；音色(根本特点→区分音素)',
                  pinyin: 'Yīngāo, yīnqiáng, yīncháng, yīnsè.',
                  vi: 'Cao độ (tần số Hz → thanh điệu); Cường độ (trọng âm); Trường độ (độ dài); Âm sắc (phân biệt âm tố)',
                  hybrid: '音高 [tần số→thanh điệu] · 音强 [biên độ→trọng âm] · 音长 [độ dài] · 音色 [phân biệt âm tố]',
                },
                example: { zh: '大意 vs 大衣 → 音高不同；b vs p → 音色不同', pinyin: 'dàyì vs dàyī (yīngāo)', vi: '大意/大衣 khác do Cao độ; b/p khác do Âm sắc', hybrid: 'VD: 大意/大衣 [khác 音高] · Âm tố khác nhau [do 音色]' },
              },
              {
                id: 'ch2-2-1-1-c2',
                tag: '2.1.2.2',
                title: { zh: '生理属性（发音器官）', pinyin: 'Shēnglǐ shǔxìng', vi: 'Thuộc tính sinh lý', hybrid: '生理属性 (3 phần cơ quan phát âm)' },
                core: {
                  zh: '三大部分：① 肺部（动力）；② 声带（颤动发声）；③ 共鸣器官（咽腔、口腔、鼻腔）',
                  pinyin: 'Fèibù, shēngdài, gòngmíng qìguān (yān/kǒu/bíqiāng).',
                  vi: '3 phần: ① Phổi (nguồn hơi); ② Dây thanh; ③ Khoang cộng hưởng (hầu, miệng, mũi)',
                  hybrid: '① 肺部 (nguồn hơi) · ② 声带 (dây thanh) · ③ 共鸣器官 (咽腔/口腔/鼻腔)',
                },
                example: { zh: '陷阱：耳朵不是发音器官，是听觉器官！', pinyin: 'Ěrduo bú shì fāyīn qìguān.', vi: 'Bẫy: Tai KHÔNG phải cơ quan phát âm!', hybrid: 'Bẫy: 耳朵 = cơ quan thính giác (KHÔNG phải cơ quan phát âm!)' },
                tone: 'negative',
              },
              {
                id: 'ch2-2-1-1-c3',
                tag: '2.1.2.3',
                title: { zh: '社会属性（本质属性 ★）', pinyin: 'Shèhuì shǔxìng', vi: 'Thuộc tính xã hội (Bản chất ★)', hybrid: '社会属性 (Bản chất ★)' },
                core: {
                  zh: '① 音义结合由社会约定俗成；② 语音的系统性（如汉语送气/不送气辨义，英语不靠此辨义）',
                  pinyin: 'Yīn yì yuēdìng súchéng; yǔyīn xìtǒngxìng.',
                  vi: '① Âm-nghĩa do xã hội quy ước; ② Tính hệ thống riêng từng ngôn ngữ (bật hơi/không bật hơi)',
                  hybrid: '① Âm-nghĩa do xã hội quy ước · ② Tính hệ thống riêng (VD: bật hơi phân nghĩa)',
                },
                example: { zh: '如“书”汉语叫 shū，英语叫 book', pinyin: 'shū vs book.', vi: 'Cùng nghĩa "sách" nhưng âm mỗi xã hội khác nhau', hybrid: 'VD: 书 = shū / book ｜ 汉语 b vs p phân nghĩa, tiếng Anh không' },
                tone: 'positive',
              },
            ],
          },
          {
            id: 'ch2-2-1-2',
            code: '2.1.3',
            pageTag: 'P.23–27',
            title: { zh: '语音单位（音素 · 音节 · 音位）', pinyin: 'Yǔyīn dānwèi', vi: 'Đơn vị ngữ âm (Âm tố · Âm tiết · Âm vị)', hybrid: '语音单位 (音素 · 音节 · 音位)' },
            badge: { zh: '3单位', vi: '3 đơn vị' },
            columns: 2,
            cards: [
              {
                id: 'ch2-2-1-2-c1',
                tag: '2.1.3.1',
                title: { zh: '音素（元音 vs 辅音）', pinyin: 'Yīnsù (Yuányīn vs Fǔyīn)', vi: 'Âm tố (Nguyên âm vs Phụ âm)', hybrid: '音素 [ ]：元音 (không cản) vs 辅音 (bị cản)' },
                core: {
                  zh: '从音色划分的最小语音单位，用 [ ] 表示。根本区别：气流是否受到阻碍（元音不受阻、全浊；辅音受阻、多清音）',
                  pinyin: 'Gēnběn qūbié: qìliú shìfǒu shòuzǔ.',
                  vi: 'Nhỏ nhất chia theo âm sắc [ ]. Khác biệt gốc: luồng hơi có bị cản trở hay không',
                  hybrid: 'Nhỏ nhất theo âm sắc [ ] ｜ Khác biệt gốc: 气流是否受阻 (Nguyên âm không cản, Phụ âm bị cản)',
                },
                example: { zh: '你(nǐ)=2音素 · 寒(hán)=3音素 · 兄(xiōng)=4音素', pinyin: 'nǐ(2), hán(3), xiōng(4)', vi: '你(2 âm tố), 寒(3), 兄(4)', hybrid: 'VD: 你 nǐ [2 âm tố] · 寒 hán [3] · 兄 xiōng [4]' },
              },
              {
                id: 'ch2-2-1-2-c2',
                tag: '2.1.3.2–3',
                title: { zh: '音节 & 音位（6元音位 + 22辅音位）', pinyin: 'Yīnjié & Yīnwèi', vi: 'Âm tiết & Âm vị (6 nguyên + 22 phụ)', hybrid: '音节 & 音位 / / (6 nguyên + 22 phụ âm vị)' },
                core: {
                  zh: '音节=听感最小自然单位；音位=能区别意义的最小单位（/ /）。同音位可含多个音素变体',
                  pinyin: 'Yīnwèi néng qūbié yìyì; 6 yuányīn + 22 fǔyīn.',
                  vi: 'Âm tiết = đơn vị nghe nói tự nhiên nhỏ nhất; Âm vị = nhỏ nhất phân biệt nghĩa (/ /): 6 nguyên âm vị + 22 phụ âm vị',
                  hybrid: '音节 [tự nhiên] · 音位 / / [phân nghĩa: 6 nguyên âm vị + 22 phụ âm vị]',
                },
                example: {
                  zh: '/a/ 含 [a]/[ɑ]/[A]；拼音 i 对应 3 音位：[i]、[ɿ]、[ʅ]',
                  pinyin: '/a/: [a]/[ɑ]/[A]; i → [i], [ɿ], [ʅ]',
                  vi: '/a/ gồm [a]/[ɑ]/[A]; chữ i gồm 3 âm vị: [i], [ɿ], [ʅ]',
                  hybrid: 'VD: /a/ gộp [a]/[ɑ]/[A] ｜ chữ i biểu thị 3 âm vị [i]、[ɿ]、[ʅ]',
                },
                tone: 'accent',
              },
            ],
          },
          {
            id: 'ch2-2-1-3',
            code: '2.1.4',
            pageTag: 'P.27–28',
            title: { zh: '国际音标（IPA）与常见声韵对照', pinyin: 'Guójì yīnbiāo (IPA)', vi: 'Phiên âm Quốc tế IPA', hybrid: '国际音标 IPA (Ký hiệu hay thi)' },
            badge: { zh: '1888 IPA', vi: 'IPA chuẩn' },
            definition: {
              zh: '1888年国际语音协会公布，遵循“一个音素一个符号”，记音加方括号 [ ]；送气符号为右上角小 [ʰ]',
              pinyin: '1888 IPA, yī yīn yī fú, [ʰ] biǎoshì sòngqì.',
              vi: 'Hội Ngữ âm QT công bố năm 1888, 1 âm 1 ký hiệu trong [ ]; bật hơi ký hiệu [ʰ]',
              hybrid: '1888 IPA: 1 âm = 1 ký hiệu trong [ ]; ký hiệu bật hơi là [ʰ].',
            },
            columns: 2,
            cards: [
              {
                id: 'ch2-2-1-3-c1',
                tag: '声母IPA',
                title: { zh: '易错辅音声母 IPA 对照', pinyin: 'Fǔyīn IPA duìzhào', vi: 'IPA Thanh mẫu dễ nhầm', hybrid: 'IPA Thanh mẫu dễ nhầm' },
                core: {
                  zh: 'b[p]、p[pʰ]；d[t]、t[tʰ]；g[k]、k[kʰ]、h[x]；j[tɕ]、q[tɕʰ]、x[ɕ]',
                  pinyin: 'b[p], p[pʰ], h[x], j[tɕ], q[tɕʰ], x[ɕ].',
                  vi: 'Lưu ý: b là [p] (p là [pʰ]); d là [t]; g là [k]; h là [x]; j/q/x là [tɕ]/[tɕʰ]/[ɕ]',
                  hybrid: 'b[p] · p[pʰ] · d[t] · g[k] · h[x] · j[tɕ] · q[tɕʰ] · x[ɕ]',
                },
                example: {
                  zh: 'z[ts]、c[tsʰ]；zh[tʂ]、ch[tʂʰ]、sh[ʂ]、r[ʐ]；ng[ŋ]',
                  pinyin: 'z[ts], zh[tʂ], sh[ʂ], r[ʐ], ng[ŋ].',
                  vi: 'z[ts], c[tsʰ], zh[tʂ], ch[tʂʰ], sh[ʂ], r[ʐ], ng[ŋ]',
                  hybrid: 'z[ts] · c[tsʰ] · zh[tʂ] · ch[tʂʰ] · sh[ʂ] · r[ʐ] · ng[ŋ]',
                },
              },
              {
                id: 'ch2-2-1-3-c2',
                tag: '韵母IPA',
                title: { zh: '易错元音韵母 IPA 对照', pinyin: 'Yuányīn IPA duìzhào', vi: 'IPA Nguyên âm dễ nhầm', hybrid: 'IPA Nguyên âm dễ nhầm' },
                core: {
                  zh: 'e[ɣ]、ê[ɛ]、ü[y]、er[ɚ]；z/c/s后 -i₁[ɿ]；zh/ch/sh/r后 -i₂[ʅ]',
                  pinyin: 'e[ɣ], ê[ɛ], ü[y], er[ɚ], -i₁[ɿ], -i₂[ʅ].',
                  vi: 'e[ɣ], ê[ɛ], ü[y], er[ɚ]; sau z/c/s là [ɿ], sau zh/ch/sh/r là [ʅ]',
                  hybrid: 'e[ɣ] · ê[ɛ] · ü[y] · er[ɚ] · z/c/s+i [ɿ] · zh/ch/sh/r+i [ʅ]',
                },
                example: { zh: '“字”zì=[tsɿ⁵¹] ≠ “只”zhǐ=[tʂʅ²¹⁴]；“有”yǒu=[iou²¹⁴]', pinyin: 'zì[tsɿ] vs zhǐ[tʂʅ]', vi: 'zì [ɿ] ≠ zhǐ [ʅ]', hybrid: 'VD: 字 zì [tsɿ⁵¹] ≠ 只 zhǐ [tʂʅ²¹⁴]' },
              },
            ],
          },
        ],
      },
    },

    // =========================================================================
    // 2.2 汉语普通话语音系统 (P.29–48)
    // =========================================================================
    {
      id: 'ch2-s2',
      pageTag: 'P.29–48',
      visualType: 'tones',
      title: {
        zh: '2.2 汉语普通话语音系统（声·韵·调·音节·方案）',
        pinyin: '2.2 Hànyǔ Pǔtōnghuà yǔyīn xìtǒng',
        vi: '2.2 Hệ thống Ngữ âm Phổ thông thoại (P.29–48)',
      },
      summary: {
        zh: '涵盖声韵调分析法全部 5 个小节：2.2.1 声母（21辅音+零声母）、2.2.2 韵母（39个与四呼）、2.2.3 声调（55/35/214/51）、2.2.4 音节（结构与声韵配合规律）、2.2.5 汉语拼音方案（5大内容与拼写规则）。',
        pinyin: '2.2.1 Shēngmǔ · 2.2.2 Yùnmǔ · 2.2.3 Shēngdiào · 2.2.4 Yīnjié · 2.2.5 Pīnyīn fāng\'àn.',
        vi: 'Đầy đủ 5 tiểu mục chuẩn sách: 2.2.1 Thanh mẫu (21 + Zero) · 2.2.2 Vận mẫu (39 & Tứ hô) · 2.2.3 Thanh điệu · 2.2.4 Âm tiết & Quy luật ghép · 2.2.5 Phương án Pinyin.',
        hybrid: 'Đủ 5 mục sách (P.29–48): 2.2.1 声母 · 2.2.2 韵母 · 2.2.3 声调 · 2.2.4 音节 & 配合 · 2.2.5 拼音方案.',
      },
      points: [
        {
          zh: '2.2.1 声母：21 个辅音声母 + 零声母（22辅音中 ng 只作韵尾，n 兼作声母韵尾）。按部位分 7 类；按方法分 5 类（浊声母仅 m、n、l、r 共 4 个，其余 17 个全清）。',
          pinyin: '21 fǔyīn shēngmǔ + líng shēngmǔ; zhuóyīn jǐn m, n, l, r.',
          vi: '2.2.1 21 thanh mẫu phụ âm + Zero (ng chỉ làm âm cuối, n làm cả 2). 7 vị trí, 5 phương thức; hữu thanh chỉ có m, n, l, r (4 âm).',
        },
        {
          zh: '2.2.2 韵母共 39 个：单元音(10) + 复元音(13: 前响4/后响5/中响4) + 鼻音(16: 前鼻8/后鼻8)。按“四呼”分开口、齐齿(i-)、合口(u-)、撮口(ü-)。',
          pinyin: '39 yùnmǔ; sìhū: kāikǒu, qíchǐ, hékǒu, cuōkǒu.',
          vi: '2.2.2 39 vận mẫu (10 đơn + 13 kép + 16 mũi) chia theo Tứ hô: Khai khẩu, Tề xỉ (i-), Hợp khẩu (u-), Toát khẩu (ü-).',
        },
        {
          zh: '2.2.3–2.2.5 声调(55/35/214/51)；音节必备“声调+韵腹”(1–4音素，12式)；《汉语拼音方案》(1958)含字母表、声母表、韵母表、声调符号、隔音符号 5 部分。',
          pinyin: 'Sìshēng 55/35/214/51; yīnjié bìbèi shēngdiào+yùnfù; Pīnyīn fāng\'àn 5 bùfen.',
          vi: '2.2.3–2.2.5 4 thanh (55/35/214/51); Âm tiết bắt buộc Thanh điệu + Vận phúc; Phương án Pinyin (1958) gồm 5 phần.',
        },
      ],
      examTrap: {
        zh: '高频考题：① 唇齿音只有 f；浊音只有 m、n、l、r；边音只有 l；② j、q、x 只能拼齐齿呼、撮口呼（不能拼开口、合口）；③ 韵母不全是元音（鼻韵母含 n/ng）；④ ei 韵腹是 e，ie 韵腹是 ê；⑤ “鱼 yú”与“衣 yī”区别在于唇形圆与不圆；⑥ 嘴(zuǐ=z-u-e-i)等音节含 4 个音素。',
        pinyin: 'Chúnchǐ f; zhuó m,n,l,r; j/q/x bù pīn kāi/hé; ei(e) vs ie(ê); yú vs yī chúnxíng.',
        vi: 'Bẫy thi: Môi-răng duy nhất f; Hữu thanh chỉ m,n,l,r; j,q,x chỉ ghép i-/ü-; ei(e) ≠ ie(ê); 鱼/衣 khác tròn môi.',
        hybrid: 'Chốt bẫy 2.2: Môi-răng=f · Hữu thanh=m,n,l,r · j/q/x ≠ 开/合 · ei(e) ≠ ie(ê) · 鱼(tròn) ≠ 衣(ko tròn).',
      },
      structured: {
        quickAnchor: {
          title: {
            zh: '2.2 普通话语音系统 10秒速记',
            pinyin: '2.2 Sùjì kuàngjià',
            vi: 'Khung nhớ nhanh 2.2 (P.29–48)',
            hybrid: 'Khung nhớ nhanh 2.2 (5 tiểu mục sách):',
          },
          lines: [
            {
              label: { zh: '2.2.1 声母(21)', pinyin: 'Shēngmǔ (21)', vi: '2.2.1 Thanh mẫu', hybrid: '2.2.1 声母 (21 + Zero)' },
              formula: {
                zh: '7部位(唇齿f) · 5方法(塞6/擦6/塞擦6/鼻2/边1) · 浊仅 m, n, l, r',
                pinyin: '7 bùwèi · 5 fāngfǎ · zhuó: m, n, l, r',
                vi: '7 vị trí (môi-răng=f) · 5 cách (tắc6/xát6/tắc-xát6/mũi2/biên1) · Hữu thanh: m, n, l, r',
                hybrid: '7 vị trí (f) · 5 cách (6 tắc/6 xát/6 tắc-xát/2 mũi/1 biên) · Hữu thanh: m, n, l, r',
              },
            },
            {
              label: { zh: '2.2.2 韵母(39)', pinyin: 'Yùnmǔ (39)', vi: '2.2.2 Vận mẫu', hybrid: '2.2.2 韵母 (39 & 四呼)' },
              formula: {
                zh: '结构：单10 + 复13(前4/后5/中4) + 鼻16(前8/后8) ｜ 四呼：开/齐(i)/合(u)/撮(ü)',
                pinyin: '10 dān + 13 fù + 16 bí ｜ Sìhū: kāi, qí, hé, cuō',
                vi: 'Cấu tạo: Đơn 10 + Kép 13 + Mũi 16 ｜ Tứ hô: Khai / Tề(i) / Hợp(u) / Toát(ü)',
                hybrid: '单10 + 复13(前4/后5/中4) + 鼻16 ｜ 四呼: 开(ko i/u/ü) · 齐(i) · Hợp(u) · 撮(ü)',
              },
            },
            {
              label: { zh: '2.2.3–5 调/节/拼', pinyin: 'Diào/Jié/Pīn', vi: '2.2.3–5 Thanh/Tiết/Pinyin', hybrid: '2.2.3–5 声调·音节·方案' },
              formula: {
                zh: '四声(55/35/214/51) ｜ 音节必备：声调+韵腹 ｜ 方案5部：字母·声·韵·调·隔音',
                pinyin: '55/35/214/51 ｜ Bìbèi: shēngdiào+yùnfù ｜ Fāng\'àn 5 bù',
                vi: '4 thanh (55/35/214/51) ｜ Bắt buộc: Thanh điệu + Vận phúc ｜ Pinyin: 5 phần',
                hybrid: '四声(55/35/214/51) ｜ Bắt buộc: 声调+韵腹 ｜ 方案 5 phần (1958)',
              },
            },
          ],
        },
        blocks: [
          // 2.2.1 声母
          {
            id: 'ch2-2-2-1',
            code: '2.2.1',
            pageTag: 'P.29–34',
            title: { zh: '声母系统（21辅音声母 + 零声母）', pinyin: 'Shēngmǔ xìtǒng', vi: 'Hệ thống Thanh mẫu (21 phụ âm + Zero)', hybrid: '声母 (21 phụ âm + 零声母 · 表2-4)' },
            badge: { zh: '7部位 · 5方法', vi: '7 vị trí · 5 cách' },
            definition: {
              zh: '22个辅音中 21 个可作声母，ng [ŋ] 只作韵尾，n 兼作声母与韵尾；无辅音声母的音节叫零声母（如 夜、五、安慰）',
              pinyin: '21 shēngmǔ + líng shēngmǔ; ng zhǐ zuò yùnwěi, n jiān zuò.',
              vi: '21 thanh mẫu phụ âm (ng chỉ làm âm cuối, n vừa đầu vừa cuối) + Âm đầu Zero (như 安慰, 夜, 五)',
              hybrid: '21 phụ âm thanh mẫu + 零声母 (安慰/夜/五); ng chỉ làm 韵尾, n làm cả 2.',
            },
            groups: [
              {
                id: 'ch2-2-2-1-g1',
                code: '部位',
                title: { zh: '按发音部位分 7 类（常考同部位选组）', pinyin: 'Àn fāyīn bùwèi (7 lèi)', vi: '7 vị trí phát âm', hybrid: '7 Vị trí phát âm (表2-4)' },
                countTag: { zh: '7类', vi: '7 nhóm' },
                items: [
                  {
                    id: 'ch2-2-2-1-p1',
                    tag: '1–2',
                    title: { zh: '双唇(3) & 唇齿(1)', pinyin: 'Shuāngchún & Chúnchǐ', vi: 'Hai môi (3) & Môi-răng (1)', hybrid: '双唇 (b, p, m) · 唇齿 (f)' },
                    core: { zh: '双唇：b、p、m；唇齿只有一个：f', pinyin: 'Shuāngchún: b, p, m; Chúnchǐ: f.', vi: 'Hai môi: b, p, m; Môi-răng duy nhất 1 âm: f', hybrid: '双唇: b, p, m ｜ 唇齿: duy nhất f ★' },
                    example: { zh: '“m”是双唇浊鼻音（P.63 填空6）', pinyin: 'm = shuāngchún zhuó bíyīn.', vi: 'm là âm mũi hai môi hữu thanh', hybrid: 'VD: báo-pǎo-mā; f (duy nhất môi-răng)' },
                  },
                  {
                    id: 'ch2-2-2-1-p2',
                    tag: '3–5',
                    title: { zh: '舌尖前(3) · 舌尖中(4) · 舌尖后(4)', pinyin: 'Shéjiān qián/zhōng/hòu', vi: 'Đầu lưỡi trước / giữa / sau', hybrid: '舌尖前(z,c,s) · 舌尖中(d,t,n,l) · 舌尖后(zh,ch,sh,r)' },
                    core: {
                      zh: '舌尖前：z、c、s；舌尖中：d、t、n、l；舌尖后(翘舌)：zh、ch、sh、r',
                      pinyin: 'Qián: z,c,s; Zhōng: d,t,n,l; Hòu: zh,ch,sh,r.',
                      vi: 'Đầu lưỡi trước: z, c, s; Giữa: d, t, n, l; Sau (cong lưỡi): zh, ch, sh, r',
                      hybrid: '前: z, c, s ｜ 中: d, t, n, l ｜ 后: zh, ch, sh, r',
                    },
                    example: { zh: '常考同部位：n、l、t（均舌尖中）；难 nán 免 miǎn（n/m不同）', pinyin: 'n, l, t = shéjiānzhōng.', vi: 'n, l, t cùng là Đầu lưỡi giữa', hybrid: 'Bẫy đề: n, l, t cùng vị trí 舌尖中 (≠ m, n)' },
                    tone: 'accent',
                  },
                  {
                    id: 'ch2-2-2-1-p3',
                    tag: '6–7',
                    title: { zh: '舌面前(3) & 舌面后(3)', pinyin: 'Shémiàn qián & hòu', vi: 'Mặt lưỡi trước (3) & sau (3)', hybrid: '舌面前 (j, q, x) · 舌面后 (g, k, h)' },
                    core: { zh: '舌面前：j、q、x；舌面后（舌根音）：g、k、h', pinyin: 'Qián: j, q, x; Hòu: g, k, h.', vi: 'Mặt lưỡi trước: j, q, x; Mặt lưỡi sau (cuống lưỡi): g, k, h', hybrid: '舌面前: j, q, x ｜ 舌面后(gốc lưỡi): g, k, h' },
                    example: { zh: '家乡 jiā-xiāng（同为舌面前音）', pinyin: 'jiāxiāng: j, x = shémiànqián.', vi: 'j và x trong 家乡 cùng vị trí mặt lưỡi trước', hybrid: 'VD: 家乡 jiā-xiāng [cùng 舌面前]' },
                  },
                ],
              },
              {
                id: 'ch2-2-2-1-g2',
                code: '方法',
                title: { zh: '按发音方法分 5 类 & 送气/清浊', pinyin: 'Fāyīn fāngfǎ · Sòngqì · Qīngzhuó', vi: '5 phương thức · Bật hơi · Thanh/Trọc', hybrid: '5 Phương thức & Bật hơi · Hữu thanh (表2-4)' },
                countTag: { zh: '2组对比', vi: '2 trục' },
                items: [
                  {
                    id: 'ch2-2-2-1-m1',
                    tag: '5类',
                    title: { zh: '塞(6) · 擦(6) · 塞擦(6) · 鼻(2) · 边(1)', pinyin: 'Sè · Cā · Sècā · Bí · Biān', vi: 'Tắc · Xát · Tắc-xát · Mũi · Biên', hybrid: '塞(6) · 擦(6) · 塞擦(6) · 鼻(2) · 边(1)' },
                    core: {
                      zh: '塞音：b,p,d,t,g,k；擦音：f,h,x,sh,r,s；塞擦音：j,q,zh,ch,z,c；鼻音：m,n；边音：l',
                      pinyin: 'Sè(b,p,d,t,g,k); Cā(f,h,x,sh,r,s); Sècā(j,q,zh,ch,z,c); Bí(m,n); Biān(l).',
                      vi: 'Tắc: b,p,d,t,g,k; Xát: f,h,x,sh,r,s; Tắc-xát: j,q,zh,ch,z,c; Mũi: m,n; Biên: l',
                      hybrid: '塞: b,p,d,t,g,k ｜ 擦: f,h,x,sh,r,s ｜ 塞擦: j,q,zh,ch,z,c ｜ 鼻: m,n ｜ 边: l',
                    },
                    example: { zh: '口诀：6塞 6擦 6塞擦，2鼻 1边 共21', pinyin: '6+6+6+2+1=21.', vi: '6 tắc + 6 xát + 6 tắc xát + 2 mũi + 1 biên = 21', hybrid: 'Mẹo nhớ: 6塞 + 6擦 + 6塞擦 + 2鼻 + 1边 = 21' },
                  },
                  {
                    id: 'ch2-2-2-1-m2',
                    tag: '送气/浊',
                    title: { zh: '送气 vs 不送气 & 清音(17) vs 浊音(4)', pinyin: 'Sòngqì vs Bù sòngqì · Qīng vs Zhuó', vi: 'Bật hơi vs Không bật hơi · Vô thanh vs Hữu thanh', hybrid: '送气 vs 不送气 · 清(17) vs 浊(4)' },
                    core: {
                      zh: '不送气：b,d,g,j,zh,z；送气：p,t,k,q,ch,c。浊声母仅 4 个：m,n,l,r（其余17个全清）',
                      pinyin: 'Bù sòngqì: b,d,g,j,zh,z; Sòngqì: p,t,k,q,ch,c; Zhuó: m,n,l,r.',
                      vi: 'Không bật hơi: b,d,g,j,zh,z; Bật hơi: p,t,k,q,ch,c. Hữu thanh chỉ 4 âm: m, n, l, r',
                      hybrid: '不送气: b,d,g,j,zh,z ↔ 送气: p,t,k,q,ch,c ｜ 浊音仅 4: m, n, l, r ★',
                    },
                    example: { zh: '“b, d, g, z, zh, j”共同点：都是不送气清音', pinyin: 'b,d,g,z,zh,j = bù sòngqì qīngyīn.', vi: 'b,d,g,z,zh,j đều là âm vô thanh không bật hơi', hybrid: 'Đề hay hỏi: b, d, g, z, zh, j = 不送气清音' },
                    tone: 'positive',
                  },
                ],
              },
            ],
          },

          // 2.2.2 韵母
          {
            id: 'ch2-2-2-2',
            code: '2.2.2',
            pageTag: 'P.35–39',
            title: { zh: '韵母系统（39个韵母 & 四呼分类）', pinyin: 'Yùnmǔ xìtǒng (39 gè & Sìhū)', vi: 'Hệ thống Vận mẫu (39 vận mẫu & Tứ hô)', hybrid: '韵母 (39 vận mẫu · 结构3类 & 四呼4类)' },
            badge: { zh: '39个 · 四呼', vi: '39 âm · Tứ hô' },
            columns: 2,
            cards: [
              {
                id: 'ch2-2-2-2-c1',
                tag: '结构3类',
                title: { zh: '按结构分：单(10) · 复(13) · 鼻(16)', pinyin: 'Àn jiégòu: Dān(10) · Fù(13) · Bí(16)', vi: 'Theo cấu tạo: Đơn(10) · Kép(13) · Mũi(16)', hybrid: 'Theo cấu tạo: 单10 · 复13 · 鼻16' },
                core: {
                  zh: '① 单韵母10：舌面7(a,o,e,ê,i,u,ü) + 舌尖2(-i₁[ɿ],-i₂[ʅ]) + 卷舌1(er)；② 复韵母13：前响4(ai,ei,ao,ou)、后响5(ia,ie,ua,uo,üe)、中响4(iao,iou,uai,uei)；③ 鼻韵母16：前鼻8(-n)、后鼻8(-ng)',
                  pinyin: 'Dān 10 (7+2+1); Fù 13 (4+5+4); Bí 16 (8+8).',
                  vi: 'Đơn 10 (7 mặt lưỡi + 2 đầu lưỡi + er); Kép 13 (4 vang trước + 5 vang sau + 4 vang giữa); Mũi 16 (8 trước -n + 8 sau -ng)',
                  hybrid: '单10 (7 mặt + 2 đầu[-i₁/-i₂] + er) · 复13 (前响4/后响5/中响4) · 鼻16 (前8/后8)',
                },
                example: { zh: '韵腹对比：ei 韵腹=e vs ie 韵腹=ê；zì [ɿ] ≠ zhì [ʅ]', pinyin: 'ei(e) vs ie(ê); zì[ɿ] vs zhì[ʅ]', vi: 'ei vận phúc e ≠ ie vận phúc ê; zì [ɿ] ≠ zhì [ʅ]', hybrid: 'Bẫy: ei(vận phúc=e) ≠ ie(ê) ｜ zì[ɿ] ≠ zhì[ʅ]' },
                tone: 'accent',
              },
              {
                id: 'ch2-2-2-2-c2',
                tag: '四呼4类',
                title: { zh: '按口形分“四呼”（表2-5）', pinyin: 'Àn kǒuxíng "Sìhū"', vi: 'Theo hình môi “Tứ hô” (Bảng 2-5)', hybrid: 'Tứ hô 四呼 (开 · 齐 · 合 · 撮)' },
                core: {
                  zh: '① 开口呼(15: 非i/u/ü开头)；② 齐齿呼(9: i或i-)；③ 合口呼(10: u或u-)；④ 撮口呼(5: ü或ü-)',
                  pinyin: 'Kāikǒuhū(15), qíchǐhū(9), hékǒuhū(10), cuōkǒuhū(5).',
                  vi: 'Khai khẩu (15: không i/u/ü); Tề xỉ (9: i/i-); Hợp khẩu (10: u/u-); Toát khẩu (5: ü/ü-)',
                  hybrid: '开口呼(ko i/u/ü) · 齐齿呼(i/i-) · 合口呼(u/u-) · 撮口呼(ü/ü-)',
                },
                example: { zh: '鱼 yú(ü·圆唇) vs 衣 yī(i·不圆唇)；撮口呼 5个：ü、üe、üan、ün、iong', pinyin: 'yú(ü) vs yī(i); cuōkǒuhū: ü, üe, üan, ün, iong', vi: '鱼(ü tròn môi) vs 衣(i không tròn); 5 âm toát khẩu: ü, üe, üan, ün, iong', hybrid: '鱼[ü tròn môi] ≠ 衣[i ko tròn] · Toát khẩu (5): ü, üe, üan, ün, iong' },
              },
            ],
          },

          // 2.2.3 & 2.2.4 声调与音节
          {
            id: 'ch2-2-2-3',
            code: '2.2.3–2.2.4',
            pageTag: 'P.39–44',
            title: { zh: '声调 · 音节结构 · 声韵配合规律', pinyin: 'Shēngdiào · Yīnjié · Pèihé guīlǜ', vi: 'Thanh điệu · Âm tiết · Quy luật phối hợp', hybrid: '2.2.3 声调 & 2.2.4 音节与配合规律' },
            badge: { zh: '必备:调+腹', vi: 'Bắt buộc: Thanh+Vận phúc' },
            columns: 2,
            cards: [
              {
                id: 'ch2-2-2-3-c1',
                tag: '2.2.3',
                title: { zh: '普通话四声调值（五度标记法）', pinyin: 'Sìshēng diàozhí', vi: 'Giá trị 4 thanh điệu (5 bậc)', hybrid: '2.2.3 四声调值 (55 · 35 · 214 · 51)' },
                core: {
                  zh: '阴平 55（高平）、阳平 35（中升）、上声 214（降升/曲折）、去声 51（全降）',
                  pinyin: 'Yīnpíng 55, Yángpíng 35, Shǎngshēng 214, Qùshēng 51.',
                  vi: 'Âm bình 55, Dương bình 35, Thượng thanh 214 (bản điệu), Khứ thanh 51',
                  hybrid: '阴平 55 (高平) · 阳平 35 (中升) · 上声 214 (降升) · 去声 51 (全降)',
                },
                example: { zh: '作用：区别词义（妈/麻/马/骂），由音高决定', pinyin: 'Qūbié cíyì, yóu yīngāo juédìng.', vi: 'Phân biệt nghĩa từ, do cao độ (音高) quyết định', hybrid: 'Do 音高 quyết định, dùng phân biệt nghĩa từ' },
              },
              {
                id: 'ch2-2-2-3-c2',
                tag: '2.2.4',
                title: { zh: '音节结构 & 声韵配合规律（表2-7）', pinyin: 'Yīnjié jiégòu & Pèihé guīlǜ', vi: 'Cấu trúc âm tiết & Phối hợp Thanh-Vận', hybrid: '2.2.4 音节结构(12式) & 配合规律' },
                core: {
                  zh: '最多4音素最少1音素，声调和韵腹必不可少！配合：j,q,x 只拼齐/撮；f 只拼开/u；g,k,h/zh,ch,sh,r/z,c,s 只拼开/合；n,l,零声母全能拼',
                  pinyin: 'Bìbèi: shēngdiào+yùnfù; j,q,x→qí/cuō; f→kāi/u; n,l,líng→sìhū.',
                  vi: '1–4 âm tố, bắt buộc Thanh điệu + Vận phúc! Phối hợp: j,q,x chỉ i-/ü-; f chỉ khai/u; n,l,Zero ghép đủ 4 hô',
                  hybrid: '1–4 âm tố, BẮT BUỘC: 声调+韵腹 ｜ j,q,x [chỉ 齐/撮] · f [chỉ 开/u] · n,l,Zero [đủ 4 hô]',
                },
                example: { zh: '4音素：嘴(zuǐ=z-u-e-i)、扬(yáng=i-a-ng? 3音素)、黄(huáng=h-u-a-ng 4音素)', pinyin: 'zuǐ(4), huáng(4)', vi: '嘴(z-u-e-i = 4 âm tố), 黄(h-u-a-ng = 4)', hybrid: 'VD 4 âm tố: 嘴(z-u-e-i), 黄(h-u-a-ng); 2 âm tố: 有(yǒu=i-o-u 3)' },
                tone: 'accent',
              },
            ],
          },

          // 2.2.5 汉语拼音方案
          {
            id: 'ch2-2-2-5',
            code: '2.2.5',
            pageTag: 'P.44–48',
            title: { zh: '《汉语拼音方案》（1958年 · 五部分 & 拼写规则）', pinyin: 'Hànyǔ Pīnyīn Fāng\'àn', vi: 'Phương án Phiên âm Hán ngữ (5 phần & Quy tắc viết)', hybrid: '2.2.5 《汉语拼音方案》 (5 phần · Quy tắc viết)' },
            badge: { zh: '5部分 + 简答必考', vi: '5 phần · Tự luận hay thi' },
            definition: {
              zh: '1958年制定，主要作用：给汉字注音、推广普通话的语音工具',
              pinyin: '1958 nián zhìdìng, zhǔyào zuòyòng: gěi Hànzì zhùyīn, tuīguǎng Pǔtōnghuà.',
              vi: 'Ban hành 1958; tác dụng chính: chú âm chữ Hán & phổ cập Phổ thông thoại',
              hybrid: 'Ban hành 1958; tác dụng: chú âm chữ Hán & phổ cập Phổ thông thoại (câu tự luận giữa/cuối kỳ!).',
            },
            columns: 2,
            cards: [
              {
                id: 'ch2-2-2-5-c1',
                tag: '5部分',
                title: { zh: '方案五大组成部分', pinyin: 'Wǔ dà zǔchéng bùfen', vi: '5 phần cấu thành Phương án Pinyin', hybrid: '5 Phần của 《汉语拼音方案》' },
                core: {
                  zh: '一、字母表（26个；v 只拼外来语/少数民族语/方言）；二、声母表；三、韵母表；四、声调符号（标在主要母音上，轻声不标）；五、隔音符号（’）',
                  pinyin: 'Zìmǔbiǎo, shēngmǔbiǎo, yùnmǔbiǎo, shēngdiào fúhào, géyīn fúhào.',
                  vi: '① Bảng chữ cái (26; v chỉ viết từ ngoại lai/phương ngôn); ② Bảng thanh mẫu; ③ Bảng vận mẫu; ④ Ký hiệu thanh điệu; ⑤ Dấu tách âm (’)',
                  hybrid: '① 字母表 · ② 声母表 · ③ 韵母表 · ④ 声调符号 · ⑤ 隔音符号 (’)',
                },
                example: { zh: 'a、o、e 开头音节连在后且界限混淆时用隔音符号：pí\'ǎo（皮袄）', pinyin: 'pí\'ǎo.', vi: 'Dùng dấu ’ trước âm tiết mở đầu a, o, e khi dễ nhầm: pí\'ǎo', hybrid: 'VD: pí\'ǎo (皮袄), Xī\'ān (西安)' },
              },
              {
                id: 'ch2-2-2-5-c2',
                tag: '拼写规则',
                title: { zh: '三大常考拼写省略规则', pinyin: 'Pīnxiě shěnglüè guīlǜ', vi: '3 quy tắc viết tắt hay thi', hybrid: 'Quy tắc viết & lược bỏ bắt buộc' },
                core: {
                  zh: '① ie/üe 自成音节写作 ye/yue（ê 单用写 ê）；② iou/uei/uen 加声母后简写为 iu/ui/un；③ ü 遇 j/q/x/y 省两点，遇 n/l 保留两点（nü/lü）',
                  pinyin: 'ie/üe→ye/yue; iou/uei/uen→iu/ui/un; j/q/x/y+ü→u.',
                  vi: '① ie/üe đứng riêng viết ye/yue; ② iou/uei/uen sau thanh mẫu viết iu/ui/un; ③ ü gặp j/q/x/y bỏ 2 chấm, gặp n/l giữ nguyên',
                  hybrid: '① ie/üe→ye/yue · ② iou/uei/uen→iu/ui/un · ③ ü gặp j,q,x,y bỏ 2 chấm (giữ ở n,l)',
                },
                example: { zh: '牛 niú · 归 guī · 论 lùn；居 jū · 女 nǚ；儿作韵尾写 r（花儿 huār）', pinyin: 'niú, guī, lùn; jū, nǚ; huār', vi: 'niú, guī, lùn; jū, nǚ; huār', hybrid: 'VD: niú/guī/lùn · jū/nǚ · huār (ér làm âm cuối viết r)' },
                tone: 'positive',
              },
            ],
          },
        ],
      },
    },

    // =========================================================================
    // 2.3 音变 (P.49–57)
    // =========================================================================
    {
      id: 'ch2-s3',
      pageTag: 'P.49–57',
      title: {
        zh: '2.3 音变（轻声 · 儿化 · 连续变调 · “啊”的音变）',
        pinyin: '2.3 Yīnbiàn',
        vi: '2.3 Hiện tượng Biến âm (P.49–57)',
      },
      summary: {
        zh: '语流中相邻音节相互影响而发生的读音变化：2.3.1 轻声、2.3.2 儿化、2.3.3 连续变调（上声/去声/一不）、2.3.4 语气词“啊”的音变。',
        pinyin: '2.3.1 Qīngshēng · 2.3.2 Érhuà · 2.3.3 Liánxù biàndiào · 2.3.4 "A" de yīnbiàn.',
        vi: '4 hiện tượng biến âm trong dòng lời nói: 2.3.1 Thanh nhẹ, 2.3.2 Nhi hóa, 2.3.3 Biến điệu liên tiếp, 2.3.4 Biến âm trợ từ 啊.',
        hybrid: 'Đủ 4 mục sách (P.49–57): 2.3.1 轻声 · 2.3.2 儿化 · 2.3.3 连续变调 · 2.3.4 “啊”的音变.',
      },
      points: [
        {
          zh: '2.3.1 轻声不是独立调类，读音又短又轻（不标调）。作用：区别词义（男人/东西/地下）、区别词性（地道/利害）；注意教材 P.165 答案：并非“任何”字都可读轻声。',
          pinyin: 'Qīngshēng bú shì dúlì diàolèi; qūbié cíyì, cíxìng.',
          vi: '2.3.1 Thanh nhẹ KHÔNG phải thanh độc lập; tác dụng: phân biệt nghĩa (东西), phân biệt từ loại (地道). Lưu ý đáp án sách P.165: không phải chữ nào cũng đọc thanh nhẹ.',
        },
        {
          zh: '2.3.2 儿化是 er 与原韵母融合成一个卷舌音节（不增加音节数！如“花儿 huār”=1音节2语素）。作用：辨义（信/信儿）、辨词性（画/画儿）、表细小喜爱（小孩儿）。',
          pinyin: 'Érhuà héwéi 1 yīnjié; biànyì, biàn cíxìng, biǎo xìxiǎo xǐ\'ài.',
          vi: '2.3.2 Nhi hóa gộp thành 1 âm tiết uốn lưỡi (không tăng âm tiết!). Tác dụng: phân biệt nghĩa, từ loại, biểu thị nhỏ bé/thân mật.',
        },
        {
          zh: '2.3.3–2.3.4 变调：上+上→35+214；上+非上→21；去+去→53；“不”在去声前→35；“一”在去声前→35、在非去声前→51。“啊”音变：u/ao/ou→wa、-n→na、-ng→nga、-i[ɿ]→za、-i[ʅ]/er→ra。',
          pinyin: 'Biàndiào yǔ "a" de yīnbiàn.',
          vi: '2.3.3–2.3.4 Biến điệu (3+3→35, 3+khác→21, 4+4→53, 不/一) & Biến âm 啊 (6 trường hợp).',
        },
      ],
      examTrap: {
        zh: '高频考题：① “表示小/亲切喜爱”是儿化的作用，不是轻声的作用！② “花儿”是1个音节但2个语素；③ “米老鼠” = 米 + 老鼠 [A+(B+C)] → 读 21 + 35 + 214（阳平/半上注意区分顺序！米为半上21，老为阳平35）；④ “去不去”中的“不”读轻声（非35），“不去”才读 35。',
        pinyin: 'Xǐ\'ài shì érhuà zuòyòng; Mǐ lǎoshǔ = 21 + 35 + 214; qù bu qù.',
        vi: 'Bẫy thi: Biểu thị nhỏ bé/thân mật = Nhi hóa (≠ Thanh nhẹ); 米老鼠 = 半上(21)+阳平(35)+214; 去不去 đọc thanh nhẹ (≠ 不去 35).',
        hybrid: 'Bẫy 2.3: Nhỏ bé/thân mật = 儿化 (≠ 轻声) ｜ 米老鼠 = 半上(21)+阳平(35)+214 ｜ 去不去 [nhẹ] ≠ 不去 [bú 35].',
      },
      structured: {
        quickAnchor: {
          title: {
            zh: '2.3 音变规律 10秒速记',
            pinyin: '2.3 Sùjì kuàngjià',
            vi: 'Khung nhớ nhanh 2.3 (P.49–57)',
            hybrid: 'Khung nhớ nhanh 2.3 (4 hiện tượng biến âm):',
          },
          lines: [
            {
              label: { zh: '轻声 vs 儿化', pinyin: 'Qīngshēng vs Érhuà', vi: '2.3.1 vs 2.3.2', hybrid: '2.3.1 轻声 vs 2.3.2 儿化' },
              formula: {
                zh: '轻声(非独立调：辨义/辨词性) ｜ 儿化(合1音节：辨义/辨词性/小与喜爱★)',
                pinyin: 'Qīngshēng(2 zuòyòng) ｜ Érhuà(3 zuòyòng: xǐ\'ài)',
                vi: 'Thanh nhẹ (2 tác dụng: nghĩa/từ loại) ｜ Nhi hóa (1 âm tiết, 3 tác dụng: thêm nhỏ bé/yêu quý★)',
                hybrid: '轻声 [≠thanh độc lập: nghĩa/từ loại] ｜ 儿化 [1 âm tiết: nghĩa/từ loại/nhỏ bé★]',
              },
            },
            {
              label: { zh: '2.3.3 连续变调', pinyin: 'Liánxù biàndiào', vi: '2.3.3 Biến điệu', hybrid: '2.3.3 变调 (上/去/一/不)' },
              formula: {
                zh: '3+3→35+214 · 3+他→21 · (A+B)+C→35+35+214 · A+(B+C)→21+35+214 · 4+4→53+51 · 不+4→35 · 一+4→35 / +123→51',
                pinyin: '3+3→35; (A+B)+C→35+35; A+(B+C)→21+35; 4+4→53; bù/yī',
                vi: '3+3→35 · 3+khác→21 · (A+B)+C→35+35+214 · A+(B+C)→21+35+214 · 4+4→53 · 不+4→35 · 一+4→35 / +123→51',
                hybrid: '3+3→35 · 3+khác→21 · (AB)C→35+35+214 · A(BC)→21+35+214 · 4+4→53 · 不/一+4→35',
              },
            },
            {
              label: { zh: '2.3.4 “啊”音变', pinyin: '"A" yīnbiàn', vi: '2.3.4 Biến âm 啊', hybrid: '2.3.4 “啊”的音变 (6 quy luật)' },
              formula: {
                zh: 'a,o,e,ê,i,ü→ya(呀) · u,ao,ou→wa(哇) · -n→na(哪) · -ng→nga · -i[ɿ]→za · -i[ʅ],er→ra',
                pinyin: 'ya / wa / na / nga / za / ra',
                vi: 'a,o,e,ê,i,ü→ya · u,ao,ou→wa · -n→na · -ng→nga · -i[ɿ]→za · -i[ʅ],er→ra',
                hybrid: 'a,o,e,ê,i,ü→ya · u,ao,ou→wa · -n→na · -ng→nga · -i₁→za · -i₂,er→ra',
              },
            },
          ],
        },
        blocks: [
          {
            id: 'ch2-2-3-1',
            code: '2.3.1–2.3.2',
            pageTag: 'P.49–53',
            title: { zh: '轻声与儿化（对比考点）', pinyin: 'Qīngshēng yǔ Érhuà', vi: 'Thanh nhẹ & Nhi hóa (so sánh đối xứng)', hybrid: '2.3.1 轻声 & 2.3.2 儿化' },
            badge: { zh: '易混对比', vi: 'Hay thi so sánh' },
            columns: 2,
            cards: [
              {
                id: 'ch2-2-3-1-c1',
                tag: '2.3.1',
                title: { zh: '轻声（非独立调类）', pinyin: 'Qīngshēng', vi: 'Thanh nhẹ (không phải thanh độc lập)', hybrid: '2.3.1 轻声 (Mất thanh gốc, đọc nhẹ ngắn)' },
                core: {
                  zh: '调值依前字而定（阴+轻=2度，阳+轻=3度，上+轻=4度，去+轻=1度）。作用：(1) 区别词义；(2) 区别词性；(3) 协调韵律',
                  pinyin: '2/3/4/1 dù; qūbié cíyì, cíxìng.',
                  vi: 'Cao độ theo chữ trước (1+nhẹ=2, 2+nhẹ=3, 3+nhẹ=4, 4+nhẹ=1). Tác dụng: Phân biệt nghĩa & từ loại',
                  hybrid: 'Cao độ theo thanh trước (2/3/4/1) · Tác dụng: (1) Phân nghĩa · (2) Phân từ loại · Bẫy: ≠ tất cả chữ đều đọc nhẹ!',
                },
                example: { zh: '辨义：东西(dōngxi物件) / 男人(nánren丈夫) ｜ 辨词性：地道(名/形) · 利害(名/形)', pinyin: 'dōngxi, dìdao, lìhai', vi: '东西(đồ vật/phương hướng), 地道(địa đạo/chính tông)', hybrid: 'VD: 东·西 [đồ vật] · 男·人 [chồng] · 地·道 [chính tông]' },
              },
              {
                id: 'ch2-2-3-1-c2',
                tag: '2.3.2',
                title: { zh: '儿化（1个音节 · 卷舌韵）', pinyin: 'Érhuà', vi: 'Nhi hóa (1 âm tiết uốn lưỡi)', hybrid: '2.3.2 儿化 (Gộp thành 1 âm tiết uốn lưỡi)' },
                core: {
                  zh: '“er”与原韵母融合成卷舌韵（不增加音节），注音加 r。作用：(1) 辨义；(2) 辨词性；(3) 表示细小、亲切、喜爱',
                  pinyin: 'Héchéng 1 yīnjié; biànyì, biàn cíxìng, xìxiǎo xǐ\'ài.',
                  vi: 'Gộp với vận mẫu cũ thành 1 âm tiết (không thêm âm tiết). Tác dụng: nghĩa, từ loại, nhỏ bé/thân mật ★',
                  hybrid: 'Gộp thành 1 âm tiết · Tác dụng: (1) Nghĩa · (2) Từ loại · (3) Nhỏ bé/thân mật ★',
                },
                example: { zh: '信(thư)/信儿(tin) · 画(động)/画儿(danh) · 小孩儿 · 花儿 huār (1音节2语素)', pinyin: 'xìn/xìnr, huà/huàr, huār', vi: '信/信儿, 画/画儿, 小孩儿, 花儿(1 âm tiết 2 HV)', hybrid: 'VD: 信/信儿 · 画/画儿 · 小孩儿 · 花儿(1 âm tiết 2 HV)' },
                tone: 'accent',
              },
            ],
          },
          {
            id: 'ch2-2-3-3',
            code: '2.3.3',
            pageTag: 'P.53–57',
            title: { zh: '连续变调（上声 · 去声 · 一/不）', pinyin: 'Liánxù biàndiào', vi: 'Biến điệu liên tiếp', hybrid: '2.3.3 连续变调 (上声 · 去声 · “一、不”)' },
            badge: { zh: '3大变调', vi: '3 nhóm biến điệu' },
            columns: 3,
            cards: [
              {
                id: 'ch2-2-3-3-c1',
                tag: '上声',
                title: { zh: '上声变调（214 → 35 / 21）', pinyin: 'Shǎngshēng biàndiào', vi: 'Biến điệu thanh 3', hybrid: '上声变调 (2 chữ & 3 chữ)' },
                core: {
                  zh: '上+上→[35]+[214]；上+非上→[21]；三上声按结构层次：(A+B)+C→35+35+214，A+(B+C)→21+35+214',
                  pinyin: '3+3→35+214; 3+fēi3→21; (A+B)+C vs A+(B+C).',
                  vi: '3+3→35+214; 3+khác→21 (nửa thanh 3); 3 thanh 3: (A+B)+C→35+35+214, A+(B+C)→21+35+214',
                  hybrid: '3+3→35+214 · 3+khác→21 · (A+B)+C→35+35+214 · A+(B+C)→21+35+214',
                },
                example: { zh: '展览馆 [35+35+214] vs 纸老虎/米老鼠 [21+35+214]', pinyin: 'zhǎnlǎnguǎn vs Mǐ lǎoshǔ.', vi: '展览馆 (35-35-214) vs 米老鼠 (21-35-214)', hybrid: 'VD: 展览馆 [35+35+214] vs 米老鼠/纸老虎 [21+35+214]' },
                tone: 'accent',
              },
              {
                id: 'ch2-2-3-3-c2',
                tag: '去声 & 一',
                title: { zh: '去声变调 & “一”的变调', pinyin: 'Qùshēng & "Yī" biàndiào', vi: 'Biến điệu Thanh 4 & Chữ “一”', hybrid: '去声 (4+4→53) & “一” (55/35/51/nhẹ)' },
                core: {
                  zh: '去+去→前字[53]（电话/汉字）。“一”单说/序数=55；在去声前=35；在阴/阳/上前=51；V-V间=轻声',
                  pinyin: 'Qù+qù→53; yī: dān=55, +qù=35, +fēiqù=51.',
                  vi: '4+4 → chữ trước 53. Chữ 一: đứng lẻ/thứ tự=55; trước thanh 4=35; trước 1/2/3=51; trong V一V=nhẹ',
                  hybrid: '4+4→53 (电话) ｜ 一: lẻ/序数=55 · +thanh 4=35 · +thanh 1/2/3=51 · V一V=nhẹ',
                },
                example: { zh: '一件 yíjiàn [35] · 一天 yìtiān [51] · 看一看 kàn yi kàn [轻]', pinyin: 'yíjiàn, yìtiān, kàn yi kàn.', vi: '一件(35), 一天(51), 看一看(nhẹ)', hybrid: 'VD: 一件/一岁 [35] · 一天/一直 [51] · 看一看 [nhẹ]' },
              },
              {
                id: 'ch2-2-3-3-c3',
                tag: '不',
                title: { zh: '“不”的变调（表2-9）', pinyin: '"Bù" de biàndiào', vi: 'Biến điệu chữ “不”', hybrid: '“不”变调 (51 / 35 / nhẹ)' },
                core: {
                  zh: '单念/句末/在阴阴阳上声前读本调 51；在去声前变 35；夹在词中间（A不A/V不C）读轻声',
                  pinyin: 'Běndiào 51; +qùshēng→35; A bu A→qīngshēng.',
                  vi: 'Đứng lẻ/trước 1,2,3 đọc 51; Trước thanh 4 đọc 35; Giữa A不A hoặc bổ ngữ khả năng đọc nhẹ',
                  hybrid: 'Trước 1/2/3/cuối=51 · Trước thanh 4=35 · Giữa A不A=thanh nhẹ',
                },
                example: { zh: '不去 búqù [35] · 不好 bùhǎo [51] · 去不去 qù bu qù [轻]', pinyin: 'búqù, bùhǎo, qù bu qù.', vi: '不去(35), 不好(51), 去不去(nhẹ)', hybrid: 'VD: 不去 [35] · 不好/不走 [51] · 去不去 [nhẹ]' },
              },
            ],
          },
          {
            id: 'ch2-2-3-4',
            code: '2.3.4',
            pageTag: 'P.57',
            title: { zh: '语气词“啊”的音变（表2-10 六类）', pinyin: 'Yǔqìcí "a" de yīnbiàn', vi: '6 quy luật biến âm của trợ từ “啊”', hybrid: '2.3.4 “啊”的音变 (ya · wa · na · nga · za · ra)' },
            badge: { zh: '6规律', vi: '6 quy luật' },
            columns: 3,
            cards: [
              {
                id: 'ch2-2-3-4-c1',
                tag: 'ya / wa',
                title: { zh: '变作 ya（呀） & wa（哇）', pinyin: 'ya [iA] & wa [uA]', vi: 'Biến thành ya [呀] & wa [哇]', hybrid: 'a,o,e,ê,i,ü → ya ｜ u,ao,ou → wa' },
                core: {
                  zh: '前字末音素为 a, o, e, ê, i, ü → ya（呀）；为 u (含 ao/ou) → wa（哇）',
                  pinyin: 'a,o,e,ê,i,ü→ya; u,ao,ou→wa.',
                  vi: 'Đuôi a,o,e,ê,i,ü → ya (呀); Đuôi u, ao, ou → wa (哇)',
                  hybrid: 'Đuôi a,o,e,ê,i,ü → ya(呀) ｜ Đuôi u,ao,ou → wa(哇)',
                },
                example: { zh: '你呀、喝呀 ｜ 好哇、走哇、多高啊(gāo→wa)', pinyin: 'nǐ ya; hǎo wa, duō gāo wa.', vi: '你呀, 喝呀; 好哇, 多高啊(wa)', hybrid: 'VD: 你呀/多呀 [ya] ｜ 好哇/走哇/多高啊 [wa]' },
              },
              {
                id: 'ch2-2-3-4-c2',
                tag: 'na / nga',
                title: { zh: '变作 na（哪） & nga（啊）', pinyin: 'na [nA] & nga [ŋA]', vi: 'Biến thành na [哪] & nga [啊]', hybrid: '-n → na(哪) ｜ -ng → nga(啊)' },
                core: {
                  zh: '前字韵尾为前鼻音 -n → na（哪）；为后鼻音 -ng → nga（仍写“啊”）',
                  pinyin: '-n→na; -ng→nga.',
                  vi: 'Âm cuối -n → na (哪); Âm cuối -ng → nga (vẫn viết 啊)',
                  hybrid: 'Âm cuối -n → na(哪) ｜ Âm cuối -ng → nga(啊)',
                },
                example: { zh: '甜哪、看哪 ｜ 快唱啊(chàng→nga)、行啊', pinyin: 'tián na, kàn na; kuài chàng nga.', vi: '甜哪, 看哪; 快唱啊(nga)', hybrid: 'VD: 甜哪/看哪 [na] ｜ 快唱啊/行啊 [nga]' },
              },
              {
                id: 'ch2-2-3-4-c3',
                tag: 'za / ra',
                title: { zh: '变作 za（啊） & ra（啊）', pinyin: 'za [zA] & ra [ʐA]', vi: 'Biến thành za [啊] & ra [啊]', hybrid: '-i[ɿ] → za ｜ -i[ʅ], er → ra' },
                core: {
                  zh: '前字韵母为舌尖前 -i₁[ɿ]（z/c/s后）→ za；为舌尖后 -i₂[ʅ]（zh/ch/sh/r后）或 er → ra',
                  pinyin: '-i₁[ɿ]→za; -i₂[ʅ]/er→ra.',
                  vi: 'Sau z/c/s (-i₁[ɿ]) → za; Sau zh/ch/sh/r (-i₂[ʅ]) hoặc er → ra',
                  hybrid: 'Sau z,c,s [-i₁] → za ｜ Sau zh,ch,sh,r [-i₂], er → ra',
                },
                example: { zh: '字啊、写字啊(zì→za) ｜ 吃啊、是啊(shì→ra)', pinyin: 'xiězì za; chī ra, shì ra.', vi: '写字啊(za); 吃啊, 是啊(ra)', hybrid: 'VD: 字啊/写字啊 [za] ｜ 吃啊/是啊 [ra]' },
              },
            ],
          },
        ],
      },
    },

    // =========================================================================
    // 2.4 语调 (P.57–61)
    // =========================================================================
    {
      id: 'ch2-s4',
      pageTag: 'P.57–61',
      title: {
        zh: '2.4 语调（停顿 · 重音 · 句调）',
        pinyin: '2.4 Yǔdiào (Tíngdùn · Zhòngyīn · Jùdiào)',
        vi: '2.4 Ngữ điệu câu (Ngắt · Trọng âm · Điệu câu · P.57–61)',
      },
      summary: {
        zh: '语调指句子交际中的轻重变化、停顿长短及声音高低变化，包括三个部分：2.4.1 停顿（语法/逻辑）、2.4.2 重音（语法/逻辑）、2.4.3 句调（升/降/平/曲折四类）。',
        pinyin: 'Yǔdiào bāokuò 2.4.1 Tíngdùn, 2.4.2 Zhòngyīn, 2.4.3 Jùdiào.',
        vi: 'Ngữ điệu câu gồm 3 mảng đúng mục lục sách: 2.4.1 Ngắt nghỉ (Ngữ pháp/Logic), 2.4.2 Trọng âm (Ngữ pháp/Logic), 2.4.3 Điệu câu (4 loại: Lên/Xuống/Ngang/Gấp khúc).',
        hybrid: 'Đủ 3 tiểu mục sách (P.57–61): 2.4.1 停顿 (2 loại) · 2.4.2 重音 (2 loại) · 2.4.3 句调 (4 loại).',
      },
      points: [
        {
          zh: '2.4.1 停顿：分语法停顿（反映标点层级：句/问/叹 > 分/冒 > 逗 > 顿）和逻辑/强调停顿（无标点处或延长停顿以突出语义、避免歧义）。',
          pinyin: 'Tíngdùn: yǔfǎ tíngdùn yǔ luóji tíngdùn.',
          vi: '2.4.1 Ngắt nghỉ: Ngắt ngữ pháp (theo dấu câu) & Ngắt logic/nhấn mạnh (tránh hiểu sai nghĩa câu).',
        },
        {
          zh: '2.4.2 重音：分语法重音（句子内在规律：谓语中心语、结果/程度补语等）和逻辑/强调重音（按表达重心重读某词，如重读“去年”或“汉语”）。',
          pinyin: 'Zhòngyīn: yǔfǎ zhòngyīn yǔ luóji zhòngyīn.',
          vi: '2.4.2 Trọng âm: Trọng âm ngữ pháp (trung tâm vị ngữ, bổ ngữ...) & Trọng âm logic (nhấn theo ý người nói).',
        },
        {
          zh: '2.4.3 句调四类：升调（疑问/反问/惊讶）、降调（陈述/感叹/请求）、平调（冷淡/严肃）、曲折调（讽刺/夸张/言外之意）。',
          pinyin: 'Jùdiào sì lèi: shēngdiào, jiàngdiào, píngdiào, qūzhédiào.',
          vi: '2.4.3 Điệu câu 4 loại: Lên (hỏi/ngạc nhiên), Xuống (kể/cảm thán/cầu khiến), Ngang (lạnh nhạt/nghiêm túc), Gấp khúc (mỉa mai/phóng đại/hàm ý).',
        },
      ],
      examTrap: {
        zh: '高频考题：① 停顿位置不当会导致歧义（如“你不能 / 同意他的意见” vs “你不能同意他的意见”）；② 句调的 4 种类型及对应语气（曲折调表讽刺/夸张/言外之意，平调表冷淡/严肃）。',
        pinyin: 'Tíngdùn biànyì; qūzhédiào biǎo fěngcì/kuāzhāng/yánwài zhī yì.',
        vi: 'Bẫy thi: Ngắt sai vị trí làm đổi nghĩa câu (VD đề câu ngắt ① ở 可以/不可以); Nhớ đúng 4 kiểu điệu câu (Ngang=lạnh nhạt/nghiêm túc; Gấp khúc=mỉa mai/ý ngoài lời).',
        hybrid: 'Bẫy 2.4: Ngắt câu sai đổi nghĩa ｜ 升调 [hỏi/ngạc nhiên] · 降调 [kể/cảm thán] · 平调 [lạnh/nghiêm] · 曲折调 [mỉa mai/ẩn ý].',
      },
      structured: {
        quickAnchor: {
          title: {
            zh: '2.4 语调 10秒速记',
            pinyin: '2.4 Sùjì kuàngjià',
            vi: 'Khung nhớ nhanh 2.4 (P.57–61)',
            hybrid: 'Khung nhớ nhanh 2.4 (3 tiểu mục sách):',
          },
          lines: [
            {
              label: { zh: '2.4.1 停顿', pinyin: 'Tíngdùn', vi: '2.4.1 Ngắt', hybrid: '2.4.1 停顿 (2 loại)' },
              formula: {
                zh: '语法停顿(句/问/叹 > 分/冒 > 逗 > 顿) + 逻辑/强调停顿(防歧义)',
                pinyin: 'Yǔfǎ + Luóji tíngdùn',
                vi: 'Ngắt ngữ pháp (chấm/hỏi > chấm phẩy > phẩy > phẩy liệt kê) + Ngắt logic (tránh hiểu nhầm)',
                hybrid: '语法停顿 [theo dấu câu] + 逻辑停顿 [nhấn ý / tránh hiểu nhầm]',
              },
            },
            {
              label: { zh: '2.4.2 重音', pinyin: 'Zhòngyīn', vi: '2.4.2 Trọng âm', hybrid: '2.4.2 重音 (2 loại)' },
              formula: {
                zh: '语法重音(谓语/结果程度补语) + 逻辑重音(按语境强调)',
                pinyin: 'Yǔfǎ + Luóji zhòngyīn',
                vi: 'Trọng âm ngữ pháp (vị ngữ/bổ ngữ kết quả-mức độ) + Trọng âm logic (nhấn ngữ cảnh)',
                hybrid: '语法重音 [vị ngữ/bổ ngữ] + 逻辑重音 [nhấn từ khóa theo ý]',
              },
            },
            {
              label: { zh: '2.4.3 句调', pinyin: 'Jùdiào', vi: '2.4.3 Điệu câu', hybrid: '2.4.3 句调 (4 loại)' },
              formula: {
                zh: '升调(问/惊) · 降调(述/叹/求) · 平调(冷/严) · 曲折调(讽/夸/言外)',
                pinyin: 'Shēng · Jiàng · Píng · Qūzhé',
                vi: 'Lên(hỏi/ngạc nhiên) · Xuống(kể/cảm thán/nhờ) · Ngang(lạnh/nghiêm) · Gấp khúc(mỉa mai/hàm ý)',
                hybrid: '升调 [问/惊] · 降调 [述/叹/求] · 平调 [冷淡/严肃] · 曲折调 [讽刺/夸张/言外]',
              },
            },
          ],
        },
        blocks: [
          {
            id: 'ch2-2-4-1',
            code: '2.4.1–2.4.2',
            pageTag: 'P.57–60',
            title: { zh: '停顿与重音', pinyin: 'Tíngdùn yǔ Zhòngyīn', vi: 'Ngắt nghỉ & Trọng âm câu', hybrid: '2.4.1 停顿 & 2.4.2 重音' },
            badge: { zh: '各分2类', vi: 'Mỗi mục 2 loại' },
            columns: 2,
            cards: [
              {
                id: 'ch2-2-4-1-c1',
                tag: '2.4.1',
                title: { zh: '停顿：语法停顿 vs 逻辑停顿', pinyin: 'Yǔfǎ vs Luóji tíngdùn', vi: 'Ngắt ngữ pháp vs Ngắt logic', hybrid: '2.4.1 停顿 (语法 vs 逻辑)' },
                core: {
                  zh: '语法停顿按结构与标点（段落>句问叹>分冒>逗>顿）；逻辑停顿在无标点处或延长停顿以突出语义/消歧义',
                  pinyin: 'Yǔfǎ àn biāodiǎn; luóji wèi tūchū yǔyì/xiāo qíyì.',
                  vi: 'Ngắt ngữ pháp theo cấu trúc/dấu câu; Ngắt logic để nhấn ý hoặc tránh hiểu nhầm nghĩa',
                  hybrid: '语法 [theo dấu câu: 句>分>逗>顿] ｜ 逻辑 [nhấn mạnh hoặc tránh hiểu nhầm]',
                },
                example: { zh: '如果停顿不当会变义（如断在“不可以”前后歧义题）', pinyin: 'Tíngdùn xiāo qíyì.', vi: 'Ngắt đúng chỗ để tránh hiểu nhầm thành 不可以', hybrid: 'VD: Ngắt sai ở câu “不可以” làm đảo ngược nghĩa' },
              },
              {
                id: 'ch2-2-4-1-c2',
                tag: '2.4.2',
                title: { zh: '重音：语法重音 vs 逻辑重音', pinyin: 'Yǔfǎ vs Luóji zhòngyīn', vi: 'Trọng âm ngữ pháp vs Trọng âm logic', hybrid: '2.4.2 重音 (语法 vs 逻辑)' },
                core: {
                  zh: '语法重音固定在谓语中心语、结果/程度补语等；逻辑重音随说话人想强调的焦点移动',
                  pinyin: 'Yǔfǎ zài wèiyǔ/bǔyǔ; luóji suí jiāodiǎn yídòng.',
                  vi: 'Trọng âm ngữ pháp cố định ở trung tâm vị ngữ/bổ ngữ kết quả-mức độ; Trọng âm logic dịch chuyển theo điểm nhấn',
                  hybrid: '语法 [cố định: vị ngữ/bổ ngữ] ｜ 逻辑 [dịch chuyển theo từ cần nhấn]',
                },
                example: { zh: '他[去年]在胡志明市师大学[汉语]（重读不同，焦点不同）', pinyin: 'Jiāodiǎn bùtóng.', vi: 'Nhấn 去年 hay 汉语 đổi trọng tâm ý câu', hybrid: 'VD: Nhấn “去年” vs nhấn “汉语” làm đổi điểm nhấn' },
              },
            ],
          },
          {
            id: 'ch2-2-4-3',
            code: '2.4.3',
            pageTag: 'P.60–61',
            title: { zh: '句调四大类型', pinyin: 'Jùdiào sì dà lèixíng', vi: '4 kiểu Điệu câu (2.4.3.1–2.4.3.4)', hybrid: '2.4.3 句调 (4 loại ngữ khí)' },
            badge: { zh: '4小节', vi: '4 tiểu mục' },
            columns: 2,
            cards: [
              {
                id: 'ch2-2-4-3-c1',
                tag: '2.4.3.1–2',
                title: { zh: '升调 & 降调', pinyin: 'Shēngdiào & Jiàngdiào', vi: 'Điệu lên & Điệu xuống', hybrid: '2.4.3.1 升调 & 2.4.3.2 降调' },
                core: {
                  zh: '升调（句末上升）：疑问、反问、惊讶；降调（句末下降）：陈述、感叹、请求',
                  pinyin: 'Shēng(yíwèn/fǎnwèn/jīngyà) | Jiàng(chénshù/gǎntàn/qǐngqiú).',
                  vi: 'Điệu lên (cuối câu lên): hỏi, phản vấn, ngạc nhiên; Điệu xuống (cuối câu hạ): kể, cảm thán, yêu cầu',
                  hybrid: '升调 [hỏi, phản vấn, ngạc nhiên] ｜ 降调 [kể, cảm thán, cầu khiến]',
                },
                example: { zh: '升：这是妈妈买的？ ｜ 降：爸爸去中国了。', pinyin: 'Shēng vs Jiàng.', vi: 'Lên: Mẹ mua à?; Xuống: Bố đi TQ rồi.', hybrid: '升: 这是妈妈买的？ ｜ 降: 爸爸去中国了。' },
              },
              {
                id: 'ch2-2-4-3-c2',
                tag: '2.4.3.3–4',
                title: { zh: '平调 & 曲折调', pinyin: 'Píngdiào & Qūzhédiào', vi: 'Điệu ngang & Điệu gấp khúc', hybrid: '2.4.3.3 平调 & 2.4.3.4 曲折调' },
                core: {
                  zh: '平调（无明显升降）：冷淡、严肃；曲折调（先升后降或先降后升）：讽刺、夸张、言外之意',
                  pinyin: 'Píng(lěngdàn/yánsù) | Qūzhé(fěngcì/kuāzhāng/yánwài).',
                  vi: 'Điệu ngang (ít lên xuống): lạnh nhạt, nghiêm túc; Điệu gấp khúc: mỉa mai, phóng đại, ý ngoài lời',
                  hybrid: '平调 [lạnh nhạt, nghiêm túc] ｜ 曲折调 [mỉa mai, phóng đại, hàm ý]',
                },
                example: { zh: '平：右转，302房。 ｜ 曲折：谁敢得罪你哪？（讽刺）', pinyin: 'Píng vs Qūzhé.', vi: 'Ngang: Rẽ phải, P.302; Gấp khúc: Ai dám đắc tội với cậu?', hybrid: '平: 右转，302房。 ｜ 曲折: 谁敢得罪你哪？' },
              },
            ],
          },
        ],
      },
    },
  ],
  mindmap: {
    id: 'ch2-root',
    label: { zh: '第二章：语音（P.19–61）', pinyin: 'Dì èr zhāng: Yǔyīn', vi: 'Chương 2: Ngữ âm (Chuẩn mục lục 2.1–2.4)' },
    detail: {
      zh: '按教材四节体系构建：2.1 语音概述 · 2.2 普通话语音系统 · 2.3 音变 · 2.4 语调。',
      pinyin: '2.1–2.4 Sì jié tǐxì.',
      vi: 'Đúng 4 mục lớn giáo trình: 2.1 Khái quát · 2.2 Hệ thống thanh/vận/điệu/âm tiết/Pinyin · 2.3 Biến âm · 2.4 Ngữ điệu.',
    },
    children: [
      {
        id: 'ch2-m1',
        label: { zh: '2.1 语音概述（性质·单位·IPA）', pinyin: '2.1 Yǔyīn gàishù', vi: '2.1 Khái quát (Tính chất · Đơn vị · IPA)' },
        detail: {
          zh: '2.1.1 发音器官+意义；2.1.2 社会属性=本质（耳朵≠发音器官）；2.1.3 音素[ ] vs 音位/ /(6元+22辅)；2.1.4 IPA(1888)。',
          pinyin: 'Shèhuì shǔxìng shì běnzhì; 6 yuán + 22 fǔ yīnwèi.',
          vi: 'Thuộc tính xã hội là bản chất; tai không phải cơ quan phát âm; 6 nguyên âm vị + 22 phụ âm vị.',
        },
        children: [
          {
            id: 'ch2-m1-0',
            label: { zh: '物理(高/强/长/色) · 生理(肺/声带/共鸣) · 社会(本质)', pinyin: 'Sān shǔxìng', vi: '3 Thuộc tính: Vật lý · Sinh lý · Xã hội (Bản chất)' },
            detail: {
              zh: '音高决定声调（大意vs大衣）；音色区分音素；耳朵是听觉器官。',
              pinyin: 'Yīngāo juédìng shēngdiào; yīnsè qūfēn yīnsù.',
              vi: 'Cao độ quyết định thanh điệu; Âm sắc phân biệt âm tố.',
            },
          },
          {
            id: 'ch2-m1-1',
            label: { zh: '音素[ ] vs 音位/ / · 字母 i = 3 音位', pinyin: 'Yīnsù vs Yīnwèi', vi: 'Âm tố vs Âm vị · Chữ i = 3 âm vị' },
            detail: {
              zh: '元音(不受阻) vs 辅音(受阻)；拼音字母 i 表示 [i]、[ɿ]、[ʅ] 三个音位。',
              pinyin: 'i biǎoshì [i], [ɿ], [ʅ].',
              vi: 'Nguyên âm (không cản) vs Phụ âm (bị cản); chữ i = [i], [ɿ], [ʅ].',
            },
          },
        ],
      },
      {
        id: 'ch2-m2',
        label: { zh: '2.2 普通话语音系统（声·韵·调·音节·方案）', pinyin: '2.2 Yǔyīn xìtǒng', vi: '2.2 Hệ thống Ngữ âm (Thanh·Vận·Điệu·Âm tiết·Pinyin)' },
        detail: {
          zh: '2.2.1 21声母(浊m,n,l,r)；2.2.2 39韵母与四呼；2.2.3 四声55/35/214/51；2.2.4 音节必备声调+韵腹；2.2.5 拼音方案5部。',
          pinyin: '21 shēngmǔ, 39 yùnmǔ, sìshēng, yīnjié, fāng\'àn.',
          vi: '21 thanh mẫu, 39 vận mẫu & Tứ hô, 4 thanh điệu, âm tiết (bắt buộc thanh+vận phúc), Phương án Pinyin 5 phần.',
        },
        children: [
          {
            id: 'ch2-m2-1',
            label: { zh: '2.2.1 声母：7部位(唇齿f) · 5方法 · 浊m,n,l,r', pinyin: '2.2.1 Shēngmǔ', vi: '2.2.1 Thanh mẫu: 7 vị trí · 5 cách · Hữu thanh m,n,l,r' },
            detail: {
              zh: '塞(b,p,d,t,g,k)、擦(f,h,x,sh,r,s)、塞擦(j,q,zh,ch,z,c)、鼻(m,n)、边(l)；ng 只作韵尾。',
              pinyin: '6 sè + 6 cā + 6 sècā + 2 bí + 1 biān; ng zhǐ zuò yùnwěi.',
              vi: '6 tắc, 6 xát, 6 tắc xát, 2 mũi, 1 biên; ng chỉ làm âm cuối.',
            },
          },
          {
            id: 'ch2-m2-2',
            label: { zh: '2.2.2 韵母(39) & 2.2.4 配合(j,q,x→齐/撮)', pinyin: '2.2.2 Yùnmǔ & 2.2.4 Pèihé', vi: '2.2.2 Vận mẫu (39) & 2.2.4 Phối hợp Thanh-Vận' },
            detail: {
              zh: '单10+复13+鼻16；四呼(开/齐/合/撮)；ei韵腹e vs ie韵腹ê；鱼ü(圆唇) vs 衣i(不圆唇)。',
              pinyin: 'j/q/x→qí/cuō; ei(e) vs ie(ê).',
              vi: 'j/q/x chỉ ghép i-/ü-; ei(e) ≠ ie(ê); 鱼(tròn) ≠ 衣(không tròn).',
            },
          },
          {
            id: 'ch2-m2-3',
            label: { zh: '2.2.3 声调(55/35/214/51) · 2.2.5 拼音方案(1958·5部)', pinyin: '2.2.3 Shēngdiào · 2.2.5 Pīnyīn fāng\'àn', vi: '2.2.3 Thanh điệu · 2.2.5 Phương án Pinyin (5 phần)' },
            detail: {
              zh: '方案5部分：字母/声母/韵母表、声调符号、隔音符号(’)；ie/üe→ye/yue；iou/uei/uen→iu/ui/un。',
              pinyin: '5 bùfen; ye/yue, iu/ui/un.',
              vi: '5 phần: bảng chữ/thanh/vận, dấu thanh, dấu tách âm; quy tắc viết tắt.',
            },
          },
        ],
      },
      {
        id: 'ch2-m3',
        label: { zh: '2.3 音变（轻声·儿化·连续变调·啊）', pinyin: '2.3 Yīnbiàn', vi: '2.3 Biến âm (Thanh nhẹ·Nhi hóa·Biến điệu·啊)' },
        detail: {
          zh: '2.3.1 轻声(非独立调)；2.3.2 儿化(合1音节·表小/喜爱★)；2.3.3 上/去/一不变调；2.3.4 “啊”6规律。',
          pinyin: 'Qīngshēng, érhuà, biàndiào, "a".',
          vi: 'Thanh nhẹ (không độc lập), Nhi hóa (1 âm tiết, nhỏ bé/yêu quý★), Biến điệu & 啊.',
        },
        children: [
          {
            id: 'ch2-m3-1',
            label: { zh: '2.3.1 轻声(辨义/词性) · 2.3.2 儿化(小与喜爱★)', pinyin: 'Qīngshēng · Érhuà', vi: '2.3.1 Thanh nhẹ · 2.3.2 Nhi hóa (Nhỏ/Thân mật★)' },
            detail: {
              zh: '“花儿”1音节2语素；“表示小的/亲切”是儿化的作用，非轻声！',
              pinyin: 'Huār: 1 yīnjié 2 yǔsù; xǐ\'ài = érhuà.',
              vi: '花儿 = 1 âm tiết 2 hình vị; biểu thị nhỏ bé/thân mật là Nhi hóa.',
            },
          },
          {
            id: 'ch2-m3-2',
            label: { zh: '2.3.3 变调(米老鼠 21+35+214) · 2.3.4 “啊”(ya/wa/na/nga/za/ra)', pinyin: 'Biàndiào · "A"', vi: '2.3.3 Biến điệu · 2.3.4 “啊” (6 âm)' },
            detail: {
              zh: '上+上→35+214；不+去→35；一+去→35/非去→51；去+去→53；u/ao/ou后“啊”读 wa。',
              pinyin: 'Búqù, yìtiān, yísuì, wa/na/nga/za/ra.',
              vi: '3+3→35; 不+4→35; 一+4→35/123→51; 4+4→53; đa âm đuôi 啊.',
            },
          },
        ],
      },
      {
        id: 'ch2-m4',
        label: { zh: '2.4 语调（停顿 · 重音 · 句调4类）', pinyin: '2.4 Yǔdiào', vi: '2.4 Ngữ điệu (Ngắt · Trọng âm · Điệu câu 4 loại)' },
        detail: {
          zh: '2.4.1 语法/逻辑停顿；2.4.2 语法/逻辑重音；2.4.3 句调：升调(问/惊)、降调(述/叹/求)、平调(冷/严)、曲折调(讽/夸/言外)。',
          pinyin: 'Tíngdùn, zhòngyīn, jùdiào (shēng/jiàng/píng/qūzhé).',
          vi: 'Ngắt (ngữ pháp/logic) · Trọng âm (ngữ pháp/logic) · Điệu câu (Lên/Xuống/Ngang/Gấp khúc).',
        },
      },
    ],
  },
};
