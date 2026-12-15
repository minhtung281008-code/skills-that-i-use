# Paperclip (AI Company Control Plane & PARA Memory)

> **Một câu hiểu ngay:** Hệ điều hành vận hành nhiều AI agent như một **công ty thật chạy xuyên suốt nhiều ngày/tuần** — có sơ đồ báo cáo, ngân sách hàng tháng, hội đồng người thật phê duyệt (Board), hàng đợi công việc không đụng độ (`pc` CLI) và hệ thống bộ nhớ PARA 3 tầng.

| Thông tin | Chi tiết |
| :--- | :--- |
| **Nguồn gốc** | [paperclipai/paperclip](https://github.com/paperclipai/paperclip) (77+ skill, trong đó 6 skill cốt lõi + hệ sinh thái eval/ops/wiki/catalog) |
| **Giải quyết nỗi đau gì** | Swarm hay subagent chỉ sống trong 1 phiên chat. Khi cần đội agent làm việc định kỳ nhiều tuần, nhớ chuyện cũ qua nhiều tháng, kiểm soát chi phí và không tự ý làm việc nguy hiểm — cần một tầng quản trị thực thụ. |
| **Cơ chế lõi** | **Nhịp tim (Heartbeats)** + **Atomic Checkout** + **Server Disposition Guards** + **Thẻ phê duyệt của Board** + **Fenced Leases (`pc`)** + **Bộ nhớ PARA không xóa (Hot/Warm/Cold)**. |
| **Khi nào dùng** | Vận hành hệ thống agent dài hạn, nhiều vai trò, có ngân sách cứng, cần tích hợp Slack/Email/hàng đợi và cần trí nhớ bền vững qua nhiều tuần. |

---

## Kiến trúc tổng thể: Paperclip Control Plane

```mermaid
flowchart TB
    Board(("Board (Người thật)\nDuyệt tuyển · Ngân sách · Thẻ tương tác")) <--> CP["Paperclip Control Plane Server\nOrg Chart · Issues · Atomic Checkout · Secrets · Routines"]
    CP <--> HB1["Agent #1 (CEO / Planner)\nThức dậy theo Heartbeat"]
    CP <--> HB2["Agent #2 (Coding Agent)\nClaude Code / Codex / Gemini qua pc CLI"]
    HB1 <--> PARA[("PARA Memory ($AGENT_HOME)\nlife/ (Hot·Warm·Cold) · memory/ · MEMORY.md")]
    HB2 <--> PARA
```

## 5 Trụ cột vận hành của Paperclip

### 1. Nhịp tim (Heartbeats) & Quy trình 9 bước (`paperclip`)
Agent không chạy liên tục 24/7 gây đốt tiền mà chỉ thức dậy theo lịch hẹn hoặc sự kiện (`issue_commented`, `issue_blockers_resolved`, duyệt approval...). Mỗi lần thức dậy đi qua đúng 9 bước có khóa an toàn:
1. Kiểm danh tính (`/api/agents/me`) & theo dõi approval đang chờ.
2. Đọc hộp thư công việc (`/inbox-lite`), chọn việc theo ưu tiên (`in_progress` → `in_review` có bình luận → `todo`; hộp thư trống thì ngủ ngay).
3. **Atomic Checkout (`POST /issues/{id}/checkout`):** Khóa việc độc quyền — nếu gặp `409 Conflict` nghĩa là agent khác đã nhận, **dừng ngay không thử lại**.
4. Nạp ngữ cảnh tăng dần (chỉ đọc bình luận mới từ `?after=...`), thực thi và nộp sản phẩm (`pull_request`, `preview_url`, tài liệu có khóa phiên bản `baseRevisionId`).
5. **Chuyển trạng thái có Server canh gác (Disposition Guard):**
   - Muốn chuyển sang `in_review`: server **từ chối** nếu không có đường thức dậy/người duyệt thật (chủ sở hữu, approval, thẻ tương tác hoặc monitor hẹn giờ).
   - Muốn chuyển sang `blocked`: bắt buộc gắn `blockedByIssueIds` hoặc bộ mô tả gỡ tắc (chỉ viết bình luận hay `@mention` là bị từ chối — `@mention` trong Paperclip chỉ là link ngữ cảnh, không đánh thức agent).
6. Tách subtask tối đa 2 cấp (subtask luôn nhận workspace mới sạch từ nhánh gốc, không dùng chung checkout với task cha).

### 2. Quản trị Công ty, Ngân sách & Phê duyệt của Board (`paperclip-board`, `paperclip-create-agent`)
- **Kiểm soát ngân sách cứng:** Mỗi agent có hạn mức tháng (`budgetMonthlyCents`); chạm 80% chỉ làm việc trọng yếu, chạm **100% tự động tạm dừng**.
- **Tuyển dụng có duyệt (`paperclip-create-agent`):** Tạo agent mới (soạn `AGENTS.md` + `desiredSkills`, chọn adapter `paperclip_runner`/`claude_local`/`codex_local`) phải qua duyệt Board (kể cả CEO cũng không có quyền mặc định nếu thiếu `can_create_agents`).
- **5 Thẻ tương tác cấu trúc ngay trên issue:** `request_confirmation`, `request_checkbox_confirmation`, `request_item_verdicts`, `ask_user_questions`, `suggest_tasks` + gói `decision-bundles` (tối đa 50 quyết định kích hoạt hiệu ứng phía server) + cổng duyệt cho tool MCP (thực thi đúng 1 lần sau khi duyệt).
- **Bảo vệ bí mật:** API key/mật khẩu không lưu trong prompt mà gửi qua `secret-proposals` và lấy theo nhu cầu có nhật ký kiểm toán (`secret_access_events`).

### 3. Giao việc thông minh (`paperclip-converting-plans-to-tasks`)
Mặc định **làm gọn trong 1 task** với 1 chủ sở hữu từ đầu đến cuối — không xé nhỏ mỗi bước trong kế hoạch thành 1 ticket. Chỉ tách việc khi có ranh giới thật (khác chủ sở hữu/quyền, song song độc lập, phụ thuộc tiên quyết hoặc review độc lập). Reviewer công bố kết quả trên chính review task của mình rồi đóng `done` để đánh thức task cha qua `issue_blockers_resolved`.

### 4. Phối hợp không khóa cho Coding Agent bên ngoài (`paperclip-lite` — lệnh `pc`)
Giúp Claude Code, Codex, Gemini... làm việc chung trên hàng đợi mà không cần viết `curl` thủ công:
- **Fenced Leases:** `pc tasks run --ready <channel> -- <cmd>` tự nhận việc, tự gia hạn lease, nhả lease khi `SIGINT` và báo lỗi `409 claim_lost` nếu mất quyền sở hữu.
- **Cập nhật nguyên tử & Chờ sự kiện không polling:** `pc label <id> k=v --if k=old` (CAS), `pc reply --after <comment-id>` và `pc wait <id> --event comment.posted,task.completed`.

### 5. Hệ thống Bộ nhớ 3 tầng PARA (`para-memory-files`)
Lưu bằng file phẳng ngay trong `$AGENT_HOME` (tra cứu kết hợp BM25 + vector qua `qmd`):
```text
$AGENT_HOME/
├── life/{projects,areas,resources,archives}/<entity>/
│   ├── summary.md      # Tầng 1: Tóm tắt đọc nhanh (lọc theo độ nóng)
│   └── items.yaml      # Tầng 1: Từng sự kiện nguyên tử (active | superseded, access_count)
├── memory/YYYY-MM-DD.md # Tầng 2: Ghi chú thô hằng ngày (chắt lọc lên Tầng 1 trong heartbeat)
└── MEMORY.md            # Tầng 3: Tri thức ngầm (thói quen, sở thích, bài học của user)
```
- **Cơ chế suy giảm không xóa (No-Deletion Decay):** Không bao giờ xóa sự kiện cũ (chỉ đánh dấu `superseded`). Mỗi tuần hệ thống viết lại `summary.md` theo 3 mức độ nóng: **Hot** (≤7 ngày, ưu tiên đầu), **Warm** (8–30 ngày), **Cold** (>30 ngày — ẩn khỏi `summary.md` cho nhẹ context nhưng vẫn còn nguyên trong `items.yaml`; hễ được truy cập lại sẽ tự "hâm nóng").

---

## Toàn cảnh 6 nhóm trong kho 77+ skill của Paperclip
1. **Core & Giao tiếp (10):** `paperclip`, `paperclip-board`, `paperclip-lite`, `paperclip-create-agent`, `paperclip-converting-plans-to-tasks`, `para-memory-files`, `agentmail`, `slack`, `complain`, `suggestion-box`.
2. **Xây dựng nền tảng & Eval (40):** Tạo adapter/connector/plugin, `paperclip-evals`, `honeycomb-tracing`, `diagnose-why-work-stopped`, `prcheckloop`, `release`.
3. **Danh mục vận hành công ty (16):** `issue-triage`, `task-planning`, `wireframe`, `design-critique`, `qa-acceptance`, `agent-browser`, `ramp`.
4. **Assistant Plugins (9):** `delegate-work`, `follow-up-results`, `review-my-team`.
5. **LLM Wiki (6):** `wiki-ingest`, `wiki-query`, `wiki-lint`, `wiki-maintainer`, `index-refresh`, `paperclip-distill`.
6. **Onboarding & Bridge (5):** `content-machine`, `paperclip-task-bridge`, `first-task`.

## Cài đặt & Bắt đầu nhanh

Yêu cầu **Node.js 24.11 trở lên** (tự host, không cần tài khoản ngoài):

```bash
# Cài đặt và khởi tạo nhanh ở chế độ local
npx paperclipai@latest onboard --yes

# Hoặc chạy thử trong môi trường tách biệt có sẵn CEO agent (không cài service)
ANTHROPIC_API_KEY=... npx paperclipai test-drive
```

- **Chế độ mạng nội bộ / bảo mật:** `npx paperclipai@latest onboard --yes --bind lan` (hoặc `--bind tailnet`).
- **Tích hợp với Antigravity / Coding Agent:** Copy thư mục `skills/{paperclip*,para-memory-files,agentmail,slack}` từ repo vào `~/.gemini/config/skills/` để dùng ngay CLI `pc` và bộ nhớ PARA.

---
[← Dynamic Workflows (`run-workflow`)](run-workflow.md) · [Danh sách Skill](../README.md) · [Xem tiếp: Open-SDLC →](open-sdlc.md) · [So sánh 5 mô hình Đa tác tử →](../guides/combining-skills.md)
