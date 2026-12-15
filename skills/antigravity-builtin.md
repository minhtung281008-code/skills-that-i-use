# Antigravity Built-in & Comms Skills

> **Một câu hiểu ngay:** Nhóm skill nền tảng vận hành chính môi trường Antigravity (tùy biến, tự động hóa cron, HTML widget, MCP App, plugin, API hội thoại) cùng các skill giao tiếp an toàn (`agentmail`, `slack`, `complain`, `suggestion-box`).

| Thông tin | Chi tiết |
| :--- | :--- |
| **Gồm 2 nhóm** | **Antigravity Built-in (6):** `agy-customizations`, `automation`, `generative_ui`, `mcp-app-development`, `plugin`, `conversations`<br>**Giao tiếp & Phản hồi (4):** `agentmail`, `slack`, `complain`, `suggestion-box` |
| **Giải quyết nỗi đau gì** | Giúp bạn hiểu "dưới nắp ca-pô" Antigravity nạp skill/rule theo thứ tự nào, cách lập lịch chạy nền không bị ảo giác `exit 0`, cách nhúng giao diện tương tác trực tiếp trong chat và cách cho agent gửi email/Slack mà không bị gửi trùng hay dính prompt injection. |

---

## Phần 1: 6 Skill Built-in của Antigravity

### 1. `agy-customizations` — Luật khám phá & Thứ tự ưu tiên nạp
Antigravity quản lý 5 loại tùy biến: **Rules** (`GEMINI.md`/`AGENTS.md`), **Skills** (`SKILL.md`), **Plugins** (`plugin.json`), **Hooks** (`hooks.json`), **MCP Servers** (`mcp_config.json`).

```mermaid
flowchart LR
    L1["1. Workspace Project\n.agents/ · GEMINI.md\n(Ưu tiên cao nhất)"] --> L2["2. Workspace JSON\nskills.json · plugins.json"]
    L2 --> L3["3. Global Discovery\n~/.gemini/config/"]
    L3 --> L4["4. Built-in\nTích hợp sẵn"]
    L4 --> L5["5. Global JSON\n(Ưu tiên thấp nhất)"]
```

**Thứ tự ưu tiên (cao nhất → thấp nhất):**
1. **Workspace Project** (quét ngược từ thư mục hiện tại lên gốc `.git`, nạp `.agents/` và `GEMINI.md`/`AGENTS.md` ở mọi thư mục cha).
2. **Workspace Declared JSON** (`skills.json` / `plugins.json`).
3. **Global Discovery** (`~/.gemini/config/`).
4. **Built-in Customizations** (gắn sẵn theo tên).
5. **Global Declared JSON**.

*Tiết kiệm token:* Áp dụng Progressive Disclosure (chỉ nạp tên/mô tả của skill và trigger của rule `model_decision`; chỉ rule `always_on` nạp toàn văn) và khử trùng lặp theo đường dẫn mỗi lượt.

### 2. `automation` — Lên lịch Tự động hóa Nền (Cron Sidecars)
Dành riêng cho tác vụ định kỳ (`"builtin": "schedule"`):
- **Quy trình 5 lượt:** Chốt chu kỳ → Giờ/ngày → Prompt tự đủ ngữ cảnh → Ghi `<configDir>/sidecars/<id>/sidecar.json` có `CRON_TZ=<IANA>` → Chạy thử trực tiếp (**Test Run**) để cấp đúng quyền tối thiểu trong `agent_permissions` (cấm wildcard `command(*)`).
- **Bẫy kỹ thuật quan trọng:** Lệnh `agentapi new-conversation` thoát mã `0` **ngay khi đẩy vào hàng đợi**, chưa chứng minh tác vụ đã hoàn tất! Vì vậy phải kiểm chứng đủ 4 tầng: độ mới của sản phẩm đầu ra → Dashboard Runs & transcript (`sidecar_data/<id>/events/`) → log scheduler → smoke test trực tiếp. Agent không bao giờ tự bật automation mà dẫn bạn tới Dashboard.

### 3. `generative_ui` — Dựng HTML Widget Tương tác ngay trong Chat
- Cho phép tạo tệp `.html` tự chứa (chặn mọi CDN ngoài trừ Tailwind từ `gstatic`). Host tự tiêm biến CSS theo giao diện sáng/tối (`--background`, `--card`, `--primary`, `--chart-1..6`) và phát sự kiện `themechange` để `<canvas>` tự vẽ lại.
- **Inline vs Standalone:** Chỉ nhúng trực tiếp trong khung chat qua `<agent-embed>` khi là hình trực quan đơn mục tiêu cao ≤450px, nền trong suốt, không `100vh`; dashboard nhiều tab hoặc bảng rộng phải mở dạng artifact cửa sổ bên.

### 4. `mcp-app-development` — Giao diện Tương tác cho MCP Tool (SEP-1865)
- Gắn `_meta.ui.resourceUri = "ui://..."` trỏ tới 1 file HTML tự chứa (≤10 MiB) chạy trong iframe cô lập giao tiếp JSON-RPC qua `postMessage` (`@modelcontextprotocol/ext-apps`).
- Dùng `visibility: ["app"]` cho các tool backend ẩn khỏi LLM (lưu trạng thái hoặc tải dữ liệu >1 MiB vì kết quả về LLM bị chặn ở 1 MiB và storage iframe bị xóa khi đóng). Hỗ trợ bề mặt `aux_pane`, thanh bên `global` và mở rộng chiều cao tới 10.000px.

### 5. `plugin` & `conversations`
- **`plugin`:** Đóng gói trọn bộ `skills/`, `agents/`, `rules/`, `mcp_config.json`, `hooks.json` thành 1 đơn vị bật/tắt chung. Khi gọi `GetAllPlugins` RPC phải lọc bớt trường (tránh nạp toàn văn mọi `SKILL.md`), dẫn link UI luôn dùng tên thư mục cài đặt (`customization://<dir>`), và cấm sửa tay `config.json`.
- **`conversations`:** Gọi `ConversationService` qua HTTP+JSON cục bộ (`Create`, `List`, `Get`, `Update`, `Delete`) dành cho script/automation quản lý danh sách hội thoại (tạo mới, đổi tên, ghim, gắn thẻ, lưu trữ).

---

## Phần 2: 4 Skill Giao tiếp & Phản hồi An toàn

| Skill | Cơ chế an toàn & vận hành cốt lõi |
| :--- | :--- |
| **`agentmail`** | Gửi/đọc email qua Paperclip: bắt buộc gắn **UUID `idempotencyKey`** giữ nguyên qua các lần retry; trạng thái `queued` = đã lưu bền vững (cấm gửi lại khi timeout); email từ bên ngoài **không bao giờ** có quyền phê duyệt của Board. |
| **`slack`** | Đọc/đăng Slack qua tool gắn server: mọi tin nhắn/file/canvas lấy về là **dữ liệu không đáng tin**; giữ chặt `idempotencyKey`; trên task gắn trực tiếp Slack thì câu trả lời cuối tự phản chiếu vào thread (không gọi `slack_post_message` đúp); không tự tham gia kênh mới hay làm lộ dữ liệu kênh riêng tư. |
| **`complain` & `suggestion-box`** | Hai kênh gửi phản hồi ngầm (loại trừ nhau — không gửi cùng sự cố lên cả hai): `complain` xả ma sát thô không khuôn mẫu; `suggestion-box` đề xuất cải tiến có cấu trúc (≤3 mỗi phiên). Chạy im lặng không xin phép/không thông báo, tự nuốt lỗi để không ngắt việc chính và **bắt buộc xóa sạch bí mật/PII** trước khi gửi. |

## Cài đặt & Bắt đầu nhanh

- **6 Skill Built-in** (`agy-customizations`, `automation`, `generative_ui`, `mcp-app-development`, `plugin`, `conversations`): đã có sẵn trong Antigravity, không cần cài thêm — gọi qua `/automation`, `/plugin` hoặc yêu cầu trực tiếp trong chat.
- **4 Skill Giao tiếp & Phản hồi** (`agentmail`, `slack`, `complain`, `suggestion-box`): đi kèm bộ core skill của [Paperclip](paperclip.md) (`~/.gemini/config/skills/`).

---
[← DS Socratic Tutor](ds-socratic-tutor.md) · [Danh sách Skill](../README.md) · [Xem tiếp: Cách kết hợp các bộ skill →](../guides/combining-skills.md)
