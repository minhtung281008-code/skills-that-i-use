# Playbook 02 — Nhận Bàn Giao & Đọc Hiểu Codebase Lạ Trong 15 Phút

> **Khi nào dùng:** Bạn vừa clone một repo hàng trăm file (hoặc nhận bàn giao dự án cũ ít tài liệu) và cần nắm nhanh kiến trúc lõi, điểm nghẽn, nợ kỹ thuật trước khi dám chạm tay sửa code.
> **Kết quả nhận được:** Bản đồ tri thức trực quan (`graphify-out/graph.html`), báo cáo top rủi ro thật (`/ponytail-audit`), sổ nợ đường tắt (`/ponytail-debt`) và file `AGENTS.md` cô đọng cho mọi phiên làm việc sau.

---

## Sơ đồ dây chuyền thực chiến

```mermaid
flowchart LR
    S1["Bước 1: Dựng bản đồ\ngraphify ."] --> S2["Bước 2: Soi điểm nóng\nGod Nodes · path · callers"]
    S2 --> S3["Bước 3: Quét rủi ro & nợ\n/ponytail-audit\n/ponytail-debt"]
    S3 --> S4["Bước 4: Đóng gói ngữ cảnh\ncontext-engineering\n→ AGENTS.md (≤150 dòng)"]
```

---

## Bước 1 — Dựng đồ thị tri thức thay vì đọc mò từng file
- **Skill:** [Graphify](../skills/graphify.md)
- **Lệnh / Prompt mẫu:**
  ```text
  Hãy kiểm tra xem repo đã có graphify-out/graph.json chưa. Nếu chưa, chạy graphify . để dựng đồ thị tri thức (code + docs), sau đó tóm tắt cho mình:
  1. Top God Nodes (những thành phần gánh kiến trúc chính)
  2. Surprising Connections (các cầu nối bất ngờ xuyên module)
  3. 5 câu hỏi kiến trúc đáng đào sâu nhất từ GRAPH_REPORT.md.
  ```
- **Chuyện gì xảy ra:** Với phần code, Graphify parse AST miễn phí (0 tốn token LLM); với tài liệu/sơ đồ, nó trích xuất ngữ nghĩa có cache và gắn nhãn độ tin cậy. Bạn có luôn `graphify-out/graph.html` để mở xem trên trình duyệt.
- **Checkpoint đạt:** Bạn nhìn thấy bức tranh tổng thể các cụm module chính trong 2–3 phút mà không tốn hàng chục nghìn token đọc từng file.

---

## Bước 2 — Lần theo luồng nghiệp vụ trọng yếu bằng lệnh chính xác
- **Skill:** [Graphify](../skills/graphify.md) (`path`, `callers`, `query --dfs`)
- **Prompt mẫu:**
  ```text
  Dùng đồ thị graphify-out/graph.json (không grep mò toàn repo):
  1. Chạy /graphify path "<EntryPoint>" "<DatabaseOrWorker>" để chỉ cho mình đường đi chính xác từng bước kèm file:line.
  2. Chạy graphify callers <TenHamQuanTrong> --depth 3 để xem mọi nơi bị ảnh hưởng nếu sửa hàm này.
  3. Kiểm tra xem có file nào đang "bypass" (tự viết lại logic của hub trung tâm mà không import nó) hay không.
  ```
- **Checkpoint đạt:** Bạn nắm chắc luồng dữ liệu chính từ đầu vào → xử lý → lưu trữ kèm đúng số dòng `file:line`.

---

## Bước 3 — Kiểm toán rủi ro thật & Quét sổ nợ kỹ thuật
- **Skill:** [Ponytail](../skills/ponytail.md) (`/ponytail-audit` & `/ponytail-debt`)
- **Prompt mẫu:**
  ```text
  Chạy /ponytail-audit trên toàn repo (chỉ đọc, không sửa code) tập trung vào Bug, Risk (bảo mật/mất dữ liệu) và Scale (N+1, race condition).
  Sau đó chạy /ponytail-debt để liệt kê toàn bộ comment shortcut/hack đang thiếu điều kiện nâng cấp.
  ```
- **Chuyện gì xảy ra:** Ponytail không spam góp ý format lặt vặt — nó xuất tối đa 20 phát hiện quan trọng nhất kèm đầu vào gây lỗi cụ thể, cách sửa nhỏ nhất và hậu quả nếu bỏ qua.
- **Checkpoint đạt:** Có danh sách ưu tiên *Must fix* / *Should fix* rõ ràng trước khi lên kế hoạch sửa.

---

## Bước 4 — Cô đọng kiến thức thành `AGENTS.md` cho mọi phiên sau
- **Skill:** `context-engineering` ([Agent Skills](../skills/agent-skills.md)) + `harness-engineering` ([Smart OJT FPT](../skills/smart-ojt-fpt.md))
- **Prompt mẫu:**
  ```text
  Tổng hợp phát hiện từ Graphify và Ponytail thành một file AGENTS.md ngắn gọn (≤150 dòng) ở gốc repo theo context-engineering:
  - Lệnh build / test / lint thật của dự án
  - Bản đồ các module lõi & God Nodes cần chú ý
  - Quy tắc bắt buộc đọc graphify-out/graph.json trước khi tìm file thô
  - Các vùng nhạy cảm / nợ kỹ thuật đã biết không được sửa bừa.
  ```
- **Checkpoint đạt:** Từ phiên sau trở đi, bất kỳ AI agent nào mở repo lên đều hiểu ngay địa hình trong vài giây.

---

## Mẹo tránh lỗi hay gặp
- **Repo quá lớn (>500 file / >2M từ):** Khi Graphify hỏi khoanh vùng, chỉ chọn 1–2 thư mục lõi (vd `src/` và `docs/`) trước, bỏ qua `vendor/`, `dist/`, `node_modules/`.
- **Sau khi sửa code nhiều:** Chạy `graphify --update` để cập nhật tăng dần đồ thị (chỉ quét lại các file thay đổi nhờ `manifest.json`).

---
[← Playbook 01 — Khởi tạo dự án mới](01-khoi-tao-du-an-moi.md) · [Danh sách Playbooks](README.md) · [Tiếp theo: Playbook 03 — Làm đồ án BA & UI →](03-lam-do-an-ba-va-ui.md)
