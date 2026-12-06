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
      { word: '推出', pinyin: 'tuīchū', pos: '动', vi: 'đưa ra, giới thiệu' },
      { word: '获悉', pinyin: 'huòxī', pos: '动', vi: 'được biết, được tin' },
      { word: '秉承', pinyin: 'bǐngchéng', pos: '动', vi: 'kế thừa, tuân theo' },
      { word: '糅合', pinyin: 'róuhé', pos: '动', vi: 'pha trộn, tích hợp' },
      { word: '独家', pinyin: 'dújiā', pos: '形', vi: 'độc quyền' },
      { word: '代理权', pinyin: 'dàilǐ quán', pos: '名', vi: 'quyền phân phối' },
      { word: '鉴于', pinyin: 'jiànyú', pos: '介', vi: 'xét thấy, căn cứ theo' },
      { word: '意向', pinyin: 'yìxiàng', pos: '名', vi: 'ý muốn, mục đích' },
      { word: '法人', pinyin: 'fǎrén', pos: '名', vi: 'pháp nhân' },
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
      { word: '询盘', pinyin: 'xúnpán', pos: '名', vi: 'yêu cầu báo giá' },
      { word: '专营', pinyin: 'zhuānyíng', pos: '动', vi: 'chuyên kinh doanh' },
      { word: '经销商', pinyin: 'jīngxiāoshāng', pos: '名', vi: 'nhà phân phối' },
      { word: '旺盛', pinyin: 'wàngshèng', pos: '形', vi: 'mạnh mẽ, sôi động' },
      { word: '货源', pinyin: 'huòyuán', pos: '名', vi: 'nguồn hàng' },
      { word: '报盘', pinyin: 'bàopán', pos: '动/名', vi: 'báo giá' },
      { word: '参数', pinyin: 'cānshù', pos: '名', vi: 'thông số kỹ thuật' },
      { word: '标明', pinyin: 'biāomíng', pos: '动', vi: 'ghi rõ, đánh dấu' },
      { word: '供销合同', pinyin: 'gōngxiāo hétong', pos: '名', vi: 'hợp đồng tiêu thụ' },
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
      { word: '来函', pinyin: 'láihán', pos: '动/名', vi: 'gửi thư đến / thư gửi đến' },
      { word: '兹', pinyin: 'zī', pos: '副', vi: 'nay, hiện tại' },
      { word: '复到', pinyin: 'fùdào', pos: '动', vi: 'phản hồi đến' },
      { word: '起订量', pinyin: 'qǐdìngliàng', pos: '名', vi: 'số lượng đặt tối thiểu' },
      { word: '实盘', pinyin: 'shípán', pos: '名', vi: 'chào hàng cố định (thực bàn)' },
      { word: '供不应求', pinyin: 'gōng bù yìng qiú', pos: '成', vi: 'cung không đủ cầu' },
      { word: '称心如意', pinyin: 'chènxīn rúyì', pos: '成', vi: 'hoàn toàn hài lòng' },
      { word: '档次', pinyin: 'dàngcì', pos: '名', vi: 'cấp bậc, chất lượng' },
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
      { word: '制衣厂', pinyin: 'zhìyīchǎng', pos: '名', vi: 'xưởng may mặc' },
      { word: '面料', pinyin: 'miànliào', pos: '名', vi: 'chất liệu vải' },
      { word: '讲究', pinyin: 'jiǎngjiu', pos: '动/形', vi: 'chú trọng, cầu kỳ' },
      { word: '低于', pinyin: 'dīyú', pos: '动', vi: 'thấp hơn, dưới mức' },
      { word: '降低', pinyin: 'jiàngdī', pos: '动', vi: 'giảm xuống, hạ thấp' },
      { word: '预计', pinyin: 'yùjì', pos: '动', vi: 'dự kiến' },
      { word: '颇', pinyin: 'pō', pos: '副', vi: 'rất, khá' },
      { word: '总额', pinyin: 'zǒng\'é', pos: '名', vi: 'tổng số tiền' },
      { word: '盼复', pinyin: 'pànfù', pos: '动', vi: 'mong nhận được hồi âm' },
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
      { word: '审慎', pinyin: 'shěnshèn', pos: '形', vi: 'kỹ lưỡng, cẩn trọng' },
      { word: '评估', pinyin: 'pínggū', pos: '动', vi: 'đánh giá, thẩm định' },
      { word: '谢忱', pinyin: 'xièchén', pos: '名', vi: 'lòng biết ơn sâu sắc' },
      { word: '仓储部', pinyin: 'cāngchǔ bù', pos: '名', vi: 'bộ phận kho' },
      { word: '擅自', pinyin: 'shànzì', pos: '副', vi: 'tự ý' },
      { word: '共创', pinyin: 'gòngchuàng', pos: '动', vi: 'cùng kiến tạo' },
      { word: '双赢', pinyin: 'shuāngyíng', pos: '动', vi: 'đôi bên cùng có lợi' },
      { word: '悉数', pinyin: 'xīshù', pos: '副', vi: 'toàn bộ, tất cả' },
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
