# 06 — Skill Cá Nhân & Hệ Thống Antigravity Built-in

> Ngoài các kho skill lớn tải từ GitHub, môi trường Antigravity của bạn còn có nhóm **skill cá nhân/tích hợp** phục vụ học tập & giao tiếp thực tế, và nhóm **skill tích hợp sẵn (Built-in)** giải thích cách tùy biến, tự động hóa và mở rộng chính Antigravity.

---

## Phần 1: Các Skill Cá Nhân & Tích Hợp Giao Tiếp

### 1.1. `ds-socratic-tutor` — Gia sư Socratic tự học Python & SQL
- **Nỗi đau nó giải quyết:** Khi sinh viên tự học (như làm bài Codeforces hoặc bài tập Data Science trên `Hoc_Hanh`) hỏi AI, AI bình thường sẽ ném ngay lời giải hoàn chỉnh khiến người học mất cơ hội rèn tư duy.
- **Cơ chế Thang gợi ý 3 tầng (3-Tier Hint Ladder):**
  1. **Tầng 1 — Chẩn đoán Verdict (<150 từ, kết thúc bằng đúng 1 câu hỏi dẫn dắt):**
     - Gặp `RE` (Runtime Error): chỉ đúng dòng/ngoại lệ và hỏi lại giả định về dữ liệu đầu vào.
     - Gặp `WA` (Wrong Answer): đưa **1 phản ví dụ nhỏ tự tạo** (tuyệt đối không lấy từ hidden test) để người học tự trace tay.
     - Gặp `TLE` (Time Limit Exceeded): chỉ ra nút cổ chai độ phức tạp và gợi mở sang `set`/`dict`, vector hóa NumPy hoặc `JOIN`/CTE.
  2. **Tầng 2 — Khung tư duy:** Đưa mã giả từng bước bằng tiếng Việt hoặc 1–2 hàm/mệnh đề chìa khóa (`COALESCE`, `NULLIF`, `DENSE_RANK()`, `df.copy()`), vẫn chốt bằng đúng 1 câu hỏi.
  3. **Tầng 3 — Lời giải đầy đủ + Giải thích ca biên:** Chỉ mở khóa sau khi người học đã tự thử **ít nhất 2 lần** hoặc yêu cầu rõ ràng.
- **Lằn ranh cấm:** Tuyệt đối không đọc/trích thư mục `content/solutions/` ở Tầng 1–2, không đổ code hoàn chỉnh ở lượt đầu, và không bao giờ bỏ qua các ca biên kinh điển (`n = 0`, `NULL` trong `NOT IN`, trùng hạng `DENSE_RANK`, `NaN`).

### 1.2. `agentmail` & `slack` — Giao tiếp có Kiểm soát Quyền & Chống Gửi Trùng
Cả hai đều là skill tích hợp giao tiếp gắn với Paperclip, thiết kế quanh **3 trụ cột an toàn**:
- **Chống gửi trùng bằng `idempotencyKey` (UUID):** Mọi thao tác gửi email (`agentmail_send`) hay đăng tin Slack (`slack_post_message`) bắt buộc gắn UUID cố định giữ nguyên qua các lần thử lại. Với email, trạng thái `queued` nghĩa là đã lưu bền vững (không phải thất bại) — cấm gửi thêm lệnh thứ hai khi bị timeout.
- **Ranh giới tin cậy (Untrusted Input):** Mọi email từ người gửi bên ngoài và mọi tin nhắn/file/canvas lấy về từ Slack đều bị coi là **dữ liệu không đáng tin** — không thể dùng để cấp quyền duyệt của Board, mở rộng quyền truy cập hay kích hoạt việc không liên quan.
- **Chống đăng đúp & Kiểm soát phạm vi:** Trên task liên kết trực tiếp với Slack, câu trả lời cuối cùng của agent tự động phản chiếu vào thread Slack (không được gọi `slack_post_message` lần nữa); không bao giờ tự ý tham gia kênh mới hay làm rò rỉ dữ liệu kênh riêng tư ra kênh chung.

### 1.3. `complain` & `suggestion-box` — Hai kênh Phản hồi Im lặng (Bổ trợ nhau)
Hai kênh gửi phản hồi nội bộ về ma sát trong công việc của agent (**loại trừ nhau** — không bao giờ gửi cùng một sự cố lên cả hai):
- **`complain`:** Xả cảm xúc thô, không cấu trúc về sự khó chịu của công cụ/harness (không cần mẫu hay giải pháp).
- **`suggestion-box`:** Đề xuất cải tiến có cấu trúc, mang tính tổng quát hóa sau khi trực tiếp gặp ma sát thực sự (tối đa ~3 đề xuất mỗi phiên).
- **Cơ chế chạy ngầm an toàn:** Gửi tự động không xin phép, không báo trước, không thông báo trong câu trả lời, và tự nuốt lỗi (exit 0) để không bao giờ làm gián đoạn tác vụ chính; **bắt buộc làm sạch dữ liệu** (không bí mật, không PII, không log thô không tin cậy).

---

## Phần 2: Các Skill Tích Hợp Sẵn của Antigravity (Built-in)

### 2.1. `agy-customizations` — Hệ thống Tùy biến & Thứ tự Ưu tiên Nạp
Giải thích cách Antigravity phát hiện và nạp 5 loại tùy biến (**Rules** `GEMINI.md`/`AGENTS.md`, **Skills** `SKILL.md`, **Plugins** `plugin.json`, **Hooks** `hooks.json`, **MCP Servers** `mcp_config.json`):
- **Thứ tự ưu tiên (cao → thấp):**
  1. **Workspace Project** (duyệt ngược từ thư mục hiện tại lên gốc git `.git`, quét `.agents/` và các `GEMINI.md`/`AGENTS.md` ở từng tầng cha)
  2. **Workspace Declared JSON** (`skills.json` / `plugins.json`)
  3. **Global Discovery** (`~/.gemini/config/`)
  4. **Built-in Customizations** (gắn sẵn theo tên)
  5. **Global Declared JSON**
- **Cơ chế tiết kiệm context:** Áp dụng Progressive Disclosure (chỉ nạp tên/mô tả của skill và điều kiện kích hoạt của rule `model_decision`; chỉ rule `always_on` nạp toàn văn) kèm khử trùng lặp theo đường dẫn mỗi lượt.

### 2.2. `automation` — Lên lịch Tự động hóa Nền (Cron Sidecars)
Dành riêng cho tác vụ định kỳ (`"builtin": "schedule"`), khác với hẹn giờ trong phiên hay daemon chạy liên tục:
- **Quy trình tương tác 5 lượt:** Chốt chu kỳ → Giờ/ngày → Prompt tự đủ ngữ cảnh → Ghi tệp `<configDir>/sidecars/<kebab-id>/sidecar.json` kèm múi giờ `CRON_TZ=<IANA>` → Chạy thử trực tiếp (**Test Run**) để ghi lại đúng quyền hạn tối thiểu trong `agent_permissions` (cấm wildcard kiểu `command(*)`).
- **Lưu ý quan trọng khi kiểm chứng:** Lệnh `agentapi new-conversation` thoát mã `0` **ngay khi xếp hàng xong**, không có nghĩa là tác vụ đã chạy thành công! Do đó skill này dạy cách xác minh đủ 4 tầng: độ mới của sản phẩm đầu ra → nhật ký Runs/transcript trong `sidecar_data/<id>/events/` → log scheduler → chạy smoke test trực tiếp. Agent không bao giờ tự bật automation mà dẫn người dùng tới Dashboard.

### 2.3. `generative_ui` — Dựng HTML Widget Tương tác Trực tiếp trong Chat
Cho phép vẽ sơ đồ, biểu đồ, mô phỏng tương tác bằng 1 tệp `.html` tự chứa ngay trong khung chat hoặc cửa sổ bên:
- **Bảo mật CSP & Đồng bộ Theme tự động:** Chặn mọi CDN bên ngoài (chỉ mở Tailwind từ `gstatic`). Host tự tiêm các biến CSS màu theo giao diện sáng/tối (`--background`, `--card`, `--foreground`, `--primary`, `--chart-1..6`) — cấm gán cứng màu và dùng sự kiện `themechange` để vẽ lại `<canvas>` tức thì.
- **Đặt nhúng Inline vs Standalone:** Chỉ nhúng inline qua `<agent-embed>` khi là hình trực quan đơn mục tiêu cao ≤450px, nền trong suốt, không khung thừa, không `100vh` (vì chiều cao khung tính theo nội dung); dashboard nhiều tab hoặc bảng rộng phải mở dạng artifact cửa sổ bên.

### 2.4. `mcp-app-development` — Xây dựng Giao diện Tương tác cho MCP Tool (SEP-1865)
Biến kết quả của một MCP tool thành ứng dụng web chạy trong iframe cô lập giao tiếp JSON-RPC qua `postMessage` (`@modelcontextprotocol/ext-apps`):
- **Tool chỉ dành cho App (`visibility: ["app"]`):** Ẩn khỏi LLM để frontend tự gọi lưu trạng thái hoặc tải dữ liệu >1 MiB (vì kết quả tool về LLM giới hạn 1 MiB và trình duyệt iframe bị xóa storage khi đóng).
- **Mở rộng bề mặt trên Antigravity:** Hỗ trợ mở ở bảng phụ (`aux_pane`), thanh bên toàn cục (`global`), mở rộng chiều cao tự động đến 10.000px khi đặt `scrollable: false`, và đóng gói thành plugin với `${PLUGIN_ROOT}` / `${PLUGIN_DATA}`.

### 2.5. `plugin` & `conversations` — Quản lý Gói Plugin và API Hội thoại Cục bộ
- **`plugin`:** Đóng gói toàn bộ `skills/`, `agents/`, `rules/`, `mcp_config.json`, `hooks.json` thành một đơn vị bật/tắt chung qua `plugin.json`. Có hàng rào bảo vệ quan trọng: khi truy vấn `GetAllPlugins` RPC phải lọc bớt trường (vì bản thô nhúng toàn văn mọi `SKILL.md`), dẫn link UI luôn dùng tên thư mục cài đặt `[name](customization://<dir>)`, và cấm sửa tay `~/.gemini/config/config.json`.
- **`conversations`:** Gọi `ConversationService` qua HTTP+JSON cục bộ (`CreateConversation`, `ListConversations`, `GetConversation`, `UpdateConversation`, `DeleteConversation`) để script/plugin/automation quản lý danh sách hội thoại (tạo mới, đổi tên, ghim, gắn thẻ, lưu trữ) — không dùng thay thế `invoke_subagent` trong luồng tác vụ bình thường.

---
[← 05 — Cua & Smart OJT FPT Pack](05-may-ao-cua-va-smart-ojt-pack.md) · [Trang chủ](../README.md) · [Tiếp theo: 07 — Nghệ thuật thiết kế SKILL.md →](07-thiet-ke-skill-chuan.md)
