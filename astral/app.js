(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const motionBehavior = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';

  const MOVIES = [
    { id: 'kong', title: 'Kong: Skull Island', date: '02', stars: 4, genre: 'Action, Adventure, Fantasy', duration: '103 min', rate: 'PG-13', poster: 'assets/img/kong.jpg', meta: '2017 · 2h 2m · Action, Adventure, Fantasy', desc: 'A team of scientists and soldiers travel to the uncharted Skull Island in the Pacific, where they encounter a giant ape and other terrifying creatures.' },
    { id: 'fury', title: 'Fury', date: '04', stars: 4, genre: 'War, Drama', duration: '134 min', rate: 'R', poster: 'assets/img/fury.jpg', meta: '2014 · 2h 14m · War, Drama', desc: 'In April 1945, as the Allies make their final push in the European Theatre, a battle-hardened army sergeant commands a Sherman tank and its five-man crew on a deadly mission behind enemy lines.' },
    { id: 'passenger', title: 'Passenger', date: '05', stars: 3, genre: 'Sci-Fi, Thriller', duration: '116 min', rate: 'PG-13', poster: 'assets/img/passenger.jpg', meta: '2016 · 1h 56m · Sci-Fi, Thriller', desc: 'A malfunction in a sleeping pod on a spacecraft traveling to a distant colony planet wakes one passenger twenty years early, setting off a chain of events with far-reaching consequences.' },
    { id: 'lady', title: 'Lady Labyrinth', date: '01', stars: 4, genre: 'Fantasy, Mystery', duration: '108 min', rate: 'PG-13', poster: 'assets/img/lady.jpg', meta: '2026 · 1h 48m · Fantasy, Mystery', desc: 'A young cartographer discovers a labyrinth beneath the city that rearranges itself every night — and remembers everyone who has ever entered.' },
    { id: 'dune', title: 'Dune', date: '02', stars: 5, genre: 'Sci-Fi, Adventure', duration: '155 min', rate: 'PG-13', poster: 'assets/img/dune.jpg', meta: '2021 · 2h 35m · Sci-Fi, Adventure', desc: 'A noble family becomes embroiled in a war for control over the galaxy’s most valuable asset while its heir becomes troubled by visions of a dark future.' },
    { id: 'arrival', title: 'Arrival', date: '06', stars: 5, genre: 'Sci-Fi, Drama', duration: '116 min', rate: 'PG-13', poster: 'assets/img/arrival.jpg', meta: '2016 · 1h 56m · Sci-Fi, Drama', desc: 'A linguist works with the military to communicate with alien lifeforms after twelve mysterious spacecraft appear around the world.' },
  ];
  const RAIL_ORDER = ['fury', 'passenger', 'lady', 'dune', 'kong', 'arrival'];
  const TIMES = ['15:20', '17:30', '18:40', '20:50', '23:15'];
  const SEAT_ROWS = ['A', 'B', 'C', 'D', 'E', 'F'];
  const SEATS_PER_ROW = 10;
  const OCCUPIED = new Set(['A2', 'A3', 'A10', 'B6', 'B7', 'C1', 'C8', 'D4', 'D5', 'E7', 'E8', 'E9', 'F3', 'F10']);
  const SEAT_PRICE = 12;
  const MAX_SEATS = 6;

  const state = {
    movieId: 'kong',
    time: null,
    lastBooking: null,
  };
  const booking = { movieId: 'kong', time: null, seats: new Set() };

  /* ---------- guarded persistence (demo bookings only; never throws) ---------- */
  const STORE_KEY = 'astral.demo.v1';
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
    clear() {
      try { window.localStorage.removeItem(STORE_KEY); } catch (e) { /* ignore */ }
    },
  };
  function saveBookings() {
    const b = state.lastBooking;
    if (!b) { store.clear(); return; }
    store.write({ movieId: b.movie.id, time: b.time, seats: b.seats, code: b.code });
  }
  {
    const saved = store.read();
    if (saved && MOVIES.some((m) => m.id === saved.movieId)) {
      state.lastBooking = {
        movie: MOVIES.find((m) => m.id === saved.movieId) || MOVIES[0],
        time: typeof saved.time === 'string' ? saved.time : null,
        seats: Array.isArray(saved.seats) ? saved.seats.filter((s) => typeof s === 'string') : [],
        code: typeof saved.code === 'string' ? saved.code : 'AST-0000',
      };
    }
  }

  const byId = (id) => MOVIES.find((m) => m.id === id) || MOVIES[0];
  const currentMovie = () => byId(state.movieId);

  /* ---------- toast ---------- */
  function toast(msg) {
    const box = $('#toasts');
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = msg;
    box.append(el);
    setTimeout(() => { el.classList.add('is-leaving'); setTimeout(() => el.remove(), 220); }, 2800);
    while (box.children.length > 3) box.firstElementChild.remove();
  }

  /* ---------- today block ---------- */
  function starMarkup(n) {
    let html = '';
    for (let i = 1; i <= 5; i++) html += `<span aria-hidden="true" class="${i <= n ? '' : 'off'}">★</span>`;
    return html;
  }

  function renderToday() {
    const m = currentMovie();
    $('#dayNum').textContent = m.date;
    $('#movieTitle').textContent = m.title;
    $('#stars').innerHTML = starMarkup(m.stars);
    $('#stars').setAttribute('aria-label', `${m.stars} out of 5 stars`);
    $('#genreText').textContent = m.genre;
    $('#durTag').textContent = m.duration;
    $('#rateTag').textContent = m.rate;
    renderTimes();
  }

  function renderTimes() {
    const box = $('#times');
    box.replaceChildren();
    TIMES.forEach((t) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = t;
      b.className = state.time === t ? 'is-active' : '';
      b.dataset.time = t;
      b.setAttribute('aria-pressed', String(state.time === t));
      b.addEventListener('click', () => {
        const refocus = document.activeElement === b;
        state.time = state.time === t ? null : t;
        renderTimes();
        if (refocus) $('#times button[data-time="' + t + '"]')?.focus();
        if (state.time) toast(`Session ${t} selected · ${currentMovie().title}`);
      });
      box.append(b);
    });
  }

  /* ---------- poster rail ---------- */
  function renderPosters() {
    const rail = $('#posterRail');
    rail.replaceChildren();
    RAIL_ORDER.forEach((id) => {
      const m = byId(id);
      const b = document.createElement('button');
      b.type = 'button';
      b.className = `poster${id === state.movieId ? ' is-active' : ''}`;
      b.dataset.movie = id;
      b.setAttribute('aria-label', `${m.title} — ${m.date} · ${m.meta}`);
      b.setAttribute('aria-pressed', String(id === state.movieId));
      const date = document.createElement('span');
      date.className = 'date'; date.textContent = m.date;
      const art = document.createElement('span');
      art.className = 'art';
      const img = document.createElement('img');
      img.src = m.poster; img.alt = ''; img.loading = 'lazy';
      const name = document.createElement('span');
      name.className = 'name'; name.textContent = m.title;
      art.append(img, name);
      b.append(date, art);
      b.addEventListener('click', () => {
        const refocus = document.activeElement === b;
        selectMovie(id);
        if (refocus) $('#posterRail .poster[data-movie="' + id + '"]')?.focus();
      });
      rail.append(b);
    });
    updateArrows();
  }

  function updateArrows() {
    const rail = $('#posterRail');
    $('#prevBtn').disabled = rail.scrollLeft <= 4;
    $('#nextBtn').disabled = rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 4;
  }

  function selectMovie(id, { silent = false } = {}) {
    if (state.movieId === id && !silent) { toast(`${byId(id).title} is already featured`); return; }
    state.movieId = id;
    state.time = null;
    renderToday();
    renderPosters();
    if (!silent) toast(`Now featuring ${byId(id).title}`);
  }

  /* ---------- details dialog ---------- */
  function openDetails(movie) {
    $('#detailsArt').style.backgroundImage = `url('${movie.poster}')`;
    $('#detailsDate').textContent = `Tomorrow · ${movie.date}`;
    $('#detailsTitle').textContent = movie.title;
    $('#detailsMeta').textContent = movie.meta;
    $('#detailsDesc').textContent = movie.desc;
    const dlg = $('#detailsDialog');
    if (typeof dlg.showModal === 'function') { if (!dlg.open) dlg.showModal(); } else dlg.setAttribute('open', '');
    $('#detailsBook').onclick = () => { dlg.close(); if (state.movieId !== movie.id) selectMovie(movie.id, { silent: true }); openBooking(movie, state.time); };
  }

  /* ---------- all movies ---------- */
  function renderMovieGrid() {
    const grid = $('#movieGrid');
    grid.replaceChildren();
    MOVIES.forEach((m) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'movie-tile';
      b.setAttribute('aria-label', `${m.title} — select movie`);
      const art = document.createElement('span'); art.className = 'mt-art';
      const img = document.createElement('img'); img.src = m.poster; img.alt = ''; img.loading = 'lazy';
      const date = document.createElement('span'); date.className = 'mt-date'; date.textContent = m.date;
      art.append(img, date);
      const name = document.createElement('strong'); name.textContent = m.title;
      const meta = document.createElement('small'); meta.textContent = `${m.duration} · ${m.rate}`;
      b.append(art, name, meta);
      b.addEventListener('click', () => {
        $('#moviesDialog').close();
        selectMovie(m.id, { silent: true });
        toast(`${m.title} selected — pick a session time to book`);
      });
      grid.append(b);
    });
  }

  /* ---------- search overlay ---------- */
  function renderSearchResults(q) {
    const list = $('#searchList');
    list.replaceChildren();
    const term = (q || '').trim().toLowerCase();
    const matches = MOVIES.filter((m) => !term || `${m.title} ${m.genre} ${m.meta}`.toLowerCase().includes(term));
    if (matches.length === 0) {
      const p = document.createElement('p');
      p.className = 'so-empty';
      p.textContent = `No movies match “${q}”. Try “Dune”, “sci-fi” or “04”.`;
      list.append(p);
      return;
    }
    matches.forEach((m) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'so-item';
      const img = document.createElement('img'); img.src = m.poster; img.alt = '';
      const txt = document.createElement('span');
      const strong = document.createElement('strong'); strong.textContent = m.title;
      const small = document.createElement('small'); small.textContent = `${m.meta}`;
      txt.append(strong, small); b.append(img, txt);
      b.addEventListener('click', () => {
        closeSearch();
        selectMovie(m.id, { silent: true });
        toast(`${m.title} selected — pick a session time to book`);
      });
      list.append(b);
    });
  }

  function openSearch() {
    const overlay = $('#searchOverlay');
    closeAllMenus();
    openMenuPanel(false);
    overlay.hidden = false;
    $('#searchInput').value = '';
    renderSearchResults('');
    $('#searchInput').focus();
  }
  function closeSearch({ restoreFocus = true } = {}) {
    const overlay = $('#searchOverlay');
    const wasOpen = !overlay.hidden;
    overlay.hidden = true;
    if (wasOpen && restoreFocus) $('#searchBtn').focus();
  }
  function searchFocusables() {
    return $$('button, input, [href], [tabindex]:not([tabindex="-1"])', $('#searchOverlay'))
      .filter((el) => !el.disabled && el.offsetParent !== null);
  }
  function trapSearchFocus(e) {
    const overlay = $('#searchOverlay');
    if (overlay.hidden || e.key !== 'Tab') return;
    const items = searchFocusables();
    if (!items.length) { e.preventDefault(); return; }
    const first = items[0];
    const last = items[items.length - 1];
    const active = document.activeElement;
    if (!overlay.contains(active)) { e.preventDefault(); first.focus(); return; }
    if (e.shiftKey && active === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && active === last) { e.preventDefault(); first.focus(); }
  }

  /* ---------- booking ---------- */
  function renderBookingTimes() {
    const box = $('#bookingTimes');
    box.replaceChildren();
    TIMES.forEach((t) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = t;
      b.className = booking.time === t ? 'is-active' : '';
      b.dataset.time = t;
      b.setAttribute('aria-pressed', String(booking.time === t));
      b.addEventListener('click', () => {
        const refocus = document.activeElement === b;
        booking.time = t;
        if (booking.movieId === state.movieId) state.time = t;
        syncBookingHeader();
        renderBookingTimes();
        syncMainTimes();
        if (refocus) $('#bookingTimes button[data-time="' + t + '"]')?.focus();
      });
      box.append(b);
    });
  }

  function syncMainTimes() {
    // keep the main schedule pills in sync without re-rendering posters
    renderTimes();
  }

  function syncBookingHeader() {
    const m = byId(booking.movieId);
    $('#bookingPoster').src = m.poster;
    $('#bookingPoster').alt = m.title;
    $('#bookingMovie').textContent = m.title;
    $('#bookingWhen').textContent = `${m.date} · ${booking.time || 'Choose a showtime'} · ${m.duration}`;
    const selected = [...booking.seats];
    const total = selected.length * SEAT_PRICE;
    $('#seatSummary').textContent = selected.length ? `${selected.length} seat${selected.length === 1 ? '' : 's'} · ${formatSeats(selected)}` : 'No seats selected';
    $('#totalPrice').textContent = `$${total}`;
  }

  function formatSeats(seats) {
    const byRow = {};
    seats.forEach((s) => {
      const row = s[0]; const num = s.slice(1);
      (byRow[row] = byRow[row] || []).push(num);
    });
    return Object.keys(byRow).sort().map((r) => `Row ${r}: ${byRow[r].join(', ')}`).join(' · ');
  }

  function renderSeatMap() {
    const map = $('#seatMap');
    map.replaceChildren();
    map.classList.add('seat-rows');
    SEAT_ROWS.forEach((row) => {
      const rowEl = document.createElement('div');
      rowEl.className = 'seat-row';
      const lbl1 = document.createElement('span'); lbl1.className = 'seat-row-lbl'; lbl1.textContent = row;
      const grid = document.createElement('div'); grid.className = 'seat-grid';
      for (let n = 1; n <= SEATS_PER_ROW; n++) {
        const code = `${row}${n}`;
        const seat = document.createElement('button');
        seat.type = 'button';
        seat.className = 'seat';
        seat.dataset.code = code;
        seat.textContent = String(n);
        seat.setAttribute('aria-label', `Seat ${row}${n}${OCCUPIED.has(code) ? ' — taken' : ''}`);
        seat.setAttribute('aria-pressed', String(booking.seats.has(code)));
        if (OCCUPIED.has(code)) { seat.disabled = true; seat.title = 'Taken'; }
        else {
          if (booking.seats.has(code)) seat.classList.add('is-selected');
          seat.addEventListener('click', () => {
            const refocus = document.activeElement === seat;
            if (booking.seats.has(code)) booking.seats.delete(code);
            else if (booking.seats.size >= MAX_SEATS) { toast(`Up to ${MAX_SEATS} seats per booking`); return; }
            else booking.seats.add(code);
            renderSeatMap();
            syncBookingHeader();
            if (refocus) $('#seatMap .seat[data-code="' + code + '"]')?.focus();
          });
        }
        grid.append(seat);
      }
      const lbl2 = document.createElement('span'); lbl2.className = 'seat-row-lbl'; lbl2.textContent = row;
      rowEl.append(lbl1, grid, lbl2);
      map.append(rowEl);
    });
  }

  function openBooking(movie, presetTime = null) {
    booking.movieId = movie.id;
    booking.time = presetTime;
    booking.seats.clear();
    renderBookingTimes();
    renderSeatMap();
    syncBookingHeader();
    $('#bookingForm').hidden = false;
    $('#bookingSuccess').hidden = true;
    const dlg = $('#bookingDialog');
    if (typeof dlg.showModal === 'function') { if (!dlg.open) dlg.showModal(); } else dlg.setAttribute('open', '');
  }

  function confirmBooking() {
    if (!booking.time) { toast('Pick a showtime first'); const t = $('#bookingTimes button'); t?.focus(); return; }
    if (booking.seats.size === 0) { toast('Select at least one seat'); $('#seatMap .seat:not(:disabled)')?.focus(); return; }
    const m = byId(booking.movieId);
    const seats = [...booking.seats];
    const code = `AST-${Math.random().toString(36).slice(2, 5).toUpperCase()}${Math.floor(10 + Math.random() * 89)}`;
    state.lastBooking = { movie: m, time: booking.time, seats, code };
    if (booking.movieId === state.movieId) { state.time = booking.time; renderTimes(); }
    $('#successLine').textContent = `${m.title} · ${seats.length} seat${seats.length === 1 ? '' : 's'} · Total $${seats.length * SEAT_PRICE}`;
    $('#ticketMovie').textContent = m.title;
    $('#ticketWhen').textContent = `${m.date} · ${booking.time} · IMAX Hall`;
    $('#ticketSeats').textContent = formatSeats(seats);
    $('#ticketCode').textContent = code;
    $('#bookingForm').hidden = true;
    $('#bookingSuccess').hidden = false;
    saveBookings();
    toast('Demo booking confirmed — no payment was taken');
  }

  /* ---------- info panels (bookings / loyalty / sessions / offers / about / sign out) ---------- */
  function mk(tag, cls, text) {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    if (tag === 'button') n.type = 'button';
    return n;
  }

  function panelRow({ time, title, sub, side, onClick }) {
    const r = mk(onClick ? 'button' : 'div', 'panel-row');
    if (time) r.append(mk('span', 'p-time', time));
    const main = mk('div', 'p-main');
    main.append(mk('strong', null, title));
    if (sub) main.append(mk('small', null, sub));
    r.append(main);
    if (side) r.append(mk('span', 'p-side', side));
    if (onClick) r.addEventListener('click', onClick);
    return r;
  }

  function openInfo(kicker, title, build) {
    $('#infoKicker').textContent = kicker;
    $('#infoTitle').textContent = title;
    const body = $('#infoBody');
    body.replaceChildren();
    build(body, () => $('#infoDialog').close());
    const dlg = $('#infoDialog');
    if (typeof dlg.showModal === 'function') { if (!dlg.open) dlg.showModal(); } else dlg.setAttribute('open', '');
  }

  function openBookings() {
    openInfo('Astral · Account', 'My bookings', (body, close) => {
      if (state.lastBooking) {
        const b = state.lastBooking;
        body.append(mk('p', 'panel-note', 'Your upcoming session — show this code at the door:'));
        const t = mk('div', 'ticket');
        const main = mk('div', 'ticket-main');
        main.append(mk('span', 't-label', 'ASTRAL · IMAX'));
        main.append(mk('strong', null, b.movie.title));
        main.append(mk('span', null, `${b.movie.date} · ${b.time} · IMAX Hall`));
        main.append(mk('span', null, formatSeats(b.seats)));
        const code = mk('div', 'ticket-code');
        code.append(mk('span', 't-label', 'BOOKING CODE'));
        code.append(mk('strong', null, b.code));
        t.append(main, code);
        body.append(t);
      } else {
        body.append(mk('p', 'panel-note', 'No upcoming bookings yet. Pick a session and your ticket will appear here.'));
      }
      const actions = mk('div', 'details-actions');
      const book = mk('button', 'book-btn', state.lastBooking ? 'Book another' : 'Book a session');
      book.addEventListener('click', () => { close(); openBooking(currentMovie(), state.time); });
      const done = mk('button', 'more-btn', 'Close');
      done.addEventListener('click', close);
      actions.append(book, done);
      body.append(actions);
    });
  }

  function openLoyalty() {
    openInfo('Astral · Loyalty', 'Astral loyalty', (body) => {
      const pts = 240;
      const goal = 300;
      body.append(mk('p', 'panel-note', `You have ${pts} points — ${goal - pts} more until a free ticket.`));
      const track = mk('div', 'loyalty-track');
      const fill = mk('span');
      fill.style.width = `${Math.min(100, Math.round((pts / goal) * 100))}%`;
      track.append(fill);
      body.append(track);
      const list = mk('div', 'panel-list');
      list.append(panelRow({ title: 'Free ticket', sub: 'Any session, any hall', side: `${goal - pts} pts to go` }));
      list.append(panelRow({ title: 'Large popcorn + drink', sub: 'Redeem at the bar', side: '150 pts' }));
      list.append(panelRow({ title: 'Early access screening', sub: 'Sneak previews before release', side: '500 pts' }));
      body.append(list);
    });
  }

  function openSessions() {
    openInfo('Astral · Today', 'Sessions', (body, close) => {
      const m = currentMovie();
      body.append(mk('p', 'panel-note', `Today’s schedule for ${m.title} (${m.duration}). Tap a session to select it.`));
      const seatsLeft = [0, 14, 22, 9, 31];
      const list = mk('div', 'panel-list');
      TIMES.forEach((t, i) => {
        const left = seatsLeft[i];
        list.append(panelRow({
          time: t,
          title: left === 0 ? 'Sold out' : `${left} seats left`,
          sub: 'IMAX Hall · Dolby Atmos',
          side: left === 0 ? 'Full' : (state.time === t ? 'Selected' : 'Select'),
          onClick: left === 0 ? null : () => {
            state.time = t;
            renderTimes();
            toast(`Session ${t} selected · ${m.title}`);
            close();
          },
        }));
      });
      body.append(list);
      const actions = mk('div', 'details-actions');
      const book = mk('button', 'book-btn', 'Book a session');
      book.addEventListener('click', () => { close(); openBooking(m, state.time); });
      const done = mk('button', 'more-btn', 'Close');
      done.addEventListener('click', close);
      actions.append(book, done);
      body.append(actions);
    });
  }

  function openOffers() {
    openInfo('Astral · Offers', 'Offers', (body) => {
      body.append(mk('p', 'panel-note', 'Deals running this week at Astral Cinema.'));
      const list = mk('div', 'panel-list');
      list.append(panelRow({ title: 'Student Tuesdays', sub: '−30% on all sessions with a valid student ID', side: 'Every Tue' }));
      list.append(panelRow({ title: 'Family night', sub: '4 tickets + popcorn for $40 — Fridays from 16:00', side: 'Fridays' }));
      list.append(panelRow({ title: 'Loyalty reward', sub: '300 points = one free ticket of any kind', side: '240 pts' }));
      list.append(panelRow({ title: 'Late late show', sub: 'Sessions after 23:00 — 2-for-1 on drinks', side: '23:15' }));
      body.append(list);
    });
  }

  function openAbout() {
    openInfo('Astral · About', 'About Astral', (body) => {
      body.append(mk('p', 'panel-note', 'Astral Cinema is an arthouse cinema in the heart of Zhytomyr — IMAX laser projection, Dolby Atmos sound and a bar worth staying for.'));
      const grid = mk('div', 'info-grid');
      [['Address', '12 Soborna St, Zhytomyr'], ['Open', '09:00 – 01:00 daily'], ['Halls', 'IMAX · Dolby Atmos'], ['Phone', '+380 412 45-67-89']].forEach(([k, v]) => {
        const d = mk('div');
        d.append(mk('small', null, k), mk('strong', null, v));
        grid.append(d);
      });
      body.append(grid);
    });
  }

  function openSignOut() {
    openInfo('Astral · Account', 'Sign out of Astral?', (body, close) => {
      body.append(mk('p', 'panel-note', 'You will need to sign in again to book sessions and collect loyalty points. Your bookings stay safe.'));
      const actions = mk('div', 'details-actions');
      const stay = mk('button', 'more-btn', 'Stay signed in');
      stay.addEventListener('click', close);
      const out = mk('button', 'book-btn', 'Sign out (demo)');
      out.addEventListener('click', () => { close(); toast('Signed out (demo) — see you soon, Ivan!'); });
      actions.append(stay, out);
      body.append(actions);
    });
  }

  /* ---------- menus ---------- */
  function closeAllMenus(except = null) {
    const menus = [
      ['#locMenu', '#locBtn'], ['#accountMenu', '#accountBtn'],
    ];
    menus.forEach(([menu, btn]) => {
      if (menu === except) return;
      $(menu).hidden = true;
      $(btn).setAttribute('aria-expanded', 'false');
    });
  }

  function toggleMenu(menuSel, btnSel) {
    const menu = $(menuSel); const btn = $(btnSel);
    const wasOpen = !menu.hidden;
    closeAllMenus();
    menu.hidden = wasOpen;
    btn.setAttribute('aria-expanded', String(!wasOpen));
    if (!wasOpen && menuSel === '#accountMenu') {
      const a = btn.getBoundingClientRect();
      menu.style.top = `${a.bottom + 8}px`;
      menu.style.right = `${Math.max(12, window.innerWidth - a.right)}px`;
      menu.style.left = 'auto';
    }
    if (!wasOpen && menuSel === '#locMenu') {
      const a = btn.getBoundingClientRect();
      menu.style.top = `${a.bottom + 8}px`;
      menu.style.left = `${Math.max(12, Math.min(window.innerWidth - 230, a.left))}px`;
    }
    if (!wasOpen) {
      const first = menu.querySelector('[role="menuitem"]');
      if (first) first.focus();
    }
  }

  function openMenuPanel(open, { restoreFocus = false } = {}) {
    const p = $('#menuPanel');
    p.classList.toggle('is-open', open);
    p.setAttribute('aria-hidden', String(!open));
    p.inert = !open;
    $('#menuBtn').setAttribute('aria-expanded', String(open));
    if (open) closeAllMenus();
    else if (restoreFocus || p.contains(document.activeElement)) $('#menuBtn').focus();
  }

  /* ---------- init ---------- */
  function init() {
    renderToday();
    renderPosters();
    renderMovieGrid();

    // header
    $('#logoLink').addEventListener('click', (e) => {
      e.preventDefault();
      closeAllMenus();
      openMenuPanel(false);
      closeSearch({ restoreFocus: false });
      window.scrollTo({ top: 0, behavior: motionBehavior() });
      toast('Astral — now showing');
    });
    $('#allMoviesBtn').addEventListener('click', () => {
      const dlg = $('#moviesDialog');
      if (typeof dlg.showModal === 'function') { if (!dlg.open) dlg.showModal(); } else dlg.setAttribute('open', '');
    });
    $('#locBtn').addEventListener('click', (e) => { e.stopPropagation(); toggleMenu('#locMenu', '#locBtn'); });
    $('#accountBtn').addEventListener('click', (e) => { e.stopPropagation(); toggleMenu('#accountMenu', '#accountBtn'); });
    $$('#locMenu button, .mp-cities button').forEach((b) => b.addEventListener('click', () => {
      $('#locText').textContent = b.dataset.city;
      $$('#locMenu button, .mp-cities button').forEach((x) => x.classList.toggle('is-current', x.dataset.city === b.dataset.city));
      closeAllMenus();
      openMenuPanel(false);
      toast(`Cinema set to ${b.dataset.city}`);
    }));
    $$('#accountMenu button').forEach((b) => b.addEventListener('click', () => {
      const act = b.dataset.accountAct;
      closeAllMenus();
      if (act === 'bookings') openBookings();
      else if (act === 'loyalty') openLoyalty();
      else openSignOut();
    }));
    $('#searchBtn').addEventListener('click', () => { closeAllMenus(); openSearch(); });
    $('#menuBtn').addEventListener('click', (e) => { e.stopPropagation(); openMenuPanel(!$('#menuPanel').classList.contains('is-open')); });
    $('#menuClose').addEventListener('click', () => openMenuPanel(false));
    $$('.mp-nav button').forEach((b) => b.addEventListener('click', () => {
      const section = b.dataset.section;
      openMenuPanel(false);
      if (section === 'Home') { window.scrollTo({ top: 0, behavior: motionBehavior() }); toast('Astral — now showing'); }
      else if (section === 'Sessions') openSessions();
      else if (section === 'Tomorrow') { document.querySelector('.tomorrow')?.scrollIntoView({ behavior: motionBehavior(), block: 'center' }); toast('Tomorrow’s line-up — pick a poster'); }
      else if (section === 'Offers') openOffers();
      else openAbout();
    }));

    // hero actions
    $('#bookBtn').addEventListener('click', () => openBooking(currentMovie(), state.time));
    $('#moreBtn').addEventListener('click', () => openDetails(currentMovie()));

    // poster rail
    $('#prevBtn').addEventListener('click', () => $('#posterRail').scrollBy({ left: -190, behavior: motionBehavior() }));
    $('#nextBtn').addEventListener('click', () => $('#posterRail').scrollBy({ left: 190, behavior: motionBehavior() }));
    $('#posterRail').addEventListener('scroll', updateArrows, { passive: true });
    window.addEventListener('resize', updateArrows);

    // search overlay
    $('#searchClose').addEventListener('click', () => closeSearch());
    $('#searchInput').addEventListener('input', (e) => renderSearchResults(e.target.value));
    $('#searchOverlay').addEventListener('click', (e) => { if (e.target === $('#searchOverlay')) closeSearch(); });

    // dialogs: shared close buttons + backdrop
    $$('dialog').forEach((dlg) => {
      dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
    });
    $$('[data-close]').forEach((b) => b.addEventListener('click', () => $('#' + b.dataset.close).close()));
    $('#detailsCloseBtn').addEventListener('click', () => $('#detailsDialog').close());

    // booking
    $('#confirmBtn').addEventListener('click', confirmBooking);
    $('#successDone').addEventListener('click', () => $('#bookingDialog').close());
    $('#successAgain').addEventListener('click', () => {
      booking.seats.clear();
      booking.time = null;
      renderBookingTimes();
      renderSeatMap();
      syncBookingHeader();
      $('#bookingForm').hidden = false;
      $('#bookingSuccess').hidden = true;
    });
    $('#bookingDialog').addEventListener('close', () => {
      $('#bookingForm').hidden = false;
      $('#bookingSuccess').hidden = true;
    });

    // aria menus: arrow / Home / End navigation, Escape restores trigger
    [['#locMenu', '#locBtn'], ['#accountMenu', '#accountBtn']].forEach(([menuSel, btnSel]) => {
      const menu = $(menuSel); const btn = $(btnSel);
      menu.addEventListener('keydown', (e) => {
        const items = $$('button:not(:disabled)', menu);
        const i = items.indexOf(document.activeElement);
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
          e.preventDefault();
          if (!items.length) return;
          const next = e.key === 'ArrowDown'
            ? (i + 1 + items.length) % items.length
            : (i - 1 + items.length) % items.length;
          items[next].focus();
        } else if (e.key === 'Home') { e.preventDefault(); items[0]?.focus(); }
        else if (e.key === 'End') { e.preventDefault(); items[items.length - 1]?.focus(); }
        else if (e.key === 'Tab') { closeAllMenus(); }
      });
      btn.addEventListener('keydown', (e) => {
        if (menu.hidden && e.key === 'ArrowDown') {
          e.preventDefault();
          toggleMenu(menuSel, btnSel);
        } else if (!menu.hidden && e.key === 'ArrowDown') {
          e.preventDefault();
          menu.querySelector('[role="menuitem"]')?.focus();
        }
      });
    });

    // global clicks / keys
    document.addEventListener('click', (e) => {
      if (!e.target.closest('.mini-menu') && !e.target.closest('#locBtn') && !e.target.closest('#accountBtn')) closeAllMenus();
      if (!e.target.closest('#menuPanel') && !e.target.closest('#menuBtn')) openMenuPanel(false);
    });
    document.addEventListener('keydown', (e) => {
      trapSearchFocus(e);
      if (e.key === 'Escape') {
        if (!$('#searchOverlay').hidden) { e.preventDefault(); closeSearch(); return; }
        if (!$('#locMenu').hidden) { closeAllMenus(); $('#locBtn').focus(); return; }
        if (!$('#accountMenu').hidden) { closeAllMenus(); $('#accountBtn').focus(); return; }
        if ($('#menuPanel').classList.contains('is-open')) { openMenuPanel(false, { restoreFocus: true }); return; }
        closeAllMenus();
        openMenuPanel(false);
      }
    });
  }

  init();
})();

/* ---------- motion: entrance reveals ---------- */
(() => {
  'use strict';
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (!('IntersectionObserver' in window)) return;

  const targets = [
    ...document.querySelectorAll('.top, .today, .tomorrow'),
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
