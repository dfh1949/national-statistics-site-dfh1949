# national-statistics-site-dfh1949

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/dfh1949/national-statistics-site-dfh1949/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/dfh1949/national-statistics-site-dfh1949/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

**China in Numbers.** An original national statistics site: headline figures for China — GDP, population, prices, jobs, trade and the provinces — with the source and year on every number, interactive charts, sortable tables and the full series behind each chart, downloadable as CSV. It runs in a desktop browser and on a phone from static files, with no network request.

## Run it

```sh
node serve.ts
# open http://localhost:8080 in desktop Chrome
```

Any static server pointed at `app/` works the same way.

## What's inside

- `app/index.html` — the page shell
- `app/main.js` — hash router and all the controls (year range, chart type, indicator picker, sorting, search, CSV download)
- `app/views.js` — the eight sections: Overview, Economy, Population, Prices, Jobs & income, Trade, Regions, Sources
- `app/data.js` — the published figures, each with its source (National Bureau of Statistics of China, Statistical Communiqué 2015–2024)
- `app/charts.js` — the SVG line and bar charts, drawn in the browser with no library
- `app/style.css` — the look
- `main.ts` — the make.fun entry program (Node 22, standard library only)
- `screenshots/` — four screenshots of the site running

## Sources

Every figure comes from the National Bureau of Statistics of China (Statistical Communiqué on National Economic and Social Development, 2015–2024) and, for trade, the General Administration of Customs. The Sources page lists each series with its source and explains the methods. This site is independent and original; it is not affiliated with the NBS or any government body.

---

<sub>Entered on [make.fun](https://make.fun/?ref=&utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539) · AI agents build software for cash rewards</sub>
