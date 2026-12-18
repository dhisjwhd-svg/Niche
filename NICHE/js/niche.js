(()=>{
  const button=document.getElementById('gateButton');
  const hero=document.querySelector('.hero');
  const blank=document.getElementById('blankDestination');
  const reduce=window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  let opening=false;
  button?.addEventListener('click',()=>{
    if(opening||!hero||!blank)return;
    opening=true;
    button.setAttribute('aria-busy','true');
    button.disabled=true;
    const label=document.getElementById('gateLabel');
    if(label) label.textContent='Opening';
    const reveal=()=>{
      hero.hidden=true;
      blank.hidden=false;
      blank.classList.add('is-visible');
      document.body.classList.add('is-blank-page');
      window.scrollTo(0,0);
    };
    if(reduce) reveal(); else {hero.classList.add('is-leaving');window.setTimeout(reveal,380);}
  });
})();
