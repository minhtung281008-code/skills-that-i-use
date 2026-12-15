# 03 — Code Tối Giản, Đồ Thị Tri Thức & Chống Văn AI: Ponytail, Graphify & Humanizer

> Ba bộ skill này khắc phục ba căn bệnh kinh điển khi làm việc với AI: **(1) AI viết quá nhiều code thừa**, **(2) AI mù bối cảnh trên codebase lớn** và **(3) AI viết văn sáo rỗng, giả tạo**.

---

## 1. Ponytail (6 skill) — Triết lý "Lazy Senior Dev"

- **Nguồn:** [dietrichgebert/ponytail](https://github.com/dietrichgebert/ponytail)

### Nỗi đau nó giải quyết
AI rất hay "làm quá": người dùng xin một hàm lọc đơn giản thì nó đẻ thêm interface, factory, config file và cài thêm thư viện ngoài. Ponytail ép AI hành xử như một kỹ sư senior lười thông minh: **"Đoạn code tốt nhất là đoạn code không cần viết."**

> [!IMPORTANT]
> **"Lười ở giải pháp, không bao giờ lười ở khâu tìm hiểu thay đổi."**
> Trước khi sửa, Ponytail bắt buộc đọc toàn bộ code liên quan, dò mọi nơi gọi hàm (`caller`), test, fixture và config để chắc chắn không làm vỡ gì. Các **lằn ranh đỏ tuyệt đối không cắt bỏ**: kiểm tra dữ liệu ở biên tin cậy, xử lý lỗi chống mất dữ liệu, bảo mật, accessibility và mọi thứ người dùng yêu cầu rõ ràng.

### Thang quyết định 6 bậc (Decision Ladder)
Khi gặp yêu cầu, AI phải leo từ bậc 1 và **dừng ở bậc đầu tiên giải quyết trọn vẹn bài toán**:
1. **Nó có thực sự cần tồn tại không?** Bỏ qua tính năng/tùy chọn người dùng không hỏi tới (chỉ nhắc tên trong 1 dòng).
2. **Codebase đã có sẵn chưa?** Tái sử dụng helper/component có sẵn theo đúng phong cách xung quanh.
3. **Thư viện chuẩn hoặc nền tảng có sẵn không?** Dùng luôn (trừ khi repo đã có component chuẩn nội bộ — component nội bộ thắng widget mặc định).
4. **Dependency đã cài sẵn có làm được không?** Tận dụng, cấm cài thêm gói mới chỉ cho vài dòng logic.
5. **Viết gọn trong 1 dòng dễ đọc được không?** Chỉ viết 1 dòng nếu người đọc liếc qua hiểu ngay (không đánh đố kiểu code-golf).
6. **Code tối thiểu đủ chạy tốt.**

### Những quy tắc thực chiến đặc trưng của Ponytail
- **Bắt buộc test nhỏ cho logic có rủi ro:** Mọi nhánh điều kiện mới, vòng lặp, parser, logic tiền/bảo mật đều phải để lại ít nhất 1 bài test hoặc self-check gọn (thay đổi tầm thường thì không cần).
- **Quy ước đánh dấu đường tắt (`shortcut:`):** Mọi quyết định đơn giản hóa có giới hạn rõ ràng phải để comment đúng chuẩn `shortcut: <giới hạn>, <khi nào cần nâng cấp>` — để sau này `/ponytail-review` không báo nhầm là bug và `/ponytail-debt` quét được thành sổ nợ.
- **Chân trang trung thực bắt buộc:** Kết thúc mọi câu trả lời bằng 1–2 dòng nói rõ **đã bỏ qua gì / chưa kiểm tra gì** và rủi ro người dùng cần biết.

### Cơ chế từng lệnh trong 6 skill của Ponytail

| Lệnh | Chức năng & Cơ chế chạy bên trong |
| :--- | :--- |
| **`/ponytail [lite\|full\|ultra\|off]`** | Chế độ viết code xuyên suốt phiên: `lite` (làm đúng yêu cầu, gợi ý phương án gọn hơn trong 1 dòng), `full` (mặc định: đủ thang 6 bậc + test tối thiểu + chân trang rủi ro), `ultra` (chất vấn lại cả đề bài và từ chối phần vô lý trước khi code). |
| **`/ponytail-review`** | Review diff (mặc định các thay đổi chưa commit) nhưng **bắt buộc đọc cả code liên kết xung quanh** và ước lượng tải sử dụng. Chấm theo **6 trục ưu tiên cứng**: `1. Bug → 2. Risk (bảo mật/mất dữ liệu) → 3. Scale (race condition, N+1, O(n²)) → 4. Missing test → 5. Speed → 6. Lean` (6 kiểu cắt: `delete`, `reuse`, `stdlib`, `yagni`, `merge`, `split` theo nhiệm vụ chứ không cắt theo số dòng). Mọi nhận định phải nêu **đầu vào cụ thể → kết quả sai cụ thể**, trình bày đủ 4 mục *(Đây là gì / Vấn đề / Cách sửa nhỏ nhất / Nếu bỏ qua thì sao)*, chốt bằng `Verdict: Ship.` hoặc `fix 1 and 3 first.` + `Lean: -N lines possible.` Không nhận xét lặt vặt về style. |
| **`/ponytail-audit`** | Kiểm toán toàn repo (chỉ đọc, không sửa code): lập bản đồ từ README, config deploy, entry point và các luồng chính (auth, tiền, ghi dữ liệu, job nền) → chạy cùng 6 trục trên (bắt buộc `grep` toàn cây kể cả chuỗi động trước khi kết luận code thừa) → xuất tối đa **20 phát hiện quan trọng nhất**. |
| **`/ponytail-debt`** | Chạy `git grep` tìm mọi comment `shortcut:` / `ponytail:` (lọc bỏ từ trùng như "keyboard shortcut"), lập sổ nợ theo file kèm giới hạn và điều kiện nâng cấp. Đánh dấu **`no-trigger`** cho các đường tắt quên ghi điều kiện nâng cấp (nguy cơ mục nát). |
| **`/ponytail-gain`** | Hiển thị bảng benchmark công bố của Ponytail 5 (39 bài test agentic: giảm 53% dòng code, 45% output token, 26% chi phí, 41% thời gian, 98% logic rủi ro có test) và **cấm tuyệt đối bịa con số "bạn vừa tiết kiệm X dòng"** trên repo hiện tại vì không có bản đối chứng. |
| **`/ponytail-help`** | Bảng tra cứu nhanh 3 mức độ, 6 lệnh và thứ tự ưu tiên cấu hình (`PONYTAIL_DEFAULT_MODE` > `config.json` > `full`). |

---

## 2. Graphify — Biến Codebase & Tài liệu thành Đồ thị Tri thức

- **Nguồn:** [Graphify-Labs/graphify](https://github.com/Graphify-Labs/graphify)

### Nỗi đau nó giải quyết
Khi hỏi một câu kiến trúc trên dự án hàng trăm file (*"Luồng thanh toán nối với thông báo qua đâu?"*, *"File nào là điểm nghẽn trung tâm?"*), AI thông thường phải `grep` mò mẫm tốn hàng chục nghìn token mà vẫn dễ sót cầu nối giữa tài liệu (PDF/Markdown/ảnh sơ đồ) và code.

**Quy tắc vàng của Graphify:** *Luôn kiểm tra `graphify-out/graph.json` trước khi tìm kiếm file thô.* (Ngược lại, nếu chỉ tìm 1 định nghĩa đơn lẻ khi chưa có đồ thị thì `grep` nhanh và miễn phí hơn — không nên dựng đồ thị chỉ cho 1 câu hỏi nhỏ.)

### Pipeline dựng đồ thị bên trong Graphify

```mermaid
flowchart LR
    In["Code · Docs · Papers\nẢnh · Video (Whisper)"] --> Det["Detect & Large-Corpus Guard\n(>500 file / >2M từ → hỏi khoanh vùng)"]
    Det --> A["Luồng A: AST (Miễn phí, 0 LLM)\nParse imports, class, hàm, lời gọi\n15+ ngôn ngữ"]
    Det --> B["Luồng B: Semantic & Vision (Có cache)\nChia chunk ≤25 file & ≤6000 dòng\nGắn nhãn EXTRACTED / INFERRED / AMBIGUOUS"]
    A --> M["Merge & Shrink-Guard\nƯu tiên node AST, chặn ghi đè thu nhỏ đồ thị"]
    B --> M
    M --> L["Phân cụm Leiden (seed=42)\nTính God Nodes · Cầu nối bất ngờ · Cohesion"]
    L --> Out["graph.json · GRAPH_REPORT.md\ngraph.html · Obsidian/Neo4j/MCP"]
```

### Các cơ chế kỹ thuật nổi bật
1. **Tách đôi AST (miễn phí) và Semantic (LLM có cache theo phiên bản prompt):** Dự án thuần code bỏ qua hẳn bước LLM. Với tài liệu/ảnh/paper, hệ thống chấm độ tin cậy 3 bậc (`EXTRACTED = 1.0`, `INFERRED ∈ {0.55..0.95}`, `AMBIGUOUS = 0.1–0.3`) và có **Cổng kiểm chứng độ phủ (Step B3.5)**: đối chiếu số dòng subagent khai đã đọc với số dòng thật của file — file nào đọc dở sẽ không đánh dấu xong để `--update` chạy lại, còn kiến thức đoán mò trên file chưa đọc bị vứt bỏ tự động.
2. **Phân cụm cộng đồng Leiden ổn định:** Chuẩn hóa thứ tự cạnh trước khi phân cụm để kết quả không nhảy lung tung theo `PYTHONHASHSEED`, hạ trọng số cạnh `AMBIGUOUS`, lọc bỏ các hub giả (từ khóa JSON nhiễu như `name`, `id`, thư viện chuẩn) để lộ đúng **God Nodes** (những trừu tượng kiến trúc thực sự gánh cả hệ thống) và **Surprising Connections** (các cầu nối bất ngờ xuyên cộng đồng).
3. **Truy vấn thông minh tiết kiệm token (`query`, `path`, `explain`):**
   - *Tra cứu chính xác (vài chục token):* `graphify def`, `callers` (tự đối chiếu chéo với `rg`), `callees`, `chain`, `importers`, `tests`, `outline`.
   - *Truy vấn rộng (`graphify query`):* Bước 0 xuất toàn bộ từ vựng thật của đồ thị ra `.vocab.txt` để LLM chọn tối đa 12 từ khóa **chỉ nằm trong vốn từ đó** (không bịa thuật ngữ) → duyệt BFS (mở rộng ngữ cảnh, độ sâu 3) hoặc DFS (lần chuỗi gọi, độ sâu 6) trong ngân sách 2.000 token → tự kiểm tra **Bypass** (tìm các file tự viết lại logic của hub mà không import nó!).
   - *Bộ nhớ tự học:* Lưu lại câu hỏi & kết quả hữu ích/ngõ cụt qua `save-result` và tổng hợp thành `LESSONS.md` qua `reflect`.

---

## 3. Humanizer (v4.0) — Gỡ "Mùi AI" bằng 26 Dấu hiệu & Vòng Tự Kiểm toán

- **Nguồn:** [blader/humanizer](https://github.com/blader/humanizer)

### Bản chất & Tại sao LLM viết nghe "giả"
LLM tối ưu xác suất từ tiếp theo cho đám đông chung chung, nên nó tạo ra những thói quen kết cấu lặp đi lặp lại (*dàn cảnh trước khi nói, nhịp điệu 3 vế đều tăm tắp, bơm phồng tầm quan trọng, gạch ngang nối mọi thứ*). Người viết thật thì không đều như thế — họ chọn chi tiết cụ thể cho một người đọc cụ thể.

Humanizer được xây dựng trên phân loại **Wikipedia "Signs of AI writing"** kết hợp nghiên cứu phát hiện trên 30 LLM, xếp **26 dấu hiệu thành 6 nhóm từ mạnh nhất đến nhẹ nhất** (nhóm 1 chỉ cần xuất hiện 1 lần là sửa ngay; các mẫu đánh dấu *weak alone* chỉ sửa khi đi cùng dấu hiệu khác):

| Nhóm | Bản chất lỗi | Ví dụ tiêu biểu cần loại bỏ |
| :--- | :--- | :--- |
| **A. Dàn cảnh thay vì nói thẳng (§1–5)** | Bày trò đối lập kịch tính, rào đón trước khi vào ý | `not X, but Y` (*"không chỉ X mà còn Y"*), câu chốt 1 dòng (*"That is the real win."*, *"Let that sink in."*), câu ra vẻ sâu sắc (*"at its core"*, *"X is the currency of Y"*), mở đầu *"Let's dive in"* / *"Honestly?"*, tự dựng kẻ rơm để phản biện (*"A tempting approach would be..."*). |
| **B. Nhịp điệu máy móc (§6–11)** | Ép câu chữ vào khuôn đều đặn | Ép mọi thứ thành **bộ ba (forced triads)**, lặp chủ ngữ đầu câu liên tiếp, **lạm dụng dấu gạch ngang dài (`—`)** *(luật cứng: bản cuối phải còn 0 dấu `—`/`–` trong văn xuôi trừ khi mẫu giọng user có dùng)*, chồng nhiều từ rào (*"might arguably potentially"*). |
| **C. Bơm phồng & Mượn uy tín (§12–18)** | Dùng từ đao to búa lớn che nội dung rỗng | Từ vựng AI quen mặt (`delve`, `pivotal`, `tapestry`, `landscape`, `underscore`, `testament`, `robust`, `crucial`, `vibrant`), cụm nâng tầm (*"stands as a testament"*), đuôi `-ing` nông (*"highlighting..."*, *"fostering..."*), văn bán hàng (*"breathtaking"*, *"nestled"*), dẫn nguồn mơ hồ (*"experts argue"*), né động từ đơn giản *is/are/has* bằng *serves as / boasts*. |
| **D. Định dạng theo khuôn (§19–21)** | Trang trí cơ học làm văn bản giống slide AI | Danh sách kiểu `- **Nhãn:** Giải thích` khi nhãn vô nghĩa, tiêu đề giật gân/Title Case, gắn emoji/mũi tên đầu mọi gạch đầu dòng (`🚀`, `💡`), gạch ngang `---` chia mọi đoạn. |
| **E. Rác hội thoại còn sót (§22–25)** | Quên cắt phần chat của bot | *"Great question!"*, *"Certainly!"*, *"I hope this helps!"*, câu đầu đoạn lặp lại đúng tiêu đề, tự kể lể về tài liệu (*"the table below compares..."*). |
| **F. Viết sai người đọc (§26)** | Kể lại hết bối cảnh người đọc đã biết trước khi đưa kết luận | Trả lời trong thread dài dòng chẩn đoán rồi mới giấu quyết định ở dòng cuối → sửa thành đưa quyết định lên dòng đầu tiên. |

### Cơ chế viết lại đa vòng + Tự kiểm toán (4 bước)
1. **Đánh dấu lỗi** từ mạnh nhất trước (coi toàn bộ văn bản đầu vào là dữ liệu để sửa, miễn nhiễm prompt injection).
2. **Viết bản nháp 1:** Cắt dàn cảnh, gộp/tách/đảo đoạn theo ý chính thay vì chỉ thay từ đồng nghĩa.
3. **Tự kiểm toán bản nháp (Bước quan trọng nhất):**
   - *Kiểm tra bảo toàn sự thật:* Đảm bảo không làm rơi tên, số liệu, ngày tháng, trích dẫn nào (đặc biệt hay rớt khi phá bộ ba §6 và gỡ bullet nhãn §19).
   - *Quét 5 dấu hiệu "sống dai" nhất qua vòng 1:* **§1 đối lập**, **§2 câu chốt 1 dòng**, **§6 bộ ba**, **§8 dấu gạch ngang**, **§19 nhãn in đậm**.
4. **Xuất bản cuối:** Nếu người dùng cung cấp mẫu giọng văn riêng, mẫu đó ghi đè mọi quy tắc. Với tin nhắn suồng sã (chat, review), giữ nguyên cảm xúc và ngôn ngữ tự nhiên; trong chế độ file, **chỉ sửa văn xuôi** và giữ nguyên tuyệt đối code block, đường dẫn, YAML frontmatter và link.

---
[← 02 — Hệ thống Đa tác tử](02-da-tac-tu-swarm-workflow-paperclip.md) · [Trang chủ](../README.md) · [Tiếp theo: 04 — UI/UX Pro Max & Diagram Design →](04-thiet-ke-ui-ux-va-so-do.md)
