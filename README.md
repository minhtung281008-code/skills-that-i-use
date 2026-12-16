![Skills That I Use](assets/banner.svg)

[![Verify Repository](https://github.com/minhtung281008-code/skills-that-i-use/actions/workflows/ci.yml/badge.svg)](https://github.com/minhtung281008-code/skills-that-i-use/actions/workflows/ci.yml)
[![Live Web Hub](https://img.shields.io/badge/Live_Web_Hub-GitHub_Pages-059669.svg)](https://minhtung281008-code.github.io/skills-that-i-use/)
[![License: MIT](https://img.shields.io/badge/License-MIT-2563EB.svg)](LICENSE)

**Ngôn ngữ:** **Tiếng Việt** | [English](README.en.md)

# Skills That I Use

> Kho **AI Agent Skills** thực chiến giúp AI Coding Agent (Antigravity, Claude Code, Cursor, Codex, Gemini CLI) làm việc bài bản như một kỹ sư có kỷ luật — thay vì code vội, bỏ test và viết văn sáo rỗng.

---

> [!IMPORTANT]
> **Nền móng của repo này:** Toàn bộ kiến thức thiết kế `SKILL.md`, kiến trúc Coding Agent và Prompt Engineering ở đây được đúc kết trực tiếp từ việc phân tích kho **[`asgeirtj/system_prompts_leaks`](skills/system-prompts-leaks.md)** (**17+ hãng AI lớn, 352 tệp `SKILL.md` thực chiến**, system prompt của Claude Code, Codex, Antigravity, Cursor, Gemini 4, GPT-5.6/6.3, Perplexity, Grok...). Xem bản phân tích chi tiết tại **[`skills/system-prompts-leaks.md`](skills/system-prompts-leaks.md)**.

## Hiểu trong 30 giây: Skill là gì và khác gì chat bình thường?

Một **Skill** là một tệp hướng dẫn ngắn (`SKILL.md`, đôi khi kèm script kiểm tra thật) chỉ tự nạp vào ngữ cảnh khi bạn gặp đúng tình huống — giống như gắn thêm "tay nghề chuyên môn" cho AI.

| Bạn yêu cầu | AI chat bình thường | AI có gắn đúng Skill |
| :--- | :--- | :--- |
| *"Thêm tính năng xuất PDF"* | Nhảy vào viết 300 dòng code ngay, hay bỏ qua test và ca biên | Hỏi chốt phạm vi → viết Design Doc chờ duyệt → viết test đỏ trước rồi mới code (**Superpowers**) |
| *"Hiểu hộ repo 300 file này"* | `grep` mò mẫm tốn hàng chục nghìn token, dễ sót cầu nối | Dựng đồ thị AST miễn phí, chỉ ra God Nodes & đường gọi hàm trong vài chục token (**Graphify**) |
| *"Làm giúp nút chọn ngày"* | Tự kéo thêm thư viện ngoài hoặc viết 335 dòng lịch thủ công | Tận dụng `Input` sẵn có của repo + date picker trình duyệt chỉ trong 10 dòng (**Ponytail**) |

---

## Bắt đầu trong 3 phút (Chọn 1 trong 3 lối đi)

> [!TIP]
> **Đừng cài cả 15 bộ cùng lúc!** Cài quá nhiều skill ngay từ đầu sẽ làm loãng trigger và gây xung đột quy tắc. Hãy chọn **1 lối đi** phù hợp nhất với bạn bên dưới.

### Lối 1 — Bạn mới tinh, muốn cài "Starter Pack 3 bộ" dễ thấy hiệu quả nhất
Cài đúng 3 bộ bổ trợ nhau hoàn hảo (Kỷ luật code + Hiểu codebase + Viết gọn/tự nhiên):
```bash
npx skills add obra/superpowers          # 1. Kỷ luật thiết kế, TDD, debug gốc rễ
npx skills add addyosmani/agent-skills   # 2. Chuẩn senior (CONSTRAINTS.md, bảo mật, WCAG)
npx skills add blader/humanizer          # 3. Gỡ 26 dấu hiệu văn AI khi viết README/tài liệu
```
*(Muốn đọc codebase lớn nhanh, cài thêm `uv tool install graphifyy && graphify install`.)*

<details>
<summary><strong>Bấm để xem nhanh 1 prompt mẫu copy-paste chạy thử ngay (không cần mở file khác)</strong></summary>

```text
Mình muốn xây [mô tả tính năng trong 1–2 câu].
1. Trước tiên hỏi mình từng câu một kèm giả định của bạn tới khi rõ phạm vi (bắt buộc có mục Out of Scope).
2. Khảo sát codebase rồi đề xuất 2–3 hướng thiết kế kèm đánh đổi và viết Design Doc.
3. Tuyệt đối chưa viết code cho tới khi mình duyệt bản thiết kế.
```
→ Xem thêm 4 kịch bản thực chiến khác trong **[5 Playbooks copy-paste](playbooks/README.md)**.
</details>

### Lối 2 — Bạn muốn cho AI cài & tự điều phối repo này ngay
```bash
# Cài Meta-Router Skill: AI tự chọn đúng Playbook & tránh xung đột
npx skills add minhtung281008-code/skills-that-i-use

# Kiểm tra ngay xem máy bạn có đang bị trùng tên / xung đột skill nào không (0 dependency)
node packs/skill-conflict-auditor/scripts/audit-skills.mjs
```

### Lối 3 — Bạn thích bấm giao diện web trực quan thay vì đọc Markdown
Mở **[`docs/index.html`](docs/index.html)** ngay trên trình duyệt *(hoặc bật GitHub Pages: `Settings → Pages → main / docs` → mở tại `https://minhtung281008-code.github.io/skills-that-i-use/`)*:
- **Tìm kiếm nhanh (`/` hoặc `Ctrl+K`)** & xem cơ chế của 16 hệ skill/tri thức kèm nút copy lệnh cài 1-click.
- **Wizard chọn combo skill** theo đúng bài toán bạn đang gặp.
- **Trình tạo Stack & Config (`#generator`):** Tick chọn skill + ngôn ngữ dự án → tự cảnh báo xung đột → tải 1-click `AGENTS.md`, `CONSTRAINTS.md` và script cài `install.ps1`/`install.sh`.

---

## Ví dụ mẫu tự học: Trang web `docs/` được tạo ra từ `Prompt + Skill + Agent` như thế nào?

Để hình dung rõ **Prompt**, **Skill** và **Agent** phối hợp trong thực tế ra sao, bạn có thể soi trực tiếp quá trình dựng chính trang web [`docs/index.html`](docs/index.html) của repo này:

```mermaid
flowchart LR
    P["Prompt (Bạn)\nNêu mục tiêu &\nduyệt 2 câu hỏi"] --> S["Skill (Luật & Tool)\nBM25 · Design Read\nPonytail · WCAG · Humanizer"]
    S --> A["Agent (Thực thi)\nChạy search.py · Code 5 file thuần\nChạy script bắt 2 dấu em-dash"]
    A --> O["Output thật\ndocs/ + Stack Generator\n18/18 CI PASS"]
```

| Chặng | Prompt (Bạn chỉ đạo) | Skill kích hoạt | Agent thực thi & Kết quả thật |
| :---: | :--- | :--- | :--- |
| **0** | *"Dựng 1 trang web thực chiến từ các skill"* | `interview-me` + `brainstorming` | Dừng hỏi 2 câu chốt phạm vi (*Skills Hub* + *Pure HTML/CSS/JS*), không code mò |
| **1** | Cần giao diện rõ, có Light/Dark mode | `ui-ux-pro-max` (BM25) | Chạy thật `search.py --design-system --tokens css` → sinh [`docs/tokens.css`](docs/tokens.css) 3 tầng |
| **2–3** | Giữ gọn nhẹ, dùng được bằng bàn phím | `design-taste` + `a11y` + `ponytail` | 0 mã hex cứng, 0 emoji icon, `<dialog>` gốc trình duyệt, 0 thư viện JS ngoài |
| **4** | Kiểm chứng trước khi đẩy lên GitHub | `humanizer` + `verification` | Script Node bắt sống **2 dấu `—` sót trong `data.js`** (`FAIL`) → sửa 2 dòng → `PASS (exit 0)` |
| **5** | Khóa chất lượng bền vững cho về sau | `constraints` + `ci-cd` | Thêm `#generator`, đóng gói [`scripts/verify.mjs`](scripts/verify.mjs) (18/18 checks) lên GitHub Actions |

👉 **[Đọc bản giải phẫu đầy đủ từng bước (`examples/web-build-walkthrough.md`)](examples/web-build-walkthrough.md)** để xem chi tiết từng lệnh thật và công thức 5 bước áp dụng lại cho dự án của bạn.

---

## Bản đồ repo: Không cần tự đi mò file

| Thư mục / Tệp | Dành cho ai? | Vào đây khi bạn muốn... |
| :--- | :---: | :--- |
| **[`playbooks/`](playbooks/README.md)** | Người dùng | **Copy prompt làm việc ngay** theo 5 tình huống thật (dự án mới, đọc repo lạ, làm đồ án BA+UI, debug/review, viết tài liệu/sơ đồ). |
| **[`skills/`](#toàn-bộ-15-skill-riêng-biệt-skills)** | Người dùng | **Hiểu cơ chế thật** của từng skill riêng lẻ (1 file = 1 hệ skill, có sơ đồ luồng, ví dụ & lệnh cài). |
| **[`guides/`](#tài-liệu-tổng-hợp--mẫu-dùng-ngay)** | Người dùng | Xem bảng cài nhanh 1 trang, cách ghép skill không xung đột, hoặc học cách tự viết `SKILL.md` & System Prompt. |
| **[`examples/`](examples/web-build-walkthrough.md)** | Người dùng | Xem **bằng chứng thực tế**: nhật ký xây trang web `docs/` bằng 6 skill & số liệu đo xung đột thật trên 61 + 150 `SKILL.md`. |
| **[`templates/`](#tài-liệu-tổng-hợp--mẫu-dùng-ngay)** | Người dùng | Copy nhanh mẫu `AGENTS.md`, `CONSTRAINTS.md`, `SKILL.md`, `SYSTEM_PROMPT.md` cho dự án mới. |
| **[`docs/`](docs/index.html)** | Giao diện Web | Mở Interactive Skills Hub & Stack Generator thuần HTML/CSS/JS (GitHub Pages). |
| [`SKILL.md`](SKILL.md) · [`AGENTS.md`](AGENTS.md) · [`llms.txt`](llms.txt) · [`llms-full.txt`](llms-full.txt) | **AI Agent** | Điểm vào cho AI: định tuyến nhẹ (`SKILL.md`/`llms.txt`) hoặc kéo-thả 1 tệp duy nhất (`llms-full.txt`) vào Claude.ai / ChatGPT / Gemini web. |
| [`packs/`](packs/skill-conflict-auditor/SKILL.md) · [`scripts/`](scripts/verify.mjs) | **AI & CI** | Skill tự chế `skill-conflict-auditor` và bộ kiểm chứng tự động `node scripts/verify.mjs` chạy trên GitHub Actions. |

---

## Toàn bộ 16 trang riêng biệt (`skills/`)

### 1. Kỷ luật Code & Quy trình Kỹ sư Phần mềm
| Skill | Một câu hiểu ngay | Quy mô |
| :--- | :--- | :---: |
| **[Superpowers](skills/superpowers.md)** | Ép AI giữ kỷ luật cứng: chưa duyệt design cấm code, chưa có test đỏ cấm viết code, sửa 3 lần lỗi thì dừng soi kiến trúc. | 15 skill |
| **[Agent Skills](skills/agent-skills.md)** | Bộ tay nghề kỹ sư Senior trọn vòng đời: phỏng vấn chốt ý định, hợp đồng `CONSTRAINTS.md`, phản biện chéo model, WCAG, OWASP, rollout. | 26 skill |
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
| **[System Prompts Leaks *(Nền móng)*](skills/system-prompts-leaks.md)** | Kho tham chiếu gốc gồm **17+ hãng AI & 352 tệp `SKILL.md`** (Anthropic, OpenAI, Google, Cursor, Meta, Perplexity, GLM, xAI) — nguồn nền móng đúc kết toàn bộ cẩm nang Skill, Agent và Prompt của repo này. | 352 `SKILL.md` |

---

## 5 Playbooks thực chiến — Copy prompt dùng ngay

| Tình huống công việc | Playbook từng bước |
| :--- | :--- |
| Khởi tạo tính năng / dự án mới bài bản từ đầu | **[01 — Khởi tạo & xây dựng dự án mới](playbooks/01-khoi-tao-du-an-moi.md)** |
| Nhận bàn giao & đọc hiểu repo lạ hàng trăm file | **[02 — Đọc hiểu codebase lạ trong 15 phút](playbooks/02-doc-hieu-codebase-la.md)** |
| Làm đồ án / sản phẩm trọn gói từ BA/SRS đến UI | **[03 — Làm đồ án từ BA/SRS đến giao diện UI](playbooks/03-lam-do-an-ba-va-ui.md)** |
| Gặp bug khó & Review gắt trước khi merge PR | **[04 — Debug bug khó & Review trước merge](playbooks/04-debug-va-review-truoc-merge.md)** |
| Viết tài liệu kỹ thuật, slide & vẽ sơ đồ chuẩn xuất bản | **[05 — Viết tài liệu & vẽ sơ đồ xuất bản](playbooks/05-viet-tai-lieu-va-ve-so-do.md)** |

---

## Tài liệu tổng hợp & Mẫu dùng ngay

- **Cài đặt & Ghép skill:** [Cheatsheet cài đặt nhanh 1 trang](guides/installation-cheatsheet.md) · [Cách kết hợp skill không xung đột & So sánh 5 mô hình Đa tác tử](guides/combining-skills.md)
- **Tự làm Skill & Prompt:** [Nghệ thuật thiết kế `SKILL.md` (từ 352 file)](guides/designing-skills.md) · [So sánh kiến trúc 4 Coding Agent](guides/coding-agents-architecture.md) · [Prompt Engineering Patterns](guides/prompt-engineering-patterns.md)
- **Ví dụ & Số liệu thật:** [Case Study: Xây web `docs/` bằng 6 skill](examples/web-build-walkthrough.md) · [Benchmark: Kiểm toán xung đột 61 + 150 `SKILL.md`](examples/skill-audit-benchmark.md)
- **Templates copy thẳng:** [`AGENTS.template.md`](templates/AGENTS.template.md) · [`CONSTRAINTS.template.md`](templates/CONSTRAINTS.template.md) · [`SKILL.template.md`](templates/SKILL.template.md) · [`SYSTEM_PROMPT.template.md`](templates/SYSTEM_PROMPT.template.md)
- **Đóng góp & Kiểm chứng:** Chạy `node scripts/verify.mjs` (0 dependency) · Xem [CONTRIBUTING.md](CONTRIBUTING.md)

---

## Hỏi đáp nhanh cho người mới (FAQ)

<details>
<summary><strong>1. Mình dùng Cursor / Claude Code / Codex / Antigravity có dùng được không?</strong></summary>

Có. Định dạng `SKILL.md` (YAML frontmatter + Markdown) dùng chung cho hầu hết Coding Agent hiện nay (Antigravity, Claude Code, Cursor, Codex, Gemini CLI, Copilot...). Riêng `swarm`, `run-workflow` và `antigravity-builtin` là tính năng tích hợp sẵn của Antigravity.
</details>

<details>
<summary><strong>2. Có nên cài hết cả 15 bộ skill ngay từ đầu không?</strong></summary>

**Không.** Cài tràn lan (trên 40 skill cùng lúc) sẽ làm loãng khả năng tự kích hoạt và gây trùng tên (ví dụ `test-driven-development` có ở cả Superpowers lẫn Agent Skills). Hãy bắt đầu với 3–4 bộ trong Starter Pack, sau đó dùng công cụ `#generator` trên Web Hub để xuất file `AGENTS.md` phân vai rõ ràng.
</details>

<details>
<summary><strong>3. Làm sao kiểm tra xem máy mình có đang bị xung đột skill không?</strong></summary>

Chạy đúng 1 lệnh (không cần cài `npm install`):
```bash
node packs/skill-conflict-auditor/scripts/audit-skills.mjs
```
Script sẽ tự quét các thư mục skill trên máy và chỉ ra chính xác tên skill bị trùng, vai trò chồng chéo và các file `SKILL.md` quá dài (>500 dòng).
</details>

<details>
<summary><strong>4. Mình muốn tự đóng góp thêm skill hoặc sửa tài liệu thì làm thế nào?</strong></summary>

Đọc hướng dẫn ngắn tại [CONTRIBUTING.md](CONTRIBUTING.md), chỉnh sửa xong chạy `node scripts/verify.mjs` thấy tất cả mục `[PASS]` rồi mở Pull Request.
</details>
