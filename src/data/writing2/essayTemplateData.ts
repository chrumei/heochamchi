export type TemplateSegmentKind = 'shared' | 'phrase' | 'prompt';

export interface EssayTemplateSegment {
  text: string;
  kind: TemplateSegmentKind;
}

export interface EssayTemplateLine {
  segments: EssayTemplateSegment[];
  vi: string;
  align?: 'right';
}

export interface EssayTemplateVariant {
  essayId: string;
  frameworkId: 1 | 2 | 3 | 4;
  frameworkBadge: string;
  shortLabel: string;
  noteVi: string;
  lines: EssayTemplateLine[];
}

export interface SharedBlockRef {
  id: string;
  role: string;
  zh: string;
  vi: string;
  usedIn: string;
}

export interface FrameworkSummary {
  id: 1 | 2 | 3 | 4;
  titleZh: string;
  titleVi: string;
  shortTag: string;
  covers: string;
  essayIds: string[];
  formulaParts: EssayTemplateSegment[];
  tipVi: string;
}

export const ESSAY_SHARED_BLOCKS: SharedBlockRef[] = [
  {
    id: 'blk-ack',
    role: 'Mở đầu nhận văn bản',
    zh: '贵司【来函 / 询盘 / 报盘 / 订单 / 信用证】已收悉，谨致谢忱。',
    vi: 'Đã nhận được thư / hỏi giá / báo giá / đơn hàng / L/C của quý công ty, xin trân trọng cảm ơn.',
    usedIn: 'Bài 3 Thư, 4 Đoạn/Thư, 5 Đoạn/Thư, 6 Đoạn/Thư, 7 Đoạn, 8 Thư',
  },
  {
    id: 'blk-pack',
    role: 'Đóng gói chuẩn',
    zh: '采用防潮防震标准包装',
    vi: 'Sử dụng bao bì tiêu chuẩn chống ẩm, chống sốc.',
    usedIn: 'Bài 4 Đoạn, Bài 5 Thư, Bài 8 Đoạn, Bài 8 Thư',
  },
  {
    id: 'blk-pay',
    role: 'Thanh toán chuẩn',
    zh: '采用不可撤销即期信用证付款（或以电汇 T/T 付清余款）',
    vi: 'Thanh toán bằng L/C trả ngay không hủy ngang (hoặc trả nốt bằng T/T).',
    usedIn: 'Bài 2 Thư, 3 Thư, 4 Đoạn/Thư, 5 Đoạn/Thư, 6 Thư, 8 Đoạn',
  },
  {
    id: 'blk-ship',
    role: 'Vận chuyển biển',
    zh: '于【日期】前海运运抵胡志明港',
    vi: 'Vận chuyển đường biển cập cảng Hồ Chí Minh trước ngày...',
    usedIn: 'Bài 4 Đoạn, Bài 5 Thư, Bài 8 Đoạn',
  },
  {
    id: 'blk-ins',
    role: 'Bảo hiểm 110%',
    zh: '按发票金额110%投保海上运输一切险',
    vi: 'Mua bảo hiểm mọi rủi ro đường biển theo mức 110% giá trị hóa đơn.',
    usedIn: 'Bài 8 Đoạn, Bài 8 Thư',
  },
  {
    id: 'blk-reply',
    role: 'Thúc hồi âm',
    zh: '烦请速复！',
    vi: 'Kính mong sớm hồi âm!',
    usedIn: 'Bài 2 Đoạn/Thư, Bài 3 Đoạn/Thư, Bài 4 Thư, Bài 5 Đoạn',
  },
  {
    id: 'blk-close',
    role: 'Lời chúc kết thư',
    zh: '此致（thụt 2 ô）/ 敬礼！（Bài 7 dùng 顺颂 / 商祺！）',
    vi: 'Nay kính, / Trân trọng kính chào! (Bài 7: Kính chúc thương mại hưng thịnh!)',
    usedIn: 'Tất cả 7 bài viết thư (lạc khoản căn phải)',
  },
];

export const ESSAY_FOUR_FRAMEWORKS: FrameworkSummary[] = [
  {
    id: 1,
    titleZh: '框架一 · 询盘通用框架',
    titleVi: 'Khung 1 · Hỏi hàng (3 bài)',
    shortTag: 'K1 · Hỏi hàng',
    covers: 'Bài 2 Đoạn · Bài 3 Đoạn · Bài 2 Thư',
    essayIds: ['w2-essay-l2-p', 'w2-essay-l3-p', 'w2-essay-l2-l'],
    formulaParts: [
      { text: '我方从', kind: 'shared' },
      { text: '【网上/报刊】', kind: 'prompt' },
      { text: '得知贵司专营', kind: 'shared' },
      { text: '【商品】', kind: 'prompt' },
      { text: '，正寻找稳定供应商作为长期合作伙伴。特此致函，询问', kind: 'shared' },
      { text: '【规格/包装/交货期/MOQ及CIF报价】', kind: 'phrase' },
      { text: '，并请寄送标明价格的样品。', kind: 'shared' },
      { text: '烦请速复！', kind: 'shared' },
    ],
    tipVi: 'Thuộc 1 mạch 4 bước này là viết trọn Bài 2 Đoạn, Bài 3 Đoạn và phần thân Bài 2 Thư.',
  },
  {
    id: 2,
    titleZh: '框架二 · 报实盘通用框架',
    titleVi: 'Khung 2 · Báo giá thực bàn (2 bài)',
    shortTag: 'K2 · Báo giá',
    covers: 'Bài 5 Đoạn · Bài 3 Thư',
    essayIds: ['w2-essay-l5-p', 'w2-essay-l3-l'],
    formulaParts: [
      { text: '贵司询盘已收悉，谨致谢忱。兹就', kind: 'shared' },
      { text: '【商品】', kind: 'prompt' },
      { text: '报实盘如下：本报价以', kind: 'shared' },
      { text: '【日期】', kind: 'prompt' },
      { text: '前复到为有效，起订量', kind: 'shared' },
      { text: '【数量】', kind: 'prompt' },
      { text: '，CIF【港口】每【单位价格】，', kind: 'shared' },
      { text: '采用不可撤销即期信用证付款', kind: 'phrase' },
      { text: '。近日因产量趋紧而市场需求旺盛，', kind: 'shared' },
      { text: '请速复！', kind: 'shared' },
    ],
    tipVi: 'Bài 5 Đoạn (Đậu tương) chính là bản rút gọn phần ruột của Bài 3 Thư (Dầu hạt lanh).',
  },
  {
    id: 3,
    titleZh: '框架三 · 订单·还盘·装运通用框架',
    titleVi: 'Khung 3 · Đơn · Hoàn giá · Giao hàng (5 bài)',
    shortTag: 'K3 · Đặt/Giao',
    covers: 'Bài 4 Đoạn · Bài 5 Thư · Bài 8 Đoạn · Bài 8 Thư · Bài 4 Thư',
    essayIds: ['w2-essay-l4-p', 'w2-essay-l5-l', 'w2-essay-l8-p', 'w2-essay-l8-l', 'w2-essay-l4-l'],
    formulaParts: [
      { text: '贵司【订单/报价/信用证】已收悉，谨致谢忱。', kind: 'shared' },
      { text: '【确认/决定订购/已开证/已装运】', kind: 'prompt' },
      { text: '：1.品名数量；2.', kind: 'shared' },
      { text: '采用不可撤销即期信用证/电汇', kind: 'phrase' },
      { text: '；3.', kind: 'shared' },
      { text: '采用防潮防震标准包装', kind: 'phrase' },
      { text: '；4.', kind: 'shared' },
      { text: '海运运抵【港口】+按发票金额110%投保海上运输一切险', kind: 'phrase' },
      { text: '。', kind: 'shared' },
    ],
    tipVi: 'Dùng chung bộ 4 thông số (Hàng, Thanh toán, Bao bì chống ẩm sốc, Cảng & Bảo hiểm 110%). Riêng Bài 4 Thư thêm khen 0.3% + chê 5.2% & 75 ngày.',
  },
  {
    id: 4,
    titleZh: '框架四 · 突发事件与催办框架',
    titleVi: 'Khung 4 · Sự cố & Thúc L/C (4 bài)',
    shortTag: 'K4 · Sự cố/L/C',
    covers: 'Bài 6 Thư · Bài 7 Đoạn (4A) | Bài 6 Đoạn · Bài 7 Thư (4B)',
    essayIds: ['w2-essay-l6-l', 'w2-essay-l7-p', 'w2-essay-l6-p', 'w2-essay-l7-l'],
    formulaParts: [
      { text: '贵司来函已收悉。据合同规定/鉴于', kind: 'shared' },
      { text: '【火警/船期紧张/财务状况颇为严峻/开证延误】', kind: 'prompt' },
      { text: '，然而', kind: 'shared' },
      { text: '【原因后果】', kind: 'prompt' },
      { text: '。为此恳请 / 烦请贵司', kind: 'shared' },
      { text: '【延至日期 / 提前一周 / 3日内开证，否则取消合同并依法索赔】', kind: 'prompt' },
      { text: '。如蒙俯允，不胜感激！', kind: 'phrase' },
    ],
    tipVi: 'Chung bộ từ nối nhân quả (据合同规定 · 鉴于 · 然而 · 为此). 4A giọng cầu thị, 4B giọng dứt khoát.',
  },
];

export const ESSAY_TEMPLATE_VARIANTS: Record<string, EssayTemplateVariant> = {
  'w2-essay-l2-p': {
    essayId: 'w2-essay-l2-p',
    frameworkId: 1,
    frameworkBadge: 'Khung 1 · Hỏi hàng (询盘)',
    shortLabel: 'Bài 2 · Đoạn',
    noteVi: '84 chữ Hán · Đủ 5/5 ý checklist · Chung Khung 1 với Bài 3 Đoạn & Bài 2 Thư.',
    lines: [
      {
        segments: [
          { text: '　　', kind: 'shared' },
          { text: '尊敬的客户：', kind: 'shared' },
          { text: '我方从', kind: 'shared' },
          { text: '网上搜索', kind: 'prompt' },
          { text: '得知贵司专营', kind: 'shared' },
          { text: '儿童玩具', kind: 'prompt' },
          { text: '，正寻找稳定供应商作为长期合作伙伴。特此致函，询问', kind: 'shared' },
          { text: '益智儿童玩具', kind: 'prompt' },
          { text: '的', kind: 'shared' },
          { text: '规格、包装、交货期、最低起订量及CIF最优报价', kind: 'phrase' },
          { text: '，并请寄送标明价格的样品。烦请速复！', kind: 'shared' },
        ],
        vi: 'Kính gửi Quý khách hàng: Phía chúng tôi tìm kiếm trên mạng được biết quý công ty chuyên kinh doanh đồ chơi trẻ em, hiện đang tìm kiếm nhà cung cấp ổn định làm đối tác lâu dài. Nay gửi thư này hỏi quy cách, bao bì, thời gian giao hàng, số lượng đặt tối thiểu (MOQ) và báo giá CIF ưu đãi nhất cho đồ chơi trí tuệ trẻ em, đồng thời xin gửi mẫu có ghi rõ giá. Kính mong sớm hồi âm!',
      },
    ],
  },

  'w2-essay-l2-l': {
    essayId: 'w2-essay-l2-l',
    frameworkId: 1,
    frameworkBadge: 'Khung 1 · Hỏi hàng (询盘)',
    shortLabel: 'Bài 2 · Thư',
    noteVi: '346 chữ Hán · Đủ 5/5 ý checklist · Chung Khung 1 với Bài 2 Đoạn & Bài 3 Đoạn.',
    lines: [
      {
        segments: [{ text: '尊敬的', kind: 'shared' }, { text: '亚洲科创电子有限公司', kind: 'prompt' }, { text: '：', kind: 'shared' }],
        vi: 'Kính gửi Công ty TNHH Điện tử Khoa Sáng Á Châu,',
      },
      { segments: [{ text: '　　您好！', kind: 'shared' }], vi: 'Xin chào quý công ty!' },
      {
        segments: [
          { text: '　　经市场调研，', kind: 'shared' },
          { text: '我方从', kind: 'shared' },
          { text: '网上', kind: 'prompt' },
          { text: '得知贵司专营', kind: 'shared' },
          { text: '智能家居设备，技术领先且价格竞争力强。我司为越南胡志明市知名电子产品经销商，本地需求旺盛，合作前景广阔。', kind: 'prompt' },
        ],
        vi: 'Qua khảo sát thị trường, phía chúng tôi được biết qua mạng rằng quý công ty chuyên kinh doanh thiết bị nhà thông minh, công nghệ dẫn đầu và giá cả cạnh tranh. Công ty chúng tôi là nhà phân phối điện tử uy tín tại TP. Hồ Chí Minh, Việt Nam; nhu cầu sở tại rất lớn, triển vọng hợp tác rộng mở.',
      },
      {
        segments: [
          { text: '　　我方正寻找稳定供应商作为长期合作伙伴。特此致函，询问贵司', kind: 'shared' },
          { text: '是否可供应智能灯具及温控器。若可供应，请按下列条件报实盘：', kind: 'prompt' },
        ],
        vi: 'Phía chúng tôi đang tìm kiếm nhà cung cấp ổn định làm đối tác lâu dài. Nay gửi thư này hỏi quý công ty có thể cung ứng đèn thông minh và bộ điều nhiệt hay không. Nếu có, xin báo giá thực bàn theo các điều kiện sau:',
      },
      {
        segments: [{ text: '　　1. ', kind: 'shared' }, { text: '目录、规格及包装', kind: 'phrase' }, { text: '；', kind: 'shared' }],
        vi: '1. Danh mục sản phẩm (catalog), quy cách và bao bì đóng gói;',
      },
      {
        segments: [{ text: '　　2. 至', kind: 'shared' }, { text: '胡志明市Cat Lai港CIF报价', kind: 'prompt' }, { text: '；', kind: 'shared' }],
        vi: '2. Báo giá CIF đến cảng Cát Lái, TP. Hồ Chí Minh;',
      },
      {
        segments: [{ text: '　　3. 支持的付款方式（如', kind: 'shared' }, { text: '不可撤销即期信用证或T/T', kind: 'phrase' }, { text: '）；', kind: 'shared' }],
        vi: '3. Phương thức thanh toán được hỗ trợ (như L/C trả ngay không hủy ngang hoặc T/T);',
      },
      {
        segments: [{ text: '　　4. ', kind: 'shared' }, { text: '最快交货周期', kind: 'phrase' }, { text: '；', kind: 'shared' }],
        vi: '4. Thời gian giao hàng nhanh nhất;',
      },
      {
        segments: [{ text: '　　5. 各款产品', kind: 'shared' }, { text: 'MOQ', kind: 'phrase' }, { text: '。', kind: 'shared' }],
        vi: '5. Số lượng đặt tối thiểu (MOQ) cho từng mẫu sản phẩm.',
      },
      {
        segments: [
          { text: '　　同时，', kind: 'shared' },
          { text: '请寄送标明价格的样品', kind: 'shared' },
          { text: '，确保货物与样品一致。若质量优良、价格具竞争力且折扣优惠，我方将批量订购并签订长期合同。', kind: 'shared' },
        ],
        vi: 'Đồng thời, xin gửi mẫu hàng có ghi rõ giá, bảo đảm hàng hóa đồng nhất với hàng mẫu. Nếu chất lượng tốt, giá cạnh tranh và chiết khấu ưu đãi, phía chúng tôi sẽ đặt số lượng lớn và ký hợp đồng dài hạn.',
      },
      { segments: [{ text: '　　烦请速复！', kind: 'shared' }], vi: 'Kính mong sớm hồi âm!' },
      { segments: [{ text: '　　此致', kind: 'shared' }], vi: 'Nay kính,' },
      { segments: [{ text: '敬礼！', kind: 'shared' }], vi: 'Trân trọng kính chào!' },
      { segments: [{ text: '越南某贸易有限公司', kind: 'prompt' }], vi: 'Công ty TNHH Thương mại XX Việt Nam', align: 'right' },
      { segments: [{ text: '采购部业务员陈明', kind: 'prompt' }], vi: 'Nhân viên kinh doanh Phòng Thu mua: Trần Minh', align: 'right' },
      { segments: [{ text: '电话：0084-09087702XX', kind: 'prompt' }], vi: 'Điện thoại: 0084-09087702XX', align: 'right' },
      { segments: [{ text: '邮箱：XXX@163.com', kind: 'prompt' }], vi: 'Email: XXX@163.com', align: 'right' },
      { segments: [{ text: '2026年10月26日', kind: 'shared' }], vi: 'Ngày 26 tháng 10 năm 2026', align: 'right' },
    ],
  },

  'w2-essay-l3-p': {
    essayId: 'w2-essay-l3-p',
    frameworkId: 1,
    frameworkBadge: 'Khung 1 · Hỏi hàng (询盘)',
    shortLabel: 'Bài 3 · Đoạn',
    noteVi: '84 chữ Hán · Đủ 5/5 ý checklist · Chung Khung 1 với Bài 2 Đoạn & Bài 2 Thư.',
    lines: [
      {
        segments: [
          { text: '　　', kind: 'shared' },
          { text: '尊敬的领导：', kind: 'prompt' },
          { text: '我方从', kind: 'shared' },
          { text: '《国际商报》', kind: 'prompt' },
          { text: '获悉贵司', kind: 'shared' },
          { text: '是中国茶叶领先出口商。经审阅目录，我方对菊花枸杞茶和红茶颇感兴趣。', kind: 'prompt' },
          { text: '特此致函，询问', kind: 'shared' },
          { text: '上述产品的', kind: 'shared' },
          { text: '规格、包装、交货周期、最低起订量及CIF最优报价', kind: 'phrase' },
          { text: '，并请寄送样品。烦请速复！', kind: 'shared' },
        ],
        vi: 'Kính gửi Quý lãnh đạo: Phía chúng tôi được biết qua báo Quốc tế Thương báo rằng quý công ty là nhà xuất khẩu trà hàng đầu Trung Quốc. Sau khi xem kỹ danh mục, chúng tôi rất quan tâm đến trà hoa cúc kỷ tử và hồng trà. Nay gửi thư này hỏi quy cách, bao bì, thời gian giao hàng, MOQ và báo giá CIF ưu đãi nhất cho các sản phẩm trên, đồng thời xin gửi hàng mẫu. Kính mong sớm hồi âm!',
      },
    ],
  },

  'w2-essay-l3-l': {
    essayId: 'w2-essay-l3-l',
    frameworkId: 2,
    frameworkBadge: 'Khung 2 · Báo giá thực bàn (报实盘)',
    shortLabel: 'Bài 3 · Thư',
    noteVi: '302 chữ Hán · Đủ 5/5 ý checklist · Chung Khung 2 với Bài 5 Đoạn.',
    lines: [
      {
        segments: [{ text: '尊敬的', kind: 'shared' }, { text: '中国健康食品进出口公司', kind: 'prompt' }, { text: '：', kind: 'shared' }],
        vi: 'Kính gửi Công ty Xuất nhập khẩu Thực phẩm Sức khỏe Trung Quốc,',
      },
      { segments: [{ text: '　　您好！', kind: 'shared' }], vi: 'Xin chào quý công ty!' },
      {
        segments: [
          { text: '　　贵司近日询盘已收悉，谨致谢忱。', kind: 'shared' },
          { text: '感谢对我司主打产品“', kind: 'shared' },
          { text: '有机冷压亚麻籽油', kind: 'prompt' },
          { text: '”的关注。', kind: 'shared' },
        ],
        vi: 'Thư hỏi hàng gần đây của quý công ty đã nhận được, xin trân trọng cảm ơn. Cảm ơn quý vị đã quan tâm tới sản phẩm chủ lực "Dầu hạt lanh ép lạnh hữu cơ" của chúng tôi.',
      },
      {
        segments: [
          { text: '　　兹就该产品报实盘如下：本报价以', kind: 'shared' },
          { text: '11月10日', kind: 'prompt' },
          { text: '前贵方复到为有效。', kind: 'shared' },
          { text: '我司产品', kind: 'shared' },
          { text: '已获欧盟有机认证，品质卓越，规格500ml/瓶（每箱12瓶）', kind: 'prompt' },
          { text: '，起订量', kind: 'shared' },
          { text: '500箱', kind: 'prompt' },
          { text: '，CIF', kind: 'shared' },
          { text: '上海港', kind: 'prompt' },
          { text: '每', kind: 'shared' },
          { text: '箱60美元整', kind: 'prompt' },
          { text: '，', kind: 'shared' },
          { text: '采用不可撤销即期信用证付款', kind: 'phrase' },
          { text: '，', kind: 'shared' },
          { text: '收证后15天内装运', kind: 'prompt' },
          { text: '。', kind: 'shared' },
        ],
        vi: 'Nay xin báo giá thực bàn cho sản phẩm này như sau: Báo giá có hiệu lực nếu phúc đáp của quý vị đến trước ngày 10/11. Sản phẩm của chúng tôi đạt chứng nhận hữu cơ EU, chất lượng vượt trội, quy cách 500ml/chai (12 chai/thùng), MOQ 500 thùng, giá CIF cảng Thượng Hải 60 USD chẵn/thùng, thanh toán bằng L/C trả ngay không hủy ngang, giao hàng trong 15 ngày sau khi nhận L/C.',
      },
      {
        segments: [
          { text: '　　近日因', kind: 'shared' },
          { text: '有机亚麻籽', kind: 'prompt' },
          { text: '产量趋紧而市场需求旺盛', kind: 'shared' },
          { text: '，价格呈上涨趋势。如贵方满意，敬请尽早回复，以便我方及时安排供应。', kind: 'shared' },
        ],
        vi: 'Gần đây do sản lượng hạt lanh hữu cơ khan hiếm hơn trong khi nhu cầu thị trường mạnh, giá cả có xu hướng tăng. Nếu quý vị hài lòng, kính mong sớm phản hồi để chúng tôi kịp thu xếp nguồn hàng.',
      },
      {
        segments: [
          { text: '　　此外，我司还出口多种', kind: 'shared' },
          { text: '有机健康食品', kind: 'prompt' },
          { text: '，随函附上目录及报价单供参考。如有兴趣，请随时联系，我方定竭诚服务。', kind: 'shared' },
        ],
        vi: 'Ngoài ra, công ty chúng tôi còn xuất khẩu nhiều thực phẩm sức khỏe hữu cơ khác, xin gửi kèm danh mục và bảng giá để tham khảo. Nếu quan tâm xin liên hệ bất cứ lúc nào, chúng tôi nhất định tận tình phục vụ.',
      },
      { segments: [{ text: '　　烦请速复！', kind: 'shared' }], vi: 'Kính mong sớm hồi âm!' },
      { segments: [{ text: '　　此致', kind: 'shared' }], vi: 'Nay kính,' },
      { segments: [{ text: '敬礼！', kind: 'shared' }], vi: 'Trân trọng kính chào!' },
      { segments: [{ text: '越南绿源有机食品有限公司', kind: 'prompt' }], vi: 'Công ty TNHH Thực phẩm Hữu cơ Lục Nguyên Việt Nam', align: 'right' },
      { segments: [{ text: '2026年10月26日', kind: 'shared' }], vi: 'Ngày 26 tháng 10 năm 2026', align: 'right' },
    ],
  },

  'w2-essay-l4-p': {
    essayId: 'w2-essay-l4-p',
    frameworkId: 3,
    frameworkBadge: 'Khung 3 · Đặt hàng · Giao nhận',
    shortLabel: 'Bài 4 · Đoạn',
    noteVi: '83 chữ Hán · Đủ 5/5 ý checklist · Chung thông số bao bì & đường biển với Bài 5 Thư, Bài 8 Đoạn/Thư.',
    lines: [
      {
        segments: [
          { text: '　　尊敬的客户：', kind: 'shared' },
          { text: '贵司第', kind: 'shared' },
          { text: '305号', kind: 'prompt' },
          { text: '订单已收悉，谨致谢忱。', kind: 'shared' },
          { text: '我方确认将于', kind: 'shared' },
          { text: '11月15日', kind: 'prompt' },
          { text: '前', kind: 'shared' },
          { text: '海运运抵胡志明港', kind: 'phrase' },
          { text: '，', kind: 'shared' },
          { text: '采用防潮防震标准包装', kind: 'phrase' },
          { text: '，确保货物完好。装运及付款流程按双方约定执行，烦请发货前以', kind: 'shared' },
          { text: '电汇付清余款', kind: 'phrase' },
          { text: '，为荷。此致敬礼！', kind: 'shared' },
        ],
        vi: 'Kính gửi Quý khách hàng: Chúng tôi đã nhận được đơn hàng số 305 của quý vị, xin trân trọng cảm ơn. Phía chúng tôi xác nhận sẽ vận chuyển đường biển đến cảng Hồ Chí Minh trước ngày 15/11, sử dụng bao bì tiêu chuẩn chống ẩm chống sốc, bảo đảm hàng hóa nguyên vẹn. Quy trình giao hàng và thanh toán thực hiện theo thỏa thuận hai bên, phiền quý công ty thanh toán nốt phần tiền còn lại bằng điện chuyển tiền (T/T) trước khi xuất hàng, xin trân trọng cảm ơn. Trân trọng kính chào!',
      },
    ],
  },

  'w2-essay-l4-l': {
    essayId: 'w2-essay-l4-l',
    frameworkId: 3,
    frameworkBadge: 'Khung 3 · Biến thể Hoàn giá (还盘)',
    shortLabel: 'Bài 4 · Thư',
    noteVi: '327 chữ Hán · Đủ 5/5 ý checklist · Không dòng ngày theo mẫu P.46 sách.',
    lines: [
      {
        segments: [{ text: '尊敬的', kind: 'shared' }, { text: 'XX电子有限公司销售部经理', kind: 'prompt' }, { text: '：', kind: 'shared' }],
        vi: 'Kính gửi Trưởng phòng Kinh doanh Công ty TNHH Điện tử XX,',
      },
      {
        segments: [
          { text: '　　您好！', kind: 'shared' },
          { text: '贵司报盘', kind: 'shared' },
          { text: '（FOB上海价135美元/台，确认后75天发货，L/C 45天或T/T 30%预付款）', kind: 'prompt' },
          { text: '已收悉，谨致谢忱。', kind: 'shared' },
        ],
        vi: 'Xin chào quý vị! Chúng tôi đã nhận được báo giá của quý công ty (FOB Thượng Hải 135 USD/chiếc, xuất hàng sau khi xác nhận 75 ngày, L/C 45 ngày hoặc T/T trả trước 30%), xin trân trọng cảm ơn.',
      },
      {
        segments: [
          { text: '　　过往两次合作中，贵司产品', kind: 'shared' },
          { text: '款式与质量都很讲究，故障率仅0.3%', kind: 'prompt' },
          { text: '，我方深表满意。然就本次价格与交货期，我方实难接受：', kind: 'shared' },
        ],
        vi: 'Trong hai lần hợp tác trước, sản phẩm của quý vị từ mẫu mã đến chất lượng đều rất trau chuốt, tỷ lệ lỗi chỉ 0,3%, chúng tôi hết sức hài lòng. Tuy nhiên về mức giá và thời gian giao hàng lần này, phía chúng tôi thực sự khó chấp nhận:',
      },
      {
        segments: [{ text: '　　1. 价格方面：', kind: 'shared' }, { text: '创捷科技同类产品品质相当，贵司报价较其高出5.2%', kind: 'prompt' }, { text: '；', kind: 'shared' }],
        vi: '1. Về giá cả: Sản phẩm cùng loại của Công ty Công nghệ Sáng Tiệp có chất lượng tương đương, nhưng báo giá của quý công ty cao hơn họ 5,2%;',
      },
      {
        segments: [{ text: '　　2. 交货期方面：', kind: 'shared' }, { text: '行业平均交货期为60天，且越南清关需15天，75天发货将错过年末促销季', kind: 'prompt' }, { text: '。', kind: 'shared' }],
        vi: '2. Về thời gian giao hàng: Thời gian giao trung bình ngành là 60 ngày, hơn nữa thông quan tại Việt Nam mất 15 ngày, xuất hàng sau 75 ngày sẽ lỡ mùa khuyến mãi cuối năm.',
      },
      {
        segments: [
          { text: '　　兹提出还盘如下：', kind: 'shared' },
          { text: 'FOB上海单价调为128美元/台，交货期缩至确认后55天内，付款采用T/T 30%预付款', kind: 'prompt' },
          { text: '。鉴于双方长期合作，如贵司接受此还盘，我方将立即确认总额不低于', kind: 'shared' },
          { text: '5万美元', kind: 'prompt' },
          { text: '的订单，实为互利共赢之商机。', kind: 'shared' },
        ],
        vi: 'Nay chúng tôi xin đưa ra hoàn giá như sau: Đơn giá FOB Thượng Hải điều chỉnh còn 128 USD/chiếc, thời gian giao rút ngắn còn trong 55 ngày sau khi xác nhận, thanh toán bằng T/T trả trước 30%. Xét sự hợp tác lâu dài giữa hai bên, nếu quý công ty chấp nhận mức hoàn giá này, chúng tôi sẽ xác nhận ngay đơn hàng tổng giá trị không dưới 50.000 USD, thực sự là cơ hội đôi bên cùng có lợi.',
      },
      { segments: [{ text: '　　烦请速复！', kind: 'shared' }], vi: 'Kính mong sớm hồi âm!' },
      { segments: [{ text: '　　此致', kind: 'shared' }], vi: 'Nay kính,' },
      { segments: [{ text: '敬礼！', kind: 'shared' }], vi: 'Trân trọng kính chào!' },
      { segments: [{ text: '越南XX贸易有限公司', kind: 'prompt' }], vi: 'Công ty TNHH Thương mại XX Việt Nam', align: 'right' },
    ],
  },

  'w2-essay-l5-p': {
    essayId: 'w2-essay-l5-p',
    frameworkId: 2,
    frameworkBadge: 'Khung 2 · Báo giá thực bàn (报实盘)',
    shortLabel: 'Bài 5 · Đoạn',
    noteVi: '83 chữ Hán · Đủ 5/5 ý checklist · Là bản thu gọn lõi của Bài 3 Thư.',
    lines: [
      {
        segments: [
          { text: '　　尊敬的客户：', kind: 'shared' },
          { text: '贵司询盘已收悉，谨致谢忱。兹就', kind: 'shared' },
          { text: '优质黄豆', kind: 'prompt' },
          { text: '报实盘如下：本报价以', kind: 'shared' },
          { text: '11月5日', kind: 'prompt' },
          { text: '前复到为有效，起订量', kind: 'shared' },
          { text: '100公吨', kind: 'prompt' },
          { text: '，CIF', kind: 'shared' },
          { text: '胡志明港', kind: 'prompt' },
          { text: '每', kind: 'shared' },
          { text: '公吨800美元整', kind: 'prompt' },
          { text: '，', kind: 'shared' },
          { text: '采用不可撤销即期信用证付款', kind: 'phrase' },
          { text: '。因近日产量紧且需求旺盛，故请速复！', kind: 'shared' },
        ],
        vi: 'Kính gửi Quý khách hàng: Chúng tôi đã nhận được thư hỏi hàng của quý công ty, xin trân trọng cảm ơn. Nay xin báo giá thực bàn cho đậu tương chất lượng cao như sau: Báo giá có hiệu lực nếu phản hồi đến trước ngày 05/11, MOQ 100 tấn mét, giá CIF cảng Hồ Chí Minh 800 USD chẵn mỗi tấn mét, thanh toán bằng L/C trả ngay không hủy ngang. Vì gần đây sản lượng khan hiếm và nhu cầu thị trường mạnh, nên xin sớm phúc đáp!',
      },
    ],
  },

  'w2-essay-l5-l': {
    essayId: 'w2-essay-l5-l',
    frameworkId: 3,
    frameworkBadge: 'Khung 3 · Đặt hàng · Giao nhận',
    shortLabel: 'Bài 5 · Thư',
    noteVi: '320 chữ Hán · Đủ 5/5 ý checklist · Chung 4 điều khoản với Bài 4 Đoạn & Bài 8 Đoạn/Thư.',
    lines: [
      {
        segments: [{ text: '尊敬的', kind: 'shared' }, { text: '中国XX电子产品进出口公司', kind: 'prompt' }, { text: '：', kind: 'shared' }],
        vi: 'Kính gửi Công ty Xuất nhập khẩu Sản phẩm Điện tử XX Trung Quốc,',
      },
      { segments: [{ text: '　　您好！', kind: 'shared' }], vi: 'Xin chào quý công ty!' },
      {
        segments: [
          { text: '　　贵司报价单及', kind: 'shared' },
          { text: '智能手机样品', kind: 'prompt' },
          { text: '已收悉，谨致谢忱。', kind: 'shared' },
          { text: '贵司响应迅速、报价合理且样品质感优良。经审慎评估，我方决定依贵司报价订购如下货品，烦请办理：', kind: 'shared' },
        ],
        vi: 'Chúng tôi đã nhận được bảng báo giá và mẫu điện thoại thông minh của quý công ty, xin trân trọng cảm ơn. Quý vị phản hồi nhanh, báo giá hợp lý và hàng mẫu hoàn thiện tốt. Sau khi đánh giá thận trọng, chúng tôi quyết định đặt mua các mặt hàng dưới đây theo báo giá của quý công ty, kính nhờ thu xếp thực hiện:',
      },
      {
        segments: [{ text: '　　1. 商品明细：', kind: 'shared' }, { text: '5G智能手机（型号X10，星空黑）500台，单价300美元（CIF胡志明港），总金额150,000美元整', kind: 'prompt' }, { text: '；', kind: 'shared' }],
        vi: '1. Chi tiết hàng hóa: 500 chiếc điện thoại thông minh 5G (mẫu X10, đen ánh sao), đơn giá 300 USD (CIF cảng Hồ Chí Minh), tổng giá trị 150.000 USD chẵn;',
      },
      {
        segments: [{ text: '　　2. 价格付款：', kind: 'shared' }, { text: '总价含成本、运费及保险费，', kind: 'shared' }, { text: '采用不可撤销即期信用证付款', kind: 'phrase' }, { text: '；', kind: 'shared' }],
        vi: '2. Giá cả và thanh toán: Tổng giá đã bao gồm tiền hàng, cước vận chuyển và bảo hiểm, thanh toán bằng L/C trả ngay không hủy ngang;',
      },
      {
        segments: [{ text: '　　3. 包装要求：', kind: 'shared' }, { text: '采用防潮防震标准包装', kind: 'phrase' }, { text: '，符合国际标准，确保货物完好；', kind: 'shared' }],
        vi: '3. Yêu cầu đóng gói: Sử dụng bao bì tiêu chuẩn chống ẩm chống sốc, đạt chuẩn quốc tế, bảo đảm hàng hóa nguyên vẹn;',
      },
      {
        segments: [{ text: '　　4. 装运交货：请于', kind: 'shared' }, { text: '2026年11月30日', kind: 'prompt' }, { text: '前', kind: 'shared' }, { text: '海运运抵胡志明港', kind: 'phrase' }, { text: '，严格按约定执行，不得延误。', kind: 'shared' }],
        vi: '4. Vận chuyển và giao hàng: Xin vận chuyển đường biển đến cảng Hồ Chí Minh trước ngày 30/11/2026, thực hiện nghiêm ngặt theo thỏa thuận, không chậm trễ.',
      },
      {
        segments: [{ text: '　　请妥善安排生产与装运，确保货物与样品一致并如期交货。期盼双方共创双赢！', kind: 'shared' }],
        vi: 'Xin quý vị thu xếp chu đáo việc sản xuất và giao hàng, bảo đảm hàng đồng nhất với mẫu và giao đúng hẹn. Rất mong hai bên cùng thắng lợi!',
      },
      { segments: [{ text: '　　此致', kind: 'shared' }], vi: 'Nay kính,' },
      { segments: [{ text: '敬礼！', kind: 'shared' }], vi: 'Trân trọng kính chào!' },
      { segments: [{ text: '越南XX公司采购经理：李明', kind: 'prompt' }], vi: 'Trưởng phòng Thu mua Công ty XX Việt Nam: Lý Minh', align: 'right' },
      { segments: [{ text: '2026年10月26日', kind: 'shared' }], vi: 'Ngày 26 tháng 10 năm 2026', align: 'right' },
    ],
  },

  'w2-essay-l6-p': {
    essayId: 'w2-essay-l6-p',
    frameworkId: 4,
    frameworkBadge: 'Khung 4B · Từ chối gia hạn',
    shortLabel: 'Bài 6 · Đoạn',
    noteVi: '83 chữ Hán · Đủ 5/5 ý checklist · Chung từ nối nhân quả Khung 4 với Bài 7 Thư.',
    lines: [
      {
        segments: [
          { text: '　　尊敬的客户：', kind: 'shared' },
          { text: '贵司', kind: 'shared' },
          { text: '电子产品延迟付款说明函', kind: 'prompt' },
          { text: '已收悉。', kind: 'shared' },
          { text: '我方虽理解贵司难处，', kind: 'shared' },
          { text: '然鉴于', kind: 'shared' },
          { text: '我司近期', kind: 'shared' },
          { text: '财务状况颇为严峻', kind: 'phrase' },
          { text: '、急需资金周转，故无法接受延期支付要求。烦请据合同规定按期结清余款，敬请谅解！此致敬礼！', kind: 'shared' },
        ],
        vi: 'Kính gửi Quý khách hàng: Chúng tôi đã nhận được thư giải trình xin gia hạn thanh toán lô sản phẩm điện tử của quý công ty. Tuy thông cảm với khó khăn của quý vị, nhưng xét gần đây tình hình tài chính của chúng tôi khá căng thẳng, đang rất cần vốn xoay vòng nên không thể chấp nhận yêu cầu hoãn thanh toán. Kính phiền quý vị tất toán phần tiền còn lại đúng hạn theo hợp đồng, rất mong được thông cảm! Trân trọng kính chào!',
      },
    ],
  },

  'w2-essay-l6-l': {
    essayId: 'w2-essay-l6-l',
    frameworkId: 4,
    frameworkBadge: 'Khung 4A · Xin hoãn thanh toán',
    shortLabel: 'Bài 6 · Thư',
    noteVi: '258 chữ Hán · Đủ 5/5 ý checklist · Chung Khung 4A (nhờ vả nhẹ nhàng) với Bài 7 Đoạn.',
    lines: [
      {
        segments: [{ text: '尊敬的', kind: 'shared' }, { text: '供应商领导', kind: 'prompt' }, { text: '：', kind: 'shared' }],
        vi: 'Kính gửi Ban lãnh đạo Quý nhà cung cấp,',
      },
      { segments: [{ text: '　　您好！', kind: 'shared' }], vi: 'Xin chào quý vị!' },
      {
        segments: [
          { text: '　　我方所订第', kind: 'shared' },
          { text: '875号高档手提包', kind: 'prompt' },
          { text: '已顺利运抵，货物完好，谨致谢忱。', kind: 'shared' },
        ],
        vi: 'Lô túi xách cao cấp đơn số 875 do chúng tôi đặt đã cập bến thuận lợi, hàng hóa nguyên vẹn, xin trân trọng cảm ơn.',
      },
      {
        segments: [
          { text: '　　据合同规定，', kind: 'shared' },
          { text: '货到后7天内', kind: 'prompt' },
          { text: '应结清余款。然而，日前我方', kind: 'shared' },
          { text: '第8号仓库突发火警，部分设施受损导致业务暂滞', kind: 'prompt' },
          { text: '。目前我方正积极采取补救措施，然营运资金暂用于善后处理，', kind: 'shared' },
          { text: '财务状况颇为严峻', kind: 'phrase' },
          { text: '，实难按时付款。', kind: 'shared' },
        ],
        vi: 'Theo quy định hợp đồng, trong 7 ngày sau khi nhận hàng phải thanh toán nốt số tiền còn lại. Tuy nhiên, vừa qua kho số 8 của chúng tôi bất ngờ xảy ra hỏa hoạn, một phần cơ sở bị hư hại khiến hoạt động tạm đình trệ. Hiện chúng tôi đang tích cực khắc phục, nhưng vốn lưu động tạm dùng để xử lý hậu quả nên tình hình tài chính khá căng thẳng, thực sự khó thanh toán đúng hạn.',
      },
      {
        segments: [
          { text: '　　为此特致此函，恳请贵司同意将付款期限延至', kind: 'shared' },
          { text: '2026年11月15日', kind: 'prompt' },
          { text: '前，届时我方定通过', kind: 'shared' },
          { text: '电汇（T/T）', kind: 'phrase' },
          { text: '结清剩余货款。自合作以来，我方始终恪守信用。此次实属突发状况，敬请理解与支持。', kind: 'shared' },
          { text: '如蒙俯允，我方将不胜感激！', kind: 'phrase' },
        ],
        vi: 'Vì vậy xin gửi thư này khẩn thiết mong quý công ty đồng ý gia hạn thanh toán sang trước ngày 15/11/2026; đến hạn chúng tôi nhất định tất toán phần tiền hàng còn lại qua điện chuyển tiền (T/T). Từ khi hợp tác đến nay chúng tôi luôn giữ chữ tín. Lần này thực sự là sự cố bất ngờ, kính mong được thấu hiểu và hỗ trợ. Nếu được quý vị chấp thuận, chúng tôi vô cùng biết ơn!',
      },
      { segments: [{ text: '　　此致', kind: 'shared' }], vi: 'Nay kính,' },
      { segments: [{ text: '敬礼！', kind: 'shared' }], vi: 'Trân trọng kính chào!' },
      { segments: [{ text: 'XX箱包贸易有限公司', kind: 'prompt' }], vi: 'Công ty TNHH Thương mại Túi Xách XX', align: 'right' },
      { segments: [{ text: '2026年10月26日', kind: 'shared' }], vi: 'Ngày 26 tháng 10 năm 2026', align: 'right' },
    ],
  },

  'w2-essay-l7-p': {
    essayId: 'w2-essay-l7-p',
    frameworkId: 4,
    frameworkBadge: 'Khung 4A · Xin mở L/C sớm',
    shortLabel: 'Bài 7 · Đoạn',
    noteVi: '85 chữ Hán · Đủ 5/5 ý checklist · Giữ đúng 顺颂商祺.',
    lines: [
      {
        segments: [
          { text: '　　尊敬的客户：', kind: 'shared' },
          { text: '贵司来函已收悉，谨致谢忱。', kind: 'shared' },
          { text: '鉴于近期国际', kind: 'shared' },
          { text: '船期极度紧张且原材料周期延长', kind: 'prompt' },
          { text: '，为赶上', kind: 'shared' },
          { text: '下月初早班货轮', kind: 'prompt' },
          { text: '，我方恳请贵司将开立信用证日期', kind: 'shared' },
          { text: '提前一周', kind: 'prompt' },
          { text: '，便于安排生产与装运。', kind: 'shared' },
          { text: '如蒙俯允，不胜感激！', kind: 'phrase' },
          { text: '顺颂商祺！', kind: 'shared' },
        ],
        vi: 'Kính gửi Quý khách hàng: Thư của quý công ty chúng tôi đã nhận được, xin trân trọng cảm ơn. Xét thấy gần đây lịch tàu quốc tế vô cùng căng thẳng và chu kỳ nguyên vật liệu kéo dài, để kịp chuyến tàu sớm đầu tháng tới, phía chúng tôi khẩn thiết mong quý vị đẩy ngày mở L/C sớm hơn một tuần để thuận tiện thu xếp sản xuất và bốc hàng. Nếu được chấp thuận, xin vô cùng biết ơn! Kính chúc thương mại hưng thịnh!',
      },
    ],
  },

  'w2-essay-l7-l': {
    essayId: 'w2-essay-l7-l',
    frameworkId: 4,
    frameworkBadge: 'Khung 4B · Giục L/C lần cuối',
    shortLabel: 'Bài 7 · Thư',
    noteVi: '250 chữ Hán · Đủ 5/5 ý checklist · Giọng cứng rắn đòi mở L/C trong 3 ngày & 顺颂/商祺.',
    lines: [
      {
        segments: [{ text: '尊敬的', kind: 'shared' }, { text: '中国XXX贸易公司领导', kind: 'prompt' }, { text: '：', kind: 'shared' }],
        vi: 'Kính gửi Ban lãnh đạo Công ty Thương mại XXX Trung Quốc,',
      },
      { segments: [{ text: '　　您好！', kind: 'shared' }], vi: 'Xin chào quý vị!' },
      {
        segments: [
          { text: '　　兹致函关于我司与贵司签订的出口合同事宜。目前我方已按合同备妥货物，然因贵司开证严重延误，以致我方', kind: 'shared' },
          { text: '库存积压、资金周转面临困难', kind: 'prompt' },
          { text: '。', kind: 'shared' },
        ],
        vi: 'Xin gửi thư này liên quan đến hợp đồng xuất khẩu đã ký giữa hai công ty. Hiện phía chúng tôi đã chuẩn bị xong hàng hóa theo hợp đồng, nhưng do quý vị chậm mở L/C nghiêm trọng khiến chúng tôi bị tồn kho ứ đọng và gặp khó khăn xoay vòng vốn.',
      },
      {
        segments: [
          { text: '　　自逾期以来，我司', kind: 'shared' },
          { text: '多次书面催促仍未获回音', kind: 'prompt' },
          { text: '。鉴于装运期已迫在眉睫，特此最后一次正式函告：烦请贵司于接函后', kind: 'shared' },
          { text: '3个工作日内', kind: 'prompt' },
          { text: '迅速付款并开立信用证，以便我方及时发货。', kind: 'shared' },
        ],
        vi: 'Từ khi quá hạn đến nay, chúng tôi đã nhiều lần thúc giục bằng văn bản nhưng vẫn chưa nhận được hồi âm. Xét thời hạn giao hàng đã cận kề, nay xin chính thức thông báo lần cuối: kính đề nghị quý vị trong vòng 3 ngày làm việc kể từ khi nhận thư phải khẩn trương thanh toán và mở L/C để chúng tôi kịp xuất hàng.',
      },
      {
        segments: [
          { text: '　　如逾期仍未履约，我方将被迫', kind: 'shared' },
          { text: '单方面取消合同并依法就仓储及经济损失提出索赔', kind: 'prompt' },
          { text: '。我方始终珍视双方合作，相信唯有共同努力方能解决当前问题。', kind: 'shared' },
        ],
        vi: 'Nếu quá hạn vẫn chưa thực hiện nghĩa vụ, phía chúng tôi buộc phải đơn phương hủy hợp đồng và khởi kiện đòi bồi thường các tổn thất lưu kho cũng như thiệt hại kinh tế theo pháp luật. Phía chúng tôi luôn trân trọng hợp tác đôi bên và tin chỉ có nỗ lực chung mới giải quyết được vấn đề hiện nay.',
      },
      { segments: [{ text: '　　顺颂', kind: 'shared' }], vi: 'Kính chúc' },
      { segments: [{ text: '商祺！', kind: 'shared' }], vi: 'Thương mại hưng thịnh!' },
      { segments: [{ text: 'XXX公司销售部经理：阮文强', kind: 'prompt' }], vi: 'Trưởng phòng Kinh doanh Công ty XXX: Nguyễn Văn Cường', align: 'right' },
      { segments: [{ text: '2026年10月26日', kind: 'shared' }], vi: 'Ngày 26 tháng 10 năm 2026', align: 'right' },
    ],
  },

  'w2-essay-l8-p': {
    essayId: 'w2-essay-l8-p',
    frameworkId: 3,
    frameworkBadge: 'Khung 3 · Đặt hàng · Giao nhận',
    shortLabel: 'Bài 8 · Đoạn',
    noteVi: '85 chữ Hán · Đủ 5/5 ý checklist · Cụm bao bì & bảo hiểm 110% khớp y hệt Bài 8 Thư.',
    lines: [
      {
        segments: [
          { text: '　　尊敬的卖方负责人：', kind: 'shared' },
          { text: '我方第', kind: 'shared' },
          { text: '188号', kind: 'prompt' },
          { text: '不可撤销信用证已于今日正式开出。收证后请于', kind: 'shared' },
          { text: '11月15日', kind: 'prompt' },
          { text: '前', kind: 'shared' },
          { text: '海运运抵胡志明港', kind: 'phrase' },
          { text: '，', kind: 'shared' },
          { text: '采用防潮防震标准包装', kind: 'phrase' },
          { text: '，确保货物完好无损，并', kind: 'shared' },
          { text: '按发票金额110%投保海上运输一切险', kind: 'phrase' },
          { text: '。盼早日收到装运通知！', kind: 'shared' },
        ],
        vi: 'Kính gửi Người phụ trách bên bán: Tín dụng thư không hủy ngang số 188 của chúng tôi đã chính thức mở vào hôm nay. Sau khi nhận L/C xin vận chuyển đường biển đến cảng Hồ Chí Minh trước ngày 15/11, sử dụng bao bì tiêu chuẩn chống ẩm chống sốc để bảo đảm hàng hóa nguyên vẹn, và mua bảo hiểm mọi rủi ro đường biển theo 110% giá trị hóa đơn. Mong sớm nhận được thông báo giao hàng!',
      },
    ],
  },

  'w2-essay-l8-l': {
    essayId: 'w2-essay-l8-l',
    frameworkId: 3,
    frameworkBadge: 'Khung 3 · Thông báo giao hàng',
    shortLabel: 'Bài 8 · Thư',
    noteVi: '290 chữ Hán · Đủ 5/5 ý checklist · Chung cụm đóng gói & bảo hiểm 110% với Bài 8 Đoạn & Bài 5 Thư.',
    lines: [
      {
        segments: [{ text: '尊敬的', kind: 'shared' }, { text: '上海XX贸易公司', kind: 'prompt' }, { text: '：', kind: 'shared' }],
        vi: 'Kính gửi Công ty Thương mại XX Thượng Hải,',
      },
      { segments: [{ text: '　　您好！', kind: 'shared' }], vi: 'Xin chào quý công ty!' },
      {
        segments: [
          { text: '　　贵司信用证及装运指示均已收悉，谨致谢忱。', kind: 'shared' },
          { text: '感谢贵方及时开证并明确安排，使我方顺利推进发运。', kind: 'shared' },
        ],
        vi: 'Chúng tôi đã nhận được L/C và chỉ thị bốc xếp hàng của quý công ty, xin trân trọng cảm ơn. Cảm ơn quý vị đã kịp thời mở L/C và sắp xếp rõ ràng giúp chúng tôi thuận lợi xuất hàng.',
      },
      {
        segments: [
          { text: '　　兹欣然通知贵司，我方已按协议及信用证规定将', kind: 'shared' },
          { text: '手工艺品', kind: 'prompt' },
          { text: '装运完毕。装运详情如下：', kind: 'shared' },
        ],
        vi: 'Nay xin vui mừng thông báo tới quý công ty: chúng tôi đã bốc xếp xong lô hàng thủ công mỹ nghệ theo đúng thỏa thuận và quy định L/C. Chi tiết giao hàng như sau:',
      },
      {
        segments: [{ text: '　　1. 承运船名：', kind: 'shared' }, { text: '“XXX号”货轮', kind: 'prompt' }, { text: '；', kind: 'shared' }],
        vi: '1. Tên tàu chuyên chở: Tàu hàng "Số XXX";',
      },
      {
        segments: [{ text: '　　2. 装运日期航线：货物已于', kind: 'shared' }, { text: '20XX年5月9日装船，自越南胡志明港开往上海港', kind: 'prompt' }, { text: '；', kind: 'shared' }],
        vi: '2. Ngày bốc tàu và tuyến đường: Hàng đã xếp lên tàu ngày 09/05/20XX, khởi hành từ cảng Hồ Chí Minh (Việt Nam) đi cảng Thượng Hải;',
      },
      {
        segments: [
          { text: '　　3. 包装与保险：全批货物', kind: 'shared' },
          { text: '采用防潮防震标准包装', kind: 'phrase' },
          { text: '，并已', kind: 'shared' },
          { text: '按发票金额110%投保海上运输一切险', kind: 'phrase' },
          { text: '。', kind: 'shared' },
        ],
        vi: '3. Đóng gói và bảo hiểm: Toàn bộ lô hàng sử dụng bao bì tiêu chuẩn chống ẩm chống sốc và đã mua bảo hiểm mọi rủi ro đường biển theo 110% giá trị hóa đơn.',
      },
      {
        segments: [
          { text: '　　现随函附上全套装运单据副本（含商业发票、装箱单、海运提单及保险单），以便贵司清关提货。祝货物平安顺抵，收货后请及时来函告知！', kind: 'shared' },
        ],
        vi: 'Nay xin đính kèm toàn bộ bản sao bộ chứng từ giao hàng (gồm hóa đơn thương mại, phiếu đóng gói, vận đơn đường biển và đơn bảo hiểm) để quý công ty thuận tiện làm thủ tục thông quan nhận hàng. Chúc hàng hóa cập bến bình an thuận lợi, nhận được hàng xin kịp thời báo tin cho chúng tôi!',
      },
      { segments: [{ text: '　　此致', kind: 'shared' }], vi: 'Nay kính,' },
      { segments: [{ text: '敬礼！', kind: 'shared' }], vi: 'Trân trọng kính chào!' },
      { segments: [{ text: '越南XXX进出口公司出口部经理：李明', kind: 'prompt' }], vi: 'Trưởng phòng Xuất khẩu Công ty XNK XXX Việt Nam: Lý Minh', align: 'right' },
      { segments: [{ text: '2026年10月26日', kind: 'shared' }], vi: 'Ngày 26 tháng 10 năm 2026', align: 'right' },
    ],
  },
};
