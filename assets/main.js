document.documentElement.classList.add('js');

(function(){
  function store(k,v){ try{ localStorage.setItem(k,v); }catch(e){} }
  function read(k){ try{ return localStorage.getItem(k); }catch(e){ return null; } }
  function forget(k){ try{ localStorage.removeItem(k); }catch(e){} }

  // Language links: remember the choice (the home page uses it, see assets/theme.js)
  document.querySelectorAll('[data-set-lang]').forEach(function(a){
    a.addEventListener('click',function(e){
      e.preventDefault(); store('lang',a.dataset.setLang);
      location.href=a.getAttribute('href')+location.hash;
    });
  });

  /* ─── Privacy choices ─────────────────────────────────────────
     Two optional tools, each with its own consent:
     analytics  Google Analytics (visit statistics)
     log        visitor log (assets/visitor-log.js)
     Nothing loads before the visitor chooses. */
  var CONSENT_KEY='privacy-consent', CONSENT_VERSION=1;
  var box=document.getElementById('consent');
  var cA=document.getElementById('cAnalytics'), cL=document.getElementById('cLog');

  function readConsent(){
    try{ var c=JSON.parse(read(CONSENT_KEY)); if(c && c.v===CONSENT_VERSION) return c; }catch(e){}
    return null;
  }

  // Google Analytics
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

  // Visitor log: its two scripts are fetched only after consent
  var logLoading=null;
  function loadScript(src){
    return new Promise(function(ok,ko){
      var s=document.createElement('script'); s.src=src; s.onload=ok; s.onerror=ko; document.head.appendChild(s);
    });
  }
  function startLog(){
    if(!logLoading){
      logLoading=loadScript('/assets/thumbmark.umd.js')
        .then(function(){ return loadScript('/assets/visitor-log.js'); })
        .then(function(){ window.VisitorLog.start(); })
        .catch(function(){});
    }
    return logLoading;
  }
  function logEvent(name,extra){
    var c=readConsent();
    if(c && c.log) startLog().then(function(){ if(window.VisitorLog) window.VisitorLog.event(name,extra); });
  }
  function clearLog(){
    try{ Object.keys(localStorage).forEach(function(k){ if(/^(thumbmark|visitor-log)/i.test(k)) localStorage.removeItem(k); }); }catch(e){}
  }

  function apply(c,changed){
    if(c.analytics) loadGA(); else clearGA();
    if(c.log) startLog(); else clearLog();
    // a tool that was running and has just been turned off stops only with a reload
    if(changed && ((gaLoaded && !c.analytics) || (logLoading && !c.log))) location.reload();
  }
  function decide(analytics,log){
    var c={v:CONSENT_VERSION, analytics:!!analytics, log:!!log, date:new Date().toISOString()};
    store(CONSENT_KEY,JSON.stringify(c)); box.hidden=true;
    apply(c,true);
  }
  function openBox(focus){
    var c=readConsent()||{};
    cA.checked=!!c.analytics; cL.checked=!!c.log;
    box.hidden=false; if(focus) cA.focus();
  }

  document.getElementById('consentAll').addEventListener('click',function(){ decide(true,true); });
  document.getElementById('consentNone').addEventListener('click',function(){ decide(false,false); });
  document.getElementById('consentSave').addEventListener('click',function(){ decide(cA.checked,cL.checked); });
  document.getElementById('consentOpen').addEventListener('click',function(){ openBox(true); });
  document.addEventListener('keydown',function(e){ if(e.key==='Escape' && !box.hidden && readConsent()) box.hidden=true; });

  forget('consent'); // choice saved by the previous version of the site
  var saved=readConsent();
  if(saved) apply(saved,false); else openBox(false);

  // Events recorded in the visitor log (only with consent)
  document.querySelectorAll('a[href$=".pdf"]').forEach(function(a){
    a.addEventListener('click',function(){ logEvent('cv_download',{file:a.getAttribute('href')}); });
  });
  /* ─── Contact form ──────────────────────────────────────────
     Sent to the site API (Cloudflare Worker), which keeps the sender's IP,
     allows one message per IP every 24 hours and checks Turnstile. */
  var form=document.getElementById('contactForm');
  if(form){
    var API=(document.querySelector('meta[name="site-api"]')||{}).content||'';
    var tsBox=document.getElementById('turnstile'), status=document.getElementById('formStatus');
    var tsLoading=null, tsWidget=null, tsToken='';
    function msg(k){ var el=document.querySelector('#formMsgs [data-msg="'+k+'"]'); return el?el.textContent:k; }
    function say(k,kind){ status.textContent=msg(k); status.className='status'+(kind?' is-'+kind:''); }
    function loadTurnstile(){
      if(tsLoading) return tsLoading;
      tsLoading=loadScript('https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit').then(function(){
        tsWidget=window.turnstile.render(tsBox,{
          sitekey:tsBox.dataset.sitekey, action:'contact', appearance:'interaction-only',
          language:document.documentElement.lang,
          callback:function(t){ tsToken=t; },
          'expired-callback':function(){ tsToken=''; },
          'error-callback':function(){ tsToken=''; }
        });
      });
      return tsLoading;
    }
    function waitToken(ms){
      return new Promise(function(ok){
        var t0=Date.now();
        (function check(){ if(tsToken||Date.now()-t0>ms) ok(tsToken); else setTimeout(check,150); })();
      });
    }
    form.addEventListener('focusin',function(){ loadTurnstile().catch(function(){}); });

    form.addEventListener('submit',function(e){
      e.preventDefault();
      if(form.getAttribute('aria-busy')==='true') return;
      var f=form.elements;
      var data={ name:f.name.value.trim(), email:f.email.value.trim(), message:f.message.value.trim(),
                 _gotcha:f._gotcha.value, lang:document.documentElement.lang };
      if(data.name.length<2 || !f.email.checkValidity() || !data.email || data.message.length<10){ say('invalid','error'); return; }
      form.setAttribute('aria-busy','true'); say('sending');
      loadTurnstile().then(function(){ return waitToken(15000); }).then(function(token){
        if(!token) throw {code:'challenge'};
        data.token=token;
        return fetch(API+'/contact',{ method:'POST', credentials:'omit', referrerPolicy:'strict-origin',
          headers:{'Content-Type':'application/json'}, body:JSON.stringify(data) });
      }).then(function(r){
        return r.json().catch(function(){ return {}; }).then(function(j){
          if(r.ok && j.ok){ say('ok','ok'); form.reset(); logEvent('contact_form'); return; }
          throw {code:j.error||'error'};
        });
      }).catch(function(err){
        var c=(err&&err.code)||'error';
        say(['rate_limited','busy','invalid','challenge'].indexOf(c)>=0?c:'error','error');
      }).then(function(){
        form.removeAttribute('aria-busy'); tsToken='';
        if(window.turnstile && tsWidget!==null) window.turnstile.reset(tsWidget);
      });
    });
  }
})();
