/* Site fixes shim: (1) Arabic title bidi on card + modal titles,
   (2) repair the Bunyan post image paths that 404, (3) load the results
   visual layer. Copy is never touched. */
(function () {
  if (window.__rbFixes) return;
  window.__rbFixes = 1;
  var d = document;

  var st = d.createElement('style');
  st.id = 'rb-bidi';
  st.textContent = '.case-name,.cm-name{unicode-bidi:normal!important}';
  d.head.appendChild(st);

  function fx() {
    var l = d.querySelectorAll('img'), i, b, m;
    for (i = 0; i < l.length; i++) {
      b = (l[i].getAttribute('src') || '').split('/').pop();
      m = b.match(/^bunyan-post-(\d)/);
      if (m) l[i].src = '/assets/' + m[1] + '-bunyan-post-' + m[1] + '.jpg';
    }
  }

  d.addEventListener('DOMContentLoaded', fx);
  window.addEventListener('load', fx);
  d.addEventListener('error', function (e) {
    var t = e.target;
    if (t && t.tagName === 'IMG') fx();
  }, true);

  var sc = d.createElement('script');
  sc.src = '/assets/1-results-visuals-v2.js';
  d.head.appendChild(sc);
})();
