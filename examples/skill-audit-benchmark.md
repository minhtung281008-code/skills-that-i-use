# Example & Benchmark: Kiểm Toán Xung Đột Skill Trên Môi Trường Thật

> Tài liệu này trình bày **số liệu đo thật 100%** khi chạy công cụ tự chế [`packs/skill-conflict-auditor/scripts/audit-skills.mjs`](../packs/skill-conflict-auditor/scripts/audit-skills.mjs) trên một môi trường AI Coding Agent cài nhiều bộ skill cùng lúc, kèm các đối chiếu A/B thực tế (Không có Skill vs. Có Skill).

---

## 1. Số liệu kiểm toán thật trên môi trường Antigravity cài nhiều bộ Skill

Chạy lệnh kiểm toán trên 2 thư mục cài đặt toàn cục (`~/.gemini/config/plugins` và `~/.gemini/config/skills`):

```bash
node packs/skill-conflict-auditor/scripts/audit-skills.mjs \
  --dir ~/.gemini/config/plugins \
  --dir ~/.gemini/config/skills \
  --workspace .
```

### Kết quả đo thực tế (61 `SKILL.md`, 60 tên duy nhất)

| Hạng mục kiểm toán | Số liệu đo thật | Chi tiết phát hiện cụ thể | Cách xử lý tối ưu |
| :--- | :---: | :--- | :--- |
| **Trùng tên chính xác (High)** | **1** | `test-driven-development` xuất hiện ở cả `plugins/superpowers/` và `plugins/agent-skills/` | Chốt trong `AGENTS.md`: theo Luật Sắt của Superpowers + khám phá test runner của Agent Skills. |
| **Chồng chéo vai trò (Medium)** | **5** | `brainstorming` + `spec-driven-development`<br>`writing-plans` + `planning-and-task-breakdown`<br>`systematic-debugging` + `debugging-and-error-recovery`<br>`requesting-code-review` + `code-review-and-quality`<br>`paperclip` + `subagent-driven-development` | Dùng luật phân vai 1 cổng thiết kế / 1 file plan / 1 luồng điều phối trong [`templates/AGENTS.template.md`](../templates/AGENTS.template.md). |
| **File `SKILL.md` vượt 500 dòng** | **4** | `graphify` (**898** dòng), `paperclip` (**867** dòng), `paperclip-board` (**634** dòng), `humanizer` (**505** dòng) | Lưu ý các skill này ăn context lớn khi kích hoạt; chỉ kích hoạt đúng lúc cần, tránh bật đồng thời. |
| **Thư mục vượt 40 skill (Loãng trigger)** | **1** | `~/.gemini/config/plugins` (**41** skill đang nạp song song) | Tắt bớt plugin không dùng trong dự án hiện tại để giữ độ chính xác kích hoạt. |

---

## 2. Số liệu quét 9 kho repo gốc (150 `SKILL.md`, 137 tên duy nhất)

Khi quét cùng lúc 9 kho repo skill tải về (`agent-skills`, `ponytail`, `graphify`, `humanizer`, `ui-ux-pro-max-skill`, `diagram-design`, `cua`, `smart-ojt-fpt`, `skills-that-i-use`):

- **13 bản sao trùng tên nội bộ** (do nhiều repo chứa cả bản `.claude/skills/` lẫn `cli/assets/skills/` hoặc `.openclaw/skills/` — nếu copy đệ quy không chọn lọc sẽ nạp gấp đôi cùng 1 skill!).
- **7 file `SKILL.md` vượt ngưỡng 500 dòng**, cao nhất là `imagegen-frontend-mobile` (**1.466 dòng**), `image-to-code` (**1.229 dòng**) và `design-taste-frontend` (**1.207 dòng**).
- **8 file thiếu YAML `description`** (dẫn tới agent không tự kích hoạt được theo Progressive Disclosure).
- **1 gốc gây loãng trigger nặng:** `smart-ojt-fpt` chứa **87 skill** — minh chứng rõ cho lời khuyên chỉ copy đúng cụm cần dùng thay vì chép trọn 87 thư mục.

---

## 3. Đối chiếu A/B thực tế: Không có Skill vs. Có Skill

### A. Trước và Sau khi có `AGENTS.md` phân vai
| Tình huống | Không có `AGENTS.md` phân vai | Có `AGENTS.md` sinh từ `#generator` |
| :--- | :--- | :--- |
| Yêu cầu *"Thêm tính năng xuất PDF"* | Dễ dính double-ceremony: vừa mở `brainstorming` vừa sinh thêm `SPEC-*.md` và 2 file plan khác nhau | Chạy đúng 1 cổng `brainstorming` → 1 file `writing-plans` → thực thi TDD sạch |
| Sửa bug hóc búa | Nhảy qua lại giữa hai luồng debug, đôi khi sửa thử lần 4-5 không dừng | Đi đúng 4 pha `systematic-debugging`, dừng soi kiến trúc sau 3 lần thất bại |

### B. Trước và Sau với `Ponytail` (số liệu công bố từ repo gốc `ponytail` v5)
- **Ví dụ bài toán Date Picker:** Không có Ponytail, agent cài thêm thư viện chọn ngày hoặc tự viết lịch **335 dòng**. Có Ponytail (Thang 6 bậc), agent tận dụng component `Input` sẵn có + date picker gốc của trình duyệt: **10 dòng**.
- **Benchmark công bố trên 39 tác vụ agentic (× 5 lần chạy):** Giảm **53% dòng code**, giảm **45% output token**, giảm **26% chi phí**, giảm **41% thời gian**, trong khi tỷ lệ logic rủi ro có bài test tăng từ **68% lên 98%**.

### C. Trước và Sau với `Humanizer` (gắn mã dấu hiệu §1–§26)
- **Trước (4 dấu hiệu AI rõ rệt):**
  > *"This framework isn't just a toolkit **(§1)** — **(§8)** it's a pivotal shift in the modern engineering landscape **(§12, §13)**, empowering teams to ship cleaner, faster, and more robust code **(§6, §12, §15)**. That is the real win **(§2)**."*
- **Sau (qua 2 vòng lọc & tự kiểm toán bảo toàn ý):**
  > *"This framework runs type checks, lint rules, and unit tests automatically before every merge."*

---
[← Example 01: Case Study xây Web Hub](web-build-walkthrough.md) · [Xem skill `skill-conflict-auditor` →](../packs/skill-conflict-auditor/SKILL.md) · [Trang chủ](../README.md)
