# Cheatsheet Cài Đặt Nhanh Toàn Bộ Stack

> Bảng lệnh copy-paste cài đặt từng hệ skill trên máy mới. Mọi lệnh dưới đây đều trích trực tiếp từ tài liệu chính thức của repo gốc.

---

## Hiểu nhanh vị trí cài đặt trên Antigravity (và các AI agent khác)

- **Cài toàn cục trên máy (dùng cho mọi dự án):** đặt thư mục `<ten-skill>/SKILL.md` vào `~/.gemini/config/skills/` (Antigravity) hoặc `~/.claude/skills/` (Claude Code).
- **Cài riêng cho 1 dự án (ưu tiên cao nhất):** đặt vào `.agents/skills/<ten-skill>/SKILL.md` ngay tại thư mục gốc repo.
- **Cài nhanh đa nền tảng (70+ agent):** dùng CLI mở `npx skills add <owner>/<repo>` (Vercel Labs `skills`).

---

## Bảng lệnh cài đặt nhanh cho 15 Skill

| Skill | Lệnh cài nhanh (Copy-paste) | Cách kích hoạt / Gọi |
| :--- | :--- | :--- |
| **[Superpowers](../skills/superpowers.md)** | Cài plugin `superpowers` qua **Plugins Manager / Marketplace** *(hoặc `npx skills add obra/superpowers`)* | Tự kích hoạt theo ngữ cảnh (hoặc gọi `/brainstorming`, `/writing-plans`, `/systematic-debugging`) |
| **[Agent Skills](../skills/agent-skills.md)** | `npx skills add addyosmani/agent-skills`<br>*(Cài lẻ: `--skill interview-me`)* | Tự kích hoạt theo pha SDLC hoặc `/build`, `/review`, `/ship` |
| **[Ponytail](../skills/ponytail.md)** | Claude Code: `/plugin marketplace add DietrichGebert/ponytail` → `/plugin install ponytail@ponytail`<br>Codex: `codex plugin marketplace add DietrichGebert/ponytail` → `codex plugin add ponytail@ponytail`<br>Agent khác: copy `skills/ponytail*/SKILL.md` vào thư mục skills | `/ponytail [lite\|full\|ultra\|off]`, `/ponytail-review`, `/ponytail-audit`, `/ponytail-debt` |
| **[Antigravity Swarm](../skills/swarm.md)** | **Tích hợp sẵn (Built-in)** trong Antigravity — không cần cài ngoài | Gõ `/swarm <nhiệm vụ>` trong chat |
| **[`run-workflow`](../skills/run-workflow.md)** | **Tích hợp sẵn (Built-in)** trong Antigravity — không cần cài ngoài | Yêu cầu agent chạy workflow Python hoặc dùng tool `run_workflow` |
| **[Paperclip](../skills/paperclip.md)** | Node 24.11+: `npx paperclipai@latest onboard --yes`<br>*(Dùng thử nhanh: `npx paperclipai test-drive`)* | Giao diện web Paperclip + CLI `pc tasks claim` / `pc tasks run` |
| **[Open-SDLC](../skills/open-sdlc.md)** | `git clone https://github.com/FootprintAI/open-sdlc-skills.git` rồi copy `<ns>/<name>.md` thành `skills/<ns>-<name>/SKILL.md` + giữ nguyên `_shared/` | `/product-define`, `/architect-design`, `/team-sprint-cycle`, `/engineer-implement`, `/qa-verify`, `/merge-steward` |
| **[Graphify](../skills/graphify.md)** | Python 3.11.5–3.14: `uv tool install graphifyy` *(hoặc `pipx install graphifyy`)* → `graphify install` *(hoặc `graphify cursor install` / `--platform codex`)* | `graphify .`, `graphify --update`, `graphify query "..."`, `/graphify path`, `/graphify explain` |
| **[UI/UX Pro Max](../skills/ui-ux-pro-max.md)** | `npm install -g ui-ux-pro-max-cli`<br>Vào thư mục dự án: `uipro init --ai antigravity` *(hoặc `claude`, `cursor`, `windsurf`, `copilot`)* | Tự kích hoạt khi thiết kế UI, hoặc chạy `search.py --design-system "..."` |
| **[Diagram Design](../skills/diagram-design.md)** | `npx skills add cathrynlavery/diagram-design`<br>*(Claude Code: `/plugin marketplace add cathrynlavery/diagram-design` → `/plugin install diagram-design@diagram-design`)* | Yêu cầu vẽ sơ đồ kiến trúc/sequence/ER hoặc import `.drawio`/Mermaid |
| **[Humanizer](../skills/humanizer.md)** | `npx skills add blader/humanizer`<br>*(Claude Code: `/plugin marketplace add blader/humanizer` → `/plugin install humanizer@humanizer`)* | `/humanizer` hoặc yêu cầu viết lại văn bản tự nhiên |
| **[Cua Ecosystem](../skills/cua.md)** | macOS: `curl -fsSL https://cua.ai/install.sh \| sh`<br>Cua Driver (Windows PS): `irm https://cua.ai/driver/install.ps1 \| iex`<br>Cua Driver (macOS/Linux): `curl -fsSL https://cua.ai/driver/install.sh \| sh` | CLI `cua sb`, `cua do`, `cua run`, hoặc kết nối `cua mcp` |
| **[Smart OJT FPT Pack](../skills/smart-ojt-fpt.md)** | Bộ skill dự án nội bộ — copy thư mục `.agent/skills/*` vào `.agents/skills/` của workspace hoặc `~/.gemini/config/skills/` | Tự kích hoạt theo ngữ cảnh BA/SRS/ERD, Frontend Taste, `/grill-me`, `harness-engineering` |
| **[DS Socratic Tutor](../skills/ds-socratic-tutor.md)** | Skill cá nhân — copy `ds-socratic-tutor/SKILL.md` vào `~/.gemini/config/skills/ds-socratic-tutor/` | Gửi bài Python/SQL hoặc lỗi `WA`/`RE`/`TLE` để học theo 3 tầng gợi ý |
| **[Antigravity Built-in](../skills/antigravity-builtin.md)** | **Tích hợp sẵn** trong Antigravity (`agy-customizations`, `automation`, `generative_ui`, `mcp-app-development`, `plugin`, `conversations`) | `/automation`, `/plugin`, hoặc yêu cầu tạo HTML widget / MCP App |
| **[System Prompts Leaks *(Nền móng)*](../skills/system-prompts-leaks.md)** | `git clone https://github.com/asgeirtj/system_prompts_leaks.git` | Kho tham chiếu 17+ hãng & 352 `SKILL.md` để tra cứu và rút pattern |

---
[← Quay về trang chủ](../README.md) · [Cách kết hợp các bộ skill không xung đột →](combining-skills.md)
