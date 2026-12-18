export type Hsk6Part1SubType = 'joke' | 'argument' | 'exposition' | 'newWord' | 'news';

export interface Hsk6Part1Option {
  key: 'A' | 'B' | 'C' | 'D';
  zh: string;
  vi: string;
}

export interface Hsk6Part1Question {
  id: string;
  sourceTag: string;
  subType: Hsk6Part1SubType;
  topic: string;
  transcriptZh: string;
  transcriptVi: string;
  signalKeywords: string[];
  options: Hsk6Part1Option[];
  answer: 'A' | 'B' | 'C' | 'D';
  trapAnalysisVi: string;
}

export const HSK6_PART1_QUESTIONS: Hsk6Part1Question[] = [
  {
    "id": "hsk6-p1-vd-1",
    "sourceTag": "Công Lược · Ví dụ 1",
    "subType": "joke",
    "topic": "Chuyện hài: Sơn ghế công viên",
    "transcriptZh": "一个年轻人坐在公园的长椅上休息，有个小孩儿站在他旁边很久，一直不走。年轻人问：“小朋友，你为什么站在这里不走，有什么事儿吗？”小孩儿说：“这个椅子刚刷了油漆，我想看看你站起来会是什么样子。”",
    "transcriptVi": "Một thanh niên ngồi nghỉ trên ghế dài ở công viên, có một cậu bé đứng cạnh anh ta rất lâu mà không chịu đi. Anh thanh niên hỏi: “Cháu bé, sao cháu đứng đây mãi thế, có chuyện gì à?” Cậu bé đáp: “Cái ghế này vừa mới sơn xong, cháu muốn xem lúc chú đứng dậy sẽ trông như thế nào.”",
    "signalKeywords": [
      "câu cuối / 尾句笑点",
      "刚刷了油漆 (vừa mới quét sơn)"
    ],
    "options": [
      {
        "key": "A",
        "zh": "年轻人在睡觉",
        "vi": "Anh thanh niên đang ngủ"
      },
      {
        "key": "B",
        "zh": "椅子是小孩的",
        "vi": "Cái ghế là của cậu bé"
      },
      {
        "key": "C",
        "zh": "小孩想坐那个椅子",
        "vi": "Cậu bé muốn ngồi cái ghế đó"
      },
      {
        "key": "D",
        "zh": "椅子上刚刷了油漆",
        "vi": "Trên ghế vừa mới quét sơn"
      }
    ],
    "answer": "D",
    "trapAnalysisVi": "Đáp án D khớp chính xác câu chốt gây cười cuối bài (“这个椅子刚刷了油漆”). Bẫy A đánh tráo “休息” (nghỉ ngơi) thành “睡觉” (ngủ); B và C suy diễn sai từ chi tiết cậu bé đứng cạnh ghế."
  },
  {
    "id": "hsk6-p1-vd-2",
    "sourceTag": "Công Lược · Ví dụ 2",
    "subType": "argument",
    "topic": "Càng nhiều cơ hội càng dễ do dự",
    "transcriptZh": "机会并不是越多越好，当你的面前只有一条路时，或许你会坚定地走下去，最终到达目的地。但当你有很多机会时，或许你会与成功擦肩而过，因为你在很多时间里都在犹豫，而机会经常在犹豫中失掉。",
    "transcriptVi": "Cơ hội không phải cứ càng nhiều càng tốt. Khi trước mặt bạn chỉ có một con đường, có lẽ bạn sẽ kiên định bước tiếp và cuối cùng đến đích. Nhưng khi có quá nhiều cơ hội, có thể bạn sẽ lỡ mất thành công, vì bạn dành phần lớn thời gian để do dự, mà cơ hội thường vụt mất trong sự do dự ấy.",
    "signalKeywords": [
      "但 (nhưng)",
      "因为 (vì)",
      "而 (mà)"
    ],
    "options": [
      {
        "key": "A",
        "zh": "机会越多越好",
        "vi": "Cơ hội càng nhiều càng tốt"
      },
      {
        "key": "B",
        "zh": "做决定前要多思考",
        "vi": "Trước khi quyết định cần suy nghĩ kỹ"
      },
      {
        "key": "C",
        "zh": "机会越多越让人犹豫",
        "vi": "Cơ hội càng nhiều càng khiến người ta do dự"
      },
      {
        "key": "D",
        "zh": "犹豫有时候会带来好处",
        "vi": "Do dự đôi khi mang lại lợi ích"
      }
    ],
    "answer": "C",
    "trapAnalysisVi": "Đáp án C tóm tắt đúng vế chuyển ngoặt sau “但…因为…而…”. Bẫy A trái ngược hoàn toàn câu mở đầu (“并不是越多越好”); B không được nhắc tới; D ngược nghĩa bài (do dự làm mất cơ hội)."
  },
  {
    "id": "hsk6-p1-vd-3",
    "sourceTag": "Công Lược · Ví dụ 3",
    "subType": "exposition",
    "topic": "Khoáng chất và lợi ích của nước khoáng",
    "transcriptZh": "矿泉水是指未经污染，从地下深处自然涌出或人工开采所得的天然地下水。矿泉水富含人体所需的各种矿物质和微量元素，这些矿物质很容易被人体吸收，对人体生理功能有积极作用。",
    "transcriptVi": "Nước khoáng là nước ngầm tự nhiên chưa bị ô nhiễm, tự phun trào từ lòng đất sâu hoặc được khai thác nhân tạo. Nước khoáng giàu các khoáng chất và nguyên tố vi lượng cần thiết cho cơ thể, rất dễ hấp thu và có tác dụng tích cực đối với chức năng sinh lý của con người.",
    "signalKeywords": [
      "是指 (là chỉ)",
      "对…有积极作用 (có tác dụng tích cực)"
    ],
    "options": [
      {
        "key": "A",
        "zh": "少喝矿泉水好",
        "vi": "Uống ít nước khoáng thì tốt"
      },
      {
        "key": "B",
        "zh": "矿泉水有益健康",
        "vi": "Nước khoáng có lợi cho sức khỏe"
      },
      {
        "key": "C",
        "zh": "矿泉水不含矿物质",
        "vi": "Nước khoáng không chứa khoáng chất"
      },
      {
        "key": "D",
        "zh": "矿泉水对身体不好",
        "vi": "Nước khoáng không tốt cho cơ thể"
      }
    ],
    "answer": "B",
    "trapAnalysisVi": "Đáp án B diễn đạt lại câu cuối (“对人体生理功能有积极作用”). Bẫy A bịa thêm ý “ít uống”; C và D trái ngược trực tiếp nội dung bài."
  },
  {
    "id": "hsk6-p1-vd-4",
    "sourceTag": "Công Lược · Ví dụ 4",
    "subType": "newWord",
    "topic": "Giải nghĩa từ mới: Xuân Vận (春运)",
    "transcriptZh": "快到春节了，常常听到“春运”这个词，“春运”是什么意思呢？“春”就是指中国最传统的节日春节；“运”就是指“运输”。“春运”就是指春节期间的运输，主要包括火车、飞机、汽车等交通工具的运输情况。",
    "transcriptVi": "Sắp đến Tết Nguyên đán, ta thường nghe từ “Xuân vận”, vậy “Xuân vận” nghĩa là gì? “Xuân” chỉ lễ hội truyền thống nhất của Trung Quốc là Tết Nguyên đán; “vận” chỉ “vận tải”. “Xuân vận” chính là hoạt động vận chuyển trong dịp Tết, chủ yếu gồm tàu hỏa, máy bay, ô tô và các phương tiện giao thông khác.",
    "signalKeywords": [
      "是什么意思呢",
      "就是指 (chính là chỉ)"
    ],
    "options": [
      {
        "key": "A",
        "zh": "“春运”指火车运输",
        "vi": "“Xuân vận” chỉ vận tải đường sắt"
      },
      {
        "key": "B",
        "zh": "“春运”和汽车无关",
        "vi": "“Xuân vận” không liên quan đến ô tô"
      },
      {
        "key": "C",
        "zh": "“春运”指春节期间的运输",
        "vi": "“Xuân vận” chỉ việc vận tải dịp Tết"
      },
      {
        "key": "D",
        "zh": "“春运”的“春”指的是“春天”",
        "vi": "Chữ “Xuân” trong “Xuân vận” chỉ “mùa xuân”"
      }
    ],
    "answer": "C",
    "trapAnalysisVi": "Đáp án C khớp nguyên văn định nghĩa trong bài (“就是指春节期间的运输”). Bẫy A thu hẹp phạm vi chỉ còn tàu hỏa; B sai vì bài có nêu ô tô; D đánh tráo “春节” (Tết) thành “春天” (mùa xuân)."
  },
  {
    "id": "hsk6-p1-vd-5",
    "sourceTag": "Công Lược · Ví dụ 5",
    "subType": "news",
    "topic": "Tin thời tiết: Tuyết ngừng rơi ở Thẩm Dương",
    "transcriptZh": "沈阳持续一夜的皑皑大雪已于今天上午九时左右停止。目前沈阳天气晴朗，到处是一片银白的景象，孩子们欢快地在雪中嬉戏玩耍，人们在路边驻足欣赏雪景。",
    "transcriptVi": "Trận tuyết lớn trắng xóa kéo dài suốt đêm qua ở Thẩm Dương đã ngừng vào khoảng 9 giờ sáng nay. Hiện tại thời tiết Thẩm Dương quang đãng, khắp nơi phủ một màu trắng bạc, trẻ em vui đùa trong tuyết và người dân dừng chân ven đường ngắm cảnh tuyết.",
    "signalKeywords": [
      "câu đầu tin tức / 首句概括",
      "已于…停止 (đã ngừng vào lúc...)"
    ],
    "options": [
      {
        "key": "A",
        "zh": "雪停了",
        "vi": "Tuyết đã ngừng rơi"
      },
      {
        "key": "B",
        "zh": "天阴了",
        "vi": "Trời âm u rồi"
      },
      {
        "key": "C",
        "zh": "明天还会有雪",
        "vi": "Ngày mai vẫn sẽ có tuyết"
      },
      {
        "key": "D",
        "zh": "交通受到很大影响",
        "vi": "Giao thông bị ảnh hưởng lớn"
      }
    ],
    "answer": "A",
    "trapAnalysisVi": "Đáp án A lấy đúng thông tin cốt lõi ở câu đầu tin tức (“大雪已于今天上午九时左右停止”). Bẫy B trái với “天气晴朗”; C và D là thông tin bịa đặt không hề xuất hiện trong bài."
  },
  {
    "id": "hsk6-p1-ex1-1",
    "sourceTag": "Công Lược · Luyện tập 1.1",
    "subType": "joke",
    "topic": "Chuyện hài: Kẻ ăn xin giả tàn tật",
    "transcriptZh": "一位太太看到一个乞讨的瘸子，拿出几个硬币给他，并同情地说：“你的腿有毛病，一定不好受，如果是瞎子，肯定更可怜。”“没错，太太。”乞丐说：“我从前扮瞎子时，常常收到假币。”",
    "transcriptVi": "Một phu nhân thấy người ăn xin bị què bèn lấy vài đồng xu cho ông ta rồi đồng cảm nói: “Chân ông có tật chắc khó chịu lắm, nếu bị mù thì còn đáng thương hơn.” Người ăn xin đáp: “Đúng vậy thưa bà, trước đây lúc tôi đóng giả người mù, tôi toàn nhận phải tiền giả.”",
    "signalKeywords": [
      "câu cuối / 尾句反转",
      "扮瞎子 (đóng giả người mù)"
    ],
    "options": [
      {
        "key": "A",
        "zh": "太太被乞丐骗了",
        "vi": "Người phụ nữ bị kẻ ăn xin lừa"
      },
      {
        "key": "B",
        "zh": "乞丐是一个瘸子",
        "vi": "Kẻ ăn xin là một người què"
      },
      {
        "key": "C",
        "zh": "乞丐以前是一个瞎子",
        "vi": "Kẻ ăn xin trước đây bị mù"
      },
      {
        "key": "D",
        "zh": "太太给乞丐的是假币",
        "vi": "Tiền bà ta cho là tiền giả"
      }
    ],
    "answer": "A",
    "trapAnalysisVi": "Chữ “扮瞎子” (đóng giả người mù) ở câu cuối chứng tỏ gã ăn xin chuyên giả tàn tật để lừa tiền người qua đường, nên B và C đều là bẫy nghe bề mặt, còn D nhầm bối cảnh nhận tiền giả trước kia."
  },
  {
    "id": "hsk6-p1-ex1-2",
    "sourceTag": "Công Lược · Luyện tập 1.2",
    "subType": "joke",
    "topic": "Chuyện hài: Quên mang bữa sáng lên máy bay",
    "transcriptZh": "空姐向乘客广播：“请大家扣好安全带。飞机马上就要起飞了。”飞机起飞后，喇叭里又传来空姐的声音：“请将安全带扣紧一些。很抱歉地告诉大家，今天我们忘记将早餐运上飞机了。”",
    "transcriptVi": "Tiếp viên hàng không phát loa thông báo: “Xin quý khách cài dây an toàn, máy bay sắp cất cánh.” Sau khi cất cánh, loa lại vang lên giọng tiếp viên: “Xin quý khách thắt chặt dây an toàn thêm chút nữa. Rất xin lỗi phải thông báo, hôm nay chúng tôi quên đưa bữa sáng lên máy bay rồi.”",
    "signalKeywords": [
      "很抱歉 (rất xin lỗi)",
      "忘记 (quên)"
    ],
    "options": [
      {
        "key": "A",
        "zh": "乘客在等飞机",
        "vi": "Hành khách đang đợi máy bay"
      },
      {
        "key": "B",
        "zh": "飞机出了事故",
        "vi": "Máy bay gặp sự cố"
      },
      {
        "key": "C",
        "zh": "飞机在中午起飞",
        "vi": "Máy bay cất cánh vào buổi trưa"
      },
      {
        "key": "D",
        "zh": "空姐犯了错误",
        "vi": "Tiếp viên hàng không mắc lỗi"
      }
    ],
    "answer": "D",
    "trapAnalysisVi": "Câu cuối “忘记将早餐运上飞机了” cho thấy lỗi sơ suất thuộc về phía tổ bay/tiếp viên (ý hài: thắt chặt dây an toàn giống thắt lưng vì không có gì ăn). Bẫy A sai vì máy bay đã cất cánh; B phóng đại thành sự cố; C sai vì bài nhắc “早餐” (bữa sáng)."
  },
  {
    "id": "hsk6-p1-ex1-3",
    "sourceTag": "Công Lược · Luyện tập 1.3",
    "subType": "joke",
    "topic": "Chuyện hài: Uống thuốc ngủ ngủ liền hai ngày",
    "transcriptZh": "小赵最近老失眠，就请医生给他开了点安眠药。周日晚上，他吃了安眠药，结果早上闹钟没响就醒了。到办公室后，小赵告诉老板：“今天闹钟没响我就起床了。”老板怒吼道：“很好啊，可你周一、周二哪儿去了？”",
    "transcriptVi": "Gần đây Tiểu Triệu hay mất ngủ nên nhờ bác sĩ kê ít thuốc ngủ. Tối Chủ nhật anh uống thuốc, kết quả sáng ra chưa cần chuông báo thức reo đã tỉnh. Đến văn phòng, Tiểu Triệu khoe với sếp: “Hôm nay chuông chưa kêu mà em đã dậy rồi.” Sếp gầm lên: “Giỏi lắm, thế thứ Hai với thứ Ba cậu biến đi đâu?”",
    "signalKeywords": [
      "周日晚上 (tối Chủ nhật)",
      "周一、周二哪儿去了 (thứ Hai, thứ Ba đi đâu)"
    ],
    "options": [
      {
        "key": "A",
        "zh": "小赵的闹钟坏了",
        "vi": "Đồng hồ báo thức của Tiểu Triệu hỏng"
      },
      {
        "key": "B",
        "zh": "小赵连着睡了两天",
        "vi": "Tiểu Triệu ngủ liền hai ngày"
      },
      {
        "key": "C",
        "zh": "老板喜欢乱发脾气",
        "vi": "Sếp thích nổi nóng vô cớ"
      },
      {
        "key": "D",
        "zh": "小赵的失眠没有治好",
        "vi": "Chứng mất ngủ của Tiểu Triệu chưa khỏi"
      }
    ],
    "answer": "B",
    "trapAnalysisVi": "Uống thuốc tối Chủ nhật nhưng đến thứ Tư mới đi làm (vắng thứ Hai và thứ Ba), suy ra Tiểu Triệu đã ngủ li bì suốt 2 ngày. A, C, D đều hiểu sai nguyên nhân sếp nổi giận."
  },
  {
    "id": "hsk6-p1-ex1-4",
    "sourceTag": "Công Lược · Luyện tập 1.4",
    "subType": "joke",
    "topic": "Chuyện hài: Xin nghỉ phép để khỏi dọn nhà",
    "transcriptZh": "小王对他的老板说：“明天我得帮我太太干一些打扫房子的重活，想请一天的假。”老板回答：“抱歉，我不能准你放假，我们人手不够。”小王高兴地说：“谢谢，老板，我知道这事指望您准成。”",
    "transcriptVi": "Tiểu Vương nói với sếp: “Ngày mai tôi phải giúp vợ làm mấy việc nặng dọn dẹp nhà cửa, muốn xin nghỉ một ngày.” Sếp đáp: “Xin lỗi, tôi không thể cho cậu nghỉ, chúng ta đang thiếu người.” Tiểu Vương vui vẻ nói: “Cảm ơn sếp, tôi biết chuyện này trông cậy vào sếp là chắc chắn được mà.”",
    "signalKeywords": [
      "高兴地说 (vui vẻ nói)",
      "指望您准成 (trông cậy vào sếp)"
    ],
    "options": [
      {
        "key": "A",
        "zh": "小王对他的老板很不满",
        "vi": "Tiểu Vương rất bất mãn với sếp"
      },
      {
        "key": "B",
        "zh": "小王希望老板准他放假",
        "vi": "Tiểu Vương mong sếp cho mình nghỉ"
      },
      {
        "key": "C",
        "zh": "小王想给不上班找个借口",
        "vi": "Tiểu Vương muốn tìm cớ nghỉ làm"
      },
      {
        "key": "D",
        "zh": "小王不想帮妻子打扫房子",
        "vi": "Tiểu Vương không muốn giúp vợ dọn nhà"
      }
    ],
    "answer": "D",
    "trapAnalysisVi": "Sếp từ chối cho nghỉ nhưng Tiểu Vương lại vui mừng cảm ơn, chứng tỏ anh ta cố tình xin nghỉ để bị từ chối nhằm trốn việc dọn nhà cho vợ. Bẫy B và C đảo ngược hoàn toàn động cơ thật của Tiểu Vương."
  },
  {
    "id": "hsk6-p1-ex1-5",
    "sourceTag": "Công Lược · Luyện tập 1.5",
    "subType": "joke",
    "topic": "Chuyện hài: Người lính giả điên tìm giấy xuất ngũ",
    "transcriptZh": "将军发现他手下一名士兵行为古怪，他会捡起自己找到的每张纸，皱皱眉说“不是它”然后把它放下。这样持续了一段时间后，将军认定士兵神经错乱，就给他开了张退伍证明。士兵拿起证明笑着说：“就是它。”",
    "transcriptVi": "Vị tướng phát hiện một người lính dưới quyền có hành vi kỳ quặc: anh ta nhặt từng tờ giấy tìm được, nhíu mày nói “Không phải nó” rồi đặt xuống. Kéo dài một thời gian, vị tướng kết luận anh lính bị rối loạn thần kinh nên cấp cho anh ta giấy xuất ngũ. Anh lính cầm tờ giấy cười nói: “Chính là nó.”",
    "signalKeywords": [
      "笑着说：“就是它。” (cười nói: Chính là nó)"
    ],
    "options": [
      {
        "key": "A",
        "zh": "士兵的精神不太正常",
        "vi": "Tinh thần người lính không bình thường"
      },
      {
        "key": "B",
        "zh": "士兵想早点退伍回家",
        "vi": "Người lính muốn sớm xuất ngũ về nhà"
      },
      {
        "key": "C",
        "zh": "士兵向将军提出要退伍",
        "vi": "Người lính đề nghị vị tướng cho xuất ngũ"
      },
      {
        "key": "D",
        "zh": "士兵要找一张重要的纸",
        "vi": "Người lính muốn tìm một tờ giấy quan trọng"
      }
    ],
    "answer": "B",
    "trapAnalysisVi": "Hành động nhặt giấy chỉ là màn kịch để được cấp giấy xuất ngũ. Bẫy A là nhận định sai lầm của vị tướng; C sai vì anh ta không hề mở lời xin; D hiểu theo nghĩa đen."
  },
  {
    "id": "hsk6-p1-ex2-1",
    "sourceTag": "Công Lược · Luyện tập 2.1",
    "subType": "argument",
    "topic": "Đặc điểm và tiện ích của du lịch du thuyền",
    "transcriptZh": "邮轮旅游被游客认为是目前最轻松、自由、休闲的旅游方式——不必担心旅途疲劳，即使是在路上，也可以随时享受阳光、大海、泳池和各国美食，船上的电影和各类讲座让人挑花眼，其价格也比较平民化。",
    "transcriptVi": "Du lịch du thuyền được du khách đánh giá là hình thức du lịch nhẹ nhàng, tự do và thư giãn nhất hiện nay: không lo mệt mỏi đường dài, ngay khi đang di chuyển vẫn có thể tận hưởng nắng gió, biển cả, hồ bơi, ẩm thực các nước; phim ảnh và các buổi tọa đàm trên tàu nhiều đến hoa mắt, giá cả lại khá bình dân.",
    "signalKeywords": [
      "即使…也… (ngay cả khi... cũng)",
      "电影和各类讲座 (phim ảnh và các buổi tọa đàm)"
    ],
    "options": [
      {
        "key": "A",
        "zh": "邮轮旅游大受中国游客欢迎",
        "vi": "Du lịch du thuyền rất được khách Trung Quốc ưa chuộng"
      },
      {
        "key": "B",
        "zh": "邮轮旅游的价格相对较高",
        "vi": "Giá du lịch du thuyền tương đối cao"
      },
      {
        "key": "C",
        "zh": "邮轮上安排了各种娱乐活动",
        "vi": "Trên du thuyền có sắp xếp nhiều hoạt động giải trí"
      },
      {
        "key": "D",
        "zh": "邮轮旅游的日程安排比较紧",
        "vi": "Lịch trình du lịch du thuyền khá dày đặc"
      }
    ],
    "answer": "C",
    "trapAnalysisVi": "Bài liệt kê hồ bơi, ẩm thực, phim ảnh, tọa đàm trên tàu nên C chính xác. Bẫy A thêm từ “中国游客” (không có trong bài); B ngược với “价格也比较平民化”; D ngược với “最轻松、自由、休闲”."
  },
  {
    "id": "hsk6-p1-ex2-2",
    "sourceTag": "Công Lược · Luyện tập 2.2",
    "subType": "argument",
    "topic": "Thái độ quyết định cuộc sống",
    "transcriptZh": "态度就像磁铁，我们的思想总是受到它的吸引。虽然我们无法调整环境来完全适应自己的生活，但可以调整态度来适应一切的环境。我们的生活并不是全部由生命中所发生的事所决定，而是由面对生命的态度与心灵看待事物的态度来决定。",
    "transcriptVi": "Thái độ giống như thỏi nam châm, tư tưởng của chúng ta luôn bị nó thu hút. Tuy không thể điều chỉnh hoàn cảnh để thích nghi hoàn toàn với cuộc sống, nhưng ta có thể điều chỉnh thái độ để thích nghi với mọi hoàn cảnh. Cuộc sống của chúng ta không hoàn toàn do những biến cố xảy ra quyết định, mà do thái độ đối diện với cuộc đời và cách tâm hồn nhìn nhận sự việc quyết định.",
    "signalKeywords": [
      "但 (nhưng)",
      "不是…而是… (không phải... mà là)"
    ],
    "options": [
      {
        "key": "A",
        "zh": "态度决定我们的生活",
        "vi": "Thái độ quyết định cuộc sống của chúng ta"
      },
      {
        "key": "B",
        "zh": "思想像磁铁一样吸引着我们",
        "vi": "Tư tưởng hút chúng ta như nam châm"
      },
      {
        "key": "C",
        "zh": "我们可以改变环境适应生活",
        "vi": "Chúng ta có thể thay đổi môi trường để thích nghi cuộc sống"
      },
      {
        "key": "D",
        "zh": "生命中发生的事情决定态度",
        "vi": "Những việc xảy ra trong đời quyết định thái độ"
      }
    ],
    "answer": "A",
    "trapAnalysisVi": "Cấu trúc “不是…而是…” ở câu cuối khẳng định thái độ quyết định cuộc sống (A). Bẫy B tráo chủ ngữ (“态度” bị tráo thành “思想”); C trái với “无法调整环境”; D đảo ngược quan hệ nhân quả."
  },
  {
    "id": "hsk6-p1-ex2-3",
    "sourceTag": "Công Lược · Luyện tập 2.3",
    "subType": "argument",
    "topic": "Âm thanh nơi công cộng ở Trung Quốc",
    "transcriptZh": "中国公共场所的声音，跟中国的美食一样丰富惊人。从学校播放的《运动员进行曲》，到孩子们的嬉闹声，到公园里老人们练太极拳的音乐。虽然外国人很难理解，但在中国人听来，这些声音充满了美好的生活气息。",
    "transcriptVi": "Âm thanh ở nơi công cộng Trung Quốc phong phú đến kinh ngạc chẳng kém gì ẩm thực Trung Hoa: từ khúc “Hành khúc vận động viên” phát ở trường học, tiếng trẻ nhỏ nô đùa, đến nhạc tập Thái cực quyền của người già trong công viên. Tuy người nước ngoài khó hiểu, nhưng với người Trung Quốc, những âm thanh ấy tràn đầy hơi thở cuộc sống tươi đẹp.",
    "signalKeywords": [
      "虽然…但… (tuy... nhưng)",
      "充满…生活气息 (tràn đầy hơi thở cuộc sống)"
    ],
    "options": [
      {
        "key": "A",
        "zh": "中国的公共场所很热闹",
        "vi": "Nơi công cộng ở Trung Quốc rất náo nhiệt"
      },
      {
        "key": "B",
        "zh": "外国人对这些声音很习惯",
        "vi": "Người nước ngoài rất quen với những âm thanh này"
      },
      {
        "key": "C",
        "zh": "中国的公共场所充满噪音",
        "vi": "Nơi công cộng Trung Quốc đầy tiếng ồn"
      },
      {
        "key": "D",
        "zh": "公共场所不应该播放音乐",
        "vi": "Nơi công cộng không nên mở nhạc"
      }
    ],
    "answer": "A",
    "trapAnalysisVi": "Đoạn văn mô tả nhiều âm thanh sinh hoạt phong phú và tích cực -> A (“rất náo nhiệt”). Bẫy B trái với “外国人很难理解”; C đánh giá tiêu cực là “tiếng ồn” trái với “美好的生活气息”; D bịa ý khuyên bảo."
  },
  {
    "id": "hsk6-p1-ex2-4",
    "sourceTag": "Công Lược · Luyện tập 2.4",
    "subType": "argument",
    "topic": "Phê bình người khác cần khéo léo giữ thể diện",
    "transcriptZh": "每个人都有尊严，即使明明知道自己做错了事，内心深处也渴望别人能给自己留面子。所以，我们在批评别人时，应该尽量把话说得委婉一些，不伤害他人的自尊。这样，人们在接受我们意见的同时，还会心存感激。",
    "transcriptVi": "Ai cũng có lòng tự trọng, ngay cả khi biết rõ mình làm sai, sâu thẳm trong lòng vẫn mong người khác chừa cho mình chút thể diện. Vì vậy, khi phê bình người khác, chúng ta nên cố gắng nói uyển chuyển một chút để không làm tổn thương tự tôn của họ. Như thế, mọi người vừa tiếp thu ý kiến vừa cảm thấy biết ơn.",
    "signalKeywords": [
      "所以 (vì vậy)",
      "委婉一些 (uyển chuyển một chút)"
    ],
    "options": [
      {
        "key": "A",
        "zh": "批评别人不要太直接",
        "vi": "Phê bình người khác đừng quá thẳng thừng"
      },
      {
        "key": "B",
        "zh": "很多人不愿承认错误",
        "vi": "Nhiều người không muốn nhận lỗi"
      },
      {
        "key": "C",
        "zh": "很多人批评别人太严厉",
        "vi": "Nhiều người phê bình người khác quá nghiêm khắc"
      },
      {
        "key": "D",
        "zh": "不要太看重自己的尊严",
        "vi": "Đừng quá coi trọng lòng tự trọng của bản thân"
      }
    ],
    "answer": "A",
    "trapAnalysisVi": "Câu sau từ khóa “所以” đưa ra luận điểm chính: “把话说得委婉一些” đồng nghĩa với “不要太直接” (A). Bẫy B sai vì bài nói người ta “明明知道自己做错了事”; C không được đề cập; D trái ý bài."
  },
  {
    "id": "hsk6-p1-ex2-5",
    "sourceTag": "Công Lược · Luyện tập 2.5",
    "subType": "argument",
    "topic": "Bữa tối quá thịnh soạn gây béo phì",
    "transcriptZh": "有调查显示，90%的肥胖者都是因为晚餐吃得太好。对上班族来说，常常是早餐不吃，午餐马虎，晚餐丰盛，但专家认为，正是这样的不良生活方式才导致了胖子们不断出现。",
    "transcriptVi": "Một khảo sát cho thấy 90% người béo phì đều do ăn tối quá thịnh soạn. Với dân văn phòng, thường là sáng nhịn, trưa qua loa, tối thịnh soạn, nhưng chuyên gia cho rằng chính lối sống thiếu lành mạnh này đã khiến số người béo ngày càng tăng.",
    "signalKeywords": [
      "但专家认为 (nhưng chuyên gia cho rằng)",
      "90%的肥胖者…晚餐吃得太好"
    ],
    "options": [
      {
        "key": "A",
        "zh": "上班族经常不吃晚餐",
        "vi": "Dân văn phòng thường xuyên không ăn tối"
      },
      {
        "key": "B",
        "zh": "晚餐不能吃得太丰盛",
        "vi": "Bữa tối không nên ăn quá thịnh soạn"
      },
      {
        "key": "C",
        "zh": "午餐应该吃得简单一点",
        "vi": "Bữa trưa nên ăn đơn giản một chút"
      },
      {
        "key": "D",
        "zh": "90%的肥胖者不吃早餐",
        "vi": "90% người béo phì không ăn sáng"
      }
    ],
    "answer": "B",
    "trapAnalysisVi": "Kết hợp câu đầu (90% béo phì do ăn tối quá ngon/nhiều) và nhận định của chuyên gia sau “但”, đáp án rút ra là B. Bẫy A ngược với “晚餐丰盛”; C trái ý (ăn trưa qua loa là thói quen xấu); D ghép nhầm số liệu 90% vào bữa sáng."
  },
  {
    "id": "hsk6-p1-ex3-1",
    "sourceTag": "Công Lược · Luyện tập 3.1",
    "subType": "exposition",
    "topic": "Cách uống nước khoa học: Không đợi khát mới uống",
    "transcriptZh": "很多人认为不渴就可以不用补水，专家告诉我们：并不是口渴时才需要喝水，当觉得口渴时表明身体已经是缺水的状态了，所以正确的喝水方式就是平常要多补充水分，等口渴才喝就来不及了。",
    "transcriptVi": "Nhiều người cho rằng không khát thì không cần bổ sung nước, chuyên gia cho biết: không phải chỉ khi khát mới cần uống, cảm thấy khát nghĩa là cơ thể đã ở trạng thái thiếu nước rồi, vì vậy cách uống đúng là bình thường phải bổ sung nước nhiều, đợi khát mới uống thì không kịp nữa.",
    "signalKeywords": [
      "并不是 (không phải là)",
      "所以 (vì vậy)"
    ],
    "options": [
      {
        "key": "A",
        "zh": "不渴时不要喝水",
        "vi": "Khi không khát thì đừng uống nước"
      },
      {
        "key": "B",
        "zh": "运动前不要多喝水",
        "vi": "Trước khi vận động đừng uống nhiều nước"
      },
      {
        "key": "C",
        "zh": "平时多喝水很重要",
        "vi": "Bình thường uống nhiều nước rất quan trọng"
      },
      {
        "key": "D",
        "zh": "每天应该喝8杯水",
        "vi": "Mỗi ngày nên uống 8 cốc nước"
      }
    ],
    "answer": "C",
    "trapAnalysisVi": "Câu sau “所以” nhấn mạnh bình thường nên bổ sung nhiều nước (C). Bẫy A là quan niệm sai bị bác bỏ ở đầu bài; B và D là thông tin ngoài bài (vô trung sinh hữu)."
  },
  {
    "id": "hsk6-p1-ex3-2",
    "sourceTag": "Công Lược · Luyện tập 3.2",
    "subType": "exposition",
    "topic": "Giới thiệu thành phố du lịch Quế Lâm",
    "transcriptZh": "桂林位于广西东北部，它拥有甲天下的山水风光、悠久的历史文化、多彩的民族风情、一流的生态环境和独特的城市风貌。桂林是一个适合人类居住的城市，一个可以满足现代人多元化旅游需求的国际旅游城市。",
    "transcriptVi": "Quế Lâm nằm ở đông bắc Quảng Tây, sở hữu phong cảnh non nước đệ nhất thiên hạ, lịch sử văn hóa lâu đời, bản sắc dân tộc đa dạng, môi trường sinh thái hàng đầu và diện mạo đô thị độc đáo. Quế Lâm là thành phố đáng sống và là thành phố du lịch quốc tế đáp ứng nhu cầu du lịch đa dạng của người hiện đại.",
    "signalKeywords": [
      "câu cuối / 尾句总结",
      "国际旅游城市 (thành phố du lịch quốc tế)"
    ],
    "options": [
      {
        "key": "A",
        "zh": "桂林的历史不长",
        "vi": "Lịch sử Quế Lâm không dài"
      },
      {
        "key": "B",
        "zh": "桂林在广西南部",
        "vi": "Quế Lâm ở phía nam Quảng Tây"
      },
      {
        "key": "C",
        "zh": "桂林经济比较落后",
        "vi": "Kinh tế Quế Lâm tương đối lạc hậu"
      },
      {
        "key": "D",
        "zh": "桂林是一个旅游城市",
        "vi": "Quế Lâm là một thành phố du lịch"
      }
    ],
    "answer": "D",
    "trapAnalysisVi": "Câu cuối khẳng định Quế Lâm là “国际旅游城市” (D). Bẫy A ngược với “悠久的历史文化”; B tráo phương vị “东北部” thành “南部”; C không hề đề cập."
  },
  {
    "id": "hsk6-p1-ex3-3",
    "sourceTag": "Công Lược · Luyện tập 3.3",
    "subType": "exposition",
    "topic": "Không nên rửa mặt quá nhiều lần",
    "transcriptZh": "洗脸用品只能清洁皮肤表面的脏东西，皮肤油脂分泌过多的问题，要通过调节皮肤的整体状态才能缓解改善，单靠洗脸是远远不够的。过于频繁的清洁不但会让皮肤更干燥，还会让出油情况更严重。",
    "transcriptVi": "Sản phẩm rửa mặt chỉ làm sạch bụi bẩn trên bề mặt da; vấn đề da tiết quá nhiều dầu phải điều chỉnh trạng thái tổng thể của da mới cải thiện được, chỉ rửa mặt thôi là chưa đủ. Làm sạch quá thường xuyên không những khiến da khô hơn mà còn làm tình trạng đổ dầu nghiêm trọng hơn.",
    "signalKeywords": [
      "不但…还会… (không những... mà còn)",
      "过于频繁 (quá thường xuyên)"
    ],
    "options": [
      {
        "key": "A",
        "zh": "出油过多的问题无法解决",
        "vi": "Vấn đề đổ dầu nhiều không thể giải quyết"
      },
      {
        "key": "B",
        "zh": "清洁皮肤的次数不能太多",
        "vi": "Số lần làm sạch da không được quá nhiều"
      },
      {
        "key": "C",
        "zh": "洗脸能调节皮肤的整体状态",
        "vi": "Rửa mặt có thể điều chỉnh trạng thái tổng thể của da"
      },
      {
        "key": "D",
        "zh": "洗脸用品对清洁皮肤没有用",
        "vi": "Sản phẩm rửa mặt vô dụng với việc làm sạch da"
      }
    ],
    "answer": "B",
    "trapAnalysisVi": "Câu cuối cảnh báo “过于频繁的清洁” gây khô và đổ dầu nặng hơn -> số lần rửa mặt không được quá nhiều (B). Bẫy A quá tuyệt đối (bài nói có thể cải thiện bằng cách điều chỉnh tổng thể); C và D sai lệch thông tin chi tiết."
  },
  {
    "id": "hsk6-p1-ex3-4",
    "sourceTag": "Công Lược · Luyện tập 3.4",
    "subType": "exposition",
    "topic": "Tổng quan về thành phố Côn Minh",
    "transcriptZh": "云南省省会昆明是云南省唯一的特大城市，也是中国西部第四大城市。全市常住人口629万，其中汉族占86.52%，各少数民族占13.48%。昆明是著名的“春城”，气候宜人，四季如春，市民的平均预期寿命长达76岁。",
    "transcriptVi": "Côn Minh, thủ phủ tỉnh Vân Nam, là đô thị đặc biệt lớn duy nhất của tỉnh Vân Nam và là thành phố lớn thứ tư miền Tây Trung Quốc. Dân số thường trú 6,29 triệu người, trong đó người Hán chiếm 86,52%, các dân tộc thiểu số chiếm 13,48%. Côn Minh nổi tiếng là “Xuân thành” với khí hậu dễ chịu quanh năm như mùa xuân, tuổi thọ kỳ vọng trung bình của người dân lên tới 76 tuổi.",
    "signalKeywords": [
      "长达76岁 (lên tới 76 tuổi)",
      "四季如春 (bốn mùa như xuân)"
    ],
    "options": [
      {
        "key": "A",
        "zh": "昆明的夏天很炎热",
        "vi": "Mùa hè ở Côn Minh rất nóng bức"
      },
      {
        "key": "B",
        "zh": "昆明市民比较长寿",
        "vi": "Người dân Côn Minh sống khá thọ"
      },
      {
        "key": "C",
        "zh": "昆明的城市规模不大",
        "vi": "Quy mô thành phố Côn Minh không lớn"
      },
      {
        "key": "D",
        "zh": "昆明以少数民族为主",
        "vi": "Côn Minh chủ yếu là dân tộc thiểu số"
      }
    ],
    "answer": "B",
    "trapAnalysisVi": "Cụm “平均预期寿命长达76岁” ở câu cuối nhấn mạnh tuổi thọ cao (B). Bẫy A ngược với “四季如春”; C ngược với “特大城市”; D đảo ngược tỷ lệ (người Hán chiếm tới 86,52%)."
  },
  {
    "id": "hsk6-p1-ex3-5",
    "sourceTag": "Công Lược · Luyện tập 3.5",
    "subType": "exposition",
    "topic": "Mẹo gửi CV xin việc chuẩn chỉnh",
    "transcriptZh": "发一份好简历，首先要在发简历的邮件标题上注明姓名、学校、专业和应聘职位。简历要简洁，一般在两页以内，并附上求职信。简历要美观，有基本个人信息，个人优势要用特殊字体突出显示。",
    "transcriptVi": "Để gửi một bản CV tốt, trước tiên cần ghi rõ họ tên, trường, chuyên ngành và vị trí ứng tuyển ở tiêu đề email. CV phải súc tích, thường trong vòng hai trang và đính kèm thư xin việc. CV cần đẹp mắt, có thông tin cá nhân cơ bản, điểm mạnh cá nhân nên dùng phông chữ đặc biệt để làm nổi bật.",
    "signalKeywords": [
      "两页以内 (trong vòng 2 trang)",
      "并附上求职信 (và đính kèm thư xin việc)"
    ],
    "options": [
      {
        "key": "A",
        "zh": "简历最好写两页以上",
        "vi": "CV tốt nhất viết trên hai trang"
      },
      {
        "key": "B",
        "zh": "简历的字体最重要",
        "vi": "Phông chữ của CV là quan trọng nhất"
      },
      {
        "key": "C",
        "zh": "简历最好和求职信一起发",
        "vi": "CV tốt nhất gửi cùng thư xin việc"
      },
      {
        "key": "D",
        "zh": "邮件标题应标明性别和年龄",
        "vi": "Tiêu đề email nên ghi rõ giới tính và tuổi"
      }
    ],
    "answer": "C",
    "trapAnalysisVi": "Chi tiết “并附上求职信” tương ứng đáp án C. Bẫy A đổi “以内” (trong vòng) thành “以上” (trên); B phóng đại chi tiết phông chữ đặc biệt; D thay đổi nội dung tiêu đề email."
  },
  {
    "id": "hsk6-p1-ex4-1",
    "sourceTag": "Công Lược · Luyện tập 4.1",
    "subType": "newWord",
    "topic": "Giải thích đặc điểm của “người thuận tay trái” (左撇子)",
    "transcriptZh": "“左撇子”是指惯用左手的人。大脑对手的控制是交叉的，右脑与抽象思维相关联，所以左撇子意味着他们的抽象思维比较发达。世界上左撇子名人数不胜数，他们向世界证明了开发右脑的重要性。",
    "transcriptVi": "“Tả phiết tử” là chỉ người quen dùng tay trái. Não bộ điều khiển tay theo cơ chế bắt chéo, não phải liên quan đến tư duy trừu tượng, nên thuận tay trái đồng nghĩa với việc tư duy trừu tượng của họ khá phát triển. Trên thế giới có vô số danh nhân thuận tay trái, họ đã chứng minh cho thế giới tầm quan trọng của việc khai thác não phải.",
    "signalKeywords": [
      "是指 (là chỉ)",
      "所以…意味着 (vì vậy... có nghĩa là)"
    ],
    "options": [
      {
        "key": "A",
        "zh": "右脑管理形象思维",
        "vi": "Não phải quản lý tư duy hình tượng"
      },
      {
        "key": "B",
        "zh": "开发右脑就会成功",
        "vi": "Khai thác não phải ắt sẽ thành công"
      },
      {
        "key": "C",
        "zh": "左撇子的右脑很发达",
        "vi": "Não phải của người thuận tay trái rất phát triển"
      },
      {
        "key": "D",
        "zh": "左撇子比一般人聪明",
        "vi": "Người thuận tay trái thông minh hơn người thường"
      }
    ],
    "answer": "C",
    "trapAnalysisVi": "Não điều khiển chéo nên người thuận tay trái dùng não phải nhiều -> não phải phát triển (C). Bẫy A tráo “抽象思维” thành “形象思维”; B và D suy diễn tuyệt đối hóa không có trong bài."
  },
  {
    "id": "hsk6-p1-ex4-2",
    "sourceTag": "Công Lược · Luyện tập 4.2",
    "subType": "newWord",
    "topic": "Khái niệm mới: “Người hai bữa rưỡi” (两餐半人)",
    "transcriptZh": "随着人们生活节奏的日益加快，不少人发现吃渐渐从享受变成负担。特别是很多年轻人，一日三餐经常就是胡乱吃吃。如今，这样的人被称为“两餐半人”。",
    "transcriptVi": "Cùng với nhịp sống ngày càng nhanh, không ít người thấy việc ăn uống dần biến từ sự hưởng thụ thành gánh nặng. Đặc biệt là nhiều bạn trẻ, ngày ba bữa thường chỉ ăn qua loa cho xong. Ngày nay, những người như vậy được gọi là “người hai bữa rưỡi”.",
    "signalKeywords": [
      "胡乱吃吃 (ăn uống qua loa)",
      "被称为 (được gọi là)"
    ],
    "options": [
      {
        "key": "A",
        "zh": "很多人吃饭很随便",
        "vi": "Nhiều người ăn uống rất qua loa, tùy tiện"
      },
      {
        "key": "B",
        "zh": "很多人不喜欢吃饭",
        "vi": "Nhiều người không thích ăn cơm"
      },
      {
        "key": "C",
        "zh": "年轻人喜欢乱吃东西",
        "vi": "Giới trẻ thích ăn linh tinh"
      },
      {
        "key": "D",
        "zh": "不少人一天只吃两顿饭",
        "vi": "Không ít người một ngày chỉ ăn hai bữa"
      }
    ],
    "answer": "A",
    "trapAnalysisVi": "Cụm “胡乱吃吃” trong ngữ cảnh nhịp sống nhanh mang nghĩa ăn uống qua loa cho xong bữa -> A (“很随便”). Bẫy C bóp méo “胡乱吃吃” thành “ăn bừa bãi”; D hiểu máy móc từ “两餐半” thành “chỉ ăn hai bữa”."
  },
  {
    "id": "hsk6-p1-ex4-3",
    "sourceTag": "Công Lược · Luyện tập 4.3",
    "subType": "newWord",
    "topic": "Khái niệm mới: “Du lịch trao đổi chỗ ở” (交换游)",
    "transcriptZh": "现在有很多网友喜欢“交换游”，即在网上找一位伙伴，去对方城市旅游由对方提供免费住所，一般是家或租住的房子。下次对方来自己的城市享受相同的待遇。这种旅游方式不仅省钱，还能增长见识，结交新朋友。",
    "transcriptVi": "Hiện nay nhiều cư dân mạng thích “du lịch trao đổi”, tức tìm một người bạn qua mạng, khi đến thành phố của đối phương du lịch sẽ được đối phương cung cấp chỗ ở miễn phí, thường là nhà riêng hoặc nhà thuê. Lần sau đối phương đến thành phố của mình cũng hưởng đãi ngộ tương tự. Cách du lịch này vừa tiết kiệm vừa mở mang kiến thức, kết bạn mới.",
    "signalKeywords": [
      "即 (tức là)",
      "提供免费住所 (cung cấp chỗ ở miễn phí)"
    ],
    "options": [
      {
        "key": "A",
        "zh": "交换游伙伴相互间很熟悉",
        "vi": "Bạn đồng hành du lịch trao đổi rất quen biết nhau"
      },
      {
        "key": "B",
        "zh": "交换游伙伴要负责当导游",
        "vi": "Bạn du lịch trao đổi phải làm hướng dẫn viên"
      },
      {
        "key": "C",
        "zh": "交换游伙伴要负担住宿费",
        "vi": "Bạn du lịch trao đổi phải chịu tiền chỗ ở"
      },
      {
        "key": "D",
        "zh": "交换游伙伴相互交换住处",
        "vi": "Bạn du lịch trao đổi hoán đổi chỗ ở cho nhau"
      }
    ],
    "answer": "D",
    "trapAnalysisVi": "Định nghĩa sau chữ “即” giải thích rõ hai bên cung cấp chỗ ở cho nhau khi sang thành phố của nhau -> D. Bẫy A sai vì tìm bạn trên mạng để kết bạn mới; B bịa thông tin; C ngược với “免费住所”."
  },
  {
    "id": "hsk6-p1-ex4-4",
    "sourceTag": "Công Lược · Luyện tập 4.4",
    "subType": "newWord",
    "topic": "Giới thiệu nền tảng mới: Weibo (微博)",
    "transcriptZh": "微博是一种通过网络和手机更新、分享信息的平台。相比传统博客，篇幅140字左右的微博对用户的技术和语言能力的要求没那么高。微博正在成为人们分享资讯、社交甚至是产品推销的平台，迅速改变着人们的生活。",
    "transcriptVi": "Weibo là nền tảng cập nhật và chia sẻ thông tin qua mạng và điện thoại di động. So với blog truyền thống, Weibo có độ dài khoảng 140 chữ không đòi hỏi quá cao về kỹ thuật và năng lực ngôn ngữ của người dùng. Weibo đang trở thành nền tảng chia sẻ tin tức, giao lưu thậm chí quảng bá sản phẩm, làm thay đổi nhanh chóng cuộc sống con người.",
    "signalKeywords": [
      "是一种…平台 (là một loại nền tảng...)",
      "相比 (so với)"
    ],
    "options": [
      {
        "key": "A",
        "zh": "微博对用户的要求比较高",
        "vi": "Weibo yêu cầu khá cao đối với người dùng"
      },
      {
        "key": "B",
        "zh": "用户可以通过手机上微博",
        "vi": "Người dùng có thể vào Weibo qua điện thoại"
      },
      {
        "key": "C",
        "zh": "推销产品是微博的主要作用",
        "vi": "Quảng bá sản phẩm là tác dụng chính của Weibo"
      },
      {
        "key": "D",
        "zh": "微博对信息的篇幅没有限制",
        "vi": "Weibo không giới hạn độ dài thông tin"
      }
    ],
    "answer": "B",
    "trapAnalysisVi": "Câu đầu nói rõ dùng qua “网络和手机” -> B. Bẫy A ngược với “要求没那么高”; C phóng đại “甚至是产品推销” thành tác dụng chính; D ngược với “篇幅140字左右”."
  },
  {
    "id": "hsk6-p1-ex5-1",
    "sourceTag": "Công Lược · Luyện tập 5.1",
    "subType": "news",
    "topic": "Dự báo thời tiết: Không khí lạnh và mưa nhỏ",
    "transcriptZh": "今天，受到本月最强的一股冷空气影响，全省大部将出现一次大风降温过程，苏南地区可能会下小雨。周一天气转晴，全省大部降温累计达6—7度。",
    "transcriptVi": "Hôm nay, chịu ảnh hưởng của đợt không khí lạnh mạnh nhất tháng, phần lớn toàn tỉnh sẽ xuất hiện đợt gió lớn và giảm nhiệt, khu vực Tô Nam có khả năng có mưa nhỏ. Thứ Hai trời hửng nắng, mức giảm nhiệt tích lũy phần lớn toàn tỉnh đạt 6–7 độ.",
    "signalKeywords": [
      "将出现 (sẽ xuất hiện)",
      "可能会下小雨 (có thể có mưa nhỏ)",
      "降温累计达6—7度"
    ],
    "options": [
      {
        "key": "A",
        "zh": "今天最冷",
        "vi": "Hôm nay lạnh nhất"
      },
      {
        "key": "B",
        "zh": "周一气温6度",
        "vi": "Thứ Hai nhiệt độ là 6 độ"
      },
      {
        "key": "C",
        "zh": "明天可能又湿又冷",
        "vi": "Ngày mai có thể vừa ẩm vừa lạnh"
      },
      {
        "key": "D",
        "zh": "苏南地区没有大风",
        "vi": "Khu vực Tô Nam không có gió lớn"
      }
    ],
    "answer": "C",
    "trapAnalysisVi": "Quá trình gió lạnh giảm nhiệt kết hợp có thể mưa nhỏ -> thời tiết sắp tới (ngày mai) có thể vừa ẩm vừa lạnh (C). Bẫy A suy diễn sai; B nhầm “giảm 6–7 độ” thành “nhiệt độ 6 độ”; D trái với “全省大部”."
  },
  {
    "id": "hsk6-p1-ex5-2",
    "sourceTag": "Công Lược · Luyện tập 5.2",
    "subType": "news",
    "topic": "Tin tức: Lượng đăng ký biển số xe ở Nam Kinh tăng vọt cuối năm",
    "transcriptZh": "本报讯，年底原本就是购车旺季，由于1.6及以下排量的车购税优惠即将到期，3000元的惠民补贴目前也没传来延期的消息，这使得南京的车辆上牌量出现蹿升，像车管所东方城的上牌点，目前日均上牌500多辆，比平时多出了近百辆。",
    "transcriptVi": "Theo tin báo chúng tôi, cuối năm vốn là mùa cao điểm mua xe; do ưu đãi thuế mua xe dung tích từ 1.6 trở xuống sắp hết hạn và gói trợ giá 3.000 tệ hiện chưa có tin gia hạn, nên lượng đăng ký biển số xe ở Nam Kinh tăng vọt. Như tại điểm đăng ký Đông Phương Thành, trung bình mỗi ngày cấp hơn 500 biển, nhiều hơn ngày thường gần trăm chiếc.",
    "signalKeywords": [
      "本报讯 (theo tin báo chúng tôi)",
      "购车旺季 (mùa cao điểm mua xe)"
    ],
    "options": [
      {
        "key": "A",
        "zh": "年底买车的人多",
        "vi": "Cuối năm người mua xe đông"
      },
      {
        "key": "B",
        "zh": "补贴政策会持续下去",
        "vi": "Chính sách trợ giá sẽ tiếp tục duy trì"
      },
      {
        "key": "C",
        "zh": "年前所有购车都享受优惠",
        "vi": "Trước Tết mọi xe mua đều hưởng ưu đãi"
      },
      {
        "key": "D",
        "zh": "南京市日均上车牌500多辆",
        "vi": "Toàn TP Nam Kinh cấp trung bình hơn 500 biển/ngày"
      }
    ],
    "answer": "A",
    "trapAnalysisVi": "Câu đầu nêu “年底原本就是购车旺季” -> A. Bẫy B sai vì chưa có tin gia hạn; C nói quá “tất cả” (chỉ xe 1.6 trở xuống); D đánh tráo số liệu của một điểm đăng ký (Đông Phương Thành) thành của cả thành phố Nam Kinh."
  },
  {
    "id": "hsk6-p1-m1-1",
    "sourceTag": "Đề mô phỏng 1 · Câu 1",
    "subType": "joke",
    "topic": "Chuyện hài: Xin đồ thừa cho chó ăn",
    "transcriptZh": "一家三口去饭店用餐。吃完后，爸爸付钱，而妈妈对服务员说：“我可以把吃剩下的菜打包回家给狗吃吗？”服务员说：“当然可以，您请。”旁边的儿子高兴地跳了起来，拍着手叫：“我们家终于要买狗啦！”",
    "transcriptVi": "Một gia đình ba người đi nhà hàng ăn cơm. Ăn xong, bố trả tiền, còn mẹ hỏi phục vụ: “Tôi có thể gói đồ ăn thừa mang về cho chó ăn được không?” Phục vụ đáp: “Tất nhiên rồi, mời chị.” Cậu con trai bên cạnh nhảy cẫng lên vui sướng, vỗ tay reo: “Nhà mình cuối cùng cũng sắp mua chó rồi!”",
    "signalKeywords": [
      "câu cuối / 尾句笑点",
      "终于要买狗啦 (cuối cùng cũng sắp mua chó rồi)"
    ],
    "options": [
      {
        "key": "A",
        "zh": "家里并没有狗",
        "vi": "Trong nhà vốn không có chó"
      },
      {
        "key": "B",
        "zh": "妈妈很喜欢狗",
        "vi": "Mẹ rất thích chó"
      },
      {
        "key": "C",
        "zh": "儿子说了谎话",
        "vi": "Con trai đã nói dối"
      },
      {
        "key": "D",
        "zh": "这家人想买只狗",
        "vi": "Gia đình này muốn mua một con chó"
      }
    ],
    "answer": "A",
    "trapAnalysisVi": "Câu reo của cậu bé (“终于要买狗啦”) lật tẩy việc người mẹ viện cớ xin đồ thừa chứ thực chất nhà chưa hề có chó (A). Bẫy C đổi người nói dối (mẹ mới là người nói khéo); D hiểu sai phản ứng ngây thơ của cậu bé."
  },
  {
    "id": "hsk6-p1-m1-2",
    "sourceTag": "Đề mô phỏng 1 · Câu 2",
    "subType": "newWord",
    "topic": "Thành ngữ: “Lạc bất tư Thục” (乐不思蜀)",
    "transcriptZh": "“乐不思蜀”是指一个人到了另一个地方被吸引住了，不想回去了。出自这样一个典故，蜀国亡国后，后主刘禅被安置在魏国的都城洛阳，魏国的皇帝问他想念不想念蜀国，他说：“此间乐，不思蜀。”",
    "transcriptVi": "“Lạc bất tư Thục” chỉ việc một người đến nơi khác bị cuốn hút đến mức không muốn quay về nữa. Thành ngữ bắt nguồn từ điển tích: sau khi nước Thục diệt vong, Hậu chủ Lưu Thiện được an trí ở Lạc Dương kinh đô nước Ngụy; vua Ngụy hỏi ông có nhớ nước Thục không, ông đáp: “Ở đây vui, chẳng nhớ Thục.”",
    "signalKeywords": [
      "是指 (là chỉ)",
      "不想回去了 (không muốn quay về nữa)"
    ],
    "options": [
      {
        "key": "A",
        "zh": "洛阳很美",
        "vi": "Lạc Dương rất đẹp"
      },
      {
        "key": "B",
        "zh": "刘禅很无能",
        "vi": "Lưu Thiện rất bất tài"
      },
      {
        "key": "C",
        "zh": "刘禅被蜀国深深吸引",
        "vi": "Lưu Thiện bị nước Thục cuốn hút sâu sắc"
      },
      {
        "key": "D",
        "zh": "成语相当于“乐而忘返”",
        "vi": "Thành ngữ tương đương với “lạc nhi vong phản” (vui quên đường về)"
      }
    ],
    "answer": "D",
    "trapAnalysisVi": "Nghĩa “bị cuốn hút không muốn về” đồng nghĩa với thành ngữ “乐而忘返” (D). Bẫy A và B không được nhắc trực tiếp trong đoạn; C tráo nước Ngụy/Lạc Dương thành nước Thục."
  },
  {
    "id": "hsk6-p1-m1-3",
    "sourceTag": "Đề mô phỏng 1 · Câu 3",
    "subType": "joke",
    "topic": "Chuyện hài: Bà Từ giả vờ quên ô ở quán ăn",
    "transcriptZh": "徐太太走在路上，突然下雨了，她看到前面有一家小餐厅，就走了进去。徐太太向服务员询问道：“我昨天吃完饭后，把雨伞忘在店里了，你们有没有看到？”“请问您的伞是什么样子的呢？”服务员问。“随便什么样子，只要是伞就行！”徐太太答道。",
    "transcriptVi": "Bà Từ đang đi trên đường thì trời bất ngờ đổ mưa, thấy phía trước có một quán ăn nhỏ bà liền bước vào. Bà Từ hỏi nhân viên phục vụ: “Hôm qua tôi ăn cơm xong quên chiếc ô ở quán, các anh có thấy không?” Nhân viên hỏi: “Xin hỏi ô của bà trông thế nào ạ?” Bà Từ đáp: “Kiểu nào cũng được, miễn là ô là được rồi!”",
    "signalKeywords": [
      "随便什么样子，只要是伞就行 (kiểu nào cũng được, miễn là ô)"
    ],
    "options": [
      {
        "key": "A",
        "zh": "徐太太想骗把伞用",
        "vi": "Bà Từ muốn lừa lấy một chiếc ô dùng"
      },
      {
        "key": "B",
        "zh": "徐太太昨天没带伞回家",
        "vi": "Hôm qua bà Từ không mang ô về nhà"
      },
      {
        "key": "C",
        "zh": "徐太太忘记了伞的样子",
        "vi": "Bà Từ quên mất hình dáng chiếc ô"
      },
      {
        "key": "D",
        "zh": "徐太太昨天在小餐厅吃过饭",
        "vi": "Hôm qua bà Từ từng ăn ở quán ăn nhỏ này"
      }
    ],
    "answer": "A",
    "trapAnalysisVi": "Câu trả lời “随便什么样子，只要是伞就行” cho thấy bà Từ bịa chuyện để xin/lừa một chiếc ô che mưa (A). B, C, D đều tin vào lời nói dối của nhân vật."
  },
  {
    "id": "hsk6-p1-m1-4",
    "sourceTag": "Đề mô phỏng 1 · Câu 4",
    "subType": "argument",
    "topic": "Giá trị của tôn nghiêm, mục tiêu và lý tưởng",
    "transcriptZh": "拥有金钱并不能拥有一切，尊严比生命更可贵更重要。在有生的日子里，人要为了尊严而活，为心目中的目标和理想而活。用金钱来衡量人格是对人的尊严的一种莫大的侮辱。没有不屈的人，只有不屈的灵魂和尊严。",
    "transcriptVi": "Có tiền bạc không thể có tất cả, tôn nghiêm còn quý giá và quan trọng hơn cả sinh mạng. Trong những ngày tháng còn sống, con người phải sống vì tôn nghiêm, sống vì mục tiêu và lý tưởng trong lòng. Dùng tiền đo nhân cách là sự sỉ nhục lớn đối với tôn nghiêm con người. Không có con người bất khuất, chỉ có linh hồn và tôn nghiêm bất khuất.",
    "signalKeywords": [
      "为…而活 (sống vì...)",
      "目标和理想 (mục tiêu và lý tưởng)"
    ],
    "options": [
      {
        "key": "A",
        "zh": "目标和理想很重要",
        "vi": "Mục tiêu và lý tưởng rất quan trọng"
      },
      {
        "key": "B",
        "zh": "拥有尊严就能拥有一切",
        "vi": "Có được tôn nghiêm là có được tất cả"
      },
      {
        "key": "C",
        "zh": "尊严是用人格来衡量的",
        "vi": "Tôn nghiêm được đo bằng nhân cách"
      },
      {
        "key": "D",
        "zh": "坚强不屈的人才有尊严",
        "vi": "Chỉ người kiên cường bất khuất mới có tôn nghiêm"
      }
    ],
    "answer": "A",
    "trapAnalysisVi": "Câu “人要为了尊严而活，为心目中的目标和理想而活” khẳng định tầm quan trọng của mục tiêu và lý tưởng (A). Bẫy B và D quá tuyệt đối hóa sai nguyên văn; C bịa cách diễn đạt không có trong bài."
  },
  {
    "id": "hsk6-p1-m1-5",
    "sourceTag": "Đề mô phỏng 1 · Câu 5",
    "subType": "news",
    "topic": "Tin Olympic: Chuối giúp vận động viên bổ sung năng lượng",
    "transcriptZh": "据中央电视台报道，奥运会期间，奥运村的香蕉很受欢迎，每天消耗香蕉9000根。香蕉中糖含量较高，所含单糖可迅速被人体吸收，补充体力，不失为运动员在赛中迅速补充能量的佳品。",
    "transcriptVi": "Theo Đài Truyền hình Trung ương đưa tin, trong thời gian Thế vận hội, chuối ở Làng Olympic rất được ưa chuộng, mỗi ngày tiêu thụ 9.000 quả. Chuối có hàm lượng đường khá cao, đường đơn trong chuối nhanh chóng được cơ thể hấp thu để bù đắp thể lực, thực sự là thực phẩm tuyệt vời giúp vận động viên nạp nhanh năng lượng giữa trận đấu.",
    "signalKeywords": [
      "据…报道 (theo tin...)",
      "补充体力 / 补充能量"
    ],
    "options": [
      {
        "key": "A",
        "zh": "香蕉的含糖量最高",
        "vi": "Hàm lượng đường của chuối cao nhất"
      },
      {
        "key": "B",
        "zh": "运动后必须吃香蕉",
        "vi": "Sau khi vận động bắt buộc phải ăn chuối"
      },
      {
        "key": "C",
        "zh": "吃香蕉可以补充体能",
        "vi": "Ăn chuối có thể bổ sung thể lực"
      },
      {
        "key": "D",
        "zh": "运动员很喜欢吃香蕉",
        "vi": "Vận động viên rất thích ăn chuối"
      }
    ],
    "answer": "C",
    "trapAnalysisVi": "Cụm “补充体力…补充能量的佳品” khớp trực tiếp với C. Bẫy A nâng “较高” (khá cao) thành “最高” (cao nhất); B dùng từ tuyệt đối “必须”; D đánh tráo chủ thể (Làng Olympic tiêu thụ nhiều không đồng nghĩa VĐV rất thích ăn)."
  },
  {
    "id": "hsk6-p1-m1-6",
    "sourceTag": "Đề mô phỏng 1 · Câu 6",
    "subType": "argument",
    "topic": "Công bằng quan trọng trong mọi lĩnh vực đời sống",
    "transcriptZh": "公平对参赛者来说是最重要的，只有在公平、公正、公开的前提下进行的比赛，才会得到最令人满意的效果。一场不公平的较量，会使胜利者胜之不武，而失败者也会永不服输。其实，公平不只是在比赛时需要，在这个世界的多个角落，它都占有极其重要的位置。",
    "transcriptVi": "Công bằng là điều quan trọng nhất đối với người dự thi; chỉ những cuộc thi diễn ra trên tiền đề công bằng, công chính, công khai mới đạt kết quả mỹ mãn nhất. Một cuộc đọ sức thiếu công bằng khiến kẻ thắng không vẻ vang mà người thua cũng chẳng bao giờ phục. Thực ra, công bằng không chỉ cần khi thi đấu, mà ở mọi ngóc ngách trên thế giới này, nó đều giữ vị trí cực kỳ quan trọng.",
    "signalKeywords": [
      "其实 (thực ra)",
      "不只是…都占有极其重要的位置"
    ],
    "options": [
      {
        "key": "A",
        "zh": "只有公平才让人满意",
        "vi": "Chỉ có công bằng mới khiến người ta hài lòng"
      },
      {
        "key": "B",
        "zh": "任何时候公平都很重要",
        "vi": "Bất cứ lúc nào công bằng cũng rất quan trọng"
      },
      {
        "key": "C",
        "zh": "不公平会使胜利者不甘心",
        "vi": "Thiếu công bằng khiến người thắng không cam tâm"
      },
      {
        "key": "D",
        "zh": "没有公平就不能开展竞赛",
        "vi": "Không có công bằng thì không thể tổ chức thi đấu"
      }
    ],
    "answer": "B",
    "trapAnalysisVi": "Câu chốt sau “其实” mở rộng phạm vi từ thi đấu ra toàn thế giới -> B. Bẫy A và D bóp méo điều kiện; C nhầm “胜之不武” (thắng không vẻ vang) và gán cảm xúc “không cam tâm” của người thua sang người thắng."
  },
  {
    "id": "hsk6-p1-m1-7",
    "sourceTag": "Đề mô phỏng 1 · Câu 7",
    "subType": "exposition",
    "topic": "Mùa hè không phải ai cũng hợp ăn gừng",
    "transcriptZh": "“冬吃萝卜夏吃姜，不用医生开药方”是个广为流传的俗语，不少人喜欢在夏天吃姜，以防病治病。事实上，夏天并不是人人都适合吃姜，体寒的人如风湿感冒患者吃姜可以祛病，而体质偏热的人夏天吃姜则容易上火，不易多吃。",
    "transcriptVi": "“Đông ăn củ cải, hạ ăn gừng, khỏi cần bác sĩ kê đơn” là câu tục ngữ lưu truyền rộng rãi, không ít người thích ăn gừng vào mùa hè để phòng và chữa bệnh. Thực tế, mùa hè không phải ai cũng hợp ăn gừng: người thể hàn như bệnh nhân cảm phong thấp ăn gừng giúp trừ bệnh, còn người thể nhiệt ăn gừng mùa hè dễ bị nóng trong, không nên ăn nhiều.",
    "signalKeywords": [
      "事实上 (thực tế là)",
      "体寒的人…而体质偏热的人…"
    ],
    "options": [
      {
        "key": "A",
        "zh": "吃姜容易上火",
        "vi": "Ăn gừng dễ bị nóng trong"
      },
      {
        "key": "B",
        "zh": "体质寒的可多吃姜",
        "vi": "Người thể hàn có thể ăn nhiều gừng"
      },
      {
        "key": "C",
        "zh": "多吃萝卜可以治病",
        "vi": "Ăn nhiều củ cải có thể chữa bệnh"
      },
      {
        "key": "D",
        "zh": "萝卜和姜是医生常用药方",
        "vi": "Củ cải và gừng là đơn thuốc bác sĩ hay dùng"
      }
    ],
    "answer": "B",
    "trapAnalysisVi": "Bài phân biệt hai nhóm thể trạng, trong đó người thể hàn ăn gừng có thể trừ bệnh (B). Bẫy A khái quát hóa sai (chỉ người thể nhiệt mới dễ nóng trong); C và D hiểu sai câu tục ngữ mở đầu."
  },
  {
    "id": "hsk6-p1-m1-8",
    "sourceTag": "Đề mô phỏng 1 · Câu 8",
    "subType": "exposition",
    "topic": "Nghệ thuật dân gian múa rồng (舞龙)",
    "transcriptZh": "“舞龙”是中国民间艺术的一种。通常在元旦至元宵间活动，用竹木做龙头、龙尾，以布绸饰其外。分若干节，由青壮年男子手举枝节，在彩绸内部舞动龙身互相戏弄。遇旱灾则舞水龙，遇水灾舞火龙，以求消灾解难，风调雨顺。",
    "transcriptVi": "“Múa rồng” là một loại hình nghệ thuật dân gian Trung Quốc. Thường diễn ra từ Tết dương lịch đến rằm tháng Giêng, dùng tre gỗ làm đầu rồng, đuôi rồng, bên ngoài bọc vải lụa. Thân rồng chia nhiều khúc do thanh niên trai tráng nâng gậy múa bên trong lụa màu. Gặp hạn hán thì múa rồng nước, gặp lũ lụt múa rồng lửa để cầu tiêu tai giải nạn, mưa thuận gió hòa.",
    "signalKeywords": [
      "民间艺术 (nghệ thuật dân gian)",
      "用竹木做龙头、龙尾"
    ],
    "options": [
      {
        "key": "A",
        "zh": "遇旱灾通常舞火龙",
        "vi": "Gặp hạn hán thường múa rồng lửa"
      },
      {
        "key": "B",
        "zh": "舞龙是官方活动",
        "vi": "Múa rồng là hoạt động chính thức của nhà nước"
      },
      {
        "key": "C",
        "zh": "舞龙通常在中秋节进行",
        "vi": "Múa rồng thường diễn ra dịp Trung thu"
      },
      {
        "key": "D",
        "zh": "龙头和龙尾是竹子做的",
        "vi": "Đầu rồng và đuôi rồng làm bằng tre"
      }
    ],
    "answer": "D",
    "trapAnalysisVi": "Chi tiết “用竹木做龙头、龙尾” khớp với D. Bẫy A đảo ngược (“旱灾” phải múa “水龙”); B ngược với “民间艺术”; C đổi thời gian (“元旦至元宵间”) thành Trung thu."
  },
  {
    "id": "hsk6-p1-m1-9",
    "sourceTag": "Đề mô phỏng 1 · Câu 9",
    "subType": "exposition",
    "topic": "Tác hại của bệnh điều hòa (空调病)",
    "transcriptZh": "空调病是空调给人们带来舒爽的同时，所带来的一种“疾病”。长时间在空调环境下工作学习的人，因空气不流通，环境得不到改善，会出现鼻塞、头昏、打喷嚏、耳鸣、乏力以及一些皮肤过敏的症状，如皮肤发紧发干、易过敏、皮肤变差等等。",
    "transcriptVi": "Bệnh điều hòa là một dạng “bệnh” phát sinh song song với sự mát mẻ dễ chịu mà máy lạnh mang lại. Người làm việc và học tập lâu trong phòng điều hòa, do không khí không lưu thông và môi trường không được cải thiện, sẽ xuất hiện các triệu chứng như nghẹt mũi, chóng mặt, hắt hơi, ù tai, mệt mỏi và dị ứng da như căng khô, dễ kích ứng, da xấu đi...",
    "signalKeywords": [
      "长时间在空调环境下 (lâu trong môi trường điều hòa)",
      "会出现…症状"
    ],
    "options": [
      {
        "key": "A",
        "zh": "空调病不好治",
        "vi": "Bệnh điều hòa khó chữa"
      },
      {
        "key": "B",
        "zh": "夏天尽量不要吹空调",
        "vi": "Mùa hè cố gắng đừng bật điều hòa"
      },
      {
        "key": "C",
        "zh": "感冒是空调病的一种",
        "vi": "Cảm cúm là một dạng của bệnh điều hòa"
      },
      {
        "key": "D",
        "zh": "不应该长时间在空调房里",
        "vi": "Không nên ở quá lâu trong phòng điều hòa"
      }
    ],
    "answer": "D",
    "trapAnalysisVi": "Vì ở lâu trong phòng điều hòa gây hàng loạt triệu chứng khó chịu nên kết luận hợp lý là không nên ở lâu trong phòng điều hòa (D). Bẫy A không được đề cập; B quá cực đoan; C đánh đồng triệu chứng nghẹt mũi/hắt hơi với bệnh cảm cúm."
  },
  {
    "id": "hsk6-p1-m1-10",
    "sourceTag": "Đề mô phỏng 1 · Câu 10",
    "subType": "newWord",
    "topic": "Khái niệm chữ “Y” (衣) trong Trung Quốc cổ đại",
    "transcriptZh": "中国古代所谓“衣”，既指身上穿的衣服，又指上衣，还可以指一切蔽体的东西。头上戴的叫头衣，又称“元服”，上身穿的是上衣，下身穿的为下衣，又叫“裳”，脚上穿的叫足衣，包括鞋和袜。",
    "transcriptVi": "Chữ “Y” thời cổ đại Trung Quốc vừa chỉ quần áo mặc trên người, vừa chỉ áo thân trên, lại có thể chỉ mọi thứ dùng để che thân. Thứ đội trên đầu gọi là “đầu y”, còn gọi là “nguyên phục”; mặc ở thân trên là “thượng y”; mặc ở thân dưới là “hạ y”, còn gọi là “thường”; đi ở chân gọi là “túc y”, bao gồm cả giày và tất.",
    "signalKeywords": [
      "所谓 (gọi là)",
      "既指…又指…还可以指…"
    ],
    "options": [
      {
        "key": "A",
        "zh": "古代的“衣”所指范围广",
        "vi": "Chữ “y” thời cổ có phạm vi chỉ rất rộng"
      },
      {
        "key": "B",
        "zh": "上身穿的“衣”也叫元服",
        "vi": "“Y” mặc ở thân trên cũng gọi là nguyên phục"
      },
      {
        "key": "C",
        "zh": "古代头上戴的“衣”又叫“裳”",
        "vi": "“Y” đội trên đầu thời cổ còn gọi là “thường”"
      },
      {
        "key": "D",
        "zh": "古代的“衣”和现在的完全不同",
        "vi": "Chữ “y” thời cổ hoàn toàn khác hiện nay"
      }
    ],
    "answer": "A",
    "trapAnalysisVi": "Cấu trúc “既指…又指…还可以指…” cùng liệt kê từ đầu đến chân chứng tỏ phạm vi nghĩa rất rộng (A). Bẫy B và C cố tình ghép nhầm tên gọi (“元服” là đồ đội đầu, “裳” là đồ mặc dưới); D quá tuyệt đối (“完全不同”)."
  },
  {
    "id": "hsk6-p1-m1-11",
    "sourceTag": "Đề mô phỏng 1 · Câu 11",
    "subType": "exposition",
    "topic": "Giá trị văn hóa và nhã thú của “Hồng Lâu Mộng”",
    "transcriptZh": "《红楼梦》是中国四大名著之一，它把中国人最文雅的表达方式——诗、词、曲、赋全吸纳进来，把中国古典文化的方方面面——建筑、美食、园林、绘画全运用起来，充满了一般小说达不到的雅趣。有人甚至说，中国可以没有万里长城，但是不能没有《红楼梦》。",
    "transcriptVi": "“Hồng Lâu Mộng” là một trong Tứ đại danh tác của Trung Quốc, tác phẩm tiếp thu trọn vẹn những hình thức biểu đạt tao nhã nhất của người Trung Hoa như thơ, từ, khúc, phú, đồng thời vận dụng mọi phương diện văn hóa cổ điển như kiến trúc, ẩm thực, lâm viên, hội họa, tràn đầy nét nhã thú mà tiểu thuyết thông thường không đạt tới. Thậm chí có người nói Trung Quốc có thể không có Vạn Lý Trường Thành, nhưng không thể thiếu “Hồng Lâu Mộng”.",
    "signalKeywords": [
      "充满了…雅趣 (tràn đầy nét nhã thú)",
      "古典文化 (văn hóa cổ điển)"
    ],
    "options": [
      {
        "key": "A",
        "zh": "《红楼梦》充满了雅趣",
        "vi": "“Hồng Lâu Mộng” tràn đầy nét nhã thú"
      },
      {
        "key": "B",
        "zh": "《红楼梦》在世界上很有名",
        "vi": "“Hồng Lâu Mộng” rất nổi tiếng trên thế giới"
      },
      {
        "key": "C",
        "zh": "《红楼梦》展现了现代文化",
        "vi": "“Hồng Lâu Mộng” thể hiện văn hóa hiện đại"
      },
      {
        "key": "D",
        "zh": "《红楼梦》比万里长城更重要",
        "vi": "“Hồng Lâu Mộng” quan trọng hơn Vạn Lý Trường Thành"
      }
    ],
    "answer": "A",
    "trapAnalysisVi": "Đáp án A khớp nguyên văn “充满了一般小说达不到的雅趣”. Bẫy B không được nhắc tới; C đổi “古典文化” thành “现代文化”; D biến lời ví von cường điệu (“有人甚至说…”) thành nhận định khách quan."
  },
  {
    "id": "hsk6-p1-m1-12",
    "sourceTag": "Đề mô phỏng 1 · Câu 12",
    "subType": "argument",
    "topic": "Làm việc có kế hoạch, có mục đích như loài hổ",
    "transcriptZh": "蚂蚁的勤劳历来为人所赞赏，但只是具有这种精神是不够的。忙忙碌碌、无目的地奔走，如热锅上的蚂蚁一样，徒然耗费大量的时间和精力。而老虎则精心策划，静静积聚力量，等待时机，一旦时机成熟便奋然出击，这种等待就是志在必得。",
    "transcriptVi": "Sự cần cù của loài kiến xưa nay được ca ngợi, nhưng chỉ có tinh thần ấy thôi là chưa đủ. Bận rộn tất bật, chạy đôn chạy đáo không mục đích chẳng khác nào kiến bò chảo nóng, chỉ uổng phí thời gian và sức lực. Trái lại, loài hổ lên kế hoạch kỹ lưỡng, lặng lẽ tích lũy sức mạnh chờ thời cơ, một khi chín muồi liền tung đòn quyết liệt, sự chờ đợi đó là nắm chắc phần thắng.",
    "signalKeywords": [
      "但…是不够的 (nhưng... là chưa đủ)",
      "无目的地奔走 (chạy không mục đích)",
      "而老虎则 (còn hổ thì)"
    ],
    "options": [
      {
        "key": "A",
        "zh": "老虎很勤劳",
        "vi": "Hổ rất chăm chỉ"
      },
      {
        "key": "B",
        "zh": "人要学习蚂蚁的精神",
        "vi": "Con người cần học tinh thần của kiến"
      },
      {
        "key": "C",
        "zh": "人要有目的地活着",
        "vi": "Con người sống phải có mục đích"
      },
      {
        "key": "D",
        "zh": "老虎做事通常是无目的的",
        "vi": "Hổ làm việc thường không có mục đích"
      }
    ],
    "answer": "C",
    "trapAnalysisVi": "Bài phê phán việc tất bật “无目的地奔走” và đề cao sự hoạch định có mục tiêu như hổ -> C. Bẫy A nhầm sang đặc điểm của kiến; B bỏ qua vế chuyển ngoặt “但…是不够的”; D gán nhược điểm của kiến sang hổ."
  },
  {
    "id": "hsk6-p1-m1-13",
    "sourceTag": "Đề mô phỏng 1 · Câu 13",
    "subType": "news",
    "topic": "Tin thể thao: Danh sách đề cử Quả bóng vàng World Cup 2010",
    "transcriptZh": "北京时间2010年7月9日，国际足联公布了此次南非世界杯金球奖的十名候选球员和最佳新秀的三名候选人，打进决赛的西班牙队和荷兰队共有五人入围，阿根廷球星梅西也名列其中。",
    "transcriptVi": "Ngày 9/7/2010 theo giờ Bắc Kinh, FIFA đã công bố 10 cầu thủ đề cử Quả bóng vàng và 3 cầu thủ đề cử Cầu thủ trẻ xuất sắc nhất World Cup Nam Phi lần này; hai đội vào chung kết là Tây Ban Nha và Hà Lan có tổng cộng 5 người lọt danh sách, ngôi sao Argentina Messi cũng có tên.",
    "signalKeywords": [
      "最佳新秀的三名候选人 (3 ứng viên Cầu thủ trẻ xuất sắc)"
    ],
    "options": [
      {
        "key": "A",
        "zh": "此次共有13人获奖",
        "vi": "Lần này có tổng cộng 13 người đoạt giải"
      },
      {
        "key": "B",
        "zh": "有三名最佳新秀候选人",
        "vi": "Có ba ứng cử viên Cầu thủ trẻ xuất sắc nhất"
      },
      {
        "key": "C",
        "zh": "阿根廷队进入世界杯决赛",
        "vi": "Đội Argentina vào chung kết World Cup"
      },
      {
        "key": "D",
        "zh": "南非足联公布了候选人名单",
        "vi": "Liên đoàn bóng đá Nam Phi công bố danh sách"
      }
    ],
    "answer": "B",
    "trapAnalysisVi": "Đáp án B khớp chính xác “最佳新秀的三名候选人”. Bẫy A nhầm “ứng cử viên” (候选人) thành “người đoạt giải” (获奖); C đánh lừa qua chi tiết Messi; D tráo “国际足联” (FIFA) thành “南非足联”."
  },
  {
    "id": "hsk6-p1-m1-14",
    "sourceTag": "Đề mô phỏng 1 · Câu 14",
    "subType": "exposition",
    "topic": "Đỉnh Everest và đợt đo đạc lại độ cao năm 2005",
    "transcriptZh": "珠穆朗玛峰是中国的最高峰，也是世界最高峰。2005年3月，中国科学院、国家测绘局、西藏自治区人民政府组织登山队再次攀登珠穆朗玛峰，开展珠峰地区综合考察，重新精确测定珠穆朗玛峰高度，其科学意义重大，社会影响显著。",
    "transcriptVi": "Đỉnh Everest (Chomolungma) là đỉnh núi cao nhất Trung Quốc, cũng là đỉnh núi cao nhất thế giới. Tháng 3/2005, Viện Khoa học Trung Quốc, Cục Đo đạc Bản đồ Quốc gia và Chính quyền Khu tự trị Tây Tạng đã tổ chức đoàn leo núi lên đỉnh Everest một lần nữa để khảo sát tổng hợp và đo đạc lại chính xác độ cao của đỉnh núi, mang ý nghĩa khoa học to lớn và ảnh hưởng xã hội rõ rệt.",
    "signalKeywords": [
      "câu đầu / 首句",
      "重新精确测定 (đo lại chính xác)",
      "再次攀登 (leo lại lần nữa)"
    ],
    "options": [
      {
        "key": "A",
        "zh": "没有人知道山峰的高度",
        "vi": "Không ai biết độ cao ngọn núi"
      },
      {
        "key": "B",
        "zh": "珠穆朗玛峰在世界上最高",
        "vi": "Đỉnh Everest cao nhất thế giới"
      },
      {
        "key": "C",
        "zh": "以前测算的高度是错误的",
        "vi": "Độ cao đo đạc trước đây là sai"
      },
      {
        "key": "D",
        "zh": "2005年3月首次登顶成功",
        "vi": "Tháng 3/2005 lần đầu tiên chinh phục đỉnh thành công"
      }
    ],
    "answer": "B",
    "trapAnalysisVi": "Câu mở đầu nêu rõ Everest là “世界最高峰” (B). Bẫy A vô lý; C suy diễn sai từ “重新精确测定” (đo lại chính xác hơn không có nghĩa trước đây sai hoàn toàn); D tráo “再次” (lần nữa) thành “首次” (lần đầu)."
  },
  {
    "id": "hsk6-p1-m1-15",
    "sourceTag": "Đề mô phỏng 1 · Câu 15",
    "subType": "exposition",
    "topic": "Người dẫn chương trình nổi tiếng Hà Cảnh",
    "transcriptZh": "他是中国当今最受大众欢迎的节目主持人，他是大学讲堂上博学多才的阿拉伯语老师，他还是众多影视节目中的重要演员。他主持的《快乐大本营》给千千万万个家庭带来了欢笑，他小小的身材在主持、演艺、教师等领域大红大紫，他就是人称“三面小生”的著名主持人何炅！",
    "transcriptVi": "Anh là người dẫn chương trình được công chúng yêu thích nhất Trung Quốc hiện nay, là giảng viên tiếng Ả Rập uyên bác trên giảng đường đại học, và cũng là diễn viên quan trọng trong nhiều tác phẩm phim ảnh. Chương trình “Khoái Lạc Đại Bản Doanh” do anh dẫn đã mang tiếng cười đến hàng triệu gia đình; vóc dáng nhỏ bé của anh tỏa sáng rực rỡ ở các lĩnh vực MC, diễn xuất, giảng dạy—anh chính là MC nổi tiếng Hà Cảnh được mệnh danh “Tam diện tiểu sinh”!",
    "signalKeywords": [
      "最受大众欢迎 (được công chúng yêu thích nhất)",
      "大红大紫"
    ],
    "options": [
      {
        "key": "A",
        "zh": "他很受观众的喜爱",
        "vi": "Anh ấy rất được khán giả yêu mến"
      },
      {
        "key": "B",
        "zh": "他演过很多电视剧",
        "vi": "Anh ấy từng đóng nhiều phim truyền hình"
      },
      {
        "key": "C",
        "zh": "他最喜欢的职业是教师",
        "vi": "Nghề anh ấy thích nhất là giáo viên"
      },
      {
        "key": "D",
        "zh": "他是中国最著名的主持人",
        "vi": "Anh ấy là MC nổi tiếng nhất Trung Quốc"
      }
    ],
    "answer": "A",
    "trapAnalysisVi": "Câu đầu “最受大众欢迎” khớp trực tiếp với A. Bẫy B thu hẹp “影视节目” thành “电视剧” và bịa số lượng; C bịa sở thích nghề nghiệp; D tráo “最受欢迎” (được yêu thích nhất) thành “最著名” (nổi tiếng nhất)."
  }
];
