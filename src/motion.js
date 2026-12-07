// Site-wide motion: hero arrival, scroll reveals and photo parallax.
// One easing family and one trigger line keep every section on the same beat.
const expo='cubic-bezier(.16,1,.3,1)';
const soft='cubic-bezier(.22,1,.36,1)';
const clamp=(v,min,max)=>Math.min(max,Math.max(min,v));
const poleSelector='[data-node-id="495:6559"],[data-technological-poles]';
const chrome='[data-composed-section],[data-name="Main Footer Body"],[data-name="TopNavBar"]';

// « Notre histoire »: the timeline draws itself, each milestone lights up when
// the line reaches it, then its photograph unfolds from the line.
function observeHistory(main){
  const section=main.querySelector('#notre-histoire');
  if(!section)return ()=>{};
  const animations=new Set();
  let disposed=false;
  const play=(node,frames,options)=>{if(!node)return;const a=node.animate(frames,{fill:'backwards',easing:expo,...options});animations.add(a);a.onfinish=()=>animations.delete(a)};
  const desktop=!!section.dataset.nodeId;
  const hidden=[];
  const hide=nodes=>nodes.forEach(n=>{if(n){n.style.opacity='0';hidden.push(n)}});
  let run;
  if(desktop){
    const line=section.querySelector('[data-node-id="495:7329"]');
    const box=section.querySelector('[data-node-id="495:7328"]');
    const photos=['495:7343','495:7347','495:7344','495:7342'].map(id=>section.querySelector('[data-node-id="'+id+'"]')).filter(Boolean);
    const intro=[...section.querySelectorAll('[data-node-id="523:11901"],[data-node-id="495:7327"]')];
    const marks=box?[...box.querySelectorAll('img')].filter(img=>!photos.some(p=>p.contains(img))):[];
    const labels=box?[...box.querySelectorAll('p')]:[];
    hide([...intro,...marks,...labels,...photos]);
    run=()=>{
      const L=line?.getBoundingClientRect();
      const draw=1700,start=420;
      const at=el=>{if(!L)return start;const r=el.getBoundingClientRect();return start+clamp((r.left+r.width/2-L.left)/L.width,0,1)*draw};
      intro.forEach((n,i)=>play(n,[{opacity:0,translate:'0 30px'},{opacity:1,translate:'0 0'}],{duration:1100,delay:i*120}));
      if(line){line.style.transformOrigin='left center';play(line,[{scale:'0 1'},{scale:'1 1'}],{duration:draw,delay:start,easing:'cubic-bezier(.65,0,.35,1)'})}
      marks.forEach(m=>play(m,[{opacity:0,scale:.3},{opacity:1,scale:1}],{duration:650,delay:at(m),easing:'cubic-bezier(.34,1.56,.64,1)'}));
      labels.forEach(p=>play(p,[{opacity:0,translate:'0 14px'},{opacity:1,translate:'0 0'}],{duration:900,delay:at(p)+120}));
      photos.forEach(ph=>{
        const above=L?ph.getBoundingClientRect().top<L.top:true;
        play(ph,[{opacity:0,clipPath:above?'inset(100% 0 0 0 round 14px)':'inset(0 0 100% 0 round 14px)',translate:above?'0 18px':'0 -18px'},
          {opacity:1,clipPath:'inset(0 0 0 0 round 14px)',translate:'0 0'}],{duration:1200,delay:at(ph)+160});
        play(ph.querySelector('img'),[{scale:1.25},{scale:1}],{duration:1600,delay:at(ph)+160,easing:soft});
      });
      hidden.forEach(n=>n.style.removeProperty('opacity'));
    };
  }else{
    const figures=[...section.querySelectorAll('figure')];
    hide(figures);
    run=()=>{figures.forEach((f,i)=>play(f,[{opacity:0,clipPath:'inset(0 0 100% 0 round 16px)'},{opacity:1,clipPath:'inset(0 0 0 0 round 16px)'}],{duration:1200,delay:i*180}));hidden.forEach(n=>n.style.removeProperty('opacity'))};
  }
  const observer=new IntersectionObserver(entries=>{
    if(!entries.some(e=>e.isIntersecting)||disposed)return;
    observer.disconnect();run();
  },{rootMargin:'0px 0px -18% 0px'});
  function start(){if(!document.documentElement.dataset.entrance)observer.observe(section)}
  start();window.addEventListener('isep:hero',start);
  return ()=>{disposed=true;observer.disconnect();window.removeEventListener('isep:hero',start);animations.forEach(a=>a.cancel());hidden.forEach(n=>n.style.removeProperty('opacity'))};
}

// Key figures count up the first time they are seen.
function countFigures(main){
  const numbers=[...main.querySelectorAll('#campus-figures-title p,[data-node-id="495:7377"] p,.campus-figures p')].filter(p=>/^\+?\d[\d\s]*$/.test(p.textContent.trim()));
  const original=new Map(numbers.map(p=>[p,p.textContent]));
  const frames=new Set();
  const observer=new IntersectionObserver(entries=>{
    entries.filter(e=>e.isIntersecting).forEach(({target},i)=>{
      observer.unobserve(target);
      const text=original.get(target),value=parseInt(text.replace(/\D/g,''),10),prefix=text.trim().startsWith('+')?'+':'';
      const begin=performance.now()+i*90,length=1900;
      const step=now=>{
        const t=clamp((now-begin)/length,0,1),eased=1-Math.pow(2,-10*t);
        target.textContent=prefix+Math.round(value*(t===1?1:eased));
        if(t<1){const id=requestAnimationFrame(step);frames.add(id)}
      };
      target.textContent=prefix+'0';frames.add(requestAnimationFrame(step));
    });
  },{rootMargin:'0px 0px -12% 0px'});
  numbers.forEach(p=>{if(p.getBoundingClientRect().top>innerHeight*.9)observer.observe(p)});
  return ()=>{observer.disconnect();frames.forEach(cancelAnimationFrame);original.forEach((t,p)=>{p.textContent=t})};
}

// What kind of entrance an element gets.
function choreography(kind,side){
  switch(kind){
    case 'photo':return {frames:[
      {opacity:0,translate:'0 64px',scale:.94},
      {opacity:1,translate:'0 0',scale:1}],duration:1500,easing:expo};
    case 'title':return {frames:[
      {opacity:0,translate:'0 55%',clipPath:'inset(0 0 100% 0)'},
      {opacity:1,translate:'0 0',clipPath:'inset(-25% -6% -30% -6%)'}],duration:1150,easing:expo,step:85};
    case 'pole':return {frames:[
      {opacity:0,translate:'0 80px',scale:.95},
      {opacity:1,translate:'0 0',scale:1}],duration:1500,easing:expo,cascade:true};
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
    const stopHistory=observeHistory(main),stopCount=countFigures(main);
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
      // The cover eases into the exact scale the parallax keeps it at, so nothing snaps when it ends.
      if(heroPhoto){update();const rest=parseFloat(getComputedStyle(heroPhoto).scale)||1;
        play(heroPhoto,[{scale:rest*1.06},{scale:rest}],{duration:document.documentElement.dataset.navigated?1600:2400,easing:soft})}
    }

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
      // Read every position first, then write, so the browser lays out once per frame.
      const H=innerHeight,writes=[];
      for(const frame of visible){
        const r=frame.getBoundingClientRect();
        const progress=clamp((H-r.top)/(H+r.height),0,1);
        writes.push([photos.get(frame),((progress-.5)*Math.min(r.height*.16,120)).toFixed(1)+'px',(1.2-.06*progress).toFixed(3)]);
      }
      const heroBox=hero&&heroCopy?hero.getBoundingClientRect():null;
      for(const [img,shift,scale] of writes){
        if(img.dataset.shift!==shift){img.dataset.shift=shift;img.style.setProperty('--photo-shift',shift)}
        if(img.dataset.scale!==scale){img.dataset.scale=scale;img.style.setProperty('--photo-scale',scale)}
      }
      if(heroBox){
        const travel=clamp(64-heroBox.top,0,heroBox.height);
        heroCopy.style.translate='0 '+(travel*.28).toFixed(1)+'px';
        heroCopy.style.opacity=String(clamp(1-travel/Math.max(460,H*.8),.08,1).toFixed(3));
      }
    }
    function schedule(){if(!frameId)frameId=requestAnimationFrame(update)}
    const camera=new IntersectionObserver(entries=>{
      for(const e of entries){if(e.isIntersecting)visible.add(e.target);else visible.delete(e.target)}
      schedule();
    if(document.documentElement.dataset.entrance==='first')window.addEventListener('isep:hero',enter,{once:true});
    else enter();
    },{rootMargin:'120px'});
    photos.forEach((img,frame)=>camera.observe(frame));
    window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',schedule);
    schedule();

    // Scroll reveals.
    const kinds=new Map();
    const add=(node,kind)=>{if(node&&!kinds.has(node))kinds.set(node,kind)};
    main.querySelectorAll('[data-reveal]').forEach(n=>{if(!n.closest('.site-footer'))add(n,n.dataset.reveal||'rise')});
    main.querySelectorAll('[data-node-id="495:6560"],[data-node-id="495:6593"]').forEach(n=>add(n,'pole'));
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
        if(c.cascade){
          play(target,c.frames,{duration:c.duration,easing:c.easing,delay});
          const chips=[...new Set([...target.querySelectorAll('p')].map(p=>p.parentElement))];
          chips.forEach((chip,j)=>play(chip,[{opacity:0,translate:'0 18px'},{opacity:1,translate:'0 0'}],{duration:900,easing:soft,delay:delay+380+j*55}));
          return;
        }
        const lines=c.step&&target.children.length>1&&[...target.children].every(n=>n.tagName==='P')?[...target.children]:null;
        if(lines)lines.forEach((line,j)=>play(line,c.frames,{duration:c.duration,easing:c.easing,delay:delay+j*c.step}));
        else play(target,c.frames,{duration:c.duration,easing:c.easing,delay});
      });
    },{rootMargin:'0px 0px -11% 0px'});
    for(const [target] of kinds){
      const r=target.getBoundingClientRect();
      if(r.width<8||r.height<8||r.top<innerHeight*.92||r.top+scrollY>document.documentElement.scrollHeight-24)continue;
      if((target.closest(poleSelector)&&kinds.get(target)!=='pole')||(target.closest(chrome)&&!target.closest('.site-footer')))continue;
      if(CSS.supports('animation-timeline:view()')&&target.closest('.motion-photo,[data-node-id="495:6805"],[data-node-id="495:6808"]'))continue;
      let parent=target.parentElement,nested=false;
      while(parent&&parent!==main){if(kinds.has(parent)&&tracked.has(parent)){nested=true;break}parent=parent.parentElement}
      if(nested)continue;
      tracked.add(target);target.classList.add('motion-waiting');observer.observe(target);
    }

    cleanup=()=>{
      stopHistory();stopCount();
      animations.forEach(a=>a.cancel());camera.disconnect();observer.disconnect();cancelAnimationFrame(frameId);
      window.removeEventListener('isep:hero',enter);window.removeEventListener('scroll',schedule);window.removeEventListener('resize',schedule);
      tracked.forEach(n=>n.classList.remove('motion-waiting'));
      photos.forEach((img,frame)=>{frame.classList.remove('photo-viewport');img.classList.remove('travelling-photo');img.style.removeProperty('--photo-shift');img.style.removeProperty('--photo-scale')});
      if(heroCopy){heroCopy.style.removeProperty('opacity');heroCopy.style.removeProperty('translate')}
    };
  }
  setup();preference.addEventListener('change',setup);return ()=>{cleanup();preference.removeEventListener('change',setup)};
}
