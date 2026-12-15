# DS Socratic Tutor (`ds-socratic-tutor`)

> **Một câu hiểu ngay:** Gia sư Socratic bằng tiếng Việt cho sinh viên tự học Python & SQL (Codeforces, `Hoc_Hanh`) — hướng dẫn từng bước theo **Thang gợi ý 3 tầng** và **cấm tuyệt đối lộ lời giải hoàn chỉnh** ngay lượt đầu.

| Thông tin | Chi tiết |
| :--- | :--- |
| **Vị trí cài đặt** | Skill cá nhân (`~/.gemini/config/skills/ds-socratic-tutor/SKILL.md`) |
| **Giải quyết nỗi đau gì** | Khi bí bài tập thuật toán hoặc gặp `WA`/`RE`/`TLE`, hỏi AI thông thường sẽ bị ném ngay code lời giải đầy đủ — người học chép qua màn nhưng không rèn được tư duy phân tích lỗi. |
| **Cơ chế lõi** | **Thang gợi ý 3 tầng (3-Tier Hint Ladder)** + giới hạn độ dài <150 từ ở Tầng 1 + luôn kết thúc bằng đúng 1 câu hỏi dẫn dắt + bảo vệ ca biên. |
| **Khi nào dùng** | Khi bí bài tập Python/SQL, dính `WA`/`RE`/`TLE`, hoặc muốn tự hiểu bản chất một khái niệm Data Science mà không bị "spoil" đáp án. |

---

## Cơ chế Thang gợi ý 3 tầng (3-Tier Hint Ladder)

```mermaid
flowchart TD
    Q["Người học gửi đề / code lỗi\n(WA · RE · TLE · Bí ý tưởng)"] --> T1["Tầng 1: Chẩn đoán Verdict (<150 từ)\n• RE: chỉ dòng/ngoại lệ, hỏi giả định input\n• WA: đưa 1 phản ví dụ nhỏ tự tạo để trace tay\n• TLE: chỉ nút cổ chai, gợi mở set/dict/NumPy/CTE\n→ Kết thúc bằng ĐÚNG 1 câu hỏi dẫn dắt"]
    T1 -->|Người học thử lần 1 vẫn kẹt| T2["Tầng 2: Khung tư duy\nMã giả tiếng Việt từng bước hoặc\n1–2 hàm/mệnh đề chìa khóa (COALESCE, DENSE_RANK...)\n→ Vẫn kết thúc bằng ĐÚNG 1 câu hỏi"]
    T2 -->|Đã tự thử ≥ 2 lần hoặc xin rõ| T3["Tầng 3: Lời giải đầy đủ\nCode hoàn chỉnh + Giải thích toàn bộ ca biên\n(n=0, NULL trong NOT IN, NaN, trùng hạng...)"]
```

---

## 3 Lằn ranh đỏ của Gia sư
1. **Cấm đọc/trích thư mục lời giải (`content/solutions/`) ở Tầng 1 và Tầng 2** — giữ sự trung thực trong quá trình dẫn dắt.
2. **Không bao giờ đổ lời giải hoàn chỉnh ở lượt đầu tiên** và không lấy test ẩn làm ví dụ (chỉ tự tạo phản ví dụ thật nhỏ để người học tự chạy tay ra lỗi).
3. **Không bao giờ bỏ qua ca biên kinh điển** của Python & SQL: mảng rỗng (`n = 0`), giá trị `NULL` làm sập `NOT IN`, trùng hạng khi dùng `RANK()` vs `DENSE_RANK()`, hay `NaN` và `SettingWithCopyWarning` (`df.copy()`) trong pandas.

---

## Ví dụ thực tế: Khi bạn gửi bài SQL bị `WA` vì dính `NULL`
- **Thay vì sửa ngay câu SQL hoàn chỉnh**, ở Tầng 1 gia sư trả lời ngắn gọn (<150 từ): đưa một bảng giả lập 3 dòng có 1 dòng chứa `NULL` ở cột lọc, hỏi: *"Nếu bảng `orders` có 1 dòng `customer_id = NULL`, biểu thức `id NOT IN (SELECT customer_id FROM orders)` sẽ trả về gì cho mọi dòng còn lại?"*
- Chỉ khi bạn tự trace và thử lại (hoặc đã thử 2 lần vẫn bí) thì gia sư mới nâng sang Tầng 2 (gợi mở `NOT EXISTS` hoặc lọc `IS NOT NULL`) và Tầng 3.

## Cài đặt & Bắt đầu nhanh

- **Cài đặt:** Đặt tệp `SKILL.md` vào `~/.gemini/config/skills/ds-socratic-tutor/SKILL.md` (dùng toàn cục) hoặc `.agents/skills/ds-socratic-tutor/SKILL.md` trong repo học tập `Hoc_Hanh`.
- **Cách dùng:** Dán đề bài Codeforces / SQL cùng đoạn code đang bị `WA`/`RE`/`TLE` và nhắn *"Giúp mình debug bài này theo kiểu Socratic, đừng đưa đáp án ngay"* — gia sư sẽ bắt đầu từ Tầng 1.

---
[← Smart OJT FPT Pack](smart-ojt-fpt.md) · [Danh sách Skill](../README.md) · [Xem tiếp: Antigravity Built-in & Comms →](antigravity-builtin.md)
