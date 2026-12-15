# 08 — So Sánh Kiến Trúc Coding Agent, Subagent & Tool

> Đối chiếu cách thiết kế hệ thống của 4 Coding Agent hàng đầu (dựa trên system prompt và định nghĩa tool thực tế trong `system_prompts_leaks`): **Claude Code** (Anthropic), **Codex** (OpenAI), **Antigravity** (Google) và **Cursor**.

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

## 2. Giải thích các phát kiến kỹ thuật đắt giá nhất

### Từ Anthropic (Claude Code)
- **Deferred Tool Loading (`ToolSearch`):** Khi hệ thống gắn hàng chục MCP server, việc nhồi toàn bộ JSON schema vào prompt làm tốn hàng chục nghìn token vô ích. Claude Code chỉ liệt kê *tên tool* trước; khi cần dùng mới gọi `ToolSearch` để nạp schema của đúng vài tool đó.
- **Tool `advisor()` không tham số:** Thay vì tự tóm tắt vấn đề (dễ bỏ sót đúng chi tiết gây lỗi) để hỏi ý kiến, agent gọi `advisor()` để một model mạnh hơn đọc trực tiếp nguyên văn toàn bộ transcript hiện tại và đưa lời khuyên.
- **Bộ nhớ file-per-fact (`MEMORY.md`):** Tách từng kiến thức thành 1 file nhỏ có phân loại (`user`, `feedback`, `project`, `reference`) nối bằng `[[wiki-links]]`, tránh biến một file nhớ duy nhất thành bãi rác khổng lồ.

### Từ OpenAI (Codex)
- **Programmatic Tool Calling (`functions.exec`):** Thay vì đốt 10 lượt LLM chỉ để gọi lần lượt 10 tool và đọc log khổng lồ, Codex viết một đoạn JavaScript chạy trong V8 isolate cô lập để gọi song song/vòng lặp nhiều tool, lọc dữ liệu ngay trong JS và lưu biến trung gian bằng `store()` / `load()`.
- **Active Read-Only Guardian (`auto_review`):** Bộ duyệt bảo mật không chỉ phán đoán mù mờ dựa trên chuỗi lệnh mà có thể **tự chạy lệnh chỉ đọc** trong cùng môi trường (vd kiểm tra xem thư mục mục tiêu của `rm -rf` có chứa dữ liệu quan trọng không) rồi mới ra quyết định cho phép hay chặn.
- **Chế độ bền bỉ 24h (`persistent_mode`):** Tách kênh cập nhật bất đồng bộ (`send_message_to_user_async`) khỏi kênh `final` để agent có thể báo cáo tiến độ liên tục mà không vô tình kết thúc phiên làm việc quá sớm.

### Từ Google (Antigravity)
- **Swarm theo bảng tin có `monitor` & đổi model sống:** Chi tiết xem tại [Chương 02](02-da-tac-tu-swarm-workflow-paperclip.md) — điểm đột phá là cho phép đổi model của từng worker ngay khi chạm quota mà không mất lịch sử hội thoại, kết hợp `run_workflow` đọc lại `trajectory()`.
- **Xác thực ngoài băng (`BROWSER_HOST_FACTS`):** Để chống prompt injection ẩn trong trang web đánh lừa browser subagent nói dối về URL hay kết quả thao tác, host tự cung cấp sự thật ngoài băng để kiểm chứng chéo.

### Từ Cursor
- **Debug bằng bằng chứng thực thi (`subagent-debug`):** Ép quy trình khoa học: đặt nhiều giả thuyết → chèn log NDJSON vào file tạm → chạy tái hiện thu log trước/sau → chỉ dọn log khi đã có bằng chứng sửa xong.
- **Terminal-as-Files:** Phản chiếu toàn bộ terminal đang chạy trong IDE ra file văn bản có YAML frontmatter (`pid`, `cwd`, `exit_code`, output gần nhất) — giúp agent đọc trạng thái dev server ngay lập tức mà không lỡ tay khởi chạy trùng server thứ hai.

---

## 3. 4 Bài học áp dụng khi tự xây AI Agent

1. **Đừng nhồi toàn bộ schema tool vào system prompt:** Áp dụng nạp trễ (lazy/deferred loading) khi hệ thống vượt 15–20 tool.
2. **Tách rõ pha *điều tra* và pha *sửa đổi*:** Giao việc khảo sát codebase lớn cho subagent chỉ đọc để giữ context chính luôn sạch.
3. **Đưa bằng chứng thực thi vào vòng lặp:** Yêu cầu agent kiểm tra đầu ra thật (chạy test, đọc exit code, kiểm tra file tồn tại) thay vì tin vào suy luận trong đầu.
4. **Nén ngữ cảnh theo cấu trúc cố định:** Khi hội thoại dài, tóm tắt theo khung bắt buộc (yêu cầu gốc, ràng buộc an toàn, file đã sửa, việc còn lại) để không trôi mục tiêu.

---
[← 07 — Nghệ thuật thiết kế SKILL.md](07-thiet-ke-skill-chuan.md) · [Trang chủ](../README.md) · [Tiếp theo: 09 — Prompt Engineering Patterns →](09-prompt-engineering-patterns.md)
