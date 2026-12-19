/* =========================================================
   GÓC HỌC TẬP — logic ứng dụng (không cần cài đặt, chạy trực tiếp)
   Dữ liệu tiến độ / ghi chú / bài làm được lưu trong localStorage.

   Luồng học (giống các nền tảng học lập trình):
   - Mỗi chặng là một "chương" gồm các mục theo thứ tự: Video → Bài tập → … → Trắc nghiệm ôn tập
   - Học tuần tự: mục sau chỉ mở khi mục trước đã hoàn thành (có thể tắt trong Tài nguyên)
   - Video: đánh dấu đã xem · Bài tập code: qua hết bài kiểm tra · Bài tập dự án: tự kiểm tra đủ các yêu cầu
   - Trắc nghiệm: đúng ≥ 70% số câu
   ========================================================= */
(() => {
  'use strict';

  const C = window.COURSE;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const pad = n => String(n).padStart(2, '0');
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const norm = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd').toLowerCase();
  const isMobile = () => matchMedia('(max-width: 900px)').matches;

  /* ---------- Biểu tượng (SVG nét mảnh) ---------- */
  const ICONS = {
    home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M10 21v-6h4v6"/>',
    route: '<circle cx="6" cy="19" r="2.5"/><path d="M8.5 19h8a3.5 3.5 0 0 0 0-7h-9a3.5 3.5 0 0 1 0-7h8"/><circle cx="18" cy="5" r="2.5"/>',
    note: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h5"/>',
    folder: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
    timer: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2M9 2h6"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    checkc: '<circle cx="12" cy="12" r="9"/><path d="m8 12.5 2.8 2.8L16.5 9.5"/>',
    star: '<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3 6.4 20.2l1.1-6.2L3 9.6l6.2-.9z"/>',
    left: '<path d="m15 18-6-6 6-6"/>',
    right: '<path d="m9 18 6-6-6-6"/>',
    down: '<path d="m6 9 6 6 6-6"/>',
    arrowL: '<path d="M19 12H5m6-6-6 6 6 6"/>',
    arrowR: '<path d="M5 12h14m-6-6 6 6-6 6"/>',
    external: '<path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
    download: '<path d="M12 3v12m0 0-4-4m4 4 4-4M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/>',
    upload: '<path d="M12 15V3m0 0L8 7m4-4 4 4M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    play: '<path d="M8 5v14l11-7z" fill="currentColor" stroke="none"/>',
    playc: '<circle cx="12" cy="12" r="9"/><path d="m10 8.5 5.5 3.5-5.5 3.5z"/>',
    pause: '<path d="M8 5h3v14H8zM13 5h3v14h-3z" fill="currentColor" stroke="none"/>',
    reset: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
    flame: '<path d="M12 22c4 0 7-2.7 7-7 0-3-2-5.5-3.5-7-.3 2-1.5 3-2.5 3 0-3-1.5-6-4-8 .2 3-1.6 5-3 6.6C4.6 11.2 5 13 5 15c0 4.3 3 7 7 7z"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
    box: '<path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="m3 8 9 5 9-5M12 13v8"/>',
    video: '<rect x="3" y="5" width="13" height="14" rx="2"/><path d="m16 10 5-3v10l-5-3"/>',
    trophy: '<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3"/>',
    pencil: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
    code: '<path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/>',
    bulb: '<path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z"/>',
    eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    lock: '<rect x="4.5" y="11" width="15" height="10" rx="2"/><path d="M8 11V7.5a4 4 0 0 1 8 0V11"/>',
    bookmark: '<path d="M6 3h12v18l-6-4-6 4z"/>',
    panel: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M15 4v16"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
    list: '<path d="M9 6h12M9 12h12M9 18h12M4 6h.01M4 12h.01M4 18h.01"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 8h.01M11 12h1v5h1"/>',
    ban: '<circle cx="12" cy="12" r="9"/><path d="m5.6 5.6 12.8 12.8"/>',
    help: '<circle cx="12" cy="12" r="9"/><path d="M9.2 9a3 3 0 0 1 5.8 1c0 2-3 2.4-3 4.5M12 17.5h.01"/>',
    diamond: '<path d="M12 3 21 12 12 21 3 12z"/>',
    terminal: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="m7 9 3 3-3 3M13 15h4"/>',
    file: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6"/>',
  };
  const icon = (name, size = 18) =>
    `<svg class="i" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name]}</svg>`;

  /* =========================================================
     CHỈ MỤC DỮ LIỆU
     ========================================================= */
  const LESSONS = [];
  C.modules.forEach((m, i) => {
    m.index = i + 1;
    m.lessons.forEach(l => { l.module = m; LESSONS.push(l); });
  });
  LESSONS.sort((a, b) => a.n - b.n);
  const byN = new Map(LESSONS.map(l => [l.n, l]));
  const TOTAL = LESSONS.length;
  const modById = id => C.modules.find(m => m.id === id);

  const EX = window.EXERCISES || {};
  const TASKS = new Map();
  C.modules.forEach(m => {
    if (!EX[m.id]) return;
    m.ex = EX[m.id];
    m.ex.tasks.forEach(t => TASKS.set(t.id, { t, m }));
  });
  const ALL_TASKS = [...TASKS.values()];
  const LEVEL = { 'Dễ': 'easy', 'Vừa': 'mid', 'Khó': 'hard' };
  const FILE_BY_MOD = { m2: 'terminal.sh', m4: 'views/home.pug', m9: 'src/index.ts' };
  const taskKind = t => (t.dom ? 'html' : t.tests ? 'js' : 'self');
  const taskFile = (t, m) => t.file || (t.dom ? 'index.html' : FILE_BY_MOD[m.id] || 'bai-lam.js');

  /* Giáo trình: mỗi chương = video theo thứ tự, bài tập chèn ngay sau buổi cuối cùng nó dùng tới,
     trắc nghiệm ôn tập ở cuối chương */
  const ITEMS = [];
  const itemById = new Map();
  C.modules.forEach(m => {
    const after = {};
    (m.ex ? m.ex.tasks : []).forEach(t => {
      const own = t.lessons.filter(n => m.lessons.some(l => l.n === n));
      const k = own.length ? Math.max(...own) : m.lessons[m.lessons.length - 1].n;
      (after[k] ||= []).push(t);
    });
    const items = [];
    m.lessons.forEach(l => {
      items.push({ type: 'video', id: 'v' + l.n, lesson: l, title: l.title });
      (after[l.n] || []).forEach(t => items.push({ type: 'task', id: 't-' + t.id, task: t, title: t.title }));
    });
    if (m.ex && m.ex.quiz.length) items.push({ type: 'quiz', id: 'q-' + m.id, title: 'Ôn tập: ' + m.title });
    items.forEach((it, i) => {
      it.module = m; it.no = `${m.index}.${i + 1}`; it.idx = ITEMS.length;
      ITEMS.push(it); itemById.set(it.id, it);
    });
    m.items = items;
  });

  /* =========================================================
     LƯU TRỮ
     ========================================================= */
  const KEY = 'goc-hoc-tap:v1';
  const fresh = () => ({
    name: 'Hùng', goal: 60, sequential: true, preserveLog: false,
    done: {}, notes: {}, marks: {}, saved: {}, log: {}, last: null, cur: null, vsel: {},
    quiz: {}, tasks: {}, code: {}, checks: {},
  });
  let S = load();
  function load() {
    try { return { ...fresh(), ...JSON.parse(localStorage.getItem(KEY) || '{}') }; }
    catch { return fresh(); }
  }
  const save = () => localStorage.setItem(KEY, JSON.stringify(S));

  /* =========================================================
     THỐNG KÊ & TRẠNG THÁI
     ========================================================= */
  const dkey = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const doneDays = () => {
    const map = {};
    const add = t => { if (!t) return; const k = dkey(new Date(t)); map[k] = (map[k] || 0) + 1; };
    Object.values(S.done).forEach(add);
    Object.values(S.tasks).forEach(add);
    Object.values(S.quiz).forEach(q => add(q && q.at));
    return map;
  };
  const isActiveDay = (k, dd) => (S.log[k] || 0) >= 60 || !!dd[k];
  function streak() {
    const dd = doneDays();
    const d = new Date();
    let s = 0;
    if (!isActiveDay(dkey(d), dd)) d.setDate(d.getDate() - 1); // hôm nay chưa học vẫn giữ chuỗi
    while (isActiveDay(dkey(d), dd)) { s++; d.setDate(d.getDate() - 1); }
    return s;
  }
  const fmtDur = sec => {
    const m = Math.floor((sec || 0) / 60);
    if (m < 60) return `${m} phút`;
    const h = Math.floor(m / 60), r = m % 60;
    return r ? `${h} giờ ${r} phút` : `${h} giờ`;
  };
  const todaySec = () => S.log[dkey()] || 0;
  const totalSec = () => Object.values(S.log).reduce((a, b) => a + b, 0);

  const isDone = n => !!S.done[n];
  const isMarked = n => !!S.marks[n];
  const modStat = m => {
    const d = m.lessons.filter(l => isDone(l.n)).length;
    return { d, t: m.lessons.length, p: Math.round((d / m.lessons.length) * 100) };
  };
  const tasksDone = () => ALL_TASKS.filter(x => S.tasks[x.t.id]).length;
  const exStat = m => {
    const ex = m.ex || { quiz: [], tasks: [] };
    const q = S.quiz[m.id];
    const d = ex.tasks.filter(t => S.tasks[t.id]).length;
    const units = ex.tasks.length + (ex.quiz.length ? 1 : 0);
    const score = d + (q && ex.quiz.length ? q.best / ex.quiz.length : 0);
    return { qTotal: ex.quiz.length, qBest: q ? q.best : null, tDone: d, tTotal: ex.tasks.length, p: units ? Math.round((score / units) * 100) : 0 };
  };

  const QUIZ_PASS = 0.7;
  const quizNeed = m => Math.ceil(m.ex.quiz.length * QUIZ_PASS);
  const quizPassed = m => { const q = S.quiz[m.id]; return !!(q && m.ex && q.best >= quizNeed(m)); };
  const itemDone = it => (it.type === 'video' ? isDone(it.lesson.n) : it.type === 'task' ? !!S.tasks[it.task.id] : quizPassed(it.module));
  const itemUnlocked = it => !S.sequential || it.idx === 0 || itemDone(it) || itemDone(ITEMS[it.idx - 1]);
  const itemsDone = () => ITEMS.filter(itemDone).length;
  const pct = () => Math.round((itemsDone() / ITEMS.length) * 100);
  function resumeItem() {
    const c = itemById.get(S.cur);
    if (c && !itemDone(c) && itemUnlocked(c)) return c;
    return ITEMS.find(it => !itemDone(it) && itemUnlocked(it)) || null;
  }
  const isSaved = it => (it.type === 'video' ? !!S.marks[it.lesson.n] : !!S.saved[it.id]);
  const noteKey = it => (it.type === 'video' ? String(it.lesson.n) : it.id);
  const typeIcon = it => (it.type === 'video' ? 'playc' : it.type === 'task' ? 'pencil' : 'help');
  const typeLabel = it =>
    it.type === 'video' ? `Video · ${it.lesson.videos[0].mb} MB${it.lesson.videos.length > 1 ? ` · ${it.lesson.videos.length} bản` : ''}`
      : it.type === 'task' ? `Bài tập · ${it.task.level}${taskKind(it.task) !== 'self' ? ' · chấm tự động' : ''}`
        : `Trắc nghiệm · ${it.module.ex.quiz.length} câu`;

  const preview = id => `https://drive.google.com/file/d/${id}/preview`;
  const viewUrl = id => `https://drive.google.com/file/d/${id}/view`;

  /* =========================================================
     THÀNH PHẦN DÙNG CHUNG
     ========================================================= */
  const tagList = tags => `<span class="tags">${tags.map(t => `<span class="tag">${esc(t)}</span>`).join('')}</span>`;
  const bar = p => `<div class="bar"><i style="width:${p}%"></i></div>`;
  const ring = (p, size = 132, stroke = 10) => {
    const r = (size - stroke) / 2, c = 2 * Math.PI * r;
    return `<svg class="ring" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
      <circle cx="${size / 2}" cy="${size / 2}" r="${r}" stroke-width="${stroke}" class="ring-bg"/>
      <circle cx="${size / 2}" cy="${size / 2}" r="${r}" stroke-width="${stroke}" class="ring-fg"
        stroke-dasharray="${c}" stroke-dashoffset="${c * (1 - p / 100)}" transform="rotate(-90 ${size / 2} ${size / 2})"/>
    </svg>`;
  };
  const doneBtn = (n, label = 'Đánh dấu đã xem') => `
    <button class="btn-done" data-action="toggle-done" data-n="${n}" data-done-for="${n}">
      ${icon('check', 17)}<span class="when-todo">${label}</span><span class="when-done">Đã hoàn thành</span>
    </button>`;
  const saveBtn = it => `<button class="save-btn" data-action="toggle-save" data-id="${it.id}" data-save-for="${it.id}" title="Lưu bài này">${icon('bookmark', 18)}</button>`;
  const emptyState = (ic, title, text, extra = '') =>
    `<div class="empty">${icon(ic, 28)}<h3>${title}</h3><p>${text}</p>${extra}</div>`;
  const levelBadge = t => `<span class="lv lv-${LEVEL[t.level]}">${t.level}</span>`;
  const show = v => (v === undefined ? 'undefined' : JSON.stringify(v));

  /* =========================================================
     TRANG: TỔNG QUAN
     ========================================================= */
  function greet() {
    const h = new Date().getHours();
    return h < 11 ? 'Chào buổi sáng' : h < 13 ? 'Chào buổi trưa' : h < 18 ? 'Chào buổi chiều' : 'Chào buổi tối';
  }

  function heatmap(weeks = 18) {
    const dd = doneDays();
    const today = new Date(); today.setHours(0, 0, 0, 0);
    const dow = (today.getDay() + 6) % 7; // Thứ 2 = 0
    const start = new Date(today); start.setDate(today.getDate() - (weeks - 1) * 7 - dow);
    const cells = [];
    for (let d = new Date(start); d <= today; d.setDate(d.getDate() + 1)) {
      const k = dkey(d), sec = S.log[k] || 0, n = dd[k] || 0;
      const lv = sec >= 3600 ? 4 : sec >= 1800 ? 3 : sec >= 900 ? 2 : (sec >= 60 || n) ? 1 : 0;
      const tip = `${pad(d.getDate())}/${pad(d.getMonth() + 1)}: ${fmtDur(sec)}${n ? ` · xong ${n} bài` : ''}`;
      cells.push(`<i class="lv${lv}" title="${tip}"></i>`);
    }
    return `<div class="heat-wrap">
      <div class="heat-days"><span>T2</span><span></span><span>T4</span><span></span><span>T6</span><span></span><span>CN</span></div>
      <div class="heat" style="--weeks:${weeks}">${cells.join('')}</div>
    </div>
    <div class="heat-legend">Ít <i class="lv0"></i><i class="lv1"></i><i class="lv2"></i><i class="lv3"></i><i class="lv4"></i> Nhiều</div>`;
  }

  function renderHome() {
    const r = resumeItem();
    const done = itemsDone(), p = pct();
    const tSec = todaySec(), goalP = Math.min(100, Math.round((tSec / 60 / S.goal) * 100));
    const st = streak();
    const cta = it => (it.type === 'video' ? 'Vào học ngay' : it.type === 'task' ? 'Làm bài tập' : 'Làm trắc nghiệm');
    const desc = it => (it.type === 'video' ? it.lesson.desc : it.type === 'task' ? it.task.brief : `Ôn lại kiến thức chặng ${it.module.index}, cần đúng ${quizNeed(it.module)}/${it.module.ex.quiz.length} câu để hoàn thành.`);

    const cont = r ? `
      <a class="card continue" href="#/learn/${r.id}" style="--h:${r.module.hue}">
        <div class="continue-top">
          <span class="eyebrow">${done ? 'Học tiếp' : 'Bắt đầu học'}</span>
          <span class="mod-dot">${esc(r.module.title)}</span>
        </div>
        <div class="continue-body">
          <span class="continue-n">Bài ${r.no} · ${esc(typeLabel(r))}</span>
          <h2>${esc(r.title)}</h2>
          <p>${esc(desc(r))}</p>
        </div>
        <div class="continue-foot">
          <span class="play">${icon(r.type === 'video' ? 'play' : typeIcon(r), 16)}</span>
          <span>${cta(r)}</span>
          <span class="muted">Phòng học ${icon('arrowR', 14)}</span>
        </div>
      </a>` : `
      <div class="card continue finished">
        <span class="eyebrow">Hoàn thành</span>
        <div class="continue-body">${icon('trophy', 36)}<h2>Bạn đã học xong cả khóa!</h2><p>Giờ là lúc ôn lại ghi chú và tự làm lại hai dự án.</p></div>
        <a class="btn" href="#/notes">Xem lại ghi chú</a>
      </div>`;

    const modules = C.modules.map(m => {
      const d = m.items.filter(itemDone).length, t = m.items.length, mp = Math.round((d / t) * 100);
      return `<a class="mod-card ${mp === 100 ? 'complete' : ''}" href="#/course/${m.id}" style="--h:${m.hue}">
        <span class="mod-idx">${pad(m.index)}</span>
        <span class="mod-title">${esc(m.title)}</span>
        <span class="mod-meta"><span>${d}/${t} bài học</span><span>${mp}%</span></span>
        ${bar(mp)}
      </a>`;
    }).join('');

    return `
    <section class="hero">
      <p class="eyebrow">${greet()}, ${esc(S.name)}</p>
      <h1>Hôm nay mình học gì?</h1>
      <p class="muted">${esc(C.title)} · ${esc(C.subtitle)}</p>
    </section>

    <div class="home-grid">
      ${cont}
      <div class="card progress-card">
        <div class="ring-wrap">${ring(p)}<div class="ring-label"><strong>${p}%</strong><span>hoàn thành</span></div></div>
        <div class="progress-legend">
          <div><strong>${done}</strong><span>đã học</span></div>
          <div><strong>${ITEMS.length - done}</strong><span>còn lại</span></div>
        </div>
      </div>
      <div class="card stats">
        <div class="stat">
          <span class="stat-ico warm">${icon('flame')}</span>
          <div><strong>${st} ngày</strong><span>chuỗi học liên tiếp</span></div>
        </div>
        <div class="stat">
          <span class="stat-ico">${icon('target')}</span>
          <div class="grow"><strong>${Math.floor(tSec / 60)}<small> / ${S.goal} phút</small></strong><span>mục tiêu hôm nay</span>${bar(goalP)}</div>
        </div>
        <div class="stat">
          <span class="stat-ico">${icon('clock')}</span>
          <div><strong>${fmtDur(totalSec())}</strong><span>tổng thời gian học</span></div>
        </div>
        <a class="stat stat-link" href="#/practice">
          <span class="stat-ico">${icon('pencil')}</span>
          <div><strong>${tasksDone()}<small> / ${ALL_TASKS.length} bài</small></strong><span>bài tập thực hành</span></div>
        </a>
      </div>
    </div>

    <section class="card">
      <div class="section-head"><h2>Nhịp học 18 tuần gần đây</h2><span class="muted small">Tính theo thời gian trong phòng học và phiên Pomodoro</span></div>
      ${heatmap()}
    </section>

    <section>
      <div class="section-head"><h2>Các chặng của lộ trình</h2><a class="link" href="#/course">Xem toàn bộ ${icon('right', 15)}</a></div>
      <div class="mod-grid">${modules}</div>
    </section>`;
  }

  /* =========================================================
     TRANG: LỘ TRÌNH
     ========================================================= */
  let courseFilter = 'all';
  const openModules = new Set();
  const FILTERS = [['all', 'Tất cả'], ['todo', 'Chưa học'], ['done', 'Đã xong'], ['marked', 'Đã lưu']];
  const passFilter = l =>
    courseFilter === 'all' || (courseFilter === 'todo' && !isDone(l.n)) ||
    (courseFilter === 'done' && isDone(l.n)) || (courseFilter === 'marked' && isMarked(l.n));

  function renderCourse(arg) {
    if (arg && modById(arg)) openModules.add(arg);
    if (!openModules.size) openModules.add((resumeItem() || ITEMS[0]).module.id);

    const counts = Object.fromEntries(FILTERS.map(([k]) => {
      const prev = courseFilter; courseFilter = k;
      const c = LESSONS.filter(passFilter).length; courseFilter = prev; return [k, c];
    }));

    const mods = C.modules.map(m => {
      const list = m.lessons.filter(passFilter);
      if (!list.length && courseFilter !== 'all') return '';
      const s = modStat(m);
      const open = courseFilter !== 'all' || openModules.has(m.id);
      const rows = list.map(l => `
        <li class="row" data-done-for="${l.n}" data-mark-for="${l.n}">
          <button class="check" data-action="toggle-done" data-n="${l.n}" aria-label="Hoàn thành buổi ${l.n}">${icon('check', 14)}</button>
          <a class="row-link" href="#/learn/v${l.n}">
            <span class="row-n">Buổi ${pad(l.n)}</span>
            <span class="row-title">${esc(l.title)}${S.notes[l.n]?.trim() ? `<span class="row-note" title="Có ghi chú">${icon('note', 13)}</span>` : ''}</span>
            ${tagList(l.tags)}
          </a>
          <span class="row-star">${icon('bookmark', 14)}</span>
        </li>`).join('') + (m.ex && courseFilter === 'all' ? (() => {
          const es = exStat(m);
          return `<li class="row row-practice"><a class="row-link" href="#/practice/${m.id}">
            <span class="practice-ico">${icon('pencil', 13)}</span>
            <span class="row-title">Bài tập của chặng</span>
            <span class="tags"><span class="tag">Trắc nghiệm ${es.qBest == null ? '–' : es.qBest + '/' + es.qTotal}</span><span class="tag">Thực hành ${es.tDone}/${es.tTotal}</span></span>
          </a></li>`;
        })() : '');
      return `
      <section class="module ${open ? 'open' : ''} ${s.p === 100 ? 'complete' : ''}" id="m-${m.id}" style="--h:${m.hue}">
        <button class="module-head" data-action="toggle-module" data-m="${m.id}" aria-expanded="${open}">
          <span class="module-idx">${pad(m.index)}</span>
          <span class="module-info"><span class="module-title">${esc(m.title)}</span><span class="module-desc">${esc(m.desc)}</span></span>
          <span class="module-prog"><span>${s.d}/${s.t}</span>${bar(s.p)}</span>
          <span class="module-chev">${icon('down')}</span>
        </button>
        <ol class="lessons">${rows}</ol>
      </section>`;
    }).join('');

    const r = resumeItem();
    return `
    <header class="page-head">
      <div>
        <p class="eyebrow">Lộ trình học</p>
        <h1>${esc(C.title)}</h1>
        <p class="muted">${C.modules.length} chặng · ${TOTAL} buổi video · ${ALL_TASKS.length} bài tập, học tuần tự từ nền tảng đến dự án thực tế</p>
      </div>
      <div class="head-actions">
        ${r ? `<a class="btn" href="#/learn/${r.id}">${icon('play', 14)} Vào phòng học · ${r.no}</a>` : ''}
      </div>
    </header>
    <div class="seg" role="tablist">
      ${FILTERS.map(([k, label]) => `<button class="${courseFilter === k ? 'on' : ''}" data-action="filter" data-f="${k}">${label}<span>${counts[k]}</span></button>`).join('')}
    </div>
    <div class="timeline">${mods || emptyState('bookmark', 'Chưa có buổi nào', 'Không có buổi học nào khớp với bộ lọc này.')}</div>`;
  }

  /* =========================================================
     TRANG: BÀI TẬP (tổng hợp — làm bài trong Phòng học)
     ========================================================= */
  function practiceOverview() {
    const mods = C.modules.filter(m => m.ex);
    const quizDone = mods.filter(m => quizPassed(m)).length;
    return `
    <header class="page-head">
      <div>
        <p class="eyebrow">Luyện tập</p>
        <h1>Bài tập theo chặng</h1>
        <p class="muted">Mỗi chặng có bài thực hành và trắc nghiệm ôn tập. Bài có nhãn “chấm tự động” được kiểm tra ngay trong phòng học.</p>
      </div>
      <div class="head-stats">
        <div><strong>${tasksDone()}/${ALL_TASKS.length}</strong><span>bài thực hành</span></div>
        <div><strong>${quizDone}/${mods.length}</strong><span>trắc nghiệm đạt</span></div>
      </div>
    </header>
    <div class="ex-grid">${mods.map(m => {
      const s = exStat(m), auto = m.ex.tasks.filter(t => taskKind(t) !== 'self').length;
      return `<a class="card ex-card ${s.p === 100 ? 'complete' : ''}" href="#/practice/${m.id}" style="--h:${m.hue}">
        <div class="ex-top"><span class="module-idx">${pad(m.index)}</span><span class="ex-pct mono">${s.p}%</span></div>
        <h3>${esc(m.title)}</h3>
        <ul class="ex-meta">
          <li>${icon('code', 15)}<span>Thực hành</span><strong>${s.tDone}/${s.tTotal}</strong></li>
          <li>${icon('help', 15)}<span>Trắc nghiệm</span><strong>${s.qBest == null ? 'Chưa làm' : s.qBest + '/' + s.qTotal}</strong></li>
        </ul>
        ${auto ? `<span class="auto-badge">${icon('check', 13)} ${auto} bài chấm tự động</span>` : '<span class="auto-badge muted-badge">Tự đánh giá</span>'}
        ${bar(s.p)}
      </a>`;
    }).join('')}</div>`;
  }

  function renderPractice(arg) {
    const m = modById(arg);
    if (!m || !m.ex) return practiceOverview();
    const s = exStat(m), ns = m.lessons.map(l => l.n);
    const qi = itemById.get('q-' + m.id);
    const firstTodo = m.items.find(it => !itemDone(it)) || m.items[0];
    const nextMod = C.modules[m.index] && C.modules[m.index].ex ? C.modules[m.index] : null;
    const rowState = it => `${itemDone(it) ? 'is-done' : ''} ${itemUnlocked(it) ? '' : 'locked'}`;
    const lockAttr = it => (itemUnlocked(it) ? '' : 'data-action="locked"');

    return `
    <div class="practice" style="--h:${m.hue}">
      <nav class="crumbs"><a href="#/practice">Bài tập</a>${icon('right', 13)}<span>Chặng ${pad(m.index)}</span></nav>
      <header class="page-head">
        <div>
          <p class="eyebrow">Chặng ${pad(m.index)} · Buổi ${ns[0]}–${ns[ns.length - 1]}</p>
          <h1>${esc(m.title)}</h1>
          <p class="muted">${m.ex.tasks.length} bài thực hành · ${m.ex.quiz.length} câu trắc nghiệm</p>
        </div>
        <a class="btn" href="#/learn/${firstTodo.id}">${icon('play', 14)} Vào phòng học</a>
      </header>
      <div class="mod-switch">${C.modules.filter(x => x.ex).map(x => `<a class="${x === m ? 'on' : ''} ${exStat(x).p === 100 ? 'full' : ''}" href="#/practice/${x.id}" title="${esc(x.title)}" style="--h:${x.hue}">${pad(x.index)}</a>`).join('')}</div>

      <section>
        <div class="section-head"><h2>${icon('code', 18)} Bài tập thực hành</h2><span class="muted small">${s.tDone}/${s.tTotal} đã làm</span></div>
        <div class="task-rows">${m.ex.tasks.map(t => {
          const it = itemById.get('t-' + t.id);
          return `<a class="task-row ${rowState(it)}" href="#/learn/${it.id}" ${lockAttr(it)}>
            <span class="check-dot">${icon('check', 13)}</span>
            <span class="tr-main"><b>${it.no} · ${esc(t.title)}</b><small>${esc(t.brief)}</small></span>
            <span class="tr-meta">${taskKind(t) !== 'self' ? `<span class="auto-badge">${icon('code', 12)} Chấm tự động</span>` : ''}${levelBadge(t)}${icon(itemUnlocked(it) ? 'right' : 'lock', 16)}</span>
          </a>`;
        }).join('')}</div>
      </section>

      <section>
        <div class="section-head"><h2>${icon('help', 18)} Trắc nghiệm ôn tập</h2></div>
        <a class="task-row quiz-sum ${rowState(qi)}" href="#/learn/${qi.id}" ${lockAttr(qi)}>
          <span class="check-dot">${icon('check', 13)}</span>
          <span class="tr-main"><b>${qi.no} · ${esc(qi.title)}</b><small>${m.ex.quiz.length} câu · cần đúng ${quizNeed(m)} câu để hoàn thành${s.qBest != null ? ` · kết quả tốt nhất ${s.qBest}/${s.qTotal}` : ''}</small></span>
          <span class="tr-meta">${icon(itemUnlocked(qi) ? 'right' : 'lock', 16)}</span>
        </a>
      </section>

      ${nextMod ? `<a class="pager-card next next-mod" href="#/practice/${nextMod.id}"><span><small>Chặng tiếp theo · ${pad(nextMod.index)}</small>${esc(nextMod.title)}</span>${icon('right')}</a>` : ''}
    </div>`;
  }

  /* =========================================================
     TRANG: GHI CHÚ
     ========================================================= */
  const notedItems = () => ITEMS.filter(it => S.notes[noteKey(it)]?.trim());
  function renderNotes() {
    const items = notedItems();
    const cards = items.map(it => {
      const note = S.notes[noteKey(it)];
      return `
      <article class="card note-item" data-search="${esc(norm(it.no + ' ' + it.title + ' ' + note))}" style="--h:${it.module.hue}">
        <header><a href="#/learn/${it.id}"><span class="eyebrow">${it.no} · ${esc(it.module.title)}</span><h3>${esc(it.title)}</h3></a></header>
        <div class="note-body">${esc(note)}</div>
      </article>`;
    }).join('');

    return `
    <header class="page-head">
      <div><p class="eyebrow">Sổ tay</p><h1>Ghi chú</h1><p class="muted">${items.length} bài đã có ghi chú</p></div>
      ${items.length ? `<div class="head-actions">
        <input class="input" id="notesFilter" type="search" placeholder="Lọc ghi chú…" />
        <button class="btn ghost" data-action="export-notes">${icon('download', 16)} Xuất Markdown</button>
      </div>` : ''}
    </header>
    ${items.length ? `<div class="notes-grid">${cards}</div>` :
      emptyState('note', 'Chưa có ghi chú nào', 'Trong phòng học, bấm nút “Ghi chú” ở góc dưới bên trái để ghi lại ý chính của từng bài.', '<a class="btn" href="#/learn">Vào phòng học</a>')}`;
  }

  /* =========================================================
     TRANG: TÀI NGUYÊN & CÀI ĐẶT
     ========================================================= */
  function renderResources() {
    return `
    <header class="page-head"><div><p class="eyebrow">Tài nguyên</p><h1>Tài liệu & cài đặt</h1><p class="muted">Mã nguồn dự án, thư mục gốc và dữ liệu học tập của bạn</p></div></header>

    <div class="res-grid">
      <a class="card res-card drive" href="${C.driveFolder}" target="_blank" rel="noopener">
        <span class="res-ico">${icon('folder', 22)}</span>
        <span><strong>Thư mục Google Drive</strong><small>Khóa 2025 · toàn bộ video gốc</small></span>
        ${icon('external', 16)}
      </a>
      ${C.resources.map(r => {
        const m = modById(r.module);
        return `<a class="card res-card" href="${viewUrl(r.id)}" target="_blank" rel="noopener" style="--h:${m.hue}">
          <span class="res-ico">${icon('box', 22)}</span>
          <span><strong>${esc(r.title)}</strong><small>${esc(r.name)} · chặng ${pad(m.index)}</small></span>
          ${icon('download', 16)}
        </a>`;
      }).join('')}
    </div>

    <div class="settings-grid">
      <section class="card">
        <div class="section-head"><h3>Cá nhân hoá</h3></div>
        <label class="field"><span>Tên hiển thị</span><input class="input" id="setName" value="${esc(S.name)}" maxlength="30" /></label>
        <label class="field"><span>Mục tiêu mỗi ngày (phút)</span><input class="input" id="setGoal" type="number" min="5" max="600" step="5" value="${S.goal}" /></label>
        <label class="switch-row">
          <input type="checkbox" id="setSeq" ${S.sequential ? 'checked' : ''} />
          <span><strong>Học tuần tự</strong><small>Bài sau chỉ mở khi bài trước đã hoàn thành. Tắt nếu muốn học tự do.</small></span>
        </label>
      </section>

      <section class="card">
        <div class="section-head"><h3>Dữ liệu học tập</h3></div>
        <p class="muted small">Tiến độ, ghi chú và bài làm được lưu ngay trên trình duyệt này. Hãy sao lưu định kỳ để không bị mất khi xoá dữ liệu trình duyệt hoặc đổi máy.</p>
        <div class="btn-row">
          <button class="btn" data-action="export">${icon('download', 16)} Sao lưu (.json)</button>
          <button class="btn ghost" data-action="import">${icon('upload', 16)} Khôi phục</button>
          <button class="btn danger" data-action="reset">Xoá toàn bộ</button>
        </div>
      </section>

      <section class="card">
        <div class="section-head"><h3>Phím tắt</h3></div>
        <ul class="kbd-list">
          <li><span><kbd>Ctrl</kbd> <kbd>K</kbd> hoặc <kbd>/</kbd></span>Tìm kiếm nhanh</li>
          <li><span><kbd>N</kbd> / <kbd>P</kbd></span>Bài tiếp / bài trước</li>
          <li><span><kbd>D</kbd></span>Đánh dấu đã xem video</li>
          <li><span><kbd>Ctrl</kbd> <kbd>Enter</kbd></span>Chạy thử bài tập</li>
          <li><span><kbd>1</kbd>–<kbd>4</kbd>, <kbd>Enter</kbd></span>Chọn & trả lời trắc nghiệm</li>
          <li><span><kbd>T</kbd></span>Đổi giao diện sáng / tối</li>
        </ul>
      </section>
    </div>`;
  }

  /* =========================================================
     PHÒNG HỌC (#/learn/:id)
     ========================================================= */
  const openChapters = new Set();
  const sideFilter = { q: '', saved: false };
  let sideCollapsed = false;
  let drawerOpen = false;

  function renderLearn(id) {
    const it = itemById.get(id);
    const unlocked = itemUnlocked(it);
    if (unlocked) {
      S.cur = it.id;
      if (it.type === 'video') S.last = it.lesson.n;
      save();
    }
    openChapters.add(it.module.id);
    const stage = !unlocked ? stageLocked(it) : it.type === 'video' ? stageVideo(it) : it.type === 'task' ? stageTask(it) : stageQuiz(it);
    return `
    <div class="learn ${sideCollapsed ? 'side-off' : ''}" style="--h:${it.module.hue}">
      <header class="l-top" id="lTop">${learnTop()}</header>
      <main class="l-stage l-${unlocked ? it.type : 'locked'}" id="lStage">${stage}</main>
      <aside class="l-side" id="lSide">${learnSide(it)}</aside>
      <footer class="l-bottom" id="lBottom">${learnBottom(it)}</footer>
      <div class="l-drawer ${drawerOpen ? 'open' : ''}" id="lDrawer">${learnDrawer(it)}</div>
    </div>`;
  }

  const learnTop = () => {
    const p = pct(), dark = document.documentElement.dataset.theme === 'dark';
    return `
      <a class="l-icon" href="#/" title="Về trang tổng quan">${icon('left', 20)}</a>
      <a class="l-brand" href="#/"><span class="logo sm">H</span><strong>${esc(C.title)}</strong></a>
      <div class="l-top-right">
        <div class="l-prog" title="Tiến độ khóa học">${ring(p, 36, 3.5)}<span class="mono">${p}%</span></div>
        <span class="l-prog-text"><strong>${itemsDone()}/${ITEMS.length}</strong> bài học</span>
        <button class="l-icon" data-action="search" title="Tìm kiếm (Ctrl K)">${icon('search', 18)}</button>
        <button class="l-icon" data-action="theme" title="Đổi giao diện">${icon(dark ? 'sun' : 'moon', 18)}</button>
      </div>`;
  };

  function sideItem(it, cur) {
    const done = itemDone(it), unlocked = itemUnlocked(it), isCur = it === cur;
    const state = done ? icon('checkc', 17) : !unlocked ? icon('lock', 14) : isSaved(it) ? icon('bookmark', 14) : '';
    return `<li><a class="it ${isCur ? 'current' : ''} ${done ? 'done' : ''} ${unlocked ? '' : 'locked'}" href="#/learn/${it.id}" ${unlocked ? '' : 'data-action="locked"'}>
      <span class="it-ico">${icon(typeIcon(it), 16)}</span>
      <span class="it-text"><b>${it.no} ${esc(it.title)}</b><small>${esc(typeLabel(it))}${isCur ? ' · đang học' : ''}</small></span>
      <span class="it-state">${state}</span>
    </a></li>`;
  }

  function chaptersHtml(cur) {
    const terms = norm(sideFilter.q).split(/\s+/).filter(Boolean);
    const filtering = terms.length > 0 || sideFilter.saved;
    const html = C.modules.map(m => {
      const items = m.items.filter(it => (!sideFilter.saved || isSaved(it)) && terms.every(w => norm(it.no + ' ' + it.title).includes(w)));
      if (filtering && !items.length) return '';
      const d = m.items.filter(itemDone).length;
      const nv = m.items.filter(i => i.type === 'video').length, nt = m.items.length - nv;
      const open = filtering || openChapters.has(m.id);
      return `<section class="ch ${open ? 'open' : ''} ${d === m.items.length ? 'complete' : ''}" style="--h:${m.hue}">
        <button class="ch-head" data-action="ch-toggle" data-m="${m.id}" aria-expanded="${open}">
          <span class="ch-info"><strong>${m.index}. ${esc(m.title)}</strong><small>${d}/${m.items.length} &nbsp;|&nbsp; ${nv} video · ${nt} bài luyện tập</small></span>
          <span class="ch-chev">${icon('down', 16)}</span>
        </button>
        <ol class="ch-items">${items.map(it => sideItem(it, cur)).join('')}</ol>
      </section>`;
    }).join('');
    return html || '<p class="l-empty">Không tìm thấy bài học phù hợp.</p>';
  }

  function learnSide(cur) {
    const st = streak(), today = isActiveDay(dkey(), doneDays());
    const r = resumeItem();
    return `
      <div class="l-search">
        <label class="l-search-box">${icon('search', 15)}<input id="lSearch" type="search" placeholder="Tìm theo tên bài học" value="${esc(sideFilter.q)}" autocomplete="off" /></label>
        <button class="l-saved ${sideFilter.saved ? 'on' : ''}" data-action="side-saved" title="Chỉ hiện bài đã lưu">${icon('bookmark', 16)}<small>Đã lưu</small></button>
      </div>
      <div class="l-streak ${today ? 'today' : ''}">
        <span class="l-streak-ico">${icon('flame', 18)}</span>
        <div><p><strong>${st}</strong> ngày liên tục</p><small>${today ? '✓ Đã học hôm nay' : 'Hôm nay chưa học, giữ chuỗi nhé!'}</small></div>
      </div>
      <div class="l-chapters" id="lChapters">${chaptersHtml(cur)}</div>
      ${r ? `<button class="l-goto" data-action="side-goto" data-id="${r.id}">${icon('diamond', 14)} Về bài đang học: ${r.no}</button>`
        : `<div class="l-goto finished">${icon('trophy', 15)} Bạn đã hoàn thành khóa học</div>`}`;
  }

  function learnBottom(it) {
    const prev = ITEMS[it.idx - 1], next = ITEMS[it.idx + 1];
    const unlocked = itemUnlocked(it), done = itemDone(it);
    let nextBtn;
    if (!next) {
      nextBtn = done ? `<a class="l-next" href="#/">Hoàn thành khóa học ${icon('trophy', 15)}</a>`
        : `<button class="l-next" aria-disabled="true" data-action="next-locked">Bài cuối cùng</button>`;
    } else if (it.type === 'video' && unlocked && !done) {
      nextBtn = `<button class="l-next" data-action="video-done-next" data-id="${it.id}">Đã xem xong<span class="lbl"> · Bài tiếp</span> ${icon('arrowR', 15)}</button>`;
    } else if (itemUnlocked(next)) {
      nextBtn = `<a class="l-next" href="#/learn/${next.id}">Bài tiếp theo ${icon('arrowR', 15)}</a>`;
    } else {
      nextBtn = `<button class="l-next" aria-disabled="true" data-action="next-locked">Bài tiếp theo ${icon('lock', 14)}</button>`;
    }
    const hasNote = S.notes[noteKey(it)]?.trim();
    return `
      <button class="l-foot-btn" data-action="drawer" title="Ghi chú cho bài này">${icon('note', 17)}<span>Ghi chú</span>${hasNote ? '<i class="dot-badge"></i>' : ''}</button>
      <div class="l-nav">
        ${prev ? `<a class="l-prev" href="#/learn/${prev.id}">${icon('arrowL', 15)} <span class="lbl">Bài trước</span></a>` : `<span class="l-prev disabled">${icon('arrowL', 15)} <span class="lbl">Bài trước</span></span>`}
        ${nextBtn}
      </div>
      <div class="l-where"><span>${it.module.index}. ${esc(it.module.title)}</span><button class="l-icon" data-action="side-toggle" title="Ẩn/hiện danh sách bài">${icon('panel', 18)}</button></div>`;
  }

  const learnDrawer = it => `
    <div class="l-drawer-head">
      <div><span class="eyebrow">Ghi chú</span><strong>${it.no} ${esc(it.title)}</strong></div>
      <button class="l-icon" data-action="drawer" title="Đóng">${icon('x', 18)}</button>
    </div>
    <textarea id="noteArea" data-key="${noteKey(it)}" placeholder="Ghi lại ý chính, lệnh hay, lỗi gặp phải…&#10;&#10;Tự động lưu khi bạn gõ.">${esc(S.notes[noteKey(it)] || '')}</textarea>
    <div class="l-drawer-foot"><span class="save-state" id="saveState"></span><a class="link small" href="#/notes">Tất cả ghi chú ${icon('right', 13)}</a></div>`;

  function updateLearnParts() {
    if (current.name !== 'learn') return;
    const it = itemById.get(current.arg);
    if (!it) return;
    const ch = $('#lChapters'), sc = ch ? ch.scrollTop : 0;
    const focused = document.activeElement && document.activeElement.id === 'lSearch';
    $('#lTop').innerHTML = learnTop();
    $('#lSide').innerHTML = learnSide(it);
    $('#lBottom').innerHTML = learnBottom(it);
    const ch2 = $('#lChapters'); if (ch2) ch2.scrollTop = sc;
    if (focused) { const s = $('#lSearch'); s.focus(); s.setSelectionRange(s.value.length, s.value.length); }
    refreshMarks();
  }

  /* ---------- Mục bị khoá ---------- */
  function stageLocked(it) {
    const r = resumeItem();
    return `<div class="l-locked">
      <span class="l-locked-ico">${icon('lock', 28)}</span>
      <h2>Bài học này đang bị khoá</h2>
      <p>Hoàn thành các bài trước theo thứ tự để mở khoá <b>${it.no} ${esc(it.title)}</b>.</p>
      ${r ? `<a class="btn" href="#/learn/${r.id}">${icon('diamond', 14)} Về bài đang học: ${r.no}</a>` : ''}
      <p class="muted small">Muốn học tự do? Tắt “Học tuần tự” trong trang <a class="link" href="#/resources">Tài nguyên</a>.</p>
    </div>`;
  }

  /* ---------- Video ---------- */
  function stageVideo(it) {
    const l = it.lesson, m = it.module;
    const vi = Math.min(S.vsel[l.n] || 0, l.videos.length - 1), vid = l.videos[vi];
    const res = C.resources.filter(r => r.module === m.id || (r.also || []).includes(m.id));
    return `<div class="lv-wrap">
      <div class="frame"><iframe id="player" src="${preview(vid.id)}" allow="autoplay; fullscreen" allowfullscreen title="${esc(l.title)}"></iframe></div>
      ${l.videos.length > 1 ? `<div class="vtabs">${l.videos.map((v, i) => `<button class="${i === vi ? 'on' : ''}" data-action="video" data-n="${l.n}" data-i="${i}">${icon('video', 15)}${esc(v.label)}</button>`).join('')}</div>` : ''}
      <div class="lv-head">
        <div>
          <h1>${esc(l.title)} ${saveBtn(it)}</h1>
          <p class="muted small">Bài ${it.no} · Buổi ${l.n} · <span id="vidMeta">${esc(vid.label)} · ${vid.mb} MB</span> ·
            <a class="link" id="driveLink" href="${viewUrl(vid.id)}" target="_blank" rel="noopener">Mở trên Google Drive ${icon('external', 13)}</a></p>
        </div>
        ${doneBtn(l.n)}
      </div>
      <p class="lesson-desc">${esc(l.desc)}</p>
      ${tagList(l.tags)}
      ${res.length ? `<div class="lv-res"><h4>Mã nguồn của chặng</h4>${res.map(r => `<a class="res-row" href="${viewUrl(r.id)}" target="_blank" rel="noopener"><span>${esc(r.title)}<small>${esc(r.name)}</small></span>${icon('download', 16)}</a>`).join('')}</div>` : ''}
    </div>`;
  }

  /* ---------- Bài tập (không gian làm bài) ---------- */
  const wsState = {};
  const wsGet = id => (wsState[id] ||= { results: null, error: null, logs: [], tab: 'content', ran: false });

  function starterFor(t, m) {
    if (taskKind(t) === 'self') {
      if (t.starter) return t.starter;
      const f = taskFile(t, m);
      return f.endsWith('.sh') ? '# Ghi lại các lệnh bạn đã chạy\n' : f.endsWith('.pug') ? '//- Bài làm của bạn\n' : '// Bài làm của bạn (ghi lại code đã viết trong dự án)\n';
    }
    if (taskKind(t) === 'html') return t.starter || '';
    const lines = t.tests.filter(([e]) => e.length <= 72).map(([e, v]) => `// ${e}  →  ${show(v)}`);
    return (t.starter || '') + (lines.length ? `\n// Kết quả mong đợi:\n${lines.join('\n')}\n` : '');
  }
  const gutter = code => Array.from({ length: code.split('\n').length }, (_, i) => i + 1).join('\n');
  const specsOf = t => (taskKind(t) === 'html'
    ? t.dom.map(([label]) => ({ name: label }))
    : t.tests.map(([expr, exp]) => ({ name: expr, exp })));

  function stageTask(it) {
    const t = it.task, m = it.module, kind = taskKind(t), st = wsGet(t.id);
    const code = S.code[t.id] ?? starterFor(t, m);
    const file = taskFile(t, m);
    const fileIcon = file.endsWith('.sh') ? 'terminal' : 'file';
    const content = `
      <div class="ws-doc">
        <h1>${esc(t.title)} ${saveBtn(it)}</h1>
        <div class="ws-meta">${levelBadge(t)}${kind !== 'self' ? `<span class="auto-badge">${icon('code', 12)} Chấm tự động</span>` : '<span class="auto-badge muted-badge">Tự kiểm tra</span>'}<span class="muted small">Bài ${it.no}</span></div>
        <p>${esc(t.brief)}</p>
        <div class="task-lessons"><span>Ôn lại:</span>${t.lessons.map(n => `<a href="#/learn/v${n}">Buổi ${n}</a>`).join('')}</div>
        <h4>Yêu cầu</h4>
        <ol class="steps">${t.steps.map(s => `<li>${esc(s)}</li>`).join('')}</ol>
        ${kind === 'self' ? `<div class="ws-note">${icon('info', 16)}<span>Bài này làm trên máy của bạn (VS Code, terminal, MongoDB…). Khung soạn thảo bên cạnh dùng để ghi lại code hoặc lệnh; làm xong thì tích từng yêu cầu ở mục <b>Tự kiểm tra</b>.</span></div>` : ''}
        ${kind === 'html' ? `<div class="ws-note">${icon('globe', 16)}<span>Mở tab <b>Trình duyệt</b> để xem trang của bạn hiển thị thế nào; trang tự cập nhật khi bạn gõ.</span></div>` : ''}
        <details class="reveal"><summary>${icon('bulb', 16)} Gợi ý</summary><p class="hint">${esc(t.hint)}</p></details>
        <details class="reveal"><summary>${icon('eye', 16)} Lời giải mẫu</summary><p class="muted small">Hãy tự làm trước, xem lời giải sau để so sánh cách làm.</p><pre><code>${esc(t.solution)}</code></pre></details>
      </div>`;
    return `<div class="ws ws-${kind}" data-task="${t.id}">
      <section class="ws-left">
        <div class="ws-tabs">
          <button class="${st.tab === 'content' ? 'on' : ''}" data-action="ws-tab" data-tab="content">${icon('list', 15)} Nội dung</button>
          <button class="${st.tab === 'browser' ? 'on' : ''}" data-action="ws-tab" data-tab="browser" ${kind === 'html' ? '' : 'disabled title="Chỉ có ở bài tập HTML"'}>${icon('globe', 15)} Trình duyệt</button>
        </div>
        <div class="ws-pane" data-pane="content" ${st.tab === 'content' ? '' : 'hidden'}>${content}</div>
        <div class="ws-pane ws-browser" data-pane="browser" ${st.tab === 'browser' ? '' : 'hidden'}>${kind === 'html' ? '<iframe id="wsPreview" sandbox="allow-scripts" title="Xem trước trang"></iframe>' : ''}</div>
      </section>
      <section class="ws-editor">
        <div class="ws-file">
          <span class="ws-filename">${icon(fileIcon, 15)} ${esc(file)}</span>
          <span class="ws-hint">Tab thụt lề${kind !== 'self' ? ' · Ctrl + Enter chạy thử' : ''}</span>
          <button class="l-icon dark" data-action="reset-code" data-id="${t.id}" title="Khôi phục code ban đầu">${icon('reset', 15)}</button>
        </div>
        <div class="code-wrap">
          <pre class="gutter" aria-hidden="true">${gutter(code)}</pre>
          <textarea class="code-editor" data-task="${t.id}" spellcheck="false" autocapitalize="off" autocomplete="off" wrap="off">${esc(code)}</textarea>
        </div>
      </section>
      <section class="ws-console">
        <div class="ws-panel-head">
          <strong>Console</strong>
          ${kind !== 'self' ? `<label class="ws-check"><input type="checkbox" id="preserveLog" ${S.preserveLog ? 'checked' : ''} /> Preserve log</label>
          <button class="l-icon sm" data-action="console-clear" title="Xoá console">${icon('ban', 15)}</button>` : ''}
        </div>
        <div class="ws-body" id="wsConsole">${consoleHtml(t, st)}</div>
      </section>
      <section class="ws-tests">
        <div class="ws-panel-head" id="wsTestsHead">${testsHead(t, st)}</div>
        <div class="ws-body" id="wsTests">${testsBody(t, st)}</div>
      </section>
    </div>`;
  }

  function consoleHtml(t, st) {
    if (taskKind(t) === 'self') return '<p class="ws-muted">Bài này chạy trên máy của bạn, nên console ở đây không dùng tới.</p>';
    if (!st.logs.length) return '<p class="ws-muted">Kết quả console.log() sẽ hiện ở đây khi bạn bấm “Chạy thử”.</p>';
    return st.logs.map(l => (l.sep ? '<div class="log-sep">lần chạy mới</div>' : `<div class="log-line ${/^Lỗi/.test(l.text) ? 'err' : ''}">${esc(l.text)}</div>`)).join('');
  }

  function testsHead(t, st) {
    if (taskKind(t) === 'self') {
      const checks = S.checks[t.id] || [], k = t.steps.filter((_, i) => checks[i]).length, done = !!S.tasks[t.id];
      return `<strong>Tự kiểm tra (${k}/${t.steps.length})</strong>
        <button class="ws-run ${done ? 'is-done' : ''}" data-action="self-complete" data-id="${t.id}" ${!done && k < t.steps.length ? 'disabled' : ''}>${done ? `${icon('check', 14)} Đã hoàn thành` : 'Xác nhận hoàn thành'}</button>`;
    }
    const total = specsOf(t).length, passed = st.results ? st.results.filter(r => r.ok).length : 0;
    return `<strong>Bài kiểm tra (${passed}/${total})</strong>
      <button class="ws-run" data-action="ws-run" data-id="${t.id}">${icon('play', 12)} Chạy thử</button>`;
  }

  function testsBody(t, st) {
    if (taskKind(t) === 'self') {
      const checks = S.checks[t.id] || [];
      return `<div class="ws-info">${icon('info', 17)}<div><strong>Làm xong yêu cầu nào, tích yêu cầu đó</strong><span>Đủ ${t.steps.length}/${t.steps.length} yêu cầu thì bấm “Xác nhận hoàn thành” để mở khoá bài tiếp theo.</span></div></div>
        ${t.steps.map((s, i) => `<label class="self-row ${checks[i] ? 'checked' : ''}"><input type="checkbox" class="self-cb" data-id="${t.id}" data-i="${i}" ${checks[i] ? 'checked' : ''} /><span>${esc(s)}</span></label>`).join('')}`;
    }
    const specs = specsOf(t), done = !!S.tasks[t.id];
    let box;
    if (st.error) box = `<div class="ws-info fail">${icon('x', 17)}<div><strong>Code bị lỗi, chưa chạy được</strong><span>${esc(st.error)}</span></div></div>`;
    else if (!st.results) box = done
      ? `<div class="ws-info pass">${icon('checkc', 17)}<div><strong>Bạn đã hoàn thành bài này</strong><span>Có thể chạy thử lại bất cứ lúc nào để xem kết quả.</span></div></div>`
      : `<div class="ws-info">${icon('info', 17)}<div><strong>Chưa chạy · ${specs.length} bài kiểm tra</strong><span>Viết code xong, bấm «Chạy thử» để biết bài nào đạt, bài nào chưa và vì sao.</span></div></div>`;
    else {
      const p = st.results.filter(r => r.ok).length;
      box = p === specs.length
        ? `<div class="ws-info pass">${icon('checkc', 17)}<div><strong>Tuyệt vời! Qua tất cả ${specs.length} bài kiểm tra</strong><span>Bài tiếp theo đã được mở khoá.</span></div></div>`
        : `<div class="ws-info fail">${icon('x', 17)}<div><strong>Qua ${p}/${specs.length} bài kiểm tra</strong><span>Xem chi tiết bên dưới, sửa code rồi chạy lại.</span></div></div>`;
    }
    return box + `<ul class="test-list">${specs.map((s, i) => {
      const r = st.results && st.results[i];
      const cls = !r ? '' : r.ok ? 'ok' : 'bad';
      const status = st.error ? 'Lỗi' : !r ? 'Chưa chạy' : r.ok ? 'Đạt' : 'Chưa đạt';
      let detail = '';
      if (r && !r.ok) {
        detail = taskKind(t) === 'html' ? (r.error ? `<small>${esc(r.error)}</small>` : '')
          : `<small>Mong đợi <b>${esc(show(s.exp))}</b> · nhận được <b>${esc(r.error || show(r.got))}</b></small>`;
      } else if (taskKind(t) === 'js') {
        detail = `<small>→ ${esc(show(s.exp))}</small>`;
      }
      return `<li class="test-row ${cls}">
        <span class="test-ico">${r ? icon(r.ok ? 'check' : 'x', 12) : ''}</span>
        <div class="test-main"><code title="${esc(s.name)}">${esc(s.name)}</code>${detail}</div>
        <span class="test-status">${status}</span>
      </li>`;
    }).join('')}</ul>`;
  }

  function paintWorkspace(id) {
    const { t } = TASKS.get(id), st = wsGet(id);
    if ($('#wsTestsHead')) $('#wsTestsHead').innerHTML = testsHead(t, st);
    if ($('#wsTests')) $('#wsTests').innerHTML = testsBody(t, st);
    if ($('#wsConsole')) { $('#wsConsole').innerHTML = consoleHtml(t, st); $('#wsConsole').scrollTop = 1e6; }
  }

  /* ---------- Chạy code trong sandbox (iframe cô lập, không truy cập được trang chính) ---------- */
  const JS_RUNNER = `<!doctype html><script>
  addEventListener('message', async (e) => {
    const { token, code, tests } = e.data;
    const logs = [];
    const fmt = v => { if (typeof v === 'string') return v; try { return JSON.stringify(v); } catch (_) { return String(v); } };
    console.log = console.info = console.warn = console.error = (...a) => logs.push(a.map(fmt).join(' '));
    const results = []; let error = null;
    try {
      const run = new Function('__tests', code + '\\n;return __tests.map(function (__t) { try { return { p: eval(__t) }; } catch (err) { return { err: String(err) }; } });');
      for (const r of run(tests)) {
        if ('err' in r) { results.push({ ok: false, error: r.err }); continue; }
        try {
          const v = await r.p;
          results.push(v === undefined ? { ok: true, undef: true } : { ok: true, value: JSON.parse(JSON.stringify(v)) });
        } catch (err) { results.push({ ok: false, error: String(err) }); }
      }
    } catch (err) { error = String(err); }
    parent.postMessage({ token, results, logs, error }, '*');
  });
  </script>`;

  const CAPTURE = `<script>(function(){var L=window.__logs=[];var f=function(v){if(typeof v==='string')return v;try{return JSON.stringify(v)}catch(e){return String(v)}};['log','info','warn','error'].forEach(function(k){console[k]=function(){L.push([].map.call(arguments,f).join(' '))}});window.addEventListener('error',function(e){L.push('Lỗi: '+e.message)});})();</script>`;
  const withCapture = html => (/<!doctype[^>]*>/i.test(html) ? html.replace(/<!doctype[^>]*>/i, d => d + CAPTURE) : CAPTURE + html);
  const domChecker = (token, exprs) => `<script>window.addEventListener('load',function(){var R=${JSON.stringify(exprs).replace(/</g, '\\u003c')}.map(function(x){try{return {ok:!!eval(x)}}catch(e){return {ok:false,error:String(e)}}});parent.postMessage({token:${JSON.stringify(token)},results:R,logs:window.__logs||[]},'*');});</script>`;

  function runFrame(srcdoc, token, payload) {
    return new Promise(resolve => {
      const ifr = document.createElement('iframe');
      ifr.setAttribute('sandbox', 'allow-scripts');
      ifr.style.display = 'none';
      const finish = data => { clearTimeout(timer); removeEventListener('message', onMsg); ifr.remove(); resolve(data); };
      const onMsg = e => { if (e.source === ifr.contentWindow && e.data && e.data.token === token) finish(e.data); };
      const timer = setTimeout(() => finish({ error: 'Quá 3 giây chưa chạy xong, có thể code bị vòng lặp vô hạn.', logs: [] }), 3000);
      addEventListener('message', onMsg);
      if (payload) ifr.onload = () => ifr.contentWindow.postMessage({ ...payload, token }, '*');
      ifr.srcdoc = srcdoc;
      document.body.appendChild(ifr);
    });
  }

  function deepEqual(a, b) {
    if (Object.is(a, b)) return true;
    if (typeof a !== 'object' || typeof b !== 'object' || !a || !b) return false;
    if (Array.isArray(a) !== Array.isArray(b)) return false;
    const ka = Object.keys(a), kb = Object.keys(b);
    return ka.length === kb.length && ka.every(k => Object.prototype.hasOwnProperty.call(b, k) && deepEqual(a[k], b[k]));
  }

  const updatePreview = code => { const f = $('#wsPreview'); if (f) f.srcdoc = withCapture(code); };

  async function wsRun(id) {
    const { t, m } = TASKS.get(id), kind = taskKind(t), st = wsGet(id);
    if (kind === 'self') return;
    const ta = $(`.code-editor[data-task="${id}"]`);
    const code = ta ? ta.value : (S.code[id] ?? starterFor(t, m));
    S.code[id] = code; save();
    const btn = $('.ws-run'); if (btn) { btn.disabled = true; btn.innerHTML = 'Đang chạy…'; }
    const token = Math.random().toString(36).slice(2);
    const r = kind === 'html'
      ? await runFrame(withCapture(code) + domChecker(token, t.dom.map(x => x[1])), token, null)
      : await runFrame(JS_RUNNER, token, { code, tests: t.tests.map(x => x[0]) });

    if (!S.preserveLog) st.logs = [];
    else if (st.logs.length) st.logs.push({ sep: true });
    (r.logs || []).forEach(text => st.logs.push({ text }));
    st.error = r.error || null;
    st.results = r.error ? null : specsOf(t).map((s, i) => {
      const res = (r.results || [])[i] || { ok: false, error: 'Không có kết quả' };
      if (kind === 'html') return res;
      const got = res.undef ? undefined : res.value;
      return { ok: res.ok && deepEqual(got, s.exp), got, error: res.ok ? null : res.error };
    });
    if (kind === 'html') updatePreview(code);
    paintWorkspace(id);

    const all = st.results && st.results.every(x => x.ok);
    if (all && !S.tasks[id]) {
      S.tasks[id] = Date.now(); save();
      updateLearnParts();
      const next = ITEMS[itemById.get('t-' + id).idx + 1];
      toast('Xuất sắc! Bạn đã qua tất cả bài kiểm tra 🎉', next ? { href: `#/learn/${next.id}`, label: 'Bài tiếp →' } : null);
    }
  }

  /* ---------- Trắc nghiệm (từng câu một) ---------- */
  const quizRun = {};
  const qrGet = mid => (quizRun[mid] ||= { i: 0, pick: null, answers: {}, finished: false });

  function stageQuiz(it) {
    const m = it.module, qs = m.ex.quiz, run = qrGet(m.id), best = S.quiz[m.id]?.best;
    const dots = qs.map((q, i) => {
      const a = run.answers[i];
      const cls = a === undefined ? (i === run.i && !run.finished ? 'cur' : '') : a === q.answer ? 'right' : 'wrong';
      return `<span class="qd ${cls}">${i + 1}</span>`;
    }).join('');
    const head = `
      <div class="lq-head">
        <span class="eyebrow">Ôn tập · Chặng ${pad(m.index)}</span>
        <h1>${esc(it.title)} ${saveBtn(it)}</h1>
        <p class="muted small">${qs.length} câu · cần đúng ít nhất ${quizNeed(m)} câu để hoàn thành${best != null ? ` · kết quả tốt nhất ${best}/${qs.length}` : ''}${quizPassed(m) ? ' · ✓ Đã đạt' : ''}</p>
      </div>
      <div class="qz-dots">${dots}</div>`;

    if (run.finished) {
      const right = qs.filter((q, i) => run.answers[i] === q.answer).length;
      const passed = right >= quizNeed(m), p = Math.round((right / qs.length) * 100);
      const next = ITEMS[it.idx + 1];
      const wrong = qs.map((q, i) => ({ q, i })).filter(x => run.answers[x.i] !== x.q.answer);
      return `<div class="lq-wrap">${head}
        <div class="card qz-result ${passed ? 'pass' : 'fail'}">
          <div class="ring-wrap">${ring(p, 120, 9)}<div class="ring-label"><strong>${right}/${qs.length}</strong><span>câu đúng</span></div></div>
          <h2>${passed ? (right === qs.length ? 'Tuyệt đối! 🏆' : 'Đạt yêu cầu!') : 'Chưa đạt'}</h2>
          <p class="muted">${passed ? 'Bạn đã hoàn thành phần ôn tập của chặng này.' : `Cần đúng ít nhất ${quizNeed(m)} câu. Xem lại giải thích bên dưới rồi làm lại nhé.`}</p>
          <div class="btn-row">
            <button class="btn ghost" data-action="qz-restart" data-m="${m.id}">${icon('reset', 15)} Làm lại</button>
            ${passed && next && itemUnlocked(next) ? `<a class="btn" href="#/learn/${next.id}">Học tiếp ${icon('arrowR', 15)}</a>` : ''}
          </div>
        </div>
        ${wrong.length ? `<div class="card qz-review"><h3>Xem lại ${wrong.length} câu sai</h3>${wrong.map(({ q, i }) => `
          <div class="qz-rv"><p><b>Câu ${i + 1}.</b> ${esc(q.q)}</p><p class="ok">Đáp án đúng: ${esc(q.options[q.answer])}</p><p class="muted small">${esc(q.explain)}</p></div>`).join('')}</div>` : ''}
      </div>`;
    }

    const q = qs[run.i], a = run.answers[run.i], answered = a !== undefined;
    return `<div class="lq-wrap">${head}
      <div class="card qz-card">
        <span class="qz-count">Câu ${run.i + 1}/${qs.length}</span>
        <p class="qz-q">${esc(q.q)}</p>
        <div class="qz-opts">${q.options.map((o, oi) => {
          const cls = !answered ? (run.pick === oi ? 'picked' : '') : oi === q.answer ? 'correct' : oi === a ? 'wrong' : 'dim';
          return `<button class="opt ${cls}" data-action="qz-pick" data-m="${m.id}" data-o="${oi}" ${answered ? 'disabled' : ''}><span class="opt-key">${'ABCDEF'[oi]}</span><span>${esc(o)}</span></button>`;
        }).join('')}</div>
        ${answered ? `<div class="qz-explain ${a === q.answer ? 'right' : 'wrong'}"><strong>${a === q.answer ? 'Chính xác!' : 'Chưa đúng.'}</strong> ${esc(q.explain)}</div>` : ''}
        <div class="qz-foot">
          <span class="muted small">${answered ? 'Nhấn Enter để tiếp tục' : 'Chọn đáp án (phím 1–4) rồi nhấn Enter'}</span>
          ${answered
            ? `<button class="btn" data-action="qz-next" data-m="${m.id}">${run.i < qs.length - 1 ? 'Câu tiếp theo' : 'Xem kết quả'} ${icon('arrowR', 15)}</button>`
            : `<button class="btn" data-action="qz-check" data-m="${m.id}" ${run.pick == null ? 'disabled' : ''}>Trả lời</button>`}
        </div>
      </div>
    </div>`;
  }

  function quizAct(action, mid, o) {
    const m = modById(mid), run = qrGet(mid), qs = m.ex.quiz;
    if (action === 'pick' && run.answers[run.i] === undefined) run.pick = o;
    if (action === 'check' && run.pick != null) { run.answers[run.i] = run.pick; run.pick = null; }
    if (action === 'next' && run.answers[run.i] !== undefined) {
      if (run.i < qs.length - 1) run.i++;
      else {
        run.finished = true;
        const right = qs.filter((q, i) => run.answers[i] === q.answer).length;
        const wasPassed = quizPassed(m), prev = S.quiz[mid];
        S.quiz[mid] = { best: Math.max(prev ? prev.best : 0, right), last: right, at: Date.now() };
        save();
        if (!wasPassed && quizPassed(m)) toast('Chúc mừng! Bạn đã hoàn thành phần ôn tập 🎉');
        updateLearnParts();
      }
    }
    if (action === 'restart') quizRun[mid] = { i: 0, pick: null, answers: {}, finished: false };
    const it = itemById.get('q-' + mid);
    $('#lStage').innerHTML = stageQuiz(it);
    refreshMarks();
  }

  /* =========================================================
     ĐIỀU HƯỚNG
     ========================================================= */
  const NAV = [
    ['', 'home', 'Tổng quan'],
    ['learn', 'playc', 'Phòng học'],
    ['course', 'route', 'Lộ trình học'],
    ['practice', 'pencil', 'Bài tập'],
    ['notes', 'note', 'Ghi chú'],
    ['resources', 'folder', 'Tài nguyên'],
  ];
  const ROUTES = { '': renderHome, course: renderCourse, learn: renderLearn, practice: renderPractice, notes: renderNotes, resources: renderResources };
  let current = { name: '', arg: undefined, arg2: undefined };

  function parseHash() {
    const [name = '', arg, arg2] = location.hash.replace(/^#\/?/, '').split('/');
    return { name, arg, arg2 };
  }

  function render(keepScroll = false) {
    const h = parseHash();
    // Tương thích đường dẫn cũ & mục không hợp lệ
    if (h.name === 'lesson') { location.replace(`#/learn/v${h.arg}`); return; }
    if (h.name === 'learn' && !itemById.has(h.arg)) { location.replace(`#/learn/${(resumeItem() || ITEMS[0]).id}`); return; }
    if (!ROUTES[h.name]) h.name = '';

    const prevName = current.name;
    current = h;
    const y = window.scrollY;
    const learning = h.name === 'learn';
    document.body.classList.toggle('is-learn', learning);

    if (learning) {
      if (prevName !== 'learn') drawerOpen = false;
      $('#learnRoot').innerHTML = renderLearn(h.arg);
      $('#view').innerHTML = '';
      const it = itemById.get(h.arg);
      document.title = `${it.no} · ${it.title}`;
      requestAnimationFrame(() => {
        const cur = $('.it.current');
        if (cur) cur.scrollIntoView({ block: 'nearest' });
        if (it.type === 'task' && wsGet(it.task.id).tab === 'browser') updatePreview(S.code[it.task.id] ?? starterFor(it.task, it.module));
      });
    } else {
      $('#learnRoot').innerHTML = '';
      const view = $('#view');
      view.innerHTML = ROUTES[h.name](h.arg, h.arg2);
      if (!keepScroll) { view.classList.remove('enter'); void view.offsetWidth; view.classList.add('enter'); }
      document.title = 'Góc học tập · ' + C.title;
      if (h.name === 'course' && h.arg && !keepScroll) {
        requestAnimationFrame(() => $(`#m-${h.arg}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
      } else {
        window.scrollTo(0, keepScroll ? y : 0);
      }
    }

    $$('#nav a').forEach(a => a.classList.toggle('active', a.dataset.route === h.name));
    document.body.classList.remove('nav-open');
    refreshMarks();
    refreshChrome();
  }

  // Cập nhật trạng thái “đã xong / đã lưu” mà không vẽ lại trang (giữ video đang phát)
  function refreshMarks() {
    $$('[data-done-for]').forEach(el => el.classList.toggle('is-done', isDone(+el.dataset.doneFor)));
    $$('[data-mark-for]').forEach(el => el.classList.toggle('is-marked', isMarked(+el.dataset.markFor)));
    $$('[data-task-for]').forEach(el => el.classList.toggle('is-done', !!S.tasks[el.dataset.taskFor]));
    $$('[data-save-for]').forEach(el => { const it = itemById.get(el.dataset.saveFor); el.classList.toggle('is-saved', !!it && isSaved(it)); });
  }

  function refreshChrome() {
    const p = pct();
    $('#sidePct').textContent = p + '%';
    $('#sideBar').style.width = p + '%';
    $('#sideCount').textContent = `${itemsDone()}/${ITEMS.length} bài học`;
    $('#todayChip').innerHTML = `${icon('clock', 15)} ${Math.floor(todaySec() / 60)} phút hôm nay`;
    const dark = document.documentElement.dataset.theme === 'dark';
    $('#themeBtn').innerHTML = icon(dark ? 'sun' : 'moon');
  }

  /* =========================================================
     HÀNH ĐỘNG
     ========================================================= */
  function setDone(n, val, silent) {
    if (val) S.done[n] = Date.now(); else delete S.done[n];
    save();
    if (current.name === 'learn') updateLearnParts(); else render(true);
    refreshChrome();
    if (val && !silent) {
      const it = itemById.get('v' + n), next = ITEMS[it.idx + 1];
      if (itemsDone() === ITEMS.length) toast('Chúc mừng! Bạn đã hoàn thành toàn bộ khóa học 🏆');
      else toast(`Đã hoàn thành buổi ${n} 🎉`, current.name === 'learn' && next ? { href: `#/learn/${next.id}`, label: 'Bài tiếp →' } : null);
    }
  }

  function toggleTheme() {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    localStorage.setItem('goc-theme', next);
    refreshChrome();
    if (current.name === 'learn') $('#lTop').innerHTML = learnTop();
  }

  function toast(msg, action) {
    const t = $('#toast');
    t.innerHTML = `<span>${msg}</span>${action ? `<a href="${action.href}">${action.label}</a>` : ''}`;
    t.classList.add('show');
    clearTimeout(toast.t);
    toast.t = setTimeout(() => t.classList.remove('show'), 3600);
  }

  function download(name, content, type) {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([content], { type }));
    a.download = name; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }

  function exportNotes() {
    const md = [`# Ghi chú · ${C.title}`, ''];
    C.modules.forEach(m => {
      const its = m.items.filter(it => S.notes[noteKey(it)]?.trim());
      if (!its.length) return;
      md.push(`## ${m.index}. ${m.title}`, '');
      its.forEach(it => md.push(`### ${it.no} · ${it.title}`, '', S.notes[noteKey(it)].trim(), ''));
    });
    download(`ghi-chu-${dkey()}.md`, md.join('\n'), 'text/markdown');
  }

  function toggleSide() {
    const l = $('.learn'); if (!l) return;
    if (isMobile()) l.classList.toggle('side-open');
    else { sideCollapsed = !sideCollapsed; l.classList.toggle('side-off', sideCollapsed); }
  }

  document.addEventListener('click', e => {
    const el = e.target.closest('[data-action]');
    if (!el) {
      if (!e.target.closest('#pomo')) $('#pomo').classList.remove('open');
      return;
    }
    if (el.disabled) return;
    const n = +el.dataset.n;
    switch (el.dataset.action) {
      case 'toggle-done': e.preventDefault(); setDone(n, !isDone(n)); break;
      case 'toggle-save': {
        const it = itemById.get(el.dataset.id);
        if (it.type === 'video') { if (S.marks[it.lesson.n]) delete S.marks[it.lesson.n]; else S.marks[it.lesson.n] = Date.now(); }
        else if (S.saved[it.id]) delete S.saved[it.id]; else S.saved[it.id] = Date.now();
        save(); updateLearnParts(); refreshMarks();
        toast(isSaved(it) ? 'Đã lưu bài, xem lại ở bộ lọc “Đã lưu”' : 'Đã bỏ lưu bài');
        break;
      }
      case 'video': {
        const i = +el.dataset.i, v = byN.get(n).videos[i];
        S.vsel[n] = i; save();
        $('#player').src = preview(v.id);
        $('#driveLink').href = viewUrl(v.id);
        $('#vidMeta').textContent = `${v.label} · ${v.mb} MB`;
        $$('.vtabs button').forEach((b, j) => b.classList.toggle('on', j === i));
        break;
      }
      case 'video-done-next': {
        const it = itemById.get(el.dataset.id), next = ITEMS[it.idx + 1];
        setDone(it.lesson.n, true, true);
        if (next) location.hash = `#/learn/${next.id}`;
        break;
      }
      case 'locked': e.preventDefault(); toast('Hoàn thành các bài trước để mở khoá bài này 🔒'); break;
      case 'next-locked': toast(current.name === 'learn' && itemById.get(current.arg).type === 'task'
        ? 'Hoàn thành bài tập này để mở khoá bài tiếp theo'
        : 'Hoàn thành bài này để mở khoá bài tiếp theo'); break;
      case 'ch-toggle': {
        const id = el.dataset.m, sec = el.closest('.ch'), open = !sec.classList.contains('open');
        sec.classList.toggle('open', open); el.setAttribute('aria-expanded', open);
        open ? openChapters.add(id) : openChapters.delete(id);
        break;
      }
      case 'side-saved':
        sideFilter.saved = !sideFilter.saved;
        el.classList.toggle('on', sideFilter.saved);
        $('#lChapters').innerHTML = chaptersHtml(itemById.get(current.arg));
        break;
      case 'side-goto':
        if (current.arg === el.dataset.id) $('.it.current')?.scrollIntoView({ block: 'center', behavior: 'smooth' });
        else location.hash = `#/learn/${el.dataset.id}`;
        break;
      case 'side-toggle': toggleSide(); break;
      case 'drawer':
        drawerOpen = !drawerOpen;
        $('#lDrawer').classList.toggle('open', drawerOpen);
        if (drawerOpen) setTimeout(() => $('#noteArea')?.focus(), 250);
        break;
      case 'ws-tab': {
        const tab = el.dataset.tab, ws = el.closest('.ws'), st = wsGet(ws.dataset.task);
        st.tab = tab;
        $$('.ws-tabs button', ws).forEach(b => b.classList.toggle('on', b.dataset.tab === tab));
        $$('.ws-pane', ws).forEach(p => { p.hidden = p.dataset.pane !== tab; });
        if (tab === 'browser') updatePreview($('.code-editor', ws).value);
        break;
      }
      case 'ws-run': wsRun(el.dataset.id); break;
      case 'console-clear': { const id = current.arg.slice(2); wsGet(id).logs = []; paintWorkspace(id); break; }
      case 'reset-code': {
        const id = el.dataset.id, ta = $(`.code-editor[data-task="${id}"]`), { t, m } = TASKS.get(id);
        if (ta && confirm('Khôi phục code ban đầu? Code hiện tại sẽ bị thay thế.')) {
          delete S.code[id]; save();
          ta.value = starterFor(t, m);
          ta.dispatchEvent(new Event('input', { bubbles: true }));
          const st = wsGet(id); st.results = null; st.error = null; paintWorkspace(id);
        }
        break;
      }
      case 'self-complete': {
        const id = el.dataset.id;
        if (S.tasks[id]) delete S.tasks[id]; else S.tasks[id] = Date.now();
        save(); paintWorkspace(id); updateLearnParts();
        if (S.tasks[id]) {
          const next = ITEMS[itemById.get('t-' + id).idx + 1];
          toast('Đã hoàn thành bài tập ✓', next ? { href: `#/learn/${next.id}`, label: 'Bài tiếp →' } : null);
        }
        break;
      }
      case 'qz-pick': quizAct('pick', el.dataset.m, +el.dataset.o); break;
      case 'qz-check': quizAct('check', el.dataset.m); break;
      case 'qz-next': quizAct('next', el.dataset.m); break;
      case 'qz-restart': quizAct('restart', el.dataset.m); break;
      case 'toggle-module': {
        const id = el.dataset.m, sec = el.closest('.module');
        const open = !sec.classList.contains('open');
        sec.classList.toggle('open', open); el.setAttribute('aria-expanded', open);
        open ? openModules.add(id) : openModules.delete(id);
        break;
      }
      case 'filter': courseFilter = el.dataset.f; render(true); break;
      case 'theme': toggleTheme(); break;
      case 'search': openSearch(); break;
      case 'menu': document.body.classList.toggle('nav-open'); break;
      case 'export': download(`goc-hoc-tap-${dkey()}.json`, JSON.stringify(S, null, 2), 'application/json'); toast('Đã tải file sao lưu'); break;
      case 'import': $('#importFile').click(); break;
      case 'reset':
        if (confirm('Xoá toàn bộ tiến độ, ghi chú, bài làm và thời gian học? Hành động này không thể hoàn tác.')) {
          S = fresh(); save(); render(); toast('Đã xoá dữ liệu');
        }
        break;
      case 'export-notes': exportNotes(); break;
      case 'pomo-open': $('#pomo').classList.toggle('open'); break;
      case 'pomo-start': pomoToggle(); break;
      case 'pomo-reset': pomoSet(P.mode); break;
      case 'pomo-mode': pomoSet(el.dataset.mode); break;
    }
  });

  // Gõ phím: ghi chú tự lưu, code tự lưu, lọc danh sách
  let noteTimer, previewTimer;
  document.addEventListener('input', e => {
    const t = e.target;
    if (t.id === 'noteArea') {
      $('#saveState').textContent = 'Đang lưu…';
      clearTimeout(noteTimer);
      noteTimer = setTimeout(() => {
        const k = t.dataset.key;
        if (t.value.trim()) S.notes[k] = t.value; else delete S.notes[k];
        save();
        $('#saveState').textContent = 'Đã lưu ✓';
        const btn = $('.l-foot-btn');
        if (btn) { const has = !!t.value.trim(), dot = $('.dot-badge', btn); if (has && !dot) btn.insertAdjacentHTML('beforeend', '<i class="dot-badge"></i>'); if (!has && dot) dot.remove(); }
      }, 450);
    } else if (t.classList.contains('code-editor')) {
      const id = t.dataset.task;
      S.code[id] = t.value; save();
      const g = t.parentElement.querySelector('.gutter');
      if (g) { const lines = t.value.split('\n').length; if (g.childNodes.length === 0 || g.textContent.split('\n').length !== lines) g.textContent = gutter(t.value); g.scrollTop = t.scrollTop; }
      if (wsGet(id).tab === 'browser') { clearTimeout(previewTimer); previewTimer = setTimeout(() => updatePreview(t.value), 500); }
    } else if (t.id === 'lSearch') {
      sideFilter.q = t.value;
      $('#lChapters').innerHTML = chaptersHtml(itemById.get(current.arg));
    } else if (t.id === 'notesFilter') {
      const terms = norm(t.value).split(/\s+/).filter(Boolean);
      $$('.note-item').forEach(c => { c.hidden = !terms.every(w => c.dataset.search.includes(w)); });
    }
  });

  // Đồng bộ cuộn số dòng với khung code
  document.addEventListener('scroll', e => {
    const t = e.target;
    if (t.classList && t.classList.contains('code-editor')) { const g = t.parentElement.querySelector('.gutter'); if (g) g.scrollTop = t.scrollTop; }
  }, true);

  document.addEventListener('change', e => {
    const t = e.target;
    if (t.id === 'setName') { S.name = t.value.trim() || 'bạn'; save(); toast('Đã lưu tên hiển thị'); }
    if (t.id === 'setGoal') { S.goal = Math.min(600, Math.max(5, +t.value || 60)); t.value = S.goal; save(); toast('Đã cập nhật mục tiêu'); }
    if (t.id === 'setSeq') { S.sequential = t.checked; save(); toast(t.checked ? 'Đã bật học tuần tự' : 'Đã tắt học tuần tự, mọi bài đều mở'); }
    if (t.id === 'preserveLog') { S.preserveLog = t.checked; save(); }
    if (t.classList.contains('self-cb')) {
      const id = t.dataset.id, i = +t.dataset.i;
      const arr = S.checks[id] || (S.checks[id] = []);
      arr[i] = t.checked; save();
      paintWorkspace(id);
    }
    if (t.id === 'importFile' && t.files[0]) {
      t.files[0].text().then(txt => {
        const data = JSON.parse(txt);
        if (typeof data !== 'object' || !data.done) throw new Error();
        S = { ...fresh(), ...data }; save(); render(); toast('Khôi phục dữ liệu thành công');
      }).catch(() => toast('File không hợp lệ')).finally(() => { t.value = ''; });
    }
  });

  /* =========================================================
     TÌM KIẾM NHANH
     ========================================================= */
  const modal = $('#searchModal'), sInput = $('#searchInput'), sList = $('#searchResults');
  let sItems = [], sIdx = 0;
  const INDEX = ITEMS.map(it => ({
    it,
    text: norm(`${it.no} ${it.title} ${it.module.title} ${it.type === 'video' ? `buoi ${it.lesson.n} ${it.lesson.tags.join(' ')}` : it.type === 'task' ? 'bai tap ' + it.task.brief : 'trac nghiem on tap'}`),
  }));

  function openSearch() { modal.hidden = false; sInput.value = ''; runSearch(); setTimeout(() => sInput.focus(), 10); }
  function closeSearch() { modal.hidden = true; }
  function runSearch() {
    const terms = norm(sInput.value).split(/\s+/).filter(Boolean);
    sItems = !terms.length
      ? [resumeItem(), ...ITEMS.filter(isSaved)].filter(Boolean).filter((x, i, a) => a.indexOf(x) === i).slice(0, 8)
      : INDEX.filter(x => terms.every(w => x.text.includes(w) || norm(S.notes[noteKey(x.it)] || '').includes(w))).map(x => x.it).slice(0, 14);
    sIdx = 0;
    sList.innerHTML = sItems.length ? (!terms.length ? '<li class="s-label">Gợi ý</li>' : '') + sItems.map((it, i) => `
      <li><a href="#/learn/${it.id}" class="${i === 0 ? 'sel' : ''}" style="--h:${it.module.hue}">
        <span class="s-n ${itemDone(it) ? 'done' : ''}">${itemDone(it) ? icon('check', 13) : icon(typeIcon(it), 15)}</span>
        <span class="s-t">${it.no} · ${esc(it.title)}<small>${esc(typeLabel(it))} · ${esc(it.module.title)}</small></span>
        ${itemUnlocked(it) ? icon('right', 15) : icon('lock', 14)}
      </a></li>`).join('') : '<li class="s-empty">Không tìm thấy bài học phù hợp</li>';
  }
  function moveSel(d) {
    if (!sItems.length) return;
    sIdx = (sIdx + d + sItems.length) % sItems.length;
    $$('a', sList).forEach((a, i) => a.classList.toggle('sel', i === sIdx));
    $$('a', sList)[sIdx].scrollIntoView({ block: 'nearest' });
  }
  sInput.addEventListener('input', runSearch);
  sInput.addEventListener('keydown', e => {
    if (e.key === 'ArrowDown') { e.preventDefault(); moveSel(1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); moveSel(-1); }
    else if (e.key === 'Enter' && sItems[sIdx]) { location.hash = `#/learn/${sItems[sIdx].id}`; closeSearch(); }
  });
  modal.addEventListener('click', e => { if (e.target === modal || e.target.closest('a')) closeSearch(); });

  /* ---------- Trình soạn code: Tab, tự thụt lề, Ctrl+Enter ---------- */
  document.addEventListener('keydown', e => {
    const t = e.target;
    if (!t.classList || !t.classList.contains('code-editor')) return;
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); wsRun(t.dataset.task); return; }
    const insert = text => { t.setRangeText(text, t.selectionStart, t.selectionEnd, 'end'); t.dispatchEvent(new Event('input', { bubbles: true })); };
    if (e.key === 'Tab' && !e.shiftKey) { e.preventDefault(); insert('  '); }
    else if (e.key === 'Enter' && !e.shiftKey) {
      const before = t.value.slice(0, t.selectionStart);
      const line = before.slice(before.lastIndexOf('\n') + 1);
      const indent = line.match(/^\s*/)[0] + (/[{([>]\s*$/.test(line) ? '  ' : '');
      e.preventDefault(); insert('\n' + indent);
    }
  });

  /* ---------- Phím tắt ---------- */
  document.addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); modal.hidden ? openSearch() : closeSearch(); return; }
    if (e.key === 'Escape') {
      closeSearch(); $('#pomo').classList.remove('open'); document.body.classList.remove('nav-open');
      if (drawerOpen) { drawerOpen = false; $('#lDrawer')?.classList.remove('open'); }
      $('.learn')?.classList.remove('side-open');
      return;
    }
    const typing = /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName);
    if (typing || e.ctrlKey || e.metaKey || e.altKey || !modal.hidden) return;
    const k = e.key.toLowerCase();
    if (k === '/') { e.preventDefault(); openSearch(); return; }
    if (k === 't') { toggleTheme(); return; }
    if (current.name !== 'learn') return;
    const it = itemById.get(current.arg), next = ITEMS[it.idx + 1], prev = ITEMS[it.idx - 1];
    if (k === 'n' && next) {
      if (itemUnlocked(next)) location.hash = `#/learn/${next.id}`;
      else toast('Hoàn thành bài này để mở khoá bài tiếp theo');
    }
    if (k === 'p' && prev) location.hash = `#/learn/${prev.id}`;
    if (k === 'd' && it.type === 'video' && itemUnlocked(it)) setDone(it.lesson.n, !isDone(it.lesson.n));
    if (it.type === 'quiz' && itemUnlocked(it)) {
      const run = qrGet(it.module.id);
      if (run.finished) return;
      if (/^[1-6]$/.test(k) && +k <= it.module.ex.quiz[run.i].options.length) quizAct('pick', it.module.id, +k - 1);
      if (e.key === 'Enter') { e.preventDefault(); quizAct(run.answers[run.i] === undefined ? 'check' : 'next', it.module.id); }
    }
  });

  /* =========================================================
     POMODORO
     ========================================================= */
  const P = { mode: 'focus', dur: { focus: 25 * 60, break: 5 * 60 }, left: 25 * 60, running: false, end: 0 };
  const mmss = s => `${pad(Math.floor(s / 60))}:${pad(s % 60)}`;

  function pomoSet(mode) { P.mode = mode; P.running = false; P.left = P.dur[mode]; pomoRender(); }
  function pomoToggle() {
    if (P.running) { P.running = false; P.left = Math.max(0, Math.round((P.end - Date.now()) / 1000)); }
    else { P.running = true; P.end = Date.now() + P.left * 1000; }
    pomoRender();
  }
  function beep() {
    try {
      const ac = new (window.AudioContext || window.webkitAudioContext)();
      [0, 0.25, 0.5].forEach(t => {
        const o = ac.createOscillator(), g = ac.createGain();
        o.frequency.value = 880; o.connect(g); g.connect(ac.destination);
        g.gain.setValueAtTime(0.0001, ac.currentTime + t);
        g.gain.exponentialRampToValueAtTime(0.25, ac.currentTime + t + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + t + 0.2);
        o.start(ac.currentTime + t); o.stop(ac.currentTime + t + 0.22);
      });
    } catch { /* không có âm thanh cũng không sao */ }
  }
  function pomoTick() {
    if (!P.running) return;
    P.left = Math.max(0, Math.round((P.end - Date.now()) / 1000));
    if (P.left === 0) {
      const wasFocus = P.mode === 'focus';
      beep();
      pomoSet(wasFocus ? 'break' : 'focus');
      toast(wasFocus ? 'Hết phiên tập trung, nghỉ 5 phút nhé ☕' : 'Hết giờ nghỉ, quay lại học thôi! 💪');
      return;
    }
    pomoRender();
  }
  function pomoRender() {
    const total = P.dur[P.mode], prog = 1 - P.left / total;
    $('#pomoPill').innerHTML = `${icon('timer', 15)} <span class="mono">${mmss(P.left)}</span>`;
    $('#pomoPill').classList.toggle('running', P.running);
    $('#pomoPill').classList.toggle('is-break', P.mode === 'break');
    $('#pomoPop').innerHTML = `
      <div class="pomo-modes">
        <button class="${P.mode === 'focus' ? 'on' : ''}" data-action="pomo-mode" data-mode="focus">Tập trung · 25′</button>
        <button class="${P.mode === 'break' ? 'on' : ''}" data-action="pomo-mode" data-mode="break">Nghỉ · 5′</button>
      </div>
      <div class="pomo-time mono">${mmss(P.left)}</div>
      ${bar(Math.round(prog * 100))}
      <div class="pomo-ctrl">
        <button class="btn" data-action="pomo-start">${icon(P.running ? 'pause' : 'play', 16)} ${P.running ? 'Tạm dừng' : 'Bắt đầu'}</button>
        <button class="icon-btn" data-action="pomo-reset" title="Đặt lại">${icon('reset')}</button>
      </div>
      <p class="muted small">Thời gian tập trung được cộng vào nhịp học của bạn.</p>`;
  }
  setInterval(pomoTick, 1000);

  /* =========================================================
     THEO DÕI THỜI GIAN HỌC
     Cộng thời gian khi đang ở phòng học và có tương tác / đang xem video,
     hoặc đang chạy phiên Pomodoro “Tập trung”.
     ========================================================= */
  let lastInput = Date.now();
  ['pointermove', 'keydown', 'scroll', 'pointerdown'].forEach(ev => addEventListener(ev, () => { lastInput = Date.now(); }, { passive: true, capture: true }));
  const TICK = 15;
  setInterval(() => {
    if (document.visibilityState !== 'visible') return;
    const watching = document.activeElement?.tagName === 'IFRAME';
    const learning = current.name === 'learn' && (watching || Date.now() - lastInput < 5 * 60 * 1000);
    if (!learning && !(P.running && P.mode === 'focus')) return;
    const k = dkey();
    S.log[k] = (S.log[k] || 0) + TICK;
    save(); refreshChrome();
  }, TICK * 1000);

  /* ---------- Khởi động ---------- */
  $('#nav').innerHTML = NAV.map(([r, ic, label]) => `<a href="#/${r}" data-route="${r}">${icon(ic)}<span>${label}</span></a>`).join('');
  $('#menuBtn').innerHTML = icon('menu');
  $$('.search-ico').forEach(s => { s.innerHTML = icon('search', 17); });
  addEventListener('hashchange', () => render());
  addEventListener('storage', e => {
    if (e.key !== KEY) return;
    S = load();
    if (current.name === 'learn') updateLearnParts(); else render(true);
  });
  pomoRender();
  render();
})();
