# Cách Kết Hợp Các Bộ Skill Không Xung Đột

> Khi cài nhiều hệ sinh thái mạnh cùng lúc, lỗi hay gặp nhất là **dẫm chân nhau** (hai bộ cùng đòi viết spec, cùng đòi lập kế hoạch, hoặc cùng mang tên `test-driven-development`). Tài liệu này tổng hợp 3 công thức phối hợp thực chiến rõ ràng nhất.

---

## 1. Công thức ghép **Superpowers + Agent Skills**

Hai bộ này không loại trừ nhau mà bổ sung hoàn hảo: **Superpowers** là *động cơ kỷ luật & điều phối*, còn **Agent Skills** là *tay nghề kỹ sư Senior toàn vòng đời*.

| Pha công việc | Dùng bộ nào? | Tránh bẫy xung đột |
| :--- | :--- | :--- |
| **0. Thiết lập nền repo (1 lần)** | **Agent Skills:** `constraint-driven-development` (`CONSTRAINTS.md`) + `context-engineering` | Mọi planner & reviewer của Superpowers sau đó tự hưởng hàng rào đo bằng tool thật. |
| **1. Chốt ý định & Thiết kế** | *Chưa rõ muốn gì* → **Agent Skills** `interview-me` (95%) + `idea-refine`<br>*Đã rõ hướng, cần chốt thiết kế* → **Superpowers** `brainstorming` | **KHÔNG** chạy cả `brainstorming` lẫn `spec-driven-development` cho cùng 1 tính năng (cả hai đều có Hard Stop và sinh 2 file spec khác nhau). |
| **2. Lập kế hoạch** | **Superpowers** `writing-plans` (mượn tư duy cắt lát dọc ≤5 file/task của Agent Skills) | **KHÔNG** chạy thêm `planning-and-task-breakdown` để tránh sinh 2 bản plan (`docs/superpowers/plans/` vs `tasks/plan.md`). |
| **3. Thực thi** | **Superpowers** `using-git-worktrees` → `subagent-driven-development` (hoặc `executing-plans`) + Luật sắt TDD<br>+ **Agent Skills** cho chuyên môn domain (`source-driven-development`, `frontend-ui-engineering`, `api-and-interface-design`, `security-and-hardening`, `performance-optimization`) | Chỉ gọi `doubt-driven-development` từ **phiên chính** ở các quyết định rủi ro cao — **cấm** gọi bên trong subagent thực thi của Superpowers. |
| **4. Review & Tinh gọn** | Review 2 phán quyết + `receiving-code-review` (**Superpowers**)<br>+ 5 trục & thí nghiệm đột biến của `code-review-and-quality` + `code-simplification` (**Agent Skills**) | Nếu muốn soi cực gắt về code thừa/scale trước khi mở PR, chạy thêm `/ponytail-review`. |
| **5. Tích hợp & Ra mắt** | `finishing-a-development-branch` (**Superpowers**) → `ci-cd-and-automation`, `observability-and-instrumentation`, `shipping-and-launch` (**Agent Skills**) | Superpowers lo an toàn Git/worktree; Agent Skills lo Feature Flag, Canary, Error Budget & Rollback. |

---

## 2. Ma trận chọn đúng trong **5 mô hình Đa tác tử**

| Tiêu chí | Subagent đơn | [`run-workflow`](../skills/run-workflow.md) | [Swarm](../skills/swarm.md) | [Paperclip](../skills/paperclip.md) | [Open-SDLC](../skills/open-sdlc.md) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Mô hình tư duy** | Gọi 1 trợ lý làm việc phụ | Kịch bản Python điều phối DAG | Đội ngũ họp trực tiếp trên bảng tin | Công ty AI có ngân sách, Board & bộ nhớ PARA | Đội kỹ sư phần mềm thuần GitHub/GitLab |
| **Giao tiếp giữa các agent** | Chỉ Cha ↔ Con | **Không có** (trả JSON qua `finish` về Python) | **Trực tiếp & công khai** (`@mention`, `#kênh`, `#seq`) | Gián tiếp qua issue, interaction card, `pc` channel | Gián tiếp qua Issue, PR, Labels, Umbrella |
| **Độ bền trạng thái** | Hết hội thoại là mất | Hết script là mất | Sống trong phiên Swarm | **Nhiều ngày/tuần** (DB + `$AGENT_HOME`) | **Dài hạn trên Git** (0 server phụ) |
| **Phê duyệt người thật** | Cha tự hỏi user | Không có lúc đang chạy | User chỉ nói với Coordinator | **Mạnh nhất:** Board duyệt tuyển, ngân sách, MCP gate | Chốt câu hỏi trước loop, cổng deploy prod thủ công |
| **Tốn token / hạ tầng** | Thấp nhất | Thấp – Trung bình | **Tốn quota cao** (mọi worker đọc bảng tin) | Cần chạy server Control Plane; nhàn rỗi tốn ít | 0 hạ tầng thêm (dùng sẵn GitHub/GitLab CI) |
| **Chọn ngay khi...** | 1 việc gọn: tra cứu sâu, sửa 1 cụm độc lập | Quét 50 file song song bằng model nhẹ rồi tổng hợp JSON chặt | Bài toán mở cần sửa song song + verifier soi chéo + chỉnh theo user sống | Vận hành định kỳ dài ngày (cron, Slack/email, nhiều vai trò, nhớ dài hạn) | Làm sản phẩm phần mềm thật cần PRD → Code → QA sandbox → Merge an toàn → Release |

---

## 3. Các công thức phối hợp nhanh theo tình huống hàng ngày

- **Nhận bàn giao codebase lạ:** [Graphify](../skills/graphify.md) (`graphify .` → đọc God Nodes & path) → [Ponytail](../skills/ponytail.md) (`/ponytail-audit` khoanh vùng rủi ro thật).
- **Làm đồ án / sản phẩm từ con số 0:** [Smart OJT FPT](../skills/smart-ojt-fpt.md) (`ba-agent` / `srs-document` / `conceptual-ERD`) → [UI/UX Pro Max](../skills/ui-ux-pro-max.md) (`--design-system --persist`) → [Superpowers](../skills/superpowers.md) (`writing-plans` → `subagent-driven-development`).
- **Viết báo cáo kỹ thuật / slide cho sếp hoặc khách hàng:** [Diagram Design](../skills/diagram-design.md) (sơ đồ chuẩn pixel) + [Humanizer](../skills/humanizer.md) (gỡ 26 dấu hiệu văn AI).
- **Test ứng dụng desktop hoặc train model nặng:** [Cua](../skills/cua.md) (`cua-spaces` / `gui-automation` / `supercomputer`).

---
[← Antigravity Built-in](../skills/antigravity-builtin.md) · [Trang chủ](../README.md) · [Tiếp theo: Thiết kế SKILL.md chuẩn →](designing-skills.md)
