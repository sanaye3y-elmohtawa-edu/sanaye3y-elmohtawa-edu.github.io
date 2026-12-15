/* Results visual layer: turns the Results copy of each education case into
   a board of large numbers and growth bars. Copy is not rewritten: every
   original sentence stays, as the caption under its number. */
(function () {
  if (window.__rsV1) return;
  window.__rsV1 = 1;

  var CSS = [
    '.rs-board{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:14px;margin:24px 0 10px}',
    '.rs-card{border:1px solid rgba(198,73,49,.30);border-radius:14px;padding:18px 18px 15px;display:flex;flex-direction:column;gap:9px;background:rgba(198,73,49,.05)}',
    '.rs-num{font-family:var(--serif,Georgia,serif);font-size:clamp(30px,3.6vw,48px);line-height:.95;letter-spacing:-.02em}',
    '.rs-num small{font-size:.42em;letter-spacing:.02em;margin-left:2px}',
    '.rs-sub{font-size:11px;letter-spacing:.12em;text-transform:uppercase;opacity:.62}',
    '.rs-bars{display:flex;align-items:flex-end;gap:7px;height:36px;margin:2px 0 0}',
    '.rs-bars i{display:block;width:24px;border-radius:3px 3px 0 0;background:currentColor}',
    '.rs-bars i.b{opacity:.32}',
    '.rs-cap{font-size:12.5px;line-height:1.5;opacity:.74;margin:0}',
    '.rs-group{grid-column:1/-1;display:flex;align-items:center;gap:12px;margin:8px 0 -2px;font-size:11px;letter-spacing:.16em;text-transform:uppercase;opacity:.7}',
    '.rs-group:after{content:"";flex:1;height:1px;background:currentColor;opacity:.22}',
    '.rs-note{grid-column:1/-1;font-size:11.5px;letter-spacing:.08em;text-transform:uppercase;opacity:.6;margin:2px 0 0}',
    '.rs-chips{display:flex;flex-wrap:wrap;gap:8px;margin:16px 0 20px;padding:0}',
    '.rs-chip{font-size:12.5px;line-height:1.45;padding:10px 14px;border-radius:999px;border:1px solid rgba(198,73,49,.28);background:rgba(198,73,49,.05);max-width:46ch}',
    '@media(max-width:640px){.rs-board{grid-template-columns:1fr 1fr;gap:10px;margin:18px 0 6px}.rs-card{padding:13px 12px 12px;gap:7px}.rs-num{font-size:clamp(22px,6.4vw,30px)}.rs-cap{font-size:11px;line-height:1.4}.rs-bars{height:26px}.rs-bars i{width:16px}.rs-chip{font-size:11.5px;padding:8px 11px}}'
  ].join('');

  var styleEl = document.createElement('style');
  styleEl.id = 'rs-style';
  styleEl.textContent = CSS;
  document.head.appendChild(styleEl);

  var MONTHS = /(January|February|March|April|May|June|July|August|September|October|November|December)/;

  function num(text) {
    var m = text.match(/(\d[\d,]*(?:\.\d+)?)\s*(M|K|%)?/g);
    return m || [];
  }

  function buildCard(text) {
    var all = [];
    var re = /(\d[\d,]*(?:\.\d+)?)\s*(M|K|%)?/g, m;
    while ((m = re.exec(text)) !== null) all.push({ v: m[1], s: m[2] || '' });
    if (!all.length) return null;

    var card = document.createElement('div');
    card.className = 'rs-card';
    var big = document.createElement('div');
    big.className = 'rs-num';

    if (all.length >= 2) {
      var first = all[0], last = all[all.length - 1];
      var av = parseFloat(first.v.replace(/,/g, ''));
      var bv = parseFloat(last.v.replace(/,/g, ''));
      big.textContent = last.v;
      var sub = document.createElement('div');
      sub.className = 'rs-sub';
      sub.textContent = 'from ' + first.v;
      var bars = document.createElement('div');
      bars.className = 'rs-bars';
      var maxH = 36, minH = 5;
      var h1 = (bv > 0 && av > 0) ? Math.max(minH, Math.round(maxH * Math.min(1, av / bv))) : minH;
      var i1 = document.createElement('i');
      i1.className = 'b';
      i1.style.height = h1 + 'px';
      var i2 = document.createElement('i');
      i2.style.height = maxH + 'px';
      bars.appendChild(i1);
      bars.appendChild(i2);
      card.appendChild(big);
      card.appendChild(sub);
      card.appendChild(bars);
    } else {
      var only = all[0];
      big.innerHTML = '';
      big.appendChild(document.createTextNode(only.v));
      if (only.s) {
        var sm = document.createElement('small');
        sm.textContent = only.s;
        big.appendChild(sm);
      }
      card.appendChild(big);
    }

    var cap = document.createElement('p');
    cap.className = 'rs-cap';
    cap.textContent = text;
    card.appendChild(cap);
    return card;
  }

  function decorate(panel) {
    var prose = panel.querySelector('.case-prose');
    if (!prose || prose.dataset.rs) return;
    prose.dataset.rs = '1';

    var kids = [].slice.call(prose.children);
    var hi = -1;
    for (var i = 0; i < kids.length; i++) {
      if (kids[i].tagName === 'H4' && /results/i.test(kids[i].textContent)) { hi = i; break; }
    }
    if (hi < 0) return;

    var end = kids.length;
    for (var j = hi + 1; j < kids.length; j++) {
      if (kids[j].tagName === 'H4') { end = j; break; }
    }
    var seg = kids.slice(hi + 1, end);
    if (!seg.length) return;

    var board = document.createElement('div');
    board.className = 'rs-board';
    var hidden = [];

    for (var k = 0; k < seg.length; k++) {
      var el = seg[k];
      var t = el.textContent.trim();
      if (!t) continue;
      var hasDigit = /\d/.test(t);

      if (!hasDigit) {
        if (!el.classList.contains('b-key') || t.length > 40) continue;
        var node = document.createElement('div');
        node.className = /:$/.test(t) ? 'rs-note' : 'rs-group';
        node.textContent = t;
        board.appendChild(node);
        hidden.push(el);
        continue;
      }
      if (MONTHS.test(t) && !/views|followers|subscribers|students|hours|interactions/i.test(t)) {
        var note = document.createElement('div');
        note.className = 'rs-note';
        note.textContent = t;
        board.appendChild(note);
        hidden.push(el);
        continue;
      }
      if (el.classList.contains('b-key')) {
        var card = buildCard(t);
        if (card) { board.appendChild(card); hidden.push(el); continue; }
      }
    }

    if (!board.children.length) return;
    hidden.forEach(function (h) { h.style.display = 'none'; });
    seg[0].parentNode.insertBefore(board, seg[0]);
  }

  function decorateRole(prose) {
    if (prose.dataset.rsRole) return;
    prose.dataset.rsRole = '1';
    var kids = [].slice.call(prose.children);
    var hi = -1;
    for (var i = 0; i < kids.length; i++) {
      if (kids[i].tagName === 'H4' && /role/i.test(kids[i].textContent)) { hi = i; break; }
    }
    if (hi < 0) return;
    var end = kids.length;
    for (var j = hi + 1; j < kids.length; j++) {
      if (kids[j].tagName === 'H4') { end = j; break; }
    }
    var run = [];
    function flush() {
      if (run.length >= 3) {
        var box = document.createElement('div');
        box.className = 'rs-chips';
        run.forEach(function (el) {
          var c = document.createElement('span');
          c.className = 'rs-chip';
          c.textContent = el.textContent.trim();
          box.appendChild(c);
          el.style.display = 'none';
        });
        run[0].parentNode.insertBefore(box, run[0]);
      }
      run = [];
    }
    for (var k = hi + 1; k < end; k++) {
      var el = kids[k];
      var t = el.textContent.trim();
      var isItem = (el.classList.contains('b-key') || el.classList.contains('b-set')) && t.length > 0 && t.length < 95 && !/:$/.test(t) && !/^(My work included)/i.test(t);
      if (isItem) run.push(el); else flush();
    }
    flush();
  }

  function scan() {
    var panels = document.querySelectorAll('.cm-panel');
    for (var i = 0; i < panels.length; i++) { decorate(panels[i]); var pr = panels[i].querySelector('.case-prose'); if (pr) decorateRole(pr); }
  }

  var mo = new MutationObserver(function () { scan(); });
  mo.observe(document.body, { childList: true, subtree: true });
  scan();
  window.__rsDecorate = scan;
})();
