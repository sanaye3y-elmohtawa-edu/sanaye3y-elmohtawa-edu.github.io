(function(){
  function norm(s){return (s||'').replace(/\s+/g,' ').trim();}
  function cands(sel){var r=document.querySelector(sel); return r?[].slice.call(r.querySelectorAll('p,h2,h3,li')):[];}
  function txt(el){var a=el.getAttribute('aria-label'); return norm(a||el.textContent);}
  function pick(sel,phrase){var c=cands(sel); for(var i=0;i<c.length;i++){ if(txt(c[i]).indexOf(phrase)>=0) return c[i]; } return null;}
  function wordSpans(el){return [].slice.call(el.querySelectorAll('span.kw'));}
  function markWords(el,phrase){
    var ws=wordSpans(el); if(!ws.length) return 0;
    var text=ws.map(function(s){return s.textContent;}).join(' ');
    var idx=text.indexOf(phrase); if(idx<0) return 0;
    var pos=0,hit=0;
    ws.forEach(function(s){
      var len=s.textContent.length, start=pos, end=pos+len;
      if(end>idx && start<idx+phrase.length){ s.classList.add('hlw'); hit++; }
      pos=end+1;
    });
    return hit;
  }
  function boldRange(el,phrase){
    if(el.getAttribute('data-hlb')==='1') return 0;
    var ws=wordSpans(el);
    if(!ws.length){
      var full=norm(el.textContent), i=full.indexOf(phrase);
      if(i<0) return 0;
      el.innerHTML=full.slice(0,i)+'<strong class="hlb">'+phrase+'</strong>'+full.slice(i+phrase.length);
      el.setAttribute('data-hlb','1');
      return 1;
    }
    var text=ws.map(function(s){return s.textContent;}).join(' ');
    var idx=text.indexOf(phrase); if(idx<0) return 0;
    var pos=0,hit=0;
    ws.forEach(function(s){
      var len=s.textContent.length, start=pos, end=pos+len;
      var a=Math.max(idx,start), b=Math.min(idx+phrase.length,end);
      if(b>a){
        var t=s.textContent, s1=t.slice(0,a-start), s2=t.slice(a-start,b-start), s3=t.slice(b-start);
        while(s.firstChild) s.removeChild(s.firstChild);
        if(s1) s.appendChild(document.createTextNode(s1));
        if(s2){var st=document.createElement('strong'); st.className='hlb'; st.textContent=s2; s.appendChild(st);}
        if(s3) s.appendChild(document.createTextNode(s3));
        hit++;
      }
      pos=end+1;
    });
    if(hit) el.setAttribute('data-hlb','1');
    return hit;
  }
  var MARKS=[['#top','why it should be said'],['#work','educational personal brands'],['#work','programs']];
  var BOLDS=[['#top','how people make decisions'],['#who','Why should people care?'],['#who','Find the tension.'],['#caps','have a job to do'],['#contact','teacher personal brands']];
  function apply(){
    var st={m:0,b:0};
    MARKS.forEach(function(t){var el=pick(t[0],t[1]); if(el) st.m+=markWords(el,t[1]);});
    BOLDS.forEach(function(t){var el=pick(t[0],t[1]); if(el) st.b+=boldRange(el,t[1]);});
    if(st.m||st.b) window.__markerStats=st;
    return st;
  }
  window.__markerApply=apply;
  apply();
  document.addEventListener('DOMContentLoaded',apply);
  window.addEventListener('load',apply);
  [400,900,1600,2600,4000,6000].forEach(function(t){setTimeout(apply,t);});
})();
