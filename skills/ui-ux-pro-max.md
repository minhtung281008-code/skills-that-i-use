# UI/UX Pro Max

> **Một câu hiểu ngay:** Hệ sinh thái 7 skill thiết kế UI/UX, Brand, Banner và Slide chạy trên **động cơ tìm kiếm BM25 cục bộ (0 thư viện ngoài)** với kho dữ liệu thiết kế chuẩn hóa và **kiến trúc Token 3 tầng**.

| Thông tin | Chi tiết |
| :--- | :--- |
| **Nguồn gốc** | [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) (7 skill) |
| **Giải quyết nỗi đau gì** | AI tự nghĩ giao diện từ trí nhớ hay cho ra kiểu dáng giống nhau, sai tương phản, phối màu lệch chế độ sáng/tối và gắn cứng mã màu hex khắp nơi khiến khó bảo trì. |
| **Kho dữ liệu cục bộ** | 80 style (51 active), 194 bảng màu, 194 hồ sơ sản phẩm, 74 cặp font, 141 luật UX, 105 icon, 20 preset GSAP, 25 loại biểu đồ, **23 tech stack**. |
| **Khi nào dùng** | Dựng trang web/app mới, tạo Design System & CSS/DTCG tokens, thiết kế logo/banner/slide thuyết trình hoặc rà soát chuẩn UI/UX theo đúng stack (React, Next.js, Flutter, SwiftUI, Tailwind, shadcn...). |

---

## 7 Skill phối hợp trong hệ sinh thái

| Skill | Vai trò cụ thể |
| :--- | :--- |
| **`ui-ux-pro-max`** | Động cơ lõi tra cứu BM25 trên 12 file CSV miền + 23 file stack và bộ sinh `--design-system`. |
| **`design`** | Bộ định tuyến tổng & Studio đa định dạng: ủy thác UI/token sang skill anh em, đồng thời có sẵn pipeline Python tạo **Logo** (55+ phong cách), **CIP Mockups** (50+ ấn phẩm), **Icon SVG** (15 phong cách) và **Social Photos** (HTML/CSS → chụp Playwright/Puppeteer). |
| **`design-system`** | Quản trị **kiến trúc Token 3 tầng**, trạng thái component (`generate-tokens.cjs` / `validate-tokens.cjs`) và hệ sinh Slide theo cấu trúc cảm xúc Duarte Sparkline + Chart.js. |
| **`ui-styling`** | Lớp hiện thực giao diện kết hợp **shadcn/ui** (Radix UI + TypeScript) và **Tailwind CSS v4** (`@theme`, mobile-first) kèm script `shadcn_add.py`, `tailwind_config_gen.py`. |
| **`brand`** | Quản trị giọng thương hiệu & đồng bộ `docs/brand-guidelines.md` → `design-tokens.json/.css` (tự phát hiện xung đột biến CSS). |
| **`banner-design`** | Quy trình 5 bước vẽ banner quảng cáo/hero/social (22 phong cách): vùng an toàn trung tâm 70–80%, tối đa 1 CTA (góc dưới phải ≥44px), tương phản ≥4.5:1, tách nền AI không chữ khỏi lớp chữ HTML/CSS để không vỡ font. |
| **`slides`** | Bộ định tuyến mỏng cho `/slides create` gọi sang các hướng dẫn bố cục và copywriting slide. |

---

## Cơ chế hoạt động của Động cơ BM25 & `--design-system`

```mermaid
flowchart LR
    Q["Yêu cầu sản phẩm\n(+ --variance / --motion / --density)"] --> P1["1. Phân loại sản phẩm\nproducts.csv"]
    P1 --> P2["2. Luật suy luận\nui-reasoning.csv\nPattern · Mood · Anti-Patterns"]
    P2 --> P3["3. Chốt Light/Dark & Dials\n(density ≥ 7 / admin → App Shell,\nloại bỏ glass blur)"]
    P3 --> P4["4. Truy vấn BM25 đa miền\nStyle · Color · Typography · Stack\n(Không đạt sàn → từ chối bịa)"]
    P4 --> Out["MASTER.md · pages/*.md\nW3C DTCG tokens · preview.html"]
```

- **Chống bịa bằng ngưỡng sàn BM25:** Bộ máy Python 3 thuần (`BM25 k1=1.5, b=0.75`) chuẩn hóa từ đồng nghĩa đa ngôn ngữ (Anh, Trung, Nhật, Ả Rập). Nếu không có kết quả vượt ngưỡng điểm số, nó **từ chối trả lời** và gợi ý từ khóa gần nhất qua `difflib` thay vì cho AI tự bịa.
- **Tự phát hiện bối cảnh ứng dụng:** Truyền `--density >= 7` hoặc các từ khóa như `admin`, `erp`, `back-office` sẽ tự động chuyển sang mẫu **App Shell** và loại bỏ các phong cách kính mờ khó đọc.
- **Lưu trữ Master + Overrides (`--persist`):** Sinh `design-system/<slug>/MASTER.md` làm nguồn sự thật chung và `pages/<ten-trang>.md` cho các ngoại lệ từng màn hình.

---

## Kiến trúc Token 3 tầng (Chống hardcode mã màu)

```text
1. Primitive Tokens (Giá trị thô, ít đổi)    : --color-blue-600: #2563EB  |  --space-4: 1rem
       ▼
2. Semantic Tokens (Đổi theo Theme/DarkMode) : --color-primary: var(--color-blue-600)
       ▼
3. Component Tokens (Gắn vào từng thành phần): --button-bg: var(--color-primary)
```

Script `validate-tokens.cjs` quét toàn bộ `src/` để bắt mọi mã màu hex gắn cứng, còn thứ tự ưu tiên thiết kế luôn khóa chặt từ trên xuống: **Accessibility (Critical) → Touch & Interaction (Critical) → Performance (High) → Style → Layout → Typography/Color → Animation → Forms → Navigation → Charts**.

---

## Ví dụ thực tế: Dựng giao diện dashboard quản lý thư viện bằng Next.js + shadcn
1. Agent đọc `package.json` nhận diện stack `nextjs` + `shadcn`, chạy `--design-system "library management dashboard" --density 7 --persist --tokens css`.
2. Hệ thống tự chọn bố cục **App Shell**, bảng màu tương phản cao chuẩn WCAG, cặp font sạch cho bảng dữ liệu và xuất sẵn `MASTER.md` + `tokens.css`.
3. Tiếp theo truy vấn `--stack nextjs` và `--stack shadcn`, dựng giao diện bằng biến `var(...)`, rồi chạy `validate-tokens.cjs` xác nhận không còn mã hex rời rạc.

## Cài đặt & Bắt đầu nhanh

```bash
# 1. Cài CLI toàn cục
npm install -g ui-ux-pro-max-cli

# 2. Vào thư mục dự án và khởi tạo đúng AI assistant của bạn
cd /path/to/your/project
uipro init --ai antigravity   # Antigravity
# Hoặc: uipro init --ai claude | cursor | windsurf | copilot
```

- **Yêu cầu bổ sung:** Python 3 (dùng thư viện chuẩn, không cần `pip install`) để chạy bộ tìm kiếm BM25 `search.py`.

---
[← Humanizer](humanizer.md) · [Danh sách Skill](../README.md) · [Xem tiếp: Diagram Design →](diagram-design.md)
