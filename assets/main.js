document.documentElement.classList.add('js');

(function(){
  var d=document.documentElement;
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  function store(k,v){ try{ localStorage.setItem(k,v); }catch(e){} }
  function read(k){ try{ return localStorage.getItem(k); }catch(e){ return null; } }

  // keep the English text written in the page so we can switch back to it
  var nodes=document.querySelectorAll('[data-i18n]');
  var EN={};
  nodes.forEach(function(n){ var k=n.dataset.i18n; if(!(k in EN)) EN[k]=n.innerHTML; });

  function render(k,v){
    if(Array.isArray(v)) return v.map(function(t){ return '<li>'+t+'</li>'; }).join('');
    return v;
  }

  // Terminal typing
  var typed=document.getElementById('typed'), tTimer=null, pIndex=0, curLang='en';
  function typeLoop(){
    clearTimeout(tTimer);
    var list=PHRASES[curLang], text=list[pIndex%list.length], i=0;
    if(reduce){ typed.textContent=text; return; }
    (function type(){
      typed.textContent=text.slice(0,i++);
      if(i<=text.length){ tTimer=setTimeout(type,55); }
      else { tTimer=setTimeout(erase,2200); }
    })();
    function erase(){
      var s=typed.textContent;
      if(s.length){ typed.textContent=s.slice(0,-1); tTimer=setTimeout(erase,25); }
      else { pIndex++; tTimer=setTimeout(typeLoop,350); }
    }
  }

  // Sectors marquee (content doubled so the loop is seamless)
  var mq=document.getElementById('marquee');
  function buildMarquee(l){
    var items=SECTORS[l].map(function(s){ return '<span>'+s.replace(/&/g,'&amp;')+'</span>'; }).join('');
    mq.innerHTML=items+items;
  }

  function setLang(l){
    if(!CV[l]) l='en';
    curLang=l; d.lang=l;
    var dict=I18N[l]||{};
    nodes.forEach(function(n){
      var k=n.dataset.i18n;
      var v=(l==='en')?EN[k]:(k in dict?render(k,dict[k]):EN[k]);
      n.innerHTML=v;
    });
    document.getElementById('cvBtn').setAttribute('href',CV[l]);
    document.querySelectorAll('[data-set-lang]').forEach(function(b){ b.setAttribute('aria-checked',String(b.dataset.setLang===l)); });
    document.querySelector('#langFlag use').setAttribute('href','#flag-'+l);
    document.getElementById('langCode').textContent=l.toUpperCase();
    document.getElementById('langBtn').setAttribute('aria-label','Language: '+NAMES[l]);
    buildMarquee(l);
    pIndex=0; typeLoop();
  }
  // Language menu
  var langBtn=document.getElementById('langBtn'), langMenu=document.getElementById('langMenu');
  var opts=[].slice.call(langMenu.querySelectorAll('[data-set-lang]'));
  function openMenu(focusCurrent){
    langMenu.hidden=false; langBtn.setAttribute('aria-expanded','true');
    if(focusCurrent){ (langMenu.querySelector('[aria-checked="true"]')||opts[0]).focus(); }
  }
  function closeMenu(refocus){
    langMenu.hidden=true; langBtn.setAttribute('aria-expanded','false');
    if(refocus) langBtn.focus();
  }
  langBtn.addEventListener('click',function(){ langMenu.hidden?openMenu(false):closeMenu(false); });
  langBtn.addEventListener('keydown',function(e){ if(e.key==='ArrowDown'){ e.preventDefault(); openMenu(true); } });
  opts.forEach(function(b,i){
    b.addEventListener('click',function(e){
      // each language has its own address: remember the choice and go there, keeping the section
      e.preventDefault(); store('lang',b.dataset.setLang);
      location.href=b.getAttribute('href')+location.hash;
    });
    b.addEventListener('keydown',function(e){
      if(e.key==='ArrowDown'){ e.preventDefault(); opts[(i+1)%opts.length].focus(); }
      else if(e.key==='ArrowUp'){ e.preventDefault(); opts[(i-1+opts.length)%opts.length].focus(); }
      else if(e.key==='Escape'){ closeMenu(true); }
      else if(e.key==='Tab'){ closeMenu(false); }
    });
  });
  document.addEventListener('click',function(e){ if(!langMenu.hidden && !document.getElementById('lang').contains(e.target)) closeMenu(false); });
  document.addEventListener('keydown',function(e){ if(e.key==='Escape' && !langMenu.hidden) closeMenu(true); });
  // The page language comes from the address (/it/, /fr/...); see assets/theme.js for the home page
  setLang(CV[d.lang]?d.lang:'en');


  // Analytics: Google Analytics loads only after the visitor accepts (GDPR / ePrivacy).
  var GA_ID='G-GVCDVJTYJL', gaLoaded=false;
  function loadGA(){
    if(gaLoaded) return; gaLoaded=true;
    window.dataLayer=window.dataLayer||[];
    window.gtag=function(){ dataLayer.push(arguments); };
    gtag('js',new Date()); gtag('config',GA_ID);
    var sc=document.createElement('script'); sc.async=true;
    sc.src='https://www.googletagmanager.com/gtag/js?id='+GA_ID;
    document.head.appendChild(sc);
  }
  function clearGA(){
    document.cookie.split(';').forEach(function(c){
      var n=c.split('=')[0].trim();
      if(/^_ga/.test(n)){
        var host=location.hostname;
        document.cookie=n+'=; Max-Age=0; path=/';
        document.cookie=n+'=; Max-Age=0; path=/; domain='+host;
        document.cookie=n+'=; Max-Age=0; path=/; domain=.'+host;
      }
    });
  }
  var consentBox=document.getElementById('consent');
  function decide(v){
    store('consent',v); consentBox.hidden=true;
    if(v==='yes') loadGA(); else { clearGA(); if(gaLoaded) location.reload(); }
  }
  document.getElementById('consentYes').addEventListener('click',function(){ decide('yes'); });
  document.getElementById('consentNo').addEventListener('click',function(){ decide('no'); });
  document.getElementById('consentOpen').addEventListener('click',function(){ consentBox.hidden=false; document.getElementById('consentYes').focus(); });
  var consent=read('consent');
  if(consent==='yes') loadGA(); else if(consent!=='no') consentBox.hidden=false;

  // Theme
  document.getElementById('themeBtn').addEventListener('click',function(){
    var next=d.getAttribute('data-theme')==='light'?'dark':'light';
    d.setAttribute('data-theme',next); store('theme',next);
  });

  // Header background after scrolling
  var top=document.getElementById('top');
  function onScroll(){ top.classList.toggle('scrolled',scrollY>20); }
  addEventListener('scroll',onScroll,{passive:true}); onScroll();

  // Mobile menu
  var navEl=document.getElementById('nav'), mb=document.getElementById('menuBtn');
  mb.addEventListener('click',function(){ var o=navEl.classList.toggle('open'); mb.setAttribute('aria-expanded',String(o)); });
  navEl.querySelectorAll('a').forEach(function(a){ a.addEventListener('click',function(){ navEl.classList.remove('open'); mb.setAttribute('aria-expanded','false'); }); });

  // Scan line travels the full height of the photo frame
  var tg=document.getElementById('target');
  function setH(){ tg.style.setProperty('--h',tg.offsetHeight+'px'); }
  setH(); addEventListener('resize',setH);

  // Count-up numbers and reveal on scroll
  function countUp(el){
    var end=+el.dataset.count, suf=el.dataset.suffix||'', t0=null;
    if(reduce){ el.textContent=end+suf; return; }
    function step(t){ if(!t0) t0=t; var p=Math.min((t-t0)/1100,1), e=1-Math.pow(1-p,3);
      el.textContent=Math.round(end*e)+suf; if(p<1) requestAnimationFrame(step); }
    requestAnimationFrame(step);
  }
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){
      es.forEach(function(e){ if(!e.isIntersecting) return;
        if(e.target.dataset.count) countUp(e.target); else e.target.classList.add('in');
        io.unobserve(e.target); });
    },{threshold:.15});
    document.querySelectorAll('.reveal,[data-count]').forEach(function(el){ io.observe(el); });
  } else {
    document.querySelectorAll('.reveal').forEach(function(el){ el.classList.add('in'); });
  }
})();
