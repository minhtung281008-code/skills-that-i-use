# Agent Skills (Addy Osmani)

> **Một câu hiểu ngay:** Bộ 26 skill đóng gói tay nghề kỹ sư Senior/Staff toàn vòng đời phần mềm (`DEFINE → PLAN → BUILD → VERIFY → REVIEW → SHIP`) — từ phỏng vấn chốt ý định thật, hợp đồng chất lượng `CONSTRAINTS.md`, phản biện chéo model đến bảo mật OWASP, WCAG 2.2 AA và rollback trên production.

| Thông tin | Chi tiết |
| :--- | :--- |
| **Nguồn gốc** | [addyosmani/agent-skills](https://github.com/addyosmani/agent-skills) (26 skill) |
| **Giải quyết nỗi đau gì** | AI có thể code rất nhanh nhưng thiếu chiều sâu kỹ thuật thực chiến: dễ gian lận để test xanh (`@ts-ignore`), bịa API lỗi thời, bỏ qua bảo mật/hiệu năng/accessibility và đẩy lên production không có lưới an toàn. |
| **Cơ chế lõi** | **6 hành vi nền bắt buộc** + **Hợp đồng đo bằng tool thật** (`CONSTRAINTS.md`) + **Phản biện chéo hãng model** + **Chuẩn định lượng ở mọi pha**. |
| **Khi nào dùng** | Dự án sản phẩm thật cần độ bền cao, thiết lập chuẩn chất lượng cho repo, thiết kế API/UI/DB migration, audit bảo mật/hiệu năng hoặc chuẩn bị phát hành production. |

---

## 6 Pha SDLC & 6 Hành vi nền bắt buộc (`using-agent-skills`)

```mermaid
flowchart LR
    P1["1. DEFINE\ninterview-me\nidea-refine\nspec-driven"] --> P2["2. PLAN\nplanning\nconstraints\ncontext-eng"]
    P2 --> P3["3. BUILD\nincremental\ntdd · source-driven\nfrontend · api"]
    P3 --> P4["4. VERIFY\ndebugging\ndevtools · a11y\nperf · security"]
    P4 --> P5["5. REVIEW\ncode-review\ncode-simplification\ndoubt-driven"]
    P5 --> P6["6. SHIP\nci-cd · observability\nmigration · docs\nshipping-and-launch"]
```

Mọi skill trong bộ này đều vận hành trên 6 nguyên tắc cứng:
1. **Nêu rõ giả định (`ASSUMPTIONS I'M MAKING...`):** Cho người dùng chỉnh ngay trước khi đi sai hướng.
2. **Xử lý mơ hồ chủ động:** Dừng lại, gọi tên điểm xung đột, trình bày đánh đổi và chờ quyết định.
3. **Phản biện khi cần:** Chống nịnh bợ, chỉ rõ cái giá phải trả nếu yêu cầu có vấn đề.
4. **Ép sự đơn giản:** Viết 1.000 dòng cho việc 100 dòng làm xong là thất bại.
5. **Kỷ luật phạm vi:** Sửa đúng chỗ cần sửa; thấy lỗi cũ bên cạnh chỉ báo `NOTICED BUT NOT TOUCHING:`, không tự ý refactor lan man.
6. **Kiểm chứng theo Definition of Done:** Không bao giờ mặc định code chạy đúng.

---

## Giải thích cơ chế những skill "đắt giá" nhất trong bộ

### 1. Chốt bài toán & Đặc tả (`interview-me`, `idea-refine`, `spec-driven-development`)
- **`interview-me` (Khai thác ý định thật — "Muốn" vs "Nghĩ mình nên muốn"):**
  - Mở đầu bằng 1 câu `HYPOTHESIS` + `CONFIDENCE: ~X%`. Hỏi **từng câu một**, mỗi câu kèm sẵn **`GUESS:` + lý do** (vì người dùng sửa một phỏng đoán sai nhanh hơn nhiều so với tự nghĩ từ đầu).
  - Hễ nghe từ khóa sáo (*"scalable"*, *"clean"*, *"enterprise"*), tung câu hỏi chốt: *"Nếu không phải giải thích với ai, bạn thực sự muốn gì?"*
  - Dừng khi đạt bài kiểm tra **95%**: *"Mình có thể đoán trước phản ứng của user cho 3 câu hỏi tiếp theo không?"* → tóm tắt 6 dòng bắt buộc có **`Out of scope`**, đòi xác nhận rõ (từ chối *"tùy bạn"*), rồi **dừng lượt ngay lập tức**.
- **`idea-refine`:** Chạy 2 pha phân kỳ → hội tụ: viết lại thành `"How Might We..."` → sinh **5–8 biến thể** qua 7 lăng kính (*đảo ngược, bỏ ràng buộc, đổi tệp người dùng, ghép đôi, tối giản, bản 10x, góc nhìn chuyên gia*) → ép chọn 2–3 hướng, chấm *Painkiller vs Vitamin* và xuất 1 trang có mục trọng tâm **"Not Doing (and Why)"**.
- **`spec-driven-development`:** Nếu tính năng ôm nhiều năng lực độc lập, vẽ `spec/capability-map.md` (đồ thị module không vòng lặp) trước khi viết từng `SPEC-<module>.md` với ranh giới 3 tầng (`Always / Ask first / Never`). Sau khi ship, thay đổi mới viết thành **Delta Spec** riêng chứ không sửa đè bản gốc.

### 2. Hàng rào Chất lượng & Phản biện (`constraint-driven-development`, `doubt-driven-development`, `source-driven-development`)
- **`constraint-driven-development` (Chặn AI hạ chuẩn để qua test):**
  - Tạo hợp đồng `CONSTRAINTS.md` tại gốc repo gồm 4 lớp:
    1. **Lớp Sàn (Floor):** Cấm tuyệt đối thêm comment tắt lỗi (`@ts-ignore`, `eslint-disable`, `# noqa`, `nosemgrep`), stub rỗng, `catch {}` rỗng, xóa/skip test không lý do.
    2. **Lớp Tool thật theo ngân sách thời gian:** Gắn `tsc`/`mypy`, `eslint`/`ruff`, `Semgrep`, `gitleaks --redact`, `Lighthouse`, `axe-core`, `Stryker` vào `check:fast` (<5s), `check:task` (<90s), `check:full` (CI).
    3. **Ratchet (Chỉ lên không xuống):** Ghi nhận mức hiện tại (vd 62,4% coverage) và cấm tụt quá 0,5%.
    4. **Ngoại lệ có hạn dùng:** Mọi ngoại lệ phải có ID, lý do, **chủ sở hữu** và **ngày hết hạn** (mặc định 90 ngày).
  - Rà diff để bắt 5 chiêu "gian lận" của agent (hạ ngưỡng, bỏ assertion, tắt linter, nhét stub, tự thêm ngoại lệ).
- **`doubt-driven-development` (Phản biện đối kháng ngay giữa luồng):**
  - Dùng cho quyết định rủi ro cao (auth, migration, concurrency) ngay khi sửa còn rẻ (chỉ chạy từ phiên chính, không chạy trong subagent).
  - Tách riêng `ARTIFACT + CONTRACT` (**lọc sạch lập luận và kết luận của tác giả** để chống thiên kiến xác nhận) → đưa cho reviewer sạch với prompt chỉ tìm lỗi (*"Giả định tác giả quá tự tin. Không khen, không tóm tắt"*) → **bắt buộc mời phản biện chéo hãng model** (Gemini CLI / Codex CLI trong sandbox chỉ đọc). Giới hạn cứng **3 vòng**; tự phát hiện *"Doubt Theater"* (2 vòng đều có góp ý lớn mà không tiếp thu mục nào → dừng báo user).
- **`source-driven-development`:** `DETECT` đúng phiên bản trong `package.json`/`go.mod` → `FETCH` đúng trang tài liệu chính thức (4 tầng uy tín, **cấm** lấy Stack Overflow hay trí nhớ cũ làm nguồn chính) → `IMPLEMENT` → `CITE` URL sâu có `#anchor` (hoặc ghi rõ `UNVERIFIED`). Coi tài liệu tải về là dữ liệu không đáng tin để phòng prompt injection.

### 3. Xây dựng, Review & Tối giản (`context-engineering`, `incremental-implementation`, `code-review-and-quality`, `code-simplification`, `debugging-and-error-recovery`, `test-driven-development`)
- **`context-engineering`:** Giữ tập file nguồn <2.000 dòng, đặt quy tắc ổn định ở đầu và file đang sửa ở cuối (tránh "lost in the middle"), nén ngữ cảnh theo thứ tự ưu tiên và lưu hợp đồng bàn giao 5 mục ở ranh giới mỗi task.
- **`code-review-and-quality`:** Chấm theo **5 trục** (Correctness, Readability, Architecture, Security, Performance) theo chuẩn Google (*duyệt khi làm sức khỏe code tốt lên rõ rệt*). Điểm sáng: **Thí nghiệm đột biến (Mutation Experiment)** — thử đảo ngược 1 điều kiện mới thêm trong diff; nếu bộ test vẫn xanh tức là đang thiếu test thật!
- **`code-simplification`:** Kiểm tra *Chesterton's Fence* (`git blame` hiểu tại sao code tồn tại trước khi sửa), giữ nguyên hành vi 100%, áp **Quy tắc 500 dòng** (lớn hơn 500 dòng dùng codemod/AST thay vì sửa tay).
- **`debugging-and-error-recovery` & `test-driven-development`:** Dừng tính năng mới ngay khi có bug, dùng `git bisect`, cây quyết định lỗi không tái hiện được và coi stack trace là dữ liệu không đáng tin; kiểm thử ưu tiên *DAMP hơn DRY*, *Test trạng thái thay vì tương tác*, thứ tự *Real > Fake > Stub > Mock*.

### 4. Chuyên sâu Production (12 skill chuyên biệt)
| Cụm | Các skill | Điểm nổi bật cốt lõi |
| :--- | :--- | :--- |
| **Lập kế hoạch & Git** | `planning-and-task-breakdown`, `git-workflow-and-versioning` | Cắt lát dọc ≤5 file/task, lưu `tasks/plan.md`; trunk-based dev, commit ~100 dòng, SemVer gắn tag. |
| **UI, Trình duyệt & A11y** | `frontend-ui-engineering`, `accessibility-engineering`, `browser-testing-with-devtools` | Chống thẩm mỹ AI đại trà; chuẩn **WCAG 2.2 AA** kết hợp `axe-core` + kiểm tra thủ công bàn phím/screen reader/zoom 200%; Chrome DevTools `--isolated` phòng prompt injection từ DOM. |
| **API, Bảo mật & Hiệu năng** | `api-and-interface-design`, `security-and-hardening`, `performance-optimization` | `Idempotency-Key`, schema lỗi thống nhất; STRIDE + **OWASP Top 10 cho LLM (`LLM01–LLM10`)**; đo hiệu năng theo vòng `MEASURE → FIX → VERIFY` kèm **luật Keep/Revert cứng** (không nhanh hơn rõ rệt = revert ngay). |
| **Ops, Migration, Docs & Launch** | `observability-and-instrumentation`, `ci-cd-and-automation`, `deprecation-and-migration`, `documentation-and-adrs`, `shipping-and-launch` | Cảnh báo theo triệu chứng người dùng; di trú DB 0-downtime 5 bước (*Expand → Dual-Write → Backfill → Switch → Contract*); phát hiện doc lệch code bằng `git merge-base`; **Error Budget** & ngưỡng **Rollback định lượng** (lỗi >2× nền hoặc P95 >+50% = rollback tức thì). |

---

## Ví dụ thực tế: Khi bạn muốn nâng chuẩn một repo cũ
1. Chạy `constraint-driven-development`: skill tự quét stack (TypeScript/Vitest/ESLint), hỏi tối đa 4 câu, tạo `CONSTRAINTS.md` với Floor cấm `@ts-ignore` và Ratchet khóa coverage ở đúng mức hiện tại để chỉ đi lên.
2. Trước khi sửa module thanh toán, chạy `doubt-driven-development`: skill tách riêng thiết kế, mời thêm một model khác soi lỗ hổng race condition trước khi bạn viết dòng code đầu tiên.
3. Lúc chuẩn bị ra mắt, `shipping-and-launch` lập kế hoạch bật Feature Flag 5% Canary trong 24h kèm ngưỡng rollback tự động rõ ràng.

## Cài đặt & Bắt đầu nhanh

```bash
# Cài toàn bộ 26 skill (hỗ trợ 70+ agent: Antigravity, Claude Code, Cursor, Codex, Copilot...)
npx skills add addyosmani/agent-skills

# Xem danh sách trước khi cài hoặc cài lẻ từng skill
npx skills add addyosmani/agent-skills --list
npx skills add addyosmani/agent-skills --skill interview-me
npx skills add addyosmani/agent-skills --skill constraint-driven-development
```

- **Bắt đầu ngay:** Mở repo và yêu cầu *"Set up constraints cho dự án này"* (`constraint-driven-development`) hoặc *"Interview me trước khi viết spec"* (`interview-me`).

---
[← Superpowers](superpowers.md) · [Danh sách Skill](../README.md) · [Xem tiếp: Antigravity Swarm →](swarm.md) · [Cách ghép với Superpowers →](../guides/combining-skills.md)
