# Ví Dụ Mẫu Tự Học: Giải Phẫu Quá Trình Tạo Trang Web `docs/` Bằng `Prompt + Skill + Agent`

> Thay vì chỉ đọc lý thuyết về từng skill riêng lẻ, bài viết này **giải phẫu từng bước quá trình thực tế tạo ra chính trang web [Interactive Skills Hub](../docs/index.html)** — tách bạch 3 lớp **`Prompt` (người dùng chỉ đạo gì) → `Skill` (quy tắc/tool nào kích hoạt) → `Agent` (agent thực thi gì & đầu ra thật)** để bạn nhìn vào và áp dụng lại được ngay cho dự án web của mình.

---

## Bức tranh tổng thể: 3 lớp phối hợp như thế nào?

```mermaid
flowchart TB
    P["Lớp 1: PROMPT (Bạn quyết định)\nNêu mục tiêu · Chọn phương án · Duyệt cổng"] --> S["Lớp 2: SKILL (Luật & Công cụ)\nChặn đường tắt · Gọi BM25 · Khóa token & WCAG · Cấm AI-slop"]
    S --> A["Lớp 3: AGENT (Thực thi & Kiểm chứng)\nHỏi làm rõ · Chạy script thật · Viết code tối giản · Bắt lỗi & sửa lại"]
    A --> O["SẢN PHẨM THẬT (docs/ + CI)\n5 file web thuần · 0 hex cứng · 0 dấu em-dash · 18/18 CI PASS"]
```

---

## Chặng 0 — Chốt phạm vi trước khi viết 1 dòng code

| Lớp | Chuyện gì diễn ra thực tế? |
| :--- | :--- |
| **Prompt** | *"Hãy làm thử một ứng dụng thực tế các skill và prompt trong việc tạo ra một trang web đi."* *(Đề bài cố ý mở, chưa chốt chủ đề hay công nghệ.)* |
| **Skill** | Tinh thần [`interview-me`](../skills/agent-skills.md) & [`brainstorming`](../skills/superpowers.md): cấm đoán bừa và cấm viết code trước khi rõ phạm vi & stack. |
| **Agent** | Agent chính **dừng lại, không code vội**, hỏi đúng 2 câu trắc nghiệm gọn (chọn sản phẩm dùng được thật + chọn stack) → chốt ngay: **Interactive Skills Hub** đặt tại `docs/` (bật GitHub Pages chạy thẳng) bằng **Pure HTML/CSS/JS**. |
| **Output thật** | Phạm vi khóa chặt trước khi gõ dòng code đầu tiên — tránh cảnh AI tự bịa một trang landing page mẫu vô ích rồi phải đập bỏ làm lại. |

---

## Chặng 1 — Sinh Design System & Token 3 tầng bằng dữ liệu thật (không đoán màu)

| Lớp | Chuyện gì diễn ra thực tế? |
| :--- | :--- |
| **Prompt** | Giao nhiệm vụ dựng Interactive Skills Hub có tìm kiếm, wizard chọn combo, copy prompt/lệnh cài 1-click và Light/Dark mode. |
| **Skill** | [`ui-ux-pro-max`](../skills/ui-ux-pro-max.md) — bắt buộc truy vấn cơ sở dữ liệu BM25 cục bộ thay vì để LLM tự chọn màu từ trí nhớ, và tuân thủ kiến trúc Token 3 tầng (`Primitives → Semantic → Component`). |
| **Agent** | Agent chạy lệnh Python thật trên máy:<br>`python ui-ux-pro-max-skill/src/ui-ux-pro-max/scripts/search.py "developer tools documentation knowledge base skills hub" --design-system --density 5 --tokens css`<br>Đọc kết quả thật: **Minimalism & Swiss Style**, palette Slate `#1E293B` + Cobalt `#2563EB` + nền `#F8FAFC`, cặp font `IBM Plex Sans` + `JetBrains Mono` và Pre-Delivery Checklist (*cấm emoji làm icon*, *tương phản ≥ 4.5:1*). |
| **Output thật** | Tệp [`docs/tokens.css`](../docs/tokens.css) tách sạch 3 tầng token (hỗ trợ cả Light & Dark mode), giúp [`docs/styles.css`](../docs/styles.css) đạt **0 mã màu hex gắn cứng**. |

---

## Chặng 2 — Khóa thẩm mỹ chống "mùi AI" & nhúng WCAG 2.2 AA ngay từ đầu

| Lớp | Chuyện gì diễn ra thực tế? |
| :--- | :--- |
| **Prompt** | Yêu cầu giao diện nhìn vào hiểu ngay, dùng được thật trên mọi kích thước màn hình. |
| **Skill** | `design-taste-frontend` ([Smart OJT FPT](../skills/smart-ojt-fpt.md)) + `accessibility-engineering` ([Agent Skills](../skills/agent-skills.md)). |
| **Agent** | Trước khi viết HTML/CSS, Agent chốt bản **Design Read** (`DESIGN_VARIANCE: 7`, `MOTION_INTENSITY: 4`, `VISUAL_DENSITY: 5`) và cài sẵn 8 mốc WCAG 2.2 AA: `lang="vi"`, `.skip-link`, landmark `<header>`/`<nav>`/`<main>`, thẻ `<dialog>` gốc, `:focus-visible`, `aria-live="polite"`, phím tắt `/` & `Ctrl+K`, `prefers-reduced-motion`. |
| **Output thật** | Giao diện sạch gọn, không tím gradient mặc định, không emoji icon, không vẽ screenshot giả bằng `div`, điều hướng trọn vẹn bằng bàn phím. |

### Đối chiếu nhanh: Không có Skill vs. Có Skill dẫn dắt

| Tiêu chí | AI làm mặc định (chỉ có Prompt) | Kết quả thật trong `docs/` (Prompt + Skill + Agent) |
| :--- | :--- | :--- |
| **Màu sắc & CSS** | Nền tím/indigo gradient, gắn cứng mã `#6366f1` khắp file | Palette Slate + Cobalt từ BM25; 100% biến `var(--...)` từ `tokens.css` |
| **Icon & Hero** | Emoji `🚀`/`💡` làm icon; hero nhồi 7–8 nút rối mắt | 100% inline SVG sắc nét; hero gọn ≤4 phần tử + thanh search tức thời |
| **Phụ thuộc JS** | Kéo React + Tailwind + Fuse.js + Radix (hàng trăm MB) | 0 thư viện ngoài, 5 file thuần mở chạy ngay & deploy thẳng GitHub Pages |
| **Chất lượng cuối** | Tự tin báo *"xong rồi"* mà không đo đạc | Chạy script kiểm chứng tự động, bắt lỗi thật và chỉ chốt khi `exit 0` |

---

## Chặng 3 — Code tối giản 0 dependency theo thang 6 bậc

| Lớp | Chuyện gì diễn ra thực tế? |
| :--- | :--- |
| **Prompt** | Giữ kiến trúc nhẹ nhất có thể để mở trực tiếp `index.html` hoặc bật GitHub Pages không cần bước build. |
| **Skill** | [`ponytail`](../skills/ponytail.md) (*Thang quyết định 6 bậc: tận dụng tính năng gốc của trình duyệt trước khi cài thư viện ngoài*). |
| **Agent** | Agent dùng thẳng thẻ `<dialog>` chuẩn HTML5 (`showModal()`, tự bắt phím `Esc`), `localStorage` có `try/catch`, `navigator.clipboard` có fallback `textarea`, và 1 bộ event delegation tập trung trong [`docs/app.js`](../docs/app.js). |
| **Output thật** | Toàn bộ Web Hub nằm gọn trong 5 tệp sạch: [`docs/index.html`](../docs/index.html) · [`docs/tokens.css`](../docs/tokens.css) · [`docs/styles.css`](../docs/styles.css) · [`docs/data.js`](../docs/data.js) · [`docs/app.js`](../docs/app.js). |

---

## Chặng 4 — Kiểm chứng bằng bằng chứng thật & Bắt sống lỗi thực tế

| Lớp | Chuyện gì diễn ra thực tế? |
| :--- | :--- |
| **Prompt** | Yêu cầu xác minh thực tế trước khi đẩy lên GitHub. |
| **Skill** | [`verification-before-completion`](../skills/superpowers.md) (*cấm tuyên bố xong khi chưa có output mới*) + [`humanizer`](../skills/humanizer.md) (*luật cứng §8: 0 dấu gạch ngang dài `—` trong văn xuôi UI*). |
| **Agent** | Agent viết và chạy bộ kiểm chứng Node kiểm tra: `node --check`, regex mã hex trong `styles.css`, đếm `\u2014` trong `index.html` & `data.js`, đối chiếu tồn tại 100% `docPath` trên ổ đĩa, và kiểm tra 8 mốc WCAG. |
| **Output thật** | **Lần chạy 1 (`FAIL`, exit 1):** Bắt sống **`"emDashesData": 2`** (2 dấu `—` còn sót trong ghi chú cài đặt của `swarm` và `run-workflow` trong `docs/data.js`).<br>**Sửa đúng 2 dòng → Lần chạy 2 (`PASS`, exit 0):** `hardcodedHexInStyles: 0`, `emDashesHtml: 0`, `emDashesData: 0`, `missingDocs: []`, `8/8 a11yChecks: true`. |

---

## Chặng 5 — Nâng cấp thành công cụ sống + Khóa chất lượng bằng CI

| Lớp | Chuyện gì diễn ra thực tế? |
| :--- | :--- |
| **Prompt** | *"Còn recommend nào để phát triển repo sâu và xa hơn không? Làm luôn Đợt 1 & Đợt 2."* |
| **Skill** | `constraint-driven-development` + `ci-cd-and-automation` ([Agent Skills](../skills/agent-skills.md)). |
| **Agent** | Agent tích hợp thêm **Stack & Config Generator (`#generator`)** xuất 1-click `AGENTS.md` / `CONSTRAINTS.md` / `install.ps1`, đóng gói script kiểm chứng thành [`scripts/verify.mjs`](../scripts/verify.mjs) (18/18 checks) chạy tự động trên [`.github/workflows/ci.yml`](../.github/workflows/ci.yml), kèm [`scripts/build-llms-full.mjs`](../scripts/build-llms-full.mjs) tự động kiểm tra độ mới của `llms-full.txt`. |
| **Output thật** | Mọi lần push/PR về sau đều được CI canh gác tự động — không ai (kể cả AI ở phiên sau) có thể vô tình phá vỡ token, link nội bộ hay chuẩn copy. |

---

## Công thức 5 bước để bạn tự lặp lại cho dự án web tiếp theo

1. **Đừng viết prompt "làm cho tôi 1 trang web đẹp":** Luôn yêu cầu AI *hỏi chốt phạm vi + Out of Scope trước khi code* (Chặng 0).
2. **Dùng dữ liệu/script thay vì cảm tính:** Chạy công cụ sinh Design System (`ui-ux-pro-max`) và khóa 3 tầng CSS token ngay từ phút đầu (Chặng 1).
3. **Nêu rõ ràng buộc thẩm mỹ & A11y trước khi tạo HTML:** Cấm rõ những gì không muốn (tím mặc định, emoji icon, mã hex cứng) và đặt mốc WCAG (Chặng 2).
4. **Chọn giải pháp tối giản nhất chạy tốt:** Tận dụng chuẩn trình duyệt (`<dialog>`, CSS Grid, `localStorage`) trước khi kéo framework nặng (Chặng 3).
5. **Khóa đầu ra bằng 1 script kiểm chứng chạy được:** Đưa quy tắc kiểm tra vào `scripts/verify.mjs` và CI để máy tự bắt lỗi thay vì kiểm tra bằng mắt (Chặng 4–5).

---
[← Quay về trang chủ](../README.md) · [Xem trực tiếp trang web (`docs/index.html`)](../docs/index.html) · [Xem Benchmark kiểm toán skill →](skill-audit-benchmark.md)
