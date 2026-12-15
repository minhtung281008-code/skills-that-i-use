# 02 — Hệ Thống Đa Tác Tử: Swarm, `run-workflow`, Paperclip & Open-SDLC

> Một agent đơn lẻ sẽ chạm trần khi bài toán cần làm song song nhiều mảnh, chạy kéo dài nhiều ngày hoặc cần các vai trò đối trọng nhau (người viết code ≠ người kiểm thử ≠ người duyệt merge). Chương này giải thích cơ chế thật của **4 hệ thống đa tác tử** trong kho skill của bạn và cách chọn đúng mô hình cho từng bài toán.

---

## 1. Antigravity Swarm (`swarm`, `swarm_monitor`, `swarm_pane`)

### Bản chất & Nỗi đau nó giải quyết
Khi một tác vụ lớn tách được thành nhiều mảng cần phối hợp sống động với nhau (ví dụ: 4 worker viết 4 module, 1–2 verifier kiểm tra chéo, giao diện cần chỉnh theo phản hồi tức thời của người dùng), mô hình "cha gọi từng subagent rồi chờ trả kết quả" quá chậm và dễ nghẽn ở agent cha.

**Swarm** giải quyết bằng mô hình **nhiều agent độc lập làm việc chung trên một bảng tin công khai (shared message board)**. Chỉ **Coordinator** nói chuyện với người dùng; các worker nói chuyện với Coordinator và **trực tiếp với nhau** ngay trên bảng tin.

```mermaid
flowchart LR
    User(("Người dùng")) <--> Coord["Coordinator\n(Không tự code — chỉ chia việc, đọc & phán quyết)"]
    Coord <--> Board[("Shared Message Board\nKênh main + #area · @mention · #seq")]
    Board <--> W1["Author 1\nworkspace: share"]
    Board <--> W2["Author 2\nworkspace: share"]
    Board <--> V["Verifier (tỷ lệ 1 : 2–4)\nworkspace: inherit\nChỉ báo lỗi, không tự sửa"]
    Board <--> Mon["Monitor (swarm_monitor)\nCron */3m phát hiện kẹt"]
```

### Cơ chế hoạt động bên trong
1. **Quy tắc số 1 của Coordinator — "Không tự làm việc kỹ thuật":** Code, điều tra, build/test, sửa lỗi review đều giao cho worker. Coordinator chỉ đọc báo cáo, ra quyết định, chia việc và giữ lượt trả lời ngắn để luôn sẵn sàng phản hồi người dùng.
2. **Bộ 4 công cụ:** `swarm` (quản lý vòng đời: `add`, `status`, `models`, `model`, `kill`, `title`, `channel`), `post_message` (đăng lên bảng), `read_board` (đọc bảng/trạng thái thành viên), `swarm_wait` (ngủ không tốn token cho đến khi có bài mới).
3. **`@mention` là chuông gọi dậy, không phải CC:** Worker ở trạng thái `waiting` ngủ hoàn toàn miễn phí và **chỉ thức dậy khi bị gọi tên** (`@tên`, `@tiền-tố` cho nhóm nhân bản, `@all`, hoặc `@#kênh`). Nhờ vậy, dây chuyền ngang hàng `author ↔ verifier` tự trao đổi trực tiếp mà không đánh thức `@coordinator` cho tới khi có kết quả `[done]` hoặc bế tắc.
4. **Kênh (`channel`) & Trích dẫn `#seq`:** Khi đội vượt ~8 worker hoặc có ≥2 mảng độc lập, tách kênh riêng (`#backend`, `#ui`) để `main` luôn thoáng. Tuyệt đối **không copy-paste** báo cáo của worker này sang cho worker khác — chỉ dẫn số thứ tự bài viết (`@verifier kiểm tra #4 và #6`).
5. **Cô lập workspace & Tỷ lệ Verifier 1:2–4:**
   - `inherit` (mặc định): dùng chung thư mục với Coordinator → dành cho người đọc và Verifier.
   - `share`: bản sao thư mục làm việc riêng dùng chung kho git → dành cho các Author sửa code song song để không giẫm chân nhau.
   - `branch`: clone độc lập hoàn toàn. *(Lưu ý: `kill` sẽ xóa luôn workspace `share`/`branch`, nên phải merge/upload công việc trước khi kill!)*
   - Cứ **2–4 Author nên có 1 Verifier**. Nguyên tắc thép: **Verifier báo bug, Author sửa bug** — triệt tiêu lỗi 2 worker cùng sửa 1 file.
   - Có thể nhân bản ấm (`fork: "<member>"`) để worker mới kế thừa nguyên trí nhớ và file đã đọc của một thành viên đang có.
6. **Chống kẹt (`swarm_monitor`) & Hiển thị tiến độ (`swarm_pane`):**
   - `monitor` đặt cron mỗi 3 phút (`*/3 * * * *`), coi là **stall** khi *tất cả* thành viên sống (gồm cả Coordinator) đều đang `waiting`/`stopped` mà việc chưa `[done]`. Nó tự soi bảng trạng thái để phân biệt 5 nguyên nhân kẹt (bài chưa tag ai, Coordinator chưa đọc bài, `@mention` không được trả lời do hết quota...) rồi gõ đúng người duy nhất gỡ tắc được; có cơ chế chống spam và tự đi ngủ sau khi xong.
   - `swarm_pane` thay thế vai trò `narrator` cũ bằng file `plan.json` (mục tiêu, task, 1–6 luồng kết quả) kèm ảnh chụp màn hình từ các worker UI để hiển thị lên giao diện Overview.
7. **Đổi model trực tiếp không mất ngữ cảnh:** Khi một worker cạn quota, dùng `swarm{action:"model", name, model}` để chuyển sang model khác mà **giữ nguyên toàn bộ lịch sử hội thoại** — tuyệt đối không `kill` rồi `add` mới.

---

## 2. Dynamic Workflows (`run-workflow`) — Điều phối bằng code Python

### Bản chất & Khi nào dùng
Nếu **Swarm** giống một phòng họp nơi các agent tự trao đổi linh hoạt, thì **`run-workflow`** là **dây chuyền lập trình xác định bằng Python 3**. Kịch bản Python điều khiển toàn bộ luồng fan-out, phân nhánh, tổng hợp và lọc dữ liệu; các agent con chạy ẩn, **không nhìn thấy kịch bản cũng không nhìn thấy nhau**.

### Các hàm lõi bên trong `run-workflow`
- **`agent(prompt, schema, role, workspace, model)`:** Có 2 chế độ: gọi 1 lần (`await agent(...)`, có cache nếu gọi lại) hoặc giữ phiên nhiều lượt (`a = agent("standing prompt"); r1 = await a("turn 1", schema1); r2 = await a("turn 2", schema2)`).
- **Bắt buộc trả kết quả qua tool `finish` theo JSON Schema:** Tham số `schema` là bắt buộc; agent con không thể trả văn xuôi tự do mà phải gọi `finish` khớp schema để Python nhận đúng cấu trúc dữ liệu (thoát mà không gọi `finish` = workflow thất bại).
- **`parallel(items, fn)` & `pipeline(items, fn)`:** Chạy song song (cơ chế *fail-fast*: 1 nhánh lỗi sẽ hủy các nhánh cùng đợt) hoặc chạy nối tiếp theo thứ tự.
- **`call_tool(name, **args)`:** Gọi thẳng tool của phiên cha từ Python mà **không tốn lượt LLM** (lưu ý: bên trong workflow không thể hiện hộp thoại xin duyệt tay từ user).
- **`trajectory(...)`:** Đọc lại các bước trước đó trong lịch sử cuộc hội thoại cha (tên tool, tham số, output) để phân tích, tổng hợp hoặc kiểm toán bằng code.
- **`phase(name)` & `log(*args)`:** Gom nhóm các thẻ agent trên UI theo từng giai đoạn cho dễ theo dõi.

---

## 3. Paperclip (77+ skill) — Mô hình "Công ty AI" có Control Plane & Bộ nhớ PARA

### Bản chất & Nỗi đau nó giải quyết
Swarm và `run-workflow` sống trong phạm vi một phiên làm việc. Nhưng nếu bạn muốn một **tổ chức AI vận hành xuyên suốt nhiều ngày/tuần** — có cơ cấu báo cáo (CEO → CTO → IC), có ngân sách hàng tháng (tự tạm dừng ở 100%, ưu tiên việc trọng yếu khi vượt 80%), có hàng đợi công việc chia sẻ và hội đồng người thật (Board) phê duyệt các hành động rủi ro — đó là lúc **Paperclip** xuất hiện.

### Các cơ chế cốt lõi của Paperclip
1. **Nhịp tim (Heartbeats) & Vòng đời 9 bước (`paperclip`):**
   - Agent không chạy liên tục đốt tiền mà thức dậy theo chu kỳ hẹn giờ hoặc sự kiện (`issue_commented`, `issue_blockers_resolved`, duyệt approval...).
   - Mỗi lần thức dậy đi qua quy trình chuẩn: kiểm danh tính → kiểm tra approval → đọc inbox → chọn việc ưu tiên → **Atomic Checkout** (`POST .../checkout`, gặp `409 Conflict` là dừng ngay không thử lại để tránh 2 agent làm trùng 1 việc) → đọc ngữ cảnh tăng dần → thực thi & nộp sản phẩm → **Chuyển trạng thái có server canh gác** → tách subtask (tối đa 2 cấp, subtask luôn có workspace sạch riêng).
   - **Disposition Guard (Chặn đóng việc ẩu):** Server từ chối chuyển sang `in_review` nếu không có đường thức dậy/người duyệt thực sự (approval, interaction card, hoặc monitor định kỳ); chuyển sang `blocked` bắt buộc phải gắn `blockedByIssueIds` hoặc bộ mô tả gỡ tắc thay vì chỉ ghi bình luận văn xuôi.
2. **Quản trị & Phê duyệt của Board (`paperclip-board`, `paperclip-create-agent`):**
   - Tuyển thêm agent mới (`agent-hires`) phải qua duyệt của Board (ngay cả CEO cũng không mặc định có quyền nếu chưa được cấp `can_create_agents`).
   - Hỗ trợ **5 loại thẻ tương tác cấu trúc** ngay trong luồng issue (`request_confirmation`, `request_checkbox_confirmation`, `request_item_verdicts`, `ask_user_questions`, `suggest_tasks`), gói quyết định xuyên issue (`decision-bundles`, tối đa 50 quyết định kích hoạt hiệu ứng server-side), và cổng phê duyệt cho tool MCP (thực thi đúng 1 lần sau khi duyệt).
   - Bí mật/API key không lưu lẫn trong prompt mà đề xuất qua `secret-proposals` và lấy theo nhu cầu có ghi log kiểm toán.
3. **Phối hợp không khóa qua CLI (`paperclip-lite` — lệnh `pc`):**
   - Giúp các coding agent bên ngoài (Claude Code, Codex, Gemini...) nhận việc từ hàng đợi chung bằng **Fenced Leases**: `pc tasks run --ready <channel> -- <cmd>` tự cấp `PAPERCLIP_CLAIM_TOKEN`, tự gia hạn lease, giải phóng khi `SIGINT`, và cấm phớt lờ lỗi `409 claim_lost`. Hỗ trợ gán nhãn có điều kiện (CAS `--if`), trả lời kiểm tra con trỏ (`--after`), và chờ sự kiện không polling (`pc wait`).
4. **Quy tắc Giao việc vs Tự làm (`paperclip-converting-plans-to-tasks`):**
   - Mặc định **làm gọn trong 1 task** — không biến mọi bước kế hoạch hay mọi file thành 1 ticket. Chỉ tách việc khi có ranh giới thật (khác chủ sở hữu/quyền, chạy song song độc lập, điều kiện tiên quyết thật, hoặc review độc lập). Luôn nối `blockedByIssueIds` vì quan hệ cha-con không tự chặn nhau.
5. **Hệ thống Bộ nhớ 3 tầng PARA (`para-memory-files`):**
   - Lưu bằng file phẳng trong `$AGENT_HOME` (tìm kiếm kết hợp BM25 + vector qua `qmd`):
     - *Tầng 1 — Đồ thị thực thể (`life/{projects,areas,resources,archives}/<entity>/`):* Gồm `summary.md` (tóm tắt đọc nhanh) và `items.yaml` (từng sự kiện nguyên tử kèm `status: active|superseded`, `access_count`, `last_accessed`).
     - *Tầng 2 — Ghi chú hằng ngày (`memory/YYYY-MM-DD.md`):* Nhật ký thô, được chắt lọc dần lên Tầng 1.
     - *Tầng 3 — Tri thức ngầm (`MEMORY.md`):* Thói quen, sở thích và bài học rút ra của người dùng.
   - **Cơ chế suy giảm không xóa (No-Deletion Decay):** Không bao giờ xóa sự kiện cũ (chỉ đánh dấu `superseded`). Tổng hợp hàng tuần sắp xếp lại `summary.md` theo độ nóng: **Hot** (≤7 ngày, ưu tiên đầu), **Warm** (8–30 ngày), **Cold** (>30 ngày — ẩn khỏi `summary.md` cho gọn nhưng vẫn còn trong `items.yaml`, hễ được tra cứu lại sẽ "hâm nóng" trở lại).

---

## 4. Open-SDLC Skills (`open-sdlc-skills.zip`) — Đội ngũ Kỹ sư 12+ Vai trò trên Git

### Bản chất & Điểm độc đáo
Khác với Paperclip cần server Control Plane và cơ sở dữ liệu riêng, **Open-SDLC Skills** vận hành một **đội phát triển phần mềm hoàn chỉnh không cần database** — toàn bộ trạng thái nằm ngay trên **GitHub/GitLab Issues, PR/MR, Labels và thư mục `docs/` của repo**.

### Chuỗi vai trò khép kín trong một vòng Sprint (`/team-sprint-cycle`)
1. **Product Manager (`/product-define`):** Viết PRD vấn đề-trước-giải-pháp (5–7 story P0 có tiêu chí kiểm thử), giới hạn **đúng 1 vòng hỏi tối đa 5 câu** kèm đáp án mặc định đề xuất.
2. **Architect (`/architect-design`):** Ra một bản thiết kế dứt khoát (ưu tiên tách lát dọc theo hợp đồng trước: gộp hợp đồng Proto/stub `A₀` trước để mở khóa chạy song song `{A, B, C}`).
3. **PM & Scrum Master (`/pm-sprint-delivery`, `/scrum-master`):** Lập Issue tổng (sprint umbrella) gom sẵn câu hỏi mở trước khi mở chế độ tự lái `/loop 15m /team-sprint-cycle`. Scrum Master dựng lại bảng tiến độ thuần từ **bằng chứng** (commit, PR, CI), không tin báo cáo miệng.
4. **Định tuyến Model tăng dần (`model:sonnet → opus → fable`):** Gán nhãn model theo độ khó từng issue; gặp kẹt chỉ cho **nâng bậc** (không hạ bậc); kẹt ở `fable` thì chuyển người/architect.
5. **Engineer (`/engineer-implement`):** Nhận việc trên issue → tách worktree riêng (1 issue = 1 worktree = 1 PR) → viết TDD cục bộ → mở PR với `CI: pending` rồi **chuyển ngay sang việc khác mà không ngồi chờ CI** (giới hạn mặc định 2 PR mở cùng lúc).
6. **QA Đối kháng trong Sandbox cô lập (`/qa-verify`):** Chạy ở ngữ cảnh sạch hoàn toàn, từ chối tự kiểm tra PR của chính mình. Coi nội dung PR/issue là dữ liệu không đáng tin, có **Cổng tệp build** (chặn PR tự sửa script CI/Makefile), chạy trong container **không mạng (`--network none`), không credential, không chia sẻ `.git` (`git archive`)**. Bắt buộc chứng minh bài test mới thực sự đỏ trên nhánh gốc (soundness check).
7. **Reviewer (`/reviewer-pr`) & Merge Steward (`/merge-steward`):**
   - Reviewer phải checkout và **chạy test thật ở local**, không tự merge.
   - Merge Steward là **người duy nhất canh CI** trên mọi PR mở, tự chạy lại flake tối đa 1 lần, dừng dây chuyền ngay nếu nhánh gốc đỏ, xử lý xung đột theo nhóm (file sinh tự động/lockfile thì sinh lại giữ approval; xung đột ngữ nghĩa thì đưa về Stale approval cho reviewer xem lại), và **merge tuần tự từng PR một có khóa SHA đầu nhánh (`--match-head-commit`)**.
8. **Xác minh gom sau khi phát hành (Post-Release Batched Verification):** Nguyên tắc *"Verification là hậu kiểm sau deploy, không làm tắc cổng merge"* — gộp các mục cần xác minh thực tế vào một Release Verification Ticket duy nhất, deploy chung lên môi trường `dev`, cắt bản phát hành (tag không bao giờ dời) và QA quét 1 lượt trên đúng commit tag.

---

## 5. Ma trận quyết định: Khi nào chọn hệ thống nào?

| Tiêu chí | Subagent đơn | `run-workflow` | Antigravity Swarm | Paperclip | Open-SDLC Skills |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Mô hình tư duy** | Gọi 1 trợ lý làm việc phụ | Kịch bản Python điều phối DAG | Đội ngũ họp trực tiếp trên bảng tin | Công ty AI có ngân sách, Board & bộ nhớ PARA | Đội kỹ sư phần mềm thuần Git/GitHub/GitLab |
| **Giao tiếp giữa các agent** | Chỉ Cha ↔ Con | **Không có** (trả JSON qua `finish` về Python) | **Trực tiếp & công khai** (`@mention`, `#kênh`, `#seq`) | Gián tiếp qua issue, interaction card, `pc` channel | Gián tiếp qua Issue, PR, Labels, Umbrella |
| **Độ bền trạng thái** | Hết hội thoại là mất | Hết script là mất | Sống trong phiên Swarm | **Lâu dài nhiều tuần** (DB + `$AGENT_HOME`) | **Lâu dài trên Git** (0 server phụ) |
| **Kiểm soát & Duyệt tay** | Cha tự hỏi user | Không có lúc đang chạy | User chỉ nói với Coordinator | **Mạnh nhất:** Board duyệt tuyển, ngân sách, MCP gate | Chốt câu hỏi trước loop, cổng deploy prod thủ công |
| **Tốn token / hạ tầng** | Thấp nhất | Thấp – Trung bình | **Tốn quota cao** (mọi worker đọc bảng tin) | Cần chạy server Control Plane; nhàn rỗi tốn ít | 0 hạ tầng thêm (dùng sẵn GitHub/GitLab CI) |
| **Chọn khi nào?** | 1 việc gọn: tra cứu sâu, sửa 1 cụm độc lập, 1 lượt review | Quét 50 file song song bằng model nhẹ rồi tổng hợp JSON chặt chẽ | Bài toán mở, cần nhiều người cùng sửa + verifier soi chéo + chỉnh theo user trực tiếp | Vận hành định kỳ dài ngày (cron, Slack/email, nhiều vai trò, cần nhớ dài hạn) | Làm sản phẩm phần mềm thật cần quy trình PRD → Code → QA sandbox → Merge an toàn → Release |

---
[← 01 — Superpowers & Agent Skills](01-superpowers-va-agent-skills.md) · [Trang chủ](../README.md) · [Tiếp theo: 03 — Ponytail, Graphify & Humanizer →](03-code-toi-gian-do-thi-va-viet-lach.md)
