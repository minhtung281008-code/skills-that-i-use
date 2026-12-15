# Skills That I Use

> Kho tổng hợp các bộ **AI Agent Skills** mình đang sử dụng hàng ngày, kèm cẩm nang đúc kết về **thiết kế `SKILL.md`**, **kiến trúc Coding Agent** và **Prompt Engineering thực chiến**.

---

## Bản đồ kho kiến thức

```mermaid
flowchart TD
    Root["skills-that-i-use"] --> Docs["docs/ — Tài liệu chuyên sâu"]
    Root --> Tpl["templates/ — Mẫu dùng ngay"]

    Docs --> D1["01. Danh mục các bộ Skill đang dùng"]
    Docs --> D2["02. Nghệ thuật thiết kế SKILL.md"]
    Docs --> D3["03. Kiến trúc Agent, Subagent & Tool"]
    Docs --> D4["04. Prompt Engineering Patterns"]

    Tpl --> T1["SKILL.template.md"]
    Tpl --> T2["SYSTEM_PROMPT.template.md"]
```

---

## Chọn nhanh: Khi nào dùng bộ Skill nào?

| Bạn đang cần làm gì? | Bộ Skill nên dùng | Điểm mạnh nổi bật |
| :--- | :--- | :--- |
| **Quy trình kỹ sư phần mềm chuẩn** (spec, plan, TDD, review, debug, ship) | **Agent Skills** (`addyosmani`) | 26 skill bao phủ trọn vòng đời `DEFINE → PLAN → BUILD → VERIFY → REVIEW → SHIP` |
| **Thiết kế UI/UX, Design System, Slide, Banner** | **UI/UX Pro Max** (`nextlevelbuilder`) | 80 style, 194 bảng màu, 74 cặp font, 141 UX guideline, 23 tech stack |
| **Vẽ sơ đồ kiến trúc, flowchart, sequence, ER, biểu đồ** | **Diagram Design** (`cathrynlavery`) | Xuất HTML/SVG/PNG, hỗ trợ Mermaid, Draw.io, Excalidraw, PlantUML |
| **Hiểu nhanh codebase lớn / tạo knowledge graph** | **Graphify** (`Graphify-Labs`) | Biến code, docs, video, paper thành đồ thị tri thức để truy vấn trước khi grep |
| **Viết lại văn bản cho tự nhiên, bỏ "mùi AI"** | **Humanizer** (`blader`) | Loại bỏ câu sáo rỗng, dấu gạch ngang dài, nhịp điệu máy móc |
| **Giữ code tối giản, rà nợ kỹ thuật (lazy senior dev)** | **Ponytail** (`dietrichgebert`) | 6 skill kiểm tra nợ kỹ thuật, audit & review theo triết lý viết ít nhưng chắc |
| **Điều khiển máy ảo / GUI / Sandbox / GPU từ xa** | **Cua** (`trycua`) | 6 skill: sandboxes, spaces, shared volume, GUI automation, supercomputer |
| **Điều phối đội ngũ nhiều AI Agent như một công ty** | **Paperclip** (`paperclipai`) | 77 skill về governance, giao việc, hàng đợi, PR workflow, PARA memory |
| **Phân tích nghiệp vụ (BA), viết SRS, ERD, Use Case & Frontend Taste** | **Smart OJT FPT Pack** (nội bộ) | 87 skill phủ từ BABOK/SRS/ERD/User Story đến design taste & harness engineering |
| **Học cách các lab lớn viết System Prompt & Skill** | **System Prompts Leaks** (`asgeirtj`) | 352 `SKILL.md` + system prompt thực chiến từ Anthropic, OpenAI, Google, Cursor, Perplexity, xAI |

---

## Mục lục tài liệu

### Tài liệu chuyên sâu (`docs/`)
1. **[01 — Danh mục các bộ Skill đang dùng](docs/01-danh-muc-skills.md)** — Chi tiết từng bộ skill, danh sách kỹ năng tiêu biểu, link nguồn gốc và cách kết hợp theo quy trình.
2. **[02 — Nghệ thuật thiết kế `SKILL.md`](docs/02-thiet-ke-skill-chuan.md)** — Đúc kết từ 352 `SKILL.md` của Anthropic, OpenAI, Google, Meta, GLM, Perplexity (cấu trúc 3 tầng Progressive Disclosure, cách viết trigger, độ tự do theo rủi ro).
3. **[03 — So sánh kiến trúc Agent, Subagent & Tool](docs/03-kien-truc-agent-va-tool.md)** — Đối chiếu Claude Code, OpenAI Codex, Google Antigravity và Cursor về vòng lặp agent, đa tác tử, thiết kế tool và bảo mật.
4. **[04 — Prompt Engineering Patterns thực chiến](docs/04-prompt-engineering-patterns.md)** — Cấu trúc XML/Markdown, chống hallucination, chống AI-slop, kiểm soát độ dài và tiêm System Reminder an toàn.

### Mẫu tái sử dụng ngay (`templates/`)
- **[`SKILL.template.md`](templates/SKILL.template.md)** — Khung tạo skill mới chuẩn Progressive Disclosure.
- **[`SYSTEM_PROMPT.template.md`](templates/SYSTEM_PROMPT.template.md)** — Khung system prompt chuẩn production cho AI App / Agent.
