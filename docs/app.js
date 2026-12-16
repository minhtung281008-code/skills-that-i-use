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
    checks: loadChecks()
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
      }
    });

    document.addEventListener("change", (e) => {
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
  renderMatrix();
  bindEvents();
})();
