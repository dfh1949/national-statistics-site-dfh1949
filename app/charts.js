// China in Numbers — charts.
//
// Every chart on the site is a plain inline SVG built here from the data
// in data.js: no chart library, no network, nothing to download. A chart
// takes a series (years and values), a size and a kind, and returns SVG
// markup the page drops into place. Bars and lines share the same axes so
// switching between them never changes the numbers.

// Format a number the way the axis labels want it: at most one decimal,
// thousands separated, no trailing ".0".
export function fmt(value, decimals = 1) {
  if (value === null || value === undefined) return '—';
  const n = Number(value);
  return n.toLocaleString('en-US', {
    minimumFractionDigits: 0,
    maximumFractionDigits: decimals,
  });
}

function niceCeil(max) {
  // Round the top of an axis up to a tidy number.
  if (max <= 0) return 1;
  const power = 10 ** Math.floor(Math.log10(max));
  const scaled = max / power;
  const step = scaled <= 1 ? 1 : scaled <= 2 ? 2 : scaled <= 2.5 ? 2.5 : scaled <= 5 ? 5 : 10;
  return step * power;
}

function niceFloor(min) {
  if (min >= 0) return 0;
  const power = 10 ** Math.floor(Math.log10(Math.abs(min)));
  const scaled = Math.abs(min) / power;
  const step = scaled <= 1 ? 1 : scaled <= 2 ? 2 : scaled <= 2.5 ? 2.5 : scaled <= 5 ? 5 : 10;
  return -step * power;
}

// Draw one series. `kind` is "line" or "bars". `years` and `values` are
// parallel arrays; a null value leaves a gap in a line and no bar.
export function seriesChart({ years, values, kind = 'line', width = 760, height = 300, color = '#b3402a', label = '' }) {
  const padL = 58;
  const padR = 14;
  const padT = 14;
  const padB = 30;
  const innerW = width - padL - padR;
  const innerH = height - padT - padB;
  const present = values.filter((v) => v !== null && v !== undefined);
  const top = niceCeil(Math.max(...present));
  const bottom = niceFloor(Math.min(...present, 0));
  const span = top - bottom || 1;
  const x = (i) => padL + (i / (years.length - 1)) * innerW;
  const y = (v) => padT + (1 - (v - bottom) / span) * innerH;

  // Four gridlines, labelled, with the zero line drawn heavier.
  const ticks = 4;
  let grid = '';
  for (let t = 0; t <= ticks; t++) {
    const v = bottom + ((top - bottom) * t) / ticks;
    const gy = y(v);
    const heavy = Math.abs(v) < span * 0.001;
    grid += `<line x1="${padL}" y1="${gy}" x2="${width - padR}" y2="${gy}" stroke="${heavy ? '#8a94a6' : '#e3e6eb'}" stroke-width="${heavy ? 1.4 : 1}"/>`;
    grid += `<text x="${padL - 8}" y="${gy + 4}" text-anchor="end" font-size="11" fill="#5b6472">${fmt(v)}</text>`;
  }

  let marks = '';
  if (kind === 'bars') {
    const slot = innerW / years.length;
    const barW = Math.min(34, slot * 0.62);
    values.forEach((v, i) => {
      if (v === null || v === undefined) return;
      const bx = x(i) - barW / 2;
      const by = Math.min(y(v), y(0));
      const bh = Math.abs(y(v) - y(0));
      marks += `<rect x="${bx.toFixed(1)}" y="${by.toFixed(1)}" width="${barW.toFixed(1)}" height="${Math.max(bh, 1).toFixed(1)}" rx="2" fill="${color}"><title>${years[i]}: ${fmt(v)}</title></rect>`;
    });
  } else {
    let path = '';
    let started = false;
    values.forEach((v, i) => {
      if (v === null || v === undefined) {
        started = false;
        return;
      }
      path += `${started ? 'L' : 'M'}${x(i).toFixed(1)},${y(v).toFixed(1)} `;
      started = true;
    });
    // A soft fill under the line, fading to nothing at the bottom.
    const first = values.findIndex((v) => v !== null && v !== undefined);
    const last = values.length - 1 - [...values].reverse().findIndex((v) => v !== null && v !== undefined);
    const area = `${path}L${x(last).toFixed(1)},${y(bottom).toFixed(1)} L${x(first).toFixed(1)},${y(bottom).toFixed(1)} Z`;
    marks += `<path d="${area}" fill="${color}" opacity="0.10"/>`;
    marks += `<path d="${path}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>`;
    values.forEach((v, i) => {
      if (v === null || v === undefined) return;
      marks += `<circle cx="${x(i).toFixed(1)}" cy="${y(v).toFixed(1)}" r="3.4" fill="#fff" stroke="${color}" stroke-width="2"><title>${years[i]}: ${fmt(v)}</title></circle>`;
    });
  }

  // Year labels: every year on a wide chart, every other year when narrow.
  const step = width < 560 ? 2 : 1;
  let labels = '';
  years.forEach((yr, i) => {
    if (i % step !== 0 && i !== years.length - 1) return;
    labels += `<text x="${x(i).toFixed(1)}" y="${height - 8}" text-anchor="middle" font-size="11" fill="#5b6472">${yr}</text>`;
  });

  return `<svg viewBox="0 0 ${width} ${height}" width="100%" role="img" aria-label="${label || 'Chart'}">${grid}${marks}${labels}</svg>`;
}

// A horizontal bar for one value against a maximum: used for the sector
// shares, the age structure and the provincial ranking.
export function hbar({ label, value, max, display, color = '#b3402a' }) {
  const pct = Math.max(0, Math.min(100, (value / max) * 100));
  return `<div class="hbar-row"><span class="hbar-label">${label}</span><span class="hbar-track"><span class="hbar-fill" style="width:${pct.toFixed(1)}%;background:${color}"></span></span><span class="hbar-value">${display}</span></div>`;
}

// A tiny sparkline for the dashboard cards: a line with no axes.
export function sparkline(values, color = '#b3402a') {
  const w = 120;
  const h = 36;
  const present = values.filter((v) => v !== null && v !== undefined);
  const top = Math.max(...present);
  const bottom = Math.min(...present);
  const span = top - bottom || 1;
  const pts = values
    .map((v, i) => {
      if (v === null || v === undefined) return null;
      const px = (i / (values.length - 1)) * w;
      const py = 3 + (1 - (v - bottom) / span) * (h - 6);
      return `${px.toFixed(1)},${py.toFixed(1)}`;
    })
    .filter(Boolean)
    .join(' ');
  return `<svg viewBox="0 0 ${w} ${h}" width="120" height="36" aria-hidden="true"><polyline points="${pts}" fill="none" stroke="${color}" stroke-width="2" stroke-linejoin="round"/></svg>`;
}
