(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const GAMES = [
    { id: 'sh2', title: 'Silent Hill 2', img: 'assets/img/tile-sh2.jpg', cats: ['SHOOTER'], genres: ['Horror', 'Survival'], players: '1 player', size: '38.4 GB', trophies: '8 / 44', pct: 18, playtime: '6h 20m', last: '3 days ago', desc: 'Return to the fog-shrouded town of Silent Hill. James Sunderland searches for his late wife and finds a place twisted by dread, guilt and things that should not be.' },
    { id: 'tlou2', title: 'The Last of Us Part II', img: 'assets/img/tile-tlou2.jpg', cats: ['SHOOTER', 'ONLINE'], genres: ['Action', 'Adventure'], players: '1 player', size: '78.6 GB', trophies: '12 / 31', pct: 39, playtime: '42h 18m', last: 'Just now', desc: 'Five years after a devastating pandemic, Ellie embarks on a relentless journey across a fractured America. A haunting story of love, loss and the choices that define us.' },
    { id: 'gow', title: 'God of War Ragnarök', img: 'assets/img/tile-gow.jpg', cats: ['ROLEPLAYING'], genres: ['Action', 'Adventure'], players: '1 player', size: '84.2 GB', trophies: '21 / 36', pct: 58, playtime: '31h 05m', last: 'Yesterday', desc: 'Kratos and Atreus journey through the Nine Realms in search of answers while Asgardian forces prepare for war. A mythic adventure about family, fate and letting go.' },
    { id: 'got', title: 'Ghost of Tsushima', img: 'assets/img/tile-got.jpg', cats: ['ROLEPLAYING'], genres: ['Action', 'Open world'], players: '1 player · Online co-op', size: '54.1 GB', trophies: '19 / 51', pct: 37, playtime: '24h 40m', last: '4 days ago', desc: 'Jin Sakai must abandon the traditions of the samurai and forge a new path — the way of the Ghost — to free Tsushima from the Mongol invasion.' },
    { id: 'ghost', title: 'Ghost of Yōtei', img: 'assets/img/tile-ghost.jpg', cats: ['ROLEPLAYING'], genres: ['Action', 'Open world'], players: '1 player', size: '62.3 GB', trophies: '4 / 42', pct: 9, playtime: '3h 12m', last: 'Last week', desc: 'A lone warrior rises from the snow-covered wilds of northern Japan. Hunt legends, master new weapons and carve your own path across an untamed frontier.' },
    { id: 'store', title: 'PlayStation Store', img: 'assets/img/tile-store.jpg', cats: ['ONLINE'], store: true, genres: ['Store'], players: '—', size: '—', trophies: '—', pct: 0, playtime: '—', last: '—', desc: 'Discover deals, new releases and add-ons.' },
    { id: 'crash', title: 'Crash Team Racing Nitro-Fueled', img: 'assets/img/tile-crash.jpg', cats: ['RACING', 'SPORTS', 'FAMILY'], genres: ['Racing', 'Party'], players: '1–4 players · Online', size: '28.7 GB', trophies: '7 / 47', pct: 15, playtime: '9h 50m', last: '2 weeks ago', desc: 'Crash is back behind the wheel! Drift, boost and battle your way to the finish line across tracks old and new with friends locally or online.' },
    { id: 'sotc', title: 'Shadow of the Colossus', img: 'assets/img/tile-sotc.jpg', cats: ['ROLEPLAYING'], genres: ['Adventure', 'Puzzle'], players: '1 player', size: '15.2 GB', trophies: '5 / 38', pct: 13, playtime: '4h 35m', last: '3 weeks ago', desc: 'A lone wanderer travels to a forbidden land to bring a girl back to life. To succeed he must seek out and defeat sixteen towering colossi.' },
    { id: 'fc26', title: 'EA Sports FC 26', img: 'assets/img/tile-fc26.jpg', cats: ['SPORTS', 'ONLINE'], genres: ['Sports', 'Simulation'], players: '1–4 players · Online', size: '61.8 GB', trophies: '2 / 32', pct: 6, playtime: '11h 02m', last: 'Yesterday', desc: 'The world’s game returns with refined gameplay, updated squads and Ultimate Team. Downloading — 64% complete.' },
    { id: 'fortnite', title: 'Fortnite', img: 'assets/img/tile-fortnite.jpg', cats: ['ONLINE', 'SHOOTER'], genres: ['Battle royale', 'Shooter'], players: 'Online multiplayer', size: '46.3 GB', trophies: '18 / 40', pct: 45, playtime: '88h 15m', last: '2 days ago', desc: 'Drop in, build, loot and outlast 99 opponents. Play solo, duos or squads across an ever-changing island of Chapter events and creator-made worlds.' },
    { id: 'nba', title: 'NBA 2K26', img: 'assets/img/tile-nba.jpg', cats: ['SPORTS'], genres: ['Sports', 'Basketball'], players: '1–4 players · Online', size: '142.0 GB', trophies: '1 / 45', pct: 2, playtime: '2h 08m', last: '5 days ago', desc: 'Build your MyPLAYER, run the city and take the court in the most authentic basketball simulation yet.' },
    { id: 're4', title: 'Resident Evil 4', img: 'assets/img/tile-re4.jpg', cats: ['SHOOTER'], genres: ['Horror', 'Action'], players: '1 player', size: '67.4 GB', trophies: '14 / 40', pct: 35, playtime: '16h 45m', last: '6 days ago', desc: 'Leon S. Kennedy is sent on a rescue mission to a remote European village where a sinister cult has taken the president’s daughter. Modernized survival horror at its best.' },
    { id: 'bloodborne', title: 'Bloodborne', img: 'assets/img/tile-bloodborne.jpg', cats: ['ROLEPLAYING'], genres: ['Action', 'RPG'], players: '1 player · Online co-op', size: '41.0 GB', trophies: '10 / 34', pct: 29, playtime: '22h 30m', last: 'Last month', desc: 'Fear the old blood. Hunt beasts through the gothic streets of Yharnam in a ruthless, fast-paced action RPG.' },
    { id: 'gt7', title: 'Gran Turismo 7', img: 'assets/img/tile-gt7.jpg', cats: ['RACING', 'SPORTS'], genres: ['Racing', 'Simulation'], players: '1–2 players · Online', size: '110.3 GB', trophies: '9 / 41', pct: 22, playtime: '18h 12m', last: 'Last week', desc: 'From classic cars to modern supercars, experience the Real Driving Simulator with over 450 cars, legendary circuits and a campaign for every driver.' },
  ];
  const CAT_ORDER = ['ALL', 'RACING', 'ROLEPLAYING', 'SPORTS', 'ONLINE', 'SHOOTER', 'FAMILY'];
  const STORE_DEALS = [
    { id: 'fc26', discount: '−60%', price: '$27.99' },
    { id: 'gt7', discount: '−50%', price: '$34.99' },
    { id: 're4', discount: '−40%', price: '$35.99' },
    { id: 'bloodborne', discount: '−70%', price: '$11.99' },
  ];
  const NOTIFS = [
    { title: 'FallingSlickman earned a trophy', sub: 'The Last of Us Part II · “Sharp Shooter” (Bronze)', time: '2h', go: 'trophies' },
    { title: 'Your download is ready', sub: 'EA Sports FC 26 will finish in 18 minutes', time: '5h', go: 'downloads' },
    { title: 'New in PlayStation Store', sub: 'Deals of the week — up to 70% off', time: '1d', go: 'store' },
  ];
  const FRIENDS = [
    { name: 'Maya_RN', status: 'Playing Ghost of Tsushima', color: '#e0568a' },
    { name: 'JordanK', status: 'Online · In a party', color: '#4f9cf5' },
    { name: 'Theo_99', status: 'Last online 2h ago', color: '#e2a63b' },
    { name: 'NinaPlays', status: 'Last online yesterday', color: '#5fce8a' },
  ];

  const state = { cat: 'ALL', selectedId: 'tlou2', pop: null, popAnchor: null, quick: false, details: false, hubId: null, music: false, first: true, launchTimer: null, launchReturn: null, downloadsPaused: false, cart: [] };

  const CART_KEY = 'ps5-cart-v1';
  function loadCart() {
    try {
      const raw = localStorage.getItem(CART_KEY);
      const arr = raw ? JSON.parse(raw) : [];
      if (Array.isArray(arr)) state.cart = arr.filter((id) => STORE_DEALS.some((d) => d.id === id));
    } catch { /* ignore corrupt storage */ }
  }
  function saveCart() {
    try { localStorage.setItem(CART_KEY, JSON.stringify(state.cart)); } catch { /* storage unavailable */ }
  }
  const inCart = (id) => state.cart.includes(id);

  const byId = (id) => GAMES.find((g) => g.id === id) || GAMES[0];
  const filtered = () => (state.cat === 'ALL' ? GAMES : GAMES.filter((g) => g.cats.includes(state.cat)));

  /* toast */
  function toast(msg) {
    const box = $('#toasts');
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = msg;
    box.append(el);
    setTimeout(() => { el.classList.add('is-leaving'); setTimeout(() => el.remove(), 200); }, 2600);
    while (box.children.length > 3) box.firstElementChild.remove();
  }

  /* ---------- rail ---------- */
  function renderRail() {
    const rail = $('#psRail');
    const list = filtered();
    rail.replaceChildren();
    $('#psEmpty').hidden = list.length > 0;
    rail.hidden = list.length === 0;
    if (list.length === 0) { $('#psCaption').textContent = ''; return; }
    if (!list.some((g) => g.id === state.selectedId)) state.selectedId = list[0].id;

    list.forEach((g) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'ps-tile' + (g.id === state.selectedId ? ' is-selected' : '');
      b.id = `tile-${g.id}`;
      b.dataset.id = g.id;
      b.setAttribute('role', 'option');
      b.setAttribute('aria-selected', String(g.id === state.selectedId));
      b.setAttribute('aria-label', g.title);
      b.tabIndex = g.id === state.selectedId ? 0 : -1;
      b.title = g.title;
      const img = document.createElement('img');
      img.src = g.img; img.alt = ''; img.loading = 'lazy'; img.draggable = false;
      const dot = document.createElement('span');
      dot.className = 'tile-dot'; dot.setAttribute('aria-hidden', 'true');
      b.append(img, dot);
      if (g.store && state.cart.length) {
        const cart = document.createElement('span');
        cart.className = 'tile-cart'; cart.textContent = String(state.cart.length);
        cart.setAttribute('aria-hidden', 'true');
        b.setAttribute('aria-label', `${g.title} — ${state.cart.length} ${state.cart.length === 1 ? 'title' : 'titles'} in cart`);
        b.append(cart);
      }
      b.addEventListener('click', () => onTileClick(g.id));
      rail.append(b);
    });
    applySelection({ scroll: false });
    requestAnimationFrame(() => scrollSelected(state.first ? 'auto' : 'smooth'));
    state.first = false;
  }

  function scrollSelected(behavior = 'smooth') {
    const el = $(`#tile-${state.selectedId}`);
    const rail = $('#psRail');
    if (!el || !rail) return;
    // Center the tile horizontally within the rail only — never scroll the
    // document, so the top bar/categories stay reachable on short viewports.
    const railRect = rail.getBoundingClientRect();
    const elRect = el.getBoundingClientRect();
    const target = rail.scrollLeft + (elRect.left - railRect.left) - (rail.clientWidth - elRect.width) / 2;
    rail.scrollTo({ left: Math.max(0, target), behavior: reduced() ? 'auto' : behavior });
  }

  function applySelection({ scroll = true, behavior = 'smooth' } = {}) {
    const g = byId(state.selectedId);
    $$('.ps-tile').forEach((t) => {
      const on = t.dataset.id === state.selectedId;
      t.classList.toggle('is-selected', on);
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
    });
    $('#psCaption').textContent = g.title;
    const bg = $('#psBg');
    if (g.id === 'tlou2') { bg.style.backgroundImage = ''; bg.classList.remove('is-alt'); }
    else { bg.style.backgroundImage = `url('${g.img}')`; bg.classList.add('is-alt'); }
    if (state.details) fillDetails(g);
    if (state.quick) $('#pqSwitcherSub').textContent = g.title;
    if (scroll) scrollSelected(behavior);
  }

  function selectGame(id, opts = {}) {
    state.selectedId = id;
    applySelection(opts);
  }

  function onTileClick(id) {
    const g = byId(id);
    if (state.selectedId !== id) { selectGame(id); return; }
    if (g.store) openStore();
    else openHub(g);
  }

  function moveSelection(dir) {
    const list = filtered();
    if (!list.length) return;
    const i = list.findIndex((g) => g.id === state.selectedId);
    const next = list[(i + dir + list.length) % list.length];
    if (next && next.id !== state.selectedId) selectGame(next.id);
    return next ? next.id : state.selectedId;
  }

  /* ---------- categories ---------- */
  function setCategory(cat) {
    state.cat = cat;
    $$('#psCats button').forEach((b) => {
      const on = b.dataset.cat === cat;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', String(on));
    });
    renderRail();
  }

  /* ---------- details panel ---------- */
  function fillDetails(g) {
    $('#detailsArt').src = g.img;
    $('#detailsArt').alt = g.title;
    $('#detailsTitle').textContent = g.title;
    $('#detailsMeta').textContent = `${g.genres.join(' · ')} · ${g.players} · ${g.size}`;
    const stats = [
      ['Trophies', g.store ? '—' : g.trophies],
      ['Progress', g.store ? '—' : `${g.pct}%`],
      ['Play time', g.store ? '—' : g.playtime],
      ['Last played', g.store ? '—' : g.last],
    ];
    const box = $('#detailsStats');
    box.replaceChildren();
    stats.forEach(([k, v]) => {
      const d = document.createElement('div'); d.className = 'pd-stat';
      const s = document.createElement('small'); s.textContent = k;
      const b = document.createElement('strong'); b.textContent = v;
      d.append(s, b); box.append(d);
    });
    $('#detailsPlay').textContent = g.store ? 'Open Store' : '▶ Play';
  }

  function toggleDetails(open) {
    state.details = typeof open === 'boolean' ? open : !state.details;
    const panel = $('#psDetails');
    panel.classList.toggle('is-open', state.details);
    panel.setAttribute('aria-hidden', String(!state.details));
    panel.inert = !state.details;
    if (state.details) {
      fillDetails(byId(state.selectedId));
      closeQuick();
      closePop();
      setTimeout(() => $('#detailsClose').focus({ preventScroll: true }), 80);
    }
  }

  /* ---------- panel dialog (profile / trophies / downloads / power / sign out / friends) ---------- */
  function closePanel() {
    const d = $('#panelDialog');
    if (d.open) d.close(); else d.removeAttribute('open');
  }

  function panelRow({ ico, title, sub, side, bar, onClick }) {
    const r = document.createElement(onClick ? 'button' : 'div');
    r.className = 'pp-row';
    if (onClick) r.type = 'button';
    if (ico) { const i = document.createElement('span'); i.className = 'pp-ico'; i.textContent = ico; r.append(i); }
    const main = document.createElement('div'); main.className = 'pp-main';
    const strong = document.createElement('strong'); strong.textContent = title;
    main.append(strong);
    if (sub) { const small = document.createElement('small'); small.textContent = sub; main.append(small); }
    if (bar != null) {
      const track = document.createElement('div'); track.className = 'pp-bar';
      const fill = document.createElement('span'); fill.style.width = `${bar}%`;
      track.append(fill); main.append(track);
    }
    r.append(main);
    if (side) { const s = document.createElement('span'); s.className = 'pp-side'; s.textContent = side; r.append(s); }
    if (onClick) r.addEventListener('click', onClick);
    return r;
  }

  function panelNote(text) {
    const p = document.createElement('p'); p.className = 'pp-note'; p.textContent = text;
    return p;
  }

  function openPanel({ kicker, title, build, actions = [] }) {
    closePop(); closeQuick();
    $('#panelKicker').textContent = kicker;
    $('#panelTitle').textContent = title;
    const content = $('#panelContent');
    content.replaceChildren();
    build(content);
    const actBox = $('#panelActions');
    actBox.replaceChildren();
    actions.forEach((a) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'ps-btn' + (a.primary ? ' primary' : '');
      b.textContent = a.label;
      b.addEventListener('click', a.onClick);
      actBox.append(b);
    });
    const dlg = $('#panelDialog');
    showDialog(dlg);
    setTimeout(() => $('#panelClose').focus({ preventScroll: true }), 60);
  }

  function openProfilePanel() {
    openPanel({
      kicker: 'PS5 · Profile',
      title: 'FallingSlickman',
      build: (c) => {
        const prof = document.createElement('div'); prof.className = 'pp-profile';
        const img = document.createElement('img'); img.src = 'assets/img/avatar.jpg'; img.alt = 'FallingSlickman avatar';
        const txt = document.createElement('div');
        const strong = document.createElement('strong'); strong.textContent = 'FallingSlickman';
        const small = document.createElement('small'); small.textContent = 'Trophy level 312 · 14 platinums · Online';
        txt.append(strong, small);
        prof.append(img, txt);
        c.append(prof);
        c.append(panelNote('Recent activity — tap a game to jump to it on your dashboard.'));
        const list = document.createElement('div'); list.className = 'pp-list';
        list.append(panelRow({ ico: '★', title: '2,481 trophies earned', sub: '76% completion across 12 games', side: 'View', onClick: openTrophiesPanel }));
        list.append(panelRow({ ico: '▶', title: '1,159 h play time', sub: 'Most played: The Last of Us Part II — 42h 18m', side: 'Library' }));
        list.append(panelRow({ ico: '◉', title: '4 friends online', sub: 'Maya_RN is playing Ghost of Tsushima', side: 'Online' }));
        const recent = ['tlou2', 'gow', 'got'];
        recent.forEach((id) => {
          const g = byId(id);
          list.append(panelRow({
            ico: '▣',
            title: g.title,
            sub: `${g.playtime} played · ${g.trophies} trophies · ${g.last}`,
            side: 'Open',
            onClick: () => { closePanel(); selectGame(g.id); toast(`${g.title} selected on your dashboard`); },
          }));
        });
        c.append(list);
      },
      actions: [{ label: 'Close', onClick: closePanel, primary: true }],
    });
  }

  function openTrophiesPanel() {
    openPanel({
      kicker: 'PS5 · Trophies',
      title: 'Trophy list',
      build: (c) => {
        c.append(panelNote('2,481 trophies earned · 76% completion. Tap a game to open its hub.'));
        const list = document.createElement('div'); list.className = 'pp-list';
        GAMES.filter((g) => !g.store).forEach((g) => {
          const parts = g.trophies.split('/').map((s) => Number(s.trim()));
          const earned = parts[0] || 0;
          const total = parts[1] || 0;
          list.append(panelRow({
            ico: '★',
            title: g.title,
            sub: `${earned} / ${total} trophies · ${g.playtime} played`,
            bar: g.pct,
            side: `${g.pct}%`,
            onClick: () => { closePanel(); openHub(g); },
          }));
        });
        c.append(list);
      },
      actions: [{ label: 'Close', onClick: closePanel, primary: true }],
    });
  }

  function openDownloadsPanel() {
    openPanel({
      kicker: 'PS5 · Downloads',
      title: 'Downloads',
      build: (c) => {
        c.append(panelNote(state.downloadsPaused ? 'Downloads paused — 1 in progress, 2 waiting.' : '1 active download · 2 waiting.'));
        const list = document.createElement('div'); list.className = 'pp-list';
        list.append(panelRow({ ico: '↓', title: 'EA Sports FC 26', sub: state.downloadsPaused ? 'Paused · 64% complete' : '64% · about 18 minutes left', bar: 64, side: '64%' }));
        list.append(panelRow({ ico: '↓', title: 'Ghost of Yōtei', sub: 'Queued · starts after EA Sports FC 26', side: 'Queued' }));
        list.append(panelRow({ ico: '↓', title: 'Astro Bot', sub: 'Download complete · installed', bar: 100, side: 'Done' }));
        c.append(list);
      },
      actions: [
        {
          label: state.downloadsPaused ? 'Resume' : 'Pause',
          onClick: () => {
            state.downloadsPaused = !state.downloadsPaused;
            toast(state.downloadsPaused ? 'Downloads paused' : 'Downloads resumed');
            openDownloadsPanel();
          },
        },
        { label: 'Close', onClick: closePanel, primary: true },
      ],
    });
  }

  function openPowerPanel() {
    openPanel({
      kicker: 'PS5 · Power',
      title: 'Power options',
      build: (c) => {
        c.append(panelNote('Choose how to power your PS5.'));
        const list = document.createElement('div'); list.className = 'pp-list';
        list.append(panelRow({
          ico: '⏻',
          title: 'Rest Mode',
          sub: 'Suspend your game and keep downloads and charging running',
          side: 'Rest',
          onClick: () => { closePanel(); toast('PS5 entering rest mode (demo)'); },
        }));
        list.append(panelRow({
          ico: '⏻',
          title: 'Turn Off PS5',
          sub: 'Shut down completely',
          side: 'Off',
          onClick: () => { closePanel(); toast('Turning off PS5 (demo)'); },
        }));
        c.append(list);
      },
      actions: [{ label: 'Cancel', onClick: closePanel, primary: true }],
    });
  }

  function openSignOutPanel() {
    openPanel({
      kicker: 'PS5 · Account',
      title: 'Sign out?',
      build: (c) => {
        c.append(panelNote('You’ll need to sign in again to play your games, sync trophies and join parties.'));
      },
      actions: [
        { label: 'Sign out (demo)', onClick: () => { closePanel(); toast('Signed out (demo) — see you soon!'); } },
        { label: 'Stay signed in', onClick: closePanel, primary: true },
      ],
    });
  }

  function openFriendPanel(f) {
    const game = GAMES.find((g) => !g.store && f.status.includes(g.title));
    openPanel({
      kicker: 'PS5 · Friend',
      title: f.name,
      build: (c) => {
        const prof = document.createElement('div'); prof.className = 'pp-profile';
        const av = document.createElement('span'); av.className = 'pop-avatar'; av.textContent = f.name.charAt(0).toUpperCase(); av.style.background = f.color;
        const txt = document.createElement('div');
        const strong = document.createElement('strong'); strong.textContent = f.name;
        const small = document.createElement('small'); small.textContent = f.status;
        txt.append(strong, small);
        prof.append(av, txt);
        c.append(prof);
        const list = document.createElement('div'); list.className = 'pp-list';
        if (game) {
          list.append(panelRow({
            ico: '▣',
            title: game.title,
            sub: `${game.genres.join(' · ')} · ${game.pct}% complete · ${game.playtime} played`,
            side: 'Open',
            onClick: () => { closePanel(); selectGame(game.id); toast(`${game.title} selected on your dashboard`); },
          }));
          c.append(list);
        } else {
          c.append(panelNote('No shared games yet — join a party with ' + f.name + ' to play together.'));
        }
      },
      actions: [{ label: 'Close', onClick: closePanel, primary: true }],
    });
  }

  /* ---------- popover ---------- */
  function closePop(opts = {}) {
    const pop = $('#psPop');
    const anchor = state.popAnchor;
    pop.hidden = true; pop.replaceChildren();
    ['bellBtn', 'friendsBtn', 'userBtn'].forEach((id) => $('#' + id)?.setAttribute('aria-expanded', 'false'));
    state.pop = null; state.popAnchor = null;
    if (opts.restoreFocus && anchor && document.contains(anchor)) anchor.focus({ preventScroll: true });
  }

  function positionPop(anchor) {
    const pop = $('#psPop');
    const stage = $('#psStage').getBoundingClientRect();
    const r = anchor.getBoundingClientRect();
    const width = Math.min(330, stage.width - 24);
    pop.style.width = `${width}px`;
    pop.style.top = `${Math.max(8, r.bottom - stage.top + 8)}px`;
    const right = Math.max(10, stage.right - r.right);
    pop.style.right = `${right}px`;
    pop.style.left = 'auto';
  }

  function rowEl({ dot, title, sub, time, avatar, color, onClick }) {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'pop-row';
    if (avatar) {
      const av = document.createElement('span'); av.className = 'pop-avatar'; av.textContent = avatar.charAt(0).toUpperCase();
      av.style.background = color || '#3b6fd4'; b.append(av);
    } else {
      const d = document.createElement('span'); d.className = 'pop-dot'; b.append(d);
    }
    const txt = document.createElement('span'); txt.className = 'pop-txt';
    const strong = document.createElement('strong'); strong.textContent = title;
    const small = document.createElement('small'); small.textContent = sub;
    txt.append(strong, small);
    b.append(txt);
    if (time) { const t = document.createElement('em'); t.textContent = time; b.append(t); }
    b.addEventListener('click', onClick || (() => {}));
    return b;
  }

  function openPop(kind, anchor) {
    if (state.pop === kind) { closePop(); return; }
    closePop(); closeQuick();
    state.pop = kind; state.popAnchor = anchor;
    const pop = $('#psPop');
    pop.replaceChildren();
    pop.dataset.kind = kind;

    const head = document.createElement('div'); head.className = 'pop-head';
    if (kind === 'notifications') {
      const span = document.createElement('span'); span.textContent = 'Notifications';
      const mark = document.createElement('button'); mark.type = 'button'; mark.textContent = 'Mark all read';
      mark.addEventListener('click', () => {
        $('#notifBadge').style.display = 'none';
        $$('.pop-dot', pop).forEach((d) => d.classList.add('is-read'));
        toast('All notifications marked as read');
      });
      head.append(span, mark);
      pop.append(head);
      NOTIFS.forEach((n) => pop.append(rowEl({ title: n.title, sub: n.sub, time: n.time, onClick: () => {
        closePop();
        if (n.go === 'trophies') openTrophiesPanel();
        else if (n.go === 'downloads') openDownloadsPanel();
        else if (n.go === 'store') openStore();
        else toast(n.title);
      } })));
    } else if (kind === 'friends') {
      const span = document.createElement('span'); span.textContent = `Friends · ${FRIENDS.length}`;
      head.append(span); pop.append(head);
      FRIENDS.forEach((f) => pop.append(rowEl({ avatar: f.name, color: f.color, title: f.name, sub: f.status, onClick: () => { closePop(); openFriendPanel(f); } })));
    } else if (kind === 'user') {
      const card = document.createElement('div'); card.className = 'pop-profile';
      const img = document.createElement('img'); img.src = 'assets/img/avatar.jpg'; img.alt = '';
      const txt = document.createElement('div');
      const strong = document.createElement('strong'); strong.textContent = 'FallingSlickman';
      const small = document.createElement('small'); small.textContent = 'Trophy level 312 · 14 platinums';
      txt.append(strong, small); card.append(img, txt); pop.append(card);
      pop.append(rowEl({ title: 'View profile', sub: 'Trophies, friends and shared captures', onClick: () => { closePop(); openProfilePanel(); } }));
      pop.append(rowEl({ title: 'Trophy list', sub: '2,481 trophies earned · 76% completion', onClick: () => { closePop(); openTrophiesPanel(); } }));
      pop.append(rowEl({ title: 'Sign out', sub: 'Switch user or sign out (demo)', onClick: () => { closePop(); openSignOutPanel(); } }));
    }

    pop.style.top = ''; pop.style.right = ''; pop.style.left = '';
    pop.hidden = false;
    positionPop(anchor);
    anchor.setAttribute('aria-expanded', 'true');
    setTimeout(() => pop.querySelector('button')?.focus({ preventScroll: true }), 40);
  }

  /* ---------- hub / store ---------- */
  function showDialog(dlg) {
    if (typeof dlg.showModal === 'function') { if (!dlg.open) dlg.showModal(); }
    else dlg.setAttribute('open', '');
  }

  function openHub(game) {
    closePop(); closeQuick(); toggleDetails(false);
    if (game.store) { openStore(); return; }
    state.hubId = game.id;
    const dlg = $('#hubDialog');
    $('#hubHero').style.backgroundImage = `url('${game.img}')`;
    $('#hubKicker').textContent = 'PS5 · Installed';
    $('#hubTitle').textContent = game.title;
    const chips = $('#hubChips'); chips.replaceChildren();
    [...game.genres, game.players, '4K · HDR'].forEach((c) => { const s = document.createElement('span'); s.textContent = c; chips.append(s); });
    $('#hubProgLabel').textContent = 'Trophies';
    $('#hubProgValue').textContent = game.trophies;
    $('#hubBarFill').style.width = `${game.pct}%`;
    $('#hubDesc').textContent = game.desc;
    $('#hubMore').hidden = true;
    $('#hubDetailsBtn').textContent = '▢ Details';
    const grid = $('#hubInfoGrid'); grid.replaceChildren();
    [['Play time', game.playtime], ['Last played', game.last], ['Size', game.size], ['Progress', `${game.pct}%`], ['Players', game.players], ['Edition', 'Standard']].forEach(([k, v]) => {
      const d = document.createElement('div');
      const s = document.createElement('small'); s.textContent = k;
      const b = document.createElement('strong'); b.textContent = v;
      d.append(s, b); grid.append(d);
    });
    showDialog(dlg);
  }

  const dealPrice = (d) => Number(d.price.replace(/[^0-9.]/g, '')) || 0;

  function cartSummary() {
    const deals = state.cart.map((id) => STORE_DEALS.find((d) => d.id === id)).filter(Boolean);
    const total = deals.reduce((s, d) => s + dealPrice(d), 0);
    return { deals, total };
  }

  function renderCartStrip() {
    const box = $('#storeCart');
    if (!box) return;
    box.replaceChildren();
    const { deals, total } = cartSummary();
    if (!deals.length) {
      const p = document.createElement('p'); p.className = 'store-cart-note';
      p.textContent = 'Your cart is empty — tap a deal to add it. Titles stay in your cart on this device.';
      box.append(p);
      return;
    }
    const head = document.createElement('div'); head.className = 'store-cart-head';
    const strong = document.createElement('strong'); strong.textContent = `Cart · ${deals.length} ${deals.length === 1 ? 'title' : 'titles'}`;
    const small = document.createElement('small'); small.textContent = `Total ${total.toFixed(2)} USD · demo only — no payment is taken`;
    head.append(strong, small);
    const acts = document.createElement('div'); acts.className = 'store-cart-acts';
    const clear = document.createElement('button'); clear.type = 'button'; clear.className = 'ps-btn sm'; clear.textContent = 'Clear cart';
    clear.addEventListener('click', () => { state.cart = []; saveCart(); renderStore(); toast('Cart cleared'); });
    const checkout = document.createElement('button'); checkout.type = 'button'; checkout.className = 'ps-btn sm primary'; checkout.textContent = 'Checkout';
    checkout.addEventListener('click', () => {
      toast(`Checkout is a local preview — no payment was taken (${deals.length} ${deals.length === 1 ? 'title' : 'titles'}, ${total.toFixed(2)} USD)`);
    });
    acts.append(clear, checkout);
    box.append(head, acts);
    const items = document.createElement('div'); items.className = 'store-cart-items';
    deals.forEach((d) => {
      const g = byId(d.id);
      const chip = document.createElement('button'); chip.type = 'button'; chip.className = 'store-cart-chip';
      chip.setAttribute('aria-label', `Remove ${g.title} from cart`);
      chip.innerHTML = `${escapeHtml(g.title)} <b>${d.price}</b> <span aria-hidden="true">✕</span>`;
      chip.addEventListener('click', () => toggleCart(g.id));
      items.append(chip);
    });
    box.append(items);
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  function syncStoreTile() {
    const tile = $('#tile-store');
    if (!tile) return;
    tile.querySelector('.tile-cart')?.remove();
    if (state.cart.length) {
      const cart = document.createElement('span');
      cart.className = 'tile-cart'; cart.textContent = String(state.cart.length);
      cart.setAttribute('aria-hidden', 'true');
      tile.append(cart);
    }
    tile.setAttribute('aria-label', state.cart.length ? `PlayStation Store — ${state.cart.length} ${state.cart.length === 1 ? 'title' : 'titles'} in cart` : 'PlayStation Store');
  }

  function toggleCart(id) {
    const g = byId(id);
    if (inCart(id)) { state.cart = state.cart.filter((x) => x !== id); toast(`${g.title} removed from cart`); }
    else { state.cart.push(id); toast(`${g.title} added to your cart · ${state.cart.length} in cart`); }
    saveCart();
    renderStore();
    syncStoreTile();
  }

  function renderStore() {
    renderCartStrip();
    const list = $('#storeList');
    list.replaceChildren();
    STORE_DEALS.forEach((d) => {
      const g = byId(d.id);
      const owned = inCart(d.id);
      const b = document.createElement('button'); b.type = 'button'; b.className = 'store-item' + (owned ? ' is-in-cart' : '');
      b.setAttribute('aria-label', owned ? `Remove ${g.title} from cart` : `Add ${g.title} to cart — ${d.discount} · ${d.price}`);
      b.setAttribute('aria-pressed', String(owned));
      const img = document.createElement('img'); img.src = g.img; img.alt = '';
      const txt = document.createElement('span'); txt.style.flex = '1';
      const strong = document.createElement('strong'); strong.textContent = g.title;
      const small = document.createElement('small'); small.textContent = owned ? 'In your cart — tap to remove' : `${g.genres.join(' · ')} · ${d.discount}`;
      txt.append(strong, small);
      const price = document.createElement('span'); price.className = 'price'; price.textContent = d.price;
      const tick = document.createElement('span'); tick.className = 'store-tick'; tick.setAttribute('aria-hidden', 'true');
      tick.innerHTML = '<svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="m5 12 5 5 9-10"/></svg>';
      b.append(img, txt, price, tick);
      b.addEventListener('click', () => toggleCart(g.id));
      list.append(b);
    });
  }

  function openStore() {
    closePop(); closeQuick(); toggleDetails(false);
    renderStore();
    showDialog($('#storeDialog'));
  }

  /* ---------- launch overlay ---------- */
  function setLaunchBackgroundInert(on) {
    const stage = $('#psStage'); const ov = $('#launchOverlay');
    [...stage.children].forEach((c) => { if (c !== ov) c.inert = on; });
  }
  function startLaunch(game) {
    state.launchReturn = document.activeElement;
    closePop(); closeQuick();
    ['#hubDialog', '#storeDialog'].forEach((s) => { const d = $(s); if (d.open) d.close(); });
    const ov = $('#launchOverlay');
    $('#launchBg').style.backgroundImage = `url('${game.img}')`;
    $('#launchTile').src = game.img;
    $('#launchTitle').textContent = game.title;
    $('#launchStatus').textContent = 'Launching…';
    ov.classList.remove('is-started');
    ov.hidden = false;
    setLaunchBackgroundInert(true);
    $('#launchQuit').focus({ preventScroll: true });
    clearTimeout(state.launchTimer);
    state.launchTimer = setTimeout(() => {
      ov.classList.add('is-started');
      $('#launchStatus').textContent = `Game started — enjoy ${game.title}`;
    }, reduced() ? 100 : 2200);
  }

  function quitLaunch() {
    clearTimeout(state.launchTimer);
    $('#launchOverlay').hidden = true;
    setLaunchBackgroundInert(false);
    const target = state.launchReturn;
    state.launchReturn = null;
    const usable = target && document.contains(target) && !target.closest('#launchOverlay')
      && !(target.closest('dialog') && !target.closest('dialog').open);
    if (usable) target.focus({ preventScroll: true });
    else { const tile = $(`#tile-${state.selectedId}`); if (tile) tile.focus({ preventScroll: true }); }
    const ov = $('#launchOverlay');
    if (ov.inert) ov.inert = false;
    toast('Returned to home');
  }

  /* ---------- control centre ---------- */
  function closeQuick() {
    state.quick = false;
    const q = $('#psQuick');
    q.classList.remove('is-open');
    q.setAttribute('aria-hidden', 'true');
    q.inert = true;
  }
  function openQuick() {
    closePop(); toggleDetails(false);
    state.quick = true;
    const q = $('#psQuick');
    q.classList.add('is-open');
    q.setAttribute('aria-hidden', 'false');
    q.inert = false;
    $('#pqSwitcherSub').textContent = byId(state.selectedId).title;
    setTimeout(() => $('#quickClose').focus({ preventScroll: true }), 80);
  }

  /* ---------- init ---------- */
  function tickClock() {
    const now = new Date();
    $('#psClock').textContent = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
  }

  function init() {
    loadCart();
    renderRail();
    tickClock();
    setInterval(tickClock, 15000);

    // categories
    $$('#psCats button').forEach((b) => b.addEventListener('click', () => setCategory(b.dataset.cat)));

    // top actions
    $('#bellBtn').addEventListener('click', (e) => { e.stopPropagation(); openPop('notifications', e.currentTarget); });
    $('#friendsBtn').addEventListener('click', (e) => { e.stopPropagation(); openPop('friends', e.currentTarget); });
    $('#userBtn').addEventListener('click', (e) => { e.stopPropagation(); openPop('user', e.currentTarget); });

    // touch bar
    $('#touchTop').addEventListener('click', openQuick);
    $('#touchDetails').addEventListener('click', () => toggleDetails());
    $('#touchPlay').addEventListener('click', () => onTileClick(state.selectedId));

    // details
    $('#detailsClose').addEventListener('click', () => toggleDetails(false));
    $('#detailsPlay').addEventListener('click', () => {
      const g = byId(state.selectedId);
      toggleDetails(false);
      if (g.store) openStore(); else openHub(g);
    });
    $('#detailsHub').addEventListener('click', () => {
      const g = byId(state.selectedId);
      toggleDetails(false);
      if (g.store) openStore(); else openHub(g);
    });

    // quick menu
    $('#quickClose').addEventListener('click', closeQuick);
    $('#pqHome').addEventListener('click', () => { closeQuick(); toast('Home'); });
    $('#pqSwitcher').addEventListener('click', () => { closeQuick(); onTileClick(state.selectedId); });
    $('#pqDownloads').addEventListener('click', () => { closeQuick(); openDownloadsPanel(); });
    $('#pqMusic').addEventListener('click', () => {
      state.music = !state.music;
      $('#pqMusic').setAttribute('aria-pressed', String(state.music));
      $('#pqMusicSub').textContent = state.music ? 'Playing · Niva Lo-fi' : 'Paused';
      toast(state.music ? 'Music playing' : 'Music paused');
    });
    $('#pqProfile').addEventListener('click', () => { closeQuick(); openPop('user', $('#userBtn')); });
    $('#pqPower').addEventListener('click', () => { closeQuick(); openPowerPanel(); });

    // hub dialog
    const hub = $('#hubDialog');
    $('#hubClose').addEventListener('click', () => hub.close());
    $('#hubCloseBtn').addEventListener('click', () => hub.close());
    hub.addEventListener('click', (e) => { if (e.target === hub) hub.close(); });
    hub.addEventListener('close', () => { state.hubId = null; });
    $('#hubDetailsBtn').addEventListener('click', () => {
      const open = $('#hubMore').hidden;
      $('#hubMore').hidden = !open;
      $('#hubDetailsBtn').textContent = open ? '▢ Hide details' : '▢ Details';
    });
    $('#hubPlay').addEventListener('click', () => { const g = byId(state.hubId || state.selectedId); startLaunch(g); });

    // store dialog
    const store = $('#storeDialog');
    $('#storeClose').addEventListener('click', () => store.close());
    $('#storeDone').addEventListener('click', () => store.close());
    store.addEventListener('click', (e) => { if (e.target === store) store.close(); });

    // panel dialog
    const panel = $('#panelDialog');
    $('#panelClose').addEventListener('click', closePanel);
    panel.addEventListener('click', (e) => { if (e.target === panel) closePanel(); });

    // launch overlay
    $('#launchQuit').addEventListener('click', quitLaunch);

    // document listeners
    document.addEventListener('click', (e) => {
      if (state.pop && !e.target.closest('#psPop') && !e.target.closest('#bellBtn') && !e.target.closest('#friendsBtn') && !e.target.closest('#userBtn')) closePop();
    });
    window.addEventListener('resize', () => closePop());

    document.addEventListener('keydown', (e) => {
      const launchVisible = !$('#launchOverlay').hidden;
      if (launchVisible) {
        if (e.key === 'Escape') { e.preventDefault(); quitLaunch(); }
        else if (e.key === 'Tab') { e.preventDefault(); $('#launchQuit').focus({ preventScroll: true }); }
        return;
      }
      const anyDialog = $$('dialog').some((d) => d.open);
      if (anyDialog) return;
      if (e.key === 'Escape') {
        if (state.pop) closePop({ restoreFocus: true });
        else if (state.quick) closeQuick();
        else if (state.details) toggleDetails(false);
        return;
      }
      if (e.target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;
      const active = document.activeElement;
      const isTile = active?.classList?.contains('ps-tile');
      const isBody = !active || active === document.body || active === document.documentElement;
      // Global shortcuts only when focus is on body or a rail tile; native
      // Enter/Space on interactive controls must never be intercepted.
      if (!isBody && !isTile) return;
      if (e.key === 'ArrowLeft') { e.preventDefault(); const id = moveSelection(-1); if (isTile) $(`#tile-${id}`)?.focus({ preventScroll: true }); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); const id = moveSelection(1); if (isTile) $(`#tile-${id}`)?.focus({ preventScroll: true }); }
      else if (e.key === 'Home') { if (isTile) { e.preventDefault(); const list = filtered(); if (list.length) { selectGame(list[0].id); $(`#tile-${list[0].id}`)?.focus({ preventScroll: true }); } } }
      else if (e.key === 'End') { if (isTile) { e.preventDefault(); const list = filtered(); if (list.length) { selectGame(list[list.length - 1].id); $(`#tile-${list[list.length - 1].id}`)?.focus({ preventScroll: true }); } } }
      else if (e.key === 'Enter') { if (isTile) return; if (isBody) { e.preventDefault(); onTileClick(state.selectedId); } }
      else if (e.key === 't' || e.key === 'T') { e.preventDefault(); state.quick ? closeQuick() : openQuick(); }
      else if (e.key === 'd' || e.key === 'D') { e.preventDefault(); toggleDetails(); }
      else if (e.key === 'p' || e.key === 'P') { e.preventDefault(); onTileClick(state.selectedId); }
    });
  }

  init();

  /* ---------- motion polish (additive; no existing behavior changed) ---------- */
  (() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!('IntersectionObserver' in window)) return;
    const SEL = '.ps-top, .ps-cats, .ps-rail-wrap, .ps-hints, .ps-touchbar';
    // Only arm elements the visitor has not seen yet (the touch bar is display:none
    // on desktop); everything on screen stays visible from the first paint.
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
