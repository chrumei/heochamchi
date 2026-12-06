# Bộ Nguyên Tắc Xây Dựng Web Ôn Thi & Học Tập Cá Nhân

> Tài liệu chuẩn áp dụng xuyên suốt cho tất cả các môn học trên web:
> 1. **Ngữ âm - Văn tự - Từ vựng tiếng Trung Quốc** *(Thi: 28/12/2026 - 07h00)*
> 2. **Viết thư tín thương mại 2** *(Thi: 25/12/2026 - 15h30)*
> 3. **Văn hóa thương mại** *(Thi: 25/12/2026 - 13h00)*
>
> **Mốc hoàn thành ôn tập:** Trước ngày **15/12/2026** để dành thời gian luyện đề.

---

## I. Nguyên tắc Hiển thị & Đa thiết bị (Laptop · iPad · Điện thoại)

1. **Kiểm tra mặc định trên cả 3 thiết bị (3 Breakpoints chuẩn):**
   - **Điện thoại (Mobile):** `375px – 430px` (ưu tiên thao tác 1 tay, điều hướng gọn).
   - **iPad / Tablet:** `768px – 1024px` (cả chiều dọc và chiều ngang).
   - **Laptop / Desktop:** `≥ 1280px`.
   - Mọi màn hình và tính năng sau khi hoàn thiện đều phải được kiểm tra hiển thị và thao tác thực tế trên cả 3 kích thước này.
2. **Cấm tràn ngang (`horizontal overflow`):**
   - Không để bảng biểu, công thức hay sơ đồ tư duy làm vỡ khung hoặc tạo thanh cuộn ngang cho toàn trang trên điện thoại.
   - Bảng lớn phải nằm trong vùng cuộn ngang riêng; Sơ đồ tư duy (Mindmap) trên điện thoại tự động chuyển sang dạng cây dọc gọn gàng hoặc hỗ trợ thu/phóng mượt bằng tay.
3. **Vùng chạm chuẩn (`Touch-friendly`):**
   - Mọi nút bấm (đáp án A/B/C/D, nút bật Pinyin, nút bật Nghĩa, nút chuyển chương) có kích thước tối thiểu `44x44px` để bấm trên điện thoại/iPad không bị nhầm.
4. **Typography chuyên biệt cho Chữ Hán & Pinyin:**
   - Sử dụng bộ font hỗ trợ đầy đủ chữ Hán giản thể và dấu thanh điệu Pinyin (`Noto Sans SC`, `PingFang SC`, `Microsoft YaHei`, `sans-serif`) để không lỗi font, không ô vuông, không lệch dấu thanh điệu (`ā á ǎ à`).
   - Cỡ chữ Hán tối thiểu `18px–20px` (câu hỏi) và `24px–32px` (chữ Hán trong bài tập Bút thuận).
5. **Giao diện nhiều màu sắc nhưng hài hòa, dễ nhìn:**
   - Nền sáng dịu mắt (Warm Off-White), độ tương phản chữ rõ ràng; mỗi môn/chương/dạng bài có mã màu riêng biệt, không chói, không rối mắt khi học lâu.
6. **Tách bạch Pinyin & Nghĩa — Bấm từng chữ xem Pinyin:**
   - Mặc định hiển thị 100% tiếng Trung; người học **bấm trực tiếp vào từng từ/chữ Hán** để bật/tắt Pinyin dạng `<ruby>` ngay trên chữ đó (tránh rối mắt).
   - Tách riêng hoàn toàn **2 công tắc toàn trang độc lập**: `[拼 Pinyin]` và `[译 Nghĩa]`, cùng nút `译` riêng ở từng mục/câu.
   - Khi bật/tắt Pinyin hoặc Nghĩa, các nút bấm bên dưới không bị giật/nhảy làm người dùng bấm nhầm.
7. **Tô đỏ từ khóa trọng điểm trong Lý thuyết (`Key-Term Highlighting`):**
   - Các thuật ngữ cốt lõi, định nghĩa, mốc số lượng và bẫy đề thi trong phần Lý thuyết phải được **bôi đỏ đậm trên nền nhạt** (`#DC2626` / `#FEF2F2`) để quét nhanh khi ôn nước rút.

---

## II. Nguyên tắc Kỹ thuật & Dữ liệu

1. **Lưu trạng thái tự động (`Persistence`):**
   - Toàn bộ tiến độ học, điểm các đề thi thử, Sổ tay lỗi sai và bài đang làm dở phải được lưu tự động (`localStorage` / `IndexedDB`). Tải lại trang hoặc tắt nhầm tab trên điện thoại/iPad không bị mất dữ liệu.
2. **Đồng hồ thi 60 phút chạy chuẩn thời gian thực:**
   - Tính thời gian còn lại theo mốc thời gian kết thúc (`targetTimestamp`), không trừ từng giây thủ công để tránh bị đứng đồng hồ khi chuyển tab hoặc khóa màn hình trên iPad/điện thoại.
   - Có công tắc **Bật / Tắt đồng hồ** để chuyển sang chế độ làm bài không áp lực bất cứ lúc nào.
3. **Chuẩn hóa & Kiểm tra dữ liệu (`Schema Validation`):**
   - Dữ liệu câu hỏi phải có cấu trúc đồng nhất (ID duy nhất, chương, dạng câu hỏi, nội dung chữ Hán, Pinyin, nghĩa tiếng Việt, đáp án đúng, giải thích).
   - Chạy kiểm tra tự động để đảm bảo không có câu hỏi nào thiếu đáp án, thiếu Pinyin, thiếu nghĩa hoặc trùng ID.
4. **Hiệu năng & Độ ổn định:**
   - Tải nhanh, hoạt động mượt trên trình duyệt di động lẫn máy tính; animation (như bút thuận chữ Hán) dùng SVG/Canvas nhẹ.
   - Không để sót lỗi Console/JavaScript khi kiểm tra kỹ thuật.

---

## III. Nguyên tắc Nội dung & Cấu trúc Đề thi

1. **Mặc định 100% Tiếng Trung:**
   - Toàn bộ nội dung lý thuyết, câu hỏi, đáp án, ví dụ mặc định hiển thị bằng tiếng Trung; Pinyin và Nghĩa tiếng Việt chỉ hiện khi người học chủ động bấm mở.
2. **Lý thuyết song song 2 chế độ (Đầy đủ & Trực quan):**
   - **Dạng Trình bày Chi tiết:** Bảng biểu, so sánh 2 cột, ví dụ, bẫy hay sai và từ khóa tô đỏ trọng điểm.
   - **Dạng Sơ đồ tư duy (Center-Out Mindmap):** Tỏa từ tâm, **hiện đủ ý con và ví dụ ngay trên nhánh** (không viết tắt cụt lủn, không gắn ký hiệu kỹ thuật thừa như `A-B-C`), thu gọn/mở rộng được từng nhánh, bấm vào nút bất kỳ để xem giải thích chi tiết ở panel nổi.
3. **Nguồn câu hỏi, Ghi nguồn & Bộ lọc Luyện tập:**
   - Ưu tiên đưa đầy đủ hệ thống câu hỏi **cuối mỗi chương** trong giáo trình PDF/tài liệu của người dùng, kèm câu hỏi trọng tâm bổ sung.
   - **Mọi câu hỏi phải gắn nhãn nguồn rõ ràng** (ví dụ: `教材 P.xx`, `期中 Đề 1/2`, `补充重点`).
   - Khi vào Luyện tập **không tự mở sẵn câu hỏi**, để người học chủ động chọn bộ lọc **Nguồn + Chương + Dạng bài**.
4. **Tham khảo Đề giữa kỳ / Đề mẫu nguyên văn:**
   - Khi có đề giữa kỳ hoặc đề mẫu trong `docs/`, mục Thi thử phải có phần **Tham khảo đề nguyên văn** (trình bày đầy đủ không rút gọn, có **nút chuyển nhanh giữa các đề** và bật/tắt đáp án).
   - Khi bóc câu hỏi từ đề giữa kỳ sang Luyện tập/Thi thử cuối kỳ, phải **lọc bỏ hoặc chuyển đổi** các dạng không thi cuối kỳ để bám sát cấu trúc đề cuối kỳ.
5. **Không gian môn học độc lập (`Subject Isolation`) & Nút hành động nổi bật:**
   - Trang tổng quan của một môn **không chèn thẻ nhắc/quảng cáo môn khác**.
   - Các nút chức năng chính (`Lý thuyết & Sơ đồ`, `Luyện tập`, `Thi thử`) phải thiết kế nổi bật, rõ số lượng bài/đề.
6. **Cấu trúc riêng cho Môn 1 — Ngữ âm - Văn tự - Từ vựng tiếng Trung Quốc:**
   - **Luyện tập:** Chia theo từng kỹ năng (*Đúng/Sai, Trắc nghiệm, Điền trống, Bút thuận, Tự luận ngắn*), lọc theo Nguồn và Chương (Chương 1–4 hoặc Tổng hợp).
   - **10 Đề thi thử hoàn chỉnh:**
     - **Phần Trắc nghiệm:** Tổng **30 câu**, tập trung tỷ trọng lớn vào **Chương 2 (Ngữ âm)** và **Chương 4 (Từ vựng)** (~63–70%), phần còn lại phân bổ cho Chương 1 (Mở đầu) và Chương 3 (Văn tự) (~30–37%), phủ đủ 4 dạng (*Đ/S, Trắc nghiệm, Điền trống, Bút thuận*).
     - **Phần Tự luận:** **3 câu trả lời ngắn** phân bổ đều các chương, kèm từ khóa chấm điểm (`keywords`).
   - **Độ chính xác Bút thuận:** Mọi câu hỏi trắc nghiệm bút thuận phải khớp 100% quy tắc bút thuận chuẩn và khớp với mô phỏng nét viết hiển thị sau khi chọn đáp án.

---

## IV. Công cụ Bảng trắng Luyện viết tay (Split-Screen Whiteboard — Tối ưu cho iPad)

1. **Truy cập mọi lúc & Chế độ Chia đôi màn hình (Split-Screen):**
   - Luôn có nút bật/tắt **Bảng trắng** ở mọi màn hình (đang học lý thuyết, xem Mindmap, luyện tự luận hay làm đề thi thử).
   - Khi bật trên **iPad & Laptop**: Tự động **chia đôi màn hình** (1 bên là nội dung đang học/câu hỏi, 1 bên là Bảng trắng luyện viết; có thể chuyển đổi bố cục Trái–Phải hoặc Trên–Dưới khi xoay dọc iPad).
   - Trên **Điện thoại**: Tự động chia Trên–Dưới gọn gàng để vẫn nhìn được đề và viết được.
2. **Tối ưu cảm ứng & Apple Pencil trên iPad:**
   - Sử dụng **Pointer Events** kết hợp `touch-action: none` trên vùng vẽ để **chống cuộn trang nhầm** khi viết.
   - Hỗ trợ **Chế độ chỉ nhận bút (`Pencil-only mode`)** (tùy chọn bật/tắt) để người dùng có thể tì lòng bàn tay lên màn hình iPad mà không bị lem nét, cùng với nét vẽ mượt (`smooth stroke`).
3. **Đầy đủ công cụ luyện viết cho môn Ngữ âm:**
   - **Đổi nền bảng linh hoạt:** Nền trắng trơn, nền kẻ dòng ngang (luyện viết câu tự luận), và nền **ô chữ Điền (`田字格`) / chữ Mễ (`米字格`)** (luyện viết chữ Hán).
   - **Công cụ vẽ:** Bút viết nhiều màu (Đen, Xanh, Đỏ), Bút highlight, chọn độ dày nét, Tẩy (Eraser), **Undo / Redo**, Xóa toàn bộ bảng.
   - **Lưu giữ bài viết:** Giữ nguyên nét đang viết khi tra cứu Pinyin/Nghĩa hoặc chuyển câu (trừ khi người dùng bấm Xóa), có tùy chọn lưu ảnh nháp về máy.

---

## V. Giao diện, Linh vật & Hệ thống Màu sắc

1. **Nền, Chữ & Linh vật:**
   - Nền chính: `#FAF8F5` (Kem ấm dịu mắt); Thẻ nội dung: `#FFFFFF` viền `#EAE6DF`; Chữ chính: `#1E293B`.
   - Linh vật đồng hành xuyên suốt: **Heo Chăm Chỉ (`HeoLogo`)**.
2. **Mã màu theo Môn học:**
   - Môn 1 (Ngữ âm - Văn tự - Từ vựng): **Academic Navy** (`#2B4C7E` / `#1E3A5F`) đồng bộ bìa giáo trình, kết hợp Xanh Ngọc (`#0F766E`) & Chàm Indigo (`#4338CA`) cho các thẻ hành động.
   - Môn 2 (Viết thư tín thương mại 2): Xanh Ngọc (`#0D9488`) & Xanh Biển (`#0284C7`).
   - Môn 3 (Văn hóa thương mại): Tím Oải Hương (`#7C3AED`) & Hồng Phấn (`#EC4899`).
3. **Mã màu theo Chương (Môn Ngữ âm):**
   - Chương 1: Xanh Dương Pastel (`#E0F2FE` / `#0284C7`)
   - Chương 2: Hồng Đào Pastel (`#FFE4E6` / `#E11D48`)
   - Chương 3: Tím Nhạt Pastel (`#F3E8FF` / `#7E22CE`)
   - Chương 4: Xanh Bạc Hà (`#DCFCE7` / `#15803D`)
4. **Mã màu tách biệt Pinyin & Nghĩa:**
   - Pinyin (`拼`): Chàm Indigo (`#4F46E5`) trên nền `#EEF2FF`.
   - Nghĩa (`译`): Vàng Hổ Phách (`#D97706`) trên nền `#FEF3C7`.
