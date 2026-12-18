/* Player: usa o AVPlay da Samsung na TV, o ExoPlayer nativo no app Android e o <video> (com hls.js) no PC. */
var Player = (function () {
  var av = (typeof webapis !== 'undefined' && webapis.avplay) ? webapis.avplay : null;
  var video = document.getElementById('html-player');
  var obj = document.getElementById('av-player');
  var hls = null, hlsWaiting = null, url = null, paused = false;
  var rect = { x: 0, y: 0, w: 1920, h: 1080 }, useAspect = false;
  /* formato da tela (só na tela cheia): original | fill | 16:9 | 21:9 | 4:3 */
  function aspectMode() { return (typeof Store !== 'undefined' && Store.settings().aspect) || 'original'; }
  function aspectRect(r, mode) {
    var ratio = mode === '16:9' ? 16 / 9 : mode === '21:9' ? 21 / 9 : mode === '4:3' ? 4 / 3 : 0;
    if (!ratio) return r;
    var w = r.w, h = Math.round(r.w / ratio);
    if (h > r.h) { h = r.h; w = Math.round(r.h * ratio); }
    return { x: r.x + Math.round((r.w - w) / 2), y: r.y + Math.round((r.h - h) / 2), w: w, h: h };
  }
  /* Android: ExoPlayer (plugin DtvPlayer). As chamadas são assíncronas; posição, duração e faixas chegam por eventos. */
  var nat = (!av && typeof Native !== 'undefined' && Native && Native.player) ? Native.player : null;
  var gen = 0, ns = { pos: 0, dur: 0, tracks: null };
  function noop() {}
  var api = { handler: null, native: !!(av || nat) };

  /* ---------- faixas de áudio e legendas (vêm de dentro do vídeo) ---------- */
  var LANG_NAMES = {
    pt: 'Português', por: 'Português', pob: 'Português (BR)', 'pt-br': 'Português (BR)', 'pt-pt': 'Português (PT)',
    en: 'English', eng: 'English', es: 'Español', spa: 'Español', fr: 'Français', fre: 'Français', fra: 'Français',
    de: 'Deutsch', ger: 'Deutsch', deu: 'Deutsch', it: 'Italiano', ita: 'Italiano', ja: '日本語', jpn: '日本語',
    ko: '한국어', kor: '한국어', zh: '中文', chi: '中文', zho: '中文', ru: 'Русский', rus: 'Русский', ar: 'العربية', ara: 'العربية',
    hi: 'हिन्दी', hin: 'हिन्दी', bn: 'বাংলা', ben: 'বাংলা', id: 'Bahasa Indonesia', ind: 'Bahasa Indonesia', tr: 'Türkçe', tur: 'Türkçe',
    nl: 'Nederlands', dut: 'Nederlands', nld: 'Nederlands', pl: 'Polski', pol: 'Polski', sv: 'Svenska', swe: 'Svenska',
    da: 'Dansk', dan: 'Dansk', no: 'Norsk', nor: 'Norsk', fi: 'Suomi', fin: 'Suomi', el: 'Ελληνικά', gre: 'Ελληνικά', ell: 'Ελληνικά',
    he: 'עברית', heb: 'עברית', cs: 'Čeština', cze: 'Čeština', ces: 'Čeština', hu: 'Magyar', hun: 'Magyar', ro: 'Română', rum: 'Română', ron: 'Română',
    uk: 'Українська', ukr: 'Українська', th: 'ไทย', tha: 'ไทย', vi: 'Tiếng Việt', vie: 'Tiếng Việt'
  };
  /* código de idioma "normalizado" (pt, en...) para comparar preferências */
  var LANG_BASE = { por: 'pt', pob: 'pt', eng: 'en', spa: 'es', fre: 'fr', fra: 'fr', ger: 'de', deu: 'de', ita: 'it', jpn: 'ja', kor: 'ko',
    chi: 'zh', zho: 'zh', rus: 'ru', ara: 'ar', hin: 'hi', ben: 'bn', ind: 'id', tur: 'tr', dut: 'nl', nld: 'nl', pol: 'pl', swe: 'sv',
    dan: 'da', nor: 'no', fin: 'fi', gre: 'el', ell: 'el', heb: 'he', cze: 'cs', ces: 'cs', hun: 'hu', rum: 'ro', ron: 'ro', ukr: 'uk', tha: 'th', vie: 'vi' };
  function normLang(c) {
    c = String(c || '').toLowerCase().replace('_', '-');
    if (!c || c === 'und' || c === 'unknown' || c === 'null') return '';
    var b = c.split('-')[0];
    return LANG_BASE[b] || b;
  }
  function langLabel(c) {
    var k = String(c || '').toLowerCase().replace('_', '-');
    return LANG_NAMES[k] || LANG_NAMES[k.split('-')[0]] || (k && k !== 'und' ? k.toUpperCase() : '');
  }
  function T(s, a) { return typeof tr === 'function' ? tr(s, a) : s.replace('{0}', a); }
  /* monta o texto de cada faixa: idioma + nome + canais (5.1) */
  function labelTracks(list, isAudio) {
    list.forEach(function (t, i) {
      var parts = [], l = langLabel(t.lang);
      if (l) parts.push(l);
      if (t.name && t.name !== l && !/^(und|track ?\d*)$/i.test(t.name)) parts.push(t.name);
      if (isAudio && t.ch) { var n = parseInt(t.ch, 10); if (n === 6) parts.push('5.1'); else if (n === 8) parts.push('7.1'); else if (n === 1) parts.push('Mono'); }
      if (!isAudio && t.forced) parts.push('(forced)');
      t.label = parts.length ? parts.join(' · ') : T('Faixa {0}', i + 1);
    });
    /* nomes repetidos ganham número */
    var seen = {};
    list.forEach(function (t) { seen[t.label] = (seen[t.label] || 0) + 1; });
    var cnt = {};
    list.forEach(function (t) { if (seen[t.label] > 1) { cnt[t.label] = (cnt[t.label] || 0) + 1; t.label += ' ' + cnt[t.label]; } });
    return list;
  }
  var trk = { audio: [], text: [], a: 0, t: -1, prefDone: false };
  function parseExtra(x) { if (!x) return {}; if (typeof x === 'object') return x; try { return JSON.parse(x); } catch (e) { return {}; } }
  function readTracks() {
    var audio = [], text = [], a = trk.a, t = trk.t;
    if (av) {
      var info = [];
      try { info = av.getTotalTrackInfo() || []; } catch (e) {}
      for (var i = 0; i < info.length; i++) {
        var it = info[i], ex = parseExtra(it.extra_info);
        var lang = ex.language || ex.track_lang || ex.lang || '';
        if (it.type === 'AUDIO') audio.push({ id: it.index, lang: lang, name: ex.track_name || ex.name || '', ch: ex.channels || ex.audio_channels || '' });
        else if (it.type === 'TEXT') text.push({ id: it.index, lang: lang, name: ex.track_name || ex.name || '', forced: ex.forced === '1' || ex.forced === true });
      }
      try {
        var cur = av.getCurrentStreamInfo() || [];
        for (var j = 0; j < cur.length; j++) if (cur[j].type === 'AUDIO') for (var k = 0; k < audio.length; k++) if (audio[k].id === cur[j].index) a = k;
      } catch (e) {}
    } else if (nat) {
      var d = ns.tracks || {};
      (d.audio || []).forEach(function (x) { audio.push({ id: x.id, lang: x.lang, name: x.name, ch: x.ch }); });
      (d.text || []).forEach(function (x) { text.push({ id: x.id, lang: x.lang, name: x.name, forced: !!x.forced }); });
      if (d.a >= 0) a = d.a;
      t = d.t >= 0 ? d.t : -1;
    } else if (hls) {
      (hls.audioTracks || []).forEach(function (x, i) { audio.push({ id: i, lang: x.lang, name: x.name }); });
      (hls.subtitleTracks || []).forEach(function (x, i) { text.push({ id: i, lang: x.lang, name: x.name, forced: !!x.forced }); });
      if (hls.audioTrack >= 0) a = hls.audioTrack;
      t = hls.subtitleTrack;
    } else {
      var at = video.audioTracks;
      if (at) for (var m = 0; m < at.length; m++) { audio.push({ id: m, lang: at[m].language, name: at[m].label }); if (at[m].enabled) a = m; }
      var tt = video.textTracks, ton = -1;
      if (tt) for (var n = 0; n < tt.length; n++) {
        if (tt[n].kind !== 'subtitles' && tt[n].kind !== 'captions') continue;
        if (tt[n].mode === 'showing' || tt[n].mode === 'hidden') ton = text.length;
        text.push({ id: n, lang: tt[n].language, name: tt[n].label });
      }
      t = ton;
    }
    trk.audio = labelTracks(audio, true); trk.text = labelTracks(text, false);
    trk.a = Math.min(a, Math.max(0, audio.length - 1)); trk.t = t < text.length ? t : -1;
  }
  function selectAudio(i, save) {
    var x = trk.audio[i]; if (!x) return;
    if (av) { try { av.setSelectTrack('AUDIO', x.id); } catch (e) {} }
    else if (nat) nat.selectAudio({ id: x.id }).catch(noop);
    else if (hls) hls.audioTrack = x.id;
    else if (video.audioTracks) for (var k = 0; k < video.audioTracks.length; k++) video.audioTracks[k].enabled = (k === x.id);
    trk.a = i;
    if (save) { var st = Store.settings(); st.audioLang = normLang(x.lang) || ''; Store.saveSettings(st); }
  }
  /* i = -1 desliga a legenda */
  function selectText(i, save) {
    var x = trk.text[i];
    if (av) {
      if (x) { try { av.setSelectTrack('TEXT', x.id); } catch (e) {} try { av.setSilentSubtitle(false); } catch (e) {} }
      else { try { av.setSilentSubtitle(true); } catch (e) {} }
    } else if (nat) { nat.selectText({ id: x ? x.id : -1 }).catch(noop); }
    else if (hls) { hls.subtitleDisplay = false; hls.subtitleTrack = x ? x.id : -1; }
    else if (video.textTracks) for (var k = 0; k < video.textTracks.length; k++) video.textTracks[k].mode = (x && k === x.id) ? 'hidden' : 'disabled';
    trk.t = x ? i : -1;
    if (!x) emit('subtitle', null);
    if (save) { var st = Store.settings(); st.subLang = x ? (normLang(x.lang) || 'on') : 'off'; Store.saveSettings(st); }
  }
  /* aplica o idioma de áudio/legenda escolhido da última vez (uma vez por vídeo) */
  function applyPrefs() {
    if (trk.prefDone || (!trk.audio.length && !trk.text.length)) return;
    trk.prefDone = true;
    var st = Store.settings(), i;
    if (st.audioLang && trk.audio.length > 1) for (i = 0; i < trk.audio.length; i++) if (normLang(trk.audio[i].lang) === st.audioLang) { if (i !== trk.a) selectAudio(i, false); break; }
    if (trk.text.length) {
      var want = -1;
      if (st.subLang && st.subLang !== 'off') {
        for (i = 0; i < trk.text.length; i++) if (normLang(trk.text[i].lang) === st.subLang) { want = i; break; }
        if (want < 0 && st.subLang === 'on') want = 0;
      }
      selectText(want, false);
    }
  }
  var trkT = null;
  function tracksChanged() {
    clearTimeout(trkT);
    trkT = setTimeout(function () { if (!url) return; readTracks(); applyPrefs(); emit('tracks'); }, 300);
  }

  /* predefinições de buffer (segundos): início do canal / recarga quando a conexão oscila.
     O AVPlay exige no mínimo 4 s. 'auto' = padrão da TV (cerca de 10 s). */
  var BUFFER_PRESETS = {
    auto: null,
    small: { play: 4, resume: 8 },
    medium: { play: 6, resume: 15 },
    large: { play: 10, resume: 25 },
    xlarge: { play: 15, resume: 40 }
  };
  function bufferPreset() {
    var b = (typeof Store !== 'undefined' && Store.settings().buffer) || 'auto';
    return BUFFER_PRESETS[b] || null;
  }

  /* ---------- vigia: recarrega sozinho quando trava ou dá erro ---------- */
  var curOpts = {}, retries = 0, retryT = null, lastMs = -1, lastProg = 0, playingSince = 0, started = false;
  var MAX_RETRY = 3;
  function autoOn() { return typeof Store === 'undefined' || Store.settings().autoReconnect !== false; }
  function reload(reason) {
    var u = url; if (!u) return;
    var pos = curOpts.live ? 0 : (lastMs > 0 ? lastMs : (curOpts.startAt || 0));
    playInternal(u, { live: curOpts.live, startAt: pos });
  }
  /* agenda uma nova tentativa; devolve false se já esgotou */
  function retry() {
    if (!autoOn() || retries >= MAX_RETRY) return false;
    retries++;
    clearTimeout(retryT);
    var u = url, wait = 1000 * Math.pow(2, retries);
    if (api.handler) { try { api.handler('reconnecting', { n: retries, max: MAX_RETRY }); } catch (e) {} }
    retryT = setTimeout(function () { retryT = null; if (url === u) reload(); }, wait);
    return true;
  }
  setInterval(function () {
    if (!url || retryT) return;
    var now = Date.now();
    if (paused || document.hidden) { lastProg = now; return; }
    /* sem avançar: 20 s para abrir, depois 12 s (ao vivo) ou 25 s (filmes/séries) */
    var limit = !started ? 20000 : (curOpts.live ? 12000 : 25000);
    if (now - lastProg > limit) { lastProg = now; if (!retry()) emitRaw('error', 'stall'); }
  }, 2000);

  /* ---------- velocidade (só filmes/séries; ao vivo é sempre 1x) ---------- */
  var SPEEDS = [1, 1.25, 1.5, 1.75, 2, 3, 4, 5], speed = 1;
  /* manda a velocidade atual para o player; devolve false se ele recusar */
  function applySpeed() {
    try {
      if (av) av.setSpeed(speed);
      else if (nat) nat.setSpeed({ speed: speed }).catch(noop);
      else { video.defaultPlaybackRate = speed; video.playbackRate = speed; }
      return true;
    } catch (e) { return false; }
  }
  function setSpeed(s) {
    if (!url || curOpts.live || SPEEDS.indexOf(s) < 0) return false;
    var old = speed;
    speed = s;
    if (applySpeed()) return true;
    speed = old; applySpeed();
    return false;
  }

  function emit(ev, data) {
    if (ev === 'time') {
      if (Math.abs(data - lastMs) > 200) { lastMs = data; lastProg = Date.now(); if (!started) { started = true; playingSince = lastProg; } }
      if (started && retries && Date.now() - playingSince > 15000) retries = 0;
    } else if (ev === 'playing') { lastProg = Date.now(); }
    else if (ev === 'error' && url && retry()) return;
    emitRaw(ev, data);
  }
  function emitRaw(ev, data) {
    if (api.handler) { try { api.handler(ev, data); } catch (e) { if (window.console) console.error(e); } }
  }

  /* corte da borda de baixo (% da altura do vídeo): esconde a faixa verde de alguns arquivos, sem ampliar */
  function cropPct() { return (typeof Store !== 'undefined' && +Store.settings().cropBottom) || 0; }
  function applyCropHtml() {
    var pct = cropPct();
    if (!pct || !url || av || nat) { video.style.clipPath = ''; video.style.webkitClipPath = ''; return; }
    var eh = video.clientHeight, ew = video.clientWidth, vw = video.videoWidth, vh = video.videoHeight;
    if (!eh || !ew) return;
    /* com "contain" a imagem pode não ocupar a caixa toda: corta a partir do fim da imagem */
    var ch = eh, fit = (video.style.objectFit || '').indexOf('fill') < 0;
    if (fit && vw && vh) ch = Math.min(eh, ew * vh / vw);
    var bottom = (eh - ch) / 2 + ch * pct / 100;
    var cp = 'inset(0 0 ' + bottom.toFixed(1) + 'px 0)';
    video.style.clipPath = cp; video.style.webkitClipPath = cp;
  }
  function applyCrop() {
    if (nat) nat.setCrop({ pct: cropPct() }).catch(noop);
    else applyCropHtml();
  }
  /* rect em coordenadas do app (base 1920x1080) */
  function applyRect() {
    var mode = useAspect ? aspectMode() : 'original';
    var r = aspectRect(rect, mode);
    var st = 'display:block;left:' + r.x + 'px;top:' + r.y + 'px;width:' + r.w + 'px;height:' + r.h + 'px;';
    if (av) {
      obj.setAttribute('style', st);
      /* original: respeita a proporção do vídeo; demais: estica para a área escolhida */
      var dm = mode === 'original' ? 'PLAYER_DISPLAY_MODE_AUTO_ASPECT_RATIO' : 'PLAYER_DISPLAY_MODE_FULL_SCREEN';
      try { av.setDisplayMethod(dm); } catch (e) { try { av.setDisplayMethod('PLAYER_DISPLAY_MODE_LETTER_BOX'); } catch (e2) {} }
      try {
        var app = document.getElementById('app').getBoundingClientRect();
        var s = app.width / 1920, k = 1920 / window.innerWidth;
        av.setDisplayRect(Math.round((app.left + r.x * s) * k), Math.round((app.top + r.y * s) * k), Math.round(r.w * s * k), Math.round(r.h * s * k));
      } catch (e) {}
    } else if (nat) {
      /* a página é transparente onde o vídeo aparece; o ExoPlayer fica por baixo, em pixels da tela */
      try {
        var ar = document.getElementById('app').getBoundingClientRect();
        var sc = ar.width / 1920, dp = window.devicePixelRatio || 1;
        nat.setRect({ x: Math.round((ar.left + r.x * sc) * dp), y: Math.round((ar.top + r.y * sc) * dp),
          w: Math.round(r.w * sc * dp), h: Math.round(r.h * sc * dp), fill: mode !== 'original' }).catch(noop);
      } catch (e) {}
    } else {
      video.setAttribute('style', st + 'object-fit:' + (mode === 'original' ? 'contain' : 'fill') + ';');
      applyCropHtml();
    }
  }
  /* full = true na tela cheia (aplica o formato escolhido) */
  function setRect(r, full) { rect = r; useAspect = !!full; if (url) applyRect(); }
  function setAspect(m) {
    var st = Store.settings(); st.aspect = m; Store.saveSettings(st);
    if (url) applyRect();
  }

  function loadHls(cb) {
    if (window.Hls) return cb();
    if (hlsWaiting) { hlsWaiting.push(cb); return; }
    hlsWaiting = [cb];
    var s = document.createElement('script');
    s.src = 'https://cdn.jsdelivr.net/npm/hls.js@1/dist/hls.min.js';
    s.onload = function () { var l = hlsWaiting; hlsWaiting = null; l.forEach(function (f) { f(); }); };
    s.onerror = function () { var l = hlsWaiting; hlsWaiting = null; l.forEach(function (f) { f(); }); };
    document.head.appendChild(s);
  }

  /* opts.speed: continua na mesma velocidade (ex.: próximo episódio) */
  function play(u, opts) {
    retries = 0;
    speed = opts && !opts.live && SPEEDS.indexOf(opts.speed) >= 0 ? opts.speed : 1;
    playInternal(u, opts);
  }
  function playInternal(u, opts) {
    opts = opts || {};
    stop(true);
    url = u; paused = false; curOpts = opts;
    started = false; lastMs = -1; lastProg = Date.now(); playingSince = 0;
    emit('buffering', true);
    if (av) playNative(u, opts); else if (nat) playNat(u, opts); else playHtml(u, opts);
  }

  function playNative(u, opts) {
    try {
      av.open(u);
      av.setListener({
        onbufferingstart: function () { emit('buffering', true); },
        onbufferingprogress: function () {},
        onbufferingcomplete: function () { emit('buffering', false); },
        oncurrentplaytime: function (ms) { emit('time', ms); },
        onstreamcompleted: function () { emit('ended'); },
        onerror: function (e) { emit('error', e); },
        onevent: function () {},
        onsubtitlechange: function (dur, text) { if (trk.t >= 0) emit('subtitle', { text: text, dur: dur }); },
        ondrmevent: function () {}
      });
      applyRect();
      /* buffer: só pode ser definido no estado IDLE (depois do open e antes do prepare) */
      var bp = bufferPreset();
      if (bp) {
        try { av.setBufferingParam('PLAYER_BUFFER_FOR_PLAY', 'PLAYER_BUFFER_SIZE_IN_SECOND', bp.play); } catch (e) {}
        try { av.setBufferingParam('PLAYER_BUFFER_FOR_RESUME', 'PLAYER_BUFFER_SIZE_IN_SECOND', bp.resume); } catch (e) {}
      }
      av.prepareAsync(function () {
        if (url !== u) return;
        /* a velocidade entra depois do pulo inicial: fora de 1x o AVPlay ignora o seekTo */
        var withSpeed = function () { if (url === u && speed !== 1) applySpeed(); };
        try {
          av.play();
          if (opts.startAt) av.seekTo(Math.floor(opts.startAt), withSpeed, withSpeed);
          else withSpeed();
        } catch (e) { emit('error', e); return; }
        emit('buffering', false);
        emit('playing');
        tracksChanged();
        setTimeout(function () { if (url === u) tracksChanged(); }, 2500);
      }, function (e) { if (url === u) emit('error', e); });
    } catch (e) { emit('error', e); }
  }

  function playNat(u, opts) {
    gen++;
    applyCrop();
    ns = { pos: opts.startAt || 0, dur: 0, tracks: null };
    applyRect();
    var bp = bufferPreset();
    nat.open({ url: u, gen: gen, startAt: Math.floor(opts.startAt || 0), live: !!opts.live, speed: speed,
      bufPlay: bp ? bp.play : 0, bufResume: bp ? bp.resume : 0 }).catch(function (e) { if (url === u) emit('error', (e && e.message) || 'erro'); });
  }
  if (nat) {
    nat.addListener('event', function (d) {
      if (!d || !url || d.gen !== gen) return;
      switch (d.type) {
        case 'buffering': emit('buffering', !!d.v); break;
        case 'playing': emit('buffering', false); emit('playing'); break;
        case 'time': ns.pos = d.ms || 0; ns.dur = d.dur || 0; emit('time', ns.pos); break;
        case 'ended': emit('ended'); break;
        case 'error': emit('error', d.msg || 'erro'); break;
        case 'tracks': ns.tracks = d; tracksChanged(); break;
        case 'cue': if (trk.t >= 0) emit('subtitle', d.text ? { text: d.text, dur: 0 } : null); break;
      }
    });
  }

  function playHtml(u, opts) {
    applyRect();
    applySpeed(); /* defaultPlaybackRate: o navegador volta para ela a cada novo src */
    var start = function () {
      if (opts.startAt) {
        var once = function () { video.removeEventListener('loadedmetadata', once); try { video.currentTime = opts.startAt / 1000; } catch (e) {} };
        video.addEventListener('loadedmetadata', once);
      }
      var p = video.play(); if (p && p.catch) p.catch(function () {});
    };
    /* HLS no PC: usa o hls.js (permite escolher áudio e legendas); o HLS nativo do navegador fica de reserva */
    if (/\.m3u8(\?|$)/i.test(u)) {
      loadHls(function () {
        if (url !== u) return;
        if (!window.Hls || !Hls.isSupported()) {
          if (video.canPlayType('application/vnd.apple.mpegurl')) { video.src = u; start(); }
          else emit('error', 'HLS não suportado');
          return;
        }
        var bp = bufferPreset();
        hls = new Hls(bp ? { maxBufferLength: Math.max(30, bp.resume * 2), liveSyncDuration: bp.play + 2, liveMaxLatencyDuration: bp.play + 12 } : {});
        hls.on(Hls.Events.ERROR, function (ev, data) { if (data && data.fatal) emit('error', data.details); });
        hls.subtitleDisplay = false;
        hls.on(Hls.Events.MANIFEST_PARSED, tracksChanged);
        hls.on(Hls.Events.AUDIO_TRACKS_UPDATED, tracksChanged);
        hls.on(Hls.Events.SUBTITLE_TRACKS_UPDATED, tracksChanged);
        hls.loadSource(u);
        hls.attachMedia(video);
        start();
      });
    } else {
      video.src = u;
      start();
    }
  }

  video.addEventListener('waiting', function () { if (url) emit('buffering', true); });
  video.addEventListener('playing', function () { if (url) { emit('buffering', false); emit('playing'); } });
  video.addEventListener('timeupdate', function () { if (url) emit('time', video.currentTime * 1000); });
  video.addEventListener('ended', function () { if (url) emit('ended'); });
  video.addEventListener('loadedmetadata', function () { applyCropHtml(); if (url && !hls) tracksChanged(); });
  /* legendas no PC: o navegador só lê as falas (modo "hidden") e o app desenha, com o estilo escolhido */
  function bindCue(t) {
    if (!t || t._dtv) return; t._dtv = 1;
    t.addEventListener('cuechange', function () {
      if (trk.t < 0 || t.mode === 'disabled') return;
      var a = t.activeCues, txt = [];
      if (a) for (var i = 0; i < a.length; i++) txt.push(a[i].text);
      emit('subtitle', { text: txt.join('\n'), dur: 0 });
    });
  }
  if (video.textTracks && video.textTracks.addEventListener) video.textTracks.addEventListener('addtrack', function (e) { bindCue(e.track); if (url && !hls) tracksChanged(); });
  video.addEventListener('error', function () { if (url && video.getAttribute('src')) emit('error', video.error ? video.error.code : 'erro'); });

  function stop(keepRetry) {
    url = null; paused = false;
    clearTimeout(retryT); retryT = null;
    if (!keepRetry) retries = 0;
    clearTimeout(trkT); trk = { audio: [], text: [], a: 0, t: -1, prefDone: false };
    emit('subtitle', null);
    if (av) {
      try { av.stop(); } catch (e) {}
      try { av.close(); } catch (e) {}
      obj.style.display = 'none';
    } else if (nat) {
      gen++;
      nat.stop().catch(noop);
    } else {
      if (hls) { try { hls.destroy(); } catch (e) {} hls = null; }
      try { video.pause(); } catch (e) {}
      video.removeAttribute('src');
      try { video.load(); } catch (e) {}
      video.style.display = 'none';
    }
  }
  function pause() {
    if (av) { try { av.pause(); } catch (e) {} } else if (nat) nat.pause().catch(noop); else video.pause();
    paused = true;
  }
  function resume() {
    if (av) { try { av.play(); } catch (e) {} } else if (nat) nat.resume().catch(noop); else { var p = video.play(); if (p && p.catch) p.catch(function () {}); }
    paused = false;
  }
  function togglePause() { if (!url) return false; if (paused) resume(); else pause(); return paused; }
  function seekTo(ms) {
    if (!url) return;
    ms = Math.max(0, Math.floor(ms));
    if (av) {
      /* fora de 1x o AVPlay ignora o seekTo sem avisar: volta a 1x, pula e devolve a velocidade */
      var u = url, fast = speed !== 1;
      var done = function () { if (fast && url === u) applySpeed(); };
      if (fast) { try { av.setSpeed(1); } catch (e) {} }
      try { av.seekTo(ms, done, done); } catch (e) { done(); }
    }
    else if (nat) { ns.pos = ms; nat.seek({ ms: ms }).catch(noop); }
    else { try { video.currentTime = ms / 1000; } catch (e) {} }
  }
  function time() {
    if (av) { try { return av.getCurrentTime(); } catch (e) { return 0; } }
    if (nat) return ns.pos;
    return (video.currentTime || 0) * 1000;
  }
  function duration() {
    if (av) { try { return av.getDuration(); } catch (e) { return 0; } }
    if (nat) return ns.dur;
    var d = video.duration; return isFinite(d) ? d * 1000 : 0;
  }

  document.addEventListener('visibilitychange', function () {
    if (!url || nat) return; /* no Android o próprio player pausa e volta quando o app sai e volta */
    if (document.hidden) { if (av) { try { av.suspend(); } catch (e) {} } else video.pause(); }
    else { if (av) { try { av.restore(); } catch (e) {} if (speed !== 1) applySpeed(); } else if (!paused) { var p = video.play(); if (p && p.catch) p.catch(function () {}); } }
  });

  api.play = play;
  api.stop = stop;
  api.setRect = setRect;
  /* corte da borda de baixo mudou nas Configurações */
  api.applyCrop = applyCrop;
  /* a tela mudou de tamanho (celular girou etc.): reposiciona o vídeo */
  api.refresh = function () { if (url) applyRect(); };
  api.setAspect = setAspect;
  api.aspect = aspectMode;
  api.togglePause = togglePause;
  api.isPaused = function () { return paused; };
  api.seekTo = seekTo;
  /* velocidade: lista de opções, a atual e a troca (false se não deu) */
  api.speeds = function () { return SPEEDS.slice(); };
  api.speed = function () { return speed; };
  api.setSpeed = setSpeed;
  api.time = time;
  api.duration = duration;
  api.current = function () { return url; };
  /* faixas: { audio: [{label}], text: [{label}], a: índice do áudio, t: índice da legenda (-1 = desligada) } */
  api.tracks = function () { return { audio: trk.audio, text: trk.text, a: trk.a, t: trk.t }; };
  api.selectAudio = function (i) { selectAudio(i, true); };
  api.selectText = function (i) { selectText(i, true); };
  api.langLabel = langLabel;
  return api;
})();
