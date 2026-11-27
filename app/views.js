// China in Numbers — the pages.
//
// Each page is a function that returns HTML for one hash route. The router
// in main.js drops the result into <main> and wires up the controls. All
// figures come from data.js; all charts from charts.js. Nothing here fetches
// anything: the whole site is its own files.

import { AGE_2024, FACTS_2024, HEADLINES, META, REGIONS_2024, RELEASES, SECTORS_2024, SERIES } from './data.js';
import { fmt, hbar, seriesChart, sparkline } from './charts.js';

const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

const NAV = [
  ['#/', 'Overview'],
  ['#/economy', 'Economy'],
  ['#/population', 'Population'],
  ['#/prices', 'Prices'],
  ['#/employment', 'Jobs & income'],
  ['#/trade', 'Trade'],
  ['#/regions', 'Regions'],
  ['#/sources', 'Sources'],
];

// The frame every page shares: header, navigation, main, footer.
export function layout(route, title, bodyHtml) {
  const links = NAV.map(
    ([href, label]) =>
      `<a href="${href}"${href === route ? ' aria-current="page" class="active"' : ''}>${label}</a>`,
  ).join('');
  return `<header class="site-header"><div class="wrap header-inner">
    <a class="brand" href="#/"><span class="brand-mark">CN</span><span class="brand-name">China in Numbers<span class="brand-sub">A national statistics explorer</span></span></a>
    <nav class="site-nav" aria-label="Sections">${links}</nav>
  </div></header>
  <main class="wrap"><h1>${title}</h1>${bodyHtml}</main>
  <footer class="site-footer"><div class="wrap">
    <p>${escape(META.sourceLine)}</p>
    <p>${escape(META.methodsLine)} <a href="#/sources">Sources &amp; methods</a> · Figures are for China as a whole unless a page says otherwise.</p>
  </div></footer>`;
}

// Slice a series to the range the visitor picked.
export function ranged(series, range) {
  if (range === '5y') return { years: META.years.slice(5), values: series.values.slice(5) };
  return { years: META.years, values: series.values };
}

function rangeControl(range) {
  return `<label class="ctl">Years
    <select data-control="range">
      <option value="all"${range === 'all' ? ' selected' : ''}>2015–2024 (all)</option>
      <option value="5y"${range === '5y' ? ' selected' : ''}>2020–2024 (latest 5)</option>
    </select></label>`;
}

function kindControl(kind) {
  return `<span class="ctl-group" role="group" aria-label="Chart type">
    <button type="button" data-control="kind" data-kind="line"${kind === 'line' ? ' aria-pressed="true" class="pressed"' : ''}>Line</button>
    <button type="button" data-control="kind" data-kind="bars"${kind === 'bars' ? ' aria-pressed="true" class="pressed"' : ''}>Bars</button>
  </span>`;
}

function chartCard(seriesKey, state, note) {
  const s = SERIES[seriesKey];
  const { years, values } = ranged(s, state.range);
  return `<section class="card chart-card">
    <h2>${escape(s.title)}</h2>
    <p class="unit">${escape(s.unit)}</p>
    <div class="controls">${rangeControl(state.range)}${kindControl(state.kind)}</div>
    ${seriesChart({ years, values, kind: state.kind, label: `${s.title}, ${s.unit}` })}
    <p class="source-note">${escape(s.source)}${note ? ` ${escape(note)}` : ''}</p>
  </section>`;
}

function yearTable(seriesKey) {
  const s = SERIES[seriesKey];
  const rows = META.years
    .map((y, i) => `<tr><th scope="row">${y}</th><td>${s.values[i] === null ? '—' : fmt(s.values[i], 2)}</td></tr>`)
    .join('');
  return `<table class="data-table"><caption>${escape(s.title)} — ${escape(s.unit)}</caption>
    <thead><tr><th scope="col">Year</th><th scope="col">Value</th></tr></thead><tbody>${rows}</tbody></table>`;
}

export function homeView(state) {
  const q = (state.query || '').trim().toLowerCase();
  const cards = HEADLINES.filter(
    (h) => !q || h.label.toLowerCase().includes(q) || h.display.toLowerCase().includes(q),
  )
    .map((h) => {
      const seriesKey = { gdp: 'gdp', population: 'population', income: 'income', cpi: 'cpi', unemployment: 'unemployment', trade: 'tradeTotal' }[h.id];
      return `<a class="stat-card" href="${h.route}">
        <span class="stat-label">${escape(h.label)}</span>
        <span class="stat-value">${escape(h.display)}</span>
        <span class="stat-change">${escape(h.change)} <span class="muted">${escape(h.changeNote)}</span></span>
        <span class="stat-spark">${sparkline(SERIES[seriesKey].values)}</span>
        <span class="stat-year">${h.year} · ${escape(META.sourceShort)}</span>
      </a>`;
    })
    .join('');
  const gdp = ranged(SERIES.gdp, state.range);
  const pop = ranged(SERIES.population, state.range);
  const topRegions = REGIONS_2024.slice(0, 5)
    .map(
      (r, i) =>
        `<tr><td>${i + 1}</td><td><a href="#/regions">${escape(r.name)}</a></td><td class="num">${fmt(r.gdp, 0)}</td><td class="num">+${r.growth.toFixed(1)}%</td></tr>`,
    )
    .join('');
  const releases = RELEASES.map(
    (r) => `<li><span class="rel-date">${escape(r.date)}</span> ${escape(r.what)} — <strong>${escape(r.status)}</strong></li>`,
  ).join('');
  return layout(
    '#/',
    'China, in numbers',
    `<p class="lede">The headline figures for the world’s second-largest economy — population, output, prices, jobs, trade and the provinces — with the source and year on every number, and the full series behind each chart.</p>
    <div class="search-row"><label>Find an indicator <input type="search" data-control="query" placeholder="Try “population”, “trade” or “prices”…" value="${escape(state.query || '')}" aria-label="Find an indicator"></label>
    <button type="button" class="btn" data-control="csv">Download all series (CSV)</button></div>
    <section class="stat-grid" aria-label="Headline indicators">${cards || '<p class="empty">No indicator matches that search. <button type="button" class="linklike" data-control="clear-query">Clear the search</button></p>'}</section>
    <div class="two-col">
      <section class="card chart-card"><h2>Output: GDP, 2015–2024</h2><p class="unit">trillion yuan, current prices</p>
      <div class="controls">${rangeControl(state.range)}${kindControl(state.kind)}</div>
      ${seriesChart({ years: gdp.years, values: gdp.values, kind: state.kind, label: 'GDP 2015 to 2024' })}
      <p class="source-note">NBS, Statistical Communiqué 2015–2024. GDP grew 5.0% in real terms in 2024.</p>
      <p><a href="#/economy">Explore the economy →</a></p></section>
      <section class="card chart-card"><h2>People: population, 2015–2024</h2><p class="unit">million people, year-end</p>
      ${seriesChart({ years: pop.years, values: pop.values, kind: state.kind, color: '#2e5e4e', label: 'Population 2015 to 2024' })}
      <p class="source-note">NBS, Statistical Communiqué 2015–2024. The population fell for a third year in 2024, by 1.39 million.</p>
      <p><a href="#/population">Explore the population →</a></p></section>
    </div>
    <div class="two-col">
      <section class="card"><h2>Largest provincial economies, 2024</h2>
      <table class="data-table"><thead><tr><th scope="col">#</th><th scope="col">Province</th><th scope="col" class="num">GDP (¥bn)</th><th scope="col" class="num">Growth</th></tr></thead>
      <tbody>${topRegions}</tbody></table>
      <p><a href="#/regions">All ten provinces, sortable →</a></p></section>
      <section class="card"><h2>Latest releases</h2><ul class="releases">${releases}</ul>
      <p>GDP per capita reached ¥${fmt(FACTS_2024.gdpPerCapita.value, 0)} in 2024. Research spending was ¥${fmt(FACTS_2024.research.value, 1)} billion — ${FACTS_2024.research.share}% of GDP.</p></section>
    </div>`,
  );
}

export function economyView(state) {
  const picker = state.series || 'gdp';
  const options = [
    ['gdp', 'GDP (level)'],
    ['gdpGrowth', 'GDP growth (%)'],
    ['retail', 'Retail sales'],
    ['grain', 'Grain output'],
  ]
    .map(([k, label]) => `<option value="${k}"${picker === k ? ' selected' : ''}>${label}</option>`)
    .join('');
  const sectorBars = SECTORS_2024.map((s) =>
    hbar({ label: `${s.short} — ${s.share}% of GDP`, value: s.value, max: 76558.3, display: `¥${fmt(s.value, 1)}bn · +${s.growth.toFixed(1)}%`, color: '#b3402a' }),
  ).join('');
  return layout(
    '#/economy',
    'Economy',
    `<p class="lede">Output grew 5.0% in 2024 to ¥134.91 trillion. Services are now well over half the economy; manufacturing and construction make up most of the rest.</p>
    <section class="card chart-card">
      <h2>Pick an indicator</h2>
      <div class="controls"><label class="ctl">Indicator
        <select data-control="series">${options}</select></label>${rangeControl(state.range)}${kindControl(state.kind)}</div>
      <h3>${escape(SERIES[picker].title)} — ${escape(SERIES[picker].unit)}</h3>
      ${(() => {
        const s = SERIES[picker];
        const { years, values } = ranged(s, state.range);
        return seriesChart({ years, values, kind: state.kind, label: `${s.title}, ${s.unit}` });
      })()}
      <p class="source-note">${escape(SERIES[picker].source)} ${escape(SERIES[picker].unit)}.</p>
    </section>
    <div class="two-col">
      <section class="card"><h2>What the economy is made of, 2024</h2><p class="unit">Value added, billion yuan</p>${sectorBars}
      <p class="source-note">NBS, Statistical Communiqué 2024. Primary industry ¥9,141.4bn (+3.5%), secondary industry ¥49,208.7bn (+5.3%), services ¥76,558.3bn (+5.0%).</p></section>
      <section class="card"><h2>Also in 2024</h2>
      <ul class="fact-list">
        <li><strong>¥${fmt(FACTS_2024.research.value, 1)} billion</strong> spent on research and development — ${FACTS_2024.research.share}% of GDP, up ${FACTS_2024.research.growth}% on 2023.</li>
        <li><strong>${FACTS_2024.newEnergyVehicles.value} million</strong> new energy vehicles produced, up ${FACTS_2024.newEnergyVehicles.growth}% on 2023.</li>
        <li><strong>¥48.79 trillion</strong> of retail sales, up 3.5% on 2023; online retail kept growing faster than the total.</li>
        <li><strong>706.5 million tonnes</strong> of grain — a record harvest, up 1.6% on 2023.</li>
      </ul>
      <p class="source-note">NBS, Statistical Communiqué 2024.</p></section>
    </div>
    <section class="card"><h2>GDP, year by year</h2>${yearTable('gdp')}</section>`,
  );
}

export function populationView(state) {
  const ageBars = AGE_2024.map((a) =>
    hbar({ label: `${a.group} — ${a.share}%`, value: a.people, max: 857.98, display: `${fmt(a.people, 2)}m people`, color: '#2e5e4e' }),
  ).join('');
  return layout(
    '#/population',
    'Population',
    `<p class="lede">1,408.28 million people at the end of 2024 — down 1.39 million on a year earlier, the third annual fall in a row. Births rose slightly to 9.54 million; deaths were 10.93 million.</p>
    ${chartCard('population', state)}
    <div class="two-col">
      <section class="card"><h2>Births and deaths</h2>
      <table class="data-table"><caption>Millions per year · NBS, Statistical Communiqué 2015–2024</caption>
      <thead><tr><th scope="col">Year</th><th scope="col" class="num">Births</th><th scope="col" class="num">Deaths</th><th scope="col" class="num">Natural change</th></tr></thead>
      <tbody>${META.years
        .map((y, i) => {
          const b = SERIES.births.values[i];
          const d = SERIES.deaths.values[i];
          return `<tr><th scope="row">${y}</th><td class="num">${fmt(b, 2)}</td><td class="num">${fmt(d, 2)}</td><td class="num">${(b - d).toFixed(2)}</td></tr>`;
        })
        .join('')}</tbody></table></section>
      <section class="card"><h2>How old the country is, end-2024</h2>${ageBars}
      <p>Two in nine people are 60 or older. The working-age population (16–59) is 857.98 million, 60.9% of the total.</p>
      <p class="source-note">NBS, Statistical Communiqué 2024. Shares are rounded, so they add to 99.9%.</p>
      <h2>Where people live</h2><p>The urban share reached <strong>67.0%</strong> in 2024 — 943.50 million people in towns and cities, up from 56.1% in 2015.</p>
      ${(() => {
        const { years, values } = ranged(SERIES.urbanShare, state.range);
        return seriesChart({ years, values, kind: state.kind, color: '#2e5e4e', label: 'Urban share of population' });
      })()}
      <p class="source-note">NBS, Statistical Communiqué 2015–2024.</p></section>
    </div>`,
  );
}

export function pricesView(state) {
  return layout(
    '#/prices',
    'Prices',
    `<p class="lede">Consumer prices were flat in 2024 — up just 0.2%, the same as 2023 — while factory-gate prices fell for a second year, down 2.2%.</p>
    ${chartCard('cpi', state, 'Food prices fell 0.6% in 2024; services rose 0.5%.')}
    ${chartCard('ppi', state, 'Producer prices have fallen every year since 2023 as industrial overcapacity meets weak demand.')}
    <section class="card"><h2>What it means</h2>
    <p>Two years of near-zero consumer inflation and falling producer prices point to soft demand: households are spending cautiously and factories are discounting. The NBS publishes the CPI around the middle of each month for the month just ended.</p>
    <p class="source-note">NBS, Statistical Communiqué 2015–2024.</p></section>`,
  );
}

export function employmentView(state) {
  return layout(
    '#/employment',
    'Jobs &amp; income',
    `<p class="lede">The urban surveyed unemployment rate averaged 5.1% in 2024. Disposable income per head reached ¥41,314 — ¥54,188 in towns and cities, ¥23,119 in the countryside.</p>
    ${chartCard('income', state, 'Nominal yuan per person per year.')}
    <div class="two-col">
      <section class="card"><h2>Unemployment, annual average</h2>
      <p class="unit">Urban surveyed rate, percent</p>
      ${(() => {
        const { years, values } = ranged(SERIES.unemployment, state.range);
        return seriesChart({ years, values, kind: state.kind, color: '#2e5e4e', label: 'Urban surveyed unemployment rate' });
      })()}
      <p class="source-note">NBS, Statistical Communiqué 2018–2024. The surveyed rate was first published for 2018; earlier years have no comparable figure.</p></section>
      <section class="card"><h2>Income, town and country</h2>
      <table class="data-table"><caption>Disposable income per capita, yuan · NBS 2024</caption>
      <thead><tr><th scope="col"></th><th scope="col" class="num">2024</th></tr></thead>
      <tbody>
        <tr><th scope="row">All residents</th><td class="num">41,314</td></tr>
        <tr><th scope="row">Urban residents</th><td class="num">54,188</td></tr>
        <tr><th scope="row">Rural residents</th><td class="num">23,119</td></tr>
      </tbody></table>
      <p>Real income grew 5.1% in 2024 after allowing for prices; the urban–rural income ratio narrowed to 2.34.</p>
      <p class="source-note">NBS, Statistical Communiqué 2024.</p></section>
    </div>`,
  );
}

export function tradeView(state) {
  return layout(
    '#/trade',
    'Trade',
    `<p class="lede">Trade in goods totalled ¥43.85 trillion in 2024 — exports ¥25.45 trillion, imports ¥18.39 trillion, a surplus of ¥7.06 trillion. Trade grew 5.0% on 2023.</p>
    ${chartCard('tradeTotal', state)}
    <div class="two-col">
      <section class="card"><h2>Exports and imports</h2>
      <table class="data-table"><caption>Trillion yuan · NBS / General Administration of Customs</caption>
      <thead><tr><th scope="col">Year</th><th scope="col" class="num">Exports</th><th scope="col" class="num">Imports</th><th scope="col" class="num">Surplus</th></tr></thead>
      <tbody>${META.years
        .map((y, i) => {
          const e = SERIES.exports.values[i];
          const m = SERIES.imports.values[i];
          return `<tr><th scope="row">${y}</th><td class="num">${fmt(e, 2)}</td><td class="num">${fmt(m, 2)}</td><td class="num">${fmt(e - m, 2)}</td></tr>`;
        })
        .join('')}</tbody></table></section>
      <section class="card"><h2>Reading the surplus</h2>
      <p>The surplus widened sharply in 2024 as exports grew 7.1% while imports grew only 2.3%. Exports of electric vehicles, lithium batteries and solar cells — the “new three” — kept growing fast, and trade with ASEAN passed trade with the EU as the largest regional flow.</p>
      <p class="source-note">General Administration of Customs; NBS, Statistical Communiqué 2024.</p></section>
    </div>`,
  );
}

function sortedRegions(state) {
  const rows = [...REGIONS_2024];
  const key = state.sortKey || 'gdp';
  const dir = state.sortDir === 'asc' ? 1 : -1;
  rows.sort((a, b) => {
    const av = a[key];
    const bv = b[key];
    if (typeof av === 'string') return av.localeCompare(bv) * dir;
    return (av - bv) * dir;
  });
  const q = (state.query || '').trim().toLowerCase();
  return rows.filter((r) => !q || r.name.toLowerCase().includes(q));
}

export function regionsView(state) {
  const rows = sortedRegions(state);
  const arrow = (key) =>
    state.sortKey === key ? (state.sortDir === 'asc' ? ' ▲' : ' ▼') : '';
  const body = rows
    .map(
      (r) =>
        `<tr><td>${escape(r.name)}</td><td class="num">${fmt(r.gdp, 0)}</td><td class="num">+${r.growth.toFixed(1)}%</td><td class="num">${r.population.toFixed(2)}</td><td class="num">${fmt((r.gdp * 1e9) / (r.population * 1e6), 0)}</td></tr>`,
    )
    .join('');
  const maxGdp = REGIONS_2024[0].gdp;
  const bars = [...REGIONS_2024]
    .sort((a, b) => b.gdp - a.gdp)
    .map((r) => hbar({ label: r.name, value: r.gdp, max: maxGdp, display: `¥${fmt(r.gdp, 0)}bn` }))
    .join('');
  return layout(
    '#/regions',
    'Regions',
    `<p class="lede">Guangdong has led the provinces for 36 years running. The ten largest provincial economies together produce about two-thirds of national GDP. Click a column heading to sort; type to filter.</p>
    <div class="search-row"><label>Filter provinces <input type="search" data-control="query" placeholder="Type a province name…" value="${escape(state.query || '')}" aria-label="Filter provinces"></label>
    <button type="button" class="btn" data-control="csv">Download all series (CSV)</button></div>
    <section class="card"><table class="data-table sortable">
      <caption>Provincial GDP, 2024 · NBS and provincial statistical bureaus</caption>
      <thead><tr>
        <th scope="col"><button type="button" data-control="sort" data-key="name">Province${arrow('name')}</button></th>
        <th scope="col" class="num"><button type="button" data-control="sort" data-key="gdp">GDP (¥bn)${arrow('gdp')}</button></th>
        <th scope="col" class="num"><button type="button" data-control="sort" data-key="growth">Growth${arrow('growth')}</button></th>
        <th scope="col" class="num"><button type="button" data-control="sort" data-key="population">Population (m)${arrow('population')}</button></th>
        <th scope="col" class="num">GDP per head (¥)</th>
      </tr></thead>
      <tbody>${body || '<tr><td colspan="5" class="empty">No province matches that filter.</td></tr>'}</tbody></table>
      <p class="source-note">GDP in billion yuan; population in millions, year-end 2024. GDP per head is computed from those two columns.</p></section>
    <section class="card"><h2>The gap at the top</h2>${bars}
    <p class="source-note">Provincial GDP, 2024. NBS and provincial statistical bureaus.</p></section>`,
  );
}

export function sourcesView() {
  const items = Object.entries(SERIES)
    .map(([key, s]) => `<li><strong>${escape(s.title)}</strong> — ${escape(s.unit)}. ${escape(s.source)}</li>`)
    .join('');
  return layout(
    '#/sources',
    'Sources &amp; methods',
    `<p class="lede">Every figure on this site names its source and year where it appears. This page collects them in one place, and explains how the numbers are put together.</p>
    <section class="card"><h2>Where the numbers come from</h2>
    <p>The figures are published by the <strong>National Bureau of Statistics of China (NBS)</strong> in its annual <em>Statistical Communiqué on National Economic and Social Development</em> (2015–2024 editions) and in the <em>China Statistical Yearbook</em>. Trade figures are published jointly with the General Administration of Customs. Life expectancy is published by the National Health Commission.</p>
    <ul class="fact-list">${items}</ul></section>
    <section class="card"><h2>How to read them</h2>
    <ul class="fact-list">
      <li><strong>Current prices vs real growth:</strong> a GDP level is in the yuan of its year; a growth rate strips out price changes, so the two are not directly comparable.</li>
      <li><strong>Year-end population:</strong> the resident population on 31 December, including people living away from their household registration.</li>
      <li><strong>Surveyed unemployment:</strong> the share of the urban labour force without work but available and looking, from the monthly labour-force survey. It is not the registered unemployment rate.</li>
      <li><strong>Rounding:</strong> shares and totals are rounded; a column of rounded figures may add to 99.9% or 100.1%.</li>
      <li><strong>Revisions:</strong> where the NBS has revised a past year, this site uses the latest published value.</li>
    </ul></section>
    <section class="card"><h2>Release calendar</h2><ul class="releases">${RELEASES.map(
      (r) => `<li><span class="rel-date">${escape(r.date)}</span> ${escape(r.what)} — <strong>${escape(r.status)}</strong></li>`,
    ).join('')}</ul>
    <p>Monthly indicators (CPI, industrial output, retail sales, trade) are published by the NBS in the middle of the following month. This site is updated when the annual communiqué lands each February.</p></section>
    <section class="card"><h2>About this site</h2>
    <p>China in Numbers is an independent, original guide to China’s published statistics, built for make.fun’s “Make the best national statistics site” bounty. It is not affiliated with the National Bureau of Statistics or any government body, and it reproduces no official branding. Charts are drawn from the published figures listed above; nothing on this site is fetched from another server.</p></section>`,
  );
}

export function notFoundView() {
  return layout('#/', 'Not found', `<p class="lede">There is no page at this address.</p><p><a href="#/">Back to the overview →</a></p>`);
}
