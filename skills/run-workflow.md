# Dynamic Workflows (`run-workflow`)

> **Một câu hiểu ngay:** Viết một đoạn script Python 3 để điều phối hàng chục lời gọi AI agent song song hoặc theo chuỗi nhiều tầng, **ép mọi agent trả về JSON đúng schema** và tổng hợp kết quả hoàn toàn bằng code xác định.

| Thông tin | Chi tiết |
| :--- | :--- |
| **Thuộc hệ** | Antigravity Built-in Skill (`run-workflow`) |
| **Giải quyết nỗi đau gì** | Khi cần rà soát 40 file, chạy pipeline 3 bước (lọc → phân tích → chấm điểm) hoặc tổng hợp dữ liệu lớn, điều phối bằng lời tự nhiên rất dễ sót file, sai định dạng và tốn token đọc văn xuôi. |
| **Cơ chế lõi** | Script Python bất đồng bộ (`await`) + các hàm nguyên thủy `agent()`, `parallel()`, `pipeline()`, `phase()`, `call_tool()`, `trajectory()` + bắt buộc kết thúc bằng tool `finish` kiểm tra JSON Schema. |
| **Khi nào dùng** | Quét song song nhiều file/module/góc độ review, dựng pipeline đa tầng có kiểm tra chéo, hoặc đào lại lịch sử hội thoại bằng `trajectory()`. |
| **Khi nào KHÔNG dùng** | Chỉ có 1 việc phụ đơn lẻ (dùng subagent thường) hoặc cần các agent tự thảo luận linh hoạt với nhau (dùng [Swarm](swarm.md)). |

---

## Mô hình hoạt động: Orchestration-as-Code

```mermaid
flowchart LR
    Py["Script Python\n(chạy trên phiên cha)"] -->|parallel / pipeline| A1["Agent ẩn #1\n(model: flash)"]
    Py -->|parallel / pipeline| A2["Agent ẩn #2\n(model: flash)"]
    Py -->|call_tool — 0 lượt LLM| T["Tool trực tiếp\n(read_file / run_command)"]
    A1 -->|finish(JSON Schema)| Py
    A2 -->|finish(JSON Schema)| Py
    T --> Py
    Py -->|Tổng hợp / lọc bằng Python| Out["Kết quả có cấu trúc\ntrả về hội thoại chính"]
```

Điểm khác biệt cốt lõi so với Swarm: các agent con là các phiên chạy ẩn **không nhìn thấy script và không nhìn thấy nhau** — toàn bộ logic rẽ nhánh, lọc, ghép và thứ tự nằm hoàn toàn trong code Python.

---

## 6 Hàm nguyên thủy bên trong `run-workflow`

| Hàm | Cơ chế hoạt động chi tiết |
| :--- | :--- |
| **`agent(prompt, schema, role, workspace, model)`** | Định nghĩa lười (chưa chạy cho tới khi `await`). Có **2 chế độ**: *(1) Dùng 1 lần* (`await agent(...)`, gọi lại trả kết quả cache); *(2) Nhiều lượt có trạng thái* (`a = agent("prompt nền"); r1 = await a("lượt 1", schema1); r2 = await a("lượt 2", schema2); del a`). Cho phép chọn tier model rẻ/mạnh (`flash_lite`, `flash`, `pro`) và workspace (`inherit`, `branch`, `share` — lưu ý workspace tạm sẽ bị xóa khi agent thoát nên phải commit/trả patch trước). |
| **Tool `finish` bắt buộc khớp JSON Schema** | Tham số `schema` là **bắt buộc**. Agent con không được trả văn xuôi tự do mà phải gọi `finish` với JSON hợp lệ để Python deserialize trực tiếp thành `dict`. Thoát mà không gọi `finish` = workflow thất bại. |
| **`parallel(items, fn)`** | Bung song song trên danh sách `items` và trả kết quả đúng thứ tự ban đầu. Chạy theo chế độ **fail-fast**: 1 nhánh lỗi sẽ lập tức hủy các nhánh anh em. |
| **`pipeline(items, fn)`** | Chạy tuần tự từng phần tử trong `items` khi bước sau phụ thuộc bước trước. |
| **`call_tool(name, **args)`** | Gọi thẳng công cụ của phiên cha từ Python mà **không tốn lượt suy luận LLM** (lưu ý: workflow chạy nền không thể bật hộp thoại xin người dùng bấm duyệt, nên các tool đòi duyệt tương tác sẽ bị từ chối với `ToolError.denied == True`). |
| **`trajectory(...)`** | Đọc lại các bước đã diễn ra trong cuộc hội thoại cha *trước lúc* gọi `run_workflow` (lọc theo `last`, `types`, `tools`, `min_index`, `max_index`) — cực mạnh cho các workflow kiểm toán hoặc tổng kết phiên làm việc. |
| **`phase(name)` & `log(*args)`** | Gom nhóm thẻ agent hiển thị trên UI theo từng pha cho dễ theo dõi. |

---

## Ví dụ thực tế: Quét lỗ hổng bảo mật trên 30 file API bằng `flash`, rồi tổng hợp báo cáo
```python
with phase("Quét từng file song song"):
    findings = await parallel(api_files, lambda f: agent(
        prompt=f"Kiểm tra lỗi SQL injection và thiếu auth trong {f}",
        schema={"type": "object", "properties": {"file": {"type": "string"}, "issues": {"type": "array"}}},
        role="Security Scanner",
        model="flash",
    ))

# Lọc hoàn toàn bằng Python — chỉ đẩy các file thực sự có lỗi sang model Pro phân tích sâu
risky = [r for r in findings if r["issues"]]
print(f"Phát hiện {len(risky)} file cần xử lý.")
```

## Cài đặt & Bắt đầu nhanh

- **Không cần cài thêm:** `run-workflow` là **Built-in Skill** đi kèm tool `run_workflow` trong Antigravity.
- **Cách kích hoạt:** Yêu cầu agent *"Viết và chạy workflow Python quét song song tất cả file trong `src/` bằng model `flash`, rồi tổng hợp kết quả theo JSON"* — agent sẽ tự nạp `run-workflow`, soạn script với `parallel`/`pipeline`/`agent` và trả về kết quả đã lọc.

---
[← Antigravity Swarm](swarm.md) · [Danh sách Skill](../README.md) · [Xem tiếp: Paperclip →](paperclip.md) · [So sánh 5 mô hình Đa tác tử →](../guides/combining-skills.md)
