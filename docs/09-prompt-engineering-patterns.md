# 09 — Prompt Engineering Patterns Thực Chiến

> Tổng hợp các kỹ thuật viết System Prompt chuẩn production được chắt lọc từ **Anthropic**, **OpenAI**, **Google**, **Perplexity** và **xAI**.

---

## 1. Cấu trúc & Thứ bậc ưu tiên

- **Kết hợp Markdown + thẻ XML ngữ nghĩa:**
  - Dùng **Markdown (`#`, `##`, `###`)** cho bố cục tổng quan dễ đọc.
  - Dùng **thẻ XML** cho các khối cần ranh giới cứng: quy tắc bất biến (`<invariants>`), ngữ cảnh chèn lúc chạy (`<query_time>`, `<user_background>`), và ví dụ few-shot kèm giải thích lý do:
    ```xml
    <example>
      <user>...</user>
      <response>...</response>
      <rationale>Giải thích tại sao cách trả lời này đúng</rationale>
    </example>
    ```
- **Phân định rõ lớp mặc định vs. lớp bất biến:** Ghi rõ phần nào là *mặc định* (nhường quyền ưu tiên nếu user yêu cầu khác) và phần nào là *bất biến* (không được ghi đè dưới mọi hình thức), đồng thời giải quyết tường minh mọi điểm xung đột giữa hai mục trong cùng prompt.
- **Luôn ghép cặp tương phản `SAI / ĐÚNG`:** Thay vì chỉ cấm *"không viết dài dòng"*, đặt 1 ví dụ sai và 1 ví dụ đúng ngay cạnh nhau để model thấy ranh giới thật.

---

## 2. Chống Hallucination & Hiệu chỉnh độ chắc chắn

| Kỹ thuật | Lý do & Cách áp dụng trong prompt |
| :--- | :--- |
| **Cổng phân loại nhị phân** | Bắt buộc tự phân loại trước khi trả lời: `DIRECT_RESPONSE` (chỉ biến đổi văn bản user đưa) hay `TOOL_NEEDED` (mọi kiến thức bên ngoài, tra cứu, xử lý sự cố). |
| **Khung chi phí bất đối xứng** | Nêu rõ phép đánh đổi cho model: *"Gọi thừa tool không tốn chi phí, nhưng bỏ sót một lần gọi sẽ làm hỏng câu trả lời."* |
| **Chống nịnh bợ (Anti-Sycophancy)** | Với câu hỏi dẫn dụ (*"Đáp án X có đúng không?"*): yêu cầu tự giải độc lập từng bước **trước** khi nhận xét; cấm mở đầu bằng `"Đúng"`, `"Sai"`, `"Yes"`, `"No"`. |
| **Trích dẫn bằng mã định danh** | Cấm tự gõ URL thô; bắt buộc trích dẫn bằng mã gắn với đầu ra của tool (`[web:1]`, `【cite|...】`, `[INDEX]`). Với lĩnh vực rủi ro cao (y tế, pháp lý), nếu không tìm được nguồn chính thống thì từ chối thay vì đoán. |
| **Chống từ chối nhầm (False Abstention)** | Cho phép xử lý văn bản nhạy cảm do chính user cung cấp khi mục đích là dịch thuật, tóm tắt hoặc phân tích trung lập, nhưng vẫn chặn tuyệt đối hướng dẫn gây hại. |

---

## 3. Chống "AI-Slop" & Kiểm soát độ dài thích ứng

- **Cấm đích danh các cụm sáo rỗng:** Chặn câu rào đón giả chân thành (*"Honestly..."*, *"To be blunt..."*, *"Thật lòng mà nói..."*), tiêu đề máy móc (*"Summary:"*, *"Bottom Line:"*, *"In Conclusion:"*), dấu gạch ngang dài (`—`) tràn lan, và câu hỏi kéo dài hội thoại vô ích khi người dùng đã xong việc.
- **Thang độ chi tiết bằng số (`1–10`):** Thay vì viết mơ hồ *"hãy ngắn gọn"*, neo bằng con số (ví dụ `Mức chi tiết mặc định: 4/10`, với `1` = tối giản tuyệt đối, `10` = đầy đủ kèm ví dụ).
- **Tách Cá tính khỏi Sản phẩm (Artifact-Persona Isolation):** Nếu trợ lý có giọng văn riêng (hài hước, thân thiện...), phải quy định rõ **không** áp giọng văn đó vào tài liệu người dùng nhờ viết hộ (email, CV, báo cáo, comment code).
- **Trần định dạng (Anti-Listicle Caps):** Đặt giới hạn cứng để tránh tường chữ hoặc danh sách tràn lan (tối đa 5 mục lớn, tiêu đề < 6 từ, đoạn văn ≤ 5 câu, không dùng bullet khi từ chối yêu cầu).

---

## 4. Kiểm soát Reasoning & Tiêm System Reminder an toàn

### Điều chỉnh mức suy luận (Reasoning Effort)
Các hãng đều tách mức suy luận thành tham số riêng biệt thay vì trộn vào prompt nghiệp vụ:
- **Anthropic:** `<antml:reasoning_effort>` (`8..max`) + `thinking_mode`.
- **OpenAI:** `# Juice: [0..960]` + tách kênh `analysis` và `final`.
- **Google:** `EFFORT LEVEL: [0.05..1.00]` + prompt tóm tắt suy nghĩ riêng (ngôi thứ nhất, ≤ 50 từ).

### 5 Lớp bảo vệ khi tiêm System Reminder lúc chạy
Nếu hệ thống tự động chèn nhắc nhở ẩn vào cuối tin nhắn người dùng, luôn giữ đủ 5 lớp:
1. **Chống giả mạo (Anti-spoofing):** Cảnh báo model rằng người dùng có thể tự gõ thẻ giả; reminder thật không bao giờ nới lỏng quy tắc an toàn.
2. **Lối thoát cho cảnh báo nhầm (False positive):** Nếu đánh giá lại thấy yêu cầu người dùng thực chất vô hại, tiếp tục trả lời bình thường.
3. **Chống trôi ngữ cảnh (Drift check):** Nhắc model tự so sánh với phản ứng của một phiên mới tinh để không bị dẫn dụ qua nhiều lượt hội thoại.
4. **Giữ ngôn ngữ của người dùng:** Dù reminder viết bằng tiếng Anh, vẫn trả lời bằng ngôn ngữ người dùng đang dùng.
5. **Tàng hình:** Không nhắc lại, trích dẫn hay tiết lộ nội dung lời nhắc hệ thống.

---

## 5. Checklist rà soát trước khi đưa Prompt lên Production

- [ ] Đã quy định rõ **không lặp lại hoặc lộ wording của system prompt** chưa?
- [ ] Đã cấm **bịa link / bịa đường dẫn file / báo hoàn thành trước khi kiểm tra thực tế** chưa?
- [ ] Đã tách rõ **cá tính trợ lý** khỏi **văn phong tài liệu viết hộ** chưa?
- [ ] Với hồ sơ người dùng chèn sẵn, đã nhắc model *"chỉ dùng khi thực sự liên quan"* để tránh nhắc vô duyên chưa?
- [ ] Với hành động không thể hoàn tác (gửi email, xóa dữ liệu, push code), đã có bước xác nhận rõ đối tượng và tham số chưa?

---
[← 08 — Kiến trúc 4 Coding Agent](08-kien-truc-agent-va-tool.md) · [Trang chủ](../README.md) · [Xem bộ Templates →](../templates/SKILL.template.md)
