import { ChapterTheory } from '../types/study';

export const CH1_THEORY: ChapterTheory = {
  chapter: 1,
  title: {
    zh: '第一章：绪论',
    pinyin: 'Dì yī zhāng: Xùlùn',
    vi: 'Chương 1: Mở đầu (Tổng quan Tiếng Hán hiện đại · P.9–18)',
  },
  subtitle: {
    zh: '1.1 现代汉语简介（普通话 · 七大方言 · 三大特点） · 1.2 课程的教学目的和内容',
    pinyin: '1.1 Xiàndài Hànyǔ jiǎnjiè · 1.2 Kèchéng de jiàoxué mùdì hé nèiróng',
    vi: 'Sắp xếp chuẩn 100% theo Mục lục sách (1.1–1.2) để tra soát từng mục và số trang',
  },
  weightTag: '基础章',
  colorScheme: {
    bg: '#F0F9FF',
    border: '#BAE6FD',
    accent: '#0284C7',
    badgeBg: '#E0F2FE',
    badgeText: '#0369A1',
  },
  sections: [
    // =========================================================================
    // 1.1 现代汉语简介 (P.9–13)
    // =========================================================================
    {
      id: 'ch1-s1',
      pageTag: 'P.9–13',
      title: {
        zh: '1.1 现代汉语简介',
        pinyin: '1.1 Xiàndài Hànyǔ jiǎnjiè',
        vi: '1.1 Giới thiệu Tiếng Hán hiện đại (P.9–13)',
      },
      summary: {
        zh: '本节按教材包含：1.1.1 现代汉语共同语——普通话（广义/狭义与三标准）、1.1.2 现代汉语方言（七大方言区、代表话、人口比重与主要差别）、1.1.3 现代汉语的特点（语音/词汇/语法三大方面）。',
        pinyin: 'Bāokuò 1.1.1 Pǔtōnghuà, 1.1.2 Qī dà fāngyán, 1.1.3 Xiàndài Hànyǔ de tèdiǎn.',
        vi: 'Gồm đúng 3 mục sách: 1.1.1 Tiếng Hán hiện đại & Phổ thông thoại (3 tiêu chuẩn), 1.1.2 7 vùng phương ngôn, 1.1.3 Đặc điểm ngữ âm · từ vựng · ngữ pháp.',
        hybrid: 'Đủ 3 tiểu mục sách (P.9–13): 1.1.1 普通话 (3 chuẩn) · 1.1.2 七大方言 (đại diện & %) · 1.1.3 特点 (语音/词汇/语法).',
      },
      points: [
        {
          zh: '1.1.1 现代汉语有广义（现代汉民族共同语和方言）和狭义（普通话）之分；语言从结构上是音义结合的符号系统，功能上是人类最重要的交际和思维工具。普通话三标准：北京语音为标准音、北方话为基础方言、典范的现代白话文著作为语法规范。',
          pinyin: 'Pǔtōnghuà sān biāozhǔn: Běijīng yǔyīn, Běifānghuà, diǎnfàn de xiàndài báihuàwén zhùzuò.',
          vi: '1.1.1 Nghĩa rộng (chung + phương ngôn) vs Nghĩa hẹp (Phổ thông thoại). 3 tiêu chuẩn: âm Bắc Kinh, phương ngôn cơ sở Bắc Phương, tác phẩm bạch thoại hiện đại mẫu mực.',
        },
        {
          zh: '1.1.2 七大方言区：北方方言（北京话，70%以上）、吴方言（上海话，8.4%）、湘方言（长沙话，5%）、赣方言（南昌话，2.4%）、客家话（广东梅县话，4%）、闽方言（教材列福州话，4.2%）、粤方言（广州话，5%）。各方言主要差别是语音差别。',
          pinyin: 'Qī dà fāngyánqū jí dàibiǎohuà, zhǔyào chābié shì yǔyīn chābié.',
          vi: '1.1.2 Bảy vùng phương ngôn & đại diện: Bắc Phương (Bắc Kinh, >70%), Ngô (Thượng Hải, 8.4%), Tương (Trường Sa, 5%), Cám (Nam Xương, 2.4%), Khách Gia (Mai Huyện, 4%), Mân (sách nêu Phúc Châu, 4.2%), Việt (Quảng Châu, 5%). Khác biệt chủ yếu là ngữ âm.',
        },
        {
          zh: '1.1.3 三大特点：语音（元音占优势、没有复辅音、有声调）；词汇（双音节词占优势、构词方式灵活多样、源泉丰富）；语法（主要用语序和虚词表达、缺乏形态变化、词类与句法成分不一一对应、量词和语气词丰富）。',
          pinyin: 'Yǔyīn (3), cíhuì (3), yǔfǎ (3).',
          vi: '1.1.3 Ngữ âm (3 điểm), Từ vựng (3 điểm: song âm ưu thế, cấu tạo linh hoạt, nguồn phong phú), Ngữ pháp (3 điểm: trật tự từ & hư từ, không đối ứng 1-1, lượng từ & từ ngữ khí).',
        },
      ],
      examTrap: {
        zh: '高频陷阱：① 北京话 ≠ 普通话（不含北京土音），推广普通话不以方言消亡为前提；② 南京话在江南但属北方方言，平话使用人数最少；③ 教材 P.164 判断题 #8 把《水浒传》《红楼梦》标 √，选择题 #3 错印为 C（实际北方方言最广 A），#10 一个国家内各民族共同语叫“国语”。',
        pinyin: 'Běijīnghuà ≠ Pǔtōnghuà; Nánjīnghuà shǔ Běifāng; Pínghuà zuìshǎo.',
        vi: 'Bẫy thi: Tiếng Bắc Kinh ≠ Phổ thông thoại; Tiếng Nam Kinh thuộc Bắc Phương; Bình thoại ít người nhất; Chú ý bẫy đáp án sách P.164 (#8 Đ/S đánh √ cho Thủy Hử/Hồng Lâu Mộng, #3 trắc nghiệm in nhầm C).',
        hybrid: 'Bẫy 1.1: 北京话 ≠ 普通话 ｜ 南京话 = 北方方言 ｜ 平话 ít người nhất ｜ Chú ý đáp án sách P.164 (Đ/S #8=√, ABCD #3 thực tế A, #10=国语).',
      },
      structured: {
        quickAnchor: {
          title: {
            zh: '1.1 现代汉语简介 10秒速记',
            pinyin: '1.1 Sùjì kuàngjià',
            vi: 'Khung nhớ nhanh 1.1 (P.9–13)',
            hybrid: 'Khung nhớ nhanh 1.1 (3 tiểu mục chuẩn sách):',
          },
          lines: [
            {
              label: { zh: '1.1.1 普通话', pinyin: 'Pǔtōnghuà', vi: '1.1.1 Phổ thông thoại', hybrid: '1.1.1 普通话' },
              formula: {
                zh: '广义(共+方) / 狭义(普通话) ｜ 3标准：北京语音(音) · 北方话(词) · 现代白话文(法)',
                pinyin: 'Guǎngyì/xiáyì ｜ Běijīng yǔyīn · Běifānghuà · Xiàndài báihuàwén',
                vi: 'Rộng (Chung+Phương ngôn) / Hẹp (Phổ thông thoại) ｜ 3 chuẩn: Âm BK · Bắc Phương · Bạch thoại hiện đại',
                hybrid: '广/狭义 ｜ 3 chuẩn: 北京语音(âm) + 北方话(từ) + 典范现代白话文著作(pháp)',
              },
            },
            {
              label: { zh: '1.1.2 七大方言', pinyin: 'Qī dà fāngyán', vi: '1.1.2 7 Phương ngôn', hybrid: '1.1.2 七大方言' },
              formula: {
                zh: '北(京/南京)>70% · 吴(沪)8.4% · 湘(长沙)5% · 粤(广)5% · 闽(福)4.2% · 客(梅县)4% · 赣(南昌)2.4%',
                pinyin: 'Běi · Wú · Xiāng · Yuè · Mǐn · Kè · Gàn',
                vi: 'Bắc(BK/Nam Kinh)>70% · Ngô(TH)8.4% · Tương(TS)5% · Việt(QC)5% · Mân(PC)4.2% · Khách(MH)4% · Cám(NX)2.4%',
                hybrid: '北(京/南京)>70% · 吴(沪) · 湘(长沙) · 粤(广) · 闽(福/厦) · 客(梅县) · 赣(南昌) ｜ 最少=平话',
              },
            },
            {
              label: { zh: '1.1.3 三大特点', pinyin: 'Sān dà tèdiǎn', vi: '1.1.3 3 Đặc điểm', hybrid: '1.1.3 现代汉语特点' },
              formula: {
                zh: '音(元优/无复辅/有调) · 词(双音优/构词活/源泉丰) · 语法(语序虚词/无1-1对应/量词语气词丰)',
                pinyin: 'Yīn(3) · Cí(3) · Yǔfǎ(3)',
                vi: 'Âm (nguyên ưu/không phụ kép/có thanh) · Từ (song âm/linh hoạt/nguồn nhiều) · Pháp (trật tự & hư từ/không 1-1/lượng & ngữ khí)',
                hybrid: '语音(元音优/无复辅音/有声调) · 词汇(双音节优/构词活/三源泉) · 语法(语序虚词/非1-1/量+语气词)',
              },
            },
          ],
        },
        blocks: [
          {
            id: 'ch1-1-1-1',
            code: '1.1.1',
            pageTag: 'P.9',
            title: { zh: '现代汉语概念与普通话“三标准”', pinyin: 'Xiàndài Hànyǔ yǔ Pǔtōnghuà', vi: 'Khái niệm & 3 tiêu chuẩn Phổ thông thoại', hybrid: '现代汉语概念 & 普通话 3 Tiêu chuẩn' },
            badge: { zh: '3标准', vi: '3 chuẩn' },
            definition: {
              zh: '广义=现代汉民族共同语+各方言；狭义=普通话。语言结构上=音义结合的符号系统；功能上=最重要的交际与思维工具',
              pinyin: 'Guǎngyì vs xiáyì; yīn yì jiéhé de fúhào xìtǒng.',
              vi: 'Nghĩa rộng = ngôn ngữ chung + các phương ngôn; Nghĩa hẹp = Phổ thông thoại. Cấu trúc = hệ thống ký hiệu kết hợp âm-nghĩa; Chức năng = công cụ giao tiếp & tư duy quan trọng nhất',
              hybrid: '广义 = 普通话 + 方言 ｜ 狭义 = 普通话 ｜ 结构 = 音义结合的符号系统 · 功能 = 交际 & 思维工具.',
            },
            columns: 3,
            cards: [
              {
                id: 'ch1-1-1-1-c1',
                tag: '语音标准',
                title: { zh: '以北京语音为标准音', pinyin: 'Yǐ Běijīng yǔyīn wéi biāozhǔn yīn', vi: 'Âm chuẩn: Ngữ âm Bắc Kinh', hybrid: '语音：以北京语音为标准音' },
                core: {
                  zh: '排除北京话中的土音和过于特殊的轻声、儿化（北京话 ≠ 普通话）',
                  pinyin: 'Páichú Běijīnghuà zhōng de tǔyīn.',
                  vi: 'Loại bỏ thổ âm và hiện tượng khinh thanh/nhi hóa quá đặc thù địa phương của tiếng Bắc Kinh',
                  hybrid: '北京语音 ≠ 北京话: loại bỏ 北京土音 và biến âm quá đặc thù (北京话 ≠ 普通话)',
                },
                example: { zh: '✗ “北京话中的语音成分都是标准音” → 错（P.16 #5）', pinyin: 'Běijīnghuà tǔyīn.', vi: 'Bẫy P.16 #5: Mọi âm tiếng Bắc Kinh đều chuẩn → SAI', hybrid: 'Bẫy P.16 #5: Mọi âm Bắc Kinh đều là âm chuẩn [SAI]' },
                tone: 'negative',
              },
              {
                id: 'ch1-1-1-1-c2',
                tag: '词汇基础',
                title: { zh: '以北方话为基础方言', pinyin: 'Yǐ Běifānghuà wéi jīchǔ fāngyán', vi: 'Cơ sở: Tiếng Bắc Phương', hybrid: '词汇：以北方话为基础方言' },
                core: {
                  zh: '因政治经济文化中心多在北方、人口超70%且文学基础深厚；同时吸收其他方言有用词，不排斥各方言',
                  pinyin: 'Bù páichì qítā fāngyán yǒuyòng cíhuì.',
                  vi: 'Trung tâm chính trị-văn hóa ở miền Bắc, dân số >70%, văn học sâu rộng; vẫn tiếp thu từ hay từ phương ngôn khác',
                  hybrid: 'Lý do: 政治文化中心 · >70% dân số · nền tảng văn học ｜ Vẫn hấp thu từ hay của phương ngôn khác',
                },
                example: { zh: '吸收吴/粤/闽词汇：尴尬、名堂、靓、炒鱿鱼', pinyin: 'gāngà, míngtáng, liàng.', vi: 'Hấp thu từ phương ngôn khác: 尴尬, 名堂, 靓...', hybrid: 'VD hấp thu phương ngôn: 尴尬 · 名堂 · 靓 · 炒鱿鱼' },
              },
              {
                id: 'ch1-1-1-1-c3',
                tag: '语法规范',
                title: { zh: '以典范的现代白话文著作为语法规范', pinyin: 'Diǎnfàn de xiàndài báihuàwén zhùzuò', vi: 'Ngữ pháp: Bạch thoại hiện đại mẫu mực', hybrid: '语法：典范的现代白话文著作' },
                core: {
                  zh: '须是“现代”白话文著作中的一般规范用例（非所有用例）',
                  pinyin: 'Xiàndài báihuàwén zhùzuò de yībān yònglì.',
                  vi: 'Phải là tác phẩm bạch thoại HIỆN ĐẠI và lấy các cách dùng chuẩn mực phổ biến (không lấy thổ ngữ)',
                  hybrid: 'Phải là “现代”白话文 + 一般规范用例 (không phải toàn bộ mọi ví dụ bất kỳ)',
                },
                example: { zh: '注意：《水浒传》《红楼梦》属近代白话，但 P.164 Đ/S #8 教材答案标 √', pinyin: 'Shuǐhǔzhuàn / Hónglóumèng.', vi: 'Lưu ý: Thủy Hử, Hồng Lâu Mộng là bạch thoại cận đại, nhưng đáp án sách P.164 câu #8 đánh √', hybrid: 'Lưu ý thi: P.16 #7 [SAI vì thiếu “现代”/“一般”] · #8 《水浒传》《红楼梦》[Đáp án sách P.164 = √]' },
                tone: 'accent',
              },
            ],
            trap: {
              zh: '推广普通话 ≠ 消灭方言（P.16 #9 错）；一个国家内各民族共同使用的语言叫“国语”（P.18 #10 答案 A）；汉语是世界上使用人数最多的语言（P.18 #9 答案 D）。',
              pinyin: 'Tuīguǎng Pǔtōnghuà ≠ xiāomiè fāngyán; guóyǔ.',
              vi: 'Phổ biến Phổ thông thoại KHÔNG nhằm xóa bỏ phương ngôn; Ngôn ngữ chung của các dân tộc trong 1 nước gọi là 国语 (P.18 #10).',
              hybrid: '推广普通话 ≠ 消灭方言 ｜ 1 nước đa dân tộc dùng chung = 国语 (P.18 #10 = A) ｜ Tiếng Hán đông người dùng nhất thế giới.',
            },
          },
          {
            id: 'ch1-1-1-2',
            code: '1.1.2',
            pageTag: 'P.9–10',
            title: { zh: '现代汉语七大方言区（代表话 · 分布 · 比重）', pinyin: 'Qī dà fāngyánqū', vi: 'Bảy vùng phương ngôn lớn (Đại diện · Phân bố · Tỷ lệ)', hybrid: '七大方言区 (Đủ 7 vùng + % dân số chuẩn sách)' },
            badge: { zh: '7大方言', vi: '7 vùng' },
            definition: {
              zh: '各方言区的语音、词汇、语法都存在一定差别，但主要差别是语音差别；北方方言分布最广、人数最多，平话使用人数最少',
              pinyin: 'Zhǔyào chābié shì yǔyīn chābié; Pínghuà rénshù zuìshǎo.',
              vi: 'Các phương ngôn khác nhau cả 3 mặt nhưng KHÁC BIỆT CHỦ YẾU LÀ NGỮ ÂM; Bắc Phương rộng & đông nhất, Bình thoại ít người nhất',
              hybrid: 'Khác biệt chủ yếu = 语音差别 ｜ Bắc Phương rộng & đông nhất · 平话 ít người dùng nhất.',
            },
            columns: 3,
            groups: [
              {
                id: 'ch1-1-1-2-g1',
                code: '官话系',
                title: { zh: '1.1.2.1 北方方言区（最大最广）', pinyin: 'Běifāng fāngyánqū', vi: '1.1.2.1 Phương ngôn Bắc Phương', hybrid: '1.1.2.1 北方方言区 (Quan thoại · >70%)' },
                countTag: { zh: '70%以上', vi: '>70% dân Hán' },
                items: [
                  {
                    id: 'ch1-1-1-2-c1',
                    tag: '代表: 北京话',
                    title: { zh: '北方方言（过去称官话）', pinyin: 'Běifāng fāngyán (Guānhuà)', vi: 'Bắc Phương / Quan thoại', hybrid: '北方方言 · Đại diện: 北京话' },
                    core: {
                      zh: '分布于长江以北 + 长江以南镇江以上九江为止沿江地带 + 湖北（除东南角）+ 川/云/贵 + 湖南西北；使用人口占汉族人 70% 以上',
                      pinyin: 'Chángjiāng yǐběi jí Nánjīng, Xīnán, Xīběi; >70%.',
                      vi: 'Gồm cả dải ven sông phía Nam Trường Giang từ Trấn Giang đến Cửu Giang, Tứ Xuyên, Vân Nam, Quý Châu, Tây Bắc Hồ Nam (>70%)',
                      hybrid: 'Không chỉ phía Bắc Trường Giang! Gồm cả vùng Giang Hoài (南京) + Tây Nam (川云贵) + Tây Bắc Hồ Nam (>70%)',
                    },
                    example: { zh: '高频考点：南京话虽在江南，但属于北方方言！（P.17 #5）', pinyin: 'Nánjīnghuà shǔyú Běifāng fāngyán.', vi: 'Hay thi P.17 #5: Tiếng Nam Kinh thuộc Bắc Phương!', hybrid: 'Bẫy thi P.16 #2 · P.17 #5: 南京话 thuộc 北方方言!' },
                    tone: 'accent',
                  },
                ],
              },
              {
                id: 'ch1-1-1-2-g2',
                code: '南方六区',
                title: { zh: '1.1.2.2–1.1.2.7 南方六大方言区', pinyin: 'Nánfāng liù dà fāngyánqū', vi: '1.1.2.2–7 Sáu phương ngôn miền Nam', hybrid: '1.1.2.2–7 Sáu phương ngôn miền Nam' },
                countTag: { zh: '6方言区', vi: '6 vùng' },
                items: [
                  {
                    id: 'ch1-1-1-2-c2',
                    tag: '1.1.2.2 · 8.4%',
                    title: { zh: '吴方言区（江南/江浙话）', pinyin: 'Wú fāngyánqū', vi: 'Ngô (Giang Chiết)', hybrid: '吴方言 · Đại diện: 上海话 (8.4%)' },
                    core: {
                      zh: '以“上海话”为代表；分布于江苏长江以南镇江以东（不含镇江）、崇明/南通等县及浙江绝大部分',
                      pinyin: 'Dàibiǎo: Shànghǎihuà (8.4%).',
                      vi: 'Đại diện: tiếng Thượng Hải (cùng Tô Châu); Đông Nam Giang Tô (trừ Trấn Giang) & phần lớn Chiết Giang',
                      hybrid: 'Đại diện: 上海话 (8.4%) · Nam Giang Tô (Đông Trấn Giang) + Chiết Giang (lưu ý P.17 #6)',
                    },
                  },
                  {
                    id: 'ch1-1-1-2-c3',
                    tag: '1.1.2.3 · 5%',
                    title: { zh: '湘方言区（湖南话）', pinyin: 'Xiāng fāngyánqū', vi: 'Tương (Hồ Nam)', hybrid: '湘方言 · Đại diện: 长沙话 (5%)' },
                    core: {
                      zh: '以“长沙话”为代表；分布于湖南省大部分地区（除西北一带）',
                      pinyin: 'Dàibiǎo: Chángshāhuà (5%).',
                      vi: 'Đại diện: tiếng Trường Sa; phần lớn tỉnh Hồ Nam (trừ vùng Tây Bắc thuộc Bắc Phương)',
                      hybrid: 'Đại diện: 长沙话 (5%) · Phần lớn Hồ Nam (trừ Tây Bắc Hồ Nam)',
                    },
                  },
                  {
                    id: 'ch1-1-1-2-c4',
                    tag: '1.1.2.4 · 2.4%',
                    title: { zh: '赣方言区（江西话）', pinyin: 'Gàn fāngyánqū', vi: 'Cám (Giang Tây)', hybrid: '赣方言 · Đại diện: 南昌话 (2.4%)' },
                    core: {
                      zh: '以“南昌话”为代表；分布于江西省（东北沿江和南部除外）及湖北东南一带',
                      pinyin: 'Dàibiǎo: Nánchānghuà (2.4%).',
                      vi: 'Đại diện: tiếng Nam Xương; tỉnh Giang Tây (trừ Đông Bắc & phía Nam) và Đông Nam Hồ Bắc',
                      hybrid: 'Đại diện: 南昌话 (2.4%) · Giang Tây & Đông Nam Hồ Bắc (lưu ý P.15 điền #8)',
                    },
                  },
                  {
                    id: 'ch1-1-1-2-c5',
                    tag: '1.1.2.5 · 4%',
                    title: { zh: '客家话区', pinyin: 'Kèjiāhuàqū', vi: 'Khách Gia', hybrid: '客家话 · Đại diện: 广东梅县话 (4%)' },
                    core: {
                      zh: '以“广东梅县话”为代表；分布于粤/桂/闽/赣部分地区及湘/川部分地方',
                      pinyin: 'Dàibiǎo: Guǎngdōng Méixiànhuà (4%).',
                      vi: 'Đại diện: tiếng Mai Huyện (Quảng Đông); rải rác ở Quảng Đông, Quảng Tây, Phúc Kiến, Giang Tây, Hồ Nam, Tứ Xuyên',
                      hybrid: 'Đại diện: 广东梅县话 (4%) · Các tỉnh 粤/桂/闽/赣/湘/川 (lưu ý P.15 điền #7)',
                    },
                  },
                  {
                    id: 'ch1-1-1-2-c6',
                    tag: '1.1.2.6 · 4.2%',
                    title: { zh: '闽方言区', pinyin: 'Mǐn fāngyánqū', vi: 'Mân (Phúc Kiến/Đài Loan)', hybrid: '闽方言 · Đại diện: 福州话 (4.2%)' },
                    core: {
                      zh: '教材正文本列“福州话”为代表；分布于福建（闽北/闽南如厦门）、台湾省部分地区及南洋华侨',
                      pinyin: 'Dàibiǎo: Fúzhōuhuà (4.2%); Fújiàn, Táiwān.',
                      vi: 'Sách ghi đại diện 福州话 (Mân Nam có 厦门话); phân bố ở Phúc Kiến, Đài Loan & Hoa kiều Đông Nam Á',
                      hybrid: 'Sách ghi đại diện 福州话 (4.2%) · Vùng 福建 · 台湾 (cả 厦门话) · Hoa kiều Đông Nam Á',
                    },
                  },
                  {
                    id: 'ch1-1-1-2-c7',
                    tag: '1.1.2.7 · 5%',
                    title: { zh: '粤方言区（广东话）', pinyin: 'Yuè fāngyánqū', vi: 'Việt (Quảng Đông)', hybrid: '粤方言 · Đại diện: 广州话 (5%)' },
                    core: {
                      zh: '以“广州话”为代表；分布于广东大部分地区、广西东南部、港澳及海外华侨',
                      pinyin: 'Dàibiǎo: Guǎngzhōuhuà (5%).',
                      vi: 'Đại diện: tiếng Quảng Châu; phần lớn Quảng Đông, Đông Nam Quảng Tây, Hồng Kông, Ma Cao & Hoa kiều',
                      hybrid: 'Đại diện: 广州话 (5%) · Quảng Đông, Đông Nam Quảng Tây,港澳 & Hoa kiều (P.17 #7)',
                    },
                  },
                ],
              },
            ],
            trap: {
              zh: '教材 P.164 选择题第3题“分布地区最广的方言”误印为 C（湘方言），按课文 P.9 实际应为 A（北方方言）。使用人数最少的是“平话”（P.17 #8）。',
              pinyin: 'Běifāng fāngyán zuì guǎng; Pínghuà zuìshǎo.',
              vi: 'Bẫy sách P.164 câu #3: Sách in nhầm C, đúng theo nội dung P.9 là A (北方方言). Ít người dùng nhất là 平话 (P.17 #8).',
              hybrid: 'Bẫy P.164 #3: Sách in nhầm C (đúng là A 北方方言) ｜ Ít người dùng nhất = 平话 (P.17 #8).',
            },
          },
          {
            id: 'ch1-1-1-3-1',
            code: '1.1.3.1',
            pageTag: 'P.10–11',
            title: { zh: '现代汉语特点 · 语音方面', pinyin: 'Yǔyīn tèdiǎn', vi: 'Đặc điểm tiếng Hán · Ngữ âm', hybrid: '1.1.3.1 语音特点 (3 điểm chuẩn sách)' },
            badge: { zh: '3特点', vi: '3 điểm' },
            columns: 3,
            cards: [
              {
                id: 'ch1-1-1-3-1-c1',
                tag: '(1)',
                title: { zh: '元音占优势', pinyin: 'Yuányīn zhàn yōushì', vi: 'Nguyên âm chiếm ưu thế', hybrid: '(1) 元音占优势' },
                core: {
                  zh: '一个音节可无辅音，但不能少元音：多则 3 个元音，少则 1 个元音',
                  pinyin: 'Kě wú fǔyīn, bùnéng shǎo yuányīn (1–3 gè).',
                  vi: '1 âm tiết có thể không có phụ âm nhưng KHÔNG thể thiếu nguyên âm: nhiều nhất 3 nguyên âm, ít nhất 1 nguyên âm',
                  hybrid: 'Âm tiết có thể thiếu phụ âm, KHÔNG thể thiếu nguyên âm (từ 1 đến 3 nguyên âm liên tiếp)',
                },
                example: { zh: '3元音：iao、iou、uai、uei ｜ 1元音：i(衣)、u(乌)、e(鹅)', pinyin: 'iao/iou/uai/uei; i/u/e.', vi: '3 nguyên âm: iao, iou, uai, uei ｜ 1 nguyên âm: i (衣), u (乌), e (鹅)', hybrid: 'VD: 3 nguyên âm (iao/iou/uai/uei) ｜ 1 nguyên âm (i 衣 / u 乌 / e 鹅)' },
              },
              {
                id: 'ch1-1-1-3-1-c2',
                tag: '(2)',
                title: { zh: '没有复辅音', pinyin: 'Méiyǒu fùfǔyīn', vi: 'Không có phụ âm kép', hybrid: '(2) 没有复辅音' },
                core: {
                  zh: '现代汉语音节内不存在两个或以上辅音连续出现（有复韵母但无复辅音）',
                  pinyin: 'Bù cúnzài liǎng gè yǐshàng fǔyīn liánxù chūxiàn.',
                  vi: 'Trong 1 âm tiết không có ≥ 2 phụ âm đứng liền nhau (chú ý chữ ghép đôi chỉ là 1 âm tố)',
                  hybrid: 'Không có ≥ 2 phụ âm liền nhau trong 1 âm tiết (có nguyên âm kép, không có phụ âm kép)',
                },
                example: {
                  zh: 'rén 中 r 与 n 被 e 隔开；zh / ch / sh / ng 是“两字母记一音素”，不是复辅音！',
                  pinyin: 'rén; zh/ch/sh/ng bú shì fùfǔyīn.',
                  vi: 'rén có r-n tách bởi e; zh, ch, sh, ng là 2 chữ cái ghi 1 âm tố, KHÔNG phải phụ âm kép!',
                  hybrid: 'Bẫy: rén (r và n tách bởi e) ｜ zh / ch / sh / ng = 2 chữ ghi 1 âm tố (KHÔNG phải phụ âm kép!)',
                },
                tone: 'negative',
              },
              {
                id: 'ch1-1-1-3-1-c3',
                tag: '(3)',
                title: { zh: '有声调', pinyin: 'Yǒu shēngdiào', vi: 'Có thanh điệu', hybrid: '(3) 有声调' },
                core: {
                  zh: '声调是音节必备成分，声韵相同时靠声调区别意义，且具抑扬起伏的韵律美',
                  pinyin: 'Měi gè yīnjié dōu yǒu shēngdiào, qūbié yìyì.',
                  vi: 'Thanh điệu bắt buộc ở mọi âm tiết, phân biệt nghĩa khi thanh-vận giống nhau và tạo nhịp điệu trầm bổng',
                  hybrid: 'Bắt buộc ở mọi âm tiết · Phân biệt nghĩa khi trùng thanh-vận · Tạo nhạc tính',
                },
                example: { zh: 'mǎi (买) vs mài (卖)；韵律美：标新立异、风和日丽', pinyin: 'mǎi vs mài.', vi: 'mǎi (mua) ≠ mài (bán); Nhạc tính: 标新立异, 风和日丽', hybrid: 'VD: mǎi (买) ≠ mài (卖) ｜ 标新立异 · 风和日丽' },
                tone: 'positive',
              },
            ],
          },
          {
            id: 'ch1-1-1-3-2',
            code: '1.1.3.2',
            pageTag: 'P.11–12',
            title: { zh: '现代汉语特点 · 词汇方面', pinyin: 'Cíhuì tèdiǎn', vi: 'Đặc điểm tiếng Hán · Từ vựng', hybrid: '1.1.3.2 词汇特点 (3 điểm chuẩn sách)' },
            badge: { zh: '3特点', vi: '3 điểm' },
            columns: 3,
            cards: [
              {
                id: 'ch1-1-1-3-2-c1',
                tag: '(1)',
                title: { zh: '双音节词占优势', pinyin: 'Shuāngyīnjiécí zhàn yōushì', vi: 'Từ song âm tiết chiếm ưu thế', hybrid: '(1) 双音节词占优势' },
                core: {
                  zh: '前9,000高频词中：单音节 2,400、多音节 6,600（其中双音节 6,285）；单音节与长多音节均向双音节靠拢',
                  pinyin: '9,000 cí zhōng shuāngyīnjiécí zhàn 6,285.',
                  vi: 'Trong 9.000 từ phổ biến: đơn âm 2.400, đa âm 6.600 (song âm 6.285). Cả từ cổ đơn âm và từ dài đều xu hướng song âm hóa',
                  hybrid: '9.000 từ tần suất cao → song âm 6.285 (đơn 2.400) ｜ Cổ đơn âm & từ dài đều chuyển sang 2 âm tiết',
                },
                example: {
                  zh: '民→人民、月→月亮、石→石头、习→学习；超级市场→超市、文学艺术→文艺、彩色电视机→彩电',
                  pinyin: 'rénmín, yuèliang, chāoshì, wényì, cǎidiàn.',
                  vi: '民→人民, 月→月亮, 习→学习; Rút gọn: 超级市场→超市, 文学艺术→文艺, 彩色电视机→彩电',
                  hybrid: 'VD: 民→人民 · 月→月亮 · 习→学习 ｜ Rút gọn: 超级市场→超市 · 彩色电视机→彩电',
                },
              },
              {
                id: 'ch1-1-1-3-2-c2',
                tag: '(2)',
                title: { zh: '构词方式灵活多样', pinyin: 'Gòucí fāngshì línghuó duōyàng', vi: 'Cấu tạo từ linh hoạt đa dạng', hybrid: '(2) 构词方式灵活多样' },
                core: {
                  zh: '广泛利用词根+词根、词根+词缀及重叠、轻声、儿化构成新词，变换语序或轻重音即可区别词义',
                  pinyin: 'Cígēn+cígēn, cígēn+cízhuì, chóngdié, qīngshēng, érhuà.',
                  vi: 'Kết hợp căn+căn, căn+phụ tố, láy, khinh thanh, nhi hóa; đảo trật tự hoặc đổi thanh nhẹ tạo từ khác nghĩa',
                  hybrid: '词根+词根 / 词缀 · 重叠 · 轻声 · 儿化 (đổi trật tự hoặc đọc thanh nhẹ → nghĩa khác)',
                },
                example: {
                  zh: '青年/年青、兄弟/弟兄、第一、木头；干事 gànshì(做事)/gànshi(办事人)；买卖 mǎimài(买和卖)/mǎimai(商业)',
                  pinyin: 'gànshì/gànshi; mǎimài/mǎimai.',
                  vi: '青年/年青; 干事 gànshì (làm việc) / gànshi (cán sự); 买卖 mǎimài (mua bán) / mǎimai (việc buôn bán)',
                  hybrid: 'VD: 青年/年青 · 兄弟/弟兄 · 木头 ｜ 干事 gànshì/gànshi · 买卖 mǎimài/mǎimai',
                },
              },
              {
                id: 'ch1-1-1-3-2-c3',
                tag: '(3)',
                title: { zh: '汉语词汇有丰富的源泉', pinyin: 'Hànyǔ cíhuì yǒu fēngfù de yuánquán', vi: 'Nguồn từ vựng phong phú', hybrid: '(3) 词汇有丰富的源泉' },
                core: {
                  zh: '不断吸收古语词、方言词和外来词充实自己，因此词汇是语言三要素中最为活跃的因素',
                  pinyin: 'Xīshōu gǔyǔcí, fāngyáncí hé wàiláicí.',
                  vi: 'Liên tục hấp thu từ cổ ngữ, phương ngôn và ngoại lai; là yếu tố biến đổi nhanh nhất trong 3 yếu tố ngôn ngữ',
                  hybrid: '3 nguồn bổ sung: 古语词 · 方言词 · 外来词 ｜ Yếu tố biến đổi nhanh nhất trong 3 yếu tố ★',
                },
                example: {
                  zh: '古语(苟/科举/光临)；方言(靓/尴尬/大腕/炒鱿鱼)；外来(哈达/戈壁/茉莉/卡车/俱乐部/可口可乐)',
                  pinyin: 'kējǔ, gāngà, kāchē, kěkǒukělè.',
                  vi: 'Cổ(苟, 科举, 光临); Phương ngôn(靓, 尴尬, 大腕); Ngoại lai(哈达, 戈壁, 茉莉, 卡车, 俱乐部, 可口可乐)',
                  hybrid: '古语(科举/光临) · 方言(靓/尴尬/炒鱿鱼) · 外来(哈达/戈壁/卡车/可口可乐)',
                },
                tone: 'accent',
              },
            ],
          },
          {
            id: 'ch1-1-1-3-3',
            code: '1.1.3.3',
            pageTag: 'P.12–13',
            title: { zh: '现代汉语特点 · 语法方面', pinyin: 'Yǔfǎ tèdiǎn', vi: 'Đặc điểm tiếng Hán · Ngữ pháp', hybrid: '1.1.3.3 语法特点 (3 điểm chuẩn sách)' },
            badge: { zh: '最显著考点', vi: 'Trọng tâm' },
            definition: {
              zh: '同印欧语相比，现代汉语语法最显著的特点是“缺乏严格意义上的形态变化”（P.12 · P.15 #10）',
              pinyin: 'Zuì xiǎnzhù tèdiǎn: quēfá yángé yìyì shàng de xíngtài biànhuà.',
              vi: 'So với ngữ hệ Ấn-Âu, đặc điểm nổi bật nhất của ngữ pháp tiếng Hán là THIẾU BIẾN ĐỔI HÌNH THÁI (chia thì/giống/số/cách)',
              hybrid: 'Đặc điểm nổi bật nhất vs Ấn-Âu = 缺乏严格意义上的形态变化 ★.',
            },
            columns: 3,
            cards: [
              {
                id: 'ch1-1-1-3-3-c1',
                tag: '(1)',
                title: { zh: '主要用语序和虚词表达语法意义', pinyin: 'Yǔxù hé xūcí biǎodá yǔfǎ yìyì', vi: 'Dùng Trật tự từ & Hư từ là chính', hybrid: '(1) 主要运用语序和虚词' },
                core: {
                  zh: '不依赖形态变化，主要靠语序前后和虚词搭配表达不同的语法关系与意义',
                  pinyin: 'Kào yǔxù hé xūcí biǎodá yǔfǎ guānxì.',
                  vi: 'Không dựa biến đổi hình thái mà dùng trật tự từ và hư từ để biểu thị quan hệ ngữ pháp',
                  hybrid: 'Không biến đổi hình thái → dùng 语序 (trật tự) & 虚词 (hư từ) phân biệt quan hệ',
                },
                example: {
                  zh: '语序：发展工业 vs 工业发展 ｜ 虚词：我的母亲 vs 我和母亲 vs 我或者母亲',
                  pinyin: 'fāzhǎn gōngyè vs gōngyè fāzhǎn.',
                  vi: 'Trật tự: 发展工业 ≠ 工业发展; Hư từ: 我的母亲 ≠ 我和母亲 ≠ 我或者母亲',
                  hybrid: 'VD: 发展工业 ≠ 工业发展 ｜ 我的母亲 ≠ 我和母亲 ≠ 我或者母亲',
                },
                tone: 'positive',
              },
              {
                id: 'ch1-1-1-3-3-c2',
                tag: '(2)',
                title: { zh: '词类与句法成分不存在一一对应', pinyin: 'Cílèi yǔ jùfǎ chéngfèn bù yīyī duìyìng', vi: 'Từ loại & Thành phần câu không đối ứng 1-1', hybrid: '(2) 词类与句法成分非一一对应' },
                core: {
                  zh: '印欧语大体一类词充当一类成分；汉语同一类词可任多种成分，同一成分也可由多类词充当',
                  pinyin: 'Tóng yī cílèi kě chōngdāng duōzhǒng chéngfèn.',
                  vi: 'Trái với Ấn-Âu, cùng 1 từ loại tiếng Hán làm được nhiều thành phần câu (VD động từ làm chủ/tân ngữ), 1 thành phần do nhiều từ loại làm',
                  hybrid: '1 từ loại làm nhiều thành phần · 1 thành phần do nhiều từ loại đảm nhiệm (trái với Ấn-Âu)',
                },
                example: {
                  zh: '动词作主/宾语：“跑步是很好的减肥方法”“她很喜欢跑步”；名词作定语：“木头房子”',
                  pinyin: 'Pǎobù (dòngcí zuò zhǔ/bīnyǔ); mùtou fángzi.',
                  vi: '跑步 (động từ làm chủ ngữ/tân ngữ); 木头房子 (danh từ làm định ngữ)',
                  hybrid: 'VD: 跑步 [V làm S/O] · 木头房子 [N làm định ngữ] · 主/宾语 có thể là N/V/Adj',
                },
              },
              {
                id: 'ch1-1-1-3-3-c3',
                tag: '(3)',
                title: { zh: '量词和语气词非常丰富', pinyin: 'Liàngcí hé yǔqìcí fēngfù', vi: 'Lượng từ & Từ ngữ khí rất phong phú', hybrid: '(3) 量词和语气词非常丰富' },
                core: {
                  zh: '既有专用量词又有借用量词；句尾选用不同语气词能细腻表达不同语义和语气',
                  pinyin: 'Zhuānyòng/jièyòng liàngcí; yǔqìcí.',
                  vi: 'Có cả lượng từ chuyên dụng và lượng từ mượn tạm; các từ ngữ khí cuối câu biểu đạt sắc thái tinh tế',
                  hybrid: 'Lượng từ (专用 + 借用) & 语气词 cuối câu rất phong phú',
                },
                example: {
                  zh: '专用：一件衣服、说一遍 ｜ 借用：一头汗、一车人、砍一刀、住一天 ｜ 语气：你看（吗/吧/呢/了）',
                  pinyin: 'yī jiàn yīfu, yī tóu hàn, kǎn yī dāo.',
                  vi: 'Chuyên dụng: 一件衣服, 说一遍; Mượn: 一头汗, 砍一刀, 住一天; Ngữ khí: 你看(吗/吧/呢/了)',
                  hybrid: 'Chuyên(一件衣服/说一遍) · Mượn(一头汗/一车人/砍一刀) · Ngữ khí(吗/吧/呢/了)',
                },
              },
            ],
          },
        ],
      },
    },

    // =========================================================================
    // 1.2 课程的教学目的和内容 (P.14)
    // =========================================================================
    {
      id: 'ch1-s2',
      pageTag: 'P.14–15',
      title: {
        zh: '1.2 课程的教学目的和内容',
        pinyin: '1.2 Kèchéng de jiàoxué mùdì hé nèiróng',
        vi: '1.2 Mục đích giảng dạy & Nội dung môn học (P.14–15)',
      },
      summary: {
        zh: '本课程面向汉语言及汉语师范本科生，系统讲授现代汉语“一、绪论，二、语音，三、文字，四、词汇”四大部分，提升理解、分析及运用能力。',
        pinyin: 'Xìtǒng jiǎngshòu Xùlùn, Yǔyīn, Wénzì, Cíhuì sì dà bùfèn.',
        vi: 'Trang bị lý thuyết hệ thống 4 phần (Mở đầu, Ngữ âm, Văn tự, Từ vựng) nhằm nâng cao năng lực hiểu, phân tích và vận dụng tiếng Hán.',
        hybrid: 'Môn học gồm 4 phần (P.14): 一、绪论 · 二、语音 · 三、文字 · 四、词汇 + quan hệ văn hóa chữ Hán.',
      },
      points: [
        {
          zh: '课程目的：结合适度练习，提高对现代汉语语音、文字、词汇的理解、分析与运用能力，为语言文字工作、汉语教学和研究打下基础。',
          pinyin: 'Tígāo lǐjiě, fēnxī jí yùnyòng nénglì.',
          vi: 'Nâng cao năng lực hiểu, phân tích và vận dụng; đặt nền móng cho công tác giảng dạy, nghiên cứu và biên dịch ngôn ngữ.',
        },
        {
          zh: '汉字文化圈特别关系（P.15 填空 #9）：越南语、日语、朝鲜语同汉语关系尤为特殊，都吸收过大量汉语词并在汉语基础上产生新词。',
          pinyin: 'Yuènányǔ, Rìyǔ, Cháoxiǎnyǔ tóng Hànyǔ guānxì yóuwéi tèshū.',
          vi: 'Liên hệ (P.15 điền #9): Tiếng Việt, tiếng Nhật (日本), tiếng Triều Tiên đều tiếp thu lượng lớn từ Hán và tạo từ mới trên nền chữ Hán.',
        },
      ],
      structured: {
        quickAnchor: {
          title: {
            zh: '1.2 课程目的与四大板块 10秒速记',
            pinyin: '1.2 Sùjì kuàngjià',
            vi: 'Khung nhớ nhanh 1.2 (P.14–15)',
            hybrid: 'Khung nhớ nhanh 1.2 (4 phần giáo trình):',
          },
          lines: [
            {
              label: { zh: '四大内容', pinyin: 'Sì dà nèiróng', vi: '4 phần chính', hybrid: '4 Phần giáo trình' },
              formula: {
                zh: '一、绪论（概貌/方言/特点） · 二、语音（声韵调音变） · 三、文字（性质/演变/六书/结构） · 四、词汇（构词/词义/熟语）',
                pinyin: 'Xùlùn · Yǔyīn · Wénzì · Cíhuì.',
                vi: '1. Mở đầu · 2. Ngữ âm · 3. Văn tự · 4. Từ vựng',
                hybrid: '① 绪论 · ② 语音 (trọng tâm ★) · ③ 文字 · ④ 词汇 (trọng tâm ★)',
              },
            },
            {
              label: { zh: '汉字文化圈', pinyin: 'Hànzì wénhuàquān', vi: 'Vòng văn hóa Hán', hybrid: 'Quan hệ đặc biệt (P.15 #9)' },
              formula: {
                zh: '越南语 · 日本语（日语） · 朝鲜语 ← 吸收大量汉语词并衍生新词',
                pinyin: 'Yuènányǔ, Rìběnyǔ, Cháoxiǎnyǔ.',
                vi: 'Tiếng Việt · Tiếng Nhật · Tiếng Triều Tiên tiếp thu nhiều từ Hán',
                hybrid: '越南语 · 日本语 · 朝鲜语 (điền từ P.15 #9 = “日本”)',
              },
            },
          ],
        },
        blocks: [
          {
            id: 'ch1-1-2-1',
            code: '1.2',
            pageTag: 'P.14',
            title: { zh: '课程四大部分及核心目标', pinyin: 'Kèchéng sì dà bùfèn', vi: '4 phần nội dung môn học theo giáo trình', hybrid: '1.2 四大部分内容 (Cấu trúc toàn sách)' },
            badge: { zh: '4部分', vi: '4 phần' },
            columns: 2,
            cards: [
              {
                id: 'ch1-1-2-1-c1',
                tag: '一、绪论',
                title: { zh: '第一部分：绪论（P.9–18）', pinyin: 'Xùlùn', vi: 'Phần 1: Mở đầu', hybrid: '一、绪论 (P.9–18)' },
                core: {
                  zh: '介绍现代汉语基本概念、共同语——普通话、七大方言区及语音/词汇/语法主要特点',
                  pinyin: 'Gàiniàn, Pǔtōnghuà, fāngyán, tèdiǎn.',
                  vi: 'Khái niệm tiếng Hán hiện đại, Phổ thông thoại, 7 vùng phương ngôn & 3 nhóm đặc điểm lớn',
                  hybrid: 'Khái niệm · 普通话 · 七大方言区 · Đặc điểm 语音/词汇/语法',
                },
              },
              {
                id: 'ch1-1-2-1-c2',
                tag: '二、语音 ★',
                title: { zh: '第二部分：语音（P.19–67）', pinyin: 'Yǔyīn', vi: 'Phần 2: Ngữ âm (Trọng tâm nặng)', hybrid: '二、语音 ★ (P.19–67)' },
                core: {
                  zh: '语音学基本知识与普通话语音系统（声母/韵母/声调/音节/音变/语调），掌握发音与语音分析',
                  pinyin: 'Yǔyīn xìtǒng yǔ yǔyīn fēnxī.',
                  vi: 'Cơ sở ngữ âm học & hệ thống ngữ âm Phổ thông thoại (thanh/vận/điệu/âm tiết/biến âm/ngữ điệu)',
                  hybrid: 'Thanh · Vận · Điệu · Âm tiết · Pinyin · Biến âm · Ngữ điệu',
                },
                tone: 'accent',
              },
              {
                id: 'ch1-1-2-1-c3',
                tag: '三、文字',
                title: { zh: '第三部分：文字（P.68–100）', pinyin: 'Wénzì', vi: 'Phần 3: Văn tự', hybrid: '三、文字 (P.68–100)' },
                core: {
                  zh: '汉字的性质特点、字体形成演变、六书造字法、结构与笔顺、整理与标准化',
                  pinyin: 'Xìngzhì, zìtǐ yǎnbiàn, liùshū, jiégòu.',
                  vi: 'Tính chất, ưu nhược điểm chữ Hán, diễn biến thể chữ, Lục thư, cấu trúc-bút thuận & Tứ định',
                  hybrid: 'Tính chất · Diễn biến thể chữ · 六书 · Cấu trúc & Bút thuận · 四定',
                },
              },
              {
                id: 'ch1-1-2-1-c4',
                tag: '四、词汇 ★',
                title: { zh: '第四部分：词汇（P.101–172）', pinyin: 'Cíhuì', vi: 'Phần 4: Từ vựng (Trọng tâm nặng)', hybrid: '四、词汇 ★ (P.101–172)' },
                core: {
                  zh: '词汇特点、词的构造、词义与语义场（同义/反义）、词汇来源、熟语及规范发展',
                  pinyin: 'Cí de gòuzào, cíyì, shúyǔ, guīfàn.',
                  vi: 'Hình vị & từ, cấu tạo từ, nghĩa từ & trường nghĩa (đồng/trái nghĩa), thành phần từ vựng, thục ngữ & chuẩn hóa',
                  hybrid: '语素 · 构词法 · 词义与聚合(同/反义) · 基本/一般词汇 · 熟语 · 规范',
                },
                tone: 'accent',
              },
            ],
            trap: {
              zh: 'P.15 填空第 9 题：“越南语、______语、朝鲜语同汉语关系尤为特殊” → 标准填“日本”（日语）。',
              pinyin: 'Yuènányǔ, Rìběnyǔ, Cháoxiǎnyǔ.',
              vi: 'Bẫy điền từ P.15 #9: Khoảng trống trước chữ “语” sách điền là “日本” (日本语).',
              hybrid: 'Bẫy P.15 #9: 越南语、__日本__语、朝鲜语 (lưu ý chỗ trống sách đáp án ghi “日本”).',
            },
          },
        ],
      },
    },
  ],
  mindmap: {
    id: 'ch1-root',
    label: { zh: '第一章：绪论', pinyin: 'Dì yī zhāng: Xùlùn', vi: 'Chương 1: Mở đầu' },
    detail: {
      zh: '按教材结构分 1.1 现代汉语简介（普通话三标准、七大方言及南京话/平话、语词法9特点）与 1.2 课程目的内容。',
      pinyin: '1.1 Xiàndài Hànyǔ jiǎnjiè hé 1.2 Kèchéng nèiróng.',
      vi: 'Theo đúng mục lục sách: 1.1 Giới thiệu tiếng Hán hiện đại (Phổ thông thoại, 7 phương ngôn, đặc điểm 3 mặt) & 1.2 Mục đích, nội dung môn học.',
    },
    children: [
      {
        id: 'ch1-m1',
        label: { zh: '1.1.1 普通话（共同语）', pinyin: '1.1.1 Pǔtōnghuà', vi: '1.1.1 Phổ thông thoại' },
        detail: {
          zh: '狭义现代汉语 = 普通话；广义 = 普通话 + 各方言。注意：北京话 ≠ 普通话（不含北京土音）。',
          pinyin: 'Xiáyì = Pǔtōnghuà; Běijīnghuà ≠ Pǔtōnghuà.',
          vi: 'Nghĩa hẹp = Phổ thông thoại; Tiếng Bắc Kinh ≠ Phổ thông thoại (không gồm thổ âm).',
        },
        children: [
          {
            id: 'ch1-m1-1',
            label: { zh: '语音：以北京语音为标准音', pinyin: 'Yǔyīn: Běijīng yǔyīn', vi: 'Âm chuẩn: Ngữ âm Bắc Kinh' },
            detail: {
              zh: '不包括北京话中的土音和部分特殊轻声儿化。',
              pinyin: 'Bù bāokuò Běijīnghuà zhōng de tǔyīn.',
              vi: 'Không bao gồm âm thổ ngữ Bắc Kinh.',
            },
          },
          {
            id: 'ch1-m1-2',
            label: { zh: '词汇：以北方话为基础方言', pinyin: 'Cíhuì: Běifānghuà', vi: 'Cơ sở: Tiếng Bắc Phương' },
            detail: {
              zh: '不排斥吸收其他方言中有用的词语（如：尴尬、名堂）；推广普通话不以消灭方言为前提。',
              pinyin: 'Bù páichì xīshōu qítā fāngyán yǒuyòng cíyǔ.',
              vi: 'Không bài xích từ hữu ích từ phương ngôn khác; không nhằm xóa bỏ phương ngôn.',
            },
          },
          {
            id: 'ch1-m1-3',
            label: { zh: '语法：典范的现代白话文著作', pinyin: 'Yǔfǎ: Xiàndài báihuàwén', vi: 'Ngữ pháp: Bạch thoại hiện đại mẫu mực' },
            detail: {
              zh: '须是一般规范用例；注意教材 P.164 #8 把《水浒传》《红楼梦》标为 √。',
              pinyin: 'Yībān guīfàn yònglì; zhùyì P.164 #8.',
              vi: 'Lấy cách dùng chuẩn mực phổ biến; chú ý đáp án P.164 #8 đánh √ cho Thủy Hử/Hồng Lâu Mộng.',
            },
          },
        ],
      },
      {
        id: 'ch1-m2',
        label: { zh: '1.1.2 七大方言区（主要差别：语音）', pinyin: '1.1.2 Qī dà fāngyánqū', vi: '1.1.2 Bảy vùng phương ngôn' },
        detail: {
          zh: '北方方言分布最广、人数最多（>70%）；平话使用人数最少；各方言主要差别是语音差别。',
          pinyin: 'Běifāng (>70%) zuì duō; Pínghuà zuì shǎo; zhǔyào chābié shì yǔyīn.',
          vi: 'Bắc Phương đông nhất (>70%); Bình thoại ít nhất; khác biệt chủ yếu là ngữ âm.',
        },
        children: [
          {
            id: 'ch1-m2-1',
            label: { zh: '北方(北京/南京 >70%) · 吴(上海 8.4%)', pinyin: 'Běifāng(Běijīng/Nánjīng) · Wú(Shànghǎi)', vi: 'Bắc Phương (BK/Nam Kinh) · Ngô (Thượng Hải)' },
            detail: {
              zh: '常考易错：南京话虽在江南，但属于北方方言（镇江以上至九江沿江地带）！',
              pinyin: 'Chángkǎo yìcuò: Nánjīnghuà shǔyú Běifāng fāngyán!',
              vi: 'Hay thi: Tiếng Nam Kinh thuộc phương ngôn Bắc Phương!',
            },
          },
          {
            id: 'ch1-m2-2',
            label: { zh: '湘(长沙 5%) · 赣(南昌 2.4%) · 客家(梅县 4%)', pinyin: 'Xiāng(Chángshā) · Gàn(Nánchāng) · Kèjiā(Méixiàn)', vi: 'Tương (Trường Sa) · Cám (Nam Xương) · Khách Gia (Mai Huyện)' },
            detail: {
              zh: '客家方言代表话：广东梅县话；赣方言代表：南昌话；湘方言代表：长沙话。',
              pinyin: 'Kèjiā: Méixiànhuà; Gàn: Nánchānghuà; Xiāng: Chángshāhuà.',
              vi: 'Khách Gia: Mai Huyện; Cám: Nam Xương; Tương: Trường Sa.',
            },
          },
          {
            id: 'ch1-m2-3',
            label: { zh: '闽(教材列福州/厦门 4.2%) · 粤(广州 5%)', pinyin: 'Mǐn(Fúzhōu/Xiàmén) · Yuè(Guǎngzhōu)', vi: 'Mân (Phúc Châu/Hạ Môn) · Việt (Quảng Châu)' },
            detail: {
              zh: '闽方言分布于福建、台湾及南洋华侨；粤方言分布于广东、广西东南部、港澳及海外华侨。',
              pinyin: 'Mǐn: Fújiàn, Táiwān; Yuè: Guǎngdōng, Guǎngxī dōngnán, Gǎng-Ào.',
              vi: 'Mân: Phúc Kiến, Đài Loan; Việt: Quảng Đông, Đông Nam Quảng Tây, Hồng Kông, Ma Cao.',
            },
          },
        ],
      },
      {
        id: 'ch1-m3',
        label: { zh: '1.1.3 现代汉语三大特点', pinyin: '1.1.3 Sān dà tèdiǎn', vi: '1.1.3 Ba đặc điểm lớn' },
        detail: {
          zh: '简答题高频考点：从语音（3）、词汇（3）、语法（3）三方面说明。',
          pinyin: 'Jiǎndátí gāopín kǎodiǎn.',
          vi: 'Câu hỏi tự luận ngắn hay ra: trình bày 3 mặt Ngữ âm, Từ vựng, Ngữ pháp.',
        },
        children: [
          {
            id: 'ch1-m3-1',
            label: { zh: '语音：元音占优 · 无复辅音 · 有声调', pinyin: 'Yǔyīn: Yuányīn zhànyōu · wú fùfǔyīn · yǒu shēngdiào', vi: 'Ngữ âm: Nguyên âm ưu thế · Không phụ âm kép · Có thanh điệu' },
            detail: {
              zh: '音节不能少元音（1–3个）；zh/ch/sh/ng 是单音素不是复辅音；每个音节都有声调。',
              pinyin: 'Yuányīn 1–3 gè; zh/ng bú shì fùfǔyīn; yǒu shēngdiào.',
              vi: 'Không thể thiếu nguyên âm (1–3 âm); zh/ch/sh/ng là 1 âm tố; mỗi âm tiết đều có thanh điệu.',
            },
          },
          {
            id: 'ch1-m3-2',
            label: { zh: '词汇：双音节优 · 构词活 · 源泉丰富', pinyin: 'Cíhuì: Shuāngyīnjié · gòucí huó · yuánquán fēng', vi: 'Từ vựng: Song âm ưu thế · Cấu tạo linh hoạt · Nguồn phong phú' },
            detail: {
              zh: '9,000词中双音节6,285；构词灵活（词序/轻声变义）；吸收古语/方言/外来词，最活跃。',
              pinyin: 'Shuāngyīnjié 6,285; cíhuì zài sān yàosù zhōng zuì huóyuè.',
              vi: '6.285/9.000 từ là song âm; từ vựng biến đổi nhanh nhất trong 3 yếu tố.',
            },
          },
          {
            id: 'ch1-m3-3',
            label: { zh: '语法：语序虚词 · 无1-1对应 · 量词语气词丰', pinyin: 'Yǔfǎ: Yǔxù xūcí · fēi 1-1 · liàng/yǔqìcí', vi: 'Ngữ pháp: Trật tự & hư từ · Không 1-1 · Lượng & ngữ khí' },
            detail: {
              zh: '缺乏形态变化（最显著）；靠语序与虚词；词类与成分不一一对应；专用与借用量词、语气词丰富。',
              pinyin: 'Quēfá xíngtài biànhuà; yǔxù xūcí; liàngcí yǔqìcí.',
              vi: 'Thiếu biến đổi hình thái (nổi bật nhất); dùng trật tự từ & hư từ; lượng từ & từ ngữ khí phong phú.',
            },
          },
        ],
      },
      {
        id: 'ch1-m4',
        label: { zh: '1.2 课程内容（四块）与越日朝关系', pinyin: '1.2 Kèchéng nèiróng', vi: '1.2 Nội dung môn học (4 phần)' },
        detail: {
          zh: '绪论、语音、文字、词汇四部分；越南语、日本语、朝鲜语吸收大量汉语词并衍生新词。',
          pinyin: 'Xùlùn, Yǔyīn, Wénzì, Cíhuì.',
          vi: '4 phần: Mở đầu, Ngữ âm, Văn tự, Từ vựng; Tiếng Việt, Nhật, Triều Tiên quan hệ sâu với tiếng Hán.',
        },
      },
    ],
  },
};
