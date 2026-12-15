import { Writing2LessonTheory } from '../../types/writing2';

export const WRITING2_THEORY_6_TO_10: Writing2LessonTheory[] = [
  // ==================== BÀI 6 ====================
  {
    lesson: 6,
    title: { zh: '第六课：延迟付款说明函', pinyin: 'Dì liù kè: Yánchí fùkuǎn shuōmíng hán', vi: 'Bài 6: Thư giải trình gia hạn thanh toán' },
    subtitle: { zh: '考纲重点：选择题 + 成段表达 + 书信写作', pinyin: 'Zhòngdiǎn: Xuǎnzé + Chéngduàn + Shūxìn', vi: 'Trọng tâm thi: Trắc nghiệm + Đoạn văn + Thư hoàn chỉnh' },
    examScope: 'mc_and_essay',
    summary: {
      zh: '买方因客观原因无法按期付款时，应及时致函说明合同信息、延迟原因及具体新付款日期，态度诚恳委婉，强调一向恪守信用。',
      pinyin: 'Yánchí fùkuǎn shuōmíng hán xū tàidù chéngkěn, míngquè xīn fùkuǎn rìqī.',
      vi: 'Khi không thể thanh toán đúng hạn do lý do khách quan, cần nêu rõ hợp đồng, lý do, ngày hẹn mới với thái độ chân thành, khéo léo.',
    },
    structureSteps: [
      { zh: '1. 确认收货与满意：说明订单已顺利运抵，货物完好无损，谨致谢意。', pinyin: '1. Quèrèn shōuhuò', vi: '1. Xác nhận hàng đã đến nguyên vẹn & cảm ơn.' },
      { zh: '2. 说明合同约定与突发原因：据合同规定X日内付款，然因突发火警/台风，财务状况颇为严峻。', pinyin: '2. Shuōmíng yuányīn', vi: '2. Trích dẫn hợp đồng & nêu sự cố bất khả kháng.' },
      { zh: '3. 提出明确新付款日期与方式：为此恳请延至具体某年某月某日前，以电汇(T/T)结清。', pinyin: '3. Míngquè xīn rìqī', vi: '3. Nêu rõ ngày gia hạn cụ thể & phương thức T/T.' },
      { zh: '4. 强调信用与请求谅解：一向恪守信用，实属突发状况；如蒙俯允，不胜感激。', pinyin: '4. Kèshǒu xìnyòng', vi: '4. Nhấn mạnh uy tín trước nay & cầu mong chấp thuận.' },
    ],
    keyPatterns: [
      {
        pattern: { zh: '……为此/故此，……', pinyin: '... wèicǐ / gùcǐ, ...', vi: '... vì thế / do đó, ...' },
        boldTerms: ['为此', '故此'],
        examples: [
          { zh: '鉴于目前我方面临较大财务压力，为此，恳请贵方同意将付款日期延至九月上旬。', pinyin: 'Wèicǐ, kěnqǐng guìfāng tóngyì...', vi: 'Vì thế, khẩn thiết mong quý bên đồng ý gia hạn đến đầu tháng 9.' },
        ],
      },
      {
        pattern: { zh: '颇为', pinyin: 'pōwéi', vi: 'khá, rất (trang trọng)' },
        boldTerms: ['颇为'],
        examples: [
          { zh: '目前财政形势颇为严峻，故此，本公司将实施薪资调整政策。', pinyin: 'Mùqián cáizhèng xíngshì pōwéi yánjùn.', vi: 'Tình hình tài chính hiện khá căng thẳng.' },
        ],
      },
      {
        pattern: { zh: '如蒙', pinyin: 'rú méng', vi: 'nếu được (kính ngữ)' },
        boldTerms: ['如蒙'],
        examples: [
          { zh: '如蒙俯允，不胜感激。', pinyin: 'Rú méng fǔyǔn, bùshèng gǎnjī.', vi: 'Nếu được quý bên chấp thuận, vô cùng cảm kích.' },
        ],
      },
      {
        pattern: { zh: '据……规定', pinyin: 'jù ... guīdìng', vi: 'căn cứ theo quy định ...' },
        boldTerms: ['据', '规定'],
        examples: [
          { zh: '据第250号合同规定，货物到达后10日内，将剩余30%的货款结付。', pinyin: 'Jù dì 250 hào hétong guīdìng...', vi: 'Theo quy định hợp đồng 250, thanh toán 30% còn lại trong 10 ngày.' },
        ],
      },
    ],
    formalVsCasual: [
      {
        casual: { zh: '我们特别满意，真心说一声谢谢。', pinyin: '', vi: 'Câu 1 (P.71)' },
        formal: { zh: '我方对此深表满意，并谨致谢意。', pinyin: '', vi: 'Dùng 深表满意、谨致谢意。' },
      },
      {
        casual: { zh: '我们订的那批高级餐具，12月9号已经全部平安送到啦！', pinyin: '', vi: 'Câu 2 (P.71)' },
        formal: { zh: '我方所订之高级餐具已于12月9日全部顺利运抵。', pinyin: '', vi: 'Dùng 所订之、已于……顺利运抵。' },
      },
      {
        casual: { zh: '麻烦贵司先通融一下，等车间一正常开工，我们马上把尾款结清！', pinyin: '', vi: 'Câu 3 (P.71)' },
        formal: { zh: '为此，恳请贵司同意将付款期限延至X月X日，届时我方定当结清剩余货款。', pinyin: '', vi: 'Phải có ngày cụ thể; dùng 恳请、届时定当结清。' },
      },
      {
        casual: { zh: '这次真是突发状况，还请贵方多多体谅，继续支持我们！', pinyin: '', vi: 'Câu 4 (P.71)' },
        formal: { zh: '此次实属突发状况，敬请贵方予以理解与支持。', pinyin: '', vi: 'Dùng 实属突发状况、予以理解与支持。' },
      },
      {
        casual: { zh: '我们已经在全力补救，赶紧把生产拉回来，但眼下资金确实挺紧张的。', pinyin: '', vi: 'Câu 5 (P.71)' },
        formal: { zh: '目前我方正积极采取补救措施恢复生产，然财务状况颇为严峻。', pinyin: '', vi: 'Dùng 采取补救措施、财务状况颇为严峻。' },
      },
    ],
    commonPitfalls: [
      { zh: '避坑：申请延期必须明确注明具体新付款日期（不可只写“等车间正常运作后再付”）；不可使用口语“体谅体谅”、“通融一下”；必须写明结算方式（如电汇 T/T）。', pinyin: 'Bìkēng: Bìxū zhùmíng jùtǐ fùkuǎn rìqī.', vi: 'Tránh không ghi ngày hẹn cụ thể.' },
    ],
    vocab: [
      {
        word: '运抵',
        pinyin: 'yùndǐ',
        pos: '动',
        vi: 'vận chuyển đến',
        example: {
          zh: '我方所订第875号订单的高级厨具已于8月10日全部顺利运抵。',
          vi: 'Lô dụng cụ bếp cao cấp thuộc đơn hàng số 875 đã được vận chuyển đến thuận lợi toàn bộ vào ngày 10/8.',
        },
      },
      {
        word: '周密',
        pinyin: 'zhōumì',
        pos: '形',
        vi: 'kỹ lưỡng, toàn diện',
        example: {
          zh: '由于贵公司安排周密、操作得当，本批货物抵达时完好无损。',
          vi: 'Nhờ quý công ty sắp xếp chu đáo, thao tác hợp lý, lô hàng này khi cập bến hoàn toàn nguyên vẹn.',
        },
      },
      {
        word: '得当',
        pinyin: 'dédàng',
        pos: '形',
        vi: 'thỏa đáng, hợp lý',
        example: {
          zh: '贵司在仓储与装运环节处理十分得当，确保了货物的安全。',
          vi: 'Quý công ty xử lý rất thỏa đáng trong khâu lưu kho và xếp hàng, bảo đảm an toàn cho hàng hóa.',
        },
      },
      {
        word: '谨致谢意',
        pinyin: 'jǐn zhì xiè yì',
        pos: '短',
        vi: 'chân thành cảm ơn',
        example: {
          zh: '货物包装严密、按期到达，我方对此深表满意，并谨致谢意。',
          vi: 'Hàng hóa đóng gói cẩn mật, giao đến đúng hạn, chúng tôi rất hài lòng và xin chân thành cảm ơn.',
        },
      },
      {
        word: '结清',
        pinyin: 'jiéqīng',
        pos: '动',
        vi: 'kết toán, thanh toán hết',
        example: {
          zh: '据第250号合同规定，货到后10日内应结清剩余30%的货款。',
          vi: 'Theo quy định hợp đồng số 250, trong vòng 10 ngày sau khi hàng đến phải thanh toán hết 30% tiền hàng còn lại.',
        },
      },
      {
        word: '补救措施',
        pinyin: 'bǔjiù cuòshī',
        pos: '名',
        vi: 'biện pháp khắc phục',
        example: {
          zh: '目前我方正积极采取补救措施，尽快恢复车间的正常生产。',
          vi: 'Hiện bên tôi đang tích cực triển khai các biện pháp khắc phục để sớm khôi phục sản xuất bình thường tại phân xưởng.',
        },
      },
      {
        word: '为此',
        pinyin: 'wèicǐ',
        pos: '连',
        vi: 'vì thế',
        example: {
          zh: '为此，我方特此致函，恳请贵方同意将付款日期延至9月上旬。',
          vi: 'Vì thế, bên tôi viết thư này khẩn thiết mong quý bên đồng ý dời ngày thanh toán sang đầu tháng 9.',
        },
      },
      {
        word: '颇为',
        pinyin: 'pōwéi',
        pos: '副',
        vi: 'khá',
        example: {
          zh: '受事故善后支出影响，我方短期内的财务状况颇为严峻。',
          vi: 'Do ảnh hưởng chi phí khắc phục sự cố, tình hình tài chính ngắn hạn của bên tôi khá căng thẳng.',
        },
      },
      {
        word: '严峻',
        pinyin: 'yánjùn',
        pos: '形',
        vi: 'gay go, căng thẳng',
        example: {
          zh: '当前市场形势仍较为严峻，望贵司体谅并宽限付款期限。',
          vi: 'Tình hình thị trường hiện vẫn còn khá căng thẳng, mong quý công ty thông cảm và nới rộng hạn thanh toán.',
        },
      },
      {
        word: '恪守信用',
        pinyin: 'kèshǒu xìnyòng',
        pos: '短',
        vi: 'giữ vững uy tín',
        example: {
          zh: '自双方建立合作关系以来，我方始终恪守信用，按时履约。',
          vi: 'Từ khi hai bên thiết lập quan hệ hợp tác đến nay, chúng tôi luôn giữ vững chữ tín và thực hiện hợp đồng đúng hạn.',
        },
      },
      {
        word: '实属',
        pinyin: 'shíshǔ',
        pos: '动',
        vi: 'quả thật là',
        example: {
          zh: '此次延迟付款实属突发事故所致，敬请贵方予以理解与支持。',
          vi: 'Lần chậm thanh toán này quả thật là do sự cố đột xuất gây ra, kính mong quý bên thấu hiểu và hỗ trợ.',
        },
      },
      {
        word: '突发',
        pinyin: 'tūfā',
        pos: '动',
        vi: 'bất ngờ, đột ngột',
        example: {
          zh: '日前我方第8号车间突发火警，导致部分生产设备受损。',
          vi: 'Mấy hôm trước phân xưởng số 8 của bên tôi bất ngờ xảy ra hỏa hoạn khiến một số thiết bị hư hại.',
        },
      },
      {
        word: '蒙',
        pinyin: 'méng',
        pos: '动',
        vi: 'được, nhờ (kính ngữ)',
        example: {
          zh: '有关付款调整申请已随函附上，如蒙查收并予谅解，不胜感激。',
          vi: 'Đơn đề nghị điều chỉnh thanh toán đã đính kèm theo thư, nếu được quý bên kiểm nhận và thông cảm, vô cùng cảm kích.',
        },
      },
      {
        word: '俯允',
        pinyin: 'fǔyǔn',
        pos: '动',
        vi: 'cho phép, chấp thuận',
        example: {
          zh: '如蒙俯允，我方将不胜感激，并保证在约定新日期如数付款。',
          vi: 'Nếu được quý bên chấp thuận, bên tôi vô cùng biết ơn và cam kết thanh toán đủ vào ngày hẹn mới.',
        },
      },
      {
        word: '赐复',
        pinyin: 'cìfù',
        pos: '动',
        vi: 'phúc đáp, trả lời thư',
        example: {
          zh: '以上延期方案敬请贵方酌情考虑，盼早日赐复。',
          vi: 'Phương án gia hạn trên kính mong quý bên cân nhắc xem xét, rất mong sớm nhận được thư phúc đáp.',
        },
      },
    ],
    collocations: [
      { left: '安排', right: '周密', phrase: '安排周密', vi: 'sắp xếp chu đáo, kỹ lưỡng' },
      { left: '采取', right: '措施', phrase: '采取措施', vi: 'áp dụng / thực hiện biện pháp' },
      { left: '运抵', right: '货物', phrase: '货物运抵', vi: 'hàng hóa vận chuyển đến', note: 'Thường dùng dạng: 货物运抵（某港）' },
      { left: '恪守', right: '信用', phrase: '恪守信用', vi: 'giữ vững uy tín' },
      { left: '结清', right: '货款', phrase: '结清货款', vi: 'thanh toán hết tiền hàng' },
      { left: '恢复', right: '生产', phrase: '恢复生产', vi: 'khôi phục sản xuất' },
      { left: '突发', right: '状况', phrase: '突发状况', vi: 'tình huống đột xuất phát sinh' },
      { left: '状况', right: '严峻', phrase: '状况严峻', vi: 'tình hình căng thẳng, nghiêm trọng' },
    ],
    mindmap: {
      id: 'w2-l6-root',
      label: { zh: '第六课：延迟付款说明函', pinyin: 'Yánchí fùkuǎn shuōmíng hán', vi: 'Bài 6: Giải trình trả chậm' },
      detail: { zh: '履行合同中因客观原因未能如期付款时，向对方说明原因并协商新安排。', pinyin: 'Chéngkěn gōutōng yánqī fùkuǎn.', vi: 'Thư xin gia hạn thanh toán lịch sự, rõ ràng.' },
      children: [
        {
          id: 'w2-l6-1',
          label: { zh: '1. 4大核心内容', pinyin: 'Héxīn nèiróng', vi: '1. 4 phần nội dung' },
          detail: { zh: '①简要说明订单/合同信息（货到满意）；②说明延迟付款原因（火警/台风）；③提出具体新付款日期与方式；④表达诚意并请求谅解。', pinyin: '4 dà nèiróng.', vi: 'Thông tin HĐ → Lý do → Ngày hẹn mới → Thành ý.' },
        },
        {
          id: 'w2-l6-2',
          label: { zh: '2. 表达与语气要点', pinyin: 'Biǎodá yǔ yǔqì', vi: '2. Văn phong & Thái độ' },
          detail: { zh: '内容明确、态度诚恳、语气委婉；即使对方不同意，也应表达继续合作诚意，避免模糊措辞。', pinyin: 'Chéngkěn wěiwǎn.', vi: 'Chân thành, uyển chuyển, rõ mốc ngày.' },
        },
        {
          id: 'w2-l6-3',
          label: { zh: '3. 常用表达（4大句型）', pinyin: 'Chángyòng biǎodá', vi: '3. 4 mẫu câu vàng' },
          detail: { zh: '①……为此/故此，……；②颇为（严峻）；③如蒙（俯允，不胜感激）；④据……规定。', pinyin: 'Wèicǐ, pōwéi, rú méng, jù...guīdìng.', vi: '4 cấu trúc trọng tâm Bài 6.' },
        },
        {
          id: 'w2-l6-4',
          label: { zh: '4. 绝对禁区（避坑）', pinyin: 'Bìkēng', vi: '4. Lỗi cấm kỵ' },
          detail: { zh: '切忌不写具体日期（如“恢复后再付”），避免口语“通融一下/体谅体谅”。', pinyin: 'Bìxū yǒu jùtǐ rìqī.', vi: 'Bắt buộc có ngày hẹn cụ thể.' },
        },
      ],
    },
  },

  // ==================== BÀI 7 ====================
  {
    lesson: 7,
    title: { zh: '第七课：催开信用证函', pinyin: 'Dì qī kè: Cuīkāi xìnyòngzhèng hán', vi: 'Bài 7: Thư giục mở L/C & nhắc thanh toán' },
    subtitle: { zh: '考纲重点：选择题 + 成段表达 + 书信写作', pinyin: 'Zhòngdiǎn: Xuǎnzé + Chéngduàn + Shūxìn', vi: 'Trọng tâm thi: Trắc nghiệm + Đoạn văn + Thư hoàn chỉnh' },
    examScope: 'mc_and_essay',
    summary: {
      zh: '买方逾期未开立信用证（L/C）时，卖方需列明合同号、备货情况与库存压力，敦促在截止期前开证，语气以协商为主，必要时委婉提示违约责任。',
      pinyin: 'Cuīkāi xìnyòngzhèng hán xū lìemíng hétong hào, kùcún yālì yǔ jiézhǐ rìqī.',
      vi: 'Khi bên mua chậm mở L/C, bên bán nêu rõ số hợp đồng, hàng đã sẵn sàng, áp lực kho, thúc giục mở L/C đúng hạn.',
    },
    structureSteps: [
      { zh: '1. 交易信息：列明合同号、订单号、货物名称、数量及总金额。', pinyin: '1. Jiāoyì xìnxī', vi: '1. Thông tin giao dịch (số HĐ, hàng hóa, kim ngạch).' },
      { zh: '2. 逾期事实与影响：货已备妥，因贵方开证延误，以致库存积压、资金周转困难。', pinyin: '2. Yúqī shìshí', vi: '2. Thực tế quá hạn & áp lực tồn kho/vốn.' },
      { zh: '3. 明确要求与截止期：敦请于X个工作日内开立信用证，便于我方安排装运（或说明逾期索赔）。', pinyin: '3. Míngquè yāoqiú', vi: '3. Yêu cầu hạn chót mở L/C.' },
      { zh: '4. 友好结语：珍视合作关系，唯有双方共同努力，方能顺利完成交易。', pinyin: '4. Yǒuhǎo jiéyǔ', vi: '4. Kết thư hợp tác.' },
    ],
    keyPatterns: [
      {
        pattern: { zh: '由于……，以致……', pinyin: 'yóuyú ..., yǐzhì ...', vi: 'do ..., dẫn đến (hậu quả tiêu cực) ...' },
        boldTerms: ['由于', '以致'],
        examples: [
          { zh: '由于贵方在开立信用证上的延误，以致我方资金周转面临诸多困难。', pinyin: 'Yóuyú guìfāng ... yánwù, yǐzhì wǒfāng zījīn zhōuzhuǎn miànlín zhūduō kùnnan.', vi: 'Do quý bên chậm mở L/C, dẫn đến bên tôi gặp nhiều khó khăn vốn.' },
        ],
      },
      {
        pattern: { zh: '便于……', pinyin: 'biànyú ...', vi: 'để thuận tiện cho ...' },
        boldTerms: ['便于'],
        examples: [
          { zh: '期待贵方早日开立信用证，便于我方安排后续发货事宜。', pinyin: 'Biànyú wǒfāng ānpái hòuxù fāhuò shìyí.', vi: 'Để thuận tiện cho bên tôi sắp xếp giao hàng tiếp theo.' },
        ],
      },
      {
        pattern: { zh: '唯有……，方能……', pinyin: 'wéiyǒu ..., fāng néng ...', vi: 'chỉ có ..., mới có thể ...' },
        boldTerms: ['唯有', '方能'],
        examples: [
          { zh: '我方相信唯有双方的共同努力，方能顺利完成此次交易。', pinyin: 'Wéiyǒu shuāngfāng de gòngtóng nǔlì, fāng néng shùnlì wánchéng...', vi: 'Chỉ có sự nỗ lực chung của hai bên mới hoàn thành thuận lợi giao dịch.' },
        ],
      },
      {
        pattern: { zh: '即便……也……', pinyin: 'jíbiàn ..., yě ...', vi: 'cho dù ..., cũng ...' },
        boldTerms: ['即便', '也'],
        examples: [
          { zh: '即便贵方遇到开证流程问题，也请及时告知我方，以便共同解决。', pinyin: 'Jíbiàn guìfāng yùdào ... yě qǐng jíshí gàozhī.', vi: 'Cho dù gặp vướng mắc mở L/C, cũng xin báo kịp thời để cùng giải quyết.' },
        ],
      },
    ],
    formalVsCasual: [
      {
        casual: { zh: '因此我们特意写信提醒你们交货期快到了，请尽快结清货款。', pinyin: '', vi: 'Câu 1 (P.82)' },
        formal: { zh: '鉴于交货期临近，特此致函提醒贵方尽快结清货款。', pinyin: '', vi: 'Dùng 鉴于、特此致函提醒、结清货款。' },
      },
      {
        casual: { zh: '如果超过期限7天，将依银行规定加收2%的罚金。', pinyin: '', vi: 'Câu 2 (P.82)' },
        formal: { zh: '若逾期逾7日，将依银行规定加收2%之滞纳金。', pinyin: '', vi: 'Dùng 若逾期逾、加收滞纳金。' },
      },
      {
        casual: { zh: '对于这次是否与该公司继续合作这件事情，经董事会慎重研究，决定终止合作。', pinyin: '', vi: 'Câu 3 (P.82)' },
        formal: { zh: '关于是否与该公司继续合作事宜，经董事会审慎研议，决定终止合作。', pinyin: '', vi: 'Dùng 事宜、审慎研议、终止合作。' },
      },
      {
        casual: { zh: '现在请你们赶快付清上面提到的货款，以便我方开展生产工作。', pinyin: '', vi: 'Câu 4 (P.83)' },
        formal: { zh: '烦请贵方尽快结清上述货款，便于我方顺利开展生产。', pinyin: '', vi: 'Dùng 烦请、结清上述货款、便于。' },
      },
      {
        casual: { zh: '若产品质量出问题，马上联系我们客服啊。', pinyin: '', vi: 'Câu 5 (P.83)' },
        formal: { zh: '若产品质量出现异常，敬请及时与我司客服部门联系。', pinyin: '', vi: 'Dùng 出现异常、敬请及时联系。' },
      },
    ],
    commonPitfalls: [
      { zh: '避坑：不可把“付款”与“开立信用证”混为一谈；不可用“请放心”、“特此函告”作书信结束语；金额千分位用逗号（186,000美元）；语气以协商为主。', pinyin: 'Bìkēng: Yǔqì línghuó, xìnxī zhǔnquè.', vi: 'Tránh nhầm L/C với thanh toán, tránh kết thư kiểu công văn.' },
    ],
    vocab: [
      {
        word: '敦请',
        pinyin: 'dūnqǐng',
        pos: '动',
        vi: 'nhắc nhở, thỉnh cầu',
        example: {
          zh: '特此致函，敦请贵方尽快按合同约定开立以我方为受益人的信用证。',
          vi: 'Nay xin gửi thư kính đề nghị quý bên sớm mở thư tín dụng thụ hưởng bên tôi theo đúng hợp đồng.',
        },
      },
      {
        word: '仓储',
        pinyin: 'cāngchǔ',
        pos: '动',
        vi: 'lưu kho',
        example: {
          zh: '目前我方仓储空间十分有限，急需按期安排出运货物。',
          vi: 'Hiện không gian lưu kho của bên tôi rất có hạn, cần gấp việc sắp xếp xuất hàng đúng kỳ hạn.',
        },
      },
      {
        word: '库存',
        pinyin: 'kùcún',
        pos: '动/名',
        vi: 'tồn kho / lượng hàng trong kho',
        example: {
          zh: '由于买方延迟开证，以致我方库存积压问题日益严重。',
          vi: 'Do bên mua chậm mở thư tín dụng, dẫn đến tình trạng tồn kho ứ đọng của bên tôi ngày càng nghiêm trọng.',
        },
      },
      {
        word: '船期',
        pinyin: 'chuánqī',
        pos: '名',
        vi: 'lịch tàu',
        example: {
          zh: '经查询最新船期，4月2日将有一班直达天津新港的货轮。',
          vi: 'Qua tra cứu lịch tàu mới nhất, ngày 2/4 sẽ có một chuyến tàu hàng chạy thẳng đến cảng Tân Cảng Thiên Tân.',
        },
      },
      {
        word: '缓解',
        pinyin: 'huǎnjiě',
        pos: '动',
        vi: 'giảm bớt',
        example: {
          zh: '按时开立信用证有利于加快装运，有效缓解我方库存压力。',
          vi: 'Mở thư tín dụng đúng hạn giúp đẩy nhanh giao hàng, giảm bớt hiệu quả áp lực tồn kho cho bên tôi.',
        },
      },
      {
        word: '积压',
        pinyin: 'jīyā',
        pos: '动',
        vi: 'tồn đọng (hàng hóa, công việc)',
        example: {
          zh: '由于假期及开证延误，大批已备妥的订单货物被迫积压在库。',
          vi: 'Do kỳ nghỉ và việc chậm mở L/C, lượng lớn hàng đặt đã chuẩn bị xong bị tồn đọng trong kho.',
        },
      },
      {
        word: '额外',
        pinyin: 'é\'wài',
        pos: '形',
        vi: 'phát sinh, ngoài định mức',
        example: {
          zh: '及时发运可避免因仓储积压而产生不必要的额外成本。',
          vi: 'Xuất hàng kịp thời có thể tránh phát sinh thêm chi phí ngoài dự kiến do tồn kho kéo dài.',
        },
      },
      {
        word: '共赢',
        pinyin: 'gòngyíng',
        pos: '动',
        vi: 'cùng có lợi',
        example: {
          zh: '按期履约不仅能确保贵方旺季收益，更能实现双方合作共赢。',
          vi: 'Thực hiện hợp đồng đúng hạn không chỉ bảo đảm doanh thu mùa cao điểm của quý bên mà còn giúp đôi bên cùng có lợi.',
        },
      },
      {
        word: '珍视',
        pinyin: 'zhēnshì',
        pos: '动',
        vi: 'trân trọng',
        example: {
          zh: '我方始终珍视与贵方的合作关系，愿携手顺利完成此次交易。',
          vi: 'Bên tôi luôn trân trọng mối quan hệ hợp tác với quý bên, mong cùng chung tay hoàn tất thuận lợi giao dịch này.',
        },
      },
      {
        word: '后续',
        pinyin: 'hòuxù',
        pos: '形',
        vi: 'tiếp theo',
        example: {
          zh: '期待贵方早日开立信用证，便于我方妥善安排后续发货事宜。',
          vi: 'Mong quý bên sớm mở thư tín dụng để thuận tiện cho bên tôi thu xếp công việc giao hàng tiếp theo.',
        },
      },
      {
        word: '滞纳金',
        pinyin: 'zhìnàjīn',
        pos: '名',
        vi: 'phí phạt chậm nộp (late fee)',
        example: {
          zh: '发票上明确注明，付款期限过后将按日计算滞纳金。',
          vi: 'Trên hóa đơn ghi rõ, sau khi quá hạn thanh toán sẽ tính phí phạt chậm nộp theo ngày.',
        },
        isExtra: true,
      },
      {
        word: '开具',
        pinyin: 'kāijù',
        pos: '动',
        vi: 'mở, phát hành (L/C, chứng từ)',
        example: {
          zh: '请贵方务必在三个工作日内通过指定银行开具信用证。',
          vi: 'Xin quý bên vui lòng phát hành thư tín dụng qua ngân hàng chỉ định trong vòng ba ngày làm việc.',
        },
        isExtra: true,
      },
    ],
    collocations: [
      { left: '开具', right: '信用证', phrase: '开具信用证', vi: 'mở / phát hành thư tín dụng' },
      { left: '结算', right: '完毕', phrase: '结算完毕', vi: 'thanh toán / kết toán xong' },
      { left: '加收', right: '罚金', phrase: '加收罚金', vi: 'thu thêm tiền phạt' },
      { left: '启动', right: '流程', phrase: '启动流程', vi: 'khởi động quy trình' },
      { left: '后续', right: '工作', phrase: '后续工作', vi: 'công việc tiếp theo' },
      { left: '缴纳', right: '滞纳金', phrase: '缴纳滞纳金', vi: 'nộp phí phạt chậm trả' },
      { left: '致函', right: '提醒', phrase: '致函提醒', vi: 'gửi thư nhắc nhở' },
      { left: '敦请', right: '批准', phrase: '敦请批准', vi: 'kính đề nghị phê duyệt' },
    ],
    mindmap: {
      id: 'w2-l7-root',
      label: { zh: '第七课：催开信用证函', pinyin: 'Cuīkāi xìnyòngzhèng hán', vi: 'Bài 7: Thư giục mở L/C' },
      detail: { zh: '买方逾期未开L/C时，敦促开证并说明库存与船期压力。', pinyin: 'Dūncù kāizhèng.', vi: 'Thúc giục mở L/C kịp tiến độ giao hàng.' },
      children: [
        {
          id: 'w2-l7-1',
          label: { zh: '1. 4大核心内容', pinyin: 'Héxīn yàosù', vi: '1. 4 phần chính' },
          detail: { zh: '①交易信息（合同号/货名/数量/总金额）；②逾期事实（已备货/库存积压）；③明确要求（限期开证或替代方案）；④友好结语。', pinyin: '4 dà nèiróng.', vi: 'Thông tin → Quá hạn → Hạn chót → Kết hợp tác.' },
        },
        {
          id: 'w2-l7-2',
          label: { zh: '2. 3大撰写要点', pinyin: 'Zhuànxiě yàodiǎn', vi: '2. 3 nguyên tắc viết' },
          detail: { zh: '结构规范（合同号金额日期准确）、内容务实（切中要害可操作）、语气灵活（协商为主，避免强硬）。', pinyin: 'Guīfàn, wùshí, línghuó.', vi: 'Chuẩn mực, thực tế, linh hoạt.' },
        },
        {
          id: 'w2-l7-3',
          label: { zh: '3. 常用表达（4大句型）', pinyin: 'Chángyòng jùxíng', vi: '3. 4 mẫu câu vàng' },
          detail: { zh: '①由于……，以致……；②便于……；③唯有……，方能……；④即便……也……。', pinyin: '4 gè jùxíng.', vi: '4 cấu trúc trọng tâm Bài 7.' },
        },
        {
          id: 'w2-l7-4',
          label: { zh: '4. 常见扣分点', pinyin: 'Kòufēn diǎn', vi: '4. Lỗi cần tránh' },
          detail: { zh: '区分开证与付款；金额用逗号（186,000）；避免“请放心”、“特此函告”等不当结束语。', pinyin: 'Qūfēn kāizhèng yǔ fùkuǎn.', vi: 'Phân biệt mở L/C vs trả tiền.' },
        },
      ],
    },
  },

  // ==================== BÀI 8 ====================
  {
    lesson: 8,
    title: { zh: '第八课：装运', pinyin: 'Dì bā kè: Zhuāngyùn', vi: 'Bài 8: Thư vận chuyển & Giao hàng' },
    subtitle: { zh: '考纲重点：选择题 + 成段表达 + 书信写作', pinyin: 'Zhòngdiǎn: Xuǎnzé + Chéngduàn + Shūxìn', vi: 'Trọng tâm thi: Trắc nghiệm + Đoạn văn + Thư hoàn chỉnh' },
    examScope: 'mc_and_essay',
    summary: {
      zh: '装运流程分四步：①买方发出“装运指示”；②卖方按要求装运；③卖方发“装运通知”（装船后3天内）；④寄出全套装运单据。',
      pinyin: 'Zhuāngyùn bāokuò zhuānghuò yǔ yùnshū liǎng xiàng gōngzuò.',
      vi: 'Quy trình gồm 4 bước: Chỉ thị xếp hàng (Mua) → Xếp hàng → Thông báo giao hàng (trong 3 ngày) → Gửi bộ chứng từ.',
    },
    structureSteps: [
      { zh: '【买方·装运指示】：开出L/C后立即函告卖方：说明L/C号、品名数量、船名航线、防潮防震包装及110%一切险，盼收装运通知。', pinyin: 'Zhuāngyùn zhǐshì', vi: 'Chỉ thị xếp hàng (Bên mua): Báo đã mở L/C, yêu cầu đóng gói & bảo hiểm 110%.' },
      { zh: '【卖方·装运通知】：装船后3天内发出：感谢开证与指示 → 兹欣然通知已装运完毕（船名/日期航线/包装保险）→ 随函附全套单据副本 → 祝平安顺抵。', pinyin: 'Zhuāngyùn tōngzhī', vi: 'Thông báo giao hàng (Bên bán): Báo tên tàu, ngày chạy, đính kèm bản sao chứng từ.' },
    ],
    keyPatterns: [
      {
        pattern: { zh: '来函……', pinyin: 'láihán ...', vi: 'gửi thư đến / thư gửi đến' },
        boldTerms: ['来函'],
        examples: [
          { zh: '你方6月12日的来函收悉，兹寄去面额为150美元的支票一张，谨此答复。', pinyin: 'Nǐfāng 6 yuè 12 rì de láihán shōuxī...', vi: 'Đã nhận thư ngày 12/6 của quý bên, nay gửi chi phiếu 150 USD.' },
        ],
      },
      {
        pattern: { zh: '收悉', pinyin: 'shōuxī', vi: 'đã nhận được (thư, điện tín)' },
        boldTerms: ['收悉'],
        examples: [
          { zh: '贵司信用证及装运指示均已收悉，谨致谢忱。', pinyin: 'Guìsī xìnyòngzhèng jí zhuāngyùn zhǐshì jūn yǐ shōuxī.', vi: 'L/C và chỉ thị xếp hàng đều đã nhận được.' },
        ],
      },
      {
        pattern: { zh: '甚为', pinyin: 'shèn wéi', vi: 'cực kỳ, rất' },
        boldTerms: ['甚为'],
        examples: [
          { zh: '信用证一到即可装货，我方甚为欣慰。', pinyin: 'Xìnyòngzhèng yī dào jí kě zhuānghuò, wǒfāng shèn wéi xīnwèi.', vi: 'L/C vừa tới là xếp hàng ngay, bên tôi rất yên tâm.' },
        ],
      },
      {
        pattern: { zh: '开往', pinyin: 'kāiwǎng', vi: 'đi tới, hướng tới (tàu, xe)' },
        boldTerms: ['开往'],
        examples: [
          { zh: '货物已于5月9日装船，自越南胡志明港开往上海港。', pinyin: 'Zì Yuènán Húzhìmíng gǎng kāiwǎng Shànghǎi gǎng.', vi: 'Tàu chạy từ cảng TP.HCM hướng tới cảng Thượng Hải.' },
        ],
      },
      {
        pattern: { zh: '附上 / 随函附上', pinyin: 'fùshàng / suíhán fùshàng', vi: 'đính kèm theo thư' },
        boldTerms: ['随函附上', '附上'],
        examples: [
          { zh: '现随函附上全套装运单据副本，以便贵方做好清关提货准备。', pinyin: 'Xiàn suíhán fùshàng quántào zhuāngyùn dānjù fùběn.', vi: 'Nay đính kèm toàn bộ bản sao chứng từ vận chuyển.' },
        ],
      },
    ],
    formalVsCasual: [
      {
        casual: { zh: '请你方为我们包装妥当，并投海上运输一切险。', pinyin: '', vi: 'Câu 1 (P.94)' },
        formal: { zh: '请贵方代为妥善包装，并按发票金额110%投保海上运输一切险。', pinyin: '', vi: 'Dùng 贵方、代为妥善包装、投保。' },
      },
      {
        casual: { zh: '你方信用证一到马上装货，我方甚为欣慰。', pinyin: '', vi: 'Câu 2 (P.94)' },
        formal: { zh: '贵方信用证一到即可安排装运，我方甚为欣慰。', pinyin: '', vi: 'Dùng 贵方、即可安排装运。' },
      },
      {
        casual: { zh: '贵方10月18日信函已收悉，现在非常开心地通知你们。', pinyin: '', vi: 'Câu 3 (P.94)' },
        formal: { zh: '贵方10月18日来函收悉，兹欣然通知贵方。', pinyin: '', vi: 'Dùng 来函收悉、兹欣然通知贵方。' },
      },
      {
        casual: { zh: '我方12月16日信函已告知，我方没法交运这批货，感到非常遗憾。', pinyin: '', vi: 'Câu 4 (P.94)' },
        formal: { zh: '我方12月16日去函已述明，实难交运该批货物，甚感遗憾。', pinyin: '', vi: 'Dùng 去函已述明、实难交运、甚感遗憾。' },
      },
      {
        casual: { zh: '我方已按信用证相关规定，把上面说的货物装运好了。', pinyin: '', vi: 'Câu 5 (P.94)' },
        formal: { zh: '我方已按信用证规定，将上述货物装运完毕。', pinyin: '', vi: 'Dùng 将上述货物装运完毕。' },
      },
    ],
    commonPitfalls: [
      { zh: '避坑：装运通知是已装船后的通知，不可写成“明天早上运出”（11月6日写信不能说11月5日是明天）；不可漏写船名、航线与保险；不可用口语“非常开心”。', pinyin: 'Bìkēng: Rìqī luóji yǔ zhuāngyùn yàosù bùkě quēshī.', vi: 'Tránh sai logic ngày tháng và thiếu tên tàu/tuyến đường.' },
    ],
    vocab: [
      {
        word: '提货',
        pinyin: 'tíhuò',
        pos: '动',
        vi: 'nhận hàng',
        example: {
          zh: '随函附上全套装运单据副本，以便贵方货物到达时及时提货。',
          vi: 'Đính kèm thư là bộ bản sao chứng từ vận chuyển để quý bên kịp thời làm thủ tục nhận hàng khi tàu cập cảng.',
        },
      },
      {
        word: '来函告知',
        pinyin: 'láihán gàozhī',
        pos: '短',
        vi: 'gửi thư thông báo',
        example: {
          zh: '收到贵方货物后，请及时来函告知收货及检验情况。',
          vi: 'Sau khi nhận được hàng, xin quý bên kịp thời gửi thư thông báo tình hình nhận hàng và kiểm tra.',
        },
      },
      {
        word: '开证期',
        pinyin: 'kāizhèng qī',
        pos: '名',
        vi: 'kỳ hạn mở thư tín dụng',
        example: {
          zh: '我方一直密切关注第99号订单的开证期和装运期。',
          vi: 'Bên tôi luôn theo dõi sát sao kỳ hạn mở thư tín dụng và kỳ hạn xếp hàng của đơn hàng số 99.',
        },
      },
      {
        word: '装船指示',
        pinyin: 'zhuāngchuán zhǐshì',
        pos: '名',
        vi: 'hướng dẫn bốc hàng lên tàu',
        example: {
          zh: '越方开出信用证后，应立即向卖方发出正式的装船指示。',
          vi: 'Sau khi bên Việt Nam mở thư tín dụng, cần lập tức gửi chỉ dẫn bốc hàng lên tàu chính thức cho bên bán.',
        },
      },
      {
        word: '甚为',
        pinyin: 'shèn wéi',
        pos: '副',
        vi: 'cực kỳ',
        example: {
          zh: '得知信用证一到即可安排装货，我方对此甚为欣慰。',
          vi: 'Biết tin L/C vừa đến là có thể bố trí xếp hàng ngay, bên tôi lấy làm cực kỳ yên tâm.',
        },
      },
      {
        word: '欣慰',
        pinyin: 'xīnwèi',
        pos: '动',
        vi: 'yên tâm',
        example: {
          zh: '贵司货已备妥且能按船期如约启运，我方甚感欣慰。',
          vi: 'Hàng của quý công ty đã chuẩn bị xong và có thể khởi hành đúng lịch tàu, chúng tôi cảm thấy rất yên tâm.',
        },
      },
      {
        word: '据悉',
        pinyin: 'jùxī',
        pos: '副',
        vi: 'được biết rằng',
        example: {
          zh: '据悉，达飞轮船456号货轮定于11月5日左右自南沙港起航。',
          vi: 'Được biết, tàu hàng CMA CGM số 456 dự kiến khởi hành từ cảng Nam Sa vào khoảng ngày 5/11.',
        },
      },
      {
        word: '开往',
        pinyin: 'kāiwǎng',
        pos: '动',
        vi: 'đi đến, hướng tới (tàu/xe)',
        example: {
          zh: '该批货物已装上“和平号”货轮，将于明日开往胡志明市新港。',
          vi: 'Lô hàng này đã xếp lên tàu hàng "Hòa Bình", ngày mai sẽ chạy hướng tới Tân Cảng TP. Hồ Chí Minh.',
        },
      },
      {
        word: '妥善',
        pinyin: 'tuǒshàn',
        pos: '形',
        vi: 'ổn thỏa',
        example: {
          zh: '请贵公司代为妥善包装，以防货物在海运途中受潮受损。',
          vi: 'Xin quý công ty đóng gói ổn thỏa giúp để phòng hàng hóa bị ẩm mốc hoặc hư hại trên đường vận tải biển.',
        },
      },
      {
        word: '运输',
        pinyin: 'yùnshū',
        pos: '动',
        vi: 'vận chuyển',
        example: {
          zh: '空运虽然运输时效快，但运费成本明显高于海运方式。',
          vi: 'Vận chuyển đường hàng không tuy nhanh về thời gian nhưng chi phí cước cao hơn hẳn đường biển.',
        },
      },
      {
        word: '副本',
        pinyin: 'fùběn',
        pos: '名',
        vi: 'bản sao',
        example: {
          zh: '现随函附上各份装运单据副本一套，供贵方提前准备清关事宜。',
          vi: 'Nay đính kèm theo thư một bộ bản sao các chứng từ vận chuyển để quý bên chuẩn bị trước thủ tục thông quan.',
        },
        isExtra: true,
      },
    ],
    collocations: [
      { left: '来函', right: '收悉', phrase: '来函收悉', vi: 'đã nhận được thư gửi đến' },
      { left: '代为', right: '保管', phrase: '代为保管', vi: 'bảo quản thay / giúp' },
      { left: '妥善', right: '包装', phrase: '妥善包装', vi: 'đóng gói ổn thỏa, cẩn thận' },
      { left: '发票', right: '金额', phrase: '发票金额', vi: 'số tiền trên hóa đơn' },
      { left: '运输', right: '单据', phrase: '运输单据', vi: 'chứng từ vận chuyển' },
      { left: '随函', right: '附上', phrase: '随函附上', vi: 'đính kèm theo thư' },
      { left: '装运', right: '指示', phrase: '装运指示', vi: 'chỉ thị xếp hàng / giao hàng' },
      { left: '单据', right: '副本', phrase: '单据副本', vi: 'bản sao chứng từ' },
    ],
    mindmap: {
      id: 'w2-l8-root',
      label: { zh: '第八课：装运', pinyin: 'Zhuāngyùn', vi: 'Bài 8: Vận chuyển' },
      detail: { zh: '装运包括装货与运输，核心为买方“装运指示”与卖方“装运通知”。', pinyin: 'Zhuāngyùn zhǐshì yǔ tōngzhī.', vi: 'Gồm Chỉ thị xếp hàng & Thông báo giao hàng.' },
      children: [
        {
          id: 'w2-l8-1',
          label: { zh: '1. 4大装运步骤与环节', pinyin: 'Zhuāngyùn bùzhòu', vi: '1. 4 bước quy trình' },
          detail: { zh: '步骤：①买方发装运指示；②卖方完成装运（通关/租船订舱/制单/发通知）；③卖方发装运通知（装船后3天内）；④寄出装运单据。', pinyin: '4 bùzhòu.', vi: 'Chỉ thị → Xếp hàng → Thông báo (3 ngày) → Chứng từ.' },
        },
        {
          id: 'w2-l8-2',
          label: { zh: '2. 装运指示 vs 装运通知', pinyin: 'Zhǐshì vs Tōngzhī', vi: '2. Chỉ thị vs Thông báo' },
          detail: { zh: '装运指示（买方）：报L/C号、货名数量、船名、包装保险110%。装运通知（卖方）：感谢开证、船名航线、单据副本（发票/装箱单/提单/保单）。', pinyin: 'Duìbǐ.', vi: 'Bên mua chỉ thị sau khi mở L/C; bên bán báo sau khi xếp hàng.' },
        },
        {
          id: 'w2-l8-3',
          label: { zh: '3. 常用表达（5大关键词）', pinyin: 'Chángyòng biǎodá', vi: '3. 5 từ khóa vàng' },
          detail: { zh: '来函、收悉、甚为（欣慰）、开往、随函附上。', pinyin: '5 gè cí.', vi: '5 từ khóa trọng tâm Bài 8.' },
        },
        {
          id: 'w2-l8-4',
          label: { zh: '4. 常见扣分点', pinyin: 'Kòufēn diǎn', vi: '4. Lỗi cần tránh' },
          detail: { zh: '时间逻辑错误（已装船不能写“明天运出”）；漏写船名航线或口语化“非常开心”。', pinyin: 'Shíjiān luóji.', vi: 'Sai logic ngày tháng, thiếu thông tin tàu.' },
        },
      ],
    },
  },

  // ==================== BÀI 9 ====================
  {
    lesson: 9,
    title: { zh: '第九课：保险', pinyin: 'Dì jiǔ kè: Bǎoxiǎn', vi: 'Bài 9: Thư ủy thác bảo hiểm' },
    subtitle: { zh: '考纲范围：选择题（第1–10课）', pinyin: 'Kǎogāng fànwéi: Xuǎnzétí', vi: 'Phạm vi thi: Trắc nghiệm (Bài 1–10)' },
    examScope: 'mc_only',
    summary: {
      zh: '货运保险以运输途中的货物为保险标的，保障因自然灾害或意外事故导致的损失。本课重点为进口商委托出口商代办投保的委托书。',
      pinyin: 'Huòyùn bǎoxiǎn wèi yùnshū túzhōng de huòwù tígōng fēngxiǎn bǎozhàng.',
      vi: 'Bảo hiểm hàng hóa bảo vệ rủi ro thiên tai/tai nạn trên đường vận chuyển. Trọng tâm là giấy ủy thác mua bảo hiểm.',
    },
    structureSteps: [
      { zh: '1. 合同与货物信息：写明合同号、订单号、货名数量、FOB条款、装运时间与目的港。', pinyin: '1. Hétong xìnxī', vi: '1. Thông tin hợp đồng, điều kiện FOB, cảng đến.' },
      { zh: '2. 委托投保险种与金额：特此委托代为投保一切险，按发票金额的110%投保。', pinyin: '2. Tóubǎo xiǎnzhǒng', vi: '2. Ủy thác mua bảo hiểm mọi rủi ro (110% giá trị hóa đơn).' },
      { zh: '3. 保险单据与费用：保险单正本随全套提单、商业发票、装箱单一并寄交；费用由买方承担、卖方先行垫付。', pinyin: '3. Dānjù yǔ fèiyòng', vi: '3. Gửi kèm chứng từ gốc; người mua chịu phí, người bán ứng trước.' },
    ],
    keyPatterns: [
      {
        pattern: { zh: '所……的……', pinyin: 'suǒ ... de ...', vi: 'cái mà ... (trang trọng)' },
        boldTerms: ['所', '的'],
        examples: [
          { zh: '我方于20XX年9月1日与贵方所签订的购销合同，内容如下：', pinyin: 'Yǔ guìfāng suǒ qiāndìng de gòuxiāo hétong.', vi: 'Hợp đồng mua bán đã ký với quý bên.' },
        ],
      },
      {
        pattern: { zh: '特此……', pinyin: 'tècǐ ...', vi: 'nay đặc biệt ...' },
        boldTerms: ['特此'],
        examples: [
          { zh: '我方特此委托贵方在发货前代为投保一切险。', pinyin: 'Tècǐ wěituō guìfāng dàiwéi tóubǎo yīqièxiǎn.', vi: 'Nay đặc biệt ủy thác quý bên mua bảo hiểm mọi rủi ro.' },
        ],
      },
      {
        pattern: { zh: '委托……代为……', pinyin: 'wěituō ... dàiwéi ...', vi: 'ủy thác ... thay mặt làm ...' },
        boldTerms: ['委托', '代为'],
        examples: [
          { zh: '客户已委托我们代为联系船运公司安排装运。', pinyin: 'Wěituō wǒmen dàiwéi liánxì chuányùn gōngsī.', vi: 'Khách hàng đã ủy thác chúng tôi liên hệ hãng tàu.' },
        ],
      },
      {
        pattern: { zh: '除……外……还包括……', pinyin: 'chú ... wài ... hái bāokuò ...', vi: 'ngoài ... ra, còn bao gồm ...' },
        boldTerms: ['除', '外', '还包括'],
        examples: [
          { zh: '除国内市场外，公司拓展的业务范围还包括东南亚和欧洲市场。', pinyin: 'Chú guónèi shìchǎng wài... hái bāokuò...', vi: 'Ngoài thị trường nội địa, phạm vi còn bao gồm Đông Nam Á và châu Âu.' },
        ],
      },
    ],
    formalVsCasual: [
      {
        casual: { zh: '请帮我们公司给这批手机购买偷窃、提货不着险。', pinyin: '', vi: 'Câu 1 (P.105)' },
        formal: { zh: '特此委托贵司代为我方该批手机投保偷窃、提货不着险。', pinyin: '', vi: 'Dùng 特此委托贵司代为……投保。' },
      },
      {
        casual: { zh: '装运期限临近，请尽快付清剩下的钱。', pinyin: '', vi: 'Câu 2 (P.105)' },
        formal: { zh: '装运期限临近，烦请尽快结清剩余货款。', pinyin: '', vi: 'Dùng 烦请、结清剩余货款。' },
      },
      {
        casual: { zh: '请尽快将相关单据寄来，好让我方及时付钱拿货。', pinyin: '', vi: 'Câu 3 (P.105)' },
        formal: { zh: '烦请尽速寄交相关单据，以便我方及时结算货款并按期提货。', pinyin: '', vi: 'Dùng 寄交、结算货款、按期提货。' },
      },
      {
        casual: { zh: '今日承蒙重用，我一定会全心全意工作，为公司效命。', pinyin: '', vi: 'Câu 4 (P.106)' },
        formal: { zh: '今日承蒙贵司重用，本人定当竭尽全力，为公司效力。', pinyin: '', vi: 'Dùng 承蒙重用、定当竭尽全力。' },
      },
      {
        casual: { zh: '为了避免发生事故，现场工作期间请佩戴安全帽。', pinyin: '', vi: 'Câu 5 (P.106)' },
        formal: { zh: '为免意外事故发生，作业期间务请规范佩戴安全帽。', pinyin: '', vi: 'Dùng 为免、作业期间、务请。' },
      },
    ],
    commonPitfalls: [
      { zh: '避坑：不可漏掉投保险种（一切险/水渍险）、保险金额比例（通常110%）、费用承担方（由我方承担/先行垫付）及全套单据名称。', pinyin: 'Bìkēng: Bùkě lòu 110% yǔ fèiyòng chéngdān.', vi: 'Tránh thiếu mức 110%, bên chịu phí và tên chứng từ.' },
    ],
    vocab: [
      {
        word: '途中',
        pinyin: 'túzhōng',
        pos: '名',
        vi: 'trên đường vận chuyển',
        example: {
          zh: '货运保险旨在为运输途中的商品提供可靠的风险保障。',
          vi: 'Bảo hiểm hàng hóa nhằm mang lại sự bảo đảm rủi ro đáng tin cậy cho hàng hóa đang trên đường vận chuyển.',
        },
      },
      {
        word: '免受',
        pinyin: 'miǎnshòu',
        pos: '动',
        vi: 'tránh khỏi (bị…)',
        example: {
          zh: '为保障本批货物在装运及运输途中免受损失，特委托代办投保。',
          vi: 'Để bảo đảm lô hàng này tránh khỏi tổn thất khi bốc xếp và vận chuyển, xin ủy thác mua bảo hiểm.',
        },
      },
      {
        word: '投保',
        pinyin: 'tóubǎo',
        pos: '动',
        vi: 'mua bảo hiểm',
        example: {
          zh: '我方特此委托贵方在发货前按发票金额110%代为投保。',
          vi: 'Bên tôi nay ủy thác quý bên mua bảo hiểm theo mức 110% giá trị hóa đơn trước khi giao hàng.',
        },
      },
      {
        word: '一切险',
        pinyin: 'yīqiè xiǎn',
        pos: '名',
        vi: 'bảo hiểm mọi rủi ro',
        example: {
          zh: '针对易碎品及高值电器，通常应投保海洋运输一切险。',
          vi: 'Đối với hàng dễ vỡ và đồ điện giá trị cao, thông thường nên mua bảo hiểm vận tải biển mọi rủi ro.',
        },
      },
      {
        word: '覆盖',
        pinyin: 'fùgài',
        pos: '动',
        vi: 'bao phủ, bao gồm',
        example: {
          zh: '保险金额按发票的110%计算，以覆盖可能发生的全部风险及额外费用。',
          vi: 'Số tiền bảo hiểm tính bằng 110% hóa đơn nhằm bao phủ toàn bộ rủi ro có thể phát sinh và chi phí phụ.',
        },
      },
      {
        word: '盗窃',
        pinyin: 'dàoqiè',
        pos: '动',
        vi: 'trộm cắp',
        example: {
          zh: '保险责任范围除一般海运险外，还应包括盗窃及提货不着险。',
          vi: 'Phạm vi trách nhiệm bảo hiểm ngoài rủi ro hàng hải thông thường cần bao gồm cả trộm cắp và không giao được hàng.',
        },
      },
      {
        word: '雨淋',
        pinyin: 'yǔlín',
        pos: '动',
        vi: 'ướt mưa',
        example: {
          zh: '纸箱包装的产品在海运期间尤其需要加保淡水雨淋险。',
          vi: 'Sản phẩm đóng thùng giấy khi vận chuyển đường biển càng cần mua thêm bảo hiểm nước ngọt mưa ướt.',
        },
      },
      {
        word: '碰撞',
        pinyin: 'pèngzhuàng',
        pos: '动',
        vi: 'va đập',
        example: {
          zh: '装卸过程中极易发生碰撞，因此必须明确投保碰损破碎险。',
          vi: 'Trong quá trình bốc dỡ rất dễ xảy ra va đập, nên cần ghi rõ mua bảo hiểm va chạm đổ vỡ.',
        },
      },
      {
        word: '破碎',
        pinyin: 'pòsuì',
        pos: '形',
        vi: 'vỡ, bể',
        example: {
          zh: '买方收到部分陶瓷制品时发现外箱破碎，已立即拍照取证。',
          vi: 'Bên mua khi nhận một số sản phẩm gốm sứ phát hiện thùng bị vỡ, đã lập tức chụp ảnh làm bằng chứng.',
        },
      },
      {
        word: '不可预见',
        pinyin: 'bùkě yùjiàn',
        pos: '短',
        vi: 'không lường trước được',
        example: {
          zh: '投保一切险可有效转嫁海上运输途中一切不可预见的自然风险。',
          vi: 'Mua bảo hiểm mọi rủi ro giúp chuyển giao hiệu quả các rủi ro tự nhiên không lường trước trên biển.',
        },
      },
      {
        word: '随同',
        pinyin: 'suítóng',
        pos: '动',
        vi: 'kèm theo',
        example: {
          zh: '请将保险单正本随同全套提单、商业发票一并寄交我方。',
          vi: 'Xin gửi đơn bảo hiểm bản gốc kèm theo toàn bộ vận đơn và hóa đơn thương mại cho bên tôi.',
        },
      },
      {
        word: '保险单据',
        pinyin: 'bǎoxiǎn dānjù',
        pos: '名',
        vi: 'chứng từ bảo hiểm',
        example: {
          zh: '合规的保险单据是银行议付货款及日后申请理赔的重要凭证。',
          vi: 'Chứng từ bảo hiểm hợp lệ là căn cứ quan trọng để ngân hàng thanh toán và yêu cầu bồi thường sau này.',
        },
      },
      {
        word: '提单',
        pinyin: 'tídān',
        pos: '名',
        vi: 'vận đơn',
        example: {
          zh: '买方凭卖方寄交的正本提单到目的港办理清关与提货手续。',
          vi: 'Bên mua căn cứ vào vận đơn gốc do bên bán gửi để làm thủ tục thông quan và nhận hàng tại cảng đến.',
        },
      },
      {
        word: '一并',
        pinyin: 'yībìng',
        pos: '副',
        vi: 'cùng lúc',
        example: {
          zh: '买方要求卖方在发货时将所有相关单据一并交付，便于及时清关。',
          vi: 'Bên mua yêu cầu bên bán khi giao hàng phải bàn giao toàn bộ chứng từ liên quan cùng lúc để kịp thông quan.',
        },
      },
      {
        word: '垫付',
        pinyin: 'diànfù',
        pos: '动',
        vi: 'ứng trước',
        example: {
          zh: '保险费用由我方承担，但请贵方先行垫付，并在货款中结算。',
          vi: 'Phí bảo hiểm do bên tôi chịu, nhưng xin quý bên ứng trước giúp rồi quyết toán cùng tiền hàng.',
        },
      },
    ],
    collocations: [
      { left: '按期', right: '交货', phrase: '按期交货', vi: 'giao hàng đúng hạn' },
      { left: '尽量', right: '避免', phrase: '尽量避免', vi: 'cố gắng tránh' },
      { left: '造成', right: '损害', phrase: '造成损害', vi: 'gây ra thiệt hại / tổn hại' },
      { left: '提供', right: '保障', phrase: '提供保障', vi: 'cung cấp sự bảo đảm' },
      { left: '投保', right: '险别', phrase: '投保险别', vi: 'mua loại hình bảo hiểm' },
      { left: '一并', right: '缴纳', phrase: '一并缴纳', vi: 'nộp cùng một lúc' },
      { left: '办理', right: '业务', phrase: '办理业务', vi: 'thực hiện / làm nghiệp vụ' },
      { left: '结算', right: '货款', phrase: '结算货款', vi: 'thanh toán tiền hàng' },
    ],
    mindmap: {
      id: 'w2-l9-root',
      label: { zh: '第九课：保险', pinyin: 'Bǎoxiǎn', vi: 'Bài 9: Bảo hiểm' },
      detail: { zh: '进口商委托出口商代办货运保险，保障途中自然灾害与意外事故损失。', pinyin: 'Wěituō tóubǎo shū.', vi: 'Giấy ủy thác mua bảo hiểm hàng hóa.' },
      children: [
        {
          id: 'w2-l9-1',
          label: { zh: '1. 投保委托书4大内容', pinyin: 'Tóubǎo nèiróng', vi: '1. 4 nội dung ủy thác' },
          detail: { zh: '①订单编号与合同信息；②货物名称及规格数量；③投保范围（一切险/水渍险，含盗窃/雨淋/碰撞/破碎）；④保险金额（发票金额110%）。', pinyin: '4 dà nèiróng.', vi: 'Số đơn, hàng hóa, phạm vi rủi ro, mức 110%.' },
        },
        {
          id: 'w2-l9-2',
          label: { zh: '2. 必备单据与费用', pinyin: 'Dānjù yǔ fèiyòng', vi: '2. Chứng từ & Chi phí' },
          detail: { zh: '正式保险单正本、保险凭证、商业发票、装箱单、提单；费用由买方承担，卖方先行垫付，货款中结算。', pinyin: 'Dānjù yǔ fèiyòng.', vi: 'Đơn bảo hiểm gốc + bộ chứng từ; mua chịu phí, bán ứng trước.' },
        },
        {
          id: 'w2-l9-3',
          label: { zh: '3. 常用表达（4大句型）', pinyin: 'Chángyòng biǎodá', vi: '3. 4 mẫu câu vàng' },
          detail: { zh: '①所……的……；②特此……；③委托……代为……；④除……外……还包括……。', pinyin: '4 gè jùxíng.', vi: '4 mẫu câu trọng tâm Bài 9.' },
        },
      ],
    },
  },

  // ==================== BÀI 10 ====================
  {
    lesson: 10,
    title: { zh: '第十课：起草合同', pinyin: 'Dì shí kè: Qǐcǎo hétong', vi: 'Bài 10: Soạn thảo hợp đồng' },
    subtitle: { zh: '考纲范围：选择题（第1–10课）', pinyin: 'Kǎogāng fànwéi: Xuǎnzétí', vi: 'Phạm vi thi: Trắc nghiệm (Bài 1–10)' },
    examScope: 'mc_only',
    summary: {
      zh: '合同是双方共同遵循的法律凭据。起草时必须主体适格、权利义务对等、用词严谨无歧义、明确履行节点、违约责任与争议解决（协商或仲裁/法院）。',
      pinyin: 'Hétong shì shuāngfāng gòngtóng zūnxún de fǎlǜ píngjù.',
      vi: 'Hợp đồng là căn cứ pháp lý của hai bên. Phải rõ tư cách chủ thể, quyền-nghĩa vụ bình đẳng, từ ngữ chặt chẽ & trọng tài/tòa án.',
    },
    structureSteps: [
      { zh: '1. 合同各方基本信息：甲方（卖方）/乙方（买方）名称、地址、法定代表人、税号、开户银行及账号。', pinyin: '1. Gèfāng xìnxī', vi: '1. Thông tin pháp lý bên A & bên B.' },
      { zh: '2. 产品信息与包装规格：品名、数量、单价、总价（大写+小写）、双层包装要求。', pinyin: '2. Chǎnpǐn yǔ bāozhuāng', vi: '2. Chi tiết sản phẩm & quy cách đóng gói.' },
      { zh: '3. 合同履行与付款：备货时间、提货时间、定金与尾款支付方式。', pinyin: '3. Hétong lǚxíng', vi: '3. Thực hiện hợp đồng & tiến độ thanh toán.' },
      { zh: '4. 违约责任与争议解决：违约金/不予退还定金/罚息；协商不成提交仲裁委员会（终局裁决）。', pinyin: '4. Wéiyuē yǔ zhēngyì', vi: '4. Trách nhiệm vi phạm & trọng tài chung thẩm.' },
      { zh: '5. 附则与签章：自双方签字盖章之日起生效，一式两份，各执一份，具同等法律效力。', pinyin: '5. Fùzé yǔ qiānzhāng', vi: '5. Điều khoản phụ, hiệu lực & đóng dấu.' },
    ],
    keyPatterns: [
      {
        pattern: { zh: '有权', pinyin: 'yǒuquán', vi: 'có quyền (làm gì)' },
        boldTerms: ['有权'],
        examples: [
          { zh: '乙方有权单方面要求解除合同，并向甲方索偿违约金人民币5000元。', pinyin: 'Yǐfāng yǒuquán dānfāngmiàn yāoqiú jiěchú hétong.', vi: 'Bên B có quyền đơn phương yêu cầu chấm dứt hợp đồng.' },
        ],
      },
      {
        pattern: { zh: '予（不予 / 免予 / 赠予）', pinyin: 'yǔ (bùyǔ / miǎnyǔ)', vi: 'cho / không (hoàn trả) / miễn' },
        boldTerms: ['予', '不予', '赠予'],
        examples: [
          { zh: '甲方有权单方面解除合同，并将货物转售予第三方。乙方所支付的定金不予退还。', pinyin: 'Yǐfāng zhīfù de dìngjīn bùyǔ tuìhuán.', vi: 'Tiền đặt cọc do bên B trả sẽ không được hoàn lại.' },
        ],
      },
      {
        pattern: { zh: '擅自', pinyin: 'shànzì', vi: 'tự ý (làm trái thỏa thuận)' },
        boldTerms: ['擅自'],
        examples: [
          { zh: '未经对方书面同意，任何一方不得擅自修改或删除合同条款。', pinyin: 'Rènhé yīfāng bùdé shànzì xiūgǎi...', vi: 'Không bên nào được tự ý sửa hoặc xóa điều khoản hợp đồng.' },
        ],
      },
      {
        pattern: { zh: '以利', pinyin: 'yǐ lì', vi: 'nhằm tạo điều kiện thuận lợi cho' },
        boldTerms: ['以利'],
        examples: [
          { zh: '甲方应于2025年12月10日前备妥货物，以利乙方按时提货。', pinyin: 'Yǐ lì Yǐfāng ànshí tíhuò.', vi: 'Nhằm tạo điều kiện cho bên B nhận hàng đúng hạn.' },
        ],
      },
    ],
    formalVsCasual: [
      {
        casual: { zh: '这合同有两份，咱们一人一份，具有同等法律效力。', pinyin: '', vi: 'Câu 1 (P.119)' },
        formal: { zh: '本合同一式两份，甲乙双方各执一份，具有同等法律效力。', pinyin: '', vi: 'Dùng 一式两份、甲乙双方各执一份。' },
      },
      {
        casual: { zh: '若甲方违约，那乙方就不用履行这个合同，还能让甲方赔钱。', pinyin: '', vi: 'Câu 2 (P.120)' },
        formal: { zh: '若甲方违约，乙方有权单方面解除合同，并向甲方索偿违约金。', pinyin: '', vi: 'Dùng 有权单方面解除合同、索偿违约金。' },
      },
      {
        casual: { zh: '法院说了算，双方必须遵守。', pinyin: '', vi: 'Câu 3 (P.120)' },
        formal: { zh: '由人民法院作出终局裁决，双方必须严格遵守。', pinyin: '', vi: 'Dùng 作出终局裁决、严格遵守。' },
      },
      {
        casual: { zh: '甲方不能说撤就撤，要是真这么干，将赔偿乙方1,000美元。', pinyin: '', vi: 'Câu 4 (P.120)' },
        formal: { zh: '甲方不得擅自解除合同，否则须向乙方赔偿1,000美元。', pinyin: '', vi: 'Dùng 不得擅自解除、否则须赔偿。' },
      },
      {
        casual: { zh: '合同要改，甲方必须提前十日去函与乙方协商。', pinyin: '', vi: 'Câu 5 (P.120)' },
        formal: { zh: '如须变更合同条款，甲方须提前十日书面函告乙方协商。', pinyin: '', vi: 'Dùng 如须变更、书面函告协商。' },
      },
    ],
    commonPitfalls: [
      { zh: '避坑：避免错别字（“必需”应为“必须”，“依家”应为“依国家”）；“一式两份，各执一份”不可漏掉生效日期与签字盖章；条款须权利义务对等。', pinyin: 'Bìkēng: Yòngcí yánjǐn, bìmiǎn cuòbiézì.', vi: 'Tránh sai chính tả, thiếu điều khoản hiệu lực.' },
    ],
    vocab: [
      {
        word: '税号',
        pinyin: 'shuìhào',
        pos: '名',
        vi: 'mã số thuế',
        example: {
          zh: '税号是用来识别纳税人的法定号码，合同首部应准确写明。',
          vi: 'Mã số thuế là dãy số pháp lý nhận diện người nộp thuế, cần ghi chính xác ở phần đầu hợp đồng.',
        },
      },
      {
        word: '法定代表人',
        pinyin: 'fǎdìng dàibiǎorén',
        pos: '名',
        vi: 'người đại diện pháp luật',
        example: {
          zh: '合同须由单位的法定代表人或持有书面授权书的人士签订。',
          vi: 'Hợp đồng phải do người đại diện theo pháp luật hoặc người có giấy ủy quyền bằng văn bản ký kết.',
        },
      },
      {
        word: '解除',
        pinyin: 'jiěchú',
        pos: '动',
        vi: 'chấm dứt, hủy bỏ (hợp đồng)',
        example: {
          zh: '如果一方严重违约无法履约，另一方有权单方面解除合同。',
          vi: 'Nếu một bên vi phạm nghiêm trọng không thể thực hiện hợp đồng, bên kia có quyền đơn phương chấm dứt hợp đồng.',
        },
      },
      {
        word: '索偿',
        pinyin: 'suǒcháng',
        pos: '动',
        vi: 'yêu cầu bồi thường',
        example: {
          zh: '若甲方供货与合同不符，乙方有权解除合同并向甲方索偿。',
          vi: 'Nếu bên A giao hàng không đúng hợp đồng, bên B có quyền hủy hợp đồng và yêu cầu bên A bồi thường.',
        },
      },
      {
        word: '违约金',
        pinyin: 'wéiyuējīn',
        pos: '名',
        vi: 'khoản phạt vi phạm hợp đồng',
        example: {
          zh: '违约方应按约定向守约方支付合同总金额5%的违约金。',
          vi: 'Bên vi phạm phải trả cho bên tuân thủ khoản tiền phạt vi phạm bằng 5% tổng giá trị hợp đồng.',
        },
      },
      {
        word: '转售',
        pinyin: 'zhuǎnshòu',
        pos: '动',
        vi: 'bán lại cho người khác',
        example: {
          zh: '若乙方未能按期提货，甲方有权解除合同并将货物转售他人。',
          vi: 'Nếu bên B không nhận hàng đúng hạn, bên A có quyền hủy hợp đồng và bán lại lô hàng cho bên khác.',
        },
      },
      {
        word: '罚息',
        pinyin: 'fá xī',
        pos: '名',
        vi: 'tiền lãi phạt',
        example: {
          zh: '若买方未按时支付尾款，每逾期一日须按约定比例支付罚息。',
          vi: 'Nếu bên mua không thanh toán nốt phần còn lại đúng hạn, mỗi ngày trễ phải chịu lãi phạt theo tỷ lệ đã ký.',
        },
      },
      {
        word: '无果',
        pinyin: 'wú guǒ',
        pos: '短',
        vi: 'không có hiệu quả, bất thành',
        example: {
          zh: '双方若发生争议应先友好协商；协商无果时，同意提交仲裁。',
          vi: 'Nếu phát sinh tranh chấp hai bên ưu tiên thương lượng; khi thương lượng bất thành thì đồng ý đưa ra trọng tài.',
        },
      },
      {
        word: '仲裁委员会',
        pinyin: 'zhòngcái wěiyuánhuì',
        pos: '名',
        vi: 'ủy ban / hội đồng trọng tài',
        example: {
          zh: '一切争执双方同意交由市仲裁委员会处理，裁决为终局裁决。',
          vi: 'Mọi tranh chấp hai bên thống nhất chuyển hội đồng trọng tài thành phố giải quyết, phán quyết mang tính chung thẩm.',
        },
      },
      {
        word: '执',
        pinyin: 'zhí',
        pos: '动',
        vi: 'giữ, cầm (mỗi bên giữ 1 bản)',
        example: {
          zh: '本合同一式两份，甲乙双方各执一份，具有同等法律效力。',
          vi: 'Hợp đồng này lập thành hai bản, bên A và bên B mỗi bên giữ một bản, có hiệu lực pháp lý ngang nhau.',
        },
      },
    ],
    collocations: [
      { left: '解决', right: '纠纷', phrase: '解决纠纷', vi: 'giải quyết tranh chấp' },
      { left: '解除', right: '合同', phrase: '解除合同', vi: 'chấm dứt / hủy bỏ hợp đồng' },
      { left: '严格', right: '执行', phrase: '严格执行', vi: 'thực hiện nghiêm túc' },
      { left: '提供', right: '资料', phrase: '提供资料', vi: 'cung cấp tài liệu / hồ sơ' },
      { left: '中止', right: '合同', phrase: '中止合同', vi: 'tạm dừng hợp đồng' },
      { left: '授权', right: '办理', phrase: '授权办理', vi: 'ủy quyền thực hiện / xử lý' },
      { left: '支付', right: '剩余货款', phrase: '支付剩余货款', vi: 'thanh toán số tiền hàng còn lại' },
      { left: '具有', right: '法律效力', phrase: '具有法律效力', vi: 'có hiệu lực pháp lý' },
    ],
    mindmap: {
      id: 'w2-l10-root',
      label: { zh: '第十课：起草合同', pinyin: 'Qǐcǎo hétong', vi: 'Bài 10: Soạn thảo hợp đồng' },
      detail: { zh: '商务洽谈最终法律凭据，强调主体适格、权责对等、用词严谨无歧义。', pinyin: 'Fǎlǜ píngjù.', vi: 'Văn bản pháp lý cuối cùng của đàm phán.' },
      children: [
        {
          id: 'w2-l10-1',
          label: { zh: '1. 6大合同结构', pinyin: 'Hétong jiégòu', vi: '1. 6 phần hợp đồng' },
          detail: { zh: '①各方基本信息（税号/法定代表人/账号）；②合作事项与标的包装；③总金额与付款；④权利义务；⑤违约责任与争议解决（协商/仲裁/法院）；⑥附则签章（一式两份，各执一份）。', pinyin: '6 dà jiégòu.', vi: 'Thông tin, hàng hóa, thanh toán, quyền-nghĩa vụ, vi phạm, phụ tắc.' },
        },
        {
          id: 'w2-l10-2',
          label: { zh: '2. 6项起草原则', pinyin: 'Qǐcǎo yuánzé', vi: '2. 6 nguyên tắc soạn thảo' },
          detail: { zh: '主体合法、权利义务对等（不得显失公平）、符合法律法规、用词严谨无歧义、履行节点明确、争议解决机制明确（终局裁决）。', pinyin: '6 xiàng yuánzé.', vi: 'Hợp pháp, bình đẳng, rõ ràng, chặt chẽ.' },
        },
        {
          id: 'w2-l10-3',
          label: { zh: '3. 常用表达（4大法律词）', pinyin: 'Chángyòng biǎodá', vi: '3. 4 từ khóa pháp lý' },
          detail: { zh: '①有权（单方面解除）；②予（不予退还/转售予）；③擅自（不得擅自修改）；④以利（以利按时提货）。', pinyin: 'Yǒuquán, yǔ, shànzì, yǐlì.', vi: '4 từ khóa đặc trưng văn bản hợp đồng.' },
        },
        {
          id: 'w2-l10-4',
          label: { zh: '4. 常见扣分点', pinyin: 'Kòufēn diǎn', vi: '4. Lỗi cần tránh' },
          detail: { zh: '错别字（必需/必须）；违约金与赔付比例不明确；漏写生效条件与盖章日期。', pinyin: 'Bìmiǎn cuòbiézì.', vi: 'Tránh sai chính tả, thiếu điều khoản hiệu lực.' },
        },
      ],
    },
  },
];
