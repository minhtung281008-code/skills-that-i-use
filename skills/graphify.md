# Graphify

> **Một câu hiểu ngay:** Biến bất kỳ codebase, tài liệu Markdown/PDF, ảnh sơ đồ hay video nào thành một **đồ thị tri thức lâu dài (`graphify-out/graph.json`)** — giúp AI trả lời câu hỏi kiến trúc, dò chuỗi gọi hàm và phát hiện nút trung tâm (**God Nodes**) trong vài chục token thay vì `grep` mò mẫm.

| Thông tin | Chi tiết |
| :--- | :--- |
| **Nguồn gốc** | [Graphify-Labs/graphify](https://github.com/Graphify-Labs/graphify) |
| **Giải quyết nỗi đau gì** | Trên repo lớn hoặc dự án nhiều tài liệu/ảnh/code trộn lẫn, `grep` truyền thống đốt rất nhiều token mà vẫn bỏ sót mối liên hệ gián tiếp xuyên module và giữa tài liệu thiết kế với code thật. |
| **Luật vàng (Fast Path)** | **Luôn kiểm tra `graphify-out/graph.json` trước khi tìm kiếm file thô.** Nếu đồ thị đã tồn tại, bỏ qua bước dựng và truy vấn thẳng đồ thị. |
| **Khi nào dùng** | Khám phá codebase lớn/lạ, cần hỏi nhiều câu kiến trúc, tìm cầu nối giữa docs/papers/ảnh và code, dò chuỗi phụ thuộc, phát hiện vòng lặp hoặc điểm nghẽn trung tâm. |
| **Khi nào KHÔNG dùng** | Chưa có đồ thị sẵn và bạn chỉ cần 1 tra cứu đơn lẻ (*"hàm X định nghĩa ở đâu?"*) — lúc đó `grep`/`Read` nhanh hơn và miễn phí. |

---

## Pipeline dựng đồ thị bên trong Graphify

```mermaid
flowchart LR
    In["Code · Docs · Papers\nẢnh · Video (Whisper)"] --> Det["Detect & Large-Corpus Guard\n(>500 file / >2M từ → hỏi khoanh vùng)"]
    Det --> A["Luồng A: AST (Miễn phí, 0 LLM)\nParse imports, class, hàm, calls\n15+ ngôn ngữ"]
    Det --> B["Luồng B: Semantic & Vision (Có cache)\nChunk ≤25 file & ≤6000 dòng\nEXTRACTED · INFERRED · AMBIGUOUS"]
    A --> M["Merge & Shrink-Guard\nƯu tiên AST · Chặn ghi đè nhỏ đi"]
    B --> M
    M --> L["Phân cụm Leiden (seed=42)\nGod Nodes · Surprising Connections · Cohesion"]
    L --> Out["graph.json · GRAPH_REPORT.md\ngraph.html · Obsidian · Neo4j · MCP"]
```

---

## 5 Cơ chế kỹ thuật làm nên sức mạnh của Graphify

1. **Tách đôi AST miễn phí và Semantic có cache theo phiên bản prompt:**
   - **Luồng A (AST):** Quét hơn 15 ngôn ngữ (Python, JS/TS, Go, Rust, Java, Kotlin, C/C++, C#, Swift, Ruby, PHP...) hoàn toàn xác định, **0 tốn LLM**. Với repo thuần code, Graphify bỏ qua hoàn toàn Luồng B.
   - **Luồng B (Semantic & Vision):** Chỉ chạy song song khi có tài liệu, paper, ảnh hoặc video (video/audio được chuyển thành văn bản qua Whisper trước). Dùng cache khóa theo phiên bản của `extraction-spec.md`; với ảnh không chỉ OCR chữ mà hiểu cả cấu trúc sơ đồ.
2. **Thang độ tin cậy 3 bậc + Cổng kiểm chứng độ phủ (Step B3.5):**
   - Mọi cạnh đều phải gắn nhãn rõ độ tin cậy: `EXTRACTED` (`1.0`), `INFERRED` (thang rời rạc `{0.55, 0.65, 0.75, 0.85, 0.95}`), hoặc `AMBIGUOUS` (`0.1–0.3`).
   - Sau khi trích xuất, Graphify đối chiếu số dòng subagent khai đã đọc với số dòng thật của từng file: file đọc dở được gắn `partial: True` để lần `--update` sau chạy tiếp, còn các thực thể đoán mò từ file chưa đọc bị **tự động vứt bỏ**.
3. **Phân cụm cộng đồng Leiden ổn định & Lọc God Nodes thật:**
   - Chuẩn hóa thứ tự cạnh trước khi phân cụm (`seed=42`) để kết quả không bị biến thiên ngẫu nhiên, giảm trọng số cạnh `AMBIGUOUS` và có **Shrink-Guard** (từ chối ghi đè `graph.json` bằng đồ thị ít node hơn trừ khi truyền `--force`).
   - Khi tính **God Nodes** (các nút bậc cao nhất), Graphify lọc sạch các hub giả (từ khóa JSON nhiễu như `name`/`id`/`dependencies`, hàm thư viện chuẩn) để chỉ nổi lên **những trừu tượng kiến trúc thực sự gánh hệ thống**, kèm **Surprising Connections** (cầu nối xuyên cộng đồng bất ngờ).
4. **Truy vấn chống bịa từ vựng + Phát hiện Bypass (`graphify query`):**
   - Trước khi tìm, xuất toàn bộ từ vựng thật của đồ thị ra `.vocab.txt` để LLM chọn tối đa 12 từ khóa **chỉ nằm trong vốn từ đó** → duyệt BFS (mở rộng ngữ cảnh, độ sâu 3) hoặc DFS (`--dfs`, lần chuỗi gọi, độ sâu 6) trong ngân sách 2.000 token.
   - **Bypass Check:** Khi hỏi về một hub trung tâm, tự `grep` các hằng số/logic lõi của hub ở những file *không có cạnh nối tới nó* để bắt ra các đoạn code tự viết lại ngầm (bypass).
5. **Bộ nhớ làm việc tự học (`save-result` & `reflect`):** Lưu các câu hỏi + kết quả hữu ích/ngõ cụt/đã sửa để lần `--update` nạp ngược lại vào đồ thị và tự cập nhật `graphify-out/reflections/LESSONS.md`.

---

## Bảng bộ lệnh thực chiến đầy đủ

| Nhóm lệnh | Lệnh cụ thể | Dùng để làm gì? |
| :--- | :--- | :--- |
| **Dựng & Cập nhật** | `graphify <path>` / `graphify --update` | Dựng mới hoặc cập nhật tăng dần đồ thị (chỉ quét lại file đổi nhờ `manifest.json`). |
| **Xuất & Tích hợp** | `--obsidian`, `--wiki`, `--svg`, `--graphml`, `--neo4j`, `--mcp`, `--watch` | Xuất vault Obsidian, Wiki, biểu đồ SVG, cơ sở dữ liệu đồ thị Neo4j/FalkorDB, chạy MCP server hoặc theo dõi file trực tiếp. |
| **Tra cứu chính xác (vài chục token)** | `graphify def NAME`<br>`graphify callers NAME [--depth 3]`<br>`graphify callees NAME`<br>`graphify chain FROM TO`<br>`graphify importers FILE`<br>`graphify tests NAME`<br>`graphify outline FILE` | Tìm định nghĩa, toàn bộ nơi gọi (tự đối chiếu chéo với `rg`), hàm bị gọi, chuỗi đường đi giữa 2 hàm, file import, bài test liên quan hoặc khung cấu trúc 1 file kèm chính xác `file:line`. |
| **Hỏi đáp & Giải thích** | `graphify query "<câu hỏi>" [--dfs]`<br>`/graphify path "A" "B"`<br>`/graphify explain "Node"` | Truy vấn đồ thị con theo BFS/DFS trong ngân sách token; tìm đường đi ngắn nhất giữa 2 khái niệm kèm độ tin cậy từng bước; giải thích đầy đủ 1 node cùng hàng xóm của nó. |
| **Tự học** | `graphify save-result ...`<br>`graphify reflect --if-stale` | Ghi nhận câu trả lời/ngõ cụt vào đồ thị và rút ra `LESSONS.md`. |

---

## Ví dụ thực tế: Nhận bàn giao một dự án 300 file lạ hoắc
1. Chạy `graphify .` → Graphify phân tích AST + docs song song, xuất `graphify-out/graph.html` (xem trực quan trên trình duyệt) và `GRAPH_REPORT.md` nổi bật top **God Nodes** và **Surprising Connections**.
2. Thay vì đọc hàng chục file, bạn hỏi: *"`OrderService` nối với `NotificationWorker` qua đâu?"* → `/graphify path "OrderService" "NotificationWorker"` trả ra chính xác từng bước nhảy kèm nhãn `EXTRACTED` và `file:line`.
3. Trước khi sửa hàm tính phí `calculateFee`, chạy `graphify callers calculateFee --depth 3` để biết mọi nhánh bị ảnh hưởng trong tích tắc.

## Cài đặt & Bắt đầu nhanh

Yêu cầu **Python 3.11.5–3.14** và `uv` (hoặc `pipx`):

```bash
# 1. Cài CLI Graphify (chú ý 2 chữ 'y': graphifyy)
uv tool install graphifyy      # hoặc: pipx install graphifyy

# 2. Cài skill vào AI assistant bạn đang dùng
graphify install                     # Claude Code (mặc định)
graphify cursor install              # Cursor
graphify install --platform codex    # Codex (gọi bằng $graphify)
```

- **Trên Antigravity:** Copy thư mục `graphify/` (`SKILL.md` + `references/`) vào `~/.gemini/config/skills/graphify/` sau khi cài CLI `graphifyy`.
- **Chạy lần đầu:** Vào thư mục repo và gõ `graphify .` → mở `graphify-out/graph.html` để xem bản đồ trực quan hoặc hỏi thẳng AI về kiến trúc repo.

---
[← Open-SDLC](open-sdlc.md) · [Danh sách Skill](../README.md) · [Xem tiếp: Ponytail →](ponytail.md)
