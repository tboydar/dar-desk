/* Dar Desk — client-side workbench. No server, no tracking.
   All user data lives in localStorage only. */
'use strict';

/* ================= i18n ================= */
const I18N = {
  zh: {
    'doc.title': 'Dar Desk — AI 諮詢服務工作台',
    'brand.tag': 'AI 諮詢服務工作台',
    'nav.home': '服務', 'nav.quote': '報價器', 'nav.log': '工作紀錄', 'nav.settings': '設定',
    'hero.badge': '接受委託中',
    'hero.title': '把想法變成可跑的東西',
    'hero.sub': '我是 Dar，19+ 年經驗的 Staff Engineer／Tech Lead，專注 AI 應用與軟體架構。英文文字溝通做 demo／PoC；中文語音／視訊聊技術。',
    'hero.cta.quote': '開始試算', 'hero.cta.contact': 'GitHub 聯絡',
    'cred.title': '背景速覽',
    'cred.1': '19+ 年軟體開發經驗',
    'cred.2': 'Staff Engineer／Tech Lead，帶領 5–8 人團隊',
    'cred.3': 'RAG 與語音 AI 產品上線',
    'cred.4': '半導體 AI／ML 平台 SRE',
    'cred.5': '以 CTO 身分為新創節省約 39% GCP 帳單',
    'svc.a.name': '英文 Demo 衝刺', 'svc.a.cta': '試算這個服務',
    'svc.a.desc': '以英文非同步文字溝通。先確認範圍與報價，再交付 demo／PoC；不含部署與維運。',
    'svc.b.name': '中文技術對話', 'svc.b.cta': '試算這個服務',
    'svc.b.desc': '語音或視訊，用中文聊 AI、軟體架構、領導管理、職涯。',
    'svc.c.name': '自由聊', 'svc.c.cta': '試算這個服務',
    'svc.c.desc': '開放式對話，任何主題都歡迎——語音或視訊。',
    'bound.title': '服務邊界',
    'bound.1': '先確認範圍與報價，才開始動工',
    'bound.2': 'Demo 服務為文字溝通，不含語音通話',
    'bound.3': 'Demo 服務不含正式上線與後續維運',
    'bound.4': '價格以美元（US$）計價',
    'q.title': '報價試算',
    'q.sub': '選服務、勾範圍，立刻算出金額並產生提案文字，複製後即可送出。',
    'q.service': '服務類型',
    'q.svc.demo': '英文 Demo 衝刺', 'q.svc.consult': '中文技術對話', 'q.svc.free': '自由聊',
    'q.scope': '範圍項目',
    'q.base.name': '基礎：小而可跑的 demo（含一個核心流程）',
    'q.base.tag': '已含',
    'q.hours': '預計時數', 'q.unit': '小時',
    'q.topics': '主題（可複選）',
    'topic.ai': 'AI／LLM', 'topic.arch': '軟體架構', 'topic.leadership': '領導／帶團隊', 'topic.career': '職涯',
    'q.summary': '金額試算', 'q.total': '預估總額',
    'q.outlang': '提案語言',
    'q.generate': '產生提案文字',
    'q.output': '提案文字（可直接編輯）',
    'q.copy': '複製', 'q.copied': '已複製！', 'q.download': '下載 .md',
    'q.note': '這是預估金額；正式報價以雙方確認的範圍為準。',
    'l.title': '工作紀錄',
    'l.sub': '資料只存在這台瀏覽器（localStorage），不會上傳到任何地方。',
    't.paid': '已收款', 't.pending': '待收款', 't.month': '本月已收款', 't.hours': '累計諮詢時數',
    'chart.title': '近 6 個月已收款',
    'chart.empty': '目前沒有已收款紀錄',
    'form.addTitle': '新增紀錄', 'form.editTitle': '編輯紀錄',
    'f.date': '日期', 'f.client': '客戶標籤', 'f.service': '服務', 'f.hours': '時數',
    'f.amount': '金額', 'f.status': '狀態', 'f.note': '備註', 'f.other': '其他',
    'f.add': '新增', 'f.save': '儲存變更', 'f.cancel': '取消',
    'st.quoted': '報價中', 'st.active': '進行中', 'st.paid': '已收款',
    'fl.month': '月份', 'fl.status': '狀態', 'fl.all': '全部',
    'th.date': '日期', 'th.client': '客戶', 'th.service': '服務', 'th.hours': '時數',
    'th.amount': '金額', 'th.status': '狀態', 'th.note': '備註',
    'act.edit': '編輯', 'act.delete': '刪除',
    'l.empty': '還沒有紀錄，先新增一筆試試。',
    'tip.sessions': '筆',
    'data.title': '資料備份',
    'data.export': '匯出 JSON', 'data.import': '匯入 JSON', 'data.clear': '清除全部紀錄',
    's.title': '設定',
    's.prices': '價格',
    's.demoBase': 'Demo 基本價（US$）', 's.rate': '中文對話每小時（US$）', 's.freeRate': '自由聊每小時（US$）', 's.currency': '幣別標示',
    's.addons': 'Demo 加購項目範本',
    's.addonsHint': '這些項目會出現在報價器的勾選清單，價格與名稱都可以改。',
    's.addon.zh': '中文名稱', 's.addon.en': '英文名稱', 's.addon.price': '價格 US$',
    's.addon.add': '新增項目',
    's.contact': '聯絡連結',
    's.github': 'GitHub 連結', 's.linkedin': 'LinkedIn 連結',
    's.contactHint': '設定後會顯示在首頁，並附在產生的提案文字末尾。',
    's.save': '儲存設定', 's.saved': '已儲存 ✓',
    'footer.privacy': '所有資料只存在你的瀏覽器，沒有伺服器、沒有追蹤。',
    'footer.repo': '原始碼（GitHub）',
    'confirm.deleteRec': '確定要刪除這筆紀錄？',
    'confirm.import': '匯入會覆蓋現有的紀錄與設定，確定繼續？',
    'confirm.clear': '確定要刪除所有工作紀錄？此動作無法復原。',
    'confirm.clear2': '再次確認：真的要刪除所有紀錄嗎？',
    'alert.importBad': '這個檔案不是有效的 Dar Desk 備份（需要 JSON 且含 records 陣列）。',
  },
  en: {
    'doc.title': 'Dar Desk — AI Consulting Workbench',
    'brand.tag': 'AI Consulting Workbench',
    'nav.home': 'Services', 'nav.quote': 'Quote', 'nav.log': 'Sessions', 'nav.settings': 'Settings',
    'hero.badge': 'Open for requests',
    'hero.title': 'Turn ideas into something that runs',
    'hero.sub': "I'm Dar — a Staff Engineer / Tech Lead with 19+ years, focused on AI applications and software architecture. English text-based demos/PoCs; Chinese voice/video tech calls.",
    'hero.cta.quote': 'Estimate a project', 'hero.cta.contact': 'GitHub',
    'cred.title': 'Background',
    'cred.1': '19+ years of software development',
    'cred.2': 'Staff Engineer / Tech Lead leading teams of 5–8',
    'cred.3': 'Shipped RAG and voice AI products',
    'cred.4': 'SRE for a semiconductor AI/ML platform',
    'cred.5': "Cut a startup's GCP bill ~39% as CTO",
    'svc.a.name': 'English demo sprint', 'svc.a.cta': 'Estimate this service',
    'svc.a.desc': 'Async written English. Scope and quote confirmed first, then a demo/PoC — no deployment or maintenance.',
    'svc.b.name': 'Chinese tech conversation', 'svc.b.cta': 'Estimate this service',
    'svc.b.desc': 'Voice or video, in Chinese — AI, architecture, leadership, career.',
    'svc.c.name': 'Free talk', 'svc.c.cta': 'Estimate this service',
    'svc.c.desc': 'Open conversation, any topic — voice or video.',
    'bound.title': 'Scope & boundaries',
    'bound.1': 'Work starts only after scope and quote are confirmed',
    'bound.2': 'Demo service is text-only — no calls',
    'bound.3': 'Demo service excludes production deployment and maintenance',
    'bound.4': 'All prices are quoted in USD',
    'q.title': 'Quote estimator',
    'q.sub': 'Pick a service, check the scope items, get a price and ready-to-send proposal text.',
    'q.service': 'Service type',
    'q.svc.demo': 'English demo sprint', 'q.svc.consult': 'Chinese tech conversation', 'q.svc.free': 'Free talk',
    'q.scope': 'Scope items',
    'q.base.name': 'Base: one small, runnable demo (core flow)',
    'q.base.tag': 'included',
    'q.hours': 'Planned hours', 'q.unit': 'hours',
    'q.topics': 'Topics (pick any)',
    'topic.ai': 'AI / LLM', 'topic.arch': 'Software architecture', 'topic.leadership': 'Leadership', 'topic.career': 'Career',
    'q.summary': 'Price summary', 'q.total': 'Estimated total',
    'q.outlang': 'Proposal language',
    'q.generate': 'Generate proposal text',
    'q.output': 'Proposal text (editable)',
    'q.copy': 'Copy', 'q.copied': 'Copied!', 'q.download': 'Download .md',
    'q.note': 'This is an estimate; the final quote follows the scope both sides confirm.',
    'l.title': 'Session log',
    'l.sub': 'Data lives only in this browser (localStorage). Nothing is uploaded.',
    't.paid': 'Collected', 't.pending': 'Outstanding', 't.month': 'Collected this month', 't.hours': 'Consulting hours',
    'chart.title': 'Collected — last 6 months',
    'chart.empty': 'No collected records yet',
    'form.addTitle': 'Add a record', 'form.editTitle': 'Edit record',
    'f.date': 'Date', 'f.client': 'Client tag', 'f.service': 'Service', 'f.hours': 'Hours',
    'f.amount': 'Amount', 'f.status': 'Status', 'f.note': 'Note', 'f.other': 'Other',
    'f.add': 'Save record', 'f.save': 'Save changes', 'f.cancel': 'Cancel',
    'st.quoted': 'Quoted', 'st.active': 'Active', 'st.paid': 'Paid',
    'fl.month': 'Month', 'fl.status': 'Status', 'fl.all': 'All',
    'th.date': 'Date', 'th.client': 'Client', 'th.service': 'Service', 'th.hours': 'Hours',
    'th.amount': 'Amount', 'th.status': 'Status', 'th.note': 'Note',
    'act.edit': 'Edit', 'act.delete': 'Delete',
    'l.empty': 'No records yet — add one to get started.',
    'tip.sessions': 'sessions',
    'data.title': 'Backup',
    'data.export': 'Export JSON', 'data.import': 'Import JSON', 'data.clear': 'Erase all records',
    's.title': 'Settings',
    's.prices': 'Pricing',
    's.demoBase': 'Demo base price (US$)', 's.rate': 'Chinese call hourly rate (US$)', 's.freeRate': 'Free talk hourly rate (US$)', 's.currency': 'Currency label',
    's.addons': 'Demo add-on templates',
    's.addonsHint': 'These items appear in the quote checklist; names and prices are editable.',
    's.addon.zh': 'Name (zh)', 's.addon.en': 'Name (en)', 's.addon.price': 'Price US$',
    's.addon.add': 'Add item',
    's.contact': 'Contact links',
    's.github': 'GitHub URL', 's.linkedin': 'LinkedIn URL',
    's.contactHint': 'Once set, these show on the home panel and at the end of generated proposals.',
    's.save': 'Save settings', 's.saved': 'Saved ✓',
    'footer.privacy': 'Everything stays in your browser — no server, no tracking.',
    'footer.repo': 'Source (GitHub)',
    'confirm.deleteRec': 'Delete this record?',
    'confirm.import': 'Importing replaces existing records and settings. Continue?',
    'confirm.clear': 'Delete all session records? This cannot be undone.',
    'confirm.clear2': 'Confirm again: really erase all records?',
    'alert.importBad': 'This file is not a valid Dar Desk backup (need JSON with a records array).',
  },
};

/* ================= defaults & storage ================= */
const DEFAULT_CONFIG = {
  demoBase: 6,
  hourlyRate: 66,
  freeRate: 168,
  currency: 'US$',
  github: 'https://github.com/tboydar',
  linkedin: '',
  addons: [
    { zh: '額外頁面／流程（每個）', en: 'Extra page or flow (each)', price: 9 },
    { zh: '串接既有 API（每個）', en: 'Existing API integration (each)', price: 15 },
    { zh: '資料／RAG 小型管線', en: 'Small data / RAG pipeline', price: 25 },
    { zh: '部署到你的環境', en: 'Deploy to your environment', price: 12 },
    { zh: '額外修改一輪', en: 'One extra revision round', price: 6 },
  ],
};

const K = { records: 'dardesk.v1.records', config: 'dardesk.v1.config', lang: 'dardesk.v1.lang', theme: 'dardesk.v1.theme' };

// migrate data saved under the pre-rename muse-desk keys (old keys stay as backup)
(function migrateLegacyKeys() {
  try {
    for (const k of Object.keys(K)) {
      const legacy = k.replace('dardesk.v1.', 'musedesk.v1.');
      if (localStorage.getItem(k) == null && localStorage.getItem(legacy) != null) {
        localStorage.setItem(k, localStorage.getItem(legacy));
      }
    }
  } catch (e) { /* private mode etc. */ }
})();

function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (raw == null) return fallback;
    const v = JSON.parse(raw);
    return v == null ? fallback : v;
  } catch (e) { return fallback; }
}
function saveJSON(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* private mode */ }
}

let config = Object.assign({}, DEFAULT_CONFIG, loadJSON(K.config, {}));
if (!Array.isArray(config.addons) || config.addons.length === 0) config.addons = DEFAULT_CONFIG.addons.slice();
let records = loadJSON(K.records, []);
if (!Array.isArray(records)) records = [];
let lang = loadJSON(K.lang, 'zh') === 'en' ? 'en' : 'zh';
let theme = ['auto', 'light', 'dark'].includes(loadJSON(K.theme, 'auto')) ? loadJSON(K.theme, 'auto') : 'auto';

function t(key) { return (I18N[lang] && I18N[lang][key]) || I18N.zh[key] || key; }
function fmtMoney(n) {
  const v = Number(n) || 0;
  return config.currency + v.toLocaleString('en-US', { maximumFractionDigits: 2 });
}
function fmtCompact(n) {
  const v = Number(n) || 0;
  if (v >= 1e6) return config.currency + (v / 1e6).toFixed(1) + 'M';
  if (v >= 1000) return config.currency + (v / 1000).toFixed(1) + 'K';
  return fmtMoney(v);
}
function todayISO() {
  const d = new Date();
  const p = (x) => String(x).padStart(2, '0');
  return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate());
}
function el(tag, cls, text) {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text != null) n.textContent = text;
  return n;
}
function $(id) { return document.getElementById(id); }

/* ================= i18n / theme apply ================= */
function applyI18n() {
  document.documentElement.lang = lang === 'zh' ? 'zh-Hant' : 'en';
  document.title = t('doc.title');
  document.querySelectorAll('[data-i18n]').forEach((n) => { n.textContent = t(n.getAttribute('data-i18n')); });
  $('btn-lang').textContent = lang === 'zh' ? 'EN' : '中';
  $('q-hours-unit').textContent = t('q.unit');
}

const THEME_ICON = { auto: '◐', light: '☀', dark: '●' };
function applyTheme() {
  document.documentElement.setAttribute('data-theme', theme);
  $('btn-theme').textContent = THEME_ICON[theme];
}

/* ================= tabs ================= */
function switchTab(name) {
  document.querySelectorAll('.tab').forEach((b) => b.classList.toggle('is-active', b.dataset.tab === name));
  document.querySelectorAll('.panel').forEach((p) => p.classList.toggle('is-active', p.id === 'panel-' + name));
  if (name === 'log') renderChart();
}

/* ================= home ================= */
function renderHome() {
  const base = fmtMoney(config.demoBase);
  $('home-demo-price').textContent = lang === 'zh' ? base + ' 起' : 'from ' + base;
  $('home-rate').textContent = fmtMoney(config.hourlyRate) + ' / ' + t('q.unit');
  $('home-free-rate').textContent = fmtMoney(config.freeRate) + ' / ' + t('q.unit');
  const gh = $('hero-link-github');
  if (config.github) gh.href = config.github;
  const li = $('hero-link-linkedin');
  if (config.linkedin) { li.href = config.linkedin; li.classList.remove('is-hidden'); }
  else li.classList.add('is-hidden');
}

/* ================= quote ================= */
let quoteService = 'demo';
let quoteOutlang = 'en';
const selectedAddons = new Set();
const selectedTopics = new Set(['ai']);

function renderQuote() {
  document.querySelectorAll('[data-qsvc]').forEach((b) => {
    b.classList.toggle('is-active', b.dataset.qsvc === quoteService);
  });
  const isDemo = quoteService === 'demo';
  $('q-demo-block').classList.toggle('is-hidden', !isDemo);
  $('q-consult-block').classList.toggle('is-hidden', isDemo);
  $('q-topics-wrap').classList.toggle('is-hidden', quoteService === 'free');
  if (isDemo) { quoteOutlang = $('q-outlang').value === 'zh' ? 'zh' : 'en'; }
  $('q-outlang').value = quoteOutlang;

  const box = $('q-addons');
  box.textContent = '';
  const base = el('label', 'addon-item is-base');
  const baseInput = document.createElement('input');
  baseInput.type = 'checkbox'; baseInput.checked = true; baseInput.disabled = true;
  base.appendChild(baseInput);
  const baseName = el('span', 'addon-name', t('q.base.name'));
  baseName.appendChild(el('span', 'addon-tag', t('q.base.tag')));
  base.appendChild(baseName);
  base.appendChild(el('span', 'addon-price', fmtMoney(config.demoBase)));
  box.appendChild(base);

  config.addons.forEach((a, i) => {
    const row = el('label', 'addon-item');
    const cb = document.createElement('input');
    cb.type = 'checkbox';
    cb.checked = selectedAddons.has(i);
    cb.addEventListener('change', () => {
      if (cb.checked) selectedAddons.add(i); else selectedAddons.delete(i);
      renderQuoteSummary();
    });
    row.appendChild(cb);
    row.appendChild(el('span', 'addon-name', lang === 'zh' ? a.zh || a.en : a.en || a.zh));
    row.appendChild(el('span', 'addon-price', fmtMoney(a.price)));
    box.appendChild(row);
  });

  const topicsBox = $('q-topics');
  topicsBox.textContent = '';
  ['ai', 'arch', 'leadership', 'career'].forEach((key) => {
    const lab = el('label', 'topic-item');
    const cb = document.createElement('input');
    cb.type = 'checkbox';
    cb.checked = selectedTopics.has(key);
    cb.addEventListener('change', () => {
      if (cb.checked) selectedTopics.add(key); else selectedTopics.delete(key);
    });
    lab.appendChild(cb);
    lab.appendChild(el('span', null, t('topic.' + key)));
    topicsBox.appendChild(lab);
  });

  renderQuoteSummary();
}

function quoteTotals() {
  if (quoteService === 'demo') {
    let total = Number(config.demoBase) || 0;
    const lines = [[t('q.base.name'), config.demoBase]];
    config.addons.forEach((a, i) => {
      if (selectedAddons.has(i)) {
        total += Number(a.price) || 0;
        lines.push([lang === 'zh' ? a.zh || a.en : a.en || a.zh, a.price]);
      }
    });
    return { lines, total };
  }
  const hours = Math.max(0, Number($('q-hours').value) || 0);
  const rate = quoteService === 'free' ? config.freeRate : config.hourlyRate;
  const total = Math.round(hours * (Number(rate) || 0));
  return {
    lines: [
      [serviceName(quoteService) + ' × ' + hours + ' ' + t('q.unit'), total],
    ],
    total,
  };
}

function renderQuoteSummary() {
  const { lines, total } = quoteTotals();
  const box = $('q-summary-lines');
  box.textContent = '';
  lines.forEach(([name, val]) => {
    const row = el('div', 'summary-line');
    row.appendChild(el('span', 'sl-name', name));
    row.appendChild(el('span', 'sl-val', fmtMoney(val)));
    box.appendChild(row);
  });
  $('q-total').textContent = fmtMoney(total);
}

function contactLine(l) {
  const parts = [];
  if (config.github) parts.push((l === 'zh' ? 'GitHub：' : 'GitHub: ') + config.github);
  if (config.linkedin) parts.push((l === 'zh' ? 'LinkedIn：' : 'LinkedIn: ') + config.linkedin);
  return parts.join('\n');
}
function topicsText(l) {
  const keys = ['ai', 'arch', 'career', 'chat'].filter((k) => selectedTopics.has(k));
  const names = keys.map((k) => t('topic.' + k));
  return names.length ? names.join(l === 'zh' ? '、' : ', ') : (l === 'zh' ? '自由話題' : 'open topics');
}

function generateProposal() {
  quoteOutlang = $('q-outlang').value;
  const l = quoteOutlang;
  const total = quoteTotals().total;
  let text = '';
  if (quoteService === 'demo' && l === 'en') {
    const items = quoteTotals().lines.map(([n, v]) => '- ' + n + ' — ' + fmtMoney(v)).join('\n');
    text = [
      'Hi! Here is a proposed scope and quote for the demo.',
      '',
      'Scope',
      items,
      '',
      'Estimated total: ' + fmtMoney(total),
      '',
      'How we start',
      '1. You reply and confirm the scope and the quote above.',
      '2. I build the demo and hand over the code or a link.',
      '3. We stay in async text (English) during the build.',
      '',
      'Please note',
      '- This covers the demo only: no production deployment, no ongoing maintenance.',
      '- Prices are in USD. Work starts after scope and price are confirmed.',
      '',
    ];
  } else if (quoteService === 'demo' && l === 'zh') {
    const items = quoteTotals().lines.map(([n, v]) => '- ' + n + '：' + fmtMoney(v)).join('\n');
    text = [
      '你好！以下是這次 Demo 的建議範圍與報價：',
      '',
      '範圍',
      items,
      '',
      '預估總額：' + fmtMoney(total),
      '',
      '進行方式',
      '1. 你回覆確認上面的範圍與報價。',
      '2. 我開始製作，完成後交付程式碼或連結。',
      '3. 製作期間以文字（非同步）更新進度。',
      '',
      '說明',
      '- 本報價僅含 demo 製作，不含正式上線與後續維運。',
      '- 價格以美元計價，確認範圍與金額後才開始動工。',
      '',
    ];
  } else if (quoteService === 'consult' && l === 'en') {
    const hours = Math.max(0, Number($('q-hours').value) || 0);
    text = [
      'Hi! Here is the plan and rate for our conversation.',
      '',
      'Topics: ' + topicsText('en'),
      'Format: voice or video call, online',
      'Planned time: ' + hours + ' ' + t('q.unit'),
      'Rate: ' + fmtMoney(config.hourlyRate) + ' per hour  →  estimated total ' + fmtMoney(total),
      '',
      'How we start',
      '1. Pick a time and confirm the topics.',
      '2. We talk over voice or video; screen sharing is welcome.',
      '3. After the session I send a short summary of key points.',
      '',
      'Please note',
      '- Prices are in USD; the final charge follows the actual time.',
      '- The slot is confirmed once the topics are agreed.',
      '',
    ];
  } else if (quoteService === 'free' && l === 'en') {
    const hours = Math.max(0, Number($('q-hours').value) || 0);
    text = [
      'Hi! Here is the plan for our free-talk session.',
      '',
      'Format: voice or video call, online — any topic you like',
      'Planned time: ' + hours + ' ' + t('q.unit'),
      'Rate: ' + fmtMoney(config.freeRate) + ' per hour  →  estimated total ' + fmtMoney(total),
      '',
      'How we start',
      '1. Pick a time.',
      '2. We talk over voice or video.',
      '3. Nothing to prepare — bring any question or topic.',
      '',
      'Please note',
      '- Prices are in USD; the final charge follows the actual time.',
      '- The slot is confirmed once the time is agreed.',
      '',
    ];
  } else if (quoteService === 'free' && l === 'zh') {
    const hours = Math.max(0, Number($('q-hours').value) || 0);
    text = [
      '你好！以下是我們自由聊的安排與報價：',
      '',
      '主題：開放式對話，任何主題都歡迎',
      '方式：語音或視訊，線上進行',
      '預計時間：' + hours + ' ' + t('q.unit'),
      '費率：' + fmtMoney(config.freeRate) + '／小時　→　預估總額 ' + fmtMoney(total),
      '',
      '進行方式',
      '1. 先約時間。',
      '2. 語音或視訊進行。',
      '3. 不用準備資料，帶著想聊的主題來就好。',
      '',
      '說明',
      '- 價格以美元計價，實際金額依實際時數計。',
      '- 時間確認後即成立。',
      '',
    ];
  } else {
    const hours = Math.max(0, Number($('q-hours').value) || 0);
    text = [
      '你好！以下是我們對談的安排與報價：',
      '',
      '主題：' + topicsText('zh'),
      '方式：語音或視訊，線上進行',
      '預計時間：' + hours + ' ' + t('q.unit'),
      '費率：' + fmtMoney(config.hourlyRate) + '／小時　→　預估總額 ' + fmtMoney(total),
      '',
      '進行方式',
      '1. 先約時間、確認主題。',
      '2. 語音或視訊進行，可共用畫面。',
      '3. 結束後提供重點整理。',
      '',
      '說明',
      '- 價格以美元計價，實際金額依實際時數計。',
      '- 時間與主題確認後即成立。',
      '',
    ];
  }
  const c = contactLine(l);
  if (c) text.push(c, '');
  text.push('— Dar');
  const out = $('q-output');
  out.value = text.join('\n');
  $('q-output-wrap').classList.remove('is-hidden');
}

async function copyProposal() {
  const out = $('q-output');
  let ok = false;
  try {
    await navigator.clipboard.writeText(out.value);
    ok = true;
  } catch (e) {
    out.select();
    try { ok = document.execCommand('copy'); } catch (e2) { ok = false; }
  }
  if (ok) {
    const btn = $('q-copy');
    const old = btn.textContent;
    btn.textContent = t('q.copied');
    setTimeout(() => { btn.textContent = t('q.copy'); }, 1500);
  }
}
function downloadProposal() {
  const blob = new Blob([$('q-output').value], { type: 'text/markdown;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'proposal-' + todayISO().replaceAll('-', '') + '.md';
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 3000);
}

/* ================= log: records ================= */
let editingId = null;

function statusPill(status) {
  const icons = { quoted: '○', active: '◐', paid: '●' };
  return el('span', 'pill pill-' + status, (icons[status] || '○') + ' ' + t('st.' + status));
}
function serviceName(v) {
  return v === 'demo' ? t('q.svc.demo') : v === 'consult' ? t('q.svc.consult') : v === 'free' ? t('q.svc.free') : t('f.other');
}

function populateMonthFilter() {
  const sel = $('fl-month');
  const prev = sel.value;
  const months = [...new Set(records.map((r) => (r.date || '').slice(0, 7)))].filter(Boolean).sort().reverse();
  sel.textContent = '';
  const optAll = document.createElement('option');
  optAll.value = 'all'; optAll.textContent = t('fl.all');
  sel.appendChild(optAll);
  months.forEach((m) => {
    const o = document.createElement('option');
    o.value = m; o.textContent = m;
    sel.appendChild(o);
  });
  if (prev && [...sel.options].some((o) => o.value === prev)) sel.value = prev;
}

function renderRecords() {
  populateMonthFilter();
  const month = $('fl-month').value;
  const status = $('fl-status').value;
  const tbody = $('rec-tbody');
  tbody.textContent = '';
  const list = records
    .filter((r) => (month === 'all' || (r.date || '').slice(0, 7) === month))
    .filter((r) => (status === 'all' || r.status === status))
    .sort((a, b) => (b.date || '').localeCompare(a.date || '') || (b.id || '').localeCompare(a.id || ''));
  $('rec-empty').classList.toggle('is-hidden', list.length > 0);
  list.forEach((r) => {
    const tr = document.createElement('tr');
    const tdDate = el('td', null, r.date || '—');
    const tdClient = el('td', null, r.client || '—');
    const tdSvc = el('td', null, serviceName(r.service));
    const tdHours = el('td', 'num', r.hours ? String(r.hours) : '—');
    const tdAmount = el('td', 'num', fmtMoney(r.amount));
    const tdStatus = el('td');
    tdStatus.appendChild(statusPill(r.status));
    const tdNote = el('td', null, r.note || '—');
    const tdAct = el('td', 'td-actions');
    const btnEdit = el('button', 'mini-btn', t('act.edit'));
    btnEdit.addEventListener('click', () => startEdit(r.id));
    const btnDel = el('button', 'mini-btn is-danger', t('act.delete'));
    btnDel.addEventListener('click', () => deleteRecord(r.id));
    tdAct.appendChild(btnEdit);
    tdAct.appendChild(document.createTextNode(' '));
    tdAct.appendChild(btnDel);
    [tdDate, tdClient, tdSvc, tdHours, tdAmount, tdStatus, tdNote, tdAct].forEach((c) => tr.appendChild(c));
    tbody.appendChild(tr);
  });
}

function renderTiles() {
  let paid = 0, pending = 0, monthPaid = 0, hours = 0;
  const cur = todayISO().slice(0, 7);
  records.forEach((r) => {
    const amt = Number(r.amount) || 0;
    if (r.status === 'paid') {
      paid += amt;
      if ((r.date || '').slice(0, 7) === cur) monthPaid += amt;
    } else if (r.status === 'quoted' || r.status === 'active') {
      pending += amt;
    }
    if (r.service === 'consult' || r.service === 'free') hours += Number(r.hours) || 0;
  });
  $('tile-paid').textContent = fmtCompact(paid);
  $('tile-pending').textContent = fmtCompact(pending);
  $('tile-month').textContent = fmtCompact(monthPaid);
  $('tile-hours').textContent = hours.toLocaleString('en-US', { maximumFractionDigits: 1 }) + ' h';
}

/* ================= log: chart ================= */
function niceCeil(v) {
  const pow = Math.pow(10, Math.floor(Math.log10(Math.max(1, v))));
  for (const s of [1, 2, 5, 10]) { if (s * pow >= v) return s * pow; }
  return 10 * pow;
}

function renderChart() {
  const svg = $('chart');
  const box = $('chart-box');
  const W = box.clientWidth || 600;
  const H = 190;
  svg.setAttribute('width', W);
  svg.setAttribute('height', H);
  const NS = 'http://www.w3.org/2000/svg';
  svg.textContent = '';

  const now = new Date();
  const months = [];
  for (let i = 5; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const key = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0');
    months.push({ key, label: d.toLocaleDateString(lang === 'zh' ? 'zh-TW' : 'en-US', { month: 'short' }), sum: 0, count: 0 });
  }
  records.forEach((r) => {
    if (r.status !== 'paid') return;
    const m = months.find((x) => x.key === (r.date || '').slice(0, 7));
    if (m) { m.sum += Number(r.amount) || 0; m.count += 1; }
  });

  const locale = lang === 'zh' ? 'zh-TW' : 'en-US';
  const tip = $('chart-tip');
  const svgNS = NS;
  const padTop = 26, padBottom = 26, padX = 6;
  const innerW = W - padX * 2;
  const innerH = H - padTop - padBottom;
  const baseY = H - padBottom;
  const slot = innerW / months.length;
  const barW = Math.min(24, Math.max(12, slot * 0.5));
  const maxVal = niceCeil(Math.max(1, ...months.map((m) => m.sum)));

  const base = document.createElementNS(svgNS, 'line');
  base.setAttribute('x1', padX); base.setAttribute('x2', W - padX);
  base.setAttribute('y1', baseY + 0.5); base.setAttribute('y2', baseY + 0.5);
  base.setAttribute('class', 'baseline');
  svg.appendChild(base);

  months.forEach((m, i) => {
    const cx = padX + slot * i + slot / 2;
    const h = (m.sum / maxVal) * innerH;
    const y = baseY - h;
    if (m.sum > 0) {
      const r = Math.min(4, h / 2);
      const path = document.createElementNS(svgNS, 'path');
      path.setAttribute('d',
        'M' + (cx - barW / 2) + ',' + baseY +
        ' L' + (cx - barW / 2) + ',' + (y + r) +
        ' Q' + (cx - barW / 2) + ',' + y + ' ' + (cx - barW / 2 + r) + ',' + y +
        ' L' + (cx + barW / 2 - r) + ',' + y +
        ' Q' + (cx + barW / 2) + ',' + y + ' ' + (cx + barW / 2) + ',' + (y + r) +
        ' L' + (cx + barW / 2) + ',' + baseY + ' Z');
      path.setAttribute('class', 'bar');
      path.setAttribute('tabindex', '0');
      path.setAttribute('role', 'img');
      path.setAttribute('aria-label', m.key + ' ' + fmtMoney(m.sum));
      svg.appendChild(path);

      const cap = document.createElementNS(svgNS, 'text');
      cap.setAttribute('x', cx);
      cap.setAttribute('y', y - 7);
      cap.setAttribute('text-anchor', 'middle');
      cap.setAttribute('class', 'cap-label');
      cap.textContent = fmtCompact(m.sum);
      svg.appendChild(cap);
    }
    const ml = document.createElementNS(svgNS, 'text');
    ml.setAttribute('x', cx);
    ml.setAttribute('y', baseY + 17);
    ml.setAttribute('text-anchor', 'middle');
    ml.setAttribute('class', 'month-label');
    ml.textContent = m.label;
    svg.appendChild(ml);

    // transparent hit target, wider than the mark
    const hit = document.createElementNS(svgNS, 'rect');
    hit.setAttribute('x', padX + slot * i);
    hit.setAttribute('y', padTop - 12);
    hit.setAttribute('width', slot);
    hit.setAttribute('height', innerH + padBottom + 12);
    hit.setAttribute('fill', 'transparent');
    const showTip = (evt) => {
      svg.querySelectorAll('.bar').forEach((b) => b.classList.remove('is-hover'));
      if (m.sum > 0) {
        const barEl = svg.querySelectorAll('.bar')[i] || svg.querySelectorAll('.bar')[Math.max(0, i - 1)];
        if (barEl) barEl.classList.add('is-hover');
      }
      tip.textContent = '';
      tip.appendChild(el('div', 'tip-month', m.key));
      tip.appendChild(el('div', 'tip-val', fmtMoney(m.sum)));
      tip.appendChild(el('div', 'tip-sub', m.count + ' ' + t('tip.sessions')));
      tip.hidden = false;
      const boxRect = box.getBoundingClientRect();
      let x = evt.clientX - boxRect.left + 14;
      let y = evt.clientY - boxRect.top - 10;
      x = Math.min(Math.max(4, x), box.clientWidth - tip.offsetWidth - 6);
      y = Math.min(Math.max(4, y), box.clientHeight - tip.offsetHeight - 4);
      tip.style.left = x + 'px';
      tip.style.top = y + 'px';
    };
    const hideTip = () => {
      tip.hidden = true;
      svg.querySelectorAll('.bar').forEach((b) => b.classList.remove('is-hover'));
    };
    hit.addEventListener('pointermove', showTip);
    hit.addEventListener('pointerleave', hideTip);
    hit.addEventListener('focus', (e) => showTip({ clientX: box.getBoundingClientRect().left + cx, clientY: box.getBoundingClientRect().top + 60 }));
    hit.addEventListener('blur', hideTip);
    svg.appendChild(hit);
  });

  svg.setAttribute('aria-label',
    months.map((m) => m.key + ': ' + fmtMoney(m.sum)).join(', ') || t('chart.empty'));
}

/* ================= log: form ================= */
function resetForm() {
  editingId = null;
  $('rec-form').reset();
  $('f-date').value = todayISO();
  $('f-status').value = 'quoted';
  $('f-amount').value = '';
  $('form-title').textContent = t('form.addTitle');
  $('f-submit').textContent = t('f.add');
  $('f-cancel').classList.add('is-hidden');
}
function startEdit(id) {
  const r = records.find((x) => x.id === id);
  if (!r) return;
  editingId = id;
  $('f-date').value = r.date || todayISO();
  $('f-client').value = r.client || '';
  $('f-service').value = r.service || 'other';
  $('f-hours').value = r.hours || '';
  $('f-amount').value = r.amount != null ? r.amount : '';
  $('f-status').value = r.status || 'quoted';
  $('f-note').value = r.note || '';
  $('form-title').textContent = t('form.editTitle');
  $('f-submit').textContent = t('f.save');
  $('f-cancel').classList.remove('is-hidden');
  $('form-title').scrollIntoView({ block: 'center' });
}
function deleteRecord(id) {
  if (!confirm(t('confirm.deleteRec'))) return;
  records = records.filter((r) => r.id !== id);
  saveJSON(K.records, records);
  if (editingId === id) resetForm();
  renderLog();
}
function autoAmount() {
  const svc = $('f-service').value;
  const hours = Number($('f-hours').value) || 0;
  if ((svc === 'consult' || svc === 'free') && hours > 0) {
    const rate = svc === 'free' ? config.freeRate : config.hourlyRate;
    $('f-amount').value = Math.round(hours * (Number(rate) || 0));
  }
}
function submitRecord(evt) {
  evt.preventDefault();
  const amount = Number($('f-amount').value);
  if (!(amount >= 0)) return;
  const rec = {
    id: editingId || (Date.now() + '-' + Math.random().toString(36).slice(2, 7)),
    date: $('f-date').value || todayISO(),
    client: $('f-client').value.trim(),
    service: $('f-service').value,
    hours: Number($('f-hours').value) || 0,
    amount,
    status: $('f-status').value,
    note: $('f-note').value.trim(),
  };
  if (editingId) {
    const i = records.findIndex((r) => r.id === editingId);
    if (i >= 0) records[i] = rec; else records.push(rec);
  } else {
    records.push(rec);
  }
  saveJSON(K.records, records);
  resetForm();
  renderLog();
}

function renderLog() {
  renderTiles();
  renderRecords();
  renderChart();
}

/* ================= data backup ================= */
function exportData() {
  const blob = new Blob([JSON.stringify({ app: 'dar-desk', exportedAt: new Date().toISOString(), config, records }, null, 2)],
    { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'dar-desk-backup-' + todayISO().replaceAll('-', '') + '.json';
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 3000);
}
function importData(file) {
  const reader = new FileReader();
  reader.onload = () => {
    let data = null;
    try { data = JSON.parse(reader.result); } catch (e) { /* fallthrough */ }
    const recs = Array.isArray(data) ? data : (data && Array.isArray(data.records) ? data.records : null);
    if (!recs) { alert(t('alert.importBad')); return; }
    if (!confirm(t('confirm.import'))) return;
    records = recs.filter((r) => r && typeof r === 'object');
    saveJSON(K.records, records);
    if (data && data.config && typeof data.config === 'object') {
      config = Object.assign({}, DEFAULT_CONFIG, data.config);
      if (!Array.isArray(config.addons) || config.addons.length === 0) config.addons = DEFAULT_CONFIG.addons.slice();
      saveJSON(K.config, config);
    }
    renderAll();
  };
  reader.readAsText(file);
}
function clearData() {
  if (!confirm(t('confirm.clear'))) return;
  if (!confirm(t('confirm.clear2'))) return;
  records = [];
  saveJSON(K.records, records);
  renderLog();
}

/* ================= settings ================= */
function renderSettings() {
  $('s-demo-base').value = config.demoBase;
  $('s-rate').value = config.hourlyRate;
  $('s-free-rate').value = config.freeRate;
  $('s-currency').value = config.currency;
  $('s-github').value = config.github || '';
  $('s-linkedin').value = config.linkedin || '';
  const box = $('s-addons');
  box.textContent = '';
  config.addons.forEach((a, i) => {
    const row = el('div', 'addon-editor-row');
    const inZh = document.createElement('input');
    inZh.className = 'input'; inZh.placeholder = t('s.addon.zh'); inZh.value = a.zh || ''; inZh.maxLength = 40;
    inZh.addEventListener('change', () => { a.zh = inZh.value.trim(); persistConfig(); renderQuote(); });
    const inEn = document.createElement('input');
    inEn.className = 'input'; inEn.placeholder = t('s.addon.en'); inEn.value = a.en || ''; inEn.maxLength = 60;
    inEn.addEventListener('change', () => { a.en = inEn.value.trim(); persistConfig(); renderQuote(); });
    const inPrice = document.createElement('input');
    inPrice.className = 'input'; inPrice.type = 'number'; inPrice.min = '0'; inPrice.step = '1'; inPrice.value = a.price;
    inPrice.addEventListener('change', () => { a.price = Number(inPrice.value) || 0; persistConfig(); renderQuote(); });
    const btnDel = el('button', 'mini-btn is-danger', '✕');
    btnDel.type = 'button';
    btnDel.title = t('act.delete');
    btnDel.addEventListener('click', () => {
      config.addons.splice(i, 1);
      selectedAddons.clear();
      persistConfig(); renderSettings(); renderQuote();
    });
    row.appendChild(inZh); row.appendChild(inEn); row.appendChild(inPrice); row.appendChild(btnDel);
    box.appendChild(row);
  });
}
function persistConfig() {
  saveJSON(K.config, config);
  renderHome();
}
function saveSettings() {
  config.demoBase = Number($('s-demo-base').value) || 0;
  config.hourlyRate = Number($('s-rate').value) || 0;
  config.freeRate = Number($('s-free-rate').value) || 0;
  config.currency = ($('s-currency').value.trim() || 'US$').slice(0, 6);
  config.github = $('s-github').value.trim();
  config.linkedin = $('s-linkedin').value.trim();
  persistConfig();
  renderQuote();
  const flash = $('s-saved');
  flash.classList.remove('is-hidden');
  setTimeout(() => flash.classList.add('is-hidden'), 1500);
}

/* ================= render all & init ================= */
function renderAll() {
  renderHome();
  renderQuote();
  renderSettings();
  renderLog();
}

function init() {
  applyTheme();
  applyI18n();

  // tabs
  document.querySelectorAll('.tab').forEach((b) => b.addEventListener('click', () => switchTab(b.dataset.tab)));
  document.querySelectorAll('[data-nav]').forEach((b) => b.addEventListener('click', (e) => {
    e.preventDefault();
    const target = b.dataset.nav;
    if (target === 'quote' && b.dataset.svc) setQuoteService(b.dataset.svc);
    switchTab(target);
  }));

  // top controls
  $('btn-lang').addEventListener('click', () => {
    lang = lang === 'zh' ? 'en' : 'zh';
    saveJSON(K.lang, lang);
    applyI18n();
    renderAll();
  });
  $('btn-theme').addEventListener('click', () => {
    theme = theme === 'auto' ? 'light' : theme === 'light' ? 'dark' : 'auto';
    saveJSON(K.theme, theme);
    applyTheme();
    if ($('panel-log').classList.contains('is-active')) renderChart();
  });

  // quote
  function setQuoteService(svc) {
    quoteService = svc === 'consult' || svc === 'free' ? svc : 'demo';
    quoteOutlang = quoteService === 'demo' ? 'en' : 'zh';
    $('q-outlang').value = quoteOutlang;
    renderQuote();
  }
  document.querySelectorAll('[data-qsvc]').forEach((b) => b.addEventListener('click', () => setQuoteService(b.dataset.qsvc)));
  $('q-outlang').addEventListener('change', () => { quoteOutlang = $('q-outlang').value; });
  $('q-hours').addEventListener('input', renderQuoteSummary);
  $('q-generate').addEventListener('click', generateProposal);
  $('q-copy').addEventListener('click', copyProposal);
  $('q-download').addEventListener('click', downloadProposal);

  // log form
  $('rec-form').addEventListener('submit', submitRecord);
  $('f-cancel').addEventListener('click', resetForm);
  $('f-service').addEventListener('change', autoAmount);
  $('f-hours').addEventListener('input', autoAmount);
  $('fl-month').addEventListener('change', renderRecords);
  $('fl-status').addEventListener('change', renderRecords);

  // backup
  $('data-export').addEventListener('click', exportData);
  $('data-import').addEventListener('click', () => $('data-file').click());
  $('data-file').addEventListener('change', (e) => {
    if (e.target.files && e.target.files[0]) importData(e.target.files[0]);
    e.target.value = '';
  });
  $('data-clear').addEventListener('click', clearData);

  // settings
  $('s-addon-add').addEventListener('click', () => {
    config.addons.push({ zh: '', en: '', price: 0 });
    persistConfig(); renderSettings(); renderQuote();
  });
  $('s-save').addEventListener('click', saveSettings);

  // chart resize
  let rz = null;
  window.addEventListener('resize', () => {
    clearTimeout(rz);
    rz = setTimeout(() => { if ($('panel-log').classList.contains('is-active')) renderChart(); }, 150);
  });

  resetForm();
  renderAll();
}

document.addEventListener('DOMContentLoaded', init);
