# Skills That I Use

> Không chỉ là danh sách liệt kê tên — đây là **tài liệu giải thích bản chất và cơ chế hoạt động** của toàn bộ hệ sinh thái AI Agent Skills mình đang sử dụng, kèm cách kết hợp chúng mà không dẫm chân lên nhau, cùng cẩm nang thiết kế Skill & System Prompt đúc kết từ các lab lớn.

---

## Bản đồ hệ sinh thái

```mermaid
flowchart TD
    Root["skills-that-i-use"] --> P1["1. Kỷ luật & Quy trình Code"]
    Root --> P2["2. Điều phối Đa tác tử"]
    Root --> P3["3. Code gọn, Đồ thị & Viết lách"]
    Root --> P4["4. Thiết kế UI/UX & Sơ đồ"]
    Root --> P5["5. Máy ảo, BA & Skill nội bộ"]
    Root --> P6["6. Thiết kế Skill & Prompt"]

    P1 --> D1["01. Superpowers (15) & Agent Skills (26)"]
    P2 --> D2["02. Swarm, run-workflow, Paperclip & Open-SDLC"]
    P3 --> D3["03. Ponytail (6), Graphify & Humanizer"]
    P4 --> D4["04. UI/UX Pro Max (7) & Diagram Design"]
    P5 --> D5["05. Cua (6) & Smart OJT FPT Pack (87)"]
    P5 --> D6["06. Custom & Antigravity Built-in"]
    P6 --> D7["07. Thiết kế SKILL.md (352 files)"]
    P6 --> D8["08. Kiến trúc 4 Coding Agent"]
    P6 --> D9["09. Prompt Engineering Patterns"]
```

---

## Tra cứu nhanh: Gặp bài toán gì → Dùng gì & Đọc bài nào?

| Bài toán thực tế bạn đang gặp | Hệ skill giải quyết | Tài liệu giải thích chi tiết |
| :--- | :--- | :--- |
| AI hay nhảy vào code luôn, bỏ qua test, bịa lý do để né sửa lỗi, hoặc mất trí nhớ giữa chừng | **Superpowers** (15 skill) | [01 — Superpowers & Agent Skills](docs/01-superpowers-va-agent-skills.md) |
| Cần tiêu chuẩn kỹ sư senior toàn vòng đời (chốt ý định, `CONSTRAINTS.md`, phản biện chéo model, WCAG, OWASP, rollout) | **Agent Skills** (`addyosmani`, 26 skill) | [01 — Superpowers & Agent Skills](docs/01-superpowers-va-agent-skills.md) |
| Bài toán lớn cần nhiều agent chạy song song, tự báo tiến độ trên bảng tin và tự kiểm tra chéo lẫn nhau | **Antigravity Swarm** (`swarm`, `monitor`, `swarm_pane`) | [02 — Hệ thống Đa tác tử](docs/02-da-tac-tu-swarm-workflow-paperclip.md) |
| Cần viết code Python điều phối hàng chục lời gọi agent theo DAG và ép đầu ra JSON theo schema | **Dynamic Workflows** (`run-workflow`) | [02 — Hệ thống Đa tác tử](docs/02-da-tac-tu-swarm-workflow-paperclip.md) |
| Vận hành đội agent chạy nhiều ngày theo nhịp heartbeat, có ngân sách, duyệt bởi Board và bộ nhớ PARA | **Paperclip** (77+ skill + `pc` CLI + PARA) | [02 — Hệ thống Đa tác tử](docs/02-da-tac-tu-swarm-workflow-paperclip.md) |
| Muốn đội ngũ 12+ vai trò (PM, Architect, Dev, QA sandbox, Merge Steward) tự chạy sprint ngay trên GitHub/GitLab | **Open-SDLC Skills** (21+ quy trình) | [02 — Hệ thống Đa tác tử](docs/02-da-tac-tu-swarm-workflow-paperclip.md) |
| AI hay đẻ code thừa, lớp trừu tượng vô ích; cần rà soát nợ kỹ thuật và review tập trung vào bug/scale thật | **Ponytail** (6 skill — *lazy senior dev*) | [03 — Ponytail, Graphify & Humanizer](docs/03-code-toi-gian-do-thi-va-viet-lach.md) |
| Codebase hoặc kho tài liệu quá lớn, cần bản đồ kiến trúc (God Nodes, cộng đồng, đường đi) trước khi grep | **Graphify** (AST + Semantic Knowledge Graph) | [03 — Ponytail, Graphify & Humanizer](docs/03-code-toi-gian-do-thi-va-viet-lach.md) |
| Văn bản viết ra bị "mùi AI" (câu sáo rỗng, dấu gạch ngang dài, nhịp điệu 3 vế máy móc) | **Humanizer** (26 dấu hiệu AI + tự kiểm toán) | [03 — Ponytail, Graphify & Humanizer](docs/03-code-toi-gian-do-thi-va-viet-lach.md) |
| Dựng giao diện, Design System 3 tầng token, slide, banner, logo có cơ sở dữ liệu thiết kế tra cứu bằng BM25 | **UI/UX Pro Max** (7 skill) | [04 — UI/UX Pro Max & Diagram Design](docs/04-thiet-ke-ui-ux-va-so-do.md) |
| Vẽ sơ đồ kiến trúc, sequence, ER, Sankey, flowchart chất lượng xuất bản kèm kiểm tra hình học tự động | **Diagram Design** (54 loại sơ đồ) | [04 — UI/UX Pro Max & Diagram Design](docs/04-thiet-ke-ui-ux-va-so-do.md) |
| Cần máy tính Linux/macOS cô lập, điều khiển GUI, ổ đĩa dùng chung, hoặc đẩy job train/GPU sang máy khỏe nhất | **Cua Ecosystem** (6 skill) | [05 — Cua & Smart OJT FPT Pack](docs/05-may-ao-cua-va-smart-ojt-pack.md) |
| Viết tài liệu BA/SRS/ERD/Use Case chuẩn Karl Wiegers & FPT SWP391, kiểm soát thẩm mỹ Frontend hoặc đo điểm Harness | **Smart OJT FPT Pack** (87 skill) | [05 — Cua & Smart OJT FPT Pack](docs/05-may-ao-cua-va-smart-ojt-pack.md) |
| Học Python/SQL kiểu gia sư Socratic, tự động hóa lịch cron, dựng HTML widget/MCP App hay tùy biến hệ thống Antigravity | **Custom & Built-in Skills** | [06 — Skill cá nhân & Antigravity Built-in](docs/06-skill-ca-nhan-va-antigravity-builtin.md) |
| Tự viết skill mới, thiết kế agent riêng hoặc tối ưu system prompt tránh lỗi production | **Cẩm nang đúc kết từ `system_prompts_leaks`** | [07](docs/07-thiet-ke-skill-chuan.md) · [08](docs/08-kien-truc-agent-va-tool.md) · [09](docs/09-prompt-engineering-patterns.md) |

---

## Mục lục đầy đủ

### Phần A — Giải thích chuyên sâu các hệ sinh thái Skill
1. **[01 — Superpowers & Agent Skills](docs/01-superpowers-va-agent-skills.md)** — Hiểu cỗ máy kỷ luật hành vi của Superpowers (15 skill), chuẩn kỹ sư senior của Agent Skills (26 skill) và công thức ghép đôi không xung đột.
2. **[02 — Hệ thống Đa tác tử: Swarm, `run-workflow`, Paperclip & Open-SDLC](docs/02-da-tac-tu-swarm-workflow-paperclip.md)** — Giải thích cơ chế bảng tin Swarm, điều phối bằng code Python, mô hình công ty AI của Paperclip + bộ nhớ PARA, đội ngũ sprint của Open-SDLC và ma trận chọn mô hình.
3. **[03 — Code tối giản, Đồ thị tri thức & Chống văn AI: Ponytail, Graphify & Humanizer](docs/03-code-toi-gian-do-thi-va-viet-lach.md)** — Thang quyết định 6 bậc của Ponytail, pipeline AST + Leiden + God Nodes của Graphify, và bảng 26 dấu hiệu AI kèm vòng tự kiểm toán của Humanizer.
4. **[04 — Thiết kế UI/UX & Sơ đồ: UI/UX Pro Max & Diagram Design](docs/04-thiet-ke-ui-ux-va-so-do.md)** — Động cơ tìm kiếm BM25 cục bộ + hệ token 3 tầng của UI/UX Pro Max, và pipeline 54 loại sơ đồ + kiểm định hình học pixel của Diagram Design.
5. **[05 — Hạ tầng Máy tính Cua & Bộ Smart OJT FPT (87 skill)](docs/05-may-ao-cua-va-smart-ojt-pack.md)** — Phân biệt Sandbox vs Space vs Volume vs TypeSafe Jev vs Supercomputer trong Cua, và giải mã 5 cụm lớn của bộ Smart OJT FPT.
6. **[06 — Skill cá nhân & Antigravity Built-in](docs/06-skill-ca-nhan-va-antigravity-builtin.md)** — Thang gợi ý Socratic 3 tầng của `ds-socratic-tutor`, giao tiếp `agentmail`/`slack`, cùng cơ chế nền của Antigravity (`agy-customizations`, `automation`, `generative_ui`, `mcp-app-development`, `plugin`, `conversations`).

### Phần B — Cẩm nang thiết kế Skill, Agent & Prompt (từ `system_prompts_leaks`)
7. **[07 — Nghệ thuật thiết kế `SKILL.md` chuẩn](docs/07-thiet-ke-skill-chuan.md)** — Đúc kết từ 352 `SKILL.md` của 6 hãng lớn.
8. **[08 — So sánh kiến trúc 4 Coding Agent](docs/08-kien-truc-agent-va-tool.md)** — Đối chiếu Claude Code, Codex, Antigravity và Cursor.
9. **[09 — Prompt Engineering Patterns thực chiến](docs/09-prompt-engineering-patterns.md)** — Cấu trúc XML/Markdown, chống hallucination, chống AI-slop và tiêm System Reminder an toàn.

### Phần C — Mẫu tái sử dụng ngay (`templates/`)
- **[`SKILL.template.md`](templates/SKILL.template.md)** — Khung tạo skill mới chuẩn Progressive Disclosure.
- **[`SYSTEM_PROMPT.template.md`](templates/SYSTEM_PROMPT.template.md)** — Khung system prompt chuẩn production cho AI App / Agent.
