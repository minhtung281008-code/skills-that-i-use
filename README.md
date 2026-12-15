# Skills That I Use

> Bộ sưu tập các **AI Agent Skills** mình đang sử dụng — **mỗi skill được tách thành một trang riêng biệt**, trình bày theo đúng 4 phần *(Nó giải quyết gì · Bên trong chạy thế nào · Cách dùng & ví dụ thật · Khi nào dùng / không dùng)* để **mở lên là hiểu ngay**.

---

## Toàn bộ 15 Skill riêng biệt (`skills/`)

### 1. Kỷ luật Code & Quy trình Kỹ sư Phần mềm
| Skill | Một câu hiểu ngay | Quy mô |
| :--- | :--- | :---: |
| **[Superpowers](skills/superpowers.md)** | Ép AI giữ kỷ luật cứng (chưa duyệt design cấm code, chưa có test đỏ cấm viết code, sửa 3 lần lỗi thì dừng soi kiến trúc). | 15 skill |
| **[Agent Skills](skills/agent-skills.md)** | Bộ tay nghề kỹ sư Senior toàn vòng đời: phỏng vấn chốt ý định, hợp đồng `CONSTRAINTS.md`, phản biện chéo model, WCAG, OWASP, rollout. | 26 skill |
| **[Ponytail](skills/ponytail.md)** | Triết lý *Lazy Senior Dev*: giải trọn bài toán bằng ít code mới nhất, review tập trung vào bug/scale thật, quét nợ `shortcut:`. | 6 skill |

### 2. Điều phối Nhiều AI Agent (Multi-Agent)
| Skill | Một câu hiểu ngay | Quy mô |
| :--- | :--- | :---: |
| **[Antigravity Swarm](skills/swarm.md)** | Nhiều agent chạy song song trong cùng 1 phiên, giao tiếp ngang hàng trên bảng tin `@mention`, có Verifier soi chéo và Monitor chống kẹt. | 3 skill |
| **[Dynamic Workflows (`run-workflow`)](skills/run-workflow.md)** | Viết script Python điều phối hàng chục lời gọi agent theo DAG, bắt buộc trả JSON theo schema qua `finish` và đọc được `trajectory()`. | Built-in |
| **[Paperclip](skills/paperclip.md)** | Vận hành đội AI như một công ty thật chạy nhiều ngày: nhịp heartbeat, ngân sách, duyệt bởi Board, hàng đợi `pc` và bộ nhớ PARA 3 tầng. | 77+ skill |
| **[Open-SDLC](skills/open-sdlc.md)** | Đội ngũ 12+ vai trò (PM, Architect, Dev, QA sandbox không mạng, Merge Steward) tự chạy sprint ngay trên GitHub/GitLab, không cần DB phụ. | 21+ quy trình |

### 3. Hiểu Codebase, Thiết kế UI/UX, Sơ đồ & Viết lách
| Skill | Một câu hiểu ngay | Quy mô |
| :--- | :--- | :---: |
| **[Graphify](skills/graphify.md)** | Biến code, docs, PDF, ảnh, video thành đồ thị tri thức (AST + Leiden + God Nodes) để truy vấn cấu trúc trong vài chục token thay vì grep mù. | 1 skill |
| **[UI/UX Pro Max](skills/ui-ux-pro-max.md)** | Động cơ tìm kiếm thiết kế BM25 cục bộ (80 style, 194 bảng màu, 23 stack) + kiến trúc token 3 tầng + studio tạo logo/banner/slide. | 7 skill |
| **[Diagram Design](skills/diagram-design.md)** | Vẽ 54 loại sơ đồ chất lượng xuất bản (HTML/SVG/PNG), hỗ trợ import Mermaid/Draw.io và kiểm định tọa độ pixel tự động chống chồng chữ. | 1 skill |
| **[Humanizer](skills/humanizer.md)** | Quét và gỡ 26 dấu hiệu văn AI (đối lập giả, câu chốt sáo, dấu `—`, từ đao to búa lớn) qua 2 vòng viết lại kèm tự kiểm toán giữ nguyên sự thật. | 1 skill |

### 4. Hạ tầng Máy tính, Nghiệp vụ BA, Học tập & Hệ thống
| Skill | Một câu hiểu ngay | Quy mô |
| :--- | :--- | :---: |
| **[Cua Ecosystem](skills/cua.md)** | Cấp máy tính Linux/macOS cô lập (Sandbox), màn hình làm chung (Space), ổ đĩa đồng bộ (Volume), điều khiển GUI an toàn (`jev-use`) và chạy GPU (`supercomputer`). | 6 skill |
| **[Smart OJT FPT Pack](skills/smart-ojt-fpt.md)** | Bộ 87 skill thực chiến chia 5 cụm: phân tích nghiệp vụ BA/SRS/ERD chuẩn Karl Wiegers & FPT SWP391, Frontend Taste chống slop, `grill-me` và Harness Engineering. | 87 skill |
| **[DS Socratic Tutor](skills/ds-socratic-tutor.md)** | Gia sư Socratic tự học Python & SQL: hướng dẫn theo thang gợi ý 3 tầng, cấm tuyệt đối lộ lời giải hoàn chỉnh ở lượt đầu. | 1 skill |
| **[Antigravity Built-in & Comms](skills/antigravity-builtin.md)** | Các skill lõi vận hành Antigravity (`agy-customizations`, `automation`, `generative_ui`, `mcp-app-development`, `plugin`, `conversations`) cùng `agentmail` & `slack`. | 10 skill |

---

## Tài liệu tổng hợp & Cẩm nang thiết kế (`guides/` & `templates/`)

- **[Cách kết hợp các bộ skill không xung đột](guides/combining-skills.md)** — Công thức ghép **Superpowers + Agent Skills**, và ma trận chọn nhanh giữa **Subagent vs `run-workflow` vs Swarm vs Paperclip vs Open-SDLC**.
- **[Nghệ thuật thiết kế `SKILL.md` chuẩn](guides/designing-skills.md)** — Đúc kết từ 352 `SKILL.md` của 6 hãng lớn (Progressive Disclosure 3 tầng, viết trigger, độ tự do theo rủi ro).
- **[So sánh kiến trúc 4 Coding Agent](guides/coding-agents-architecture.md)** — Đối chiếu Claude Code, OpenAI Codex, Google Antigravity và Cursor.
- **[Prompt Engineering Patterns thực chiến](guides/prompt-engineering-patterns.md)** — XML/Markdown, chống hallucination, chống AI-slop, kiểm soát reasoning và tiêm System Reminder an toàn.
- **Mẫu dùng ngay:** [`templates/SKILL.template.md`](templates/SKILL.template.md) · [`templates/SYSTEM_PROMPT.template.md`](templates/SYSTEM_PROMPT.template.md)
