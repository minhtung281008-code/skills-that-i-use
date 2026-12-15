# 01 — Superpowers & Agent Skills: Cơ Chế Hoạt Động và Cách Phối Hợp

> Cả **Superpowers** (15 skill) và **Agent Skills của Addy Osmani** (26 skill) đều giúp AI viết phần mềm tốt hơn, nhưng chúng giải quyết **hai gốc rễ hoàn toàn khác nhau**. Hiểu đúng cơ chế của từng bộ giúp bạn kết hợp chúng thành một dây chuyền mạnh mà không bị lặp quy trình hay xung đột.

---

## Phần 1: Superpowers (15 skill) — "Hệ điều hành kỷ luật" cho Coding Agent

### 1.1. Nỗi đau mà Superpowers giải quyết
Khi làm tác vụ dài hoặc bị thúc tiến độ, LLM có xu hướng tự hợp lý hóa để đi đường tắt: *"bài này đơn giản, khỏi viết test trước"*, *"code này có vẻ đúng rồi, khỏi chạy lại test"*, *"sửa luôn không cần tìm nguyên nhân gốc"*. Khi hội thoại dài ra và bị nén context, agent còn dễ quên việc đã làm hoặc tự lặp lại công việc.

Superpowers khắc phục bằng 3 cơ chế cứng:
1. **Luật Sắt (Iron Laws) & Cổng Chặn (Hard Gates):** Các quy tắc không có ngoại lệ (*"vi phạm câu chữ là vi phạm tinh thần"*).
2. **Bảng Chống Tự Biện Minh (Anti-Rationalization Tables):** Liệt kê thẳng những câu ngụy biện mà model hay tự nghĩ ra (rút ra từ các bài test gây áp lực lên subagent) để chặn trước.
3. **Trạng thái lưu trên đĩa & Ngữ cảnh cô lập:** Ghi nhật ký tiến độ ra file `.superpowers/sdd/<plan>/progress.md` và tách từng task cho subagent mới toanh để không bị mục context.

### 1.2. Vòng đời khép kín của Superpowers

Superpowers không phải các skill rời rạc mà là một **máy trạng thái nối đuôi nhau**:

```mermaid
flowchart TD
    U["Yêu cầu người dùng"] --> G0["using-superpowers\n(1% khả năng áp dụng là phải gọi trước)"]
    G0 -->|Tính năng mới / sáng tạo| B["brainstorming\nHỏi từng câu → Chốt phương án → Viết Design Doc\nHARD-GATE: Cấm viết code trước khi duyệt"]
    B -->|Chỉ chuyển tiếp sang| P["writing-plans\nBiên dịch spec thành từng task nhỏ\ncó Interfaces + Review Focus + bước RED/GREEN"]
    P --> W["using-git-worktrees\nTạo nhánh/worktree cô lập + chạy baseline test"]
    W -->|Nhiều task độc lập| SDD["subagent-driven-development\nSubagent mới cho mỗi task\nReview 2 phán quyết + Vòng sửa tối đa 5 lần"]
    W -->|Chạy trực tiếp 1 phiên| EP["executing-plans\nChạy tuần tự trong phiên hiện tại\nDùng chung sổ progress.md + 1 vòng review cuối"]
    SDD --> F["finishing-a-development-branch\nChạy full test → 3 lựa chọn tích hợp → Dọn worktree an toàn"]
    EP --> F

    G0 -->|Gặp bug / test đỏ| DBG["systematic-debugging\n4 pha tìm nguyên nhân gốc\nLuật dừng kiến trúc sau 3 lần sửa thất bại"]
    DBG -->|3+ lỗi độc lập| PAR["dispatching-parallel-agents\nTách nhiều subagent điều tra song song"]
```

### 1.3. Giải thích cơ chế từng skill trong Superpowers

#### Nhóm Thiết kế & Lập kế hoạch
- **`using-superpowers` (Cổng gác đầu vào):** Đặt quy tắc **1%** — chỉ cần có 1% khả năng một skill phù hợp, agent **phải** gọi skill đó trước khi trả lời hay đọc file. Skill quy trình (`brainstorming`, `systematic-debugging`) luôn chạy trước skill kỹ thuật. Có thẻ `<SUBAGENT-STOP>` để worker subagent không tự kích hoạt vòng lặp này gây rối bộ điều phối.
- **`brainstorming` (Khám phá & Cổng duyệt thiết kế):**
  - *Đọc codebase trước khi hỏi* để không hỏi những thứ code đã trả lời sẵn.
  - Hỏi **từng câu mở một** (tránh bày sẵn menu đáp án sớm vì dễ dẫn dụ người dùng), xen kẽ các đoạn tóm tắt 200–300 từ để kiểm tra xem hai bên đã hiểu khớp nhau chưa.
  - Đưa ra 2–3 hướng tiếp cận kèm đánh đổi để người dùng chọn *trước* khi viết tài liệu thiết kế vào `docs/superpowers/specs/YYYY-MM-DD-<topic>-design.md`.
  - Với dự án lớn, tự gọi subagent **builder-check** rà lỗi thiết kế trước khi trình người dùng.
  - **Hard Gate:** Cấm viết code, dựng khung hay cài thư viện cho tới khi người dùng duyệt rõ bản thiết kế. Duyệt xong chỉ được gọi tiếp `writing-plans`.
- **`writing-plans` (Trình biên dịch Spec thành Task):**
  - Xuất kế hoạch ra `docs/superpowers/plans/...` kèm các khối bắt buộc: `Global Constraints` (chép nguyên giá trị từ spec), `Review Focus` (5 ca biên ngầm dễ sót, gắn test vào từng task phụ trách) và mục `Interfaces: Consumes / Produces` cho mỗi task (vì subagent thực thi chỉ thấy đúng task của mình).
  - Yêu cầu đủ rõ về chữ ký hàm và assertion nhưng **không chép nguyên thân hàm** (kế hoạch dài hơn code là sai). Cấm các cụm lười biếng như *"TBD"* hay *"handle edge cases"*. Tự kiểm tra 5 điểm rồi mới xin duyệt chế độ chạy (`subagent-driven-development` hay `executing-plans`).

#### Nhóm Thực thi, Cô lập & Tích hợp
- **`using-git-worktrees`:** Kiểm tra xem đã ở trong worktree chưa (có bẫy submodule vì submodule cũng có `GIT_DIR != GIT_COMMON`), ưu tiên tool gốc của harness trước rồi mới fallback sang `git worktree add` trong `.worktrees/` (bắt buộc kiểm tra `git check-ignore` trước để không commit nhầm cả thư mục worktree), cài dependency và chạy test nền để chắc chắn điểm xuất phát đang xanh.
- **`subagent-driven-development` (Điều phối đa subagent):**
  - **Sổ cái bền vững (`progress.md`):** Mọi trạng thái task đều ghi qua script `sdd-workspace` nên kể cả bị nén context cũng không làm lại việc cũ.
  - **Nguyên tắc "Rulings, not stalls":** Chạy liên tục không dừng hỏi vặt giữa các task. Nếu gặp chi tiết nhỏ còn mơ hồ, bộ điều phối tự quyết dựa trên Spec và ghi vào sổ `Ruling: <quyết định> — <lý do> — <chi phí nếu sai>`. Chỉ dừng hỏi người dùng ở 4 ranh giới cứng: thao tác phá hủy, nhạy cảm bảo mật, tác động bên ngoài (push/merge/publish), hoặc kế hoạch hỏng hoàn toàn.
  - **Phân tầng model rõ ràng:** Model rẻ cho task cơ học 1–2 file; model tầm trung trở lên cho implementer & reviewer; model mạnh nhất cho kiến trúc và review toàn nhánh; tự động nâng cấp model ở vòng sửa lỗi thứ 4–5.
  - **Bàn giao qua file gọn nhẹ:** Không ném cả bản kế hoạch hay lịch sử chat cho subagent — chỉ trích đúng `task-brief` và `review-package` (`BASE..HEAD`). Worker bị cấm đẻ thêm subagent con.
  - **Review 2 phán quyết (Two-Verdict Review):** Reviewer đọc diff một lần (coi báo cáo của implementer là lời khai chưa kiểm chứng) và chấm tách biệt 2 phần: *(1) Tuân thủ Spec* (thiếu/thừa/hiểu sai) và *(2) Chất lượng code* (`Critical` / `Important` / `Minor` kèm `file:line`).
  - **Vòng lặp sửa lỗi giới hạn 5 vòng (5-Round Capped Fix Loop):** Lỗi `Minor` bỏ qua để xử lý cuối nhánh. Vòng 1–3 gọi lại implementer cũ; vòng 4–5 thay bằng **implementer mới toanh trên model mạnh hơn**; hết vòng 5 phải dừng vòng lặp để bộ điều phối tự phân xử (cấm tự phân xử sớm trước vòng 5). Cuối nhánh có 1 lượt review toàn nhánh + 1 đợt sửa gom, rồi trình bày đầy đủ danh sách *"Rulings I made"* cho người dùng.
- **`executing-plans` (Chạy trực tiếp 1 phiên):** Dùng chung sổ `progress.md` với SDD nên có thể chuyển đổi qua lại giữa chừng. Nạp sẵn TDD, chạy cặp script `task-start` / `task-done` (chỉ ghi hoàn thành khi test xanh), rồi cuối cùng gọi 1 reviewer mới trên model mạnh nhất + 1 lượt sửa TDD duy nhất.
- **`dispatching-parallel-agents`:** Chỉ kích hoạt khi có 2–3 lỗi/phân hệ **thực sự độc lập** (không chung file, không chung trạng thái) để bung nhiều subagent trong cùng 1 lượt gọi.
- **`finishing-a-development-branch`:** Chạy full test (đỏ là dừng), rồi đưa đúng **3 lựa chọn** cho nhánh thường *(1. Merge local + chạy lại test sau merge trước khi xóa nhánh; 2. Push & mở PR, giữ worktree để sửa theo review; 3. Giữ nguyên nhánh)* hoặc **2 lựa chọn** nếu đang ở Detached HEAD. Tùy chọn xóa bỏ (`discard`) **không hiện trên menu** — chỉ chạy khi người dùng tự yêu cầu và gõ chính xác chữ `'discard'`. Không bao giờ dùng `--force` khi còn file chưa lưu.

#### Nhóm Kỷ luật Cốt lõi (TDD, Debug, Xác minh, Review)
- **`test-driven-development`:** Luật sắt `NO PRODUCTION CODE WITHOUT A FAILING TEST FIRST`. Nếu lỡ viết code trước test → **xóa sạch code đó** (không giữ lại để "tham khảo"), viết test đỏ trước, xác nhận nó fail đúng lý do rồi mới viết code tối thiểu cho xanh và chạy full test suite.
- **`systematic-debugging`:** Luật sắt `NO FIXES WITHOUT ROOT CAUSE INVESTIGATION FIRST`. Đi đủ 4 pha: *(1) Điều tra gốc rễ & truy ngược luồng dữ liệu* → *(2) So sánh mẫu đang chạy đúng trong repo* → *(3) Đặt 1 giả thuyết cụ thể, thử 1 biến duy nhất* → *(4) Viết test tái hiện lỗi rồi sửa đúng 1 chỗ*. **Luật dừng kiến trúc:** Nếu sửa 3 lần vẫn lỗi → **DỪNG HẲN**, không thử lần 4; đó là dấu hiệu hỏng kiến trúc, phải trao đổi lại với người dùng.
- **`verification-before-completion`:** Luật sắt `NO COMPLETION CLAIMS WITHOUT FRESH VERIFICATION EVIDENCE`. Cấm dùng các từ đoán mò (*"should"*, *"probably"*, *"seems"*) hoặc báo *"Done!"* trước khi tự chạy lệnh kiểm chứng mới nhất và đọc đủ output + exit code.
- **`requesting-code-review` & `receiving-code-review`:** Gửi review luôn dùng ngữ cảnh sạch (chỉ đưa diff `BASE..HEAD` + yêu cầu, không đưa lịch sử chat). Khi nhận góp ý review, **cấm tuyệt đối lời nịnh sáo rỗng** (*"You're absolutely right!"*, *"Great point!"*) — bắt buộc đọc → kiểm chứng lại trên codebase → đánh giá YAGNI → phản hồi thuần kỹ thuật. Nếu các mục góp ý có điểm mơ hồ, phải hỏi làm rõ hết *trước* khi sửa bất kỳ mục nào vì chúng có thể ảnh hưởng chéo nhau.

#### Nhóm Meta (Viết Skill & Khám nghiệm phiên lỗi)
- **`writing-skills`:** Áp dụng TDD cho chính tài liệu skill! Muốn viết hoặc sửa skill phải chạy kịch bản gây áp lực (gộp 3+ áp lực: gấp thời gian + chi phí chìm + mệt mỏi) trên subagent *chưa có skill* để thu câu ngụy biện thật (RED) → viết skill chặn đúng lỗ hổng đó (GREEN) → bịt tiếp kẽ hở mới (REFACTOR). Lưu ý quan trọng: `description` chỉ mô tả *khi nào kích hoạt*, **tuyệt đối không tóm tắt quy trình** để tránh agent đọc mô tả rồi lười không mở `SKILL.md`.
- **`diagnosing-superpowers`:** Chỉ đọc, không tự đề xuất sửa skill. Khi một phiên chạy bị lặp việc, tốn tiền hoặc lệch kế hoạch, nó tung **7 subagent phân tích song song** (`skill-timeline`, `plan-adherence`, `repeated-work`, `stumbles`, `quality-evidence`, `request-conflicts`, `cost-and-time`), loại bỏ mọi nhận định không có trích dẫn `path:line` và xuất báo cáo `report.md` (có thể xuất gói log đã lọc sạch bí mật để báo bug).

---

## Phần 2: Addy Osmani's Agent Skills (26 skill) — "Chuẩn kỹ sư Senior toàn vòng đời"

### 2.1. Nỗi đau mà Agent Skills giải quyết
Superpowers giữ cho agent đi đúng kỷ luật, nhưng **không dạy agent chuyên môn kỹ thuật sâu** về thiết kế giao diện WCAG 2.2 AA, tối ưu Core Web Vitals, chống lỗ hổng OWASP/LLM, thiết kế API bền vững, di trú database không downtime hay quản lý Error Budget lúc ra mắt sản phẩm.

Addy Osmani đóng gói 26 skill theo 6 pha (`DEFINE → PLAN → BUILD → VERIFY → REVIEW → SHIP`), xoay quanh **6 hành vi nền bắt buộc** trong `using-agent-skills`:
1. *Nêu rõ giả định* (`ASSUMPTIONS I'M MAKING...`) để user chỉnh ngay nếu sai.
2. *Xử lý mơ hồ chủ động* (dừng lại, chỉ tên xung đột, nêu đánh đổi).
3. *Phản biện khi cần* (không hùa theo yêu cầu bất hợp lý).
4. *Ép sự đơn giản* (viết 1.000 dòng cho việc 100 dòng làm được là thất bại).
5. *Kỷ luật phạm vi* (không tự ý dọn dẹp code không liên quan).
6. *Kiểm chứng dựa trên Definition of Done*.

### 2.2. Những skill có cơ chế độc đáo nhất đáng hiểu sâu

| Skill | Bài toán nó giải | Cơ chế hoạt động thực sự bên trong |
| :--- | :--- | :--- |
| **`interview-me`** | User nói mơ hồ hoặc chạy theo buzzword (*"scalable"*, *"clean"*) thay vì nhu cầu thật | Mở đầu bằng 1 câu `HYPOTHESIS` + `CONFIDENCE: ~X%`. Hỏi **từng câu một**, mỗi câu kèm sẵn `GUESS:` + lý do (vì user phản ứng với đoán sai nhanh hơn tự nghĩ từ đầu). Dùng câu hỏi sắc *"Nếu không phải giải thích với ai, bạn thực sự muốn gì?"*. Chốt bằng bản tóm tắt 6 dòng (bắt buộc có `Out of scope`), đòi xác nhận rõ ràng (từ chối *"tùy bạn"*), đạt ngưỡng **95%** (*"đoán trước được phản ứng của user cho 3 câu hỏi tiếp theo"*) rồi **dừng lượt ngay lập tức** không tự động làm tiếp. |
| **`idea-refine`** | Ý tưởng còn thô, thiếu góc nhìn thay thế | 2 pha phân kỳ → hội tụ: viết lại thành `"How Might We..."` → tạo **5–8 biến thể** qua 7 lăng kính (*đảo ngược, gỡ ràng buộc, đổi tệp người dùng, ghép đôi, tối giản, bản 10x, góc nhìn chuyên gia*) → ép chọn 2–3 hướng, chấm Painkiller vs Vitamin và xuất 1 trang có mục trọng tâm **"Not Doing (and Why)"**. |
| **`spec-driven-development`** | Tính năng lớn bị phình phạm vi khi đang code | Nếu yêu cầu ôm nhiều năng lực độc lập, lập `spec/capability-map.md` (đồ thị module không vòng lặp) trước rồi mới viết `SPEC-<module>.md`. Định nghĩa ranh giới 3 tầng (`Always / Ask first / Never`). Sau khi ship, thay đổi mới viết thành **Delta Spec** riêng (`proposed → implemented`) chứ không sửa đè bản spec gốc trước khi ship. |
| **`constraint-driven-development`** | AI viết nhanh hơn tốc độ người đọc review và hay "gian lận" để test xanh (thêm `@ts-ignore`, xóa test, hạ ngưỡng coverage) | Tạo hợp đồng `CONSTRAINTS.md` tại gốc repo gồm: **Lớp Sàn (Floor)** cấm tuyệt đối comment tắt lỗi, stub rỗng, `catch {}` rỗng, xóa test không lý do; **Lớp Đo bằng Tool thật** (`tsc`, `eslint`, `Semgrep`, `gitleaks --redact`, `Lighthouse`, `axe-core`, `Stryker`) chia theo ngân sách thời gian (`check:fast <5s`, `check:task <90s`, `check:full` CI); **Ratchet** (ghi nhận mức hiện tại, chỉ cho đi lên không cho tụt); **Ngoại lệ có hạn dùng** (mặc định 90 ngày, có chủ sở hữu). Rà diff để bắt 5 chiêu gian lận của agent. |
| **`doubt-driven-development`** | Agent tự tin quá mức ở các quyết định khó sửa (auth, concurrency, migration) | Chạy **ngay giữa quá trình làm** (chỉ từ phiên chính, không chạy trong subagent): tách riêng `ARTIFACT + CONTRACT` (**xóa sạch lập luận và kết luận của tác giả** để tránh thiên kiến xác nhận) → đưa cho reviewer ngữ cảnh sạch với prompt đối kháng (*"Giả định tác giả đang quá tự tin. Chỉ tìm lỗi, không khen"*) → **bắt buộc mời phản biện chéo hãng model** (Gemini CLI / Codex CLI chạy trong sandbox chỉ đọc) → phân loại kết quả theo thứ tự ưu tiên, giới hạn tối đa **3 vòng**. Có cơ chế phát hiện *"Doubt Theater"* (2 vòng đều có góp ý lớn nhưng 0 mục được tiếp thu → dừng và báo user). |
| **`source-driven-development`** | AI bịa API hoặc dùng cú pháp cũ theo trí nhớ huấn luyện | 4 bước `DETECT` (đọc đúng phiên bản trong `package.json`/`pyproject.toml`) → `FETCH` (đọc đúng trang tài liệu chính thức) → `IMPLEMENT` → `CITE` (gắn URL sâu có `#anchor` hoặc ghi rõ `UNVERIFIED`). Xếp hạng 4 tầng nguồn chính thống, **cấm** dùng Stack Overflow và blog bên thứ ba làm nguồn gốc; coi tài liệu tải về là dữ liệu không đáng tin để chống prompt injection. |
| **`context-engineering`** | Hội thoại dài làm agent mờ trí nhớ ("lost in the middle") | Phân cấp 5 tầng ưu tiên context (Rules → Spec → File nguồn <2.000 dòng → Lỗi cụ thể → Lịch sử chat). Quy định rõ thứ tự cắt bỏ (*cắt trước*: lần thử sai, log dài; *giữ tới cuối*: định nghĩa task, lỗi đang sửa, ràng buộc cứng), sắp xếp quy tắc ổn định ở đầu và tập file đang sửa ở cuối, kèm hợp đồng bàn giao 5 mục để khởi động lại phiên mới sạch sẽ. |
| **`code-review-and-quality`** | Review hời hợt, chỉ soi format | Review theo **5 trục** (Correctness, Readability, Architecture, Security, Performance) theo chuẩn Google (*duyệt khi giúp sức khỏe code tốt lên rõ rệt, không đòi hoàn hảo*). Điểm sáng: **Thí nghiệm đột biến (Mutation Experiment)** — thử đảo ngược 1 điều kiện mới thêm trong diff và chạy test; nếu test vẫn xanh nghĩa là đang thiếu test case thật! |
| **`shipping-and-launch`** | Đẩy tính năng lên production thiếu rào chắn | Checklist 6 miền + vòng đời Feature Flag (OFF → Internal → Canary 5% → 25/50/100% → xóa flag sau 2 tuần) + **Ngưỡng Rollback định lượng** (lỗi >2× nền, P95 tăng >50%, lỗi JS >0.1% phiên → rollback ngay) + **Cổng Error Budget** (cạn ngân sách lỗi = đóng băng tính năng). |

### 2.3. Các cụm chuyên môn còn lại trong Agent Skills
- **Lập kế hoạch & Git (`planning-and-task-breakdown`, `git-workflow-and-versioning`):** Cắt lát dọc (vertical slice), chia task tối đa ~5 file, lưu `tasks/plan.md` không ghi đè kế hoạch chưa xong; trunk-based dev, commit nguyên tử ~100 dòng, SemVer gắn tag và changelog sạch.
- **Tối giản, Debug & TDD (`code-simplification`, `debugging-and-error-recovery`, `test-driven-development`, `incremental-implementation`):** Áp dụng nguyên tắc *Chesterton's Fence* (xem `git blame` hiểu tại sao code tồn tại trước khi rút gọn), quy tắc 500 dòng (trên 500 dòng dùng codemod/AST); cây quyết định bắt lỗi không tái hiện được + `git bisect` + coi stack trace là dữ liệu không đáng tin; kiểm thử theo *DAMP hơn DRY*, *Test trạng thái thay vì tương tác*, thứ tự ưu tiên *Real > Fake > Stub > Mock*.
- **Frontend, Trình duyệt & Accessibility (`frontend-ui-engineering`, `accessibility-engineering`, `browser-testing-with-devtools`):** Thang chọn state (`useState` → URL → React Query → store), bảng chống giao diện kiểu AI; kiểm định WCAG 2.2 AA bắt buộc kết hợp tool (`axe-core`/`pa11y`) + **kiểm tra thủ công bàn phím, VoiceOver/NVDA và zoom 200%**; chạy Chrome DevTools MCP ở chế độ `--isolated` và phòng thủ prompt injection từ DOM trình duyệt.
- **API, Bảo mật & Hiệu năng (`api-and-interface-design`, `security-and-hardening`, `performance-optimization`):** Chuẩn hóa lỗi `APIError`, `Idempotency-Key`; mô hình đe dọa STRIDE, phòng thủ SSRF, OWASP Top 10 cho LLM (`LLM01–LLM10`); tối ưu hiệu năng theo vòng `MEASURE → IDENTIFY → FIX → VERIFY → GUARD` với **luật Keep/Revert cứng** (không cải thiện rõ trên nhiễu đo = **revert ngay**).
- **Vận hành, Di trú & Tài liệu (`observability-and-instrumentation`, `ci-cd-and-automation`, `deprecation-and-migration`, `documentation-and-adrs`):** Cảnh báo theo triệu chứng người dùng (không cảnh báo theo nguyên nhân), di trú DB không downtime 5 bước (*Expand → Dual-Write → Batch Backfill → Switch Reads → Contract*), và phát hiện tài liệu bị lệch code bằng `git merge-base --is-ancestor`.

---

## Phần 3: So sánh & Công thức kết hợp không xung đột

Nếu cài cả hai bộ mà không quy định vai trò, chúng sẽ **dẫm chân nhau**: cả hai đều có `test-driven-development`, cả hai đều có bước hỏi/viết spec (`brainstorming` vs `spec-driven-development`) và bước lập kế hoạch (`writing-plans` vs `planning-and-task-breakdown`).

### So sánh nhanh hai triết lý

| Khía cạnh | **Superpowers** | **Agent Skills (Addy Osmani)** |
| :--- | :--- | :--- |
| **Vai trò cốt lõi** | **Động cơ thực thi & Kỷ luật hành vi** (chặn agent đi đường tắt) | **Tay nghề kỹ sư Senior** (chất lượng chuyên môn từ đầu đến production) |
| **Cách vận hành** | Dây chuyền khép kín nối tiếp nhau | Thư viện mô-đun, chọn theo pha SDLC |
| **Mức tự chủ** | Tự chạy xuyên suốt trong lúc code (*Rulings, not stalls*), chỉ hỏi ở các cổng lớn | Hay dừng xin xác nhận ở bước chốt ý định, spec và phản biện chéo model |
| **Cơ chế cưỡng chế** | Luật sắt (*xóa code viết trước test*), bảng chống ngụy biện, vòng sửa 5 lượt | Hợp đồng `CONSTRAINTS.md` gắn tool ngoài, kiểm chứng URL tài liệu, ngưỡng số |

### Công thức ghép đôi sạch nhất: "Động cơ Superpowers + Tay nghề Agent Skills"

1. **Thiết lập nền 1 lần cho repo (Agent Skills):** Chạy `constraint-driven-development` (`CONSTRAINTS.md`) + `context-engineering` (`CLAUDE.md`/`AGENTS.md`). Mọi planner và reviewer của Superpowers sau đó đều tự hưởng hàng rào đo đạc thật.
2. **Chốt bài toán & Thiết kế (Chọn ĐÚNG 1 đường):**
   - *Chưa rõ mình thực sự muốn gì?* → Chạy `interview-me` (đến 95%) → tùy chọn `idea-refine`.
   - *Đã rõ hướng, cần chốt thiết kế chi tiết?* → Chạy `brainstorming` của Superpowers *(không chạy thêm `spec-driven-development` cho cùng tính năng; chỉ mượn Capability Map nếu dự án nhiều module)*.
3. **Lập kế hoạch:** Dùng `writing-plans` của Superpowers (tương thích trực tiếp với sổ `progress.md` và script chạy task), kết hợp tư duy cắt lát dọc ≤5 file/task của Agent Skills.
4. **Thực thi:** Dùng `using-git-worktrees` → `subagent-driven-development` (hoặc `executing-plans`) cùng Luật Sắt TDD của Superpowers làm khung chạy; nạp kèm các skill chuyên môn mà Superpowers không có: `source-driven-development`, `frontend-ui-engineering`, `api-and-interface-design`, `security-and-hardening`, `performance-optimization`.
   - *Lưu ý quan trọng:* Chỉ gọi `doubt-driven-development` từ **phiên chính** cho quyết định rủi ro cao — tuyệt đối không gọi bên trong subagent thực thi của Superpowers.
5. **Review & Đưa lên Production:** Dùng review 2 phán quyết + `receiving-code-review` của Superpowers kết hợp 5 trục + thí nghiệm đột biến của `code-review-and-quality` và `code-simplification` → tích hợp nhánh bằng `finishing-a-development-branch` → đưa ra production bằng `ci-cd-and-automation`, `observability-and-instrumentation` và `shipping-and-launch`.

---
[← Quay về trang chủ](../README.md) · [Tiếp theo: 02 — Hệ thống Đa tác tử →](02-da-tac-tu-swarm-workflow-paperclip.md)
