/* =========================================================
   GÓC HỌC TẬP — logic ứng dụng đa khóa học (chạy trực tiếp)
   Hỗ trợ:
   - Nhiều khóa học độc lập tiến độ (PHP 8, MySQL & Laravel · Backend Node.js)
   - Video bài giảng từ YouTube & Google Drive + tài liệu web đi kèm
   - Phòng học 3 cột kiểu F8:
     • Chấm tự động JavaScript (sandbox iframe)
     • Chấm tự động HTML / DOM + Xem trước Trình duyệt
     • Chấm tự động truy vấn MySQL trên CSDL mẫu có sẵn + Xem bảng dữ liệu
     • Kiểm tra cú pháp & chuẩn bảo mật PHP 8 / PDO / Laravel
     • Tự kiểm tra theo checklist cho bài tập dự án trên máy
   ========================================================= */
(() => {
  'use strict';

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
    db: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5"/><path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
    layers: '<path d="m12 3 9 4.5-9 4.5-9-4.5z"/><path d="m3 12 9 4.5 9-4.5"/><path d="m3 16.5 9 4.5 9-4.5"/>',
  };
  const icon = (name, size = 18) =>
    `<svg class="i" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name]}</svg>`;

  /* =========================================================
     CHỈ MỤC ĐA KHÓA HỌC
     ========================================================= */
  const LEVEL = { 'Dễ': 'easy', 'Vừa': 'mid', 'Khó': 'hard' };
  const FILE_BY_MOD = { m2: 'terminal.sh', m4: 'views/home.pug', m9: 'src/index.ts' };
  const taskKind = t => (t.psd ? 'psd' : t.dom ? 'html' : t.tests ? 'js' : t.sql ? 'sql' : t.php ? 'php' : t.prompt ? 'prompt' : t.ps ? 'ps' : 'self');
  const taskFile = (t, m) => t.file || (t.psd ? 'thiet-ke.psd' : t.dom ? 'index.html' : t.sql ? 'query.sql' : t.php ? 'index.php' : t.prompt ? 'prompt.xml' : t.ps ? 'workflow.md' : FILE_BY_MOD[m.id] || 'bai-lam.js');

  const COURSES = [];
  const courseMap = new Map();
  const globalItemMap = new Map();
  const globalModMap = new Map();
  const globalTaskMap = new Map();
  const globalLessonMap = new Map();

  function registerCourse(course, exMap) {
    if (!course) return;
    course.lessons = [];
    course.byN = new Map();
    course.tasks = new Map();
    course.items = [];
    course.itemById = new Map();
    course.modById = id => course.modules.find(m => m.id === id);

    course.modules.forEach((m, i) => {
      m.index = i + 1;
      m.course = course;
      globalModMap.set(m.id, m);
      m.lessons.forEach((l, li) => {
        l.module = m;
        l.course = course;
        if (l.num == null) l.num = typeof l.n === 'number' ? l.n : li + 1;
        course.lessons.push(l);
        course.byN.set(String(l.n), l);
        globalLessonMap.set(String(l.n), l);
      });
      if (exMap && exMap[m.id]) {
        m.ex = exMap[m.id];
        m.ex.tasks.forEach(t => {
          course.tasks.set(t.id, { t, m, course });
          globalTaskMap.set(t.id, { t, m, course });
        });
      }
    });
    course.lessons.sort((a, b) => a.num - b.num);
    course.allTasks = [...course.tasks.values()];

    course.modules.forEach(m => {
      const after = {};
      (m.ex ? m.ex.tasks : []).forEach(t => {
        const own = t.lessons.filter(n => m.lessons.some(l => String(l.n) === String(n)));
        let targetKey = String(m.lessons[m.lessons.length - 1].n);
        if (own.length) {
          const matched = own.map(n => course.byN.get(String(n))).filter(Boolean).sort((a, b) => a.num - b.num);
          if (matched.length) targetKey = String(matched[matched.length - 1].n);
        }
        (after[targetKey] ||= []).push(t);
      });
      const items = [];
      m.lessons.forEach(l => {
        items.push({ type: 'video', id: 'v' + l.n, lesson: l, title: l.title });
        (after[String(l.n)] || []).forEach(t => items.push({ type: 'task', id: 't-' + t.id, task: t, title: t.title }));
      });
      if (m.ex && m.ex.quiz.length) items.push({ type: 'quiz', id: 'q-' + m.id, title: 'Ôn tập: ' + m.title });
      items.forEach((it, i) => {
        it.module = m;
        it.course = course;
        it.no = `${m.index}.${i + 1}`;
        it.idx = course.items.length;
        course.items.push(it);
        course.itemById.set(it.id, it);
        globalItemMap.set(it.id, it);
      });
      m.items = items;
    });

    COURSES.push(course);
    courseMap.set(course.id, course);
  }

  registerCourse(window.PS_COURSE, window.PS_EXERCISES);
  registerCourse(window.CLAUDE_COURSE, window.CLAUDE_EXERCISES);
  registerCourse(window.FE_COURSE, window.FE_EXERCISES);
  registerCourse(window.DSA_COURSE, window.DSA_EXERCISES);
  registerCourse(window.PHP_COURSE, window.PHP_EXERCISES);
  registerCourse(window.COURSE, window.EXERCISES);

  /* =========================================================
     LƯU TRỮ
     ========================================================= */
  const KEY = 'goc-hoc-tap:v1';
  const fresh = () => ({
    name: 'Hùng', goal: 60, sequential: true, preserveLog: false,
    course: COURSES[0]?.id || 'php-mysql',
    curByCourse: {},
    done: {}, notes: {}, marks: {}, saved: {}, log: {}, last: null, cur: null, vsel: {},
    quiz: {}, tasks: {}, code: {}, checks: {},
  });
  let S = load();
  function load() {
    try {
      const raw = JSON.parse(localStorage.getItem(KEY) || '{}');
      const st = { ...fresh(), ...raw, curByCourse: { ...(raw.curByCourse || {}) } };
      if (!courseMap.has(st.course)) st.course = COURSES[0]?.id || 'php-mysql';
      if (st.cur && !st.curByCourse.nodejs && globalItemMap.get(st.cur)?.course.id === 'nodejs') {
        st.curByCourse.nodejs = st.cur;
      }
      return st;
    } catch { return fresh(); }
  }
  const save = () => localStorage.setItem(KEY, JSON.stringify(S));

  const getCourse = () => courseMap.get(S.course) || COURSES[0];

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
    if (!isActiveDay(dkey(d), dd)) d.setDate(d.getDate() - 1);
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
  const tasksDone = (c = getCourse()) => c.allTasks.filter(x => S.tasks[x.t.id]).length;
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
  const itemUnlocked = it => !S.sequential || it.idx === 0 || itemDone(it) || itemDone(it.course.items[it.idx - 1]);
  const itemsDone = (c = getCourse()) => c.items.filter(itemDone).length;
  const pct = (c = getCourse()) => (c.items.length ? Math.round((itemsDone(c) / c.items.length) * 100) : 0);

  function resumeItem(c = getCourse()) {
    const savedId = S.curByCourse[c.id] || (c.id === 'nodejs' ? S.cur : null);
    const cur = c.itemById.get(savedId);
    if (cur && !itemDone(cur) && itemUnlocked(cur)) return cur;
    return c.items.find(it => !itemDone(it) && itemUnlocked(it)) || null;
  }

  const isSaved = it => (it.type === 'video' ? !!S.marks[it.lesson.n] : !!S.saved[it.id]);
  const noteKey = it => (it.type === 'video' ? String(it.lesson.n) : it.id);
  const typeIcon = it => (it.type === 'video' ? 'playc' : it.type === 'task' ? 'pencil' : 'help');

  const vidEmbedUrl = v => (v.src === 'yt'
    ? `https://www.youtube.com/embed/${v.id}?rel=0&modestbranding=1`
    : `https://drive.google.com/file/d/${v.id}/preview`);
  const vidExternalUrl = v => (v.src === 'yt'
    ? `https://www.youtube.com/watch?v=${v.id}`
    : `https://drive.google.com/file/d/${v.id}/view`);
  const vidExternalLabel = v => (v.src === 'yt' ? 'Xem trên YouTube' : 'Mở trên Google Drive');
  const fmtMb = mb => (mb >= 1024 ? `${(mb / 1024).toFixed(2)} GB` : `${mb} MB`);
  const vidMetaText = v => (v.src === 'yt'
    ? `${v.label}${v.channel ? ' · ' + v.channel : ''}${v.dur ? ' · ' + v.dur : ''}`
    : `${v.label}${v.mb ? ' · ' + fmtMb(v.mb) : ''}`);
  const resUrl = r => r.url || `https://drive.google.com/file/d/${r.id}/view`;

  const typeLabel = it => {
    if (it.type === 'video') {
      const v0 = it.lesson.videos[0];
      const isSlideOnly = /^Slide\b/i.test(v0.label || '');
      const info = v0.src === 'yt' ? (v0.dur || 'YouTube') : (v0.mb ? fmtMb(v0.mb) : 'Drive');
      return `${isSlideOnly ? 'Slide' : 'Video'} · ${info}${it.lesson.videos.length > 1 ? ` · ${it.lesson.videos.length} phần` : ''}`;
    }
    if (it.type === 'task') {
      return `Bài tập · ${it.task.level}${taskKind(it.task) !== 'self' ? ' · chấm tự động' : ''}`;
    }
    return `Trắc nghiệm · ${it.module.ex.quiz.length} câu`;
  };

  /* =========================================================
     BỘ CHẠY SQL TRỰC TIẾP TRÊN TRÌNH DUYỆT (MINI-MYSQL)
     ========================================================= */
  function stripSqlComments(sql) {
    return String(sql || '')
      .replace(/\/\*[\s\S]*?\*\//g, ' ')
      .replace(/--[^\n]*/g, ' ')
      .trim()
      .replace(/;+\s*$/, '')
      .trim();
  }

  function splitTopLevel(str, sepChar = ',') {
    const out = [];
    let cur = '', depth = 0, q = '';
    for (let i = 0; i < str.length; i++) {
      const ch = str[i];
      if (q) {
        cur += ch;
        if (ch === q && str[i - 1] !== '\\') q = '';
        continue;
      }
      if (ch === "'" || ch === '"' || ch === '`') { q = ch; cur += ch; continue; }
      if (ch === '(') { depth++; cur += ch; continue; }
      if (ch === ')') { depth = Math.max(0, depth - 1); cur += ch; continue; }
      if (depth === 0 && ch === sepChar) { out.push(cur.trim()); cur = ''; continue; }
      cur += ch;
    }
    if (cur.trim()) out.push(cur.trim());
    return out;
  }

  function tokenizeSql(str) {
    const tokens = [];
    let i = 0;
    while (i < str.length) {
      const ch = str[i];
      if (/\s/.test(ch)) { i++; continue; }
      if (ch === "'" || ch === '"') {
        let val = ''; i++;
        while (i < str.length && !(str[i] === ch && str[i - 1] !== '\\')) val += str[i++];
        i++;
        tokens.push({ t: 'str', v: val });
        continue;
      }
      if (ch === '`') {
        let val = ''; i++;
        while (i < str.length && str[i] !== '`') val += str[i++];
        i++;
        tokens.push({ t: 'id', v: val });
        continue;
      }
      if ('(),*'.includes(ch)) { tokens.push({ t: 'sym', v: ch }); i++; continue; }
      const two = str.slice(i, i + 2);
      if (['<=', '>=', '!=', '<>'].includes(two)) { tokens.push({ t: 'op', v: two }); i += 2; continue; }
      if ('=<>+-/'.includes(ch)) { tokens.push({ t: 'op', v: ch }); i++; continue; }
      if (/\d/.test(ch)) {
        let num = '';
        while (i < str.length && /[\d.]/.test(str[i])) num += str[i++];
        tokens.push({ t: 'num', v: Number(num) });
        continue;
      }
      let word = '';
      while (i < str.length && /[\w.]/.test(str[i])) word += str[i++];
      if (word) tokens.push({ t: 'id', v: word });
      else i++;
    }
    return tokens;
  }

  function resolveField(ctx, ref) {
    const clean = ref.replace(/`/g, '').trim();
    if (Object.prototype.hasOwnProperty.call(ctx.out || {}, clean)) return ctx.out[clean];
    if (clean.includes('.')) {
      const [tbl, col] = clean.split('.');
      const tRow = ctx.tables[tbl.toLowerCase()];
      if (!tRow) throw new Error(`Không tìm thấy bảng hoặc bí danh "${tbl}".`);
      if (!(col in tRow)) throw new Error(`Cột "${col}" không tồn tại trên "${tbl}".`);
      return tRow[col];
    }
    for (const k of Object.keys(ctx.flat)) {
      if (k.toLowerCase() === clean.toLowerCase()) return ctx.flat[k];
    }
    throw new Error(`Không tìm thấy cột "${clean}".`);
  }

  function evalAtom(ctx, exprStr) {
    const s = exprStr.trim();
    if (/^'(.*)'$/s.test(s) || /^"(.*)"$/s.test(s)) return s.slice(1, -1);
    if (/^-?\d+(\.\d+)?$/.test(s)) return Number(s);
    if (/^null$/i.test(s)) return null;
    if (/^true$/i.test(s)) return true;
    if (/^false$/i.test(s)) return false;
    const aggM = s.match(/^(COUNT|SUM|AVG|MIN|MAX)\s*\(\s*(\*|[\w.`]+)\s*\)$/i);
    if (aggM && ctx.groupRows) {
      const fn = aggM[1].toUpperCase(), arg = aggM[2];
      if (fn === 'COUNT') {
        if (arg === '*') return ctx.groupRows.length;
        return ctx.groupRows.filter(r => resolveField(r, arg) != null).length;
      }
      const vals = ctx.groupRows.map(r => Number(resolveField(r, arg))).filter(v => !Number.isNaN(v));
      if (!vals.length) return 0;
      if (fn === 'SUM') return vals.reduce((a, b) => a + b, 0);
      if (fn === 'AVG') return vals.reduce((a, b) => a + b, 0) / vals.length;
      if (fn === 'MIN') return Math.min(...vals);
      if (fn === 'MAX') return Math.max(...vals);
    }
    return resolveField(ctx, s);
  }

  function splitLogical(str, kw) {
    const out = [];
    let depth = 0, q = '', last = 0;
    const re = new RegExp(`\\b${kw}\\b`, 'ig');
    for (let i = 0; i < str.length; i++) {
      const ch = str[i];
      if (q) { if (ch === q && str[i - 1] !== '\\') q = ''; continue; }
      if (ch === "'" || ch === '"' || ch === '`') { q = ch; continue; }
      if (ch === '(') depth++;
      else if (ch === ')') depth = Math.max(0, depth - 1);
    }
    let m;
    while ((m = re.exec(str)) !== null) {
      // check depth/quote at m.index
      let d = 0, qq = '';
      for (let i = 0; i < m.index; i++) {
        const ch = str[i];
        if (qq) { if (ch === qq && str[i - 1] !== '\\') qq = ''; continue; }
        if (ch === "'" || ch === '"' || ch === '`') { qq = ch; continue; }
        if (ch === '(') d++; else if (ch === ')') d = Math.max(0, d - 1);
      }
      if (d === 0 && !qq) {
        out.push(str.slice(last, m.index).trim());
        last = m.index + m[0].length;
      }
    }
    out.push(str.slice(last).trim());
    return out;
  }

  function evalCond(ctx, condStr) {
    let s = condStr.trim();
    if (!s) return true;
    while (s.startsWith('(') && s.endsWith(')')) {
      let d = 0, wrapped = true, q = '';
      for (let i = 0; i < s.length; i++) {
        const ch = s[i];
        if (q) { if (ch === q && s[i - 1] !== '\\') q = ''; continue; }
        if (ch === "'" || ch === '"' || ch === '`') { q = ch; continue; }
        if (ch === '(') d++; else if (ch === ')') d--;
        if (d === 0 && i < s.length - 1) { wrapped = false; break; }
      }
      if (wrapped) s = s.slice(1, -1).trim(); else break;
    }
    const ors = splitLogical(s, 'OR');
    if (ors.length > 1) return ors.some(p => evalCond(ctx, p));
    const ands = splitLogical(s, 'AND');
    if (ands.length > 1) return ands.every(p => evalCond(ctx, p));
    if (/^NOT\s+/i.test(s)) return !evalCond(ctx, s.replace(/^NOT\s+/i, ''));

    let m = s.match(/^(.+?)\s+IS\s+(NOT\s+)?NULL$/i);
    if (m) {
      const v = evalAtom(ctx, m[1]);
      return m[2] ? v != null : v == null;
    }
    m = s.match(/^(.+?)\s+(NOT\s+)?LIKE\s+(.+)$/i);
    if (m) {
      const v = String(evalAtom(ctx, m[1]) ?? '');
      const pat = String(evalAtom(ctx, m[3])).replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/%/g, '.*').replace(/_/g, '.');
      const ok = new RegExp(`^${pat}$`, 'i').test(v);
      return m[2] ? !ok : ok;
    }
    m = s.match(/^(.+?)\s+(NOT\s+)?IN\s*\((.+)\)$/i);
    if (m) {
      const v = evalAtom(ctx, m[1]);
      const list = splitTopLevel(m[3]).map(x => evalAtom(ctx, x));
      const ok = list.includes(v);
      return m[2] ? !ok : ok;
    }
    m = s.match(/^(.+?)\s+BETWEEN\s+(.+?)\s+AND\s+(.+)$/i);
    if (m) {
      const v = evalAtom(ctx, m[1]), a = evalAtom(ctx, m[2]), b = evalAtom(ctx, m[3]);
      return v >= a && v <= b;
    }
    m = s.match(/^(.+?)\s*(<=|>=|!=|<>|=|<|>)\s*(.+)$/);
    if (m) {
      const a = evalAtom(ctx, m[1]), op = m[2], b = evalAtom(ctx, m[3]);
      if (a == null || b == null) return false;
      if (op === '=') return a === b;
      if (op === '!=' || op === '<>') return a !== b;
      if (op === '<') return a < b;
      if (op === '<=') return a <= b;
      if (op === '>') return a > b;
      if (op === '>=') return a >= b;
    }
    throw new Error(`Không hiểu điều kiện "${s}".`);
  }

  function runMiniSql(rawSql, db = window.SQL_DB) {
    const clean = stripSqlComments(rawSql);
    if (!clean) return { error: 'Câu truy vấn đang để trống.' };
    if (!/^SELECT\b/i.test(clean)) return { error: 'Trong bài tập này, hãy viết câu truy vấn bắt đầu bằng SELECT.' };

    // Tách các mệnh đề cấp cao nhất
    const clauseRe = /\b(SELECT|FROM|WHERE|GROUP\s+BY|HAVING|ORDER\s+BY|LIMIT)\b/ig;
    const hits = [];
    let m;
    while ((m = clauseRe.exec(clean)) !== null) {
      let d = 0, q = '';
      for (let i = 0; i < m.index; i++) {
        const ch = clean[i];
        if (q) { if (ch === q && clean[i - 1] !== '\\') q = ''; continue; }
        if (ch === "'" || ch === '"' || ch === '`') { q = ch; continue; }
        if (ch === '(') d++; else if (ch === ')') d = Math.max(0, d - 1);
      }
      if (d === 0 && !q) hits.push({ kw: m[1].toUpperCase().replace(/\s+/g, ' '), idx: m.index, end: m.index + m[0].length });
    }
    const parts = {};
    hits.forEach((h, i) => {
      const nextIdx = hits[i + 1] ? hits[i + 1].idx : clean.length;
      parts[h.kw] = clean.slice(h.end, nextIdx).trim();
    });
    if (!parts.SELECT || !parts.FROM) return { error: 'Câu lệnh SELECT cần có đầy đủ SELECT ... FROM <tên_bảng>.' };

    try {
      // Phân tích FROM và các JOIN
      const joinSplit = parts.FROM.split(/\b((?:INNER\s+|LEFT\s+(?:OUTER\s+)?)?JOIN)\b/i);
      const parseTbl = spec => {
        const t = spec.trim().split(/\s+(?:AS\s+)?/i);
        const name = t[0].replace(/`/g, '').toLowerCase();
        if (!db[name]) throw new Error(`Bảng "${t[0]}" không có trong cơ sở dữ liệu mẫu.`);
        const alias = (t[1] || name).replace(/`/g, '').toLowerCase();
        return { name, alias, rows: db[name] };
      };
      const base = parseTbl(joinSplit[0]);
      let dataset = base.rows.map(r => {
        const tables = { [base.name]: r, [base.alias]: r };
        return { tables, flat: { ...r } };
      });

      for (let i = 1; i < joinSplit.length; i += 2) {
        const joinType = joinSplit[i].toUpperCase();
        const isLeft = joinType.includes('LEFT');
        const rest = joinSplit[i + 1];
        const onMatch = rest.match(/^([\s\S]+?)\s+\bON\b\s+([\s\S]+)$/i);
        if (!onMatch) throw new Error('Mệnh đề JOIN thiếu điều kiện ON (ví dụ: JOIN categories c ON p.category_id = c.id).');
        const right = parseTbl(onMatch[1]);
        const onCond = onMatch[2].trim();
        const nextSet = [];
        const nullRow = Object.fromEntries(Object.keys(right.rows[0] || {}).map(k => [k, null]));
        for (const leftCtx of dataset) {
          let matched = 0;
          for (const rRow of right.rows) {
            const combined = {
              tables: { ...leftCtx.tables, [right.name]: rRow, [right.alias]: rRow },
              flat: { ...rRow, ...leftCtx.flat },
            };
            if (evalCond(combined, onCond)) {
              nextSet.push(combined);
              matched++;
            }
          }
          if (isLeft && matched === 0) {
            nextSet.push({
              tables: { ...leftCtx.tables, [right.name]: nullRow, [right.alias]: nullRow },
              flat: { ...nullRow, ...leftCtx.flat },
            });
          }
        }
        dataset = nextSet;
      }

      // WHERE
      if (parts.WHERE) dataset = dataset.filter(ctx => evalCond(ctx, parts.WHERE));

      // GROUP BY hoặc hàm tổng hợp toàn bảng
      const selectItems = splitTopLevel(parts.SELECT);
      const hasAgg = /\b(COUNT|SUM|AVG|MIN|MAX)\s*\(/i.test(parts.SELECT);
      let groups;
      if (parts['GROUP BY']) {
        const gCols = splitTopLevel(parts['GROUP BY']);
        const map = new Map();
        for (const ctx of dataset) {
          const key = JSON.stringify(gCols.map(c => evalAtom(ctx, c)));
          if (!map.has(key)) map.set(key, []);
          map.get(key).push(ctx);
        }
        groups = [...map.values()].map(arr => ({ ...arr[0], groupRows: arr }));
      } else if (hasAgg) {
        groups = dataset.length ? [{ ...dataset[0], groupRows: dataset }] : [{ tables: {}, flat: {}, groupRows: [] }];
      } else {
        groups = dataset;
      }

      // HAVING
      if (parts.HAVING) groups = groups.filter(ctx => evalCond(ctx, parts.HAVING));

      // SELECT projection
      const cols = [];
      const projected = groups.map((ctx, rIdx) => {
        const out = {};
        for (const item of selectItems) {
          if (item === '*') {
            for (const [k, v] of Object.entries(ctx.flat)) {
              if (rIdx === 0 && !cols.includes(k)) cols.push(k);
              out[k] = v;
            }
            continue;
          }
          const starM = item.match(/^([\w`]+)\.\*$/);
          if (starM) {
            const tbl = ctx.tables[starM[1].replace(/`/g, '').toLowerCase()] || {};
            for (const [k, v] of Object.entries(tbl)) {
              if (rIdx === 0 && !cols.includes(k)) cols.push(k);
              out[k] = v;
            }
            continue;
          }
          const asM = item.match(/^([\s\S]+?)\s+AS\s+`?([\w]+)`?$/i) || item.match(/^([\w.`]+\s*\([^)]*\)|[\w.`]+)\s+`?([\w]+)`?$/);
          let expr = item, label = item.replace(/`/g, '');
          if (asM && !/^(FROM|WHERE|AND|OR)$/i.test(asM[2])) {
            expr = asM[1].trim();
            label = asM[2].trim();
          } else if (label.includes('.')) {
            label = label.split('.').pop();
          }
          if (rIdx === 0) cols.push(label);
          out[label] = evalAtom(ctx, expr);
        }
        return { ctx: { ...ctx, out }, out };
      });

      // ORDER BY
      if (parts['ORDER BY']) {
        const specs = splitTopLevel(parts['ORDER BY']).map(sp => {
          const mm = sp.match(/^([\s\S]+?)(?:\s+(ASC|DESC))?$/i);
          return { expr: mm[1].trim(), desc: (mm[2] || '').toUpperCase() === 'DESC' };
        });
        projected.sort((a, b) => {
          for (const sp of specs) {
            const va = evalAtom(a.ctx, sp.expr), vb = evalAtom(b.ctx, sp.expr);
            if (va === vb) continue;
            if (va == null) return 1;
            if (vb == null) return -1;
            const cmp = typeof va === 'string' && typeof vb === 'string' ? va.localeCompare(vb, 'vi') : (va < vb ? -1 : 1);
            return sp.desc ? -cmp : cmp;
          }
          return 0;
        });
      }

      // LIMIT [OFFSET]
      let finalRows = projected.map(p => p.out);
      if (parts.LIMIT) {
        const lm = parts.LIMIT.match(/^(\d+)(?:\s+OFFSET\s+(\d+))?$/i);
        if (!lm) throw new Error('Cú pháp LIMIT không hợp lệ (ví dụ: LIMIT 5).');
        const lim = Number(lm[1]), off = Number(lm[2] || 0);
        finalRows = finalRows.slice(off, off + lim);
      }
      return { cols, rows: finalRows, clean };
    } catch (err) {
      return { error: err.message || String(err) };
    }
  }

  /* =========================================================
     BỘ KIỂM TRA CÚ PHÁP & BẢO MẬT PHP 8
     ========================================================= */
  function stripPhpComments(src) {
    let out = '', i = 0, q = '';
    while (i < src.length) {
      const ch = src[i], nx = src[i + 1];
      if (q) {
        out += ch;
        if (ch === '\\' && i + 1 < src.length) { out += src[++i]; }
        else if (ch === q) q = '';
        i++; continue;
      }
      if (ch === "'" || ch === '"') { q = ch; out += ch; i++; continue; }
      if (ch === '/' && nx === '/') { while (i < src.length && src[i] !== '\n') i++; continue; }
      if (ch === '#') { while (i < src.length && src[i] !== '\n') i++; continue; }
      if (ch === '/' && nx === '*') { i += 2; while (i < src.length && !(src[i] === '*' && src[i + 1] === '/')) i++; i += 2; continue; }
      out += ch; i++;
    }
    return out;
  }

  function runPhpValidator(code, rules) {
    const clean = stripPhpComments(String(code || ''));
    if (!clean.trim()) return { error: 'File PHP đang để trống.' };
    const results = rules.map(([label, pat, hint]) => {
      const neg = pat.startsWith('!/');
      const raw = neg ? pat.slice(1) : pat;
      const lastSlash = raw.lastIndexOf('/');
      const re = new RegExp(raw.slice(1, lastSlash), raw.slice(lastSlash + 1));
      const matched = re.test(clean);
      const ok = neg ? !matched : matched;
      return { ok, error: ok ? null : hint, label };
    });
    const passed = results.filter(r => r.ok).length;
    const logs = [
      `[PHP 8 Inspector] Đã phân tích ${clean.split('\n').length} dòng mã nguồn.`,
      ...results.map((r, i) => `${r.ok ? '✓' : '✗'} Quy tắc ${i + 1}: ${r.label}${r.ok ? '' : ' → ' + r.error}`),
      `Kết quả: ${passed}/${results.length} quy tắc đạt chuẩn.`,
    ];
    return { results, logs };
  }

  /* =========================================================
     BỘ KIỂM TRA PROMPT & QUY TRÌNH CLAUDE COWORK
     ========================================================= */
  function runPromptValidator(code, rules) {
    const clean = String(code || '').replace(/<!--[\s\S]*?-->/g, '');
    if (!clean.trim()) return { error: 'Nội dung Prompt / Quy trình đang để trống.' };
    const results = rules.map(([label, pat, hint]) => {
      const neg = pat.startsWith('!/');
      const raw = neg ? pat.slice(1) : pat;
      const lastSlash = raw.lastIndexOf('/');
      const re = new RegExp(raw.slice(1, lastSlash), raw.slice(lastSlash + 1));
      const matched = re.test(clean);
      const ok = neg ? !matched : matched;
      return { ok, error: ok ? null : hint, label };
    });
    const passed = results.filter(r => r.ok).length;
    const logs = [
      `[Claude Cowork Inspector] Đã kiểm tra ${clean.trim().split('\n').length} dòng nội dung.`,
      ...results.map((r, i) => `${r.ok ? '✓' : '✗'} Tiêu chí ${i + 1}: ${r.label}${r.ok ? '' : ' → ' + r.error}`),
      `Kết quả: ${passed}/${results.length} tiêu chí đạt chuẩn tự động hóa an toàn.`,
    ];
    return { results, logs };
  }

  /* =========================================================
     BỘ KIỂM TRA QUY TRÌNH THIẾT KẾ & EXTENDSCRIPT PHOTOSHOP
     ========================================================= */
  function runPsValidator(code, rules) {
    const clean = String(code || '')
      .replace(/<!--[\s\S]*?-->/g, '')
      .replace(/\/\*[\s\S]*?\*\//g, '')
      .replace(/^\s*\/\/.*$/gm, '');
    if (!clean.trim()) return { error: 'Nội dung quy trình / kịch bản Photoshop đang để trống.' };
    const results = rules.map(([label, pat, hint]) => {
      const neg = pat.startsWith('!/');
      const raw = neg ? pat.slice(1) : pat;
      const lastSlash = raw.lastIndexOf('/');
      const re = new RegExp(raw.slice(1, lastSlash), raw.slice(lastSlash + 1));
      const matched = re.test(clean);
      const ok = neg ? !matched : matched;
      return { ok, error: ok ? null : hint, label };
    });
    const passed = results.filter(r => r.ok).length;
    const logs = [
      `[Photoshop Studio Inspector] Đã phân tích ${clean.trim().split('\n').length} dòng đặc tả / kịch bản.`,
      ...results.map((r, i) => `${r.ok ? '✓' : '✗'} Chuẩn kỹ thuật ${i + 1}: ${r.label}${r.ok ? '' : ' → ' + r.error}`),
      `Kết quả: ${passed}/${results.length} chuẩn kỹ thuật đạt yêu cầu.`,
    ];
    return { results, logs };
  }

  /* =========================================================
     BỘ GIẢI MÃ NHỊ PHÂN FILE .PSD & ẢNH XUẤT TỪ ADOBE PHOTOSHOP
     Đọc trực tiếp Header, PPI, Hệ màu RGB/CMYK, Cây Layer, Smart Object,
     Adjustment Layer, Layer Mask, Clipping Mask, Blend Mode & ảnh Preview
     ========================================================= */
  const PSD_COLOR_MODES = { 0: 'Bitmap', 1: 'Grayscale', 2: 'Indexed', 3: 'RGB', 4: 'CMYK', 7: 'Multichannel', 8: 'Duotone', 9: 'Lab' };
  const PSD_BLENDS = {
    'norm': 'Normal', 'diss': 'Dissolve', 'dark': 'Darken', 'mul ': 'Multiply', 'idiv': 'Color Burn',
    'lbrn': 'Linear Burn', 'dkCl': 'Darker Color', 'lite': 'Lighten', 'scrn': 'Screen', 'div ': 'Color Dodge',
    'lddg': 'Linear Dodge', 'lgCl': 'Lighter Color', 'over': 'Overlay', 'sLit': 'Soft Light', 'hLit': 'Hard Light',
    'vLit': 'Vivid Light', 'lLit': 'Linear Light', 'pLit': 'Pin Light', 'hMix': 'Hard Mix', 'diff': 'Difference',
    'smud': 'Exclusion', 'fsub': 'Subtract', 'fdiv': 'Divide', 'hue ': 'Hue', 'sat ': 'Saturation',
    'colr': 'Color', 'lum ': 'Luminosity', 'pass': 'Pass Through',
  };
  const PSD_ADJS = {
    'curv': 'Curves', 'levl': 'Levels', 'hue ': 'Hue/Saturation', 'hue2': 'Hue/Saturation',
    'blnc': 'Color Balance', 'brit': 'Brightness/Contrast', 'vibA': 'Vibrance', 'expA': 'Exposure',
    'bw  ': 'Black & White', 'phfl': 'Photo Filter', 'grdm': 'Gradient Map', 'selc': 'Selective Color',
    'mixr': 'Channel Mixer', 'clrL': 'Color Lookup', 'nvrt': 'Invert', 'post': 'Posterize', 'thrs': 'Threshold',
  };
  const PSB_KEYS64 = new Set(['LMsk', 'Lr16', 'Lr32', 'Layr', 'Mt16', 'Mt32', 'Mtrn', 'Alph', 'FMsk', 'lnk2', 'FEid', 'FXid', 'PxSD']);

  function parsePsdBuffer(arrayBuffer, fileName = 'design.psd', fileSize = 0) {
    try {
      const bytes = new Uint8Array(arrayBuffer);
      const dv = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
      if (bytes.length < 26) return { error: 'File quá nhỏ, không phải định dạng Adobe Photoshop (.PSD).' };
      const ascii = (off, len) => {
        let s = '';
        for (let i = 0; i < len && off + i < bytes.length; i++) s += String.fromCharCode(bytes[off + i]);
        return s;
      };
      if (ascii(0, 4) !== '8BPS') return { error: 'Chữ ký file không phải 8BPS. Hãy lưu đúng định dạng Photoshop (*.PSD;*.PDD).' };
      const version = dv.getUint16(4, false);
      if (version !== 1 && version !== 2) return { error: `Phiên bản PSD không hỗ trợ (${version}).` };
      const isPsb = version === 2;
      const channels = dv.getUint16(12, false);
      const height = dv.getUint32(14, false);
      const width = dv.getUint32(18, false);
      const depth = dv.getUint16(22, false);
      const modeCode = dv.getUint16(24, false);
      const colorMode = PSD_COLOR_MODES[modeCode] || `Mode(${modeCode})`;

      let pos = 26;
      const cmLen = dv.getUint32(pos, false);
      pos += 4 + cmLen;

      // 1. Image Resources (PPI & ICC Profile)
      let ppi = 72, iccProfile = '';
      if (pos + 4 <= bytes.length) {
        const resLen = dv.getUint32(pos, false);
        const resEnd = Math.min(bytes.length, pos + 4 + resLen);
        let cur = pos + 4;
        while (cur + 10 <= resEnd) {
          const sig = ascii(cur, 4);
          if (sig !== '8BIM') break;
          const resId = dv.getUint16(cur + 4, false);
          const nLen = bytes[cur + 6];
          const nPad = (1 + nLen) + ((1 + nLen) % 2);
          const dOff = cur + 6 + nPad;
          if (dOff + 4 > resEnd) break;
          const dLen = dv.getUint32(dOff, false);
          const dStart = dOff + 4;
          if (resId === 1005 && dStart + 4 <= resEnd) {
            const fixedH = dv.getUint32(dStart, false);
            if (fixedH > 0) ppi = Math.round(fixedH / 65536);
          } else if (resId === 1039 && dLen > 0 && dStart < resEnd) {
            const lim = Math.min(resEnd, dStart + Math.min(dLen, 600));
            let prof = '';
            for (let i = dStart; i < lim; i++) {
              const c = bytes[i];
              if (c >= 32 && c <= 126) prof += String.fromCharCode(c);
            }
            if (/sRGB/i.test(prof)) iccProfile = 'sRGB';
            else if (/Adobe\s*RGB/i.test(prof)) iccProfile = 'Adobe RGB';
            else if (/Display\s*P3/i.test(prof)) iccProfile = 'Display P3';
            else if (/CMYK|SWOP|FOGRA|Coated|Japan/i.test(prof)) iccProfile = 'CMYK Profile';
          }
          cur = dStart + dLen + (dLen % 2);
        }
        pos = resEnd;
      }

      // 2. Layer and Mask Information
      const rawLayers = [];
      let lmEnd = pos;
      const readLen = off => (isPsb ? Number(dv.getBigUint64(off, false)) : dv.getUint32(off, false));

      function parseLayerRecords(startOff, endOff) {
        if (startOff + 2 > endOff) return;
        const rawCount = dv.getInt16(startOff, false);
        const count = Math.abs(rawCount);
        let c = startOff + 2;
        for (let i = 0; i < count && c + 18 <= endOff; i++) {
          const top = dv.getInt32(c, false), left = dv.getInt32(c + 4, false);
          const bottom = dv.getInt32(c + 8, false), right = dv.getInt32(c + 12, false);
          const numCh = dv.getUint16(c + 16, false);
          c += 18 + numCh * (isPsb ? 10 : 6);
          if (c + 16 > endOff) break;
          const blendKey = ascii(c + 4, 4);
          const blendMode = PSD_BLENDS[blendKey] || blendKey.trim();
          const opacity = Math.round((bytes[c + 8] / 255) * 100);
          const clipping = bytes[c + 9] === 1;
          const flags = bytes[c + 10];
          const visible = (flags & 2) === 0;
          const extraLen = dv.getUint32(c + 12, false);
          c += 16;
          const extraEnd = Math.min(endOff, c + extraLen);

          // Mask Data: 4B len + 16B rect + 1B defaultColor (c+20) + 1B flags (c+21)
          let hasLayerMask = false;
          if (c + 4 <= extraEnd) {
            const maskLen = dv.getUint32(c, false);
            if (maskLen >= 20 && c + 22 <= extraEnd) {
              const mFlags = bytes[c + 21];
              hasLayerMask = (mFlags & 2) === 0;
            }
            c += 4 + maskLen;
          }
          // Blending Ranges
          if (c + 4 <= extraEnd) {
            const brLen = dv.getUint32(c, false);
            c += 4 + brLen;
          }
          // Pascal Name (4-byte padded)
          let name = `Layer ${i + 1}`;
          if (c < extraEnd) {
            const nLen = bytes[c];
            if (nLen > 0 && c + 1 + nLen <= extraEnd) {
              try {
                name = new TextDecoder('utf-8', { fatal: false }).decode(bytes.subarray(c + 1, c + 1 + nLen));
              } catch {
                name = ascii(c + 1, nLen);
              }
            }
            c += ((1 + nLen + 3) & ~3);
          }

          // Additional Layer Info Blocks
          let kind = 'pixel', adjType = null;
          let isSmartObject = false, isText = false, isGroup = false, isGroupEnd = false;
          let hasVectorMask = false, hasLayerStyle = false, isFill = false, isShape = false;

          while (c + 12 <= extraEnd) {
            const sig = ascii(c, 4);
            if (sig !== '8BIM' && sig !== '8B64') break;
            const key = ascii(c + 4, 4);
            const is64 = isPsb && PSB_KEYS64.has(key);
            if (c + (is64 ? 16 : 12) > extraEnd) break;
            const bLen = is64 ? Number(dv.getBigUint64(c + 8, false)) : dv.getUint32(c + 8, false);
            const bStart = c + (is64 ? 16 : 12);

            if (key === 'luni' && bStart + 4 <= extraEnd) {
              const uChars = dv.getUint32(bStart, false);
              if (uChars > 0 && uChars < 512 && bStart + 4 + uChars * 2 <= extraEnd) {
                let uStr = '';
                for (let u = 0; u < uChars; u++) {
                  const code = dv.getUint16(bStart + 4 + u * 2, false);
                  if (code !== 0) uStr += String.fromCharCode(code);
                }
                if (uStr) name = uStr;
              }
            } else if (key === 'SoLd' || key === 'PlLd' || key === 'SoLE') {
              isSmartObject = true; kind = 'smartObject';
            } else if (key === 'TySh') {
              isText = true; kind = 'text';
            } else if (key === 'vmsk' || key === 'vsms') {
              hasVectorMask = true;
            } else if (key === 'vogk' || key === 'vstk') {
              isShape = true; if (kind === 'pixel') kind = 'shape';
            } else if ((key === 'lsct' || key === 'lsdk') && bStart + 4 <= extraEnd) {
              const secType = dv.getUint32(bStart, false);
              if (secType === 1 || secType === 2) { isGroup = true; kind = 'group'; }
              else if (secType === 3) { isGroupEnd = true; }
            } else if (PSD_ADJS[key]) {
              adjType = PSD_ADJS[key]; kind = 'adjustment';
            } else if (key === 'SoCo' || key === 'GdFl' || key === 'PtFl') {
              isFill = true; if (kind === 'pixel') kind = 'fill';
            } else if (key === 'lfx2' || key === 'lrFX') {
              hasLayerStyle = true;
            }

            let next = bStart + ((bLen + 1) & ~1);
            if (next + 2 <= extraEnd && ascii(next, 4) !== '8BIM' && ascii(next, 4) !== '8B64' &&
                (ascii(next + 2, 4) === '8BIM' || ascii(next + 2, 4) === '8B64')) {
              next += 2;
            }
            if (next <= c) break;
            c = next;
          }

          c = extraEnd;
          if (!isGroupEnd) {
            rawLayers.push({
              name, kind, adjType, blendMode, opacity, clipping, visible,
              isSmartObject, isText, isGroup, isShape, isFill,
              hasLayerMask, hasVectorMask, hasLayerStyle,
              w: Math.max(0, right - left), h: Math.max(0, bottom - top),
            });
          }
        }
      }

      if (pos + (isPsb ? 8 : 4) <= bytes.length) {
        const lmLen = readLen(pos);
        const lmStart = pos + (isPsb ? 8 : 4);
        lmEnd = Math.min(bytes.length, lmStart + lmLen);
        if (lmLen > 0 && lmStart + (isPsb ? 8 : 4) <= lmEnd) {
          const liLen = readLen(lmStart);
          const liStart = lmStart + (isPsb ? 8 : 4);
          const liEnd = Math.min(lmEnd, liStart + liLen);
          if (liLen > 0) parseLayerRecords(liStart, liEnd);

          // Fallback for 16-bit / 32-bit documents storing layers in global Lr16 / Lr32
          if (!rawLayers.length) {
            let g = liEnd;
            if (g + 4 <= lmEnd) {
              const gmLen = dv.getUint32(g, false);
              g += 4 + gmLen;
            }
            while (g + 12 <= lmEnd) {
              const sig = ascii(g, 4);
              if (sig !== '8BIM' && sig !== '8B64') break;
              const key = ascii(g + 4, 4);
              const is64 = isPsb && PSB_KEYS64.has(key);
              const bLen = is64 ? Number(dv.getBigUint64(g + 8, false)) : dv.getUint32(g + 8, false);
              const bStart = g + (is64 ? 16 : 12);
              if (key === 'Lr16' || key === 'Lr32' || key === 'Layr') {
                parseLayerRecords(bStart, Math.min(lmEnd, bStart + bLen));
                break;
              }
              g = bStart + ((bLen + 3) & ~3);
            }
          }
        }
      }

      const layers = rawLayers.reverse(); // Top-to-bottom order like Photoshop UI
      // If flattened PSD has 0 layer records, represent Background as 1 pixel layer
      const effectiveLayers = layers.length ? layers : [{
        name: 'Background (Flattened)', kind: 'pixel', adjType: null, blendMode: 'Normal',
        opacity: 100, clipping: false, visible: true, isSmartObject: false, isText: false,
        isGroup: false, isShape: false, isFill: false, hasLayerMask: false, hasVectorMask: false,
        hasLayerStyle: false, w: width, h: height,
      }];

      // 3. Decode Merged Composite Preview onto Canvas (8-bit Raw or PackBits RLE)
      let previewUrl = null;
      if (typeof document !== 'undefined' && depth === 8 && lmEnd + 2 <= bytes.length && width > 0 && height > 0 && width * height <= 36000000) {
        try {
          const comp = dv.getUint16(lmEnd, false);
          let pOff = lmEnd + 2;
          const needCh = modeCode === 4 ? Math.min(4, channels) : modeCode === 3 ? Math.min(4, channels) : 1;
          const planeSize = width * height;
          const planes = [];
          if (comp === 0 && pOff + needCh * planeSize <= bytes.length) {
            for (let ch = 0; ch < needCh; ch++) {
              planes.push(bytes.subarray(pOff + ch * planeSize, pOff + (ch + 1) * planeSize));
            }
          } else if (comp === 1) {
            const totalRows = channels * height;
            const rowBytes = isPsb ? 4 : 2;
            if (pOff + totalRows * rowBytes <= bytes.length) {
              const counts = new Uint32Array(totalRows);
              for (let r = 0; r < totalRows; r++) {
                counts[r] = isPsb ? dv.getUint32(pOff + r * 4, false) : dv.getUint16(pOff + r * 2, false);
              }
              pOff += totalRows * rowBytes;
              for (let ch = 0; ch < channels; ch++) {
                const need = ch < needCh;
                const plane = need ? new Uint8Array(planeSize) : null;
                let dst = 0;
                for (let y = 0; y < height; y++) {
                  const rowLen = counts[ch * height + y];
                  const rowEnd = Math.min(bytes.length, pOff + rowLen);
                  if (need) {
                    while (pOff < rowEnd && dst < planeSize) {
                      let n = bytes[pOff++];
                      if (n > 127) n -= 256;
                      if (n >= 0) {
                        const cnt = n + 1;
                        for (let k = 0; k < cnt && pOff < rowEnd && dst < planeSize; k++) plane[dst++] = bytes[pOff++];
                      } else if (n !== -128) {
                        const cnt = 1 - n, val = pOff < rowEnd ? bytes[pOff++] : 0;
                        for (let k = 0; k < cnt && dst < planeSize; k++) plane[dst++] = val;
                      }
                    }
                  }
                  pOff = rowEnd;
                }
                if (need) planes.push(plane);
              }
            }
          }
          if (planes.length) {
            const cv = document.createElement('canvas');
            if (cv && typeof cv.getContext === 'function') {
              const maxSide = 760;
              const scale = Math.min(1, maxSide / Math.max(width, height));
              const dw = Math.max(1, Math.round(width * scale)), dh = Math.max(1, Math.round(height * scale));
              cv.width = dw; cv.height = dh;
              const ctx = cv.getContext('2d');
              if (ctx) {
                const img = ctx.createImageData(dw, dh);
                const out = img.data;
                for (let y = 0; y < dh; y++) {
                  const sy = Math.min(height - 1, Math.floor(y / scale));
                  for (let x = 0; x < dw; x++) {
                    const sx = Math.min(width - 1, Math.floor(x / scale));
                    const idx = sy * width + sx, o = (y * dw + x) * 4;
                    if (modeCode === 4 && planes.length >= 4) {
                      // Photoshop CMYK: 0 = 100% ink, 255 = 0% ink
                      const c = planes[0][idx] / 255, m = planes[1][idx] / 255, yv = planes[2][idx] / 255, k = planes[3][idx] / 255;
                      out[o] = Math.round(255 * c * k);
                      out[o + 1] = Math.round(255 * m * k);
                      out[o + 2] = Math.round(255 * yv * k);
                      out[o + 3] = 255;
                    } else if (modeCode === 3 && planes.length >= 3) {
                      out[o] = planes[0][idx];
                      out[o + 1] = planes[1][idx];
                      out[o + 2] = planes[2][idx];
                      out[o + 3] = (planes.length >= 4 && rawLayers.length) ? planes[3][idx] : 255;
                    } else {
                      const g = planes[0][idx];
                      out[o] = g; out[o + 1] = g; out[o + 2] = g; out[o + 3] = 255;
                    }
                  }
                }
                ctx.putImageData(img, 0, 0);
                previewUrl = cv.toDataURL('image/png');
              }
            }
          }
        } catch { /* bỏ qua nếu ảnh preview nén định dạng đặc biệt */ }
      }

      const adjustments = effectiveLayers.filter(l => l.adjType).map(l => l.adjType);
      const blendModes = [...new Set(effectiveLayers.map(l => l.blendMode).filter(b => b && b !== 'Normal' && b !== 'Pass Through'))];

      return {
        isPsd: true,
        ext: isPsb ? 'psb' : 'psd',
        fileName,
        fileSize: fileSize || bytes.length,
        sizeKb: Math.round((fileSize || bytes.length) / 1024),
        width, height, ppi, depth, colorMode, channels, iccProfile,
        hasTransparency: channels >= 4 && modeCode === 3,
        layers: effectiveLayers,
        hasRealLayers: layers.length > 0,
        layerCount: effectiveLayers.length,
        contentLayerCount: effectiveLayers.filter(l => !l.isGroup).length,
        smartObjects: effectiveLayers.filter(l => l.isSmartObject).length,
        adjustments,
        adjustmentCount: adjustments.length,
        textLayers: effectiveLayers.filter(l => l.isText).length,
        groups: effectiveLayers.filter(l => l.isGroup).length,
        layerMasks: effectiveLayers.filter(l => l.hasLayerMask).length,
        vectorMasks: effectiveLayers.filter(l => l.hasVectorMask).length,
        anyMasks: effectiveLayers.filter(l => l.hasLayerMask || l.hasVectorMask).length,
        clippingMasks: effectiveLayers.filter(l => l.clipping).length,
        layerStyles: effectiveLayers.filter(l => l.hasLayerStyle).length,
        blendModes,
        previewUrl,
      };
    } catch (err) {
      return { error: 'Không đọc được cấu trúc file PSD: ' + (err.message || String(err)) };
    }
  }

  function parseRasterImageFile(file) {
    return new Promise(resolve => {
      const ext = (file.name.split('.').pop() || '').toLowerCase();
      const url = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => {
        const width = img.naturalWidth, height = img.naturalHeight;
        let hasTransparency = false, cornerTransparent = false;
        try {
          const sw = Math.min(240, width), sh = Math.min(240, height);
          const cv = document.createElement('canvas');
          cv.width = sw; cv.height = sh;
          const ctx = cv.getContext('2d');
          ctx.drawImage(img, 0, 0, sw, sh);
          const data = ctx.getImageData(0, 0, sw, sh).data;
          let transPixels = 0;
          for (let i = 3; i < data.length; i += 4) if (data[i] < 240) transPixels++;
          hasTransparency = transPixels > (sw * sh * 0.02);
          const corners = [3, (sw - 1) * 4 + 3, (sh - 1) * sw * 4 + 3, (sh * sw - 1) * 4];
          cornerTransparent = corners.filter(idx => data[idx] < 200).length >= 2;
        } catch { /* ignore */ }
        resolve({
          isPsd: false,
          ext: ext === 'jpeg' ? 'jpg' : ext,
          fileName: file.name,
          fileSize: file.size,
          sizeKb: Math.round(file.size / 1024),
          width, height, ppi: 72, depth: 8, colorMode: 'RGB', channels: hasTransparency ? 4 : 3,
          iccProfile: 'sRGB',
          hasTransparency,
          cornerTransparent,
          layers: [],
          hasRealLayers: false,
          layerCount: 1,
          contentLayerCount: 1,
          smartObjects: 0, adjustments: [], adjustmentCount: 0, textLayers: 0,
          groups: 0, layerMasks: 0, vectorMasks: 0, anyMasks: 0, clippingMasks: 0,
          layerStyles: 0, blendModes: [],
          previewUrl: url,
        });
      };
      img.onerror = () => {
        URL.revokeObjectURL(url);
        resolve({ error: 'Không thể đọc file ảnh này. Hãy chọn đúng file .PSD, .PNG, .JPG hoặc .WEBP.' });
      };
      img.src = url;
    });
  }

  function gradePsdSubmission(doc, spec) {
    if (!doc) return { error: 'Bạn chưa chọn file thiết kế từ Adobe Photoshop. Hãy kéo-thả file .PSD (hoặc .PNG/.JPG) vào khung bên trên.' };
    if (doc.error) return { error: doc.error };
    const results = spec.checks.map(([label, expr, hint]) => {
      try {
        const ok = !!new Function('d', `return (${expr});`)(doc);
        return { ok, error: ok ? null : hint, label };
      } catch (err) {
        return { ok: false, error: String(err), label };
      }
    });
    const passed = results.filter(r => r.ok).length;
    const logs = [
      `[Photoshop File Inspector] ${doc.fileName} (${doc.sizeKb.toLocaleString('en-US')} KB)`,
      `• Thông số: ${doc.width} × ${doc.height} px · Hệ màu ${doc.colorMode} (${doc.depth}-bit) · ${doc.ppi} PPI${doc.iccProfile ? ' · ' + doc.iccProfile : ''}`,
      doc.isPsd
        ? `• Cấu trúc PSD: ${doc.layerCount} mục (${doc.groups} Group · ${doc.smartObjects} Smart Object · ${doc.textLayers} Type · ${doc.adjustmentCount} Adjustment · ${doc.anyMasks} Mask · ${doc.clippingMasks} Clipping)`
        : `• Ảnh xuất phẳng (.${doc.ext.toUpperCase()}): ${doc.hasTransparency ? 'Có nền trong suốt (Alpha)' : 'Không có kênh trong suốt'}`,
      ...results.map((r, i) => `${r.ok ? '✓' : '✗'} Tiêu chí ${i + 1}: ${r.label}${r.ok ? '' : ' → ' + r.error}`),
      `Kết quả: ${passed}/${results.length} tiêu chí kỹ thuật Photoshop đạt chuẩn.`,
    ];
    return { results, logs };
  }

  /* Tạo nhanh bộ ảnh mẫu chất lượng cao (1200x1200 PNG) để học viên tải về mở ngay trên Photoshop */
  function downloadPsSample(preset) {
    const cv = document.createElement('canvas');
    cv.width = 1200; cv.height = 1200;
    const ctx = cv.getContext('2d');
    let filename = 'nguyen-lieu-photoshop.png';

    if (preset === 'product') {
      filename = 'chai-nuoc-hoa-studio.png';
      // Phông nền màu xanh ngọc đồng nhất để dễ tập tách nền Pen Tool / Select & Mask
      const bg = ctx.createLinearGradient(0, 0, 1200, 1200);
      bg.addColorStop(0, '#1e7f74'); bg.addColorStop(1, '#12534c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, 1200, 1200);
      // Bóng sàn
      ctx.fillStyle = 'rgba(0,0,0,0.28)';
      ctx.beginPath(); ctx.ellipse(600, 980, 230, 42, 0, 0, Math.PI * 2); ctx.fill();
      // Thân chai nước hoa thủy tinh cạnh sắc nét
      const body = ctx.createLinearGradient(390, 380, 810, 950);
      body.addColorStop(0, '#fde68a'); body.addColorStop(0.5, '#f59e0b'); body.addColorStop(1, '#b45309');
      ctx.fillStyle = body;
      ctx.beginPath(); ctx.roundRect(400, 390, 400, 560, 36); ctx.fill();
      // Highlight cạnh kính
      ctx.fillStyle = 'rgba(255,255,255,0.35)';
      ctx.beginPath(); ctx.roundRect(428, 415, 42, 510, 18); ctx.fill();
      // Cổ chai & nắp kim loại đen vàng
      ctx.fillStyle = '#d97706'; ctx.fillRect(545, 320, 110, 70);
      const cap = ctx.createLinearGradient(500, 180, 700, 320);
      cap.addColorStop(0, '#334155'); cap.addColorStop(0.5, '#0f172a'); cap.addColorStop(1, '#1e293b');
      ctx.fillStyle = cap;
      ctx.beginPath(); ctx.roundRect(495, 185, 210, 138, 16); ctx.fill();
      // Nhãn chai sang trọng
      ctx.fillStyle = '#fffbeb'; ctx.fillRect(465, 535, 270, 250);
      ctx.strokeStyle = '#b45309'; ctx.lineWidth = 4; ctx.strokeRect(480, 550, 240, 220);
      ctx.fillStyle = '#1e293b'; ctx.textAlign = 'center';
      ctx.font = 'bold 42px Georgia, serif'; ctx.fillText('LUMIÈRE', 600, 645);
      ctx.font = '22px sans-serif'; ctx.fillText('EAU DE PARFUM', 600, 690);
      ctx.font = '18px monospace'; ctx.fillText('100 ML · PARIS', 600, 735);
    } else if (preset === 'flare-black') {
      filename = 'anh-sang-flare-nen-den.png';
      // Nền đen tuyền #000000 chuẩn để thực hành chế độ hòa trộn Screen / Linear Dodge
      ctx.fillStyle = '#000000'; ctx.fillRect(0, 0, 1200, 1200);
      const g1 = ctx.createRadialGradient(600, 560, 10, 600, 560, 520);
      g1.addColorStop(0, 'rgba(255,250,220,1)');
      g1.addColorStop(0.2, 'rgba(255,180,70,0.82)');
      g1.addColorStop(0.55, 'rgba(234,88,12,0.28)');
      g1.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g1; ctx.fillRect(0, 0, 1200, 1200);
      // Tia sáng ngang anamorphic
      const g2 = ctx.createRadialGradient(600, 560, 5, 600, 560, 580);
      g2.addColorStop(0, 'rgba(255,255,255,0.95)');
      g2.addColorStop(0.4, 'rgba(56,189,248,0.45)');
      g2.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.save(); ctx.translate(600, 560); ctx.scale(1, 0.08); ctx.translate(-600, -560);
      ctx.fillStyle = g2; ctx.fillRect(0, 0, 1200, 1200); ctx.restore();
    } else if (preset === 'signature-white') {
      filename = 'chu-ky-muc-nen-trang.png';
      // Nền giấy trắng tinh #FFFFFF để thực hành chế độ hòa trộn Multiply
      ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, 1200, 1200);
      ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(220, 660);
      ctx.bezierCurveTo(280, 420, 420, 420, 390, 650);
      ctx.bezierCurveTo(370, 740, 520, 500, 590, 610);
      ctx.bezierCurveTo(640, 690, 740, 470, 830, 590);
      ctx.bezierCurveTo(890, 660, 960, 550, 1020, 570);
      ctx.stroke();
      ctx.lineWidth = 7;
      ctx.beginPath(); ctx.moveTo(280, 725); ctx.quadraticCurveTo(620, 675, 980, 705); ctx.stroke();
      ctx.fillStyle = '#1e293b'; ctx.font = 'italic 44px Georgia, serif'; ctx.textAlign = 'center';
      ctx.fillText('Hung Studio Signature · Limited Edition', 600, 820);
    } else if (preset === 'portrait') {
      filename = 'chan-dung-luyen-retouch.png';
      const bg = ctx.createRadialGradient(600, 500, 100, 600, 600, 800);
      bg.addColorStop(0, '#334155'); bg.addColorStop(1, '#0f172a');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, 1200, 1200);
      // Cổ & vai
      ctx.fillStyle = '#d99b78'; ctx.beginPath(); ctx.roundRect(490, 760, 220, 220, 40); ctx.fill();
      ctx.fillStyle = '#1e293b'; ctx.beginPath(); ctx.ellipse(600, 1140, 420, 230, 0, Math.PI, 0); ctx.fill();
      // Khuôn mặt với chuyển sáng Dodge & Burn + khuyết điểm mẫu để tập Spot Healing
      const skin = ctx.createRadialGradient(540, 480, 40, 600, 540, 320);
      skin.addColorStop(0, '#f7cbb2'); skin.addColorStop(0.55, '#e6a986'); skin.addColorStop(1, '#b97755');
      ctx.fillStyle = skin;
      ctx.beginPath(); ctx.ellipse(600, 540, 240, 310, 0, 0, Math.PI * 2); ctx.fill();
      // Tóc
      ctx.fillStyle = '#1c1917';
      ctx.beginPath(); ctx.ellipse(600, 330, 255, 165, 0, Math.PI, 0); ctx.fill();
      // Các đốm mụn mẫu để tập nhặt sạch bằng Spot Healing / Clone Stamp trên Blank Layer
      [[490, 470, 9], [530, 515, 7], [685, 495, 10], [650, 610, 8], [555, 665, 7], [620, 410, 8]].forEach(([x, y, r]) => {
        ctx.fillStyle = 'rgba(165, 58, 42, 0.72)';
        ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
      });
    } else {
      // 'landscape-clean': Phong cảnh + biển báo thừa để tập xóa vật thể & ghép bối cảnh
      filename = 'boi-canh-thien-nhien.png';
      const sky = ctx.createLinearGradient(0, 0, 0, 760);
      sky.addColorStop(0, '#0284c7'); sky.addColorStop(0.6, '#7dd3fc'); sky.addColorStop(1, '#fef3c7');
      ctx.fillStyle = sky; ctx.fillRect(0, 0, 1200, 760);
      // Mặt trời
      ctx.fillStyle = '#fde047'; ctx.beginPath(); ctx.arc(900, 240, 75, 0, Math.PI * 2); ctx.fill();
      // Dãy núi xa
      ctx.fillStyle = '#334155';
      ctx.beginPath(); ctx.moveTo(0, 760); ctx.lineTo(280, 430); ctx.lineTo(560, 680); ctx.lineTo(860, 390); ctx.lineTo(1200, 700); ctx.lineTo(1200, 760); ctx.closePath(); ctx.fill();
      // Thảm cỏ & mặt bục đá tiền cảnh
      const grass = ctx.createLinearGradient(0, 740, 0, 1200);
      grass.addColorStop(0, '#15803d'); grass.addColorStop(1, '#052e16');
      ctx.fillStyle = grass; ctx.fillRect(0, 740, 1200, 460);
      // Vật thể thừa (biển báo đỏ + cột điện) để luyện xóa vật thể hoặc ghép sản phẩm đè lên
      ctx.fillStyle = '#52525b'; ctx.fillRect(288, 610, 18, 250);
      ctx.fillStyle = '#dc2626'; ctx.beginPath(); ctx.roundRect(225, 535, 144, 95, 12); ctx.fill();
      ctx.fillStyle = '#ffffff'; ctx.font = 'bold 24px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('XÓA BỎ', 297, 592);
    }

    cv.toBlob(blob => {
      if (!blob) return;
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = filename;
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1500);
      toast(`Đã tải ảnh mẫu: ${filename} — Mở ngay trong Photoshop nhé!`);
    }, 'image/png');
  }

  /* =========================================================
     THÀNH PHẦN DÙNG CHUNG
     ========================================================= */
  const tagList = tags => `<span class="tags">${tags.map(t => `<span class="tag">${esc(t)}</span>`).join('')}</span>`;
  const bar = p => `<div class="bar"><i style="width:${p}%" class="${p > 0 ? 'has-val' : ''}"></i></div>`;
  const ring = (p, size = 132, stroke = 10) => {
    const r = (size - stroke) / 2, c = 2 * Math.PI * r;
    return `<svg class="ring" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
      <circle cx="${size / 2}" cy="${size / 2}" r="${r}" stroke-width="${stroke}" class="ring-bg"/>
      <circle cx="${size / 2}" cy="${size / 2}" r="${r}" stroke-width="${stroke}" class="ring-fg"
        stroke-dasharray="${c}" stroke-dashoffset="${c * (1 - p / 100)}" transform="rotate(-90 ${size / 2} ${size / 2})"/>
    </svg>`;
  };
  const doneBtn = (n, label = 'Đánh dấu đã xem') => `
    <button class="btn-done" data-action="toggle-done" data-n="${esc(n)}" data-done-for="${esc(n)}">
      ${icon('check', 17)}<span class="when-todo">${label}</span><span class="when-done">Đã hoàn thành</span>
    </button>`;
  const saveBtn = it => `<button class="save-btn" data-action="toggle-save" data-id="${it.id}" data-save-for="${it.id}" title="Lưu bài này">${icon('bookmark', 18)}</button>`;
  const emptyState = (ic, title, text, extra = '') =>
    `<div class="empty">${icon(ic, 28)}<h3>${title}</h3><p>${text}</p>${extra}</div>`;
  const levelBadge = t => `<span class="lv lv-${LEVEL[t.level]}">${t.level}</span>`;
  const show = v => (v === undefined ? 'undefined' : JSON.stringify(v));

  function sqlTableHtml(cols, rows, caption = '') {
    if (!cols || !cols.length) return '<p class="ws-muted">Chưa có cột dữ liệu.</p>';
    return `<div class="sql-tbl-wrap">
      ${caption ? `<div class="sql-tbl-cap">${caption}</div>` : ''}
      <table class="sql-tbl">
        <thead><tr>${cols.map(c => `<th>${esc(c)}</th>`).join('')}</tr></thead>
        <tbody>${rows.length
          ? rows.map(r => `<tr>${cols.map(c => `<td>${r[c] === null ? '<em class="null">NULL</em>' : esc(typeof r[c] === 'number' ? r[c].toLocaleString('en-US') : r[c])}</td>`).join('')}</tr>`).join('')
          : `<tr><td colspan="${cols.length}" class="muted">0 dòng kết quả</td></tr>`}</tbody>
      </table>
    </div>`;
  }

  function sampleDbHtml(lastQuery) {
    const db = window.SQL_DB || {};
    const resBlock = lastQuery && lastQuery.cols
      ? `<div class="sql-res-box"><h4>Kết quả câu truy vấn vừa chạy (${lastQuery.rows.length} dòng)</h4>${sqlTableHtml(lastQuery.cols, lastQuery.rows)}</div>`
      : '<div class="ws-note">' + icon('db', 16) + '<span>Dưới đây là 4 bảng dữ liệu mẫu có sẵn. Khi bấm <b>Chạy thử</b>, kết quả truy vấn của bạn sẽ hiển thị ngay tại đây và trong khung Console.</span></div>';
    const tables = Object.entries(db).map(([name, rows]) => {
      const cols = Object.keys(rows[0] || {});
      return sqlTableHtml(cols, rows, `Bảng <b>${esc(name)}</b> (${rows.length} dòng)`);
    }).join('');
    return `<div class="ws-doc sql-schema">${resBlock}<h4>Cơ sở dữ liệu mẫu (MySQL)</h4>${tables}</div>`;
  }

  /* =========================================================
     CHUYỂN ĐỔI KHÓA HỌC
     ========================================================= */
  function activateCourse(cid, goLearn = false) {
    if (!courseMap.has(cid)) return;
    const changed = S.course !== cid;
    S.course = cid;
    save();
    if (changed) {
      courseFilter = 'all';
      openModules.clear();
      openChapters.clear();
    }
    if (goLearn || current.name === 'learn') {
      const c = getCourse();
      const target = resumeItem(c) || c.items[0];
      location.hash = `#/learn/${target.id}`;
      if (!changed) render();
    } else {
      if (current.name === 'course' || current.name === 'practice') location.hash = `#/${current.name}`;
      render();
    }
    if (changed) toast(`Đã chuyển sang khóa: ${getCourse().title}`);
  }

  function renderSidebarSwitcher() {
    const box = $('#courseSwitch');
    if (!box) return;
    const cur = getCourse();
    box.innerHTML = `
      <div class="cs-label"><span>Khóa học của bạn</span><em class="tabular">${COURSES.length}</em></div>
      <div class="cs-list">
        ${COURSES.map(c => {
          const p = pct(c), on = c.id === cur.id;
          return `<button class="cs-item ${on ? 'on' : ''}" data-action="switch-course" data-course="${c.id}" style="--h:${c.hue}" title="${esc(c.title)} (${itemsDone(c)}/${c.items.length} bài)">
            <span class="cs-badge">${esc(c.badge)}</span>
            <span class="cs-info"><strong>${esc(c.shortTitle || c.title)}</strong><small class="tabular">${itemsDone(c)}/${c.items.length} mục</small></span>
            <span class="cs-pct tabular">${p}%</span>
          </button>`;
        }).join('')}
      </div>`;
  }

  /* =========================================================
     TRANG: TỔNG QUAN (BENTO DASHBOARD)
     ========================================================= */
  function greet() {
    const h = new Date().getHours();
    return h < 11 ? 'Chào buổi sáng' : h < 13 ? 'Chào buổi trưa' : h < 18 ? 'Chào buổi chiều' : 'Chào buổi tối';
  }

  function heatmap(weeks = 24) {
    const dd = doneDays();
    const today = new Date(); today.setHours(0, 0, 0, 0);
    const dow = (today.getDay() + 6) % 7;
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
    <div class="heat-legend"><span>Ít</span><i class="lv0"></i><i class="lv1"></i><i class="lv2"></i><i class="lv3"></i><i class="lv4"></i><span>Nhiều</span></div>`;
  }

  function renderHome() {
    const C = getCourse();
    const r = resumeItem(C);
    const done = itemsDone(C), p = pct(C);
    const tSec = todaySec(), goalP = Math.min(100, Math.round((tSec / 60 / S.goal) * 100));
    const st = streak();
    const activeDaysCount = Object.keys(doneDays()).length;
    const allTotal = COURSES.reduce((sum, c) => sum + c.items.length, 0);
    const allDone = COURSES.reduce((sum, c) => sum + itemsDone(c), 0);
    const vDone = C.lessons.filter(l => isDone(l.n)).length;
    const qMods = C.modules.filter(m => m.ex && m.ex.quiz.length);
    const qDone = qMods.filter(m => quizPassed(m)).length;

    const cta = it => (it.type === 'video' ? 'Vào xem bài giảng' : it.type === 'task' ? 'Mở bài tập thực hành' : 'Làm trắc nghiệm');
    const desc = it => (it.type === 'video' ? it.lesson.desc : it.type === 'task' ? it.task.brief : `Ôn lại kiến thức chặng ${it.module.index}, cần đúng ${quizNeed(it.module)}/${it.module.ex.quiz.length} câu để hoàn thành.`);

    const cont = r ? (() => {
      const mDone = r.module.items.filter(itemDone).length, mTotal = r.module.items.length, mPct = Math.round((mDone / mTotal) * 100);
      return `
      <a class="card continue" href="#/learn/${r.id}" style="--h:${r.module.hue}">
        <div class="continue-glow" aria-hidden="true"></div>
        <div class="continue-top">
          <span class="eyebrow-pill"><i class="dot"></i>${done ? 'Đang học dở' : 'Bắt đầu lộ trình'} · ${esc(C.shortTitle || C.title)}</span>
          <span class="mod-dot">Chặng ${pad(r.module.index)} · ${esc(r.module.title)}</span>
        </div>
        <div class="continue-body">
          <span class="continue-n">Bài ${r.no} &nbsp;·&nbsp; ${esc(typeLabel(r))}</span>
          <h2>${esc(r.title)}</h2>
          <p class="continue-desc">${esc(desc(r))}</p>
        </div>
        <div class="continue-mod-prog">
          <div class="cmp-row"><span>Tiến độ chặng ${pad(r.module.index)}</span><strong class="tabular">${mDone}/${mTotal} mục (${mPct}%)</strong></div>
          ${bar(mPct)}
        </div>
        <div class="continue-foot">
          <span class="cta-btn">${icon(r.type === 'video' ? 'play' : typeIcon(r), 15)}<span>${cta(r)}</span></span>
          <span class="continue-hint">Phòng học toàn màn hình ${icon('arrowR', 14)}</span>
        </div>
      </a>`;
    })() : `
      <div class="card continue finished" style="--h:${C.hue}">
        <span class="eyebrow-pill"><i class="dot"></i>Hoàn thành xuất sắc</span>
        <div class="continue-body">${icon('trophy', 38)}<h2>Bạn đã chinh phục trọn vẹn khóa ${esc(C.title)}!</h2><p class="continue-desc">Ôn lại sổ tay ghi chú hoặc chọn một lộ trình khác bên dưới để mở rộng năng lực kỹ thuật.</p></div>
        <div class="continue-foot"><a class="btn" href="#/notes">${icon('note', 15)} Xem sổ tay ghi chú</a></div>
      </div>`;

    const courseShelf = `
      <section class="course-section">
        <div class="section-head">
          <div>
            <h2>Thư viện lộ trình</h2>
            <p class="muted small">${COURSES.length} khóa học chuyên sâu · Tiến độ, bài làm & ghi chú lưu độc lập</p>
          </div>
          <span class="pill-stat tabular">${allDone}/${allTotal} mục toàn hệ thống</span>
        </div>
        <div class="course-shelf">
          ${COURSES.map(c => {
            const cp = pct(c), cDone = itemsDone(c), on = c.id === C.id;
            return `<article class="card course-pick ${on ? 'active' : ''}" data-action="switch-course" data-course="${c.id}" style="--h:${c.hue}">
              <div class="cp-head">
                <span class="cs-badge lg">${esc(c.badge)}</span>
                <div class="cp-actions">
                  ${on
                    ? `<span class="cp-pill is-on"><i class="dot"></i>Đang mở</span><button class="cp-open" data-action="switch-course" data-course="${c.id}" data-learn="1" title="Vào thẳng Phòng học">Học ngay ${icon('arrowR', 13)}</button>`
                    : `<span class="cp-pill">Chuyển khóa</span>`}
                </div>
              </div>
              <div class="cp-body">
                <h3 class="cp-title">${esc(c.title)}</h3>
                <p class="cp-sub">${esc(c.subtitle)}</p>
              </div>
              <div class="cp-chips">
                <span>${c.modules.length} chặng</span>
                <span>${c.lessons.length} buổi video</span>
                <span>${c.allTasks.length} bài tập</span>
              </div>
              <div class="cp-foot">
                <div class="cp-prog">
                  <span><b class="tabular">${cDone}</b>/${c.items.length} hoàn thành</span>
                  <strong class="tabular">${cp}%</strong>
                </div>
                ${bar(cp)}
              </div>
            </article>`;
          }).join('')}
        </div>
      </section>`;

    const modules = C.modules.map(m => {
      const d = m.items.filter(itemDone).length, t = m.items.length, mp = Math.round((d / t) * 100);
      return `<a class="mod-card ${mp === 100 ? 'complete' : ''}" href="#/course/${m.id}" style="--h:${m.hue}">
        <div class="mod-card-top">
          <span class="mod-idx">Chặng ${pad(m.index)}</span>
          ${mp === 100 ? `<span class="mod-done-ico">${icon('check', 13)}</span>` : `<span class="mod-pct tabular">${mp}%</span>`}
        </div>
        <span class="mod-title">${esc(m.title)}</span>
        <div class="mod-card-foot">
          <span class="mod-meta"><span class="tabular">${d}/${t} bài học</span><span>Chi tiết ${icon('right', 13)}</span></span>
          ${bar(mp)}
        </div>
      </a>`;
    }).join('');

    return `
    <section class="hero">
      <div class="hero-copy">
        <span class="hero-greet"><i class="live-dot"></i>${greet()}, ${esc(S.name)}</span>
        <h1>Hôm nay mình học gì?</h1>
        <p class="hero-sub">Đang theo học <strong>${esc(C.title)}</strong> <span class="sep">·</span> <span>${esc(C.subtitle)}</span></p>
      </div>
      <div class="hero-cta">
        ${r ? `<a class="btn accent" href="#/learn/${r.id}">${icon('play', 13)} Tiếp tục bài ${r.no}</a>` : ''}
        <a class="btn ghost" href="#/course">${icon('route', 15)} Xem lộ trình</a>
      </div>
    </section>

    <div class="home-bento">
      ${cont}
      <div class="bento-side">
        <div class="card progress-card" style="--h:${C.hue}">
          <div class="ring-wrap">${ring(p, 108, 9)}<div class="ring-label"><strong class="tabular">${p}%</strong><span>hoàn thành</span></div></div>
          <div class="progress-breakdown">
            <div class="pb-head"><strong>${esc(C.shortTitle || C.title)}</strong><span class="tabular">${done}/${C.items.length} mục</span></div>
            <div class="pb-row"><span>${icon('video', 14)} Video bài giảng</span><strong class="tabular">${vDone}/${C.lessons.length}</strong></div>
            <div class="pb-row"><span>${icon('code', 14)} Bài tập thực hành</span><strong class="tabular">${tasksDone(C)}/${C.allTasks.length}</strong></div>
            <div class="pb-row"><span>${icon('help', 14)} Trắc nghiệm đạt</span><strong class="tabular">${qDone}/${qMods.length}</strong></div>
          </div>
        </div>

        <div class="stats-grid">
          <div class="card stat-tile">
            <span class="stat-ico warm">${icon('flame', 18)}</span>
            <div class="stat-val"><strong class="tabular">${st} ngày</strong><span>Chuỗi liên tiếp</span></div>
          </div>
          <div class="card stat-tile">
            <span class="stat-ico">${icon('target', 18)}</span>
            <div class="stat-val">
              <strong class="tabular">${Math.floor(tSec / 60)}<small>/${S.goal}p</small></strong>
              <span>Mục tiêu hôm nay</span>
              ${bar(goalP)}
            </div>
          </div>
          <div class="card stat-tile">
            <span class="stat-ico">${icon('clock', 18)}</span>
            <div class="stat-val"><strong class="tabular">${fmtDur(totalSec())}</strong><span>Tổng giờ tích lũy</span></div>
          </div>
          <a class="card stat-tile stat-tile-link" href="#/practice">
            <span class="stat-ico">${icon('pencil', 18)}</span>
            <div class="stat-val"><strong class="tabular">${tasksDone(C)}<small>/${C.allTasks.length}</small></strong><span>Bài tập khóa này ${icon('right', 12)}</span></div>
          </a>
        </div>
      </div>
    </div>

    ${courseShelf}

    <section class="card heat-card">
      <div class="section-head">
        <div>
          <h2>Nhịp độ học tập 24 tuần qua</h2>
          <p class="muted small">Ghi nhận tự động thời gian học & bài hoàn thành trên cả ${COURSES.length} khóa</p>
        </div>
        <span class="pill-stat tabular">${activeDaysCount} ngày hoạt động</span>
      </div>
      ${heatmap(24)}
    </section>

    <section class="mods-section">
      <div class="section-head">
        <div>
          <h2>Cấu trúc chặng · ${esc(C.title)}</h2>
          <p class="muted small">${C.modules.length} chặng từ nền tảng đến thực chiến</p>
        </div>
        <a class="link" href="#/course">Mở lộ trình chi tiết ${icon('right', 15)}</a>
      </div>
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
    const C = getCourse();
    if (arg && C.modById(arg)) openModules.add(arg);
    if (![...openModules].some(id => C.modById(id))) {
      openModules.add((resumeItem(C) || C.items[0]).module.id);
    }

    const counts = Object.fromEntries(FILTERS.map(([k]) => {
      const prev = courseFilter; courseFilter = k;
      const c = C.lessons.filter(passFilter).length; courseFilter = prev; return [k, c];
    }));

    const mods = C.modules.map(m => {
      const list = m.lessons.filter(passFilter);
      if (!list.length && courseFilter !== 'all') return '';
      const s = modStat(m);
      const open = courseFilter !== 'all' || openModules.has(m.id);
      const rows = list.map(l => `
        <li class="row" data-done-for="${esc(l.n)}" data-mark-for="${esc(l.n)}">
          <button class="check" data-action="toggle-done" data-n="${esc(l.n)}" aria-label="Hoàn thành buổi ${l.num}">${icon('check', 14)}</button>
          <a class="row-link" href="#/learn/v${l.n}">
            <span class="row-n">Buổi ${pad(l.num)}</span>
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

    const r = resumeItem(C);
    return `
    <header class="page-head">
      <div>
        <p class="eyebrow">Lộ trình học · ${esc(C.badge)}</p>
        <h1>${esc(C.title)}</h1>
        <p class="muted">${C.modules.length} chặng · ${C.lessons.length} buổi video · ${C.allTasks.length} bài tập, học tuần tự từ nền tảng đến thực chiến</p>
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
     TRANG: BÀI TẬP
     ========================================================= */
  function practiceOverview() {
    const C = getCourse();
    const mods = C.modules.filter(m => m.ex);
    const quizDone = mods.filter(m => quizPassed(m)).length;
    return `
    <header class="page-head">
      <div>
        <p class="eyebrow">Luyện tập · ${esc(C.title)}</p>
        <h1>Bài tập theo chặng</h1>
        <p class="muted">Mỗi chặng có bài thực hành và trắc nghiệm ôn tập. Bài có nhãn “chấm tự động” được kiểm tra trực tiếp trong phòng học.</p>
      </div>
      <div class="head-stats">
        <div><strong>${tasksDone(C)}/${C.allTasks.length}</strong><span>bài thực hành</span></div>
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
    const C = getCourse();
    const m = C.modById(arg);
    if (!m || !m.ex) return practiceOverview();
    const s = exStat(m), ns = m.lessons.map(l => l.num);
    const qi = C.itemById.get('q-' + m.id);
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
          const it = C.itemById.get('t-' + t.id);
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
  const allNotedItems = () => COURSES.flatMap(c => c.items).filter(it => S.notes[noteKey(it)]?.trim());
  function renderNotes() {
    const items = allNotedItems();
    const cards = items.map(it => {
      const note = S.notes[noteKey(it)];
      return `
      <article class="card note-item" data-search="${esc(norm(it.course.title + ' ' + it.no + ' ' + it.title + ' ' + note))}" style="--h:${it.module.hue}">
        <header><a href="#/learn/${it.id}"><span class="eyebrow">${esc(it.course.badge)} · ${it.no} · ${esc(it.module.title)}</span><h3>${esc(it.title)}</h3></a></header>
        <div class="note-body">${esc(note)}</div>
      </article>`;
    }).join('');

    return `
    <header class="page-head">
      <div><p class="eyebrow">Sổ tay</p><h1>Ghi chú</h1><p class="muted">${items.length} bài đã có ghi chú trên tất cả các khóa học</p></div>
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
    const C = getCourse();
    const heroUrl = C.homeUrl || C.driveFolder;
    return `
    <header class="page-head"><div><p class="eyebrow">Tài nguyên · ${esc(C.title)}</p><h1>Tài liệu & cài đặt</h1><p class="muted">Các trang web học tập, mã nguồn chuẩn của khóa đang chọn và cài đặt cá nhân</p></div></header>

    <div class="res-grid">
      ${heroUrl ? `<a class="card res-card drive" href="${heroUrl}" target="_blank" rel="noopener">
        <span class="res-ico">${icon(C.driveFolder ? 'folder' : 'globe', 22)}</span>
        <span><strong>${esc(C.homeUrlTitle || 'Nguồn khóa học chính')}</strong><small>${esc(C.homeUrlSub || '')}</small></span>
        ${icon('external', 16)}
      </a>` : ''}
      ${C.resources.map(r => {
        const m = C.modById(r.module) || C.modules[0];
        const isWeb = !!r.url;
        const isFolder = isWeb && r.url.includes('/folders/');
        const isDoc = /\.(pdf|xlsx|docx|pptx)$/i.test(r.name || '');
        const ic = isFolder ? 'folder' : isWeb ? 'globe' : isDoc ? 'file' : 'box';
        return `<a class="card res-card" href="${resUrl(r)}" target="_blank" rel="noopener" style="--h:${m.hue}">
          <span class="res-ico">${icon(ic, 22)}</span>
          <span><strong>${esc(r.title)}</strong><small>${esc(r.name)} · chặng ${pad(m.index)}</small></span>
          ${icon(isWeb || isDoc ? 'external' : 'download', 16)}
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
          <span><strong>Học tuần tự</strong><small>Bài sau chỉ mở khi bài trước đã hoàn thành. Tắt nếu muốn xem bất kỳ bài nào ngay lập tức.</small></span>
        </label>
      </section>

      <section class="card">
        <div class="section-head"><h3>Dữ liệu học tập</h3></div>
        <p class="muted small">Tiến độ, ghi chú và bài làm của mọi khóa học được lưu ngay trên trình duyệt này. Hãy sao lưu định kỳ để không bị mất khi đổi máy.</p>
        <div class="btn-row">
          <button class="btn" data-action="export">${icon('download', 16)} Sao lưu (.json)</button>
          <button class="btn ghost" data-action="import">${icon('upload', 16)} Khôi phục</button>
          <button class="btn danger" data-action="reset">Xoá toàn bộ</button>
        </div>
      </section>

      <section class="card">
        <div class="section-head"><h3>Phím tắt</h3></div>
        <ul class="kbd-list">
          <li><span><kbd>Ctrl</kbd> <kbd>K</kbd> hoặc <kbd>/</kbd></span>Tìm kiếm nhanh mọi khóa</li>
          <li><span><kbd>N</kbd> / <kbd>P</kbd></span>Bài tiếp / bài trước</li>
          <li><span><kbd>D</kbd></span>Đánh dấu đã xem video</li>
          <li><span><kbd>Ctrl</kbd> <kbd>Enter</kbd></span>Chạy thử bài tập (JS / HTML / SQL / PHP)</li>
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
    const it = globalItemMap.get(id);
    if (it.course.id !== S.course) {
      S.course = it.course.id;
      save();
      renderSidebarSwitcher();
    }
    const unlocked = itemUnlocked(it);
    if (unlocked) {
      S.curByCourse[it.course.id] = it.id;
      if (it.course.id === 'nodejs') {
        S.cur = it.id;
        if (it.type === 'video') S.last = it.lesson.n;
      }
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
    const C = getCourse();
    const p = pct(C), dark = document.documentElement.dataset.theme === 'dark';
    return `
      <a class="l-icon" href="#/" title="Về trang tổng quan">${icon('left', 20)}</a>
      <a class="l-brand" href="#/"><span class="logo sm" style="--h:${C.hue}">${esc(C.badge[0])}</span><strong>${esc(C.title)}</strong></a>
      <div class="l-course-tabs">
        ${COURSES.map(c => `<button class="${c.id === C.id ? 'on' : ''}" data-action="switch-course" data-course="${c.id}" data-learn="1" title="Chuyển sang ${esc(c.title)}">${esc(c.badge)}</button>`).join('')}
      </div>
      <div class="l-top-right">
        <div class="l-prog" title="Tiến độ khóa học">${ring(p, 34, 3.2)}<span class="tabular">${p}%</span></div>
        <span class="l-prog-text"><strong class="tabular">${itemsDone(C)}/${C.items.length}</strong> bài học</span>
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
    const C = cur.course;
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
    const r = resumeItem(cur.course);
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
    const list = it.course.items;
    const prev = list[it.idx - 1], next = list[it.idx + 1];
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
      <div><span class="eyebrow">Ghi chú · ${esc(it.course.badge)}</span><strong>${it.no} ${esc(it.title)}</strong></div>
      <button class="l-icon" data-action="drawer" title="Đóng">${icon('x', 18)}</button>
    </div>
    <textarea id="noteArea" data-key="${esc(noteKey(it))}" placeholder="Ghi lại ý chính, câu truy vấn hay, lỗi gặp phải…&#10;&#10;Tự động lưu khi bạn gõ.">${esc(S.notes[noteKey(it)] || '')}</textarea>
    <div class="l-drawer-foot"><span class="save-state" id="saveState"></span><a class="link small" href="#/notes">Tất cả ghi chú ${icon('right', 13)}</a></div>`;

  function updateLearnParts() {
    if (current.name !== 'learn') return;
    const it = globalItemMap.get(current.arg);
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
    const r = resumeItem(it.course);
    return `<div class="l-locked">
      <span class="l-locked-ico">${icon('lock', 28)}</span>
      <h2>Bài học này đang bị khoá</h2>
      <p>Hoàn thành các bài trước theo thứ tự để mở khoá <b>${it.no} ${esc(it.title)}</b>.</p>
      ${r ? `<a class="btn" href="#/learn/${r.id}">${icon('diamond', 14)} Về bài đang học: ${r.no}</a>` : ''}
      <p class="muted small">Muốn học tự do? Tắt “Học tuần tự” trong trang <a class="link" href="#/resources">Tài nguyên</a>.</p>
    </div>`;
  }

  /* ---------- Video (YouTube & Google Drive) ---------- */
  function stageVideo(it) {
    const l = it.lesson, m = it.module, C = it.course;
    const vi = Math.min(S.vsel[l.n] || 0, l.videos.length - 1), vid = l.videos[vi];
    const res = C.resources.filter(r => r.module === m.id || (r.also || []).includes(m.id));
    const webLinks = l.links || [];
    return `<div class="lv-wrap">
      ${l.videos.length > 1 ? `<div class="vtabs">${l.videos.map((v, i) => `<button class="${i === vi ? 'on' : ''}" data-action="video" data-n="${esc(l.n)}" data-i="${i}">${icon('video', 15)}${esc(v.label)}</button>`).join('')}</div>` : ''}
      <div class="frame ${vid.src === 'yt' ? 'is-yt' : ''}"><iframe id="player" src="${vidEmbedUrl(vid)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen title="${esc(l.title)}"></iframe></div>
      <div class="lv-head">
        <div>
          <h1>${esc(l.title)} ${saveBtn(it)}</h1>
          <p class="muted small">Bài ${it.no} · Buổi ${l.num} · <span id="vidMeta">${esc(vidMetaText(vid))}</span> ·
            <a class="link" id="driveLink" href="${vidExternalUrl(vid)}" target="_blank" rel="noopener"><span id="driveLabel">${vidExternalLabel(vid)}</span> ${icon('external', 13)}</a></p>
        </div>
        ${doneBtn(l.n)}
      </div>
      <p class="lesson-desc">${esc(l.desc)}</p>
      ${tagList(l.tags)}
      ${webLinks.length ? `<div class="lv-res"><h4>${C.driveFolder ? 'Slide & File bài tập kèm buổi này' : 'Đọc & thực hành trực tuyến kèm buổi này'}</h4>${webLinks.map(w => `<a class="res-row" href="${w.url}" target="_blank" rel="noopener"><span>${esc(w.title)}<small>${esc(w.site)}</small></span>${icon('external', 16)}</a>`).join('')}</div>` : ''}
      ${res.length ? `<div class="lv-res"><h4>Tài nguyên của chặng</h4>${res.map(r => `<a class="res-row" href="${resUrl(r)}" target="_blank" rel="noopener"><span>${esc(r.title)}<small>${esc(r.name)}</small></span>${icon(r.url ? 'external' : 'download', 16)}</a>`).join('')}</div>` : ''}
    </div>`;
  }

  /* ---------- Bài tập (không gian làm bài 3 cột) ---------- */
  const wsState = {};
  const wsGet = id => (wsState[id] ||= { results: null, error: null, logs: [], tab: 'content', sqlOut: null, psdDoc: null, selfMode: false });

  function starterFor(t, m) {
    const kind = taskKind(t);
    if (kind === 'self' || kind === 'psd') {
      if (t.starter) return t.starter;
      const f = taskFile(t, m);
      return f.endsWith('.sh') ? '# Ghi lại các lệnh bạn đã chạy\n' : f.endsWith('.pug') ? '//- Bài làm của bạn\n' : '// Bài làm của bạn (ghi lại code đã viết trong dự án)\n';
    }
    if (kind === 'html' || kind === 'sql' || kind === 'php' || kind === 'prompt' || kind === 'ps') return t.starter || '';
    const lines = t.tests.filter(([e]) => e.length <= 72).map(([e, v]) => `// ${e}  →  ${show(v)}`);
    return (t.starter || '') + (lines.length ? `\n// Kết quả mong đợi:\n${lines.join('\n')}\n` : '');
  }
  const gutter = code => Array.from({ length: code.split('\n').length }, (_, i) => i + 1).join('\n');
  const specsOf = t => {
    const kind = taskKind(t);
    if (kind === 'psd') return t.psd.checks.map(([label]) => ({ name: label }));
    if (kind === 'html') return t.dom.map(([label]) => ({ name: label }));
    if (kind === 'sql') return t.sql.checks.map(([label]) => ({ name: label }));
    if (kind === 'php') return t.php.map(([label]) => ({ name: label }));
    if (kind === 'prompt') return t.prompt.map(([label]) => ({ name: label }));
    if (kind === 'ps') return t.ps.map(([label]) => ({ name: label }));
    return t.tests.map(([expr, exp]) => ({ name: expr, exp }));
  };

  function psdStudioHtml(t, st) {
    const doc = st.psdDoc;
    const accept = t.psd.accept || '.psd,.psb,.png,.jpg,.jpeg,.webp';
    const formatLabel = t.psd.formatLabel || 'File gốc .PSD (khuyên dùng) hoặc ảnh .PNG / .JPG';

    if (!doc) {
      return `
      <div class="ps-studio">
        <div class="ps-studio-bar">
          <span class="ps-chip-brand">Ps</span>
          <span class="ps-bar-title">Xưởng chấm thiết kế Adobe Photoshop</span>
          <span class="ps-bar-sub">${esc(formatLabel)}</span>
        </div>
        <div class="ps-dropzone" data-drop-task="${t.id}">
          <input type="file" class="ps-file-input" id="psFile-${t.id}" data-ps-task="${t.id}" accept="${esc(accept)}" hidden />
          <div class="ps-drop-ico">${icon('layers', 30)}</div>
          <h3>Kéo & thả file vừa thiết kế từ Photoshop vào đây</h3>
          <p class="muted">Mở phần mềm <b>Adobe Photoshop</b> trên máy của bạn, thực hiện theo các bước bên trái, bấm <b>Ctrl + S</b> lưu file <code>.PSD</code> (hoặc xuất ảnh theo đề bài) rồi thả vào khung này để hệ thống tự động soi cây Layer & chấm điểm.</p>
          <div class="ps-drop-actions">
            <label class="btn accent" for="psFile-${t.id}">${icon('upload', 15)} Chọn file từ máy tính</label>
          </div>
          <div class="ps-drop-formats">
            <span>Đọc trực tiếp trên trình duyệt · Không tải file lên mạng</span>
          </div>
        </div>
      </div>`;
    }

    const kindBadge = l => {
      if (l.isGroup) return '<span class="pl-tag grp">Group</span>';
      if (l.isSmartObject) return '<span class="pl-tag so">Smart Obj</span>';
      if (l.isText) return '<span class="pl-tag txt">Chữ T</span>';
      if (l.adjType) return `<span class="pl-tag adj">${esc(l.adjType)}</span>`;
      if (l.isShape) return '<span class="pl-tag shp">Shape</span>';
      if (l.isFill) return '<span class="pl-tag fil">Fill</span>';
      return '<span class="pl-tag pix">Pixel</span>';
    };

    return `
      <div class="ps-studio has-doc">
        <div class="ps-studio-bar">
          <span class="ps-chip-brand">Ps</span>
          <strong class="ps-doc-name">${esc(doc.fileName)}</strong>
          <span class="ps-bar-sub tabular">${doc.sizeKb.toLocaleString('en-US')} KB</span>
          <div class="ps-bar-btns">
            <input type="file" class="ps-file-input" id="psFile-${t.id}" data-ps-task="${t.id}" accept="${esc(accept)}" hidden />
            <label class="btn ghost sm" for="psFile-${t.id}">${icon('upload', 13)} Đổi file mới</label>
            <button class="l-icon sm" data-action="ps-clear" data-id="${t.id}" title="Gỡ file hiện tại">${icon('x', 15)}</button>
          </div>
        </div>

        <div class="ps-inspector" data-drop-task="${t.id}">
          <div class="ps-preview-col">
            <div class="ps-checker">
              ${doc.previewUrl
                ? `<img src="${doc.previewUrl}" alt="${esc(doc.fileName)}" />`
                : `<div class="ps-no-prev">${icon('layers', 28)}<span>Đã đọc đầy đủ cấu trúc ${doc.layerCount} Layer của file .PSD</span><small>(Bật Maximize Compatibility khi lưu trong Photoshop nếu muốn hiện thêm ảnh thu nhỏ)</small></div>`}
            </div>
            <div class="ps-telemetry">
              <div><span>Kích thước</span><strong class="tabular">${doc.width} × ${doc.height} px</strong></div>
              <div><span>Hệ màu</span><strong>${esc(doc.colorMode)} · ${doc.depth}-bit</strong></div>
              <div><span>Độ phân giải</span><strong class="tabular">${doc.ppi} PPI</strong></div>
              <div><span>Số lượng</span><strong class="tabular">${doc.isPsd ? doc.layerCount + ' Layers' : '.' + doc.ext.toUpperCase()}</strong></div>
            </div>
          </div>

          <div class="ps-layers-col">
            <div class="ps-layers-head">
              <span>${icon('layers', 14)} Bảng Layers đọc từ file</span>
              ${doc.isPsd ? `<small class="tabular">${doc.smartObjects} Smart · ${doc.anyMasks} Mask</small>` : '<small>Ảnh xuất phẳng</small>'}
            </div>
            ${doc.isPsd ? `<ul class="ps-layer-list">
              ${doc.layers.map(l => `<li class="ps-layer-row ${l.visible ? '' : 'is-hidden'}">
                <span class="pl-vis" title="${l.visible ? 'Đang hiển thị' : 'Đang ẩn'}">${icon('eye', 13)}</span>
                ${l.clipping ? '<span class="pl-clip" title="Clipping Mask (Ctrl+Alt+G)">↳</span>' : ''}
                ${kindBadge(l)}
                <span class="pl-name" title="${esc(l.name)}">${esc(l.name)}</span>
                ${l.hasLayerMask ? '<span class="pl-mask" title="Có Layer Mask">Mask</span>' : ''}
                ${l.hasVectorMask ? '<span class="pl-mask vec" title="Có Vector Mask (Pen Tool)">Path</span>' : ''}
                <span class="pl-blend">${l.blendMode !== 'Normal' && l.blendMode !== 'Pass Through' ? esc(l.blendMode) : ''}${l.opacity < 100 ? ` ${l.opacity}%` : ''}</span>
              </li>`).join('')}
            </ul>` : `<div class="ps-flat-note">
              <p>Đây là file ảnh xuất phẳng (<code>.${esc(doc.ext)}</code>) nên không chứa cây Layer bên trong.</p>
              <p class="muted small">${doc.hasTransparency ? '✓ Phát hiện có kênh nền trong suốt (Alpha Channel).' : '• Ảnh nền đặc (không có kênh trong suốt).'}</p>
            </div>`}
          </div>
        </div>
      </div>`;
  }

  function stageTask(it) {
    const t = it.task, m = it.module, C = it.course, kind = taskKind(t), st = wsGet(t.id);
    const code = S.code[t.id] ?? starterFor(t, m);
    const file = taskFile(t, m);
    const fileIcon = file.endsWith('.sh') ? 'terminal' : file.endsWith('.sql') ? 'db' : 'file';
    const hasSecondTab = kind === 'html' || kind === 'sql';
    const secondTabLabel = kind === 'sql' ? `${icon('db', 15)} Dữ liệu mẫu` : `${icon('globe', 15)} Trình duyệt`;

    const lessonLinks = t.lessons.map(n => {
      const l = C.byN.get(String(n));
      return `<a href="#/learn/v${n}">Buổi ${l ? l.num : n}</a>`;
    }).join('');

    const sampleBtns = (t.psd && Array.isArray(t.psd.samples) && t.psd.samples.length) ? `
      <div class="ps-samples">
        <div class="ps-samples-head">${icon('download', 15)}<span>Nguyên liệu ảnh mẫu để mở trong Photoshop</span></div>
        <div class="ps-samples-btns">
          ${t.psd.samples.map(([preset, label]) => `<button class="btn ghost sm" data-action="ps-sample" data-preset="${esc(preset)}">${icon('download', 13)} ${esc(label)}</button>`).join('')}
        </div>
      </div>` : '';

    const content = `
      <div class="ws-doc">
        <h1>${esc(t.title)} ${saveBtn(it)}</h1>
        <div class="ws-meta">${levelBadge(t)}${kind === 'psd' ? `<span class="auto-badge">${icon('layers', 12)} Chấm file .PSD tự động</span>` : kind !== 'self' ? `<span class="auto-badge">${icon('code', 12)} Chấm tự động</span>` : '<span class="auto-badge muted-badge">Tự kiểm tra</span>'}<span class="muted small">Bài ${it.no}</span></div>
        <p>${esc(t.brief)}</p>
        <div class="task-lessons"><span>Ôn lại:</span>${lessonLinks}</div>
        ${sampleBtns}
        <h4>Các bước thực hiện trên Adobe Photoshop</h4>
        <ol class="steps">${t.steps.map(s => `<li>${esc(s)}</li>`).join('')}</ol>
        ${kind === 'psd' ? `<div class="ws-note">${icon('layers', 16)}<span>Thiết kế trực tiếp trên phần mềm <b>Adobe Photoshop</b>, lưu file <code>.PSD</code> (hoặc xuất ảnh theo đề bài) rồi kéo-thả vào khung bên phải để hệ thống tự động soi cây Layer & chấm điểm.</span></div>` : ''}
        ${kind === 'self' ? `<div class="ws-note">${icon('info', 16)}<span>Bài này thực hành trên máy của bạn (Laragon, VS Code, Terminal…). Khung soạn thảo bên cạnh dùng để lưu lại code/cấu hình; làm xong hãy tích đủ các mục ở phần <b>Tự kiểm tra</b>.</span></div>` : ''}
        ${kind === 'html' ? `<div class="ws-note">${icon('globe', 16)}<span>Mở tab <b>Trình duyệt</b> để xem trang của bạn hiển thị thế nào; trang tự cập nhật khi bạn gõ.</span></div>` : ''}
        ${kind === 'sql' ? `<div class="ws-note">${icon('db', 16)}<span>Mở tab <b>Dữ liệu mẫu</b> để xem 4 bảng MySQL có sẵn (<code>products</code>, <code>categories</code>, <code>users</code>, <code>orders</code>) và xem bảng kết quả sau khi bấm <b>Chạy thử</b>.</span></div>` : ''}
        ${kind === 'php' ? `<div class="ws-note">${icon('code', 16)}<span>Trình kiểm tra phân tích trực tiếp mã nguồn PHP 8 của bạn theo chuẩn cú pháp hiện đại và bảo mật (PDO Prepared Statements, chống XSS, password_hash…).</span></div>` : ''}
        ${kind === 'prompt' ? `<div class="ws-note">${icon('bulb', 16)}<span>Trình kiểm tra đánh giá cấu trúc Prompt XML, phạm vi dữ liệu tiết kiệm Token và các chốt chặn an toàn (Preview / Bản nháp / Bảo mật) cho Claude Cowork.</span></div>` : ''}
        ${kind === 'ps' ? `<div class="ws-note">${icon('layers', 16)}<span>Trình kiểm tra đánh giá kiến trúc Layer Non-Destructive, quy chuẩn Hệ màu / Độ phân giải và kịch bản tự động hóa Photoshop ExtendScript (<code>.jsx</code>).</span></div>` : ''}
        <details class="reveal"><summary>${icon('bulb', 16)} Gợi ý thao tác trên Photoshop</summary><p class="hint">${esc(t.hint)}</p></details>
        ${t.solution ? `<details class="reveal"><summary>${icon('eye', 16)} ${kind === 'psd' ? 'Hướng dẫn từng phím tắt & cấu trúc Layer mẫu' : 'Lời giải mẫu'}</summary><p class="muted small">${kind === 'psd' ? 'Thực hiện đúng theo chỉ dẫn dưới đây trên Photoshop rồi lưu file nộp:' : 'Hãy tự làm trước, xem lời giải sau để so sánh cách làm.'}</p><pre><code>${esc(t.solution)}</code></pre></details>` : ''}
      </div>`;

    return `<div class="ws ws-${kind}" data-task="${t.id}">
      <section class="ws-left">
        <div class="ws-tabs">
          <button class="${st.tab === 'content' ? 'on' : ''}" data-action="ws-tab" data-tab="content">${icon('list', 15)} Nội dung</button>
          <button class="${st.tab === 'browser' ? 'on' : ''}" data-action="ws-tab" data-tab="browser" ${hasSecondTab ? '' : 'disabled title="Chỉ có ở bài tập HTML hoặc SQL"'}>${secondTabLabel}</button>
        </div>
        <div class="ws-pane" data-pane="content" ${st.tab === 'content' ? '' : 'hidden'}>${content}</div>
        <div class="ws-pane ${kind === 'html' ? 'ws-browser' : ''}" id="wsSecondPane" data-pane="browser" ${st.tab === 'browser' ? '' : 'hidden'}>${kind === 'html' ? '<iframe id="wsPreview" sandbox="allow-scripts" title="Xem trước trang"></iframe>' : kind === 'sql' ? sampleDbHtml(st.sqlOut) : ''}</div>
      </section>
      <section class="ws-editor ${kind === 'psd' ? 'is-ps-studio' : ''}" id="wsEditorPane">
        ${kind === 'psd' ? psdStudioHtml(t, st) : `
        <div class="ws-file">
          <span class="ws-filename">${icon(fileIcon, 15)} ${esc(file)}</span>
          <span class="ws-hint">Tab thụt lề${kind !== 'self' ? ' · Ctrl + Enter chạy thử' : ''}</span>
          <button class="l-icon dark" data-action="reset-code" data-id="${t.id}" title="Khôi phục code ban đầu">${icon('reset', 15)}</button>
        </div>
        <div class="code-wrap">
          <pre class="gutter" aria-hidden="true">${gutter(code)}</pre>
          <textarea class="code-editor" data-task="${t.id}" spellcheck="false" autocapitalize="off" autocomplete="off" wrap="off">${esc(code)}</textarea>
        </div>`}
      </section>
      <section class="ws-console">
        <div class="ws-panel-head">
          <strong>${kind === 'sql' ? 'Kết quả truy vấn' : kind === 'psd' ? 'Nhật ký soi file Photoshop' : 'Console'}</strong>
          ${kind !== 'self' ? `<label class="ws-check"><input type="checkbox" id="preserveLog" ${S.preserveLog ? 'checked' : ''} /> Preserve log</label>
          <button class="l-icon sm" data-action="console-clear" title="Xoá nhật ký">${icon('ban', 15)}</button>` : ''}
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
    const kind = taskKind(t);
    if (kind === 'self') return '<p class="ws-muted">Bài này thực hành trên máy của bạn, nên console ở đây không dùng tới.</p>';
    if (kind === 'sql') {
      if (st.error) return `<div class="log-line err">Lỗi SQL: ${esc(st.error)}</div>`;
      if (st.sqlOut) return sqlTableHtml(st.sqlOut.cols, st.sqlOut.rows, `Trả về <b>${st.sqlOut.rows.length}</b> dòng`);
      return '<p class="ws-muted">Bảng dữ liệu kết quả của câu lệnh SELECT sẽ hiện trực tiếp ở đây khi bạn bấm “Chạy thử”.</p>';
    }
    if (!st.logs.length) {
      return `<p class="ws-muted">${kind === 'psd' ? 'Khi bạn thả file .PSD / .PNG / .JPG vào khung bên trên, thông số Hệ màu, PPI và chi tiết từng Layer sẽ hiển thị tại đây.' : kind === 'php' ? 'Nhật ký phân tích cú pháp & bảo mật PHP 8 sẽ hiện ở đây khi bấm “Chạy thử”.' : kind === 'prompt' ? 'Nhật ký đánh giá cấu trúc Prompt & an toàn Workflow sẽ hiện ở đây khi bấm “Chạy thử”.' : kind === 'ps' ? 'Nhật ký đánh giá quy trình thiết kế & kịch bản Photoshop sẽ hiện ở đây khi bấm “Chạy thử”.' : 'Kết quả console.log() sẽ hiện ở đây khi bạn bấm “Chạy thử”.'}</p>`;
    }
    return st.logs.map(l => (l.sep ? '<div class="log-sep">lần chạy mới</div>' : `<div class="log-line ${/^(Lỗi|✗)/.test(l.text) ? 'err' : ''}">${esc(l.text)}</div>`)).join('');
  }

  function testsHead(t, st) {
    const kind = taskKind(t);
    if (kind === 'self' || (kind === 'psd' && st.selfMode)) {
      const checks = S.checks[t.id] || [], k = t.steps.filter((_, i) => checks[i]).length, done = !!S.tasks[t.id];
      return `<strong>Tự kiểm tra (${k}/${t.steps.length})</strong>
        ${kind === 'psd' ? `<button class="link small" data-action="ps-toggle-self" data-id="${t.id}">Chấm bằng file .PSD</button>` : ''}
        <button class="ws-run ${done ? 'is-done' : ''}" data-action="self-complete" data-id="${t.id}" ${!done && k < t.steps.length ? 'disabled' : ''}>${done ? `${icon('check', 14)} Đã hoàn thành` : 'Xác nhận hoàn thành'}</button>`;
    }
    const total = specsOf(t).length, passed = st.results ? st.results.filter(r => r.ok).length : 0;
    return `<strong>Tiêu chí kiểm tra (${passed}/${total})</strong>
      <button class="ws-run" data-action="ws-run" data-id="${t.id}">${icon('play', 12)} ${kind === 'psd' ? 'Chấm file thiết kế' : 'Chạy thử'}</button>`;
  }

  function testsBody(t, st) {
    const kind = taskKind(t);
    if (kind === 'self' || (kind === 'psd' && st.selfMode)) {
      const checks = S.checks[t.id] || [];
      return `<div class="ws-info">${icon('info', 17)}<div><strong>Làm xong bước nào trên Photoshop, tích bước đó</strong><span>Đủ ${t.steps.length}/${t.steps.length} bước thì bấm “Xác nhận hoàn thành” để mở khoá bài tiếp theo.</span></div></div>
        ${t.steps.map((s, i) => `<label class="self-row ${checks[i] ? 'checked' : ''}"><input type="checkbox" class="self-cb" data-id="${t.id}" data-i="${i}" ${checks[i] ? 'checked' : ''} /><span>${esc(s)}</span></label>`).join('')}`;
    }
    const specs = specsOf(t), done = !!S.tasks[t.id];
    let box;
    if (st.error) box = `<div class="ws-info fail">${icon('x', 17)}<div><strong>Chưa đạt yêu cầu file</strong><span>${esc(st.error)}</span></div></div>`;
    else if (!st.results) box = done
      ? `<div class="ws-info pass">${icon('checkc', 17)}<div><strong>Bạn đã hoàn thành bài thiết kế này</strong><span>Có thể thả file mới để chấm lại bất cứ lúc nào.</span></div></div>`
      : `<div class="ws-info">${icon('info', 17)}<div><strong>${kind === 'psd' ? `Đang chờ file thiết kế · ${specs.length} tiêu chí` : `Chưa chạy · ${specs.length} bài kiểm tra`}</strong><span>${kind === 'psd' ? 'Thiết kế trên Photoshop rồi kéo-thả file .PSD (hoặc ảnh xuất) vào khung bên trên để chấm tự động.' : 'Viết code xong, bấm «Chạy thử» để biết mục nào đạt, mục nào chưa và vì sao.'}</span></div></div>`;
    else {
      const p = st.results.filter(r => r.ok).length;
      box = p === specs.length
        ? `<div class="ws-info pass">${icon('checkc', 17)}<div><strong>Tuyệt vời! File thiết kế đạt đủ ${specs.length}/${specs.length} tiêu chí</strong><span>Bài học tiếp theo đã được mở khoá.</span></div></div>`
        : `<div class="ws-info fail">${icon('x', 17)}<div><strong>Đạt ${p}/${specs.length} tiêu chí kỹ thuật</strong><span>Xem hướng dẫn chỉnh sửa dưới từng mục chưa đạt, cập nhật trên Photoshop, bấm Ctrl + S rồi thả lại file.</span></div></div>`;
    }
    const fallbackFoot = kind === 'psd'
      ? `<div class="ps-self-fallback"><button class="link small" data-action="ps-toggle-self" data-id="${t.id}">Đang xem bài trên máy chưa cài Photoshop? Chuyển sang tự đánh dấu checklist →</button></div>`
      : '';
    return box + `<ul class="test-list">${specs.map((s, i) => {
      const r = st.results && st.results[i];
      const cls = !r ? '' : r.ok ? 'ok' : 'bad';
      const status = st.error ? 'Lỗi' : !r ? 'Chờ nộp' : r.ok ? 'Đạt' : 'Chưa đạt';
      let detail = '';
      if (r && !r.ok) {
        detail = kind === 'js'
          ? `<small>Mong đợi <b>${esc(show(s.exp))}</b> · nhận được <b>${esc(r.error || show(r.got))}</b></small>`
          : (r.error ? `<small>${esc(r.error)}</small>` : '');
      } else if (kind === 'js') {
        detail = `<small>→ ${esc(show(s.exp))}</small>`;
      }
      return `<li class="test-row ${cls}">
        <span class="test-ico">${r ? icon(r.ok ? 'check' : 'x', 12) : ''}</span>
        <div class="test-main"><code title="${esc(s.name)}">${esc(s.name)}</code>${detail}</div>
        <span class="test-status">${status}</span>
      </li>`;
    }).join('')}</ul>` + fallbackFoot;
  }

  function paintWorkspace(id) {
    const { t } = globalTaskMap.get(id), st = wsGet(id), kind = taskKind(t);
    if (kind === 'psd' && $('#wsEditorPane')) $('#wsEditorPane').innerHTML = psdStudioHtml(t, st);
    if ($('#wsTestsHead')) $('#wsTestsHead').innerHTML = testsHead(t, st);
    if ($('#wsTests')) $('#wsTests').innerHTML = testsBody(t, st);
    if ($('#wsConsole')) { $('#wsConsole').innerHTML = consoleHtml(t, st); if (kind !== 'sql') $('#wsConsole').scrollTop = 1e6; }
    if (kind === 'sql' && $('#wsSecondPane')) $('#wsSecondPane').innerHTML = sampleDbHtml(st.sqlOut);
  }

  /* ---------- Chạy code JS / HTML trong sandbox iframe ---------- */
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

  async function handlePsFileUpload(id, file) {
    if (!file || !globalTaskMap.has(id)) return;
    const st = wsGet(id);
    const ext = (file.name.split('.').pop() || '').toLowerCase();
    let doc;
    if (ext === 'psd' || ext === 'psb' || ext === 'pdd') {
      const buf = await file.arrayBuffer();
      doc = parsePsdBuffer(buf, file.name, file.size);
    } else if (['png', 'jpg', 'jpeg', 'webp'].includes(ext)) {
      doc = await parseRasterImageFile(file);
    } else {
      doc = { error: `Định dạng .${ext} không được hỗ trợ. Vui lòng chọn file .PSD, .PNG, .JPG hoặc .WEBP.` };
    }
    st.psdDoc = doc.error ? null : doc;
    st.selfMode = false;
    if (doc.error) {
      st.error = doc.error;
      st.results = null;
      paintWorkspace(id);
      return;
    }
    await wsRun(id);
  }

  async function wsRun(id) {
    const { t, m, course } = globalTaskMap.get(id), kind = taskKind(t), st = wsGet(id);
    if (kind === 'self') return;
    if (kind !== 'psd') {
      const ta = $(`.code-editor[data-task="${id}"]`);
      const code = ta ? ta.value : (S.code[id] ?? starterFor(t, m));
      S.code[id] = code; save();
    }
    const code = kind === 'psd' ? '' : S.code[id];
    const btn = $('.ws-run'); if (btn) { btn.disabled = true; btn.innerHTML = 'Đang chấm…'; }

    if (kind === 'psd') {
      const gRes = gradePsdSubmission(st.psdDoc, t.psd);
      if (!S.preserveLog) st.logs = [];
      else if (st.logs.length) st.logs.push({ sep: true });
      (gRes.logs || []).forEach(text => st.logs.push({ text }));
      st.error = gRes.error || null;
      st.results = gRes.error ? null : gRes.results;
    } else if (kind === 'sql') {
      const qRes = runMiniSql(code);
      st.error = qRes.error || null;
      st.sqlOut = qRes.error ? null : qRes;
      st.results = qRes.error ? null : t.sql.checks.map(([, expr]) => {
        try {
          const ok = !!new Function('cols', 'rows', 'raw', `return (${expr});`)(qRes.cols, qRes.rows, qRes.clean);
          return { ok, error: ok ? null : 'Kết quả bảng trả về chưa khớp với yêu cầu này.' };
        } catch (err) {
          return { ok: false, error: String(err) };
        }
      });
    } else if (kind === 'php') {
      const pRes = runPhpValidator(code, t.php);
      if (!S.preserveLog) st.logs = [];
      else if (st.logs.length) st.logs.push({ sep: true });
      (pRes.logs || []).forEach(text => st.logs.push({ text }));
      st.error = pRes.error || null;
      st.results = pRes.error ? null : pRes.results;
    } else if (kind === 'prompt') {
      const prRes = runPromptValidator(code, t.prompt);
      if (!S.preserveLog) st.logs = [];
      else if (st.logs.length) st.logs.push({ sep: true });
      (prRes.logs || []).forEach(text => st.logs.push({ text }));
      st.error = prRes.error || null;
      st.results = prRes.error ? null : prRes.results;
    } else if (kind === 'ps') {
      const psRes = runPsValidator(code, t.ps);
      if (!S.preserveLog) st.logs = [];
      else if (st.logs.length) st.logs.push({ sep: true });
      (psRes.logs || []).forEach(text => st.logs.push({ text }));
      st.error = psRes.error || null;
      st.results = psRes.error ? null : psRes.results;
    } else {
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
    }

    paintWorkspace(id);

    const all = st.results && st.results.every(x => x.ok);
    if (all && !S.tasks[id]) {
      S.tasks[id] = Date.now(); save();
      updateLearnParts();
      const it = course.itemById.get('t-' + id);
      const next = course.items[it.idx + 1];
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
      const next = it.course.items[it.idx + 1];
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
    const m = globalModMap.get(mid), run = qrGet(mid), qs = m.ex.quiz;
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
    const it = m.course.itemById.get('q-' + mid);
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
    if (h.name === 'lesson') { location.replace(`#/learn/v${h.arg}`); return; }
    if ((h.name === 'course' || h.name === 'practice') && h.arg && globalModMap.has(h.arg)) {
      const modCourse = globalModMap.get(h.arg).course;
      if (modCourse.id !== S.course) { S.course = modCourse.id; save(); }
    }
    if (h.name === 'learn' && !globalItemMap.has(h.arg)) {
      const C = getCourse();
      location.replace(`#/learn/${(resumeItem(C) || C.items[0]).id}`);
      return;
    }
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
      const it = globalItemMap.get(h.arg);
      document.title = `${it.no} · ${it.title}`;
      requestAnimationFrame(() => {
        const cur = $('.it.current');
        if (cur) cur.scrollIntoView({ block: 'nearest' });
        if (it.type === 'task' && taskKind(it.task) === 'html' && wsGet(it.task.id).tab === 'browser') {
          updatePreview(S.code[it.task.id] ?? starterFor(it.task, it.module));
        }
      });
    } else {
      $('#learnRoot').innerHTML = '';
      const view = $('#view');
      view.innerHTML = ROUTES[h.name](h.arg, h.arg2);
      if (!keepScroll) { view.classList.remove('enter'); void view.offsetWidth; view.classList.add('enter'); }
      document.title = 'Góc học tập · ' + getCourse().title;
      if (h.name === 'course' && h.arg && !keepScroll) {
        requestAnimationFrame(() => $(`#m-${h.arg}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
      } else {
        window.scrollTo(0, keepScroll ? y : 0);
      }
    }

    $$('#nav a').forEach(a => a.classList.toggle('active', a.dataset.route === h.name));
    document.body.classList.remove('nav-open');
    renderSidebarSwitcher();
    refreshMarks();
    refreshChrome();
  }

  function refreshMarks() {
    $$('[data-done-for]').forEach(el => el.classList.toggle('is-done', isDone(el.dataset.doneFor)));
    $$('[data-mark-for]').forEach(el => el.classList.toggle('is-marked', isMarked(el.dataset.markFor)));
    $$('[data-task-for]').forEach(el => el.classList.toggle('is-done', !!S.tasks[el.dataset.taskFor]));
    $$('[data-save-for]').forEach(el => { const it = globalItemMap.get(el.dataset.saveFor); el.classList.toggle('is-saved', !!it && isSaved(it)); });
  }

  function refreshChrome() {
    const C = getCourse();
    const p = pct(C);
    const sub = $('#brandSub'); if (sub) sub.textContent = C.shortTitle || C.title;
    $('#sidePct').textContent = p + '%';
    $('#sideBar').style.width = p + '%';
    $('#sideCount').textContent = `${itemsDone(C)}/${C.items.length} bài học`;
    $('#todayChip').innerHTML = `${icon('clock', 15)} ${Math.floor(todaySec() / 60)} phút hôm nay`;
    const dark = document.documentElement.dataset.theme === 'dark';
    $('#themeBtn').innerHTML = icon(dark ? 'sun' : 'moon');
  }

  /* =========================================================
     HÀNH ĐỘNG
     ========================================================= */
  function setDone(rawKey, val, silent) {
    const l = globalLessonMap.get(String(rawKey));
    const key = l ? l.n : rawKey;
    if (val) S.done[key] = Date.now(); else delete S.done[key];
    save();
    if (current.name === 'learn') updateLearnParts(); else render(true);
    renderSidebarSwitcher();
    refreshChrome();
    if (val && !silent && l) {
      const it = l.course.itemById.get('v' + l.n), next = l.course.items[it.idx + 1];
      if (itemsDone(l.course) === l.course.items.length) toast(`Chúc mừng! Bạn đã hoàn thành toàn bộ khóa ${l.course.title} 🏆`);
      else toast(`Đã hoàn thành buổi ${l.num} 🎉`, current.name === 'learn' && next ? { href: `#/learn/${next.id}`, label: 'Bài tiếp →' } : null);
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
    const md = ['# Ghi chú học tập', ''];
    COURSES.forEach(c => {
      const hasCourseNote = c.items.some(it => S.notes[noteKey(it)]?.trim());
      if (!hasCourseNote) return;
      md.push(`# Khóa: ${c.title}`, '');
      c.modules.forEach(m => {
        const its = m.items.filter(it => S.notes[noteKey(it)]?.trim());
        if (!its.length) return;
        md.push(`## ${m.index}. ${m.title}`, '');
        its.forEach(it => md.push(`### ${it.no} · ${it.title}`, '', S.notes[noteKey(it)].trim(), ''));
      });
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
    const rawN = el.dataset.n;
    switch (el.dataset.action) {
      case 'switch-course': activateCourse(el.dataset.course, !!el.dataset.learn); break;
      case 'toggle-done': e.preventDefault(); setDone(rawN, !isDone(globalLessonMap.get(String(rawN))?.n ?? rawN)); break;
      case 'toggle-save': {
        const it = globalItemMap.get(el.dataset.id);
        if (it.type === 'video') {
          const k = it.lesson.n;
          if (S.marks[k]) delete S.marks[k]; else S.marks[k] = Date.now();
        } else if (S.saved[it.id]) delete S.saved[it.id]; else S.saved[it.id] = Date.now();
        save(); updateLearnParts(); refreshMarks();
        toast(isSaved(it) ? 'Đã lưu bài, xem lại ở bộ lọc “Đã lưu”' : 'Đã bỏ lưu bài');
        break;
      }
      case 'video': {
        const l = globalLessonMap.get(String(rawN)), i = +el.dataset.i, v = l.videos[i];
        S.vsel[l.n] = i; save();
        $('#player').src = vidEmbedUrl(v);
        $('#driveLink').href = vidExternalUrl(v);
        $('#driveLabel').textContent = vidExternalLabel(v);
        $('#vidMeta').textContent = vidMetaText(v);
        $$('.vtabs button').forEach((b, j) => b.classList.toggle('on', j === i));
        break;
      }
      case 'video-done-next': {
        const it = globalItemMap.get(el.dataset.id), next = it.course.items[it.idx + 1];
        setDone(it.lesson.n, true, true);
        if (next) location.hash = `#/learn/${next.id}`;
        break;
      }
      case 'locked': e.preventDefault(); toast('Hoàn thành các bài trước để mở khoá bài này 🔒'); break;
      case 'next-locked': toast(current.name === 'learn' && globalItemMap.get(current.arg)?.type === 'task'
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
        $('#lChapters').innerHTML = chaptersHtml(globalItemMap.get(current.arg));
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
        const tab = el.dataset.tab, ws = el.closest('.ws'), id = ws.dataset.task, st = wsGet(id);
        st.tab = tab;
        $$('.ws-tabs button', ws).forEach(b => b.classList.toggle('on', b.dataset.tab === tab));
        $$('.ws-pane', ws).forEach(p => { p.hidden = p.dataset.pane !== tab; });
        const { t } = globalTaskMap.get(id);
        if (tab === 'browser' && taskKind(t) === 'html') updatePreview($('.code-editor', ws).value);
        break;
      }
      case 'ws-run': wsRun(el.dataset.id); break;
      case 'ps-sample': downloadPsSample(el.dataset.preset); break;
      case 'ps-clear': {
        const id = el.dataset.id, st = wsGet(id);
        st.psdDoc = null; st.results = null; st.error = null;
        paintWorkspace(id);
        break;
      }
      case 'ps-toggle-self': {
        const id = el.dataset.id, st = wsGet(id);
        st.selfMode = !st.selfMode;
        paintWorkspace(id);
        break;
      }
      case 'console-clear': {
        const id = current.arg.slice(2), st = wsGet(id);
        st.logs = []; st.sqlOut = null; st.error = null;
        paintWorkspace(id);
        break;
      }
      case 'reset-code': {
        const id = el.dataset.id, ta = $(`.code-editor[data-task="${id}"]`), { t, m } = globalTaskMap.get(id);
        if (ta && confirm('Khôi phục code ban đầu? Code hiện tại sẽ bị thay thế.')) {
          delete S.code[id]; save();
          ta.value = starterFor(t, m);
          ta.dispatchEvent(new Event('input', { bubbles: true }));
          const st = wsGet(id); st.results = null; st.error = null; st.sqlOut = null; paintWorkspace(id);
        }
        break;
      }
      case 'self-complete': {
        const id = el.dataset.id, { course } = globalTaskMap.get(id);
        if (S.tasks[id]) delete S.tasks[id]; else S.tasks[id] = Date.now();
        save(); paintWorkspace(id); updateLearnParts(); renderSidebarSwitcher();
        if (S.tasks[id]) {
          const next = course.items[course.itemById.get('t-' + id).idx + 1];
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
          const curCourse = S.course;
          S = { ...fresh(), course: curCourse }; save(); render(); toast('Đã xoá dữ liệu');
        }
        break;
      case 'export-notes': exportNotes(); break;
      case 'pomo-open': $('#pomo').classList.toggle('open'); break;
      case 'pomo-start': pomoToggle(); break;
      case 'pomo-reset': pomoSet(P.mode); break;
      case 'pomo-mode': pomoSet(el.dataset.mode); break;
    }
  });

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
      const { t: taskObj } = globalTaskMap.get(id);
      if (taskKind(taskObj) === 'html' && wsGet(id).tab === 'browser') {
        clearTimeout(previewTimer); previewTimer = setTimeout(() => updatePreview(t.value), 500);
      }
    } else if (t.id === 'lSearch') {
      sideFilter.q = t.value;
      $('#lChapters').innerHTML = chaptersHtml(globalItemMap.get(current.arg));
    } else if (t.id === 'notesFilter') {
      const terms = norm(t.value).split(/\s+/).filter(Boolean);
      $$('.note-item').forEach(c => { c.hidden = !terms.every(w => c.dataset.search.includes(w)); });
    }
  });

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
    if (t.classList && t.classList.contains('ps-file-input') && t.files && t.files[0]) {
      handlePsFileUpload(t.dataset.psTask, t.files[0]);
      t.value = '';
      return;
    }
    if (t.id === 'importFile' && t.files[0]) {
      t.files[0].text().then(txt => {
        const data = JSON.parse(txt);
        if (typeof data !== 'object' || !data.done) throw new Error();
        S = { ...fresh(), ...data };
        if (!courseMap.has(S.course)) S.course = COURSES[0].id;
        save(); render(); toast('Khôi phục dữ liệu thành công');
      }).catch(() => toast('File không hợp lệ')).finally(() => { t.value = ''; });
    }
  });

  /* =========================================================
     TÌM KIẾM NHANH (TÌM TRÊN MỌI KHÓA HỌC)
     ========================================================= */
  const modal = $('#searchModal'), sInput = $('#searchInput'), sList = $('#searchResults');
  let sItems = [], sIdx = 0;
  const INDEX = COURSES.flatMap(c => c.items.map(it => ({
    it,
    text: norm(`${c.title} ${c.badge} ${it.no} ${it.title} ${it.module.title} ${it.type === 'video' ? `buoi ${it.lesson.num} ${it.lesson.tags.join(' ')}` : it.type === 'task' ? 'bai tap ' + it.task.brief : 'trac nghiem on tap'}`),
  })));

  function openSearch() { modal.hidden = false; sInput.value = ''; runSearch(); setTimeout(() => sInput.focus(), 10); }
  function closeSearch() { modal.hidden = true; }
  function runSearch() {
    const terms = norm(sInput.value).split(/\s+/).filter(Boolean);
    const C = getCourse();
    sItems = !terms.length
      ? [resumeItem(C), ...COURSES.map(c => resumeItem(c)), ...C.items.filter(isSaved)].filter(Boolean).filter((x, i, a) => a.indexOf(x) === i).slice(0, 8)
      : INDEX.filter(x => terms.every(w => x.text.includes(w) || norm(S.notes[noteKey(x.it)] || '').includes(w)))
          .sort((a, b) => (b.it.course === C) - (a.it.course === C))
          .map(x => x.it).slice(0, 14);
    sIdx = 0;
    sList.innerHTML = sItems.length ? (!terms.length ? '<li class="s-label">Gợi ý học tiếp</li>' : '') + sItems.map((it, i) => `
      <li><a href="#/learn/${it.id}" class="${i === 0 ? 'sel' : ''}" style="--h:${it.module.hue}">
        <span class="s-n ${itemDone(it) ? 'done' : ''}">${itemDone(it) ? icon('check', 13) : icon(typeIcon(it), 15)}</span>
        <span class="s-t"><span class="s-cbadge">${esc(it.course.badge)}</span> ${it.no} · ${esc(it.title)}<small>${esc(typeLabel(it))} · ${esc(it.module.title)}</small></span>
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
    const it = globalItemMap.get(current.arg), list = it.course.items, next = list[it.idx + 1], prev = list[it.idx - 1];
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
    $('#pomoPill').innerHTML = `${icon('timer', 15)} <span class="tabular">${mmss(P.left)}</span>`;
    $('#pomoPill').classList.toggle('running', P.running);
    $('#pomoPill').classList.toggle('is-break', P.mode === 'break');
    $('#pomoPop').innerHTML = `
      <div class="pomo-modes">
        <button class="${P.mode === 'focus' ? 'on' : ''}" data-action="pomo-mode" data-mode="focus">Tập trung · 25′</button>
        <button class="${P.mode === 'break' ? 'on' : ''}" data-action="pomo-mode" data-mode="break">Nghỉ · 5′</button>
      </div>
      <div class="pomo-time tabular">${mmss(P.left)}</div>
      ${bar(Math.round(prog * 100))}
      <div class="pomo-ctrl">
        <button class="btn accent" data-action="pomo-start">${icon(P.running ? 'pause' : 'play', 16)} ${P.running ? 'Tạm dừng' : 'Bắt đầu'}</button>
        <button class="icon-btn" data-action="pomo-reset" title="Đặt lại">${icon('reset')}</button>
      </div>
      <p class="muted small">Thời gian tập trung được cộng vào nhịp học của bạn.</p>`;
  }
  setInterval(pomoTick, 1000);

  /* =========================================================
     THEO DÕI THỜI GIAN HỌC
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

  /* Kéo-thả file .PSD / .PNG / .JPG trực tiếp vào khung Studio */
  document.addEventListener('dragover', e => {
    const dz = e.target.closest && e.target.closest('[data-drop-task]');
    if (!dz) return;
    e.preventDefault();
    dz.classList.add('is-dragover');
  });
  document.addEventListener('dragleave', e => {
    const dz = e.target.closest && e.target.closest('[data-drop-task]');
    if (dz && !dz.contains(e.relatedTarget)) dz.classList.remove('is-dragover');
  });
  document.addEventListener('drop', e => {
    const dz = e.target.closest && e.target.closest('[data-drop-task]');
    if (!dz) return;
    e.preventDefault();
    dz.classList.remove('is-dragover');
    const file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
    if (file) handlePsFileUpload(dz.dataset.dropTask, file);
  });

  /* Phục vụ kiểm thử tự động trong Node nếu cần */
  window.__GRADERS = { runMiniSql, runPhpValidator, runPromptValidator, runPsValidator, parsePsdBuffer, gradePsdSubmission };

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
