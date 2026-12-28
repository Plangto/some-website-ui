(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  const HEROES = [
    {
      id: 'witcher',
      title: 'The Witcher',
      desc: 'The witcher, a mutated monster hunter, struggles to find his place in a world in which people often prove more wicked than beasts.',
      img: 'assets/img/hero-witcher.jpg',
      art: 'assets/img/hero-witcher.jpg',
      meta: 'S1 · E1 · 1h 02m',
      type: 'tv',
    },
    {
      id: 'batman',
      title: 'The Batman',
      desc: 'When a sadistic serial killer begins murdering key political figures in Gotham, Batman is forced to investigate the city’s hidden corruption.',
      img: 'assets/img/hero-batman.jpg',
      art: 'assets/img/hero-batman.jpg',
      meta: 'Movie · 2h 56m',
      type: 'movie',
    },
    {
      id: 'squid',
      title: 'Squid Game',
      desc: 'Hundreds of cash-strapped players accept a strange invitation to compete in children’s games for a tempting prize, but the stakes are deadly.',
      img: 'assets/img/hero-squid.jpg',
      art: 'assets/img/hero-squid.jpg',
      meta: 'S1 · E1 · 60m',
      type: 'series',
    },
    {
      id: 'flash',
      title: 'The Flash',
      desc: 'Barry Allen awakens with a mysterious power — superhuman speed — and must master it to protect his city from the Rogues.',
      img: 'assets/img/the-flash.jpg',
      art: 'assets/img/the-flash.jpg',
      meta: 'Movie · 2h 24m',
      type: 'movie',
    },
  ];

  const CARDS = [
    { id: 'msmarvel', title: 'Ms. Marvel', row: 'continue', type: 'series', img: 'assets/img/ms-marvel.jpg', progress: 62, desc: 'Kamala Khan, a Pakistani American teenager from Jersey City, discovers she has superpowers and must balance her life as a high-schooler.' },
    { id: 'batman', title: 'The Batman', row: 'continue', type: 'movie', img: 'assets/img/the-batman.jpg', progress: 38, desc: 'Two years of stalking the streets as the Batman has led Bruce Wayne deep into the shadows of Gotham City.' },
    { id: 'johnwick4', title: 'John Wick: Chapter 4', row: 'continue', type: 'movie', img: 'assets/img/john-wick-4.jpg', progress: 81, desc: 'With the price on his head ever increasing, John Wick takes his fight against the High Table global.' },
    { id: 'wandavision', title: 'WandaVision', row: 'continue', type: 'series', img: 'assets/img/wandavision.jpg', progress: 24, desc: 'Blends the style of classic sitcoms with the Marvel Cinematic Universe in which Wanda and Vision suspect their suburban reality is not what it seems.' },
    { id: 'titans', title: 'Titans', row: 'trending', type: 'series', img: 'assets/img/titans.jpg', desc: 'Dick Grayson emerges from the shadows to become the leader of a fearless band of young heroes known as the Titans.' },
    { id: 'lucifer', title: 'Lucifer', row: 'trending', type: 'tv', img: 'assets/img/lucifer.jpg', desc: 'Lucifer Morningstar, bored and unhappy as the Lord of Hell, resigns his throne and abandons his kingdom for Los Angeles.' },
    { id: 'squidgame', title: 'Squid Game', row: 'trending', type: 'series', img: 'assets/img/squid-game.jpg', desc: 'Hundreds of cash-strapped players accept a strange invitation to compete in children’s games for a tempting prize.' },
    { id: 'flash', title: 'The Flash', row: 'trending', type: 'movie', img: 'assets/img/the-flash.jpg', desc: 'Barry Allen uses his super speed to change the past, but his attempt to save his family creates a world without superheroes.' },
  ];

  const state = {
    hero: 0,
    typeFilter: null,
    query: '',
    nav: 'home',
    added: new Set(),
    liked: new Set(),
    player: { playing: false, progress: 0, duration: 6120, timer: null, silent: false, muted: false },
    infoItem: null,
    heroTimer: null,
    heroPaused: false,
    sideOpener: null,
    popoverTrigger: null,
    panelOpener: null,
    navBefore: null,
    profile: 'Alex',
    settings: { autoplay: true, subtitles: true, quality: 'auto', notify: true, reminders: true },
    reminders: new Set(),
    recent: CARDS.filter((c) => c.row === 'continue').map((c) => ({ id: c.id, title: c.title, img: c.img, type: c.type, pct: c.progress || 0, at: 'Continue watching' })),
    nowPlaying: null,
    downloads: [
      { id: 'johnwick4', title: 'John Wick: Chapter 4', img: 'assets/img/john-wick-4.jpg', type: 'movie', size: 2.14, pct: 64 },
      { id: 'wandavision', title: 'WandaVision', img: 'assets/img/wandavision.jpg', type: 'series', size: 1.28, pct: 100 },
      { id: 'lucifer', title: 'Lucifer', img: 'assets/img/lucifer.jpg', type: 'tv', size: 3.42, pct: 22 },
    ],
  };

  /* ---------- guarded persistence (demo preferences only; never throws) ---------- */
  const STORE_KEY = 'iflix.demo.v1';
  const store = {
    read() {
      try {
        const raw = window.localStorage.getItem(STORE_KEY);
        const d = raw ? JSON.parse(raw) : null;
        return d && typeof d === 'object' ? d : null;
      } catch (e) { return null; }
    },
    write(data) {
      try { window.localStorage.setItem(STORE_KEY, JSON.stringify(data)); } catch (e) { /* storage blocked or full */ }
    },
  };
  function savePrefs() {
    store.write({
      added: [...state.added],
      liked: [...state.liked],
      reminders: [...state.reminders],
      settings: state.settings,
      profile: state.profile,
    });
  }
  {
    const saved = store.read();
    if (saved) {
      if (Array.isArray(saved.added)) state.added = new Set(saved.added.filter((x) => typeof x === 'string'));
      if (Array.isArray(saved.liked)) state.liked = new Set(saved.liked.filter((x) => typeof x === 'string'));
      if (Array.isArray(saved.reminders)) state.reminders = new Set(saved.reminders.filter((x) => typeof x === 'string'));
      if (saved.settings && typeof saved.settings === 'object') {
        const s = saved.settings;
        ['autoplay', 'subtitles', 'notify', 'reminders'].forEach((k) => { if (typeof s[k] === 'boolean') state.settings[k] = s[k]; });
        if (['auto', 'high', 'standard'].includes(s.quality)) state.settings.quality = s.quality;
      }
      if (saved.profile === 'Kids' || saved.profile === 'Alex') state.profile = saved.profile;
    }
  }

  const els = {
    heroArt: $('#heroArt'),
    heroTitle: $('#heroTitle'),
    heroDesc: $('#heroDesc'),
    heroDots: $('#heroDots'),
    heroAdd: $('#heroAdd'),
    heroLike: $('#heroLike'),
    railContinue: $('#railContinue'),
    railTrending: $('#railTrending'),
    emptyNote: $('#emptyNote'),
    popover: $('#popover'),
    toasts: $('#toasts'),
    sidebar: $('#sidebar'),
    scrim: $('#sideScrim'),
  };

  /* ---------- accessibility helpers ---------- */
  const mqMobile = window.matchMedia('(max-width: 940px)');
  const mqReduce = window.matchMedia('(prefers-reduced-motion: reduce)');

  function isVisible(el) {
    if (!el || !el.isConnected) return false;
    if (el.closest('[inert]')) return false;
    const r = el.getBoundingClientRect();
    if (r.width === 0 || r.height === 0) return false;
    const cs = getComputedStyle(el);
    return cs.visibility !== 'hidden' && cs.display !== 'none';
  }

  function focusableIn(container) {
    return $$('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])', container).filter(isVisible);
  }

  function trapTab(container, e) {
    if (e.key !== 'Tab') return;
    const items = focusableIn(container);
    if (!items.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (e.shiftKey && (document.activeElement === first || !container.contains(document.activeElement))) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && (document.activeElement === last || !container.contains(document.activeElement))) {
      e.preventDefault();
      first.focus();
    }
  }

  function syncSideInert() {
    const open = els.sidebar.classList.contains('is-open');
    els.sidebar.inert = mqMobile.matches && !open;
  }

  function focusMenuBtn() {
    const menuBtn = $('#menuBtn');
    if (isVisible(menuBtn)) menuBtn.focus();
  }

  /* ---------- toasts ---------- */
  function toast(msg) {
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = msg;
    els.toasts.append(el);
    setTimeout(() => {
      el.classList.add('is-leaving');
      setTimeout(() => el.remove(), 220);
    }, 2800);
    while (els.toasts.children.length > 3) els.toasts.firstElementChild.remove();
  }

  /* ---------- hero ---------- */
  function renderHero(index, { animate = true } = {}) {
    state.hero = (index + HEROES.length) % HEROES.length;
    const h = HEROES[state.hero];
    const apply = () => {
      els.heroArt.style.setProperty('--hero-img', `url('${h.img}')`);
      els.heroArt.style.backgroundImage = `url('${h.img}')`;
      els.heroArt.setAttribute('aria-label', `${h.title} artwork`);
      els.heroTitle.textContent = h.title;
      els.heroDesc.textContent = h.desc;
      updateHeroButtons();
      $$('button', els.heroDots).forEach((d, i) => {
        const active = i === state.hero;
        d.classList.toggle('is-active', active);
        d.setAttribute('aria-selected', String(active));
        d.setAttribute('tabindex', String(active ? 0 : -1));
      });
      const panel = $('#heroPanel');
      if (panel) panel.setAttribute('aria-labelledby', `heroTab-${state.hero}`);
    };
    if (animate) {
      els.heroArt.classList.add('is-fading');
      setTimeout(() => {
        apply();
        els.heroArt.classList.remove('is-fading');
      }, 160);
    } else apply();
  }

  function updateHeroButtons() {
    const h = HEROES[state.hero];
    els.heroAdd.classList.toggle('is-on', state.added.has(h.id));
    els.heroAdd.setAttribute('aria-pressed', String(state.added.has(h.id)));
    els.heroAdd.setAttribute('aria-label', state.added.has(h.id) ? 'Remove from My List' : 'Add to My List');
    els.heroLike.classList.toggle('is-on', state.liked.has(h.id));
    els.heroLike.setAttribute('aria-pressed', String(state.liked.has(h.id)));
    savePrefs();
  }

  function buildDots() {
    HEROES.forEach((h, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.id = `heroTab-${i}`;
      b.setAttribute('role', 'tab');
      b.setAttribute('aria-controls', 'heroPanel');
      b.setAttribute('aria-label', `Show ${h.title}`);
      b.setAttribute('aria-selected', String(i === 0));
      b.setAttribute('tabindex', String(i === 0 ? 0 : -1));
      b.addEventListener('click', () => {
        renderHero(i);
        restartHeroTimer();
      });
      els.heroDots.append(b);
    });
  }

  function updatePauseButton() {
    const btn = $('#heroPause');
    if (!btn) return;
    const paused = state.heroPaused || mqReduce.matches;
    btn.classList.toggle('is-paused', paused);
    btn.setAttribute('aria-label', paused ? 'Play featured titles rotation' : 'Pause featured titles rotation');
  }

  function restartHeroTimer() {
    clearInterval(state.heroTimer);
    state.heroTimer = null;
    if (mqReduce.matches || state.heroPaused) return;
    state.heroTimer = setInterval(() => {
      if (document.hidden || document.querySelector('dialog[open]')) return;
      renderHero(state.hero + 1);
    }, 7000);
  }

  /* ---------- rails ---------- */
  function filteredCards(row) {
    let list = CARDS.filter((c) => c.row === row);
    if (state.typeFilter) list = list.filter((c) => c.type === state.typeFilter);
    if (state.query) {
      const q = state.query.toLowerCase();
      list = list.filter((c) => c.title.toLowerCase().includes(q));
    }
    if (state.nav === 'mylist') list = list.filter((c) => state.added.has(c.id));
    return list;
  }

  function cardEl(c) {
    const wrap = document.createElement('div');
    wrap.className = 'card-wrap';
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'card';
    btn.dataset.id = c.id;
    btn.setAttribute('aria-label', `Play ${c.title}`);
    const img = document.createElement('img');
    img.src = c.img;
    img.alt = c.title;
    img.loading = 'lazy';
    btn.append(img);

    if (c.progress && !state.query && state.nav !== 'mylist') {
      const bar = document.createElement('span');
      bar.className = 'card-progress';
      bar.setAttribute('aria-hidden', 'true');
      const fill = document.createElement('span');
      fill.style.width = '0%';
      bar.append(fill);
      wrap.append(btn, bar);
      requestAnimationFrame(() => requestAnimationFrame(() => { fill.style.width = `${c.progress}%`; }));
    } else {
      wrap.append(btn);
    }

    const overlay = document.createElement('span');
    overlay.className = 'card-overlay';
    const title = document.createElement('span');
    title.className = 'card-title';
    title.textContent = c.title;
    const play = document.createElement('span');
    play.className = 'card-play';
    play.innerHTML = '<svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7L8 5Z"/></svg>';
    overlay.append(title, play);
    btn.append(overlay);

    btn.addEventListener('click', () => openInfo(c));
    return wrap;
  }

  function renderRails() {
    const cont = filteredCards('continue');
    const trend = filteredCards('trending');
    els.railContinue.replaceChildren(...cont.map(cardEl));
    els.railTrending.replaceChildren(...trend.map(cardEl));
    const empty = cont.length === 0 && trend.length === 0;
    els.emptyNote.hidden = !empty;
    $('#rowContinue').hidden = cont.length === 0;
    $('#rowTrending').hidden = trend.length === 0;
  }

  function resetFilters() {
    state.typeFilter = null;
    state.query = '';
    state.nav = 'home';
    if (!$('#searchInput').value) { /* noop */ } else $('#searchInput').value = '';
    $('#searchClear').hidden = true;
    setActiveNav('home');
    syncTypeButtons();
    renderRails();
  }

  /* ---------- sidebar / nav ---------- */
  function openSide(open, { restore = false } = {}) {
    const wasOpen = els.sidebar.classList.contains('is-open');
    const menuBtn = $('#menuBtn');
    if (open) {
      if (!wasOpen) state.sideOpener = document.activeElement instanceof HTMLElement ? document.activeElement : menuBtn;
      els.sidebar.classList.add('is-open');
    } else {
      els.sidebar.classList.remove('is-open');
    }
    els.scrim.classList.toggle('is-open', open);
    document.body.classList.toggle('side-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    syncSideInert();
    if (open) {
      const closeBtn = $('#sideClose');
      const target = isVisible(closeBtn) ? closeBtn : ($('.side-link.is-active', els.sidebar) || $('.side-link[data-nav]', els.sidebar));
      if (target && isVisible(target)) target.focus();
    } else if (wasOpen) {
      const opener = state.sideOpener && isVisible(state.sideOpener) ? state.sideOpener : null;
      state.sideOpener = null;
      const active = document.activeElement;
      const lostFocus = !active || active === document.body || !isVisible(active);
      if (restore || lostFocus) {
        if (opener) opener.focus();
        else focusMenuBtn();
      }
    }
  }

  function setActiveNav(key) {
    state.nav = key;
    $$('.side-link[data-nav]').forEach((b) => {
      const on = b.dataset.nav === key;
      b.classList.toggle('is-active', on);
      if (on) b.setAttribute('aria-current', 'page');
      else b.removeAttribute('aria-current');
    });
  }

  function syncTypeButtons() {
    $$('.top-links button[data-type]').forEach((b) => {
      const on = b.dataset.type === state.typeFilter;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', String(on));
    });
  }

  function handleNav(key, label) {
    openSide(false);
    if (key === 'logout') {
      if (state.nav !== 'home') state.navBefore = 'home';
      openPanel('logout');
      return;
    }
    if (PANEL_BUILDERS[key]) {
      if (state.nav !== key) state.navBefore = state.nav === 'mylist' ? 'home' : state.nav;
      setActiveNav(key);
      openPanel(key, label);
      return;
    }
    setActiveNav(key);
    if (key === 'home') {
      state.typeFilter = null;
      state.query = '';
      $('#searchInput').value = '';
      $('#searchClear').hidden = true;
      syncTypeButtons();
      renderRails();
      toast('Showing your Home feed');
    } else {
      toast(`${label} opened`);
    }
  }

  /* ---------- popover ---------- */
  function closePopover({ restore = false } = {}) {
    if (els.popover.hidden) return;
    const trigger = state.popoverTrigger;
    state.popoverTrigger = null;
    els.popover.hidden = true;
    $('#bellBtn').setAttribute('aria-expanded', 'false');
    $('#avatarBtn').setAttribute('aria-expanded', 'false');
    if (restore && trigger && isVisible(trigger)) trigger.focus();
  }

  function showPopover(anchor, label) {
    state.popoverTrigger = anchor;
    els.popover.setAttribute('aria-label', label);
    els.popover.hidden = false;
    positionPopover(anchor);
    anchor.setAttribute('aria-expanded', 'true');
    const first = focusableIn(els.popover)[0];
    if (first) first.focus();
    else els.popover.focus();
  }

  function positionPopover(anchor) {
    const r = anchor.getBoundingClientRect();
    const width = Math.min(320, window.innerWidth - 24);
    let left = Math.max(12, Math.min(window.innerWidth - width - 12, r.right - width));
    els.popover.style.top = `${r.bottom + 10}px`;
    els.popover.style.left = `${left}px`;
    els.popover.style.width = `${width}px`;
  }

  function openNotifications(anchor) {
    const items = [
      { img: 'assets/img/hero-witcher.jpg', title: 'The Witcher · New episode', sub: 'Season 3, Episode 4 is now available in 4K', read: false, go: { id: 'witcher', title: 'The Witcher', type: 'tv', img: 'assets/img/hero-witcher.jpg', desc: HEROES[0].desc } },
      { img: 'assets/img/titans.jpg', title: 'Because you watched Titans', sub: 'We found 3 new series you might like', read: false, go: () => CARDS.find((c) => c.id === 'titans') },
      { img: 'assets/img/squid-game.jpg', title: 'Squid Game is trending', sub: 'See what everyone is watching this week', read: true, go: () => CARDS.find((c) => c.id === 'squidgame') },
    ];
    els.popover.replaceChildren();
    const head = document.createElement('div');
    head.className = 'pop-head';
    head.innerHTML = '<span>Notifications</span>';
    const mark = document.createElement('button');
    mark.type = 'button';
    mark.textContent = 'Mark all read';
    mark.addEventListener('click', () => {
      $$('.pop-item', els.popover).forEach((i) => i.classList.add('is-read'));
      $('.dot', anchor)?.remove();
      toast('All notifications marked as read');
    });
    head.append(mark);
    els.popover.append(head);
    items.forEach((n) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = `pop-item${n.read ? ' is-read' : ''}`;
      const img = document.createElement('img');
      img.className = 'thumb';
      img.src = n.img;
      img.alt = '';
      const txt = document.createElement('span');
      const strong = document.createElement('strong');
      strong.textContent = n.title;
      const small = document.createElement('small');
      small.textContent = n.sub;
      txt.append(strong, small);
      b.append(img, txt);
      b.addEventListener('click', () => {
        b.classList.add('is-read');
        closePopover({ restore: true });
        const c = typeof n.go === 'function' ? n.go() : n.go;
        if (c) openInfo(c);
      });
      els.popover.append(b);
    });
    showPopover(anchor, 'Notifications');
  }

  function openAccount(anchor) {
    els.popover.replaceChildren();
    const head = document.createElement('div');
    head.className = 'pop-head';
    const wrap = document.createElement('span');
    wrap.style.display = 'flex';
    wrap.style.alignItems = 'center';
    wrap.style.gap = '10px';
    const img = document.createElement('img');
    img.src = 'assets/img/avatar.jpg';
    img.alt = '';
    img.className = 'pop-avatar';
    const who = document.createElement('span');
    who.innerHTML = `<strong style="display:block">${state.profile === 'Kids' ? 'Riley Morgan' : 'Alex Morgan'}</strong><small style="color:var(--dim);font-weight:500">${state.profile === 'Kids' ? 'Kids profile' : 'Premium plan'}</small>`;
    wrap.append(img, who);
    head.append(wrap);
    els.popover.append(head);
    [
      ['My List', 'mylist'],
      ['Downloads', 'downloads'],
      ['Settings', 'settings'],
      ['Help & Support', 'help'],
      ['Switch profile', 'profile'],
    ].forEach(([label, nav]) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'pop-item';
      b.textContent = label;
      b.addEventListener('click', () => {
        closePopover({ restore: true });
        handleNav(nav, label);
      });
      els.popover.append(b);
    });
    showPopover(anchor, 'Account menu');
  }

  /* ---------- info dialog ---------- */
  function openInfo(c) {
    state.infoItem = c;
    const h = HEROES.find((x) => x.id === c.id);
    $('#infoArt').style.backgroundImage = `url('${c.img}')`;
    $('#infoKicker').textContent = c.type === 'movie' ? 'Movie' : c.type === 'tv' ? 'TV Show' : 'Series';
    $('#infoTitle').textContent = c.title;
    $('#infoText').textContent = c.desc || h?.desc || '';
    $('#infoAdd').textContent = state.added.has(c.id) ? '✓ In My List' : '+ My List';
    const dlg = $('#infoDialog');
    if (typeof dlg.showModal === 'function') { if (!dlg.open) dlg.showModal(); } else dlg.setAttribute('open', '');
  }

  /* ---------- in-site panels (Settings · Help · My List · Recent · Downloads · Discover · Coming Soon · Profile · Logout) ---------- */
  const ALL_TITLES = [];
  {
    const seen = new Set();
    [...CARDS, ...HEROES.map((h) => ({ id: h.id, title: h.title, type: h.type, img: h.img, desc: h.desc }))].forEach((c) => {
      if (seen.has(c.title)) return;
      seen.add(c.title);
      ALL_TITLES.push(c);
    });
  }
  const typeLabel = (t) => (t === 'movie' ? 'Movie' : t === 'tv' ? 'TV Show' : 'Series');
  const COMING = [
    { id: 'c-witcher3', title: 'The Witcher: Season 3', type: 'tv', img: 'assets/img/hero-witcher.jpg', date: 'Fri, Jan 9', desc: 'Geralt, Yennefer and Ciri are drawn into the politics of the Continent as the war for the North escalates.' },
    { id: 'c-johnwick5', title: 'John Wick: Chapter 5', type: 'movie', img: 'assets/img/hero-johnwick.jpg', date: 'Fri, Feb 13', desc: 'The Baba Yaga returns for one last reckoning with the High Table.' },
    { id: 'c-squid2', title: 'Squid Game: The Challenge', type: 'series', img: 'assets/img/hero-squid.jpg', date: 'Fri, Mar 6', desc: 'Real players step into the games for a life-changing prize.' },
    { id: 'c-flash2', title: 'The Flash: Rogues', type: 'movie', img: 'assets/img/the-flash.jpg', date: 'Fri, Apr 3', desc: 'Barry Allen faces a team of his greatest enemies when the Rogues unite.' },
  ];

  function mk(tag, cls, text) {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function switchRow(label, hint, checked, onChange) {
    const row = mk('div', 'pl-switch');
    const txt = mk('div', 'txt');
    txt.append(mk('strong', null, label), mk('small', null, hint));
    const lab = mk('label', 'sw');
    const input = document.createElement('input');
    input.type = 'checkbox';
    input.checked = checked;
    input.setAttribute('aria-label', label);
    input.addEventListener('change', () => { onChange(input.checked); savePrefs(); });
    const knob = mk('i');
    knob.setAttribute('aria-hidden', 'true');
    lab.append(input, knob);
    row.append(txt, lab);
    return row;
  }

  function chipRow(options, active, onPick) {
    const wrap = mk('div', 'pl-chips');
    options.forEach(([value, label]) => {
      const b = mk('button', 'pl-chip', label);
      b.type = 'button';
      b.dataset.value = value;
      const sync = () => [...wrap.children].forEach((x) => {
        const on = x.dataset.value === active;
        x.classList.toggle('is-active', on);
        x.setAttribute('aria-pressed', String(on));
      });
      sync();
      b.addEventListener('click', () => { active = value; sync(); onPick(value); savePrefs(); });
      wrap.append(b);
    });
    return wrap;
  }

  function emptyBox(title, text) {
    const box = mk('div', 'pl-empty');
    box.append(mk('b', null, title), document.createTextNode(text));
    return box;
  }

  function rowThumb(src, tall) {
    const img = document.createElement('img');
    img.className = `pl-thumb${tall ? ' tall' : ''}`;
    img.src = src;
    img.alt = '';
    img.loading = 'lazy';
    return img;
  }

  function tileFor(c) {
    const b = mk('button', 'pl-tile');
    b.type = 'button';
    b.setAttribute('aria-label', `Open ${c.title}`);
    const img = document.createElement('img');
    img.src = c.img; img.alt = ''; img.loading = 'lazy';
    b.append(img, mk('span', null, c.title));
    b.addEventListener('click', () => openInfo(c));
    return b;
  }

  function playFrom(c, startPct) {
    const dur = c.type === 'movie' ? 7800 : 2880;
    recordPlay(c);
    openPlayer({ title: c.title, sub: `${typeLabel(c.type)} · ${c.type === 'movie' ? '2h 10m' : 'S1 · E1 · 48m'}`, art: c.img, duration: dur, start: Math.round((startPct / 100) * dur) });
  }

  function recordPlay(c) {
    const i = state.recent.findIndex((r) => r.title === c.title);
    if (i > -1) {
      const [r] = state.recent.splice(i, 1);
      r.at = 'Just now';
      r.pct = 0;
      state.recent.unshift(r);
    } else {
      state.recent.unshift({ id: c.id, title: c.title, img: c.img, type: c.type, pct: 0, at: 'Just now' });
    }
    if (state.recent.length > 8) state.recent.length = 8;
    state.nowPlaying = c.title;
  }

  let dlTimer = null;
  let dlLive = [];
  function stopDl() { clearInterval(dlTimer); dlTimer = null; }
  function startDl() {
    stopDl();
    if (!dlLive.length) return;
    dlTimer = setInterval(() => {
      if (document.hidden) return;
      let pending = false;
      dlLive.forEach((it) => {
        if (it.d.pct >= 100) return;
        it.d.pct = Math.min(100, it.d.pct + 4);
        it.fill.style.width = `${it.d.pct}%`;
        it.sub.textContent = it.d.pct >= 100 ? `${it.d.size.toFixed(2)} GB · Available offline` : `${it.d.size.toFixed(2)} GB · ${it.d.pct}% downloaded`;
        if (it.d.pct >= 100 && it.play) it.play.textContent = 'Play';
        if (it.d.pct < 100) pending = true;
      });
      if (!pending) stopDl();
    }, 900);
  }

  const PANEL_BUILDERS = {
    settings: {
      kicker: 'Preferences',
      title: 'Settings',
      sub: 'Playback and notification preferences for this device.',
      render(body) {
        const s = state.settings;
        body.append(mk('p', 'pl-group', 'Playback'));
        body.append(switchRow('Autoplay next episode', 'Start the next episode automatically when one finishes.', s.autoplay, (v) => { s.autoplay = v; }));
        body.append(switchRow('Subtitles', 'Show subtitles by default when they are available.', s.subtitles, (v) => { s.subtitles = v; }));
        const qual = mk('div', 'pl-switch stack');
        const qt = mk('div', 'txt');
        qt.append(mk('strong', null, 'Video quality'), mk('small', null, 'Auto adapts to your connection speed.'));
        qual.append(qt, chipRow([['auto', 'Auto'], ['high', 'High'], ['standard', 'Standard']], s.quality, (v) => { s.quality = v; }));
        body.append(qual);
        body.append(mk('p', 'pl-group', 'Notifications'));
        body.append(switchRow('New episodes & releases', 'Get notified when titles on My List are updated.', s.notify, (v) => { s.notify = v; }));
        body.append(switchRow('Watch reminders', 'Alerts before new episodes and live events start.', s.reminders, (v) => { s.reminders = v; }));
        body.append(mk('p', 'pl-note', 'Changes are saved automatically and apply to this device.'));
      },
    },

    help: {
      kicker: 'Support',
      title: 'Help & Support',
      sub: 'Answers to common questions, plus ways to reach the iFlix team.',
      render(body) {
        const FAQ = [
          ['How do I download titles for offline viewing?', 'Open Downloads from the sidebar, then choose Download next to any title. Finished downloads can be played without a connection from the same panel.'],
          ['Can I change the video quality?', 'Yes. Open Settings and pick Auto, High or Standard under Video quality. Auto is recommended and adapts to your connection.'],
          ['How do I manage My List?', 'Use the + button on any title to add it to My List. Open My List from the sidebar to see everything you saved, play it, or remove it again.'],
          ['Which devices can I watch on?', 'iFlix works in any modern browser on desktop, tablet and mobile. A Premium plan streams on up to four screens at the same time.'],
          ['How do I update my plan or payment method?', 'Open your Profile from the avatar menu to review your plan. Changes to billing take effect at the start of the next billing cycle.'],
        ];
        const field = mk('label', 'pl-field');
        field.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>';
        const input = document.createElement('input');
        input.type = 'search';
        input.placeholder = 'Search help topics';
        input.setAttribute('aria-label', 'Search help topics');
        field.append(input);
        const list = mk('div', 'pl-col');
        const entries = FAQ.map(([q, a]) => {
          const item = mk('div', 'pl-faq');
          const btn = mk('button', 'q');
          btn.type = 'button';
          btn.setAttribute('aria-expanded', 'false');
          btn.append(mk('span', null, q));
          btn.insertAdjacentHTML('beforeend', '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>');
          const ans = mk('div', 'a', a);
          btn.addEventListener('click', () => {
            const open = item.classList.toggle('is-open');
            btn.setAttribute('aria-expanded', String(open));
          });
          item.append(btn, ans);
          list.append(item);
          return { item, q: q.toLowerCase() };
        });
        const none = mk('p', 'pl-empty', 'No help topics match that search. Try “downloads”, “quality” or “list”.');
        none.hidden = true;
        list.append(none);
        input.addEventListener('input', () => {
          const term = input.value.trim().toLowerCase();
          let shown = 0;
          entries.forEach((e) => {
            const hit = !term || e.q.includes(term);
            e.item.hidden = !hit;
            if (hit) shown++;
          });
          none.hidden = shown > 0;
        });
        body.append(field, list, mk('p', 'pl-group', 'Contact us'));
        const contacts = [
          ['Live chat', '24/7 · average reply under 2 minutes'],
          ['Email', 'support@iflix.example · replies within 24 hours'],
          ['Phone', '1-800-IFLIX · daily, 8am – 10pm'],
        ];
        contacts.forEach(([t, d]) => {
          const card = mk('div', 'pl-contact');
          card.append(t, mk('small', null, d));
          body.append(card);
        });
      },
    },

    mylist: {
      kicker: 'Library',
      title: 'My List',
      sub: 'Titles you saved to watch later.',
      render(body) {
        const saved = ALL_TITLES.filter((c) => state.added.has(c.id));
        if (!saved.length) {
          body.append(emptyBox('My List is empty', 'Tap the + button on any title or on the hero to save it here.'));
          const browse = mk('button', 'pl-btn primary', 'Browse trending');
          browse.type = 'button';
          browse.style.alignSelf = 'center';
          browse.addEventListener('click', () => { closePanel(); setActiveNav('home'); toast('Showing your Home feed'); });
          body.append(browse);
          return;
        }
        body.append(mk('p', 'pl-note', `${saved.length} saved title${saved.length === 1 ? '' : 's'} · play from here or remove what you no longer need.`));
        saved.forEach((c) => {
          const row = mk('div', 'pl-row');
          const main = mk('div', 'pl-main');
          main.append(mk('span', 'pl-title', c.title), mk('span', 'pl-sub', `${typeLabel(c.type)} · Saved to My List`));
          const actions = mk('div', 'pl-actions');
          const play = mk('button', 'pl-btn primary', 'Play');
          play.type = 'button';
          play.addEventListener('click', () => playFrom(c, 0));
          const rm = mk('button', 'pl-icon');
          rm.type = 'button';
          rm.setAttribute('aria-label', `Remove ${c.title} from My List`);
          rm.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M5 7h14M10 7V5h4v2M7 7l1 12h8l1-12"/></svg>';
          rm.addEventListener('click', () => {
            state.added.delete(c.id);
            savePrefs();
            renderRails();
            if (HEROES.some((h) => h.id === c.id)) updateHeroButtons();
            toast(`${c.title} removed from My List`);
            openPanel('mylist');
          });
          actions.append(play, rm);
          row.append(rowThumb(c.img, true), main, actions);
          body.append(row);
        });
      },
    },

    recent: {
      kicker: 'Activity',
      title: 'Recent',
      sub: 'Pick up where you left off.',
      render(body) {
        if (!state.recent.length) {
          body.append(emptyBox('Nothing watched yet', 'Titles you play will show up here so you can resume them.'));
          return;
        }
        state.recent.forEach((r) => {
          const row = mk('div', 'pl-row');
          const main = mk('div', 'pl-main');
          const status = r.pct >= 100 ? 'Finished' : r.pct > 0 ? `${r.pct}% watched` : 'Started';
          main.append(mk('span', 'pl-title', r.title), mk('span', 'pl-sub', `${typeLabel(r.type)} · ${status} · ${r.at}`));
          const bar = mk('div', 'pl-bar');
          const fill = mk('span');
          fill.style.width = `${Math.max(r.pct, 2)}%`;
          bar.append(fill);
          main.append(bar);
          const actions = mk('div', 'pl-actions');
          const resume = mk('button', 'pl-btn primary', r.pct >= 100 ? 'Watch again' : 'Resume');
          resume.type = 'button';
          resume.addEventListener('click', () => playFrom(r, r.pct >= 100 ? 0 : r.pct));
          actions.append(resume);
          row.append(rowThumb(r.img, false), main, actions);
          body.append(row);
        });
      },
    },

    downloads: {
      kicker: 'Offline',
      title: 'Downloads',
      sub: 'Demo downloads — progress is simulated and stored only in this browser.',
      render(body) {
        const dl = state.downloads;
        if (!dl.length) {
          body.append(emptyBox('No downloads yet', 'Pick a title below to save it to this device.'));
        } else {
          const used = dl.reduce((n, d) => n + d.size, 0);
          body.append(mk('p', 'pl-note', `${used.toFixed(2)} GB of 15 GB used · downloads stay on this device until you remove them.`));
          dl.forEach((d) => {
            const row = mk('div', 'pl-row');
            const main = mk('div', 'pl-main');
            const sub = mk('span', 'pl-sub', d.pct >= 100 ? `${d.size.toFixed(2)} GB · Available offline` : `${d.size.toFixed(2)} GB · ${d.pct}% downloaded`);
            main.append(mk('span', 'pl-title', d.title), sub);
            const bar = mk('div', 'pl-bar');
            const fill = mk('span');
            fill.style.width = `${d.pct}%`;
            bar.append(fill);
            main.append(bar);
            const actions = mk('div', 'pl-actions');
            const play = mk('button', 'pl-btn primary', d.pct >= 100 ? 'Play' : 'Stream');
            play.type = 'button';
            play.addEventListener('click', () => openPlayer({ title: d.title, sub: `${typeLabel(d.type)} · ${d.pct >= 100 ? 'Offline' : 'Streaming'}`, art: d.img, duration: d.type === 'movie' ? 7800 : 2880 }));
            const rm = mk('button', 'pl-icon');
            rm.type = 'button';
            rm.setAttribute('aria-label', `Remove ${d.title} download`);
            rm.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M5 7h14M10 7V5h4v2M7 7l1 12h8l1-12"/></svg>';
            rm.addEventListener('click', () => {
              state.downloads = dl.filter((x) => x !== d);
              toast(`${d.title} removed from downloads`);
              openPanel('downloads');
            });
            actions.append(play, rm);
            row.append(rowThumb(d.img, false), main, actions);
            body.append(row);
            if (d.pct < 100) dlLive.push({ d, sub, fill, play });
          });
        }
        const avail = ALL_TITLES.filter((c) => !dl.some((d) => d.title === c.title)).slice(0, 5);
        if (avail.length) {
          body.append(mk('p', 'pl-group', 'Available to download'));
          avail.forEach((c) => {
            const row = mk('div', 'pl-row');
            const main = mk('div', 'pl-main');
            main.append(mk('span', 'pl-title', c.title), mk('span', 'pl-sub', `${typeLabel(c.type)} · ${(1 + (c.title.length % 20) / 10).toFixed(1)} GB`));
            const actions = mk('div', 'pl-actions');
            const add = mk('button', 'pl-btn', 'Download');
            add.type = 'button';
            add.addEventListener('click', () => {
              state.downloads.unshift({ id: c.id, title: c.title, img: c.img, type: c.type, size: 1 + (c.title.length % 20) / 10, pct: 0 });
              toast(`${c.title} queued for a demo download`);
              openPanel('downloads');
            });
            actions.append(add);
            row.append(rowThumb(c.img, false), main, actions);
            body.append(row);
          });
        }
        startDl();
      },
    },

    discover: {
      kicker: 'Browse',
      title: 'Discover',
      sub: 'Everything on iFlix — filter by type and open a title for details.',
      render(body) {
        let filter = 'all';
        const grid = mk('div', 'pl-grid');
        const paint = () => {
          const items = ALL_TITLES.filter((c) => filter === 'all' || c.type === filter);
          grid.replaceChildren(...items.map(tileFor));
        };
        const chips = chipRow([['all', 'All'], ['movie', 'Movies'], ['tv', 'TV Shows'], ['series', 'Series']], filter, (v) => { filter = v; paint(); });
        paint();
        body.append(chips, grid);
      },
    },

    coming: {
      kicker: 'Up next',
      title: 'Coming Soon',
      sub: 'New titles land every Friday. Set a reminder and we will let you know.',
      render(body) {
        COMING.forEach((c) => {
          const row = mk('div', 'pl-row');
          const main = mk('div', 'pl-main');
          main.append(mk('span', 'pl-title', c.title), mk('span', 'pl-sub', `${typeLabel(c.type)} · Premieres ${c.date}`));
          const actions = mk('div', 'pl-actions');
          const rem = mk('button', 'pl-btn', state.reminders.has(c.id) ? 'Reminder set' : 'Remind me');
          rem.type = 'button';
          rem.classList.toggle('is-on', state.reminders.has(c.id));
          rem.setAttribute('aria-pressed', String(state.reminders.has(c.id)));
          rem.addEventListener('click', () => {
            if (state.reminders.has(c.id)) { state.reminders.delete(c.id); toast(`Reminder removed for ${c.title}`); }
            else { state.reminders.add(c.id); toast(`We’ll remind you when ${c.title} arrives`); }
            savePrefs();
            openPanel('coming');
          });
          const details = mk('button', 'pl-btn primary', 'Details');
          details.type = 'button';
          details.addEventListener('click', () => openInfo(c));
          actions.append(rem, details);
          row.append(rowThumb(c.img, false), main, actions);
          body.append(row);
        });
      },
    },

    profile: {
      kicker: 'Account',
      title: 'Profile',
      sub: 'Account details and profiles on this plan.',
      render(body) {
        const kids = state.profile === 'Kids';
        const head = mk('div', 'pl-profile-head');
        const img = document.createElement('img');
        img.src = 'assets/img/avatar.jpg'; img.alt = '';
        const txt = mk('div');
        txt.append(mk('strong', null, kids ? 'Riley Morgan' : 'Alex Morgan'), mk('small', null, kids ? 'Kids profile · Safe mode · Member since 2021' : 'Premium plan · 4K UHD · 4 screens · Member since 2021'));
        head.append(img, txt);
        body.append(head, mk('p', 'pl-group', 'Switch profile'));
        [['Alex', 'Alex Morgan', 'Premium plan · 4K UHD · 4 screens'], ['Kids', 'Riley Morgan', 'Kids profile · Safe mode']].forEach(([key, name, meta]) => {
          const row = mk('div', 'pl-row');
          const main = mk('div', 'pl-main');
          main.append(mk('span', 'pl-title', name), mk('span', 'pl-sub', meta));
          const actions = mk('div', 'pl-actions');
          const use = mk('button', `pl-btn${state.profile === key ? ' is-on' : ' primary'}`, state.profile === key ? 'Current' : 'Switch');
          use.type = 'button';
          use.disabled = state.profile === key;
          if (state.profile === key) use.setAttribute('aria-current', 'true');
          use.addEventListener('click', () => {
            state.profile = key;
            savePrefs();
            toast(`Switched to ${name}’s profile`);
            openPanel('profile');
          });
          actions.append(use);
          row.append(rowThumb('assets/img/avatar.jpg', false), main, actions);
          body.append(row);
        });
        body.append(mk('p', 'pl-group', 'Session'));
        const out = mk('button', 'pl-contact', 'Log out');
        out.type = 'button';
        out.append(mk('small', null, 'Sign out of iFlix on this device.'));
        out.addEventListener('click', () => openPanel('logout'));
        body.append(out);
      },
    },

    logout: {
      kicker: 'Session',
      title: 'Log out',
      sub: 'You can sign back in at any time.',
      render(body, extra) {
        if (extra && extra.done) {
          const box = mk('div', 'pl-empty');
          box.append(mk('b', null, 'You’re signed out'), document.createTextNode('Your My List and settings stay saved on this device.'));
          const back = mk('button', 'pl-btn primary', 'Sign back in');
          back.type = 'button';
          back.style.marginTop = '14px';
          back.addEventListener('click', () => {
            state.profile = 'Alex';
            savePrefs();
            closePanel();
            setActiveNav('home');
            toast('Welcome back, Alex');
          });
          box.append(back);
          body.append(box);
          return;
        }
        body.append(mk('p', 'pl-note', 'Log out of iFlix on this device? Downloads stay available until you clear them.'));
        const row = mk('div', 'pl-col row');
        const confirm = mk('button', 'pl-btn primary', 'Log out');
        confirm.type = 'button';
        confirm.addEventListener('click', () => {
          toast('You have been logged out (demo)');
          openPanel('logout', { done: true });
        });
        const cancel = mk('button', 'pl-btn', 'Cancel');
        cancel.type = 'button';
        cancel.addEventListener('click', closePanel);
        row.append(confirm, cancel);
        body.append(row);
      },
    },
  };

  function openPanel(kind, extra) {
    const def = PANEL_BUILDERS[kind];
    if (!def) return;
    if (!$('#panelDialog').open) {
      state.panelOpener = document.activeElement instanceof HTMLElement && document.activeElement !== document.body ? document.activeElement : null;
    }
    dlLive = [];
    stopDl();
    $('#panelKicker').textContent = def.kicker || 'iFlix';
    $('#panelTitle').textContent = def.title;
    $('#panelSub').textContent = def.sub || '';
    const body = $('#panelBody');
    body.replaceChildren();
    def.render(body, extra);
    body.scrollTop = 0;
    const dlg = $('#panelDialog');
    if (typeof dlg.showModal === 'function') { if (!dlg.open) dlg.showModal(); } else dlg.setAttribute('open', '');
  }

  function onPanelClosed() {
    const dlg = $('#panelDialog');
    if (dlg.open) return;
    dlLive = [];
    stopDl();
    if (state.navBefore) {
      const prev = state.navBefore;
      state.navBefore = null;
      setActiveNav(prev);
    }
    const opener = state.panelOpener;
    state.panelOpener = null;
    const target = opener && isVisible(opener) ? opener : (isVisible($('#menuBtn')) ? $('#menuBtn') : null);
    if (target && document.activeElement !== target) target.focus();
    if (target) {
      setTimeout(() => {
        const active = document.activeElement;
        if (isVisible(target) && (!active || active === document.body || !isVisible(active))) target.focus();
      }, 0);
    }
  }

  function closePanel() {
    const dlg = $('#panelDialog');
    if (dlg.open) dlg.close(); else dlg.removeAttribute('open');
    onPanelClosed();
  }

  /* ---------- player ---------- */
  const player = state.player;
  function fmtTime(sec) {
    sec = Math.max(0, Math.floor(sec));
    const h = Math.floor(sec / 3600);
    const m = Math.floor((sec % 3600) / 60);
    const s = sec % 60;
    return h > 0 ? `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}` : `${m}:${String(s).padStart(2, '0')}`;
  }

  function openPlayer({ title, sub, art, duration, start = 0 }) {
    player.silent = true;
    player.playing = false;
    player.progress = start;
    player.duration = duration || 6120;
    player.muted = false;
    $('#playerTitle').textContent = title;
    $('#playerSub').textContent = sub || '';
    $('#playerArt').style.background = `#05060b url('${art}') center / cover no-repeat`;
    $('#playerDur').textContent = fmtTime(player.duration);
    $('#playerSeek').value = String((player.progress / player.duration) * 100);
    $('#playerTime').textContent = fmtTime(player.progress);
    $('#playerArt').classList.remove('is-playing');
    const dlg = $('#playerDialog');
    if (typeof dlg.showModal === 'function') { if (!dlg.open) dlg.showModal(); } else dlg.setAttribute('open', '');
    player.silent = false;
    setPlaying(true);
  }

  function setPlaying(on) {
    player.playing = on;
    const screen = $('#playerScreen');
    screen.classList.toggle('is-playing', on);
    $('#playerArt').classList.toggle('is-playing', on);
    $('#playerState').textContent = on ? 'Playing' : 'Paused';
    $('#playerToggle').setAttribute('aria-label', on ? 'Pause' : 'Play');
    $('#playerBig').setAttribute('aria-label', on ? 'Pause' : 'Play');
    clearInterval(player.timer);
    if (on) {
      player.timer = setInterval(() => {
        if (!player.playing || player.silent) return;
        player.progress += 1;
        if (player.progress >= player.duration) player.progress = 0;
        syncPlayer();
      }, 1000);
    }
  }

  function syncPlayer() {
    const pct = (player.progress / player.duration) * 100;
    if (!player.seeking) $('#playerSeek').value = String(pct);
    $('#playerTime').textContent = fmtTime(player.progress);
  }

  function toggleMute() {
    player.muted = !player.muted;
    $('#playerScreen').classList.toggle('is-muted', player.muted);
    $('#playerMute').setAttribute('aria-label', player.muted ? 'Unmute' : 'Mute');
  }

  function initPlayer() {
    const dlg = $('#playerDialog');
    $('#playerBig').addEventListener('click', () => setPlaying(!player.playing));
    $('#playerToggle').addEventListener('click', () => setPlaying(!player.playing));
    $('#playerMute').addEventListener('click', toggleMute);
    const seek = $('#playerSeek');
    seek.addEventListener('input', () => {
      player.seeking = true;
      player.progress = (Number(seek.value) / 100) * player.duration;
      $('#playerTime').textContent = fmtTime(player.progress);
    });
    seek.addEventListener('change', () => { player.seeking = false; });
    $('#playerClose').addEventListener('click', () => dlg.close());
    dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener('close', () => {
      setPlaying(false);
      clearInterval(player.timer);
      if (state.nowPlaying) {
        const r = state.recent.find((x) => x.title === state.nowPlaying);
        if (r) { r.pct = Math.min(100, Math.round((player.progress / player.duration) * 100)); r.at = 'Just now'; }
      }
    });
    dlg.addEventListener('keydown', (e) => {
      if (e.key === ' ' && e.target === dlg) { e.preventDefault(); setPlaying(!player.playing); }
    });
  }

  /* ---------- events ---------- */
  function init() {
    state.heroPaused = mqReduce.matches;
    buildDots();
    renderHero(0, { animate: false });
    renderRails();
    updatePauseButton();
    syncSideInert();
    syncTypeButtons();
    setActiveNav(state.nav);
    restartHeroTimer();

    $('#heroPlay').addEventListener('click', () => {
      const h = HEROES[state.hero];
      recordPlay({ id: h.id, title: h.title, img: h.art, type: h.type });
      openPlayer({ title: h.title, sub: h.meta, art: h.art, duration: h.type === 'movie' ? 6540 : 3720 });
    });
    els.heroAdd.addEventListener('click', () => {
      const h = HEROES[state.hero];
      if (state.added.has(h.id)) { state.added.delete(h.id); toast(`${h.title} removed from My List`); }
      else { state.added.add(h.id); toast(`${h.title} added to My List`); }
      updateHeroButtons();
      renderRails();
    });
    els.heroLike.addEventListener('click', () => {
      const h = HEROES[state.hero];
      if (state.liked.has(h.id)) { state.liked.delete(h.id); toast(`Removed your like from ${h.title}`); }
      else { state.liked.add(h.id); toast(`You liked ${h.title}`); }
      updateHeroButtons();
    });
    $('#hero').addEventListener('mouseenter', () => clearInterval(state.heroTimer));
    $('#hero').addEventListener('mouseleave', restartHeroTimer);
    $('#hero').addEventListener('focusin', () => clearInterval(state.heroTimer));
    $('#hero').addEventListener('focusout', (e) => {
      if (!e.relatedTarget || !$('#hero').contains(e.relatedTarget)) restartHeroTimer();
    });
    $('#heroPause').addEventListener('click', () => {
      if (mqReduce.matches) {
        state.heroPaused = true;
        updatePauseButton();
        restartHeroTimer();
        toast('Auto-rotation is off while reduced motion is enabled');
        return;
      }
      state.heroPaused = !state.heroPaused;
      updatePauseButton();
      restartHeroTimer();
    });
    els.heroDots.addEventListener('keydown', (e) => {
      const tabs = $$('button[role="tab"]', els.heroDots);
      const current = tabs.indexOf(document.activeElement);
      if (current < 0) return;
      let next = null;
      if (e.key === 'ArrowRight') next = (current + 1) % tabs.length;
      else if (e.key === 'ArrowLeft') next = (current - 1 + tabs.length) % tabs.length;
      else if (e.key === 'Home') next = 0;
      else if (e.key === 'End') next = tabs.length - 1;
      if (next == null) return;
      e.preventDefault();
      renderHero(next);
      restartHeroTimer();
      tabs[next].focus();
    });
    if (typeof mqReduce.addEventListener === 'function') {
      mqReduce.addEventListener('change', () => {
        if (mqReduce.matches) state.heroPaused = true;
        updatePauseButton();
        restartHeroTimer();
      });
    }
    if (typeof mqMobile.addEventListener === 'function') {
      mqMobile.addEventListener('change', () => {
        if (!mqMobile.matches && els.sidebar.classList.contains('is-open')) openSide(false, { restore: true });
        syncSideInert();
      });
    }

    // sidebar
    $('#menuBtn').addEventListener('click', () => {
      if (els.sidebar.classList.contains('is-open')) openSide(false, { restore: true });
      else openSide(true);
    });
    $('#sideClose').addEventListener('click', () => openSide(false, { restore: true }));
    els.scrim.addEventListener('click', () => openSide(false, { restore: true }));
    els.sidebar.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        openSide(false, { restore: true });
        return;
      }
      trapTab(els.sidebar, e);
    });
    $$('.side-link[data-nav]').forEach((b) => b.addEventListener('click', () => handleNav(b.dataset.nav, $('span', b)?.textContent || '')));
    $('#topBack').addEventListener('click', () => {
      if (window.history.length > 1) window.history.back(); else toast('You are on the Home feed');
    });

    // search
    const search = $('#searchInput');
    search.addEventListener('input', () => {
      state.query = search.value.trim();
      $('#searchClear').hidden = !state.query;
      renderRails();
    });
    $('#searchClear').addEventListener('click', () => {
      search.value = '';
      state.query = '';
      $('#searchClear').hidden = true;
      renderRails();
      search.focus();
    });

    // category links
    $$('.top-links button').forEach((b) => b.addEventListener('click', () => {
      const type = b.dataset.type;
      state.typeFilter = state.typeFilter === type ? null : type;
      syncTypeButtons();
      renderRails();
    }));

    $('#resetFilters').addEventListener('click', resetFilters);

    // popovers
    $('#bellBtn').addEventListener('click', (e) => {
      e.stopPropagation();
      const open = els.popover.hidden === false && els.popover.dataset.kind === 'notifications';
      closePopover();
      if (!open) { els.popover.dataset.kind = 'notifications'; openNotifications(e.currentTarget); }
    });
    $('#avatarBtn').addEventListener('click', (e) => {
      e.stopPropagation();
      const open = els.popover.hidden === false && els.popover.dataset.kind === 'account';
      closePopover();
      if (!open) { els.popover.dataset.kind = 'account'; openAccount(e.currentTarget); }
    });
    document.addEventListener('click', (e) => {
      if (!els.popover.hidden && !els.popover.contains(e.target) && !e.target.closest('#bellBtn') && !e.target.closest('#avatarBtn')) closePopover();
    });
    els.popover.addEventListener('keydown', (e) => trapTab(els.popover, e));
    window.addEventListener('resize', () => closePopover());
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      if (!els.popover.hidden) { e.preventDefault(); closePopover({ restore: true }); return; }
      if (els.sidebar.classList.contains('is-open')) { e.preventDefault(); openSide(false, { restore: true }); }
    });

    // info dialog
    const info = $('#infoDialog');
    $('#infoClose').addEventListener('click', () => info.close());
    info.addEventListener('click', (e) => { if (e.target === info) info.close(); });

    // in-site panel dialog
    const panel = $('#panelDialog');
    $('#panelClose').addEventListener('click', closePanel);
    panel.addEventListener('click', (e) => { if (e.target === panel) closePanel(); });
    panel.addEventListener('close', onPanelClosed);
    panel.addEventListener('cancel', onPanelClosed);
    // some browsers close a dialog on Escape without always firing close/cancel — watch the attribute too
    if ('MutationObserver' in window) {
      new MutationObserver(() => { if (!panel.open) onPanelClosed(); }).observe(panel, { attributes: true, attributeFilter: ['open'] });
    }
    $('#infoPlay').addEventListener('click', () => {
      const c = state.infoItem;
      info.close();
      if (c) {
        recordPlay(c);
        openPlayer({ title: c.title, sub: c.type === 'movie' ? 'Movie · 2h 10m' : 'S1 · E1 · 48m', art: c.img, duration: c.type === 'movie' ? 7800 : 2880 });
      }
    });
    $('#infoAdd').addEventListener('click', () => {
      const c = state.infoItem;
      if (!c) return;
      if (state.added.has(c.id)) { state.added.delete(c.id); toast(`${c.title} removed from My List`); }
      else { state.added.add(c.id); toast(`${c.title} added to My List`); }
      $('#infoAdd').textContent = state.added.has(c.id) ? '✓ In My List' : '+ My List';
      savePrefs();
      renderRails();
      if (HEROES.some((h) => h.id === c.id)) updateHeroButtons();
    });

    initPlayer();
  }

  init();
})();

/* ---------- motion: entrance reveals ---------- */
(() => {
  'use strict';
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (!('IntersectionObserver' in window)) return;

  const targets = [
    ...document.querySelectorAll('.side-top, .side-nav, .hero, #rowContinue, #rowTrending'),
  ];
  if (!targets.length) return;

  targets.forEach((el, i) => {
    el.classList.add('rv');
    el.style.transitionDelay = `${Math.min(i, 8) * 40}ms`;
  });

  const reveal = (el) => {
    el.classList.add('rv-in');
    const delay = parseInt(el.style.transitionDelay, 10) || 0;
    setTimeout(() => { el.style.transitionDelay = ''; }, 700 + delay);
  };

  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        reveal(entry.target);
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.05, rootMargin: '0px 0px -3% 0px' });

  targets.forEach((el) => io.observe(el));
})();
