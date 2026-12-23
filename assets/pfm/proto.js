/* PFM partner cabinet — coin exchange. Live prototype built from the Figma flow. */
(function () {
  const view = document.querySelector('[data-mx="pfm"]');
  if (!view || !window.MX) return;

  /* ---------- helpers ---------- */
  const rub = n => Math.round(n).toLocaleString('ru-RU') + '\u00A0₽';
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const ic = {
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
    heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 7.5 2.8C19.5 15.4 12 20 12 20z"/></svg>',
    heartF: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 7.5 2.8C19.5 15.4 12 20 12 20z"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4-4"/></svg>',
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
    minus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M5 12h14"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4h6v3"/></svg>',
    chev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>',
    right: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>',
    file: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 2h8l5 5v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm7 1.5V8h4.5z"/></svg>',
    cloud: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 18a4.5 4.5 0 0 1-.6-9 6 6 0 0 1 11.6 1.5A3.8 3.8 0 0 1 17.5 18"/><path d="M12 12v8M9 15l3-3 3 3"/></svg>',
    info: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 1 0 20 10 10 0 0 1 0-20zm-1 8v7h2v-7zm1-4a1.3 1.3 0 1 0 0 2.6A1.3 1.3 0 0 0 12 6z"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 1 0 20 10 10 0 0 1 0-20zm1 5h-2v6l5 3 1-1.7-4-2.4z"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    t_shop: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M5 3h14a2 2 0 0 1 2 2v10H3V5a2 2 0 0 1 2-2zM3 17h18v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>',
    t_orders: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M9 3h6a2 2 0 0 1 2 2v1h3a2 2 0 0 1 2 2v3H2V8a2 2 0 0 1 2-2h3V5a2 2 0 0 1 2-2zm0 2v1h6V5zM2 13h8v1.5h4V13h8v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2z"/></svg>',
    t_bell: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a6.5 6.5 0 0 1 6.5 6.5v4.3L20.5 17H3.5l2-4.2V8.5A6.5 6.5 0 0 1 12 2zm-3 16.5h6a3 3 0 0 1-6 0z"/></svg>',
    t_fav: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 2h12a1 1 0 0 1 1 1v19l-7-4.5L5 22V3a1 1 0 0 1 1-1z"/></svg>',
    t_prof: '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="7.5" r="4.5"/><path d="M3 21a9 9 0 0 1 18 0z"/></svg>'
  };

  /* ---------- engraved coins (SVG) ---------- */
  let cid = 0;
  function coin(c, side) {
    const id = 'cn' + (++cid);
    const au = c.metal === 'au';
    const g = au ? ['#FFF6D2', '#F0CF73', '#C3923A', '#80591E'] : ['#FFFFFF', '#E4E7EB', '#AEB3BB', '#6B7079'];
    const ink = au ? '#7A531A' : '#5D626B';
    let leaves = '';
    for (let i = 0; i < 6; i++) {
      const a = 4 + i * 8.5, r = a * Math.PI / 180;
      const x1 = 50 + 37 * Math.cos(r), y = 50 + 37 * Math.sin(r), x2 = 100 - x1;
      leaves += '<ellipse cx="' + x1.toFixed(1) + '" cy="' + y.toFixed(1) + '" rx="1.5" ry="3.4" transform="rotate(' + (a + 20).toFixed(0) + ' ' + x1.toFixed(1) + ' ' + y.toFixed(1) + ')"/>' +
                '<ellipse cx="' + x2.toFixed(1) + '" cy="' + y.toFixed(1) + '" rx="1.5" ry="3.4" transform="rotate(' + (-(a + 20)).toFixed(0) + ' ' + x2.toFixed(1) + ' ' + y.toFixed(1) + ')"/>';
    }
    const face = side === 'rev'
      ? '<path id="' + id + 'a" d="M16 50a34 34 0 0 1 68 0" fill="none"/>' +
        '<text font-size="5.6" letter-spacing=".9" font-weight="600"><textPath href="#' + id + 'a" startOffset="50%" text-anchor="middle">' + esc(c.arc) + '</textPath></text>' +
        '<text x="50" y="62" font-size="30" text-anchor="middle" font-family="Georgia, \'Times New Roman\', serif" font-weight="700">' + c.mono + '</text>' +
        '<text x="50" y="76" font-size="5" text-anchor="middle" letter-spacing=".6">' + c.year + '</text>'
      : '<path id="' + id + 'a" d="M16 50a34 34 0 0 1 68 0" fill="none"/>' +
        '<text font-size="5.6" letter-spacing="1.2" font-weight="600"><textPath href="#' + id + 'a" startOffset="50%" text-anchor="middle">БАНК РОССИИ</textPath></text>' +
        '<text x="50" y="56" font-size="19" text-anchor="middle" font-weight="700" font-family="Georgia, serif">' + c.nom + '</text>' +
        '<text x="50" y="64.5" font-size="5.4" text-anchor="middle" letter-spacing=".8" font-weight="600">РУБЛЕЙ</text>' +
        '<text x="50" y="76" font-size="4.6" text-anchor="middle" letter-spacing=".4">' + (au ? 'Au 999' : 'Ag 999') + ' · ' + c.w + '</text>';
    return '<svg class="pf-coin" viewBox="0 0 100 100" aria-hidden="true"><defs>' +
      '<radialGradient id="' + id + 'g" cx="35%" cy="30%" r="80%"><stop offset="0" stop-color="' + g[0] + '"/><stop offset=".45" stop-color="' + g[1] + '"/><stop offset=".85" stop-color="' + g[2] + '"/><stop offset="1" stop-color="' + g[3] + '"/></radialGradient>' +
      '<linearGradient id="' + id + 'r" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + g[0] + '"/><stop offset=".5" stop-color="' + g[2] + '"/><stop offset="1" stop-color="' + g[1] + '"/></linearGradient></defs>' +
      '<circle cx="50" cy="50" r="49" fill="url(#' + id + 'r)"/>' +
      '<circle cx="50" cy="50" r="49" fill="none" stroke="' + g[3] + '" stroke-width="1.6" stroke-dasharray="1 1.1" opacity=".55"/>' +
      '<circle cx="50" cy="50" r="44.5" fill="url(#' + id + 'g)"/>' +
      '<circle cx="50" cy="50" r="41.5" fill="none" stroke="' + ink + '" stroke-width=".5" opacity=".5"/>' +
      '<g fill="' + ink + '" opacity=".78">' + leaves + face + '</g>' +
      '<ellipse cx="36" cy="28" rx="20" ry="9" fill="#fff" opacity="' + (au ? '.22' : '.35') + '" transform="rotate(-30 36 28)"/></svg>';
  }

  /* ---------- data ---------- */
  const COINS = [
    { id: 'g7',  name: 'Георгий Победоносец', metal: 'au', w: '7,78 г',  d: '22,6 мм', nom: '50',  year: 2025, tir: '500 000', price: 78400,  stock: 'in',  mono: 'Г', arc: 'ГЕОРГИЙ ПОБЕДОНОСЕЦ' },
    { id: 'g31', name: 'Георгий Победоносец', metal: 'au', w: '31,1 г',  d: '33 мм',   nom: '200', year: 2025, tir: '50 000',  price: 312500, stock: 'ord', mono: 'Г', arc: 'ГЕОРГИЙ ПОБЕДОНОСЕЦ' },
    { id: 'gs',  name: 'Георгий Победоносец', metal: 'ag', w: '31,1 г',  d: '39 мм',   nom: '3',   year: 2026, tir: '1 000 000', price: 7950, stock: 'in',  mono: 'Г', arc: 'ГЕОРГИЙ ПОБЕДОНОСЕЦ' },
    { id: 'sb',  name: 'Соболь',              metal: 'au', w: '15,55 г', d: '25 мм',   nom: '100', year: 2025, tir: '20 000',  price: 154900, stock: 'ord', mono: 'С', arc: 'СОБОЛЬ · ФАУНА РОССИИ' },
    { id: 'ch',  name: 'Червонец «Сеятель»',  metal: 'au', w: '7,74 г',  d: '22,6 мм', nom: '10',  year: 1977, tir: '—',       price: 76200,  stock: 'in',  mono: 'Ч', arc: 'ЧЕРВОНЕЦ · СЕЯТЕЛЬ' },
    { id: 'lk',  name: 'Лунный календарь',    metal: 'ag', w: '31,1 г',  d: '39 мм',   nom: '3',   year: 2026, tir: '3 000',   price: 9400,   stock: 'in',  mono: 'Л', arc: 'ЛУННЫЙ КАЛЕНДАРЬ' }
  ];
  const byId = id => COINS.find(c => c.id === id);
  const metalName = c => c.metal === 'au' ? 'Золото 999' : 'Серебро 999';
  const stockName = c => c.stock === 'in' ? 'В наличии' : 'Под заказ';
  const CLIENTS = ['Иванов Иван Иванович', 'Линский Арсений Олегович', 'Королёва Мария Сергеевна', 'Тимофеев Олег Петрович'];
  const ST = {
    approve:  { t: 'Ожидание подтверждения', step: 0, cls: 'wait' },
    pay:      { t: 'Ожидание оплаты',        step: 1, cls: 'wait' },
    paycheck: { t: 'Проверка оплаты',        step: 1, cls: 'wait' },
    delivery: { t: 'В доставке',             step: 2, cls: 'go' },
    done:     { t: 'Завершён',               step: 3, cls: 'ok' }
  };
  const STEPS = ['Подтверждение', 'Оплата', 'Доставка', 'Завершён'];

  const S = {
    cat: 'all', q: '',
    cart: [],                     // { id, qty, markup }
    cartOpen: true,
    fav: new Set(['sb']),
    seg: 'active',
    buyer: { name: '', role: '' },
    confirm: { comment: '', ok: false },
    orders: [
      { id: '434219', status: 'pay', client: 'Линский Арсений Олегович', role: 'Клиент', created: '22 дек, 16:40', items: [{ id: 'g7', qty: 4, markup: 3 }, { id: 'gs', qty: 10, markup: 2 }], file: null, comment: '' },
      { id: '434102', status: 'done', client: 'Королёва Мария Сергеевна', role: 'Клиент', created: '9 дек, 11:05', items: [{ id: 'sb', qty: 2, markup: 3 }], file: 'ПП_Королёва.pdf', comment: '' }
    ],
    notifs: [
      { t: 'Партнёр подтвердил заказ 434219', s: 'Можно выставлять счёт клиенту', time: 'Вчера, 17:02', unread: false },
      { t: 'Заказ 434102 завершён', s: 'Документы получены партнёром', time: '12 дек', unread: false }
    ],
    push: true, digest: false,
    upload: 0
  };
  const line = it => byId(it.id).price * (1 + it.markup / 100) * it.qty;
  const sum = items => items.reduce((s, it) => s + line(it), 0);
  const qtyOf = items => items.reduce((s, it) => s + it.qty, 0);
  const inCart = id => S.cart.find(i => i.id === id);
  const orderById = id => S.orders.find(o => o.id === id);
  const unread = () => S.notifs.filter(n => n.unread).length;
  function notify(t, s) { S.notifs.unshift({ t, s, time: 'Только что', unread: true }); }

  /* ---------- shared UI pieces ---------- */
  const head = (title, opts = {}) =>
    '<header class="pf-head">' + (opts.back === false ? '<span class="pf-hb"></span>' : '<button class="pf-hb" data-a="back" aria-label="Назад">' + ic.back + '</button>') +
    '<h2>' + title + '</h2>' + (opts.right || '<span class="pf-hb"></span>') + '</header>';
  const stepper = (a, d, val, sfx, minus) =>
    '<div class="pf-step"><button class="pf-round" data-a="' + a + '" data-d="-1" ' + d + (minus ? ' disabled' : '') + ' aria-label="Меньше">' + ic.minus + '</button>' +
    '<div class="pf-field pf-field--s"><small>' + sfx + '</small><b>' + val + '</b></div>' +
    '<button class="pf-round" data-a="' + a + '" data-d="1" ' + d + ' aria-label="Больше">' + ic.plus + '</button></div>';
  const chip = o => '<span class="pf-status pf-status--' + ST[o.status].cls + '">' + (o.status === 'done' ? ic.check : ic.clock) + ST[o.status].t + '</span>';
  const thumb = c => '<span class="pf-thumb">' + coin(c, 'rev') + '</span>';

  function card(c) {
    const inc = inCart(c.id);
    return '<article class="pf-card" data-a="open" data-id="' + c.id + '">' +
      '<div class="pf-card-img">' + coin(c, 'rev') + '<span class="pf-tag">' + stockName(c) + '</span></div>' +
      '<b class="pf-card-t">' + c.name + '</b><span class="pf-card-s">' + metalName(c) + ' · ' + c.w + '</span>' +
      '<div class="pf-card-f"><b>' + rub(c.price) + '</b><button class="pf-add' + (inc ? ' is-in' : '') + '" data-a="quick" data-id="' + c.id + '" aria-label="В заказ">' + (inc ? '<em>' + inc.qty + '</em>' : ic.plus) + '</button></div></article>';
  }
  function itemBlock(it, i, editable) {
    const c = byId(it.id);
    return '<div class="pf-item">' +
      '<span class="pf-item-n">Товар ' + (i + 1) + '</span>' +
      '<div class="pf-item-h">' + thumb(c) + '<div><b>' + c.name + '</b><span>' + metalName(c) + ' · ' + c.w + '</span><strong>' + rub(c.price) + '</strong></div></div>' +
      (editable
        ? stepper('mk', 'data-i="' + i + '"', it.markup + '%', 'Наценка', it.markup <= 0) +
          stepper('qty', 'data-i="' + i + '"', it.qty, 'Количество', false) +
          '<div class="pf-row"><span>Итого товар ' + (i + 1) + '</span><b>' + rub(line(it)) + '</b></div>' +
          '<div class="pf-item-a"><button class="pf-btn pf-btn--w" data-a="open" data-id="' + c.id + '">Посмотреть товар</button><button class="pf-round pf-round--l" data-a="rm" data-i="' + i + '" aria-label="Удалить товар">' + ic.trash + '</button></div>'
        : '<div class="pf-kv2"><div><small>Количество, шт</small><b>' + it.qty + '</b></div><div><small>Наценка</small><b>' + it.markup + '%</b></div></div>' +
          '<div class="pf-row"><span>Итого</span><b>' + rub(line(it)) + '</b></div>') +
      '</div>';
  }

  /* ---------- screens ---------- */
  const screens = {
    shop: {
      render() {
        const list = COINS.filter(c => (S.cat === 'all' || (S.cat === 'in' ? c.stock === 'in' : c.metal === S.cat)) &&
          (!S.q || (c.name + ' ' + metalName(c)).toLowerCase().includes(S.q.toLowerCase())));
        const cats = [['all', 'Все'], ['au', 'Золото'], ['ag', 'Серебро'], ['in', 'В наличии']];
        return '<header class="pf-top"><div><small>Кабинет партнёра</small><h1>Биржа монет</h1></div><span class="pf-ava">КБ</span></header>' +
          '<div class="mx-body">' +
          '<label class="pf-search">' + ic.search + '<input type="search" placeholder="Поиск монет" value="' + esc(S.q) + '" data-in="q" aria-label="Поиск"></label>' +
          '<div class="pf-chips" data-hscroll>' + cats.map(([k, t]) => '<button class="pf-chip' + (S.cat === k ? ' is-on' : '') + '" data-a="cat" data-k="' + k + '">' + t + '</button>').join('') + '</div>' +
          '<div class="pf-rate"><span><i class="pf-dot pf-dot--au"></i>Au 999 <b>9 842 ₽/г</b> <em>+0,8%</em></span><span><i class="pf-dot pf-dot--ag"></i>Ag 999 <b>112 ₽/г</b> <em class="dn">−0,3%</em></span></div>' +
          (list.length ? '<div class="pf-grid">' + list.map(card).join('') + '</div>'
            : '<div class="pf-empty"><b>Ничего не нашлось</b><span>Попробуйте другой запрос</span><button class="pf-btn pf-btn--g" data-a="clearq">Сбросить</button></div>') +
          '</div>' +
          (S.cart.length ? '<div class="mx-cta"><button class="pf-btn pf-btn--w pf-btn--two" data-a="toorder"><span>Перейти к заказу</span><small>Товаров: ' + qtyOf(S.cart) + ' · ' + rub(sum(S.cart)) + '</small></button></div>' : '');
      },
      mount(el) { el.classList.toggle('has-cta', S.cart.length > 0); }
    },

    coin: {
      render(p) {
        const c = byId(p.id), inc = inCart(c.id), fav = S.fav.has(c.id);
        const slides = [coin(c, 'rev'), coin(c, 'obv'), '<div class="pf-capsule">' + coin(c, 'rev') + '</div>'];
        return head(c.name, { right: '<button class="pf-hb' + (fav ? ' is-fav' : '') + '" data-a="fav" data-id="' + c.id + '" aria-label="В избранное">' + (fav ? ic.heartF : ic.heart) + '</button>' }) +
          '<div class="mx-body">' +
          '<div class="pf-gal"><div class="pf-gal-track" data-hscroll="snap" data-gal>' + slides.map(s => '<div class="pf-slide">' + s + '</div>').join('') + '</div>' +
          '<div class="pf-dots">' + slides.map((_, i) => '<button data-a="slide" data-i="' + i + '" aria-label="Фото ' + (i + 1) + '"' + (i === 0 ? ' class="is-on"' : '') + '></button>').join('') + '</div>' +
          '<div class="pf-gal-note"><span>Реверс</span></div></div>' +
          '<div class="pf-pad">' +
          '<div class="pf-tags"><span>' + stockName(c) + '</span><span>' + metalName(c) + '</span><span>' + c.year + '</span></div>' +
          '<h3 class="pf-title">' + c.name + ' ' + c.w + '</h3>' +
          '<p class="pf-sub">Инвестиционная монета · Банк России</p>' +
          '<div class="pf-price"><small>Цена партнёра</small><b>' + rub(c.price) + '</b><span>Наценку для клиента задаёте в заказе</span></div>' +
          '<dl class="pf-specs">' +
          [['Металл', metalName(c)], ['Масса чистого металла', c.w], ['Диаметр', c.d], ['Номинал', c.nom + ' ₽'], ['Тираж', c.tir], ['Монетный двор', c.metal === 'au' ? 'ММД' : 'СПМД']].map(([k, v]) => '<div><dt>' + k + '</dt><dd>' + v + '</dd></div>').join('') +
          '</dl>' +
          (c.stock === 'ord' ? '<div class="pf-note">' + ic.info + '<span>Под заказ: срок поставки 7–10 рабочих дней после подтверждения партнёром.</span></div>' : '') +
          '</div></div>' +
          '<div class="mx-cta">' + (inc
            ? '<div class="pf-cta2"><div class="pf-qty"><button data-a="cq" data-id="' + c.id + '" data-d="-1" aria-label="Меньше">' + ic.minus + '</button><b>' + inc.qty + '</b><button data-a="cq" data-id="' + c.id + '" data-d="1" aria-label="Больше">' + ic.plus + '</button></div>' +
              '<button class="pf-btn pf-btn--w pf-btn--two" data-a="toorder"><span>Перейти к заказу</span><small>Товаров: ' + qtyOf(S.cart) + '</small></button></div>'
            : '<button class="pf-btn pf-btn--w" data-a="add" data-id="' + c.id + '">Добавить к заказу</button>') + '</div>';
      },
      mount(el) {
        el.classList.add('has-cta');
        const tr = el.querySelector('[data-gal]'), dots = el.querySelectorAll('.pf-dots button'), note = el.querySelector('.pf-gal-note span');
        const sync = () => {
          const i = Math.round(tr.scrollLeft / tr.clientWidth);
          dots.forEach((d, k) => d.classList.toggle('is-on', k === i));
          note.textContent = ['Реверс', 'Аверс', 'В капсуле'][i] || '';
        };
        tr.addEventListener('scroll', sync, { passive: true });
        sync();
      }
    },

    orders: {
      render() {
        const act = S.orders.filter(o => o.status !== 'done'), arch = S.orders.filter(o => o.status === 'done');
        let h = '<header class="pf-top"><div><small>Кабинет партнёра</small><h1>Заказы</h1></div></header><div class="mx-body"><div class="pf-pad">' +
          '<div class="pf-seg"><button class="' + (S.seg === 'active' ? 'is-on' : '') + '" data-a="seg" data-k="active">Активные</button><button class="' + (S.seg === 'arch' ? 'is-on' : '') + '" data-a="seg" data-k="arch">Архив</button><i style="transform:translateX(' + (S.seg === 'active' ? 0 : 100) + '%)"></i></div>';
        if (S.seg === 'active') {
          if (S.cart.length) {
            h += '<section class="pf-box pf-box--draft"><button class="pf-box-h" data-a="toggle">' +
              '<span class="pf-status pf-status--new">' + ic.check + 'Создан</span><div class="pf-box-t"><b>Новый заказ</b><span>Товаров: ' + qtyOf(S.cart) + ' · ' + rub(sum(S.cart)) + '</span></div><i class="pf-chev' + (S.cartOpen ? ' is-open' : '') + '">' + ic.chev + '</i></button>';
            if (S.cartOpen) {
              h += '<div class="pf-box-b">' + S.cart.map((it, i) => itemBlock(it, i, true)).join('<hr>') +
                '<div class="pf-row pf-row--total"><span>Сумма к оплате</span><b>' + rub(sum(S.cart)) + '</b></div>' +
                '<button class="pf-btn pf-btn--w" data-a="checkout">Оформить заказ</button>' +
                '<button class="pf-btn pf-btn--g" data-a="delorder">' + ic.trash + 'Удалить заказ</button></div>';
            }
            h += '</section>';
          } else {
            h += '<div class="pf-hint"><b>Соберите новый заказ</b><span>Добавьте монеты на витрине — они появятся здесь с наценкой и количеством.</span><button class="pf-btn pf-btn--g" data-tab="shop">На витрину</button></div>';
          }
          h += act.map(o => orderRow(o)).join('');
        } else {
          h += arch.length ? arch.map(o => orderRow(o)).join('') : '<div class="pf-empty"><b>Архив пуст</b></div>';
        }
        return h + '</div></div>';
      }
    },

    buyer: {
      tabs: false,
      render() {
        const b = S.buyer, ok = b.role && (b.role === 'ПФМ / ПМ' || b.name.trim().length > 2);
        const sug = b.role !== 'ПФМ / ПМ' ? CLIENTS.filter(n => b.name && n.toLowerCase().includes(b.name.toLowerCase()) && n !== b.name).slice(0, 3) : [];
        return head('Покупатель') + '<div class="mx-body"><div class="pf-pad">' +
          '<section class="pf-box"><h4>Покупатель</h4>' +
          ['Клиент', 'ПФМ / ПМ'].map(r => '<button class="pf-radio' + (b.role === r ? ' is-on' : '') + '" data-a="role" data-r="' + r + '"><i></i>' + r + '</button>').join('') + '</section>' +
          (b.role === 'ПФМ / ПМ'
            ? '<section class="pf-box"><h4>Покупатель</h4><div class="pf-me"><span class="pf-ava">КБ</span><div><b>Белянский Константин К.</b><span>ПФМ · покупка на себя</span></div></div></section>'
            : '<section class="pf-box"><h4>Клиент</h4><label class="pf-input"><input placeholder="ФИО клиента" value="' + esc(b.name) + '" data-in="client" aria-label="ФИО клиента"' + (b.role ? '' : ' disabled') + '></label>' +
              (b.role ? '<div class="pf-sug">' + (sug.length ? sug : (!b.name ? CLIENTS.slice(0, 3) : [])).map(n => '<button data-a="pick" data-n="' + esc(n) + '"><span class="pf-ava pf-ava--s">' + n.split(' ').slice(0, 2).map(w => w[0]).join('') + '</span>' + n + '</button>').join('') + '</div>' : '<p class="pf-muted">Сначала выберите, кто покупатель</p>') +
              '</section>') +
          '</div></div>' +
          '<div class="mx-cta"><button class="pf-btn pf-btn--w" data-a="tocon"' + (ok ? '' : ' disabled') + '>Далее</button></div>';
      },
      mount(el) { el.classList.add('has-cta'); }
    },

    confirm: {
      tabs: false,
      render() {
        const b = S.buyer, c = S.confirm;
        const who = b.role === 'ПФМ / ПМ' ? 'Белянский Константин К.' : b.name;
        return head('Подтверждение') + '<div class="mx-body"><div class="pf-pad">' +
          '<section class="pf-box"><h4>Доставка</h4><div class="pf-kv"><small>Получатель</small><b>' + esc(who) + '</b></div><div class="pf-kv"><small>Способ</small><b>Курьер партнёра, хранилище АМА</b></div></section>' +
          '<section class="pf-box"><h4>Товары к заказу</h4><div class="pf-kv"><small>ФИО клиента</small><b>' + esc(who) + '</b></div><div class="pf-kv"><small>Дата и время создания</small><b>23 дек, 13:00</b></div><hr>' +
          S.cart.map((it, i) => itemBlock(it, i, false)).join('<hr>') +
          '<hr><div class="pf-row pf-row--total"><span>Сумма к оплате</span><b>' + rub(sum(S.cart)) + '</b></div>' +
          '<button class="pf-btn pf-btn--g" data-a="edit">Редактировать</button></section>' +
          '<label class="pf-area"><textarea maxlength="300" placeholder="Комментарий для партнёра" data-in="comment">' + esc(c.comment) + '</textarea><small data-cnt>' + c.comment.length + '/300</small></label>' +
          '<button class="pf-check' + (c.ok ? ' is-on' : '') + '" data-a="agree"><i>' + ic.check + '</i>Подтверждаю корректность заказа</button>' +
          '</div></div>' +
          '<div class="mx-cta"><button class="pf-btn pf-btn--w" data-a="send"' + (c.ok ? '' : ' disabled') + '>Отправить заказ</button></div>';
      },
      mount(el) { el.classList.add('has-cta'); }
    },

    sent: {
      tabs: false,
      render(p) {
        return '<header class="pf-head"><span class="pf-hb"></span><h2>Согласование заказа</h2><span class="pf-hb"></span></header><div class="mx-body"><div class="pf-pad">' +
          '<div class="pf-done"><span class="pf-done-i">' + ic.check + '</span><b>Заказ ' + p.id + ' отправлен партнёру</b><span>Обычно подтверждение занимает несколько минут</span></div>' +
          '<div class="pf-note pf-note--big">' + ic.info + '<div><b>Пока ждём — попросите клиента</b><span>отправить в чат консьержу АМА:</span><ul><li>ФИО</li><li>Скан паспорта (разворот с фото и страница регистрации)</li><li>Номер телефона</li><li>Адрес доставки: город, дом и квартира</li></ul></div></div>' +
          '</div></div><div class="mx-cta"><button class="pf-btn pf-btn--w" data-a="toorderpage" data-id="' + p.id + '">Перейти к заказу</button></div>';
      },
      mount(el) { el.classList.add('has-cta'); }
    },

    order: {
      tabs: false,
      render(p) {
        const o = orderById(p.id), st = ST[o.status];
        let h = head('Заказ ' + o.id) + '<div class="mx-body"><div class="pf-pad">' + chip(o) +
          '<ol class="pf-track">' + STEPS.map((t, i) => '<li class="' + (i < st.step || o.status === 'done' ? 'is-done' : i === st.step ? 'is-cur' : '') + '"><i>' + (i < st.step || o.status === 'done' ? ic.check : '') + '</i><span>' + t + '</span></li>').join('') + '</ol>';
        if (o.status === 'approve' || o.status === 'paycheck') {
          h += '<div class="pf-wait"><span class="mx-spin"></span><div><b>' + (o.status === 'approve' ? 'Партнёр проверяет заказ' : 'Партнёр проверяет оплату') + '</b><span>Мы пришлём уведомление, как только будет ответ</span></div></div>';
        }
        if (o.status === 'delivery') {
          h += '<div class="pf-note pf-note--big">' + ic.info + '<div><b>Отправьте оригиналы документов</b><span>Клиент подписывает договор, вы отправляете его партнёру: АО «Социальная платформа», Москва, Пресненская наб., 12, башня «Восток», 56 этаж, офис 8. Контакт: Климов Евгений, +7 495 269-69-99.</span></div></div>';
        }
        if (o.status === 'done') {
          h += '<div class="pf-done pf-done--inline"><span class="pf-done-i">' + ic.check + '</span><b>Сделка закрыта</b><span>Монеты переданы клиенту, документы у партнёра</span></div>';
        }
        if (o.status !== 'approve') {
          h += '<h4 class="pf-h">Оплата</h4><button class="pf-filebox" data-a="invoice">' + ic.file + '<span>Счёт на оплату.pdf</span><small>' + rub(sum(o.items)) + '</small></button>';
          h += '<h4 class="pf-h">Платёжное поручение' + (o.status === 'pay' ? ' <em>*</em>' : '') + '</h4>';
          if (o.file) h += '<div class="pf-filebox">' + ic.file + '<span>' + o.file + '</span>' + (o.status === 'pay' ? '<button class="pf-x" data-a="unfile" data-id="' + o.id + '" aria-label="Удалить файл">' + ic.trash + '</button>' : '<small>Загружено</small>') + '</div>';
          else if (S.upload) h += '<div class="pf-drop is-load"><span class="mx-spin"></span><span>Загружаю… ' + S.upload + '%</span><i style="width:' + S.upload + '%"></i></div>';
          else h += '<button class="pf-drop" data-a="upload" data-id="' + o.id + '">' + ic.cloud + '<span>Нажмите, чтобы загрузить платёжное поручение</span><small>PDF, JPG до 10 МБ</small></button>';
        }
        h += '<h4 class="pf-h">Данные</h4><section class="pf-box"><h4>Клиент</h4><div class="pf-kv"><small>ФИО</small><b>' + esc(o.client) + '</b></div></section>' +
          '<section class="pf-box"><h4>ПФМ</h4><div class="pf-kv"><small>Автор заказа</small><b>Белянский Константин Константинович</b></div></section>' +
          (o.comment ? '<section class="pf-box"><h4>Комментарий</h4><p class="pf-muted">' + esc(o.comment) + '</p></section>' : '') +
          '<h4 class="pf-h">Товары к заказу (' + o.items.length + ')</h4><section class="pf-box">' + o.items.map((it, i) => itemBlock(it, i, false)).join('<hr>') +
          '<hr><div class="pf-row pf-row--total"><span>Сумма к оплате</span><b>' + rub(sum(o.items)) + '</b></div></section>';
        h += '</div></div>';
        const cta = {
          approve: '<button class="pf-btn pf-btn--w" disabled><span class="mx-spin"></span>Ждём подтверждения</button>',
          pay: '<button class="pf-btn pf-btn--w" data-a="paid" data-id="' + o.id + '"' + (o.file ? '' : ' disabled') + '>Счёт оплачен</button>',
          paycheck: '<button class="pf-btn pf-btn--w" disabled><span class="mx-spin"></span>Проверяем оплату</button>',
          delivery: '<button class="pf-btn pf-btn--w" data-a="docs" data-id="' + o.id + '">Документы отправлены</button>',
          done: '<button class="pf-btn pf-btn--g" data-a="toshop">Новый заказ</button>'
        }[o.status];
        return h + '<div class="mx-cta">' + cta + '</div>';
      },
      mount(el) { el.classList.add('has-cta'); }
    },

    notif: {
      render() {
        return '<header class="pf-top"><div><small>Кабинет партнёра</small><h1>Уведомления</h1></div>' + (unread() ? '<button class="pf-link" data-a="readall">Прочитать все</button>' : '') + '</header><div class="mx-body"><div class="pf-pad">' +
          S.notifs.map((n, i) => '<button class="pf-nt' + (n.unread ? ' is-new' : '') + '" data-a="nt" data-i="' + i + '"><i class="pf-nt-i">' + ic.t_bell + '</i><div><b>' + n.t + '</b><span>' + n.s + '</span><small>' + n.time + '</small></div></button>').join('') +
          '</div></div>';
      }
    },

    fav: {
      render() {
        const list = COINS.filter(c => S.fav.has(c.id));
        return '<header class="pf-top"><div><small>Кабинет партнёра</small><h1>Избранное</h1></div></header><div class="mx-body">' +
          (list.length ? '<div class="pf-grid">' + list.map(card).join('') + '</div>'
            : '<div class="pf-empty"><span class="pf-empty-i">' + ic.heart + '</span><b>Здесь пока пусто</b><span>Отмечайте монеты сердечком, чтобы быстро собирать заказы</span><button class="pf-btn pf-btn--g" data-tab="shop">На витрину</button></div>') + '</div>';
      }
    },

    prof: {
      render() {
        const turnover = S.orders.reduce((s, o) => s + sum(o.items), 0);
        const sw = (k, t, s) => '<button class="pf-sw-row" data-a="sw" data-k="' + k + '"><div><b>' + t + '</b><span>' + s + '</span></div><i class="pf-sw' + (S[k] ? ' is-on' : '') + '"></i></button>';
        return '<header class="pf-top"><div><small>Кабинет партнёра</small><h1>Профиль</h1></div></header><div class="mx-body"><div class="pf-pad">' +
          '<div class="pf-me pf-me--big"><span class="pf-ava">КБ</span><div><b>Белянский Константин</b><span>Партнёр · финансовый менеджер</span></div></div>' +
          '<div class="pf-stats"><div><b>' + S.orders.length + '</b><span>заказов</span></div><div><b>' + (turnover / 1e6).toFixed(1).replace('.', ',') + ' млн</b><span>оборот, ₽</span></div><div><b>3%</b><span>ср. наценка</span></div></div>' +
          '<section class="pf-box">' + sw('push', 'Push-уведомления', 'Статусы заказов и ответы партнёра') + sw('digest', 'Утренняя сводка', 'Курсы металлов в 9:00') + '</section>' +
          '<section class="pf-box"><button class="pf-menu" data-a="support"><span>Консьерж АМА</span>' + ic.right + '</button><button class="pf-menu" data-a="rules"><span>Регламент сделок</span>' + ic.right + '</button></section>' +
          '</div></div>';
      }
    }
  };
  function orderRow(o) {
    return '<button class="pf-box pf-orow" data-a="orderpage" data-id="' + o.id + '">' + chip(o) +
      '<div class="pf-box-t"><b>Заказ ID ' + o.id + '</b><span>' + esc(o.client) + '</span><span>Товаров: ' + qtyOf(o.items) + ' · ' + rub(sum(o.items)) + '</span></div><i class="pf-chev pf-chev--r">' + ic.right + '</i></button>';
  }

  /* ---------- order lifecycle (partner side is simulated) ---------- */
  function later(ms, fn) { setTimeout(() => { fn(); api.refresh(); }, ms); }

  const act = {
    cat: d => { S.cat = d.k; api.refresh(); },
    slide: (d, el) => { const tr = el.closest('.pf-gal').querySelector('[data-gal]'); tr.scrollTo({ left: tr.clientWidth * d.i, behavior: 'smooth' }); },
    clearq: () => { S.q = ''; S.cat = 'all'; api.refresh(); },
    open: d => api.push('coin', { id: d.id }),
    quick: (d, el, a, e) => { e.stopPropagation(); addToCart(d.id); },
    add: d => addToCart(d.id),
    cq: d => { const it = inCart(d.id); it.qty += +d.d; if (it.qty <= 0) S.cart = S.cart.filter(x => x !== it); api.refresh(); },
    fav: d => { S.fav.has(d.id) ? S.fav.delete(d.id) : S.fav.add(d.id); api.toast(S.fav.has(d.id) ? 'Добавлено в избранное' : 'Убрано из избранного'); api.refresh(); },
    toorder: () => { S.seg = 'active'; S.cartOpen = true; api.go('orders', [{ name: 'orders' }]); },
    seg: d => { S.seg = d.k; api.refresh(); },
    toggle: () => { S.cartOpen = !S.cartOpen; api.refresh(); },
    mk: d => { const it = S.cart[d.i]; it.markup = Math.max(0, Math.min(15, it.markup + +d.d)); api.refresh(); },
    qty: d => { const it = S.cart[d.i]; it.qty += +d.d; if (it.qty <= 0) { S.cart.splice(d.i, 1); api.toast('Товар удалён из заказа'); } api.refresh(); },
    rm: d => { S.cart.splice(d.i, 1); api.toast('Товар удалён из заказа'); api.refresh(); },
    delorder: () => api.sheet(() => '<div class="pf-sh"><h3>Удалить заказ?</h3><p>Все товары и наценки из черновика пропадут.</p><button class="pf-btn pf-btn--red" data-a="delyes">Удалить</button><button class="pf-btn pf-btn--g" data-a="sheet-close">Отмена</button></div>'),
    delyes: () => { S.cart = []; api.closeSheet(); api.toast('Заказ удалён'); api.refresh(); },
    checkout: () => { S.buyer = { name: '', role: '' }; S.confirm = { comment: '', ok: false }; api.push('buyer'); },
    role: d => { S.buyer.role = d.r; api.refresh(); if (d.r === 'Клиент') setTimeout(() => { const i = api.top().querySelector('[data-in="client"]'); if (i) i.focus(); }, 30); },
    pick: d => { S.buyer.name = d.n; api.refresh(); },
    tocon: () => api.push('confirm'),
    edit: () => { api.pop(); api.pop(); },
    agree: () => { S.confirm.ok = !S.confirm.ok; api.refresh(); },
    send: () => {
      const id = String(434500 + Math.floor(Math.random() * 90));
      const o = { id, status: 'approve', client: S.buyer.role === 'ПФМ / ПМ' ? 'Белянский Константин К.' : S.buyer.name, role: S.buyer.role, created: 'Сегодня, 13:00', items: S.cart.map(x => ({ ...x })), file: null, comment: S.confirm.comment };
      S.orders.unshift(o); S.cart = [];
      api.reset('orders', [{ name: 'orders' }, { name: 'sent', p: { id } }]);
      later(4200, () => { o.status = 'pay'; notify('Партнёр подтвердил заказ ' + id, 'Счёт сформирован — можно передавать клиенту'); api.toast('Партнёр подтвердил заказ ' + id); });
    },
    toorderpage: d => { api.reset('orders', [{ name: 'orders' }, { name: 'order', p: { id: d.id } }]); },
    orderpage: d => api.push('order', { id: d.id }),
    invoice: () => api.toast('Счёт на оплату скачан'),
    upload: d => {
      const o = orderById(d.id); S.upload = 8; api.refresh();
      const tick = () => { S.upload = Math.min(100, S.upload + 23); if (S.upload >= 100) { S.upload = 0; o.file = 'ПП_' + o.client.split(' ')[0] + '.pdf'; api.toast('Платёжное поручение загружено'); } else setTimeout(tick, 220); api.refresh(); };
      setTimeout(tick, 220);
    },
    unfile: d => { orderById(d.id).file = null; api.refresh(); },
    paid: d => { const o = orderById(d.id); o.status = 'paycheck'; api.refresh(); later(3200, () => { o.status = 'delivery'; notify('Оплата по заказу ' + o.id + ' получена', 'Партнёр передал монеты в доставку'); api.toast('Оплата получена — заказ в доставке'); }); },
    docs: d => api.sheet(() => '<div class="pf-sh"><h3>Документы отправлены?</h3><p>Подтвердите, что оригиналы договора переданы курьером партнёру. Заказ перейдёт в архив.</p><button class="pf-btn pf-btn--w" data-a="docsyes" data-id="' + d.id + '">Да, отправлены</button><button class="pf-btn pf-btn--g" data-a="sheet-close">Ещё нет</button></div>'),
    docsyes: d => { const o = orderById(d.id); o.status = 'done'; api.closeSheet(); notify('Заказ ' + o.id + ' завершён', 'Документы получены партнёром'); api.refresh(); },
    toshop: () => api.go('shop', [{ name: 'shop' }]),
    readall: () => { S.notifs.forEach(n => n.unread = false); api.refresh(); },
    nt: d => { const n = S.notifs[d.i]; n.unread = false; const m = n.t.match(/\d{6}/); if (m && orderById(m[0])) api.go('orders', [{ name: 'orders' }, { name: 'order', p: { id: m[0] } }]); else api.refresh(); },
    sw: d => { S[d.k] = !S[d.k]; api.refresh(); },
    support: () => api.sheet(() => '<div class="pf-sh"><h3>Консьерж АМА</h3><p>На связи 24/7. Поможем с документами клиента и логистикой.</p><div class="pf-kv"><small>Телефон</small><b>+7 495 000-00-00</b></div><div class="pf-kv"><small>Чат</small><b>@ama_concierge</b></div><button class="pf-btn pf-btn--w" data-a="sheet-close">Понятно</button></div>'),
    rules: () => api.sheet(() => '<div class="pf-sh"><h3>Регламент сделок</h3><ol class="pf-ol"><li>Партнёр подтверждает заказ в течение 15 минут в рабочее время.</li><li>Клиент оплачивает счёт в течение 3 банковских дней.</li><li>Наценка ПФМ — от 0 до 15%, фиксируется в момент отправки.</li><li>Оригиналы документов отправляются партнёру после доставки.</li></ol><button class="pf-btn pf-btn--w" data-a="sheet-close">Понятно</button></div>')
  };
  function addToCart(id) {
    const it = inCart(id);
    if (it) it.qty++; else S.cart.push({ id, qty: 1, markup: 3 });
    api.toast('Добавлено в заказ · ' + byId(id).name);
    api.refresh();
  }

  const tabs = [
    { id: 'shop', root: 'shop', t: 'Витрина', i: 't_shop' },
    { id: 'orders', root: 'orders', t: 'Заказы', i: 't_orders' },
    { id: 'notif', root: 'notif', t: 'Уведомления', i: 't_bell' },
    { id: 'fav', root: 'fav', t: 'Избранное', i: 't_fav' },
    { id: 'prof', root: 'prof', t: 'Профиль', i: 't_prof' }
  ];
  const api = MX(view, {
    w: 375, cls: 'pf', tab: 'shop', tabs, screens, act,
    tabbar: cur => tabs.map(t => {
      const badge = t.id === 'orders' ? (S.cart.length ? qtyOf(S.cart) : 0) : t.id === 'notif' ? unread() : 0;
      return '<button class="mx-tab' + (t.id === cur ? ' is-on' : '') + '" data-tab="' + t.id + '">' + ic[t.i] + (badge ? '<span class="mx-badge">' + badge + '</span>' : '') + t.t + '</button>';
    }).join(''),
    onInput(el) {
      const k = el.dataset.in;
      if (k === 'q') {
        S.q = el.value;
        const pos = el.selectionStart; api.refresh();
        const n = api.top().querySelector('[data-in="q"]'); if (n) { n.focus(); n.setSelectionRange(pos, pos); }
      } else if (k === 'client') {
        S.buyer.name = el.value;
        const pos = el.selectionStart; api.refresh();
        const n = api.top().querySelector('[data-in="client"]'); if (n) { n.focus(); n.setSelectionRange(pos, pos); }
      } else if (k === 'comment') {
        S.confirm.comment = el.value;
        const c = el.parentNode.querySelector('[data-cnt]'); if (c) c.textContent = el.value.length + '/300';
      }
    }
  });
})();
