# 05 — Hạ Tầng Máy Tính Cua & Bộ Smart OJT FPT (87 Skill)

> Chương này giải thích hai kho năng lực rất đặc thù trong máy bạn: **(1) Hệ sinh thái Cua** cho phép AI sở hữu máy tính cô lập, thao tác GUI an toàn và điều phối GPU; và **(2) Bộ Smart OJT FPT (87 skill)** chuyên sâu về phân tích nghiệp vụ BA/SRS, thẩm mỹ Frontend và kỹ thuật Harness cho agent.

---

## Phần 1: Hệ sinh thái Cua (6 skill) — Máy tính cho AI Agent

- **Nguồn:** [trycua/cua](https://github.com/trycua/cua)

### 1.1. Phân biệt 3 lớp hạ tầng: Sandbox vs. Space vs. Cua Volume

Người mới rất dễ nhầm 3 khái niệm này — hiểu đúng ranh giới giúp bạn chọn đúng công cụ:

| Lớp | Bản chất & Vòng đời | Cách truy cập & Khả năng | Lưu trữ & Chi phí |
| :--- | :--- | :--- | :--- |
| **Sandboxes** (`cua-sandboxes`) | Máy tính Linux/macOS **dùng một lần (disposable)** để chạy code lạ, test ứng dụng hoặc duyệt web cô lập không đụng máy thật. | CLI `cua sb`, SDK đa ngôn ngữ hoặc MCP (`sandbox_*`, `computer_*`). Hỗ trợ container/VM (`gvisor`, `runc`, `qemu`, `lume` cho macOS Apple Silicon) và Chromium cô lập có semantic refs `p1:0` + `teleport_browser_session` có xin phép. | Xóa ngay sau khi xong (`cua sb rm --force`). Chia sẻ web preview qua `cua share`, không dùng `localhost`. |
| **Spaces** (`cua-spaces`) | Máy tính **bền vững, hiển thị trực quan** (local, cloud AWS/GCP/Modal, hoặc máy đăng ký qua `cua host setup`) để **người dùng nhìn thấy và làm chung**. | MCP (`cua mcp`): lệnh ngắn `space_bash`, job nền bền vững `space_job` (chờ theo điều kiện file/port/PR check), truyền file kiểm tra `sha256`, phát cửa sổ trực tiếp lên màn hình (`open_space_viewer`, `show_space_pip`), chạy agent lồng nhau và `hotspot_start` chia sẻ VPN/mạng nội bộ máy chủ. | Có giao thức phối hợp nhiều agent trong thread (`CLAIM` / `DONE` / `BLOCKED`). Space cloud tính tiền theo giờ nên xóa khi hết việc; space local có thể stop/start. |
| **Cua Volume** (`cua-volume`) | **Ổ đĩa chung có lưu phiên bản**, tự đồng bộ trong vài giây giữa máy Mac (Finder) và mọi Space/agent. | Mount tại `/volume` (Linux) hoặc `~/Cua Volume` (macOS); fallback sang tool `volume_*` trên Windows. Chia 3 vùng rõ: `public/` (tài liệu tham khảo chỉ đọc), `agents/<bạn>/` (nhà riêng lưu memory/output/inbox), `spaces/<space>/` (nháp). | Mọi lần ghi đều lưu lịch sử (`volume_history`/`volume_restore`), xung đột không ghi đè mất dữ liệu. **Tích hợp máy quét bí mật (Secret Scanner):** tự chặn và ghi log nếu agent lỡ ghi API key/mật khẩu vào thư mục nhà (bí mật phải để trong Keyvault). |

### 1.2. Ba năng lực chuyên biệt của Cua
- **`gui-automation` (Điều khiển giao diện trực quan):** Chuyển đích linh hoạt bằng `cua do switch` (sandbox, Space relay hoặc máy thật sau khi cấp quyền `do-host-consent`). Chạy vòng lặp **Nhìn (`screenshot`/`snapshot`) → Hành động (`click`/`type`/`hotkey`/`drag`) → Kiểm chứng (chụp lại ngay vì tọa độ đổi tức thì)**. Điểm hay: lệnh `cua do zoom "App Name"` cắt ảnh vào đúng 1 cửa sổ và đổi toàn bộ hệ tọa độ sang tương đối độ phân giải cao; mọi thao tác tự động ghi thành trajectory để phát lại bằng `cua trajectory view`.
- **`jev-use` (Vòng lặp Computer-Use có giới hạn an toàn với TypeSafe Jev):**
  - Giải quyết nỗi lo lớn nhất của computer-use: AI tự click bừa tọa độ hay bịa hành động phá hoại.
  - **Phân quyền cứng 3 bên:** Cua Driver chỉ quan sát & thực thi → **Ứng dụng** dựng bảng danh sách ứng viên đóng (tối đa **24 hành động + `reobserve` + `abstain`**, đã lọc bỏ nút phá hủy như `delete`/`send`/`purchase`/`close`) gắn với 1 `capture_id` nguyên tử → **TypeSafe Jev** chỉ được phép chọn **đúng 1 ID ứng viên** từ bảng đó (không bao giờ được tự sinh tên tool hay tọa độ pixel).
  - Nếu ảnh chụp hết hạn hoặc cây Accessibility xung đột với ảnh, hệ thống ép `reobserve`/`abstain` thay vì bấm mù. Trạng thái hoàn thành phải kiểm chứng bằng **oracle độc lập** (vd: file trạng thái), không tin lời khẳng định hay ảnh chụp đơn lẻ của model.
- **`supercomputer` (Biến các máy của bạn thành một siêu máy tính):** Từ một Space nhẹ không có GPU, dùng `cua run` + decorator `@app.function(gpu="nvidia"|"apple"|"H100", gpu_memory="16GB", ...)` để đẩy tác vụ train/fine-tune/eval lên máy khỏe nhất tìm thấy qua `cua computers` (PC CUDA hoặc Mac Apple Silicon MLX). Chỉ **giá trị trả về** của hàm được gửi ngược về `./cua-runs/<run>/`, hỗ trợ lưu checkpoint sống sót qua lỗi node (`cua.checkpoint.save`/`latest`), và tự hủy job khi Space cha tắt.

---

## Phần 2: Smart OJT FPT Pack (87 skill) — Phân tích Nghiệp vụ, Thẩm mỹ UI & Kỹ thuật Harness

87 skill trong thư mục `smart-ojt-fpt` được tổ chức thành **5 cụm chuyên môn rõ rệt**:

### Cụm 1: Phân tích Nghiệp vụ (BA), Tài liệu SRS & Mô hình Dữ liệu (~25 skill)
Dành cho quy trình xây dựng tài liệu phần mềm bài bản theo chuẩn **Karl Wiegers (*Software Requirements, 3rd Ed.*)**, **BABOK v3** và mẫu **FPT University SWP391 FA25**:
- **Đường ống truy vết khép kín (`ba-agent`):** Nối 10 bước liên hoàn `requirement-discovery → process-analysis → functional-analysis → use-case-generator → user-story-generator → data-model-generator → api-generator → nfr-generator → blueprint-generator → github-project-sync`, đảm bảo truy vết thẳng một mạch từ `Business Goal → Blueprint ID → GitHub Issue [FR-###] → Branch → PR → Bằng chứng test → Done`.
- **Cắt phạm vi sắc bén (`babok-requirements-engineer`):** Tách rõ 4 tầng yêu cầu (Business / Stakeholder / Functional / NFR) và áp ma trận MoSCoW **MUST-BUILD vs DONT-BUILD** (đặc biệt cho hackathon 48h: thẳng tay cắt đăng nhập, thanh toán, dark mode để bảo đảm bản demo chạy mượt) kèm tiêu chí nghiệm thu chuẩn Gherkin `Given/When/Then`.
- **Tài liệu học thuật nghiêm ngặt & tự sinh `.docx` OpenXML (`srs-document`, `usecase_specification`, `bussinessrule`):**
  - Cấm tuyệt đối 100% emoji và thẻ trang trí kiểu marketing; đóng gói sẵn script `python-docx` chuẩn từng đơn vị `twips (dxa)`, độ dày viền, `w:cantSplit`/`w:tblHeader`, font Arial tiêu đề + Times New Roman nội dung.
  - `usecase_specification` dùng lưới 4 cột cố định với 3 biến thể (15 / 13 / 7 trường), đối thoại Tác nhân–Hệ thống đánh mã nhánh chuẩn (`<UC>.0`, `<UC>.<alt>`, `<UC>.0.E<N>`), cấm nhét chi tiết GUI hay code SQL vào đặc tả.
  - `bussinessrule` phân loại theo 5 lớp của Karl Wiegers (*Fact, Constraint, Computation, Action Enabler, Inference*) và buộc gắn nhãn **Static** (ràng buộc cứng/DB) hay **Dynamic** (cấu hình qua màn hình admin) để liên kết thẳng với kiến trúc phần mềm.
- **ERD Khái niệm chuẩn Crow's Foot (`conceptual-ERD`):** Cấm hình thoi kiểu Chen và chữ `1`/`N` trôi nổi; bắt buộc đường nối góc vuông Crow's Foot trực tiếp giữa các thực thể, **giữ nguyên quan hệ M:N** (không tạo bảng trung gian hay khóa ngoại ở tầng khái niệm), chủ động kiểm tra bẫy **Chasm Trap & Fan Trap** và có sẵn `erd_generator.py` xuất `.drawio` XML + `.svg`.

### Cụm 2: Kiểm soát Thẩm mỹ Frontend & Image-to-Code (~12 skill)
Bộ này chống triệt để hiện tượng giao diện AI trông đại trà bằng các luật cơ học kiểm chứng được:
- **`design-taste-frontend` (`taste-skill`):** Trước khi viết code bắt buộc phát biểu 1 dòng *"Design Read"* gắn 3 núm thông số (`DESIGN_VARIANCE`, `MOTION_INTENSITY`, `VISUAL_DENSITY`). Áp hàng loạt **luật chống AI-slop cơ học**: cấm mặc định màu tím (**Lila Rule**), cấm lạm dụng bộ màu kem + đồng thau kiểu "sang chảnh giả", giới hạn số nhãn eyebrow (`<= ceil(sections / 3)`), cấm zig-zag ảnh+chữ quá 2 tầng liên tiếp, giới hạn khối Hero tối đa 4 phần tử & mô tả phụ ≤20 từ, cấm vẽ ảnh chụp màn hình giả bằng thẻ `div`, cấm dấu gạch ngang dài (`—`) trên toàn trang.
- **`high-end-visual-design` (`soft-skill`):** Hướng tới chất lượng studio với các thành phần đặc trưng: thẻ viền kép đồng tâm **Double-Bezel (Doppelrand)** (`calc(2rem - 0.375rem)`), nút **Button-in-Button**, thanh điều hướng **Fluid Island** và hiệu ứng cuộn chỉ dùng thuộc tính GPU (`transform`/`opacity`).
- **`stitch-design-taste`:** Chuyển hóa tư duy chống slop thành tài liệu `DESIGN.md` ngôn ngữ tự nhiên cho Google Stitch (kèm mục `NEVER DO` rõ ràng).
- **Hai cực thẩm mỹ đối lập (`minimalist-ui` & `industrial-brutalist-ui`):** Minimalist khóa vào đơn sắc ấm, thẻ phẳng viền `1px`, bo góc ≤12px, không gradient/bóng nặng; Brutalist khóa chặt vào 1 chế độ duy nhất (**Swiss Industrial Print** sáng hoặc **Tactical Telemetry CRT** tối, chỉ 1 màu nhấn đỏ `#E61919`, `border-radius: 0px`, đường kẻ lưới 1px, khung ASCII `[ ... ]`).
- **`image-to-code`:** Ép vòng lặp **Tạo ảnh lớn riêng cho từng section → Phân tích sâu có hệ thống → Chuyển thành code** (cấm ghép nhiều section vào 1 ảnh chung và cấm cắt phóng to ảnh mờ thay vì sinh ảnh mới).

### Cụm 3: Kỹ thuật Agent, Quy trình Matt Pocock & Hàng rào bảo vệ (~34 skill)
- **Phỏng vấn theo Cây quyết định (`grilling`, `grill-me`, `grill-with-docs`, `loop-me`, `ask-matt`):** Xem toàn bộ quyết định thiết kế là một **cây (design tree)** và hỏi theo từng **vòng biên (frontier rounds)** — gom mọi câu hỏi đã mở khóa vào một lượt đánh số kèm đáp án đề xuất (`➡️`), tự sai subagent tra cứu sự thật từ repo (không bao giờ hỏi người dùng những gì có thể tự đọc), chỉ dừng khi hết nhánh. `ask-matt` nối thành quy trình trọn vẹn: `grill-with-docs → /prototype → /to-spec → /to-tickets → /clear theo từng ticket + /implement (/tdd + /code-review)` để giữ context trong "vùng thông minh" (~150k token). `loop-me` chuyên thiết kế vòng tự động hóa qua 4 khái niệm: *Trigger, Checkpoint, Push right (đẩy sự can thiệp của người càng về sau càng tốt)* và *Brief*.
- **Đo & Nâng cấp độ sẵn sàng AI cho repo (`harness-engineering`):** Chạy `npx -y harness-score . --json` chấm điểm và sửa theo thứ tự điểm từ cao xuống thấp trên 6 nhóm: **CTX** (`AGENTS.md` ≤150 dòng), **SKL** (skill có từ khóa kích hoạt), **HKS** (hook `PreToolUse` chặn lệnh bash phá hủy + `PostToolUse` tự format), **SNS** (type/lint/test chặt), **CI** (chốt sàn `--min-level`), **HYG** (`.gitignore` `.env*`, không hardcode bí mật trong `.mcp.json`).
- **Lý thuyết viết tài liệu cho Agent (`writing-for-agents`):** Phân biệt rõ *Context load* (gánh nặng token của agent) với *Cognitive load* (gánh nặng nhận thức của người), ưu tiên **Leading Words** (một từ đơn giàu sức gợi thay cho cả đoạn văn), **tránh câu phủ định** (*"đừng nghĩ đến con voi"* → viết thẳng đích tích cực cần đạt), và tỉa bỏ quy tắc thừa khi model đã tự làm được.
- **Chống cắt xén đầu ra (`full-output-enforcement`):** Cấm tuyệt đối `// ...`, `// TODO`, *"for brevity"*; bắt buộc kiểm đếm đủ số đầu mục trước khi trả lời và có giao thức dừng sạch tại ranh giới cấu trúc nếu chạm giới hạn token (`[PAUSED — X of Y complete...]`).

### Cụm 4 & 5: Hackathon 48h & Bản sao lõi Antigravity (~10 skill)
- **`multiagent-orchestration`:** Đường ống 6 agent cho hackathon (`Orchestrator → 4 Specialist chạy song song qua Promise.allSettled → Synthesis → Chấm điểm 100% bằng hàm TypeScript computeScore()`, cấm LLM tự bịa điểm 0–100) kèm schema JSON chặt và retry lùi cấp số nhân có jitter (`1s → 2s → 4s`).
- Kết hợp `hackathon-ideation-blindspot`, `fast-prototype-nextjs`, `docker-deploy-caddy`, `iot-incident-resolution` cùng các bản tham chiếu cục bộ của skill lõi Antigravity.

---
[← 04 — UI/UX Pro Max & Diagram Design](04-thiet-ke-ui-ux-va-so-do.md) · [Trang chủ](../README.md) · [Tiếp theo: 06 — Skill cá nhân & Antigravity Built-in →](06-skill-ca-nhan-va-antigravity-builtin.md)
