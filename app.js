/* 格物计划 · 前端交互
 * 纯静态、无依赖；进度与学习记录保存在浏览器 localStorage。
 */

(() => {
  'use strict';

  const STORAGE_KEY = 'gewu-study-v1';
  document.documentElement.dataset.appVersion = SITE_META.version;
  const app = document.getElementById('app');
  const stageGate = document.getElementById('stageGate');
  const searchLayer = document.getElementById('searchLayer');
  const searchInput = document.querySelector('[data-search-input]');
  const searchResults = document.getElementById('searchResults');
  const toastEl = document.getElementById('toast');
  const scrollBar = document.getElementById('scrollProgress');

  const CHAPTER_MAP = Object.fromEntries(CHAPTERS.map((chapter) => [chapter.id, chapter]));
  const STAGE_INDEX = Object.fromEntries(STAGES.map((stage, index) => [stage.key, index]));
  const QUESTION_MAP = Object.fromEntries(QUESTIONS.map((question) => [question.id, question]));
  const FLASHCARD_MAP = Object.fromEntries(FLASHCARDS.map((card) => [card.id, card]));
  const SUBJECT_VALUES = new Set(['all', ...SUBJECT_KEYS]);

  const state = {
    storage: loadStorage(),
    lastPath: null,
    animateReveal: true,
    knowledgeTab: 'notes',
    knowledgeChapterContext: null,
    knowledgeFilter: 'all',
    knowledgeQuery: '',
    reciteQuery: '',
    formulaQuery: '',
    formulaSubject: 'all',
    quiz: null,
    cards: null,
    searchQuery: '',
    searchOpen: false,
    stageGateOpen: false,
    stageGateMandatory: false,
  };

  /* ───────────────────────────── 基础工具 ───────────────────────────── */

  function pad(value, length = 2) {
    return String(value).padStart(length, '0');
  }

  function escapeHtml(value = '') {
    return String(value).replace(/[&<>"']/g, (char) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
    })[char]);
  }

  function normalize(value = '') {
    return String(value).toLowerCase().replace(/\s+/g, '');
  }

  function formatNumber(value) {
    return Number(value).toLocaleString('zh-CN');
  }

  function highlight(text, query) {
    const safe = escapeHtml(text);
    const term = query.trim();
    if (!term) return safe;
    const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return safe.replace(new RegExp(`(${escaped})`, 'gi'), '<mark>$1</mark>');
  }

  function shuffle(items) {
    const copy = [...items];
    for (let index = copy.length - 1; index > 0; index -= 1) {
      const swapIndex = Math.floor(Math.random() * (index + 1));
      [copy[index], copy[swapIndex]] = [copy[swapIndex], copy[index]];
    }
    return copy;
  }

  const ICONS = {
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.6-3.6"/>',
    arrowRight: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    arrowLeft: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
    arrowUpRight: '<path d="M7 17 17 7M8 7h9v9"/>',
    chevronRight: '<path d="m9 18 6-6-6-6"/>',
    chevronLeft: '<path d="m15 18-6-6 6-6"/>',
    chevronDown: '<path d="m6 9 6 6 6-6"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    spark: '<path d="m12 2 1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8Z"/>',
    book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5v14Z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/>',
    cards: '<rect x="4" y="6" width="13" height="15" rx="2"/><path d="M8 2h12v15"/>',
    sigma: '<path d="M18 4H6l6 8-6 8h12"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>',
    compass: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-7 2-2 5 7-2 2-5Z"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    refresh: '<path d="M20 11a8 8 0 0 0-14.5-4M4 5v4h4M4 13a8 8 0 0 0 14.5 4M20 19v-4h-4"/>',
    flag: '<path d="M5 22V4M5 4h11l-2 4 2 4H5"/>',
    target: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>',
    alert: '<path d="M12 3 2.5 20h19L12 3Z"/><path d="M12 9v5M12 17h.01"/>',
    printer: '<path d="M6 9V3h12v6M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>',
    rotate: '<path d="M21 12a9 9 0 1 1-3-6.7M21 3v6h-6"/>',
    barChart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    shield: '<path d="M12 3 4 6v6c0 5 3.4 8 8 9 4.6-1 8-4 8-9V6l-8-3Z"/><path d="m9 12 2 2 4-4"/>',
    message: '<path d="M21 12a8 8 0 0 1-8 8H5l-2 2V12a8 8 0 0 1 8-8h2a8 8 0 0 1 8 8Z"/><path d="M8 12h.01M12 12h.01M16 12h.01"/>',
    physics: '<circle cx="12" cy="12" r="2" fill="currentColor" stroke="none"/><ellipse cx="12" cy="12" rx="9.5" ry="3.7"/><ellipse cx="12" cy="12" rx="9.5" ry="3.7" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9.5" ry="3.7" transform="rotate(120 12 12)"/>',
    chemistry: '<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4a2 2 0 0 0 1.8-3l-5-9V3"/><path d="M7.5 15h9"/>',
    biology: '<path d="M20 4C10 4 4 8 4 15c0 3 2 5 5 5 7 0 11-6 11-16Z"/><path d="M4 20c4-5 8-8 13-10"/>',
    math: '<path d="M4 6h16M4 12h16M4 18h8"/><circle cx="18" cy="17" r="2.5"/><path d="M18 14.5V13M18 21v-1.5M21 17h1.5M13.5 17H15"/>',
    chinese: '<path d="M5 4h14v16H5z"/><path d="M8 8h8M8 12h8M8 16h5"/>',
    english: '<path d="M4 6h16v12H4z"/><path d="M7 10h4M7 14h7"/>',
  };

  function icon(name, className = '') {
    return `<svg class="icon ${className}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ICONS.spark}</svg>`;
  }

  /* ───────────────────────────── 本地记录 ───────────────────────────── */

  function defaultStorage() {
    return {
      mastered: {},
      cardsKnown: {},
      quiz: { answered: 0, correct: 0, wrong: [], sessions: 0 },
      tasks: {},
      stage: null,
    };
  }

  function loadStorage() {
    const fallback = defaultStorage();
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object') return fallback;
      return {
        mastered: parsed.mastered && typeof parsed.mastered === 'object' ? parsed.mastered : {},
        cardsKnown: parsed.cardsKnown && typeof parsed.cardsKnown === 'object' ? parsed.cardsKnown : {},
        quiz: {
          answered: Number(parsed.quiz && parsed.quiz.answered) || 0,
          correct: Number(parsed.quiz && parsed.quiz.correct) || 0,
          wrong: Array.isArray(parsed.quiz && parsed.quiz.wrong) ? parsed.quiz.wrong.filter((id) => QUESTION_MAP[id]) : [],
          sessions: Number(parsed.quiz && parsed.quiz.sessions) || 0,
        },
        tasks: parsed.tasks && typeof parsed.tasks === 'object' ? parsed.tasks : {},
        stage: STAGE_KEYS.includes(parsed.stage) ? parsed.stage : null,
      };
    } catch (error) {
      return fallback;
    }
  }

  function saveStorage() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state.storage));
    } catch (error) {
      /* 本地存储不可用时，页面仍然可以继续浏览。 */
    }
  }

  function todayKey() {
    const now = new Date();
    return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
  }

  function dayOfYear() {
    const now = new Date();
    const start = new Date(now.getFullYear(), 0, 0);
    return Math.floor((now - start) / 86400000);
  }

  function getGaokaoInfo() {
    const now = new Date();
    let year = now.getFullYear();
    let date = new Date(year, 5, 7, 9, 0, 0);
    if (now > date) {
      year += 1;
      date = new Date(year, 5, 7, 9, 0, 0);
    }
    const days = Math.max(0, Math.ceil((date - now) / 86400000));
    return { year, date, days };
  }

  function formatDate(date, withWeekday = true) {
    const months = date.getMonth() + 1;
    const days = date.getDate();
    if (!withWeekday) return `${months} 月 ${days} 日`;
    const weekdays = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'];
    return `${months} 月 ${days} 日 · ${weekdays[date.getDay()]}`;
  }

  function getMasteredCount(subject) {
    return getStageChapters(subject).filter((chapter) => state.storage.mastered[chapter.id]).length;
  }

  function getCardKnownCount(subject) {
    return getStageCards(subject).filter((card) => state.storage.cardsKnown[card.id]).length;
  }

  function getAccuracy() {
    if (!state.storage.quiz.answered) return null;
    return Math.round((state.storage.quiz.correct / state.storage.quiz.answered) * 100);
  }

  function addWrong(questionId) {
    if (!state.storage.quiz.wrong.includes(questionId)) {
      state.storage.quiz.wrong.push(questionId);
    }
  }

  function removeWrong(questionId) {
    state.storage.quiz.wrong = state.storage.quiz.wrong.filter((id) => id !== questionId);
  }

  function getSelectedStage() {
    return STAGES.find((stage) => stage.key === state.storage.stage) || null;
  }

  function getSelectedStageIndex() {
    return state.storage.stage ? STAGE_INDEX[state.storage.stage] : -1;
  }

  function itemStages(item) {
    if (!item) return null;
    if (Array.isArray(item.stages) && item.stages.length) return item.stages;
    return item.stage ? [item.stage] : null;
  }

  function matchesSelectedStage(item) {
    const selectedIndex = getSelectedStageIndex();
    if (selectedIndex < 0) return true;
    const stages = itemStages(item);
    if (!stages) return true;
    return stages.some((key) => STAGE_INDEX[key] !== undefined && STAGE_INDEX[key] <= selectedIndex);
  }

  function getStageChapters(subject = null) {
    return CHAPTERS.filter((chapter) => (!subject || chapter.subject === subject) && matchesSelectedStage(chapter));
  }

  function questionChapter(question) {
    return question && question.chapterId ? CHAPTER_MAP[question.chapterId] : null;
  }

  function questionMatchesStage(question) {
    const chapter = questionChapter(question);
    return chapter ? matchesSelectedStage(chapter) : matchesSelectedStage(question);
  }

  function getStageQuestions(subject = null, chapterId = null) {
    return QUESTIONS.filter((question) => {
      if (subject && subject !== 'all' && question.subject !== subject) return false;
      if (chapterId && question.chapterId !== chapterId) return false;
      return questionMatchesStage(question);
    });
  }

  function getStageCards(subject = null) {
    return FLASHCARDS.filter((card) => {
      if (subject && subject !== 'all' && card.subject !== subject) return false;
      const chapter = card.chapterId ? CHAPTER_MAP[card.chapterId] : null;
      return chapter ? matchesSelectedStage(chapter) : matchesSelectedStage(card);
    });
  }

  function getStageFormulas(subject = null) {
    return FORMULAS.filter((formula) => {
      if (subject && subject !== 'all' && formula.subject !== subject) return false;
      return matchesSelectedStage(formula);
    });
  }

  function getStageWrongQuestions() {
    return getStageQuestions().filter((question) => state.storage.quiz.wrong.includes(question.id));
  }

  function getStageLabel(stages = null) {
    const list = stages || (state.storage.stage ? [state.storage.stage] : []);
    if (!list.length) return '未选择学段';
    const labels = STAGES.filter((stage) => list.includes(stage.key)).map((stage) => stage.label);
    return labels.join(' / ');
  }

  function getSubjectModuleTotal(subject = null) {
    return getStageChapters(subject).length;
  }

  function getQuestionKindLabel(question) {
    return question && question.kind === 'exam' ? '高考真题' : '原创演练';
  }

  function markChapter(chapterId) {
    if (state.storage.mastered[chapterId]) {
      delete state.storage.mastered[chapterId];
      saveStorage();
      toast('已取消掌握标记');
    } else {
      state.storage.mastered[chapterId] = new Date().toISOString();
      saveStorage();
      toast('已标记掌握，继续保持');
    }
  }

  function updateStageUI() {
    const stage = getSelectedStage();
    const label = document.getElementById('headerStageLabel');
    const switchButton = document.getElementById('stageSwitch');
    if (label) label.textContent = stage ? stage.label : '未选择';
    if (switchButton) {
      switchButton.setAttribute('aria-expanded', state.stageGateOpen ? 'true' : 'false');
      switchButton.setAttribute('title', stage ? `当前学段：${stage.label}，点击切换` : '选择学段');
    }
    if (!stageGate) return;
    stageGate.querySelectorAll('[data-action="select-stage"]').forEach((button) => {
      const active = button.dataset.stage === state.storage.stage;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    const close = stageGate.querySelector('.stage-gate-close');
    if (close) close.hidden = state.stageGateMandatory;
  }

  function openStageGate({ mandatory = false } = {}) {
    if (!stageGate) return;
    if (state.searchOpen) closeSearch();
    state.stageGateOpen = true;
    state.stageGateMandatory = mandatory;
    stageGate.hidden = false;
    stageGate.setAttribute('aria-hidden', 'false');
    stageGate.classList.toggle('is-mandatory', mandatory);
    document.body.classList.add('stage-open');
    const switchButton = document.getElementById('stageSwitch');
    if (switchButton) switchButton.setAttribute('aria-expanded', 'true');
    updateStageUI();
    const focusTarget = stageGate.querySelector('[data-action="select-stage"].is-active')
      || stageGate.querySelector('[data-action="select-stage"]');
    if (focusTarget) focusTarget.focus();
  }

  function closeStageGate(force = false) {
    if (!stageGate || !state.stageGateOpen) return;
    if (state.stageGateMandatory && !force) return;
    state.stageGateOpen = false;
    state.stageGateMandatory = false;
    stageGate.hidden = true;
    stageGate.setAttribute('aria-hidden', 'true');
    stageGate.classList.remove('is-mandatory');
    document.body.classList.remove('stage-open');
    const switchButton = document.getElementById('stageSwitch');
    if (switchButton) switchButton.setAttribute('aria-expanded', 'false');
    updateStageUI();
  }

  function chooseStage(stageKey) {
    if (!STAGE_KEYS.includes(stageKey)) return;
    const changed = state.storage.stage !== stageKey;
    state.storage.stage = stageKey;
    saveStorage();
    state.quiz = null;
    state.cards = null;
    state.knowledgeChapterContext = null;
    state.knowledgeTab = 'notes';
    closeStageGate(true);
    render();
    if (changed) {
      const stage = getSelectedStage();
      toast(`已切换到${stage ? stage.label : ''}学段`);
    }
  }

  /* ───────────────────────────── 路由 ───────────────────────────── */

  function renderSiteNavigation() {
    const mainNav = document.getElementById('mainNav');
    const footerNav = document.getElementById('footerNav');
    if (mainNav) {
      mainNav.innerHTML = NAV_ITEMS
        .map((item) => `<a class="nav-link" href="${item.href}" data-nav="${item.key}">${item.label}</a>`)
        .join('');
    }
    if (footerNav) {
      footerNav.innerHTML = NAV_ITEMS
        .map((item) => `<a href="${item.href}">${item.label}</a>`)
        .join('');
    }
  }

  function parseHash() {
    const raw = window.location.hash.replace(/^#\/?/, '');
    const [rawPath, rawQuery = ''] = raw.split('?');
    const path = rawPath.replace(/\/$/, '') || 'home';
    return { path, params: new URLSearchParams(rawQuery), key: raw };
  }

  function routeHref(path, params = {}) {
    const search = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') search.set(key, value);
    });
    const query = search.toString();
    return `#/${path}${query ? `?${query}` : ''}`;
  }

  function titleForPath(path) {
    return {
      home: `${SITE_META.name}｜${SITE_META.tagline}`,
      knowledge: `知识库｜${SITE_META.name}`,
      recite: `必背篇目｜${SITE_META.name}`,
      practice: `刷题｜${SITE_META.name}`,
      cards: `回忆卡｜${SITE_META.name}`,
      formulas: `公式速查｜${SITE_META.name}`,
      plan: `复习计划｜${SITE_META.name}`,
      extras: `补给站｜${SITE_META.name}`,
    }[path] || SITE_META.name;
  }

  function render() {
    const route = parseHash();
    const allowed = ['home', 'knowledge', 'recite', 'practice', 'cards', 'formulas', 'plan', 'extras'];
    const nextPath = allowed.includes(route.path) ? route.path : 'home';
    const pathChanged = state.lastPath !== nextPath;

    if (pathChanged) {
      if (state.lastPath === 'practice') state.quiz = null;
      if (state.lastPath === 'cards') state.cards = null;
      if (state.lastPath === 'knowledge') state.knowledgeQuery = '';
      if (state.lastPath === 'recite') state.reciteQuery = '';
      if (state.lastPath === 'formulas') state.formulaQuery = '';
    }
    state.animateReveal = pathChanged;

    const renderers = {
      home: renderHome,
      knowledge: () => renderKnowledge(route.params),
      recite: () => renderRecite(route.params),
      practice: () => renderPractice(route.params),
      cards: () => renderCards(route.params),
      formulas: () => renderFormulas(route.params),
      plan: renderPlan,
      extras: () => renderExtras(route.params),
    };

    app.innerHTML = renderers[nextPath]();
    document.body.dataset.route = nextPath;
    document.title = titleForPath(nextPath);

    if (pathChanged) {
      window.scrollTo({ top: 0, behavior: 'auto' });
      closeSearch();
    }
    state.lastPath = nextPath;

    afterRender(pathChanged);
  }

  function afterRender(animate) {
    if (!animate) {
      app.querySelectorAll('.reveal').forEach((element) => element.classList.add('is-visible'));
    } else {
      initReveal();
    }
    updateHeaderState();
    updateStageUI();
    updateScrollProgress();
    syncSearchShortcuts();
    if (animate) centerActiveNav();
    if (state.reciteReaderScroll && document.body.dataset.route === 'recite') {
      state.reciteReaderScroll = false;
      if (window.matchMedia && window.matchMedia('(max-width: 760px)').matches) {
        const reader = document.getElementById('reciteReader');
        if (reader) reader.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }

  function initReveal() {
    const items = app.querySelectorAll('.reveal:not(.is-visible)');
    if (!items.length) return;
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) {
      items.forEach((item) => item.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
    items.forEach((item) => observer.observe(item));
  }

  function updateHeaderState() {
    const scrolled = window.scrollY > 10;
    const header = document.getElementById('siteHeader');
    if (header) header.classList.toggle('is-scrolled', scrolled);

    const activePath = document.body.dataset.route;
    document.querySelectorAll('[data-nav]').forEach((link) => {
      const isActive = link.dataset.nav === activePath;
      link.classList.toggle('is-active', isActive);
      if (isActive) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
  }

  function centerActiveNav() {
    const nav = document.getElementById('mainNav');
    if (!nav) return;
    const active = nav.querySelector('.nav-link.is-active');
    if (!active) return;
    if (!window.matchMedia || !window.matchMedia('(max-width: 1040px)').matches) return;
    const left = active.offsetLeft - (nav.clientWidth - active.offsetWidth) / 2;
    nav.scrollTo({ left: Math.max(0, left), behavior: 'auto' });
  }

  function updateScrollProgress() {
    if (!scrollBar) return;
    const height = document.documentElement.scrollHeight - window.innerHeight;
    const progress = height > 0 ? Math.min(1, Math.max(0, window.scrollY / height)) : 0;
    scrollBar.style.transform = `scaleX(${progress})`;
  }

  function openSearch() {
    if (!searchLayer || state.stageGateOpen) return;
    state.searchOpen = true;
    searchLayer.hidden = false;
    searchLayer.setAttribute('aria-hidden', 'false');
    document.body.classList.add('search-open');
    const searchButton = document.querySelector('[data-action="open-search"]');
    if (searchButton) searchButton.setAttribute('aria-expanded', 'true');
    if (searchInput) {
      searchInput.value = state.searchQuery;
      window.requestAnimationFrame(() => {
        searchInput.focus();
        searchInput.select();
      });
    }
    updateSearchResults();
  }

  function closeSearch() {
    if (!searchLayer) return;
    state.searchOpen = false;
    searchLayer.hidden = true;
    searchLayer.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('search-open');
    const searchButton = document.querySelector('[data-action="open-search"]');
    if (searchButton) searchButton.setAttribute('aria-expanded', 'false');
  }

  /* ───────────────────────────── 提示 ───────────────────────────── */

  let toastTimer = null;
  function toast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toastEl.classList.remove('is-visible'), 2200);
  }

  /* ───────────────────────────── 首页 ───────────────────────────── */

  function renderHome() {
    const exam = getGaokaoInfo();
    const now = new Date();
    const stage = getSelectedStage();
    const stageChapters = getStageChapters();
    const stageQuestions = getStageQuestions();
    const stageCards = getStageCards();
    const tasks = getDailyRouteTasks();
    const doneToday = tasks.filter((task) => task.done).length;
    const mastered = stageChapters.filter((chapter) => state.storage.mastered[chapter.id]).length;
    const masteredPercent = stageChapters.length ? Math.round((mastered / stageChapters.length) * 100) : 0;
    const accuracy = getAccuracy();
    const wrongCount = getStageWrongQuestions().length;
    const cardsKnown = getCardKnownCount();

    const featured = getFeaturedChapters();
    const tickerItems = [
      'F = ma', 'N₂ + 3H₂ ⇌ 2NH₃', 'DNA → RNA → 蛋白质', 'v = v₀ + at',
      'f(x) = sin x', 'aₙ = a₁ + (n−1)d', '过去分词 · done', '虚拟语气 · were',
      'Ksp', '光合作用', '动量守恒', '元素周期律', '细胞呼吸', '电磁感应',
    ];

    return `
      <section class="hero">
        <div class="container hero-grid">
          <div class="hero-copy">
            <p class="eyebrow reveal">GAOKAO · SIX SUBJECTS${stage ? ` · ${stage.label}` : ''}</p>
            <h1 class="hero-title reveal">把物化生，<br><span class="hero-highlight">学成你的底气。</span></h1>
            <p class="hero-lead reveal">${stage ? `${stage.label}学段，` : ''}物化生是主线，语数英是底盘。六科知识按“读知识、做练习、再回忆”的路径编排，每天一点，持续向前。</p>
            <div class="hero-actions reveal">
              <button class="btn btn-primary" type="button" data-action="scroll-to" data-target="today">开始今日路线 ${icon('arrowRight')}</button>
              <a class="btn btn-ghost" href="#/knowledge">进入知识库 ${icon('arrowUpRight')}</a>
            </div>
            <div class="hero-stats reveal">
              <div class="hero-stat"><strong>${stageChapters.length}</strong><span>核心模块</span></div>
              <div class="hero-stat"><strong>${stageQuestions.length}</strong><span>练习题目</span></div>
              <div class="hero-stat"><strong>${stageCards.length}</strong><span>回忆卡片</span></div>
            </div>
            <p class="hero-source reveal">${stage ? `当前学段：${stage.label}。` : ''}基于九科资料库 · 聚焦 ${SITE_META.subjectCount} 科 · ${SITE_META.sourceCount} 份资料 · ${formatNumber(SITE_META.sourcePages)} 页重新编排</p>
          </div>
          <div class="hero-art reveal" aria-label="格物计划学习台视觉">
            <div class="venn-stage" aria-hidden="true">
              <span class="venn-orbit orbit-a"></span>
              <span class="venn-orbit orbit-b"></span>
              <span class="venn-orbit orbit-c"></span>
              <div class="venn-circle venn-physics"><span class="venn-index">01</span><span class="venn-char">物</span><span class="venn-label">PHYSICS</span></div>
              <div class="venn-circle venn-chemistry"><span class="venn-index">02</span><span class="venn-char">化</span><span class="venn-label">CHEMISTRY</span></div>
              <div class="venn-circle venn-biology"><span class="venn-index">03</span><span class="venn-char">生</span><span class="venn-label">BIOLOGY</span></div>
              <div class="venn-core"><span>物化生</span><small>ONE SYSTEM</small></div>
              <span class="formula-tag tag-a">F = ma</span>
              <span class="formula-tag tag-b">ΔH &lt; 0</span>
              <span class="formula-tag tag-c">DNA → RNA</span>
            </div>
            <div class="countdown-card">
              <span class="countdown-kicker">距离 ${exam.year} 高考</span>
              <div class="countdown-value"><strong>${exam.days}</strong><span>天</span></div>
              <span class="countdown-foot">${exam.year} 年 6 月 7 日</span>
            </div>
            <div class="hero-note">今天，先把一个模块弄懂。</div>
          </div>
        </div>
        <div class="ticker" aria-hidden="true">
          <div class="ticker-track">
            ${Array(2).fill(tickerItems.map((item) => `<span class="ticker-item">${item}</span>`).join('<span class="ticker-dot">✦</span>')).join('')}
          </div>
        </div>
      </section>

      <section class="section today-section" id="today">
        <div class="container">
          <div class="section-head reveal">
            <div>
              <p class="kicker">TODAY'S ROUTE</p>
              <h2 class="section-title">今天，先做这三件事。</h2>
            </div>
            <p class="section-desc">任务会按日期轮换，六科交替出场。完成一项，点一下左边的小方框。</p>
          </div>
          <div class="today-layout">
            <div class="today-board reveal">
              <div class="board-head">
                <div>
                  <p class="board-date">${formatDate(now)}</p>
                  <p class="board-progress-label">今日进度 · ${doneToday} / ${tasks.length}</p>
                </div>
                <a class="text-link" href="#/plan">查看复习计划 ${icon('arrowRight')}</a>
              </div>
              <div class="board-progress"><i style="width:${(doneToday / tasks.length) * 100}%"></i></div>
              <div class="today-tasks">
                ${tasks.map((task, index) => renderTaskRow(task, index)).join('')}
              </div>
              <p class="board-foot">${doneToday === tasks.length ? '今天的路线已完成。去走一走，让脑子消化一下。' : '不必贪多。把这三件事做完，就是有效的一天。'}</p>
            </div>
            <aside class="progress-board reveal">
              <div class="progress-top">
                <div class="progress-ring" style="--progress:${masteredPercent * 3.6}deg">
                  <div class="ring-inner"><strong>${masteredPercent}%</strong><span>总体掌握</span></div>
                </div>
                <div class="progress-copy">
                  <p class="kicker">YOUR MAP</p>
                  <h3 class="progress-title">进度不是排名，是地图。</h3>
                  <p class="progress-desc">已掌握 <strong>${mastered}</strong> / ${stageChapters.length} 个模块。先点亮一个，再点亮下一个。</p>
                </div>
              </div>
              <div class="subject-progress-list">
                ${SUBJECT_KEYS.map((key) => renderSubjectProgressRow(key)).join('')}
              </div>
              <div class="progress-mini">
                <div class="mini-stat"><span class="mini-value">${state.storage.quiz.answered}</span><span class="mini-label">累计作答</span></div>
                <div class="mini-stat"><span class="mini-value">${accuracy === null ? '—' : `${accuracy}%`}</span><span class="mini-label">正确率</span></div>
                <div class="mini-stat"><span class="mini-value">${cardsKnown}/${stageCards.length}</span><span class="mini-label">卡片掌握</span></div>
              </div>
              ${wrongCount ? `<a class="wrong-shortcut" href="#/practice?wrong=1&start=1">${icon('rotate')} 错题本里还有 ${wrongCount} 题待回炉</a>` : ''}
            </aside>
          </div>
        </div>
      </section>

      <section class="section subjects-section">
        <div class="container">
          <div class="section-head reveal">
            <div>
              <p class="kicker">SIX SUBJECTS</p>
              <h2 class="section-title">六科，各有各的秩序。</h2>
            </div>
            <p class="section-desc">物化生是主场，语数英是底盘。按你的学段，把每一科放回它该在的位置。</p>
          </div>
          <div class="subject-grid">
            ${SUBJECT_ORDER.map((key) => renderSubjectCard(key)).join('')}
          </div>
        </div>
      </section>

      <section class="section featured-section">
        <div class="container">
          <div class="section-head reveal">
            <div>
              <p class="kicker">START HERE</p>
              <h2 class="section-title">当前学段，先啃这三块。</h2>
            </div>
            <p class="section-desc">如果不知道从哪里开始，就从这三块内容进入。每个模块都配了易错清单和一道典例。</p>
          </div>
          <div class="feature-grid">
            ${featured.map((chapter) => renderFeatureCard(chapter)).join('')}
          </div>
        </div>
      </section>

      <section class="method-section">
        <div class="container method-inner">
          <div class="method-copy reveal">
            <p class="kicker kicker-light">THE METHOD</p>
            <h2 class="method-title">不是刷得更多，<br>是弄懂同一类。</h2>
            <p class="method-quote">“把不会的题，变成下一次会做的动作。”</p>
          </div>
          <div class="method-grid">
            <article class="method-item reveal">
              <span class="method-num">01</span>
              <h3>先搭骨架</h3>
              <p>每个模块先回答三个问题：研究什么？核心量是什么？常用关系是什么？</p>
            </article>
            <article class="method-item reveal">
              <span class="method-num">02</span>
              <h3>用题反查</h3>
              <p>每道错题只追一个原因：概念不清、模型不熟、计算失误，还是审题漏条件。</p>
            </article>
            <article class="method-item reveal">
              <span class="method-num">03</span>
              <h3>错题只记动作</h3>
              <p>不抄整道题，只记“触发条件 + 正确动作”。下次看到同类信号，就知道手往哪走。</p>
            </article>
            <article class="method-item reveal">
              <span class="method-num">04</span>
              <h3>给记忆留间隔</h3>
              <p>当天、3 天后、7 天后各回看一次。用卡片主动回忆，比反复阅读更容易留下痕迹。</p>
            </article>
          </div>
        </div>
      </section>

      <section class="section extras-cta-section">
        <div class="container">
          <div class="extras-panel reveal">
            <div class="extras-copy">
              <p class="kicker">BEYOND THE THREE</p>
              <h2>物化生是主线，<br>语数外是底盘。</h2>
              <p>别让三科的努力，被公共科的短板拖住。顺手备一份公式、篇目和句型，放在零碎时间里。</p>
              <a class="btn btn-primary" href="#/extras">打开补给站 ${icon('arrowRight')}</a>
            </div>
            <div class="extras-visual" aria-hidden="true">
              <div class="mini-sheet sheet-math"><span>MATH</span><strong>公式速查</strong><small>函数 · 三角 · 数列</small></div>
              <div class="mini-sheet sheet-chinese"><span>CHINESE</span><strong>必背篇目</strong><small>72 篇阅读库</small></div>
              <div class="mini-sheet sheet-english"><span>ENGLISH</span><strong>写作句型</strong><small>15 个骨架</small></div>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function getFeaturedChapters() {
    const stageKey = state.storage.stage || 'g1';
    const preferredByStage = {
      g1: ['p2', 'c1', 'b1'],
      g2: ['p4', 'c5', 'b5'],
      g3: ['p7', 'c6', 'b7'],
    };
    const preferred = (preferredByStage[stageKey] || preferredByStage.g1)
      .map((id) => CHAPTER_MAP[id])
      .filter((chapter) => chapter && matchesSelectedStage(chapter));
    const remaining = getStageChapters().filter((chapter) => !preferred.includes(chapter));
    return [...preferred, ...remaining].slice(0, 3);
  }

  function taskStorageKey(index) {
    return `${state.storage.stage || 'none'}-${index}`;
  }

  function getDailyRouteTasks() {
    const seed = dayOfYear();
    const types = ['read', 'practice', 'cards'];
    const subjectCandidates = SUBJECT_KEYS.filter((key) => getStageChapters(key).length);
    const tasks = [];
    for (let index = 0; index < 3; index += 1) {
      const subjectKey = subjectCandidates[(seed + index) % subjectCandidates.length] || SUBJECT_KEYS[0];
      const subject = SUBJECTS[subjectKey];
      let type = types[(seed + index) % types.length];
      const chapters = getStageChapters(subjectKey);
      if (type === 'cards' && !getStageCards(subjectKey).length) type = 'read';
      if (type === 'practice' && !getStageQuestions(subjectKey).length) type = 'read';
      const chapter = chapters[(seed + index) % chapters.length];
      const route = ROUTE_TYPES[type];
      let title = '';
      let href = '';
      let meta = '';
      if (type === 'read') {
        title = `精读「${chapter.title}」`;
        href = routeHref('knowledge', { subject: subjectKey, chapter: chapter.id });
        meta = `${route.meta} · ${route.time}`;
      } else if (type === 'practice') {
        title = `练 5 道${subject.name}题`;
        href = routeHref('practice', { subject: subjectKey, count: 5, start: 1 });
        meta = `${route.meta} · ${route.time}`;
      } else if (type === 'cards') {
        title = `过一组${subject.name}卡片`;
        href = routeHref('cards', { subject: subjectKey });
        meta = `${route.meta} · ${route.time}`;
      }
      tasks.push({
        index,
        subjectKey,
        subject,
        type,
        typeLabel: route.label,
        title,
        href,
        meta,
        done: Boolean(state.storage.tasks[todayKey()] && state.storage.tasks[todayKey()][taskStorageKey(index)]),
      });
    }
    return tasks;
  }

  function renderTaskRow(task, index) {
    return `
      <div class="task-row ${task.done ? 'is-done' : ''} subject-${task.subjectKey}">
        <button class="task-check" type="button" data-action="toggle-task" data-index="${index}" aria-label="${task.done ? '取消完成' : '标记完成'}：${escapeHtml(task.title)}" aria-pressed="${task.done}">
          ${icon('check')}
        </button>
        <div class="task-main">
          <div class="task-subject-line"><span class="subject-dot"></span><span class="task-subject">${task.subject.name} · ${task.typeLabel}</span></div>
          <a class="task-title" href="${task.href}">${task.title}</a>
          <span class="task-meta">${task.meta}</span>
        </div>
        <a class="task-go" href="${task.href}" aria-label="开始：${escapeHtml(task.title)}">${icon('arrowUpRight')}</a>
      </div>
    `;
  }

  function renderSubjectProgressRow(subjectKey) {
    const subject = SUBJECTS[subjectKey];
    const done = getMasteredCount(subjectKey);
    const total = getSubjectModuleTotal(subjectKey);
    const percent = total ? Math.round((done / total) * 100) : 0;
    return `
      <a class="subject-progress-row subject-${subjectKey}" href="${routeHref('knowledge', { subject: subjectKey })}">
        <span class="sp-label"><span class="sp-dot"></span>${subject.name}</span>
        <span class="sp-bar"><i style="width:${percent}%"></i></span>
        <span class="sp-count">${done}/${total}</span>
      </a>
    `;
  }

  function renderSubjectCard(subjectKey) {
    const subject = SUBJECTS[subjectKey];
    const done = getMasteredCount(subjectKey);
    const total = getSubjectModuleTotal(subjectKey);
    const percent = total ? Math.round((done / total) * 100) : 0;
    return `
      <article class="subject-card subject-${subjectKey} reveal">
        <div class="subject-top">
          <span class="subject-code">${subject.order} / ${subject.en}</span>
          <span class="subject-icon">${icon(subjectKey)}</span>
        </div>
        <span class="subject-char" aria-hidden="true">${subject.char}</span>
        <div class="subject-content">
          <p class="subject-tags">${subject.tags.join(' · ')}</p>
          <h3 class="subject-name">${subject.name}</h3>
          <p class="subject-headline">${subject.headline}</p>
          <p class="subject-blurb">${subject.blurb}</p>
        </div>
        <div class="subject-footer">
          <div class="subject-progress">
            <span class="subject-progress-label">模块掌握 ${done}/${total}</span>
            <span class="subject-progress-bar"><i style="width:${percent}%"></i></span>
          </div>
          <a class="subject-enter" href="${routeHref('knowledge', { subject: subjectKey })}">进入${subject.name} ${icon('arrowUpRight')}</a>
        </div>
      </article>
    `;
  }

  function renderFeatureCard(chapter) {
    const subject = SUBJECTS[chapter.subject];
    const related = QUESTIONS.filter((question) => question.chapterId === chapter.id);
    return `
      <article class="feature-card subject-${chapter.subject} reveal">
        <div class="feature-top">
          <span class="feature-code">${subject.code} · ${pad(chapter.no)}</span>
          <span class="feature-tag">${chapter.tag}</span>
        </div>
        <h3 class="feature-title"><a href="${routeHref('knowledge', { subject: chapter.subject, chapter: chapter.id })}">${chapter.title}</a></h3>
        <p class="feature-desc">${chapter.subtitle}</p>
        <div class="feature-tags">
          ${chapter.keywords.slice(0, 3).map((keyword) => `<span>${keyword}</span>`).join('')}
        </div>
        <div class="feature-foot">
          <span>${chapter.concepts.length} 张知识卡 · ${related.length} 道练习</span>
          <a class="feature-link" href="${routeHref('knowledge', { subject: chapter.subject, chapter: chapter.id })}" aria-label="打开模块：${escapeHtml(chapter.title)}">${icon('arrowUpRight')}</a>
        </div>
      </article>
    `;
  }

  /* ───────────────────────────── 知识库 ───────────────────────────── */

  function renderKnowledge(params) {
    const stage = getSelectedStage();
    const stageChapters = getStageChapters();
    let filter = params.get('subject') || 'all';
    if (!SUBJECT_VALUES.has(filter)) filter = 'all';
    let chapter = CHAPTER_MAP[params.get('chapter')] || null;
    if (chapter && !matchesSelectedStage(chapter)) chapter = null;
    if (chapter && filter !== 'all' && chapter.subject !== filter) {
      filter = chapter.subject;
    }
    if (!chapter) {
      const pool = filter === 'all' ? stageChapters : stageChapters.filter((item) => item.subject === filter);
      chapter = pool[0] || stageChapters[0] || CHAPTERS[0];
    }
    if (!chapter) {
      return `<section class="page-head knowledge-head"><div class="container"><nav class="breadcrumbs" aria-label="面包屑"><a href="#/">首页</a><span>/</span><span>知识库</span></nav><div class="page-head-row"><div><p class="kicker">KNOWLEDGE BASE</p><h1 class="page-title">把知识，放回它该在的位置。</h1></div><p class="page-lead">当前学段暂时没有可用模块。</p></div></div></section>`;
    }
    state.knowledgeFilter = filter;
    state.knowledgeQuery = params.get('q') || state.knowledgeQuery || '';

    if (state.knowledgeChapterContext !== chapter.id) {
      state.knowledgeTab = 'notes';
      state.knowledgeChapterContext = chapter.id;
    }

    const siblings = getStageChapters(chapter.subject);
    const siblingIndex = siblings.findIndex((item) => item.id === chapter.id);
    const prevChapter = siblings[siblingIndex - 1] || null;
    const nextChapter = siblings[siblingIndex + 1] || null;
    const related = getStageQuestions(chapter.subject, chapter.id);
    const exerciseLimit = related.length > 15 ? 12 : null;
    const subject = SUBJECTS[chapter.subject];
    const isMastered = Boolean(state.storage.mastered[chapter.id]);

    const tabs = [
      { key: 'notes', label: '核心笔记', count: chapter.concepts.length },
      { key: 'traps', label: '易错清单', count: chapter.traps.length },
      { key: 'example', label: '典例拆解', count: 1 },
    ];

    return `
      <section class="page-head knowledge-head">
        <div class="container">
          <nav class="breadcrumbs" aria-label="面包屑"><a href="#/">首页</a><span>/</span><span>知识库</span></nav>
          <div class="page-head-row">
            <div>
              <p class="kicker">KNOWLEDGE BASE</p>
              <h1 class="page-title">把知识，放回它该在的位置。</h1>
            </div>
            <p class="page-lead">${stage ? `${stage.label}学段 · ` : ''}六科按模块整理。先读笔记，再用易错清单和典例检验理解；学完一章，直接做对应练习。</p>
          </div>
          <div class="subject-chips" aria-label="按学科筛选">
            ${renderKnowledgeChips(filter, chapter)}
          </div>
        </div>
      </section>

      <section class="knowledge-layout container">
        <aside class="knowledge-sidebar">
          <div class="sidebar-head">
            <h2>模块目录</h2>
            <span id="knowledgeCount" class="sidebar-count">${getVisibleChapters(filter, state.knowledgeQuery).length} / ${stageChapters.length}</span>
          </div>
          <label class="search-field">
            <span class="search-field-icon">${icon('search')}</span>
            <input type="search" data-filter="knowledge" placeholder="筛选模块，例如：遗传、平衡" value="${escapeHtml(state.knowledgeQuery)}" aria-label="筛选知识模块">
          </label>
          <div id="knowledgeList" class="knowledge-list">
            ${renderKnowledgeList(filter, state.knowledgeQuery, chapter.id)}
          </div>
        </aside>

        <article class="chapter-view subject-${chapter.subject}" id="chapterView">
          <header class="chapter-head">
            <div class="chapter-head-copy">
              <p class="chapter-eyebrow">${subject.en} / MODULE ${pad(chapter.no)} · ${getStageLabel(chapter.stages)}</p>
              <h2 class="chapter-title">${chapter.title}</h2>
              <p class="chapter-subtitle">${chapter.subtitle}</p>
              <p class="chapter-summary">${chapter.summary}</p>
              <div class="chapter-tags">${chapter.keywords.map((keyword) => `<span>${keyword}</span>`).join('')}</div>
            </div>
            <button class="btn-master ${isMastered ? 'is-done' : ''}" type="button" data-action="toggle-mastered" data-chapter="${chapter.id}" aria-pressed="${isMastered}">
              ${icon('check')} ${isMastered ? '已掌握' : '标记掌握'}
            </button>
          </header>

          <div class="chapter-tabs" role="tablist" aria-label="模块内容">
            ${tabs.map((tab) => `
              <button class="tab-btn ${state.knowledgeTab === tab.key ? 'is-active' : ''}" type="button" role="tab" id="chapterTab-${tab.key}" aria-controls="chapterPanel" aria-selected="${state.knowledgeTab === tab.key}" data-action="set-knowledge-tab" data-tab="${tab.key}">
                ${tab.label}<span>${tab.count}</span>
              </button>
            `).join('')}
          </div>

          <div class="chapter-panel" id="chapterPanel" role="tabpanel" aria-labelledby="chapterTab-${state.knowledgeTab}">
            ${renderKnowledgePanel(chapter, state.knowledgeTab)}
          </div>

          <footer class="chapter-foot">
            <div class="chapter-nav">
              ${prevChapter
                ? `<a class="chapter-nav-link" href="${routeHref('knowledge', { subject: prevChapter.subject, chapter: prevChapter.id })}">${icon('chevronLeft')}<span><small>上一模块</small><strong>${prevChapter.title}</strong></span></a>`
                : '<span class="chapter-nav-spacer"></span>'}
              ${nextChapter
                ? `<a class="chapter-nav-link is-next" href="${routeHref('knowledge', { subject: nextChapter.subject, chapter: nextChapter.id })}"><span><small>下一模块</small><strong>${nextChapter.title}</strong></span>${icon('chevronRight')}</a>`
                : '<span class="chapter-nav-spacer"></span>'}
            </div>
            <div class="chapter-related">
              ${related.length
                ? `<a class="related-practice" href="${routeHref('practice', { chapter: chapter.id, count: exerciseLimit || undefined, start: 1 })}">${icon('target')} ${exerciseLimit ? `从 ${related.length} 道题中随机练 ${exerciseLimit} 道` : `学完这一章，练这一章 · ${related.length} 道题`}</a>`
                : `<a class="related-practice" href="${routeHref('practice', { subject: chapter.subject })}">${icon('target')} 按科练习</a>`}
              ${chapter.id === 'z6' ? `<a class="related-practice" href="#/recite">${icon('book')} 打开 72 篇必背篇目</a>` : ''}
              <span class="source-note">内容提炼自：${chapter.source}</span>
            </div>
          </footer>
        </article>
      </section>
    `;
  }

  function renderKnowledgeChips(filter, chapter) {
    const chips = [{ key: 'all', name: '全部' }, ...SUBJECT_KEYS.map((key) => ({ key, name: SUBJECTS[key].name }))];
    return chips.map((chip) => {
      const targetChapter = chip.key === filter
        ? chapter
        : (chip.key === 'all' ? chapter : getStageChapters(chip.key)[0]);
      const active = filter === chip.key;
      const href = routeHref('knowledge', { subject: chip.key, chapter: targetChapter ? targetChapter.id : undefined });
      return `<a class="chip ${active ? 'is-active' : ''} ${chip.key !== 'all' ? `subject-${chip.key}` : ''}" href="${href}" aria-current="${active ? 'page' : 'false'}">${chip.name}</a>`;
    }).join('');
  }

  function getVisibleChapters(filter, query) {
    const term = normalize(query);
    return CHAPTERS.filter((chapter) => {
      if (!matchesSelectedStage(chapter)) return false;
      if (filter !== 'all' && chapter.subject !== filter) return false;
      if (!term) return true;
      const haystack = normalize([
        chapter.title, chapter.subtitle, chapter.tag, chapter.summary, chapter.keywords.join(' '),
        chapter.concepts.map((concept) => `${concept.t || ''} ${concept.d || ''}`).join(' '),
      ].join(' '));
      return haystack.includes(term);
    });
  }

  function renderKnowledgeList(filter, query, currentChapterId) {
    const visible = getVisibleChapters(filter, query);
    if (!visible.length) {
      const searchAll = filter !== 'all' && query
        ? `<a href="${routeHref('knowledge', { subject: 'all', chapter: currentChapterId, q: query })}">在全部学科中查看</a>`
        : '';
      return `<div class="empty-small">没有找到匹配的模块。换个关键词试试，或者切回“全部”。${searchAll}</div>`;
    }
    if (filter !== 'all') {
      return `<div class="knowledge-group">${visible.map((chapter) => renderKnowledgeItem(chapter, filter, currentChapterId)).join('')}</div>`;
    }
    return SUBJECT_KEYS.map((key) => {
      const list = visible.filter((chapter) => chapter.subject === key);
      if (!list.length) return '';
      return `
        <div class="knowledge-group">
          <p class="knowledge-group-title">${SUBJECTS[key].name}</p>
          ${list.map((chapter) => renderKnowledgeItem(chapter, key, currentChapterId)).join('')}
        </div>
      `;
    }).join('');
  }

  function renderKnowledgeItem(chapter, filter, currentChapterId) {
    const mastered = Boolean(state.storage.mastered[chapter.id]);
    return `
      <a class="knowledge-item ${chapter.id === currentChapterId ? 'is-active' : ''} ${mastered ? 'is-mastered' : ''}" href="${routeHref('knowledge', { subject: filter, chapter: chapter.id })}" aria-current="${chapter.id === currentChapterId ? 'page' : 'false'}">
        <span class="ki-index">${pad(chapter.no)}</span>
        <span class="ki-copy"><strong class="ki-title">${chapter.title}</strong><small class="ki-tag">${chapter.tag}</small></span>
        ${mastered ? `<span class="ki-check" aria-label="已掌握">${icon('check')}</span>` : ''}
      </a>
    `;
  }

  function renderKnowledgePanel(chapter, tab) {
    if (tab === 'traps') {
      return `
        <div class="panel-lead">
          <span class="panel-lead-icon">${icon('alert')}</span>
          <div><strong>易错清单</strong><p>这些地方最容易在审题和概念上丢分。先自己说一遍，再对照。</p></div>
        </div>
        <ol class="trap-list">
          ${chapter.traps.map((trap, index) => `<li class="trap-item"><span class="trap-num">${pad(index + 1)}</span><p>${trap}</p></li>`).join('')}
        </ol>
        <div class="memory-callout">
          <span class="callout-label">记忆锚点</span>
          <p>${chapter.memory}</p>
        </div>
      `;
    }
    if (tab === 'example') {
      return `
        <div class="example-box">
          <div class="example-head"><span class="callout-label">典例</span><span class="example-tag">${chapter.tag}</span></div>
          <h3 class="example-q">${chapter.example.q}</h3>
          <div class="example-steps">
            ${chapter.example.steps.map((step, index) => `<div class="example-step"><span>${pad(index + 1)}</span><p>${step}</p></div>`).join('')}
          </div>
          <div class="example-answer"><span>答案</span><p>${chapter.example.a}</p></div>
        </div>
        <div class="memory-callout">
          <span class="callout-label">做完再记</span>
          <p>${chapter.memory}</p>
        </div>
      `;
    }
    return `
      <div class="panel-lead">
        <span class="panel-lead-icon">${icon('book')}</span>
        <div><strong>核心笔记</strong><p>先理解，再记忆。看到公式时，试着自己解释每个量的含义和适用条件。</p></div>
      </div>
      <div class="concept-list">
        ${chapter.concepts.map((concept, index) => `
          <section class="concept-item">
            <span class="concept-num">${pad(index + 1)}</span>
            <div class="concept-copy">
              <h3 class="concept-title">${concept.t}</h3>
              ${concept.f ? `<div class="concept-formula">${concept.f}</div>` : ''}
              <p class="concept-desc">${concept.d}</p>
            </div>
          </section>
        `).join('')}
      </div>
      <div class="memory-callout">
        <span class="callout-label">记忆锚点</span>
        <p>${chapter.memory}</p>
      </div>
    `;
  }

  /* ───────────────────────────── 必背篇目 ───────────────────────────── */

  const RECITE_GROUPS = ['必修', '选择性必修', '选修', '诗词曲'];

  function getStageReciteTexts() {
    return GUSHIWEN_TEXTS.filter((text) => matchesSelectedStage(text));
  }

  function getReciteTexts(showAll = false) {
    return showAll ? GUSHIWEN_TEXTS : getStageReciteTexts();
  }

  function getVisibleReciteTexts(group = 'all', query = '', showAll = false) {
    const term = normalize(query);
    return getReciteTexts(showAll).filter((text) => {
      if (group !== 'all' && text.group !== group) return false;
      if (!term) return true;
      return normalize([
        text.title,
        text.author,
        text.dynasty,
        text.group,
        text.volume,
        text.source,
      ].join(' ')).includes(term);
    });
  }

  function getReciteGroupTotal(group, showAll = false) {
    return getReciteTexts(showAll).filter((text) => group === 'all' || text.group === group).length;
  }

  function renderReciteChips(group, showAll = false) {
    const chips = [{ key: 'all', label: '全部' }, ...RECITE_GROUPS.map((name) => ({ key: name, label: name }))];
    return chips.map((chip) => {
      const count = getReciteGroupTotal(chip.key, showAll);
      if (chip.key !== 'all' && !count) return '';
      const active = group === chip.key;
      return `<a class="chip ${active ? 'is-active' : ''}" href="${routeHref('recite', { group: chip.key === 'all' ? undefined : chip.key, all: showAll ? 1 : undefined })}" aria-current="${active ? 'page' : 'false'}">${chip.label}<small>${count}</small></a>`;
    }).join('');
  }

  function renderReciteItem(text, group, currentId, showAll = false) {
    const active = text.id === currentId;
    return `
      <a class="gushi-item ${active ? 'is-active' : ''}" href="${routeHref('recite', { text: text.id, group: group === 'all' ? undefined : group, all: showAll ? 1 : undefined })}" aria-current="${active ? 'page' : 'false'}">
        <span class="gushi-num">${pad(text.order)}</span>
        <span class="gushi-copy">
          <strong>${escapeHtml(text.title)}</strong>
          <small>${escapeHtml(text.author)} · ${escapeHtml(text.genre)}</small>
        </span>
        <span class="gushi-mark ${text.examRequired ? 'is-required' : 'is-elective'}">${text.examRequired ? '必背' : '选修'}</span>
      </a>
    `;
  }

  function renderReciteList(group, query, currentId, showAll = false) {
    const visible = getVisibleReciteTexts(group, query, showAll);
    if (!visible.length) {
      return '<div class="empty-small">没有找到匹配的篇目。换个关键词试试，或者切回“全部”。</div>';
    }
    const groups = group === 'all' ? RECITE_GROUPS : [group];
    return groups.map((name) => {
      const list = visible.filter((text) => text.group === name);
      if (!list.length) return '';
      return `
        <div class="knowledge-group gushi-group">
          <p class="knowledge-group-title">${name} · ${list.length}</p>
          ${list.map((text) => renderReciteItem(text, group, currentId, showAll)).join('')}
        </div>
      `;
    }).join('');
  }

  function renderReciteReader(text, group, showAll = false) {
    const siblings = getVisibleReciteTexts(group, '', showAll);
    const index = siblings.findIndex((item) => item.id === text.id);
    const prevText = index > 0 ? siblings[index - 1] : null;
    const nextText = index >= 0 && index < siblings.length - 1 ? siblings[index + 1] : null;
    const groupParam = group === 'all' ? undefined : group;
    const allParam = showAll ? 1 : undefined;
    const notesTotal = text.pairs.reduce((sum, pair) => sum + pair.n.length, 0);

    return `
      <article class="chapter-view subject-chinese gushi-reader" id="reciteReader">
        <header class="gushi-reader-head">
          <p class="chapter-eyebrow">课标${escapeHtml(text.group)} / 教材${escapeHtml(text.volume)} · ${text.examRequired ? '全国卷默写范围' : '选修推荐'}</p>
          <h2 class="chapter-title">${escapeHtml(text.title)}</h2>
          <p class="gushi-byline">${escapeHtml(text.dynasty)} · ${escapeHtml(text.author)}</p>
          <p class="gushi-source">出处：${escapeHtml(text.source)}</p>
          <div class="chapter-tags">
            <span>${escapeHtml(text.genre)}</span>
            <span>教材 ${escapeHtml(text.volume)}</span>
            <span>${text.examRequired ? '高考必背' : '选修推荐'}</span>
            <span>${getStageLabel(text.stages)}</span>
            <span>共 ${text.pairs.length} 句 · ${notesTotal} 条字词注</span>
          </div>
          ${text.scope ? `<p class="gushi-scope"><strong>课标背诵范围</strong>${escapeHtml(text.scope)}</p>` : ''}
          ${text.intro ? `<p class="gushi-intro">${escapeHtml(text.intro)}</p>` : ''}
        </header>

        <div class="gushi-pairs">
          ${text.pairs.map((pair) => `
            <section class="gushi-pair">
              <p class="gushi-orig">${escapeHtml(pair.o)}</p>
              <p class="gushi-trans"><span>译</span>${escapeHtml(pair.t)}</p>
              ${pair.n.length ? `
                <details class="gushi-notes" open>
                  <summary>重点字词 <span>${pair.n.length}</span></summary>
                  <ul>${pair.n.map((note) => `<li>${escapeHtml(note)}</li>`).join('')}</ul>
                </details>
              ` : ''}
            </section>
          `).join('')}
        </div>

        <footer class="gushi-reader-foot">
          <div class="chapter-nav">
            ${prevText
              ? `<a class="chapter-nav-link" href="${routeHref('recite', { text: prevText.id, group: groupParam, all: allParam })}">${icon('chevronLeft')}<span><small>上一篇</small><strong>${escapeHtml(prevText.title)}</strong></span></a>`
              : '<span class="chapter-nav-spacer"></span>'}
            ${nextText
              ? `<a class="chapter-nav-link is-next" href="${routeHref('recite', { text: nextText.id, group: groupParam, all: allParam })}"><span><small>下一篇</small><strong>${escapeHtml(nextText.title)}</strong></span>${icon('chevronRight')}</a>`
              : '<span class="chapter-nav-spacer"></span>'}
          </div>
        </footer>
        <p class="gushi-license">
          原文属公共领域；译文、注释、题解改编自
          <a href="${GUSHIWEN_META.sourceUrl}" target="_blank" rel="noopener">${escapeHtml(GUSHIWEN_META.source)}</a>，
          依 <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/" target="_blank" rel="noopener">${escapeHtml(GUSHIWEN_META.license)}</a> 共享。
          本页仅作非商业学习使用；教材版本或课标要求如有更新，以现行文本为准。
        </p>
      </article>
    `;
  }

  function renderRecite(params) {
    const stage = getSelectedStage();
    const showAll = params.get('all') === '1';
    const stageTexts = getReciteTexts(showAll);
    let group = params.get('group') || 'all';
    if (group !== 'all' && !stageTexts.some((text) => text.group === group)) group = 'all';

    let text = stageTexts.find((item) => item.id === params.get('text')) || null;
    if (text && group !== 'all' && text.group !== group) text = null;
    const groupTexts = group === 'all' ? stageTexts : stageTexts.filter((item) => item.group === group);
    if (!text) text = groupTexts[0] || stageTexts[0] || null;

    if (!text) {
      return `
        <section class="page-head gushi-head">
          <div class="container">
            <nav class="breadcrumbs" aria-label="面包屑"><a href="#/">首页</a><span>/</span><span>必背篇目</span></nav>
            <div class="page-head-row"><div><p class="kicker">REQUIRED TEXTS / 72</p><h1 class="page-title">72 篇，<br>先读懂，再背下。</h1></div><p class="page-lead">当前学段暂时没有可用篇目。</p></div>
          </div>
        </section>
      `;
    }

    state.reciteQuery = params.get('q') || state.reciteQuery || '';
    state.reciteGroup = group;
    state.reciteText = text.id;
    state.reciteShowAll = showAll;
    const visible = getVisibleReciteTexts(group, state.reciteQuery, showAll);
    const groupTotal = getReciteGroupTotal(group, showAll);
    const canExpand = stage && stage.key !== 'g3';
    const toggleParams = { group: group === 'all' ? undefined : group, text: text.id };
    if (!showAll) toggleParams.all = 1;
    const toggleHref = routeHref('recite', toggleParams);

    return `
      <section class="page-head gushi-head">
        <div class="container">
          <nav class="breadcrumbs" aria-label="面包屑"><a href="#/">首页</a><span>/</span><span>必背篇目</span></nav>
          <div class="page-head-row">
            <div>
              <p class="kicker">REQUIRED TEXTS / 72</p>
              <h1 class="page-title">72 篇，<br>先读懂，再背下。</h1>
            </div>
            <p class="page-lead">${stage ? `${stage.label}学段 · ` : ''}《普通高中语文课程标准》附录一收录 72 篇（首），其中 60 篇为全国卷默写范围、12 篇为选修推荐。${showAll ? '正在查看全部 72 篇' : `当前显示 ${stageTexts.length} 篇`}；原文、译文、重点字词和题解逐篇可读。</p>
          </div>
          <div class="subject-chips gushi-chips" aria-label="按课标分组筛选">
            ${renderReciteChips(group, showAll)}
          </div>
          <p class="gushi-note">分组按课标附录一；教材册次另行标注。两者可能有交错，具体教学进度以本校安排为准。${canExpand ? ` <a class="gushi-all-link" href="${toggleHref}">${showAll ? '只看当前学段' : '查看全部 72 篇'}</a>` : ''}</p>
        </div>
      </section>

      <section class="knowledge-layout gushi-layout container">
        <aside class="knowledge-sidebar gushi-sidebar">
          <div class="sidebar-head">
            <h2>篇目目录</h2>
            <span id="reciteCount" class="sidebar-count">${visible.length} / ${groupTotal}</span>
          </div>
          <label class="search-field">
            <span class="search-field-icon">${icon('search')}</span>
            <input type="search" data-filter="recite" placeholder="筛选篇目，例如：离骚、杜甫、劝学" value="${escapeHtml(state.reciteQuery)}" aria-label="筛选必背篇目">
          </label>
          <div id="reciteList" class="knowledge-list gushi-list">
            ${renderReciteList(group, state.reciteQuery, text.id, showAll)}
          </div>
        </aside>
        ${renderReciteReader(text, group, showAll)}
      </section>
    `;
  }

  function filterReciteList() {
    const list = document.getElementById('reciteList');
    const count = document.getElementById('reciteCount');
    if (!list) return;
    const visible = getVisibleReciteTexts(state.reciteGroup, state.reciteQuery, state.reciteShowAll);
    list.innerHTML = renderReciteList(state.reciteGroup, state.reciteQuery, state.reciteText, state.reciteShowAll);
    if (count) count.textContent = `${visible.length} / ${getReciteGroupTotal(state.reciteGroup, state.reciteShowAll)}`;
  }

  /* ───────────────────────────── 刷题 ───────────────────────────── */

  function renderPractice(params) {
    const start = params.get('start') === '1';
    if (start) {
      const subjectParam = params.get('subject') || 'all';
      const chapterParam = params.get('chapter');
      const wrongParam = params.get('wrong') === '1';
      const countParam = Number(params.get('count')) || null;
      const subject = paramSubject(subjectParam, chapterParam, wrongParam);
      const started = startQuiz({
        subject,
        chapter: chapterParam && CHAPTER_MAP[chapterParam] ? chapterParam : null,
        count: countParam,
        wrong: wrongParam,
      });
      window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}#/practice`);
      if (!started) {
        state.quiz = null;
      }
    }


    if (state.quiz && !state.quiz.completed) return renderActiveQuiz();
    if (state.quiz && state.quiz.completed) return renderQuizResult();
    return renderPracticeStart();
  }

  function paramSubject(subjectParam, chapterParam, wrongParam) {
    if (subjectParam && subjectParam !== 'all' && SUBJECTS[subjectParam]) return subjectParam;
    if (chapterParam && CHAPTER_MAP[chapterParam]) return CHAPTER_MAP[chapterParam].subject;
    if (wrongParam) return 'all';
    return 'all';
  }

  function pickBalancedQuestions(subject, count) {
    const pools = SUBJECT_KEYS
      .map((key) => shuffle(getStageQuestions(key)))
      .filter((pool) => pool.length);
    const result = [];
    let cursor = 0;
    while (result.length < count && pools.length) {
      const pool = pools[cursor % pools.length];
      if (pool.length) result.push(pool.shift());
      cursor += 1;
    }
    return result;
  }

  function startQuiz({ subject = 'all', chapter = null, count = null, wrong = false }) {
    let pool = getStageQuestions(subject, chapter);
    if (wrong) pool = pool.filter((question) => state.storage.quiz.wrong.includes(question.id));

    if (!pool.length) {
      toast(wrong ? '错题本还是空的，先去做一组题吧' : '这一组暂时没有题目');
      return false;
    }

    let deck;
    let effectiveCount = count;
    if (!chapter && !wrong && subject === 'all') {
      effectiveCount = Math.min(effectiveCount || 8, pool.length);
      deck = pickBalancedQuestions('all', effectiveCount);
    } else {
      effectiveCount = Math.min(effectiveCount || (chapter ? pool.length : 5), pool.length);
      deck = shuffle(pool).slice(0, effectiveCount);
    }

    state.quiz = {
      subject,
      chapter,
      mode: wrong ? 'wrong' : (chapter ? 'chapter' : (subject === 'all' ? 'mixed' : 'subject')),
      questions: deck,
      index: 0,
      selected: null,
      submitted: false,
      awaitingSelfCheck: false,
      selfCheckResult: null,
      correct: 0,
      completed: false,
      answers: [],
      startedAt: Date.now(),
    };
    return true;
  }

  function questionType(question) {
    return question && question.type ? question.type : 'single';
  }

  function letterFor(index) {
    return String.fromCharCode(65 + index);
  }

  function normalizeFillAnswer(value) {
    return String(value === null || value === undefined ? '' : value)
      .trim()
      .toLowerCase()
      .replace(/\s+/g, '')
      .replace(/[，,。.、；;：:!！?？"'“”‘’（）()\[\]{}]/g, '')
      .replace(/[−–—]/g, '-')
      .replace(/＋/g, '+');
  }

  function correctAnswerText(question) {
    if (questionType(question) === 'subjective') {
      return question.reference || '';
    }
    if (questionType(question) === 'grammar') {
      return (question.blanks || []).map((blank) => `${blank.n} ${blank.answers[0]}`).join('；');
    }
    if (questionType(question) === 'fill') {
      const answers = Array.isArray(question.answers) ? question.answers : [question.answer];
      return answers.filter((answer) => answer !== undefined && answer !== null).join(' / ');
    }
    if (questionType(question) === 'multiple') {
      return (Array.isArray(question.answer) ? question.answer : []).map((index) => letterFor(index)).join('、');
    }
    return letterFor(question.answer);
  }

  function selectedAnswerText(question, selected) {
    if (!hasAnswerSelection(question, selected)) return '—';
    if (questionType(question) === 'subjective') return String(selected);
    if (questionType(question) === 'grammar') {
      const values = Array.isArray(selected) ? selected : [];
      return (question.blanks || []).map((blank, index) => `${blank.n} ${values[index] || '—'}`).join('；');
    }
    if (questionType(question) === 'fill') return String(selected);
    if (questionType(question) === 'multiple') {
      return [...selected].sort((a, b) => a - b).map((index) => letterFor(index)).join('、');
    }
    return letterFor(selected);
  }

  function hasAnswerSelection(question, selected) {
    if (questionType(question) === 'subjective') return String(selected === null || selected === undefined ? '' : selected).trim().length > 0;
    if (questionType(question) === 'grammar') {
      return Array.isArray(selected) && (question.blanks || []).every((blank, index) => String(selected[index] === null || selected[index] === undefined ? '' : selected[index]).trim().length > 0);
    }
    if (questionType(question) === 'fill') return String(selected === null || selected === undefined ? '' : selected).trim().length > 0;
    if (questionType(question) === 'multiple') return Array.isArray(selected) && selected.length > 0;
    return selected !== null && selected !== undefined;
  }

  function isSelectionCorrect(question, selected) {
    if (questionType(question) === 'grammar') {
      const values = Array.isArray(selected) ? selected : [];
      return (question.blanks || []).every((blank, index) => blank.answers.some((answer) => normalizeFillAnswer(answer) === normalizeFillAnswer(values[index])));
    }
    if (questionType(question) === 'fill') {
      const accepted = Array.isArray(question.answers) ? question.answers : [question.answer];
      return accepted.some((answer) => normalizeFillAnswer(answer) === normalizeFillAnswer(selected));
    }
    if (questionType(question) === 'multiple') {
      const given = [...new Set(Array.isArray(selected) ? selected : [])].sort((a, b) => a - b);
      const expected = [...new Set(Array.isArray(question.answer) ? question.answer : [])].sort((a, b) => a - b);
      return given.length === expected.length && given.every((value, index) => value === expected[index]);
    }
    return selected === question.answer;
  }

  function renderPracticeStart() {
    const stage = getSelectedStage();
    const accuracy = getAccuracy();
    const wrongQuestions = getStageWrongQuestions();
    const wrongCount = wrongQuestions.length;
    const totalQuestions = getStageQuestions().length;
    return `
      <section class="page-head practice-head">
        <div class="container">
          <nav class="breadcrumbs" aria-label="面包屑"><a href="#/">首页</a><span>/</span><span>刷题</span></nav>
          <div class="page-head-row">
            <div>
              <p class="kicker">PRACTICE</p>
              <h1 class="page-title">把“看过”，变成“会做”。</h1>
            </div>
            <p class="page-lead">${stage ? `${stage.label}学段 · ` : ''}每道题都配了解析。做错不可怕，可怕的是没弄清楚错在哪。选一组，开始。</p>
          </div>
        </div>
      </section>

      <section class="practice-start container">
        <div class="practice-stats reveal">
          <div class="practice-stat"><span>累计作答</span><strong>${state.storage.quiz.answered}</strong><small>道题</small></div>
          <div class="practice-stat"><span>正确率</span><strong>${accuracy === null ? '—' : `${accuracy}%`}</strong><small>${accuracy === null ? '还没有开始' : '按已作答统计'}</small></div>
          <div class="practice-stat"><span>错题本</span><strong>${wrongCount}</strong><small>道待回炉</small></div>
          <div class="practice-stat"><span>题库</span><strong>${totalQuestions}</strong><small>道题 · 含原创与真题</small></div>
        </div>

        <div class="mode-grid">
          <a class="mode-card mode-daily reveal" href="${routeHref('practice', { count: 6, start: 1 })}">
            <span class="mode-card-top">${icon('spark')}<span>DAILY MIX</span></span>
            <h2>今日一练</h2>
            <p>六科混合，用 10 分钟把今天的热身做完。</p>
            <span class="mode-card-meta">6 题 · 约 10 分钟 ${icon('arrowRight')}</span>
          </a>
          <a class="mode-card reveal" href="${routeHref('practice', { count: 10, start: 1 })}">
            <span class="mode-card-top">${icon('target')}<span>FULL MIX</span></span>
            <h2>综合挑战</h2>
            <p>六科混合，难度有起伏，适合周末做一次完整检验。</p>
            <span class="mode-card-meta">10 题 · 约 20 分钟 ${icon('arrowRight')}</span>
          </a>
          <a class="mode-card reveal ${wrongCount ? '' : 'is-disabled'}" href="${wrongCount ? routeHref('practice', { wrong: 1, start: 1 }) : '#/practice'}" ${wrongCount ? '' : 'aria-disabled="true" tabindex="-1"'}>
            <span class="mode-card-top">${icon('rotate')}<span>WRONG BOOK</span></span>
            <h2>错题回炉</h2>
            <p>${wrongCount ? `把做错过的 ${wrongCount} 道题再练一次；答对后会自动移出错题本。` : '还没有错题。先去练一组，错题会自动收进这里。'}</p>
            <span class="mode-card-meta">${wrongCount ? `${wrongCount} 题待回炉 ${icon('arrowRight')}` : '先去完成一组'}</span>
          </a>
        </div>

        <div class="subject-mode-section reveal">
          <div class="section-head">
            <div><p class="kicker">BY SUBJECT</p><h2 class="section-title">单科专项</h2></div>
            <p class="section-desc">每个学科从当前学段题库中抽题。随机抽 5 道，提交后立即看解析。</p>
          </div>
          <div class="subject-mode-grid">
            ${SUBJECT_KEYS.map((key) => renderSubjectModeCard(key)).join('')}
          </div>
        </div>

        ${renderWrongBook()}
      </section>
    `;
  }

  function getWrongGroups() {
    const wrong = getStageWrongQuestions();
    const groups = [];
    SUBJECT_ORDER.forEach((subjectKey) => {
      getStageChapters(subjectKey).forEach((chapter) => {
        const questions = wrong.filter((question) => question.chapterId === chapter.id);
        if (questions.length) groups.push({ subjectKey, subject: SUBJECTS[subjectKey], chapter, questions });
      });
    });
    return groups;
  }

  function renderWrongBook() {
    const groups = getWrongGroups();
    const wrongCount = groups.reduce((sum, group) => sum + group.questions.length, 0);
    if (!wrongCount) return '';
    const otherCount = Math.max(0, state.storage.quiz.wrong.length - wrongCount);
    return `
      <section class="wrong-book-section reveal" id="wrongBook">
        <div class="section-head">
          <div><p class="kicker">WRONG BOOK</p><h2 class="section-title">错题按单元收好。</h2></div>
          <p class="section-desc">当前学段有 ${wrongCount} 道待回炉${otherCount ? `；其他学段还有 ${otherCount} 道，切换学段可查看` : ''}。展开单元，重练这一组；答对后自动移出。</p>
        </div>
        <div class="wrong-book-groups">
          ${groups.map((group) => `
            <details class="wrong-group">
              <summary>
                <span class="wrong-group-subject subject-${group.subjectKey}">${group.subject.name}</span>
                <span class="wrong-group-title">${escapeHtml(group.chapter.title)}</span>
                <small>${group.questions.length} 道</small>
                ${icon('chevronDown')}
              </summary>
              <div class="wrong-group-body">
                ${group.questions.map((question) => `
                  <article class="wrong-question">
                    <p class="wrong-question-stem">${question.stem}</p>
                    ${question.material ? `<details class="wrong-material"><summary>查看材料</summary><p>${escapeHtml(question.material)}</p></details>` : ''}
                    ${question.reference ? `<details class="wrong-reference"><summary>查看参考答案</summary><p>${escapeHtml(question.reference)}</p></details>` : ''}
                    <div class="wrong-question-meta">
                      <span>${getQuestionKindLabel(question)}</span>
                      <span>${escapeHtml(question.source || '')}</span>
                    </div>
                  </article>
                `).join('')}
                <a class="btn btn-ghost wrong-group-action" href="${routeHref('practice', { wrong: 1, chapter: group.chapter.id, start: 1 })}">${icon('rotate')} 重练本单元</a>
              </div>
            </details>
          `).join('')}
        </div>
      </section>
    `;
  }

  function renderSubjectModeCard(subjectKey) {
    const subject = SUBJECTS[subjectKey];
    const count = getStageQuestions(subjectKey).length;
    const take = Math.min(5, count);
    return `
      <a class="mode-card subject-mode-card subject-${subjectKey} reveal" href="${take ? routeHref('practice', { subject: subjectKey, count: take, start: 1 }) : '#/practice'}">
        <span class="mode-card-top">${icon(subjectKey)}<span>${subject.en}</span></span>
        <h2>${subject.name} · ${take ? `${take} 题` : '暂无题'}</h2>
        <p>${subject.blurb}</p>
        <span class="mode-card-meta">从 ${count} 道${subject.name}题中抽取 ${icon('arrowRight')}</span>
      </a>
    `;
  }

  function renderActiveQuiz() {
    const quiz = state.quiz;
    const question = quiz.questions[quiz.index];
    const subject = SUBJECTS[question.subject];
    const selected = quiz.selected;
    const total = quiz.questions.length;
    const type = questionType(question);
    const isLast = quiz.index === total - 1;
    const canSubmit = hasAnswerSelection(question, selected);
    const selectedList = Array.isArray(selected) ? selected : [];
    const selectedIndices = Array.isArray(selected) ? selected : [];
    const kind = getQuestionKindLabel(question);
    const hint = type === 'subjective'
      ? '先写下自己的答案，提交后对照参考答案自评'
      : (type === 'grammar'
        ? '填完全部空格后再提交'
        : (type === 'fill' ? '写出答案后再提交' : (type === 'multiple' ? '选出所有正确选项' : '选出你认为正确的选项')));
    const awaitingSelfCheck = type === 'subjective' && quiz.submitted && quiz.awaitingSelfCheck;

    return `
      <section class="quiz-shell container">
        <div class="quiz-top">
          <a class="quiz-exit" href="#/practice" data-action="quiz-exit">${icon('arrowLeft')} 退出本组</a>
          <span class="quiz-counter">${pad(quiz.index + 1)} / ${pad(total)}</span>
        </div>
        <div class="quiz-progress"><i style="width:${((quiz.index + (quiz.submitted ? 1 : 0)) / total) * 100}%"></i></div>
        <article class="quiz-card subject-${question.subject}" data-question-id="${question.id}">
          <div class="quiz-meta">
            <span class="quiz-subject"><i></i>${subject.name} · ${question.tag}</span>
            <span class="quiz-meta-tags">
              <span class="quiz-kind ${question.kind === 'exam' ? 'is-exam' : ''}">${kind}</span>
              <span class="quiz-level">${question.level}</span>
            </span>
          </div>
          ${question.kind === 'exam' && question.source ? `<p class="quiz-source">${icon('shield')} ${escapeHtml(question.source)}</p>` : ''}
          <h1 class="quiz-stem">${question.stem}</h1>
          ${question.material ? `<div class="quiz-material" tabindex="0" aria-label="阅读材料">${escapeHtml(question.material)}</div>` : ''}
          ${type === 'subjective' ? `
            <label class="subjective-answer" for="quizSubjectiveInput">
              <span>你的答案</span>
              <textarea id="quizSubjectiveInput" data-quiz-subjective placeholder="在这里写下你的答案，尽量分点作答…" ${quiz.submitted ? 'disabled' : ''}>${escapeHtml(typeof selected === 'string' ? selected : '')}</textarea>
            </label>
          ` : type === 'grammar' ? `
            <div class="grammar-grid" role="group" aria-label="语法填空">
              ${(question.blanks || []).map((blank, index) => `
                <label class="grammar-field" for="quizGrammar${index}">
                  <span>${escapeHtml(blank.n)}</span>
                  <input id="quizGrammar${index}" type="text" data-quiz-blank="${index}" value="${escapeHtml(selectedList[index] || '')}" placeholder="第 ${escapeHtml(blank.n)} 空" autocomplete="off" ${quiz.submitted ? 'disabled' : ''}>
                </label>
              `).join('')}
            </div>
          ` : type === 'fill' ? `
            <label class="fill-answer" for="quizFillInput">
              <span>你的答案</span>
              <input id="quizFillInput" class="fill-input" type="text" data-quiz-fill value="${escapeHtml(typeof selected === 'string' ? selected : '')}" placeholder="输入答案" autocomplete="off" ${quiz.submitted ? 'disabled' : ''}>
            </label>
          ` : `
            <div class="quiz-options" role="group" aria-label="${type === 'multiple' ? '多选选项' : '选项'}">
              ${(question.options || []).map((option, index) => {
                const letter = letterFor(index);
                const isSelected = type === 'multiple' ? selectedIndices.includes(index) : selected === index;
                const isCorrect = type === 'multiple'
                  ? Array.isArray(question.answer) && question.answer.includes(index)
                  : index === question.answer;
                let className = 'option';
                if (quiz.submitted && isCorrect) className += ' is-correct';
                if (quiz.submitted && isSelected && !isCorrect) className += ' is-wrong';
                if (!quiz.submitted && isSelected) className += ' is-selected';
                return `
                  <button class="${className}" type="button" data-action="quiz-select" data-option="${index}" ${quiz.submitted ? 'disabled' : ''} aria-pressed="${isSelected}">
                    <span class="option-letter">${letter}</span>
                    <span class="option-text">${option}</span>
                    <span class="option-mark">${quiz.submitted && isCorrect ? icon('check') : (quiz.submitted && isSelected && !isCorrect ? icon('close') : '')}</span>
                  </button>
                `;
              }).join('')}
            </div>
          `}
          ${quiz.submitted ? renderQuizFeedback(question, selected) : ''}
          <div class="quiz-actions">
            ${!quiz.submitted
              ? `<button class="btn btn-primary btn-submit" type="button" data-action="quiz-submit" ${canSubmit ? '' : 'disabled'}>提交答案 ${icon('arrowRight')}</button>`
              : awaitingSelfCheck
                ? `<span class="quiz-wait">对照参考答案，完成自评后继续</span>`
                : `<button class="btn btn-primary btn-submit" type="button" data-action="quiz-next">${isLast ? '查看结果' : '下一题'} ${icon('arrowRight')}</button>`}
            <span class="quiz-hint">${!quiz.submitted ? hint : (awaitingSelfCheck ? '对照参考答案，选择自评结果' : '看懂解析，再继续')}</span>
          </div>
        </article>
      </section>
    `;
  }

  function renderQuizFeedback(question, selected) {
    if (questionType(question) === 'subjective') {
      const awaiting = state.quiz && state.quiz.awaitingSelfCheck;
      const checked = state.quiz ? state.quiz.selfCheckResult : null;
      return `
        <div class="quiz-feedback is-subjective ${checked === true ? 'is-correct' : (checked === false ? 'is-wrong' : '')}">
          <div class="feedback-title">${icon('book')} 参考答案</div>
          <p class="feedback-answer">你的答案：${escapeHtml(selectedAnswerText(question, selected))}</p>
          <div class="subjective-reference">${escapeHtml(question.reference || '')}</div>
          <p class="feedback-explain">${question.explain || ''}</p>
          ${awaiting ? `
            <div class="self-check-box">
              <p class="self-check-title">对照参考答案，你答到了多少要点？</p>
              <div class="self-check-actions">
                <button class="btn btn-primary btn-small" type="button" data-action="quiz-self-check" data-result="1">${icon('check')} 基本答到要点</button>
                <button class="btn btn-ghost btn-small" type="button" data-action="quiz-self-check" data-result="0">${icon('rotate')} 需要再看</button>
              </div>
            </div>
          ` : ''}
          ${!awaiting && checked === true ? `<p class="self-check-result is-correct">自评：已掌握，本题按答对记录。</p>` : ''}
          ${!awaiting && checked === false ? `<p class="self-check-result is-wrong">自评：还没答全，已收入错题本。</p>` : ''}
        </div>
      `;
    }
    const correct = isSelectionCorrect(question, selected);
    const selectedText = selectedAnswerText(question, selected);
    const correctText = correctAnswerText(question);
    return `
      <div class="quiz-feedback ${correct ? 'is-correct' : 'is-wrong'}">
        <div class="feedback-title">${correct ? `${icon('check')} 回答正确` : `${icon('close')} 再想一步`}</div>
        <p class="feedback-answer">你的答案：${escapeHtml(selectedText)}${correct ? '' : ` · 正确答案：${escapeHtml(correctText)}`}</p>
        <p class="feedback-explain">${question.explain}</p>
      </div>
    `;
  }

  function renderQuizResult() {
    const quiz = state.quiz;
    const total = quiz.questions.length;
    const percent = Math.round((quiz.correct / total) * 100);
    const wrongAnswers = quiz.answers.filter((answer) => !answer.correct);
    const retryHref = quiz.chapter
      ? routeHref('practice', { chapter: quiz.chapter, count: Math.min(quiz.questions.length, 12), start: 1 })
      : routeHref('practice', { subject: quiz.subject, count: 5, start: 1 });
    return `
      <section class="quiz-shell container">
        <div class="quiz-top">
          <a class="quiz-exit" href="#/practice" data-action="quiz-exit">${icon('arrowLeft')} 重新选择</a>
          <span class="quiz-counter">RESULT</span>
        </div>
        <div class="quiz-result reveal">
          <div class="score-ring" style="--score:${percent * 3.6}deg">
            <div class="score-inner"><strong>${percent}<small>%</small></strong><span>正确率</span></div>
          </div>
          <div class="result-copy">
            <p class="kicker">SESSION COMPLETE</p>
            <h1 class="result-title">${percent >= 80 ? '这一组，稳。' : (percent >= 60 ? '方向没问题，再收一收。' : '把错的地方，变成下一次的分数。')}</h1>
            <p class="result-desc">本组共 ${total} 题，答对 ${quiz.correct} 题${wrongAnswers.length ? `，还有 ${wrongAnswers.length} 题需要回看。` : '，全部答对。'}${quiz.questions.some((q) => q.type === 'subjective') ? ' 主观题按自评结果计入。' : ''}</p>
            <div class="result-stats">
              <div><span>答对</span><strong>${quiz.correct}</strong></div>
              <div><span>答错</span><strong>${wrongAnswers.length}</strong></div>
              <div><span>正确率</span><strong>${percent}%</strong></div>
            </div>
            <div class="finish-actions">
              ${wrongAnswers.length ? `<a class="btn btn-primary" href="${retryHref}">再来一组 ${icon('arrowRight')}</a><a class="btn btn-ghost" href="${routeHref('practice', { wrong: 1, start: 1 })}">错题回炉 ${icon('rotate')}</a>` : `<a class="btn btn-primary" href="${retryHref}">再来一组 ${icon('arrowRight')}</a><a class="btn btn-ghost" href="#/knowledge">回到知识库 ${icon('book')}</a>`}
            </div>
          </div>
        </div>
        ${wrongAnswers.length ? `
          <div class="wrong-review reveal">
            <div class="section-head">
              <div><p class="kicker">REVIEW</p><h2 class="section-title">本组错题</h2></div>
              <p class="section-desc">现在看一遍，比明天再看更有效。</p>
            </div>
            ${wrongAnswers.map((answer) => {
              const question = QUESTION_MAP[answer.questionId];
              return `
                <article class="wrong-item">
                  <div class="wrong-stem">${question.stem}</div>
                  ${question.material ? `<details class="wrong-material"><summary>查看材料</summary><p>${escapeHtml(question.material)}</p></details>` : ''}
                  <div class="wrong-answer"><span>你的答案：${escapeHtml(selectedAnswerText(question, answer.selected))}</span><span class="is-correct">正确答案：${escapeHtml(correctAnswerText(question))}</span></div>
                  <p>${question.explain}</p>
                </article>
              `;
            }).join('')}
          </div>
        ` : ''}
      </section>
    `;
  }

  function selectQuizOption(index) {
    if (!state.quiz || state.quiz.submitted) return;
    const question = state.quiz.questions[state.quiz.index];
    if (!question.options || !question.options[index]) return;
    if (questionType(question) === 'multiple') {
      const selected = Array.isArray(state.quiz.selected) ? state.quiz.selected : [];
      state.quiz.selected = selected.includes(index)
        ? selected.filter((item) => item !== index)
        : [...selected, index].sort((a, b) => a - b);
    } else if (questionType(question) !== 'fill') {
      state.quiz.selected = index;
    }
    render();
  }

  function submitQuizAnswer() {
    if (!state.quiz || state.quiz.submitted) return;
    const question = state.quiz.questions[state.quiz.index];
    if (!hasAnswerSelection(question, state.quiz.selected)) {
      toast(questionType(question) === 'subjective' ? '先写下你的答案，再提交' : (questionType(question) === 'multiple' ? '先选出所有正确选项，再提交' : (questionType(question) === 'fill' ? '先写出答案，再提交' : '先选一个答案，再提交')));
      return;
    }
    if (questionType(question) === 'subjective') {
      state.quiz.submitted = true;
      state.quiz.awaitingSelfCheck = true;
      state.quiz.selfCheckResult = null;
      render();
      return;
    }
    const selected = state.quiz.selected;
    const correct = isSelectionCorrect(question, selected);
    state.quiz.submitted = true;
    if (correct) {
      state.quiz.correct += 1;
      removeWrong(question.id);
    } else {
      addWrong(question.id);
    }
    state.quiz.answers.push({ questionId: question.id, selected, correct });
    state.storage.quiz.answered += 1;
    if (correct) state.storage.quiz.correct += 1;
    saveStorage();
    render();
  }

  function selfCheckSubjective(result) {
    if (!state.quiz || !state.quiz.awaitingSelfCheck) return;
    const question = state.quiz.questions[state.quiz.index];
    if (!hasAnswerSelection(question, state.quiz.selected)) return;
    const correct = Boolean(result);
    state.quiz.awaitingSelfCheck = false;
    state.quiz.selfCheckResult = correct;
    if (correct) {
      state.quiz.correct += 1;
      removeWrong(question.id);
    } else {
      addWrong(question.id);
    }
    state.quiz.answers.push({ questionId: question.id, selected: state.quiz.selected, correct });
    state.storage.quiz.answered += 1;
    if (correct) state.storage.quiz.correct += 1;
    saveStorage();
    render();
  }

  function nextQuizQuestion() {
    if (!state.quiz || !state.quiz.submitted || state.quiz.awaitingSelfCheck) return;
    if (state.quiz.index < state.quiz.questions.length - 1) {
      state.quiz.index += 1;
      state.quiz.selected = null;
      state.quiz.submitted = false;
      state.quiz.awaitingSelfCheck = false;
      state.quiz.selfCheckResult = null;
      render();
    } else {
      state.quiz.completed = true;
      state.storage.quiz.sessions += 1;
      saveStorage();
      render();
    }
  }

  function exitQuiz() {
    state.quiz = null;
    render();
  }

  /* ───────────────────────────── 回忆卡 ───────────────────────────── */

  function buildCardDeck(subjectKey, preferredId = null) {
    const safeSubject = SUBJECT_KEYS.includes(subjectKey) ? subjectKey : 'all';
    let preferred = preferredId && FLASHCARD_MAP[preferredId] ? FLASHCARD_MAP[preferredId] : null;
    if (preferred && safeSubject !== 'all' && preferred.subject !== safeSubject) preferred = null;

    let deck = [];
    if (safeSubject === 'all') {
      SUBJECT_KEYS.forEach((key) => {
        const pool = getStageCards(key);
        const unknown = shuffle(pool.filter((card) => !state.storage.cardsKnown[card.id]));
        const known = shuffle(pool.filter((card) => state.storage.cardsKnown[card.id]));
        deck.push(...[...unknown, ...known].slice(0, 2));
      });
    } else {
      const pool = getStageCards(safeSubject);
      const unknown = shuffle(pool.filter((card) => !state.storage.cardsKnown[card.id]));
      const known = shuffle(pool.filter((card) => state.storage.cardsKnown[card.id]));
      deck = [...unknown, ...known].slice(0, 6);
    }

    if (preferred) {
      deck = [preferred, ...deck.filter((card) => card.id !== preferred.id)];
    }
    return { subject: safeSubject, cards: deck, index: 0, flipped: false, knownInRound: 0, preferredId };
  }

  function renderCards(params) {
    const cardParam = params.get('card');
    let subjectParam = params.get('subject') || 'all';
    if (!['all', ...SUBJECT_KEYS].includes(subjectParam)) subjectParam = 'all';
    if (cardParam && FLASHCARD_MAP[cardParam]) subjectParam = FLASHCARD_MAP[cardParam].subject;

    if (!state.cards || state.cards.subject !== subjectParam || state.cards.routeKey !== window.location.hash) {
      state.cards = buildCardDeck(subjectParam, cardParam);
      state.cards.routeKey = window.location.hash;
    }
    const deck = state.cards;
    if (!deck.cards.length) {
      return `<section class="cards-shell container"><div class="empty-state"><h1>暂时没有卡片</h1><p>换一个学科再试试。</p></div></section>`;
    }
    const complete = deck.index >= deck.cards.length;
    const card = deck.cards[deck.index];
    const subject = card ? SUBJECTS[card.subject] : null;
    const knownCount = getCardKnownCount(subjectParam === 'all' ? undefined : subjectParam);
    const deckTotal = getStageCards(subjectParam === 'all' ? undefined : subjectParam).length;

    return `
      <section class="page-head cards-head">
        <div class="container">
          <nav class="breadcrumbs" aria-label="面包屑"><a href="#/">首页</a><span>/</span><span>回忆卡</span></nav>
          <div class="page-head-row">
            <div>
              <p class="kicker">ACTIVE RECALL</p>
              <h1 class="page-title">先想，再翻。</h1>
            </div>
            <p class="page-lead">不要一上来就看答案。先在心里完整回答一次，再翻面核对。记住了，才算真的会。</p>
          </div>
          <div class="cards-toolbar">
            <div class="subject-chips" aria-label="按学科筛选">
              <a class="chip ${subjectParam === 'all' ? 'is-active' : ''}" href="${routeHref('cards', { subject: 'all' })}" aria-current="${subjectParam === 'all' ? 'page' : 'false'}">全部</a>
              ${SUBJECT_KEYS.map((key) => `<a class="chip ${subjectParam === key ? 'is-active' : ''} subject-${key}" href="${routeHref('cards', { subject: key })}" aria-current="${subjectParam === key ? 'page' : 'false'}">${SUBJECTS[key].name}</a>`).join('')}
            </div>
            <button class="btn-text" type="button" data-action="card-new-deck">${icon('refresh')} 换一组</button>
          </div>
        </div>
      </section>

      <section class="cards-shell container">
        ${complete ? renderCardsComplete(deck) : `
        <div class="cards-stage reveal">
          <div class="cards-meta">
            <span>${subject.name} · ${card.chapterId ? CHAPTER_MAP[card.chapterId].title : ''}</span>
            <span>${pad(deck.index + 1)} / ${pad(deck.cards.length)}</span>
          </div>
          <button class="flashcard ${deck.flipped ? 'is-flipped' : ''} subject-${card.subject}" type="button" data-action="flip-card" aria-label="${deck.flipped ? '翻回问题' : '翻看答案'}" aria-pressed="${deck.flipped}">
            <span class="flash-face flash-front">
              <span class="flash-kicker">${subject.en} · ${pad(deck.index + 1)}</span>
              <span class="flash-q">${card.front}</span>
              <span class="flash-hint">${icon('refresh')} 点击翻面</span>
            </span>
            <span class="flash-face flash-back">
              <span class="flash-kicker">ANSWER</span>
              <span class="flash-a">${card.back}</span>
              <span class="flash-hint">再翻回去看问题</span>
            </span>
          </button>
          <div class="cards-controls">
            <button class="btn btn-ghost" type="button" data-action="card-again" ${deck.flipped ? '' : 'disabled'}>${icon('rotate')} 再记一遍</button>
            <button class="btn btn-primary" type="button" data-action="card-known" ${deck.flipped ? '' : 'disabled'}>我记住了 ${icon('check')}</button>
          </div>
          <p class="cards-progress">本轮已记住 <strong>${deck.knownInRound}</strong> 张 · 当前学段卡片已掌握 ${knownCount} / ${deckTotal}</p>
        </div>
        `}
      </section>
    `;
  }

  function renderCardsComplete(deck) {
    const subjectLabel = deck.subject === 'all' ? '六科混合' : SUBJECTS[deck.subject].name;
    return `
      <div class="cards-complete reveal">
        <span class="complete-icon">${icon('spark')}</span>
        <p class="kicker">ROUND COMPLETE</p>
        <h2>这一组，过完了。</h2>
        <p>本轮记住 <strong>${deck.knownInRound}</strong> 张${subjectLabel}卡片。主动回忆的次数越多，提取会越顺。</p>
        <div class="finish-actions">
          <button class="btn btn-primary" type="button" data-action="card-new-deck">${icon('refresh')} 再来一组</button>
          <a class="btn btn-ghost" href="${routeHref('practice', { subject: deck.subject === 'all' ? undefined : deck.subject, count: 5, start: 1 })}">去做一组题 ${icon('arrowRight')}</a>
        </div>
      </div>
    `;
  }

  function flipCard() {
    if (!state.cards) return;
    state.cards.flipped = !state.cards.flipped;
    render();
  }

  function cardAgain() {
    if (!state.cards) return;
    state.cards.flipped = false;
    render();
  }

  function cardKnown() {
    if (!state.cards) return;
    if (!state.cards.flipped) {
      toast('先翻面看答案，再判断自己是否记住');
      return;
    }
    const card = state.cards.cards[state.cards.index];
    if (!card) return;
    state.storage.cardsKnown[card.id] = true;
    state.cards.knownInRound += 1;
    state.cards.index += 1;
    state.cards.flipped = false;
    saveStorage();
    render();
  }

  function newCardDeck() {
    if (!state.cards) return;
    state.cards = buildCardDeck(state.cards.subject);
    state.cards.routeKey = window.location.hash;
    render();
  }

  /* ───────────────────────────── 公式 ───────────────────────────── */

  function renderFormulas(params) {
    const stage = getSelectedStage();
    const availableSubjects = SUBJECT_KEYS.filter((key) => getStageFormulas(key).length);
    const subjectParam = params.get('subject') || 'all';
    if (subjectParam === 'all' || availableSubjects.includes(subjectParam)) {
      state.formulaSubject = subjectParam;
    } else {
      state.formulaSubject = 'all';
    }
    if (params.has('q')) {
      state.formulaQuery = params.get('q') || '';
    }
    const filtered = getFilteredFormulas();
    return `
      <section class="page-head formulas-head">
        <div class="container">
          <nav class="breadcrumbs" aria-label="面包屑"><a href="#/">首页</a><span>/</span><span>公式速查</span></nav>
          <div class="page-head-row">
            <div>
              <p class="kicker">FORMULA SHEET</p>
              <h1 class="page-title">忘了就查，查完再用。</h1>
            </div>
            <p class="page-lead">${stage ? `${stage.label}学段 · ` : ''}物化生与数学常用公式、核心关系。每一条都配了适用条件，别只记样子，忘了边界就会用错。</p>
          </div>
          <div class="subject-chips" aria-label="按学科筛选">
            <a class="chip ${state.formulaSubject === 'all' ? 'is-active' : ''}" href="${routeHref('formulas', { subject: 'all' })}" aria-current="${state.formulaSubject === 'all' ? 'page' : 'false'}">全部</a>
            ${availableSubjects.map((key) => `<a class="chip ${state.formulaSubject === key ? 'is-active' : ''} subject-${key}" href="${routeHref('formulas', { subject: key })}" aria-current="${state.formulaSubject === key ? 'page' : 'false'}">${SUBJECTS[key].name}</a>`).join('')}
          </div>
        </div>
      </section>
      <section class="formulas-shell container">
        <div class="formula-toolbar">
          <div class="formula-tools">
            <label class="search-field formula-search">
              <span class="search-field-icon">${icon('search')}</span>
              <input type="search" data-filter="formula" placeholder="搜索公式、章节或关键词" value="${escapeHtml(state.formulaQuery)}" aria-label="搜索公式">
            </label>
            <button class="btn-text" type="button" data-action="print-page">${icon('printer')} 打印</button>
          </div>
        </div>
        <p class="formula-count" id="formulaCount">共 ${filtered.length} 条公式</p>
        <div class="formula-list" id="formulaList">
          ${renderFormulaList()}
        </div>
      </section>
    `;
  }

  function getFilteredFormulas() {
    const term = normalize(state.formulaQuery);
    return getStageFormulas().filter((formula) => {
      if (state.formulaSubject !== 'all' && formula.subject !== state.formulaSubject) return false;
      if (!term) return true;
      const subject = SUBJECTS[formula.subject];
      return normalize(`${formula.group} ${formula.name} ${formula.expr} ${formula.note} ${subject.name}`).includes(term);
    });
  }

  function renderFormulaList() {
    const filtered = getFilteredFormulas();
    if (!filtered.length) {
      const clearSubject = state.formulaSubject !== 'all'
        ? `<a class="empty-link" href="${routeHref('formulas', { subject: 'all' })}">在全部学科中查看</a>`
        : '';
      return `<div class="empty-state"><span>${icon('search')}</span><h2>没有找到这条公式</h2><p>试试更短的词，例如“动能”“pH”或“种群”。</p>${clearSubject}</div>`;
    }
    const grouped = [];
    SUBJECT_KEYS.forEach((subjectKey) => {
      const list = filtered.filter((formula) => formula.subject === subjectKey);
      if (!list.length) return;
      const groups = [];
      list.forEach((formula) => {
        let group = groups.find((item) => item.name === formula.group);
        if (!group) {
          group = { name: formula.group, formulas: [] };
          groups.push(group);
        }
        group.formulas.push(formula);
      });
      grouped.push({ subjectKey, subject: SUBJECTS[subjectKey], groups });
    });
    return grouped.map(({ subjectKey, subject, groups }) => groups.map((group) => `
      <section class="formula-group">
        <div class="formula-group-head">
          <span class="formula-group-subject subject-${subjectKey}">${subject.name}</span>
          <h2>${group.name}</h2>
          <span class="formula-group-count">${group.formulas.length}</span>
        </div>
        <div class="formula-grid">
          ${group.formulas.map((formula) => `
            <article class="formula-card subject-${subjectKey}">
              <div class="formula-card-top"><span class="formula-subject">${subject.name} · ${formula.group}</span></div>
              <h3 class="formula-name">${formula.name}</h3>
              <div class="formula-expr">${prettyFormula(formula.expr)}</div>
              <p class="formula-note">${formula.note}</p>
            </article>
          `).join('')}
        </div>
      </section>
    `).join('')).join('');
  }

  function prettyFormula(expression) {
    return expression.replace(/\^([A-Za-z0-9])/g, '<sup>$1</sup>');
  }

  /* ───────────────────────────── 复习计划 ───────────────────────────── */

  function currentPhaseIndex() {
    const month = new Date().getMonth() + 1;
    if (month === 1 || month >= 8) return 0;
    if (month >= 2 && month <= 4) return 1;
    if (month >= 5 && month <= 6) return 2;
    return -1;
  }

  function renderPlan() {
    const exam = getGaokaoInfo();
    const stage = getSelectedStage();
    const stageChapters = getStageChapters();
    const wrongCount = getStageWrongQuestions().length;
    const phaseIndex = currentPhaseIndex();
    const accuracy = getAccuracy();
    const phases = [
      {
        index: '01', title: '基础重建', months: '8 月 — 1 月',
        desc: '别追进度，先把每个模块的“定义、条件、常用关系”写清楚。',
        points: ['六科按当前学段逐个过模块', '每个模块做 1 道典例，不急着刷套卷', '把卡住的点写进错题本'],
      },
      {
        index: '02', title: '专题突破', months: '2 月 — 4 月',
        desc: '按题型和模型归类，把“见过”变成“认得出”。',
        points: ['物化生抓模型与过程：受力、平衡、调节、遗传', '数学抓条件转化：函数、数列、圆锥曲线', '语文抓文本依据，英语抓语法与写作任务'],
      },
      {
        index: '03', title: '套卷冲刺', months: '5 月 — 6 月 6 日',
        desc: '按考试节奏做整卷，把时间分配和取舍练成习惯。',
        points: ['每周 1—2 套整卷，严格计时', '错题只回看“触发条件 + 动作”', '考前一周减少新题，回到知识卡和公式'],
      },
    ];
    const week = [
      ['周一', '物理主攻', '45 min · 一个模块 + 2 道典例'],
      ['周二', '化学主攻', '40 min · 一个模块 + 5 道题'],
      ['周三', '生物主攻', '40 min · 一个模块 + 6 张卡'],
      ['周四', '数学主攻', '40 min · 一个专题 + 3 道题'],
      ['周五', '语文主攻', '35 min · 一篇文言/诗歌 + 默写'],
      ['周六', '英语主攻 + 周复盘', '45 min · 语法 + 一篇应用文/读后续写'],
      ['周日', '六科混合 + 空白', '60 min 左右，留时间补洞'],
    ];
    return `
      <section class="page-head plan-head">
        <div class="container">
          <nav class="breadcrumbs" aria-label="面包屑"><a href="#/">首页</a><span>/</span><span>复习计划</span></nav>
          <div class="page-head-row">
            <div>
              <p class="kicker">THE LONG GAME</p>
              <h1 class="page-title">把复习，拆成一条能走完的路。</h1>
            </div>
            <p class="page-lead">${stage ? `${stage.label}学段 · ` : ''}计划不是用来感动的，是用来校准的。大方向按阶段走，小节奏按星期走；根据自己的短板，随时调整。</p>
          </div>
        </div>
      </section>
      <section class="plan-shell container">
        <div class="countdown-banner reveal">
          <div class="countdown-banner-copy">
            <span class="countdown-kicker">距离 ${exam.year} 高考</span>
            <strong>${exam.days}<small>天</small></strong>
            <span>${exam.year} 年 6 月 7 日</span>
          </div>
          <p class="countdown-banner-quote">“慢一点没关系，只要每天都知道自己在补哪一块。”</p>
        </div>

        <div class="plan-timeline">
          ${phases.map((phase, index) => `
            <article class="phase-card ${index === phaseIndex ? 'is-current' : ''} reveal">
              <div class="phase-head">
                <span class="phase-index">${phase.index}</span>
                ${index === phaseIndex ? '<span class="phase-current">现在在这里</span>' : ''}
                <span class="phase-months">${phase.months}</span>
              </div>
              <h2 class="phase-title">${phase.title}</h2>
              <p class="phase-desc">${phase.desc}</p>
              <ul class="phase-list">${phase.points.map((point) => `<li>${point}</li>`).join('')}</ul>
            </article>
          `).join('')}
        </div>

        <div class="plan-layout">
          <div class="week-card reveal">
            <div class="week-head">
              <div><p class="kicker">WEEKLY RHYTHM</p><h2>一周怎么转</h2></div>
              <span>参考节奏，不是硬性规定</span>
            </div>
            <div class="week-grid">
              ${week.map(([day, focus, time]) => `<div class="day-row"><span class="day-name">${day}</span><strong class="day-focus">${focus}</strong><span class="day-time">${time}</span></div>`).join('')}
            </div>
            <p class="week-note">六科不必每天平均用力：当天主攻一科，语文、数学、英语用轻量任务保持手感，周末做一次回顾。</p>
          </div>
          <aside class="profile-card reveal">
            <p class="kicker">YOUR FILE</p>
            <h2>我的学习档案</h2>
            <div class="profile-stats">
              <div><span>已掌握模块</span><strong>${getMasteredCount()}/${stageChapters.length}</strong></div>
              <div><span>累计作答</span><strong>${state.storage.quiz.answered}<small>题</small></strong></div>
              <div><span>正确率</span><strong>${accuracy === null ? '—' : `${accuracy}%`}</strong></div>
              <div><span>错题待回炉</span><strong>${wrongCount}<small>题</small></strong></div>
            </div>
            <div class="profile-questions">
              <h3>每周复盘，只问三件事</h3>
              <ol>
                <li>这周错的题，落在同一类吗？</li>
                <li>哪条结论我只是“看懂了”，还不会用？</li>
                <li>下周先补哪一块，具体到哪个模块？</li>
              </ol>
            </div>
            <a class="btn btn-primary btn-full" href="#/practice?count=6&start=1">现在做一组热身 ${icon('arrowRight')}</a>
          </aside>
        </div>

        <p class="plan-quote reveal">“真正有效的计划，不是把每一分钟填满，而是让你知道下一秒该做什么。”</p>
      </section>
    `;
  }

  /* ───────────────────────────── 补给站 ───────────────────────────── */

  function renderExtras(params) {
    const tab = params.get('tab') || 'math';
    const safeTab = ['math', 'chinese', 'english', 'resources'].includes(tab) ? tab : 'math';
    const tabs = [
      { key: 'math', label: '数学', count: EXTRAS.math.cards.length },
      { key: 'chinese', label: '语文', count: GUSHIWEN_TEXTS.length },
      { key: 'english', label: '英语', count: EXTRAS.english.patterns.length },
      { key: 'resources', label: '资料底座', count: RESOURCES.length },
    ];
    const meta = EXTRA_META[safeTab];
    return `
      <section class="page-head extras-head">
        <div class="container">
          <nav class="breadcrumbs" aria-label="面包屑"><a href="#/">首页</a><span>/</span><span>补给站</span></nav>
          <div class="page-head-row">
            <div>
              <p class="kicker">SUPPLY STATION</p>
              <h1 class="page-title">主战场之外，也有随手可用的补给。</h1>
            </div>
            <p class="page-lead">物化生是主线，语数外是底盘。这里放一些公式、篇目和句型，适合在早读、课间和睡前快速翻一眼。</p>
          </div>
          <div class="subject-chips" aria-label="补给站分类">
            ${tabs.map((item) => `<a class="chip ${safeTab === item.key ? 'is-active' : ''}" href="${routeHref('extras', { tab: item.key })}" aria-current="${safeTab === item.key ? 'page' : 'false'}">${item.label}<small>${item.count}</small></a>`).join('')}
          </div>
        </div>
      </section>
      <section class="extras-shell container">
        <div class="extras-panel-content reveal">
          <div class="extra-intro">
            <p class="kicker">${meta.en}</p>
            <h2>${meta.headline}</h2>
            <p>${meta.blurb}</p>
          </div>
          ${safeTab === 'math' ? renderMathExtras() : ''}
          ${safeTab === 'chinese' ? renderChineseExtras() : ''}
          ${safeTab === 'english' ? renderEnglishExtras() : ''}
          ${safeTab === 'resources' ? renderResources() : ''}
        </div>
      </section>
    `;
  }

  function renderMathExtras() {
    const extra = EXTRAS.math;
    return `
      <div class="extra-source">${icon('book')} ${extra.source}</div>
      <div class="extras-grid">
        ${extra.cards.map((card) => `
          <article class="extra-card extra-math-card">
            <h3>${card.t}</h3>
            ${card.f ? `<div class="extra-formula">${card.f}</div>` : ''}
            <p>${card.d}</p>
          </article>
        `).join('')}
      </div>
    `;
  }

  function renderChineseExtras() {
    const total = GUSHIWEN_TEXTS.length;
    const examCount = GUSHIWEN_TEXTS.filter((text) => text.examRequired).length;
    return `
      <div class="extra-source">${icon('book')} 新课标推荐 72 篇（首）</div>
      <div class="resource-note classics-cta">
        <div class="classics-cta-copy">
          <span class="kicker">REQUIRED TEXTS / 72</span>
          <h2>72 篇，已经逐篇整理成阅读库。</h2>
          <p>按《普通高中语文课程标准》附录一收录，原文、译文、重点字词和题解都在同一页。其中 ${examCount} 篇为全国卷默写范围，${total - examCount} 篇为选修推荐；初次进入可按高一、高二、高三查看。</p>
          <div class="classics-cta-tags">
            <span>必修</span><span>选择性必修</span><span>选修</span><span>诗词曲</span>
          </div>
        </div>
        <a class="btn btn-primary" href="#/recite">打开必背篇目 ${icon('arrowRight')}</a>
      </div>
      <p class="source-note">旧版 41 篇清单已不再作为背诵范围；古诗文原文、译文、注释和题解来源见阅读库页脚与“资料底座”。</p>
    `;
  }

  function renderEnglishExtras() {
    const extra = EXTRAS.english;
    return `
      <div class="extra-source">${icon('book')} ${extra.source}</div>
      <div class="pattern-list">
        ${extra.patterns.map((pattern, index) => `
          <details class="pattern" ${index === 0 ? 'open' : ''}>
            <summary><span class="pattern-num">${pad(index + 1)}</span><span>${pattern.p}</span>${icon('chevronDown')}</summary>
            <div class="pattern-body">
              <p class="pattern-example">${pattern.e}</p>
              <p class="pattern-translation">${pattern.t}</p>
            </div>
          </details>
        `).join('')}
      </div>
      <p class="source-note">写作时先保证语法正确，再选择 3—4 个句型自然融入文章，不要整段堆砌。</p>
    `;
  }

  function renderResources() {
    const subjectOrder = ['physics', 'chemistry', 'biology', 'math', 'chinese', 'english'];
    const subjectNames = {
      physics: '物理', chemistry: '化学', biology: '生物', math: '数学', chinese: '语文', english: '英语',
    };
    const usedCount = RESOURCES.filter((resource) => resource.used).length;
    return `
      <div class="resource-stats">
        <div><strong>${RESOURCES.length}</strong><span>份文件</span></div>
        <div><strong>${formatNumber(RESOURCES.reduce((sum, resource) => sum + resource.pages, 0))}</strong><span>页资料</span></div>
        <div><strong>${SITE_META.subjectCount}</strong><span>个学科</span></div>
        <div><strong>${usedCount}</strong><span>份已用于整理</span></div>
      </div>
      <div class="resource-note">
        <p>资料底座来自用户提供的《高中九科知识点》文件夹。完整资料库共有 9 个学科、36 份 PDF（2,480 页），其中还包含历史、地理、政治 3 科共 6 份资料；本站聚焦物化生组合所需的 6 科，整理其中 30 份、2,402 页。原始 PDF 不直接分发。当前页面只呈现重新编排后的知识卡、练习和公式；30 份聚焦文件里，《生物同步知识手册（高一）》有一份重复副本，因此实际为 29 份独立资料。</p>
      </div>
      <div class="resource-note exam-reference">
        <p><strong>内容与题目依据：</strong>知识模块依据普通高中课程标准（2017 年版 2020 年修订）、人教 A 版 / 统编版教材和用户提供的资料重新整理；高考真题逐题标注年份、卷别和学科。题目文本整理自以下公开题库，题目版权归原命题机构。</p>
        <div class="exam-source-links">
          ${(typeof EXAM_SOURCES !== 'undefined' ? EXAM_SOURCES : []).map((source) => `<a class="extra-source" href="${source.url}" target="_blank" rel="noopener">${escapeHtml(source.name)} · ${escapeHtml(source.license)}</a>`).join('')}
        </div>
      </div>
      <div class="resource-note exam-reference">
        <p><strong>古诗文阅读：</strong>“必背篇目”按《普通高中语文课程标准（2017 年版 2025 年修订）》附录一收录 72 篇（首）。原文属公共领域；译文、注释、题解改编自 <a href="${GUSHIWEN_META.sourceUrl}" target="_blank" rel="noopener">${escapeHtml(GUSHIWEN_META.source)}</a>，依 <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/" target="_blank" rel="noopener">${escapeHtml(GUSHIWEN_META.license)}</a> 共享，仅作非商业学习使用。</p>
      </div>
      <div class="resource-groups">
        ${subjectOrder.map((subjectKey) => {
          const list = RESOURCES.filter((resource) => resource.subject === subjectKey);
          return `
            <section class="resource-group subject-${subjectKey}">
              <div class="resource-head"><h2>${subjectNames[subjectKey]}</h2><span>${list.length} 份</span></div>
              <div class="resource-list">
                ${list.map((resource) => `
                  <article class="resource-item">
                    <div class="resource-main">
                      <h3>${resource.title}</h3>
                      <p>${resource.role}</p>
                    </div>
                    <div class="resource-meta">
                      <span>${resource.pages} 页</span>
                      ${resource.used ? '<span class="badge badge-used">已提炼</span>' : ''}
                      ${resource.duplicate ? '<span class="badge badge-dup">重复副本</span>' : ''}
                    </div>
                  </article>
                `).join('')}
              </div>
            </section>
          `;
        }).join('')}
      </div>
    `;
  }

  /* ───────────────────────────── 搜索 ───────────────────────────── */

  function buildSearchResults(query) {
    const term = normalize(query);
    if (!term) return null;
    const chapters = getStageChapters().map((chapter) => {
      const haystack = normalize([
        chapter.title, chapter.subtitle, chapter.tag, chapter.summary, chapter.keywords.join(' '),
        chapter.concepts.map((concept) => `${concept.t || ''} ${concept.d || ''}`).join(' '),
      ].join(' '));
      if (!haystack.includes(term)) return null;
      let score = 0;
      if (normalize(chapter.title).includes(term)) score += 3;
      if (normalize(chapter.keywords.join(' ')).includes(term)) score += 2;
      return { chapter, score };
    }).filter(Boolean).sort((a, b) => b.score - a.score).slice(0, 5);

    const texts = getStageReciteTexts().map((text) => {
      const haystack = normalize([
        text.title, text.author, text.dynasty, text.group, text.intro,
        text.pairs.map((pair) => `${pair.o} ${pair.t}`).join(' '),
      ].join(' '));
      if (!haystack.includes(term)) return null;
      let score = 0;
      if (normalize(text.title).includes(term)) score += 3;
      if (normalize(`${text.author} ${text.dynasty}`).includes(term)) score += 2;
      return { text, score };
    }).filter(Boolean).sort((a, b) => b.score - a.score).slice(0, 6);

    const formulas = getStageFormulas().map((formula) => {
      const subject = SUBJECTS[formula.subject];
      const haystack = normalize(`${formula.group} ${formula.name} ${formula.expr} ${formula.note} ${subject.name}`);
      if (!haystack.includes(term)) return null;
      let score = 0;
      if (normalize(formula.name).includes(term)) score += 3;
      if (normalize(formula.expr).includes(term)) score += 2;
      return { formula, score };
    }).filter(Boolean).sort((a, b) => b.score - a.score).slice(0, 5);

    const cards = getStageCards().map((card) => {
      const haystack = normalize(`${card.front} ${card.back}`);
      if (!haystack.includes(term)) return null;
      return card;
    }).filter(Boolean).slice(0, 4);

    return { chapters, texts, formulas, cards, total: chapters.length + texts.length + formulas.length + cards.length };
  }

  function updateSearchResults() {
    if (!searchResults) return;
    const query = state.searchQuery.trim();
    const results = buildSearchResults(query);
    if (!query) {
      searchResults.innerHTML = `
        <div class="search-empty">
          <p class="search-empty-title">想查什么？</p>
          <p class="search-empty-desc">输入知识点、公式名或关键词，例如“氧化还原”“方差”“光合作用”。</p>
          <div class="search-suggestions">
            ${['牛顿第二定律', '化学平衡', '光合作用', '遗传定律', '电磁感应', '动量守恒', '离骚'].map((term) => `<button type="button" class="suggestion" data-search-suggest="${term}">${term}</button>`).join('')}
          </div>
          <div class="search-shortcuts">
            <a class="shortcut" href="#/knowledge">${icon('book')}<span>知识库</span><small>${getStageChapters().length} 个模块</small></a>
            <a class="shortcut" href="#/practice">${icon('target')}<span>刷题</span><small>${getStageQuestions().length} 道题</small></a>
            <a class="shortcut" href="#/formulas">${icon('sigma')}<span>公式速查</span><small>${getStageFormulas().length} 条公式</small></a>
          </div>
        </div>
      `;
      return;
    }
    if (!results || !results.total) {
      searchResults.innerHTML = `<div class="search-empty"><p class="search-empty-title">没有找到“${escapeHtml(query)}”</p><p class="search-empty-desc">试试更短的词，或者换一个说法。</p></div>`;
      return;
    }
    const groups = [];
    if (results.chapters.length) {
      groups.push(`
        <section class="search-group">
          <div class="search-group-head"><span>知识模块</span><small>${results.chapters.length}</small></div>
          ${results.chapters.map(({ chapter }) => {
            const subject = SUBJECTS[chapter.subject];
            return `
              <a class="search-result subject-${chapter.subject}" href="${routeHref('knowledge', { subject: chapter.subject, chapter: chapter.id })}">
                <span class="sr-type">${subject.name} · ${pad(chapter.no)}</span>
                <span class="sr-copy"><strong class="sr-title">${highlight(chapter.title, query)}</strong><small class="sr-desc">${highlight(chapter.subtitle, query)}</small></span>
                <span class="sr-arrow">${icon('arrowUpRight')}</span>
              </a>
            `;
          }).join('')}
        </section>
      `);
    }
    if (results.texts.length) {
      groups.push(`
        <section class="search-group">
          <div class="search-group-head"><span>必背篇目</span><small>${results.texts.length}</small></div>
          ${results.texts.map(({ text }) => `
            <a class="search-result subject-chinese" href="${routeHref('recite', { text: text.id })}">
              <span class="sr-type">语文 · ${escapeHtml(text.group)}</span>
              <span class="sr-copy"><strong class="sr-title">${highlight(text.title, query)}</strong><small class="sr-desc">${highlight(`${text.author} · ${text.genre}`, query)}</small></span>
              <span class="sr-arrow">${icon('arrowUpRight')}</span>
            </a>
          `).join('')}
        </section>
      `);
    }
    if (results.formulas.length) {
      groups.push(`
        <section class="search-group">
          <div class="search-group-head"><span>公式速查</span><small>${results.formulas.length}</small></div>
          ${results.formulas.map(({ formula }) => {
            const subject = SUBJECTS[formula.subject];
            return `
              <a class="search-result subject-${formula.subject}" href="${routeHref('formulas', { subject: formula.subject, q: query })}">
                <span class="sr-type">${subject.name} · ${formula.group}</span>
                <span class="sr-copy"><strong class="sr-title">${highlight(formula.name, query)}</strong><small class="sr-desc">${highlight(formula.expr, query)}</small></span>
                <span class="sr-arrow">${icon('arrowUpRight')}</span>
              </a>
            `;
          }).join('')}
        </section>
      `);
    }
    if (results.cards.length) {
      groups.push(`
        <section class="search-group">
          <div class="search-group-head"><span>回忆卡</span><small>${results.cards.length}</small></div>
          ${results.cards.map((card) => {
            const subject = SUBJECTS[card.subject];
            return `
              <a class="search-result subject-${card.subject}" href="${routeHref('cards', { subject: card.subject, card: card.id })}">
                <span class="sr-type">${subject.name} · 卡片</span>
                <span class="sr-copy"><strong class="sr-title">${highlight(card.front, query)}</strong><small class="sr-desc">${highlight(card.back, query)}</small></span>
                <span class="sr-arrow">${icon('arrowUpRight')}</span>
              </a>
            `;
          }).join('')}
        </section>
      `);
    }
    searchResults.innerHTML = groups.join('');
  }

  function syncSearchShortcuts() {
    if (!searchInput) return;
    searchInput.value = state.searchQuery;
  }

  function filterKnowledgeList() {
    const list = document.getElementById('knowledgeList');
    const count = document.getElementById('knowledgeCount');
    if (!list) return;
    const visible = getVisibleChapters(state.knowledgeFilter, state.knowledgeQuery);
    list.innerHTML = renderKnowledgeList(state.knowledgeFilter, state.knowledgeQuery, state.knowledgeChapterContext);
    if (count) count.textContent = `${visible.length} / ${getStageChapters().length}`;
  }

  function filterFormulaList() {
    const list = document.getElementById('formulaList');
    const count = document.getElementById('formulaCount');
    if (!list) return;
    const filtered = getFilteredFormulas();
    list.innerHTML = renderFormulaList();
    if (count) count.textContent = `共 ${filtered.length} 条公式`;
  }

  /* ───────────────────────────── 交互分发 ───────────────────────────── */

  function toggleDailyTask(index) {
    const dateKey = todayKey();
    const key = taskStorageKey(index);
    if (!state.storage.tasks[dateKey]) state.storage.tasks[dateKey] = {};
    const current = Boolean(state.storage.tasks[dateKey][key]);
    if (current) {
      delete state.storage.tasks[dateKey][key];
    } else {
      state.storage.tasks[dateKey][key] = true;
    }
    saveStorage();
    const tasks = getDailyRouteTasks();
    if (tasks.every((task) => task.done)) toast('今日路线，全部完成');
    else if (!current) toast('已记录，继续往下走');
    render();
  }

  function handleAction(button) {
    const action = button.dataset.action;
    if (!action) return;
    switch (action) {
      case 'open-search':
        openSearch();
        break;
      case 'close-search':
        closeSearch();
        break;
      case 'open-stage':
        openStageGate();
        break;
      case 'close-stage':
        closeStageGate();
        break;
      case 'select-stage':
        chooseStage(button.dataset.stage);
        break;
      case 'scroll-to': {
        const target = document.getElementById(button.dataset.target);
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        break;
      }
      case 'toggle-task':
        toggleDailyTask(Number(button.dataset.index));
        break;
      case 'toggle-mastered':
        markChapter(button.dataset.chapter);
        render();
        break;
      case 'set-knowledge-tab':
        state.knowledgeTab = button.dataset.tab;
        render();
        break;
      case 'quiz-select':
        selectQuizOption(Number(button.dataset.option));
        break;
      case 'quiz-submit':
        submitQuizAnswer();
        break;
      case 'quiz-self-check':
        selfCheckSubjective(button.dataset.result === '1');
        break;
      case 'quiz-next':
        nextQuizQuestion();
        break;
      case 'quiz-exit':
        exitQuiz();
        break;
      case 'card-new-deck':
        newCardDeck();
        break;
      case 'flip-card':
        flipCard();
        break;
      case 'card-again':
        cardAgain();
        break;
      case 'card-known':
        cardKnown();
        break;
      case 'print-page':
        window.print();
        break;
      default:
        break;
    }
  }

  document.addEventListener('click', (event) => {
    const actionEl = event.target.closest('[data-action]');
    if (actionEl) {
      event.preventDefault();
      handleAction(actionEl);
      return;
    }
    const suggest = event.target.closest('[data-search-suggest]');
    if (suggest) {
      event.preventDefault();
      state.searchQuery = suggest.dataset.searchSuggest;
      if (searchInput) searchInput.value = state.searchQuery;
      updateSearchResults();
      return;
    }
    const link = event.target.closest('a[href^="#/"]');
    if (link) {
      closeSearch();
      if (link.closest('#reciteList')) {
        state.reciteReaderScroll = true;
        window.setTimeout(() => { state.reciteReaderScroll = false; }, 1200);
      }
    }
  });

  document.addEventListener('input', (event) => {
    const target = event.target;
    if (target.matches('[data-search-input]')) {
      state.searchQuery = target.value;
      updateSearchResults();
    }
    if (target.matches('[data-filter="knowledge"]')) {
      state.knowledgeQuery = target.value;
      filterKnowledgeList();
    }
    if (target.matches('[data-filter="recite"]')) {
      state.reciteQuery = target.value;
      filterReciteList();
    }
    if (target.matches('[data-filter="formula"]')) {
      state.formulaQuery = target.value;
      filterFormulaList();
    }
    if (target.matches('[data-quiz-fill]') && state.quiz && !state.quiz.submitted) {
      state.quiz.selected = target.value;
      const submitButton = document.querySelector('[data-action="quiz-submit"]');
      const question = state.quiz.questions[state.quiz.index];
      if (submitButton) submitButton.disabled = !hasAnswerSelection(question, state.quiz.selected);
    }
    if (target.matches('[data-quiz-subjective]') && state.quiz && !state.quiz.submitted) {
      state.quiz.selected = target.value;
      const submitButton = document.querySelector('[data-action="quiz-submit"]');
      const question = state.quiz.questions[state.quiz.index];
      if (submitButton) submitButton.disabled = !hasAnswerSelection(question, state.quiz.selected);
    }
    if (target.matches('[data-quiz-blank]') && state.quiz && !state.quiz.submitted) {
      const question = state.quiz.questions[state.quiz.index];
      if (!Array.isArray(state.quiz.selected)) state.quiz.selected = [];
      state.quiz.selected[Number(target.dataset.quizBlank)] = target.value;
      const submitButton = document.querySelector('[data-action="quiz-submit"]');
      if (submitButton) submitButton.disabled = !hasAnswerSelection(question, state.quiz.selected);
    }
  });

  document.addEventListener('keydown', (event) => {
    const isTyping = event.target instanceof HTMLElement && (
      ['INPUT', 'TEXTAREA', 'SELECT'].includes(event.target.tagName) || event.target.isContentEditable
    );
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      if (state.searchOpen) closeSearch();
      else openSearch();
      return;
    }
    if (event.key === 'Escape') {
      if (state.stageGateOpen) {
        closeStageGate();
        return;
      }
      if (state.searchOpen) {
        closeSearch();
        return;
      }
      if (state.lastPath === 'cards' && state.cards && state.cards.flipped) {
        cardAgain();
        return;
      }
      return;
    }
    if (event.key === '/' && !isTyping && !state.searchOpen) {
      event.preventDefault();
      openSearch();
      return;
    }
    if (state.searchOpen && event.key === 'Enter' && event.target === searchInput) {
      const first = searchResults && searchResults.querySelector('a.search-result');
      if (first) {
        event.preventDefault();
        first.click();
      }
    }
    if (!isTyping && state.lastPath === 'cards' && state.cards && event.key === ' ') {
      if (event.target instanceof HTMLElement && event.target.closest('button, a, summary')) return;
      event.preventDefault();
      flipCard();
    }
  });

  window.addEventListener('hashchange', () => {
    closeSearch();
    render();
  });

  window.addEventListener('scroll', () => {
    updateHeaderState();
    updateScrollProgress();
  }, { passive: true });

  window.addEventListener('resize', () => {
    updateScrollProgress();
    centerActiveNav();
  });

  let initialized = false;
  function init() {
    if (initialized) return;
    initialized = true;
    document.documentElement.classList.add('js');
    if (!window.location.hash) {
      window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}#/`);
    }
    const year = document.getElementById('currentYear');
    if (year) year.textContent = String(new Date().getFullYear());
    renderSiteNavigation();
    updateSearchResults();
    render();
    updateStageUI();
    if (!state.storage.stage) {
      openStageGate({ mandatory: true });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
