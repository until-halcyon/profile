/* KABI . 음악은 bgm.js, 링크는 config.js, 소개글은 index.html 에서 고치세요. */
(function () {
  'use strict';
  var root = document.getElementById('kabi');
  if (!root || root.dataset.ready) return;
  root.dataset.ready = '1';

  var U = window.KABI_CONFIG || {}, C = Object.assign({ intro: true, introText: 'auto', customCursor: true, selectionGlow: true, animations: true, links: [] }, U);
  C.audio = Object.assign({ url: '', title: '', artist: '', volume: .2, fadeInSeconds: 4, loop: true, playOnFirstInteraction: true }, U.audio || {}, window.KABI_BGM || {});
  var mq = function (q) { return window.matchMedia(q).matches; };
  var still = mq('(prefers-reduced-motion: reduce)') || C.animations === false;
  var fine = mq('(hover: hover) and (pointer: fine)');
  var $ = function (s, e) { return (e || root).querySelector(s); };
  var clamp = function (x, a, b) { return x < a ? a : x > b ? b : x; };
  var num = function (x, d) { x = parseFloat(x); return isNaN(x) ? d : x; };
  if (still) root.classList.add('still');
  if (C.customCursor && fine) root.classList.add('cur');

  /* ═══ 별: 가운데가 뚫린 크롬 별. 화면 주사율 그대로 바로 그림 (이미지 파일 없음) ═══ */
  var spin = 0, spinTo = 0;
  var turn = function () { if (!still) spinTo += Math.PI * 2; };
  (function () {
    var cv = $('.star'), gl = cv.getContext('webgl', { alpha: true, antialias: true });
    var fail = function () { cv.hidden = true; $('.star-alt').removeAttribute('hidden'); };
    if (!gl) return fail();
    /* 모양: 바깥 윤곽 OUT, 안쪽 구멍 HOLE (같은 순서의 꼭짓점 10개씩) · H 두께. */
    var OUT = [[-0.3378, 0.5763], [-0.0592, 0.3664], [1.0019, 0.6832], [0.4676, 0.0878], [0.9027, -0.2748], [0.0477, -0.229], [-0.4408, -0.6832], [-0.4561, -0.2176], [-1.0019, -0.1336], [-0.4179, 0.1641]], HOLE = [[-0.2586, 0.3514], [-0.0813, 0.227], [0.5932, 0.4424], [0.2902, 0.0783], [0.5352, -0.1227], [0.0065, -0.1055], [-0.3173, -0.3918], [-0.3262, -0.113], [-0.6027, -0.0639], [-0.3292, 0.0818]], H = .070, NU = 6, NS = 14, V = [], K = [], E = [], I = [], SG = [], NX = [], i, k, s, sd;
    [OUT, HOLE].forEach(function (L) { L.forEach(function (p, i) { var q = L[(i + 1) % 10], n = L[(i + 2) % 10]; SG.push(p[0], p[1], q[0], q[1]); NX.push(n[0], n[1]); }); });
    var near = function (x, y) {   /* 모서리까지 거리 (안쪽으로 꺾인 곳도 뾰족하게) */
      var m = 9, D = 0; for (var i = 0; i < 20; i++) {
        var ax = SG[i * 4], ay = SG[i * 4 + 1], bx = SG[i * 4 + 2], by = SG[i * 4 + 3], ux = bx - ax, uy = by - ay, l = ux * ux + uy * uy, h = ((x - ax) * ux + (y - ay) * uy) / l, q = Math.abs((x - ax) * uy - (y - ay) * ux) / Math.sqrt(l);
        if (h >= 0 && h <= 1) { if (q * q < m) { m = q * q; D = q; } }
        else if (h > 1) { var wx = NX[i * 2] - bx, wy = NX[i * 2 + 1] - by, vx = x - bx, vy = y - by, w = Math.sqrt(wx * wx + wy * wy); if (vx * wx + vy * wy < 0 && vx * vx + vy * vy < m) { m = vx * vx + vy * vy; D = Math.max(q, Math.abs(vx * wy - vy * wx) / w); } }
      } return D; };
    var mix = function (a, b, t) { return a + (b - a) * t; };
    for (i = 0; i < 10; i++) {
      var a = OUT[i], b = OUT[(i + 1) % 10], c = HOLE[i], d = HOLE[(i + 1) % 10];
      for (sd = 1; sd > -2; sd -= 2) {
        var base = V.length / 3;
        for (k = 0; k <= NU; k++) for (s = 0; s <= NS; s++) { var u = k / NU, v = .5 - .5 * Math.cos(s / NS * Math.PI), x = mix(mix(a[0], b[0], u), mix(c[0], d[0], u), v), y = mix(mix(a[1], b[1], u), mix(c[1], d[1], u), v), e = s === 0 || s === NS ? 0 : clamp(near(x, y) / .042, 0, 1); V.push(x, y, sd * H * (1 - Math.pow(1 - e, 1.6))); K.push(0, 0, sd); E.push((mix(a[0], b[0], u) + mix(c[0], d[0], u)) / 2, (mix(a[1], b[1], u) + mix(c[1], d[1], u)) / 2); }
        for (k = 0; k < NU; k++) for (s = 0; s < NS; s++) { var p = base + k * (NS + 1) + s; I.push(p, p + 1, p + NS + 1, p + 1, p + NS + 2, p + NS + 1); }
      }
    }
    var VS = 'precision highp float; uniform mat3 M; uniform mat4 Q; uniform float B; attribute vec3 p; attribute vec3 k; attribute vec2 r; varying vec3 P,Y; varying vec3 C; void main(){P=p;C=k;vec3 v=M*(Q*vec4(mix(r,p.xy,B),p.z*mix(.18,1.,B),1.)).xyz;Y=v;gl_Position=vec4(v.xy/1.56,-v.z*.4,1.);}';
        var FS = `precision highp float; uniform mat3 M; uniform mat4 Q; uniform vec4 G[20]; uniform vec2 J[20]; uniform float W,F,Z; varying vec3 P,Y,C;
void main(){float m=9.,d=0.;vec2 o=vec2(0.);
for(int i=0;i<20;i++){vec2 u=G[i].zw-G[i].xy,a=P.xy-G[i].xy;float L=length(u),h=dot(a,u)/L;vec2 n=vec2(u.y,-u.x)/L;float q=dot(a,n);
if(h>=0.&&h<=L){if(q*q<m){m=q*q;d=abs(q);o=q>0.?-n:n;}}
else if(h>L){vec2 b=P.xy-G[i].zw,w=J[i]-G[i].zw;float l=dot(b,b);if(dot(b,w)<0.&&l<m){m=l;vec2 n2=vec2(w.y,-w.x)/length(w);float q2=dot(b,n2);if(abs(q)>abs(q2)){d=abs(q);o=q>0.?-n:n;}else{d=abs(q2);o=q2>0.?-n2:n2;}}}}
mat3 S=mat3(Q[0].xyz,Q[1].xyz,Q[2].xyz);
vec3 v=Y,e=normalize(vec3(v.xy*.5,-1.5));float c=0.;
for(int j=0;j<6;j++){float k=max(d+(float(j)-2.5)/6.*Z*1.3,0.);                /* 모서리 줄이 깨지지 않게 여섯 번 나눠 평균 */
float g=2.3*(1.-smoothstep(.003,.019,k))+.85*smoothstep(.016,.023,k)*(1.-smoothstep(.026,.052,k));
vec3 N=normalize(M*(S*normalize(vec3(o*g,C.z<0.?-1.:1.))));if(N.z<0.)N=-N;vec3 r=reflect(e,N);float y=r.y*.86-r.x*.50;
float s=mix(.50,.88,smoothstep(-.46,.30,y));
s=mix(s,.04,smoothstep(.42,.56,y));s=mix(s,1.,smoothstep(.70,.82,y));
s=mix(s,1.,smoothstep(-.42,-.54,y));s=mix(s,.05,smoothstep(-.62,-.76,y));s=mix(s,.55,smoothstep(-.84,-.97,y));c+=s/6.;}
float w=(dot(v.xy,vec2(.86,.50))-W)*5.;c+=exp(-w*w)*.55+exp(-(w+1.7)*(w+1.7)*9.)*.35;   /* 스치는 빛 */
gl_FragColor=vec4(vec3(clamp(F<0.?c*(1.+F):mix(c,1.,F),0.,1.)),1.);}`;
    var mk = function (ty, src) { var o = gl.createShader(ty); gl.shaderSource(o, src); gl.compileShader(o); return o; };
    var pr = gl.createProgram(); gl.attachShader(pr, mk(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, mk(gl.FRAGMENT_SHADER, FS)); gl.bindAttribLocation(pr, 0, 'p'); gl.bindAttribLocation(pr, 1, 'k'); gl.bindAttribLocation(pr, 2, 'r'); gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return fail();
    gl.useProgram(pr); gl.enable(gl.DEPTH_TEST); gl.clearColor(0, 0, 0, 0);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(V), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(K), gl.STATIC_DRAW); gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(E), gl.STATIC_DRAW); gl.enableVertexAttribArray(2); gl.vertexAttribPointer(2, 2, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(I), gl.STATIC_DRAW);
    var U = function (n) { return gl.getUniformLocation(pr, n); }, uM = U('M'), uQ = U('Q'), uB = U('B'), uW = U('W'), uF = U('F'), uZ = U('Z'); gl.uniform4fv(U('G'), new Float32Array(SG)); gl.uniform2fv(U('J'), new Float32Array(NX));
    var css = 300, res = 2, slow = 0, mx = 0, my = 0, tx = 0, ty = 0, clock = 0, last = 0, mat = null, making = still ? 9 : 0, started = C.intro === false, life = 0, spun = false, lit = 0;
    /* 변신: 가지런히 겹친 얇은 별 윤곽이 물결치다가, 클릭하면 서로 반대로 휙휙 돌다가 하나씩 연달아 꽂히고, 마지막에 터지듯 크롬 별이 됨 */
    var ONE = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1], RINGS = 7, THIN = .15, BIG = 1.5, LAND = 1.58, MX = -.03, MY = -.01;
    var snap = function (u) { u = clamp(u, 0, 1); if (u < .78) { u /= .78; return 1.05 * (u < .5 ? 4 * u * u * u : 1 - Math.pow(2 - 2 * u, 3) / 2); } u = (u - .78) / .22; return 1.05 - .05 * u * u * (3 - 2 * u); };   /* 살짝 지나쳤다가 철컥 */
    var hitAt = function (i) { return LAND - i * .075; };   /* i번째 겹이 꽂히는 순간 (안쪽이 마지막) */
    function rings() {
      var out = [], calm = 1 - clamp(making / .5, 0, 1), wind = Math.sin(clamp(making / .3, 0, 1) * Math.PI);
      for (var i = 0; i < RINGS; i++) {
        var odd = i % 2 ? -1 : 1, last = i === RINGS - 1, land = hitAt(i), j = clamp((making - land + .24) / .24, 0, 1), s0 = .34 + i * .11, u = clamp((making - .12 - (RINGS - 1 - i) * .025) / (land - .16), 0, 1), e = 1 - Math.pow(1 - u, 2.6);
        var busy = Math.sin(u * Math.PI), s = s0 * (1 - .16 * wind) * (1 + busy * (.20 + .16 * Math.sin(i * 2.4 + making * 9))); s = s + (1 - s) * j * j * j; if (last) s = 1 - .16 * wind + .10 * busy * (1 - j);
        var A = (.36 * Math.sin(life * 1.1 - i * .4) + .10) * calm + Math.PI * 2 * (2 + (i % 3 === 0 ? 1 : 0)) * e * odd, B = .22 * Math.sin(life * .8 - i * .4 + 1) * calm + busy * .38 * Math.sin(making * 6 + i * .5), D = busy * .26 * odd, c = Math.cos(B), n = Math.sin(B), f = Math.sin(A), g = Math.cos(D), h = Math.sin(D); e = Math.cos(A);
        out.push({ Q: [e * g * s, (c * h + n * f * g) * s, (n * h - c * f * g) * s, 0, -e * h * s, (c * g - n * f * h) * s, (n * g + c * f * h) * s, 0, f * s, -n * e * s, c * e * s, 0, MX * (1 - s), MY * (1 - s), 0, 1], in: making > land });
      }
      return out; }
    function size() { css = cv.offsetWidth || css; var w = Math.round(css * Math.min(res, Math.max(1.5, devicePixelRatio || 1))); if (cv.width !== w) { cv.width = cv.height = w; gl.viewport(0, 0, w, w); } }
    function draw() {
      var A = .1 * Math.sin(clock * .5) + my * .16, B = clamp(.32 * Math.sin(clock * .62) + mx * .38, -.6, .6) + spin, D = .03 * Math.sin(clock * .4), z = snap(making / 1.3), rest = 1 - z; rest *= .0;
      var c = Math.cos(A), s = Math.sin(A), e = Math.cos(B), f = Math.sin(B), g = Math.cos(D), h = Math.sin(D);
      gl.uniformMatrix3fv(uM, false, mat = [e * g, c * h + s * f * g, s * h - c * f * g, -e * h, c * g - s * f * h, s * g + c * f * h, f, -s * e, c * e]);
      gl.uniform1f(uW, still ? 9 : lit * 1.9 % 11 - 1.9); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.uniform1f(uF, 0); gl.uniform1f(uB, 1); gl.uniform1f(uZ, 3.12 / cv.width);
      if (making > 2.5) { gl.uniformMatrix4fv(uQ, false, ONE); gl.drawElements(gl.TRIANGLES, I.length, gl.UNSIGNED_SHORT, 0); return; }
      var n = 0, i, k, w, glow = 0, boom = making - LAND; for (i = RINGS - 1; i > 0; i--) if (making > hitAt(i)) { n++; glow = Math.max(glow, .55 * (1 - (making - hitAt(i)) / .09)); }
      w = boom < 0 ? THIN + n * .045 : THIN + .3 + (.7 - THIN) * snap(boom / .3 + .25); if (boom > 0) glow = Math.max(0, 1 - boom / .22);
      rings().forEach(function (q, i) {
        var top = i === RINGS - 1, a; if ((q.in && !top)) return; a = top ? w : THIN; k = 1; if (top) { k = 1 + .035 * Math.max(0, glow) + (boom > 0 ? .13 * Math.exp(-boom * 9) * Math.cos(boom * 20) : 0); q.Q = q.Q.map(function (v, m) { return m < 12 ? v * k : v; }); }
        gl.uniform1f(uB, a); gl.uniform1f(uZ, 3.12 / cv.width / Math.min(1, a)); gl.uniformMatrix4fv(uQ, false, q.Q); gl.uniform1f(uF, top ? Math.max(0, glow) : 0); gl.drawElements(gl.TRIANGLES, I.length, gl.UNSIGNED_SHORT, 0); });
      /* 터질 때 바깥으로 퍼지는 윤곽 */
      if (boom > 0) for (i = 0; i < 3; i++) { var u = clamp((boom - i * .07) / .5, 0, 1); if (u <= 0 || u >= 1) continue; k = 1 + .46 * (1 - Math.pow(1 - u, 3)); w = .10 * (1 - u) + .015; gl.uniform1f(uB, w); gl.uniform1f(uZ, 3.12 / cv.width / w); gl.uniformMatrix4fv(uQ, false, [k, 0, 0, 0, 0, k, 0, 0, 0, 0, k, 0, 0, 0, -.03, 1]); gl.uniform1f(uF, -u); gl.drawElements(gl.TRIANGLES, I.length, gl.UNSIGNED_SHORT, 0); }
    }
    function loop(now) {
      requestAnimationFrame(loop); var ms = now - last, dt = clamp(ms / 1000, 0, .05); last = now; if (document.hidden) return;
      slow = ms > 30 && ms < 400 ? slow + 1 : Math.max(0, slow - 1); if (slow > 20 && res > 1) { res = res > 1.5 ? 1.5 : 1; slow = 0; size(); }   // 느린 기기에서는 해상도를 낮춤
      clock += dt; life += dt; if (started && making < 9) making += dt * .95; lit += dt; if (making > LAND + .34 && !spun) { spun = true; turn(); } if (making > 1.95) root.classList.remove('making');
      mx += (tx - mx) * (1 - Math.exp(-dt * 5)); my += (ty - my) * (1 - Math.exp(-dt * 5)); spin += (spinTo - spin) * (1 - Math.exp(-dt * 3.2)); if (spinTo - spin < .0005) spin = spinTo = 0; draw();
    }
    size(); draw(); addEventListener('resize', function () { size(); draw(); }); cv.addEventListener('webglcontextlost', function () { root.classList.remove('making'); fail(); });
    if (!still) { root.classList.add('making'); $('.enter').addEventListener('click', function () { started = true; }); requestAnimationFrame(loop); }
    if (fine && !still) document.addEventListener('pointermove', function (e) { var r = cv.getBoundingClientRect(); tx = clamp((e.clientX - r.left - r.width / 2) / 460, -1, 1); ty = clamp((e.clientY - r.top - r.height / 2) / 400, -1, 1); }, { passive: true });
  })();

  /* ═══ 내용 ═══ */
  var sheet = $('.sheet'), body = $('.body'), open = null, from = null;

  var isUrl = function (u) { try { return !!u && /^https?:$/.test(new URL(u, location.href).protocol) && /^(https?:)?\/\//.test(u.trim()); } catch (e) { return false; } };
  function links() {
    var ul = $('.links', body); if (!ul) return;
    (C.links || []).forEach(function (L) {
      var ok = isUrl(L.url), a = document.createElement(ok ? 'a' : 'button'), li = document.createElement('li'), name = String(L.label || 'LINK').toUpperCase();
      if (ok) { a.href = L.url; a.target = '_blank'; a.rel = 'noopener noreferrer'; a.setAttribute('aria-label', name + ' — 새 탭에서 열림'); } else { a.type = 'button'; a.className = 'off'; }
      a.innerHTML = '<span></span><svg viewBox="0 0 10 10" aria-hidden="true"><path d="M2 8 L8 2 M3.4 2 H8 V6.6" fill="none" stroke="currentColor" stroke-width="1.3"/></svg><em></em>';
      a.firstChild.textContent = name;
      if (!ok) a.addEventListener('click', function () { var e = a.querySelector('em'); e.textContent = '준비 중'; clearTimeout(a._t); a._t = setTimeout(function () { e.textContent = ''; }, 1500); });
      li.appendChild(a); ul.appendChild(li);
    });
  }
  function spoiler() {
    var s = $('.spoiler', body); if (!s) return;
    var tog = function () { var on = s.classList.toggle('pin'); s.classList.toggle('on', on); s.setAttribute('aria-pressed', on); };
    s.addEventListener('click', function () { if (getSelection().isCollapsed) tog(); });
    s.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tog(); } });
  }
  function go(name, btn) {
    if (open === name) { close(); return; }
    var was = open; open = name; from = btn || from;
    root.querySelectorAll('.menu button').forEach(function (b) { b.setAttribute('aria-expanded', b.dataset.open === name); });
    var fill = function () {
      if (open !== name) return;
      getSelection().removeAllRanges(); body.textContent = ''; body.appendChild(document.getElementById('t-' + name).content.cloneNode(true)); body.scrollTop = 0;
      $('.sheet h2').textContent = name.toUpperCase(); links(); spoiler();
      sheet.hidden = false; root.classList.add('open'); void sheet.offsetWidth; sheet.classList.add('in');
      sheet.focus({ preventScroll: true });
    };
    turn(); if (was) { sheet.classList.remove('in'); setTimeout(fill, still ? 0 : 170); } else fill();
  }
  function close() {
    if (!open) return; open = null; root.classList.remove('open'); sheet.classList.remove('in');
    root.querySelectorAll('.menu button').forEach(function (b) { b.setAttribute('aria-expanded', 'false'); });
    setTimeout(function () { if (!open) { sheet.hidden = true; body.textContent = ''; } }, still ? 0 : 320);
    if (from) from.focus({ preventScroll: true });
  }
  root.querySelectorAll('.menu button').forEach(function (b) { b.addEventListener('click', function () { go(b.dataset.open, b); }); });
  $('.x').addEventListener('click', close);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
  var out = false; document.addEventListener('pointerdown', function (e) { out = !!open && !e.target.closest('.sheet, .menu, .player'); });
  document.addEventListener('click', function (e) { if (out && open && !e.target.closest('.sheet, .menu, .player')) close(); out = false; });

  /* ── 트리거 워닝: 클릭하거나 드래그하면 보임 ── */
  document.addEventListener('selectionchange', function () {
    var s = getSelection(), sp = open && $('.spoiler', body); if (!sp || sp.classList.contains('pin')) return;
    sp.classList.toggle('on', s.rangeCount > 0 && !s.isCollapsed && s.getRangeAt(0).intersectsNode(sp));
  });

  /* ═══ BGM ═══ */
  var playBgm = function () {};
  (function () {
    var P = $('.player'), bp = $('.play'), mute = $('.mute'), vol = $('.vol'), O = C.audio, box = $('.marq'), run = box.firstElementChild, seg = run.firstElementChild, target = clamp(num(O.volume, .2), 0, 1);
    seg.children[0].textContent = O.title || ''; seg.children[1].textContent = O.artist || '';
    function fit() { box.classList.remove('run'); while (run.children.length > 1) run.lastChild.remove(); if (!still && seg.offsetWidth > box.clientWidth + 1) { var c = seg.cloneNode(true); c.setAttribute('aria-hidden', 'true'); run.appendChild(c); box.classList.add('run'); box.style.setProperty('--t', Math.max(7, seg.offsetWidth / 24) + 's'); } }
    fit(); addEventListener('resize', fit); if (document.fonts) document.fonts.ready.then(fit);
    vol.value = Math.round(target * 100); vol.style.setProperty('--p', vol.value + '%');
    if (!O.url) { P.classList.add('none'); [bp, mute, vol].forEach(function (e) { e.disabled = true; }); return; }
    var au = new Audio(), ft = 0, began = false; au.preload = 'metadata'; au.loop = O.loop !== false; au.volume = 0; au.src = O.url;
    function fade(to, ms, cb) { clearInterval(ft); var a = au.volume, t0 = Date.now(); ft = setInterval(function () { var k = Math.min(1, (Date.now() - t0) / ms); au.volume = clamp(a + (to - a) * k * k * (3 - 2 * k), 0, 1); if (k === 1) { clearInterval(ft); if (cb) cb(); } }, 40); }
    function ui() { var on = !au.paused; P.classList.toggle('on', on); bp.setAttribute('aria-label', on ? '일시정지' : '재생'); }
    playBgm = function () { clearInterval(ft); au.volume = 0; var p = au.play(), ok = function () { fade(target, Math.max(1, began ? 900 : num(O.fadeInSeconds, 4) * 1000)); began = true; }; if (p && p.then) p.then(ok, ui); else ok(); };
    ['play', 'pause', 'ended'].forEach(function (e) { au.addEventListener(e, ui); });
    au.addEventListener('error', function () { P.classList.add('none'); P.classList.remove('on'); bp.setAttribute('aria-label', '음원을 불러오지 못했습니다'); });
    bp.addEventListener('click', function () { if (au.paused) playBgm(); else fade(0, 350, function () { au.pause(); }); });
    vol.addEventListener('input', function () { target = vol.value / 100; vol.style.setProperty('--p', vol.value + '%'); clearInterval(ft); au.volume = target; au.muted = target === 0; mute.setAttribute('aria-pressed', au.muted); });
    mute.addEventListener('click', function () { au.muted = !au.muted; mute.setAttribute('aria-pressed', au.muted); });
  })();

  /* ═══ 입장: 클릭 → 별이 한 바퀴 돌며 음악 시작 ═══ */
  var enter = $('.enter'), main = $('.ui');
  function start() { root.classList.add('in'); main.inert = false; setTimeout(function () { enter.remove(); }, still ? 0 : 400); }
  if (C.intro === false) { start(); document.addEventListener('click', function f(e) { document.removeEventListener('click', f); if (C.audio.playOnFirstInteraction && !e.target.closest('.player')) playBgm(); }); }
  else { enter.firstElementChild.textContent = C.introText && C.introText !== 'auto' ? C.introText : fine ? 'click to enter' : 'tap to enter'; main.inert = true; enter.addEventListener('click', function () { playBgm(); if (!root.classList.contains('making')) turn(); start(); }, { once: true }); }
})();
