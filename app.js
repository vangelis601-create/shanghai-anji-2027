/* ============================================================================
   2027 上海・安吉 7天6夜 獨旅手冊 — 互動應用程式邏輯
   ============================================================================ */

(function () {
  "use strict";

  const STORAGE_KEY = "shanghai_anji_2027_state_v1";

  const DEFAULT_STATE = {
    theme: "light",          // "light" | "dark"
    mode: "alpine",          // "alpine" | "rain"
    view: "itinerary",       // "itinerary" | "stay" | "checklist"
    activeDay: 1,            // 1..7
    activeFilter: "all",
    activeCheckTab: "ski",   // "ski" | "bookings" | "battery" | "mission"
    expanded: {},            // itemId -> true/false
    checks: {},              // itemId -> true/false
    customItems: {           // category -> [{id, title, note}]
      mission: [],
      ski: [],
      bookings: [],
      battery: []
    }
  };

  let state = loadState();
  let toastTimer = null;

  function cloneDefault() {
    return JSON.parse(JSON.stringify(DEFAULT_STATE));
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return cloneDefault();
      const parsed = JSON.parse(raw);
      return {
        ...cloneDefault(),
        ...parsed,
        expanded: parsed.expanded || {},
        checks: parsed.checks || {},
        customItems: {
          mission: [],
          ski: [],
          bookings: [],
          battery: [],
          ...(parsed.customItems || {})
        }
      };
    } catch {
      return cloneDefault();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }

  /* --------------------------------------------------------------------------
     Tiny SVG Icon Library (offline-safe)
     -------------------------------------------------------------------------- */
  const ICONS = {
    chevron: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>`,
    left: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>`,
    right: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>`,
    bed: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8"/><path d="M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4"/><path d="M2 16h20"/></svg>`,
    train: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="3" width="16" height="15" rx="4"/><path d="M4 11h16M8 18l-2 3M16 18l2 3"/></svg>`,
    camera: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/></svg>`,
    alert: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4M12 17h.01"/></svg>`,
    tip: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.74V17h8v-2.26A7 7 0 0 0 12 2z"/></svg>`,
    trash: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/></svg>`,
    luggage: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="6" y="7" width="12" height="14" rx="2"/><path d="M9 7V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3M9 21v1M15 21v1"/></svg>`,
    backpack: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 10a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V10Z"/><path d="M9 6V4a3 3 0 0 1 6 0v2M8 14h8"/></svg>`,
    sparkle: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3l1.9 5.8a2 2 0 0 0 1.3 1.3L21 12l-5.8 1.9a2 2 0 0 0-1.3 1.3L12 21l-1.9-5.8a2 2 0 0 0-1.3-1.3L3 12l5.8-1.9a2 2 0 0 0 1.3-1.3L12 3z"/></svg>`
  };

  const TAG_META = {
    business: { label: "核心商務", cls: "badge-crimson" },
    exhibition: { label: "科技與展覽", cls: "badge-violet" },
    ski: { label: "雙板滑雪", cls: "badge-cyan" },
    photo: { label: "攝影航拍", cls: "badge-outline-amber" },
    transit: { label: "交通關鍵", cls: "badge-slate" },
    spa: { label: "溫泉放鬆", cls: "badge-emerald" }
  };

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
  }

  /* --------------------------------------------------------------------------
     Theme & Weather Mode Sync
     -------------------------------------------------------------------------- */
  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    const metaTheme = document.getElementById("metaThemeColor");
    if (metaTheme) {
      metaTheme.setAttribute("content", state.theme === "dark" ? "#070C18" : "#0EA5E9");
    }
  }

  function applyMode() {
    document.documentElement.setAttribute("data-mode", state.mode);
    document.querySelectorAll(".seg-btn").forEach((btn) => {
      const active = btn.dataset.mode === state.mode;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-checked", String(active));
    });

    const summary = document.getElementById("modeActiveSummary");
    const heroStay = document.getElementById("heroStayMetric");
    if (state.mode === "alpine") {
      if (summary) {
        summary.innerHTML = "目前顯示：<strong>安吉雲上草原高山真雪優先</strong>。Day 4 晚執行輕裝分流，Day 5–6 搭高鐵往返安吉，01/28 下午返滬湯泉放鬆。";
      }
      if (heroStay) heroStay.textContent = TRIP_DATA.stays.alpine.architectureLabel;
    } else {
      if (summary) {
        summary.innerHTML = "目前顯示：<strong>雨天備案模式（太倉室內雪場 + 雙博物館）</strong>。取消安吉美宿並續住全季 6 晚，零行李分流負擔！";
      }
      if (heroStay) heroStay.textContent = TRIP_DATA.stays.rain.architectureLabel;
    }
  }

  /* --------------------------------------------------------------------------
     Countdowns (live from local system clock)
     -------------------------------------------------------------------------- */
  function daysUntil(isoDate) {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const [y, m, d] = isoDate.split("-").map(Number);
    const target = new Date(y, m - 1, d);
    return Math.ceil((target - today) / (1000 * 60 * 60 * 24));
  }

  function renderCountdowns() {
    const el = document.getElementById("countdownCluster");
    if (!el) return;
    const dOut = daysUntil(TRIP_DATA.meta.hsrOutAlarmDate);
    const dTrip = daysUntil(TRIP_DATA.meta.startDate);
    const fmt = (n) => (n > 0 ? `${n} 天` : n === 0 ? "今天" : "已過");

    el.innerHTML = `
      <div class="countdown-box">
        <span class="cd-num tabular">${fmt(dOut)}</span>
        <span class="cd-label">01/13 搶票</span>
      </div>
      <div class="countdown-box">
        <span class="cd-num tabular">${fmt(dTrip)}</span>
        <span class="cd-label">01/23 出發</span>
      </div>
    `;
  }

  /* --------------------------------------------------------------------------
     Navigation & Views
     -------------------------------------------------------------------------- */
  function switchView(view) {
    state.view = view;
    saveState();

    document.querySelectorAll("[data-view]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.view === view);
    });
    document.querySelectorAll(".view-section").forEach((sec) => {
      sec.classList.toggle("active", sec.id === `view-${view}`);
    });

    if (view === "stay") renderStayView();
    if (view === "checklist") renderChecklistView();
    if (view === "itinerary") renderItineraryView();
  }

  /* --------------------------------------------------------------------------
     Itinerary View
     -------------------------------------------------------------------------- */
  function getDayItems(dayObj) {
    const base = dayObj.items ? [...dayObj.items] : [];
    const dyn = dayObj.dynamicItems ? (dayObj.dynamicItems[state.mode] || []) : [];
    return [...base, ...dyn];
  }

  function isItemExpanded(id, isPriority) {
    if (Object.prototype.hasOwnProperty.call(state.expanded, id)) {
      return state.expanded[id];
    }
    return Boolean(isPriority); // Priority cards open by default
  }

  function renderDayTabs() {
    const container = document.getElementById("dayTabs");
    if (!container) return;
    container.innerHTML = TRIP_DATA.days
      .map((d) => {
        const active = d.day === state.activeDay;
        const label =
          d.day === 6
            ? state.mode === "alpine" ? "雪道・湯泉" : "雙展・湯泉"
            : d.day === 5
              ? state.mode === "alpine" ? "安吉高山" : "太倉室內"
              : d.shortTag;
        return `
          <button
            class="day-tab ${active ? "active" : ""} ${d.isDynamic ? "is-dynamic" : ""}"
            role="tab"
            type="button"
            aria-selected="${active}"
            style="--tab-accent: ${d.accent};"
            data-day="${d.day}"
          >
            <div class="dt-top">
              <span class="dt-num tabular">DAY ${d.day}</span>
              <span class="dt-dot" aria-hidden="true"></span>
            </div>
            <span class="dt-date tabular">${d.date} (${d.weekday})</span>
            <span class="dt-tag">${esc(label)}</span>
          </button>
        `;
      })
      .join("");
  }

  function renderFilterChips() {
    const container = document.getElementById("filterChips");
    if (!container) return;
    container.innerHTML = TRIP_DATA.filters
      .map(
        (f) => `
          <button
            type="button"
            class="filter-chip ${state.activeFilter === f.id ? "active" : ""}"
            data-filter="${f.id}"
          >${esc(f.label)}</button>
        `
      )
      .join("");
  }

  function renderTimelineCard(item) {
    const expanded = isItemExpanded(item.id, item.isPriority);
    const badges = (item.tags || [])
      .map((t) => {
        const m = TAG_META[t];
        return m ? `<span class="badge ${m.cls}">${m.label}</span>` : "";
      })
      .join("");

    const infoBoxes = [];
    if (item.transit) {
      infoBoxes.push(`
        <div class="info-box ib-transit">
          <strong class="ib-label">${ICONS.train} 交通與路線</strong>
          <div>${item.transit}</div>
        </div>
      `);
    }
    if (item.camera) {
      infoBoxes.push(`
        <div class="info-box ib-camera">
          <strong class="ib-label">${ICONS.camera} 拍攝機位與參數</strong>
          <div>${item.camera}</div>
        </div>
      `);
    }
    if (item.alert) {
      infoBoxes.push(`
        <div class="info-box ib-alert">
          <strong class="ib-label">${ICONS.alert} 重要提醒</strong>
          <div>${item.alert}</div>
        </div>
      `);
    }
    if (item.tips) {
      infoBoxes.push(`
        <div class="info-box ib-tip">
          <strong class="ib-label">${ICONS.tip} 獨旅 Pro-Tip</strong>
          <div>${item.tips}</div>
        </div>
      `);
    }

    const detailsList =
      item.details && item.details.length
        ? `<ul class="detail-list">${item.details.map((li) => `<li>${li}</li>`).join("")}</ul>`
        : "";

    const hasBody = infoBoxes.length > 0 || detailsList.length > 0;

    return `
      <article
        class="tl-card ${expanded ? "expanded" : ""} ${item.isPriority ? "is-priority" : ""}"
        style="--item-accent: ${item.accent || "#0EA5E9"};"
      >
        <button class="tl-header" type="button" aria-expanded="${expanded}" data-toggle-card="${item.id}">
          <div class="tl-head-main">
            <div class="tl-time-row">
              <span class="tl-time tabular">${esc(item.time)}</span>
              ${item.isPriority ? `<span class="badge badge-crimson">PRIORITY</span>` : ""}
              ${badges}
            </div>
            <h3 class="tl-title">${esc(item.title)}</h3>
            <p class="tl-subtitle">${esc(item.subtitle)}</p>
          </div>
          ${hasBody ? `<span class="tl-chevron" aria-hidden="true">${ICONS.chevron}</span>` : ""}
        </button>
        ${
          hasBody
            ? `
          <div class="tl-body-wrap">
            <div class="tl-body-inner">
              <div class="tl-body">
                ${detailsList}
                ${infoBoxes.length ? `<div class="info-grid">${infoBoxes.join("")}</div>` : ""}
              </div>
            </div>
          </div>`
            : ""
        }
      </article>
    `;
  }

  function renderItineraryView() {
    renderDayTabs();
    renderFilterChips();

    const dayObj = TRIP_DATA.days.find((d) => d.day === state.activeDay) || TRIP_DATA.days[0];
    const items = getDayItems(dayObj);
    const filtered =
      state.activeFilter === "all"
        ? items
        : items.filter((it) => (it.tags || []).includes(state.activeFilter));

    const stayText = dayObj.stayByMode ? dayObj.stayByMode[state.mode] : dayObj.stay;

    // Update expand-all button label
    const allOpen =
      filtered.length > 0 && filtered.every((it) => isItemExpanded(it.id, it.isPriority));
    const toggleBtn = document.getElementById("toggleAllCards");
    if (toggleBtn) {
      toggleBtn.querySelector("span").textContent = allOpen ? "全部收合" : "全部展開";
      toggleBtn.dataset.allOpen = String(allOpen);
    }

    const modeBanner = dayObj.isDynamic
      ? `
        <div class="mode-banner-inline">
          <span>${
            state.mode === "alpine"
              ? "☀️ 晴朗／微雪模式已套用：本日顯示安吉高山滑雪行程"
              : "🌧️ 雨天備案模式已套用：本日已切換為太倉室內雪場／雙博物館方案"
          }</span>
          <button type="button" class="filter-chip" data-quick-toggle-mode="1">
            切換至${state.mode === "alpine" ? "雨天備案" : "安吉高山"}
          </button>
        </div>`
      : "";

    const dayContent = document.getElementById("dayContent");
    dayContent.innerHTML = `
      <div class="day-header-card" style="--day-accent: ${dayObj.accent};">
        <div class="dh-meta">
          <span class="badge badge-slate tabular">DAY ${dayObj.day} · 2027/${dayObj.date} (${dayObj.weekday})</span>
          ${dayObj.isDynamic ? `<span class="badge ${state.mode === "alpine" ? "badge-cyan" : "badge-violet"}">雙軌連動日</span>` : ""}
          ${dayObj.day === 3 ? `<span class="badge badge-crimson">核心辦事 + 12:00 決策日</span>` : ""}
          ${dayObj.day === 7 ? `<span class="badge badge-gold tabular">PVG 12:05 起飛</span>` : ""}
        </div>
        <h2 class="dh-title">${esc(dayObj.title)}</h2>
        <p class="dh-summary">${esc(dayObj.summary)}</p>
        ${modeBanner}
        <div class="dh-stay-bar">
          <span class="dh-stay-item">${ICONS.bed} <strong>當晚住宿：</strong>${esc(stayText)}</span>
          <span class="dh-stay-item tabular"><strong>篩選顯示：</strong>${filtered.length} / ${items.length} 個節點</span>
        </div>
      </div>
      ${
        filtered.length
          ? `<div class="timeline" style="--day-accent: ${dayObj.accent};">${filtered.map(renderTimelineCard).join("")}</div>`
          : `<div class="empty-filter">此日期沒有符合「${esc(
              (TRIP_DATA.filters.find((f) => f.id === state.activeFilter) || {}).label
            )}」的行程節點。<br/><button type="button" class="filter-chip" style="margin-top:10px" data-filter="all">顯示本日全部行程</button></div>`
      }
    `;

    // Bottom Pager
    const prevDay = TRIP_DATA.days.find((d) => d.day === state.activeDay - 1);
    const nextDay = TRIP_DATA.days.find((d) => d.day === state.activeDay + 1);
    document.getElementById("dayPager").innerHTML = `
      <button type="button" class="pager-btn" ${prevDay ? `data-day="${prevDay.day}"` : "disabled"}>
        ${ICONS.left}
        <span>${prevDay ? `Day ${prevDay.day} · ${prevDay.date}` : "已是第一天"}</span>
      </button>
      <button type="button" class="pager-btn" ${nextDay ? `data-day="${nextDay.day}"` : "disabled"}>
        <span>${nextDay ? `Day ${nextDay.day} · ${nextDay.date}` : "行程終點"}</span>
        ${ICONS.right}
      </button>
    `;
  }

  /* --------------------------------------------------------------------------
     Stay & Luggage View ("4+1+1")
     -------------------------------------------------------------------------- */
  function renderStayView() {
    const stayData = TRIP_DATA.stays[state.mode];
    const barHtml = stayData.bars
      .map(
        (b) => `
          <div class="stay-bar-seg ${b.style}" style="grid-column: span ${b.span};">
            <strong>${esc(b.title)}</strong>
            <span class="tabular">${esc(b.sub)}</span>
          </div>
        `
      )
      .join("");

    const cardsHtml = stayData.segments
      .map(
        (s) => `
          <div class="stay-detail-card ${s.cardClass}">
            <div><span class="badge ${s.badgeClass}">${esc(s.badge)}</span></div>
            <h3 class="stay-card-name">${esc(s.name)}</h3>
            <div class="stay-kv">
              <div><strong class="tabular">日期：</strong>${esc(s.dates)}</div>
              <div><strong>房型：</strong>${esc(s.room)}</div>
              <div><strong>位置：</strong>${esc(s.location)}</div>
            </div>
            <div class="stay-note">${esc(s.note)}</div>
          </div>
        `
      )
      .join("");

    const luggageHtml =
      stayData.luggage.mode === "alpine"
        ? `
          <div class="luggage-grid">
            <div class="luggage-box box-store">
              <h4>${ICONS.luggage} ${esc(stayData.luggage.storeTitle)}</h4>
              <ul class="luggage-list">
                ${stayData.luggage.storeItems.map((t) => `<li><span class="l-dot"></span><span>${esc(t)}</span></li>`).join("")}
              </ul>
            </div>
            <div class="luggage-box box-carry">
              <h4>${ICONS.backpack} ${esc(stayData.luggage.carryTitle)}</h4>
              <ul class="luggage-list">
                ${stayData.luggage.carryItems.map((t) => `<li><span class="l-dot"></span><span>${esc(t)}</span></li>`).join("")}
              </ul>
            </div>
          </div>
        `
        : `
          <div class="luggage-grid">
            <div class="luggage-box box-rain">
              <h4>${ICONS.sparkle} ${esc(stayData.luggage.rainTitle)}</h4>
              <ul class="luggage-list">
                ${stayData.luggage.rainItems.map((t) => `<li><span class="l-dot"></span><span>${esc(t)}</span></li>`).join("")}
              </ul>
            </div>
          </div>
        `;

    const budgetHtml = TRIP_DATA.budgetHighlights
      .map(
        (b) => `
          <div class="budget-tile">
            <span class="bt-label">${esc(b.label)}</span>
            <strong class="bt-val tabular">${esc(b.val)}</strong>
            <span class="bt-note">${esc(b.note)}</span>
          </div>
        `
      )
      .join("");

    document.getElementById("stayContent").innerHTML = `
      <div class="glass-card">
        <div class="section-head">
          <div>
            <h2 class="section-title">
              ${state.mode === "alpine" ? "「4 + 1 + 1」分段住宿視覺時間軸" : "「無縫 6 晚」雨天備案住宿時間軸"}
              <span class="badge ${state.mode === "alpine" ? "badge-cyan" : "badge-violet"}">${state.mode === "alpine" ? "安吉模式" : "太倉備案"}</span>
            </h2>
            <p class="section-sub">${esc(stayData.summary)}</p>
          </div>
          <button type="button" class="ghost-btn" data-quick-toggle-mode="1">
            切換比較${state.mode === "alpine" ? "雨天連住方案" : "4+1+1 分段方案"}
          </button>
        </div>

        <div class="stay-bar-scroll">
          <div class="stay-bar-inner">
            <div class="stay-bar-track">${barHtml}</div>
            <div class="stay-nights-axis tabular">
              <span>N1 · 01/23</span>
              <span>N2 · 01/24</span>
              <span>N3 · 01/25</span>
              <span>N4 · 01/26</span>
              <span>N5 · 01/27</span>
              <span>N6 · 01/28</span>
            </div>
          </div>
        </div>

        <div class="stay-cards-grid">${cardsHtml}</div>
      </div>

      <div class="glass-card" style="margin-top:14px;">
        <div class="section-head">
          <div>
            <h2 class="section-title">${state.mode === "alpine" ? "01/27 輕裝行李分流策略（Luggage Split）" : "免分流行李策略（太倉當日來回）"}</h2>
            <p class="section-sub">${state.mode === "alpine" ? "將貴重文件、DJI Flip 與大行李箱留在上海，只背輕裝雙肩包上山享受滑雪。" : "雨天切換為全季 6 晚連住後，無須寄放行李或搬動大件衣物。"}</p>
          </div>
        </div>
        ${luggageHtml}
      </div>

      <div class="glass-card" style="margin-top:14px;">
        <div class="section-head">
          <div>
            <h2 class="section-title">關鍵費用與預算速覽</h2>
            <p class="section-sub">以人民幣（CNY）紀錄已知參考費用，方便出發前精算與訂單核對。</p>
          </div>
        </div>
        <div class="budget-grid">${budgetHtml}</div>
      </div>
    `;
  }

  /* --------------------------------------------------------------------------
     Checklists View (localStorage persisted)
     -------------------------------------------------------------------------- */
  function getCategoryItems(catKey) {
    const base = TRIP_DATA.checklists[catKey].items || [];
    const custom = state.customItems[catKey] || [];
    return [...base, ...custom.map((c) => ({ ...c, isCustom: true, badge: "自訂", badgeClass: "badge-emerald" }))];
  }

  function getOverallProgress() {
    let total = 0;
    let done = 0;
    Object.keys(TRIP_DATA.checklists).forEach((k) => {
      const items = getCategoryItems(k);
      total += items.length;
      done += items.filter((it) => state.checks[it.id]).length;
    });
    return { total, done, pct: total ? Math.round((done / total) * 100) : 0 };
  }

  function updateProgressBadges() {
    const { pct } = getOverallProgress();
    const navBadge = document.getElementById("navCheckBadge");
    const mobBadge = document.getElementById("mobCheckBadge");
    if (navBadge) navBadge.textContent = `${pct}%`;
    if (mobBadge) mobBadge.textContent = `${pct}%`;

    const missionItems = getCategoryItems("mission");
    const missionDone = missionItems.filter((it) => state.checks[it.id]).length;
    const missionEl = document.getElementById("missionIdCount");
    if (missionEl) missionEl.textContent = `${missionDone} / ${missionItems.length}`;
  }

  function renderCheckItemRow(it) {
    const checked = Boolean(state.checks[it.id]);
    return `
      <div class="check-item ${checked ? "checked" : ""}">
        <input type="checkbox" id="chk-${esc(it.id)}" data-check-id="${esc(it.id)}" ${checked ? "checked" : ""} />
        <label class="check-body" for="chk-${esc(it.id)}">
          <div class="check-title-row">
            <span class="check-title">${esc(it.title)}</span>
            ${it.badge ? `<span class="badge ${it.badgeClass || "badge-slate"}">${esc(it.badge)}</span>` : ""}
          </div>
          ${it.note ? `<p class="check-note">${esc(it.note)}</p>` : ""}
        </label>
        ${
          it.isCustom
            ? `<button type="button" class="del-custom-btn" data-del-custom="${esc(it.id)}" title="刪除自訂項目" aria-label="刪除自訂項目">${ICONS.trash}</button>`
            : ""
        }
      </div>
    `;
  }

  function renderChecklistView() {
    const { total, done, pct } = getOverallProgress();
    const tabOrder = ["ski", "bookings", "battery", "mission"];
    const activeCat = TRIP_DATA.checklists[state.activeCheckTab] ? state.activeCheckTab : "ski";
    const cat = TRIP_DATA.checklists[activeCat];
    const items = getCategoryItems(activeCat);

    const tabsHtml = tabOrder
      .map((k) => {
        const cItems = getCategoryItems(k);
        const cDone = cItems.filter((i) => state.checks[i.id]).length;
        return `
          <button type="button" class="subtab-btn ${activeCat === k ? "active" : ""}" data-check-tab="${k}">
            <span>${esc(TRIP_DATA.checklists[k].short)}</span>
            <span class="subtab-count tabular">${cDone}/${cItems.length}</span>
          </button>
        `;
      })
      .join("");

    const rentalsHtml =
      activeCat === "ski" && cat.rentals
        ? `
          <div style="margin-top:16px;">
            <h4 style="margin:0 0 8px;font-size:0.9rem;font-weight:800;">安吉現場租借參考（免自帶）</h4>
            <div class="rental-grid">
              ${cat.rentals
                .map(
                  (r) => `
                  <div class="rental-card">
                    <div>
                      <strong>${esc(r.name)}</strong>
                      <div style="font-size:0.74rem;color:var(--text-muted);">${esc(r.note)}</div>
                    </div>
                    <span class="badge ${r.price.includes("免") ? "badge-emerald" : "badge-slate"} tabular">${esc(r.price)}</span>
                  </div>`
                )
                .join("")}
            </div>
          </div>
        `
        : "";

    document.getElementById("checklistContent").innerHTML = `
      <div class="glass-card checklist-overview">
        <div class="progress-row">
          <span>行前與裝備整體完成度</span>
          <span class="tabular" style="color:var(--cyan-deep);">${done} / ${total} 項已完成（${pct}%）</span>
        </div>
        <div class="progress-track" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100">
          <div class="progress-fill" style="width:${pct}%;"></div>
        </div>
        <div class="checklist-subtabs">${tabsHtml}</div>
      </div>

      <div class="glass-card" style="margin-top:14px;">
        <div class="section-head" style="margin-bottom:10px;">
          <h2 class="section-title">${esc(cat.title)}</h2>
          <span class="badge badge-slate tabular">自動儲存至本機</span>
        </div>
        <div class="callout-banner ${cat.calloutClass}">${cat.callout}</div>
        <div class="check-list">
          ${items.map(renderCheckItemRow).join("")}
        </div>
        ${rentalsHtml}

        <form class="add-item-form" id="addCustomForm" autocomplete="off">
          <input type="text" id="customItemInput" placeholder="新增個人提醒項目至「${esc(cat.short)}」…" maxlength="80" />
          <button type="submit" class="btn-primary">＋ 新增</button>
        </form>

        <div class="checklist-footer-actions">
          <button type="button" class="ghost-btn" id="resetCatChecks">重置此分類勾選</button>
        </div>
      </div>
    `;
  }

  /* --------------------------------------------------------------------------
     Mission Modal (ID checklist + Weather decision matrix)
     -------------------------------------------------------------------------- */
  function openMissionModal() {
    const modal = document.getElementById("missionModal");
    if (!modal) return;
    renderMissionModalBody();
    modal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeMissionModal() {
    const modal = document.getElementById("missionModal");
    if (!modal) return;
    modal.hidden = true;
    document.body.style.overflow = "";
  }

  function renderMissionModalBody() {
    const body = document.getElementById("missionModalBody");
    if (!body) return;
    const missionItems = getCategoryItems("mission");

    body.innerHTML = `
      <div class="callout-banner callout-crimson" style="margin-bottom:0;">
        <strong>Day 3（2027/01/25 週一）09:30 AM</strong> 前抵達東海證券（上海營業部）。若需補件或複核，已保留 <strong>Day 4 上午</strong> 為緩衝窗口。
      </div>
      <div>
        <h4 style="margin:0 0 8px;font-size:0.9rem;font-weight:800;">臨櫃必帶證件（與主清單同步）</h4>
        <div class="check-list">
          ${missionItems.map(renderCheckItemRow).join("")}
        </div>
      </div>
      <div>
        <h4 style="margin:0 0 8px;font-size:0.9rem;font-weight:800;">01/25 12:00 PM 天氣決策矩陣</h4>
        <div class="decision-matrix">
          <div class="dm-card dm-alpine">
            <h4>☀️ 晴朗 ／ 微雪</h4>
            <div>維持安吉「墅野印象」美宿，購買雲上草原單日雪票，確認 01/28 14:15 接送車。</div>
            <button type="button" class="dm-apply-btn" data-apply-mode="alpine">
              ${state.mode === "alpine" ? "✓ 目前使用中" : "套用安吉高山模式"}
            </button>
          </div>
          <div class="dm-card dm-rain">
            <h4>🌧️ 強降雨 且 &gt; 6°C</h4>
            <div>12:00 前免費取消安吉民宿，補訂 01/27 全季連住，啟動太倉室內雪場＋雙博物館。</div>
            <button type="button" class="dm-apply-btn" data-apply-mode="rain">
              ${state.mode === "rain" ? "✓ 目前使用中" : "套用雨天備案模式"}
            </button>
          </div>
        </div>
      </div>
      <button type="button" class="btn-primary" id="jumpDay3Btn" style="width:100%;">
        前往 Day 3（01/25 東海證券 ＆ 決策點）行程
      </button>
    `;
  }

  /* --------------------------------------------------------------------------
     Event Delegation
     -------------------------------------------------------------------------- */
  function setMode(newMode, notify = true) {
    if (state.mode === newMode) return;
    state.mode = newMode;
    saveState();
    applyMode();
    if (state.view === "itinerary") renderItineraryView();
    if (state.view === "stay") renderStayView();
    if (!document.getElementById("missionModal").hidden) renderMissionModalBody();
    if (notify) {
      showToast(
        newMode === "alpine"
          ? "已切換：☀️ 安吉高山真雪優先（Day 4–6 與住宿已更新）"
          : "已切換：🌧️ 太倉室內備案 + 雙博物館（已更新為 6 晚連住）"
      );
    }
  }

  function bindEvents() {
    // Theme toggle
    document.getElementById("themeToggle")?.addEventListener("click", () => {
      state.theme = state.theme === "light" ? "dark" : "light";
      saveState();
      applyTheme();
      showToast(state.theme === "dark" ? "已切換為「賽博夜城」深色模式" : "已切換為「高山初雪」淺色模式");
    });

    // Mission drawer triggers
    document.getElementById("missionBtn")?.addEventListener("click", openMissionModal);
    document.getElementById("openMissionDrawer")?.addEventListener("click", openMissionModal);
    document.getElementById("closeMissionModal")?.addEventListener("click", closeMissionModal);
    document.getElementById("missionModal")?.addEventListener("click", (e) => {
      if (e.target.id === "missionModal") closeMissionModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeMissionModal();
    });

    // Mode segmented buttons
    document.querySelectorAll(".seg-btn").forEach((btn) => {
      btn.addEventListener("click", () => setMode(btn.dataset.mode));
    });

    // Expand / Collapse all cards
    document.getElementById("toggleAllCards")?.addEventListener("click", (e) => {
      const btn = e.currentTarget;
      const openNow = btn.dataset.allOpen !== "true";
      const dayObj = TRIP_DATA.days.find((d) => d.day === state.activeDay);
      if (!dayObj) return;
      getDayItems(dayObj).forEach((it) => {
        state.expanded[it.id] = openNow;
      });
      saveState();
      renderItineraryView();
    });

    // Global delegated clicks
    document.addEventListener("click", (e) => {
      const viewBtn = e.target.closest("[data-view]");
      if (viewBtn) {
        switchView(viewBtn.dataset.view);
        return;
      }

      const dayBtn = e.target.closest("[data-day]");
      if (dayBtn && !dayBtn.disabled) {
        state.activeDay = Number(dayBtn.dataset.day);
        saveState();
        renderItineraryView();
        // Smooth scroll to top of day tabs if clicked from pager
        if (dayBtn.classList.contains("pager-btn")) {
          document.querySelector(".day-tabs-wrap")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }
        return;
      }

      const filterBtn = e.target.closest("[data-filter]");
      if (filterBtn) {
        state.activeFilter = filterBtn.dataset.filter;
        saveState();
        renderItineraryView();
        return;
      }

      const cardBtn = e.target.closest("[data-toggle-card]");
      if (cardBtn) {
        const id = cardBtn.dataset.toggleCard;
        const card = cardBtn.closest(".tl-card");
        const nextOpen = !card.classList.contains("expanded");
        state.expanded[id] = nextOpen;
        saveState();
        card.classList.toggle("expanded", nextOpen);
        cardBtn.setAttribute("aria-expanded", String(nextOpen));
        return;
      }

      const quickToggle = e.target.closest("[data-quick-toggle-mode]");
      if (quickToggle) {
        setMode(state.mode === "alpine" ? "rain" : "alpine");
        return;
      }

      const applyModeBtn = e.target.closest("[data-apply-mode]");
      if (applyModeBtn) {
        setMode(applyModeBtn.dataset.applyMode);
        return;
      }

      const checkTabBtn = e.target.closest("[data-check-tab]");
      if (checkTabBtn) {
        state.activeCheckTab = checkTabBtn.dataset.checkTab;
        saveState();
        renderChecklistView();
        return;
      }

      const delBtn = e.target.closest("[data-del-custom]");
      if (delBtn) {
        const id = delBtn.dataset.delCustom;
        Object.keys(state.customItems).forEach((k) => {
          state.customItems[k] = (state.customItems[k] || []).filter((it) => it.id !== id);
        });
        delete state.checks[id];
        saveState();
        updateProgressBadges();
        if (state.view === "checklist") renderChecklistView();
        if (!document.getElementById("missionModal").hidden) renderMissionModalBody();
        showToast("已刪除自訂項目");
        return;
      }

      if (e.target.closest("#jumpDay3Btn")) {
        closeMissionModal();
        state.activeDay = 3;
        state.activeFilter = "all";
        switchView("itinerary");
        document.querySelector(".day-tabs-wrap")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
        return;
      }

      if (e.target.closest("#resetCatChecks")) {
        const items = getCategoryItems(state.activeCheckTab);
        items.forEach((it) => {
          delete state.checks[it.id];
        });
        saveState();
        updateProgressBadges();
        renderChecklistView();
        showToast("已重置此分類勾選狀態");
      }
    });

    // Checkbox change
    document.addEventListener("change", (e) => {
      const chk = e.target.closest("[data-check-id]");
      if (!chk) return;
      const id = chk.dataset.checkId;
      state.checks[id] = chk.checked;
      saveState();
      updateProgressBadges();
      chk.closest(".check-item")?.classList.toggle("checked", chk.checked);
      if (state.view === "checklist") renderChecklistView();
    });

    // Add custom item form submit
    document.addEventListener("submit", (e) => {
      if (e.target.id !== "addCustomForm") return;
      e.preventDefault();
      const input = document.getElementById("customItemInput");
      const val = (input?.value || "").trim();
      if (!val) return;
      const cat = state.activeCheckTab;
      if (!state.customItems[cat]) state.customItems[cat] = [];
      state.customItems[cat].push({
        id: `c-${Date.now()}`,
        title: val,
        note: "個人自訂備忘"
      });
      saveState();
      updateProgressBadges();
      renderChecklistView();
      showToast("已新增自訂檢核項目");
    });
  }

  /* --------------------------------------------------------------------------
     Init
     -------------------------------------------------------------------------- */
  function init() {
    applyTheme();
    applyMode();
    renderCountdowns();
    updateProgressBadges();
    switchView(state.view);
    bindEvents();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
