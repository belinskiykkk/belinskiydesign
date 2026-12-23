/* Rosbank mobile internet bank — live prototype built from the Figma flow. */
(function () {
  const view = document.querySelector('[data-mx="rb"]');
  if (!view || !window.MX) return;

  /* ---------- helpers ---------- */
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const num = n => n.toLocaleString('ru-RU', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const S = {};
  const rub = (n, force) => (S.hide && !force ? '•••\u00A0••' : num(n)) + '\u00A0₽';
  const sgn = n => (n > 0 ? '+' : '−') + num(Math.abs(n)) + '\u00A0₽';
  const parseAmt = v => { const n = parseFloat(String(v).replace(/\s/g, '').replace(',', '.')); return isFinite(n) ? n : 0; };
  const P = (d, extra) => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"' + (extra || '') + '>' + d + '</svg>';
  const ic = {
    back: P('<path d="M19 12H5M11 6l-6 6 6 6"/>'),
    right: P('<path d="M9 6l6 6-6 6"/>'),
    down: P('<path d="M6 9l6 6 6-6"/>'),
    eye: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 5c5 0 9 4.5 10 7-1 2.5-5 7-10 7S3 14.5 2 12c1-2.5 5-7 10-7zm0 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8zm0 2a2 2 0 1 1 0 4 2 2 0 0 1 0-4z"/></svg>',
    eyeOff: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3.3 2 2 3.3l3.2 3.2C3.6 7.8 2.5 9.6 2 12c1 2.5 5 7 10 7 1.8 0 3.4-.5 4.8-1.3l3.9 3.9 1.3-1.3zM12 5c5 0 9 4.5 10 7-.5 1.2-1.5 2.8-2.9 4.2l-3.3-3.3A4 4 0 0 0 11.1 8.2L8.6 5.6A10 10 0 0 1 12 5z"/></svg>',
    bell: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a6.5 6.5 0 0 1 6.5 6.5v4.3L20.5 17H3.5l2-4.2V8.5A6.5 6.5 0 0 1 12 2zm-3 16.5h6a3 3 0 0 1-6 0z"/></svg>',
    plus: P('<path d="M12 5v14M5 12h14"/>'),
    arrowR: P('<path d="M5 12h14M13 6l6 6-6 6"/>'),
    doc: P('<rect x="4" y="5" width="16" height="14" rx="2.5"/><path d="M4 10h16M8 15h4"/>'),
    file: P('<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M10 13h6M10 17h6"/>'),
    pen: P('<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>'),
    xc: P('<path d="M7 7l10 10M17 7L7 17"/>'),
    check: P('<path d="M5 12.5l4.5 4.5L19 7.5"/>', ' stroke-width="2.6"'),
    lock: P('<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>'),
    unlock: P('<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 7.5-2"/>'),
    gauge: P('<path d="M4 18a8 8 0 1 1 16 0"/><path d="M12 18l4-6"/>'),
    copy: P('<rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V5.5A1.5 1.5 0 0 0 14.5 4h-9A1.5 1.5 0 0 0 4 5.5v9A1.5 1.5 0 0 0 5.5 16H8"/>'),
    phone: P('<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>'),
    swap: P('<path d="M7 4v16M3 8l4-4 4 4M17 20V4M13 16l4 4 4-4"/>'),
    card: P('<rect x="2.5" y="5.5" width="19" height="13" rx="2.5"/><path d="M2.5 10h19"/>'),
    home: P('<path d="M4 11l8-7 8 7v9H4z"/><path d="M10 20v-5h4v5"/>'),
    wifi: P('<path d="M2 9a15 15 0 0 1 20 0M5.5 12.5a10 10 0 0 1 13 0M9 16a5 5 0 0 1 6 0"/><circle cx="12" cy="19.5" r="1" fill="currentColor"/>'),
    car: P('<path d="M5 16V11l2-5h10l2 5v5M3 16h18v3H3zM5 11h14"/>'),
    send: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 20.5V14l9-2-9-2V3.5L22 12z"/></svg>',
    search: P('<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4-4"/>'),
    gift: P('<rect x="3" y="8" width="18" height="5" rx="1"/><path d="M5 13v8h14v-8M12 8v13M12 8S10.5 3.5 8 3.5 5.5 8 12 8zm0 0s1.5-4.5 4-4.5S18.5 8 12 8z"/>'),
    t_home: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3 3 10.5V21h6.5v-6h5v6H21V10.5z"/></svg>',
    t_pay: P('<path d="M7 3v17M3 7l4-4 4 4M17 21V4M13 17l4 4 4-4"/>'),
    t_hist: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 1 0 20 10 10 0 0 1 0-20zm1 5h-2v6l5 3 1-1.7-4-2.4z"/></svg>',
    t_shop: '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="3" y="3" width="8" height="8" rx="2"/><rect x="13" y="3" width="8" height="8" rx="4"/><rect x="3" y="13" width="8" height="8" rx="2"/><rect x="13" y="13" width="8" height="8" rx="2"/></svg>',
    t_chat: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 3h16a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H9l-5 4v-4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm3 5v2h10V8zm0 4v2h7v-2z"/></svg>'
  };

  /* ---------- data ---------- */
  Object.assign(S, {
    hide: false,
    open: { cur: false, cred: false },
    accs: {
      cur:  { name: 'Текущий счёт', num: '*1234', full: '40817 810 5 0000 0001234', bal: 186654.20, kind: 'cur' },
      cred: { name: 'Кредитный счёт', num: '*5678', full: '40817 810 9 0000 0005678', bal: 300000.20, kind: 'cred', limit: 300000.20 },
      sav:  { name: 'Накопительный счёт', num: '*9012', full: '40817 810 2 0000 0009012', bal: 567864.20, kind: 'sav', rate: 16 }
    },
    cards: [
      { id: 'visa', name: 'Visa #МожноВСЁ', last: '5258', pan: '4276 3801 2245 5258', exp: '08/28', acc: 'cur', sys: 'VISA', blocked: false, limit: 150000, tone: 'navy' },
      { id: 'mc', name: 'Mastercard Affinity', last: '3422', pan: '5469 1100 8813 3422', exp: '11/27', acc: 'cur', sys: 'mc', digital: true, blocked: false, limit: 50000, tone: 'red' }
    ],
    newCard: false,
    tx: [
      { t: 'Перекрёсток', c: 'Супермаркеты', a: -2340.50, acc: 'cur', d: 'Сегодня', k: 'food' },
      { t: 'Зарплата', c: 'ООО «ИТ Контакт»', a: 165000, acc: 'cur', d: 'Сегодня', k: 'in' },
      { t: 'Яндекс Go', c: 'Такси', a: -489, acc: 'cur', d: 'Вчера', k: 'taxi' },
      { t: 'Кофемания', c: 'Кафе и рестораны', a: -1250, acc: 'cur', d: 'Вчера', k: 'cafe' },
      { t: 'Проценты по счёту', c: 'Накопительный счёт', a: 7465.30, acc: 'sav', d: '20 декабря', k: 'in' },
      { t: 'МТС', c: 'Мобильная связь', a: -650, acc: 'cur', d: '20 декабря', k: 'mob' },
      { t: 'OZON', c: 'Маркетплейсы', a: -4870, acc: 'cred', d: '19 декабря', k: 'shop' },
      { t: 'Аптека 36,6', c: 'Здоровье', a: -910, acc: 'cur', d: '18 декабря', k: 'health' }
    ],
    hf: 'all',
    seg: 'act',
    bonus: 2340,
    cb: ['cafe', 'taxi'],
    sent: {},
    chat: [{ me: false, t: 'Здравствуйте, Константин! Я ассистент Росбанка. Чем помочь?' }],
    typing: false,
    notifs: [
      { t: 'Зачисление 165 000,00 ₽', s: 'Зарплата от ООО «ИТ Контакт»', time: '09:12', unread: true },
      { t: 'Кешбэк за ноябрь', s: 'Начислено 1 120 бонусов', time: 'Вчера', unread: true },
      { t: 'Платёж по ипотеке 25 декабря', s: '41 200,00 ₽ спишутся с текущего счёта', time: '21 дек', unread: false }
    ]
  });
  const KIND = {
    food: ['#2E9E5B', 'П'], in: ['#0B1F44', '₽'], taxi: ['#F2B705', 'Я'], cafe: ['#A1662F', 'К'], mob: ['#E30B2F', 'М'],
    shop: ['#2C6BF2', 'O'], health: ['#13A4B4', 'А'], tr: ['#5A6478', '→'], bill: ['#7A4DE0', 'Ж']
  };
  const CB = [['cafe', 'Кафе и рестораны', '7%'], ['taxi', 'Такси', '5%'], ['food', 'Супермаркеты', '3%'], ['health', 'Аптеки', '5%'], ['shop', 'Маркетплейсы', '2%'], ['fuel', 'АЗС', '5%']];
  const OFFERS = [
    { id: 'cc', t: 'Кредитная карта #120подНОЛЬ', s: '120 дней без процентов на всё', tone: 'red', big: '120', unit: 'дней' },
    { id: 'dep', t: 'Вклад «Моя выгода»', s: 'До 18% годовых на 6 месяцев', tone: 'navy', big: '18', unit: '%' },
    { id: 'mort', t: 'Ипотека на вторичку', s: 'Решение онлайн за 1 день', tone: 'blue', big: '1', unit: 'день' }
  ];
  const UPCOMING = [['Ипотека', '25 декабря', 41200, 'home'], ['ЖКХ · Мосэнергосбыт', '28 декабря', 5870.65, 'bill'], ['Подписка «Яндекс Плюс»', '3 января', 1200, 'sub']];
  const unread = () => S.notifs.filter(n => n.unread).length;
  const accById = id => S.accs[id];
  const cardById = id => S.cards.find(c => c.id === id);
  const avatar = k => { const v = KIND[k] || KIND.tr; return '<span class="rb-tx-i" style="background:' + v[0] + '">' + v[1] + '</span>'; };
  function addTx(t, c, a, acc, k) { S.tx.unshift({ t, c, a, acc, d: 'Сегодня', k }); }
  function notify(t, s) { S.notifs.unshift({ t, s, time: 'Сейчас', unread: true }); }

  /* ---------- pieces ---------- */
  const head = (title, right) => '<header class="rb-head"><button class="rb-hb" data-a="back" aria-label="Назад">' + ic.back + '</button><h2>' + title + '</h2>' + (right || '<span class="rb-hb"></span>') + '</header>';
  const accIcon = a => a.kind === 'sav'
    ? '<span class="rb-ai rb-ai--navy"><svg viewBox="0 0 24 24" fill="none"><rect x="5" y="7" width="14" height="10" rx="2" fill="#fff"/><circle cx="14.5" cy="12" r="1.6" fill="#0B1F44"/></svg></span>'
    : '<span class="rb-ai rb-ai--' + (a.kind === 'cred' ? 'red' : 'navy') + ' rb-ai--stack"><b>₽</b></span>';
  const cardMini = c => '<span class="rb-cm rb-cm--' + c.tone + (c.blocked ? ' is-blocked' : '') + '"><em>' + (c.sys === 'VISA' ? 'VISA' : '<i></i><i></i>') + '</em><b>' + c.last + '</b></span>';
  function txList(list) {
    if (!list.length) return '<div class="rb-empty">Операций пока нет</div>';
    let h = '', d = '';
    list.forEach((x, i) => {
      if (x.d !== d) { d = x.d; h += '<h4 class="rb-day">' + d + '</h4>'; }
      h += '<button class="rb-tx" data-a="tx" data-i="' + S.tx.indexOf(x) + '">' + avatar(x.k) + '<div><b>' + esc(x.t) + '</b><span>' + esc(x.c) + '</span></div><strong class="' + (x.a > 0 ? 'is-in' : '') + '">' + (S.hide ? '•••' : sgn(x.a)) + '</strong></button>';
    });
    return h;
  }
  function cardBig(c, reveal) {
    return '<div class="rb-card rb-card--' + c.tone + (c.blocked ? ' is-blocked' : '') + '">' +
      '<div class="rb-card-t"><span class="rb-logo">росбанк</span>' + (c.digital ? '<small>Цифровая</small>' : '') + '</div>' +
      '<span class="rb-chip"></span>' +
      '<div class="rb-card-n">' + (reveal ? c.pan : '••••  ••••  ••••  ' + c.last) + '</div>' +
      '<div class="rb-card-b"><span>' + (reveal ? c.exp + ' · CVV 4' + c.last.slice(1) : 'KONSTANTIN B.') + '</span><em>' + (c.sys === 'VISA' ? 'VISA' : '<i></i><i></i>') + '</em></div>' +
      (c.blocked ? '<div class="rb-card-lock">' + ic.lock + 'Заблокирована</div>' : '') + '</div>';
  }

  /* ---------- screens ---------- */
  const screens = {
    home: {
      render() {
        const A = S.accs;
        const row = (id, expandable) => {
          const a = A[id];
          return '<div class="rb-prod"><button class="rb-prod-m" data-a="acc" data-id="' + id + '">' + accIcon(a) +
            '<div><span>' + a.name + ' ' + (a.kind === 'sav' ? '' : a.num) + '</span><b>' + rub(a.bal) + '</b></div></button>' +
            (expandable ? '<button class="rb-exp' + (S.open[id] ? ' is-open' : '') + '" data-a="exp" data-id="' + id + '" aria-label="Подробнее">' + ic.down + '</button>' : '') + '</div>' +
            (expandable && S.open[id] ? '<div class="rb-sub">' + (id === 'cur'
              ? S.cards.map(c => '<button class="rb-subrow" data-a="card" data-id="' + c.id + '">' + cardMini(c) + '<div><b>' + c.name + '</b>' + (c.blocked ? '<span class="rb-red">Заблокирована</span>' : c.digital ? '<span>Цифровая</span>' : '') + '</div>' + ic.right + '</button>').join('') +
                (S.newCard ? '<div class="rb-subrow is-static"><span class="rb-cm rb-cm--ghost"><span class="mx-spin"></span></span><div><b>Visa Platinum</b><span>Выпускается · доставим 26 дек</span></div></div>' : '')
              : '<div class="rb-limit"><div><span>Доступно</span><b>' + rub(a.bal) + '</b></div><div class="rb-bar"><i style="width:' + Math.min(100, a.bal / a.limit * 100) + '%"></i></div><p>Лимит ' + rub(a.limit) + ' · платёж до 25 января — 0,00 ₽</p></div>') + '</div>' : '');
        };
        return '<header class="rb-top"><button class="rb-me" data-a="profile"><span class="rb-ava">К</span><b>Константин</b>' + ic.right + '</button>' +
          '<button class="rb-hb" data-a="hide" aria-label="Скрыть балансы">' + (S.hide ? ic.eyeOff : ic.eye) + '</button>' +
          '<button class="rb-hb rb-bell" data-a="notif" aria-label="Уведомления">' + ic.bell + (unread() ? '<i></i>' : '') + '</button></header>' +
          '<div class="mx-body">' +
          '<h3 class="rb-h3">Мои продукты</h3>' +
          row('cur', true) + row('cred', true) + row('sav', false) +
          '<button class="rb-prod rb-prod-m" data-a="cashback"><span class="rb-ai rb-ai--orange"><svg viewBox="0 0 24 24"><circle cx="10" cy="13" r="5" fill="#fff"/><circle cx="15" cy="10" r="5" fill="#fff" opacity=".6"/></svg></span><div><b class="rb-b-s">Кешбэк и бонусы</b><span>' + S.bonus.toLocaleString('ru-RU') + ' бонусов</span></div></button>' +
          '<button class="rb-prod rb-prod-m" data-a="newcard"><span class="rb-ai rb-ai--grey">' + ic.plus + '</span><div><b class="rb-b-s rb-mut">Новая карта</b></div></button>' +
          '<button class="rb-upc" data-a="upcoming"><div><span>Предстоящие расходы</span><b>' + rub(UPCOMING.reduce((s, u) => s + u[2], 0)) + '</b></div><span class="rb-upc-i"><i>' + ic.card + '</i><i>' + ic.home + '</i><i>' + ic.car + '</i><i>%</i></span></button>' +
          '<div class="rb-promo" data-hscroll="snap" data-gap="10">' + OFFERS.map(o => '<button class="rb-ban rb-ban--' + o.tone + '" data-a="offer" data-id="' + o.id + '"><b>' + o.t + '</b><span>' + o.s + '</span><em>' + o.big + '<small>' + o.unit + '</small></em></button>').join('') + '</div>' +
          '</div>';
      }
    },

    acc: {
      render(p) {
        const a = accById(p.id), cards = S.cards.filter(c => c.acc === p.id);
        const segs = [['act', 'Действия'], ['hist', 'История'], ['det', 'Детали']];
        let body = '';
        if (S.seg === 'act') {
          body = '<div class="rb-list">' +
            '<button class="rb-li" data-a="statement"><span class="rb-li-i">' + ic.file + '</span><b>Справки и выписки</b>' + ic.right + '</button>' +
            '<button class="rb-li" data-a="rename" data-id="' + p.id + '"><span class="rb-li-i">' + ic.pen + '</span><b>Переименовать</b>' + ic.right + '</button>' +
            '<button class="rb-li" data-a="close" data-id="' + p.id + '"><span class="rb-li-i">' + ic.xc + '</span><b>Закрыть счёт</b>' + ic.right + '</button></div>';
        } else if (S.seg === 'hist') {
          body = txList(S.tx.filter(x => x.acc === p.id));
        } else {
          body = '<dl class="rb-dl">' + [['Номер счёта', a.full], ['Валюта', 'Российский рубль'], ['Открыт', '14 марта 2021'], ['Тариф', a.kind === 'sav' ? a.rate + '% годовых на остаток' : a.kind === 'cred' ? '29,9% годовых, 120 дней без %' : 'Бесплатное обслуживание']].map(([k, v]) => '<div><dt>' + k + '</dt><dd>' + v + '</dd></div>').join('') + '</dl>';
        }
        return head(a.name + ' ' + (a.kind === 'sav' ? '' : a.num)) + '<div class="mx-body">' +
          '<div class="rb-bal"><span>' + (a.kind === 'cred' ? 'Доступный лимит' : 'Доступно') + '</span><b>' + rub(a.bal) + '</b>' + (a.kind === 'sav' ? '<em>+' + num(a.bal * a.rate / 100 / 12) + ' ₽ в этом месяце · ' + a.rate + '%</em>' : '') + '</div>' +
          (cards.length ? '<div class="rb-cards">' + cards.map(c => '<button class="rb-subrow" data-a="card" data-id="' + c.id + '">' + cardMini(c) + '<div><b>' + c.name + '</b>' + (c.blocked ? '<span class="rb-red">Заблокирована</span>' : c.digital ? '<span>Цифровая</span>' : '') + '</div>' + ic.right + '</button>').join('') +
            '<button class="rb-subrow" data-a="newcard"><span class="rb-cm rb-cm--ghost">' + ic.plus + '</span><div><b class="rb-mut">Новая карта</b></div></button></div>' : '') +
          '<div class="rb-acts">' +
          '<button data-a="pay" data-m="topup" data-to="' + p.id + '">' + ic.plus + '<span>Пополнить</span></button>' +
          '<button data-a="pay" data-m="phone" data-from="' + p.id + '">' + ic.arrowR + '<span>Перевести</span></button>' +
          '<button data-a="req" data-id="' + p.id + '">' + ic.doc + '<span>Реквизиты</span></button></div>' +
          '<div class="rb-tabs">' + segs.map(([k, t]) => '<button class="' + (S.seg === k ? 'is-on' : '') + '" data-a="seg" data-k="' + k + '">' + t + '</button>').join('') + '<i style="transform:translateX(' + segs.findIndex(s => s[0] === S.seg) * 100 + '%)"></i></div>' +
          '<div class="rb-pad">' + body + '</div></div>';
      }
    },

    card: {
      render(p) {
        const c = cardById(p.id);
        return head(c.name) + '<div class="mx-body"><div class="rb-pad">' +
          '<button class="rb-card-w" data-a="reveal" aria-label="Показать реквизиты карты">' + cardBig(c, S.reveal === c.id) + '</button>' +
          '<p class="rb-hint">' + (S.reveal === c.id ? 'Нажмите на карту, чтобы скрыть' : 'Нажмите на карту, чтобы увидеть номер и CVV') + '</p>' +
          '<div class="rb-acts rb-acts--3">' +
          '<button data-a="block" data-id="' + c.id + '">' + (c.blocked ? ic.unlock : ic.lock) + '<span>' + (c.blocked ? 'Разблокировать' : 'Заблокировать') + '</span></button>' +
          '<button data-a="limit" data-id="' + c.id + '">' + ic.gauge + '<span>Лимиты</span></button>' +
          '<button data-a="copypan" data-id="' + c.id + '">' + ic.copy + '<span>Номер</span></button></div>' +
          '<dl class="rb-dl">' + [['Счёт карты', accById(c.acc).name + ' ' + accById(c.acc).num], ['Лимит на покупки', num(c.limit) + ' ₽ в месяц'], ['Кешбэк', 'До 7% в выбранных категориях'], ['Обслуживание', '0 ₽']].map(([k, v]) => '<div><dt>' + k + '</dt><dd>' + v + '</dd></div>').join('') + '</dl>' +
          '<h4 class="rb-day">Последние покупки</h4>' + txList(S.tx.filter(x => x.acc === c.acc && x.a < 0).slice(0, 3)) +
          '</div></div>';
      }
    },

    pay: {
      tabs: false,
      render(p) {
        const m = p.m, own = m === 'own' || m === 'topup';
        const T = { phone: 'По номеру телефона', own: 'Между своими счетами', topup: 'Пополнение счёта', card: 'По номеру карты', mobile: 'Мобильная связь', bill: p.title || 'ЖКХ', fine: 'Оплата штрафа' }[m];
        const from = p.from || (m === 'topup' ? 'ext' : 'cur');
        const to = p.to || (m === 'own' ? (from === 'sav' ? 'cur' : 'sav') : '');
        const accSel = (k, val, label) => '<button class="rb-sel" data-a="pick" data-k="' + k + '">' +
          (val === 'ext' ? '<span class="rb-ai rb-ai--grey rb-ai--s">' + ic.card + '</span><div><small>' + label + '</small><b>Карта другого банка •• 4417</b></div>'
            : accIcon(accById(val)).replace('rb-ai', 'rb-ai rb-ai--s') + '<div><small>' + label + '</small><b>' + accById(val).name + ' ' + accById(val).num + '</b><span>' + rub(accById(val).bal) + '</span></div>') + ic.down + '</button>';
        let fields = '';
        if (m === 'phone' || m === 'mobile') fields = '<label class="rb-in"><small>' + (m === 'mobile' ? 'Номер телефона' : 'Телефон получателя') + '</small><input inputmode="tel" placeholder="+7 (900) 000-00-00" data-keep data-in="phone" value="' + esc(p.phone || '') + '"></label><div data-out="rec" class="rb-rec"></div>';
        if (m === 'card') fields = '<label class="rb-in"><small>Номер карты получателя</small><input inputmode="numeric" placeholder="0000 0000 0000 0000" data-keep data-in="pan"></label><div data-out="rec" class="rb-rec"></div>';
        if (m === 'bill') fields = '<label class="rb-in"><small>Лицевой счёт</small><input inputmode="numeric" placeholder="10 цифр" data-keep data-in="ls"></label><div data-out="rec" class="rb-rec"></div>';
        if (m === 'fine') fields = '<div class="rb-fine"><b>Постановление 18810177231215004521</b><span>Превышение скорости на 20–40 км/ч · 12 декабря</span><em>Скидка 50% действует до 1 января</em></div>';
        const quick = m === 'fine' ? '' : '<div class="rb-quick" data-hscroll>' + (m === 'mobile' ? [300, 500, 1000] : [1000, 5000, 10000, 50000]).map(v => '<button data-a="amt" data-v="' + v + '">' + v.toLocaleString('ru-RU') + ' ₽</button>').join('') + '</div>';
        return head(T) + '<div class="mx-body"><div class="rb-pad rb-pad--form">' +
          accSel('from', from, m === 'topup' ? 'Откуда' : 'Списать с') +
          (own ? '<span class="rb-swapline">' + ic.swap + '</span>' + accSel('to', to, 'Куда') : '') +
          fields +
          '<label class="rb-in rb-in--amt"><small>Сумма</small><div><input inputmode="decimal" placeholder="0" data-keep data-in="amt" value="' + (p.amt ? String(p.amt).replace('.', ',') : '') + '"' + (m === 'fine' ? ' readonly' : '') + '><span>₽</span></div></label>' +
          quick +
          '<p class="rb-fee" data-out="fee">' + (m === 'phone' ? 'Без комиссии до 100 000 ₽ в месяц по СБП' : m === 'card' ? 'Комиссия 1%, минимум 50 ₽' : 'Без комиссии') + '</p>' +
          '<p class="rb-err" data-out="err"></p>' +
          '</div></div><div class="mx-cta"><button class="rb-btn" data-a="dopay" data-out="btn" disabled>Перевести</button></div>';
      },
      mount(el, p) { el.classList.add('has-cta'); el._p = p; p.from = p.from || (p.m === 'topup' ? 'ext' : 'cur'); if (p.m === 'own' && !p.to) p.to = p.from === 'sav' ? 'cur' : 'sav'; upd(el); }
    },

    ok: {
      tabs: false,
      render(p) {
        return '<div class="mx-body rb-ok"><span class="rb-ok-i">' + ic.check + '</span><h3>' + (p.title || 'Готово') + '</h3><b>' + num(p.amt) + ' ₽</b><p>' + esc(p.to) + '</p>' +
          '<dl class="rb-dl">' + (p.rows || []).map(([k, v]) => '<div><dt>' + k + '</dt><dd>' + esc(v) + '</dd></div>').join('') + '</dl>' +
          '<button class="rb-btn rb-btn--g" data-a="receipt">' + ic.file + 'Квитанция</button></div>' +
          '<div class="mx-cta"><button class="rb-btn" data-a="done">Готово</button></div>';
      },
      mount(el) { el.classList.add('has-cta'); }
    },

    pays: {
      render() {
        const row = (a, d, i, t, s) => '<button class="rb-li" data-a="' + a + '" ' + d + '><span class="rb-li-i rb-li-i--c">' + i + '</span><div><b>' + t + '</b>' + (s ? '<span>' + s + '</span>' : '') + '</div>' + ic.right + '</button>';
        return '<header class="rb-top rb-top--t"><h1>Платежи</h1></header><div class="mx-body"><div class="rb-pad">' +
          '<h4 class="rb-day">Переводы</h4><div class="rb-list">' +
          row('pay', 'data-m="phone"', ic.phone, 'По номеру телефона', 'Через СБП, без комиссии') +
          row('pay', 'data-m="own"', ic.swap, 'Между своими счетами', '') +
          row('pay', 'data-m="card"', ic.card, 'По номеру карты', '') + '</div>' +
          '<h4 class="rb-day">Платежи</h4><div class="rb-list">' +
          row('pay', 'data-m="mobile"', ic.phone, 'Мобильная связь', 'МТС, Билайн, МегаФон, Т2') +
          row('pay', 'data-m="bill" data-title="ЖКХ"', ic.home, 'ЖКХ', 'Мосэнергосбыт, ЕПД') +
          row('pay', 'data-m="bill" data-title="Интернет и ТВ"', ic.wifi, 'Интернет и ТВ', '') +
          row('fines', '', ic.car, 'Штрафы ГИБДД', S.fineChecked ? (S.finePaid ? 'Штрафов нет' : '1 неоплаченный штраф') : 'Проверить по СТС') + '</div>' +
          '</div></div>';
      }
    },

    fines: {
      render() {
        let b;
        if (!S.fineChecked) b = '<div class="rb-fineq"><span class="rb-big-i">' + ic.car + '</span><h3>Проверим штрафы</h3><p>По свидетельству о регистрации ТС и водительскому удостоверению из профиля</p>' +
          '<label class="rb-in"><small>СТС</small><input value="99 30 123456" readonly></label>' +
          '<button class="rb-btn" data-a="checkfines"' + (S.fineLoading ? ' disabled' : '') + '>' + (S.fineLoading ? '<span class="mx-spin"></span>Проверяем…' : 'Проверить') + '</button></div>';
        else if (S.finePaid) b = '<div class="rb-fineq"><span class="rb-big-i rb-big-i--ok">' + ic.check + '</span><h3>Штрафов нет</h3><p>Мы проверим ещё раз и напишем, если появятся новые</p></div>';
        else b = '<div class="rb-fine"><b>Постановление 18810177231215004521</b><span>Превышение скорости на 20–40 км/ч · 12 декабря</span><div class="rb-fine-p"><s>500,00 ₽</s><strong>250,00 ₽</strong></div><em>Скидка 50% действует до 1 января</em><button class="rb-btn" data-a="pay" data-m="fine" data-amt="250">Оплатить со скидкой</button></div>';
        return head('Штрафы ГИБДД') + '<div class="mx-body"><div class="rb-pad">' + b + '</div></div>';
      }
    },

    hist: {
      render() {
        const f = S.hf, list = S.tx.filter(x => f === 'all' || (f === 'out' ? x.a < 0 : x.a > 0));
        const spend = S.tx.filter(x => x.a < 0);
        const tot = spend.reduce((s, x) => s - x.a, 0);
        const by = {}; spend.forEach(x => { by[x.k] = (by[x.k] || 0) - x.a; });
        const parts = Object.entries(by).sort((a, b) => b[1] - a[1]);
        return '<header class="rb-top rb-top--t"><h1>История</h1></header><div class="mx-body"><div class="rb-pad">' +
          '<div class="rb-spend"><span>Траты в декабре</span><b>' + rub(tot) + '</b><div class="rb-spend-bar">' + parts.map(([k, v]) => '<i style="flex:' + v + ';background:' + (KIND[k] || KIND.tr)[0] + '"></i>').join('') + '</div>' +
          '<div class="rb-spend-l">' + parts.slice(0, 3).map(([k, v]) => '<span><i style="background:' + (KIND[k] || KIND.tr)[0] + '"></i>' + (S.tx.find(x => x.k === k) || {}).c + '</span>').join('') + '</div></div>' +
          '<div class="rb-chips">' + [['all', 'Все'], ['out', 'Списания'], ['in', 'Поступления']].map(([k, t]) => '<button class="' + (f === k ? 'is-on' : '') + '" data-a="hf" data-k="' + k + '">' + t + '</button>').join('') + '</div>' +
          txList(list) + '</div></div>';
      }
    },

    shop: {
      render() {
        return '<header class="rb-top rb-top--t"><h1>Витрина</h1></header><div class="mx-body"><div class="rb-pad">' +
          OFFERS.map(o => '<button class="rb-offer rb-ban--' + o.tone + '" data-a="offer" data-id="' + o.id + '"><div><b>' + o.t + '</b><span>' + o.s + '</span>' + (S.sent[o.id] ? '<small class="rb-sent">' + ic.check + 'Заявка отправлена</small>' : '<small>Подробнее</small>') + '</div><em>' + o.big + '<small>' + o.unit + '</small></em></button>').join('') +
          '<button class="rb-offer rb-offer--light" data-a="cashback"><div><b>Кешбэк до 7%</b><span>Выберите 3 категории на январь</span><small>Выбрать</small></div><span class="rb-ai rb-ai--orange">' + ic.gift + '</span></button>' +
          '</div></div>';
      }
    },

    chat: {
      render() {
        return '<header class="rb-top rb-top--chat"><span class="rb-ava rb-ava--bot">Р</span><div><b>Ассистент Росбанка</b><span>' + (S.typing ? 'печатает…' : 'онлайн') + '</span></div></header>' +
          '<div class="mx-body rb-chat" data-chat>' + S.chat.map(m => '<div class="rb-msg' + (m.me ? ' is-me' : '') + '">' + esc(m.t) + '</div>').join('') +
          (S.typing ? '<div class="rb-msg rb-typing"><i></i><i></i><i></i></div>' : '') + '</div>' +
          '<div class="rb-compose"><div class="rb-qr" data-hscroll>' + ['Где мой кешбэк?', 'Реквизиты счёта', 'Заблокировать карту', 'Позвать оператора'].map(q => '<button data-a="qr" data-t="' + q + '">' + q + '</button>').join('') + '</div>' +
          '<div class="rb-inrow"><input placeholder="Сообщение" data-keep data-in="msg" data-enter="send" aria-label="Сообщение"><button class="rb-sendb" data-a="send" aria-label="Отправить">' + ic.send + '</button></div></div>';
      },
      mount(el) { const c = el.querySelector('[data-chat]'); c.scrollTop = c.scrollHeight; }
    },

    notif: {
      render() {
        return head('Уведомления', unread() ? '<button class="rb-link" data-a="readall">Прочитать</button>' : '') + '<div class="mx-body"><div class="rb-pad">' +
          S.notifs.map(n => '<div class="rb-nt' + (n.unread ? ' is-new' : '') + '"><span class="rb-li-i rb-li-i--c">' + ic.bell + '</span><div><b>' + n.t + '</b><span>' + n.s + '</span></div><small>' + n.time + '</small></div>').join('') + '</div></div>';
      }
    },

    cashback: {
      render() {
        return head('Кешбэк и бонусы') + '<div class="mx-body"><div class="rb-pad">' +
          '<div class="rb-bonus"><span>Бонусный счёт</span><b>' + S.bonus.toLocaleString('ru-RU') + ' <small>бонусов</small></b><p>1 бонус = 1 ₽ · можно потратить на компенсацию покупок</p><button class="rb-btn rb-btn--w" data-a="spend"' + (S.bonus < 100 ? ' disabled' : '') + '>Компенсировать покупку</button></div>' +
          '<h4 class="rb-day">Категории на январь · ' + S.cb.length + ' из 3</h4>' +
          '<div class="rb-cb">' + CB.map(([k, t, pc]) => '<button class="' + (S.cb.includes(k) ? 'is-on' : '') + '" data-a="cb" data-k="' + k + '"><em>' + pc + '</em><span>' + t + '</span><i>' + ic.check + '</i></button>').join('') + '</div>' +
          '</div></div><div class="mx-cta"><button class="rb-btn" data-a="cbsave"' + (S.cb.length === 3 ? '' : ' disabled') + '>' + (S.cb.length === 3 ? 'Сохранить категории' : 'Выберите ещё ' + (3 - S.cb.length)) + '</button></div>';
      },
      mount(el) { el.classList.add('has-cta'); }
    },

    upcoming: {
      render() {
        return head('Предстоящие расходы') + '<div class="mx-body"><div class="rb-pad"><div class="rb-list">' +
          UPCOMING.map(([t, d, a, k]) => '<div class="rb-li is-static"><span class="rb-li-i rb-li-i--c">' + (k === 'home' ? ic.home : k === 'bill' ? ic.file : ic.card) + '</span><div><b>' + t + '</b><span>' + d + ' · с текущего счёта</span></div><strong>' + rub(a) + '</strong></div>').join('') +
          '</div><p class="rb-hint">Спишем автоматически. Если на счёте не хватит денег, напомним за день.</p></div></div>';
      }
    }
  };

  /* ---------- live validation of the payment form (no repaint while typing) ---------- */
  const NAMES = ['Анна Сергеевна К.', 'Михаил Игоревич Л.', 'Ольга Петровна Д.', 'Дмитрий Андреевич Т.', 'Елена Викторовна С.'];
  function fmtPhone(v) {
    let d = v.replace(/\D/g, ''); if (d[0] === '8' || d[0] === '7') d = d.slice(1); d = d.slice(0, 10);
    let s = '+7'; if (d.length) s += ' (' + d.slice(0, 3); if (d.length >= 3) s += ')'; if (d.length > 3) s += ' ' + d.slice(3, 6); if (d.length > 6) s += '-' + d.slice(6, 8); if (d.length > 8) s += '-' + d.slice(8, 10);
    return { s: d.length ? s : '', n: d.length };
  }
  function upd(el) {
    const p = el._p, m = p.m;
    const amt = parseAmt((el.querySelector('[data-in=amt]') || {}).value || '');
    const out = k => el.querySelector('[data-out="' + k + '"]');
    let okDest = true, rec = '';
    if (m === 'phone' || m === 'mobile') {
      const n = (p.phone || '').replace(/\D/g, '').length - 1;
      okDest = n >= 10;
      if (okDest) {
        const digit = +(p.phone.replace(/\D/g, '').slice(-1));
        rec = m === 'mobile' ? '<span class="rb-op">' + ['МТС', 'Билайн', 'МегаФон', 'Т2'][digit % 4] + '</span><b>Оператор определён</b>'
          : '<span class="rb-ava rb-ava--s">' + NAMES[digit % 5][0] + '</span><div><b>' + NAMES[digit % 5] + '</b><span>Росбанк · СБП</span></div>';
        p.rec = m === 'mobile' ? ['МТС', 'Билайн', 'МегаФон', 'Т2'][digit % 4] + ' · ' + p.phone : NAMES[digit % 5];
      }
    } else if (m === 'card') {
      const n = (p.pan || '').replace(/\D/g, '').length;
      okDest = n === 16;
      if (okDest) { rec = '<span class="rb-ava rb-ava--s">М</span><div><b>Михаил Игоревич Л.</b><span>Карта Т-Банка</span></div>'; p.rec = 'Михаил Игоревич Л. · •• ' + p.pan.slice(-4); }
    } else if (m === 'bill') {
      const n = (p.ls || '').replace(/\D/g, '').length;
      okDest = n === 10;
      if (okDest) { rec = '<span class="rb-ava rb-ava--s">₽</span><div><b>' + (p.title === 'ЖКХ' ? 'Мосэнергосбыт' : 'Ростелеком') + '</b><span>Начислено за ноябрь: 5 870,65 ₽</span></div>'; p.rec = (p.title === 'ЖКХ' ? 'Мосэнергосбыт' : 'Ростелеком') + ' · л/с ' + p.ls; }
    } else if (m === 'own' || m === 'topup') {
      okDest = p.from !== p.to;
      p.rec = p.to ? accById(p.to).name + ' ' + accById(p.to).num : '';
    } else if (m === 'fine') { p.rec = 'УФК по г. Москве (ГИБДД)'; }
    if (out('rec')) { out('rec').innerHTML = rec; out('rec').classList.toggle('is-on', !!rec); }
    const fee = m === 'card' && amt ? Math.max(50, amt * .01) : 0;
    const bal = p.from === 'ext' ? Infinity : accById(p.from).bal;
    let err = '';
    if (amt + fee > bal) err = 'Недостаточно средств: доступно ' + num(bal) + ' ₽';
    else if (m === 'mobile' && amt > 15000) err = 'Максимум 15 000 ₽ за платёж';
    else if ((m === 'own' || m === 'topup') && p.from === p.to) err = 'Выберите разные счета';
    out('err').textContent = err;
    if (m === 'card') out('fee').textContent = amt ? 'Комиссия ' + num(fee) + ' ₽' : 'Комиссия 1%, минимум 50 ₽';
    const ok = okDest && amt > 0 && !err;
    const b = out('btn'); b.disabled = !ok;
    b.textContent = amt > 0 ? (m === 'topup' ? 'Пополнить на ' : m === 'mobile' || m === 'bill' || m === 'fine' ? 'Оплатить ' : 'Перевести ') + num(amt + fee) + ' ₽' : (m === 'topup' ? 'Пополнить' : m === 'mobile' || m === 'bill' || m === 'fine' ? 'Оплатить' : 'Перевести');
    p.amt = amt; p.fee = fee;
  }

  /* ---------- actions ---------- */
  const OPT_ACCS = ['cur', 'cred', 'sav'];
  const BOT = [
    [/кешб|бонус/i, () => 'На бонусном счёте ' + S.bonus.toLocaleString('ru-RU') + ' бонусов. Категории на январь: ' + S.cb.map(k => CB.find(c => c[0] === k)[1]).join(', ') + '. Поменять можно в «Кешбэк и бонусы» на главной.'],
    [/реквиз/i, () => 'Реквизиты текущего счёта: ' + S.accs.cur.full + ', БИК 044525256. Скопировать их можно на экране счёта → «Реквизиты».'],
    [/заблок|блок/i, () => 'Карту можно заблокировать сразу: Главная → Текущий счёт → карта → «Заблокировать». Разблокировать тоже можно в приложении.'],
    [/оператор|человек/i, () => 'Соединяю с оператором. Среднее время ответа сейчас — 2 минуты.'],
    [/перев|отправ/i, () => 'Перевести можно в «Платежи» → «По номеру телефона». По СБП без комиссии до 100 000 ₽ в месяц.'],
    [/./, () => 'Понял вас. Уточню у коллег и вернусь с ответом. А пока могу помочь с переводами, картами и кешбэком.']
  ];
  function say(t) {
    if (!t.trim() || S.typing) return;
    S.chat.push({ me: true, t: t.trim() }); S.typing = true; api.refresh();
    setTimeout(() => { S.typing = false; S.chat.push({ me: false, t: BOT.find(([r]) => r.test(t))[1]() }); api.refresh(); }, 1100);
  }
  function sheetOpts(title, items) {
    return '<div class="rb-sh"><h3>' + title + '</h3>' + items + '<button class="rb-btn rb-btn--g" data-a="sheet-close">Закрыть</button></div>';
  }
  const act = {
    hide: () => { S.hide = !S.hide; api.toast(S.hide ? 'Балансы скрыты' : 'Балансы видны'); api.refresh(); },
    exp: d => { S.open[d.id] = !S.open[d.id]; api.refresh(); },
    acc: d => { S.seg = 'act'; api.push('acc', { id: d.id }); },
    card: d => { S.reveal = null; api.push('card', { id: d.id }); },
    seg: d => { S.seg = d.k; api.refresh(); },
    reveal: (d, el) => { const id = el.closest('.mx-scr')._s.p.id; S.reveal = S.reveal === id ? null : id; api.refresh(); },
    block: d => { const c = cardById(d.id); c.blocked = !c.blocked; api.toast(c.blocked ? 'Карта •• ' + c.last + ' заблокирована' : 'Карта •• ' + c.last + ' снова работает'); if (c.blocked) notify('Карта •• ' + c.last + ' заблокирована', 'Разблокировать можно в приложении'); api.refresh(); },
    limit: d => { const c = cardById(d.id); S.lim = c.limit; api.sheet(() => '<div class="rb-sh"><h3>Лимит на покупки</h3><p>В месяц по карте •• ' + c.last + '</p><b class="rb-sh-big" data-out="lim">' + num(S.lim) + ' ₽</b><input type="range" min="10000" max="500000" step="10000" value="' + S.lim + '" data-in="lim" class="rb-range" aria-label="Лимит"><div class="rb-range-l"><span>10 000</span><span>500 000</span></div><button class="rb-btn" data-a="limsave" data-id="' + c.id + '">Сохранить</button></div>'); },
    limsave: d => { cardById(d.id).limit = S.lim; api.closeSheet(); api.toast('Лимит изменён: ' + num(S.lim) + ' ₽'); api.refresh(); },
    copypan: d => { const c = cardById(d.id); try { navigator.clipboard.writeText(c.pan.replace(/\s/g, '')); } catch (_) {} api.toast('Номер карты скопирован'); },
    req: d => { const a = accById(d.id); api.sheet(() => sheetOpts('Реквизиты', '<dl class="rb-dl">' + [['Получатель', 'Константин Б.'], ['Счёт', a.full], ['Банк', 'ПАО Росбанк'], ['БИК', '044525256'], ['Корр. счёт', '30101 810 0 0000 0000256']].map(([k, v]) => '<div><dt>' + k + '</dt><dd>' + v + '</dd></div>').join('') + '</dl><button class="rb-btn" data-a="copyreq">' + ic.copy + 'Скопировать всё</button>')); },
    copyreq: () => { api.closeSheet(); api.toast('Реквизиты скопированы'); },
    statement: () => api.sheet(() => sheetOpts('Справки и выписки', ['Выписка за декабрь', 'Справка об остатке', 'Справка для визы'].map(t => '<button class="rb-li" data-a="stmt" data-t="' + t + '"><span class="rb-li-i">' + ic.file + '</span><b>' + t + '</b>' + ic.right + '</button>').join(''))),
    stmt: d => { api.closeSheet(); api.toast(d.t + ' — отправим на почту за 5 минут'); },
    rename: d => { const a = accById(d.id); api.sheet(() => '<div class="rb-sh"><h3>Название счёта</h3><label class="rb-in"><small>Как вы хотите его видеть</small><input data-in="rn" value="' + esc(a.name) + '" maxlength="24" data-enter="rnsave" data-id="' + d.id + '"></label><button class="rb-btn" data-a="rnsave" data-id="' + d.id + '">Сохранить</button></div>'); setTimeout(() => { const i = api.app.querySelector('[data-in=rn]'); if (i) { i.focus(); i.select(); } }, 300); },
    rnsave: d => { const i = api.app.querySelector('[data-in=rn]'); const v = i && i.value.trim(); if (v) accById(d.id).name = v; api.closeSheet(); api.toast('Счёт переименован'); api.refresh(); },
    close: d => api.sheet(() => '<div class="rb-sh"><h3>Закрыть счёт?</h3><p>' + (S.cards.some(c => c.acc === d.id) ? 'К счёту привязаны карты. Сначала переведите остаток и закройте карты — тогда счёт закроется сразу.' : 'Остаток ' + rub(accById(d.id).bal, true) + ' нужно будет перевести на другой счёт.') + '</p><button class="rb-btn rb-btn--g" data-a="sheet-close">Понятно</button></div>'),
    newcard: () => api.sheet(() => '<div class="rb-sh"><h3>Новая карта</h3>' + [['Visa Platinum', 'Кешбэк до 7%, обслуживание 0 ₽'], ['Мир Классическая', 'Для пенсий и соцвыплат'], ['Цифровая карта', 'Сразу в приложении']].map(([t, s], i) => '<button class="rb-li" data-a="order" data-t="' + t + '"><span class="rb-cm rb-cm--' + ['navy', 'blue', 'red'][i] + '"><em></em></span><div><b>' + t + '</b><span>' + s + '</span></div>' + ic.right + '</button>').join('') + '</div>'),
    order: d => {
      api.closeSheet();
      if (d.t === 'Цифровая карта') { S.cards.push({ id: 'dg' + Date.now(), name: 'Цифровая Visa', last: String(1000 + Math.floor(Math.random() * 8999)), pan: '4276 3801 0000 ' + '7781', exp: '12/30', acc: 'cur', sys: 'VISA', digital: true, blocked: false, limit: 100000, tone: 'blue' }); api.toast('Цифровая карта выпущена'); }
      else { S.newCard = true; api.toast(d.t + ' — заказана, доставим 26 декабря'); }
      S.open.cur = true; api.refresh();
    },
    pay: (d) => api.push('pay', { m: d.m, from: d.from, to: d.to, title: d.title, amt: d.amt ? +d.amt : 0 }),
    amt: (d, el) => { const scr = el.closest('.mx-scr'); const i = scr.querySelector('[data-in=amt]'); i.value = (+d.v).toLocaleString('ru-RU'); upd(scr); },
    pick: (d, el) => {
      const scr = el.closest('.mx-scr'), p = scr._p;
      const opts = (d.k === 'from' && p.m === 'topup' ? ['ext'] : []).concat(OPT_ACCS);
      api.sheet(() => sheetOpts(d.k === 'from' ? 'Откуда' : 'Куда', opts.map(id => id === 'ext'
        ? '<button class="rb-li" data-a="pickset" data-k="' + d.k + '" data-id="ext"><span class="rb-ai rb-ai--grey rb-ai--s">' + ic.card + '</span><div><b>Карта другого банка</b><span>•• 4417</span></div>' + (p[d.k] === id ? ic.check : '') + '</button>'
        : '<button class="rb-li" data-a="pickset" data-k="' + d.k + '" data-id="' + id + '">' + accIcon(accById(id)).replace('rb-ai', 'rb-ai rb-ai--s') + '<div><b>' + accById(id).name + ' ' + accById(id).num + '</b><span>' + rub(accById(id).bal) + '</span></div>' + (p[d.k] === id ? ic.check : '') + '</button>').join('')));
    },
    pickset: d => { const scr = api.top(); scr._s.p[d.k] = d.id; const amt = scr.querySelector('[data-in=amt]').value; api.closeSheet(); api.refresh(); const s2 = api.top(); s2.querySelector('[data-in=amt]').value = amt; upd(s2); },
    dopay: (d, el) => {
      const scr = el.closest('.mx-scr'), p = scr._p;
      el.disabled = true; el.innerHTML = '<span class="mx-spin"></span>Отправляем…';
      setTimeout(() => {
        const total = p.amt + (p.fee || 0);
        if (p.from !== 'ext') accById(p.from).bal -= total;
        if (p.to && S.accs[p.to]) accById(p.to).bal += p.amt;
        const k = { phone: 'tr', card: 'tr', own: 'tr', topup: 'in', mobile: 'mob', bill: 'bill', fine: 'tr' }[p.m];
        const title = { phone: 'Перевод по СБП', card: 'Перевод на карту', own: 'Между счетами', topup: 'Пополнение', mobile: 'Мобильная связь', bill: p.title, fine: 'Штраф ГИБДД' }[p.m];
        if (p.m === 'own') { addTx('Перевод между счетами', 'На ' + accById(p.to).name, -p.amt, p.from, 'tr'); addTx('Перевод между счетами', 'С ' + accById(p.from).name, p.amt, p.to, 'in'); }
        else if (p.m === 'topup') addTx('Пополнение с карты •• 4417', 'Карта другого банка', p.amt, p.to, 'in');
        else addTx(p.rec ? p.rec.split(' · ')[0] : title, title, -total, p.from, k);
        if (p.m === 'fine') S.finePaid = true;
        notify((p.m === 'topup' ? 'Зачисление ' : 'Списание ') + num(total) + ' ₽', title + (p.rec ? ' · ' + p.rec : ''));
        api.push('ok', { amt: total, title: p.m === 'topup' ? 'Счёт пополнен' : p.m === 'mobile' || p.m === 'bill' || p.m === 'fine' ? 'Оплачено' : 'Перевод отправлен', to: p.rec || '', rows: [['Списано с', p.from === 'ext' ? 'Карта •• 4417' : accById(p.from).name + ' ' + accById(p.from).num], ['Комиссия', num(p.fee || 0) + ' ₽'], ['Статус', 'Исполнен']] });
      }, 1100);
    },
    receipt: () => api.toast('Квитанция сохранена в «Файлы»'),
    done: () => { const t = api.tab; api.go(t, [{ name: { home: 'home', pays: 'pays', hist: 'hist', shop: 'shop', chat: 'chat' }[t] }]); },
    fines: () => api.push('fines'),
    checkfines: () => { S.fineLoading = true; api.refresh(); setTimeout(() => { S.fineLoading = false; S.fineChecked = true; api.refresh(); }, 1300); },
    hf: d => { S.hf = d.k; api.refresh(); },
    tx: d => { const x = S.tx[d.i]; api.sheet(() => '<div class="rb-sh rb-sh--c">' + avatar(x.k).replace('rb-tx-i', 'rb-tx-i rb-tx-i--big') + '<h3>' + esc(x.t) + '</h3><b class="rb-sh-big' + (x.a > 0 ? ' is-in' : '') + '">' + sgn(x.a) + '</b><p>' + esc(x.c) + ' · ' + x.d + '</p><dl class="rb-dl">' + [['Счёт', accById(x.acc).name + ' ' + accById(x.acc).num], ['Статус', 'Исполнена'], ['Кешбэк', x.a < 0 ? '+' + Math.round(-x.a * .01) + ' бонусов' : '—']].map(([k, v]) => '<div><dt>' + k + '</dt><dd>' + v + '</dd></div>').join('') + '</dl><button class="rb-btn rb-btn--g" data-a="sheet-close">Закрыть</button></div>'); },
    offer: d => { const o = OFFERS.find(x => x.id === d.id); api.sheet(() => '<div class="rb-sh"><div class="rb-sh-ban rb-ban--' + o.tone + '"><em>' + o.big + '<small>' + o.unit + '</small></em></div><h3>' + o.t + '</h3><p>' + o.s + '. Решение придёт в приложение, карту или договор привезёт курьер.</p>' + (S.sent[o.id] ? '<div class="rb-sentbox">' + ic.check + 'Заявка отправлена — ответим сегодня</div>' : '<button class="rb-btn" data-a="apply" data-id="' + o.id + '">Оформить онлайн</button>') + '</div>'); },
    apply: (d, el) => { el.disabled = true; el.innerHTML = '<span class="mx-spin"></span>Отправляем заявку…'; setTimeout(() => { S.sent[d.id] = true; notify('Заявка принята', OFFERS.find(x => x.id === d.id).t); api.refresh(); }, 1000); },
    cashback: () => api.push('cashback'),
    cb: d => { const i = S.cb.indexOf(d.k); if (i >= 0) S.cb.splice(i, 1); else if (S.cb.length < 3) S.cb.push(d.k); else api.toast('Можно выбрать только 3 категории'); api.refresh(); },
    cbsave: () => { api.toast('Категории на январь сохранены'); api.pop(); },
    spend: () => api.sheet(() => sheetOpts('Компенсировать покупку', S.tx.filter(x => x.a < 0 && -x.a <= S.bonus).slice(0, 4).map(x => '<button class="rb-li" data-a="comp" data-i="' + S.tx.indexOf(x) + '">' + avatar(x.k) + '<div><b>' + esc(x.t) + '</b><span>' + x.d + '</span></div><strong>' + num(-x.a) + ' ₽</strong></button>').join(''))),
    comp: d => { const x = S.tx[d.i]; S.bonus -= Math.round(-x.a); accById(x.acc).bal += -x.a; addTx('Компенсация бонусами', esc(x.t), -x.a, x.acc, 'in'); api.closeSheet(); api.toast('Вернули ' + num(-x.a) + ' ₽ за «' + x.t + '»'); api.refresh(); },
    upcoming: () => api.push('upcoming'),
    notif: () => api.push('notif'),
    readall: () => { S.notifs.forEach(n => n.unread = false); api.refresh(); },
    profile: () => api.sheet(() => '<div class="rb-sh rb-sh--c"><span class="rb-ava rb-ava--big">К</span><h3>Константин Б.</h3><p>+7 (916) ••• ••-42 · Премиум</p><dl class="rb-dl">' + [['Клиент с', '2019 года'], ['Персональный менеджер', 'Ирина Волкова'], ['Вход', 'По Face ID']].map(([k, v]) => '<div><dt>' + k + '</dt><dd>' + v + '</dd></div>').join('') + '</dl><button class="rb-btn rb-btn--g" data-a="sheet-close">Закрыть</button></div>'),
    qr: d => say(d.t),
    send: () => { const i = api.top().querySelector('[data-in=msg]'); const t = i ? i.value : ''; if (i && t.trim()) i.value = ''; say(t); }
  };

  const tabs = [
    { id: 'home', root: 'home', t: 'Главный', i: 't_home' },
    { id: 'pays', root: 'pays', t: 'Платежи', i: 't_pay' },
    { id: 'hist', root: 'hist', t: 'История', i: 't_hist' },
    { id: 'shop', root: 'shop', t: 'Витрина', i: 't_shop' },
    { id: 'chat', root: 'chat', t: 'Диалоги', i: 't_chat' }
  ];
  const api = MX(view, {
    w: 360, cls: 'rb', tab: 'home', tabs, screens, act,
    tabbar: cur => tabs.map(t => '<button class="mx-tab' + (t.id === cur ? ' is-on' : '') + '" data-tab="' + t.id + '">' + ic[t.i] + t.t + '</button>').join(''),
    onInput(el) {
      const k = el.dataset.in, scr = el.closest('.mx-scr');
      if (k === 'phone') { const f = fmtPhone(el.value); el.value = f.s; scr._p.phone = f.s; upd(scr); }
      else if (k === 'pan') { const d = el.value.replace(/\D/g, '').slice(0, 16); el.value = d.replace(/(\d{4})(?=\d)/g, '$1 '); scr._p.pan = d; upd(scr); }
      else if (k === 'ls') { const d = el.value.replace(/\D/g, '').slice(0, 10); el.value = d; scr._p.ls = d; upd(scr); }
      else if (k === 'amt') { let v = el.value.replace(/[^\d,.]/g, '').replace('.', ','); const [a, b] = v.split(','); v = (a ? (+a.slice(0, 9)).toLocaleString('ru-RU') : '') + (b !== undefined ? ',' + b.slice(0, 2) : ''); el.value = v; upd(scr); }
      else if (k === 'lim') { S.lim = +el.value; const o = api.app.querySelector('[data-out=lim]'); if (o) o.textContent = num(S.lim) + ' ₽'; }
    }
  });
})();
