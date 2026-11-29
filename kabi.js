/* KABI · dream profile — main script (수정할 필요 없음, 설정은 config.js) */
(function () {
  'use strict';
  if (window.__KABI_PROFILE_READY__) return;            // 중복 실행 방지
  var root = document.getElementById('kabi-root');
  if (!root || root.getAttribute('data-kb-ready')) return;
  window.__KABI_PROFILE_READY__ = true;
  root.setAttribute('data-kb-ready', '1');

  /* ── config ─────────────────────────────────────────────── */
  var D = {
    mountMode: 'fullscreen', intro: true, introText: 'auto', customCursor: true, cursorGlow: true, favicon: true, faviconUrl: '', selectionGlow: true, containerMaxWidth: 420, modalMaxWidth: 500, animations: true, glitch: true,
    mainVisualType: 'graphic', mainImageUrl: '', carrdImageId: 'kabimain', mainGifUrl: '', mainLoopUrl: '',
    fallbackGraphicMode: 'stream', visualOpacity: 1, visualGlowStrength: 1,
    visualPosition: '50% 50%', visualScale: 1, mediaOverlayEffects: true,
    backgroundImageUrl: '', backgroundImageOpacity: .18, theme: {},
    audio: { url: '', title: '', artist: '', volume: .38, fadeInSeconds: 4, loop: true, playOnFirstInteraction: true },
    links: []
  };
  var U = window.KABI_CONFIG || {};
  var C = {};
  for (var k in D) C[k] = (U[k] !== undefined && U[k] !== null) ? U[k] : D[k];
  C.audio = Object.assign({}, D.audio, U.audio || {});
  C.theme = Object.assign({}, U.theme || {});

  var mq = function (q) { try { return window.matchMedia(q).matches; } catch (e) { return false; } };
  var reduce = mq('(prefers-reduced-motion: reduce)') || C.animations === false;
  var coarse = mq('(hover: none), (pointer: coarse)');
  var small = mq('(max-width: 520px)');
  var $ = function (s, el) { return (el || root).querySelector(s); };
  var clamp = function (v, a, b) { v = parseFloat(v); if (isNaN(v)) v = a; return Math.min(b, Math.max(a, v)); };
  var isUrl = function (u) {                       // 링크용: http(s)만 허용
    if (!u || typeof u !== 'string') return false;
    try { var p = new URL(u, location.href); return p.protocol === 'https:' || p.protocol === 'http:'; } catch (e) { return false; }
  };
  var isSrc = function (u) {                       // 미디어용: 상대경로 허용, javascript: 차단
    if (!u || typeof u !== 'string' || !u.trim()) return false;
    try { return new URL(u, location.href).protocol !== 'javascript:'; } catch (e) { return false; }
  };
  var cssUrl = function (u) { return 'url("' + String(u).replace(/["\\\n]/g, encodeURIComponent) + '")'; };

  /* ── mount ──────────────────────────────────────────────── */
  if (C.mountMode === 'fullscreen') {
    if (root.parentNode !== document.body) document.body.appendChild(root);
    root.classList.add('kb-fs');
    document.documentElement.classList.add('kb-page-locked');
  }
  if (reduce) root.classList.add('kb-still');

  /* ── theme vars ─────────────────────────────────────────── */
  var vars = { bg: '--kb-bg', navy: '--kb-navy', midnight: '--kb-midnight', cobalt: '--kb-cobalt', electric: '--kb-electric', ice: '--kb-ice', white: '--kb-white', muted: '--kb-muted', text: '--kb-text' };
  function applyVars(el) {
    for (var t in vars) if (C.theme[t]) el.style.setProperty(vars[t], C.theme[t]);
    el.style.setProperty('--kb-card-w', clamp(C.containerMaxWidth, 260, 800) + 'px');
    el.style.setProperty('--kb-modal-w', clamp(C.modalMaxWidth, 300, 900) + 'px');
    el.style.setProperty('--kb-glow', clamp(C.visualGlowStrength, 0, 1.6));
  }
  applyVars(root);

  /* ═══ MAIN ARTWORK — generated SVG, rasterised once (light on mobile) ═══ */
  function rng(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function f(n) { return Math.round(n * 10) / 10; }

  function artSVG(mode) {
    var r = rng(530), o = [];
    var FIG = 'M640,40 L640,770 L190,770 C215,700 240,640 285,580 C315,540 330,505 330,465 C330,435 326,415 318,402 C300,392 285,380 276,362 C270,350 272,338 280,328 C272,322 266,316 268,308 C264,302 266,296 272,292 C266,286 266,280 274,276 C266,272 256,268 254,262 C252,254 262,244 272,236 C284,222 296,206 300,190 C302,180 300,172 306,160 C318,128 344,100 380,80 C440,48 540,30 640,40 Z';
    var BLOBS = [
      'M120,560 C90,470 150,380 240,360 C330,340 380,410 360,480 C340,560 400,600 470,640 C540,680 500,740 400,730 C280,720 160,660 120,560 Z',
      'M330,120 C400,80 500,110 520,190 C540,270 470,300 430,340 C390,380 330,360 320,300 C310,240 270,160 330,120 Z',
      'M60,200 C90,150 170,170 180,230 C190,290 140,320 100,310 C60,300 40,250 60,200 Z'
    ];
    o.push('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 750" width="960" height="1200">');
    o.push('<defs>');
    [2, 6, 16, 40].forEach(function (b) { o.push('<filter id="b' + b + '" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="' + b + '"/></filter>'); });
    o.push('<filter id="tear" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="turbulence" baseFrequency="0.0015 0.2" numOctaves="1" seed="3" result="n"/>' +
      '<feComponentTransfer in="n" result="m"><feFuncG type="linear" slope="0" intercept=".5"/></feComponentTransfer>' +
      '<feDisplacementMap in="SourceGraphic" in2="m" scale="7" xChannelSelector="R" yChannelSelector="G" result="d"/>' +
      '<feGaussianBlur in="d" stdDeviation="4 .4" result="h"/><feMerge><feMergeNode in="h"/><feMergeNode in="d"/></feMerge></filter>');
    o.push('<filter id="ca" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">' +
      '<feColorMatrix in="SourceGraphic" values="1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0" result="r"/><feOffset in="r" dx="-2" result="r2"/>' +
      '<feColorMatrix in="SourceGraphic" values="0 0 0 0 0 0 1 0 0 0 0 0 0 0 0 0 0 0 1 0" result="g"/>' +
      '<feColorMatrix in="SourceGraphic" values="0 0 0 0 0 0 0 0 0 0 0 0 1 0 0 0 0 0 1 0" result="b"/><feOffset in="b" dx="2" result="b2"/>' +
      '<feBlend in="r2" in2="g" mode="screen" result="rg"/><feBlend in="rg" in2="b2" mode="screen"/></filter>');
    o.push('<filter id="grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="9"/><feColorMatrix values="0 0 0 0 .55 0 0 0 0 .62 0 0 0 0 1 0 0 0 .6 -.2"/></filter>');
    o.push('<linearGradient id="body" x1="0" y1=".2" x2="1" y2=".55"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".1" stop-color="#DCE4FF"/><stop offset=".26" stop-color="#7894FF"/><stop offset=".5" stop-color="#2E4FFF"/><stop offset="1" stop-color="#0E1CA8"/></linearGradient>');
    o.push('</defs>');
    o.push('<rect width="600" height="750" fill="#000"/>');
    o.push('<g filter="url(#ca)">');

    function body(d, id, hot) {
      o.push('<clipPath id="' + id + '"><path d="' + d + '"/></clipPath>');
      o.push('<path d="' + d + '" fill="#1E32FF" opacity=".9" filter="url(#b40)"/>');
      o.push('<path d="' + d + '" fill="#2340FF" opacity=".75" filter="url(#b16)"/>');
      o.push('<path d="' + d + '" fill="#2340FF" opacity=".3" transform="translate(18 4)" filter="url(#b6)"/>');
      o.push('<g filter="url(#tear)">');
      o.push('<path d="' + d + '" fill="url(#body)"/>');
      o.push('<g clip-path="url(#' + id + ')">');
      hot.forEach(function (h) { o.push('<ellipse cx="' + h[0] + '" cy="' + h[1] + '" rx="' + h[2] + '" ry="' + h[3] + '" fill="' + h[4] + '" opacity="' + h[5] + '" filter="url(#b16)"/>'); });
      o.push('<path d="' + d + '" fill="none" stroke="#E6ECFF" stroke-width="8" opacity=".55" filter="url(#b6)"/>');
      for (var i = 0; i < 46; i++) {
        o.push('<rect x="' + f(r() * 560) + '" y="' + f(r() * 750) + '" width="' + f(30 + r() * 200) + '" height="' + f(.6 + r() * 1.8) + '" fill="#fff" opacity="' + f(.05 + r() * .22) + '"/>');
      }
      o.push('</g></g>');
      o.push('<path d="' + d + '" fill="none" stroke="#C9D6FF" stroke-width="1.2" opacity=".45" filter="url(#b2)"/>');
    }

    if (mode === 'figure') {
      body(FIG, 'cf', [[540, 300, 120, 210, '#040A50', .75], [470, 600, 110, 150, '#060E60', .6], [320, 170, 46, 70, '#fff', .9], [290, 290, 30, 60, '#fff', .75], [330, 470, 22, 90, '#fff', .5], [380, 330, 60, 40, '#AFC2FF', .35]]);
      o.push('<g fill="none" stroke="#D6E0FF" stroke-linecap="round" filter="url(#b2)">' +
        '<path d="M318,214 C330,222 344,224 356,218" stroke-width="2" opacity=".7"/>' +
        '<path d="M300,372 C350,368 410,346 452,318" stroke-width="1.6" opacity=".45"/>' +
        '<path d="M468,236 C492,226 506,250 498,276 C492,296 476,300 470,288" stroke-width="2.2" opacity=".5"/>' +
        '<path d="M330,470 C360,500 380,540 384,600" stroke-width="1.4" opacity=".3"/></g>');
    } else if (mode === 'abstract') {
      BLOBS.forEach(function (d, i) { body(d, 'ca' + i, [[300, 300, 90, 60, '#fff', .55], [200, 560, 80, 60, '#fff', .4], [420, 640, 50, 40, '#0A1478', .5]]); });
    } else {
      o.push('<rect x="0" y="360" width="600" height="30" fill="#2340FF" opacity=".8" filter="url(#b40)"/>');
      o.push('<g filter="url(#tear)"><rect x="40" y="368" width="520" height="14" fill="#7894FF" opacity=".9" filter="url(#b6)"/><rect x="120" y="373" width="360" height="3" fill="#fff"/></g>');
    }
    for (var k = 0; k < 9; k++) o.push('<circle cx="' + f(r() * 600) + '" cy="' + f(r() * 750) + '" r="' + f(.6 + r() * 1.2) + '" fill="#DCE4FF" opacity="' + f(.3 + r() * .6) + '"/>');
    o.push('</g>');
    o.push('<rect width="600" height="750" filter="url(#grain)" opacity=".2"/>');
    o.push('</svg>');
    return o.join('');
  }

  var vis = $('[data-kb-vis]');
  vis.style.setProperty('--kb-vop', clamp(C.visualOpacity, 0, 1));
  vis.style.setProperty('--kb-vscale', clamp(C.visualScale, .2, 4));
  vis.style.setProperty('--kb-vpos', String(C.visualPosition || '50% 50%'));
  if (!C.mediaOverlayEffects) vis.classList.add('fx-off');
  if (C.glitch === false) vis.classList.add('no-glitch');

  /* ── STREAM: streaking particles off a glowing cobalt mass (canvas) ── */
  function streamArt(cv) {
    var ctx = cv.getContext && cv.getContext('2d'); if (!ctx) return null;
    var W = 0, H = 0, dpr = Math.min(window.devicePixelRatio || 1, small ? 1.5 : 2);
    var mass = null, parts = [], raf = 0, on = false, last = 0, t0 = performance.now();
    var ang = .6, dx = Math.cos(ang), dy = Math.sin(ang), N = small ? 60 : 95;
    var ex = 0, ey = 0, nx = 0, ny = 0, ax = 0, ay = 0, bx = 0, by = 0, cxp = 0, cyp = 0;
    var sprite = (function () {
      var s = 64, c = document.createElement('canvas'); c.width = c.height = s; var g = c.getContext('2d'), m = s / 2;
      var rg = g.createRadialGradient(m, m, 0, m, m, m);
      rg.addColorStop(0, 'rgba(255,255,255,1)'); rg.addColorStop(.12, 'rgba(225,233,255,.95)'); rg.addColorStop(.3, 'rgba(110,145,255,.55)'); rg.addColorStop(.6, 'rgba(35,64,255,.18)'); rg.addColorStop(1, 'rgba(35,64,255,0)');
      g.fillStyle = rg; g.fillRect(0, 0, s, s); return c;
    })();
    function edge(t) { var u = 1 - t; return [u * u * ax + 2 * u * t * cxp + t * t * bx, u * u * ay + 2 * u * t * cyp + t * t * by]; }
    function geometry() {
      ax = -.06 * W; ay = .2 * H; bx = .66 * W; by = 1.04 * H;
      ex = bx - ax; ey = by - ay; var l = Math.hypot(ex, ey); ex /= l; ey /= l; nx = ey; ny = -ex;
      cxp = (ax + bx) / 2 + nx * .2 * W; cyp = (ay + by) / 2 + ny * .2 * W;
    }
    function buildMass() {
      var c = document.createElement('canvas'); c.width = Math.round(W * dpr); c.height = Math.round(H * dpr);
      var g = c.getContext('2d'); g.scale(dpr, dpr);
      var R = Math.random;
      // outer haze
      var mid = edge(.5), hz = g.createRadialGradient(mid[0], mid[1], 0, mid[0], mid[1], W * .75);
      hz.addColorStop(0, 'rgba(35,64,255,.2)'); hz.addColorStop(1, 'rgba(35,64,255,0)'); g.fillStyle = hz; g.fillRect(0, 0, W, H);
      // body
      g.save(); g.beginPath(); var jag = []; for (var q = 0; q <= 160; q++) { var ep = edge(q / 160), jj = (R() - .5) * 3 + Math.sin(q * .31) * 5 + Math.sin(q * .07) * 8; jag.push([ep[0] + nx * jj, ep[1] + ny * jj]); }
      g.moveTo(jag[0][0], jag[0][1]); jag.forEach(function (pt) { g.lineTo(pt[0], pt[1]); }); g.lineTo(-10, H + 10); g.lineTo(-10, ay); g.closePath(); g.clip();
      var lg = g.createLinearGradient(mid[0], mid[1], mid[0] - nx * W * .6, mid[1] - ny * W * .6);
      lg.addColorStop(0, '#9FB4FF'); lg.addColorStop(.035, '#5677FF'); lg.addColorStop(.2, '#2B4BFF'); lg.addColorStop(.55, '#1A2FE8'); lg.addColorStop(1, '#08137A');
      g.fillStyle = lg; g.fillRect(0, 0, W, H);
      g.globalCompositeOperation = 'lighter';
      for (var i = 0; i < 340; i++) {
        var t = R(), e = edge(t), d = 6 + Math.pow(R(), 1.3) * W * .55, x = e[0] - nx * d, y = e[1] - ny * d, r = 3 + R() * 26 * (1 - d / (W * .6));
        var bg = g.createRadialGradient(x, y, 0, x, y, r); bg.addColorStop(0, 'rgba(235,240,255,' + (.06 + R() * .3) * (1 - d / (W * .55)) + ')'); bg.addColorStop(1, 'rgba(235,240,255,0)');
        g.fillStyle = bg; g.fillRect(x - r, y - r, r * 2, r * 2);
      }
      for (var k = 0; k < 120; k++) {
        var t2 = R(), e2 = edge(t2), d2 = Math.pow(R(), 1.3) * W * .45, sx = e2[0] - nx * d2, sy = e2[1] - ny * d2, L = 20 + R() * 120;
        g.strokeStyle = 'rgba(225,235,255,' + (.05 + R() * .25) + ')'; g.lineWidth = .4 + R() * 1.2;
        g.beginPath(); g.moveTo(sx, sy); g.lineTo(sx + dx * L, sy + dy * L); g.stroke();
      }
      g.restore();
      // luminous rim
      g.globalCompositeOperation = 'lighter';
      g.beginPath(); g.moveTo(jag[0][0], jag[0][1]); jag.forEach(function (pt) { g.lineTo(pt[0], pt[1]); });
      g.shadowColor = '#2340FF'; g.shadowBlur = 40; g.strokeStyle = 'rgba(61,99,255,.5)'; g.lineWidth = 14; g.stroke();
      g.shadowBlur = 10; g.shadowColor = '#A9BEFF'; g.strokeStyle = 'rgba(225,233,255,.4)'; g.lineWidth = 1.5; g.stroke();
      // soften + bloom via down/up-sampling (works in every browser)
      var soft = function (src, k) { var m = document.createElement('canvas'); m.width = Math.max(1, Math.round(src.width / k)); m.height = Math.max(1, Math.round(src.height / k)); var mg = m.getContext('2d'); mg.imageSmoothingQuality = 'high'; mg.drawImage(src, 0, 0, m.width, m.height); return m; };
      var out = document.createElement('canvas'); out.width = c.width; out.height = c.height; var og = out.getContext('2d'); og.imageSmoothingQuality = 'high';
      og.drawImage(soft(c, 2.5), 0, 0, out.width, out.height);
      og.globalCompositeOperation = 'lighter'; og.globalAlpha = .38; og.drawImage(soft(c, 12), 0, 0, out.width, out.height);
      og.globalAlpha = .28; og.drawImage(soft(c, 30), 0, 0, out.width, out.height);
      mass = out;
    }
    function spawn(p, fresh) {
      var R = Math.random, t = R() * 1.15 - .12, e = edge(t), d = (R() < .22 ? .45 + R() * .5 : Math.pow(R(), 2) * .62) * W - 14;
      var near = 1 - Math.min(1, Math.max(0, d) / (W * .62));
      p.x = e[0] + nx * d - dx * R() * 30; p.y = e[1] + ny * d - dy * R() * 30;
      p.v = 18 + R() * 40 + near * 70; p.life = 2.2 + R() * 4.5; p.age = fresh ? R() * p.life : 0;
      p.s = 2.5 + R() * 4 + near * 7; p.tail = p.v * (.5 + R() * 1.1) + near * 40; p.b = .45 + near * .55;
      if (fresh) { p.x += dx * p.v * p.age; p.y += dy * p.v * p.age; }
    }
    function draw(t, dt) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1;
      ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
      if (mass) { ctx.globalAlpha = .9 + .1 * Math.sin(t * .6); ctx.drawImage(mass, 0, 0, W, H); }
      ctx.globalCompositeOperation = 'lighter';
      for (var i = 0; i < parts.length; i++) {
        var p = parts[i]; p.age += dt; p.x += dx * p.v * dt; p.y += dy * p.v * dt;
        if (p.age > p.life || p.x > W + 60 || p.y > H + 60) { spawn(p, false); continue; }
        var a = Math.min(1, p.age / .5) * Math.min(1, (p.life - p.age) / 1.1) * p.b; if (a <= .01) continue;
        var tx = p.x - dx * p.tail, ty = p.y - dy * p.tail;
        var lg = ctx.createLinearGradient(p.x, p.y, tx, ty);
        lg.addColorStop(0, 'rgba(205,218,255,' + a + ')'); lg.addColorStop(.25, 'rgba(61,99,255,' + a * .6 + ')'); lg.addColorStop(1, 'rgba(35,64,255,0)');
        ctx.globalAlpha = 1; ctx.strokeStyle = lg; ctx.lineWidth = Math.max(.5, p.s * .16);
        ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(tx, ty); ctx.stroke();
        ctx.globalAlpha = a; var z = p.s * .8 * (.85 + .15 * Math.sin(t * 9 + i)); ctx.drawImage(sprite, p.x - z, p.y - z, z * 2, z * 2);
      }
      ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
    }
    function resize() {
      var r = cv.getBoundingClientRect(); if (r.width < 2) return;
      W = r.width; H = r.height; cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      geometry(); buildMass();
      parts = []; for (var i = 0; i < N; i++) { var p = {}; spawn(p, true); parts.push(p); }
      draw((performance.now() - t0) / 1000, 0);
    }
    function loop(now) {
      if (!on) return; raf = requestAnimationFrame(loop);
      var dt = (now - last) / 1000; if (small && dt < .03) return; if (dt > .1) dt = .1; last = now;
      draw((now - t0) / 1000, dt);
    }
    function start() { if (on || reduce || vis.classList.contains('has-media')) return; on = true; last = performance.now(); raf = requestAnimationFrame(loop); }
    function stop() { on = false; cancelAnimationFrame(raf); }
    resize();
    if (window.ResizeObserver) { var ro = new ResizeObserver(function () { clearTimeout(cv._t); cv._t = setTimeout(resize, 120); }); ro.observe(cv); }
    else window.addEventListener('resize', function () { clearTimeout(cv._t); cv._t = setTimeout(resize, 120); }, { passive: true });
    document.addEventListener('visibilitychange', function () { document.hidden ? stop() : start(); });
    start();
    return { start: start, stop: stop };
  }

  function setArt(u) { vis.style.setProperty('--kb-art', cssUrl(u)); vis.classList.add('art-ready'); }
  (function renderArt() {
    var mode = ({ stream: 'stream', figure: 'figure', abstract: 'abstract', minimal: 'minimal', silhouette: 'figure', celestial: 'abstract' })[C.fallbackGraphicMode] || 'stream';
    if (mode === 'stream') {
      vis.classList.add('is-stream', 'art-ready');
      
      var go = function () { vis.__stream = streamArt($('.kb-stream')); };
      if (vis.getBoundingClientRect().width > 1) go(); else requestAnimationFrame(go);
      return;
    }
    var svgStr = artSVG(mode);
    var dataUrl = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svgStr);
    var img = new Image();
    img.onload = function () {
      try {
        var cv = document.createElement('canvas'); cv.width = 960; cv.height = 1200;
        cv.getContext('2d').drawImage(img, 0, 0, 960, 1200);
        if (cv.toBlob) cv.toBlob(function (b) { setArt(b ? URL.createObjectURL(b) : dataUrl); }, 'image/jpeg', .92);
        else setArt(cv.toDataURL('image/jpeg', .92));
      } catch (e) { setArt(dataUrl); }
    };
    img.onerror = function () { setArt(dataUrl); };
    img.src = dataUrl;
  })();

  /* ── user media (image / gif / loop) with graceful fallback ─ */
  (function media() {
    var type = C.mainVisualType, url = '';
    if (type === 'image') {
      url = C.mainImageUrl;
      if (!url && C.carrdImageId) {                          // Carrd 이미지 요소에서 사진 주소 가져오기
        var ce = document.getElementById(C.carrdImageId);
        var ci = ce && (ce.tagName === 'IMG' ? ce : ce.querySelector('img'));
        if (ci) { url = ci.getAttribute('data-src') || ci.currentSrc || ci.src || ''; ce.style.display = 'none'; }
      }
      if (!url) url = window.KABI_BUILTIN_IMAGE || '';
    }
    else if (type === 'gif') url = C.mainGifUrl;
    else if (type === 'loop') url = C.mainLoopUrl;
    if (!isSrc(url)) return;
    var isVideo = type === 'loop' && !/\.gif(\?|#|$)/i.test(url);
    var m = document.createElement(isVideo ? 'video' : 'img');
    m.className = 'kb-vis-media'; m.setAttribute('aria-hidden', 'true');
    var inner = $('.kb-vis-inner');
    var ok = function () {
      vis.classList.add('has-media'); if (vis.__stream) vis.__stream.stop(); if (isVideo) vis.classList.add('is-video');
      else root.querySelectorAll('.kb-gl').forEach(function (g) { g.style.backgroundImage = cssUrl(url); });
    };
    // 이미지가 안 열리면: 다른 경로 → 코드에 내장된 이미지 → 마지막으로 빛줄기 애니메이션
    var tries = [];
    if (type === 'image') {
      ['assets/main.jpg', 'main.jpg', 'assets/main.png', 'main.png'].forEach(function (u) { if (u !== url) tries.push(u); });
      if (window.KABI_BUILTIN_IMAGE && url !== window.KABI_BUILTIN_IMAGE) tries.push(window.KABI_BUILTIN_IMAGE);
    }
    var fail = function () {
      if (!isVideo && tries.length) { url = tries.shift(); m.src = url; return; }
      vis.classList.remove('has-media', 'is-video'); if (m.parentNode) m.parentNode.removeChild(m); if (vis.__stream) vis.__stream.start();
    };
    if (isVideo) {
      m.muted = true; m.loop = true; m.playsInline = true; m.setAttribute('playsinline', ''); m.setAttribute('muted', '');
      m.preload = 'auto'; if (!reduce) m.autoplay = true;
      m.addEventListener('loadeddata', function () { ok(); if (!reduce) { var p = m.play(); if (p && p.catch) p.catch(function () {}); } }, { once: true });
      m.addEventListener('error', fail, { once: true });
    } else {
      m.alt = ''; m.decoding = 'async';
      m.addEventListener('load', ok, { once: true });
      m.addEventListener('error', fail);
    }
    m.src = url;
    inner.insertBefore(m, inner.firstChild);
  })();

  /* ── background image ───────────────────────────────────── */
  if (isSrc(C.backgroundImageUrl)) {
    var bi = new Image();
    bi.onload = function () { var b = $('.kb-bg-img'); b.style.backgroundImage = cssUrl(C.backgroundImageUrl); b.style.opacity = clamp(C.backgroundImageOpacity, 0, 1); };
    bi.src = C.backgroundImageUrl;
  }

  /* ── parallax (pointer devices only, paused when hidden) ── */
  var px = 0, py = 0, tx = 0, ty = 0, rafId = 0, running = false;
  function loop() {
    var nx = px + (tx - px) * .06, ny = py + (ty - py) * .06;
    if (Math.abs(nx - px) > .0005 || Math.abs(ny - py) > .0005) { px = nx; py = ny; root.style.setProperty('--kb-px', px.toFixed(4)); root.style.setProperty('--kb-py', py.toFixed(4)); rafId = requestAnimationFrame(loop); }
    else running = false;
  }
  if (!reduce && !coarse) {
    window.addEventListener('pointermove', function (e) {
      tx = (e.clientX / window.innerWidth) * 2 - 1; ty = (e.clientY / window.innerHeight) * 2 - 1;
      if (!running && !document.hidden) { running = true; rafId = requestAnimationFrame(loop); }
    }, { passive: true });
  }
  /* ═══ INTRO: shooting stars → click to enter (unlocks BGM) ═══ */
  var kbAudio = { play: null };
  var reveal = function () { requestAnimationFrame(function () { requestAnimationFrame(function () { root.classList.add('is-in'); }); }); };
  var introEl = $('[data-kb-intro]'), stage = $('.kb-stage');
  if (!C.intro || !introEl) { if (introEl) introEl.parentNode.removeChild(introEl); reveal(); }
  else (function intro() {
    var txt = C.introText && C.introText !== 'auto' ? C.introText : (coarse ? 'tap to enter' : 'click to enter');
    $('[data-kb-intro-text]').textContent = txt;
    stage.setAttribute('aria-hidden', 'true'); stage.inert = true;
    var cv = $('.kb-intro-sky'), ctx = cv.getContext && cv.getContext('2d');
    var W = 0, H = 0, dpr = Math.min(window.devicePixelRatio || 1, small ? 1.5 : 2), dots = [], mets = [], warp = false, next = .4, raf = 0, on = false, last = 0, t0 = performance.now();
    var head = (function () {
      var c = document.createElement('canvas'); c.width = c.height = 48; var g = c.getContext('2d'), rg = g.createRadialGradient(24, 24, 0, 24, 24, 24);
      rg.addColorStop(0, 'rgba(255,255,255,1)'); rg.addColorStop(.15, 'rgba(215,226,255,.9)'); rg.addColorStop(.4, 'rgba(61,99,255,.35)'); rg.addColorStop(1, 'rgba(35,64,255,0)');
      g.fillStyle = rg; g.fillRect(0, 0, 48, 48); return c;
    })();
    function size() {
      if (!ctx) return; var r = introEl.getBoundingClientRect(); W = Math.max(1, r.width); H = Math.max(1, r.height);
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      dots = []; var n = Math.round(Math.min(small ? 70 : 150, W * H / 9000));
      for (var i = 0; i < n; i++) dots.push({ x: Math.random() * W, y: Math.random() * H, r: .4 + Math.random() * 1.1, a: .1 + Math.random() * .55, p: 2 + Math.random() * 5, ph: Math.random() * 6.3 });
      draw(0, 0);
    }
    function spawn() {
      var ang = .62 + (Math.random() - .5) * .14, sp = warp ? 1800 + Math.random() * 1400 : 420 + Math.random() * 700;
      var fromTop = Math.random() < .7;
      mets.push({ x: fromTop ? Math.random() * W * 1.1 - W * .2 : -40, y: fromTop ? -40 : Math.random() * H * .6, dx: Math.cos(ang), dy: Math.sin(ang), v: sp,
        len: (warp ? 220 : 90) + Math.random() * 180, w: .7 + Math.random() * 1.3, s: 5 + Math.random() * 8, a: .55 + Math.random() * .45 });
    }
    function draw(t, dt) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1;
      ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = '#C9D4FF';
      for (var i = 0; i < dots.length; i++) { var d = dots[i]; ctx.globalAlpha = d.a * (.55 + .45 * Math.sin(t * 6.28 / d.p + d.ph)); ctx.fillRect(d.x, d.y, d.r, d.r); }
      ctx.globalCompositeOperation = 'lighter';
      for (var j = mets.length - 1; j >= 0; j--) {
        var m = mets[j]; m.x += m.dx * m.v * dt; m.y += m.dy * m.v * dt;
        if (m.x - m.dx * m.len > W + 20 || m.y - m.dy * m.len > H + 20) { mets.splice(j, 1); continue; }
        var tx = m.x - m.dx * m.len, ty = m.y - m.dy * m.len, g = ctx.createLinearGradient(m.x, m.y, tx, ty);
        g.addColorStop(0, 'rgba(235,240,255,' + m.a + ')'); g.addColorStop(.2, 'rgba(110,145,255,' + m.a * .7 + ')'); g.addColorStop(1, 'rgba(35,64,255,0)');
        ctx.globalAlpha = 1; ctx.strokeStyle = g; ctx.lineWidth = m.w; ctx.beginPath(); ctx.moveTo(m.x, m.y); ctx.lineTo(tx, ty); ctx.stroke();
        ctx.globalAlpha = m.a; ctx.drawImage(head, m.x - m.s, m.y - m.s, m.s * 2, m.s * 2);
      }
      ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
    }
    function loop(now) {
      if (!on) return; raf = requestAnimationFrame(loop);
      var dt = Math.min(.05, (now - last) / 1000); last = now;
      next -= dt; while (next <= 0) { spawn(); next += warp ? .012 : .18 + Math.random() * .5; }
      draw((now - t0) / 1000, dt);
    }
    if (ctx) {
      size(); window.addEventListener('resize', function () { if (introEl.parentNode) size(); }, { passive: true });
      if (!reduce) { on = true; last = performance.now(); raf = requestAnimationFrame(loop); }
    }
    try { introEl.focus({ preventScroll: true }); } catch (e) {}
    var entered = false;
    function enter() {
      if (entered) return; entered = true;
      if (kbAudio.play) kbAudio.play();                       // 사용자 클릭 안에서 바로 재생 → 자동재생 차단 없음
      stage.removeAttribute('aria-hidden'); stage.inert = false;
      var done = function () { on = false; cancelAnimationFrame(raf); if (introEl.parentNode) introEl.parentNode.removeChild(introEl); };
      if (reduce) { done(); reveal(); return; }
      warp = true; next = 0; introEl.classList.add('is-warp');
      setTimeout(function () { introEl.classList.add('is-leaving'); }, 650);
      setTimeout(reveal, 800);
      setTimeout(done, 2000);
    }
    introEl.addEventListener('click', enter);
    introEl.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ' || e.key === 'Spacebar') { e.preventDefault(); enter(); } });
  })();

  /* ── favicon ─────────────────────────────────────────── */
  if (C.favicon) {
    try {
      var FAV = isSrc(C.faviconUrl) ? C.faviconUrl : 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAABvklEQVR4Xu2bMVLDMBBFVwyncKtDUIUxl6BJmTYdFEBBCRTQUZKShkvgIRWHUJtriKHTrhkpJitZyu7r5CS25/v/9VpyDBTG9v45PKQbzDXnKUzd/wnnwVtEBWjxqnFyyrmzGugsXOEaA9EaI94BKkANtp2TOWoAyihAPKMUep+nmf96w784B+/DLduNMeFYvANUgDnzVwMoDyWwPc6kG3AmD2WximeeIt4BKsChlmud4n1AZ7FkbuCVkN7nU4h3gAqQssixw94H2N6fhaJ1Fi6IiI9kfBuOdw4+w7EbzHfOiyDeASpATnu1AHsfQDO/Xo4yT0E14fUd1wQ3gNaAnIiPgHgBDJ1j+wM6h4egvT1lvcRbLklX8IHu+vBbA6LsXPxzAHiJfYOuRYp3gAqQNNSRw/4ssFj5m1CzPfoABO0DthvzlPMaiHeACpDTXi3AXgN0PqAxxEdAvADsNSDF1LW73Ih3gAqQ22K1wz4nmGKP5/miiHeAClDUbxWSrAFT379vDfEOUAFasyw3oxpAM/9wj9cF7gC9evuf//xE5+1LI94BKkBpy9XGqAbQtTOGzFeNeAeoAFX7U1EUJTM/SK1eSH/aT4UAAAAASUVORK5CYII=';
      document.querySelectorAll('link[rel~="icon"], link[rel="shortcut icon"]').forEach(function (l) { l.parentNode.removeChild(l); });
      var li = document.createElement('link'); li.rel = 'icon'; li.type = 'image/png'; li.href = FAV; document.head.appendChild(li);
      var ap = document.createElement('link'); ap.rel = 'apple-touch-icon'; ap.href = FAV; document.head.appendChild(ap);
    } catch (e) {}
  }

  /* ── cursor: sparkle pointer + soft trailing light ─ */
  var fine = mq('(hover: hover) and (pointer: fine)');
  if (C.customCursor && fine) document.documentElement.classList.add('kb-cur');
  if (C.cursorGlow && fine && !reduce) {
    var cg = document.createElement('div'); cg.id = 'kb-glow'; cg.setAttribute('aria-hidden', 'true'); document.body.appendChild(cg);
    var gx = -100, gy = -100, mx = -100, my = -100, gRaf = 0, gOn = false;
    var gStep = function () {
      gx += (mx - gx) * .22; gy += (my - gy) * .22;
      cg.style.transform = 'translate3d(' + gx.toFixed(1) + 'px,' + gy.toFixed(1) + 'px,0)';
      if (Math.abs(mx - gx) + Math.abs(my - gy) > .3) gRaf = requestAnimationFrame(gStep); else gOn = false;
    };
    document.addEventListener('pointermove', function (e) {
      if (e.pointerType && e.pointerType !== 'mouse') return;
      mx = e.clientX; my = e.clientY; cg.classList.add('is-on');
      if (!gOn) { gOn = true; gRaf = requestAnimationFrame(gStep); }
    }, { passive: true });
    document.addEventListener('mouseleave', function () { cg.classList.remove('is-on'); });
  }

  /* ═══ MODAL ═══════════════════════════════════════════════ */
  var ruler = function (st) {
    var t = ''; for (var i = 0; i <= 24; i++) t += '<line x1="' + (i * 5 + .5) + '" y1="0" x2="' + (i * 5 + .5) + '" y2="' + (i % 6 === 0 ? 7 : 3) + '" stroke="#3D63FF" stroke-opacity="' + (i % 6 === 0 ? .9 : .45) + '" stroke-width="1"/>';
    return '<svg viewBox="0 0 121 8" style="' + st + '">' + t + '</svg>';
  };
  var DECO = {
    info: ruler('right:56px;top:24px;width:121px;height:8px;opacity:.7'),
    about: ruler('right:56px;top:24px;width:121px;height:8px;opacity:.7'),
    caution: ruler('right:56px;top:24px;width:121px;height:8px;opacity:.7'),
    ng: ruler('right:56px;top:24px;width:121px;height:8px;opacity:.7'),
    links: ruler('right:56px;top:24px;width:121px;height:8px;opacity:.7')
  };
  var TITLE = { info: 'INFO', about: 'ABOUT', caution: 'CAUTION', ng: 'NG', links: 'LINKS' };

  var portal = document.createElement('div');
  portal.id = 'kb-portal'; portal.hidden = true;
  if (reduce) portal.classList.add('kb-still');
  portal.innerHTML =
    '<div class="kb-overlay" data-kb-close><div class="kb-grain"></div></div>' +
    '<div class="kb-dialog" role="dialog" aria-modal="true" aria-labelledby="kb-dtitle" tabindex="-1">' +
      '<div class="kb-grain" aria-hidden="true"></div><div class="kb-deco" aria-hidden="true"></div>' +
      '<header class="kb-dhead"><span class="kb-dstar" aria-hidden="true"></span><h2 class="kb-dtitle" id="kb-dtitle"></h2>' +
        '<button type="button" class="kb-close" aria-label="닫기"><svg viewBox="0 0 10 10" aria-hidden="true"><path d="M1 1 L9 9 M9 1 L1 9" stroke="currentColor" stroke-width="1"/></svg></button>' +
      '</header>' +
      '<div class="kb-dbody" tabindex="0"></div>' +
    '</div>';
  document.body.appendChild(portal);
  applyVars(portal);

  /* ── selection glow: soft cobalt boxes behind dragged text ── */
  if (C.selectionGlow && window.getSelection && document.createRange) {
    portal.classList.add('kb-selfx');
    var selRaf = 0;
    var paintSel = function () {
      selRaf = 0;
      var body = portal.querySelector('.kb-dbody'); if (!body) return;
      var layer = body.querySelector('.kb-sel');
      if (!layer) { layer = document.createElement('div'); layer.className = 'kb-sel'; layer.setAttribute('aria-hidden', 'true'); body.insertBefore(layer, body.firstChild); }
      var sel = window.getSelection(), html = '';
      if (sel && sel.rangeCount && !sel.isCollapsed && body.contains(sel.anchorNode) && body.contains(sel.focusNode)) {
        var br = body.getBoundingClientRect(), rects = sel.getRangeAt(0).getClientRects(), lines = [];
        for (var i = 0; i < rects.length; i++) {
          var r = rects[i]; if (r.width < 1 || r.height < 1) continue;
          var top = r.top - br.top + body.scrollTop, left = r.left - br.left + body.scrollLeft, hit = null;
          for (var j = 0; j < lines.length; j++) if (Math.abs(lines[j].t - top) < r.height * .5) { hit = lines[j]; break; }
          if (hit) { var nl = Math.min(hit.l, left), nr = Math.max(hit.l + hit.w, left + r.width); hit.l = nl; hit.w = nr - nl; hit.h = Math.max(hit.h, r.height); }
          else lines.push({ t: top, l: left, w: r.width, h: r.height });
        }
        html = lines.map(function (L) { return '<i style="left:' + (L.l - 3).toFixed(1) + 'px;top:' + (L.t + 1).toFixed(1) + 'px;width:' + (L.w + 6).toFixed(1) + 'px;height:' + (L.h - 2).toFixed(1) + 'px"></i>'; }).join('');
      }
      if (layer.__h !== html) { layer.innerHTML = html; layer.__h = html; }
    };
    document.addEventListener('selectionchange', function () { if (st.open && !selRaf) selRaf = requestAnimationFrame(paintSel); });
    window.addEventListener('resize', function () { if (st.open && !selRaf) selRaf = requestAnimationFrame(paintSel); }, { passive: true });
  }

  var dialog = portal.querySelector('.kb-dialog'), dbody = portal.querySelector('.kb-dbody');
  var st = { open: false, kind: null, closing: 0, trigger: null, scrollY: 0 };

  function lockScroll() {
    if (root.classList.contains('kb-fs')) { root.style.overflowY = 'hidden'; return; }
    st.scrollY = window.pageYOffset || document.documentElement.scrollTop || 0;
    var b = document.body.style;
    st.bodyPrev = { position: b.position, top: b.top, left: b.left, right: b.right, width: b.width, overflow: b.overflow };
    b.position = 'fixed'; b.top = -st.scrollY + 'px'; b.left = '0'; b.right = '0'; b.width = '100%'; b.overflow = 'hidden';
  }
  function unlockScroll() {
    if (root.classList.contains('kb-fs')) { root.style.overflowY = ''; return; }
    if (!st.bodyPrev) return; var b = document.body.style, p = st.bodyPrev;
    b.position = p.position; b.top = p.top; b.left = p.left; b.right = p.right; b.width = p.width; b.overflow = p.overflow;
    window.scrollTo(0, st.scrollY); st.bodyPrev = null;
  }

  function renderLinks(host) {
    var ul = host.querySelector('[data-kb-links]'); if (!ul) return;
    var star = '<span class="kb-link-star" aria-hidden="true"></span>';
    var arrow = '<span class="kb-link-arrow" aria-hidden="true"><svg viewBox="0 0 10 10"><path d="M2 8 L8 2 M3.5 2 H8 V6.5" fill="none" stroke="currentColor" stroke-width="1"/></svg></span>';
    (C.links || []).forEach(function (L) {
      var li = document.createElement('li'), ok = isUrl(L.url), a, label = String(L.label || 'LINK').toUpperCase();
      if (ok) {
        a = document.createElement('a'); a.href = L.url; a.target = '_blank'; a.rel = 'noopener noreferrer';
        a.setAttribute('aria-label', label + ' — 새 탭에서 열림');
      } else {
        a = document.createElement('button'); a.type = 'button'; a.setAttribute('aria-disabled', 'true');
        a.setAttribute('aria-label', label + ' — 아직 주소가 연결되지 않았습니다');
        a.classList.add('is-empty');
      }
      a.classList.add('kb-link');
      a.innerHTML = star + '<span class="kb-link-txt"><span class="kb-link-name"></span><span class="kb-link-note"></span></span>' + arrow;
      a.querySelector('.kb-link-name').textContent = label;
      var note = a.querySelector('.kb-link-note');
      if (ok) { var u = new URL(L.url, location.href); note.textContent = (u.hostname.replace(/^www\./, '') + u.pathname.replace(/\/$/, '')).slice(0, 40); }
      else {
        note.textContent = '—';
        a.addEventListener('click', function () { note.textContent = '준비 중'; a.classList.add('is-nudge'); clearTimeout(a._t); a._t = setTimeout(function () { note.textContent = '—'; a.classList.remove('is-nudge'); }, 1600); });
      }
      li.appendChild(a); ul.appendChild(li);
    });
  }

  function openModal(kind, trigger) {
    var tpl = document.getElementById('kb-tpl-' + kind); if (!tpl) return;
    if (st.open && st.kind === kind) return;
    clearTimeout(st.closing); st.closing = 0;
    dbody.innerHTML = '';
    dbody.appendChild(tpl.content ? tpl.content.cloneNode(true) : document.createRange().createContextualFragment(tpl.innerHTML));
    if (kind === 'links') renderLinks(dbody);
    portal.querySelector('.kb-dtitle').textContent = TITLE[kind] || kind;
    portal.querySelector('.kb-deco').innerHTML = DECO[kind] || '';
    dialog.setAttribute('data-kind', kind);
    dbody.scrollTop = 0;
    if (!st.open) {
      st.trigger = trigger || document.activeElement;
      lockScroll();
      root.setAttribute('aria-hidden', 'true'); root.inert = true;
      portal.hidden = false;
      void portal.offsetWidth;
      portal.classList.add('is-open');
    }
    st.open = true; st.kind = kind;
    setTimeout(function () { try { dialog.focus({ preventScroll: true }); } catch (e) { dialog.focus(); } }, 20);
  }
  function closeModal() {
    if (!st.open) return;
    st.open = false; st.kind = null;
    portal.classList.remove('is-open');
    root.removeAttribute('aria-hidden'); root.inert = false;
    unlockScroll();
    var t = st.trigger; st.trigger = null;
    if (t && t.focus) { try { t.focus({ preventScroll: true }); } catch (e) { t.focus(); } }
    st.closing = setTimeout(function () { if (!st.open) { portal.hidden = true; dbody.innerHTML = ''; } st.closing = 0; }, reduce ? 0 : 520);
  }

  root.querySelectorAll('[data-kb-open]').forEach(function (b) {
    b.addEventListener('click', function () {
      b.classList.remove('is-flash'); void b.offsetWidth; b.classList.add('is-flash');
      setTimeout(function () { b.classList.remove('is-flash'); }, 750);
      openModal(b.getAttribute('data-kb-open'), b);
    });
  });
  var downOutside = false;
  portal.addEventListener('pointerdown', function (e) { downOutside = !dialog.contains(e.target); });
  portal.addEventListener('click', function (e) {
    if (e.target.closest('.kb-close')) { closeModal(); return; }
    if (!dialog.contains(e.target) && downOutside) closeModal();
  });
  document.addEventListener('keydown', function (e) {
    if (!st.open) return;
    if (e.key === 'Escape' || e.key === 'Esc') { e.preventDefault(); closeModal(); return; }
    if (e.key === 'Tab') {
      var fs = Array.prototype.filter.call(dialog.querySelectorAll('a[href],button:not([disabled]),[tabindex]:not([tabindex="-1"])'), function (n) { return n.offsetParent !== null; });
      if (!fs.length) { e.preventDefault(); return; }
      var first = fs[0], lastEl = fs[fs.length - 1], a = document.activeElement;
      if (e.shiftKey && (a === first || a === dialog)) { e.preventDefault(); lastEl.focus(); }
      else if (!e.shiftKey && (a === lastEl || !dialog.contains(a))) { e.preventDefault(); first.focus(); }
    }
  });

  /* ═══ BGM PLAYER ══════════════════════════════════════════ */
  (function player() {
    var P = $('[data-kb-player]'), bPlay = $('[data-kb-play]'), seek = $('[data-kb-seek]'), vol = $('[data-kb-vol]');
    var bLoop = $('[data-kb-loop]'), bMute = $('[data-kb-mute]'), tEl = $('[data-kb-time]');
    var A = C.audio, has = isSrc(A.url);
    $('[data-kb-title]').textContent = A.title || (has ? 'untitled' : '');
    $('[data-kb-artist]').textContent = A.artist || '';
    var fmt = function (s) { if (!isFinite(s) || s < 0) s = 0; var m = Math.floor(s / 60), x = Math.floor(s % 60); return m + ':' + (x < 10 ? '0' : '') + x; };
    var setP = function (r, v) { r.style.setProperty('--p', v + '%'); };
    var v0 = clamp(A.volume, 0, 1); vol.value = Math.round(v0 * 100); setP(vol, v0 * 100);
    bLoop.setAttribute('aria-pressed', A.loop ? 'true' : 'false');

    if (!has) {
      P.classList.add('is-empty'); bPlay.setAttribute('aria-disabled', 'true'); bPlay.setAttribute('aria-label', '재생할 음원이 지정되지 않았습니다');
      seek.disabled = true; vol.disabled = true; return;
    }
    var au = new Audio(); au.preload = 'metadata'; au.loop = !!A.loop; au.volume = 0; au.src = A.url;
    var target = v0, fadeT = 0, started = false;
    function fadeTo(to, ms, done) {
      clearInterval(fadeT); var from = au.volume, st = Date.now();
      fadeT = setInterval(function () {
        var k = Math.min(1, (Date.now() - st) / ms), e = k * k * (3 - 2 * k);
        try { au.volume = Math.max(0, Math.min(1, from + (to - from) * e)); } catch (x) {}
        if (k >= 1) { clearInterval(fadeT); if (done) done(); }
      }, 40);
    }
    var seeking = false, broken = false;
    if ('mediaSession' in navigator && window.MediaMetadata) { try { navigator.mediaSession.metadata = new MediaMetadata({ title: A.title || '', artist: A.artist || '' }); } catch (e) {} }

    function ui() { var playing = !au.paused && !au.ended; P.classList.toggle('is-playing', playing); bPlay.setAttribute('aria-label', playing ? '일시정지' : '재생'); }
    function time() {
      var d = au.duration;
      if (!seeking && isFinite(d) && d > 0) { var r = au.currentTime / d * 100; seek.value = Math.round(r * 10); setP(seek, r); }
      tEl.textContent = fmt(au.currentTime);
    }
    function play() {
      if (broken) return;
      var ms = started ? 1200 : clamp(A.fadeInSeconds, 0, 30) * 1000;   // 첫 재생은 길게, 이후 재개는 짧게 페이드인
      clearInterval(fadeT); try { au.volume = 0; } catch (x) {}
      var go = function () { started = true; fadeTo(target, Math.max(ms, 1)); };
      try { var p = au.play(); if (p && p.then) p.then(go, function () { ui(); }); else go(); } catch (e) {}
    }
    function softPause() { fadeTo(0, 450, function () { au.pause(); }); }
    au.addEventListener('play', ui); au.addEventListener('pause', ui); au.addEventListener('ended', ui);
    au.addEventListener('timeupdate', time); au.addEventListener('loadedmetadata', time); au.addEventListener('durationchange', time);
    au.addEventListener('error', function () {
      broken = true; P.classList.remove('is-playing'); P.classList.add('is-empty');
      bPlay.setAttribute('aria-disabled', 'true'); bPlay.setAttribute('aria-label', '음원을 불러오지 못했습니다'); seek.disabled = true;
    });

    bPlay.addEventListener('click', function () { if (broken) return; au.paused ? play() : softPause(); });
    seek.addEventListener('input', function () { seeking = true; setP(seek, seek.value / 10); });
    seek.addEventListener('change', function () { var d = au.duration; if (isFinite(d)) au.currentTime = seek.value / 1000 * d; seeking = false; });
    vol.addEventListener('input', function () { var v = vol.value / 100; target = v; clearInterval(fadeT); au.volume = v; setP(vol, vol.value); if (v > 0 && au.muted) { au.muted = false; bMute.setAttribute('aria-pressed', 'false'); } });
    bMute.addEventListener('click', function () { au.muted = !au.muted; bMute.setAttribute('aria-pressed', au.muted ? 'true' : 'false'); bMute.setAttribute('aria-label', au.muted ? '음소거 해제' : '음소거'); });
    bLoop.addEventListener('click', function () { au.loop = !au.loop; bLoop.setAttribute('aria-pressed', au.loop ? 'true' : 'false'); });

    kbAudio.play = play;
    if (A.playOnFirstInteraction && !(C.intro && introEl)) {
      var first = function (e) {
        document.removeEventListener('click', first, true); document.removeEventListener('keydown', first, true);
        if (e && e.target && e.target.closest && e.target.closest('[data-kb-player]')) return;
        if (au.paused) play();
      };
      document.addEventListener('click', first, true);
      document.addEventListener('keydown', first, true);
    }
  })();
})();
