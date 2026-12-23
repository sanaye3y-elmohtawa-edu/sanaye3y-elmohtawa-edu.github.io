/* Work intro: full-viewport hero section (photo left, big display type right),
   scroll transition into the cases, marker highlights on four phrases.
   Copy is never edited: words are only wrapped in spans for painting. */
(function () {
  var FONT_HREF = 'https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300..600;1,9..144,300..600&display=swap';

  var CSS = [
    /* ---- full-viewport section ---- */
    '#work{position:relative}',
    '#work .work-intro{',
    '  position:sticky!important;top:0!important;',
    '  height:100svh!important;min-height:100svh!important;',
    '  box-sizing:border-box!important;',
    '  margin:0!important;padding:clamp(18px,5vh,64px) clamp(20px,4.6vw,72px)!important;',
    '  display:grid!important;',
    '  grid-template-columns:minmax(0,38%) minmax(0,1fr)!important;',
    '  align-items:center!important;',
    '  column-gap:clamp(28px,4.6vw,88px)!important;',
    '  background:#f4efec;',
    '  --p:0;',
    '  transform:translate3d(0,calc(var(--p) * -9vh),0);',
    '  opacity:calc(1 - var(--p) * .72);',
    '  will-change:transform,opacity;',
    '}',
    /* photo: left column, tall editorial crop */
    '#work .work-intro .intro-photo{',
    '  display:block!important;position:relative!important;inset:auto!important;',
    '  justify-self:start!important;align-self:center!important;',
    '  height:min(70svh,620px)!important;width:auto!important;aspect-ratio:4/5!important;',
    '  max-width:100%!important;margin:0!important;',
    '  border-radius:22px!important;overflow:hidden!important;',
    '  box-shadow:0 30px 70px rgba(20,17,15,.20)!important;',
    '  background:none!important;opacity:1!important;z-index:1!important;',
    '  transform:scale(calc(1 - var(--p) * .05));transform-origin:50% 60%;',
    '}',
    '#work .work-intro .intro-photo::before{display:none!important}',
    '#work .work-intro .intro-photo img{',
    '  display:block!important;width:100%!important;height:100%!important;',
    '  object-fit:cover!important;object-position:50% 40%!important;',
    '  -webkit-mask-image:none!important;mask-image:none!important;',
    '  mix-blend-mode:normal!important;opacity:1!important;',
    '}',
    /* display type */
    '#work .work-intro .work-lede.wl6{',
    '  grid-column:2!important;',
    '  font-family:"Fraunces",Georgia,"Times New Roman",serif!important;',
    '  font-size:clamp(2.1rem,3.55vw,4rem)!important;',
    '  line-height:1.12!important;',
    '  letter-spacing:-.022em!important;',
    '  font-weight:400!important;',
    '  font-optical-sizing:auto;',
    '  font-variation-settings:"SOFT" 0,"WONK" 0;',
    '  color:#14110f!important;',
    '  text-align:left!important;',
    '  max-width:none!important;',
    '  margin:0!important;',
    '  text-wrap:pretty;',
    '  opacity:1!important;transform:none!important;transition:none!important;',
    '}',
    /* no drift, no flicker: words stay put */
    '#work .work-lede .kw,#work .work-lede .kw>*{translate:none!important;transform:none!important;transition:none!important;animation:none!important}',
    '#work .work-lede,#work .work-intro .work-lede{opacity:1!important;transform:none!important;transition:none!important}',
    /* ---- the cases are stacked cards ---- */
    '#work .case{position:relative!important;background:transparent!important;border-radius:0!important;box-shadow:none!important}',
    '#work .case-pin{',
    '  background:#f7f4ef!important;',
    '  border-radius:clamp(16px,2.2vw,30px)!important;',
    '  box-shadow:0 24px 60px rgba(20,17,15,.15),0 -1px 0 rgba(20,17,15,.04)!important;',
    '  overflow:hidden!important;',
    '  min-height:calc(100svh - 176px)!important;',
    '  align-items:flex-start!important;',
    '  transform-origin:50% 0!important;',
    '  will-change:transform,opacity;',
    '}',
    '#work .case:not(:has(.case-samples)){height:auto!important;min-height:calc(100svh + 320px)!important}',
    '#work .case:not(:has(.case-samples)) .case-pin{position:sticky!important;top:76px!important}',
    /* markers: geometry comes from measured font metrics at runtime */
    '.kw>.hlw,.kw>.hlw-s{position:relative;display:inline-block;line-height:inherit;isolation:isolate;color:inherit}',
    '.kw>.hlw::before,.kw>.hlw-s::before{',
    '  content:"";position:absolute;left:-.03em;right:-.03em;',
    '  bottom:var(--hl-bottom,.36em);height:var(--hl-h,.6em);',
    '  z-index:-1;pointer-events:none;background-repeat:no-repeat;',
    '  background-size:100% 100%,100% 70%,100% 26%;',
    '  background-position:0 0,0 10%,0 74%;',
    '}',
    '.kw>.hlw::before{background-image:url("data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%205.2%20100%2024.6%27%20preserveAspectRatio%3D%27none%27%3E%3Cpath%20fill%3D%27%23bc6a30%27%20fill-opacity%3D%270.50%27%20d%3D%27M2.6%2C9.2%20C16%2C7.6%2034%2C8.6%2050%2C7.8%20C66%2C7.0%2084%2C8.2%2097.2%2C10.1%20L97.0%2C25.4%20C86%2C27.6%2070%2C26.6%2054%2C27.5%20C36%2C28.4%2016%2C27.2%202.9%2C26.4%20Z%27%2F%3E%3C%2Fsvg%3E"),url("data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%205.2%20100%2024.6%27%20preserveAspectRatio%3D%27none%27%3E%3Cpath%20fill%3D%27%23a1531f%27%20fill-opacity%3D%270.26%27%20d%3D%27M4.4%2C14.0%20C22%2C12.8%2044%2C13.8%2062%2C13.0%20C78%2C12.3%2090%2C13.2%2095.6%2C14.2%20L95.4%2C23.8%20C84%2C25.2%2064%2C24.4%2046%2C25.2%20C30%2C25.9%2015%2C25.2%204.9%2C24.6%20Z%27%2F%3E%3C%2Fsvg%3E"),url("data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%205.2%20100%2024.6%27%20preserveAspectRatio%3D%27none%27%3E%3Cpath%20fill%3D%27%237a3d17%27%20fill-opacity%3D%270.20%27%20d%3D%27M3.4%2C23.6%20C22%2C22.6%2044%2C23.6%2064%2C22.8%20C80%2C22.2%2092%2C23.0%2096.6%2C23.7%20L96.8%2C26.6%20C84%2C28.0%2062%2C27.0%2044%2C27.9%20C27%2C28.6%2013%2C27.8%203.0%2C27.2%20Z%27%2F%3E%3C%2Fsvg%3E")}',
    '.kw>.hlw-s::before{background-image:url("data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%205.2%20100%2024.6%27%20preserveAspectRatio%3D%27none%27%3E%3Cpath%20fill%3D%27%23c07a45%27%20fill-opacity%3D%270.44%27%20d%3D%27M2.6%2C9.2%20C16%2C7.6%2034%2C8.6%2050%2C7.8%20C66%2C7.0%2084%2C8.2%2097.2%2C10.1%20L97.0%2C25.4%20C86%2C27.6%2070%2C26.6%2054%2C27.5%20C36%2C28.4%2016%2C27.2%202.9%2C26.4%20Z%27%2F%3E%3C%2Fsvg%3E"),url("data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%205.2%20100%2024.6%27%20preserveAspectRatio%3D%27none%27%3E%3Cpath%20fill%3D%27%23a1531f%27%20fill-opacity%3D%270.22%27%20d%3D%27M4.4%2C14.0%20C22%2C12.8%2044%2C13.8%2062%2C13.0%20C78%2C12.3%2090%2C13.2%2095.6%2C14.2%20L95.4%2C23.8%20C84%2C25.2%2064%2C24.4%2046%2C25.2%20C30%2C25.9%2015%2C25.2%204.9%2C24.6%20Z%27%2F%3E%3C%2Fsvg%3E"),url("data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%205.2%20100%2024.6%27%20preserveAspectRatio%3D%27none%27%3E%3Cpath%20fill%3D%27%237a3d17%27%20fill-opacity%3D%270.16%27%20d%3D%27M3.4%2C23.6%20C22%2C22.6%2044%2C23.6%2064%2C22.8%20C80%2C22.2%2092%2C23.0%2096.6%2C23.7%20L96.8%2C26.6%20C84%2C28.0%2062%2C27.0%2044%2C27.9%20C27%2C28.6%2013%2C27.8%203.0%2C27.2%20Z%27%2F%3E%3C%2Fsvg%3E")}',
    /* mobile: photo above, type below, still one screen */
    '@media (max-width:860px){',
    '  #work .work-intro{',
    '    display:flex!important;flex-direction:column!important;justify-content:center!important;',
    '    align-items:stretch!important;row-gap:clamp(16px,3.2vh,28px)!important;',
    '    padding:clamp(14px,3.4vh,40px) 22px!important;',
    '  }',
    '  #work .work-intro .intro-photo{',
    '    width:100%!important;height:auto!important;max-height:50svh!important;',
    '    aspect-ratio:4/5!important;align-self:center!important;',
    '    border-radius:18px!important;',
    '  }',
    '  #work .work-intro .intro-photo img{object-position:50% 32%!important}',
    '  #work .case-pin{border-radius:14px!important;min-height:calc(100svh - 116px)!important}',
    '  #work .case:not(:has(.case-samples)){min-height:calc(100svh + 220px)!important}',
    '  #work .case:not(:has(.case-samples)) .case-pin{top:48px!important}',
    '  #work .work-intro .work-lede.wl6{',
    '    font-size:clamp(1.55rem,7.1vw,2.25rem)!important;',
    '    line-height:1.16!important;text-align:left!important;',
    '  }',
    '}'
  ].join('\n');

  var PHOTO = '/assets/mustafa-coffee-teal.jpg';
  var FULL = ['educational personal brands', 'programs'];
  var SOFT = ['learning platforms', 'academies'];

  function injectCss() {
    var s = document.getElementById('work-hero-css');
    if (!s) { s = document.createElement('style'); s.id = 'work-hero-css'; }
    s.textContent = CSS;
    document.head.appendChild(s);
  }

  function injectFont() {
    if (document.getElementById('work-hero-font')) return;
    var l = document.createElement('link');
    l.id = 'work-hero-font'; l.rel = 'stylesheet'; l.href = FONT_HREF;
    document.head.appendChild(l);
  }

  function lede() { return document.querySelector('#work .work-intro .work-lede.wl6'); }

  /* band geometry from the font's real metrics: band top on the x-height line,
     band bottom on the baseline + 1px */
  function measureBand() {
    var p = lede(); if (!p) return;
    var cs = getComputedStyle(p);
    var size = parseFloat(cs.fontSize) || 16;
    var lh = parseFloat(cs.lineHeight);
    if (!lh || isNaN(lh)) lh = size * 1.2;
    var weight = cs.fontWeight || '400';
    var fam = cs.fontFamily || 'serif';
    var c = document.createElement('canvas').getContext('2d');
    c.font = weight + ' ' + size + 'px ' + fam;
    var m = c.measureText('Hxpg');
    var asc = m.fontBoundingBoxAscent, desc = m.fontBoundingBoxDescent;
    var x = c.measureText('x');
    var xh = x.actualBoundingBoxAscent;
    if (!asc || !desc || !xh) return;
    var half = (lh - (asc + desc)) / 2;
    var baseline = half + asc;
    var bottom = Math.max(0, lh - baseline - 1);
    var height = xh + 1;
    p.style.setProperty('--hl-bottom', bottom.toFixed(2) + 'px');
    p.style.setProperty('--hl-h', height.toFixed(2) + 'px');
    window.__hlMetrics = { size: size, lh: lh, asc: asc, desc: desc, baseline: baseline, xh: xh, bottom: bottom, height: height };
  }

  function paint(phrase, cls) {
    var p = lede(); if (!p) return 0;
    var ws = [].slice.call(p.querySelectorAll('span.kw'));
    if (!ws.length) return 0;
    var text = ws.map(function (s) { return s.textContent; }).join(' ');
    var idx = text.indexOf(phrase); if (idx < 0) return 0;
    var pos = 0, hit = 0;
    ws.forEach(function (s) {
      var len = s.textContent.length, start = pos, end = pos + len;
      if (end > idx && start < idx + phrase.length && !s.querySelector('.hlw,.hlw-s')) {
        var t = s.textContent, m = t.match(/^([\s\S]*?)([,.!?;:]*)$/);
        while (s.firstChild) s.removeChild(s.firstChild);
        var inner = document.createElement('span');
        inner.className = cls; inner.textContent = m[1];
        s.appendChild(inner);
        if (m[2]) s.appendChild(document.createTextNode(m[2]));
        hit++;
      }
      pos = end + 1;
    });
    return hit;
  }

  function photo() {
    var fig = document.querySelector('#work .work-intro .intro-photo'); if (!fig) return;
    var im = fig.querySelector('img');
    if (im && (im.getAttribute('src') || '').indexOf('mustafa-coffee-teal') < 0) im.setAttribute('src', PHOTO);
  }

  function marks() {
    if (!lede()) return 0;
    var hits = 0;
    FULL.forEach(function (t) { hits += paint(t, 'hlw'); });
    SOFT.forEach(function (t) { hits += paint(t, 'hlw-s'); });
    if (hits) window.__workMarks = hits;
    return hits;
  }

  function apply() { injectCss(); injectFont(); photo(); marks(); measureBand(); }

  /* ---- scroll hand-off: one linear move per card, no oscillation ---- */
  var raf = 0, tops = null, capsTop = 0, pinHs = [], pinTops = [];
  function measureTops() {
    tops = [].map.call(document.querySelectorAll('#work .case'), function (c) {
      return c.getBoundingClientRect().top + window.pageYOffset;
    });
    pinHs = [].map.call(document.querySelectorAll('#work .case .case-pin'), function (p) {
      return p.offsetHeight;
    });
    pinTops = [].map.call(document.querySelectorAll('#work .case .case-pin'), function (p) {
      return parseFloat(getComputedStyle(p).top) || 76;
    });
    var caps = document.querySelector('#caps');
    capsTop = caps ? caps.getBoundingClientRect().top + window.pageYOffset : 0;
    var cs = document.querySelectorAll('#work .case');
    for (var i = 0; i < cs.length; i++) cs[i].style.zIndex = String(2 + i);
  }
  function tick() {
    raf = 0;
    var intro = document.querySelector('#work .work-intro');
    var work = document.querySelector('#work');
    if (!intro || !work) return;
    var vh = window.innerHeight || 800;
    var sy = window.pageYOffset;
    var base = work.getBoundingClientRect().top + sy;
    var p = (sy - base) / vh;
    p = Math.max(0, Math.min(1, p));
    intro.style.setProperty('--p', p.toFixed(3));
    intro.style.visibility = p > 0.995 ? 'hidden' : 'visible';
    window.__workP = p;
    if (!tops || tops.length !== document.querySelectorAll('#work .case').length) measureTops();
    var pins = document.querySelectorAll('#work .case .case-pin');
    for (var i = 0; i < pins.length; i++) {
      var nextTop = (i < tops.length - 1) ? tops[i + 1] : capsTop;
      if (!nextTop) continue;
      var c = (sy + vh - nextTop) / vh;
      c = Math.max(0, Math.min(1, c));
      /* hold the card at its sticky line while the next card climbs over it */
      var ph = pinHs[i] || 0, pt = pinTops[i] || 76;
      var isLast = (i === pins.length - 1);
      var hold = isLast ? 0 : Math.max(0, Math.min(ph, sy + ph + pt - nextTop));
      pins[i].style.transform = 'translate3d(0,' + hold.toFixed(1) + 'px,0) scale(' + (1 - 0.05 * c).toFixed(4) + ')';
      pins[i].style.opacity = (1 - 0.42 * c).toFixed(3);
    }
  }
  function kick() { if (!raf) raf = requestAnimationFrame(tick); }

  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduce) {
    window.addEventListener('scroll', kick, { passive: true });
    window.addEventListener('resize', function () { measureTops(); kick(); });
  }

  apply();
  document.addEventListener('DOMContentLoaded', apply);
  window.addEventListener('load', apply);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(apply);
  [300, 800, 1500, 2600, 4200, 7000].forEach(function (t) { setTimeout(apply, t); });
  var tries = 0, iv = setInterval(function () { apply(); if (++tries > 24) clearInterval(iv); }, 500);
  [600, 1600, 3200, 6000].forEach(function (t) { setTimeout(function () { measureTops(); kick(); }, t); });
  measureTops();
  kick();
})();

/* ---- header motion: nothing in the top bar at scroll 0; the hero mark and a circular
   logo travel up on scroll and settle in the top corners, then stay fixed. ---- */
(function () {
  if (window.__hdrEdu) return;
  var doc = document, S = { ready: false };
  function cw() { return doc.documentElement.clientWidth || window.innerWidth; }
  function sm(t) { return t * t * (3 - 2 * t); }
  function c01(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
  function q(s) { return doc.querySelector(s); }

  function style() {
    if (doc.getElementById('hdr-css')) return;
    var st = doc.createElement('style');
    st.id = 'hdr-css';
    st.textContent = '.topbar .mx-hb{opacity:0!important}' +
      'html:not(.hdr-docked) .topbar .brand{opacity:0!important}';
    (doc.head || doc.documentElement).appendChild(st);
  }
  function layer() {
    var L = doc.getElementById('hdr-layer');
    if (!L) {
      L = doc.createElement('div');
      L.id = 'hdr-layer';
      L.style.cssText = 'position:fixed;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:260;overflow:visible';
      doc.body.appendChild(L);
    }
    var f = L.querySelector('figure.hdr-circle');
    if (!f) {
      f = doc.createElement('figure');
      f.className = 'hdr-circle';
      f.style.cssText = 'position:absolute;left:0;top:0;margin:0;padding:0;border:0;border-radius:50%;overflow:hidden;box-shadow:0 8px 22px rgba(20,17,15,.12);will-change:transform';
      var im = doc.createElement('img');
      im.src = '/assets/mustafa-portrait-orange.jpg?v=e2';
      im.alt = 'Mustafa Mahmoud';
      im.style.cssText = 'width:100%;height:100%;object-fit:cover;object-position:50% 35%;display:block';
      f.appendChild(im);
      L.appendChild(f);
    }
    return f;
  }
  function measure() {
    var h1 = q('h1.rbi-word'), hb = q('.topbar .mx-hb');
    if (!h1 || !hb) return false;
    var vw = cw(), vh = window.innerHeight;
    if (S.ready && S.vw === vw && S.vh === vh) return true;
    S.vw = vw; S.vh = vh; S.mob = vw < 860;
    S.fig = layer(); S.hb = hb;
    var sy = window.pageYOffset || doc.documentElement.scrollTop || 0;
    var r = h1.getBoundingClientRect(), hbR = hb.getBoundingClientRect();
    S.c0 = S.mob ? 72 : 96;
    S.c1 = S.mob ? 34 : 36;
    S.cx0 = r.left + r.width / 2 - S.c0 / 2;
    S.cy0 = r.top + r.height - S.c0 * 0.45;
    S.cx1 = Math.round(vw * 0.06);
    S.cy1 = Math.round(hbR.top + hbR.height / 2 - S.c1 / 2);
    S.dockAt = 0.34 * vh;
    S.ready = true;
    return true;
  }
  function tick() {
    style();
    if (!measure()) return;
    var sy = window.pageYOffset || doc.documentElement.scrollTop || 0;
    var Ec = sm(c01(sy / S.dockAt));
    var f = S.fig, cS = S.c0 + (S.c1 - S.c0) * Ec;
    f.style.width = cS.toFixed(1) + 'px';
    f.style.height = cS.toFixed(1) + 'px';
    f.style.transform = 'translate3d(' + (S.cx0 + (S.cx1 - S.cx0) * Ec).toFixed(1) + 'px,' + (S.cy0 + (S.cy1 - S.cy0) * Ec).toFixed(1) + 'px,0)';
    f.style.opacity = Math.min(1, sy / 70).toFixed(3);
    doc.documentElement.classList.toggle('hdr-docked', sy > S.dockAt * 0.9);
  }
  window.__hdrEdu = tick;
  window.addEventListener('scroll', tick, { passive: true });
  window.addEventListener('resize', function () { S.ready = false; tick(); });
  doc.addEventListener('DOMContentLoaded', tick);
  setTimeout(tick, 50); setTimeout(tick, 400); setTimeout(tick, 1200); setTimeout(tick, 2500);
})();


/* ============================================================================
   preview-only pass (23 Dec, v3): the opening statement block, redesigned
   1. new type system: Instrument Serif (display) for the headline, the accent
      line and the closing line; the site sans for the two small captions and
      the body line. One ladder: 96 / 34 / 31 / 18 / 13 / 10.
   2. new arrangement: the lines leave the two narrow side rails and become one
      left-aligned editorial column - kicker, headline, accent, body, caption -
      with the portrait standing on the right and the closing line running wide
      underneath it.
   3. the portrait: the chess photo is replaced by the cut-out portrait.
   4. motion: a calm fade-and-rise, no masks, no clip, no jump.
   Copy is untouched, character for character. The header, the circle, the
   cards and the section order are not touched.
   ============================================================================ */
(function () {
  var CSS = [
    /* ---- 1. the type ---- */
    '#top .oline.o1,#top .oline.o2,#top .open-lede{font-family:"Instrument Serif",Georgia,"Times New Roman",serif!important;font-weight:400!important;-webkit-font-smoothing:antialiased!important}',
    /* headline */
    '#top .oline.o1{font-size:clamp(42px,5.2vw,80px)!important;line-height:.95!important;letter-spacing:-.015em!important;color:#14110f!important;text-wrap:balance!important;margin:0!important}',
    /* kicker */
    '#top .oline.o3{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Inter,Arial,sans-serif!important;font-size:10px!important;font-weight:600!important;letter-spacing:.38em!important;text-transform:uppercase!important;line-height:1.4!important;color:#8a7a72!important;margin:0!important}',
    /* accent line */
    '#top .oline.o2{font-style:italic!important;font-size:clamp(20px,1.75vw,28px)!important;line-height:1.14!important;letter-spacing:0!important;color:var(--accent)!important;text-wrap:pretty!important;margin:0!important}',
    /* body line */
    '#top .oline.o4{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Inter,Arial,sans-serif!important;font-size:clamp(15px,1.1vw,17.5px)!important;font-weight:400!important;line-height:1.6!important;letter-spacing:0!important;color:#3a3330!important;text-wrap:pretty!important;max-width:42ch!important;margin:0!important}',
    /* small caption */
    '#top .oline.o5{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Inter,Arial,sans-serif!important;font-size:13px!important;font-weight:400!important;line-height:1.7!important;letter-spacing:0!important;color:#5c534d!important;text-wrap:pretty!important;max-width:44ch!important;margin:0!important}',
    /* the closing line */
    '#top .open-lede{font-size:clamp(20px,1.55vw,27px)!important;line-height:1.2!important;letter-spacing:-.006em!important;color:#14110f!important;text-wrap:pretty!important;max-width:44ch!important;margin:0!important}',
    /* ---- 2. the arrangement: one column of type, the portrait standing beside it ---- */
    '@media (min-width:1001px){',
    '  #top .hero-sticky{display:grid!important;height:100svh!important;min-height:100svh!important;grid-template-columns:repeat(12,minmax(0,1fr))!important;column-gap:clamp(14px,1.4vw,26px)!important;row-gap:0!important;align-content:center!important}',
    '  #top .open-side{display:contents!important}',
    '  #top .oline{text-align:left!important}',
    '  #top .oline.o3{grid-column:1/7;grid-row:1;align-self:end;margin-bottom:clamp(12px,1.2vw,20px)!important}',
    '  #top .oline.o1{grid-column:1/8;grid-row:2}',
    '  #top .oline.o2{grid-column:1/7;grid-row:3;margin-top:clamp(12px,1.1vw,18px)!important}',
    '  #top .oline.o4{grid-column:1/7;grid-row:4;margin-top:clamp(18px,1.7vw,28px)!important}',
    '  #top .oline.o5{grid-column:1/7;grid-row:5;margin-top:clamp(8px,.9vw,14px)!important}',
    '  #top .open-photo{grid-column:8/13!important;grid-row:1/6!important;align-self:stretch!important;justify-self:end!important;aspect-ratio:auto!important;width:100%!important;height:auto!important;max-height:none!important;display:flex!important;align-items:flex-end!important;justify-content:flex-end!important;overflow:visible!important;margin:0!important;z-index:0}',
    '  #top .open-photo img{width:auto!important;height:100%!important;max-width:100%!important;object-fit:contain!important;object-position:bottom right!important;opacity:1!important;mix-blend-mode:normal!important;filter:none!important;border-radius:0!important;-webkit-mask-image:linear-gradient(to bottom,#000 84%,rgba(0,0,0,0) 100%)!important;mask-image:linear-gradient(to bottom,#000 84%,rgba(0,0,0,0) 100%)!important}',
    '  #top .open-lede{grid-column:1/9;grid-row:6;max-width:44ch!important;text-align:left!important;justify-self:start!important;margin-top:clamp(20px,2vw,32px)!important;margin-left:0!important;margin-right:0!important}',
    /* ---- 3. the motion: a calm fade and rise, one beat per line ---- */
    '  #top .oline,#top .open-lede{opacity:0!important;transform:translate3d(0,20px,0)!important;clip-path:none!important;transition:opacity .9s cubic-bezier(.22,.61,.36,1),transform 1.05s cubic-bezier(.22,.61,.36,1)!important;will-change:opacity,transform}',
    '  #top .oline.ab-on,#top .open-lede.ab-on{opacity:1!important;transform:none!important}',
    '  #top .oline.o1.ab-on{transition-delay:.05s}',
    '  #top .oline.o2.ab-on{transition-delay:.10s}',
    '  #top .oline.o4.ab-on{transition-delay:.15s}',
    '  #top .oline.o5.ab-on{transition-delay:.20s}',
    '}',
    /* ---- 4. phones and tablets: the same column, stacked, nothing pinned ---- */
    '@media (max-width:1000px){',
    '  #top .hero-sticky{position:relative!important;height:auto!important;min-height:0!important;display:flex!important;flex-direction:column!important;justify-content:flex-start!important;align-items:stretch!important;padding:clamp(24px,6vw,40px) clamp(18px,5vw,28px) clamp(30px,7vw,46px)!important;row-gap:0!important}',
    '  #top .open-side{display:contents!important}',
    '  #top .oline{text-align:left!important;position:static!important;opacity:1!important;clip-path:none!important;transform:none!important;margin:0!important}',
    '  #top .oline.o1{order:1!important}','  #top .oline.o3{order:2!important}','  #top .oline.o2{order:3!important}','  #top .open-photo{order:4!important;opacity:1!important}','  #top .oline.o4{order:5!important}','  #top .oline.o5{order:6!important}','  #top .open-lede{order:7!important}',
    '  #top .oline.o1{font-size:clamp(34px,9.4vw,48px)!important;line-height:.98!important;margin-top:12px!important}',
    '  #top .oline.o2{font-size:clamp(19px,5.2vw,26px)!important;margin-top:14px!important}',
    '  #top .open-photo{position:static!important;width:100%!important;height:32svh!important;min-height:200px!important;margin:20px 0 4px!important;display:flex!important;align-items:flex-end!important;justify-content:center!important}',
    '  #top .open-photo img{height:100%!important;width:auto!important;max-width:100%!important;object-fit:contain!important;opacity:1!important;mix-blend-mode:normal!important;-webkit-mask-image:none!important;mask-image:none!important;border-radius:0!important}',
    '  #top .oline.o4{font-size:16px!important;line-height:1.55!important;margin-top:18px!important;max-width:none!important}',
    '  #top .oline.o5{font-size:13px!important;line-height:1.65!important;margin-top:10px!important;max-width:none!important}',
    '  #top .open-lede{position:static!important;font-size:clamp(22px,6vw,30px)!important;line-height:1.2!important;margin:24px 0 0!important;max-width:none!important;opacity:1!important;clip-path:none!important}',
    '}',
    /* ---- 5. no photo strip drifting in from the sides of a case story ---- */
    '.cm-drift{display:none!important}',
    /* ---- 6. the warm glow layer: no blur tiling seam, no parallax band ---- */
    '#top.hero-wrap::before,.hero-wrap::before{filter:saturate(1.05)!important;transform:none!important;-webkit-backface-visibility:hidden;backface-visibility:hidden}',
    /* ---- 7. phones: plain block flow, one column, nothing overlaps ---- */
    '@media (max-width:1000px){',
    '  #top .hero-sticky,#top .hero-wrap .hero-sticky{display:block!important;position:relative!important;height:auto!important;min-height:0!important;padding:clamp(22px,6vw,38px) clamp(18px,5vw,28px) clamp(28px,7vw,44px)!important}',
    '  #top .open-side{display:contents!important}',
    '  #top .oline,#top .open-lede{position:static!important;display:block!important;width:auto!important;max-width:none!important;float:none!important;left:auto!important;top:auto!important;right:auto!important;bottom:auto!important;opacity:1!important;transform:none!important;clip-path:none!important;text-align:left!important;margin-left:0!important;margin-right:0!important;grid-row:auto!important;grid-column:auto!important}',
    '  #top .oline.o1{font-size:clamp(32px,9vw,44px)!important;line-height:1!important;margin:0!important}',
    '  #top .oline.o3{font-size:10px!important;letter-spacing:.26em!important;margin:14px 0 0!important}',
    '  #top .oline.o2{font-size:clamp(19px,5.2vw,25px)!important;line-height:1.16!important;margin:12px 0 0!important}',
    '  #top .open-photo{display:flex!important;position:static!important;width:100%!important;height:32svh!important;min-height:200px!important;margin:18px 0 6px!important;align-items:flex-end!important;justify-content:center!important;opacity:1!important;aspect-ratio:auto!important}',
    '  #top .open-photo img{height:100%!important;width:auto!important;max-width:100%!important;object-fit:contain!important;opacity:1!important;mix-blend-mode:normal!important;border-radius:0!important;-webkit-mask-image:linear-gradient(to bottom,#000 86%,rgba(0,0,0,0) 100%)!important;mask-image:linear-gradient(to bottom,#000 86%,rgba(0,0,0,0) 100%)!important}',
    '  #top .oline.o4{font-size:16px!important;line-height:1.55!important;margin:16px 0 0!important}',
    '  #top .oline.o5{font-size:13px!important;line-height:1.65!important;margin:10px 0 0!important}',
    '  #top .open-lede{font-size:clamp(22px,6vw,29px)!important;line-height:1.22!important;margin:22px 0 0!important}',
    '}',

    /* ---- 8. the seam under the intro panel, and phones stacked clean ---- */
    'html,body{background:#f4efec!important}',
    '@media (max-width:1000px){',
    '  #top.hero-wrap,#top.hero-wrap.open.seq{height:auto!important;min-height:0!important;padding-top:0!important;padding-bottom:0!important}',
    '  #top .hero-sticky,#top .hero-wrap.open.seq .hero-sticky{position:relative!important;top:auto!important;height:auto!important;min-height:0!important;overflow:visible!important;display:flex!important;flex-direction:column!important;justify-content:flex-start!important}',
    '  #top .open-photo,#top .hero-wrap.open.seq .open-photo{position:static!important;left:auto!important;right:auto!important;top:auto!important;bottom:auto!important;transform:none!important;margin:18px 0 6px!important;width:100%!important;max-width:100%!important}',
    '  #top .open-photo img,#top .hero-wrap.open.seq .open-photo img{transform:none!important;position:static!important}',
    '}',
  ].join('\n');

  var PORTRAIT = '/preview-aljamea/assets/portrait-cutout.webp?v=1';

  function font() {
    if (document.getElementById('pv-statement-font')) return;
    var l = document.createElement('link');
    l.id = 'pv-statement-font';
    l.rel = 'stylesheet';
    l.href = 'https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&display=swap';
    document.head.appendChild(l);
  }
  function inject() {
    var old = document.getElementById('pv-statement-css');
    if (old && old.parentNode) old.parentNode.removeChild(old);
    var s = document.createElement('style');
    s.id = 'pv-statement-css';
    s.textContent = CSS;
    document.head.appendChild(s);
  }
  /* the chess photo becomes the cut-out portrait */
  function portrait() {
    var f = document.querySelector('#top .open-photo');
    if (!f) return false;
    var im = f.querySelector('img');
    if (!im) return false;
    if ((im.getAttribute('src') || '').indexOf('portrait-cutout') < 0) {
      im.removeAttribute('width');
      im.removeAttribute('height');
      im.setAttribute('src', PORTRAIT);
    }
    return true;
  }
  /* the phone layout: forced in flow with inline !important so the site's own
     order / absolute rules cannot fight it */
  var MOB = [['.o3', 1], ['.o1', 2], ['.o2', 3], ['.open-photo', 4], ['.o4', 5], ['.o5', 6], ['.open-lede', 7]];
  function layout() {
    var host = document.querySelector('#top .hero-sticky');
    if (!host) return;
    var mob = (window.innerWidth || 1200) <= 1000;
    if (mob) {
      host.style.setProperty('display', 'flex', 'important');
      host.style.setProperty('flex-direction', 'column', 'important');
      host.style.setProperty('align-items', 'stretch', 'important');
      host.style.setProperty('height', 'auto', 'important');
      host.style.setProperty('min-height', '0', 'important');
      host.style.setProperty('position', 'relative', 'important');
      for (var i = 0; i < MOB.length; i++) {
        var el = host.querySelector(MOB[i][0]);
        if (!el) continue;
        el.style.setProperty('order', String(MOB[i][1]), 'important');
        el.style.setProperty('position', 'static', 'important');
        el.style.setProperty('width', 'auto', 'important');
        el.style.setProperty('float', 'none', 'important');
        el.style.setProperty('left', 'auto', 'important');
        el.style.setProperty('top', 'auto', 'important');
      }
      var ph = host.querySelector('.open-photo');
      if (ph) {
        ph.style.setProperty('height', '32svh', 'important');
        ph.style.setProperty('min-height', '200px', 'important');
        ph.style.setProperty('display', 'flex', 'important');
        ph.style.setProperty('align-items', 'flex-end', 'important');
        ph.style.setProperty('justify-content', 'center', 'important');
        ph.style.setProperty('margin', '18px 0 6px', 'important');
        ph.style.setProperty('opacity', '1', 'important');
      }
    } else {
      ['display', 'flex-direction', 'align-items', 'height', 'min-height', 'position'].forEach(function (k) { host.style.removeProperty(k); });
      for (var j = 0; j < MOB.length; j++) {
        var e2 = host.querySelector(MOB[j][0]);
        if (!e2) continue;
        ['order', 'position', 'width', 'float', 'left', 'top'].forEach(function (k) { e2.style.removeProperty(k); });
      }
      var ph2 = host.querySelector('.open-photo');
      if (ph2) ['height', 'min-height', 'display', 'align-items', 'justify-content', 'margin', 'opacity'].forEach(function (k) { ph2.style.removeProperty(k); });
    }
  }
  function apply() { font(); inject(); portrait(); layout(); }
  apply();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', apply);
  window.addEventListener('load', apply);
  var n = 0, iv = setInterval(function () { apply(); if (++n > 20) clearInterval(iv); }, 400);

  /* ---------- the scroll-linked beats (wide screens) ---------- */
  var SEL = ['.o1', '.o3', '.o2', '.o4', '.o5'];
  var TH = [0.04, 0.10, 0.22, 0.34, 0.46];
  var els = null, ledeEl = null, ledeOn = false, best = 0, raf = 0;
  var reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  function wide() { return (window.innerWidth || 1200) > 1000; }

  function grab() {
    var host = document.querySelector('#top .hero-sticky');
    if (!host) return false;
    var out = [];
    for (var i = 0; i < SEL.length; i++) {
      var el = host.querySelector(SEL[i]);
      if (!el) return false;
      out.push(el);
    }
    ledeEl = host.querySelector('.open-lede');
    if (!ledeEl) return false;
    els = out;
    return true;
  }
  function paint() {
    if (!els) return;
    if (!wide()) {
      for (var k = 0; k < els.length; k++) els[k].classList.remove('ab-on');
      if (ledeEl) ledeEl.classList.remove('ab-on');
      return;
    }
    for (var i = 0; i < els.length; i++) {
      if (best >= TH[i] - 0.0001) els[i].classList.add('ab-on');
      else els[i].classList.remove('ab-on');
    }
    if (ledeEl) {
      if (!ledeOn && best >= 0.58) {
        var r = ledeEl.getBoundingClientRect();
        var vh = window.innerHeight || 800;
        if (r.top < vh * 0.99) ledeOn = true;
      }
      if (ledeOn) ledeEl.classList.add('ab-on');
      else ledeEl.classList.remove('ab-on');
    }
  }
  function measure() {
    raf = 0;
    if (!els || !els[0].isConnected) {
      if (!grab()) return;
      paint();
    }
    var top = document.querySelector('#top');
    if (!top) return;
    var vh = window.innerHeight || 800;
    var y = window.pageYOffset || document.documentElement.scrollTop || 0;
    var docTop = top.getBoundingClientRect().top + y;
    var start = docTop - vh * 0.34;
    var span = Math.max(460, vh * 1.05);
    var p = (y - start) / span;
    p = p < 0 ? 0 : (p > 1 ? 1 : p);
    if (p > best) best = p;
    paint();
  }
  function onScroll() { if (!raf) raf = requestAnimationFrame(measure); }
  function boot() {
    if (!grab()) { setTimeout(boot, 180); return; }
    if (reduce) { best = 1; ledeOn = true; }
    paint();
    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', function(){ layout(); onScroll(); });
    setTimeout(measure, 400);
    setTimeout(measure, 1200);
    setTimeout(measure, 2600);
  }
  boot();
})();
