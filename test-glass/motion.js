/* Progressive service catalogue and restrained, one-time text reveals. */
(() => {
 const reduce=matchMedia('(prefers-reduced-motion: reduce)'),desktop=matchMedia('(min-width: 901px)');
 const animate=(el,delay=0)=>{if(!reduce.matches)el.animate([{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'translateY(0)'}],{duration:420,delay,easing:'cubic-bezier(0.23,1,0.32,1)',fill:'backwards'});};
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

})();
