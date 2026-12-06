/* Ambiente e armazenamento local (localStorage) */
var IS_TIZEN = (typeof tizen !== 'undefined');
/* app Android (Capacitor): o player é o ExoPlayer nativo, por baixo da página */
var IS_ANDROID = !IS_TIZEN && !!(window.androidBridge || (window.Capacitor && window.Capacitor.getPlatform && window.Capacitor.getPlatform() === 'android'));
var Native = null;
if (IS_ANDROID && window.Capacitor && window.Capacitor.registerPlugin) {
  try {
    Native = {
      player: window.Capacitor.registerPlugin('DtvPlayer'),
      app: window.Capacitor.registerPlugin('App'),
      fs: window.Capacitor.registerPlugin('Filesystem')
    };
  } catch (e) { Native = null; }
}
/* tela de toque (celular/tablet): ativa os controles por toque. Na TV Samsung e no Android TV não há toque. */
var IS_TOUCH = !IS_TIZEN && (('ontouchstart' in window) || (navigator.maxTouchPoints > 0));
/* no Android a página usa a largura real da tela; o app escala o layout 1920x1080 para caber */
if (IS_ANDROID) {
  try { var vpm = document.querySelector('meta[name=viewport]'); if (vpm) vpm.setAttribute('content', 'width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no'); } catch (e) {}
}
/* algumas TVs Android dizem ter tela de toque: pergunta ao Android se é TV e, se for, desliga o modo toque */
if (Native && Native.player && Native.player.info) {
  try {
    Native.player.info().then(function (r) {
      if (r && r.tv) { IS_TOUCH = false; document.documentElement.classList.remove('touch'); }
    }, function () {});
  } catch (e) {}
}
var App = { scale: 1 };

var Store = (function () {
  var P = 'cp_';
  function get(k, d) {
    try { var v = localStorage.getItem(P + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; }
  }
  function set(k, v) {
    try { localStorage.setItem(P + k, JSON.stringify(v)); } catch (e) {}
  }
  function sameProfile(a, b) {
    return a.type === b.type && (a.server || '') === (b.server || '') && (a.user || '') === (b.user || '') && (a.url || '') === (b.url || '');
  }
  var S = {
    get: get,
    set: set,
    profiles: function () {
      var list = get('profiles', []);
      var changed = false;
      (window.PRESET_PROFILES || []).forEach(function (p, i) {
        if (!p || !(p.server || p.url)) return;
        for (var j = 0; j < list.length; j++) if (sameProfile(list[j], p)) return;
        var c = JSON.parse(JSON.stringify(p));
        c.id = 'preset' + i + '_' + Date.now();
        list.push(c); changed = true;
      });
      if (changed) set('profiles', list);
      return list;
    },
    saveProfiles: function (l) { set('profiles', l); },
    settings: function () {
      var s = get('settings', {});
      if (!s.liveFormat) s.liveFormat = 'ts';
      return s;
    },
    saveSettings: function (s) { set('settings', s); },
    favs: function (pid, kind) { return get('fav_' + pid + '_' + kind, []); },
    isFav: function (pid, kind, id) { return S.favs(pid, kind).indexOf(String(id)) >= 0; },
    toggleFav: function (pid, kind, id) {
      var f = S.favs(pid, kind); id = String(id);
      var i = f.indexOf(id);
      if (i >= 0) f.splice(i, 1); else f.unshift(id);
      set('fav_' + pid + '_' + kind, f);
      return i < 0;
    },
    progress: function (pid) { return get('prog_' + pid, {}); },
    getProgress: function (pid, key) { return S.progress(pid)[key] || null; },
    setProgress: function (pid, key, data) {
      var p = S.progress(pid);
      if (data === null) delete p[key]; else p[key] = data;
      var keys = Object.keys(p);
      if (keys.length > 300) {
        keys.sort(function (a, b) { return (p[a].t || 0) - (p[b].t || 0); });
        for (var i = 0; i < keys.length - 300; i++) delete p[keys[i]];
      }
      set('prog_' + pid, p);
    },
    clearProgress: function (pid) { set('prog_' + pid, {}); },
    /* controle parental (vale para todas as listas deste aparelho) */
    parental: function () {
      var p = get('parental', null);
      if (!p) p = { pin: '', lockWords: ['XXX', 'ADULTO', '+18'], hideWords: [] };
      if (!p.lockWords) p.lockWords = [];
      if (!p.hideWords) p.hideWords = [];
      return p;
    },
    saveParental: function (p) { set('parental', p); }
  };
  return S;
})();
