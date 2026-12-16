# Đóng góp cho `skills-that-i-use`

Cảm ơn bạn muốn đóng góp thêm skill, playbook hoặc ví dụ thực chiến cho repo!

## Tiêu chuẩn chất lượng bắt buộc

1. **Giải thích cơ chế thật, không viết kiểu tờ giới thiệu:**
   - Mỗi trang mới trong `skills/<ten-skill>.md` cần đủ 5 phần: *1 câu hiểu ngay + Quick Card*, *Sơ đồ luồng hoặc mô hình tư duy*, *Cơ chế hoạt động bên trong*, *Ví dụ thực tế*, và *Cài đặt & Bắt đầu nhanh* (lệnh cài trích từ repo gốc).
2. **Đồng bộ mọi chỉ mục:**
   - Khi thêm/sửa skill hoặc playbook, cập nhật đồng thời `README.md`, `llms.txt` và `docs/data.js`.
3. **Giữ chuẩn `docs/` (Web Hub):**
   - `docs/styles.css` chỉ dùng biến CSS `var(--...)` từ `docs/tokens.css` (0 mã màu hex cứng).
   - Không dùng dấu gạch ngang dài (`—`) hay emoji làm UI icon trong `docs/index.html` và `docs/data.js`.
4. **Chạy bộ kiểm chứng trước khi mở PR:**
   ```bash
   node scripts/verify.mjs
   ```
   Tất cả các mục kiểm tra phải đạt `[PASS]` (CI trên GitHub Actions sẽ tự chạy đúng lệnh này).

---
[← Quay về trang chủ](README.md)
