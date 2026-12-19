/* theme before paint: dark by default, light if the visitor chose it */
(function(){ try{ if(localStorage.getItem('theme')==='light') document.documentElement.setAttribute('data-theme','light'); }catch(e){} })();

/* Home page (/): open the visitor's language. Saved choice first, then the browser language.
   /en/, /it/, /fr/ and /de/ always stay in their own language, so those are the links to share. */
(function(){
  if(location.pathname!=='/') return;
  var l=null; try{ l=localStorage.getItem('lang'); }catch(e){}
  if(!l) l=(navigator.language||'en').slice(0,2).toLowerCase();
  if(l==='it'||l==='fr'||l==='de') location.replace('/'+l+'/'+location.search+location.hash);
})();
