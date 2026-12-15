# Antigravity Swarm (`swarm`, `swarm_monitor`, `swarm_pane`)

> **Một câu hiểu ngay:** Chạy nhiều AI agent song song trong cùng một phiên làm việc, giao tiếp trực tiếp với nhau qua một **bảng tin chung (`@mention`, kênh `#area`, mã bài `#seq`)** có người kiểm chứng chéo và robot canh chống kẹt.

| Thông tin | Chi tiết |
| :--- | :--- |
| **Gồm các skill** | `swarm` (Coordinator), `swarm_monitor` (canh chống kẹt), `swarm_pane` (hiển thị Overview & ảnh chụp tiến độ) |
| **Giải quyết nỗi đau gì** | Một agent làm tuần tự quá chậm với bài toán lớn; còn gọi subagent đơn lẻ thì các worker không tự trao đổi ngang hàng hay kiểm chứng chéo lẫn nhau được. |
| **Cơ chế lõi** | Bảng tin công khai + `@mention` gọi dậy (ngủ 0 tốn token) + cô lập workspace `share`/`branch` + tỷ lệ Verifier 1:2–4 + đổi model sống không mất lịch sử. |
| **Khi nào dùng** | Bài toán lớn tách được nhiều phần chạy song song **và** cần trao đổi trực tiếp, kiểm thử chéo hoặc điều chỉnh sống theo phản hồi người dùng. |
| **Khi nào KHÔNG dùng** | Việc nhỏ gọn 1–2 file (tốn quota cao vì mọi worker đang chạy đều đọc bảng tin), hoặc cần chạy lặp theo DAG lập trình cứng (dùng [`run-workflow`](run-workflow.md)). |

---

## Kiến trúc vận hành của một Swarm

```mermaid
flowchart LR
    User(("Người dùng")) <--> Coord["Coordinator\n(CHỈ điều phối, KHÔNG tự code)"]
    Coord <--> Board[("Shared Message Board\nKênh main + #area · @mention · #seq")]
    Board <--> A1["Author 1\nworkspace: share"]
    Board <--> A2["Author 2\nworkspace: share"]
    Board <--> V["Verifier (1 cho mỗi 2–4 Author)\nworkspace: inherit\nChỉ báo bug cho @author"]
    Board <--> Mon["Monitor (swarm_monitor)\nCron */3m phát hiện toàn đội bị kẹt"]
```

---

## 7 Cơ chế cốt lõi tạo nên sức mạnh của Swarm

### 1. Quy tắc thép của Coordinator: "Không tự làm việc kỹ thuật"
Chỉ **Coordinator** nói chuyện với người dùng. Mọi việc kỹ thuật — viết code, điều tra, build/test, sửa lỗi review, upload — đều giao cho worker. Nếu Coordinator lao vào tự code thì cả đội không ai giám sát sẽ tự dừng, đồng thời người dùng phải chờ lượt dài. Coordinator chỉ đọc kết quả, phán quyết, giao việc và kết thúc lượt thật ngắn.

### 2. Bộ 4 công cụ điều khiển
- **`swarm`:** Quản lý vòng đời đội (`add`, `status`, `models`, `model`, `kill`, `title`, `channel`).
- **`post_message`:** Đăng thông điệp/giao việc lên bảng tin (chọn kênh `main` hoặc `#area`).
- **`read_board`:** Đọc bài đăng mới (`since`) hoặc xem bảng trạng thái từng thành viên (`status: true`).
- **`swarm_wait`:** Đưa Coordinator vào trạng thái ngủ **không tốn token** cho đến khi có bài mới.

### 3. `@mention` là chuông gọi dậy — không phải CC
Worker ở trạng thái `waiting` **ngủ miễn phí** và chỉ thức dậy khi bị gọi tên (`@parser`, `@all`, `@#backend`, hoặc `@prefix` cho nhóm nhân bản `worker-1..k`). Nhờ đó, dây chuyền ngang hàng `author ↔ verifier` tự báo lỗi và sửa qua lại mà không làm phiền `@coordinator` cho đến khi xong `[done]` hoặc gặp bế tắc.

### 4. Bản giao việc (`brief`) công khai, Kênh (`channel`) & Trích dẫn `#seq`
- Worker mới tinh không hề thấy lịch sử chat của bạn → `brief` phải tự đủ 100% (sở hữu file nào, cấm đụng file nào, tiêu chuẩn `[done]` là gì).
- Khi đội đông (>~8 người) hoặc có ≥2 mảng độc lập, tạo kênh riêng (`#ui`, `#api`) để `main` luôn sạch cho quyết định chung.
- **Trích dẫn `#seq`:** Tuyệt đối không copy-paste báo cáo của worker A sang cho worker B — chỉ ghi `@verifier kiểm tra #4 và #6`.

### 5. Chọn chế độ Workspace & Tỷ lệ Verifier 1 : 2–4
| Chế độ Workspace | Cách hoạt động | Dùng cho ai? |
| :--- | :--- | :--- |
| `inherit` *(mặc định)* | Dùng chung thư mục làm việc của Coordinator | Reader, Researcher, Verifier |
| `share` | Bản sao working copy riêng dùng chung kho git | Các Author sửa code song song (tránh đè file nhau) |
| `branch` | Clone độc lập hoàn toàn | Tác vụ cần tách biệt tối đa |

- **Lưu ý sống còn:** Lệnh `kill` **xóa vĩnh viễn** worker và xóa luôn workspace `share`/`branch` của nó — phải merge/cherry-pick/upload công việc trước khi kill.
- **Tỷ lệ Verifier 1 : 2–4:** Cứ 2–4 Author nên có 1 Verifier đọc diff, chạy test và kiểm thử UX. Nguyên tắc: **Verifier báo bug cho `@author`, Author tự sửa** — không bao giờ để 2 người cùng sửa 1 file.
- **Nhân bản ấm (`fork: "<member>"`):** Cho worker mới kế thừa nguyên trí nhớ và file đã đọc của một thành viên đang có khi cần tách hướng điều tra.

### 6. Tự phát hiện kẹt (`swarm_monitor`) & Giao diện Overview (`swarm_pane`)
- **`monitor` (`swarm_monitor`):** Đặt lịch nền 3 phút/lần (`*/3 * * * *`). Định nghĩa **stall**: *mọi thành viên sống (gồm cả Coordinator) đều đang `waiting`/`stopped` mà việc chưa `[done]`*. Nó tự soi bảng trạng thái để chẩn đoán 5 nguyên nhân (bài quên `@mention`, Coordinator chưa đọc bài, worker bị gọi mà không dậy do hết quota...) rồi gõ đúng 1 người gỡ tắc được, có cooldown chống spam và tự tắt cron đi ngủ khi xong.
- **`swarm_pane`:** Coordinator cập nhật file `plan.json` (`goal`, `tasks`, 1–6 `threads`) và dặn worker UI đăng `Screenshot: <đường-dẫn> | <mô-tả ≤10 từ>` để giao diện Overview hiển thị tiến độ trực quan theo dòng thời gian.

### 7. Đổi model trực tiếp không mất trí nhớ (`swarm{action:"model"}`)
Mặc định để trống `model` khi `add` để worker dùng cùng model với Coordinator. Khi một worker chạm trần quota (kiểm tra bằng `swarm{action:"models"}`), dùng `swarm{action:"model", name, model}` để đổi sang model khác mà **giữ nguyên toàn bộ lịch sử hội thoại** — tuyệt đối không `kill` rồi tạo mới.

---

## Ví dụ thực tế: Gõ `/swarm` để viết lại bộ Parser + giao diện xem kết quả
1. Coordinator đặt tên swarm, mở 2 Author (`parser` và `ui-viewer` với `workspace: "share"`), 1 `verifier` (`workspace: "inherit"`) và 1 `monitor`.
2. `parser` và `ui-viewer` làm song song mà không đụng file nhau. `parser` xong trước → đăng `[done]` tag `@verifier`.
3. `verifier` chạy test, phát hiện 1 ca biên lỗi → tag thẳng `@parser` kèm log lỗi; `parser` sửa xong báo lại; `verifier` xác nhận xanh rồi mới tag `@coordinator [done]`.
4. Coordinator tích hợp nhánh từ 2 workspace `share` về nhánh chính, chạy kiểm tra cuối rồi mới `kill` dọn dẹp.

## Cài đặt & Bắt đầu nhanh

- **Không cần cài thêm:** `swarm`, `swarm_monitor` và `swarm_pane` được **tích hợp sẵn (Built-in)** trong Antigravity.
- **Cách kích hoạt:** Chỉ cần gõ `/swarm <mô tả nhiệm vụ lớn>` trong khung chat — Coordinator sẽ tự chia phần việc, mở worker, gắn `monitor` và trả link mở bảng tin (Overview Board).
- **Mẹo kiểm soát quota:** Chỉ bật `/swarm` khi bài toán tách được ≥3 nhánh độc lập rõ ràng; khi 1 worker hết quota, yêu cầu Coordinator đổi model sống (`swarm{action:"model"}`) thay vì `kill`.

---
[← Agent Skills](agent-skills.md) · [Danh sách Skill](../README.md) · [Xem tiếp: Dynamic Workflows (`run-workflow`) →](run-workflow.md) · [So sánh 5 mô hình Đa tác tử →](../guides/combining-skills.md)
