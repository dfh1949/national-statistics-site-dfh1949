// China in Numbers — the router and the controls.
//
// The site is one page with hash routes: #/ for the overview, #/economy
// and so on for each section. Changing the hash re-renders <main>; the
// controls on a page (year range, chart type, indicator picker, sorting,
// search, CSV download) all work by re-rendering with new state, so every
// control does what it says. window.__shotReady is false while a page
// renders and true once it is on screen, so a screenshot script knows when
// to capture.

import { allSeriesCsv } from './data.js';
import {
  economyView,
  employmentView,
  homeView,
  notFoundView,
  populationView,
  pricesView,
  regionsView,
  sourcesView,
  tradeView,
} from './views.js';

const app = document.getElementById('app');

// One state object per route, so going back to a page keeps its controls
// where the visitor left them.
const states = {};
function stateFor(route) {
  if (!states[route]) states[route] = { range: 'all', kind: 'line', series: 'gdp', sortKey: 'gdp', sortDir: 'desc', query: '' };
  return states[route];
}

const ROUTES = {
  '#/': homeView,
  '#/economy': economyView,
  '#/population': populationView,
  '#/prices': pricesView,
  '#/employment': employmentView,
  '#/trade': tradeView,
  '#/regions': regionsView,
  '#/sources': () => sourcesView(),
};

function currentRoute() {
  const hash = location.hash || '#/';
  const path = hash.split('?')[0];
  return ROUTES[path] ? path : null;
}

function render() {
  window.__shotReady = false;
  const route = currentRoute();
  const state = stateFor(route || '#/');
  app.innerHTML = route ? ROUTES[route](state) : notFoundView();
  // Keep the search box focused after typing re-renders the page.
  if (state.query) {
    const box = app.querySelector('input[data-control="query"]');
    if (box && document.activeElement !== box) {
      // Only restore focus when the visitor was typing in it.
      if (state.hadFocus) {
        box.focus();
        box.setSelectionRange(box.value.length, box.value.length);
      }
    }
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

// Download the full data behind the site as a CSV file, made in the
// browser from data.js — no server, no network.
function downloadCsv() {
  const blob = new Blob([allSeriesCsv()], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'china-in-numbers-series-2015-2024.csv';
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

// Every control on every page is handled here, by delegation.
app.addEventListener('change', (event) => {
  const el = event.target.closest('[data-control]');
  if (!el) return;
  const route = currentRoute() || '#/';
  const state = stateFor(route);
  if (el.dataset.control === 'range') state.range = el.value;
  if (el.dataset.control === 'series') state.series = el.value;
  render();
});

app.addEventListener('input', (event) => {
  const el = event.target.closest('input[data-control="query"]');
  if (!el) return;
  const route = currentRoute() || '#/';
  const state = stateFor(route);
  state.query = el.value;
  state.hadFocus = true;
  render();
});

app.addEventListener('click', (event) => {
  const el = event.target.closest('[data-control]');
  if (!el) return;
  const route = currentRoute() || '#/';
  const state = stateFor(route);
  if (el.dataset.control === 'kind') {
    state.kind = el.dataset.kind;
    render();
  }
  if (el.dataset.control === 'sort') {
    const key = el.dataset.key;
    if (state.sortKey === key) {
      state.sortDir = state.sortDir === 'asc' ? 'desc' : 'asc';
    } else {
      state.sortKey = key;
      state.sortDir = key === 'name' ? 'asc' : 'desc';
    }
    render();
  }
  if (el.dataset.control === 'csv') downloadCsv();
  if (el.dataset.control === 'clear-query') {
    state.query = '';
    render();
  }
});

window.addEventListener('hashchange', render);
render();
