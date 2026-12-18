(()=> {
 const button=document.getElementById('gateButton'),hero=document.querySelector('.hero');
 const label=document.getElementById('gateLabel'),status=document.getElementById('gateStatus');
 const directory=document.getElementById('nicheDirectory'),back=document.getElementById('backToNiche');
 const landing=document.getElementById('categoryLanding'),detail=document.getElementById('categoryDetail');
 const backCategories=document.getElementById('backToCategories');
 const title=document.getElementById('detailTitle');
 const quickSwitch=document.getElementById('quickAccessSwitch');
 const reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 const collections={apps:'Apps',devices:'Devices',anime:'Anime',movies:'Movies & Shows',books:'Manga & Books',music:'Music & Artists'};
 let switching=false;
 const syncQuickAccess=()=>{
  let enabled=false;
  try{enabled=localStorage.getItem('lumio-niche-remember')==='true'}catch(e){}
  if(quickSwitch){
   quickSwitch.classList.toggle('is-on',enabled);
   quickSwitch.setAttribute('aria-pressed',String(enabled));
   quickSwitch.setAttribute('aria-label',enabled?'Remember this device: on':'Remember this device: off');
   const state=quickSwitch.querySelector('.quick-access-state');
   if(state)state.textContent=enabled?'ON':'OFF';
  }
 };
 quickSwitch?.addEventListener('click',()=>{
  let enabled=false;
  try{enabled=localStorage.getItem('lumio-niche-remember')==='true';localStorage.setItem('lumio-niche-remember',enabled?'false':'true')}catch(e){}
  syncQuickAccess();
 });
 syncQuickAccess();
 const detailHeading=detail?.querySelector('.detail-heading');
 const detailRule=detail?.querySelector('.dir-rule');
 const setAppDetailMode=active=>{
  detail?.classList.toggle('app-detail-active',active);
  if(detailHeading)detailHeading.hidden=active;
  if(title)title.hidden=active;
  if(detailRule)detailRule.hidden=active;
 };
 const welcome=document.getElementById('nicheWelcome');
 const findYourNiche=document.getElementById('findYourNicheButton');
 const showCategories=()=>{
  if(welcome)welcome.hidden=true;
  if(landing){landing.hidden=false;landing.classList.remove('category-enter');}
  if(detail)detail.hidden=true;
  setAppDetailMode(false);
  const shelf=document.getElementById('appShelf'),synPage=document.getElementById('synthetiqPage'),shionamiPage=document.getElementById('shionamiPage');
  if(shelf){shelf.hidden=false;shelf.setAttribute('aria-hidden','false');shelf.inert=false;}
  [synPage,shionamiPage].forEach(page=>{if(page){page.hidden=true;page.setAttribute('aria-hidden','true');page.inert=true;page.classList.remove('page-enter','page-leave');}});
 };
 const showWelcome=()=>{
  showCategories();
  if(landing)landing.hidden=true;
  if(welcome){welcome.hidden=false;welcome.classList.remove('welcome-leave','welcome-enter');}
 };
 let welcomeSwitching=false;
 findYourNiche?.addEventListener('click',()=>{
  if(welcomeSwitching||!welcome||!landing)return;
  welcomeSwitching=true;
  findYourNiche.disabled=true;
  const reveal=()=>{
   welcome.hidden=true;
   welcome.classList.remove('welcome-leave','welcome-enter');
   landing.hidden=false;
   landing.classList.remove('category-enter');
   if(!reduce){void landing.offsetWidth;landing.classList.add('category-enter');window.setTimeout(()=>landing.classList.remove('category-enter'),560);}
   window.scrollTo({top:0,behavior:'auto'});
   findYourNiche.disabled=false;
   welcomeSwitching=false;
  };
  if(reduce){reveal();return;}
  welcome.classList.add('welcome-leave');
  window.setTimeout(reveal,240);
 });
 const openCategory=key=>{
  const item=collections[key];if(!item)return;
  document.querySelectorAll('.category-panel').forEach(p=>p.hidden=p.dataset.panel!==key);
  title.textContent=item;setAppDetailMode(false);
  landing.hidden=true;detail.hidden=false;
  detail.classList.remove('page-leave');detail.classList.add('page-enter');
  window.scrollTo({top:0,behavior:reduce?'auto':'smooth'});
  if(!reduce)setTimeout(()=>detail.classList.remove('page-enter'),520);
 };
 document.querySelectorAll('[data-category]').forEach(card=>card.addEventListener('click',()=>openCategory(card.dataset.category)));
 const appShelf=document.getElementById('appShelf'),synPage=document.getElementById('synthetiqPage'),shionamiPage=document.getElementById('shionamiPage');
 const appPages=[synPage,shionamiPage].filter(Boolean);
 const appTriggers=new Map([[synPage,document.getElementById('openSynthetiq')],[shionamiPage,document.getElementById('openShionami')]]);
 let appTransitionTimer=0,appFocusTimer=0,appTransitionId=0;
 const resetAppPageMotion=()=>[appShelf,...appPages].forEach(el=>el?.classList.remove('page-enter','page-leave'));
 const clearAppTimers=()=>{window.clearTimeout(appTransitionTimer);window.clearTimeout(appFocusTimer);};
 const waitForAppAnimation=(element,duration,token,callback)=>{
  let finished=false;
  const finish=()=>{
   if(finished||token!==appTransitionId)return;
   finished=true;
   window.clearTimeout(appTransitionTimer);
   element?.removeEventListener('animationend',onAnimationEnd);
   callback();
  };
  const onAnimationEnd=event=>{if(event.target===element)finish();};
  element?.addEventListener('animationend',onAnimationEnd);
  appTransitionTimer=window.setTimeout(finish,duration+140);
 };
 const focusAfterAppTransition=(target,delay,token)=>{
  window.clearTimeout(appFocusTimer);
  appFocusTimer=window.setTimeout(()=>{
   if(token===appTransitionId&&target&&!target.hidden)target.focus({preventScroll:true});
  },delay);
 };
 const enterAppPage=page=>{
  if(!appShelf||!page||!page.hidden)return;
  const token=++appTransitionId;
  clearAppTimers();
  resetAppPageMotion();
  const reveal=()=>{
   if(token!==appTransitionId)return;
   setAppDetailMode(true);
   appShelf.hidden=true;
   appShelf.setAttribute('aria-hidden','true');
   appShelf.inert=true;
   page.hidden=false;
   page.setAttribute('aria-hidden','false');
   page.inert=false;
   page.classList.remove('page-leave');
   page.classList.add('page-enter');
   window.scrollTo({top:0,behavior:'auto'});
   focusAfterAppTransition(page.querySelector('.detail-back'),reduce?0:820,token);
  };
  if(reduce){reveal();return;}
  appShelf.hidden=false;
  appShelf.inert=false;
  appShelf.classList.add('page-leave');
  waitForAppAnimation(appShelf,320,token,reveal);
 };
 const exitAppPage=page=>{
  if(!appShelf||!page||page.hidden)return;
  const token=++appTransitionId;
  clearAppTimers();
  resetAppPageMotion();
  const trigger=appTriggers.get(page);
  const reveal=()=>{
   if(token!==appTransitionId)return;
   page.hidden=true;
   page.setAttribute('aria-hidden','true');
   page.inert=true;
   page.classList.remove('page-leave','page-enter');
   setAppDetailMode(false);
   appShelf.hidden=false;
   appShelf.setAttribute('aria-hidden','false');
   appShelf.inert=false;
   appShelf.classList.remove('page-leave');
   appShelf.classList.add('page-enter');
   window.scrollTo({top:0,behavior:'auto'});
   focusAfterAppTransition(trigger,reduce?0:820,token);
  };
  if(reduce){reveal();return;}
  page.inert=true;
  page.classList.add('page-leave');
  waitForAppAnimation(page,320,token,reveal);
 };
 const appsSearch=document.getElementById('appsSearch'),appsCards=[...document.querySelectorAll('.apps-library-card')],appsEmpty=document.getElementById('appsEmptyState');
 const filterApps=()=>{const query=(appsSearch?.value||'').trim().toLowerCase();let visible=0;appsCards.forEach(card=>{const haystack=(card.dataset.appName+' '+card.dataset.appSearch).toLowerCase();const show=!query||haystack.includes(query);card.hidden=!show;if(show)visible++;});if(appsEmpty)appsEmpty.hidden=visible!==0;};
 appsSearch?.addEventListener('input',filterApps);
 document.getElementById('clearAppsSearch')?.addEventListener('click',()=>{if(appsSearch)appsSearch.value='';filterApps();appsSearch?.focus();});
 appsSearch?.addEventListener('keydown',event=>{if(event.key==='Escape'){appsSearch.value='';filterApps();}});
 document.addEventListener('keydown',event=>{if(event.key==='/'&&!event.ctrlKey&&!event.metaKey&&!event.altKey&&!/INPUT|TEXTAREA/.test(document.activeElement?.tagName||'')){const appsPanel=document.querySelector('.category-panel[data-panel="apps"]');if(appsPanel&&!appsPanel.hidden&&!appShelf.hidden){event.preventDefault();appsSearch?.focus();}}});
 filterApps();
 document.getElementById('openSynthetiq')?.addEventListener('click',()=>enterAppPage(synPage));
 document.getElementById('backToApps')?.addEventListener('click',()=>exitAppPage(synPage));
 document.getElementById('openShionami')?.addEventListener('click',()=>enterAppPage(shionamiPage));
 document.getElementById('backFromShionami')?.addEventListener('click',()=>exitAppPage(shionamiPage));
 [synPage,shionamiPage].forEach(page=>{if(page){page.hidden=true;page.setAttribute('aria-hidden','true');}});
 document.getElementById('copySynthetiqRepo')?.addEventListener('click',async()=>{const value='https://github.com/kas021/Synthetiq-Modules',copyButton=document.getElementById('copySynthetiqRepo');try{await navigator.clipboard.writeText(value);copyButton.textContent='COPIED';}catch(e){copyButton.textContent='SELECT URL';}setTimeout(()=>{copyButton.textContent='COPY';},1800);});
 backCategories?.addEventListener('click',()=>{showCategories();window.scrollTo({top:0,behavior:reduce?'auto':'smooth'});});
 const replayDirectoryEntrance=()=>{directory.classList.remove('is-entering','is-leaving');void directory.offsetWidth;directory.classList.add('is-entering');setTimeout(()=>directory.classList.remove('is-entering'),1500);};
 const openDirectory=()=>{if(switching||!hero||!directory)return;switching=true;button?.setAttribute('aria-busy','true');if(label)label.textContent='Opening…';if(status){status.textContent='Opening…';status.classList.add('show');}hero.classList.add('is-leaving');const reveal=()=>{hero.hidden=true;hero.classList.add('hidden');hero.classList.remove('is-leaving');showWelcome();directory.hidden=false;directory.classList.add('active');window.scrollTo({top:0,behavior:'auto'});if(reduce){directory.classList.remove('is-entering','is-leaving');}else{requestAnimationFrame(()=>requestAnimationFrame(replayDirectoryEntrance));}switching=false;button?.removeAttribute('aria-busy');};if(reduce){reveal();return;}setTimeout(reveal,380);};
 const returnToHero=()=>{if(switching||!hero||!directory)return;switching=true;directory.classList.remove('is-entering');directory.classList.add('is-leaving');const reveal=()=>{directory.classList.remove('active','is-leaving');directory.hidden=true;showCategories();hero.hidden=false;hero.classList.remove('hidden');hero.classList.add('is-returning');if(label)label.textContent='Enter';if(status){status.textContent='';status.classList.remove('show');}requestAnimationFrame(()=>requestAnimationFrame(()=>hero.classList.remove('is-returning')));window.scrollTo({top:0,behavior:'auto'});switching=false;};if(reduce){reveal();return;}setTimeout(reveal,280);};
 button?.addEventListener('click',openDirectory);back?.addEventListener('click',returnToHero);
})();

(()=>{const u=new URL(location.href);let changed=false;for(const key of [...u.searchParams.keys()]){if(/^utm_/i.test(key)){u.searchParams.delete(key);changed=true;}}if(changed){const clean=u.pathname+(u.search?u.search:"")+u.hash;history.replaceState(history.state,"",clean);}})();
