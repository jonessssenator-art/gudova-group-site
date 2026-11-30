/* Progressive service catalogue and restrained, one-time text reveals. */
(() => {
 const reduce=matchMedia('(prefers-reduced-motion: reduce)'),desktop=matchMedia('(min-width: 901px)');

 document.querySelectorAll('.service-detail details').forEach(details=>{
  details.open = '#'+details.closest('article').id===location.hash;
  const summary=details.querySelector('summary');let animation=null,expanded=details.open;
  summary.addEventListener('click',event=>{
   event.preventDefault();const from=details.getBoundingClientRect().height;
   if(animation){animation.cancel();animation=null;}
   expanded=!expanded;
   if(reduce.matches){details.open=expanded;details.style.height='';details.style.overflow='';return;}
   details.style.height='';details.open=true;
   const to=expanded?details.getBoundingClientRect().height:summary.getBoundingClientRect().height;
   details.style.overflow='hidden';
   animation=details.animate({height:[from+'px',to+'px']},{duration:260,easing:'cubic-bezier(0.23,1,0.32,1)'});
   animation.onfinish=()=>{details.open=expanded;details.style.height='';details.style.overflow='';animation=null;};
  });
  details.addEventListener('toggle',()=>{if(!animation)expanded=details.open;});
 });

 // One entrance per heading. Only the first hero word uses letters;
 // section titles use words, then return to plain text to release layers.
 if (!reduce.matches && 'IntersectionObserver' in window) {
  const active = new Set();
  const observer = new IntersectionObserver(entries => {
   for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    const title=entry.target; observer.unobserve(title);
    const original=title.textContent;
    const hero=title.closest('.hero-slide');
    const fragment=document.createDocumentFragment(); const pieces=[];
    original.split(/(\s+)/).forEach((word,index)=>{
     if (!word.trim()) {fragment.append(document.createTextNode(word));return;}
     const group=document.createElement('span');group.className='reveal-word';group.setAttribute('aria-hidden','true');
     if (hero && index===0) {
      for (const letter of word) {const ch=document.createElement('span');ch.textContent=letter;group.append(ch);pieces.push(ch);}
     } else {group.textContent=word;pieces.push(group);}
     fragment.append(group);
    });
    title.setAttribute('aria-label',original);title.replaceChildren(fragment);
    const animations=pieces.map((el,i)=>el.animate(
     [{opacity:hero?1:0,transform:'translateY(8px)'},{opacity:1,transform:'translateY(0)'}],
     {duration:420,delay:Math.min(i*24,240),easing:'cubic-bezier(0.23,1,0.32,1)',fill:'backwards'}));
    const finish=()=>{title.textContent=original;title.removeAttribute('aria-label');active.delete(cancel);};
    const cancel=()=>{animations.forEach(a=>a.cancel());finish();};active.add(cancel);
    Promise.all(animations.map(a=>a.finished.catch(()=>{}))).then(finish);
   }
  },{threshold:.3});
  document.querySelectorAll('.hero-copy h1,.hero-copy h2,.section-head h2').forEach(el=>observer.observe(el));
  reduce.addEventListener('change',()=>{if(reduce.matches){observer.disconnect();[...active].forEach(cancel=>cancel());}});
 }
})();
