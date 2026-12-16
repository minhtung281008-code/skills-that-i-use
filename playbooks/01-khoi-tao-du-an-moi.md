# Playbook 01 — Khởi Tạo & Xây Dựng Dự Án Mới Từ Con Số 0

> **Khi nào dùng:** Bạn có một ý tưởng sản phẩm hoặc tính năng lớn cần xây bài bản, không muốn AI nhảy vào viết code vội rồi đập đi xây lại.
> **Kết quả nhận được:** Bản chốt ý định rõ ràng, hợp đồng chất lượng `CONSTRAINTS.md`, Design Doc đã duyệt, kế hoạch task nhỏ, code có test TDD trên nhánh worktree sạch và sẵn sàng mở PR / deploy.

---

## Sơ đồ dây chuyền thực chiến

```mermaid
flowchart LR
    S1["Bước 1: Chốt ý định\ninterview-me"] --> S2["Bước 2: Đặt hàng rào\nconstraint-driven"]
    S2 --> S3["Bước 3: Chốt thiết kế\nbrainstorming\n(HARD-GATE)"]
    S3 --> S4["Bước 4: Lập kế hoạch\nwriting-plans"]
    S4 --> S5["Bước 5: Code & Test\nworktrees + SDD\n+ source-driven"]
    S5 --> S6["Bước 6: Tích hợp & Ship\nfinishing-branch\n+ shipping-and-launch"]
```

---

## Bước 1 — Khai thác ý định thật trước khi nói chuyện kỹ thuật
- **Skill:** `interview-me` ([Agent Skills](../skills/agent-skills.md))
- **Prompt mẫu:**
  ```text
  Mình muốn xây [mô tả ngắn ý tưởng 1–2 câu].
  Hãy dùng skill interview-me hỏi mình từng câu một kèm giả định của bạn cho tới khi đạt ~95% chắc chắn rồi tóm tắt Statement of Intent (bắt buộc có Out of Scope). Chưa viết code hay lập kế hoạch vội.
  ```
- **Chuyện gì xảy ra:** AI sẽ hỏi từng câu sắc bén kèm `GUESS:` để bạn phản hồi nhanh và cắt thẳng những tính năng "nghe có vẻ hay nhưng chưa cần làm ngay".
- **Checkpoint đạt:** Bản tóm tắt 6 dòng đúng ý bạn và có mục `Out of scope` rõ ràng.

---

## Bước 2 — Khóa sàn chất lượng cho repo (làm 1 lần duy nhất)
- **Skill:** `constraint-driven-development` ([Agent Skills](../skills/agent-skills.md))
- **Prompt mẫu:**
  ```text
  Hãy dùng constraint-driven-development quét stack hiện tại của repo, hỏi mình tối đa 4 câu để tạo file CONSTRAINTS.md ở gốc repo (bắt buộc bật Floor cấm @ts-ignore/eslint-disable/stub rỗng và chia check:fast / check:task).
  ```
- **Chuyện gì xảy ra:** Tạo `CONSTRAINTS.md` gắn vào lệnh kiểm tra thật (`tsc`, `eslint`, `vitest`/`pytest`). Về sau không agent nào có thể âm thầm tắt linter hay xóa test để làm xanh CI.
- **Checkpoint đạt:** `CONSTRAINTS.md` đã tạo và lệnh `check:fast` chạy xanh trên repo.

---

## Bước 3 — Thiết kế kiến trúc & Cổng duyệt trước khi viết code
- **Skill:** `brainstorming` ([Superpowers](../skills/superpowers.md))
- **Prompt mẫu:**
  ```text
  Dựa trên Statement of Intent vừa chốt, hãy dùng brainstorming của Superpowers để khảo sát codebase, đề xuất 2–3 phương án kiến trúc kèm đánh đổi rồi viết Design Doc vào docs/superpowers/specs/. Không viết code cho tới khi mình duyệt bản thiết kế.
  ```
- **Chuyện gì xảy ra:** AI đọc codebase trước, trình bày 2–3 hướng tiếp cận để bạn chọn, viết Design Doc và (nếu là dự án lớn) tự gọi subagent *builder-check* rà lỗ hổng trước khi đưa bạn duyệt.
- **Checkpoint đạt:** Bạn đọc xong Design Doc và gõ xác nhận duyệt. *(Không chạy thêm `spec-driven-development` cho cùng tính năng để tránh sinh 2 bản spec trùng.)*

---

## Bước 4 — Biên dịch Design Doc thành danh sách task nhỏ
- **Skill:** `writing-plans` ([Superpowers](../skills/superpowers.md))
- **Prompt mẫu:**
  ```text
  Design Doc đã duyệt. Hãy chuyển sang writing-plans để chia thành các task nhỏ (mỗi task chạm ≤5 file), ghi rõ Interfaces (Consumes/Produces), Global Constraints và 5 điểm Review Focus cần khóa bằng test. Sau đó dừng lại để mình chọn chế độ chạy.
  ```
- **Checkpoint đạt:** File kế hoạch trong `docs/superpowers/plans/` rõ chữ ký hàm, ca biên và bước RED → GREEN cho từng task.

---

## Bước 5 — Cô lập nhánh & Thực thi có kỷ luật TDD
- **Skill:** `using-git-worktrees` + `subagent-driven-development` (hoặc `executing-plans`) + `source-driven-development`
- **Prompt mẫu:**
  ```text
  Duyệt kế hoạch. Hãy tách git worktree cô lập, chạy baseline test rồi thực thi bằng subagent-driven-development.
  Khi đụng tới API thư viện bên ngoài, đối chiếu tài liệu chính thức theo source-driven-development thay vì đoán theo trí nhớ. Cuối cùng tổng hợp đầy đủ mục "Rulings I made".
  ```
- **Chuyện gì xảy ra:** Mỗi task chạy trên subagent sạch, bắt buộc viết test đỏ trước khi viết code, qua review 2 lớp (Spec Compliance + Code Quality), và ghi mọi quyết định nhỏ vào sổ `progress.md`.
- **Checkpoint đạt:** Toàn bộ task xanh, review toàn nhánh xong và danh sách `Rulings I made` minh bạch.

---

## Bước 6 — Tích hợp nhánh an toàn & Kế hoạch phát hành
- **Skill:** `finishing-a-development-branch` ([Superpowers](../skills/superpowers.md)) + `shipping-and-launch` ([Agent Skills](../skills/agent-skills.md))
- **Prompt mẫu:**
  ```text
  Chạy finishing-a-development-branch để xác minh full test suite và đưa mình 3 lựa chọn tích hợp nhánh.
  Nếu chuẩn bị đưa lên production, lập thêm checklist ra mắt theo shipping-and-launch gồm Feature Flag rollout và ngưỡng rollback cụ thể.
  ```

---

## Mẹo tránh lỗi hay gặp
- **AI cứ đòi code ngay ở Bước 1–3:** Nhắc rõ *"Dừng sau khi chốt tài liệu, chưa viết code"* — cả `interview-me` và `brainstorming` đều tôn trọng cổng dừng này.
- **Gặp quyết định rủi ro cao ở Bước 5 (auth, thanh toán, migration DB):** Tạm dừng ở phiên chính và gọi `doubt-driven-development` để mời model thứ hai phản biện thiết kế trước khi tiếp tục.

---
[← Danh sách Playbooks](README.md) · [Trang chủ](../README.md) · [Tiếp theo: Playbook 02 — Đọc hiểu codebase lạ →](02-doc-hieu-codebase-la.md)
