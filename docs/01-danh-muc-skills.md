# 01 — Danh Mục Các Bộ Skill Đang Sử Dụng

> Tài liệu này tổng hợp toàn bộ các bộ skill trong thư mục làm việc, phân nhóm theo mục đích để bạn dễ tra cứu và lắp ghép thành quy trình hoàn chỉnh.

---

## 1. Kỹ thuật Phần mềm & Chất lượng Code

### 1.1. Agent Skills (`26 skills`)
- **Nguồn:** [addyosmani/agent-skills](https://github.com/addyosmani/agent-skills)
- **Mục đích:** Đóng gói quy trình chuẩn của kỹ sư senior cho AI coding agent theo 6 giai đoạn: `DEFINE → PLAN → BUILD → VERIFY → REVIEW → SHIP`.
- **Các nhóm kỹ năng chính:**
  - *Định nghĩa & Lập kế hoạch:* `idea-refine`, `interview-me`, `spec-driven-development`, `planning-and-task-breakdown`, `constraint-driven-development`, `source-driven-development`.
  - *Xây dựng:* `incremental-implementation`, `test-driven-development`, `api-and-interface-design`, `frontend-ui-engineering`, `context-engineering`.
  - *Kiểm chứng & Sửa lỗi:* `debugging-and-error-recovery`, `browser-testing-with-devtools`, `accessibility-engineering`, `performance-optimization`, `security-and-hardening`, `doubt-driven-development`.
  - *Review & Vận hành:* `code-review-and-quality`, `code-simplification`, `git-workflow-and-versioning`, `documentation-and-adrs`, `ci-cd-and-automation`, `observability-and-instrumentation`, `deprecation-and-migration`, `shipping-and-launch`.

### 1.2. Ponytail (`6 skills`)
- **Nguồn:** [dietrichgebert/ponytail](https://github.com/dietrichgebert/ponytail)
- **Triết lý:** *"He says nothing. He writes one line. It works."* — Tập trung vào sự tối giản, phát hiện nợ kỹ thuật và tránh over-engineering.
- **Danh sách skill:** `ponytail`, `ponytail-audit`, `ponytail-debt`, `ponytail-gain`, `ponytail-help`, `ponytail-review`.

---

## 2. Thiết kế UI/UX, Sơ đồ & Nội dung

### 2.1. UI/UX Pro Max (`7 skills`)
- **Nguồn:** [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill)
- **Mục đích:** Cung cấp cơ sở tri thức thiết kế cục bộ (80 style, 194 bảng màu, 74 cặp font, 141 UX guideline, 25 dạng biểu đồ, 23 tech stack).
- **Danh sách skill:** `ui-ux-pro-max`, `design`, `design-system`, `ui-styling`, `brand`, `banner-design`, `slides`.

### 2.2. Diagram Design (`1 skill`)
- **Nguồn:** [cathrynlavery/diagram-design](https://github.com/cathrynlavery/diagram-design)
- **Mục đích:** Tạo hàng chục loại sơ đồ chuyên nghiệp (Architecture, Flowchart, Sequence, ER, Swimlane, Sankey, Gantt, Wardley Map, C4/UML...) dưới dạng HTML/SVG/PNG, hỗ trợ import từ Mermaid, `.drawio`, `.excalidraw`, PlantUML.

### 2.3. Humanizer (`1 skill`)
- **Nguồn:** [blader/humanizer](https://github.com/blader/humanizer)
- **Mục đích:** Chỉnh sửa văn bản do AI viết cho tự nhiên như người thật mà giữ nguyên ý nghĩa — loại bỏ các dấu hiệu dễ nhận biết (cấu trúc "không chỉ X mà còn Y", câu chốt kịch tính, lạm dụng dấu gạch ngang dài, từ ngữ phô trương).

---

## 3. Phân tích Codebase, Máy ảo & Điều phối Đa tác tử

### 3.1. Graphify (`1 skill`)
- **Nguồn:** [Graphify-Labs/graphify](https://github.com/Graphify-Labs/graphify)
- **Mục đích:** Biến codebase, tài liệu, bài báo, ảnh hoặc video thành đồ thị tri thức (knowledge graph) lâu dài với phân cụm cộng đồng và node trung tâm, giúp trả lời câu hỏi kiến trúc trước khi phải tìm file thủ công.

### 3.2. Cua (`6 skills`)
- **Nguồn:** [trycua/cua](https://github.com/trycua/cua)
- **Mục đích:** Cung cấp môi trường máy tính cô lập (Linux/macOS) cho agent thao tác GUI, kiểm thử end-to-end hoặc chạy tác vụ nặng.
- **Danh sách skill:** `cua-sandboxes`, `cua-spaces`, `cua-volume`, `gui-automation`, `jev-use`, `supercomputer`.

### 3.3. Paperclip (`77 skills`)
- **Nguồn:** [paperclipai/paperclip](https://github.com/paperclipai/paperclip)
- **Mục đích:** Vận hành mô hình "công ty AI Agent" với phân quyền, giao việc, hàng đợi, theo dõi PR và bộ nhớ PARA.
- **Các nhóm nổi bật:**
  - *Điều phối & Governance:* `paperclip`, `paperclip-board`, `paperclip-lite`, `paperclip-create-agent`, `paperclip-converting-plans-to-tasks`, `delegate-work`, `channels-queues-and-workflows`.
  - *Bộ nhớ & Tri thức:* `para-memory-files`, `wiki-ingest`, `wiki-lint`, `wiki-query`, `LLM Wiki Maintainer`.
  - *Quy trình phát triển & QA:* `github-pr-workflow`, `prcheckloop`, `qa-acceptance`, `test-audit`, `release`, `release-changelog`.
  - *Tích hợp giao tiếp:* `agentmail`, `slack`, `agent-browser`.

---

## 4. Bộ Skill Phân tích Nghiệp vụ (BA) & Thực chiến Dự án

### 4.1. Smart OJT FPT Pack (`87 skills` nội bộ)
- **Mục đích:** Bộ kỹ năng chuyên sâu cho vòng đời làm sản phẩm thực tế, đặc biệt mạnh ở khâu **Business Analysis (BA)**, **tài liệu đặc tả** và **tư duy thiết kế frontend**.
- **Các nhóm tiêu biểu:**
  - *Phân tích nghiệp vụ & Đặc tả:* `ba-agent`, `babok-requirements-engineer`, `requirement-discovery`, `functional-analysis`, `functional-requirements`, `nfr-specification`, `bussinessrule`, `srs-document`, `usecase_specification`, `user-story-generator`.
  - *Mô hình hóa dữ liệu & Quy trình:* `conceptual-data-modeling`, `conceptual-ERD`, `logical-data-modeling`, `domain-modeling`, `flowchart`, `swimlane-diagram`, `api-specification`.
  - *Frontend & Thẩm mỹ thiết kế:* `design-taste-frontend`, `high-end-visual-design`, `minimalist-ui`, `industrial-brutalist-ui`, `stitch-design-taste`, `fast-prototype-nextjs`, `image-to-code`.
  - *Điều phối & Tư duy phản biện:* `grill-me`, `grill-with-docs`, `multiagent-orchestration`, `harness-engineering`, `writing-for-agents`, `handoff`.

---

## 5. Kho tham chiếu System Prompts & Built-in Skills

### 5.1. System Prompts Leaks (`352 SKILL.md` + System Prompts từ 17+ hãng)
- **Nguồn:** [asgeirtj/system_prompts_leaks](https://github.com/asgeirtj/system_prompts_leaks)
- **Mục đích:** Không dùng để cài trực tiếp mà để **học kiến trúc**, rút trích pattern thiết kế prompt, tool và skill từ Anthropic, OpenAI, Google, Cursor, Meta, Perplexity, GLM, xAI...
- Các bài học tinh túy nhất đã được tổng hợp sẵn trong 3 tài liệu tiếp theo.

---

## Gợi ý công thức phối hợp nhanh

- **Khởi động dự án mới:** `interview-me` / `grill-me` → `spec-driven-development` → `srs-document` + `conceptual-ERD` → `planning-and-task-breakdown`.
- **Thiết kế & dựng giao diện:** `ui-ux-pro-max` + `design-taste-frontend` → `frontend-ui-engineering` → `accessibility-engineering` + `browser-testing-with-devtools`.
- **Nâng chất lượng code trước khi merge:** `test-driven-development` → `ponytail-review` + `code-simplification` → `code-review-and-quality` → `security-and-hardening`.
- **Viết tài liệu / báo cáo cho người đọc:** `diagram-design` (minh họa trực quan) + `humanizer` (chuốt lại câu chữ tự nhiên).

---
[← Quay về trang chủ](../README.md) · [Tiếp theo: 02 — Nghệ thuật thiết kế SKILL.md →](02-thiet-ke-skill-chuan.md)
