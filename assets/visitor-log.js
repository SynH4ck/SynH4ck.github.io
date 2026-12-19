/* Visitor log. Loaded by assets/main.js only after the visitor has accepted
   "Visitor log" in the privacy choices; never loaded otherwise.

   For each page view it sends browser and device details and a device
   fingerprint (ThumbmarkJS, served from this site, with its own remote logging
   turned off) to the site API (Cloudflare Worker, /worker). The Worker adds the
   IP address, the organisation that owns it and the approximate location, which
   the browser cannot fake, and saves the row in the Google Sheet. */
(function(){
  var API = (document.querySelector('meta[name="site-api"]')||{}).content || '';

  var started=false, ready=null, base={};
  var visitId=Math.random().toString(36).slice(2,10)+Date.now().toString(36);

  function count(){
    try{
      var n=parseInt(localStorage.getItem('visitor-log-visits')||'0',10)+1;
      localStorage.setItem('visitor-log-visits',String(n)); return n;
    }catch(e){ return null; }
  }
  function withTimeout(p,ms){
    return Promise.race([p,new Promise(function(ok){ setTimeout(function(){ ok(null); },ms); })]);
  }
  function fingerprint(){
    if(!window.ThumbmarkJS) return Promise.resolve(null);
    var tm=new window.ThumbmarkJS.Thumbmark({logging:false, collect_beacon:false});
    return withTimeout(tm.get().then(function(r){ return r && r.thumbmark; }).catch(function(){ return null; }),5000);
  }

  function send(event,extra){
    if(!API) return;
    var row={
      event:event,
      page:location.pathname+location.hash,
      lang:document.documentElement.lang,
      referrer:document.referrer||'',
      visit_id:visitId,
      extra:extra?JSON.stringify(extra):''
    };
    for(var k in base) row[k]=base[k];
    fetch(API+'/log',{method:'POST',keepalive:true,credentials:'omit',referrerPolicy:'strict-origin',
      headers:{'Content-Type':'application/json'},body:JSON.stringify(row)}).catch(function(){});
  }

  window.VisitorLog={
    start:function(){
      if(started) return ready; started=true;
      var visits=count();
      ready=fingerprint().then(function(fp){
        var nav=navigator;
        base={
          fingerprint:fp||'', visits:visits,
          platform:(nav.userAgentData&&nav.userAgentData.platform)||nav.platform||'',
          languages:(nav.languages||[nav.language]).join(','),
          timezone:(Intl.DateTimeFormat().resolvedOptions().timeZone)||'',
          screen:screen.width+'x'+screen.height, viewport:innerWidth+'x'+innerHeight,
          pixel_ratio:String(devicePixelRatio||1)
        };
        send('page_view');
      });
      return ready;
    },
    event:function(name,extra){
      (ready||this.start()).then(function(){ send(name,extra); });
    }
  };
})();
