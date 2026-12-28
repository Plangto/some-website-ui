(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  const CATALOG = [
    {
      id: 'raya', title: 'Raya and the Last Dragon', group: 'movie', genres: ['Animation', 'Action', 'Adventure'],
      img: 'assets/img/raya-poster.jpg', art: 'assets/img/hero.jpg', duration: 6420,
      kicker: 'Disney Original Film', meta: '2021 · 1h 47m · Animation, Action, Adventure · ★ 98% Match',
      desc: 'Long ago, in the fantasy world of Kumandra, humans and dragons lived together in harmony. When sinister monsters known as the Druun threatened the land, the dragons sacrificed themselves to save humanity. Now, 500 years later, Raya must track down the legendary last dragon to restore the fractured land.',
      sub: 'Animation, Action, Adventure',
    },
    {
      id: 'army', title: 'Army of the Dead', group: 'movie', feature: true, genres: ['Action', 'Adventure'],
      img: 'assets/img/army-poster.jpg', art: 'assets/img/feat-army.jpg', artHero: 'assets/img/army-poster.jpg', duration: 8880,
      kicker: 'Featured Film', meta: '2021 · R · 2h 28min · Action, Crime, Horror',
      desc: 'Following a zombie outbreak in Las Vegas, a group of mercenaries takes the ultimate gamble, venturing into the quarantine zone to pull off the greatest heist ever attempted.',
      sub: 'R 2h 28min | Action, Crime, Horror',
    },
    {
      id: 'space', title: 'Space Sweepers', group: 'movie', genres: ['Action', 'Adventure'],
      img: 'assets/img/space.jpg', duration: 8160, kicker: 'Sci-Fi Adventure', meta: '2021 · 2h 16m · Sci-Fi, Action, Adventure',
      desc: 'In the year 2092, the crew of a space junk collector ship discovers a humanoid robot named Dorothy that is known to be a weapon of mass destruction.',
    },
    {
      id: 'oxygen', title: 'Oxygen', group: 'movie', genres: ['Action'],
      img: 'assets/img/poster5.jpg', duration: 6060, kicker: 'Sci-Fi Thriller', meta: '2021 · 1h 41m · Sci-Fi, Thriller',
      desc: 'A woman wakes up in a cryogenic pod with no memory of who she is and must figure out how to escape before her oxygen runs out.',
    },
    {
      id: 'outside', title: 'Outside the Wire', group: 'movie', genres: ['Action'],
      img: 'assets/img/outside.jpg', duration: 6900, kicker: 'Action Thriller', meta: '2021 · 1h 55m · Action, Adventure, Fantasy',
      desc: 'In the near future, a drone pilot is sent into a deadly militarized zone where he finds himself working for an android officer to locate a doomsday device.',
    },
    {
      id: 'silence', title: 'The Silence', group: 'movie', genres: ['Adventure'],
      img: 'assets/img/silence.jpg', duration: 5400, kicker: 'Horror Thriller', meta: '2019 · 1h 30m · Drama, Horror, Thriller',
      desc: 'When the world is under attack from terrifying creatures who hunt their human prey by sound, a family seeks refuge in a remote sanctuary.',
    },
    {
      id: 'woman', title: 'The Woman King', group: 'movie', genres: ['Action', 'Adventure'],
      img: 'assets/img/woman.jpg', duration: 8100, kicker: 'Historical Epic', meta: '2022 · 2h 15m · Action, Drama, History',
      desc: 'A historical epic inspired by true events that took place in the Kingdom of Dahomey, one of the most powerful states of Africa in the 18th and 19th centuries.',
    },
    {
      id: 'chernobyl', title: 'Chernobyl', group: 'tv', genres: ['Drama'],
      img: 'assets/img/tv-chernobyl.jpg', duration: 4080, kicker: 'Limited Series', meta: '2019 · TV-MA · 1 Season · Drama, History',
      desc: 'A dramatization of the true story of one of the worst man-made catastrophes in history and the brave men and women who sacrificed everything to save Europe.',
    },
    {
      id: 'maid', title: 'Maid', group: 'tv', genres: ['Drama'],
      img: 'assets/img/tv-maid.jpg', duration: 3000, kicker: 'Limited Series', meta: '2021 · TV-MA · 1 Season · Drama',
      desc: 'A single mother who turns to housekeeping to barely make ends meet as she battles against poverty, homelessness and bureaucracy.',
    },
    {
      id: 'mare', title: 'Mare of Easttown', group: 'tv', genres: ['Drama'],
      img: 'assets/img/tv-mare.jpg', duration: 3600, kicker: 'Limited Series', meta: '2021 · TV-MA · 1 Season · Crime, Drama, Mystery',
      desc: 'A detective in a small Pennsylvania town investigates a local murder while trying to keep her life from falling apart.',
    },
    {
      id: 'queens', title: 'The Queen’s Gambit', group: 'tv', genres: ['Drama'],
      img: 'assets/img/tv-queens.jpg', duration: 3300, kicker: 'Limited Series', meta: '2020 · TV-MA · 1 Season · Drama',
      desc: 'Orphaned at the tender age of nine, prodigious introvert Beth Harmon discovers and masters the game of chess in 1960s USA.',
    },
    {
      id: 'underground', title: 'The Underground Railroad', group: 'tv', genres: ['Drama'],
      img: 'assets/img/tv-underground.jpg', duration: 3600, kicker: 'Limited Series', meta: '2021 · TV-MA · 1 Season · Drama, History',
      desc: 'A young woman named Cora makes an amazing discovery during her attempt to break free from slavery in the deep south.',
    },
  ];
  const byId = (id) => CATALOG.find((c) => c.id === id);

  const state = {
    view: 'home',
    genre: null,
    saved: new Set(),
    query: '',
    detail: null,
    playing: false,
    progress: 0,
    timer: null,
    seeking: false,
    muted: false,
    profile: 'Guest',
  };

  /* ---------- guarded persistence (demo library/profile only; never throws) ---------- */
  const STORE_KEY = 'raya-stream.demo.v1';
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
    store.write({ saved: [...state.saved], profile: state.profile });
  }
  {
    const saved = store.read();
    if (saved) {
      if (Array.isArray(saved.saved)) state.saved = new Set(saved.saved.filter((id) => typeof id === 'string' && byId(id)));
      if (saved.profile === 'Guest' || saved.profile === 'Alex') state.profile = saved.profile;
    }
  }

  const PROFILES = {
    Guest: { name: 'Guest profile', meta: 'Kids · Safe mode', head: 'Guest', headMeta: 'Kids · Safe mode', note: 'Safe mode limits the catalogue to all-ages titles and hides mature ratings.' },
    Alex: { name: 'Alex', meta: 'Adult profile', head: 'Alex', headMeta: 'Adult profile', note: 'Full catalogue, mature titles and personalised recommendations.' },
  };

  const els = {
    rail: $('#rail'), railTitle: $('#railTitle'), railEmpty: $('#railEmpty'), railEmptyText: $('#railEmptyText'),
    searchForms: $$('.search'), searchInput: $('#searchInput'), searchResults: $('#searchResults'), searchClear: $('#searchClear'),
    drawer: $('#drawer'), scrim: $('#frameScrim'), profilePop: $('#profilePop'),
    searchToggle: $('#searchToggle'), searchForm: $('#searchForm'),
  };

  const isVisible = (el) => !!el && el.isConnected && el.getClientRects().length > 0 && !el.closest('[inert]') && !el.closest('[aria-hidden="true"]');
  const focusables = (root) => $$('button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])', root)
    .filter((el) => el.getClientRects().length > 0 && !el.closest('[inert]'));

  /* toast */
  function toast(msg) {
    const box = $('#toasts');
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = msg;
    box.append(el);
    setTimeout(() => { el.classList.add('is-leaving'); setTimeout(() => el.remove(), 220); }, 2600);
    while (box.children.length > 3) box.firstElementChild.remove();
  }

  /* ---------- rail ---------- */
  function posterCard(c) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'poster-card';
    b.dataset.id = c.id;
    b.setAttribute('aria-label', `Open ${c.title}`);
    const img = document.createElement('img');
    img.src = c.img; img.alt = c.title; img.loading = 'lazy';
    const label = document.createElement('span');
    label.className = 'poster-label';
    label.textContent = c.title;
    b.append(img, label);
    b.addEventListener('click', () => openDetail(c));
    return b;
  }

  function featCard(c) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'feat-card';
    b.dataset.id = c.id;
    b.setAttribute('aria-label', `Play ${c.title}`);
    const img = document.createElement('img');
    img.className = 'feat-bg';
    img.src = c.art || c.img; img.alt = ''; img.loading = 'eager';
    const meta = document.createElement('span');
    meta.className = 'feat-meta';
    const t = document.createElement('span'); t.className = 'feat-title'; t.textContent = c.title;
    const s = document.createElement('span'); s.className = 'feat-sub'; s.textContent = c.sub || '';
    meta.append(t, s);
    const play = document.createElement('span');
    play.className = 'feat-play';
    play.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7L8 5Z"/></svg>';
    b.append(img, meta, play);
    b.addEventListener('click', () => openDetail(c));
    return b;
  }

  function renderRail() {
    let items;
    let title = 'Movies';
    if (state.view === 'tv') {
      items = CATALOG.filter((c) => c.group === 'tv');
      title = 'TV Shows';
    } else if (state.view === 'library') {
      items = CATALOG.filter((c) => state.saved.has(c.id));
      title = 'My Library';
    } else {
      items = CATALOG.filter((c) => c.group === 'movie');
      if (state.genre) {
        items = items.filter((c) => c.genres.includes(state.genre));
        title = `${state.genre} Movies`;
      }
    }
    els.railTitle.textContent = title;
    const children = [];
    if (items.length === 0) {
      els.rail.replaceChildren();
      els.rail.hidden = true;
      els.railEmpty.hidden = false;
      els.railEmptyText.textContent = state.view === 'library'
        ? 'Your library is empty. Tap the heart or “My Library” on a title to save it here.'
        : 'No titles match this filter yet.';
      $('#railEmptyBtn').textContent = state.view === 'library' ? 'Browse Movies' : 'Clear filter';
      return;
    }
    els.railEmpty.hidden = true;
    els.rail.hidden = false;

    if (state.view === 'home' || state.view === 'movies') {
      const feat = items.find((c) => c.feature);
      if (feat) children.push(featCard(feat));
    }
    items.filter((c) => !(state.view !== 'tv' && state.view !== 'library' && c.feature)).forEach((c) => children.push(posterCard(c)));
    els.rail.replaceChildren(...children);
  }

  /* ---------- navigation ---------- */
  function syncNav() {
    $$('.nav-links button, .drawer-nav button').forEach((b) => {
      const active = b.dataset.view === state.view;
      b.classList.toggle('is-active', active);
      if (active) b.setAttribute('aria-current', 'page');
      else b.removeAttribute('aria-current');
    });
  }

  function syncChips() {
    $$('.chip[data-genre]').forEach((c) => {
      const on = c.dataset.genre === state.genre;
      c.classList.toggle('is-active', on);
      c.setAttribute('aria-pressed', String(on));
    });
  }

  function setView(view, { scroll = false } = {}) {
    state.view = view;
    if (view !== 'movies' && view !== 'home') state.genre = null;
    syncNav();
    syncChips();
    renderRail();
    closeDrawer();
    if (scroll || view !== 'home') {
      const y = view === 'home' ? 0 : $('#railSection').getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: y, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    }
  }

  /* ---------- genre chips ---------- */
  function setGenre(genre) {
    if (state.genre === genre) state.genre = null;
    else state.genre = genre;
    if (state.genre && (state.view === 'tv' || state.view === 'library')) state.view = 'movies';
    syncNav();
    syncChips();
    renderRail();
    if (state.genre) toast(`${state.genre} titles`);
    else toast('Showing all titles');
  }

  /* ---------- library ---------- */
  function toggleSaved(c, silent = false) {
    if (!c) return;
    if (state.saved.has(c.id)) { state.saved.delete(c.id); if (!silent) toast(`${c.title} removed from My Library`); }
    else { state.saved.add(c.id); if (!silent) toast(`${c.title} added to My Library`); }
    if (c.id === 'raya') syncHeroHeart();
    if (state.detail?.id === c.id) syncDetailLib();
    savePrefs();
    renderRail();
  }

  function syncHeroHeart() {
    const btn = $('#heroHeart');
    const on = state.saved.has('raya');
    btn.classList.toggle('is-on', on);
    btn.setAttribute('aria-pressed', String(on));
    btn.setAttribute('aria-label', on ? 'Remove Raya and the Last Dragon from My Library' : 'Add Raya and the Last Dragon to My Library');
  }

  /* ---------- drawer ---------- */
  let drawerTrigger = null;
  function openDrawer() {
    if (els.drawer.classList.contains('is-open')) return;
    const active = document.activeElement;
    drawerTrigger = active && active !== document.body && active !== document.documentElement
      && isVisible(active) && !els.drawer.contains(active) ? active : $('#menuBtn');
    const appCard = $('#appCard');
    if (appCard) appCard.inert = true;
    els.drawer.removeAttribute('inert');
    els.drawer.classList.add('is-open');
    els.drawer.setAttribute('aria-hidden', 'false');
    els.scrim.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    const first = focusables(els.drawer)[0];
    if (first) first.focus();
  }
  function closeDrawer() {
    if (!els.drawer.classList.contains('is-open')) return;
    const appCard = $('#appCard');
    if (appCard) appCard.inert = false;
    const trigger = (drawerTrigger && isVisible(drawerTrigger)) ? drawerTrigger : $('#menuBtn');
    if (isVisible(trigger)) trigger.focus();
    else if (els.drawer.contains(document.activeElement)) document.activeElement.blur();
    els.drawer.classList.remove('is-open');
    els.drawer.setAttribute('aria-hidden', 'true');
    els.drawer.setAttribute('inert', '');
    els.scrim.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  /* ---------- search ---------- */
  const isMobileMq = () => window.matchMedia('(max-width: 760px)').matches;
  function isSearchOpen() { return els.searchForms.some((f) => f.classList.contains('is-open')); }
  function openSearch() {
    const form = $('#searchForm');
    form.classList.add('is-open');
    els.searchToggle.setAttribute('aria-expanded', 'true');
    els.searchToggle.setAttribute('aria-label', 'Close search');
    els.searchInput.focus();
  }
  function closeSearch({ restoreFocus = false } = {}) {
    const wasOpen = isSearchOpen();
    els.searchForms.forEach((f) => f.classList.remove('is-open'));
    els.searchToggle.setAttribute('aria-expanded', 'false');
    els.searchToggle.setAttribute('aria-label', 'Open search');
    if (restoreFocus && wasOpen && isVisible(els.searchToggle)) els.searchToggle.focus();
  }

  function hideResults() {
    els.searchResults.hidden = true;
    els.searchResults.replaceChildren();
  }

  function renderResults(q) {
    if (!q) { hideResults(); return; }
    const term = q.toLowerCase();
    const matches = CATALOG.filter((c) => `${c.title} ${c.meta} ${c.sub || ''}`.toLowerCase().includes(term));
    els.searchResults.replaceChildren();
    if (matches.length === 0) {
      const p = document.createElement('p');
      p.className = 'result-empty';
      p.textContent = `No results for “${q}”. Try “Raya”, “Chernobyl” or “action”.`;
      els.searchResults.append(p);
    } else {
      matches.slice(0, 7).forEach((c) => {
        const b = document.createElement('button');
        b.type = 'button'; b.className = 'result-item'; b.dataset.id = c.id;
        const img = document.createElement('img'); img.src = c.img; img.alt = '';
        const txt = document.createElement('span');
        const t = document.createElement('strong'); t.className = 'r-title'; t.textContent = c.title;
        const s = document.createElement('small'); s.textContent = `${c.group === 'tv' ? 'TV Show' : 'Movie'} · ${c.meta.split('·')[1]?.trim() || ''}`;
        txt.append(t, s); b.append(img, txt);
        b.addEventListener('keydown', (e) => {
          const items = $$('.result-item', els.searchResults);
          const idx = items.indexOf(b);
          if (e.key === 'ArrowDown') { e.preventDefault(); (items[idx + 1] || items[0])?.focus(); }
          else if (e.key === 'ArrowUp') { e.preventDefault(); if (idx > 0) items[idx - 1].focus(); else els.searchInput.focus(); }
          else if (e.key === 'Home') { e.preventDefault(); items[0]?.focus(); }
          else if (e.key === 'End') { e.preventDefault(); items[items.length - 1]?.focus(); }
        });
        b.addEventListener('click', () => {
          hideResults();
          closeSearch();
          openDetail(c);
        });
        els.searchResults.append(b);
      });
    }
    els.searchResults.hidden = false;
  }

  /* ---------- detail + player ---------- */
  function fmt(sec) {
    sec = Math.max(0, Math.floor(sec));
    const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
    return h > 0 ? `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}` : `${m}:${String(s).padStart(2, '0')}`;
  }

  function syncDetailLib() {
    const c = state.detail;
    if (!c) return;
    const on = state.saved.has(c.id);
    const btn = $('#detailLib');
    btn.textContent = on ? '✓ In My Library' : '＋ My Library';
    btn.classList.toggle('is-on', on);
    btn.setAttribute('aria-pressed', String(on));
  }

  function openDetail(c, autoplay = false) {
    state.detail = c;
    state.progress = 0; state.playing = false; state.muted = false;
    clearInterval(state.timer);
    const art = c.art || c.artHero || c.img;
    const player = $('#detailPlayer');
    player.style.setProperty('--art', `url('${art}')`);
    $('#detailArt').style.background = `#05090a url('${art}') center / cover no-repeat`;
    $('#detailKicker').textContent = c.kicker || 'Movie';
    $('#detailTitle').textContent = c.title;
    $('#detailMeta').textContent = c.meta || '';
    $('#detailDesc').textContent = c.desc || '';
    $('#detailDur').textContent = fmt(c.duration || 6420);
    $('#detailSeek').value = '0';
    $('#detailTime').textContent = '0:00';
    player.classList.remove('is-playing', 'is-muted');
    $('#detailPlayer').classList.remove('is-playing');
    syncDetailLib();
    const dlg = $('#detailDialog');
    if (typeof dlg.showModal === 'function') { if (!dlg.open) dlg.showModal(); } else dlg.setAttribute('open', '');
    if (autoplay) setPlaying(true);
  }

  function setPlaying(on) {
    state.playing = on;
    const player = $('#detailPlayer');
    player.classList.toggle('is-playing', on);
    $('#detailBigPlay').setAttribute('aria-label', on ? 'Pause' : 'Play');
    $('#detailToggle').setAttribute('aria-label', on ? 'Pause' : 'Play');
    clearInterval(state.timer);
    if (on) {
      state.timer = setInterval(() => {
        if (!state.playing) return;
        state.progress += 1;
        if (state.progress >= (state.detail?.duration || 6420)) { state.progress = 0; setPlaying(false); }
        syncSeek();
      }, 1000);
    }
  }

  function syncSeek() {
    const dur = state.detail?.duration || 6420;
    if (!state.seeking) $('#detailSeek').value = String((state.progress / dur) * 100);
    $('#detailTime').textContent = fmt(state.progress);
  }

  function toggleMute() {
    state.muted = !state.muted;
    $('#detailPlayer').classList.toggle('is-muted', state.muted);
    $('#detailMute').setAttribute('aria-label', state.muted ? 'Unmute' : 'Mute');
  }

  /* ---------- profile popover ---------- */
  function positionPop(anchor) {
    const r = anchor.getBoundingClientRect();
    const w = 262;
    els.profilePop.style.top = `${r.bottom + 10}px`;
    els.profilePop.style.left = `${Math.max(12, Math.min(window.innerWidth - w - 12, r.right - w))}px`;
  }
  function closePop({ restoreFocus = false } = {}) {
    if (els.profilePop.hidden) return;
    els.profilePop.hidden = true;
    $('#avatarBtn').setAttribute('aria-expanded', 'false');
    if (restoreFocus) $('#avatarBtn').focus();
  }
  function popItems() {
    return $$('.pop-profile, .pop-action', els.profilePop).filter((b) => !b.disabled);
  }
  function openPop(anchor) {
    els.profilePop.hidden = false;
    $('#avatarBtn').setAttribute('aria-expanded', 'true');
    positionPop(anchor);
    const items = popItems();
    (items[0] || anchor)?.focus();
  }

  /* ---------- profiles + account sheet ---------- */
  function syncDrawerProfile() {
    const p = PROFILES[state.profile];
    const block = $('#drawerProfile');
    if (!block) return;
    $('strong', block).textContent = p.name;
    $('small', block).textContent = p.meta;
  }

  function setProfile(key, { announce = true } = {}) {
    if (!PROFILES[key]) return;
    state.profile = key;
    savePrefs();
    syncDrawerProfile();
    $$('.pop-profile', els.profilePop).forEach((x) => {
      const cur = x.dataset.profile === key;
      x.classList.toggle('is-current', cur);
      if (cur) x.setAttribute('aria-current', 'true'); else x.removeAttribute('aria-current');
    });
    if (announce) toast(`Switched to ${PROFILES[key].head}’s profile`);
  }

  function sh(tag, cls, text) {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function profileRow(key) {
    const p = PROFILES[key];
    const row = sh('div', 'sh-row');
    const img = document.createElement('img');
    img.src = 'assets/img/avatar.png'; img.alt = '';
    const main = sh('div', 'sh-main');
    main.append(sh('span', 'sh-title', p.head), sh('span', 'sh-sub', p.headMeta));
    const current = state.profile === key;
    const use = sh('button', `sh-btn${current ? ' is-on' : ' primary'}`, current ? 'Current' : 'Switch');
    use.type = 'button';
    use.disabled = current;
    if (current) use.setAttribute('aria-current', 'true');
    use.addEventListener('click', () => {
      setProfile(key);
      openSheet('profile');
    });
    row.append(img, main, use);
    return row;
  }

  const SHEETS = {
    profile: {
      kicker: 'Account',
      title: 'Profile',
      sub: 'Profile, library and session for this device.',
      render(body) {
        const p = PROFILES[state.profile];
        const head = sh('div', 'sh-profile-head');
        const img = document.createElement('img');
        img.src = 'assets/img/avatar.png'; img.alt = '';
        const txt = sh('div', 'sh-main');
        txt.append(sh('strong', null, p.head), sh('small', null, `${p.headMeta} · Raya Stream Premium`));
        head.append(img, txt);
        body.append(head, sh('p', 'sh-note', p.note));
        body.append(sh('p', 'sh-group', 'Switch profile'));
        body.append(profileRow('Guest'), profileRow('Alex'));
        body.append(sh('p', 'sh-group', 'Library'));
        const lib = sh('button', 'sh-btn', 'Open My Library');
        lib.type = 'button';
        lib.addEventListener('click', () => { closeSheet(); setView('library', { scroll: true }); });
        body.append(lib);
        body.append(sh('p', 'sh-group', 'Session'));
        const out = sh('button', 'sh-btn', 'Sign out');
        out.type = 'button';
        out.addEventListener('click', () => openSheet('signout'));
        body.append(out);
      },
    },

    signout: {
      kicker: 'Session',
      title: 'Sign out',
      sub: 'You can switch back to a profile at any time.',
      render(body, extra) {
        if (extra && extra.done) {
          const box = sh('div', 'sh-empty');
          box.append(sh('b', null, 'You’re signed out'), document.createTextNode('My Library and saved titles stay on this device.'));
          const back = sh('button', 'sh-btn primary', 'Sign back in');
          back.type = 'button';
          back.style.marginTop = '14px';
          back.addEventListener('click', () => {
            closeSheet();
            setProfile('Guest', { announce: false });
            toast('Welcome back to Raya Stream');
          });
          box.append(back);
          body.append(box);
          return;
        }
        body.append(sh('p', 'sh-note', 'Sign out of Raya Stream on this device? Your My Library stays saved for the next sign-in.'));
        const actions = sh('div', 'sh-actions');
        const confirm = sh('button', 'sh-btn primary', 'Sign out');
        confirm.type = 'button';
        confirm.addEventListener('click', () => {
          toast('Signed out (demo) — see you soon!');
          openSheet('signout', { done: true });
        });
        const cancel = sh('button', 'sh-btn', 'Cancel');
        cancel.type = 'button';
        cancel.addEventListener('click', closeSheet);
        actions.append(confirm, cancel);
        body.append(actions);
      },
    },
  };

  function openSheet(kind, extra) {
    const def = SHEETS[kind];
    if (!def) return;
    $('#sheetKicker').textContent = def.kicker;
    $('#sheetTitle').textContent = def.title;
    $('#sheetSub').textContent = def.sub || '';
    const body = $('#sheetBody');
    body.replaceChildren();
    def.render(body, extra);
    body.scrollTop = 0;
    const dlg = $('#sheetDialog');
    if (typeof dlg.showModal === 'function') { if (!dlg.open) dlg.showModal(); } else dlg.setAttribute('open', '');
  }

  function closeSheet() {
    const dlg = $('#sheetDialog');
    if (dlg.open) dlg.close(); else dlg.removeAttribute('open');
  }
  function restoreSheetFocus() {
    const active = document.activeElement;
    if (active && active !== document.body && active !== document.documentElement && isVisible(active)) return;
    const menuBtn = $('#menuBtn');
    const avatarBtn = $('#avatarBtn');
    if (isVisible(menuBtn)) menuBtn.focus();
    else if (isVisible(avatarBtn)) avatarBtn.focus();
  }

  /* ---------- init ---------- */
  function init() {
    syncNav();
    syncChips();
    syncHeroHeart();
    syncDrawerProfile();
    renderRail();

    // nav
    $$('.nav-links button, .drawer-nav button').forEach((b) => b.addEventListener('click', () => setView(b.dataset.view, { scroll: b.dataset.view !== 'home' })));
    $('#menuBtn').addEventListener('click', openDrawer);
    $('#drawerClose').addEventListener('click', closeDrawer);
    els.scrim.addEventListener('click', closeDrawer);

    // chips
    $$('.chip').forEach((c) => c.addEventListener('click', () => setGenre(c.dataset.genre)));

    // hero actions
    $('#heroPlay').addEventListener('click', () => openDetail(byId('raya'), true));
    $('#heroHeart').addEventListener('click', () => toggleSaved(byId('raya')));

    // search
    els.searchToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      if (isMobileMq() && isSearchOpen()) {
        hideResults();
        closeSearch({ restoreFocus: true });
      } else {
        openSearch();
        if (state.query) renderResults(state.query);
      }
    });
    els.searchForms.forEach((form) => {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        if (isMobileMq() && !isSearchOpen()) openSearch();
        else if (state.query) renderResults(state.query);
      });
    });
    els.searchInput.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') {
        if (els.searchResults.hidden && state.query) renderResults(state.query);
        const first = els.searchResults.querySelector('.result-item');
        if (first) { e.preventDefault(); first.focus(); }
      }
    });
    els.searchInput.addEventListener('input', () => {
      state.query = els.searchInput.value.trim();
      els.searchClear.hidden = !state.query;
      renderResults(state.query);
    });
    els.searchInput.addEventListener('focus', () => { if (state.query) renderResults(state.query); });
    els.searchClear.addEventListener('click', (e) => {
      e.stopPropagation();
      els.searchInput.value = ''; state.query = '';
      els.searchClear.hidden = true;
      hideResults();
      els.searchInput.focus();
    });
    document.addEventListener('click', (e) => {
      if (!e.target.closest('.search') && !e.target.closest('#searchResults')) {
        hideResults();
        closeSearch();
      }
      if (!els.profilePop.hidden && !els.profilePop.contains(e.target) && !e.target.closest('#avatarBtn')) closePop();
    });
    document.addEventListener('keydown', (e) => {
      if (els.drawer.classList.contains('is-open')) {
        if (e.key === 'Escape') { e.preventDefault(); closeDrawer(); return; }
        if (e.key === 'Tab') {
          const f = focusables(els.drawer);
          if (!f.length) { e.preventDefault(); return; }
          const first = f[0], last = f[f.length - 1];
          if (e.shiftKey) {
            if (document.activeElement === first || !els.drawer.contains(document.activeElement)) { e.preventDefault(); last.focus(); }
          } else if (document.activeElement === last || !els.drawer.contains(document.activeElement)) {
            e.preventDefault(); first.focus();
          }
        }
        return;
      }
      if (e.key === 'Escape') {
        if (!els.profilePop.hidden) { closePop({ restoreFocus: true }); return; }
        const inResults = els.searchResults.contains(document.activeElement);
        const mobileOpen = isMobileMq() && isSearchOpen();
        hideResults();
        if (mobileOpen) closeSearch({ restoreFocus: true });
        else if (inResults) els.searchInput.focus();
        return;
      }
    });
    els.profilePop.addEventListener('keydown', (e) => {
      const items = popItems();
      const idx = items.indexOf(document.activeElement);
      if (e.key === 'ArrowDown') { e.preventDefault(); (items[idx + 1] || items[0])?.focus(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); (items[idx - 1] || items[items.length - 1])?.focus(); }
      else if (e.key === 'Home') { e.preventDefault(); items[0]?.focus(); }
      else if (e.key === 'End') { e.preventDefault(); items[items.length - 1]?.focus(); }
      else if (e.key === 'Tab') {
        // keep Tab within the open menu; Escape returns focus to the avatar button
        e.preventDefault();
        (items[(idx + (e.shiftKey ? -1 : 1) + items.length) % items.length] || items[0])?.focus();
      }
    });

    // profile popover
    $('#avatarBtn').addEventListener('click', (e) => {
      e.stopPropagation();
      if (!els.profilePop.hidden) { closePop({ restoreFocus: true }); return; }
      openPop(e.currentTarget);
    });
    $$('.pop-profile', els.profilePop).forEach((b) => b.addEventListener('click', () => {
      setProfile(b.dataset.profile);
      closePop({ restoreFocus: true });
    }));
    $('#popLibrary').addEventListener('click', () => { closePop({ restoreFocus: true }); setView('library', { scroll: true }); });
    $('#popSignOut').addEventListener('click', () => { closePop(); openSheet('signout'); });
    $('#drawerProfile').addEventListener('click', () => { closeDrawer(); openSheet('profile'); });
    window.addEventListener('resize', () => { closePop(); closeSearch(); hideResults(); });

    // account sheet
    const sheet = $('#sheetDialog');
    sheet.addEventListener('close', restoreSheetFocus);
    $('#sheetClose').addEventListener('click', closeSheet);
    sheet.addEventListener('click', (e) => { if (e.target === sheet) closeSheet(); });

    // detail dialog
    const dlg = $('#detailDialog');
    $('#detailClose').addEventListener('click', () => dlg.close());
    dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener('close', () => { setPlaying(false); clearInterval(state.timer); });
    $('#detailBigPlay').addEventListener('click', () => setPlaying(!state.playing));
    $('#detailToggle').addEventListener('click', () => setPlaying(!state.playing));
    $('#detailPlay').addEventListener('click', () => setPlaying(!state.playing));
    $('#detailMute').addEventListener('click', toggleMute);
    const seek = $('#detailSeek');
    seek.addEventListener('input', () => {
      state.seeking = true;
      state.progress = (Number(seek.value) / 100) * (state.detail?.duration || 6420);
      $('#detailTime').textContent = fmt(state.progress);
    });
    seek.addEventListener('change', () => { state.seeking = false; });
    $('#detailLib').addEventListener('click', () => toggleSaved(state.detail));

    // empty state actions
    $('#railEmptyBtn').addEventListener('click', () => {
      if (state.view === 'library') setView('movies');
      else { state.genre = null; syncChips(); renderRail(); }
    });
  }

  init();
})();

/* ---------- motion: entrance reveals ---------- */
(() => {
  'use strict';
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (!('IntersectionObserver' in window)) return;

  // hero-content itself keeps its centering transform, so its children are revealed instead
  const targets = [
    ...document.querySelectorAll('.nav, .chips, .title-lockup, .meta-line, .hero-actions, .movies'),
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
