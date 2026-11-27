// China in Numbers — the figures behind the site.
//
// Every series below is a published figure from the National Bureau of
// Statistics of China (NBS), taken from its annual Statistical Communiqué
// on National Economic and Social Development and its annual statistical
// yearbooks. Values are as published, in the units each series names;
// where the NBS revised a past year, the latest published value is used.
// Each page of the site names the source and year of the figures it shows.
//
// The site shows China because it is the country whose statistics the
// maker knows well enough to quote with sources; the design, text and
// charts are original work, not a copy of any official site.

export const META = {
  country: 'China',
  siteName: 'China in Numbers',
  latestYear: 2024,
  years: [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024],
  sourceShort: 'National Bureau of Statistics of China',
  sourceLine:
    'Source: National Bureau of Statistics of China, Statistical Communiqué on National Economic and Social Development, 2015–2024.',
  methodsLine:
    'Figures are as published by the NBS. GDP is in current prices unless a growth rate is given; growth rates are at constant prices. Population is the year-end resident population. Shares may not sum to 100% because of rounding.',
};

// Headline indicators for the dashboard. Each card shows the latest value,
// the change on a year earlier, the unit and the year it belongs to.
export const HEADLINES = [
  {
    id: 'gdp',
    label: 'Gross domestic product',
    value: 134.91,
    unit: 'trillion yuan',
    display: '¥134.91 trillion',
    change: '+5.0%',
    changeNote: 'real growth on 2023',
    year: 2024,
    route: '#/economy',
  },
  {
    id: 'population',
    label: 'Population (year-end)',
    value: 1408.28,
    unit: 'million people',
    display: '1,408.28 million',
    change: '−1.39 million',
    changeNote: 'on end-2023',
    year: 2024,
    route: '#/population',
  },
  {
    id: 'income',
    label: 'Disposable income per capita',
    value: 41314,
    unit: 'yuan',
    display: '¥41,314',
    change: '+5.3%',
    changeNote: 'nominal growth on 2023',
    year: 2024,
    route: '#/employment',
  },
  {
    id: 'cpi',
    label: 'Consumer prices (CPI)',
    value: 0.2,
    unit: 'percent change',
    display: '+0.2%',
    change: 'same as 2023',
    changeNote: 'annual average',
    year: 2024,
    route: '#/prices',
  },
  {
    id: 'unemployment',
    label: 'Urban surveyed unemployment',
    value: 5.1,
    unit: 'percent, annual average',
    display: '5.1%',
    change: '−0.1 points',
    changeNote: 'on the 2023 average',
    year: 2024,
    route: '#/employment',
  },
  {
    id: 'trade',
    label: 'Trade in goods (total)',
    value: 43.85,
    unit: 'trillion yuan',
    display: '¥43.85 trillion',
    change: '+5.0%',
    changeNote: 'on 2023',
    year: 2024,
    route: '#/trade',
  },
];

// Yearly series. Each series carries its own source note so a page can
// cite exactly what it shows. Values are in the unit named.
export const SERIES = {
  gdp: {
    title: 'Gross domestic product',
    unit: 'trillion yuan, current prices',
    source: 'NBS, Statistical Communiqué 2015–2024.',
    values: [68.91, 74.64, 83.2, 91.93, 98.65, 101.36, 114.37, 120.47, 126.06, 134.91],
  },
  gdpGrowth: {
    title: 'GDP growth',
    unit: 'percent, constant prices',
    source: 'NBS, Statistical Communiqué 2015–2024.',
    values: [6.9, 6.7, 6.9, 6.6, 6.0, 2.2, 8.6, 3.0, 5.2, 5.0],
  },
  population: {
    title: 'Year-end population',
    unit: 'million people',
    source: 'NBS, Statistical Communiqué 2015–2024.',
    values: [1374.62, 1382.71, 1390.08, 1395.38, 1400.05, 1411.78, 1412.6, 1411.75, 1409.67, 1408.28],
  },
  births: {
    title: 'Births',
    unit: 'million',
    source: 'NBS, Statistical Communiqué 2015–2024.',
    values: [16.55, 17.86, 17.23, 15.23, 14.65, 12.0, 10.62, 9.56, 9.02, 9.54],
  },
  deaths: {
    title: 'Deaths',
    unit: 'million',
    source: 'NBS, Statistical Communiqué 2015–2024.',
    values: [9.75, 9.77, 9.86, 9.93, 9.98, 9.97, 10.14, 10.41, 11.1, 10.93],
  },
  urbanShare: {
    title: 'Urban share of population',
    unit: 'percent',
    source: 'NBS, Statistical Communiqué 2015–2024.',
    values: [56.1, 57.4, 58.5, 59.6, 60.6, 63.9, 64.7, 65.2, 66.2, 67.0],
  },
  cpi: {
    title: 'Consumer price index',
    unit: 'percent change on a year earlier',
    source: 'NBS, Statistical Communiqué 2015–2024.',
    values: [1.4, 2.0, 1.6, 2.1, 2.9, 2.5, 0.9, 2.0, 0.2, 0.2],
  },
  ppi: {
    title: 'Producer price index',
    unit: 'percent change on a year earlier',
    source: 'NBS, Statistical Communiqué 2015–2024.',
    values: [-5.2, -1.4, 6.3, 3.5, -0.3, -1.8, 8.1, 4.1, -3.0, -2.2],
  },
  unemployment: {
    title: 'Urban surveyed unemployment rate',
    unit: 'percent, annual average',
    source: 'NBS, Statistical Communiqué 2018–2024. The surveyed rate was first published for 2018.',
    values: [null, null, null, 4.9, 5.2, 5.6, 5.1, 5.6, 5.2, 5.1],
  },
  income: {
    title: 'Disposable income per capita',
    unit: 'yuan',
    source: 'NBS, Statistical Communiqué 2015–2024.',
    values: [21966, 23821, 25974, 28228, 30733, 32189, 35128, 36883, 39218, 41314],
  },
  retail: {
    title: 'Retail sales of consumer goods',
    unit: 'trillion yuan',
    source: 'NBS, Statistical Communiqué 2015–2024.',
    values: [30.09, 33.23, 36.63, 38.1, 41.16, 39.2, 44.08, 43.95, 47.15, 48.79],
  },
  tradeTotal: {
    title: 'Total trade in goods',
    unit: 'trillion yuan',
    source: 'NBS and General Administration of Customs, Statistical Communiqué 2015–2024.',
    values: [24.59, 24.33, 27.79, 30.51, 31.54, 32.16, 39.1, 42.07, 41.76, 43.85],
  },
  exports: {
    title: 'Exports of goods',
    unit: 'trillion yuan',
    source: 'NBS and General Administration of Customs, Statistical Communiqué 2015–2024.',
    values: [14.14, 13.84, 15.33, 16.42, 17.23, 17.93, 21.73, 23.97, 23.77, 25.45],
  },
  imports: {
    title: 'Imports of goods',
    unit: 'trillion yuan',
    source: 'NBS and General Administration of Customs, Statistical Communiqué 2015–2024.',
    values: [10.45, 10.49, 12.46, 14.09, 14.31, 14.22, 17.37, 18.1, 17.99, 18.39],
  },
  grain: {
    title: 'Grain output',
    unit: 'million tonnes',
    source: 'NBS, Statistical Communiqué 2015–2024.',
    values: [621.44, 616.24, 617.91, 657.89, 663.84, 669.49, 682.85, 686.53, 695.41, 706.5],
  },
};

// The shape of the economy in the latest year: value added by sector.
export const SECTORS_2024 = [
  { name: 'Primary industry (farming, forestry, fishing, mining of raw materials)', short: 'Primary', value: 9141.4, share: 6.8, growth: 3.5 },
  { name: 'Secondary industry (manufacturing, construction, utilities)', short: 'Secondary', value: 49208.7, share: 36.5, growth: 5.3 },
  { name: 'Tertiary industry (services)', short: 'Services', value: 76558.3, share: 56.7, growth: 5.0 },
];

// Age structure at the end of 2024. The three groups add to the whole
// population; shares are rounded, so they add to 99.9%.
export const AGE_2024 = [
  { group: 'Aged 0–15', people: 239.99, share: 17.0 },
  { group: 'Aged 16–59', people: 857.98, share: 60.9 },
  { group: 'Aged 60 and over', people: 310.31, share: 22.0 },
];

// The ten largest provincial economies in 2024, GDP in billion yuan.
export const REGIONS_2024 = [
  { name: 'Guangdong', gdp: 14163.3, growth: 3.5, population: 127.8 },
  { name: 'Jiangsu', gdp: 13700.8, growth: 5.8, population: 85.18 },
  { name: 'Shandong', gdp: 9856.6, growth: 5.7, population: 101.35 },
  { name: 'Zhejiang', gdp: 9013.1, growth: 5.5, population: 66.27 },
  { name: 'Sichuan', gdp: 6465.0, growth: 5.7, population: 83.74 },
  { name: 'Henan', gdp: 6359.0, growth: 5.1, population: 98.15 },
  { name: 'Hubei', gdp: 6001.2, growth: 5.8, population: 58.34 },
  { name: 'Fujian', gdp: 5776.1, growth: 5.5, population: 41.93 },
  { name: 'Shanghai', gdp: 5392.6, growth: 5.0, population: 24.8 },
  { name: 'Hunan', gdp: 5323.1, growth: 4.8, population: 65.68 },
];

// Other 2024 facts the pages quote, each with its own source note.
export const FACTS_2024 = {
  gdpPerCapita: { value: 95749, unit: 'yuan', note: 'GDP per capita, 2024. NBS Statistical Communiqué 2024.' },
  research: { value: 3613.0, unit: 'billion yuan', share: 2.68, growth: 8.3, note: 'R&D expenditure, 2.68% of GDP, +8.3% on 2023. NBS Statistical Communiqué 2024.' },
  newEnergyVehicles: { value: 12.89, unit: 'million produced', growth: 34.4, note: 'New energy vehicle output, +34.4% on 2023. NBS Statistical Communiqué 2024.' },
  urbanIncome: { value: 54188, unit: 'yuan', note: 'Disposable income per capita, urban residents, 2024. NBS.' },
  ruralIncome: { value: 23119, unit: 'yuan', note: 'Disposable income per capita, rural residents, 2024. NBS.' },
  tradeSurplus: { value: 7.06, unit: 'trillion yuan', note: 'Goods trade surplus (exports minus imports), 2024. General Administration of Customs.' },
  lifeExpectancy: { value: 78.6, unit: 'years', year: 2023, note: 'Life expectancy at birth, 2023. National Health Commission.' },
};

// What was published, and when the next release is due. The communiqué
// comes out each February; the yearbook follows in the autumn.
export const RELEASES = [
  { date: '28 Feb 2025', what: 'Statistical Communiqué on National Economic and Social Development 2024', status: 'Published' },
  { date: '17 Jan 2025', what: 'Annual GDP and population figures for 2024', status: 'Published' },
  { date: 'Feb 2026', what: 'Statistical Communiqué 2025', status: 'Due' },
  { date: 'Autumn 2026', what: 'China Statistical Yearbook 2026', status: 'Due' },
];

// Look a value up by year, for tables and the CSV download.
export function valueAt(seriesKey, year) {
  const series = SERIES[seriesKey];
  const i = META.years.indexOf(year);
  if (!series || i < 0) return null;
  return series.values[i];
}

// Build the CSV the site lets visitors download: every series, every year.
export function allSeriesCsv() {
  const lines = ['indicator,year,value,unit,source'];
  for (const [key, s] of Object.entries(SERIES)) {
    META.years.forEach((year, i) => {
      const v = s.values[i];
      if (v === null || v === undefined) return;
      lines.push(`"${s.title}",${year},${v},"${s.unit}","${s.source}"`);
    });
  }
  return lines.join('\n');
}
