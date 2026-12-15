# 04 — Thiết Kế UI/UX & Sơ Đồ Xuất Bản: UI/UX Pro Max & Diagram Design

> AI thiết kế giao diện hay vẽ sơ đồ theo "cảm tính" thường rơi vào hai lỗi: giao diện trông na ná nhau (tím gradient + bo tròn quá đà + thiếu contrast) và sơ đồ có chữ tràn hộp, mũi tên chéo chồng chéo. Hai bộ skill dưới đây giải quyết tận gốc bằng **cơ sở dữ liệu tra cứu cục bộ** và **bộ kiểm định hình học tự động**.

---

## 1. UI/UX Pro Max (7 skill) — Trí tuệ Thiết kế Cục bộ bằng BM25 & Token 3 tầng

- **Nguồn:** [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill)

### Bức tranh 7 skill phối hợp trong hệ sinh thái
Thay vì gom tất cả vào một prompt khổng lồ, bộ này chia rõ trách nhiệm:
1. **`ui-ux-pro-max` (Động cơ lõi):** Chứa cơ sở dữ liệu CSV cục bộ và bộ sinh `--design-system`.
2. **`design` (Bộ định tuyến & Studio đa định dạng):** Gọi sang `brand`/`design-system`/`ui-styling` khi làm UI, đồng thời có sẵn pipeline Python (kèm bộ tìm kiếm BM25 riêng) cho **Logo** (55+ phong cách, nền trắng), **CIP Mockups** (50+ ấn phẩm nhận diện), **Icon SVG** (15 phong cách), **Social Photos** (dựng HTML/CSS rồi chụp bằng Playwright/Puppeteer).
3. **`design-system`:** Sở hữu kiến trúc **3 tầng token**, đặc tả trạng thái component và hệ sinh slide ngữ cảnh theo mô hình cảm xúc Duarte Sparkline + Chart.js.
4. **`ui-styling`:** Lớp hiện thực giao diện kết hợp **shadcn/ui** (Radix UI + TypeScript copy-paste) và **Tailwind CSS v4** (`@theme`, mobile-first) kèm script `shadcn_add.py` và `tailwind_config_gen.py`.
5. **`brand`:** Quản trị giọng thương hiệu, bảng màu và đồng bộ `docs/brand-guidelines.md` → `assets/design-tokens.json` & `.css` (tự phát hiện xung đột biến CSS `:root`/`@theme`).
6. **`banner-design`:** Quy trình 5 bước thiết kế banner quảng cáo/social/hero (22 phong cách): vùng an toàn trung tâm 70–80%, tối đa 1 CTA (góc dưới phải, ≥44px), tối đa 2 font, tỷ lệ tương phản ≥4.5:1, chữ quảng cáo <20% diện tích, và **tách ảnh nền AI không chữ khỏi lớp chữ HTML/CSS** để chỉnh sửa không bị vỡ font.
7. **`slides`:** Bộ định tuyến mỏng cho `/slides create` gọi sang các file hướng dẫn bố cục, công thức copywriting và chiến lược slide.

### Cơ chế vận hành bên trong động cơ BM25 (0 thư viện ngoài)
Toàn bộ công cụ tra cứu chạy bằng **Python 3 thuần** trên tập dữ liệu CSV cục bộ gồm **12 miền tri thức** (`styles.csv` 80 phong cách, `colors.csv` 194 bảng màu có cặp semantic `Primary`/`On Primary`/`Destructive`/`Ring`, `products.csv` 194 hồ sơ sản phẩm, `typography.csv` 74 cặp font, `ux-guidelines.csv` 141 luật, `icons.csv` 105 icon, `motion.csv` 20 preset GSAP, `charts.csv` 25 loại biểu đồ...) và **23 stack công nghệ** (`react`, `nextjs`, `vue`, `svelte`, `astro`, `swiftui`, `flutter`, `shadcn`, `threejs`, `pyside6-qss`...).

- **Tại sao dùng BM25 (`k1=1.5, b=0.75`) thay vì để LLM tự nhớ?**
  - Bộ chuẩn hóa tự xử lý đồng nghĩa đa ngôn ngữ (Anh, Trung, Nhật, Ả Rập), giữ lại các từ ngắn quan trọng (`ui`, `ux`, `ai`, `3d`, `css`).
  - Có **ngưỡng sàn điểm số & độ phủ từ khóa**: nếu không có kết quả đạt ngưỡng, hệ thống **từ chối trả lời (abstention)** và gợi ý từ khóa gần nhất bằng `difflib`, cấm AI tự bịa phong cách.
- **Pipeline `--design-system` chạy 5 bước:**
  1. Phân loại sản phẩm qua `products.csv`.
  2. Tra bảng `ui-reasoning.csv` và chạy `Decision_Rules` để ra mẫu bố cục, thứ tự ưu tiên phong cách, sắc thái màu/chữ và danh sách Anti-Patterns.
  3. Áp **3 núm chỉnh (1–10):** `--variance` (tối giản 1–3, cân bằng 4–7, brutalism/bento 8–10), `--motion` (gắn sẵn snippet GSAP tương ứng), `--density` (chỉnh thang `--space-*`; nếu `--density >= 7` hoặc gặp từ khóa `admin`/`erp`/`back-office` sẽ tự chuyển sang **App Shell** và loại bỏ hiệu ứng kính mờ).
  4. Giải quyết chế độ sáng/tối (`light`/`dark`) *trước* khi chốt bảng màu để không bị lỗi "style tối mà xuất nền trắng", xử lý ngôn ngữ CJK/RTL.
  5. Xuất dạng ASCII, Markdown, JSON, bản xem trước `preview.html`, token chuẩn **W3C DTCG** (`$value`/`$type`), và lưu bền vững theo mô hình **Master + Overrides** (`design-system/<slug>/MASTER.md` + `pages/<page>.md`).

### Kiến trúc Token 3 tầng (`design-system`)
```text
Tầng 1: Primitive Tokens (Giá trị thô, ít đổi)
   --color-blue-600: #2563EB   |   --space-4: 1rem
         ▼
Tầng 2: Semantic Tokens (Đặt theo vai trò — đổi khi chuyển Dark Mode / Theme)
   --color-primary: var(--color-blue-600)   |   .dark { --color-background: var(--color-gray-900); }
         ▼
Tầng 3: Component Tokens (Gắn vào từng thành phần giao diện)
   --button-bg: var(--color-primary)   |   --card-padding: var(--space-4)
```
Script `validate-tokens.cjs` sẽ quét thư mục `src/` để bắt lỗi gắn cứng mã màu hex, còn `slide-token-validator.py` ép slide dùng 100% biến `var(...)`.

### Thứ tự ưu tiên bất biến (1 → 10)
Khi làm UI với `ui-ux-pro-max`, agent bắt buộc kiểm tra theo thứ tự ưu tiên từ cao xuống thấp: **Accessibility (Critical) → Touch & Interaction (Critical) → Performance (High) → Style Selection → Layout & Responsive → Typography & Color → Animation → Forms → Navigation → Charts**, và tự phát hiện tech stack từ file cấu hình dự án thay vì đoán mò.

---

## 2. Diagram Design — Hệ thống Vẽ 54 Loại Sơ Đồ Có Kiểm Định Hình Học Pixel

- **Nguồn:** [cathrynlavery/diagram-design](https://github.com/cathrynlavery/diagram-design)

### Nỗi đau nó giải quyết
Sơ đồ do AI tự xuất SVG hoặc Mermaid thường bị chữ đè lên viền hộp, mũi tên chéo cắt ngang mặt chữ, hai đường nối trùng khít lên nhau hoặc dùng màu mặc định lạc quẻ với thương hiệu dự án.

Diagram Design xử lý toàn bộ vấn đề này bằng **5 bước có cổng kiểm soát cứng**:

```mermaid
flowchart LR
    S0["Bước 0: Cổng Style Guide\nĐang dùng màu mặc định?\n→ Dừng hỏi brand token trước"] --> S1["Bước 1: Chọn Mẫu & Loại\n9 Semantic Patterns\n→ 54 Visual Types\n→ Xác nhận trước khi vẽ"]
    S1 --> S2["Bước 2: Xuất HTML/SVG tự chứa\nLưới 4px · 0 bóng đổ\nThứ tự vẽ: nền → vùng → mũi tên → nhãn → hộp"]
    S2 --> C1["Kiểm định 1: self_check.py\nAccessible SVG · 0 URL lạ\nĐo rộng chữ không tràn hộp"]
    C1 --> C2["Kiểm định 2: verify_geometry.py\n6 luật đường nối vuông góc\nBáo tọa độ pixel cần dịch chuyển"]
    C2 --> C3["Kiểm định 3: Render-and-Look\nXuất PNG bằng Playwright\nTự soi bằng mắt (tối đa 2 lần sửa)"]
```

### Những cơ chế làm nên chất lượng xuất bản của Diagram Design
1. **Cổng thương hiệu (Bước 0):** Tự kiểm tra file `.diagram-design` và `style-guide.md`. Nếu vẫn đang là bảng màu mặc định (`#f5f5f5` / `#2d3142` / `#bf4520`), bắt buộc **dừng lại hỏi người dùng** cách tùy biến (URL, skill, token dán vào, profile đã lưu, hoặc đồng ý dùng mặc định) — không bao giờ âm thầm giao sơ đồ lạc tông.
2. **Ngân sách độ phức tạp chống rối mắt:** Trước khi vẽ phải tự hỏi *"bảng hoặc đoạn văn có truyền đạt tốt hơn không?"*. Nếu cần vẽ, nhắm mật độ **4/10**: tối đa **9 node**, **12 mũi tên**, **2 điểm nhấn màu accent**, **2 ghi chú callout**; căn tuyệt đối trên **lưới 4px**, **0 bóng đổ** (chỉ viền 1px). Phân tầng 2 lớp: chọn **9 Semantic Patterns** (vd: *nút cổ chai hàng đợi*, *hai luồng đánh giá chính sách*, *lớp phòng thủ bù trừ*) trước rồi mới chọn hình thức trong **54 Visual Types**.
3. **Import từ `.drawio`, Mermaid, `.excalidraw`, PlantUML — "Vẽ lại, không chuyển đổi cơ học":** Chạy script `*_extract.py` trích ra bản tóm tắt cấu trúc (node, cạnh, vùng chứa, hub), **vứt bỏ toàn bộ tọa độ và màu sắc xấu của file gốc**, đặt 4 núm cấu hình (`Format`, `Size` theo 10 khổ như `slide-16x9`/`print-a4-landscape`, `Detail`: `faithful` ≤24 / `balanced` ≤12 / `simplified` ≤7, `Audience`: `engineer|mixed|executive`), vẽ lại từ đầu theo thẩm mỹ xuất bản và nộp kèm **Fidelity Ledger** liệt kê những gì đã gộp hoặc lược bỏ.
4. **Hợp đồng SVG chuẩn truy cập (Accessible SVG):** Một file `.html` tự chứa duy nhất có `role="img"`, `aria-labelledby`, `<title>` đứng đầu `<svg>`, cuộn ngang `overflow-x: auto` khớp `viewBox`, và nếu có animation phải tự hạ về khung tĩnh hoàn chỉnh khi tắt JS hoặc bật `prefers-reduced-motion: reduce`.
5. **Bộ đôi kiểm định hình học tự động (điểm ăn tiền nhất):**
   - `self_check.py` (0 thư viện ngoài): chặn URL ngoài (trừ Google Fonts), chặn thuộc tính thực thi nguy hiểm, tự ước lượng bề rộng chuỗi chữ (`0.60em` sans / `0.62em` mono / `1.0em` ký tự rộng) để phát hiện chữ tràn hộp.
   - `verify_geometry.py`: kiểm toán deterministically **6 luật đường nối**: *(1)* chỉ góc vuông orthogonal (đường chéo = lỗi); *(2)* nhãn mũi tên ≤14 ký tự IN HOA nằm trên mặt nạ đục có khe hở 6–10px; *(3)* không trùng/chồng đường kẻ (cách nhau ≥12px); *(4)* nhiều đầu nối vào cùng 1 cạnh chia đều theo công thức $L \cdot k / (N + 1)$ và cách góc bo ≥8px; *(5)* đường nối không đi xuyên sau hộp không phải điểm đầu/cuối; *(6)* mặt nạ nhãn không bị node vẽ sau che mất. Khi có lỗi, script xuất **chỉ dẫn sửa chính xác từng pixel** kèm tên hộp (vd: *`'API' và 'Cache' chồng nhau 12×64px — dịch 'Cache' sang phải 36px tới x=284`*).

---
[← 03 — Ponytail, Graphify & Humanizer](03-code-toi-gian-do-thi-va-viet-lach.md) · [Trang chủ](../README.md) · [Tiếp theo: 05 — Cua & Smart OJT FPT Pack →](05-may-ao-cua-va-smart-ojt-pack.md)
