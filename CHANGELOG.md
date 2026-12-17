# Changelog

Mọi thay đổi đáng chú ý của `skills-that-i-use` đều được ghi lại tại đây theo định dạng [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [1.1.0] - 2026-12-17

### Added
- **Ví dụ mẫu tự học 3 lớp (`Prompt → Skill → Agent`):** Khối tóm tắt kèm sơ đồ Mermaid trên mặt tiền `README.md` & `README.en.md`, bản giải phẫu chi tiết `examples/web-build-walkthrough.md` và mục tương tác `#anatomy` ngay trong Web Hub `docs/`.
- **Trang nền móng `skills/system-prompts-leaks.md`:** Phân tích chi tiết kho `asgeirtj/system_prompts_leaks` (17+ hãng AI, phân bổ 352 `SKILL.md`, 3 cụm file kinh điển) và đồng bộ lên Web Hub (`docs/` thành 16 mục).
- **Tệp gộp 1-file `llms-full.txt` & `scripts/build-llms-full.mjs`:** Đóng gói toàn bộ 35 tài liệu Markdown thành 1 tệp duy nhất (~230 KB) để kéo-thả vào Claude.ai, ChatGPT hoặc Gemini web, kèm kiểm tra độ mới `--check` trong CI.

## [1.0.0] - 2026-12-17

### Added
- **15 trang skill riêng biệt (`skills/`):** Giải thích sâu cơ chế, sơ đồ Mermaid, ví dụ thực tế và lệnh cài chính thức (`superpowers`, `agent-skills`, `ponytail`, `swarm`, `run-workflow`, `paperclip`, `open-sdlc`, `graphify`, `ui-ux-pro-max`, `diagram-design`, `humanizer`, `cua`, `smart-ojt-fpt`, `ds-socratic-tutor`, `antigravity-builtin`).
- **5 Playbooks thực chiến (`playbooks/`):** Chuỗi prompt copy-paste từng bước cho dự án mới, đọc codebase lạ, làm đồ án BA+UI, debug/review và viết tài liệu/sơ đồ.
- **5 Cẩm nang tổng hợp (`guides/`) & 4 Templates (`templates/`):** Cheatsheet cài nhanh, công thức ghép skill không xung đột, thiết kế `SKILL.md`, so sánh 4 Coding Agent, Prompt Engineering patterns và mẫu `AGENTS`/`CONSTRAINTS`/`SKILL`/`SYSTEM_PROMPT`.
- **Interactive Web Hub & Stack Generator (`docs/`):** Thuần HTML/CSS/JS (0 dependency ngoài, 3-layer CSS tokens, Light/Dark mode, WCAG 2.2 AA), tìm kiếm tức thời, Wizard chọn combo và trình xuất `AGENTS.md`/`CONSTRAINTS.md`/`install.ps1`/`install.sh`.
- **AI Meta-Router & Custom Auditor:** `SKILL.md` gốc cài qua `npx skills add`, `AGENTS.md`, `llms.txt`, và `packs/skill-conflict-auditor/` (`audit-skills.mjs` hỗ trợ `--json` và `--print-rules`) kèm benchmark thực tế trên 61 + 150 `SKILL.md`.
- **CI tự động & Open-Source:** `scripts/verify.mjs` chạy trên `.github/workflows/ci.yml`, `README.en.md` song ngữ, `LICENSE` (MIT) và `CONTRIBUTING.md`.
