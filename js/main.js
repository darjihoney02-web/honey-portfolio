/**
 * Honey Darji — Portfolio Interactions (v2 Editorial Redesign)
 * Pure Vanilla JavaScript • Lightweight • Accessible • Zero Fake Data
 */

(function () {
  "use strict";

  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  const REDUCED_MOTION = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /* ------------------------------------------------------------------------
     1. Theme Toggle (Light Editorial Default <-> Deep Dark Mode)
     ------------------------------------------------------------------------ */
  const root = document.documentElement;
  const themeBtn = document.getElementById("theme-toggle");
  const sunIcon = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`;
  const moonIcon = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`;

  function applyTheme(mode) {
    root.setAttribute("data-theme", mode);
    if (themeBtn) {
      themeBtn.innerHTML = mode === "dark" ? sunIcon : moonIcon;
      themeBtn.setAttribute(
        "aria-label",
        mode === "dark" ? "Switch to light mode" : "Switch to dark mode"
      );
    }
    try {
      localStorage.setItem("hd-theme", mode);
    } catch {}
  }

  let savedTheme = "light";
  try {
    savedTheme = localStorage.getItem("hd-theme") || "light";
  } catch {}
  applyTheme(savedTheme === "dark" ? "dark" : "light");

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      applyTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark");
    });
  }

  /* ------------------------------------------------------------------------
     2. Hero Interactive Quick-Explore Ask Bar (Deterministic Verified Lookup)
     ------------------------------------------------------------------------ */
  const askForm = document.getElementById("ask-form");
  const askInput = document.getElementById("ask-input");
  const askAnswer = document.getElementById("ask-answer");

  function runAsk(query) {
    const q = query.trim().toLowerCase();
    if (!q || !askAnswer) return;

    const match = data.quickAnswers.find((entry) =>
      entry.keys.some((k) => q.includes(k))
    );

    if (match) {
      askAnswer.innerHTML = `
        <span>${match.answer}</span>
        <a class="ask-answer-link" href="${esc(match.href)}">${esc(match.label)} →</a>
      `;
    } else {
      askAnswer.innerHTML = `
        <span>No exact match for "<strong>${esc(query.trim())}</strong>". Try asking about <strong>PocketPal</strong>, <strong>SpamShield</strong>, <strong>academics</strong>, <strong>Nirman Club</strong>, <strong>skills</strong>, or <strong>contact</strong>.</span>
        <a class="ask-answer-link" href="#work">Case Studies →</a>
      `;
    }
    askAnswer.hidden = false;
  }

  if (askForm && askInput) {
    askForm.addEventListener("submit", (e) => {
      e.preventDefault();
      runAsk(askInput.value);
    });
  }

  document.querySelectorAll(".ask-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      const q = chip.dataset.q || chip.textContent;
      if (askInput) askInput.value = q;
      runAsk(q);
    });
  });

  /* ------------------------------------------------------------------------
     3. Interactive Focus Workbench (.svcx)
     ------------------------------------------------------------------------ */
  const svcxTabsEl = document.getElementById("svcx-tabs");
  const svcxPanesEl = document.getElementById("svcx-panes");

  const focusIcons = {
    web: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
    ai: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a4 4 0 0 1 4 4v1h1a3 3 0 0 1 0 6h-1v1a4 4 0 0 1-8 0v-1H7a3 3 0 0 1 0-6h1V6a4 4 0 0 1 4-4Z"/><circle cx="12" cy="10" r="1.4"/></svg>`,
    programming: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="m7 9 3 3-3 3M13 15h4"/></svg>`,
    uiux: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>`,
    data: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><path d="m7 14 4-4 4 3 5-6"/></svg>`
  };

  if (svcxTabsEl && svcxPanesEl) {
    svcxTabsEl.innerHTML = data.focusAreas
      .map(
        (f, i) => `
        <button type="button" class="svcx-tab" role="tab" id="ftab-${esc(f.id)}" aria-selected="${i === 0}" aria-controls="fpane-${esc(f.id)}" tabindex="${i === 0 ? 0 : -1}">
          <span class="svcx-ticon" aria-hidden="true">${focusIcons[f.id] || ""}</span>
          <span class="svcx-tcopy">
            <strong>${esc(f.title)}</strong>
            <span>${esc(f.subtitle)}</span>
          </span>
          <span class="svcx-idx">${esc(f.index)}</span>
        </button>
      `
      )
      .join("");

    svcxPanesEl.innerHTML = data.focusAreas
      .map(
        (f, i) => `
        <div class="svcx-pane" role="tabpanel" id="fpane-${esc(f.id)}" aria-labelledby="ftab-${esc(f.id)}" ${i === 0 ? "" : "hidden"}>
          <div>
            <div class="svcx-kicker">${esc(f.kicker)}</div>
            <h3>${esc(f.heading)}</h3>
            <p>${esc(f.description)}</p>
            <div class="svcx-points">
              ${f.points.map((pt) => `<div class="svcx-point">${esc(pt)}</div>`).join("")}
            </div>
          </div>
          <div class="svcx-foot">
            <div class="svcx-tools">
              ${f.tools.map((t) => `<span class="chip">${esc(t)}</span>`).join("")}
            </div>
            <a class="btn btn-coral btn-sm" href="${esc(f.ctaTarget)}">${esc(f.ctaLabel)} →</a>
          </div>
        </div>
      `
      )
      .join("");

    const tabs = Array.from(svcxTabsEl.querySelectorAll('[role="tab"]'));
    const panes = Array.from(svcxPanesEl.querySelectorAll('[role="tabpanel"]'));

    function setFocusTab(idx) {
      tabs.forEach((t, i) => {
        const active = i === idx;
        t.setAttribute("aria-selected", String(active));
        t.tabIndex = active ? 0 : -1;
        panes[i].hidden = !active;
      });
    }

    tabs.forEach((tab, idx) => {
      tab.addEventListener("click", () => setFocusTab(idx));
      tab.addEventListener("keydown", (e) => {
        let next = null;
        if (e.key === "ArrowDown" || e.key === "ArrowRight") next = (idx + 1) % tabs.length;
        else if (e.key === "ArrowUp" || e.key === "ArrowLeft") next = (idx - 1 + tabs.length) % tabs.length;
        if (next !== null) {
          e.preventDefault();
          setFocusTab(next);
          tabs[next].focus();
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     4. Deep-Indigo Band: Dual-Row Stack Marquee + Grid Toggle + Pause Control
     ------------------------------------------------------------------------ */
  const rowA = document.getElementById("marq-row-a");
  const rowB = document.getElementById("marq-row-b");
  const marqEl = document.getElementById("ag-marq");
  const gridEl = document.getElementById("skills-full-grid");
  const pauseBtn = document.getElementById("marq-pause");
  const viewBtn = document.getElementById("skills-view-toggle");

  function renderMarqCard(s) {
    return `
      <div class="ag-card${s.direct ? " direct" : ""}">
        <div class="ag-ic" aria-hidden="true">${esc(s.abbr)}</div>
        <div class="ag-tx">
          <strong>${esc(s.name)}</strong>
          <span>${esc(s.meta)}</span>
        </div>
      </div>
    `;
  }

  if (rowA) {
    const cards = data.skillsRowA.map(renderMarqCard).join("");
    rowA.innerHTML = cards + cards; // duplicate for seamless CSS marquee
  }
  if (rowB) {
    const cards = data.skillsRowB.map(renderMarqCard).join("");
    rowB.innerHTML = cards + cards;
  }
  if (gridEl) {
    gridEl.innerHTML = data.skillGroups
      .map(
        (g) => `
        <div class="sg-col">
          <div>
            <h3>${esc(g.title)}</h3>
            <p>${esc(g.subtitle)}</p>
          </div>
          <div class="sg-chips">
            ${g.items.map((it) => `<span class="sg-chip${it.direct ? " direct" : ""}">${esc(it.name)}</span>`).join("")}
          </div>
        </div>
      `
      )
      .join("");
  }

  if (pauseBtn && marqEl) {
    pauseBtn.addEventListener("click", () => {
      const paused = marqEl.classList.toggle("is-paused");
      pauseBtn.textContent = paused ? "Play" : "Pause";
    });
  }

  if (viewBtn && marqEl && gridEl) {
    viewBtn.addEventListener("click", () => {
      const showGrid = gridEl.hidden;
      gridEl.hidden = !showGrid;
      marqEl.hidden = showGrid;
      if (pauseBtn) pauseBtn.hidden = showGrid;
      viewBtn.textContent = showGrid ? "Marquee View" : "View Full Grid";
    });
  }

  /* ------------------------------------------------------------------------
     5. Sticky-Stacking Case Studies (.scase) with Interactive Previews
     ------------------------------------------------------------------------ */
  const stackEl = document.getElementById("scase-stack");
  const filterCountEl = document.getElementById("filter-count");

  function buildInteractiveMedia(p) {
    let sim = "";

    if (p.id === "pocketpal") {
      sim = `
        <div class="sim-frame" data-sim="pocketpal">
          <div class="sim-head">
            <span>Illustrative Category View</span>
            <span id="pp-active-cat">All Sample Categories</span>
          </div>
          <div class="sim-bars" id="pp-bars" aria-hidden="true">
            <div class="sim-bar-wrap"><div class="sim-bar" style="height:48%"></div><small>Food</small></div>
            <div class="sim-bar-wrap"><div class="sim-bar" style="height:72%"></div><small>Travel</small></div>
            <div class="sim-bar-wrap"><div class="sim-bar" style="height:36%"></div><small>Study</small></div>
            <div class="sim-bar-wrap"><div class="sim-bar" style="height:84%"></div><small>Bills</small></div>
            <div class="sim-bar-wrap"><div class="sim-bar" style="height:56%"></div><small>Gear</small></div>
            <div class="sim-bar-wrap"><div class="sim-bar" style="height:42%"></div><small>Misc</small></div>
          </div>
          <div class="sim-cats">
            <button type="button" class="sim-btn active" data-pp-mode="balanced">All</button>
            <button type="button" class="sim-btn" data-pp-mode="study">Student Week</button>
            <button type="button" class="sim-btn" data-pp-mode="travel">Trip Split</button>
          </div>
          <span class="sim-caption">Illustrative UI shape only — not real user data.</span>
        </div>
      `;
    } else if (p.id === "spamshield") {
      sim = `
        <div class="sim-frame" data-sim="spamshield">
          <div class="sim-head">
            <span>Signal Highlighter Demo</span>
            <span>Client-side preview</span>
          </div>
          <label class="sr-only" for="ss-input">Try sample message text</label>
          <input id="ss-input" class="sim-input" type="text" value="Urgent! Verify your bank account now to claim a free prize." />
          <div class="sim-result" id="ss-output"></div>
          <span class="sim-caption">Lightweight JS keyword demo mirroring SpamShield’s rule layer — not the live Python ML model.</span>
        </div>
      `;
    } else if (p.id === "webforge") {
      sim = `
        <div class="sim-frame" data-sim="webforge">
          <div class="sim-head">
            <span>Theme Variable Preview</span>
            <button type="button" class="sim-btn" id="wf-toggle-btn">Toggle Dark / Light</button>
          </div>
          <div class="sim-theme-demo" id="wf-demo-box">
            <strong style="font-size:0.95rem;">Honey Darji — WebForge</strong>
            <span style="font-family:var(--font-mono);font-size:11px;opacity:0.78;">Portfolio-building challenge · Single-page HTML/CSS/JS</span>
          </div>
          <span class="sim-caption">Demonstrates the theme-switching concept used in the archived challenge site.</span>
        </div>
      `;
    } else {
      sim = `
        <div class="sim-frame" data-sim="vendorgo">
          <div class="sim-head">
            <span>VendorGo Concept Flow</span>
            <span>Ideation Stage</span>
          </div>
          <div class="sim-flow">
            <div class="sim-step"><strong>01. Onboard</strong><span>Simple setup</span></div>
            <div class="sim-step"><strong>02. Catalogue</strong><span>Item listings</span></div>
            <div class="sim-step"><strong>03. Connect</strong><span>Chat workflow</span></div>
          </div>
          <span class="sim-caption">Conceptual diagram only — no public codebase, live integration, or vendor metrics claimed.</span>
        </div>
      `;
    }

    return `
      <div class="scase-media" data-theme="${esc(p.theme)}">
        <div class="scase-media-top">
          <span class="scase-num">${esc(p.num)}</span>
          <span class="preview-badge">${esc(p.previewBadge)}</span>
        </div>
        ${sim}
      </div>
    `;
  }

  if (stackEl) {
    stackEl.innerHTML = data.projects
      .map((p, idx) => {
        const flipClass = idx % 2 === 1 ? " flip" : "";
        const ghBtn = p.githubUrl
          ? `<a class="btn btn-ghost btn-sm" href="${esc(p.githubUrl)}" target="_blank" rel="noopener noreferrer">GitHub Repo</a>`
          : "";
        const demoBtn = p.demoUrl
          ? `<a class="btn btn-coral btn-sm" href="${esc(p.demoUrl)}" target="_blank" rel="noopener noreferrer">${esc(p.demoLabel || "Live Demo")} ↗</a>`
          : `<span class="chip">Concept Only</span>`;

        return `
          <article class="scase${flipClass}" style="--n:${idx}" data-category="${esc(p.category)}">
            ${buildInteractiveMedia(p)}
            <div class="scase-copy">
              <div>
                <div class="scase-meta-top">
                  <span class="pill ${esc(p.pillClass)}">${esc(p.status)}</span>
                  <span class="chip">${esc(p.kicker)}</span>
                </div>
                <div class="scase-stat">${esc(p.stat)}</div>
                <h3>${esc(p.title)}</h3>
                <p>${esc(p.summary)}</p>
              </div>

              <div class="scase-kv">
                <div><strong>Problem:</strong> ${esc(p.problem)}</div>
                <div><strong>Role:</strong> ${esc(p.role)}</div>
              </div>

              <ul class="scase-tags" aria-label="Technologies used">
                ${p.tech.map((t) => `<li class="chip">${esc(t)}</li>`).join("")}
              </ul>

              <div class="scase-actions">
                <button type="button" class="btn btn-ghost btn-sm" data-open-case="${esc(p.id)}">
                  Case study details<span class="sr-only"> for ${esc(p.title)}</span> →
                </button>
                ${ghBtn}
                ${demoBtn}
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  /* Wire PocketPal interactive preview bars */
  const ppPresets = {
    balanced: { label: "All Sample Categories", heights: [48, 72, 36, 84, 56, 42] },
    study: { label: "Illustrative: Student Week", heights: [64, 28, 86, 44, 32, 24] },
    travel: { label: "Illustrative: Trip Split", heights: [52, 92, 18, 60, 48, 38] }
  };

  document.querySelectorAll("[data-pp-mode]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const mode = ppPresets[btn.dataset.ppMode];
      if (!mode) return;
      document.querySelectorAll("[data-pp-mode]").forEach((b) => b.classList.toggle("active", b === btn));
      const labelEl = document.getElementById("pp-active-cat");
      if (labelEl) labelEl.textContent = mode.label;
      document.querySelectorAll("#pp-bars .sim-bar").forEach((bar, i) => {
        bar.style.height = `${mode.heights[i]}%`;
      });
    });
  });

  /* Wire SpamShield interactive rule-highlighter preview */
  const ssInput = document.getElementById("ss-input");
  const ssOutput = document.getElementById("ss-output");
  const signalRules = {
    urgency: ["urgent", "immediately", "hurry", "act now", "expires", "asap", "deadline", "now"],
    phishing: ["verify", "account", "password", "login", "bank", "suspended", "click here", "security"],
    promo: ["free", "win", "winner", "prize", "cash", "reward", "offer", "claim", "congratulations"]
  };

  function updateSpamPreview() {
    if (!ssInput || !ssOutput) return;
    const raw = ssInput.value || "";
    const lower = raw.toLowerCase();
    const hits = [];
    const allTerms = [];

    Object.entries(signalRules).forEach(([cat, words]) => {
      const matched = words.filter((w) => lower.includes(w));
      if (matched.length) {
        hits.push(`${cat}: ${matched.slice(0, 3).join(", ")}`);
        allTerms.push(...matched);
      }
    });

    let highlighted = esc(raw || "Type a sample message above...");
    [...new Set(allTerms)]
      .sort((a, b) => b.length - a.length)
      .forEach((term) => {
        const re = new RegExp(`(${term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "gi");
        highlighted = highlighted.replace(re, "<mark>$1</mark>");
      });

    ssOutput.innerHTML = `
      <div>${highlighted}</div>
      <div style="margin-top:6px;color:#ffb3b5;">${hits.length ? `Signals found → ${esc(hits.join(" | "))}` : "No rule signals matched in this text."}</div>
    `;
  }

  if (ssInput) {
    ssInput.addEventListener("input", updateSpamPreview);
    updateSpamPreview();
  }

  /* Wire AI-WebForge mini dark/light toggle preview */
  const wfToggle = document.getElementById("wf-toggle-btn");
  const wfDemo = document.getElementById("wf-demo-box");
  if (wfToggle && wfDemo) {
    wfToggle.addEventListener("click", () => wfDemo.classList.toggle("light"));
  }

  /* Filter Pills */
  const filterBtns = Array.from(document.querySelectorAll(".filter-btn"));
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const f = btn.dataset.filter;
      filterBtns.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      const cards = Array.from(document.querySelectorAll(".scase"));
      let count = 0;
      cards.forEach((c) => {
        const match = f === "all" || c.dataset.category === f;
        c.classList.toggle("is-hidden", !match);
        if (match) {
          c.style.setProperty("--n", String(count));
          count += 1;
        }
      });
      if (filterCountEl) {
        filterCountEl.textContent =
          count === cards.length
            ? `Showing all ${cards.length} case studies`
            : `Showing ${count} of ${cards.length} (${btn.textContent.trim()})`;
      }
    });
  });

  /* ------------------------------------------------------------------------
     6. Render Journey Arc & Verified Activities Bento
     ------------------------------------------------------------------------ */
  const timelineEl = document.getElementById("journey-timeline");
  if (timelineEl) {
    timelineEl.innerHTML = data.journey
      .map(
        (j) => `
        <article class="step">
          <div class="step-node" aria-hidden="true">${esc(j.step)}</div>
          <div class="step-card">
            <span class="step-when">${esc(j.when)}</span>
            <h3>${esc(j.title)}</h3>
            <p>${esc(j.description)}</p>
          </div>
        </article>
      `
      )
      .join("");
  }

  const achGridEl = document.getElementById("ach-grid");
  if (achGridEl) {
    achGridEl.innerHTML = data.activities
      .map(
        (a) => `
        <div class="ach-item">
          <strong>${esc(a.title)}</strong>
          <p>${esc(a.detail)}</p>
        </div>
      `
      )
      .join("");
  }

  /* ------------------------------------------------------------------------
     7. Case-Study Dialog (<dialog>)
     ------------------------------------------------------------------------ */
  const dlg = document.getElementById("case-dialog");
  const dlgBody = document.getElementById("case-dialog-body");
  let lastTrigger = null;

  function openCase(id, trigger) {
    if (!dlg || !dlgBody) return;
    const p = data.projects.find((x) => x.id === id);
    if (!p) return;
    lastTrigger = trigger || null;

    dlgBody.innerHTML = `
      <div class="dlg-head">
        <div>
          <span class="pill ${esc(p.pillClass)}">${esc(p.status)}</span>
          <h3 id="case-dialog-title">${esc(p.title)}</h3>
        </div>
        <button type="button" class="icon-btn" id="dlg-close" aria-label="Close case study">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>
        </button>
      </div>
      <div class="dlg-body">
        <div class="dlg-block">
          <h4>Summary</h4>
          <p>${esc(p.summary)}</p>
        </div>
        <div class="dlg-block">
          <h4>Problem Addressed</h4>
          <p>${esc(p.problem)}</p>
        </div>
        <div class="dlg-block">
          <h4>Verified Highlights</h4>
          <ul class="dlg-list">${p.highlights.map((h) => `<li>${esc(h)}</li>`).join("")}</ul>
        </div>
        <div class="dlg-block">
          <h4>Role &amp; Contribution</h4>
          <p>${esc(p.role)}</p>
        </div>
        <div class="dlg-block">
          <h4>Stack</h4>
          <div class="scase-tags">${p.tech.map((t) => `<span class="chip">${esc(t)}</span>`).join("")}</div>
        </div>
        <div class="dlg-note">${esc(p.note)}</div>
      </div>
      <div class="dlg-foot">
        ${p.demoUrl ? `<a class="btn btn-coral btn-sm" href="${esc(p.demoUrl)}" target="_blank" rel="noopener noreferrer">${esc(p.demoLabel || "Live Demo")} ↗</a>` : `<span class="chip">No public demo yet</span>`}
        ${p.githubUrl ? `<a class="btn btn-ghost btn-sm" href="${esc(p.githubUrl)}" target="_blank" rel="noopener noreferrer">GitHub Repository</a>` : ""}
      </div>
    `;
    dlg.showModal();
    const closeBtn = document.getElementById("dlg-close");
    if (closeBtn) {
      closeBtn.addEventListener("click", () => dlg.close());
      closeBtn.focus();
    }
  }

  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-open-case]");
    if (btn) openCase(btn.dataset.openCase, btn);
  });

  if (dlg) {
    dlg.addEventListener("click", (e) => {
      const r = dlg.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) {
        dlg.close();
      }
    });
    dlg.addEventListener("close", () => {
      if (lastTrigger) lastTrigger.focus();
    });
  }

  /* ------------------------------------------------------------------------
     8. Scroll Rail, Stuck Header, Active Section Spy & Reveals
     ------------------------------------------------------------------------ */
  const header = document.querySelector(".site-header");
  const rail = document.querySelector(".scroll-rail");
  let ticking = false;

  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const y = window.scrollY || 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (rail) rail.style.setProperty("--scroll-progress", max > 0 ? Math.min(1, y / max).toFixed(4) : "0");
      if (header) header.classList.toggle("is-stuck", y > 10);
      ticking = false;
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const navLinks = Array.from(document.querySelectorAll(".nav-links a, .mobile-nav-links a"));
  const sections = Array.from(document.querySelectorAll("main section[id]"));
  if ("IntersectionObserver" in window) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (!en.isIntersecting) return;
          const id = en.target.id;
          navLinks.forEach((a) => {
            const on = a.getAttribute("href") === `#${id}`;
            a.classList.toggle("active", on);
            if (on) a.setAttribute("aria-current", "true");
            else a.removeAttribute("aria-current");
          });
        });
      },
      { rootMargin: "-28% 0px -58% 0px" }
    );
    sections.forEach((s) => spy.observe(s));
  }

  const reveals = Array.from(document.querySelectorAll(".reveal, .arc-wrap"));
  if (REDUCED_MOTION || !("IntersectionObserver" in window)) {
    reveals.forEach((el) => el.classList.add("is-visible"));
  } else {
    const revObs = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("is-visible");
            obs.unobserve(en.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
    );
    reveals.forEach((el) => revObs.observe(el));
  }

  /* ------------------------------------------------------------------------
     9. Mobile Drawer, Copy Email & Mailto Composer
     ------------------------------------------------------------------------ */
  const menuToggle = document.getElementById("menu-toggle");
  const menuClose = document.getElementById("menu-close");
  const mobileNav = document.getElementById("mobile-nav");

  function openMenu() {
    if (!mobileNav) return;
    mobileNav.classList.add("open");
    mobileNav.setAttribute("aria-hidden", "false");
    menuToggle?.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
    menuClose?.focus();
  }
  function closeMenu(restore = true) {
    if (!mobileNav) return;
    mobileNav.classList.remove("open");
    mobileNav.setAttribute("aria-hidden", "true");
    menuToggle?.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
    if (restore) menuToggle?.focus();
  }

  menuToggle?.addEventListener("click", openMenu);
  menuClose?.addEventListener("click", () => closeMenu(true));
  mobileNav?.addEventListener("click", (e) => { if (e.target === mobileNav) closeMenu(true); });
  mobileNav?.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => closeMenu(false)));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && mobileNav?.classList.contains("open")) closeMenu(true);
  });

  const copyBtn = document.getElementById("copy-email-btn");
  copyBtn?.addEventListener("click", async () => {
    const email = "honeydarji02@gmail.com";
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = email;
      ta.style.position = "fixed";
      ta.style.left = "-9999px";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    copyBtn.textContent = "Copied!";
    setTimeout(() => { copyBtn.textContent = "Copy email address"; }, 2000);
  });

  const yr = document.getElementById("current-year");
  if (yr) yr.textContent = String(new Date().getFullYear());
})();
