# Playbooks Thực Chiến (Copy-Paste Dùng Ngay)

> Hiểu từng skill riêng lẻ là bước 1 — biết **gõ câu prompt nào, gọi skill nào trước, dừng kiểm tra ở đâu** trong công việc hàng ngày mới là thứ tạo ra khác biệt. Mỗi playbook dưới đây là một chuỗi thao tác end-to-end bạn có thể copy dùng ngay.

---

## Chọn nhanh tình huống bạn đang gặp

| Tình huống thực tế | Playbook | Các skill phối hợp |
| :--- | :--- | :--- |
| **Bắt đầu 1 tính năng / dự án mới từ con số 0** | **[01 — Khởi tạo & xây dựng dự án mới](01-khoi-tao-du-an-moi.md)** | `interview-me` → `constraint-driven-development` → `brainstorming` → `writing-plans` → `subagent-driven-development` → `finishing-a-development-branch` |
| **Vừa nhận bàn giao một codebase lạ hàng trăm file** | **[02 — Đọc hiểu codebase lạ trong 15 phút](02-doc-hieu-codebase-la.md)** | `graphify` (`def`, `callers`, `path`, `query`) → `ponytail` (`/ponytail-audit`, `/ponytail-debt`) → `context-engineering` |
| **Làm đồ án / sản phẩm trọn gói từ BA/SRS đến UI** | **[03 — Làm đồ án từ BA/SRS đến giao diện UI](03-lam-do-an-ba-va-ui.md)** | `ba-agent` / `srs-document` / `conceptual-ERD` → `ui-ux-pro-max` + `design-taste-frontend` → `accessibility-engineering` + `browser-testing-with-devtools` |
| **Gặp bug khó tái hiện hoặc cần review gắt trước khi merge** | **[04 — Debug bug khó & Review trước merge](04-debug-va-review-truoc-merge.md)** | `systematic-debugging` → `test-driven-development` → `doubt-driven-development` → `/ponytail-review` + `code-review-and-quality` + `verification-before-completion` |
| **Viết tài liệu kỹ thuật, slide & vẽ sơ đồ xuất bản** | **[05 — Viết tài liệu & vẽ sơ đồ chuẩn xuất bản](05-viet-tai-lieu-va-ve-so-do.md)** | `diagram-design` (`self_check.py`, `verify_geometry.py`) → `ui-ux-pro-max` (`slides`, `banner-design`) → `humanizer` |

---
[← Quay về trang chủ](../README.md) · [Xem cách ghép skill không xung đột →](../guides/combining-skills.md)
