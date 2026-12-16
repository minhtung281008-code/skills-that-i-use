# System Prompts Leaks (`asgeirtj/system_prompts_leaks`) — Nền Móng Của Repo Này

> **Một câu hiểu ngay:** Kho lưu trữ mở quy mô lớn nhất tập hợp **system prompts, định nghĩa tool, subagent và 352 tệp `SKILL.md` thực tế từ 17+ hãng AI hàng đầu** (Anthropic, OpenAI, Google, Cursor, Meta, Perplexity, GLM, xAI, DeepSeek...) — là **nguồn dữ liệu gốc** tạo nên toàn bộ cẩm nang thiết kế Skill, kiến trúc Agent và Prompt Engineering trong `skills-that-i-use`.

| Thông tin | Chi tiết |
| :--- | :--- |
| **Nguồn gốc** | [asgeirtj/system_prompts_leaks](https://github.com/asgeirtj/system_prompts_leaks) |
| **Vai trò trong repo này** | **Kho nghiên cứu nền móng (Reference Corpus)** — không cài chạy trực tiếp như 1 tool, mà dùng để mổ xẻ cách các phòng lab hàng đầu giải quyết bài toán Prompt, Tool Schema, Bảo mật và Progressive Disclosure. |
| **Quy mô đã kiểm kê** | **17+ nhà cung cấp lớn** · **352 tệp `SKILL.md`** thuộc 6 hãng · hàng trăm system prompt flagship, subagent, tool schema và cơ chế reasoning/reminder. |
| **Khi nào dùng** | Khi muốn tự thiết kế `SKILL.md` chuẩn thực chiến, xây system prompt cho AI app/chatbot, thiết kế tool/MCP schema tiết kiệm token, hoặc học cơ chế bảo mật & chống AI-slop trực tiếp từ bản gốc production. |

---

## Bản đồ cấu trúc của `system_prompts_leaks` và cách nó nuôi dưỡng `skills-that-i-use`

```mermaid
flowchart LR
    Repo["asgeirtj/system_prompts_leaks\n(17+ hãng AI · 352 SKILL.md)"] --> P1["352 tệp SKILL.md\nAnthropic · OpenAI · Meta\nGoogle · GLM · Perplexity"]
    Repo --> P2["Coding Agents & Tools\nClaude Code · Codex\nAntigravity · Cursor"]
    Repo --> P3["Flagship System Prompts\nClaude 5.x · GPT-5.6/6.3\nGemini 4 · Perplexity · Grok"]

    P1 --> G1["guides/designing-skills.md\n+ templates/SKILL.template.md\n+ SKILL.md gốc của repo"]
    P2 --> G2["guides/coding-agents-architecture.md\n+ skills/swarm.md · run-workflow.md"]
    P3 --> G3["guides/prompt-engineering-patterns.md\n+ templates/SYSTEM_PROMPT.template.md"]
```

---

## 1. Phân bổ thực tế 352 tệp `SKILL.md` theo 6 hãng lớn

Khi quét toàn bộ kho `system_prompts_leaks`, có đúng **352 tệp `SKILL.md`** đến từ 6 nhà cung cấp (các thư mục hãng khác chỉ chứa system prompt chat/tool):

| Nhà cung cấp | Số lượng `SKILL.md` | Phân bổ thư mục cụ thể trong repo | Điểm đặc trưng nổi bật |
| :--- | :---: | :--- | :--- |
| **Anthropic** | **127** | `claude-code` (67), `claude-duet` (30), `claude-design` (21), `artifact-types` (8), `claude-docs` (1) | Giải thích lý do (*explain the why*), chống under-triggering, có bộ eval chạy song song & chấm điểm mù (`skill-creator`). |
| **OpenAI** | **104** | `Codex/plugins` (71), `dots/skills` (28), `Codex/skills` (5) | Tối giản, chống over-triggering, tách UI/policy sang `agents/openai.yaml`, dùng hội thoại mẫu calibrating hành vi. |
| **Meta** | **45** | `muse-code` (24), `muse-agent` (21) | Có thêm trường `argument-hint`, `experimental-gate` cho các skill thử nghiệm. |
| **Google** | **40** | `antigravity/skills` (25), `Google/skills` (15) | Checklist & bảng *Degrees of Freedom* theo rủi ro, ghi đè API Drift, gắn `Verify, Don't Trust`. |
| **GLM (Zhipu AI)** | **35** | `GLM/skills` (19), `zcode-desktop/skills` (16) | Kế thừa cấu trúc `skill-creator` của Anthropic kết hợp script Node `.mjs` trả JSON ngắn gọn. |
| **Perplexity** | **1** | `Perplexity/skills/model-council/SKILL.md` | Dùng thẻ XML `<skill>` thay YAML, điều phối đa model có cổng pha và mục Anti-patterns tường minh. |

---

## 2. Bản đồ các tệp kinh điển đáng đọc nhất trong `system_prompts_leaks`

Thay vì bơi trong hàng trăm file của repo gốc, đây là **3 cụm file giá trị nhất** tương ứng với 3 kỹ năng cốt lõi:

### Cụm A — Học viết Skill (`SKILL.md`) & Progressive Disclosure
- `Anthropic/claude-code/skills/skill-creator/SKILL.md` · `OpenAI/Codex/skills/skill-creator/SKILL.md` · `Google/skills/skill-creator/SKILL.md` — Ba bản chuẩn thiết kế skill của 3 phòng lab lớn nhất (cơ chế nạp 3 tầng: Discovery ~100 từ → `SKILL.md` <500 dòng → `references/` & `scripts/`).
- `Anthropic/claude-code/skills/claude-api/SKILL.md` & `Google/antigravity/skills/gemini-api-dev/SKILL.md` — Mẫu **API Drift Override** ghi đè kiến thức cũ của model ngay đầu file.
- `Google/antigravity/skills/a11y-debugging/SKILL.md` & `GLM/skills/fullstack-dev/SKILL.md` — Mẫu **vệ sinh context bằng script lọc** (cấm đọc log/JSON thô, chỉ in mục lỗi).
- `Anthropic/claude-code/skills/simplify/SKILL.md` & `OpenAI/dots/skills/software-engineering/SKILL.md` — Mẫu vẽ ranh giới cứng giữa các skill lân cận ngay trong `description`.

### Cụm B — Học kiến trúc Coding Agent, Subagent, Tool & Bảo mật
- `Anthropic/claude-code/claude-code-fable-5.2.md` & `Anthropic/tools/advisor-tool.md` — Cơ chế `ToolSearch` nạp trễ JSON Schema, bộ nhớ file-per-fact `MEMORY.md` nối `[[wiki-links]]`, và tool `advisor()` không tham số cho model mạnh đọc nguyên transcript.
- `Anthropic/claude-code/prompts/auto-mode-classifier.md` — LLM giám sát bảo mật độc lập phân loại `HARD BLOCK` / `SOFT BLOCK` chống leo thang quyền qua subagent.
- `OpenAI/Codex/gpt-6.3-astra.md` · `OpenAI/Codex/persistent-mode.md` · `OpenAI/tools/programmatic-tool-calling-tool.md` — Kiến trúc 4 kênh (`analysis`/`summary`/`commentary`/`final`), chạy JS gọi lồng tool trong V8 Isolate (`functions.exec`), và chế độ bền bỉ 12–24h.
- `OpenAI/Codex/auto-review.md` — Guardian bảo mật **tự chạy lệnh chỉ đọc** trong cùng môi trường để đo bán kính ảnh hưởng thật trước khi duyệt hay chặn.
- `Google/antigravity/antigravity-ide.md` & `Google/antigravity/skills/swarm/SKILL.md` — Kiến trúc đa tác tử 3 tầng (Subagent động, Python `run_workflow` với `trajectory()`, Swarm bảng tin `@mention` + `monitor` + đổi model sống) và `BROWSER_HOST_FACTS` xác thực ngoài băng.
- `Cursor/cursor.md` & `Cursor/cloud-agents/subagent-debug.md` — Ánh xạ terminal IDE thành file (`<terminals>/<id>.txt`) và quy trình debug bắt buộc log NDJSON trước/sau.

### Cụm C — Học Prompt Engineering, Chống Hallucination, Chống AI-Slop & Reminders
- `Anthropic/claude-fable-5.2.md` & `Anthropic/anthropic-reminders.md` — Cấu trúc `<example><user>...</user><response>...</response><rationale>...</rationale></example>` và **5 lớp bảo vệ khi tiêm System Reminder** lúc chạy (chống giả mạo, lối thoát false positive, drift check, giữ ngôn ngữ user, tàng hình).
- `OpenAI/gpt-5.6-sol.md` · `OpenAI/decisions-api.md` · `OpenAI/chatgpt-personality-instructions.md` — Thang độ dài bằng số (`Desired oververbosity: 4/10`), trích dẫn gắn ref-ID (`【cite|...】`) và quy tắc **tách Persona khỏi Artifact viết hộ**.
- `Google/gemini-4-hydrogen-neon-carbon.md` · `Google/gemini-4-argon-api-ai-studio.md` · `Google/thinking-summarizer.md` — Khung chi phí bất đối xứng (*gọi thừa tool không tốn phí, bỏ sót làm hỏng câu trả lời*), chống nịnh bợ trong toán/logic (tự tính độc lập trước khi nhận xét đúng/sai), và chống từ chối nhầm.
- `Perplexity/perplexity-search.md` & `xAI/grok-4.7.md` — Cổng phân loại nhị phân `DIRECT_RESPONSE` vs `TOOL_NEEDED`, trần định dạng chống listicle, và quy tắc chỉ dùng hồ sơ nền của user khi thực sự liên quan.
- `Anthropic/reasoning-effort.md` · `OpenAI/reasoning-effort.md` · `Google/reasoning-effort.md` — Đối chiếu cách cả 3 hãng điều khiển mức suy luận (`<antml:reasoning_effort>`, `# Juice`, `EFFORT LEVEL`).

---

## 3. Những gì đã được chắt lọc trực tiếp từ kho này vào `skills-that-i-use`
1. Toàn bộ chuẩn viết Skill 3 tầng và cách hiệu chỉnh `description` → **[`guides/designing-skills.md`](../guides/designing-skills.md)** + **[`templates/SKILL.template.md`](../templates/SKILL.template.md)** + chính file **[`SKILL.md`](../SKILL.md)** gốc của repo này.
2. Toàn bộ bảng đối chiếu kiến trúc 4 Coding Agent và cơ chế Swarm → **[`guides/coding-agents-architecture.md`](../guides/coding-agents-architecture.md)** + **[`skills/swarm.md`](swarm.md)**.
3. Toàn bộ bộ mẫu Prompt Engineering thực chiến (XML/Markdown, chống hallucination, chống AI-slop, System Reminders) → **[`guides/prompt-engineering-patterns.md`](../guides/prompt-engineering-patterns.md)** + **[`templates/SYSTEM_PROMPT.template.md`](../templates/SYSTEM_PROMPT.template.md)**.

---

## Cài đặt & Cách khai thác nhanh

```bash
# Clone kho tham chiếu về máy để tra cứu hoặc cho AI phân tích đối chiếu
git clone https://github.com/asgeirtj/system_prompts_leaks.git
```

- **Prompt khai thác thực tế:** *"Quét các thư mục `Anthropic/`, `OpenAI/Codex/`, `Google/antigravity/` và `Perplexity/` trong `system_prompts_leaks/` để đối chiếu cách họ xử lý [chủ đề bạn cần: citation / tool error / code review / memory], rồi tổng hợp thành 1 bộ quy tắc mẫu cho dự án của mình."*

---
[← Antigravity Built-in & Comms](antigravity-builtin.md) · [Danh sách Skill](../README.md) · [Đọc cẩm nang thiết kế SKILL.md rút từ 352 file →](../guides/designing-skills.md)
