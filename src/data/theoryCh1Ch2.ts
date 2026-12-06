import { ChapterTheory } from '../types/study';

export const CH1_THEORY: ChapterTheory = {
  chapter: 1,
  title: {
    zh: '第一章：绪论',
    pinyin: 'Dì yī zhāng: Xùlùn',
    vi: 'Chương 1: Mở đầu (Tổng quan về Tiếng Hán hiện đại)',
  },
  subtitle: {
    zh: '普通话、七大方言与现代汉语特点',
    pinyin: 'Pǔtōnghuà, qī dà fāngyán yǔ xiàndài Hànyǔ tèdiǎn',
    vi: 'Phổ thông thoại, 7 vùng phương ngôn & Đặc điểm tiếng Hán hiện đại',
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
    {
      id: 'ch1-s1',
      title: {
        zh: '1.1 现代汉语与普通话',
        pinyin: '1.1 Xiàndài Hànyǔ yǔ Pǔtōnghuà',
        vi: '1.1 Tiếng Hán hiện đại và Phổ thông thoại',
      },
      summary: {
        zh: '现代汉语有广义和狭义两种理解：广义指现代汉民族各种方言和共同语；狭义指现代汉民族共同语——普通话。',
        pinyin: 'Xiàndài Hànyǔ yǒu guǎngyì hé xiáyì liǎng zhǒng lǐjiě: guǎngyì zhǐ xiàndài Hàn mínzú gè zhǒng fāngyán hé gòngtóngyǔ; xiáyì zhǐ xiàndài Hàn mínzú gòngtóngyǔ — Pǔtōnghuà.',
        vi: 'Tiếng Hán hiện đại có nghĩa rộng (bao gồm phổ thông thoại và các phương ngôn) và nghĩa hẹp (chỉ ngôn ngữ chung của dân tộc Hán: Phổ thông thoại).',
      },
      points: [
        {
          zh: '普通话的“三标准”：以北京语音为标准音，以北方话为基础方言，以典范的现代白话文著作为语法规范。',
          pinyin: 'Pǔtōnghuà de "sān biāozhǔn": yǐ Běijīng yǔyīn wéi biāozhǔn yīn, yǐ Běifānghuà wéi jīchǔ fāngyán, yǐ diǎnfàn de xiàndài báihuàwén zhùzuò wéi yǔfǎ guīfàn.',
          vi: '3 tiêu chuẩn của Phổ thông thoại: lấy âm Bắc Kinh làm âm chuẩn, lấy tiếng Bắc Phương làm phương ngôn cơ sở, lấy tác phẩm bạch thoại hiện đại mẫu mực làm quy phạm ngữ pháp.',
        },
        {
          zh: '语言从结构上说是音义结合的符号系统；从功能上说是人类最重要的交际工具和思维工具。',
          pinyin: 'Yǔyán cóng jiégòu shàng shuō shì yīn yì jiéhé de fúhào xìtǒng; cóng gōngnéng shàng shuō shì rénlèi zuì zhòngyào de jiāojì gōngjù hé sīwéi gōngjù.',
          vi: 'Về cấu trúc, ngôn ngữ là hệ thống ký hiệu kết hợp âm-nghĩa; về chức năng, là công cụ giao tiếp và tư duy quan trọng nhất của con người.',
        },
      ],
      comparison: {
        leftTitle: { zh: '普通话（共同语）', pinyin: 'Pǔtōnghuà', vi: 'Phổ thông thoại (Chuẩn)' },
        rightTitle: { zh: '北京话 / 地方方言', pinyin: 'Běijīnghuà / Fāngyán', vi: 'Tiếng Bắc Kinh / Phương ngôn' },
        rows: [
          [
            { zh: '以北京语音为标准音（不含土音）', pinyin: 'Bù hán tǔyīn', vi: 'Âm Bắc Kinh chuẩn (bỏ thổ âm)' },
            { zh: '包含北京地方土音与特殊儿化', pinyin: 'Hán Běijīng tǔyīn', vi: 'Có thổ âm & nhi hóa địa phương' },
          ],
          [
            { zh: '全国汉民族共同语（规范统一）', pinyin: 'Mínzú gòngtóngyǔ', vi: 'Ngôn ngữ chung toàn dân tộc' },
            { zh: '地域分支（七大方言区）', pinyin: 'Dìyù fēnzhī', vi: 'Phân nhánh địa phương (7 vùng)' },
          ],
        ],
      },
      examTrap: {
        zh: '注意：北京话 ≠ 普通话！“以北京语音为标准音”并不等于北京话中的所有语音成分（如土音）都是标准音；同样，《水浒传》《红楼梦》是古代白话，不是“现代白话文著作”。',
        pinyin: 'Zhùyì: Běijīnghuà ≠ Pǔtōnghuà! "Yǐ Běijīng yǔyīn wéi biāozhǔn yīn" bìng bù děngyú Běijīnghuà zhōng de suǒyǒu yǔyīn chéngfèn dōu shì biāozhǔn yīn; tóngyàng, "Shuǐhǔzhuàn" "Hónglóumèng" shì gǔdài báihuà, bù shì "xiàndài báihuàwén zhùzuò".',
        vi: 'Bẫy đề thi: Tiếng Bắc Kinh KHÔNG PHẢI là Phổ thông thoại! Không phải mọi âm Bắc Kinh (như âm thổ ngữ) đều là âm chuẩn. Thủy Hử, Hồng Lâu Mộng là bạch thoại cổ đại, không phải hiện đại.',
      },
    },
    {
      id: 'ch1-s2',
      title: {
        zh: '1.2 现代汉语七大方言区',
        pinyin: '1.2 Xiàndài Hànyǔ qī dà fāngyánqū',
        vi: '1.2 Bảy vùng phương ngôn lớn của Tiếng Hán hiện đại',
      },
      summary: {
        zh: '汉语方言主要分为七大方言区，其中北方方言分布最广、使用人数最多；平话使用人数最少。',
        pinyin: 'Hànyǔ fāngyán zhǔyào fēnwéi qī dà fāngyánqū, qízhōng Běifāng fāngyán fēnbù zuì guǎng, shǐyòng rénshù zuì duō; Pínghuà shǐyòng rénshù zuì shǎo.',
        vi: 'Phương ngôn tiếng Hán chia thành 7 vùng lớn; Bắc Phương phân bố rộng và đông người dùng nhất; Bình thoại ít người dùng nhất.',
      },
      points: [
        {
          zh: '七大方言：北方方言（官话）、吴方言、湘方言、赣方言、客家方言、闽方言、粤方言。',
          pinyin: 'Qī dà fāngyán: Běifāng fāngyán (Guānhuà), Wú fāngyán, Xiāng fāngyán, Gàn fāngyán, Kèjiā fāngyán, Mǐn fāngyán, Yuè fāngyán.',
          vi: '7 phương ngôn: Bắc Phương (Quan thoại), Ngô, Tương, Cám, Khách Gia, Mân, Việt.',
        },
      ],
      table: {
        headers: [
          { zh: '方言区', pinyin: 'Fāngyánqū', vi: 'Vùng phương ngôn' },
          { zh: '代表话', pinyin: 'Dàibiǎohuà', vi: 'Tiếng đại diện' },
          { zh: '常考城市/特点', pinyin: 'Chángkǎo chéngshì', vi: 'Thành phố hay thi' },
        ],
        rows: [
          [
            { zh: '北方方言', pinyin: 'Běifāng fāngyán', vi: 'Phương ngôn Bắc Phương' },
            { zh: '北京话', pinyin: 'Běijīnghuà', vi: 'Tiếng Bắc Kinh' },
            { zh: '南京话也属于北方方言', pinyin: 'Nánjīnghuà yě shǔyú Běifāng fāngyán', vi: 'Tiếng Nam Kinh cũng thuộc Bắc Phương' },
          ],
          [
            { zh: '吴方言', pinyin: 'Wú fāngyán', vi: 'Phương ngôn Ngô' },
            { zh: '上海话 / 苏州话', pinyin: 'Shànghǎihuà / Sūzhōuhuà', vi: 'Thượng Hải / Tô Châu' },
            { zh: '保留古全浊声母', pinyin: 'Bǎoliú gǔ quánzhuó shēngmǔ', vi: 'Giữ âm đầu đục cổ' },
          ],
          [
            { zh: '湘方言', pinyin: 'Xiāng fāngyán', vi: 'Phương ngôn Tương' },
            { zh: '长沙话', pinyin: 'Chángshāhuà', vi: 'Tiếng Trường Sa' },
            { zh: '湖南地区', pinyin: 'Húnán dìqū', vi: 'Khu vực Hồ Nam' },
          ],
          [
            { zh: '赣方言', pinyin: 'Gàn fāngyán', vi: 'Phương ngôn Cám' },
            { zh: '南昌话', pinyin: 'Nánchānghuà', vi: 'Tiếng Nam Xương' },
            { zh: '江西地区', pinyin: 'Jiāngxī dìqū', vi: 'Khu vực Giang Tây' },
          ],
          [
            { zh: '客家方言', pinyin: 'Kèjiā fāngyán', vi: 'Phương ngôn Khách Gia' },
            { zh: '广东梅县话', pinyin: 'Guǎngdōng Méixiànhuà', vi: 'Mai Huyện (Quảng Đông)' },
            { zh: '客家人聚居区', pinyin: 'Kèjiārén jùjūqū', vi: 'Vùng người Khách Gia' },
          ],
          [
            { zh: '闽方言', pinyin: 'Mǐn fāngyán', vi: 'Phương ngôn Mân' },
            { zh: '厦门话 / 福州话', pinyin: 'Xiàménhuà / Fúzhōuhuà', vi: 'Hạ Môn / Phúc Châu' },
            { zh: '福建、台湾地区', pinyin: 'Fújiàn, Táiwān dìqū', vi: 'Phúc Kiến, Đài Loan' },
          ],
          [
            { zh: '粤方言', pinyin: 'Yuè fāngyán', vi: 'Phương ngôn Việt' },
            { zh: '广州话', pinyin: 'Guǎngzhōuhuà', vi: 'Tiếng Quảng Châu' },
            { zh: '广东、香港、澳门', pinyin: 'Guǎngdōng, Xiānggǎng, Àomén', vi: 'Quảng Đông, Hồng Kông, Ma Cao' },
          ],
        ],
      },
    },
    {
      id: 'ch1-s3',
      title: {
        zh: '1.3 现代汉语的主要特点',
        pinyin: '1.3 Xiàndài Hànyǔ de zhǔyào tèdiǎn',
        vi: '1.3 Đặc điểm chính của Tiếng Hán hiện đại',
      },
      summary: {
        zh: '从语音、词汇、语法三个方面把握现代汉语与印欧语的显著差异。',
        pinyin: 'Cóng yǔyīn, cíhuì, yǔfǎ sān gè fāngmiàn bǎwò xiàndài Hànyǔ yǔ Yìn-Ōuyǔ de xiǎnzhù chāyì.',
        vi: 'Nắm 3 mặt Ngữ âm, Từ vựng, Ngữ pháp tạo nên sự khác biệt giữa tiếng Hán và ngữ hệ Ấn-Âu.',
      },
      points: [
        {
          zh: '语音特点：① 没有复辅音；② 元音占优势；③ 每个音节都有声调。',
          pinyin: 'Yǔyīn tèdiǎn: ① Méiyǒu fùfǔyīn; ② Yuányīn zhàn yōushì; ③ Měi gè yīnjié dōu yǒu shēngdiào.',
          vi: 'Ngữ âm: ① Không có phụ âm kép; ② Nguyên âm chiếm ưu thế; ③ Mỗi âm tiết đều có thanh điệu.',
        },
        {
          zh: '词汇特点：① 汉语语素以单音节为基本形式；② 广泛运用复合法构成新词；③ 双音节词占优势。',
          pinyin: 'Cíhuì tèdiǎn: ① Hànyǔ yǔsù yǐ dānyīnjié wéi jīběn xíngshì; ② Guǎngfàn yùnyòng fùhéfǎ gòuchéng xīncí; ③ Shuāngyīnjiécí zhàn yōushì.',
          vi: 'Từ vựng: ① Hình vị đơn âm tiết là cơ bản; ② Dùng rộng rãi phương pháp ghép tạo từ mới; ③ Từ song âm tiết chiếm ưu thế.',
        },
        {
          zh: '语法特点：① 缺乏严格意义上的形态变化（最显著特点）；② 语序和虚词是表达语法意义的主要手段；③ 词类与句法成分不是简单的一一对应；④ 量词和语气词十分丰富。',
          pinyin: 'Yǔfǎ tèdiǎn: ① Quēfá yángé yìyì shàng de xíngtài biànhuà; ② Yǔxù hé xūcí shì biǎodá yǔfǎ yìyì de zhǔyào shǒuduàn; ③ Cílèi yǔ jùfǎ chéngfèn bù shì jiǎndān de yīyī duìyìng; ④ Liàngcí hé yǔqìcí shífēn fēngfù.',
          vi: 'Ngữ pháp: ① Thiếu biến đổi hình thái (đặc điểm nổi bật nhất so với tiếng Ấn-Âu); ② Trật tự từ và hư từ là phương tiện chính; ③ Từ loại và thành phần câu không đối ứng 1-1; ④ Lượng từ và từ ngữ khí phong phú.',
        },
      ],
    },
  ],
  mindmap: {
    id: 'ch1-root',
    label: { zh: '第一章：绪论', pinyin: 'Dì yī zhāng: Xùlùn', vi: 'Chương 1: Mở đầu' },
    detail: {
      zh: '核心考点：普通话三标准、七大方言代表话（注意南京话属北方方言）、现代汉语语音/词汇/语法三大特点。',
      pinyin: 'Héxīn kǎodiǎn: Pǔtōnghuà sān biāozhǔn, qī dà fāngyán dàibiǎohuà, sān dà tèdiǎn.',
      vi: 'Trọng tâm thi: 3 chuẩn Phổ thông thoại, đại diện 7 phương ngôn (tiếng Nam Kinh thuộc Bắc Phương), 3 đặc điểm lớn.',
    },
    children: [
      {
        id: 'ch1-m1',
        label: { zh: '普通话（共同语）', pinyin: 'Pǔtōnghuà', vi: 'Phổ thông thoại' },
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
              zh: '不排斥吸收其他方言中有用的词语（如：尴尬、名堂）。',
              pinyin: 'Bù páichì xīshōu qítā fāngyán yǒuyòng cíyǔ.',
              vi: 'Không bài xích từ hữu ích từ phương ngôn khác.',
            },
          },
          {
            id: 'ch1-m1-3',
            label: { zh: '语法：典范的现代白话文著作', pinyin: 'Yǔfǎ: Xiàndài báihuàwén', vi: 'Ngữ pháp: Bạch thoại hiện đại mẫu mực' },
            detail: {
              zh: '注意陷阱：《水浒传》《红楼梦》是古代白话文，不是现代白话文著作！',
              pinyin: 'Zhùyì xiànjǐng: "Shuǐhǔzhuàn" "Hónglóumèng" shì gǔdài báihuàwén!',
              vi: 'Bẫy đề thi: Thủy Hử, Hồng Lâu Mộng là bạch thoại cổ đại, KHÔNG phải hiện đại!',
            },
          },
        ],
      },
      {
        id: 'ch1-m2',
        label: { zh: '七大方言区（必背代表话）', pinyin: 'Qī dà fāngyánqū', vi: '7 Vùng phương ngôn' },
        detail: {
          zh: '北方方言分布最广、人数最多；平话使用人数最少。',
          pinyin: 'Běifāng fāngyán rénshù zuì duō; Pínghuà zuì shǎo.',
          vi: 'Bắc Phương đông nhất; Bình thoại ít người dùng nhất.',
        },
        children: [
          {
            id: 'ch1-m2-1',
            label: { zh: '北方(北京/南京) · 吴(上海)', pinyin: 'Běifāng(Běijīng/Nánjīng) · Wú(Shànghǎi)', vi: 'Bắc Phương (BK/Nam Kinh) · Ngô (Thượng Hải)' },
            detail: {
              zh: '常考易错：南京话虽在江南，但属于北方方言（江淮官话）！',
              pinyin: 'Chángkǎo yìcuò: Nánjīnghuà shǔyú Běifāng fāngyán!',
              vi: 'Hay thi: Tiếng Nam Kinh thuộc phương ngôn Bắc Phương!',
            },
          },
          {
            id: 'ch1-m2-2',
            label: { zh: '湘(长沙) · 赣(南昌) · 客家(梅县)', pinyin: 'Xiāng(Chángshā) · Gàn(Nánchāng) · Kèjiā(Méixiàn)', vi: 'Tương (Trường Sa) · Cám (Nam Xương) · Khách Gia (Mai Huyện)' },
            detail: {
              zh: '客家方言代表话：广东梅县话；赣方言代表：南昌话；湘方言代表：长沙话。',
              pinyin: 'Kèjiā: Méixiànhuà; Gàn: Nánchānghuà; Xiāng: Chángshāhuà.',
              vi: 'Khách Gia: Mai Huyện; Cám: Nam Xương; Tương: Trường Sa.',
            },
          },
          {
            id: 'ch1-m2-3',
            label: { zh: '闽(厦门/福州) · 粤(广州)', pinyin: 'Mǐn(Xiàmén) · Yuè(Guǎngzhōu)', vi: 'Mân (Hạ Môn) · Việt (Quảng Châu)' },
            detail: {
              zh: '闽方言分布于福建、台湾；粤方言分布于广东、香港、澳门。',
              pinyin: 'Mǐn: Fújiàn, Táiwān; Yuè: Guǎngdōng, Xiānggǎng, Àomén.',
              vi: 'Mân: Phúc Kiến, Đài Loan; Việt: Quảng Đông, Hồng Kông, Ma Cao.',
            },
          },
        ],
      },
      {
        id: 'ch1-m3',
        label: { zh: '现代汉语三大特点', pinyin: 'Sān dà tèdiǎn', vi: '3 Đặc điểm lớn' },
        detail: {
          zh: '简答题高频考点：从语音、词汇、语法三方面对比印欧语说明。',
          pinyin: 'Jiǎndátí gāopín kǎodiǎn.',
          vi: 'Câu hỏi tự luận ngắn hay ra: so sánh với ngữ hệ Ấn-Âu.',
        },
        children: [
          {
            id: 'ch1-m3-1',
            label: { zh: '语音：无复辅音 · 元音占优 · 有声调', pinyin: 'Yǔyīn: Wú fùfǔyīn · yuányīn zhànyōu · yǒu shēngdiào', vi: 'Ngữ âm: Không phụ âm kép · Nguyên âm ưu thế · Có thanh điệu' },
            detail: {
              zh: '每个音节都有声调，能区别意义；一个音节内不能出现两个以上辅音相连。',
              pinyin: 'Měi gè yīnjié dōu yǒu shēngdiào.',
              vi: 'Mỗi âm tiết đều có thanh điệu phân biệt nghĩa.',
            },
          },
          {
            id: 'ch1-m3-2',
            label: { zh: '词汇：单音节语素 · 双音节词占优', pinyin: 'Cíhuì: Dānyīnjié yǔsù · shuāngyīnjiécí zhànyōu', vi: 'Từ vựng: Hình vị đơn âm · Từ song âm chiếm ưu thế' },
            detail: {
              zh: '广泛运用复合法构词；词汇在语言三要素中变化最活跃。',
              pinyin: 'Cíhuì zài sān yàosù zhōng zuì huóyuè.',
              vi: 'Từ vựng là yếu tố biến đổi nhanh nhất trong 3 yếu tố ngôn ngữ.',
            },
          },
          {
            id: 'ch1-m3-3',
            label: { zh: '语法：缺乏形态变化（最显著）', pinyin: 'Yǔfǎ: Quēfá xíngtài biànhuà', vi: 'Ngữ pháp: Thiếu biến đổi hình thái (nổi bật nhất)' },
            detail: {
              zh: '靠语序和虚词表达语法意义；词类与句子成分不一一对应；量词、语气词丰富。',
              pinyin: 'Kào yǔxù hé xūcí biǎodá yǔfǎ yìyì.',
              vi: 'Dùng trật tự từ và hư từ; từ loại và thành phần câu không đối ứng 1-1; lượng từ phong phú.',
            },
          },
        ],
      },
    ],
  },
};

export const CH2_THEORY: ChapterTheory = {
  chapter: 2,
  title: {
    zh: '第二章：语 音',
    pinyin: 'Dì èr zhāng: Yǔyīn',
    vi: 'Chương 2: Ngữ âm (Trọng tâm nặng)',
  },
  subtitle: {
    zh: '语音性质、声母韵母声调、音节结构与音变规律',
    pinyin: 'Yǔyīn xìngzhì, shēngmǔ yùnmǔ shēngdiào, yīnjié jiégòu yǔ yīnbiàn guīlǜ',
    vi: 'Tính chất ngữ âm, Thanh mẫu - Vận mẫu - Thanh điệu, Âm tiết & Biến âm',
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
    {
      id: 'ch2-s1',
      title: {
        zh: '2.1 语音的性质与语音单位',
        pinyin: '2.1 Yǔyīn de xìngzhì yǔ yǔyīn dānwèi',
        vi: '2.1 Tính chất ngữ âm và Đơn vị ngữ âm',
      },
      summary: {
        zh: '语音是人的发音器官发出的具有传递信息、表达情感的声音。语音具有物理、生理、社会三大属性，其中社会属性是本质属性。',
        pinyin: 'Yǔyīn jùyǒu wùlǐ, shēnglǐ, shèhuì sān dà shǔxìng, qízhōng shèhuì shǔxìng shì běnzhì shǔxìng.',
        vi: 'Ngữ âm có 3 thuộc tính: Vật lý, Sinh lý, Xã hội; trong đó thuộc tính Xã hội là thuộc tính bản chất.',
      },
      points: [
        {
          zh: '物理属性四要素：音高（决定声调）、音强（决定轻重音）、音长（决定轻声、长短）、音色（区分不同音素、韵母声母，如“大意”与“大衣”的区别主要在于音高/声调？注意：教材题第13题“大意”dàyì和“大衣”dàyī读音不同主要原因是音高！）。',
          pinyin: 'Wùlǐ shǔxìng sì yàosù: yīngāo, yīnqiáng, yīncháng, yīnsè.',
          vi: '4 yếu tố vật lý: Cao độ (quyết định thanh điệu), Cường độ (trọng âm), Trường độ (độ dài), Âm sắc (phân biệt âm tố).',
        },
        {
          zh: '元音 vs 辅音：发元音时气流不受阻碍、声带颤动、响亮；发辅音时气流受一定阻碍、多数声带不颤动（浊辅音除外）。',
          pinyin: 'Yuányīn vs Fǔyīn: Fā yuányīn shí qìliú bù shòu zǔài; fā fǔyīn shí qìliú shòu zǔài.',
          vi: 'Nguyên âm luồng hơi không bị cản trở, dây thanh rung; Phụ âm luồng hơi bị cản trở.',
        },
        {
          zh: '汉语普通话共有22个辅音音素，其中21个可以充当声母（ng只能作韵尾，不能作声母），既能作声母又能作韵尾的是 n。',
          pinyin: 'Hànyǔ Pǔtōnghuà gòngyǒu 22 gè fǔyīn yīnsù, qízhōng 21 gè kěyǐ chōngdāng shēngmǔ, jì néng zuò shēngmǔ yòu néng zuò yùnwěi de shì n.',
          vi: 'Có 22 âm tố phụ âm: 21 làm thanh mẫu (ng chỉ làm âm cuối), riêng n vừa làm thanh mẫu vừa làm âm cuối.',
        },
      ],
      comparison: {
        leftTitle: { zh: '元音（10个单元音）', pinyin: 'Yuányīn', vi: 'Nguyên âm (10 đơn nguyên âm)' },
        rightTitle: { zh: '辅音（22个辅音）', pinyin: 'Fǔyīn', vi: 'Phụ âm (22 phụ âm)' },
        rows: [
          [
            { zh: '气流不受阻碍', pinyin: 'Qìliú bù shòuzǔ', vi: 'Luồng hơi không bị cản trở' },
            { zh: '气流在口腔或咽头受阻', pinyin: 'Qìliú shòuzǔ', vi: 'Luồng hơi bị cản trở' },
          ],
          [
            { zh: '声带都颤动，声音响亮', pinyin: 'Shēngdài chàndòng', vi: 'Dây thanh luôn rung, vang rõ' },
            { zh: '多数声带不颤动（仅 m, n, l, r, ng 浊）', pinyin: 'Duōshù qīngyīn', vi: 'Đa số không rung (trừ 5 âm hữu thanh)' },
          ],
          [
            { zh: '器官各部分均衡紧张', pinyin: 'Jūnhéng jǐnzhāng', vi: 'Căng đều toàn cơ quan phát âm' },
            { zh: '成阻部位特别紧张', pinyin: 'Júbù jǐnzhāng', vi: 'Căng cục bộ tại điểm cản' },
          ],
        ],
      },
      examTrap: {
        zh: '高频考点：耳朵不是发音器官，是听觉器官！字母 i 在汉语拼音中表示 3 个音位（[i]、[ɿ]、[ʅ]）。',
        pinyin: 'Gāopín kǎodiǎn: Ěrduo bù shì fāyīn qìguān! Zìmǔ i zài Hànyǔ pīnyīn zhōng biǎoshì 3 gè yīnwèi.',
        vi: 'Bẫy đề thi: Tai không phải cơ quan phát âm! Chữ i trong Pinyin biểu thị 3 âm vị.',
      },
    },
    {
      id: 'ch2-s2',
      title: {
        zh: '2.2 声母与韵母系统',
        pinyin: '2.2 Shēngmǔ yǔ yùnmǔ xìtǒng',
        vi: '2.2 Hệ thống Thanh mẫu và Vận mẫu',
      },
      summary: {
        zh: '声母共21个辅音声母（另有零声母），按发音部位分7类，按发音方法分塞音、擦音、塞擦音、鼻音、边音及清浊、送气与否。',
        pinyin: 'Shēngmǔ gòng 21 gè fǔyīn shēngmǔ (lìng yǒu líng shēngmǔ), àn fāyīn bùwèi fēn 7 lèi.',
        vi: 'Có 21 thanh mẫu phụ âm (+ âm đầu zero), chia 7 vị trí phát âm và 5 phương thức phát âm.',
      },
      table: {
        headers: [
          { zh: '分类维度', pinyin: 'Fēnlèi wéidù', vi: 'Tiêu chí phân loại' },
          { zh: '具体类别与声母', pinyin: 'Jùtǐ lèibié yǔ shēngmǔ', vi: 'Nhóm cụ thể' },
        ],
        rows: [
          [
            { zh: '浊音声母（共4个）', pinyin: 'Zhuóyīn shēngmǔ', vi: 'Thanh mẫu hữu thanh (4 âm)' },
            { zh: 'm、n、l、r（其余17个全为清音）', pinyin: 'm, n, l, r', vi: 'm, n, l, r (17 âm còn lại là vô thanh)' },
          ],
          [
            { zh: '塞音（6个）', pinyin: 'Sèyīn', vi: 'Âm tắc (6 âm)' },
            { zh: 'b、p、d、t、g、k', pinyin: 'b, p, d, t, g, k', vi: 'b, p, d, t, g, k' },
          ],
          [
            { zh: '擦音（6个）', pinyin: 'Cāyīn', vi: 'Âm xát (6 âm)' },
            { zh: 'f、h、x、sh、r、s', pinyin: 'f, h, x, sh, r, s', vi: 'f, h, x, sh, r, s' },
          ],
          [
            { zh: '塞擦音（6个）', pinyin: 'Sècāyīn', vi: 'Âm tắc xát (6 âm)' },
            { zh: 'j、q、zh、ch、z、c', pinyin: 'j, q, zh, ch, z, c', vi: 'j, q, zh, ch, z, c' },
          ],
          [
            { zh: '鼻音 / 边音', pinyin: 'Bíyīn / Biānyīn', vi: 'Âm mũi / Âm biên' },
            { zh: '鼻音：m、n；边音：l', pinyin: 'Bíyīn: m, n; Biānyīn: l', vi: 'Mũi: m, n; Biên: l' },
          ],
        ],
      },
      points: [
        {
          zh: '韵母“四呼”分类：开口呼（无i/u/ü）、齐齿呼（i或i开头）、合口呼（u或u开头）、撮口呼（ü或ü开头）。',
          pinyin: 'Yùnmǔ "sìhū": kāikǒuhū, qíchǐhū, hékǒuhū, cuōkǒuhū.',
          vi: 'Tứ hô của vận mẫu: Khai khẩu hô, Tề xỉ hô (i-), Hợp khẩu hô (u-), Toát khẩu hô (ü-).',
        },
        {
          zh: '声韵配合规律：j、q、x 只能拼齐齿呼、撮口呼，不能拼开口呼和合口呼；b、p、m、f 不拼撮口呼。',
          pinyin: 'Shēng-yùn pèihé guīlǜ: j, q, x bù néng pīn kāikǒuhū hé hékǒuhū.',
          vi: 'Quy luật phối hợp: j, q, x không ghép với Khai khẩu hô và Hợp khẩu hô.',
        },
        {
          zh: '复韵母按韵腹位置分为前响（ai ei ao ou）、后响（ia ie ua uo üe）、中响（iao iou uai uei）。',
          pinyin: 'Fùyùnmǔ fēnwéi qiánxiǎng, hòuxiǎng, zhōngxiǎng.',
          vi: 'Vận mẫu kép chia 3 loại: Vang trước, Vang sau, Vang giữa.',
        },
      ],
    },
    {
      id: 'ch2-s3',
      title: {
        zh: '2.3 声调、音节与拼写规则',
        pinyin: '2.3 Shēngdiào, yīnjié yǔ pīnxiě guīlǜ',
        vi: '2.3 Thanh điệu, Âm tiết & Quy tắc viết Pinyin',
      },
      visualType: 'tones',
      summary: {
        zh: '普通话四声调值：阴平55、阳平35、上声214、去声51。完整音节最多4个音素，最少1个音素，声调和韵腹必不可少。',
        pinyin: 'Pǔtōnghuà sìshēng diàozhí: Yīnpíng 55, Yángpíng 35, Shǎngshēng 214, Qùshēng 51.',
        vi: 'Giá trị 4 thanh: Âm bình 55, Dương bình 35, Thượng thanh 214, Khứ thanh 51. Âm tiết luôn bắt buộc có thanh điệu và vận phúc.',
      },
      points: [
        {
          zh: '汉语拼音拼写规则：ie、üe 自成音节时写成 ye、yue；iou、uei、uen 前加声母时简写为 iu、ui、un；ü 遇 j、q、x、y 省两点。',
          pinyin: 'Pīnxiě guīlǜ: ie, üe zìchéng yīnjié shí xiěchéng ye, yue; iou, uei, uen jiā shēngmǔ xiěchéng iu, ui, un.',
          vi: 'Quy tắc viết: ie, üe đứng độc lập thành ye, yue; iou, uei, uen sau thanh mẫu viết thành iu, ui, un; ü gặp j, q, x, y bỏ 2 chấm.',
        },
      ],
    },
    {
      id: 'ch2-s4',
      title: {
        zh: '2.4 音变规律（轻声、儿化、变调、“啊”的音变）',
        pinyin: '2.4 Yīnbiàn guīlǜ (qīngshēng, érhuà, biàndiào, "a" de yīnbiàn)',
        vi: '2.4 Quy luật biến âm (Thanh nhẹ, Nhi hóa, Biến điệu, Biến âm "啊")',
      },
      summary: {
        zh: '音变是语流中音节互相影响而产生的语音变化，重点考轻声作用、儿化方式、上声变调、“一/不”变调及“啊”的音变。',
        pinyin: 'Yīnbiàn shì yǔliú zhōng yīnjié hùxiāng yǐngxiǎng ér chǎnshēng de yǔyīn biànhuà.',
        vi: 'Biến âm gồm 4 phần trọng tâm hay ra đề: Thanh nhẹ, Nhi hóa, Biến điệu thanh 3 / 一 / 不, và biến âm trợ từ 啊.',
      },
      points: [
        {
          zh: '轻声不是独立的调类；轻声的作用：区别词义（东西）、区别词性（地道）、协调韵律（注意：“表示小的/亲切”是儿化的作用，不是轻声的作用）。',
          pinyin: 'Qīngshēng bù shì dúlì de diàolèi; zuòyòng: qūbié cíyì, qūbié cíxìng, xiétiáo yùnlǜ.',
          vi: 'Thanh nhẹ không phải một thanh loại độc lập; tác dụng: phân biệt nghĩa, phân biệt từ loại, điều hòa âm luật (Lưu ý: biểu thị nhỏ bé/thân mật là tác dụng của Nhi hóa, không phải Thanh nhẹ).',
        },
        {
          zh: '连续变调：两个上声相连，前一个调值变为 35（近似阳平）；上声在非上声前变为半上 21。“不”在去声前变为 35 调（不去 búqù）。',
          pinyin: 'Liánxù biàndiào: liǎng gè shǎngshēng xiānglián, qián yī gè biànwéi 35; "bù" zài qùshēng qián biànwéi 35.',
          vi: 'Hai thanh 3 đi liền: chữ trước đọc 35; chữ trước thanh khác đọc 21. "不" trước thanh 4 đọc 35.',
        },
        {
          zh: '“啊”的音变：前字韵尾为 a, o, e, ê, i, ü → ya；u, ao, ou → wa（如“多高啊”）；-n → na；-ng → nga；-i(前)/er → za；-i(后) → ra。',
          pinyin: '"A" de yīnbiàn: u/ao/ou hòu dú wa; -n hòu dú na; -ng hòu dú nga.',
          vi: 'Biến âm "啊": sau u, ao, ou đọc wa; sau -n đọc na; sau -ng đọc nga.',
        },
      ],
    },
  ],
  mindmap: {
    id: 'ch2-root',
    label: { zh: '第二章：语音（重点）', pinyin: 'Dì èr zhāng: Yǔyīn', vi: 'Chương 2: Ngữ âm (Trọng tâm)' },
    detail: {
      zh: '期末考试占比最重的章节之一！重点：社会属性、声母发音部位与方法、韵母四呼、音节结构及四大音变。',
      pinyin: 'Qīmò kǎoshì zhànbǐ zuì zhòng de zhāngjié zhī yī!',
      vi: 'Chương trọng tâm nặng: Thuộc tính xã hội, Thanh mẫu, Tứ hô vận mẫu, Cấu trúc âm tiết & 4 hiện tượng biến âm.',
    },
    children: [
      {
        id: 'ch2-m1',
        label: { zh: '语音性质与单位', pinyin: 'Yǔyīn xìngzhì yǔ dānwèi', vi: 'Tính chất & Đơn vị ngữ âm' },
        detail: {
          zh: '三大属性：物理、生理、社会（本质属性）。发音器官不含“耳朵”。',
          pinyin: 'Shèhuì shǔxìng shì běnzhì shǔxìng.',
          vi: 'Thuộc tính xã hội là bản chất. Tai là cơ quan thính giác, không phải cơ quan phát âm.',
        },
        children: [
          {
            id: 'ch2-m1-0',
            label: { zh: '三大属性：物理 · 生理 · 社会(本质)', pinyin: 'Sān dà shǔxìng', vi: '3 Thuộc tính: Vật lý · Sinh lý · Xã hội (Bản chất)' },
            detail: {
              zh: '社会属性是语音的本质属性；耳朵是听觉器官，不属于发音器官。',
              pinyin: 'Shèhuì shǔxìng shì běnzhì shǔxìng.',
              vi: 'Thuộc tính xã hội là bản chất; tai không phải cơ quan phát âm.',
            },
          },
          {
            id: 'ch2-m1-1',
            label: { zh: '物理四要素：音高·音强·音长·音色', pinyin: 'Yīngāo · yīnqiáng · yīncháng · yīnsè', vi: '4 yếu tố vật lý: Cao · Cường · Trường · Âm sắc' },
            detail: {
              zh: '音高决定声调（如“大意”vs“大衣”）；音强决定重音；音长影响轻声；音色区分音素。',
              pinyin: 'Yīngāo juédìng shēngdiào; yīnsè qūfēn yīnsù.',
              vi: 'Cao độ quyết định thanh điệu (大意 vs 大衣); Âm sắc phân biệt âm tố.',
            },
          },
          {
            id: 'ch2-m1-2',
            label: { zh: '22辅音 → 21声母（n兼声母韵尾，ng只作韵尾）', pinyin: '22 fǔyīn → 21 shēngmǔ', vi: '22 phụ âm → 21 thanh mẫu (n vừa đầu vừa cuối)' },
            detail: {
              zh: '拼音字母 i 表示 3 个音位：[i]衣、[ɿ]资、[ʅ]知（“自治”zìzhì 韵母不同）。',
              pinyin: 'Zìmǔ i biǎoshì 3 gè yīnwèi.',
              vi: 'Chữ i biểu thị 3 âm vị: [i], [ɿ], [ʅ].',
            },
          },
        ],
      },
      {
        id: 'ch2-m2',
        label: { zh: '声母分类（21辅音+零声母）', pinyin: 'Shēngmǔ fēnlèi', vi: 'Phân loại Thanh mẫu (21 + Zero)' },
        detail: {
          zh: '浊音仅4个：m, n, l, r（其余17个全是清音）。零声母如“安慰 ānwèi”。',
          pinyin: 'Zhuóyīn jǐn 4 gè: m, n, l, r.',
          vi: 'Chỉ 4 âm hữu thanh: m, n, l, r; 17 âm còn lại là vô thanh. Âm đầu zero như 安慰.',
        },
        children: [
          {
            id: 'ch2-m2-1',
            label: { zh: '塞音(6)：b p d t g k', pinyin: 'Sèyīn: b p d t g k', vi: 'Âm tắc (6): b p d t g k' },
            detail: {
              zh: '不送气：b, d, g；送气：p, t, k。',
              pinyin: 'Bù sòngqì: b, d, g; sòngqì: p, t, k.',
              vi: 'Không bật hơi: b, d, g; Bật hơi: p, t, k.',
            },
          },
          {
            id: 'ch2-m2-2',
            label: { zh: '擦音(6)：f h x sh r s', pinyin: 'Cāyīn: f h x sh r s', vi: 'Âm xát (6): f h x sh r s' },
            detail: {
              zh: '唇齿音只有一个 f；r 是唯一浊擦音。',
              pinyin: 'Chúnchǐyīn zhǐyǒu f; r shì zhuó cāyīn.',
              vi: 'Âm môi-răng chỉ có f; r là âm xát hữu thanh duy nhất.',
            },
          },
          {
            id: 'ch2-m2-3',
            label: { zh: '塞擦音(6)：j q zh ch z c', pinyin: 'Sècāyīn: j q zh ch z c', vi: 'Âm tắc xát (6): j q zh ch z c' },
            detail: {
              zh: '不送气：j, zh, z；送气：q, ch, c。',
              pinyin: 'Bù sòngqì: j, zh, z; sòngqì: q, ch, c.',
              vi: 'Không bật hơi: j, zh, z; Bật hơi: q, ch, c.',
            },
          },
          {
            id: 'ch2-m2-4',
            label: { zh: '鼻音(m,n) · 边音(l) · 浊音(m,n,l,r)', pinyin: 'Bíyīn · Biānyīn · Zhuóyīn', vi: 'Âm mũi (m,n) · Âm biên (l) · Hữu thanh (m,n,l,r)' },
            detail: {
              zh: '普通话21个声母中只有 m, n, l, r 是浊音，其余17个全是清音；l 是唯一边音。',
              pinyin: 'Zhǐyǒu m, n, l, r shì zhuóyīn.',
              vi: 'Chỉ 4 âm m, n, l, r là hữu thanh; 17 âm còn lại là vô thanh.',
            },
          },
        ],
      },
      {
        id: 'ch2-m3',
        label: { zh: '韵母·声调·音节结构', pinyin: 'Yùnmǔ · shēngdiào · yīnjié', vi: 'Vận mẫu · Thanh điệu · Âm tiết' },
        detail: {
          zh: '完整音节最多4个音素、最少1个音素；必不可少的两个成分：声调 + 韵腹。',
          pinyin: 'Bì bù kě shǎo: shēngdiào + yùnfù.',
          vi: 'Âm tiết 1–4 âm tố; bắt buộc có Thanh điệu + Vận phúc.',
        },
        children: [
          {
            id: 'ch2-m3-0',
            label: { zh: '四声调值：阴55 · 阳35 · 上214 · 去51', pinyin: 'Sìshēng diàozhí', vi: '4 Thanh điệu: 55 · 35 · 214 · 51' },
            detail: {
              zh: '声调由音高决定，具有区别意义的作用；上声本调 214。',
              pinyin: 'Shēngdiào yóu yīngāo juédìng.',
              vi: 'Thanh điệu do cao độ quyết định, dùng phân biệt nghĩa.',
            },
          },
          {
            id: 'ch2-m3-1',
            label: { zh: '四呼：开口·齐齿(i)·合口(u)·撮口(ü)', pinyin: 'Sìhū', vi: 'Tứ hô: Khai · Tề(i) · Hợp(u) · Toát(ü)' },
            detail: {
              zh: '声韵配合核心规律：j, q, x 不能拼开口呼和合口呼（只能拼齐齿、撮口）。',
              pinyin: 'j, q, x bù néng pīn kāikǒuhū hé hékǒuhū.',
              vi: 'j, q, x không ghép với Khai khẩu hô và Hợp khẩu hô.',
            },
          },
          {
            id: 'ch2-m3-2',
            label: { zh: '韵腹与拼写：ei(e) vs ie(ê) · iu/ui/un', pinyin: 'Yùnfù yǔ pīnxiě', vi: 'Vận phúc & Viết tắt: ei(e) vs ie(ê)' },
            detail: {
              zh: 'ie/üe自成音节写作 ye/yue；鱼(ü)与衣(i)区别在圆唇与不圆唇。',
              pinyin: 'ie/üe → ye/yue; ü vs i: yuánchún vs bù yuánchún.',
              vi: 'ie/üe đứng riêng viết ye/yue; ü khác i ở tròn môi/không tròn môi.',
            },
          },
        ],
      },
      {
        id: 'ch2-m4',
        label: { zh: '四大音变（必考）', pinyin: 'Sì dà yīnbiàn', vi: '4 Hiện tượng biến âm (Chắc chắn thi)' },
        detail: {
          zh: '语流中相邻音节互相影响产生变化。',
          pinyin: 'Yǔliú zhōng de yǔyīn biànhuà.',
          vi: 'Biến đổi ngữ âm trong dòng lời nói.',
        },
        children: [
          {
            id: 'ch2-m4-1',
            label: { zh: '轻声：非独立调类（辨义/辨词性）', pinyin: 'Qīngshēng', vi: 'Thanh nhẹ (Không phải thanh độc lập)' },
            detail: {
              zh: '任何声调在词语中都可能读轻声；作用：区别词义、区别词性、协调韵律。',
              pinyin: 'Zuòyòng: qūbié cíyì, cíxìng, xiétiáo yùnlǜ.',
              vi: 'Tác dụng: phân biệt nghĩa, từ loại, điều hòa âm luật.',
            },
          },
          {
            id: 'ch2-m4-2',
            label: { zh: '儿化：融合为单音节卷舌韵母', pinyin: 'Érhuà', vi: 'Nhi hóa (Gộp thành 1 âm tiết uốn lưỡi)' },
            detail: {
              zh: '如“花儿 huār”是1个音节但含2个语素；“金鱼儿”变化方式为直接卷舌。',
              pinyin: 'Huār = 1 yīnjié, 2 yǔsù.',
              vi: '花儿 là 1 âm tiết gồm 2 hình vị; 金鱼儿 uốn lưỡi trực tiếp.',
            },
          },
          {
            id: 'ch2-m4-3',
            label: { zh: '变调：上+上→35 · 不+去→35 · 一+非去→51', pinyin: 'Biàndiào', vi: 'Biến điệu: 3+3→35 · 不+4→35 · 一+1/2/3→51' },
            detail: {
              zh: '上声在非上声前读半上 21；“不去”读 búqù；“一天”读 yìtiān，“一岁”读 yísuì。',
              pinyin: 'Búqù (35), yìtiān (51), yísuì (35).',
              vi: 'Thanh 3 trước thanh khác đọc 21; 不去 (búqù); 一天 (yìtiān); 一岁 (yísuì).',
            },
          },
          {
            id: 'ch2-m4-4',
            label: { zh: '“啊”音变：u/ao/ou→wa · -n→na · -ng→nga', pinyin: '"A" yīnbiàn', vi: 'Biến âm "啊": u/ao/ou→wa · -n→na · -ng→nga' },
            detail: {
              zh: '如“多高啊”读 wa；“快唱啊”读 nga；“写字啊”读 za。',
              pinyin: 'Duō gāo a (wa)! Kuài chàng a (nga)!',
              vi: '多高啊 (wa), 快唱啊 (nga), 写字啊 (za).',
            },
          },
        ],
      },
    ],
  },
};
