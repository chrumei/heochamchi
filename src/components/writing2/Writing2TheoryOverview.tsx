import React, { useState } from 'react';
import { Layers, GitCompare, Sparkles } from 'lucide-react';
import { ChineseText } from '../ChineseText';
import { BilingualText } from '../../types/study';

interface LessonTheoryRow {
  lesson: number;
  title: BilingualText;
  scope: 'mc_only' | 'mc_and_essay';
  parties: BilingualText;
  purposeAndNature: BilingualText;
  structure: BilingualText;
  keyRules: BilingualText;
}

const OVERVIEW_ROWS: LessonTheoryRow[] = [
  {
    lesson: 1,
    title: { zh: '第1课：建立业务关系函', pinyin: '', vi: 'Bài 1: Thư thiết lập quan hệ KD' },
    scope: 'mc_only',
    parties: { zh: '卖方/买方 → 潜在客户', pinyin: '', vi: 'Bên gửi → Đối tác tiềm năng' },
    purposeAndNature: {
      zh: '开启商业合作的桥梁；尚无具体交易条件，重在展示实力与合作诚意。',
      pinyin: '',
      vi: 'Cầu nối mở đầu hợp tác; chưa có điều kiện giao dịch cụ thể, trọng tâm giới thiệu năng lực & thiện chí.',
    },
    structure: {
      zh: '1. 称呼 → 2. 自我介绍（名称/性质/主营/实力）→ 3. 写信目的（信息来源+合作方向）→ 4. 结语致敬 → 5. 落款',
      pinyin: '',
      vi: '1. Xưng hô → 2. Tự giới thiệu → 3. Mục đích & hướng hợp tác → 4. Kết thư → 5. Ký tên',
    },
    keyRules: {
      zh: '每段控制在4～5句；信息来源清晰；忌直接催促下单。',
      pinyin: '',
      vi: 'Mỗi đoạn 4–5 câu; nêu rõ nguồn thông tin; tránh thúc giục đặt hàng ngay.',
    },
  },
  {
    lesson: 2,
    title: { zh: '第2课：询盘函', pinyin: '', vi: 'Bài 2: Thư hỏi hàng (询盘)' },
    scope: 'mc_and_essay',
    parties: { zh: '买方 → 卖方', pinyin: '', vi: 'Bên mua → Bên bán' },
    purposeAndNature: {
      zh: '交易磋商第一步（询盘→发盘→还盘→接受）；不具法律约束力。',
      pinyin: '',
      vi: 'Bước 1 của đàm phán giao dịch; không có hiệu lực ràng buộc pháp lý.',
    },
    structure: {
      zh: '1. 主题与称呼 → 2. 信息来源 → 3. 询盘5要点（目录规格、FOB/CIF报价、付款、交货期、MOQ+寄样品）→ 4. 长期合作意向与礼节',
      pinyin: '',
      vi: '1. Tiêu đề & Xưng hô → 2. Nguồn tin → 3. Hỏi 5 điều kiện + xin mẫu ghi giá → 4. Thiện chí lâu dài',
    },
    keyRules: {
      zh: '必须条理清晰、具体问价；语气礼貌客气（如“请寄送标明价格的样品”）。',
      pinyin: '',
      vi: 'Hỏi cụ thể, rõ ràng; thái độ lịch sự.',
    },
  },
  {
    lesson: 3,
    title: { zh: '第3课：报盘函', pinyin: '', vi: 'Bài 3: Thư báo giá (报盘)' },
    scope: 'mc_and_essay',
    parties: { zh: '卖方 → 买方', pinyin: '', vi: 'Bên bán → Bên mua' },
    purposeAndNature: {
      zh: '卖方提出的具有法律效力的书面承诺（实盘在有效期内不可随意撤销）。',
      pinyin: '',
      vi: 'Cam kết bằng văn bản có hiệu lực pháp lý của bên bán (Thực bàn không thể tùy tiện hủy trong hạn).',
    },
    structure: {
      zh: '1. 感谢询盘 → 2. 兹报实盘（有效期、规格、MOQ、单价、付款、装运期）→ 3. 适当催促（供不应求/涨价趋势）→ 4. 附目录报价单与结语',
      pinyin: '',
      vi: '1. Cảm ơn hỏi hàng → 2. Báo thực bàn (hiệu lực + điều kiện) → 3. Thúc giục khéo → 4. Gửi kèm catalog & kết thư',
    },
    keyRules: {
      zh: '必须写明报盘有效期（以X日前复到为有效）；区分实盘与虚盘。',
      pinyin: '',
      vi: 'Bắt buộc ghi rõ thời hạn hiệu lực báo giá; phân biệt Thực bàn vs Hư bàn.',
    },
  },
  {
    lesson: 4,
    title: { zh: '第4课：还盘函', pinyin: '', vi: 'Bài 4: Thư hoàn giá (还盘)' },
    scope: 'mc_and_essay',
    parties: { zh: '买方 → 卖方', pinyin: '', vi: 'Bên mua → Bên bán' },
    purposeAndNature: {
      zh: '对原报盘条款提出修改（不仅谈价格，还包括交货期、付款方式等）；构成新要约，原报盘失效。',
      pinyin: '',
      vi: 'Đề xuất sửa điều kiện chào hàng (giá, giao hàng, thanh toán); làm báo giá cũ hết hiệu lực.',
    },
    structure: {
      zh: '1. 感谢原报价与样品 → 2. 先肯定品质优势，再客观说明不接受理由（对比同行高出X%）→ 3. 提出具体还盘条件 → 4. 以大订单总额吸引对方',
      pinyin: '',
      vi: '1. Cảm ơn báo giá → 2. Khen chất lượng trước + nêu lý do có số liệu → 3. Đề xuất mức mới → 4. Hứa đơn lớn',
    },
    keyRules: {
      zh: '策略：先扬后抑、有理有据（数据对比）、互利共赢，忌生硬否定。',
      pinyin: '',
      vi: 'Chiến lược: khen trước chê sau, có số liệu đối chiếu, tránh bác bỏ thô lỗ.',
    },
  },
  {
    lesson: 5,
    title: { zh: '第5课：订购函', pinyin: '', vi: 'Bài 5: Thư đặt hàng (订购)' },
    scope: 'mc_and_essay',
    parties: { zh: '买方 → 卖方', pinyin: '', vi: 'Bên mua → Bên bán' },
    purposeAndNature: {
      zh: '达成协议后买方提交的正式书面依据，用以锁定订单明细与履约标准。',
      pinyin: '',
      vi: 'Căn cứ văn bản chính thức bên mua gửi sau khi chốt thỏa thuận để thực hiện đơn hàng.',
    },
    structure: {
      zh: '1. 确认收到报价/样品并决定订购 → 2. 订单四大明细（品名型号数量单价总额、价格付款、包装要求、装运时间地点）→ 3. 订货条件 → 4. 礼貌结语',
      pinyin: '',
      vi: '1. Xác nhận đặt mua → 2. 4 mục chi tiết đơn hàng → 3. Điều kiện giao dịch → 4. Kết thư',
    },
    keyRules: {
      zh: '要求货物与样品一致；严格按约定执行，不得擅自更改或延误。',
      pinyin: '',
      vi: 'Hàng phải đúng như mẫu (与样品一致); thực hiện nghiêm thỏa thuận, không tự ý thay đổi.',
    },
  },
  {
    lesson: 6,
    title: { zh: '第6课：延迟付款说明函', pinyin: '', vi: 'Bài 6: Thư giải trình gia hạn TT' },
    scope: 'mc_and_essay',
    parties: { zh: '买方 → 卖方', pinyin: '', vi: 'Bên mua → Bên bán' },
    purposeAndNature: {
      zh: '买方因客观突发原因无法按期付款，主动致函解释并申请延期，以维护商业信用。',
      pinyin: '',
      vi: 'Bên mua chủ động giải trình lý do khách quan & xin gia hạn ngày thanh toán để giữ uy tín.',
    },
    structure: {
      zh: '1. 确认收货完好无损并致谢 → 2. 援引合同约定，说明突发客观原因（火灾/台风/财务周转）→ 3. 明确新付款日期与T/T方式 → 4. 强调一向恪守信用并致歉',
      pinyin: '',
      vi: '1. Xác nhận đã nhận đủ hàng → 2. Nêu hợp đồng & sự cố khách quan → 3. Chốt ngày mới & cách trả → 4. Cam kết uy tín',
    },
    keyRules: {
      zh: '态度必须诚恳委婉；新付款日期与方式必须具体明确，忌含糊拖延。',
      pinyin: '',
      vi: 'Thái độ chân thành khéo léo; ngày hẹn mới và hình thức T/T phải thật cụ thể.',
    },
  },
  {
    lesson: 7,
    title: { zh: '第7课：催开信用证函', pinyin: '', vi: 'Bài 7: Thư giục mở L/C' },
    scope: 'mc_and_essay',
    parties: { zh: '卖方 → 买方', pinyin: '', vi: 'Bên bán → Bên mua' },
    purposeAndNature: {
      zh: '买方逾期未开立L/C时，卖方催促开证以保障备货资金与按期装运。',
      pinyin: '',
      vi: 'Bên bán nhắc bên mua mở L/C đúng hạn để giải tỏa tồn kho, xoay vòng vốn và kịp lịch tàu.',
    },
    structure: {
      zh: '1. 列明合同号、订单号、货名数量及总金额 → 2. 说明货已备妥及逾期开证造成的库存与资金压力 → 3. 敦请于X日内开证（提示逾期责任）→ 4. 友好结语',
      pinyin: '',
      vi: '1. Nêu số HĐ & đơn hàng → 2. Hàng đã sẵn & áp lực kho/vốn → 3. Ấn định hạn chót mở L/C → 4. Kết thư hợp tác',
    },
    keyRules: {
      zh: '语气以友好协商为主，必要时委婉提示违约/索赔责任；给明截止日期。',
      pinyin: '',
      vi: 'Giọng điệu ưu tiên thương lượng, nhắc khéo trách nhiệm nếu quá hạn; nêu rõ deadline.',
    },
  },
  {
    lesson: 8,
    title: { zh: '第8课：装运', pinyin: '', vi: 'Bài 8: Vận chuyển & Giao hàng' },
    scope: 'mc_and_essay',
    parties: { zh: '双向：装运指示(买→卖) / 装运通知(卖→买)', pinyin: '', vi: 'Hai chiều: Chỉ thị (Mua→Bán) / Thông báo (Bán→Mua)' },
    purposeAndNature: {
      zh: '确保货物安全、按时出运并及时通知买方办理接货、投保与清关。',
      pinyin: '',
      vi: 'Đảm bảo hàng lên tàu đúng quy cách và thông báo kịp thời để bên mua làm thủ tục nhận hàng.',
    },
    structure: {
      zh: '【装运指示】开证后告知L/C号、船名航线、包装与110%一切险；【装运通知】装船后3天内发出：船名/日期/航线 + 随附全套单据副本。',
      pinyin: '',
      vi: '[Chỉ thị] Báo L/C, tàu, đóng gói, BH 110%; [Thông báo] Gửi trong 3 ngày sau xếp hàng + đính kèm chứng từ.',
    },
    keyRules: {
      zh: '卖方必须在装船后3天内发出装运通知；区分买方“指示”与卖方“通知”。',
      pinyin: '',
      vi: 'Bên bán phải gửi Thông báo giao hàng trong vòng 3 ngày sau khi xếp hàng lên tàu.',
    },
  },
  {
    lesson: 9,
    title: { zh: '第9课：保险', pinyin: '', vi: 'Bài 9: Ủy thác bảo hiểm (保险)' },
    scope: 'mc_only',
    parties: { zh: '买方(进口商) → 卖方(出口商)', pinyin: '', vi: 'Bên mua (NK) → Bên bán (XK)' },
    purposeAndNature: {
      zh: 'FOB等条件下买方委托卖方代办货运保险的书面委托书，防范自然灾害与意外事故损失。',
      pinyin: '',
      vi: 'Giấy ủy thác bên bán mua hộ bảo hiểm hàng hóa (thường với điều kiện FOB) phòng rủi ro thiên tai/tai nạn.',
    },
    structure: {
      zh: '1. 合同与货物信息（合同号、FOB条款、装运期、目的港）→ 2. 委托投保险种与金额（一切险、发票金额110%）→ 3. 保险单据正本随单寄交与费用承担',
      pinyin: '',
      vi: '1. Thông tin HĐ & FOB → 2. Ủy thác mua loại BH & mức 110% → 3. Gửi kèm đơn gốc & thanh toán phí',
    },
    keyRules: {
      zh: '投保金额一般为发票金额的110%；保费由买方承担，卖方先行垫付。',
      pinyin: '',
      vi: 'Mức bảo hiểm thường là 110% giá trị hóa đơn; bên mua chịu phí, bên bán ứng trước.',
    },
  },
  {
    lesson: 10,
    title: { zh: '第10课：起草合同', pinyin: '', vi: 'Bài 10: Soạn thảo hợp đồng' },
    scope: 'mc_only',
    parties: { zh: '甲方(卖方) ⇄ 乙方(买方)', pinyin: '', vi: 'Bên A (Bán) ⇄ Bên B (Mua)' },
    purposeAndNature: {
      zh: '双方共同遵循的正式法律凭据，非往来信函；具有最高约束力。',
      pinyin: '',
      vi: 'Văn bản pháp lý song phương (không phải thư tín); hiệu lực ràng buộc cao nhất.',
    },
    structure: {
      zh: '1. 甲乙双方信息 → 2. 产品与包装规格（金额大写+小写）→ 3. 履行与付款（定金/尾款）→ 4. 违约责任与争议解决（仲裁终局裁决）→ 5. 附则与签章',
      pinyin: '',
      vi: '1. Thông tin A/B → 2. Hàng & giá (chữ+số) → 3. Thực hiện & TT → 4. Vi phạm & Trọng tài → 5. Ký đóng dấu',
    },
    keyRules: {
      zh: '主体适格、权利义务对等、用词严谨无歧义；签字盖章生效；一式两份，各执一份，具同等法律效力。',
      pinyin: '',
      vi: 'Chủ thể hợp lệ, quyền-nghĩa vụ bình đẳng; ký đóng dấu có hiệu lực; lập thành 2 bản có giá trị pháp lý như nhau.',
    },
  },
];

interface ComparisonGroup {
  stage: string;
  zhTitle: string;
  viTitle: string;
  rows: {
    aspect: string;
    items: { label: string; zh: string; vi: string }[];
  }[];
}

const COMPARISON_GROUPS: ComparisonGroup[] = [
  {
    stage: 'Giai đoạn 1',
    zhTitle: '一、商洽阶段对比：建立关系 (1) vs 询盘 (2) vs 报盘 (3) vs 还盘 (4) vs 订购 (5)',
    viTitle: 'So sánh giai đoạn đàm phán (Bài 1 → 5)',
    rows: [
      {
        aspect: 'Ai gửi trước?',
        items: [
          { label: 'B1 Quan hệ', zh: '买卖双方均可主动', vi: 'Bên nào chủ động cũng được' },
          { label: 'B2 Hỏi hàng', zh: '买方主动发起', vi: 'Bên mua chủ động' },
          { label: 'B3 Báo giá', zh: '卖方发出（回复或主动）', vi: 'Bên bán gửi' },
          { label: 'B4 Hoàn giá', zh: '买方回复报盘', vi: 'Bên mua trả giá' },
          { label: 'B5 Đặt hàng', zh: '买方最终下单', vi: 'Bên mua chốt đơn' },
        ],
      },
      {
        aspect: 'Hiệu lực pháp lý',
        items: [
          { label: 'B1 Quan hệ', zh: '无法律约束力', vi: 'Không ràng buộc' },
          { label: 'B2 Hỏi hàng', zh: '无约束力（仅询价）', vi: 'Không ràng buộc' },
          { label: 'B3 Báo giá', zh: '实盘有法律效力（限期内）', vi: 'Thực bàn có hiệu lực pháp lý' },
          { label: 'B4 Hoàn giá', zh: '构成新要约，原报盘失效', vi: 'Là đề nghị mới, hủy báo giá cũ' },
          { label: 'B5 Đặt hàng', zh: '正式书面订货依据', vi: 'Căn cứ đặt hàng chính thức' },
        ],
      },
      {
        aspect: 'Trọng tâm nội dung',
        items: [
          { label: 'B1 Quan hệ', zh: '介绍公司实力+合作意愿', vi: 'Giới thiệu công ty + thiện chí' },
          { label: 'B2 Hỏi hàng', zh: '问5条件+索取标价样品', vi: 'Hỏi 5 điều kiện + xin mẫu' },
          { label: 'B3 Báo giá', zh: '报实盘+有效期+适当催促', vi: 'Báo thực bàn + hạn hiệu lực' },
          { label: 'B4 Hoàn giá', zh: '先赞品质+数据对比+大单诱因', vi: 'Khen trước + số liệu + đơn lớn' },
          { label: 'B5 Đặt hàng', zh: '4大明细+与样品一致', vi: '4 mục chi tiết + đúng mẫu' },
        ],
      },
    ],
  },
  {
    stage: 'Giai đoạn 2',
    zhTitle: '二、付款环节对比：延迟付款说明 (6) vs 催开信用证 (7)',
    viTitle: 'So sánh giai đoạn thanh toán (Bài 6 vs Bài 7)',
    rows: [
      {
        aspect: 'Vai trò & Tình huống',
        items: [
          { label: 'B6 Xin gia hạn', zh: '买方已收货，因突发事故请求延期付款', vi: 'Bên mua đã nhận hàng, gặp sự cố xin lùi hạn trả' },
          { label: 'B7 Giục mở L/C', zh: '卖方已备货，买方逾期未开L/C导致积压', vi: 'Bên bán đã sẵn hàng, bên mua chậm mở L/C' },
        ],
      },
      {
        aspect: 'Thái độ & Từ ngữ',
        items: [
          { label: 'B6 Xin gia hạn', zh: '诚恳委婉、强调“一向恪守信用”、如蒙俯允', vi: 'Chân thành, nhấn mạnh luôn giữ chữ tín' },
          { label: 'B7 Giục mở L/C', zh: '友好协商为主，提示库存压力与违约责任', vi: 'Hợp tác nhưng rõ deadline, nhắc khéo trách nhiệm' },
        ],
      },
      {
        aspect: 'Mốc thời gian bắt buộc',
        items: [
          { label: 'B6 Xin gia hạn', zh: '写明具体新付款日期 + T/T方式', vi: 'Ghi rõ ngày trả mới + phương thức T/T' },
          { label: 'B7 Giục mở L/C', zh: '写明开证最后期限（如X个工作日内）', vi: 'Ghi rõ hạn chót mở L/C (X ngày làm việc)' },
        ],
      },
    ],
  },
  {
    stage: 'Giai đoạn 3',
    zhTitle: '三、履约与法律对比：装运 (8) vs 保险 (9) vs 合同 (10)',
    viTitle: 'So sánh giao hàng, bảo hiểm & hợp đồng (Bài 8, 9, 10)',
    rows: [
      {
        aspect: 'Bản chất văn bản',
        items: [
          { label: 'B8 Vận chuyển', zh: '往来函件（买方“装运指示”→卖方“装运通知”）', vi: 'Thư 2 chiều: Chỉ thị xếp hàng → Thông báo giao hàng' },
          { label: 'B9 Bảo hiểm', zh: '书面委托书（FOB下买方委托卖方代投保）', vi: 'Giấy ủy thác mua bảo hiểm hộ (điều kiện FOB)' },
          { label: 'B10 Hợp đồng', zh: '双方法律契约（非信函），效力最高', vi: 'Văn bản pháp lý song phương (không phải thư)' },
        ],
      },
      {
        aspect: 'Quy tắc / Con số đinh',
        items: [
          { label: 'B8 Vận chuyển', zh: '卖方须在装船后3天内发出装运通知', vi: 'Gửi Thông báo giao hàng trong 3 ngày sau xếp hàng' },
          { label: 'B9 Bảo hiểm', zh: '投保一切险，按发票金额110%，买方付费卖方垫付', vi: 'Bảo hiểm mọi rủi ro 110% hóa đơn; mua chịu, bán ứng' },
          { label: 'B10 Hợp đồng', zh: '权利义务对等、签字盖章生效、一式两份各执一份', vi: 'Quyền-nghĩa vụ bình đẳng, ký đóng dấu, lập 2 bản' },
        ],
      },
    ],
  },
];

const EXAM_GOLDEN_RULES: { tag: string; zh: string; vi: string }[] = [
  {
    tag: 'Bài 1',
    zh: '建立业务关系函正文每段控制在 4～5句。',
    vi: 'Thân thư thiết lập quan hệ mỗi đoạn giới hạn 4–5 câu.',
  },
  {
    tag: 'Bài 3',
    zh: '报盘分“实盘”（有法律效力、有有效期）与“虚盘”（无约束力）。',
    vi: 'Báo giá chia Thực bàn (có hiệu lực pháp lý, có thời hạn) và Hư bàn (không ràng buộc).',
  },
  {
    tag: 'Bài 5',
    zh: '订购函须要求货物“与样品一致”，并“严格按约定执行，不得擅自更改”。',
    vi: 'Thư đặt hàng yêu cầu hàng “đúng như mẫu” và “thực hiện nghiêm thỏa thuận”.',
  },
  {
    tag: 'Bài 8',
    zh: '卖方必须在“装船后3天内”向买方发出装运通知，并随附全套单据副本。',
    vi: 'Bên bán phải gửi Thông báo giao hàng trong 3 ngày sau khi xếp hàng lên tàu.',
  },
  {
    tag: 'Bài 9',
    zh: '货运保险通常按发票金额的 110% 投保一切险；费用由买方承担、卖方垫付。',
    vi: 'Bảo hiểm mọi rủi ro thường mua theo 110% giá trị hóa đơn; bên mua chịu phí, bên bán ứng trước.',
  },
  {
    tag: 'Bài 10',
    zh: '合同一式两份，各执一份，自双方签字盖章之日起生效，具同等法律效力；争议可提交仲裁（终局裁决）。',
    vi: 'Hợp đồng lập 2 bản, mỗi bên giữ 1 bản, có hiệu lực từ ngày ký đóng dấu; trọng tài ra phán quyết chung thẩm.',
  },
];

export const Writing2TheoryOverview: React.FC = () => {
  const [scopeFilter, setScopeFilter] = useState<'all' | 'mc_only' | 'mc_and_essay'>('all');

  const filteredRows = OVERVIEW_ROWS.filter((r) =>
    scopeFilter === 'all' ? true : r.scope === scopeFilter
  );

  return (
    <div className="space-y-6">
      {/* 1. BẢNG TỔNG ÔN 10 BÀI */}
      <div className="rounded-3xl bg-white border border-[#EAE6DF] p-4 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-[#F1F5F9] pb-3">
          <div>
            <div className="flex items-center gap-2 text-[#0D9488] font-bold text-xs uppercase tracking-wider">
              <Layers className="w-4 h-4" />
              <span>Chỉ lý thuyết · Cả 10 bài (第1–10课)</span>
            </div>
            <h2 className="font-zh text-lg sm:text-xl font-extrabold text-[#1E293B] mt-0.5">
              一、第1–10课理论总复习表
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {[
              { id: 'all', label: 'Tất cả 10 bài' },
              { id: 'mc_and_essay', label: 'TN + Tự luận (2–8)' },
              { id: 'mc_only', label: 'Chỉ TN (1, 9, 10)' },
            ].map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setScopeFilter(f.id as 'all' | 'mc_only' | 'mc_and_essay')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer border transition-colors ${
                  scopeFilter === f.id
                    ? 'bg-[#0D9488] text-white border-[#0D9488]'
                    : 'bg-[#F8FAFC] text-[#475569] border-[#E2E8F0] hover:bg-slate-100'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto -mx-2 px-2">
          <table className="w-full min-w-[820px] text-left border-collapse">
            <thead>
              <tr className="bg-[#F0FDFA] text-[#0F766E] text-xs font-extrabold border-y border-[#CCFBF1]">
                <th className="py-2.5 px-3 w-[17%]">Bài & Phạm vi</th>
                <th className="py-2.5 px-3 w-[15%]">Chủ thể gửi → nhận</th>
                <th className="py-2.5 px-3 w-[23%]">Mục đích & Tính chất</th>
                <th className="py-2.5 px-3 w-[27%]">Bố cục chuẩn</th>
                <th className="py-2.5 px-3 w-[18%]">Quy tắc & Lưu ý</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F1F5F9] text-sm">
              {filteredRows.map((row) => (
                <tr key={row.lesson} className="hover:bg-[#F8FAFC]/80 align-top">
                  <td className="py-3 px-3">
                    <ChineseText text={row.title} zhClassName="font-bold text-[#1E293B] text-sm" />
                    <span
                      className={`inline-block mt-1.5 px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        row.scope === 'mc_and_essay'
                          ? 'bg-[#EFF6FF] text-[#0284C7] border border-[#BAE6FD]'
                          : 'bg-[#F1F5F9] text-[#475569] border border-[#E2E8F0]'
                      }`}
                    >
                      {row.scope === 'mc_and_essay' ? 'TN + Tự luận' : 'Chỉ Trắc nghiệm'}
                    </span>
                  </td>
                  <td className="py-3 px-3">
                    <ChineseText text={row.parties} zhClassName="text-xs sm:text-sm text-[#334155] font-medium" />
                  </td>
                  <td className="py-3 px-3">
                    <ChineseText text={row.purposeAndNature} highlightKeyTerms zhClassName="text-xs sm:text-sm text-[#334155]" />
                  </td>
                  <td className="py-3 px-3">
                    <ChineseText text={row.structure} highlightKeyTerms zhClassName="text-xs sm:text-sm text-[#1E293B]" />
                  </td>
                  <td className="py-3 px-3">
                    <ChineseText text={row.keyRules} highlightKeyTerms zhClassName="text-xs sm:text-sm text-[#0F766E] font-medium" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 2. BẢNG SO SÁNH CÁC CẶP BÀI DỄ NHẦM */}
      <div className="rounded-3xl bg-white border border-[#EAE6DF] p-4 sm:p-6 space-y-5">
        <div className="border-b border-[#F1F5F9] pb-3">
          <div className="flex items-center gap-2 text-[#0284C7] font-bold text-xs uppercase tracking-wider">
            <GitCompare className="w-4 h-4" />
            <span>Đối chiếu điểm khác biệt & dễ nhầm</span>
          </div>
          <h2 className="font-zh text-lg sm:text-xl font-extrabold text-[#1E293B] mt-0.5">
            二、各阶段文体横向对比表
          </h2>
        </div>

        <div className="space-y-5">
          {COMPARISON_GROUPS.map((group) => (
            <div key={group.stage} className="rounded-2xl border border-[#E2E8F0] overflow-hidden">
              <div className="bg-[#F8FAFC] px-4 py-2.5 border-b border-[#E2E8F0] flex flex-wrap items-center justify-between gap-2">
                <div className="font-zh font-extrabold text-sm sm:text-base text-[#1E293B]">
                  {group.zhTitle}
                </div>
                <span className="text-[11px] font-bold text-[#0284C7] bg-[#EFF6FF] px-2.5 py-0.5 rounded-full">
                  {group.viTitle}
                </span>
              </div>

              <div className="divide-y divide-[#F1F5F9]">
                {group.rows.map((r) => (
                  <div key={r.aspect} className="p-3 sm:p-4 space-y-2">
                    <div className="text-xs font-extrabold uppercase tracking-wider text-[#0F766E]">
                      {r.aspect}
                    </div>
                    <div
                      className={`grid gap-2.5 ${
                        r.items.length === 5
                          ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-5'
                          : r.items.length === 3
                          ? 'grid-cols-1 md:grid-cols-3'
                          : 'grid-cols-1 md:grid-cols-2'
                      }`}
                    >
                      {r.items.map((item) => (
                        <div
                          key={item.label}
                          className="p-2.5 rounded-xl bg-[#FAFAF8] border border-[#EAE6DF]"
                        >
                          <div className="text-[11px] font-extrabold text-[#0284C7] mb-1">
                            {item.label}
                          </div>
                          <ChineseText
                            text={{ zh: item.zh, pinyin: '', vi: item.vi }}
                            highlightKeyTerms
                            zhClassName="text-xs sm:text-sm text-[#1E293B]"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 3. CON SỐ & QUY TẮC VÀNG HAY RA THI TRẮC NGHIỆM */}
      <div className="rounded-3xl bg-[#F0FDFA] border border-[#99F6E4] p-4 sm:p-6 space-y-3">
        <div className="flex items-center gap-2 text-[#0F766E] font-extrabold text-sm">
          <Sparkles className="w-4 h-4" />
          <span>三、高频考点速记（Con số & Quy tắc vàng hay thi trắc nghiệm）</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
          {EXAM_GOLDEN_RULES.map((rule) => (
            <div key={rule.tag} className="p-3 rounded-2xl bg-white border border-[#CCFBF1] flex items-start gap-2.5">
              <span className="shrink-0 px-2 py-0.5 rounded-lg bg-[#0D9488] text-white text-[11px] font-extrabold">
                {rule.tag}
              </span>
              <ChineseText
                text={{ zh: rule.zh, pinyin: '', vi: rule.vi }}
                highlightKeyTerms
                zhClassName="text-xs sm:text-sm text-[#1E293B]"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
