/* AniStream — anime streaming app · live interactive app
   One logical 390×844 phone canvas, rendered into a single live app stage
   (side panel presets on desktop, full screen on mobile). */
(() => {
  'use strict';

  const IMG = (n) => `assets/img/${n}`;

  /* ---------------- icons ---------------- */
  const I = {
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.2-3.2"/></svg>',
    filter: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/></svg>',
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M11 18l-6-6 6-6"/></svg>',
    bell: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8a6 6 0 1 0-12 0c0 7-3 8-3 8h18s-3-1-3-8"/><path d="M13.7 20a2 2 0 0 1-3.4 0"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15l13-7.5-13-7.5Z"/></svg>',
    playO: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M7 4.5v15l13-7.5-13-7.5Z"/></svg>',
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7"/></svg>',
    download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11M7 11l5 5 5-5M5 20h14"/></svg>',
    bookmark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M6 4h12v17l-6-4.2L6 21V4Z"/></svg>',
    bookmarkF: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 4h12v17l-6-4.2L6 21V4Z"/></svg>',
    share: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="2.6"/><circle cx="6" cy="12" r="2.6"/><circle cx="18" cy="19" r="2.6"/><path d="m8.4 13.2 7.2 4.6M15.6 6.2 8.4 10.8"/></svg>',
    star: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="m12 2.6 2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.5l-5.9 3.1 1.2-6.5L2.5 9.5l6.6-.9 2.9-6Z"/></svg>',
    starO: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="m12 3.4 2.7 5.5 6.1.9-4.4 4.3 1 6-5.4-2.8-5.4 2.8 1-6L3.2 9.8l6.1-.9L12 3.4Z"/></svg>',
    chevR: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m9 6 6 6-6 6"/></svg>',
    chevD: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    gear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3.2"/><path d="M19 12a7 7 0 0 0-.1-1.2l2-1.5-2-3.4-2.3.9a7 7 0 0 0-2.1-1.2L14.1 3h-4.2l-.4 2.6a7 7 0 0 0-2.1 1.2l-2.3-.9-2 3.4 2 1.5a7 7 0 0 0 0 2.4l-2 1.5 2 3.4 2.3-.9a7 7 0 0 0 2.1 1.2l.4 2.6h4.2l.4-2.6a7 7 0 0 0 2.1-1.2l2.3.9 2-3.4-2-1.5c.07-.4.1-.8.1-1.2Z"/></svg>',
    grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="3.5" y="3.5" width="7" height="7" rx="2"/><rect x="13.5" y="3.5" width="7" height="7" rx="2"/><rect x="3.5" y="13.5" width="7" height="7" rx="2"/><rect x="13.5" y="13.5" width="7" height="7" rx="2"/></svg>',
    cal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>',
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-4.5v-6h-5v6H5a1 1 0 0 1-1-1v-9.5Z"/></svg>',
    homeF: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3 3 11h2v9a1 1 0 0 0 1 1h4.5v-6.5h3V21H18a1 1 0 0 0 1-1v-9h2L12 3Z"/></svg>',
    compass: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.5"/><path d="m15.5 8.5-2 5-5 2 2-5 5-2Z"/></svg>',
    compassF: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.5A9.5 9.5 0 1 0 21.5 12 9.5 9.5 0 0 0 12 2.5Zm4.3 5.7-2.2 5.6-5.6 2.2 2.2-5.6 5.6-2.2Z"/></svg>',
    calendarF: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 2a1 1 0 0 1 1 1v1h6V3a1 1 0 1 1 2 0v1h1.5A2.5 2.5 0 0 1 21 6.5v12A2.5 2.5 0 0 1 18.5 21h-13A2.5 2.5 0 0 1 3 18.5v-12A2.5 2.5 0 0 1 5.5 4H7V3a1 1 0 0 1 1-1Zm-3 8v8.5c0 .3.2.5.5.5h13c.3 0 .5-.2.5-.5V10H5Zm3 2.5h2.5V15H8v-2.5Zm4 0h2.5V15H12v-2.5Zm4 0h1v2.5h-1v-2.5Z"/></svg>',
    list: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6h10M4 12h10M4 18h6"/><path d="M17 4v12l4-2.4"/><circle cx="15.5" cy="17" r="2.3"/></svg>',
    user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4.5 20.5c1.4-4 4-6 7.5-6s6.1 2 7.5 6"/></svg>',
    send: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3.4 20.4 21.6 12 3.4 3.6l2.9 6.9 8.9 1.5-8.9 1.5-2.9 6.9Z"/></svg>',
    heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 20.5S4 15.6 4 9.6a4.3 4.3 0 0 1 8-2.2 4.3 4.3 0 0 1 8 2.2c0 6-8 10.9-8 10.9Z"/></svg>',
    heartF: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 20.5S4 15.6 4 9.6a4.3 4.3 0 0 1 8-2.2 4.3 4.3 0 0 1 8 2.2c0 6-8 10.9-8 10.9Z"/></svg>',
    reply: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 14 4 9l5-5"/><path d="M4 9h9a7 7 0 0 1 7 7v4"/></svg>',
    smile: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="8.6"/><path d="M8.5 14.2a4.4 4.4 0 0 0 7 0"/><path d="M9 9.6h.01M15 9.6h.01" stroke-width="2.8"/></svg>',
    more: '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="5" cy="12" r="1.7"/><circle cx="12" cy="12" r="1.7"/><circle cx="19" cy="12" r="1.7"/></svg>',
    globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="12" cy="12" r="8.6"/><path d="M3.5 12h17M12 3.4c2.6 2.4 4 5.4 4 8.6s-1.4 6.2-4 8.6c-2.6-2.4-4-5.4-4-8.6s1.4-6.2 4-8.6Z"/></svg>',
    mic: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3M9 21h6"/></svg>',
    shift: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4 4.5 12H9v7h6v-7h4.5L12 4Z"/></svg>',
    del: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5h11v14H9l-6-7 6-7Z"/><path d="m12.5 9.5 5 5M17.5 9.5l-5 5"/></svg>',
    dot: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14"/><circle cx="12" cy="12" r="1" fill="currentColor"/></svg>',
    trend: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 17 6-6 4 4 8-8"/><path d="M15 7h6v6"/></svg>',
    bolt: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M13 2.5 4.8 13.6H11L10 21.5l8.2-11.1H12l1-7.9Z"/></svg>',
    trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 7h15M9.5 7V4.6h5V7M6.8 7l.8 12.4h8.8L17.2 7M10 11v5M14 11v5"/></svg>',
    logo: '<svg viewBox="0 0 24 24" fill="none"><path d="M12 3 3.5 20h5l1.6-3.6h3.8L15.5 20h5L12 3Z" fill="#2fe06a"/><path d="M9.6 12.6h4.8L12 8.2l-2.4 4.4Z" fill="#0f1017"/></svg>',
  };

  /* ---------------- catalog ---------------- */
  const SHOWS = [
    { id: 'demon', title: 'Demon Slayer: Kimetsu no Yaiba', short: 'Demon Slayer: Kimetsu...', poster: 'demon.jpg', hero: 'hero-demon.jpg', banner: 'demon-banner.jpg', score: 9.8, year: 2022, age: '16+', eps: 12, epNow: 11, kind: 'TV', genres: 'Action · Adventure · Fantasy', season: 'Season 2', synopsis: 'After a family tragedy, Tanjiro Kamado joins the Demon Slayer Corps to avenge his family and cure his sister Nezuko. In the Entertainment District, the duo face Upper Rank demons Gyutaro and Daki in a battle that pushes them far past their limits.' },
    { id: 'aot', title: 'Attack on Titan Final Season Part 2', short: 'Attack on Titan: Final...', poster: 'aot-final.jpg', hero: null, banner: 'aot-final-banner.jpg', score: 9.2, year: 2022, age: '18+', eps: 12, epNow: 12, kind: 'TV', genres: 'Action · Drama · Fantasy', season: 'Part 2', synopsis: 'The war for Paradis escalates as Eren and the Survey Corps clash over the future of Eldia. Every choice carries the weight of freedom, and old allies find themselves on opposite sides of a conflict none of them asked for.' },
    { id: 'demoneda', title: 'Demon Slayer: Entertainment District Arc', short: 'Demon Slayer: Entertainm...', poster: 'demon-eda.jpg', hero: null, banner: 'demon-eda-banner.jpg', score: 9.4, year: 2022, age: '16+', eps: 11, epNow: 11, kind: 'TV', genres: 'Action · Fantasy · Shounen', season: 'Season 2', synopsis: 'Tanjiro, Zenitsu and Inosuke travel with Sound Hashira Tengen Uzui into the Entertainment District to hunt down a demon hiding among the district’s most glamorous houses.' },
    { id: 'spy', title: 'Spy x Family', short: 'Spy x Family', poster: 'spy.jpg', hero: null, banner: 'spy-banner.jpg', score: 9.0, year: 2022, age: '13+', eps: 12, epNow: 12, kind: 'TV', genres: 'Action · Comedy · Slice of Life', season: 'Season 1', synopsis: 'A master spy must build a fake family to infiltrate an elite school. What he does not know is that his new wife is an assassin and his adopted daughter can read minds.' },
    { id: 'kings', title: 'The King’s Avatar Season 2', short: 'The King’s Avatar S2', poster: 'kingsavatar.jpg', hero: null, banner: 'vinland-banner.jpg', score: 8.6, year: 2020, age: '13+', eps: 12, epNow: 8, kind: 'TV', genres: 'Action · eSports · Adventure', season: 'Season 2', synopsis: 'Ye Xiu returns to the Glory arena with a ragtag team of newcomers. Together they rebuild an abandoned guild and challenge the league’s giants one match at a time.' },
    { id: 'jjk', title: 'Jujutsu Kaisen Season 2', short: 'Jujutsu Kaisen Season 2', poster: 'jjk.jpg', hero: null, banner: 'jjk-banner.jpg', score: 9.3, year: 2023, age: '17+', eps: 23, epNow: 18, kind: 'TV', genres: 'Action · Fantasy · Supernatural', season: 'Season 2', synopsis: 'The past and present of jujutsu sorcery collide. Gojo faces his past in the Hidden Inventory arc before present-day Tokyo falls under the Shibuya Incident, a night that changes everything.' },
    { id: 'dbs', title: 'Dragon Ball Super: Super Hero', short: 'Dragon Ball Super: Super Hero', poster: 'dbs.jpg', hero: null, banner: 'dbs-banner.jpg', score: 8.8, year: 2022, age: '13+', eps: 1, epNow: 1, kind: 'Movie', genres: 'Action · Adventure · Comedy', season: 'Movie', synopsis: 'The Red Ribbon Army returns with a new generation of androids. Gohan and Piccolo step into the spotlight to defend Earth, rediscovering the strength that was always inside them.' },
    { id: 'shield', title: 'The Rising of The Shield Hero', short: 'The Rising of The Shield...', poster: 'shield.jpg', hero: null, banner: 'shield-banner.jpg', score: 8.5, year: 2022, age: '16+', eps: 25, epNow: 25, kind: 'TV', genres: 'Action · Fantasy · Isekai', season: 'Season 2', synopsis: 'Summoned to a parallel world, Naofumi is branded a criminal and left with nothing but his shield. He rises through grit and loyalty, proving that a shield can protect more than it defends.' },
    { id: 'mob', title: 'Mob Psycho 100 III', short: 'Mob Psycho 100 III', poster: 'mob.jpg', hero: null, banner: 'mob-banner.jpg', score: 8.9, year: 2022, age: '13+', eps: 12, epNow: 9, kind: 'TV', genres: 'Action · Comedy · Supernatural', season: 'Season 3', synopsis: 'Mob faces his final year of middle school and an enemy who looks exactly like him. To protect everyone he loves, he must accept every part of who he is.' },
    { id: 'datelive', title: 'Date a Live Season IV', short: 'Date a Live Season IV', poster: 'datelive.jpg', hero: null, banner: 'datelive-banner.jpg', score: 8.1, year: 2022, age: '16+', eps: 12, epNow: 12, kind: 'TV', genres: 'Action · Romance · Fantasy', season: 'Season 4', synopsis: 'Shido must keep the peace with spirits who could level a city. His only weapon? A date. With new spirits appearing in town, his schedule is about to get far more complicated.' },
    { id: 'onepiece', title: 'One Piece', short: 'One Piece', poster: 'onepiece.jpg', hero: null, banner: 'onepiece-banner.jpg', score: 9.2, year: 2023, age: '13+', eps: 1093, epNow: 1093, kind: 'TV', genres: 'Action · Adventure · Comedy', season: 'Egghead Arc', synopsis: 'Monkey D. Luffy sails in search of the legendary One Piece treasure, gathering a crew of dreamers who become family. The Grand Line holds wonders, dangers and the secrets of the void century.' },
    { id: 'onepieceRed', title: 'One Piece Film: Red', short: 'One Piece Film: Red', poster: 'onepiece-red.jpg', hero: 'hero-onepiece.jpg', banner: 'onepiece-red-banner.jpg', score: 9.5, year: 2022, age: '13+', eps: 1, epNow: 1, kind: 'Movie', genres: 'Action · Adventure · Music', season: 'Movie', synopsis: 'Uta, the world’s most beloved diva, reveals she is Shanks’ daughter. Her voice promises a new era, but it carries a power that could shatter the world. The Straw Hats and allies from across the seas unite to stop her song.' },
    { id: 'frieren', title: 'Frieren: Beyond Journey’s End', short: 'Frieren: Beyond Journey’s End', poster: 'frieren.jpg', hero: null, banner: 'frieren-banner.jpg', score: 9.6, year: 2023, age: '13+', eps: 28, epNow: 16, kind: 'TV', genres: 'Adventure · Drama · Fantasy', season: 'Season 1', synopsis: 'After the hero’s party defeats the Demon King, an elf mage sets out to understand the short lives of the friends she lost — and the humans she meets along the way.' },
    { id: 'solo', title: 'Solo Leveling', short: 'Solo Leveling', poster: 'solo.jpg', hero: null, banner: 'solo-banner.jpg', score: 8.9, year: 2024, age: '16+', eps: 12, epNow: 10, kind: 'TV', genres: 'Action · Fantasy · Adventure', season: 'Season 1', synopsis: 'Jinwoo is the weakest hunter alive — until a deadly dungeon awakens a power that lets him grow without limit. Every level pushes him closer to the truth behind the gates.' },
    { id: 'chainsaw', title: 'Chainsaw Man', short: 'Chainsaw Man', poster: 'chainsaw.jpg', hero: null, banner: 'chainsaw-banner.jpg', score: 9.0, year: 2022, age: '17+', eps: 12, epNow: 12, kind: 'TV', genres: 'Action · Horror · Supernatural', season: 'Season 1', synopsis: 'Denji is a broke devil hunter fused with his chainsaw devil companion Pochita. Recruited by Public Safety, he fights devils for the most ordinary dream: a normal life.' },
    { id: 'bleach', title: 'Bleach: Thousand-Year Blood War', short: 'Bleach: Blood War', poster: 'bleach.jpg', hero: null, banner: 'bleach-banner.jpg', score: 9.1, year: 2022, age: '16+', eps: 13, epNow: 13, kind: 'TV', genres: 'Action · Fantasy · Adventure', season: 'Part 1', synopsis: 'The Quincy Empire declares war on Soul Society. Ichigo Kurosaki must awaken a power greater than anything he has known to protect both worlds from annihilation.' },
    { id: 'bluelock', title: 'Blue Lock', short: 'Blue Lock', poster: 'bluelock.jpg', hero: null, banner: 'bluelock-banner.jpg', score: 8.4, year: 2023, age: '13+', eps: 24, epNow: 24, kind: 'TV', genres: 'Sports · Drama · School', season: 'Season 1', synopsis: 'Three hundred striker prospects enter a ruthless training programme to become Japan’s best. Only the most selfish, sharpest scorer will survive Blue Lock.' },
    { id: 'oshinoko', title: 'Oshi no Ko', short: 'Oshi no Ko', poster: 'oshinoko.jpg', hero: null, banner: 'oshinoko-banner.jpg', score: 9.2, year: 2023, age: '16+', eps: 11, epNow: 11, kind: 'TV', genres: 'Drama · Mystery · Music', season: 'Season 1', synopsis: 'A doctor and a young girl are reborn as the twin children of a superstar idol. As they grow inside the entertainment industry, they uncover the truth behind their mother’s fall.' },
    { id: 'mushoku', title: 'Mushoku Tensei: Jobless Reincarnation', short: 'Mushoku Tensei', poster: 'mushoku.jpg', hero: null, banner: 'mushoku-banner.jpg', score: 8.8, year: 2023, age: '17+', eps: 23, epNow: 23, kind: 'TV', genres: 'Adventure · Drama · Fantasy', season: 'Season 2', synopsis: 'Reborn into a world of swords and magic, Rudeus gets a second chance at life. This time he vows to master magic, protect his friends and live without regret.' },
    { id: 'vinland', title: 'Vinland Saga Season 2', short: 'Vinland Saga Season 2', poster: 'vinland.jpg', hero: null, banner: 'vinland-banner.jpg', score: 9.0, year: 2023, age: '17+', eps: 24, epNow: 21, kind: 'TV', genres: 'Action · Drama · Historical', season: 'Season 2', synopsis: 'Thorfinn has sworn off violence, but peace has a price. Working on a farm far from the battlefield, he searches for the land his father once promised: Vinland.' },
    { id: 'hells', title: 'Hell’s Paradise', short: 'Hell’s Paradise', poster: 'hells.jpg', hero: null, banner: 'hells-banner.jpg', score: 8.6, year: 2023, age: '17+', eps: 13, epNow: 13, kind: 'TV', genres: 'Action · Fantasy · Horror', season: 'Season 1', synopsis: 'On a mysterious island, condemned criminals and their executioners race to find the elixir of life. The only way to earn a pardon is to survive the island’s dangers.' },
    { id: 'demonmugen', title: 'Demon Slayer: Mugen Train', short: 'Demon Slayer: Mugen Train', poster: 'demon-mugen.jpg', hero: null, banner: 'demon-mugen-banner.jpg', score: 9.3, year: 2020, age: '16+', eps: 1, epNow: 1, kind: 'Movie', genres: 'Action · Adventure · Fantasy', season: 'Movie', synopsis: 'Tanjiro and his friends board the Infinity Train with Kyojuro Rengoku. A demon who traps passengers in their dreams turns the journey into a fight for everyone on board.' },
    { id: 'jjkmovie', title: 'Jujutsu Kaisen 0', short: 'Jujutsu Kaisen 0', poster: 'jjk-movie.jpg', hero: null, banner: 'jjk-movie-banner.jpg', score: 8.9, year: 2021, age: '16+', eps: 1, epNow: 1, kind: 'Movie', genres: 'Action · Fantasy · Supernatural', season: 'Movie', synopsis: 'Yuta Okkotsu is haunted by Rika, his childhood friend turned cursed spirit. Enrolled at Tokyo Jujutsu High, he learns to turn his curse into strength.' },
  ];
  const byId = (id) => SHOWS.find((s) => s.id === id) || SHOWS[0];
  const savedKey = (s) => s.title;

  /* ---------------- collections ---------------- */
  const TOP_HITS = [
    { id: 'aot', rank: 1, blurb: 'The final battle for Paradis begins.' },
    { id: 'demoneda', rank: 2, blurb: 'Upper Rank demons in the Entertainment District.' },
    { id: 'spy', rank: 3, blurb: 'A fake family, a real mission.' },
    { id: 'kings', rank: 4, blurb: 'A legend returns to the arena.' },
  ];
  const NEW_EPS = [
    { id: 'demoneda', ep: 11 }, { id: 'datelive', ep: 9 }, { id: 'oshinoko', ep: 8 }, { id: 'spy', ep: 12 },
    { id: 'frieren', ep: 16 }, { id: 'solo', ep: 10 }, { id: 'chainsaw', ep: 7 }, { id: 'bleach', ep: 6 },
  ];
  const HOME_NEW_EPS = [
    { id: 'demoneda', ep: 11 }, { id: 'datelive', ep: 9 }, { id: 'oshinoko', ep: 8 }, { id: 'spy', ep: 12 },
  ];
  const NOTIFS = [
    { id: 'onepiece', ep: 1093, when: 'Just now', unread: true },
    { id: 'jjk', ep: 42, when: '12 min ago', unread: true },
    { id: 'dbs', ep: 1, when: '1 h ago', unread: false },
    { id: 'shield', ep: 25, when: '2 h ago', unread: false },
    { id: 'mob', ep: 9, when: 'Yesterday', unread: false },
    { id: 'datelive', ep: 12, when: 'Yesterday', unread: false },
    { id: 'spy', ep: 12, when: '2 days ago', unread: false },
    { id: 'frieren', ep: 16, when: '2 days ago', unread: false },
    { id: 'solo', ep: 10, when: '3 days ago', unread: false },
  ];
  const TOP_SEARCHES = [
    { id: 'aot', sub: '4.8M searches this week' },
    { id: 'demoneda', sub: '3.1M searches this week' },
    { id: 'spy', sub: '2.4M searches this week' },
    { id: 'jjk', sub: '1.9M searches this week' },
  ];
  const BROWSE_TABS = [
    { key: 'Popular', ids: ['aot', 'onepiece', 'jjk', 'dbs', 'demon', 'bleach', 'bluelock', 'solo', 'chainsaw', 'onepieceRed'] },
    { key: 'Upcoming', ids: ['frieren', 'mushoku', 'vinland', 'hells', 'oshinoko', 'demonmugen', 'jjkmovie', 'datelive', 'mob', 'shield'] },
    { key: 'Japan', ids: ['demon', 'jjk', 'spy', 'frieren', 'chainsaw', 'bleach', 'solo', 'oshinoko', 'bluelock', 'aot'] },
    { key: 'Action', ids: ['demoneda', 'aot', 'jjk', 'dbs', 'bleach', 'chainsaw', 'hells', 'solo', 'onepieceRed', 'vinland'] },
    { key: 'Fantasy', ids: ['frieren', 'mushoku', 'shield', 'demon', 'solo', 'hells', 'datelive', 'demonmugen', 'jjkmovie', 'onepiece'] },
  ];
  const SORT_OPTS = { sort: ['Popular', 'Latest Release'], cat: ['Anime', 'Movie'], region: ['All', 'Japan', 'Chinese', 'Others'], genre: ['All', 'Action', 'Slice of Life', 'Drama', 'Sci-Fi', 'Mystery', 'Comedy', 'Romance', 'Adventure'], year: ['All', '2022', '2021'] };
  const DEFAULT_FILTER = { sort: 'Popular', cat: 'Anime', region: 'Japan', genre: 'Action', year: '2022' };
  const GENRE_TEXT = { Action: 'Action', 'Slice of Life': 'Slice of Life', Drama: 'Drama', 'Sci-Fi': 'Sci-Fi', Mystery: 'Mystery', Comedy: 'Comedy', Romance: 'Romance', Adventure: 'Adventure' };

  const CAL_DAYS = [
    { d: '06', w: 'Thu', rel: [] },
    { d: '07', w: 'Fri', rel: [] },
    { d: '08', w: 'Sat', rel: [] },
    { d: '09', w: 'Sun', rel: [{ id: 'demon', time: '21:00', label: 'Episode 11' }, { id: 'onepiece', time: '09:30', label: 'Episodes 1093' }] },
    { d: '10', w: 'Mon', rel: [
      { id: 'onepiece', time: '09:30', label: 'Episodes 1093' },
      { id: 'jjk', time: '12:00', label: 'Episodes 42' },
      { id: 'shield', time: '14:00', label: 'Episodes 25' },
      { id: 'datelive', time: '20:00', label: 'Episodes 12' },
      { id: 'demon', time: '21:00', label: 'Episode 11' },
    ] },
    { d: '11', w: 'Tue', rel: [] },
    { d: '12', w: 'Wed', rel: [] },
    { d: '13', w: 'Thu', rel: [] },
    { d: '14', w: 'Fri', rel: [] },
    { d: '15', w: 'Sat', rel: [] },
  ];
  const calDayOf = (d) => CAL_DAYS.find((x) => x.d === d) || CAL_DAYS[0];

  const COMMENTS_BASE = [
    { id: 'c1', name: 'Mitchell Purnell', av: 'av-men_45.jpg', when: '1 min ago', text: 'The animation in episode 11 was absolutely unreal. The fight sequence alone is worth the rewatch — every frame looks like a painting.', likes: 1200, liked: false },
    { id: 'c2', name: 'Hannah Barnes', av: 'av-women_28.jpg', when: '12 min ago', text: 'That scene at the end had me in tears. The soundtrack plus the voice acting was a perfect combination. 🔥', likes: 842, liked: false },
    { id: 'c3', name: 'Lionel Easton', av: 'av-men_32.jpg', when: '1 h ago', text: 'Watched it twice already. The pacing this season is so much tighter than the last one, and the character moments really land.', likes: 615, liked: false },
    { id: 'c4', name: 'Kaitlyn Murphy', av: 'av-women_44.jpg', when: '2 h ago', text: 'Can we talk about the sound design? Every sword draw and breathing technique sounds incredible in headphones. Definitely recommend.', likes: 431, liked: false },
    { id: 'c5', name: 'Bernie Saunders', av: 'av-men_75.jpg', when: '3 h ago', text: 'New viewer here — binged the whole season in two days. Instantly became one of my favourites. Can’t wait for the next arc!', likes: 298, liked: false },
  ];

  /* ---------------- the 20 preset screens ----------------
     Order: Home · Top Hits · New Episodes · Notification · Search + Keyboard · 404 ·
     Search Results · Sort & Filter · Browse · Calendar (quiet) · Calendar (schedule) ·
     Anime Detail · Detail comments · Share Sheet · Give Rating · Download Sheet ·
     Download Progress · Comments · Comments + Keyboard · Detail (Film: Red).
     Each preset is reached with preset(n) from the "All 20 screens" menu. */

  /* ---------------- helpers ---------------- */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const fmtK = (n) => (n >= 1000 ? `${(n / 1000).toFixed(1).replace(/\.0$/, '')}k` : String(n));
  const heroOf = (s) => s.hero || s.banner || s.poster;
  const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let toastTimer = null;
  function toast(msg) {
    const rootEl = $('#toastRoot'); if (!rootEl) return;
    const t = document.createElement('div'); t.className = 'toast'; t.textContent = msg;
    rootEl.append(t);
    setTimeout(() => { t.classList.add('out'); setTimeout(() => t.remove(), 240); }, 1900);
    if (rootEl.children.length > 3) rootEl.firstElementChild.remove();
  }

  /* ---------------- shared fragments ---------------- */
  function navBar(st, active) {
    const items = [
      ['home', 'Home', I.home, I.homeF],
      ['browse', 'Browse', I.compass, I.compassF],
      ['calendar', 'Calendar', I.cal, I.calendarF],
      ['inbox', 'Alerts', I.bell, I.bell],
      ['profile', 'Profile', I.user, I.user],
    ];
    return `<nav class="nav" aria-label="Primary">${items.map(([k, label, ic, icOn]) => {
      const on = active === k;
      const act = k === 'profile' ? 'sheet' : 'nav';
      const attr = k === 'profile' ? 'data-sheet="profile"' : `data-nav="${k}"`;
      return `<button type="button" class="${on ? 'is-on' : ''}" data-act="${act}" ${attr} ${on ? 'aria-current="page"' : ''} aria-label="${label}">${on ? icOn : ic}<span>${label}</span></button>`;
    }).join('')}</nav>`;
  }

  function posterCard(show, opts = {}) {
    return `<button type="button" class="poster-card" data-act="detail" data-id="${show.id}" aria-label="${esc(show.title)}">
      <img loading="lazy" decoding="async" src="${IMG(show.poster)}" alt="">
      ${opts.badge ? `<span class="pbadge is-soft">${esc(opts.badge)}</span>` : ''}
      ${opts.rank ? `<span class="pc-rank">${opts.rank}</span>` : ''}
      ${opts.title === false ? '' : `<span class="pc-title">${esc(show.short)}</span>`}
    </button>`;
  }

  function epCard(x) {
    const s = byId(x.id);
    return `<button type="button" class="ep-card" data-act="detail" data-id="${s.id}" aria-label="${esc(s.title)}">
      <img loading="lazy" decoding="async" src="${IMG(s.banner || s.poster)}" alt="">
      <span class="pbadge is-soft">Ep ${x.ep}</span>
      <span class="ec-name">${esc(s.short)}<small>Episode ${x.ep} · Sub</small></span>
    </button>`;
  }

  const appHead = (title, opts = {}) => `<div class="apphead">
    <button type="button" class="icn-btn" data-act="back" aria-label="Back">${I.back}</button>
    <h2>${esc(title)}</h2>
    ${opts.right || ''}
  </div>`;

  function searchRow(st, value, placeholder, withFilter = true) {
    return `<div class="search-row">
      <div class="searchbar${value ? ' has-val' : ''}">
        ${I.search}
        <input type="text" id="q" inputmode="search" autocomplete="off" spellcheck="false" placeholder="${esc(placeholder)}" value="${esc(value)}" data-field="q" aria-label="Search anime, movie or series">
        <button type="button" class="sb-clear" data-act="clear-q" aria-label="Clear search">×</button>
      </div>
      ${withFilter ? `<button type="button" class="icn-btn flat" data-act="go" data-screen="filter" aria-label="Sort and filter">${I.filter}</button>` : ''}
    </div>`;
  }

  /* ---------------- keyboard ---------------- */
  const KB_LETTERS = [
    ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'],
    ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l'],
  ];
  const KB_NUMS = [
    ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'],
    ['-', '/', ':', ';', '(', ')', '$', '&', '@', '"'],
  ];
  function keyboard(st) {
    const key = (k, label) => `<button type="button" class="kb-key" data-act="key" data-k="${esc(k)}" aria-label="${esc(label || k)}">${esc(label || k)}</button>`;
    let rows;
    if (st.kbNum) {
      rows = [
        KB_NUMS[0].map((k) => key(k)).join(''),
        KB_NUMS[1].map((k) => key(k)).join(''),
        `<button type="button" class="kb-key wide" data-act="key" data-k="." aria-label="dot">.</button>${['.', ',', '?', '!', "'", '+', '=', '_'].map((k) => key(k)).join('')}<button type="button" class="kb-key wide" data-act="key" data-k="del" aria-label="Backspace">${I.del}</button>`,
        `<button type="button" class="kb-key wide is-on" data-act="key" data-k="abc" aria-label="Letters">ABC</button><button type="button" class="kb-key space" data-act="key" data-k=" " aria-label="Space">space</button><button type="button" class="kb-key go" data-act="kb-search" aria-label="Search">${I.search}</button>`,
      ];
    } else {
      rows = [
        KB_LETTERS[0].map((k) => key(k, k.toUpperCase())).join(''),
        KB_LETTERS[1].map((k) => key(k, k.toUpperCase())).join(''),
        `<button type="button" class="kb-key wide" data-act="key" data-k="shift" aria-label="Shift">${I.shift}</button>${'zxcvbnm'.split('').map((k) => key(k, k.toUpperCase())).join('')}<button type="button" class="kb-key wide" data-act="key" data-k="del" aria-label="Backspace">${I.del}</button>`,
        `<button type="button" class="kb-key wide" data-act="key" data-k="123" aria-label="Numbers and symbols">123</button><button type="button" class="kb-key space" data-act="key" data-k=" " aria-label="Space">space</button><button type="button" class="kb-key go" data-act="kb-search" aria-label="Search">${I.search}</button>`,
      ];
    }
    return `<div class="kb" role="group" aria-label="On-screen keyboard">${rows.map((r) => `<div class="kb-row">${r}</div>`).join('')}
      <div class="kb-foot"><button type="button" class="kbf" data-act="kb-lang" aria-label="Keyboard language">${I.globe}</button><button type="button" class="kbf" data-act="kb-search" aria-label="Search">${I.mic}</button></div>
    </div>`;
  }

  /* ---------------- 1 · Home ---------------- */
  function vHome(st) {
    const d = byId('demon');
    const saved = st.saved.has(savedKey(d));
    return `<div class="phone-scroll" data-scroll="home" role="region" aria-label="Home">
      <section class="home-hero">
        <img src="${IMG('hero-demon.jpg')}" alt="Demon Slayer key art">
        <div class="home-top">
          <span class="brandmark">${I.logo}AniStream</span>
          <button type="button" class="icn-btn" data-act="sheet" data-sheet="screens" aria-label="Browse all 20 screens">${I.grid}</button>
          <button type="button" class="icn-btn" data-act="nav" data-nav="inbox" aria-label="Notifications">${I.bell}</button>
          <button type="button" class="avatar-btn" data-act="sheet" data-sheet="profile" aria-label="Open profile"><img src="${IMG('av-men_22.jpg')}" alt=""></button>
        </div>
        <div class="home-copy">
          <h1>${esc(d.short)}</h1>
          <div class="hc-meta"><span class="star">★ ${d.score.toFixed(1)}</span><i class="dot"></i><span>${d.year}</span><i class="dot"></i><span>${d.genres.split(' · ').slice(0, 2).join(', ')}</span></div>
          <div class="home-cta">
            <button type="button" class="pill green" data-act="play" data-id="demon">${I.play} Play</button>
            <button type="button" class="pill glass${saved ? ' is-on' : ''}" data-act="save" data-id="demon">${saved ? I.check : I.plus} ${saved ? 'Saved' : 'My List'}</button>
          </div>
        </div>
      </section>
      <div class="sec-head"><h3>Top Hits Anime</h3><button type="button" class="see" data-act="go" data-screen="tophits">See All ${I.chevR}</button></div>
      <div class="rail">${TOP_HITS.map((h) => posterCard(byId(h.id), { badge: h.id === 'demoneda' ? 'Sub' : 'HD', rank: h.rank, title: false })).join('')}</div>
      <div class="sec-head"><h3>New Episode Releases</h3><button type="button" class="see" data-act="go" data-screen="neweps">See All ${I.chevR}</button></div>
      <div class="rail eps">${NEW_EPS.map(epCard).join('')}</div>
      <div class="home-pad"></div>
    </div>
    ${navBar(st, 'home')}`;
  }

  /* ---------------- 2 · Top Hits ---------------- */
  function vTopHits(st) {
    return `${appHead('Top Hits Anime', { right: `<button type="button" class="icn-btn" data-act="go" data-screen="search" data-kb="1" aria-label="Search">${I.search}</button>` })}
    <div class="phone-scroll" data-scroll="tophits">
      <div class="hit-list">${TOP_HITS.map((h) => {
        const s = byId(h.id); const saved = st.saved.has(savedKey(s));
        return `<article class="hit${saved ? ' is-saved' : ''}">
          <button type="button" class="hit-art" data-act="detail" data-id="${s.id}" aria-label="${esc(s.title)}">
            <img loading="lazy" decoding="async" src="${IMG(s.poster)}" alt="">
            <span class="pbadge is-soft">${s.kind === 'Movie' ? 'HD' : 'Sub'}</span>
            <span class="pc-rank">${h.rank}</span>
          </button>
          <div class="hit-info">
            <h3>${esc(s.title)}</h3>
            <p class="hit-meta"><span class="star">★ ${s.score.toFixed(1)}</span> · ${s.year} · Japan</p>
            <p class="hit-desc">${esc(h.blurb || s.synopsis)}</p>
            <button type="button" class="pill xs ${saved ? 'is-on' : 'green'}" data-act="save" data-id="${s.id}" aria-pressed="${saved}">${saved ? I.check : I.plus} ${saved ? 'Saved' : 'My List'}</button>
          </div>
        </article>`;
      }).join('')}</div>
    </div>`;
  }

  /* ---------------- 3 · New Episode Releases ---------------- */
  function vNewEps(st) {
    return `${appHead('New Episode Releases', { right: `<button type="button" class="icn-btn" data-act="go" data-screen="search" data-kb="1" aria-label="Search">${I.search}</button>` })}
    <div class="phone-scroll" data-scroll="neweps">
      <div class="pgrid">${NEW_EPS.map((x) => posterCard(byId(x.id), { badge: `Ep ${x.ep}`, title: false })).join('')}</div>
    </div>`;
  }

  /* ---------------- 4 · Notifications ---------------- */
  function vNotifications(st) {
    return `${appHead('Notification', { right: `<button type="button" class="icn-btn" data-act="read-all" aria-label="Mark all as read">${I.gear}</button>` })}
    <div class="phone-scroll" data-scroll="notifications">
      <div class="notif-list">${NOTIFS.map((n, i) => {
        const s = byId(n.id); const unread = st.unread ? st.unread.has(i) : n.unread;
        return `<button type="button" class="notif${unread ? ' is-unread' : ''}" data-act="detail" data-id="${s.id}" data-i="${i}">
          <span class="notif-art"><img loading="lazy" decoding="async" src="${IMG(s.poster || s.banner)}" alt=""></span>
          <span class="notif-t"><strong>${esc(s.short)}</strong><small>Episodes ${String(n.ep).padStart(3, '0')} · ${n.when}</small></span>
          <span class="notif-side">${unread ? '<span class="notif-new">New</span><i class="ndot"></i>' : '<span class="ngo">Seen</span>'}</span>
        </button>`;
      }).join('')}</div>
    </div>`;
  }

  /* ---------------- 5 · Search ---------------- */
  function suggestionItems(st) {
    const q = st.query.trim().toLowerCase();
    if (!st.keepTop && q) {
      const m = SHOWS.filter((s) => `${s.title} ${s.genres} ${s.kind} ${s.season}`.toLowerCase().includes(q));
      return { title: m.length ? 'Suggestions' : 'No matches', items: m.slice(0, 6).map((s) => ({ id: s.id, sub: `★ ${s.score.toFixed(1)} · ${s.year} · ${s.kind}` })) };
    }
    return { title: 'Top Searches', items: TOP_SEARCHES };
  }
  function suggestionsHTML(st) {
    const { title, items } = suggestionItems(st);
    if (!items.length) return `<div class="ts-head">${title}</div><div class="ts-list"><p class="ts-empty">Nothing matches “${esc(st.query)}”. Press the search key to see the 404 screen.</p></div>`;
    return `<div class="ts-head">${title}</div><div class="ts-list">${items.map((it) => {
      const s = byId(it.id);
      return `<button type="button" class="ts-row" data-act="detail" data-id="${s.id}">
        <span class="ts-art"><img loading="lazy" decoding="async" src="${IMG(s.banner || s.poster)}" alt=""></span>
        <span class="ts-t"><strong>${esc(s.title)}</strong><small><b>★ ${s.score.toFixed(1)}</b> · ${esc(it.sub)}</small></span>
      </button>`;
    }).join('')}</div>`;
  }
  function vSearch(st) {
    return `${searchRow(st, st.query, 'Attack on titan...')}
    <div class="search-body">
      <div class="phone-scroll" data-scroll="search"><div id="tsWrap">${suggestionsHTML(st)}</div></div>
      ${st.keyboard ? keyboard(st) : ''}
    </div>`;
  }

  /* ---------------- 6 · 404 ---------------- */
  function vNotFound(st) {
    return `${searchRow(st, st.query, 'Search anime...')}
    <div class="nf">
      <div class="nf-art" aria-hidden="true">
        <span class="nf-blob"></span>
        <span class="nf-404">404</span>
        <span class="nf-ghost"><svg viewBox="0 0 64 64"><path d="M32 4C17 4 8 16 8 32v26l8-7 8 7 8-7 8 7 8-7 8 7V32C56 16 47 4 32 4Z" fill="#2fe06a"/><circle cx="23" cy="29" r="5" fill="#0f1017"/><circle cx="41" cy="29" r="5" fill="#0f1017"/><path d="M25 42c4 4 10 4 14 0" stroke="#0f1017" stroke-width="3.4" stroke-linecap="round" fill="none"/></svg></span>
      </div>
      <h3>Not Found</h3>
      <p>Sorry, the keyword you entered could not be found. Try to check again or search with other keywords.</p>
      <button type="button" class="pill green sm" data-act="go" data-screen="search" data-kb="1">Try another search</button>
    </div>`;
  }

  /* ---------------- 7 · Results ---------------- */
  function resultShows(st) {
    const q = (st.resultsQuery || '').trim().toLowerCase();
    let list = SHOWS.slice();
    if (q) {
      const m = list.filter((s) => `${s.title} ${s.genres} ${s.kind} ${s.season}`.toLowerCase().includes(q));
      if (m.length) list = m;
    }
    const f = st.filter || DEFAULT_FILTER;
    if (f.genre && f.genre !== 'All') {
      const g = list.filter((s) => `${s.genres} ${s.kind}`.toLowerCase().includes(f.genre.toLowerCase()));
      if (g.length) list = g.concat(list.filter((s) => !g.includes(s)));
    }
    if (f.cat === 'Movie') {
      const m = list.filter((s) => s.kind === 'Movie');
      if (m.length) list = m.concat(list.filter((s) => s.kind !== 'Movie'));
    }
    return list.slice(0, 10);
  }
  function vResults(st) {
    const items = resultShows(st);
    const label = st.resultsQuery ? `“${esc(st.resultsQuery)}”` : 'popular now';
    return `${searchRow(st, st.resultsQuery || '', 'Search anime, movie...')}
    <div class="res-meta"><span>${items.length} result${items.length === 1 ? '' : 's'} for ${label}</span><button type="button" class="res-filter" data-act="go" data-screen="filter">${esc((st.filter || DEFAULT_FILTER).genre)} · ${esc((st.filter || DEFAULT_FILTER).year)} ${I.chevD}</button></div>
    <div class="phone-scroll" data-scroll="results">
      <div class="pgrid">${items.map((s) => posterCard(s, { badge: s.kind === 'Movie' ? 'HD' : `Ep ${String(s.epNow).padStart(2, '0')}`, title: false })).join('')}</div>
    </div>`;
  }

  /* ---------------- 8 · Sort & Filter ---------------- */
  function vFilter(st) {
    const f = st.filter;
    const group = (g, label, values, extra = '') => `<div class="fgroup">
      <div class="fg-head"><h4>${label}</h4>${extra}</div>
      <div class="fchips">${values.map((v) => `<button type="button" class="fchip${f[g] === v ? ' is-on' : ''}" data-act="fchip" data-group="${g}" data-value="${esc(v)}" aria-pressed="${f[g] === v}">${esc(v)}</button>`).join('')}</div>
    </div>`;
    return `${appHead('Sort & Filter')}
    <div class="filter-body" data-scroll="filter">
      ${group('sort', 'Sort', SORT_OPTS.sort)}
      ${group('cat', 'Categories', SORT_OPTS.cat)}
      ${group('region', 'Region', SORT_OPTS.region)}
      ${group('genre', 'Genre', SORT_OPTS.genre, '<button type="button" class="fg-all" data-act="toast" data-msg="All 24 genres shown">See all</button>')}
      ${group('year', 'Release Year', SORT_OPTS.year, '<button type="button" class="fg-all" data-act="toast" data-msg="Showing 2019 – 2024">See all</button>')}
    </div>
    <div class="filter-foot">
      <button type="button" class="pill dark" data-act="reset-filter">Reset</button>
      <button type="button" class="pill green" data-act="apply-filter">Apply</button>
    </div>`;
  }

  /* ---------------- 9 · Browse ---------------- */
  function vBrowse(st) {
    const tab = BROWSE_TABS.find((t) => t.key === st.browseTab) || BROWSE_TABS[0];
    return `${searchRow(st, st.browseQuery || '', 'Season 1')}
    <div class="chip-rail" role="tablist" aria-label="Browse categories">${BROWSE_TABS.map((t) => `<button type="button" role="tab" aria-selected="${t.key === tab.key}" class="bchip${t.key === tab.key ? ' is-on' : ''}" data-act="btab" data-tab="${t.key}">${t.key}</button>`).join('')}</div>
    <div class="phone-scroll" data-scroll="browse">
      <div class="pgrid">${tab.ids.map((id) => { const s = byId(id); return posterCard(s, { badge: s.kind === 'Movie' ? 'HD' : `Ep ${String(s.epNow % 24 || 12).padStart(2, '0')}`, title: false }); }).join('')}</div>
    </div>
    ${navBar(st, 'browse')}`;
  }

  /* ---------------- 10 / 11 · Release Calendar ---------------- */
  const CE_ART = `<div class="ce-art" aria-hidden="true">
      <span class="ce-panel"></span>
      <svg class="ce-face" viewBox="0 0 160 160"><circle cx="80" cy="80" r="74" fill="#25d463"/><circle cx="80" cy="80" r="74" fill="none" stroke="#43ee80" stroke-width="3" opacity=".65"/><ellipse cx="56" cy="44" rx="26" ry="16" fill="#5cf592" opacity=".38" transform="rotate(-24 56 44)"/><path d="M42 64c7 9 17 9 24 0" stroke="#0c3a1d" stroke-width="5.4" stroke-linecap="round" fill="none"/><path d="M94 64c7 9 17 9 24 0" stroke="#0c3a1d" stroke-width="5.4" stroke-linecap="round" fill="none"/><path d="M50 114c9-19 51-19 60 0-5 11-16 15-30 15s-25-4-30-15Z" fill="#0c3a1d"/><path d="M60 110c8 6 32 6 40 0" stroke="#4cf28b" stroke-width="4" stroke-linecap="round" fill="none" opacity=".55"/></svg>
      <svg class="ce-girl" viewBox="0 0 56 124"><ellipse cx="28" cy="119" rx="17" ry="4" fill="rgba(0,0,0,.35)"/><path d="M21 60h14l4.5 36h-23L21 60Z" fill="#7367d8"/><path d="M21 60c2-9 12-9 14 0" fill="#9a8ff0"/><rect x="22" y="95" width="4.4" height="17" rx="2.2" fill="#e8e3f5"/><rect x="29.6" y="95" width="4.4" height="17" rx="2.2" fill="#e8e3f5"/><circle cx="28" cy="46" r="10" fill="#f0d7c4"/><path d="M17.5 45c0-8 4.5-13 10.5-13s10.5 5 10.5 13c-3-4-6-5-10.5-5s-7.5 1-10.5 5Z" fill="#282b48"/><path d="M18.4 42c-3 8-2.4 15 1.6 20M37.6 42c3 8 2.4 15-1.6 20" stroke="#282b48" stroke-width="4" stroke-linecap="round" fill="none"/><path d="M23 50.5c1.4 1.4 3 1.4 4.4 0M29 50.5c1.4 1.4 3 1.4 4.4 0" stroke="#282b48" stroke-width="1.6" stroke-linecap="round" fill="none"/></svg>
      <svg class="ce-leaf" style="left:150px;top:26px;transform:rotate(24deg)"><ellipse cx="9" cy="9" rx="9" ry="4.6" fill="#2fe06a"/></svg>
      <svg class="ce-leaf" style="left:24px;top:150px;transform:rotate(-30deg)"><ellipse cx="9" cy="9" rx="9" ry="4.6" fill="#2fe06a"/></svg>
      <svg class="ce-leaf" style="left:196px;top:164px;transform:rotate(12deg);width:13px;height:13px"><ellipse cx="9" cy="9" rx="9" ry="4.6" fill="#1fc95a"/></svg>
    </div>`;
  function vCalendar(st) {
    const day = calDayOf(st.calDay);
    const list = day.rel.length
      ? `<div class="cal-slot" data-scroll="cal-list">${day.rel.map((r, i) => {
          const s = byId(r.id); const saved = st.saved.has(savedKey(s));
          return `${i === 1 ? '<div class="now-line">Current Time : 09:41</div>' : ''}
          <div class="slot-wrap">
            <div class="slot-time"><i></i>${r.time}</div>
            <div class="slot">
              <button type="button" class="slot-art" data-act="detail" data-id="${s.id}" aria-label="${esc(s.title)}"><img loading="lazy" decoding="async" src="${IMG(s.banner || s.poster)}" alt=""><span class="sa-play" aria-hidden="true">${I.play}</span></button>
              <div class="slot-info">
                <h3>${esc(s.short)}</h3>
                <p><b>${r.label.split(' ')[0]}</b> ${r.label.split(' ').slice(1).join(' ')} · ${s.kind}</p>
                <button type="button" class="pill xs ${saved ? 'is-on' : 'green'}" data-act="save" data-id="${s.id}" aria-pressed="${saved}">${saved ? I.check : I.plus} My List</button>
              </div>
            </div>
          </div>`;
        }).join('')}</div>`
      : `<div class="cal-empty">
          ${CE_ART}
          <h3>No Release Schedule</h3>
          <p>Sorry, there is no anime release schedule on this date. Try another day on the calendar above.</p>
        </div>`;
    return `<div class="apphead">
      <div class="cal-head-brand">${I.logo}<h2>Release Calendar</h2></div>
      <button type="button" class="icn-btn" data-act="cal-today" aria-label="Jump to today's schedule">${I.cal}</button>
    </div>
    <div class="day-rail" role="tablist" aria-label="Release days">${CAL_DAYS.map((d) => `<button type="button" role="tab" aria-selected="${d.d === day.d}" class="day${d.d === day.d ? ' is-on' : ''}" data-act="day" data-day="${d.d}"><small>${d.w}</small><b>${d.d}</b></button>`).join('')}</div>
    <div class="phone-scroll cal-scroll" data-scroll="cal">
      ${list}
    </div>
    ${navBar(st, 'calendar')}`;
  }

  /* ---------------- 12–17 / 20 · Detail ---------------- */
  function similarShows(s) {
    const pool = ['frieren', 'jjk', 'chainsaw', 'solo', 'onepieceRed', 'aot', 'demon', 'spy', 'vinland', 'hells'];
    return pool.filter((id) => id !== s.id).slice(0, 4).map(byId);
  }
  function epTiles(s, st) {
    const pool = ['jjk-banner.jpg', 'onepiece-banner.jpg', 'demon-banner.jpg', 'frieren-banner.jpg', 'aot-banner.jpg'].filter((a) => a !== s.banner);
    const arts = [s.banner, ...pool.slice(0, 3)];
    return arts.map((a, i) => `<button type="button" class="ep-tile${st.epActive === i ? ' is-on' : ''}" data-act="ep" data-ep="${i}" aria-label="Episode ${i + 1}" aria-pressed="${st.epActive === i}">
      <img loading="lazy" decoding="async" src="${IMG(a || s.poster)}" alt="">
      <span class="et-play">${I.play}</span>
      <span class="et-lab">Ep ${i + 1}</span>
    </button>`).join('');
  }
  function vDetail(st) {
    const s = byId(st.show);
    const saved = st.saved.has(savedKey(s));
    return `<div class="phone-scroll" data-scroll="detail" role="region" aria-label="${esc(s.title)} detail">
      <section class="d-hero">
        <img src="${IMG(heroOf(s))}" alt="${esc(s.title)} key art">
        <div class="d-top">
          <button type="button" class="icn-btn" data-act="back" aria-label="Back">${I.back}</button>
        </div>
      </section>
      <div class="d-headrow">
        <h1>${esc(s.title)}</h1>
        <div class="d-head-ic">
          <button type="button" class="icn-btn${saved ? ' is-on' : ''}" data-act="save" data-id="${s.id}" aria-label="Toggle My List" aria-pressed="${saved}">${saved ? I.bookmarkF : I.bookmark}</button>
          <button type="button" class="icn-btn" data-act="sheet" data-sheet="share" aria-label="Share">${I.share}</button>
        </div>
      </div>
      <div class="d-body">
        <div class="d-meta">
          <button type="button" class="dm-star" data-act="sheet" data-sheet="rate" aria-label="Rate this anime">${I.star} ${s.score.toFixed(1)}</button><span>·</span><span>${s.year}</span>
          <span class="dm-chip">${s.age}</span><span class="dm-chip">Sub | Dub</span><span class="dm-chip is-green">HD</span><span class="dm-chip">${s.kind}</span>
        </div>
        <div class="d-actions">
          <button type="button" class="pill green" data-act="play">${I.play} Play</button>
          <button type="button" class="pill outline" data-act="sheet" data-sheet="download">${I.download} Download</button>
        </div>
        ${(st.dl.running || st.dl.done) ? `<button type="button" class="dl-chip" data-act="sheet" data-sheet="dlprogress" aria-label="Open download progress — simulated download">
          <span class="dlc-ico">${st.dl.done ? I.check : I.download}</span>
          <span class="dlc-t"><strong><span class="dlc-label">${st.dl.done ? `Episode ${st.dl.epIndex || 1} · Download complete` : `Episode ${st.dl.epIndex || 1} · Downloading ${Math.round(st.dl.p)}%`}</span></strong><small>Simulated download · tap to view progress</small></span>
          <span class="dlc-bar" aria-hidden="true"><i style="--p:${Math.round(st.dl.p)}%"></i></span>
        </button>` : ''}
        <p class="d-desc${st.descOpen ? '' : ' is-clamped'}">${esc(s.synopsis)}</p>
        <button type="button" class="d-more" data-act="read-more" aria-expanded="${st.descOpen}">${st.descOpen ? 'Show less' : 'Read more'}</button>
        <div class="d-sec"><h3>Episodes</h3><button type="button" class="sel" data-act="season">${esc(s.season)} ${I.chevD}</button></div>
        <div class="ep-rail">${epTiles(s, st)}</div>
        <div class="d-comments">
          <div class="dc-t"><strong>29.5K Comments</strong><small>Join the conversation about ${esc(s.short)}</small></div>
          <button type="button" class="dc-go" data-act="go" data-screen="comments">See All ${I.chevR}</button>
        </div>
        <div class="d-com-inline">
          <img src="${IMG('av-men_22.jpg')}" alt="">
          <button type="button" data-act="go" data-screen="comments" data-kb="1">Add a comment…</button>
        </div>
        <div class="d-sec"><h3>More Like This</h3><button type="button" class="sel" data-act="toast" data-msg="Showing similar anime">See All ${I.chevR}</button></div>
        <div class="d-morelike">${similarShows(s).map((x) => posterCard(x, { title: false })).join('')}</div>
      </div>
    </div>`;
  }

  /* ---------------- 18 / 19 · Comments ---------------- */
  function commentRow(c) {
    return `<article class="cm">
      <img loading="lazy" decoding="async" src="${IMG(c.av)}" alt="">
      <div class="cm-b">
        <div class="cm-top"><strong>${esc(c.name)}</strong><time>${esc(c.when)}</time>
          <button type="button" class="icn-btn" data-act="toast" data-msg="Comment reported to moderators" aria-label="Report comment">${I.more}</button></div>
        <p>${esc(c.text)}</p>
        <div class="cm-acts">
          <button type="button" class="${c.liked ? 'is-liked' : ''}" data-act="like" data-cid="${c.id}" aria-pressed="${c.liked}" aria-label="Like comment">${c.liked ? I.heartF : I.heart} ${fmtK(c.likes)}</button>
          <button type="button" class="cm-reply" data-act="reply" data-name="${esc(c.name)}">Reply</button>
        </div>
      </div>
    </article>`;
  }
  function vComments(st) {
    const draft = st.comment.trim();
    return `${appHead('29.5K Comments', { right: `<button type="button" class="icn-btn" data-act="sort-comments" aria-label="Sort comments">${I.filter}</button>` })}
    <div class="cm-list" data-scroll="comments">${st.comments.map(commentRow).join('')}</div>
    <div class="cm-compose">
      <img src="${IMG('av-men_22.jpg')}" alt="">
      <div class="cm-input-wrap">
        <input type="text" id="cmInput" placeholder="Add a comment" value="${esc(st.comment)}" data-field="comment" autocomplete="off" aria-label="Add a comment">
        <button type="button" class="cm-emoji" data-act="emoji" aria-label="Add emoji">${I.smile}</button>
      </div>
      <button type="button" class="cm-send" data-act="send-comment" aria-label="Send comment"${draft ? '' : ' disabled'}>${I.send}</button>
    </div>
    ${st.keyboard ? keyboard(st) : ''}`;
  }

  /* ---------------- overlays ---------------- */
  const SHARE_NETS = [
    ['wa', 'WhatsApp', '<path d="M12 3.2a8.6 8.6 0 0 0-7.4 13L3.3 20.8l4.8-1.3A8.6 8.6 0 1 0 12 3.2Z" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/><path d="M9.2 8.7c.4 2.6 2.4 4.8 5.2 5.5l1.1-1.3-1.7-1-.9.8c-.8-.4-1.5-1.1-1.9-1.9l.8-.8-1-1.7-1.6.4Z" fill="currentColor"/>'],
    ['tw', 'Twitter', '<path d="M4.2 4.5h3.6l4 5.4 4.6-5.4h2.5l-6 6.9 6.6 8.2h-3.6l-4.4-5.8-5 5.8H3.9l6.4-7.4-6.1-7.7Z" fill="currentColor"/>'],
    ['fb', 'Facebook', '<path d="M13.6 21v-7.4h2.5l.4-2.9h-2.9V8.9c0-.8.3-1.5 1.6-1.5h1.5V4.9c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2H8v2.9h2.6V21h3Z" fill="currentColor"/>'],
    ['ig', 'Instagram', '<rect x="4" y="4" width="16" height="16" rx="4.6" fill="none" stroke="currentColor" stroke-width="1.9"/><circle cx="12" cy="12" r="3.7" fill="none" stroke="currentColor" stroke-width="1.9"/><circle cx="16.7" cy="7.4" r="1.15" fill="currentColor"/>'],
    ['sms', 'SMS', '<path d="M4 5.5h16a1.5 1.5 0 0 1 1.5 1.5v8.6a1.5 1.5 0 0 1-1.5 1.5h-7l-4 3.4v-3.4H4A1.5 1.5 0 0 1 2.5 15.6V7A1.5 1.5 0 0 1 4 5.5Z" fill="currentColor"/><path d="M7.5 10.6h.02M12 10.6h.02M16.5 10.6h.02" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".9"/>'],
    ['mail', 'Mail', '<rect x="3" y="5.2" width="18" height="13.6" rx="2.6" fill="none" stroke="currentColor" stroke-width="1.9"/><path d="m4.4 7.2 7.6 6 7.6-6" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>'],
    ['line', 'LINE', '<path d="M12 4C7 4 3.2 7.2 3.2 11.2c0 3.6 3.1 6.5 7.4 7.1.3.1.7.2.8.5.1.3.1.7 0 1.1l-.1.7c0 .3-.2 1.1.9.6 1.2-.5 6.2-3.7 8.5-6.3 1.6-1.7 2.1-3.3 2.1-4.6C22.8 7.2 17 4 12 4Z" fill="currentColor"/><path d="M8 9.2v4M8 9.2h.02M10.6 13.2V9.2l2.9 4V9.2M15.6 9.2v4h2.2" fill="none" stroke="#fff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" opacity=".95"/>'],
    ['tt', 'TikTok', '<path d="M14.2 3.5c.4 2.3 1.7 3.7 4 4v2.9c-1.5.1-2.9-.4-4.1-1.2v5.6a5.5 5.5 0 1 1-5.5-5.5c.3 0 .6 0 .9.1v2.9a2.6 2.6 0 1 0 1.8 2.5V3.5h2.9Z" fill="currentColor"/>'],
  ];
  function ovShare() {
    return `<div class="ov" data-act="ov-close">
      <div class="sheet" role="dialog" aria-label="Share to">
        <span class="grab"></span>
        <button type="button" class="sheet-x" data-act="close-sheet" aria-label="Close share sheet">${I.close}</button>
        <h3>Share to</h3>
        <div class="share-grid">${SHARE_NETS.map(([k, label, svg]) => `<button type="button" class="share-item" data-act="share-to" data-net="${label}"><span class="si-ico si-${k}"><svg viewBox="0 0 24 24">${svg}</svg></span>${label}</button>`).join('')}</div>
      </div>
    </div>`;
  }
  function ovRate(st) {
    const bars = [86, 64, 42, 24, 12];
    return `<div class="ov" data-act="ov-close">
      <div class="sheet" role="dialog" aria-label="Give rating">
        <span class="grab"></span>
        <button type="button" class="sheet-x" data-act="close-sheet" aria-label="Close rating sheet">${I.close}</button>
        <h3>Give Rating</h3>
        <div class="rate-top">
          <div class="rate-score"><b>9.8<small>/10</small></b><div class="rs-stars" aria-hidden="true">★★★★★</div><div class="rs-votes">23.4K votes · community score</div></div>
          <div class="rate-bars" aria-hidden="true">${bars.map((w, i) => `<div class="rate-bar"><span>${5 - i}</span><i style="--w:${w}%"></i></div>`).join('')}</div>
        </div>
        <div class="rate-stars" role="radiogroup" aria-label="Your rating">${[1, 2, 3, 4, 5].map((n) => `<button type="button" role="radio" aria-checked="${st.ratingDraft === n}" class="${n <= st.ratingDraft ? 'is-on' : ''}" data-act="star" data-n="${n}" aria-label="${n} star${n > 1 ? 's' : ''}">${n <= st.ratingDraft ? I.star : I.starO}</button>`).join('')}</div>
        <p class="rate-hint">${st.ratingDraft}/5 — ${st.ratingDraft >= 5 ? 'Masterpiece!' : st.ratingDraft >= 4 ? 'Really loved it' : st.ratingDraft >= 3 ? 'Pretty good' : 'Could be better'} · tap a star to change</p>
        <div class="sheet-foot">
          <button type="button" class="pill dark" data-act="close-sheet">Cancel</button>
          <button type="button" class="pill green" data-act="submit-rate">Submit</button>
        </div>
      </div>
    </div>`;
  }
  function ovDownload(st) {
    const s = byId(st.show);
    const sel = st.dl.epIndex || 1;
    return `<div class="ov" data-act="ov-close">
      <div class="sheet" role="dialog" aria-label="Download episodes">
        <span class="grab"></span>
        <button type="button" class="sheet-x" data-act="close-sheet" aria-label="Close download sheet">${I.close}</button>
        <h3>Download</h3>
        <p class="dl-note">Simulated download — progress is demo-only and nothing is saved to your device.</p>
        <div class="d-sec"><h3 style="font-size:13.5px">Episodes</h3><button type="button" class="sel" data-act="season">${esc(s.season)} ${I.chevD}</button></div>
        <div class="dl-eps">${[1, 2, 3, 4].map((n) => `<button type="button" class="dl-ep${sel === n ? ' is-on' : ''}" data-act="pick-ep" data-ep="${n}" aria-label="Episode ${n}" aria-pressed="${sel === n}">
          <img loading="lazy" decoding="async" src="${IMG(['demon-banner.jpg', 'jjk-banner.jpg', 'onepiece-banner.jpg', 'aot-banner.jpg'][n - 1])}" alt="">
          <span class="et-play">${I.play}</span><span class="et-lab">Ep ${n}</span>
        </button>`).join('')}</div>
        <div class="sheet-foot">
          <button type="button" class="pill dark" data-act="close-sheet">Cancel</button>
          <button type="button" class="pill green" data-act="start-dl">${I.download} Download Ep ${sel}</button>
        </div>
      </div>
    </div>`;
  }
  function ovDlProgress(st) {
    const d = st.dl;
    const p = Math.round(d.p);
    const mb = ((p / 100) * 250.1).toFixed(1);
    return `<div class="ov is-center" data-act="ov-close">
      <div class="dlp" role="dialog" aria-label="Download in progress">
        <h3>Download</h3>
        <p>Episode ${d.epIndex || 1} is on downloading.<br>Please wait or hide the process</p>
        <p class="dlp-note">Simulated download · demo-only, nothing is stored</p>
        <div class="dlp-row"><span class="dlp-mb">${p >= 100 ? '250.1' : mb} / 250.1 mb</span><b class="dlp-pct">${p >= 100 ? 'Complete' : p + '%'}</b></div>
        <div class="dlp-bar"><i style="--p:${p}%"></i><button type="button" class="dlp-x" data-act="cancel-dl" aria-label="Cancel download">${I.close}</button></div>
        <button type="button" class="pill dark" data-act="hide-dl">${p >= 100 ? 'Done' : 'Hide'}</button>
      </div>
    </div>`;
  }
  function ovPlayer(st) {
    const s = byId(st.show);
    const epNum = (st.epActive || 0) + 1;
    const isMovie = s.kind === 'Movie';
    return `<div class="ov player-ov" data-act="ov-close">
      <div class="player" role="dialog" aria-label="${esc(s.title)} player">
        <div class="player-top">
          <button type="button" class="icn-btn" data-act="close-sheet" aria-label="Close player">${I.close}</button>
          <div class="player-t"><strong>${esc(s.short)}</strong><small>${isMovie ? 'Feature film' : `Episode ${epNum}`} · local preview clip</small></div>
        </div>
        <div class="player-frame">
          <video id="amVideo" controls autoplay playsinline preload="metadata" poster="${IMG(heroOf(s))}">
            <source src="assets/video/preview.webm" type="video/webm">
            Your browser cannot play this local preview clip.
          </video>
        </div>
        <div class="player-foot">
          <span class="player-note" id="amVideoNote">Playing a bundled local preview clip (assets/video/preview.webm) — this demo has no full episode media.</span>
          <button type="button" class="pill green sm" data-act="close-sheet">Close</button>
        </div>
      </div>
    </div>`;
  }
  function ovSaved(st) {
    const list = SHOWS.filter((s) => st.saved.has(savedKey(s)));
    return `<div class="ov" data-act="ov-close">
      <div class="sheet" role="dialog" aria-label="My List">
        <span class="grab"></span>
        <button type="button" class="sheet-x" data-act="close-sheet" aria-label="Close My List">${I.close}</button>
        <h3>My List · ${list.length}</h3>
        ${list.length ? `<div class="mini-list">${list.map((s) => `<button type="button" class="mini-row" data-act="detail" data-id="${s.id}"><img src="${IMG(s.poster)}" alt=""><span>${esc(s.short)}<small style="display:block;font-weight:500">★ ${s.score.toFixed(1)} · ${s.year} · ${s.kind}</small></span>${I.chevR}</button>`).join('')}</div>`
          : `<p class="rate-hint" style="margin:6px 0 10px">Your list is empty. Tap “＋ My List” on any anime to save it here for later.</p>`}
        <div class="sheet-foot"><button type="button" class="pill green" data-act="close-sheet">Browse anime</button></div>
      </div>
    </div>`;
  }
  function ovSettings(st) {
    const s = st.settings;
    const row = (k, title, desc) => `<button type="button" class="set-row" role="switch" aria-checked="${!!s[k]}" data-act="toggle-setting" data-key="${k}">
        <span class="sr-t"><strong>${title}</strong><small>${desc}</small></span>
        <span class="sw" aria-hidden="true"></span>
      </button>`;
    const hasCache = typeof caches !== 'undefined';
    const cached = hasCache && st.cacheBytes > 0;
    const cacheLabel = !hasCache ? 'Cache Storage is unavailable in this browser' : cached ? `Cached thumbnails & metadata (${fmtBytes(st.cacheBytes)} · ${st.cacheCount} files)` : 'Nothing cached yet — thumbnails are stored on next load';
    return `<div class="ov" data-act="ov-close">
      <div class="sheet sheet-settings" role="dialog" aria-label="Playback and app settings">
        <span class="grab"></span>
        <button type="button" class="sheet-x" data-act="close-sheet" aria-label="Close settings">${I.close}</button>
        <h3>Settings</h3>
        <p class="set-sub">Playback &amp; app</p>
        <div class="set-list">
          ${row('autoplay', 'Autoplay next episode', 'Start the next episode when one ends')}
          ${row('subtitles', 'Subtitles', 'Show English subtitles by default')}
          ${row('datasaver', 'Data saver', 'Stream at a lower bitrate on mobile data')}
          ${row('push', 'Push notifications', 'New episodes for shows in My List')}
        </div>
        <button type="button" class="set-row set-cache${cached ? '' : ' is-empty'}" data-act="clear-cache">
          <span class="set-ico" aria-hidden="true">${I.trash}</span>
          <span class="sr-t"><strong>Clear cache</strong><small>${cacheLabel}</small></span>
          <span class="set-val">${hasCache ? fmtBytes(st.cacheBytes) : 'N/A'}</span>
        </button>
        <div class="sheet-foot"><button type="button" class="pill green" data-act="close-sheet">Close</button></div>
      </div>
    </div>`;
  }
  function ovProfile(st) {
    const d = st.dl;
    const dlLine = d.running ? `Episode ${d.epIndex || 1} · ${Math.round(d.p)}% (simulated)` : d.done ? 'Simulated download complete — nothing stored' : 'No downloads yet · demo downloads are simulated';
    return `<div class="ov" data-act="ov-close">
      <div class="sheet" role="dialog" aria-label="Profile">
        <span class="grab"></span>
        <button type="button" class="sheet-x" data-act="close-sheet" aria-label="Close profile">${I.close}</button>
        <h3>Profile</h3>
        <div class="profile-card"><img src="${IMG('av-men_22.jpg')}" alt=""><div><b>Alex Carter</b><small>Premium plan · Member since 2023</small></div></div>
        <div class="profile-stats"><div><b>142</b><small>Watching</small></div><div><b>28</b><small>Completed</small></div><div><b>36h</b><small>This month</small></div></div>
        <div class="mini-list">
          <button type="button" class="mini-row" data-act="sheet" data-sheet="saved">${I.bookmark}<span>My List</span>${I.chevR}</button>
          <button type="button" class="mini-row" data-act="toast" data-msg="${esc(dlLine)}">${I.download}<span>Offline downloads<small>${esc(dlLine)}</small></span>${I.chevR}</button>
          <button type="button" class="mini-row" data-act="sheet" data-sheet="settings">${I.gear}<span>Playback &amp; app settings<small>Autoplay · Subtitles · Data saver</small></span>${I.chevR}</button>
          <button type="button" class="mini-row" data-act="sheet" data-sheet="settings">${I.gear}<span>Settings<small>Notifications, cache &amp; app preferences</small></span>${I.chevR}</button>
          <button type="button" class="mini-row" data-act="sheet" data-sheet="screens">${I.grid}<span>All 20 screens<small>Jump to any preset screen</small></span>${I.chevR}</button>
        </div>
        <div class="sheet-foot"><button type="button" class="pill green" data-act="close-sheet">Continue watching</button></div>
      </div>
    </div>`;
  }
  function overlayHTML(st) {
    if (!st.sheet) return '';
    if (st.sheet === 'share') return ovShare();
    if (st.sheet === 'rate') return ovRate(st);
    if (st.sheet === 'download') return ovDownload(st);
    if (st.sheet === 'dlprogress') return ovDlProgress(st);
    if (st.sheet === 'saved') return ovSaved(st);
    if (st.sheet === 'profile') return ovProfile(st);
    if (st.sheet === 'settings') return ovSettings(st);
    if (st.sheet === 'screens') return ovScreens();
    if (st.sheet === 'player') return ovPlayer(st);
    return '';
  }

  function screenHTML(st) {
    switch (st.screen) {
      case 'home': return vHome(st);
      case 'tophits': return vTopHits(st);
      case 'neweps': return vNewEps(st);
      case 'notifications': return vNotifications(st);
      case 'search': return vSearch(st);
      case 'notfound': return vNotFound(st);
      case 'results': return vResults(st);
      case 'filter': return vFilter(st);
      case 'browse': return vBrowse(st);
      case 'calendar': return vCalendar(st);
      case 'detail': return vDetail(st);
      case 'comments': return vComments(st);
      default: return vHome(st);
    }
  }

  /* ---------------- persistence & real cache ----------------
     Settings persist across reloads in localStorage.
     "Clear cache" works on a real Cache Storage bucket of thumbnails that the app
     fills on load (assets/img/*), so the size shown is measured from actual bytes. */
  const SETTINGS_KEY = 'anistream.settings.v1';
  const CACHE_NAME = 'anistream-thumbs-v1';
  const CACHE_URLS = ['hero-demon.jpg', 'demon.jpg', 'aot-final.jpg', 'demon-eda.jpg', 'spy.jpg', 'jjk.jpg', 'onepiece-red.jpg', 'frieren.jpg', 'demon-banner.jpg', 'demon-eda-banner.jpg', 'datelive-banner.jpg', 'oshinoko-banner.jpg', 'aot-final-banner.jpg', 'hero-onepiece.jpg'].map(IMG);
  const DEFAULT_SETTINGS = { autoplay: true, subtitles: true, datasaver: false, push: true };
  function loadSettings() {
    try { const raw = localStorage.getItem(SETTINGS_KEY); if (!raw) return null; const o = JSON.parse(raw); return o && typeof o === 'object' ? o : null; } catch { return null; }
  }
  function saveSettings(st) { try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(st.settings)); } catch {} }
  const DL_KEY = 'anistream.download.v1';
  function loadDl() {
    try { const raw = localStorage.getItem(DL_KEY); if (!raw) return null; const o = JSON.parse(raw); return o && typeof o === 'object' ? o : null; } catch { return null; }
  }
  function saveDl(st) {
    try { const d = st.dl; localStorage.setItem(DL_KEY, JSON.stringify({ p: Math.round(Number(d.p) || 0), epIndex: Number(d.epIndex) || 1, running: !!d.running, done: !!d.done })); } catch {}
  }
  const fmtBytes = (n) => {
    if (n == null) return '—';
    if (n < 1024) return `${Math.round(n)} B`;
    if (n < 1048576) return `${(n / 1024).toFixed(n < 10240 ? 1 : 0)} KB`;
    return `${(n / 1048576).toFixed(1)} MB`;
  };
  async function primeCache() {
    if (typeof caches === 'undefined') return;
    try {
      const cache = await caches.open(CACHE_NAME);
      await Promise.all(CACHE_URLS.map(async (u) => {
        try {
          if (await cache.match(u)) return;
          const res = await fetch(u);
          if (res.ok) await cache.put(u, res);
        } catch {}
      }));
    } catch {}
  }
  async function measureCache() {
    if (typeof caches === 'undefined') return null;
    try {
      const cache = await caches.open(CACHE_NAME);
      const keys = await cache.keys();
      let total = 0;
      for (const k of keys) { const r = await cache.match(k); if (r) { const b = await r.blob(); total += b.size; } }
      return { bytes: total, count: keys.length };
    } catch { return null; }
  }
  function refreshCacheSize(h) {
    measureCache().then((m) => {
      if (!m) return;
      if (h.state.sheet !== 'settings') return;
      if (h.state.cacheBytes === m.bytes && h.state.cacheCount === m.count) return;
      h.state.cacheBytes = m.bytes; h.state.cacheCount = m.count;
      paint(h);
    });
  }
  async function clearCache(h) {
    const st = h.state;
    if (typeof caches === 'undefined') { toast('Cache Storage is not available in this browser'); return; }
    try {
      const m = await measureCache();
      const freed = m ? m.bytes : 0; const had = m ? m.count : 0;
      await caches.delete(CACHE_NAME);
      st.cacheBytes = 0; st.cacheCount = 0;
      if (st.sheet === 'settings') paint(h);
      toast(had ? `Cache cleared · ${fmtBytes(freed)} freed (${had} thumbnails)` : 'Cache is already empty');
    } catch { toast('Could not clear the cache in this browser'); }
  }

  /* ---------------- state & presets ---------------- */
  function createState(over = {}) {
    const stored = loadSettings();
    const st = {
      screen: 'home', show: 'demon', prev: [], sheet: null, settingsFrom: null, keyboard: false, kbNum: false, keepTop: false,
      query: '', resultsQuery: '', browseQuery: '', calDay: '10',
      saved: new Set(), filter: { ...DEFAULT_FILTER }, browseTab: 'Popular', epActive: 0, descOpen: false,
      settings: Object.assign({}, DEFAULT_SETTINGS, stored || {}), cacheMb: 0, cacheBytes: null, cacheCount: 0,
      ratingDraft: 4, comment: '', comments: COMMENTS_BASE.map((c) => ({ ...c })), commentSort: 0,
      dl: Object.assign({ p: 0, epIndex: 1, running: false, done: false }, loadDl() || {}),
      unread: new Set(NOTIFS.map((n, i) => (n.unread ? i : -1)).filter((i) => i >= 0)),
      scrollBottom: false, scrollKey: '',
    };
    return Object.assign(st, over);
  }
  function preset(i) {
    switch (i + 1) {
      case 1: return createState({ screen: 'home' });
      case 2: return createState({ screen: 'tophits', saved: new Set(['Demon Slayer: Entertainment District Arc']) });
      case 3: return createState({ screen: 'neweps' });
      case 4: return createState({ screen: 'notifications' });
      case 5: return createState({ screen: 'search', keyboard: true, query: 'Attack on titan', keepTop: true });
      case 6: return createState({ screen: 'notfound', query: 'Attack on titan' });
      case 7: return createState({ screen: 'results', resultsQuery: 'Season 2' });
      case 8: return createState({ screen: 'filter' });
      case 9: return createState({ screen: 'browse' });
      case 10: return createState({ screen: 'calendar', calDay: '08' });
      case 11: return createState({ screen: 'calendar', calDay: '10' });
      case 12: return createState({ screen: 'detail', show: 'demon' });
      case 13: return createState({ screen: 'detail', show: 'demon', scrollBottom: true });
      case 14: return createState({ screen: 'detail', show: 'demon', sheet: 'share' });
      case 15: return createState({ screen: 'detail', show: 'demon', sheet: 'rate', ratingDraft: 4 });
      case 16: return createState({ screen: 'detail', show: 'demon', sheet: 'download' });
      case 17: return createState({ screen: 'detail', show: 'demon', sheet: 'dlprogress', dl: { p: 53, epIndex: 1, running: false, done: false } });
      case 18: return createState({ screen: 'comments' });
      case 19: return createState({ screen: 'comments', keyboard: true, comment: 'The anime was amazing...' });
      case 20: return createState({ screen: 'detail', show: 'onepieceRed' });
      default: return createState();
    }
  }
  /* ---------------- the 20 preset screens ("All 20 screens" menu) ---------------- */
  const SCREEN_NAMES = ['Home', 'Top Hits Anime', 'New Episode Releases', 'Notification', 'Search + Keyboard', '404 Not Found', 'Search Results', 'Sort & Filter', 'Browse', 'Calendar · No Releases', 'Calendar · Schedule', 'Anime Detail', 'Detail · Comments', 'Share Sheet', 'Give Rating', 'Download Sheet', 'Download Progress', 'Comments', 'Comments + Keyboard', 'Detail · One Piece Film: Red'];
  function ovScreens() {
    return `<div class="ov" data-act="ov-close">
      <div class="sheet sheet-screens" role="dialog" aria-label="All 20 screens">
        <span class="grab"></span>
        <button type="button" class="sheet-x" data-act="close-sheet" aria-label="Close screens menu">${I.close}</button>
        <h3>All 20 screens</h3>
        <p class="set-sub">Jump anywhere in the app</p>
        <div class="screens-grid">${SCREEN_NAMES.map((n, i) => `<button type="button" class="screens-btn" data-act="preset" data-i="${i}"><span class="sb-n">${String(i + 1).padStart(2, '0')}</span><span class="sb-t2">${esc(n)}</span></button>`).join('')}</div>
        <div class="sheet-foot"><button type="button" class="pill green" data-act="close-sheet">Close</button></div>
      </div>
    </div>`;
  }

  /* ---------------- host & painting ---------------- */
  const host = { el: null, state: null, scrollKey: '' };

  function scrollerOf(el) {
    return el.querySelector('.phone-scroll') || el.querySelector('.filter-body') || el.querySelector('.cm-list');
  }
  function paint(h, opts = {}) {
    const st = h.state; const el = h.el;
    const prevSc = scrollerOf(el);
    const skey = st.screen + (st.sheet || '');
    const keepTop = prevSc && h.scrollKey === skey ? prevSc.scrollTop : 0;
    h.scrollKey = skey;
    el.innerHTML = `<div class="phone"><div class="phone-ui">${screenHTML(st)}${overlayHTML(st)}</div></div>`;
    wirePlayer(el);
    const sc = scrollerOf(el);
    if (sc) {
      if (opts.bottom || st.scrollBottom) sc.scrollTop = sc.scrollHeight;
      else sc.scrollTop = keepTop;
      if (opts.bottom || st.scrollBottom) st.scrollBottom = false;
    }
    if (opts.focus) { const f = el.querySelector(opts.focus); if (f) setTimeout(() => { try { f.focus({ preventScroll: true }); } catch { f.focus(); } }, 20); }
  }

  function dismissSheet(st) {
    if ((st.sheet === 'settings' || st.sheet === 'screens') && st.settingsFrom) { st.sheet = st.settingsFrom; st.settingsFrom = null; }
    else st.sheet = null;
  }

  /* ---------------- actions ---------------- */
  function pushPrev(st) { st.prev.push({ screen: st.screen, show: st.show }); if (st.prev.length > 24) st.prev.shift(); }
  function navTo(h, screen, opts = {}) {
    const st = h.state;
    pushPrev(st);
    st.screen = screen; st.sheet = null;
    if (opts.show) { st.show = opts.show; st.epActive = 0; st.descOpen = false; }
    if (screen === 'search') { st.keyboard = opts.kb !== false; st.keepTop = false; st.kbNum = false; }
    else if (screen === 'comments') { st.keyboard = !!opts.kb; if (!opts.keepDraft) st.comment = ''; }
    else { st.keyboard = false; }
    if (opts.calDay) st.calDay = opts.calDay;
    paint(h, { focus: st.keyboard ? (screen === 'search' ? '#q' : '#cmInput') : null });
  }
  function back(h) {
    const st = h.state;
    if (st.keyboard) { st.keyboard = false; paint(h); return; }
    if (st.sheet) { dismissSheet(st); paint(h); return; }
    const p = st.prev.pop();
    if (p) { st.screen = p.screen; st.show = p.show; st.sheet = null; st.keyboard = false; paint(h); }
    else if (st.screen !== 'home') { st.screen = 'home'; paint(h); }
  }
  function submitSearch(h, qArg) {
    const st = h.state;
    const q = String(qArg != null ? qArg : st.query).trim();
    st.query = q; st.keepTop = false; st.keyboard = false; st.kbNum = false;
    if (!q) { pushPrev(st); st.screen = 'results'; st.resultsQuery = ''; paint(h); return; }
    const matches = SHOWS.filter((s) => `${s.title} ${s.genres} ${s.kind} ${s.season}`.toLowerCase().includes(q.toLowerCase()));
    if (!matches.length) {
      if (st.screen !== 'notfound') pushPrev(st);
      st.screen = 'notfound'; paint(h);
      toast(`No results for “${q}”`);
      return;
    }
    pushPrev(st); st.resultsQuery = q; st.screen = 'results'; paint(h);
    toast(`${matches.length} title${matches.length > 1 ? 's' : ''} found for “${q}”`);
  }
  function sendComment(h) {
    const st = h.state; const text = st.comment.trim(); if (!text) return;
    st.comments.unshift({ id: `c${Date.now()}`, name: 'Alex Carter', av: 'av-men_22.jpg', when: 'Just now', text, likes: 0, liked: false });
    st.comment = ''; st.keyboard = false;
    paint(h);
    toast('Comment posted');
  }
  function handleKey(h, k) {
    const st = h.state;
    if (k === '123') { st.kbNum = true; paint(h); return; }
    if (k === 'abc') { st.kbNum = false; paint(h); return; }
    if (k === 'shift') { toast('Shift — first letter capitalised'); return; }
    const field = st.screen === 'comments' ? 'comment' : 'query';
    let v = st[field];
    if (k === 'del') v = v.slice(0, -1);
    else v += k;
    st[field] = v;
    if (field === 'query') { st.keepTop = false; st.kbNum = false; }
    paint(h, { focus: st.screen === 'comments' ? '#cmInput' : '#q' });
  }
  function handleAct(h, act, ds, target, ev) {
    const st = h.state;
    const id = ds.id; const show = id ? byId(id) : null;
    switch (act) {
      case 'detail': { if (st.screen === 'notifications' && ds.i != null) st.unread.delete(Number(ds.i)); navTo(h, 'detail', { show: id }); break; }
      case 'go': navTo(h, ds.screen || 'home', { kb: ds.kb === '1', calDay: ds.calDay }); break;
      case 'back': back(h); break;
      case 'nav': {
        const nav = ds.nav;
        if (nav === 'home') { if (st.screen === 'home') { st.sheet = null; paint(h); } else navTo(h, 'home'); }
        else if (nav === 'browse') { if (st.screen === 'browse') { const sc = scrollerOf(h.el); if (sc) sc.scrollTop = 0; } else navTo(h, 'browse'); }
        else if (nav === 'calendar') { if (st.screen === 'calendar') { st.calDay = '10'; paint(h); } else navTo(h, 'calendar'); }
        else if (nav === 'inbox') { if (st.screen === 'notifications') paint(h); else navTo(h, 'notifications'); }
        else if (nav === 'saved') { st.sheet = 'saved'; paint(h); }
        break;
      }
      case 'save': {
        if (!show) break;
        const k = savedKey(show);
        if (st.saved.has(k)) { st.saved.delete(k); toast(`${show.short} removed from My List`); }
        else { st.saved.add(k); toast(`${show.short} added to My List`); }
        paint(h);
        break;
      }
      case 'btab': st.browseTab = ds.tab; paint(h); toast(`${ds.tab} anime`); break;
      case 'fchip': st.filter[ds.group] = ds.value; paint(h); break;
      case 'reset-filter': st.filter = { ...DEFAULT_FILTER }; paint(h); toast('Filters reset to default'); break;
      case 'apply-filter': {
        const f = st.filter;
        if (st.prev.length && st.prev[st.prev.length - 1].screen === 'filter') st.prev.pop();
        pushPrev(st);
        st.screen = 'results'; st.resultsQuery = st.query; st.sheet = null; st.keyboard = false;
        paint(h);
        toast(`Applied · ${f.cat} · ${f.region} · ${f.genre} · ${f.year}`);
        break;
      }
      case 'day': {
        st.calDay = ds.day; paint(h);
        const d = calDayOf(ds.day);
        toast(d.rel.length ? `${d.rel.length} release${d.rel.length > 1 ? 's' : ''} on ${d.w} ${d.d}` : `${d.w} ${d.d} · no releases scheduled`);
        break;
      }
      case 'cal-today': st.calDay = '10'; paint(h); toast('Today · Mon 10 · 5 new episodes'); break;
      case 'clear-q': {
        if (st.screen === 'results') st.resultsQuery = '';
        st.query = ''; st.keepTop = false;
        paint(h, { focus: '#q' });
        break;
      }
      case 'kb-search': if (st.screen === 'comments') sendComment(h); else submitSearch(h); break;
      case 'kb-hide': st.keyboard = false; paint(h); break;
      case 'kb-lang': toast('Keyboard · English (US)'); break;
      case 'key': handleKey(h, ds.k); break;
      case 'ep': st.epActive = Number(ds.ep) || 0; paint(h); toast(`Episode ${st.epActive + 1} selected`); break;
      case 'play': { if (id) st.show = id; st.epActive = st.epActive || 0; st.sheet = 'player'; paint(h); break; }
      case 'season': { const s = byId(st.show); toast(`${s.season} — ${s.eps > 1 ? s.eps + ' episodes' : 'feature film'}`); break; }
      case 'read-more': st.descOpen = !st.descOpen; paint(h); break;
      case 'sheet': {
        const fromProfile = st.sheet === 'profile';
        st.sheet = ds.sheet;
        st.settingsFrom = (st.sheet === 'settings' || st.sheet === 'screens') && fromProfile ? 'profile' : null;
        if (st.sheet === 'dlprogress' && !st.dl.running && !st.dl.done) st.dl = { p: 0, epIndex: st.dl.epIndex || 1, running: true, done: false };
        paint(h);
        if (st.sheet === 'settings') refreshCacheSize(h);
        break;
      }
      case 'preset': {
        const i = Number(ds.i);
        if (i >= 0 && i < SCREEN_NAMES.length) {
          h.state = preset(i);
          h.scrollKey = '';
          paint(h, { bottom: h.state.scrollBottom });
        }
        break;
      }
      case 'close-sheet': dismissSheet(st); paint(h); break;
      case 'hide-dl': st.sheet = null; paint(h); saveDl(st); toast(st.dl.running ? 'Simulated download continues — reopen it from the detail screen' : 'Simulated download finished — no files are stored'); break;
      case 'cancel-dl': st.dl.running = false; st.dl.p = 0; st.dl.done = false; st.sheet = null; paint(h); saveDl(st); toast('Download cancelled'); break;
      case 'star': st.ratingDraft = Number(ds.n) || 4; paint(h); break;
      case 'submit-rate': { const n = st.ratingDraft; st.sheet = null; paint(h); toast(`Thanks for rating! You gave ${n} out of 5 stars`); break; }
      case 'pick-ep': st.dl.epIndex = Number(ds.ep) || 1; paint(h); break;
      case 'start-dl': st.dl = { p: 4, epIndex: st.dl.epIndex || 1, running: true, done: false }; st.sheet = 'dlprogress'; paint(h); saveDl(st); toast(`Downloading Episode ${st.dl.epIndex}`); break;
      case 'share-to': st.sheet = null; paint(h); toast(`Shared to ${ds.net}`); break;
      case 'like': {
        const c = st.comments.find((x) => x.id === ds.cid); if (!c) break;
        c.liked = !c.liked; c.likes += c.liked ? 1 : -1;
        paint(h);
        break;
      }
      case 'reply': st.comment = `@${ds.name} `; st.keyboard = true; paint(h, { focus: '#cmInput' }); break;
      case 'emoji': st.comment += ' 😊'; paint(h, { focus: '#cmInput' }); break;
      case 'send-comment': sendComment(h); break;
      case 'sort-comments': {
        st.commentSort = (st.commentSort + 1) % 3;
        const mode = ['Newest first', 'Top liked', 'Oldest first'][st.commentSort];
        if (st.commentSort === 1) st.comments.sort((a, b) => b.likes - a.likes);
        else if (st.commentSort === 2) st.comments.reverse();
        else st.comments.sort((a, b) => (a.when === 'Just now' ? -1 : b.when === 'Just now' ? 1 : 0));
        paint(h); toast(`Comments sorted · ${mode}`);
        break;
      }
      case 'read-all': st.unread.clear(); paint(h); toast('All notifications marked as read'); break;
      case 'toggle-setting': {
        const labels = { autoplay: 'Autoplay next episode', subtitles: 'Subtitles', datasaver: 'Data saver', push: 'Push notifications' };
        if (!(ds.key in st.settings)) break;
        st.settings[ds.key] = !st.settings[ds.key];
        saveSettings(st);
        paint(h);
        toast(`${labels[ds.key]} ${st.settings[ds.key] ? 'on' : 'off'} · saved`);
        break;
      }
      case 'clear-cache': clearCache(h); break;
      case 'ov-close': if (target === ev.target) { dismissSheet(st); paint(h); } break;
      case 'toast': toast(ds.msg || ''); break;
      default: break;
    }
  }

  /* ---------------- events ---------------- */
  document.addEventListener('click', (e) => {
    const t = e.target.closest && e.target.closest('[data-act]');
    if (!t) return;
    const stage = t.closest('.stage');
    if (!stage) return;
    handleAct(host, t.dataset.act, t.dataset, t, e);
  });

  document.addEventListener('input', (e) => {
    const field = e.target && e.target.dataset && e.target.dataset.field;
    if (!field) return;
    const stage = e.target.closest('.stage');
    if (!stage) return;
    const h = host;
    const st = h.state;
    if (field === 'q') {
      st.query = e.target.value; st.keepTop = false;
      const bar = e.target.closest('.searchbar'); if (bar) bar.classList.toggle('has-val', !!st.query);
      if (st.screen === 'search') { const wrap = h.el.querySelector('#tsWrap'); if (wrap) wrap.innerHTML = suggestionsHTML(st); }
    } else if (field === 'comment') {
      st.comment = e.target.value;
      const send = h.el.querySelector('.cm-send'); if (send) send.disabled = !st.comment.trim();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && host.state && host.state.sheet) {
      e.preventDefault(); dismissSheet(host.state); paint(host); return;
    }
    if (e.key === 'Escape' && host.state && host.state.keyboard) {
      e.preventDefault(); host.state.keyboard = false; paint(host); return;
    }
    const input = e.target && e.target.closest && e.target.closest('input[data-field]');
    if (!input) return;
    if (!input.closest('.stage')) return;
    const h = host;
    if (e.key === 'Enter') {
      e.preventDefault();
      if (input.dataset.field === 'q') { h.state.query = input.value; submitSearch(h, input.value); }
      else sendComment(h);
    }
  });

  /* ---------------- download animation (runs while the sheet is hidden too) ---------------- */
  setInterval(() => {
    const h = host;
    const d = h.state && h.state.dl;
    if (!d || !d.running) return;
    d.p = Math.min(100, d.p + 2.4);
    const el = h.el; const p = Math.round(d.p);
    if (h.state.sheet === 'dlprogress') {
      const fill = el.querySelector('.dlp-bar i'); if (fill) fill.style.setProperty('--p', `${d.p}%`);
      const pct = el.querySelector('.dlp-pct'); const mb = el.querySelector('.dlp-mb'); const btn = el.querySelector('.dlp .pill');
      if (pct) pct.textContent = p >= 100 ? 'Complete' : `${p}%`;
      if (mb) mb.textContent = `${p >= 100 ? '250.1' : ((p / 100) * 250.1).toFixed(1)} / 250.1 mb`;
      if (p >= 100) { d.running = false; d.done = true; if (btn) btn.textContent = 'Done'; saveDl(h.state); }
    }
    // the detail-screen chip keeps ticking even when the progress sheet is hidden
    const chip = el.querySelector('.dl-chip');
    if (chip) {
      const bar = chip.querySelector('.dlc-bar i'); if (bar) bar.style.setProperty('--p', `${p}%`);
      const lab = chip.querySelector('.dlc-label');
      if (lab) {
        if (p >= 100 && d.running) { d.running = false; d.done = true; lab.textContent = `Episode ${d.epIndex || 1} · Download complete`; const ico = chip.querySelector('.dlc-ico'); if (ico) ico.innerHTML = I.check; saveDl(h.state); }
        else if (!d.done) lab.textContent = `Episode ${d.epIndex || 1} · Downloading ${p}%`;
      }
    }
  }, 420);

  /* ---------------- local video player wiring ---------------- */
  function wirePlayer(el) {
    const v = el.querySelector('video');
    if (!v) return;
    const note = el.querySelector('#amVideoNote');
    v.addEventListener('loadedmetadata', () => {
      if (!isFinite(v.duration)) { // MediaRecorder webm has no duration header until seeked
        const onT = () => { v.currentTime = 0; v.removeEventListener('timeupdate', onT); };
        v.addEventListener('timeupdate', onT);
        try { v.currentTime = 1e101; } catch {}
      }
    });
    v.addEventListener('error', () => { if (note) note.textContent = 'The bundled preview clip could not be loaded in this browser.'; });
    v.play().catch(() => {}); // user-initiated, but be quiet if autoplay is blocked
  }

  /* ---------------- init ---------------- */
  function init() {
    host.el = $('#appStage');
    host.state = createState();
    host.scrollKey = '';
    paint(host, {});
    primeCache().then(() => { if (host.state.sheet === 'settings') refreshCacheSize(host); });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

/* ---------------- motion polish (additive only — does not alter existing behavior) ---------------- */
(function motionPolish() {
  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function startReveals() {
    // one-time entrance reveal for the home screen's stacked sections
    const targets = Array.from(document.querySelectorAll('#appStage .home-hero, #appStage .sec-head, #appStage .rail'));
    if (!targets.length) return;
    if (reduced || !('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('rv-in'));
      return;
    }
    targets.forEach((el) => el.classList.add('rv'));
    const io = new IntersectionObserver((entries) => {
      let i = 0;
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        const el = en.target;
        const d = Math.min(i++, 6) * 60;
        el.style.transitionDelay = `${d}ms`;
        el.classList.add('rv-in');
        io.unobserve(el);
        // clear the stagger delay so hover transitions stay snappy afterwards
        setTimeout(() => { el.style.transitionDelay = ''; }, d + 700);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -4% 0px' });
    targets.forEach((el) => io.observe(el));
  }

  // Subtle fade/slide when switching phone-UI tabs. The app's own click handler
  // repaints the stage synchronously (detaching the clicked button), so we capture
  // the stage element first (capture phase, before the app handler) and then add
  // the class to the fresh .phone-scroll (bubble phase, after the repaint).
  let pendingStage = null;
  let pendingScroll = null;
  document.addEventListener('click', (e) => {
    const t = e.target && e.target.closest && e.target.closest('[data-act="nav"], [data-act="btab"]');
    pendingStage = t && t.closest ? t.closest('.stage') : null;
    const st = pendingStage;
    pendingScroll = st ? st.querySelector('.phone-scroll') : null;
  }, true);
  document.addEventListener('click', () => {
    if (reduced || !pendingStage) return;
    const stage = pendingStage;
    const before = pendingScroll;
    pendingStage = null;
    pendingScroll = null;
    const scroll = stage.querySelector('.phone-scroll');
    if (!scroll || scroll === before) return; // no repaint happened — skip
    scroll.classList.remove('fx-tab');
    void scroll.offsetWidth; // restart the animation
    scroll.classList.add('fx-tab');
    const clear = () => scroll.classList.remove('fx-tab');
    scroll.addEventListener('animationend', clear, { once: true });
    setTimeout(clear, 600); // fallback in case animationend is delayed/dropped
  });

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', startReveals);
  else startReveals();
})();
