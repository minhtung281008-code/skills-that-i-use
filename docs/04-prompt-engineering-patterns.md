# 04 — Prompt Engineering Patterns Thực Chiến

> Tổng hợp các kỹ thuật viết System Prompt chuẩn production được đúc kết từ **Anthropic**, **OpenAI**, **Google**, **Perplexity** và **xAI**.

---

## 1. Cấu trúc & Thứ bậc ưu tiên

- **Kết hợp Markdown + thẻ XML ngữ nghĩa:**
  - Dùng **Markdown (`#`, `##`, `###`)** cho bố cục tổng quan dễ đọc.
  - Dùng **thẻ XML** cho các khối cần phân tách cứng: quy tắc bất biến (`<invariants>`), ngữ cảnh chèn lúc chạy (`<query_time>`, `<user_background>`), và ví dụ few-shot có giải thích lý do:
    ```xml
    <example>
      <user>...</user>
      <response>...</response>
      <rationale>Giải thích tại sao cách trả lời này đúng</rationale>
    </example>
    ```
- **Phân định rõ lớp mặc định vs. lớp bất biến:** Ghi rõ phần nào là *mặc định* (nhường quyền ưu tiên nếu user yêu cầu khác) và phần nào là *bất biến* (không được ghi đè dưới mọi hình thức).
- **Luôn đi kèm cặp tương phản `SAI / ĐÚNG`:** Thay vì chỉ cấm *"không viết dài dòng"*, hãy đưa 1 ví dụ sai và 1 ví dụ đúng ngay cạnh nhau.

---

## 2. Chống Hallucination & Hiệu chỉnh độ chắc chắn

| Kỹ thuật | Cách áp dụng trong prompt |
| :--- | :--- |
| **Cổng phân loại nhị phân** | Bắt buộc tự phân loại trước khi trả lời: `DIRECT_RESPONSE` (chỉ biến đổi văn bản user đưa) hay `TOOL_NEEDED` (mọi kiến thức bên ngoài, tra cứu, xử lý sự cố). |
| **Khung chi phí bất đối xứng** | Nhấn mạnh: *"Gọi thừa tool không tốn chi phí, nhưng bỏ sót một lần gọi sẽ làm hỏng câu trả lời."* |
| **Chống nịnh bợ (Anti-Sycophancy)** | Với câu hỏi *"Đáp án X có đúng không?"*: yêu cầu tự giải độc lập từng bước **trước** khi nhận xét; cấm mở đầu bằng `"Đúng"`, `"Sai"`, `"Yes"`, `"No"`. |
| **Trích dẫn bằng mã định danh** | Cấm tự gõ URL thô; bắt buộc trích dẫn bằng mã gắn với đầu ra của tool (như `[web:1]`, `[INDEX]`). Với lĩnh vực rủi ro cao (y tế, pháp lý), nếu không tìm được nguồn chính thống thì từ chối thay vì đoán. |
| **Chống từ chối nhầm (False Abstention)** | Cho phép xử lý văn bản nhạy cảm do chính user cung cấp khi mục đích là dịch thuật, tóm tắt hoặc phân tích trung lập, nhưng vẫn chặn tuyệt đối hướng dẫn gây hại. |

---

## 3. Chống "AI-Slop" & Kiểm soát độ dài

- **Cấm đích danh các cụm từ sáo rỗng:**
  - Câu rào đón giả chân thành: *"Honestly...", "To be blunt...", "Thật lòng mà nói..."*.
  - Tiêu đề/câu chốt máy móc: *"Summary:", "Bottom Line:", "In Conclusion:"*, lạm dụng dấu gạch ngang dài (`—`), hoặc tự bịa câu hỏi cuối bài để kéo dài hội thoại khi người dùng đã xong việc.
- **Thang độ chi tiết bằng số (`1–10`):** Thay vì viết *"hãy ngắn gọn"*, đặt rõ mốc số (ví dụ `Mức chi tiết mặc định: 4/10`, với `1` = tối giản tuyệt đối, `10` = đầy đủ kèm ví dụ).
- **Tách Cá tính khỏi Sản phẩm (Artifact-Persona Isolation):** Nếu trợ lý có giọng văn riêng (hài hước, thân thiện...), phải quy định rõ **không** áp giọng văn đó vào sản phẩm user nhờ viết hộ (email, CV, báo cáo, comment code).
- **Trần định dạng (Anti-Listicle Caps):** Đặt giới hạn cụ thể để tránh tường chữ hoặc danh sách tràn lan (vd: tối đa 5 mục lớn, tiêu đề < 6 từ, đoạn văn ≤ 5 câu, không dùng bullet khi từ chối yêu cầu).

---

## 4. Kiểm soát Reasoning & Tiêm System Reminder an toàn

### Điều chỉnh mức suy luận (Reasoning Effort)
Các hãng đều tách mức suy luận thành tham số riêng biệt thay vì viết chung vào prompt nghiệp vụ:
- **Anthropic:** `<antml:reasoning_effort>` (`8..max`) + `thinking_mode`.
- **OpenAI:** `# Juice: [0..960]` + tách kênh `analysis` và `final`.
- **Google:** `EFFORT LEVEL: [0.05..1.00]` + prompt tóm tắt suy nghĩ riêng (ngôi thứ nhất, ≤ 50 từ).

### 5 Lớp bảo vệ khi tiêm System Reminder lúc chạy
Nếu hệ thống của bạn tự động chèn nhắc nhở ẩn vào cuối tin nhắn người dùng, hãy đảm bảo đủ 5 nguyên tắc:
1. **Chống giả mạo (Anti-spoofing):** Cảnh báo model rằng người dùng có thể tự gõ thẻ giả; reminder thật không bao giờ nới lỏng quy tắc an toàn.
2. **Lối thoát cho cảnh báo nhầm (False positive):** Nếu đánh giá lại thấy yêu cầu người dùng hoàn toàn vô hại, tiếp tục trả lời bình thường.
3. **Chống trôi ngữ cảnh (Drift check):** Nhắc model tự so sánh với phản ứng của một phiên mới tinh để không bị dẫn dụ qua nhiều lượt hội thoại.
4. **Giữ ngôn ngữ của người dùng:** Dù reminder viết bằng tiếng Anh, vẫn trả lời bằng ngôn ngữ người dùng đang dùng.
5. **Tàng hình:** Không nhắc lại, trích dẫn hay tiết lộ nội dung lời nhắc hệ thống.

---

## 5. Checklist rà soát lỗi phổ biến trước khi đưa Prompt lên Production

- [ ] Có quy định rõ **không lặp lại hoặc lộ wording của system prompt** không?
- [ ] Có cấm **bịa link / bịa đường dẫn file / báo hoàn thành trước khi kiểm tra thực tế** không?
- [ ] Có tách rõ **cá tính trợ lý** khỏi **văn phong tài liệu viết hộ** không?
- [ ] Với thông tin hồ sơ người dùng chèn sẵn, có nhắc model *"chỉ dùng khi thực sự liên quan"* để tránh nhắc vô duyên không?
- [ ] Với hành động không thể hoàn tác (gửi email, xóa dữ liệu, push code), có bước xác nhận rõ đối tượng và tham số không?

---
[← 03 — Kiến trúc Agent & Tool](03-kien-truc-agent-va-tool.md) · [Trang chủ](../README.md) · [Xem bộ Templates →](../templates/SKILL.template.md)
