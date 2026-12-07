/* Navegação por controle remoto (setas) entre elementos .focusable */
var Nav = (function () {
  var root = null, cur = null;

  function visible(el) { return !!(el && el.offsetParent !== null); }
  function zoneOf(el) { return el && el.closest ? el.closest('[data-zone]') : null; }
  function scrollParent(el) {
    var p = el.parentNode;
    while (p && p.nodeType === 1) {
      if (p.classList.contains('scroll') || p.classList.contains('scroll-x')) return p;
      p = p.parentNode;
    }
    return null;
  }
  function scrollTo(el) {
    if (!el) return;
    var sc = scrollParent(el); if (!sc) return;
    var s = App.scale || 1, er = el.getBoundingClientRect(), sr = sc.getBoundingClientRect(), m = 30 * s;
    /* primeira linha de uma seção das Configurações: mostra também o título da seção */
    var fr = el.closest ? el.closest('.frow') : null, hd = fr && fr.previousElementSibling;
    if (hd && hd.classList.contains('form-section')) {
      var hr = hd.getBoundingClientRect();
      er = { top: hr.top, bottom: er.bottom, left: er.left, right: er.right };
    }
    if (sc.classList.contains('scroll-x')) {
      if (er.left < sr.left + m) sc.scrollLeft -= (sr.left + m - er.left) / s;
      else if (er.right > sr.right - m) sc.scrollLeft += (er.right - sr.right + m) / s;
    } else {
      if (er.top < sr.top + m) sc.scrollTop -= (sr.top + m - er.top) / s;
      else if (er.bottom > sr.bottom - m) sc.scrollTop += (er.bottom - sr.bottom + m) / s;
    }
  }
  function focus(el, noScroll) {
    if (!el) return;
    if (cur && cur !== el) cur.classList.remove('focused');
    cur = el;
    el.classList.add('focused');
    var z = zoneOf(el); if (z) z._last = el;
    if (!noScroll) scrollTo(el);
    var p = el.parentNode;
    if (p && p._more) {
      var c = 0, s = el.nextElementSibling;
      while (s && c < 15) { s = s.nextElementSibling; c++; }
      if (c < 15) p._more();
    }
    if (el._onFocus) el._onFocus(el);
  }
  function step(el, fwd) {
    var s = fwd ? el.nextElementSibling : el.previousElementSibling;
    while (s && !(s.classList.contains('focusable') && visible(s))) s = fwd ? s.nextElementSibling : s.previousElementSibling;
    return s;
  }
  function inForm(el) {
    for (var p = el; p && p !== document.body; p = p.parentNode) if (p.getAttribute && p.getAttribute('data-zone') === 'form') return true;
    return false;
  }
  function best(dir) {
    var els = root.querySelectorAll('.focusable'), cr = cur.getBoundingClientRect();
    var cx = cr.left + cr.width / 2, cy = cr.top + cr.height / 2, b = null, bs = Infinity, cands = [];
    for (var i = 0; i < els.length; i++) {
      var e = els[i];
      if (e === cur || !visible(e)) continue;
      var r = e.getBoundingClientRect();
      if (!r.width && !r.height) continue;
      var ex = r.left + r.width / 2, ey = r.top + r.height / 2, pri, sec, ov;
      if (dir === 'left' || dir === 'right') {
        if (dir === 'left' ? !(ex < cx - 1 && r.left < cr.left) : !(ex > cx + 1 && r.right > cr.right)) continue;
        pri = dir === 'left' ? Math.max(0, cr.left - r.right) : Math.max(0, r.left - cr.right);
        ov = Math.min(r.bottom, cr.bottom) - Math.max(r.top, cr.top);
        sec = (ov > 0 ? 0 : Math.abs(ey - cy)) + Math.abs(ey - cy) * 0.05;
      } else {
        if (dir === 'up' ? !(ey < cy - 1 && r.top < cr.top) : !(ey > cy + 1 && r.bottom > cr.bottom)) continue;
        pri = dir === 'up' ? Math.max(0, cr.top - r.bottom) : Math.max(0, r.top - cr.bottom);
        ov = Math.min(r.right, cr.right) - Math.max(r.left, cr.left);
        sec = (ov > 0 ? 0 : Math.abs(ex - cx)) + Math.abs(ex - cx) * 0.05;
      }
      var sc = pri + sec * 2;
      if (sc < bs) { bs = sc; b = e; }
      cands.push({ e: e, pri: pri, sec: sec, left: r.left });
    }
    /* telas de formulário (configurações): ▲▼ vão sempre para a linha seguinte,
       e dentro dela para o primeiro botão (o da esquerda) */
    if ((dir === 'up' || dir === 'down') && cands.length && inForm(cur)) {
      var mp = Infinity, k;
      for (k = 0; k < cands.length; k++) if (cands[k].pri < mp) mp = cands[k].pri;
      var bl = Infinity;
      for (k = 0; k < cands.length; k++) if (cands[k].pri <= mp + 16 && cands[k].left < bl) { bl = cands[k].left; b = cands[k].e; }
    }
    return b;
  }
  function first() {
    var els = root.querySelectorAll('.focusable');
    for (var i = 0; i < els.length; i++) if (visible(els[i])) return els[i];
    return null;
  }
  function move(dir) {
    if (!root) return false;
    if (!cur || !root.contains(cur) || !visible(cur)) { var f = first(); if (f) focus(f); return !!f; }
    var z = zoneOf(cur), type = z ? z.getAttribute('data-zone') : '';
    if ((type === 'list' && (dir === 'up' || dir === 'down')) || (type === 'row' && (dir === 'left' || dir === 'right'))) {
      var s = step(cur, dir === 'down' || dir === 'right');
      if (s) { focus(s); return true; }
      /* no fim de uma lista vertical, para baixo não sai da lista */
      if (type === 'list' && dir === 'down') return false;
    }
    var b = best(dir);
    if (!b) return false;
    var bz = zoneOf(b);
    if (bz && bz !== z && bz._last && bz._last !== b && root.contains(bz._last) && visible(bz._last)) b = bz._last;
    focus(b);
    return true;
  }
  function enter() {
    if (!cur || !root || !root.contains(cur)) return;
    if (cur._onEnter) cur._onEnter(cur);
    else if (cur.tagName === 'INPUT') cur.focus();
  }
  return {
    setRoot: function (r) { root = r; },
    focus: focus,
    move: move,
    enter: enter,
    current: function () { return cur && root && root.contains(cur) ? cur : null; },
    scrollTo: scrollTo
  };
})();
