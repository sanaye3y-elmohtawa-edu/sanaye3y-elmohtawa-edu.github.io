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

/* ---- header motion v2: nothing docked at scroll 0; the hero mark and the circle travel up
   with the scroll and settle in the top corners, then stay fixed. Replaces the intro tick. ---- */
(function () {
  if (window.__hdrTick) return;
  var doc = document, S = { ready: false };

  /* port note: the education intro script inserts its own large portrait (#rbiPhoto)
     which main has no equivalent of; main's header tick owns the only portrait here,
     so the extra one is removed from the DOM (not just hidden). */
  function killPhoto() {
    var p0 = doc.getElementById('rbiPhoto');
    if (p0 && p0.parentNode) p0.parentNode.removeChild(p0);
  }
  killPhoto();
  if (window.MutationObserver) {
    new MutationObserver(killPhoto).observe(doc.documentElement, { childList: true, subtree: true });
  }

  /* port note: on main these brand rules come from its own CSS pass (mx-extra-css).
     They are mounted here, with !important because the education topbar writes an
     inline opacity on .brand. Same declarations, same values. */
  function hdrCss() {
    if (doc.getElementById('hdr-css')) return;
    var st = doc.createElement('style');
    st.id = 'hdr-css';
    st.textContent = '.topbar .mx-hb{opacity:0!important}' +
      /* port note: the client wants one wordmark only. The static header wordmark is taken out
         of sight for good and the travelling hero wordmark becomes the header mark when it
         lands. visibility (not display) keeps the header's layout box, which is what the dock
         position is measured from. */
      '.topbar .brand{opacity:0!important;visibility:hidden!important;transition:none!important}' +
      '.topbar .brand.on{opacity:0!important;visibility:hidden!important}' +
      '.topbar .brand-en{display:none!important}' +
      '.topbar.intro-clear{background:transparent!important;border-bottom-color:transparent!important;box-shadow:none!important}' +
      '#rbIntro .rbi-stage{transform:none!important}';
    (doc.head || doc.documentElement).appendChild(st);
  }

  /* port note: main keeps its word inside a fixed full-screen box (#lk2). The education
     word sits in a sticky stage that scrolls away when the section ends, which would drag
     a second wordmark back up the page. The same fixed box is created here and the word is
     moved into it, with a spacer left behind so the caption block does not shift. */
  function mountBox() {
    if (doc.getElementById('rbiLk')) return;
    var w0 = q('#rbIntro h1.rbi-word');
    if (!w0 || !w0.parentNode) return;
    var lk = doc.createElement('div');
    lk.id = 'rbiLk';
    /* port note: z-index 45 puts the landed word above the education topbar, which turns opaque
       once the page is scrolled and would otherwise paint over the wordmark. */
    lk.style.cssText = 'position:fixed;left:0;top:0;width:100%;height:100svh;display:flex;align-items:center;justify-content:center;pointer-events:none;z-index:45';
    var sp0 = doc.createElement('div');
    sp0.id = 'rbiWordSpacer';
    var r0 = w0.getBoundingClientRect();
    sp0.style.cssText = 'height:' + r0.height.toFixed(1) + 'px;width:1px;flex:0 0 auto';
    /* port note: the education intro script rewrites word.style.transform on every
       frame with its own target, which replaces the inline priority main's tick sets.
       Its writes are swallowed here so main's transform is the only one applied. */
    (function (el) {
      var own = el.style, hidden = own.transform;
      try {
        Object.defineProperty(own, 'transform', {
          configurable: true,
          get: function () { return hidden || ''; },
          set: function (v) { hidden = v; }
        });
        /* same for opacity: the education script fades the word out at ~40% of its own
           progress, which leaves the screen with nothing but a floating circle while the
           word is still flying. Main never fades the word, so it stays opaque here. */
        var op0 = own.opacity;
        Object.defineProperty(own, 'opacity', {
          configurable: true,
          get: function () { return op0; },
          set: function (v) { op0 = '1'; }
        });
        own.opacity = '1';
      } catch (e) { }
    })(w0);
    w0.parentNode.insertBefore(sp0, w0);
    var sec0 = doc.getElementById('rbIntro') || doc.body;
    sec0.appendChild(lk);
    lk.appendChild(w0);
    /* port note: main centres the word inside its box together with the caption lines,
       which live in the same box there. Here the captions stay in the stage, so the word
       on its own sits lower and would cross them. The offset is taken back out. */
    var d1 = w0.getBoundingClientRect().top - r0.top;
    if (Math.abs(d1) > 1) w0.style.setProperty('margin-bottom', (2 * d1).toFixed(1) + 'px', 'important');
  }
  function cw() { return doc.documentElement.clientWidth || window.innerWidth; }
  function sm(t) { return t * t * (3 - 2 * t); }
  function c01(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
  function q(s) { return doc.querySelector(s); }
  function sp(el, k, v) { if (el) el.style.setProperty(k, v, 'important'); }

  function layer() {
    var L = doc.getElementById('hdr-layer');
    if (!L) {
      L = doc.createElement('div');
      L.id = 'hdr-layer';
      L.style.cssText = 'position:fixed;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:60;overflow:visible';
      doc.body.appendChild(L);
    }
    var f = L.querySelector('figure.hdr-circle');
    if (!f) {
      f = doc.createElement('figure');
      f.className = 'hdr-circle';
      f.style.cssText = 'position:absolute;left:0;top:0;margin:0;padding:0;border:0;border-radius:50%;overflow:hidden;box-shadow:0 8px 22px rgba(20,17,15,.12);will-change:transform';
      var im = doc.createElement('img');
      im.src = '/assets/mustafa-portrait-orange.jpg';
      im.alt = 'Mustafa Mahmoud';
      im.style.cssText = 'width:100%;height:100%;object-fit:cover;object-position:50% 35%;display:block';
      f.appendChild(im);
      L.appendChild(f);
    }
    return f;
  }

  function measure() {
    hdrCss();
    mountBox();
    var h1 = q('#rbIntro h1.rbi-word, #rbiLk h1.rbi-word'), brand = q('.topbar .brand'), name = q('#rbIntro .rbi-stage');
    if (!h1 || !brand || !name) return false;
    var vw = cw(), vh = window.innerHeight;
    if (S.ready && S.vw === vw && S.vh === vh && S.h1 === h1 && S.boxed) return true;
    var site = q('#name .name-orange');
    if (site) sp(site, 'display', 'none');
    var orig = q('#name .open-lockup h1');
    S.vw = vw; S.vh = vh; S.h1 = h1; S.brand = brand; S.name = name;
    S.fig = layer();
    S.mob = vw < 860;
    S.fs = orig ? (parseFloat(getComputedStyle(orig).fontSize) || 158) : (parseFloat(getComputedStyle(h1).fontSize) || 158);
    sp(q('#rbIntro .rbi-stage'), 'transform', 'none');
    sp(h1, 'font-size', S.fs.toFixed(2) + 'px');
    sp(h1, 'transform', 'none');
    sp(h1, 'transform-origin', '0 0');
    sp(h1, 'will-change', 'transform');
    var r = h1.getBoundingClientRect();
    S.sx = r.left; S.sy0 = r.top; S.ow = r.width; S.oh = r.height;
    var br = brand.getBoundingClientRect();
    S.sEnd = 16 / S.fs;
    S.ex = (br.left + br.width / 2) - (S.ow * S.sEnd) / 2;
    S.ey = (br.top + br.height / 2) - (S.oh * S.sEnd) / 2 + (S.mob ? 18.5 : 4.5);
    S.c0 = S.mob ? 72 : 96;
    S.c1 = S.mob ? 34 : 36;
    S.cx0 = (S.vw - S.c0) / 2;
    var maxX = S.vw - S.ow * S.sEnd - 8;
    if (S.ex > maxX) S.ex = maxX;
    if (S.ex < 8) S.ex = 8;
    if (S.ey < 4) S.ey = 4;
    S.cy0 = S.sy0 + S.oh - S.c0 * 0.45;
    S.cx1 = Math.round(S.vw * 0.06);
    S.cy1 = (S.ey + (S.oh * S.sEnd) / 2) - S.c1 / 2;
    S.boxed = true;
    S.ready = true;
    return true;
  }

  function tick() {
    if (!measure()) return;
    var sy = window.pageYOffset || doc.documentElement.scrollTop || 0;
    var p = c01(sy / (0.5 * S.vh));
    var E = sm(p);
    var Ec = sm(c01((p - 0.08) / 0.92));
    var h1 = S.h1, fig = S.fig;
    /* port note: main reads the brand box once, because nothing on main moves it. The same
       is done here: re-reading it every tick let a transient header layout pull the landed
       word off the header (it came out to the right of the screen on the narrow view).
       The target is captured in measure() and clamped to the header area. */
    S.cy1 = (S.ey + (S.oh * S.sEnd) / 2) - S.c1 / 2;
    var sc = 1 + (S.sEnd - 1) * E;
    sp(h1, 'transform', 'translate3d(' + ((S.ex - S.sx) * E).toFixed(2) + 'px,' + ((S.ey - S.sy0) * E).toFixed(2) + 'px,0) scale(' + sc.toFixed(4) + ')');
    var cS = S.c0 + (S.c1 - S.c0) * Ec;
    fig.style.width = cS.toFixed(1) + 'px';
    fig.style.height = cS.toFixed(1) + 'px';
    fig.style.transform = 'translate3d(' + (S.cx0 + (S.cx1 - S.cx0) * Ec).toFixed(1) + 'px,' + (S.cy0 + (S.cy1 - S.cy0) * Ec).toFixed(1) + 'px,0)';
    fig.style.opacity = Math.min(1, sy / 70).toFixed(3);
    var box = h1.parentNode;
    sp(box.querySelector('.rbi-below'), 'opacity', (1 - c01(sy / 120)).toFixed(3));
    var caps = box.querySelectorAll('.lk-cap'), cf = 0.72 * (1 - c01((sy - 130) / 60));
    for (var i = 0; i < caps.length; i++) { sp(caps[i], 'transform', 'none'); sp(caps[i], 'opacity', cf.toFixed(3)); }
    /* port note: main whites out #name here; the education stage is already an
       opaque cream panel, so those four lines are dropped to avoid a tint shift. */
    var bar = q('.topbar'); if (bar) bar.classList.toggle('intro-clear', sy < 260);
    S.name.classList.add('ride');
    S.brand.classList.toggle('on', E > 0.55);
    /* port note: main's settled word lands exactly on its own header wordmark, so the two
       overlap into one mark. Here the education header wordmark uses its own typeface and
       size, so leaving the ported word visible next to it shows two wordmarks at once.
       The ported word is therefore hidden the moment it has landed; the header wordmark
       is what stays. Nothing else about main's motion is changed. */
    /* port note: one wordmark only, per the client. The ported word is not hidden after it
       lands: it is the header wordmark from then on, sitting in the brand position. */
    sp(h1.parentNode, 'opacity', '1');
    window.__introP = p;
  }

  window.__hdrTick = tick;
  window.addEventListener('scroll', tick, { passive: true });
  /* port note: on main nothing in the header moves, so a scroll-driven tick is enough.
     Here the education topbar slides its brand in from the right just after a scroll, so a
     tick that ran mid-slide would leave the landed word on the brand's old position. The tick
     keeps running for a moment after each scroll until the header has settled. */
  var _raf = 0, _until = 0;
  function _pump() {
    if (performance.now() > _until) { _raf = 0; return; }
    tick();
    _raf = window.requestAnimationFrame(_pump);
  }
  window.addEventListener('scroll', function () {
    _until = performance.now() + 1400;
    if (!_raf) _raf = window.requestAnimationFrame(_pump);
  }, { passive: true });
  window.addEventListener('resize', function () { S.ready = false; tick(); });
  doc.addEventListener('DOMContentLoaded', tick);
  setTimeout(tick, 50); setTimeout(tick, 400); setTimeout(tick, 1200); setTimeout(tick, 2500);
})();
/* ============================================================================
   preview-only pass (23 Dec, v4): the opening statement as a printed page.
   - the portrait is printed into the paper (no cutout edge, no floating photo)
   - six lines sit on a ring around it, clockwise 1 to 6, revealed in that order
   - the ring draws itself as the reader scrolls, the lines land and step back
   - stronger display type, one of four named directions (set DIR below)
   Nothing here touches copy, order, the header, the cards or production files.
   ============================================================================ */
(function () {
  var DIR = 4;                       /* chosen by the client: 4 Playfair Contrast */

  var DIRS = {
    1: {
      paper: '#f4efec', ink: '#14110f', body: '#2f2823', accent: '#b23a1e', muted: '#5c534d', soft: '#8a7a72',
      ring: 'rgba(186,152,132,.85)', dash: '3 9', ringW: 2,
      fonts: 'https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,opsz,wght@0,6..96,400;0,6..96,500;1,6..96,400&family=Inter:wght@400;500;600&display=swap',
      o1: 'font-family:"Bodoni Moda",Georgia,serif;font-weight:400;font-size:clamp(32px,4.2vw,62px);line-height:1.03;letter-spacing:-.012em',
      o3: 'font-family:Inter,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;font-weight:600;font-size:clamp(13px,1.02vw,14.5px);line-height:1.45;letter-spacing:.30em',
      o2: 'font-family:"Bodoni Moda",Georgia,serif;font-style:italic;font-weight:400;font-size:clamp(20px,2.35vw,36px);line-height:1.12',
      o4: 'font-family:Inter,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;font-weight:400;font-size:clamp(16px,1.15vw,17.5px);line-height:1.55',
      o5: 'font-family:Inter,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;font-weight:400;font-size:clamp(14px,1.02vw,15px);line-height:1.6',
      lede: 'font-family:"Bodoni Moda",Georgia,serif;font-weight:400;font-size:clamp(18px,2.1vw,31px);line-height:1.18;letter-spacing:-.004em'
    },
    2: {
      paper: '#f2ebe5', ink: '#12100e', body: '#2f2823', accent: '#a0341c', muted: '#584c44', soft: '#84706a',
      ring: 'rgba(170,138,116,.85)', dash: '4 8', ringW: 2.8,
      fonts: 'https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,900;1,9..144,600&family=Inter:wght@400;500;600&display=swap',
      o1: 'font-family:Fraunces,Georgia,serif;font-weight:900;font-size:clamp(30px,4vw,60px);line-height:1.0;letter-spacing:-.02em',
      o3: 'font-family:Inter,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;font-weight:600;font-size:clamp(13px,1.02vw,14.5px);line-height:1.45;letter-spacing:.30em',
      o2: 'font-family:Fraunces,Georgia,serif;font-style:italic;font-weight:600;font-size:clamp(20px,2.3vw,35px);line-height:1.12',
      o4: 'font-family:Inter,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;font-weight:400;font-size:clamp(16px,1.15vw,17.5px);line-height:1.55',
      o5: 'font-family:Inter,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;font-weight:400;font-size:clamp(14px,1.02vw,15px);line-height:1.6',
      lede: 'font-family:Fraunces,Georgia,serif;font-weight:900;font-size:clamp(17px,1.85vw,27px);line-height:1.16;letter-spacing:-.01em'
    },
    3: {
      paper: '#f3f0ed', ink: '#100f0e', body: '#2f2823', accent: '#aa3c20', muted: '#54504c', soft: '#7e7872',
      ring: 'rgba(168,162,156,.9)', dash: 'none', ringW: 1.6,
      fonts: 'https://fonts.googleapis.com/css2?family=Archivo+Black&family=Archivo:wght@400;500;600&display=swap',
      o1: 'font-family:"Archivo Black",Archivo,Helvetica,Arial,sans-serif;font-weight:400;font-size:clamp(28px,3.9vw,58px);line-height:1.04;letter-spacing:-.02em',
      o3: 'font-family:Archivo,Helvetica,Arial,sans-serif;font-weight:600;font-size:clamp(13px,1.02vw,14.5px);line-height:1.45;letter-spacing:.28em',
      o2: 'font-family:Archivo,Helvetica,Arial,sans-serif;font-weight:500;font-size:clamp(18px,2vw,30px);line-height:1.2;letter-spacing:-.005em',
      o4: 'font-family:Archivo,Helvetica,Arial,sans-serif;font-weight:400;font-size:clamp(16px,1.15vw,17.5px);line-height:1.55',
      o5: 'font-family:Archivo,Helvetica,Arial,sans-serif;font-weight:400;font-size:clamp(14px,1.02vw,15px);line-height:1.6',
      lede: 'font-family:Archivo,Helvetica,Arial,sans-serif;font-weight:600;font-size:clamp(17px,1.8vw,26px);line-height:1.22;letter-spacing:-.008em'
    },
    4: {
      paper: '#f6efe7', ink: '#18120e', body: '#2f2823', accent: '#963a22', muted: '#60524a', soft: '#8e7868',
      ring: 'rgba(190,150,120,.9)', dash: '2 10', ringW: 2.2,
      fonts: 'https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;0,900;1,700;1,900&family=IBM+Plex+Mono:wght@400;500&family=Inter:wght@400;500;600&display=swap',
      o1: 'font-family:"Playfair Display",Georgia,serif;font-style:italic;font-weight:900;font-size:clamp(32px,4.2vw,62px);line-height:1.02;letter-spacing:-.01em',
      o3: 'font-family:"IBM Plex Mono",ui-monospace,monospace;font-weight:500;font-size:clamp(12.5px,.98vw,14px);line-height:1.5;letter-spacing:.26em',
      o2: 'font-family:"Playfair Display",Georgia,serif;font-weight:700;font-size:clamp(19px,2vw,30px);line-height:1.16',
      o4: 'font-family:Inter,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;font-weight:400;font-size:clamp(16px,1.15vw,17.5px);line-height:1.6',
      o5: 'font-family:Inter,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;font-weight:400;font-size:clamp(14px,1.02vw,15px);line-height:1.65',
      lede: 'font-family:"Playfair Display",Georgia,serif;font-style:italic;font-weight:900;font-size:clamp(18px,2.05vw,30px);line-height:1.2'
    }
  };

  var D = DIRS[DIR];
  function imp(str) {
    return str.split(';').filter(function (d) { return d.trim(); }).map(function (d) {
      return d.indexOf('!important') > -1 ? d : d + '!important';
    }).join(';');
  }
  var PORTRAIT = '/preview-aljamea/assets/portrait-paper-' + DIR + '.jpg?v=1';

  /* ---------- the type ---------- */
  var CSS = [
    /* ---- 1. the sheet: one paper tone, the glow layer off, the grain on ---- */
    '#top.hero-wrap{background:' + D.paper + '!important;position:relative!important;overflow:visible!important;--v4-paper:' + D.paper + ';--v4-ink:' + D.ink + ';--v4-accent:' + D.accent + '}',
    '#top.hero-wrap::before{display:none!important}',
    'html,body{background:' + D.paper + '!important}',

    /* ---- 2. the stage: one positioned sheet, the old columns dissolved ---- */
    '#top .hero-sticky{position:sticky!important;top:0!important;display:block!important;width:100%!important;height:100svh!important;min-height:100svh!important;padding:0!important;margin:0!important;overflow:visible!important}',
    '#top .open-side{display:contents!important}',
    '#top .oline,#top .open-lede{position:absolute!important;margin:0!important;z-index:3;text-wrap:pretty;clip-path:none!important;animation:none!important}',
    '#top .oline,#top .open-lede{position:absolute!important;margin:0!important;z-index:3;text-wrap:pretty;clip-path:none!important;animation:none!important}',
    '#top.hero-wrap.open.seq .oline.o1{' + imp(D.o1) + ';left:5%!important;top:29.5%!important;width:25.5%!important;text-align:right!important;color:' + D.ink + '!important}',
    '#top.hero-wrap.open.seq .oline.o2{' + imp(D.o2) + ';left:32.5%!important;top:9.5%!important;width:35%!important;text-align:center!important;color:' + D.accent + '!important}',
    '#top.hero-wrap.open.seq .oline.o3{' + imp(D.o3) + ';left:5%!important;top:17.5%!important;width:25.5%!important;text-align:right!important;text-transform:uppercase!important;color:' + D.soft + '!important}',
    '#top.hero-wrap.open.seq .oline.o4{' + imp(D.o4) + ';left:72.5%!important;top:22.5%!important;width:25.5%!important;text-align:left!important;color:' + D.body + '!important}',
    '#top.hero-wrap.open.seq .oline.o5{' + imp(D.o5) + ';left:72.5%!important;top:46.5%!important;width:25.5%!important;text-align:left!important;color:' + D.muted + '!important}',
    '#top.hero-wrap.open.seq .open-lede{' + imp(D.lede) + ';left:19%!important;top:79.5%!important;width:62%!important;text-align:center!important;color:' + D.ink + '!important}',

    /* ---- 3. the portrait, printed into the sheet ---- */
    '#top .open-photo{position:absolute!important;left:50%!important;top:29%!important;width:auto!important;height:47%!important;margin:0!important;transform:translateX(-50%)!important;display:block!important;z-index:1;background:none!important;border:0!important;aspect-ratio:auto!important;max-height:none!important;overflow:visible!important}',
    '#top .open-photo img{display:block!important;height:100%!important;width:auto!important;max-width:none!important;object-fit:contain!important;opacity:1!important;filter:none!important;mix-blend-mode:normal!important;border-radius:0!important;-webkit-mask-image:none!important;mask-image:none!important}',

    /* ---- 4. the ring ---- */
    '#top .v4-ring{position:absolute!important;left:8%!important;top:10%!important;width:84%!important;height:82%!important;z-index:2;pointer-events:none;overflow:visible}',

    /* ---- 5. the reveal: one beat per line, the last one holds the light ---- */
    '#top .v4-line{opacity:0!important;transform:translate3d(0,16px,0)!important;transition:opacity .95s cubic-bezier(.22,.61,.36,1),transform 1.15s cubic-bezier(.19,.72,.24,1)!important;will-change:opacity,transform}',
    '#top .v4-line.v4-on{opacity:.32!important;transform:translate3d(0,0,0)!important}',
    '#top .v4-line.v4-last{opacity:1!important;transform:none!important}',
    '#top.v4-done .v4-line.v4-on{opacity:.92!important}',
    '#top .open-photo{opacity:0;transition:opacity 1.6s ease-out,transform 1.8s cubic-bezier(.19,.72,.24,1)!important}',
    '#top .open-photo.v4-print{opacity:1!important}',

    /* ---- 6. phones: one clean column, the ring off, nothing pinned ---- */
    '@media (max-width:1000px){',
    '  #top.hero-wrap,#top.hero-wrap.open.seq{height:auto!important;min-height:0!important;padding:0!important}',
    '  #top .hero-sticky,#top .hero-wrap.open.seq .hero-sticky{position:relative!important;top:auto!important;height:auto!important;min-height:0!important;overflow:visible!important;display:flex!important;flex-direction:column!important;padding:clamp(28px,7vw,44px) clamp(20px,5.5vw,30px) clamp(30px,7vw,46px)!important}',
    '  #top .open-side{display:contents!important}',
    '  #top.hero-wrap.open.seq .oline,#top.hero-wrap.open.seq .open-lede{position:static!important;width:auto!important;max-width:none!important;left:auto!important;right:auto!important;top:auto!important;bottom:auto!important;transform:none!important;opacity:1!important;text-align:left!important;margin:0!important}',
    '  #top .v4-line{opacity:1!important;transform:none!important}',
    '  #top.hero-wrap.open.seq .oline.o3{order:1!important;font-size:13px!important;line-height:1.5!important;letter-spacing:.24em!important}',
            '  #top .open-photo{order:4!important;position:static!important;left:auto!important;top:auto!important;transform:none!important;width:100%!important;height:auto!important;margin:22px 0 6px!important;opacity:1!important}',
    '  #top .open-photo img{width:100%!important;height:auto!important;max-width:100%!important}',
    '  #top .v4-ring{display:none!important}',
    '  #top.hero-wrap.open.seq .oline.o1{order:2!important;font-size:clamp(30px,8.6vw,42px)!important;line-height:1.06!important;margin-top:14px!important;text-align:left!important}',
    '  #top.hero-wrap.open.seq .oline.o2{order:3!important;font-size:clamp(18px,5vw,24px)!important;margin-top:16px!important}',
    '  #top.hero-wrap.open.seq .oline.o4{order:5!important;font-size:16.5px!important;line-height:1.55!important;margin-top:16px!important}',
    '  #top.hero-wrap.open.seq .oline.o5{order:6!important;font-size:15px!important;line-height:1.62!important;margin-top:12px!important}',
    '  #top.hero-wrap.open.seq .oline.o1,#top.hero-wrap.open.seq .oline.o2,#top.hero-wrap.open.seq .oline.o3,#top.hero-wrap.open.seq .oline.o4,#top.hero-wrap.open.seq .oline.o5,#top.hero-wrap.open.seq .open-lede{width:auto!important;max-width:none!important;left:auto!important;right:auto!important;top:auto!important;bottom:auto!important;position:static!important;text-align:left!important}',
    '  #top.hero-wrap.open.seq .open-lede{order:7!important;font-size:clamp(19px,5.4vw,26px)!important;line-height:1.24!important;margin-top:22px!important;text-align:left!important}',
    '}',

    /* ---- 7. nothing else moves ---- */
    '.cm-drift{display:none!important}',
    '@media (prefers-reduced-motion:reduce){',
    '  #top .v4-line,#top .open-photo{opacity:1!important;transform:none!important;transition:none!important}',
    '}'
  ].join('\n');

  function inject() {
    var old = document.getElementById('pv-v4-css');
    if (old && old.parentNode) old.parentNode.removeChild(old);
    var s = document.createElement('style');
    s.id = 'pv-v4-css';
    s.textContent = CSS;
    document.head.appendChild(s);
  }

  function loadFonts() {
    if (document.getElementById('pv-v4-fonts')) return;
    var l = document.createElement('link');
    l.id = 'pv-v4-fonts'; l.rel = 'stylesheet'; l.href = D.fonts;
    document.head.appendChild(l);
  }

  /* ---------- the ring, drawn as the reader scrolls ---------- */
  function ring() {
    var host = document.querySelector('#top .hero-sticky');
    if (!host || host.querySelector('.v4-ring')) return;
    var ns = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('class', 'v4-ring');
    svg.setAttribute('viewBox', '0 0 1000 1000');
    svg.setAttribute('preserveAspectRatio', 'none');
    svg.setAttribute('aria-hidden', 'true');
    var defs = document.createElementNS(ns, 'defs');
    var mask = document.createElementNS(ns, 'mask');
    mask.setAttribute('id', 'v4-ring-mask');
    mask.setAttribute('maskUnits', 'userSpaceOnUse');
    mask.setAttribute('x', '0'); mask.setAttribute('y', '0');
    mask.setAttribute('width', '1000'); mask.setAttribute('height', '1000');
    var mc = document.createElementNS(ns, 'circle');
    mc.setAttribute('class', 'v4-mask');
    mc.setAttribute('cx', '500'); mc.setAttribute('cy', '500'); mc.setAttribute('r', '492');
    mc.setAttribute('fill', 'none'); mc.setAttribute('stroke', '#fff'); mc.setAttribute('stroke-width', '10');
    mc.setAttribute('pathLength', '100'); mc.setAttribute('stroke-dasharray', '0 100');
    mc.setAttribute('transform', 'rotate(-90 500 500)');
    mask.appendChild(mc); defs.appendChild(mask); svg.appendChild(defs);
    var el = document.createElementNS(ns, 'ellipse');
    el.setAttribute('cx', '500'); el.setAttribute('cy', '500');
    el.setAttribute('rx', '492'); el.setAttribute('ry', '492');
    el.setAttribute('fill', 'none');
    el.setAttribute('stroke', D.ring);
    el.setAttribute('stroke-width', String(D.ringW));
    if (D.dash !== 'none') el.setAttribute('stroke-dasharray', D.dash);
    el.setAttribute('mask', 'url(#v4-ring-mask)');
    svg.appendChild(el);
    host.appendChild(svg);
  }

  /* ---------- the six beats ---------- */
  var LINES = ['.o1', '.o2', '.o3', '.o4', '.o5', '.open-lede'];
  var TH = [0.02, 0.16, 0.32, 0.48, 0.64, 0.82];
  var els = [], maskEl = null, stage = null, wrap = null, done = false;

  function grab() {
    stage = document.querySelector('#top .hero-sticky');
    wrap = document.querySelector('#top.hero-wrap') || document.querySelector('.hero-wrap');
    if (!stage) return false;
    els = [];
    for (var i = 0; i < LINES.length; i++) {
      var e = stage.querySelector(LINES[i]);
      if (e) { e.classList.add('v4-line'); els.push(e); }
    }
    maskEl = stage.querySelector('.v4-mask');
    var fig = stage.querySelector('.open-photo');
    if (fig) fig.classList.add('v4-print');
    return els.length > 0;
  }

  function wide() { return (window.innerWidth || 1200) > 1000; }

  function applyStep(step, ringP) {
    if (!els.length) return;
    for (var j = 0; j < els.length; j++) {
      var on = (j + 1) <= step;
      var last = on && (j + 1) === step;
      els[j].classList.toggle('v4-on', on);
      els[j].classList.toggle('v4-last', last);
      if (wide()) {
        var fin = step >= els.length;
        var op = on ? (last ? '1' : (fin ? '0.9' : '0.32')) : '0';
        els[j].style.setProperty('opacity', op, 'important');
        els[j].style.setProperty('transform', on ? 'translate3d(0,0,0)' : 'translate3d(0,16px,0)', 'important');
      } else {
        els[j].style.removeProperty('opacity');
        els[j].style.removeProperty('transform');
      }
    }
    var isDone = step >= els.length;
    if (isDone !== done) { done = isDone; var t = document.getElementById('top'); if (t) t.classList.toggle('v4-done', done); }
    if (!maskEl) maskEl = document.querySelector('.v4-mask');
    if (maskEl && ringP !== undefined) maskEl.setAttribute('stroke-dasharray', (Math.max(0, Math.min(1, ringP)) * 100).toFixed(2) + ' 100');
  }

  function tick() {
    if (!wide() || !wrap || !els.length) return;
    var vh = window.innerHeight || 800;
    var top = wrap.getBoundingClientRect().top + (window.pageYOffset || 0);
    var span = Math.max(1, wrap.offsetHeight - vh);
    var p = (window.pageYOffset - top) / span;
    p = Math.max(0, Math.min(1, p));
    var step = 0;
    if (span < vh * 0.6) step = els.length;
    for (var i = 0; i < TH.length; i++) if (p >= TH[i]) step = i + 1;
    applyStep(step, (p - 0.02) / 0.8);
  }

  var lastY = -1;
  function onScroll() {
    var y = window.pageYOffset || 0;
    if (y === lastY) return;
    lastY = y;
    tick();
  }

  function boot() {
    inject(); loadFonts();
    var tries = [0, 250, 700, 1400, 2400, 3800, 6000];
    for (var i = 0; i < tries.length; i++) setTimeout(init, tries[i]);
    if (!window.__v4freeze) {
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', function () { init(); });
    }
  }

  function init() {
    var stage = document.querySelector('#top .hero-sticky');
    if (!stage) return false;
    var img = stage.querySelector('.open-photo img');
    if (img && img.getAttribute('src') !== PORTRAIT) img.setAttribute('src', PORTRAIT);
    if (!stage.querySelector('.v4-ring')) ring();
    if (!els.length) { if (!grab()) return false; }
    tick();
    return true;
  }

  window.__v4set = function (step, ringP) { grab(); applyStep(step, ringP === undefined ? step / 6 : ringP); };
  window.__v4tick = function () { grab(); tick(); };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();

/* (removed in the main-port: main's own header tick now owns the word) */
