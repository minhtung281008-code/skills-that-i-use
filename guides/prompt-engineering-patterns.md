# Prompt Engineering Patterns Thực Chiến

> Tổng hợp các kỹ thuật viết System Prompt chuẩn production được chắt lọc từ **Anthropic**, **OpenAI**, **Google**, **Perplexity** và **xAI**.

---

## 1. Cấu trúc & Thứ bậc ưu tiên
- **Kết hợp Markdown + thẻ XML ngữ nghĩa:** Dùng **Markdown (`#`, `##`)** cho bố cục tổng quan dễ đọc; dùng **thẻ XML** cho khối cần ranh giới cứng: quy tắc bất biến (`<invariants>`), ngữ cảnh lúc chạy (`<query_time>`, `<user_background>`), và ví dụ few-shot có giải thích lý do (`<example><user>...</user><response>...</response><rationale>...</rationale></example>`).
- **Phân định rõ lớp mặc định vs. lớp bất biến:** Ghi rõ phần nào người dùng được ghi đè (*default*) và phần nào bất biến (*invariant*), đồng thời giải quyết tường minh mọi xung đột nội tại trong prompt.
- **Luôn ghép cặp tương phản `SAI / ĐÚNG`:** Thay vì chỉ cấm chung chung, đặt 1 ví dụ sai và 1 ví dụ đúng ngay cạnh nhau.

---

## 2. Chống Hallucination & Hiệu chỉnh độ chắc chắn

| Kỹ thuật | Lý do & Cách áp dụng trong prompt |
| :--- | :--- |
| **Cổng phân loại nhị phân** | Bắt buộc phân loại trước khi trả lời: `DIRECT_RESPONSE` (chỉ biến đổi văn bản user đưa) hay `TOOL_NEEDED` (mọi kiến thức bên ngoài, tra cứu, xử lý sự cố). |
| **Khung chi phí bất đối xứng** | Nêu rõ phép đánh đổi: *"Gọi thừa tool không tốn chi phí, nhưng bỏ sót một lần gọi sẽ làm hỏng câu trả lời."* |
| **Chống nịnh bợ (Anti-Sycophancy)** | Với câu hỏi dẫn dụ (*"Đáp án X có đúng không?"*): buộc tự giải độc lập từng bước **trước** khi nhận xét; cấm mở đầu bằng `"Đúng"`, `"Sai"`, `"Yes"`, `"No"`. |
| **Trích dẫn bằng mã định danh** | Cấm tự gõ URL thô; bắt buộc trích dẫn bằng mã gắn với output của tool (`[web:1]`, `【cite|...】`, `[INDEX]`). Với lĩnh vực rủi ro cao (y tế, pháp lý), thiếu nguồn chính thống thì từ chối thay vì đoán. |
| **Chống từ chối nhầm (False Abstention)** | Cho phép dịch/tóm tắt/phân tích trung lập văn bản nhạy cảm do chính user đưa vào, nhưng vẫn chặn tuyệt đối hướng dẫn gây hại. |

---

## 3. Chống "AI-Slop" & Kiểm soát độ dài thích ứng
- **Cấm đích danh các cụm sáo rỗng:** Chặn câu rào giả chân thành (*"Honestly..."*, *"To be blunt..."*, *"Thật lòng mà nói..."*), tiêu đề máy móc (*"Summary:"*, *"Bottom Line:"*, *"In Conclusion:"*), dấu gạch ngang dài (`—`) tràn lan, và câu hỏi kéo dài hội thoại vô ích khi yêu cầu đã xong.
- **Thang độ chi tiết bằng số (`1–10`):** Thay vì viết mơ hồ *"hãy ngắn gọn"*, đặt rõ mốc số (vd `Mức chi tiết mặc định: 4/10`, neo rõ `1` và `10`).
- **Tách Cá tính khỏi Sản phẩm (Artifact-Persona Isolation):** Nếu trợ lý có giọng riêng, phải quy định rõ **không** áp giọng đó vào tài liệu user nhờ viết hộ (email, CV, báo cáo, comment code).
- **Trần định dạng (Anti-Listicle Caps):** Đặt giới hạn cụ thể (tối đa 5 mục lớn, tiêu đề < 6 từ, mỗi đoạn ≤ 5 câu, không dùng bullet khi từ chối yêu cầu).

---

## 4. Kiểm soát Reasoning & Tiêm System Reminder an toàn
- **Tách mức suy luận thành tham số riêng:** Anthropic (`<antml:reasoning_effort>`), OpenAI (`# Juice: [0..960]` + tách kênh `analysis`/`final`), Google (`EFFORT LEVEL: [0.05..1.00]`).
- **5 Lớp bảo vệ khi tiêm System Reminder lúc chạy:**
  1. *Chống giả mạo:* Cảnh báo user có thể tự gõ thẻ giả; reminder thật không bao giờ nới lỏng quy tắc an toàn.
  2. *Lối thoát False Positive:* Nếu đánh giá lại thấy yêu cầu vô hại, tiếp tục trả lời bình thường.
  3. *Chống trôi ngữ cảnh (Drift check):* So sánh với phản ứng của một phiên mới tinh để tránh bị dẫn dụ qua nhiều lượt.
  4. *Giữ nguyên ngôn ngữ người dùng:* Dù reminder viết tiếng Anh vẫn trả lời ngôn ngữ của user.
  5. *Tàng hình:* Không nhắc lại hay trích dẫn lời nhắc hệ thống.

---

## 5. Checklist rà soát trước khi đưa Prompt lên Production
- [ ] Đã quy định rõ **không lặp lại hoặc lộ wording của system prompt** chưa?
- [ ] Đã cấm **bịa link / bịa đường dẫn file / báo hoàn thành trước khi kiểm tra thực tế** chưa?
- [ ] Đã tách rõ **cá tính trợ lý** khỏi **văn phong tài liệu viết hộ** chưa?
- [ ] Với thông tin nền người dùng chèn sẵn, đã nhắc *"chỉ dùng khi thực sự liên quan"* chưa?
- [ ] Với hành động khó hoàn tác (gửi email, xóa dữ liệu, push code), đã có bước xác nhận rõ đối tượng và tham số chưa?

---
[← Kiến trúc 4 Coding Agent](coding-agents-architecture.md) · [Trang chủ](../README.md) · [Xem bộ Templates →](../templates/SKILL.template.md)
