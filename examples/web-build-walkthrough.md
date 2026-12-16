# Example Thực Chiến: Xây Trang Web `docs/` Bằng Chính 6 Skill Trong Repo

> Thay vì chỉ nói lý thuyết về skill, tài liệu này ghi lại **toàn bộ quá trình thực tế** từ câu yêu cầu mơ hồ ban đầu đến trang web hoàn chỉnh **[Interactive Skills Hub](../docs/index.html)** — giữ nguyên các lệnh thật đã chạy, kết quả thật từng skill tạo ra và cả **lỗi thật bị bắt gọn** ở vòng kiểm chứng.

---

## Tổng quan chuỗi 6 skill đã áp dụng

```mermaid
flowchart LR
    S0["0. Chốt phạm vi\ninterview-me /\nbrainstorming"] --> S1["1. Sinh Design System\nui-ux-pro-max\n(chạy thật search.py BM25)"]
    S1 --> S2["2. Khóa thẩm mỹ & A11y\ndesign-taste-frontend +\naccessibility-engineering"]
    S2 --> S3["3. Code tối giản\nponytail\n(0 dependency ngoài)"]
    S3 --> S4["4. Kiểm chứng & Gỡ slop\nhumanizer +\nverification-before-completion"]
    S4 -->|Lần 1 FAIL: bắt 2 dấu em-dash| Fix["Sửa đúng 2 dòng\nChạy lại → PASS (exit 0)"]
```

---

## Bước 0 — Chốt phạm vi bằng 2 câu hỏi trước khi viết 1 dòng code
- **Skill áp dụng:** Tinh thần [`interview-me`](../skills/agent-skills.md) & [`brainstorming`](../skills/superpowers.md)
- **Đề bài ban đầu (cố ý mở):**
  ```text
  bạn hãy làm thử một ứng dụng thực tế các skill và prompt trong việc tạo ra một trang web đi
  ```
- **Sai lầm nếu không dùng skill:** AI bình thường sẽ tự đoán bừa một trang landing page mẫu vô thưởng vô phạt rồi đổ ra 800 dòng code với màu tím mặc định.
- **Cách skill thay đổi hành vi:** Dừng lại hỏi đúng **2 câu trắc nghiệm gọn** (chọn sản phẩm dùng được thật + chọn stack) → chốt ngay:
  1. **Sản phẩm:** *Interactive Skills Hub* cho chính repo `skills-that-i-use` (đặt tại `docs/` để bật GitHub Pages chạy live luôn).
  2. **Công nghệ:** Pure HTML/CSS/JS hiện đại (0 `node_modules`, mở chạy trực tiếp).

---

## Bước 1 — Chạy thật động cơ BM25 của `ui-ux-pro-max` sinh Design System & Token 3 tầng
- **Skill áp dụng:** [`ui-ux-pro-max`](../skills/ui-ux-pro-max.md)
- **Lệnh thật đã chạy trên máy:**
  ```bash
  python ui-ux-pro-max-skill/src/ui-ux-pro-max/scripts/search.py \
    "developer tools documentation knowledge base skills hub" \
    --design-system --density 5 --tokens css
  ```
- **Output thật từ động cơ BM25 (không để LLM tự bịa màu):**
  - **Style:** `Minimalism & Swiss Style` *(hỗ trợ cả Light & Dark mode)*
  - **Pattern:** `FAQ/Documentation Landing` *(thanh tìm kiếm nổi bật + nhóm danh mục + bảng tra cứu)*
  - **Bảng màu nền:** Slate `#475569` / `#1E293B` + Cobalt `#2563EB` + nền giấy `#F8FAFC` + thẻ `#FFFFFF`
  - **Cặp font:** `IBM Plex Sans` (thân chữ, hỗ trợ dấu tiếng Việt chuẩn) + `JetBrains Mono` (mã lệnh, badge)
  - **Pre-Delivery Checklist bắt buộc:** Không dùng emoji làm icon (chỉ dùng SVG), `cursor-pointer` cho nút bấm, tương phản tối thiểu 4.5:1, `:focus-visible`, `prefers-reduced-motion`, responsive từ 375px đến 1440px.
- **Kết quả triển khai:** Tách sạch 3 tầng token (`Primitives → Semantic Light/Dark → Component`) vào [`docs/tokens.css`](../docs/tokens.css), nhờ đó toàn bộ [`docs/styles.css`](../docs/styles.css) đạt **0 mã màu hex gắn cứng** (100% dùng `var(--...)`).

---

## Bước 2 — Khóa thẩm mỹ chống "mùi AI" (`design-taste-frontend`) & WCAG 2.2 AA
- **Skill áp dụng:** `design-taste-frontend` ([Smart OJT FPT](../skills/smart-ojt-fpt.md)) + `accessibility-engineering` ([Agent Skills](../skills/agent-skills.md))
- **Bản Design Read chốt trước khi code:** `DESIGN_VARIANCE: 7` (lưới Swiss sắc nét, viền 1px), `MOTION_INTENSITY: 4` (chuyển cảnh 160ms nhẹ, tắt khi reduced-motion), `VISUAL_DENSITY: 5`.

### So sánh Trước (AI làm mặc định) vs. Sau (có Skill dẫn dắt)

| Tiêu chí | AI không có skill hay làm | Kết quả thật trong `docs/` sau khi áp dụng skill |
| :--- | :--- | :--- |
| **Màu sắc** | Nền tím/indigo gradient, gắn cứng `#6366f1` khắp file CSS | Palette Slate + Cobalt từ BM25; 100% biến CSS qua [`docs/tokens.css`](../docs/tokens.css) (Light/Dark) |
| **Icon & Trang trí** | Gắn emoji `🚀`, `🔥`, `💡` làm icon nút; vẽ screenshot giả bằng `div` | 100% inline SVG sắc nét; không có hình trang trí thừa |
| **Hero** | Nhồi 7–8 nút + badge + hiệu ứng nền nặng | Đúng 4 thành phần trọng tâm + ô tìm kiếm tức thời có phím tắt `/` & `Ctrl+K` |
| **Accessibility** | Quên `skip-link`, dùng `div` làm nút/modal, thiếu `aria-live` | Đủ `.skip-link`, `<header>`/`<nav>`/`<main>`, thẻ `<dialog>` gốc, `:focus-visible`, `aria-live="polite"` |

---

## Bước 3 — Cắt sạch dependency thừa theo triết lý `ponytail`
- **Skill áp dụng:** [`ponytail`](../skills/ponytail.md) (*Thang quyết định 6 bậc*)
- **Quyết định thực tế:**
  - Thay vì cài React + Tailwind + Fuse.js + Radix Dialog (hàng trăm MB `node_modules` và bước build phức tạp), áp dụng bậc 3 của thang Ponytail (*"Trình duyệt đã có sẵn chưa?"*):
    - Modal chi tiết dùng thẳng thẻ **`<dialog>`** chuẩn HTML5 (`showModal()`, tự hỗ trợ phím `Esc` và `::backdrop`).
    - Lưu giao diện Sáng/Tối và tiến độ checkbox Playbook dùng thẳng **`localStorage`** có `try/catch` an toàn.
    - Copy 1-click dùng **`navigator.clipboard`** có fallback `textarea`.
    - Toàn bộ tương tác gom qua **event delegation** trong 1 file [`docs/app.js`](../docs/app.js) duy nhất, không dùng bất kỳ thư viện JS ngoài nào.
- **Sản phẩm gọn đúng 5 tệp:** [`docs/index.html`](../docs/index.html) · [`docs/tokens.css`](../docs/tokens.css) · [`docs/styles.css`](../docs/styles.css) · [`docs/data.js`](../docs/data.js) · [`docs/app.js`](../docs/app.js).

---

## Bước 4 — Kiểm chứng tự động (`verification-before-completion` + `humanizer`)

Thay vì nhìn bằng mắt rồi tuyên bố *"Xong rồi, chắc chạy ổn"*, ta chạy bộ kiểm chứng thực tế gồm:
1. Kiểm tra cú pháp JS bằng `node --check docs/data.js` và `node --check docs/app.js`.
2. Quét regex toàn bộ `docs/styles.css` đảm bảo `hardcodedHexInStyles === 0`.
3. Quét dấu gạch ngang dài (`\u2014`) theo luật cứng §8 của [`humanizer`](../skills/humanizer.md) trên cả `index.html` và `data.js`.
4. Nạp thật `docs/data.js` và đối chiếu trên ổ đĩa xem **100% đường dẫn `docPath` của 15 skill & 5 playbook có thực sự tồn tại không**, và mọi `skillId` tham chiếu từ Wizard/Matrix có khớp không.
5. Kiểm tra 8 mốc WCAG 2.2 AA (`lang="vi"`, `skip-link`, `<main>`, `<nav>`, `<dialog>`, `aria-live`, `:focus-visible`, `prefers-reduced-motion`).

### Lần chạy 1 — Bắt sống lỗi thật (`exit code: 1`)
```json
{
  "skillsCount": 15,
  "wizardCount": 6,
  "playbooksCount": 5,
  "matrixCount": 5,
  "hardcodedHexInStyles": 0,
  "emDashesHtml": 0,
  "emDashesData": 2,
  "missingDocs": [],
  "badRefs": [],
  "a11yChecks": { "langVi": true, "skipLink": true, "mainLandmark": true, "navLandmark": true, "dialogEl": true, "ariaLive": true, "focusVisible": true, "reducedMotion": true }
}
```
> Script phát hiện chính xác **2 dấu `—` còn sót** trong 2 chuỗi ghi chú cài đặt của `swarm` và `run-workflow` trong `docs/data.js` — lỗi rất nhỏ mà đọc lướt bằng mắt thường dễ bỏ qua!

### Sửa đúng 2 dòng & Lần chạy 2 — Xanh tuyệt đối (`exit code: 0`)
```json
{
  "skillsCount": 15,
  "wizardCount": 6,
  "playbooksCount": 5,
  "matrixCount": 5,
  "hardcodedHexInStyles": 0,
  "emDashesHtml": 0,
  "emDashesData": 0,
  "missingDocs": [],
  "badRefs": [],
  "a11yChecks": { "langVi": true, "skipLink": true, "mainLandmark": true, "navLandmark": true, "dialogEl": true, "ariaLive": true, "focusVisible": true, "reducedMotion": true }
}
```

---

## 3 Bài học đắt giá rút ra từ ví dụ này
1. **Skill chỉ mạnh khi chạy công cụ thật đi kèm:** Chạy `search.py` của `ui-ux-pro-max` cho ra hệ màu/font nhất quán hơn hẳn việc bảo LLM *"hãy chọn màu đẹp"*.
2. **Ràng buộc càng đo được bằng script, chất lượng càng chắc:** Luật *"0 mã hex cứng trong `styles.css`"* và *"0 dấu `—` trong UI copy"* kiểm chứng được bằng 1 lệnh Node trong <1 giây, không còn phụ thuộc cảm tính.
3. **Ít file và ít dependency giúp bảo trì dễ gấp nhiều lần:** 5 file thuần chạy ngay khi mở `docs/index.html` và triển khai trực tiếp lên GitHub Pages không cần pipeline build phức tạp.

---
[← Quay về trang chủ](../README.md) · [Mở mã nguồn Web Hub (`docs/index.html`)](../docs/index.html) · [Xem 5 Playbooks thực chiến →](../playbooks/README.md)
