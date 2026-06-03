const data = window.SCIENCE_HISTORY_SITE_DATA;

const state = {
  paperDomain: "全部",
  paperQuery: "",
  assetQuery: "",
  assetCategory: "全部",
  chartType: "yearTrends",
  chartCase: "all",
  globalQuery: "",
};

const assetGroups = {
  documents: { label: "文档", target: "document-grid" },
  dataAssets: { label: "数据", target: "data-grid" },
  tools: { label: "脚本", target: "tool-grid" },
};

const chartTypes = {
  yearTrends: { label: "年度趋势", valueLabel: "论文数" },
  topKeywords: { label: "高频关键词", valueLabel: "频次" },
  topAuthors: { label: "核心作者", valueLabel: "论文数" },
  topInstitutions: { label: "核心机构", valueLabel: "论文数" },
};

function byId(id) {
  return document.getElementById(id);
}

function create(tag, className, text) {
  const node = document.createElement(tag);
  if (className) {
    node.className = className;
  }
  if (text !== undefined) {
    node.textContent = text;
  }
  return node;
}

function normalize(text) {
  return String(text || "").trim().toLowerCase();
}

function matchesQuery(values, query) {
  const q = normalize(query);
  if (!q) {
    return true;
  }
  return values.some((value) => normalize(value).includes(q));
}

function emptyState(message) {
  const card = create("div", "empty-state");
  card.textContent = message;
  return card;
}

function linkItem(title, subtitle, href) {
  const item = create("a", "result-item");
  item.href = href;
  item.innerHTML = `<strong>${title}</strong><span>${subtitle}</span>`;
  return item;
}

function renderHero() {
  byId("hero-title").textContent = data.overview.title;
  byId("hero-subtitle").textContent = data.overview.subtitle;
  byId("hero-status").textContent = data.overview.status;

  const metricGrid = byId("metric-grid");
  metricGrid.innerHTML = "";
  data.overview.metrics.forEach((metric) => {
    const card = create("div", "metric-card");
    card.append(
      create("div", "metric-label", metric.label),
      create("div", "metric-value", String(metric.value)),
      create("div", "metric-note", metric.note),
    );
    metricGrid.append(card);
  });
}

function collectSearchIndex() {
  const items = [];
  data.caseProfiles.forEach((item) => {
    items.push({
      title: item.label,
      subtitle: `主案例 · ${item.mode}`,
      href: "#cases",
      values: [item.label, item.mode, item.summary, item.period],
    });
  });
  data.aiBio.papers.forEach((item) => {
    items.push({
      title: item.title,
      subtitle: `AI 生物学 · ${item.domain} · ${item.journal}`,
      href: "#ai-bio",
      values: [item.title, item.domain, item.problem, item.model, item.method, item.doi],
    });
  });
  data.figures.forEach((item) => {
    items.push({
      title: item.title,
      subtitle: `图表 · ${item.description}`,
      href: "#figures",
      values: [item.title, item.description],
    });
  });
  Object.keys(assetGroups).forEach((groupKey) => {
    data[groupKey].forEach((item) => {
      items.push({
        title: item.title || item.name,
        subtitle: `${assetGroups[groupKey].label} · ${item.tag || item.description || item.purpose}`,
        href: "#documents",
        values: [item.title, item.name, item.tag, item.description, item.purpose, item.path],
      });
    });
  });
  return items;
}

function renderGlobalSearch() {
  const host = byId("global-search-results");
  host.innerHTML = "";
  const query = state.globalQuery;
  if (!normalize(query)) {
    host.hidden = true;
    return;
  }

  const results = collectSearchIndex()
    .filter((item) => matchesQuery(item.values, query))
    .slice(0, 10);

  host.hidden = false;
  host.append(create("div", "result-meta", `找到 ${results.length} 个相关条目`));
  if (results.length === 0) {
    host.append(emptyState("没有匹配结果。"));
    return;
  }
  results.forEach((item) => {
    host.append(linkItem(item.title, item.subtitle, item.href));
  });
}

function renderFramework() {
  const chainGrid = byId("chain-grid");
  chainGrid.innerHTML = "";
  data.framework.chain.forEach((item) => {
    const card = create("article", "chain-card");
    card.append(
      create("div", "chain-stage", item.stage),
      create("p", "muted", item.focus),
    );
    chainGrid.append(card);
  });

  const questions = byId("question-list");
  questions.innerHTML = "";
  data.framework.questions.forEach((item) => {
    questions.append(create("li", "", item));
  });

  const methods = byId("method-list");
  methods.innerHTML = "";
  data.framework.methods.forEach((item) => {
    methods.append(create("li", "", item));
  });
}

function renderModes() {
  const grid = byId("mode-grid");
  grid.innerHTML = "";
  data.innovationModes.forEach((mode) => {
    const card = create("article", "card");
    card.append(
      create("div", "card-kicker", mode.case),
      create("h3", "", mode.name),
      create("p", "card-copy", mode.summary),
    );
    grid.append(card);
  });
}

function buildSparkline(timeline) {
  const wrap = create("div", "sparkline");
  const max = Math.max(...timeline.map((point) => point.paper_count), 1);
  timeline.forEach((point) => {
    const bar = create("div", "sparkline-bar");
    bar.style.height = `${28 + (point.paper_count / max) * 64}px`;
    bar.title = `${point.year}: ${point.paper_count}`;
    const label = create("span", "", String(point.year));
    bar.append(label);
    wrap.append(bar);
  });
  return wrap;
}

function renderCases() {
  const grid = byId("case-grid");
  grid.innerHTML = "";
  data.caseProfiles.forEach((item) => {
    const card = create("article", "case-card");

    const header = create("div", "case-header");
    const left = create("div", "");
    left.append(
      create("div", "case-mode", item.mode),
      create("h3", "", item.label),
      create("div", "case-period", item.period),
    );
    header.append(left);

    const summary = create("p", "muted", item.summary);

    const stats = create("div", "case-stats");
    [
      ["论文", item.papers],
      ["作者", item.authors],
      ["关键词", item.keywords],
      ["参考文献", item.references],
    ].forEach(([label, value]) => {
      const box = create("div", "stat-box");
      box.append(
        create("div", "stat-label", label),
        create("div", "stat-value", String(value)),
      );
      stats.append(box);
    });

    const timelineTitle = create("div", "stat-label", "时间分布");
    card.append(header, summary, stats, timelineTitle, buildSparkline(item.timeline));
    grid.append(card);
  });
}

function rowsForChart() {
  let rows = data.chartData[state.chartType] || [];
  if (state.chartCase !== "all") {
    rows = rows.filter((row) => row.case_tag === state.chartCase);
  }
  if (state.chartType !== "yearTrends") {
    rows = rows.filter((row) => row.rank <= 10);
  }
  return rows;
}

function renderChartTabs() {
  const chartTabs = byId("chart-tabs");
  chartTabs.innerHTML = "";
  Object.entries(chartTypes).forEach(([type, meta]) => {
    const button = create("button", "filter-button", meta.label);
    button.type = "button";
    if (type === state.chartType) {
      button.classList.add("active");
    }
    button.addEventListener("click", () => {
      state.chartType = type;
      renderInteractiveChart();
    });
    chartTabs.append(button);
  });

  const caseTabs = byId("chart-case-tabs");
  caseTabs.innerHTML = "";
  const cases = [["all", "全部案例"], ...Object.entries(data.chartData.caseLabels)];
  cases.forEach(([caseTag, label]) => {
    const button = create("button", "filter-button", label);
    button.type = "button";
    if (caseTag === state.chartCase) {
      button.classList.add("active");
    }
    button.addEventListener("click", () => {
      state.chartCase = caseTag;
      renderInteractiveChart();
    });
    caseTabs.append(button);
  });
}

function renderInteractiveChart() {
  renderChartTabs();
  const host = byId("bar-chart");
  const meta = byId("chart-meta");
  host.innerHTML = "";
  const rows = rowsForChart();
  const max = Math.max(...rows.map((row) => row.value), 1);
  const chartLabel = chartTypes[state.chartType].label;
  const caseLabel = state.chartCase === "all" ? "全部案例" : data.chartData.caseLabels[state.chartCase];
  meta.textContent = `${chartLabel} · ${caseLabel} · ${rows.length} 个条目`;

  if (rows.length === 0) {
    host.append(emptyState("没有可显示的数据。"));
    return;
  }

  rows.forEach((row) => {
    const label = state.chartType === "yearTrends"
      ? `${data.chartData.caseLabels[row.case_tag]} · ${row.year}`
      : `${data.chartData.caseLabels[row.case_tag]} · ${row.label}`;
    const bar = create("div", "bar-row");
    const labelNode = create("div", "bar-label", label);
    const track = create("div", "bar-track");
    const fill = create("div", "bar-fill");
    fill.style.width = `${Math.max((row.value / max) * 100, 4)}%`;
    track.append(fill);
    const value = create("div", "bar-value", String(row.value));
    bar.append(labelNode, track, value);
    host.append(bar);
  });
}

function renderFigures() {
  const grid = byId("figure-grid");
  grid.innerHTML = "";
  data.figures.forEach((item) => {
    const card = create("article", "figure-card");
    const image = document.createElement("img");
    image.src = item.path;
    image.alt = item.title;
    image.loading = "lazy";
    card.append(
      image,
      create("h3", "", item.title),
      create("p", "muted", item.description),
    );
    grid.append(card);
  });
}

function renderChips(targetId, rows) {
  const host = byId(targetId);
  host.innerHTML = "";
  rows.forEach((item) => {
    host.append(create("span", "chip", `${item.name} · ${item.count}`));
  });
}

function filteredPapers() {
  return data.aiBio.papers.filter((row) => {
    const domainMatch = state.paperDomain === "全部" || row.domain === state.paperDomain;
    const queryMatch = matchesQuery(
      [
        row.domain,
        row.ai_type,
        row.problem,
        row.data_type,
        row.method,
        row.model,
        row.journal,
        row.doi,
        row.title,
      ],
      state.paperQuery,
    );
    return domainMatch && queryMatch;
  });
}

function renderPaperTable() {
  const rows = filteredPapers();
  const tbody = byId("paper-table-body");
  const meta = byId("paper-result-meta");
  tbody.innerHTML = "";
  meta.textContent = `当前显示 ${rows.length} / ${data.aiBio.papers.length} 篇`;

  if (rows.length === 0) {
    const tr = document.createElement("tr");
    const td = document.createElement("td");
    td.colSpan = 7;
    td.append(emptyState("没有匹配的文献。请缩短关键词或切换领域筛选。"));
    tr.append(td);
    tbody.append(tr);
    return;
  }

  rows.forEach((paper) => {
    const tr = document.createElement("tr");
    const doiHref = `https://doi.org/${paper.doi}`;
    tr.innerHTML = `
      <td>${paper.index}</td>
      <td>${paper.domain}</td>
      <td>${paper.problem}</td>
      <td>${paper.model}<br><span class="muted">${paper.method}</span></td>
      <td>${paper.title}</td>
      <td>${paper.journal}</td>
      <td><a href="${doiHref}" target="_blank" rel="noreferrer">${paper.doi}</a></td>
    `;
    tbody.append(tr);
  });
}

function renderPaperFilters() {
  const filterRow = byId("paper-filters");
  filterRow.innerHTML = "";
  const domains = ["全部", ...data.aiBio.domains.map((item) => item.name)];

  domains.forEach((domain) => {
    const button = create("button", "filter-button", domain);
    button.type = "button";
    if (domain === state.paperDomain) {
      button.classList.add("active");
    }
    button.addEventListener("click", () => {
      state.paperDomain = domain;
      renderPaperFilters();
      renderPaperTable();
    });
    filterRow.append(button);
  });
}

function filterAssets(rows) {
  return rows.filter((item) =>
    matchesQuery(
      [
        item.title,
        item.name,
        item.tag,
        item.description,
        item.purpose,
        item.path,
      ],
      state.assetQuery,
    )
  );
}

function renderAssets(targetId, rows, groupKey) {
  const grid = byId(targetId);
  grid.innerHTML = "";
  if (state.assetCategory !== "全部" && state.assetCategory !== groupKey) {
    return;
  }
  const filtered = filterAssets(rows);

  if (filtered.length === 0) {
    grid.append(emptyState("没有匹配的条目。"));
    return;
  }

  filtered.forEach((item) => {
    const card = create("article", "asset-card");
    const link = document.createElement("a");
    link.href = item.path;
    link.textContent = item.title || item.name;
    card.append(link);

    if (item.tag) {
      card.append(create("div", "asset-tag", item.tag));
    }

    card.append(create("p", "asset-copy", item.description || item.purpose));
    grid.append(card);
  });
}

function renderAssetTabs() {
  const tabs = byId("asset-tabs");
  tabs.innerHTML = "";
  const groups = [["全部", "全部"], ...Object.entries(assetGroups).map(([key, meta]) => [key, meta.label])];
  groups.forEach(([key, label]) => {
    const button = create("button", "filter-button", label);
    button.type = "button";
    if (key === state.assetCategory) {
      button.classList.add("active");
    }
    button.addEventListener("click", () => {
      state.assetCategory = key;
      renderAllAssets();
    });
    tabs.append(button);
  });
}

function renderAllAssets() {
  renderAssetTabs();
  Object.entries(assetGroups).forEach(([groupKey, meta]) => {
    renderAssets(meta.target, data[groupKey], groupKey);
  });
  const total = Object.keys(assetGroups).reduce((sum, groupKey) => {
    if (state.assetCategory !== "全部" && state.assetCategory !== groupKey) {
      return sum;
    }
    return sum + filterAssets(data[groupKey]).length;
  }, 0);
  byId("asset-result-meta").textContent = `当前显示 ${total} 个资源`;
}

function renderNextSteps() {
  const list = byId("next-step-list");
  list.innerHTML = "";
  data.nextSteps.forEach((item) => {
    list.append(create("li", "", item));
  });
}

function bindSearch() {
  byId("global-search").addEventListener("input", (event) => {
    state.globalQuery = event.target.value;
    renderGlobalSearch();
  });

  byId("paper-search").addEventListener("input", (event) => {
    state.paperQuery = event.target.value;
    renderPaperTable();
  });

  byId("asset-search").addEventListener("input", (event) => {
    state.assetQuery = event.target.value;
    renderAllAssets();
  });
}

function init() {
  renderHero();
  renderFramework();
  renderModes();
  renderCases();
  renderInteractiveChart();
  renderFigures();
  renderChips("domain-chips", data.aiBio.domains);
  renderChips("journal-chips", data.aiBio.journals);
  renderPaperFilters();
  renderPaperTable();
  renderAllAssets();
  renderNextSteps();
  bindSearch();
}

init();
