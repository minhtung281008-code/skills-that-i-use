# Diagram Design

> **Một câu hiểu ngay:** Hệ thống vẽ **54 loại sơ đồ chuyên nghiệp** (Kiến trúc, Sequence, ER, Sankey, Gantt, Wardley Map, Swimlane...) xuất ra HTML/SVG/PNG tự chứa, có thể **import từ Mermaid/Draw.io/Excalidraw/PlantUML để vẽ lại đẹp từ đầu** và chạy **bộ kiểm định hình học pixel tự động** chống đè chữ, chéo mũi tên.

| Thông tin | Chi tiết |
| :--- | :--- |
| **Nguồn gốc** | [cathrynlavery/diagram-design](https://github.com/cathrynlavery/diagram-design) (54 file `type-*.md` + 11 script Python) |
| **Giải quyết nỗi đau gì** | Sơ đồ AI tự xuất SVG hay Mermaid thường xấu, chữ tràn khỏi hộp, mũi tên cắt ngang mặt chữ, hai đường nối trùng lên nhau hoặc lạc tông màu thương hiệu. |
| **Cơ chế lõi** | **Cổng thương hiệu (Bước 0)** → **9 Semantic Patterns → 54 Visual Types** → **Ngân sách độ phức tạp (≤9 node)** → **3 lớp kiểm định (`self_check.py` + `verify_geometry.py` + Render-and-Look)**. |
| **Khi nào dùng** | Cần sơ đồ chất lượng xuất bản cho tài liệu kỹ thuật, slide thuyết trình, báo cáo kiến trúc, hoặc cần "lột xác" một file `.drawio`/Mermaid sẵn có. |

---

## Pipeline 5 bước có 3 lớp kiểm định cứng

```mermaid
flowchart LR
    S0["Bước 0: Cổng Style Guide\nĐang dùng màu mặc định?\n→ Dừng hỏi brand token"] --> S1["Bước 1: Chọn cấu trúc\n9 Semantic Patterns\n→ 54 Visual Types\n→ Xác nhận trước khi vẽ"]
    S1 --> S2["Bước 2: Xuất HTML/SVG tự chứa\nLưới 4px · 0 bóng đổ\nAccessible SVG Contract"]
    S2 --> C1["Gate 1: self_check.py\nChặn URL lạ · Đo rộng chữ\nkhông tràn viền hộp"]
    C1 --> C2["Gate 2: verify_geometry.py\n6 luật đường nối vuông góc\nBáo pixel cần dịch chuyển"]
    C2 --> C3["Gate 3: Render-and-Look\nPlaywright chụp PNG\nSoi bằng mắt (≤2 lần sửa)"]
```

---

## Những cơ chế kỹ thuật tạo nên chất lượng xuất bản

### 1. Cổng Style Guide & Kỷ luật ngân sách độ phức tạp
- **Không âm thầm dùng màu mặc định:** Nếu dự án chưa có `.diagram-design` và `style-guide.md` vẫn giữ bộ màu gốc (`#f5f5f5` / `#2d3142` / `#bf4520`), agent **dừng lại hỏi** bạn muốn lấy màu thương hiệu từ đâu trước khi vẽ.
- **Ngân sách chống rối mắt:** Trước khi vẽ luôn kiểm tra xem một bảng hay đoạn văn có rõ hơn không. Mật độ mục tiêu **4/10**: tối đa **9 node**, **12 mũi tên**, **2 điểm nhấn màu accent**, **2 callout**, căn trên **lưới 4px**, **0 bóng đổ** (chỉ viền 1px).
- **Chọn ý nghĩa trước hình thức:** Chọn 1 trong **9 Semantic Patterns** (vd: *nút cổ chai hàng đợi*, *lớp phòng thủ bù trừ*, *bản đồ vòng đời*) rồi mới chọn ngữ pháp bố cục trong **54 Visual Types**.

### 2. Import `.drawio`, Mermaid, `.excalidraw`, PlantUML — "Vẽ lại, không chuyển đổi cơ học"
- Chạy script `*_extract.py` trích bản tóm tắt cấu trúc (nodes, edges, containers, hubs), **vứt bỏ toàn bộ tọa độ và màu sắc xấu của file gốc**.
- Chốt 4 núm cấu hình: `Format` (`html|svg|png|html+png`), `Size` (10 khổ từ `doc-inline` đến `slide-16x9`, `print-a4-landscape`), `Detail` (`faithful` ≤24 node chia vùng / `balanced` ≤12 / `simplified` ≤7), `Audience` (`engineer|mixed|executive`).
- Vẽ lại từ đầu theo thẩm mỹ xuất bản và xuất kèm **Fidelity Ledger** liệt kê rõ mọi node đã gộp hoặc lược bỏ.

### 3. Bộ đôi kiểm định tự động (`self_check.py` & `verify_geometry.py`)
- **`self_check.py` (0 thư viện ngoài):** Kiểm tra chuẩn Accessible SVG (`role="img"`, `<title>` đứng đầu `<svg>`, tự hạ về khung tĩnh khi tắt JS/`prefers-reduced-motion`), chặn URL ngoài nguy hiểm, và ước lượng bề rộng chữ (`0.60em` sans / `0.62em` mono / `1.0em` ký tự rộng) để phát hiện chữ tràn hộp.
- **`verify_geometry.py` (6 luật đường nối bắt buộc):**
  1. Chỉ cho phép góc vuông orthogonal (đường chéo = lỗi).
  2. Nhãn mũi tên (≤14 ký tự IN HOA) đặt trên mặt nạ màu nền với khe hở 6–10px.
  3. Không trùng/chồng đường nối (cách nhau ≥12px).
  4. Nhiều mũi tên cắm vào cùng 1 cạnh phải chia đều theo $L \cdot k / (N + 1)$ và cách góc bo ≥8px.
  5. Không đi xuyên sau một hộp không phải điểm đầu/cuối.
  6. Mặt nạ nhãn không bị hộp vẽ sau che mất.
  - Khi vi phạm, script báo **lệnh sửa chính xác từng pixel** theo tên hộp (vd: *`'API' và 'Cache' chồng nhau 12×64px — dịch 'Cache' sang phải 36px tới x=284`*).

---

## Ví dụ thực tế: Biến sơ đồ Mermaid chằng chịt thành hình cho slide 16:9
1. Đưa file `arch.mmd` → `mermaid_extract.py` rút ra 18 node, đề xuất gộp thành 9 node theo chế độ `balanced` cho `slide-16x9`, xác nhận với bạn trước khi vẽ.
2. Agent vẽ file HTML/SVG tự chứa, chạy `verify_geometry.py` sửa sạch 2 chỗ đường nối sát nhau, chạy `export_png.py` chụp bằng Playwright kiểm tra bằng mắt rồi giao cả bản `.html` lẫn `.png` độ nét cao.

## Cài đặt & Bắt đầu nhanh

- **Đa nền tảng (Antigravity, Cursor, Codex, Copilot, Gemini CLI, Windsurf...):**
  ```bash
  npx skills add cathrynlavery/diagram-design
  ```
- **Claude Code:**
  ```text
  /plugin marketplace add cathrynlavery/diagram-design
  /plugin install diagram-design@diagram-design
  ```
- **Lưu ý xuất PNG:** `self_check.py` và `verify_geometry.py` chạy bằng Python thuần; nếu cần xuất `.png` độ nét cao qua `export_png.py`, cài thêm Playwright Chromium.

---
[← UI/UX Pro Max](ui-ux-pro-max.md) · [Danh sách Skill](../README.md) · [Xem tiếp: Cua Ecosystem →](cua.md)
