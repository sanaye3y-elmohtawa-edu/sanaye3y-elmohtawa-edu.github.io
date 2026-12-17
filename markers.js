/* Highlight preview: sparse markers + bold on secondary key words. Text is never altered. */
(function () {
  var PHRASES = [
    ["why it should be said", "hl"],
    ["Why should people care?", "hl"],
    ["Content That Connects and Converts", "hl"],
    ["educational personal brands", "hl"],
    ["programs", "hl"],
    ["how people make decisions", "hlb"],
    ["Find the tension.", "hlb"],
    ["have a job to do", "hlb"],
    ["teacher personal brands", "hlb"]
  ];
  var SKIP = {SCRIPT:1,STYLE:1,TEXTAREA:1,INPUT:1,OPTION:1,MARK:1,STRONG:1};
  var expected = -1, timer = null, busy = false;

  function wrap(phrase, kind) {
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        if (!n.nodeValue || n.nodeValue.indexOf(phrase) < 0) return NodeFilter.FILTER_REJECT;
        var p = n.parentElement;
        if (!p || SKIP[p.tagName]) return NodeFilter.FILTER_REJECT;
        if (p.closest("mark.hl,strong.hlb")) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    var hits = [];
    while (walker.nextNode()) hits.push(walker.currentNode);
    hits.forEach(function (n) {
      var i = n.nodeValue.indexOf(phrase);
      if (i < 0) return;
      var r = document.createRange();
      r.setStart(n, i);
      r.setEnd(n, i + phrase.length);
      var el = document.createElement(kind === "hl" ? "mark" : "strong");
      el.className = kind === "hl" ? "hl" : "hlb";
      try { r.surroundContents(el); } catch (e) {}
    });
  }

  function applyAll() {
    PHRASES.forEach(function (p) { wrap(p[0], p[1]); });
  }

  function run() {
    if (busy) return;
    busy = true;
    try { applyAll(); } finally { busy = false; }
    if (expected < 0) expected = document.querySelectorAll("mark.hl,strong.hlb").length;
  }

  function schedule() {
    if (busy) return;
    clearTimeout(timer);
    timer = setTimeout(run, 260);
  }

  function start() {
    run();
    if (!("MutationObserver" in window)) return;
    new MutationObserver(function () {
      if (expected > 0 && document.querySelectorAll("mark.hl,strong.hlb").length < expected) schedule();
    }).observe(document.body, { childList: true, subtree: true });
  }

  if (document.readyState === "complete") setTimeout(start, 500);
  else window.addEventListener("load", function () { setTimeout(start, 500); });
})();
