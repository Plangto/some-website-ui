(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- data ---------- */
  const RECOMMENDED = [
    { id: 'p1', title: 'Aether’s Crown', type: 'Movies', kicker: 'Niva Original', meta: '★ 9.1 · 2026 · 2h 08m · Fantasy, Adventure', desc: 'A reluctant heir must unite four rival kingdoms before an ancient crown wakes and chooses its own ruler.', img: 'assets/img/poster1.jpg' },
    { id: 'p2', title: 'Emberfall', type: 'Movies', kicker: 'Niva Original', meta: '★ 8.7 · 2025 · 1h 56m · Action, Fantasy', desc: 'When the last ember of a dying sun falls to earth, a lone hunter must carry it across a burning kingdom.', img: 'assets/img/poster2.jpg' },
    { id: 'p3', title: 'Moonlit Vow', type: 'Movies', kicker: 'Film', meta: '★ 8.9 · 2026 · 2h 02m · Fantasy, Romance', desc: 'Under a moon that never sets, two sworn enemies make a promise that could end a hundred-year war.', img: 'assets/img/poster3.jpg' },
    { id: 'p4', title: 'Neon Reverie', type: 'Series', kicker: 'Series', meta: '★ 8.5 · 2026 · 8 episodes · Sci-Fi, Thriller', desc: 'A dream courier in a rain-soaked megacity discovers a memory that isn’t hers — and everyone wants it back.', img: 'assets/img/poster4.jpg' },
    { id: 'p5', title: 'Silent Torii', type: 'Movies', kicker: 'Film', meta: '★ 8.8 · 2025 · 1h 48m · Drama, Mystery', desc: 'A grieving architect returns to a misty mountain village where a single red gate guards a forgotten promise.', img: 'assets/img/poster5.jpg' },
    { id: 'p6', title: 'Astral Tide', type: 'Series', kicker: 'Series', meta: '★ 8.6 · 2026 · 10 episodes · Sci-Fi, Fantasy', desc: 'Stranded between twin moons, a young navigator charts a course home using songs older than the stars.', img: 'assets/img/poster6.jpg' },
  ];
  const ANIME = [
    { id: 'a1', title: 'Crimson Vow', img: 'assets/img/anime1.jpg', meta: '★ 8.9 · 2026 · 24 min · Action, Fantasy', desc: 'A hot-headed swordsman bound to a crimson cloak must protect the village that once cast him out.' },
    { id: 'a2', title: 'Sunlit Vow', img: 'assets/img/anime2.jpg', meta: '★ 8.4 · 2026 · 24 min · Romance, Fantasy', desc: 'A sun-priestess and a wandering knight share one summer that will decide the fate of two kingdoms.' },
    { id: 'anime3', title: 'Verdant Blade', img: 'assets/img/anime3.jpg', meta: '★ 8.7 · 2025 · 24 min · Adventure, Fantasy', desc: 'A cheerful herbalist discovers her garden shears are a legendary blade — and the forest has noticed.' },
    { id: 'a4', title: 'Sky Runners', img: 'assets/img/anime4.jpg', meta: '★ 8.3 · 2026 · 24 min · Adventure, Sci-Fi', desc: 'Two sky-ship cadets race across floating islands to uncover a map hidden in the clouds.' },
    { id: 'a5', title: 'Wanderer’s Dusk', img: 'assets/img/anime5.jpg', meta: '★ 8.8 · 2025 · 24 min · Drama, Fantasy', desc: 'At sunset, a nameless wanderer arrives in a town where every clock stopped at the same hour.' },
    { id: 'a6', title: 'Azure Requiem', img: 'assets/img/anime6.jpg', meta: '★ 9.0 · 2026 · 24 min · Sci-Fi, Drama', desc: 'A virtual singer wakes inside an abandoned city simulation and searches for the composer who left her behind.' },
  ];
  const ANIME_TABS = {
    Popular: ['a1', 'a2', 'anime3', 'a4', 'a5', 'a6'],
    Upcoming: ['a6', 'a4', 'a2', 'a1', 'a5'],
    'TV Series': ['anime3', 'a1', 'a5', 'a2', 'a4', 'a6'],
    Movies: ['a2', 'a4', 'a6', 'a1', 'anime3'],
  };
  const HERO_SLIDES = [
    { html: 'Your Next<br><em>Adventure</em> Awaits', p: 'Discover. Watch. Enjoy.', filter: 'none' },
    { html: 'The Glass<br><em>Meridian</em>', p: 'In a world on the edge of collapse, a forgotten signal could change everything.', filter: 'hue-rotate(24deg) saturate(1.08)' },
    { html: 'Echoes of<br><em>Aster</em>', p: 'A lone signal from a forgotten star. One last chance to answer.', filter: 'hue-rotate(-26deg) saturate(1.15)' },
    { html: 'Nova<br><em>Dreams</em>', p: 'Chase the light beyond the last city. Stream the new season now.', filter: 'hue-rotate(52deg) brightness(0.95)' },
  ];
  const THUMBS = [
    { img: 'assets/img/thumb1.jpg', title: 'The Last Horizon', sub: 'Official Trailer' },
    { img: 'assets/img/thumb2.jpg', title: 'Echoes of Aster', sub: 'Clip · The Signal' },
    { img: 'assets/img/thumb3.jpg', title: 'The Last Horizon', sub: 'Clip · Eyes of the Storm' },
    { img: 'assets/img/thumb4.jpg', title: 'The Last Horizon', sub: 'Behind the Scenes' },
  ];
  const EXTRA_CATALOG = [
    { id: 'last-horizon', title: 'The Last Horizon', type: 'Series', kicker: 'Niva Original', meta: '★ 8.8 · 2026 · Season 1 · 8 episodes · Action, Adventure, Fantasy', desc: 'In a world on the brink of collapse, a lone hero embarks on a journey to save what remains. The Last Horizon is a sweeping animated epic about hope, sacrifice and the road home.', img: 'assets/img/detail-art.jpg', art: 'assets/img/player.jpg' },
    { id: 'next-adv', title: 'Your Next Adventure Awaits', type: 'Movies', kicker: 'Niva Featured', meta: '★ 8.9 · 2026 · 16+ · Ultra HD · Dolby Vision', desc: 'Discover. Watch. Enjoy. Dive into this week’s hand-picked collection of films, series and anime — all in stunning 4K with Dolby Vision and spatial audio.', img: 'assets/img/hero.jpg', art: 'assets/img/hero.jpg' },
    { id: 'glass-meridian', title: 'The Glass Meridian', type: 'Movies', kicker: 'Sci-Fi Epic', meta: '★ 8.7 · 2026 · 2h 12m · Sci-Fi, Drama', desc: 'In a world on the edge of collapse, a forgotten signal could change everything. A cartographer follows a map that only exists at dusk.', img: 'assets/img/hero.jpg' },
    { id: 'epic-journey', title: 'Epic Journey', type: 'Movies', kicker: 'Documentary', meta: '★ 8.2 · 2026 · 1h 34m · Adventure', desc: 'A breathtaking expedition across the world’s last untouched peaks, filmed over four seasons.', img: 'assets/img/thumb1.jpg' },
    { id: 'the-mystery', title: 'The Mystery', type: 'Series', kicker: 'Limited Series', meta: '★ 8.5 · 2025 · 6 episodes · Mystery, Thriller', desc: 'Every guest at the cliffside hotel remembers the weekend differently. One of them is lying.', img: 'assets/img/thumb2.jpg' },
    { id: 'skybound', title: 'Skybound Legends', type: 'Series', kicker: 'Series', meta: '★ 8.4 · 2026 · 24 min · Anime, Adventure', desc: 'Young pilots race across floating islands in search of a lost civilization above the clouds.', img: 'assets/img/anime4.jpg' },
    { id: 'crimson', title: 'The Crimson Tower', type: 'Series', kicker: 'Anime', meta: '★ 8.9 · 2026 · 24 min · Anime, Fantasy', desc: 'A journey beyond the crimson tower — where every floor holds a memory and every door asks a price.', img: 'assets/img/anime1.jpg' },
    { id: 'moonlit-samurai', title: 'Moonlit Samurai', type: 'Series', kicker: 'Anime', meta: '★ 8.6 · 2026 · 25 min · Anime, Action', desc: 'In the moonlight, he finds his path. A masterless swordsman walks the night road in search of peace.', img: 'assets/img/anime6.jpg' },
    { id: 'skybound-legends', title: 'Skybound Legends', type: 'Series', kicker: 'Anime', meta: '★ 8.4 · 2026 · 25 min · Anime, Adventure', desc: 'Legends never fade. Two friends chase a legend across the open sky.', img: 'assets/img/anime4.jpg' },
  ];
  const CATALOG = [
    ...EXTRA_CATALOG,
    ...RECOMMENDED.map((r) => ({ ...r, kicker: r.kicker || 'Niva Original' })),
    ...ANIME.map((a) => ({ ...a, type: 'Anime', kicker: 'Anime' })),
  ];
  const PROFILES = [
    { id: 'dad', name: 'Dad', role: 'Adult', img: 'assets/img/avatar-dad.jpg' },
    { id: 'mom', name: 'Mom', role: 'Parent', img: 'assets/img/avatar-mom.jpg' },
    { id: 'alex', name: 'Alex', role: 'Teen', img: 'assets/img/avatar-alex.jpg' },
    { id: 'kids', name: 'Kids', role: 'Kids', img: 'assets/img/avatar-kids.jpg' },
  ];
  const SEARCH_CHIPS = ['All', 'Movies', 'Series', 'Anime'];

  const state = {
    slide: 0,
    animeTab: 'Popular',
    dlTab: 'All',
    profile: 'alex',
    saved: new Set(['The Last Horizon']),
    detailTab: 'overview',
    studio: { theme: 'Aurora', accent: '#8b5cf6', accentName: 'Violet', style: 'Dynamic' },
    applied: { theme: 'Aurora', accent: '#8b5cf6', accentName: 'Violet' },
    studioSection: 'appearance',
    prefs: {
      playback: { autoplayNext: true, autoplayPreviews: false, quality: 'Auto' },
      downloads: { wifiOnly: true, smartQuality: true },
      notifications: { newEpisodes: true, recommendations: false, releases: true },
      advanced: { hardwareAccel: true },
    },
    profileSettings: {}, // per profile: { restriction, pinSet }
    profileAvatars: {}, // per profile: custom avatar image
    searchCat: 'All',
    searchQuery: '',
    infoItem: null,
    downloads: [
      { id: 'epic', title: 'Epic Journey', thumb: 'assets/img/thumb1.jpg', art: 'assets/img/thumb1.jpg', pct: 72, status: 'active', paused: false, meta: '72% · 5.2 MB/s · ~8 min' },
      { id: 'mystery', title: 'The Mystery', thumb: 'assets/img/thumb2.jpg', art: 'assets/img/thumb2.jpg', pct: 100, status: 'done', meta: 'Completed · 1.8 GB' },
    ],
    player: { t: 744, dur: 2852, playing: false, speed: 1, cc: false, muted: false, timer: null },
    watch: { t: 0, dur: 2700, playing: false, speed: 1, muted: false, timer: null },
  };
  const DOWNLOADS_SEED = JSON.parse(JSON.stringify(state.downloads));

  /* ---------- toast ---------- */
  function toast(msg) {
    const box = $('#toasts');
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = msg;
    box.append(el);
    setTimeout(() => { el.classList.add('is-leaving'); setTimeout(() => el.remove(), 200); }, 2600);
    while (box.children.length > 3) box.firstElementChild.remove();
  }

  const fmt = (sec) => {
    sec = Math.max(0, Math.floor(sec));
    const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
    return h > 0 ? `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}` : `${m}:${String(s).padStart(2, '0')}`;
  };
  const lighten = (hex, amt = 0.28) => {
    const n = parseInt(hex.slice(1), 16);
    const r = Math.min(255, Math.round(((n >> 16) & 255) + (255 - ((n >> 16) & 255)) * amt));
    const g = Math.min(255, Math.round(((n >> 8) & 255) + (255 - ((n >> 8) & 255)) * amt));
    const b = Math.min(255, Math.round((n & 255) + (255 - (n & 255)) * amt));
    return `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, '0')}`;
  };
  const pulse = (el) => {
    if (!el) return;
    el.classList.remove('is-pulse');
    void el.offsetWidth;
    el.classList.add('is-pulse');
    setTimeout(() => el.classList.remove('is-pulse'), 1000);
  };
  const show = (dlg) => { if (typeof dlg.showModal === 'function') { if (!dlg.open) dlg.showModal(); } else dlg.setAttribute('open', ''); };

  /* ---------- local persistence (this device only) ---------- */
  const LS_KEY = 'niva-local-v1';
  function saveLocal() {
    try {
      localStorage.setItem(LS_KEY, JSON.stringify({
        saved: [...state.saved],
        profile: state.profile,
        studio: state.studio,
        applied: state.applied,
        studioSection: state.studioSection,
        prefs: state.prefs,
        profileSettings: state.profileSettings,
        profileAvatars: state.profileAvatars,
      }));
    } catch { /* storage unavailable — session stays in memory */ }
  }
  function loadLocal() {
    try {
      const raw = localStorage.getItem(LS_KEY);
      if (!raw) return;
      const d = JSON.parse(raw);
      if (Array.isArray(d.saved)) state.saved = new Set(d.saved);
      if (typeof d.profile === 'string' && PROFILES.some((p) => p.id === d.profile)) state.profile = d.profile;
      if (d.studio) Object.assign(state.studio, d.studio);
      if (d.applied) Object.assign(state.applied, d.applied);
      if (typeof d.studioSection === 'string') state.studioSection = d.studioSection;
      if (d.prefs) {
        Object.keys(state.prefs).forEach((k) => {
          if (d.prefs[k] && typeof d.prefs[k] === 'object') Object.assign(state.prefs[k], d.prefs[k]);
        });
      }
      if (d.profileSettings && typeof d.profileSettings === 'object') state.profileSettings = d.profileSettings;
      if (d.profileAvatars && typeof d.profileAvatars === 'object') state.profileAvatars = d.profileAvatars;
    } catch { /* ignore corrupt storage */ }
  }

  /* ---------- hero ---------- */
  function renderDots() {
    const box = $('#heroDots');
    box.replaceChildren();
    HERO_SLIDES.forEach((s, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('aria-label', `Slide ${i + 1}`);
      b.setAttribute('aria-pressed', String(i === state.slide));
      if (i === state.slide) b.classList.add('is-active');
      b.addEventListener('click', () => setSlide(i));
      box.append(b);
    });
  }
  function setSlide(i) {
    state.slide = i;
    const s = HERO_SLIDES[i];
    $('.hero-copy h1').innerHTML = s.html;
    $('.hero-copy p').textContent = s.p;
    $('.hero-art').style.filter = s.filter;
    renderDots();
  }

  function renderReco() {
    const rail = $('#recoRail');
    rail.replaceChildren();
    RECOMMENDED.forEach((item, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'p-card' + (i === 0 ? ' is-picked' : '');
      b.setAttribute('aria-label', item.title);
      b.title = item.title;
      const img = document.createElement('img'); img.src = item.img; img.alt = ''; img.loading = 'lazy';
      const tag = document.createElement('span'); tag.className = 'p-tag'; tag.textContent = item.title;
      b.append(img, tag);
      b.addEventListener('click', () => { $$('.p-card', rail).forEach((c) => c.classList.toggle('is-picked', c === b)); openInfo(item); });
      rail.append(b);
    });
  }

  /* ---------- anime ---------- */
  function renderAnime() {
    const rail = $('#animeRail');
    rail.replaceChildren();
    const ids = ANIME_TABS[state.animeTab] || ANIME_TABS.Popular;
    ids.forEach((id) => {
      const a = ANIME.find((x) => x.id === id);
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'a-card'; b.setAttribute('aria-label', `${a.title} — ${a.meta}`);
      const img = document.createElement('img'); img.src = a.img; img.alt = ''; img.loading = 'lazy';
      const t = document.createElement('span'); t.className = 'a-title'; t.textContent = a.title;
      b.append(img, t);
      b.addEventListener('click', () => openInfo({ ...a, type: 'Anime', kicker: 'Anime' }));
      rail.append(b);
    });
    $$('.anime-tabs button').forEach((b) => {
      const on = b.dataset.atab === state.animeTab;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', String(on));
    });
  }

  /* ---------- detail card ---------- */
  function renderThumbs() {
    const row = $('#detailThumbs');
    row.replaceChildren();
    const sets = {
      overview: THUMBS,
      trailers: THUMBS.map((t) => ({ ...t, sub: 'Trailer' })),
      cast: [
        { img: 'assets/img/avatar-alex.jpg', title: 'Alex', sub: 'Voice of the Hero' },
        { img: 'assets/img/avatar-mom.jpg', title: 'Mara Ellison', sub: 'Director' },
        { img: 'assets/img/avatar-dad.jpg', title: 'Jonas Reed', sub: 'Composer' },
        { img: 'assets/img/avatar-kids.jpg', title: 'Studio Niva', sub: 'Animation' },
      ],
      similar: [
        { img: 'assets/img/poster2.jpg', title: 'Emberfall', sub: 'Similar · Fantasy' },
        { img: 'assets/img/poster3.jpg', title: 'Moonlit Vow', sub: 'Similar · Fantasy' },
        { img: 'assets/img/poster4.jpg', title: 'Neon Reverie', sub: 'Similar · Sci-Fi' },
        { img: 'assets/img/poster6.jpg', title: 'Astral Tide', sub: 'Similar · Sci-Fi' },
      ],
    };
    (sets[state.detailTab] || sets.overview).forEach((t) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('aria-label', `${t.title} — ${t.sub}`);
      b.title = `${t.title} · ${t.sub}`;
      const img = document.createElement('img'); img.src = t.img; img.alt = ''; img.loading = 'lazy';
      b.append(img);
      b.addEventListener('click', () => {
        if (state.detailTab === 'cast') { toast(`${t.title} — ${t.sub}`); return; }
        openWatch(t.title, t.sub || 'The Last Horizon', t.img);
      });
      row.append(b);
    });
    $$('.detail-tabs button').forEach((b) => {
      const on = b.dataset.dtab === state.detailTab;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', String(on));
    });
  }

  /* ---------- profiles ---------- */
  function renderProfiles() {
    const row = $('#profileRow');
    row.replaceChildren();
    PROFILES.forEach((p) => {
      const ps = state.profileSettings[p.id] || {};
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'profile-card' + (p.id === state.profile ? ' is-active' : '');
      b.setAttribute('aria-label', `${p.name} — ${p.role}${p.id === state.profile ? ' (active)' : ''}${ps.restriction ? `, restricted to ${ps.restriction}` : ''}${ps.pinSet ? ', PIN set' : ''}`);
      b.setAttribute('aria-pressed', String(p.id === state.profile));
      const img = document.createElement('img'); img.src = state.profileAvatars[p.id] || p.img; img.alt = '';
      const strong = document.createElement('strong'); strong.textContent = p.name;
      const small = document.createElement('small'); small.textContent = ps.restriction || p.role;
      const home = document.createElement('span'); home.className = 'pc-home'; home.setAttribute('aria-hidden', 'true');
      home.innerHTML = '<svg viewBox="0 0 24 24" width="8" height="8" fill="currentColor"><path d="M12 3 3 11h3v9h5v-6h2v6h5v-9h3L12 3Z"/></svg>';
      b.append(img, strong, small, home);
      if (ps.pinSet) {
        const lock = document.createElement('span'); lock.className = 'pc-pin'; lock.setAttribute('aria-hidden', 'true');
        lock.innerHTML = '<svg viewBox="0 0 24 24" width="8" height="8" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>';
        b.append(lock);
      }
      b.addEventListener('click', () => {
        state.profile = p.id;
        saveLocal();
        renderProfiles();
        toast(`Switched to ${p.name}’s profile (${p.role})`);
      });
      row.append(b);
    });
    const add = document.createElement('button');
    add.type = 'button'; add.className = 'profile-card add';
    add.setAttribute('aria-label', 'Add Profile');
    add.innerHTML = '<span class="add-ico" aria-hidden="true">＋</span><strong>Add Profile</strong><small>&nbsp;</small>';
    add.addEventListener('click', () => {
      openInfo({ title: 'Add Profile', kicker: 'Household', meta: 'Up to 6 profiles · Kids mode available', desc: 'Create a profile for someone new in your household. Each profile keeps its own watch history, My List, recommendations and parental controls.', img: 'assets/img/profiles-bg.jpg' });
    });
    row.append(add);
  }

  /* ---------- downloads ---------- */
  const dlIcon = (kind) => {
    const icons = {
      pause: '<svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor"><path d="M7 5h4v14H7zM13 5h4v14h-4z"/></svg>',
      play: '<svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor"><path d="M8 5v14l11-7L8 5Z"/></svg>',
      x: '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>',
      more: '<svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor"><circle cx="5" cy="12" r="1.7"/><circle cx="12" cy="12" r="1.7"/><circle cx="19" cy="12" r="1.7"/></svg>',
    };
    return icons[kind] || '';
  };

  function filteredDownloads() {
    if (state.dlTab === 'Active') return state.downloads.filter((d) => d.status === 'active');
    if (state.dlTab === 'Completed') return state.downloads.filter((d) => d.status === 'done');
    return state.downloads;
  }

  function renderDownloads() {
    const list = $('#dlList');
    list.replaceChildren();
    const items = filteredDownloads();
    if (items.length === 0) {
      const p = document.createElement('p'); p.className = 'dl-empty';
      p.textContent = state.dlTab === 'Completed' ? 'Nothing completed yet.' : 'No active downloads.';
      list.append(p);
    }
    items.forEach((d) => {
      const row = document.createElement('div');
      row.className = 'dl-row';
      row.dataset.id = d.id;
      const thumb = document.createElement('div'); thumb.className = 'dl-thumb';
      const img = document.createElement('img'); img.src = d.thumb; img.alt = ''; thumb.append(img);
      const info = document.createElement('div'); info.className = 'dl-info';
      const strong = document.createElement('strong'); strong.textContent = d.title;
      const bar = document.createElement('div'); bar.className = 'dl-bar';
      if (d.status === 'done') {
        strong.innerHTML = `${escapeHtml(d.title)} <span class="dl-done"></span>`;
        const done = document.createElement('span'); done.className = 'dl-done'; done.style.display = 'block'; done.style.marginTop = '2px'; done.style.fontSize = '9px'; done.textContent = `Completed · ${d.size || '1.8 GB'}`;
        info.append(strong, done);
      } else {
        const fill = document.createElement('span'); fill.style.width = `${d.pct}%`; bar.append(fill);
        info.append(strong, bar);
      }
      const meta = document.createElement('span'); meta.className = 'dl-meta'; meta.textContent = d.status === 'done' ? '' : d.meta;
      const btns = document.createElement('div'); btns.className = 'dl-btns';
      if (d.status === 'active') {
        const pause = document.createElement('button');
        pause.type = 'button'; pause.setAttribute('aria-label', d.paused ? `Resume ${d.title}` : `Pause ${d.title}`);
        pause.innerHTML = dlIcon(d.paused ? 'play' : 'pause');
        pause.addEventListener('click', () => {
          d.paused = !d.paused;
          if (d.paused) d.meta = `Paused · ${Math.round(d.pct)}%`;
          else d.meta = `${Math.round(d.pct)}% · ${d.speed || '5.2'} MB/s · ~${d.eta || '8 min'}`;
          renderDownloads();
          toast(d.paused ? `Paused ${d.title}` : `Resuming ${d.title}`);
        });
        const cancel = document.createElement('button');
        cancel.type = 'button'; cancel.setAttribute('aria-label', `Cancel download of ${d.title}`);
        cancel.innerHTML = dlIcon('x');
        cancel.addEventListener('click', () => {
          state.downloads = state.downloads.filter((x) => x.id !== d.id);
          renderDownloads();
          toast(`Cancelled download · ${d.title}`);
        });
        btns.append(pause, cancel);
      } else {
        const play = document.createElement('button');
        play.type = 'button'; play.setAttribute('aria-label', `Play ${d.title}`);
        play.innerHTML = dlIcon('play');
        play.addEventListener('click', () => openWatch(d.title, 'Downloaded · Available offline', d.art || d.thumb));
        const more = document.createElement('button');
        more.type = 'button'; more.setAttribute('aria-label', `More options for ${d.title}`);
        more.innerHTML = dlIcon('more');
        more.addEventListener('click', () => toast(`${d.title} — saved to your device · ${d.size || '1.8 GB'}`));
        btns.append(play, more);
      }
      row.append(thumb, info, meta, btns);
      list.append(row);
    });
    $$('.dl-tabs button').forEach((b) => {
      const on = b.dataset.dltab === state.dlTab;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', String(on));
    });
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  function tickDownloads() {
    let changed = false;
    state.downloads.forEach((d) => {
      if (d.status === 'active' && !d.paused && d.pct < 100) {
        d.pct = Math.min(100, d.pct + 0.25);
        if (d.pct >= 100) { d.status = 'done'; d.meta = `Completed · ${d.size || '1.8 GB'}`; d.pct = 100; changed = true; }
        else { d.meta = `${Math.floor(d.pct)}% · ${d.speed || '5.2'} MB/s · ~${d.eta || '8 min'}`; }
        const row = $(`.dl-row[data-id="${d.id}"]`);
        if (row) {
          const fill = row.querySelector('.dl-bar span');
          if (fill) fill.style.width = `${d.pct}%`;
          const meta = row.querySelector('.dl-meta');
          if (meta) meta.textContent = d.meta;
        }
        if (changed) { renderDownloads(); changed = false; }
      }
    });
  }

  function addDownload(title) {
    const existing = state.downloads.find((d) => d.title === title);
    if (existing) { toast(`${title} is already in your downloads`); return; }
    state.downloads.unshift({ id: `dl-${Date.now()}`, title, thumb: 'assets/img/thumb3.jpg', art: 'assets/img/player.jpg', pct: 4, status: 'active', paused: false, meta: 'Starting download…', speed: '6.1', eta: '12 min' });
    state.dlTab = 'All';
    renderDownloads();
    toast(`${title} added to downloads`);
    saveLocal();
  }

  /* ---------- studio ---------- */
  function applyStudioToPreview() {
    const img = $('.preview-frame img');
    const map = { Midnight: 'hue-rotate(200deg) saturate(0.9)', Noir: 'grayscale(0.85) brightness(0.85)', Aurora: 'none', Sunset: 'hue-rotate(-55deg) saturate(1.25) brightness(0.95)' };
    if (img) img.style.filter = map[state.studio.theme] || 'none';
  }
  function syncStudioUI() {
    $$('.theme-opt').forEach((b) => { const on = b.dataset.theme === state.studio.theme; b.classList.toggle('is-active', on); b.setAttribute('aria-pressed', String(on)); });
    $$('.accent').forEach((b) => { const on = b.dataset.accent === state.studio.accent; b.classList.toggle('is-active', on); b.setAttribute('aria-pressed', String(on)); });
    $$('.style-opt').forEach((b) => { const on = b.dataset.style === state.studio.style; b.classList.toggle('is-active', on); b.setAttribute('aria-pressed', String(on)); });
    applyStudioToPreview();
  }
  function applyStudioState() {
    const root = $('#niva');
    root.dataset.theme = state.applied.theme;
    root.style.setProperty('--accent', state.applied.accent);
    root.style.setProperty('--accent-2', lighten(state.applied.accent, 0.34));
  }

  /* ---------- studio sections (real panels, persisted on this device) ---------- */
  const STUDIO_SECTIONS = {
    appearance: { title: 'Appearance', note: '' },
    playback: {
      title: 'Playback', note: 'Playback · autoplay and quality',
      rows: [
        { type: 'toggle', key: 'autoplayNext', label: 'Autoplay next episode' },
        { type: 'toggle', key: 'autoplayPreviews', label: 'Autoplay previews' },
        { type: 'choice', key: 'quality', label: 'Streaming quality', options: ['Auto', '1080p', '4K'] },
      ],
    },
    profiles: { title: 'Studio profiles', note: 'Studio profiles · apply changes to the active profile' },
    downloads: {
      title: 'Downloads', note: 'Downloads · offline defaults',
      rows: [
        { type: 'toggle', key: 'wifiOnly', label: 'Download over Wi-Fi only' },
        { type: 'toggle', key: 'smartQuality', label: 'Smart quality (save space)' },
        { type: 'action', action: 'clearDone', label: 'Clear completed downloads' },
      ],
    },
    notifications: {
      title: 'Notifications', note: 'Notifications · what Niva tells you about',
      rows: [
        { type: 'toggle', key: 'newEpisodes', label: 'New episodes' },
        { type: 'toggle', key: 'recommendations', label: 'Recommendations' },
        { type: 'toggle', key: 'releases', label: 'New releases' },
      ],
    },
    advanced: {
      title: 'Advanced', note: 'Advanced · playback engine and demo data',
      rows: [
        { type: 'toggle', key: 'hardwareAccel', label: 'Hardware acceleration' },
        { type: 'action', action: 'resetDemo', label: 'Reset local demo data' },
      ],
    },
  };

  function applyPrefs() {
    const prefs = state.prefs;
    const player = $('#playerCard');
    if (player) player.dataset.quality = prefs.playback.quality;
    const psBtn = $('#pSettings');
    if (psBtn) psBtn.dataset.toast = `Quality: ${prefs.playback.quality} · Dolby Atmos`;
    document.documentElement.classList.toggle('niva-lite', !prefs.advanced.hardwareAccel);
    const bell = document.querySelector('.hd-icon[aria-label^="Notifications"]');
    if (bell) {
      const on = ['newEpisodes', 'recommendations', 'releases'].filter((k) => prefs.notifications[k]).length;
      bell.setAttribute('aria-label', `Notifications — ${on} of 3 categories on`);
    }
  }

  function prefSwitch(label, checked, onChange) {
    const sw = document.createElement('button');
    sw.type = 'button'; sw.className = 'switch' + (checked ? ' is-on' : ''); sw.setAttribute('role', 'switch');
    sw.setAttribute('aria-checked', String(checked)); sw.setAttribute('aria-label', label);
    sw.addEventListener('click', () => {
      const on = !sw.classList.contains('is-on');
      sw.classList.toggle('is-on', on);
      sw.setAttribute('aria-checked', String(on));
      onChange(on);
    });
    return sw;
  }

  function prefChoice(label, options, value, onChange) {
    const box = document.createElement('div'); box.className = 'pref-choice'; box.setAttribute('role', 'group'); box.setAttribute('aria-label', label);
    options.forEach((opt) => {
      const b = document.createElement('button'); b.type = 'button'; b.textContent = opt;
      const on = opt === value;
      b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', String(on));
      b.addEventListener('click', () => {
        $$('button', box).forEach((x) => { const sel = x === b; x.classList.toggle('is-on', sel); x.setAttribute('aria-pressed', String(sel)); });
        onChange(opt);
      });
      box.append(b);
    });
    return box;
  }

  function buildPrefRow(row, sectionKey) {
    const wrap = document.createElement('div');
    wrap.className = 'pref-row' + (row.type === 'action' ? ' pref-row-action' : '');
    if (row.type === 'action') {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'pref-btn'; b.textContent = row.label;
      b.addEventListener('click', () => runPrefAction(row.action));
      wrap.append(b);
      return wrap;
    }
    const label = document.createElement('span'); label.className = 'pref-label'; label.textContent = row.label;
    wrap.append(label);
    const prefs = state.prefs[sectionKey];
    if (row.type === 'toggle') {
      wrap.append(prefSwitch(row.label, !!prefs[row.key], (on) => {
        prefs[row.key] = on; saveLocal(); applyPrefs();
        toast(`${row.label}: ${on ? 'On' : 'Off'}`);
      }));
    } else if (row.type === 'choice') {
      wrap.append(prefChoice(row.label, row.options, prefs[row.key], (v) => {
        prefs[row.key] = v; saveLocal(); applyPrefs();
        toast(`${row.label}: ${v}`);
      }));
    }
    return wrap;
  }

  function runPrefAction(action) {
    if (action === 'clearDone') {
      const done = state.downloads.filter((d) => d.status === 'done').length;
      if (!done) { toast('No completed downloads to clear'); return; }
      state.downloads = state.downloads.filter((d) => d.status !== 'done');
      renderDownloads();
      toast(`Cleared ${done} completed download${done === 1 ? '' : 's'}`);
    } else if (action === 'resetDemo') {
      resetDemoData();
    }
  }

  function resetDemoData() {
    state.saved = new Set(['The Last Horizon']);
    state.profile = 'alex';
    state.studio = { theme: 'Aurora', accent: '#8b5cf6', accentName: 'Violet', style: 'Dynamic' };
    state.applied = { theme: 'Aurora', accent: '#8b5cf6', accentName: 'Violet' };
    state.prefs = { playback: { autoplayNext: true, autoplayPreviews: false, quality: 'Auto' }, downloads: { wifiOnly: true, smartQuality: true }, notifications: { newEpisodes: true, recommendations: false, releases: true }, advanced: { hardwareAccel: true } };
    state.profileSettings = {};
    state.profileAvatars = {};
    state.downloads = JSON.parse(JSON.stringify(DOWNLOADS_SEED));
    try { localStorage.removeItem(LS_KEY); localStorage.removeItem('niva-skin'); } catch { /* storage unavailable */ }
    renderProfiles(); renderDownloads(); syncStudioUI(); applyStudioState(); applyPrefs();
    applySkin('dark', false);
    syncAddList();
    saveLocal();
    toast('Local demo data reset — Niva is back to its defaults');
  }

  function renderStudioPanel() {
    const sec = STUDIO_SECTIONS[state.studioSection] ? state.studioSection : 'appearance';
    state.studioSection = sec;
    $$('.studio-nav button').forEach((b) => {
      const on = b.dataset.studioNav === sec;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', String(on));
    });
    $$('.studio-panel').forEach((p) => { p.hidden = p.dataset.spanel !== sec; });
    const cfg = STUDIO_SECTIONS[sec];
    if (sec === 'appearance') return;
    const host = $(`.studio-panel[data-spanel="${sec}"]`);
    host.replaceChildren();
    if (cfg.note) { const note = document.createElement('p'); note.className = 'studio-note'; note.textContent = cfg.note; host.append(note); }
    if (sec === 'profiles') {
      const list = document.createElement('div'); list.className = 'pref-profiles';
      PROFILES.forEach((p) => {
        const b = document.createElement('button'); b.type = 'button'; b.className = 'pref-profile' + (p.id === state.profile ? ' is-on' : '');
        b.setAttribute('aria-pressed', String(p.id === state.profile));
        const img = document.createElement('img'); img.src = state.profileAvatars[p.id] || p.img; img.alt = '';
        const span = document.createElement('span'); span.innerHTML = `<strong>${escapeHtml(p.name)}</strong><small>${escapeHtml(p.role)}</small>`;
        b.append(img, span);
        b.addEventListener('click', () => {
          state.profile = p.id; saveLocal(); renderProfiles(); renderStudioPanel();
          toast(`Studio now editing ${p.name}’s profile (${p.role})`);
        });
        list.append(b);
      });
      host.append(list);
      return;
    }
    (cfg.rows || []).forEach((row) => host.append(buildPrefRow(row, sec)));
  }

  /* ---------- settings dialog (profile settings) ---------- */
  function openSettingsDialog({ kicker, title, sub, build, actions }) {
    $('#settingsKicker').textContent = kicker;
    $('#settingsTitle').textContent = title;
    $('#settingsSub').textContent = sub || '';
    const body = $('#settingsBody'); body.replaceChildren(); build(body);
    const actBox = $('#settingsActions'); actBox.replaceChildren();
    (actions || []).forEach((a) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = a.secondary ? 'btn-ghost' : 'btn-primary';
      b.textContent = a.label;
      b.addEventListener('click', a.onClick);
      actBox.append(b);
    });
    show($('#settingsDialog'));
    setTimeout(() => $('#settingsDialog .info-close')?.focus({ preventScroll: true }), 60);
  }

  function dialogRow(label, control) {
    const row = document.createElement('div'); row.className = 'pref-row';
    const l = document.createElement('span'); l.className = 'pref-label'; l.textContent = label;
    row.append(l, control);
    return row;
  }

  function currentProfile() { return PROFILES.find((x) => x.id === state.profile) || PROFILES[2]; }

  function openProfileSetting(kind) {
    const p = currentProfile();
    const ps = state.profileSettings[p.id] || (state.profileSettings[p.id] = { restriction: '', pinSet: false });
    if (kind === 'Content Restrictions') {
      const opts = ['Unrestricted', 'Teen 13+', 'Kids 7+'];
      let choice = ps.restriction || 'Unrestricted';
      openSettingsDialog({
        kicker: `Profile · ${p.name}`, title: 'Content Restrictions',
        sub: `Choose what ${p.name} (${p.role}) can watch. Saved on this device.`,
        build: (body) => body.append(dialogRow('Allowed rating', prefChoice('Allowed rating', opts, choice, (v) => { choice = v; }))),
        actions: [
          { label: 'Save', onClick: () => {
            ps.restriction = choice === 'Unrestricted' ? '' : choice;
            saveLocal(); renderProfiles(); $('#settingsDialog').close();
            toast(`Content restrictions · ${p.name} → ${choice} (saved on this device)`);
          } },
          { label: 'Cancel', secondary: true, onClick: () => $('#settingsDialog').close() },
        ],
      });
    } else if (kind === 'Set PIN') {
      openSettingsDialog({
        kicker: `Profile · ${p.name}`, title: ps.pinSet ? 'Change or remove PIN' : 'Set PIN',
        sub: `A 4-digit PIN locks ${p.name}’s profile on this device. It is stored locally for the demo only.`,
        build: (body) => {
          const input = document.createElement('input');
          input.className = 'settings-input'; input.type = 'password'; input.inputMode = 'numeric'; input.maxLength = 4;
          input.placeholder = '4 digits'; input.setAttribute('aria-label', 'New 4-digit PIN');
          body.append(dialogRow('New PIN', input));
        },
        actions: [
          ...(ps.pinSet ? [{ label: 'Remove PIN', secondary: true, onClick: () => { ps.pinSet = false; saveLocal(); renderProfiles(); $('#settingsDialog').close(); toast(`PIN removed for ${p.name}`); } }] : []),
          { label: 'Save PIN', onClick: () => {
            const input = $('#settingsBody .settings-input');
            if (!/^\d{4}$/.test(input.value)) { toast('Enter exactly 4 digits'); input.focus(); return; }
            ps.pinSet = true; saveLocal(); renderProfiles(); $('#settingsDialog').close();
            toast(`PIN set for ${p.name} (saved on this device)`);
          } },
          { label: 'Cancel', secondary: true, onClick: () => $('#settingsDialog').close() },
        ],
      });
    } else if (kind === 'Avatar') {
      const choices = ['assets/img/avatar-dad.jpg', 'assets/img/avatar-mom.jpg', 'assets/img/avatar-alex.jpg', 'assets/img/avatar-kids.jpg', 'assets/img/avatar-user.jpg'];
      let pick = state.profileAvatars[p.id] || p.img;
      openSettingsDialog({
        kicker: `Profile · ${p.name}`, title: 'Avatar',
        sub: `Pick an avatar for ${p.name}. Saved on this device.`,
        build: (body) => {
          const grid = document.createElement('div'); grid.className = 'avatar-pick';
          choices.forEach((src) => {
            const b = document.createElement('button'); b.type = 'button'; b.className = 'avatar-opt' + (src === pick ? ' is-on' : '');
            b.setAttribute('aria-label', 'Use avatar ' + src.split('/').pop().replace('.jpg', '').replace('avatar-', ''));
            b.setAttribute('aria-pressed', String(src === pick));
            const img = document.createElement('img'); img.src = src; img.alt = '';
            b.append(img);
            b.addEventListener('click', () => { pick = src; $$('.avatar-opt', grid).forEach((x) => { const sel = x === b; x.classList.toggle('is-on', sel); x.setAttribute('aria-pressed', String(sel)); }); });
            grid.append(b);
          });
          body.append(grid);
        },
        actions: [
          { label: 'Save avatar', onClick: () => { state.profileAvatars[p.id] = pick; saveLocal(); renderProfiles(); $('#settingsDialog').close(); toast(`Avatar updated for ${p.name}`); } },
          { label: 'Cancel', secondary: true, onClick: () => $('#settingsDialog').close() },
        ],
      });
    } else if (kind === 'Preferences') {
      const prefs = state.prefs.playback;
      const notif = state.prefs.notifications;
      openSettingsDialog({
        kicker: `Profile · ${p.name}`, title: 'Preferences',
        sub: `Playback and notification preferences for ${p.name}. Saved on this device.`,
        build: (body) => {
          body.append(dialogRow('Autoplay next episode', prefSwitch('Autoplay next episode', !!prefs.autoplayNext, (on) => { prefs.autoplayNext = on; saveLocal(); applyPrefs(); })));
          body.append(dialogRow('New episode alerts', prefSwitch('New episode alerts', !!notif.newEpisodes, (on) => { notif.newEpisodes = on; saveLocal(); applyPrefs(); })));
          body.append(dialogRow('Autoplay previews', prefSwitch('Autoplay previews', !!prefs.autoplayPreviews, (on) => { prefs.autoplayPreviews = on; saveLocal(); applyPrefs(); })));
        },
        actions: [{ label: 'Done', onClick: () => { $('#settingsDialog').close(); toast(`Preferences saved for ${p.name}`); } }],
      });
    }
  }

  /* ---------- info + all dialogs ---------- */
  function syncAddList() {
    const addListBtn = $('#addListBtn');
    if (!addListBtn) return;
    const on = state.saved.has('The Last Horizon');
    addListBtn.classList.toggle('is-on', on);
    addListBtn.setAttribute('aria-pressed', String(on));
    addListBtn.querySelector('span').textContent = on ? 'In List' : 'Add to List';
  }
  function syncInfoSave() {
    const item = state.infoItem;
    if (!item) return;
    const on = state.saved.has(item.title);
    const b = $('#infoSave');
    b.textContent = on ? '✓ In My List' : '＋ My List';
    b.classList.toggle('is-on', on);
    b.setAttribute('aria-pressed', String(on));
  }
  function openInfo(item) {
    state.infoItem = item;
    const dlg = $('#infoDialog');
    $('#infoDialog .info-art').style.setProperty('--art', `url('${item.art || item.img || 'assets/img/hero.jpg'}')`);
    $('#infoKicker').textContent = item.kicker || 'Niva Original';
    $('#infoTitle').textContent = item.title;
    $('#infoMeta').textContent = item.meta || '';
    $('#infoDesc').textContent = item.desc || '';
    syncInfoSave();
    show(dlg);
  }

  let allItems = [];
  function openAll(kind) {
    let title = 'All titles', kicker = 'Browse', items;
    if (kind === 'recommended') { title = 'Recommended for You'; kicker = 'Hand-picked'; items = RECOMMENDED; }
    else if (kind === 'anime') { title = 'Anime'; kicker = 'Popular now'; items = ANIME.map((a) => ({ ...a, kicker: 'Anime' })); }
    else if (kind === 'library') { title = 'My List'; kicker = 'Saved for later'; items = CATALOG.filter((c) => state.saved.has(c.title)); if (!items.length) { items = EXTRA_CATALOG.slice(0, 4); title = 'My List · suggestions'; } }
    else { title = 'Discover'; kicker = 'Trending on Niva'; items = CATALOG; }
    allItems = items;
    $('#allTitle').textContent = title;
    $('#allKicker').textContent = kicker;
    const grid = $('#allGrid');
    grid.replaceChildren();
    items.forEach((item) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'all-item';
      b.setAttribute('aria-label', item.title);
      const art = document.createElement('span'); art.className = 'ai-art';
      const img = document.createElement('img'); img.src = item.img || item.art; img.alt = ''; img.loading = 'lazy';
      art.append(img);
      const strong = document.createElement('strong'); strong.textContent = item.title;
      const small = document.createElement('small'); small.textContent = (item.meta || '').split('·').slice(0, 2).join('·').trim();
      b.append(art, strong, small);
      b.addEventListener('click', () => { $('#allDialog').close(); openInfo(item); });
      grid.append(b);
    });
    show($('#allDialog'));
  }

  /* ---------- search ---------- */
  function renderSearch(q) {
    const term = (q || '').trim().toLowerCase();
    const chips = $('#searchChips');
    chips.replaceChildren();
    SEARCH_CHIPS.forEach((label) => {
      const c = document.createElement('button');
      c.type = 'button'; c.className = 'so-chip' + (state.searchCat === label ? ' is-active' : '');
      c.setAttribute('aria-pressed', String(state.searchCat === label));
      c.textContent = label;
      c.addEventListener('click', () => { state.searchCat = label; renderSearch($('#searchInput').value); });
      chips.append(c);
    });
    const list = $('#searchResults');
    list.replaceChildren();
    const matches = CATALOG.filter((item) => {
      const catOk = state.searchCat === 'All' || (state.searchCat === 'Movies' ? item.type === 'Movies' : state.searchCat === 'Series' ? item.type === 'Series' : item.type === 'Anime');
      const textOk = !term || `${item.title} ${item.meta || ''} ${item.kicker || ''}`.toLowerCase().includes(term);
      return catOk && textOk;
    });
    if (matches.length === 0) {
      const p = document.createElement('p'); p.className = 'so-empty';
      p.textContent = `No titles match “${q}”. Try “horizon”, “anime” or “fantasy”.`;
      list.append(p);
      return;
    }
    matches.forEach((item) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'so-row';
      const img = document.createElement('img'); img.src = item.img || item.art; img.alt = '';
      const t = document.createElement('span'); t.className = 'so-t';
      const strong = document.createElement('strong'); strong.textContent = item.title;
      const small = document.createElement('small'); small.textContent = item.meta || '';
      t.append(strong, small);
      const go = document.createElement('span'); go.className = 'so-go'; go.textContent = 'View →';
      b.append(img, t, go);
      b.addEventListener('click', () => { closeSearch(); openInfo(item); });
      list.append(b);
    });
  }
  let searchOpener = null;
  const searchBackground = () => $$('#niva, dialog');
  function openSearch(prefill = '') {
    const ov = $('#searchOverlay');
    if (ov.hidden) {
      const active = document.activeElement;
      searchOpener = (active && ov.contains(active)) ? null : (active && active !== document.body ? active : $('#searchOpen'));
      searchBackground().forEach((el) => { el.inert = true; });
    }
    ov.hidden = false;
    const input = $('#searchInput');
    input.value = prefill;
    state.searchQuery = prefill;
    state.searchCat = 'All';
    renderSearch(prefill);
    setTimeout(() => input.focus(), 30);
  }
  function closeSearch() {
    const ov = $('#searchOverlay');
    if (ov.hidden) return;
    ov.hidden = true;
    searchBackground().forEach((el) => { el.inert = false; });
    const opener = searchOpener;
    searchOpener = null;
    if (opener && document.contains(opener)) opener.focus({ preventScroll: true });
  }

  /* ---------- player card ---------- */
  function syncPlayer() {
    const p = state.player;
    const pct = Math.max(0, Math.min(100, (p.t / p.dur) * 100));
    $('#pFill').style.width = `${pct}%`;
    $('#pKnob').style.left = `${pct}%`;
    $('#pTrack').setAttribute('aria-valuenow', String(Math.round(pct)));
    $('#pCurrent').textContent = fmt(p.t);
    const card = $('#playerCard');
    card.classList.toggle('is-playing', p.playing);
    card.classList.toggle('is-muted', p.muted);
    $('#pPlay').setAttribute('aria-label', p.playing ? 'Pause' : 'Play');
    $('#pPauseMini').setAttribute('aria-label', p.playing ? 'Pause' : 'Play');
    $('#pSpeed').textContent = `${p.speed}x`;
    $('#pCC').classList.toggle('is-on', p.cc);
    $('#pCC').setAttribute('aria-pressed', String(p.cc));
  }
  function setPlayerPlaying(on) {
    state.player.playing = on;
    clearInterval(state.player.timer);
    if (on) {
      state.player.timer = setInterval(() => {
        if (!state.player.playing) return;
        state.player.t += state.player.speed;
        if (state.player.t >= state.player.dur) { state.player.t = 0; }
        syncPlayer();
      }, 1000);
    }
    syncPlayer();
  }
  function seekPlayer(ratio) {
    state.player.t = Math.max(0, Math.min(state.player.dur, ratio * state.player.dur));
    syncPlayer();
  }

  /* ---------- watch dialog ---------- */
  function syncWatch() {
    const w = state.watch;
    const screen = $('#watchScreen');
    screen.classList.toggle('is-playing', w.playing);
    screen.classList.toggle('is-muted', w.muted);
    $('#watchTime').textContent = fmt(w.t);
    $('#watchDur').textContent = fmt(w.dur);
    $('#watchSeek').value = String((w.t / w.dur) * 100);
    $('#watchSpeed').textContent = `${w.speed}x`;
    $('#watchBig').setAttribute('aria-label', w.playing ? 'Pause' : 'Play');
  }
  function setWatchPlaying(on) {
    const w = state.watch;
    w.playing = on;
    clearInterval(w.timer);
    if (on) {
      w.timer = setInterval(() => {
        if (!w.playing) return;
        w.t += w.speed;
        if (w.t >= w.dur) { w.t = 0; setWatchPlaying(false); }
        syncWatch();
      }, 1000);
    }
    syncWatch();
  }
  function openWatch(title, sub, art) {
    const w = state.watch;
    w.t = 0; w.speed = 1; w.muted = false;
    $('#watchTitle').textContent = title;
    $('#watchSub').textContent = sub || '';
    $('#watchScreen').style.setProperty('--art', `url('${art || 'assets/img/player.jpg'}')`);
    $('#watchSeek').value = '0';
    show($('#watchDialog'));
    setWatchPlaying(true);
  }
  function closeWatch() {
    const dlg = $('#watchDialog');
    if (dlg.open) dlg.close(); else dlg.removeAttribute('open');
    clearInterval(state.watch.timer);
    state.watch.playing = false;
  }

  /* ---------- skin switcher (Dark / Glass / Violet) ---------- */
  const SKINS = ['dark', 'glass', 'violet'];
  const SKIN_COLOR = { dark: '#060814', glass: '#050916', violet: '#05081f' };
  function applySkin(skin, persist = true) {
    const s = SKINS.includes(skin) ? skin : 'dark';
    document.documentElement.dataset.theme = s;
    if (persist) { try { localStorage.setItem('niva-skin', s); } catch { /* storage unavailable */ } }
    $$('.skin-switch .ss-opt').forEach((b) => {
      const on = b.dataset.skin === s;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', String(on));
    });
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', SKIN_COLOR[s] || '#060814');
  }

  /* ---------- nav ---------- */
  function handleNav(key) {
    if (key === 'search') { openSearch(); return; }
    $$('.side-link').forEach((b) => {
      const on = b.dataset.nav === key;
      b.classList.toggle('is-active', on);
      if (on) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current');
    });
    const go = (sel) => {
      const el = $(sel);
      if (!el) return null;
      pulse(el);
      el.scrollIntoView({ block: 'nearest', behavior: reduced() ? 'auto' : 'smooth' });
      return el;
    };
    if (key === 'home') {
      window.scrollTo({ top: 0, behavior: reduced() ? 'auto' : 'smooth' });
      pulse($('.hero-card'));
      toast('Home — your dashboard');
    } else if (key === 'discover') {
      openAll('discover');
    } else if (key === 'library') {
      openAll('library');
    } else if (key === 'downloads') {
      go('#downloadsCard');
      toast('Downloads — manage your offline titles');
    } else if (key === 'anime') {
      go('#animeCard');
      toast('Anime — popular this season');
    } else if (key === 'profiles') {
      const card = go('#profilesCard');
      const first = card && card.querySelector('.profile-card');
      if (first) first.focus({ preventScroll: true });
      toast('Profiles — manage your household');
    } else if (key === 'settings') {
      state.studioSection = 'appearance';
      renderStudioPanel();
      const card = go('#studioCard');
      const first = card && card.querySelector('.studio-panel:not([hidden]) button');
      if (first) first.focus({ preventScroll: true });
      toast('Settings — Appearance Studio opened');
    }
  }

  /* ---------- init / events ---------- */
  function init() {
    loadLocal();
    renderDots();
    renderReco();
    renderAnime();
    renderThumbs();
    renderProfiles();
    renderDownloads();
    syncStudioUI();
    applyStudioState();
    renderStudioPanel();
    applyPrefs();
    syncPlayer();
    applySkin(document.documentElement.dataset.theme || 'dark', false);
    $$('.skin-switch .ss-opt').forEach((b) => b.addEventListener('click', () => applySkin(b.dataset.skin)));
    setInterval(tickDownloads, 1000);

    // global toast buttons
    document.addEventListener('click', (e) => {
      const t = e.target.closest('[data-toast]');
      if (t) toast(t.dataset.toast);
    });

    // hero
    $$('.side-link').forEach((b) => b.addEventListener('click', () => handleNav(b.dataset.nav)));
    $('#brandLink').addEventListener('click', (e) => { e.preventDefault(); handleNav('home'); });
    $('#searchOpen').addEventListener('click', () => openSearch());
    $('.hero-main').addEventListener('click', (e) => {
      const w = e.target.closest('[data-watch]'); if (w) { const [title, sub, art] = w.dataset.watch.split('|'); openWatch(title, sub, art); }
      const inf = e.target.closest('[data-info]'); if (inf) openInfo(EXTRA_CATALOG.find((c) => c.id === inf.dataset.info) || EXTRA_CATALOG[1]);
      const dl = e.target.closest('[data-download]'); if (dl) addDownload(dl.dataset.download);
      const all = e.target.closest('[data-all]'); if (all) openAll(all.dataset.all);
    });
    $('#detailCard').addEventListener('click', (e) => {
      const w = e.target.closest('[data-watch]'); if (w) { const [title, sub, art] = w.dataset.watch.split('|'); openWatch(title, sub, art); }
      const dl = e.target.closest('[data-download]'); if (dl) addDownload(dl.dataset.download);
      const all = e.target.closest('[data-all]'); if (all) openAll(all.dataset.all);
    });

    // detail extras
    const addListBtn = $('#addListBtn');
    syncAddList();
    addListBtn.addEventListener('click', () => {
      if (state.saved.has('The Last Horizon')) { state.saved.delete('The Last Horizon'); toast('The Last Horizon removed from My List'); }
      else { state.saved.add('The Last Horizon'); toast('The Last Horizon added to My List'); }
      saveLocal();
      syncAddList();
    });
    $$('.detail-tabs button').forEach((b) => b.addEventListener('click', () => { state.detailTab = b.dataset.dtab; renderThumbs(); }));
    $('#parentsMore').addEventListener('click', () => {
      const extra = $('#parentsExtra');
      const open = extra.hidden;
      extra.hidden = !open;
      $('#parentsMore').setAttribute('aria-expanded', String(open));
      $('#parentsMore').innerHTML = open ? 'Hide Details <span aria-hidden="true">⌃</span>' : 'Show Details <span aria-hidden="true">⌄</span>';
    });

    // player
    $('#pPlay').addEventListener('click', () => setPlayerPlaying(!state.player.playing));
    $('#pPauseMini').addEventListener('click', () => setPlayerPlaying(!state.player.playing));
    $('#pBack10').addEventListener('click', () => { state.player.t = Math.max(0, state.player.t - 10); syncPlayer(); });
    $('#pFwd10').addEventListener('click', () => { state.player.t = Math.min(state.player.dur, state.player.t + 10); syncPlayer(); });
    $('#pMute').addEventListener('click', () => { state.player.muted = !state.player.muted; syncPlayer(); toast(state.player.muted ? 'Muted' : 'Unmuted'); });
    $('#pCC').addEventListener('click', () => { state.player.cc = !state.player.cc; syncPlayer(); toast(state.player.cc ? 'Subtitles on — English' : 'Subtitles off'); });
    $('#pSpeed').addEventListener('click', () => {
      const speeds = [1, 1.25, 1.5, 2];
      state.player.speed = speeds[(speeds.indexOf(state.player.speed) + 1) % speeds.length];
      syncPlayer();
      toast(`Playback speed ${state.player.speed}x`);
    });
    $('#pTrack').addEventListener('click', (e) => {
      const r = e.currentTarget.getBoundingClientRect();
      seekPlayer((e.clientX - r.left) / r.width);
    });
    $('#pTrack').addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { e.preventDefault(); state.player.t = Math.min(state.player.dur, state.player.t + 10); syncPlayer(); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); state.player.t = Math.max(0, state.player.t - 10); syncPlayer(); }
    });
    $('#pFull').addEventListener('click', async () => {
      const el = $('#playerCard');
      try {
        if (document.fullscreenElement) await document.exitFullscreen();
        else if (el.requestFullscreen) await el.requestFullscreen();
        else toast('Fullscreen is not supported in this browser');
      } catch { toast('Fullscreen is not available here'); }
    });

    // studio
    $$('.theme-opt').forEach((b) => b.addEventListener('click', () => { state.studio.theme = b.dataset.theme; syncStudioUI(); saveLocal(); }));
    $$('.accent').forEach((b) => b.addEventListener('click', () => { state.studio.accent = b.dataset.accent; state.studio.accentName = b.dataset.accentName; syncStudioUI(); saveLocal(); }));
    $$('.style-opt').forEach((b) => b.addEventListener('click', () => { state.studio.style = b.dataset.style; syncStudioUI(); saveLocal(); }));
    $('#resetStyle').addEventListener('click', () => {
      state.studio = { theme: 'Aurora', accent: '#8b5cf6', accentName: 'Violet', style: 'Dynamic' };
      syncStudioUI();
      saveLocal();
      toast('Appearance Studio reset to defaults');
    });
    $('#applyTheme').addEventListener('click', () => {
      state.applied = { theme: state.studio.theme, accent: state.studio.accent, accentName: state.studio.accentName };
      applyStudioState();
      saveLocal();
      toast(`Applied · ${state.applied.theme} theme with ${state.applied.accentName} accent`);
    });
    $$('.studio-nav button').forEach((b) => b.addEventListener('click', () => {
      state.studioSection = b.dataset.studioNav || 'appearance';
      saveLocal();
      renderStudioPanel();
      const panel = $(`.studio-panel[data-spanel="${state.studioSection}"]`);
      const first = panel?.querySelector('button');
      if (first) first.focus({ preventScroll: true });
    }));

    // profiles settings (real, saved on this device)
    $$('[data-profile-setting]').forEach((b) => b.addEventListener('click', () => openProfileSetting(b.dataset.profileSetting)));

    // anime tabs
    $$('.anime-tabs button').forEach((b) => b.addEventListener('click', () => { state.animeTab = b.dataset.atab; renderAnime(); }));

    // downloads tabs
    $$('.dl-tabs button').forEach((b) => b.addEventListener('click', () => { state.dlTab = b.dataset.dltab; renderDownloads(); }));

    // promo brand
    $('#promoBrand').addEventListener('click', () => openInfo({
      title: 'Niva', kicker: 'About Niva', meta: 'Next-generation self-hosted media experience',
      desc: 'One Experience. Every Device. Niva brings your movies, series and anime together with smart recommendations, powerful parental controls, a customizable Appearance Studio and blazing-fast performance — on phone, tablet, desktop, TV and PWA.',
      img: 'assets/img/devices.jpg',
    }));

    // search overlay
    $('#searchOverlay').addEventListener('keydown', (e) => {
      if (e.key === 'Escape') { e.preventDefault(); closeSearch(); return; }
      if (e.key !== 'Tab') return;
      const focusables = $$('button:not([disabled]), input:not([disabled])', $('.so-panel')).filter((el) => el.offsetParent !== null || el === document.activeElement);
      if (!focusables.length) return;
      const first = focusables[0], last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
    $('#searchInput').addEventListener('input', (e) => { state.searchQuery = e.target.value; renderSearch(e.target.value); });
    $('#searchClose').addEventListener('click', closeSearch);
    $('#searchOverlay').addEventListener('click', (e) => { if (e.target === $('#searchOverlay')) closeSearch(); });

    // dialogs close wiring
    $$('dialog').forEach((dlg) => dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); }));
    $$('[data-close-dialog]').forEach((b) => b.addEventListener('click', () => $('#' + b.dataset.closeDialog).close()));
    $$('[data-close-watch]').forEach((b) => b.addEventListener('click', closeWatch));
    $('#watchDialog').addEventListener('close', () => { clearInterval(state.watch.timer); state.watch.playing = false; });

    // info dialog
    $('#infoPlay').addEventListener('click', () => {
      const item = state.infoItem;
      $('#infoDialog').close();
      if (item) openWatch(item.title, `${item.kicker || 'Niva Original'} · 4K UHD`, item.art || item.img);
    });
    $('#infoSave').addEventListener('click', () => {
      const item = state.infoItem;
      if (!item) return;
      if (state.saved.has(item.title)) { state.saved.delete(item.title); toast(`${item.title} removed from My List`); }
      else { state.saved.add(item.title); toast(`${item.title} added to My List`); }
      saveLocal();
      syncInfoSave();
      if (item.title === 'The Last Horizon') syncAddList();
    });

    // watch dialog
    $('#watchBig').addEventListener('click', () => setWatchPlaying(!state.watch.playing));
    $('#watchToggle').addEventListener('click', () => setWatchPlaying(!state.watch.playing));
    $('#watchMute').addEventListener('click', () => { state.watch.muted = !state.watch.muted; syncWatch(); });
    $('#watchSeek').addEventListener('input', (e) => { state.watch.t = (Number(e.target.value) / 100) * state.watch.dur; syncWatch(); });
    $('#watchSpeed').addEventListener('click', () => {
      const speeds = [1, 1.25, 1.5, 2];
      state.watch.speed = speeds[(speeds.indexOf(state.watch.speed) + 1) % speeds.length];
      syncWatch();
    });
    $('#watchFull').addEventListener('click', async () => {
      const el = $('.watch-shell');
      try {
        if (document.fullscreenElement) await document.exitFullscreen();
        else if (el.requestFullscreen) await el.requestFullscreen();
        else toast('Fullscreen is not supported in this browser');
      } catch { toast('Fullscreen is not available here'); }
    });
    $('#watchDialog').addEventListener('keydown', (e) => {
      if (e.key === ' ' && e.target === $('#watchDialog')) { e.preventDefault(); setWatchPlaying(!state.watch.playing); }
    });

    // keyboard shortcuts
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') { if (!$('#searchOverlay').hidden) { closeSearch(); return; } }
      const tag = e.target?.tagName;
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(tag)) return;
      const anyDialog = $$('dialog').some((d) => d.open);
      if (!$('#searchOverlay').hidden) return;
      if (anyDialog) return;
      if (e.key === '/') { e.preventDefault(); openSearch(); }
    });
  }

  init();

  /* ---------- motion polish (additive; no existing behavior changed) ---------- */
  (() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!('IntersectionObserver' in window)) return;
    // stacked mobile layout: never leave below-the-fold cards at opacity 0
    // (they must be readable in full-page screenshots, print, and find-in-page)
    if (window.matchMedia('(max-width: 1100px)').matches) return;
    const SEL = '.hero-card, .detail-card, .player-card, .studio-card, .profiles-card, .anime-card, .downloads-card, .promo-card';
    // Only arm elements the visitor has not seen yet — cards already on screen stay
    // fully visible from the first paint (never caught mid-fade by a screenshot).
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
