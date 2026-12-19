document.documentElement.classList.add('js');

/* ─── Translations ───────────────────────────────────────────────
   English is the text written in the page above. The other languages
   are below: edit a value here to change that language. */
var I18N = {
it:{
  "consent.text":"Questo sito usa Google Analytics per contare le visite, solo se acconsenti. Nessun altro tracciamento, nessuna pubblicità.","consent.yes":"Accetta","consent.no":"Rifiuta","consent.prefs":"Preferenze cookie",
  skip:"Vai al contenuto",
  "nav.exp":"Esperienza","nav.certs":"Certificazioni","nav.skills":"Competenze","nav.contact":"Contatti",
  status:"Disponibile per nuove opportunità",
  lede:"Penetration tester con 6 anni di esperienza in attività offensive su ambienti enterprise e infrastrutture critiche (bancario, energetico, telco, pubblico), con focus attuale sull'AI security. Web application penetration testing secondo metodologia OWASP, assessment infrastrutturali e wireless, OSINT e threat intelligence, attack surface management e vulnerability management end-to-end, dalla discovery al re-test.",
  cv:"Scarica il CV (PDF)","cta.contact":"Contattami",now:"Ora",
  f1:"anni in offensive security",f2:"progetti di penetration testing",f3:"clienti enterprise in 11 settori",f4:"specialisti guidati in un team di delivery",
  "sectors.label":"Settori clienti",
  "exp.title":"Esperienza",
  "exp.intro":"Dalla ricerca AI su UAV in ambito difesa alla guida della delivery di offensive security — oggi con focus su web application testing e AI red teaming.",
  present:"Presente",current:"Attuale",hybrid:"ibrido",remote:"da remoto",
  j1:["Esecuzione di attività di Web Application Penetration Testing (WAPT) per clienti di diversi settori, con identificazione e reporting delle vulnerabilità secondo la metodologia OWASP.","Esecuzione di attività di AI Red Teaming secondo gli standard OWASP e MITRE."],
  j2:["Guida di un team di 10 specialisti di offensive security, con responsabilità end-to-end sulla delivery dell'intero portfolio: penetration test di applicazioni web e mobile, assessment infrastrutturali, secure code review e test di applicazioni thick-client / desktop.","Gestione della delivery su più progetti cliente in parallelo — scoping, allocazione delle risorse, capacity planning e revisione qualitativa di tutti i deliverable prima del rilascio.","Referente principale di delivery per i clienti: definizione dello scope, tempistiche, gestione delle escalation e follow-up della remediation."],
  j3:["Progettazione ed esecuzione di un programma completo di offensive security comprendente penetration testing, coordinamento del bug bounty e vulnerability management.","Attività di Cyber Threat Intelligence (CTI): monitoraggio di threat actor, TTP emergenti e CVE a supporto della roadmap di sicurezza.","Gestione del programma di Attack Surface Management (ASM) — individuazione continua dell'esposizione esterna e prioritizzazione del rischio."],
  j4:["Oltre 30 progetti di penetration testing (applicazioni web, infrastruttura, wireless) per più di 10 clienti enterprise nei settori bancario, sanitario, energetico, telco, retail, farmaceutico, assicurativo e pubblico.","Responsabile delle attività di OSINT e threat intelligence; pianificazione e scoping degli obiettivi del cliente e coordinamento dei test on-site.","Mentoring e coordinamento di un team junior di 2-3 consulenti; redazione di oltre 30 report di sicurezza tecnici ed executive.","Trasferte presso le sedi dei clienti in tutta Italia per attività che richiedevano presenza fisica o accesso alla rete locale."],
  j5:["Ricerca su algoritmi di riconoscimento facciale, object detection e target tracking per UAV in ambito difesa."],
  "certs.title":"Certificazioni","certs.intro":"Ognuna è verificabile presso l'ente che l'ha rilasciata.",verify:"Verifica",
  "skills.title":"Competenze","skills.intro":"Cosa testo, gli strumenti che uso e i settori in cui ho lavorato. Scripting e automazione in Python e Bash.",
  a1:"Web application pentesting",a2:"Infrastruttura / rete",a3:"Reti wireless",a4:"OSINT &amp; threat intelligence",a5:"Attack surface management",a6:"Coordinamento bug bounty",a7:"AI red teaming",
  tools:"Strumenti",edu:"Istruzione",degree:"Ingegneria dell'Informazione",langs:"Lingue","langs.list":"Italiano — madrelingua<br>Inglese — fluente",outside:"Nel tempo libero","outside.list":"Storia, trekking, arti marziali",
  "contact.title":"Contatti","contact.blurb":"Disponibile per ruoli di penetration testing, AI red teaming e security delivery, a Milano o da remoto. Scrivimi direttamente o usa il form.",
  "form.name":"Nome","form.msg":"Messaggio","form.send":"Invia messaggio"
},
fr:{
  "consent.text":"Ce site utilise Google Analytics pour compter les visites, uniquement si vous l'acceptez. Aucun autre suivi, aucune publicité.","consent.yes":"Accepter","consent.no":"Refuser","consent.prefs":"Paramètres des cookies",
  skip:"Aller au contenu",
  "nav.exp":"Expérience","nav.certs":"Certifications","nav.skills":"Compétences","nav.contact":"Contact",
  status:"Ouvert à de nouvelles opportunités",
  lede:"Pentester avec 6 ans d'expérience en sécurité offensive sur des environnements d'entreprise et des infrastructures critiques (banque, énergie, télécoms, secteur public), aujourd'hui centré sur la sécurité de l'IA. Tests d'intrusion d'applications web selon la méthodologie OWASP, audits d'infrastructure et sans fil, OSINT et threat intelligence, gestion de la surface d'attaque et gestion des vulnérabilités de bout en bout, de la découverte au re-test.",
  cv:"Télécharger le CV (PDF, anglais)","cta.contact":"Me contacter",now:"Actuellement",
  f1:"ans en sécurité offensive",f2:"missions de test d'intrusion",f3:"clients grands comptes dans 11 secteurs",f4:"spécialistes encadrés dans une équipe",
  "sectors.label":"Secteurs clients",
  "exp.title":"Expérience",
  "exp.intro":"De la recherche en IA sur des drones de défense à la direction d'une équipe de sécurité offensive — aujourd'hui centré sur les tests d'applications web et l'AI red teaming.",
  present:"Aujourd'hui",current:"Actuel",hybrid:"hybride",remote:"à distance",
  j1:["Réalisation de tests d'intrusion d'applications web (WAPT) pour des clients de différents secteurs, avec identification et reporting des vulnérabilités selon la méthodologie OWASP.","Réalisation d'activités d'AI Red Teaming selon les référentiels OWASP et MITRE."],
  j2:["Direction d'une équipe de 10 spécialistes en sécurité offensive, avec la responsabilité de bout en bout de toute l'offre offensive : tests d'intrusion d'applications web et mobiles, audits d'infrastructure, revue de code sécurisé et tests d'applications lourdes / desktop.","Pilotage de la delivery sur plusieurs missions client en parallèle — cadrage, allocation des ressources, planification de capacité et contrôle qualité de tous les livrables avant diffusion.","Interlocuteur principal des clients pour la delivery : définition du périmètre, planning, gestion des escalades et suivi de la remédiation."],
  j3:["Conception et mise en œuvre d'un programme complet de sécurité offensive couvrant les tests d'intrusion, la coordination du bug bounty et la gestion des vulnérabilités.","Cyber Threat Intelligence (CTI) : veille sur les acteurs de la menace, les TTP émergentes et les CVE pour orienter la feuille de route sécurité.","Gestion du programme d'Attack Surface Management (ASM) — découverte continue de l'exposition externe et priorisation des risques."],
  j4:["Plus de 30 missions de test d'intrusion (applications web, infrastructure, sans fil) pour plus de 10 clients grands comptes dans la banque, la santé, l'énergie, les télécoms, la distribution, la pharmacie, l'assurance et le secteur public.","Responsable des activités d'OSINT et de threat intelligence ; cadrage des objectifs client et coordination des tests sur site.","Encadrement et coordination d'une équipe junior de 2 à 3 consultants ; rédaction de plus de 30 rapports de sécurité techniques et exécutifs.","Déplacements chez les clients dans toute l'Italie pour les missions nécessitant une présence physique ou un accès au réseau local."],
  j5:["Recherche sur les algorithmes de reconnaissance faciale, de détection d'objets et de suivi de cibles pour des drones dans le domaine de la défense."],
  "certs.title":"Certifications","certs.intro":"Chacune est vérifiable auprès de l'organisme émetteur.",verify:"Vérifier",
  "skills.title":"Compétences","skills.intro":"Ce que je teste, les outils que j'utilise et les secteurs dans lesquels j'ai travaillé. Scripting et automatisation en Python et Bash.",
  a1:"Tests d'intrusion d'applications web",a2:"Infrastructure / réseau",a3:"Réseaux sans fil",a4:"OSINT &amp; threat intelligence",a5:"Gestion de la surface d'attaque",a6:"Coordination bug bounty",a7:"AI red teaming",
  tools:"Outils",edu:"Formation",degree:"Licence en ingénierie de l'information",langs:"Langues","langs.list":"Italien — langue maternelle<br>Anglais — courant (C1)",outside:"En dehors du travail","outside.list":"Histoire, randonnée, arts martiaux",
  "contact.title":"Contact","contact.blurb":"Ouvert à des postes en test d'intrusion, AI red teaming et delivery sécurité, à Milan ou à distance. Écrivez-moi directement ou utilisez le formulaire.",
  "form.name":"Nom","form.msg":"Message","form.send":"Envoyer le message"
},
de:{
  "consent.text":"Diese Website nutzt Google Analytics zur Zählung der Besuche, nur mit Ihrer Zustimmung. Kein weiteres Tracking, keine Werbung.","consent.yes":"Akzeptieren","consent.no":"Ablehnen","consent.prefs":"Cookie-Einstellungen",
  skip:"Zum Inhalt springen",
  "nav.exp":"Erfahrung","nav.certs":"Zertifizierungen","nav.skills":"Kompetenzen","nav.contact":"Kontakt",
  status:"Offen für neue Möglichkeiten",
  lede:"Penetrationstester mit 6 Jahren Erfahrung in Offensive Security in Unternehmensumgebungen und kritischen Infrastrukturen (Banken, Energie, Telekommunikation, öffentlicher Sektor), aktuell mit Fokus auf KI-Sicherheit. Web Application Penetration Testing nach OWASP-Methodik, Infrastruktur- und WLAN-Assessments, OSINT und Threat Intelligence, Attack Surface Management sowie End-to-End-Schwachstellenmanagement – von der Erkennung bis zum Retest.",
  cv:"Lebenslauf herunterladen (PDF, Englisch)","cta.contact":"Kontakt aufnehmen",now:"Aktuell",
  f1:"Jahre Offensive Security",f2:"Penetrationstest-Projekte",f3:"Enterprise-Kunden in 11 Branchen",f4:"Spezialisten in einem Delivery-Team geführt",
  "sectors.label":"Kundenbranchen",
  "exp.title":"Erfahrung",
  "exp.intro":"Von KI-Forschung an Verteidigungsdrohnen bis zur Leitung von Offensive-Security-Delivery — heute mit Fokus auf Web-Application-Testing und AI Red Teaming.",
  present:"Heute",current:"Aktuell",hybrid:"hybrid",remote:"remote",
  j1:["Durchführung von Web Application Penetration Tests (WAPT) für Kunden aus verschiedenen Branchen; Identifikation und Reporting von Schwachstellen nach OWASP-Methodik.","Durchführung von AI-Red-Teaming-Aktivitäten nach OWASP- und MITRE-Standards."],
  j2:["Leitung eines Teams von 10 Offensive-Security-Spezialisten mit End-to-End-Verantwortung für das gesamte Portfolio: Penetrationstests von Web- und Mobile-Anwendungen, Infrastruktur-Assessments, Secure Code Reviews und Tests von Thick-Client-/Desktop-Anwendungen.","Steuerung der Delivery über mehrere parallele Kundenprojekte — Scoping, Ressourcenzuteilung, Kapazitätsplanung und Qualitätsprüfung aller Ergebnisse vor der Freigabe.","Zentraler Delivery-Ansprechpartner für Kunden: Scope-Definition, Zeitplanung, Eskalationsmanagement und Nachverfolgung der Behebung."],
  j3:["Konzeption und Umsetzung eines umfassenden Offensive-Security-Programms mit Penetrationstests, Koordination des Bug-Bounty-Programms und Schwachstellenmanagement.","Cyber Threat Intelligence (CTI): Beobachtung von Threat Actors, neuen TTPs und CVEs als Grundlage für die Security-Roadmap.","Verantwortung für das Attack-Surface-Management-Programm (ASM) — kontinuierliche Erkennung externer Angriffsflächen und Risikopriorisierung."],
  j4:["Mehr als 30 Penetrationstest-Projekte (Webanwendungen, Infrastruktur, WLAN) für über 10 Enterprise-Kunden aus Banken, Gesundheitswesen, Energie, Telekommunikation, Handel, Pharma, Versicherungen und öffentlichem Sektor.","Verantwortlich für OSINT und Threat Intelligence; Planung und Scoping der Kundenziele sowie Koordination von Vor-Ort-Tests.","Mentoring und Koordination eines Junior-Teams von 2–3 Beratern; Erstellung von über 30 technischen und Management-Sicherheitsberichten.","Reisen zu Kundenstandorten in ganz Italien für Projekte, die physische Präsenz oder lokalen Netzwerkzugang erforderten."],
  j5:["Forschung zu Gesichtserkennung, Objekterkennung und Zielverfolgung für UAVs im Verteidigungsbereich."],
  "certs.title":"Zertifizierungen","certs.intro":"Jede kann beim Aussteller überprüft werden.",verify:"Prüfen",
  "skills.title":"Kompetenzen","skills.intro":"Was ich teste, welche Tools ich nutze und in welchen Branchen ich gearbeitet habe. Scripting und Automatisierung in Python und Bash.",
  a1:"Web-Application-Pentesting",a2:"Infrastruktur / Netzwerk",a3:"WLAN-Netzwerke",a4:"OSINT &amp; Threat Intelligence",a5:"Attack Surface Management",a6:"Bug-Bounty-Koordination",a7:"AI Red Teaming",
  tools:"Tools",edu:"Ausbildung",degree:"B.Sc. Informationstechnik",langs:"Sprachen","langs.list":"Italienisch — Muttersprache<br>Englisch — fließend (C1)",outside:"Außerhalb der Arbeit","outside.list":"Geschichte, Trekking, Kampfsport",
  "contact.title":"Kontakt","contact.blurb":"Offen für Positionen in Penetration Testing, AI Red Teaming und Security Delivery, in Mailand oder remote. Schreiben Sie mir direkt oder nutzen Sie das Formular.",
  "form.name":"Name","form.msg":"Nachricht","form.send":"Nachricht senden"
}};

var SECTORS = {
  en:["Banking & finance","Insurance","Healthcare & pharma","Energy & utilities","Telco / ISP","Public sector","Retail & e-commerce","Media & entertainment","Logistics & transport","Technology & SaaS","Consulting services"],
  it:["Bancario & finanza","Assicurativo","Sanità & farmaceutico","Energia & utilities","Telco / ISP","Pubblica amministrazione","Retail & e-commerce","Media & intrattenimento","Logistica & trasporti","Tecnologia & SaaS","Servizi di consulenza"],
  fr:["Banque & finance","Assurance","Santé & pharmacie","Énergie & services publics","Télécoms / FAI","Secteur public","Distribution & e-commerce","Médias & divertissement","Logistique & transport","Technologie & SaaS","Conseil"],
  de:["Banken & Finanzen","Versicherungen","Gesundheit & Pharma","Energie & Versorgung","Telko / ISP","Öffentlicher Sektor","Handel & E-Commerce","Medien & Unterhaltung","Logistik & Transport","Technologie & SaaS","Beratung"]
};

var PHRASES = {
  en:["penetration tester","ai red teamer","web application security","vulnerability management","osint & threat intelligence"],
  it:["penetration tester","ai red teamer","sicurezza delle web application","vulnerability management","osint & threat intelligence"],
  fr:["testeur d'intrusion","ai red teamer","sécurité des applications web","gestion des vulnérabilités","osint & threat intelligence"],
  de:["penetrationstester","ai red teamer","web-application-security","schwachstellenmanagement","osint & threat intelligence"]
};

var NAMES = {en:'English', it:'Italiano', fr:'Français', de:'Deutsch'};
var CV = {en:"CV_Andrea_Guida_EN.pdf", it:"CV_Andrea_Guida_IT.pdf", fr:"CV_Andrea_Guida_EN.pdf", de:"CV_Andrea_Guida_EN.pdf"};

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
    curLang=l; d.lang=l; store('lang',l);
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
  var opts=[].slice.call(langMenu.querySelectorAll('button'));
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
    b.addEventListener('click',function(){ setLang(b.dataset.setLang); closeMenu(true); });
    b.addEventListener('keydown',function(e){
      if(e.key==='ArrowDown'){ e.preventDefault(); opts[(i+1)%opts.length].focus(); }
      else if(e.key==='ArrowUp'){ e.preventDefault(); opts[(i-1+opts.length)%opts.length].focus(); }
      else if(e.key==='Escape'){ closeMenu(true); }
      else if(e.key==='Tab'){ closeMenu(false); }
    });
  });
  document.addEventListener('click',function(e){ if(!langMenu.hidden && !document.getElementById('lang').contains(e.target)) closeMenu(false); });
  document.addEventListener('keydown',function(e){ if(e.key==='Escape' && !langMenu.hidden) closeMenu(true); });
  var saved=read('lang');
  if(!CV[saved]){ var nav=(navigator.language||'en').slice(0,2).toLowerCase(); saved=CV[nav]?nav:'en'; }
  setLang(saved);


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
