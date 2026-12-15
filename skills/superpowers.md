# Superpowers

> **Một câu hiểu ngay:** Hệ điều hành kỷ luật gồm 15 skill nối đuôi nhau, chặn AI đi đường tắt (code trước khi duyệt thiết kế, viết code trước test, báo xong mà chưa chạy kiểm chứng).

| Thông tin | Chi tiết |
| :--- | :--- |
| **Nguồn gốc** | [obra/superpowers](https://github.com/obra/superpowers) (Jesse Vincent — 15 skill) |
| **Giải quyết nỗi đau gì** | Khi gặp việc dài hoặc áp lực, AI hay tự hợp lý hóa để bỏ bước (*"dễ quá khỏi test"*, *"chắc chạy rồi"*) và bị mất trí nhớ khi context dài. |
| **Cơ chế lõi** | **Luật Sắt (Iron Laws)** + **Bảng chống tự biện minh** + **Sổ tiến độ trên đĩa** + **Subagent ngữ cảnh sạch**. |
| **Khi nào dùng** | Xây tính năng mới nghiêm túc, refactor lớn, sửa bug hóc búa, hoặc cần AI chạy tự chủ nhiều task liên tiếp mà không trôi chất lượng. |
| **Khi nào KHÔNG dùng** | Sửa 1 dòng typo hiển nhiên hoặc câu hỏi tra cứu thuần túy. *(Lưu ý: dễ trùng vai trò với [Agent Skills](agent-skills.md) — xem [cách ghép không xung đột](../guides/combining-skills.md).)* |

---

## Vòng đời khép kín: Các skill nối nhau như thế nào?

```mermaid
flowchart TD
    U["Yêu cầu người dùng"] --> G0["using-superpowers\n(1% khả năng áp dụng là phải gọi trước)"]
    G0 -->|Tính năng mới / sáng tạo| B["brainstorming\nHỏi từng câu → Chốt hướng → Design Doc\nHARD-GATE: Cấm code trước khi duyệt"]
    B -->|Chỉ chuyển tiếp sang| P["writing-plans\nChia task nhỏ + Interfaces + Review Focus"]
    P --> W["using-git-worktrees\nTách worktree cô lập + chạy baseline test"]
    W -->|Nhiều task độc lập| SDD["subagent-driven-development\nSubagent mới mỗi task · Review 2 phán quyết\nVòng sửa tối đa 5 lượt"]
    W -->|Chạy 1 phiên trực tiếp| EP["executing-plans\nChạy tuần tự · Chung sổ progress.md\n1 vòng review cuối toàn nhánh"]
    SDD --> F["finishing-a-development-branch\nChạy full test → 3 lựa chọn tích hợp → Dọn worktree"]
    EP --> F

    G0 -->|Gặp bug / test đỏ| DBG["systematic-debugging\n4 pha tìm nguyên nhân gốc\nDừng hẳn sau 3 lần sửa thất bại"]
    DBG -->|3+ lỗi độc lập| PAR["dispatching-parallel-agents\nChạy nhiều subagent điều tra song song"]
```

---

## Giải thích cơ chế bên trong của 15 skill

### 1. Nhóm Cổng vào, Thiết kế & Lập kế hoạch
- **`using-superpowers`:** Đặt **quy tắc 1%** — hễ có dù chỉ 1% khả năng một skill phù hợp, agent phải gọi skill trước khi trả lời hay đọc file. Skill quy trình (`brainstorming`, `systematic-debugging`) luôn chạy trước skill kỹ thuật. Có thẻ `<SUBAGENT-STOP>` để worker con không tự kích hoạt vòng lặp này.
- **`brainstorming`:**
  - *Đọc codebase trước khi hỏi* để không hỏi những thứ code đã trả lời.
  - Hỏi **từng câu mở một** (không bày sẵn menu sớm để tránh dẫn dụ), xen kẽ đoạn tóm tắt 200–300 từ kiểm tra hiểu đúng.
  - Đưa 2–3 phương án kèm đánh đổi để bạn chọn *trước* khi viết Design Doc vào `docs/superpowers/specs/...`. Với dự án lớn, tự gọi subagent **builder-check** soi lỗ hổng thiết kế trước khi trình bạn.
  - **`<HARD-GATE>`:** Cấm viết 1 dòng code hay cài thư viện cho tới khi bạn duyệt bản thiết kế. Duyệt xong chỉ được chuyển sang `writing-plans`.
- **`writing-plans`:** Biên dịch Design Doc thành danh sách task tại `docs/superpowers/plans/...`, bắt buộc có: `Global Constraints`, `Review Focus` (5 ca biên ngầm gắn test vào task phụ trách) và `Interfaces: Consumes / Produces` (vì mỗi subagent chỉ đọc đúng task của mình). Ghi rõ chữ ký hàm và assertion nhưng **cấm chép nguyên thân hàm** và cấm ghi *"TBD"* hay *"handle edge cases"*.

### 2. Nhóm Thực thi, Cô lập & Tích hợp
- **`using-git-worktrees`:** Phát hiện xem đã ở trong worktree chưa (có kiểm tra bẫy submodule), ưu tiên tool gốc của harness rồi mới chạy `git worktree add` trong `.worktrees/` (bắt buộc kiểm `git check-ignore` trước để không commit nhầm), cài dependency và chạy test nền xanh trước khi bắt đầu.
- **`subagent-driven-development` (SDD):**
  - **Sổ cái bền vững (`.superpowers/sdd/<plan>/progress.md`):** Sống sót qua nén context, không bao giờ làm lại task đã xong.
  - **"Rulings, not stalls":** Chạy xuyên suốt không dừng hỏi vặt giữa các task; chi tiết nhỏ tự quyết theo Spec và ghi vào sổ `Ruling: <quyết định> — <lý do> — <rủi ro nếu sai>`. Chỉ dừng hỏi bạn ở 4 ranh giới cứng (phá hủy, bảo mật, tác động ngoài như push/merge, hoặc kế hoạch vỡ hẳn).
  - **Phân tầng model & Bàn giao qua file gọn:** Chỉ cắt đúng `task-brief` và file diff `BASE..HEAD` cho subagent (không đổ cả kế hoạch hay lịch sử chat). Worker bị cấm tự đẻ thêm subagent.
  - **Review 2 phán quyết:** Reviewer coi báo cáo của implementer là lời khai chưa kiểm chứng, tự đọc diff và chấm riêng *(1) Tuân thủ Spec* và *(2) Chất lượng code* (`Critical`/`Important`/`Minor` kèm `file:line`).
  - **Vòng sửa lỗi tối đa 5 vòng:** Lỗi `Minor` để cuối nhánh. Vòng 1–3 gọi lại implementer cũ; vòng 4–5 **đổi sang implementer mới toanh trên model mạnh hơn**; hết vòng 5 dừng vòng lặp để bộ điều phối phân xử (cấm phân xử sớm trước vòng 5). Cuối nhánh có 1 lượt review toàn nhánh + báo cáo đầy đủ mục *"Rulings I made"*.
- **`executing-plans`:** Dùng chung sổ `progress.md` với SDD nên có thể chuyển chế độ giữa chừng. Chạy `task-start` / `task-done` (chỉ đánh dấu xong khi test xanh), rồi 1 vòng review toàn nhánh + 1 lượt sửa TDD duy nhất.
- **`dispatching-parallel-agents`:** Chỉ dùng khi có 2–3+ lỗi/phân hệ **độc lập hoàn toàn** (không chung file/trạng thái) để tung nhiều subagent trong cùng 1 lượt.
- **`finishing-a-development-branch`:** Chạy full test (đỏ là dừng) → đưa đúng **3 lựa chọn** *(1. Merge local + chạy lại test sau merge trước khi xóa; 2. Push & tạo PR, giữ worktree để sửa review; 3. Giữ nhánh)*. Tùy chọn xóa bỏ (`discard`) không hiện trên menu — phải tự yêu cầu và gõ đúng chữ `'discard'`.

### 3. Nhóm Kỷ luật Cốt lõi & Meta
- **`test-driven-development`:** Luật sắt `NO PRODUCTION CODE WITHOUT A FAILING TEST FIRST`. Code lỡ viết trước test phải **xóa sạch hoàn toàn** (không giữ làm tham khảo), viết test đỏ → xác nhận đỏ đúng lý do → viết code tối thiểu cho xanh → chạy full test suite → refactor.
- **`systematic-debugging`:** Luật sắt `NO FIXES WITHOUT ROOT CAUSE INVESTIGATION FIRST`. Đi đủ 4 pha: *Điều tra gốc rễ & truy ngược dữ liệu → So sánh mẫu đang chạy đúng → Thử 1 giả thuyết / 1 biến duy nhất → Viết test tái hiện rồi sửa 1 chỗ*. **Luật dừng kiến trúc:** Sửa **3 lần vẫn lỗi → DỪNG HẲN**, không thử lần 4; trao đổi lại kiến trúc gốc với bạn.
- **`verification-before-completion`:** Luật sắt `NO COMPLETION CLAIMS WITHOUT FRESH VERIFICATION EVIDENCE`. Cấm dùng từ đoán mò (*"should"*, *"probably"*, *"Done!"*) trước khi tự chạy lệnh kiểm chứng mới nhất và đọc đủ output + exit code.
- **`requesting-code-review` & `receiving-code-review`:** Review luôn gửi bằng diff sạch không kèm lịch sử chat. Khi nhận góp ý, **cấm tuyệt đối lời nịnh sáo** (*"You're absolutely right!"*, *"Great point!"*) — phải kiểm chứng lại trên codebase, đánh giá YAGNI và trả lời thuần kỹ thuật. Nếu có mục góp ý mơ hồ, dừng hỏi rõ hết trước khi sửa bất kỳ mục nào.
- **`writing-skills`:** Áp dụng TDD cho chính tài liệu skill: chạy kịch bản gây áp lực (gộp 3+ áp lực) trên subagent *chưa có skill* để thu câu ngụy biện thật (RED) → viết skill bịt đúng lỗ hổng (GREEN) → lặp lại (REFACTOR). Khuyến cáo: `description` chỉ ghi điều kiện kích hoạt, **không tóm tắt quy trình** để tránh agent lười đọc `SKILL.md`.
- **`diagnosing-superpowers`:** Khám nghiệm chỉ đọc khi một phiên chạy bị lỗi/tốn kém: tung **7 subagent phân tích song song** (`skill-timeline`, `plan-adherence`, `repeated-work`, `stumbles`, `quality-evidence`, `request-conflicts`, `cost-and-time`), loại mọi nhận định thiếu `path:line`, xuất `report.md`.

---

## Ví dụ thực tế: Chuyện gì xảy ra khi bạn nói *"Thêm tính năng xuất báo cáo PDF"*?
1. Agent **không nhảy vào viết code** — `brainstorming` đọc cấu trúc project trước, rồi hỏi bạn từng câu một (mẫu báo cáo cần cột nào, chạy phía server hay browser, dữ liệu lớn cỡ nào).
2. Sau khi bạn duyệt bản thiết kế, `writing-plans` tách ra 4 task nhỏ kèm hợp đồng `Consumes/Produces` và ca biên.
3. `using-git-worktrees` tách nhánh riêng chạy test nền xanh; `subagent-driven-development` giao từng task cho implementer viết test đỏ trước rồi mới code, reviewer soi 2 lớp Spec + Quality.
4. Xong cả 4 task, chạy review toàn nhánh, liệt kê mọi quyết định nhỏ đã tự xử lý (*Rulings I made*), rồi `finishing-a-development-branch` hỏi bạn chọn Merge local, Tạo PR hay Giữ nhánh.

## Cài đặt & Bắt đầu nhanh

- **Trên Antigravity / Claude Code (khuyên dùng):** Cài plugin `superpowers` qua **Plugins Manager / Marketplace** (hoặc `/plugin install superpowers`).
- **Đa nền tảng (CLI mở):**
  ```bash
  npx skills add obra/superpowers
  ```
- **Gọi thử ngay:** Nói *"Mình có ý tưởng tính năng mới muốn thiết kế"* (tự kích hoạt `brainstorming`) hoặc *"Giúp mình tìm hiểu tại sao lỗi này xảy ra"* (tự kích hoạt `systematic-debugging`).

---
[← Quay về danh sách Skill](../README.md) · [Xem tiếp: Agent Skills →](agent-skills.md) · [Cách ghép Superpowers + Agent Skills →](../guides/combining-skills.md)
