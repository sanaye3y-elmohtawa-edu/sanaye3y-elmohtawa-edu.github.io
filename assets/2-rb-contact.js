/* Contact section fix: readable paragraph + real list instead of 13 uppercase
   micro-lines, and no overlap between the photo, the text and the big heading.
   Text is never rewritten; list items reuse the existing sentences verbatim. */
(function () {
  if (window.__rbContact) return;
  window.__rbContact = 1;
  var d = document;

  var st = d.createElement('style');
  st.id = 'rb-contact-css';
  st.textContent = [
    '#contact .contact-photo{margin-bottom:0!important;z-index:0!important}',
    '#contact .cta-l1{position:relative;z-index:2;margin:28px 0 14px!important;letter-spacing:normal!important}',
    '#contact .contact-sub{text-transform:none!important;letter-spacing:normal!important;text-align:left!important;font-size:17px!important;line-height:1.7!important;margin:0 0 14px!important;max-width:60ch;position:relative;z-index:2;color:inherit}',
    '#contact .contact-sub:last-of-type{font-size:14px!important;opacity:.75;margin-top:26px!important}',
    '#contact .cta-list{margin:0 0 22px!important;padding-left:22px;max-width:60ch;position:relative;z-index:2;list-style:disc}',
    '#contact .cta-list li{font-size:17px;line-height:1.7;margin:0 0 7px;text-transform:none;letter-spacing:normal;color:inherit}',
    '#contact h2{position:relative;z-index:3;margin-top:44px!important}'
  ].join('');
  d.head.appendChild(st);

  function build() {
    var c = d.getElementById('contact');
    if (!c || c.getAttribute('data-rb-list')) return;
    var subs = [].slice.call(c.querySelectorAll('.contact-sub'));
    if (subs.length < 4) return;
    var start = -1, i;
    for (i = 0; i < subs.length; i++) {
      if (/:\s*$/.test(subs[i].textContent.trim())) { start = i; break; }
    }
    if (start < 0) return;
    var end = start + 1;
    while (end < subs.length && subs[end].textContent.trim().length < 120) end++;
    if (end - start - 1 < 3) return;
    c.setAttribute('data-rb-list', '1');
    var ul = d.createElement('ul');
    ul.className = 'cta-list';
    for (i = start + 1; i < end; i++) {
      var li = d.createElement('li');
      li.textContent = subs[i].textContent.trim();
      ul.appendChild(li);
      subs[i].parentNode.removeChild(subs[i]);
    }
    subs[start].parentNode.insertBefore(ul, subs[start].nextSibling);
  }

  d.addEventListener('DOMContentLoaded', build);
  window.addEventListener('load', build);
  setTimeout(build, 1200);
  setTimeout(build, 3500);
})();
