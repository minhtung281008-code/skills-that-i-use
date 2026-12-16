/* ==========================================================================
   Skills That I Use Hub — Vanilla JS Controller (Ponytail-grade simplicity)
   Zero dependencies · Accessible keyboard nav · LocalStorage persistence
   ========================================================================== */

(function () {
  "use strict";

  const DATA = window.SKILLS_HUB_DATA;
  if (!DATA) return;

  const STORAGE_THEME = "stiu_theme";
  const STORAGE_CHECKS = "stiu_playbook_checks";

  const state = {
    category: "all",
    query: "",
    wizardId: DATA.wizardScenarios[0].id,
    playbookId: DATA.playbooks[0].id,
    checks: loadChecks(),
    genSkills: new Set(DATA.generatorPresets[0].skills),
    genStack: DATA.techStacks[0].id,
    genShell: "ps1",
    genTab: "agents",
    anatomyId: DATA.buildAnatomy[0].id
  };

  const els = {
    search: document.getElementById("skill-search"),
    categoryTabs: document.getElementById("category-tabs"),
    skillsGrid: document.getElementById("skills-grid"),
    resultCount: document.getElementById("result-count"),
    wizardOptions: document.getElementById("wizard-options"),
    wizardPanel: document.getElementById("wizard-panel"),
    playbookTabs: document.getElementById("playbook-tabs"),
    playbookBoard: document.getElementById("playbook-board"),
    matrixBody: document.getElementById("matrix-body"),
    genPresets: document.getElementById("gen-presets"),
    genStack: document.getElementById("gen-stack"),
    genShell: document.getElementById("gen-shell"),
    genSelectedCount: document.getElementById("gen-selected-count"),
    genSkillList: document.getElementById("gen-skill-list"),
    genConflicts: document.getElementById("gen-conflicts"),
    genTabs: document.getElementById("gen-tabs"),
    genInstallTab: document.getElementById("gen-install-tab"),
    genCodePreview: document.getElementById("gen-code-preview"),
    genCopyBtn: document.getElementById("gen-copy-btn"),
    genDownloadBtn: document.getElementById("gen-download-btn"),
    anatomyTabs: document.getElementById("anatomy-tabs"),
    anatomyPanel: document.getElementById("anatomy-panel"),
    dialog: document.getElementById("skill-dialog"),
    dialogCategory: document.getElementById("dialog-category"),
    dialogTitle: document.getElementById("dialog-title"),
    dialogBody: document.getElementById("dialog-body"),
    dialogClose: document.getElementById("dialog-close"),
    themeToggle: document.getElementById("theme-toggle"),
    themeLabel: document.getElementById("theme-label"),
    toast: document.getElementById("toast")
  };

  let toastTimer = null;

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function loadChecks() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_CHECKS) || "{}");
    } catch {
      return {};
    }
  }

  function saveChecks() {
    try {
      localStorage.setItem(STORAGE_CHECKS, JSON.stringify(state.checks));
    } catch {
      // Ignore storage quota errors in private browsing
    }
  }

  function showToast(message) {
    els.toast.textContent = message;
    els.toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      els.toast.classList.remove("is-visible");
    }, 2200);
  }

  async function copyText(text, buttonEl) {
    let ok = false;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      try {
        await navigator.clipboard.writeText(text);
        ok = true;
      } catch {
        ok = false;
      }
    }
    if (!ok) {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        ok = document.execCommand("copy");
      } catch {
        ok = false;
      }
      document.body.removeChild(ta);
    }

    if (ok && buttonEl) {
      const orig = buttonEl.textContent;
      buttonEl.textContent = "Đã copy";
      buttonEl.classList.add("is-copied");
      setTimeout(() => {
        buttonEl.textContent = orig;
        buttonEl.classList.remove("is-copied");
      }, 1500);
    }
    showToast(ok ? "Đã copy vào clipboard." : "Không thể tự copy, hãy chọn và nhấn Ctrl+C.");
  }

  /* === Theme Management === */
  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    els.themeLabel.textContent = theme === "dark" ? "Sáng" : "Tối";
    try {
      localStorage.setItem(STORAGE_THEME, theme);
    } catch {
      // Ignore storage restriction
    }
  }

  function initTheme() {
    let saved = null;
    try {
      saved = localStorage.getItem(STORAGE_THEME);
    } catch {
      saved = null;
    }
    const preferred = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
    applyTheme(saved || preferred);
  }

  /* === Render: Wizard === */
  function renderWizard() {
    els.wizardOptions.innerHTML = DATA.wizardScenarios
      .map((item) => {
        const active = item.id === state.wizardId;
        return `
          <button type="button" class="wizard-option" data-wizard-id="${item.id}" aria-pressed="${active}">
            <span>${escapeHtml(item.label)}</span>
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <polyline points="9 18 15 12 9 6"></polyline>
            </svg>
          </button>
        `;
      })
      .join("");

    const activeScenario = DATA.wizardScenarios.find((s) => s.id === state.wizardId) || DATA.wizardScenarios[0];
    const pills = activeScenario.comboLabels
      .map((label) => `<span class="pill pill-accent">${escapeHtml(label)}</span>`)
      .join("");

    const playbookAction = activeScenario.playbookId
      ? `<button type="button" class="btn btn-primary" data-jump-playbook="${activeScenario.playbookId}">Mở Playbook từng bước</button>`
      : `<a class="btn btn-primary" href="#matrix">Xem bảng so sánh 5 mô hình</a>`;

    const skillButtons = activeScenario.combo
      .map((id) => {
        const sk = DATA.skills.find((x) => x.id === id);
        return sk
          ? `<button type="button" class="btn" data-open-skill="${sk.id}">Xem ${escapeHtml(sk.name)}</button>`
          : "";
      })
      .join("");

    els.wizardPanel.innerHTML = `
      <h3>${escapeHtml(activeScenario.label)}</h3>
      <p class="wizard-summary">${escapeHtml(activeScenario.summary)}</p>
      <div class="combo-row">${pills}</div>
      <div class="notice-box"><strong>Lưu ý tránh xung đột:</strong> ${escapeHtml(activeScenario.warning)}</div>
      <pre class="code-block"><code>${escapeHtml(activeScenario.prompt)}</code><button type="button" class="copy-btn" data-copy="${escapeHtml(activeScenario.prompt)}">Copy</button></pre>
      <div class="wizard-footer">
        ${playbookAction}
        ${skillButtons}
      </div>
    `;
  }

  /* === Render: Categories & 15-Skill Grid === */
  function renderCategories() {
    els.categoryTabs.innerHTML = DATA.categories
      .map((cat) => `
        <button type="button" class="filter-tab" data-category="${cat.id}" aria-pressed="${cat.id === state.category}">
          ${escapeHtml(cat.label)}
        </button>
      `)
      .join("");
  }

  function getFilteredSkills() {
    const q = state.query.trim().toLowerCase();
    return DATA.skills.filter((skill) => {
      const catMatch = state.category === "all" || skill.category === state.category;
      if (!catMatch) return false;
      if (!q) return true;
      const haystack = [
        skill.name,
        skill.tagline,
        skill.pain,
        skill.whenUse,
        skill.categoryLabel,
        skill.tags.join(" ")
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }

  function renderSkills() {
    const list = getFilteredSkills();
    els.resultCount.textContent = `Hiển thị ${list.length} / ${DATA.skills.length} skill`;

    if (list.length === 0) {
      els.skillsGrid.innerHTML = `
        <div class="empty-state">
          <p>Không tìm thấy skill nào khớp với "<strong>${escapeHtml(state.query)}</strong>".</p>
          <button type="button" class="btn" id="reset-filters">Xóa bộ lọc</button>
        </div>
      `;
      return;
    }

    els.skillsGrid.innerHTML = list
      .map((skill) => `
        <article class="skill-card">
          <div class="skill-card-top">
            <span class="skill-cat">${escapeHtml(skill.categoryLabel)}</span>
            <span class="skill-count">${escapeHtml(skill.count)}</span>
          </div>
          <h3>${escapeHtml(skill.name)}</h3>
          <p>${escapeHtml(skill.tagline)}</p>
          <div class="skill-card-actions">
            <button type="button" class="btn btn-primary" data-open-skill="${skill.id}">Xem cơ chế</button>
            <button type="button" class="btn" data-copy="${escapeHtml(skill.install)}">Copy lệnh cài</button>
          </div>
        </article>
      `)
      .join("");
  }

  /* === Render: Skill Detail Modal === */
  function openSkillModal(skillId) {
    const skill = DATA.skills.find((s) => s.id === skillId);
    if (!skill) return;

    els.dialogCategory.textContent = `${skill.categoryLabel} · ${skill.count}`;
    els.dialogTitle.textContent = skill.name;

    const mechItems = skill.mechanics.map((m) => `<li>${escapeHtml(m)}</li>`).join("");
    const sourceLink = skill.sourceUrl
      ? `<a class="btn" href="${escapeHtml(skill.sourceUrl)}" target="_blank" rel="noopener noreferrer">Repo gốc</a>`
      : "";

    els.dialogBody.innerHTML = `
      <div class="dialog-section">
        <h3>Giải quyết nỗi đau gì</h3>
        <p>${escapeHtml(skill.pain)}</p>
      </div>
      <div class="dialog-section">
        <h3>Cơ chế hoạt động bên trong</h3>
        <ul class="dialog-list">${mechItems}</ul>
      </div>
      <div class="dialog-section split-boxes">
        <div class="split-box">
          <strong>Khi nào NÊN dùng</strong>
          ${escapeHtml(skill.whenUse)}
        </div>
        <div class="split-box">
          <strong>Khi nào KHÔNG dùng / Lưu ý</strong>
          ${escapeHtml(skill.whenAvoid)}
        </div>
      </div>
      <div class="dialog-section">
        <h3>Lệnh cài đặt nhanh</h3>
        <pre class="code-block"><code>${escapeHtml(skill.install)}</code><button type="button" class="copy-btn" data-copy="${escapeHtml(skill.install)}">Copy</button></pre>
      </div>
      <div class="dialog-section">
        <h3>Prompt gọi thử ngay</h3>
        <pre class="code-block"><code>${escapeHtml(skill.triggerPrompt)}</code><button type="button" class="copy-btn" data-copy="${escapeHtml(skill.triggerPrompt)}">Copy</button></pre>
      </div>
      <div class="wizard-footer">
        <a class="btn btn-primary" href="${DATA.repoBase}/${skill.docPath}" target="_blank" rel="noopener noreferrer">Đọc tài liệu đầy đủ trên GitHub</a>
        ${sourceLink}
      </div>
    `;

    if (typeof els.dialog.showModal === "function") {
      els.dialog.showModal();
    } else {
      els.dialog.setAttribute("open", "");
    }
  }

  /* === Render: Playbooks === */
  function renderPlaybooks() {
    els.playbookTabs.innerHTML = DATA.playbooks
      .map((pb) => {
        const selected = pb.id === state.playbookId;
        return `
          <button type="button" class="playbook-tab" role="tab" aria-selected="${selected}" data-playbook-id="${pb.id}">
            <span class="pb-num">${pb.number}</span>
            <span>${escapeHtml(pb.title)}</span>
          </button>
        `;
      })
      .join("");

    const active = DATA.playbooks.find((pb) => pb.id === state.playbookId) || DATA.playbooks[0];
    const doneCount = active.steps.filter((_, idx) => Boolean(state.checks[`${active.id}:${idx}`])).length;

    const stepsHtml = active.steps
      .map((step, idx) => {
        const key = `${active.id}:${idx}`;
        const checked = Boolean(state.checks[key]);
        return `
          <div class="step-item ${checked ? "is-done" : ""}">
            <div class="step-head">
              <label class="step-check-label">
                <input type="checkbox" data-step-key="${key}" ${checked ? "checked" : ""}>
                <span>${escapeHtml(step.title)}</span>
              </label>
              <span class="pill pill-accent">${escapeHtml(step.skill)}</span>
            </div>
            <p class="step-checkpoint"><strong>Checkpoint đạt:</strong> ${escapeHtml(step.checkpoint)}</p>
            <pre class="code-block"><code>${escapeHtml(step.prompt)}</code><button type="button" class="copy-btn" data-copy="${escapeHtml(step.prompt)}">Copy</button></pre>
          </div>
        `;
      })
      .join("");

    els.playbookBoard.innerHTML = `
      <div class="playbook-meta">
        <div>
          <h3>Playbook ${active.number}: ${escapeHtml(active.title)}</h3>
          <p>${escapeHtml(active.goal)}</p>
        </div>
        <div class="header-actions">
          <span class="pill">Tiến độ: ${doneCount}/${active.steps.length}</span>
          <a class="btn" href="${DATA.repoBase}/${active.docPath}" target="_blank" rel="noopener noreferrer">Mở file Markdown</a>
        </div>
      </div>
      <div class="step-list">${stepsHtml}</div>
    `;
  }

  /* === Render: Interactive Stack & Config Generator === */
  function detectConflicts(selected) {
    const warnings = [];
    if (selected.has("superpowers") && selected.has("agent-skills")) {
      warnings.push("Superpowers + Agent Skills cùng bật: file AGENTS.md đã tự chèn luật phân vai (chỉ dùng brainstorming & writing-plans của Superpowers; dùng interview-me, CONSTRAINTS.md, doubt-driven và chuyên môn domain của Agent Skills).");
    }
    const multiCount = ["swarm", "run-workflow", "paperclip", "open-sdlc"].filter((id) => selected.has(id)).length;
    if (multiCount >= 2) {
      warnings.push("Bạn chọn từ 2 hệ đa tác tử trở lên: dùng run-workflow cho quét fan-out JSON, Swarm cho phối hợp sống, Paperclip cho công ty dài ngày và Open-SDLC cho sprint thuần Git.");
    }
    if (selected.has("smart-ojt-fpt")) {
      warnings.push("Smart OJT FPT có 87 skill: chỉ copy đúng cụm cần dùng (BA/SRS hoặc Frontend Taste) để tránh loãng trigger.");
    }
    if (selected.has("ui-ux-pro-max") && selected.has("diagram-design")) {
      warnings.push("UI/UX Pro Max + Diagram Design: đồng bộ mã màu từ tokens.css sang style-guide.md để sơ đồ cùng tông màu thương hiệu.");
    }
    return warnings;
  }

  function getActiveTechStack() {
    return DATA.techStacks.find((s) => s.id === state.genStack) || DATA.techStacks[0];
  }

  function buildAgentsMd() {
    const stack = getActiveTechStack();
    const selected = state.genSkills;
    const names = DATA.skills.filter((s) => selected.has(s.id)).map((s) => s.name);
    const rules = [];

    if (selected.has("graphify")) {
      rules.push("- **Graph-First:** Nếu repo có `graphify-out/graph.json`, truy vấn bằng `graphify` (`def`, `callers`, `path`, `query`) trước khi `grep` mò toàn repo.");
    }
    if (selected.has("superpowers") && selected.has("agent-skills")) {
      rules.push("- **Thiết kế & Kế hoạch (1 cổng duy nhất):** Yêu cầu mơ hồ thì chạy `interview-me` (Agent Skills) đến 95%, sau đó dùng `brainstorming` + `writing-plans` (Superpowers). Không tạo thêm spec/plan thứ hai.");
      rules.push("- **TDD & Phản biện:** Giữ Luật Sắt TDD của Superpowers (xóa code viết trước test). Chỉ gọi `doubt-driven-development` từ phiên chính cho ca rủi ro cao, cấm gọi trong subagent.");
    } else if (selected.has("superpowers")) {
      rules.push("- **Superpowers:** Cấm viết code trước khi duyệt Design Doc (`brainstorming`), giữ Luật Sắt TDD và dừng soi kiến trúc sau 3 lần debug thất bại.");
    } else if (selected.has("agent-skills")) {
      rules.push("- **Agent Skills:** Áp dụng `interview-me` khi yêu cầu mơ hồ, tuân thủ `CONSTRAINTS.md` và tra tài liệu gốc theo `source-driven-development`.");
    }
    if (selected.has("ponytail")) {
      rules.push("- **Ponytail:** Áp dụng thang 6 bậc (tái sử dụng code/stdlib trước khi viết mới); mọi đường tắt cố ý phải gắn comment `shortcut: <giới hạn>, <khi nào nâng cấp>`.");
    }
    if (selected.has("ui-ux-pro-max")) {
      rules.push("- **UI/UX Pro Max:** Dùng 100% biến CSS `var(--...)` từ `tokens.css` (3 tầng Primitive -> Semantic -> Component), không gắn cứng mã màu hex.");
    }
    if (selected.has("diagram-design")) {
      rules.push("- **Diagram Design:** Chạy `self_check.py` và `verify_geometry.py` trước khi bàn giao sơ đồ HTML/SVG/PNG.");
    }
    if (selected.has("humanizer")) {
      rules.push("- **Humanizer:** Lọc sạch 26 dấu hiệu văn AI và dấu gạch ngang dài trong tài liệu người dùng đọc, giữ nguyên 100% số liệu và code.");
    }
    rules.push("- **Xác minh bắt buộc:** Chạy mới lệnh kiểm chứng và đọc đủ exit code trước khi báo hoàn thành; kết thúc bằng 1-2 dòng nêu rõ phần chưa kiểm tra.");

    return [
      `# AGENTS.md (${stack.label})`,
      "",
      `> Bộ skill đang bật (${names.length}): ${names.length ? names.join(", ") : "Chưa chọn skill nào"}`,
      "",
      "## 1. Lệnh kiểm chứng của dự án",
      `- Check nhanh (<5s): \`${stack.checkFast}\``,
      `- Check task (<90s): \`${stack.checkTask}\``,
      `- Check đầy đủ (CI): \`${stack.checkFull}\``,
      "- Hợp đồng chất lượng: Đọc `CONSTRAINTS.md` trước khi sửa code.",
      "",
      "## 2. Luật phân vai & chống xung đột",
      ...rules
    ].join("\n");
  }

  function buildConstraintsMd() {
    const stack = getActiveTechStack();
    return [
      `# CONSTRAINTS.md (${stack.label})`,
      "",
      "## 1. Lớp Sàn Bất Biến (Floor, 0 ngoại lệ)",
      "- Cấm thêm comment tắt lỗi (`@ts-ignore`, `eslint-disable`, `# noqa`, `nosemgrep`, `gitleaks:allow`).",
      "- Cấm để lại stub rỗng (`// TODO`, `throw new Error('not implemented')`) hoặc `catch {}` nuốt lỗi.",
      "- Cấm xóa, skip (`.skip`, `xit`) hoặc làm yếu assertion của bài test để vượt qua CI.",
      "- Cấm commit bí mật / API key vào mã nguồn; cấm tự hạ ngưỡng trong file này.",
      "",
      "## 2. Cổng Kiểm Tra Gắn Tool Thật",
      "| Tầng chạy | Ngân sách | Lệnh thực thi |",
      "| :--- | :---: | :--- |",
      `| \`check:fast\` | < 5 giây | \`${stack.checkFast}\` |`,
      `| \`check:task\` | < 90 giây | \`${stack.checkTask}\` |`,
      `| \`check:full\` | < 5 phút | \`${stack.checkFull}\` |`,
      "",
      "## 3. Ratchets (Chỉ đi lên, không tụt quá 0.5%)",
      `- Test coverage hiện tại: \`TBD %\` (đo bằng \`${stack.coverageCmd}\`)`,
      "",
      "## 4. Ngoại Lệ Có Hạn Dùng (Tối đa 90 ngày)",
      "| ID | Đường dẫn | Lý do | Chủ sở hữu | Ngày hết hạn |",
      "| :--- | :--- | :--- | :--- | :---: |",
      "| (trống) | - | - | - | - |"
    ].join("\n");
  }

  function buildInstallScript() {
    const isPs = state.genShell === "ps1";
    const lines = isPs
      ? [
          "# install.ps1 - Cai dat bo AI Agent Skills da chon",
          "$ErrorActionPreference = 'Stop'",
          ""
        ]
      : [
          "#!/usr/bin/env bash",
          "# install.sh - Cai dat bo AI Agent Skills da chon",
          "set -euo pipefail",
          ""
        ];

    lines.push("# Cai Meta-Router tu repo skills-that-i-use");
    lines.push("npx skills add minhtung281008-code/skills-that-i-use");
    lines.push("");

    const selectedSkills = DATA.skills.filter((s) => state.genSkills.has(s.id));
    if (selectedSkills.length === 0) {
      lines.push("# Hay chon it nhat 1 skill o cot ben trai.");
      return lines.join("\n");
    }

    for (const sk of selectedSkills) {
      lines.push(`# ${sk.name} (${sk.count})`);
      if (sk.id === "cua" && isPs) {
        lines.push("irm https://cua.ai/driver/install.ps1 | iex");
      } else if (sk.id === "smart-ojt-fpt" && !isPs) {
        lines.push("cp -r smart-ojt-fpt/.agent/skills/* .agents/skills/");
      } else {
        lines.push(sk.install);
      }
      lines.push("");
    }
    return lines.join("\n").trim();
  }

  function getGeneratorOutput() {
    if (state.genTab === "constraints") {
      return { filename: "CONSTRAINTS.md", content: buildConstraintsMd() };
    }
    if (state.genTab === "install") {
      const ext = state.genShell === "ps1" ? "install.ps1" : "install.sh";
      return { filename: ext, content: buildInstallScript() };
    }
    return { filename: "AGENTS.md", content: buildAgentsMd() };
  }

  function downloadFile(filename, content) {
    const blob = new Blob([content + "\n"], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast(`Đã tải xuống ${filename}.`);
  }

  function renderGenerator() {
    if (!els.genSkillList) return;

    els.genPresets.innerHTML = DATA.generatorPresets
      .map((p) => `<button type="button" class="filter-tab" data-gen-preset="${p.id}">${escapeHtml(p.label)}</button>`)
      .join("");

    if (!els.genStack.options.length) {
      els.genStack.innerHTML = DATA.techStacks
        .map((st) => `<option value="${st.id}">${escapeHtml(st.label)}</option>`)
        .join("");
    }
    els.genStack.value = state.genStack;
    els.genShell.value = state.genShell;
    els.genInstallTab.textContent = state.genShell === "ps1" ? "install.ps1" : "install.sh";
    els.genSelectedCount.textContent = `${state.genSkills.size} skill đã chọn`;

    els.genSkillList.innerHTML = DATA.skills
      .map((sk) => {
        const checked = state.genSkills.has(sk.id);
        return `
          <label class="skill-chip-check ${checked ? "is-checked" : ""}">
            <input type="checkbox" data-gen-skill="${sk.id}" ${checked ? "checked" : ""}>
            <span>${escapeHtml(sk.name)}</span>
          </label>
        `;
      })
      .join("");

    const warnings = detectConflicts(state.genSkills);
    if (warnings.length === 0) {
      els.genConflicts.innerHTML = `<div class="conflict-item conflict-ok">Không phát hiện xung đột trigger nào giữa các skill bạn đã chọn.</div>`;
    } else {
      els.genConflicts.innerHTML = warnings
        .map((w) => `<div class="conflict-item">${escapeHtml(w)}</div>`)
        .join("");
    }

    els.genTabs.querySelectorAll("[data-gen-tab]").forEach((btn) => {
      btn.setAttribute("aria-selected", String(btn.getAttribute("data-gen-tab") === state.genTab));
    });

    const out = getGeneratorOutput();
    els.genCodePreview.textContent = out.content;
    els.genDownloadBtn.textContent = `Tải ${out.filename}`;
  }

  /* === Render: 3-Layer Build Anatomy === */
  function renderAnatomy() {
    if (!els.anatomyTabs || !els.anatomyPanel || !DATA.buildAnatomy) return;

    els.anatomyTabs.innerHTML = DATA.buildAnatomy
      .map((st) => {
        const selected = st.id === state.anatomyId;
        return `
          <button type="button" class="playbook-tab" role="tab" aria-selected="${selected}" data-anatomy-id="${st.id}">
            <span class="pb-num">${escapeHtml(st.step)}</span>
            <span>${escapeHtml(st.title)}</span>
          </button>
        `;
      })
      .join("");

    const active = DATA.buildAnatomy.find((st) => st.id === state.anatomyId) || DATA.buildAnatomy[0];
    els.anatomyPanel.innerHTML = `
      <div class="playbook-meta">
        <div>
          <h3>${escapeHtml(active.step)}: ${escapeHtml(active.title)}</h3>
          <p>Ba lớp phối hợp thực tế trong chặng này:</p>
        </div>
      </div>
      <div class="anatomy-grid">
        <div class="anatomy-card">
          <span class="anatomy-tag">1. Prompt (Bạn chỉ đạo)</span>
          <p>${escapeHtml(active.prompt)}</p>
        </div>
        <div class="anatomy-card">
          <span class="anatomy-tag">2. Skill (Luật kích hoạt)</span>
          <p>${escapeHtml(active.skill)}</p>
        </div>
        <div class="anatomy-card">
          <span class="anatomy-tag">3. Agent (Thực thi)</span>
          <p>${escapeHtml(active.agent)}</p>
        </div>
      </div>
      <div class="anatomy-output"><strong>Kết quả / Bằng chứng thật:</strong> ${escapeHtml(active.output)}</div>
      <pre class="code-block"><code>${escapeHtml(active.command)}</code><button type="button" class="copy-btn" data-copy="${escapeHtml(active.command)}">Copy</button></pre>
    `;
  }

  /* === Render: Multi-Agent Comparison Table === */
  function renderMatrix() {
    els.matrixBody.innerHTML = DATA.multiAgentMatrix
      .map((row) => {
        const nameCell = row.skillId
          ? `<button type="button" class="btn" data-open-skill="${row.skillId}">${escapeHtml(row.name)}</button>`
          : `<strong>${escapeHtml(row.name)}</strong>`;
        return `
          <tr>
            <td>${nameCell}</td>
            <td>${escapeHtml(row.model)}</td>
            <td>${escapeHtml(row.comms)}</td>
            <td>${escapeHtml(row.state)}</td>
            <td>${escapeHtml(row.hitl)}</td>
            <td>${escapeHtml(row.cost)}</td>
            <td>${escapeHtml(row.fit)}</td>
          </tr>
        `;
      })
      .join("");
  }

  /* === Global Event Delegation === */
  function bindEvents() {
    els.themeToggle.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") || "light";
      applyTheme(current === "dark" ? "light" : "dark");
    });

    els.search.addEventListener("input", (e) => {
      state.query = e.target.value;
      renderSkills();
    });

    document.addEventListener("click", (e) => {
      const copyBtn = e.target.closest("[data-copy]");
      if (copyBtn) {
        copyText(copyBtn.getAttribute("data-copy"), copyBtn);
        return;
      }

      const openBtn = e.target.closest("[data-open-skill]");
      if (openBtn) {
        openSkillModal(openBtn.getAttribute("data-open-skill"));
        return;
      }

      const catBtn = e.target.closest("[data-category]");
      if (catBtn) {
        state.category = catBtn.getAttribute("data-category");
        renderCategories();
        renderSkills();
        return;
      }

      const wizBtn = e.target.closest("[data-wizard-id]");
      if (wizBtn) {
        state.wizardId = wizBtn.getAttribute("data-wizard-id");
        renderWizard();
        return;
      }

      const pbBtn = e.target.closest("[data-playbook-id]");
      if (pbBtn) {
        state.playbookId = pbBtn.getAttribute("data-playbook-id");
        renderPlaybooks();
        return;
      }

      const jumpPb = e.target.closest("[data-jump-playbook]");
      if (jumpPb) {
        state.playbookId = jumpPb.getAttribute("data-jump-playbook");
        renderPlaybooks();
        document.getElementById("playbooks").scrollIntoView();
        return;
      }

      if (e.target.id === "reset-filters") {
        state.category = "all";
        state.query = "";
        els.search.value = "";
        renderCategories();
        renderSkills();
        return;
      }

      const presetBtn = e.target.closest("[data-gen-preset]");
      if (presetBtn) {
        const preset = DATA.generatorPresets.find((p) => p.id === presetBtn.getAttribute("data-gen-preset"));
        if (preset) {
          state.genSkills = new Set(preset.skills);
          renderGenerator();
        }
        return;
      }

      const genTabBtn = e.target.closest("[data-gen-tab]");
      if (genTabBtn) {
        state.genTab = genTabBtn.getAttribute("data-gen-tab");
        renderGenerator();
        return;
      }

      const anatomyBtn = e.target.closest("[data-anatomy-id]");
      if (anatomyBtn) {
        state.anatomyId = anatomyBtn.getAttribute("data-anatomy-id");
        renderAnatomy();
        return;
      }
    });

    if (els.genStack) {
      els.genStack.addEventListener("change", (e) => {
        state.genStack = e.target.value;
        renderGenerator();
      });
    }

    if (els.genShell) {
      els.genShell.addEventListener("change", (e) => {
        state.genShell = e.target.value;
        renderGenerator();
      });
    }

    if (els.genCopyBtn) {
      els.genCopyBtn.addEventListener("click", () => {
        const out = getGeneratorOutput();
        copyText(out.content, els.genCopyBtn);
      });
    }

    if (els.genDownloadBtn) {
      els.genDownloadBtn.addEventListener("click", () => {
        const out = getGeneratorOutput();
        downloadFile(out.filename, out.content);
      });
    }

    document.addEventListener("change", (e) => {
      const genSkillCb = e.target.closest("[data-gen-skill]");
      if (genSkillCb) {
        const id = genSkillCb.getAttribute("data-gen-skill");
        if (genSkillCb.checked) state.genSkills.add(id);
        else state.genSkills.delete(id);
        renderGenerator();
        return;
      }

      const cb = e.target.closest("[data-step-key]");
      if (!cb) return;
      state.checks[cb.getAttribute("data-step-key")] = cb.checked;
      saveChecks();
      renderPlaybooks();
    });

    els.dialogClose.addEventListener("click", () => {
      els.dialog.close();
    });

    els.dialog.addEventListener("click", (e) => {
      if (e.target === els.dialog) {
        els.dialog.close();
      }
    });

    document.addEventListener("keydown", (e) => {
      const isInput = ["INPUT", "TEXTAREA"].includes(document.activeElement.tagName);
      if ((e.key === "/" && !isInput) || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k")) {
        e.preventDefault();
        els.search.focus();
        els.search.select();
      }
    });
  }

  initTheme();
  renderWizard();
  renderCategories();
  renderSkills();
  renderPlaybooks();
  renderGenerator();
  renderAnatomy();
  renderMatrix();
  bindEvents();
})();
