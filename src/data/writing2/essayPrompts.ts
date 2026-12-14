import { Writing2EssayPrompt } from '../../types/writing2';

export const WRITING2_ESSAYS: Writing2EssayPrompt[] = [
  // ==================== BÀI 2 ====================
  {
    id: 'w2-essay-l2-p',
    lesson: 2,
    lessonTitle: 'Bài 2 · 第二课：询盘函',
    type: 'paragraph',
    sourceRef: 'Ôn cuối Bài 2 · Câu 1',
    prompt: '请以“儿童玩具”为题，写一段询盘信的正文内容。要求：80至100字左右，使用书信体。',
    promptVi:
      'Hãy lấy chủ đề "Đồ chơi trẻ em", viết một đoạn nội dung chính của thư hỏi hàng (80–100 chữ, thể thư tín).',
    sampleAnswer:
      '　　我们从网上搜索得知贵公司专营各类儿童玩具。我方正寻找一家可靠的供应商作为长期合作伙伴。特此致函，询问贵司益智儿童玩具的规格参数、包装方式、最低起订量及CIF最优报价，并请寄送标明价格的样品。烦请速复！',
    sampleLines: [
      {
        zh: '　　我们从网上搜索得知贵公司专营各类儿童玩具。',
        vi: 'Chúng tôi tìm kiếm trên mạng được biết quý công ty chuyên kinh doanh các loại đồ chơi trẻ em.',
      },
      {
        zh: '我方正寻找一家可靠的供应商作为长期合作伙伴。',
        vi: 'Phía chúng tôi đang tìm kiếm một nhà cung cấp đáng tin cậy để làm đối tác hợp tác lâu dài.',
      },
      {
        zh: '特此致函，询问贵司益智儿童玩具的规格参数、包装方式、最低起订量及CIF最优报价，并请寄送标明价格的样品。',
        vi: 'Nay viết thư này hỏi thăm quy cách thông số, phương thức đóng gói, số lượng đặt tối thiểu (MOQ) và báo giá CIF ưu đãi nhất cho đồ chơi trẻ em phát triển trí tuệ của quý công ty, đồng thời xin gửi mẫu hàng có ghi rõ giá.',
      },
      {
        zh: '烦请速复！',
        vi: 'Kính mong sớm hồi âm!',
      },
    ],
    viHint:
      'Dàn ý 80–100 chữ: Nguồn thông tin (tìm trên mạng) → tìm nhà cung cấp đối tác lâu dài → hỏi quy cách, đóng gói, MOQ, giá CIF tốt nhất & gửi mẫu ghi rõ giá → mong sớm trả lời.',
    minChars: 80,
    maxChars: 100,
    checklist: ['信息来源（网上搜索得知）', '寻找长期合作伙伴', '询问规格/包装/MOQ/CIF报价', '请求寄送标明价格的样品', '烦请速复'],
  },
  {
    id: 'w2-essay-l2-l',
    lesson: 2,
    lessonTitle: 'Bài 2 · 第二课：询盘函',
    type: 'letter',
    sourceRef: 'Ôn cuối Bài 2 · Câu 2',
    prompt:
      '假设你是越南某贸易有限公司的业务员，计划从中国进口一批智能家居设备（如智能灯具、温控器等）。经过市场调研，你了解到亚洲科创电子有限公司在该领域具有领先技术且价格竞争力强。请你代表公司撰写一封正式询盘信。要求：200字以上。使用书信体。',
    promptVi:
      'Giả sử bạn là nhân viên kinh doanh của Công ty TNHH Thương mại XX Việt Nam, dự định nhập khẩu từ Trung Quốc một lô thiết bị nhà thông minh (như đèn thông minh, bộ điều nhiệt...). Qua khảo sát thị trường, bạn biết Công ty TNHH Điện tử Khoa Sáng Á Châu có công nghệ dẫn đầu và giá cạnh tranh. Hãy đại diện công ty viết một bức thư hỏi hàng chính thức (≥200 chữ, thể thư tín).',
    sampleAnswer: `尊敬的亚洲科创电子有限公司：
　　您好！
　　经市场调研，我们从网上得知贵司专营智能家居设备，技术领先且价格竞争力强。我司为越南胡志明市知名电子产品经销商，本地市场需求旺盛，合作前景广阔。
　　我方正寻找稳定供应商作为长期合作伙伴。特此致函，询问贵司是否可供应智能灯具及温控器。若可供应，请按下列条件报盘：
　　1. 目录、规格及包装；
　　2. 至胡志明市Cat Lai港CIF报价；
　　3. 支持的结算方式；
　　4. 最快交货周期；
　　5. 各款产品MOQ。
　　同时，请寄送标明价格的样品，确保商品与样品一致。若货物质量优良、价格具竞争力且折扣优惠，我方将批量订购并签订长期合同。
　　盼速复。
　　此致
敬礼！
越南某贸易有限公司
采购部业务员陈明
电话：0084-09087702XX
邮箱：XXX@163.com
2026年10月26日`,
    sampleLines: [
      { zh: '尊敬的亚洲科创电子有限公司：', vi: 'Kính gửi Công ty TNHH Điện tử Khoa Sáng Á Châu,' },
      { zh: '　　您好！', vi: 'Xin chào quý công ty!' },
      {
        zh: '　　经市场调研，我们从网上得知贵司专营智能家居设备，技术领先且价格竞争力强。我司为越南胡志明市知名电子产品经销商，本地市场需求旺盛，合作前景广阔。',
        vi: 'Qua khảo sát thị trường, chúng tôi biết qua mạng rằng quý công ty chuyên kinh doanh thiết bị nhà thông minh với công nghệ dẫn đầu và giá cả cạnh tranh. Công ty chúng tôi là nhà phân phối thiết bị điện tử uy tín tại TP. Hồ Chí Minh, Việt Nam; nhu cầu thị trường sở tại rất lớn, triển vọng hợp tác rộng mở.',
      },
      {
        zh: '　　我方正寻找稳定供应商作为长期合作伙伴。特此致函，询问贵司是否可供应智能灯具及温控器。若可供应，请按下列条件报盘：',
        vi: 'Phía chúng tôi đang tìm kiếm nhà cung cấp ổn định để làm đối tác hợp tác lâu dài. Nay viết thư hỏi quý công ty có thể cung ứng đèn thông minh và bộ điều nhiệt hay không. Nếu có thể cung ứng, xin báo giá theo các điều kiện sau:',
      },
      { zh: '　　1. 目录、规格及包装；', vi: '1. Danh mục sản phẩm (catalog), quy cách và đóng gói;' },
      { zh: '　　2. 至胡志明市Cat Lai港CIF报价；', vi: '2. Báo giá CIF đến cảng Cát Lái, TP. Hồ Chí Minh;' },
      { zh: '　　3. 支持的结算方式；', vi: '3. Phương thức thanh toán được hỗ trợ;' },
      { zh: '　　4. 最快交货周期；', vi: '4. Thời gian giao hàng nhanh nhất;' },
      { zh: '　　5. 各款产品MOQ。', vi: '5. Số lượng đặt hàng tối thiểu (MOQ) cho từng mẫu sản phẩm.' },
      {
        zh: '　　同时，请寄送标明价格的样品，确保商品与样品一致。若货物质量优良、价格具竞争力且折扣优惠，我方将批量订购并签订长期合同。',
        vi: 'Đồng thời, xin gửi mẫu hàng có ghi rõ giá, bảo đảm hàng hóa đồng nhất với hàng mẫu. Nếu chất lượng hàng tốt, giá cạnh tranh và chiết khấu ưu đãi, phía chúng tôi sẽ đặt hàng số lượng lớn và ký hợp đồng dài hạn.',
      },
      { zh: '　　盼速复。', vi: 'Mong sớm nhận được hồi âm.' },
      { zh: '　　此致', vi: 'Nay kính,' },
      { zh: '敬礼！', vi: 'Trân trọng kính chào!' },
      { zh: '越南某贸易有限公司', vi: 'Công ty TNHH Thương mại XX Việt Nam', align: 'right' },
      { zh: '采购部业务员陈明', vi: 'Nhân viên kinh doanh Phòng Thu mua: Trần Minh', align: 'right' },
      { zh: '电话：0084-09087702XX', vi: 'Điện thoại: 0084-09087702XX', align: 'right' },
      { zh: '邮箱：XXX@163.com', vi: 'Email: XXX@163.com', align: 'right' },
      { zh: '2026年10月26日', vi: 'Ngày 26 tháng 10 năm 2026', align: 'right' },
    ],
    viHint:
      'Dàn ý thư hỏi hàng ≥200 chữ: Xưng hô → nguồn tin qua mạng & giới thiệu công ty tại TP.HCM → nêu 5 điều kiện báo giá (catalog/quy cách, CIF Cát Lái, thanh toán, thời gian giao, MOQ) → gửi mẫu ghi giá & cam kết đặt lớn → 此致 / 敬礼 & ký tên 5 dòng.',
    minChars: 200,
    checklist: ['称呼与问候', '市场调研信息来源与我方简介', '条列5项报盘条件（规格/CIF/结算/交货期/MOQ）', '请求寄送标明价格的样品', '合作意向与此致/敬礼、落款'],
  },

  // ==================== BÀI 3 ====================
  {
    id: 'w2-essay-l3-p',
    lesson: 3,
    lessonTitle: 'Bài 3 · 第三课：报盘函',
    type: 'paragraph',
    sourceRef: 'Ôn cuối Bài 3 · Câu 1',
    prompt:
      '以茶叶询盘为题，书写一段询盘信的一部分内容，包括：信息来源，表明对对方某种商品颇感兴趣，向对方询问交易条件。要求：80至100字左右，使用书信体。',
    promptVi:
      'Với chủ đề hỏi hàng chè (trà), viết một đoạn nội dung thư hỏi hàng gồm: nguồn thông tin, bày tỏ sự hứng thú với mặt hàng cụ thể của đối phương, và hỏi các điều kiện giao dịch (80–100 chữ, thể thư tín).',
    sampleAnswer:
      '　　尊敬的领导：我们从《国际商报》获悉贵司是中国茶叶领先出口商。仔细阅读贵司目录后，我方对菊花枸杞茶和红茶颇感兴趣。特此致函，询问上述产品的规格、包装方式、交货周期、最低起订量及CIF最优报价。盼早日赐复！此致敬礼！',
    sampleLines: [
      {
        zh: '　　尊敬的领导：我们从《国际商报》获悉贵司是中国茶叶领先出口商。',
        vi: 'Kính gửi Quý lãnh đạo: Qua báo "Quốc tế Thương báo", chúng tôi được biết quý công ty là nhà xuất khẩu trà hàng đầu Trung Quốc.',
      },
      {
        zh: '仔细阅读贵司目录后，我方对菊花枸杞茶和红茶颇感兴趣。',
        vi: 'Sau khi xem kỹ danh mục sản phẩm của quý công ty, phía chúng tôi rất quan tâm đến trà hoa cúc kỷ tử và hồng trà.',
      },
      {
        zh: '特此致函，询问上述产品的规格、包装方式、交货周期、最低起订量及CIF最优报价。',
        vi: 'Nay viết thư này hỏi quy cách, phương thức đóng gói, thời gian giao hàng, số lượng đặt tối thiểu và báo giá CIF tốt nhất cho các sản phẩm nêu trên.',
      },
      {
        zh: '盼早日赐复！此致敬礼！',
        vi: 'Mong sớm nhận được hồi âm! Trân trọng kính chào!',
      },
    ],
    viHint:
      'Dàn ý 80–100 chữ: Xưng hô → nguồn tin từ 《国际商报》 → hứng thú với trà hoa cúc kỷ tử & hồng trà → hỏi quy cách, đóng gói, thời gian giao, MOQ, giá CIF → kết thư.',
    minChars: 80,
    maxChars: 100,
    checklist: ['称呼（尊敬的领导）', '信息来源（《国际商报》获悉）', '表明对某商品颇感兴趣', '询问规格/包装/交货期/MOQ/CIF报价', '礼貌结尾'],
  },
  {
    id: 'w2-essay-l3-l',
    lesson: 3,
    lessonTitle: 'Bài 3 · 第三课：报盘函',
    type: 'letter',
    sourceRef: 'Ôn cuối Bài 3 · Câu 2',
    prompt:
      '假设你是越南绿源有机食品有限公司的业务经理。最近你收到中国健康食品进出口公司的询价函，想采购我司的主打产品“有机冷压亚麻籽油”（规格：500ml/瓶，已获得欧盟有机认证）。根据公司政策，你需要根据客户的需求，准备一份正式的报价函。要求：200字以上。使用书信体。',
    promptVi:
      'Giả sử bạn là Giám đốc kinh doanh của Công ty TNHH Thực phẩm Hữu cơ Lục Nguyên Việt Nam. Gần đây bạn nhận được thư hỏi giá của Công ty XNK Thực phẩm Sức khỏe Trung Quốc muốn mua sản phẩm chủ lực "Dầu hạt lanh ép lạnh hữu cơ" (quy cách 500ml/chai, đã đạt chứng nhận hữu cơ EU). Hãy chuẩn bị một bức thư báo giá chính thức (≥200 chữ, thể thư tín).',
    sampleAnswer: `尊敬的中国健康食品进出口公司：
　　您好！
　　贵司近日来函已悉，感谢对我司主打产品“有机冷压亚麻籽油”的关注与询盘。
　　兹报实盘如下：本报价以11月10日前贵方复到为有效。我司供应的“有机冷压亚麻籽油”已获欧盟有机认证，品质卓越，规格500ml/瓶（每箱12瓶），起订量500箱，CIF上海港价每箱60美元整，采用不可撤销即期信用证付款，收证后15天内装运。
　　近日因有机亚麻籽产量趋紧，然市场需求旺盛，故价格将呈上涨趋势。若贵方满意，敬请尽早回复，以便及时安排供应。
　　此外，我司还出口多种有机健康食品，随函附上目录及报价单供参考。如有兴趣，请随时联系，我方定然竭诚提供优质服务。
　　敬候佳音！
　　此致
敬礼。
越南绿源有机食品有限公司
2026年10月26日`,
    sampleLines: [
      { zh: '尊敬的中国健康食品进出口公司：', vi: 'Kính gửi Công ty Xuất nhập khẩu Thực phẩm Sức khỏe Trung Quốc,' },
      { zh: '　　您好！', vi: 'Xin chào quý công ty!' },
      {
        zh: '　　贵司近日来函已悉，感谢对我司主打产品“有机冷压亚麻籽油”的关注与询盘。',
        vi: 'Thư gần đây của quý công ty chúng tôi đã nhận được, xin cảm ơn sự quan tâm và hỏi giá đối với sản phẩm chủ lực "Dầu hạt lanh ép lạnh hữu cơ" của công ty chúng tôi.',
      },
      {
        zh: '　　兹报实盘如下：本报价以11月10日前贵方复到为有效。我司供应的“有机冷压亚麻籽油”已获欧盟有机认证，品质卓越，规格500ml/瓶（每箱12瓶），起订量500箱，CIF上海港价每箱60美元整，采用不可撤销即期信用证付款，收证后15天内装运。',
        vi: 'Nay xin báo giá chắc chắn (thực bàn) như sau: Báo giá này có hiệu lực nếu phúc đáp của quý công ty đến trước ngày 10/11. Sản phẩm "Dầu hạt lanh ép lạnh hữu cơ" do chúng tôi cung cấp đã đạt chứng nhận hữu cơ EU, chất lượng vượt trội, quy cách 500ml/chai (12 chai/thùng), số lượng đặt tối thiểu 500 thùng, giá CIF cảng Thượng Hải 60 USD chẵn/thùng, thanh toán bằng L/C trả ngay không hủy ngang, giao hàng trong vòng 15 ngày sau khi nhận được L/C.',
      },
      {
        zh: '　　近日因有机亚麻籽产量趋紧，然市场需求旺盛，故价格将呈上涨趋势。若贵方满意，敬请尽早回复，以便及时安排供应。',
        vi: 'Gần đây do sản lượng hạt lanh hữu cơ khan hiếm hơn trong khi nhu cầu thị trường rất lớn, giá cả sẽ có xu hướng tăng. Nếu quý công ty hài lòng, kính mong sớm phản hồi để chúng tôi kịp thời thu xếp nguồn hàng.',
      },
      {
        zh: '　　此外，我司还出口多种有机健康食品，随函附上目录及报价单供参考。如有兴趣，请随时联系，我方定然竭诚提供优质服务。',
        vi: 'Ngoài ra, công ty chúng tôi còn xuất khẩu nhiều loại thực phẩm sức khỏe hữu cơ khác, xin đính kèm danh mục và bảng báo giá để quý vị tham khảo. Nếu quan tâm, xin liên hệ bất cứ lúc nào, phía chúng tôi nhất định tận tình phục vụ chu đáo.',
      },
      { zh: '　　敬候佳音！', vi: 'Kính mong tin tốt lành từ quý công ty!' },
      { zh: '　　此致', vi: 'Nay kính,' },
      { zh: '敬礼。', vi: 'Trân trọng kính chào.' },
      { zh: '越南绿源有机食品有限公司', vi: 'Công ty TNHH Thực phẩm Hữu cơ Lục Nguyên Việt Nam', align: 'right' },
      { zh: '2026年10月26日', vi: 'Ngày 26 tháng 10 năm 2026', align: 'right' },
    ],
    viHint:
      'Dàn ý báo giá ≥200 chữ: Cảm ơn thư hỏi giá → báo thực bàn (hiệu lực trước 10/11, chứng nhận EU, 500ml/12 chai, MOQ 500 thùng, CIF Thượng Hải 60 USD, L/C trả ngay, giao sau 15 ngày) → thúc giục khéo (nguồn khan, giá tăng) → kèm catalog SP khác → 此致 / 敬礼 & ký tên.',
    minChars: 200,
    checklist: ['感谢来函询盘', '兹报实盘+有效期（以……复到为有效）', '规格/MOQ/CIF价格/付款方式/装运期', '因……故……适当催促', '附目录报价单+敬候佳音+落款'],
  },

  // ==================== BÀI 4 ====================
  {
    id: 'w2-essay-l4-p',
    lesson: 4,
    lessonTitle: 'Bài 4 · 第四课：还盘函',
    type: 'paragraph',
    sourceRef: 'Ôn cuối Bài 4 · Câu 1',
    prompt: '请以“确认货物装运和付款情况”为题，写一段确认内容。要求：80 至 100 字左右，使用书信体。',
    promptVi:
      'Hãy lấy chủ đề "Xác nhận tình hình giao hàng và thanh toán", viết một đoạn nội dung xác nhận (80–100 chữ, thể thư tín).',
    sampleAnswer:
      '　　尊敬的客户：贵方第305号订单收悉。我方确认将于11月15日前以海运方式将货物准时运抵胡志明港，所有产品须采用防潮防震包装。所有装运及付款流程按双方约定执行，烦请贵方于发货前以电汇付清余款，为荷。此致敬礼！',
    sampleLines: [
      {
        zh: '　　尊敬的客户：贵方第305号订单收悉。',
        vi: 'Kính gửi Quý khách hàng: Chúng tôi đã nhận được đơn hàng số 305 của quý vị.',
      },
      {
        zh: '我方确认将于11月15日前以海运方式将货物准时运抵胡志明港，所有产品须采用防潮防震包装。',
        vi: 'Phía chúng tôi xác nhận sẽ vận chuyển hàng bằng đường biển đến cảng Hồ Chí Minh đúng hạn trước ngày 15/11, mọi sản phẩm đều phải sử dụng bao bì chống ẩm chống sốc.',
      },
      {
        zh: '所有装运及付款流程按双方约定执行，烦请贵方于发货前以电汇付清余款，为荷。',
        vi: 'Toàn bộ quy trình giao hàng và thanh toán thực hiện theo thỏa thuận hai bên, phiền quý công ty thanh toán nốt số tiền còn lại bằng điện chuyển tiền (T/T) trước khi xuất hàng, xin trân trọng cảm ơn.',
      },
      {
        zh: '此致敬礼！',
        vi: 'Trân trọng kính chào!',
      },
    ],
    viHint:
      'Dàn ý 80–100 chữ: Xác nhận nhận đơn số 305 → ngày đến (trước 15/11), đường biển, cảng Hồ Chí Minh, bao bì chống ẩm chống sốc → thực hiện theo thỏa thuận & thanh toán nốt bằng T/T trước khi giao (为荷).',
    minChars: 80,
    maxChars: 100,
    checklist: ['确认订单号收悉', '装运时间/运输方式/目的港', '防潮防震包装要求', '按双方约定执行', '电汇付清余款、为荷'],
  },
  {
    id: 'w2-essay-l4-l',
    lesson: 4,
    lessonTitle: 'Bài 4 · 第四课：还盘函',
    type: 'letter',
    sourceRef: 'Ôn cuối Bài 4 · Câu 2',
    prompt:
      '报盘：FOB 上海价：135 美元/台；交货期：订单确认后 75 天发货；付款条款：L/C 45 天或 T/T 30%预付款。经市场调研发现：该报价较中国另一供应商创捷科技的同类产品高 5.2%；越南进口清关平均周期为 15 天，若按此交货期，商品到港后将错过越南年末促销季（行业平均交货期为 60 天）；XX 电子有限公司过往两次合作中产品质量优异（故障率仅 0.3%）。要求：200 字以上。使用书信体。',
    promptVi:
      'Dữ kiện báo giá: Giá FOB Thượng Hải 135 USD/chiếc; giao hàng 75 ngày sau khi xác nhận đơn; thanh toán L/C 45 ngày hoặc T/T trả trước 30%. Khảo sát thị trường cho thấy: báo giá này cao hơn 5,2% so với sản phẩm cùng loại của Sáng Tiệp; thời gian thông quan nhập khẩu tại VN trung bình 15 ngày nên giao sau 75 ngày sẽ lỡ mùa khuyến mãi cuối năm (trung bình ngành là 60 ngày); trong 2 lần hợp tác trước, chất lượng của Công ty Điện tử XX rất tốt (tỷ lệ lỗi chỉ 0,3%). Viết thư hoàn giá ≥200 chữ (thể thư tín).',
    sampleAnswer: `尊敬的XX电子有限公司销售部经理：
　　您好！感谢贵方对我方询盘及时处理。贵方报盘（FOB上海价135美元/台，确认后75天发货，L/C 45天或T/T 30%预付款）我方已收悉。
　　过往两次合作中，贵方产品款式与质量都很讲究，故障率仅0.3%，我方深感满意。至于本次价格与交货期，我方难以接受：
　　1. 价格方面：创捷科技同类产品质量与贵方相当，报价较其高5.2%；
　　2. 交货期方面：行业平均交货期60天，且越南清关需15天，75天发货将错过年末促销季。
　　兹提出还盘：FOB上海单价调为128美元/台，交货期缩至确认后55天内，付款采用T/T 30%预付款。
　　鉴于长期合作，如接受还盘，我方将立即确认订单，总额不低于5万美元，相信对贵方亦是好商机。
　　盼复。
　　此致
敬礼！
越南XX贸易有限公司`,
    sampleLines: [
      { zh: '尊敬的XX电子有限公司销售部经理：', vi: 'Kính gửi Trưởng phòng Kinh doanh Công ty TNHH Điện tử XX,' },
      {
        zh: '　　您好！感谢贵方对我方询盘及时处理。贵方报盘（FOB上海价135美元/台，确认后75天发货，L/C 45天或T/T 30%预付款）我方已收悉。',
        vi: 'Xin chào quý vị! Cảm ơn quý công ty đã kịp thời xử lý thư hỏi hàng của chúng tôi. Chúng tôi đã nhận được báo giá của quý vị (FOB Thượng Hải 135 USD/chiếc, xuất hàng 75 ngày sau xác nhận đơn, L/C 45 ngày hoặc T/T trả trước 30%).',
      },
      {
        zh: '　　过往两次合作中，贵方产品款式与质量都很讲究，故障率仅0.3%，我方深感满意。至于本次价格与交货期，我方难以接受：',
        vi: 'Trong hai lần hợp tác trước, sản phẩm của quý công ty từ mẫu mã đến chất lượng đều rất trau chuốt, tỷ lệ lỗi chỉ 0,3%, chúng tôi hết sức hài lòng. Tuy nhiên về giá cả và thời hạn giao hàng lần này, phía chúng tôi khó lòng chấp nhận:',
      },
      {
        zh: '　　1. 价格方面：创捷科技同类产品质量与贵方相当，报价较其高5.2%；',
        vi: '1. Về giá cả: Sản phẩm cùng loại của Công ty Công nghệ Sáng Tiệp có chất lượng tương đương quý vị, nhưng báo giá của quý vị cao hơn họ 5,2%;',
      },
      {
        zh: '　　2. 交货期方面：行业平均交货期60天，且越南清关需15天，75天发货将错过年末促销季。',
        vi: '2. Về thời hạn giao hàng: Thời hạn giao trung bình ngành là 60 ngày, hơn nữa thông quan tại Việt Nam mất 15 ngày, xuất hàng sau 75 ngày sẽ lỡ mùa khuyến mãi cuối năm.',
      },
      {
        zh: '　　兹提出还盘：FOB上海单价调为128美元/台，交货期缩至确认后55天内，付款采用T/T 30%预付款。',
        vi: 'Nay chúng tôi xin đưa ra hoàn giá (trả giá): Đơn giá FOB Thượng Hải điều chỉnh thành 128 USD/chiếc, thời gian giao rút ngắn còn trong vòng 55 ngày sau khi xác nhận, thanh toán theo hình thức T/T trả trước 30%.',
      },
      {
        zh: '　　鉴于长期合作，如接受还盘，我方将立即确认订单，总额不低于5万美元，相信对贵方亦是好商机。',
        vi: 'Xét mối quan hệ hợp tác lâu dài, nếu quý vị chấp nhận hoàn giá, chúng tôi sẽ xác nhận đơn hàng ngay lập tức với tổng giá trị không dưới 50.000 USD; tin rằng đây cũng là cơ hội kinh doanh tốt đối với quý công ty.',
      },
      { zh: '　　盼复。', vi: 'Mong nhận được hồi âm.' },
      { zh: '　　此致', vi: 'Nay kính,' },
      { zh: '敬礼！', vi: 'Trân trọng kính chào!' },
      { zh: '越南XX贸易有限公司', vi: 'Công ty TNHH Thương mại XX Việt Nam', align: 'right' },
    ],
    viHint:
      'Dàn ý hoàn giá ≥200 chữ: Cảm ơn xử lý hỏi hàng & nhắc lại báo giá cũ → khen chất lượng 2 lần trước (lỗi 0,3%) → nêu 2 lý do từ chối (giá cao hơn 5,2%, giao 75 ngày lỡ mùa) → đề xuất hoàn giá (128 USD, 55 ngày, T/T 30%) → đơn ≥50.000 USD → 此致 / 敬礼 & ký tên (theo sách Bài 4, không có dòng ngày).',
    minChars: 200,
    checklist: ['感谢及时处理并确认原报盘', '先肯定过往品质（款式与质量都很讲究）', '分条说明不接受理由（高5.2%、75天错过促销季）', '明确还盘条件（128美元、55天内、T/T 30%）', '订单总额不低于5万美元+盼复落款'],
  },

  // ==================== BÀI 5 ====================
  {
    id: 'w2-essay-l5-p',
    lesson: 5,
    lessonTitle: 'Bài 5 · 第五课：订购函',
    type: 'paragraph',
    sourceRef: 'Ôn cuối Bài 5 · Câu 1',
    prompt: '请以“黄豆”为题，写一段关于报价和付款方式的说明。要求：80 至 100 字左右，使用书信体。',
    promptVi:
      'Hãy lấy chủ đề "Đậu tương", viết một đoạn giải thích về báo giá và phương thức thanh toán (80–100 chữ, thể thư tín).',
    sampleAnswer:
      '　　尊敬的客户：兹就贵方询盘的优质黄豆报实盘如下：起订量100公吨，CIF胡志明港价每公吨800美元整，采用不可撤销即期信用证付款。因近日黄豆产量趋紧而市场需求旺盛，故本报价以11月5日前贵方复到为有效。此致敬礼！',
    sampleLines: [
      {
        zh: '　　尊敬的客户：兹就贵方询盘的优质黄豆报实盘如下：起订量100公吨，CIF胡志明港价每公吨800美元整，采用不可撤销即期信用证付款。',
        vi: 'Kính gửi Quý khách hàng: Nay chúng tôi xin báo giá chắc chắn (thực bàn) cho mặt hàng đậu tương chất lượng cao mà quý vị đã hỏi như sau: số lượng đặt tối thiểu 100 tấn mét, giá CIF cảng Hồ Chí Minh 800 USD chẵn mỗi tấn mét, thanh toán bằng L/C trả ngay không hủy ngang.',
      },
      {
        zh: '因近日黄豆产量趋紧而市场需求旺盛，故本报价以11月5日前贵方复到为有效。',
        vi: 'Do gần đây sản lượng đậu tương khan hiếm hơn trong khi nhu cầu thị trường mạnh, báo giá này chỉ có hiệu lực nếu phản hồi của quý vị đến trước ngày 05/11.',
      },
      {
        zh: '此致敬礼！',
        vi: 'Trân trọng kính chào!',
      },
    ],
    viHint:
      'Dàn ý 80–100 chữ: Xưng hô → báo thực bàn đậu tương (MOQ 100 tấn, CIF HCM 800 USD/tấn, L/C trả ngay không hủy ngang) → lý do thúc giục (sản lượng ít, cầu lớn) & thời hạn hiệu lực trước 5/11.',
    minChars: 80,
    maxChars: 100,
    checklist: ['称呼', '兹就……报实盘如下', '起订量与CIF单价', '不可撤销即期信用证付款', '因……故……与报价有效期'],
  },
  {
    id: 'w2-essay-l5-l',
    lesson: 5,
    lessonTitle: 'Bài 5 · 第五课：订购函',
    type: 'letter',
    sourceRef: 'Ôn cuối Bài 5 · Câu 2',
    prompt: '假设我是贵公司的采购经理李明先生，向中国 XX 电子产品进出口公司订购一批智能手机。请你代表公司撰写一份订购函。要求：200 字以上。使用书信体。',
    promptVi:
      'Giả sử tôi là ông Lý Minh, Trưởng phòng Thu mua của quý công ty, đặt mua một lô điện thoại thông minh từ Công ty XNK Sản phẩm Điện tử XX Trung Quốc. Hãy đại diện công ty viết một bức thư đặt hàng (≥200 chữ, thể thư tín).',
    sampleAnswer: `尊敬的中国XX电子产品进出口公司：
　　您好！
　　贵司报价单及智能手机样品我方已收悉，谨致谢忱。贵方响应迅速，资料详尽，报价合理，样品亦具良好质感。
　　经审慎评估，我司决定依贵方报价订购下列货品，烦请办理：
　　1. 商品明细：5G智能手机（型号X10，星空黑）500台，单价300美元（CIF胡志明港），总金额150,000美元整；
　　2. 价格付款：总价含运抵胡志明港成本、运费及保险费，采用不可撤销即期信用证结算；
　　3. 包装要求：采用厂家标准包装，具防潮防震性能，符合国际标准，确保货物完好；
　　4. 装运交货：请于2026年11月30日前海运送达胡志明港，严格按约定执行，不得延误。
　　请妥善安排生产装运，确保商品与样品一致并如期交货。期盼双方保持合作，共创双赢。
越南XX公司采购经理：李明
2026年10月26日`,
    sampleLines: [
      { zh: '尊敬的中国XX电子产品进出口公司：', vi: 'Kính gửi Công ty Xuất nhập khẩu Sản phẩm Điện tử XX Trung Quốc,' },
      { zh: '　　您好！', vi: 'Xin chào quý công ty!' },
      {
        zh: '　　贵司报价单及智能手机样品我方已收悉，谨致谢忱。贵方响应迅速，资料详尽，报价合理，样品亦具良好质感。',
        vi: 'Phía chúng tôi đã nhận được bảng báo giá và mẫu điện thoại thông minh của quý công ty, xin trân trọng cảm ơn. Quý công ty phản hồi nhanh chóng, tài liệu chi tiết, báo giá hợp lý và hàng mẫu cũng có chất lượng hoàn thiện rất tốt.',
      },
      {
        zh: '　　经审慎评估，我司决定依贵方报价订购下列货品，烦请办理：',
        vi: 'Sau khi đánh giá thận trọng, công ty chúng tôi quyết định đặt mua các mặt hàng dưới đây theo báo giá của quý vị, kính nhờ quý công ty thu xếp thực hiện:',
      },
      {
        zh: '　　1. 商品明细：5G智能手机（型号X10，星空黑）500台，单价300美元（CIF胡志明港），总金额150,000美元整；',
        vi: '1. Chi tiết hàng hóa: 500 chiếc điện thoại thông minh 5G (mã X10, màu đen ánh sao), đơn giá 300 USD (CIF cảng Hồ Chí Minh), tổng giá trị 150.000 USD chẵn;',
      },
      {
        zh: '　　2. 价格付款：总价含运抵胡志明港成本、运费及保险费，采用不可撤销即期信用证结算；',
        vi: '2. Giá cả và thanh toán: Tổng giá đã bao gồm tiền hàng, cước vận chuyển và bảo hiểm đến cảng Hồ Chí Minh, thanh toán bằng L/C trả ngay không hủy ngang;',
      },
      {
        zh: '　　3. 包装要求：采用厂家标准包装，具防潮防震性能，符合国际标准，确保货物完好；',
        vi: '3. Yêu cầu đóng gói: Sử dụng bao bì tiêu chuẩn nhà sản xuất, có tính năng chống ẩm chống sốc, đạt chuẩn quốc tế, bảo đảm hàng hóa nguyên vẹn;',
      },
      {
        zh: '　　4. 装运交货：请于2026年11月30日前海运送达胡志明港，严格按约定执行，不得延误。',
        vi: '4. Vận chuyển và giao hàng: Xin vận chuyển bằng đường biển đến cảng Hồ Chí Minh trước ngày 30/11/2026, thực hiện nghiêm ngặt theo thỏa thuận, không được chậm trễ.',
      },
      {
        zh: '　　请妥善安排生产装运，确保商品与样品一致并如期交货。期盼双方保持合作，共创双赢。',
        vi: 'Xin quý công ty thu xếp chu đáo việc sản xuất và bốc xếp, bảo đảm hàng hóa đồng nhất với mẫu và giao đúng hạn. Rất mong hai bên duy trì hợp tác, cùng thắng lợi.',
      },
      { zh: '越南XX公司采购经理：李明', vi: 'Trưởng phòng Thu mua Công ty XX Việt Nam: Lý Minh', align: 'right' },
      { zh: '2026年10月26日', vi: 'Ngày 26 tháng 10 năm 2026', align: 'right' },
    ],
    viHint:
      'Dàn ý thư đặt hàng ≥200 chữ: Cảm ơn đã nhận báo giá & mẫu → quyết định đặt hàng → liệt kê 4 điều khoản (Chi tiết hàng 500 chiếc 150.000 USD, Giá & L/C trả ngay, Đóng gói chống ẩm/sốc, Giao đường biển trước 30/11/2026) → đảm bảo đúng mẫu đúng hạn & ký tên.',
    minChars: 200,
    checklist: ['报价单及样品收悉，谨致谢忱', '经审慎评估，决定订购、烦请办理', '条列4项：商品明细/价格付款/包装要求/装运交货', '确保商品与样品一致、如期交货', '共创双赢+落款日期'],
  },

  // ==================== BÀI 6 ====================
  {
    id: 'w2-essay-l6-p',
    lesson: 6,
    lessonTitle: 'Bài 6 · 第六课：延迟付款说明函',
    type: 'paragraph',
    sourceRef: 'Ôn cuối Bài 6 · Câu 1',
    prompt: '请以“电子产品订单付款延期拒绝”为题，写一段拒绝某公司延期支付要求的内容。要求：80 至 100 字左右，使用书信体。',
    promptVi:
      'Hãy lấy chủ đề "Từ chối gia hạn thanh toán đơn hàng sản phẩm điện tử", viết một đoạn nội dung từ chối yêu cầu hoãn thanh toán của một công ty (80–100 chữ, thể thư tín).',
    sampleAnswer:
      '　　尊敬的客户：贵方电子产品延迟付款说明函已收悉。我方虽理解贵司目前困难，但鉴于我司近期财务形势颇为严峻，急需资金周转，故此无法接受贵方延期支付要求。烦请据合同规定按期结清剩余货款，敬请谅解！此致敬礼！',
    sampleLines: [
      {
        zh: '　　尊敬的客户：贵方电子产品延迟付款说明函已收悉。',
        vi: 'Kính gửi Quý khách hàng: Chúng tôi đã nhận được thư giải trình xin gia hạn thanh toán lô sản phẩm điện tử của quý vị.',
      },
      {
        zh: '我方虽理解贵司目前困难，但鉴于我司近期财务形势颇为严峻，急需资金周转，故此无法接受贵方延期支付要求。',
        vi: 'Tuy phía chúng tôi thông cảm với khó khăn hiện tại của quý công ty, nhưng xét tình hình tài chính gần đây của chúng tôi cũng khá căng thẳng, đang rất cần vốn xoay vòng, nên không thể chấp nhận yêu cầu hoãn thanh toán của quý vị.',
      },
      {
        zh: '烦请据合同规定按期结清剩余货款，敬请谅解！此致敬礼！',
        vi: 'Kính phiền quý công ty tất toán phần tiền hàng còn lại đúng hạn theo quy định hợp đồng, rất mong được thông cảm! Trân trọng kính chào!',
      },
    ],
    viHint:
      'Dàn ý 80–100 chữ: Đã nhận thư xin hoãn → thông cảm khó khăn nhưng tình hình tài chính bên mình rất căng thẳng, cần vốn xoay vòng → không thể chấp nhận → đề nghị thanh toán đúng hợp đồng.',
    minChars: 80,
    maxChars: 100,
    checklist: ['来函收悉', '表示理解对方困难', '鉴于我司财务形势颇为严峻/急需周转', '无法接受延期要求', '据合同规定按期结清剩余货款'],
  },
  {
    id: 'w2-essay-l6-l',
    lesson: 6,
    lessonTitle: 'Bài 6 · 第六课：延迟付款说明函',
    type: 'letter',
    sourceRef: 'Ôn cuối Bài 6 · Câu 2',
    prompt:
      '假设你是 XX 箱包贸易有限公司的业务经理订购了一批高档手提包，货物已运到，按照合同规定，货物到达后 7 天内应结清剩余货款。但因某些原因，贵公司无法按时履行付款。请写一份延期付款的申请信。要求：200 字以上。使用书信体。',
    promptVi:
      'Giả sử bạn là Trưởng phòng Kinh doanh của Công ty TNHH Thương mại Túi Xách XX đã đặt một lô túi xách cao cấp, hàng đã giao tới nơi và theo hợp đồng phải thanh toán nốt số tiền còn lại trong vòng 7 ngày. Nhưng vì một số nguyên nhân, công ty bạn không thể thanh toán đúng hạn. Hãy viết một bức thư xin gia hạn thanh toán (≥200 chữ, thể thư tín).',
    sampleAnswer: `尊敬的供应商领导：
　　您好！
　　我方所订第875号订单高档手提包已于日前顺利运抵。由于贵司安排周密、操作得当，货物完好无损，我方深表满意，谨致谢意。
　　据合同规定，货到后7天内应结清剩余货款。然而，日前我方第8号仓库突发火警，部分设施受损，业务暂时停滞。目前，我方正采取补救措施恢复运作，但营运资金暂用于善后处理，财务状况颇为严峻。
　　为此，我方特此致函，恳请贵方同意将付款日期延至2026年11月15日前，届时我方将通过电汇（T/T）结清剩余货款。自合作以来，我方始终恪守信用，按时履约。此次实属突发状况，敬请理解与支持。
　　如蒙俯允，我方将不胜感激，亦有信心继续保持合作关系。
　　敬请赐复！
　　此致
敬礼
XX箱包贸易有限公司
2026年10月26日`,
    sampleLines: [
      { zh: '尊敬的供应商领导：', vi: 'Kính gửi Ban lãnh đạo Quý nhà cung cấp,' },
      { zh: '　　您好！', vi: 'Xin chào quý vị!' },
      {
        zh: '　　我方所订第875号订单高档手提包已于日前顺利运抵。由于贵司安排周密、操作得当，货物完好无损，我方深表满意，谨致谢意。',
        vi: 'Lô túi xách cao cấp thuộc đơn hàng số 875 do chúng tôi đặt đã cập bến thuận lợi những ngày gần đây. Nhờ quý công ty thu xếp chu đáo và thao tác chuẩn xác, hàng hóa nguyên vẹn không hư hại, phía chúng tôi hết sức hài lòng và xin trân trọng cảm ơn.',
      },
      {
        zh: '　　据合同规定，货到后7天内应结清剩余货款。然而，日前我方第8号仓库突发火警，部分设施受损，业务暂时停滞。目前，我方正采取补救措施恢复运作，但营运资金暂用于善后处理，财务状况颇为严峻。',
        vi: 'Theo quy định hợp đồng, trong vòng 7 ngày sau khi hàng đến phải thanh toán nốt số tiền còn lại. Tuy nhiên, vừa qua kho số 8 của chúng tôi bất ngờ xảy ra hỏa hoạn, một phần cơ sở vật chất bị hư hại khiến hoạt động kinh doanh tạm thời đình trệ. Hiện tại chúng tôi đang triển khai các biện pháp khắc phục để khôi phục vận hành, song nguồn vốn lưu động tạm thời dồn cho việc xử lý hậu quả nên tình hình tài chính khá căng thẳng.',
      },
      {
        zh: '　　为此，我方特此致函，恳请贵方同意将付款日期延至2026年11月15日前，届时我方将通过电汇（T/T）结清剩余货款。自合作以来，我方始终恪守信用，按时履约。此次实属突发状况，敬请理解与支持。',
        vi: 'Vì vậy, chúng tôi xin gửi thư này khẩn thiết mong quý vị đồng ý gia hạn ngày thanh toán sang trước ngày 15/11/2026; đến hạn chúng tôi sẽ tất toán phần tiền hàng còn lại qua điện chuyển tiền (T/T). Kể từ khi hợp tác đến nay, phía chúng tôi luôn giữ chữ tín và thực hiện hợp đồng đúng hạn. Lần này thực sự là sự cố bất ngờ, kính mong quý vị thấu hiểu và hỗ trợ.',
      },
      {
        zh: '　　如蒙俯允，我方将不胜感激，亦有信心继续保持合作关系。',
        vi: 'Nếu được quý vị chấp thuận, chúng tôi vô cùng biết ơn và tin tưởng sẽ tiếp tục duy trì tốt đẹp mối quan hệ hợp tác.',
      },
      { zh: '　　敬请赐复！', vi: 'Kính mong nhận được phúc đáp!' },
      { zh: '　　此致', vi: 'Nay kính,' },
      { zh: '敬礼', vi: 'Trân trọng kính chào' },
      { zh: 'XX箱包贸易有限公司', vi: 'Công ty TNHH Thương mại Túi Xách XX', align: 'right' },
      { zh: '2026年10月26日', vi: 'Ngày 26 tháng 10 năm 2026', align: 'right' },
    ],
    viHint:
      'Dàn ý xin gia hạn ≥200 chữ: Xác nhận hàng đơn 875 đến an toàn & cảm ơn → trích hợp đồng 7 ngày, nêu hỏa hoạn kho số 8 & tài chính căng thẳng → xin lùi tới 15/11/2026 trả T/T, nhấn mạnh uy tín trước nay → “如蒙俯允，不胜感激” → 此致 / 敬礼 & ký tên.',
    minChars: 200,
    checklist: ['已运抵、安排周密、深表满意', '据合同规定……然而突发火警', '财务状况颇为严峻', '为此恳请延至具体日期+电汇结清', '恪守信用+如蒙俯允，不胜感激+落款'],
  },

  // ==================== BÀI 7 ====================
  {
    id: 'w2-essay-l7-p',
    lesson: 7,
    lessonTitle: 'Bài 7 · 第七课：催开信用证函',
    type: 'paragraph',
    sourceRef: 'Ôn cuối Bài 7 · Câu 1',
    prompt: '请以“提前开证的原因”为题，写一段向合作公司解释你方为何要求提前开立信用证，以便顺利安排生产和装运。要求：80 至 100 字左右，使用书信体。',
    promptVi:
      'Hãy lấy chủ đề "Lý do mở L/C sớm", viết một đoạn giải thích cho công ty đối tác vì sao phía bạn đề nghị mở tín dụng thư sớm hơn để thuận lợi thu xếp sản xuất và bốc hàng (80–100 chữ, thể thư tín).',
    sampleAnswer:
      '　　尊敬的客户：贵方来函已悉。鉴于近期国际船期极度紧张，且原材料供应周期延长，为确保本批货物顺利生产并赶上下月初早班货轮，我方恳请贵方将开立信用证日期提前一周，便于我方及时安排生产与装运。盼复！顺颂商祺！',
    sampleLines: [
      {
        zh: '　　尊敬的客户：贵方来函已悉。',
        vi: 'Kính gửi Quý khách hàng: Thư của quý vị chúng tôi đã nhận được.',
      },
      {
        zh: '鉴于近期国际船期极度紧张，且原材料供应周期延长，为确保本批货物顺利生产并赶上下月初早班货轮，我方恳请贵方将开立信用证日期提前一周，便于我方及时安排生产与装运。',
        vi: 'Xét thấy gần đây lịch tàu quốc tế vô cùng căng thẳng và chu kỳ cung ứng nguyên vật liệu kéo dài, để bảo đảm lô hàng này được sản xuất thuận lợi và kịp chuyến tàu sớm đầu tháng tới, phía chúng tôi khẩn thiết đề nghị quý vị đẩy ngày mở L/C sớm hơn một tuần, thuận tiện cho chúng tôi kịp thời thu xếp sản xuất và bốc hàng.',
      },
      {
        zh: '盼复！顺颂商祺！',
        vi: 'Mong hồi âm! Kính chúc thương mại thịnh vượng!',
      },
    ],
    viHint:
      'Dàn ý 80–100 chữ: Đã nhận thư → lý do (lịch tàu quốc tế căng thẳng + chu kỳ nguyên liệu dài) → mục đích (kịp sản xuất & chuyến tàu đầu tháng sau) → đề nghị mở L/C sớm 1 tuần → 盼复！顺颂商祺！',
    minChars: 80,
    maxChars: 100,
    checklist: ['来函已悉', '船期紧张且原材料周期延长', '赶上下月初货轮', '恳请提前一周开证', '便于我方安排生产与装运+顺颂商祺'],
  },
  {
    id: 'w2-essay-l7-l',
    lesson: 7,
    lessonTitle: 'Bài 7 · 第七课：催开信用证函',
    type: 'letter',
    sourceRef: 'Ôn cuối Bài 7 · Câu 2',
    prompt:
      '假设你是 XXX 公司销售部经理阮文强，你公司与中国 XXX 贸易公司签订了一批货物的出口合同。但由于客户逾期未开具信用证，你公司已经多次书面催促，至今仍未收到对方任何回音。请你代阮文强经理给 XXX 贸易公司写一封正式的催款函，明确告知对方如再不迅速付款（或开立信用证），你公司将取消合同并依法提出索赔。要求：200 字以上。使用书信体。',
    promptVi:
      'Giả sử bạn là Nguyễn Văn Cường, Trưởng phòng Kinh doanh Công ty XXX, công ty bạn đã ký hợp đồng xuất khẩu một lô hàng với Công ty Thương mại XXX Trung Quốc. Nhưng do khách hàng quá hạn chưa mở L/C, công ty bạn đã nhiều lần gửi văn bản thúc giục mà vẫn chưa nhận được hồi âm. Hãy thay mặt Trưởng phòng Nguyễn Văn Cường viết một bức thư đòi thanh toán / giục mở L/C chính thức, thông báo rõ nếu không sớm mở L/C sẽ hủy hợp đồng và khiếu nại đòi bồi thường theo pháp luật (≥200 chữ, thể thư tín).',
    sampleAnswer: `尊敬的中国XXX贸易公司领导：
　　您好！
　　谨此致函，关于我司（XXX公司）与贵司签订的出口合同事宜。目前我方已按合同完成货物备妥，但由于贵方开证严重延误，以致我方库存积压且资金周转面临困难。
　　自逾期以来，我司多次书面催促，然至今未收到回音。鉴于合同规定装运期已迫在眉睫，特此最后一次正式函告：烦请贵方于接函后3个工作日内迅速办理付款并开立信用证，便于我方及时发货。
　　如贵方逾期仍未履行开证义务，我方将被迫单方面取消该出口合同，并将依法就由此造成的仓储及经济损失提出索赔。我方始终珍视与贵方的合作关系，相信唯有双方的共同努力，方能解决当前问题。
　　顺颂
商祺！
XXX公司销售部经理：阮文强
2026年10月26日`,
    sampleLines: [
      { zh: '尊敬的中国XXX贸易公司领导：', vi: 'Kính gửi Ban lãnh đạo Công ty Thương mại XXX Trung Quốc,' },
      { zh: '　　您好！', vi: 'Xin chào quý vị!' },
      {
        zh: '　　谨此致函，关于我司（XXX公司）与贵司签订的出口合同事宜。目前我方已按合同完成货物备妥，但由于贵方开证严重延误，以致我方库存积压且资金周转面临困难。',
        vi: 'Xin gửi thư này liên quan đến hợp đồng xuất khẩu đã ký giữa công ty chúng tôi (Công ty XXX) và quý công ty. Hiện phía chúng tôi đã chuẩn bị xong toàn bộ hàng hóa theo hợp đồng, nhưng do phía quý vị chậm mở L/C nghiêm trọng dẫn đến hàng tồn kho ứ đọng và vòng quay vốn của chúng tôi gặp khó khăn.',
      },
      {
        zh: '　　自逾期以来，我司多次书面催促，然至今未收到回音。鉴于合同规定装运期已迫在眉睫，特此最后一次正式函告：烦请贵方于接函后3个工作日内迅速办理付款并开立信用证，便于我方及时发货。',
        vi: 'Kể từ khi quá hạn đến nay, công ty chúng tôi đã nhiều lần thúc giục bằng văn bản nhưng đến giờ vẫn chưa nhận được hồi âm. Xét thấy thời hạn giao hàng quy định trong hợp đồng đã hết sức cận kề, nay chúng tôi xin chính thức thông báo lần cuối: kính đề nghị quý vị trong vòng 3 ngày làm việc kể từ khi nhận thư hãy khẩn trương làm thủ tục thanh toán và mở L/C để thuận tiện cho chúng tôi kịp thời xuất hàng.',
      },
      {
        zh: '　　如贵方逾期仍未履行开证义务，我方将被迫单方面取消该出口合同，并将依法就由此造成的仓储及经济损失提出索赔。我方始终珍视与贵方的合作关系，相信唯有双方的共同努力，方能解决当前问题。',
        vi: 'Nếu quá hạn nêu trên mà quý vị vẫn chưa thực hiện nghĩa vụ mở L/C, phía chúng tôi buộc phải đơn phương hủy bỏ hợp đồng xuất khẩu này và sẽ căn cứ pháp luật đòi bồi thường các tổn thất lưu kho cũng như thiệt hại kinh tế phát sinh. Phía chúng tôi luôn trân trọng mối quan hệ hợp tác với quý vị và tin rằng chỉ có sự nỗ lực chung của cả hai bên mới giải quyết được vấn đề hiện nay.',
      },
      { zh: '　　顺颂', vi: 'Kính chúc' },
      { zh: '商祺！', vi: 'Thương mại hưng thịnh!' },
      { zh: 'XXX公司销售部经理：阮文强', vi: 'Trưởng phòng Kinh doanh Công ty XXX: Nguyễn Văn Cường', align: 'right' },
      { zh: '2026年10月26日', vi: 'Ngày 26 tháng 10 năm 2026', align: 'right' },
    ],
    viHint:
      'Dàn ý giục mở L/C ≥200 chữ: Nêu hợp đồng & hàng đã sẵn sàng, đối tác chậm mở L/C gây tồn kho/khó khăn vốn → đã nhắc nhiều lần chưa hồi âm, hạn 3 ngày làm việc phải mở L/C → quá hạn sẽ đơn phương hủy hợp đồng & đòi bồi thường theo luật, vẫn trân trọng hợp tác → 顺颂 / 商祺 & ký tên.',
    minChars: 200,
    checklist: ['货物已备妥、开证延误以致库存积压', '多次催促未收到回音', '限定3个工作日内开证，便于发货', '逾期将单方面取消合同并依法索赔', '珍视合作+唯有共同努力方能解决+顺颂/商祺+落款'],
  },

  // ==================== BÀI 8 ====================
  {
    id: 'w2-essay-l8-p',
    lesson: 8,
    lessonTitle: 'Bài 8 · 第八课：装运',
    type: 'paragraph',
    sourceRef: 'Ôn cuối Bài 8 · Câu 1',
    prompt:
      '请以“交易货物装运条件说明”为题，写一段文字，告知卖方买方已开出信用证，同时简要说明本次交易货物的装运要求（如装运时间、运输方式、包装要求等）。要求：80 至 100 字左右，使用书信体。',
    promptVi:
      'Hãy lấy chủ đề "Thuyết minh điều kiện bốc xếp hàng giao dịch", viết một đoạn thông báo cho bên bán biết bên mua đã mở L/C, đồng thời nêu tóm tắt các yêu cầu vận chuyển (thời gian giao hàng, phương thức vận tải, yêu cầu đóng gói...) (80–100 chữ, thể thư tín).',
    sampleAnswer:
      '　　尊敬的卖方负责人：我方第188号不可撤销信用证已于今日正式开出。收到后，请于11月15日前以海运方式将货物运抵胡志明港。装运时，请采用防潮防震标准包装，并按发票金额110%投保海上运输一切险。盼早日收到装运通知！',
    sampleLines: [
      {
        zh: '　　尊敬的卖方负责人：我方第188号不可撤销信用证已于今日正式开出。',
        vi: 'Kính gửi Người phụ trách bên bán: Tín dụng thư không hủy ngang số 188 của chúng tôi đã chính thức được mở vào hôm nay.',
      },
      {
        zh: '收到后，请于11月15日前以海运方式将货物运抵胡志明港。',
        vi: 'Sau khi nhận được, xin vận chuyển hàng bằng đường biển đến cảng Hồ Chí Minh trước ngày 15/11.',
      },
      {
        zh: '装运时，请采用防潮防震标准包装，并按发票金额110%投保海上运输一切险。',
        vi: 'Khi bốc xếp hàng, xin sử dụng bao bì tiêu chuẩn chống ẩm chống sốc và mua bảo hiểm mọi rủi ro vận chuyển đường biển theo mức 110% giá trị hóa đơn.',
      },
      {
        zh: '盼早日收到装运通知！',
        vi: 'Mong sớm nhận được thông báo giao hàng!',
      },
    ],
    viHint:
      'Dàn ý 80–100 chữ: Thông báo hôm nay đã mở L/C không hủy ngang số 188 → giao đường biển tới cảng HCM trước 15/11 → bao bì chống ẩm chống sốc & mua bảo hiểm mọi rủi ro 110% hóa đơn → mong sớm nhận thông báo giao hàng.',
    minChars: 80,
    maxChars: 100,
    checklist: ['已正式开出第188号不可撤销信用证', '装运期限与海运目的港', '防潮防震标准包装', '按发票金额110%投保一切险', '盼早日收到装运通知'],
  },
  {
    id: 'w2-essay-l8-l',
    lesson: 8,
    lessonTitle: 'Bài 8 · 第八课：装运',
    type: 'letter',
    sourceRef: 'Ôn cuối Bài 8 · Câu 2',
    prompt:
      '假设你是越南 XXX 进出口公司的出口部经理李明，按照与上海 xx 贸易公司的协议，你方已将一批手工艺品于 20xx 年 5 月 9 日装上了“xxx 号”轮船，并且已按照合同要求代为妥善包装并办理了相关保险手续。请代李明经理向上海贸易公司写一份“装运通知”。要求：200 字以上。使用书信体。',
    promptVi:
      'Giả sử bạn là Lý Minh, Trưởng phòng Xuất khẩu Công ty XNK XXX Việt Nam. Theo thỏa thuận với Công ty Thương mại XX Thượng Hải, phía bạn đã xếp xong một lô hàng thủ công mỹ nghệ lên tàu "Số XXX" vào ngày 09/05/20XX, đồng thời đã đóng gói chu đáo và làm thủ tục bảo hiểm liên quan theo hợp đồng. Hãy thay mặt Trưởng phòng Lý Minh viết một "Thông báo giao hàng" (≥200 chữ, thể thư tín).',
    sampleAnswer: `尊敬的上海XX贸易公司：
　　您好！
　　贵司信用证及装运指示均已收悉，谨致谢忱。感谢贵方及时开证并给予明确装船安排，使我方得以顺利推进发运工作。
　　兹欣然通知贵方，我司已按协议及信用证规定，将贵方订购的一批手工艺品装运完毕。装运详情如下：
　　1. 承运船名：“XXX号”货轮；
　　2. 装运日期航线：货物已于20XX年5月9日装船，自越南胡志明港开往上海港；
　　3. 包装与保险：货物均已按合同妥善包装，具防潮防震性能，并已按发票金额110%办理海上运输一切险。
　　现随函附上全套装运单据副本（含商业发票、装箱单、海运提单及保险单），以便贵方做好清关提货准备。
　　祝货物平安顺抵，期待收货后及时来函告知。
越南XXX进出口公司出口部经理：李明
2026年10月26日`,
    sampleLines: [
      { zh: '尊敬的上海XX贸易公司：', vi: 'Kính gửi Công ty Thương mại XX Thượng Hải,' },
      { zh: '　　您好！', vi: 'Xin chào quý công ty!' },
      {
        zh: '　　贵司信用证及装运指示均已收悉，谨致谢忱。感谢贵方及时开证并给予明确装船安排，使我方得以顺利推进发运工作。',
        vi: 'Chúng tôi đã nhận được L/C và chỉ thị bốc xếp hàng của quý công ty, xin trân trọng cảm ơn. Cảm ơn quý vị đã mở L/C kịp thời và đưa ra sắp xếp bốc tàu rõ ràng, giúp phía chúng tôi triển khai thuận lợi công tác xuất hàng.',
      },
      {
        zh: '　　兹欣然通知贵方，我司已按协议及信用证规定，将贵方订购的一批手工艺品装运完毕。装运详情如下：',
        vi: 'Nay xin vui mừng thông báo tới quý công ty: theo thỏa thuận và quy định của L/C, chúng tôi đã hoàn tất bốc xếp lô hàng thủ công mỹ nghệ do quý vị đặt mua. Chi tiết giao hàng như sau:',
      },
      { zh: '　　1. 承运船名：“XXX号”货轮；', vi: '1. Tên tàu chuyên chở: Tàu hàng "Số XXX";' },
      {
        zh: '　　2. 装运日期航线：货物已于20XX年5月9日装船，自越南胡志明港开往上海港；',
        vi: '2. Ngày bốc tàu và tuyến đường: Hàng đã xếp lên tàu ngày 09/05/20XX, khởi hành từ cảng Hồ Chí Minh (Việt Nam) đi cảng Thượng Hải;',
      },
      {
        zh: '　　3. 包装与保险：货物均已按合同妥善包装，具防潮防震性能，并已按发票金额110%办理海上运输一切险。',
        vi: '3. Đóng gói và bảo hiểm: Hàng hóa đều đã được đóng gói chu đáo theo hợp đồng, có tính năng chống ẩm chống sốc, và đã mua bảo hiểm mọi rủi ro vận chuyển đường biển theo mức 110% giá trị hóa đơn.',
      },
      {
        zh: '　　现随函附上全套装运单据副本（含商业发票、装箱单、海运提单及保险单），以便贵方做好清关提货准备。',
        vi: 'Nay xin đính kèm theo thư toàn bộ bản sao bộ chứng từ giao hàng (gồm hóa đơn thương mại, phiếu đóng gói, vận đơn đường biển và đơn bảo hiểm) để quý công ty thuận tiện chuẩn bị thủ tục thông quan nhận hàng.',
      },
      {
        zh: '　　祝货物平安顺抵，期待收货后及时来函告知。',
        vi: 'Chúc lô hàng cập bến bình an thuận lợi, rất mong quý vị kịp thời gửi thư thông báo sau khi nhận được hàng.',
      },
      { zh: '越南XXX进出口公司出口部经理：李明', vi: 'Trưởng phòng Xuất khẩu Công ty XNK XXX Việt Nam: Lý Minh', align: 'right' },
      { zh: '2026年10月26日', vi: 'Ngày 26 tháng 10 năm 2026', align: 'right' },
    ],
    viHint:
      'Dàn ý Thông báo giao hàng ≥200 chữ: Cảm ơn đã nhận L/C & chỉ thị xếp hàng → thông báo đã xếp xong hàng thủ công mỹ nghệ → 3 mục (tên tàu, ngày 9/5 & tuyến HCM→Thượng Hải, bao bì & bảo hiểm 110%) → đính kèm bản sao bộ chứng từ → chúc hàng đến an toàn & ký tên.',
    minChars: 200,
    checklist: ['信用证及装运指示收悉', '兹欣然通知装运完毕', '条列：承运船名 / 装运日期航线（开往） / 包装与保险', '随函附上全套装运单据副本', '祝平安顺抵、收货后来函告知+落款'],
  },
];
