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

  /* ═══ 별: 흰색·회색·검정이 거칠게 부서지는 별. 바로 그림 (이미지 파일 없음) ═══ */
  var spin = 0, spinTo = 0;
  var turn = function () { if (!still) spinTo += Math.PI * 2; };
  (function () {
    var cv = $('.star'), gl = cv.getContext('webgl', { alpha: true, antialias: true });
    var fail = function () { cv.hidden = true; $('.star-alt').removeAttribute('hidden'); };
    if (!gl || !gl.getExtension('OES_standard_derivatives')) return fail();
    /* 모형 */
    var F = function (x, y, z) { var d = 0; z *= 1.45; for (var i = 0; i < 5; i++) { var a = 1.570796 + i * 1.256637, u = Math.cos(a), v = Math.sin(a), c = clamp(x * u + y * v, 0, .97), dx = x - u * c, dy = y - v * c; d += Math.exp(-22 * (Math.sqrt(dx * dx + dy * dy + z * z) - .335 * (1 - c / .985) - .004)); } return d - 1; };
    var cut = function (f, hi) { var lo = 0; for (var i = 0; i < 26; i++) { var m = (lo + hi) / 2; if (f(m) > 0) lo = m; else hi = m; } return lo; };
    var NA = 32, NR = 26, W = NR + 1, V = [], O = [], I = [], arm = [];
    for (var i = 0; i <= NA; i++) {
      var k = i / NA * 2 - 1, th = Math.PI / 5 * (k < 0 ? -1 : 1) * Math.pow(Math.abs(k), 2.4), cx = -Math.sin(th), cy = Math.cos(th), rm = cut(function (r) { return F(cx * r, cy * r, 0); }, 1.1);
      for (var j2 = 0; j2 <= NR; j2++) { var r = rm * Math.sin(j2 / NR * Math.PI / 2), x = cx * r, y = cy * r; arm.push([x, y, j2 === NR ? 0 : cut(function (z) { return F(x, y, z); }, .6)]); }
    }
    for (var s = 0; s < 2; s++) for (var n = 0; n < 5; n++) {
      var co = Math.cos(n * 1.256637), si = Math.sin(n * 1.256637), base = V.length / 3;
      arm.forEach(function (p) { V.push(p[0] * co - p[1] * si, p[0] * si + p[1] * co, s ? -p[2] : p[2]); });
      for (i = 0; i < NA; i++) for (j2 = 0; j2 < NR; j2++) { var q0 = base + i * W + j2; I.push(q0, q0 + 1, q0 + W, q0 + 1, q0 + W + 1, q0 + W); }
    }
    for (i = 0; i < V.length; i += 3) { var X = V[i], Y = V[i + 1], Z = V[i + 2], h0 = 1e-4, a0 = F(X - h0, Y, Z) - F(X + h0, Y, Z), b0 = F(X, Y - h0, Z) - F(X, Y + h0, Z), c0 = F(X, Y, Z - h0) - F(X, Y, Z + h0), l0 = Math.sqrt(a0 * a0 + b0 * b0 + c0 * c0) || 1; O.push(a0 / l0, b0 / l0, c0 / l0); }
    /* 그리기 */
    var G = 'precision highp float; uniform mat3 M; uniform float E,U; varying vec3 P;\nvec3 grad(vec3 p){vec3 g=vec3(0.);p.z*=1.45;for(int i=0;i<5;i++){float a=1.570796+float(i)*1.256637;vec2 u=vec2(cos(a),sin(a));float t=dot(p.xy,u),c=clamp(t,0.,.97);vec3 v=vec3(p.xy-u*c,p.z);float l=length(v)+1e-5,w=exp(-22.*(l-.335*(1.-c/.985)-.004));vec3 h=v/l;if(t>0.&&t<.97)h.xy+=u*.3401;g+=w*h;}g.z*=1.45;return normalize(g);}\n';
    var VS = 'precision highp float; uniform mat3 M; uniform float E; varying vec3 P; attribute vec3 p,o; void main(){P=p;vec3 v=M*(p+o*E);gl_Position=vec4(v.xy/1.06,-v.z*.4+(E>0.?.5:0.),1.);}';
    var FS = '#extension GL_OES_standard_derivatives : enable\n' + G + `float hash(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float S(float e,float w,float x){w=max(w,min(fwidth(x)*.75,.03));return smoothstep(e-w,e+w,x);}
uniform float T;
void main(){if(hash(floor(gl_FragCoord.xy/U)+3.)*.5+length(P.xy)*.5>T)discard;if(E>0.){gl_FragColor=vec4(1.);return;}
vec3 n=M*grad(P),r=reflect(vec3(0.,0.,-1.),n);vec2 w=mat2(.80,-.60,.60,.80)*r.xy;float y=w.y+.16*sin(w.x*2.1+.5);
float N=(hash(floor(gl_FragCoord.xy/U)+7.)-.5);
float K=S(-.2,.01,y)*(1.-smoothstep(.06,.44,y));K=max(K,(1.-S(-.2,.01,y))*smoothstep(-.92,-.40,y));K=max(K,S(.585,.012,y)*(1.-smoothstep(.59,.86,y)));float L=dot(n,normalize(vec3(-.55,.62,.55)))+N*.30;float G=mix(.17,.62,step(.55,L));float c=G*step(K+N*.45,.5);c=mix(c,1.,S(-.40,.012,y)*(1.-S(.06,.012,y+N*.12)));c=mix(c,1.,S(.505,.012,y)*(1.-S(.585,.012,y)));
c=mix(c,1.,S(-.24,.01,-n.z));gl_FragColor=vec4(vec3(clamp(c,0.,1.)),1.);}`;
    var mk = function (ty, src) { var o = gl.createShader(ty); gl.shaderSource(o, src); gl.compileShader(o); return o; };
    var pr = gl.createProgram(); gl.attachShader(pr, mk(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, mk(gl.FRAGMENT_SHADER, FS)); gl.bindAttribLocation(pr, 0, 'p'); gl.bindAttribLocation(pr, 1, 'o'); gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return fail();
    gl.useProgram(pr); gl.enable(gl.DEPTH_TEST); gl.clearColor(0, 0, 0, 0);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(V), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(O), gl.STATIC_DRAW); gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(I), gl.STATIC_DRAW);
    var uT = gl.getUniformLocation(pr, 'T'), making = still ? 9 : 0, started = C.intro === false, life = 0, spun = false, mat = null, uM = gl.getUniformLocation(pr, 'M'), uE = gl.getUniformLocation(pr, 'E'), uU = gl.getUniformLocation(pr, 'U'), css = 300, q = 2, slow = 0, mx = 0, my = 0, tx = 0, ty = 0, clock = 0, last = 0;
    function size() { css = cv.offsetWidth || css; var w = Math.round(css * Math.min(q, Math.max(1.5, devicePixelRatio || 1))); if (cv.width !== w) { cv.width = cv.height = w; gl.viewport(0, 0, w, w); } }
    function draw() {
      var A = .1 * Math.sin(clock * .5) + my * .15, B = clamp(.3 * Math.sin(clock * .62) + mx * .35, -.55, .55) + spin, D = -.2 + .04 * Math.sin(clock * .4);
      var c = Math.cos(A), s = Math.sin(A), e = Math.cos(B), f = Math.sin(B), g = Math.cos(D), h = Math.sin(D);
      gl.uniformMatrix3fv(uM, false, mat = [e * g, c * h + s * f * g, s * h - c * f * g, -e * h, c * g - s * f * h, s * g + c * f * h, f, -s * e, c * e]); gl.uniform1f(uT, still ? 2 : clamp((making - 1.15) / 1.05, 0, 1) * 1.05);
      gl.uniform1f(uU, cv.width / css); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.uniform1f(uE, 2 / css); gl.drawElements(gl.TRIANGLES, I.length, gl.UNSIGNED_SHORT, 0);
      gl.uniform1f(uE, 0); gl.drawElements(gl.TRIANGLES, I.length, gl.UNSIGNED_SHORT, 0);
    }
    /* 첫 화면: 알갱이가 떠다니다가, 클릭하면 모여서 별이 됨 (아래 숫자: 알갱이 수) */
    var dust = null, D = [], COUNT = fine ? 2800 : 1500;
    function scatter() {
      dust = document.createElement('canvas'); dust.className = 'dust'; dust.setAttribute('aria-hidden', 'true'); root.insertBefore(dust, root.firstChild); root.classList.add('making');
      var area = function (i) { var a = I[i] * 3, b = I[i + 1] * 3, c = I[i + 2] * 3; return Math.abs((V[b] - V[a]) * (V[c + 1] - V[a + 1]) - (V[c] - V[a]) * (V[b + 1] - V[a + 1])); }, top = 0, i, k;
      for (i = 0; i < I.length; i += 3) top = Math.max(top, area(i));
      for (k = 0; D.length < COUNT && k < 4e5; k++) { i = Math.floor(Math.random() * I.length / 3) * 3; if (Math.random() * top > area(i)) continue; var a = I[i] * 3; D.push({ x: V[a], y: V[a + 1], z: V[a + 2], an: Math.random() * 6.283, r: .12 + Math.sqrt(Math.random()), s: .7 + Math.random() * 1.3, d: Math.random() * .75, w: Math.random() < .36 ? 2 : 1, c: ['#fff', '#fff', '#a8a8a8', '#606060'][Math.floor(Math.random() * 4)] }); }
    }
    function gather() {
      var g = dust.getContext('2d'), z = Math.min(2, devicePixelRatio || 1), b = cv.getBoundingClientRect(), o = root.getBoundingClientRect(), dw = Math.round(o.width * z), dh = Math.round(o.height * z), far = Math.sqrt(o.width * o.width + o.height * o.height) / 2, cx = b.left - o.left + b.width / 2, cy = b.top - o.top + b.height / 2, R = b.width / 2 / 1.06, out = 1 - clamp((making - 1.9) / .5, 0, 1);
      if (dust.width !== dw || dust.height !== dh) { dust.width = dw; dust.height = dh; }   // 창 크기가 바뀌어도 별 자리를 따라감
      g.setTransform(z, 0, 0, z, 0, 0); g.clearRect(0, 0, dust.width, dust.height);
      D.forEach(function (q) {
        var u = clamp((making - q.d) / 1.25, 0, 1), e = u * u * u * (u * (u * 6 - 15) + 10), an = q.an + q.s * e * 1.5 + life * .035 * q.s, X = cx + R * (mat[0] * q.x + mat[3] * q.y + mat[6] * q.z), Y = cy - R * (mat[1] * q.x + mat[4] * q.y + mat[7] * q.z), fx = cx + Math.cos(an) * q.r * far * (1 - e * .75), fy = cy + Math.sin(an) * q.r * far * (1 - e * .75);
        g.globalAlpha = Math.min(1, life * .9) * (.45 + .55 * e) * out; g.fillStyle = q.c; g.fillRect(Math.round(fx + (X - fx) * e), Math.round(fy + (Y - fy) * e), q.w, q.w);
      });
      if (making > 2.4) { making = 9; dust.remove(); dust = null; D = []; root.classList.remove('making'); }
    }
    function loop(now) {
      requestAnimationFrame(loop); var ms = now - last, dt = clamp(ms / 1000, 0, .05); last = now; if (document.hidden) return;
      slow = ms > 30 && ms < 400 ? slow + 1 : Math.max(0, slow - 1); if (slow > 20 && q > 1) { q = q > 1.5 ? 1.5 : 1; slow = 0; size(); }   // 느린 기기에서는 해상도를 낮춤
      clock += dt; mx += (tx - mx) * (1 - Math.exp(-dt * 5)); my += (ty - my) * (1 - Math.exp(-dt * 5)); spin += (spinTo - spin) * (1 - Math.exp(-dt * 3.2)); if (spinTo - spin < .0005) spin = spinTo = 0; life += dt; if (started && making < 9) making += dt * .95; if (making > 1.7 && !spun && !still) { spun = true; turn(); } draw(); if (dust) gather();
    }
    size(); draw(); addEventListener('resize', function () { size(); draw(); }); cv.addEventListener('webglcontextlost', function () { if (dust) dust.remove(); dust = null; root.classList.remove('making'); fail(); }); if (!still) { scatter(); $('.enter').addEventListener('click', function () { started = true; }); requestAnimationFrame(loop); }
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
