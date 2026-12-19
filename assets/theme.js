/* Runs first, in <head>. */

/* Clickjacking: GitHub Pages cannot send frame-ancestors, so refuse to show the
   site inside another site's frame. */
(function(){
  if(window.top===window.self) return;
  document.documentElement.style.display='none';
  try{ window.top.location.replace(window.self.location.href); }catch(e){}
})();

/* Home page (/): open the visitor's language. Saved choice first, then the browser language.
   /en/, /it/, /fr/ and /de/ always stay in their own language, so those are the links to share. */
(function(){
  if(location.pathname!=='/') return;
  var l=null; try{ l=localStorage.getItem('lang'); }catch(e){}
  if(!l) l=(navigator.language||'en').slice(0,2).toLowerCase();
  if(l==='it'||l==='fr'||l==='de') location.replace('/'+l+'/'+location.search+location.hash);
})();
