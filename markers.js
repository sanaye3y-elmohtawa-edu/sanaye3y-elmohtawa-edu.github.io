/* Highlight preview: sparse markers + bold on secondary key words. Copy is never altered. */
(function () {
  var MARKERS = [
    ["#top", "why it should be said"],
    ["#who", "Why should people care?"],
    ["#work", "educational personal brands"],
    ["#work", "programs"]
  ];
  var BOLDS = [
    ["#top", "how people make decisions"],
    ["#who", "Find the tension."],
    ["#caps", "have a job to do"],
    ["#contact", "teacher personal brands"]
  ];
  var SEL = "mark.hl,strong.hlb";
  var timer = null, busy = false, runs = 0;

  function textNodes(el) {
    var out = [], w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null);
    while (w.nextNode()) out.push(w.currentNode);
    return out;
  }

  function alreadyDone(el, phrase) {
    var ex = el.querySelectorAll(SEL);
    for (var i = 0; i < ex.length; i++) {
      if ((ex[i].textContent || "").trim() === phrase) return true;
    }
    return false;
  }

  function bestEl(root, phrase) {
    var best = null;
    var list = root.querySelectorAll("p,h2,h3,li,figcaption");
    for (var i = 0; i < list.length; i++) {
      var el = list[i], t = el.textContent || "";
      if (t.indexOf(phrase) < 0) continue;
      if (alreadyDone(el, phrase)) continue;
      if (!best || t.length < best.textContent.length) best = el;
    }
    return best;
  }

  function wrapOne(rootSel, phrase, kind) {
    var root = document.querySelector(rootSel);
    if (!root) return false;
    var el = bestEl(root, phrase);
    if (!el) return false;
    var ns = textNodes(el), off = (el.textContent || "").indexOf(phrase);
    if (off < 0) return false;
    var acc = 0, sNode = null, sOff = 0, eNode = null, eOff = 0, end = off + phrase.length;
    for (var i = 0; i < ns.length; i++) {
      var n = ns[i], len = n.nodeValue.length;
      if (sNode === null && off >= acc && off < acc + len) { sNode = n; sOff = off - acc; }
      if (eNode === null && end > acc && end <= acc + len) { eNode = n; eOff = end - acc; }
      acc += len;
    }
    if (!sNode || !eNode) return false;
    var r = document.createRange();
    r.setStart(sNode, sOff);
    r.setEnd(eNode, eOff);
    var box = document.createElement(kind === "hl" ? "mark" : "strong");
    box.className = kind === "hl" ? "hl" : "hlb";
    try {
      box.appendChild(r.extractContents());
      r.insertNode(box);
      return true;
    } catch (e) { return false; }
  }

  function count() { return document.querySelectorAll(SEL).length; }

  function run() {
    if (busy || runs > 200) return;
    runs++;
    busy = true;
    var before = count();
    try {
      MARKERS.forEach(function (m) { wrapOne(m[0], m[1], "hl"); });
      BOLDS.forEach(function (m) { wrapOne(m[0], m[1], "hlb"); });
    } finally { busy = false; }
    if (count() > before) schedule();
  }

  function schedule() {
    if (busy) return;
    clearTimeout(timer);
    timer = setTimeout(run, 300);
  }

  function start() {
    run();
    if (!("MutationObserver" in window)) return;
    new MutationObserver(function () { if (!busy) schedule(); })
      .observe(document.body, { childList: true, subtree: true });
    setTimeout(run, 1200);
    setTimeout(run, 3000);
    setTimeout(run, 6000);
  }

  if (document.readyState === "complete") setTimeout(start, 400);
  else window.addEventListener("load", function () { setTimeout(start, 400); });
})();
