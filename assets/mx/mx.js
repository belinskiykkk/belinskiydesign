/* MX — tiny engine for the live phone prototypes in the cases (PFM, Rosbank).
   Each prototype is a fixed-width app (375 / 360 px) scaled into the device frame.
   Screens live in per-tab stacks; push/pop slide like a native navigation controller. */
(function () {
  function MX(view, cfg) {
    const app = document.createElement('div');
    app.className = 'mx ' + (cfg.cls || '');
    app.innerHTML =
      '<div class="mx-stage"></div>' +
      '<nav class="mx-tabs" aria-label="Навигация"></nav>' +
      '<div class="mx-sheet-wrap" hidden><div class="mx-sheet-bg" data-a="sheet-close"></div><div class="mx-sheet" role="dialog"></div></div>' +
      '<div class="mx-toast" role="status" aria-live="polite"></div>';
    view.appendChild(app);
    const stage = app.querySelector('.mx-stage');
    const tabsEl = app.querySelector('.mx-tabs');
    const sheetWrap = app.querySelector('.mx-sheet-wrap');
    const sheet = app.querySelector('.mx-sheet');
    const toastEl = app.querySelector('.mx-toast');

    /* ---------- fit into the device screen ---------- */
    const fit = () => {
      const cs = getComputedStyle(view);
      const W = parseFloat(cs.width), H = parseFloat(cs.height);
      if (!W || !H) return;
      const k = W / cfg.w;
      app.style.width = cfg.w + 'px';
      app.style.height = (H / k) + 'px';
      app.style.transform = 'scale(' + k + ')';
    };
    fit();
    if ('ResizeObserver' in window) new ResizeObserver(fit).observe(view);
    addEventListener('resize', fit);

    /* ---------- stacks ---------- */
    const panes = {}, stacks = {};
    let tab = cfg.tab;
    cfg.tabs.forEach(t => {
      const p = document.createElement('div');
      p.className = 'mx-pane'; p.dataset.pane = t.id; p.hidden = t.id !== tab;
      stage.appendChild(p); panes[t.id] = p; stacks[t.id] = [];
    });

    function paint(el) {
      const s = el._s, def = cfg.screens[s.name];
      const prev = el.querySelector('.mx-body');
      const top = prev ? prev.scrollTop : 0;
      const hs = [...el.querySelectorAll('[data-hscroll]')].map(h => h.scrollLeft);
      // fields marked data-keep survive repaints: value, focus and caret
      const keep = {}; let foc = null, ss = 0, se = 0;
      el.querySelectorAll('[data-keep]').forEach(i => {
        keep[i.dataset.in] = i.value;
        if (i === document.activeElement) { foc = i.dataset.in; try { ss = i.selectionStart; se = i.selectionEnd; } catch (_) {} }
      });
      if (el._painted) el.classList.add('mx-static');
      el._painted = true;
      el.innerHTML = def.render(s.p || {}, api);
      Object.keys(keep).forEach(k => { const i = el.querySelector('[data-keep][data-in="' + k + '"]'); if (i) i.value = keep[k]; });
      if (foc) { const i = el.querySelector('[data-keep][data-in="' + foc + '"]'); if (i) { i.focus({ preventScroll: true }); try { i.setSelectionRange(ss, se); } catch (_) {} } }
      el.querySelectorAll('[data-hscroll]').forEach((h, i) => { if (hs[i]) h.scrollLeft = hs[i]; });
      el.classList.toggle('no-tabs', def.tabs === false);
      const body = el.querySelector('.mx-body');
      if (body) body.scrollTop = top;
      if (def.mount) def.mount(el, s.p || {}, api);
    }
    function make(name, p) {
      const el = document.createElement('section');
      el.className = 'mx-scr mx-scr--' + name;
      el._s = { name, p: p || {} };
      paint(el);
      return el;
    }
    const topEl = (t = tab) => stacks[t][stacks[t].length - 1];
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

    function syncTabs() {
      const cur = topEl();
      const hide = cur && cfg.screens[cur._s.name].tabs === false;
      app.classList.toggle('tabs-hidden', !!hide);
      tabsEl.innerHTML = cfg.tabbar(tab, api);
    }

    function push(name, p) {
      const prev = topEl();
      const el = make(name, p);
      if (!reduce) el.classList.add('is-enter');
      panes[tab].appendChild(el);
      stacks[tab].push(el);
      if (prev) prev.classList.add('is-behind');
      if (!reduce) { void el.offsetWidth; el.classList.remove('is-enter'); }
      syncTabs();
    }
    function pop() {
      const st = stacks[tab];
      if (st.length < 2) return;
      const el = st.pop();
      const prev = topEl();
      prev.classList.remove('is-behind');
      paint(prev);
      if (reduce) el.remove();
      else { el.classList.add('is-leave'); setTimeout(() => el.remove(), 340); }
      syncTabs();
    }
    function reset(t, list) {
      panes[t].replaceChildren();
      stacks[t] = [];
      list.forEach((s, i) => {
        const el = make(s.name, s.p);
        if (i < list.length - 1) el.classList.add('is-behind');
        panes[t].appendChild(el); stacks[t].push(el);
      });
      if (t === tab) syncTabs();
    }
    function go(t, list) {
      if (list) reset(t, list);
      if (t === tab && !list) {               // second tap on the active tab: back to its root
        const st = stacks[t];
        while (st.length > 1) st.pop().remove();
        topEl().classList.remove('is-behind');
        const b = topEl().querySelector('.mx-body'); if (b) b.scrollTo({ top: 0, behavior: 'smooth' });
      }
      tab = t;
      Object.keys(panes).forEach(k => { panes[k].hidden = k !== t; });
      refresh();
    }
    function refresh() {
      Object.keys(stacks).forEach(t => stacks[t].forEach(paint));
      syncTabs();
      if (!sheetWrap.hidden && sheet._render) sheet.innerHTML = sheet._render(api);
    }

    /* ---------- sheet & toast ---------- */
    function openSheet(render) {
      sheet._render = render;
      sheet.innerHTML = render(api);
      sheetWrap.hidden = false;
      requestAnimationFrame(() => sheetWrap.classList.add('is-open'));
    }
    function closeSheet() {
      sheetWrap.classList.remove('is-open');
      sheet._render = null;
      setTimeout(() => { if (!sheet._render) sheetWrap.hidden = true; }, 260);
    }
    let tt = 0;
    function toast(text) {
      toastEl.textContent = text;
      toastEl.classList.add('is-on');
      clearTimeout(tt); tt = setTimeout(() => toastEl.classList.remove('is-on'), 2200);
    }

    /* ---------- events ---------- */
    let dragMoved = false;
    app.addEventListener('click', e => {
      if (dragMoved) { e.preventDefault(); e.stopPropagation(); dragMoved = false; return; }
      const t = e.target.closest('[data-a], [data-tab]');
      if (!t || !app.contains(t)) return;
      if (t.dataset.tab) { closeSheet(); go(t.dataset.tab); return; }
      const a = t.dataset.a;
      if (a === 'back') return pop();
      if (a === 'sheet-close') return closeSheet();
      const fn = cfg.act[a];
      if (fn) { e.preventDefault(); fn(t.dataset, t, api, e); }
    });
    app.addEventListener('input', e => { if (cfg.onInput) cfg.onInput(e.target, api, e); });
    app.addEventListener('change', e => { if (cfg.onChange) cfg.onChange(e.target, api, e); });
    app.addEventListener('keydown', e => {
      if (e.key === 'Enter' && e.target.matches('input[data-enter]')) { e.preventDefault(); const fn = cfg.act[e.target.dataset.enter]; if (fn) fn(e.target.dataset, e.target, api, e); }
    });

    // mouse drag for horizontal carousels (touch scrolls natively)
    app.addEventListener('pointerdown', e => {
      if (e.pointerType !== 'mouse') return;
      const sc = e.target.closest('[data-hscroll]');
      if (!sc) return;
      const x0 = e.clientX, s0 = sc.scrollLeft;
      let moved = false;
      sc.classList.add('is-drag');
      const mv = ev => {
        const dx = ev.clientX - x0;
        if (Math.abs(dx) > 4) moved = true;
        const k = app.getBoundingClientRect().width / app.offsetWidth || 1;
        sc.scrollLeft = s0 - dx / k;
      };
      const up = () => {
        removeEventListener('pointermove', mv); removeEventListener('pointerup', up);
        sc.classList.remove('is-drag');
        dragMoved = moved;
        if (moved) setTimeout(() => { dragMoved = false; }, 0);
        // snap to the nearest slide
        const w = sc.firstElementChild ? sc.firstElementChild.getBoundingClientRect().width / (app.getBoundingClientRect().width / app.offsetWidth || 1) : 0;
        if (w && sc.dataset.hscroll === 'snap') sc.scrollTo({ left: Math.round(sc.scrollLeft / (w + (+sc.dataset.gap || 0))) * (w + (+sc.dataset.gap || 0)), behavior: 'smooth' });
      };
      addEventListener('pointermove', mv); addEventListener('pointerup', up);
    });

    const api = { push, pop, go, reset, refresh, toast, sheet: openSheet, closeSheet, app, get tab() { return tab; }, top: () => topEl() };
    cfg.tabs.forEach(t => reset(t.id, [{ name: t.root }]));
    syncTabs();
    if (cfg.init) cfg.init(api);
    return api;
  }
  window.MX = MX;
})();
