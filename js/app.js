/* DefinitiveTV - telas e lógica principal */
(function () {
  'use strict';

  var appEl = document.getElementById('app');
  var screenEl = document.getElementById('screen');
  if (IS_TIZEN) document.documentElement.classList.add('tizen');
  if (IS_ANDROID) document.documentElement.classList.add('android');
  if (IS_TOUCH) document.documentElement.classList.add('touch');

  /* ---------- ícones ---------- */
  var ICON = {
    logo: '<svg viewBox="60 0 423 423"><defs><linearGradient id="lgb" x1="60" y1="0" x2="483" y2="423" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#0b1020"/><stop offset="1" stop-color="#16213f"/></linearGradient><linearGradient id="lgd" x1="128" y1="116" x2="320" y2="330" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#22d3ee"/><stop offset="1" stop-color="#a855f7"/></linearGradient></defs><rect x="60" y="0" width="423" height="423" rx="96" fill="url(#lgb)" stroke="none"/><path d="M128 116 H208 A95 95 0 0 1 208 306 H128 Z" fill="url(#lgd)" stroke="none"/><g fill="none" stroke="#22d3ee" stroke-width="20" stroke-linecap="round"><path d="M312 171 A58 58 0 0 1 312 251"/><path d="M346 148 A92 92 0 0 1 346 274" opacity=".7"/><path d="M380 124 A126 126 0 0 1 380 298" opacity=".4"/></g></svg>',
    tv: '<svg viewBox="0 0 24 24"><rect x="2" y="5" width="20" height="13" rx="2"/><path d="M8 21h8M9 2l3 3 3-3"/></svg>',
    film: '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M7 3v18M17 3v18M3 8h4M3 12h4M3 16h4M17 8h4M17 12h4M17 16h4"/></svg>',
    series: '<svg viewBox="0 0 24 24"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M6 3h12M4 5h16M10 11l5 3-5 3z"/></svg>',
    gear: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>',
    refresh: '<svg viewBox="0 0 24 24"><path d="M23 4v6h-6M1 20v-6h6"/><path d="M3.5 9a9 9 0 0 1 14.9-3.4L23 10M1 14l4.6 4.4A9 9 0 0 0 20.5 15"/></svg>',
    swap: '<svg viewBox="0 0 24 24"><path d="M17 1l4 4-4 4"/><path d="M3 11V9a4 4 0 0 1 4-4h14M7 23l-4-4 4-4"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg>',
    plus: '<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',
    usb: '<svg viewBox="0 0 24 24"><rect x="7" y="9" width="10" height="13" rx="2"/><path d="M9 9V3h6v6M10.5 5.5h0M13.5 5.5h0"/></svg>',
    search: '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>',
    play: '<svg viewBox="0 0 24 24" class="fill"><path d="M7 4l13 8-13 8z"/></svg>',
    pause: '<svg viewBox="0 0 24 24" class="fill"><path d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg>',
    heart: '<svg viewBox="0 0 24 24"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z"/></svg>',
    demo: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M10 8l6 4-6 4z"/></svg>',
    eyeOff: '<svg viewBox="0 0 24 24"><path d="M2 12s3.5-7 10-7c2 0 3.7.6 5.1 1.5M22 12s-3.5 7-10 7c-2 0-3.7-.6-5.1-1.5"/><path d="M9.5 9.5a3.5 3.5 0 0 0 5 5M3 3l18 18"/></svg>',
    lock: '<svg viewBox="0 0 24 24"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',
    unlock: '<svg viewBox="0 0 24 24"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 7.5-2"/></svg>',
    aspect: '<svg viewBox="0 0 24 24"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M6 9v-1h3M18 15v1h-3"/></svg>',
    audio: '<svg viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19.5 5.5a9 9 0 0 1 0 13"/></svg>',
    subs: '<svg viewBox="0 0 24 24"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M6 12h3M11 12h7M6 15.5h8M16 15.5h2"/></svg>',
    heartFill: '<svg viewBox="0 0 24 24" class="fill"><path d="M12 21l-1.4-1.3C5.4 15 2 12 2 8.3 2 5.3 4.4 3 7.4 3c1.7 0 3.3.8 4.6 2.1C13.3 3.8 14.9 3 16.6 3 19.6 3 22 5.3 22 8.3c0 3.7-3.4 6.7-8.6 11.4z"/></svg>',
    info: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></svg>',
    globe: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20"/></svg>',
    github: '<svg viewBox="0 0 24 24"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.9a3.4 3.4 0 0 0-.9-2.6c3.1-.3 6.4-1.5 6.4-7A5.4 5.4 0 0 0 20 4.8 5 5 0 0 0 19.9 1S18.7.6 16 2.5a13.4 13.4 0 0 0-7 0C6.3.6 5.1 1 5.1 1A5 5 0 0 0 5 4.8a5.4 5.4 0 0 0-1.5 3.7c0 5.4 3.3 6.6 6.4 7A3.4 3.4 0 0 0 9 18.1V22"/></svg>',
    back: '<svg viewBox="0 0 24 24"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>',
    shield: '<svg viewBox="0 0 24 24"><path d="M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5z"/></svg>'
  };
  var LABEL = { live: tr('TV ao Vivo'), vod: tr('Filmes'), series: tr('Séries') };
  var APP_VERSION = '1.1.8';

  /* ---------- estado ---------- */
  var S = { provider: null, profile: null, account: null, cache: {}, stack: [], current: null, keyHandler: null, playerEvent: null, timers: {}, token: 0, unlocked: false };
  App.S = S;

  /* ---------- utilitários ---------- */
  function h(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html !== undefined && html !== null) e.innerHTML = html; return e; }
  function esc(s) { return String(s === null || s === undefined ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function fmtTime(ms) { var s = Math.max(0, Math.floor(ms / 1000)), hh = Math.floor(s / 3600), mm = Math.floor(s % 3600 / 60), ss = s % 60; return (hh ? hh + ':' + pad(mm) : mm) + ':' + pad(ss); }
  function hhmm(d) { return pad(d.getHours()) + ':' + pad(d.getMinutes()); }
  function fmtDate(d) { return pad(d.getDate()) + '/' + pad(d.getMonth() + 1) + '/' + d.getFullYear(); }
  function fmtRating(r) { r = parseFloat(r); if (!r) return ''; return (Math.round(r * 10) / 10).toFixed(1).replace('.', ','); }
  function hue(s) { var x = 0; s = s || ''; for (var i = 0; i < s.length; i++) x = (x * 31 + s.charCodeAt(i)) % 360; return x; }
  function initials(name) { var w = String(name || '?').replace(/[^\wÀ-ÿ ]/g, ' ').split(/\s+/).filter(Boolean); return ((w[0] || '?').charAt(0) + (w[1] ? w[1].charAt(0) : '')).toUpperCase(); }
  function norm(s) { s = String(s || '').toLowerCase(); return s.normalize ? s.normalize('NFD').replace(/[̀-ͯ]/g, '') : s; }
  function shortUrl(u) { return String(u || '').replace(/^https?:\/\//i, '').split('/')[0]; }
  function later(key, fn, ms) { clearTimeout(S.timers[key]); S.timers[key] = setTimeout(fn, ms); }
  function cancel(key) { clearTimeout(S.timers[key]); }
  function clearTimers() { for (var k in S.timers) clearTimeout(S.timers[k]); S.timers = {}; }

  /* ---------- controle parental ---------- */
  function wordsMatch(text, words) {
    var t = norm(text);
    for (var i = 0; i < words.length; i++) { var w = norm(words[i]).trim(); if (w && t.indexOf(w) >= 0) return true; }
    return false;
  }
  /* esconde itens bloqueados enquanto o PIN não foi digitado */
  function vis(list) { return S.unlocked ? list : list.filter(function (x) { return !x.locked; }); }
  function pinSet() { return !!Store.parental().pin; }
  /* pede o PIN (se houver) e chama ok() quando estiver certo */
  function askPin(ok, title) {
    var par = Store.parental();
    if (!par.pin) { ok(); return; }
    PinPad.open({
      title: title || tr('Digite o PIN'),
      text: tr('Conteúdo protegido pelo controle parental'),
      check: function (pin) { return pin === Store.parental().pin; },
      onOk: function () { ok(); }
    });
  }
  function askNewPin(done) {
    PinPad.open({
      title: tr('Crie um PIN de 6 dígitos'), text: tr('Ele será pedido para abrir o conteúdo bloqueado'),
      check: function () { return true; },
      onOk: function (p1) {
        setTimeout(function () {
          PinPad.open({
            title: tr('Confirme o PIN'), text: tr('Digite o mesmo PIN de novo'),
            check: function (p2) { return p2 === p1; }, error: tr('Os PINs não conferem'),
            onOk: function () { done(p1); }
          });
        }, 50);
      }
    });
  }
  function unlockSession() { S.unlocked = true; }
  function lockSession() { S.unlocked = false; }
  /* reaplica os filtros nas listas já carregadas */
  function reapplyFilters() { for (var k in S.cache) if (S.cache[k]) indexData(S.cache[k], k); }

  function imgBox(cls, url, name) {
    var b = h('div', cls + ' imgbox'), hu = hue(name);
    b.style.backgroundImage = 'linear-gradient(160deg,hsl(' + hu + ',40%,30%),hsl(' + ((hu + 50) % 360) + ',45%,13%))';
    b.appendChild(h('div', 'ph', esc(name || '')));
    if (url) {
      var im = document.createElement('img');
      im.onerror = function () { if (im.parentNode) im.parentNode.removeChild(im); };
      im.src = url;
      b.appendChild(im);
    }
    return b;
  }
  function logoBox(url, name, cls) {
    var b = h('div', (cls || 'ch-logo') + ' logo');
    function fallback() { b.classList.add('nologo'); b.textContent = initials(name); }
    if (url) {
      var im = document.createElement('img');
      im.onerror = function () { if (im.parentNode) im.parentNode.removeChild(im); fallback(); };
      im.src = url;
      b.appendChild(im);
    } else fallback();
    return b;
  }
  /* lista longa renderizada aos poucos (bom para TVs com milhares de canais) */
  function lazyList(container, items, makeItem, chunk) {
    container.innerHTML = '';
    container.scrollTop = 0; container.scrollLeft = 0;
    var pos = 0; chunk = chunk || 100;
    function more() {
      if (pos >= items.length) return false;
      var frag = document.createDocumentFragment(), end = Math.min(items.length, pos + chunk);
      for (var i = pos; i < end; i++) frag.appendChild(makeItem(items[i], i));
      container.appendChild(frag);
      pos = end;
      return true;
    }
    container._more = more;
    /* com o dedo a lista rola sozinha: carrega mais perto do fim */
    if (IS_TOUCH && !container._lzs) {
      container._lzs = true;
      container.addEventListener('scroll', function () {
        if (container._more && container.scrollTop + container.clientHeight > container.scrollHeight - 900) container._more();
      });
    }
    more();
    return { ensure: function (idx) { while (pos <= idx && more()) {} return container.children[idx] || null; } };
  }

  var Loading = {
    active: false,
    show: function (t) { this.active = true; var el = document.getElementById('loading'); el.querySelector('.loading-text').textContent = t || tr('Carregando...'); el.classList.remove('hidden'); },
    hide: function () { this.active = false; document.getElementById('loading').classList.add('hidden'); }
  };
  function toast(msg, ms) {
    var el = document.getElementById('toast');
    el.textContent = msg; el.classList.remove('hidden');
    clearTimeout(toast._t); toast._t = setTimeout(function () { el.classList.add('hidden'); }, ms || 2500);
  }
  var Dialog = {
    active: false, prev: null,
    open: function (title, text, buttons, o) {
      var el = document.getElementById('dialog'), self = this;
      el.innerHTML = '';
      var box = h('div', 'dialog-box');
      box.appendChild(h('div', 'dialog-title', esc(title)));
      if (text) box.appendChild(h('div', 'dialog-text', esc(text).replace(/\n/g, '<br>')));
      var bl = buttons || [{ label: 'OK' }];
      /* muitas opções (menu da categoria etc.): uma embaixo da outra, para caber na caixa */
      /* opções com "checked": lista de escolha (✓ na atual); muitas opções rolam dentro da caixa */
      var choice = bl.some(function (b) { return b.checked !== undefined; });
      var row = h('div', 'dialog-buttons' + (bl.length > 3 ? ' dialog-buttons-list' : '') + (bl.length > 7 ? ' dialog-scroll scroll' : '') + (o && o.compact ? ' dialog-compact' : '')); row.setAttribute('data-zone', bl.length > 3 ? 'list' : 'row');
      var first = null;
      bl.forEach(function (b, i) {
        var cls = 'btn focusable' + (choice ? ' btn-choice' + (b.checked ? ' checked' : '') : (i === 0 ? ' btn-primary' : ''));
        var bt = h('div', cls, (choice ? '<span class="chk">' + (b.checked ? '✓' : '') + '</span>' : '') + '<span class="bl">' + esc(b.label) + '</span>' + (b.sub ? '<span class="bsub">' + esc(b.sub) + '</span>' : ''));
        bt._onEnter = function () { self.close(); if (b.action) b.action(); };
        row.appendChild(bt);
        if (b.checked && !first) first = bt;
      });
      box.appendChild(row); el.appendChild(box); el.classList.remove('hidden'); document.documentElement.classList.add('modal-open');
      if (!this.active) this.prev = Nav.current();
      this.active = true;
      Nav.setRoot(el); Nav.focus(first || row.firstChild);
    },
    close: function () {
      if (!this.active) return;
      this.active = false;
      var el = document.getElementById('dialog'); el.classList.add('hidden'); el.innerHTML = ''; document.documentElement.classList.remove('modal-open');
      Nav.setRoot(screenEl);
      if (this.prev && screenEl.contains(this.prev)) Nav.focus(this.prev, true);
    }
  };

  /* teclado numérico na tela para o PIN (o controle Smart da Samsung não tem números) */
  var PinPad = {
    active: false, prev: null, opts: null, digits: '', el: null,
    open: function (opts) {
      var self = this, el = document.getElementById('dialog');
      this.opts = opts; this.digits = '';
      el.innerHTML = '';
      var box = h('div', 'dialog-box pin-box');
      box.appendChild(h('div', 'pin-ico', ICON.lock));
      box.appendChild(h('div', 'dialog-title', esc(opts.title)));
      if (opts.text) box.appendChild(h('div', 'dialog-text', esc(opts.text)));
      var dots = h('div', 'pin-dots');
      for (var i = 0; i < 6; i++) dots.appendChild(h('span', 'pin-dot'));
      box.appendChild(dots);
      box.appendChild(h('div', 'pin-err', ''));
      var pad = h('div', 'pin-pad'); pad.setAttribute('data-zone', 'grid');
      ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'del', '0', 'cancel'].forEach(function (k) {
        var label = k === 'del' ? tr('⌫ Apagar') : k === 'cancel' ? tr('Cancelar') : k;
        var b = h('div', 'pin-key focusable' + (k.length > 1 ? ' pin-key-sm' : ''), label);
        b._onEnter = function () { if (k === 'del') self.del(); else if (k === 'cancel') self.close(); else self.add(k); };
        pad.appendChild(b);
      });
      box.appendChild(pad);
      el.appendChild(box);
      el.classList.remove('hidden'); document.documentElement.classList.add('modal-open');
      this.el = box;
      if (!this.active && !Dialog.active) this.prev = Nav.current();
      this.active = true;
      Nav.setRoot(el);
      Nav.focus(pad.children[0]);
    },
    paint: function () {
      var ds = this.el.querySelectorAll('.pin-dot');
      for (var i = 0; i < ds.length; i++) ds[i].classList.toggle('on', i < this.digits.length);
    },
    add: function (d) {
      if (this.digits.length >= 6) return;
      this.digits += d;
      this.el.querySelector('.pin-err').textContent = '';
      this.paint();
      if (this.digits.length === 6) { var self = this; setTimeout(function () { self.submit(); }, 150); }
    },
    del: function () { this.digits = this.digits.slice(0, -1); this.paint(); },
    submit: function () {
      var o = this.opts, pin = this.digits;
      if (o.check(pin)) { this.close(true); o.onOk(pin); return; }
      this.digits = ''; this.paint();
      var err = this.el.querySelector('.pin-err');
      err.textContent = o.error || tr('PIN incorreto');
      this.el.classList.remove('shake'); void this.el.offsetWidth; this.el.classList.add('shake');
    },
    close: function (ok) {
      if (!this.active) return;
      this.active = false;
      var el = document.getElementById('dialog'); el.classList.add('hidden'); el.innerHTML = ''; document.documentElement.classList.remove('modal-open');
      Nav.setRoot(screenEl);
      if (this.prev && screenEl.contains(this.prev)) Nav.focus(this.prev, true);
      if (!ok && this.opts && this.opts.onCancel) this.opts.onCancel();
    },
    key: function (k) {
      if (/^\d$/.test(k)) this.add(k);
      else if (k === 'back') { if (this.digits) this.del(); else this.close(); }
      else if (k === 'enter') Nav.enter();
      else if (k === 'left' || k === 'right' || k === 'up' || k === 'down') Nav.move(k);
    }
  };

  /* ---------- navegação entre telas ---------- */
  var Screens = {};
  function go(name, params, replace) {
    if (S.current && !replace) S.stack.push(S.current);
    S.current = { name: name, params: params || {} };
    render();
  }
  function render() {
    Player.stop();
    clearTimers();
    S.keyHandler = null; S.playerEvent = null;
    screenEl.innerHTML = '';
    document.documentElement.classList.remove('video-mode');
    Nav.setRoot(screenEl);
    Screens[S.current.name](S.current.params);
  }
  function back() {
    if (S.stack.length) { S.current = S.stack.pop(); render(); }
    else exitApp();
  }
  function resetTo(name) { S.stack = []; S.current = null; go(name); }
  function exitApp() {
    Dialog.open(tr('Sair do aplicativo?'), '', [
      { label: tr('Sair'), action: function () { Player.stop(); if (IS_TIZEN) { try { tizen.application.getCurrentApplication().exit(); } catch (e) {} } else if (Native && Native.app) { Native.app.exitApp().catch(function () {}); } else toast(tr('No PC é só fechar a aba')); } },
      { label: tr('Cancelar') }
    ]);
  }

  /* teclado do aparelho (app Android): diminuir a tela ou teclado por cima */
  function applyKeyboard() {
    if (Native && Native.player && Native.player.setKeyboard) Native.player.setKeyboard({ resize: Store.settings().kbResize !== false }).catch(function () {});
  }

  /* ---------- tema claro / escuro ---------- */
  function applyTheme() { document.documentElement.classList.toggle('theme-light', Store.settings().theme === 'light'); applyText(); }
  /* tamanho do texto e fonte (Configurações) */
  var TEXT_SIZES = ['s', 'm', 'l', 'xl'], FONTS = ['default', 'inter', 'nunito', 'atkinson'];
  function applyText() {
    var st = Store.settings(), cl = document.documentElement.classList;
    TEXT_SIZES.forEach(function (k) { cl.toggle('txt-' + k, k !== 'm' && st.textSize === k); });
    FONTS.forEach(function (f) { cl.toggle('font-' + f, f !== 'default' && st.font === f); });
  }

  /* ---------- pedaços de tela ---------- */
  function header(title, sub) {
    var t = h('div', 'top');
    t.innerHTML = '<div class="brand">' + ICON.logo + '</div><div class="title">' + esc(title) + '</div>' + (sub ? '<div class="sub">' + esc(sub) + '</div>' : '') +
      (S.unlocked && pinSet() ? '<div class="sub sub-unlocked">' + ICON.unlock + ' ' + tr('Conteúdo protegido liberado') + '</div>' : '') + '<div class="clock"></div>';
    screenEl.appendChild(t); tickClock(); return t;
  }
  function tickClock() {
    var d = new Date(), s = pad(d.getHours()) + ':' + pad(d.getMinutes()), cs = document.querySelectorAll('.clock');
    for (var i = 0; i < cs.length; i++) cs[i].textContent = s;
  }
  setInterval(tickClock, 15000);
  function hints(arr, cls) {
    var el = h('div', 'hints' + (cls ? ' ' + cls : ''));
    el.innerHTML = arr.map(function (x) { return '<span class="hint" data-k="' + x[0] + '"><b class="key ' + x[0] + '">' + x[1] + '</b>' + esc(x[2]) + '</span>'; }).join('');
    /* no toque, as dicas viram botões */
    if (IS_TOUCH) el.addEventListener('click', function (e) {
      var hn = e.target.closest ? e.target.closest('.hint') : null; if (!hn) return;
      var k = { ok: 'enter', back: 'back', yellow: 'yellow', red: 'red', green: 'green', blue: 'blue' }[hn.getAttribute('data-k')];
      if (!k) return;
      if (k === 'red') {
        /* vermelho no toque: abre o menu da categoria aberta (o mesmo de segurar o dedo) */
        var ac = screenEl.querySelector('.col-cats .citem.active') || screenEl.querySelector('.col-cats .citem');
        if (ac) { var ev = document.createEvent('Event'); ev.initEvent('contextmenu', true, true); ev._dtv = true; ac.dispatchEvent(ev); }
        return;
      }
      doKey(k, false);
    });
    screenEl.appendChild(el); return el;
  }
  function makeSearch(ph, val, onChange) {
    var row = h('div', 'search');
    row.innerHTML = '<span class="search-ico">' + ICON.search + '</span>';
    var inp = document.createElement('input');
    inp.type = 'text'; inp.className = 'search-input focusable'; inp.placeholder = ph; inp.value = val || '';
    inp.setAttribute('autocomplete', 'off'); inp.setAttribute('autocapitalize', 'off'); inp.setAttribute('spellcheck', 'false');
    inp.addEventListener('input', function () { later('search', function () { onChange(inp.value.trim()); }, 600); });
    inp._onDone = function () { later('search', function () { onChange(inp.value.trim()); }, 0); };    row.appendChild(inp);
    return { row: row, input: inp };
  }
  /* ordem das categorias escolhida pelo usuário (botão vermelho), por lista e por tipo */
  function catOrderKey(kind) { return 'catorder_' + S.profile.id + '_' + kind; }
  function catHiddenKey(kind) { return 'cathidden_' + S.profile.id + '_' + kind; }
  function applyCatOrder(cats, kind) {
    var saved = Store.get(catOrderKey(kind), null); if (!saved || !saved.length) return cats;
    var pos = {}; saved.forEach(function (id, i) { pos[id] = i; });
    return cats.map(function (c, i) { return { c: c, k: pos[c.id] !== undefined ? pos[c.id] : 100000 + i }; })
      .sort(function (a, b) { return a.k - b.k; }).map(function (x) { return x.c; });
  }
  function catColumn(cats, params, countFn, onSelect, focusTarget, kind) {
    var col = h('div', 'col col-cats panel');
    var list = h('div', 'list scroll'); list.setAttribute('data-zone', 'list');
    col.appendChild(list);
    var activeEl = null, mv = null, editing = false;
    var hidden = kind ? (Store.get(catHiddenKey(kind), []) || []) : [];
    if (kind) cats = applyCatOrder(cats, kind);
    /* categoria aberta foi ocultada: abre a primeira visível */
    if (hidden.indexOf(params.cat) >= 0) for (var ci = 0; ci < cats.length; ci++) if (hidden.indexOf(cats[ci].id) < 0) { params.cat = cats[ci].id; break; }
    cats.forEach(function (c) {
      var locked = c.locked && !S.unlocked;
      var el = h('div', 'citem focusable' + (locked ? ' locked' : '') + (hidden.indexOf(c.id) >= 0 ? ' cat-hidden' : ''), '<span class="chid">' + ICON.eyeOff + '</span><span class="cname">' + esc(c.name) + '</span>' + (locked ? '<span class="clock-ico">' + ICON.lock + '</span>' : '<span class="ccount">' + countFn(c) + '</span>'));
      el._cat = c.id;
      if (c.id === params.cat) { el.classList.add('active'); activeEl = el; }
      el._onFocus = function () { if (mv || editing) return; if (locked) { cancel('cat'); return; } later('cat', function () { onSelect(c.id); }, 350); };
      el._onEnter = function () {
        cancel('cat');
        if (locked) {
          askPin(function () {
            unlockSession();
            params.cat = c.id; params.idx = 0; params.q = '';
            render();
            toast(tr('Conteúdo liberado até fechar o app'));
          });
          return;
        }
        onSelect(c.id); var t = focusTarget(); if (t) Nav.focus(t);
      };
      list.appendChild(el);
    });
    list._last = activeEl;
    /* 🔴 modo de edição: OK pega/solta (▲▼ movem), amarelo oculta/mostra, 🔴/Voltar concluem */
    function idxOf(el) { return Array.prototype.indexOf.call(list.children, el); }
    function saveOrder() { Store.set(catOrderKey(kind), Array.prototype.map.call(list.children, function (e) { return e._cat; })); }
    function editHint() { toast(tr('▲▼ escolher · OK mover · amarelo ou segurar OK: ocultar/mostrar · ↩ concluir'), 600000); }
    function endMove(save) {
      var el = mv.el;
      if (save) saveOrder();
      else { list.removeChild(el); list.insertBefore(el, list.children[mv.from] || null); }
      el.classList.remove('moving'); mv = null;
      Nav.focus(el); editHint();
    }
    function setEditing(on) {
      editing = on;
      col.classList.toggle('editing', on); list.classList.toggle('editing', on);
      if (on) { cancel('cat'); editHint(); return; }
      toast(tr('Ordem das categorias salva'), 1500);
      /* saiu: se a categoria aberta ficou oculta, abre a primeira visível */
      var vis1 = null, cur = Nav.current(), i;
      for (i = 0; i < list.children.length; i++) if (!list.children[i].classList.contains('cat-hidden')) { vis1 = list.children[i]; break; }
      if (hidden.indexOf(params.cat) >= 0 && vis1) { onSelect(vis1._cat); }
      if (!cur || cur.classList.contains('cat-hidden')) cur = activeEl && !activeEl.classList.contains('cat-hidden') ? activeEl : vis1;
      if (cur) Nav.focus(cur);
    }
    function toggleHidden(el) {
      var id = el._cat, i = hidden.indexOf(id);
      if (i < 0) {
        var visCount = 0;
        for (var k2 = 0; k2 < list.children.length; k2++) if (!list.children[k2].classList.contains('cat-hidden')) visCount++;
        if (visCount <= 1) { toast(tr('Pelo menos uma categoria precisa ficar visível'), 2000); setTimeout(editHint, 2000); return; }
        hidden.push(id); el.classList.add('cat-hidden');
      } else { hidden.splice(i, 1); el.classList.remove('cat-hidden'); }
      Store.set(catHiddenKey(kind), hidden);
    }
    function moveKey(k) {
      if (!kind) return false;
      var cur = Nav.current();
      if (!editing) {
        if (k !== 'red' || !cur || cur.parentNode !== list) return false;
        setEditing(true);
        return true;
      }
      if (mv) {
        var el = mv.el;
        if (k === 'up' && el.previousElementSibling) list.insertBefore(el, el.previousElementSibling);
        else if (k === 'down' && el.nextElementSibling) list.insertBefore(el.nextElementSibling, el);
        else if (k === 'enter') { endMove(true); return true; }
        else if (k === 'back') { endMove(false); return true; }
        else if (k === 'red') { endMove(true); setEditing(false); return true; }
        Nav.focus(el);
        return true;
      }
      if (k === 'up' || k === 'down') return false;
      if (k === 'enter' && cur && cur.parentNode === list) {
        mv = { el: cur, from: idxOf(cur) }; cur.classList.add('moving');
        toast(tr('▲▼ mover categoria · OK salvar · ↩ cancelar'), 600000);
      } else if (k === 'yellow' && cur && cur.parentNode === list) toggleHidden(cur);
      else if (k === 'red' || k === 'back') setEditing(false);
      return true;
    }
    /* botão direito do mouse: mover / ocultar. No toque (hideOnly) a ordem muda arrastando, então o menu só oculta */
    function catMenu(el, hideOnly) {
      if (!kind || editing || mv) return;
      var name = el.querySelector('.cname') ? el.querySelector('.cname').textContent : '';
      var b = [];
      if (!hideOnly && el.previousElementSibling) {
        b.push({ label: tr('Mover para o topo'), action: function () { list.insertBefore(el, list.firstChild); saveOrder(); Nav.focus(el); } });
        b.push({ label: tr('Mover para cima'), action: function () { list.insertBefore(el, el.previousElementSibling); saveOrder(); Nav.focus(el); } });
      }
      if (!hideOnly && el.nextElementSibling) b.push({ label: tr('Mover para baixo'), action: function () { list.insertBefore(el.nextElementSibling, el); saveOrder(); Nav.focus(el); } });
      b.push({ label: tr('Ocultar'), action: function () {
        toggleHidden(el);
        if (hidden.indexOf(params.cat) >= 0) for (var i = 0; i < list.children.length; i++) if (!list.children[i].classList.contains('cat-hidden')) { onSelect(list.children[i]._cat); break; }
      } });
      if (hidden.length) b.push({ label: tr('Mostrar ocultas ({0})', hidden.length), action: function () {
        var hb = [];
        Array.prototype.forEach.call(list.children, function (e) {
          if (!e.classList.contains('cat-hidden')) return;
          hb.push({ label: e.querySelector('.cname').textContent, action: function () { toggleHidden(e); toast(tr('Ordem das categorias salva'), 1500); } });
        });
        hb.push({ label: tr('Cancelar') });
        setTimeout(function () { Dialog.open(tr('Mostrar ocultas ({0})', hidden.length), '', hb); }, 0);
      } });
      b.push({ label: tr('Cancelar') });
      Dialog.open(name, hideOnly ? tr('Para mudar a ordem, segure a categoria e arraste.') : '', b);
    }
    if (kind) list.addEventListener('contextmenu', function (e) {
      var t = e.target.closest ? e.target.closest('.citem') : null;
      if (!t || t.parentNode !== list) return;
      e.preventDefault(); cancel('cat');
      /* no toque, segurar o dedo é tratado abaixo (arrastar); só a dica vermelha abre o menu por aqui */
      if (IS_TOUCH && !e._dtv) return;
      catMenu(t, IS_TOUCH);
    });
    /* toque: segurar e arrastar muda a ordem; segurar e soltar parado abre o menu (ocultar) */
    if (kind && IS_TOUCH) (function () {
      var t0 = null, timer = null, drag = null, auto = null, EDGE = 70;
      function mid(e) { var r = e.getBoundingClientRect(); return r.top + r.height / 2; }
      function place() {
        var el = drag.el, y = drag.y, sib;
        while ((sib = el.previousElementSibling) && y < mid(sib)) list.insertBefore(el, sib);
        while ((sib = el.nextElementSibling) && y > mid(sib)) list.insertBefore(sib, el);
      }
      function dir() {
        if (!drag) return 0;
        var r = list.getBoundingClientRect(), ed = Math.min(EDGE * (App.scale || 1), r.height / 5);
        return drag.y < r.top + ed ? -1 : drag.y > r.bottom - ed ? 1 : 0;
      }
      function stopAuto() { clearInterval(auto); auto = null; }
      function end(e, cancelled) {
        clearTimeout(timer); stopAuto(); t0 = null;
        var d = drag; drag = null;
        if (!d) return;
        if (e.cancelable) e.preventDefault(); /* não vira toque na categoria */
        d.el.classList.remove('moving');
        if (cancelled) { list.removeChild(d.el); list.insertBefore(d.el, list.children[d.from] || null); return; }
        if (idxOf(d.el) !== d.from) { saveOrder(); toast(tr('Ordem das categorias salva'), 1500); }
        else if (!d.moved) catMenu(d.el, true);
      }
      list.addEventListener('touchstart', function (e) {
        var it = e.target.closest ? e.target.closest('.citem') : null;
        clearTimeout(timer); t0 = null;
        if (!it || it.parentNode !== list || editing || mv || e.touches.length > 1) return;
        var p = e.touches[0]; t0 = { x: p.clientX, y: p.clientY };
        timer = setTimeout(function () {
          if (!t0) return;
          cancel('cat');
          drag = { el: it, from: idxOf(it), y: t0.y, y0: t0.y, moved: false };
          it.classList.add('moving');
          try { if (navigator.vibrate) navigator.vibrate(25); } catch (er) {}
        }, 450);
      }, { passive: true });
      list.addEventListener('touchmove', function (e) {
        var p = e.touches[0];
        if (!drag) {
          /* mexeu o dedo antes do tempo: é rolagem normal da lista */
          if (t0 && (Math.abs(p.clientY - t0.y) > 12 || Math.abs(p.clientX - t0.x) > 12)) { clearTimeout(timer); t0 = null; }
          return;
        }
        if (e.cancelable) e.preventDefault();
        drag.y = p.clientY;
        if (Math.abs(drag.y - drag.y0) > 12) drag.moved = true;
        place();
        /* perto da borda: a lista rola sozinha */
        if (dir() && !auto) auto = setInterval(function () {
          var d = dir(); if (!d) { stopAuto(); return; }
          var before = list.scrollTop; list.scrollTop += d * 14;
          if (list.scrollTop === before) { stopAuto(); return; }
          place();
        }, 30);
      }, { passive: false });
      list.addEventListener('touchend', function (e) { end(e); });
      list.addEventListener('touchcancel', function (e) { end(e, true); });
    })();
    return {
      col: col, list: list, activeEl: function () { return activeEl; }, key: moveKey,
      mark: function () {
        for (var i = 0; i < list.children.length; i++) {
          var e = list.children[i], on = e._cat === params.cat;
          e.classList.toggle('active', on);
          if (on) { activeEl = e; list._last = e; }
        }
      },
      setCount: function (id, n) {
        for (var i = 0; i < list.children.length; i++) if (list.children[i]._cat === id) list.children[i].querySelector('.ccount').textContent = n;
      }
    };
  }
  /* "Fuso do guia (EPG)" desta lista: '' = automático (fuso do aparelho) ou o fuso em minutos (ex.: -180).
     O guia passa a mostrar os horários nesse fuso; corrige servidores que mandam o guia com o fuso errado. */
  var TZ_LIST = [
    [-720, 'Baker Island'], [-660, 'Pago Pago, Niue'], [-600, 'Honolulu, Tahiti'], [-570, 'Marquesas'],
    [-540, 'Anchorage'], [-480, 'Los Angeles, Vancouver, Tijuana'], [-420, 'Denver, Phoenix, Edmonton'],
    [-360, 'Chicago, Mexico City, Guatemala'], [-300, 'New York, Toronto, Bogotá, Lima'],
    [-240, 'Santiago, Caracas, La Paz, Manaus'], [-210, "St. John's"], [-180, 'São Paulo, Brasília, Buenos Aires, Montevideo'],
    [-120, 'Fernando de Noronha, South Georgia'], [-60, 'Azores, Cape Verde'], [0, 'London, Lisbon, Dublin, Accra'],
    [60, 'Paris, Madrid, Berlin, Rome, Lagos'], [120, 'Athens, Cairo, Johannesburg, Kyiv'],
    [180, 'Moscow, Istanbul, Riyadh, Nairobi'], [210, 'Tehran'], [240, 'Dubai, Baku, Tbilisi'], [270, 'Kabul'],
    [300, 'Karachi, Tashkent'], [330, 'New Delhi, Mumbai, Colombo'], [345, 'Kathmandu'], [360, 'Dhaka, Almaty'],
    [390, 'Yangon'], [420, 'Bangkok, Jakarta, Hanoi'], [480, 'Beijing, Singapore, Hong Kong, Perth'],
    [540, 'Tokyo, Seoul'], [570, 'Adelaide, Darwin'], [600, 'Sydney, Melbourne, Brisbane'],
    [660, 'Nouméa, Solomon Islands'], [720, 'Auckland, Fiji'], [780, "Tonga, Samoa"], [840, 'Kiritimati']
  ];
  function tzName(min) {
    var a = Math.abs(min), hh = Math.floor(a / 60), mm = a % 60;
    return 'UTC' + (min < 0 ? '−' : '+') + (hh < 10 ? '0' : '') + hh + ':' + (mm < 10 ? '0' : '') + mm;
  }
  function epgTz() { var v = S.profile ? Store.get('epgtz_' + S.profile.id, '') : ''; return v === '' || v === null ? '' : +v; }
  function epgShifted(list) {
    var tz = epgTz(); if (tz === '' || !list) return list;
    var ms = (tz + new Date().getTimezoneOffset()) * 60000; /* do fuso do aparelho para o fuso escolhido */
    if (!ms) return list;
    return list.map(function (e) {
      return { title: e.title, desc: e.desc, start: e.start ? new Date(e.start.getTime() + ms) : e.start, end: e.end ? new Date(e.end.getTime() + ms) : e.end };
    });
  }
  function epgHtml(list, compact) {
    var none = '<div class="epg-none">' + tr('Sem informações de programação') + '</div>';
    if (!list || !list.length) return none;
    var now = Date.now(), cur = null, next = null;
    for (var i = 0; i < list.length; i++) {
      var e = list[i];
      if (e.end && e.end.getTime() < now) continue;
      if (!cur) cur = e; else { next = e; break; }
    }
    if (!cur) return none;
    var pct = cur.start && cur.end ? Math.max(0, Math.min(100, (now - cur.start.getTime()) / (cur.end.getTime() - cur.start.getTime()) * 100)) : 0;
    var html = '<div class="epg-now"><span class="epg-tag">' + tr('AGORA') + '</span><span class="epg-time">' + span(cur) + '</span><div class="epg-title">' + esc(cur.title) + '</div><div class="epg-bar"><i style="width:' + pct + '%"></i></div>' + (!compact && cur.desc ? '<div class="epg-desc">' + esc(cur.desc) + '</div>' : '') + '</div>';
    if (next) html += '<div class="epg-next"><span class="epg-tag tag-next">' + tr('A SEGUIR') + '</span><span class="epg-time">' + span(next) + '</span><div class="epg-title">' + esc(next.title) + '</div></div>';
    return html;
  }
  function span(e) { return (e.start ? hhmm(e.start) : '') + (e.end ? ' – ' + hhmm(e.end) : ''); }
  function backdrop(url) {
    var bd = h('div', 'backdrop');
    if (url) bd.style.backgroundImage = 'url("' + String(url).replace(/"/g, '%22') + '")';
    screenEl.appendChild(bd);
    screenEl.appendChild(h('div', 'backdrop-shade'));
  }
  function favLabel(on) { return ICON.heart + (on ? tr('Remover dos favoritos') : tr('Favoritar')); }

  /* ---------- carregamento ---------- */
  function openProfile(p) {
    var tok = ++S.token;
    Loading.show(tr('Conectando a {0}...', p.name || tr('lista')));
    var prov;
    try { prov = p.type === 'demo' ? new Api.Demo() : p.type === 'm3u' ? new Api.M3U(p) : new Api.Xtream(p); }
    catch (e) { Loading.hide(); Dialog.open(tr('Erro'), e.message); return; }
    prov.auth().then(function (acc) {
      if (tok !== S.token) return;
      Loading.hide();
      S.provider = prov; S.profile = p; S.account = acc || {}; S.cache = {};
      if (p.type !== 'demo') Store.set('lastProfile', p.id);
      /* a tela inicial vira a raiz: Voltar nela sai do app */
      S.stack = []; S.current = null;
      go('home');
      if (S.reopen) { var ro = S.reopen; S.reopen = null; go(ro); }
    }, function (err) {
      if (tok !== S.token) return;
      Loading.hide();
      var msg = err && err.message ? err.message : String(err);
      if (!IS_TIZEN && !IS_ANDROID && /rede|CORS/i.test(msg)) msg += '\n\n' + tr('No PC o Chrome bloqueia servidores IPTV (CORS). Para testar com sua lista, abra o Chrome do jeito explicado no LEIA-ME, ou use o Modo demonstração. Na TV isso não acontece.');
      Dialog.open(tr('Não foi possível conectar'), msg);
    });
  }
  function ensureData(kind) {
    if (S.cache[kind]) return Promise.resolve(S.cache[kind]);
    var tok = ++S.token;
    Loading.show(tr(kind === 'live' ? 'Carregando canais...' : kind === 'vod' ? 'Carregando filmes...' : 'Carregando séries...'));
    var fn = kind === 'live' ? 'loadLive' : kind === 'vod' ? 'loadVod' : 'loadSeries';
    return S.provider[fn]().then(function (d) {
      if (tok !== S.token) throw new Error('cancelado');
      Loading.hide(); indexData(d, kind); S.cache[kind] = d; return d;
    }, function (e) {
      if (tok === S.token) { Loading.hide(); Dialog.open(tr('Erro ao carregar {0}', LABEL[kind]), (e && e.message) || String(e)); }
      throw e;
    });
  }
  function indexData(d, kind) {
    /* guarda a lista original para poder refiltrar sem baixar de novo */
    if (!d.raw) {
      if (kind === 'live') d.items.sort(function (a, b) { return (a.num || 1e9) - (b.num || 1e9); });
      d.raw = { cats: d.cats.slice(), items: d.items.slice() };
    }
    var par = Store.parental(), useLock = !!par.pin;
    var hiddenCat = {}, lockedCat = {}, nameOf = {};
    d.raw.cats.forEach(function (c) {
      nameOf[c.id] = c.name;
      if (wordsMatch(c.name, par.hideWords)) hiddenCat[c.id] = 1;
      else if (useLock && wordsMatch(c.name, par.lockWords)) lockedCat[c.id] = 1;
    });
    d.items = d.raw.items.filter(function (it) { return !hiddenCat[it.cat] && !wordsMatch(it.name, par.hideWords); });
    d.byId = {}; d.byCat = {}; d.catName = {};
    d.items.forEach(function (it) {
      it.locked = useLock && (!!lockedCat[it.cat] || wordsMatch(it.name, par.lockWords));
      d.byId[it.id] = it;
      (d.byCat[it.cat] || (d.byCat[it.cat] = [])).push(it);
    });
    var known = {};
    d.cats = [];
    d.raw.cats.forEach(function (c) {
      known[c.id] = 1;
      if (d.byCat[c.id] && d.byCat[c.id].length) d.cats.push({ id: c.id, name: c.name, locked: !!lockedCat[c.id] });
    });
    Object.keys(d.byCat).forEach(function (cid) { if (!known[cid]) d.cats.push({ id: cid, name: tr('Outros') }); });
    d.cats.forEach(function (c) { d.catName[c.id] = c.name; });
    d.recent = d.items.filter(function (x) { return x.added > 0; }).sort(function (a, b) { return b.added - a.added; }).slice(0, 300);
  }
  function openSection(kind) {
    ensureData(kind).then(function () { go(kind === 'live' ? 'live' : 'grid', { kind: kind }); }, function () {});
  }
  function loadInfo(params, fn) {
    var tok = ++S.token;
    Loading.show(tr('Carregando detalhes...'));
    function done(info) {
      if (tok !== S.token) return;
      Loading.hide();
      params.info = info || { title: params.item.name, poster: params.item.poster, seasons: params.item.seasons || [] };
      if (S.current && S.current.params === params) render();
    }
    S.provider[fn](params.item).then(done, function () { done(null); });
  }

  /* =========================================================
   * TELA: Minhas listas
   * ========================================================= */
  Screens.profiles = function () {
    header('DefinitiveTV', tr('Minhas listas'));
    var profiles = Store.profiles(), defId = Store.get('startList', '');
    var grid = h('div', 'profiles scroll'); grid.setAttribute('data-zone', 'grid');
    profiles.forEach(function (p, i) {
      var col = h('div', 'pcol');
      var c = h('div', 'pcard focusable', (p.id && p.id === defId ? '<div class="pc-def">' + tr('Abre ao iniciar') + '</div>' : '') + '<div class="pc-type">' + (p.type === 'm3u' ? tr('Lista M3U') : 'Xtream Codes') + '</div><div class="pc-name">' + esc(p.name || tr('Sem nome')) + '</div><div class="pc-srv">' + esc(shortUrl(p.type === 'm3u' ? p.url : p.server)) + '</div>');
      c._onEnter = function () { openProfile(p); };
      var ed = h('div', 'pedit focusable', tr('Editar'));
      ed._onEnter = function () { go('edit', { index: i }); };
      col.appendChild(c); col.appendChild(ed); grid.appendChild(col);
    });
    var add = h('div', 'pcol'), ac = h('div', 'pcard pcard-add focusable', ICON.plus + '<div class="pc-name">' + tr('Adicionar lista') + '</div><div class="pc-srv">' + tr('Xtream Codes ou M3U') + '</div>');
    ac._onEnter = function () { go('edit', { index: -1 }); };
    add.appendChild(ac); grid.appendChild(add);
    var dm = h('div', 'pcol'), dc = h('div', 'pcard pcard-add pcard-demo focusable', ICON.demo + '<div class="pc-name">' + tr('Modo demonstração') + '</div><div class="pc-srv">' + tr('Dados de exemplo') + '</div>');
    dc._onEnter = function () { openProfile({ id: 'demo', type: 'demo', name: tr('Demonstração') }); };
    dm.appendChild(dc); grid.appendChild(dm);
    var im = h('div', 'pcol'), ic = h('div', 'pcard pcard-add pcard-usb focusable', ICON.usb + '<div class="pc-name">' + tr('Importar backup') + '</div><div class="pc-srv">' + (IS_TIZEN ? tr('Do pendrive') : tr('De um arquivo')) + '</div>');
    ic._onEnter = function () { go('backupImport'); };
    im.appendChild(ic); grid.appendChild(im);
    /* o que aparece ao abrir o app: a última lista usada (padrão), esta tela, ou sempre uma lista */
    if (profiles.length) {
      var startName = defId === '__select' ? tr('Tela Minhas listas') : tr('Última lista usada');
      profiles.forEach(function (p) { if (p.id && p.id === defId) startName = p.name || tr('Sem nome'); });
      var st = h('div', 'pcol'), sc = h('div', 'pcard pcard-add pcard-start focusable', ICON.gear + '<div class="pc-name">' + tr('Ao abrir o app') + '</div><div class="pc-srv">' + esc(startName) + '</div>');
      sc._onEnter = function () {
        function pick(v) { Store.set('startList', v); render(); }
        var opts = [
          { label: tr('Última lista usada'), sub: tr('Padrão'), checked: !defId || (defId !== '__select' && !profiles.some(function (p) { return p.id === defId; })), action: function () { pick(''); } },
          { label: tr('Tela Minhas listas'), checked: defId === '__select', action: function () { pick('__select'); } }
        ];
        profiles.forEach(function (p) {
          if (!p.id) return;
          opts.push({ label: p.name || tr('Sem nome'), sub: p.type === 'm3u' ? tr('Lista M3U') : 'Xtream Codes', checked: p.id === defId, action: function () { pick(p.id); } });
        });
        Dialog.open(tr('Ao abrir o app'), tr('Escolha o que aparece quando o app é aberto.'), opts);
      };
      st.appendChild(sc); grid.appendChild(st);
    }
    screenEl.appendChild(grid);
    hints([['ok', 'OK', tr('Abrir')], ['back', '↩', tr('Sair')]]);
    Nav.focus(grid.querySelector('.focusable'));
  };

  /* =========================================================
   * TELA: Adicionar / editar lista
   * ========================================================= */
  Screens.edit = function (params) {
    var profiles = Store.profiles(), isNew = params.index < 0;
    var p = isNew ? { type: 'xtream' } : JSON.parse(JSON.stringify(profiles[params.index]));
    ['name', 'server', 'user', 'pass', 'url'].forEach(function (k) { p[k] = p[k] || ''; });
    header(isNew ? tr('Adicionar lista') : tr('Editar lista'));
    var form = h('div', 'form'); form.setAttribute('data-zone', 'form');

    var typeRow = h('div', 'frow'); typeRow.innerHTML = '<label>' + tr('Tipo') + '</label>';
    var tg = h('div', 'toggle'), bX = h('div', 'btn focusable', 'Xtream Codes'), bM = h('div', 'btn focusable', tr('Lista M3U'));
    tg.appendChild(bX); tg.appendChild(bM); typeRow.appendChild(tg); form.appendChild(typeRow);

    function field(label, key, ph) {
      var r = h('div', 'frow'); r.innerHTML = '<label>' + label + '</label>';
      var inp = document.createElement('input');
      inp.type = 'text'; inp.className = 'field focusable'; inp.value = p[key]; inp.placeholder = ph || '';
      inp.setAttribute('autocomplete', 'off'); inp.setAttribute('autocapitalize', 'off'); inp.setAttribute('spellcheck', 'false');
      inp.addEventListener('input', function () { p[key] = inp.value; });
      r.appendChild(inp); form.appendChild(r); return r;
    }
    var rName = field(tr('Nome'), 'name', tr('Ex.: Minha lista'));
    var rSrv = field(tr('Servidor'), 'server', 'http://servidor.com:8080');
    var rUser = field(tr('Usuário'), 'user', '');
    var rPass = field(tr('Senha'), 'pass', '');
    var rUrl = field(tr('URL da lista'), 'url', 'http://servidor.com/get.php?username=...&type=m3u_plus');
    function setType(t) {
      p.type = t;
      bX.classList.toggle('active', t === 'xtream'); bM.classList.toggle('active', t === 'm3u');
      [rSrv, rUser, rPass].forEach(function (r) { r.classList.toggle('hidden', t !== 'xtream'); });
      rUrl.classList.toggle('hidden', t !== 'm3u');
    }
    bX._onEnter = function () { setType('xtream'); };
    bM._onEnter = function () { setType('m3u'); };
    setType(p.type === 'm3u' ? 'm3u' : 'xtream');
    form.appendChild(h('div', 'form-note', tr('Selecione um campo e aperte OK para digitar. Dica: dá para deixar a lista já preenchida no arquivo js/config.js.')));

    function validate() {
      if (p.type === 'xtream') {
        if (!p.server.trim() || !p.user.trim() || !p.pass.trim()) { toast(tr('Preencha servidor, usuário e senha')); return false; }
      } else if (!p.url.trim()) { toast(tr('Informe a URL da lista')); return false; }
      if (!p.name.trim()) p.name = p.type === 'm3u' ? tr('Lista M3U') : shortUrl(p.server);
      return true;
    }
    function save() {
      if (!validate()) return null;
      var list = Store.profiles();
      if (isNew) { p.id = 'p' + Date.now(); list.push(p); } else list[params.index] = p;
      Store.saveProfiles(list);
      return p;
    }
    var btns = h('div', 'frow frow-btns'); btns.setAttribute('data-zone', 'row');
    var bGo = h('div', 'btn btn-primary focusable', tr('Salvar e entrar'));
    bGo._onEnter = function () { var r = save(); if (r) { resetTo('profiles'); openProfile(r); } };
    var bSave = h('div', 'btn focusable', tr('Salvar'));
    bSave._onEnter = function () { if (save()) back(); };
    btns.appendChild(bGo); btns.appendChild(bSave);
    if (!isNew) {
      var bDel = h('div', 'btn btn-danger focusable', tr('Excluir'));
      bDel._onEnter = function () {
        Dialog.open(tr('Excluir esta lista?'), p.name, [
          { label: tr('Excluir'), action: function () { var list = Store.profiles(); list.splice(params.index, 1); Store.saveProfiles(list); if (Store.get('startList', '') === p.id) Store.set('startList', ''); back(); } },
          { label: tr('Cancelar') }
        ]);
      };
      btns.appendChild(bDel);
    }
    var bCancel = h('div', 'btn focusable', tr('Cancelar')); bCancel._onEnter = back;
    btns.appendChild(bCancel);
    form.appendChild(btns);
    screenEl.appendChild(form);
    hints([['ok', 'OK', tr('Digitar / confirmar')], ['back', '↩', tr('Voltar')]]);
    Nav.focus(isNew ? bX : rName.querySelector('input'));
  };

  /* =========================================================
   * TELA: Início
   * ========================================================= */
  Screens.home = function (params) {
    var acc = S.account || {};
    header(S.profile.name || tr('Início'), acc.exp ? tr('Vence em {0}', fmtDate(acc.exp)) : '');
    var big = h('div', 'home-big'); big.setAttribute('data-zone', 'row');
    var focusEl = null;
    [['live', ICON.tv], ['vod', ICON.film], ['series', ICON.series]].forEach(function (x) {
      var d = S.cache[x[0]], cnt = d ? tr(x[0] === 'live' ? '{0} canais' : x[0] === 'vod' ? '{0} filmes' : '{0} séries', d.items.length) : '';
      var t = h('div', 'tile tile-' + x[0] + ' focusable', '<div class="tile-icon">' + x[1] + '</div><div class="tile-label">' + LABEL[x[0]] + '</div><div class="tile-count">' + cnt + '</div>');
      t._onEnter = function () { params.focus = x[0]; openSection(x[0]); };
      if (params.focus === x[0]) focusEl = t;
      big.appendChild(t);
    });
    var small = h('div', 'home-small'); small.setAttribute('data-zone', 'row');
    [
      ['reload', ICON.refresh, tr('Atualizar listas'), function () { S.cache = {}; if (S.provider.reset) S.provider.reset(); render(); toast(tr('As listas serão baixadas de novo ao abrir')); }],
      ['settings', ICON.gear, tr('Configurações'), function () { go('settings'); }],
      ['about', ICON.heart, tr('Sobre / Doações'), function () { go('about'); }]
    ].forEach(function (x) {
      var b = h('div', 'sbtn focusable', x[1] + x[2]);
      b._onEnter = function () { params.focus = x[0]; x[3](); };
      if (params.focus === x[0]) focusEl = b;
      small.appendChild(b);
    });
    screenEl.appendChild(big); screenEl.appendChild(small);
    hints([['ok', 'OK', tr('Abrir')], ['back', '↩', tr('Sair')]]);
    Nav.focus(focusEl || big.firstChild);
  };

  /* ---------- agrupamento de resoluções (Combate FHD₁, HD₂, SD₁ → Combate) ---------- */
  var SUBS = { '₀': '0', '₁': '1', '₂': '2', '₃': '3', '₄': '4', '₅': '5', '₆': '6', '₇': '7', '₈': '8', '₉': '9', '¹': '1', '²': '2', '³': '3' };
  /* sufixos de resolução (editáveis em Configurações → Resoluções → Sufixos) */
  var DEFAULT_RES = ['UHD', '4K', 'FHD', 'FULL HD', 'HD', 'SD', 'HEVC', 'H265'];
  function resWords() { var w = Store.settings().resWords; return Array.isArray(w) ? w : DEFAULT_RES.slice(); }
  var reCache = { key: null, re: null };
  function variantRe() {
    var w = resWords(), key = w.join('|');
    if (key === reCache.key) return reCache.re;
    var alts = w.map(function (x) { return String(x).trim(); }).filter(Boolean)
      .sort(function (a, b) { return b.length - a.length; })
      .map(function (x) { return x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\s+/g, '\\s*'); });
    reCache.key = key;
    reCache.re = alts.length ? new RegExp('^(.*?)[\\s\\-_|:\\[(]+(' + alts.join('|') + ')[\\])]?\\s*(\\d{0,2})\\s*$', 'i') : null;
    return reCache.re;
  }
  function parseVariant(name) {
    var re = variantRe(); if (!re) return null;
    var n = String(name || '').replace(/[₀-₉¹²³]/g, function (c) { return SUBS[c]; }).trim();
    var m = n.match(re);
    if (!m || !m[1].trim()) return null;
    return { base: m[1].trim(), word: m[2].toUpperCase().replace(/\s/g, ''), label: m[2].toUpperCase().replace(/\s/g, '') + (m[3] || '') };
  }
  function groupChannels(list) {
    var map = {}, out = [];
    list.forEach(function (ch) {
      var p = parseVariant(ch.name);
      if (!p) { out.push(ch); return; }
      var key = norm(p.base), g = map[key];
      if (!g) {
        g = { id: 'g_' + ch.id, group: true, num: ch.num, name: p.base, logo: ch.logo, cat: ch.cat, epg: ch.epg, variants: [] };
        map[key] = g; out.push(g);
      }
      g.variants.push({ ch: ch, label: p.label, word: p.word });
      if (!g.logo && ch.logo) g.logo = ch.logo;
    });
    return out.map(function (x) { return x.group && x.variants.length === 1 ? x.variants[0].ch : x; });
  }
  /* resolução padrão ao abrir um canal agrupado (Configurações → Resoluções → Sufixos) */
  function resDefault() {
    var d = Store.settings().resDefault, w = resWords();
    if (!d) return '';
    for (var i = 0; i < w.length; i++) if (norm(w[i]) === norm(d)) return String(d).toUpperCase().replace(/\s/g, '');
    return '';
  }
  function defaultVi(item) {
    if (!item || !item.group) return 0;
    var d = resDefault(); if (!d) return 0;
    for (var i = 0; i < item.variants.length; i++) if (item.variants[i].word === d) return i;
    return 0;
  }
  function resolveCh(item, vi) { return item && item.group ? item.variants[Math.min(vi || 0, item.variants.length - 1)].ch : item; }
  function itemHasNum(item, n) {
    if (item.num === n) return true;
    if (item.group) for (var i = 0; i < item.variants.length; i++) if (item.variants[i].ch.num === n) return true;
    return false;
  }
  function variantIndexOf(item, chId) {
    if (!item) return -1;
    if (!item.group) return item.id === chId ? 0 : -1;
    for (var i = 0; i < item.variants.length; i++) if (item.variants[i].ch.id === chId) return i;
    return -1;
  }
  function variantIds(item) { return item.group ? item.variants.map(function (v) { return v.ch.id; }) : [item.id]; }

  /* =========================================================
   * TELA: TV ao vivo (categorias | canais | prévia + EPG)
   * ========================================================= */
  Screens.live = function (params) {
    var d = S.cache.live, pid = S.profile.id;
    var PREV = { x: 1080, y: 110, w: 800, h: 450 };
    var grouping = Store.settings().groupVariants !== false;
    document.documentElement.classList.add('video-mode');
    screenEl.appendChild(h('div', 'live-hole'));
    header(tr('TV ao Vivo'));

    /* favoritos: um canal favoritado traz junto as outras resoluções dele */
    function favList() {
      var ids = Store.favs(pid, 'live'), set = {}, bases = {};
      ids.forEach(function (id) { set[id] = 1; var ch = d.byId[id]; if (ch && grouping) { var p = parseVariant(ch.name); if (p) bases[norm(p.base)] = 1; } });
      var list = d.items.filter(function (ch) {
        if (set[ch.id]) return true;
        if (!grouping) return false;
        var p = parseVariant(ch.name); return !!(p && bases[norm(p.base)]);
      });
      return vis(list);
    }
    function isFavItem(item) { var ids = variantIds(item); for (var i = 0; i < ids.length; i++) if (Store.isFav(pid, 'live', ids[i])) return true; return false; }
    function toggleFavItem(item) {
      var ids = variantIds(item), favs = Store.favs(pid, 'live'), on = isFavItem(item);
      if (on) favs = favs.filter(function (id) { return ids.indexOf(id) < 0; }); else favs.unshift(ids[0]);
      Store.set('fav_' + pid + '_live', favs);
      return !on;
    }
    function shape(list) { return grouping ? groupChannels(list) : list; }
    function catLabel(id) { return id === '__all' ? tr('Todos os canais') : id === '__fav' ? tr('Favoritos') : (d.catName[id] || ''); }
    if (!params.cat) params.cat = '__all';

    var cats = [{ id: '__all', name: tr('Todos os canais') }, { id: '__fav', name: tr('Favoritos') }].concat(d.cats);
    var catUI = catColumn(cats, params, function (c) {
      return c.id === '__all' ? shape(vis(d.items)).length : c.id === '__fav' ? shape(favList()).length : shape(vis(d.byCat[c.id] || [])).length;
    }, selectCat, function () { return chList.querySelector('.playing') || chList.querySelector('.focusable'); }, 'live');

    var chCol = h('div', 'col col-ch panel');
    var search = makeSearch(tr('Buscar canal...'), params.q, function (q) { if (q === (params.q || '')) return; params.q = q; params.idx = 0; showChannels(); });
    var chTitle = h('div', 'col-title');
    var chList = h('div', 'list scroll'); chList.setAttribute('data-zone', 'list');
    chCol.appendChild(search.row); chCol.appendChild(chTitle); chCol.appendChild(chList);

    var prev = h('div', 'preview', '<div class="preview-msg">' + tr('Selecione um canal') + '</div><div class="spinner small hidden"></div>');
    var info = h('div', 'info panel');
    var digitEl = h('div', 'digit-box hidden');
    screenEl.appendChild(catUI.col); screenEl.appendChild(chCol); screenEl.appendChild(prev); screenEl.appendChild(info); screenEl.appendChild(digitEl);
    hints([['ok', 'OK', tr('Assistir · 2x tela cheia')], ['yellow', '', tr('Favorito')], ['red', '', tr('Editar categorias')], ['num', '►', tr('Resolução')], ['back', '↩', tr('Voltar')]]);

    var curList = [], lister = null, playingId = null, playingVi = 0, epgReq = 0;

    function selectCat(id) {
      if (id === params.cat && !params.q) return;
      params.cat = id; params.idx = 0;
      if (params.q) { params.q = ''; search.input.value = ''; }
      catUI.mark(); showChannels();
    }
    function listFor() {
      var l;
      if (params.q) { var q = norm(params.q); l = vis(d.items).filter(function (c) { return norm(c.name).indexOf(q) >= 0; }); }
      else if (params.cat === '__all') l = vis(d.items);
      else if (params.cat === '__fav') l = favList();
      else l = vis(d.byCat[params.cat] || []);
      return shape(l);
    }
    function channelItem(ch, i) {
      var el = h('div', 'ch focusable', '<span class="ch-num">' + (ch.num || '') + '</span>');
      el.appendChild(logoBox(ch.logo, ch.name));
      el.appendChild(h('span', 'ch-name', esc(ch.name)));
      if (ch.group) el.appendChild(h('span', 'ch-vars', tr('{0} opções', ch.variants.length)));
      if (isFavItem(ch)) el.classList.add('fav');
      if (ch.id === playingId) el.classList.add('playing');
      el._ch = ch;
      el._onFocus = function () { params.idx = i; };
      el._onEnter = function () { playIdx(i); };
      return el;
    }
    function showChannels() {
      curList = listFor();
      chTitle.textContent = (params.q ? tr('Busca: "{0}"', params.q) : catLabel(params.cat)) + ' · ' + curList.length;
      lister = lazyList(chList, curList, channelItem, 120);
      if (!curList.length) chList.innerHTML = '<div class="empty">' + (params.cat === '__fav' && !params.q ? tr('Nenhum favorito ainda.<br>Aperte o botão amarelo (ou F no PC) num canal para favoritar.') : tr('Nenhum canal encontrado')) + '</div>';
    }
    function markPlaying() {
      for (var k = 0; k < chList.children.length; k++) {
        var c = chList.children[k];
        if (c._ch) c.classList.toggle('playing', c._ch.id === playingId);
      }
    }
    function indexOfId(id) { for (var i = 0; i < curList.length; i++) if (curList[i].id === id) return i; return -1; }
    function indexOfChannel(chId) { for (var i = 0; i < curList.length; i++) if (variantIndexOf(curList[i], chId) >= 0) return i; return -1; }
    function indexByNum(n) { for (var i = 0; i < curList.length; i++) if (itemHasNum(curList[i], n)) return i; return -1; }

    function playIdx(i, forcePreview, vi) {
      var item = curList[i]; if (!item) return;
      if (item.id === playingId && !forcePreview && vi === undefined) { openFull(i); return; }
      playingId = item.id;
      playingVi = vi === undefined ? defaultVi(item) : vi;
      var ch = resolveCh(item, playingVi);
      Store.set('lastLive_' + pid, ch.id);
      markPlaying();
      prev.querySelector('.preview-msg').textContent = '';
      Player.setRect(PREV);
      Player.play(S.provider.liveUrl(ch), { live: true });
      renderInfo(item);
    }
    function renderInfo(item) {
      var ch = resolveCh(item, playingVi);
      info.innerHTML = '';
      var top = h('div', 'info-top');
      top.appendChild(logoBox(ch.logo, item.name, 'info-logo'));
      top.appendChild(h('div', 'info-title', '<div class="info-name">' + esc(ch.name) + '</div><div class="info-cat">' + (ch.num ? tr('Canal {0}', ch.num) + ' · ' : '') + esc(d.catName[ch.cat] || '') + '</div>'));
      info.appendChild(top);
      if (item.group) {
        var row = h('div', 'res-row'); row.setAttribute('data-zone', 'row');
        item.variants.forEach(function (v, vi) {
          var b = h('div', 'res-chip focusable' + (vi === playingVi ? ' active' : ''), esc(v.label));
          b._onEnter = function () {
            var i = indexOfId(item.id);
            /* resolução que já está tocando: OK abre em tela cheia */
            if (item.id === playingId && vi === playingVi) { openFull(i, true); return; }
            playIdx(i, true, vi);
            var nb = info.querySelectorAll('.res-chip')[vi]; if (nb) Nav.focus(nb);
          };
          row.appendChild(b);
        });
        info.appendChild(row);
      }
      var epg = h('div', 'epg', '<div class="epg-loading">' + tr('Carregando programação...') + '</div>');
      info.appendChild(epg);
      var my = ++epgReq;
      S.provider.shortEpg(ch).then(function (l) { if (my === epgReq) epg.innerHTML = epgHtml(epgShifted(l), !!item.group); }, function () { if (my === epgReq) epg.innerHTML = '<div class="epg-none">' + tr('Programação indisponível') + '</div>'; });
    }
    function openFull(i, fromChip) {
      PlayerUI.openLive(curList, i, playingVi, function (ni, vi) {
        playingId = curList[ni].id; playingVi = vi;
        Store.set('lastLive_' + pid, resolveCh(curList[ni], vi).id);
      }, function (ni, vi) {
        playingVi = vi;
        Player.setRect(PREV);
        renderInfo(curList[ni]);
        var el = lister.ensure(ni);
        markPlaying();
        var chip = fromChip && ni === i ? info.querySelectorAll('.res-chip')[vi] : null;
        if (chip) { if (el) Nav.focus(el, true); Nav.focus(chip); }
        else if (el) Nav.focus(el);
      });
    }
    function updateFavCount() { catUI.setCount('__fav', shape(favList()).length); }

    S.playerEvent = function (ev, data) {
      if (PlayerUI.active()) return;
      var sp = prev.querySelector('.spinner'), msg = prev.querySelector('.preview-msg');
      if (ev === 'buffering') sp.classList.toggle('hidden', !data);
      else if (ev === 'playing') { sp.classList.add('hidden'); msg.textContent = ''; }
      else if (ev === 'error') { sp.classList.add('hidden'); msg.textContent = tr('Canal indisponível · tente outra resolução'); }
      else if (ev === 'reconnecting') { sp.classList.remove('hidden'); msg.textContent = tr('Reconectando… ({0}/{1})', data.n, data.max); }
    };

    var digits = '';
    function jump() {
      var n = parseInt(digits, 10); digits = ''; digitEl.classList.add('hidden');
      var idx = indexByNum(n);
      if (idx < 0 && (params.cat !== '__all' || params.q)) {
        params.q = ''; search.input.value = ''; params.cat = '__all'; catUI.mark(); showChannels(); idx = indexByNum(n);
      }
      if (idx < 0) { toast(tr('Canal {0} não encontrado', n)); return; }
      var el = lister.ensure(idx); if (el) Nav.focus(el);
      var it = curList[idx], vi = 0;
      if (it.group) for (var j = 0; j < it.variants.length; j++) if (it.variants[j].ch.num === n) { vi = j; break; }
      playIdx(idx, true, vi);
    }
    S.keyHandler = function (k) {
      if (catUI.key(k)) return true;
      var cur = Nav.current();
      if (k === 'yellow') {
        if (cur && cur._ch) {
          var on = toggleFavItem(cur._ch);
          cur.classList.toggle('fav', on);
          toast(on ? tr('Adicionado aos favoritos') : tr('Removido dos favoritos'));
          updateFavCount();
        }
        return true;
      }
      if (k === 'chup' || k === 'chdown') {
        if (!curList.length) return true;
        var idx = indexOfId(playingId);
        var ni = idx < 0 ? 0 : (idx + (k === 'chup' ? 1 : -1) + curList.length) % curList.length;
        var el = lister.ensure(ni); if (el) Nav.focus(el);
        playIdx(ni, true);
        return true;
      }
      if (/^\d$/.test(k)) {
        digits = (digits + k).slice(-4);
        digitEl.textContent = digits; digitEl.classList.remove('hidden');
        later('digits', jump, 1500);
        return true;
      }
      return false;
    };

    showChannels();
    var start = -1, startVi = 0;
    if (params.idx !== undefined && curList[params.idx]) start = params.idx;
    else {
      var last = Store.get('lastLive_' + pid);
      if (last) { start = indexOfChannel(last); if (start >= 0) startVi = resDefault() ? undefined : Math.max(0, variantIndexOf(curList[start], last)); }
    }
    if (catUI.activeEl()) Nav.scrollTo(catUI.activeEl());
    if (start >= 0) { var el0 = lister.ensure(start); Nav.focus(el0); playIdx(start, true, startVi); }
    else Nav.focus(chList.querySelector('.focusable') || catUI.activeEl());
  };

  /* ---------- agrupamento dublado / legendado (Filme e Filme [LEG] → Filme) ---------- */
  var LANG_RE = /^(.*?)[\s\-_|]*[\[(]\s*(LEG|LEGENDADO|DUB|DUBLADO)\s*[\])]\s*$/i;
  var LANG_RE2 = /^(.*?)\s+-\s+(LEG|LEGENDADO|DUB|DUBLADO)\s*$/i;
  function langInfo(it) {
    if (it._lk) return it._lk;
    var n = String(it.name || '').trim(), m = n.match(LANG_RE) || n.match(LANG_RE2);
    var base = m && m[1].trim() ? m[1].trim() : n, leg = !!(m && /^LEG/i.test(m[2]));
    it._lk = { key: norm(base), base: base, leg: leg };
    return it._lk;
  }
  function groupLang(list) {
    var map = {}, out = [];
    list.forEach(function (it) {
      var L = langInfo(it), g = map[L.key];
      if (!g) {
        g = { id: 'g_' + it.id, group: true, name: L.base, poster: it.poster, cat: it.cat, rating: it.rating || 0, added: it.added || 0, variants: [] };
        map[L.key] = g; out.push(g);
      }
      g.variants.push({ item: it, leg: L.leg });
      if (!L.leg && it.poster) g.poster = it.poster;
      if ((it.rating || 0) > g.rating) g.rating = it.rating;
    });
    var res = [];
    out.forEach(function (g) {
      var hasLeg = g.variants.some(function (v) { return v.leg; });
      /* só agrupa quando existe versão legendada; títulos repetidos só dublados ficam separados */
      if (!hasLeg) { g.variants.forEach(function (v) { res.push(v.item); }); return; }
      g.variants.sort(function (a, b) { return (a.leg ? 1 : 0) - (b.leg ? 1 : 0); });
      var cnt = { dub: 0, leg: 0 };
      g.variants.forEach(function (v) {
        var k = v.leg ? 'leg' : 'dub'; cnt[k]++;
        v.label = (v.leg ? tr('Legendado') : tr('Dublado')) + (cnt[k] > 1 ? ' ' + cnt[k] : '');
      });
      g.hasDub = cnt.dub > 0;
      res.push(g);
    });
    return res;
  }
  function itemIds(it) { return it.group ? it.variants.map(function (v) { return v.item.id; }) : [it.id]; }
  /* linha "Versão: Dublado | Legendado" nas telas de detalhes */
  function versionRow(params) {
    var g = params.group; if (!g) return null;
    var row = h('div', 'detail-versions'); row.setAttribute('data-zone', 'row');
    row.appendChild(h('span', 'ver-label', tr('Versão')));
    if (g.variants.length === 1) { row.appendChild(h('div', 'ver-chip active', esc(g.variants[0].label))); return row; }
    g.variants.forEach(function (v, vi) {
      var b = h('div', 'ver-chip focusable' + (vi === (params.vi || 0) ? ' active' : ''), esc(v.label));
      b._ver = true;
      b._onEnter = function () {
        if (vi === (params.vi || 0)) return;
        params.vi = vi; params.item = v.item; params.info = null; params.focusVer = true;
        render();
      };
      row.appendChild(b);
    });
    return row;
  }

  /* =========================================================
   * TELA: Filmes / Séries (categorias | grade de capas)
   * ========================================================= */
  Screens.grid = function (params) {
    var kind = params.kind, d = S.cache[kind], pid = S.profile.id;
    var grouping = Store.settings().groupLang !== false;
    function shape(l) { return grouping ? groupLang(l) : l; }
    header(LABEL[kind]);
    var prog = Store.progress(pid);
    function favList() { return vis(Store.favs(pid, kind).map(function (id) { return d.byId[id]; }).filter(Boolean)); }
    function contList() {
      var pre = kind === 'vod' ? 'vod:' : 'series:';
      var keys = Object.keys(prog).filter(function (k) { return k.indexOf(pre) === 0 && !prog[k].done; });
      keys.sort(function (a, b) { return (prog[b].t || 0) - (prog[a].t || 0); });
      return vis(keys.map(function (k) { return d.byId[k.substring(pre.length)]; }).filter(Boolean));
    }
    var specials = [{ id: '__all', name: tr('Todos') }];
    if (d.recent.length) specials.push({ id: '__new', name: tr('Adicionados recentemente') });
    specials.push({ id: '__cont', name: tr('Continuar assistindo') }, { id: '__fav', name: tr('Favoritos') });
    var cats = specials.concat(d.cats);
    if (!params.cat) params.cat = '__all';
    function catLabel(id) { for (var i = 0; i < cats.length; i++) if (cats[i].id === id) return cats[i].name; return ''; }

    var catUI = catColumn(cats, params, function (c) {
      if (c.id === '__all') return shape(vis(d.items)).length;
      if (c.id === '__fav') return shape(favList()).length;
      if (c.id === '__cont') return contList().length;
      if (c.id === '__new') return '';
      return shape(vis(d.byCat[c.id] || [])).length;
    }, selectCat, function () { return grid.querySelector('.focusable'); }, kind);

    var area = h('div', 'grid-area');
    var search = makeSearch(kind === 'vod' ? tr('Buscar filme...') : tr('Buscar série...'), params.q, function (q) { if (q === (params.q || '')) return; params.q = q; params.idx = 0; showItems(); });
    var gTitle = h('div', 'col-title');
    var grid = h('div', 'grid scroll'); grid.setAttribute('data-zone', 'grid');
    area.appendChild(search.row); area.appendChild(gTitle); area.appendChild(grid);
    screenEl.appendChild(catUI.col); screenEl.appendChild(area);
    hints([['ok', 'OK', tr('Abrir')], ['yellow', '', tr('Favorito')], ['red', '', tr('Editar categorias')], ['back', '↩', tr('Voltar')]]);

    var curList = [], lister = null;
    function selectCat(id) {
      if (id === params.cat && !params.q) return;
      params.cat = id; params.idx = 0;
      if (params.q) { params.q = ''; search.input.value = ''; }
      catUI.mark(); showItems();
    }
    function listFor() {
      if (params.q) { var q = norm(params.q); return shape(vis(d.items).filter(function (x) { return norm(x.name).indexOf(q) >= 0; })); }
      switch (params.cat) {
        case '__all': return shape(vis(d.items));
        case '__new': return shape(vis(d.recent));
        case '__fav': return shape(favList());
        case '__cont': return contList();
        default: return shape(vis(d.byCat[params.cat] || []));
      }
    }
    function card(it, i) {
      var c = h('div', 'card focusable');
      var p = imgBox('poster', it.poster, it.name);
      if (it.rating) p.appendChild(h('span', 'badge-rating', '★ ' + fmtRating(it.rating)));
      if (isFavItem(it)) p.appendChild(h('span', 'badge-fav', '♥'));
      if (it.group) p.appendChild(h('span', 'badge-lang', it.hasDub ? 'DUB · LEG' : 'LEG'));
      var pr = null;
      if (kind === 'vod') itemIds(it).forEach(function (id) { var x = prog['vod:' + id]; if (x && (!pr || (x.t || 0) > (pr.t || 0))) pr = x; });
      if (pr && pr.dur && !pr.done) p.appendChild(h('div', 'card-progress', '<i style="width:' + Math.min(100, pr.pos / pr.dur * 100) + '%"></i>'));
      c.appendChild(p);
      c.appendChild(h('div', 'card-title', esc(it.name)));
      c._item = it;
      c._onFocus = function () { params.idx = i; };
      c._onEnter = function () {
        params.idx = i;
        var target = kind === 'vod' ? 'movie' : 'series';
        if (it.group) go(target, { item: it.variants[0].item, group: it, vi: 0 });
        else go(target, { item: it });
      };
      return c;
    }
    function showItems() {
      curList = listFor();
      gTitle.textContent = (params.q ? tr('Busca: "{0}"', params.q) : catLabel(params.cat)) + ' · ' + curList.length;
      lister = lazyList(grid, curList, card, 56);
      if (!curList.length) {
        var msg = params.cat === '__fav' && !params.q ? tr('Nenhum favorito ainda.<br>Aperte o botão amarelo (ou F no PC) numa capa para favoritar.')
          : params.cat === '__cont' && !params.q ? tr('Nada em andamento por aqui.') : tr('Nada encontrado');
        grid.innerHTML = '<div class="empty">' + msg + '</div>';
      }
    }
    S.keyHandler = function (k) {
      if (catUI.key(k)) return true;
      if (k !== 'yellow') return false;
      var c = Nav.current();
      if (c && c._item) {
        var on = toggleFavItem(c._item), p = c.querySelector('.poster'), b = p.querySelector('.badge-fav');
        if (on && !b) p.appendChild(h('span', 'badge-fav', '♥'));
        else if (!on && b) p.removeChild(b);
        toast(on ? tr('Adicionado aos favoritos') : tr('Removido dos favoritos'));
        catUI.setCount('__fav', shape(favList()).length);
      }
      return true;
    };
    function isFavItem(it) { var ids = itemIds(it); for (var i = 0; i < ids.length; i++) if (Store.isFav(pid, kind, ids[i])) return true; return false; }
    function toggleFavItem(it) {
      var ids = itemIds(it), favs = Store.favs(pid, kind), on = isFavItem(it);
      if (on) favs = favs.filter(function (id) { return ids.indexOf(id) < 0; }); else favs.unshift(ids[0]);
      Store.set('fav_' + pid + '_' + kind, favs);
      return !on;
    }

    showItems();
    var target = null;
    if (params.idx !== undefined && curList.length) target = lister.ensure(Math.min(params.idx, curList.length - 1));
    if (catUI.activeEl()) Nav.scrollTo(catUI.activeEl());
    Nav.focus(target || grid.querySelector('.focusable') || catUI.activeEl());
  };

  /* =========================================================
   * TELA: Detalhes do filme
   * ========================================================= */
  Screens.movie = function (params) {
    var it = params.item, pid = S.profile.id;
    if (!params.info) { header(LABEL.vod); loadInfo(params, 'vodInfo'); return; }
    var info = params.info, title = info.title || it.name;
    if (params.group) title = langInfo({ name: title }).base;
    var ver = params.group ? params.group.variants[params.vi || 0] : null;
    backdrop(info.backdrop || info.poster || it.poster);
    header(LABEL.vod);
    hints([['ok', 'OK', tr('Selecionar')], ['back', '↩', tr('Voltar')]]);
    screenEl.appendChild(imgBox('detail-poster', info.poster || it.poster, title));
    var col = h('div', 'detail');
    col.appendChild(h('div', 'detail-title', esc(title)));
    var meta = [info.year, info.duration, info.genre].filter(Boolean).map(esc).join('<span class="dot">•</span>');
    col.appendChild(h('div', 'detail-meta', (info.rating ? '<span class="detail-rating">★ ' + fmtRating(info.rating) + '</span>' : '') + meta));
    if (info.plot) col.appendChild(h('div', 'detail-plot', esc(info.plot)));
    var credits = '';
    if (info.director) credits += '<div><b>' + tr('Direção:') + '</b> ' + esc(info.director) + '</div>';
    if (info.cast) credits += '<div><b>' + tr('Elenco:') + '</b> ' + esc(info.cast) + '</div>';
    if (credits) col.appendChild(h('div', 'detail-credits', credits));

    var vrow = versionRow(params); if (vrow) col.appendChild(vrow);
    var row = h('div', 'detail-buttons'); row.setAttribute('data-zone', 'row');
    var key = 'vod:' + it.id, pr = Store.getProgress(pid, key), url = S.provider.vodUrl(it, info);
    function start(at) { PlayerUI.openVod({ title: title + (ver && params.group.variants.length > 1 ? '  ·  ' + ver.label : (ver && ver.leg ? '  ·  ' + tr('Legendado') : '')), url: url, startAt: at, progressKey: key, onClose: function () { render(); } }); }
    if (pr && !pr.done && pr.pos > 30000) {
      var bc = h('div', 'btn btn-primary focusable', ICON.play + tr('Continuar de {0}', fmtTime(pr.pos))); bc._onEnter = function () { start(pr.pos); };
      var bs = h('div', 'btn focusable', tr('Do início')); bs._onEnter = function () { start(0); };
      row.appendChild(bc); row.appendChild(bs);
    } else {
      var bp = h('div', 'btn btn-primary focusable', ICON.play + tr('Assistir')); bp._onEnter = function () { start(0); };
      row.appendChild(bp);
    }
    var bf = h('div', 'btn focusable', favLabel(Store.isFav(pid, 'vod', it.id)));
    bf._onEnter = function () { var on = Store.toggleFav(pid, 'vod', it.id); bf.innerHTML = favLabel(on); toast(on ? tr('Adicionado aos favoritos') : tr('Removido dos favoritos')); };
    row.appendChild(bf);
    col.appendChild(row);
    screenEl.appendChild(col);
    var fv = params.focusVer && vrow ? vrow.querySelector('.ver-chip.active') : null;
    params.focusVer = false;
    Nav.focus(fv || row.firstChild);
  };

  /* =========================================================
   * TELA: Detalhes da série (temporadas e episódios)
   * ========================================================= */
  Screens.series = function (params) {
    var it = params.item, pid = S.profile.id;
    if (!params.info) { header(LABEL.series); loadInfo(params, 'seriesInfo'); return; }
    var info = params.info, seasons = info.seasons || [], title = info.title || it.name, prog = Store.progress(pid);
    if (params.group) title = langInfo({ name: title }).base;
    backdrop(info.backdrop || info.poster || it.poster);
    header(LABEL.series);
    hints([['ok', 'OK', tr('Selecionar')], ['back', '↩', tr('Voltar')]]);
    screenEl.appendChild(imgBox('detail-poster small', info.poster || it.poster, title));
    var col = h('div', 'detail series');
    col.appendChild(h('div', 'detail-title', esc(title)));
    var metaArr = [info.year, seasons.length ? tr(seasons.length > 1 ? '{0} temporadas' : '{0} temporada', seasons.length) : '', info.genre].filter(Boolean);
    col.appendChild(h('div', 'detail-meta', (info.rating ? '<span class="detail-rating">★ ' + fmtRating(info.rating) + '</span>' : '') + metaArr.map(esc).join('<span class="dot">•</span>')));
    if (info.plot) col.appendChild(h('div', 'detail-plot', esc(info.plot)));
    var vrow = versionRow(params); if (vrow) col.appendChild(vrow);
    var row = h('div', 'detail-buttons'); row.setAttribute('data-zone', 'row');
    col.appendChild(row);
    screenEl.appendChild(col);
    var tabs = h('div', 'seasons scroll-x'); tabs.setAttribute('data-zone', 'row');
    var eps = h('div', 'episodes scroll'); eps.setAttribute('data-zone', 'list');
    screenEl.appendChild(tabs); screenEl.appendChild(eps);

    function findEp(id) {
      for (var a = 0; a < seasons.length; a++) for (var b = 0; b < seasons[a].episodes.length; b++) if (seasons[a].episodes[b].id === id) return { si: a, ei: b };
      return null;
    }
    function nextOf(si, ei) {
      if (ei + 1 < seasons[si].episodes.length) return { si: si, ei: ei + 1 };
      if (si + 1 < seasons.length && seasons[si + 1].episodes.length) return { si: si + 1, ei: 0 };
      return null;
    }
    function makeOpts(si, ei, at) {
      var ss = seasons[si], ep = ss.episodes[ei];
      return {
        title: title + '  ·  ' + tr('T{0} E{1}', ss.num, ep.num) + (ep.title ? '  ·  ' + ep.title : ''),
        url: S.provider.episodeUrl(ep), startAt: at || 0, progressKey: 'ep:' + ep.id,
        onProgress: function () { Store.setProgress(pid, 'series:' + it.id, { epId: ep.id, t: Date.now(), done: false }); params.season = si; },
        next: function () { var n = nextOf(si, ei); return n ? makeOpts(n.si, n.ei, 0) : null; },
        onClose: function () { render(); }
      };
    }
    function playEp(si, ei) {
      var ep = seasons[si].episodes[ei], pr = prog['ep:' + ep.id];
      PlayerUI.openVod(makeOpts(si, ei, pr && !pr.done && pr.pos > 30000 ? pr.pos : 0));
    }

    var lastS = prog['series:' + it.id], lastPos = lastS ? findEp(lastS.epId) : null;
    if (params.season === undefined) params.season = lastPos ? lastPos.si : 0;

    if (seasons.length && seasons[0].episodes.length) {
      var lp = lastPos, b1;
      if (lp) {
        var lpr = prog['ep:' + seasons[lp.si].episodes[lp.ei].id];
        if (lpr && lpr.done) { var nx = nextOf(lp.si, lp.ei); if (nx) lp = nx; }
        b1 = h('div', 'btn btn-primary focusable', ICON.play + tr('Continuar T{0} E{1}', seasons[lp.si].num, seasons[lp.si].episodes[lp.ei].num));
        b1._onEnter = function () { playEp(lp.si, lp.ei); };
      } else {
        b1 = h('div', 'btn btn-primary focusable', ICON.play + tr('Assistir T{0} E{1}', seasons[0].num, seasons[0].episodes[0].num));
        b1._onEnter = function () { playEp(0, 0); };
      }
      row.appendChild(b1);
    }
    var bf = h('div', 'btn focusable', favLabel(Store.isFav(pid, 'series', it.id)));
    bf._onEnter = function () { var on = Store.toggleFav(pid, 'series', it.id); bf.innerHTML = favLabel(on); toast(on ? tr('Adicionado aos favoritos') : tr('Removido dos favoritos')); };
    row.appendChild(bf);

    seasons.forEach(function (ss, si) {
      var t = h('div', 'stab focusable', tr('Temporada {0}', ss.num));
      t._si = si;
      t._onFocus = function () { if (si !== params.season) later('season', function () { showSeason(si); }, 300); };
      t._onEnter = function () { cancel('season'); showSeason(si); var f = eps.querySelector('.focusable'); if (f) Nav.focus(f); };
      tabs.appendChild(t);
    });
    function epItem(ep, ei) {
      var si = params.season, pr = prog['ep:' + ep.id];
      var el = h('div', 'ep focusable');
      el.appendChild(imgBox('ep-thumb', ep.image || '', tr('Episódio {0}', ep.num)));
      el.appendChild(h('div', 'ep-body',
        '<div class="ep-title">' + ep.num + '. ' + esc(ep.title || (tr('Episódio {0}', ep.num))) + '</div>' +
        '<div class="ep-meta">' + esc(ep.duration || '') + (pr && pr.done ? '<span class="ep-done">✓ ' + tr('Assistido') + '</span>' : '') + '</div>' +
        (ep.plot ? '<div class="ep-plot">' + esc(ep.plot) + '</div>' : '') +
        (pr && !pr.done && pr.dur ? '<div class="ep-progress"><i style="width:' + Math.min(100, pr.pos / pr.dur * 100) + '%"></i></div>' : '')));
      el._onEnter = function () { playEp(si, ei); };
      return el;
    }
    function showSeason(si) {
      params.season = si;
      for (var i = 0; i < tabs.children.length; i++) {
        var on = tabs.children[i]._si === si;
        tabs.children[i].classList.toggle('active', on);
        if (on) tabs._last = tabs.children[i];
      }
      var list = seasons[si] ? seasons[si].episodes : [];
      lazyList(eps, list, epItem, 40);
      eps._last = null;
      if (!list.length) eps.innerHTML = '<div class="empty">' + tr('Nenhum episódio') + '</div>';
    }
    if (!seasons.length) eps.innerHTML = '<div class="empty">' + tr('Nenhum episódio disponível') + '</div>';
    else { showSeason(Math.min(params.season, seasons.length - 1)); if (tabs._last) Nav.scrollTo(tabs._last); }
    var fv = params.focusVer && vrow ? vrow.querySelector('.ver-chip.active') : null;
    params.focusVer = false;
    Nav.focus(fv || row.querySelector('.focusable') || tabs.firstChild);
  };

  /* =========================================================
   * TELA: Configurações
   * ========================================================= */
  Screens.settings = function () {
    header(tr('Configurações'), 'DefinitiveTV ' + APP_VERSION + ' · ' + tr('por {0}', 'Lucjedi'));
    var st = Store.settings(), acc = S.account || {}, p = S.profile, pid = p.id;
    var form = h('div', 'form'); form.setAttribute('data-zone', 'form');
    var rLang = h('div', 'frow'); rLang.innerHTML = '<label>' + tr('Idioma') + '</label>';
    var bLang = h('div', 'btn focusable', ICON.globe + esc(I18N.name(I18N.lang)));
    bLang._onEnter = function () { go('language'); };
    rLang.appendChild(bLang); form.appendChild(rLang);
    var rTh = h('div', 'frow'); rTh.innerHTML = '<label>' + tr('Tema') + '</label>';
    var tgTh = h('div', 'toggle'), bDark = h('div', 'btn focusable', tr('Escuro')), bLight = h('div', 'btn focusable', tr('Claro'));
    function setTh(v) { st.theme = v; Store.saveSettings(st); applyTheme(); bDark.classList.toggle('active', v !== 'light'); bLight.classList.toggle('active', v === 'light'); }
    bDark._onEnter = function () { setTh('dark'); }; bLight._onEnter = function () { setTh('light'); };
    setTh(st.theme === 'light' ? 'light' : 'dark');
    tgTh.appendChild(bDark); tgTh.appendChild(bLight); rTh.appendChild(tgTh); form.appendChild(rTh);
    var rTx = h('div', 'frow'); rTx.innerHTML = '<label>' + tr('Tamanho do texto') + '</label>';
    var tgTx = h('div', 'toggle'), txBtns = {};
    [['s', tr('Pequeno')], ['m', tr('Normal')], ['l', tr('Grande')], ['xl', tr('Muito grande')]].forEach(function (x) {
      var b = h('div', 'btn focusable', esc(x[1])); txBtns[x[0]] = b;
      b._onEnter = function () { setTx(x[0]); };
      tgTx.appendChild(b);
    });
    function setTx(v) { st.textSize = v; Store.saveSettings(st); applyText(); for (var k in txBtns) txBtns[k].classList.toggle('active', k === v); }
    setTx(st.textSize || 'm');
    rTx.appendChild(tgTx); form.appendChild(rTx);
    var rFn = h('div', 'frow'); rFn.innerHTML = '<label>' + tr('Fonte') + '</label>';
    var tgFn = h('div', 'toggle'), fnBtns = {};
    /* cada botão aparece na própria fonte */
    [['default', tr('Padrão'), ''], ['inter', 'Inter', '"DTV Inter"'], ['nunito', 'Nunito', '"DTV Nunito"'], ['atkinson', 'Atkinson', '"DTV Atkinson"']].forEach(function (x) {
      var b = h('div', 'btn focusable', esc(x[1])); fnBtns[x[0]] = b;
      if (x[2]) b.style.fontFamily = x[2] + ', sans-serif';
      b._onEnter = function () { setFn(x[0]); };
      tgFn.appendChild(b);
    });
    function setFn(v) { st.font = v; Store.saveSettings(st); applyText(); for (var k in fnBtns) fnBtns[k].classList.toggle('active', k === v); }
    setFn(st.font || 'default');
    rFn.appendChild(tgFn); form.appendChild(rFn);
    form.appendChild(h('div', 'form-note', tr('Vale para todo o app, menos a legenda, que tem tamanho próprio em Legendas e áudio. Nos idiomas com outro alfabeto (chinês, japonês, árabe…), a fonte do aparelho continua sendo usada.')));
    var r1 = h('div', 'frow'); r1.innerHTML = '<label>' + tr('TV ao vivo') + '</label>';
    var tg = h('div', 'toggle'), bT = h('div', 'btn focusable', 'MPEG-TS (.ts)'), bH = h('div', 'btn focusable', 'HLS (.m3u8)');
    function setF(f) { st.liveFormat = f; Store.saveSettings(st); bT.classList.toggle('active', f === 'ts'); bH.classList.toggle('active', f === 'm3u8'); }
    bT._onEnter = function () { setF('ts'); }; bH._onEnter = function () { setF('m3u8'); };
    setF(st.liveFormat);
    var fmtRow = null;
    if (S.provider && S.provider.clearChFormats) {
      fmtRow = h('div', 'frow'); fmtRow.innerHTML = '<label>' + tr('Formatos por canal') + '</label>';
      var nOwn = 0, fm = S.provider.chFormats(); for (var fk in fm) nOwn++;
      var bClr = h('div', 'btn focusable', tr('Voltar todos ao padrão') + (nOwn ? ' (' + nOwn + ')' : ''));
      bClr._onEnter = function () {
        Dialog.open(tr('Voltar todos os canais ao formato padrão?'), tr('Os canais com formato próprio voltam a usar o formato escolhido acima.'), [
          { label: tr('Voltar ao padrão'), action: function () { S.provider.clearChFormats(); bClr.textContent = tr('Voltar todos ao padrão'); toast(tr('Todos os canais voltaram ao padrão')); } },
          { label: tr('Cancelar') }]);
      };
      fmtRow.appendChild(bClr);
    }
    tg.appendChild(bT); tg.appendChild(bH); r1.appendChild(tg); form.appendChild(r1);
    var rg = h('div', 'frow'); rg.innerHTML = '<label>' + tr('Resoluções') + '</label>';
    var tg2 = h('div', 'toggle'), bG1 = h('div', 'btn focusable', tr('Agrupar')), bG0 = h('div', 'btn focusable', tr('Separadas'));
    function setG(v) { st.groupVariants = v; Store.saveSettings(st); bG1.classList.toggle('active', v); bG0.classList.toggle('active', !v); }
    bG1._onEnter = function () { setG(true); }; bG0._onEnter = function () { setG(false); };
    setG(st.groupVariants !== false);
    var bSuf = h('div', 'btn focusable', tr('Sufixos…'));
    bSuf._onEnter = function () { go('resSuffix'); };
    tg2.appendChild(bG1); tg2.appendChild(bG0); tg2.appendChild(bSuf); rg.appendChild(tg2);
    form.appendChild(h('div', 'form-note', tr('Vale só para Xtream. Se algum canal não abrir na TV, experimente o outro formato. No PC é sempre usado HLS.')));
    if (fmtRow) { form.appendChild(fmtRow); form.appendChild(h('div', 'form-note', tr('Para trocar só um canal: em tela cheia, use o botão TS/M3U8 na barra de baixo. Ele fica salvo para aquele canal e resolução.'))); }
    form.appendChild(rg);
    var rl = h('div', 'frow'); rl.innerHTML = '<label>' + tr('Dublado / Leg.') + '</label>';
    var tg3 = h('div', 'toggle'), bL1 = h('div', 'btn focusable', tr('Agrupar (Filme + Filme [LEG] → Filme)')), bL0 = h('div', 'btn focusable', tr('Separados'));
    function setL(v) { st.groupLang = v; Store.saveSettings(st); bL1.classList.toggle('active', v); bL0.classList.toggle('active', !v); }
    bL1._onEnter = function () { setL(true); }; bL0._onEnter = function () { setL(false); };
    setL(st.groupLang !== false);
    tg3.appendChild(bL1); tg3.appendChild(bL0); rl.appendChild(tg3);
    form.appendChild(rl);
    var rb = h('div', 'frow'); rb.innerHTML = '<label>' + tr('Buffer') + '</label>';
    var tg4 = h('div', 'toggle'), bufBtns = {};
    [['auto', tr('Padrão da TV')], ['small', tr('Pequeno')], ['medium', tr('Médio')], ['large', tr('Grande')], ['xlarge', tr('Muito grande')]].forEach(function (x) {
      var b = h('div', 'btn focusable', x[1]); bufBtns[x[0]] = b;
      b._onEnter = function () { setB(x[0]); toast(tr('Buffer: {0}', x[1]) + (Player.current() ? ' ' + tr('(vale a partir do próximo canal)') : '')); };
      tg4.appendChild(b);
    });
    function setB(v) { st.buffer = v; Store.saveSettings(st); for (var k in bufBtns) bufBtns[k].classList.toggle('active', k === v); }
    setB(st.buffer || 'auto');
    rb.appendChild(tg4); form.appendChild(rb);
    var rr2 = h('div', 'frow'); rr2.innerHTML = '<label>' + tr('Reconexão automática') + '</label>';
    var tg5 = h('div', 'toggle'), bR1 = h('div', 'btn focusable', tr('Ligada')), bR0 = h('div', 'btn focusable', tr('Desligada'));
    function setR(v) { st.autoReconnect = v; Store.saveSettings(st); bR1.classList.toggle('active', v); bR0.classList.toggle('active', !v); }
    bR1._onEnter = function () { setR(true); }; bR0._onEnter = function () { setR(false); };
    setR(st.autoReconnect !== false);
    tg5.appendChild(bR1); tg5.appendChild(bR0); rr2.appendChild(tg5);
    var bufNote = h('div', 'form-note', tr('Quanto maior, menos travadas quando a internet oscila, mas o canal demora um pouco mais para abrir e fica alguns segundos atrás do ao vivo. Pequeno 4 s · Médio 6 s · Grande 10 s · Muito grande 15 s para começar (a recarga usa o dobro ou mais).'));
    form.appendChild(bufNote); form.appendChild(rr2);
    form.appendChild(h('div', 'form-note', tr('Se o canal travar ou der erro, o app recarrega sozinho (até 3 tentativas). Filmes e séries voltam de onde pararam.')));
    /* tempo de OK segurado para favoritar (controles sem botões coloridos) */
    var rh = h('div', 'frow'); rh.innerHTML = '<label>' + tr('Segurar OK para favoritar') + '</label>';
    var tg6 = h('div', 'toggle'), holdBtns = {};
    [[1000, 1], [1500, 1.5], [2000, 2], [3000, 3], [0, 0]].forEach(function (x) {
      var lab = x[1] ? x[1].toLocaleString(I18N.lang) + ' s' : tr('Desligado');
      var b = h('div', 'btn focusable', lab); holdBtns[x[0]] = b;
      b._onEnter = function () { setH(x[0]); };
      tg6.appendChild(b);
    });
    function setH(v) { st.holdFav = v; Store.saveSettings(st); for (var k in holdBtns) holdBtns[k].classList.toggle('active', +k === v); }
    setH(st.holdFav === undefined ? 1500 : st.holdFav);
    rh.appendChild(tg6); form.appendChild(rh);
    /* app Android: o que fazer quando o teclado do aparelho aparece */
    var rk = null;
    if (Native && Native.player) {
      rk = h('div', 'frow'); rk.innerHTML = '<label>' + tr('Ao digitar') + '</label>';
      var tg7 = h('div', 'toggle'), bK1 = h('div', 'btn focusable', tr('Diminuir a tela')), bK0 = h('div', 'btn focusable', tr('Manter tela cheia'));
      var setK = function (v) { st.kbResize = v; Store.saveSettings(st); bK1.classList.toggle('active', v); bK0.classList.toggle('active', !v); applyKeyboard(); };
      bK1._onEnter = function () { setK(true); }; bK0._onEnter = function () { setK(false); };
      setK(st.kbResize !== false);
      tg7.appendChild(bK1); tg7.appendChild(bK0); rk.appendChild(tg7);
    }
    form.appendChild(h('div', 'form-note', tr('Para controles sem botões coloridos: segurar OK em um canal ou filme favorita, e dentro da edição das categorias oculta ou mostra. Segurar OK por 5 s numa categoria abre a edição.')));
    /* esconder a faixa verde de alguns filmes (no Android e no PC; a TV Samsung já corta certo) */
    if (!IS_TIZEN) {
      var rc = h('div', 'frow'); rc.innerHTML = '<label>' + tr('Cortar borda de baixo') + '</label>';
      var tg8 = h('div', 'toggle'), cropBtns = {};
      [0, 0.5, 0.7, 1, 1.5].forEach(function (v) {
        var b = h('div', 'btn focusable', v ? v.toLocaleString(I18N.lang) + '%' : tr('Desligado')); cropBtns[v] = b;
        b._onEnter = function () { setC(v); };
        tg8.appendChild(b);
      });
      var setC = function (v) { st.cropBottom = v; Store.saveSettings(st); for (var k in cropBtns) cropBtns[k].classList.toggle('active', +k === v); if (Player.applyCrop) Player.applyCrop(); };
      setC(+st.cropBottom || 0);
      rc.appendChild(tg8); form.appendChild(rc);
      form.appendChild(h('div', 'form-note', tr('Esconde a faixa verde que alguns filmes mostram embaixo do vídeo (defeito do próprio arquivo). A imagem não é ampliada: só uma tira fina embaixo fica escondida. 0,7% resolve a maioria dos casos.')));
    }
    if (rk) { form.appendChild(rk); form.appendChild(h('div', 'form-note', tr('Quando o teclado do aparelho aparece: diminuir a tela para caber acima dele, ou manter a tela cheia com o teclado por cima.'))); }
    var rs = h('div', 'frow'); rs.innerHTML = '<label>' + tr('Legendas e áudio') + '</label>';
    var bSub = h('div', 'btn focusable', ICON.subs + tr('Configurar'));
    bSub._onEnter = function () { go('subtitles'); };
    rs.appendChild(bSub); form.appendChild(rs);
    var ro = h('div', 'frow'); ro.innerHTML = '<label>' + tr('Ordem das categorias') + '</label>';
    var bOrd = h('div', 'btn focusable', tr('Restaurar ordem original'));
    bOrd._onEnter = function () {
      Dialog.open(tr('Restaurar a ordem original e mostrar as categorias ocultas?'), tr('Vale para TV ao vivo, filmes e séries desta lista.'), [{ label: tr('Restaurar'), action: function () { ['live', 'vod', 'series'].forEach(function (k) { Store.set(catOrderKey(k), null); Store.set(catHiddenKey(k), null); }); toast(tr('Ordem original restaurada')); } }, { label: tr('Cancelar') }]);
    };
    ro.appendChild(bOrd); form.appendChild(ro);
    /* fuso do guia: só listas com guia (Xtream; a demonstração também, para testar) */
    if (S.profile && (S.profile.type === 'xtream' || S.profile.type === 'demo')) {
      var rz = h('div', 'frow'); rz.innerHTML = '<label>' + tr('Fuso do guia (EPG)') + '</label>';
      var devTz = -new Date().getTimezoneOffset();
      var tzLabel = function (v) {
        if (v === '') return tr('Automático') + ' (' + tzName(devTz) + ')';
        var c = ''; TZ_LIST.forEach(function (z) { if (z[0] === v) c = z[1].split(',')[0]; });
        return tzName(v) + (c ? ' · ' + c : '');
      };
      var bTz = h('div', 'btn focusable', esc(tzLabel(epgTz())));
      bTz._onEnter = function () {
        var curTz = epgTz(), opts = [];
        var pick = function (v) { Store.set('epgtz_' + pid, v); bTz.innerHTML = esc(tzLabel(v)); toast(tr('Guia ajustado: {0}', tzLabel(v))); };
        opts.push({ label: tr('Automático'), sub: tr('Fuso do aparelho') + ' · ' + tzName(devTz), checked: curTz === '', action: function () { pick(''); } });
        TZ_LIST.forEach(function (z) {
          opts.push({ label: tzName(z[0]) + '  ·  ' + z[1], sub: z[0] === devTz ? tr('Este aparelho') : '', checked: curTz === z[0], action: function () { pick(z[0]); } });
        });
        Dialog.open(tr('Fuso do guia (EPG)'), tr('Escolha o fuso em que os horários do guia desta lista devem aparecer.'), opts, { compact: true });
      };
      rz.appendChild(bTz); form.appendChild(rz);
      form.appendChild(h('div', 'form-note', tr('Vale só para esta lista. Se o guia mostra o programa errado (adiantado ou atrasado), escolha outro fuso até o "Agora" bater com o que está passando.')));
    }
    var rbk = h('div', 'frow'); rbk.innerHTML = '<label>' + tr('Backup') + '</label>';
    var tgb = h('div', 'toggle'), bEx = h('div', 'btn focusable', ICON.usb + tr('Exportar')), bIm = h('div', 'btn focusable', tr('Importar'));
    bEx._onEnter = function () { go('backupExport'); }; bIm._onEnter = function () { go('backupImport'); };
    tgb.appendChild(bEx); tgb.appendChild(bIm); rbk.appendChild(tgb); form.appendChild(rbk);
    function infoRow(label, val) { if (!val) return; var r = h('div', 'frow'); r.innerHTML = '<label>' + label + '</label><div class="fval">' + esc(val) + '</div>'; form.appendChild(r); }
    infoRow(tr('Lista'), [p.name, p.type === 'm3u' ? 'M3U' : p.type === 'demo' ? tr('Demonstração') : 'Xtream', p.type === 'demo' ? '' : shortUrl(p.type === 'm3u' ? p.url : p.server)].filter(Boolean).join('  ·  '));
    infoRow(tr('Conta'), [acc.exp ? tr('vence em {0}', fmtDate(acc.exp)) : '', acc.maxConn ? tr('{0} de {1} conexões em uso', acc.activeConn || 0, acc.maxConn) : ''].filter(Boolean).join('  ·  '));
    var rp = h('div', 'frow'); rp.innerHTML = '<label>' + tr('Controle parental') + '</label>';
    var bPar = h('div', 'btn focusable', ICON.shield + (pinSet() ? tr('PIN ativo · configurar') : tr('Configurar PIN e filtros')));
    bPar._onEnter = function () { askPin(function () { go('parental'); }, tr('Digite o PIN para continuar')); };
    rp.appendChild(bPar); form.appendChild(rp);
    /* cada ação na sua linha, com nome à esquerda como as demais */
    var rSw = h('div', 'frow'); rSw.innerHTML = '<label>' + tr('Minhas listas') + '</label>';
    var b2 = h('div', 'btn focusable', tr('Trocar de lista')); b2._onEnter = function () { resetTo('profiles'); };
    rSw.appendChild(b2); form.appendChild(rSw);
    var rHi = h('div', 'frow'); rHi.innerHTML = '<label>' + tr('Continuar assistindo') + '</label>';
    var b1 = h('div', 'btn focusable', tr('Limpar histórico'));
    b1._onEnter = function () { Dialog.open(tr('Limpar histórico?'), tr('Apaga o "continuar assistindo" desta lista. Os favoritos são mantidos.'), [{ label: tr('Limpar'), action: function () { Store.clearProgress(pid); toast(tr('Histórico apagado')); } }, { label: tr('Cancelar') }]); };
    rHi.appendChild(b1); form.appendChild(rHi);
    /* agrupa as linhas em seções; cada linha leva junto as notas logo abaixo dela */
    var SECTIONS = [
      [tr('Aparência'), [tr('Idioma'), tr('Tema'), tr('Tamanho do texto'), tr('Fonte')]],
      [tr('Reprodução'), [tr('TV ao vivo'), tr('Formatos por canal'), tr('Resoluções'), tr('Buffer'), tr('Reconexão automática'), tr('Legendas e áudio'), tr('Cortar borda de baixo')]],
      [tr('Controle e teclado'), [tr('Segurar OK para favoritar'), tr('Ao digitar')]],
      [tr('Segurança e backup'), [tr('Controle parental'), tr('Backup')]],
      /* por último: a fileira de botões (Limpar histórico / Trocar de lista) fecha a tela */
      [tr('Lista e conteúdo'), [tr('Lista'), tr('Minhas listas'), tr('Conta'), tr('Dublado / Leg.'), tr('Fuso do guia (EPG)'), tr('Ordem das categorias'), tr('Continuar assistindo')]]
    ];
    var units = {}, order = [], cur = null;
    Array.prototype.slice.call(form.children).forEach(function (el) {
      if (el.classList.contains('frow')) {
        var lb = el.querySelector('label'), key = lb ? lb.textContent : '__btns';
        cur = { key: key, nodes: [] }; units[key] = cur; order.push(cur);
      }
      if (cur) cur.nodes.push(el);
    });
    form.innerHTML = '';
    var placed = {};
    SECTIONS.forEach(function (sec) {
      var list = sec[1].filter(function (k) { return units[k]; });
      if (!list.length) return;
      form.appendChild(h('div', 'form-section', esc(sec[0])));
      list.forEach(function (k) { placed[k] = 1; units[k].nodes.forEach(function (n) { form.appendChild(n); }); });
    });
    /* alguma linha sem seção (não deve acontecer): vai no fim, para não sumir */
    order.forEach(function (u) { if (!placed[u.key]) u.nodes.forEach(function (n) { form.appendChild(n); }); });
    var scroller = h('div', 'settings-scroll scroll');
    scroller.appendChild(form);
    screenEl.appendChild(scroller);
    hints([['ok', 'OK', tr('Selecionar')], ['back', '↩', tr('Voltar')]]);
    Nav.focus(bLang);
  };

  /* =========================================================
   * TELA: Legendas e áudio (estilo da legenda + idiomas preferidos)
   * ========================================================= */
  var PREF_LANGS = ['pt', 'en', 'es', 'fr', 'de', 'it', 'ja', 'ko', 'zh', 'ru', 'ar', 'hi', 'tr', 'nl', 'pl', 'id'];
  function prefLabel(kind, v) {
    if (kind === 'sub') { if (!v || v === 'off') return tr('Desligadas'); if (v === 'on') return tr('Qualquer idioma'); }
    else if (!v) return tr('Original do vídeo');
    return Player.langLabel(v);
  }
  Screens.subtitles = function () {
    header(tr('Legendas e áudio'));
    var st = Store.settings(), c = subCfg(), opt = [], sw = [], vals = [];
    var form = h('div', 'form form-sub'); form.setAttribute('data-zone', 'form');
    function save() { st.sub = c; Store.saveSettings(st); paint(); }
    function row(label) { var r = h('div', 'frow'); r.innerHTML = '<label>' + label + '</label>'; form.appendChild(r); return r; }
    function btn(html, fn) { var b = h('div', 'btn focusable', html); b._onEnter = fn; return b; }
    function stepRow(label, minus, plus, fmt, key, step, lo, hi) {
      var r = row(label), tg = h('div', 'toggle'), v = h('div', 'sub-val');
      tg.appendChild(btn(minus, function () { c[key] = Math.max(lo, c[key] - step); save(); }));
      tg.appendChild(v);
      tg.appendChild(btn(plus, function () { c[key] = Math.min(hi, c[key] + step); save(); }));
      r.appendChild(tg); vals.push(function () { v.textContent = fmt(c[key]); });
    }
    function optRow(label, key, list) {
      var r = row(label), tg = h('div', 'toggle');
      list.forEach(function (o) { var b = btn(o[1], function () { c[key] = o[0]; save(); }); b._v = o[0]; tg.appendChild(b); });
      r.appendChild(tg); opt.push({ key: key, box: tg });
    }
    function swRow(label, key, colors) {
      var r = row(label), tg = h('div', 'toggle swatches');
      colors.forEach(function (col) { var b = h('div', 'swatch focusable'), dot = h('i'); dot.style.backgroundColor = col; b.appendChild(dot); b._v = col; b._onEnter = function () { c[key] = col; save(); }; tg.appendChild(b); });
      r.appendChild(tg); sw.push({ key: key, box: tg });
    }
    stepRow(tr('Tamanho'), 'A−', 'A+', function (x) { return x + '%'; }, 'size', 10, 60, 200);
    swRow(tr('Cor do texto'), 'color', ['#ffffff', '#ffeb3b', '#ffc107', '#4cd964', '#4dd0e1', '#64b5f6', '#f06292', '#ff5252', '#000000']);
    optRow(tr('Borda'), 'edge', [[0, tr('Nenhuma')], [1, tr('Fina')], [2, tr('Média')], [3, tr('Grossa')]]);
    swRow(tr('Cor da borda'), 'edgeColor', ['#000000', '#ffffff', '#555555', '#0d47a1', '#b71c1c', '#1b5e20', '#ffeb3b']);
    optRow(tr('Fundo'), 'bgOp', [[0, tr('Transparente')], [25, '25%'], [50, '50%'], [75, '75%'], [100, '100%']]);
    swRow(tr('Cor do fundo'), 'bg', ['#000000', '#ffffff', '#555555', '#0d47a1', '#4a148c', '#ffeb3b']);
    stepRow(tr('Posição'), '▼ ' + tr('Descer'), '▲ ' + tr('Subir'), function (x) { return Math.round(x / 10.8) + '%'; }, 'pos', 20, 20, 520);
    var rl = row(tr('Idioma da legenda'));
    rl.appendChild(btn(ICON.subs + esc(prefLabel('sub', st.subLang)), function () { go('prefLang', { kind: 'sub' }); }));
    var ra = row(tr('Idioma do áudio'));
    ra.appendChild(btn(ICON.audio + esc(prefLabel('audio', st.audioLang)), function () { go('prefLang', { kind: 'audio' }); }));
    form.appendChild(h('div', 'form-note', tr('Vale para TV ao vivo, filmes e séries. Quando o vídeo tiver o idioma escolhido, ele é selecionado sozinho.')));
    var rr = h('div', 'frow frow-btns'); rr.setAttribute('data-zone', 'row');
    rr.appendChild(btn(tr('Restaurar padrão'), function () {
      Dialog.open(tr('Restaurar as configurações de legenda?'), '', [{ label: tr('Restaurar'), action: function () { c = subCfg(); for (var k in SUB_DEF) c[k] = SUB_DEF[k]; save(); toast(tr('Configurações de legenda restauradas')); } }, { label: tr('Cancelar') }]);
    }));
    form.appendChild(rr);
    var scroller = h('div', 'settings-scroll scroll');
    scroller.appendChild(form);
    screenEl.appendChild(scroller);
    /* mini TV 16:9 com a legenda do jeito que vai ficar */
    var prev = h('div', 'sub-prev', '<div class="sub-prev-label">' + tr('Prévia') + ' · 16:9</div>');
    var tv = h('div', 'sub-tv'), stage = h('div', 'sub-stage');
    stage.appendChild(h('div', 'sub-scene', '<i class="sun"></i><i class="m1"></i><i class="m2"></i><i class="ground"></i>'));
    var box = h('div', 'pui-subs', '<span>' + tr('Assim a legenda vai aparecer<br>nos seus filmes e séries.') + '</span>');
    stage.appendChild(box); tv.appendChild(stage); prev.appendChild(tv);
    screenEl.appendChild(prev);
    function paint() {
      vals.forEach(function (f) { f(); });
      opt.forEach(function (o) { Array.prototype.forEach.call(o.box.children, function (b) { b.classList.toggle('active', b._v === c[o.key]); }); });
      sw.forEach(function (o) { Array.prototype.forEach.call(o.box.children, function (b) { b.classList.toggle('active', b._v === c[o.key]); }); });
      styleSub(box, box.firstChild, c);
    }
    paint();
    hints([['ok', 'OK', tr('Selecionar')], ['back', '↩', tr('Voltar')]]);
    Nav.focus(form.querySelector('.focusable'));
  };
  /* escolha do idioma preferido (legenda ou áudio) */
  Screens.prefLang = function (params) {
    var kind = params.kind, st = Store.settings(), cur = kind === 'sub' ? (st.subLang || 'off') : (st.audioLang || '');
    header(kind === 'sub' ? tr('Idioma da legenda') : tr('Idioma do áudio'));
    var list = kind === 'sub' ? [['off', tr('Desligadas')], ['on', tr('Qualquer idioma')]] : [['', tr('Original do vídeo')]];
    PREF_LANGS.forEach(function (l) { list.push([l, Player.langLabel(l)]); });
    var grid = h('div', 'lang-grid lang-grid-4'); grid.setAttribute('data-zone', 'grid');
    var focus = null;
    list.forEach(function (x) {
      var on = x[0] === cur;
      var b = h('div', 'lang-item focusable' + (on ? ' active' : ''), '<span>' + esc(x[1]) + '</span>' + (on ? '<span class="lang-check">✓</span>' : ''));
      b._onEnter = function () { var s2 = Store.settings(); if (kind === 'sub') s2.subLang = x[0]; else s2.audioLang = x[0]; Store.saveSettings(s2); back(); };
      if (on) focus = b;
      grid.appendChild(b);
    });
    screenEl.appendChild(grid);
    hints([['ok', 'OK', tr('Selecionar')], ['back', '↩', tr('Voltar')]]);
    Nav.focus(focus || grid.firstChild);
  };

  /* =========================================================
   * BACKUP: exportar/importar para o pendrive (no PC: baixar/escolher arquivo)
   * ========================================================= */
  var Backup = (function () {
    var FILE = 'DefinitiveTV-backup.json', PFX = 'cp_';
    function starts(k, list) { for (var i = 0; i < list.length; i++) if (k.indexOf(list[i]) === 0) return true; return false; }
    var PARTS = [
      { id: 'lists', label: 'Listas (servidores, usuários e senhas)', on: true, has: function (k) { return k === 'profiles' || k === 'lastProfile' || k === 'startList' || starts(k, ['epgtz_']); } },
      { id: 'settings', label: 'Configurações (tema, idioma, buffer, legendas…)', on: true, has: function (k) { return k === 'settings'; } },
      { id: 'favs', label: 'Favoritos', on: true, has: function (k) { return starts(k, ['fav_']); } },
      { id: 'cats', label: 'Ordem e categorias ocultas', on: true, has: function (k) { return starts(k, ['catorder_', 'cathidden_']); } },
      { id: 'fmt', label: 'Formatos por canal (TS/M3U8)', on: true, has: function (k) { return starts(k, ['livefmt_']); } },
      { id: 'prog', label: 'Continuar assistindo', on: false, has: function (k) { return starts(k, ['prog_']); } },
      { id: 'parental', label: 'Controle parental (PIN e palavras)', on: false, has: function (k) { return k === 'parental'; } }
    ];
    function collect(sel) {
      var out = { app: 'DefinitiveTV', version: 1, date: new Date().toISOString(), parts: {} };
      for (var i = 0; i < localStorage.length; i++) {
        var full = localStorage.key(i); if (full.indexOf(PFX) !== 0) continue;
        var k = full.slice(PFX.length);
        PARTS.forEach(function (p) { if (sel[p.id] && p.has(k)) { (out.parts[p.id] = out.parts[p.id] || {})[k] = localStorage.getItem(full); } });
      }
      return out;
    }
    function parse(text) {
      var d = null; try { d = JSON.parse(text); } catch (e) {}
      if (!d || d.app !== 'DefinitiveTV' || !d.parts) return null;
      return d;
    }
    function apply(d, sel) {
      PARTS.forEach(function (p) {
        if (!sel[p.id] || !d.parts[p.id]) return;
        var part = d.parts[p.id];
        for (var k in part) {
          if (k === 'profiles') {
            /* listas: junta com as que já existem (mesma lista = substitui) */
            var mine = [], theirs = [];
            try { mine = JSON.parse(localStorage.getItem(PFX + 'profiles') || '[]') || []; } catch (e) {}
            try { theirs = JSON.parse(part[k]) || []; } catch (e) {}
            var ids = {}; theirs.forEach(function (x) { ids[x.id] = 1; });
            localStorage.setItem(PFX + 'profiles', JSON.stringify(theirs.concat(mine.filter(function (x) { return !ids[x.id]; }))));
          } else localStorage.setItem(PFX + k, part[k]);
        }
      });
    }
    /* ---- pendrive (TV) ---- */
    function usbList(cb) {
      if (!window.tizen || !tizen.filesystem) { cb('nofs'); return; }
      try {
        tizen.filesystem.listStorages(function (st) {
          var l = []; for (var i = 0; i < st.length; i++) if (st[i].type === 'EXTERNAL' && st[i].state === 'MOUNTED') l.push(st[i].label);
          cb(l.length ? null : 'nousb', l);
        }, function (e) { cb(e); });
      } catch (e) { cb(e); }
    }
    function writeUsb(label, text, cb) {
      var path = label + '/' + FILE;
      try { if (tizen.filesystem.openFile) { var fh = tizen.filesystem.openFile(path, 'w'); fh.writeString(text); fh.close(); cb(null, path); return; } } catch (e) {}
      try {
        tizen.filesystem.resolve(label, function (dir) {
          var f = null; try { f = dir.resolve(FILE); } catch (e) { try { f = dir.createFile(FILE); } catch (e2) { cb(e2); return; } }
          f.openStream('w', function (fs) { try { fs.write(text); fs.close(); cb(null, path); } catch (e) { cb(e); } }, function (e) { cb(e); }, 'UTF-8');
        }, function (e) { cb(e); }, 'rw');
      } catch (e) { cb(e); }
    }
    function readUsb(label, cb) {
      try { if (tizen.filesystem.openFile) { var fh = tizen.filesystem.openFile(label + '/' + FILE, 'r'); var t = fh.readString(); fh.close(); cb(null, t); return; } } catch (e) {}
      try {
        tizen.filesystem.resolve(label, function (dir) {
          var f = null; try { f = dir.resolve(FILE); } catch (e) { cb('nofile'); return; }
          f.readAsText(function (t) { cb(null, t); }, function (e) { cb(e); }, 'UTF-8');
        }, function (e) { cb(e); }, 'r');
      } catch (e) { cb(e); }
    }
    function usbErr(e) { return e === 'nousb' ? tr('Nenhum pendrive encontrado. Conecte um pendrive na TV e tente de novo.') : e === 'nofile' ? tr('O arquivo {0} não está no pendrive.', FILE) : e === 'nofs' ? tr('Esta TV não deixa o app acessar o pendrive.') : tr('Não foi possível acessar o pendrive.'); }
    /* ---- pasta Documentos (app Android) ---- */
    var hasDocs = IS_ANDROID && Native && Native.fs;
    function docsErr(e) {
      var m = String((e && e.message) || e || '');
      return /exist|not found|no such|ENOENT/i.test(m) ? tr('O arquivo {0} não está na pasta Documentos.', FILE) : tr('Não foi possível acessar a pasta Documentos.');
    }
    function withDocs(fn) { Native.fs.requestPermissions().then(fn, fn); }
    /* exporta: TV grava no pendrive; Android grava em Documentos; PC baixa o arquivo */
    function save(sel, cb) {
      var text = JSON.stringify(collect(sel), null, 1);
      if (hasDocs) {
        withDocs(function () {
          Native.fs.writeFile({ path: FILE, directory: 'DOCUMENTS', data: text, encoding: 'utf8', recursive: true })
            .then(function () { cb(null, 'Documents/' + FILE); }, function (e) { cb(docsErr(e)); });
        });
        return;
      }
      if (!IS_TIZEN) {
        try {
          var a = document.createElement('a');
          a.href = URL.createObjectURL(new Blob([text], { type: 'application/json' }));
          a.download = FILE; document.body.appendChild(a); a.click(); document.body.removeChild(a);
          cb(null, FILE);
        } catch (e) { cb(tr('Não foi possível salvar o arquivo.')); }
        return;
      }
      usbList(function (e, l) {
        if (e) { cb(usbErr(e)); return; }
        writeUsb(l[0], text, function (e2, path) { cb(e2 ? usbErr(e2) : null, path); });
      });
    }
    /* seletor de arquivo do sistema (PC e celular Android) */
    function pick(cb) {
        var inp = document.createElement('input'); inp.type = 'file'; inp.accept = '.json,application/json';
        inp.onchange = function () {
          var f = inp.files && inp.files[0]; if (!f) return;
          var r = new FileReader();
          r.onload = function () { var d = parse(r.result); cb(d ? null : tr('Arquivo de backup inválido.'), d); };
          r.readAsText(f);
        };
        inp.click();
    }
    /* importa: TV procura o arquivo nos pendrives; Android lê de Documentos; PC abre o seletor de arquivo */
    function load(cb) {
      if (hasDocs) {
        withDocs(function () {
          Native.fs.readFile({ path: FILE, directory: 'DOCUMENTS', encoding: 'utf8' }).then(function (r) {
            var d = parse(r && r.data); if (d) cb(null, d); else cb(tr('Arquivo de backup inválido.'));
          }, function (e) { cb(docsErr(e)); });
        });
        return;
      }
      if (!IS_TIZEN) { pick(cb); return; }
      usbList(function (e, l) {
        if (e) { cb(usbErr(e)); return; }
        var i = 0;
        (function next(lastErr) {
          if (i >= l.length) { cb(usbErr(lastErr || 'nofile')); return; }
          readUsb(l[i++], function (e2, t) {
            if (e2) { next(e2 === 'nofile' ? 'nofile' : e2); return; }
            var d = parse(t); if (d) cb(null, d); else cb(tr('Arquivo de backup inválido.'));
          });
        })();
      });
    }
    return { PARTS: PARTS, FILE: FILE, save: save, load: load, pick: pick, apply: apply };
  })();

  function checkList(form, items, sel, onChange) {
    items.forEach(function (p) {
      var b = h('div', 'chk-item focusable');
      function paint() { b.innerHTML = '<span class="chk-box">' + (sel[p.id] ? '✓' : '') + '</span><span>' + esc(tr(p.label)) + '</span>'; b.classList.toggle('active', !!sel[p.id]); }
      b._onEnter = function () { sel[p.id] = !sel[p.id]; paint(); if (onChange) onChange(); };
      paint(); form.appendChild(b);
    });
  }
  Screens.backupExport = function () {
    header(tr('Exportar backup'));
    var sel = {}; Backup.PARTS.forEach(function (p) { sel[p.id] = p.on; });
    var form = h('div', 'form form-backup'); form.setAttribute('data-zone', 'form');
    form.appendChild(h('div', 'form-note backup-lead', tr('Escolha o que vai para o backup:')));
    checkList(form, Backup.PARTS, sel);
    form.appendChild(h('div', 'form-note', IS_TIZEN ? tr('O arquivo {0} é gravado na raiz do pendrive. Ele inclui as senhas das listas, se marcadas: guarde o pendrive com cuidado.', Backup.FILE) : IS_ANDROID ? tr('O arquivo {0} é gravado na pasta Documentos do aparelho. Ele inclui as senhas das listas, se marcadas.', Backup.FILE) : tr('No PC, o arquivo {0} é baixado para a pasta de downloads.', Backup.FILE)));
    var row = h('div', 'frow frow-btns'); row.setAttribute('data-zone', 'row');
    var go1 = h('div', 'btn btn-primary focusable', ICON.usb + (IS_TIZEN ? tr('Gravar no pendrive') : IS_ANDROID ? tr('Gravar em Documentos') : tr('Baixar arquivo')));
    go1._onEnter = function () {
      var any = false; for (var k in sel) if (sel[k]) any = true;
      if (!any) { toast(tr('Marque pelo menos um item')); return; }
      Loading.show(tr('Salvando backup...'));
      Backup.save(sel, function (err, path) {
        Loading.hide();
        if (err) Dialog.open(tr('Erro'), err, [{ label: 'OK' }]);
        else Dialog.open(tr('Backup salvo'), tr('Arquivo: {0}', path), [{ label: 'OK', action: function () { back(); } }]);
      });
    };
    row.appendChild(go1); form.appendChild(row);
    var sc = h('div', 'settings-scroll scroll'); sc.appendChild(form); screenEl.appendChild(sc);
    hints([['ok', 'OK', tr('Selecionar')], ['back', '↩', tr('Voltar')]]);
    Nav.focus(form.querySelector('.focusable'));
  };
  Screens.backupImport = function () {
    header(tr('Importar backup'));
    var form = h('div', 'form form-backup'); form.setAttribute('data-zone', 'form');
    var sc = h('div', 'settings-scroll scroll'); sc.appendChild(form); screenEl.appendChild(sc);
    hints([['ok', 'OK', tr('Selecionar')], ['back', '↩', tr('Voltar')]]);
    function showData(d) {
      form.innerHTML = '';
      var sel = {}, avail = Backup.PARTS.filter(function (p) { return d.parts[p.id]; });
      avail.forEach(function (p) { sel[p.id] = true; });
      var dt = new Date(d.date);
      form.appendChild(h('div', 'form-note backup-lead', tr('Backup de {0}. Escolha o que importar:', isNaN(dt) ? '?' : fmtDate(dt) + ' ' + ('0' + dt.getHours()).slice(-2) + ':' + ('0' + dt.getMinutes()).slice(-2))));
      if (!avail.length) form.appendChild(h('div', 'empty', tr('Este backup está vazio.')));
      checkList(form, avail, sel);
      form.appendChild(h('div', 'form-note', tr('Os itens marcados substituem os desta TV. As listas do backup são adicionadas; se a mesma lista já existir aqui, ela é atualizada.')));
      var row = h('div', 'frow frow-btns'); row.setAttribute('data-zone', 'row');
      var b = h('div', 'btn btn-primary focusable', tr('Importar'));
      b._onEnter = function () {
        var any = false; for (var k in sel) if (sel[k]) any = true;
        if (!any) { toast(tr('Marque pelo menos um item')); return; }
        Backup.apply(d, sel);
        Dialog.open(tr('Backup importado'), tr('O app vai reiniciar para aplicar tudo.'), [{ label: 'OK', action: function () { Player.stop(); location.reload(); } }]);
      };
      row.appendChild(b); form.appendChild(row);
      Nav.focus(form.querySelector('.focusable'));
    }
    function ask() {
      form.innerHTML = '';
      form.appendChild(h('div', 'form-note backup-lead', IS_TIZEN ? tr('Conecte o pendrive com o arquivo {0} na TV.', Backup.FILE) : IS_ANDROID ? tr('Coloque o arquivo {0} na pasta Documentos do aparelho.', Backup.FILE) : tr('Escolha o arquivo {0} no computador.', Backup.FILE)));
      var row = h('div', 'frow frow-btns'); row.setAttribute('data-zone', 'row');
      var b = h('div', 'btn btn-primary focusable', ICON.usb + (IS_TIZEN ? tr('Procurar no pendrive') : IS_ANDROID ? tr('Procurar em Documentos') : tr('Escolher arquivo…')));
      b._onEnter = function () {
        if (IS_TIZEN) Loading.show(tr('Procurando backup...'));
        Backup.load(function (err, d) {
          Loading.hide();
          if (err) { Dialog.open(tr('Erro'), err, [{ label: 'OK' }]); return; }
          showData(d);
        });
      };
      row.appendChild(b);
      /* Android: também dá para escolher o arquivo em outra pasta (celulares e aparelhos com gerenciador de arquivos) */
      if (IS_ANDROID) {
        var b2 = h('div', 'btn focusable', tr('Escolher arquivo…'));
        b2._onEnter = function () {
          Backup.pick(function (err, d) {
            if (err) { Dialog.open(tr('Erro'), err, [{ label: 'OK' }]); return; }
            showData(d);
          });
        };
        row.appendChild(b2);
      }
      form.appendChild(row);
      Nav.focus(b);
    }
    ask();
  };

  /* =========================================================
   * TELA: Idioma do app
   * ========================================================= */
  Screens.language = function () {
    header(tr('Idioma'));
    var grid = h('div', 'lang-grid'); grid.setAttribute('data-zone', 'grid');
    var cur = null;
    I18N.langs.forEach(function (L) {
      var on = L[0] === I18N.lang;
      var b = h('div', 'lang-item focusable' + (on ? ' active' : ''), '<span>' + esc(L[1]) + '</span>' + (on ? '<span class="lang-check">✓</span>' : ''));
      b._onEnter = function () {
        if (on) { back(); return; }
        var st = Store.settings(); st.lang = L[0]; Store.saveSettings(st);
        /* recarrega o app no novo idioma e volta para as Configurações */
        try { sessionStorage.setItem('dtv_reopen', JSON.stringify({ s: 'settings', p: S.profile && S.profile.type === 'demo' ? 'demo' : '' })); } catch (e) {}
        Player.stop();
        location.reload();
      };
      if (on) cur = b;
      grid.appendChild(b);
    });
    screenEl.appendChild(grid);
    hints([['ok', 'OK', tr('Selecionar')], ['back', '↩', tr('Voltar')]]);
    Nav.focus(cur || grid.firstChild);
  };

  /* =========================================================
   * TELA: Sobre / Doações
   * ========================================================= */
  Screens.about = function () {
    header(tr('Sobre'), 'DefinitiveTV ' + APP_VERSION);
    var wrap = h('div', 'about');
    /* apresentação */
    var hero = h('div', 'about-hero');
    hero.innerHTML = '<div class="about-logo">' + ICON.logo + '</div>' +
      '<div class="about-name">DefinitiveTV</div>' +
      '<div class="about-tag">' + tr('Seu player de IPTV para Samsung Tizen e Android') + '</div>' +
      '<div class="about-text">' + tr('Feito com carinho por {0}, sem anúncios e sem coleta de dados.', '<b>Lucjedi</b>') + ' ' +
      tr('O app só reproduz as listas que você adiciona — o conteúdo é de responsabilidade do seu provedor.') + '</div>' +
      '<div class="about-ver">' + tr('Versão') + ' ' + APP_VERSION + '</div>';
    wrap.appendChild(hero);
    /* cartões com QR code */
    function card(cls, icon, title, lines, qr, caption) {
      var c = h('div', 'about-card ' + cls);
      c.innerHTML = '<div class="about-card-head">' + icon + '<span>' + esc(title) + '</span></div>' +
        '<div class="about-qr"><img src="' + qr + '" alt=""></div>' +
        '<div class="about-cap">' + caption + '</div>' +
        lines.map(function (l) { return '<div class="about-line">' + l + '</div>'; }).join('');
      return c;
    }
    var cards = h('div', 'about-cards');
    cards.appendChild(card('', ICON.globe, tr('Site'), ['www.lucjedi.com'], 'img/qr-site.png', tr('Aponte a câmera do celular')));
    var don = h('div', 'about-card about-donate about-donate-wide');
    don.innerHTML = '<div class="about-card-head">' + ICON.heartFill + '<span>' + tr('Apoie o projeto') + '</span></div>' +
      '<div class="about-qrs">' +
        '<div class="about-qcol"><div class="about-qr"><img src="img/qr-pix.png" alt=""></div><div class="about-qlabel pix">Pix</div><div class="about-cap">' + tr('App do banco') + '</div></div>' +
        '<div class="about-qcol"><div class="about-qr"><img src="img/qr-paypal.png" alt=""></div><div class="about-qlabel paypal">PayPal</div><div class="about-cap">' + tr('App ou site do PayPal') + '</div></div>' +
      '</div>' +
      '<div class="about-line">' + tr('Chave Pix e PayPal:') + ' <b>lucjedi@gmail.com</b></div>';
    cards.appendChild(don);
    wrap.appendChild(cards);
    screenEl.appendChild(wrap);
    var thanks = h('div', 'about-thanks', ICON.heartFill + ' ' + tr('Gostou do DefinitiveTV? Uma doação ajuda a manter o app atualizado e com novidades. Obrigado!'));
    screenEl.appendChild(thanks);
    /* botão de voltar (a tela não tem outros itens focáveis) */
    var back1 = h('div', 'btn focusable about-back', tr('Voltar'));
    back1._onEnter = back;
    screenEl.appendChild(back1);
    hints([['back', '↩', tr('Voltar')]]);
    Nav.focus(back1);
  };

  /* =========================================================
   * TELA: Sufixos de resolução
   * ========================================================= */
  Screens.resSuffix = function (params) {
    header(tr('Sufixos de resolução'));
    var st = Store.settings();
    var words = resWords();
    var wrap = h('div', 'form parental'); wrap.setAttribute('data-zone', 'form');
    var fid = {};
    function mark(el, id) { fid[id] = el; return el; }
    function save(focusId, msg) {
      st.resWords = words;
      if (st.resDefault && !words.some(function (x) { return norm(x) === norm(st.resDefault); })) st.resDefault = '';
      Store.saveSettings(st);
      params.focus = focusId; render();
      if (msg) toast(msg);
    }
    var r = h('div', 'frow frow-top'); r.innerHTML = '<label>' + tr('Sufixos') + '</label>';
    var box = h('div', 'wbox');
    var chips = h('div', 'chips'); chips.setAttribute('data-zone', 'row');
    if (!words.length) chips.appendChild(h('div', 'chips-empty', tr('Nenhum sufixo · os canais não serão agrupados')));
    words.forEach(function (w, i) {
      var isDef = !!st.resDefault && norm(w) === norm(st.resDefault);
      var c = mark(h('div', 'chip chip-res focusable' + (isDef ? ' chip-def' : ''), esc(w) + (isDef ? ' ★' : '') + '<span class="chip-x">✕</span>'), 'c' + i);
      c._onEnter = function () { words.splice(i, 1); save(words.length ? 'c' + Math.max(0, i - 1) : 'in', tr('"{0}" removido', w)); };
      chips.appendChild(c);
    });
    box.appendChild(chips);
    var addRow = h('div', 'wadd'); addRow.setAttribute('data-zone', 'row');
    var inp = document.createElement('input');
    inp.type = 'text'; inp.className = 'field focusable'; inp.placeholder = tr('Ex.: 8K, HDR, FHD H265');
    inp.setAttribute('autocomplete', 'off'); inp.setAttribute('autocapitalize', 'off'); inp.setAttribute('spellcheck', 'false');
    mark(inp, 'in');
    function add() {
      var v = inp.value.trim().toUpperCase();
      if (!v) { toast(tr('Digite um sufixo')); return; }
      for (var i = 0; i < words.length; i++) if (norm(words[i]) === norm(v)) { toast(tr('Esse sufixo já está na lista')); return; }
      words.push(v);
      save('in', tr('"{0}" adicionado', v));
    }
    inp._onDone = function (c) { if (c === 13 || c === 65376) add(); };
    var bAdd = h('div', 'btn focusable', ICON.plus + tr('Adicionar')); bAdd._onEnter = add;
    addRow.appendChild(inp); addRow.appendChild(bAdd);
    box.appendChild(addRow);
    box.appendChild(h('div', 'wnote', tr('OK num sufixo remove ele da lista. Os números depois do sufixo (FHD₁, HD₂, UHD 2) são reconhecidos sozinhos — não precisa cadastrar.')));
    r.appendChild(box);
    wrap.appendChild(r);
    /* resolução padrão ao abrir um canal agrupado */
    var rd = h('div', 'frow frow-top'); rd.innerHTML = '<label>' + tr('Resolução padrão') + '</label>';
    var dbox = h('div', 'wbox');
    var curDef = st.resDefault || '';
    var bDef = mark(h('div', 'btn focusable', curDef ? esc(curDef) : tr('Automático (primeira da lista)')), 'def');
    bDef._onEnter = function () {
      function pick(v) {
        st.resDefault = v; Store.saveSettings(st);
        params.focus = 'def'; render();
        toast(v ? tr('Resolução padrão: {0}', v) : tr('Resolução padrão: automática'));
      }
      var opts = [{ label: tr('Automático'), sub: tr('Primeira da lista'), checked: !curDef, action: function () { pick(''); } }];
      words.forEach(function (w) { opts.push({ label: w, checked: !!curDef && norm(w) === norm(curDef), action: function () { pick(w); } }); });
      Dialog.open(tr('Resolução padrão'), tr('Ao abrir um canal agrupado, começa nesta resolução.'), opts, { compact: true });
    };
    if (!words.length) bDef._onEnter = function () { toast(tr('Adicione um sufixo primeiro')); };
    dbox.appendChild(bDef);
    dbox.appendChild(h('div', 'wnote', tr('Ao abrir um canal agrupado, começa nessa resolução. Se o canal não tiver, abre a primeira da lista.')));
    rd.appendChild(dbox);
    wrap.appendChild(rd);
    var r2 = h('div', 'frow frow-btns'); r2.setAttribute('data-zone', 'row');
    var bReset = mark(h('div', 'btn focusable', ICON.refresh + tr('Restaurar padrão')), 'reset');
    bReset._onEnter = function () {
      Dialog.open(tr('Restaurar os sufixos padrão?'), DEFAULT_RES.join(' · '), [
        { label: tr('Restaurar'), action: function () { words = DEFAULT_RES.slice(); save('reset', tr('Sufixos padrão restaurados')); } }, { label: tr('Cancelar') }
      ]);
    };
    r2.appendChild(bReset);
    wrap.appendChild(r2);
    wrap.appendChild(h('div', 'form-note', tr('Canais com o mesmo nome e um destes sufixos no final viram um só. Ex.: "Combate FHD₁", "Combate HD₂" e "Combate SD₁" → "Combate", com as resoluções para escolher. Maiúsculas não fazem diferença.')));
    screenEl.appendChild(wrap);
    hints([['ok', 'OK', tr('Selecionar · remover sufixo')], ['back', '↩', tr('Voltar')]]);
    Nav.focus((params.focus && fid[params.focus]) || fid.c0 || fid['in']);
  };

  /* =========================================================
   * TELA: Controle parental (PIN + palavras bloqueadas/ocultas)
   * ========================================================= */
  Screens.parental = function (params) {
    header(tr('Controle parental'));
    var par = Store.parental();
    var wrap = h('div', 'form parental'); wrap.setAttribute('data-zone', 'form');
    var fid = {};
    function mark(el, id) { fid[id] = el; el._fid = id; return el; }
    function saveAndRefresh(focusId, msg) {
      Store.saveParental(par);
      reapplyFilters();
      params.focus = focusId;
      render();
      if (msg) toast(msg);
    }

    /* PIN */
    var r1 = h('div', 'frow'); r1.innerHTML = '<label>PIN</label>';
    var st = h('div', 'pin-status' + (par.pin ? ' on' : ''), par.pin ? ICON.lock + ' ' + tr('Ativo') : tr('Não definido'));
    r1.appendChild(st);
    var pinRow = h('div', 'toggle'); pinRow.setAttribute('data-zone', 'row');
    if (!par.pin) {
      var bNew = mark(h('div', 'btn btn-primary focusable', tr('Criar PIN')), 'pin');
      bNew._onEnter = function () { askNewPin(function (p) { par.pin = p; unlockSession(); saveAndRefresh('pin', tr('PIN criado')); }); };
      pinRow.appendChild(bNew);
    } else {
      var bCh = mark(h('div', 'btn focusable', tr('Alterar PIN')), 'pin');
      bCh._onEnter = function () { askNewPin(function (p) { par.pin = p; saveAndRefresh('pin', tr('PIN alterado')); }); };
      var bRm = mark(h('div', 'btn btn-danger focusable', tr('Remover PIN')), 'pinrm');
      bRm._onEnter = function () {
        Dialog.open(tr('Remover o PIN?'), tr('O conteúdo das palavras de bloqueio vai ficar liberado para todos.'), [
          { label: tr('Remover'), action: function () { par.pin = ''; saveAndRefresh('pin', tr('PIN removido')); } }, { label: tr('Cancelar') }
        ]);
      };
      pinRow.appendChild(bCh); pinRow.appendChild(bRm);
      var bLock = mark(h('div', 'btn focusable', S.unlocked ? ICON.lock + tr('Bloquear agora') : ICON.lock + tr('Bloqueado')), 'lock');
      bLock._onEnter = function () { if (S.unlocked) { lockSession(); saveAndRefresh('lock', tr('Conteúdo protegido bloqueado')); } };
      pinRow.appendChild(bLock);
    }
    r1.appendChild(pinRow);
    wrap.appendChild(r1);

    /* editor de palavras */
    function editor(key, label, note, ph) {
      var words = par[key];
      var r = h('div', 'frow frow-top'); r.innerHTML = '<label>' + label + '</label>';
      var box = h('div', 'wbox');
      var chips = h('div', 'chips'); chips.setAttribute('data-zone', 'row');
      if (!words.length) chips.appendChild(h('div', 'chips-empty', tr('Nenhuma palavra')));
      words.forEach(function (w, i) {
        var c = mark(h('div', 'chip focusable', esc(w) + '<span class="chip-x">✕</span>'), key + '_c' + i);
        c._onEnter = function () { words.splice(i, 1); saveAndRefresh(words.length ? key + '_c' + Math.max(0, i - 1) : key + '_in', tr('"{0}" removido', w)); };
        chips.appendChild(c);
      });
      box.appendChild(chips);
      var addRow = h('div', 'wadd'); addRow.setAttribute('data-zone', 'row');
      var inp = document.createElement('input');
      inp.type = 'text'; inp.className = 'field focusable'; inp.placeholder = ph;
      inp.setAttribute('autocomplete', 'off'); inp.setAttribute('autocapitalize', 'off'); inp.setAttribute('spellcheck', 'false');
      mark(inp, key + '_in');
      function add() {
        var v = inp.value.trim();
        if (!v) { toast(tr('Digite uma palavra')); return; }
        for (var i = 0; i < words.length; i++) if (norm(words[i]) === norm(v)) { toast(tr('Essa palavra já está na lista')); return; }
        words.push(v);
        saveAndRefresh(key + '_in', tr('"{0}" adicionado', v));
      }
      inp._onDone = function (c) { if (c === 13 || c === 65376) add(); };
      var bAdd = h('div', 'btn focusable', ICON.plus + tr('Adicionar'));
      bAdd._onEnter = add;
      addRow.appendChild(inp); addRow.appendChild(bAdd);
      box.appendChild(addRow);
      box.appendChild(h('div', 'wnote', note));
      r.appendChild(box);
      wrap.appendChild(r);
    }
    editor('lockWords', tr('Bloquear com PIN'),
      par.pin ? tr('Continua aparecendo, mas com cadeado. Só abre com o PIN.') : tr('Crie um PIN acima para este bloqueio funcionar.'),
      tr('Ex.: XXX'));
    editor('hideWords', tr('Ocultar da lista'),
      tr('Some do app (ao vivo, filmes e séries). Não precisa de PIN.'),
      tr('Ex.: Religioso'));
    wrap.appendChild(h('div', 'form-note', tr('As palavras valem para o nome da categoria e o nome do canal, filme ou série. Maiúsculas e acentos não fazem diferença. Ex.: "xxx" pega "XXX - ADULTO" e "XxX - Filme".')));
    screenEl.appendChild(wrap);
    hints([['ok', 'OK', tr('Selecionar · apagar palavra')], ['back', '↩', tr('Voltar')]]);
    Nav.focus((params.focus && fid[params.focus]) || fid.pin);
  };

  /* =========================================================
   * PLAYER EM TELA CHEIA (ao vivo e filmes/séries)
   * ========================================================= */
  /* ---------- estilo da legenda (Configurações → Legendas e áudio) ---------- */
  var SUB_DEF = { size: 100, color: '#ffffff', edge: 1, edgeColor: '#000000', bgOp: 0, bg: '#000000', pos: 80 };
  function subCfg() { var s = Store.settings().sub || {}, o = {}; for (var k in SUB_DEF) o[k] = s[k] !== undefined ? s[k] : SUB_DEF[k]; return o; }
  function hexRgba(hex, a) { var n = parseInt(String(hex).slice(1), 16) || 0; return 'rgba(' + (n >> 16 & 255) + ',' + (n >> 8 & 255) + ',' + (n & 255) + ',' + a + ')'; }
  function subShadow(c) {
    var w = [0, 2, 3, 5][c.edge] || 0; if (!w) return 'none';
    var d = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, -1], [1, -1], [-1, 1]], a = [];
    d.forEach(function (p) { a.push(p[0] * w + 'px ' + p[1] * w + 'px ' + (w > 2 ? 1 : 0.5) + 'px ' + c.edgeColor); });
    return a.join(',');
  }
  /* aplica o estilo na caixa da legenda (box) e no texto (span) */
  function styleSub(box, span, c) {
    c = c || subCfg();
    if (box) box.style.bottom = c.pos + 'px';
    if (span) {
      span.style.fontSize = Math.round(46 * c.size / 100) + 'px';
      span.style.color = c.color;
      span.style.textShadow = subShadow(c);
      span.style.background = c.bgOp ? hexRgba(c.bg, c.bgOp / 100) : 'transparent';
    }
  }

  var PlayerUI = (function () {
    var el = document.getElementById('player-ui');
    var on = false, mode = null, o = null, hideT = null, tickT = null, saveT = null, seekT = null, digitT = null;
    var seekTarget = null, digits = '', lastPos = 0, epgReq = 0, scrub = null;
    var tb = { idx: 0 }, pop = null, opts = false;
    var ASPECTS = [['original', tr('Original')], ['fill', tr('Tela cheia')], ['16:9', '16:9'], ['21:9', '21:9'], ['4:3', '4:3']];
    function aspectLabel(m) { for (var i = 0; i < ASPECTS.length; i++) if (ASPECTS[i][0] === m) return ASPECTS[i][1]; return tr('Original'); }
    function speedLabel(s) { return s + 'x'; }
    function q(s) { return el.querySelector(s); }
    function uiHidden() { return el.classList.contains('ui-hidden'); }
    function showUi() {
      el.classList.remove('ui-hidden');
      clearTimeout(hideT);
      /* 5 s sem mexer: esconde a barra (a fileira de opções dos filmes fecha junto) */
      hideT = setTimeout(function () {
        if (Player.isPaused() || seekTarget !== null || pop || scrub) return;
        if (opts) { opts = false; el.classList.remove('opts-open'); renderToolbar(); }
        el.classList.add('ui-hidden');
      }, 5000);
    }
    function enter() {
      on = true;
      screenEl.classList.add('hidden');
      el.classList.remove('hidden');
      document.documentElement.classList.add('video-mode');
      Player.setRect({ x: 0, y: 0, w: 1920, h: 1080 }, true);
    }
    function leave() {
      on = false;
      clearTimeout(hideT); clearInterval(tickT); clearInterval(saveT); clearTimeout(seekT); clearTimeout(digitT);
      seekTarget = null; digits = ''; pop = null; scrub = null; opts = false;
      el.classList.add('hidden'); el.classList.remove('ui-hidden'); el.innerHTML = '';
      screenEl.classList.remove('hidden');
    }

    /* ao vivo */
    function openLive(list, idx, vi, onChange, onClose) {
      mode = 'live'; o = { list: list, idx: idx, vi: vi || 0, onChange: onChange, onClose: onClose };
      tb.idx = o.vi;
      enter(); renderLive(); showUi();
      if (!Player.current()) playLive();
    }
    function curCh() { return resolveCh(o.list[o.idx], o.vi); }
    function playLive() { Player.play(S.provider.liveUrl(curCh()), { live: true }); }
    function renderLive() {
      var item = o.list[o.idx], ch = curCh();
      el.innerHTML = '';
      var bar = h('div', 'pui-live');
      var left = h('div', 'pui-live-ch');
      left.appendChild(logoBox(ch.logo, item.name, 'pui-logo'));
      var txt = '<div class="pui-num">' + (ch.num ? tr('CANAL {0}', ch.num) : '') + '</div><div class="pui-name">' + esc(item.name) + '</div>';
      left.appendChild(h('div', 'pui-live-txt', txt));
      bar.appendChild(left);
      var epg = h('div', 'pui-epg', '<div class="epg-loading">' + tr('Carregando programação...') + '</div>');
      bar.appendChild(epg);
      bar.appendChild(h('div', 'pui-clock clock'));
      el.appendChild(bar);
      el.appendChild(h('div', 'pui-subs pui-subs-live'));
      el.appendChild(h('div', 'pui-toolbar'));
      renderToolbar();
      if (IS_TOUCH) el.appendChild(h('b', 'pui-back', ICON.back)).setAttribute('data-touch', 'back');
      el.appendChild(h('div', 'pui-hint-top', IS_TOUCH ? tr('Toque na tela para mostrar ou esconder os controles · deslize para cima ou para baixo para trocar de canal') : tr('▲▼ / CH trocar canal · ◀ ▶ escolher · OK confirmar · 0-9 número · ↩ voltar')));
      el.appendChild(h('div', 'pui-spinner spinner hidden'));
      el.appendChild(h('div', 'pui-digits hidden'));
      el.appendChild(h('div', 'pui-msg hidden'));
      tickClock();
      var my = ++epgReq;
      S.provider.shortEpg(ch).then(function (l) { if (my === epgReq && on) epg.innerHTML = epgHtml(epgShifted(l), true); }, function () { if (my === epgReq && on) epg.innerHTML = '<div class="epg-none">' + tr('Programação indisponível') + '</div>'; });
    }
    function changeChannel(delta, vi) {
      var n = o.list.length; if (!n) return;
      o.idx = ((o.idx + delta) % n + n) % n;
      o.vi = vi === undefined ? defaultVi(o.list[o.idx]) : vi;
      tb.idx = o.vi;
      renderLive(); playLive(); showUi();
      if (o.onChange) o.onChange(o.idx, o.vi);
    }
    /* barra de opções da tela cheia.
       Ao vivo: resoluções + (áudio) + (legendas) + formato. Filmes/séries: (áudio) + (legendas) + velocidade + formato.
       Áudio só aparece com mais de uma faixa; legendas só se o vídeo tiver alguma. */
    function tbItems() {
      var items = [], tk = Player.tracks();
      if (mode === 'live') {
        var item = o.list[o.idx];
        if (item.group) item.variants.forEach(function (v, i) { items.push({ type: 'res', i: i, label: v.label }); });
      }
      if (tk.audio.length > 1) items.push({ type: 'audio' });
      if (tk.text.length) items.push({ type: 'subs' });
      if (mode === 'live' && fmtAvail()) items.push({ type: 'fmt' });
      if (mode === 'vod') items.push({ type: 'speed' });
      items.push({ type: 'aspect' });
      return items;
    }
    /* formato por canal: só listas Xtream e só na TV (no PC é sempre M3U8) */
    function fmtAvail() { return !!(S.provider && S.provider.setChFormat && (IS_TIZEN || IS_ANDROID || window.DTV_FMT_TEST)); }
    function fmtDefault() { return Store.settings().liveFormat || 'ts'; }
    function tbType() { var it = tbItems()[tb.idx]; return it ? it.type : null; }
    function renderToolbar() {
      var box = q('.pui-toolbar'); if (!box) return;
      var items = tbItems(), tk = Player.tracks(), right = false;
      if (tb.idx >= items.length) tb.idx = items.length - 1;
      if (tb.idx < 0) tb.idx = 0;
      tb.last = items[tb.idx];
      box.innerHTML = '';
      items.forEach(function (it, i) {
        var opt = it.type === 'audio' || it.type === 'subs' || it.type === 'fmt' || it.type === 'speed' || it.type === 'aspect';
        var own = it.type === 'fmt' ? S.provider.chFormat(curCh().id) : null;
        var cls = 'pui-tb-item' + (opt ? ' pui-tb-icon' : '') + (opt && !right ? ' pui-tb-first' : '') +
          (it.type === 'res' && it.i === o.vi ? ' on' : '') + (it.type === 'subs' && tk.t >= 0 ? ' on' : '') + (own ? ' on' : '') + (it.type === 'speed' && Player.speed() !== 1 ? ' on' : '') + (it.type === 'fmt' || it.type === 'speed' ? ' pui-tb-fmt' : '') + (i === tb.idx && (mode !== 'vod' || opts || IS_TOUCH) ? ' focused' : '');
        if (opt) right = true;
        var html = it.type === 'fmt' ? (own || fmtDefault()).toUpperCase() : it.type === 'speed' ? speedLabel(Player.speed()) : it.type === 'aspect' ? ICON.aspect : it.type === 'audio' ? ICON.audio : it.type === 'subs' ? ICON.subs :
          it.type === 'pause' ? (Player.isPaused() ? ICON.play : ICON.pause) : esc(it.label);
        box.appendChild(h('div', cls, html));
      });
    }
    function tbMove(d) { tb.idx += d; renderToolbar(); }
    /* filmes/séries: mostra/esconde os botões de opções */
    function setOpts(v) { opts = v; if (v) tb.idx = 0; el.classList.toggle('opts-open', v); renderToolbar(); showUi(); }
    function tbActivate() {
      var it = tbItems()[tb.idx]; if (!it) return;
      if (it.type === 'aspect') { openPop('aspect'); return; }
      if (it.type === 'audio') { openPop('audio'); return; }
      if (it.type === 'subs') { openPop('subs'); return; }
      if (it.type === 'fmt') { openPop('fmt'); return; }
      if (it.type === 'speed') { openPop('speed'); return; }
      if (it.type === 'pause') { togglePause(); return; }
      if (it.i === o.vi) return;
      setVariant(it.i);
    }
    function setVariant(i) {
      var item = o.list[o.idx];
      if (!item.group) return;
      o.vi = i; tb.idx = i;
      renderLive(); playLive(); showUi();
      toast(tr('Resolução: {0}', item.variants[o.vi].label), 1500);
      if (o.onChange) o.onChange(o.idx, o.vi);
    }
    /* janelinhas: formato da tela, formato do canal, velocidade, áudio e legendas */
    function openPop(kind) {
      var tk = Player.tracks(), items = [], cur = 0, title;
      if (kind === 'aspect') {
        title = tr('Formato da tela');
        ASPECTS.forEach(function (a, i) { items.push(a[1]); if (a[0] === Player.aspect()) cur = i; });
      } else if (kind === 'fmt') {
        title = tr('Formato do canal');
        var own = S.provider.chFormat(curCh().id);
        items = [tr('Padrão ({0})', fmtDefault().toUpperCase()), 'TS', 'M3U8'];
        cur = own === 'ts' ? 1 : own === 'm3u8' ? 2 : 0;
      } else if (kind === 'speed') {
        title = tr('Velocidade');
        Player.speeds().forEach(function (v, i) { items.push(speedLabel(v)); if (v === Player.speed()) cur = i; });
      } else if (kind === 'audio') {
        title = tr('Áudio');
        tk.audio.forEach(function (x) { items.push(x.label); }); cur = tk.a;
      } else {
        title = tr('Legendas');
        items.push(tr('Desligadas'));
        tk.text.forEach(function (x) { items.push(x.label); }); cur = tk.t + 1;
      }
      pop = { kind: kind, title: title, items: items, cur: cur, sel: cur };
      paintPop();
    }
    function paintPop() {
      var old = q('.pui-pop'); if (old) old.parentNode.removeChild(old);
      if (!pop) return;
      var box = h('div', 'pui-pop' + (mode === 'vod' ? ' pui-pop-vod' : ''), '<div class="pui-pop-title">' + esc(pop.title) + '</div>');
      var list = h('div', 'pui-pop-list');
      pop.items.forEach(function (lab, i) {
        list.appendChild(h('div', 'pui-pop-item' + (i === pop.sel ? ' focused' : '') + (i === pop.cur ? ' on' : ''), '<b>' + esc(lab) + '</b>' + (i === pop.cur ? '<span>✓</span>' : '')));
      });
      box.appendChild(list);
      box.appendChild(h('div', 'pui-pop-hint', tr('▲▼ escolher · OK aplicar · ↩ fechar')));
      el.appendChild(box);
      var f = list.querySelector('.focused'); if (f && f.scrollIntoView) list.scrollTop = Math.max(0, f.offsetTop - list.clientHeight / 2 + 30);
    }
    function popKey(k) {
      var n = pop.items.length;
      if (k === 'up') pop.sel = (pop.sel + n - 1) % n;
      else if (k === 'down') pop.sel = (pop.sel + 1) % n;
      else if (k === 'enter') {
        var p = pop, i = p.sel;
        if (p.kind === 'aspect') { Player.setAspect(ASPECTS[i][0]); toast(tr('Formato: {0}', ASPECTS[i][1]), 1500); }
        else if (p.kind === 'fmt') {
          S.provider.setChFormat(curCh().id, [null, 'ts', 'm3u8'][i]);
          toast(tr('Formato do canal: {0}', p.items[i]), 1500);
          pop = null; paintPop(); playLive();
          var fi = tbItems(); for (var fx = 0; fx < fi.length; fx++) if (fi[fx].type === 'fmt') tb.idx = fx;
          renderToolbar(); showUi();
          return;
        }
        else if (p.kind === 'speed') { toast(Player.setSpeed(Player.speeds()[i]) ? tr('Velocidade: {0}', p.items[i]) : tr('Velocidade não suportada neste vídeo'), 1500); }
        else if (p.kind === 'audio') { Player.selectAudio(i); toast(tr('Áudio: {0}', p.items[i]), 1500); }
        else { Player.selectText(i - 1); toast(tr('Legendas: {0}', p.items[i]), 1500); }
        pop = null; paintPop(); renderToolbar(); showUi();
        return;
      } else if (k === 'back') { pop = null; paintPop(); showUi(); return; }
      paintPop();
    }
    /* legenda na tela (no PC o próprio navegador desenha) */
    var subT = null;
    function showSub(d) {
      var b = q('.pui-subs'); if (!b) return;
      clearTimeout(subT);
      var t = d && d.text ? String(d.text) : '';
      if (!t) { b.innerHTML = ''; return; }
      t = esc(t.replace(/<br\s*\/?>/gi, '\n').replace(/<[^>]+>/g, '')).replace(/\r?\n/g, '<br>');
      b.innerHTML = '<span>' + t + '</span>';
      styleSub(b, b.firstChild);
      if (d.dur > 0) subT = setTimeout(function () { b.innerHTML = ''; }, d.dur);
    }
    function jumpDigits() {
      var num = parseInt(digits, 10); digits = '';
      var de = q('.pui-digits'); if (de) de.classList.add('hidden');
      for (var i = 0; i < o.list.length; i++) {
        var it = o.list[i];
        if (!itemHasNum(it, num)) continue;
        var vi = 0;
        if (it.group) for (var j = 0; j < it.variants.length; j++) if (it.variants[j].ch.num === num) { vi = j; break; }
        if (i !== o.idx || vi !== o.vi) changeChannel(i - o.idx, vi);
        return;
      }
      toast(tr('Canal {0} não está nesta lista', num));
    }

    /* filmes e episódios */
    function openVod(opts) {
      mode = 'vod'; o = opts; lastPos = 0;
      enter(); renderVod();
      Player.play(o.url, { startAt: o.startAt || 0 });
      showUi();
      clearInterval(tickT); tickT = setInterval(updateBar, 1000);
      clearInterval(saveT); saveT = setInterval(function () { save(false); }, 10000);
    }
    function renderVod() {
      el.innerHTML = ''; scrub = null; opts = false; el.classList.remove('scrubbing'); el.classList.remove('opts-open');
      el.appendChild(h('div', 'pui-top', '<div class="pui-title">' + esc(o.title) + '</div><div class="pui-clock clock"></div>'));
      el.appendChild(h('div', 'pui-bottom',
        '<div class="pui-track"><div class="pui-bar"><i class="pui-fill"></i><i class="pui-mark"></i></div><b class="pui-thumb"></b><span class="pui-bubble"></span></div>' +
        '<div class="pui-times"><span class="pui-cur">0:00</span><span class="pui-state"></span><span class="pui-dur">--:--</span></div>' +
        '<div class="pui-toolbar pui-toolbar-vod"></div>' +
        '<div class="pui-hints pui-hints-main">' + tr('OK pausar · ◀ ▶ 10 segundos · ⏪ ⏩ 30 segundos · ▲▼ barra de tempo / opções · ↩ sair') + '</div>' +
        '<div class="pui-hints pui-hints-opts">' + tr('◀ ▶ escolher · OK abrir · ▼ barra de tempo · ↩ fechar') + '</div>' +
        '<div class="pui-hints pui-hints-scrub">' + tr('◀ ▶ mover (segure para acelerar) · OK ir para esse ponto · ▲ opções · ▼ / ↩ cancelar') + '</div>' +
        (IS_TOUCH ? '<div class="pui-hints pui-hints-touch">' + tr('Toque ou arraste na barra para escolher o ponto · toque na tela para mostrar ou esconder') + '</div>' : '')));
      if (IS_TOUCH) el.appendChild(h('b', 'pui-back', ICON.back)).setAttribute('data-touch', 'back');
      if (IS_TOUCH) el.appendChild(h('div', 'pui-touch', '<b data-touch="rw">−10</b><b class="pp" data-touch="pp">' + ICON.pause + '</b><b data-touch="ff">+10</b>'));
      el.insertBefore(h('div', 'pui-subs'), el.firstChild);
      tb.idx = 0; renderToolbar();
      el.appendChild(h('div', 'pui-center hidden', ICON.pause));
      el.appendChild(h('div', 'pui-spinner spinner'));
      el.appendChild(h('div', 'pui-msg hidden'));
      tickClock();
    }
    function updateBar() {
      if (mode !== 'vod' || !on) return;
      var f = q('.pui-fill'); if (!f) return;
      var dur = Player.duration(), now = Player.time(), cur = scrub ? scrub.t : seekTarget !== null ? seekTarget : now;
      var pct = dur ? Math.max(0, Math.min(100, cur / dur * 100)) : 0;
      f.style.width = pct + '%';
      q('.pui-cur').textContent = fmtTime(scrub ? now : cur);
      q('.pui-dur').textContent = dur ? fmtTime(dur) : '--:--';
      q('.pui-state').textContent = scrub ? '' : seekTarget !== null ? tr('Ir para {0}', fmtTime(seekTarget)) : Player.isPaused() ? tr('Pausado') : Player.speed() !== 1 ? speedLabel(Player.speed()) : '';
      if (scrub) {
        /* barra de tempo: bolinha e balão no ponto escolhido; traço branco = onde o filme está */
        q('.pui-thumb').style.left = pct + '%';
        var d = cur - now, bub = q('.pui-bubble');
        bub.textContent = fmtTime(cur) + (Math.abs(d) >= 1000 ? '  (' + (d > 0 ? '+' : '−') + fmtTime(Math.abs(d)) + ')' : '');
        bub.style.left = Math.max(6, Math.min(94, pct)) + '%';
        q('.pui-mark').style.left = (dur ? Math.min(100, now / dur * 100) : 0) + '%';
      }
    }
    /* ---- barra de tempo (▲): escolhe o ponto com ◀ ▶ e só pula no OK ---- */
    function startScrub() {
      var dur = Player.duration(); if (!dur) return;
      clearTimeout(seekT); seekTarget = null;
      scrub = { t: Player.time(), dir: 0, last: 0, hold: 0 };
      el.classList.add('scrubbing');
      updateBar();
    }
    function endScrub() { scrub = null; el.classList.remove('scrubbing'); updateBar(); }
    function scrubMove(dir) {
      var dur = Player.duration(); if (!dur) return;
      var now = Date.now();
      /* segurando o botão (repetição rápida na mesma direção) o passo vai aumentando */
      if (dir !== scrub.dir || now - scrub.last > 450) scrub.hold = now;
      scrub.dir = dir; scrub.last = now;
      var held = now - scrub.hold;
      var step = held < 1000 ? 10000 : held < 2500 ? 30000 : held < 5000 ? 60000 : 180000;
      step = Math.min(step, Math.max(10000, dur / 15));
      scrub.t = Math.max(0, Math.min(dur - 3000, scrub.t + dir * step));
      updateBar();
    }
    function scrubKey(k) {
      if (k === 'left' || k === 'rw') scrubMove(-1);
      else if (k === 'right' || k === 'ff') scrubMove(1);
      else if (k === 'enter') { var t = scrub.t; endScrub(); Player.seekTo(t); updateBar(); }
      else if (k === 'up') { endScrub(); setOpts(true); }
      else if (k === 'down' || k === 'back') endScrub();
    }
    function seekBy(ms) {
      var dur = Player.duration(); if (!dur) return;
      if (seekTarget === null) seekTarget = Player.time();
      seekTarget = Math.max(0, Math.min(dur - 3000, seekTarget + ms));
      updateBar();
      clearTimeout(seekT);
      seekT = setTimeout(function () { var t = seekTarget; seekTarget = null; Player.seekTo(t); updateBar(); showUi(); }, 800);
    }
    function togglePause() {
      var p = Player.togglePause(), c = q('.pui-center');
      var tp = q('[data-touch=pp]'); if (tp) tp.innerHTML = p ? ICON.play : ICON.pause;
      if (c) {
        c.innerHTML = p ? ICON.pause : ICON.play; c.classList.remove('hidden');
        clearTimeout(c._t); if (!p) c._t = setTimeout(function () { c.classList.add('hidden'); }, 700);
      }
      renderToolbar(); updateBar(); showUi();
    }
    function save(done) {
      if (mode !== 'vod' || !o || !o.progressKey) return;
      var dur = Player.duration(), pos = done ? dur : (Player.time() || lastPos);
      if (!dur || pos < 5000) return;
      var fin = !!done || pos > dur * 0.95;
      Store.setProgress(S.profile.id, o.progressKey, { pos: pos, dur: dur, t: Date.now(), done: fin });
      if (o.onProgress) o.onProgress(pos, dur, fin);
    }

    function event(ev, data) {
      if (!on) return;
      var sp = q('.pui-spinner'), m = q('.pui-msg');
      if (ev === 'buffering') { if (sp) sp.classList.toggle('hidden', !data); }
      else if (ev === 'playing') { if (sp) sp.classList.add('hidden'); if (m) m.classList.add('hidden'); }
      else if (ev === 'time') { lastPos = data; }
      else if (ev === 'tracks') {
        /* faixas mudaram: redesenha a barra mantendo o foco no mesmo botão */
        var was = tb.last, its = tbItems();
        if (was) for (var ti = 0; ti < its.length; ti++) if (its[ti].type === was.type && (was.type !== 'res' || its[ti].i === was.i)) { tb.idx = ti; break; }
        renderToolbar(); if (pop && pop.kind !== 'aspect' && pop.kind !== 'speed') { pop = null; paintPop(); }
      }
      else if (ev === 'subtitle') { showSub(data); }
      else if (ev === 'reconnecting') {
        if (sp) sp.classList.remove('hidden');
        if (m) { m.textContent = tr('Reconectando… ({0}/{1})', data.n, data.max); m.classList.remove('hidden'); }
      }
      else if (ev === 'error') {
        if (sp) sp.classList.add('hidden');
        if (m) { m.textContent = mode === 'live' ? (o.list[o.idx].group ? tr('Canal indisponível · escolha outra resolução embaixo') : tr('Canal indisponível no momento')) : tr('Não foi possível reproduzir este conteúdo'); m.classList.remove('hidden'); }
        el.classList.remove('ui-hidden');
      } else if (ev === 'ended' && mode === 'vod') {
        save(true);
        var nx = o.next ? o.next() : null;
        if (nx) { toast(tr('Próximo episódio')); o = nx; lastPos = 0; renderVod(); Player.play(o.url, { startAt: 0, speed: Player.speed() }); showUi(); }
        else close();
      }
    }
    function key(k) {
      if (!on) return false;
      if (pop) { popKey(k); showUi(); return true; }
      if (scrub && mode === 'vod' && k !== 'stop') { scrubKey(k); showUi(); return true; }
      if (k === 'stop') { close(); return true; }
      if (k === 'back' && opts) { setOpts(false); showUi(); return true; }
      if (k === 'back') {
        /* com a barra na tela, o primeiro Voltar só esconde a barra; o segundo sai da tela cheia */
        if (!uiHidden()) { clearTimeout(hideT); el.classList.add('ui-hidden'); return true; }
        close(); return true;
      }
      var wasHidden = uiHidden();
      showUi();
      if (mode === 'live') {
        if (k === 'up' || k === 'chdown') changeChannel(-1);
        else if (k === 'down' || k === 'chup') changeChannel(1);
        else if (k === 'left' || k === 'right') { if (!wasHidden) tbMove(k === 'left' ? -1 : 1); }
        else if (k === 'enter') { if (!wasHidden) tbActivate(); }
        else if (/^\d$/.test(k)) {
          digits = (digits + k).slice(-4);
          var de = q('.pui-digits'); de.textContent = digits; de.classList.remove('hidden');
          clearTimeout(digitT); digitT = setTimeout(jumpDigits, 1500);
        }
        return true;
      }
      /* filmes/séries: ◀ ▶ andam pela barra de opções, OK confirma (com a barra escondida, OK pausa) */
      /* filmes/séries: ▲ ou ▼ barra de tempo (as opções aparecem junto) · ▲ de novo entra nas opções · ▼ desce um nível */
      if (opts) {
        if (k === 'left' || k === 'right') tbMove(k === 'left' ? -1 : 1);
        else if (k === 'enter') tbActivate();
        else if (k === 'down') { setOpts(false); startScrub(); }
        else if (k === 'playpause' || (k === 'play' && Player.isPaused()) || (k === 'pause' && !Player.isPaused())) togglePause();
        else if (k === 'rw') seekBy(-30000);
        else if (k === 'ff') seekBy(30000);
        return true;
      }
      if (k === 'up' || k === 'down') { if (Player.duration()) startScrub(); else setOpts(true); return true; }
      if (k === 'enter' || k === 'playpause' || (k === 'play' && Player.isPaused()) || (k === 'pause' && !Player.isPaused())) togglePause();
      else if (k === 'left') seekBy(-10000);
      else if (k === 'right') seekBy(10000);
      else if (k === 'rw') seekBy(-30000);
      else if (k === 'ff') seekBy(30000);
      return true;
    }
    /* ---- toque (celular/tablet) ---- */
    if (IS_TOUCH) {
      var tsX = 0, tsY = null, tsT = 0, drag = false;
      var trackPct = function (x) { var r = q('.pui-track').getBoundingClientRect(); return Math.max(0, Math.min(1, (x - r.left) / r.width)); };
      el.addEventListener('touchstart', function (e) {
        if (!on || !e.touches.length) return;
        var t0 = e.touches[0];
        tsX = t0.clientX; tsY = t0.clientY; tsT = Date.now();
        if (mode === 'vod' && !uiHidden() && !pop && e.target.closest && e.target.closest('.pui-track')) {
          var dur = Player.duration(); if (!dur) return;
          drag = true; if (!scrub) startScrub();
          scrub.t = Math.min(dur - 3000, trackPct(t0.clientX) * dur); updateBar(); showUi();
          e.preventDefault();
        }
      }, { passive: false });
      el.addEventListener('touchmove', function (e) {
        if (!drag || !scrub || !e.touches.length) return;
        var dur = Player.duration();
        scrub.t = Math.min(dur - 3000, trackPct(e.touches[0].clientX) * dur); updateBar(); showUi();
        e.preventDefault();
      }, { passive: false });
      el.addEventListener('touchend', function (e) {
        if (drag) {
          drag = false; tsY = null;
          if (scrub) { var st = scrub.t; endScrub(); Player.seekTo(st); updateBar(); showUi(); }
          e.preventDefault(); return;
        }
        if (tsY === null || !e.changedTouches.length) return;
        var t1 = e.changedTouches[0], dy = t1.clientY - tsY, dx = t1.clientX - tsX; tsY = null;
        /* ao vivo: deslizar para cima = próximo canal, para baixo = anterior */
        if (on && mode === 'live' && !pop && Math.abs(dy) > 70 && Math.abs(dy) > Math.abs(dx) * 1.5 && Date.now() - tsT < 900) {
          changeChannel(dy < 0 ? 1 : -1);
          e.preventDefault();
        }
      }, { passive: false });
      el.addEventListener('click', function (e) {
        if (!on) return;
        var t = e.target;
        if (pop) {
          var pi = t.closest('.pui-pop-item');
          if (pi) { pop.sel = Array.prototype.indexOf.call(pi.parentNode.children, pi); popKey('enter'); }
          else if (!t.closest('.pui-pop')) { pop = null; paintPop(); }
          showUi(); return;
        }
        if (uiHidden()) { showUi(); return; }
        var ti = t.closest('.pui-tb-item');
        if (ti) { tb.idx = Array.prototype.indexOf.call(ti.parentNode.children, ti); renderToolbar(); tbActivate(); showUi(); return; }
        var tc = t.closest('[data-touch]');
        if (tc) {
          var a = tc.getAttribute('data-touch');
          /* o botão só aparece com a barra na tela: sai direto da tela cheia (no controle, o 1º Voltar esconde a barra) */
          if (a === 'back') { close(); return; }
          if (a === 'pp') togglePause(); else if (a === 'rw') seekBy(-10000); else if (a === 'ff') seekBy(10000);
          showUi(); return;
        }
        if (t.closest('.pui-track')) return;
        clearTimeout(hideT); el.classList.add('ui-hidden');
      });
    }
    function close() {
      var m = mode, opts = o;
      if (m === 'vod') { save(false); Player.stop(); }
      leave(); mode = null; o = null;
      if (!opts) return;
      if (m === 'live') { if (opts.onClose) opts.onClose(opts.idx, opts.vi); }
      else if (opts.onClose) opts.onClose();
    }
    return { active: function () { return on; }, openLive: openLive, openVod: openVod, key: key, event: event };
  })();

  Player.handler = function (ev, data) {
    PlayerUI.event(ev, data);
    if (S.playerEvent) S.playerEvent(ev, data);
  };

  /* ---------- teclas ---------- */
  var KEYMAP = {
    37: 'left', 38: 'up', 39: 'right', 40: 'down', 13: 'enter',
    10009: 'back', 8: 'back', 27: 'back',
    427: 'chup', 428: 'chdown', 33: 'chup', 34: 'chdown',
    415: 'play', 19: 'pause', 10252: 'playpause', 32: 'playpause', 413: 'stop', 417: 'ff', 412: 'rw',
    403: 'red', 404: 'green', 405: 'yellow', 406: 'blue', 70: 'yellow', 82: 'red',
    179: 'playpause', 178: 'stop', 250: 'play'
  };
  /* controles do Android TV: alguns botões só chegam com o nome da tecla */
  var KEYNAMES = { MediaPlayPause: 'playpause', MediaPlay: 'play', MediaPause: 'pause', MediaStop: 'stop', MediaFastForward: 'ff', MediaRewind: 'rw',
    ChannelUp: 'chup', ChannelDown: 'chdown', ColorF0Red: 'red', ColorF1Green: 'green', ColorF2Yellow: 'yellow', ColorF3Blue: 'blue', GoBack: 'back', BrowserBack: 'back' };
  function keyName(c, e) {
    if (c >= 48 && c <= 57) return String(c - 48);
    if (c >= 96 && c <= 105) return String(c - 96);
    return KEYMAP[c] || (e && e.key && KEYNAMES[e.key]) || null;
  }
  function registerKeys() {
    if (!IS_TIZEN) return;
    var names = ['MediaPlayPause', 'MediaPlay', 'MediaPause', 'MediaStop', 'MediaFastForward', 'MediaRewind', 'ChannelUp', 'ChannelDown',
      'ColorF0Red', 'ColorF1Green', 'ColorF2Yellow', 'ColorF3Blue', '0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];
    names.forEach(function (n) { try { tizen.tvinputdevice.registerKey(n); } catch (e) {} });
  }
  function onKey(e) {
    var ae = document.activeElement, c = e.keyCode;
    if (ae && ae.tagName === 'INPUT') {
      /* editando um campo: deixa digitar; OK/cima/baixo/voltar saem do campo */
      if (c === 13 || c === 65376 || c === 65385 || c === 27 || c === 10009 || c === 38 || c === 40) {
        e.preventDefault();
        ae.blur();
        if (ae._onDone) ae._onDone(c);
        if (c === 38) Nav.move('up'); else if (c === 40) Nav.move('down');
      }
      return;
    }
    var k = keyName(c, e);
    if (!k) return;
    e.preventDefault();
    /* OK segurado nas listas: 1,5 s favorita o canal/filme, 5 s edita as categorias (para controles sem botões coloridos) */
    if (k === 'enter' && (hold || holdKind())) {
      if (!hold) startHold(holdKind());
      return;
    }
    doKey(k, e.repeat);
  }
  var hold = null;
  function holdKind() {
    if (Loading.active || PinPad.active || PlayerUI.active() || Dialog.active || !S.keyHandler) return null;
    var cur = Nav.current(); if (!cur) return null;
    var hf = Store.settings().holdFav; hf = hf === undefined ? 1500 : hf;
    var inCats = cur.parentNode && cur.parentNode.parentNode && cur.parentNode.parentNode.classList &&
        cur.parentNode.parentNode.classList.contains('col-cats') && screenEl.querySelector('.hint[data-k=red]');
    if (inCats && !cur.parentNode.classList.contains('editing')) {
      return { ms: 5000, key: 'red', tip: tr('Continue segurando OK para editar as categorias') };
    }
    /* dentro da edição (sem estar movendo): segurar OK oculta/mostra a categoria */
    if (!hf) return null;
    if (inCats && !cur.parentNode.querySelector('.moving')) {
      return { ms: hf, key: 'yellow', tip: tr('Continue segurando OK para ocultar ou mostrar') };
    }
    if ((cur._ch || cur._item) && screenEl.querySelector('.hint[data-k=yellow]')) {
      return { ms: hf, key: 'yellow', tip: tr('Continue segurando OK para favoritar') };
    }
    return null;
  }
  function startHold(kind) {
    var hd = hold = { kind: kind, done: false, tip: false };
    hd.tipT = setTimeout(function () { hd.tip = true; toast(kind.tip, kind.ms); }, Math.min(1000, kind.ms / 3));
    hd.doT = setTimeout(function () {
      hd.done = true;
      document.getElementById('toast').classList.add('hidden');
      doKey(kind.key, false);
    }, kind.ms);
    /* segurança: se o controle não mandar o "soltou", libera depois de um tempo */
    hd.safeT = setTimeout(function () { if (hold === hd) endHold(false); }, kind.ms + 6000);
  }
  function endHold(fire) {
    var hd = hold; if (!hd) return;
    hold = null;
    clearTimeout(hd.tipT); clearTimeout(hd.doT); clearTimeout(hd.safeT);
    if (hd.done) return;
    if (hd.tip) document.getElementById('toast').classList.add('hidden');
    if (fire) doKey('enter', false);
  }
  document.addEventListener('keyup', function (e) {
    if (!hold) return;
    if (keyName(e.keyCode, e) === 'enter') { e.preventDefault(); endHold(true); }
  });
  function doKey(k, repeat) {
    if (k === 'back') {
      var now = Date.now();
      if (repeat || now - (S.lastBack || 0) < 350) return;
      S.lastBack = now;
    }
    if (Loading.active) { if (k === 'back') { S.token++; Loading.hide(); } return; }
    if (PinPad.active) { PinPad.key(k); return; }
    if (PlayerUI.active()) { PlayerUI.key(k); return; }
    if (Dialog.active) {
      if (k === 'back') Dialog.close();
      else if (k === 'enter') Nav.enter();
      else if (k === 'left' || k === 'right' || k === 'up' || k === 'down') Nav.move(k);
      return;
    }
    if (S.keyHandler && S.keyHandler(k)) return;
    if (k === 'left' || k === 'right' || k === 'up' || k === 'down') Nav.move(k);
    else if (k === 'enter') Nav.enter();
    else if (k === 'back') back();
  }
  document.addEventListener('keydown', onKey);
  /* Android: o botão Voltar do controle/celular não chega como tecla; vem pelo plugin App */
  if (Native && Native.app) {
    try {
      Native.app.addListener('backButton', function () {
        var ae = document.activeElement;
        if (ae && ae.tagName === 'INPUT') { ae.blur(); if (ae._onDone) ae._onDone(27); return; }
        doKey('back', false);
      });
    } catch (e) {}
  }
  /* clique do mouse (útil no PC) */
  screenEl.addEventListener('click', function (e) {
    var t = e.target.closest ? e.target.closest('.focusable') : null;
    if (!t) return;
    Nav.focus(t, true);
    if (t.tagName === 'INPUT') t.focus(); else if (t._onEnter) t._onEnter(t);
  });
  document.getElementById('dialog').addEventListener('click', function (e) {
    var t = e.target.closest ? e.target.closest('.focusable') : null;
    if (t && t._onEnter) t._onEnter(t);
  });

  /* ao sair do app (trocar de fonte, Home etc.) o conteúdo protegido volta a ficar bloqueado */
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) {
      if (S.unlocked) { lockSession(); S.relockPending = true; }
    } else if (S.relockPending) {
      S.relockPending = false;
      if (!PlayerUI.active() && !PinPad.active && !Dialog.active && S.current) render();
    }
  });

  /* ---------- escala para caber na tela ---------- */
  function fit() {
    var s = Math.min(window.innerWidth / 1920, window.innerHeight / 1080);
    App.scale = s;
    appEl.style.transform = 'translate(' + Math.round((window.innerWidth - 1920 * s) / 2) + 'px,' + Math.round((window.innerHeight - 1080 * s) / 2) + 'px) scale(' + s + ')';
    if (Player.refresh) Player.refresh();
  }

  /* ---------- início ---------- */
  function init() {
    fit();
    window.addEventListener('resize', fit);
    /* celular: a tela gira e as barras somem depois de abrir; refaz o encaixe */
    window.addEventListener('orientationchange', function () { setTimeout(fit, 300); });
    if (window.visualViewport) window.visualViewport.addEventListener('resize', fit);
    [200, 600, 1500].forEach(function (ms) { setTimeout(fit, ms); });
    if (Native && Native.app) { try { Native.app.addListener('resume', function () { setTimeout(fit, 300); }); } catch (e) {} }
    registerKeys();
    applyKeyboard();
    Nav.setRoot(screenEl);
    applyTheme();
    /* abre a lista padrão; sem padrão (ou se ela foi apagada), a última usada */
    /* "Ao abrir o app": '' = última lista usada, '__select' = tela Minhas listas, ou o id de uma lista */
    var profiles = Store.profiles(), defId = Store.get('startList', ''), lastId = Store.get('lastProfile'), lp = null, lpDef = null, ro = null;
    profiles.forEach(function (p) { if (p.id === lastId) lp = p; if (defId && p.id === defId) lpDef = p; });
    try { ro = JSON.parse(sessionStorage.getItem('dtv_reopen') || 'null'); sessionStorage.removeItem('dtv_reopen'); } catch (e) {}
    /* recarga interna (ex.: troca de idioma) sempre volta para a lista em uso */
    if (!ro) { if (lpDef) lp = lpDef; else if (defId === '__select') lp = null; }
    if (ro && ro.p === 'demo') lp = { id: 'demo', type: 'demo', name: tr('Demonstração') };
    if (ro && lp) S.reopen = ro.s;
    S.current = { name: 'profiles', params: {} };
    render();
    if (lp) openProfile(lp);
  }
  init();
})();
