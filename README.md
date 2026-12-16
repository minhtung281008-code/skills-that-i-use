![Skills That I Use](assets/banner.svg)

[![Verify Repository](https://github.com/minhtung281008-code/skills-that-i-use/actions/workflows/ci.yml/badge.svg)](https://github.com/minhtung281008-code/skills-that-i-use/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-2563EB.svg)](LICENSE)

**Ngôn ngữ:** **Tiếng Việt** | [English](README.en.md)

# Skills That I Use

> Bộ sưu tập các **AI Agent Skills** mình đang sử dụng — **mỗi skill được tách thành một trang riêng biệt**, trình bày đồng nhất *(Nó giải quyết gì · Sơ đồ & cơ chế bên trong · Ví dụ thực tế · Lệnh cài đặt nhanh)* để **mở lên là hiểu ngay và cài được luôn**.

👉 Muốn cài nhanh toàn bộ stack lên máy mới? Xem **[Cheatsheet cài đặt nhanh 1 trang](guides/installation-cheatsheet.md)** · Muốn copy prompt chạy việc ngay? Xem **[5 Playbooks thực chiến](playbooks/README.md)**.

### Cho AI cài và chạy trực tiếp repo này (Meta-Router Skill)
Repo này không chỉ để người đọc — nó còn là một **Meta-Router Skill** cài trực tiếp cho AI Coding Agents (Antigravity, Claude Code, Cursor, Codex, Gemini CLI):

```bash
npx skills add minhtung281008-code/skills-that-i-use
```

- **[`SKILL.md`](SKILL.md):** Bộ định tuyến Progressive Disclosure — AI tự phân loại yêu cầu, chỉ nạp đúng 1 Playbook + 1–2 hướng dẫn cần thiết, ưu tiên gọi skill gốc nếu đã cài hoặc tự áp dụng luật cốt lõi + gợi ý lệnh cài.
- **[`packs/skill-conflict-auditor/`](packs/skill-conflict-auditor/SKILL.md):** Skill công cụ tự chế kèm script 0-dependency (`node packs/skill-conflict-auditor/scripts/audit-skills.mjs`) quét trùng tên skill, chồng chéo vai trò và file `SKILL.md` vượt 500 dòng trên máy bạn.
- **[`AGENTS.md`](AGENTS.md)** & **[`llms.txt`](llms.txt):** Bản đồ điều hướng gọn cho AI đọc trong 1 lượt mà không tốn token quét cả repo.

### Interactive Web Hub (`docs/` — sẵn sàng bật GitHub Pages)
Repo đi kèm một **trang web tra cứu tương tác** trong [`docs/`](docs/index.html) (thuần HTML/CSS/JS, 0 thư viện ngoài) được xây bằng chính các skill trong repo (`ui-ux-pro-max` BM25 + 3-layer CSS tokens, `design-taste-frontend`, `ponytail`, `accessibility-engineering`, `humanizer`):
- Tìm kiếm tức thời (`/` hoặc `Ctrl+K`) & lọc 15 skill kèm modal xem cơ chế + copy lệnh cài 1-click.
- **Wizard chọn combo skill** theo bài toán + cảnh báo xung đột + copy prompt khởi động.
- **5 Playbooks tương tác** có checklist tiến độ tự lưu trên trình duyệt + bảng so sánh 5 mô hình đa tác tử + Light/Dark mode.
- **Trình tạo Stack & File cấu hình tự động (`#generator`):** Tick chọn skill & ngôn ngữ dự án → tự phát hiện xung đột → copy hoặc tải 1-click `AGENTS.md`, `CONSTRAINTS.md` và script cài `install.ps1`/`install.sh`.
- **Kiểm chứng tự động bằng CI:** Chạy `node scripts/verify.mjs` (0 dependency) trên mọi commit/PR — xem thêm [CONTRIBUTING.md](CONTRIBUTING.md).
- **Bật live trên GitHub Pages (2 bước):** Vào `Settings → Pages → Source: Deploy from a branch → Branch: main / Folder: /docs → Save` để mở trực tiếp tại `https://minhtung281008-code.github.io/skills-that-i-use/`.
- **Xem hậu trường & số liệu đo thật (`examples/`):** **[Case Study: Xây `docs/` bằng 6 skill thực tế](examples/web-build-walkthrough.md)** · **[Benchmark: Kiểm toán xung đột 61 + 150 SKILL.md thật](examples/skill-audit-benchmark.md)**.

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

## 5 Playbooks thực chiến — Copy prompt dùng ngay (`playbooks/`)

| Tình huống công việc | Playbook từng bước |
| :--- | :--- |
| Khởi tạo tính năng / dự án mới bài bản từ đầu | **[01 — Khởi tạo & xây dựng dự án mới](playbooks/01-khoi-tao-du-an-moi.md)** |
| Nhận bàn giao & đọc hiểu repo lạ hàng trăm file | **[02 — Đọc hiểu codebase lạ trong 15 phút](playbooks/02-doc-hieu-codebase-la.md)** |
| Làm đồ án / sản phẩm trọn gói từ BA/SRS đến UI | **[03 — Làm đồ án từ BA/SRS đến giao diện UI](playbooks/03-lam-do-an-ba-va-ui.md)** |
| Gặp bug khó & Review gắt trước khi merge PR | **[04 — Debug bug khó & Review trước merge](playbooks/04-debug-va-review-truoc-merge.md)** |
| Viết tài liệu kỹ thuật, slide & vẽ sơ đồ chuẩn xuất bản | **[05 — Viết tài liệu & vẽ sơ đồ xuất bản](playbooks/05-viet-tai-lieu-va-ve-so-do.md)** |

---

## Tài liệu tổng hợp & Cẩm nang thiết kế (`guides/` & `templates/`)

- **[Cheatsheet cài đặt nhanh toàn bộ stack](guides/installation-cheatsheet.md)** — Bảng lệnh copy-paste cài đặt tất cả 15 skill lên Antigravity, Claude Code, Cursor, Codex.
- **[Cách kết hợp các bộ skill không xung đột](guides/combining-skills.md)** — Công thức ghép **Superpowers + Agent Skills**, và ma trận chọn nhanh giữa **Subagent vs `run-workflow` vs Swarm vs Paperclip vs Open-SDLC**.
- **[Nghệ thuật thiết kế `SKILL.md` chuẩn](guides/designing-skills.md)** — Đúc kết từ 352 `SKILL.md` của 6 hãng lớn (Progressive Disclosure 3 tầng, viết trigger, độ tự do theo rủi ro).
- **[So sánh kiến trúc 4 Coding Agent](guides/coding-agents-architecture.md)** — Đối chiếu Claude Code, OpenAI Codex, Google Antigravity và Cursor.
- **[Prompt Engineering Patterns thực chiến](guides/prompt-engineering-patterns.md)** — XML/Markdown, chống hallucination, chống AI-slop, kiểm soát reasoning và tiêm System Reminder an toàn.
- **Mẫu dùng ngay:** [`templates/SKILL.template.md`](templates/SKILL.template.md) · [`templates/SYSTEM_PROMPT.template.md`](templates/SYSTEM_PROMPT.template.md) · [`templates/AGENTS.template.md`](templates/AGENTS.template.md) · [`templates/CONSTRAINTS.template.md`](templates/CONSTRAINTS.template.md)
