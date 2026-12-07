import Lenis from 'lenis';

// One smooth-scroll engine for the whole site. Native scrolling stays in charge
// on touch screens and when the visitor asks for reduced motion.
let lenis=null,nativeWatch=false;

export function startSmoothScroll(){
  if(lenis)return lenis;
  if(matchMedia('(prefers-reduced-motion: reduce)').matches||matchMedia('(hover: none)').matches){
    // Native scrolling: the header still needs to know when the page has moved.
    if(!nativeWatch){nativeWatch=true;watchHeader(cb=>addEventListener('scroll',cb,{passive:true}))}
    return lenis;
  }
  lenis=new Lenis({lerp:.075,wheelMultiplier:1.05,smoothWheel:true});
  const tick=time=>{lenis.raf(time);requestAnimationFrame(tick)};
  requestAnimationFrame(tick);
  watchHeader(cb=>lenis.on('scroll',cb));
  return lenis;
}

export function scrollToY(y,{instant=true}={}){
  if(lenis)lenis.scrollTo(y,{immediate:instant,force:true,duration:1.35,easing:t=>1-Math.pow(1-t,4)});
  else window.scrollTo({top:y,behavior:instant?'instant':'smooth'});
}

export function scrollToElement(el,{instant=false}={}){
  if(!el)return;
  const y=el.getBoundingClientRect().top+scrollY-96;
  scrollToY(Math.max(0,y),{instant});
}

// The header steps aside while reading downwards and returns as soon as the
// visitor scrolls back up.
function watchHeader(listen){
  const html=document.documentElement;
  let last=scrollY;
  const update=()=>{
    const y=scrollY,delta=y-last;
    if(Math.abs(delta)<4)return;
    const menuOpen=document.querySelector('.navigation.expanded,.search-results');
    // Only touch <html> when the state really changes: every write restyles the page.
    const scrolled=y>24?'yes':'no',away=y>320&&delta>0&&!menuOpen;
    if(html.dataset.scrolled!==scrolled)html.dataset.scrolled=scrolled;
    if(away&&html.dataset.header!=='away')html.dataset.header='away';
    else if(!away&&html.dataset.header)delete html.dataset.header;
    last=y;
  };
  listen(update);
  const y=scrollY;html.dataset.scrolled=y>24?'yes':'no';
}
