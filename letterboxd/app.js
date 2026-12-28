(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  const FILMS = {
    marty: { id: 'marty', title: 'Marty Supreme', sub: '2025 · Comedy, Drama, Sport · 2h 30m', poster: 'assets/img/marty.jpg', wide: 'assets/img/hero.jpg', avg: '4.3', desc: 'A young table-tennis hustler with big dreams and an even bigger mouth chases greatness — and finds trouble — in 1950s New York.' },
    beating: { id: 'beating', title: 'Beating Hearts', sub: '2025 · Romance, Drama · 2h 27m', poster: 'assets/img/beating.jpg', avg: '4.0', desc: 'A reckless romance between two restless souls in a small port town, told across the years they keep finding their way back to each other.' },
    alien: { id: 'alien', title: 'Alien: Romulus', sub: '2024 · Horror, Sci-Fi · 1h 59m', poster: 'assets/img/fav1.jpg', avg: '3.8', desc: 'Young colonisers come face to face with the most terrifying life form in the universe while scavenging a derelict space station.' },
    whenfinish: { id: 'whenfinish', title: 'When You Finish Saving the World', sub: '2022 · Comedy, Drama · 1h 28m', poster: 'assets/img/fav2.jpg', avg: '3.4', desc: 'Evelyn and her teenage son Ziggy navigate the awkward space between them as each searches for connection in their own way.' },
    queen: { id: 'queen', title: 'Queen of Hearts', sub: '2025 · Adventure, Fantasy · 1h 52m', poster: 'assets/img/fav3.jpg', avg: '3.9', desc: 'A headstrong young royal trades the palace for the open sea and discovers a kingdom worth fighting for.' },
    honeymoon: { id: 'honeymoon', title: 'The Honeymoon', sub: '2025 · Comedy, Romance · 1h 44m', poster: 'assets/img/fav4.jpg', avg: '3.6', desc: 'A newlywed couple’s dream trip goes hilariously off-script when old flames and worse decisions show up uninvited.' },
    johnwick: { id: 'johnwick', title: 'John Wick: Chapter 3 – Parabellum', short: 'John Wick 3', sub: '2019 · Action, Crime, Thriller · 2h 11m', poster: 'assets/img/jw.jpg', avg: '4.1', desc: 'John Wick is on the run after killing a member of the international assassins’ guild — and with a $14 million price tag on his head.' },
  };
  const FRIEND_TILES = [
    { img: 'assets/img/tile1.jpg', film: 'alien', friend: 'Maya', rating: 4, text: 'Still thinking about that third act.' },
    { img: 'assets/img/tile2.jpg', film: 'marty', friend: 'Jordan', rating: 5, text: 'Instant classic. What a performance.' },
    { img: 'assets/img/tile3.jpg', film: 'queen', friend: 'Theo', rating: 4, text: 'Big screen, bigger feelings.' },
    { img: 'assets/img/tile4.jpg', film: 'honeymoon', friend: 'Nina', rating: 3, text: 'Chaotic, but I laughed a lot.' },
  ];
  const AVS = ['assets/img/av1.jpg', 'assets/img/av2.jpg', 'assets/img/av3.jpg', 'assets/img/av4.jpg'];

  const state = {
    watchlist: new Set(),
    ratings: { beating: 4, johnwick: 4 },
    following: true,
    tab: 'today',
    searchFilter: 'All',
    reviews: [
      { name: 'Maya', avatar: AVS[0], time: '2h', film: 'Beating Hearts', stars: 4, text: 'A love story with a pulse. The two leads are electric together and the soundtrack is perfect.' },
      { name: 'Theo', avatar: AVS[2], time: '5h', film: 'Alien: Romulus', stars: 4, text: 'Tense, grimy, practical — exactly what I want from this franchise. Watched it with the lights off.' },
    ],
    journal: [
      { film: 'beating', date: 'Dec 25', stars: 4, note: 'Rewatched' },
      { film: 'johnwick', date: 'Dec 22', stars: 4, note: 'First watch' },
    ],
    logPick: 'marty',
    logStars: 0,
    reviewPick: 'marty',
    reviewStars: 0,
    lists: [],
    muted: false,
    reports: [],
  };

  const hostLayers = {};

  /* ---------- local persistence (this device only) ---------- */
  const STORE_KEY = 'letterboxd-local-v1';
  function saveLocal() {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify({
        watchlist: [...state.watchlist],
        ratings: state.ratings,
        following: state.following,
        journal: state.journal,
        reviews: state.reviews,
        lists: state.lists,
        muted: state.muted,
        reports: state.reports,
      }));
    } catch { /* storage unavailable — session stays in memory */ }
  }
  function loadLocal() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (!raw) return;
      const d = JSON.parse(raw);
      if (Array.isArray(d.watchlist)) state.watchlist = new Set(d.watchlist.filter((id) => FILMS[id]));
      if (d.ratings && typeof d.ratings === 'object') Object.assign(state.ratings, d.ratings);
      if (typeof d.following === 'boolean') state.following = d.following;
      if (Array.isArray(d.journal) && d.journal.length) state.journal = d.journal.filter((j) => FILMS[j.film]);
      if (Array.isArray(d.reviews) && d.reviews.length) state.reviews = d.reviews;
      if (Array.isArray(d.lists)) state.lists = d.lists;
      state.muted = !!d.muted;
      if (Array.isArray(d.reports)) state.reports = d.reports;
    } catch { /* ignore corrupt storage */ }
  }

  /* ---------- clipboard with honest feedback ----------
     Only report success when the clipboard write actually resolved. If the
     browser blocks it (permissions, insecure context, no user gesture) we say
     so and hand the link over for a manual copy — never a false "copied". */
  async function copyText(text) {
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch { /* blocked */ }
    return false;
  }

  /* ---------- helpers ---------- */
  function toast(msg) {
    const box = $('#toasts');
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = msg;
    box.append(el);
    setTimeout(() => { el.classList.add('is-leaving'); setTimeout(() => el.remove(), 200); }, 2400);
    while (box.children.length > 3) box.firstElementChild.remove();
  }

  function starsHtml(n, max = 5) {
    let s = '';
    for (let i = 1; i <= max; i++) s += `<span class="${i <= Math.round(n) ? '' : 'off'}">★</span>`;
    return s;
  }

  function filmStars(filmId) {
    if (state.ratings[filmId] != null) return state.ratings[filmId];
    return Number(FILMS[filmId]?.avg || 0);
  }

  /* ---------- sheets (modal dialogs: trap focus, inert background, restore opener) ---------- */
  const sheetState = {
    activeLayer: null,
    opener: null,
    inerted: [],
    hideTimers: new Map(),
  };

  function ensureHost(which) {
    const screen = which === 'home' ? $('#screenHome') : $('#screenProfile');
    let layer = screen.querySelector('.sheet-layer');
    if (!layer) {
      layer = document.createElement('div');
      layer.className = 'sheet-layer';
      layer.dataset.host = which;
      layer.hidden = true;
      layer.inert = true;
      screen.append(layer);
    }
    return layer;
  }

  function sheetFocusable(sheet) {
    return $$('a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])', sheet)
      .filter((el) => el.getClientRects().length > 0 && !el.closest('[inert]'));
  }

  function lockBackground(layer) {
    unlockBackground();
    sheetState.inerted = [];
    $$('.screen > *').forEach((el) => {
      if (el === layer || el.inert) return;
      el.inert = true;
      sheetState.inerted.push(el);
    });
  }

  function unlockBackground() {
    sheetState.inerted.forEach((el) => { el.inert = false; });
    sheetState.inerted = [];
  }

  function closeSheet(which) {
    const layers = which ? [hostLayers[which]] : Object.values(hostLayers);
    let closed = false;
    layers.forEach((l) => {
      if (!l || !l.classList.contains('is-open')) return;
      closed = true;
      l.classList.remove('is-open');
      l.inert = true;
      const pending = sheetState.hideTimers.get(l);
      if (pending) clearTimeout(pending);
      sheetState.hideTimers.set(l, setTimeout(() => {
        sheetState.hideTimers.delete(l);
        if (!l.classList.contains('is-open')) {
          l.hidden = true;
          l.replaceChildren();
        }
      }, 360));
    });
    if (!closed) return;
    if (sheetState.activeLayer && !sheetState.activeLayer.classList.contains('is-open')) sheetState.activeLayer = null;
    unlockBackground();
    const opener = sheetState.opener;
    sheetState.opener = null;
    if (opener && opener.isConnected && opener.getClientRects().length && !opener.closest('[inert]')) {
      opener.focus({ preventScroll: true });
    } else {
      const fallback = $('.tabbar-item.is-active, .tabbar-item') || $('#watchlistBtn');
      fallback?.focus?.({ preventScroll: true });
    }
  }

  function openSheet(which, label, build) {
    const layer = hostLayers[which] || (hostLayers[which] = ensureHost(which));
    if (!sheetState.activeLayer) {
      const ae = document.activeElement;
      sheetState.opener = ae && ae !== document.body && !ae.closest?.('.sheet-layer') ? ae : null;
    }
    const pending = sheetState.hideTimers.get(layer);
    if (pending) { clearTimeout(pending); sheetState.hideTimers.delete(layer); }
    layer.hidden = false;
    layer.inert = false;
    layer.replaceChildren();
    const backdrop = document.createElement('div');
    backdrop.className = 'sheet-backdrop';
    backdrop.addEventListener('click', () => closeSheet(which));
    const sheet = document.createElement('div');
    sheet.className = 'sheet';
    sheet.setAttribute('role', 'dialog');
    sheet.setAttribute('aria-modal', 'true');
    sheet.setAttribute('aria-label', label);
    const handle = document.createElement('div');
    handle.className = 'sheet-handle';
    sheet.append(handle);
    build(sheet, () => closeSheet(which));
    layer.append(backdrop, sheet);
    layer.classList.add('is-open');
    sheetState.activeLayer = layer;
    lockBackground(layer);
    setTimeout(() => {
      if (!layer.classList.contains('is-open')) return;
      sheetFocusable(sheet)[0]?.focus({ preventScroll: true });
    }, 60);
  }

  function starPicker(initial, onChange) {
    const wrap = document.createElement('div');
    const row = document.createElement('div');
    row.className = 'sh-stars';
    row.setAttribute('role', 'group');
    row.setAttribute('aria-label', 'Rate this film');
    const label = document.createElement('span');
    label.className = 'sh-stars-label';
    const stars = [];
    let value = initial || 0;
    const render = () => {
      stars.forEach((b, i) => {
        b.classList.toggle('on', i < value);
        b.setAttribute('aria-label', `Rate ${i + 1} star${i ? 's' : ''}`);
      });
      label.textContent = value ? `Your rating: ${value}/5` : 'Tap a star to rate';
    };
    for (let i = 1; i <= 5; i++) {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'sh-star'; b.innerHTML = '★';
      b.addEventListener('click', () => {
        value = i;
        render();
        onChange?.(value);
      });
      stars.push(b);
      row.append(b);
    }
    wrap.append(row, label);
    render();
    return wrap;
  }

  function btn(text, cls, onClick) {
    const b = document.createElement('button');
    b.type = 'button'; b.className = `sh-btn ${cls || ''}`.trim(); b.textContent = text;
    if (onClick) b.addEventListener('click', onClick);
    return b;
  }

  function movieSheet(which, film, { badge } = {}) {
    openSheet(which, film.title, (sheet, close) => {
      const head = document.createElement('div');
      head.className = 'sh-movie';
      const img = document.createElement('img');
      img.src = film.poster; img.alt = `${film.title} poster`;
      const meta = document.createElement('div');
      meta.className = 'sh-meta';
      const h3 = document.createElement('h2'); h3.textContent = film.title;
      const sub = document.createElement('p'); sub.className = 'sh-sub'; sub.textContent = film.sub;
      const avg = document.createElement('p'); avg.className = 'sh-sub'; avg.textContent = `★ ${film.avg} average · ${film.avg >= 4 ? 'Loved by fans' : 'Well liked'}`;
      meta.append(h3, sub, avg);
      head.append(img, meta);
      sheet.append(head);
      const desc = document.createElement('p');
      desc.className = 'sh-desc';
      desc.style.cssText = 'font-size:.78em;line-height:1.55;color:#d3d3d8;margin:.4em 0 .2em;';
      desc.textContent = film.desc;
      sheet.append(desc);
      if (badge) {
        const b = document.createElement('p'); b.className = 'sh-note'; b.textContent = badge; sheet.append(b);
      }
      const rateWrap = document.createElement('div');
      rateWrap.append(starPicker(state.ratings[film.id], (v) => {
        state.ratings[film.id] = v;
        autoJournal(film.id, v);
        saveLocal();
        toast(`You rated ${film.short || film.title} ${v}★`);
        renderPanels();
      }));
      sheet.append(rateWrap);
      const actions = document.createElement('div');
      actions.className = 'sh-actions';
      const inList = state.watchlist.has(film.id);
      const wl = btn(inList ? '✓ In watchlist' : '＋ Add to watchlist', `primary${inList ? ' is-on' : ''}`, () => {
        if (state.watchlist.has(film.id)) state.watchlist.delete(film.id); else state.watchlist.add(film.id);
        const on = state.watchlist.has(film.id);
        wl.textContent = on ? '✓ In watchlist' : '＋ Add to watchlist';
        wl.classList.toggle('is-on', on);
        if (film.id === 'marty') syncWatchlistButton();
        saveLocal();
        renderPanels();
        toast(on ? `${film.title} added to watchlist` : `${film.title} removed from watchlist`);
      });
      actions.append(wl, btn('Close', '', close));
      sheet.append(actions);
    });
  }

  function autoJournal(filmId, stars) {
    const existing = state.journal.findIndex((j) => j.film === filmId);
    if (existing !== -1) { state.journal[existing].stars = stars; state.journal[existing].date = 'Just now'; }
    else state.journal.unshift({ film: filmId, date: 'Just now', stars, note: 'Rated' });
  }

  function friendsSheet(which) {
    openSheet(which, 'Friend’s box', (sheet, close) => {
      const row = document.createElement('div');
      row.className = 'sh-close-row';
      const h = document.createElement('h2'); h.className = 'sh-title'; h.style.margin = '0'; h.textContent = 'Friend’s box';
      row.append(h, btn('Close', '', close));
      sheet.append(row);
      FRIEND_TILES.forEach((t, i) => {
        const r = document.createElement('button');
        r.type = 'button';
        r.className = 'sh-list-row';
        r.style.cssText = 'width:100%;background:transparent;border-left:0;border-right:0;border-top:0;text-align:left;';
        const img = document.createElement('img'); img.className = 'sh-ava'; img.src = AVS[i % AVS.length]; img.alt = '';
        const main = document.createElement('div'); main.className = 'slr-main';
        const strong = document.createElement('strong'); strong.textContent = `${t.friend} rated ${FILMS[t.film].title}`;
        const small = document.createElement('small'); small.textContent = `“${t.text}”`;
        main.append(strong, small);
        const st = document.createElement('span'); st.className = 'slr-stars'; st.innerHTML = starsHtml(t.rating);
        r.append(img, main, st);
        r.addEventListener('click', () => movieSheet(which, FILMS[t.film], { badge: `${t.friend} · ${t.text}` }));
        sheet.append(r);
      });
      const wrap = document.createElement('div');
      wrap.className = 'sh-movie';
      wrap.style.cssText = 'display:grid;grid-template-columns:repeat(4,1fr);gap:.5em;margin-top:.7em;';
      FRIEND_TILES.forEach((t) => {
        const b = document.createElement('button');
        b.type = 'button'; b.style.cssText = 'padding:0;border:0;border-radius:.8em;overflow:hidden;aspect-ratio:1;background:#222;';
        b.setAttribute('aria-label', `Open ${FILMS[t.film].title}`);
        const im = document.createElement('img'); im.src = t.img; im.alt = ''; im.style.cssText = 'width:100%;height:100%;object-fit:cover;';
        b.append(im);
        b.addEventListener('click', () => movieSheet(which, FILMS[t.film], { badge: `${t.friend} · ${t.text}` }));
        wrap.append(b);
      });
      sheet.append(wrap);
    });
  }

  function activitySheet(which) {
    openSheet(which, 'Activity', (sheet, close) => {
      const row = document.createElement('div'); row.className = 'sh-close-row';
      const h = document.createElement('h2'); h.className = 'sh-title'; h.style.margin = '0'; h.textContent = 'Recent activity';
      row.append(h, btn('Close', '', close)); sheet.append(row);
      const items = [
        { ava: AVS[0], title: 'Maya rated Beating Hearts', sub: '★★★★☆ · 2 hours ago' },
        { ava: AVS[1], title: 'Jordan added Marty Supreme to his watchlist', sub: '5 hours ago' },
        { ava: AVS[2], title: 'Theo reviewed Alien: Romulus', sub: '“Tense, grimy, practical…” · Yesterday' },
        { ava: AVS[3], title: 'Nina liked your list “Comfort rewatches”', sub: '2 days ago' },
        { ava: AVS[0], title: 'Maya started following you', sub: '3 days ago' },
        ...state.journal.slice(0, 2).map((j) => ({ ava: AVS[1], title: `You logged ${FILMS[j.film].title}`, sub: `${'★'.repeat(j.stars)}${'☆'.repeat(5 - j.stars)} · ${j.date}` })),
      ];
      items.forEach((it) => {
        const r = document.createElement('div'); r.className = 'sh-list-row';
        const img = document.createElement('img'); img.className = 'sh-ava'; img.src = it.ava; img.alt = '';
        const main = document.createElement('div'); main.className = 'slr-main';
        const strong = document.createElement('strong'); strong.textContent = it.title;
        const small = document.createElement('small'); small.textContent = it.sub;
        main.append(strong, small); r.append(img, main); sheet.append(r);
      });
    });
  }

  function logSheet(which) {
    state.logPick = 'marty'; state.logStars = 0;
    const items = ['marty', 'beating', 'alien', 'whenfinish', 'queen', 'honeymoon', 'johnwick'];
    openSheet(which, 'Log a film', (sheet, close) => {
      const row = document.createElement('div'); row.className = 'sh-close-row';
      const h = document.createElement('h2'); h.className = 'sh-title'; h.style.margin = '0'; h.textContent = 'Log a film';
      row.append(h, btn('Close', '', close)); sheet.append(row);
      const chips = document.createElement('div'); chips.className = 'sh-pick-row';
      const note = document.createElement('p'); note.className = 'sh-note';
      note.textContent = 'Pick a film, rate it, and it will be saved to your journal.';
      const pickerWrap = document.createElement('div');
      const starsBox = document.createElement('div');
      let picker = null;
      const renderPicker = () => {
        starsBox.replaceChildren(starPicker(state.logStars, (v) => { state.logStars = v; }));
        picker = starsBox.firstChild;
      };
      renderPicker();
      items.forEach((id) => {
        const c = document.createElement('button');
        c.type = 'button'; c.className = 'sh-chip' + (id === state.logPick ? ' is-active' : '');
        c.textContent = FILMS[id].short || FILMS[id].title;
        c.addEventListener('click', () => {
          state.logPick = id;
          $$('.sh-chip', chips).forEach((x) => x.classList.toggle('is-active', x === c));
        });
        chips.append(c);
      });
      sheet.append(chips, note, starsBox);
      const actions = document.createElement('div'); actions.className = 'sh-actions';
      actions.append(
        btn('Save log', 'green', () => {
          if (!state.logPick) { toast('Pick a film first'); return; }
          if (!state.logStars) { toast('Add a star rating to save your log'); return; }
          state.ratings[state.logPick] = state.logStars;
          state.journal.unshift({ film: state.logPick, date: 'Just now', stars: state.logStars, note: 'Logged' });
          saveLocal();
          renderPanels();
          toast(`Logged ${FILMS[state.logPick].title} · ${state.logStars}★ · saved on this device`);
          close();
        }),
        btn('Cancel', '', close),
      );
      sheet.append(actions);
    });
  }

  function reviewSheet(which) {
    state.reviewPick = 'marty'; state.reviewStars = 0;
    const items = ['marty', 'beating', 'alien', 'whenfinish', 'queen', 'honeymoon', 'johnwick'];
    openSheet(which, 'Write a review', (sheet, close) => {
      const row = document.createElement('div'); row.className = 'sh-close-row';
      const h = document.createElement('h2'); h.className = 'sh-title'; h.style.margin = '0'; h.textContent = 'Write a review';
      row.append(h, btn('Close', '', close)); sheet.append(row);
      const chips = document.createElement('div'); chips.className = 'sh-pick-row';
      items.forEach((id) => {
        const c = document.createElement('button');
        c.type = 'button'; c.className = 'sh-chip' + (id === state.reviewPick ? ' is-active' : '');
        c.textContent = FILMS[id].short || FILMS[id].title;
        c.addEventListener('click', () => {
          state.reviewPick = id;
          $$('.sh-chip', chips).forEach((x) => x.classList.toggle('is-active', x === c));
        });
        chips.append(c);
      });
      sheet.append(chips);
      const starsBox = document.createElement('div');
      starsBox.append(starPicker(state.reviewStars, (v) => { state.reviewStars = v; }));
      sheet.append(starsBox);
      const ta = document.createElement('textarea');
      ta.className = 'sh-input';
      ta.placeholder = 'What did you think?';
      ta.setAttribute('aria-label', 'Review text');
      sheet.append(ta);
      const actions = document.createElement('div'); actions.className = 'sh-actions';
      actions.append(
        btn('Post review', 'green', () => {
          if (!state.reviewStars) { toast('Pick a star rating first'); return; }
          if (!ta.value.trim()) { toast('Write a few words about the film'); ta.focus(); return; }
          if (!state.ratings[state.reviewPick]) state.ratings[state.reviewPick] = state.reviewStars;
          autoJournal(state.reviewPick, state.reviewStars);
          state.reviews.unshift({ name: 'You', avatar: AVS[1], time: 'now', film: FILMS[state.reviewPick].title, stars: state.reviewStars, text: ta.value.trim() });
          saveLocal();
          renderPanels();
          setTab('reviews');
          toast('Review posted — saved on this device');
          close();
        }),
        btn('Cancel', '', close),
      );
      sheet.append(actions);
    });
  }

  function profileMoreSheet() {
    openSheet('profile', 'Profile options', (sheet, close) => {
      const row = document.createElement('div'); row.className = 'sh-close-row';
      const h = document.createElement('h2'); h.className = 'sh-title'; h.style.margin = '0'; h.textContent = 'sarah.lg';
      row.append(h, btn('Close', '', close)); sheet.append(row);
      const copy = document.createElement('button');
      copy.type = 'button'; copy.className = 'sh-btn'; copy.style.cssText = 'width:100%;margin-bottom:.5em;';
      copy.textContent = 'Copy profile link';
      copy.addEventListener('click', async () => {
        const ok = await copyText(location.href);
        if (ok) { toast('Profile link copied to clipboard'); close(); }
        else {
          toast('Clipboard is blocked here — opening the link so you can copy it by hand');
          shareSheet();
        }
      });
      sheet.append(copy);
      [['Share profile', shareSheet], [state.muted ? 'Unmute sarah.lg' : 'Mute sarah.lg', muteSheet], ['Report profile', reportSheet]].forEach(([label, open]) => {
        const b = document.createElement('button');
        b.type = 'button'; b.className = 'sh-btn'; b.style.cssText = 'width:100%;margin-bottom:.5em;';
        b.textContent = label;
        b.addEventListener('click', open);
        sheet.append(b);
      });
    });
  }

  function profileSeeAllSheet() {
    openSheet('profile', 'All activity', (sheet, close) => {
      const row = document.createElement('div'); row.className = 'sh-close-row';
      const h = document.createElement('h2'); h.className = 'sh-title'; h.style.margin = '0'; h.textContent = 'Recent activity';
      row.append(h, btn('Close', '', close)); sheet.append(row);
      const items = [
        { film: 'johnwick', text: 'Rated John Wick 3', stars: 4, time: '2 hours ago' },
        { film: 'alien', text: 'Favorited Alien: Romulus', stars: 5, time: 'Yesterday' },
        { film: 'beating', text: 'Reviewed Beating Hearts', stars: 4, time: '3 days ago' },
        { film: 'marty', text: 'Added Marty Supreme to watchlist', stars: 0, time: '5 days ago' },
        { film: 'queen', text: 'Favorited Queen of Hearts', stars: 0, time: '1 week ago' },
      ];
      items.forEach((it) => {
        const f = FILMS[it.film];
        const r = document.createElement('button');
        r.type = 'button'; r.className = 'sh-list-row';
        r.style.cssText = 'width:100%;background:transparent;border-left:0;border-right:0;border-top:0;text-align:left;';
        const img = document.createElement('img'); img.src = f.poster; img.alt = ''; img.style.cssText = 'width:2.4em;height:3.4em;border-radius:.45em;object-fit:cover;flex:none;';
        const main = document.createElement('div'); main.className = 'slr-main';
        const strong = document.createElement('strong'); strong.textContent = it.text;
        const small = document.createElement('small'); small.textContent = it.time;
        main.append(strong, small);
        r.append(img, main);
        if (it.stars) { const st = document.createElement('span'); st.className = 'slr-stars'; st.innerHTML = starsHtml(it.stars); r.append(st); }
        r.addEventListener('click', () => movieSheet('profile', f));
        sheet.append(r);
      });
    });
  }

  /* ---------- shared sheet builders (profile / friends / lists panels) ---------- */
  function starsText(n) { return '★'.repeat(n) + '☆'.repeat(5 - n); }

  function sheetHead(sheet, title, close) {
    const row = document.createElement('div'); row.className = 'sh-close-row';
    const h = document.createElement('h2'); h.className = 'sh-title'; h.style.margin = '0'; h.textContent = title;
    row.append(h, btn('Close', '', close));
    sheet.append(row);
    return row;
  }

  function listSheetRow({ img, title, sub, side, onClick }) {
    const r = document.createElement(onClick ? 'button' : 'div');
    r.className = 'sh-list-row';
    if (onClick) {
      r.type = 'button';
      r.style.cssText = 'width:100%;background:transparent;border-left:0;border-right:0;border-top:0;text-align:left;';
    }
    if (img) { const im = document.createElement('img'); im.className = 'sh-ava'; im.src = img; im.alt = ''; r.append(im); }
    const main = document.createElement('div'); main.className = 'slr-main';
    const strong = document.createElement('strong'); strong.textContent = title;
    main.append(strong);
    if (sub) { const small = document.createElement('small'); small.textContent = sub; main.append(small); }
    r.append(main);
    if (side) { const s = document.createElement('span'); s.className = 'slr-stars'; s.textContent = side; r.append(s); }
    if (onClick) r.addEventListener('click', onClick);
    return r;
  }

  function friendsMoreSheet() {
    openSheet('home', 'Friend’s box options', (sheet, close) => {
      sheetHead(sheet, 'Friend’s box', close);
      const note = document.createElement('p'); note.className = 'sh-note';
      note.textContent = '4 friends shared films today. Tap one to open the film.';
      sheet.append(note);
      FRIEND_TILES.forEach((t, i) => {
        sheet.append(listSheetRow({
          img: AVS[i % AVS.length],
          title: `${t.friend} rated ${FILMS[t.film].title}`,
          sub: `“${t.text}”`,
          side: starsText(t.rating),
          onClick: () => movieSheet('home', FILMS[t.film], { badge: `${t.friend} · ${t.text}` }),
        }));
      });
      const actions = document.createElement('div'); actions.className = 'sh-actions';
      actions.append(
        btn('Open full box', 'primary', () => friendsSheet('home')),
        btn('Refresh', '', () => { renderFriends(); toast('Friend’s box refreshed'); close(); }),
      );
      sheet.append(actions);
    });
  }

  function topSheet() {
    openSheet('profile', 'Top fans', (sheet, close) => {
      sheetHead(sheet, 'sarah.lg · Top 19.9%', close);
      [
        ['Films logged', '214 this year'],
        ['Ratings given', '187'],
        ['Average rating', '3.8 ★'],
        ['Favourite genre', 'Sci-Fi & thrillers'],
        ['Longest streak', '23 days'],
      ].forEach(([k, v]) => sheet.append(listSheetRow({ title: k, sub: v })));
      const note = document.createElement('p'); note.className = 'sh-note';
      note.textContent = 'sarah.lg is in the top 19.9% of Letterboxd members by films logged this year.';
      sheet.append(note);
    });
  }

  function friendsListSheet() {
    openSheet('profile', 'Friends', (sheet, close) => {
      sheetHead(sheet, 'sarah.lg · 12 Friends', close);
      [
        ['Maya', 'Rated Beating Hearts 4★ · 2h ago'],
        ['Jordan', 'Logged Marty Supreme 5★ · 5h ago'],
        ['Theo', 'Reviewed Alien: Romulus · yesterday'],
        ['Nina', 'Liked your list “Comfort rewatches” · 2 days'],
        ['Oleh', 'Added Queen of Hearts to watchlist · 3 days'],
        ['Marta', 'Watched 12 films this month · 1 week'],
        ['Danyar', 'Started following sarah.lg · 2 weeks'],
        ['Iris', 'Rated John Wick 3 4★ · 3 weeks'],
      ].forEach(([name, sub], i) => sheet.append(listSheetRow({ img: AVS[i % AVS.length], title: name, sub })));
      const note = document.createElement('p'); note.className = 'sh-note';
      note.textContent = '3 friends watched films this week.';
      sheet.append(note);
    });
  }

  function proSheet() {
    openSheet('profile', 'PRO', (sheet, close) => {
      sheetHead(sheet, 'sarah.lg · PRO', close);
      [
        ['Member since', '2024 — supporting independent film'],
        ['Unlimited lists', 'Rank, annotate and share as many as you like'],
        ['Advanced stats', 'Year in boxes, rating graphs and more'],
        ['No ads', 'A clean feed, forever'],
      ].forEach(([k, v]) => sheet.append(listSheetRow({ title: k, sub: v })));
      const note = document.createElement('p'); note.className = 'sh-note';
      note.textContent = 'PRO helps keep Letterboxd independent. Thank you, sarah.lg!';
      sheet.append(note);
    });
  }

  function shareSheet() {
    openSheet('profile', 'Share profile', (sheet, close) => {
      sheetHead(sheet, 'Share sarah.lg’s box', close);
      const note = document.createElement('p'); note.className = 'sh-note';
      note.textContent = 'Send this link to friends so they can follow sarah.lg:';
      sheet.append(note);
      const input = document.createElement('input');
      input.className = 'sh-input';
      input.readOnly = true;
      input.value = location.href;
      input.setAttribute('aria-label', 'Profile link');
      sheet.append(input);
      const actions = document.createElement('div'); actions.className = 'sh-actions';
      actions.append(
        btn('Copy link', 'primary', async () => {
          const ok = await copyText(location.href);
          if (ok) { toast('Profile link copied to clipboard'); close(); return; }
          input.focus(); input.select();
          toast('Couldn’t copy automatically — link selected, press Ctrl/⌘ + C');
        }),
        btn('Done', '', close),
      );
      sheet.append(actions);
    });
  }

  function setMuted(on) {
    state.muted = on;
    saveLocal();
    renderMuted();
    toast(on ? 'sarah.lg muted on this device — hidden from your feed' : 'sarah.lg unmuted');
  }

  function renderMuted() {
    const tag = $('#mutedTag');
    if (tag) tag.hidden = !state.muted;
    const phone = $('#phoneProfile');
    if (phone) phone.classList.toggle('is-muted', state.muted);
  }

  function muteSheet() {
    const on = state.muted;
    openSheet('profile', on ? 'Unmute sarah.lg' : 'Mute sarah.lg', (sheet, close) => {
      sheetHead(sheet, on ? 'Unmute sarah.lg' : 'Mute sarah.lg', close);
      const note = document.createElement('p'); note.className = 'sh-note';
      note.textContent = on
        ? 'sarah.lg is muted on this device. Unmute to see her ratings, reviews and lists in your feed again.'
        : 'You won’t see sarah.lg’s ratings, reviews or lists in your feed. This preference is saved on this device for the demo.';
      sheet.append(note);
      const actions = document.createElement('div'); actions.className = 'sh-actions';
      actions.append(
        btn(on ? 'Unmute' : 'Mute', 'green', () => { setMuted(!on); close(); }),
        btn('Cancel', '', close),
      );
      sheet.append(actions);
    });
  }

  function reportSheet() {
    openSheet('profile', 'Report profile', (sheet, close) => {
      sheetHead(sheet, 'Report sarah.lg', close);
      const note = document.createElement('p'); note.className = 'sh-note';
      note.textContent = 'Why are you reporting this profile?';
      sheet.append(note);
      const chips = document.createElement('div'); chips.className = 'sh-pick-row';
      let reason = '';
      ['Spam', 'Harassment', 'Hate speech', 'False information', 'Other'].forEach((label) => {
        const c = document.createElement('button');
        c.type = 'button'; c.className = 'sh-chip'; c.textContent = label;
        c.addEventListener('click', () => {
          reason = label;
          $$('.sh-chip', chips).forEach((x) => x.classList.toggle('is-active', x === c));
        });
        chips.append(c);
      });
      sheet.append(chips);
      const actions = document.createElement('div'); actions.className = 'sh-actions';
      actions.append(
        btn('Submit report', 'green', () => {
          if (!reason) { toast('Pick a reason first'); return; }
          state.reports.push({ target: 'sarah.lg', reason, at: new Date().toISOString() });
          saveLocal();
          toast(`Report saved on this device (demo) — no server is connected`);
          close();
        }),
        btn('Cancel', '', close),
      );
      sheet.append(actions);
    });
  }

  function newListSheet() {
    openSheet('home', 'New list', (sheet, close) => {
      sheetHead(sheet, 'New list', close);
      const note = document.createElement('p'); note.className = 'sh-note';
      note.textContent = 'Give your list a name and pick the films that belong in it.';
      sheet.append(note);
      const input = document.createElement('input');
      input.className = 'sh-input';
      input.placeholder = 'List name, e.g. Comfort rewatches';
      input.setAttribute('aria-label', 'List name');
      sheet.append(input);
      const chips = document.createElement('div'); chips.className = 'sh-pick-row';
      const picked = new Set();
      ['marty', 'beating', 'alien', 'whenfinish', 'queen', 'honeymoon', 'johnwick'].forEach((id) => {
        const c = document.createElement('button');
        c.type = 'button'; c.className = 'sh-chip';
        c.textContent = FILMS[id].short || FILMS[id].title;
        c.addEventListener('click', () => {
          if (picked.has(id)) picked.delete(id); else picked.add(id);
          c.classList.toggle('is-active', picked.has(id));
        });
        chips.append(c);
      });
      sheet.append(chips);
      const actions = document.createElement('div'); actions.className = 'sh-actions';
      actions.append(
        btn('Create list', 'green', () => {
          const name = input.value.trim();
          if (!name) { toast('Give your list a name'); input.focus(); return; }
          if (!picked.size) { toast('Pick at least one film'); return; }
          state.lists.push({ name, films: [...picked] });
          saveLocal();
          renderPanels();
          toast(`List “${name}” created with ${picked.size} film${picked.size > 1 ? 's' : ''}`);
          close();
        }),
        btn('Cancel', '', close),
      );
      sheet.append(actions);
    });
  }

  /* ---------- home: static bits ---------- */
  function renderFriends() {
    const row = $('#friendsRow');
    row.replaceChildren();
    FRIEND_TILES.forEach((t) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'friend-tile';
      b.setAttribute('aria-label', `Open ${FILMS[t.film].title}`);
      const img = document.createElement('img'); img.src = t.img; img.alt = ''; img.loading = 'lazy';
      b.append(img);
      b.addEventListener('click', () => movieSheet('home', FILMS[t.film], { badge: `${t.friend} rated it ${'★'.repeat(t.rating)} — “${t.text}”` }));
      row.append(b);
    });
  }

  function renderStrip() {
    const rail = $('#stripRail');
    rail.replaceChildren();
    const ids = ['fav1', 'fav2', 'fav3', 'fav4', 'jw', 'marty'];
    const filmIds = ['alien', 'whenfinish', 'queen', 'honeymoon', 'johnwick', 'marty'];
    filmIds.forEach((fid, i) => {
      const f = FILMS[fid];
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'strip-item';
      b.setAttribute('aria-label', `${f.title} — open details`);
      const art = document.createElement('span'); art.className = 'si-art';
      const img = document.createElement('img'); img.src = f.poster; img.alt = ''; img.loading = 'lazy';
      art.append(img);
      const strong = document.createElement('strong'); strong.textContent = f.short || f.title;
      const small = document.createElement('small'); small.textContent = `★ ${filmStars(fid).toFixed ? filmStars(fid).toFixed(1) : filmStars(fid)}`;
      b.append(art, strong, small);
      b.addEventListener('click', () => movieSheet('home', f));
      rail.append(b);
    });
  }

  function syncWatchlistButton() {
    const on = state.watchlist.has('marty');
    const btn = $('#watchlistBtn');
    btn.classList.toggle('is-on', on);
    btn.setAttribute('aria-pressed', String(on));
    $('#watchlistLabel').textContent = on ? 'In watchlist' : 'Add to watchlist';
  }

  /* ---------- profiles static bits ---------- */
  function renderProfileBg() {
    const bg = $('#profileBg');
    const imgs = ['assets/img/fav1.jpg', 'assets/img/jw.jpg', 'assets/img/fav2.jpg', 'assets/img/beating.jpg', 'assets/img/fav3.jpg', 'assets/img/fav4.jpg', 'assets/img/marty.jpg', 'assets/img/tile3.jpg', 'assets/img/hero.jpg'];
    bg.replaceChildren(...imgs.map((src) => { const i = document.createElement('img'); i.src = src; i.alt = ''; return i; }));
  }

  function renderFavorites() {
    const row = $('#favoritesRow');
    row.replaceChildren();
    ['alien', 'whenfinish', 'queen', 'honeymoon'].forEach((fid) => {
      const f = FILMS[fid];
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'fav-tile';
      b.setAttribute('aria-label', `Open ${f.title}`);
      const art = document.createElement('span'); art.className = 'fv-art';
      const img = document.createElement('img'); img.src = f.poster; img.alt = `${f.title} poster`; img.loading = 'lazy';
      art.append(img); b.append(art);
      b.addEventListener('click', () => movieSheet('profile', f));
      row.append(b);
    });
  }

  /* ---------- tab panels ---------- */
  function setTab(tab) {
    state.tab = tab;
    $$('.feed-tabs .tab').forEach((b) => {
      const on = b.dataset.tab === tab;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-selected', String(on));
      b.tabIndex = on ? 0 : -1;
    });
    $$('.tab-panel').forEach((p) => { p.hidden = p.dataset.panel !== tab; });
    const panel = $(`.tab-panel[data-panel="${tab}"]`);
    if (panel && tab !== 'today') renderPanels();
  }

  function setNavActive(nav) {
    $$('.tabbar-item').forEach((x) => {
      const on = x.dataset.nav === nav;
      x.classList.toggle('is-active', on);
      if (on) x.setAttribute('aria-current', 'page'); else x.removeAttribute('aria-current');
    });
  }

  function reviewItemHtml(r) {
    const item = document.createElement('div');
    item.className = 'review-item';
    const img = document.createElement('img'); img.className = 'rv-ava'; img.src = r.avatar; img.alt = '';
    const body = document.createElement('div'); body.className = 'rv-body';
    const head = document.createElement('div'); head.className = 'rv-head';
    const name = document.createElement('span'); name.className = 'rv-name'; name.textContent = r.name;
    const time = document.createElement('span'); time.className = 'rv-time'; time.textContent = r.time;
    head.append(name, time);
    const film = document.createElement('div'); film.className = 'rv-film';
    film.append('Review of ');
    const b = document.createElement('b'); b.textContent = r.film; film.append(b);
    const stars = document.createElement('div'); stars.className = 'rv-stars'; stars.innerHTML = starsHtml(r.stars);
    const text = document.createElement('p'); text.className = 'rv-text'; text.textContent = r.text;
    body.append(head, film, stars, text);
    item.append(img, body);
    return item;
  }

  function renderPanels() {
    // Reviews
    const rp = $('.tab-panel[data-panel="reviews"]');
    rp.replaceChildren();
    const rLead = document.createElement('div'); rLead.className = 'tab-lead';
    const rh = document.createElement('h2'); rh.textContent = `Reviews (${state.reviews.length})`;
    const rBtn = document.createElement('button'); rBtn.type = 'button'; rBtn.className = 'mini-btn'; rBtn.textContent = 'Write a review';
    rBtn.addEventListener('click', () => reviewSheet('home'));
    rLead.append(rh, rBtn); rp.append(rLead);
    const rCard = document.createElement('div'); rCard.className = 'list-card'; rCard.style.padding = '0.3em 0.8em';
    state.reviews.forEach((r) => rCard.append(reviewItemHtml(r)));
    rp.append(rCard);

    // Lists
    const lp = $('.tab-panel[data-panel="lists"]');
    lp.replaceChildren();
    const lLead = document.createElement('div'); lLead.className = 'tab-lead';
    const lh = document.createElement('h2'); lh.textContent = `Lists`;
    const lBtn = document.createElement('button'); lBtn.type = 'button'; lBtn.className = 'mini-btn'; lBtn.textContent = 'New list';
    lBtn.addEventListener('click', newListSheet);
    lLead.append(lh, lBtn); lp.append(lLead);
    const wlCard = document.createElement('div'); wlCard.className = 'list-card';
    const wlHead = document.createElement('div'); wlHead.className = 'tab-lead'; wlHead.style.margin = '0 0 .3em';
    const wlTitle = document.createElement('h2'); wlTitle.textContent = `My watchlist · ${state.watchlist.size}`;
    const newBtn = document.createElement('button'); newBtn.type = 'button'; newBtn.className = 'mini-btn'; newBtn.textContent = 'Add films';
    newBtn.addEventListener('click', () => { setTab('today'); openSearch(); });
    wlHead.append(wlTitle, newBtn); wlCard.append(wlHead);
    if (state.watchlist.size === 0) {
      const note = document.createElement('p'); note.className = 'sh-note'; note.style.padding = '.4em .1em .6em'; note.textContent = 'Your watchlist is empty. Tap “Add to watchlist” on a film to keep it here.';
      wlCard.append(note);
    } else {
      [...state.watchlist].forEach((id) => wlCard.append(listRow(id, 'Remove', () => {
        state.watchlist.delete(id); syncWatchlistButton(); saveLocal(); renderPanels(); toast(`${FILMS[id].title} removed from watchlist`);
      })));
    }
    lp.append(wlCard);
    state.lists.forEach((l) => {
      const card = document.createElement('div'); card.className = 'list-card';
      card.style.padding = '0.3em 0.8em';
      const head = document.createElement('div'); head.className = 'tab-lead'; head.style.margin = '0 0 .3em';
      const h = document.createElement('h2'); h.textContent = `${l.name} · ${l.films.length}`;
      head.append(h);
      card.append(head);
      l.films.forEach((fid) => card.append(listRow(fid, 'Open', () => movieSheet('home', FILMS[fid]))));
      lp.append(card);
    });
    const seedCard = document.createElement('div'); seedCard.className = 'list-card';
    seedCard.style.padding = '0.3em 0.8em';
    const sh = document.createElement('p'); sh.className = 'sh-note'; sh.style.margin = '.5em 0 .2em';
    sh.textContent = 'Start a list — rank every film you have seen this year, share it with friends and add notes to each entry.';
    seedCard.append(sh);
    lp.append(seedCard);

    // Journal
    const jp = $('.tab-panel[data-panel="journal"]');
    jp.replaceChildren();
    const jLead = document.createElement('div'); jLead.className = 'tab-lead';
    const jh = document.createElement('h2'); jh.textContent = `Journal (${state.journal.length})`;
    const jBtn = document.createElement('button'); jBtn.type = 'button'; jBtn.className = 'mini-btn'; jBtn.textContent = '＋ Log film';
    jBtn.addEventListener('click', () => logSheet('home'));
    jLead.append(jh, jBtn); jp.append(jLead);
    const jCard = document.createElement('div'); jCard.className = 'list-card'; jCard.style.padding = '0.35em 0.8em';
    state.journal.forEach((j) => {
      const f = FILMS[j.film];
      const row = document.createElement('div'); row.className = 'list-row';
      const th = document.createElement('button'); th.type = 'button'; th.className = 'lr-thumb';
      th.setAttribute('aria-label', `Open ${f.title}`);
      const img = document.createElement('img'); img.src = f.poster; img.alt = ''; th.append(img);
      th.addEventListener('click', () => movieSheet('home', f));
      const info = document.createElement('div'); info.className = 'lr-info';
      const strong = document.createElement('strong'); strong.textContent = f.title;
      const small = document.createElement('small'); small.innerHTML = `${starsHtml(j.stars)} · ${j.note || 'Logged'} · ${j.date}`;
      info.append(strong, small);
      row.append(th, info);
      jCard.append(row);
    });
    jp.append(jCard);

    renderStrip();
  }

  function listRow(filmId, actionLabel, onAction) {
    const f = FILMS[filmId];
    const row = document.createElement('div'); row.className = 'list-row';
    const th = document.createElement('button'); th.type = 'button'; th.className = 'lr-thumb'; th.setAttribute('aria-label', `Open ${f.title}`);
    const img = document.createElement('img'); img.src = f.poster; img.alt = ''; th.append(img);
    th.addEventListener('click', () => movieSheet('home', f));
    const info = document.createElement('div'); info.className = 'lr-info';
    const strong = document.createElement('strong'); strong.textContent = f.title;
    const small = document.createElement('small'); small.textContent = `${f.sub} · ★ ${f.avg}`;
    info.append(strong, small);
    const act = document.createElement('button'); act.type = 'button'; act.className = 'mini-btn lr-action'; act.textContent = actionLabel;
    act.addEventListener('click', onAction);
    row.append(th, info, act);
    return row;
  }

  /* ---------- search ---------- */
  function openSearch() {
    $('#searchLayer').hidden = false;
    const input = $('#searchInput');
    input.value = '';
    renderSearch('');
    setTimeout(() => input.focus(), 40);
  }
  function closeSearch() { $('#searchLayer').hidden = true; }

  function renderSearch(q) {
    const chips = $('#searchChips');
    chips.replaceChildren();
    ['All', 'Films', 'Friends', 'Lists'].forEach((label) => {
      const c = document.createElement('button');
      c.type = 'button'; c.className = 'search-chip' + (state.searchFilter === label ? ' is-active' : '');
      c.textContent = label;
      c.addEventListener('click', () => { state.searchFilter = label; renderSearch($('#searchInput').value); });
      chips.append(c);
    });
    const list = $('#searchResults');
    list.replaceChildren();
    const term = (q || '').trim().toLowerCase();
    const filter = state.searchFilter;
    if (filter === 'Friends') {
      FRIEND_TILES.forEach((t, i) => {
        const f = FILMS[t.film];
        const b = document.createElement('button'); b.type = 'button'; b.className = 'sr-row';
        const img = document.createElement('img'); img.src = AVS[i % AVS.length]; img.alt = '';
        const txt = document.createElement('span'); txt.className = 'sr-t';
        const strong = document.createElement('strong'); strong.textContent = `${t.friend} · ${f.title}`;
        const small = document.createElement('small'); small.textContent = `Rated ${'★'.repeat(t.rating)} · “${t.text}”`;
        txt.append(strong, small);
        b.append(img, txt);
        b.addEventListener('click', () => { closeSearch(); movieSheet('home', f, { badge: `${t.friend} · ${t.text}` }); });
        list.append(b);
      });
      return;
    }
    if (filter === 'Lists') {
      const lists = [
        { name: 'Comfort rewatches', count: 3, sub: 'Marty Supreme, Beating Hearts, John Wick 3' },
        { name: 'Friends’ favorites', count: 4, sub: 'Alien: Romulus, Queen of Hearts and more' },
      ];
      lists.forEach((l) => {
        const b = document.createElement('button'); b.type = 'button'; b.className = 'sr-row';
        const txt = document.createElement('span'); txt.className = 'sr-t';
        const strong = document.createElement('strong'); strong.textContent = `${l.name} · ${l.count} films`;
        const small = document.createElement('small'); small.textContent = l.sub;
        txt.append(strong, small); b.append(txt);
        b.addEventListener('click', () => { closeSearch(); setTab('lists'); state.searchFilter = 'All'; toast(`Opened list “${l.name}”`); });
        list.append(b);
      });
      return;
    }
    const films = Object.values(FILMS).filter((f) => !term || `${f.title} ${f.sub}`.toLowerCase().includes(term));
    if (films.length === 0) {
      const p = document.createElement('p'); p.className = 'sr-empty';
      p.innerHTML = `No films match “${q.replace(/</g, '&lt;')}”.<br>Try “Marty”, “John Wick” or “romance”.`;
      list.append(p);
      return;
    }
    films.forEach((f) => {
      const b = document.createElement('button'); b.type = 'button'; b.className = 'sr-row';
      b.setAttribute('role', 'option');
      const img = document.createElement('img'); img.src = f.poster; img.alt = '';
      const txt = document.createElement('span'); txt.className = 'sr-t';
      const strong = document.createElement('strong'); strong.textContent = f.title;
      const small = document.createElement('small'); small.textContent = f.sub;
      txt.append(strong, small);
      const rate = document.createElement('span'); rate.className = 'sr-rate'; rate.textContent = `★ ${f.avg}`;
      b.append(img, txt, rate);
      b.addEventListener('click', () => { closeSearch(); movieSheet('home', f); });
      list.append(b);
    });
  }

  /* ---------- profile actions ---------- */
  function setFollowing(on) {
    state.following = on;
    saveLocal();
    const btn = $('#followBtn');
    btn.classList.toggle('is-on', on);
    btn.setAttribute('aria-pressed', String(on));
    $('#followLabel').textContent = on ? 'Following' : 'Follow';
  }

  /* ---------- init ---------- */
  function init() {
    loadLocal();
    hostLayers.home = ensureHost('home');
    hostLayers.profile = ensureHost('profile');

    renderFriends();
    renderStrip();
    renderPanels();
    setTab(state.tab);
    setNavActive('home');
    syncWatchlistButton();
    setFollowing(state.following);
    renderMuted();
    renderProfileBg();
    renderFavorites();

    // Home actions
    $('#watchlistBtn').addEventListener('click', () => {
      if (state.watchlist.has('marty')) { state.watchlist.delete('marty'); toast('Marty Supreme removed from watchlist'); }
      else { state.watchlist.add('marty'); toast('Marty Supreme added to watchlist'); }
      saveLocal();
      syncWatchlistButton();
      renderPanels();
    });
    $('#reviewsBtn').addEventListener('click', () => reviewSheet('home'));
    $('#friendsSeeAll').addEventListener('click', () => friendsSheet('home'));
    $('#friendsMoreBtn').addEventListener('click', friendsMoreSheet);
    $('#stripSeeAll').addEventListener('click', () => { setTab('reviews'); });
    $('#beatingPosterBtn').addEventListener('click', () => movieSheet('home', FILMS.beating));
    $('#beatingTitleBtn').addEventListener('click', () => movieSheet('home', FILMS.beating));

    // Tabs (ARIA tabs pattern: roving tabindex + arrow keys)
    $$('.feed-tabs .tab').forEach((b) => b.addEventListener('click', () => setTab(b.dataset.tab)));
    $('.feed-tabs').addEventListener('keydown', (e) => {
      const tabs = $$('.feed-tabs .tab');
      const i = tabs.indexOf(document.activeElement);
      if (i < 0) return;
      let next = null;
      if (e.key === 'ArrowRight') next = (i + 1) % tabs.length;
      else if (e.key === 'ArrowLeft') next = (i - 1 + tabs.length) % tabs.length;
      else if (e.key === 'Home') next = 0;
      else if (e.key === 'End') next = tabs.length - 1;
      if (next !== null) {
        e.preventDefault();
        setTab(tabs[next].dataset.tab);
        tabs[next].focus();
      }
    });

    // Tab bar
    $$('.tabbar [data-nav]').forEach((b) => b.addEventListener('click', () => {
      const nav = b.dataset.nav;
      if (nav === 'home') {
        closeSearch(); setTab('today');
        $('#homeScroll').scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
        setNavActive('home');
      } else if (nav === 'search') {
        setNavActive('search');
        openSearch();
      } else if (nav === 'log') {
        logSheet('home');
      } else if (nav === 'activity') {
        activitySheet('home');
      } else if (nav === 'profile') {
        if (window.matchMedia('(max-width: 900px)').matches) {
          document.body.classList.add('show-profile');
          closeSheet();
          $('#profileScroll').scrollTop = 0;
        } else {
          const p = $('#phoneProfile');
          p.classList.remove('is-pinged');
          void p.offsetWidth;
          p.classList.add('is-pinged');
          toast('Viewing sarah.lg’s box');
        }
      }
    }));

    // Search layer
    $('#searchBack').addEventListener('click', () => { closeSearch(); setNavActive('home'); });
    $('#searchInput').addEventListener('input', (e) => renderSearch(e.target.value));

    // Profile
    $('#profileBack').addEventListener('click', () => {
      if (window.matchMedia('(max-width: 900px)').matches) {
        document.body.classList.remove('show-profile');
        setNavActive('home');
      } else {
        const p = $('#phoneHome');
        p.classList.remove('is-pinged');
        void p.offsetWidth;
        p.classList.add('is-pinged');
        toast('Back to the home feed');
      }
    });
    $('#followBtn').addEventListener('click', () => {
      setFollowing(!state.following);
      toast(state.following ? 'Following sarah.lg' : 'Unfollowed sarah.lg');
    });
    $('#statTop').addEventListener('click', topSheet);
    $('#statFriends').addEventListener('click', friendsListSheet);
    $('#statPro').addEventListener('click', proSheet);
    $('#profileMore').addEventListener('click', profileMoreSheet);
    $('#profileSeeAll').addEventListener('click', profileSeeAllSheet);
    $('#recentPosterBtn').addEventListener('click', () => movieSheet('profile', FILMS.johnwick));
    $('#recentTitleBtn').addEventListener('click', () => movieSheet('profile', FILMS.johnwick));

    // Global keys: trap Tab inside an open sheet; Escape closes search/sheet
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Tab') {
        const openLayer = Object.values(hostLayers).find((l) => l && l.classList.contains('is-open'));
        const sheetEl = openLayer?.querySelector('.sheet');
        if (sheetEl) {
          const list = sheetFocusable(sheetEl);
          if (!list.length) { e.preventDefault(); return; }
          const first = list[0];
          const last = list[list.length - 1];
          const active = document.activeElement;
          if (!sheetEl.contains(active)) {
            e.preventDefault();
            (e.shiftKey ? last : first).focus({ preventScroll: true });
          } else if (e.shiftKey && active === first) {
            e.preventDefault();
            last.focus({ preventScroll: true });
          } else if (!e.shiftKey && active === last) {
            e.preventDefault();
            first.focus({ preventScroll: true });
          }
          return;
        }
      }
      if (e.key === 'Escape') {
        if (!$('#searchLayer').hidden) closeSearch();
        closeSheet();
      }
    });
  }

  init();

  /* ---------- motion polish (additive; no existing behavior changed) ---------- */
  (() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!('IntersectionObserver' in window)) return;
    const SEL = [
      '#phoneHome .home-hero',
      '#phoneHome .home-actions',
      '#phoneHome .feed-tabs',
      '#phoneHome .friends-card',
      '#phoneHome .popular-card',
      '#phoneHome .week-strip',
      '#phoneHome .tabbar',
      '#phoneProfile .profile-top',
      '#phoneProfile .profile-box',
      '#phoneProfile .profile-name',
      '#phoneProfile .profile-bio',
      '#phoneProfile .profile-stats',
      '#phoneProfile .profile-actions',
      '#phoneProfile .profile-section',
    ].join(',');
    // Only arm elements the visitor has not seen yet. Anything already inside the
    // viewport (or inside a hidden subtree) stays fully visible from the first
    // paint, so screenshots, print and find-in-page are never caught mid-fade.
    const els = [...document.querySelectorAll(SEL)].filter((el) => {
      const r = el.getBoundingClientRect();
      if (!r.width && !r.height) return false;
      return r.top >= window.innerHeight - 24 || r.bottom <= 24;
    });
    if (!els.length) return;
    const io = new IntersectionObserver((entries) => {
      let step = 0;
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        const el = e.target;
        el.style.transitionDelay = `${Math.min(step, 8) * 60}ms`;
        step += 1;
        el.classList.add('rv-in');
        io.unobserve(el);
        el.addEventListener('transitionend', function clear(ev) {
          if (ev.propertyName !== 'opacity') return;
          el.style.transitionDelay = '';
          el.removeEventListener('transitionend', clear);
        });
      });
    }, { threshold: 0.05 });
    els.forEach((el) => { el.classList.add('rv'); io.observe(el); });
  })();
})();
