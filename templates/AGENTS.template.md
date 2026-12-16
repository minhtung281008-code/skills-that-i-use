# AGENTS.md — Hợp đồng Vận hành & Chống Xung đột Skill

> Copy file này vào thư mục gốc dự án của bạn (giữ gọn ≤150 dòng) khi cài chung **Superpowers + Agent Skills + Ponytail + Graphify** để các skill phối hợp mượt mà không dẫm chân nhau.

## 1. Lệnh chạy thật của dự án (Thay theo stack của bạn)
- **Check nhanh (<5s):** `npm run check:fast` *(typecheck + lint file thay đổi)*
- **Test đơn vị:** `npm test`
- **Build kiểm chứng:** `npm run build`
- **Hợp đồng chất lượng:** Đọc `CONSTRAINTS.md` trước khi sửa code; tuyệt đối không hạ ngưỡng hay thêm comment tắt lỗi.

## 2. Luật phân vai chống xung đột giữa các bộ Skill
1. **Khám phá codebase (Graph-First):** Nếu có `graphify-out/graph.json`, luôn truy vấn qua `graphify` (`def`, `callers`, `path`, `query`) trước khi `grep` mò toàn repo.
2. **Chốt bài toán & Thiết kế (Đúng 1 cổng):**
   - Yêu cầu còn mơ hồ → chạy `interview-me` (Agent Skills) đến 95% (có `Out of Scope`).
   - Đã rõ hướng → chạy `brainstorming` (Superpowers) viết Design Doc. **Không** chạy thêm `spec-driven-development` cho cùng tính năng.
3. **Lập kế hoạch (Đúng 1 file plan):** Dùng `writing-plans` (Superpowers) kết hợp cắt lát dọc ≤5 file/task. **Không** chạy thêm `planning-and-task-breakdown`.
4. **Thực thi & Kỷ luật TDD:**
   - Dùng `using-git-worktrees` → `subagent-driven-development` (hoặc `executing-plans`) cùng Luật Sắt TDD (*không viết production code khi chưa có test đỏ*).
   - Tôn trọng thang 6 bậc của **Ponytail**: tái sử dụng helper/thư viện chuẩn trước khi viết mới; mọi đường tắt cố ý phải gắn comment `shortcut: <giới hạn>, <khi nào nâng cấp>`.
   - Tra cứu tài liệu chính thức theo `source-driven-development` khi dùng API thư viện ngoài.
5. **Phản biện rủi ro cao (Main-Session Only):** Chỉ gọi `doubt-driven-development` từ **phiên chính** cho thay đổi khó hoàn tác (auth, tiền, concurrency, DB migration) — **cấm** gọi trong worker subagent.
6. **Review & Xác minh trước khi báo xong:**
   - Chạy `/ponytail-review` + kiểm tra 5 trục (`code-review-and-quality`), giữ nguyên hành vi khi refactor.
   - Bắt buộc chạy lệnh kiểm chứng mới nhất (`verification-before-completion`), đọc đủ exit code và ghi rõ 1–2 dòng những gì chưa kiểm tra.
