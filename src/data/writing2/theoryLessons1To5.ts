import { Writing2LessonTheory } from '../../types/writing2';

export const WRITING2_THEORY_1_TO_5: Writing2LessonTheory[] = [
  // ==================== BÀI 1 ====================
  {
    lesson: 1,
    title: { zh: '第一课：建立业务关系函', pinyin: 'Dì yī kè: Jiànlì yèwù guānxì hán', vi: 'Bài 1: Thư thiết lập quan hệ kinh doanh' },
    subtitle: { zh: '考纲范围：选择题（第1–10课）', pinyin: 'Kǎogāng fànwéi: Xuǎnzétí', vi: 'Phạm vi thi: Trắc nghiệm (Bài 1–10)' },
    examScope: 'mc_only',
    summary: {
      zh: '建立业务关系函是开启商业合作的关键桥梁。正文需分段清晰，每段控制在4～5句，语言正式且富有吸引力。',
      pinyin: 'Jiànlì yèwù guānxì hán shì kāiqǐ hézuò de guānjiàn qiáoliáng.',
      vi: 'Thư thiết lập quan hệ là cầu nối mở đầu hợp tác. Thân thư chia đoạn rõ ràng, mỗi đoạn 4–5 câu, văn phong trang trọng và thu hút.',
    },
    structureSteps: [
      { zh: '1. 称呼：根据对方身份选择（如“尊敬的李经理：”、“致某某公司负责人：”）。', pinyin: '1. Chēnghu', vi: '1. Xưng hô: Chọn theo chức danh đối tác.' },
      { zh: '2. 自我介绍：简述公司名称、性质、主营业务与实力，增强可信度。', pinyin: '2. Zìwǒ jièshào', vi: '2. Tự giới thiệu: Tên công ty, ngành nghề, quy mô.' },
      { zh: '3. 说明写信目的：说明信息来源，表达合作意愿，提出初步合作方向（如独家代理）。', pinyin: '3. Shuōmíng mùdì', vi: '3. Mục đích viết thư & hướng hợp tác.' },
      { zh: '4. 结语与致敬：保持礼貌简洁（如“静候佳音”、“祝生意兴隆”）。', pinyin: '4. Jiéyǔ yǔ zhìjìng', vi: '4. Kết thư & Kính chào.' },
      { zh: '5. 落款：公司名称、联系人、职务、联系方式、日期。', pinyin: '5. Luòkuǎn', vi: '5. Ký tên: Công ty, người liên hệ, chức vụ, SĐT, ngày.' },
    ],
    keyPatterns: [
      {
        pattern: { zh: '以……为……', pinyin: 'yǐ ... wéi ...', vi: 'Lấy ... làm ...' },
        boldTerms: ['以', '为'],
        examples: [
          { zh: '本公司此次推出的新产品以“物美价廉”为卖点。', pinyin: 'Běn gōngsī ... yǐ "wùměi jiàlián" wéi màidiǎn.', vi: 'Sản phẩm mới lấy "chất lượng tốt giá rẻ" làm điểm bán.' },
        ],
      },
      {
        pattern: { zh: '受到……支持（/待遇/威胁/投诉）', pinyin: 'shòudào ... zhīchí', vi: 'Nhận được sự ủng hộ / đối xử / khiếu nại ...' },
        boldTerms: ['受到', '的支持'],
        examples: [
          { zh: '本公司的绿色食品品质优良，价格优惠，因而受到全国消费者的支持与喜爱。', pinyin: 'Shòudào quánguó xiāofèizhě de zhīchí yǔ xǐ\'ài.', vi: 'Thực phẩm xanh nhận được sự ủng hộ và yêu thích của người tiêu dùng.' },
        ],
      },
      {
        pattern: { zh: '鉴于……', pinyin: 'jiànyú ...', vi: 'Xét thấy / Căn cứ vào ...' },
        boldTerms: ['鉴于'],
        examples: [
          { zh: '鉴于以上原因，我方希望能与贵方建立合作关系。', pinyin: 'Jiànyú yǐshàng yuányīn, wǒfāng xīwàng ...', vi: 'Xét thấy các lý do trên, bên tôi hy vọng thiết lập quan hệ hợp tác.' },
        ],
      },
    ],
    formalVsCasual: [
      {
        casual: { zh: '考虑到2022年1月到6月的经济形势变化，我们公司已作出一些应付措施。', pinyin: '', vi: 'Câu 1 (P.12)' },
        formal: { zh: '鉴于2022年上半年经济形势变化，我司已采取相应应对措施。', pinyin: '', vi: 'Dùng 鉴于、上半年、我司、采取应对措施。' },
      },
      {
        casual: { zh: '如果收到回复，我们会很感谢，并有助于我们进一步解决相关问题。', pinyin: '', vi: 'Câu 2 (P.13)' },
        formal: { zh: '如蒙赐复，我方将不胜感激，此举亦有助于进一步妥善解决相关事宜。', pinyin: '', vi: 'Dùng 如蒙赐复、不胜感激、妥善解决。' },
      },
      {
        casual: { zh: '只要他用全部力量去做，我相信他一定能把这项任务完成得很好。', pinyin: '', vi: 'Câu 3 (P.13)' },
        formal: { zh: '只要其全力以赴，我方深信其定能圆满完成此项任务。', pinyin: '', vi: 'Dùng 全力以赴、深信、定能圆满完成。' },
      },
      {
        casual: { zh: '我从电视新闻报道知道，贵公司今日举行成立四十周年纪念活动。', pinyin: '', vi: 'Câu 4 (P.13)' },
        formal: { zh: '兹从电视新闻报道获悉，贵司今日隆重举行成立四十周年庆典。', pinyin: '', vi: 'Dùng 兹、获悉、贵司、庆典。' },
      },
      {
        casual: { zh: '对于一些有离职想法的工作人员，人事部门的第一件事是去了解员工的目前状况，并在此基础上开展沟通与协调工作。', pinyin: '', vi: 'Câu 5 (P.13)' },
        formal: { zh: '针对有离职意向之员工，人事部门首要之举乃深入了解其现状，并据此展开沟通与协调。', pinyin: '', vi: 'Dùng 针对、离职意向、首要之举、据此。' },
      },
    ],
    commonPitfalls: [
      { zh: '避坑：不可自称“我是XX公司的小陈”，应写“本人是XX公司业务经理陈某”；不可用口语“你们公司”，应改用“贵公司/贵司”；不可漏写落款日期与联系方式。', pinyin: 'Bìkēng: Bùkě yòng kǒuyǔ "nǐmen gōngsī" huò "xiǎo Chén".', vi: 'Tránh xưng hô suồng sã và thiếu ngày tháng/liên hệ.' },
    ],
    vocab: [
      {
        word: '推出',
        pinyin: 'tuīchū',
        pos: '动',
        vi: 'đưa ra, giới thiệu',
        example: {
          zh: '今日，我方在全国展览会上看到贵公司最新推出的新型护理品。',
          vi: 'Hôm nay, tại triển lãm toàn quốc, chúng tôi thấy dòng sản phẩm chăm sóc mới nhất do quý công ty đưa ra.',
        },
      },
      {
        word: '获悉',
        pinyin: 'huòxī',
        pos: '动',
        vi: 'được biết, được tin',
        example: {
          zh: '获悉贵司刚推出一款具有全新概念的个人护理品牌，我方深感兴趣。',
          vi: 'Được tin quý công ty vừa ra mắt thương hiệu chăm sóc cá nhân mang ý tưởng hoàn toàn mới, chúng tôi rất quan tâm.',
        },
      },
      {
        word: '护理品',
        pinyin: 'hùlǐ pǐn',
        pos: '名',
        vi: 'sản phẩm chăm sóc cơ thể',
        example: {
          zh: '目前市面上甚少见到类似的高档个人护理品。',
          vi: 'Hiện trên thị trường rất hiếm thấy sản phẩm chăm sóc cơ thể cao cấp tương tự.',
        },
      },
      {
        word: '该',
        pinyin: 'gāi',
        pos: '代',
        vi: 'này, ấy (trang trọng)',
        example: {
          zh: '该款产品式样新颖，定能满足现代消费者追求时尚的需求。',
          vi: 'Mẫu sản phẩm này kiểu dáng mới mẻ, chắc chắn đáp ứng được nhu cầu theo đuổi thời trang hiện đại.',
        },
      },
      {
        word: '款',
        pinyin: 'kuǎn',
        pos: '量/名',
        vi: 'kiểu, loại',
        example: {
          zh: '这款汽车是针对年轻客户群体专门设计的。',
          vi: 'Kiểu xe ô tô này được thiết kế dành riêng cho nhóm khách hàng trẻ.',
        },
      },
      {
        word: '添加剂',
        pinyin: 'tiānjiā jì',
        pos: '名',
        vi: 'chất phụ gia',
        example: {
          zh: '由于现代食品工业的发展，合规的食品添加剂已成为常见成分。',
          vi: 'Nhờ sự phát triển của công nghiệp thực phẩm hiện đại, chất phụ gia thực phẩm hợp chuẩn đã trở thành thành phần phổ biến.',
        },
      },
      {
        word: '秉承',
        pinyin: 'bǐngchéng',
        pos: '动',
        vi: 'kế thừa, tuân theo',
        example: {
          zh: '该品牌秉承了中国传统美容经典的精髓，品质十分出众。',
          vi: 'Thương hiệu này kế thừa tinh túy kinh điển của nghệ thuật làm đẹp truyền thống Trung Hoa, chất lượng rất nổi bật.',
        },
      },
      {
        word: '经典',
        pinyin: 'jīngdiǎn',
        pos: '形',
        vi: 'kinh điển, truyền thống',
        example: {
          zh: '这款经典系列护肤品多年来一直深受国内外消费者喜爱。',
          vi: 'Dòng sản phẩm dưỡng da kinh điển này nhiều năm qua luôn được người tiêu dùng trong và ngoài nước yêu thích.',
        },
      },
      {
        word: '精髓',
        pinyin: 'jīngsuǐ',
        pos: '名',
        vi: 'tinh túy, cốt lõi',
        example: {
          zh: '诚信经营是现代商业文化的精髓，也是企业长久发展的基石。',
          vi: 'Kinh doanh chữ tín là tinh túy của văn hóa thương mại hiện đại, cũng là nền tảng phát triển lâu dài của doanh nghiệp.',
        },
      },
      {
        word: '糅合',
        pinyin: 'róuhé',
        pos: '动',
        vi: 'pha trộn, tích hợp',
        example: {
          zh: '公司研发的新产品共糅合了三大天然草本提取物。',
          vi: 'Sản phẩm mới do công ty nghiên cứu phát triển đã tích hợp ba loại chiết xuất thảo mộc tự nhiên.',
        },
      },
      {
        word: '精华',
        pinyin: 'jīnghuá',
        pos: '名',
        vi: 'tinh hoa, tinh chất',
        example: {
          zh: '该系列巧妙结合了中草药精华与现代生物科技的最新成果。',
          vi: 'Dòng sản phẩm này kết hợp khéo léo tinh chất thảo dược Đông y với thành tựu công nghệ sinh học hiện đại.',
        },
      },
      {
        word: '生物科技',
        pinyin: 'shēngwù kējì',
        pos: '名',
        vi: 'công nghệ sinh học',
        example: {
          zh: '借助先进的生物科技，产品在安全性和功效上均显著提升。',
          vi: 'Nhờ công nghệ sinh học tiên tiến, sản phẩm đều được nâng cao rõ rệt về độ an toàn và hiệu quả.',
        },
      },
      {
        word: '系列',
        pinyin: 'xìliè',
        pos: '名',
        vi: 'dòng, chuỗi (sản phẩm)',
        example: {
          zh: '此系列护理品美观大方，在很大程度上满足了市场需求。',
          vi: 'Dòng sản phẩm chăm sóc này mẫu mã đẹp trang nhã, đáp ứng phần lớn nhu cầu thị trường.',
        },
      },
      {
        word: '新颖',
        pinyin: 'xīnyǐng',
        pos: '形',
        vi: 'mới mẻ',
        example: {
          zh: '公司最近开发了一款概念新颖的产品，旨在提升市场份额。',
          vi: 'Công ty gần đây phát triển một sản phẩm có ý tưởng mới mẻ nhằm nâng cao thị phần.',
        },
      },
      {
        word: '知名',
        pinyin: 'zhīmíng',
        pos: '形',
        vi: 'nổi tiếng, trứ danh',
        example: {
          zh: '本公司拥有国内外不少知名品牌的独家代理权。',
          vi: 'Công ty chúng tôi nắm giữ quyền đại lý độc quyền của nhiều thương hiệu nổi tiếng trong và ngoài nước.',
        },
      },
      {
        word: '独家',
        pinyin: 'dújiā',
        pos: '形',
        vi: 'độc quyền',
        example: {
          zh: '若条件合适，我方希望能担任贵司在越南市场的独家代理。',
          vi: 'Nếu điều kiện phù hợp, bên tôi hy vọng đảm nhận vai trò đại lý độc quyền của quý công ty tại thị trường Việt Nam.',
        },
      },
      {
        word: '代理权',
        pinyin: 'dàilǐ quán',
        pos: '名',
        vi: 'quyền phân phối',
        example: {
          zh: '若能获得该品牌的独家代理权，双方合作前景必将十分广阔。',
          vi: 'Nếu giành được quyền phân phối độc quyền thương hiệu này, triển vọng hợp tác hai bên chắc chắn sẽ rất rộng mở.',
        },
      },
      {
        word: '代理商',
        pinyin: 'dàilǐ shāng',
        pos: '名',
        vi: 'đại lý phân phối',
        example: {
          zh: '我司愿与贵方建立合作关系，成为贵公司在越南地区的独家代理商。',
          vi: 'Công ty tôi mong muốn thiết lập quan hệ hợp tác, trở thành đại lý phân phối độc quyền tại khu vực Việt Nam.',
        },
      },
      {
        word: '代理',
        pinyin: 'dàilǐ',
        pos: '动',
        vi: 'phân phối, làm đại lý',
        example: {
          zh: '贵司若交由我方代理销售该产品，我方定能迅速打开本地销路。',
          vi: 'Nếu quý công ty giao cho bên tôi phân phối sản phẩm này, chúng tôi chắc chắn sẽ nhanh chóng mở rộng kênh tiêu thụ nội địa.',
        },
      },
      {
        word: '鉴于',
        pinyin: 'jiànyú',
        pos: '介',
        vi: 'xét thấy, căn cứ theo',
        example: {
          zh: '鉴于2022年上半年经济形势变化，我司已采取相应应对措施。',
          vi: 'Xét thấy biến động tình hình kinh tế nửa đầu năm 2022, công ty tôi đã áp dụng các biện pháp ứng phó tương ứng.',
        },
      },
      {
        word: '意向',
        pinyin: 'yìxiàng',
        pos: '名',
        vi: 'ý muốn, mục đích',
        example: {
          zh: '若有合作意向，敬请告知，我方将安排专人与贵司面谈。',
          vi: 'Nếu có ý định hợp tác, kính mong thông báo để bên tôi thu xếp nhân sự trao đổi trực tiếp.',
        },
      },
      {
        word: '法人',
        pinyin: 'fǎrén',
        pos: '名',
        vi: 'pháp nhân',
        example: {
          zh: '除非公司章程另有规定，否则董事长就是公司的法人代表。',
          vi: 'Trừ khi điều lệ công ty có quy định khác, chủ tịch hội đồng quản trị là người đại diện pháp nhân của công ty.',
        },
      },
    ],
    collocations: [
      { left: '推出', right: '优惠政策', phrase: '推出优惠政策', vi: 'đưa ra chính sách ưu đãi' },
      { left: '获悉', right: '秘密', phrase: '获悉秘密', vi: 'biết được bí mật', note: 'Trong ngữ cảnh khác cũng dùng: 获悉优惠政策' },
      { left: '受到', right: '惩罚', phrase: '受到惩罚', vi: 'chịu sự trừng phạt' },
      { left: '糅合', right: '提取物', phrase: '糅合提取物', vi: 'pha trộn / tích hợp chiết xuất' },
      { left: '新型', right: '设备', phrase: '新型设备', vi: 'thiết bị kiểu mới' },
      { left: '知名', right: '人士', phrase: '知名人士', vi: 'nhân vật / người nổi tiếng' },
      { left: '独家', right: '代理商', phrase: '独家代理商', vi: 'đại lý độc quyền' },
      { left: '求职', right: '意向', phrase: '求职意向', vi: 'nguyện vọng / ý định tìm việc' },
    ],
    mindmap: {
      id: 'w2-l1-root',
      label: { zh: '第一课：建立业务关系函', pinyin: 'Jiànlì yèwù guānxì hán', vi: 'Bài 1: Thư thiết lập quan hệ' },
      detail: { zh: '开启商业合作的关键桥梁，注重格式规范、内容精准与专业形象。', pinyin: 'Kāiqǐ hézuò de guānjiàn qiáoliáng.', vi: 'Thư mở đầu hợp tác thương mại.' },
      children: [
        {
          id: 'w2-l1-1',
          label: { zh: '1. 信函基本格式（5要素）', pinyin: 'Jīběn géshì', vi: '1. Bố cục 5 phần' },
          detail: { zh: '①称呼（尊敬的李经理/致某某公司负责人）；②自我介绍（名称/性质/主营业务）；③写信目的（信息来源/合作意向）；④结语致敬；⑤落款（公司/联系人/职务/联系方式/日期）。', pinyin: '5 yàosù.', vi: 'Xưng hô → Tự giới thiệu → Mục đích → Kết → Ký tên.' },
        },
        {
          id: 'w2-l1-2',
          label: { zh: '2. 表达规范（短句·4～5句）', pinyin: 'Biǎodá guīfàn', vi: '2. Quy chuẩn diễn đạt' },
          detail: { zh: '使用简洁短句，分段清晰，每段控制在4～5句；语言正式富有吸引力，避免冗长散漫。', pinyin: 'Měi duàn 4~5 jù.', vi: 'Câu ngắn, chia đoạn 4–5 câu, văn phong trang trọng.' },
        },
        {
          id: 'w2-l1-3',
          label: { zh: '3. 常用表达（3大句型）', pinyin: 'Chángyòng biǎodá', vi: '3. Mẫu câu trọng tâm' },
          detail: { zh: '①以……为……（以“物美价廉”为卖点）；②受到……支持/待遇/威胁/投诉；③鉴于……（鉴于以上原因）。', pinyin: '3 dà jùxíng.', vi: '3 cấu trúc trọng tâm Bài 1.' },
        },
        {
          id: 'w2-l1-4',
          label: { zh: '4. 常见扣分点（八、讲评）', pinyin: 'Kòufēn diǎn', vi: '4. Lỗi cần tránh' },
          detail: { zh: '禁用口语“小陈/你们公司”，改用“本人/贵司”；不可缺少联系方式与日期。', pinyin: 'Jìnyòng kǒuyǔ.', vi: 'Không dùng khẩu ngữ, không thiếu ngày/liên hệ.' },
        },
      ],
    },
  },

  // ==================== BÀI 2 ====================
  {
    lesson: 2,
    title: { zh: '第二课：询盘函', pinyin: 'Dì èr kè: Xúnpán hán', vi: 'Bài 2: Thư hỏi hàng / hỏi giá' },
    subtitle: { zh: '考纲重点：选择题 + 成段表达 + 书信写作', pinyin: 'Zhòngdiǎn: Xuǎnzé + Chéngduàn + Shūxìn', vi: 'Trọng tâm thi: Trắc nghiệm + Đoạn văn + Thư hoàn chỉnh' },
    examScope: 'mc_and_essay',
    summary: {
      zh: '交易磋商（询盘、发盘、还盘、接受）的第一步，通常由买方主动发起。内容需具体：规格、包装、MOQ、FOB/CIF报价、付款与交货期。',
      pinyin: 'Xúnpán shì jiāoyì cuōshāng de dì yī bù.',
      vi: 'Bước đầu của đàm phán (Hỏi hàng → Chào hàng → Hoàn giá → Chấp nhận), thường do bên mua chủ động.',
    },
    structureSteps: [
      { zh: '1. 主题与称呼：简明概括（如“关于XX产品采购询价函”），“尊敬的[公司全称]：”。', pinyin: '1. Zhǔtí yǔ chēnghu', vi: '1. Tiêu đề & Xưng hô chính thức.' },
      { zh: '2. 说明信息来源：通过展会/网站/《国际商报》获悉，或感谢对方来函。', pinyin: '2. Xìnxī láiyuán', vi: '2. Nguồn thông tin.' },
      { zh: '3. 商务询盘要点：条列询问①目录规格包装、②FOB/CIF报价、③结算方式、④交货周期、⑤MOQ，并请寄送标明价格的样品。', pinyin: '3. Xúnpán yàodiǎn', vi: '3. Hỏi 5 điều kiện + gửi mẫu ghi rõ giá.' },
      { zh: '4. 表达合作意向与礼节：若质量优良、价格具竞争力，将批量订购并签长期合同；“盼速复”、“此致敬礼”。', pinyin: '4. Hézuò yìxiàng', vi: '4. Thiện chí hợp tác lâu dài & kết thư.' },
    ],
    keyPatterns: [
      {
        pattern: { zh: '从……得知（获悉）', pinyin: 'cóng ... dézhī (huòxī)', vi: 'Được biết từ ...' },
        boldTerms: ['从', '得知'],
        examples: [
          { zh: '我们从网上搜索得知贵公司是各种奶茶的大型出口商。', pinyin: 'Wǒmen cóng wǎngshàng sōusuǒ dézhī...', vi: 'Chúng tôi tìm trên mạng được biết quý công ty...' },
        ],
      },
      {
        pattern: { zh: '寻找……作为……', pinyin: 'xúnzhǎo ... zuòwéi ...', vi: 'Tìm kiếm ... làm ...' },
        boldTerms: ['寻找', '作为'],
        examples: [
          { zh: '我们正在寻找一家可靠的供应商作为长期合作伙伴。', pinyin: 'Wǒmen zhèngzài xúnzhǎo yī jiā kěkào de gōngyìngshāng zuòwéi chángqī hézuò huǒbàn.', vi: 'Đang tìm nhà cung cấp đáng tin cậy làm đối tác lâu dài.' },
        ],
      },
      {
        pattern: { zh: '如果……且……', pinyin: 'rúguǒ ... qiě ...', vi: 'Nếu ... và ...' },
        boldTerms: ['如果', '且'],
        examples: [
          { zh: '如果贵公司产品质量可靠且价格合理，我们将考虑长期合作。', pinyin: 'Rúguǒ guì gōngsī chǎnpǐn zhìliàng kěkào qiě jiàgé hélǐ...', vi: 'Nếu chất lượng đáng tin cậy và giá hợp lý, chúng tôi sẽ hợp tác lâu dài.' },
        ],
      },
      {
        pattern: { zh: '请寄送…… / 请……寄来……', pinyin: 'qǐng jìsòng ...', vi: 'Xin gửi ...' },
        boldTerms: ['请寄送'],
        examples: [
          { zh: '同时，请寄送标明价格的各种样品。', pinyin: 'Tóngshí, qǐng jìsòng biāomíng jiàgé de gèzhǒng yàngpǐn.', vi: 'Đồng thời xin gửi các loại hàng mẫu có ghi rõ giá.' },
        ],
      },
    ],
    formalVsCasual: [
      {
        casual: { zh: '听说你们公司想出售干果，我公司对贵公司生产的干果很感兴趣。', pinyin: '', vi: 'Câu 1 (P.25)' },
        formal: { zh: '获悉贵司经营干果出口业务，我方对贵司产品颇感兴趣。', pinyin: '', vi: 'Dùng 获悉、贵司、颇感兴趣。' },
      },
      {
        casual: { zh: '所以写了这封信询问这些产品的规格、包装、价格。', pinyin: '', vi: 'Câu 2 (P.26)' },
        formal: { zh: '特此致函，询问上述产品之规格、包装方式及CIF最优报价。', pinyin: '', vi: 'Dùng 特此致函、上述产品、最优报价。' },
      },
      {
        casual: { zh: '如果到9月15号左右还没收到答复，我们就会找别的货源。', pinyin: '', vi: 'Câu 3 (P.26)' },
        formal: { zh: '盼于9月15日前赐复，以便我方及时安排采购事宜。', pinyin: '', vi: 'Không đe dọa; dùng 盼于……前赐复。' },
      },
      {
        casual: { zh: '腰果是我们地方的人最喜欢吃的食品之一。', pinyin: '', vi: 'Câu 4 (P.26)' },
        formal: { zh: '腰果乃本地消费者颇为青睐的食品之一，市场需求旺盛。', pinyin: '', vi: 'Dùng 本地消费者、颇为青睐、需求旺盛。' },
      },
      {
        casual: { zh: '这次一定要给他们写一封信，让他们尽快回复。', pinyin: '', vi: 'Câu 5 (P.26)' },
        formal: { zh: '此次务必致函贵司，恳请早日赐复。', pinyin: '', vi: 'Dùng 务必致函、恳请早日赐复。' },
      },
    ],
    commonPitfalls: [
      { zh: '避坑：不可直接威胁“没收到答复就找别的货源”；不要把“CIF价格”写成冗长的口语“成本加运费加保险费”；称呼不可把标题与公司名混在一起。', pinyin: 'Bìkēng: Bùkě wēixié zhǎo biéde huòyuán.', vi: 'Tránh đe dọa tìm nguồn khác và nhầm lẫn tiêu đề với xưng hô.' },
    ],
    vocab: [
      {
        word: '板栗',
        pinyin: 'bǎnlì',
        pos: '名',
        vi: 'hạt dẻ',
        example: {
          zh: '特此致函，询问贵公司目前是否可供应优质板栗产品。',
          vi: 'Nay xin gửi thư hỏi hiện tại quý công ty có thể cung ứng sản phẩm hạt dẻ chất lượng cao hay không.',
        },
      },
      {
        word: '核桃',
        pinyin: 'hétáo',
        pos: '名',
        vi: 'hạt óc chó',
        example: {
          zh: '我公司计划在下月进口一批中国出产的新鲜核桃。',
          vi: 'Công ty chúng tôi dự định tháng tới nhập khẩu một lô hạt óc chó tươi xuất xứ Trung Quốc.',
        },
      },
      {
        word: '询盘',
        pinyin: 'xúnpán',
        pos: '名',
        vi: 'yêu cầu báo giá',
        example: {
          zh: '感谢贵公司对我方的询盘迅速做出详尽答复。',
          vi: 'Cảm ơn quý công ty đã nhanh chóng phản hồi chi tiết đối với thư hỏi giá của bên tôi.',
        },
      },
      {
        word: '搜索',
        pinyin: 'sōusuǒ',
        pos: '动',
        vi: 'tìm kiếm',
        example: {
          zh: '我们从网上搜索得知贵公司是中国坚果行业的领先出口商。',
          vi: 'Chúng tôi tìm kiếm trên mạng và được biết quý công ty là nhà xuất khẩu hàng đầu ngành hạt khô Trung Quốc.',
        },
      },
      {
        word: '坚果',
        pinyin: 'jiānguǒ',
        pos: '名',
        vi: 'hạt khô, các loại hạt',
        example: {
          zh: '本地市场对高品质坚果需求旺盛，双方合作前景广阔。',
          vi: 'Thị trường nội địa có nhu cầu rất mạnh đối với các loại hạt khô chất lượng cao, triển vọng hợp tác rộng mở.',
        },
      },
      {
        word: '领先',
        pinyin: 'lǐngxiān',
        pos: '动',
        vi: 'dẫn đầu',
        example: {
          zh: '贵公司在农产品加工与出口领域一直处于行业领先地位。',
          vi: 'Quý công ty luôn giữ vị thế dẫn đầu trong ngành chế biến và xuất khẩu nông sản.',
        },
      },
      {
        word: '专营',
        pinyin: 'zhuānyíng',
        pos: '动',
        vi: 'chuyên kinh doanh',
        example: {
          zh: '这家老字号商行是专营各类天然食品的，信誉良好。',
          vi: 'Cơ sở kinh doanh lâu năm này chuyên kinh doanh các loại thực phẩm tự nhiên, uy tín rất tốt.',
        },
      },
      {
        word: '杏仁',
        pinyin: 'xìngrén',
        pos: '名',
        vi: 'hạt hạnh nhân',
        example: {
          zh: '杏仁和腰果在春节前的本地消费市场一直十分畅销。',
          vi: 'Hạt hạnh nhân và hạt điều luôn bán rất chạy tại thị trường nội địa trước dịp Tết.',
        },
      },
      {
        word: '瓜子',
        pinyin: 'guāzǐ',
        pos: '名',
        vi: 'hạt hướng dương',
        example: {
          zh: '请随函寄送瓜子及花生的详细规格和最新报价表。',
          vi: 'Xin gửi kèm thư quy cách chi tiết và bảng báo giá mới nhất của hạt hướng dương và đậu phộng.',
        },
      },
      {
        word: '花生',
        pinyin: 'huāshēng',
        pos: '名',
        vi: 'đậu phộng, lạc',
        example: {
          zh: '我方拟长期采购贵司精选颗粒的花生原料。',
          vi: 'Bên tôi dự định thu mua dài hạn nguyên liệu đậu phộng tuyển chọn của quý công ty.',
        },
      },
      {
        word: '夏威夷果',
        pinyin: 'xiàwēiyíguǒ',
        pos: '名',
        vi: 'hạt mắc-ca',
        example: {
          zh: '由于夏威夷果营养丰富，近年在越南市场的销量持续上升。',
          vi: 'Do hạt mắc-ca giàu dinh dưỡng nên lượng tiêu thụ tại thị trường Việt Nam những năm gần đây tăng liên tục.',
        },
      },
      {
        word: '经销商',
        pinyin: 'jīngxiāoshāng',
        pos: '名',
        vi: 'nhà phân phối',
        example: {
          zh: '我司为胡志明市知名坚果经销商，拥有完善的销售渠道。',
          vi: 'Công ty tôi là nhà phân phối hạt khô uy tín tại TP. Hồ Chí Minh với hệ thống kênh bán hàng hoàn chỉnh.',
        },
      },
      {
        word: '旺盛',
        pinyin: 'wàngshèng',
        pos: '形',
        vi: 'mạnh mẽ, sôi động',
        example: {
          zh: '本地市场对优质进口食品的需求一直保持旺盛态势。',
          vi: 'Nhu cầu của thị trường địa phương đối với thực phẩm nhập khẩu chất lượng cao luôn duy trì ở mức sôi động.',
        },
      },
      {
        word: '前景',
        pinyin: 'qiánjǐng',
        pos: '名',
        vi: 'triển vọng, viễn cảnh',
        example: {
          zh: '这个地方绿色食品市场的发展前景是不可限量的。',
          vi: 'Triển vọng phát triển của thị trường thực phẩm xanh tại khu vực này là không thể đo đếm hết.',
        },
      },
      {
        word: '货源',
        pinyin: 'huòyuán',
        pos: '名',
        vi: 'nguồn hàng',
        example: {
          zh: '我们正在寻找一家货源充足、质量稳定的供应商开展合作。',
          vi: 'Chúng tôi đang tìm một nhà cung cấp có nguồn hàng dồi dào, chất lượng ổn định để hợp tác.',
        },
      },
      {
        word: '供应商',
        pinyin: 'gōngyìngshāng',
        pos: '名',
        vi: 'nhà cung cấp',
        example: {
          zh: '若贵方条件符合要求，我方愿将其列为核心供应商。',
          vi: 'Nếu điều kiện quý bên đáp ứng yêu cầu, bên tôi sẵn sàng đưa quý bên vào danh sách nhà cung cấp nòng cốt.',
        },
      },
      {
        word: '报盘',
        pinyin: 'bàopán',
        pos: '动/名',
        vi: 'báo giá / bảng báo giá',
        example: {
          zh: '若贵司目前可以供应上述产品，请按CIF条款向我方报盘。',
          vi: 'Nếu quý công ty hiện có thể cung ứng các sản phẩm trên, xin vui lòng báo giá cho bên tôi theo điều kiện CIF.',
        },
      },
      {
        word: '参数',
        pinyin: 'cānshù',
        pos: '名',
        vi: 'thông số kỹ thuật',
        example: {
          zh: '新产品的核心参数必须符合国际认证标准，方能顺利出口。',
          vi: 'Thông số kỹ thuật cốt lõi của sản phẩm mới phải đạt chuẩn chứng nhận quốc tế mới xuất khẩu thuận lợi được.',
        },
      },
      {
        word: '标明',
        pinyin: 'biāomíng',
        pos: '动',
        vi: 'ghi rõ, đánh dấu',
        example: {
          zh: '请贵方寄送标明价格的样品，以便我方部门评估核对。',
          vi: 'Xin quý bên gửi mẫu hàng có ghi rõ giá để bộ phận của chúng tôi đánh giá và đối chiếu.',
        },
      },
      {
        word: '且',
        pinyin: 'qiě',
        pos: '连',
        vi: 'và, hơn nữa',
        example: {
          zh: '如果贵方产品质量可靠且价格合理，我们将考虑大量订货。',
          vi: 'Nếu chất lượng sản phẩm của quý bên đáng tin cậy và giá cả hợp lý, chúng tôi sẽ cân nhắc đặt hàng số lượng lớn.',
        },
      },
      {
        word: '给予',
        pinyin: 'jǐyǔ',
        pos: '动',
        vi: 'cung cấp, trao cho',
        example: {
          zh: '若能给予最优惠折扣条件，我方将立即确认首批订单。',
          vi: 'Nếu có thể trao điều kiện chiết khấu ưu đãi nhất, bên tôi sẽ lập tức xác nhận đơn hàng đầu tiên.',
        },
      },
      {
        word: '供销合同',
        pinyin: 'gōngxiāo hétong',
        pos: '名',
        vi: 'hợp đồng tiêu thụ',
        example: {
          zh: '自2018年以来，我公司与全国多家大型超市签订了长期供销合同。',
          vi: 'Từ năm 2018 đến nay, công ty chúng tôi đã ký kết hợp đồng tiêu thụ dài hạn với nhiều siêu thị lớn toàn quốc.',
        },
      },
    ],
    collocations: [
      { left: '搜索', right: '信息', phrase: '搜索信息', vi: 'tìm kiếm thông tin' },
      { left: '标明', right: '价格', phrase: '标明价格', vi: 'ghi rõ giá cả' },
      { left: '给予', right: '帮助', phrase: '给予帮助', vi: 'đem lại / trao sự giúp đỡ', note: 'Trong bài mẫu cũng dùng: 给予折扣' },
      { left: '打', right: '折扣', phrase: '打折扣', vi: 'giảm giá, chiết khấu' },
      { left: '详细', right: '说明', phrase: '详细说明', vi: 'giải thích / thuyết minh chi tiết' },
      { left: '货源', right: '充足', phrase: '货源充足', vi: 'nguồn hàng dồi dào' },
      { left: '前景', right: '乐观', phrase: '前景乐观', vi: 'triển vọng lạc quan' },
      { left: '尽快', right: '解决', phrase: '尽快解决', vi: 'nhanh chóng giải quyết' },
    ],
    mindmap: {
      id: 'w2-l2-root',
      label: { zh: '第二课：询盘函', pinyin: 'Xúnpán hán', vi: 'Bài 2: Thư hỏi hàng' },
      detail: { zh: '交易磋商四环节（询盘、发盘、还盘、接受）之首，买方主动询问交易条件。', pinyin: 'Cuōshāng dì yī bù.', vi: 'Bước 1 của đàm phán thương mại.' },
      children: [
        {
          id: 'w2-l2-1',
          label: { zh: '1. 询盘函结构（4部分）', pinyin: 'Jiégòu', vi: '1. Cấu trúc 4 phần' },
          detail: { zh: '①主题（关于XX采购询价函）；②称呼（尊敬的[公司全称]）；③正文（信息来源→5项询盘要点→合作意向→礼节用语）；④落款（公司/部门/职务/姓名/日期）。', pinyin: '4 bùfèn.', vi: 'Tiêu đề → Xưng hô → Thân thư → Ký tên.' },
        },
        {
          id: 'w2-l2-2',
          label: { zh: '2. 5项核心询盘条件', pinyin: 'Xúnpán yàodiǎn', vi: '2. 5 điều kiện hỏi giá' },
          detail: { zh: '1) 目录与规格包装；2) FOB/CIF报价；3) 结算方式；4) 交货周期；5) MOQ（最低起订量）+ 寄送标明价格的样品。', pinyin: '5 xiàng tiáojiàn.', vi: 'Quy cách, giá FOB/CIF, thanh toán, giao hàng, MOQ + mẫu.' },
        },
        {
          id: 'w2-l2-3',
          label: { zh: '3. 4大写作注意事项', pinyin: 'Zhùyì shìxiàng', vi: '3. 4 nguyên tắc viết' },
          detail: { zh: '专业性（正式礼貌）、具体性（条列清楚）、诚意（长期合作而非只打听价格）、完整性。', pinyin: 'Zhuānyè, jùtǐ, chéngyì, wánzhěng.', vi: 'Chuyên nghiệp, cụ thể, thành ý, đầy đủ.' },
        },
        {
          id: 'w2-l2-4',
          label: { zh: '4. 常用表达（4大句型）', pinyin: 'Chángyòng biǎodá', vi: '4. Mẫu câu trọng tâm' },
          detail: { zh: '①从……得知（获悉）；②寻找……作为……；③如果……且……；④请寄送……/请……寄来……。', pinyin: '4 gè jùxíng.', vi: '4 mẫu câu vàng Bài 2.' },
        },
      ],
    },
  },

  // ==================== BÀI 3 ====================
  {
    lesson: 3,
    title: { zh: '第三课：报盘函', pinyin: 'Dì sān kè: Bàopán hán', vi: 'Bài 3: Thư báo giá' },
    subtitle: { zh: '考纲重点：选择题 + 成段表达 + 书信写作', pinyin: 'Zhòngdiǎn: Xuǎnzé + Chéngduàn + Shūxìn', vi: 'Trọng tâm thi: Trắc nghiệm + Đoạn văn + Thư hoàn chỉnh' },
    examScope: 'mc_and_essay',
    summary: {
      zh: '报盘函（又称报价函）是卖方向买方提出的具有法律效力的书面承诺（可回复询盘，也可主动发出）。必须写明商品信息、价格条款及报盘有效期。',
      pinyin: 'Bàopán hán shì jùyǒu fǎlǜ xiàolì de shūmiàn chéngnuò.',
      vi: 'Thư báo giá là cam kết có hiệu lực pháp lý của bên bán. Phải ghi rõ thông tin hàng, giá, thanh toán và thời hạn hiệu lực.',
    },
    structureSteps: [
      { zh: '1. 感谢询盘：来函收悉，感谢贵司对我司产品的关注与询盘。', pinyin: '1. Gǎnxiè xúnpán', vi: '1. Cảm ơn thư hỏi giá.' },
      { zh: '2. 兹报实盘（核心）：写明报盘有效期（以X月X日前贵方复到为有效）、规格、起订量、CIF/FOB单价、付款方式、装运期。', pinyin: '2. Zī bào shípán', vi: '2. Báo thực bàn: hiệu lực, quy cách, MOQ, giá, thanh toán, giao hàng.' },
      { zh: '3. 适当催促（因……，故……）：说明产量趋紧、需求旺盛、价格将上涨，促请尽早回复。', pinyin: '3. Shìdàng cuīcù', vi: '3. Thúc giục khéo bằng lý do cung-cầu.' },
      { zh: '4. 附带推广与结语：附上目录及报价单，表达“定然竭诚提供优质服务”与“敬候佳音”。', pinyin: '4. Fùdài tuīguǎng', vi: '4. Gửi kèm catalog & kết thư lịch sự.' },
    ],
    keyPatterns: [
      {
        pattern: { zh: '兹', pinyin: 'zī', vi: 'Nay, hiện tại (trang trọng)' },
        boldTerms: ['兹'],
        examples: [
          { zh: '兹报实盘，以我方时间9月26日之前复到为有效。', pinyin: 'Zī bào shípán...', vi: 'Nay báo thực bàn, có hiệu lực khi hồi âm trước 26/9.' },
        ],
      },
      {
        pattern: { zh: '以……为有效', pinyin: 'yǐ ... wéi yǒuxiào', vi: 'Có hiệu lực đến ...' },
        boldTerms: ['以', '为有效'],
        examples: [
          { zh: '本公司所报实盘，以自即日起10日内复到为有效。', pinyin: 'Yǐ zì jírì qǐ 10 rì nèi fùdào wéi yǒuxiào.', vi: 'Thực bàn có hiệu lực khi hồi âm trong 10 ngày kể từ hôm nay.' },
        ],
      },
      {
        pattern: { zh: '定然', pinyin: 'dìngrán', vi: 'Nhất định sẽ' },
        boldTerms: ['定然'],
        examples: [
          { zh: '若贵方感兴趣，请与我们联系，我们定然提供最优质的服务与最优惠的价格。', pinyin: 'Wǒmen dìngrán tígōng zuì yōuzhì de fúwù...', vi: 'Chúng tôi nhất định sẽ cung cấp dịch vụ tốt nhất và giá ưu đãi nhất.' },
        ],
      },
      {
        pattern: { zh: '因……，故……', pinyin: 'yīn ..., gù ...', vi: 'Do ..., nên ...' },
        boldTerms: ['因', '故'],
        examples: [
          { zh: '因咖啡豆产量供不应求，故请贵方尽早做出决定，以便我方及时安排供应。', pinyin: 'Yīn kāfēidòu chǎnliàng gōng bù yìng qiú, gù qǐng guìfāng jǐnzǎo zuòchū juédìng.', vi: 'Do cung không đủ cầu, nên xin quý bên sớm quyết định.' },
        ],
      },
    ],
    formalVsCasual: [
      {
        casual: { zh: '你们5月12号的信我们收到了，感谢贵公司对我们产品的询盘。', pinyin: '', vi: 'Câu 1 (P.36)' },
        formal: { zh: '贵司5月12日来函收悉，谨就贵司对我司产品的询盘深表谢意。', pinyin: '', vi: 'Dùng 贵司、来函收悉、深表谢意。' },
      },
      {
        casual: { zh: '现在货不太够，我们2月10号前可能赶不完生产。', pinyin: '', vi: 'Câu 2 (P.36)' },
        formal: { zh: '鉴于近期货源趋紧，我方恐难于2月10日前完成生产任务。', pinyin: '', vi: 'Dùng 鉴于、货源趋紧、恐难于。' },
      },
      {
        casual: { zh: '我们这边一般是用不可撤销信用证来付的。', pinyin: '', vi: 'Câu 3 (P.37)' },
        formal: { zh: '我方通常采用不可撤销即期信用证方式结算。', pinyin: '', vi: 'Dùng 采用……方式结算。' },
      },
      {
        casual: { zh: '受最近疫情影响，我们产量掉了30%，可能没办法按时交货了。', pinyin: '', vi: 'Câu 4 (P.37)' },
        formal: { zh: '受近期疫情影响，我司产量下降30%，恐未能如期交货，敬请谅解。', pinyin: '', vi: 'Dùng 产量下降、未能如期交货。' },
      },
      {
        casual: { zh: '如果你们觉得报价可以的话，就早点联系我们，开个信用证，我们好安排。', pinyin: '', vi: 'Câu 5 (P.37)' },
        formal: { zh: '如贵方对上述报价无异议，敬请尽早联系并开立信用证，以便我方妥善安排。', pinyin: '', vi: 'Dùng 如无异议、开立信用证、以便妥善安排。' },
      },
    ],
    commonPitfalls: [
      { zh: '避坑：报盘函具有法律效力，不可写“要看我们公司最后决定才能算数”；避免口语“大概不低于100万左右”、“早点回复我们”。', pinyin: 'Bìkēng: Bàopán jùyǒu fǎlǜ xiàolì.', vi: 'Tránh từ ngữ mơ hồ, thiếu thời hạn hiệu lực.' },
    ],
    vocab: [
      {
        word: '来函',
        pinyin: 'láihán',
        pos: '动/名',
        vi: 'gửi thư đến / thư gửi đến',
        example: {
          zh: '贵公司于9月10日来函已悉，感谢贵司对我司产品的关注。',
          vi: 'Thư gửi đến ngày 10/9 của quý công ty chúng tôi đã nhận được, cảm ơn sự quan tâm của quý vị.',
        },
      },
      {
        word: '兹',
        pinyin: 'zī',
        pos: '名/副',
        vi: 'nay, hiện tại (trang trọng)',
        example: {
          zh: '兹报实盘如下：本报价以我方于3月5日前贵方复到为有效。',
          vi: 'Nay xin báo giá thực bàn như sau: báo giá có hiệu lực khi hồi âm đến bên tôi trước ngày 5/3.',
        },
      },
      {
        word: '复到',
        pinyin: 'fùdào',
        pos: '动',
        vi: 'phản hồi đến',
        example: {
          zh: '本公司所报实盘，以自即日起十日内复到我方为有效。',
          vi: 'Chào hàng cố định do công ty tôi đưa ra có hiệu lực khi phản hồi đến trong vòng 10 ngày kể từ hôm nay.',
        },
      },
      {
        word: '罗布斯塔',
        pinyin: 'luóbùsītǎ',
        pos: '名',
        vi: 'cà phê Robusta',
        example: {
          zh: '我司供应的罗布斯塔咖啡豆品质优良，深受亚洲客户欢迎。',
          vi: 'Hạt cà phê Robusta do công ty tôi cung ứng có chất lượng vượt trội, rất được khách châu Á ưa chuộng.',
        },
      },
      {
        word: '抛光',
        pinyin: 'pāoguāng',
        pos: '动',
        vi: 'đánh bóng',
        example: {
          zh: '本批次咖啡豆为手选抛光品，外观圆润且色泽均匀。',
          vi: 'Lô cà phê lần này là hàng tuyển chọn thủ công và đánh bóng, hạt tròn đều và màu sắc đồng nhất.',
        },
      },
      {
        word: '目',
        pinyin: 'mù',
        pos: '量',
        vi: 'lưới sàng (đơn vị đo kích cỡ hạt)',
        example: {
          zh: '此次报盘产品为18目罗布斯塔生豆，符合出口分级标准。',
          vi: 'Sản phẩm báo giá lần này là hạt sống Robusta sàng 18, đạt tiêu chuẩn phân loại xuất khẩu.',
        },
      },
      {
        word: '起订量',
        pinyin: 'qǐdìngliàng',
        pos: '名',
        vi: 'số lượng đặt tối thiểu',
        example: {
          zh: '该规格咖啡豆的最低起订量为5公吨，支持分批装运。',
          vi: 'Số lượng đặt tối thiểu của quy cách cà phê này là 5 tấn, hỗ trợ giao hàng từng đợt.',
        },
      },
      {
        word: '手选',
        pinyin: 'shǒuxuǎn',
        pos: '动',
        vi: 'tuyển chọn thủ công',
        example: {
          zh: '每一批精品咖啡豆均经过人工精细手选，确保杂质极少。',
          vi: 'Mỗi lô cà phê đặc sản đều qua khâu tuyển chọn thủ công kỹ lưỡng để bảo đảm ít tạp chất nhất.',
        },
      },
      {
        word: '旺盛',
        pinyin: 'wàngshèng',
        pos: '形',
        vi: '(nhu cầu) tăng cao, mạnh mẽ',
        example: {
          zh: '近日因产量趋紧而市场需求持续旺盛，价格恐有上调趋势。',
          vi: 'Gần đây do sản lượng khan hiếm trong khi nhu cầu thị trường tiếp tục tăng cao, giá có xu hướng đi lên.',
        },
      },
      {
        word: '大士港',
        pinyin: 'Dàshì gǎng',
        pos: '名',
        vi: 'cảng Tuas (Singapore)',
        example: {
          zh: '本次报盘CIF大士港价为每公吨1,900美元整。',
          vi: 'Lần báo giá này theo điều kiện CIF cảng Tuas (Singapore) là tròn 1.900 USD mỗi tấn.',
        },
      },
      {
        word: '水洗豆',
        pinyin: 'shuǐxǐdòu',
        pos: '名',
        vi: 'hạt chế biến ướt',
        example: {
          zh: '此外，本公司还出口多种水洗豆及未抛光豆供贵方挑选。',
          vi: 'Ngoài ra, công ty tôi còn xuất khẩu nhiều loại hạt chế biến ướt và hạt chưa đánh bóng để quý bên lựa chọn.',
        },
      },
      {
        word: '产品目录',
        pinyin: 'chǎnpǐn mùlù',
        pos: '名',
        vi: 'danh mục sản phẩm',
        example: {
          zh: '随函附上最新产品目录及报价单，供贵方采购团队参考。',
          vi: 'Kèm theo thư là danh mục sản phẩm mới nhất và bảng báo giá để đội ngũ thu mua quý bên tham khảo.',
        },
      },
      {
        word: '实盘',
        pinyin: 'shípán',
        pos: '名',
        vi: 'chào hàng cố định (thực bàn)',
        example: {
          zh: '以上实盘需由贵公司于6月20日前回复确认方为有效。',
          vi: 'Thực bàn nêu trên cần quý công ty phản hồi xác nhận trước ngày 20/6 mới có hiệu lực.',
        },
        isExtra: true,
      },
      {
        word: '供不应求',
        pinyin: 'gōng bù yìng qiú',
        pos: '成',
        vi: 'cung không đủ cầu',
        example: {
          zh: '因咖啡豆产量供不应求，故请贵方尽早做出订货决定。',
          vi: 'Do sản lượng cà phê cung không đủ cầu, xin quý bên sớm đưa ra quyết định đặt hàng.',
        },
        isExtra: true,
      },
      {
        word: '称心如意',
        pinyin: 'chènxīn rúyì',
        pos: '成',
        vi: 'hoàn toàn hài lòng',
        example: {
          zh: '我方将竭诚提供令贵方称心如意的产品质量与报价条件。',
          vi: 'Bên tôi sẽ tận tâm mang đến chất lượng sản phẩm và điều kiện báo giá khiến quý bên hoàn toàn hài lòng.',
        },
        isExtra: true,
      },
      {
        word: '档次',
        pinyin: 'dàngcì',
        pos: '名',
        vi: 'cấp bậc, chất lượng',
        example: {
          zh: '本次推出的新品大幅提高了产品档次，更适合高端市场。',
          vi: 'Sản phẩm mới ra mắt lần này nâng cao rõ rệt đẳng cấp sản phẩm, phù hợp hơn với phân khúc cao cấp.',
        },
        isExtra: true,
      },
    ],
    collocations: [
      { left: '来函', right: '询盘', phrase: '来函询盘', vi: 'gửi thư hỏi hàng / hỏi giá' },
      { left: '产量', right: '大跌', phrase: '产量大跌', vi: 'sản lượng sụt giảm mạnh' },
      { left: '需求', right: '旺盛', phrase: '需求旺盛', vi: 'nhu cầu tăng cao / sôi động' },
      { left: '货源', right: '紧张', phrase: '货源紧张', vi: 'nguồn hàng căng thẳng, khan hiếm' },
      { left: '提高', right: '档次', phrase: '提高档次', vi: 'nâng cao đẳng cấp, chất lượng' },
      { left: '开立', right: '信用证', phrase: '开立信用证', vi: 'mở thư tín dụng (L/C)' },
      { left: '形势', right: '复杂', phrase: '形势复杂', vi: 'tình hình phức tạp' },
      { left: '寻找', right: '商机', phrase: '寻找商机', vi: 'tìm kiếm cơ hội kinh doanh' },
    ],
    mindmap: {
      id: 'w2-l3-root',
      label: { zh: '第三课：报盘函', pinyin: 'Bàopán hán', vi: 'Bài 3: Thư báo giá' },
      detail: { zh: '卖方发出的具有法律效力的书面报价（可回复询盘或主动发出）。', pinyin: 'Jùyǒu fǎlǜ xiàolì de shūmiàn bàojià.', vi: 'Báo giá bằng văn bản có hiệu lực pháp lý.' },
      children: [
        {
          id: 'w2-l3-1',
          label: { zh: '1. 基本格式（4部分）', pinyin: 'Jiégòu', vi: '1. Bố cục 4 phần' },
          detail: { zh: '①标题；②称呼；③正文（感谢询盘→具体报盘→有效期）；④落款（公司名称/签名/日期）。', pinyin: '4 bùfèn.', vi: 'Tiêu đề → Xưng hô → Thân thư → Ký tên.' },
        },
        {
          id: 'w2-l3-2',
          label: { zh: '2. 3大核心内容', pinyin: 'Héxīn nèiróng', vi: '2. 3 nội dung cốt lõi' },
          detail: { zh: '①商品信息（名称/型号/规格/产地）；②价格条款（单价/总价/起订量/付款）；③报盘有效期（以……复到为有效）。', pinyin: 'Shāngpǐn, jiàgé, yǒuxiàoqī.', vi: 'Thông tin hàng, điều khoản giá, thời hạn hiệu lực.' },
        },
        {
          id: 'w2-l3-3',
          label: { zh: '3. 常用表达（4大句型）', pinyin: 'Chángyòng biǎodá', vi: '3. 4 mẫu câu vàng' },
          detail: { zh: '①兹（兹报实盘）；②以……为有效；③定然；④因……，故……。', pinyin: 'Zī, yǐ...wéi yǒuxiào, dìngrán, yīn...gù...', vi: '4 mẫu câu trọng tâm Bài 3.' },
        },
        {
          id: 'w2-l3-4',
          label: { zh: '4. 法律严谨性（避坑）', pinyin: 'Yánjǐnxìng', vi: '4. Tính chặt chẽ pháp lý' },
          detail: { zh: '措辞准确无歧义，不可写“看最后决定才能算数”或“大概……左右”。', pinyin: 'Bìmiǎn móhu cuòcí.', vi: 'Tránh từ ngữ mơ hồ.' },
        },
      ],
    },
  },

  // ==================== BÀI 4 ====================
  {
    lesson: 4,
    title: { zh: '第四课：还盘函', pinyin: 'Dì sì kè: Huánpán hán', vi: 'Bài 4: Thư hoàn giá (trả giá)' },
    subtitle: { zh: '考纲重点：选择题 + 成段表达 + 书信写作', pinyin: 'Zhòngdiǎn: Xuǎnzé + Chéngduàn + Shūxìn', vi: 'Trọng tâm thi: Trắc nghiệm + Đoạn văn + Thư hoàn chỉnh' },
    examScope: 'mc_and_essay',
    summary: {
      zh: '还盘不仅是商讨价钱，还涉及交货期、付款方式等各种交易条件。策略是“先肯定品质，再有理有据提出修改，最后以大订单吸引对方”。',
      pinyin: 'Huánpán bùjǐn shì shāngtǎo jiàqián, hái shèjí gèzhǒng jiāoyì tiáojiàn.',
      vi: 'Hoàn giá gồm cả giá, thời gian giao, thanh toán. Chiến lược: khen trước → nêu lý do có số liệu → đưa mức mới + đơn lớn.',
    },
    structureSteps: [
      { zh: '1. 感谢原报价：礼貌回应对方的报盘和样品。', pinyin: '1. Gǎnxiè yuán bàojià', vi: '1. Cảm ơn báo giá ban đầu.' },
      { zh: '2. 肯定优势，提出不接受理由：先夸样品款式/质量，再客观对比同行报价（高出X%）或交货期。', pinyin: '2. Shuōmíng lǐyóu', vi: '2. Khen chất lượng rồi nêu lý do có số liệu.' },
      { zh: '3. 提出具体还盘条件：列明希望调整的单价、交货期或付款方式。', pinyin: '3. Tíchū huánpán', vi: '3. Đề xuất điều kiện hoàn giá rõ ràng.' },
      { zh: '4. 表达协商意愿：以“订单总额不低于X万美元”促成合作，“盼复”。', pinyin: '4. Xiéshāng yìyuàn', vi: '4. Hứa hẹn đơn lớn để thuyết phục.' },
    ],
    keyPatterns: [
      {
        pattern: { zh: '从……到……都很/都是……', pinyin: 'cóng ... dào ... dōu hěn ...', vi: 'Từ ... đến ... đều rất ...' },
        boldTerms: ['从', '到', '都很'],
        examples: [
          { zh: '贵方样品从款式到面料都很讲究，我们非常满意。', pinyin: 'Guìfāng yàngpǐn cóng kuǎnshì dào miànliào dōu hěn jiǎngjiu.', vi: 'Mẫu từ kiểu dáng đến chất liệu đều rất trau chuốt.' },
        ],
      },
      {
        pattern: { zh: '至于……，……认为……', pinyin: 'zhìyú ..., ... rènwéi ...', vi: 'Về phần ..., ... cho rằng ...' },
        boldTerms: ['至于', '认为'],
        examples: [
          { zh: '至于价格我方认为贵方报得太高，我方难以接受。', pinyin: 'Zhìyú jiàgé wǒfāng rènwéi guìfāng bào de tài gāo.', vi: 'Về phần giá, bên tôi cho rằng giá quá cao, khó chấp nhận.' },
        ],
      },
      {
        pattern: { zh: '……不低于……', pinyin: '... bù dīyú ...', vi: '... không dưới / tối thiểu ...' },
        boldTerms: ['不低于'],
        examples: [
          { zh: '我方这次订单总额不低于5万美元，该笔大订单是值得贵方考虑的。', pinyin: 'Wǒfāng zhècì dìngdān zǒng\'é bù dīyú 5 wàn Měiyuán.', vi: 'Tổng đơn hàng không dưới 50.000 USD, rất đáng để quý bên cân nhắc.' },
        ],
      },
      {
        pattern: { zh: '……与……相当，但……', pinyin: '... yǔ ... xiāngdāng, dàn ...', vi: '... tương đương với ..., nhưng ...' },
        boldTerms: ['与', '相当', '但'],
        examples: [
          { zh: '他们的产品与贵方产品相当，但报价却低于贵方10%～15%。', pinyin: 'Tāmen de chǎnpǐn yǔ guìfāng chǎnpǐn xiāngdāng, dàn bàojià què dīyú guìfāng 10%–15%.', vi: 'Sản phẩm tương đương quý bên, nhưng báo giá thấp hơn 10%–15%.' },
        ],
      },
    ],
    formalVsCasual: [
      {
        casual: { zh: '贵方产品质量可靠，服务也很好，但是价格有点贵了。', pinyin: '', vi: 'Câu 1 (P.48)' },
        formal: { zh: '贵方产品质量可靠，服务亦颇为周到，然报价偏高。', pinyin: '', vi: 'Dùng 颇为周到、然报价偏高。' },
      },
      {
        casual: { zh: '你们报的这个价格太高了，我们没办法接受！', pinyin: '', vi: 'Câu 2 (P.48)' },
        formal: { zh: '至于价格方面，我方认为贵方报价偏高，实难接受。', pinyin: '', vi: 'Dùng 至于、报价偏高、实难接受。' },
      },
      {
        casual: { zh: '最少要订1000件才能给优惠价。', pinyin: '', vi: 'Câu 3 (P.48)' },
        formal: { zh: '最低起订量不低于1000件，方可享受优惠价格。', pinyin: '', vi: 'Dùng 不低于、方可。' },
      },
      {
        casual: { zh: '他们的货跟你们的差不多，但价格低15%。', pinyin: '', vi: 'Câu 4 (P.48)' },
        formal: { zh: '其他供应商同类产品质量与贵方相当，但报价低于贵方15%。', pinyin: '', vi: 'Dùng 与……相当，但报价低于……。' },
      },
      {
        casual: { zh: '如果你们愿意把价格降低13%，双方仍有进一步合作的可能。', pinyin: '', vi: 'Câu 5 (P.48)' },
        formal: { zh: '若贵方愿将价格下调13%，双方仍有进一步合作之空间。', pinyin: '', vi: 'Dùng 若贵方愿将、下调、合作之空间。' },
      },
    ],
    commonPitfalls: [
      { zh: '避坑：不可用生硬威胁语气（如“你们应该考虑考虑”、“立马订货”）；“还盘”不是直接拒绝报价，而是修改条件继续谈判；要通盘考虑价格、交货期与付款条款。', pinyin: 'Bìkēng: Bùkě yòng shēngyìng yǔqì.', vi: 'Tránh giọng điệu ép buộc, phân biệt hoàn giá với từ chối thẳng.' },
    ],
    vocab: [
      {
        word: '制衣厂',
        pinyin: 'zhìyīchǎng',
        pos: '名',
        vi: 'xưởng may mặc',
        example: {
          zh: '我方与中国多家制衣厂一直保持着稳定的业务往来。',
          vi: 'Bên tôi luôn duy trì giao dịch kinh doanh ổn định với nhiều xưởng may mặc tại Trung Quốc.',
        },
      },
      {
        word: '面料',
        pinyin: 'miànliào',
        pos: '名',
        vi: 'chất liệu vải',
        example: {
          zh: '贵方样品从款式到面料都很讲究，我方对此深感满意。',
          vi: 'Hàng mẫu của quý bên từ kiểu dáng đến chất liệu vải đều rất chỉn chu, chúng tôi vô cùng hài lòng.',
        },
      },
      {
        word: '讲究',
        pinyin: 'jiǎngjiu',
        pos: '动/形',
        vi: 'chú trọng / cầu kỳ',
        example: {
          zh: '做商务谈判既要坚持原则，也要讲究沟通方式与分寸。',
          vi: 'Khi đàm phán thương mại vừa phải giữ nguyên tắc, vừa phải chú trọng cách thức và chừng mực giao tiếp.',
        },
      },
      {
        word: '低于',
        pinyin: 'dīyú',
        pos: '动',
        vi: 'thấp hơn, dưới mức',
        example: {
          zh: '同行产品质量与贵方相当，但报价普遍低于贵方10%至15%。',
          vi: 'Chất lượng sản phẩm đối tác khác tương đương quý bên, nhưng báo giá nhìn chung thấp hơn quý bên từ 10% đến 15%.',
        },
      },
      {
        word: '降低',
        pinyin: 'jiàngdī',
        pos: '动',
        vi: 'giảm xuống, hạ thấp',
        example: {
          zh: '我们目前的重点任务是优化流程以降低生产成本和风险。',
          vi: 'Nhiệm vụ trọng tâm hiện nay của chúng tôi là tối ưu quy trình để giảm chi phí sản xuất và rủi ro.',
        },
      },
      {
        word: '预计',
        pinyin: 'yùjì',
        pos: '动',
        vi: 'dự kiến',
        example: {
          zh: '此次订单总额预计不低于5万美元，盼贵方认真考虑还盘。',
          vi: 'Tổng giá trị đơn hàng lần này dự kiến không dưới 50.000 USD, mong quý bên cân nhắc nghiêm túc đề nghị trả giá.',
        },
      },
      {
        word: '颇',
        pinyin: 'pō',
        pos: '副',
        vi: 'rất, khá',
        example: {
          zh: '该品牌十年来的市场发展颇为迅速，份额持续扩大。',
          vi: 'Sự phát triển thị trường 10 năm qua của thương hiệu này khá nhanh chóng, thị phần không ngừng mở rộng.',
        },
      },
      {
        word: '具',
        pinyin: 'jù',
        pos: '动',
        vi: 'có',
        example: {
          zh: '此笔大订单对双方而言均是一项颇具吸引力的商业机会。',
          vi: 'Đơn hàng lớn này đối với cả hai bên đều là một cơ hội thương mại rất có sức hấp dẫn.',
        },
      },
      {
        word: '总额',
        pinyin: 'zǒng\'é',
        pos: '名',
        vi: 'tổng số tiền',
        example: {
          zh: '由于该笔订单的总额较少，我方建议在收到单据后电汇支付。',
          vi: 'Do tổng số tiền của đơn hàng này khá nhỏ, chúng tôi đề nghị thanh toán bằng điện chuyển tiền sau khi nhận chứng từ.',
        },
      },
      {
        word: '盼复',
        pinyin: 'pànfù',
        pos: '动',
        vi: 'mong nhận được hồi âm',
        example: {
          zh: '如蒙接受我方还盘，请尽快确认订单，盼复。',
          vi: 'Nếu chấp nhận mức hoàn giá của bên tôi, xin sớm xác nhận đơn hàng, rất mong hồi âm.',
        },
      },
    ],
    collocations: [
      { left: '降低', right: '成本', phrase: '降低成本', vi: 'giảm chi phí' },
      { left: '用料', right: '精良', phrase: '用料精良', vi: 'nguyên liệu / chất liệu tinh xảo' },
      { left: '推销', right: '廉价品', phrase: '推销廉价品', vi: 'tiếp thị / bán hàng giá rẻ' },
      { left: '赶上', right: '世界水平', phrase: '赶上世界水平', vi: 'bắt kịp trình độ thế giới' },
      { left: '做工', right: '粗糙', phrase: '做工粗糙', vi: 'gia công thô sơ, kém tinh xảo' },
      { left: '讲究', right: '仪表', phrase: '讲究仪表', vi: 'chú trọng vẻ ngoài / tác phong' },
      { left: '低于', right: '市场价', phrase: '低于市场价', vi: 'thấp hơn giá thị trường' },
      { left: '销售', right: '旺季', phrase: '销售旺季', vi: 'mùa cao điểm bán hàng' },
    ],
    mindmap: {
      id: 'w2-l4-root',
      label: { zh: '第四课：还盘函', pinyin: 'Huánpán hán', vi: 'Bài 4: Thư hoàn giá' },
      detail: { zh: '收到发盘后，对价格、交货期或付款条款提出调整意见，推动成交。', pinyin: 'Tiáozhěng jiāoyì tiáojiàn.', vi: 'Điều chỉnh điều kiện giao dịch để đi tới thống nhất.' },
      children: [
        {
          id: 'w2-l4-1',
          label: { zh: '1. 信函结构（4部分）', pinyin: 'Jiégòu', vi: '1. Cấu trúc 4 phần' },
          detail: { zh: '①标题（事由+编号）；②称呼；③正文（感谢原报价→提出修改条款→说明理由→表达协商意愿）；④结尾敬语+附件。', pinyin: '4 bùfèn.', vi: 'Tiêu đề → Xưng hô → Thân thư → Kết & Phụ lục.' },
        },
        {
          id: 'w2-l4-2',
          label: { zh: '2. 2大谈判注意要点', pinyin: 'Zhùyì yàodiǎn', vi: '2. 2 lưu ý đàm phán' },
          detail: { zh: '①通盘考虑各交易条件（不仅价格，还有交货期、付款方式）；②依据充分，先肯定质量再用数据说服对方。', pinyin: 'Tōngpán kǎolǜ, yījù chōngfèn.', vi: 'Cân nhắc toàn diện & có căn cứ số liệu.' },
        },
        {
          id: 'w2-l4-3',
          label: { zh: '3. 常用表达（4大句型）', pinyin: 'Chángyòng biǎodá', vi: '3. 4 mẫu câu vàng' },
          detail: { zh: '①从……到……都很/都是……；②至于……，……认为……；③……不低于……；④……与……相当，但……。', pinyin: '4 gè jùxíng.', vi: '4 cấu trúc trọng tâm Bài 4.' },
        },
        {
          id: 'w2-l4-4',
          label: { zh: '4. 常见扣分点', pinyin: 'Kòufēn diǎn', vi: '4. Lỗi cần tránh' },
          detail: { zh: '避免口语“立马订货”、“应该考虑考虑”；区分“还盘”与“直接拒绝报价”的差异。', pinyin: 'Bìmiǎn shēngyìng yǔqì.', vi: 'Tránh giọng điệu ép buộc, khẩu ngữ.' },
        },
      ],
    },
  },

  // ==================== BÀI 5 ====================
  {
    lesson: 5,
    title: { zh: '第五课：订购函', pinyin: 'Dì wǔ kè: Dìnggòu hán', vi: 'Bài 5: Thư đặt hàng' },
    subtitle: { zh: '考纲重点：选择题 + 成段表达 + 书信写作', pinyin: 'Zhòngdiǎn: Xuǎnzé + Chéngduàn + Shūxìn', vi: 'Trọng tâm thi: Trắc nghiệm + Đoạn văn + Thư hoàn chỉnh' },
    examScope: 'mc_and_essay',
    summary: {
      zh: '订购函是达成协议后买方提交的正式书面依据。核心必须明确：商品明细（品名/型号/数量/单价/总额）、价格付款、包装要求、装运与交货时间。',
      pinyin: 'Dìnggòu hán shì dìngdān zhíxíng de shūmiàn yījù.',
      vi: 'Thư đặt hàng là căn cứ văn bản chính thức để thực hiện đơn hàng. Phải rõ: chi tiết hàng, giá & thanh toán, bao bì, vận chuyển & giao hàng.',
    },
    structureSteps: [
      { zh: '1. 感谢与依据：贵司报价单及样品收悉，谨致谢忱；经审慎评估，决定依报价订购。', pinyin: '1. Gǎnxiè yǔ yījù', vi: '1. Xác nhận nhận báo giá/mẫu & quyết định đặt.' },
      { zh: '2. 订单明细（四大块）：①商品明细（品名/型号/数量/单价/总额）；②价格付款；③包装要求（防潮防震）；④装运时间与地点。', pinyin: '2. Dìngdān míngxì', vi: '2. Chi tiết đơn hàng 4 mục rõ ràng.' },
      { zh: '3. 订货条件：要求商品与样品一致，严格按约定执行，不得擅自更改或延误。', pinyin: '3. Dìnghuò tiáojiàn', vi: '3. Cam kết hàng giống mẫu, đúng hạn.' },
      { zh: '4. 礼貌结语：妥善安排……为荷/为盼，携手共创双赢。', pinyin: '4. Jiéyǔ', vi: '4. Kết thư: "...为荷/为盼", cùng có lợi.' },
    ],
    keyPatterns: [
      {
        pattern: { zh: '须/应……且……', pinyin: 'xū/yīng ... qiě ...', vi: 'Phải / Cần ... và ...' },
        boldTerms: ['须', '应', '且'],
        examples: [
          { zh: '所有产品须采用生产厂家的标准包装，且包装材料应充分考虑长途运输需求。', pinyin: 'Suǒyǒu chǎnpǐn xū cǎiyòng ... qiě bāozhuāng cáiliào yīng...', vi: 'Tất cả sản phẩm phải dùng bao bì chuẩn và cân nhắc nhu cầu vận chuyển đường dài.' },
        ],
      },
      {
        pattern: { zh: '按……执行', pinyin: 'àn ... zhíxíng', vi: 'Thực hiện theo ...' },
        boldTerms: ['按', '执行'],
        examples: [
          { zh: '所有发运及交接流程须严格按双方约定之条款执行，不得擅自更改。', pinyin: 'Xū yángé àn shuāngfāng yuēdìng zhī tiáokuǎn zhíxíng.', vi: 'Mọi quy trình phải thực hiện nghiêm theo điều khoản đã thỏa thuận.' },
        ],
      },
      {
        pattern: { zh: '……烦请……', pinyin: '... fánqǐng ...', vi: '... phiền quý bên ...' },
        boldTerms: ['烦请'],
        examples: [
          { zh: '决定依据贵方报价订购下列货品，烦请核实办理。', pinyin: 'Juédìng yījù guìfāng bàojià dìnggòu xiàliè huòpǐn, fánqǐng héshí bànlǐ.', vi: 'Quyết định đặt mua các mặt hàng sau, phiền quý bên xác minh xử lý.' },
        ],
      },
      {
        pattern: { zh: '……为荷 / 为盼', pinyin: '... wéihè / wéipàn', vi: '... lấy làm cảm kích / rất mong đợi' },
        boldTerms: ['为盼', '为荷'],
        examples: [
          { zh: '谨希贵方妥为安排生产与装运事宜，确保合作顺利推进，为盼。', pinyin: 'Jǐnxī guìfāng tuǒwéi ānpái ... wéipàn.', vi: 'Kính mong quý bên sắp xếp ổn thỏa sản xuất và vận chuyển.' },
        ],
      },
    ],
    formalVsCasual: [
      {
        casual: { zh: '你们对这批货还有什么要求，可以马上来函告诉我们。', pinyin: '', vi: 'Câu 1 (P.59)' },
        formal: { zh: '如贵方对本批货物尚有何要求，敬请随时来函告知。', pinyin: '', vi: 'Dùng 尚有何要求、敬请随时来函告知。' },
      },
      {
        casual: { zh: '我公司对贵公司生产的手提包非常满意，现决定订购下面的货品。', pinyin: '', vi: 'Câu 2 (P.60)' },
        formal: { zh: '我司对贵司生产之手提包深表满意，兹决定订购下列货品，烦请核实办理。', pinyin: '', vi: 'Dùng 深表满意、兹决定、下列货品、烦请。' },
      },
      {
        casual: { zh: '信中还包括价格表和产品说明书，欢迎写信来了解相关事情。', pinyin: '', vi: 'Câu 3 (P.60)' },
        formal: { zh: '随函附上价格表及产品说明书，如有垂询，敬请随时致函。', pinyin: '', vi: 'Dùng 随函附上、如有垂询、敬请致函。' },
      },
      {
        casual: { zh: '货物要求迫切，盼望准时交货。', pinyin: '', vi: 'Câu 4 (P.60)' },
        formal: { zh: '因我方急需此货，务请贵方严控进度，如期交货，为盼。', pinyin: '', vi: 'Dùng 急需此货、务请、如期交货、为盼。' },
      },
      {
        casual: { zh: '保险、付款方式可按国际贸易中习惯做法执行。', pinyin: '', vi: 'Câu 5 (P.60)' },
        formal: { zh: '保险及付款条款须严格按国际贸易惯例执行。', pinyin: '', vi: 'Dùng 按国际贸易惯例执行。' },
      },
    ],
    commonPitfalls: [
      { zh: '避坑：不可只写数量而漏掉单价、总价、包装与交货地点；不可把所有条件推给“其余均按国际惯例执行”；不可缺少结尾敬语和日期。', pinyin: 'Bìkēng: Bùkě lòuxiě dānjià, zǒngjià hé jiāohuò dìdiǎn.', vi: 'Tránh thiếu đơn giá, tổng tiền, địa điểm giao hàng.' },
    ],
    vocab: [
      {
        word: '审慎',
        pinyin: 'shěnshèn',
        pos: '形',
        vi: 'kỹ lưỡng, cẩn trọng',
        example: {
          zh: '经本公司相关部门审慎评估，决定依据贵方报价正式订购。',
          vi: 'Sau khi các bộ phận liên quan thẩm định kỹ lưỡng, công ty quyết định đặt hàng chính thức theo báo giá của quý bên.',
        },
      },
      {
        word: '评估',
        pinyin: 'pínggū',
        pos: '动',
        vi: 'đánh giá, thẩm định',
        example: {
          zh: '我们的团队正在评估新产品的市场接受度，再决定订购量。',
          vi: 'Đội ngũ chúng tôi đang đánh giá mức độ đón nhận của thị trường trước khi chốt số lượng đặt mua.',
        },
      },
      {
        word: '谢忱',
        pinyin: 'xièchén',
        pos: '名',
        vi: 'lòng biết ơn sâu sắc',
        example: {
          zh: '贵厂寄来的报价单及样品均已收悉，谨致谢忱。',
          vi: 'Bảng báo giá và hàng mẫu quý xưởng gửi tới chúng tôi đều đã nhận đủ, xin chân thành cảm ơn sâu sắc.',
        },
      },
      {
        word: '扫地机器人',
        pinyin: 'sǎodì jīqìrén',
        pos: '名',
        vi: 'rô-bốt hút bụi lau nhà',
        example: {
          zh: '我方本次向贵厂订购500台S10型号奶白色扫地机器人。',
          vi: 'Đợt này bên tôi đặt mua 500 chiếc rô-bốt hút bụi lau nhà mã S10 màu trắng sữa của quý xưởng.',
        },
      },
      {
        word: '无线吸尘器',
        pinyin: 'wúxiàn xīchénqì',
        pos: '名',
        vi: 'máy hút bụi không dây',
        example: {
          zh: '除扫地机器人外，订单还包括500台X8型号无线吸尘器。',
          vi: 'Ngoài rô-bốt hút bụi lau nhà, đơn hàng còn gồm 500 chiếc máy hút bụi không dây mã X8.',
        },
      },
      {
        word: '技术支持费',
        pinyin: 'jìshù zhīchífèi',
        pos: '名',
        vi: 'phí hỗ trợ kỹ thuật',
        example: {
          zh: '本次订单总金额已包含单价、技术支持费以及全部运输成本。',
          vi: 'Tổng giá trị đơn hàng lần này đã bao gồm đơn giá, phí hỗ trợ kỹ thuật và toàn bộ chi phí vận chuyển.',
        },
      },
      {
        word: '仓储部',
        pinyin: 'cāngchǔ bù',
        pos: '名',
        vi: 'kho; bộ phận kho',
        example: {
          zh: '请贵司于约定日期前将货物准时送达我司胡志明市5号仓储部。',
          vi: 'Xin quý công ty giao hàng đúng hẹn tới bộ phận kho số 5 của công ty tôi tại TP. Hồ Chí Minh trước ngày đã định.',
        },
      },
      {
        word: '擅自',
        pinyin: 'shànzì',
        pos: '副',
        vi: 'tự ý',
        example: {
          zh: '所有发运及交接流程须严格按约定执行，不得擅自更改或延误。',
          vi: 'Mọi quy trình gửi hàng và bàn giao phải thực hiện nghiêm theo thỏa thuận, không được tự ý thay đổi hay chậm trễ.',
        },
      },
      {
        word: '共创',
        pinyin: 'gòngchuàng',
        pos: '动',
        vi: 'cùng kiến tạo, cùng tạo nên',
        example: {
          zh: '期盼双方继续保持长期友好合作关系，携手共创品牌价值。',
          vi: 'Rất mong hai bên tiếp tục duy trì hợp tác hữu nghị lâu dài, chung tay kiến tạo giá trị thương hiệu.',
        },
      },
      {
        word: '双赢',
        pinyin: 'shuāngyíng',
        pos: '动',
        vi: 'đôi bên cùng có lợi',
        example: {
          zh: '我方提出的合作方案兼顾双方利益，真正实现了互利双赢。',
          vi: 'Phương án hợp tác bên tôi đề xuất hài hòa lợi ích hai phía, thực sự đạt được kết quả đôi bên cùng có lợi.',
        },
      },
      {
        word: '悉数',
        pinyin: 'xīshù',
        pos: '副',
        vi: 'toàn bộ, tất cả',
        example: {
          zh: '本合同项下的所有款项，乙方必须在月底前悉数付清。',
          vi: 'Toàn bộ các khoản tiền theo hợp đồng này, Bên B phải thanh toán đầy đủ toàn bộ trước cuối tháng.',
        },
        isExtra: true,
      },
    ],
    collocations: [
      { left: '保留', right: '权利', phrase: '保留权利', vi: 'bảo lưu quyền lợi' },
      { left: '妥善', right: '安排', phrase: '妥善安排', vi: 'sắp xếp ổn thỏa' },
      { left: '国际', right: '惯例', phrase: '国际惯例', vi: 'thông lệ quốc tế' },
      { left: '取消', right: '订单', phrase: '取消订单', vi: 'hủy đơn hàng' },
      { left: '悉数', right: '签收', phrase: '悉数签收', vi: 'ký nhận toàn bộ' },
      { left: '按期', right: '送达', phrase: '按期送达', vi: 'giao đến đúng hạn' },
      { left: '试销', right: '三个月', phrase: '试销三个月', vi: 'bán thử nghiệm 3 tháng' },
      { left: '共创', right: '品牌', phrase: '共创品牌', vi: 'cùng xây dựng thương hiệu' },
    ],
    mindmap: {
      id: 'w2-l5-root',
      label: { zh: '第五课：订购函', pinyin: 'Dìnggòu hán', vi: 'Bài 5: Thư đặt hàng' },
      detail: { zh: '订单执行的正式书面依据，核心在于交货与结算条件完全明确。', pinyin: 'Dìngdān zhíxíng de shūmiàn yījù.', vi: 'Căn cứ văn bản chính thức để thực hiện đơn hàng.' },
      children: [
        {
          id: 'w2-l5-1',
          label: { zh: '1. 基本格式（4部分）', pinyin: 'Jiégòu', vi: '1. Cấu trúc 4 phần' },
          detail: { zh: '①主题（订购函/确认订购函）；②称谓；③正文（货物基本情况+各项交易条件）；④落款（发函单位/联系人/日期）。', pinyin: '4 bùfèn.', vi: 'Tiêu đề → Xưng hô → Thân thư → Ký tên.' },
        },
        {
          id: 'w2-l5-2',
          label: { zh: '2. 4大核心明细', pinyin: 'Dìngdān míngxì', vi: '2. 4 mục chi tiết bắt buộc' },
          detail: { zh: '1) 商品明细（品名/型号/数量/单价/总额）；2) 价格与付款；3) 防潮防震包装；4) 装运时间与交货地点。', pinyin: '4 dà míngxì.', vi: 'Chi tiết hàng, thanh toán, đóng gói, vận chuyển.' },
        },
        {
          id: 'w2-l5-3',
          label: { zh: '3. 常用表达（4大句型）', pinyin: 'Chángyòng jùxíng', vi: '3. 4 mẫu câu vàng' },
          detail: { zh: '①须/应……且……；②按……执行；③……烦请……；④……为荷/为盼。', pinyin: '4 gè jùxíng.', vi: '4 mẫu câu chuẩn mực của đơn đặt hàng.' },
        },
        {
          id: 'w2-l5-4',
          label: { zh: '4. 核心约束与避坑', pinyin: 'Yuēshù yǔ bìkēng', vi: '4. Ràng buộc & Lỗi cần tránh' },
          detail: { zh: '商品须与样品一致，不得擅自更改；不可漏写单价总额或推给“按惯例执行”。', pinyin: 'Yǔ yàngpǐn yīzhì.', vi: 'Hàng giống mẫu, đủ giá/địa điểm.' },
        },
      ],
    },
  },
];
