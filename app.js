/* 生活風格自媒體｜90 天成長突破企劃看板 — 主應用邏輯 */

const STORAGE_KEY = "lifestyle_90day_plan_v1";

const TAB_META = {
  overview: { eyebrow: "DAY 1 – DAY 90・彈性排程專案", title: "總覽儀表板" },
  calendar: { eyebrow: "CONTENT ROADMAP・多視圖協作", title: "90 天內容日曆" },
  strategy: { eyebrow: "BREAKTHROUGH SYSTEM・帳號診斷與測試", title: "突破停滯策略" },
  library:  { eyebrow: "HOOKS & SOP・可複製腳本資產", title: "爆款鉤子與模板" },
  kpi:      { eyebrow: "ANALYTICS & REVIEW・每週數據迭代", title: "KPI 與週復盤" }
};

let state = loadState();
let currentTab = "overview";
let calendarView = "grid";
let activeItemId = null;
let hookFilterCat = "all";
let hookFilterPillar = "all";
let hookSearch = "";

// ---------- State & Storage ----------
function buildDefaultState() {
  const items = DEFAULT_CALENDAR.map((d, idx) => ({
    id: `item_d${d.day}_${idx}`,
    day: d.day,
    week: Math.ceil(d.day / 7),
    phase: d.phase,
    pillar: d.pillar,
    funnel: d.funnel,
    platforms: [...d.platforms],
    format: d.format,
    title: d.title,
    hook: d.hook,
    brief: d.brief,
    cta: d.cta,
    owner: d.owner,
    hours: d.hours,
    repurpose: d.repurpose,
    status: "todo",
    deliverables: (d.deliverables || ["腳本定稿", "拍攝／設計完成", "發布與留言互動"]).map((t, i) => ({
      id: `dl_${d.day}_${i}`,
      text: t,
      done: false
    })),
    metrics: { reach: "", interactions: "", saves: "", shares: "", followers: "", note: "" }
  }));

  return {
    version: 1,
    items,
    diagnostics: {},
    abTests: DEFAULT_AB_TESTS.map(a => ({ ...a })),
    kpis: DEFAULT_KPI.map(k => ({ ...k })),
    weeklyReviews: DEFAULT_WEEKLY_REVIEWS.map(w => ({ ...w })),
    nextId: 100
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return buildDefaultState();
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.items)) return buildDefaultState();
    return {
      ...buildDefaultState(),
      ...parsed
    };
  } catch (e) {
    console.warn("讀取 localStorage 失敗，使用預設資料", e);
    return buildDefaultState();
  }
}

let saveTimer = null;
function saveState(silent = false) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    if (!silent) {
      const ind = document.getElementById("savedIndicator");
      if (ind) {
        ind.textContent = "已儲存 " + new Date().toLocaleTimeString("zh-TW", { hour12: false });
        clearTimeout(saveTimer);
        saveTimer = setTimeout(() => { ind.textContent = "已自動儲存於本機瀏覽器"; }, 2200);
      }
    }
  } catch (e) {
    toast("儲存空間已滿，建議先匯出 JSON 備份");
  }
  updateGlobalProgress();
}

// ---------- Helpers ----------
function esc(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function fmtNum(n) {
  const num = Number(n);
  if (!Number.isFinite(num)) return "0";
  return num.toLocaleString("zh-TW");
}

function toast(msg) {
  const wrap = document.getElementById("toastContainer");
  const el = document.createElement("div");
  el.className = "toast";
  el.textContent = msg;
  wrap.appendChild(el);
  setTimeout(() => {
    el.style.opacity = "0";
    el.style.transform = "translateY(8px)";
    el.style.transition = "all 0.2s";
    setTimeout(() => el.remove(), 220);
  }, 2400);
}

function sortedItems() {
  return [...state.items].sort((a, b) => a.day - b.day || String(a.id).localeCompare(String(b.id)));
}

function calcDerivedMetrics(m) {
  const reach = Number(m?.reach) || 0;
  const inter = Number(m?.interactions) || 0;
  const saves = Number(m?.saves) || 0;
  const shares = Number(m?.shares) || 0;
  const totalEng = inter + saves + shares;
  return {
    engRate: reach > 0 ? ((totalEng / reach) * 100).toFixed(2) : null,
    saveRate: reach > 0 ? ((saves / reach) * 100).toFixed(2) : null,
    hasData: reach > 0 || inter > 0 || saves > 0 || shares > 0 || (Number(m?.followers) || 0) > 0
  };
}

function aggregateLoggedMetrics() {
  let count = 0, reach = 0, inter = 0, saves = 0, shares = 0, followers = 0;
  state.items.forEach(item => {
    const m = item.metrics || {};
    const d = calcDerivedMetrics(m);
    if (d.hasData) {
      count++;
      reach += Number(m.reach) || 0;
      inter += Number(m.interactions) || 0;
      saves += Number(m.saves) || 0;
      shares += Number(m.shares) || 0;
      followers += Number(m.followers) || 0;
    }
  });
  return {
    count, reach, inter, saves, shares, followers,
    avgEngRate: reach > 0 ? (((inter + saves + shares) / reach) * 100).toFixed(2) : "—",
    avgSaveRate: reach > 0 ? ((saves / reach) * 100).toFixed(2) : "—"
  };
}

function updateGlobalProgress() {
  const total = state.items.length || 1;
  const done = state.items.filter(i => i.status === "done").length;
  const pct = Math.round((done / total) * 100);
  const totalHrs = state.items.reduce((s, i) => s + (Number(i.hours) || 0), 0);
  const doneHrs = state.items.filter(i => i.status === "done").reduce((s, i) => s + (Number(i.hours) || 0), 0);

  document.getElementById("navDoneBadge").textContent = `${done}/${state.items.length}`;
  document.getElementById("sidebarPct").textContent = `${pct}%`;
  document.getElementById("mobilePct").textContent = `${pct}%`;
  document.getElementById("sidebarBar").style.width = `${pct}%`;
  document.getElementById("sidebarHours").textContent = `已完成 ${doneHrs.toFixed(1)} / ${totalHrs.toFixed(1)} 小時`;
}

// ---------- Navigation ----------
function switchTab(tab) {
  currentTab = tab;
  document.querySelectorAll(".nav-item").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.tab === tab);
  });
  document.querySelectorAll(".tab-panel").forEach(p => {
    p.classList.toggle("active", p.id === `tab-${tab}`);
  });
  const meta = TAB_META[tab] || TAB_META.overview;
  document.getElementById("pageEyebrow").textContent = meta.eyebrow;
  document.getElementById("pageTitle").textContent = meta.title;

  if (tab === "overview") renderOverview();
  if (tab === "calendar") renderCalendar();
  if (tab === "strategy") renderStrategy();
  if (tab === "library") renderLibrary();
  if (tab === "kpi") renderKpi();

  closeMobileMenu();
  window.scrollTo({ top: 0, behavior: "instant" });
}

function closeMobileMenu() {
  document.getElementById("sidebar").classList.remove("open");
  document.getElementById("sidebarBackdrop").classList.remove("open");
}

// ---------- Render: Overview ----------
function renderOverview() {
  const items = sortedItems();
  const total = items.length;
  const done = items.filter(i => i.status === "done").length;
  const inProg = items.filter(i => i.status === "in_prog" || i.status === "scheduled").length;
  const pct = total ? Math.round((done / total) * 100) : 0;
  const totalHrs = items.reduce((s, i) => s + (Number(i.hours) || 0), 0);
  const avgWeekHrs = (totalHrs / 13).toFixed(1);

  const diagDone = DIAGNOSTIC_ITEMS.filter(d => state.diagnostics[d.id]).length;
  const diagTotal = DIAGNOSTIC_ITEMS.length;
  const agg = aggregateLoggedMetrics();

  // Ring geometry
  const r = 48;
  const c = 2 * Math.PI * r;
  const offset = c - (pct / 100) * c;

  // Pillar stats
  const pillarHtml = Object.values(PILLARS).map(p => {
    const cnt = items.filter(i => i.pillar === p.key).length;
    const pDone = items.filter(i => i.pillar === p.key && i.status === "done").length;
    const share = total ? Math.round((cnt / total) * 100) : 0;
    return `
      <div>
        <div class="bar-row-head">
          <span><i class="dot" style="background:${p.color}"></i>${esc(p.label)}</span>
          <span style="color:var(--ink-secondary)">${cnt} 篇（${share}% / 目標 ${p.target}%）・已完 ${pDone}</span>
        </div>
        <div class="progress-track">
          <div class="progress-fill" style="width:${share}%; background:${p.color}"></div>
        </div>
      </div>`;
  }).join("");

  // Funnel stats
  const funnelCounts = Object.values(FUNNELS).map(f => ({
    ...f,
    count: items.filter(i => i.funnel === f.key).length
  }));
  const funnelStack = funnelCounts.map(f => {
    const w = total ? (f.count / total) * 100 : 0;
    return `<div class="stacked-seg" style="width:${w}%; background:${f.color}" title="${f.label}：${f.count} 篇"></div>`;
  }).join("");
  const funnelLegend = funnelCounts.map(f => {
    const w = total ? Math.round((f.count / total) * 100) : 0;
    return `
      <div style="display:flex; justify-content:space-between; align-items:center; font-size:12.5px; margin-bottom:7px;">
        <span style="display:flex; align-items:center; gap:7px; font-weight:600;">
          <i class="dot" style="background:${f.color}"></i>${esc(f.label)}
        </span>
        <span style="color:var(--ink-secondary)"><strong>${f.count}</strong> 篇（${w}%）</span>
      </div>`;
  }).join("");

  // Platform breakdown
  const platHtml = Object.values(PLATFORMS).map(pl => {
    const cnt = items.filter(i => (i.platforms || []).includes(pl.key)).length;
    const share = total ? Math.round((cnt / total) * 100) : 0;
    return `
      <div style="margin-bottom:10px;">
        <div class="bar-row-head">
          <span><span class="plat-badge ${pl.key}">${esc(pl.label)}</span></span>
          <span style="color:var(--ink-secondary)"><strong>${cnt}</strong> 場分發（覆蓋 ${share}%）</span>
        </div>
        <div class="progress-track">
          <div class="progress-fill" style="width:${share}%; background:${pl.color}"></div>
        </div>
      </div>`;
  }).join("");

  // Phase cards
  const phaseHtml = PHASES.map(ph => {
    const phItems = items.filter(i => i.phase === ph.id);
    const phDone = phItems.filter(i => i.status === "done").length;
    const phPct = phItems.length ? Math.round((phDone / phItems.length) * 100) : 0;
    return `
      <div class="phase-card" style="border-top-color:${ph.color}" onclick="jumpToPhase(${ph.id})">
        <div class="phase-top">
          <span class="phase-range">${esc(ph.range)}</span>
          <span class="pill" style="background:${ph.color}1A; color:${ph.color}">${phDone}/${phItems.length}（${phPct}%）</span>
        </div>
        <h3 class="phase-title">${esc(ph.name)}</h3>
        <p class="phase-theme">${esc(ph.theme)}</p>
        <div class="progress-track">
          <div class="progress-fill" style="width:${phPct}%; background:${ph.color}"></div>
        </div>
        <ul class="phase-goals">
          ${ph.goals.map(g => `<li>${esc(g)}</li>`).join("")}
        </ul>
      </div>`;
  }).join("");

  // Next focus tasks
  const focusTasks = items.filter(i => i.status !== "done").slice(0, 6);
  const focusHtml = focusTasks.length
    ? focusTasks.map(item => {
        const p = PILLARS[item.pillar] || PILLARS.strategy;
        const st = STATUSES[item.status] || STATUSES.todo;
        return `
          <div class="focus-item" onclick="openDrawer('${item.id}')">
            <div class="focus-day">DAY ${item.day}</div>
            <div class="focus-info">
              <div class="focus-title">${esc(item.title)}</div>
              <div class="focus-meta">
                <span>${esc(item.format)}</span>
                <span>・${esc(item.owner)}</span>
                <span>・${item.hours}h</span>
              </div>
            </div>
            <span class="pill" style="background:${p.bg}; color:${p.color}">${esc(p.short)}</span>
            <span class="pill" style="background:${st.bg}; color:${st.color}">${esc(st.label)}</span>
          </div>`;
      }).join("")
    : `<div class="empty-state">太棒了！所有 90 天任務已全部完成 🎉</div>`;

  document.getElementById("overviewContainer").innerHTML = `
    <div class="hero-banner">
      <div>
        <span class="hero-tag">LIFESTYLE CREATOR・FULL-TIME TEAM</span>
        <h2 class="hero-title">${esc(META.projectName)}</h2>
        <p class="hero-desc">專為「已有帳號但成長停滯」的生活風格團隊設計，結合診斷重塑、黃金鉤子 A/B 測試、4 檔固定 IP 欄目與多平台一魚多吃產線，90 天內拉升觸及、收藏與商業合作動能。</p>
        <div class="hero-assumptions">
          <span class="hero-chip">✦ 美食・旅遊・穿搭・健康</span>
          <span class="hero-chip">⚡ 每週約 ${avgWeekHrs} 小時產能</span>
          <span class="hero-chip">◎ 5 平台矩陣分發</span>
          <span class="hero-chip">◫ 彈性 Day 1–90</span>
        </div>
      </div>
      <div class="hero-ring-box">
        <div class="ring-wrap">
          <svg width="116" height="116" viewBox="0 0 116 116" style="transform: rotate(-90deg)">
            <circle cx="58" cy="58" r="${r}" fill="none" stroke="rgba(255,255,255,0.14)" stroke-width="10"/>
            <circle cx="58" cy="58" r="${r}" fill="none" stroke="#E07655" stroke-width="10"
              stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${offset}"
              style="transition: stroke-dashoffset 0.5s ease"/>
          </svg>
          <div class="ring-center">
            <div class="ring-val">${pct}%</div>
            <div class="ring-lbl">執行進度</div>
          </div>
        </div>
        <div class="hero-mini-stats">
          <div><strong>${done}</strong>已發布任務</div>
          <div><strong>${inProg}</strong>進行／排程中</div>
          <div><strong>${total - done - inProg}</strong>待企劃執行</div>
        </div>
      </div>
    </div>

    <div class="stats-grid">
      <div class="stat-card">
        <div class="stat-label">企劃總工時配置</div>
        <div class="stat-value">${totalHrs.toFixed(0)} 小時</div>
        <div class="stat-note">平均每週 ${avgWeekHrs}h（13 週團隊節奏）</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">帳號診斷檢核進度</div>
        <div class="stat-value">${diagDone} / ${diagTotal}</div>
        <div class="stat-note"><a href="#" onclick="switchTab('strategy');return false;" style="color:var(--accent); text-decoration:none; font-weight:600;">前往突破停滯診斷 →</a></div>
      </div>
      <div class="stat-card">
        <div class="stat-label">已登錄成效總觸及</div>
        <div class="stat-value">${agg.count ? fmtNum(agg.reach) : "尚無"}</div>
        <div class="stat-note">${agg.count ? `來自 ${agg.count} 篇已回填數據任務` : "點擊任一天數可輸入發布數據"}</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">實測均互動率 / 收藏率</div>
        <div class="stat-value">${agg.count ? agg.avgEngRate + "%" : "—"}</div>
        <div class="stat-note">${agg.count ? `收藏率 ${agg.avgSaveRate}%・新增粉 +${fmtNum(agg.followers)}` : "目標 Day 90 達 4.8% 互動率"}</div>
      </div>
    </div>

    <div class="grid-3">${phaseHtml}</div>

    <div class="grid-12">
      <div class="card">
        <div class="card-title">
          <span>接下來 6 項焦點任務</span>
          <button class="btn btn-ghost btn-sm" onclick="switchTab('calendar')">查看全部 90 天 →</button>
        </div>
        <div class="focus-list">${focusHtml}</div>
      </div>
      <div class="card">
        <div class="card-title">
          <span>內容漏斗配比（TOFU / MOFU / BOFU）</span>
          <span class="card-sub">含週復盤與共創互動</span>
        </div>
        <div class="stacked-bar">${funnelStack}</div>
        ${funnelLegend}
        <hr style="border:0; border-top:1px solid var(--border); margin:16px 0;" />
        <div class="card-title" style="margin-bottom:10px;">
          <span>多平台分發覆蓋率</span>
        </div>
        ${platHtml}
      </div>
    </div>

    <div class="grid-2">
      <div class="card">
        <div class="card-title">
          <span>五大內容支柱分布</span>
          <span class="card-sub">實排篇數 vs 建議配比</span>
        </div>
        <div class="bar-list">${pillarHtml}</div>
      </div>
      <div class="card">
        <div class="card-title"><span>企劃核心假設與快速操作指南</span></div>
        <ul style="margin:0; padding-left:18px; color:var(--ink-secondary); font-size:13px; display:flex; flex-direction:column; gap:7px;">
          ${META.assumptions.map(a => `<li>${esc(a)}</li>`).join("")}
        </ul>
        <div style="margin-top:14px; padding:11px 13px; background:var(--bg); border:1px solid var(--border); border-radius:var(--radius-sm); font-size:12.5px; color:var(--ink-secondary);">
          💡 <strong>使用秘訣：</strong>所有勾選、文案修改、KPI 與週復盤皆自動儲存於你的瀏覽器；建議每週五點擊左下角「備份 JSON」留存團隊紀錄。
        </div>
      </div>
    </div>
  `;
}

function jumpToPhase(phaseId) {
  document.getElementById("filterPhase").value = String(phaseId);
  switchTab("calendar");
}

// ---------- Render: Calendar (Grid / List / Kanban) ----------
function getFilteredItems() {
  const q = document.getElementById("filterSearch").value.trim().toLowerCase();
  const phase = document.getElementById("filterPhase").value;
  const pillar = document.getElementById("filterPillar").value;
  const plat = document.getElementById("filterPlatform").value;
  const funnel = document.getElementById("filterFunnel").value;
  const status = document.getElementById("filterStatus").value;

  return sortedItems().filter(item => {
    if (phase !== "all" && String(item.phase) !== phase) return false;
    if (pillar !== "all" && item.pillar !== pillar) return false;
    if (plat !== "all" && !(item.platforms || []).includes(plat)) return false;
    if (funnel !== "all" && item.funnel !== funnel) return false;
    if (status !== "all" && item.status !== status) return false;
    if (q) {
      const hay = `${item.title} ${item.hook} ${item.brief} ${item.format} ${item.owner} day ${item.day} w${item.week}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

function renderCalendar() {
  const list = getFilteredItems();
  const hrs = list.reduce((s, i) => s + (Number(i.hours) || 0), 0);
  const doneCnt = list.filter(i => i.status === "done").length;
  document.getElementById("filterSummary").textContent =
    `顯示 ${list.length} 筆任務（已完成 ${doneCnt} 筆・合計 ${hrs.toFixed(1)} 小時）`;

  const container = document.getElementById("calendarViewContainer");
  if (!list.length) {
    container.innerHTML = `<div class="empty-state">找不到符合篩選條件的任務，試著清除篩選或調整關鍵字。</div>`;
    return;
  }

  if (calendarView === "grid") renderCalendarGrid(container, list);
  else if (calendarView === "list") renderCalendarList(container, list);
  else renderCalendarKanban(container, list);
}

function renderCalendarGrid(container, list) {
  const phaseGroups = [1, 2, 3].map(pid => ({
    phase: PHASES.find(p => p.id === pid),
    items: list.filter(i => i.phase === pid)
  })).filter(g => g.items.length > 0);

  container.innerHTML = phaseGroups.map(g => {
    const cards = g.items.map(item => {
      const p = PILLARS[item.pillar] || PILLARS.strategy;
      const f = FUNNELS[item.funnel] || FUNNELS.TOFU;
      const st = STATUSES[item.status] || STATUSES.todo;
      const dlDone = (item.deliverables || []).filter(d => d.done).length;
      const dlTot = (item.deliverables || []).length;
      const hasMetrics = calcDerivedMetrics(item.metrics).hasData;

      return `
        <article class="day-card ${item.status === "done" ? "is-done" : ""}" onclick="openDrawer('${item.id}')">
          <div class="day-card-head">
            <div class="day-num-wrap">
              <button class="quick-check ${item.status === "done" ? "checked" : ""}"
                title="切換完成狀態" onclick="event.stopPropagation(); toggleDone('${item.id}')">✓</button>
              <span class="day-num">DAY ${item.day}・W${item.week}</span>
            </div>
            <span class="pill" style="background:${p.bg}; color:${p.color}">${esc(p.short)}</span>
          </div>
          <h4 class="day-title">${esc(item.title)}</h4>
          <div class="day-format">${esc(item.format)}・<span style="color:${f.color}; font-weight:600">${esc(f.short)}</span></div>
          <div class="day-tags">
            ${(item.platforms || []).map(pl => `<span class="plat-badge ${pl}">${esc(pl === "XHS" ? "小紅書" : pl)}</span>`).join("")}
          </div>
          <div class="day-foot">
            <span>${esc(st.label)}・${dlDone}/${dlTot} 項${hasMetrics ? ` <span class="metric-dot">●已記數據</span>` : ""}</span>
            <span>${item.hours}h</span>
          </div>
        </article>`;
    }).join("");

    return `
      <div class="phase-divider">
        <h3 style="color:${g.phase.color}">${esc(g.phase.name)}</h3>
        <span class="phase-range">${esc(g.phase.range)}</span>
        <div class="line"></div>
      </div>
      <div class="day-grid">${cards}</div>`;
  }).join("");
}

function renderCalendarList(container, list) {
  const rows = list.map(item => {
    const p = PILLARS[item.pillar] || PILLARS.strategy;
    const f = FUNNELS[item.funnel] || FUNNELS.TOFU;
    const dm = calcDerivedMetrics(item.metrics);
    return `
      <tr class="${item.status === "done" ? "is-done" : ""}" onclick="openDrawer('${item.id}')">
        <td style="width:42px; text-align:center;" onclick="event.stopPropagation()">
          <button class="quick-check ${item.status === "done" ? "checked" : ""}" onclick="toggleDone('${item.id}')">✓</button>
        </td>
        <td style="white-space:nowrap; font-weight:700;">D${item.day} <span style="color:var(--ink-muted); font-weight:400;">W${item.week}</span></td>
        <td><span class="pill" style="background:${p.bg}; color:${p.color}">${esc(p.short)}</span></td>
        <td style="max-width:340px;">
          <div style="font-weight:600; line-height:1.35;">${esc(item.title)}</div>
          <div style="font-size:11.5px; color:var(--ink-muted); margin-top:2px;">${esc(item.format)}・${esc(item.owner)}</div>
        </td>
        <td>
          <div class="day-tags">${(item.platforms || []).map(pl => `<span class="plat-badge ${pl}">${esc(pl === "XHS" ? "小紅書" : pl)}</span>`).join("")}</div>
        </td>
        <td><span style="font-size:12px; font-weight:600; color:${f.color}">${esc(f.short)}</span></td>
        <td style="white-space:nowrap;">${item.hours}h</td>
        <td onclick="event.stopPropagation()">
          <select class="select" style="padding:4px 7px; font-size:12px;" onchange="changeItemStatus('${item.id}', this.value)">
            ${Object.values(STATUSES).map(st => `<option value="${st.key}" ${item.status === st.key ? "selected" : ""}>${esc(st.label)}</option>`).join("")}
          </select>
        </td>
        <td style="white-space:nowrap; font-size:12px;">
          ${dm.hasData ? `<span class="metric-dot">${fmtNum(item.metrics.reach)} / ${dm.engRate ?? "—"}%</span>` : `<span style="color:var(--ink-muted)">—</span>`}
        </td>
      </tr>`;
  }).join("");

  container.innerHTML = `
    <div class="table-wrap">
      <table class="data-table">
        <thead>
          <tr>
            <th></th><th>天數</th><th>支柱</th><th>內容主題 / 形式</th><th>平台</th><th>漏斗</th><th>工時</th><th>狀態</th><th>觸及 / 互動</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
    </div>`;
}

function renderCalendarKanban(container, list) {
  const cols = Object.values(STATUSES).map(st => {
    const colItems = list.filter(i => i.status === st.key);
    const cards = colItems.map(item => {
      const p = PILLARS[item.pillar] || PILLARS.strategy;
      return `
        <div class="kanban-card" onclick="openDrawer('${item.id}')">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:5px;">
            <strong style="font-size:11.5px; color:var(--ink-secondary)">DAY ${item.day}・W${item.week}</strong>
            <span class="pill" style="background:${p.bg}; color:${p.color}">${esc(p.short)}</span>
          </div>
          <div style="font-weight:600; font-size:13px; line-height:1.35; margin-bottom:6px;">${esc(item.title)}</div>
          <div class="day-tags" style="margin-bottom:6px;">
            ${(item.platforms || []).map(pl => `<span class="plat-badge ${pl}">${esc(pl === "XHS" ? "小紅書" : pl)}</span>`).join("")}
          </div>
          <div class="kanban-move" onclick="event.stopPropagation()">
            <select class="select" onchange="changeItemStatus('${item.id}', this.value)">
              ${Object.values(STATUSES).map(s2 => `<option value="${s2.key}" ${item.status === s2.key ? "selected" : ""}>移動至：${esc(s2.label)}</option>`).join("")}
            </select>
          </div>
        </div>`;
    }).join("");

    return `
      <div class="kanban-col">
        <div class="kanban-col-head">
          <span style="display:flex; align-items:center; gap:7px;">
            <i class="dot" style="background:${st.color}"></i>${esc(st.label)}
          </span>
          <span class="pill" style="background:var(--bg-elev); color:var(--ink-secondary)">${colItems.length}</span>
        </div>
        <div class="kanban-list">${cards || `<div style="font-size:12px; color:var(--ink-muted); padding:10px 4px;">無任務</div>`}</div>
      </div>`;
  }).join("");

  container.innerHTML = `<div class="kanban-board">${cols}</div>`;
}

function toggleDone(id) {
  const item = state.items.find(i => i.id === id);
  if (!item) return;
  item.status = item.status === "done" ? "todo" : "done";
  saveState();
  if (currentTab === "calendar") renderCalendar();
  if (currentTab === "overview") renderOverview();
  toast(item.status === "done" ? `DAY ${item.day} 已標記完成 ✓` : `DAY ${item.day} 已改回待企劃`);
}

function changeItemStatus(id, status) {
  const item = state.items.find(i => i.id === id);
  if (!item) return;
  item.status = status;
  saveState();
  if (currentTab === "calendar") renderCalendar();
  if (currentTab === "overview") renderOverview();
}

// ---------- Slide-over Detail Drawer ----------
function openDrawer(id) {
  const item = state.items.find(i => i.id === id);
  if (!item) return;
  activeItemId = id;
  renderDrawerBody(item);
  document.getElementById("detailDrawer").classList.add("open");
  document.getElementById("drawerBackdrop").classList.add("open");
  document.getElementById("detailDrawer").setAttribute("aria-hidden", "false");
}

function closeDrawer() {
  activeItemId = null;
  document.getElementById("detailDrawer").classList.remove("open");
  document.getElementById("drawerBackdrop").classList.remove("open");
  document.getElementById("detailDrawer").setAttribute("aria-hidden", "true");
  if (currentTab === "calendar") renderCalendar();
  if (currentTab === "overview") renderOverview();
  if (currentTab === "kpi") renderKpi();
}

function navigateDrawer(dir) {
  if (!activeItemId) return;
  const list = sortedItems();
  const idx = list.findIndex(i => i.id === activeItemId);
  if (idx === -1) return;
  const next = list[idx + dir];
  if (next) openDrawer(next.id);
}

function renderDrawerBody(item) {
  document.getElementById("drawerDayTag").textContent = `DAY ${item.day} / W${item.week}`;
  const dm = calcDerivedMetrics(item.metrics);
  const m = item.metrics || {};

  document.getElementById("drawerBody").innerHTML = `
    <div class="form-grid-3">
      <div>
        <label class="field-label">執行狀態</label>
        <select class="select" style="width:100%" onchange="updateField('status', this.value)">
          ${Object.values(STATUSES).map(s => `<option value="${s.key}" ${item.status === s.key ? "selected" : ""}>${esc(s.label)}</option>`).join("")}
        </select>
      </div>
      <div>
        <label class="field-label">內容支柱</label>
        <select class="select" style="width:100%" onchange="updateField('pillar', this.value)">
          ${Object.values(PILLARS).map(p => `<option value="${p.key}" ${item.pillar === p.key ? "selected" : ""}>${esc(p.label)}</option>`).join("")}
        </select>
      </div>
      <div>
        <label class="field-label">漏斗層級</label>
        <select class="select" style="width:100%" onchange="updateField('funnel', this.value)">
          ${Object.values(FUNNELS).map(f => `<option value="${f.key}" ${item.funnel === f.key ? "selected" : ""}>${esc(f.label)}</option>`).join("")}
        </select>
      </div>
    </div>

    <div>
      <label class="field-label">內容標題 / 企劃主題</label>
      <input class="input" style="width:100%; font-weight:600;" value="${esc(item.title)}" oninput="updateField('title', this.value)" />
    </div>

    <div class="form-grid-3">
      <div>
        <label class="field-label">內容形式</label>
        <input class="input" style="width:100%" value="${esc(item.format)}" oninput="updateField('format', this.value)" />
      </div>
      <div>
        <label class="field-label">建議負責人</label>
        <input class="input" style="width:100%" value="${esc(item.owner)}" oninput="updateField('owner', this.value)" />
      </div>
      <div>
        <label class="field-label">預估工時 (h)</label>
        <input type="number" step="0.5" min="0" class="input" style="width:100%" value="${esc(item.hours)}" oninput="updateField('hours', Number(this.value) || 0)" />
      </div>
    </div>

    <div>
      <label class="field-label">發布平台（可複選）</label>
      <div class="plat-toggle-group">
        ${Object.values(PLATFORMS).map(pl => {
          const active = (item.platforms || []).includes(pl.key);
          return `<button type="button" class="plat-toggle ${active ? "active" : ""}" onclick="togglePlatform('${pl.key}')">${esc(pl.label)}</button>`;
        }).join("")}
      </div>
    </div>

    <div>
      <label class="field-label">前 3 秒 Hook / 開場金句</label>
      <textarea class="textarea" rows="2" oninput="updateField('hook', this.value)">${esc(item.hook)}</textarea>
    </div>

    <div>
      <label class="field-label">拍攝 / 撰寫執行重點</label>
      <textarea class="textarea" rows="4" oninput="updateField('brief', this.value)">${esc(item.brief)}</textarea>
    </div>

    <div class="form-grid-2">
      <div>
        <label class="field-label">互動 CTA 指令</label>
        <textarea class="textarea" rows="2" oninput="updateField('cta', this.value)">${esc(item.cta)}</textarea>
      </div>
      <div>
        <label class="field-label">跨平台一魚多吃分發</label>
        <textarea class="textarea" rows="2" oninput="updateField('repurpose', this.value)">${esc(item.repurpose)}</textarea>
      </div>
    </div>

    <div>
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
        <label class="field-label" style="margin:0;">製作檢核子任務</label>
        <span style="font-size:11.5px; color:var(--ink-muted)">${(item.deliverables || []).filter(d => d.done).length}/${(item.deliverables || []).length} 完成</span>
      </div>
      <div id="deliverablesList">
        ${(item.deliverables || []).map((dl, i) => `
          <div class="deliverable-item ${dl.done ? "checked" : ""}">
            <input type="checkbox" ${dl.done ? "checked" : ""} onchange="toggleDeliverable(${i})" />
            <span style="flex:1;">${esc(dl.text)}</span>
            <button type="button" class="btn btn-ghost btn-sm" style="padding:2px 6px;" onclick="removeDeliverable(${i})">✕</button>
          </div>`).join("")}
      </div>
      <div style="display:flex; gap:6px; margin-top:6px;">
        <input id="newDeliverableInput" class="input" style="flex:1;" placeholder="新增子任務（Enter 加入）"
          onkeydown="if(event.key==='Enter'){event.preventDefault(); addDeliverable();}" />
        <button type="button" class="btn btn-secondary btn-sm" onclick="addDeliverable()">加入</button>
      </div>
    </div>

    <div class="metrics-box">
      <label class="field-label" style="color:var(--sage); margin-bottom:9px;">📊 發布後實際成效紀錄（選填・自動彙整至 KPI）</label>
      <div class="form-grid-3" style="margin-bottom:8px;">
        <div>
          <label class="field-label">觸及 / 觀看數</label>
          <input type="number" class="input" style="width:100%" placeholder="例 15200" value="${esc(m.reach)}" oninput="updateMetric('reach', this.value)" />
        </div>
        <div>
          <label class="field-label">讚＋留言數</label>
          <input type="number" class="input" style="width:100%" placeholder="例 420" value="${esc(m.interactions)}" oninput="updateMetric('interactions', this.value)" />
        </div>
        <div>
          <label class="field-label">收藏數</label>
          <input type="number" class="input" style="width:100%" placeholder="例 280" value="${esc(m.saves)}" oninput="updateMetric('saves', this.value)" />
        </div>
      </div>
      <div class="form-grid-2">
        <div>
          <label class="field-label">分享數</label>
          <input type="number" class="input" style="width:100%" placeholder="例 110" value="${esc(m.shares)}" oninput="updateMetric('shares', this.value)" />
        </div>
        <div>
          <label class="field-label">新增追蹤數</label>
          <input type="number" class="input" style="width:100%" placeholder="例 95" value="${esc(m.followers)}" oninput="updateMetric('followers', this.value)" />
        </div>
      </div>
      <div class="metrics-derived" id="drawerDerived">
        <div>互動率：<strong id="drvEng">${dm.engRate !== null ? dm.engRate + "%" : "—"}</strong></div>
        <div>收藏率：<strong id="drvSave">${dm.saveRate !== null ? dm.saveRate + "%" : "—"}</strong></div>
      </div>
      <div style="margin-top:9px;">
        <label class="field-label">單篇覆盤筆記</label>
        <textarea class="textarea" rows="2" placeholder="記錄這篇爆紅或低迷的原因、下一次怎麼改進…" oninput="updateMetric('note', this.value)">${esc(m.note || "")}</textarea>
      </div>
    </div>
  `;
}

function updateField(field, value) {
  const item = state.items.find(i => i.id === activeItemId);
  if (!item) return;
  item[field] = value;
  saveState();
}

function togglePlatform(pl) {
  const item = state.items.find(i => i.id === activeItemId);
  if (!item) return;
  item.platforms = item.platforms || [];
  if (item.platforms.includes(pl)) item.platforms = item.platforms.filter(x => x !== pl);
  else item.platforms.push(pl);
  saveState();
  renderDrawerBody(item);
}

function toggleDeliverable(idx) {
  const item = state.items.find(i => i.id === activeItemId);
  if (!item || !item.deliverables[idx]) return;
  item.deliverables[idx].done = !item.deliverables[idx].done;
  saveState();
  renderDrawerBody(item);
}

function addDeliverable() {
  const inp = document.getElementById("newDeliverableInput");
  const txt = inp?.value.trim();
  if (!txt) return;
  const item = state.items.find(i => i.id === activeItemId);
  if (!item) return;
  item.deliverables.push({ id: `dl_${Date.now()}`, text: txt, done: false });
  saveState();
  renderDrawerBody(item);
}

function removeDeliverable(idx) {
  const item = state.items.find(i => i.id === activeItemId);
  if (!item) return;
  item.deliverables.splice(idx, 1);
  saveState();
  renderDrawerBody(item);
}

function updateMetric(key, val) {
  const item = state.items.find(i => i.id === activeItemId);
  if (!item) return;
  item.metrics = item.metrics || {};
  item.metrics[key] = val;
  saveState();
  const dm = calcDerivedMetrics(item.metrics);
  const engEl = document.getElementById("drvEng");
  const saveEl = document.getElementById("drvSave");
  if (engEl) engEl.textContent = dm.engRate !== null ? dm.engRate + "%" : "—";
  if (saveEl) saveEl.textContent = dm.saveRate !== null ? dm.saveRate + "%" : "—";
}

function deleteCurrentItem() {
  if (!activeItemId) return;
  const item = state.items.find(i => i.id === activeItemId);
  if (!item) return;
  if (!confirm(`確定要刪除「DAY ${item.day}：${item.title}」嗎？`)) return;
  state.items = state.items.filter(i => i.id !== activeItemId);
  saveState();
  closeDrawer();
  toast("已刪除任務");
}

// ---------- Render: Strategy ----------
function renderStrategy() {
  const diagDone = DIAGNOSTIC_ITEMS.filter(d => state.diagnostics[d.id]).length;
  const diagTotal = DIAGNOSTIC_ITEMS.length;
  const diagPct = Math.round((diagDone / diagTotal) * 100);

  const diagHtml = DIAGNOSTIC_ITEMS.map(d => {
    const checked = !!state.diagnostics[d.id];
    return `
      <label class="diag-item ${checked ? "checked" : ""}">
        <input type="checkbox" ${checked ? "checked" : ""} onchange="toggleDiag('${d.id}')" />
        <div>
          <div style="font-size:11px; color:var(--accent); font-weight:700; margin-bottom:2px;">${esc(d.category)}</div>
          <div class="diag-text">${esc(d.text)}</div>
          <div class="diag-fix">解法：${esc(d.fix)}</div>
        </div>
      </label>`;
  }).join("");

  const wfRows = WEEKLY_WORKFLOW.map(w => `
    <tr>
      <td style="font-weight:700; white-space:nowrap;">${esc(w.day)}</td>
      <td style="white-space:nowrap;"><span class="pill" style="background:var(--accent-soft); color:var(--accent-dark)">${esc(w.hours)}</span></td>
      <td style="white-space:nowrap; font-size:12.5px;">${esc(w.role)}</td>
      <td style="font-weight:600;">${esc(w.focus)}</td>
      <td style="color:var(--ink-secondary); font-size:12.5px;">${esc(w.tasks)}</td>
    </tr>`).join("");

  const repRows = REPURPOSE_MATRIX.map(r => `
    <tr>
      <td style="font-weight:700; min-width:170px;">${esc(r.source)}</td>
      <td style="font-size:12.5px;">${esc(r.ig)}</td>
      <td style="font-size:12.5px;">${esc(r.threads)}</td>
      <td style="font-size:12.5px;">${esc(r.tiktok)}</td>
      <td style="font-size:12.5px;">${esc(r.xhs)}</td>
    </tr>`).join("");

  const abHtml = state.abTests.map(ab => `
    <div class="ab-card">
      <div class="ab-head">
        <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
          <span class="pill" style="background:var(--ink); color:#FAF7F2;">${esc(ab.week)}</span>
          <strong>${esc(ab.topic)}</strong>
          <span class="pill" style="background:var(--slate-soft); color:var(--slate)">${esc(ab.type)}</span>
        </div>
        <div style="display:flex; align-items:center; gap:8px;">
          <span style="font-size:11.5px; color:var(--ink-muted)">指標：${esc(ab.metric)}</span>
          <button class="btn btn-ghost btn-sm text-danger" onclick="deleteAbTest('${ab.id}')">刪除</button>
        </div>
      </div>
      <div class="ab-variants">
        <div class="ab-box ${ab.winner === "A" ? "winner" : ""}" onclick="setAbWinner('${ab.id}', 'A')">
          <div class="ab-label"><span>版本 A</span><span>${ab.winner === "A" ? "🏆 勝出" : "點擊設為勝出"}</span></div>
          <div>${esc(ab.variantA)}</div>
        </div>
        <div class="ab-box ${ab.winner === "B" ? "winner" : ""}" onclick="setAbWinner('${ab.id}', 'B')">
          <div class="ab-label"><span>版本 B</span><span>${ab.winner === "B" ? "🏆 勝出" : "點擊設為勝出"}</span></div>
          <div>${esc(ab.variantB)}</div>
        </div>
      </div>
      <input class="input" style="width:100%; font-size:12px;" placeholder="輸入測試結果筆記…" value="${esc(ab.note || "")}"
        onchange="updateAbNote('${ab.id}', this.value)" />
    </div>`).join("");

  const pillarCards = Object.values(PILLARS).map(p => `
    <div class="card" style="padding:15px; border-top:3px solid ${p.color}">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
        <strong>${esc(p.label)}</strong>
        <span class="pill" style="background:${p.bg}; color:${p.color}">建議 ${p.target}%</span>
      </div>
      <p style="margin:0; font-size:12.5px; color:var(--ink-secondary);">${esc(p.desc)}</p>
    </div>`).join("");

  document.getElementById("strategyContainer").innerHTML = `
    <div class="grid-12">
      <div class="card">
        <div class="card-title">
          <span>帳號停滯 12 項診斷檢核表</span>
          <span class="diag-score-pill">已改善 ${diagDone} / ${diagTotal}（${diagPct}%）</span>
        </div>
        <div class="progress-track lg" style="margin-bottom:14px;">
          <div class="progress-fill" style="width:${diagPct}%; background:var(--sage)"></div>
        </div>
        ${diagHtml}
      </div>

      <div style="display:flex; flex-direction:column; gap:18px;">
        <div class="card">
          <div class="card-title">
            <span>A/B 鉤子與封面測試追蹤板</span>
            <button class="btn btn-primary btn-sm" onclick="openAddAbModal()">+ 新增測試</button>
          </div>
          <p style="font-size:12px; color:var(--ink-muted); margin:-6px 0 12px;">點擊版本 A 或 B 卡片即可標記勝出方案，逐步建立專屬高留存公式。</p>
          ${abHtml}
        </div>
        <div class="card">
          <div class="card-title"><span>四大支柱＋策略配比說明</span></div>
          <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px;">${pillarCards}</div>
        </div>
      </div>
    </div>

    <div class="card" style="margin-bottom:18px;">
      <div class="card-title">
        <span>每週 27.5 小時團隊標準運作排程（Batching 批量產線）</span>
        <span class="card-sub">全職／團隊模式參考</span>
      </div>
      <div class="table-wrap">
        <table class="data-table">
          <thead><tr><th>星期</th><th>工時</th><th>負責角色</th><th>當日焦點</th><th>具體執行事項</th></tr></thead>
          <tbody>${wfRows}</tbody>
        </table>
      </div>
    </div>

    <div class="card">
      <div class="card-title">
        <span>多平台「一魚多吃」分發矩陣 SOP</span>
        <span class="card-sub">避免原片直接搬運・維持各平台原生感</span>
      </div>
      <div class="table-wrap">
        <table class="data-table">
          <thead><tr><th>母體素材來源</th><th>Instagram</th><th>Threads</th><th>TikTok</th><th>小紅書</th></tr></thead>
          <tbody>${repRows}</tbody>
        </table>
      </div>
    </div>
  `;
}

function toggleDiag(id) {
  state.diagnostics[id] = !state.diagnostics[id];
  saveState();
  renderStrategy();
}

function setAbWinner(id, winner) {
  const ab = state.abTests.find(a => a.id === id);
  if (!ab) return;
  ab.winner = ab.winner === winner ? "pending" : winner;
  saveState();
  renderStrategy();
  toast(ab.winner === "pending" ? "已重置勝出標記" : `已將版本 ${winner} 設為勝出 🏆`);
}

function updateAbNote(id, val) {
  const ab = state.abTests.find(a => a.id === id);
  if (!ab) return;
  ab.note = val;
  saveState();
}

function deleteAbTest(id) {
  if (!confirm("確定刪除此筆 A/B 測試？")) return;
  state.abTests = state.abTests.filter(a => a.id !== id);
  saveState();
  renderStrategy();
}

// ---------- Render: Hooks & Templates Library ----------
function renderLibrary() {
  const categories = ["all", ...new Set(HOOK_LIBRARY.map(h => h.category))];
  const filteredHooks = HOOK_LIBRARY.filter(h => {
    if (hookFilterCat !== "all" && h.category !== hookFilterCat) return false;
    if (hookFilterPillar !== "all" && h.pillar !== hookFilterPillar) return false;
    if (hookSearch) {
      const s = `${h.title} ${h.template} ${h.example} ${h.category}`.toLowerCase();
      if (!s.includes(hookSearch.toLowerCase())) return false;
    }
    return true;
  });

  const hooksHtml = filteredHooks.map(h => {
    const p = PILLARS[h.pillar] || PILLARS.strategy;
    return `
      <div class="hook-card">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:6px;">
          <div style="display:flex; gap:5px; align-items:center;">
            <span class="pill" style="background:${p.bg}; color:${p.color}">${esc(p.short)}</span>
            <span class="pill" style="background:var(--bg-muted); color:var(--ink-secondary)">${esc(h.category)}</span>
          </div>
          <button class="btn btn-secondary btn-sm" onclick="copyHook('${h.id}')">複製</button>
        </div>
        <div style="font-weight:700; font-size:13.5px;">${esc(h.title)}</div>
        <div class="hook-template">${esc(h.template)}</div>
        <div class="hook-example"><strong>範例：</strong>${esc(h.example)}</div>
      </div>`;
  }).join("");

  const tplHtml = SCRIPT_TEMPLATES.map(t => {
    return `
      <div class="template-card">
        <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:10px; margin-bottom:10px;">
          <div>
            <h4 style="margin:0 0 4px; font-size:15px;">${esc(t.name)}</h4>
            <span class="pill" style="background:var(--accent-soft); color:var(--accent-dark)">${esc(t.tag)}</span>
          </div>
          <button class="btn btn-secondary btn-sm" onclick="copyTemplate('${t.id}')">複製整份架構</button>
        </div>
        ${t.sections.map(s => `
          <div class="tpl-step">
            <div class="tpl-time">${esc(s.time)}</div>
            <div>
              <div style="font-weight:700; font-size:13px; margin-bottom:2px;">${esc(s.role)}</div>
              <div style="font-size:12.5px; color:var(--ink-secondary);">${esc(s.guide)}</div>
            </div>
          </div>`).join("")}
      </div>`;
  }).join("");

  document.getElementById("libraryContainer").innerHTML = `
    <div class="card" style="margin-bottom:18px; padding:14px 16px;">
      <div style="display:flex; gap:10px; flex-wrap:wrap; align-items:center;">
        <input id="hookSearchInput" class="input" style="flex:1; min-width:210px;" placeholder="搜尋爆款鉤子、情境或關鍵字…"
          value="${esc(hookSearch)}" oninput="hookSearch=this.value; updateHookGrid()" />
        <select class="select" onchange="hookFilterCat=this.value; updateHookGrid()">
          ${categories.map(c => `<option value="${esc(c)}" ${hookFilterCat === c ? "selected" : ""}>${c === "all" ? "全部類型" : esc(c)}</option>`).join("")}
        </select>
        <select class="select" onchange="hookFilterPillar=this.value; updateHookGrid()">
          <option value="all" ${hookFilterPillar === "all" ? "selected" : ""}>全部領域</option>
          ${Object.values(PILLARS).map(p => `<option value="${p.key}" ${hookFilterPillar === p.key ? "selected" : ""}>${esc(p.label)}</option>`).join("")}
        </select>
        <span id="hookCountLabel" style="font-size:12.5px; color:var(--ink-muted)">共 ${filteredHooks.length} 組公式</span>
      </div>
    </div>

    <div class="hook-grid" id="hookGridEl">${hooksHtml || `<div class="empty-state">找不到符合條件的鉤子公式</div>`}</div>

    <div class="phase-divider" style="margin-top:26px;">
      <h3>四大平台高轉換腳本結構模板</h3>
      <div class="line"></div>
    </div>
    <div class="grid-2">${tplHtml}</div>
  `;
}

function updateHookGrid() {
  const filteredHooks = HOOK_LIBRARY.filter(h => {
    if (hookFilterCat !== "all" && h.category !== hookFilterCat) return false;
    if (hookFilterPillar !== "all" && h.pillar !== hookFilterPillar) return false;
    if (hookSearch) {
      const s = `${h.title} ${h.template} ${h.example} ${h.category}`.toLowerCase();
      if (!s.includes(hookSearch.toLowerCase())) return false;
    }
    return true;
  });
  const countEl = document.getElementById("hookCountLabel");
  if (countEl) countEl.textContent = `共 ${filteredHooks.length} 組公式`;
  const grid = document.getElementById("hookGridEl");
  if (!grid) return;
  grid.innerHTML = filteredHooks.length ? filteredHooks.map(h => {
    const p = PILLARS[h.pillar] || PILLARS.strategy;
    return `
      <div class="hook-card">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:6px;">
          <div style="display:flex; gap:5px; align-items:center;">
            <span class="pill" style="background:${p.bg}; color:${p.color}">${esc(p.short)}</span>
            <span class="pill" style="background:var(--bg-muted); color:var(--ink-secondary)">${esc(h.category)}</span>
          </div>
          <button class="btn btn-secondary btn-sm" onclick="copyHook('${h.id}')">複製</button>
        </div>
        <div style="font-weight:700; font-size:13.5px;">${esc(h.title)}</div>
        <div class="hook-template">${esc(h.template)}</div>
        <div class="hook-example"><strong>範例：</strong>${esc(h.example)}</div>
      </div>`;
  }).join("") : `<div class="empty-state">找不到符合條件的鉤子公式</div>`;
}

function copyHook(id) {
  const h = HOOK_LIBRARY.find(x => x.id === id);
  if (h) copyText(h.template, "已複製鉤子模板");
}

function copyTemplate(id) {
  const t = SCRIPT_TEMPLATES.find(x => x.id === id);
  if (!t) return;
  const fullText = `${t.name}\n` + t.sections.map(s => `[${s.time}] ${s.role}：${s.guide}`).join("\n");
  copyText(fullText, "已複製腳本結構");
}

function copyText(text, successMsg) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => toast(successMsg)).catch(() => fallbackCopy(text, successMsg));
  } else fallbackCopy(text, successMsg);
}

function fallbackCopy(text, successMsg) {
  const ta = document.createElement("textarea");
  ta.value = text;
  document.body.appendChild(ta);
  ta.select();
  try { document.execCommand("copy"); toast(successMsg); } catch (e) { toast("複製失敗，請手動選取"); }
  ta.remove();
}

// ---------- Render: KPI & Weekly Reviews ----------
function renderKpi() {
  const agg = aggregateLoggedMetrics();

  const kpiRows = state.kpis.map((k, idx) => {
    const base = Number(k.baseline) || 0;
    const target = Number(k.d90) || 1;
    const actual = Number(k.actual) || 0;
    const progress = target === base ? 0 : Math.max(0, Math.min(100, Math.round(((actual - base) / (target - base)) * 100)));
    return `
      <tr>
        <td style="min-width:190px;">
          <div style="font-weight:700;">${esc(k.label)}</div>
          <div style="font-size:11.5px; color:var(--ink-muted);">${esc(k.desc)}</div>
        </td>
        <td><input type="number" step="any" class="input kpi-input" value="${esc(k.baseline)}" onchange="updateKpi(${idx}, 'baseline', this.value)" /></td>
        <td><input type="number" step="any" class="input kpi-input" value="${esc(k.d30)}" onchange="updateKpi(${idx}, 'd30', this.value)" /></td>
        <td><input type="number" step="any" class="input kpi-input" value="${esc(k.d60)}" onchange="updateKpi(${idx}, 'd60', this.value)" /></td>
        <td><input type="number" step="any" class="input kpi-input" value="${esc(k.d90)}" onchange="updateKpi(${idx}, 'd90', this.value)" /></td>
        <td><input type="number" step="any" class="input kpi-input" style="border-color:var(--accent);" value="${esc(k.actual)}" onchange="updateKpi(${idx}, 'actual', this.value)" /></td>
        <td style="min-width:130px;">
          <div style="display:flex; justify-content:space-between; font-size:11.5px; margin-bottom:4px;">
            <span>${esc(k.unit)}</span><strong>${progress}%</strong>
          </div>
          <div class="progress-track">
            <div class="progress-fill" style="width:${progress}%; background:${progress >= 100 ? "var(--sage)" : "var(--accent)"}"></div>
          </div>
        </td>
      </tr>`;
  }).join("");

  const reviewCards = state.weeklyReviews.map((wr, idx) => {
    const wkItems = state.items.filter(i => i.week === wr.week);
    const wkDone = wkItems.filter(i => i.status === "done").length;
    const ph = PHASES.find(p => p.id === wr.phase) || PHASES[0];
    return `
      <div class="review-card">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <div style="display:flex; align-items:center; gap:7px;">
            <strong style="font-size:14.5px;">Week ${wr.week}</strong>
            <span class="pill" style="background:${ph.color}18; color:${ph.color}">Phase ${ph.id}</span>
          </div>
          <span style="font-size:12px; color:var(--ink-secondary)">任務完成 <strong>${wkDone}/${wkItems.length}</strong></span>
        </div>
        <div>
          <label class="field-label">本週亮點 / 數據最佳內容</label>
          <textarea class="textarea" rows="2" placeholder="哪一篇表現最好？為什麼？" onchange="updateReview(${idx}, 'win', this.value)">${esc(wr.win)}</textarea>
        </div>
        <div>
          <label class="field-label">卡點 / 低於預期原因</label>
          <textarea class="textarea" rows="2" placeholder="留存掉在哪？拍攝流程有無延誤？" onchange="updateReview(${idx}, 'issue', this.value)">${esc(wr.issue)}</textarea>
        </div>
        <div>
          <label class="field-label">下週一個小實驗</label>
          <input class="input" style="width:100%" placeholder="例：把 Reels 封面字縮到 7 字內" value="${esc(wr.experiment)}" onchange="updateReview(${idx}, 'experiment', this.value)" />
        </div>
      </div>`;
  }).join("");

  document.getElementById("kpiContainer").innerHTML = `
    <div class="stats-grid">
      <div class="stat-card">
        <div class="stat-label">日曆已回填數據篇數</div>
        <div class="stat-value">${agg.count} 篇</div>
        <div class="stat-note">從內容日曆抽屜自動彙整</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">累計回填觸及總數</div>
        <div class="stat-value">${fmtNum(agg.reach)}</div>
        <div class="stat-note">讚留言 ${fmtNum(agg.inter)}・分享 ${fmtNum(agg.shares)}</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">實測加權互動率</div>
        <div class="stat-value">${agg.count ? agg.avgEngRate + "%" : "—"}</div>
        <div class="stat-note">實測收藏率 ${agg.count ? agg.avgSaveRate + "%" : "—"}</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">單篇回填淨增追蹤</div>
        <div class="stat-value">+${fmtNum(agg.followers)}</div>
        <div class="stat-note">不含未歸因自然追蹤</div>
      </div>
    </div>

    <div class="card" style="margin-bottom:22px;">
      <div class="card-title">
        <span>90 天階段 KPI 目標與實際值追蹤</span>
        <span class="card-sub">直接修改數值即自動計算達成率並儲存</span>
      </div>
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>關鍵指標</th><th>Day 0 基準</th><th>Day 30 目標</th><th>Day 60 目標</th><th>Day 90 目標</th><th>目前實際值</th><th>達成進度</th>
            </tr>
          </thead>
          <tbody>${kpiRows}</tbody>
        </table>
      </div>
    </div>

    <div class="phase-divider">
      <h3>13 週復盤日誌（W1 – W13）</h3>
      <div class="line"></div>
    </div>
    <div class="review-grid">${reviewCards}</div>
  `;
}

function updateKpi(idx, field, val) {
  if (!state.kpis[idx]) return;
  state.kpis[idx][field] = Number(val) || 0;
  saveState();
  renderKpi();
}

function updateReview(idx, field, val) {
  if (!state.weeklyReviews[idx]) return;
  state.weeklyReviews[idx][field] = val;
  saveState();
}

// ---------- Modals ----------
function openModal(title, html) {
  document.getElementById("modalTitle").textContent = title;
  document.getElementById("modalBody").innerHTML = html;
  document.getElementById("genericModal").classList.add("open");
  document.getElementById("modalBackdrop").classList.add("open");
  document.getElementById("genericModal").setAttribute("aria-hidden", "false");
}

function closeModal() {
  document.getElementById("genericModal").classList.remove("open");
  document.getElementById("modalBackdrop").classList.remove("open");
  document.getElementById("genericModal").setAttribute("aria-hidden", "true");
}

function openAddTaskModal() {
  openModal("新增自訂內容任務", `
    <div class="form-grid-3">
      <div>
        <label class="field-label">排程天數 (1–90)</label>
        <input id="mDay" type="number" min="1" max="90" value="15" class="input" style="width:100%" />
      </div>
      <div>
        <label class="field-label">內容支柱</label>
        <select id="mPillar" class="select" style="width:100%">
          ${Object.values(PILLARS).map(p => `<option value="${p.key}">${esc(p.label)}</option>`).join("")}
        </select>
      </div>
      <div>
        <label class="field-label">漏斗層級</label>
        <select id="mFunnel" class="select" style="width:100%">
          ${Object.values(FUNNELS).map(f => `<option value="${f.key}">${esc(f.short)}</option>`).join("")}
        </select>
      </div>
    </div>
    <div>
      <label class="field-label">內容標題 *</label>
      <input id="mTitle" class="input" style="width:100%" placeholder="例：實測超商 3 款高蛋白飲料哪款最好喝" />
    </div>
    <div class="form-grid-2">
      <div>
        <label class="field-label">形式</label>
        <input id="mFormat" class="input" style="width:100%" value="Reels 短影音" />
      </div>
      <div>
        <label class="field-label">預估工時 (h)</label>
        <input id="mHours" type="number" step="0.5" class="input" style="width:100%" value="4" />
      </div>
    </div>
    <div>
      <label class="field-label">前 3 秒 Hook</label>
      <textarea id="mHook" class="textarea" rows="2" placeholder="輸入吸引停留的開場白…"></textarea>
    </div>
    <div style="display:flex; justify-content:flex-end; gap:8px; margin-top:6px;">
      <button class="btn btn-secondary" onclick="closeModal()">取消</button>
      <button class="btn btn-primary" onclick="submitAddTask()">新增任務</button>
    </div>
  `);
}

function submitAddTask() {
  const title = document.getElementById("mTitle").value.trim();
  if (!title) { toast("請輸入內容標題"); return; }
  const day = Math.max(1, Math.min(90, Number(document.getElementById("mDay").value) || 1));
  const phase = day <= 30 ? 1 : (day <= 60 ? 2 : 3);
  const newItem = {
    id: `custom_${state.nextId++}_${Date.now()}`,
    day,
    week: Math.ceil(day / 7),
    phase,
    pillar: document.getElementById("mPillar").value,
    funnel: document.getElementById("mFunnel").value,
    platforms: ["IG", "Threads"],
    format: document.getElementById("mFormat").value.trim() || "Reels 短影音",
    title,
    hook: document.getElementById("mHook").value.trim(),
    brief: "",
    cta: "",
    owner: "企劃",
    hours: Number(document.getElementById("mHours").value) || 4,
    repurpose: "",
    status: "todo",
    deliverables: [
      { id: `dl_${Date.now()}_1`, text: "腳本定稿", done: false },
      { id: `dl_${Date.now()}_2`, text: "拍攝／設計完成", done: false },
      { id: `dl_${Date.now()}_3`, text: "發布與留言互動", done: false }
    ],
    metrics: { reach: "", interactions: "", saves: "", shares: "", followers: "", note: "" }
  };
  state.items.push(newItem);
  saveState();
  closeModal();
  switchTab("calendar");
  openDrawer(newItem.id);
  toast(`已新增自訂任務至 DAY ${day}`);
}

function openAddAbModal() {
  openModal("新增 A/B 測試實驗", `
    <div class="form-grid-2">
      <div>
        <label class="field-label">週次</label>
        <input id="abWeek" class="input" style="width:100%" value="W5" />
      </div>
      <div>
        <label class="field-label">測試維度</label>
        <select id="abType" class="select" style="width:100%">
          <option value="Hook 開場">Hook 開場</option>
          <option value="封面標題">封面標題</option>
          <option value="影片節奏">影片節奏</option>
          <option value="CTA 設計">CTA 設計</option>
          <option value="發布時段">發布時段</option>
        </select>
      </div>
    </div>
    <div>
      <label class="field-label">選題主題 *</label>
      <input id="abTopic" class="input" style="width:100%" placeholder="例：京都 3 天 2 夜預算攻略" />
    </div>
    <div>
      <label class="field-label">版本 A *</label>
      <textarea id="abA" class="textarea" rows="2"></textarea>
    </div>
    <div>
      <label class="field-label">版本 B *</label>
      <textarea id="abB" class="textarea" rows="2"></textarea>
    </div>
    <div>
      <label class="field-label">核心比較指標</label>
      <input id="abMetric" class="input" style="width:100%" value="3 秒留存率 / 收藏率" />
    </div>
    <div style="display:flex; justify-content:flex-end; gap:8px;">
      <button class="btn btn-secondary" onclick="closeModal()">取消</button>
      <button class="btn btn-primary" onclick="submitAddAb()">新增實驗</button>
    </div>
  `);
}

function submitAddAb() {
  const topic = document.getElementById("abTopic").value.trim();
  const variantA = document.getElementById("abA").value.trim();
  const variantB = document.getElementById("abB").value.trim();
  if (!topic || !variantA || !variantB) { toast("請填寫主題與 A/B 兩個版本"); return; }
  state.abTests.unshift({
    id: `ab_${Date.now()}`,
    week: document.getElementById("abWeek").value.trim() || "W1",
    type: document.getElementById("abType").value,
    topic, variantA, variantB,
    metric: document.getElementById("abMetric").value.trim() || "互動率",
    winner: "pending",
    note: ""
  });
  saveState();
  closeModal();
  renderStrategy();
  toast("已新增 A/B 測試實驗");
}

// ---------- Export / Import / Reset ----------
function exportCsv() {
  const headers = ["Day", "週次", "階段", "內容支柱", "漏斗層級", "狀態", "平台", "內容形式", "標題", "前3秒Hook", "執行重點", "CTA", "跨平台分發", "負責人", "工時", "觸及", "讚留言", "收藏", "分享", "新增追蹤", "覆盤筆記"];
  const csvEsc = v => `"${String(v ?? "").replace(/"/g, '""')}"`;
  const rows = sortedItems().map(i => [
    i.day, `W${i.week}`, `Phase ${i.phase}`, PILLARS[i.pillar]?.label || i.pillar,
    i.funnel, STATUSES[i.status]?.label || i.status, (i.platforms || []).join("/"),
    i.format, i.title, i.hook, i.brief, i.cta, i.repurpose, i.owner, i.hours,
    i.metrics?.reach || "", i.metrics?.interactions || "", i.metrics?.saves || "",
    i.metrics?.shares || "", i.metrics?.followers || "", i.metrics?.note || ""
  ].map(csvEsc).join(","));
  const csv = "\uFEFF" + [headers.map(csvEsc).join(","), ...rows].join("\n");
  downloadBlob(csv, "text/csv;charset=utf-8;", "lifestyle-90day-plan.csv");
  toast("已匯出 CSV（可用 Excel / Notion / Sheets 開啟）");
}

function exportJson() {
  downloadBlob(JSON.stringify(state, null, 2), "application/json", "lifestyle-90day-backup.json");
  toast("已備份完整 JSON 進度檔");
}

function importJson(file) {
  const reader = new FileReader();
  reader.onload = e => {
    try {
      const parsed = JSON.parse(e.target.result);
      if (!parsed || !Array.isArray(parsed.items)) throw new Error("格式錯誤");
      state = { ...buildDefaultState(), ...parsed };
      saveState();
      switchTab(currentTab);
      toast("已成功還原 JSON 備份！");
    } catch (err) {
      toast("匯入失敗：JSON 檔案格式不正確");
    }
  };
  reader.readAsText(file);
}

function downloadBlob(content, type, filename) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function resetAll() {
  if (!confirm("確定要重置所有進度、編輯內容、KPI 與復盤紀錄嗎？此動作無法復原。")) return;
  localStorage.removeItem(STORAGE_KEY);
  state = buildDefaultState();
  saveState(true);
  switchTab(currentTab);
  toast("已重置回預設 90 天企劃");
}

// ---------- Wire Events ----------
function init() {
  document.querySelectorAll(".nav-item").forEach(btn => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });

  document.getElementById("btnToggleMenu").addEventListener("click", () => {
    document.getElementById("sidebar").classList.toggle("open");
    document.getElementById("sidebarBackdrop").classList.toggle("open");
  });
  document.getElementById("sidebarBackdrop").addEventListener("click", closeMobileMenu);

  document.getElementById("btnQuickJump").addEventListener("click", () => {
    const next = sortedItems().find(i => i.status !== "done");
    if (next) openDrawer(next.id);
    else toast("所有任務都已完成！");
  });
  document.getElementById("btnAddDay").addEventListener("click", openAddTaskModal);

  // Filters
  ["filterSearch", "filterPhase", "filterPillar", "filterPlatform", "filterFunnel", "filterStatus"].forEach(id => {
    const el = document.getElementById(id);
    el.addEventListener(id === "filterSearch" ? "input" : "change", renderCalendar);
  });

  document.getElementById("btnClearFilters").addEventListener("click", () => {
    document.getElementById("filterSearch").value = "";
    ["filterPhase", "filterPillar", "filterPlatform", "filterFunnel", "filterStatus"].forEach(id => {
      document.getElementById(id).value = "all";
    });
    renderCalendar();
  });

  document.querySelectorAll(".view-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".view-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      calendarView = btn.dataset.view;
      renderCalendar();
    });
  });

  // Drawer
  document.getElementById("drawerClose").addEventListener("click", closeDrawer);
  document.getElementById("drawerSaveClose").addEventListener("click", closeDrawer);
  document.getElementById("drawerBackdrop").addEventListener("click", closeDrawer);
  document.getElementById("drawerPrev").addEventListener("click", () => navigateDrawer(-1));
  document.getElementById("drawerNext").addEventListener("click", () => navigateDrawer(1));
  document.getElementById("drawerDeleteBtn").addEventListener("click", deleteCurrentItem);

  // Modal
  document.getElementById("modalClose").addEventListener("click", closeModal);
  document.getElementById("modalBackdrop").addEventListener("click", closeModal);

  // Keyboard shortcuts
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") {
      if (document.getElementById("genericModal").classList.contains("open")) closeModal();
      else if (document.getElementById("detailDrawer").classList.contains("open")) closeDrawer();
    }
    const tag = (e.target?.tagName || "").toLowerCase();
    if (activeItemId && !["input", "textarea", "select"].includes(tag)) {
      if (e.key === "ArrowLeft") navigateDrawer(-1);
      if (e.key === "ArrowRight") navigateDrawer(1);
    }
  });

  // Export / Import / Reset
  document.getElementById("btnExportCsv").addEventListener("click", exportCsv);
  document.getElementById("btnExportJson").addEventListener("click", exportJson);
  document.getElementById("inputImportJson").addEventListener("change", e => {
    if (e.target.files?.[0]) importJson(e.target.files[0]);
    e.target.value = "";
  });
  document.getElementById("btnResetAll").addEventListener("click", resetAll);

  updateGlobalProgress();
  renderOverview();
}

document.addEventListener("DOMContentLoaded", init);
