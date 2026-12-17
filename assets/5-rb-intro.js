(function(){
  var d=document;
  var reduced = (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) || /[?&]static=1\b/.test(location.search);
  var PHOTO='/assets/mustafa-portrait-orange.jpg';
  var WORD='صنايعي المحتوى';

  var css = ''
  + '#rbIntro{position:relative;height:165vh;background:#f4efec}'
  + '#rbIntro .rbi-zone{height:100%}'
  + '#rbIntro .rbi-stage{position:sticky;top:0;height:100svh;height:100dvh;z-index:30;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:0 22px;text-align:center;background:#f4efec;overflow:hidden}'
  + '#rbIntro .rbi-word{font-family:ArefRuqaaSite,"Aref Ruqaa",Georgia,serif;font-weight:700;font-size:clamp(2.6rem,11.5vw,8.4rem);line-height:1.3;margin:0;color:#14110f;white-space:nowrap;will-change:transform;transform-origin:center top}'
  + '#rbIntro .rbi-below{display:flex;flex-direction:column;align-items:center;gap:4px;transition:opacity .2s linear}'
  + '#rbIntro .rbi-name{margin:0;font-size:clamp(11px,1.2vw,13px);letter-spacing:.28em;text-transform:uppercase;color:rgba(20,17,15,.62)}'
  + '#rbIntro .rbi-roles{margin:0;font-size:clamp(11px,1.15vw,13.5px);letter-spacing:.14em;text-transform:uppercase;color:rgba(20,17,15,.62)}'
  + '#rbIntro .rbi-market{margin:6px 0 0;font-size:clamp(11.5px,1.05vw,14px);letter-spacing:.06em;color:rgba(20,17,15,.55)}'
  + '#rbIntro .rbi-photo{position:fixed;left:0;top:0;width:var(--rpz,240px);height:var(--rpz,240px);border-radius:50%;object-fit:cover;object-position:50% 35%;transform-origin:0 0;transform:translate3d(-999px,-999px,0);opacity:0;z-index:41;pointer-events:none;box-shadow:0 18px 50px rgba(20,17,15,.22);will-change:transform,opacity}'
  + 'html.rbi-on .topbar{position:fixed!important;top:0;left:0!important;right:0!important;width:auto!important;box-sizing:border-box!important;margin:0!important;transform:none!important}'
  + 'html.rbi-on .topbar .brand{margin-left:auto!important}'
  + 'html.rbi-docked .topbar .brand{opacity:1}'
  + 'html.rbi-on .rbi-brandhide{opacity:0!important}'
  + 'html.rbi-on section.name-page{display:none!important}'
  + 'html.rbi-on .hero-wrap{margin-top:calc(-1 * var(--rbi-pull,0px))}'
  + 'html.rbi-meas .hero-sticky{position:static!important}'
  + 'html.rbi-on .hero-wrap .open-photo{opacity:1!important;transform:none!important;transition:none!important}'
  + '@media(max-width:700px){html.rbi-rm section.name-page{padding-top:74px!important}}'
  + 'html.rbi-rm section.name-page{min-height:0!important;padding:10px 6vw 0!important}'
  + 'html.rbi-rm section.name-page .open-lockup,html.rbi-rm section.name-page .open-titles{display:none!important}'
  + '@media(max-width:700px){#rbIntro .rbi-photo{--rpz:190px}}'
  + 'html.rbi-rm .topbar .brand{margin-left:auto!important;opacity:1!important}'
  + 'html.rbi-rm .topbar{gap:14px}'
  + '.rbi-rm-photo{width:44px;height:44px;border-radius:50%;object-fit:cover;object-position:50% 35%;flex:0 0 auto;display:block;box-shadow:0 6px 18px rgba(20,17,15,.18)}'
  + '@media(max-width:700px){.rbi-rm-photo{width:40px;height:40px}}'
  + '@media(prefers-reduced-motion:reduce){#rbIntro{display:none}html.rbi-on .topbar .brand{opacity:1}}';

  function addStyle(){ var s=d.createElement('style'); s.id='rbIntroCss'; s.textContent=css; d.head.appendChild(s); }

  function build(){
    if(d.getElementById('rbIntro')) return;
    var sec=d.createElement('section'); sec.id='rbIntro'; sec.setAttribute('aria-label','Intro');
    var zone=d.createElement('div'); zone.className='rbi-zone';
    var stage=d.createElement('div'); stage.className='rbi-stage';
    var w=d.createElement('h1'); w.className='rbi-word'; w.id='rbiWord'; w.textContent=WORD;
    var below=d.createElement('div'); below.className='rbi-below'; below.id='rbiBelow';
    var n1=d.createElement('p'); n1.className='rbi-name'; n1.textContent='MUSTAFA MAHMOUD';
    var n2=d.createElement('p'); n2.className='rbi-roles'; n2.textContent='Content Strategist · Content Marketer · Content Lead';
    var n3=d.createElement('p'); n3.className='rbi-market'; n3.textContent='5+ years across the Egyptian, Gulf and global markets';
    below.appendChild(n1); below.appendChild(n2); below.appendChild(n3);
    stage.appendChild(w); stage.appendChild(below); zone.appendChild(stage); sec.appendChild(zone);
    var img=d.createElement('img'); img.className='rbi-photo'; img.id='rbiPhoto'; img.src=PHOTO; img.alt=''; img.loading='eager';
    sec.appendChild(img);
    d.body.insertBefore(sec, d.body.firstChild);
  }

  var stage,word,below,photo,pslot,brandEl=null,geo=null;
  function pullHero(){
    var hw=d.querySelector('.hero-wrap'); if(!hw) return;
    d.documentElement.classList.add('rbi-meas');
    var base=hw.getBoundingClientRect().top+window.pageYOffset;
    var els=hw.querySelectorAll('*'), best=null;
    for(var i=0;i<els.length;i++){
      var el=els[i], tag=el.tagName;
      var media=(tag==='IMG'||tag==='PICTURE'||tag==='VIDEO'||tag==='SVG');
      if(!media){
        var own='';
        for(var k=0;k<el.childNodes.length;k++){var n=el.childNodes[k];if(n.nodeType===3)own+=n.textContent;}
        if(own.replace(/\s+/g,'').length<2) continue;
      }
      var r=el.getBoundingClientRect();
      if(r.width<4||r.height<4) continue;
      var cs=window.getComputedStyle(el);
      if(cs.visibility==='hidden'||cs.position==='fixed') continue;
      var rel=r.top+window.pageYOffset-base;
      if(best===null||rel<best) best=rel;
    }
    d.documentElement.classList.remove('rbi-meas');
    if(best===null||best<0) return;
    var exK=Math.round(window.innerHeight*0.85);
    d.documentElement.style.setProperty('--rbi-pull',(Math.round(best)+exK)+'px');
  }

  function measure(){
    var brand=d.querySelector('.topbar .brand-ar')||d.querySelector('.topbar .brand');
    if(!stage||!word||!brand) return;
    brandEl=d.querySelector('.topbar .brand')||brand;
    var pw=word.style.transform; word.style.transform='none';
    var wr=word.getBoundingClientRect(); var br=brand.getBoundingClientRect();
    var st=stage.getBoundingClientRect();
    var pz=photo?photo.getBoundingClientRect().width:240;
    var tb=d.querySelector('.topbar'); var tbr=tb?tb.getBoundingClientRect():null;
    var padL=tb?parseFloat(getComputedStyle(tb).paddingLeft)||86:86;
    geo={
      wsx: (function(){var bf=parseFloat(getComputedStyle(brand).fontSize)||18;var wf=parseFloat(getComputedStyle(word).fontSize)||100;return bf/wf;})(),
      wcx:wr.left+wr.width/2,
      wtop:wr.top,
      wh:wr.height,
      brcx:br.left+br.width/2,
      brcy:br.top+br.height/2,
      pz:pz,
      startX:st.left+st.width/2-pz/2,
      startY:st.top+st.height*0.44-pz/2,
      endX:padL,
      endY:tbr?(tbr.top+(tbr.height-44)/2):10,
      endW:44
    };
    pullHero();
    word.style.transform=pw||'none';
  }

  function clamp(v,a,b){return v<a?a:(v>b?b:v);}
  function paint(p){
    if(!geo||!word) return;
    var exit=clamp((p-0.70)/0.30,0,1); exit=exit*exit*(3-2*exit);
    var exK=Math.round(window.innerHeight*0.85);
    if(stage) stage.style.transform=exit>0.001?('translate3d(0,'+(-exit*exK).toFixed(1)+'px,0)'):'none';
    var eA=clamp(p/.40,0,1); eA=eA*eA*(3-2*eA);
    var sA=1+(geo.wsx-1)*eA;
    var tx=(geo.brcx-geo.wcx)*eA;
    var ty=eA*((geo.brcy-geo.wtop)-geo.wh*sA/2);
    word.style.transform='translate3d('+tx.toFixed(2)+'px,'+ty.toFixed(2)+'px,0) scale('+sA.toFixed(4)+')';
    if(below) below.style.opacity=String(1-clamp(eA*1.7,0,1));
    var xf=clamp((eA-0.82)/0.18,0,1); xf=xf*xf*(3-2*xf);
    var docked = eA>.995;
    word.style.opacity=String(1-xf);
    if(brandEl) brandEl.style.opacity=String(xf);
    d.documentElement.classList.toggle('rbi-docked', docked);
    var f=clamp((p-.30)/.10,0,1);
    var eB=clamp((p-.46)/.54,0,1); eB=eB*eB*(3-2*eB);
    var st=stage.getBoundingClientRect();
    var pz=geo.pz;
    var px=st.left+st.width/2-pz/2;
    var py=st.top+st.height*0.44-pz/2;
    var ts=geo.endW/pz;
    var sB=1+(ts-1)*eB;
    var x=px+(geo.endX-px)*eB;
    var y=py+(geo.endY-py)*eB;
    var vis=(st.bottom>40&&st.top<window.innerHeight)?1:0;
    if(photo){
      photo.style.transform='translate3d('+x.toFixed(2)+'px,'+y.toFixed(2)+'px,0) scale('+((.9+.1*f)*sB).toFixed(4)+')';
      photo.style.opacity=(f*vis).toFixed(3);
    }
  }

  function frame(){
    if(!geo) return;
    var sec=d.getElementById('rbIntro');
    var top=sec.getBoundingClientRect().top+window.pageYOffset;
    var span=Math.max(1, sec.offsetHeight-window.innerHeight);
    paint(clamp((window.pageYOffset-top)/span,0,1));
  }

  function init(){
    if(reduced){ staticState(); return; }
    if(!d.querySelector('.topbar .brand')) { return; }
    addStyle(); build();
    stage=d.querySelector('#rbIntro .rbi-stage');
    word=d.getElementById('rbiWord');
    below=d.getElementById('rbiBelow');
    photo=d.getElementById('rbiPhoto');
    d.documentElement.classList.add('rbi-on');
    measure(); frame();
    window.addEventListener('scroll', function(){ requestAnimationFrame(frame); }, {passive:true});
    window.addEventListener('resize', function(){ measure(); frame(); });
    if(d.fonts&&d.fonts.ready) d.fonts.ready.then(function(){ measure(); frame(); });
    setTimeout(function(){ measure(); frame(); }, 400);
  }

  function staticState(){
    addStyle();
    d.documentElement.classList.add('rbi-rm');
    var tb=d.querySelector('.topbar');
    if(tb && !d.querySelector('.rbi-rm-photo')){
      var im=d.createElement('img'); im.className='rbi-rm-photo'; im.src=PHOTO; im.alt=''; im.loading='eager';
      tb.insertBefore(im, tb.firstChild);
    }
  }

  var tries=0;
  (function wait(){
    if(d.querySelector('.topbar .brand')) return init();
    if(tries++<60) setTimeout(wait,100);
  })();
})();
