/* Provedores de conteúdo: Xtream Codes, lista M3U e Demonstração.
 * Todos devolvem os dados no mesmo formato:
 *  categoria: { id, name }
 *  canal:     { id, num, name, logo, cat, epg }
 *  filme:     { id, name, poster, cat, rating, ext, added }
 *  série:     { id, name, poster, cat, rating, added }
 */
var Api = (function () {

  function fetchText(url, timeout) {
    return new Promise(function (resolve, reject) {
      var xhr = new XMLHttpRequest();
      xhr.open('GET', url, true);
      xhr.timeout = timeout || 30000;
      xhr.onload = function () {
        if (xhr.status >= 200 && xhr.status < 300) resolve(xhr.responseText);
        else reject(new Error(tr('O servidor respondeu com erro {0}', xhr.status)));
      };
      xhr.onerror = function () { reject(new Error(tr('Falha de rede: servidor fora do ar, endereço errado ou acesso bloqueado (CORS).'))); };
      xhr.ontimeout = function () { reject(new Error(tr('Tempo de conexão esgotado.'))); };
      xhr.send();
    });
  }
  function fetchJson(url, timeout) {
    return fetchText(url, timeout).then(function (t) {
      try { return JSON.parse(t); } catch (e) { throw new Error(tr('Resposta inválida do servidor.')); }
    });
  }
  function str(v) { return v === null || v === undefined ? '' : String(v); }
  function first(v) { return Array.isArray(v) ? str(v[0]) : str(v); }
  function year(s) { var m = str(s).match(/(19|20)\d{2}/); return m ? m[0] : ''; }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function b64(s) {
    if (!s) return '';
    try { return decodeURIComponent(escape(atob(s))); } catch (e) {}
    try { return atob(s); } catch (e2) {}
    return s;
  }
  function toDate(ts, txt) {
    var d = null;
    if (ts) d = new Date(parseInt(ts, 10) * 1000);
    else if (txt) d = new Date(String(txt).replace(' ', 'T'));
    return d && !isNaN(d.getTime()) ? d : null;
  }
  function cats(list) {
    return arr(list).map(function (c) { return { id: str(c.category_id), name: str(c.category_name) }; });
  }
  function fileExt(url) { var m = url.split('?')[0].match(/\.(\w{2,4})$/); return m ? m[1] : 'mp4'; }

  /* ---------------- Xtream Codes ---------------- */
  function Xtream(p) {
    var server = str(p.server).trim().replace(/\/+$/, '');
    if (!/^https?:\/\//i.test(server)) server = 'http://' + server;
    this.server = server;
    this.user = str(p.user).trim();
    this.pass = str(p.pass).trim();
    this.base = server + '/player_api.php?username=' + encodeURIComponent(this.user) + '&password=' + encodeURIComponent(this.pass);
  }
  Xtream.prototype.call = function (action, extra) {
    return fetchJson(this.base + (action ? '&action=' + action : '') + (extra || ''), 90000);
  };
  Xtream.prototype.auth = function () {
    return this.call('').then(function (r) {
      if (!r || !r.user_info || String(r.user_info.auth) !== '1') throw new Error(tr('Usuário ou senha inválidos.'));
      var u = r.user_info;
      if (u.status && u.status !== 'Active') throw new Error(tr('Conta com status: {0}', u.status));
      return {
        status: u.status,
        exp: u.exp_date ? new Date(parseInt(u.exp_date, 10) * 1000) : null,
        maxConn: u.max_connections, activeConn: u.active_cons
      };
    });
  };
  Xtream.prototype.loadLive = function () {
    return Promise.all([this.call('get_live_categories'), this.call('get_live_streams')]).then(function (r) {
      return {
        cats: cats(r[0]),
        items: arr(r[1]).map(function (s) {
          return { id: str(s.stream_id), num: parseInt(s.num, 10) || 0, name: str(s.name), logo: str(s.stream_icon), cat: str(s.category_id), epg: str(s.epg_channel_id) };
        })
      };
    });
  };
  Xtream.prototype.loadVod = function () {
    return Promise.all([this.call('get_vod_categories'), this.call('get_vod_streams')]).then(function (r) {
      return {
        cats: cats(r[0]),
        items: arr(r[1]).map(function (s) {
          return { id: str(s.stream_id), name: str(s.name), poster: str(s.stream_icon), cat: str(s.category_id), rating: parseFloat(s.rating) || 0, ext: str(s.container_extension) || 'mp4', added: parseInt(s.added, 10) || 0 };
        })
      };
    });
  };
  Xtream.prototype.loadSeries = function () {
    return Promise.all([this.call('get_series_categories'), this.call('get_series')]).then(function (r) {
      return {
        cats: cats(r[0]),
        items: arr(r[1]).map(function (s) {
          return { id: str(s.series_id), name: str(s.name), poster: str(s.cover), cat: str(s.category_id), rating: parseFloat(s.rating) || 0, added: parseInt(s.last_modified, 10) || 0 };
        })
      };
    });
  };
  Xtream.prototype.vodInfo = function (item) {
    return this.call('get_vod_info', '&vod_id=' + item.id).then(function (r) {
      var i = (r && r.info) || {}, m = (r && r.movie_data) || {};
      return {
        title: str(i.name || m.name || item.name),
        poster: str(i.movie_image || i.cover_big || item.poster),
        backdrop: first(i.backdrop_path),
        plot: str(i.plot || i.description),
        genre: str(i.genre),
        year: year(i.releasedate || i.release_date),
        duration: str(i.duration),
        rating: parseFloat(i.rating) || item.rating || 0,
        cast: str(i.cast || i.actors),
        director: str(i.director),
        ext: str(m.container_extension || item.ext || 'mp4')
      };
    });
  };
  Xtream.prototype.seriesInfo = function (item) {
    return this.call('get_series_info', '&series_id=' + item.id).then(function (r) {
      var i = (r && r.info) || {}, eps = (r && r.episodes) || {}, bySeason = {};
      Object.keys(eps).forEach(function (k) {
        arr(eps[k]).forEach(function (e) {
          var ei = e.info || {};
          var sn = parseInt(e.season, 10) || parseInt(k, 10) || 1;
          (bySeason[sn] || (bySeason[sn] = [])).push({
            id: str(e.id), num: parseInt(e.episode_num, 10) || 0, season: sn, title: str(e.title),
            ext: str(e.container_extension) || 'mp4', image: str(ei.movie_image || ei.cover_big),
            plot: str(ei.plot), duration: str(ei.duration)
          });
        });
      });
      var seasons = Object.keys(bySeason).map(function (k) {
        var l = bySeason[k]; l.sort(function (a, b) { return a.num - b.num; });
        return { num: parseInt(k, 10), episodes: l };
      }).sort(function (a, b) { return a.num - b.num; });
      return {
        title: str(i.name || item.name), poster: str(i.cover || item.poster), backdrop: first(i.backdrop_path),
        plot: str(i.plot), genre: str(i.genre), year: year(i.releaseDate || i.release_date),
        rating: parseFloat(i.rating) || item.rating || 0, cast: str(i.cast), director: str(i.director),
        seasons: seasons
      };
    });
  };
  Xtream.prototype.shortEpg = function (ch) {
    return this.call('get_short_epg', '&stream_id=' + ch.id + '&limit=4').then(function (r) {
      return arr(r && r.epg_listings).map(function (e) {
        return { title: b64(e.title), desc: b64(e.description), start: toDate(e.start_timestamp, e.start), end: toDate(e.stop_timestamp, e.end) };
      });
    });
  };
  Xtream.prototype.path = function (type) {
    return this.server + '/' + type + '/' + encodeURIComponent(this.user) + '/' + encodeURIComponent(this.pass) + '/';
  };
  Xtream.prototype.liveUrl = function (ch) {
    var f = (IS_TIZEN || IS_ANDROID) ? (this.chFormat(ch.id) || Store.settings().liveFormat || 'ts') : 'm3u8';
    return this.path('live') + ch.id + '.' + f;
  };
  /* formato próprio por canal (TS ou M3U8); sem escolha = segue o padrão das Configurações */
  Xtream.prototype.fmtKey = function () { return 'livefmt_' + this.user + '@' + this.server; };
  Xtream.prototype.chFormats = function () { return Store.get(this.fmtKey(), {}) || {}; };
  Xtream.prototype.chFormat = function (id) { return this.chFormats()[id] || null; };
  Xtream.prototype.setChFormat = function (id, f) {
    var m = this.chFormats();
    if (f) m[id] = f; else delete m[id];
    Store.set(this.fmtKey(), m);
  };
  Xtream.prototype.clearChFormats = function () { Store.set(this.fmtKey(), {}); };
  Xtream.prototype.vodUrl = function (item, info) {
    return this.path('movie') + item.id + '.' + ((info && info.ext) || item.ext || 'mp4');
  };
  Xtream.prototype.episodeUrl = function (ep) {
    return this.path('series') + ep.id + '.' + (ep.ext || 'mp4');
  };
  Xtream.prototype.reset = function () {};

  /* ---------------- Lista M3U ---------------- */
  var RE_EPISODE = /^(.*?)[\s._\-|]*S(\d{1,2})[\s._\-]*E(\d{1,4})/i;
  // Link de arquivo do TorrServer: /stream/<arquivo>?link=<hash>&index=<n>&play
  var RE_FILE_LINK = /\/stream\/[^?]*\?(?=.*\blink=)(?=.*\bindex=\d)/i;
  /* Devolve 'live', 'vod', 'series' ou '' (arquivo que não é vídeo, deve ser ignorado). */
  function classify(url, name) {
    var u = url.toLowerCase().split('?')[0];
    if (u.indexOf('/series/') >= 0) return 'series';
    if (u.indexOf('/movie/') >= 0) return 'vod';
    var file = RE_FILE_LINK.test(url);
    if (file && /\.(mka|mp3|aac|ac3|eac3|dts|flac|ogg|oga|opus|wav|wma|m4a|srt|ass|ssa|sub|vtt)$/.test(u)) return '';
    if (file || /\.(mp4|mkv|avi|mov|m4v|wmv|flv)$/.test(u)) return RE_EPISODE.test(name) ? 'series' : 'vod';
    return 'live';
  }
  function parseExtinf(line) {
    var attrs = {}, re = /([\w-]+)="([^"]*)"/g, m, inQ = false, cut = -1;
    for (var i = 0; i < line.length; i++) {
      var c = line.charAt(i);
      if (c === '"') inQ = !inQ;
      else if (c === ',' && !inQ) { cut = i; break; }
    }
    var head = cut >= 0 ? line.substring(0, cut) : line;
    while ((m = re.exec(head))) attrs[m[1].toLowerCase()] = m[2];
    return { attrs: attrs, name: cut >= 0 ? line.substring(cut + 1).trim() : '' };
  }
  // "Minha.Serie.2024" -> "Minha Serie 2024" (só quando o nome não tem espaços)
  function cleanName(s) { return /\s/.test(s) ? s : s.replace(/[._]+/g, ' ').trim(); }

  /* Algumas listas (ex.: TorrServer) trazem, no lugar dos vídeos, links para outras listas
   * marcados com type="playlist". Busca cada uma e põe os itens no lugar do link. */
  function expandPlaylists(txt) {
    var lines = txt.split(/\r?\n/), out = [], jobs = [], cur = null;
    lines.forEach(function (raw) {
      var l = raw.trim();
      if (l.indexOf('#EXTINF') === 0) cur = { at: out.length, inf: parseExtinf(l) };
      else if (l && l.charAt(0) !== '#' && cur) {
        if (str(cur.inf.attrs.type).toLowerCase() === 'playlist' && /^https?:\/\//i.test(l)) {
          jobs.push({ from: cur.at, to: out.length, url: l, attrs: cur.inf.attrs });
        }
        cur = null;
      }
      out.push(raw);
    });
    if (!jobs.length) return Promise.resolve(txt);
    var next = 0, ok = 0, lastErr = null;
    function worker() {
      if (next >= jobs.length) return Promise.resolve();
      var j = jobs[next++];
      return fetchText(j.url, 45000).then(function (t) {
        if (t.indexOf('#EXTINF') < 0) return;
        ok++;
        j.text = t.split(/\r?\n/).filter(function (x) { return x.indexOf('#EXTM3U') < 0; }).map(function (x) {
          if (x.indexOf('#EXTINF') !== 0) return x;
          var a = parseExtinf(x), add = '';
          ['tvg-logo', 'group-title'].forEach(function (k) { if (!a.attrs[k] && j.attrs[k]) add += ' ' + k + '="' + j.attrs[k] + '"'; });
          return add ? x.replace(/^#EXTINF:\s*-?[\d.]*/, function (h) { return h + add; }) : x;
        });
      }).catch(function (e) { lastErr = e; }).then(worker);
    }
    return Promise.all([worker(), worker(), worker(), worker()]).then(function () {
      if (!ok && lastErr) throw lastErr;
      // Uma lista interna que falhou é deixada de fora: não é um canal que dê para tocar.
      for (var i = jobs.length - 1; i >= 0; i--) {
        out.splice.apply(out, [jobs[i].from, jobs[i].to - jobs[i].from + 1].concat(jobs[i].text || []));
      }
      return out.join('\n');
    });
  }
  function parseM3U(txt) {
    var lines = txt.split(/\r?\n/);
    var maps = { live: {}, vod: {}, series: {} }, lists = { live: [], vod: [], series: [] };
    var live = [], vod = [], seriesList = [], seriesMap = {}, cur = null, n = 0;
    function catId(kind, name) {
      name = name || tr('Sem categoria');
      if (!maps[kind][name]) { maps[kind][name] = kind.charAt(0) + (lists[kind].length + 1); lists[kind].push({ id: maps[kind][name], name: name }); }
      return maps[kind][name];
    }
    for (var i = 0; i < lines.length; i++) {
      var l = lines[i].trim();
      if (!l) continue;
      if (l.indexOf('#EXTINF') === 0) { cur = parseExtinf(l); continue; }
      if (l.indexOf('#EXTGRP:') === 0) { if (cur) cur.grp = l.substring(8).trim(); continue; }
      if (l.charAt(0) === '#') continue;
      if (!cur) continue;
      var a = cur.attrs, name = cur.name || a['tvg-name'] || tr('Sem nome'), group = a['group-title'] || cur.grp || '', logo = a['tvg-logo'] || '';
      var kind = classify(l, name);
      if (!kind) { cur = null; continue; }
      if (kind === 'live') {
        n++;
        live.push({ id: 'l' + live.length, num: parseInt(a['tvg-chno'], 10) || n, name: name, logo: logo, cat: catId('live', group), epg: a['tvg-id'] || '', url: l });
      } else if (kind === 'vod') {
        vod.push({ id: 'v' + vod.length, name: name, poster: logo, cat: catId('vod', group), rating: 0, ext: fileExt(l), added: 0, url: l });
      } else {
        var mm = name.match(RE_EPISODE);
        var sname = mm && mm[1].trim() ? cleanName(mm[1].trim()) : name;
        var sn = mm ? parseInt(mm[2], 10) : 1, en = mm ? parseInt(mm[3], 10) : 0;
        var cid = catId('series', group), key = cid + '|' + sname.toLowerCase();
        var s = seriesMap[key];
        if (!s) { s = { id: 's' + seriesList.length, name: sname, poster: logo, cat: cid, rating: 0, added: 0, _s: {} }; seriesMap[key] = s; seriesList.push(s); }
        var eps = s._s[sn] || (s._s[sn] = []);
        eps.push({ id: 'e' + i, num: en || eps.length + 1, season: sn, title: name, url: l, image: logo, plot: '', duration: '', ext: fileExt(l) });
      }
      cur = null;
    }
    seriesList.forEach(function (s) {
      s.seasons = Object.keys(s._s).map(function (k) {
        var e = s._s[k]; e.sort(function (a, b) { return a.num - b.num; });
        return { num: parseInt(k, 10), episodes: e };
      }).sort(function (a, b) { return a.num - b.num; });
      delete s._s;
    });
    return { live: { cats: lists.live, items: live }, vod: { cats: lists.vod, items: vod }, series: { cats: lists.series, items: seriesList } };
  }

  function M3U(p) { this.url = str(p.url).trim(); this.data = null; }
  M3U.prototype.ensure = function () {
    var self = this;
    if (self.data) return Promise.resolve(self.data);
    return fetchText(self.url, 180000).then(function (txt) {
      if (txt.indexOf('#EXTINF') < 0) throw new Error(tr('O endereço não retornou uma lista M3U válida.'));
      return expandPlaylists(txt);
    }).then(function (txt) {
      self.data = parseM3U(txt);
      return self.data;
    });
  };
  M3U.prototype.auth = function () { return this.ensure().then(function () { return { status: 'Active', exp: null }; }); };
  M3U.prototype.loadLive = function () { return this.ensure().then(function (d) { return clone(d.live); }); };
  M3U.prototype.loadVod = function () { return this.ensure().then(function (d) { return clone(d.vod); }); };
  M3U.prototype.loadSeries = function () { return this.ensure().then(function (d) { return clone(d.series); }); };
  M3U.prototype.vodInfo = function (item) {
    return Promise.resolve({ title: item.name, poster: item.poster, backdrop: '', plot: '', genre: '', year: year(item.name), duration: '', rating: item.rating, cast: '', director: '', ext: item.ext });
  };
  M3U.prototype.seriesInfo = function (item) {
    return Promise.resolve({ title: item.name, poster: item.poster, backdrop: '', plot: '', genre: '', year: '', rating: 0, seasons: item.seasons || [] });
  };
  M3U.prototype.shortEpg = function () { return Promise.resolve([]); };
  M3U.prototype.liveUrl = function (ch) { return ch.url; };
  M3U.prototype.vodUrl = function (item) { return item.url; };
  M3U.prototype.episodeUrl = function (ep) { return ep.url; };
  M3U.prototype.reset = function () { this.data = null; };
  function clone(o) { return { cats: o.cats.slice(), items: o.items.slice() }; }

  /* ---------------- Demonstração ---------------- */
  var DEMO_LIVE = 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8';
  /* Big Buck Bunny (CC BY 3.0, Blender Foundation) no Internet Archive: o link antigo do Google passou a responder 403 */
  var DEMO_VOD = 'https://archive.org/download/BigBuckBunny_124/Content/big_buck_bunny_720p_surround.mp4';
  var DEMO_MULTI = 'https://devstreaming-cdn.apple.com/videos/streaming/examples/img_bipbop_adv_example_ts/master.m3u8';
  function makeDemo() {
    var A = ['O Último', 'O Segredo do', 'Além do', 'O Retorno do', 'Sombras do', 'O Código do', 'A Fuga do', 'Lendas do', 'O Guardião do', 'Ecos do'];
    var B = ['Horizonte', 'Inverno', 'Farol', 'Deserto', 'Labirinto', 'Oceano', 'Vale', 'Eclipse', 'Império', 'Silêncio'];
    var live = { cats: [], items: [] }, n = 0;
    ['Abertos', 'Esportes', 'Notícias', 'Filmes e Séries', 'Infantil', 'Documentários', 'Música', 'Variedades', 'XXX - Adulto (exemplo)'].forEach(function (c, ci) {
      var id = 'lc' + ci; live.cats.push({ id: id, name: c });
      var count = 6 + (ci * 5) % 9;
      for (var i = 1; i <= count; i++) { n++; live.items.push({ id: 'l' + n, num: n, name: (c.indexOf('XXX') === 0 ? 'Canal protegido' : c.split(' ')[0]) + ' ' + i + (i % 3 === 0 ? ' FHD' : ' HD'), logo: '', cat: id, epg: '', url: DEMO_LIVE }); }
    });
    /* canais com várias resoluções (para testar o agrupamento) */
    ['Combate FHD₁', 'Combate FHD₂', 'Combate HD₁', 'Combate HD₂', 'Combate SD₁', 'Combate SD₂', 'Esporte Total UHD₁', 'Esporte Total FHD₁', 'Esporte Total HD₁'].forEach(function (nm) {
      n++; live.items.push({ id: 'l' + n, num: n, name: nm, logo: '', cat: 'lc1', epg: '', url: DEMO_LIVE });
    });
    var vod = { cats: [], items: [] }, m = 0;
    ['Lançamentos', 'Ação', 'Comédia', 'Drama', 'Terror', 'Animação', 'Ficção Científica', 'Suspense', 'XXX - Adulto (exemplo)'].forEach(function (c, ci) {
      var id = 'vc' + ci; vod.cats.push({ id: id, name: c });
      for (var i = 0; i < 16; i++) {
        m++;
        vod.items.push({ id: 'v' + m, name: c.indexOf('XXX') === 0 ? 'XxX - Filme protegido ' + (i + 1) : A[m % 10] + ' ' + B[Math.floor(m / 10) % 10] + (m > 100 ? ' ' + (Math.floor(m / 100) + 1) : ''), poster: '', cat: id, rating: 5 + ((m * 37) % 50) / 10, ext: 'mp4', added: 1700000000 + m * 1000, url: DEMO_VOD });
      }
    });
    /* versões legendadas (para testar o agrupamento dublado/legendado) */
    vod.items.slice(0, 5).forEach(function (it) {
      m++; vod.items.push({ id: 'v' + m, name: it.name + ' [LEG]', poster: '', cat: it.cat, rating: it.rating, ext: 'mp4', added: it.added + 1, url: DEMO_VOD });
    });
    m++; vod.items.push({ id: 'v' + m, name: 'Pacífico Sombrio [LEG]', poster: '', cat: 'vc0', rating: 5.8, ext: 'mp4', added: 1800000000, url: DEMO_VOD });
    /* exemplo com legendas (stream de teste da Apple; o áudio é um só, em inglês, em 3 codecs) */
    m++; vod.items.push({ id: 'v' + m, name: 'Exemplo: legendas (Apple)', poster: '', cat: 'vc0', rating: 7.0, ext: 'm3u8', added: 1900000000, url: DEMO_MULTI });
    /* exemplo com 4 áudios (stream público de demonstração da Gcore) */
    m++; vod.items.push({ id: 'v' + m, name: 'Exemplo: 4 áudios (Gcore)', poster: '', cat: 'vc0', rating: 7.0, ext: 'm3u8', added: 1900000001, url: 'https://demo-public.gvideo.io/videos/2675_HCzdHTj79iSt3wiW/master.m3u8' });
    var series = { cats: [], items: [] }, s = 0;
    ['Drama', 'Comédia', 'Policial', 'Ficção', 'Documentário', 'Anime'].forEach(function (c, ci) {
      var id = 'sc' + ci; series.cats.push({ id: id, name: c });
      for (var i = 0; i < 10; i++) {
        s++;
        var seasons = [], ns = 1 + s % 4;
        for (var k = 1; k <= ns; k++) {
          var eps = [];
          for (var e = 1; e <= 8; e++) eps.push({ id: 's' + s + 'e' + k + '_' + e, num: e, season: k, title: 'Episódio ' + e, url: DEMO_VOD, image: '', plot: 'Descrição de exemplo do episódio ' + e + ' da temporada ' + k + '.', duration: '45 min', ext: 'mp4' });
          seasons.push({ num: k, episodes: eps });
        }
        series.items.push({ id: 's' + s, name: B[s % 10] + ': ' + ['A Série', 'Origens', 'O Legado', 'Crônicas', 'Renascer', 'O Retorno'][Math.floor(s / 10) % 6], poster: '', cat: id, rating: 6 + (s % 40) / 10, added: 1700000000 + s * 5000, seasons: seasons });
      }
    });
    return { live: live, vod: vod, series: series };
  }
  function Demo() { this.data = makeDemo(); }
  Demo.prototype = Object.create(M3U.prototype);
  Demo.prototype.ensure = function () { return Promise.resolve(this.data); };
  Demo.prototype.reset = function () {};
  Demo.prototype.auth = function () { return Promise.resolve({ status: 'Demo', exp: new Date(Date.now() + 30 * 86400000), maxConn: 1, activeConn: 0 }); };
  Demo.prototype.vodInfo = function (item) {
    var k = parseInt(item.id.replace(/\D/g, ''), 10) || 1;
    return Promise.resolve({
      title: item.name, poster: '', backdrop: '',
      plot: 'Esta é uma sinopse de demonstração para você ver como o texto fica na tela de detalhes. Quando você usar sua lista Xtream, aqui aparece a descrição real do filme, com capa, fundo, elenco e duração.',
      genre: 'Aventura, Drama', year: String(2015 + k % 10), duration: '1h ' + (20 + k % 40) + 'min', rating: item.rating,
      cast: 'Ator Exemplo, Atriz Exemplo, Outro Ator', director: 'Diretor Exemplo', ext: 'mp4'
    });
  };
  Demo.prototype.seriesInfo = function (item) {
    return Promise.resolve({
      title: item.name, poster: '', backdrop: '',
      plot: 'Sinopse de demonstração da série. Com a sua lista, aparecem a descrição, as temporadas e os episódios reais.',
      genre: 'Drama', year: '2021', rating: item.rating, cast: '', director: '', seasons: item.seasons
    });
  };
  Demo.prototype.shortEpg = function (ch) {
    var t = new Date(); t.setMinutes(0, 0, 0);
    var progs = ['Jornal da Tarde', 'Futebol Ao Vivo', 'Filme: ' + ch.name, 'Programa de Variedades', 'Documentário Especial', 'Show Musical'];
    var k = parseInt(ch.id.replace(/\D/g, ''), 10) || 0, list = [];
    for (var i = 0; i < 3; i++) {
      var st = new Date(t.getTime() + i * 3600000);
      list.push({ title: progs[(k + i) % progs.length], desc: 'Descrição de exemplo do programa exibido neste horário.', start: st, end: new Date(st.getTime() + 3600000) });
    }
    return Promise.resolve(list);
  };

  return { Xtream: Xtream, M3U: M3U, Demo: Demo };
})();
