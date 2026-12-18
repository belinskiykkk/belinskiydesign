/* =========================================================
   CONFIG — replace these with your real links and data
   ========================================================= */
const CONFIG = {
  telegram: 'https://t.me/design_badman',
  telegramHandle: '@design_badman',
  cv: 'https://docs.google.com/document/d/1_i4bTUx2DDxh657j1yRCmiogHx8ZfnYRnIIQrEBzAKo/mobilebasic',
  spotify: 'https://open.spotify.com/playlist/2Y2HkJjjacSkmUVezmP9tj',
  /* One random track is shown on each visit. Cover images live in assets/tracks/<id>.jpg */
  playlist: [
    { id: '1PHkhLxTaMP0UOB75zA3CJ', title: 'Si Ai (Marshmello & Ukay Remix)', artist: 'Tayna, Marshmello, UKAY' },
    { id: '4x6jx7AeSyE7PlQTdCjIJs', title: 'Thandaza', artist: '&ME, Rampa, Adam Port, Keinemusik' },
    { id: '0nZUQdt97RJ429I0FuAO2r', title: 'Crazy For It', artist: 'Rampa, Adam Port, &ME, Boys Noize' },
    { id: '3nnStd7PMGgrN0tfmdhv3j', title: 'Positions', artist: 'Stryv, Malachiii, Adam Port' },
    { id: '2GwsSbo6IbNDVvcm9rtmal', title: 'Say What', artist: 'Rampa, Adam Port, &ME, chuala' },
    { id: '1BJJbSX6muJVF2AK7uH1x4', title: 'Move', artist: 'Adam Port, Stryv, Keinemusik, Orso, Malachiii' },
    { id: '0WS1qLcXKsCGt5e3dqq30S', title: 'Forever (feat. Malou & Yuna)', artist: 'HUGEL, Diplo, Malou, Yuna' },
    { id: '5nPbKG04fhLkIAjcPFaZq7', title: 'I Adore You (feat. Daecolm)', artist: 'HUGEL, Topic, Arash, Daecolm' }
  ]
};

/* =========================================================
   Copy (RU / EN)
   ========================================================= */
const I18N = {
  ru: {
    'hp.hint': 'Кликабельный прототип · начните с «Анализов»',
    'c4.webAlt': 'Интернет-банк Росбанка: главная, «Мои продукты»', 'c4.protoTitle': 'Интерактивный прототип мобильного приложения Росбанка',
    'rb.web': 'Веб', 'rb.mob': 'Мобильная', 'rb.viewAria': 'Версия',
    you: 'Вы',
    zoom: 'Открыть на весь экран', close: 'Закрыть', prev: 'Назад', next: 'Вперёд',
    'ph.before': 'До редизайна', 'ph.after': 'После', 'ph.pay': 'Платёж', 'ph.themeAria': 'Тема экранов',
    'itc.desc': 'Финтех-компания: продукты для оптимизации бизнес-процессов клиентов по всему миру',
    'itc.p1': 'Портал', 'itc.p2': 'Дизайн-система',
    'ds.tabsAria': 'Компоненты', 'ds.themeAria': 'Тема компонентов', 'ds.docTab': 'Описание',
    'ds.docAlt': 'Описание компонента Checkbox: название, назначение, визуальная структура, варианты использования',
    'c6.tags': 'B2B · B2C · Mobile + Web',
    'c6.title': 'Дизайн-система',
    'c6.hook': 'Единая библиотека компонентов, UX-паттерны и гайдлайны для mobile и web — со светлой и тёмной темой. Компоненты можно потрогать: переключайте вкладки и тему.',
    'c6.p': [
      'Отсутствие полноценной дизайн-системы приводило к критическим различиям в продуктах, что негативно сказывалось на восприятии продуктов пользователями и масштабировании продуктов.',
      'Команда тратила огромное количество ресурсов на отрисовку и вёрстку повторяющихся элементов с нуля.',
      'Сложный онбординг из-за отсутствия единого источника правды: новым сотрудникам было трудно войти в работу, а дизайн-долг копился.'
    ],
    'c6.s': [
      'Спроектировал и внедрил единую дизайн-систему: библиотеку компонентов, UX-паттерны и гайдлайны.',
      'Описал логику поведения элементов, состояния и правила использования компонентов, чтобы синхронизировать работу дизайна и фронтенда.',
      'Перевёл текущие интерфейсы на компонентную базу, обеспечив консистентность продуктов.'
    ],
    'c6.r': [
      'Существенно сократилось время на проектирование и вёрстку новых экранов благодаря готовым библиотекам.',
      'Визуальное и логическое единство интерфейсов.',
      'Быстрая адаптация интерфейса под новые задачи бизнеса.'
    ],
    'ama.p1': 'Кабинет партнёра финансового менеджера',
    'ama.desc': 'Консьерж-сервис премиум-класса для клиентов private banking',
    'c5.tags': 'B2B · Web',
    'crm.step1': 'Выбор кейсов', 'crm.step2': 'Куда перенести', 'crm.step3': 'Подтверждение', 'crm.done': 'Кейсы перенесены', 'crm.alt1': 'Шаг 1: выбор кейсов для переноса', 'crm.alt2': 'Шаг 2: выбор клиента и программы', 'crm.alt3': 'Шаг 3: подтверждение переноса',
    'c5.title': 'CRM: перенос кейсов',
    'c5.hook': 'Флоу переноса кейсов в другую программу или к другому клиенту — за три шага',
    'c2crm.alt': 'Интерактивный макет CRM: раздел «Звонки» в карточке клиента',
    'c5.p': [
      'Кейс в неверной программе или на другом клиенте нельзя было перенести — только пересоздать вручную.',
      'При пересоздании терялась история и задачи, появлялись дубли.'
    ],
    'c5.s': [
      'Флоу переноса из трёх шагов: выбор кейсов → куда переносим → подтверждение.',
      'Поиск, фильтры и группировка по программам — можно выбрать сразу всю группу.',
      'Перенос в другую программу текущего клиента в один клик или к другому клиенту через поиск.'
    ],
    'c5.r': [
      'Несколько кейсов переносятся за одну операцию вместо ручного пересоздания.',
      'История, задачи и контакты сохраняются — без дублей и потери контекста.'
    ],
    'c1.tags': 'B2B · Mobile',
    'c2.tags': 'FinTech · B2C · Mobile',
    'c3.tags': 'HealthTech · B2C · Mobile',
    'c4.tags': 'Banking · B2C · Web + Mobile',
    playlistAria: 'Плейлист в Spotify', nowPlaying: 'Сейчас в плейлисте',
    contactsAria: 'Контакты',
    tagline: '<span class="hl-line">Проектирую сложные интерфейсы</span><br><span class="hl-line">и&nbsp;масштабируемые дизайн-системы</span>',
    name: 'Константин',
    light: 'Светлая', dark: 'Тёмная', themeLabel: 'Тема',
    lead: 'Продуктовый дизайнер с&nbsp;<b>6+&nbsp;годами опыта</b> <span class="nw">в&nbsp;<b>Fintech, E&#8209;com и&nbsp;HealthTech</b> продуктах.</span><br>Предыдущее место работы&nbsp;—&nbsp;АМА.',
    photoAlt: 'Константин',
    selected: 'Кейсы',
    contact: 'Связаться', quickAria: 'Быстрые контакты', toTop: 'Наверх', clickMe: 'Покликай меня',
    'pg.title': 'Портфолио изучено', 'pg.of': 'из', 'pg.cases': 'кейсов', 'pg.panel': 'Прогресс просмотра', 'pg.open': 'Показать прогресс просмотра',
    'pg.hint': 'Откройте все кейсы и долистайте до конца — в финале ждёт сюрприз.', 'pg.done': 'Вы изучили всё портфолио! Давайте знакомиться — обсудим вашу задачу.',
    'pg.cta': 'Написать в Telegram', 'pg.toast': 'Кейс изучен', 'pg.toastDone': 'Портфолио изучено на 100%', 'pg.close': 'Закрыть', 'pg.level': 'Уровень',
    'pg.levels': ['Только начали', 'Разведка', 'Входим во вкус', 'Полпути', 'Почти профи', 'Финишная прямая', 'Всё изучено 🏆'],
    'pe.title': 'Переосмысление кабинета партнёра', 'pe.status': 'Концепт · презентован CPO', 'pe.tags': 'B2B · Mobile',
    'pe.hook': 'Как превратить статичный профиль партнёра финансового менеджера в инструмент управления заработком, геймификации и мотивации — концепт, с которым я пришёл к CPO',
    'h.hypothesis': 'Гипотеза', 'h.possible': 'Возможный результат',
    'pe.p': [
      '«Профиль» партнёра финансового менеджера носил чисто административный характер: список настроек, паспортные данные, кнопка выхода.',
      'Нет мотивации к росту: интерфейс не показывал, сколько партнёр мог бы заработать относительно лучших игроков рынка, — не было ориентира на лидеров.'
    ],
    'pe.a': [
      'Если дать партнёру наглядный график по кварталам, ориентир на топовых партнёров и понятные награды за каждый шаг в 2 000 000 ₽, повторный объём сделок вырастет за счёт регулярного удержания внимания внутри приложения.'
    ],
    'pe.s': [
      'Выделил сценарий «Заработок» в отдельный интерактивный хаб с прозрачной аналитикой по кварталам (Q1–Q4).',
      'ТОП-10 как ориентир: система берёт 10 похожих финансовых менеджеров за прошлый квартал, и максимальный доход среди них становится 100% прогресс-бара — партнёр видит не абстрактный «потолок», а достижимый результат лучших коллег.',
      'Пошаговая система наград: за каждые 2 000 000 ₽ заработка партнёр открывает новую ачивку, бонус или повышенный процент комиссионных.',
      'Прогресс-бар с подсказкой «Заработайте ещё 129 000 ₽ за Q4 и получите…» подталкивает к завершению подвисших сделок.',
      'Цветовые статусы диапазонов — от «до 1,5 млн» до «от 4,5 млн и выше» — и согласование заработка за квартал одной кнопкой.'
    ],
    'pe.r': [
      'Прозрачность: партнёр видит детальную историю доходов и сравнение с прошлым кварталом — меньше обращений в саппорт и финотдел.',
      'Мотивация: понятный ориентир на лидеров и ачивки за каждые 2 000 000 ₽ — рост среднего чека и повторных продаж.',
      'Согласование: подтверждение заработка одной кнопкой — операционная защита от споров по выплатам комиссионных.'
    ],
    'pe.altProfile': 'Профиль партнёра с заработком за год', 'pe.altEarn': 'Экран «Заработок» с аналитикой по кварталам',
    'erm.title': 'Электронное рабочее место врача', 'erm.company': 'Медицинская система с нуля', 'erm.status': 'Концепт · Handoff to dev', 'erm.tags': 'HealthTech · B2B · Web',
    'erm.hook': 'ЭРМ терапевта на приёме пациента: протокол, медкарта и назначения на одном экране — чтобы врач смотрел на пациента, а не в монитор',
    'erm.hint': 'Всё живое: заполняйте разделы, найдите код МКБ-10, примените шаблон, добавьте назначение и подпишите протокол',
    'erm.p': [
      'На приём у участкового терапевта — <mark class="kpi">15–20 минут</mark>, а 18–22 пациента в день не оставляют запаса. Большая часть времени уходит не на пациента, а на набор текста в МИС.',
      'Медкарта, протокол и назначения живут в разных вкладках — врач кликает и переключается, всю сессию глядя в монитор, а не на человека напротив.',
      'Критичные факты прячутся в истории болезни: аллергию на препарат легко пропустить и назначить лекарство с аллергеном.',
      'Сбой сети или случайно закрытый браузер — и незаконченный протокол приходится набирать заново.',
      'Лишние поля, модалки и предупреждения «на всякий случай» — к ним привыкают и перестают читать. Ошибки в протоколе потом всплывают замечаниями ОМС/ДМС.'
    ],
    'erm.a': [
      'Собрал персону «Др. Иванов И.И.» — участковый терапевт, 38 лет, 12 лет в медицине, уверенный пользователь ПК, работает на мониторе 22″ 1440×900 с токеном ЭЦП.',
      'Разложил приём по минутам: цель — не больше 3–5 минут на ввод в МИС, а 12–15 минут оставить на осмотр и диалог. Осмотр (давление и т.д.) врач проводит, не отворачиваясь надолго от пациента.',
      'Выписал 5 болей: клики и переключения вкладок, страх потерять данные, перегруз деталями, долгий поиск динамики АД и анализов в медкарте, риск ошибки при выписке лекарств.',
      'Сформулировал, что врачу помогает: цветовая подсветка алертов (аллергия, АД > 140/90), шаблоны типового осмотра в 1–2 клика, прозрачный статус «заполнено / черновик / готово к подписи» и отсутствие лишних переходов.',
      'Прописал сценарий-эталон: «открываю приём и за 3 секунды вижу аллергию на пенициллин → отмечаю жалобы и выбираю шаблон → АД 150/90 подсвечивается → в два клика МКБ-10 и безопасный препарат → Ctrl+Enter».'
    ],
    'erm.s': [
      'Один экран в три колонки под 1440×900: слева пациент и навигация по 7 разделам протокола с прогрессом, в центре протокол, справа медкарта, анализы и шаблоны. Никаких переходов.',
      'Аллергия и хронические заболевания закреплены в карточке пациента и продублированы красным алертом в протоколе — видны в первые секунды.',
      'Шаблоны «АГ: стандартный осмотр», «Норма терапевтическая», «Стол №10» заполняют разделы в один клик — врач только точечно правит.',
      'Отклонения подсвечиваются прямо в поле: АД ≥ 140/90 становится оранжевым со стрелкой. Динамика давления — графиком во вкладке «Анализы», без листания старых записей.',
      'Автоконтроль безопасности: каждое назначение сверяется с аллергиями. Препарат из группы пенициллинов блокируется ещё до подписи.',
      'Автосохранение и модалка «Проблемы с сетью» с сохранением черновика — текст не теряется. Подпись ЭП — по Ctrl+Enter с подтверждением, а незаполненные обязательные разделы подсвечиваются до подписи.',
      'Handoff: описал для разработки все состояния — заполнено / заполняется / не заполнено, ошибки валидации, конфликт назначений, модалки подписи, сбоя сети и успеха.'
    ],
    'erm.r': [
      'Ввод протокола — <mark class="kpi">3–5 минут</mark> вместо большей части приёма: остальное время врач смотрит на пациента.',
      '<mark class="kpi">0</mark> назначений с аллергеном: конфликт ловится до подписи, а не на приёме у аллерголога.',
      'Ни одного потерянного протокола при сбое сети или закрытой вкладке.',
      'Меньше замечаний ОМС/ДМС: протокол нельзя подписать с пустыми обязательными разделами.'
    ],
    'erm.personaTitle': 'Персона', 'erm.p3d': '3D-модель врача — можно покрутить', 'erm.drag': '⟲ Покрути меня',
    'erm.pName': 'Др. Иванов И.И.', 'erm.pClass': 'Класс: врач-терапевт участковый · амбулаторное отделение',
    'erm.sAge': 'лет', 'erm.sExp': 'лет в медицине', 'erm.sPat': 'пациента в день', 'erm.sMin': 'минут на приём',
    'erm.b1': 'Цифровая грамотность', 'erm.b1v': 'уверенный', 'erm.b2': 'Терпимость к перегруженному UI', 'erm.b2v': 'почти ноль', 'erm.b3': 'Время на ввод в МИС', 'erm.b3v': 'цель ≤ 3–5 мин',
    'erm.inv': 'Инвентарь', 'erm.i1': 'Монитор 22″', 'erm.i2': 'Клавиатура', 'erm.i2s': 'и мышь', 'erm.i3': 'Токен ЭЦП', 'erm.i3s': 'для подписи', 'erm.i4': 'Тонометр', 'erm.i4s': 'осмотр на приёме',
    'erm.quests': 'Квесты приёма',
    'erm.q': [
      'Собрать анамнез и не упустить критичное (аллергии)',
      'Уложиться в 3–5 минут ввода текста в МИС',
      'Выписать назначения без противопоказаний',
      'Подписать протокол ЭП без замечаний ОМС/ДМС'
    ],
    'erm.debuffs': 'Дебаффы · боли', 'erm.buffs': 'Баффы · что помогает',
    'erm.deb': [
      ['Слишком много кликов', 'Карта, протокол и назначения — на одном экране'],
      ['Страх потерять данные', 'Автосохранение и черновик при сбое сети'],
      ['Перегруз деталями', 'Только нужные поля и один алерт на риск'],
      ['Долгий поиск в медкарте', 'Динамика АД графиком во вкладке «Анализы»'],
      ['Риск ошибки в лекарствах', 'Автоконтроль назначений против аллергий']
    ],
    'erm.buf': [
      ['Считываемость', 'Цветовые алерты: аллергия, АД > 140/90'],
      ['Шаблоны', 'Типовой осмотр в 1–2 клика'],
      ['Прозрачный статус', 'Прогресс: что заполнено, что в черновике, что готово'],
      ['Без переходов', 'Всё на одном рабочем столе']
    ],
    'erm.tipDef': 'Нажмите на дебафф — покажу, чем дизайн его контрит',
    'erm.counter': 'Контр-решение',
    'erm.say': ['Открываю приём и за 3 секунды вижу аллергию на пенициллин', 'Пока пациент рассказывает — отмечаю жалобы и выбираю шаблон', 'Забиваю АД 150/90 — система подсвечивает', 'В два клика МКБ-10, безопасный препарат и Ctrl+Enter'],
    'erm.questDone': 'Приём завершён! +100 XP',
    'concepts': 'Концепты', 'gi.title': 'Go Invest', 'gi.status': 'Концепт', 'gi.tags': 'FinTech · B2C · Mobile',
    'gi.hook': 'Концепт инвест-приложения для новичков: готовые коллекции идей и мини-тест, который за 3 вопроса подбирает коллекцию под риск-профиль',
    'h.idea': 'Идея', 'h.hyp': 'Гипотезы',
    'gi.p': [
      'Новичку сложно начать инвестировать: тысячи бумаг, непонятные термины и страх ошибиться с первой покупкой.',
      'Каталог активов не отвечает на главный вопрос — «во что вложить именно мне».'
    ],
    'gi.s': [
      'Коллекции — готовые наборы бумаг вокруг понятной идеи («Вклад в будущее», «Чистая энергия»): на карточке сразу видны доходность, минимальная сумма и уровень риска.',
      'Мини-тест из 3 вопросов определяет риск-профиль и предлагает две подходящие коллекции.',
      'Короткий путь покупки: «Почему это работает?» → сумма от 500 ₽ → коллекция в портфеле с графиком доходности.'
    ],
    'gi.r': [
      'Мини-тест повысит конверсию из каталога в первую покупку у новичков.',
      'Порог от 500 ₽ и понятный уровень риска снизят страх первой инвестиции.'
    ],
    'case.open': 'Смотреть кейс', 'case.back': 'Все кейсы', 'case.aria': 'Кейс', 'case.more': 'Другие кейсы', 'case.nextLabel': 'Следующий кейс',
    'f.role': 'Роль', 'f.platform': 'Платформа', 'f.status': 'Статус',
    'pfm.altOrders': 'Экран «Заказы»: статусы заказа монет', 'pfm.altCoin': 'Карточка монеты в кабинете партнёра',
    protoLoading: 'Загружаю прототип…', protoOpen: 'Открыть прототип', protoOpenSub: 'Кликабельный, откроется в Figma',
    cta: 'Подробнее', ctaClose: 'Свернуть',
    'h.problem': 'Проблемы до внедрения', 'h.research': 'Исследование и анализ', 'h.solution': 'Решение', 'h.result': 'Результат',

    'c1.company': 'АМА Консьерж',
    'c1.title': 'Кабинет партнёра финансового менеджера',
    'c1.protoTitle': 'Интерактивный прототип: биржа монет в кабинете партнёра финансового менеджера', 'c1.protoHint': 'Прототип кликабельный · открыть в Figma',
    'c1.hook': 'Биржа монет в мобильном приложении: как я закрыл разрыв между маркетплейсом и сделкой — сквозная покупка от выбора актива до партнёрского апрува',
    'c1.s.crumb': 'Биржа · Монеты', 'c1.s.coin': 'Золотая монета Au 999', 'c1.s.coinSub': '31,1 г · инвестиционная', 'c1.s.buy': 'Купить',
    'c1.s.order': 'Заказ #2047', 'c1.s.st1': 'Оформлен', 'c1.s.st2': 'Апрув партнёра', 'c1.s.st3': 'Получен', 'c1.s.toast': 'Партнёр подтвердил сделку',
    'c1.p': [
      'На момент начала работы в кабинете партнёра финансового менеджера был реализован только маркетплейс с товарами — механизма продажи и покупки через биржу не было.',
      'Не был сформирован пользовательский путь от просмотра монет до оформления заказа, не были предусмотрены статусы заказа и взаимодействие с партнёром, который должен его подтверждать.',
      'Отсутствовала единая компонентная библиотека.'
    ],
    'c1.a': [
      'Изучил продуктовую и бизнес-модель, а также технические регламенты обработки заказов на стороне бэкенда и внешних партнёров.',
      'Провёл серию интервью с пользователями и сформулировал ключевую JTBD: «Когда я покупаю актив онлайн, я хочу на каждом этапе видеть корректность всех параметров и актуальный статус сделки, чтобы быть уверенным в сохранности средств и не тратить время на возвраты или звонки в поддержку».',
      'Совместно с CPO построил User Story, внедрил профили пользователей и зафиксировал продуктовые ограничения.'
    ],
    'c1.s': [
      'Спроектировал биржу монет и end-to-end сценарий от детальной страницы до оформления заказа.',
      'Добавил сценарий покупки монет и статусы заказа на разных этапах с учётом взаимодействия с маркетплейсом: оформление заказа → апрув от партнёра → актуальный статус у пользователя.',
      'Создал компонентную библиотеку с учётом масштабирования продукта.'
    ],
    'c1.r': [
      'Создан полноценный сценарий работы с товарами.',
      'Пользователь получил понятный и последовательный путь от выбора монеты до завершения заказа, плюс интеграцию с маркетплейсом.'
    ],

    'c2.company': 'ИТ Контакт',
    'c2.title': 'Портал для заёмщика',
    'c2.hook': 'Портал, в котором заёмщик управляет платежами по своему кредиту',
    'c2.s.loan': 'Мой заём', 'c2.s.left': 'Осталось выплатить', 'c2.s.paid': 'Погашено 62%', 'c2.s.early': 'Досрочно −3 мес',
    'c2.s.pay': 'Оплатить', 'c2.s.auto': 'Автоплатёж', 'c2.s.help': 'Помощь',
    'c2.s.on': 'Автоплатёж подключён', 'c2.s.next': 'Списание 15 дек · 12 400 ₽', 'c2.s.kpi': 'Подключения',
    'c2.k1': 'подключений автоплатежа', 'c2.k2': 'нагрузки на поддержку', 'c2.k3': 'retention за 3 месяца',
    'c2.a': [
      'Проанализировал саппорт-тикеты.',
      'Проанализировал пользовательский фидбэк.',
      'Провёл серию юзабилити-тестов на текущем продукте: 4 из 5 респондентов не поняли, списался ли автоплатёж, из-за чего уходили в поддержку.'
    ],
    'c2.chat': 'Типичное обращение в поддержку', 'c2.chatSub': 'Клиент · автоплатёж',
    'c2.p': [
      'Высокий уровень просроченной задолженности: низкая конверсия в автоплатежи приводила к росту операционных рисков и финансовым потерям бизнеса.',
      'Избыточная нагрузка на поддержку: непрозрачность процессов оплаты и статусов транзакций генерировала большой поток обращений.',
      'Сложная информационная архитектура препятствовала удержанию пользователей и снижала мотивацию к долгосрочному погашению займов.'
    ],
    'c2.s': [
      'Внедрил механики геймификации: спроектировал визуализацию прогресса погашения долга, чтобы мотивировать к досрочным погашениям.',
      'Оптимизировал навигацию через Sticky Bar — ключевые функции доступны в один клик.',
      'Разработал систему интерактивных сторис, которые обучают финансовой грамотности и возможностям портала без текстовой перегрузки интерфейса.'
    ],
    'c2.r': [
      '<mark class="kpi">+18%</mark> к конверсии в подключение автоплатежа благодаря контекстным предложениям.',
      '<mark class="kpi">−10%</mark> нагрузки на поддержку благодаря оптимизации UX.',
      '<mark class="kpi">+16%</mark> retention на отрезке 3 месяцев за счёт визуализации прогресса и улучшенной навигации.'
    ],

    'c3.company': 'Здоровье',
    'hpg.desc': 'Сервис о здоровье: анализы, запись к врачу, дневники и полезные материалы', 'hpg.p1': 'Мобильное приложение',
    'c3.title': 'Подбор анализов через мини-тест',
    'c3.hook': 'Персональная рекомендация анализов через короткий мини-тест вместо сложного каталога',
    'c3.s.tests': 'Анализы', 'c3.s.all': 'Все анализы', 'c3.s.f1': 'Гормоны', 'c3.s.f2': 'Кровь', 'c3.s.f3': 'Витамины',
    'c3.s.check': 'Обследование перед приёмом КОК', 'c3.s.checkSub': 'Гормоны, свёртываемость и общее состояние перед началом терапии', 'c3.s.set': 'В наборе (11):',
    'c3.s.quiz': 'Мини-тест', 'c3.s.q': 'Планируете приём КОК?', 'c3.s.yes': 'Да, в ближайший месяц', 'c3.s.no': 'Нет', 'c3.s.cart': 'Рекомендовано · в корзину',
    'c3.k1': 'прямых покупок анализов', 'c3.k2': 'добавлений в корзину',
    'c3.p': [
      'Сложность выбора: пользователи не обладают медицинскими знаниями, чтобы самостоятельно выбрать нужный комплекс анализов из предложенных.',
      'Отсутствие персонализации приводило к тому, что пользователи не понимали ценность продукта для своей ситуации.',
      'Структура раздела не вела к покупке, оставляя пользователя один на один со сложным каталогом.'
    ],
    'c3.s': [
      'Мини-тест: реализовал механику подбора анализов через короткий опросник — это позволило сегментировать пользователей и предлагать релевантные продукты, заменив «выбор из списка» персональной рекомендацией.',
      'Внедрил быструю фильтрацию по типам исследований.',
      'Спроектировал карточки чек-апов с акцентом на ценность и состав набора.'
    ],
    'c3.r': [
      '<mark class="kpi">+18%</mark> конверсии: рост прямой покупки комплексных анализов.',
      '<mark class="kpi">+24%</mark> добавлений в корзину: корзина наполняется лучше благодаря рекомендательной системе и фильтрам.'
    ],

    'c4.company': 'Росбанк',
    'rbg.desc': 'Универсальный банк: мобильное приложение и интернет-банк для частных клиентов', 'rbg.p1': 'Интернет-банк', 'rbg.p2': 'Мобильное приложение',
    'c4.title': 'Выпуск виртуальной карты',
    'c4.hook': 'Виртуальная карта, которой можно платить сразу после оформления — не дожидаясь пластика',
    'c4.s.my': 'Мои продукты', 'c4.s.p1': 'Дебетовая карта', 'c4.s.p2': 'Кредитная карта', 'c4.s.p2s': 'Лимит 300 000 ₽', 'c4.s.p3': 'Накопительный счёт',
    'c4.s.virtual': 'Виртуальная карта', 'c4.s.ready': 'Готова к оплате',
    'c4.p': [
      'Отсутствие цифровых карт заставляло пользователей ждать физический пластик, что увеличивало время до первой транзакции.',
      'Отсутствие ключевых флоу в интернет-банке.',
      'Отсутствие адаптированных компонентов для десктоп-версии.'
    ],
    'c4.s': [
      'Спроектировал механику мгновенного получения виртуальной карты.',
      'Участвовал в разработке интернет-банка, подготовил макеты для флоу «Мои продукты» и «Кредитная карта».',
      'Дополнял и документировал библиотеку компонентов.'
    ],

    connect: 'Газ знакомиться'
  },

  en: {
    'hp.hint': 'Clickable prototype · start with “Анализы”',
    'c4.webAlt': 'Rosbank internet bank: home, “My products”', 'c4.protoTitle': 'Interactive prototype of the Rosbank mobile app',
    'rb.web': 'Web', 'rb.mob': 'Mobile', 'rb.viewAria': 'Version',
    you: 'You',
    zoom: 'Open full screen', close: 'Close', prev: 'Previous', next: 'Next',
    'ph.before': 'Before', 'ph.after': 'After', 'ph.pay': 'Payment', 'ph.themeAria': 'Screen theme',
    'itc.desc': 'A fintech company building products that streamline clients’ business processes worldwide',
    'itc.p1': 'Portal', 'itc.p2': 'Design system',
    'ds.tabsAria': 'Components', 'ds.themeAria': 'Component theme', 'ds.docTab': 'Docs',
    'ds.docAlt': 'Checkbox component spec: name, purpose, visual structure, usage variants',
    'c6.tags': 'B2B · B2C · Mobile + Web',
    'c6.title': 'Design system',
    'c6.hook': 'One component library, UX patterns and guidelines for mobile and web — in light and dark themes. The components are live: switch tabs and themes.',
    'c6.p': [
      'Without a proper design system, products drifted apart in critical ways — hurting how users perceived them and making the products hard to scale.',
      'The team spent a huge amount of effort drawing and building repeating elements from scratch.',
      'Hard onboarding without a single source of truth: new people struggled to get up to speed, and design debt kept piling up.'
    ],
    'c6.s': [
      'Designed and rolled out a unified design system: component library, UX patterns and guidelines.',
      'Documented element behaviour, states and component usage rules to keep design and front-end in sync.',
      'Migrated existing interfaces onto the component base, making products consistent.'
    ],
    'c6.r': [
      'Significantly less time to design and build new screens thanks to ready-made libraries.',
      'Visual and logical consistency across interfaces.',
      'Interfaces adapt quickly to new business needs.'
    ],
    'ama.p1': 'Financial manager partner workspace',
    'ama.desc': 'A premium concierge service for private banking clients',
    'c5.tags': 'B2B · Web',
    'crm.step1': 'Pick cases', 'crm.step2': 'Where to', 'crm.step3': 'Confirm', 'crm.done': 'Cases transferred', 'crm.alt1': 'Step 1: picking cases to transfer', 'crm.alt2': 'Step 2: choosing the client and program', 'crm.alt3': 'Step 3: confirming the transfer',
    'c5.title': 'CRM: case transfer',
    'c5.hook': 'A three-step flow for moving cases to another program or client',
    'c2crm.alt': 'Interactive CRM mockup: the Calls section of a client card',
    'c5.p': [
      'A case under the wrong program or client couldn’t be moved — only recreated by hand.',
      'Recreating lost history and tasks and left duplicates.'
    ],
    'c5.s': [
      'A three-step transfer flow: pick cases → choose where → confirm.',
      'Search, filters and grouping by program — a whole group can be selected at once.',
      'One click to move to another program of the same client, or search for another client.'
    ],
    'c5.r': [
      'Several cases move in one go instead of being recreated by hand.',
      'History, tasks and contacts are kept — no duplicates, no lost context.'
    ],
    'c4.tags': 'Banking · B2C · Web + Mobile',
    'c3.tags': 'HealthTech · B2C · Mobile',
    'c2.tags': 'FinTech · B2C · Mobile',
    'c1.tags': 'B2B · Mobile',
    playlistAria: 'Playlist on Spotify', nowPlaying: 'On my playlist',
    contactsAria: 'Contacts',
    tagline: '<span class="hl-line">I design complex interfaces</span><br><span class="hl-line">and scalable design systems</span>',
    name: 'Konstantin',
    light: 'Light', dark: 'Dark', themeLabel: 'Theme',
    lead: 'Product designer with <b>6+&nbsp;years</b> <span class="nw">in <b>Fintech, E&#8209;com and HealthTech</b> products.</span><br>Previously at&nbsp;AMA.',
    photoAlt: 'Konstantin',
    selected: 'Cases',
    contact: 'Get in touch', quickAria: 'Quick contacts', toTop: 'Back to top', clickMe: 'Click me',
    'pg.title': 'Portfolio explored', 'pg.of': 'of', 'pg.cases': 'cases', 'pg.panel': 'Viewing progress', 'pg.open': 'Show viewing progress',
    'pg.hint': 'Open every case and scroll to the end — there’s a surprise at the finish.', 'pg.done': 'You’ve explored the whole portfolio! Let’s talk about your project.',
    'pg.cta': 'Message on Telegram', 'pg.toast': 'Case explored', 'pg.toastDone': 'Portfolio 100% explored', 'pg.close': 'Close', 'pg.level': 'Level',
    'pg.levels': ['Just started', 'Scouting', 'Getting into it', 'Halfway there', 'Almost a pro', 'Final stretch', 'All explored 🏆'],
    'pe.title': 'Rethinking the partner workspace', 'pe.status': 'Concept · pitched to the CPO', 'pe.tags': 'B2B · Mobile',
    'pe.hook': 'Turning the financial manager partner’s static profile into a tool for managing earnings, with gamification and motivation — a concept I pitched to the CPO',
    'h.hypothesis': 'Hypothesis', 'h.possible': 'Possible outcome',
    'pe.p': [
      'The partner’s “Profile” was purely administrative: a list of settings, passport details and a log-out button.',
      'No motivation to grow: the interface didn’t show how much the partner could earn compared with the market’s best — there was no benchmark against the leaders.'
    ],
    'pe.a': [
      'If partners get a clear quarterly chart, a benchmark against top partners and clear rewards for every ₽2,000,000 step, repeat deal volume will grow thanks to regular engagement inside the app.'
    ],
    'pe.s': [
      'Moved the “Earnings” scenario into a separate interactive hub with transparent quarterly analytics (Q1–Q4).',
      'TOP-10 as the benchmark: the system takes 10 similar financial managers from the last quarter, and the highest income among them becomes 100% of the progress bar — the partner sees an achievable result of the best peers, not an abstract “ceiling”.',
      'A step-by-step reward system: every ₽2,000,000 earned unlocks a new achievement, a bonus or a higher commission rate.',
      'A progress bar with a hint (“Earn ₽129,000 more in Q4 and get…”) nudges partners to close stalled deals.',
      'Color-coded income ranges — from “up to 1.5M” to “4.5M and above” — and one-tap agreement on the quarter’s earnings.'
    ],
    'pe.r': [
      'Transparency: partners see a detailed income history and a comparison with the last quarter — fewer requests to support and finance.',
      'Motivation: a clear benchmark against the leaders and achievements for every ₽2,000,000 — a higher average deal and more repeat sales.',
      'Agreement: confirming earnings with one tap — operational protection from commission payout disputes.'
    ],
    'pe.altProfile': 'Partner profile with yearly earnings', 'pe.altEarn': 'Earnings screen with quarterly analytics',
    'erm.title': 'Doctor’s electronic workstation', 'erm.company': 'Medical system from scratch', 'erm.status': 'Concept · Handoff to dev', 'erm.tags': 'HealthTech · B2B · Web',
    'erm.hook': 'A GP’s workstation for the patient visit: protocol, medical record and prescriptions on one screen — so the doctor looks at the patient, not the monitor',
    'erm.hint': 'Everything is live: fill in sections, look up an ICD-10 code, apply a template, add a prescription and sign the protocol',
    'erm.p': [
      'A GP visit lasts <mark class="kpi">15–20 minutes</mark>, and 18–22 patients a day leave no slack. Most of that time goes into typing into the medical information system, not into the patient.',
      'The record, the protocol and prescriptions live in different tabs — the doctor clicks and switches, staring at the monitor instead of the person in front of them.',
      'Critical facts hide in the history: a drug allergy is easy to miss, and a drug with the allergen gets prescribed.',
      'A network glitch or an accidentally closed browser — and an unfinished protocol has to be retyped.',
      'Extra fields, modals and “just in case” warnings — people get used to them and stop reading. Protocol errors later turn into insurance remarks.'
    ],
    'erm.a': [
      'Built the persona “Dr. Ivanov” — a district GP, 38, 12 years in medicine, a confident PC user, working on a 22″ 1440×900 monitor with an e-signature token.',
      'Broke the visit down by minutes: the goal is no more than 3–5 minutes of typing, leaving 12–15 minutes for the exam and conversation. The doctor takes blood pressure etc. without turning away from the patient for long.',
      'Listed 5 pains: clicks and tab switching, fear of losing data, detail overload, slow search for BP and lab trends in the record, risk of prescribing errors.',
      'Defined what helps: colour-coded alerts (allergy, BP > 140/90), exam templates in 1–2 clicks, a clear “filled / draft / ready to sign” status and no extra navigation.',
      'Wrote a reference scenario: “I open the visit and in 3 seconds see the penicillin allergy → note complaints and pick a template → BP 150/90 gets highlighted → ICD-10 and a safe drug in two clicks → Ctrl+Enter”.'
    ],
    'erm.s': [
      'One three-column screen for 1440×900: patient and navigation through 7 protocol sections with progress on the left, the protocol in the middle, record, labs and templates on the right. No page switching.',
      'Allergies and chronic conditions are pinned in the patient card and repeated as a red alert in the protocol — visible in the first seconds.',
      'Templates — “Hypertension: standard exam”, “Normal findings”, “Diet No. 10” — fill sections in one click; the doctor only fine-tunes.',
      'Deviations are highlighted right in the field: BP ≥ 140/90 turns orange with an arrow. BP trend is a chart in the Labs tab — no scrolling through old entries.',
      'Automatic safety check: each prescription is matched against allergies. A penicillin-group drug is blocked before signing.',
      'Autosave and a “Network problem” modal that keeps a draft — no text is lost. Signing is Ctrl+Enter with confirmation, and empty required sections are flagged before signing.',
      'Handoff: documented every state for developers — filled / in progress / empty, validation errors, prescription conflict, signing, network-failure and success modals.'
    ],
    'erm.r': [
      'Protocol entry takes <mark class="kpi">3–5 minutes</mark> instead of most of the visit — the rest of the time the doctor looks at the patient.',
      '<mark class="kpi">0</mark> prescriptions with an allergen: the conflict is caught before signing, not at the allergist’s.',
      'No lost protocols after a network failure or a closed tab.',
      'Fewer insurance remarks: a protocol can’t be signed with empty required sections.'
    ],
    'erm.personaTitle': 'Persona', 'erm.p3d': '3D doctor model — drag to rotate', 'erm.drag': '⟲ Spin me',
    'erm.pName': 'Dr. Ivanov I.I.', 'erm.pClass': 'Class: district GP · outpatient department',
    'erm.sAge': 'years old', 'erm.sExp': 'years in medicine', 'erm.sPat': 'patients a day', 'erm.sMin': 'minutes per visit',
    'erm.b1': 'Digital literacy', 'erm.b1v': 'confident', 'erm.b2': 'Tolerance for cluttered UI', 'erm.b2v': 'close to zero', 'erm.b3': 'Time spent typing', 'erm.b3v': 'goal ≤ 3–5 min',
    'erm.inv': 'Inventory', 'erm.i1': '22″ monitor', 'erm.i2': 'Keyboard', 'erm.i2s': 'and mouse', 'erm.i3': 'E-sign token', 'erm.i3s': 'for signing', 'erm.i4': 'BP monitor', 'erm.i4s': 'exam at the visit',
    'erm.quests': 'Visit quests',
    'erm.q': [
      'Take the history without missing anything critical (allergies)',
      'Keep typing within 3–5 minutes',
      'Prescribe without contraindications',
      'Sign the protocol with no insurance remarks'
    ],
    'erm.debuffs': 'Debuffs · pains', 'erm.buffs': 'Buffs · what helps',
    'erm.deb': [
      ['Too many clicks', 'Record, protocol and prescriptions on one screen'],
      ['Fear of losing data', 'Autosave and a draft on network failure'],
      ['Detail overload', 'Only the fields needed and one alert per risk'],
      ['Slow record search', 'BP trend as a chart in the Labs tab'],
      ['Prescribing risk', 'Automatic check of prescriptions against allergies']
    ],
    'erm.buf': [
      ['Scannability', 'Colour alerts: allergy, BP > 140/90'],
      ['Templates', 'Standard exam in 1–2 clicks'],
      ['Clear status', 'Progress: what’s filled, what’s a draft, what’s ready'],
      ['No page hopping', 'Everything on one desk']
    ],
    'erm.tipDef': 'Tap a debuff — I’ll show how the design counters it',
    'erm.counter': 'Counter',
    'erm.say': ['I open the visit and in 3 seconds see the penicillin allergy', 'While the patient talks, I note complaints and pick a template', 'I type BP 150/90 — the system highlights it', 'ICD-10 and a safe drug in two clicks, then Ctrl+Enter'],
    'erm.questDone': 'Visit complete! +100 XP',
    'concepts': 'Concepts', 'gi.title': 'Go Invest', 'gi.status': 'Concept', 'gi.tags': 'FinTech · B2C · Mobile',
    'gi.hook': 'An investing app concept for beginners: ready-made idea collections and a 3-question mini-quiz that matches a collection to your risk profile',
    'h.idea': 'Idea', 'h.hyp': 'Hypotheses',
    'gi.p': [
      'Starting to invest is hard for beginners: thousands of securities, confusing terms and fear of getting the first purchase wrong.',
      'An asset catalog doesn’t answer the main question — “what should I invest in?”'
    ],
    'gi.s': [
      'Collections: ready-made sets of securities around a clear idea (“Investing in the future”, “Clean energy”), with yield, minimum amount and risk level right on the card.',
      'A 3-question mini-quiz defines the risk profile and suggests two matching collections.',
      'A short purchase path: “Why it works” → any amount from 500 ₽ → the collection in the portfolio with a yield chart.'
    ],
    'gi.r': [
      'The mini-quiz will lift beginners’ conversion from the catalog to a first purchase.',
      'A 500 ₽ minimum and a clear risk level will reduce the fear of the first investment.'
    ],
    'case.open': 'View case', 'case.back': 'All cases', 'case.aria': 'Case', 'case.more': 'More cases', 'case.nextLabel': 'Next case',
    'f.role': 'Role', 'f.platform': 'Platform', 'f.status': 'Status',
    'pfm.altOrders': 'Orders screen: coin order statuses', 'pfm.altCoin': 'Coin card in the partner workspace',
    protoLoading: 'Loading prototype…', protoOpen: 'Open prototype', protoOpenSub: 'Clickable, opens in Figma',
    cta: 'Read more', ctaClose: 'Collapse',
    'h.problem': 'Problems before', 'h.research': 'Research & analysis', 'h.solution': 'Solution', 'h.result': 'Outcome',

    'c1.company': 'AMA Concierge',
    'c1.title': 'Financial manager partner workspace',
    'c1.protoTitle': 'Interactive prototype: coin exchange in the financial manager partner workspace', 'c1.protoHint': 'Clickable prototype · open in Figma',
    'c1.hook': 'A coin exchange in the mobile app: how I bridged marketplace and transaction — end-to-end purchase from asset selection to partner approval',
    'c1.s.crumb': 'Exchange · Coins', 'c1.s.coin': 'Gold coin Au 999', 'c1.s.coinSub': '31.1 g · bullion', 'c1.s.buy': 'Buy',
    'c1.s.order': 'Order #2047', 'c1.s.st1': 'Placed', 'c1.s.st2': 'Partner approval', 'c1.s.st3': 'Received', 'c1.s.toast': 'Partner approved the deal',
    'c1.p': [
      'When I joined, the financial manager partner workspace only had a product marketplace — there was no way to buy or sell through an exchange.',
      'There was no user journey from browsing coins to placing an order, no order statuses and no interaction with the partner who has to approve the order.',
      'There was no unified component library.'
    ],
    'c1.a': [
      'Studied the product and business model, plus the technical rules for processing orders on the back end and at external partners.',
      'Ran a series of user interviews and framed the key JTBD: “When I buy an asset online, I want to see that every parameter is correct and know the current deal status at every step, so I’m sure my money is safe and don’t waste time on returns or support calls.”',
      'Built the user story together with the CPO, introduced user profiles and documented the product constraints.'
    ],
    'c1.s': [
      'Designed the coin exchange and an end-to-end flow from the product page to placing an order.',
      'Added the coin purchase flow and order statuses at every stage, in sync with the marketplace: order placed → partner approval → the user sees the current status.',
      'Built a component library designed to scale with the product.'
    ],
    'c1.r': [
      'A complete flow for working with products is in place.',
      'Users got a clear, consistent path from choosing a coin to completing the order, plus integration with the marketplace.'
    ],

    'c2.company': 'IT Contact',
    'c2.title': 'Borrower portal',
    'c2.hook': 'A portal where borrowers manage payments on their loan',
    'c2.s.loan': 'My loan', 'c2.s.left': 'Remaining balance', 'c2.s.paid': '62% repaid', 'c2.s.early': '3 mo early',
    'c2.s.pay': 'Pay', 'c2.s.auto': 'Autopay', 'c2.s.help': 'Help',
    'c2.s.on': 'Autopay is on', 'c2.s.next': 'Next charge Dec 15 · 12,400 ₽', 'c2.s.kpi': 'Activations',
    'c2.k1': 'autopay adoption', 'c2.k2': 'support load', 'c2.k3': '3-month retention',
    'c2.a': [
      'Analysed support tickets.',
      'Analysed user feedback.',
      'Ran a series of usability tests on the current product: 4 of 5 participants couldn’t tell whether autopay had gone through, so they contacted support.'
    ],
    'c2.chat': 'A typical support request', 'c2.chatSub': 'Client · autopay',
    'c2.p': [
      'High overdue debt: low autopay adoption drove up operational risk and financial losses.',
      'Excessive support load: opaque payment processes and transaction statuses generated a large flow of support requests.',
      'A complex information architecture hurt retention and reduced motivation to keep repaying loans.'
    ],
    'c2.s': [
      'Introduced gamification: designed a debt repayment progress visualisation to motivate early repayment.',
      'Optimised navigation with a sticky bar, so key actions are one tap away.',
      'Built a system of interactive stories that teach financial literacy and the portal’s features without overloading the UI with text.'
    ],
    'c2.r': [
      '<mark class="kpi">+18%</mark> autopay adoption thanks to contextual offers.',
      '<mark class="kpi">−10%</mark> support load thanks to UX improvements.',
      '<mark class="kpi">+16%</mark> 3-month retention from progress visualisation and better navigation.'
    ],

    'c3.company': 'Zdorovye',
    'hpg.desc': 'A health service: lab tests, doctor appointments, diaries and useful content', 'hpg.p1': 'Mobile app',
    'c3.title': 'Lab test matching via a mini-quiz',
    'c3.hook': 'A personal lab test recommendation through a short mini-quiz instead of a complex catalog',
    'c3.s.tests': 'Lab tests', 'c3.s.all': 'All tests', 'c3.s.f1': 'Hormones', 'c3.s.f2': 'Blood', 'c3.s.f3': 'Vitamins',
    'c3.s.check': 'Pre-contraceptive check-up', 'c3.s.checkSub': 'Hormones, clotting and overall health before starting therapy', 'c3.s.set': 'Includes (11):',
    'c3.s.quiz': 'Mini-quiz', 'c3.s.q': 'Planning to start the pill?', 'c3.s.yes': 'Yes, within a month', 'c3.s.no': 'No', 'c3.s.cart': 'Recommended · added to cart',
    'c3.k1': 'direct purchases', 'c3.k2': 'add-to-cart',
    'c3.p': [
      'Hard to choose: users lack the medical knowledge to pick the right set of lab tests on their own.',
      'Without personalisation, users didn’t see what the product could do for their situation.',
      'The section’s structure didn’t lead to purchase and left users alone with a complex catalog.'
    ],
    'c3.s': [
      'Mini-quiz: built a short questionnaire that matches lab tests, segments users and offers relevant products — a personal recommendation instead of picking from a list.',
      'Added quick filtering by test type.',
      'Designed check-up cards that highlight the value and contents of each set.'
    ],
    'c3.r': [
      '<mark class="kpi">+18%</mark> conversion: more direct purchases of lab test bundles.',
      '<mark class="kpi">+24%</mark> add-to-cart thanks to recommendations and filters.'
    ],

    'c4.company': 'Rosbank',
    'rbg.desc': 'A universal bank: mobile app and internet bank for retail customers', 'rbg.p1': 'Internet bank', 'rbg.p2': 'Mobile app',
    'c4.title': 'Issuing a virtual card',
    'c4.hook': 'A virtual card you can pay with right after sign-up — no waiting for the plastic one',
    'c4.s.my': 'My products', 'c4.s.p1': 'Debit card', 'c4.s.p2': 'Credit card', 'c4.s.p2s': 'Limit 300,000 ₽', 'c4.s.p3': 'Savings account',
    'c4.s.virtual': 'Virtual card', 'c4.s.ready': 'Ready to pay',
    'c4.p': [
      'Without digital cards, users had to wait for a physical card, which delayed their first transaction.',
      'Key flows were missing from the internet bank.',
      'There were no components adapted for desktop.'
    ],
    'c4.s': [
      'Designed instant virtual card issuance.',
      'Contributed to the internet bank: designed the “My products” and “Credit card” flows.',
      'Extended and documented the component library.'
    ],

    connect: 'Hit the gas — let’s connect'
  }
};

const root = document.documentElement;
const BASE = document.body.dataset.base || '';   // case pages live one folder down
const canHover = matchMedia('(hover: hover) and (pointer: fine)');
const store = {
  get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
};

/* ---------- Links from CONFIG ---------- */
document.querySelectorAll('[data-link]').forEach(a => {
  const url = CONFIG[a.dataset.link];
  if (url) a.href = url;
});
document.getElementById('year').textContent = new Date().getFullYear();

/* ---------- Track card: one random track from the playlist ---------- */
(function () {
  const t = CONFIG.playlist[Math.floor(Math.random() * CONFIG.playlist.length)];
  const cover = BASE + 'assets/tracks/' + t.id + '.jpg';
  document.getElementById('track-card').href = 'https://open.spotify.com/track/' + t.id;
  document.getElementById('track-card').setAttribute('aria-label', t.title + ' — ' + t.artist + ' (Spotify)');
  document.getElementById('track-cover').src = cover;
  document.getElementById('track-bg').style.backgroundImage = 'url("' + cover + '")';
  document.getElementById('track-title').textContent = t.title;
  document.getElementById('track-artist').textContent = t.artist;
})();

/* ---------- Language ---------- */
let lang = root.getAttribute('lang') === 'en' ? 'en' : 'ru';
function applyLang(next) {
  lang = next;
  const d = I18N[lang];
  root.setAttribute('lang', lang);
  document.querySelectorAll('[data-i18n]').forEach(el => { const v = d[el.dataset.i18n]; if (v != null) el.textContent = v; });
  document.querySelectorAll('[data-i18n-html]').forEach(el => { const v = d[el.dataset.i18nHtml]; if (v != null) el.innerHTML = v; });
  document.querySelectorAll('[data-i18n-aria]').forEach(el => { const v = d[el.dataset.i18nAria]; if (v != null) el.setAttribute('aria-label', v); });
  document.querySelectorAll('[data-i18n-title]').forEach(el => { const v = d[el.dataset.i18nTitle]; if (v != null) el.title = v; });
  document.querySelectorAll('[data-i18n-alt]').forEach(el => { const v = d[el.dataset.i18nAlt]; if (v != null) el.alt = v; });
  document.querySelectorAll('[data-i18n-list]').forEach(ul => {
    ul.replaceChildren(...(d[ul.dataset.i18nList] || []).map(t => { const li = document.createElement('li'); li.innerHTML = t; return li; }));
  });
  document.querySelectorAll('.more').forEach(syncCta);
  document.querySelectorAll('[data-lang]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
  const tk = document.body.dataset.titleKey;
  document.title = tk ? d[tk] + ' — ' + (lang === 'en' ? 'Konstantin' : 'Константин') : (lang === 'en' ? 'Konstantin' : 'Константин') + ' — Product Designer';
  store.set('lang', lang);
  if (window.renderProgress) window.renderProgress();
  if (window.renderErmPersona) window.renderErmPersona();
}
document.querySelectorAll('[data-lang]').forEach(b => b.addEventListener('click', () => applyLang(b.dataset.lang)));

/* ---------- Theme ---------- */
function applyTheme(t, persist) {
  root.setAttribute('data-theme', t);
  document.querySelectorAll('[data-theme-set]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.themeSet === t)));
  if (persist) store.set('theme', t);
}
document.querySelectorAll('[data-theme-set]').forEach(b => b.addEventListener('click', () => applyTheme(b.dataset.themeSet, true)));
applyTheme(root.getAttribute('data-theme') || 'light', false);
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
  if (!store.get('theme')) applyTheme(e.matches ? 'dark' : 'light', false);
});

/* ---------- Case details (CTA) ---------- */
function syncCta(btn) {
  const open = btn.getAttribute('aria-expanded') === 'true';
  btn.querySelector('[data-i18n]').textContent = I18N[lang][open ? 'ctaClose' : 'cta'];
}
/* Both the cover and the "Read more" button toggle the same details panel */
document.querySelectorAll('.case').forEach(c => {
  const toggles = c.querySelectorAll('[aria-controls]');
  const panel = document.getElementById(toggles[0].getAttribute('aria-controls'));
  toggles.forEach(btn => btn.addEventListener('click', () => {
    const open = panel.dataset.open !== 'true';
    panel.dataset.open = String(open);
    toggles.forEach(t => t.setAttribute('aria-expanded', String(open)));
    syncCta(c.querySelector('.more'));
    if (open && !canHover.matches) c.classList.add('is-live');
  }));
});

/* ---------- Scroll reveal (once) ---------- */
const revealEls = document.querySelectorAll('[data-reveal]');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
  revealEls.forEach(el => io.observe(el));
} else {
  revealEls.forEach(el => el.classList.add('in'));
}

/* ---------- Live previews on touch: viewport-centre trigger ---------- */
const cases = document.querySelectorAll('.case');
let liveIO = null;
function setupLive() {
  if (liveIO) { liveIO.disconnect(); liveIO = null; }
  cases.forEach(c => c.classList.remove('is-live'));
  if (canHover.matches || !('IntersectionObserver' in window)) return;
  liveIO = new IntersectionObserver(entries => {
    entries.forEach(e => e.target.closest('.case').classList.toggle('is-live', e.isIntersecting));
  }, { rootMargin: '-35% 0px -35% 0px', threshold: 0 });
  cases.forEach(c => liveIO.observe(c.querySelector('.cover')));
}
setupLive();
canHover.addEventListener('change', setupLive);

/* ---------- Floating CTA: visible while neither intro nor footer buttons are on screen ---------- */
const floatCta = document.getElementById('float-cta');
if ('IntersectionObserver' in window) {
  const seen = new Map();
  const update = () => {
    const intro = document.getElementById('intro-dock');
    const introGone = intro ? (seen.get('intro-dock') === false && intro.getBoundingClientRect().bottom < 0) : scrollY > 320;
    const footerVisible = seen.get('footer-dock') === true;
    const show = introGone && !footerVisible;
    floatCta.classList.toggle('show', show);
    floatCta.setAttribute('aria-hidden', String(!show));
    floatCta.querySelectorAll('a').forEach(a => a.tabIndex = show ? 0 : -1);
  };
  const dockIO = new IntersectionObserver(entries => {
    entries.forEach(e => seen.set(e.target.id, e.isIntersecting));
    update();
  });
  ['intro-dock', 'footer-dock'].forEach(id => { const el = document.getElementById(id); if (el) dockIO.observe(el); });
  if (!document.getElementById('intro-dock')) addEventListener('scroll', update, { passive: true });
}

/* ---------- "Click me" tip: also kept on while the pointer is inside the prototype frame ---------- */
document.querySelectorAll('.proto-tip').forEach(tip => {
  const m = tip.parentElement;
  m.addEventListener('mouseenter', () => m.classList.add('tip-on'));
  m.addEventListener('mouseleave', () => m.classList.remove('tip-on'));
});

/* ---------- Back to top: shows once the page is scrolled ---------- */
(function () {
  const btn = document.getElementById('to-top');
  if (!btn) return;
  let shown = null;
  const upd = () => {
    const show = scrollY > innerHeight * 0.8;
    if (show === shown) return;
    shown = show;
    btn.classList.toggle('show', show);
    btn.setAttribute('aria-hidden', String(!show));
    btn.tabIndex = show ? 0 : -1;
  };
  addEventListener('scroll', upd, { passive: true });
  upd();
  btn.addEventListener('click', () => scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }));
})();

/* ---------- Figma prototype: live embed on desktop, tap-to-open on touch devices ---------- */
document.querySelectorAll('.proto-view').forEach(function (view) {
  const frame = view.querySelector('iframe');
  const isTouch = matchMedia('(hover: none) and (pointer: coarse)').matches;
  if (isTouch) { view.classList.add('is-touch'); return; }

  let done = false;
  const ready = () => { if (!done) { done = true; view.classList.add('is-ready'); } };
  // Figma posts messages to the host page once the prototype is presented
  window.addEventListener('message', e => {
    let host = '';
    try { host = new URL(e.origin).hostname; } catch (_) { return; }
    if (!/(^|\.)figma\.com$/.test(host)) return;
    if (e.source !== frame.contentWindow) return;
    const t = e.data && e.data.type;
    if (t === 'INITIAL_LOAD' || t === 'PRESENTED_NODE_CHANGED' || t === 'NEW_STATE') setTimeout(ready, 600);
  });
  // Fallbacks: a few seconds after the frame document loads, and a hard cap
  frame.addEventListener('load', () => setTimeout(ready, 9000));
  setTimeout(ready, 45000);

  // Start loading only when the case gets close to the viewport
  const start = () => { if (!frame.src) frame.src = frame.dataset.src; };
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { start(); io.disconnect(); } }, { rootMargin: '600px 0px' });
    io.observe(view);
  } else start();
});

/* ---------- CRM screenshot: rows cascade in on hover (desktop) / in view (touch) ---------- */
(function () {
  const shot = document.querySelector('.crm-shot');
  if (!shot) return;
  const stage = shot.closest('.stage');
  const reveal = () => shot.classList.add('rows-in');
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) reveal();
  else if (!document.body.classList.contains('page-case') && matchMedia('(hover: hover) and (pointer: fine)').matches) stage.addEventListener('mouseenter', reveal);
  else if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { reveal(); io.disconnect(); } }, { rootMargin: '-25% 0px -25% 0px' });
    io.observe(stage);
  } else reveal();
})();

/* ---------- Design-system playground ---------- */
(function () {
  const ds = document.querySelector('.ds');
  if (!ds) return;

  // Component tabs
  const tabs = ds.querySelectorAll('[data-ds-tab]');
  tabs.forEach(t => t.addEventListener('click', () => {
    tabs.forEach(x => x.setAttribute('aria-selected', String(x === t)));
    ds.querySelectorAll('[data-ds-panel]').forEach(p => { p.hidden = p.dataset.dsPanel !== t.dataset.dsTab; });
  }));

  // Light / dark theme of the components (independent from the site theme)
  ds.querySelectorAll('[data-ds-set]').forEach(b => b.addEventListener('click', () => {
    ds.dataset.dsTheme = b.dataset.dsSet;
    ds.querySelectorAll('[data-ds-set]').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
  }));

  // Radio rows: each row is its own group; disabled / read-only / skeleton rows don't change
  ds.querySelectorAll('.ds-rrow').forEach(row => {
    if (row.matches('.is-disabled, .is-readonly, .is-skeleton')) return;
    const opts = row.querySelectorAll('[role="radio"]');
    opts.forEach(o => o.addEventListener('click', () => opts.length === 1
      ? o.setAttribute('aria-checked', String(o.getAttribute('aria-checked') !== 'true'))
      : opts.forEach(x => x.setAttribute('aria-checked', String(x === o)))));
  });

  // Date picker
  const field = ds.querySelector('#ds-date-field');
  const cal = ds.querySelector('#ds-cal');
  const daysEl = ds.querySelector('#ds-days');
  const monthEl = ds.querySelector('#ds-month');
  const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  const today = new Date(2026, 4, 5);
  let view = new Date(2026, 4, 1);
  let selected = new Date(2026, 4, 4);   // 04/05/2026 (dd/mm) — 4 May, as selected in the mockup
  const pad = n => String(n).padStart(2, '0');
  const same = (a, b) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
  function render() {
    monthEl.firstChild.nodeValue = MONTHS[view.getMonth()] + ' ' + view.getFullYear() + ' ';
    const first = new Date(view.getFullYear(), view.getMonth(), 1);
    const start = new Date(first); start.setDate(1 - first.getDay());
    daysEl.replaceChildren();
    for (let i = 0; i < 42; i++) {
      const d = new Date(start); d.setDate(start.getDate() + i);
      const b = document.createElement('button');
      b.type = 'button'; b.textContent = d.getDate();
      if (d.getMonth() !== view.getMonth()) b.classList.add('out');
      if (same(d, today)) b.classList.add('today');
      if (same(d, selected)) b.classList.add('sel');
      b.addEventListener('click', () => {
        selected = d;
        field.querySelector('.ds-value').textContent = pad(d.getDate()) + '/' + pad(d.getMonth() + 1) + '/' + d.getFullYear();
        if (d.getMonth() !== view.getMonth()) view = new Date(d.getFullYear(), d.getMonth(), 1);
        render();
      });
      daysEl.appendChild(b);
    }
  }
  ds.querySelectorAll('[data-ds-nav]').forEach(b => b.addEventListener('click', () => {
    view = new Date(view.getFullYear(), view.getMonth() + Number(b.dataset.dsNav), 1); render();
  }));
  field.addEventListener('click', () => {
    const open = cal.hidden;
    cal.hidden = !open;
    field.setAttribute('aria-expanded', String(open));
    field.classList.toggle('is-active', open);
  });
  render();
})();

/* ---------- Phone mockups: light / dark screens ---------- */
document.querySelectorAll('.stage--phones').forEach(stage => {
  const btns = stage.querySelectorAll('[data-ph-set]');
  btns.forEach(b => b.addEventListener('click', () => {
    stage.dataset.phTheme = b.dataset.phSet;
    btns.forEach(x => x.setAttribute('aria-pressed', String(x === b)));
  }));
});

/* ---------- Lightbox: fullscreen view for every product visual ---------- */
(function () {
  const lb = document.getElementById('lightbox');
  const stageEl = document.getElementById('lb-stage');
  const prev = lb.querySelector('.lb-prev'), next = lb.querySelector('.lb-next'), close = lb.querySelector('.lb-close');
  const count = document.getElementById('lb-count');
  const isTouch = matchMedia('(hover: none) and (pointer: coarse)').matches;
  let group = [], idx = 0, moved = null, lastFocus = null;

  const srcFor = btn => {
    if (btn.dataset.zoomSrc) return btn.dataset.zoomSrc;
    const dark = btn.closest('[data-ph-theme]')?.dataset.phTheme === 'dark';
    return (dark && btn.dataset.zoomDark) || btn.dataset.zoomLight;
  };
  function restore() {
    if (moved) { moved.ph.replaceWith(moved.el); moved = null; }
  }
  function render() {
    restore();
    stageEl.replaceChildren();
    const btn = group[idx];
    if (btn.hasAttribute('data-zoom-proto')) {
      const f = (btn.closest('.case') || document).querySelector('.proto-crop iframe');
      const ifr = document.createElement('iframe');
      ifr.src = f.dataset.src; ifr.title = f.title; ifr.allowFullscreen = true;
      stageEl.appendChild(ifr);
    } else if (btn.dataset.zoomMove) {
      const el = btn.closest(btn.dataset.zoomMove) || btn.closest('.cover, .case').querySelector(btn.dataset.zoomMove);
      const ph = document.createElement('div'); ph.style.height = el.offsetHeight + 'px'; ph.className = 'lb-placeholder';
      el.replaceWith(ph); moved = { el, ph };
      stageEl.appendChild(el);
    } else {
      const img = new Image();
      img.src = srcFor(btn); img.alt = btn.closest('.cover, .ph')?.querySelector('img')?.alt || '';
      img.decoding = 'async';
      img.onload = () => { if (img.naturalHeight > img.naturalWidth * 1.4) img.classList.add('is-tall'); };
      stageEl.appendChild(img);
    }
    const multi = group.length > 1;
    prev.hidden = next.hidden = count.hidden = !multi;
    if (multi) count.textContent = (idx + 1) + ' / ' + group.length;
  }
  function open(btn) {
    if (btn.hasAttribute('data-zoom-proto') && isTouch) {
      const a = (btn.closest('.case') || document).querySelector('.proto-open'); if (a) window.open(a.href, '_blank', 'noopener'); return;
    }
    const g = btn.dataset.zoomGroup;
    group = g ? [...document.querySelectorAll('.zoom-btn[data-zoom-group="' + g + '"]')] : [btn];
    idx = group.indexOf(btn);
    lastFocus = btn;
    render();
    lb.hidden = false;
    document.body.classList.add('lb-lock');
    requestAnimationFrame(() => lb.classList.add('is-open'));
    close.focus();
  }
  function shut() {
    lb.classList.remove('is-open');
    document.body.classList.remove('lb-lock');
    setTimeout(() => { lb.hidden = true; restore(); stageEl.replaceChildren(); }, 220);
    if (lastFocus) lastFocus.focus({ preventScroll: true });
  }
  const step = d => { if (group.length > 1) { idx = (idx + d + group.length) % group.length; render(); } };

  document.querySelectorAll('.zoom-btn').forEach(b => b.addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); open(b); }));
  close.addEventListener('click', shut);
  prev.addEventListener('click', () => step(-1));
  next.addEventListener('click', () => step(1));
  lb.addEventListener('click', e => { if (e.target === lb || e.target === stageEl) shut(); });
  document.addEventListener('keydown', e => {
    if (lb.hidden) return;
    if (e.key === 'Escape') shut();
    else if (e.key === 'ArrowLeft') step(-1);
    else if (e.key === 'ArrowRight') step(1);
  });
  // swipe between gallery items on touch
  let x0 = null;
  lb.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', e => { if (x0 == null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1); x0 = null; });
})();

/* ---------- Figma-style cursor: "Вы", or the case name over a case ---------- */
(function () {
  if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  const cur = document.getElementById('fcursor');
  const label = document.getElementById('fcursor-label');
  document.documentElement.classList.add('has-fcursor');
  let x = -100, y = -100, raf = 0, current = '';
  const place = () => { raf = 0; cur.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0)'; };
  const nameFor = el => {
    const c = el && el.closest && el.closest('.case, .group-head, .lightbox');
    if (!c || c.classList.contains('lightbox')) return null;
    const t = c.querySelector(c.classList.contains('group-head') ? '.company-name' : '.case-title');
    return t ? t.textContent.trim() : null;
  };
  const setLabel = () => {
    const name = nameFor(document.elementFromPoint(x, y));
    const text = name || I18N[lang].you;
    if (text === current) return;
    current = text;
    label.textContent = text;
    cur.classList.toggle('is-case', !!name);
    label.classList.remove('pop'); void label.offsetWidth; label.classList.add('pop');
  };
  document.addEventListener('mousemove', e => {
    x = e.clientX; y = e.clientY;
    cur.classList.remove('is-hidden');
    if (!raf) raf = requestAnimationFrame(place);
    setLabel();
  }, { passive: true });
  window.addEventListener('scroll', () => { if (x > 0) setLabel(); }, { passive: true });
  document.addEventListener('mousedown', () => cur.classList.add('is-down'));
  document.addEventListener('mouseup', () => cur.classList.remove('is-down'));
  // hide when the pointer leaves the page or goes into an embedded frame (Figma prototype)
  document.addEventListener('mouseout', e => { if (!e.relatedTarget || e.relatedTarget.tagName === 'IFRAME') cur.classList.add('is-hidden'); });
  // keep the label in sync with the language switch
  document.querySelectorAll('[data-lang]').forEach(b => b.addEventListener('click', () => { current = ''; setLabel(); }));
})();

/* ---------- Rosbank: Web / Mobile switch, blocks assemble on first view ---------- */
document.querySelectorAll('.stage--rb').forEach(stage => {
  const btns = stage.querySelectorAll('[data-rb-set]');
  btns.forEach(b => b.addEventListener('click', () => {
    stage.dataset.rbView = b.dataset.rbSet;
    btns.forEach(x => x.setAttribute('aria-selected', String(x === b)));
    stage.querySelectorAll('[data-rb-panel]').forEach(p => { p.hidden = p.dataset.rbPanel !== b.dataset.rbSet; });
  }));
  // scale the 716px-wide web layout to the available width
  const fit = stage.querySelector('.rbw-fit'), web = stage.querySelector('.rbw');
  const W = 716;
  const resize = () => { if (!fit.clientWidth) return; const k = fit.clientWidth / W; web.style.transform = 'scale(' + k + ')'; fit.style.height = Math.ceil(web.offsetHeight * k) + 'px'; };
  resize();
  if ('ResizeObserver' in window) new ResizeObserver(resize).observe(fit);
  // assemble once when the case first scrolls into view
  const go = () => web.classList.add('is-in');
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) go();
  else {
    const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { go(); io.disconnect(); } }, { threshold: 0.35 });
    io.observe(fit);
  }
});

/* ---------- Здоровье: clickable prototype with a mini-test ---------- */
(function () {
  const hp = document.getElementById('hp');
  if (!hp) return;
  const pages = {};
  hp.querySelectorAll('.hp-page').forEach(p => { pages[p.dataset.page] = p; });
  const sheet = hp.querySelector('.hp-sheet');
  const screen = hp.parentElement;
  const fit = () => { if (screen.clientWidth) hp.style.transform = 'scale(' + (screen.clientWidth / 374) + ')'; };
  fit();
  if ('ResizeObserver' in window) new ResizeObserver(fit).observe(screen);
  let stack = ['main'];
  const show = (id, dir) => {
    const cur = pages[stack[stack.length - 1]], nxt = pages[id];
    if (!nxt || cur === nxt) return;
    hp.querySelectorAll('.hp-page.is-left').forEach(p => p.classList.remove('is-left'));
    if (dir > 0) {
      const sc = nxt.querySelector('.hp-scroll'); if (sc) sc.scrollTop = 0;
      nxt.classList.add('is-active');
      cur.classList.remove('is-active'); cur.classList.add('is-left');
      stack.push(id);
    } else {
      nxt.classList.add('no-trans');
      nxt.style.transition = 'none'; nxt.classList.add('is-left'); void nxt.offsetWidth; nxt.style.transition = '';
      nxt.classList.remove('is-left'); nxt.classList.add('is-active');
      cur.classList.remove('is-active');
      stack.pop();
    }
  };
  const reset = () => {
    sheet.classList.remove('is-open');
    hp.classList.add('no-anim');
    hp.querySelectorAll('.hp-page').forEach(p => p.classList.remove('is-active', 'is-left'));
    hp.querySelectorAll('.hp-opt').forEach(o => o.setAttribute('aria-checked', 'false'));
    hp.querySelectorAll('.hp-page--quiz .hp-btn[data-go]').forEach(b => { if (b.closest('[data-page^="q"]')) b.disabled = true; });
    hp.querySelectorAll('.hp-scroll').forEach(sc => { sc.scrollTop = 0; });
    pages.main.classList.add('is-active'); stack = ['main'];
    void hp.offsetWidth; hp.classList.remove('no-anim');
  };
  hp.addEventListener('click', e => {
    const t = e.target.closest('button');
    if (!t) {   // like Figma: a miss-click flashes the hotspots
      hp.classList.add('hint'); clearTimeout(hp._h); hp._h = setTimeout(() => hp.classList.remove('hint'), 500);
      return;
    }
    if (t.classList.contains('hp-opt')) {
      const box = t.closest('.hp-opts'), multi = box.dataset.multi === 'true';
      if (multi) t.setAttribute('aria-checked', String(t.getAttribute('aria-checked') !== 'true'));
      else box.querySelectorAll('.hp-opt').forEach(o => o.setAttribute('aria-checked', String(o === t)));
      box.closest('.hp-page').querySelector('.hp-btn').disabled = !box.querySelector('[aria-checked="true"]');
      return;
    }
    if (t.hasAttribute('data-back')) { if (stack.length > 1) show(stack[stack.length - 2], -1); return; }
    if (t.dataset.go) { show(t.dataset.go, 1); return; }
    if (t.dataset.action === 'add') {
      const SH = { kok: ['Обследование перед приемом КОК · 11 анализов', '10 520 ₽'], lipid: ['Липидный профиль, базовый · 4 анализа', '1 610 ₽'] }[t.dataset.sheet || 'kok'];
      hp.querySelector('#hp-sheet-s').textContent = SH[0]; hp.querySelector('#hp-sheet-p').textContent = SH[1];
      sheet.classList.add('is-open'); return;
    }
    if (t.hasAttribute('data-close-sheet')) { sheet.classList.remove('is-open'); return; }
    if (t.hasAttribute('data-restart')) { reset(); }
  });
  sheet.addEventListener('click', e => { if (e.target === sheet) sheet.classList.remove('is-open'); });
})();

/* ---------- ПФМ: user story (rendered from data, animated step by step) ---------- */
const US_PFM = {
  ru: {
    kicker: 'User story',
    title: 'Оформление заказа монет в кабинете партнёра финансового менеджера',
    replay: 'Проиграть заново',
    story: '<b>Как партнёр финансового менеджера</b>, я хочу оформить заказ на биржевые монеты для клиента в кабинете, <mark class="us-hl"><b>чтобы</b> на каждом шаге видеть корректность параметров и статус сделки</mark> — и не тратить время на возвраты и звонки в поддержку.',
    legend: { act: 'Действие партнёра', chk: 'Проверка системы', sys: 'Ответ системы', stop: 'Стоп' },
    phases: [
      { t: 'Выбор продукта', steps: [
        ['act', 'Заходит на sales.a-m-a.com в раздел «Биржевые продукты»'],
        ['act', 'Открывает карточку биржевого продукта'],
        ['act', 'Настраивает позицию: <mark>количество монет</mark> и <mark>наценку</mark> — система пересчитывает стоимость']
      ]},
      { t: 'Проверки перед добавлением', steps: [
        ['chk', 'Заказ оформляется с 11:00 до 18:00?', 'Да → дальше · <span class="no">Нет → заказать нельзя</span>'],
        ['chk', 'Сумма заказа не меньше минимальной?', 'Да → дальше · <span class="no">Нет → заказать нельзя</span>'],
        ['chk', 'Наценка не ниже минимальной, установленной партнёром в маркетплейсе?', 'Да → дальше · <span class="no">Нет → заказать нельзя</span>']
      ]},
      { t: 'Наполнение заказа', steps: [
        ['sys', 'Продукт попадает в заказ'],
        ['chk', 'Все нужные продукты добавлены?', '<span class="yes">Да → к доставке</span> · Нет → вернуться к выбору продукта', 'loop']
      ]},
      { t: 'Доставка', steps: [
        ['act', 'Указывает ФИО клиента'],
        ['chk', 'Партнёр работает удалённо?', '', '', [['Да', 'Монету получает клиент лично'], ['Нет', 'Выбирает получателя: клиент лично или партнёр в офисе — тогда указывает адрес офиса и свои данные']]]
      ]},
      { t: 'Проверка и отправка', steps: [
        ['act', 'Проверяет заказ перед отправкой', '', '', null, ['ФИО клиента', 'Состав и конфигурация', 'Итоговая цена', 'Способ доставки', 'Комментарий — если заказ возвращён на доработку']],
        ['chk', 'Заказ сформирован корректно?', '<span class="yes">Да → отправка</span> · Нет → партнёр вносит правки и проверяет снова', 'loop'],
        ['sys', 'Заказ уходит партнёру в маркетплейс'],
        ['sys', 'Партнёр видит напоминание: попросить клиента связаться с консьержем и передать персональные данные и адрес — если доставка до клиента']
      ]}
    ]
  },
  en: {
    kicker: 'User story',
    title: 'Placing a coin order in the financial manager partner workspace',
    replay: 'Replay',
    story: '<b>As a financial manager partner</b>, I want to place an order for exchange-traded coins for my client in the workspace <mark class="us-hl"><b>so that</b> I can see the parameters are correct and track the deal status at every step</mark> — without wasting time on returns and support calls.',
    legend: { act: 'Partner action', chk: 'System check', sys: 'System response', stop: 'Stop' },
    phases: [
      { t: 'Choosing a product', steps: [
        ['act', 'Opens sales.a-m-a.com → “Exchange products”'],
        ['act', 'Opens an exchange product card'],
        ['act', 'Configures the item: <mark>number of coins</mark> and <mark>markup</mark> — the system recalculates the price']
      ]},
      { t: 'Checks before adding', steps: [
        ['chk', 'Is the order placed between 11:00 and 18:00?', 'Yes → continue · <span class="no">No → can’t be ordered</span>'],
        ['chk', 'Is the order total at least the minimum?', 'Yes → continue · <span class="no">No → can’t be ordered</span>'],
        ['chk', 'Is the markup at least the partner’s minimum in the marketplace?', 'Yes → continue · <span class="no">No → can’t be ordered</span>']
      ]},
      { t: 'Filling the order', steps: [
        ['sys', 'The product is added to the order'],
        ['chk', 'All needed products added?', '<span class="yes">Yes → delivery</span> · No → back to choosing a product', 'loop']
      ]},
      { t: 'Delivery', steps: [
        ['act', 'Enters the client’s full name'],
        ['chk', 'Does the partner work remotely?', '', '', [['Yes', 'The client receives the coin in person'], ['No', 'Chooses the recipient: the client in person or the partner at the office — then enters the office address and their details']]]
      ]},
      { t: 'Review and submit', steps: [
        ['act', 'Reviews the order before sending', '', '', null, ['Client’s name', 'Items and configuration', 'Total price', 'Delivery method', 'Comment — if the order was sent back for changes']],
        ['chk', 'Is the order correct?', '<span class="yes">Yes → submit</span> · No → the partner edits it and reviews again', 'loop'],
        ['sys', 'The order goes to the partner in the marketplace'],
        ['sys', 'The partner gets a reminder: ask the client to contact the concierge and share personal data and the address — if it’s delivered to the client']
      ]}
    ]
  }
};

/* ---------- Design system: work process (same animated story format as the ПФМ user story) ---------- */
const US_DS = {
  ru: {
    kicker: 'Процесс работы',
    title: 'Компонент: от макета до передачи в разработку',
    replay: 'Проиграть заново',
    story: '<b>Как дизайнер дизайн-системы</b>, я довожу компонент от запроса до кода, <mark class="us-hl"><b>чтобы</b> разработчик получил спецификацию без догадок</mark>, а дизайн и фронтенд говорили на одном языке.',
    legend: { act: 'Дизайн', chk: 'Проверка и ревью', sys: 'Передача и релиз', stop: 'Стоп' },
    phases: [
      { t: 'Запрос и аудит', steps: [
        ['act', 'Собираю запрос: новый компонент или правка существующего — от продуктовых команд и из бэклога дизайн-системы'],
        ['act', 'Провожу аудит: нахожу похожие решения во всех продуктах и фиксирую расхождения'],
        ['chk', 'В библиотеке уже есть подходящий компонент?', '', '', [['Да', 'Расширяю существующий: новый вариант или стейт'], ['Нет', 'Завожу новый компонент в бэклог']]]
      ] },
      { t: 'Токены и основа', steps: [
        ['act', 'Собираю компонент только на токенах: цвет, типографика, отступы, радиусы — без «магических» значений'],
        ['act', 'Через семантические токены проверяю обе темы — светлую и тёмную']
      ] },
      { t: 'Отрисовка', steps: [
        ['act', 'Собираю анатомию и варианты на Auto Layout: размеры <mark>S / M / L</mark>'],
        ['act', 'Отрисовываю все стейты:', '', '', null, ['Enabled, Hover, Focused', 'Error, Warning', 'Disabled, Read-only, Skeleton']],
        ['chk', 'Компонентом удобно пользоваться всем?', 'Текст хорошо читается, всё работает с клавиатуры, в кнопки легко попасть пальцем · Нет → правлю и проверяю снова', 'loop']
      ] },
      { t: 'Документация', steps: [
        ['act', 'Пишу гайдлайн: назначение, когда использовать и когда нет, do / don’t'],
        ['act', 'Описываю поведение и логику стейтов, тексты ошибок, адаптивность']
      ] },
      { t: 'Ревью с разработкой', steps: [
        ['chk', 'Синк с фронтендом: свойства в Figma называются как props в коде', 'Вариант size=M в Figma ↔ size="m" в компоненте'],
        ['chk', 'Есть технические ограничения?', '', '', [['Да', 'Корректирую макет и документацию'], ['Нет', 'Переходим к передаче']]]
      ] },
      { t: 'Передача в разработку', steps: [
        ['sys', 'Помечаю компонент как <mark>Ready for dev</mark> в Dev Mode'],
        ['sys', 'Передаю в задаче:', '', '', null, ['ссылку на компонент со всеми вариантами', 'токены в JSON для фронтенда', 'аннотации: отступы, поведение, анимации', 'критерии приёмки']]
      ] },
      { t: 'Дизайн-ревью и релиз', steps: [
        ['chk', 'Сверяю реализацию в Storybook с макетом', 'Есть расхождения → правки и повторное ревью', 'loop'],
        ['sys', 'Публикую обновление библиотеки: версия, changelog, анонс командам'],
        ['sys', 'Собираю обратную связь и смотрю, как компонент используют в продуктах']
      ] }
    ]
  },
  en: {
    kicker: 'Work process',
    title: 'A component: from mockup to developer handoff',
    replay: 'Replay',
    story: '<b>As a design system designer</b>, I take a component from request to code <mark class="us-hl"><b>so that</b> developers get a spec with no guesswork</mark> and design and front-end speak the same language.',
    legend: { act: 'Design', chk: 'Check & review', sys: 'Handoff & release', stop: 'Stop' },
    phases: [
      { t: 'Request & audit', steps: [
        ['act', 'Collect the request — a new component or a change — from product teams and the design system backlog'],
        ['act', 'Audit: find similar solutions across products and log the inconsistencies'],
        ['chk', 'Does the library already have a fitting component?', '', '', [['Yes', 'Extend it: a new variant or state'], ['No', 'Add a new component to the backlog']]]
      ] },
      { t: 'Tokens & foundations', steps: [
        ['act', 'Build the component on tokens only — color, type, spacing, radii, no magic numbers'],
        ['act', 'Check both themes, light and dark, through semantic tokens']
      ] },
      { t: 'Design', steps: [
        ['act', 'Lay out the anatomy and variants with Auto Layout: sizes <mark>S / M / L</mark>'],
        ['act', 'Design every state:', '', '', null, ['Enabled, Hover, Focused', 'Error, Warning', 'Disabled, Read-only, Skeleton']],
        ['chk', 'Is it easy for everyone to use?', 'Text is easy to read, everything works from the keyboard, buttons are easy to tap · No → fix and re-check', 'loop']
      ] },
      { t: 'Documentation', steps: [
        ['act', 'Write the guideline: purpose, when to use and when not to, do / don’t'],
        ['act', 'Describe behavior and state logic, error copy, responsiveness']
      ] },
      { t: 'Review with developers', steps: [
        ['chk', 'Sync with front-end: Figma properties are named like props in code', 'Variant size=M in Figma ↔ size="m" in the component'],
        ['chk', 'Any technical constraints?', '', '', [['Yes', 'Adjust the design and the docs'], ['No', 'Move on to handoff']]]
      ] },
      { t: 'Developer handoff', steps: [
        ['sys', 'Mark the component <mark>Ready for dev</mark> in Dev Mode'],
        ['sys', 'Hand over in the ticket:', '', '', null, ['a link to the component with all variants', 'tokens as JSON for front-end', 'annotations: spacing, behavior, motion', 'acceptance criteria']]
      ] },
      { t: 'Design QA & release', steps: [
        ['chk', 'Compare the Storybook build with the mockup', 'Mismatches → fixes and another review', 'loop'],
        ['sys', 'Publish the library update: version, changelog, announcement to teams'],
        ['sys', 'Collect feedback and watch how the component is used across products']
      ] }
    ]
  }
};
const US_DATA = { pfm: US_PFM, ds: US_DS };

document.querySelectorAll('.us[data-us]').forEach(function (root) {
  const DATA = US_DATA[root.dataset.us];
  if (!DATA) return;
  const ICON = { act: '→', chk: '<span>?</span>', sys: '✓', end: '!' };
  let timers = [];
  function render() {
    const d = DATA[lang];
    const step = ([kind, text, note, loop, branch, list]) => {
      let h = '<li class="us-step us-step--' + kind + '"><span class="us-ico" aria-hidden="true">' + ICON[kind] + '</span><div>' + text;
      if (list) h += '<ul class="us-list">' + list.map(x => '<li>' + x + '</li>').join('') + '</ul>';
      if (branch) h += '<div class="us-branch">' + branch.map(([k, v]) => '<div><b>' + k + '</b>' + v + '</div>').join('') + '</div>';
      if (note) h += '<small>' + note + '</small>';
      if (loop) h += '';
      return h + '</div></li>';
    };
    root.innerHTML =
      '<div class="us-head"><div><span class="us-kicker">' + d.kicker + '</span><h4 class="us-title" id="' + root.id + '-title">' + d.title + '</h4></div>' +
      '<button type="button" class="us-play"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 5v14l11-7z"/></svg>' + d.replay + '</button></div>' +
      '<p class="us-story">' + d.story + '</p>' +
      '<div class="us-legend"><span><i class="l-act"></i>' + d.legend.act + '</span><span><i class="l-chk"></i>' + d.legend.chk + '</span><span><i class="l-sys"></i>' + d.legend.sys + '</span><span><i class="l-stop"></i>' + d.legend.stop + '</span></div>' +
      '<ol class="us-phases">' + d.phases.map((ph, i) => '<li class="us-phase"><span class="us-num">' + (i + 1) + '</span><div class="us-phase-t">' + ph.t + '</div><ul class="us-steps">' + ph.steps.map(step).join('') + '</ul></li>').join('') + '</ol>';
    root.querySelector('.us-play').addEventListener('click', play);
  }
  function play() {
    timers.forEach(clearTimeout); timers = [];
    const phases = [...root.querySelectorAll('.us-phase')];
    root.querySelectorAll('.us-step').forEach(s => s.classList.remove('is-in'));
    phases.forEach(p => p.classList.remove('is-on', 'is-done'));
    const story = root.querySelector('.us-story');
    story.classList.remove('is-sel'); void story.offsetWidth; story.classList.add('is-sel');
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      root.querySelectorAll('.us-step').forEach(s => s.classList.add('is-in')); phases.forEach(p => p.classList.add('is-on', 'is-done')); return;
    }
    let t = 150;
    phases.forEach((p, i) => {
      timers.push(setTimeout(() => { p.classList.add('is-on'); if (i) phases[i - 1].classList.add('is-done'); }, t));
      p.querySelectorAll('.us-step').forEach(st => { t += 260; timers.push(setTimeout(() => st.classList.add('is-in'), t)); });
      t += 260;
    });
  }
  render();
  // play when the PFM details panel opens; re-render on language switch
  const panel = root.dataset.us === 'pfm' ? document.getElementById('d1') : null;
  let shown = false;
  if (panel) new MutationObserver(() => { if (panel.dataset.open === 'true') play(); }).observe(panel, { attributes: true, attributeFilter: ['data-open'] });
  else if ('IntersectionObserver' in window) {
    // case page: play once the story scrolls into view
    const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { shown = true; play(); io.disconnect(); } }, { rootMargin: '0px 0px -20% 0px' });
    io.observe(root);
  } else { shown = true; play(); }
  document.querySelectorAll('[data-lang]').forEach(b => b.addEventListener('click', () => { render(); if (panel ? panel.dataset.open === 'true' : shown) { root.querySelector('.us-story').classList.add('is-sel'); root.querySelectorAll('.us-step').forEach(s => s.classList.add('is-in')); root.querySelectorAll('.us-phase').forEach(p => p.classList.add('is-on', 'is-done')); } }));
});

/* ---------- Graffiti: slow parallax so content (frosted cards) slides over it ---------- */
(function () {
  const g = document.querySelector('.graffiti');
  if (!g || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  let raf = 0;
  const MAX = 900;                       // stop following after this much scroll
  const update = () => { raf = 0; const y = Math.min(window.scrollY, MAX / 0.55) * 0.55; g.style.setProperty('--gy', y.toFixed(1) + 'px'); };
  window.addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(update); }, { passive: true });
  update();
})();



/* ---------- Go Invest (concept): HTML prototype with a 3-question mini-test ---------- */
(function () {
  const gi = document.getElementById('gi');
  if (!gi) return;
  const IMG = BASE + 'assets/goinvest/';
  const C = {
    future: { name: 'Вклад в будущее', min: 500, y: 12, risk: 2, term: 'long',
      co: [['Nvidia', 'nvidia.webp'], ['Google', 'google.webp'], ['Microsoft', 'microsoft.webp']],
      why: '<ol><li>За прошлый год компании показали рост на 18%</li>' +
        '<li>Компании как Nvidia, Microsoft, Google, Amazon тратят миллиарды на развитие ИИ:<ul><li>Nvidia — лидер по чипам для AI</li><li>Microsoft — вложила $10 млрд в OpenAI (создатели ChatGPT)</li><li>Google — развивает Gemini и собственные нейросети</li></ul></li>' +
        '<li>AI уже приносит прибыль:<ul><li>Компании сокращают расходы, повышают маржинальность</li><li>AI делает маркетинг, финансы, производство эффективнее</li></ul></li>' +
        '<li>AI проникнет в каждый сектор. Будущее — не только про IT. AI применяется:<ul><li>в медицине (диагностика, разработка лекарств)</li><li>в банкинге (аналитика и управление рисками)</li><li>в производстве (роботизация, логистика)</li></ul></li>' +
        '<li>Долгосрочный потенциал. Сейчас мы только на старте масштабного внедрения:<ul><li>рынок AI может вырасти в 10 раз за 10 лет — значит, акции AI-компаний будут востребованы всё сильнее</li></ul></li></ol>' },
    energy: { name: 'Чистая энергия', min: 800, y: 16, risk: 1, term: 'mid',
      co: [['NextEra', 'NE'], ['Enphase', 'EN'], ['First Solar', 'FS']],
      why: '<ol><li>Страны переходят на возобновляемую энергию — спрос на солнечные и ветровые станции растёт каждый год</li><li>Компании коллекции — лидеры своих рынков с долгосрочными контрактами</li><li>Энергия нужна всегда: выручка стабильнее, чем у многих технологических компаний</li></ol>' },
    bonds: { name: 'Надёжный доход', min: 1000, y: 9, risk: 1, term: 'short',
      co: [['ОФЗ', 'ОФЗ'], ['Сбер', 'СБ'], ['РЖД', 'РЖ']],
      why: '<ol><li>Облигации платят фиксированный купон — доход известен заранее</li><li>Государство и крупные компании — самые надёжные заёмщики</li><li>Подходит, чтобы сохранить деньги и получить доход выше инфляции</li></ol>' },
    growth: { name: 'Технологии роста', min: 1500, y: 25, risk: 3, term: 'long',
      co: [['AMD', 'AM'], ['Palantir', 'PL'], ['Shopify', 'SH']],
      why: '<ol><li>Быстрорастущие компании, которые удваивают выручку за несколько лет</li><li>Высокая доходность связана с высокой волатильностью — цена может сильно колебаться</li><li>Подходит для горизонта от 3 лет и тем, кто готов пережидать просадки</li></ol>' }
  };
  const ORDER = ['future', 'energy', 'bonds', 'growth'];
  const PICKS = [['bonds', 'energy'], ['future', 'energy'], ['growth', 'future']];
  const PROFILES = ['консервативный', 'умеренный', 'агрессивный'];
  const rub = n => n.toLocaleString('ru-RU').replace(/ /g, ' ') + 'р';
  const $ = s => gi.querySelector(s), $$ = s => gi.querySelectorAll(s);
  const pages = {}; $$('.gi-page').forEach(p => { pages[p.dataset.page] = p; });

  const screen = gi.parentElement;
  const fit = () => { if (screen.clientWidth) gi.style.transform = 'scale(' + (screen.clientWidth / 374) + ')'; };
  fit(); if ('ResizeObserver' in window) new ResizeObserver(fit).observe(screen);

  // ---- state
  let cur = 'future', amount = '', holdings = {}, answers = {}, filt = { terms: [], from: 0, to: 0 };

  const card = (k, extra) => {
    const c = C[k];
    return '<button type="button" class="gi-card" data-open="' + k + '"' + (extra || '') + '><b>' + c.name.replace(' ', '<br>') + '</b>' +
      '<span class="gi-tags"><span class="t1">от ' + c.min + 'р</span><span class="t2">до ' + c.y + '% за год</span></span>' +
      '<span class="gi-risk">Уровень риска</span><span class="gi-riskbar r' + c.risk + '"><i></i><i></i><i></i></span></button>';
  };
  function renderPopular() {
    const list = ORDER.filter(k => {
      const c = C[k];
      if (filt.terms.length && !filt.terms.includes(c.term)) return false;
      if (filt.to && c.min > filt.to) return false;   // budget: the collection's minimum must fit
      return true;
    });
    $('[data-role="popular"]').innerHTML = list.map((k, i) => card(k, ' style="animation-delay:' + i * 50 + 'ms"')).join('');
    $('[data-role="empty"]').hidden = list.length > 0;
    const active = filt.terms.length || filt.from || filt.to;
    $('.gi-fdot').hidden = !active;
    $$('[data-role="terms"] button, [data-role="fterms"] button').forEach(b => b.setAttribute('aria-pressed', String(filt.terms.includes(b.dataset.term))));
  }
  function renderPortfolio() {
    const keys = Object.keys(holdings);
    const total = keys.reduce((s, k) => s + holdings[k], 0);
    const gain = Math.round(total * 0.01);
    $('[data-bind="ptotal"]').textContent = rub(total + gain);
    $('[data-bind="pgain"]').textContent = total ? '+' + rub(gain) + ' (+1%) за всё время' : '';
    $('[data-bind="balance"]').textContent = rub(total + gain);
    $('[data-role="holdings"]').innerHTML = keys.map(k => card(k, ' data-asset="' + k + '"')).join('') +
      '<button type="button" class="gi-addcard" data-tabgo="buy"><svg viewBox="0 0 24 24"><path d="M12 4v16M4 12h16" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>' + (keys.length ? 'Докупить ещё' : 'Выбрать коллекцию') + '</button>';
  }
  function fillDesc(k) {
    cur = k; const c = C[k];
    $('[data-bind="cname"]').textContent = c.name;
    $('[data-role="logos"]').innerHTML = c.co.map(([n, ic]) => '<span class="gi-logo">' + (/\.webp$/.test(ic) ? '<img src="' + IMG + ic + '" alt="">' : '<i>' + ic + '</i>') + n + '</span>').join('');
    $('[data-bind="cyield"]').textContent = 'До ' + c.y + '% за год';
    $('[data-bind="cmin"]').textContent = 'От ' + rub(c.min);
    $('[data-bind="cbuy"]').textContent = 'Купить от ' + rub(c.min);
    $('[data-role="why"]').innerHTML = c.why;
    const sc = pages.desc.querySelector('.gi-scroll'); sc.scrollTop = 0;
  }
  function fillPurchase() {
    const c = C[cur]; amount = '';
    $('[data-bind="pinfo"]').textContent = 'Деньги распределятся на ' + c.co.length + ' компании';
    $('[data-bind="phint"]').textContent = 'Введите любую сумму от ' + rub(c.min);
    renderAmount();
  }
  function renderAmount() {
    const c = C[cur], v = parseInt(amount || '0', 10);
    $('[data-role="amount-v"]').textContent = amount ? rub(v).replace('р', '') : '';
    $('[data-role="amount"]').classList.toggle('has-v', !!amount);
    $('[data-act="buy"]').disabled = v < c.min;
    $('[data-bind="phint"]').classList.toggle('is-bad', !!amount && v < c.min);
  }
  function fillAsset(k) {
    cur = k; const c = C[k], v = holdings[k] || c.min, g = Math.round(v * 0.01);
    $('[data-bind="aname"]').textContent = c.name;
    $('[data-bind="aval"]').textContent = rub(v + g);
    $('[data-bind="again"]').textContent = '+' + rub(g) + ' (+1%) за всё время';
    $('[data-bind="acost"]').textContent = rub(v);
    $('[data-bind="aqty"]').textContent = c.co.length + 'шт';
  }

  // ---- navigation
  let stack = ['home'];
  const TABS = ['home', 'buy', 'portfolio'];
  function go(id) {
    const from = pages[stack[stack.length - 1]], to = pages[id];
    if (!to || from === to) return;
    closeSheet();
    gi.querySelectorAll('.gi-page.is-left').forEach(p => p.classList.remove('is-left'));
    to.classList.remove('is-tab');
    const sc = to.querySelector('.gi-scroll'); if (sc && id !== 'buy') sc.scrollTop = 0;
    to.classList.add('is-active'); from.classList.remove('is-active'); from.classList.add('is-left');
    stack.push(id);
  }
  function back() {
    if (stack.length < 2) return;
    const from = pages[stack.pop()], to = pages[stack[stack.length - 1]];
    to.style.transition = 'none'; to.classList.add('is-left'); void to.offsetWidth; to.style.transition = '';
    to.classList.remove('is-left'); to.classList.add('is-active'); from.classList.remove('is-active');
  }
  function tab(id) {
    if (!TABS.includes(id)) { toast('Раздел в разработке'); return; }
    closeSheet();
    gi.querySelectorAll('.gi-page').forEach(p => { p.classList.add('is-tab'); p.classList.remove('is-active', 'is-left'); });
    pages[id].classList.add('is-active'); stack = [id];
    if (id === 'portfolio') renderPortfolio();
    requestAnimationFrame(() => gi.querySelectorAll('.gi-page').forEach(p => p.classList.remove('is-tab')));
  }
  // ---- sheets
  function openSheet(id) {
    if (stack[stack.length - 1] !== 'buy') tab('buy');
    $$('.gi-sheet').forEach(s => s.classList.toggle('is-open', s.dataset.sheetId === id));
    gi.classList.add('has-sheet');
  }
  function closeSheet() { $$('.gi-sheet').forEach(s => s.classList.remove('is-open')); gi.classList.remove('has-sheet'); }
  let tt = 0;
  function toast(t) { const el = $('.gi-toast'); el.textContent = t; el.classList.add('show'); clearTimeout(tt); tt = setTimeout(() => el.classList.remove('show'), 1800); }

  // ---- quiz
  function showQ(n, restart) {
    if (restart) { answers = {}; $$('.gi-opts button').forEach(b => b.setAttribute('aria-checked', 'false')); $$('[data-sheet-id^="q"] .gi-dbtn').forEach(b => { b.disabled = true; }); }
    openSheet('q' + n);
  }
  function showResult() {
    const score = (answers[1] || 0) + (answers[2] || 0) + (answers[3] || 0);
    const lvl = score <= 2 ? 0 : score <= 4 ? 1 : 2;
    $('[data-role="profile"]').textContent = PROFILES[lvl];
    $('[data-role="picks"]').innerHTML = PICKS[lvl].map((k, i) => card(k, ' style="animation-delay:' + (120 + i * 90) + 'ms"')).join('');
    openSheet('result');
  }

  gi.addEventListener('click', e => {
    const b = e.target.closest('button, .gi-dim');
    if (!b || !gi.contains(b)) return;
    const d = b.dataset;
    if (d.tab) return tab(d.tab);
    if (d.tabgo) return tab(d.tabgo);
    if (d.go) return d.go === 'buy' || d.go === 'portfolio' ? tab(d.go) : go(d.go);
    if (d.back !== undefined) return back();
    if (d.sheet) return openSheet(d.sheet);
    if (d.asset) { fillAsset(d.asset); return go('asset'); }
    if (d.open) { fillDesc(d.open); return go('desc'); }
    if (d.q) return showQ(+d.q, d.restart !== undefined);
    if (d.term) {
      const i = filt.terms.indexOf(d.term);
      if (i >= 0) filt.terms.splice(i, 1); else filt.terms.push(d.term);
      if (!b.closest('[data-role="fterms"]')) renderPopular();
      else $$('[data-role="fterms"] button').forEach(x => x.setAttribute('aria-pressed', String(filt.terms.includes(x.dataset.term))));
      return;
    }
    if (d.v !== undefined) {
      const opts = b.parentElement;
      opts.querySelectorAll('button').forEach(x => x.setAttribute('aria-checked', String(x === b)));
      answers[opts.dataset.qid] = +d.v;
      b.closest('.gi-sheet').querySelector('.gi-dbtn').disabled = false;
      return;
    }
    if (d.k) {
      if (d.k === 'del') amount = amount.slice(0, -1);
      else if (amount.length < 7 && !(amount === '' && d.k === '0')) amount += d.k;
      return renderAmount();
    }
    switch (d.act || (b.classList.contains('gi-dim') ? 'close' : '')) {
      case 'close': return closeSheet();
      case 'result': return showResult();
      case 'apply-filters':
        filt.from = parseInt($('[data-role="from"]').value.replace(/\D/g, '') || '0', 10);
        filt.to = parseInt($('[data-role="to"]').value.replace(/\D/g, '') || '0', 10);
        renderPopular(); return closeSheet();
      case 'reset-filters':
        filt = { terms: [], from: 0, to: 0 }; $('[data-role="from"]').value = ''; $('[data-role="to"]').value = '';
        renderPopular(); return closeSheet();
      case 'to-purchase': fillPurchase(); return go('purchase');
      case 'buy': holdings[cur] = (holdings[cur] || 0) + parseInt(amount, 10); renderPortfolio(); return go('success');
      case 'to-portfolio': return tab('portfolio');
      case 'buy-more': fillPurchase(); return go('purchase');
      case 'sell': delete holdings[cur]; tab('portfolio'); return toast('Заявка на продажу создана');
    }
  });
  // physical keyboard on the purchase screen
  document.addEventListener('keydown', e => {
    if (!pages.purchase.classList.contains('is-active') || e.target.closest('input, textarea')) return;
    if (/^\d$/.test(e.key)) { gi.querySelector('[data-k="' + e.key + '"]').click(); }
    else if (e.key === 'Backspace') gi.querySelector('[data-k="del"]').click();
  });
  renderPopular(); renderPortfolio(); fillDesc('future');
})();



/* ---------- Design system: Text input playground (state / size switches) ---------- */
(function () {
  const f = document.querySelector('.ds-ti-field');
  if (!f) return;
  const input = f.querySelector('input'), help = f.querySelector('.ds-ti-help');
  const HELP = { error: 'Error message', warning: 'Warning message' };
  function apply() {
    const st = f.dataset.state;
    input.disabled = st === 'disabled' || st === 'skeleton';
    input.readOnly = st === 'readonly';
    if (st === 'readonly' && !input.value) input.value = 'Input text';
    help.textContent = HELP[st] || 'Optional helper text';
    help.classList.toggle('is-err', st === 'error');
  }
  document.querySelectorAll('.ds-seg[data-ti]').forEach(seg => seg.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    seg.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    f.dataset[seg.dataset.ti] = b.dataset.v;
    apply();
    if (b.dataset.v === 'focused') input.focus({ preventScroll: true });
  }));
  // typing into the field while "Focused" is shown keeps it focused-looking; real focus works in every live state
  input.addEventListener('blur', () => { if (f.dataset.state === 'focused') f.classList.remove('is-live'); });
  input.addEventListener('focus', () => f.classList.add('is-live'));
  apply();
})();


/* ---------- CRM: case transfer — three-step clickable flow ---------- */
(function () {
  const flow = document.querySelector('.crm-flow');
  if (!flow) return;
  const shots = flow.querySelectorAll('.crm-step'), tabs = flow.querySelectorAll('[data-step-tab]'), done = flow.querySelector('.crm-done');
  let cur = 1;
  const show = n => {
    cur = n;
    shots.forEach(s => s.classList.toggle('is-on', +s.dataset.step === n));
    tabs.forEach(t => t.setAttribute('aria-selected', String(+t.dataset.stepTab === n)));
    done.classList.remove('show');
    const zb = flow.querySelector('.zoom-btn'), img = flow.querySelector('.crm-step.is-on img');
    if (zb && img) zb.dataset.zoomSrc = img.getAttribute('src');
  };
  flow.addEventListener('click', e => {
    const b = e.target.closest('[data-step-tab], [data-to], [data-finish]');
    if (!b) return;
    if (b.dataset.stepTab) return show(+b.dataset.stepTab);
    if (b.dataset.to) return show(+b.dataset.to);
    done.classList.add('show');
    setTimeout(() => show(1), 2200);
  });
})();

/* ---------- Concept: partner earnings — profile → animated earnings hub → unlocked privilege ---------- */
(function () {
  const pe = document.getElementById('pe');
  if (!pe) return;
  const pages = {}; pe.querySelectorAll('.pe-page').forEach(p => { pages[p.dataset.page] = p; });
  const toast = pe.querySelector('.pe-toast'); let tt = 0;
  const say = t => { toast.textContent = t; toast.classList.add('show'); clearTimeout(tt); tt = setTimeout(() => toast.classList.remove('show'), 1900); };
  const fmt = n => Math.round(n).toLocaleString('ru-RU').replace(/ /g, ' ');
  // the HTML screens are laid out 320 wide and scaled to the phone screen
  const fit = () => pe.querySelectorAll('.pu').forEach(u => {
    const k = pe.clientWidth / 320; u.style.transform = 'scale(' + k + ')';
    u.parentElement.style.setProperty('--uh', Math.ceil(u.offsetHeight * k) + 'px');
  });
  const countUp = page => page.querySelectorAll('[data-count]').forEach(el => {
    const to = +el.dataset.count, t0 = performance.now(), dur = 1100;
    const step = now => { const k = Math.min(1, (now - t0) / dur); el.textContent = fmt(to * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  });
  const go = (id, back) => {
    const from = pe.querySelector('.pe-page.is-active'), to = pages[id];
    if (!to || from === to) return;
    to.scrollTop = 0;
    to.classList.toggle('from-left', !!back);
    void to.offsetWidth;
    to.classList.add('is-active'); from.classList.remove('is-active');
    if (!back) countUp(to);
  };
  let gold = false;
  function setGold() {
    gold = true; pe.classList.add('is-gold');
    const q = pages.earnings;
    q.querySelector('[data-role="q4fill"]').style.setProperty('--w', '100%');
    q.querySelector('[data-role="q4val"]').textContent = '5 000 000 ₽';
    q.querySelector('[data-role="lvl"]').textContent = 'Золото';
    q.querySelector('[data-role="hint"]').innerHTML = 'Порог пройден — уровень <b>«Золото»</b> открыт';
    const bar = q.querySelector('[data-role="q4bar"]'); bar.style.setProperty('--h', '64%'); bar.style.setProperty('--c', '#5DD27A');
    q.querySelector('[data-role="q4small"]').textContent = '5,0';
    q.querySelector('[data-count]').dataset.count = '13399700';
    q.querySelector('[data-count]').textContent = '13 399 700';
    q.querySelector('[data-act="deal"]').disabled = true;
  }
  pe.addEventListener('click', e => {
    const b = e.target.closest('[data-go], [data-act]');
    if (!b) return;
    if (b.dataset.go) return go(b.dataset.go, b.hasAttribute('data-back'));
    switch (b.dataset.act) {
      case 'agree': {
        const done = pe.classList.toggle('is-agreed');
        const t = pe.querySelector('[data-role="agree-t"]'); if (t) t.textContent = done ? 'Заработок за Q4 согласован' : 'Я согласен с заработком за Q4';
        return say(done ? 'Заработок за Q4 согласован' : 'Согласование отменено');
      }
      case 'deal':
        if (gold) return;
        setGold(); say('Сделка закрыта · +129 000 ₽');
        return setTimeout(() => go('perk'), 1300);
      case 'take':
        say('Привилегия активирована'); return go('earnings', true);
    }
  });
  fit(); if ('ResizeObserver' in window) new ResizeObserver(fit).observe(pe);
  pe.querySelectorAll('img').forEach(i => i.addEventListener('load', fit));
})();

/* ---------- Gamified progress: how much of the portfolio has been explored ---------- */
(function () {
  const CASES = [
    ['pfm', 'c1.title'], ['crm', 'c5.title'], ['portal', 'c2.title'],
    ['design-system', 'c6.title'], ['health', 'c3.title'], ['rosbank', 'c4.title']
  ];
  const KEY = 'seenCases';
  const read = () => { try { const v = JSON.parse(store.get(KEY) || '[]'); return Array.isArray(v) ? v : []; } catch (e) { return []; } };
  let seen = read().filter(s => CASES.some(c => c[0] === s));
  const pct = () => Math.round(seen.length / CASES.length * 100);
  const t = k => I18N[lang][k];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // widget: ring + label, opens a panel with the checklist
  const box = document.createElement('div');
  box.className = 'pg';
  box.innerHTML =
    '<button type="button" class="pg-pill" aria-expanded="false" aria-controls="pg-panel">' +
      '<svg class="pg-ring" viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="15.5" class="pg-ring-bg"/><circle cx="18" cy="18" r="15.5" class="pg-ring-fg" pathLength="100"/></svg>' +
      '<span class="pg-num"></span><span class="pg-label"><b class="pg-l1"></b><span class="pg-l2"></span></span>' +
    '</button>' +
    '<div class="pg-panel" id="pg-panel" role="dialog" aria-labelledby="pg-ttl" hidden>' +
      '<div class="pg-head"><b id="pg-ttl" class="pg-ttl"></b><button type="button" class="pg-x"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div>' +
      '<div class="pg-big"><span class="pg-bignum"></span><span class="pg-lvl"></span></div>' +
      '<div class="pg-bar"><i></i></div>' +
      '<ol class="pg-list"></ol>' +
      '<p class="pg-note"></p>' +
      '<a class="pg-cta dock-btn" data-link="telegram" href="' + (CONFIG.telegram || '#') + '" target="_blank" rel="noopener" hidden></a>' +
    '</div>' +
    '<div class="pg-toast" role="status" aria-live="polite"></div>';
  document.body.append(box);
  const pill = box.querySelector('.pg-pill'), panel = box.querySelector('.pg-panel'), toast = box.querySelector('.pg-toast');

  function render() {
    const p = pct();
    box.style.setProperty('--pg', p);
    box.classList.toggle('is-done', p === 100);
    box.querySelector('.pg-num').textContent = p + '%';
    box.querySelector('.pg-l1').textContent = t('pg.title');
    box.querySelector('.pg-l2').textContent = seen.length + ' ' + t('pg.of') + ' ' + CASES.length + ' ' + t('pg.cases');
    pill.setAttribute('aria-label', t('pg.open') + ': ' + p + '%');
    box.querySelector('.pg-ttl').textContent = t('pg.panel');
    box.querySelector('.pg-x').setAttribute('aria-label', t('pg.close'));
    box.querySelector('.pg-bignum').textContent = p + '%';
    box.querySelector('.pg-lvl').textContent = t('pg.level') + ': ' + (L => L[seen.length >= CASES.length ? L.length - 1 : Math.min(seen.length, L.length - 2)])(t('pg.levels'));
    box.querySelector('.pg-bar i').style.width = p + '%';
    box.querySelector('.pg-list').innerHTML = CASES.map(([slug, key]) => {
      const ok = seen.includes(slug);
      return '<li class="' + (ok ? 'is-seen' : '') + '"><a href="' + BASE + slug + '/"><span class="pg-chk" aria-hidden="true">' + (ok ? '✓' : '') + '</span>' + I18N[lang][key] + '</a></li>';
    }).join('');
    box.querySelector('.pg-note').textContent = p === 100 ? t('pg.done') : t('pg.hint');
    const cta = box.querySelector('.pg-cta');
    cta.hidden = p !== 100; cta.textContent = t('pg.cta');
  }
  window.renderProgress = render;

  const open = v => { panel.hidden = !v; pill.setAttribute('aria-expanded', String(v)); box.classList.toggle('is-open', v); };
  pill.addEventListener('click', () => open(panel.hidden));
  box.querySelector('.pg-x').addEventListener('click', () => { open(false); pill.focus(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !panel.hidden) { open(false); pill.focus(); } });
  document.addEventListener('click', e => { if (!panel.hidden && !box.contains(e.target)) open(false); });

  let toastTimer = 0;
  function say(text, big) {
    toast.textContent = text;
    toast.classList.toggle('is-big', !!big);
    toast.classList.remove('show'); void toast.offsetWidth; toast.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove('show'), big ? 5200 : 2800);
  }
  function confetti() {
    if (reduce) return;
    const layer = document.createElement('div'); layer.className = 'pg-confetti'; layer.setAttribute('aria-hidden', 'true');
    for (let i = 0; i < 46; i++) {
      const s = document.createElement('i');
      s.style.setProperty('--x', (Math.random() * 2 - 1).toFixed(2));
      s.style.setProperty('--d', (0.9 + Math.random() * 0.9).toFixed(2) + 's');
      s.style.setProperty('--r', Math.round(Math.random() * 720 - 360) + 'deg');
      s.style.left = (Math.random() * 100).toFixed(1) + '%';
      s.style.animationDelay = (Math.random() * 0.25).toFixed(2) + 's';
      layer.append(s);
    }
    document.body.append(layer);
    setTimeout(() => layer.remove(), 2400);
  }

  // a case counts as explored once its page has been read to the "next case" link
  const slug = (location.pathname.match(/\/([a-z-]+)\/?(?:index\.html)?$/) || [])[1];
  const end = document.querySelector('.cp-next');
  if (slug && end && CASES.some(c => c[0] === slug) && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => {
      if (!es.some(e => e.isIntersecting)) return;
      io.disconnect();
      seen = read();
      if (seen.includes(slug)) return;
      seen.push(slug); store.set(KEY, JSON.stringify(seen)); render();
      box.classList.remove('bump'); void box.offsetWidth; box.classList.add('bump');
      if (pct() === 100) { say(t('pg.toastDone') + ' 🏆', true); confetti(); setTimeout(() => open(true), 900); }
      else say(t('pg.toast') + ' · ' + seen.length + ' ' + t('pg.of') + ' ' + CASES.length);
    }, { rootMargin: '0px 0px -10% 0px' });
    io.observe(end);
  }
  // show after the first screen, like the other floating controls
  const vis = () => box.classList.toggle('show', scrollY > innerHeight * 0.5 || !panel.hidden);
  addEventListener('scroll', vis, { passive: true }); vis();
})();

/* ---------- Init ---------- */
applyLang(lang);

/* =========================================================
   ЭРМ врача — live protocol prototype
   ========================================================= */
(function () {
  const erm = document.getElementById('erm'); if (!erm) return;
  const vp = document.getElementById('erm-vp');
  const $ = s => erm.querySelector(s), $$ = s => erm.querySelectorAll(s);
  const R = r => erm.querySelector('[data-role="' + r + '"]');
  const SEC = ['complaints', 'history', 'life', 'exam', 'diag', 'rx', 'rec'];
  const NAMES = { complaints: 'Жалобы', history: 'Анамнез заболевания', life: 'Анамнез жизни', exam: 'Осмотр', diag: 'Диагноз', rx: 'Назначения', rec: 'Рекомендации' };
  const DRUGS = {
    peri: ['Периндоприл (Престариум)<br>5 мг', 'По 1 таб. утром натощак', 'Длительно'],
    lab: ['Общий анализ крови +<br>Биохимия (липидограмма)', 'Процедурный кабинет<br>(Лаборатория)', 'Срочно'],
    amlo: ['Амлодипин<br>5 мг', 'По 1 таб. вечером', 'Длительно'],
    amox: ['Амоксициллин<br>500 мг', 'По 1 капс. 3 раза в день', '7 дней', true],
    inda: ['Индапамид<br>2,5 мг', 'По 1 таб. утром', 'Длительно'],
    ecg: ['ЭКГ в 12 отведениях', 'Кабинет функц. диагностики', 'Сегодня']
  };
  const INIT = { complaints: 'done', history: 'done', life: 'done', exam: 'part', diag: 'empty', rx: 'empty', rec: 'empty' };
  const TXT = {};
  $$('.e-card textarea').forEach(t => { TXT[t.closest('.e-card').dataset.sec] = t.value; });
  let st, rx, signed, netFailed;
  const card = s => erm.querySelector('.e-card[data-sec="' + s + '"]');
  const hm = () => { const d = new Date(); return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'); };

  // fit 1440×900 into the viewport
  const fit = () => {
    const W = vp.clientWidth, H = vp.clientHeight; if (!W) return;
    const full = vp.classList.contains('is-full');
    const k = full ? Math.min((W - 40) / 1440, (H - 40) / 900) : W / 1440;
    erm.style.transform = 'scale(' + k + ')';
    erm.style.left = full ? ((W - 1440 * k) / 2) + 'px' : '0';
    erm.style.top = full ? ((H - 900 * k) / 2) + 'px' : '0';
  };
  fit(); addEventListener('resize', fit);
  if ('ResizeObserver' in window) new ResizeObserver(fit).observe(vp);
  const fullBtn = vp.querySelector('.erm-full-btn');
  // fixed positioning breaks inside the blurred stage, so the viewport moves to <body> while fullscreen
  const ph = document.createElement('div'); ph.className = 'erm-ph';
  const setFull = on => {
    if (on === vp.classList.contains('is-full')) return;
    if (on) { ph.style.height = vp.offsetHeight + 'px'; vp.before(ph); document.body.appendChild(vp); }
    else if (ph.parentNode) { ph.replaceWith(vp); }
    vp.classList.toggle('is-full', on); document.documentElement.classList.toggle('erm-lock', on); fit();
    if (on) erm.focus({ preventScroll: true });
  };
  fullBtn.addEventListener('click', () => setFull(!vp.classList.contains('is-full')));
  vp.addEventListener('click', e => { if (e.target === vp && vp.classList.contains('is-full')) setFull(false); });

  let tt = 0;
  function toast(title, text, kind) {
    const t = R('toast'); t.className = 'e-toast' + (kind ? ' is-' + kind : '');
    t.innerHTML = '<span><b>' + title + '</b>' + (text || '') + '</span>';
    requestAnimationFrame(() => t.classList.add('show'));
    clearTimeout(tt); tt = setTimeout(() => t.classList.remove('show'), 2800);
  }
  const tick = () => { const d = new Date(); R('auto').textContent = hm() + ':' + String(d.getSeconds()).padStart(2, '0'); };

  function renderRx() {
    R('rx').innerHTML = rx.map((id, i) => { const d = DRUGS[id]; return '<tr class="' + (d[3] ? 'is-bad' : '') + '" data-i="' + i + '"><td>' + d[0] + '</td><td>' + d[1] + '</td><td>' + d[2] + '</td><td><button type="button" class="e-del" data-act="rx-del" aria-label="Удалить">🗑</button></td></tr>'; }).join('');
    const bad = rx.some(id => DRUGS[id][3]), safe = R('safe');
    safe.classList.toggle('is-bad', bad);
    safe.innerHTML = bad
      ? '<span><b>Конфликт: аллергия на пенициллин</b>Амоксициллин — препарат группы пенициллинов. Удалите назначение или выберите альтернативу.</span>'
      : '<span><b>Автоматический контроль безопасности</b>Препараты группы Пенициллинов в назначениях НЕ обнаружены. Конфликтов не выявлено.</span>';
    if (bad && st.rx === 'done') setSt('rx', 'part');
  }
  function setSt(s, v) {
    st[s] = v; const c = card(s); c.dataset.st = v; c.classList.remove('is-err');
    c.querySelector('.e-st').textContent = v === 'done' ? 'Заполнено' : v === 'part' ? 'Заполняется' : 'Не заполнено';
    c.querySelector('.e-fill').textContent = v === 'done' ? 'Заполнено' : 'Заполнить';
    const n = erm.querySelector('.e-nav [data-sec="' + s + '"]');
    n.classList.toggle('is-done', v === 'done'); n.classList.toggle('is-part', v === 'part'); n.classList.remove('is-err');
    const cnt = SEC.filter(k => st[k] === 'done').length;
    R('cnt').textContent = cnt + ' из 7 заполнено';
    tick();
  }
  function checkAd() {
    const s = +R('sys').value, d = +R('dia').value;
    R('ad').classList.toggle('is-high', s >= 140 || d >= 90);
  }
  function reset() {
    st = {}; rx = ['peri', 'lab']; signed = false; netFailed = false;
    $$('.e-card textarea').forEach(t => { t.value = TXT[t.closest('.e-card').dataset.sec] || ''; t.classList.remove('is-bad'); });
    R('sys').value = 150; R('dia').value = 90; R('dx').value = ''; R('dx').classList.remove('is-bad');
    R('al').classList.remove('is-hidden'); R('draft').textContent = 'Черновик'; R('draft').className = 'e-chip e-chip--draft';
    $$('.e-tpl').forEach(t => t.classList.remove('is-used'));
    SEC.forEach(s => setSt(s, INIT[s])); renderRx(); checkAd();
    R('auto').textContent = '16:22:04'; R('saved').textContent = 'Черновик сохранен (16:22)';
  }
  function validate(s) {
    const c = card(s);
    if (s === 'diag' && !R('dx').value) { R('dx').classList.add('is-bad'); toast('Укажите код МКБ-10', 'Нажмите «МКБ-10» и выберите диагноз', 'bad'); return false; }
    if (s === 'rx') { if (!rx.length) { toast('Нет назначений', 'Добавьте хотя бы одно назначение', 'bad'); return false; } if (rx.some(id => DRUGS[id][3])) { R('safe').classList.remove('is-bad'); void R('safe').offsetWidth; R('safe').classList.add('is-bad'); toast('Назначение заблокировано', 'Конфликт с аллергией пациента', 'bad'); return false; } }
    const t = c.querySelector('textarea:not([data-role="x"])');
    if (t && !t.value.trim()) { t.classList.add('is-bad'); t.focus(); toast('Раздел пустой', 'Заполните текст или примените шаблон', 'bad'); return false; }
    return true;
  }
  function goSec(s) {
    const c = card(s), center = R('center');
    center.scrollTo({ top: c.offsetTop - 14, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    $$('.e-nav button').forEach(b => b.classList.toggle('is-cur', b.dataset.sec === s));
    c.classList.add('is-flash'); setTimeout(() => c.classList.remove('is-flash'), 1100);
  }
  function closeMenus(except) { $$('.e-menu').forEach(m => { if (m !== except) m.hidden = true; }); }
  function modal(o) {
    const ov = R('ov'), m = ov.firstElementChild;
    m.classList.toggle('is-center', !!o.center);
    R('mt').innerHTML = o.t; R('mp').innerHTML = o.p || ''; R('mp').hidden = !o.p;
    R('ma').innerHTML = (o.a || []).map(a => '<button type="button" class="' + (a[2] || 'e-btn e-btn--pri') + '" data-m="' + a[0] + '">' + a[1] + '</button>').join('');
    m.querySelector('.e-x').hidden = !!o.noX;
    ov.hidden = false;
  }
  const closeModal = () => { R('ov').hidden = true; };
  function saveDraft(local) {
    R('saved').textContent = (local ? 'Черновик сохранён локально (' : 'Черновик сохранен (') + hm() + ')';
    tick(); toast(local ? 'Черновик сохранён локально' : 'Черновик сохранён', local ? 'Текст не потерян. Сеть восстановлена — можно подписать снова' : 'Можно вернуться к протоколу в любой момент', local ? 'info' : '');
  }
  function sign() {
    if (signed) { toast('Протокол уже подписан', '', 'info'); return; }
    closeMenus();
    const miss = SEC.filter(s => st[s] !== 'done');
    if (miss.length) {
      miss.forEach(s => { card(s).classList.add('is-err'); erm.querySelector('.e-nav [data-sec="' + s + '"]').classList.add('is-err'); });
      toast('Нельзя подписать протокол', 'Заполните: ' + miss.map(s => NAMES[s]).join(', '), 'bad');
      goSec(miss[0]); return;
    }
    modal({ t: 'Подписать ЭП', p: 'Вы действительно хотите подписать?', a: [['cancel', 'Отменить', 'e-txt'], ['sign', '🔑 Подписать ЭП']] });
  }
  function doSign() {
    modal({ t: '<div class="e-spin"></div>Подписываем…', p: 'Токен ЭЦП: Иванов И.И.', center: true, noX: true });
    setTimeout(() => {
      if (!netFailed) {
        netFailed = true;
        modal({ t: 'Проблемы с сетью', p: 'Сохранить черновик без потери текста?', a: [['cancel', 'Отменить', 'e-txt'], ['local', 'Сохранить черновик']] });
      } else {
        signed = true; R('draft').textContent = 'Подписан ЭП'; R('draft').className = 'e-chip e-chip--signed';
        modal({ t: '<div class="e-ok">✓</div>Протокол подписан', p: 'Документ отправлен в МИС · ' + hm(), a: [['sched', 'К расписанию']], center: true });
      }
    }, 1100);
  }
  function showSched(on) {
    const sc = R('sched'); sc.hidden = !on;
    const slot = R('slot');
    if (signed && slot.classList.contains('is-cur')) {
      slot.classList.remove('is-cur'); slot.classList.add('is-done'); slot.querySelector('button, em').outerHTML = '<em>Принят ✓</em>';
      const nx = slot.nextElementSibling; nx.classList.add('is-cur'); nx.querySelector('em').outerHTML = '<button type="button" class="e-btn e-btn--ol" data-act="restart">↺ Пройти сценарий заново</button>';
    }
  }

  erm.addEventListener('click', e => {
    const b = e.target.closest('button, .e-rec, li'); if (!b || !erm.contains(b)) { closeMenus(); return; }
    const act = b.dataset.act;
    if (!b.closest('.e-menu') && act !== 'mkb' && act !== 'rx-add') closeMenus();
    if (b.dataset.sec && b.closest('.e-nav')) return goSec(b.dataset.sec);
    if (b.dataset.tab) {
      $$('.e-tabs button').forEach(x => x.classList.toggle('is-on', x === b));
      $$('.e-pane').forEach(p => p.classList.toggle('is-on', p.dataset.pane === b.dataset.tab));
      return;
    }
    if (b.classList.contains('e-rec')) return b.classList.toggle('is-open');
    if (b.dataset.code) {
      R('dx').value = b.textContent; R('dx').classList.remove('is-bad'); closeMenus();
      if (st.diag !== 'done') setSt('diag', 'part');
      toast('Диагноз выбран', b.dataset.code + ' добавлен в протокол');
      return;
    }
    if (b.dataset.rx) {
      closeMenus(); rx.push(b.dataset.rx); renderRx();
      const tr = R('rx').lastElementChild; if (tr) tr.classList.add('is-new');
      { const c = R('center'), sf = R('safe'), y = sf.offsetTop + sf.offsetHeight + 70 - c.clientHeight; if (y > c.scrollTop) c.scrollTo({ top: y, behavior: 'smooth' }); }
      if (DRUGS[b.dataset.rx][3]) toast('Опасное назначение!', 'Амоксициллин относится к пенициллинам — у пациента аллергия', 'bad');
      else { if (st.rx === 'done') setSt('rx', 'part'); toast('Назначение добавлено', 'Проверено: конфликтов с аллергиями нет'); }
      return;
    }
    if (b.dataset.tpl) {
      const k = b.dataset.tpl; b.closest('.e-tpl').classList.add('is-used');
      if (k === 'ag') {
        R('exam-t').value = TXT.exam + ' АД 150/90 мм рт. ст. на обеих руках.';
        R('sys').value = 150; R('dia').value = 90; checkAd(); setSt('exam', 'done');
        R('rec-t').value = 'Контроль АД утром и вечером с ведением дневника. Ограничение соли до 5 г/сут, отказ от курения и алкоголя. Аэробная нагрузка 30 мин/день. Повторный приём через 2 недели.';
        setSt('rec', 'done'); toast('Шаблон применён', 'Данные подставлены в «Осмотр» и «Рекомендации»'); goSec('exam');
      } else if (k === 'norm') {
        R('exam-t').value = 'Общее состояние удовлетворительное. Дыхание везикулярное, хрипов нет, ЧДД 16. Тоны сердца ясные, ритмичные, шумов нет. Живот мягкий, безболезненный.';
        setSt('exam', 'done'); toast('Шаблон применён', 'Нормальные показатели подставлены в «Осмотр»'); goSec('exam');
      } else {
        R('rec-t').value = (R('rec-t').value ? R('rec-t').value + '\n' : '') + 'Диета Стол №10: ограничение соли до 5 г/сут, жидкости до 1,2 л, исключить жирное, жареное, крепкий чай и кофе.';
        setSt('rec', 'done'); toast('Шаблон применён', 'Рекомендации по диете добавлены'); goSec('rec');
      }
      return;
    }
    if (b.dataset.m) {
      const m = b.dataset.m;
      if (m === 'cancel') closeModal();
      else if (m === 'sign') doSign();
      else if (m === 'local') { closeModal(); saveDraft(true); }
      else if (m === 'reset') { closeModal(); reset(); R('center').scrollTo({ top: 0 }); toast('Протокол сброшен', 'Вернули исходное состояние', 'info'); }
      else if (m === 'sched') { closeModal(); showSched(true); }
      return;
    }
    switch (act) {
      case 'al-close': R('al').classList.add('is-hidden'); break;
      case 'fill': {
        const s = b.closest('.e-card').dataset.sec;
        if (st[s] === 'done') { setSt(s, 'part'); const t = card(s).querySelector('textarea'); if (t) t.focus(); }
        else if (validate(s)) setSt(s, 'done');
        break;
      }
      case 'mkb': { const m = R('mkb'); closeMenus(m); m.hidden = !m.hidden; break; }
      case 'rx-add': { const m = R('rxm'); closeMenus(m); m.hidden = !m.hidden; break; }
      case 'rx-del': { const i = +b.closest('tr').dataset.i; rx.splice(i, 1); renderRx(); if (st.rx === 'done') setSt('rx', 'part'); toast('Назначение удалено', ''); break; }
      case 'schedule': showSched(true); break;
      case 'open': showSched(false); break;
      case 'restart': {
        const sc = R('sched'), slot = R('slot'), nx = slot.nextElementSibling;
        slot.className = 'is-cur'; slot.querySelector('em').outerHTML = '<button type="button" class="e-btn e-btn--pri" data-act="open">Открыть приём</button>';
        nx.className = ''; nx.querySelector('button').outerHTML = '<em>Ожидает</em>';
        reset(); R('center').scrollTo({ top: 0 }); sc.hidden = true; break;
      }
      case 'reset': modal({ t: 'Сбросить протокол?', p: 'Несохранённые изменения будут потеряны.', a: [['cancel', 'Отменить', 'e-txt'], ['reset', 'Сбросить', 'e-btn e-btn--red']] }); break;
      case 'print': toast('Отправлено на печать', 'Форма № 025/у · 1 экз.', 'info'); break;
      case 'draft': saveDraft(false); break;
      case 'sign': sign(); break;
      case 'm-close': closeModal(); break;
    }
  });
  erm.addEventListener('input', e => {
    const t = e.target, c = t.closest('.e-card'); if (!c) return;
    t.classList.remove('is-bad');
    if (t.dataset.role === 'sys' || t.dataset.role === 'dia') { t.value = t.value.replace(/\D/g, ''); checkAd(); }
    const s = c.dataset.sec;
    if (st[s] === 'done') setSt(s, 'part'); else if (st[s] === 'empty' && t.value.trim()) setSt(s, 'part');
  });
  // hotkeys: only while the prototype is in focus or under the pointer
  let hover = false;
  vp.addEventListener('pointerenter', () => { hover = true; }); vp.addEventListener('pointerleave', () => { hover = false; });
  document.addEventListener('keydown', e => {
    const active = vp.classList.contains('is-full') || hover || erm.contains(document.activeElement);
    if (e.key === 'Escape' && vp.classList.contains('is-full')) { if (!R('ov').hidden) closeModal(); else setFull(false); return; }
    if (!active || !(e.ctrlKey || e.metaKey)) return;
    if (e.key === 's' || e.key === 'S' || e.key === 'ы') { e.preventDefault(); saveDraft(false); }
    else if (e.key === 'Enter') { e.preventDefault(); if (!R('ov').hidden && R('ma').querySelector('[data-m="sign"]')) doSign(); else sign(); }
  });
  reset();
})();

/* =========================================================
   ЭРМ — persona: RPG sheet + rotatable 3D doctor (three.js)
   ========================================================= */
(function () {
  const sec = document.getElementById('persona'); if (!sec) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const R = r => sec.querySelector('[data-role="' + r + '"]');
  const t = k => I18N[lang][k];
  const qDone = new Set(), cured = new Set(); let sel = -1;

  function burst(el, txt) {
    const r = el.getBoundingClientRect(), b = document.createElement('span');
    b.className = 'ps-burst'; b.textContent = txt; b.style.left = (r.right - 70) + 'px'; b.style.top = (r.top - 4) + 'px';
    document.body.appendChild(b); setTimeout(() => b.remove(), 950);
  }
  function render() {
    sec.querySelectorAll('.ps-quests li').forEach((li, i) => { li.classList.toggle('is-done', qDone.has(i)); li.tabIndex = 0; li.setAttribute('role', 'checkbox'); li.setAttribute('aria-checked', String(qDone.has(i))); });
    R('xp').textContent = (qDone.size * 25) + ' / 100 XP';
    R('debuffs').innerHTML = t('erm.deb').map((d, i) => '<button type="button" class="ps-chip--bad' + (cured.has(i) ? ' is-cured' : '') + '" data-deb="' + i + '" aria-pressed="' + (sel === i) + '">' + d[0] + '</button>').join('');
    R('buffs').innerHTML = t('erm.buf').map((d, i) => '<button type="button" class="ps-chip--good" data-buf="' + i + '">' + d[0] + '</button>').join('');
    if (sel < 0) R('tip').textContent = t('erm.tipDef');
  }
  window.renderErmPersona = render;
  sec.addEventListener('click', e => {
    const li = e.target.closest('.ps-quests li');
    if (li) {
      const i = [...li.parentElement.children].indexOf(li);
      if (qDone.has(i)) qDone.delete(i); else { qDone.add(i); burst(li, '+25 XP'); if (qDone.size === 4) setTimeout(() => { R('tip').innerHTML = '<b>🏆 ' + t('erm.questDone') + '</b>'; sel = 99; wave(); }, 250); }
      render(); return;
    }
    const d = e.target.closest('[data-deb]');
    if (d) { const i = +d.dataset.deb; sel = i; cured.add(i); const x = t('erm.deb')[i]; render(); R('tip').innerHTML = '<b>' + t('erm.counter') + ':</b> ' + x[1]; wave(); return; }
    const g = e.target.closest('[data-buf]');
    if (g) { const x = t('erm.buf')[+g.dataset.buf]; sel = 50; R('tip').innerHTML = '<b>' + x[0] + ':</b> ' + x[1]; render(); R('tip').innerHTML = '<b>' + x[0] + ':</b> ' + x[1]; return; }
  });
  sec.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('.ps-quests li')) { e.preventDefault(); e.target.click(); } });
  render();

  // speech bubble: types the reference scenario line by line
  let line = 0, typing = 0;
  function say() {
    const lines = t('erm.say'), s = lines[line % lines.length], el = R('say'); let i = 0;
    clearInterval(typing);
    if (reduce) { el.textContent = s; } else typing = setInterval(() => { el.textContent = s.slice(0, ++i); if (i >= s.length) clearInterval(typing); }, 28);
    line++;
  }

  // ---------- 3D ----------
  const host = document.getElementById('ps-3d'); let wave = () => {};
  let started = false;
  const io = new IntersectionObserver(es => es.forEach(en => {
    if (en.isIntersecting && !started) { started = true; say(); setInterval(say, 4800); init3d(); }
    if (host._vis) host._vis(en.isIntersecting);
  }), { rootMargin: '200px' });
  io.observe(sec);

  function init3d() {
    let ok = false; try { const c = document.createElement('canvas'); ok = !!(c.getContext('webgl2') || c.getContext('webgl')); } catch (e) {}
    const fallback = () => { host.innerHTML = '<div class="ps-fallback" aria-hidden="true">🧑‍⚕️</div>'; };
    if (!ok) return fallback();
    import('https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.min.js').then(THREE => build(THREE)).catch(fallback);
  }

  function build(THREE) {
    const W = () => host.clientWidth, H = () => host.clientHeight;
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2)); renderer.setSize(W(), H());
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    host.appendChild(renderer.domElement);
    const scene = new THREE.Scene();
    const cam = new THREE.PerspectiveCamera(30, W() / H(), 0.1, 100);
    cam.position.set(0, 1.35, 8.6); cam.lookAt(0, 1.15, 0);
    scene.add(new THREE.HemisphereLight(0xffffff, 0x8a8f9a, 1.6));
    const key = new THREE.DirectionalLight(0xffffff, 2.2); key.position.set(3, 5, 4); scene.add(key);
    const rim = new THREE.DirectionalLight(0xC6FF00, 1.4); rim.position.set(-4, 3, -3); scene.add(rim);

    const M = (c, o) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: .6, metalness: 0 }, o || {}));
    const mat = { coat: M(0xF7F8FA, { roughness: .75 }), scrub: M(0x3B6FD8), pants: M(0x253A6B), shoe: M(0x1A1A1F), skin: M(0xF1C7A5, { roughness: .8 }), hair: M(0x3A2A22, { roughness: .9 }), dark: M(0x15161A), metal: M(0xBFC5CF, { metalness: .8, roughness: .25 }), tube: M(0x2B2D33, { roughness: .4 }), lime: M(0xC6FF00, { emissive: 0x6a8a00, emissiveIntensity: .35 }), tab: M(0x1E2230), screen: M(0x2A4BD7, { emissive: 0x2A4BD7, emissiveIntensity: .5 }) };
    const mesh = (g, m, x, y, z, p) => { const o = new THREE.Mesh(g, m); o.position.set(x || 0, y || 0, z || 0); (p || doc).add(o); return o; };
    const doc = new THREE.Group(); scene.add(doc);

    // legs + shoes
    [-.2, .2].forEach(x => {
      mesh(new THREE.CapsuleGeometry(.15, .62, 6, 14), mat.pants, x, .52, 0);
      const s = mesh(new THREE.BoxGeometry(.26, .14, .44), mat.shoe, x, .07, .06); s.geometry.translate(0, 0, 0);
    });
    // scrub torso + lab coat (open front)
    mesh(new THREE.CylinderGeometry(.42, .44, 1.0, 28), mat.scrub, 0, 1.45, 0);
    const coat = mesh(new THREE.CylinderGeometry(.5, .64, 1.28, 32, 1, true, Math.PI * .12, Math.PI * 1.76), mat.coat, 0, 1.3, 0);
    coat.material.side = THREE.DoubleSide;
    mesh(new THREE.SphereGeometry(.5, 28, 16, 0, Math.PI * 2, 0, Math.PI / 2), mat.coat, 0, 1.92, 0).scale.set(1, .42, .92);
    // lapels
    [-1, 1].forEach(s => { const l = mesh(new THREE.BoxGeometry(.1, .55, .04), mat.coat, s * .17, 1.72, .43); l.rotation.z = s * .38; l.rotation.x = -.12; });
    // pockets + badge
    mesh(new THREE.BoxGeometry(.2, .16, .03), mat.coat, -.3, 1.05, .52).rotation.y = -.35;
    mesh(new THREE.BoxGeometry(.2, .16, .03), mat.coat, .3, 1.05, .52).rotation.y = .35;
    const badge = mesh(new THREE.BoxGeometry(.18, .11, .02), mat.lime, .3, 1.62, .45); badge.rotation.y = .32;
    mesh(new THREE.CylinderGeometry(.012, .012, .2, 6), M(0x2A4BD7), -.3, 1.62, .47).rotation.z = .08;
    // neck + head
    mesh(new THREE.CylinderGeometry(.13, .15, .2, 16), mat.skin, 0, 2.05, 0);
    const head = new THREE.Group(); head.position.set(0, 2.42, 0); doc.add(head);
    mesh(new THREE.SphereGeometry(.36, 32, 24), mat.skin, 0, 0, 0, head).scale.set(1, 1.08, 1);
    const hair = mesh(new THREE.SphereGeometry(.38, 32, 20, 0, Math.PI * 2, 0, Math.PI * .52), mat.hair, 0, .04, -.02, head); hair.scale.set(1.02, 1.02, 1.04); hair.rotation.x = -.22;
    [-1, 1].forEach(s => {
      mesh(new THREE.SphereGeometry(.07, 12, 10), mat.skin, s * .36, -.02, 0, head);
      mesh(new THREE.SphereGeometry(.04, 12, 10), mat.dark, s * .13, .03, .325, head);
      const g = mesh(new THREE.TorusGeometry(.1, .016, 8, 28), mat.dark, s * .13, .03, .35, head);
      mesh(new THREE.BoxGeometry(.14, .02, .02), mat.dark, s * .3, .05, .26, head).rotation.y = s * -1.2;
      const brow = mesh(new THREE.BoxGeometry(.12, .025, .03), mat.hair, s * .13, .17, .33, head); brow.rotation.z = s * -.12;
    });
    mesh(new THREE.BoxGeometry(.08, .018, .02), mat.dark, 0, .04, .36, head);
    mesh(new THREE.SphereGeometry(.045, 12, 10), mat.skin, 0, -.04, .37, head);
    const smile = mesh(new THREE.TorusGeometry(.08, .014, 6, 20, Math.PI), M(0x9A4A3A), 0, -.13, .33, head); smile.rotation.z = Math.PI;
    // stethoscope
    const st = mesh(new THREE.TorusGeometry(.3, .025, 10, 40, Math.PI * 1.15), mat.tube, 0, 1.92, .05); st.rotation.set(Math.PI / 2 - .25, 0, Math.PI * -.07 - Math.PI * .5 + Math.PI * .5);
    st.rotation.z = Math.PI * 1.43;
    const lead = mesh(new THREE.CylinderGeometry(.02, .02, .55, 8), mat.tube, -.2, 1.55, .44); lead.rotation.z = .12;
    mesh(new THREE.CylinderGeometry(.08, .08, .04, 20), mat.metal, -.23, 1.26, .46).rotation.x = Math.PI / 2;
    // arms (pivot at shoulder)
    const arm = side => {
      const p = new THREE.Group(); p.position.set(side * .6, 1.86, 0); doc.add(p);
      mesh(new THREE.CapsuleGeometry(.13, .62, 6, 14), mat.coat, 0, -.4, 0, p);
      mesh(new THREE.SphereGeometry(.1, 14, 12), mat.skin, 0, -.86, 0, p);
      p.rotation.z = side * .14; return p;
    };
    const armL = arm(-1), armR = arm(1);
    // tablet in the right hand
    const tab = new THREE.Group(); tab.position.set(0, -.86, .12); armR.add(tab);
    mesh(new THREE.BoxGeometry(.34, .46, .03), mat.tab, 0, 0, 0, tab);
    mesh(new THREE.BoxGeometry(.3, .4, .01), mat.screen, 0, 0, .02, tab);
    tab.rotation.set(-.5, 0, -.1);
    armR.rotation.x = -.7;
    // pedestal
    const ped = new THREE.Mesh(new THREE.CylinderGeometry(1.05, 1.15, .14, 48), M(0x1C1D21, { roughness: .35, metalness: .3 })); ped.position.y = -.07; scene.add(ped);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(1.08, .025, 8, 64), mat.lime); ring.rotation.x = Math.PI / 2; ring.position.y = 0.0; scene.add(ring);
    // floating "+" cross
    const cross = new THREE.Group(); cross.position.set(.95, 2.45, -.5); scene.add(cross);
    mesh(new THREE.BoxGeometry(.28, .09, .09), mat.lime, 0, 0, 0, cross); mesh(new THREE.BoxGeometry(.09, .28, .09), mat.lime, 0, 0, 0, cross);

    // interaction: drag to rotate, inertia, idle auto-spin
    let rotY = -.5, vel = 0, drag = false, lx = 0, idle = 0, tilt = 0, waving = 0;
    const stage = host.parentElement;
    host.addEventListener('pointerdown', e => { drag = true; lx = e.clientX; vel = 0; host.setPointerCapture(e.pointerId); stage.classList.add('was-dragged'); });
    host.addEventListener('pointermove', e => { if (!drag) return; const dx = e.clientX - lx; lx = e.clientX; vel = dx * .012; rotY += vel; idle = 0; });
    const up = () => { drag = false; }; host.addEventListener('pointerup', up); host.addEventListener('pointercancel', up);
    host.addEventListener('dblclick', () => { wave(); });
    wave = () => { waving = 1.6; };

    let vis = true, raf = 0, last = performance.now(), T = 0;
    host._vis = v => { vis = v; if (v && !raf) raf = requestAnimationFrame(loop); };
    function loop(now) {
      raf = 0; if (!vis) return;
      const dt = Math.min(.05, (now - last) / 1000); last = now; T += dt;
      if (!drag) { rotY += vel; vel *= .94; idle += dt; if (!reduce && idle > 1.5 && Math.abs(vel) < .002) rotY += dt * .35; }
      doc.rotation.y = rotY; ring.rotation.z = rotY;
      if (!reduce) {
        doc.position.y = Math.sin(T * 2) * .03;
        head.rotation.y = Math.sin(T * .8) * .18; head.rotation.x = Math.sin(T * 1.3) * .04;
        armL.rotation.x = Math.sin(T * 1.6) * .06;
        cross.rotation.y += dt * 1.4; cross.position.y = 2.45 + Math.sin(T * 1.8) * .08;
      }
      if (waving > 0) { waving -= dt; armL.rotation.z = -2.5 + Math.sin(T * 14) * .35; armL.rotation.x = 0; } else armL.rotation.z += (-.14 - armL.rotation.z) * .15;
      renderer.render(scene, cam);
      raf = requestAnimationFrame(loop);
    }
    raf = requestAnimationFrame(loop);
    // keep the whole figure in frame whatever the stage proportions; leave room for the speech bubble below
    const rs = () => {
      renderer.setSize(W(), H()); cam.aspect = W() / H();
      const tn = Math.tan(THREE.MathUtils.degToRad(cam.fov / 2));
      const d = Math.max(2.35 / tn, 1.45 / (tn * cam.aspect));
      cam.position.set(0, 1.9, d); cam.lookAt(0, 1.05, 0); cam.updateProjectionMatrix();
    };
    rs();
    if ('ResizeObserver' in window) new ResizeObserver(rs).observe(host); else addEventListener('resize', rs);
  }
})();
