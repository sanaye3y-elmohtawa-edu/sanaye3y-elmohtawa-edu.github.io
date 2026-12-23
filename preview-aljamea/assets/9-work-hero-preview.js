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
   preview-only pass (23 Dec, v2): the opening statement block
   1. typography: one editorial ladder with a real headline - bigger, heavier,
      tighter; Fraunces display cut for the headline and the closing line, the
      site sans for the two small captions
   2. motion: every sentence rises out of its own mask on scroll, one after the
      other, and the closing line lands last (no autoplay)
   3. the drifting photo strip inside a case story is removed
   Copy is untouched, character for character. Nothing here touches the header,
   the circle, the cards or the section order.
   ============================================================================ */
(function () {
  var CSS = [
    /* ---- 1. the type: one ladder, headline first ---- */
    '#top .oline,#top .open-lede{font-family:"Fraunces",Georgia,"Times New Roman",serif!important;font-optical-sizing:auto!important;font-weight:400!important;-webkit-font-smoothing:antialiased!important;text-rendering:optimizeLegibility!important}',
    /* headline */
    '#top .oline.o1{font-size:clamp(32px,3.5vw,56px)!important;font-weight:600!important;line-height:.98!important;letter-spacing:-.028em!important;font-variation-settings:"opsz" 132,"SOFT" 0,"WONK" 0!important;text-wrap:balance!important;margin:0 0 clamp(14px,1.2vw,18px)!important}',
    /* small caption above the accent line */
    '#top .oline.o3{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Inter,Arial,sans-serif!important;font-size:10.5px!important;font-weight:700!important;letter-spacing:.34em!important;text-transform:uppercase!important;line-height:1.5!important;color:#7a6a63!important;margin:0 0 clamp(10px,1vw,14px)!important}',
    /* accent line, spoken */
    '#top .oline.o2{font-size:clamp(19px,1.7vw,27px)!important;line-height:1.22!important;letter-spacing:-.01em!important;font-style:italic!important;color:var(--accent)!important;text-wrap:pretty!important;margin:0!important}',
    /* second spoken line */
    '#top .oline.o4{font-size:clamp(23px,2.05vw,33px)!important;font-weight:500!important;line-height:1.16!important;letter-spacing:-.018em!important;text-wrap:balance!important;margin:0!important}',
    /* small caption, closing the right column */
    '#top .oline.o5{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Inter,Arial,sans-serif!important;font-size:13.6px!important;font-weight:400!important;line-height:1.7!important;letter-spacing:0!important;color:#5c534d!important;text-wrap:pretty!important;margin:clamp(14px,1.4vw,20px) 0 0!important}',
    /* the payoff line */
    '#top .open-lede{font-size:clamp(26px,2.35vw,42px)!important;font-weight:500!important;line-height:1.2!important;letter-spacing:-.022em!important;font-variation-settings:"opsz" 96,"SOFT" 0,"WONK" 0!important;text-wrap:pretty!important;max-width:44ch!important;margin:clamp(34px,3vw,48px) auto 0!important;color:#14110f!important}',
    /* ---- 2. the reveal: wide screens, one beat per line, driven by scroll ---- */
    '@media (min-width:1001px){',
    '  #top .oline,#top .open-lede{opacity:0!important;transform:translate3d(0,.42em,0)!important;clip-path:inset(-22% -12% 104% -12%)!important;transition:opacity .7s cubic-bezier(.25,.8,.3,1),transform 1.05s cubic-bezier(.19,.72,.24,1),clip-path 1.12s cubic-bezier(.3,.62,.24,1)!important;will-change:opacity,transform,clip-path}',
    '  #top .oline.ab-on,#top .open-lede.ab-on{opacity:1!important;transform:none!important;clip-path:inset(-22% -12% -22% -12%)!important}',
    '}',
    /* ---- 2b. phones and tablets: the site shows one line at a time, so the same wipe rides that step ---- */
    '@media (max-width:1000px){',
    '  #top .oline.o1{font-size:clamp(30px,7.6vw,40px)!important;font-weight:600!important;line-height:1.02!important;letter-spacing:-.03em!important;margin:0 0 12px!important}',
    '  #top .oline.o3{font-size:10px!important;letter-spacing:.26em!important;margin:0 0 10px!important}',
    '  #top .oline.o2{font-size:clamp(19px,5vw,24px)!important;line-height:1.2!important;font-style:italic!important;margin:0!important}',
    '  #top .oline.o4{font-size:clamp(21px,5.4vw,28px)!important;font-weight:500!important;line-height:1.14!important;letter-spacing:-.02em!important;margin:0!important}',
    '  #top .oline.o5{font-size:13.5px!important;line-height:1.6!important;margin:14px 0 0!important}',
    '  #top .open-lede{font-size:clamp(23px,5.8vw,30px)!important;font-weight:500!important;line-height:1.24!important;letter-spacing:-.02em!important;margin:28px auto 0!important}',
    '  #top .oline,#top .open-lede{opacity:0!important;clip-path:inset(-6% -4% 104% -4%)!important;transition:opacity .5s ease-out,clip-path .95s cubic-bezier(.3,.62,.24,1)!important}',
    '  #top .oline.seq-on,#top .open-lede.seq-on{opacity:1!important;clip-path:inset(-6% -4% -6% -4%)!important}',
    '}',
    /* ---- 3. no photo strip drifting in from the sides of a case story ---- */
    '.cm-drift{display:none!important}',
    '@media (prefers-reduced-motion:reduce){',
    '  #top .oline,#top .open-lede{opacity:1!important;transform:none!important;clip-path:none!important;transition:none!important}',
    '}'
  ].join('\n');

  function inject() {
    var old = document.getElementById('pv-statement-css');
    if (old && old.parentNode) old.parentNode.removeChild(old);
    var s = document.createElement('style');
    s.id = 'pv-statement-css';
    s.textContent = CSS;
    document.head.appendChild(s);
  }
  inject();
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', inject);
  }

  /* ---------- the scroll-linked beats (wide screens) ---------- */
  var SEL = ['.o1', '.o3', '.o2', '.o4', '.o5'];
  var TH = [0.04, 0.12, 0.26, 0.40, 0.56];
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
      if (!ledeOn && best >= 0.62) {
        var r = ledeEl.getBoundingClientRect();
        var vh = window.innerHeight || 800;
        if (r.top < vh * 0.98) ledeOn = true;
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
    window.addEventListener('resize', onScroll);
    setTimeout(measure, 400);
    setTimeout(measure, 1200);
    setTimeout(measure, 2600);
  }
  boot();
})();
