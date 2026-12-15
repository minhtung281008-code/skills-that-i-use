# So Sánh Kiến Trúc 4 Coding Agent Hàng Đầu

> Đối chiếu cách thiết kế hệ thống của **Claude Code** (Anthropic), **Codex** (OpenAI), **Antigravity** (Google) và **Cursor** — đúc kết từ system prompt và định nghĩa tool thực tế trong `system_prompts_leaks`.

---

## 1. Bảng so sánh tổng quan

| Khía cạnh | Anthropic (Claude Code) | OpenAI (Codex) | Google (Antigravity) | Cursor |
| :--- | :--- | :--- | :--- | :--- |
| **Vòng lặp & Kênh giao tiếp** | 1 luồng Markdown + mức reasoning (`8` đến `max`) | 4 kênh tách biệt: `analysis`, `summary`, `commentary` (cập nhật mỗi ~60s), `final` | Event-driven bất đồng bộ (không poll, chờ wakeup) + `update_focus` / `update_steps` | Gắn sâu với IDE (tự đính kèm file đang mở, vị trí con trỏ, lỗi linter) + `TodoWrite` |
| **Chế độ Lập kế hoạch** | `EnterPlanMode` / `ExitPlanMode` + subagent `Plan` chỉ đọc | Plan Mode 3 pha (Khảo sát → Chốt ý định → Chốt triển khai) xuất `<proposed_plan>` | `/plan`, `/grill-me`, artifact kế hoạch có nút **Proceed** để duyệt | `SwitchMode` chuyển giữa Agent Mode và Plan Mode chỉ đọc |
| **Tác vụ chạy dài hạn** | `CronCreate`, `ScheduleWakeup`, `/ship` theo dõi PR tới 7 ngày | `persistent_mode` ngân sách 12–24 giờ, giữ phiên mở bằng `clock.sleep` | `/goal` tự kiểm tra cho tới khi hoàn thành + `schedule` timer/cron | Cloud Agents lặp commit → push → PR kèm bắt buộc chạy test end-to-end |
| **Đa tác tử (Multi-Agent)** | Subagent theo vai trò (`Explore`, `Plan`, `fork`) + git worktree cô lập + JS `Workflow` | Cây phân cấp `/root/task1/...`, chia sẻ container, mặc định fork toàn bộ lịch sử | 3 tầng: Subagent động (`define_subagent`), Python [`run-workflow`](../skills/run-workflow.md), và [`swarm`](../skills/swarm.md) | `Task` gọi theo vai trò (`explore`, `best-of-n-runner`, `codex-rescue`, `debug`) |
| **Triết lý thiết kế Tool** | Tool chuyên biệt + **Deferred Schema** (`ToolSearch` nạp schema khi cần) | **Code-First (V8 Isolate):** chạy JS gọi lồng nhiều tool + `apply_patch` diff | Bộ tool lõi gọn + **Lazy MCP** (đọc JSON schema trên đĩa) + Artifact/UI | Cấm shell cho thao tác file; ánh xạ Terminal & MCP thành file để đọc |
| **Kiểm soát an toàn** | LLM classifier độc lập phân loại `HARD BLOCK` / `SOFT BLOCK` | Guardian `auto_review` **tự chạy lệnh chỉ đọc** để đo mức ảnh hưởng thực tế | Chống bypass nghiêm ngặt + xác thực trình duyệt ngoài băng (`BROWSER_HOST_FACTS`) | Bắt buộc có bằng chứng runtime (log NDJSON, ảnh/video) trước khi báo xong |

---

## 2. Những phát kiến kỹ thuật đắt giá nhất

### Từ Anthropic (Claude Code)
- **Deferred Tool Loading (`ToolSearch`):** Khi gắn hàng chục MCP server, chỉ liệt kê *tên tool* trước; khi cần dùng mới gọi `ToolSearch` nạp JSON schema đầy đủ — giảm mạnh token cố định.
- **Tool `advisor()` không tham số:** Gọi model mạnh hơn đọc trực tiếp nguyên văn toàn bộ transcript để phản biện ca khó mà không bị mất chi tiết do tóm tắt.
- **Bộ nhớ file-per-fact (`MEMORY.md`):** Tách từng sự kiện thành 1 file nhỏ (`user`, `feedback`, `project`, `reference`) nối bằng `[[wiki-links]]`.

### Từ OpenAI (Codex)
- **Programmatic Tool Calling (`functions.exec`):** Chạy JavaScript trong V8 isolate để gọi vòng lặp nhiều tool, lọc dữ liệu ngay trong code và lưu trạng thái qua `store()` / `load()` mà không làm phình context LLM.
- **Active Read-Only Guardian (`auto_review`):** Bộ duyệt bảo mật tự chạy lệnh chỉ đọc trong cùng môi trường (vd soi thư mục mục tiêu của `rm -rf`) để đánh giá đúng bán kính ảnh hưởng trước khi cho phép/chặn.
- **Chế độ bền bỉ 24h (`persistent_mode`):** Tách kênh cập nhật bất đồng bộ khỏi `final` để agent không vô tình kết thúc phiên quá sớm.

### Từ Google (Antigravity)
- **[Swarm](../skills/swarm.md) & [`run-workflow`](../skills/run-workflow.md):** Bảng tin `@mention` có `monitor` chống kẹt + đổi model trực tiếp không mất ngữ cảnh, cùng Python workflow tự soi lại `trajectory()`.
- **Xác thực ngoài băng (`BROWSER_HOST_FACTS`):** Host cung cấp sự thật về URL/trạng thái trang độc lập với nội dung trang web để chống prompt injection lừa browser subagent.

### Từ Cursor
- **Debug bằng bằng chứng thực thi (`subagent-debug`):** Đặt nhiều giả thuyết → chèn log NDJSON → chạy tái hiện thu log trước/sau → chỉ dọn log khi đã có bằng chứng sửa xong.
- **Terminal-as-Files:** Phản chiếu mọi terminal đang chạy ra file văn bản có sẵn `pid`, `cwd`, `exit_code` và output gần nhất — tránh khởi chạy trùng dev server.

---

## 3. 4 Bài học áp dụng khi tự xây AI Agent
1. **Nạp trễ schema tool** khi hệ thống vượt 15–20 tool.
2. **Tách pha điều tra và pha sửa đổi:** Giao khảo sát codebase lớn cho subagent chỉ đọc để giữ context chính sạch.
3. **Bắt buộc bằng chứng thực thi** (test, exit code, file thật) thay vì tin suy luận trong đầu.
4. **Nén ngữ cảnh có cấu trúc cố định** (yêu cầu gốc, ràng buộc an toàn, file đã sửa, việc còn lại).

---
[← Thiết kế SKILL.md chuẩn](designing-skills.md) · [Trang chủ](../README.md) · [Tiếp theo: Prompt Engineering Patterns →](prompt-engineering-patterns.md)
