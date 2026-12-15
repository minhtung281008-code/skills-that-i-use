# Ponytail

> **Một câu hiểu ngay:** Bộ 6 skill mang triết lý **"Lazy Senior Dev"** (*"Đoạn code tốt nhất là đoạn code không cần viết"*) — ép AI giải trọn bài toán bằng ít code mới nhất, review tập trung vào bug/scale thật và lập sổ nợ kỹ thuật từ các comment `shortcut:`.

| Thông tin | Chi tiết |
| :--- | :--- |
| **Nguồn gốc** | [dietrichgebert/ponytail](https://github.com/dietrichgebert/ponytail) (6 skill) |
| **Giải quyết nỗi đau gì** | AI rất hay "làm quá": người dùng hỏi một hàm lọc nhỏ thì nó đẻ thêm interface, factory, tùy chọn config không ai xin và cài thêm thư viện ngoài. |
| **Nguyên tắc cốt lõi** | **Lười ở giải pháp, không bao giờ lười ở khâu tìm hiểu thay đổi** — đọc hết caller/test/config trước khi sửa; tuyệt đối không cắt bỏ validation ở biên tin cậy, xử lý lỗi chống mất dữ liệu, bảo mật và accessibility. |
| **Khi nào dùng** | Muốn giữ codebase gọn gàng, review PR chống over-engineering, audit toàn repo để tìm lỗi thật + code thừa, hoặc theo dõi nợ kỹ thuật có chủ đích. |

---

## Thang quyết định 6 bậc (Decision Ladder)

Khi nhận bất kỳ yêu cầu nào, Ponytail bắt AI đi từ bậc 1 và **dừng ngay ở bậc đầu tiên giải quyết trọn vẹn vấn đề**:

```mermaid
flowchart TD
    R1["1. Có thực sự cần tồn tại không?\nBỏ tính năng/tùy chọn không được yêu cầu"] --> R2["2. Đã có sẵn trong codebase chưa?\nTái sử dụng helper/component sẵn có"]
    R2 --> R3["3. Thư viện chuẩn / nền tảng có sẵn không?\n(Component chuẩn của repo vẫn ưu tiên hơn)"]
    R3 --> R4["4. Dependency đã cài làm được không?\nCấm cài gói mới chỉ cho vài dòng logic"]
    R4 --> R5["5. Viết gọn trong 1 dòng dễ đọc không?\n(Liếc hiểu ngay, không code-golf đánh đố)"]
    R5 --> R6["6. Code tối thiểu đủ chạy tốt\n+ 1 test nhỏ cho logic có rủi ro"]
```

### Quy ước bắt buộc khi viết code cùng Ponytail
- **Test nhỏ cho logic có rủi ro:** Mọi nhánh điều kiện mới, vòng lặp, parser, logic tiền/bảo mật đều phải có 1 test hoặc self-check nhỏ (thay đổi tầm thường thì không cần).
- **Comment `shortcut:` có kỷ luật:** Mọi đường tắt cố ý phải ghi rõ `shortcut: <giới hạn hiện tại>, <khi nào cần nâng cấp>` — để `/ponytail-review` tôn trọng như một quyết định có chủ đích và `/ponytail-debt` theo dõi được.
- **Chân trang trung thực:** Kết thúc mọi câu trả lời bằng 1–2 dòng nói rõ **đã bỏ qua gì / chưa kiểm tra gì** và rủi ro cần lưu ý.

---

## Giải thích chi tiết 6 lệnh của Ponytail

| Lệnh | Cơ chế hoạt động bên trong |
| :--- | :--- |
| **`/ponytail [lite\|full\|ultra\|off]`** | Bật chế độ viết code cho cả phiên: `lite` (làm đúng yêu cầu, gợi ý phương án gọn hơn trong 1 dòng), `full` *(mặc định: đủ thang 6 bậc + test tối thiểu + chân trang rủi ro)*, `ultra` (chất vấn lại cả đề bài và từ chối phần thừa trước khi viết code). |
| **`/ponytail-review`** | Review diff (mặc định thay đổi chưa commit) nhưng **bắt buộc đọc code liên kết xung quanh** và ước lượng tải sử dụng. Chấm theo **6 trục ưu tiên cứng**: `1. Bug → 2. Risk (bảo mật/mất dữ liệu) → 3. Scale (race condition, N+1, O(n²)) → 4. Missing test → 5. Speed → 6. Lean` (6 kiểu cắt: `delete`, `reuse`, `stdlib`, `yagni`, `merge`, `split` theo nhiệm vụ). Mọi phát hiện phải nêu **đầu vào cụ thể → kết quả sai cụ thể**, trình bày đủ 4 mục *(Đây là gì / Vấn đề / Cách sửa nhỏ nhất / Nếu bỏ qua thì sao)*, chốt bằng `Verdict: Ship.` hoặc `fix 1 and 3 first.` + `Lean: -N lines possible.` Không bắt bẻ style lặt vặt. |
| **`/ponytail-audit`** | Kiểm toán toàn repo (chỉ đọc, không sửa code): dựng bản đồ từ README, config deploy, entry point và các luồng quan trọng (auth, tiền, ghi dữ liệu, job nền) → chạy cùng 6 trục trên (bắt buộc `grep` toàn cây kể cả chuỗi động trước khi kết luận code chết) → xuất tối đa **20 phát hiện trọng yếu nhất**. |
| **`/ponytail-debt`** | Chạy `git grep` thu gom toàn bộ comment `shortcut:` / `ponytail:` thành sổ nợ theo file (`giới hạn` + `điều kiện nâng cấp`). Gắn cờ **`no-trigger`** cho mọi đường tắt quên ghi điều kiện nâng cấp (nguy cơ nợ mục nát). |
| **`/ponytail-gain`** | Hiển thị benchmark công bố của Ponytail 5 (39 tác vụ agentic: giảm 53% dòng code, 45% output token, 26% chi phí, 41% thời gian, 98% logic rủi ro có test) và **cấm bịa số "vừa tiết kiệm X dòng"** trên repo hiện tại vì không có bản đối chứng. |
| **`/ponytail-help`** | Thẻ tra cứu nhanh 3 mức độ, 6 lệnh và thứ tự ưu tiên cấu hình (`PONYTAIL_DEFAULT_MODE` > `config.json` > `full`). |

---

## Ví dụ thực tế: Khi gọi `/ponytail-review` trước lúc mở PR
Thay vì liệt kê 15 lời khuyên chung chung về đặt tên biến, Ponytail đọc luôn cả caller của hàm vừa sửa và trả về đúng 2 mục đánh số:
- **Must fix #1 (Scale):** Hàm `syncUsers` chạy truy vấn DB trong vòng lặp `for` → với 500 user sẽ tạo 501 query. Cách sửa nhỏ nhất: gom 1 query `WHERE id IN (...)`.
- **Nice to have #2 (Lean — reuse):** Hàm `formatVnd` mới viết trùng với `utils/currency.ts:14` đang có sẵn → xóa 18 dòng, import lại.
- Chốt: `Verdict: fix 1 first. Lean: -18 lines possible.`

## Cài đặt & Bắt đầu nhanh

- **Claude Code (gửi 2 lượt riêng):**
  ```text
  /plugin marketplace add DietrichGebert/ponytail
  /plugin install ponytail@ponytail
  ```
- **Codex:**
  ```bash
  codex plugin marketplace add DietrichGebert/ponytail
  codex plugin add ponytail@ponytail
  ```
- **Antigravity / Cursor / Agent khác:** Clone [DietrichGebert/ponytail](https://github.com/dietrichgebert/ponytail) và copy thư mục `skills/ponytail*` vào `~/.gemini/config/skills/` (hoặc `.agents/skills/` của dự án).
- **Lệnh dùng ngay:** `/ponytail full` (bật mặc định), `/ponytail-review` (review diff), `/ponytail-audit` (kiểm toán toàn repo), `/ponytail-debt` (quét comment `shortcut:`).

---
[← Graphify](graphify.md) · [Danh sách Skill](../README.md) · [Xem tiếp: Humanizer →](humanizer.md)
