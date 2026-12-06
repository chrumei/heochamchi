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
    sampleAnswer:
      '　　我们从网上搜索得知贵公司专营各类儿童玩具。我方正寻找一家可靠的供应商作为长期合作伙伴。特此致函，询问贵司益智儿童玩具的规格参数、包装方式、最低起订量及CIF最优报价，并请寄送标明价格的样品。烦请速复！',
    viHint:
      'Đề bài: Viết đoạn nội dung chính thư hỏi hàng về chủ đề "Đồ chơi trẻ em" (80–100 chữ, thể thư tín). Gồm: nguồn thông tin (tìm trên mạng) → tìm đối tác lâu dài → hỏi quy cách, đóng gói, MOQ, giá CIF tốt nhất & gửi mẫu ghi rõ giá.',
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
　　此致敬礼！
越南某贸易有限公司采购部业务员陈明
电话：0084-09087702XX
邮箱：XXX@163.com
2026年10月26日`,
    viHint:
      'Đề bài: Viết thư hỏi hàng chính thức (≥200 chữ, thể thư tín) cho Công ty Điện tử Á Châu Khoa Sáng về thiết bị nhà thông minh (đèn thông minh, bộ điều nhiệt). Nêu rõ: xưng hô, nguồn tin, giới thiệu công ty, 5 điều kiện báo giá, gửi mẫu, cam kết đặt lớn nếu hợp lý, kính chào & ký tên.',
    minChars: 200,
    checklist: ['称呼与问候', '市场调研信息来源与我方简介', '条列5项报盘条件（规格/CIF/结算/交货期/MOQ）', '请求寄送标明价格的样品', '合作意向与此致敬礼、落款'],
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
    sampleAnswer:
      '　　尊敬的领导：我们从《国际商报》获悉贵司是中国茶叶领先出口商。仔细阅读贵司目录后，我方对菊花枸杞茶和红茶颇感兴趣。特此致函，询问上述产品的规格、包装方式、交货周期、最低起订量及CIF最优报价。盼早日赐复！此致敬礼！',
    viHint:
      'Đề bài: Viết đoạn thư hỏi hàng về trà (80–100 chữ, thể thư tín), gồm: nguồn thông tin (báo Quốc tế Thương báo), bày tỏ hứng thú với mặt hàng cụ thể, hỏi điều kiện giao dịch.',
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
    sampleAnswer: `尊敬的中国健康食品进出口公司：
　　您好！
　　贵司近日来函已悉，感谢对我司主打产品“有机冷压亚麻籽油”的关注与询盘。
　　兹报实盘如下：本报价以11月10日前贵方复到为有效。我司供应的“有机冷压亚麻籽油”已获欧盟有机认证，品质卓越，规格500ml/瓶（每箱12瓶），起订量500箱，CIF上海港价每箱60美元整，采用不可撤销即期信用证付款，收证后15天内装运。
　　近日因有机亚麻籽产量趋紧，然市场需求旺盛，故价格将呈上涨趋势。若贵方满意，敬请尽早回复，以便及时安排供应。
　　此外，我司还出口多种有机健康食品，随函附上目录及报价单供参考。如有兴趣，请随时联系，我方定然竭诚提供优质服务。
　　敬候佳音！
　　此致敬礼。
越南绿源有机食品有限公司
2026年10月26日`,
    viHint:
      'Đề bài: Viết thư báo giá chính thức (≥200 chữ) cho sản phẩm "Dầu hạt lanh ép lạnh hữu cơ" (500ml/chai, đạt chuẩn hữu cơ EU). Gồm: cảm ơn thư hỏi giá, báo thực bàn (thời hạn hiệu lực, quy cách, MOQ, giá CIF, L/C, thời gian giao), thúc giục khéo (sản lượng khan hiếm), giới thiệu thêm SP khác, kết & ký tên.',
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
    sampleAnswer:
      '　　尊敬的客户：贵方第305号订单收悉。我方确认将于11月15日前以海运方式将货物准时运抵胡志明港，所有产品须采用防潮防震包装。所有装运及付款流程按双方约定执行，烦请贵方于发货前以电汇付清余款，为荷。此致敬礼！',
    viHint:
      'Đề bài: Viết đoạn xác nhận tình hình vận chuyển và thanh toán (80–100 chữ, thể thư tín). Gồm: xác nhận nhận đơn số 305, ngày giao, đường biển, cảng đến, bao bì, thực hiện theo thỏa thuận & thanh toán T/T trước khi giao.',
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
    sampleAnswer: `尊敬的XX电子有限公司销售部经理：
　　您好！感谢贵方对我方询盘及时处理。贵方报盘（FOB上海价135美元/台，确认后75天发货，L/C 45天或T/T 30%预付款）我方已收悉。
　　过往两次合作中，贵方产品款式与质量都很讲究，故障率仅0.3%，我方深感满意。至于本次价格与交货期，我方难以接受：
　　1. 价格方面：创捷科技同类产品质量与贵方相当，报价较其高5.2%；
　　2. 交货期方面：行业平均交货期60天，且越南清关需15天，75天发货将错过年末促销季。
　　兹提出还盘：FOB上海单价调为128美元/台，交货期缩至确认后55天内，付款采用T/T 30%预付款。
　　鉴于长期合作，如接受还盘，我方将立即确认订单，总额不低于5万美元，相信对贵方亦是好商机。
　　盼复。
　　此致敬礼！
越南XX贸易有限公司`,
    viHint:
      'Đề bài: Viết thư hoàn giá (trả giá) ≥200 chữ dựa trên dữ liệu báo giá FOB Thượng Hải 135 USD, giao 75 ngày, so sánh với Sáng Tiệp cao hơn 5.2% và thông quan VN mất 15 ngày sẽ lỡ mùa khuyến mãi cuối năm, nhưng khen chất lượng cũ tốt (tỷ lệ lỗi 0.3%).',
    minChars: 200,
    checklist: ['感谢及时处理并确认原报盘', '先肯定过往品质（从……到……都很讲究）', '分条说明不接受理由（价格高5.2%、75天错过促销季）', '明确还盘条件（128美元、55天内、T/T 30%）', '订单总额不低于5万美元吸引对方+盼复落款'],
  },

  // ==================== BÀI 5 ====================
  {
    id: 'w2-essay-l5-p',
    lesson: 5,
    lessonTitle: 'Bài 5 · 第五课：订购函',
    type: 'paragraph',
    sourceRef: 'Ôn cuối Bài 5 · Câu 1',
    prompt: '请以“黄豆”为题，写一段关于报价和付款方式的说明。要求：80 至 100 字左右，使用书信体。',
    sampleAnswer:
      '　　尊敬的客户：兹就贵方询盘的优质黄豆报实盘如下：起订量100公吨，CIF胡志明港价每公吨800美元整，采用不可撤销即期信用证付款。因近日黄豆产量趋紧而市场需求旺盛，故本报价以11月5日前贵方复到为有效。此致敬礼！',
    viHint:
      'Đề bài: Viết đoạn giải thích về báo giá và phương thức thanh toán cho mặt hàng "Đậu tương" (80–100 chữ, thể thư tín).',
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
    viHint:
      'Đề bài: Thay mặt trưởng phòng thu mua Lý Minh viết thư đặt hàng (≥200 chữ) đặt mua smartphone từ Công ty XNK Điện tử XX Trung Quốc. Đủ 4 mục: chi tiết SP, giá & thanh toán, yêu cầu bao bì, vận chuyển & giao hàng.',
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
    sampleAnswer:
      '　　尊敬的客户：贵方电子产品延迟付款说明函已收悉。我方虽理解贵司目前困难，但鉴于我司近期财务形势颇为严峻，急需资金周转，故此无法接受贵方延期支付要求。烦请据合同规定按期结清剩余货款，敬请谅解！此致敬礼！',
    viHint:
      'Đề bài: Viết đoạn từ chối yêu cầu gia hạn thanh toán đơn hàng đồ điện tử (80–100 chữ, thể thư tín). Nêu đã nhận thư, thông cảm khó khăn nhưng do tình hình tài chính công ty mình cũng rất căng thẳng nên không thể chấp nhận, đề nghị thanh toán đúng hợp đồng.',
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
    sampleAnswer: `尊敬的供应商领导：
　　您好！
　　我方所订第875号订单高档手提包已于日前顺利运抵。由于贵司安排周密、操作得当，货物完好无损，我方深表满意，谨致谢意。
　　据合同规定，货到后7天内应结清剩余货款。然而，日前我方第8号仓库突发火警，部分设施受损，业务暂时停滞。目前，我方正采取补救措施恢复运作，但营运资金暂用于善后处理，财务状况颇为严峻。
　　为此，我方特此致函，恳请贵方同意将付款日期延至2026年11月15日前，届时我方将通过电汇（T/T）结清剩余货款。自合作以来，我方始终恪守信用，按时履约。此次实属突发状况，敬请理解与支持。
　　如蒙俯允，我方将不胜感激，亦有信心继续保持合作关系。
　　敬请赐复！
　　此致敬礼
XX箱包贸易有限公司
2026年10月26日`,
    viHint:
      'Đề bài: Viết thư xin gia hạn thanh toán (≥200 chữ) cho lô túi xách cao cấp. Gồm: xác nhận hàng đến nguyên vẹn & cảm ơn, trích dẫn quy định hợp đồng 7 ngày, nêu lý do hỏa hoạn kho số 8 & tài chính căng thẳng, xin gia hạn tới ngày cụ thể bằng T/T, cam kết uy tín, "如蒙俯允，不胜感激".',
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
    sampleAnswer:
      '　　尊敬的客户：贵方来函已悉。鉴于近期国际船期极度紧张，且原材料供应周期延长，为确保本批货物顺利生产并赶上下月初早班货轮，我方恳请贵方将开立信用证日期提前一周，便于我方及时安排生产与装运。盼复！顺颂商祺！',
    viHint:
      'Đề bài: Viết đoạn giải thích lý do đề nghị đối tác mở L/C sớm hơn (80–100 chữ, thể thư tín) để kịp sản xuất và bốc hàng.',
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
      '假设你是 XXX 公司销售部经理阮文强，你公司与中国 XXX 贸易公司签订了一批货物的出口合同。但由于客户逾期未开具信用证，你公司已经多次书面催促，至今仍未收到对方任何回音。请你代王强经理给 XXX 贸易公司写一封正式的催款函，明确告知对方如再不迅速付款（或开立信用证），你公司将取消合同并依法提出索赔。要求：200 字以上。使用书信体。',
    sampleAnswer: `尊敬的中国XXX贸易公司领导：
　　您好！
　　谨此致函，关于我司（XXX公司）与贵司签订的出口合同事宜。目前我方已按合同完成货物备妥，但由于贵方开证严重延误，以致我方库存积压且资金周转面临困难。
　　自逾期以来，我司多次书面催促，然至今未收到回音。鉴于合同规定装运期已迫在眉睫，特此最后一次正式函告：烦请贵方于接函后3个工作日内迅速办理付款并开立信用证，便于我方及时发货。
　　如贵方逾期仍未履行开证义务，我方将被迫单方面取消该出口合同，并将依法就由此造成的仓储及经济损失提出索赔。我方始终珍视与贵方的合作关系，相信唯有双方的共同努力，方能解决当前问题。
　　顺颂商祺！
XXX公司销售部经理：阮文强
2026年10月26日`,
    viHint:
      'Đề bài: Viết thư giục mở L/C / đòi thanh toán chính thức (≥200 chữ). Nêu rõ hàng đã chuẩn bị xong, khách quá hạn nhiều lần chưa trả lời gây tồn kho & khó khăn vốn, yêu cầu trong 3 ngày làm việc phải mở L/C, nếu không sẽ hủy hợp đồng & đòi bồi thường, vẫn giữ thái độ trân trọng hợp tác.',
    minChars: 200,
    checklist: ['货物已备妥、开证延误以致库存积压', '多次催促未收到回音', '限定3个工作日内开证，便于发货', '逾期将单方面取消合同并依法索赔', '珍视合作+唯有共同努力方能解决+落款'],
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
    sampleAnswer:
      '　　尊敬的卖方负责人：我方第188号不可撤销信用证已于今日正式开出。收到后，请于11月15日前以海运方式将货物运抵胡志明港。装运时，请采用防潮防震标准包装，并按发票金额110%投保海上运输一切险。盼早日收到装运通知！',
    viHint:
      'Đề bài: Viết đoạn thông báo đã mở L/C và nêu yêu cầu vận chuyển (80–100 chữ, thể thư tín): số L/C, thời hạn giao hàng, đường biển, bao bì chống ẩm chống sốc, bảo hiểm 110%.',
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
    viHint:
      'Đề bài: Thay mặt trưởng phòng XK Lý Minh viết Thông báo giao hàng (装运通知, ≥200 chữ) cho Công ty Thương mại XX Thượng Hải. Đủ: cảm ơn L/C & chỉ thị xếp hàng, thông báo đã xếp xong hàng thủ công mỹ nghệ, 3 mục chi tiết (tên tàu, ngày & tuyến, đóng gói & bảo hiểm 110%), đính kèm bộ chứng từ bản sao, chúc hàng đến an toàn.',
    minChars: 200,
    checklist: ['信用证及装运指示收悉', '兹欣然通知装运完毕', '条列：承运船名 / 装运日期航线（开往） / 包装与保险', '随函附上全套装运单据副本', '祝平安顺抵、收货后来函告知+落款'],
  },
];
