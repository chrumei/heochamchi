import { AnyQuestion, BilingualText } from '../types/study';

export interface MidtermPaperSection {
  title: BilingualText;
  finalExamNote?: string;
  items: {
    text: BilingualText;
    answerHint?: string;
  }[];
}

export interface MidtermPaper {
  id: string;
  shortLabel: string;
  title: BilingualText;
  subtitle: string;
  sections: MidtermPaperSection[];
}

export const MIDTERM_PAPERS: MidtermPaper[] = [
  {
    id: 'midterm-1',
    shortLabel: 'Đề 1 (Mã 1B)',
    title: {
      zh: '期中考试 – HK I (2026-2027) ĐỀ 1（Mã đề: 1B）',
      pinyin: 'Qīzhōng kǎoshì – HK I (2026-2027) Dì 1 tào',
      vi: 'Đề thi Giữa kỳ chính thức HK I (2026-2027) — Đề 1 (Mã 1B)',
    },
    subtitle: 'Nguyên văn từ file: đề thi giữa kì chính thức NAVT.docx',
    sections: [
      {
        title: {
          zh: '一、用国际音标为下列汉字注音（2分）',
          pinyin: 'Yòng guójì yīnbiāo wéi xiàliè Hànzì zhùyīn (2 fēn)',
          vi: 'I. Dùng phiên âm quốc tế (IPA) chú âm cho các chữ Hán sau (2 điểm)',
        },
        finalExamNote: 'Lưu ý cuối kỳ: Đề cuối kỳ ĐÃ BỎ hoàn toàn phần viết IPA.',
        items: [
          {
            text: { zh: '1. 坚持努力就会看见希望。', pinyin: 'Jiānchí nǔlì jiù huì kànjiàn xīwàng.', vi: 'Kiên trì nỗ lực sẽ nhìn thấy hy vọng.' },
          },
          {
            text: { zh: '2. 我认真学好每一门功课。', pinyin: 'Wǒ rènzhēn xuéhǎo měi yī mén gōngkè.', vi: 'Tôi nghiêm túc học tốt từng môn học.' },
          },
        ],
      },
      {
        title: {
          zh: '二、写出下列汉字的笔画、读音、笔顺（1.5分）',
          pinyin: 'Xiěchū xiàliè Hànzì de bǐhuà, dúyīn, bǐshùn (1.5 fēn)',
          vi: 'II. Viết số nét, âm đọc và thứ tự nét của các chữ Hán sau (1.5 điểm) — Ví dụ: 他（5画）【 tā 】 丿 亻 𠆢 𠈌 他',
        },
        finalExamNote: 'Lưu ý cuối kỳ: Bút thuận chuyển sang dạng trắc nghiệm A-B-C-D.',
        items: [
          { text: { zh: '1. 方：（　　）【　　　　】', pinyin: 'fāng', vi: 'Chữ 方' }, answerHint: '4画 【fāng】 丶 一 𠃌 丿' },
          { text: { zh: '2. 里：（　　）【　　　　】', pinyin: 'lǐ', vi: 'Chữ 里' }, answerHint: '7画 【lǐ】 丨 𠃍 一 一 丨 一 一' },
          { text: { zh: '3. 换：（　　）【　　　　】', pinyin: 'huàn', vi: 'Chữ 换' }, answerHint: '10画 【huàn】 一 亅 ㇀ 丿 乛 丨 𠃍 丿 丶 一 丿 丶' },
          { text: { zh: '4. 非：（　　）【　　　　】', pinyin: 'fēi', vi: 'Chữ 非' }, answerHint: '8画 【fēi】 丨 一 一 一 丨 一 一 一' },
          { text: { zh: '5. 奶：（　　）【　　　　】', pinyin: 'nǎi', vi: 'Chữ 奶' }, answerHint: '5画 【nǎi】 𡿨 丿 一 𠄎 丿' },
          { text: { zh: '6. 懂：（　　）【　　　　】', pinyin: 'dǒng', vi: 'Chữ 懂' }, answerHint: '15画 【dǒng】 丶 丶 丨 一 丨 丨 丿 一 丨 𠃍 一 丨 一 一' },
        ],
      },
      {
        title: {
          zh: '三、填空题（2分）',
          pinyin: 'Tiánkòngtí (2 fēn)',
          vi: 'III. Điền vào chỗ trống (2 điểm)',
        },
        items: [
          {
            text: { zh: '1. 音节结构中声母后头的部分是韵母，在普通话中，它共有39个，主要由（1）__________________ 构成。', pinyin: '1.', vi: '1. Vận mẫu có 39 âm, chủ yếu do (1) ______ cấu thành.' },
            answerHint: '(1) 元音',
          },
          {
            text: { zh: '2. 普通话音节由（2）__________________、（3）__________________ 和（4）__________________ 部分组成。', pinyin: '2.', vi: '2. Âm tiết Phổ thông thoại gồm (2) ______, (3) ______ và (4) ______.' },
            answerHint: '(2) 声母 (3) 韵母 (4) 声调',
          },
          {
            text: { zh: '3. 世界上的文字分为拼音文字和语素文字两种性质不同的文字，汉字属于（5）__________________ 文字。', pinyin: '3.', vi: '3. Chữ Hán thuộc văn tự (5) ______.' },
            answerHint: '(5) 语素（表意）',
          },
          {
            text: { zh: '4. 根据统计，汉字的总数在（6）__________________ 以上。', pinyin: '4.', vi: '4. Theo thống kê, tổng số chữ Hán trên (6) ______.' },
            answerHint: '(6) 八万（8万）',
          },
          {
            text: { zh: '5. 传统的汉字造字方法有（7）__________________、（8）__________________、（9）__________________、（10）__________________ 四种。', pinyin: '5.', vi: '5. Bốn phép tạo chữ truyền thống gồm (7)-(10).' },
            answerHint: '(7) 象形 (8) 指事 (9) 会意 (10) 形声',
          },
        ],
      },
      {
        title: {
          zh: '四、选择题（请将正确答案的字母代号填在答题表内）（1.5分）',
          pinyin: 'Xuǎnzétí (1.5 fēn)',
          vi: 'IV. Trắc nghiệm chọn đáp án đúng (15 câu)',
        },
        items: [
          { text: { zh: '1. 下列汉字中是指事字的选项是…………。  A. 至   B. 只   C. 云   D. 下', pinyin: '1.', vi: '1. Chữ nào là chữ Chỉ sự?' }, answerHint: 'D. 下' },
          { text: { zh: '2. 现代汉字中经常用在报刊、图书中的正文和经常用在标题中的是…………。  A. 楷体和黑体   B. 仿宋体和黑体   C. 宋体和黑体   D. 仿宋体和长仿宋', pinyin: '2.', vi: '2. Chữ dùng cho nội dung và tiêu đề sách báo?' }, answerHint: 'C. 宋体和黑体' },
          { text: { zh: '3. 下列各组中，发音部位相同的是…………。  A. c s x   B. n l t   C. z zh j   D. m n ng', pinyin: '3.', vi: '3. Nhóm cùng vị trí phát âm?' }, answerHint: 'B. n l t' },
          { text: { zh: '4. 决定音素不同的因素是…………。  A. 音长   B. 音强   C. 音色   D. 音高', pinyin: '4.', vi: '4. Yếu tố quyết định sự khác nhau của âm tố?' }, answerHint: 'C. 音色' },
          { text: { zh: '5. 语音的本质属性是…………。  A. 生理的属性   B. 物理的属性   C. 心理的属性   D. 社会的属性', pinyin: '5.', vi: '5. Thuộc tính bản chất của ngữ âm?' }, answerHint: 'D. 社会的属性' },
          { text: { zh: '6. 汉字的第一次规范化字体是…………。  A. 小篆   B. 大篆   C. 金文   D. 甲骨文', pinyin: '6.', vi: '6. Thể chữ chuẩn hóa lần đầu tiên?' }, answerHint: 'A. 小篆' },
          { text: { zh: '7. 下列说法不正确的是…………。  A. 汉字是只表意不表音的文字   B. 汉字是语素文字   C. 汉字是非拼音文字   D. 汉字是世界上历史最悠久的文字', pinyin: '7.', vi: '7. Câu nào KHÔNG ĐÚNG?' }, answerHint: 'A' },
          { text: { zh: '8. “姨”字的笔画共有…………。  A. 10画   B. 9画   C. 11画   D. 8画', pinyin: '8.', vi: '8. Số nét chữ "姨"?' }, answerHint: 'B. 9画' },
          { text: { zh: '9. 发音体颤动次数越多，则…………。  A. 声音高   B. 声音低   C. 与声音的高低无关   D. 声音强', pinyin: '9.', vi: '9. Vật phát âm rung càng nhiều lần thì?' }, answerHint: 'A. 声音高' },
          { text: { zh: '10. 根据普通话声韵配合规律，与 f 相拼的韵母是…………。  A. 齐齿呼、撮口呼   B. 开口呼、齐齿呼   C. 合口呼、撮口呼   D. 开口呼、合口呼', pinyin: '10.', vi: '10. Vận mẫu ghép với f?' }, answerHint: 'D. 开口呼、合口呼' },
          { text: { zh: '11. “比”的第一笔是…………。  A. 撇点   B. 竖   C. 横   D. 竖右弯钩', pinyin: '11.', vi: '11. Nét đầu chữ "比"?' }, answerHint: 'C. 横' },
          { text: { zh: '12. 属于舌尖后音的声母是…………。  A. b p m f   B. z c s   C. d t n l   D. zh ch sh r', pinyin: '12.', vi: '12. Thanh mẫu đầu lưỡi sau?' }, answerHint: 'D. zh ch sh r' },
          { text: { zh: '13. 汉字记录的是…………。  A. 词   B. 语素   C. 音节   D. 音素', pinyin: '13.', vi: '13. Chữ Hán ghi lại?' }, answerHint: 'B. 语素' },
          { text: { zh: '14. b d g z zh j 的相同点在于都是…………。  A. 塞擦音   B. 不送气音   C. 送气音   D. 塞音', pinyin: '14.', vi: '14. Điểm chung của b d g z zh j?' }, answerHint: 'B. 不送气音' },
          { text: { zh: '15. 元音和辅音的根本区别在于…………。  A. 共鸣器形状不同   B. 声带是否颤动   C. 气流是否受到阻碍   D. 气流强弱不同', pinyin: '15.', vi: '15. Khác biệt căn bản nguyên âm & phụ âm?' }, answerHint: 'C. 气流是否受到阻碍' },
        ],
      },
      {
        title: {
          zh: '五、简答题（3分）',
          pinyin: 'Jiǎndátí (3 fēn)',
          vi: 'V. Tự luận ngắn (3 điểm)',
        },
        items: [
          { text: { zh: '1. 现代汉语在语音方面主要有哪些特点？', pinyin: '1.', vi: '1. Đặc điểm ngữ âm của tiếng Hán hiện đại?' } },
          { text: { zh: '2. 为什么说汉字是形音义的统一体？', pinyin: '2.', vi: '2. Tại sao nói chữ Hán là thể thống nhất hình-âm-nghĩa?' } },
          { text: { zh: '3. 笔画组合有哪几种方式？举例说明。', pinyin: '3.', vi: '3. Các cách kết hợp nét chữ?' } },
        ],
      },
    ],
  },
  {
    id: 'midterm-2',
    shortLabel: 'Đề 2',
    title: {
      zh: '期中考试 – HK I (2026-2027) ĐỀ 2',
      pinyin: 'Qīzhōng kǎoshì – HK I (2026-2027) Dì 2 tào',
      vi: 'Đề thi Giữa kỳ chính thức HK I (2026-2027) — Đề 2',
    },
    subtitle: 'Nguyên văn từ file: đề thi giữa kì chính thức NAVT.docx',
    sections: [
      {
        title: {
          zh: 'I. 用国际音标为下列汉字注音（2分）',
          pinyin: 'Yòng guójì yīnbiāo zhùyīn (2 fēn)',
          vi: 'I. Dùng phiên âm quốc tế (IPA) chú âm cho các chữ Hán sau (2 điểm)',
        },
        finalExamNote: 'Lưu ý cuối kỳ: Đề cuối kỳ ĐÃ BỎ hoàn toàn phần viết IPA.',
        items: [
          { text: { zh: '1. 清晨阳光轻轻洒向大地。', pinyin: 'Qīngchén yángguāng qīngqīng sǎ xiàng dàdì.', vi: 'Ánh nắng sáng sớm nhẹ nhàng rải xuống mặt đất.' } },
          { text: { zh: '2. 好朋友要互相帮助体谅。', pinyin: 'Hǎo péngyou yào hùxiāng bāngzhù tǐliàng.', vi: 'Bạn tốt phải giúp đỡ và thông cảm lẫn nhau.' } },
        ],
      },
      {
        title: {
          zh: 'II. 写出下列汉字的笔画、读音、笔顺（1.5分）',
          pinyin: 'Xiěchū bǐhuà, dúyīn, bǐshùn (1.5 fēn)',
          vi: 'II. Viết số nét, âm đọc và thứ tự nét (1.5 điểm) — Ví dụ: 他（5画）【 tʰɑ 】 丿 亻 ｲ ｲ乜 他',
        },
        finalExamNote: 'Lưu ý cuối kỳ: Bút thuận chuyển sang dạng trắc nghiệm A-B-C-D.',
        items: [
          { text: { zh: '1. 再：（　　）【　　　　】', pinyin: 'zài', vi: 'Chữ 再' }, answerHint: '6画 【zài】 一 丨 𠃌 丨 一 一' },
          { text: { zh: '2. 远：（　　）【　　　　】', pinyin: 'yuǎn', vi: 'Chữ 远' }, answerHint: '7画 【yuǎn】 一 一 丿 乚 丶 ㇋ ㇏' },
          { text: { zh: '3. 里：（　　）【　　　　】', pinyin: 'lǐ', vi: 'Chữ 里' }, answerHint: '7画 【lǐ】 丨 𠃍 一 一 丨 一 一' },
          { text: { zh: '4. 为：（　　）【　　　　】', pinyin: 'wèi', vi: 'Chữ 为' }, answerHint: '4画 【wèi】 丶 丿 𠃌 丶' },
          { text: { zh: '5. 海：（　　）【　　　　】', pinyin: 'hǎi', vi: 'Chữ 海' }, answerHint: '10画 【hǎi】 丶 丶 ㇀ 丿 一 𡿨 𠃌 丶 一 丶' },
          { text: { zh: '6. 惯：（　　）【　　　　】', pinyin: 'guàn', vi: 'Chữ 惯' }, answerHint: '11画 【guàn】 丶 丶 丨 𡿨 𠃌 丨 一 丨 𠃍 丿 丶' },
        ],
      },
      {
        title: {
          zh: 'III. 填空题（2分）',
          pinyin: 'Tiánkòngtí (2 fēn)',
          vi: 'III. Điền vào chỗ trống (2 điểm)',
        },
        items: [
          {
            text: { zh: '1. 普通话音节由（1）__________________、（2）__________________ 和（3）__________________ 三部分组成。', pinyin: '1.', vi: '1. Âm tiết Phổ thông thoại gồm 3 phần (1), (2), (3).' },
            answerHint: '(1) 声母 (2) 韵母 (3) 声调',
          },
          {
            text: { zh: '2. 根据统计，汉字的总数在（4）__________________ 以上。', pinyin: '2.', vi: '2. Tổng số chữ Hán trên (4) ______.' },
            answerHint: '(4) 八万（8万）',
          },
          {
            text: { zh: '3. 传统的汉字造字法有（5）__________________、（6）__________________、（7）__________________、（8）__________________ 四种。', pinyin: '3.', vi: '3. Bốn phép tạo chữ truyền thống (5)-(8).' },
            answerHint: '(5) 象形 (6) 指事 (7) 会意 (8) 形声',
          },
          {
            text: { zh: '4.（9）__________________ 是一个语音系统中能够区别意义的最小语音单位。', pinyin: '4.', vi: '4. (9) ______ là đơn vị ngữ âm nhỏ nhất phân biệt nghĩa.' },
            answerHint: '(9) 音位',
          },
          {
            text: { zh: '5. 世界上的文字分为表意文字和（10）__________________ 两种性质不同的文字，汉字属于表意文字。', pinyin: '5.', vi: '5. Văn tự thế giới chia thành biểu ý và (10) ______.' },
            answerHint: '(10) 表音文字',
          },
        ],
      },
      {
        title: {
          zh: 'IV. 选择题（请把正确答案的字母代号填在答题表内）（4.5分）',
          pinyin: 'Xuǎnzétí (4.5 fēn)',
          vi: 'IV. Trắc nghiệm chọn đáp án đúng (15 câu)',
        },
        items: [
          { text: { zh: '1. 下列叙述不正确的是______。  A. 汉字是世界上历史最悠久的文字   B. 汉字是非拼音文字   C. 汉字是语素文字   D. 汉字是只表意不表音的文字', pinyin: '1.', vi: '1. Câu nào KHÔNG ĐÚNG?' }, answerHint: 'D' },
          { text: { zh: '2. “米老鼠”一词连读时前两个音节的声调的实际调值是______。  A. 阳平、半上   B. 半上、阳平   C. 阳平、阳平   D. 半上、半上', pinyin: '2.', vi: '2. Điệu trị thực tế 2 âm đầu của "米老鼠"?' }, answerHint: 'B. 半上、阳平' },
          { text: { zh: '3. b d g z zh j 的相同点在于都是______。  A. 塞擦音   B. 送气音   C. 不送气音   D. 塞音', pinyin: '3.', vi: '3. Điểm chung của b d g z zh j?' }, answerHint: 'C. 不送气音' },
          { text: { zh: '4. 下列汉字中，由四个音素组成的音节是______。  A. 送   B. 扬   C. 有   D. 嘴', pinyin: '4.', vi: '4. Chữ nào gồm 4 âm tố?' }, answerHint: 'D. 嘴' },
          { text: { zh: '5. “比”的第一笔是______。  A. 撇点   B. 竖   C. 横   D. 竖右弯钩', pinyin: '5.', vi: '5. Nét đầu chữ "比"?' }, answerHint: 'C. 横' },
          { text: { zh: '6. 决定音素不同的因素是______。  A. 音高   B. 音色   C. 音长   D. 音强', pinyin: '6.', vi: '6. Yếu tố quyết định sự khác nhau của âm tố?' }, answerHint: 'B. 音色' },
          { text: { zh: '7. 下列各组中，发音部位相同的是______。  A. m n ng   B. c s x   C. n l t   D. z zh j', pinyin: '7.', vi: '7. Nhóm cùng vị trí phát âm?' }, answerHint: 'C. n l t' },
          { text: { zh: '8. 下列汉字中是指事字的选项是______。  A. 至   B. 只   C. 下   D. 云', pinyin: '8.', vi: '8. Chữ nào là Chỉ sự?' }, answerHint: 'C. 下' },
          { text: { zh: '9. “象”字的笔画共有______。  A. 10画   B. 11画   C. 12画   D. 9画', pinyin: '9.', vi: '9. Số nét chữ "象"?' }, answerHint: 'B. 11画' },
          { text: { zh: '10. 发音体颤动次数越多，则______。  A. 声音高   B. 声音强   C. 与声音的高低无关   D. 声音低', pinyin: '10.', vi: '10. Vật phát âm rung càng nhiều thì?' }, answerHint: 'A. 声音高' },
          { text: { zh: '11. 属于舌尖后音的声母是______。  A. zh ch sh r   B. d t n l   C. b p m f   D. z c s', pinyin: '11.', vi: '11. Thanh mẫu đầu lưỡi sau?' }, answerHint: 'A. zh ch sh r' },
          { text: { zh: '12. 元音和辅音的根本区别在于______。  A. 气流强弱不同   B. 声音是否颤动   C. 共鸣器形状不同   D. 气流是否受到阻碍', pinyin: '12.', vi: '12. Khác biệt căn bản nguyên âm & phụ âm?' }, answerHint: 'D. 气流是否受到阻碍' },
          { text: { zh: '13. 现代汉字中经常用在报刊、图书中的正文和经常用在标题中的是______。  A. 仿宋体和长仿宋   B. 仿宋体和黑体   C. 楷体和黑体   D. 宋体和黑体', pinyin: '13.', vi: '13. Chữ dùng cho nội dung và tiêu đề sách báo?' }, answerHint: 'D. 宋体和黑体' },
          { text: { zh: '14. 下列韵母中都是二合复韵母的是______。  A. guī、zhōu   B. xué、jiā   C. hǎo、lín   D. jiǔ、mǎi', pinyin: '14.', vi: '14. Cặp nào đều là vận mẫu kép nhị hợp?' }, answerHint: 'B. xué、jiā' },
          { text: { zh: '15. 根据普通话声韵配合规律，与 f 相拼的韵母是______。  A. 开口呼、合口呼   B. 合口呼、撮口呼   C. 开口呼、齐齿呼   D. 齐齿呼、撮口呼', pinyin: '15.', vi: '15. Vận mẫu ghép với f?' }, answerHint: 'A. 开口呼、合口呼' },
        ],
      },
      {
        title: {
          zh: 'V. 简答题（3分）',
          pinyin: 'Jiǎndátí (3 fēn)',
          vi: 'V. Tự luận ngắn (3 điểm)',
        },
        items: [
          { text: { zh: '1. 汉字笔顺规则，举例说明。', pinyin: '1.', vi: '1. Các quy tắc bút thuận chữ Hán, lấy ví dụ.' } },
          { text: { zh: '2. 什么是语音？', pinyin: '2.', vi: '2. Ngữ âm là gì?' } },
          { text: { zh: '3. 汉语拼音方案有几个部分组成，其主要作用是什么？', pinyin: '3.', vi: '3. Phương án Bính âm gồm mấy phần, tác dụng chính là gì?' } },
        ],
      },
    ],
  },
];

// === Câu hỏi trích từ Đề thi giữa kỳ (đã lọc theo cấu trúc Cuối kỳ: bỏ viết tay IPA) ===
export const MIDTERM_QUESTIONS: AnyQuestion[] = [
  // 填空题
  {
    id: 'mid-fill-1',
    chapter: 2,
    type: 'fill',
    source: 'midterm',
    pageTag: '期中 Đề 1',
    prompt: {
      zh: '音节结构中声母后头的部分是韵母，在普通话中，它共有39个，主要由______构成。',
      pinyin: 'Yùnmǔ gòngyǒu 39 gè, zhǔyào yóu ______ gòuchéng.',
      vi: 'Vận mẫu có 39 âm, chủ yếu do ______ cấu thành.',
    },
    acceptedAnswers: ['元音'],
    displayAnswer: { zh: '元音', pinyin: 'yuányīn', vi: 'nguyên âm' },
    explanation: { zh: '韵母主要由元音构成（鼻韵母为元音加鼻辅音）。', pinyin: 'Yuányīn.', vi: 'Nguyên âm.' },
  },
  {
    id: 'mid-fill-2',
    chapter: 2,
    type: 'fill',
    source: 'midterm',
    pageTag: '期中 Đề 1/2',
    prompt: {
      zh: '普通话音节由声母、韵母和______三部分组成。',
      pinyin: 'Pǔtōnghuà yīnjié yóu shēngmǔ, yùnmǔ hé ______ sān bùfen zǔchéng.',
      vi: 'Âm tiết Phổ thông thoại gồm thanh mẫu, vận mẫu và ______.',
    },
    acceptedAnswers: ['声调'],
    displayAnswer: { zh: '声调', pinyin: 'shēngdiào', vi: 'thanh điệu' },
    explanation: { zh: '普通话音节三大部分：声母、韵母、声调。', pinyin: 'Shēngdiào.', vi: 'Thanh điệu.' },
  },
  {
    id: 'mid-fill-3',
    chapter: 2,
    type: 'fill',
    source: 'midterm',
    pageTag: '期中 Đề 2',
    prompt: {
      zh: '______是一个语音系统中能够区别意义的最小语音单位。',
      pinyin: '______ shì yī gè yǔyīn xìtǒng zhōng nénggòu qūbié yìyì de zuìxiǎo yǔyīn dānwèi.',
      vi: '______ là đơn vị ngữ âm nhỏ nhất có khả năng phân biệt nghĩa trong một hệ thống ngữ âm.',
    },
    acceptedAnswers: ['音位'],
    displayAnswer: { zh: '音位', pinyin: 'yīnwèi', vi: 'âm vị' },
    explanation: { zh: '注意区分：音素是从音色划分的最小单位；音位是能区别意义的最小语音单位。', pinyin: 'Yīnwèi.', vi: 'Âm vị (音位).' },
  },
  {
    id: 'mid-fill-4',
    chapter: 3,
    type: 'fill',
    source: 'midterm',
    pageTag: '期中 Đề 1/2',
    prompt: {
      zh: '根据统计，汉字的总数在______以上。',
      pinyin: 'Gēnjù tǒngjì, Hànzì de zǒngshù zài ______ yǐshàng.',
      vi: 'Theo thống kê, tổng số chữ Hán hiện có trên ______.',
    },
    acceptedAnswers: ['八万', '8万', '80000', '九万', '六万'],
    displayAnswer: { zh: '八万（8万）', pinyin: 'bāwàn', vi: '8 vạn (80.000)' },
    explanation: { zh: '《汉语大字典》等统计汉字总数在八万以上。', pinyin: 'Bāwàn.', vi: 'Trên 80.000 chữ.' },
  },
  {
    id: 'mid-fill-5',
    chapter: 3,
    type: 'fill',
    source: 'midterm',
    pageTag: '期中 Đề 2',
    prompt: {
      zh: '世界上的文字分为表意文字和______两种性质不同的文字，汉字属于表意文字。',
      pinyin: 'Shìjiè shàng de wénzì fēnwéi biǎoyì wénzì hé ______ liǎng zhǒng.',
      vi: 'Văn tự trên thế giới chia thành văn tự biểu ý và ______.',
    },
    acceptedAnswers: ['表音文字', '拼音文字'],
    displayAnswer: { zh: '表音文字（拼音文字）', pinyin: 'biǎoyīn wénzì', vi: 'văn tự biểu âm' },
    explanation: { zh: '世界文字两大类：表意文字与表音文字（拼音文字）。', pinyin: 'Biǎoyīn wénzì.', vi: 'Văn tự biểu âm.' },
  },

  // 选择题 ABCD
  {
    id: 'mid-abcd-1',
    chapter: 2,
    type: 'abcd',
    source: 'midterm',
    pageTag: '期中 Đề 1/2',
    prompt: {
      zh: '下列各组中，发音部位相同的是：',
      pinyin: 'Xiàliè gè zǔ zhōng, fāyīn bùwèi xiāngtóng de shì:',
      vi: 'Nhóm thanh mẫu nào có cùng vị trí phát âm?',
    },
    options: [
      { key: 'A', text: { zh: 'c、s、x', pinyin: 'c, s, x', vi: 'c, s (đầu lưỡi trước) / x (mặt lưỡi)' } },
      { key: 'B', text: { zh: 'n、l、t', pinyin: 'n, l, t', vi: 'đều là âm đầu lưỡi giữa' } },
      { key: 'C', text: { zh: 'z、zh、j', pinyin: 'z, zh, j', vi: '3 vị trí khác nhau' } },
      { key: 'D', text: { zh: 'm、n、ng', pinyin: 'm, n, ng', vi: 'hai môi / đầu lưỡi / cuống lưỡi' } },
    ],
    answer: 'B',
    explanation: { zh: 'd、t、n、l 均属于舌尖中音（发音部位相同）。', pinyin: 'B.', vi: 'n, l, t đều là âm đầu lưỡi giữa.' },
  },
  {
    id: 'mid-abcd-2',
    chapter: 2,
    type: 'abcd',
    source: 'midterm',
    pageTag: '期中 Đề 1/2',
    prompt: {
      zh: '决定音素不同的因素是：',
      pinyin: 'Juédìng yīnsù bùtóng de yīnsù shì:',
      vi: 'Yếu tố quyết định sự khác nhau giữa các âm tố là:',
    },
    options: [
      { key: 'A', text: { zh: '音长', pinyin: 'Yīncháng', vi: 'Trường độ' } },
      { key: 'B', text: { zh: '音强', pinyin: 'Yīnqiáng', vi: 'Cường độ' } },
      { key: 'C', text: { zh: '音色', pinyin: 'Yīnsè', vi: 'Âm sắc' } },
      { key: 'D', text: { zh: '音高', pinyin: 'Yīngāo', vi: 'Cao độ' } },
    ],
    answer: 'C',
    explanation: { zh: '音素是从音色角度划分出来的最小语音单位。', pinyin: 'C.', vi: 'Âm sắc (音色).' },
  },
  {
    id: 'mid-abcd-3',
    chapter: 2,
    type: 'abcd',
    source: 'midterm',
    pageTag: '期中 Đề 1/2',
    prompt: {
      zh: '发音体颤动次数越多，则：',
      pinyin: 'Fāyīntǐ chàndòng cìshù yuè duō, zé:',
      vi: 'Vật phát âm rung động càng nhiều lần (tần số càng cao) thì:',
    },
    options: [
      { key: 'A', text: { zh: '声音高', pinyin: 'Shēngyīn gāo', vi: 'Âm càng cao' } },
      { key: 'B', text: { zh: '声音低', pinyin: 'Shēngyīn dī', vi: 'Âm càng thấp' } },
      { key: 'C', text: { zh: '与声音的高低无关', pinyin: 'Wúguān', vi: 'Không liên quan độ cao' } },
      { key: 'D', text: { zh: '声音强', pinyin: 'Shēngyīn qiáng', vi: 'Âm càng mạnh' } },
    ],
    answer: 'A',
    explanation: { zh: '音高取决于发音体振动的频率（颤动次数越多，声音越高）。', pinyin: 'A.', vi: 'Âm càng cao.' },
  },
  {
    id: 'mid-abcd-4',
    chapter: 2,
    type: 'abcd',
    source: 'midterm',
    pageTag: '期中 Đề 1/2',
    prompt: {
      zh: '根据普通话声韵配合规律，与 f 相拼的韵母是：',
      pinyin: 'Yǔ f xiāngpīn de yùnmǔ shì:',
      vi: 'Vận mẫu ghép được với thanh mẫu f là:',
    },
    options: [
      { key: 'A', text: { zh: '齐齿呼、撮口呼', pinyin: 'qíchǐ, cuōkǒu', vi: 'Tề xỉ, Toát khẩu' } },
      { key: 'B', text: { zh: '开口呼、齐齿呼', pinyin: 'kāikǒu, qíchǐ', vi: 'Khai khẩu, Tề xỉ' } },
      { key: 'C', text: { zh: '合口呼、撮口呼', pinyin: 'hékǒu, cuōkǒu', vi: 'Hợp khẩu, Toát khẩu' } },
      { key: 'D', text: { zh: '开口呼、合口呼', pinyin: 'kāikǒu, hékǒu', vi: 'Khai khẩu, Hợp khẩu' } },
    ],
    answer: 'D',
    explanation: { zh: '唇齿音 f 只能拼开口呼和合口呼（仅 u）。', pinyin: 'D.', vi: 'f chỉ ghép Khai khẩu hô và Hợp khẩu hô.' },
  },
  {
    id: 'mid-abcd-5',
    chapter: 2,
    type: 'abcd',
    source: 'midterm',
    pageTag: '期中 Đề 1/2',
    prompt: {
      zh: 'b d g z zh j 的相同点在于都是：',
      pinyin: 'b d g z zh j de xiāngtóngdiǎn zàiyú dōu shì:',
      vi: 'Điểm chung của b, d, g, z, zh, j là đều là:',
    },
    options: [
      { key: 'A', text: { zh: '塞擦音', pinyin: 'Sècāyīn', vi: 'Âm tắc xát' } },
      { key: 'B', text: { zh: '不送气音', pinyin: 'Bù sòngqìyīn', vi: 'Âm không bật hơi' } },
      { key: 'C', text: { zh: '送气音', pinyin: 'Sòngqìyīn', vi: 'Âm bật hơi' } },
      { key: 'D', text: { zh: '塞音', pinyin: 'Sèyīn', vi: 'Âm tắc' } },
    ],
    answer: 'B',
    explanation: { zh: 'b, d, g（不送气塞音）和 z, zh, j（不送气塞擦音）都是不送气清音。', pinyin: 'B.', vi: 'Đều là âm không bật hơi.' },
  },
  {
    id: 'mid-abcd-6',
    chapter: 2,
    type: 'abcd',
    source: 'midterm',
    pageTag: '期中 Đề 1/2',
    prompt: {
      zh: '元音和辅音的根本区别在于：',
      pinyin: 'Yuányīn hé fǔyīn de gēnběn qūbié zàiyú:',
      vi: 'Sự khác biệt căn bản giữa Nguyên âm và Phụ âm là:',
    },
    options: [
      { key: 'A', text: { zh: '共鸣器形状不同', pinyin: 'Gòngmíngqì xíngzhuàng', vi: 'Hình dạng hộp cộng hưởng' } },
      { key: 'B', text: { zh: '声带是否颤动', pinyin: 'Shēngdài chàndòng', vi: 'Dây thanh có rung không' } },
      { key: 'C', text: { zh: '气流是否受到阻碍', pinyin: "Qìliú shìfǒu shòudào zǔ'ài", vi: 'Luồng hơi có bị cản trở không' } },
      { key: 'D', text: { zh: '气流强弱不同', pinyin: 'Qìliú qiángruò', vi: 'Độ mạnh yếu luồng hơi' } },
    ],
    answer: 'C',
    explanation: { zh: '发元音气流不受阻，发辅音气流受阻，这是根本区别。', pinyin: 'C.', vi: 'Luồng hơi có bị cản trở hay không.' },
  },
  {
    id: 'mid-abcd-7',
    chapter: 2,
    type: 'abcd',
    source: 'midterm',
    pageTag: '期中 Đề 2',
    prompt: {
      zh: '“米老鼠”一词连读时前两个音节的声调的实际调值是：',
      pinyin: '"Mǐlǎoshǔ" liándú shí qián liǎng gè yīnjié de shíjì diàozhí shì:',
      vi: 'Khi đọc liền "米老鼠" (3-3-3), giá trị điệu thực tế của 2 âm tiết đầu là:',
    },
    options: [
      { key: 'A', text: { zh: '阳平、半上', pinyin: 'Yángpíng, bànshǎng', vi: 'Dương bình, Nửa thượng' } },
      { key: 'B', text: { zh: '半上、阳平', pinyin: 'Bànshǎng, yángpíng', vi: 'Nửa thượng (21), Dương bình (35)' } },
      { key: 'C', text: { zh: '阳平、阳平', pinyin: 'Yángpíng, yángpíng', vi: 'Dương bình, Dương bình' } },
      { key: 'D', text: { zh: '半上、半上', pinyin: 'Bànshǎng, bànshǎng', vi: 'Nửa thượng, Nửa thượng' } },
    ],
    answer: 'B',
    explanation: { zh: '“米 | 老鼠”为 1+2 结构，“老鼠”先变调为 láo(35)shǔ(214)，因此“米”在阳平前读半上(21)。', pinyin: 'B.', vi: 'mǐ(21) láo(35) shǔ(214).' },
  },
  {
    id: 'mid-abcd-8',
    chapter: 2,
    type: 'abcd',
    source: 'midterm',
    pageTag: '期中 Đề 2',
    prompt: {
      zh: '下列汉字中，由四个音素组成的音节是：',
      pinyin: 'Yóu sì gè yīnsù zǔchéng de yīnjié shì:',
      vi: 'Chữ Hán nào có âm tiết gồm 4 âm tố?',
    },
    options: [
      { key: 'A', text: { zh: '送', pinyin: 'sòng (s-u-ng: 3)', vi: '3 âm tố' } },
      { key: 'B', text: { zh: '扬', pinyin: 'yáng (i-a-ng: 3)', vi: '3 âm tố' } },
      { key: 'C', text: { zh: '有', pinyin: 'yǒu (i-o-u: 3)', vi: '3 âm tố' } },
      { key: 'D', text: { zh: '嘴', pinyin: 'zuǐ (z-u-e-i: 4)', vi: '4 âm tố (z+u+e+i)' } },
    ],
    answer: 'D',
    explanation: { zh: '“嘴”拼作 zuǐ（实为 zuei），包含 z、u、ê、i 四个音素；ng 只算一个辅音音素。', pinyin: 'D.', vi: '嘴 (z-u-e-i) có 4 âm tố.' },
  },
  {
    id: 'mid-abcd-9',
    chapter: 2,
    type: 'abcd',
    source: 'midterm',
    pageTag: '期中 Đề 2',
    prompt: {
      zh: '下列韵母中都是二合复韵母的是：',
      pinyin: 'Dōu shì èrhé fùyùnmǔ de shì:',
      vi: 'Cặp nào cả 2 đều là vận mẫu kép nhị hợp (2 nguyên âm)?',
    },
    options: [
      { key: 'A', text: { zh: 'guī、zhōu', pinyin: 'uei (3), ou (2)', vi: 'uei có 3 nguyên âm' } },
      { key: 'B', text: { zh: 'xué、jiā', pinyin: 'üe (2), ia (2)', vi: 'üe và ia đều có 2 nguyên âm' } },
      { key: 'C', text: { zh: 'hǎo、lín', pinyin: 'ao (2), in (鼻韵)', vi: 'lín là vận mẫu mũi' } },
      { key: 'D', text: { zh: 'jiǔ、mǎi', pinyin: 'iou (3), ai (2)', vi: 'iou có 3 nguyên âm' } },
    ],
    answer: 'B',
    explanation: { zh: 'xué(üe) 和 jiā(ia) 均由两个元音复合而成，是二合复韵母。', pinyin: 'B.', vi: 'Đáp án B.' },
  },
  {
    id: 'mid-abcd-10',
    chapter: 3,
    type: 'abcd',
    source: 'midterm',
    pageTag: '期中 Đề 1/2',
    prompt: {
      zh: '现代汉字中经常用在报刊、图书中的正文和经常用在标题中的是：',
      pinyin: 'Cháng yòngzài bàokān túshū zhèngwén hé biāotí zhōng de zìtǐ shì:',
      vi: 'Font chữ thường dùng cho nội dung chính và tiêu đề trong sách báo là:',
    },
    options: [
      { key: 'A', text: { zh: '楷体和黑体', pinyin: 'Kǎitǐ hé Hēitǐ', vi: 'Khải thể và Hắc thể' } },
      { key: 'B', text: { zh: '仿宋体和黑体', pinyin: 'Fǎngsòngtǐ hé Hēitǐ', vi: 'Phỏng Tống và Hắc thể' } },
      { key: 'C', text: { zh: '宋体和黑体', pinyin: 'Sòngtǐ hé Hēitǐ', vi: 'Tống thể (nội dung) và Hắc thể (tiêu đề)' } },
      { key: 'D', text: { zh: '仿宋体和长仿宋', pinyin: 'Fǎngsòngtǐ', vi: 'Phỏng Tống' } },
    ],
    answer: 'C',
    explanation: { zh: '印刷排版中正文多用宋体，标题多用黑体。', pinyin: 'C.', vi: 'Tống thể và Hắc thể.' },
  },
  {
    id: 'mid-abcd-11',
    chapter: 3,
    type: 'abcd',
    source: 'midterm',
    pageTag: '期中 Đề 1/2',
    prompt: {
      zh: '下列说法不正确的是：',
      pinyin: 'Xiàliè shuōfǎ bù zhèngquè de shì:',
      vi: 'Phát biểu nào KHÔNG ĐÚNG về chữ Hán?',
    },
    options: [
      { key: 'A', text: { zh: '汉字是只表意不表音的文字', pinyin: 'zhǐ biǎoyì bù biǎoyīn', vi: 'chỉ biểu ý không biểu âm' } },
      { key: 'B', text: { zh: '汉字是语素文字', pinyin: 'yǔsù wénzì', vi: 'là văn tự hình vị' } },
      { key: 'C', text: { zh: '汉字是非拼音文字', pinyin: 'fēi pīnyīn wénzì', vi: 'không phải chữ ghi âm' } },
      { key: 'D', text: { zh: '汉字是世界上历史最悠久的文字', pinyin: 'lìshǐ zuì yōujiǔ', vi: 'lịch sử lâu đời nhất' } },
    ],
    answer: 'A',
    explanation: { zh: '现代汉字中80%以上是形声字，形声字的声旁具有表音功能，因此汉字并非“只表意不表音”。', pinyin: 'A.', vi: 'Chữ Hình thanh có thanh bàng biểu âm nên câu A sai.' },
  },
  {
    id: 'mid-abcd-12',
    chapter: 3,
    type: 'abcd',
    source: 'midterm',
    pageTag: '期中 Đề 1',
    prompt: {
      zh: '“姨”字的笔画共有：',
      pinyin: '"Yí" zì de bǐhuà gòngyǒu:',
      vi: 'Chữ "姨" có tổng cộng bao nhiêu nét?',
    },
    options: [
      { key: 'A', text: { zh: '10画', pinyin: '10 huà', vi: '10 nét' } },
      { key: 'B', text: { zh: '9画', pinyin: '9 huà', vi: '9 nét' } },
      { key: 'C', text: { zh: '11画', pinyin: '11 huà', vi: '11 nét' } },
      { key: 'D', text: { zh: '8画', pinyin: '8 huà', vi: '8 nét' } },
    ],
    answer: 'B',
    explanation: { zh: '“女”(3画) + “夷”(6画) = 9画。', pinyin: 'B.', vi: '9 nét.' },
  },

  // 笔顺选择题 (Chuyển từ Phần II đề giữa kỳ sang format Trắc nghiệm cuối kỳ!)
  {
    id: 'mid-stroke-1',
    chapter: 3,
    type: 'stroke',
    source: 'midterm',
    pageTag: '期中 Đề 1/2',
    targetChar: '比',
    prompt: { zh: '“比”字的第一笔是：', pinyin: '"Bǐ" zì de dì yī bǐ shì:', vi: 'Nét đầu tiên của chữ "比" là:' },
    options: [
      { key: 'A', text: { zh: '撇点', pinyin: 'Piědiǎn', vi: 'Phẩy chấm' } },
      { key: 'B', text: { zh: '竖', pinyin: 'Shù', vi: 'Sổ' } },
      { key: 'C', text: { zh: '横', pinyin: 'Héng', vi: 'Ngang' } },
      { key: 'D', text: { zh: '竖右弯钩', pinyin: 'Shùwāngōu', vi: 'Sổ cong móc' } },
    ],
    answer: 'C',
    explanation: { zh: '“比”共4画：横、竖提、撇、竖弯钩。第一笔是横。', pinyin: 'C.', vi: 'Nét 1 là 横.' },
  },
  {
    id: 'mid-stroke-2',
    chapter: 3,
    type: 'stroke',
    source: 'midterm',
    pageTag: '期中 Đề 1/2',
    targetChar: '里',
    prompt: { zh: '“里”字的第五笔是：', pinyin: '"Lǐ" zì de dì wǔ bǐ shì:', vi: 'Nét thứ 5 của chữ "里" là:' },
    options: [
      { key: 'A', text: { zh: '横', pinyin: 'Héng', vi: 'Ngang' } },
      { key: 'B', text: { zh: '竖', pinyin: 'Shù', vi: 'Sổ' } },
      { key: 'C', text: { zh: '横折', pinyin: 'Héngzhé', vi: 'Ngang gập' } },
      { key: 'D', text: { zh: '提', pinyin: 'Tí', vi: 'Hất' } },
    ],
    answer: 'B',
    explanation: { zh: '“里”共7画：竖、横折、横、横、竖、横、横（先写“曰”内两横，再写中竖，最后写下面两横）。', pinyin: 'B.', vi: 'Nét 5 là 竖.' },
  },
  {
    id: 'mid-stroke-3',
    chapter: 3,
    type: 'stroke',
    source: 'midterm',
    pageTag: '期中 Đề 1',
    targetChar: '非',
    prompt: { zh: '“非”字的正确笔顺是：', pinyin: '"Fēi" zì de zhèngquè bǐshùn shì:', vi: 'Thứ tự nét đúng của chữ "非" là:' },
    options: [
      { key: 'A', text: { zh: '竖、横、横、横、竖、横、横、横', pinyin: 'shù, 3 héng, shù, 3 héng', vi: 'Sổ trái + 3 ngang, Sổ phải + 3 ngang' } },
      { key: 'B', text: { zh: '横、竖、横、横、竖、横、横、横', pinyin: 'héng, shù...', vi: 'Ngang trước sổ sau' } },
      { key: 'C', text: { zh: '竖、竖、横、横、横、横、横、横', pinyin: '2 shù, 6 héng', vi: '2 sổ trước 6 ngang' } },
      { key: 'D', text: { zh: '横、横、横、竖、竖、横、横、横', pinyin: '3 héng, 2 shù...', vi: '3 ngang trái trước sổ' } },
    ],
    answer: 'A',
    explanation: { zh: '“非”共8画：先写左竖和左三横，再写右竖和右三横。', pinyin: 'A.', vi: 'Đáp án A.' },
  },
  {
    id: 'mid-stroke-4',
    chapter: 3,
    type: 'stroke',
    source: 'midterm',
    pageTag: '期中 Đề 2',
    targetChar: '再',
    prompt: { zh: '“再”字的第四笔是：', pinyin: '"Zài" zì de dì sì bǐ shì:', vi: 'Nét thứ 4 của chữ "再" là:' },
    options: [
      { key: 'A', text: { zh: '横', pinyin: 'Héng', vi: 'Ngang' } },
      { key: 'B', text: { zh: '竖', pinyin: 'Shù', vi: 'Sổ' } },
      { key: 'C', text: { zh: '横折钩', pinyin: 'Héngzhégōu', vi: 'Ngang gập móc' } },
      { key: 'D', text: { zh: '点', pinyin: 'Diǎn', vi: 'Chấm' } },
    ],
    answer: 'B',
    explanation: { zh: '“再”共6画：横、竖、横折钩、竖、横、横。第四笔是中间的竖。', pinyin: 'B.', vi: 'Nét 4 là 竖.' },
  },
  {
    id: 'mid-stroke-5',
    chapter: 3,
    type: 'stroke',
    source: 'midterm',
    pageTag: '期中 Đề 2',
    targetChar: '为',
    prompt: { zh: '“为”字的第一笔是：', pinyin: '"Wèi" zì de dì yī bǐ shì:', vi: 'Nét đầu tiên của chữ "为" là:' },
    options: [
      { key: 'A', text: { zh: '撇', pinyin: 'Piě', vi: 'Phẩy' } },
      { key: 'B', text: { zh: '点', pinyin: 'Diǎn', vi: 'Chấm' } },
      { key: 'C', text: { zh: '横折钩', pinyin: 'Héngzhégōu', vi: 'Ngang gập móc' } },
      { key: 'D', text: { zh: '横', pinyin: 'Héng', vi: 'Ngang' } },
    ],
    answer: 'B',
    explanation: { zh: '“为”共4画：点、撇、横折钩、点。第一笔是点。', pinyin: 'B.', vi: 'Nét 1 là 点.' },
  },

  // 简答题
  {
    id: 'mid-essay-1',
    chapter: 3,
    type: 'essay',
    source: 'midterm',
    pageTag: '期中 Đề 1',
    prompt: {
      zh: '为什么说汉字是形音义的统一体？',
      pinyin: 'Wèishénme shuō Hànzì shì xíng yīn yì de tǒngyītǐ?',
      vi: 'Tại sao nói chữ Hán là thể thống nhất của Hình - Âm - Nghĩa?',
    },
    keywords: [
      { zh: '字形（一定的书写形式）', pinyin: 'zìxíng', vi: 'hình chữ' },
      { zh: '字音（代表汉语的音节）', pinyin: 'zìyīn', vi: 'âm đọc' },
      { zh: '字义（代表语素的意义）', pinyin: 'zìyì', vi: 'nghĩa chữ' },
    ],
    sampleAnswer: {
      zh: '任何汉字都同时具备形、音、义三个要素：有一定笔画部件构成的“形”，代表一定汉语读音的“音”，以及所记录语素的“义”。三者缺一不可，共同构成一个完整的汉字。',
      pinyin: 'Hànzì jùbèi xíng, yīn, yì sān yàosù, quē yī bù kě.',
      vi: 'Mỗi chữ Hán đều hội đủ 3 yếu tố: Hình (nét viết), Âm (âm đọc), Nghĩa (ý nghĩa hình vị), thiếu một không thành chữ.',
    },
  },
  {
    id: 'mid-essay-2',
    chapter: 2,
    type: 'essay',
    source: 'midterm',
    pageTag: '期中 Đề 2',
    prompt: {
      zh: '汉语拼音方案有几个部分组成，其主要作用是什么？',
      pinyin: 'Hànyǔ Pīnyīn Fāng\'àn yǒu jǐ gè bùfen zǔchéng, qí zhǔyào zuòyòng shì shénme?',
      vi: 'Phương án Bính âm tiếng Hán gồm mấy phần và tác dụng chính là gì?',
    },
    keywords: [
      { zh: '五个部分：字母表、声母表、韵母表、声调符号、隔音符号', pinyin: 'wǔ gè bùfen', vi: '5 phần: Bảng chữ cái, Thanh mẫu, Vận mẫu, Dấu thanh, Dấu cách âm' },
      { zh: '作用：给汉字注音和作为推广普通话的拼写工具', pinyin: 'zhùyīn yǔ tuīguǎng Pǔtōnghuà', vi: 'chú âm chữ Hán và công cụ phổ biến Phổ thông thoại' },
    ],
    sampleAnswer: {
      zh: '《汉语拼音方案》由字母表、声母表、韵母表、声调符号、隔音符号五个部分组成。主要作用是给汉字注音、拼写普通话，促进汉字教学与普通话推广。',
      pinyin: 'Wǔ gè bùfen; gěi Hànzì zhùyīn hé tuīguǎng Pǔtōnghuà.',
      vi: 'Gồm 5 phần (Bảng chữ cái, Thanh mẫu, Vận mẫu, Dấu thanh, Dấu cách âm); dùng để chú âm chữ Hán và phổ biến Phổ thông thoại.',
    },
  },
];
