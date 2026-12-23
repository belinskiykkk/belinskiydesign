/* PFM partner cabinet (AMA) — coin exchange.
   Live prototype that follows the Figma screens one-to-one:
   sticky header, collapsible order cards, swipeable coin photos, real inputs. */
(function () {
  const view = document.querySelector('[data-mx="pfm"]');
  if (!view || !window.MX) return;
  const BASE = (document.body.dataset.base || '') + 'assets/pfm/';
  const IMG = { rev: BASE + 'coin-reverse.webp', obv: BASE + 'coin-obverse.webp' };

  /* ---------- helpers ---------- */
  const num = n => Math.round(n).toLocaleString('ru-RU');
  const rub = n => num(n) + '\u00A0₽';
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const ic = {
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12H5M11 6l-6 6 6 6"/></svg>',
    chev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>',
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
    minus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5 12h14"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M6 12.5l4 4 8-9"/></svg>',
    okc: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="currentColor"/><path d="M7.5 12.3l3 3 6-6.3" fill="none" stroke="var(--okc-ink,#fff)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    clock: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="currentColor"/><path d="M12 7v5.2l3.2 2" fill="none" stroke="var(--okc-ink,#fff)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    trash: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M9 3h6l1 2h4v2H4V5h4zM6 9h12l-1 11a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2z"/></svg>',
    file: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 2h8l5 5v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm7 1.5V8h4.5z"/></svg>',
    cloud: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6.5 19a4.5 4.5 0 0 1-.9-8.9A6.5 6.5 0 0 1 18.3 9 5 5 0 0 1 17.5 19H13v-4.2l1.6 1.6 1.4-1.4-4-4-4 4 1.4 1.4 1.6-1.6V19z"/></svg>',
    info: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 1 0 20 10 10 0 0 1 0-20zm-1.2 8.2v7.3h2.4v-7.3zM12 5.8a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z"/></svg>',
    cart: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M2 3h3l2.6 11.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 1.9-1.5L21 7H6.6L6.1 5H2zM10 21.5a1.7 1.7 0 1 0 0-3.4 1.7 1.7 0 0 0 0 3.4zm7.5 0a1.7 1.7 0 1 0 0-3.4 1.7 1.7 0 0 0 0 3.4z"/></svg>',
    mark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M7 3.5h10a1 1 0 0 1 1 1V20l-6-4-6 4V4.5a1 1 0 0 1 1-1z"/></svg>',
    markF: '<svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M7 3.5h10a1 1 0 0 1 1 1V20l-6-4-6 4V4.5a1 1 0 0 1 1-1z"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    t_shop: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 2.5h12A2.5 2.5 0 0 1 20.5 5v11h-17V5A2.5 2.5 0 0 1 6 2.5zM3.5 17.5h17V19a2.5 2.5 0 0 1-2.5 2.5H6A2.5 2.5 0 0 1 3.5 19z"/></svg>',
    t_orders: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M9 2.5h6A2 2 0 0 1 17 4.5V6h3a2 2 0 0 1 2 2v3.5H2V8a2 2 0 0 1 2-2h3V4.5a2 2 0 0 1 2-2zm0 2V6h6V4.5zM2 13h8.5v1.8h3V13H22v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2z"/></svg>',
    t_bell: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a6.5 6.5 0 0 1 6.5 6.5v4.3l2 4.2h-17l2-4.2V8.5A6.5 6.5 0 0 1 12 2zm-3 16.5h6a3 3 0 0 1-6 0z"/></svg>',
    t_fav: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6.5 2h11a1.5 1.5 0 0 1 1.5 1.5V22l-7-4.6L5 22V3.5A1.5 1.5 0 0 1 6.5 2z"/></svg>',
    t_prof: '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="7.5" r="4.5"/><path d="M3 21.5a9 9 0 0 1 18 0z"/></svg>'
  };

  /* ---------- data ---------- */
  const P = {
    ag:  { short: 'Георгий Победоносец серебро', full: 'Георгий Победоносец 35 грамм Серебро 2025-2026 год', cat: 'Украшения', price: 132900, year: '2025-2026 год' },
    au:  { short: 'Георгий Победоносец золото',  full: 'Георгий Победоносец 7,78 грамм Золото 2025-2026 год', cat: 'Инвестиционные', price: 132900, year: '2025-2026 год' },
    ag3: { short: 'Георгий Победоносец серебро', full: 'Георгий Победоносец 31,1 грамм Серебро 2026 год', cat: 'Украшения', price: 15000, year: '2026 год' },
    au2: { short: 'Георгий Победоносец золото',  full: 'Георгий Победоносец 15,55 грамм Золото 2026 год', cat: 'Инвестиционные', price: 264500, year: '2026 год' }
  };
  const PIDS = Object.keys(P);
  const CLIENT = 'Иванов Иван Иванович', PFM = 'Белянский Константин Константинович';

  const S = {
    pick: { ag: { qty: 3, mk: 3 }, au: { qty: 3, mk: 3 }, ag3: { qty: 1, mk: 3 }, au2: { qty: 1, mk: 3 } },
    descOpen: false, fav: new Set(['ag3']), seg: 'active',
    draft: { id: '434535', open: true, items: [{ id: 'au', qty: 3, mk: 3 }] },
    other: { id: '434219', open: false, items: [{ id: 'au2', qty: 2, mk: 3 }] },
    buyer: { role: '', name: '' },
    sent: null,                       // the order after «Отправить заказ»
    archive: [],
    upload: 0, notifs: []
  };
  const line = it => P[it.id].price * (1 + it.mk / 100) * it.qty;
  const total = items => items.reduce((s, it) => s + line(it), 0);
  const nItems = () => S.draft.items.length;
  const unread = () => S.notifs.filter(n => n.unread).length;
  const notify = (t, s) => S.notifs.unshift({ t, s, time: 'Только что', unread: true });
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  /* ---------- shared pieces ---------- */
  const head = (title, o = {}) => '<header class="pf-head">' +
    (o.back === false ? '<span class="pf-hb"></span>' : '<button class="pf-hb" data-a="back" aria-label="Назад">' + (o.arrow ? ic.arrow : ic.back) + '</button>') +
    '<h2>' + title + (o.icon || '') + '</h2><span class="pf-hb"></span></header>';
  const coinImg = (side, cls) => '<img class="' + (cls || 'pf-coin') + '" src="' + IMG[side] + '" alt="" draggable="false">';
  const thumb = () => '<span class="pf-thumb">' + coinImg('rev') + '</span>';
  const field = (label, val, key) => key
    ? '<label class="pf-field is-edit"><small>' + label + '</small><input inputmode="numeric" value="' + esc(val) + '" data-in="' + key + '" aria-label="' + label + '"></label>'
    : '<div class="pf-field"><small>' + label + '</small><b>' + val + '</b></div>';
  const stepper = (label, val, key, act, d) =>
    '<div class="pf-step"><button class="pf-round" data-a="' + act + '" ' + d + ' data-d="-1" aria-label="Меньше">' + ic.minus + '</button>' +
    field(label, val, key) +
    '<button class="pf-round" data-a="' + act + '" ' + d + ' data-d="1" aria-label="Больше">' + ic.plus + '</button></div>';
  const btn = (t, a, o = {}) => '<button class="pf-btn' + (o.cls ? ' ' + o.cls : '') + '" ' + (a ? 'data-a="' + a + '" ' : '') + (o.attr || '') + (o.off ? ' disabled' : '') + '>' + t + '</button>';
  const info = (html, cls) => '<div class="pf-info' + (cls ? ' ' + cls : '') + '"><i>' + ic.info + '</i><div>' + html + '</div></div>';
  const STATUS = {
    created:  { t: 'Создан', cls: 'w', icon: ic.okc },
    approve:  { t: 'Ожидание подтверждения', cls: 'g', icon: ic.clock },
    pay:      { t: 'Ожидание оплаты', cls: 'g', icon: ic.clock },
    delivery: { t: 'В доставке', cls: 'g', icon: ic.clock },
    docs:     { t: 'Документы отправлены', cls: 'ok', icon: ic.okc }
  };
  const chip = st => '<span class="pf-chip pf-chip--' + STATUS[st].cls + '">' + STATUS[st].icon + STATUS[st].t + '</span>';

  /* item block in an editable order card */
  function editItem(o, it, i) {
    const p = P[it.id], d = 'data-o="' + o.id + '" data-i="' + i + '"';
    return '<div class="pf-item"><h5>Товар ' + (i + 1) + '</h5>' +
      '<div class="pf-item-h">' + thumb() + '<div><b>' + p.short + '</b><strong>' + rub(p.price) + '</strong><small>' + p.year + '</small></div></div>' +
      field('Цена', num(p.price)) +
      stepper('Наценка, %', it.mk + '%', 'mk-' + o.id + '-' + i, 'mk', d) +
      stepper('Количество', it.qty, 'qty-' + o.id + '-' + i, 'qty', d) +
      '<div class="pf-row"><span>Итого Товар ' + (i + 1) + '</span><b>' + rub(line(it)) + '</b></div>' +
      '<div class="pf-item-a">' + btn('Посмотреть товар', 'open', { cls: 'pf-btn--w', attr: 'data-id="' + it.id + '"' }) +
      '<button class="pf-round pf-round--f" data-a="rm" ' + d + ' aria-label="Удалить товар">' + ic.trash + '</button></div></div>';
  }
  /* item block in read-only lists */
  function roItem(it, i, view) {
    const p = P[it.id];
    return '<div class="pf-item"><h5>Товар ' + (i + 1) + '</h5>' +
      '<div class="pf-item-h">' + thumb() + '<div><b>' + p.short + '</b><strong>' + rub(p.price) + '</strong><small>' + p.year + '</small></div></div>' +
      '<div class="pf-kv2"><div><small>Количество, шт</small><b>' + it.qty + '</b></div><div><small>Наценка, %</small><b>' + it.mk + '%</b></div></div>' +
      '<div class="pf-kv"><small>Цена закупки</small><b>' + rub(p.price * it.qty) + '</b></div>' +
      (view ? btn('Посмотреть товар', 'open', { cls: 'pf-btn--w', attr: 'data-id="' + it.id + '"' }) : '') + '</div>';
  }
  const totals = items => items.map((it, i) => '<div class="pf-row"><span>Итого Товар ' + (i + 1) + '</span><b>' + rub(line(it)) + '</b></div>').join('') +
    '<div class="pf-row"><span>Сумма к оплате</span><b>' + rub(total(items)) + '</b></div>';

  function orderCard(o) {
    let h = '<section class="pf-acc' + (o.open ? ' is-open' : '') + '">' +
      '<button class="pf-acc-h" data-a="acc" data-o="' + o.id + '" aria-expanded="' + o.open + '">' + chip('created') +
      '<b>Заказ ID ' + o.id + '</b><small>Отредактирован: 23.12.26 ' + (o === S.draft ? '13:00' : '10:24') + '</small><i class="pf-acc-c">' + ic.chev + '</i></button>' +
      '<div class="pf-acc-b"><div class="pf-acc-in">';
    if (o.items.length) {
      h += o.items.map((it, i) => editItem(o, it, i)).join('<hr>') + '<hr>' +
        '<div class="pf-row"><span>Сумма к оплате</span><b>' + rub(total(o.items)) + '</b></div>' +
        btn('Оформить заказ', 'checkout', { cls: 'pf-btn--w', attr: 'data-o="' + o.id + '"' }) +
        btn(ic.trash + 'Удалить заказ', 'delorder', { cls: 'pf-btn--d', attr: 'data-o="' + o.id + '"' });
    } else {
      h += '<p class="pf-mut">В заказе нет товаров</p>' + btn('Перейти на витрину', 'toshop', { cls: 'pf-btn--d' });
    }
    return h + '</div></div></section>';
  }
  const orderById = id => [S.draft, S.other].find(o => o.id === id);

  /* ---------- screens ---------- */
  const screens = {
    shop: {
      render() {
        return '<header class="pf-head pf-head--t"><span class="pf-hb"></span><h2>Витрина</h2><span class="pf-hb"></span></header><div class="mx-body"><div class="pf-pad">' +
          '<div class="pf-list">' + PIDS.map(id => prodCard(id)).join('') + '</div></div></div>';
      }
    },

    coin: {
      render(p) {
        const id = p.id, pr = P[id], st = S.pick[id], inOrder = S.draft.items.some(it => it.id === id);
        const sims = PIDS.filter(k => k !== id);
        return head(pr.full) + '<div class="mx-body">' +
          '<div class="pf-pad">' +
          '<div class="pf-gal"><div class="pf-gal-track" data-hscroll="snap" data-gal>' +
            '<div class="pf-slide">' + coinImg('rev') + '</div><div class="pf-slide">' + coinImg('obv') + '</div></div>' +
            '<div class="pf-dots" data-gdots><button data-a="slide" data-i="0" class="is-on" aria-label="Реверс"></button><button data-a="slide" data-i="1" aria-label="Аверс"></button></div>' +
            '<div class="pf-gal-bar"><span>' + ic.cart + '</span>Заказ от 500 000 до 999 999₽</div></div>' +
          '<div class="pf-tags"><span>Под заказ</span><span>' + pr.cat + '</span></div>' +
          '<div><h1 class="pf-title">' + pr.full + '</h1><p class="pf-mut">' + pr.cat + '</p></div>' +
          field('Цена, ₽', num(pr.price)) +
          stepper('Наценка, %', st.mk + '%', 'cmk-' + id, 'cmk', 'data-id="' + id + '"') +
          stepper('Количество', st.qty, 'cqty-' + id, 'cqty', 'data-id="' + id + '"') +
          '<p class="pf-sum">Итого: <b>' + rub(pr.price * (1 + st.mk / 100) * st.qty) + '</b></p><hr>' +
          info('<p>Минимальная сумма заказа — 500 тыс. руб., серебряные монеты отпускаются в брикетах по 50 штук минимум, при учёте соблюдения минимальной суммы заказа.</p><p>Для оформления заказа от 500 тыс. до 1 млн руб. воспользуйтесь соответствующей карточкой товара на витрине.</p>') +
          '<hr><h3 class="pf-h">Описание</h3>' +
          '<div class="pf-desc' + (S.descOpen ? ' is-open' : '') + '"><p>Золотые монеты с 2006–2024 года производитель выпускал без сертификатов, с 2025–2026 года производитель выпускает монеты с сертификатом подлинности. Каждая монета упакована в защитную капсулу, хранение — в хранилище партнёра до момента выдачи клиенту.</p></div>' +
          '<button class="pf-more" data-a="desc">' + (S.descOpen ? 'Свернуть' : 'Показать полностью') + '</button>' +
          '<div class="pf-kv"><small>Минимальный размер наценки:</small><b>3%</b></div><hr>' +
          '<h3 class="pf-h">Похожие продукты</h3></div>' +
          '<div class="pf-sim" data-hscroll="snap" data-gap="12" data-sim>' + sims.map(k => prodCard(k, true)).join('') + '</div>' +
          '<div class="pf-dots pf-dots--d" data-sdots>' + sims.map((_, i) => '<i' + (i === 0 ? ' class="is-on"' : '') + '></i>').join('') + '</div>' +
          '</div>' +
          '<div class="mx-cta">' + (inOrder
            ? btn('<span>Перейти к заказу</span><small>Товаров: ' + nItems() + '</small>', 'toorder', { cls: 'pf-btn--w pf-btn--two' })
            : btn('Добавить к заказу', 'add', { cls: 'pf-btn--w', attr: 'data-id="' + id + '"' })) + '</div>';
      },
      mount(el) {
        el.classList.add('has-cta');
        const tr = el.querySelector('[data-gal]'), gd = el.querySelectorAll('[data-gdots] button');
        tr.addEventListener('scroll', () => { const i = Math.round(tr.scrollLeft / tr.clientWidth); gd.forEach((d, k) => d.classList.toggle('is-on', k === i)); }, { passive: true });
        const sm = el.querySelector('[data-sim]'), sd = el.querySelectorAll('[data-sdots] i');
        sm.addEventListener('scroll', () => {
          const w = sm.firstElementChild.offsetWidth + 12;
          const i = sm.scrollLeft + sm.clientWidth >= sm.scrollWidth - 4 ? sd.length - 1 : Math.round(sm.scrollLeft / w);
          sd.forEach((d, k) => d.classList.toggle('is-on', k === i));
        }, { passive: true });
      }
    },

    orders: {
      render() {
        const seg = '<div class="pf-seg"><button class="' + (S.seg === 'active' ? 'is-on' : '') + '" data-a="seg" data-k="active">Активные</button><button class="' + (S.seg === 'arch' ? 'is-on' : '') + '" data-a="seg" data-k="arch">Архив</button><i style="transform:translateX(' + (S.seg === 'active' ? 0 : 100) + '%)"></i></div>';
        let h = head('Заказы', { back: false }) + '<div class="mx-body"><div class="pf-pad">' + seg;
        if (S.seg === 'active') {
          h += orderCard(S.other) + orderCard(S.draft);
          if (S.sent) h += '<button class="pf-card pf-orow" data-a="orderpage">' + chip(S.sent.status) + '<b>Заказ ID ' + S.sent.id + '</b><small>' + esc(S.sent.client) + ' · ' + rub(total(S.sent.items)) + '</small><i class="pf-acc-c pf-acc-c--r">' + ic.chev + '</i></button>';
        } else {
          h += S.archive.length
            ? S.archive.map(o => '<div class="pf-card pf-orow">' + chip('docs') + '<b>Заказ ID ' + o.id + '</b><small>' + esc(o.client) + ' · ' + rub(total(o.items)) + '</small></div>').join('')
            : '<div class="pf-empty"><b>В архиве пока пусто</b><span>Сюда попадут заказы после отправки документов</span></div>';
        }
        return h + '</div></div>';
      }
    },

    buyer: {
      render() {
        const b = S.buyer, ok = b.role && b.name.trim().length > 2;
        return head('Покупатель') + '<div class="mx-body"><div class="pf-pad">' +
          '<section class="pf-card"><h4>Клиент</h4><label class="pf-input' + (b.role === 'pfm' ? ' is-off' : '') + '"><input placeholder="Имя клиента" value="' + esc(b.name) + '" data-in="client" data-keep aria-label="Имя клиента"' + (b.role === 'pfm' ? ' disabled' : '') + '></label></section>' +
          '<section class="pf-card"><h4>Покупатель</h4>' +
          [['client', 'Клиент'], ['pfm', 'ПФМ / ПМ']].map(([k, t]) => '<button class="pf-radio' + (b.role === k ? ' is-on' : '') + '" data-a="role" data-r="' + k + '" role="radio" aria-checked="' + (b.role === k) + '"><i></i>' + t + '</button>').join('') +
          '</section></div></div>' +
          '<div class="mx-cta">' + btn('Далее', 'tocon', { cls: 'pf-btn--w', off: !ok }) + '</div>';
      },
      mount(el) { el.classList.add('has-cta'); }
    },

    confirm: {
      render() {
        const o = S.draft, c = S.conf;
        return head('Подтверждение') + '<div class="mx-body"><div class="pf-pad">' +
          '<section class="pf-card"><h4>Доставка</h4><div class="pf-kv"><small>Получатель</small><b>' + esc(S.buyer.name) + '</b></div></section>' +
          '<section class="pf-card"><h4>Товары к заказу</h4><div class="pf-kv"><small>ФИО клиента</small><b>' + esc(S.buyer.name) + '</b></div>' +
          '<div class="pf-kv"><small>Дата и время создания заказа</small><b>23 дек 13:00</b></div><hr>' +
          o.items.map((it, i) => roItem(it, i)).join('<hr>') + '<hr>' + totals(o.items) +
          btn('Редактировать', 'edit', { cls: 'pf-btn--d' }) + '</section>' +
          comments(c.list) +
          '<button class="pf-check' + (c.ok ? ' is-on' : '') + '" data-a="agree" role="checkbox" aria-checked="' + c.ok + '"><i>' + ic.check + '</i>Подтверждаю корректность заказа</button>' +
          '</div></div>' +
          '<div class="mx-cta">' + btn('Отправить заказ', 'send', { cls: 'pf-btn--w', off: !c.ok }) + '</div>';
      },
      mount(el) { el.classList.add('has-cta'); }
    },

    sent: {
      render() {
        return head('Согласование заказа', { back: false }) + '<div class="mx-body"><div class="pf-pad">' +
          info('<p>Клиенту необходимо направить в чат консьержу АМА следующую информацию:</p><p>— ФИО;<br>— Скан паспорта (разворот с фотографией и страницей регистрации);<br>— Номер телефона;<br>— Адрес доставки: город, дом и квартира.</p>') +
          '</div></div><div class="mx-cta">' + btn('Перейти к заказу', 'orderpage', { cls: 'pf-btn--w' }) + '</div>';
      },
      mount(el) { el.classList.add('has-cta'); }
    },

    order: {
      tabs: false,
      render() {
        const o = S.sent, st = o.status;
        const hIcon = '<span class="pf-hico pf-hico--' + (st === 'docs' ? 'ok' : 'g') + '">' + (st === 'docs' ? ic.okc : ic.clock) + '</span>';
        let h = head('Заказ ID' + o.id, { arrow: true, icon: hIcon }) + '<div class="mx-body"><div class="pf-pad">' + '<div>' + chip(st) + '</div>';
        if (st === 'delivery') h += info('<b>Внимание</b><p>Необходимо отправить подписанный клиентом оригинал документов обратно партнёру по адресу: АО «Социальная платформа», 123112, г. Москва, Пресненская набережная, д. 12, Башня Федерация Восток, 56 этаж, офис 8.</p><p>Телефон: +7 (495) 269-69-99<br>Контактное лицо: Климов Евгений</p><button class="pf-ln" data-a="howto">Инструкция</button>', 'pf-info--blue');
        if (st === 'docs') h += info('<b>Внимание</b><p>Процедура обратной отправки закрывающих документов: получение подписанных оригиналов документов (партнёрский экземпляр ДКП/накладной) от клиента остаётся в зоне ответственности менеджера.</p><p>Оформлять заявку на забор документов от имени и с адреса клиента.</p><button class="pf-ln" data-a="copyaddr">Скопировать адрес</button>');
        if (st !== 'approve') {
          h += '<h3 class="pf-h">Оплата</h3><button class="pf-file" data-a="invoice">' + ic.file + '<span>Счет на оплату.pdf</span></button>' +
            '<h3 class="pf-h">Платёжное поручение' + (st === 'pay' ? ' <em>*</em>' : '') + '</h3>';
          if (o.file) h += '<div class="pf-file">' + ic.file + '<span>' + o.file + '</span>' + (st === 'pay' ? '<button class="pf-x" data-a="unfile" aria-label="Удалить файл">' + ic.trash + '</button>' : '') + '</div>';
          else if (S.upload) h += '<div class="pf-drop is-load"><span class="mx-spin"></span><span>Загрузка… ' + S.upload + '%</span><i style="width:' + S.upload + '%"></i></div>';
          else h += '<button class="pf-drop" data-a="upload">' + ic.cloud + '<span>Нажмите для загрузки<br>платёжного поручения</span></button>';
        }
        h += '<h3 class="pf-h">Данные</h3>' +
          '<section class="pf-card"><h4>Клиент</h4><div class="pf-kv"><small>ФИО</small><b>' + esc(o.client) + '</b></div></section>' +
          '<section class="pf-card"><h4>ПФМ</h4><div class="pf-kv"><small>Автор заказа</small><b>' + PFM + '</b></div></section>' +
          '<section class="pf-acc pf-acc--flat' + (o.open ? ' is-open' : '') + '"><button class="pf-acc-h" data-a="oacc" aria-expanded="' + o.open + '"><h3 class="pf-h">Товары к заказу (' + o.items.length + ')</h3><i class="pf-acc-c">' + ic.chev + '</i></button>' +
          '<div class="pf-acc-b"><div class="pf-acc-in"><section class="pf-card">' + o.items.map((it, i) => roItem(it, i, true)).join('<hr>') + '<hr>' + totals(o.items) + '</section></div></div></section>' +
          comments(o.comments);
        h += '</div></div>';
        const cta = {
          approve: btn('Оплатить', 'pay', { cls: 'pf-btn--w' }),
          pay: btn('Счёт оплачен', 'paid', { cls: 'pf-btn--w', off: !o.file }),
          delivery: btn('Документы отправлены', 'docs', { cls: 'pf-btn--w' }),
          docs: btn('Ожидание подтверждения', '', { cls: 'pf-btn--w', off: true })
        }[st];
        return h + '<div class="mx-cta">' + cta + '</div>';
      },
      mount(el) { el.classList.add('has-cta'); }
    },

    notif: {
      render() {
        return head('Уведомления', { back: false }) + '<div class="mx-body"><div class="pf-pad">' +
          (S.notifs.length
            ? S.notifs.map((n, i) => '<button class="pf-card pf-nt' + (n.unread ? ' is-new' : '') + '" data-a="nt" data-i="' + i + '"><b>' + n.t + '</b><span>' + n.s + '</span><small>' + n.time + '</small></button>').join('')
            : '<div class="pf-empty"><b>Уведомлений нет</b><span>Здесь появятся статусы ваших заказов</span></div>') +
          '</div></div>';
      }
    },

    fav: {
      render() {
        const list = PIDS.filter(id => S.fav.has(id));
        return head('Избранное', { back: false }) + '<div class="mx-body"><div class="pf-pad">' +
          (list.length ? '<div class="pf-list">' + list.map(id => prodCard(id)).join('') + '</div>'
            : '<div class="pf-empty"><b>Здесь пока пусто</b><span>Отмечайте товары закладкой на витрине</span>' + btn('На витрину', 'toshop', { cls: 'pf-btn--d' }) + '</div>') +
          '</div></div>';
      }
    },

    prof: {
      render() {
        return head('Профиль', { back: false }) + '<div class="mx-body"><div class="pf-pad">' +
          '<section class="pf-card pf-me"><span class="pf-ava">КБ</span><div><b>' + PFM + '</b><small>Партнёр финансового менеджера</small></div></section>' +
          '<section class="pf-card"><div class="pf-kv"><small>Телефон</small><b>+7 900 000-00-00</b></div><div class="pf-kv"><small>Почта</small><b>k.belyansky@ama.ru</b></div></section>' +
          btn('Выйти', 'logout', { cls: 'pf-btn--d' }) + '</div></div>';
      }
    }
  };

  function prodCard(id, small) {
    const p = P[id], fav = S.fav.has(id);
    return '<article class="pf-prod' + (small ? ' pf-prod--s' : '') + '" data-a="open" data-id="' + id + '">' +
      '<div class="pf-prod-img">' + coinImg('rev') + '<button class="pf-prod-fav' + (fav ? ' is-on' : '') + '" data-a="fav" data-id="' + id + '" aria-label="В избранное">' + (fav ? ic.markF : ic.mark) + '</button></div>' +
      '<b>' + p.full + '</b><div class="pf-prod-f"><strong>' + rub(p.price) + '</strong><span>Под заказ</span></div></article>';
  }
  function comments(list) {
    return (list.length ? '<h3 class="pf-h">Комментарии (' + list.length + ')</h3>' + list.map(c => '<div class="pf-cm"><span class="pf-ava pf-ava--s">КБ</span><div><small>ПФМ (вы)</small><b>Константин Белянский</b><p>' + esc(c) + '</p></div></div>').join('') : '') +
      '<label class="pf-area"><textarea maxlength="300" placeholder="Введите комментарий" data-in="comment" data-keep aria-label="Комментарий"></textarea><small data-cnt>0/300</small></label>' +
      btn('Оставить комментарий', 'comment', { cls: 'pf-btn--d' });
  }

  /* ---------- actions ---------- */
  function later(ms, fn) { setTimeout(() => { fn(); api.refresh(); }, ms); }
  const itemOf = d => orderById(d.o).items[+d.i];
  function setPick(id, k, v) { S.pick[id][k] = v; }

  const act = {
    slide: (d, el) => { const tr = el.closest('.pf-gal').querySelector('[data-gal]'); tr.scrollTo({ left: tr.clientWidth * d.i, behavior: 'smooth' }); },
    open: (d, el, a, e) => { if (e.target.closest('[data-a="fav"]')) return; api.push('coin', { id: d.id }); },
    fav: (d, el, a, e) => { e.stopPropagation(); S.fav.has(d.id) ? S.fav.delete(d.id) : S.fav.add(d.id); api.toast(S.fav.has(d.id) ? 'Добавлено в избранное' : 'Убрано из избранного'); api.refresh(); },
    desc: () => { S.descOpen = !S.descOpen; api.refresh(); },
    cmk: d => { const s = S.pick[d.id]; s.mk = clamp(s.mk + +d.d, 3, 30); api.refresh(); },
    cqty: d => { const s = S.pick[d.id]; s.qty = clamp(s.qty + +d.d, 1, 999); api.refresh(); },
    add: d => {
      const s = S.pick[d.id];
      S.draft.items.push({ id: d.id, qty: s.qty, mk: s.mk });
      api.toast('Товар добавлен к заказу ' + S.draft.id); api.refresh();
    },
    toorder: () => { S.seg = 'active'; S.draft.open = true; api.go('orders', [{ name: 'orders' }]); },
    seg: d => { S.seg = d.k; api.refresh(); },
    acc: d => { const o = orderById(d.o); o.open = !o.open; api.refresh(); },
    oacc: () => { S.sent.open = !S.sent.open; api.refresh(); },
    mk: d => { const it = itemOf(d); it.mk = clamp(it.mk + +d.d, 3, 30); api.refresh(); },
    qty: d => { const it = itemOf(d); it.qty = clamp(it.qty + +d.d, 1, 999); api.refresh(); },
    rm: d => { orderById(d.o).items.splice(+d.i, 1); api.toast('Товар удалён из заказа'); api.refresh(); },
    delorder: d => api.sheet(() => '<div class="pf-sh"><div class="pf-sh-h"><h3>Удалить заказ?</h3><button class="pf-hb" data-a="sheet-close" aria-label="Закрыть">' + ic.x + '</button></div><p class="pf-mut">Все товары из заказа ' + d.o + ' будут удалены.</p>' + btn('Удалить', 'delyes', { cls: 'pf-btn--w', attr: 'data-o="' + d.o + '"' }) + btn('Отмена', 'sheet-close', { cls: 'pf-btn--d' }) + '</div>'),
    delyes: d => { orderById(d.o).items = []; api.closeSheet(); api.toast('Заказ ' + d.o + ' очищен'); api.refresh(); },
    checkout: d => {
      if (d.o !== S.draft.id) { const t = S.draft; S.draft = S.other; S.other = t; }
      S.buyer = { role: '', name: '' }; S.conf = { ok: false, list: [] }; api.push('buyer');
    },
    role: d => {
      S.buyer.role = d.r;
      if (d.r === 'pfm') S.buyer.name = PFM;
      else if (!S.buyer.name || S.buyer.name === PFM) S.buyer.name = CLIENT;
      const ci = api.top().querySelector('[data-in="client"]'); if (ci) ci.value = S.buyer.name;
      api.refresh();
    },
    tocon: () => api.push('confirm'),
    edit: () => { api.pop(); api.pop(); },
    agree: () => { S.conf.ok = !S.conf.ok; api.refresh(); },
    comment: (d, el) => {
      const ta = el.parentNode.querySelector('textarea[data-in="comment"]'), v = ta && ta.value.trim();
      if (!v) { api.toast('Введите текст комментария'); if (ta) ta.focus(); return; }
      (api.top()._s.name === 'order' ? S.sent.comments : S.conf.list).push(v);
      ta.value = ''; api.refresh(); api.toast('Комментарий добавлен');
    },
    send: () => {
      const o = S.draft;
      S.sent = { id: o.id, status: 'approve', client: S.buyer.name, items: o.items.map(x => ({ ...x })), file: null, comments: S.conf.list.slice(), open: true };
      S.draft = { id: String(434600 + Math.floor(Math.random() * 90)), open: true, items: [] };
      notify('Заказ ' + S.sent.id + ' отправлен на согласование', 'Ожидайте подтверждения партнёра');
      api.reset('orders', [{ name: 'orders' }, { name: 'sent' }]);
    },
    orderpage: () => api.reset('orders', [{ name: 'orders' }, { name: 'order' }]),
    pay: () => { S.sent.status = 'pay'; notify('Заказ ' + S.sent.id + ' подтверждён', 'Счёт на оплату сформирован'); api.toast('Партнёр подтвердил заказ — счёт сформирован'); api.refresh(); },
    invoice: () => api.toast('Счет на оплату.pdf скачан'),
    upload: () => {
      S.upload = 6; api.refresh();
      const tick = () => {
        S.upload = Math.min(100, S.upload + 24);
        if (S.upload >= 100) { S.upload = 0; S.sent.file = 'ПП_Линский.pdf'; api.toast('Платёжное поручение загружено'); } else setTimeout(tick, 200);
        api.refresh();
      };
      setTimeout(tick, 200);
    },
    unfile: () => { S.sent.file = null; api.refresh(); },
    paid: () => { S.sent.status = 'delivery'; notify('Оплата по заказу ' + S.sent.id + ' получена', 'Заказ передан в доставку'); api.toast('Оплата получена — заказ в доставке'); api.refresh(); api.top().querySelector('.mx-body').scrollTo({ top: 0, behavior: 'smooth' }); },
    docs: () => { S.docsOk = false; api.sheet(docsSheet); },
    docsok: () => { S.docsOk = !S.docsOk; api.refresh(); },
    docsyes: () => {
      if (!S.docsOk) return;
      S.sent.status = 'docs'; api.closeSheet();
      notify('Документы по заказу ' + S.sent.id + ' отправлены', 'Ожидаем подтверждения получения партнёром');
      later(5200, () => { if (S.sent && S.sent.status === 'docs') { S.archive.unshift(S.sent); notify('Заказ ' + S.sent.id + ' завершён', 'Партнёр получил документы, заказ в архиве'); api.toast('Партнёр подтвердил получение документов'); } });
      api.refresh();
    },
    howto: () => api.sheet(() => '<div class="pf-sh"><div class="pf-sh-h"><h3>Инструкция</h3><button class="pf-hb" data-a="sheet-close" aria-label="Закрыть">' + ic.x + '</button></div><ol class="pf-ol"><li>Клиент подписывает ДКП и накладную в двух экземплярах.</li><li>Партнёрский экземпляр вы отправляете курьером на адрес партнёра.</li><li>После отправки нажмите «Документы отправлены».</li></ol>' + btn('Понятно', 'sheet-close', { cls: 'pf-btn--w' }) + '</div>'),
    copyaddr: () => api.toast('Адрес скопирован'),
    toshop: () => api.go('shop'),
    nt: d => { S.notifs[d.i].unread = false; if (S.sent) api.go('orders', [{ name: 'orders' }, { name: 'order' }]); else api.refresh(); },
    logout: () => api.toast('Это демо — выйти не получится 🙂')
  };
  const docsSheet = () => '<div class="pf-sh"><div class="pf-sh-h"><h3>Подтверждение</h3><button class="pf-hb" data-a="sheet-close" aria-label="Закрыть">' + ic.x + '</button></div>' +
    '<button class="pf-check' + (S.docsOk ? ' is-on' : '') + '" data-a="docsok" role="checkbox" aria-checked="' + !!S.docsOk + '"><i>' + ic.check + '</i>Подтверждаю отправку документов</button>' +
    btn('Подтвердить', 'docsyes', { cls: 'pf-btn--w', off: !S.docsOk }) + '</div>';

  /* typed values in steppers: commit on blur / Enter */
  function commitField(el) {
    const k = el.dataset.in || '', v = parseInt(el.value.replace(/\D/g, ''), 10);
    let m;
    if ((m = k.match(/^c(mk|qty)-(\w+)$/))) {
      const s = S.pick[m[2]]; if (!s) return;
      if (m[1] === 'mk') s.mk = clamp(isNaN(v) ? s.mk : v, 3, 30); else s.qty = clamp(isNaN(v) ? s.qty : v, 1, 999);
    } else if ((m = k.match(/^(mk|qty)-(\d+)-(\d+)$/))) {
      const o = orderById(m[2]), it = o && o.items[+m[3]]; if (!it) return;
      if (m[1] === 'mk') it.mk = clamp(isNaN(v) ? it.mk : v, 3, 30); else it.qty = clamp(isNaN(v) ? it.qty : v, 1, 999);
    } else return;
    el.removeAttribute('data-keep');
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
      const badge = t.id === 'orders' ? nItems() : t.id === 'notif' ? unread() : 0;
      return '<button class="mx-tab' + (t.id === cur ? ' is-on' : '') + '" data-tab="' + t.id + '"><span class="mx-ti">' + ic[t.i] + (badge ? '<span class="mx-badge">' + badge + '</span>' : '') + '</span>' + t.t + '</button>';
    }).join(''),
    init(a) { a.reset('shop', [{ name: 'shop' }, { name: 'coin', p: { id: 'ag' } }]); },
    onInput(el, a) {
      const k = el.dataset.in;
      if (k === 'client') { S.buyer.name = el.value; if (!S.buyer.role && el.value) S.buyer.role = 'client'; a.refresh(); }
      else if (k === 'comment') { const c = el.parentNode.querySelector('[data-cnt]'); if (c) c.textContent = el.value.length + '/300'; }
      else if (/^(c?mk|c?qty)-/.test(k)) el.value = el.value.replace(/[^\d%]/g, '');
    }
  });
  view.addEventListener('focusout', e => { if (e.target.matches('.pf-field input')) commitField(e.target); });
  view.addEventListener('focusin', e => { if (e.target.matches('.pf-field input')) { e.target.value = e.target.value.replace('%', ''); requestAnimationFrame(() => e.target.select()); } });
  view.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('.pf-field input')) { e.preventDefault(); e.target.blur(); } });
})();
