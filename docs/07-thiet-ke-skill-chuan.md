# 07 — Nghệ Thuật Thiết Kế `SKILL.md` Chuẩn

> Đúc kết từ việc phân tích **352 tệp `SKILL.md`** thực chiến của 6 hãng lớn trong `system_prompts_leaks`: **Anthropic** (127), **OpenAI** (104), **Meta** (45), **Google** (40), **GLM** (35) và **Perplexity** (1).

---

## 1. Cấu trúc thư mục chuẩn của một Skill

Tất cả các hãng lớn (Anthropic, OpenAI, Google, GLM) đều hội tụ về cùng một bố cục gọn gàng:

```text
ten-skill/
├── SKILL.md           # Bắt buộc: YAML frontmatter + hướng dẫn cốt lõi (< 500 dòng)
├── references/        # Tài liệu chuyên sâu, bảng tra cứu, schema (chỉ đọc khi cần)
├── scripts/           # Script chạy trực tiếp (Python/Node) trả JSON ngắn gọn
├── assets/            # Template đầu ra, font, icon (không nạp làm prompt)
└── agents/            # (Tùy chọn) Cấu hình UI/policy (openai.yaml) hoặc prompt subagent
```

> [!IMPORTANT]
> **Không để file rác trong thư mục skill:** Cả OpenAI và Anthropic đều khuyến cáo không tạo `README.md`, `CHANGELOG.md` hay thư mục rỗng trong gói skill vì gây nhiễu ngữ cảnh khi agent duyệt file.

---

## 2. Cơ chế Progressive Disclosure (Nạp ngữ cảnh 3 tầng)

Lý do tồn tại của cơ chế này: nếu nạp toàn bộ hướng dẫn của 50 skill vào system prompt ngay từ đầu, context window sẽ vỡ trước khi người dùng kịp đặt câu hỏi đầu tiên. Do đó mọi hệ thống lớn đều chia kiến thức thành **3 tầng nạp**:

```mermaid
flowchart LR
    T1["Tầng 1: Discovery\n(~100 từ)\nYAML name + description\nLuôn có mặt trong context"] -->|Khớp yêu cầu| T2["Tầng 2: Entrypoint\n(< 500 dòng)\nNội dung SKILL.md\nNạp khi được kích hoạt"]
    T2 -->|Chỉ khi tác vụ cần| T3["Tầng 3: Resources\nreferences/ · scripts/\nĐọc đúng file hoặc chạy script"]
```

### Cách áp dụng thực tế
- **Định tuyến theo biến thể:** Phát hiện ngôn ngữ/framework trước rồi mới nạp `references/{lang}/` thay vì đọc hết.
- **Gắn link đúng bước cần dùng:** Chỉ dẫn link `[references/chi-tiet.md](references/chi-tiet.md)` ngay tại bước thực thi tương ứng trong `SKILL.md`, không lặp lại nội dung của reference trong `SKILL.md`.
- **Lọc dữ liệu bằng script:** Khi cần phân tích log hoặc JSON lớn (ví dụ báo cáo Lighthouse), cung cấp script 1 lệnh chỉ in ra các mục lỗi thay vì để agent đọc cả file thô.
- **Tài liệu dài > 300 dòng:** Luôn có mục lục (Table of Contents) ở đầu file để agent nhảy đúng đoạn cần đọc.

---

## 3. Nghệ thuật viết `description` & Trigger

Phần thân `SKILL.md` **không hề hiển thị** trước khi skill được gọi. Vì vậy mọi logic *"khi nào nên dùng"* phải nằm trong YAML `description`.

| Yếu tố | Cách làm tốt | Tránh |
| :--- | :--- | :--- |
| **Độ bao phủ** | Liệt kê cả yêu cầu tường minh lẫn ý định ngầm (từ khóa người dùng hay nói) | Viết quá chung chung (*"giúp làm việc hiệu quả hơn"*) |
| **Không tóm tắt quy trình** | Chỉ mô tả *tình huống kích hoạt* (bài học từ `writing-skills` của Superpowers) | Tóm tắt hết các bước vào `description` → khiến agent đọc mô tả rồi bỏ qua không đọc `SKILL.md` |
| **Ranh giới rõ ràng** | Ghi rõ khi nào **KHÔNG** dùng và chỉ sang skill thay thế *(vd: "Không dùng để tìm bug — dùng `/code-review` thay thế")* | Để 2 skill chồng chéo khiến agent gọi nhầm |
| **Cân bằng trigger** | Anthropic/Google ưu tiên mô tả hơi "chủ động" để tránh quên gọi; OpenAI ưu tiên gọn, chính xác để tránh gọi tràn lan | Nhồi danh sách tính năng dài hàng chục dòng |

---

## 4. 5 Nguyên tắc vàng khi viết phần thân `SKILL.md`

1. **Tin rằng model đủ thông minh:** Cắt bỏ mọi lời khuyên hiển nhiên. Chỉ giữ lại các quy tắc đặc thù, cái bẫy dễ gặp (gotchas) và tiêu chí ra quyết định.
2. **Chỉnh "Độ tự do" theo mức rủi ro (Degrees of Freedom):**
   - *Rủi ro cao / dễ sai cú pháp* ("cầu hẹp bên vực") → đưa lệnh hoặc script cố định, bắt buộc chạy đúng y hệt.
   - *Tác vụ sáng tạo / mở* ("cánh đồng rộng") → chỉ đưa nguyên tắc và tiêu chí đánh giá.
3. **Giải thích *tại sao* thay vì spam `ALWAYS` / `NEVER`:** Model tuân thủ bền vững hơn khi hiểu lý do phía sau quy tắc. Đặc biệt với bài toán tạo văn bản/bố cục, lời cấm (*"đừng làm X"*) thường phản tác dụng — hãy đưa công thức/ví dụ dương tính; ngược lại, bài toán kỷ luật (TDD, bảo mật) cần luật cấm cứng kèm bảng chống ngụy biện.
4. **Ghi đè kiến thức cũ (API Drift Override):** Nếu skill liên quan đến SDK, model ID hoặc thư viện cập nhật nhanh, đặt ngay bảng phiên bản mới nhất ở đầu file với lưu ý *"Quy tắc này ghi đè dữ liệu huấn luyện của bạn"*.
5. **Một lựa chọn mặc định + một lối thoát:** Không bày ra menu 5 công cụ tương đương khiến agent phân vân. Chọn 1 phương án mặc định tốt nhất và nêu ngắn gọn khi nào mới đổi sang phương án dự phòng.

---

## 5. So sánh phong cách viết Skill giữa 3 ông lớn

| Tiêu chí | Anthropic (`Claude Code`) | OpenAI (`Codex` & `dots`) | Google (`Antigravity`) |
| :--- | :--- | :--- | :--- |
| **Giọng văn** | Tự nhiên, giải thích lý do (*"explain the why"*), chủ động kích hoạt | Sắc gọn, tối giản, kiểm soát phạm vi & quyền xác nhận chặt | Cấu trúc rõ ràng, dùng bảng tiêu chí, checklist & callout `[!IMPORTANT]` |
| **Cấu hình phụ** | Gắn trực tiếp trong YAML (`user-invocable`, `when_to_use`, `allowed-tools`) | Tách cấu hình UI & chính sách gọi ra file riêng `agents/openai.yaml` | Dùng `metadata` (`icon`, `disable-slash-command`) |
| **Kiểm thử Skill** | Có harness eval đầy đủ (chạy song song có/không skill, chấm điểm mù) | Gọn nhẹ (`quick_validate.py` + subagent test khi cần) | Checklist rà soát thủ công + xác minh kết quả chạy thật |
| **Điểm đặc trưng** | Chia subagent song song (vd `simplify` chạy 4 agent dọn dẹp), bảng subcommand | Dùng nhiều hội thoại mẫu ngắn (`User:` / `Action:` / `Guidance:`) định chuẩn hành vi | Playbook gắn chặt tool thực tế và cơ chế xác minh đầu ra (*Verify, Don't Trust*) |

---
[← 06 — Skill cá nhân & Antigravity Built-in](06-skill-ca-nhan-va-antigravity-builtin.md) · [Trang chủ](../README.md) · [Tiếp theo: 08 — Kiến trúc 4 Coding Agent →](08-kien-truc-agent-va-tool.md)
