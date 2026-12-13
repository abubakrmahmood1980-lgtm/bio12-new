/* =====================================================================
   زیندەزانی 12 نوێ - هەنگاو بەرەو 100 (v2.0)
   Core Application Controller (RTL Sorani, Ch 1–8 ONLY, 100% Offline)
   ===================================================================== */

(function () {
  const B = window.BIO12 || {};
  const STORAGE_KEY = 'bio12_master_state_v1';
  const MISTAKES_KEY = 'bio12_mistakes_v2';
  const REMINDER_KEY = 'bio12_reminder_v2';
  const BRAND_FULL = 'زیندەزانی 12 نوێ - هەنگاو بەرەو 100';

  const state = {
    view: 'dashboard',
    chapterId: 1,
    chapterTab: 'content',

    // 69-Diagram Atlas
    diagramChapter: 'all',
    diagramSearch: '',
    diagramId: null,
    diagramHotspot: 1,
    diagramQuizMode: false,
    diagramMirrored: false,
    diagramQuizScore: { right: 0, total: 0 },
    diagramQuizTarget: null,
    diagramQuizOptions: [],
    diagramQuizAnswered: null,

    // 16-Lab Motion Studio
    motionChapter: 1,
    motionId: 'motion-1',

    // Infographics & Guided Lessons
    infoChapter: 1,
    guidedChapter: 1,
    guidedAnswers: {},

    // Traps & Flashcards
    trapChapter: 'all',
    fcChapter: 'all',
    fcFilter: 'all',
    fcIndex: 0,
    fcFlipped: false,
    fcShowHint: false,

    // Predicted Bank
    predChapter: 'all',
    predAnswers: {},

    // Historical Wizari Bank (2011–2026)
    wbChapter: 'all',
    wbSection: 'all',
    wbYear: 'all',
    wbSearch: '',
    wbVerifiedOnly: false,
    wbPracticeMode: false,
    wbPage: 1,
    wbPageSize: 25,
    wbAnswers: {},

    // Mistakes Review Notebook (bio12_mistakes_v2)
    mistakes: [],
    mistakeChapter: 'all',
    mistakeSource: 'all',
    mistakeStatus: 'pending', // pending | all | mastered
    mistakeRetryAnswers: {},
    mistakeConfirmClear: false,

    // 3-Exam Mock Simulator
    activeMockId: 'mock-2026-x1',
    mockStates: {}, // examId -> { started, submitted, answers, secondsLeft, lastAddedMistakes }
    mockHistory: {}, // examId -> [{ date, marks, correct, total }]
    mockIntervalId: null,

    // Daily Study Reminder
    reminder: { enabled: false, hour: 18, minute: 0 },
    reminderMsg: '',

    // Flashcard Mastery
    mastery: {}
  };

  /* ==================== PERSISTENCE & UTILITIES ==================== */
  function loadProgress() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      if (saved.mastery && typeof saved.mastery === 'object') state.mastery = saved.mastery;
      if (saved.mockHistory && typeof saved.mockHistory === 'object') state.mockHistory = saved.mockHistory;
      if (saved.theme) document.documentElement.setAttribute('data-theme', saved.theme);
    } catch (_) {}

    try {
      const m = JSON.parse(localStorage.getItem(MISTAKES_KEY) || '[]');
      if (Array.isArray(m)) state.mistakes = m;
    } catch (_) {
      state.mistakes = [];
    }

    try {
      const r = JSON.parse(localStorage.getItem(REMINDER_KEY) || 'null');
      if (r && typeof r === 'object') {
        state.reminder = {
          enabled: Boolean(r.enabled),
          hour: Number.isFinite(Number(r.hour)) ? Math.max(0, Math.min(23, Number(r.hour))) : 18,
          minute: Number.isFinite(Number(r.minute)) ? Math.max(0, Math.min(59, Number(r.minute))) : 0
        };
      }
    } catch (_) {}
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        mastery: state.mastery,
        mockHistory: state.mockHistory,
        theme: document.documentElement.getAttribute('data-theme') || 'dark'
      }));
    } catch (_) {}
  }

  function saveMistakes() {
    try {
      localStorage.setItem(MISTAKES_KEY, JSON.stringify(state.mistakes));
    } catch (_) {}
    updateMistakesBadge();
  }

  function saveReminder() {
    try {
      localStorage.setItem(REMINDER_KEY, JSON.stringify(state.reminder));
    } catch (_) {}
    syncReminderDot();
  }

  function esc(str) {
    if (str == null) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function toAsciiDigits(str) {
    return String(str || '')
      .replace(/[٠-٩]/g, d => String(d.charCodeAt(0) - 0x0660))
      .replace(/[۰-۹]/g, d => String(d.charCodeAt(0) - 0x06F0));
  }

  function compareYearsDesc(a, b) {
    const na = toAsciiDigits(a);
    const nb = toAsciiDigits(b);
    const ya = na.match(/20\d{2}/g);
    const yb = nb.match(/20\d{2}/g);
    const maxA = ya ? Math.max.apply(null, ya.map(Number)) : 0;
    const maxB = yb ? Math.max.apply(null, yb.map(Number)) : 0;
    if (maxB !== maxA) return maxB - maxA;
    const rankSitting = (s) => {
      if (/خ\s*2|خ٢|دووەم/.test(s)) return 3;
      if (/خ\s*1|خ١|یەکەم/.test(s)) return 2;
      if (/ب|بەرایی|تەمهیدی/.test(s)) return 1;
      return 0;
    };
    const diffS = rankSitting(nb) - rankSitting(na);
    if (diffS !== 0) return diffS;
    return nb.localeCompare(na);
  }

  function compareSectionsAsc(a, b) {
    const pa = toAsciiDigits(a).split('-').map(Number);
    const pb = toAsciiDigits(b).split('-').map(Number);
    const c0 = (pa[0] || 0) - (pb[0] || 0);
    if (c0 !== 0) return c0;
    return (pa[1] || 0) - (pb[1] || 0);
  }

  function getChaptersArray() {
    const arr = [];
    for (let i = 1; i <= 8; i++) {
      if (B.chapters && B.chapters[i]) arr.push(B.chapters[i]);
    }
    return arr;
  }

  function getDiagrams() {
    return Array.isArray(B.diagrams) ? B.diagrams : [];
  }

  function getMotionLabs() {
    const raw = Array.isArray(B.motionLabs) ? B.motionLabs.slice() : [];
    // Keep chapter order 1..8 cleanly while preserving order within each chapter
    return raw.sort((a, b) => (Number(a.chapter) || 0) - (Number(b.chapter) || 0));
  }

  function getWizariBank() {
    return Array.isArray(B.wizariBank) ? B.wizariBank : [];
  }

  function getMockExams() {
    if (Array.isArray(B.mockExams) && B.mockExams.length) {
      return B.mockExams.map((ex, idx) => Object.assign({
        id: ex.id || `mock-2026-x${idx + 1}`,
        shortLabel: ex.shortLabel || ex.title || `تاقیکردنەوەی ${idx + 1}`,
        durationMinutes: ex.durationMinutes || 210
      }, ex));
    }
    if (B.mockExam && Array.isArray(B.mockExam.questions)) {
      return [Object.assign({
        id: 'mock-2026-x1',
        shortLabel: 'تاقیکردنەوەی ١ — خولی یەکەم',
        durationMinutes: B.mockExam.durationMinutes || 210
      }, B.mockExam)];
    }
    return [];
  }

  function getAllFlashcards() {
    const out = [];
    getChaptersArray().forEach(ch => {
      (ch.flashcards || []).forEach(fc => out.push(Object.assign({ chapter: ch.id, chColor: ch.color, chCode: ch.code }, fc)));
    });
    return out;
  }

  function getAllTraps() {
    const out = [];
    getChaptersArray().forEach(ch => {
      (ch.traps || []).forEach((tr, idx) => out.push(Object.assign({ id: `tr-${ch.id}-${idx}`, chapter: ch.id, chColor: ch.color, chCode: ch.code, chTitle: ch.title }, tr)));
    });
    return out;
  }

  function getAllPredicted() {
    const out = [];
    getChaptersArray().forEach(ch => {
      (ch.predictedQuestions || []).forEach(pq => out.push(Object.assign({ chapter: ch.id, chColor: ch.color, chCode: ch.code }, pq)));
    });
    return out;
  }

  function getPendingMistakesCount() {
    return state.mistakes.filter(m => !m.mastered).length;
  }

  function isBookmarkedMistake(id) {
    return state.mistakes.some(m => m.id === id);
  }

  function recordMistake(entry) {
    if (!entry || !entry.id || !entry.question) return;
    const idx = state.mistakes.findIndex(m => m.id === entry.id);
    const normalized = {
      id: entry.id,
      source: entry.source || 'wizari',
      sourceLabel: entry.sourceLabel || 'بانکی وزاری',
      chapter: Number(entry.chapter) || 1,
      section: entry.section || '',
      year: entry.year || '',
      question: entry.question,
      options: entry.options || { A: '', B: '', C: '', D: '' },
      correct: entry.correct || '',
      userWrong: entry.userWrong || '',
      explanation: entry.explanation || '',
      tableHtml: entry.tableHtml || '',
      inlineSvg: entry.inlineSvg || '',
      addedAt: Date.now(),
      mastered: false
    };
    if (idx >= 0) {
      state.mistakes.splice(idx, 1);
    }
    state.mistakes.unshift(normalized);
    saveMistakes();
  }

  function toggleBookmarkMistake(entry) {
    const idx = state.mistakes.findIndex(m => m.id === entry.id);
    if (idx >= 0) {
      state.mistakes.splice(idx, 1);
      saveMistakes();
      return false;
    }
    recordMistake(entry);
    return true;
  }

  function updateMasteryPill() {
    const all = getAllFlashcards();
    const mastered = all.filter(c => state.mastery[c.id] === 'mastered').length;
    const pct = all.length ? Math.round((mastered / all.length) * 100) : 0;
    const el = document.getElementById('masteryPctText');
    if (el) el.textContent = `${pct}٪`;
  }

  function updateMistakesBadge() {
    const b = document.getElementById('badgeMistakes');
    if (b) b.textContent = String(getPendingMistakesCount());
  }

  function syncReminderDot() {
    const dot = document.getElementById('reminderDot');
    if (dot) dot.classList.toggle('hidden', !state.reminder.enabled);
  }

  /* ==================== SIDEBAR, MOBILE NAV & BACK HOOK ==================== */
  function initSidebar() {
    const chList = document.getElementById('chapterNavList');
    const chs = getChaptersArray();
    if (chList) {
      chList.innerHTML = chs.map(ch => `
        <button class="nav-item" data-view="chapter" data-ch="${ch.id}">
          <span class="chapter-dot" style="background:${ch.color}"></span>
          <span class="nav-label">${esc(ch.code)}: ${esc(ch.title)}</span>
          <span class="nav-badge">${esc(ch.examWeight ? ch.examWeight.postCut : '')}پ</span>
        </button>
      `).join('');
    }

    const bTraps = document.getElementById('badgeTraps');
    const bDiags = document.getElementById('badgeDiagrams');
    const bMotion = document.getElementById('badgeMotion');
    const bCards = document.getElementById('badgeCards');
    const bPred = document.getElementById('badgePredicted');
    const bWiz = document.getElementById('badgeWizari');
    const bMock = document.getElementById('badgeMock');

    if (bTraps) bTraps.textContent = getAllTraps().length;
    if (bDiags) bDiags.textContent = getDiagrams().length;
    if (bMotion) bMotion.textContent = getMotionLabs().length;
    if (bCards) bCards.textContent = getAllFlashcards().length;
    if (bPred) bPred.textContent = getAllPredicted().length;
    if (bWiz) bWiz.textContent = getWizariBank().length || '—';
    const mocks = getMockExams();
    if (bMock) bMock.textContent = mocks.length ? `${mocks.length}×٥٠` : '٥٠ پ';
    updateMistakesBadge();

    document.querySelectorAll('.sidebar .nav-item').forEach(btn => {
      btn.addEventListener('click', () => {
        const v = btn.dataset.view;
        const ch = btn.dataset.ch ? Number(btn.dataset.ch) : null;
        if (v === 'chapter' && ch) {
          state.chapterId = ch;
          state.chapterTab = 'content';
        }
        navigateTo(v);
        closeMobileMenu();
      });
    });
  }

  window.closeMobileMenu = function () {
    const sb = document.getElementById('sidebar');
    const bd = document.getElementById('sidebarBackdrop');
    if (sb) sb.classList.remove('open');
    if (bd) bd.classList.add('hidden');
  };

  window.toggleMobileMenu = function () {
    const sb = document.getElementById('sidebar');
    const bd = document.getElementById('sidebarBackdrop');
    if (!sb) return;
    const opening = !sb.classList.contains('open');
    sb.classList.toggle('open', opening);
    if (bd) bd.classList.toggle('hidden', !opening);
  };

  // Android native hardware Back button hook
  window.bio12HandleBack = function () {
    const rem = document.getElementById('reminderModal');
    if (rem && !rem.classList.contains('hidden')) { closeReminderModal(); return 'HANDLED'; }
    const modal = document.getElementById('diagramModal');
    if (modal && !modal.classList.contains('hidden')) { closeModal(); return 'HANDLED'; }
    const sb = document.getElementById('sidebar');
    if (sb && sb.classList.contains('open')) { closeMobileMenu(); return 'HANDLED'; }
    const drop = document.getElementById('searchDropdown');
    if (drop && !drop.classList.contains('hidden')) { drop.classList.add('hidden'); return 'HANDLED'; }
    if (state.view !== 'dashboard') { navigateTo('dashboard'); return 'HANDLED'; }
    return 'EXIT';
  };

  function syncSidebarActive() {
    document.querySelectorAll('.sidebar .nav-item').forEach(btn => {
      const v = btn.dataset.view;
      const ch = btn.dataset.ch ? Number(btn.dataset.ch) : null;
      const isAct = (v === state.view) && (v !== 'chapter' || ch === state.chapterId);
      btn.classList.toggle('active', isAct);
    });
    document.querySelectorAll('#mobileBottomBar .bottom-nav-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.bview === state.view);
    });
  }

  window.navigateTo = function (view, opts) {
    if (typeof B.cleanupMotion === 'function') B.cleanupMotion();
    state.view = view;
    if (opts) {
      if (opts.chapterId) state.chapterId = opts.chapterId;
      if (opts.chapterTab) state.chapterTab = opts.chapterTab;
      if (opts.diagramId !== undefined) state.diagramId = opts.diagramId;
      if (opts.diagramChapter !== undefined) state.diagramChapter = opts.diagramChapter;
      if (opts.motionId) {
        state.motionId = opts.motionId;
        const foundLab = getMotionLabs().find(l => l.id === opts.motionId);
        if (foundLab) state.motionChapter = foundLab.chapter;
      }
      if (opts.motionChapter !== undefined) {
        state.motionChapter = opts.motionChapter;
        if (!opts.motionId && opts.motionChapter !== 'all') {
          const first = getMotionLabs().find(l => l.chapter === Number(opts.motionChapter));
          if (first) state.motionId = first.id;
        }
      }
      if (opts.infoChapter) state.infoChapter = opts.infoChapter;
      if (opts.guidedChapter) state.guidedChapter = opts.guidedChapter;
      if (opts.fcChapter !== undefined) { state.fcChapter = opts.fcChapter; state.fcIndex = 0; state.fcFlipped = false; }
      if (opts.predChapter !== undefined) state.predChapter = opts.predChapter;
      if (opts.wbChapter !== undefined) { state.wbChapter = opts.wbChapter; state.wbSection = 'all'; state.wbPage = 1; }
      if (opts.wbSearch !== undefined) { state.wbSearch = opts.wbSearch; state.wbPage = 1; }
      if (opts.mockId) state.activeMockId = opts.mockId;
    }
    syncSidebarActive();
    renderMain();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  function renderMain() {
    const main = document.getElementById('mainContent');
    if (!main) return;
    switch (state.view) {
      case 'dashboard': renderDashboard(main); break;
      case 'analytics': renderAnalytics(main); break;
      case 'traps': renderTraps(main); break;
      case 'study-methods': renderStudyMethods(main); break;
      case 'diagrams': renderDiagrams(main); break;
      case 'guided': renderGuidedLessons(main); break;
      case 'motion': renderMotionStudio(main); break;
      case 'infographics': renderInfographics(main); break;
      case 'flashcards': renderFlashcards(main); break;
      case 'wizari-bank': renderWizariBank(main); break;
      case 'mistakes': renderMistakes(main); break;
      case 'predicted': renderPredicted(main); break;
      case 'mock-exam': renderMockExam(main); break;
      case 'chapter': renderChapter(main); break;
      default: renderDashboard(main);
    }
  }

  /* ==================== 1. DASHBOARD ==================== */
  function renderDashboard(main) {
    const chs = getChaptersArray();
    const totalSections = chs.reduce((s, c) => s + (c.sections ? c.sections.length : 0), 0);
    const totalTraps = getAllTraps().length;
    const totalCards = getAllFlashcards().length;
    const totalPred = getAllPredicted().length;
    const totalDiags = getDiagrams().length;
    const totalLabs = getMotionLabs().length;
    const wizariCount = getWizariBank().length;
    const mockExams = getMockExams();
    const totalMockQs = mockExams.reduce((s, ex) => s + (ex.questions ? ex.questions.length : 0), 0);
    const pendingMistakes = getPendingMistakesCount();

    main.innerHTML = `
      <div class="hero-banner">
        <div class="hero-eyebrow">✨ وەشانی ٢.٠ • ١٠٠٪ ئۆفلاین • تەنها بەندەکانی ١ تا ٨</div>
        <h2 class="hero-title">${BRAND_FULL} 🧬</h2>
        <p class="hero-sub">
          پلاتفۆرمی گشتگیری زیندەزانی پۆلی ١٢ی زانستی (<strong>بەندی ٩ و ١٠ بە تەواوی تەرکن</strong>):
          <strong>${wizariCount.toLocaleString()} پرسیاری بانکی وزاری (٢٠١١–٢٠٢٦)</strong>،
          <strong>${totalDiags} وێنەی دووبارەکێشراوی HD SVG</strong>،
          <strong>${totalLabs} تاقیگەی مۆشنگرافی زیندوو</strong>،
          <strong>${mockExams.length} تاقیکردنەوەی پێشبینیکراوی ٢٠٢٦–٢٠٢٧ (${totalMockQs} پرسیار)</strong>،
          <strong>${totalCards} فلاش کارتی لایتنەر</strong> و <strong>دەفتەری زیرەکی هەڵەکانم</strong>.
        </p>
        <div class="hero-actions">
          <button class="btn btn-primary" onclick="navigateTo('wizari-bank')">📜 بانکی وزاری ٢٠١١–٢٠٢٦ (${wizariCount})</button>
          <button class="btn btn-warn" onclick="navigateTo('mock-exam')">📝 ${mockExams.length} تاقیکردنەوەی وزاری (${totalMockQs} پ)</button>
          <button class="btn btn-purple" onclick="navigateTo('diagrams')">🎨 ئەتڵەسی ${totalDiags} وێنەی HD</button>
          <button class="btn" onclick="navigateTo('motion')">🎬 ${totalLabs} مۆشنگرافی زیندوو</button>
          <button class="btn" onclick="navigateTo('mistakes')">📕 دەفتەری هەڵەکانم (${pendingMistakes})</button>
          <button class="btn" onclick="navigateTo('guided')">🎓 تەختەی شەرحی ئاسان</button>
        </div>
      </div>

      <div class="kpi-grid">
        <div class="kpi-card clickable" onclick="navigateTo('diagrams')">
          <span class="kpi-label">ئەتڵەسی وێنە HDـەکان</span>
          <span class="kpi-value" style="color:var(--accent-2)">${totalDiags} وێنە</span>
          <span class="kpi-sub">بە مۆدی تاقیکردنەوە و ئاوێنەیی</span>
        </div>
        <div class="kpi-card clickable" onclick="navigateTo('motion')">
          <span class="kpi-label">ستۆدیۆی مۆشنگرافی</span>
          <span class="kpi-value" style="color:var(--accent)">${totalLabs} تاقیگە</span>
          <span class="kpi-sub">٢ سیمولەیشنی زیندوو بۆ هەر بەندێک</span>
        </div>
        <div class="kpi-card clickable" onclick="navigateTo('wizari-bank')">
          <span class="kpi-label">بانکی وزاری ٢٠١١–٢٠٢٦</span>
          <span class="kpi-value" style="color:var(--accent-3)">${wizariCount} پرسیار</span>
          <span class="kpi-sub">فلتەری بەند، کەرت، ساڵ و گەڕان</span>
        </div>
        <div class="kpi-card clickable" onclick="navigateTo('mock-exam')">
          <span class="kpi-label">تاقیکردنەوەی پێشبینیکراو</span>
          <span class="kpi-value" style="color:var(--warn)">${mockExams.length}×٥٠ (${totalMockQs}پ)</span>
          <span class="kpi-sub">خولی ١، خولی ٢ و بەرایی + ${totalPred} بەندی</span>
        </div>
        <div class="kpi-card clickable" onclick="navigateTo('mistakes')">
          <span class="kpi-label">دەفتەری هەڵەکانم</span>
          <span class="kpi-value" style="color:var(--danger)">${pendingMistakes} هەڵە</span>
          <span class="kpi-sub">تۆمارکردنی خۆکار و دووبارە تاقیکردنەوە</span>
        </div>
        <div class="kpi-card clickable" onclick="navigateTo('flashcards')">
          <span class="kpi-label">بەند، تەڵە و فلاش کارت</span>
          <span class="kpi-value" style="color:var(--text)">٨ بەند / ${totalSections} کەرت</span>
          <span class="kpi-sub">${totalTraps} تەڵە • ${totalCards} فلاش کارت</span>
        </div>
      </div>

      <div class="feature-highlight-grid">
        <div class="feature-card" style="border-right:4px solid #8b5cf6" onclick="navigateTo('wizari-bank')">
          <div class="feature-card-head">
            <h4>📜 بانکی وزاری ٢٠١١–٢٠٢٦</h4>
            <span class="nav-badge live-badge">${wizariCount} پ</span>
          </div>
          <p>گەڕانی خێرا بەپێی بەند و کەرت و ساڵ و خول، وەڵامدانەوەی ڕاستەوخۆ و مۆدی ڕاهێنان، بە ناردنی خۆکاری هەڵەکان بۆ دەفتەری هەڵەکانم.</p>
        </div>
        <div class="feature-card" style="border-right:4px solid #ef4444" onclick="navigateTo('mistakes')">
          <div class="feature-card-head">
            <h4>📕 دەفتەری هەڵەکانم</h4>
            <span class="nav-badge danger-badge">${pendingMistakes} پێداچوونەوە</span>
          </div>
          <p>هەموو هەڵەکانت لە بانکی وزاری، پرسیارە پێشبینیکراوەکان و هەر ٣ تاقیکردنەوە وزارییەکە خۆکارانە کۆدەکاتەوە تا بەتەواوی فێریان ببیت.</p>
        </div>
        <div class="feature-card" style="border-right:4px solid #f59e0b" onclick="openReminderModal()">
          <div class="feature-card-head">
            <h4>🔔 بیرخەرەوەی خوێندنی ڕۆژانە</h4>
            <span class="nav-badge ${state.reminder.enabled ? 'live-badge' : ''}">${state.reminder.enabled ? formatHHMM(state.reminder.hour, state.reminder.minute) : 'ناچالاک'}</span>
          </div>
          <p>کاتژمێری ڕۆژانەی خوێندنت دیاری بکە بۆ پاراستنی بەردەوامی تا گەیشتن بە نمرەی ١٠٠ (١٠٠٪ ئۆفلاین).</p>
        </div>
      </div>

      <div class="card">
        <h3 class="card-title">🔥 گرنگترین گۆڕانکاریی وزاری دوای تەرککردنی بەندی ٩ و ١٠</h3>
        <div class="grid-3">
          <div class="concept-card" style="margin:0;border-right:4px solid #3b82f6">
            <h4>١. بەندی ٨ بووە #١ قورسترین بەند!</h4>
            <p style="margin:0;font-size:.86rem">قورسایی بەندی ٨ (DNA/RNA و پڕۆتین) بەڕێژەی <strong>+30.5%</strong> بەرزبووەوە بۆ تێکڕای <strong>7.83 پرسیار (14–18 نمرە)</strong> لە هەر خولێکدا!</p>
          </div>
          <div class="concept-card" style="margin:0;border-right:4px solid #22c55e">
            <h4>٢. تەقینەوەی بەندی ٧ (+140%!)</h4>
            <p style="margin:0;font-size:.86rem">بەندی ٧ (بۆماوەزانی مەندل) لە تێکڕای 2.5 پرسیارەوە بازیدا بۆ <strong>6–8 پرسیار (12–16 نمرە)</strong>؛ تەنها بەندەکانی ٧ و ٨ نزیکەی <strong>٣٠ نمرەن</strong>!</p>
          </div>
          <div class="concept-card" style="margin:0;border-right:4px solid #f59e0b">
            <h4>٣. تەڵەی تێکەڵ (26.3%) و وێنە (15%)</h4>
            <p style="margin:0;font-size:.86rem">لە ٢٠٢٣–٢٠٢٦، هەر ئەسیلەیەک تێکڕای <strong>7.5 پرسیاری وێنە/خشتە</strong> و <strong>13–17 پرسیاری (A+B / هەموویان هەڵەن)</strong>ـی تێدایە!</p>
          </div>
        </div>
      </div>

      <h3 style="margin:22px 0 12px;font-size:1.22rem;font-weight:900">📚 هەموو ٨ بەندەکەی کتێب و مەلزەمە (کلیک بکە بۆ خوێندنەوەی تەواو)</h3>
      <div class="grid-4">
        ${chs.map(ch => {
          const chDiagsCount = getDiagrams().filter(d => d.chapter === ch.id).length;
          const chWizCount = getWizariBank().filter(w => w.chapter === ch.id).length;
          return `
            <div class="chapter-card" onclick="navigateTo('chapter',{chapterId:${ch.id},chapterTab:'content'})">
              <div class="chapter-card-bar" style="background:${ch.color}"></div>
              <div class="chapter-card-top">
                <span class="chapter-card-icon">${ch.icon || '📘'}</span>
                <span class="chapter-card-badge" style="color:${ch.color}">${esc(ch.examWeight ? ch.examWeight.marks : '')}</span>
              </div>
              <h3>${esc(ch.code)}: ${esc(ch.title)}</h3>
              <p>${esc(ch.summary || '')}</p>
              <div class="chapter-card-meta">
                <span>📑 ${(ch.sections || []).length} کەرت</span>
                <span>🎨 ${chDiagsCount} وێنە</span>
                <span>📜 ${chWizCount} وزاری</span>
                <span>⚡ ${(ch.traps || []).length} تەڵە</span>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  /* ==================== 2. ANALYTICS ==================== */
  function renderAnalytics(main) {
    const an = B.analytics;
    if (!an) { main.innerHTML = '<div class="card">داتای شیکاری بەردەست نییە.</div>'; return; }

    main.innerHTML = `
      <div class="page-header">
        <div>
          <h2>📊 شیکاری فۆرێنسیکی پرسیارە وزارییەکان (٢٠١١–٢٠٢٦)</h2>
          <p>${esc(an.corpusSummary.cutNote)}</p>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button class="btn btn-purple" onclick="navigateTo('wizari-bank')">📜 بانکی وزاری</button>
          <button class="btn btn-primary" onclick="navigateTo('mock-exam')">📝 ٣ تاقیکردنەوەی ٢٠٢٦–٢٠٢٧</button>
        </div>
      </div>

      <div class="card">
        <h3 class="card-title">📈 دابەشبوونی قورسایی بەندەکان (پێش تەرک vs دوای تەرکی بەندی ٩ و ١٠)</h3>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>بەند</th>
                <th>کۆی ٢٠١١–٢٠٢٤</th>
                <th>تێکڕای پێش تەرک</th>
                <th>تێکڕای دوای تەرک (٢٠٢٣–٢٠٢٦)</th>
                <th>گۆڕانکاری (%)</th>
                <th>نمرەی وزاری</th>
                <th>پێشبینی ٢٠٢٦–٢٠٢٧</th>
              </tr>
            </thead>
            <tbody>
              ${(an.chapterWeights || []).map(w => `
                <tr>
                  <td><strong style="color:${w.color}">بەندی ${w.ch}: ${esc(w.title)}</strong></td>
                  <td>${w.historical2011_2024} پرسیار</td>
                  <td>${w.preCut} پرسیار</td>
                  <td><strong>${w.postCut} پرسیار</strong> (${esc(w.range)})</td>
                  <td style="font-weight:800;color:${String(w.shiftPct).startsWith('+') ? '#34d399' : '#f87171'}">${esc(w.shiftPct)}</td>
                  <td><strong>${esc(w.marks)}</strong></td>
                  <td><span class="num-chip">${w.target2627} پرسیار (${w.target2627 * 2} نمرە)</span></td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>

      <div class="grid-2">
        <div class="card">
          <h3 class="card-title">🧩 شێواز و قاڵبەکانی پرسیاری وزاری (٣٠٠ پرسیاری ٢٠٢٣–٢٠٢٦)</h3>
          ${(an.archetypes || []).map(a => `
            <div style="margin-bottom:14px">
              <div style="display:flex;justify-content:space-between;font-size:.86rem;font-weight:800;margin-bottom:4px">
                <span>${esc(a.name)}</span>
                <span style="color:var(--accent-2)">${esc(a.primaryShare)} (گشتی: ${esc(a.totalShare)})</span>
              </div>
              <div class="bar-track"><div class="bar-fill" style="width:${Math.min(100, parseFloat(a.totalShare) * 2.4)}%;background:linear-gradient(90deg,var(--accent),var(--accent-2))"></div></div>
              <div style="font-size:.78rem;color:var(--text-muted);margin-top:4px"><strong>نیشانەکان:</strong> ${esc(a.signatures)} • <strong>ستراتیژی:</strong> ${esc(a.strategy)}</div>
            </div>
          `).join('')}
        </div>

        <div class="card">
          <h3 class="card-title">🎭 ٥ تەکنیکە فێڵبازەکەی وەزارەت لە پرسیاری وێنەدا</h3>
          ${(an.visualTricks || []).map((v, i) => `
            <div class="concept-card">
              <h4>${i + 1}. ${esc(v.title)}</h4>
              <p style="font-size:.84rem;margin-bottom:6px"><strong>نموونەی ڕاستەقینە:</strong> ${esc(v.example)}</p>
              <div style="font-size:.83rem;color:#34d399"><strong>🛡️ چۆنیەتی خۆپاراستن:</strong> ${esc(v.defense)}</div>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="card">
        <h3 class="card-title">🔗 ئەندامە هاوبەشەکانی نێوان کۆئەندامە جیاوازەکان (تەڵەی پەیوەستکردنی بەندەکان!)</h3>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>ئەندام</th><th>سەر بە کام کۆئەندامانەیە؟</th><th>بەندەکان</th><th>تێبینی وزاری</th></tr></thead>
            <tbody>
              ${(an.crossSystemOrgans || []).map(o => `
                <tr>
                  <td><strong>${esc(o.organ)}</strong></td>
                  <td>${esc(o.systems)}</td>
                  <td><span class="mcq-tag">${esc(o.chapters)}</span></td>
                  <td>${esc(o.note)}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  /* ==================== 3. TRAPS VAULT ==================== */
  function renderTraps(main) {
    const chs = getChaptersArray();
    const all = getAllTraps();
    const list = state.trapChapter === 'all' ? all : all.filter(t => t.chapter === Number(state.trapChapter));

    main.innerHTML = `
      <div class="page-header">
        <div>
          <h2>⚡ خەزێنەی تەڵە و فێڵە وزارییەکان (${list.length} تەڵە)</h2>
          <p>هەموو ئەو خاڵە هەستیارانەی کە قوتابیانی زیرەک نمرەیان تێدا لەدەست دەدەن — ڕاستەوخۆ لە پرسیارە وزارییەکانی ٢٠١١ تا ٢٠٢٦.</p>
        </div>
      </div>

      <div class="tabs-bar">
        <button class="pill ${state.trapChapter === 'all' ? 'active' : ''}" onclick="setTrapChapter('all')">هەموو بەندەکان (${all.length})</button>
        ${chs.map(c => `<button class="pill ${Number(state.trapChapter) === c.id ? 'active' : ''}" onclick="setTrapChapter(${c.id})">${c.icon} ${esc(c.code)} (${(c.traps || []).length})</button>`).join('')}
      </div>

      <div>
        ${list.map((t, idx) => `
          <div class="trap-card">
            <div class="trap-head">
              <div class="trap-title">${idx + 1}. <span style="color:${t.chColor}">[${esc(t.chCode)}]</span> ${esc(t.title)}</div>
              <div style="display:flex;gap:6px;flex-wrap:wrap">
                ${t.tag ? `<span class="mcq-tag">${esc(t.tag)}</span>` : ''}
                ${t.years ? `<span class="trap-years">📅 ${esc(t.years)}</span>` : ''}
              </div>
            </div>
            <div class="trap-compare">
              <div class="trap-wrong"><strong>❌ تێگەیشتنی هەڵە / تەڵە:</strong><br/>${esc(t.wrongBelief)}</div>
              <div class="trap-right"><strong>✅ ڕاستیی کتێب و وزاری:</strong><br/>${esc(t.truth)}</div>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }
  window.setTrapChapter = function (ch) { state.trapChapter = ch; renderMain(); };

  /* ==================== 4. STUDY METHODS ==================== */
  function renderStudyMethods(main) {
    const an = B.analytics || {};
    const chs = getChaptersArray();
    main.innerHTML = `
      <div class="page-header">
        <div>
          <h2>🧠 باشترین ڕێگە و تەکنیکە زیرەکەکان بۆ تێگەیشتن و نمرەی ١٠٠</h2>
          <p>ڕێنمایی زانستی و کرداری تایبەت بە زیندەزانی پۆلی ١٢ (تەنها بەندەکانی ١–٨): چۆن بخوێنیت، چۆن لەبیرت نەچێتەوە، و چۆن لە هۆڵی تاقیکردنەوە تەڵەکان بشکێنیت.</p>
        </div>
        <button class="btn btn-primary" onclick="openReminderModal()">🔔 ڕێکخستنی بیرخەرەوەی ڕۆژانە</button>
      </div>

      <div class="grid-2">
        ${(an.studyMethods || []).map(m => `
          <div class="card">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px">
              <h3 class="card-title" style="margin:0">${esc(m.title)}</h3>
              <span class="num-chip">${esc(m.badge)}</span>
            </div>
            <p style="font-size:.86rem;color:var(--text-muted);margin-bottom:10px">${esc(m.whyItWorks)}</p>
            <ul class="concept-points">${(m.steps || []).map(s => `<li>${esc(s)}</li>`).join('')}</ul>
          </div>
        `).join('')}
      </div>

      <div class="grid-2">
        <div class="card">
          <h3 class="card-title">📅 پلانی ٣٠ ڕۆژەی نمرەی ١٠٠ (ڕێکخراو بەپێی قورسایی وزاری)</h3>
          ${(an.studyPlans && an.studyPlans.days30 ? an.studyPlans.days30 : []).map(w => `
            <div class="concept-card"><h4>${esc(w.phase)}</h4><p style="margin:0;font-size:.86rem">${esc(w.focus)}</p></div>
          `).join('')}
        </div>
        <div class="card">
          <h3 class="card-title">⚡ پلانی ٧ ڕۆژی کۆتایی + پرۆتۆکۆلی هۆڵی تاقیکردنەوە</h3>
          ${(an.studyPlans && an.studyPlans.days7 ? an.studyPlans.days7 : []).map(d => `
            <div style="padding:7px 10px;border-bottom:1px solid var(--border);font-size:.85rem"><strong>${esc(d.day)}:</strong> ${esc(d.task)}</div>
          `).join('')}
          <div class="reading-box" style="margin-top:14px">
            <span class="reading-box-tag">🎯 یاسای زێڕینی هۆڵی تاقیکردنەوە (٣.٥ کاتژمێر)</span>
            <ul class="concept-points" style="margin-top:6px">
              ${(an.studyPlans && an.studyPlans.examDayProtocol ? an.studyPlans.examDayProtocol : []).map(p => `<li>${esc(p)}</li>`).join('')}
            </ul>
          </div>
        </div>
      </div>

      <div class="card">
        <h3 class="card-title">🔑 کلیلە بیرەوەرییەکان (Mnemonics) بۆ هەموو ٨ بەندەکە</h3>
        <div class="grid-2">
          ${chs.map(ch => (ch.mnemonics || []).map(mn => `
            <div class="concept-card" style="border-right:4px solid ${ch.color}">
              <h4 style="color:${ch.color}">${ch.icon} ${esc(ch.code)} — ${esc(mn.title)}</h4>
              <div style="font-weight:900;font-size:.95rem;margin-bottom:6px;color:var(--text)">💡 ${esc(mn.hook)}</div>
              <p style="margin:0;font-size:.84rem;color:var(--text-muted)">${esc(mn.explanation)}</p>
            </div>
          `).join('')).join('')}
        </div>
      </div>
    `;
  }

  /* ==================== 5. 69-DIAGRAM HD ATLAS ==================== */
  function getFilteredDiagrams() {
    const all = getDiagrams();
    let list = state.diagramChapter === 'all' ? all : all.filter(d => d.chapter === Number(state.diagramChapter));
    const q = (state.diagramSearch || '').trim().toLowerCase();
    if (q) {
      list = list.filter(d => {
        const hay = `${d.title || ''} ${d.subtitle || ''} ${d.figRef || ''} ${(d.hotspots || []).map(h => `${h.labelKu || ''} ${h.labelEn || ''}`).join(' ')}`.toLowerCase();
        return hay.includes(q);
      });
    }
    return list;
  }

  function renderDiagrams(main) {
    const all = getDiagrams();
    const chs = getChaptersArray();
    const filtered = getFilteredDiagrams();

    main.innerHTML = `
      <div class="page-header">
        <div>
          <h2>🎨 ئەتڵەسی وێنە HDـەکان (${all.length} وێنەی کارلێککار)</h2>
          <p>تەواوی وێنە، گراف و میکڕۆگرافەکانی بەندەکانی ١ تا ٨ بە کوالیتی HD SVG — کلیک لە هەر ژمارەیەک بکە، یان «تاقیکردنەوەی نیشانەکان» و «ئاوێنەیی» تاقی بکەرەوە!</p>
        </div>
      </div>

      <div class="tabs-bar">
        <button class="pill ${state.diagramChapter === 'all' ? 'active' : ''}" onclick="setDiagChapter('all')">هەمووان (${all.length})</button>
        ${chs.map(c => {
          const cnt = all.filter(d => d.chapter === c.id).length;
          return `<button class="pill ${Number(state.diagramChapter) === c.id ? 'active' : ''}" onclick="setDiagChapter(${c.id})">${c.icon} ${esc(c.code)} (${cnt})</button>`;
        }).join('')}
      </div>

      <div class="diagram-picker-bar">
        <div class="diagram-picker-top">
          <div style="font-size:.84rem;font-weight:800;color:var(--text-muted)">
            هەڵبژاردنی وێنە (<span id="diagFilteredCount">${filtered.length}</span> وێنە)
          </div>
          <div style="display:flex;gap:8px;align-items:center;flex:1;max-width:340px">
            <input type="text" id="diagSearchInput" class="filter-input" style="height:34px;font-size:.82rem" placeholder="🔍 گەڕان لە ناوی وێنە یان پێکهاتە..." value="${esc(state.diagramSearch)}" />
          </div>
        </div>
        <div id="diagPickerList" class="diagram-picker-grid"></div>
      </div>

      <div id="diagStageContainer"></div>
    `;

    const sInput = document.getElementById('diagSearchInput');
    if (sInput) {
      sInput.addEventListener('input', (e) => {
        state.diagramSearch = e.target.value;
        renderDiagramsDynamic();
      });
    }
    renderDiagramsDynamic();
  }

  function renderDiagramsDynamic() {
    const all = getDiagrams();
    const filtered = getFilteredDiagrams();
    const cntEl = document.getElementById('diagFilteredCount');
    if (cntEl) cntEl.textContent = filtered.length;

    const pickerEl = document.getElementById('diagPickerList');
    const stageEl = document.getElementById('diagStageContainer');
    if (!pickerEl || !stageEl) return;

    if (!filtered.length) {
      pickerEl.innerHTML = '<div style="font-size:.84rem;color:var(--text-muted);padding:6px">هیچ وێنەیەک بەم گەڕانە نەدۆزرایەوە.</div>';
      stageEl.innerHTML = '<div class="card" style="text-align:center">تکایە وشەی گەڕان بگۆڕە یان بەندێکی تر هەڵبژێرە.</div>';
      return;
    }

    const cur = filtered.find(d => d.id === state.diagramId) || filtered[0] || all[0];
    state.diagramId = cur.id;

    pickerEl.innerHTML = filtered.map(d => `
      <button class="btn btn-sm ${d.id === cur.id ? 'active-tab' : ''}" onclick="selectDiagram('${d.id}')">
        <span class="mcq-tag" style="padding:1px 6px">${esc(d.figRef)}</span> ${esc(d.title)}
      </button>
    `).join('');

    const hsList = cur.hotspots || [];
    const activeHs = hsList.find(h => h.num === state.diagramHotspot) || hsList[0];

    if (state.diagramQuizMode && (!state.diagramQuizTarget || !hsList.some(h => h.num === state.diagramQuizTarget.num))) {
      startDiagQuizRound(cur);
    }

    const pinsSvg = hsList.map(h => {
      const isAct = !state.diagramQuizMode && activeHs && h.num === activeHs.num;
      const isQTarget = state.diagramQuizMode && state.diagramQuizTarget && h.num === state.diagramQuizTarget.num;
      const cls = isQTarget
        ? (state.diagramQuizAnswered == null ? 'quiz-target active' : (state.diagramQuizAnswered === state.diagramQuizTarget.num ? 'quiz-correct' : 'quiz-wrong'))
        : (isAct ? 'active' : '');
      const pinColor = isQTarget ? '#f59e0b' : (isAct ? '#10b981' : '#06b6d4');
      const disp = state.diagramQuizMode ? (isQTarget ? '؟' : h.num) : h.num;
      const drawX = state.diagramMirrored ? (800 - h.x) : h.x;
      return `
        <g class="hotspot-pin ${cls}" transform="translate(${drawX},${h.y})" onclick="selectHotspot(${h.num})">
          <circle class="pin-ring" cx="0" cy="0" r="15" fill="none" stroke="${pinColor}" stroke-width="2" opacity="${isAct || isQTarget ? '0.9' : '0'}"/>
          <circle class="pin-bg" cx="0" cy="0" r="${isQTarget ? '16' : '13'}" fill="${pinColor}" stroke="#0b1120" stroke-width="2.5"/>
          <text x="0" y="4.5" text-anchor="middle" fill="#04131a" font-size="${isQTarget ? '15' : '12'}" font-weight="900">${disp}</text>
        </g>
      `;
    }).join('');

    stageEl.innerHTML = `
      <div class="diagram-workspace">
        <div class="diagram-stage-card">
          <div class="diagram-toolbar">
            <div>
              <strong style="font-size:1rem">${esc(cur.title)}</strong>
              <span class="mcq-tag" style="margin-right:6px">${esc(cur.figRef)}</span>
              <span class="num-chip" style="margin-right:4px">${esc(cur.priority || 'P0')} • ${esc(cur.testedIn || 'گرنگ')}</span>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:6px">
              <button class="btn btn-sm ${!state.diagramQuizMode ? 'btn-primary' : ''}" onclick="toggleDiagQuiz(false)">🔍 فێربوون</button>
              <button class="btn btn-sm ${state.diagramQuizMode ? 'btn-warn' : ''}" onclick="toggleDiagQuiz(true)">🎯 تاقیکردنەوە</button>
              <button class="btn btn-sm ${state.diagramMirrored ? 'btn-purple' : ''}" onclick="toggleDiagMirror()" title="ڕاهێنان دژی فێڵی ئاوێنەیی وزاری">🪞 ئاوێنەیی ${state.diagramMirrored ? '(چالاک)' : ''}</button>
              <button class="btn btn-sm" onclick="openDiagModal()">⛶ گەورەکردن</button>
            </div>
          </div>

          <div class="svg-canvas-wrap ${state.diagramMirrored ? 'mirrored' : ''} ${state.diagramQuizMode ? 'quiz-mode' : ''}">
            <svg class="diagram-svg" viewBox="${cur.viewBox || '0 0 800 520'}" xmlns="http://www.w3.org/2000/svg">
              <g class="art-layer" ${state.diagramMirrored ? 'transform="translate(800,0) scale(-1,1)"' : ''}>${cur.svgContent}</g>
              <g class="pins-layer">${pinsSvg}</g>
            </svg>
          </div>

          <div class="reading-box" style="margin-top:12px;margin-bottom:0">
            <span class="reading-box-tag">⚡ تێبینی و تەڵەی وزاریی ئەم وێنەیە</span>
            <div style="font-size:.88rem">${esc(cur.examTip || '')}</div>
          </div>
        </div>

        <div class="diagram-info-panel">
          ${state.diagramQuizMode ? renderDiagQuizPanel(cur) : renderDiagExplorePanel(cur, activeHs)}
        </div>
      </div>
    `;
  }

  function renderDiagExplorePanel(cur, activeHs) {
    return `
      <h3 class="card-title">📌 وردەکاریی نیشانەی هەڵبژێردراو</h3>
      ${activeHs ? `
        <div class="hotspot-detail-box">
          <div style="display:flex;align-items:center;gap:8px;margin-bottom:6px">
            <span class="legend-num">${activeHs.num}</span>
            <div>
              <div style="font-weight:900;font-size:1rem">${esc(activeHs.labelKu)}</div>
              <div style="font-size:.78rem;color:var(--accent-2);direction:ltr;text-align:right">${esc(activeHs.labelEn || '')}</div>
            </div>
          </div>
          <p style="margin:6px 0;font-size:.86rem">${esc(activeHs.desc)}</p>
          ${activeHs.wizariNote ? `<div style="font-size:.82rem;color:#fbbf24;background:rgba(245,158,11,.1);padding:7px 10px;border-radius:8px;margin-top:6px"><strong>⚡ تەڵەی وزاری:</strong> ${esc(activeHs.wizariNote)}</div>` : ''}
        </div>
      ` : ''}
      <div style="font-size:.82rem;font-weight:800;color:var(--text-muted);margin-bottom:8px">هەموو بەشەکانی وێنەکە (${(cur.hotspots || []).length} نیشانە):</div>
      <div class="hotspot-legend">
        ${(cur.hotspots || []).map(h => `
          <div class="legend-row ${activeHs && h.num === activeHs.num ? 'active' : ''}" onclick="selectHotspot(${h.num})">
            <span class="legend-num">${h.num}</span>
            <div style="flex:1">
              <div style="font-weight:800">${esc(h.labelKu)}</div>
              <div style="font-size:.74rem;color:var(--text-muted)">${esc(h.labelEn || '')}</div>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }

  function startDiagQuizRound(cur) {
    const hs = cur.hotspots || [];
    if (!hs.length) return;
    const target = hs[Math.floor(Math.random() * hs.length)];
    const pool = hs.filter(h => h.num !== target.num).sort(() => Math.random() - 0.5).slice(0, 3);
    const opts = [target, ...pool].sort(() => Math.random() - 0.5);
    state.diagramQuizTarget = target;
    state.diagramQuizOptions = opts;
    state.diagramQuizAnswered = null;
  }

  function renderDiagQuizPanel(cur) {
    if (!state.diagramQuizTarget || !(cur.hotspots || []).some(h => h.num === state.diagramQuizTarget.num)) {
      startDiagQuizRound(cur);
    }
    const tgt = state.diagramQuizTarget;
    const ans = state.diagramQuizAnswered;
    return `
      <h3 class="card-title">🎯 تاقیکردنەوەی نیشانەکان (Blind Quiz)</h3>
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;padding:8px 12px;border-radius:10px;background:var(--surface-2)">
        <span style="font-size:.84rem">ئەنجامت:</span>
        <strong style="color:var(--accent)">${state.diagramQuizScore.right} / ${state.diagramQuizScore.total}</strong>
      </div>
      <p style="font-weight:800;font-size:.96rem;margin-bottom:12px">نیشانەی زەردی «؟» لە وێنەکەدا ئاماژە بە کام پێکهاتە دەکات؟</p>
      <div style="display:flex;flex-direction:column;gap:8px">
        ${state.diagramQuizOptions.map((o, i) => {
          const letters = ['A', 'B', 'C', 'D'];
          let cls = '';
          if (ans != null) {
            if (o.num === tgt.num) cls = 'correct';
            else if (o.num === ans) cls = 'wrong';
          }
          return `
            <button class="mcq-opt ${cls}" ${ans != null ? 'disabled' : ''} onclick="answerDiagQuiz(${o.num})">
              <span class="mcq-letter">${letters[i]}</span>
              <span>${esc(o.labelKu)} <small style="color:var(--text-muted)">(${esc(o.labelEn || '')})</small></span>
            </button>
          `;
        }).join('')}
      </div>
      ${ans != null ? `
        <div class="mcq-explain" style="margin-top:12px">
          <strong>${ans === tgt.num ? '✅ ئافەرین! وەڵامەکەت ڕاستە!' : `❌ هەڵە بوو! وەڵامی ڕاست: ${esc(tgt.labelKu)}`}</strong>
          <p style="margin:6px 0 0">${esc(tgt.desc)}</p>
        </div>
        <button class="btn btn-primary" style="width:100%;margin-top:10px" onclick="nextDiagQuiz()">⏭️ پرسیاری دواتر لەسەر ئەم وێنەیە</button>
      ` : ''}
    `;
  }

  window.setDiagChapter = function (ch) { state.diagramChapter = ch; state.diagramId = null; state.diagramHotspot = 1; state.diagramQuizTarget = null; renderMain(); };
  window.selectDiagram = function (id) { state.diagramId = id; state.diagramHotspot = 1; state.diagramQuizTarget = null; renderDiagramsDynamic(); };
  window.selectHotspot = function (num) { if (!state.diagramQuizMode) { state.diagramHotspot = num; renderDiagramsDynamic(); } };
  window.toggleDiagQuiz = function (on) { state.diagramQuizMode = on; state.diagramQuizTarget = null; state.diagramQuizAnswered = null; renderDiagramsDynamic(); };
  window.toggleDiagMirror = function () { state.diagramMirrored = !state.diagramMirrored; renderDiagramsDynamic(); };
  window.answerDiagQuiz = function (num) {
    if (state.diagramQuizAnswered != null) return;
    state.diagramQuizAnswered = num;
    state.diagramQuizScore.total++;
    if (state.diagramQuizTarget && num === state.diagramQuizTarget.num) state.diagramQuizScore.right++;
    renderDiagramsDynamic();
  };
  window.nextDiagQuiz = function () { state.diagramQuizTarget = null; state.diagramQuizAnswered = null; renderDiagramsDynamic(); };
  window.openDiagModal = function () {
    const cur = getDiagrams().find(d => d.id === state.diagramId);
    if (!cur) return;
    document.getElementById('modalTitle').textContent = `${cur.figRef} — ${cur.title}`;
    const pinsSvg = (cur.hotspots || []).map(h => `
      <g transform="translate(${h.x},${h.y})">
        <circle cx="0" cy="0" r="14" fill="#06b6d4" stroke="#0b1120" stroke-width="2.5"/>
        <text x="0" y="5" text-anchor="middle" fill="#04131a" font-size="13" font-weight="900">${h.num}</text>
      </g>
    `).join('');
    document.getElementById('modalContent').innerHTML = `
      <div class="svg-canvas-wrap" style="margin-bottom:14px">
        <svg class="diagram-svg" viewBox="${cur.viewBox || '0 0 800 520'}" xmlns="http://www.w3.org/2000/svg">${cur.svgContent}${pinsSvg}</svg>
      </div>
      <div class="grid-2">${(cur.hotspots || []).map(h => `<div class="legend-row"><span class="legend-num">${h.num}</span><div><strong>${esc(h.labelKu)}</strong> <small style="color:var(--text-muted)">(${esc(h.labelEn || '')})</small><div style="font-size:.8rem;color:var(--text-muted)">${esc(h.desc)}</div></div></div>`).join('')}</div>
    `;
    document.getElementById('diagramModal').classList.remove('hidden');
  };
  window.closeModal = function () {
    const m = document.getElementById('diagramModal');
    if (m) m.classList.add('hidden');
  };

  /* ==================== 5B. SMARTBOARD GUIDED LESSONS ==================== */
  function renderGuidedLessons(main) {
    const lessons = B.guidedLessons || [];
    const cur = lessons.find(l => l.chapter === Number(state.guidedChapter)) || lessons[0];
    if (!cur) { main.innerHTML = '<div class="card">تەختەی شەرح هێشتا بارنەکراوە.</div>'; return; }
    state.guidedChapter = cur.chapter;

    const cp = cur.contrastPair;
    main.innerHTML = `
      <div class="page-header">
        <div>
          <h2>🎓 تەختەی شەرحی ئاسان و تێگەیشتنی خێرا (بەندەکانی ١ تا ٨)</h2>
          <p>شێوازی شەرحکردن بە نموونەی ژیانی ڕۆژانە، ڕەنگکردنی واتادار (🟢 زاراوە • 🟡 وشەی تەڵە • 🔴 فرمان و هۆشداری)، فلتەری لەبەرکردن، و مەشقی «تەڵە-ناس» بە سڕینەوەی هەڵەکان (✕).</p>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button class="btn btn-sm btn-purple" onclick="navigateTo('diagrams',{diagramChapter:${cur.chapter}})">🎨 وێنە HDـەکانی بەندی ${cur.chapter}</button>
          <button class="btn btn-sm btn-warn" onclick="navigateTo('motion',{motionChapter:${cur.chapter}})">🎬 مۆشنگرافی بەندی ${cur.chapter}</button>
        </div>
      </div>

      <div class="tabs-bar">
        ${lessons.map(l => `
          <button class="pill ${l.chapter === cur.chapter ? 'active' : ''}" onclick="selectGuidedChapter(${l.chapter})">
            ${l.icon} بەندی ${l.chapter}
          </button>
        `).join('')}
      </div>

      <div class="sb-board" style="border-top:4px solid ${cur.color}">
        <h3 style="margin:0 0 14px;font-size:1.3rem;font-weight:900">${cur.icon} ${esc(cur.title)}</h3>

        <div class="sb-analogy">
          <div style="font-weight:900;font-size:1.02rem;margin-bottom:6px;color:var(--accent-2)">${esc(cur.analogyTitle)}</div>
          <p style="margin:0;font-size:.93rem;line-height:1.85">${esc(cur.analogyBody)}</p>
        </div>

        <h4 class="card-title">🖍️ تێبینییە ڕەنگکراوەکانی تەختە (Semantic Color-Coding)</h4>
        ${(cur.smartboardNotes || []).map(n => `
          <div class="sb-note-row">
            <div class="sb-term">🟢 ${esc(n.term)}</div>
            <div class="sb-mark">🟡 ${esc(n.highlight)}</div>
            <div class="sb-func">🔴 ${esc(n.functionAlert)}</div>
          </div>
        `).join('')}

        <div class="grid-2" style="margin-top:16px">
          <div class="concept-card" style="margin:0;border-top:3px solid #22c55e">
            <h4 style="color:#4ade80">🎯 فلتەری لەبەرکردن — تەنها ئەمانە لەبەر بکە!</h4>
            <ul class="concept-points">${(cur.memorizeOnly || []).map(m => `<li>${esc(m)}</li>`).join('')}</ul>
          </div>
          <div class="concept-card" style="margin:0;border-top:3px solid #38bdf8">
            <h4 style="color:#38bdf8">💡 تەنها تێبگە / پێویست بە دەرخکردن ناکات!</h4>
            <ul class="concept-points">${(cur.understandOnly || []).map(u => `<li>${esc(u)}</li>`).join('')}</ul>
          </div>
        </div>
      </div>

      ${cp ? `
        <div class="card">
          <h3 class="card-title">⚔️ ${esc(cp.title)} — مەشقی دوو پرسیاری هاوشێوە بە سڕینەوەی هەڵەکان (✕)</h3>
          <p style="margin:0 0 14px;color:var(--text-muted);font-size:.86rem">سەرنج بدە چۆن گۆڕینی تەنها یەک وشە وەڵامەکە دەگۆڕێت! کلیک لە هەڵبژاردەیەک بکە تا هۆکاری هەڵەبوونی هەموو هەڵبژاردەکانی تر بە هێڵی سووری ✕ ببینی.</p>
          <div class="grid-2">
            ${(cp.pair || []).map((q, qi) => {
              const qKey = `g-${cur.chapter}-${qi}`;
              const chosen = state.guidedAnswers[qKey];
              const letters = ['A', 'B', 'C', 'D'];
              return `
                <div class="mcq-card" style="margin:0">
                  <div class="mcq-meta"><span class="num-chip">${esc(q.label)}</span></div>
                  <div class="mcq-q">${esc(q.question)}</div>
                  <div style="display:flex;flex-direction:column;gap:8px">
                    ${letters.map(L => {
                      let cls = '';
                      let prefix = L;
                      if (chosen) {
                        if (L === q.correct) { cls = 'correct'; prefix = '✓'; }
                        else { cls = 'eliminated'; prefix = '✕'; }
                      }
                      return `
                        <div>
                          <button class="mcq-opt ${cls}" style="width:100%" ${chosen ? 'disabled' : ''} onclick="answerGuided('${qKey}','${L}')">
                            <span class="mcq-letter">${prefix}</span>
                            <span>${esc(q.options[L])}</span>
                          </button>
                          ${chosen && L !== q.correct && q.eliminations && q.eliminations[L] ? `<div class="sb-elim-line">✕ بۆچی (${L}) هەڵەیە؟ ${esc(q.eliminations[L])}</div>` : ''}
                        </div>
                      `;
                    }).join('')}
                  </div>
                  ${chosen ? `<div class="mcq-explain" style="margin-top:10px"><strong>${chosen === q.correct ? '🎉 ئافەرین! تەڵەکەت شکاند!' : `⚠️ وەڵامی ڕاست: (${q.correct})`}</strong><div style="margin-top:4px">${esc(q.winNote)}</div></div>` : ''}
                </div>
              `;
            }).join('')}
          </div>
        </div>
      ` : ''}
    `;
  }
  window.selectGuidedChapter = function (ch) { state.guidedChapter = ch; renderMain(); };
  window.answerGuided = function (key, letter) { state.guidedAnswers[key] = letter; renderMain(); };

  /* ==================== 6. 16-LAB MOTION GRAPHICS STUDIO ==================== */
  function renderMotionStudio(main) {
    if (typeof B.cleanupMotion === 'function') B.cleanupMotion();
    const labs = getMotionLabs();
    const chs = getChaptersArray();
    if (!labs.length) { main.innerHTML = '<div class="card">ستۆدیۆی مۆشنگرافی بەردەست نییە.</div>'; return; }

    const visibleLabs = state.motionChapter === 'all'
      ? labs
      : labs.filter(l => Number(l.chapter) === Number(state.motionChapter));

    let cur = visibleLabs.find(l => l.id === state.motionId) || visibleLabs[0] || labs[0];
    state.motionId = cur.id;

    main.innerHTML = `
      <div class="page-header">
        <div>
          <h2>🎬 ستۆدیۆی مۆشنگرافی و سیمولەیشنی زیندوو (${labs.length} تاقیگەی جووڵاو)</h2>
          <p>بۆ هەر یەکێک لە ٨ بەندەکە ٢ تاقیگەی زیندوو و کارلێککار دروستکراوە تا کردارە ئاڵۆزەکان بە چاوی خۆت ببینی و قەت لەبیرت نەچێتەوە!</p>
        </div>
      </div>

      <div class="tabs-bar">
        <button class="pill ${state.motionChapter === 'all' ? 'active' : ''}" onclick="setMotionChapter('all')">هەمووان (${labs.length})</button>
        ${chs.map(c => {
          const cnt = labs.filter(l => Number(l.chapter) === c.id).length;
          return `<button class="pill ${Number(state.motionChapter) === c.id ? 'active' : ''}" onclick="setMotionChapter(${c.id})">${c.icon} ${esc(c.code)} (${cnt})</button>`;
        }).join('')}
      </div>

      <div class="motion-lab-grid">
        ${visibleLabs.map(l => `
          <button class="motion-lab-card ${l.id === cur.id ? 'active' : ''}" onclick="selectMotionLab('${l.id}')">
            <span class="motion-lab-icon">${l.icon || '🎬'}</span>
            <div style="min-width:0;flex:1">
              <div style="margin-bottom:4px">
                <span class="mcq-tag" style="padding:1px 7px;font-size:.7rem">بەندی ${l.chapter}</span>
                ${String(l.id).endsWith('b') ? '<span class="nav-badge live-badge" style="margin-right:4px">نوێ ٢.٠</span>' : ''}
              </div>
              <div class="motion-lab-title">${esc(l.title)}</div>
              <div class="motion-lab-sub">${esc(l.subtitle || '')}</div>
            </div>
          </button>
        `).join('')}
      </div>

      <div class="card">
        <h3 class="card-title">${cur.icon || '🎬'} ${esc(cur.title)} <span class="mcq-tag">بەندی ${cur.chapter}</span></h3>
        <p style="margin:0 0 14px;color:var(--text-muted);font-size:.88rem">${esc(cur.subtitle || '')}</p>
        <div id="motionMount"></div>
      </div>
    `;

    const mountEl = document.getElementById('motionMount');
    if (mountEl && typeof cur.mount === 'function') cur.mount(mountEl);
  }

  window.setMotionChapter = function (ch) {
    if (typeof B.cleanupMotion === 'function') B.cleanupMotion();
    state.motionChapter = ch;
    const labs = getMotionLabs();
    if (ch !== 'all') {
      const first = labs.find(l => Number(l.chapter) === Number(ch));
      if (first) state.motionId = first.id;
    }
    renderMain();
  };

  window.selectMotionLab = function (id) {
    if (typeof B.cleanupMotion === 'function') B.cleanupMotion();
    const target = getMotionLabs().find(l => l.id === id);
    if (target && state.motionChapter !== 'all' && Number(state.motionChapter) !== Number(target.chapter)) {
      state.motionChapter = target.chapter;
    }
    state.motionId = id;
    renderMain();
  };

  /* ==================== 7. INFOGRAPHICS ==================== */
  function renderInfographics(main) {
    const infos = B.infographics || [];
    const cur = infos.find(i => i.chapter === Number(state.infoChapter)) || infos[0];
    if (!cur) return;
    state.infoChapter = cur.chapter;

    main.innerHTML = `
      <div class="page-header no-print">
        <div>
          <h2>🗺️ ئینفۆگرافیکی پوختەی هەر ٨ بەندەکە (ئامادە بۆ چاپ و PDF)</h2>
          <p>هەموو پێکهاتە، ژمارە، خشتە و تەڵە زێڕینەکانی هەر بەندێک لە یەک پۆستەری ڕێکخراودا بۆ پێداچوونەوەی خێرای شەوی تاقیکردنەوە.</p>
        </div>
      </div>

      <div class="tabs-bar no-print">
        ${infos.map(inf => `
          <button class="pill ${inf.chapter === cur.chapter ? 'active' : ''}" onclick="selectInfoChapter(${inf.chapter})">
            ${inf.icon} بەندی ${inf.chapter}
          </button>
        `).join('')}
      </div>

      ${cur.render()}
    `;
  }
  window.selectInfoChapter = function (ch) { state.infoChapter = ch; renderMain(); };

  /* ==================== 8. LEITNER 3D FLASHCARDS ==================== */
  function getFilteredFlashcards() {
    let list = getAllFlashcards();
    if (state.fcChapter !== 'all') list = list.filter(c => c.chapter === Number(state.fcChapter));
    if (state.fcFilter === 'mastered') list = list.filter(c => state.mastery[c.id] === 'mastered');
    else if (state.fcFilter === 'hard') list = list.filter(c => state.mastery[c.id] === 'hard');
    else if (state.fcFilter === 'unmastered') list = list.filter(c => state.mastery[c.id] !== 'mastered');
    return list;
  }

  function renderFlashcards(main) {
    const chs = getChaptersArray();
    const list = getFilteredFlashcards();
    if (state.fcIndex >= list.length) state.fcIndex = 0;
    const card = list[state.fcIndex];
    const allCount = getAllFlashcards().length;
    const masteredCount = getAllFlashcards().filter(c => state.mastery[c.id] === 'mastered').length;

    main.innerHTML = `
      <div class="page-header">
        <div>
          <h2>🃏 ستۆدیۆی فلاش کارتی زیرەک (سیستەمی لایتنەر)</h2>
          <p>کلیک لە کارتەکە بکە یان <code>Space</code> دابگرە بۆ هەڵگەڕاندنەوە — هەموو پێشکەوتنەکەت خۆکارانە هەڵدەگیرێت (${masteredCount} لە ${allCount} شارەزابوویت).</p>
        </div>
      </div>

      <div class="tabs-bar">
        <button class="pill ${state.fcChapter === 'all' ? 'active' : ''}" onclick="setFcChapter('all')">هەموو بەندەکان (${allCount})</button>
        ${chs.map(c => `<button class="pill ${Number(state.fcChapter) === c.id ? 'active' : ''}" onclick="setFcChapter(${c.id})">${c.icon} ${esc(c.code)}</button>`).join('')}
      </div>

      <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:20px;align-items:center;justify-content:space-between">
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button class="btn btn-sm ${state.fcFilter === 'all' ? 'active-tab' : ''}" onclick="setFcFilter('all')">هەموو کارتەکان</button>
          <button class="btn btn-sm ${state.fcFilter === 'unmastered' ? 'active-tab' : ''}" onclick="setFcFilter('unmastered')">🔄 هێشتا فێرنەبوو</button>
          <button class="btn btn-sm ${state.fcFilter === 'hard' ? 'active-tab' : ''}" onclick="setFcFilter('hard')">⚠️ سەختەکان</button>
          <button class="btn btn-sm ${state.fcFilter === 'mastered' ? 'active-tab' : ''}" onclick="setFcFilter('mastered')">✅ شارەزابووەکان</button>
        </div>
        <span class="mcq-tag">کارتی ${list.length ? state.fcIndex + 1 : 0} لە ${list.length}</span>
      </div>

      ${card ? `
        <div class="flashcard-stage">
          <div class="flashcard-3d ${state.fcFlipped ? 'flipped' : ''}" onclick="flipFlashcard()">
            <div class="flashcard-face flashcard-front">
              <div style="display:flex;justify-content:space-between;align-items:center">
                <span class="num-chip" style="border-color:${card.chColor};color:${card.chColor}">${esc(card.chCode)} • کەرتی ${esc(card.section || '')}</span>
                <span class="mcq-tag">${esc(card.category || 'پێناسە')}</span>
              </div>
              <div class="fc-body">${esc(card.front)}</div>
              <div style="display:flex;justify-content:space-between;align-items:center;font-size:.8rem;color:var(--text-muted)">
                <span>👆 کلیک بکە بۆ بینینی وەڵام</span>
                ${card.hint ? `<button class="btn btn-sm" onclick="event.stopPropagation();toggleFcHint()">💡 یارمەتی</button>` : ''}
              </div>
              ${state.fcShowHint && card.hint ? `<div style="margin-top:8px;padding:8px 12px;border-radius:10px;background:rgba(245,158,11,.12);color:#fbbf24;font-size:.83rem">💡 ${esc(card.hint)}</div>` : ''}
            </div>
            <div class="flashcard-face flashcard-back">
              <div style="display:flex;justify-content:space-between;align-items:center">
                <span class="mcq-tag" style="color:#34d399">وەڵامی تەواو</span>
                <span class="mcq-tag">${esc(card.chCode)}</span>
              </div>
              <div class="fc-back-body">${esc(card.back)}</div>
              <div style="text-align:center;font-size:.8rem;color:var(--text-muted)">لە خوارەوە ئاستی تێگەیشتنت دیاری بکە 👇</div>
            </div>
          </div>
          <div class="fc-controls">
            <button class="btn" onclick="stepFlashcard(-1)">➡️ پێشتر</button>
            <button class="btn" style="border-color:#ef4444;color:#fca5a5" onclick="rateFlashcard('${card.id}','hard')">⚠️ سەختە (سندوقی ١)</button>
            <button class="btn" style="border-color:#f59e0b;color:#fbbf24" onclick="rateFlashcard('${card.id}','again')">🔄 دووبارە (سندوقی ٢)</button>
            <button class="btn btn-primary" onclick="rateFlashcard('${card.id}','mastered')">✅ دەیزانم! (شارەزا)</button>
            <button class="btn" onclick="stepFlashcard(1)">دواتر ⬅️</button>
          </div>
        </div>
      ` : '<div class="card" style="text-align:center;padding:40px">🎉 هیچ کارتێک لەم فلتەرەدا نەماوە! فلتەرێکی تر هەڵبژێرە.</div>'}
    `;
  }

  window.setFcChapter = function (ch) { state.fcChapter = ch; state.fcIndex = 0; state.fcFlipped = false; state.fcShowHint = false; renderMain(); };
  window.setFcFilter = function (f) { state.fcFilter = f; state.fcIndex = 0; state.fcFlipped = false; state.fcShowHint = false; renderMain(); };
  window.flipFlashcard = function () { state.fcFlipped = !state.fcFlipped; renderMain(); };
  window.toggleFcHint = function () { state.fcShowHint = !state.fcShowHint; renderMain(); };
  window.stepFlashcard = function (delta) {
    const list = getFilteredFlashcards();
    if (!list.length) return;
    state.fcIndex = (state.fcIndex + delta + list.length) % list.length;
    state.fcFlipped = false; state.fcShowHint = false;
    renderMain();
  };
  window.rateFlashcard = function (id, rating) {
    state.mastery[id] = rating;
    saveProgress();
    updateMasteryPill();
    stepFlashcard(1);
  };

  /* ==================== 8B. HISTORICAL WIZARI BANK (2011–2026) ==================== */
  function getFilteredWizari() {
    const all = getWizariBank();
    const search = (state.wbSearch || '').trim().toLowerCase();
    return all.filter(q => {
      if (state.wbChapter !== 'all' && Number(q.chapter) !== Number(state.wbChapter)) return false;
      if (state.wbSection !== 'all' && String(q.section || '') !== String(state.wbSection)) return false;
      if (state.wbYear !== 'all' && String(q.year || '') !== String(state.wbYear)) return false;
      if (state.wbVerifiedOnly && !['A', 'B', 'C', 'D'].includes(q.correct)) return false;
      if (search) {
        const opts = q.options || {};
        const hay = `${q.question || ''} ${opts.A || ''} ${opts.B || ''} ${opts.C || ''} ${opts.D || ''} ${q.year || ''} ${q.section || ''} ${q.explanation || ''}`.toLowerCase();
        if (!hay.includes(search)) return false;
      }
      return true;
    });
  }

  function buildPaginationHtml(page, totalPages) {
    if (totalPages <= 1) return '';
    const pages = [];
    const add = (p) => { if (!pages.includes(p)) pages.push(p); };
    add(1);
    for (let p = Math.max(2, page - 2); p <= Math.min(totalPages - 1, page + 2); p++) add(p);
    add(totalPages);
    pages.sort((a, b) => a - b);

    let btns = `<button class="page-btn" ${page <= 1 ? 'disabled' : ''} onclick="setWbPage(${page - 1})">➡️ پێشتر</button>`;
    let prev = 0;
    pages.forEach(p => {
      if (prev && p - prev > 1) btns += `<span style="padding:0 4px;color:var(--text-dim)">...</span>`;
      btns += `<button class="page-btn ${p === page ? 'active' : ''}" onclick="setWbPage(${p})">${p}</button>`;
      prev = p;
    });
    btns += `<button class="page-btn" ${page >= totalPages ? 'disabled' : ''} onclick="setWbPage(${page + 1})">دواتر ⬅️</button>`;
    return `<div class="pagination-pages">${btns}</div>`;
  }

  function renderWizariBank(main) {
    const all = getWizariBank();
    const chs = getChaptersArray();
    if (!all.length) {
      main.innerHTML = `
        <div class="page-header">
          <div>
            <h2>📜 بانکی پرسیارە وزارییەکان (٢٠١١–٢٠٢٦)</h2>
            <p>بەندەکانی ١ تا ٨ تەنها — خۆکارانە هەموو هەڵەکانت دەنێرێت بۆ دەفتەری هەڵەکانم.</p>
          </div>
        </div>
        <div class="card" style="text-align:center;padding:36px">
          <div style="font-size:2rem;margin-bottom:8px">⏳</div>
          <strong>داتای بانکی وزاری هێشتا بارنەکراوە یان لە قۆناغی ئامادەکردندایە.</strong>
        </div>
      `;
      return;
    }

    // Dynamic sections for selected chapter
    const chScoped = state.wbChapter === 'all' ? all : all.filter(q => Number(q.chapter) === Number(state.wbChapter));
    const sections = Array.from(new Set(chScoped.map(q => String(q.section || '')).filter(Boolean))).sort(compareSectionsAsc);
    if (state.wbSection !== 'all' && !sections.includes(state.wbSection)) state.wbSection = 'all';

    // Dynamic years sorted newest first
    const years = Array.from(new Set(all.map(q => String(q.year || '')).filter(Boolean))).sort(compareYearsDesc);
    if (state.wbYear !== 'all' && !years.includes(state.wbYear)) state.wbYear = 'all';

    const verifiedTotal = all.filter(q => ['A', 'B', 'C', 'D'].includes(q.correct)).length;

    main.innerHTML = `
      <div class="page-header">
        <div>
          <h2>📜 بانکی پرسیارە وزارییەکان ٢٠١١–٢٠٢٦ (${all.length} پرسیار)</h2>
          <p>پرسیارە ڕاستەقینەکانی تاقیکردنەوەی وزاری بۆ بەندەکانی ١ تا ٨ (${verifiedTotal} پرسیار بە کلیلی وەڵامی پشتڕاستکراو). هەر وەڵامێکی هەڵە خۆکارانە دەچێتە «دەفتەری هەڵەکانم»!</p>
        </div>
        <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
          <div class="progress-pill" id="wbScorePill"><span id="wbScoreText">٠/٠</span><span class="pill-sub">ڕاست</span></div>
          <button class="btn btn-sm" onclick="navigateTo('mistakes')">📕 دەفتەری هەڵەکانم (<span id="wbMistakesInline">${getPendingMistakesCount()}</span>)</button>
        </div>
      </div>

      <div class="filter-panel">
        <div class="filter-grid">
          <div class="filter-field">
            <label for="wbChapterSel">بەند (١ تا ٨)</label>
            <select id="wbChapterSel" class="filter-select" onchange="setWbChapter(this.value)">
              <option value="all" ${state.wbChapter === 'all' ? 'selected' : ''}>هەموو بەندەکان (${all.length})</option>
              ${chs.map(c => {
                const cnt = all.filter(q => Number(q.chapter) === c.id).length;
                return `<option value="${c.id}" ${Number(state.wbChapter) === c.id ? 'selected' : ''}>${esc(c.code)}: ${esc(c.title)} (${cnt})</option>`;
              }).join('')}
            </select>
          </div>

          <div class="filter-field">
            <label for="wbSectionSel">کەرت</label>
            <select id="wbSectionSel" class="filter-select" onchange="setWbSection(this.value)">
              <option value="all" ${state.wbSection === 'all' ? 'selected' : ''}>هەموو کەرتەکان (${sections.length})</option>
              ${sections.map(sec => `<option value="${esc(sec)}" ${state.wbSection === sec ? 'selected' : ''}>کەرتی ${esc(sec)}</option>`).join('')}
            </select>
          </div>

          <div class="filter-field">
            <label for="wbYearSel">ساڵ و خول (نوێترین لە سەرەوە)</label>
            <select id="wbYearSel" class="filter-select" onchange="setWbYear(this.value)">
              <option value="all" ${state.wbYear === 'all' ? 'selected' : ''}>هەموو ساڵ و خولەکان (${years.length})</option>
              ${years.map(y => `<option value="${esc(y)}" ${state.wbYear === y ? 'selected' : ''}>${esc(y)}</option>`).join('')}
            </select>
          </div>

          <div class="filter-field">
            <label for="wbSearchInput">گەڕان لە دەقی پرسیار و هەڵبژاردەکان</label>
            <input type="text" id="wbSearchInput" class="filter-input" placeholder="بۆ نموونە: ئەنسۆلین، میسیۆنین، مۆخی سوور..." value="${esc(state.wbSearch)}" />
          </div>
        </div>

        <div class="filter-toggles">
          <div style="display:flex;flex-wrap:wrap;gap:8px">
            <button class="toggle-chip ${state.wbVerifiedOnly ? 'active' : ''}" onclick="toggleWbVerified()">
              ${state.wbVerifiedOnly ? '✅' : '⬜'} تەنها وەڵام پشتڕاستکراوەکان
            </button>
            <button class="toggle-chip ${state.wbPracticeMode ? 'active' : ''}" onclick="toggleWbPractice()">
              ${state.wbPracticeMode ? '🎯' : '⬜'} مۆدی ڕاهێنان (شاردنەوەی ساڵ تا وەڵامدان)
            </button>
          </div>
          <button class="btn btn-sm" onclick="resetWbFilters()">🔄 پاککردنەوەی فلتەرەکان</button>
        </div>
      </div>

      <div id="wbResultsArea"></div>
    `;

    const searchEl = document.getElementById('wbSearchInput');
    if (searchEl) {
      searchEl.addEventListener('input', (e) => {
        state.wbSearch = e.target.value;
        state.wbPage = 1;
        renderWizariResults();
      });
    }

    renderWizariResults();
  }

  function renderWizariResults() {
    const area = document.getElementById('wbResultsArea');
    if (!area) return;

    const all = getWizariBank();
    // Update session score
    let sessAns = 0, sessRight = 0;
    all.forEach(q => {
      const a = state.wbAnswers[q.id];
      if (a && ['A', 'B', 'C', 'D'].includes(q.correct)) {
        sessAns++;
        if (a === q.correct) sessRight++;
      }
    });
    const scoreEl = document.getElementById('wbScoreText');
    if (scoreEl) scoreEl.textContent = `${sessRight}/${sessAns}`;
    const misEl = document.getElementById('wbMistakesInline');
    if (misEl) misEl.textContent = String(getPendingMistakesCount());

    const list = getFilteredWizari();
    const total = list.length;
    const totalPages = Math.max(1, Math.ceil(total / state.wbPageSize));
    if (state.wbPage > totalPages) state.wbPage = totalPages;
    if (state.wbPage < 1) state.wbPage = 1;

    if (!total) {
      area.innerHTML = '<div class="card" style="text-align:center;padding:34px">هیچ پرسیارێک بەم فلتەرانە نەدۆزرایەوە. تکایە فلتەرەکان پاک بکەرەوە یان بگۆڕە.</div>';
      return;
    }

    const startIdx = (state.wbPage - 1) * state.wbPageSize;
    const endIdx = Math.min(total, startIdx + state.wbPageSize);
    const slice = list.slice(startIdx, endIdx);
    const pagHtml = buildPaginationHtml(state.wbPage, totalPages);
    const letters = ['A', 'B', 'C', 'D'];

    area.innerHTML = `
      <div class="pagination-bar">
        <div style="font-size:.83rem;font-weight:700;color:var(--text-muted)">
          نیشاندانی <strong>${startIdx + 1}–${endIdx}</strong> لە کۆی <strong>${total}</strong> پرسیار (لاپەڕە ${state.wbPage} لە ${totalPages})
        </div>
        ${pagHtml}
      </div>

      ${slice.map((q, i) => {
        const chosen = state.wbAnswers[q.id];
        const hasKey = ['A', 'B', 'C', 'D'].includes(q.correct);
        const mId = `wb:${q.id}`;
        const saved = isBookmarkedMistake(mId);
        const chObj = B.chapters && B.chapters[q.chapter];
        const chColor = chObj ? chObj.color : 'var(--accent-2)';

        return `
          <div class="mcq-card">
            <div class="mcq-meta">
              <span class="num-chip">#${startIdx + i + 1}</span>
              <span class="mcq-tag" style="color:${chColor}">بەندی ${q.chapter} ${q.section ? `• کەرتی ${esc(q.section)}` : ''}</span>
              ${(!state.wbPracticeMode || chosen) && q.year ? `<span class="mcq-tag">📅 ${esc(q.year)}</span>` : ''}
              ${hasKey ? '' : '<span class="mcq-tag" style="color:var(--warn)">⚠️ بێ کلیلی فەرمی</span>'}
              <button class="bookmark-btn ${saved ? 'saved' : ''}" onclick="bookmarkWizari('${esc(q.id)}')">
                ${saved ? '🔖 لە دەفتەری هەڵەکاندایە' : '📌 ناردن بۆ دەفتەری هەڵەکان'}
              </button>
            </div>
            <div class="mcq-q">${esc(q.question)}</div>
            <div class="mcq-options">
              ${letters.map(L => {
                let cls = '';
                if (chosen) {
                  if (hasKey) {
                    if (L === q.correct) cls = 'correct';
                    else if (L === chosen) cls = 'wrong';
                  } else if (L === chosen) {
                    cls = 'selected';
                  }
                }
                return `
                  <button class="mcq-opt ${cls}" ${chosen ? 'disabled' : ''} onclick="answerWizari('${esc(q.id)}','${L}')">
                    <span class="mcq-letter">${L}</span>
                    <span>${esc(q.options ? q.options[L] : '')}</span>
                  </button>
                `;
              }).join('')}
            </div>
            ${chosen ? `
              <div class="mcq-explain ${hasKey && chosen !== q.correct ? 'wrong-explain' : ''}">
                ${hasKey
                  ? (chosen === q.correct
                      ? `<strong>✅ ئافەرین! وەڵامەکەت ڕاستە (${q.correct})</strong>`
                      : `<strong>❌ هەڵە بوو! وەڵامی ڕاست: (${q.correct})</strong> — <span style="color:#fca5a5">📕 خۆکارانە زیادکرا بۆ دەفتەری هەڵەکانم</span>`)
                  : `<strong>ℹ️ هەڵبژاردنی تۆ: (${chosen})</strong> — کلیلی وەڵامی ئەم پرسیارە لە سەرچاوەدا تۆمار نەکراوە.`}
                ${q.explanation ? `<div style="margin-top:4px">${esc(q.explanation)}</div>` : ''}
              </div>
            ` : ''}
          </div>
        `;
      }).join('')}

      <div class="pagination-bar">
        <div style="font-size:.82rem;color:var(--text-muted)">لاپەڕە ${state.wbPage} لە ${totalPages}</div>
        ${pagHtml}
      </div>
    `;
  }

  window.setWbChapter = function (v) { state.wbChapter = v; state.wbSection = 'all'; state.wbPage = 1; renderMain(); };
  window.setWbSection = function (v) { state.wbSection = v; state.wbPage = 1; renderWizariResults(); };
  window.setWbYear = function (v) { state.wbYear = v; state.wbPage = 1; renderWizariResults(); };
  window.toggleWbVerified = function () { state.wbVerifiedOnly = !state.wbVerifiedOnly; state.wbPage = 1; renderMain(); };
  window.toggleWbPractice = function () { state.wbPracticeMode = !state.wbPracticeMode; renderMain(); };
  window.resetWbFilters = function () {
    state.wbChapter = 'all'; state.wbSection = 'all'; state.wbYear = 'all';
    state.wbSearch = ''; state.wbVerifiedOnly = false; state.wbPracticeMode = false; state.wbPage = 1;
    renderMain();
  };
  window.setWbPage = function (p) {
    state.wbPage = p;
    renderWizariResults();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  window.answerWizari = function (qid, letter) {
    if (state.wbAnswers[qid]) return;
    state.wbAnswers[qid] = letter;
    const q = getWizariBank().find(item => item.id === qid);
    if (q && ['A', 'B', 'C', 'D'].includes(q.correct) && letter !== q.correct) {
      recordMistake({
        id: `wb:${q.id}`,
        source: 'wizari',
        sourceLabel: 'بانکی وزاری ٢٠١١–٢٠٢٦',
        chapter: q.chapter,
        section: q.section || '',
        year: q.year || '',
        question: q.question,
        options: q.options,
        correct: q.correct,
        userWrong: letter,
        explanation: q.explanation || ''
      });
    }
    renderWizariResults();
  };
  window.bookmarkWizari = function (qid) {
    const q = getWizariBank().find(item => item.id === qid);
    if (!q) return;
    toggleBookmarkMistake({
      id: `wb:${q.id}`,
      source: 'wizari',
      sourceLabel: 'بانکی وزاری ٢٠١١–٢٠٢٦',
      chapter: q.chapter,
      section: q.section || '',
      year: q.year || '',
      question: q.question,
      options: q.options,
      correct: q.correct || '',
      userWrong: state.wbAnswers[qid] || '',
      explanation: q.explanation || ''
    });
    renderWizariResults();
  };

  /* ==================== 8C. MISTAKES REVIEW NOTEBOOK (bio12_mistakes_v2) ==================== */
  function renderMistakes(main) {
    const chs = getChaptersArray();
    const total = state.mistakes.length;
    const masteredCnt = state.mistakes.filter(m => m.mastered).length;
    const pendingCnt = total - masteredCnt;

    const list = state.mistakes.filter(m => {
      if (state.mistakeChapter !== 'all' && Number(m.chapter) !== Number(state.mistakeChapter)) return false;
      if (state.mistakeSource !== 'all' && m.source !== state.mistakeSource) return false;
      if (state.mistakeStatus === 'pending' && m.mastered) return false;
      if (state.mistakeStatus === 'mastered' && !m.mastered) return false;
      return true;
    });

    const letters = ['A', 'B', 'C', 'D'];

    main.innerHTML = `
      <div class="page-header">
        <div>
          <h2>📕 دەفتەری هەڵەکانم (${pendingCnt} پێداچوونەوەی چالاک)</h2>
          <p>هەموو ئەو پرسیارانەی هەڵەت تێدا کردووە (لە بانکی وزاری، پرسیارە پێشبینیکراوەکان و هەر ٣ تاقیکردنەوە وزارییەکە) خۆکارانە لێرە تۆمار دەبن. دووبارە وەڵامیان بدەرەوە تا بەتەواوی فێریان ببیت!</p>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">
          ${masteredCnt > 0 ? `<button class="btn btn-sm" onclick="clearMasteredMistakes()">🧹 سڕینەوەی چاککراوەکان (${masteredCnt})</button>` : ''}
          ${total > 0 && !state.mistakeConfirmClear ? `<button class="btn btn-sm btn-danger" onclick="askClearAllMistakes(true)">🗑️ خاڵیکردنەوە</button>` : ''}
        </div>
      </div>

      ${state.mistakeConfirmClear ? `
        <div class="inline-confirm-bar" style="margin-bottom:16px">
          <span>⚠️ دڵنیایت لە سڕینەوەی هەموو ${total} تۆمارەکەی دەفتەری هەڵەکانم؟</span>
          <button class="btn btn-sm btn-danger" onclick="confirmClearAllMistakes()">بەڵێ، هەمووی بسڕەوە</button>
          <button class="btn btn-sm" onclick="askClearAllMistakes(false)">پاشگەزبوونەوە</button>
        </div>
      ` : ''}

      <div class="kpi-grid">
        <div class="kpi-card">
          <span class="kpi-label">کۆی تۆمارەکان</span>
          <span class="kpi-value">${total}</span>
          <span class="kpi-sub">لە میمۆریی ئۆفلایندا هەڵگیراوە</span>
        </div>
        <div class="kpi-card">
          <span class="kpi-label">هێشتا چاکنەکراوە</span>
          <span class="kpi-value" style="color:var(--danger)">${pendingCnt}</span>
          <span class="kpi-sub">پێویستیان بە دووبارە تاقیکردنەوەیە</span>
        </div>
        <div class="kpi-card">
          <span class="kpi-label">چاککراوە / فێربووم</span>
          <span class="kpi-value" style="color:var(--success)">${masteredCnt}</span>
          <span class="kpi-sub">بە سەرکەوتوویی وەڵامی ڕاستت داوە</span>
        </div>
      </div>

      <div class="filter-panel">
        <div class="tabs-bar" style="margin-bottom:12px">
          <button class="pill ${state.mistakeChapter === 'all' ? 'active' : ''}" onclick="setMistakeChapter('all')">هەموو بەندەکان</button>
          ${chs.map(c => {
            const cnt = state.mistakes.filter(m => Number(m.chapter) === c.id).length;
            return `<button class="pill ${Number(state.mistakeChapter) === c.id ? 'active' : ''}" onclick="setMistakeChapter(${c.id})">${c.icon} ${esc(c.code)} (${cnt})</button>`;
          }).join('')}
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:space-between;align-items:center">
          <div style="display:flex;flex-wrap:wrap;gap:7px">
            <button class="btn btn-sm ${state.mistakeStatus === 'pending' ? 'active-tab' : ''}" onclick="setMistakeStatus('pending')">🔴 چاکنەکراوەکان (${pendingCnt})</button>
            <button class="btn btn-sm ${state.mistakeStatus === 'all' ? 'active-tab' : ''}" onclick="setMistakeStatus('all')">هەمووان (${total})</button>
            <button class="btn btn-sm ${state.mistakeStatus === 'mastered' ? 'active-tab' : ''}" onclick="setMistakeStatus('mastered')">✅ چاککراوەکان (${masteredCnt})</button>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:7px">
            <button class="toggle-chip ${state.mistakeSource === 'all' ? 'active' : ''}" onclick="setMistakeSource('all')">هەموو سەرچاوەکان</button>
            <button class="toggle-chip ${state.mistakeSource === 'wizari' ? 'active' : ''}" onclick="setMistakeSource('wizari')">📜 وزاری</button>
            <button class="toggle-chip ${state.mistakeSource === 'predicted' ? 'active' : ''}" onclick="setMistakeSource('predicted')">🎯 پێشبینیکراو</button>
            <button class="toggle-chip ${state.mistakeSource === 'mock' ? 'active' : ''}" onclick="setMistakeSource('mock')">📝 تاقیکردنەوە</button>
          </div>
        </div>
      </div>

      ${!list.length ? `
        <div class="card" style="text-align:center;padding:40px">
          <div style="font-size:2.3rem;margin-bottom:8px">${total === 0 ? '🌟' : '🎉'}</div>
          <h3 style="margin:0 0 8px">${total === 0 ? 'دەفتەری هەڵەکانت خاڵییە!' : 'هیچ پرسیارێک لەم فلتەرەدا نەماوە!'}</h3>
          <p style="margin:0 0 16px;color:var(--text-muted);font-size:.9rem">
            ${total === 0
              ? 'هەرکاتێک لە بانکی وزاری، پرسیارە پێشبینیکراوەکان یان تاقیکردنەوەی وزاری وەڵامێکی هەڵە بدەیتەوە یان نیشانەی بکەیت، خۆکارانە لێرە دەردەکەوێت.'
              : 'ئافەرین! هەموو هەڵەکانی ئەم بەشەت چاککردووەتەوە یان فلتەرێکی تر هەڵبژێرە.'}
          </p>
          <div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap">
            <button class="btn btn-primary" onclick="navigateTo('wizari-bank')">📜 بچۆ بانکی وزاری</button>
            <button class="btn btn-warn" onclick="navigateTo('mock-exam')">📝 تاقیکردنەوەی وزاری</button>
          </div>
        </div>
      ` : list.map((m, i) => {
        const retryAns = state.mistakeRetryAnswers[m.id];
        const hasKey = ['A', 'B', 'C', 'D'].includes(m.correct);
        return `
          <div class="mistake-card ${m.mastered ? 'mistake-mastered' : ''}">
            <div class="mcq-meta">
              <span class="num-chip">#${i + 1}</span>
              <span class="mcq-tag">${esc(m.sourceLabel || m.source)}</span>
              <span class="mcq-tag">بەندی ${m.chapter} ${m.section ? `• کەرتی ${esc(m.section)}` : ''}</span>
              ${m.year ? `<span class="mcq-tag">📅 ${esc(m.year)}</span>` : ''}
              ${m.userWrong ? `<span class="trap-years">هەڵەی پێشووت: ${esc(m.userWrong)}</span>` : ''}
              ${m.mastered ? `<span class="nav-badge live-badge">✅ چاککرایەوە / فێربووم</span>` : ''}
            </div>

            <div class="mcq-q">${esc(m.question)}</div>
            ${m.tableHtml ? `<div class="table-wrap" style="margin-bottom:12px">${m.tableHtml}</div>` : ''}
            ${m.inlineSvg ? `<div class="svg-canvas-wrap" style="max-width:520px;margin:0 auto 14px">${m.inlineSvg}</div>` : ''}

            <div class="mcq-options">
              ${letters.map(L => {
                let cls = '';
                if (retryAns) {
                  if (hasKey) {
                    if (L === m.correct) cls = 'correct';
                    else if (L === retryAns) cls = 'wrong';
                  } else if (L === retryAns) {
                    cls = 'selected';
                  }
                }
                return `
                  <button class="mcq-opt ${cls}" onclick="retestMistake('${esc(m.id)}','${L}')">
                    <span class="mcq-letter">${L}</span>
                    <span>${esc(m.options ? m.options[L] : '')}</span>
                  </button>
                `;
              }).join('')}
            </div>

            ${retryAns ? `
              <div class="mcq-explain ${hasKey && retryAns !== m.correct ? 'wrong-explain' : ''}">
                <strong>${!hasKey ? `هەڵبژاردن: (${retryAns})` : (retryAns === m.correct ? '🎉 ئافەرین! چاککرایەوە و فێربوویت!' : `❌ هێشتا هەڵە بوو — وەڵامی ڕاست: (${m.correct})`)}</strong>
                ${m.explanation ? `<div style="margin-top:4px">${esc(m.explanation)}</div>` : ''}
              </div>
            ` : (m.mastered && m.explanation ? `
              <div class="mcq-explain">
                <strong>✅ وەڵامی ڕاست: (${esc(m.correct)})</strong> — ${esc(m.explanation)}
              </div>
            ` : '')}

            <div class="mistake-actions">
              <button class="btn btn-sm ${m.mastered ? '' : 'btn-primary'}" onclick="toggleMistakeMastered('${esc(m.id)}')">
                ${m.mastered ? '🔄 گەڕاندنەوە بۆ پێداچوونەوە' : '✅ فێربووم (چاککرایەوە)'}
              </button>
              ${retryAns ? `<button class="btn btn-sm" onclick="resetMistakeRetry('${esc(m.id)}')">🔁 هەوڵدانەوە</button>` : ''}
              <button class="btn btn-sm btn-danger" onclick="deleteMistake('${esc(m.id)}')">🗑️ لابردن</button>
            </div>
          </div>
        `;
      }).join('')}
    `;
  }

  window.setMistakeChapter = function (ch) { state.mistakeChapter = ch; renderMain(); };
  window.setMistakeSource = function (src) { state.mistakeSource = src; renderMain(); };
  window.setMistakeStatus = function (st) { state.mistakeStatus = st; renderMain(); };
  window.retestMistake = function (id, letter) {
    state.mistakeRetryAnswers[id] = letter;
    const item = state.mistakes.find(m => m.id === id);
    if (item && ['A', 'B', 'C', 'D'].includes(item.correct)) {
      if (letter === item.correct) {
        item.mastered = true;
      } else {
        item.mastered = false;
        item.userWrong = letter;
      }
      saveMistakes();
    }
    renderMain();
  };
  window.resetMistakeRetry = function (id) {
    delete state.mistakeRetryAnswers[id];
    renderMain();
  };
  window.toggleMistakeMastered = function (id) {
    const item = state.mistakes.find(m => m.id === id);
    if (!item) return;
    item.mastered = !item.mastered;
    saveMistakes();
    renderMain();
  };
  window.deleteMistake = function (id) {
    state.mistakes = state.mistakes.filter(m => m.id !== id);
    delete state.mistakeRetryAnswers[id];
    saveMistakes();
    renderMain();
  };
  window.clearMasteredMistakes = function () {
    state.mistakes = state.mistakes.filter(m => !m.mastered);
    saveMistakes();
    renderMain();
  };
  window.askClearAllMistakes = function (show) { state.mistakeConfirmClear = show; renderMain(); };
  window.confirmClearAllMistakes = function () {
    state.mistakes = [];
    state.mistakeRetryAnswers = {};
    state.mistakeConfirmClear = false;
    saveMistakes();
    renderMain();
  };

  /* ==================== 9. PREDICTED QUESTIONS BANK ==================== */
  function renderPredicted(main) {
    const chs = getChaptersArray();
    const all = getAllPredicted();
    const list = state.predChapter === 'all' ? all : all.filter(q => q.chapter === Number(state.predChapter));
    const answeredCount = list.filter(q => state.predAnswers[q.id]).length;
    const correctCount = list.filter(q => state.predAnswers[q.id] === q.correct).length;

    main.innerHTML = `
      <div class="page-header">
        <div>
          <h2>🎯 بانکی پرسیارە پێشبینیکراوەکان لە کتێبی فەرمی (${list.length} پرسیار)</h2>
          <p>پرسیاری نوێ و بەرزئاست لەسەر شێوازی وزاری ٢٠٢٤–٢٠٢٦، بە وەڵامی پشتڕاستکراو و ڕوونکردنەوەی ورد — هەڵەکان خۆکارانە دەچنە دەفتەری هەڵەکانم!</p>
        </div>
        <div class="progress-pill"><span>${correctCount}/${answeredCount}</span><span class="pill-sub">وەڵامی ڕاست</span></div>
      </div>

      <div class="tabs-bar">
        <button class="pill ${state.predChapter === 'all' ? 'active' : ''}" onclick="setPredChapter('all')">هەموو بەندەکان (${all.length})</button>
        ${chs.map(c => `<button class="pill ${Number(state.predChapter) === c.id ? 'active' : ''}" onclick="setPredChapter(${c.id})">${c.icon} ${esc(c.code)} (${(c.predictedQuestions || []).length})</button>`).join('')}
      </div>

      ${list.map((q, i) => renderMcqBlock(q, i + 1, state.predAnswers[q.id], `answerPred('${esc(q.id)}')`)).join('')}
    `;
  }

  function renderMcqBlock(q, num, chosen, handlerPrefix) {
    const letters = ['A', 'B', 'C', 'D'];
    const mId = `pred:${q.id}`;
    const saved = isBookmarkedMistake(mId);
    return `
      <div class="mcq-card">
        <div class="mcq-meta">
          <span class="num-chip">پرسیاری ${num}</span>
          ${q.chCode ? `<span class="mcq-tag" style="color:${q.chColor}">${esc(q.chCode)} — کەرتی ${esc(q.section || '')}</span>` : `<span class="mcq-tag">بەندی ${q.chapter} • کەرتی ${esc(q.section || '')}</span>`}
          ${q.archetype ? `<span class="mcq-tag">${esc(q.archetype)}</span>` : ''}
          ${q.difficulty ? `<span class="mcq-tag">${esc(q.difficulty)}</span>` : ''}
          <button class="bookmark-btn ${saved ? 'saved' : ''}" onclick="bookmarkPred('${esc(q.id)}')">
            ${saved ? '🔖 لە دەفتەری هەڵەکاندایە' : '📌 ناردن بۆ دەفتەری هەڵەکان'}
          </button>
        </div>
        <div class="mcq-q">${esc(q.question)}</div>
        ${q.tableHtml ? `<div class="table-wrap" style="margin-bottom:12px">${q.tableHtml}</div>` : ''}
        ${q.inlineSvg ? `<div class="svg-canvas-wrap" style="max-width:520px;margin:0 auto 14px">${q.inlineSvg}</div>` : ''}
        <div class="mcq-options">
          ${letters.map(L => {
            let cls = '';
            if (chosen) {
              if (L === q.correct) cls = 'correct';
              else if (L === chosen) cls = 'wrong';
            }
            return `
              <button class="mcq-opt ${cls}" ${chosen ? 'disabled' : ''} onclick="${handlerPrefix.replace(')', `,'${L}')`)}">
                <span class="mcq-letter">${L}</span>
                <span>${esc(q.options[L])}</span>
              </button>
            `;
          }).join('')}
        </div>
        ${chosen ? `
          <div class="mcq-explain ${chosen !== q.correct ? 'wrong-explain' : ''}">
            <strong>${chosen === q.correct ? '✅ وەڵامەکەت ڕاستە!' : `❌ وەڵامی ڕاست: (${q.correct}) — 📕 زیادکرا بۆ دەفتەری هەڵەکانم`}</strong> — ${esc(q.explanation || '')}
          </div>
        ` : ''}
      </div>
    `;
  }

  window.setPredChapter = function (ch) { state.predChapter = ch; renderMain(); };
  window.answerPred = function (qid, letter) {
    if (state.predAnswers[qid]) return;
    state.predAnswers[qid] = letter;
    const q = getAllPredicted().find(item => item.id === qid);
    if (q && letter !== q.correct) {
      recordMistake({
        id: `pred:${q.id}`,
        source: 'predicted',
        sourceLabel: 'پرسیارە پێشبینیکراوەکان',
        chapter: q.chapter,
        section: q.section || '',
        year: 'پێشبینی ٢٠٢٦–٢٠٢٧',
        question: q.question,
        options: q.options,
        correct: q.correct,
        userWrong: letter,
        explanation: q.explanation || '',
        tableHtml: q.tableHtml || '',
        inlineSvg: q.inlineSvg || ''
      });
    }
    renderMain();
  };
  window.bookmarkPred = function (qid) {
    const q = getAllPredicted().find(item => item.id === qid);
    if (!q) return;
    toggleBookmarkMistake({
      id: `pred:${q.id}`,
      source: 'predicted',
      sourceLabel: 'پرسیارە پێشبینیکراوەکان',
      chapter: q.chapter,
      section: q.section || '',
      year: 'پێشبینی ٢٠٢٦–٢٠٢٧',
      question: q.question,
      options: q.options,
      correct: q.correct,
      userWrong: state.predAnswers[qid] || '',
      explanation: q.explanation || '',
      tableHtml: q.tableHtml || '',
      inlineSvg: q.inlineSvg || ''
    });
    renderMain();
  };

  /* ==================== 10. 3-EXAM PREDICTED MOCK SIMULATOR ==================== */
  function formatTime(sec) {
    const s0 = Math.max(0, Number(sec) || 0);
    const h = Math.floor(s0 / 3600);
    const m = Math.floor((s0 % 3600) / 60);
    const s = s0 % 60;
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function ensureMockState(exam) {
    if (!state.mockStates[exam.id]) {
      state.mockStates[exam.id] = {
        started: false,
        submitted: false,
        answers: {},
        secondsLeft: (exam.durationMinutes || 210) * 60,
        lastAddedMistakes: 0
      };
    }
    return state.mockStates[exam.id];
  }

  function ensureMockTicker() {
    if (state.mockIntervalId) return;
    state.mockIntervalId = setInterval(() => {
      let anyRunning = false;
      Object.keys(state.mockStates).forEach(eid => {
        const ms = state.mockStates[eid];
        if (ms.started && !ms.submitted && ms.secondsLeft > 0) {
          ms.secondsLeft--;
          anyRunning = true;
          if (state.view === 'mock-exam' && state.activeMockId === eid) {
            const td = document.getElementById('mockTimerDisplay');
            if (td) td.textContent = '⏱️ ' + formatTime(ms.secondsLeft);
          }
        }
      });
      if (!anyRunning) {
        clearInterval(state.mockIntervalId);
        state.mockIntervalId = null;
      }
    }, 1000);
  }

  function renderMockExam(main) {
    const exams = getMockExams();
    if (!exams.length) { main.innerHTML = '<div class="card">تاقیکردنەوەکان هێشتا بارنەکراون.</div>'; return; }

    let ex = exams.find(e => e.id === state.activeMockId) || exams[0];
    state.activeMockId = ex.id;
    const ms = ensureMockState(ex);
    const qs = ex.questions || [];
    const hist = state.mockHistory[ex.id] || [];

    const selectorHtml = `
      <div class="mock-selector-grid">
        ${exams.map((item, idx) => {
          const st = ensureMockState(item);
          const hList = state.mockHistory[item.id] || [];
          const best = hList.length ? Math.max.apply(null, hList.map(h => h.marks)) : null;
          const ansCnt = Object.keys(st.answers).length;
          let badge = '<span class="mcq-tag">ئامادەیە</span>';
          if (st.submitted) {
            const c = (item.questions || []).filter(q => st.answers[q.num] === q.correct).length;
            badge = `<span class="nav-badge live-badge">🏆 ${c * 2}/100</span>`;
          } else if (st.started) {
            badge = `<span class="nav-badge gold-badge">⏱️ ${ansCnt}/${(item.questions || []).length}</span>`;
          }
          return `
            <button class="mock-select-card ${item.id === ex.id ? 'active' : ''}" onclick="selectMockExam('${esc(item.id)}')">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:6px">
                <span class="num-chip">نموونەی ${idx + 1}</span>
                ${badge}
              </div>
              <div class="mock-select-title">${esc(item.shortLabel || item.title)}</div>
              <div class="mock-select-meta">
                <span>📋 ${(item.questions || []).length} پرسیار</span>
                <span>•</span>
                <span>⏱️ ${item.durationMinutes || 210} خولەک</span>
                ${best !== null ? `<span>• ⭐ باشترین: ${best}/100</span>` : ''}
              </div>
            </button>
          `;
        }).join('')}
      </div>
    `;

    if (!ms.started && !ms.submitted) {
      main.innerHTML = `
        <div class="page-header">
          <div>
            <h2>📝 سیمیولەیتەری ٣ تاقیکردنەوەی وزاری پێشبینیکراوی ٢٠٢٦–٢٠٢٧</h2>
            <p>سێ ئەسیلەی جیاواز و تەواو (١٥٠ پرسیاری نوێ بەبێ دووبارەبوونەوە — هەر یەکە ٥٠ پرسیار / ١٠٠ نمرە) بە تایمەری سەربەخۆ و ناردنی خۆکاری هەڵەکان بۆ دەفتەری هەڵەکانم!</p>
          </div>
        </div>

        ${selectorHtml}

        <div class="hero-banner">
          <h2 class="hero-title">📝 ${esc(ex.title || ex.shortLabel)}</h2>
          <p class="hero-sub">${esc(ex.subtitle || 'تاقیکردنەوەی تەواوی وزاری بۆ بەندەکانی ١ تا ٨')} — دابەشبوونی ڕاستەقینەی دوای تەرکی بەندی ٩ و ١٠: <strong>${qs.length} پرسیار × ٢ نمرە = ١٠٠ نمرە</strong>، کات: <strong>٣ کاتژمێر و ٣٠ خولەک</strong>.</p>
          <div class="kpi-grid" style="margin-top:16px">
            <div class="kpi-card"><span class="kpi-label">کۆی پرسیارەکان</span><span class="kpi-value">${qs.length} پرسیار</span><span class="kpi-sub">بەندی ١–٨ تەنها</span></div>
            <div class="kpi-card"><span class="kpi-label">کۆی نمرە</span><span class="kpi-value" style="color:#fbbf24">١٠٠ نمرە</span><span class="kpi-sub">هەر پرسیارێک ٢ نمرە</span></div>
            <div class="kpi-card"><span class="kpi-label">کاتی فەرمی</span><span class="kpi-value" style="color:#38bdf8">٣:٣٠ کاتژمێر</span><span class="kpi-sub">تایمەری سەربەخۆ</span></div>
            <div class="kpi-card"><span class="kpi-label">دابەشبوونی بەندەکان</span><span class="kpi-value" style="font-size:1rem">٦+٦+٦+٧+٤+٦+٧+٨</span><span class="kpi-sub">بەپێی فۆرێنسیکی ٢٠٢٣–٢٠٢٦</span></div>
          </div>
          <button class="btn btn-primary" style="font-size:1.02rem;padding:12px 24px" onclick="startMockExam('${esc(ex.id)}')">🚀 دەستپێکردنی ${esc(ex.shortLabel)}</button>
        </div>

        ${hist.length ? `
          <div class="card">
            <h3 class="card-title">📊 مێژووی نمرەکانت لە ${esc(ex.shortLabel)}</h3>
            <div class="table-wrap">
              <table class="data-table">
                <thead><tr><th>#</th><th>بەروار</th><th>وەڵامی ڕاست</th><th>نمرە</th></tr></thead>
                <tbody>
                  ${hist.slice(0, 8).map((h, i) => `
                    <tr>
                      <td>${i + 1}</td>
                      <td>${esc(h.date)}</td>
                      <td>${h.correct} / ${h.total}</td>
                      <td><strong style="color:${h.marks >= 80 ? '#34d399' : h.marks >= 50 ? '#fbbf24' : '#f87171'}">${h.marks} / 100</strong></td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>
        ` : ''}
      `;
      return;
    }

    const answered = Object.keys(ms.answers).length;
    let scoreHtml = '';
    if (ms.submitted) {
      let correct = 0;
      const byCh = {};
      for (let c = 1; c <= 8; c++) byCh[c] = { right: 0, total: 0 };
      qs.forEach(q => {
        if (byCh[q.chapter]) byCh[q.chapter].total++;
        if (ms.answers[q.num] === q.correct) { correct++; if (byCh[q.chapter]) byCh[q.chapter].right++; }
      });
      const marks = correct * 2;
      scoreHtml = `
        <div class="hero-banner" style="border-color:${marks >= 80 ? '#22c55e' : marks >= 50 ? '#f59e0b' : '#ef4444'}">
          <h2 class="hero-title">🏆 ئەنجامی ${esc(ex.shortLabel)}: ${marks} / 100 نمرە (${correct} لە ${qs.length} ڕاست)</h2>
          <p class="hero-sub">
            ${marks >= 90 ? 'نایابە! تۆ لە ئاستی کۆلێژە پزیشکییەکاندایت!' : marks >= 75 ? 'زۆر باشە! سەیری ئەو بەندانە بکە لە خوارەوە کە هەڵەت تێدا کردووە.' : 'دەستپێکێکی باشە! بە وردی شیکاری هەڵەکانت بخوێنەرەوە و دووبارە تاقی بکەرەوە.'}
            ${ms.lastAddedMistakes > 0 ? `<br/><strong>📕 ${ms.lastAddedMistakes} پرسیاری هەڵە خۆکارانە زیادکران بۆ دەفتەری هەڵەکانم!</strong>` : ''}
          </p>
          <div class="grid-4" style="margin:14px 0">
            ${Object.keys(byCh).map(c => {
              const st = byCh[c];
              const pct = st.total ? Math.round((st.right / st.total) * 100) : 0;
              return `<div class="kpi-card" style="padding:11px"><span class="kpi-label">بەندی ${c}</span><span class="kpi-value" style="font-size:1.15rem;color:${pct >= 80 ? '#34d399' : pct >= 50 ? '#fbbf24' : '#f87171'}">${st.right}/${st.total} (${pct}%)</span></div>`;
            }).join('')}
          </div>
          <div style="display:flex;gap:10px;flex-wrap:wrap">
            <button class="btn btn-primary" onclick="resetMockExam('${esc(ex.id)}')">🔄 دووبارەکردنەوەی ئەم تاقیکردنەوەیە</button>
            <button class="btn" onclick="navigateTo('mistakes')">📕 کردنەوەی دەفتەری هەڵەکانم (${getPendingMistakesCount()})</button>
          </div>
        </div>
      `;
    }

    main.innerHTML = `
      ${selectorHtml}
      ${scoreHtml}

      <div class="exam-sticky-bar">
        <div><strong>📝 ${esc(ex.shortLabel)}</strong> • وەڵامدراو: <strong>${answered}/${qs.length}</strong></div>
        <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
          <span class="exam-timer" id="mockTimerDisplay">⏱️ ${formatTime(ms.secondsLeft)}</span>
          ${!ms.submitted
            ? `<button class="btn btn-primary btn-sm" onclick="submitMockExam('${esc(ex.id)}')">✅ تەواوکردن و هەڵسەنگاندن</button>`
            : `<button class="btn btn-sm" onclick="resetMockExam('${esc(ex.id)}')">🔄 نوێکردنەوە</button>`}
        </div>
      </div>

      <div class="bubble-sheet">
        ${qs.map(q => {
          const ans = ms.answers[q.num];
          let cls = ans ? 'answered' : '';
          if (ms.submitted) cls = ans === q.correct ? 'b-correct' : 'b-wrong';
          return `<button class="bubble-btn ${cls}" onclick="document.getElementById('mq-${q.num}').scrollIntoView({behavior:'smooth',block:'center'})">${q.num}</button>`;
        }).join('')}
      </div>

      ${qs.map(q => {
        const chosen = ms.answers[q.num];
        const letters = ['A', 'B', 'C', 'D'];
        const mId = `mock:${ex.id}:${q.num}`;
        const saved = isBookmarkedMistake(mId);
        return `
          <div class="mcq-card" id="mq-${q.num}">
            <div class="mcq-meta">
              <span class="num-chip">پرسیاری ${q.num} (٢ نمرە)</span>
              <span class="mcq-tag">بەندی ${q.chapter} • کەرتی ${esc(q.section || '')}</span>
              ${q.archetype ? `<span class="mcq-tag">${esc(q.archetype)}</span>` : ''}
              ${ms.submitted ? `
                <button class="bookmark-btn ${saved ? 'saved' : ''}" onclick="bookmarkMockQ('${esc(ex.id)}',${q.num})">
                  ${saved ? '🔖 لە دەفتەری هەڵەکاندایە' : '📌 ناردن بۆ دەفتەری هەڵەکان'}
                </button>
              ` : ''}
            </div>
            <div class="mcq-q">${esc(q.question)}</div>
            ${q.tableHtml ? `<div class="table-wrap" style="margin-bottom:12px">${q.tableHtml}</div>` : ''}
            ${q.inlineSvg ? `<div class="svg-canvas-wrap" style="max-width:520px;margin:0 auto 14px">${q.inlineSvg}</div>` : ''}
            ${q.diagramId ? `<div style="margin-bottom:10px"><button class="btn btn-sm btn-purple" onclick="navigateTo('diagrams',{diagramId:'${esc(q.diagramId)}'})">🎨 بینینی وێنەی HDـی پەیوەندیدار</button></div>` : ''}
            <div class="mcq-options">
              ${letters.map(L => {
                let cls = '';
                if (ms.submitted) {
                  if (L === q.correct) cls = 'correct';
                  else if (L === chosen) cls = 'wrong';
                } else if (L === chosen) {
                  cls = 'selected';
                }
                return `
                  <button class="mcq-opt ${cls}" ${ms.submitted ? 'disabled' : ''} onclick="pickMockAnswer('${esc(ex.id)}',${q.num},'${L}')">
                    <span class="mcq-letter">${L}</span>
                    <span>${esc(q.options[L])}</span>
                  </button>
                `;
              }).join('')}
            </div>
            ${ms.submitted ? `
              <div class="mcq-explain ${chosen !== q.correct ? 'wrong-explain' : ''}">
                <strong>${chosen === q.correct ? '✅ ڕاستە (+٢ نمرە)' : `❌ هەڵەیە — وەڵامی ڕاست: (${q.correct})`}</strong> — ${esc(q.explanation || '')}
              </div>
            ` : ''}
          </div>
        `;
      }).join('')}
    `;
  }

  window.selectMockExam = function (examId) {
    state.activeMockId = examId;
    renderMain();
  };
  window.startMockExam = function (examId) {
    const ex = getMockExams().find(e => e.id === examId) || getMockExams()[0];
    if (!ex) return;
    state.activeMockId = ex.id;
    state.mockStates[ex.id] = {
      started: true,
      submitted: false,
      answers: {},
      secondsLeft: (ex.durationMinutes || 210) * 60,
      lastAddedMistakes: 0
    };
    ensureMockTicker();
    renderMain();
  };
  window.pickMockAnswer = function (examId, num, letter) {
    const ms = state.mockStates[examId];
    if (!ms || ms.submitted) return;
    ms.answers[num] = letter;
    renderMain();
  };
  window.submitMockExam = function (examId) {
    const ex = getMockExams().find(e => e.id === examId);
    if (!ex) return;
    const ms = ensureMockState(ex);
    ms.submitted = true;

    let correct = 0;
    let addedMistakes = 0;
    const qs = ex.questions || [];
    qs.forEach(q => {
      const chosen = ms.answers[q.num];
      if (chosen === q.correct) {
        correct++;
      } else if (chosen && chosen !== q.correct) {
        addedMistakes++;
        recordMistake({
          id: `mock:${ex.id}:${q.num}`,
          source: 'mock',
          sourceLabel: ex.shortLabel || ex.title,
          chapter: q.chapter,
          section: q.section || '',
          year: 'تاقیکردنەوەی ٢٠٢٦–٢٠٢٧',
          question: q.question,
          options: q.options,
          correct: q.correct,
          userWrong: chosen,
          explanation: q.explanation || '',
          tableHtml: q.tableHtml || '',
          inlineSvg: q.inlineSvg || ''
        });
      }
    });
    ms.lastAddedMistakes = addedMistakes;

    if (!state.mockHistory[ex.id]) state.mockHistory[ex.id] = [];
    const now = new Date();
    const dateStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    state.mockHistory[ex.id].unshift({
      date: dateStr,
      marks: correct * 2,
      correct,
      total: qs.length
    });
    state.mockHistory[ex.id] = state.mockHistory[ex.id].slice(0, 15);
    saveProgress();
    renderMain();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  window.resetMockExam = function (examId) {
    const ex = getMockExams().find(e => e.id === examId);
    if (!ex) return;
    state.mockStates[ex.id] = {
      started: false,
      submitted: false,
      answers: {},
      secondsLeft: (ex.durationMinutes || 210) * 60,
      lastAddedMistakes: 0
    };
    renderMain();
  };
  window.bookmarkMockQ = function (examId, num) {
    const ex = getMockExams().find(e => e.id === examId);
    if (!ex) return;
    const q = (ex.questions || []).find(item => item.num === num);
    if (!q) return;
    const ms = ensureMockState(ex);
    toggleBookmarkMistake({
      id: `mock:${ex.id}:${q.num}`,
      source: 'mock',
      sourceLabel: ex.shortLabel || ex.title,
      chapter: q.chapter,
      section: q.section || '',
      year: 'تاقیکردنەوەی ٢٠٢٦–٢٠٢٧',
      question: q.question,
      options: q.options,
      correct: q.correct,
      userWrong: ms.answers[q.num] || '',
      explanation: q.explanation || '',
      tableHtml: q.tableHtml || '',
      inlineSvg: q.inlineSvg || ''
    });
    renderMain();
  };

  /* ==================== 11. COMPLETE CHAPTER VIEW ==================== */
  function renderChapter(main) {
    const ch = B.chapters && B.chapters[state.chapterId];
    if (!ch) { main.innerHTML = '<div class="card">بەندەکە نەدۆزرایەوە.</div>'; return; }
    const chDiags = getDiagrams().filter(d => d.chapter === ch.id);
    const chLabs = getMotionLabs().filter(l => Number(l.chapter) === ch.id);
    const chWizCount = getWizariBank().filter(w => Number(w.chapter) === ch.id).length;

    main.innerHTML = `
      <div class="hero-banner" style="border-color:${ch.color}66">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-start;gap:12px">
          <div>
            <span class="mcq-tag" style="margin-bottom:8px;display:inline-block">${esc(ch.unit)} • ${esc(ch.pages || '')}</span>
            <h2 class="hero-title">${ch.icon || '📘'} ${esc(ch.code)}: ${esc(ch.title)}</h2>
            <p class="hero-sub" style="margin-bottom:12px">${esc(ch.summary)}</p>
          </div>
          <div class="kpi-card" style="min-width:190px;margin:0">
            <span class="kpi-label">قورسایی لە وزاری ٢٠٢٣–٢٠٢٦</span>
            <span class="kpi-value" style="color:${ch.color};font-size:1.35rem">${esc(ch.examWeight ? ch.examWeight.marks : '')}</span>
            <span class="kpi-sub">${esc(ch.examWeight ? ch.examWeight.range : '')} (${esc(ch.examWeight ? ch.examWeight.trend : '')})</span>
          </div>
        </div>
        <div class="hero-actions">
          <button class="btn btn-sm btn-primary" onclick="navigateTo('guided',{guidedChapter:${ch.id}})">🎓 تەختەی شەرحی ئاسان</button>
          <button class="btn btn-sm btn-purple" onclick="navigateTo('diagrams',{diagramChapter:${ch.id},diagramId:'${chDiags[0] ? chDiags[0].id : ''}'})">🎨 وێنە HDـەکان (${chDiags.length})</button>
          <button class="btn btn-sm btn-warn" onclick="navigateTo('motion',{motionChapter:${ch.id}})">🎬 مۆشنگرافی (${chLabs.length})</button>
          <button class="btn btn-sm" onclick="navigateTo('wizari-bank',{wbChapter:${ch.id}})">📜 بانکی وزاری (${chWizCount})</button>
          <button class="btn btn-sm" onclick="navigateTo('infographics',{infoChapter:${ch.id}})">🗺️ ئینفۆگرافیک</button>
          <button class="btn btn-sm" onclick="navigateTo('flashcards',{fcChapter:${ch.id}})">🃏 فلاش کارت (${(ch.flashcards || []).length})</button>
        </div>
      </div>

      <div class="tabs-bar">
        <button class="pill ${state.chapterTab === 'content' ? 'active' : ''}" onclick="setChapterTab('content')">📖 تەواوی کەرت و خشتەکان (${(ch.sections || []).length})</button>
        <button class="pill ${state.chapterTab === 'traps' ? 'active' : ''}" onclick="setChapterTab('traps')">⚡ تەڵە وزاری و کلیلەکان (${(ch.traps || []).length})</button>
        <button class="pill ${state.chapterTab === 'predicted' ? 'active' : ''}" onclick="setChapterTab('predicted')">🎯 پرسیاری پێشبینیکراو (${(ch.predictedQuestions || []).length})</button>
      </div>

      <div id="chapterTabBody"></div>
    `;

    const body = document.getElementById('chapterTabBody');
    if (state.chapterTab === 'content') {
      body.innerHTML = (ch.sections || []).map(sec => `
        <div class="section-block">
          <div class="section-block-head">
            <h3>📑 ${esc(sec.title)}</h3>
            <span class="mcq-tag">${esc(sec.pages || '')}</span>
          </div>
          ${(sec.objectives && sec.objectives.length) ? `
            <div style="margin-bottom:14px;padding:10px 14px;border-radius:10px;background:rgba(16,185,129,.08);border:1px solid rgba(16,185,129,.22);font-size:.84rem">
              <strong>🎯 دەرئەنجامە فێرکارییەکان:</strong> ${sec.objectives.map(esc).join(' • ')}
            </div>
          ` : ''}

          ${(sec.concepts || []).map(cp => `
            <div class="concept-card">
              <h4>${esc(cp.heading)}</h4>
              ${cp.body ? `<p>${esc(cp.body)}</p>` : ''}
              ${(cp.keyPoints && cp.keyPoints.length) ? `<ul class="concept-points">${cp.keyPoints.map(k => `<li>${esc(k)}</li>`).join('')}</ul>` : ''}
              ${(cp.numbers && cp.numbers.length) ? `<div class="numbers-strip">${cp.numbers.map(n => `<span class="num-chip">🔢 ${esc(n)}</span>`).join('')}</div>` : ''}
            </div>
          `).join('')}

          ${(sec.tables || []).map(tb => `
            <div style="margin:14px 0">
              <div style="font-weight:800;font-size:.93rem;margin-bottom:6px;color:var(--accent)">📊 ${esc(tb.title)}</div>
              <div class="table-wrap">
                <table class="data-table">
                  <thead><tr>${(tb.headers || []).map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead>
                  <tbody>${(tb.rows || []).map(r => `<tr>${r.map(c => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody>
                </table>
              </div>
            </div>
          `).join('')}

          ${(sec.readings || []).map(rd => `
            <div class="reading-box">
              <span class="reading-box-tag">🔬 ${esc(rd.type || 'خوێندنەوەی زانستی')} — ${esc(rd.title)}</span>
              <p style="margin:4px 0 0;font-size:.88rem">${esc(rd.body)}</p>
            </div>
          `).join('')}

          ${(sec.reviewQA && sec.reviewQA.length) ? `
            <div style="margin-top:14px">
              <div style="font-weight:800;font-size:.93rem;margin-bottom:8px;color:var(--warn)">❓ گرنگترین پرسیارەکانی پێداچوونەوە و ڕێبەری هەڵسەنگاندن</div>
              ${sec.reviewQA.map(qa => `
                <div style="padding:10px 14px;border-radius:10px;background:var(--surface-2);border:1px solid var(--border);margin-bottom:8px;font-size:.86rem">
                  <div style="font-weight:800;margin-bottom:4px">پ: ${esc(qa.q)}</div>
                  <div style="color:#34d399">و: ${esc(qa.a)}</div>
                </div>
              `).join('')}
            </div>
          ` : ''}
        </div>
      `).join('');
    } else if (state.chapterTab === 'traps') {
      body.innerHTML = `
        ${(ch.mnemonics && ch.mnemonics.length) ? `
          <div class="card">
            <h3 class="card-title">🔑 کلیلە بیرەوەرییەکانی ${esc(ch.code)}</h3>
            <div class="grid-2">${ch.mnemonics.map(m => `<div class="concept-card"><h4>${esc(m.title)}</h4><div style="font-weight:900;margin-bottom:4px">💡 ${esc(m.hook)}</div><p style="margin:0;font-size:.84rem">${esc(m.explanation)}</p></div>`).join('')}</div>
          </div>
        ` : ''}
        ${(ch.traps || []).map((t, i) => `
          <div class="trap-card">
            <div class="trap-head">
              <div class="trap-title">${i + 1}. ${esc(t.title)}</div>
              ${t.years ? `<span class="trap-years">📅 ${esc(t.years)}</span>` : ''}
            </div>
            <div class="trap-compare">
              <div class="trap-wrong"><strong>❌ تەڵە / هەڵە:</strong><br/>${esc(t.wrongBelief)}</div>
              <div class="trap-right"><strong>✅ ڕاستیی کتێب:</strong><br/>${esc(t.truth)}</div>
            </div>
          </div>
        `).join('')}
      `;
    } else if (state.chapterTab === 'predicted') {
      body.innerHTML = (ch.predictedQuestions || []).map((q, i) =>
        renderMcqBlock(Object.assign({ chapter: ch.id, chCode: ch.code, chColor: ch.color }, q), i + 1, state.predAnswers[q.id], `answerPred('${esc(q.id)}')`)
      ).join('');
    }
  }
  window.setChapterTab = function (tab) { state.chapterTab = tab; renderMain(); };

  /* ==================== 12. DAILY STUDY REMINDER MODAL (🔔) ==================== */
  function formatHHMM(h, m) {
    return `${String(Number(h) || 0).padStart(2, '0')}:${String(Number(m) || 0).padStart(2, '0')}`;
  }

  function getNativeBridge() {
    if (window.IOSBridge && typeof window.IOSBridge.scheduleReminder === 'function') {
      return { kind: 'ios', api: window.IOSBridge };
    }
    if (window.AndroidBridge && typeof window.AndroidBridge.scheduleReminder === 'function') {
      return { kind: 'android', api: window.AndroidBridge };
    }
    return null;
  }

  function renderReminderModal() {
    const content = document.getElementById('reminderModalContent');
    if (!content) return;
    const nativeBridge = getNativeBridge();
    const isIOS = nativeBridge && nativeBridge.kind === 'ios';
    const isAndroid = nativeBridge && nativeBridge.kind === 'android';
    const hhmm = formatHHMM(state.reminder.hour, state.reminder.minute);

    content.innerHTML = `
      <p style="margin:0 0 14px;font-size:.88rem;color:var(--text-muted)">
        کاتژمێری ڕۆژانەی خوێندنت دیاری بکە بۆ <strong>${BRAND_FULL}</strong> تا هەموو ڕۆژێک بیرت بهێنێتەوە — ١٠٠٪ ئۆفلاین و بێ ئینتەرنێت.
      </p>

      <div class="switch-row">
        <div>
          <div style="font-weight:800;font-size:.94rem">چالاککردنی بیرخەرەوەی ڕۆژانە</div>
          <div style="font-size:.77rem;color:var(--text-muted)">${state.reminder.enabled ? `چالاکە بۆ کاتژمێر ${hhmm}` : 'ئێستا ناچالاکە'}</div>
        </div>
        <label class="toggle-switch">
          <input type="checkbox" id="reminderEnableCheck" ${state.reminder.enabled ? 'checked' : ''} />
          <span class="toggle-slider"></span>
        </label>
      </div>

      <div class="filter-field" style="margin-bottom:10px">
        <label for="reminderTimeInput">کاتژمێری بیرخەرەوە (HH:MM)</label>
        <input type="time" id="reminderTimeInput" class="reminder-time-input" value="${hhmm}" />
      </div>

      <div class="preset-chips">
        <button class="btn btn-sm" onclick="setReminderPreset('07:00')">🌅 07:00 بەیانی</button>
        <button class="btn btn-sm" onclick="setReminderPreset('16:00')">☀️ 16:00 عەسر</button>
        <button class="btn btn-sm" onclick="setReminderPreset('19:00')">🌆 19:00 ئێوارە</button>
        <button class="btn btn-sm" onclick="setReminderPreset('21:00')">🌙 21:00 شەو</button>
      </div>

      <div style="display:flex;gap:10px;flex-wrap:wrap">
        <button class="btn btn-primary" style="flex:1" onclick="saveReminderSettings()">💾 پاشەکەوتکردنی بیرخەرەوە</button>
        <button class="btn" onclick="closeReminderModal()">داخستن</button>
      </div>

      <div class="reminder-status-box ${state.reminderMsg ? 'ok' : ''}">
        ${state.reminderMsg
          ? esc(state.reminderMsg)
          : (isIOS
              ? '🍎 ئەپڵیکەیشنی ئایفۆن و ئایپاد ناسرایەوە: ئاگادارکردنەوەی ڕۆژانە ڕاستەوخۆ لە سیستەمی iOS/iPadOS دادەنرێت (١٠٠٪ بێ ئینتەرنێت).'
              : isAndroid
                ? '📱 ئەپڵیکەیشنی ئەندرۆید ناسرایەوە: ئاگادارکردنەوەی ڕۆژانە ڕاستەوخۆ لە سیستەمی مۆبایلەکەتدا دادەنرێت (بێ ئینتەرنێت).'
                : '💻 دۆخی کۆمپیوتەر / وێب (ئۆفلاین): کاتژمێرە هەڵبژێردراوەکەت لە میمۆریی خۆجێیی هەڵدەگیرێت؛ لە ئەپەکانی ئایفۆن/ئایپاد و ئەندرۆیددا ئاگادارکردنەوەی ڕۆژانە خۆکارانە لێدەدات.')}
      </div>
    `;
  }

  window.openReminderModal = function () {
    state.reminderMsg = '';
    renderReminderModal();
    const m = document.getElementById('reminderModal');
    if (m) m.classList.remove('hidden');
  };
  window.closeReminderModal = function () {
    const m = document.getElementById('reminderModal');
    if (m) m.classList.add('hidden');
  };
  window.setReminderPreset = function (hhmm) {
    const inp = document.getElementById('reminderTimeInput');
    if (inp) inp.value = hhmm;
    const chk = document.getElementById('reminderEnableCheck');
    if (chk) chk.checked = true;
  };
  window.saveReminderSettings = function () {
    const chk = document.getElementById('reminderEnableCheck');
    const inp = document.getElementById('reminderTimeInput');
    const enabled = chk ? chk.checked : false;
    const val = (inp && inp.value ? inp.value : '18:00').split(':');
    const hour = Math.max(0, Math.min(23, Number(val[0]) || 0));
    const minute = Math.max(0, Math.min(59, Number(val[1]) || 0));

    state.reminder = { enabled, hour, minute };
    saveReminder();

    const hhmm = formatHHMM(hour, minute);
    const nativeBridge = getNativeBridge();
    if (nativeBridge) {
      const platformLabel = nativeBridge.kind === 'ios' ? 'ئایفۆن و ئایپاد' : 'ئەندرۆید';
      try {
        if (enabled && typeof nativeBridge.api.scheduleReminder === 'function') {
          nativeBridge.api.scheduleReminder(hour, minute);
          state.reminderMsg = `✅ بیرخەرەوەی ڕۆژانەی ${platformLabel} بۆ کاتژمێر ${hhmm} بە سەرکەوتوویی دانرا!`;
        } else if (!enabled && typeof nativeBridge.api.cancelReminder === 'function') {
          nativeBridge.api.cancelReminder();
          state.reminderMsg = `🔕 بیرخەرەوەی ڕۆژانەی ${platformLabel} هەڵوەشێنرایەوە.`;
        } else {
          state.reminderMsg = enabled ? `✅ کاتژمێر ${hhmm} هەڵگیرا.` : '🔕 بیرخەرەوە ناچالاک کرا.';
        }
      } catch (_) {
        state.reminderMsg = enabled ? `✅ کاتژمێر ${hhmm} بە شێوەی ئۆفلاین هەڵگیرا.` : '🔕 بیرخەرەوە ناچالاک کرا.';
      }
    } else {
      state.reminderMsg = enabled
        ? `✅ کاتژمێری خوێندنت (${hhmm}) بە شێوەی ئۆفلاین هەڵگیرا! لە ئەپەکانی ئایفۆن/ئایپاد و ئەندرۆیددا ڕۆژانە لەم کاتەدا ئاگادارت دەکاتەوە.`
        : '🔕 بیرخەرەوەی ڕۆژانە ناچالاک کرا و پاشەکەوت کرا.';
    }

    renderReminderModal();
    if (state.view === 'dashboard') renderMain();
  };

  /* ==================== GLOBAL SEARCH ==================== */
  function initSearch() {
    const input = document.getElementById('globalSearch');
    const drop = document.getElementById('searchDropdown');
    if (!input || !drop) return;

    function runSearch(q) {
      const term = q.trim().toLowerCase();
      if (term.length < 2) { drop.classList.add('hidden'); return; }
      const hits = [];

      getChaptersArray().forEach(ch => {
        (ch.sections || []).forEach(sec => {
          (sec.concepts || []).forEach(cp => {
            if ((cp.heading + ' ' + cp.body + ' ' + (cp.keyPoints || []).join(' ')).toLowerCase().includes(term)) {
              hits.push({ type: `${ch.code} • چەمک`, title: cp.heading, snippet: (cp.body || '').slice(0, 105), go: () => navigateTo('chapter', { chapterId: ch.id, chapterTab: 'content' }) });
            }
          });
        });
        (ch.traps || []).forEach(tr => {
          if ((tr.title + ' ' + tr.truth).toLowerCase().includes(term)) {
            hits.push({ type: `${ch.code} • تەڵە`, title: tr.title, snippet: (tr.truth || '').slice(0, 105), go: () => navigateTo('chapter', { chapterId: ch.id, chapterTab: 'traps' }) });
          }
        });
      });

      getDiagrams().forEach(d => {
        const hay = `${d.title || ''} ${d.figRef || ''} ${(d.hotspots || []).map(h => `${h.labelKu || ''} ${h.labelEn || ''}`).join(' ')}`;
        if (hay.toLowerCase().includes(term)) {
          hits.push({ type: `وێنەی HD • ${d.figRef}`, title: d.title, snippet: (d.examTip || d.subtitle || '').slice(0, 105), go: () => navigateTo('diagrams', { diagramChapter: d.chapter, diagramId: d.id }) });
        }
      });

      getMotionLabs().forEach(l => {
        const hay = `${l.title || ''} ${l.subtitle || ''}`;
        if (hay.toLowerCase().includes(term)) {
          hits.push({ type: `مۆشنگرافی • بەندی ${l.chapter}`, title: l.title, snippet: (l.subtitle || '').slice(0, 105), go: () => navigateTo('motion', { motionChapter: l.chapter, motionId: l.id }) });
        }
      });

      let wbMatches = 0;
      const wb = getWizariBank();
      for (let i = 0; i < wb.length && wbMatches < 5; i++) {
        const item = wb[i];
        const opts = item.options || {};
        const hay = `${item.question || ''} ${opts.A || ''} ${opts.B || ''} ${opts.C || ''} ${opts.D || ''}`.toLowerCase();
        if (hay.includes(term)) {
          wbMatches++;
          hits.push({
            type: `بانکی وزاری • ${item.year || `بەندی ${item.chapter}`}`,
            title: (item.question || '').slice(0, 88),
            snippet: `بەندی ${item.chapter} (${item.section || ''}) — کلیک بکە بۆ بینین لە بانکی وزاری`,
            go: () => navigateTo('wizari-bank', { wbChapter: item.chapter, wbSearch: q.trim() })
          });
        }
      }

      const top = hits.slice(0, 14);
      if (!top.length) {
        drop.innerHTML = '<div style="padding:14px;text-align:center;color:var(--text-muted);font-size:.86rem">هیچ ئەنجامێک نەدۆزرایەوە.</div>';
      } else {
        drop.innerHTML = top.map((h, i) => `
          <div class="search-item" data-idx="${i}">
            <div class="search-item-head">
              <span class="search-item-title">${esc(h.title)}</span>
              <span class="search-item-type">${esc(h.type)}</span>
            </div>
            <div class="search-item-snippet">${esc(h.snippet)}...</div>
          </div>
        `).join('');
        drop.querySelectorAll('.search-item').forEach(el => {
          el.onclick = () => {
            top[Number(el.dataset.idx)].go();
            drop.classList.add('hidden');
            input.value = '';
          };
        });
      }
      drop.classList.remove('hidden');
    }

    input.addEventListener('input', () => runSearch(input.value));
    document.addEventListener('click', (e) => {
      if (!e.target.closest('.topbar-center')) drop.classList.add('hidden');
    });
    document.addEventListener('keydown', (e) => {
      const tag = document.activeElement ? document.activeElement.tagName : '';
      if (e.key === '/' && document.activeElement !== input && tag !== 'INPUT' && tag !== 'TEXTAREA' && tag !== 'SELECT') {
        e.preventDefault(); input.focus();
      }
      if (state.view === 'flashcards' && tag !== 'INPUT' && tag !== 'TEXTAREA') {
        if (e.code === 'Space') { e.preventDefault(); flipFlashcard(); }
        if (e.key === 'ArrowLeft') stepFlashcard(1);
        if (e.key === 'ArrowRight') stepFlashcard(-1);
      }
      if (e.key === 'Escape') {
        closeModal();
        closeReminderModal();
      }
    });
  }

  /* ==================== BOOTSTRAP ==================== */
  document.addEventListener('DOMContentLoaded', () => {
    loadProgress();
    initSidebar();
    initSearch();
    updateMasteryPill();
    syncReminderDot();

    const themeBtn = document.getElementById('themeToggle');
    const syncThemeIcon = () => {
      const cur = document.documentElement.getAttribute('data-theme') || 'dark';
      if (themeBtn) themeBtn.textContent = cur === 'dark' ? '☀️' : '🌙';
    };
    syncThemeIcon();
    if (themeBtn) {
      themeBtn.onclick = () => {
        const next = (document.documentElement.getAttribute('data-theme') || 'dark') === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', next);
        saveProgress();
        syncThemeIcon();
      };
    }

    const remBtn = document.getElementById('reminderToggle');
    if (remBtn) remBtn.onclick = () => openReminderModal();

    const menuBtn = document.getElementById('menuToggle');
    if (menuBtn) menuBtn.onclick = () => window.toggleMobileMenu();

    // Native iOS/iPadOS or Android Print / PDF bridge
    if (window.IOSBridge && typeof window.IOSBridge.printPage === 'function') {
      window.print = function () { window.IOSBridge.printPage(); };
    } else if (window.AndroidBridge && typeof window.AndroidBridge.printPage === 'function') {
      window.print = function () { window.AndroidBridge.printPage(); };
    }

    navigateTo('dashboard');
  });
})();
