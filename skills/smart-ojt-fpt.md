# Smart OJT FPT Pack

> **Một câu hiểu ngay:** Kho **87 skill thực chiến** chia làm **5 cụm chuyên môn** — mạnh nhất ở **(1) phân tích nghiệp vụ BA/SRS/ERD chuẩn Karl Wiegers & FPT SWP391**, **(2) kiểm soát thẩm mỹ Frontend chống đại trà**, và **(3) quy trình phỏng vấn thiết kế `grill-me`, `harness-engineering` & `writing-for-agents`**.

| Thông tin | Chi tiết |
| :--- | :--- |
| **Quy mô** | 87 skill trong thư mục dự án `smart-ojt-fpt/.agent/skills/` |
| **Giải quyết nỗi đau gì** | Tài liệu BA/SRS do AI viết hay lạc chuẩn học thuật và thiếu truy vết; giao diện AI sinh ra hay giống mẫu sẵn; repo thiếu hàng rào kỹ thuật (harness) cho agent vận hành an toàn. |
| **Khi nào dùng** | Làm đồ án / sản phẩm cần bộ tài liệu BA–SRS–Use Case–ERD chuẩn chỉ, cần thẩm mỹ Frontend sắc nét (Minimalist, Brutalist, Vanguard, Stitch), chạy phỏng vấn thiết kế sâu hoặc tối ưu điểm AI-readiness của repo. |

---

## Bản đồ 5 cụm lớn trong 87 skill

```mermaid
flowchart LR
    Pack["Smart OJT FPT Pack\n(87 skills)"] --> C1["1. BA & SRS (~25)\nba-agent · BABOK\nWiegers SRS · ERD"]
    Pack --> C2["2. Frontend Taste (~12)\ntaste-skill · soft-skill\nminimalist · brutalist · image-to-code"]
    Pack --> C3["3. Agentic Flow (~34)\ngrill-me · ask-matt · loop-me\nharness-engineering · writing-for-agents"]
    Pack --> C4["4. Hackathon 48h (~5)\nmultiagent-orchestration\nfast-prototype-nextjs · caddy"]
    Pack --> C5["5. Core Ref (~5)\nagy-customizations\ngenerative_ui"]
```

## Giải mã chi tiết từng cụm

### Cụm 1: Phân tích Nghiệp vụ (BA), Tài liệu SRS & Mô hình Dữ liệu (~25 skill)
Xây trên chuẩn **Karl Wiegers (*Software Requirements, 3rd Ed.*)**, **BABOK v3** và mẫu **FPT University SWP391 FA25**:
- **`ba-agent` (Đường ống truy vết 10 bước):** Nối liên hoàn `requirement-discovery → process-analysis → functional-analysis → use-case-generator → user-story-generator → data-model-generator → api-generator → nfr-generator → blueprint-generator → github-project-sync`, giữ truy vết thẳng một mạch từ `Business Goal → Blueprint ID → GitHub Issue [FR-###] → Branch → PR → Bằng chứng test → Done`.
- **`babok-requirements-engineer`:** Tách rõ 4 tầng yêu cầu (Business / Stakeholder / Functional / NFR), áp ma trận MoSCoW **MUST-BUILD vs DONT-BUILD** (đặc biệt cho hackathon 48h: thẳng tay cắt đăng nhập, thanh toán, dark mode để bản demo chạy mượt) kèm tiêu chí nghiệm thu Gherkin `Given/When/Then`.
- **`srs-document`, `usecase_specification`, `bussinessrule` (Tự xuất `.docx` chuẩn OpenXML):**
  - Cấm tuyệt đối 100% emoji và thẻ trang trí marketing; có sẵn script `python-docx` căn chuẩn từng đơn vị `twips (dxa)`, độ dày viền, `w:cantSplit`/`w:tblHeader`, font Arial tiêu đề + Times New Roman nội dung.
  - `usecase_specification`: lưới 4 cột cố định (3 biến thể 15 / 13 / 7 trường), đối thoại Tác nhân–Hệ thống đánh mã nhánh chuẩn (`<UC>.0`, `<UC>.<alt>`, `<UC>.0.E<N>`), cấm nhét chi tiết GUI hay code SQL.
  - `bussinessrule`: phân 5 lớp của Karl Wiegers (*Fact, Constraint, Computation, Action Enabler, Inference*) và buộc gắn nhãn **Static** (ràng buộc cứng/DB) hay **Dynamic** (cấu hình admin) để liên kết thẳng với kiến trúc code.
- **`conceptual-ERD`:** Cấm hình thoi kiểu Chen và chữ `1`/`N` rời; ép đường nối góc vuông Crow's Foot trực tiếp, **giữ nguyên quan hệ M:N** (không tạo bảng trung gian ở tầng khái niệm), chủ động kiểm tra **Chasm Trap & Fan Trap** và xuất `.drawio` + `.svg` qua `erd_generator.py`.

### Cụm 2: Thẩm mỹ Frontend chống Slop & Image-to-Code (~12 skill)
- **`design-taste-frontend` (`taste-skill`):** Trước khi viết code bắt buộc chốt 1 dòng *"Design Read"* gắn 3 núm (`DESIGN_VARIANCE`, `MOTION_INTENSITY`, `VISUAL_DENSITY`). Áp hàng loạt **luật chống slop cơ học**: cấm mặc định màu tím (**Lila Rule**), cấm lạm dụng bảng màu kem + đồng thau, giới hạn số eyebrow `<= ceil(sections / 3)`, cấm zig-zag ảnh+chữ quá 2 tầng liên tiếp, giới hạn Hero tối đa 4 phần tử & subtext ≤20 từ, cấm vẽ screenshot giả bằng thẻ `div`, cấm dấu `—` trên toàn trang.
- **`high-end-visual-design` (`soft-skill`):** Cấm `Inter`/`Roboto` và `ease-in-out` mặc định; đưa các thành phần studio như thẻ viền kép đồng tâm **Double-Bezel (Doppelrand)**, nút **Button-in-Button**, thanh **Fluid Island** và hiệu ứng cuộn chỉ dùng `transform`/`opacity`.
- **`stitch-design-taste`:** Xuất tài liệu `DESIGN.md` tự nhiên cho Google Stitch (kèm mục `NEVER DO` rõ ràng).
- **`minimalist-ui` & `industrial-brutalist-ui`:** Hai cực thẩm mỹ đối lập — Minimalist (đơn sắc ấm, thẻ phẳng viền `1px`, bo ≤12px, không gradient/bóng nặng) vs Brutalist (khóa 1 chế độ **Swiss Industrial Print** sáng hoặc **Tactical Telemetry CRT** tối, 1 màu nhấn đỏ `#E61919`, `0px` bo góc, lưới 1px, khung ASCII).
- **`image-to-code`:** Ép quy trình **Sinh 1 ảnh lớn riêng cho từng section → Phân tích sâu có hệ thống → Chuyển thành code** (cấm ghép nhiều section vào 1 ảnh chung và cấm cắt phóng to ảnh mờ thay vì sinh mới).

### Cụm 3: Quy trình Kỹ sư Matt Pocock, Harness & Hàng rào (~34 skill)
- **Phỏng vấn Cây quyết định (`grilling`, `grill-me`, `grill-with-docs`, `loop-me`, `ask-matt`):** Xem toàn bộ quyết định thiết kế là một cây và hỏi theo từng **vòng biên (frontier rounds)** — gom các câu đã mở khóa kèm đáp án đề xuất (`➡️`), tự sai subagent đọc repo thay vì hỏi người dùng sự thật môi trường. `ask-matt` nối trọn dây chuyền `grill-with-docs → /prototype → /to-spec → /to-tickets → /clear theo từng ticket + /implement (/tdd + /code-review)` để giữ context trong "vùng thông minh" (~150k token). `loop-me` thiết kế vòng tự động hóa qua 4 khái niệm: *Trigger, Checkpoint, Push right, Brief*.
- **`harness-engineering`:** Chạy `npx -y harness-score . --json` đo độ sẵn sàng AI của repo và sửa theo thứ tự điểm trên 6 họ: **CTX** (`AGENTS.md` ≤150 dòng), **SKL** (skill & lệnh), **HKS** (`PreToolUse` chặn bash phá hủy + `PostToolUse` tự format), **SNS** (type/lint/test chặt), **CI** (`--min-level`), **HYG** (`.env*` trong `.gitignore`, không hardcode bí mật trong `.mcp.json`).
- **`writing-for-agents`:** Lý thuyết viết tài liệu cho agent — cân bằng *Context load* vs *Cognitive load*, dùng **Leading Words** (từ đơn giàu ngữ nghĩa thay cả đoạn dài), **tránh câu phủ định** (*"đừng nghĩ đến con voi"* → viết đích dương tính) và tỉa bỏ luật thừa.
- **`full-output-enforcement`:** Cấm tuyệt đối `// ...`, `// TODO`, *"for brevity"*; bắt buộc kiểm đếm đủ đầu mục và dừng sạch tại ranh giới cấu trúc nếu chạm trần token (`[PAUSED — X of Y complete...]`).

### Cụm 4 & 5: Hackathon 48h & Tham chiếu lõi Antigravity (~10 skill)
- **`multiagent-orchestration`:** Pipeline 6 agent (`Orchestrator → 4 Specialist song song qua Promise.allSettled → Synthesis → Hàm TypeScript computeScore() chấm điểm xác định`, cấm LLM tự bịa điểm 0–100) kèm retry lùi cấp số nhân có jitter.
- Đi kèm `hackathon-ideation-blindspot`, `fast-prototype-nextjs`, `docker-deploy-caddy`, `iot-incident-resolution` và các bản sao cục bộ của skill lõi Antigravity.

## Cài đặt & Bắt đầu nhanh

Đây là bộ skill nội bộ đóng gói trong thư mục dự án (`smart-ojt-fpt/.agent/skills/`):

```powershell
# Dùng cho riêng 1 dự án (ưu tiên cao nhất trong Antigravity)
Copy-Item -Recurse "smart-ojt-fpt\.agent\skills\*" ".agents\skills\"

# Hoặc cài toàn cục cho mọi dự án trên máy
Copy-Item -Recurse "smart-ojt-fpt\.agent\skills\*" "$HOME\.gemini\config\skills\"
```

- **Khuyến nghị:** Thay vì chép cả 87 skill một lúc gây loãng trigger, hãy chỉ chép đúng cụm bạn đang cần (vd: cụm BA/SRS khi làm đồ án, hoặc cụm `taste-skill` + `grill-me` + `harness-engineering` khi code sản phẩm).

---
[← Cua Ecosystem](cua.md) · [Danh sách Skill](../README.md) · [Xem tiếp: DS Socratic Tutor →](ds-socratic-tutor.md)
