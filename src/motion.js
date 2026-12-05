const ease='cubic-bezier(.19,.8,.18,1)';
const clamp=(v,min,max)=>Math.min(max,Math.max(min,v));
const poleSelector='[data-node-id="495:6559"],[data-technological-poles]';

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
      const a=img.animate([{opacity:0},{opacity:1}],{duration:980,delay:i*340,easing:'ease-in-out',fill:'backwards'});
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

export function observeReveals(main,cover){
  const preference=matchMedia('(prefers-reduced-motion: reduce)');
  let cleanup=()=>{};
  function setup(){
    cleanup();
    if(preference.matches)return;
    const stopHistory=observeHistory(main);
    const animations=new Set(), photos=new Map(),visible=new Set();
    let frameId=0,lastPaint=0;
    const positions=new WeakMap();
    function play(node,frames,options){
      const a=node.animate(frames,{duration:850,easing:ease,fill:'backwards',...options});
      animations.add(a);a.onfinish=()=>animations.delete(a);
    }
    const desktop=main.querySelector('.desktop-art');
    const heroPhoto=[...main.querySelectorAll('img')].find(img=>img.getAttribute('src')===cover);
    const hero=main.querySelector('.compact-hero,[data-name="Hero Section"]')||heroPhoto?.parentElement;
    const heroCopy=main.querySelector('.compact-hero > div,[data-node-id="495:6477"]');
    const heroLines=desktop?[...desktop.querySelectorAll('p')].filter(p=>{
      const r=p.getBoundingClientRect();return r.width&&r.top>=64&&r.top<Math.min(820,innerHeight)&&!p.closest('[data-name="TopNavBar"]');
    }).slice(0,14):[...main.querySelectorAll('.compact-hero>div>*')];
    function enter(){
      if(scrollY>20||location.hash)return;
      const parts=[...new Set(heroLines.map(line=>line.closest('a[href],button')||line))];
      parts.forEach((line,i)=>play(line,[
        {opacity:0,transform:'translateY(32px)',clipPath:'inset(0 0 92% 0)'},
        {opacity:1,transform:'translateY(0)',clipPath:'inset(-8% -4% -10% -4%)'}
      ],{delay:(document.documentElement.dataset.entrance==='opening'?290:30)+Math.min(i,8)*72,duration:900}));
      if(heroPhoto)play(heroPhoto,[{scale:1.19},{scale:1.1}],{duration:1700});
    }
    if(document.documentElement.dataset.entrance==='first')window.addEventListener('isep:hero',enter,{once:true});
    else enter();

    for(const img of main.querySelectorAll('img')){
      if(!/\.(png|webp|jpe?g)$/i.test(img.getAttribute('src')||''))continue;
      if(img.closest(poleSelector)||img.closest('[data-composed-section],[data-name="Main Footer Body"],[data-name="TopNavBar"]'))continue;
      const frame=img.parentElement,r=frame.getBoundingClientRect();
      if(r.width<145 || r.height<96 || photos.has(frame))continue;
      if(frame.children.length>1&&img!==heroPhoto)continue;
      frame.classList.add('photo-viewport');img.classList.add('travelling-photo');
      photos.set(frame,img);
    }
    function update(now){
      frameId=0;
      const fraction=1-Math.exp(-Math.min(60,now-lastPaint)/95);
      lastPaint=now;
      let settling=false;
      const writes=[];
      for(const frame of visible){
        const r=frame.getBoundingClientRect();
        const progress=clamp((innerHeight-r.top)/(innerHeight+r.height),0,1);
        const img=photos.get(frame);
        const target=(progress-.5)*Math.min(r.height*.15,115);
        const previous=positions.get(img)??target;
        const y=previous+(target-previous)*fraction;
        positions.set(img,y);
        if(Math.abs(target-y)>.12)settling=true;
        writes.push([img,y,1.22-.065*progress]);
      }
      let travel=0;
      if(hero&&heroCopy){
        const r=hero.getBoundingClientRect();
        travel=clamp(64-r.top,0,r.height);
      }
      for(const [img,y,scale] of writes){
        img.style.setProperty('--photo-shift',y.toFixed(2)+'px');
        img.style.setProperty('--photo-scale',scale.toFixed(4));
      }
      if(heroCopy){
        heroCopy.style.translate='0 '+(travel*.24).toFixed(2)+'px';
        heroCopy.style.opacity=String(clamp(1-travel/Math.max(460,innerHeight*.85),.12,1));
      }
      if(settling)schedule();
    }
    function schedule(){if(!frameId)frameId=requestAnimationFrame(update)}
    const camera=new IntersectionObserver(entries=>{
      for(const e of entries){if(e.isIntersecting)visible.add(e.target);else visible.delete(e.target)}
      schedule();
    },{rootMargin:'100px'});
    photos.forEach((img,frame)=>camera.observe(frame));
    window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',schedule);
    const titles=desktop?[...desktop.querySelectorAll('p')].filter(p=>parseFloat(getComputedStyle(p).fontSize)>=23):main.querySelectorAll('.article-section h2,.article-section h3');
    const cards=main.querySelectorAll('.catalog-list>a,[data-name="Article"],[data-name="Background+Border+Shadow"]');
    const candidates=new Set([...photos.keys(),...titles,...cards]);
    const tracked=new Set();
    const observer=new IntersectionObserver(entries=>{
      for(const {target,isIntersecting,boundingClientRect:r} of entries){
        if(!isIntersecting)continue;
        target.classList.remove('motion-waiting');
        const side=r.left+r.width*.5>innerWidth*.55?1:-1;
        const image=photos.has(target);
        play(target,image?[
          {clipPath:side===1?'inset(0 0 0 21%)':'inset(0 21% 0 0)',opacity:.015},
          {clipPath:'inset(0)',opacity:1}
        ]:[
          {transform:'translate('+side*(desktop?18:8)+'px, 13px)',opacity:.015},
          {transform:'translate(0,0)',opacity:1}
        ],{duration:image?1450:1180,easing:'cubic-bezier(.25,.56,.26,1)',delay:Math.round(clamp(r.left/innerWidth,0,1)*90)});
        observer.unobserve(target);
      }
    },{rootMargin:'0px 0px -3% 0px'});
    for(const target of candidates){
      const r=target.getBoundingClientRect();
      if(!r.width||r.top<innerHeight*.97||target.closest(poleSelector)||target.closest('[data-composed-section],[data-name="Main Footer Body"],[data-name="TopNavBar"]'))continue;
      if(CSS.supports('animation-timeline:view()')&&target.closest('.motion-photo,[data-node-id="495:6560"],[data-node-id="495:6593"],[data-node-id="495:6805"],[data-node-id="495:6808"]'))continue;
      let parent=target.parentElement;
      while(parent&&!candidates.has(parent))parent=parent.parentElement;
      if(parent)continue;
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

