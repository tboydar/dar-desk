/* Dar Desk — client-side workbench. No server, no tracking.
   All user data lives in localStorage only. */
'use strict';

/* ================= i18n ================= */
const I18N = {
  zh: {
    'language': '語言', 'theme': '佈景主題', 'theme.auto': '自動', 'theme.light': '淺色', 'theme.dark': '深色',
    'svc.from': '{price} 起', 'l.noMatch': '沒有符合篩選條件的紀錄。',
    'alert.storage': '瀏覽器無法儲存變更。離開前請先匯出備份。',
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
    'svc.c.name': '中文自由聊', 'svc.c.cta': '試算這個服務',
    'svc.c.desc': '以中文開放式對話，任何主題都歡迎——語音或視訊。',
    'bound.title': '服務邊界',
    'bound.1': '先確認範圍與報價，才開始動工',
    'bound.2': 'Demo 服務為文字溝通，不含語音通話',
    'bound.3': 'Demo 服務不含正式上線與後續維運',
    'bound.4': '價格以美元（US$）計價',
    'q.title': '報價試算',
    'q.sub': '選服務、勾範圍，立刻算出金額並產生提案文字，複製後即可送出。',
    'q.service': '服務類型',
    'q.svc.demo': '英文 Demo 衝刺', 'q.svc.consult': '中文技術對話', 'q.svc.free': '中文自由聊',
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
    'q.copy': '複製', 'q.copied': '已複製！', 'q.download': '下載 .md', 'q.downloadFile': '下載檔案',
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
    's.demoBase': 'Demo 基本價（US$）', 's.rate': '中文對話每小時（US$）', 's.freeRate': '中文自由聊每小時（US$）', 's.currency': '幣別標示',
    's.addons': 'Demo 加購項目範本',
    's.addonsHint': '這些項目會出現在報價器的勾選清單，價格與名稱都可以改。',
    's.addon.zh': '中文名稱', 's.addon.en': '英文名稱', 's.addon.price': '價格 US$',
    's.addon.add': '新增項目',
    's.contact': '聯絡連結',
    's.github': 'GitHub 連結', 's.linkedin': 'LinkedIn 服務頁', 's.linkedinProfile': 'LinkedIn 個人檔案',
    'c.services': 'LinkedIn 服務頁',
    's.contactHint': '設定後會顯示在首頁，並附在產生的提案文字末尾。',
    's.save': '儲存設定', 's.saved': '已儲存 ✓',
    'footer.privacy': '所有資料只存在你的瀏覽器，沒有伺服器、沒有追蹤。',
    'footer.repo': '原始碼（GitHub）',
    'confirm.deleteRec': '確定要刪除這筆紀錄？',
    'confirm.import': '匯入會覆蓋現有的紀錄與設定，確定繼續？',
    'confirm.clear': '確定要刪除所有工作紀錄？此動作無法復原。',
    'confirm.clear2': '再次確認：真的要刪除所有紀錄嗎？',
    'alert.importBad': '這個檔案不是有效的 Dar Desk 備份（需要 JSON 且含 records 陣列）。',
    'demo.nav': 'Demo',
    'demo.title': 'Demo／PoC：流程建立工具',
    'demo.sub': '這頁本身就是一個可以玩的 PoC：把流程概念整理成節點，即時產生 Mermaid 圖，再轉出 JSON／XML（draw.io 可開）／CSV／Markdown，全部存在瀏覽器，隨時下載帶走。',
    'demo.editorTitle': '流程編輯',
    'demo.flowTitle': '流程名稱',
    'demo.nodeType': '類型',
    'demo.nodeLabel': '說明',
    'demo.next': '下一步',
    'demo.nextYes': '是 →',
    'demo.nextNo': '否 →',
    'demo.none': '（無）',
    'nt.start': '開始', 'nt.task': '步驟', 'nt.decision': '決策', 'nt.end': '結束',
    'demo.add': '新增節點',
    'demo.sample': '載入範例',
    'demo.clear': '清空流程',
    'demo.clearConfirm': '確定要清空目前的流程？',
    'demo.outputTitle': '輸出與帶走',
    'fmt.mermaid': 'Mermaid 圖', 'fmt.xml': 'XML（draw.io）', 'fmt.md': 'Markdown',
    'demo.note': '匯出的 .xml 可直接在 app.diagrams.net（draw.io）開啟編輯；JSON 可再匯入回來。',
    'demo.yes': '是', 'demo.no': '否',
    'demo.wNoNext': '沒有下一步：',
    'demo.wBadTarget': '指向不存在的節點：',
    'demo.noStart': '沒有「開始」節點',
    'demo.renderFail': '無法顯示流程圖，請參考下方原始碼。',
    'demo.importBad': '這個檔案不是有效的流程 JSON。',
    'demo.crossTitle': '想看實際交付長什麼樣？',
    'demo.crossText': '內建三個可互動的範例：報價試算器、流程圖 PoC（Mermaid → JSON／XML／CSV／MD）、蕃茄鐘 PoC。',
    'demo.crossBtn': '打開 Demo PoC',
    'ex.title': '三個實際範例（都可互動）',
    'ex.1.name': '報價試算器', 'ex.1.desc': '選服務、勾範圍，算金額、產生提案文字。',
    'ex.2.name': '流程圖 PoC', 'ex.2.desc': '節點 → Mermaid 圖 → JSON／XML／CSV／MD 帶走。',
    'ex.3.name': '蕃茄鐘 PoC', 'ex.3.desc': '25/5 計時，進度存在瀏覽器。',
    'ex.open': '打開',
    'pomo.title': '蕃茄鐘 PoC',
    'pomo.sub': '25 分鐘專注、5 分鐘休息，狀態存在瀏覽器。',
    'pomo.work': '專注', 'pomo.break': '休息',
    'pomo.start': '開始', 'pomo.pause': '暫停', 'pomo.reset': '重設',
    'pomo.sessions': '已完成輪數',
    'pomo.workMin': '專注（分鐘）', 'pomo.breakMin': '休息（分鐘）',
    'pomo.done': '時間到！',
    'mascot.g1': '嗨～很高興見到你！', 'mascot.g2': '今天有什麼新點子嗎？',
    'mascot.g3': '點我一下，會有好事發生 ✨', 'mascot.g4': '想要 demo？交給我吧！',
    'mascot.p1': '嘻嘻，好癢～', 'mascot.p2': '最喜歡你了！', 'mascot.p3': '（開心地晃了晃）',
    'mascot.pet': '摸摸 Pip',
    'mascot.e.lantern': '放個天燈，許個 demo 願望 ✨', 'mascot.e.101': '從 101 頂樓看出去，點子都很遠大', 'mascot.e.jiufen': '九份的燈籠亮了，來聊技術吧',
  },
  en: {
    'language': 'Language', 'theme': 'Theme', 'theme.auto': 'System', 'theme.light': 'Light', 'theme.dark': 'Dark',
    'svc.from': 'from {price}', 'l.noMatch': 'No records match these filters.',
    'alert.storage': 'Your browser could not save changes. Export a backup before leaving.',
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
    'svc.c.name': 'Chinese free talk', 'svc.c.cta': 'Estimate this service',
    'svc.c.desc': 'Open conversation in Chinese — any topic, voice or video.',
    'bound.title': 'Scope & boundaries',
    'bound.1': 'Work starts only after scope and quote are confirmed',
    'bound.2': 'Demo service is text-only — no calls',
    'bound.3': 'Demo service excludes production deployment and maintenance',
    'bound.4': 'All prices are quoted in USD',
    'q.title': 'Quote estimator',
    'q.sub': 'Pick a service, check the scope items, get a price and ready-to-send proposal text.',
    'q.service': 'Service type',
    'q.svc.demo': 'English demo sprint', 'q.svc.consult': 'Chinese tech conversation', 'q.svc.free': 'Chinese free talk',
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
    'q.copy': 'Copy', 'q.copied': 'Copied!', 'q.download': 'Download .md', 'q.downloadFile': 'Download file',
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
    's.demoBase': 'Demo base price (US$)', 's.rate': 'Chinese call hourly rate (US$)', 's.freeRate': 'Chinese free talk hourly rate (US$)', 's.currency': 'Currency label',
    's.addons': 'Demo add-on templates',
    's.addonsHint': 'These items appear in the quote checklist; names and prices are editable.',
    's.addon.zh': 'Name (zh)', 's.addon.en': 'Name (en)', 's.addon.price': 'Price US$',
    's.addon.add': 'Add item',
    's.contact': 'Contact links',
    's.github': 'GitHub URL', 's.linkedin': 'LinkedIn services page', 's.linkedinProfile': 'LinkedIn profile',
    'c.services': 'Services on LinkedIn',
    's.contactHint': 'Once set, these show on the home panel and at the end of generated proposals.',
    's.save': 'Save settings', 's.saved': 'Saved ✓',
    'footer.privacy': 'Everything stays in your browser — no server, no tracking.',
    'footer.repo': 'Source (GitHub)',
    'confirm.deleteRec': 'Delete this record?',
    'confirm.import': 'Importing replaces existing records and settings. Continue?',
    'confirm.clear': 'Delete all session records? This cannot be undone.',
    'confirm.clear2': 'Confirm again: really erase all records?',
    'alert.importBad': 'This file is not a valid Dar Desk backup (need JSON with a records array).',
    'demo.nav': 'Demo',
    'demo.title': 'Demo / PoC: flow builder',
    'demo.sub': 'This page is a live PoC: sketch your flow as nodes, get a Mermaid diagram instantly, then export JSON / XML (opens in draw.io) / CSV / Markdown. Everything stays in your browser, ready to download.',
    'demo.editorTitle': 'Flow editor',
    'demo.flowTitle': 'Flow title',
    'demo.nodeType': 'Type',
    'demo.nodeLabel': 'Label',
    'demo.next': 'Next',
    'demo.nextYes': 'Yes →',
    'demo.nextNo': 'No →',
    'demo.none': '(none)',
    'nt.start': 'Start', 'nt.task': 'Step', 'nt.decision': 'Decision', 'nt.end': 'End',
    'demo.add': 'Add node',
    'demo.sample': 'Load sample',
    'demo.clear': 'Clear flow',
    'demo.clearConfirm': 'Clear the current flow?',
    'demo.outputTitle': 'Output & take-away',
    'fmt.mermaid': 'Mermaid', 'fmt.xml': 'XML (draw.io)', 'fmt.md': 'Markdown',
    'demo.note': 'The exported .xml opens directly in app.diagrams.net (draw.io); the JSON can be imported back here.',
    'demo.yes': 'Yes', 'demo.no': 'No',
    'demo.wNoNext': 'No next step: ',
    'demo.wBadTarget': 'Points to a missing node: ',
    'demo.noStart': 'No start node',
    'demo.renderFail': 'Diagram unavailable. The source is shown below.',
    'demo.importBad': 'This file is not a valid flow JSON.',
    'demo.crossTitle': 'Want to see what a deliverable looks like?',
    'demo.crossText': 'Three interactive examples built in: a quote estimator, a flowchart PoC (Mermaid → JSON / XML / CSV / MD), and a pomodoro PoC.',
    'demo.crossBtn': 'Open the demo PoC',
    'ex.title': 'Three live examples (all interactive)',
    'ex.1.name': 'Quote estimator', 'ex.1.desc': 'Pick a service and scope — get a price and proposal text.',
    'ex.2.name': 'Flowchart PoC', 'ex.2.desc': 'Nodes → Mermaid diagram → take away JSON / XML / CSV / MD.',
    'ex.3.name': 'Pomodoro PoC', 'ex.3.desc': '25/5 timer, progress saved in your browser.',
    'ex.open': 'Open',
    'pomo.title': 'Pomodoro PoC',
    'pomo.sub': '25 minutes focus, 5 minutes break — state kept in your browser.',
    'pomo.work': 'Focus', 'pomo.break': 'Break',
    'pomo.start': 'Start', 'pomo.pause': 'Pause', 'pomo.reset': 'Reset',
    'pomo.sessions': 'Completed rounds',
    'pomo.workMin': 'Focus (min)', 'pomo.breakMin': 'Break (min)',
    'pomo.done': "Time's up!",
    'mascot.g1': 'Hi there, nice to meet you!', 'mascot.g2': 'Any new ideas today?',
    'mascot.g3': 'Pet me — good things happen ✨', 'mascot.g4': 'Want a demo? Leave it to me!',
    'mascot.p1': 'Hehe, that tickles!', 'mascot.p2': 'I like you too!', 'mascot.p3': '*happy wiggle*',
    'mascot.pet': 'Pet Pip',
    'mascot.e.lantern': 'Light a sky lantern, wish for a demo ✨', 'mascot.e.101': 'From Taipei 101, every idea looks ambitious', 'mascot.e.jiufen': "The Jiufen lanterns are lit — let's talk tech",
  },
  'zh-Hans': {
    'language': '语言', 'theme': '主题', 'theme.auto': '自动', 'theme.light': '浅色', 'theme.dark': '深色',
    'svc.from': '{price} 起', 'l.noMatch': '没有符合筛选条件的记录。',
    'alert.storage': '浏览器无法保存更改。离开前请先导出备份。',
    'doc.title': 'Dar Desk — AI 咨询服务工作台',
    'brand.tag': 'AI 咨询服务工作台',
    'nav.home': '服务', 'nav.quote': '报价器', 'nav.log': '工作记录', 'nav.settings': '设置',
    'hero.badge': '接受委托中',
    'hero.title': '把想法变成可跑的东西',
    'hero.sub': '我是 Dar，19+ 年经验的 Staff Engineer／Tech Lead，专注 AI 应用与软件架构。英文文字沟通做 demo／PoC；中文语音／视频聊技术。',
    'hero.cta.quote': '开始试算', 'hero.cta.contact': 'GitHub',
    'cred.title': '背景速览',
    'cred.1': '19+ 年软件开发经验',
    'cred.2': 'Staff Engineer／Tech Lead，带领 5–8 人团队',
    'cred.3': 'RAG 与语音 AI 产品上线',
    'cred.4': '半导体 AI／ML 平台 SRE',
    'cred.5': '以 CTO 身分为初创节省约 39% GCP 账单',
    'svc.a.name': '英文 Demo 冲刺', 'svc.a.cta': '试算这个服务',
    'svc.a.desc': '以英文异步文字沟通。先确认范围与报价，再交付 demo／PoC；不含部署与维运。',
    'svc.b.name': '中文技术对话', 'svc.b.cta': '试算这个服务',
    'svc.b.desc': '语音或视频，用中文聊 AI、软件架构、领导管理、职业发展。',
    'svc.c.name': '中文自由聊', 'svc.c.cta': '试算这个服务',
    'svc.c.desc': '以中文开放式对话，任何主题都欢迎——语音或视频。',
    'bound.title': '服务边界',
    'bound.1': '先确认范围与报价，才开始动工',
    'bound.2': 'Demo 服务为文字沟通，不含语音通话',
    'bound.3': 'Demo 服务不含正式上线与后续维运',
    'bound.4': '价格以美元（US$）计价',
    'q.title': '报价试算',
    'q.sub': '选服务、勾范围，立刻算出金额并产生提案文字，复制后即可送出。',
    'q.service': '服务类型',
    'q.svc.demo': '英文 Demo 冲刺', 'q.svc.consult': '中文技术对话', 'q.svc.free': '中文自由聊',
    'q.scope': '范围项目',
    'q.base.name': '基础：小而可跑的 demo（含一个核心流程）',
    'q.base.tag': '已含',
    'q.hours': '预计时数', 'q.unit': '小时',
    'q.topics': '主题（可复选）',
    'topic.ai': 'AI／LLM', 'topic.arch': '软件架构', 'topic.leadership': '领导／带团队', 'topic.career': '职业发展',
    'q.summary': '金额试算', 'q.total': '预估总额',
    'q.outlang': '提案语言',
    'q.generate': '产生提案文字',
    'q.output': '提案文字（可直接编辑）',
    'q.copy': '复制', 'q.copied': '已复制！', 'q.download': '下载 .md', 'q.downloadFile': '下载文件',
    'q.note': '这是预估金额；正式报价以双方确认的范围为准。',
    'l.title': '工作记录',
    'l.sub': '数据只存在这台浏览器（localStorage），不会上传到任何地方。',
    't.paid': '已收款', 't.pending': '待收款', 't.month': '本月已收款', 't.hours': '累计咨询时数',
    'chart.title': '近 6 个月已收款',
    'chart.empty': '目前没有已收款记录',
    'form.addTitle': '新增记录', 'form.editTitle': '编辑记录',
    'f.date': '日期', 'f.client': '客户标签', 'f.service': '服务', 'f.hours': '时数',
    'f.amount': '金额', 'f.status': '状态', 'f.note': '备注', 'f.other': '其他',
    'f.add': '新增', 'f.save': '保存变更', 'f.cancel': '取消',
    'st.quoted': '报价中', 'st.active': '进行中', 'st.paid': '已收款',
    'fl.month': '月份', 'fl.status': '状态', 'fl.all': '全部',
    'th.date': '日期', 'th.client': '客户', 'th.service': '服务', 'th.hours': '时数',
    'th.amount': '金额', 'th.status': '状态', 'th.note': '备注',
    'act.edit': '编辑', 'act.delete': '删除',
    'l.empty': '还没有记录，先新增一笔试试。',
    'tip.sessions': '笔',
    'data.title': '数据备份',
    'data.export': '导出 JSON', 'data.import': '导入 JSON', 'data.clear': '清除全部记录',
    's.title': '设置',
    's.prices': '价格',
    's.demoBase': 'Demo 基本价（US$）', 's.rate': '中文对话每小时（US$）', 's.freeRate': '中文自由聊每小时（US$）', 's.currency': '币别标示',
    's.addons': 'Demo 加购项目模板',
    's.addonsHint': '这些项目会出现在报价器的勾选清单，价格与名称都可以改。',
    's.addon.zh': '中文名称', 's.addon.en': '英文名称', 's.addon.price': '价格 US$',
    's.addon.add': '新增项目',
    's.contact': '联络链接',
    's.github': 'GitHub 链接', 's.linkedin': 'LinkedIn 服务页', 's.linkedinProfile': 'LinkedIn 个人档案',
    'c.services': 'LinkedIn 服务页',
    's.contactHint': '设定后会显示在首页，并附在产生的提案文字末尾。',
    's.save': '保存设置', 's.saved': '已保存 ✓',
    'footer.privacy': '所有数据只存在你的浏览器，没有服务器、没有追踪。',
    'footer.repo': '源代码（GitHub）',
    'confirm.deleteRec': '确定要删除这笔记录？',
    'confirm.import': '导入会覆盖现有的记录与设置，确定继续？',
    'confirm.clear': '确定要删除所有工作记录？此动作无法复原。',
    'confirm.clear2': '再次确认：真的要删除所有记录吗？',
    'alert.importBad': '这个文件不是有效的 Dar Desk 备份（需要 JSON 且含 records 数组）。',
    'demo.nav': 'Demo',
    'demo.title': 'Demo／PoC：流程建立工具',
    'demo.sub': '这一页本身就是一个可以玩的 PoC：把流程概念整理成节点，实时产生 Mermaid 图，再转出 JSON／XML（draw.io 可开）／CSV／Markdown，全部存在浏览器，随时下载带走。',
    'demo.editorTitle': '流程编辑',
    'demo.flowTitle': '流程名称',
    'demo.nodeType': '类型',
    'demo.nodeLabel': '说明',
    'demo.next': '下一步',
    'demo.nextYes': '是 →',
    'demo.nextNo': '否 →',
    'demo.none': '（无）',
    'nt.start': '开始', 'nt.task': '步骤', 'nt.decision': '决策', 'nt.end': '结束',
    'demo.add': '新增节点',
    'demo.sample': '载入范例',
    'demo.clear': '清空流程',
    'demo.clearConfirm': '确定要清空目前的流程？',
    'demo.outputTitle': '输出与带走',
    'fmt.mermaid': 'Mermaid 图', 'fmt.xml': 'XML（draw.io）', 'fmt.md': 'Markdown',
    'demo.note': '导出的 .xml 可直接在 app.diagrams.net（draw.io）开启编辑；JSON 可再导入回来。',
    'demo.yes': '是', 'demo.no': '否',
    'demo.wNoNext': '没有下一步：',
    'demo.wBadTarget': '指向不存在的节点：',
    'demo.noStart': '没有「开始」节点',
    'demo.renderFail': '无法显示流程图，请查看下方源码。',
    'demo.importBad': '这个文件不是有效的流程 JSON。',
    'demo.crossTitle': '想看实际交付长什么样？',
    'demo.crossText': '内建三个可互动的范例：报价试算器、流程图 PoC（Mermaid → JSON／XML／CSV／MD）、蕃茄钟 PoC。',
    'demo.crossBtn': '打开 Demo PoC',
    'ex.title': '三个实际范例（都可互动）',
    'ex.1.name': '报价试算器', 'ex.1.desc': '选服务、勾范围，算金额、产生提案文字。',
    'ex.2.name': '流程图 PoC', 'ex.2.desc': '节点 → Mermaid 图 → JSON／XML／CSV／MD 带走。',
    'ex.3.name': '蕃茄钟 PoC', 'ex.3.desc': '25/5 计时，进度存在浏览器。',
    'ex.open': '打开',
    'pomo.title': '蕃茄钟 PoC',
    'pomo.sub': '25 分钟专注、5 分钟休息，状态存在浏览器。',
    'pomo.work': '专注', 'pomo.break': '休息',
    'pomo.start': '开始', 'pomo.pause': '暂停', 'pomo.reset': '重设',
    'pomo.sessions': '已完成轮数',
    'pomo.workMin': '专注（分钟）', 'pomo.breakMin': '休息（分钟）',
    'pomo.done': '时间到！',
    'mascot.g1': '嗨～很高兴见到你！', 'mascot.g2': '今天有什么新点子吗？',
    'mascot.g3': '点我一下，会有好事发生 ✨', 'mascot.g4': '想要 demo？交给我吧！',
    'mascot.p1': '嘻嘻，好痒～', 'mascot.p2': '最喜欢你了！', 'mascot.p3': '（开心地晃了晃）',
    'mascot.pet': '摸摸 Pip',
    'mascot.e.lantern': '放个天灯，许个 demo 愿望 ✨', 'mascot.e.101': '从 101 顶楼看出去，点子都很远大', 'mascot.e.jiufen': '九份的灯笼亮了，来聊技术吧',
  },
  ja: {
    'language': '言語', 'theme': 'テーマ', 'theme.auto': '自動', 'theme.light': 'ライト', 'theme.dark': 'ダーク',
    'svc.from': '{price} から', 'l.noMatch': '条件に一致する記録がありません。',
    'alert.storage': 'ブラウザに変更を保存できません。ページを閉じる前にバックアップをエクスポートしてください。',
    'doc.title': 'Dar Desk — AIコンサルティングワークベンチ',
    'brand.tag': 'AIコンサルティングワークベンチ',
    'nav.home': 'サービス', 'nav.quote': '見積もり', 'nav.log': '作業記録', 'nav.settings': '設定',
    'hero.badge': '受付中',
    'hero.title': 'アイデアを、動くものに。',
    'hero.sub': 'Dar と申します。19年以上の経験を持つ Staff Engineer／Tech Lead で、AIアプリケーションとソフトウェアアーキテクチャが専門です。英語のテキストで demo／PoC を作成し、中国語での音声／ビデオ技術相談にも応じています。',
    'hero.cta.quote': '見積もりを始める', 'hero.cta.contact': 'GitHub',
    'cred.title': '経歴一覧',
    'cred.1': '19年以上のソフトウェア開発経験',
    'cred.2': 'Staff Engineer／Tech Lead、5〜8人のチームを統括',
    'cred.3': 'RAG・音声AIプロダクトのリリース経験',
    'cred.4': '半導体AI／MLプラットフォームの SRE',
    'cred.5': 'CTOとしてスタートアップのGCP費用を約39%削減',
    'svc.a.name': '英語デモスプリント', 'svc.a.cta': 'このサービスを見積もる',
    'svc.a.desc': '英語の非同期テキストでやり取り。範囲と見積りの確認後に、動く demo／PoC を納品します。デプロイと保守は含みません。',
    'svc.b.name': '中国語テック対話', 'svc.b.cta': 'このサービスを見積もる',
    'svc.b.desc': '音声またはビデオで、AI・アーキテクチャ・マネジメント・キャリアについて中国語で語ります。',
    'svc.c.name': '中国語フリートーク', 'svc.c.cta': 'このサービスを見積もる',
    'svc.c.desc': '中国語でのオープンな対話。話題は自由、音声またはビデオで。',
    'bound.title': 'サービスの境界',
    'bound.1': '範囲と見積りの確認後に作業を開始します',
    'bound.2': 'Demoサービスはテキストのみ（通話なし）',
    'bound.3': 'Demoサービスに本番デプロイと保守は含まれません',
    'bound.4': '価格はすべて米ドル（US$）建て',
    'q.title': '見積もり試算',
    'q.sub': 'サービスを選び、範囲にチェックすると金額と提案文がすぐ出ます。コピーしてそのまま送れます。',
    'q.service': 'サービス種別',
    'q.svc.demo': '英語デモスプリント', 'q.svc.consult': '中国語テック対話', 'q.svc.free': '中国語フリートーク',
    'q.scope': '範囲項目',
    'q.base.name': 'ベース：動く小さな demo（コアフロー1つ）',
    'q.base.tag': '込み',
    'q.hours': '予定時間', 'q.unit': '時間',
    'q.topics': 'トピック（複数可）',
    'topic.ai': 'AI／LLM', 'topic.arch': 'ソフトウェアアーキテクチャ', 'topic.leadership': 'マネジメント', 'topic.career': 'キャリア',
    'q.summary': '金額試算', 'q.total': '見積もり合計',
    'q.outlang': '提案文の言語',
    'q.generate': '提案文を生成',
    'q.output': '提案文（編集可）',
    'q.copy': 'コピー', 'q.copied': 'コピーしました！', 'q.download': '.md をダウンロード', 'q.downloadFile': 'ファイルをダウンロード',
    'q.note': 'これは試算です。正式な見積もりは双方が確認した範囲に基づきます。',
    'l.title': '作業記録',
    'l.sub': 'データはこのブラウザ（localStorage）にのみ保存され、アップロードはされません。',
    't.paid': '入金済み', 't.pending': '未入金', 't.month': '今月の入金', 't.hours': '相談時間の合計',
    'chart.title': '直近6ヶ月の入金',
    'chart.empty': '入金記録はまだありません',
    'form.addTitle': '記録を追加', 'form.editTitle': '記録を編集',
    'f.date': '日付', 'f.client': 'クライアント', 'f.service': 'サービス', 'f.hours': '時間',
    'f.amount': '金額', 'f.status': '状態', 'f.note': 'メモ', 'f.other': 'その他',
    'f.add': '追加', 'f.save': '変更を保存', 'f.cancel': 'キャンセル',
    'st.quoted': '見積中', 'st.active': '進行中', 'st.paid': '入金済',
    'fl.month': '月', 'fl.status': '状態', 'fl.all': 'すべて',
    'th.date': '日付', 'th.client': 'クライアント', 'th.service': 'サービス', 'th.hours': '時間',
    'th.amount': '金額', 'th.status': '状態', 'th.note': 'メモ',
    'act.edit': '編集', 'act.delete': '削除',
    'l.empty': 'まだ記録がありません。最初の1件を追加してみましょう。',
    'tip.sessions': '件',
    'data.title': 'バックアップ',
    'data.export': 'JSONをエクスポート', 'data.import': 'JSONをインポート', 'data.clear': '全記録を削除',
    's.title': '設定',
    's.prices': '価格',
    's.demoBase': 'Demo基本価格（US$）', 's.rate': '中国語対話 時間あたり（US$）', 's.freeRate': '中国語フリートーク 時間あたり（US$）', 's.currency': '通貨表記',
    's.addons': 'Demoアドオン項目テンプレート',
    's.addonsHint': 'これらの項目は見積もりのチェックリストに表示されます。名前と価格は編集できます。',
    's.addon.zh': '名前（中文）', 's.addon.en': '名前（英語）', 's.addon.price': '価格 US$',
    's.addon.add': '項目を追加',
    's.contact': '連絡先リンク',
    's.github': 'GitHub URL', 's.linkedin': 'LinkedIn サービスページ', 's.linkedinProfile': 'LinkedIn プロフィール',
    'c.services': 'LinkedIn サービスページ',
    's.contactHint': '設定するとホームに表示され、生成した提案文の末尾にも付きます。',
    's.save': '設定を保存', 's.saved': '保存しました ✓',
    'footer.privacy': 'すべてのデータはブラウザ内に保存されます。サーバーなし、トラッキングなし。',
    'footer.repo': 'ソースコード（GitHub）',
    'confirm.deleteRec': 'この記録を削除しますか？',
    'confirm.import': 'インポートすると既存の記録と設定が上書きされます。続けますか？',
    'confirm.clear': 'すべての作業記録を削除しますか？この操作は元に戻せません。',
    'confirm.clear2': '再確認：本当にすべての記録を削除しますか？',
    'alert.importBad': 'このファイルは有効な Dar Desk バックアップではありません（records 配列を含むJSONが必要です）。',
    'demo.nav': 'Demo',
    'demo.title': 'Demo／PoC：フロー構築ツール',
    'demo.sub': 'このページ自体が動く PoC です：フローの概念をノードに整理すると Mermaid 図が即座に生成され、JSON／XML（draw.ioで開ける）／CSV／Markdown として書き出せます。すべてブラウザ内に保存。',
    'demo.editorTitle': 'フロー編集',
    'demo.flowTitle': 'フロー名',
    'demo.nodeType': '種類',
    'demo.nodeLabel': 'ラベル',
    'demo.next': '次へ',
    'demo.nextYes': 'はい →',
    'demo.nextNo': 'いいえ →',
    'demo.none': '（なし）',
    'nt.start': '開始', 'nt.task': 'ステップ', 'nt.decision': '分岐', 'nt.end': '終了',
    'demo.add': 'ノードを追加',
    'demo.sample': 'サンプルを読み込む',
    'demo.clear': 'フローをクリア',
    'demo.clearConfirm': '現在のフローをクリアしますか？',
    'demo.outputTitle': '出力＆持ち出し',
    'fmt.mermaid': 'Mermaid図', 'fmt.xml': 'XML（draw.io）', 'fmt.md': 'Markdown',
    'demo.note': '書き出した .xml は app.diagrams.net（draw.io）でそのまま開けます。JSON はこのページに再インポートできます。',
    'demo.yes': 'はい', 'demo.no': 'いいえ',
    'demo.wNoNext': '次のステップがありません：',
    'demo.wBadTarget': '存在しないノードを指しています：',
    'demo.noStart': '「開始」ノードがありません',
    'demo.renderFail': '図を表示できません。下のソースをご覧ください。',
    'demo.importBad': 'このファイルは有効なフローJSONではありません。',
    'demo.crossTitle': '実際の納品物を見てみたい方へ',
    'demo.crossText': 'インタラクティブな実例を3つ内蔵：見積もりツール、フローチャート PoC（Mermaid → JSON／XML／CSV／MD）、ポモドーロ PoC。',
    'demo.crossBtn': 'Demo PoC を開く',
    'ex.title': '実例3つ（すべてインタラクティブ）',
    'ex.1.name': '見積もりツール', 'ex.1.desc': 'サービスと範囲を選ぶと金額と提案文が生成されます。',
    'ex.2.name': 'フローチャート PoC', 'ex.2.desc': 'ノード → Mermaid図 → JSON／XML／CSV／MD で持ち出し。',
    'ex.3.name': 'ポモドーロ PoC', 'ex.3.desc': '25/5タイマー、進捗はブラウザに保存。',
    'ex.open': '開く',
    'pomo.title': 'ポモドーロ PoC',
    'pomo.sub': '25分集中＋5分休憩、状態はブラウザに保存。',
    'pomo.work': '集中', 'pomo.break': '休憩',
    'pomo.start': '開始', 'pomo.pause': '一時停止', 'pomo.reset': 'リセット',
    'pomo.sessions': '完了ラウンド',
    'pomo.workMin': '集中（分）', 'pomo.breakMin': '休憩（分）',
    'pomo.done': '時間です！',
    'mascot.g1': 'やあ！はじめまして', 'mascot.g2': '今日はどんなアイデアがある？',
    'mascot.g3': 'なでなでしてくれる？✨', 'mascot.g4': 'demo なら、まかせて！',
    'mascot.p1': 'くすぐったいよ〜', 'mascot.p2': 'だいすき！', 'mascot.p3': '（うれしそうに揺れる）',
    'mascot.pet': 'Pip をなでる',
    'mascot.e.lantern': '天灯に demo の願いを ✨', 'mascot.e.101': '101 から見ると、アイデアも大きく見える', 'mascot.e.jiufen': '九份の灯りがともったら、技術の話をしよう',
  },
};

/* ================= defaults & storage ================= */
const DEFAULT_CONFIG = {
  demoBase: 6,
  hourlyRate: 66,
  freeRate: 168,
  currency: 'US$',
  github: 'https://github.com/tboydar',
  linkedin: 'https://www.linkedin.com/services/page/85438734978301a98b/',
  linkedinProfile: 'https://www.linkedin.com/in/ifangdar/',
  addons: [
    { zh: '額外頁面／流程（每個）', en: 'Extra page or flow (each)', price: 9 },
    { zh: '串接既有 API（每個）', en: 'Existing API integration (each)', price: 15 },
    { zh: '資料／RAG 小型管線', en: 'Small data / RAG pipeline', price: 25 },
    { zh: '部署到你的環境', en: 'Deploy to your environment', price: 12 },
    { zh: '額外修改一輪', en: 'One extra revision round', price: 6 },
  ],
};

const K = { records: 'dardesk.v1.records', config: 'dardesk.v1.config', lang: 'dardesk.v1.lang', theme: 'dardesk.v1.theme', flow: 'dardesk.v1.flow', pomo: 'dardesk.v1.pomo' };

// migrate data saved under the pre-rename muse-desk keys (old keys stay as backup)
(function migrateLegacyKeys() {
  try {
    for (const k of Object.values(K)) {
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
const unsavedKeys = new Set();
function saveJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    if (unsavedKeys.delete(key) && !unsavedKeys.size) $('storage-warning').hidden = true;
    return true;
  } catch {
    unsavedKeys.add(key);
    $('storage-warning').hidden = false;
    return false;
  }
}

function nonnegative(value, fallback = 0) {
  const n = typeof value === 'string' && value.trim() ? Number(value) : value;
  return Number.isFinite(n) && n >= 0 ? n : fallback;
}

function contactURL(value) {
  if (typeof value !== 'string' || !/^https?:\/\//i.test(value.trim())) return '';
  try { return new URL(value).hostname ? value.trim() : ''; } catch { return ''; }
}

function normalizeConfig(value) {
  const c = { ...DEFAULT_CONFIG, ...value };
  for (const key of ['demoBase', 'hourlyRate', 'freeRate']) {
    c[key] = nonnegative(c[key], DEFAULT_CONFIG[key]);
  }
  c.currency = typeof c.currency === 'string' && c.currency.trim() ? c.currency.trim() : DEFAULT_CONFIG.currency;
  c.github = contactURL(c.github);
  c.linkedin = contactURL(c.linkedin);
  c.linkedinProfile = contactURL(c.linkedinProfile);
  const addons = Array.isArray(c.addons) ? c.addons : DEFAULT_CONFIG.addons;
  c.addons = addons.filter((a) => a && typeof a === 'object' && !Array.isArray(a)).map((a) => ({
    zh: typeof a.zh === 'string' ? a.zh : '',
    en: typeof a.en === 'string' ? a.en : '',
    price: nonnegative(a.price),
  }));
  return c;
}

function newRecordId() {
  return Date.now() + '-' + Math.random().toString(36).slice(2, 7);
}

function normalizeRecords(rows) {
  if (!Array.isArray(rows)) return [];
  const ids = new Set();
  const result = [];
  for (const r of rows) {
    if (typeof r?.date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(r.date)) continue;
    const date = new Date(r.date);
    if (!Number.isFinite(date.getTime()) || date.toISOString().slice(0, 10) !== r.date) continue;
    let id = typeof r.id === 'string' || typeof r.id === 'number' ? String(r.id) : '';
    if (!id || ids.has(id)) id = newRecordId();
    ids.add(id);
    result.push({
      ...r, id,
      service: ['demo', 'consult', 'free', 'other'].includes(r.service) ? r.service : 'other',
      status: ['quoted', 'active', 'paid'].includes(r.status) ? r.status : 'quoted',
      client: typeof r.client === 'string' ? r.client : '',
      note: typeof r.note === 'string' ? r.note : '',
      amount: nonnegative(r.amount), hours: nonnegative(r.hours),
    });
  }
  return result;
}

// one-time: configs saved before the split LinkedIn fields existed either had
// linkedin: '' (would override the new service-page default) or held the user's
// profile URL under `linkedin` (now the services-page key). Normalize both.
function applyLinkedInLegacyDefaults(raw) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw) || raw.linkedinProfile !== undefined) return;
  raw.linkedinProfile = raw.linkedin || DEFAULT_CONFIG.linkedinProfile;
  raw.linkedin = DEFAULT_CONFIG.linkedin;
}
(function migrateLinkedInDefaults() {
  try {
    const raw = loadJSON(K.config, null);
    if (raw && typeof raw === 'object' && !Array.isArray(raw) && raw.linkedinProfile === undefined) {
      applyLinkedInLegacyDefaults(raw);
      saveJSON(K.config, raw);
    }
  } catch (e) { /* ignore */ }
})();
let config = normalizeConfig(loadJSON(K.config, {}));
let records = normalizeRecords(loadJSON(K.records, []));
const LANGS = ['zh', 'zh-Hans', 'en', 'ja'];
const langRaw = loadJSON(K.lang, 'zh');
let lang = LANGS.includes(langRaw) ? langRaw : 'zh';
const themeRaw = loadJSON(K.theme, 'auto');
let theme = ['auto', 'light', 'dark'].includes(themeRaw) ? themeRaw : 'auto';

function t(key) { return (I18N[lang] && I18N[lang][key]) || I18N.en[key] || I18N.zh[key] || key; }
// proposal-language lookup (falls back to the UI language)
function tl(key) { const D = I18N[quoteOutlang]; return (D && D[key]) || t(key); }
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
const HTML_LANG = { zh: 'zh-Hant', 'zh-Hans': 'zh-Hans', en: 'en', ja: 'ja' };
function applyI18n() {
  document.documentElement.lang = HTML_LANG[lang] || 'zh-Hant';
  document.title = t('doc.title');
  document.querySelectorAll('[data-i18n]').forEach((n) => { n.textContent = t(n.getAttribute('data-i18n')); });
  $('lang-select').value = lang;
  $('lang-select').setAttribute('aria-label', t('language'));
  applyTheme();
  $('q-hours-unit').textContent = t('q.unit');
  window.dispatchEvent(new CustomEvent('dardesk:i18n', { detail: { lang, dict: I18N[lang] } }));
}

const darkScheme = window.matchMedia?.('(prefers-color-scheme: dark)');
const THEME_ICON = { auto: '◐', light: '☀', dark: '●' };
function applyTheme() {
  document.documentElement.setAttribute('data-theme', theme);
  const button = $('btn-theme');
  button.textContent = THEME_ICON[theme];
  button.title = t('theme') + ' · ' + t('theme.' + theme);
  button.setAttribute('aria-label', button.title);
}

/* ================= tabs ================= */
function selectButton(group, active) {
  const state = group.getAttribute('role') === 'tablist' ? 'aria-selected' : 'aria-checked';
  for (const button of group.querySelectorAll('button')) {
    const selected = button === active;
    button.classList.toggle('is-active', selected);
    button.setAttribute(state, String(selected));
    button.tabIndex = selected ? 0 : -1;
  }
}

function setupButtonGroup(group) {
  const buttons = [...group.querySelectorAll('button')];
  selectButton(group, group.querySelector('.is-active'));
  group.addEventListener('keydown', (event) => {
    const i = buttons.indexOf(event.target);
    if (i < 0 || event.altKey || event.ctrlKey || event.metaKey) return;
    let next;
    switch (event.key) {
      case 'Home': next = 0; break;
      case 'End': next = buttons.length - 1; break;
      case 'ArrowLeft': case 'ArrowUp': next = (i + buttons.length - 1) % buttons.length; break;
      case 'ArrowRight': case 'ArrowDown': next = (i + 1) % buttons.length; break;
      default: return;
    }
    event.preventDefault();
    buttons[next].focus();
    buttons[next].click();
  });
}

function switchTab(name) {
  const tab = $('tab-' + name);
  if (!tab) return;
  selectButton(tab.parentElement, tab);
  document.querySelectorAll('.panel').forEach((p) => p.classList.toggle('is-active', p.id === 'panel-' + name));
  if (name === 'log') { renderTiles(); renderChart(); }
  if (name === 'demo') renderFlowEditor();
  else cancelFlowPreview();
  window.scrollTo(0, 0);
}

/* ================= home ================= */
function renderHome() {
  const base = fmtMoney(config.demoBase);
  $('home-demo-price').textContent = t('svc.from').replace('{price}', () => base);
  $('home-rate').textContent = fmtMoney(config.hourlyRate) + ' / ' + t('q.unit');
  $('home-free-rate').textContent = fmtMoney(config.freeRate) + ' / ' + t('q.unit');
  const heroMap = [['github', 'github'], ['linkedin', 'linkedinProfile']];
  for (const [linkKey, confKey] of heroMap) {
    const link = $('hero-link-' + linkKey);
    link.classList.toggle('is-hidden', !config[confKey]);
    if (config[confKey]) link.href = config[confKey];
    else link.removeAttribute('href');
  }
  const footerMap = [['footer-linkedin-wrap', 'linkedinProfile', 'footer-linkedin'], ['footer-services-wrap', 'linkedin', 'footer-services']];
  for (const [wrapId, confKey, linkId] of footerMap) {
    const wrap = $(wrapId);
    const a = $(linkId);
    if (!wrap) continue;
    wrap.classList.toggle('is-hidden', !config[confKey]);
    if (a) {
      if (config[confKey]) a.href = config[confKey];
      else a.removeAttribute('href');
    }
  }
}

/* ================= quote ================= */
let quoteService = 'demo';
let quoteOutlang = 'en';
let proposalLanguageChosen = false;
const selectedAddons = new Set();
const selectedTopics = new Set(['ai']);

function addonName(addon, locale) {
  return locale.startsWith('zh') ? addon.zh || addon.en : addon.en || addon.zh;
}

function invalidateProposal() {
  $('q-output-wrap').classList.add('is-hidden');
  $('q-generate').setAttribute('aria-expanded', 'false');
}

function renderQuote() {
  selectButton($('q-service'), document.querySelector('[data-qsvc="' + quoteService + '"]'));
  const isDemo = quoteService === 'demo';
  $('q-demo-block').classList.toggle('is-hidden', !isDemo);
  $('q-consult-block').classList.toggle('is-hidden', isDemo);
  $('q-topics-wrap').classList.toggle('is-hidden', quoteService === 'free');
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

  config.addons.forEach((a) => {
    const row = el('label', 'addon-item');
    const cb = document.createElement('input');
    cb.type = 'checkbox';
    cb.checked = selectedAddons.has(a);
    cb.addEventListener('change', () => {
      if (cb.checked) selectedAddons.add(a); else selectedAddons.delete(a);
      invalidateProposal();
      renderQuoteSummary();
    });
    row.appendChild(cb);
    row.appendChild(el('span', 'addon-name', addonName(a, lang)));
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
      invalidateProposal();
    });
    lab.appendChild(cb);
    lab.appendChild(el('span', null, t('topic.' + key)));
    topicsBox.appendChild(lab);
  });

  renderQuoteSummary();
}

function hourlyAmount(service, hours) {
  if (!(hours > 0) || (service !== 'consult' && service !== 'free')) return null;
  return Math.round(hours * (service === 'free' ? config.freeRate : config.hourlyRate));
}

function quoteTotals(locale = lang) {
  if (quoteService === 'demo') {
    let total = Number(config.demoBase) || 0;
    const lines = [[I18N[locale]['q.base.name'], config.demoBase]];
    config.addons.forEach((a) => {
      if (selectedAddons.has(a)) {
        total += Number(a.price) || 0;
        lines.push([addonName(a, locale), a.price]);
      }
    });
    return { lines, total };
  }
  const input = $('q-hours');
  if (!input.validity.valid) return { lines: [], total: null };
  const hours = input.valueAsNumber;
  const total = hourlyAmount(quoteService, hours);
  return {
    hours,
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
  $('q-total').textContent = total == null ? '—' : fmtMoney(total);
}

function contactLine(l) {
  const zhLike = l.indexOf('zh') === 0 || l === 'ja';
  const parts = [];
  if (config.github) parts.push((zhLike ? 'GitHub：' : 'GitHub: ') + config.github);
  if (config.linkedinProfile) parts.push((zhLike ? 'LinkedIn：' : 'LinkedIn: ') + config.linkedinProfile);
  if (config.linkedin) {
    const cLabel = (I18N[l] && I18N[l]['c.services']) || t('c.services');
    parts.push(cLabel + (zhLike ? '：' : ': ') + config.linkedin);
  }
  return parts.join('\n');
}
function topicsText() {
  const keys = ['ai', 'arch', 'leadership', 'career'].filter((k) => selectedTopics.has(k));
  const names = keys.map((k) => tl('topic.' + k));
  const sep = quoteOutlang.indexOf('zh') === 0 || quoteOutlang === 'ja' ? '、' : ', ';
  return names.length ? names.join(sep) : tl('demo.none').replace(/[（）()]/g, '');
}

function generateProposal() {
  quoteOutlang = $('q-outlang').value;
  const l = quoteOutlang;
  if (quoteService !== 'demo' && !$('q-hours').reportValidity()) return;
  const { lines, total, hours } = quoteTotals(l);
  const separator = l === 'en' ? ' — ' : '：';
  const items = lines.map(([n, v]) => '- ' + n + separator + fmtMoney(v)).join('\n');
  let text;
  if (quoteService === 'demo' && l === 'en') {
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
    text = [
      'Hi! Here is the plan and rate for our conversation.',
      '',
      'Topics: ' + topicsText(),
      'Format: voice or video call, online',
      'Planned time: ' + hours + ' ' + tl('q.unit'),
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
    text = [
      'Hi! Here is the plan for our Chinese free-talk session.',
      '',
      'Format: voice or video call, online — any topic you like',
      'Planned time: ' + hours + ' ' + tl('q.unit'),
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
    text = [
      '你好！以下是我們中文自由聊的安排與報價：',
      '',
      '主題：開放式對話，任何主題都歡迎',
      '方式：語音或視訊，線上進行',
      '預計時間：' + hours + ' ' + tl('q.unit'),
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
  } else if (quoteService === 'demo' && l === 'zh-Hans') {
    text = [
      '你好！以下是这次 Demo 的建议范围与报价：',
      '',
      '范围',
      items,
      '',
      '预估总额：' + fmtMoney(total),
      '',
      '进行方式',
      '1. 你回复确认上面的范围与报价。',
      '2. 我开始制作，完成后交付代码或链接。',
      '3. 制作期间以文字（异步）更新进度。',
      '',
      '说明',
      '- 本报价仅含 demo 制作，不含正式上线与后续维运。',
      '- 价格以美元计价，确认范围与金额后才开始动工。',
      '',
    ];
  } else if (quoteService === 'demo' && l === 'ja') {
    text = [
      'こんにちは！デモの範囲と見積もりをご提案します。',
      '',
      '範囲',
      items,
      '',
      '見積もり合計：' + fmtMoney(total),
      '',
      '進め方',
      '1. 上記の範囲と見積もりを返信でご確認ください。',
      '2. 作成後、コードまたはリンクで納品します。',
      '3. 作成中はテキスト（非同期）で進捗をお知らせします。',
      '',
      'ご留意',
      '- この見積もりはデモ制作のみを対象とし、本番デプロイと保守は含みません。',
      '- 価格は米ドル建て。範囲と金額の確認後に着手します。',
      '',
    ];
  } else if (quoteService === 'consult' && l === 'zh-Hans') {
    text = [
      '你好！以下是我们对谈的安排与报价：',
      '',
      '主题：' + topicsText(),
      '方式：语音或视频，线上进行',
      '预计时间：' + hours + ' ' + tl('q.unit'),
      '费率：' + fmtMoney(config.hourlyRate) + '／小时　→　预估总额 ' + fmtMoney(total),
      '',
      '进行方式',
      '1. 先约时间、确认主题。',
      '2. 语音或视频进行，可共享画面。',
      '3. 结束后提供重点整理。',
      '',
      '说明',
      '- 价格以美元计价，实际金额依实际时数计。',
      '- 时间与主题确认后即成立。',
      '',
    ];
  } else if (quoteService === 'consult' && l === 'ja') {
    text = [
      'こんにちは！対談の進め方と料金のご案内です。',
      '',
      'トピック：' + topicsText(),
      '形式：音声またはビデオ（オンライン）',
      '予定時間：' + hours + ' ' + tl('q.unit'),
      '料金：' + fmtMoney(config.hourlyRate) + '／時間　→　見積もり合計 ' + fmtMoney(total),
      '',
      '進め方',
      '1. 日時とトピックを決めます。',
      '2. 音声またはビデオで進めます（画面共有OK）。',
      '3. 終了後に要点のまとめをお送りします。',
      '',
      'ご留意',
      '- 価格は米ドル建て、実際の時間に応じて精算します。',
      '- 日時とトピックの確認後に確定します。',
      '',
    ];
  } else if (quoteService === 'free' && l === 'zh-Hans') {
    text = [
      '你好！以下是我们中文自由聊的安排与报价：',
      '',
      '主题：开放式对话，任何主题都欢迎',
      '方式：语音或视频，线上进行',
      '预计时间：' + hours + ' ' + tl('q.unit'),
      '费率：' + fmtMoney(config.freeRate) + '／小时　→　预估总额 ' + fmtMoney(total),
      '',
      '进行方式',
      '1. 先约时间。',
      '2. 语音或视频进行。',
      '3. 不用准备资料，带着想聊的主题来就好。',
      '',
      '说明',
      '- 价格以美元计价，实际金额依实际时数计。',
      '- 时间确认后即成立。',
      '',
    ];
  } else if (quoteService === 'free' && l === 'ja') {
    text = [
      'こんにちは！中国語フリートークの進め方と料金のご案内です。',
      '',
      'トピック：オープンな対話（何でもOK）',
      '形式：音声またはビデオ（オンライン）',
      '予定時間：' + hours + ' ' + tl('q.unit'),
      '料金：' + fmtMoney(config.freeRate) + '／時間　→　見積もり合計 ' + fmtMoney(total),
      '',
      '進め方',
      '1. 日時を決めます。',
      '2. 音声またはビデオで進めます。',
      '3. 準備は不要です。話したい題材を持ってきてください。',
      '',
      'ご留意',
      '- 価格は米ドル建て、実際の時間に応じて精算します。',
      '- 日時の確認後に確定します。',
      '',
    ];
  } else {
    text = [
      '你好！以下是我們對談的安排與報價：',
      '',
      '主題：' + topicsText(),
      '方式：語音或視訊，線上進行',
      '預計時間：' + hours + ' ' + tl('q.unit'),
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
  out.lang = HTML_LANG[l];
  $('q-output-wrap').classList.remove('is-hidden');
  $('q-generate').setAttribute('aria-expanded', 'true');
  out.focus();
  out.setSelectionRange(0, 0);
}

async function copyOutput(out, btn) {
  let ok = false;
  try {
    await navigator.clipboard.writeText(out.value);
    ok = true;
  } catch (e) {
    out.select();
    try { ok = document.execCommand('copy'); } catch (e2) { ok = false; }
  }
  if (ok) {
    clearTimeout(btn.copyTimer);
    btn.textContent = t('q.copied');
    btn.copyTimer = setTimeout(() => { btn.textContent = t('q.copy'); }, 1500);
  }
}
function downloadFile(text, name, type) {
  const blob = new Blob([text], { type: type + ';charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = name;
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
  $('rec-empty').textContent = t(records.length ? 'l.noMatch' : 'l.empty');
  $('rec-empty').classList.toggle('is-hidden', list.length > 0);
  list.forEach((r, index) => {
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
    const context = ' ' + r.date + ' ' + r.client;
    btnEdit.setAttribute('aria-label', t('act.edit') + context);
    btnDel.setAttribute('aria-label', t('act.delete') + context);
    btnDel.addEventListener('click', () => deleteRecord(r.id, index));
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
  const svgNS = 'http://www.w3.org/2000/svg';
  const tip = $('chart-tip');
  tip.hidden = true;
  const focusedMonth = document.activeElement?.dataset?.month;
  svg.textContent = '';

  const now = new Date();
  const months = [];
  for (let i = 5; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const key = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0');
    months.push({ key, label: d.toLocaleDateString(HTML_LANG[lang], { month: 'short' }), sum: 0, count: 0 });
  }
  records.forEach((r) => {
    if (r.status !== 'paid') return;
    const m = months.find((x) => x.key === (r.date || '').slice(0, 7));
    if (m) { m.sum += Number(r.amount) || 0; m.count += 1; }
  });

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
    let path;
    if (m.sum > 0) {
      const r = Math.min(4, h / 2);
      path = document.createElementNS(svgNS, 'path');
      path.setAttribute('d',
        'M' + (cx - barW / 2) + ',' + baseY +
        ' L' + (cx - barW / 2) + ',' + (y + r) +
        ' Q' + (cx - barW / 2) + ',' + y + ' ' + (cx - barW / 2 + r) + ',' + y +
        ' L' + (cx + barW / 2 - r) + ',' + y +
        ' Q' + (cx + barW / 2) + ',' + y + ' ' + (cx + barW / 2) + ',' + (y + r) +
        ' L' + (cx + barW / 2) + ',' + baseY + ' Z');
      path.setAttribute('class', 'bar');
      svg.appendChild(path);

      const cap = document.createElementNS(svgNS, 'text');
      cap.setAttribute('x', cx);
      cap.setAttribute('y', y - 7);
      cap.setAttribute('text-anchor', 'middle');
      cap.setAttribute('class', 'cap-label');
      cap.textContent = fmtCompact(m.sum);
      cap.setAttribute('aria-hidden', 'true');
      svg.appendChild(cap);
      if (cap.getComputedTextLength?.() > slot - 2) cap.remove();
    }
    const ml = document.createElementNS(svgNS, 'text');
    ml.setAttribute('x', cx);
    ml.setAttribute('y', baseY + 17);
    ml.setAttribute('text-anchor', 'middle');
    ml.setAttribute('class', 'month-label');
    ml.textContent = m.label;
    ml.setAttribute('aria-hidden', 'true');
    svg.appendChild(ml);

    // transparent hit target, wider than the mark
    const hit = document.createElementNS(svgNS, 'rect');
    hit.setAttribute('x', padX + slot * i);
    hit.setAttribute('y', padTop - 12);
    hit.setAttribute('width', slot);
    hit.setAttribute('height', innerH + padBottom + 12);
    hit.setAttribute('fill', 'transparent');
    hit.dataset.month = m.key;
    hit.setAttribute('tabindex', '0');
    hit.setAttribute('role', 'img');
    hit.setAttribute('aria-label', [m.key, fmtMoney(m.sum), m.count + ' ' + t('tip.sessions')].join(', '));
    const showTip = (evt) => {
      path?.classList.add('is-hover');
      tip.replaceChildren(el('div', 'tip-month', m.key), el('div', 'tip-val', fmtMoney(m.sum)),
        el('div', 'tip-sub', m.count + ' ' + t('tip.sessions')));
      tip.hidden = false;
      const bounds = box.getBoundingClientRect();
      const x = evt.type === 'focus' ? cx : evt.clientX - bounds.left;
      const y = evt.type === 'focus' ? 60 : evt.clientY - bounds.top;
      tip.style.left = Math.max(4, Math.min(x + 14, W - tip.offsetWidth - 6)) + 'px';
      tip.style.top = Math.max(4, Math.min(y - 10, H - tip.offsetHeight - 4)) + 'px';
    };
    const hideTip = () => {
      tip.hidden = true;
      path?.classList.remove('is-hover');
    };
    hit.addEventListener('pointerenter', showTip);
    hit.addEventListener('pointerleave', hideTip);
    hit.addEventListener('focus', showTip);
    hit.addEventListener('blur', hideTip);
    hit.addEventListener('keydown', (e) => { if (e.key === 'Escape') hideTip(); });
    svg.appendChild(hit);
    if (focusedMonth === m.key) hit.focus({ preventScroll: true });
  });
}

/* ================= log: form ================= */
function renderFormActions() {
  const title = $('form-title');
  const submit = $('f-submit');
  title.dataset.i18n = editingId ? 'form.editTitle' : 'form.addTitle';
  submit.dataset.i18n = editingId ? 'f.save' : 'f.add';
  title.textContent = t(title.dataset.i18n);
  submit.textContent = t(submit.dataset.i18n);
  $('f-cancel').classList.toggle('is-hidden', !editingId);
}

function resetForm() {
  editingId = null;
  $('rec-form').reset();
  $('f-date').value = todayISO();
  $('f-status').value = 'quoted';
  $('f-amount').value = '';
  delete $('f-amount').dataset.auto;
  renderFormActions();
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
  // Stored records have no auto-price flag. Keep custom amounts when hours change.
  if (hourlyAmount(r.service, r.hours) === r.amount) $('f-amount').dataset.auto = 'true';
  else delete $('f-amount').dataset.auto;
  renderFormActions();
  $('f-date').focus({ preventScroll: true });
  $('form-title').scrollIntoView({ block: 'center' });
}
function deleteRecord(id, index) {
  if (!confirm(t('confirm.deleteRec'))) return;
  records = records.filter((r) => r.id !== id);
  saveJSON(K.records, records);
  if (editingId === id) resetForm();
  renderLog();
  const rows = $('rec-tbody').rows;
  const next = rows[index] || rows[index - 1];
  (next?.querySelector('.mini-btn') || $('fl-month')).focus();
}
function autoAmount() {
  const amount = $('f-amount');
  if (amount.value && !amount.dataset.auto) return;
  const suggested = hourlyAmount($('f-service').value, $('f-hours').valueAsNumber);
  if (suggested !== null) {
    amount.value = suggested;
    amount.dataset.auto = 'true';
  } else if (amount.dataset.auto) {
    amount.value = '';
    delete amount.dataset.auto;
  }
}
function submitRecord(evt) {
  evt.preventDefault();
  const amount = $('f-amount').valueAsNumber;
  if (!Number.isFinite(amount) || amount < 0) return;
  const rec = {
    id: editingId || newRecordId(),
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
    if (i < 0) { resetForm(); return; }
    records[i] = rec;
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
  if ($('panel-log').classList.contains('is-active')) renderChart();
}

/* ================= data backup ================= */
function exportData() {
  const backup = {
    app: 'dar-desk', exportedAt: new Date().toISOString(), config, records,
    flow: flow || flowSample(), pomo: { ...pomo, remain: pomoLeft() },
  };
  downloadFile(JSON.stringify(backup, null, 2), 'dar-desk-backup-' + todayISO().replaceAll('-', '') + '.json', 'application/json');
}
let pendingImport;
function readJSONFile(file, errorKey, accept) {
  if (pendingImport?.readyState === FileReader.LOADING) pendingImport.abort();
  const reader = new FileReader();
  pendingImport = reader;
  reader.onloadend = () => { if (pendingImport === reader) pendingImport = null; };
  reader.onerror = () => alert(t(errorKey));
  reader.onload = () => {
    let data;
    try { data = JSON.parse(reader.result); }
    catch { alert(t(errorKey)); return; }
    accept(data);
  };
  reader.readAsText(file);
}

function importData(file) {
  readJSONFile(file, 'alert.importBad', (data) => {
    const rows = Array.isArray(data) ? data : data?.records;
    const imported = normalizeRecords(rows);
    const importedFlow = normalizeFlow(data?.flow);
    if (!Array.isArray(rows) || imported.length !== rows.length ||
        (data.flow != null && !importedFlow) ||
        (data.config != null && (typeof data.config !== 'object' || Array.isArray(data.config))) ||
        (data.pomo != null && (typeof data.pomo !== 'object' || Array.isArray(data.pomo)))) {
      alert(t('alert.importBad'));
      return;
    }
    if (!confirm(t('confirm.import'))) return;
    records = imported;
    resetForm();
    saveJSON(K.records, records);
    if (data.config) {
      applyLinkedInLegacyDefaults(data.config);
      config = normalizeConfig(data.config);
      selectedAddons.clear();
      invalidateProposal();
      saveJSON(K.config, config);
    }
    if (importedFlow) {
      flow = importedFlow;
      saveJSON(K.flow, flow);
    }
    if (data.pomo) {
      pomo = normalizePomo(data.pomo);
      pomo.running = false;
      pomo.endAt = null;
      pomoSave();
    }
    renderAll(!data.config);
  });
}
function clearData() {
  if (!confirm(t('confirm.clear'))) return;
  if (!confirm(t('confirm.clear2'))) return;
  records = [];
  resetForm();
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
  $('s-linkedin-profile').value = config.linkedinProfile || '';
}

function renderAddonEditor() {
  const box = $('s-addons');
  box.textContent = '';
  config.addons.forEach((a) => {
    const row = el('div', 'addon-editor-row');
    const inZh = document.createElement('input');
    inZh.className = 'input'; inZh.placeholder = t('s.addon.zh'); inZh.value = a.zh || ''; inZh.maxLength = 40;
    inZh.setAttribute('aria-label', t('s.addon.zh'));
    inZh.addEventListener('change', () => { a.zh = inZh.value.trim(); persistConfig(); });
    const inEn = document.createElement('input');
    inEn.className = 'input'; inEn.placeholder = t('s.addon.en'); inEn.value = a.en || ''; inEn.maxLength = 60;
    inEn.setAttribute('aria-label', t('s.addon.en'));
    inEn.addEventListener('change', () => { a.en = inEn.value.trim(); persistConfig(); });
    const inPrice = document.createElement('input');
    inPrice.className = 'input'; inPrice.type = 'number'; inPrice.min = '0'; inPrice.step = '1'; inPrice.value = a.price;
    inPrice.setAttribute('aria-label', t('s.addon.price'));
    inPrice.addEventListener('change', () => {
      if (!inPrice.validity.valid || inPrice.value === '') { inPrice.value = a.price; return; }
      a.price = inPrice.valueAsNumber;
      persistConfig();
    });
    const btnDel = el('button', 'mini-btn is-danger', '✕');
    btnDel.type = 'button';
    btnDel.title = t('act.delete');
    btnDel.setAttribute('aria-label', t('act.delete') + ' ' + addonName(a, lang));
    btnDel.addEventListener('click', () => {
      const next = row.nextElementSibling || row.previousElementSibling;
      config.addons.splice(config.addons.indexOf(a), 1);
      selectedAddons.delete(a);
      row.remove();
      persistConfig();
      (next?.querySelector('input') || $('s-addon-add')).focus();
    });
    row.appendChild(inZh); row.appendChild(inEn); row.appendChild(inPrice); row.appendChild(btnDel);
    box.appendChild(row);
  });
}
function persistConfig() {
  const saved = saveJSON(K.config, config);
  invalidateProposal();
  renderHome();
  renderQuote();
  return saved;
}

let savedTimer;
function saveSettings() {
  for (const input of document.querySelectorAll('#panel-settings input')) {
    if (!input.reportValidity()) return;
  }
  config.demoBase = Number($('s-demo-base').value) || 0;
  config.hourlyRate = Number($('s-rate').value) || 0;
  config.freeRate = Number($('s-free-rate').value) || 0;
  config.currency = ($('s-currency').value.trim() || 'US$').slice(0, 6);
  config.github = contactURL($('s-github').value);
  config.linkedin = contactURL($('s-linkedin').value);
  config.linkedinProfile = contactURL($('s-linkedin-profile').value);
  const saved = persistConfig();
  renderSettings();
  if (!editingId) autoAmount();
  renderLog();
  const flash = $('s-saved');
  clearTimeout(savedTimer);
  flash.classList.toggle('is-hidden', !saved);
  if (saved) savedTimer = setTimeout(() => flash.classList.add('is-hidden'), 1500);
}

/* ================= demo PoC: flow builder ================= */
let flow = null;
let flowFmt = 'mermaid';
let flowSaveTimer = null;
let mermaidPromise;
let previewVersion = 0;
let previewTimer;
const NODE_TYPES = ['start', 'task', 'decision', 'end'];

function flowSample() {
  const packs = {
    zh: { title: 'Demo 服務流程', steps: [['start', '想法'], ['task', '確認範圍與報價'], ['decision', '範圍確認？'], ['task', '建立 Demo／PoC'], ['task', '交付程式碼與說明'], ['end', '結案']] },
    'zh-Hans': { title: 'Demo 服务流程', steps: [['start', '想法'], ['task', '确认范围与报价'], ['decision', '范围确认？'], ['task', '建立 Demo／PoC'], ['task', '交付代码与说明'], ['end', '结案']] },
    en: { title: 'Demo service flow', steps: [['start', 'Idea'], ['task', 'Confirm scope & quote'], ['decision', 'Scope agreed?'], ['task', 'Build the demo'], ['task', 'Hand-off & notes'], ['end', 'Done']] },
    ja: { title: 'デモ提供フロー', steps: [['start', 'アイデア'], ['task', '範囲と見積の確認'], ['decision', '範囲合意？'], ['task', 'デモを構築'], ['task', '納品と説明'], ['end', '完了']] },
  };
  const p = packs[lang] || packs.zh;
  const ids = ['n1', 'n2', 'n3', 'n4', 'n5', 'n6'];
  const nodes = p.steps.map(([type, label], i) => {
    const n = { id: ids[i] || 'n' + (i + 1), type, label, next: '', yes: '', no: '' };
    return n;
  });
  nodes[0].next = nodes[1] ? nodes[1].id : '';
  nodes[1].next = nodes[2] ? nodes[2].id : '';
  if (nodes[2]) { nodes[2].yes = nodes[3] ? nodes[3].id : ''; nodes[2].no = nodes[1].id; }
  if (nodes[3]) nodes[3].next = nodes[4] ? nodes[4].id : '';
  if (nodes[4]) nodes[4].next = nodes[5] ? nodes[5].id : '';
  return { title: p.title, nodes };
}
function normalizeFlow(value) {
  if (!Array.isArray(value?.nodes) || !value.nodes.length) return null;
  const ids = new Set();
  const nodes = [];
  for (const n of value.nodes) {
    if (!NODE_TYPES.includes(n?.type)) return null;
    const id = typeof n.id === 'string' || typeof n.id === 'number' ? String(n.id) : '';
    if (!id.trim() || ids.has(id)) return null;
    ids.add(id);
    const node = { id, type: n.type, label: typeof n.label === 'string' ? n.label : '' };
    for (const key of ['next', 'yes', 'no']) {
      const target = n[key] ?? '';
      if (typeof target !== 'string' && typeof target !== 'number') return null;
      node[key] = String(target);
    }
    nodes.push(node);
  }
  return { title: typeof value.title === 'string' ? value.title : '', nodes };
}

function flushFlow() {
  if (flowSaveTimer === null) return;
  clearTimeout(flowSaveTimer);
  flowSaveTimer = null;
  saveJSON(K.flow, flow);
}
function saveFlow() {
  clearTimeout(flowSaveTimer);
  flowSaveTimer = setTimeout(flushFlow, 250);
}

function flowEdges(nodes) {
  const out = [];
  for (const n of nodes) {
    if (n.type === 'decision') {
      if (n.yes) out.push({ from: n.id, to: n.yes, label: t('demo.yes') });
      if (n.no) out.push({ from: n.id, to: n.no, label: t('demo.no') });
    } else if (n.type !== 'end' && n.next) {
      out.push({ from: n.id, to: n.next, label: '' });
    }
  }
  const ids = new Set(nodes.map((n) => n.id));
  return out.filter((e) => ids.has(e.to));
}

function renderFlowEditor() {
  if (!flow) flow = flowSample();
  $('flow-title').value = flow.title || '';
  const box = $('flow-nodes');
  box.textContent = '';
  const others = (selfId) => {
    const frag = document.createDocumentFragment();
    const optNone = document.createElement('option');
    optNone.value = ''; optNone.textContent = t('demo.none');
    frag.appendChild(optNone);
    flow.nodes.forEach((n) => {
      if (n.id === selfId) return;
      const o = document.createElement('option');
      o.value = n.id; o.textContent = (n.label || n.id);
      frag.appendChild(o);
    });
    return frag;
  };
  flow.nodes.forEach((n, index) => {
    const row = el('div', 'flow-row');
    row.dataset.id = n.id;

    const typeSel = document.createElement('select');
    typeSel.className = 'input input-sm flow-f-type';
    typeSel.setAttribute('aria-label', t('demo.nodeType') + ' ' + (index + 1));
    NODE_TYPES.forEach((tp) => {
      const o = document.createElement('option');
      o.value = tp; o.textContent = t('nt.' + tp);
      if (n.type === tp) o.selected = true;
      typeSel.appendChild(o);
    });
    typeSel.addEventListener('change', () => {
      const target = n.type === 'decision' ? n.yes || n.no : n.next;
      n.type = typeSel.value;
      n.next = n.type === 'start' || n.type === 'task' ? target : '';
      n.yes = n.type === 'decision' ? target : '';
      n.no = '';
      saveFlow();
      renderFlowEditor();
      box.children[index].querySelector('.flow-f-type').focus();
    });

    const labelIn = document.createElement('input');
    labelIn.className = 'input flow-f-label';
    labelIn.value = n.label || '';
    labelIn.maxLength = 60;
    labelIn.placeholder = t('demo.nodeLabel');
    labelIn.setAttribute('aria-label', t('demo.nodeLabel') + ' ' + (index + 1));
    labelIn.addEventListener('input', () => {
      n.label = labelIn.value.trim();
      for (const option of box.querySelectorAll('.flow-next option')) {
        if (option.value === n.id) option.textContent = n.label || n.id;
      }
      onFlowEdited();
    });

    const nextWrap = el('div', 'flow-next');
    const mkNext = (key, textKey) => {
      const wrap = el('label', 'flow-next-item');
      wrap.appendChild(el('span', 'flow-next-label', t(textKey)));
      const sel = document.createElement('select');
      sel.className = 'input input-sm flow-f-' + key;
      sel.appendChild(others(n.id));
      if (n[key] && ![...sel.options].some((o) => o.value === n[key])) {
        sel.add(new Option(n[key], n[key]));
      }
      sel.value = n[key];
      sel.addEventListener('change', () => { n[key] = sel.value; onFlowEdited(); });
      wrap.appendChild(sel);
      return wrap;
    };
    if (n.type === 'decision') {
      nextWrap.appendChild(mkNext('yes', 'demo.nextYes'));
      nextWrap.appendChild(mkNext('no', 'demo.nextNo'));
    } else if (n.type !== 'end') {
      nextWrap.appendChild(mkNext('next', 'demo.next'));
    }

    const btnDel = el('button', 'mini-btn is-danger flow-del', '✕');
    btnDel.type = 'button';
    btnDel.title = t('act.delete');
    btnDel.setAttribute('aria-label', t('act.delete') + ' ' + (index + 1));
    btnDel.disabled = flow.nodes.length <= 1;
    btnDel.addEventListener('click', () => {
      flow.nodes = flow.nodes.filter((x) => x.id !== n.id);
      flow.nodes.forEach((x) => {
        if (x.next === n.id) x.next = '';
        if (x.yes === n.id) x.yes = '';
        if (x.no === n.id) x.no = '';
      });
      saveFlow();
      renderFlowEditor();
      (box.children[index] || box.lastElementChild).querySelector('.flow-f-label').focus();
    });

    row.appendChild(typeSel);
    row.appendChild(labelIn);
    row.appendChild(nextWrap);
    row.appendChild(btnDel);
    box.appendChild(row);
  });
  renderFlowOutput();
}

function onFlowEdited() {
  saveFlow();
  renderFlowOutput(true);
}

function flowWarnings() {
  const warns = [];
  if (!flow.nodes.some((n) => n.type === 'start')) warns.push(t('demo.noStart'));
  const ids = new Set(flow.nodes.map((n) => n.id));
  for (const n of flow.nodes) {
    const targets = n.type === 'decision' ? [n.yes, n.no] : (n.type === 'end' ? [] : [n.next]);
    for (const to of targets) {
      if (to && !ids.has(to)) warns.push(t('demo.wBadTarget') + (n.label || n.id) + ' → ' + to);
    }
    if (targets.some((to) => !to)) {
      warns.push(t('demo.wNoNext') + (n.label || n.id));
    }
  }
  return warns.slice(0, 5);
}
function renderFlowWarnings() {
  const box = $('flow-warnings');
  box.textContent = '';
  const list = flowWarnings();
  list.forEach((w) => box.appendChild(el('div', null, '⚠ ' + w)));
  box.classList.toggle('is-hidden', list.length === 0);
}

function mermaidEsc(s) { return String(s).replace(/"/g, "'").replace(/\s+/g, ' ').trim(); }
function xmlEsc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;'); }
function csvEsc(s) { return '"' + String(s == null ? '' : s).replace(/"/g, '""') + '"'; }

// Imported IDs can be Mermaid keywords or collide with draw.io's root and edge IDs.
function diagramIds(nodes) {
  const alias = nodes.some((n) => !/^n[a-z0-9_]+$/i.test(n.id));
  return new Map(nodes.map((n, index) => [n.id, alias ? 'n' + (index + 1) : n.id]));
}

function genMermaid(nodes) {
  const ids = diagramIds(nodes);
  const lines = ['flowchart TD'];
  for (const n of nodes) {
    const lab = mermaidEsc(n.label || n.id);
    const id = ids.get(n.id);
    if (n.type === 'decision') lines.push('    ' + id + '{"' + lab + '"}');
    else if (n.type === 'start' || n.type === 'end') lines.push('    ' + id + '(["' + lab + '"])');
    else lines.push('    ' + id + '["' + lab + '"]');
  }
  for (const e of flowEdges(nodes)) {
    lines.push('    ' + ids.get(e.from) + ' -->' + (e.label ? '|"' + mermaidEsc(e.label) + '"|' : '') + ' ' + ids.get(e.to));
  }
  return lines.join('\n');
}

const DRAWIO_STYLES = {
  start: 'ellipse;whiteSpace=wrap;html=1;fillColor=#d5e8d4;strokeColor=#82b366;',
  end: 'ellipse;whiteSpace=wrap;html=1;fillColor=#f8cecc;strokeColor=#b85450;',
  task: 'rounded=1;whiteSpace=wrap;html=1;fillColor=#dae8fc;strokeColor=#6c8ebf;',
  decision: 'rhombus;whiteSpace=wrap;html=1;fillColor=#fff2cc;strokeColor=#d6b656;',
};

function genDrawio(nodes) {
  const ids = diagramIds(nodes);
  const edges = flowEdges(nodes);
  const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));
  const incoming = new Set(edges.map((e) => e.to));
  const depth = new Map();
  const roots = nodes.filter((n) => !incoming.has(n.id));
  const queue = (roots.length ? roots : nodes.slice(0, 1)).map((n) => [n, 0]);
  while (queue.length) {
    const [n, d] = queue.shift();
    if (!n || depth.has(n.id)) continue;
    depth.set(n.id, d);
    for (const e of edges.filter((x) => x.from === n.id)) {
      if (byId[e.to] && !depth.has(e.to)) queue.push([byId[e.to], d + 1]);
    }
  }
  const cols = new Map();
  const pos = new Map();
  for (const n of nodes) {
    const d = depth.get(n.id) || 0;
    const c = cols.get(d) || 0;
    pos.set(n.id, { x: 40 + c * 220, y: 40 + d * 130 });
    cols.set(d, c + 1);
  }
  const out = [];
  out.push('<?xml version="1.0" encoding="UTF-8"?>');
  out.push('<mxfile host="dar-desk" type="device">');
  out.push('  <diagram id="flow" name="Flow">');
  out.push('    <mxGraphModel dx="0" dy="0" grid="1" gridSize="10" guides="1" tooltips="1" connect="1" arrows="1" fold="1" page="1" pageScale="1" pageWidth="1169" pageHeight="826" math="0" shadow="0">');
  out.push('      <root>');
  out.push('        <mxCell id="0"/>');
  out.push('        <mxCell id="1" parent="0"/>');
  for (const n of nodes) {
    const p = pos.get(n.id);
    const h = n.type === 'decision' ? 80 : 60;
    out.push('        <mxCell id="' + ids.get(n.id) + '" value="' + xmlEsc(n.label || n.id) + '" style="' + DRAWIO_STYLES[n.type] + '" vertex="1" parent="1">');
    out.push('          <mxGeometry x="' + p.x + '" y="' + p.y + '" width="160" height="' + h + '" as="geometry"/>');
    out.push('        </mxCell>');
  }
  edges.forEach((e, i) => {
    out.push('        <mxCell id="e' + (i + 1) + '" value="' + xmlEsc(e.label) + '" style="edgeStyle=orthogonalEdgeStyle;rounded=1;html=1;endArrow=classic;endFill=1;" edge="1" parent="1" source="' + ids.get(e.from) + '" target="' + ids.get(e.to) + '">');
    out.push('          <mxGeometry relative="1" as="geometry"/>');
    out.push('        </mxCell>');
  });
  out.push('      </root>');
  out.push('    </mxGraphModel>');
  out.push('  </diagram>');
  out.push('</mxfile>');
  return out.join('\n');
}

function genCsv(nodes) {
  const rows = [['id', 'type', 'label', 'next', 'yes', 'no'].map(csvEsc).join(',')];
  for (const n of nodes) rows.push([n.id, n.type, n.label || '', n.next || '', n.yes || '', n.no || ''].map(csvEsc).join(','));
  return rows.join('\n');
}

function genMd(nodes, title) {
  const mermaid = genMermaid(nodes);
  const lines = ['# ' + (title || 'Flow'), '', '_Generated by Dar Desk flow PoC · ' + todayISO() + '_', '', '```mermaid', mermaid, '```', '',
    '| ' + [t('demo.nodeLabel'), t('demo.nodeType'), t('demo.next'), t('demo.nextYes'), t('demo.nextNo')].join(' | ') + ' |',
    '| --- | --- | --- | --- | --- |'];
  for (const n of nodes) {
    lines.push('| ' + [n.label || n.id, t('nt.' + n.type), n.next || '—', n.yes || '—', n.no || '—']
      .map((s) => s.replace(/\|/g, '\\|').replace(/[\r\n]+/g, ' ')).join(' | ') + ' |');
  }
  lines.push('', '> ' + t('demo.note'));
  return lines.join('\n');
}

function flowText() {
  if (!flow || !flow.nodes.length) return '';
  if (flowFmt === 'json') return JSON.stringify({ title: flow.title, nodes: flow.nodes }, null, 2);
  if (flowFmt === 'xml') return genDrawio(flow.nodes);
  if (flowFmt === 'csv') return genCsv(flow.nodes);
  if (flowFmt === 'md') return genMd(flow.nodes, flow.title);
  return genMermaid(flow.nodes);
}
const FLOW_EXT = { mermaid: 'mmd', json: 'json', xml: 'xml', csv: 'csv', md: 'md' };

function cancelFlowPreview() {
  clearTimeout(previewTimer);
  previewVersion++;
  $('flow-render').removeAttribute('aria-busy');
}

async function renderFlowPreview(text, version) {
  const box = $('flow-render');
  try {
    if (!mermaidPromise) {
      mermaidPromise = import('https://cdn.jsdelivr.net/npm/mermaid@11/dist/mermaid.esm.min.mjs')
        .catch((err) => { mermaidPromise = null; throw err; });
    }
    const { default: mermaid } = await mermaidPromise;
    if (version !== previewVersion) return;
    const dark = theme === 'dark' || (theme === 'auto' && darkScheme?.matches);
    mermaid.initialize({ startOnLoad: false, theme: dark ? 'dark' : 'neutral' });
    const { svg } = await mermaid.render('flowgraph-' + version, text);
    if (version !== previewVersion) return;
    const doc = new DOMParser().parseFromString(svg, 'image/svg+xml');
    if (doc.documentElement.localName !== 'svg' || doc.querySelector('parsererror')) throw new Error('Invalid SVG');
    box.replaceChildren(doc.documentElement);
  } catch {
    if (version === previewVersion) box.replaceChildren(el('div', 'fine', t('demo.renderFail')));
  } finally {
    if (version === previewVersion) box.removeAttribute('aria-busy');
  }
}

function renderFlowOutput(debounce = false) {
  cancelFlowPreview();
  renderFlowWarnings();
  const text = flowText();
  $('flow-out').value = text;
  const box = $('flow-render');
  box.classList.toggle('is-hidden', flowFmt !== 'mermaid');
  if (flowFmt !== 'mermaid') { box.replaceChildren(); return; }
  if (!$('panel-demo').classList.contains('is-active')) return;
  box.setAttribute('aria-busy', 'true');
  if (debounce) previewTimer = setTimeout(renderFlowPreview, 150, text, previewVersion);
  else renderFlowPreview(text, previewVersion);
}

function flowDownload() {
  const name = 'flow-' + todayISO().replaceAll('-', '') + '.' + FLOW_EXT[flowFmt];
  const type = flowFmt === 'xml' ? 'application/xml' : flowFmt === 'json' ? 'application/json' : 'text/plain';
  downloadFile($('flow-out').value, name, type);
}
function importFlow(file) {
  readJSONFile(file, 'demo.importBad', (data) => {
    const imported = normalizeFlow(data);
    if (!imported) { alert(t('demo.importBad')); return; }
    flow = imported;
    saveJSON(K.flow, flow);
    renderFlowEditor();
  });
}

/* ================= demo PoC: pomodoro ================= */
function pomoMinutes(value, mode) {
  const work = mode === 'work';
  const parsed = typeof value === 'string' && value.trim() ? Number(value) : value;
  const minutes = Number.isFinite(parsed) ? parsed : (work ? 25 : 5);
  return Math.min(work ? 180 : 60, Math.max(1, Math.round(minutes)));
}

function normalizePomo(value) {
  const mode = value.mode === 'break' ? 'break' : 'work';
  const workMin = pomoMinutes(value.workMin, 'work');
  const breakMin = pomoMinutes(value.breakMin, 'break');
  const duration = (mode === 'work' ? workMin : breakMin) * 60;
  const remain = Math.min(duration, nonnegative(value.remain, duration));
  const running = value.running === true && Number.isFinite(value.endAt) &&
    value.endAt > 0 && value.endAt <= Date.now() + duration * 1000;
  return { mode, workMin, breakMin, remain, running, endAt: running ? value.endAt : null,
    sessions: Math.floor(nonnegative(value.sessions)) };
}

let pomo = normalizePomo(loadJSON(K.pomo, {}));
let pomoTimer = null;

function pomoDurMin() { return pomo.mode === 'work' ? pomo.workMin : pomo.breakMin; }
function pomoSave() { saveJSON(K.pomo, pomo); }
function pomoFmt(sec) {
  const whole = Math.ceil(sec);
  const m = Math.floor(whole / 60), s = whole % 60;
  return String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
}
function pomoLeft() { return pomo.running ? Math.max(0, (pomo.endAt - Date.now()) / 1000) : pomo.remain; }
function pomoComplete() {
  if (pomo.mode === 'work') { pomo.sessions += 1; pomo.mode = 'break'; }
  else pomo.mode = 'work';
  pomoReset();
  $('pomo-mode').textContent = t('pomo.done') + ' · ' + $('pomo-mode').textContent;
}
function pomoTick() {
  if (!pomo.running) return;
  const left = pomoLeft();
  if (left <= 0) { pomoComplete(); return; }
  $('pomo-time').textContent = pomoFmt(left);
}
function renderPomo() {
  $('pomo-work-min').value = pomo.workMin;
  $('pomo-break-min').value = pomo.breakMin;
  $('pomo-work-min').disabled = pomo.running && pomo.mode === 'work';
  $('pomo-break-min').disabled = pomo.running && pomo.mode === 'break';
  $('pomo-sessions').textContent = String(pomo.sessions);
  $('pomo-mode').textContent = t(pomo.mode === 'work' ? 'pomo.work' : 'pomo.break');
  $('pomo-start').textContent = pomo.running ? t('pomo.pause') : t('pomo.start');
  if (pomo.running) {
    if (pomoTimer === null) pomoTimer = setInterval(pomoTick, 500);
    pomoTick();
  } else {
    clearInterval(pomoTimer);
    pomoTimer = null;
    $('pomo-time').textContent = pomoFmt(pomo.remain);
  }
}
function pomoToggle() {
  if (pomo.running) {
    pomo.remain = pomoLeft();
    if (pomo.remain <= 0) { pomoComplete(); return; }
    pomo.running = false;
    pomo.endAt = null;
  } else {
    if (pomo.remain <= 0) pomo.remain = pomoDurMin() * 60;
    pomo.endAt = Date.now() + pomo.remain * 1000;
    pomo.running = true;
  }
  pomoSave();
  renderPomo();
}
function pomoReset() {
  pomo.remain = pomoDurMin() * 60;
  pomo.running = false;
  pomo.endAt = null;
  pomoSave();
  renderPomo();
}

/* ================= render all & init ================= */
function renderAll(keepSettings = false) {
  renderHome();
  renderQuote();
  if (!keepSettings) renderSettings();
  renderAddonEditor();
  renderLog();
  if ($('panel-demo').classList.contains('is-active')) renderFlowEditor();
  renderPomo();
}

function init() {
  applyI18n();

  // tabs and radio groups
  document.querySelectorAll('[role="tablist"], [role="radiogroup"]').forEach(setupButtonGroup);
  document.querySelectorAll('.tab').forEach((b) => b.addEventListener('click', () => switchTab(b.dataset.tab)));
  document.querySelectorAll('[data-nav]').forEach((b) => b.addEventListener('click', (e) => {
    e.preventDefault();
    const target = b.dataset.nav;
    if (target === 'quote' && b.dataset.svc) setQuoteService(b.dataset.svc);
    switchTab(target);
    $('tab-' + target).focus();
  }));

  // top controls
  $('lang-select').addEventListener('change', () => {
    lang = LANGS.includes($('lang-select').value) ? $('lang-select').value : 'zh';
    saveJSON(K.lang, lang);
    applyI18n();
    renderAll(true);
  });
  $('btn-theme').addEventListener('click', () => {
    theme = theme === 'auto' ? 'light' : theme === 'light' ? 'dark' : 'auto';
    saveJSON(K.theme, theme);
    applyTheme();
    if ($('panel-demo').classList.contains('is-active')) renderFlowOutput();
  });
  darkScheme?.addEventListener?.('change', () => {
    if (theme === 'auto' && $('panel-demo').classList.contains('is-active')) renderFlowOutput();
  });

  // quote
  function setQuoteService(svc) {
    if (quoteService === svc) return;
    quoteService = svc;
    if (!proposalLanguageChosen) quoteOutlang = svc === 'demo' ? 'en' : 'zh';
    invalidateProposal();
    renderQuote();
  }
  document.querySelectorAll('[data-qsvc]').forEach((b) => b.addEventListener('click', () => setQuoteService(b.dataset.qsvc)));
  $('q-outlang').addEventListener('change', () => {
    quoteOutlang = $('q-outlang').value;
    proposalLanguageChosen = true;
    invalidateProposal();
  });
  $('q-hours').addEventListener('input', () => { invalidateProposal(); renderQuoteSummary(); });
  $('q-generate').addEventListener('click', generateProposal);
  $('q-copy').addEventListener('click', () => copyOutput($('q-output'), $('q-copy')));
  $('q-download').addEventListener('click', () => {
    downloadFile($('q-output').value, 'proposal-' + todayISO().replaceAll('-', '') + '.md', 'text/markdown');
  });

  // log form
  $('rec-form').addEventListener('submit', submitRecord);
  $('f-cancel').addEventListener('click', () => { resetForm(); $('f-date').focus(); });
  $('f-amount').addEventListener('input', () => { delete $('f-amount').dataset.auto; });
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
    persistConfig();
    renderAddonEditor();
    $('s-addons').lastElementChild.querySelector('input').focus();
  });
  $('s-save').addEventListener('click', saveSettings);

  // demo: flow PoC
  flow = normalizeFlow(loadJSON(K.flow, null));
  window.addEventListener('pagehide', () => {
    flushFlow();
    cancelFlowPreview();
  });
  window.addEventListener('pageshow', (e) => {
    if (e.persisted && $('panel-demo').classList.contains('is-active')) renderFlowOutput();
  });
  $('flow-title').addEventListener('input', () => {
    flow.title = $('flow-title').value.trim();
    onFlowEdited();
  });
  document.querySelectorAll('#flow-fmt .fmt-btn').forEach((b) => b.addEventListener('click', () => {
    flowFmt = b.dataset.fmt;
    selectButton($('flow-fmt'), b);
    renderFlowOutput();
  }));
  $('flow-add').addEventListener('click', () => {
    const id = 'n' + Date.now().toString(36).slice(-4) + Math.random().toString(36).slice(2, 5);
    flow.nodes.push({ id, type: 'task', label: '', next: '', yes: '', no: '' });
    saveFlow();
    renderFlowEditor();
    $('flow-nodes').lastElementChild.querySelector('.flow-f-label').focus();
  });
  $('flow-sample').addEventListener('click', () => { flow = flowSample(); saveFlow(); renderFlowEditor(); });
  $('flow-clear').addEventListener('click', () => {
    if (!confirm(t('demo.clearConfirm'))) return;
    flow = { title: '', nodes: [{ id: 'n1', type: 'start', label: t('nt.start'), next: '', yes: '', no: '' }] };
    saveFlow();
    renderFlowEditor();
  });
  $('flow-copy').addEventListener('click', () => copyOutput($('flow-out'), $('flow-copy')));
  $('flow-dl').addEventListener('click', flowDownload);
  $('flow-import').addEventListener('click', () => $('flow-file').click());
  $('flow-file').addEventListener('change', (e) => {
    if (e.target.files && e.target.files[0]) importFlow(e.target.files[0]);
    e.target.value = '';
  });

  // demo: pomodoro PoC
  $('pomo-start').addEventListener('click', pomoToggle);
  $('pomo-reset').addEventListener('click', pomoReset);
  for (const mode of ['work', 'break']) {
    const input = $('pomo-' + mode + '-min');
    input.addEventListener('change', () => {
      pomo[mode + 'Min'] = pomoMinutes(input.valueAsNumber, mode);
      if (pomo.mode === mode && !pomo.running) pomo.remain = pomoDurMin() * 60;
      pomoSave();
      renderPomo();
    });
  }
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { flushFlow(); return; }
    pomoTick();
    if ($('panel-log').classList.contains('is-active')) { renderTiles(); renderChart(); }
  });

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
