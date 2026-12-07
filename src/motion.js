// Site-wide motion: hero arrival, scroll reveals and photo parallax.
// One easing family and one trigger line keep every section on the same beat.
const expo='cubic-bezier(.16,1,.3,1)';
const soft='cubic-bezier(.22,1,.36,1)';
const clamp=(v,min,max)=>Math.min(max,Math.max(min,v));
const poleSelector='[data-node-id="495:6559"],[data-technological-poles]';
const chrome='[data-composed-section],[data-name="Main Footer Body"],[data-name="TopNavBar"]';

function observeHistory(main){
  const section=main.querySelector('#notre-histoire');
  if(!section)return ()=>{};
  const desktop=!!section.dataset.nodeId;
  const images=desktop?['495:7343','495:7347','495:7344','495:7342'].map(id=>section.querySelector('[data-node-id="'+id+'"] img')):[...section.querySelectorAll('figure img')];
  const pending=images.filter(Boolean);
  let disposed=false;
  const animations=new Set();
  pending.forEach(img=>{img.style.opacity='0'});
  async function reveal(group){
    await Promise.allSettled(group.map(img=>img.decode()));
    if(disposed)return;
    group.forEach((img,i)=>{
      img.style.removeProperty('opacity');
      const a=img.animate([{opacity:0,scale:1.06},{opacity:1,scale:1}],{duration:1300,delay:i*220,easing:soft,fill:'backwards'});
      animations.add(a);a.onfinish=()=>animations.delete(a);
    });
  }
  const observer=new IntersectionObserver(entries=>{
    const visible=entries.filter(e=>e.isIntersecting);
    if(!visible.length)return;
    if(desktop){observer.disconnect();reveal(pending)}
    else{visible.forEach(e=>observer.unobserve(e.target));reveal(visible.map(e=>e.target))}
  },{threshold:.2});
  function start(){
    if(document.documentElement.dataset.entrance)return;
    if(desktop)observer.observe(pending[0]);else pending.forEach(img=>observer.observe(img));
  }
  start();window.addEventListener('isep:hero',start);
  return ()=>{disposed=true;observer.disconnect();window.removeEventListener('isep:hero',start);animations.forEach(a=>a.cancel());pending.forEach(img=>img.style.removeProperty('opacity'))};
}

// What kind of entrance an element gets.
function choreography(kind,side){
  switch(kind){
    case 'photo':return {frames:[
      {clipPath:'inset(12% 9% 12% 9% round 22px)',opacity:0},
      {clipPath:'inset(0% 0% 0% 0% round 0px)',opacity:1}],duration:1500,easing:expo};
    case 'title':return {frames:[
      {opacity:0,translate:'0 55%',clipPath:'inset(0 0 100% 0)'},
      {opacity:1,translate:'0 0',clipPath:'inset(-25% -6% -30% -6%)'}],duration:1150,easing:expo,step:85};
    case 'card':return {frames:[
      {opacity:0,translate:`${side*14}px 56px`,scale:.97},
      {opacity:1,translate:'0 0',scale:1}],duration:1250,easing:expo};
    case 'line':return {frames:[
      {opacity:0,translate:'0 22px'},
      {opacity:1,translate:'0 0'}],duration:1000,easing:soft,step:60};
    default:return {frames:[
      {opacity:0,translate:'0 26px'},
      {opacity:1,translate:'0 0'}],duration:1000,easing:soft};
  }
}

export function observeReveals(main,cover){
  const preference=matchMedia('(prefers-reduced-motion: reduce)');
  let cleanup=()=>{};
  function setup(){
    cleanup();
    if(preference.matches)return;
    const stopHistory=observeHistory(main);
    const animations=new Set(),photos=new Map(),visible=new Set();
    let frameId=0;
    function play(node,frames,options){
      const a=node.animate(frames,{duration:900,easing:expo,fill:'backwards',...options});
      animations.add(a);a.onfinish=()=>animations.delete(a);
    }
    const desktop=main.querySelector('.desktop-art');
    const heroPhoto=[...main.querySelectorAll('img')].find(img=>img.getAttribute('src')===cover);
    const hero=main.querySelector('.compact-hero,[data-name="Hero Section"]')||heroPhoto?.parentElement;
    const heroCopy=main.querySelector('.compact-hero > div,[data-node-id="495:6477"]');
    const heroLines=desktop?[...desktop.querySelectorAll('p')].filter(p=>{
      const r=p.getBoundingClientRect();return r.width&&r.top>=64&&r.top<Math.min(820,innerHeight)&&!p.closest('[data-name="TopNavBar"]');
    }).slice(0,14):[...main.querySelectorAll('.compact-hero>div>*')];

    // Hero: lines rise out of a mask one after another while the cover settles.
    function enter(){
      if(scrollY>20||location.hash)return;
      const parts=[...new Set(heroLines.map(line=>line.closest('a[href],button')||line))];
      const base=document.documentElement.dataset.entrance==='opening'?320:60;
      parts.forEach((line,i)=>play(line,[
        {opacity:0,translate:'0 48px',clipPath:'inset(0 0 100% 0)'},
        {opacity:1,translate:'0 0',clipPath:'inset(-10% -4% -14% -4%)'}
      ],{delay:base+Math.min(i,9)*85,duration:1250}));
      if(heroPhoto)play(heroPhoto,[{scale:1.22,filter:'brightness(.82)'},{scale:1.1,filter:'brightness(1)'}],{duration:2200,easing:soft});
    }
    if(document.documentElement.dataset.entrance==='first')window.addEventListener('isep:hero',enter,{once:true});
    else enter();

    // Large photographs travel slightly slower than the page.
    for(const img of main.querySelectorAll('img')){
      if(!/\.(png|webp|jpe?g)$/i.test(img.getAttribute('src')||''))continue;
      if(img.closest(poleSelector)||img.closest(chrome))continue;
      const frame=img.parentElement,r=frame.getBoundingClientRect();
      if(r.width<145||r.height<96||photos.has(frame))continue;
      if(frame.children.length>1&&img!==heroPhoto)continue;
      frame.classList.add('photo-viewport');img.classList.add('travelling-photo');
      photos.set(frame,img);
    }
    function update(){
      frameId=0;
      for(const frame of visible){
        const r=frame.getBoundingClientRect();
        const progress=clamp((innerHeight-r.top)/(innerHeight+r.height),0,1);
        const img=photos.get(frame);
        img.style.setProperty('--photo-shift',((progress-.5)*Math.min(r.height*.16,120)).toFixed(2)+'px');
        img.style.setProperty('--photo-scale',(1.2-.06*progress).toFixed(4));
      }
      if(hero&&heroCopy){
        const r=hero.getBoundingClientRect();
        const travel=clamp(64-r.top,0,r.height);
        heroCopy.style.translate='0 '+(travel*.28).toFixed(2)+'px';
        heroCopy.style.opacity=String(clamp(1-travel/Math.max(460,innerHeight*.8),.08,1));
      }
    }
    function schedule(){if(!frameId)frameId=requestAnimationFrame(update)}
    const camera=new IntersectionObserver(entries=>{
      for(const e of entries){if(e.isIntersecting)visible.add(e.target);else visible.delete(e.target)}
      schedule();
    },{rootMargin:'120px'});
    photos.forEach((img,frame)=>camera.observe(frame));
    window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',schedule);
    schedule();

    // Scroll reveals.
    const kinds=new Map();
    const add=(node,kind)=>{if(node&&!kinds.has(node))kinds.set(node,kind)};
    const cards=main.querySelectorAll('.catalog-list>a,.news-grid article,[data-name="Article"],[data-name="Background+Border+Shadow"],[data-name^="Side Article"],[data-name^="Featured Article"],[data-name^="Row "],[data-name^="News "],[data-name="Gallery"]');
    cards.forEach(n=>add(n,'card'));
    photos.forEach((img,frame)=>add(frame,'photo'));
    if(desktop){
      for(const p of desktop.querySelectorAll('p')){
        const block=p.parentElement;
        if(kinds.has(block)||p.closest('a[href],button,[data-name="Button"],[data-name="Input"],[data-name="Textarea"]'))continue;
        const size=parseFloat(getComputedStyle(p).fontSize);
        add(block,size>=26?'title':'line');
      }
      desktop.querySelectorAll('a[data-name="Button"],[data-name="Button"],.hero-pill').forEach(n=>add(n,'rise'));
    }else{
      main.querySelectorAll('.article-section h2,.compact-news h2').forEach(n=>add(n,'title'));
      main.querySelectorAll('.article-section h3,.article-section>div>p,.news-intro,.article-link,.message-form').forEach(n=>add(n,'rise'));
      if(!CSS.supports('animation-timeline:view()'))main.querySelectorAll('.motion-photo').forEach(n=>add(n,'photo'));
    }
    document.querySelectorAll('.site-footer [data-reveal]').forEach(n=>add(n,'rise'));

    const tracked=new Set();
    const observer=new IntersectionObserver(entries=>{
      const arriving=entries.filter(e=>e.isIntersecting).sort((a,b)=>a.boundingClientRect.top-b.boundingClientRect.top||a.boundingClientRect.left-b.boundingClientRect.left);
      arriving.forEach(({target,boundingClientRect:r},i)=>{
        observer.unobserve(target);
        target.classList.remove('motion-waiting');
        const side=r.left+r.width/2>innerWidth*.55?1:-1;
        const c=choreography(kinds.get(target),side);
        const delay=Math.min(i,6)*95;
        const lines=c.step&&target.children.length>1&&[...target.children].every(n=>n.tagName==='P')?[...target.children]:null;
        if(lines)lines.forEach((line,j)=>play(line,c.frames,{duration:c.duration,easing:c.easing,delay:delay+j*c.step}));
        else play(target,c.frames,{duration:c.duration,easing:c.easing,delay});
      });
    },{rootMargin:'0px 0px -11% 0px'});
    for(const [target] of kinds){
      const r=target.getBoundingClientRect();
      if(!r.width||r.top<innerHeight*.92)continue;
      if(target.closest(poleSelector)||(target.closest(chrome)&&!target.closest('.site-footer')))continue;
      if(CSS.supports('animation-timeline:view()')&&target.closest('.motion-photo,[data-node-id="495:6560"],[data-node-id="495:6593"],[data-node-id="495:6805"],[data-node-id="495:6808"]'))continue;
      let parent=target.parentElement,nested=false;
      while(parent&&parent!==main){if(kinds.has(parent)&&tracked.has(parent)){nested=true;break}parent=parent.parentElement}
      if(nested)continue;
      tracked.add(target);target.classList.add('motion-waiting');observer.observe(target);
    }

    cleanup=()=>{
      stopHistory();
      animations.forEach(a=>a.cancel());camera.disconnect();observer.disconnect();cancelAnimationFrame(frameId);
      window.removeEventListener('isep:hero',enter);window.removeEventListener('scroll',schedule);window.removeEventListener('resize',schedule);
      tracked.forEach(n=>n.classList.remove('motion-waiting'));
      photos.forEach((img,frame)=>{frame.classList.remove('photo-viewport');img.classList.remove('travelling-photo');img.style.removeProperty('--photo-shift');img.style.removeProperty('--photo-scale')});
      if(heroCopy){heroCopy.style.removeProperty('opacity');heroCopy.style.removeProperty('translate')}
    };
  }
  setup();preference.addEventListener('change',setup);return ()=>{cleanup();preference.removeEventListener('change',setup)};
}
