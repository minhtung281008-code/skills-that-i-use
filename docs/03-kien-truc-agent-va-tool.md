# 03 — So Sánh Kiến Trúc Coding Agent, Subagent & Tool

> Đối chiếu cách thiết kế hệ thống của 4 Coding Agent hàng đầu hiện nay: **Claude Code** (Anthropic), **Codex** (OpenAI), **Antigravity** (Google) và **Cursor**.

---

## 1. Bảng so sánh tổng quan

| Khía cạnh | Anthropic (Claude Code) | OpenAI (Codex) | Google (Antigravity) | Cursor |
| :--- | :--- | :--- | :--- | :--- |
| **Vòng lặp & Kênh giao tiếp** | 1 luồng Markdown + mức reasoning (`8` đến `max`) | 4 kênh tách biệt: `analysis`, `summary`, `commentary` (cập nhật mỗi ~60s), `final` | Event-driven bất đồng bộ (không poll, chờ wakeup) + thanh tiến độ `update_focus` / `update_steps` | Gắn sâu với IDE (tự đính kèm file đang mở, vị trí con trỏ, lỗi linter) + `TodoWrite` |
| **Chế độ Lập kế hoạch** | `EnterPlanMode` / `ExitPlanMode` + subagent `Plan` chỉ đọc | Plan Mode 3 pha (Khảo sát → Chốt ý định → Chốt triển khai) xuất `<proposed_plan>` | `/plan`, `/grill-me`, artifact kế hoạch có nút **Proceed** để duyệt | `SwitchMode` chuyển giữa Agent Mode và Plan Mode chỉ đọc |
| **Tác vụ chạy dài hạn** | `CronCreate`, `ScheduleWakeup`, `/ship` theo dõi PR tới 7 ngày | `persistent_mode` ngân sách 12–24 giờ, giữ phiên mở bằng `clock.sleep` | `/goal` tự kiểm tra cho tới khi hoàn thành + `schedule` timer/cron | Cloud Agents lặp commit → push → PR kèm bắt buộc chạy test end-to-end |
| **Đa tác tử (Multi-Agent)** | Subagent theo vai trò (`Explore`, `Plan`, `fork`) + git worktree cô lập + JS `Workflow` | Cây phân cấp `/root/task1/...`, chia sẻ container, mặc định fork toàn bộ lịch sử | 3 tầng: Subagent động (`define_subagent`), Python `run_workflow`, và `swarm` bảng tin `@mention` | `Task` gọi theo vai trò (`explore`, `best-of-n-runner`, `codex-rescue`, `debug`) |
| **Triết lý thiết kế Tool** | Tool chuyên biệt + **Deferred Schema** (`ToolSearch` nạp schema khi cần) | **Code-First (V8 Isolate):** chạy JS gọi lồng nhiều tool + `apply_patch` diff | Bộ tool lõi gọn + **Lazy MCP** (đọc JSON schema trên đĩa) + Artifact/UI | Cấm shell cho thao tác file; ánh xạ Terminal & MCP thành file để đọc |
| **Kiểm soát an toàn** | LLM classifier độc lập phân loại `HARD BLOCK` / `SOFT BLOCK` | Guardian `auto_review` **tự chạy lệnh chỉ đọc** để đo mức ảnh hưởng thực tế | Chống bypass nghiêm ngặt + xác thực trình duyệt ngoài băng (`BROWSER_HOST_FACTS`) | Bắt buộc có bằng chứng runtime (log NDJSON, ảnh/video) trước khi báo xong |

---

## 2. Những phát kiến đáng học hỏi nhất

### Từ Anthropic (Claude Code)
- **Deferred Tool Loading (`ToolSearch`):** Ban đầu chỉ đưa tên tool vào prompt; chỉ khi cần dùng mới nạp JSON schema đầy đủ — giảm mạnh token cố định khi hệ thống có hàng chục tool/MCP.
- **Tool `advisor()` không tham số:** Cho phép agent gọi một model mạnh hơn đọc trực tiếp toàn bộ transcript để phản biện khi gặp ca khó mà không bị mất chi tiết do tóm tắt.
- **Bộ nhớ file-per-fact:** Lưu mỗi kiến thức thành 1 file nhỏ có phân loại (`user`, `feedback`, `project`, `reference`) nối với nhau bằng `[[wiki-links]]` và chỉ mục `MEMORY.md`.

### Từ OpenAI (Codex)
- **Programmatic Tool Calling (`functions.exec`):** Thay vì gọi lắt nhắt 10 tool qua 10 lượt LLM, agent viết một đoạn JavaScript chạy trong V8 isolate để gọi vòng lặp nhiều tool, lọc dữ liệu ngay trong code và lưu trạng thái trung gian qua `store()` / `load()`.
- **Active Read-Only Guardian (`auto_review`):** Hệ thống duyệt bảo mật không chỉ đọc câu lệnh một cách mù mờ mà có thể tự chạy lệnh chỉ đọc (như kiểm tra thư mục mục tiêu của `rm -rf` hoặc git remote) để đánh giá đúng bán kính ảnh hưởng.
- **Chế độ bền bỉ 24h (`persistent_mode`):** Tách tin nhắn cập nhật bất đồng bộ khỏi kênh `final` để agent không vô tình kết thúc phiên làm việc quá sớm.

### Từ Google (Antigravity)
- **Swarm theo bảng tin (`@mention` & kênh):** Có vai trò `narrator` (tóm tắt tiến độ) và `monitor` (phát hiện cả đội bị kẹt để gỡ tắc), đồng thời cho phép đổi model của từng worker đang chạy mà không mất lịch sử hội thoại.
- **Workflow bằng Python có `trajectory()`:** Cho phép viết kịch bản điều phối nhiều agent dạng DAG, ép đầu ra JSON theo schema và tự truy vấn lại các bước trước đó trong cuộc hội thoại.
- **Xác thực ngoài băng (`BROWSER_HOST_FACTS`):** Chống prompt injection trên trang web bằng cách để host cung cấp sự thật về URL và trạng thái trang độc lập với nội dung trang.

### Từ Cursor
- **Debug bằng bằng chứng thực thi (`subagent-debug`):** Ép quy trình khoa học: đặt nhiều giả thuyết → chèn log NDJSON → chạy tái hiện lấy log trước/sau → chỉ xóa log khi đã có bằng chứng sửa xong.
- **Terminal-as-Files:** Phản chiếu toàn bộ terminal đang chạy trong IDE ra file văn bản có sẵn `pid`, `cwd`, `exit_code` và output gần nhất — giúp agent đọc trạng thái server ngay mà không tạo tiến trình trùng lặp.

---

## 3. Bài học áp dụng khi bạn tự xây AI Agent

1. **Đừng nhồi toàn bộ schema tool vào system prompt:** Dùng cơ chế nạp trễ (lazy/deferred loading) khi vượt quá 15–20 tool.
2. **Tách rõ bước *điều tra* và bước *sửa đổi*:** Giao việc khám phá codebase lớn cho subagent chỉ đọc để giữ context chính luôn sạch.
3. **Đưa xác minh thực tế vào vòng lặp:** Yêu cầu agent kiểm tra đầu ra thật (chạy test, đọc log, kiểm tra file tồn tại) thay vì tin vào suy luận trong đầu.
4. **Nén ngữ cảnh có cấu trúc:** Khi hội thoại dài, nén thành bản tóm tắt có mục cố định (yêu cầu gốc, ràng buộc an toàn, file đã sửa, việc còn lại) để không bị mất yêu cầu ban đầu.

---
[← 02 — Nghệ thuật thiết kế SKILL.md](02-thiet-ke-skill-chuan.md) · [Trang chủ](../README.md) · [Tiếp theo: 04 — Prompt Engineering Patterns →](04-prompt-engineering-patterns.md)
