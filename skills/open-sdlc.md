# Open-SDLC Skills

> **Một câu hiểu ngay:** Đội ngũ **12+ vai trò kỹ sư phần mềm tự chủ** (PM, Architect, Scrum Master, Engineer, QA sandbox, Reviewer, Merge Steward, DevOps, Release, Writer) vận hành trọn vòng Sprint **thuần trên GitHub/GitLab — không cần server hay database phụ**.

| Thông tin | Chi tiết |
| :--- | :--- |
| **Nguồn gốc** | [FootprintAI/open-sdlc-skills](https://github.com/FootprintAI/open-sdlc-skills) (`open-sdlc-skills.zip` — 21+ quy trình theo vai trò + 7 giao ước `_shared/`) |
| **Giải quyết nỗi đau gì** | Muốn nhiều AI đóng vai từng bộ phận trong công ty phần mềm chạy xuyên suốt từ PRD đến Release nhưng không muốn dựng hạ tầng quản lý phức tạp và không được phép để AI tự code rồi tự duyệt merge. |
| **Cơ chế lõi** | Mọi trạng thái nằm trên **GitHub/GitLab Issues, PR, Labels & `docs/`** + định tuyến model tăng dần + **QA đối kháng trong container offline** + **Merge Steward merge từng PR khóa SHA**. |
| **Khi nào dùng** | Xây và vận hành kho phần mềm thật trên GitHub hoặc GitLab cần tách bạch chặt giữa người viết code, người kiểm thử, người review và người merge. |

---

## Dây chuyền tự chủ qua một vòng Sprint (`/team-sprint-cycle`)

```mermaid
flowchart LR
    PM["1. Product\n/product-define\nPRD + 5–7 P0 stories"] --> Arch["2. Architect\n/architect-design\nContract-first slices"]
    Arch --> Spr["3. PM & Scrum\nSprint Umbrella\nChốt Open Questions"]
    Spr --> Dev["4. Engineer (Song song)\n/engineer-implement\n1 Issue = 1 Worktree = 1 PR"]
    Dev --> QA["5. QA Sandbox\n/qa-verify\nOffline · 0 credential"]
    Dev --> Rev["6. Reviewer\n/reviewer-pr\nChạy test thật local"]
    QA --> MS["7. Merge Steward\n/merge-steward\nCanh CI · Merge khóa SHA"]
    Rev --> MS
    MS --> Rel["8. DevOps & Release\nDeploy dev → Cut tag\n→ Hậu kiểm 1 lượt"]
```

---

## Giải thích cơ chế của từng vai trò trọng yếu

1. **Product Manager (`/product-define`):** Viết PRD (*vấn đề trước, giải pháp sau*) lưu tại `docs/product/<topic>.md` kèm mục tiêu định lượng, ~5–7 P0 stories có tiêu chí nghiệm thu và danh sách *Out-of-Scope*. Giới hạn **đúng 1 vòng hỏi tối đa 5 câu**, mỗi câu kèm đáp án mặc định đề xuất.
2. **Software Architect (`/architect-design`):** Ra một bản thiết kế dứt khoát tại `docs/architecture/<topic>.md`, bắt buộc tách lát cắt theo **hợp đồng trước (contract-first vertical slices)**: gộp hợp đồng Protobuf/stub `A₀` trước để mở khóa chạy song song `{A, B, C}`.
3. **PM, Scrum Master & Bộ điều phối Sprint (`/pm-sprint-delivery`, `/scrum-master`, `/team-sprint-cycle`):**
   - Trước khi bật chế độ tự lái `/loop 15m /team-sprint-cycle`, mọi câu hỏi mở phải được chốt sạch trên Sprint Umbrella. Scrum Master dựng lại bảng trạng thái thuần từ **bằng chứng** (commit, PR, CI, dấu thời gian nhận việc).
   - **Định tuyến Model chỉ tăng không giảm:** Gắn nhãn `model:sonnet` (cơ học) → `model:opus` (nhiều file chuẩn) → `model:fable` (xuyên tầng/mơ hồ/từng lỗi). Nếu kẹt chỉ được **nâng bậc**; kẹt ở `fable` thì chuyển người/Architect.
4. **Software Engineer (`/engineer-implement`):**
   - Ghi nhận việc bằng ID định danh riêng (`${who}-${model}`), tách worktree riêng (`1 issue = 1 worktree = 1 branch = 1 PR`, giới hạn WIP mặc định 2 PR mở).
   - Chạy vòng TDD cục bộ, mở PR với `CI: pending` rồi **chuyển ngay sang issue tiếp theo mà không ngồi chờ `gh pr checks --watch`**.
5. **QA Đối kháng trong Sandbox cô lập (`/qa-verify`):**
   - Từ chối tự kiểm tra PR do chính mình viết; chạy trong ngữ cảnh sạch hoàn toàn.
   - **Mô hình bảo mật PR không đáng tin:** Chạy **Cổng tệp build** (dừng ngay nếu PR sửa script CI/build/hook trừ khi hạ cấp về file gốc), chạy trong container **không có mạng (`--network none`), không credential, không chia sẻ `.git` (`git archive`)**.
   - Viết test hộp đen từ yêu cầu trước khi đọc diff và bắt buộc **kiểm tra tính đúng đắn (soundness check)** — chứng minh test mới thực sự đỏ trên nhánh gốc.
6. **Code Reviewer (`/reviewer-pr`):** Bắt buộc checkout và **chạy test thật ở local**, đối chiếu từng tiêu chí với test, kiểm tra giới hạn mềm ~400 dòng diff, theo dõi `STUB until #N` và không tự merge.
7. **Merge Steward (`/merge-steward` — chạy theo `/loop 30m`):**
   - Là **người duy nhất theo dõi CI** của toàn bộ PR mở, tự chạy lại lỗi hạ tầng tối đa 1 lần, dừng toàn bộ hàng đợi nếu nhánh gốc đang đỏ.
   - Xử lý xung đột theo nhóm trong worktree riêng: file sinh tự động/lockfile thì tái sinh giữ nguyên approval; xung đột ngữ nghĩa thì đưa về *Stale approval* cho reviewer xem lại đúng phần giải quyết xung đột.
   - **Merge tuần tự từng PR có khóa SHA (`--match-head-commit <sha>`):** Sau mỗi lần merge đọc lại toàn bộ trạng thái rồi mới tới PR tiếp theo.
8. **Hậu kiểm gom sau khi phát hành (Post-Release Batched Verification):**
   - Nguyên tắc: *"Xác minh môi trường thật là bước hậu kiểm sau deploy, không làm tắc cổng merge."*
   - Các tiêu chí cần kiểm chứng trên môi trường thật được ghi nhãn `needs-verification` → ghi dòng vào 1 **Release Verification Ticket** duy nhất → merge bình thường → deploy chung lên `dev` → cắt tag `vX.Y.Z` → QA quét 1 lượt trên đúng commit tag. Nếu phát hiện lỗi thì mở ticket sửa ở `vX.Y.Z+1` (**không bao giờ dời tag cũ**).

## Cài đặt & Bắt đầu nhanh

Mỗi vai trò là 1 tệp `<namespace>/<name>.md`, gọi bằng `/<namespace>-<name>` (bắt buộc giữ kèm thư mục `_shared/` vì các skill đọc hợp đồng tracker & label từ đó):

```bash
git clone https://github.com/FootprintAI/open-sdlc-skills.git
cd open-sdlc-skills
for f in */*.md; do
  case "$f" in _shared/*) continue;; esac
  ns=$(dirname "$f"); name=$(basename "$f" .md)
  mkdir -p ~/.claude/skills/"$ns-$name"
  cp "$f" ~/.claude/skills/"$ns-$name"/SKILL.md
done
mkdir -p ~/.claude/skills/_shared
cp _shared/*.md ~/.claude/skills/_shared/
```

*(Trên Antigravity, đổi đường dẫn đích sang `~/.gemini/config/skills/` hoặc `.agents/skills/` của dự án.)*

---
[← Paperclip](paperclip.md) · [Danh sách Skill](../README.md) · [Xem tiếp: Graphify →](graphify.md) · [So sánh 5 mô hình Đa tác tử →](../guides/combining-skills.md)
