/* ==========================================================================
   Structured Knowledge Data for Skills That I Use Hub
   15 Skills · 6 Advisor Scenarios · 5 End-to-End Playbooks · 5-Way Matrix
   ========================================================================== */

window.SKILLS_HUB_DATA = {
  repoBase: "https://github.com/minhtung281008-code/skills-that-i-use/blob/main",

  categories: [
    { id: "all", label: "Tất cả (16)" },
    { id: "discipline", label: "Kỷ luật & Code (3)" },
    { id: "multiagent", label: "Đa tác tử (4)" },
    { id: "craft", label: "Đồ thị · UI · Sơ đồ · Văn (4)" },
    { id: "infra", label: "Hạ tầng · BA · Nền móng (5)" }
  ],

  skills: [
    {
      id: "superpowers",
      name: "Superpowers",
      category: "discipline",
      categoryLabel: "Kỷ luật & Code",
      count: "15 skill",
      tagline: "Hệ điều hành kỷ luật chặn AI đi đường tắt: chưa duyệt design cấm code, chưa có test đỏ cấm viết code, sửa 3 lần lỗi thì dừng soi kiến trúc.",
      pain: "Khi tác vụ dài hoặc bị thúc tiến độ, AI hay tự biện minh để bỏ qua test, sửa mò không tìm nguyên nhân gốc hoặc mất trí nhớ sau khi nén context.",
      mechanics: [
        "Luật Sắt (Iron Laws) & Cổng Chặn (Hard Gates): xóa sạch code lỡ viết trước test; cấm code trước khi duyệt Design Doc.",
        "Sổ tiến độ trên đĩa (.superpowers/sdd/<plan>/progress.md) sống sót qua nén context.",
        "Review 2 phán quyết (Spec Compliance + Code Quality) và vòng sửa lỗi giới hạn 5 lượt có nâng cấp model ở lượt 4-5.",
        "Luật dừng kiến trúc trong systematic-debugging: sửa 3 lần vẫn lỗi thì dừng hẳn để bàn lại kiến trúc."
      ],
      whenUse: "Xây tính năng mới nghiêm túc, refactor lớn, sửa bug khó hoặc cần chạy nhiều task tự chủ liên tiếp.",
      whenAvoid: "Sửa 1 dòng typo hiển nhiên. Không chạy song song brainstorming và spec-driven-development cho cùng một tính năng.",
      install: "npx skills add obra/superpowers",
      triggerPrompt: "Hãy dùng brainstorming của Superpowers để khảo sát codebase, đề xuất 2-3 hướng tiếp cận kèm đánh đổi và viết Design Doc trước khi code.",
      docPath: "skills/superpowers.md",
      sourceUrl: "https://github.com/obra/superpowers",
      tags: ["tdd", "brainstorming", "debugging", "worktree", "subagent", "plan"]
    },
    {
      id: "agent-skills",
      name: "Agent Skills",
      category: "discipline",
      categoryLabel: "Kỷ luật & Code",
      count: "26 skill",
      tagline: "Bộ tay nghề kỹ sư Senior trọn vòng đời DEFINE -> PLAN -> BUILD -> VERIFY -> REVIEW -> SHIP: chốt ý định, CONSTRAINTS.md, phản biện chéo model, WCAG và rollout.",
      pain: "AI code nhanh nhưng hay hạ chuẩn để qua CI (thêm @ts-ignore, xóa test), bịa API lỗi thời và thiếu tiêu chuẩn bảo mật, hiệu năng hay rollback.",
      mechanics: [
        "interview-me hỏi từng câu kèm GUESS cho tới ngưỡng 95% và buộc có mục Out of Scope.",
        "constraint-driven-development tạo CONSTRAINTS.md gắn tool thật (tsc, Semgrep, gitleaks, Lighthouse, axe-core) kèm ratchet chỉ lên không xuống.",
        "doubt-driven-development tách riêng artifact (bỏ lập luận tác giả) và mời model hãng khác phản biện đối kháng trong tối đa 3 vòng.",
        "code-review-and-quality áp dụng Thí nghiệm Đột biến (đảo 1 điều kiện trong diff để kiểm tra xem test có thực sự bắt được lỗi không)."
      ],
      whenUse: "Thiết lập chuẩn chất lượng cho repo, thiết kế API/UI/DB migration, audit bảo mật hoặc chuẩn bị phát hành production.",
      whenAvoid: "Không chạy đồng thời planning-and-task-breakdown với writing-plans của Superpowers để tránh sinh 2 bản plan trùng.",
      install: "npx skills add addyosmani/agent-skills",
      triggerPrompt: "Hãy dùng constraint-driven-development quét stack của repo, hỏi mình tối đa 4 câu rồi lập CONSTRAINTS.md với Floor chống gian lận.",
      docPath: "skills/agent-skills.md",
      sourceUrl: "https://github.com/addyosmani/agent-skills",
      tags: ["senior", "constraints", "security", "wcag", "performance", "interview", "review"]
    },
    {
      id: "ponytail",
      name: "Ponytail",
      category: "discipline",
      categoryLabel: "Kỷ luật & Code",
      count: "6 skill",
      tagline: "Triết lý Lazy Senior Dev: giải trọn bài toán bằng ít code mới nhất, review tập trung vào bug/scale thật và quét sổ nợ từ comment shortcut:.",
      pain: "AI hay làm quá (over-engineering): xin một hàm lọc nhỏ lại đẻ thêm interface, factory và cài thư viện ngoài không cần thiết.",
      mechanics: [
        "Thang quyết định 6 bậc: có cần tồn tại -> đã có trong repo -> thư viện chuẩn -> dependency sẵn có -> 1 dòng dễ đọc -> code tối thiểu.",
        "Review diff đọc cả code liên kết xung quanh theo 6 trục ưu tiên: Bug -> Risk -> Scale -> Missing test -> Speed -> Lean.",
        "Quy ước comment shortcut: <giới hạn>, <điều kiện nâng cấp> để /ponytail-debt quét thành sổ nợ và cảnh báo no-trigger.",
        "Chân trang trung thực bắt buộc ở cuối mọi câu trả lời: ghi rõ đã bỏ qua gì và rủi ro cần biết."
      ],
      whenUse: "Giữ codebase gọn, review PR chống code thừa, audit toàn repo tìm lỗi scale thật hoặc theo dõi nợ kỹ thuật.",
      whenAvoid: "Không dùng để cắt bỏ validation ở biên tin cậy, xử lý lỗi chống mất dữ liệu, bảo mật hoặc accessibility.",
      install: "/plugin marketplace add DietrichGebert/ponytail && /plugin install ponytail@ponytail",
      triggerPrompt: "Chạy /ponytail-review trên diff hiện tại (đọc cả caller xung quanh), chỉ ra bug, rủi ro scale và số dòng thừa có thể cắt.",
      docPath: "skills/ponytail.md",
      sourceUrl: "https://github.com/dietrichgebert/ponytail",
      tags: ["lean", "review", "audit", "debt", "minimal", "yagni"]
    },
    {
      id: "swarm",
      name: "Antigravity Swarm",
      category: "multiagent",
      categoryLabel: "Đa tác tử",
      count: "3 skill",
      tagline: "Chạy nhiều agent song song trên một bảng tin công khai (@mention, kênh #area, trích dẫn #seq), có Verifier soi chéo và Monitor tự gỡ kẹt.",
      pain: "Một agent làm tuần tự quá chậm cho việc lớn, còn subagent đơn không thể tự trao đổi ngang hàng hay kiểm chứng chéo với nhau.",
      mechanics: [
        "Coordinator không tự viết code; chỉ chia việc, phán quyết và giữ lượt ngắn để phản hồi người dùng.",
        "@mention là chuông gọi dậy: worker ở trạng thái waiting ngủ 0 tốn token, chỉ thức dậy khi bị gọi tên.",
        "Tách workspace share cho Author sửa code song song, inherit cho Verifier (tỷ lệ 1 Verifier cho 2-4 Author).",
        "swarm_monitor chạy cron 3 phút/lần phát hiện stall; swarm{action:'model'} đổi model sống mà giữ nguyên lịch sử hội thoại."
      ],
      whenUse: "Bài toán lớn tách được từ 3 phần độc lập trở lên và cần phối hợp sống động, kiểm chứng chéo theo phản hồi người dùng.",
      whenAvoid: "Việc nhỏ 1-2 file (tốn quota cao vì mọi worker đang chạy đều đọc bảng tin) hoặc pipeline lập trình cứng (dùng run-workflow).",
      install: "# Tích hợp sẵn (Built-in) trong Antigravity, gõ /swarm trong chat",
      triggerPrompt: "/swarm Chia đội gồm 2 author (workspace: share), 1 verifier và 1 monitor để triển khai song song module API và UI.",
      docPath: "skills/swarm.md",
      sourceUrl: "",
      tags: ["multi-agent", "parallel", "board", "verifier", "monitor", "builtin"]
    },
    {
      id: "run-workflow",
      name: "Dynamic Workflows (run-workflow)",
      category: "multiagent",
      categoryLabel: "Đa tác tử",
      count: "Built-in",
      tagline: "Viết script Python điều phối hàng chục lời gọi agent theo DAG (parallel, pipeline, phase), ép trả JSON đúng schema qua finish và đọc được trajectory().",
      pain: "Quét 30-50 file hoặc chạy chuỗi lọc -> phân tích -> tổng hợp bằng lời tự nhiên dễ sót file, sai định dạng và đốt token đọc văn xuôi.",
      mechanics: [
        "Orchestration-as-code bằng Python 3 bất đồng bộ với agent(), parallel() (fail-fast), pipeline(), phase() và call_tool() (0 lượt LLM).",
        "Bắt buộc khai báo JSON Schema: mọi agent con phải trả kết quả có cấu trúc qua tool finish.",
        "Hỗ trợ phân tầng model theo bước (flash_lite, flash, pro) và đọc lại lịch sử hội thoại cha qua trajectory()."
      ],
      whenUse: "Fan-out quét nhiều file/module/góc độ review rồi lọc và tổng hợp xác định bằng Python.",
      whenAvoid: "Chỉ có 1 việc phụ nhỏ (dùng subagent đơn) hoặc cần duyệt tương tác giữa chừng (tool đòi duyệt tay sẽ bị từ chối trong workflow).",
      install: "# Tích hợp sẵn (Built-in) trong Antigravity, đi kèm tool run_workflow",
      triggerPrompt: "Viết và chạy workflow Python quét song song tất cả file API bằng model flash, trả JSON lỗi bảo mật rồi tổng hợp các file có rủi ro cao.",
      docPath: "skills/run-workflow.md",
      sourceUrl: "",
      tags: ["python", "dag", "parallel", "json-schema", "trajectory", "builtin"]
    },
    {
      id: "paperclip",
      name: "Paperclip",
      category: "multiagent",
      categoryLabel: "Đa tác tử",
      count: "77+ skill",
      tagline: "Vận hành đội AI như một công ty thật chạy nhiều ngày: nhịp heartbeat, ngân sách cứng, duyệt bởi Board, hàng đợi pc CLI và bộ nhớ PARA 3 tầng.",
      pain: "Swarm và subagent chỉ sống trong một phiên chat; khi cần đội agent làm định kỳ nhiều tuần, nhớ chuyện cũ và kiểm soát chi phí thì cần một tầng quản trị thật.",
      mechanics: [
        "Agent thức dậy theo Heartbeat 9 bước có Atomic Checkout (gặp 409 Conflict dừng ngay, tránh 2 agent làm trùng 1 việc).",
        "Server Disposition Guard chặn chuyển in_review/blocked ẩu nếu không có người duyệt thật hoặc blockedByIssueIds.",
        "Ngân sách hàng tháng tự tạm dừng ở 100%, 5 loại thẻ tương tác Board và cổng duyệt MCP tool.",
        "Bộ nhớ PARA 3 tầng (life/summary.md + items.yaml, daily notes, MEMORY.md) với cơ chế suy giảm Hot/Warm/Cold không xóa dữ liệu."
      ],
      whenUse: "Vận hành hệ thống đa tác tử dài ngày, có nhiều vai trò, ngân sách, lịch định kỳ, tích hợp Slack/Email và bộ nhớ bền vững.",
      whenAvoid: "Tác vụ một lần trong phiên làm việc ngắn (dùng subagent, run-workflow hoặc Swarm nhẹ hơn nhiều).",
      install: "npx paperclipai@latest onboard --yes",
      triggerPrompt: "Chuyển kế hoạch này thành task trên Paperclip theo paperclip-converting-plans-to-tasks: giữ gọn 1 task nếu không có ranh giới sở hữu thật.",
      docPath: "skills/paperclip.md",
      sourceUrl: "https://github.com/paperclipai/paperclip",
      tags: ["company", "heartbeat", "para-memory", "board", "budget", "queue"]
    },
    {
      id: "open-sdlc",
      name: "Open-SDLC Skills",
      category: "multiagent",
      categoryLabel: "Đa tác tử",
      count: "21+ quy trình",
      tagline: "Đội ngũ 12+ vai trò kỹ sư phần mềm tự chủ (PM, Architect, Dev, QA sandbox offline, Reviewer, Merge Steward) chạy trọn sprint thuần trên GitHub/GitLab.",
      pain: "Muốn chạy quy trình đội nhóm phần mềm đầy đủ mà không muốn dựng database quản lý riêng và không cho phép AI tự viết code rồi tự duyệt merge.",
      mechanics: [
        "Toàn bộ trạng thái lưu trực tiếp trên GitHub/GitLab Issues, PR, Labels và thư mục docs/ của repo.",
        "Định tuyến model chỉ tăng không giảm: model:sonnet -> model:opus -> model:fable; kẹt ở fable chuyển người.",
        "QA /qa-verify chạy trong container không mạng (--network none), không credential, không chia sẻ .git và kiểm tra độ đúng đắn của test.",
        "Merge Steward canh CI duy nhất, xử lý xung đột theo nhóm và merge tuần tự từng PR khóa SHA (--match-head-commit)."
      ],
      whenUse: "Vận hành kho phần mềm thật trên GitHub/GitLab cần phân tách cứng giữa Dev, QA, Reviewer và Merge Steward.",
      whenAvoid: "Dự án nháp cá nhân ngắn ngày chưa cần quy trình Sprint Umbrella, Release Ticket và CI đầy đủ.",
      install: "git clone https://github.com/FootprintAI/open-sdlc-skills.git",
      triggerPrompt: "Chạy /product-define để lập PRD (tối đa 1 vòng 5 câu hỏi kèm mặc định), sau đó chuyển sang /architect-design tách lát dọc contract-first.",
      docPath: "skills/open-sdlc.md",
      sourceUrl: "https://github.com/FootprintAI/open-sdlc-skills",
      tags: ["sdlc", "sprint", "github", "qa-sandbox", "merge-steward", "release"]
    },
    {
      id: "graphify",
      name: "Graphify",
      category: "craft",
      categoryLabel: "Đồ thị · UI · Sơ đồ · Văn",
      count: "1 skill",
      tagline: "Biến code, tài liệu, PDF, ảnh và video thành đồ thị tri thức (AST + Leiden + God Nodes) để truy vấn kiến trúc trong vài chục token thay vì grep mù.",
      pain: "Trên codebase lớn hoặc kho tài liệu hỗn hợp, grep thủ công đốt nhiều token mà vẫn sót cầu nối gián tiếp giữa tài liệu thiết kế và code thật.",
      mechanics: [
        "Luật Fast Path: luôn kiểm tra graphify-out/graph.json trước khi tìm file thô.",
        "Tách đôi AST (miễn phí, 15+ ngôn ngữ) và Semantic/Vision (có cache theo phiên bản prompt + cổng kiểm tra độ phủ dòng đã đọc).",
        "Phân cụm Leiden (seed=42) lọc hub giả để lộ God Nodes thật và Surprising Connections xuyên cộng đồng.",
        "Bộ lệnh chính xác (def, callers, callees, chain, importers, tests, outline) và query chống bịa từ vựng kèm kiểm tra Bypass."
      ],
      whenUse: "Nhận bàn giao codebase lớn, hỏi nhiều câu kiến trúc, dò chuỗi phụ thuộc hoặc nối tài liệu với mã nguồn.",
      whenAvoid: "Chưa có đồ thị sẵn và bạn chỉ cần 1 tra cứu đơn lẻ kiểu 'hàm X định nghĩa ở đâu' (grep nhanh và miễn phí hơn).",
      install: "uv tool install graphifyy && graphify install",
      triggerPrompt: "Chạy graphify . dựng đồ thị tri thức cho repo, liệt kê Top God Nodes, Surprising Connections và dò /graphify path cho luồng nghiệp vụ chính.",
      docPath: "skills/graphify.md",
      sourceUrl: "https://github.com/Graphify-Labs/graphify",
      tags: ["knowledge-graph", "ast", "leiden", "god-nodes", "architecture", "search"]
    },
    {
      id: "ui-ux-pro-max",
      name: "UI/UX Pro Max",
      category: "craft",
      categoryLabel: "Đồ thị · UI · Sơ đồ · Văn",
      count: "7 skill",
      tagline: "Động cơ tìm kiếm thiết kế BM25 cục bộ (80 style, 194 bảng màu, 74 cặp font, 23 stack) kèm kiến trúc Token 3 tầng và studio tạo Logo, Banner, Slide.",
      pain: "AI tự nghĩ UI theo trí nhớ hay ra giao diện giống nhau, lệch chế độ sáng/tối và gắn cứng mã màu hex khắp file CSS.",
      mechanics: [
        "Bộ máy Python 3 thuần (BM25 k1=1.5, b=0.75) tra cứu 12 CSV miền + 23 CSV stack; không đạt ngưỡng sàn sẽ từ chối bịa.",
        "Pipeline --design-system hỗ trợ 3 núm (--variance, --motion, --density) và tự chuyển App Shell khi density >= 7 hoặc gặp từ khóa admin/erp.",
        "Kiến trúc Token 3 tầng (Primitive -> Semantic -> Component) có script validate-tokens.cjs quét mã màu gắn cứng.",
        "Đi kèm pipeline riêng cho Logo, CIP Mockups, Icon SVG, Slide Chart.js và Banner giữ lớp chữ HTML/CSS tách khỏi nền ảnh."
      ],
      whenUse: "Khởi tạo Design System cho web/app mới, sinh CSS/W3C DTCG tokens, dựng slide thuyết trình hoặc banner truyền thông.",
      whenAvoid: "Chỉ cần chỉnh 1 margin nhỏ trên giao diện đã có Design System hoàn chỉnh.",
      install: "npm install -g ui-ux-pro-max-cli && uipro init --ai antigravity",
      triggerPrompt: "Đọc package.json của dự án rồi chạy ui-ux-pro-max --design-system với --persist --tokens css để lập MASTER.md và tokens.css 3 tầng.",
      docPath: "skills/ui-ux-pro-max.md",
      sourceUrl: "https://github.com/nextlevelbuilder/ui-ux-pro-max-skill",
      tags: ["ui", "ux", "design-system", "tokens", "bm25", "slides", "banner"]
    },
    {
      id: "diagram-design",
      name: "Diagram Design",
      category: "craft",
      categoryLabel: "Đồ thị · UI · Sơ đồ · Văn",
      count: "1 skill",
      tagline: "Vẽ 54 loại sơ đồ chất lượng xuất bản (HTML/SVG/PNG), hỗ trợ import Mermaid/Draw.io để vẽ lại đẹp từ đầu và kiểm định tọa độ pixel tự động.",
      pain: "Sơ đồ AI xuất thường bị chữ tràn khung, mũi tên chéo cắt ngang nhãn, đường kẻ chồng nhau hoặc dùng màu mặc định lạc tông.",
      mechanics: [
        "Bước 0 kiểm tra Style Guide: nếu còn màu mặc định sẽ dừng hỏi màu thương hiệu trước khi vẽ.",
        "Ngân sách chống rối mắt: tối đa 9 node, 12 mũi tên, 2 điểm nhấn accent, căn lưới 4px, 0 bóng đổ.",
        "Import .drawio / Mermaid / .excalidraw / PlantUML theo triết lý 'vẽ lại từ đầu' kèm Fidelity Ledger.",
        "3 lớp kiểm định cứng: self_check.py (Accessible SVG, đo bề rộng chữ) -> verify_geometry.py (6 luật đường nối vuông góc, báo pixel cần dịch) -> soi PNG thật."
      ],
      whenUse: "Vẽ sơ đồ kiến trúc, sequence, ER, Sankey, flowchart cho tài liệu kỹ thuật, báo cáo hoặc slide thuyết trình.",
      whenAvoid: "Khi một bảng so sánh hoặc đoạn văn ngắn truyền đạt rõ ràng hơn việc vẽ hình.",
      install: "npx skills add cathrynlavery/diagram-design",
      triggerPrompt: "Dùng diagram-design vẽ sơ đồ kiến trúc khổ slide-16x9 (≤9 node), chạy đủ self_check.py và verify_geometry.py rồi xuất bản PNG.",
      docPath: "skills/diagram-design.md",
      sourceUrl: "https://github.com/cathrynlavery/diagram-design",
      tags: ["diagram", "svg", "mermaid", "drawio", "architecture", "geometry"]
    },
    {
      id: "humanizer",
      name: "Humanizer (v4.0)",
      category: "craft",
      categoryLabel: "Đồ thị · UI · Sơ đồ · Văn",
      count: "1 skill",
      tagline: "Quét và gỡ 26 dấu hiệu văn AI (đối lập giả, câu chốt sáo, bộ ba gượng, dấu gạch ngang dài, từ phô trương) qua 2 vòng viết lại kèm tự kiểm toán.",
      pain: "Văn bản do AI nháp có cấu trúc lặp lại dễ nhận biết, rào đón dài dòng và mất giọng tự nhiên của người viết.",
      mechanics: [
        "Phân loại 6 nhóm / 26 dấu hiệu theo độ mạnh dựa trên Wikipedia Signs of AI writing & nghiên cứu 30 LLM.",
        "Vòng tự kiểm toán thứ hai bảo toàn 100% tên, số liệu, ngày tháng và quét lại 5 dấu hiệu sống dai nhất (§1, §2, §6, §8, §19).",
        "Chế độ file chỉ biên tập phần văn xuôi, giữ nguyên tuyệt đối code block, đường dẫn, YAML frontmatter và liên kết.",
        "Mẫu giọng văn do người dùng cung cấp được ưu tiên ghi đè mọi quy tắc mặc định."
      ],
      whenUse: "Biên tập README, blog kỹ thuật, email, báo cáo hoặc mô tả PR do AI viết nháp trước khi gửi cho người thật đọc.",
      whenAvoid: "Đoạn văn ngắn suồng sã đã tự nhiên sẵn (dưới 2 dấu hiệu độc lập thì giữ nguyên không sửa).",
      install: "npx skills add blader/humanizer",
      triggerPrompt: "Dùng humanizer ở chế độ file biên tập phần văn xuôi của README.md, giữ nguyên 100% code và số liệu, tự kiểm toán vòng 2 trước khi ghi.",
      docPath: "skills/humanizer.md",
      sourceUrl: "https://github.com/blader/humanizer",
      tags: ["writing", "editing", "anti-slop", "prose", "readme", "blog"]
    },
    {
      id: "cua",
      name: "Cua Ecosystem",
      category: "infra",
      categoryLabel: "Hạ tầng · BA · Built-in",
      count: "6 skill",
      tagline: "Cấp máy tính Linux/macOS cô lập (Sandbox), màn hình làm chung (Space), ổ đĩa đồng bộ có Secret Scanner (Volume), GUI an toàn (jev-use) và chạy GPU (supercomputer).",
      pain: "Chạy code lạ, test GUI desktop hoặc chạy job train/GPU ngay trên máy cá nhân vừa rủi ro vừa thiếu tài nguyên tính toán.",
      mechanics: [
        "Phân tách rõ 3 lớp: Sandbox (dùng 1 lần), Space (bền vững, stream cửa sổ cho người xem) và Cua Volume (ổ chung có lịch sử phiên bản + Secret Scanner).",
        "gui-automation chạy vòng lặp Nhìn -> Làm -> Chụp lại kèm cua do zoom phóng to 1 cửa sổ và tự ghi trajectory.",
        "jev-use khóa quyền TypeSafe Jev chỉ được chọn 1 trong tối đa 24 ID ứng viên đóng do ứng dụng cấp, cấm bấm tọa độ tự do.",
        "supercomputer đẩy hàm Python @app.function(gpu=...) sang máy CUDA hoặc Mac Apple Silicon MLX khỏe nhất qua cua run."
      ],
      whenUse: "Chạy thử code chưa tin cậy, kiểm thử E2E ứng dụng desktop/web cô lập, chia sẻ dữ liệu xuyên Space hoặc chạy job GPU nặng.",
      whenAvoid: "Tác vụ đọc/sửa file code bình thường ngay trong workspace hiện tại.",
      install: "curl -fsSL https://cua.ai/install.sh | sh",
      triggerPrompt: "Tạo một Cua Sandbox cô lập có Chromium để kiểm thử luồng đăng nhập của ứng dụng, chụp ảnh từng bước rồi xóa sandbox sau khi xong.",
      docPath: "skills/cua.md",
      sourceUrl: "https://github.com/trycua/cua",
      tags: ["sandbox", "vm", "gui", "gpu", "mlx", "volume", "jev"]
    },
    {
      id: "smart-ojt-fpt",
      name: "Smart OJT FPT Pack",
      category: "infra",
      categoryLabel: "Hạ tầng · BA · Built-in",
      count: "87 skill",
      tagline: "Bộ 87 skill thực chiến chia 5 cụm: phân tích nghiệp vụ BA/SRS/ERD chuẩn Karl Wiegers & FPT SWP391, Frontend Taste chống slop, grill-me và Harness Engineering.",
      pain: "Tài liệu BA/SRS do AI viết hay sai chuẩn học thuật và đứt truy vết; giao diện dễ đại trà; repo thiếu hàng rào kỹ thuật (harness) cho agent.",
      mechanics: [
        "Cụm BA (~25 skill): ba-agent truy vết 10 bước, BABOK MoSCoW, srs-document & usecase_specification xuất .docx OpenXML 0 emoji, conceptual-ERD Crow's Foot kiểm tra Chasm/Fan Trap.",
        "Cụm Frontend Taste (~12 skill): Design Read 3 núm, Lila Rule cấm mặc định màu tím, Double-Bezel (soft-skill), cực đối lập Minimalist vs Brutalist, image-to-code 1 ảnh/section.",
        "Cụm Agentic Flow (~34 skill): phỏng vấn cây quyết định grill-me/ask-matt, đo điểm AI-readiness harness-engineering, writing-for-agents và full-output-enforcement.",
        "Cụm Hackathon (~5 skill): multiagent-orchestration 6 agent chấm điểm bằng hàm TypeScript xác định thay vì để LLM tự bịa điểm."
      ],
      whenUse: "Làm đồ án/sản phẩm cần tài liệu BA-SRS-ERD bài bản, kiểm soát thẩm mỹ Frontend hoặc tối ưu điểm Harness của repo.",
      whenAvoid: "Không nên copy cùng lúc cả 87 skill vào 1 repo gây loãng trigger; chỉ chọn đúng cụm đang cần dùng.",
      install: "Copy-Item -Recurse \"smart-ojt-fpt\\.agent\\skills\\*\" \".agents\\skills\\\"",
      triggerPrompt: "Dùng babok-requirements-engineer tách 4 tầng yêu cầu và bảng MUST-BUILD vs DONT-BUILD, sau đó sinh conceptual-ERD chuẩn Crow's Foot.",
      docPath: "skills/smart-ojt-fpt.md",
      sourceUrl: "",
      tags: ["ba", "srs", "erd", "wiegers", "taste", "grill-me", "harness"]
    },
    {
      id: "ds-socratic-tutor",
      name: "DS Socratic Tutor",
      category: "infra",
      categoryLabel: "Hạ tầng · BA · Built-in",
      count: "1 skill",
      tagline: "Gia sư Socratic bằng tiếng Việt cho sinh viên tự học Python & SQL: dẫn dắt theo Thang gợi ý 3 tầng và cấm tuyệt đối lộ lời giải hoàn chỉnh ở lượt đầu.",
      pain: "Khi gặp WA/RE/TLE trên Codeforces hoặc bài tập SQL, AI thông thường đổ ngay code lời giải khiến người học không rèn được tư duy phân tích lỗi.",
      mechanics: [
        "Tầng 1 (<150 từ, chốt bằng đúng 1 câu hỏi): RE chỉ dòng/ngoại lệ, WA đưa 1 phản ví dụ nhỏ tự tạo để trace tay, TLE chỉ nút cổ chai độ phức tạp.",
        "Tầng 2: mã giả tiếng Việt từng bước hoặc 1-2 hàm chìa khóa (COALESCE, DENSE_RANK, df.copy), vẫn giữ 1 câu hỏi dẫn dắt.",
        "Tầng 3: chỉ mở khóa lời giải đầy đủ + giải thích mọi ca biên (n=0, NULL trong NOT IN, NaN) sau ít nhất 2 lần tự thử hoặc xin rõ."
      ],
      whenUse: "Tự học Python, pandas, SQL hoặc giải bài thuật toán mà muốn tự hiểu bản chất thay vì chép lời giải.",
      whenAvoid: "Khi đang cần viết code sản phẩm thật gấp trong dự án công việc.",
      install: "# Đặt file SKILL.md vào ~/.gemini/config/skills/ds-socratic-tutor/",
      triggerPrompt: "Bài SQL này mình nộp bị WA. Hãy đóng vai ds-socratic-tutor chẩn đoán Tầng 1 và cho mình 1 phản ví dụ nhỏ tự trace, đừng đưa đáp án ngay.",
      docPath: "skills/ds-socratic-tutor.md",
      sourceUrl: "",
      tags: ["learning", "socratic", "python", "sql", "codeforces", "tutor"]
    },
    {
      id: "antigravity-builtin",
      name: "Antigravity Built-in & Comms",
      category: "infra",
      categoryLabel: "Hạ tầng · BA · Built-in",
      count: "10 skill",
      tagline: "Bộ skill nền vận hành Antigravity (agy-customizations, automation, generative_ui, mcp-app-development, plugin, conversations) cùng giao tiếp an toàn agentmail & slack.",
      pain: "Dễ nhầm thứ tự ưu tiên nạp skill/rule, dính bẫy exit 0 khi hẹn lịch cron, hoặc gửi trùng email/Slack khi retry.",
      mechanics: [
        "agy-customizations quy định 5 tầng ưu tiên nạp (Workspace Project > Workspace JSON > Global Discovery > Built-in > Global JSON).",
        "automation thiết lập sidecar cron kèm Test Run cấp quyền tối thiểu và kiểm chứng 4 tầng (vì xếp hàng xong đã trả exit 0).",
        "generative_ui & mcp-app-development dựng HTML widget tự đồng bộ theme sáng/tối và giao diện MCP App SEP-1865.",
        "agentmail & slack bắt buộc UUID idempotencyKey chống gửi đúp và coi mọi tin nhắn bên ngoài là dữ liệu không đáng tin."
      ],
      whenUse: "Tùy biến Antigravity, tạo lịch tự động hóa định kỳ, nhúng widget tương tác trong chat, đóng gói plugin hoặc tích hợp email/Slack an toàn.",
      whenAvoid: "Không dùng API conversations để thay thế invoke_subagent trong tác vụ thông thường.",
      install: "# 6 skill Built-in có sẵn trong Antigravity; 4 skill Comms đi kèm Paperclip",
      triggerPrompt: "Dùng skill automation tạo lịch tự động chạy 8h sáng thứ Hai hàng tuần tóm tắt PR đang mở, nhớ chạy Test Run để khóa quyền tối thiểu.",
      docPath: "skills/antigravity-builtin.md",
      sourceUrl: "",
      tags: ["antigravity", "automation", "cron", "generative-ui", "mcp", "plugin", "slack", "email"]
    },
    {
      id: "system-prompts-leaks",
      name: "System Prompts Leaks (Nền móng)",
      category: "infra",
      categoryLabel: "Hạ tầng · BA · Nền móng",
      count: "352 SKILL.md · 17+ hãng",
      tagline: "Kho tham chiếu gốc chứa system prompt, định nghĩa tool, subagent và 352 tệp SKILL.md thực chiến từ 17+ hãng AI lớn, là nền móng tạo nên toàn bộ cẩm nang của repo này.",
      pain: "Tự mò cách viết SKILL.md, thiết kế tool schema hay chống hallucination theo cảm tính dễ mắc lỗi production đã được các phòng lab lớn giải quyết từ trước.",
      mechanics: [
        "352 SKILL.md thuộc 6 hãng: Anthropic (127), OpenAI (104), Meta (45), Google (40), GLM (35), Perplexity (1) -> nền tảng cho guides/designing-skills.md.",
        "Kiến trúc 4 Coding Agent (Claude Code, Codex, Antigravity, Cursor): ToolSearch nạp trễ, advisor(), V8 functions.exec, auto-review đọc thật, Swarm & BROWSER_HOST_FACTS.",
        "System prompt flagship (Claude 5.x, GPT-5.6/6.3, Gemini 4, Perplexity, Grok): XML/Markdown, 5 lớp bảo vệ System Reminder, thang độ dài 1-10, tách Persona khỏi Artifact.",
        "Không cài như 1 tool chạy trực tiếp mà clone về làm kho đối chiếu khi xây skill, agent hoặc prompt riêng."
      ],
      whenUse: "Khi cần tự viết SKILL.md chuẩn, thiết kế system prompt production, thiết kế tool/MCP tiết kiệm token hoặc nghiên cứu bảo mật agent.",
      whenAvoid: "Không copy nguyên cả repo vào thư mục skills đang chạy của agent (sẽ gây tràn và trùng lặp hàng trăm trigger).",
      install: "git clone https://github.com/asgeirtj/system_prompts_leaks.git",
      triggerPrompt: "Đối chiếu các thư mục Anthropic/, OpenAI/Codex/, Google/antigravity/ và Perplexity/ trong system_prompts_leaks để rút ra bộ quy tắc tốt nhất cho [chủ đề cần thiết kế].",
      docPath: "skills/system-prompts-leaks.md",
      sourceUrl: "https://github.com/asgeirtj/system_prompts_leaks",
      tags: ["foundation", "system-prompts", "leaks", "anthropic", "openai", "google", "cursor", "perplexity", "xai", "patterns"]
    }
  ],

  wizardScenarios: [
    {
      id: "new-feature",
      label: "Bắt đầu tính năng / dự án mới",
      summary: "Chốt ý định thật trước, khóa sàn chất lượng, duyệt thiết kế rồi mới chạy TDD trên nhánh cô lập.",
      combo: ["agent-skills", "superpowers"],
      comboLabels: ["interview-me", "constraint-driven-development", "brainstorming", "writing-plans", "subagent-driven-development"],
      warning: "Chỉ chọn 1 đường thiết kế (brainstorming của Superpowers) và 1 đường kế hoạch (writing-plans) để không sinh 2 file spec/plan trùng nhau.",
      prompt: "Mình muốn xây [mô tả tính năng]. Trước tiên dùng interview-me hỏi từng câu một tới 95% (có Out of Scope), sau đó chuyển sang brainstorming viết Design Doc. Chưa viết code cho tới khi mình duyệt thiết kế.",
      playbookId: "pb-01"
    },
    {
      id: "unfamiliar-repo",
      label: "Đọc hiểu codebase lạ hàng trăm file",
      summary: "Dựng đồ thị tri thức trước để thấy God Nodes và đường gọi hàm, rồi audit rủi ro thật thay vì grep mò.",
      combo: ["graphify", "ponytail", "agent-skills"],
      comboLabels: ["graphify .", "/graphify path & callers", "/ponytail-audit", "/ponytail-debt", "context-engineering"],
      warning: "Nếu repo có hơn 500 file, hãy khoanh 1-2 thư mục lõi (như src/ và docs/) khi Graphify hỏi thu hẹp phạm vi.",
      prompt: "Chạy graphify . dựng đồ thị tri thức cho repo, liệt kê Top God Nodes và luồng xử lý chính kèm file:line. Sau đó chạy /ponytail-audit (chỉ đọc) tìm bug, rủi ro bảo mật và scale.",
      playbookId: "pb-02"
    },
    {
      id: "ba-and-ui",
      label: "Làm đồ án trọn gói từ BA/SRS đến UI",
      summary: "Viết đặc tả chuẩn Karl Wiegers + ERD Crow's Foot trước, rồi sinh Design System 3 tầng token và dựng UI kiểm định WCAG.",
      combo: ["smart-ojt-fpt", "ui-ux-pro-max", "agent-skills"],
      comboLabels: ["babok / srs-document / conceptual-ERD", "ui-ux-pro-max --design-system", "design-taste-frontend", "accessibility-engineering"],
      warning: "Đừng copy cả 87 skill của Smart OJT FPT vào cùng lúc; chỉ nạp cụm BA/SRS và cụm Frontend Taste.",
      prompt: "Đọc yêu cầu hệ thống này rồi lập bảng Business Rules chuẩn Karl Wiegers và conceptual-ERD Crow's Foot. Sau đó chạy ui-ux-pro-max --design-system --persist --tokens css tạo MASTER.md và tokens.css 3 tầng.",
      playbookId: "pb-03"
    },
    {
      id: "hard-bug-review",
      label: "Sửa bug khó & Review gắt trước merge",
      summary: "Cấm sửa trước khi rõ nguyên nhân gốc, khóa lỗi bằng test đỏ, rồi chạy review kép Ponytail + 5 trục & thí nghiệm đột biến.",
      combo: ["superpowers", "ponytail", "agent-skills"],
      comboLabels: ["systematic-debugging", "test-driven-development", "/ponytail-review", "code-review-and-quality", "verification-before-completion"],
      warning: "Nếu sửa 3 lần vẫn lỗi thì dừng ngay theo Luật kiến trúc, không cố thử lần thứ 4.",
      prompt: "Dùng systematic-debugging điều tra nguyên nhân gốc lỗi này (chưa sửa code vội). Khi rõ gốc, viết test tái hiện đỏ trước theo TDD, sửa 1 chỗ rồi chạy /ponytail-review và verification-before-completion.",
      playbookId: "pb-04"
    },
    {
      id: "docs-diagrams",
      label: "Viết tài liệu, slide & vẽ sơ đồ đẹp",
      summary: "Vẽ sơ đồ qua 3 cổng kiểm định pixel, dựng slide theo design tokens, rồi lọc sạch 26 dấu hiệu văn AI.",
      combo: ["diagram-design", "ui-ux-pro-max", "humanizer"],
      comboLabels: ["diagram-design (self_check + verify_geometry)", "slides / banner-design", "humanizer (chế độ file)"],
      warning: "Luôn chạy humanizer ở bước cuối cùng sau khi đã chốt đủ số liệu và sơ đồ để tránh rơi dữ kiện.",
      prompt: "Dùng diagram-design vẽ sơ đồ kiến trúc khổ slide-16x9 (≤9 node), chạy self_check.py và verify_geometry.py sửa sạch lỗi hình học. Sau đó dùng humanizer chế độ file biên tập văn xuôi trong tài liệu này.",
      playbookId: "pb-05"
    },
    {
      id: "multi-agent-scale",
      label: "Chạy nhiều agent song song / dài ngày",
      summary: "Chọn đúng 1 trong 4 kiến trúc đa tác tử tùy theo bài toán: Python DAG, bảng tin sống, công ty dài ngày hay đội ngũ thuần Git.",
      combo: ["run-workflow", "swarm", "paperclip", "open-sdlc"],
      comboLabels: ["run-workflow (quét 50 file JSON)", "Swarm (phối hợp sống + verifier)", "Paperclip (chạy nhiều tuần + ngân sách)", "Open-SDLC (sprint thuần GitHub)"],
      warning: "Tránh bật /swarm cho tác vụ nhỏ 1-2 file vì mọi worker hoạt động đều tiêu thụ quota khi đọc bảng tin.",
      prompt: "Bài toán này cần quét 30 module độc lập: hãy dùng run-workflow viết script Python chạy song song bằng model flash, trả JSON theo schema rồi lọc ra danh sách cần xử lý.",
      playbookId: ""
    }
  ],

  playbooks: [
    {
      id: "pb-01",
      number: "01",
      title: "Khởi tạo & xây dựng dự án mới từ con số 0",
      goal: "Chốt ý định, khóa sàn chất lượng, duyệt thiết kế và chạy TDD trên nhánh cô lập.",
      docPath: "playbooks/01-khoi-tao-du-an-moi.md",
      steps: [
        {
          title: "Bước 1: Khai thác ý định thật",
          skill: "interview-me",
          checkpoint: "Có bản Statement of Intent 6 dòng kèm mục Out of Scope rõ ràng.",
          prompt: "Mình muốn xây [mô tả ngắn ý tưởng]. Hãy dùng interview-me hỏi mình từng câu một kèm giả định của bạn tới ~95% rồi tóm tắt Statement of Intent (bắt buộc có Out of Scope). Chưa viết code vội."
        },
        {
          title: "Bước 2: Khóa sàn chất lượng repo",
          skill: "constraint-driven-development",
          checkpoint: "Có file CONSTRAINTS.md ở gốc repo và lệnh check:fast chạy xanh.",
          prompt: "Dùng constraint-driven-development quét stack của repo, hỏi tối đa 4 câu để tạo CONSTRAINTS.md (bật Floor cấm @ts-ignore, eslint-disable, stub rỗng và chia check:fast / check:task)."
        },
        {
          title: "Bước 3: Chốt thiết kế trước khi code",
          skill: "brainstorming",
          checkpoint: "Design Doc trong docs/superpowers/specs/ đã được bạn duyệt.",
          prompt: "Dựa trên Statement of Intent vừa chốt, dùng brainstorming khảo sát codebase, đề xuất 2-3 phương án kiến trúc kèm đánh đổi rồi viết Design Doc. Không viết code cho tới khi mình duyệt."
        },
        {
          title: "Bước 4: Chia kế hoạch task nhỏ",
          skill: "writing-plans",
          checkpoint: "Mỗi task ≤5 file, rõ Interfaces (Consumes/Produces) và 5 Review Focus.",
          prompt: "Design Doc đã duyệt. Chuyển sang writing-plans chia thành các task nhỏ (≤5 file/task), ghi rõ Interfaces, Global Constraints và 5 điểm Review Focus cần khóa bằng test."
        },
        {
          title: "Bước 5: Tách worktree & thực thi TDD",
          skill: "using-git-worktrees + SDD",
          checkpoint: "Full test xanh, review toàn nhánh xong và có danh sách Rulings I made.",
          prompt: "Duyệt kế hoạch. Tách git worktree cô lập, chạy baseline test rồi thực thi bằng subagent-driven-development (tra tài liệu chính thức theo source-driven-development khi dùng API ngoài)."
        }
      ]
    },
    {
      id: "pb-02",
      number: "02",
      title: "Đọc hiểu codebase lạ trong 15 phút",
      goal: "Nắm kiến trúc lõi, chuỗi gọi hàm, rủi ro thật và tạo AGENTS.md gọn cho phiên sau.",
      docPath: "playbooks/02-doc-hieu-codebase-la.md",
      steps: [
        {
          title: "Bước 1: Dựng đồ thị tri thức",
          skill: "graphify",
          checkpoint: "Có graphify-out/graph.json, graph.html và danh sách Top God Nodes.",
          prompt: "Kiểm tra graphify-out/graph.json. Nếu chưa có, chạy graphify . dựng đồ thị tri thức (code + docs) rồi tóm tắt Top God Nodes, Surprising Connections và 5 câu hỏi kiến trúc đáng đào sâu."
        },
        {
          title: "Bước 2: Lần theo luồng chính & callers",
          skill: "graphify path / callers",
          checkpoint: "Rõ từng bước nhảy giữa các module kèm file:line và phát hiện bypass.",
          prompt: "Dùng đồ thị vừa dựng: chạy /graphify path \"<EntryPoint>\" \"<Storage>\", chạy graphify callers <TenHamChinh> --depth 3 và kiểm tra xem có file nào tự viết lại logic hub mà không import nó không."
        },
        {
          title: "Bước 3: Kiểm toán rủi ro & sổ nợ",
          skill: "/ponytail-audit + /ponytail-debt",
          checkpoint: "Có danh sách ưu tiên Must fix / Should fix và sổ nợ shortcut.",
          prompt: "Chạy /ponytail-audit trên toàn repo (chỉ đọc) tập trung vào Bug, Risk và Scale. Sau đó chạy /ponytail-debt liệt kê toàn bộ comment shortcut đang thiếu điều kiện nâng cấp."
        },
        {
          title: "Bước 4: Đóng gói AGENTS.md (≤150 dòng)",
          skill: "context-engineering",
          checkpoint: "File AGENTS.md gọn ở gốc repo ghi lệnh chạy, God Nodes và vùng nhạy cảm.",
          prompt: "Tổng hợp phát hiện từ Graphify và Ponytail thành file AGENTS.md (≤150 dòng) ở gốc repo: lệnh build/test thật, bản đồ module lõi, quy tắc ưu tiên đọc graphify-out/graph.json và vùng nhạy cảm."
        }
      ]
    },
    {
      id: "pb-03",
      number: "03",
      title: "Làm đồ án / sản phẩm từ BA/SRS đến UI",
      goal: "Bộ tài liệu BA chuẩn truy vết 100%, Design System 3 tầng token và giao diện đạt WCAG 2.2 AA.",
      docPath: "playbooks/03-lam-do-an-ba-va-ui.md",
      steps: [
        {
          title: "Bước 1: Chốt phạm vi & yêu cầu",
          skill: "babok-requirements-engineer",
          checkpoint: "Có bảng MUST-BUILD vs DONT-BUILD và mã [FR-###] kèm Gherkin.",
          prompt: "Đề tài của mình là [mô tả hệ thống]. Dùng babok-requirements-engineer tách 4 tầng yêu cầu, lập ma trận MoSCoW (ghi rõ DONT-BUILD) và viết tiêu chí nghiệm thu Given/When/Then."
        },
        {
          title: "Bước 2: Xuất SRS, Use Case, Business Rules & ERD",
          skill: "srs-document + conceptual-ERD",
          checkpoint: "FR ↔ Use Case ↔ Business Rules ↔ ERD khớp 100%, 0 emoji học thuật.",
          prompt: "Lập bảng Business Rules 5 cột chuẩn Karl Wiegers (Static vs Dynamic), đặc tả Use Case lõi (không nhét GUI/SQL), vẽ conceptual-ERD Crow's Foot (giữ M:N, kiểm Chasm/Fan Trap) rồi tổng hợp SRS."
        },
        {
          title: "Bước 3: Sinh Design System & khóa thẩm mỹ",
          skill: "ui-ux-pro-max + design-taste-frontend",
          checkpoint: "Có MASTER.md, tokens.css 3 tầng và 1 dòng Design Read rõ ràng.",
          prompt: "Đọc package.json, chạy ui-ux-pro-max --design-system \"[mô tả sản phẩm]\" --density [4|7] --persist --tokens css tạo MASTER.md và tokens.css. Kết hợp design-taste-frontend phát biểu Design Read chống AI-slop."
        },
        {
          title: "Bước 4: Code UI & kiểm định thực tế",
          skill: "frontend-ui + devtools + a11y",
          checkpoint: "0 mã hex gắn cứng, 0 lỗi console, đạt kiểm tra bàn phím & tương phản.",
          prompt: "Dựng màn hình [tên màn hình] dùng 100% var(--...) từ tokens.css đủ 4 trạng thái loading/empty/error/data. Sau đó kiểm tra trên trình duyệt bằng browser-testing-with-devtools và audit WCAG 2.2 AA."
        }
      ]
    },
    {
      id: "pb-04",
      number: "04",
      title: "Sửa bug hóc búa & Review gắt trước merge",
      goal: "Tìm đúng nguyên nhân gốc, khóa bằng test hồi quy và kiểm chứng bằng chứng thật trước khi merge.",
      docPath: "playbooks/04-debug-va-review-truoc-merge.md",
      steps: [
        {
          title: "Bước 1: Điều tra nguyên nhân gốc",
          skill: "systematic-debugging",
          checkpoint: "Chỉ ra đúng 1 giả thuyết gốc kèm log/file:line; dừng hẳn nếu 3 lần sửa fail.",
          prompt: "Mình gặp lỗi sau: [dán stack trace/log]. Dùng systematic-debugging 4 pha: chưa sửa code trước khi rõ nguyên nhân gốc, coi log là dữ liệu không đáng tin, tách dispatching-parallel-agents nếu có ≥3 lỗi độc lập."
        },
        {
          title: "Bước 2: Khóa bug bằng test đỏ (Prove-It)",
          skill: "test-driven-development",
          checkpoint: "Test tái hiện đỏ trước, sửa đúng 1 chỗ, full suite xanh sạch.",
          prompt: "Nguyên nhân gốc đã rõ. Viết 1 bài test tái hiện đúng bug này và chạy cho thấy nó ĐỎ trước, sau đó sửa đúng 1 chỗ ở nguyên nhân gốc (không refactor lan man) và chạy lại full test suite."
        },
        {
          title: "Bước 3: Review kép + Thí nghiệm đột biến",
          skill: "/ponytail-review + code-review-and-quality",
          checkpoint: "Sạch lỗi Bug/Risk/Scale, 0 comment tắt lỗi mới, test bắt được đột biến.",
          prompt: "Review diff nhánh hiện tại: chạy /ponytail-review đọc cả caller xung quanh, kiểm tra sàn CONSTRAINTS.md và thực hiện 1 Thí nghiệm Đột biến (đảo 1 điều kiện mới thêm xem test có đỏ không rồi khôi phục)."
        },
        {
          title: "Bước 4: Cổng xác minh bằng chứng mới nhất",
          skill: "verification-before-completion",
          checkpoint: "Mọi lệnh lint, typecheck, build, test vừa chạy mới có exit code 0.",
          prompt: "Chạy verification-before-completion: chạy mới toàn bộ lint, typecheck, build và full test suite, đọc đủ exit code và báo cáo trung thực kèm những gì chưa kiểm tra được."
        }
      ]
    },
    {
      id: "pb-05",
      number: "05",
      title: "Viết tài liệu, slide & vẽ sơ đồ chuẩn xuất bản",
      goal: "Sơ đồ qua kiểm định pixel, slide đúng tokens và văn xuôi sạch 26 dấu hiệu AI.",
      docPath: "playbooks/05-viet-tai-lieu-va-ve-so-do.md",
      steps: [
        {
          title: "Bước 1: Vẽ sơ đồ có kiểm định hình học",
          skill: "diagram-design",
          checkpoint: "self_check.py và verify_geometry.py báo 0 lỗi, PNG sạch thoáng.",
          prompt: "Dùng diagram-design vẽ sơ đồ [kiến trúc/sequence/ER] cho [hệ thống] khổ [doc-inline|slide-16x9], chốt màu thương hiệu và ≤9 node trước khi vẽ. Bắt buộc chạy self_check.py, verify_geometry.py và xuất PNG."
        },
        {
          title: "Bước 2: Dựng Slide / Banner theo tokens",
          skill: "slides / banner-design",
          checkpoint: "Slide dùng 100% var(--...), banner tách nền AI khỏi chữ HTML/CSS.",
          prompt: "Dùng skill slides dựng bộ [số lượng] slide HTML thuyết trình về [chủ đề], kiểm tra token bằng slide-token-validator.py, nhúng sơ đồ Bước 1 và dùng Chart.js cho số liệu."
        },
        {
          title: "Bước 3: Gỡ sạch 26 dấu hiệu văn AI",
          skill: "humanizer",
          checkpoint: "Giữ nguyên 100% số liệu/code, sạch 5 lỗi sống dai qua kiểm toán vòng 2.",
          prompt: "Dùng humanizer chế độ file biên tập lại phần văn xuôi của [file.md]: giữ nguyên tuyệt đối code block, đường dẫn, số liệu và link; quét đủ 26 dấu hiệu AI và tự kiểm toán vòng 2 trước khi ghi."
        }
      ]
    }
  ],

  multiAgentMatrix: [
    {
      id: "subagent",
      name: "Subagent đơn",
      model: "Gọi 1 trợ lý làm việc phụ",
      comms: "Chỉ Cha <-> Con",
      state: "Hết hội thoại là mất",
      hitl: "Cha tự hỏi người dùng",
      cost: "Thấp nhất",
      fit: "1 việc gọn: tra cứu sâu, sửa 1 cụm độc lập, 1 lượt review.",
      skillId: ""
    },
    {
      id: "run-workflow",
      name: "run-workflow",
      model: "Kịch bản Python điều phối DAG",
      comms: "Không giao tiếp trực tiếp (trả JSON qua finish)",
      state: "Hết script là mất (đọc được trajectory)",
      hitl: "Không duyệt tay trong lúc chạy",
      cost: "Thấp - Trung bình",
      fit: "Quét 50 file song song bằng model nhẹ rồi tổng hợp JSON chặt.",
      skillId: "run-workflow"
    },
    {
      id: "swarm",
      name: "Antigravity Swarm",
      model: "Đội ngũ họp trực tiếp trên bảng tin",
      comms: "Trực tiếp & công khai (@mention, #kênh, #seq)",
      state: "Sống trong phiên Swarm",
      hitl: "Người dùng chỉ nói với Coordinator",
      cost: "Quota cao (mọi worker đọc bảng tin)",
      fit: "Bài toán mở cần sửa song song + Verifier soi chéo + chỉnh theo user sống.",
      skillId: "swarm"
    },
    {
      id: "paperclip",
      name: "Paperclip",
      model: "Công ty AI có ngân sách, Board & PARA",
      comms: "Issue, thẻ tương tác, hàng đợi pc CLI",
      state: "Bền vững nhiều ngày/tuần (DB + $AGENT_HOME)",
      hitl: "Mạnh nhất: duyệt tuyển, ngân sách, cổng MCP",
      cost: "Cần chạy server; nhàn rỗi tốn ít",
      fit: "Vận hành định kỳ dài ngày, nhiều vai trò, nhớ dài hạn và kiểm soát chi phí.",
      skillId: "paperclip"
    },
    {
      id: "open-sdlc",
      name: "Open-SDLC",
      model: "Đội kỹ sư 12+ vai trò thuần GitHub/GitLab",
      comms: "Issues, PRs, Labels, Sprint Umbrella",
      state: "Dài hạn trên Git (0 server phụ)",
      hitl: "Chốt câu hỏi trước loop, cổng deploy prod tay",
      cost: "0 hạ tầng thêm (dùng sẵn GitHub/GitLab CI)",
      fit: "Làm sản phẩm phần mềm thật từ PRD -> QA sandbox -> Merge khóa SHA -> Release.",
      skillId: "open-sdlc"
    }
  ],

  generatorPresets: [
    {
      id: "full-eng",
      label: "Full Engineering",
      skills: ["superpowers", "agent-skills", "ponytail", "graphify"]
    },
    {
      id: "repo-audit",
      label: "Codebase Audit",
      skills: ["graphify", "ponytail", "agent-skills"]
    },
    {
      id: "ba-ui",
      label: "BA + UI Đồ án",
      skills: ["smart-ojt-fpt", "ui-ux-pro-max", "agent-skills", "diagram-design"]
    },
    {
      id: "docs-slides",
      label: "Docs & Sơ đồ",
      skills: ["diagram-design", "ui-ux-pro-max", "humanizer"]
    }
  ],

  techStacks: [
    {
      id: "ts-next",
      label: "TypeScript / Next.js",
      checkFast: "npx tsc --noEmit && npx eslint --cache .",
      checkTask: "npm test -- --run",
      checkFull: "npm run build && npm audit --audit-level=high",
      coverageCmd: "npm test -- --coverage"
    },
    {
      id: "py-fastapi",
      label: "Python / FastAPI",
      checkFast: "ruff check . && mypy .",
      checkTask: "pytest -q",
      checkFull: "pytest --cov && pip-audit",
      coverageCmd: "pytest --cov=src --cov-report=term-missing"
    },
    {
      id: "go",
      label: "Go",
      checkFast: "go vet ./...",
      checkTask: "go test ./...",
      checkFull: "go test -race ./... && go build ./...",
      coverageCmd: "go test -cover ./..."
    },
    {
      id: "pure-web",
      label: "Pure HTML / CSS / JS",
      checkFast: "node --check app.js && node --check data.js",
      checkTask: "node scripts/verify.mjs",
      checkFull: "node scripts/verify.mjs",
      coverageCmd: "node scripts/verify.mjs"
    }
  ],

  buildAnatomy: [
    {
      id: "stage-0",
      step: "Chặng 0",
      title: "Chốt phạm vi trước khi viết code",
      prompt: "Hãy làm thử một ứng dụng thực tế các skill và prompt trong việc tạo ra một trang web đi.",
      skill: "interview-me + brainstorming (cấm đoán bừa và cấm viết code trước khi chốt phạm vi & stack).",
      agent: "Agent dừng lại, hỏi đúng 2 câu trắc nghiệm gọn để chốt: Interactive Skills Hub tại docs/ bằng Pure HTML/CSS/JS.",
      output: "Phạm vi rõ ngay từ phút đầu, tránh lãng phí thời gian dựng bản nháp sai nhu cầu.",
      command: "# Nguyên tắc: hỏi chốt phạm vi + Out of Scope trước khi tạo tệp đầu tiên"
    },
    {
      id: "stage-1",
      step: "Chặng 1",
      title: "Sinh Design System & Token 3 tầng bằng BM25",
      prompt: "Dựng giao diện tra cứu rõ ràng, có tìm kiếm nhanh, Wizard chọn combo và hỗ trợ Sáng/Tối.",
      skill: "ui-ux-pro-max (chạy động cơ BM25 cục bộ lấy bảng màu/font chuẩn và kiến trúc Token 3 tầng).",
      agent: "Agent chạy lệnh search.py thật trên máy, chốt Minimalism & Swiss Style (Slate + Cobalt + IBM Plex Sans + JetBrains Mono) rồi xuất docs/tokens.css.",
      output: "docs/tokens.css đủ 3 tầng Primitive -> Semantic (Light/Dark) -> Component; docs/styles.css đạt 0 mã màu hex cứng.",
      command: "python ui-ux-pro-max-skill/src/ui-ux-pro-max/scripts/search.py \"developer tools documentation knowledge base skills hub\" --design-system --density 5 --tokens css"
    },
    {
      id: "stage-2",
      step: "Chặng 2",
      title: "Khóa thẩm mỹ chống mùi AI & nhúng WCAG 2.2 AA",
      prompt: "Giao diện sắc nét, không đại trà, điều hướng được bằng bàn phím và hiển thị tốt trên mobile.",
      skill: "design-taste-frontend + accessibility-engineering (chống tím mặc định, cấm emoji icon, đủ chuẩn WCAG 2.2 AA).",
      agent: "Agent lập Design Read (Variance 7 / Motion 4 / Density 5) và cài sẵn 8 mốc A11y: skip-link, landmarks, dialog gốc, focus-visible, aria-live, reduced-motion.",
      output: "100% inline SVG icon, hero gọn <=4 phần tử, phím tắt / và Ctrl+K, tương phản đạt chuẩn >= 4.5:1.",
      command: "# Kiểm chứng tự động 8 mốc WCAG + 0 mã hex cứng trong scripts/verify.mjs"
    },
    {
      id: "stage-3",
      step: "Chặng 3",
      title: "Code tối giản 0 dependency theo thang 6 bậc",
      prompt: "Mở chạy ngay trên trình duyệt và deploy thẳng GitHub Pages không cần npm install hay build.",
      skill: "ponytail (Thang quyết định 6 bậc: tận dụng tính năng gốc của trình duyệt trước khi kéo thư viện ngoài).",
      agent: "Agent dùng thẻ <dialog> chuẩn HTML5, localStorage có try/catch, navigator.clipboard có fallback và event delegation tập trung trong docs/app.js.",
      output: "Trọn bộ Web Hub gọn trong 5 file thuần (index.html, tokens.css, styles.css, data.js, app.js), 0 thư viện JS ngoài.",
      command: "node --check docs/data.js && node --check docs/app.js"
    },
    {
      id: "stage-4",
      step: "Chặng 4",
      title: "Kiểm chứng bằng chứng thật & bắt sống lỗi",
      prompt: "Xác minh thực tế toàn bộ cú pháp, token, link và quy tắc copy trước khi đẩy lên GitHub.",
      skill: "verification-before-completion (bắt buộc chạy lệnh mới nhất) + humanizer (luật cứng 0 dấu gạch ngang dài).",
      agent: "Lần chạy 1 FAIL (exit 1): script bắt sống 2 dấu gạch ngang dài còn sót trong docs/data.js. Agent sửa đúng 2 dòng, chạy lại -> PASS (exit 0).",
      output: "hardcodedHexInStyles: 0, emDashesHtml: 0, emDashesData: 0, 100% docPath khớp ổ đĩa, 8/8 WCAG đạt.",
      command: "node scripts/verify.mjs"
    },
    {
      id: "stage-5",
      step: "Chặng 5",
      title: "Mở rộng thành công cụ sống & khóa bằng CI",
      prompt: "Nâng cấp repo sâu và xa hơn: thêm trình tạo cấu hình, công cụ kiểm toán skill và CI tự động.",
      skill: "constraint-driven-development + ci-cd-and-automation.",
      agent: "Agent tích hợp Stack Generator (#generator), tạo skill audit-skills.mjs, sinh llms-full.txt và gắn 18 bài kiểm tra lên .github/workflows/ci.yml.",
      output: "Mọi push/PR về sau tự kiểm tra 18/18 hạng mục, đảm bảo repo luôn sạch và đồng bộ lâu dài.",
      command: "node scripts/build-llms-full.mjs && node scripts/verify.mjs"
    }
  ]
};
