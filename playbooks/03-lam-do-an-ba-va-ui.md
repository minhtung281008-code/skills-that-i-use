# Playbook 03 — Làm Đồ Án / Sản Phẩm Từ BA/SRS Đến Giao Diện UI

> **Khi nào dùng:** Bạn cần làm đồ án môn học (SWP391 / Capstone) hoặc dựng sản phẩm web/app hoàn chỉnh: vừa cần bộ tài liệu phân tích nghiệp vụ chuẩn chỉ (SRS, Use Case, Business Rules, ERD), vừa cần giao diện sắc nét không mang "mùi AI".
> **Kết quả nhận được:** Bộ tài liệu BA/SRS có truy vết 100%, sơ đồ ERD Crow's Foot chuẩn `.drawio`/`.svg`, Design System 3 tầng token và giao diện đạt kiểm tra WCAG + DevTools thực tế.

---

## Sơ đồ dây chuyền thực chiến

```mermaid
flowchart LR
    S1["Bước 1: Chốt phạm vi BA\nbabok / ba-agent\n(MUST vs DONT-BUILD)"] --> S2["Bước 2: Xuất đặc tả chuẩn\nsrs-document · usecase\nbussinessrule · conceptual-ERD"]
    S2 --> S3["Bước 3: Dựng Design System\nui-ux-pro-max\n+ design-taste-frontend"]
    S3 --> S4["Bước 4: Code UI chuẩn\nui-styling + frontend-ui\n(0 hardcode hex)"]
    S4 --> S5["Bước 5: Kiểm định thật\naccessibility-engineering\n+ browser-testing-devtools"]
```

---

## Bước 1 — Phân tích nghiệp vụ & Cắt phạm vi thông minh
- **Skill:** `ba-agent` / `babok-requirements-engineer` ([Smart OJT FPT](../skills/smart-ojt-fpt.md))
- **Prompt mẫu:**
  ```text
  Đề tài của mình là: [mô tả hệ thống, đối tượng dùng chính, thời hạn làm].
  Hãy dùng babok-requirements-engineer phân tách 4 tầng yêu cầu (Business / Stakeholder / Functional / NFR), lập ma trận MoSCoW (ghi rõ mục DONT-BUILD để tránh phình phạm vi) và viết tiêu chí nghiệm thu dạng Gherkin Given/When/Then cho nhóm tính năng lõi.
  ```
- **Checkpoint đạt:** Phạm vi MVP gọn, mỗi yêu cầu chức năng có mã `[FR-###]` rõ ràng để truy vết sang các bước sau.

---

## Bước 2 — Xuất bộ tài liệu đặc tả chuẩn Karl Wiegers / FPT SWP391 & ERD
- **Skill:** `srs-document`, `usecase_specification`, `bussinessrule`, `conceptual-ERD` ([Smart OJT FPT](../skills/smart-ojt-fpt.md))
- **Prompt mẫu (chạy từng cụm để kết quả sắc nét nhất):**
  ```text
  1. Dùng bussinessrule lập bảng Business Rules 5 cột chuẩn Karl Wiegers (Fact / Constraint / Computation / Action Enabler / Inference) và phân rõ Static vs Dynamic.
  2. Dùng usecase_specification viết đặc tả cho các Use Case lõi (đủ luồng chính, luồng rẽ nhánh <UC>.<alt>, ngoại lệ <UC>.0.E<N>, tuyệt đối không nhét chi tiết nút bấm GUI hay SQL).
  3. Dùng conceptual-ERD thiết kế ERD khái niệm chuẩn Crow's Foot (giữ nguyên quan hệ M:N, kiểm tra Chasm Trap & Fan Trap) và xuất ra file .drawio / .svg.
  4. Tổng hợp thành tài liệu SRS chuẩn srs-document (0 emoji, bố cục học thuật).
  ```
- **Checkpoint đạt:** Mã FR ↔ Use Case ↔ Business Rule ↔ Thực thể ERD khớp nhau 100%, không mâu thuẫn tên trường.

---

## Bước 3 — Sinh Design System & Khóa thẩm mỹ chống giao diện AI đại trà
- **Skill:** [UI/UX Pro Max](../skills/ui-ux-pro-max.md) + `design-taste-frontend` ([Smart OJT FPT](../skills/smart-ojt-fpt.md))
- **Prompt mẫu:**
  ```text
  Hãy đọc stack của dự án trong package.json, sau đó:
  1. Chạy ui-ux-pro-max --design-system "[mô tả sản phẩm, vd: library management dashboard]" --density [4 cho landing | 7 cho admin] --persist --tokens css để tạo MASTER.md và tokens.css 3 tầng (Primitive → Semantic → Component).
  2. Kết hợp design-taste-frontend phát biểu 1 dòng "Design Read" (Variance / Motion / Density) và cam kết tuân thủ các luật chống AI-slop (không mặc định màu tím, không quá nhiều eyebrow, không vẽ screenshot giả bằng div).
  ```
- **Checkpoint đạt:** Có file `MASTER.md` + `tokens.css` (hoặc `tokens.json`) và định hướng thẩm mỹ thống nhất trước khi code màn hình đầu tiên.

---

## Bước 4 — Dựng giao diện theo từng màn hình & Kiểm tra token
- **Skill:** `ui-styling` ([UI/UX Pro Max](../skills/ui-ux-pro-max.md)) + `frontend-ui-engineering` ([Agent Skills](../skills/agent-skills.md))
- **Prompt mẫu:**
  ```text
  Dựng màn hình [tên màn hình] bám sát MASTER.md và đặc tả Use Case ở Bước 2:
  - Dùng 100% biến CSS var(--...) từ tokens.css, không gắn cứng mã màu hex.
  - Đủ 4 trạng thái thật: loading, empty, error và data (không dùng lorem ipsum).
  - Xong chạy validate-tokens.cjs kiểm tra sạch mã màu cứng.
  ```

---

## Bước 5 — Kiểm định trên trình duyệt thật & Accessibility WCAG 2.2 AA
- **Skill:** `browser-testing-with-devtools` + `accessibility-engineering` ([Agent Skills](../skills/agent-skills.md))
- **Prompt mẫu:**
  ```text
  Mở ứng dụng trên trình duyệt bằng browser-testing-with-devtools (chế độ --isolated), kiểm tra console errors, network request lỗi và chụp ảnh responsive desktop/mobile.
  Sau đó chạy accessibility-engineering rà soát WCAG 2.2 AA (tương phản màu, vùng chạm ≥24×24px, điều hướng bàn phím Tab/Enter/Esc) và liệt kê các lỗi cần sửa trước khi báo cáo.
  ```
- **Checkpoint đạt:** 0 lỗi console, giao diện hiển thị sạch ở cả desktop & mobile, đạt kiểm tra bàn phím và tương phản màu.

---
[← Playbook 02 — Đọc hiểu codebase lạ](02-doc-hieu-codebase-la.md) · [Danh sách Playbooks](README.md) · [Tiếp theo: Playbook 04 — Debug & Review trước merge →](04-debug-va-review-truoc-merge.md)
