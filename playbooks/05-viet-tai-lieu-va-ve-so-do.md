# Playbook 05 — Viết Tài Liệu Kỹ Thuật, Slide & Vẽ Sơ Đồ Chuẩn Xuất Bản

> **Khi nào dùng:** Bạn cần làm báo cáo kỹ thuật, tài liệu kiến trúc (ADR / RFC), README dự án, bài blog hoặc bộ slide thuyết trình mà **nhìn vào thấy chuyên nghiệp như người thật làm** — sơ đồ nét căng không chồng chữ, câu văn gãy gọn không bị "mùi AI".
> **Kết quả nhận được:** Sơ đồ HTML/SVG/PNG đã qua kiểm định tọa độ pixel, slide/banner bám đúng design tokens và toàn bộ phần văn xuôi đã qua 2 vòng lọc sạch 26 dấu hiệu văn AI.

---

## Sơ đồ dây chuyền thực chiến

```mermaid
flowchart LR
    D1["Bước 1: Chuẩn hóa dữ liệu & ý chính\n(Viết nháp đủ thông tin,\nkhông bỏ sót số liệu)"] --> D2["Bước 2: Vẽ sơ đồ chuẩn xuất bản\ndiagram-design\n(self_check + verify_geometry + PNG)"]
    D2 --> D3["Bước 3: Dựng Slide / Banner\nui-ux-pro-max\n(slides · banner-design)"]
    D3 --> D4["Bước 4: Gỡ 'mùi AI' toàn bộ văn xuôi\nhumanizer\n(26 dấu hiệu + tự kiểm toán vòng 2)"]
```

---

## Bước 1 — Chốt dàn ý & Giữ nguyên dữ kiện thật
- Trước khi vẽ hay biên tập, hãy gom đủ **số liệu thật, tên hệ thống thật, đường dẫn thật** vào bản nháp (hoặc bảo AI trích từ codebase). Đừng để bước biên tập phải tự bịa chi tiết minh họa.

---

## Bước 2 — Vẽ sơ đồ chất lượng xuất bản (hoặc "lột xác" Mermaid / Draw.io cũ)
- **Skill:** [Diagram Design](../skills/diagram-design.md)
- **Prompt mẫu (vẽ mới từ mô tả):**
  ```text
  Hãy dùng diagram-design vẽ sơ đồ [kiến trúc / sequence / luồng dữ liệu / ER] cho [mô tả hệ thống] với khổ [doc-inline | slide-16x9 | print-a4-landscape].
  - Trước khi vẽ, kiểm tra style-guide (dùng bảng màu: [dán mã màu hoặc bảo "dùng màu thương hiệu của dự án"]) và chốt với mình loại sơ đồ + ngân sách ≤9 node.
  - Sau khi xuất HTML/SVG, bắt buộc chạy cả self_check.py và verify_geometry.py để sửa sạch lỗi tràn chữ/chồng mũi tên, rồi xuất bản PNG để kiểm tra bằng mắt.
  ```
- **Prompt mẫu (vẽ lại từ file `.drawio` / `.mmd` / `.excalidraw` đã có):**
  ```text
  Hãy dùng diagram-design import file [đường dẫn file .mmd / .drawio], rút gọn về mức detail "balanced" (≤12 node) cho khán giả [engineer | executive], vẽ lại từ đầu theo lưới 4px và gửi kèm Fidelity Ledger ghi rõ các phần đã gộp.
  ```
- **Checkpoint đạt:** `self_check.py` và `verify_geometry.py` báo 0 lỗi hình học; mở ảnh PNG nhìn sạch thoáng, không chữ nào chạm viền hộp.

---

## Bước 3 — (Tùy chọn) Dựng bộ Slide thuyết trình hoặc Banner đi kèm
- **Skill:** `slides` / `banner-design` ([UI/UX Pro Max](../skills/ui-ux-pro-max.md))
- **Prompt mẫu (tạo slide HTML có biểu đồ):**
  ```text
  Hãy dùng skill slides (và design-system) dựng bộ [số lượng, vd: 10] slide HTML thuyết trình về [chủ đề] cho [đối tượng nghe].
  - Áp dụng design tokens (100% biến var(--...), kiểm tra bằng slide-token-validator.py).
  - Nhúng sơ đồ vừa xuất ở Bước 2 và dùng Chart.js cho các slide số liệu.
  ```
- **Prompt mẫu (tạo banner/ảnh bìa):**
  ```text
  Dùng banner-design tạo banner [LinkedIn / GitHub social preview / Website hero] kích thước [WxH], phong cách [minimalist / editorial / geometric]. Giữ vùng an toàn 70–80%, tối đa 1 CTA và giữ lớp chữ ở HTML/CSS để không bị vỡ chữ.
  ```

---

## Bước 4 — Gỡ sạch "mùi AI" cho toàn bộ văn xuôi mà giữ nguyên 100% sự thật
- **Skill:** [Humanizer](../skills/humanizer.md)
- **Prompt mẫu (sửa trực tiếp trên file Markdown / README / báo cáo):**
  ```text
  Hãy dùng humanizer ở chế độ file để biên tập lại phần văn xuôi trong [đường dẫn file.md]:
  - Giữ nguyên tuyệt đối 100% code block, đường dẫn file, số liệu, tên riêng, YAML frontmatter và liên kết.
  - Quét đủ 26 dấu hiệu AI (đặc biệt gỡ sạch: cấu trúc "không chỉ X mà còn Y", câu chốt 1 dòng sáo rỗng, bộ ba gượng ép, dấu gạch ngang dài "—", và danh sách "- **Nhãn:** ..." vô nghĩa).
  - Tự kiểm toán vòng 2 để đảm bảo không rơi bất kỳ dữ kiện nào rồi ghi bản cuối.
  ```
- **Nếu muốn giữ giọng văn riêng của bạn:** Đính kèm thêm 1 đoạn 150–200 chữ do chính bạn viết kèm câu *"Bám theo giọng văn của đoạn mẫu này"* — mẫu giọng của bạn sẽ ghi đè mọi luật mặc định của Humanizer.
- **Checkpoint đạt:** Đọc thành tiếng nghe trôi chảy, trực diện, không còn câu rào đón hay từ sáo rỗng kiểu bot.

---
[← Playbook 04 — Debug & Review trước merge](04-debug-va-review-truoc-merge.md) · [Danh sách Playbooks](README.md) · [Quay về trang chủ →](../README.md)
