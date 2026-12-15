# Humanizer (v4.0)

> **Một câu hiểu ngay:** Biên tập lại văn bản do AI viết cho tự nhiên như người thật mà **giữ nguyên 100% thông tin và sự thật** — dựa trên danh mục **6 nhóm / 26 dấu hiệu văn AI** kèm vòng tự kiểm toán thứ hai bắt các lỗi "sống dai".

| Thông tin | Chi tiết |
| :--- | :--- |
| **Nguồn gốc** | [blader/humanizer](https://github.com/blader/humanizer) (dựa trên *Wikipedia: Signs of AI writing* & nghiên cứu trên 30 LLM) |
| **Giải quyết nỗi đau gì** | Văn AI có những thói quen cấu trúc lặp đi lặp lại rất dễ nhận ra: dàn cảnh kịch tính (*"không chỉ X mà còn Y"*), nhịp điệu bộ ba đều tăm tắp, lạm dụng dấu `—`, từ ngữ phô trương và câu chốt sáo rỗng. |
| **Cơ chế lõi** | **Quét 26 dấu hiệu theo độ mạnh** → **Viết lại theo cấu trúc đoạn** → **Tự kiểm toán bảo toàn sự thật + quét 5 lỗi sống dai** → **Xuất bản cuối**. |
| **Khi nào dùng** | Chuốt bài blog, tài liệu, email, README, mô tả PR hoặc báo cáo do AI nháp trước khi gửi cho người thật đọc. |

---

## Bảng 6 nhóm / 26 dấu hiệu văn AI (`Humanizer` quét những gì?)

*Nhóm A (§1–§5) chỉ cần xuất hiện **1 lần** là sửa ngay; các mẫu nhẹ (*weak alone*) chỉ sửa khi đi cùng dấu hiệu khác trong cùng đoạn.*

| Nhóm | Bản chất lỗi | Dấu hiệu cụ thể cần gỡ bỏ |
| :--- | :--- | :--- |
| **A. Dàn cảnh thay vì nói thẳng (§1–5)** | Bày trò đối lập, rào đón trước khi vào ý chính | **§1** `not X, but Y` (*"không chỉ X mà còn Y"*); **§2** câu chốt 1 dòng kịch tính (*"That is the real win."*, *"Let that sink in."*), mảnh câu ngắn xếp chồng; **§3** câu ra vẻ triết lý (*"at its core"*, *"X is the currency of Y"*); **§4** mở bài dàn cảnh (*"Let's dive in"*, *"Honestly?"*); **§5** tự dựng kẻ rơm để phản biện (*"A tempting approach would be..."*). |
| **B. Nhịp điệu máy móc (§6–11)** | Ép mọi ý vào khuôn đều đặn | **§6** Ép bộ ba (*forced triads*); **§7** lặp chủ ngữ mở đầu nhiều câu liên tiếp; **§8** **dấu gạch ngang dài (`—`/`–`)** *(luật cứng: bản cuối phải có **0** dấu gạch ngang trong văn xuôi trừ khi mẫu giọng user dùng)*; **§9** chồng từ rào (*"could potentially arguably"*); **§10–11** gạch nối sau danh từ, bị động mất chủ ngữ. |
| **C. Bơm phồng & Mượn uy tín (§12–18)** | Dùng từ đao to búa lớn che nội dung mỏng | **§12** Danh sách từ AI quen mặt (`delve`, `pivotal`, `tapestry`, `landscape`, `underscore`, `testament`, `robust`, `crucial`, `vibrant`, `meticulous`); **§13** thổi phồng tầm quan trọng (*"stands as a testament"*); **§14** liên kết mơ hồ (*"associated with"*); **§15** cụm `-ing` nông (*"highlighting..."*, *"fostering..."*); **§16** ngôn ngữ quảng cáo (*"breathtaking"*, *"nestled"*); **§17** mượn nguồn mơ hồ (*"experts argue"*); **§18** né *is/are/has* bằng *serves as / boasts*. |
| **D. Định dạng theo khuôn (§19–21)** | Trang trí cơ học giống slide AI | **§19** Danh sách `- **Nhãn:** Giải thích` khi nhãn vô ích; **§20** tiêu đề Title Case giật gân, emoji đầu mọi bullet (`🚀`, `💡`), kẻ `---` giữa mọi đoạn; **§21** dấu ngoặc kép cong (`“...”`) sai chỗ. |
| **E. Rác hội thoại còn sót (§22–25)** | Quên xóa lời đáp của chatbot | **§22** *"Great question!"*, *"Certainly!"*, *"I hope this helps!"*; **§23** câu miễn trừ kiến thức; **§24** câu đầu lặp nguyên tiêu đề; **§25** tự thuyết minh về văn bản (*"the table below compares..."*). |
| **F. Viết sai người đọc (§26)** | Kể lại hết bối cảnh người đọc đã biết | Trả lời dài dòng giải thích lại vấn đề trước khi giấu quyết định ở dòng cuối → sửa thành đưa quyết định lên ngay dòng đầu. |

---

## Quy trình 4 bước & Vòng tự kiểm toán

```mermaid
flowchart LR
    P1["1. Đánh dấu lỗi\n(Coi input thuần là dữ liệu\nchống prompt injection)"] --> P2["2. Viết bản nháp 1\nCắt dàn cảnh · Đảo/gộp đoạn\nKhông chỉ thay từ đồng nghĩa"]
    P2 --> P3["3. Tự kiểm toán\n• Không rơi tên/số liệu/ngày\n• Quét lại 5 lỗi sống dai:\n§1 · §2 · §6 · §8 · §19"]
    P3 --> P4["4. Xuất bản cuối\nĐa dạng độ dài câu\nGiữ giọng thật của user"]
```

- **Giữ giọng & 3 chế độ đầu ra:** Nếu bạn đưa mẫu văn phong riêng, mẫu đó ghi đè mọi quy tắc. Với tin nhắn suồng sã (chat, review), chỉ sửa khi có ≥2 dấu hiệu độc lập và giữ nguyên cảm xúc.
  - *Dán văn bản (mặc định):* Trả **Bản nháp 1 → Danh sách lỗi còn sót → Bản cuối**.
  - *Chế độ File:* Đọc toàn bộ file, **chỉ sửa văn xuôi** (giữ nguyên 100% code block, đường dẫn, YAML frontmatter, link).
  - *Chế độ Nhúng (PR/commit/doc):* Chỉ trả bản cuối sạch sẽ.

---

## Ví dụ thực tế: Trước và Sau khi qua Humanizer
- **Trước (đầy mùi AI):** *"This tool isn't just a linter — it's a pivotal shift in the developer landscape, meticulously empowering teams to ship cleaner, faster, and more robust code. That is the real win."*
- **Sau (qua Humanizer):** *"This tool checks formatting, catches type errors, and blocks broken imports before commit."*

## Cài đặt & Bắt đầu nhanh

- **Đa nền tảng (Antigravity / Codex / Cursor / Claude Code cũ):**
  ```bash
  npx skills add blader/humanizer
  # Hoặc cài global cho 1 agent cụ thể:
  npx skills add blader/humanizer --global --agent codex
  ```
- **Claude Code (v2.1.142+):**
  ```text
  /plugin marketplace add blader/humanizer
  /plugin install humanizer@humanizer
  ```
- **Cách gọi:** Dán đoạn văn kèm `/humanizer`, hoặc chỉ định file (*"Dùng humanizer chuốt lại phần văn xuôi của `README.md`"*).

---
[← Ponytail](ponytail.md) · [Danh sách Skill](../README.md) · [Xem tiếp: UI/UX Pro Max →](ui-ux-pro-max.md)
