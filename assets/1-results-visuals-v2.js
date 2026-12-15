/* Results visual layer v2: turns the Results copy of each education case into
   a board of large numbers, growth comparisons and pills. Copy is not rewritten:
   every original sentence stays in the DOM (hidden), and the small line under
   each number carries only the description, never the number again. */
(function () {
  if (window.__rsV2) return;
  window.__rsV2 = 1;

  var CSS = [
    '.rs-board{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:14px;margin:24px 0 10px}',
    '.rs-card{border:1px solid rgba(198,73,49,.30);border-radius:14px;padding:18px 18px 15px;display:flex;flex-direction:column;gap:8px;background:rgba(198,73,49,.05)}',
    '.rs-num{font-family:var(--serif,Georgia,serif);font-size:clamp(26px,3vw,38px);line-height:.95;letter-spacing:-.03em;font-variant-numeric:tabular-nums}',
    '.rs-num small{font-size:.42em;letter-spacing:.02em;margin-left:2px}',
    '.rs-sub{font-size:11px;letter-spacing:.12em;text-transform:uppercase;opacity:.62;line-height:1.4}',
    '.rs-cmp{display:flex;flex-direction:column;gap:7px;margin:6px 0 0}',
    '.rs-cmp-row{display:grid;grid-template-columns:auto 1fr;align-items:center;gap:10px}',
    '.rs-cmp-l{font-size:11.5px;letter-spacing:.04em;opacity:.7;font-variant-numeric:tabular-nums;min-width:58px}',
    '.rs-cmp-track{display:block;height:10px;border-radius:6px;background:rgba(198,73,49,.13);overflow:hidden}',
    '.rs-cmp-track i{display:block;height:100%;border-radius:6px;background:rgba(198,73,49,.32)}',
    '.rs-cmp-row.now .rs-cmp-l{opacity:1}',
    '.rs-cmp-row.now .rs-cmp-track i{background:rgba(198,73,49,.92)}',
    '.rs-cmp-badge{align-self:flex-start;margin-top:3px;font-size:10.5px;letter-spacing:.14em;padding:2px 8px;border-radius:999px;border:1px solid rgba(198,73,49,.35);opacity:.9}',
    '.rs-cap{font-size:12.5px;line-height:1.5;opacity:.74;margin:0}',
    '.rs-group{grid-column:1/-1;display:flex;align-items:center;gap:12px;margin:8px 0 -2px;font-size:11px;letter-spacing:.16em;text-transform:uppercase;opacity:.7}',
    '.rs-group:after{content:"";flex:1;height:1px;background:currentColor;opacity:.22}',
    '.rs-note{grid-column:1/-1;font-size:11.5px;letter-spacing:.08em;text-transform:uppercase;opacity:.6;margin:2px 0 0}',
    '.rs-chips{display:flex;flex-wrap:wrap;gap:8px;margin:16px 0 20px;padding:0}',
    '.rs-chip{font-size:12.5px;line-height:1.45;padding:10px 14px;border-radius:999px;border:1px solid rgba(198,73,49,.28);background:rgba(198,73,49,.05);max-width:46ch}',
    '@media(max-width:640px){.rs-board{grid-template-columns:1fr 1fr;gap:10px;margin:18px 0 6px}.rs-card{padding:13px 12px 12px;gap:6px}.rs-num{font-size:clamp(22px,6.4vw,30px)}.rs-cap{font-size:11px;line-height:1.4}.rs-sub{font-size:10px}.rs-cmp{gap:5px}.rs-cmp-l{min-width:46px;font-size:10.5px}.rs-cmp-track{height:8px}.rs-chip{font-size:11.5px;padding:8px 11px}}'
  ].join('');

  var styleEl = document.createElement('style');
  styleEl.id = 'rs-style';
  styleEl.textContent = CSS;
  document.head.appendChild(styleEl);

  var MONTHS = /(January|February|March|April|May|June|July|August|September|October|November|December)/;

  /* Short description shown under a big number. Built from the case owner's own
     words: either the tail of a "<number> <description>." line, or an explicit
     fragment for the prose-style result lines. The number is never repeated. */
  var LABELS = {
    '70,600': 'YouTube subscribers',
    '1.6M': 'views',
    '669%': 'views compared with the previous six months',
    '14,616': 'Facebook followers'
  };

  function labelFor(text, key) {
    if (LABELS[key]) return LABELS[key];
    var m = text.match(/^\s*\d[\d,]*(?:\.\d+)?\s*(?:M|K|%)?\s+([\s\S]+?)\.?\s*$/);
    if (m) return m[1].trim();
    return '';
  }

  function ratioText(av, bv) {
    if (!(av > 0) || !(bv > 0) || bv <= av) return '';
    var r = bv / av;
    if (r < 1.05) return '';
    var s = r >= 9.5 ? String(Math.round(r)) : String(Math.round(r * 10) / 10);
    return '\u00d7' + s;
  }

  function buildCard(text) {
    var all = [], re = /(\d[\d,]*(?:\.\d+)?)\s*(M|K|%)?/g, m;
    while ((m = re.exec(text)) !== null) all.push({ v: m[1], s: m[2] || '' });
    if (!all.length) return null;

    var card = document.createElement('div');
    card.className = 'rs-card';
    var first = all[0], last = all[all.length - 1];

    var big = document.createElement('div');
    big.className = 'rs-num';
    big.appendChild(document.createTextNode(last.v));
    if (last.s) {
      var sm = document.createElement('small');
      sm.textContent = last.s;
      big.appendChild(sm);
    }
    card.appendChild(big);

    var lab = labelFor(text, last.v + last.s);
    if (lab) {
      var sub = document.createElement('div');
      sub.className = 'rs-sub';
      sub.textContent = lab;
      card.appendChild(sub);
    }

    if (all.length >= 2) {
      var av = parseFloat(first.v.replace(/,/g, ''));
      var bv = parseFloat(last.v.replace(/,/g, ''));
      var cmp = document.createElement('div');
      cmp.className = 'rs-cmp';
      [first, last].forEach(function (n, idx) {
        var val = parseFloat(n.v.replace(/,/g, ''));
        var w = (bv > 0 && val > 0) ? Math.max(6, Math.min(100, Math.round(100 * val / bv))) : 6;
        var row = document.createElement('div');
        row.className = 'rs-cmp-row' + (idx ? ' now' : '');
        var l = document.createElement('span');
        l.className = 'rs-cmp-l';
        l.textContent = n.v + (n.s || '');
        var track = document.createElement('span');
        track.className = 'rs-cmp-track';
        var fill = document.createElement('i');
        fill.style.width = w + '%';
        track.appendChild(fill);
        row.appendChild(l);
        row.appendChild(track);
        cmp.appendChild(row);
      });
      var rt = ratioText(av, bv);
      if (rt) {
        var badge = document.createElement('span');
        badge.className = 'rs-cmp-badge';
        badge.textContent = rt;
        cmp.appendChild(badge);
      }
      card.appendChild(cmp);
    }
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
    for (var i = 0; i < panels.length; i++) {
      decorate(panels[i]);
      var pr = panels[i].querySelector('.case-prose');
      if (pr) decorateRole(pr);
    }
  }

  var mo = new MutationObserver(function () { scan(); });
  mo.observe(document.body, { childList: true, subtree: true });
  scan();
  window.__rsDecorate = scan;
})();
