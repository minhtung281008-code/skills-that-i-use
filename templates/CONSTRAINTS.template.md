# CONSTRAINTS.md — Hợp Đồng Chất Lượng Cơ Học (Chống Agent Hạ Chuẩn)

> Copy file này vào thư mục gốc dự án và trỏ tới nó từ `AGENTS.md` / `CLAUDE.md` (theo chuẩn `constraint-driven-development`).

## 1. Lớp Sàn Bất Biến (Floor — Luôn bật, 0 ngoại lệ)
Mọi thay đổi (do người hay AI tạo ra) **tuyệt đối không được**:
- Thêm comment tắt bộ kiểm tra (`@ts-ignore`, `@ts-expect-error` không giải thích, `eslint-disable`, `# noqa`, `istanbul ignore`, `nosemgrep`, `gitleaks:allow`).
- Để lại thân hàm stub chưa cài đặt (`// TODO`, `throw new Error("not implemented")`) hoặc khối `catch {}` nuốt lỗi rỗng.
- Xóa, bỏ qua (`.skip`, `xit`, `@pytest.mark.skip`) hoặc làm yếu assertion của bài test đang có để vượt qua CI.
- Ghi cứng bí mật / API key / mật khẩu vào mã nguồn hoặc file cấu hình commit lên git.
- Tự ý hạ ngưỡng hay nới lỏng quy tắc trong chính file `CONSTRAINTS.md` này.

## 2. Cổng Kiểm Tra Gắn Tool Thật (Theo Ngân Sách Thời Gian)

| Tầng chạy | Ngân sách | Lệnh thực thi *(chỉnh theo dự án)* | Tiêu chí đạt |
| :--- | :---: | :--- | :--- |
| **`check:fast`** *(sau mỗi lượt sửa)* | < 5 giây | `tsc --noEmit && eslint --cache` | 0 lỗi type, 0 lỗi lint |
| **`check:task`** *(trước khi đóng task)* | < 90 giây | `npm test -- --run` | 100% test xanh, 0 test skip mới |
| **`check:full`** *(trên CI / trước merge)* | < 5 phút | `npm run build && npm audit --audit-level=high` | Build xanh, 0 lỗ hổng High/Critical |
| **Runtime / UI** *(khi sửa giao diện)* | Preview URL | `axe-core` + kiểm tra bàn phím & tương phản | WCAG 2.2 AA (tương phản ≥ 4.5:1) |

## 3. Ratchets (Chỉ đi lên, cấm tụt xuống)
*Ghi nhận mốc đo hiện tại của dự án; mọi PR mới không được làm xấu đi quá biên độ dung sai (`0.5%`):*

| Chỉ số | Mốc hiện tại | Chiều khóa | Lệnh đo |
| :--- | :---: | :--- | :--- |
| Unit Test Coverage | `TBD %` | Không giảm (`must not fall`) | `npm test -- --coverage` |
| Bundle JS chính (gzip) | `TBD KB` | Không tăng (`must not grow`) | `npm run build` |

## 4. Ngoại Lệ Có Hạn Dùng (Mặc định tối đa 90 ngày)
*Không có ngoại lệ vĩnh viễn. Ngoại lệ quá hạn xem như lỗi chặn merge.*

| ID | Đường dẫn | Lý do kỹ thuật | Chủ sở hữu | Ngày hết hạn |
| :--- | :--- | :--- | :--- | :---: |
| *(trống)* | — | — | — | — |
