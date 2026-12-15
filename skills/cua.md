# Cua Ecosystem

> **Một câu hiểu ngay:** Bộ 6 skill cấp cho AI **máy tính cô lập (Sandbox)**, **máy tính dùng chung trực quan (Space)**, **ổ đĩa đồng bộ chung (Cua Volume)**, **điều khiển GUI**, **computer-use có giới hạn an toàn (`jev-use`)** và **điều phối GPU xuyên máy (`supercomputer`)**.

| Thông tin | Chi tiết |
| :--- | :--- |
| **Nguồn gốc** | [trycua/cua](https://github.com/trycua/cua) (6 skill: `cua-sandboxes`, `cua-spaces`, `cua-volume`, `gui-automation`, `jev-use`, `supercomputer`) |
| **Giải quyết nỗi đau gì** | Chạy code lạ, test ứng dụng desktop/GUI, tự động hóa trình duyệt hoặc train model GPU trực tiếp trên máy cá nhân vừa rủi ro vừa thiếu tài nguyên. |
| **Khi nào dùng** | Cần môi trường Linux/macOS cô lập không đụng máy thật, muốn xem trực tiếp agent thao tác cửa sổ, muốn chia sẻ dữ liệu xuyên các máy, hoặc đẩy job nặng lên máy có GPU khỏe nhất. |

---

## Phân biệt 3 lớp hạ tầng lõi (Dễ nhầm nhất!)

```mermaid
flowchart TB
    Vol["Cua Volume (/volume · ~/Cua Volume)\nỔ đĩa chung đồng bộ + lịch sử phiên bản + Secret Scanner"]
    Vol <--> SB["Sandboxes (cua-sandboxes)\nDùng một lần (ephemeral)\nChạy code lạ · Test · Browser cô lập"]
    Vol <--> SP["Spaces (cua-spaces)\nBền vững & Nhìn thấy được\nLocal / Cloud / Host · Stream cửa sổ cho user xem"]
    SP -->|cua run| SC["Supercomputer (supercomputer)\nĐẩy hàm Python / GPU lên máy CUDA hoặc Mac MLX khỏe nhất"]
```

| Lớp | Bản chất & Vòng đời | Cách vận hành nổi bật |
| :--- | :--- | :--- |
| **Sandboxes** (`cua-sandboxes`) | Máy Linux/macOS **dùng một lần** (`gvisor`, `runc`, `qemu`, `lume` Apple Silicon). | Điều khiển qua CLI `cua sb`, SDK đa ngôn ngữ hoặc MCP (`sandbox_*`, `computer_*`). Tích hợp Chromium cô lập có semantic refs `p1:0` + `teleport_browser_session` có xin phép. Xóa ngay sau khi xong (`cua sb rm --force`); chia sẻ web preview qua `cua share`, không dùng `localhost`. |
| **Spaces** (`cua-spaces`) | Máy **bền vững & hiển thị trực quan** (local, cloud AWS/GCP/Modal, hoặc máy đăng ký qua `cua host setup`). | Chạy lệnh ngắn (`space_bash`), job nền chờ theo điều kiện file/port/PR (`space_job`), truyền file kiểm tra `sha256`, phát cửa sổ trực tiếp cho người dùng xem (`open_space_viewer`, `show_space_pip`), chạy agent lồng nhau và `hotspot_start` chia sẻ VPN/mạng nội bộ. |
| **Cua Volume** (`cua-volume`) | **Ổ đĩa chung có lưu phiên bản**, đồng bộ trong vài giây giữa máy Mac (Finder) và mọi Space/agent. | Chia 3 vùng rõ: `public/` (tham khảo chỉ đọc), `agents/<bạn>/` (nhà riêng lưu memory/output/inbox), `spaces/<space>/` (nháp). Không ghi đè mất dữ liệu khi xung đột. **Tích hợp Secret Scanner:** tự chặn và ghi log nếu agent lỡ ghi API key/mật khẩu vào thư mục nhà (bí mật phải để trong Keyvault). |

---

## 3 Skill chuyên biệt trong Cua

### 1. `gui-automation` — Tự động hóa giao diện bằng vòng lặp Nhìn → Làm → Kiểm chứng
- Dùng `cua do switch` để trỏ vào bất kỳ sandbox, Space relay hay máy thật (sau khi cấp `do-host-consent`).
- Vòng lặp cứng: `cua do screenshot` (hoặc `snapshot`) → `click`/`dclick`/`type`/`key`/`hotkey`/`scroll`/`drag` → **chụp ảnh lại ngay sau mỗi thay đổi UI** vì tọa độ lập tức thay đổi.
- **Phóng to chính xác (`cua do zoom "App Name"`):** Cắt ảnh vào đúng 1 cửa sổ và chuyển toàn bộ tọa độ sang tương đối độ phân giải cao. Mọi thao tác tự ghi vào `~/.cua/trajectories/` để phát lại bằng `cua trajectory view`.

### 2. `jev-use` — Computer-Use có hàng rào an toàn với TypeSafe Jev
- **Giải quyết nỗi lo:** AI điều khiển máy tính tự bấm bừa tọa độ hoặc kích hoạt nút nguy hiểm.
- **Phân quyền cứng 3 bên:** Cua Driver chỉ quan sát & thực thi → **Ứng dụng** dựng bảng danh sách ứng viên đóng (tối đa **24 hành động + `reobserve` + `abstain`**, lọc bỏ các nút phá hủy `delete`/`send`/`purchase`/`close`) gắn với 1 `capture_id` nguyên tử → **TypeSafe Jev** chỉ được phép trả về **đúng 1 ID ứng viên** từ bảng đó (tuyệt đối không được tự sinh tên tool hay tọa độ pixel).
- Nếu ảnh chụp hết hạn hoặc Accessibility tree xung đột với ảnh, hệ thống ép `reobserve`/`abstain`. Kết quả hoàn thành phải kiểm chứng qua **oracle độc lập**, không tin lời model hay ảnh chụp đơn lẻ.

### 3. `supercomputer` — Chạy job GPU / nặng xuyên máy với `cua run`
- Từ một Space nhỏ không GPU, gắn decorator `@app.function(gpu="nvidia"|"apple"|"H100", gpu_memory="16GB", ...)` rồi chạy `cua run train.py::train`.
- Hệ thống tự chọn máy khỏe nhất qua `cua computers` (PC NVIDIA CUDA hoặc Mac Apple Silicon MLX), chỉ gửi ngược **giá trị trả về** của hàm vào `./cua-runs/<run>/`, hỗ trợ lưu checkpoint sống sót qua lỗi node (`cua.checkpoint.save`/`latest`), và tự hủy job khi Space cha dừng.

## Cài đặt & Bắt đầu nhanh

```bash
# macOS (cài Cua Spaces + cua CLI)
curl -fsSL https://cua.ai/install.sh | sh

# Cua Driver độc lập (macOS / Linux)
/bin/bash -c "$(curl -fsSL https://cua.ai/driver/install.sh)"
```

```powershell
# Cua Driver độc lập trên Windows (PowerShell)
irm https://cua.ai/driver/install.ps1 | iex
```

- **Nạp bộ 6 skill vào Antigravity:** Copy `cua-sandboxes`, `cua-spaces`, `cua-volume`, `gui-automation`, `jev-use`, `supercomputer` từ repo `trycua/cua` vào `~/.gemini/config/skills/` và cấu hình `cua mcp` nếu dùng Spaces/Volume.

---
[← Diagram Design](diagram-design.md) · [Danh sách Skill](../README.md) · [Xem tiếp: Smart OJT FPT Pack →](smart-ojt-fpt.md)
