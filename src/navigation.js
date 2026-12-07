import {pages} from './routes.js';
import {scrollToY,scrollToElement} from './smooth.js';

const routes=[...pages,{key:'informations',path:'informations',label:'Informations'}];
const warmCovers=new Set();

function warmCover(src){
  if(!src||warmCovers.has(src))return;
  warmCovers.add(src);
  const img=new Image();
  img.src=src;
}

export function installNavigation(load, render) {
  const base=new URL(document.baseURI);
  const routeMap=new Map(routes.map(route=>[new URL(route.path ? route.path+'/' : './',base).pathname,route]));
  const positions=new Map();
  let currentId=history.state?.isepEntry || crypto.randomUUID();
  let revision=0, transition;
  history.replaceState({...history.state,isepEntry:currentId},'');
  history.scrollRestoration='manual';
  const save=()=>positions.set(currentId,scrollY);
  window.addEventListener('scroll',save,{passive:true});

  function resolve(url) {
    if(url.origin!==base.origin)return;
    return routeMap.get(url.pathname.replace(/index\.html$/,'').replace(/\/?$/,'/'));
  }
  function prefetch(url){
    const route=resolve(url);
    if(!route)return;
    load(route.key).then(data=>warmCover(data?.content?.cover)).catch(()=>{});
  }
  const warmMain=()=>{
    for(const key of ['formations','actualites','a-propos','partenariat','contact']){
      if(document.documentElement.dataset.page!==key){
        load(key).then(data=>warmCover(data?.content?.cover)).catch(()=>{});
      }
    }
  };
  if(typeof requestIdleCallback==='function')requestIdleCallback(warmMain,{timeout:2000});
  else setTimeout(warmMain,900);

  async function navigate(url,back=false) {
    const route=resolve(url);
    if(!route)return;
    if(!back&&url.pathname===location.pathname&&!url.hash){scrollToY(0,{instant:false});return}
    save();
    const ticket=++revision;
    try{transition?.skipTransition?.()}catch{}
    document.documentElement.dataset.navLoading='1';
    let data;
    try {
      data=await load(route.key);
      warmCover(data?.content?.cover);
    }catch{
      if(ticket===revision)delete document.documentElement.dataset.navLoading;
      if(ticket===revision)location.assign(url.href);
      return;
    }finally{
      if(ticket===revision)delete document.documentElement.dataset.navLoading;
    }
    if(ticket!==revision)return;
    const id=back?(history.state?.isepEntry||crypto.randomUUID()):crypto.randomUUID();
    const y=back?positions.get(id):undefined;
    function commit(){
      if(ticket!==revision)return;
      if(!back)history.pushState({isepEntry:id},'',url);
      currentId=id;
      document.title=route.label+' · ISEP Amadou Trawaré de Diamniadio';
      document.documentElement.dataset.page=route.key;
      delete document.documentElement.dataset.entrance;
      document.documentElement.dataset.navigated='1';
      scrollToY(y??0);
      render(route,data);
      const target=document.getElementById(decodeURIComponent(url.hash.slice(1)));
      if(y==null && target)scrollToElement(target,{instant:true});
      else scrollToY(y??0);
      const main=document.querySelector('main');
      if(main){main.tabIndex=-1;main.focus({preventScroll:true})}
    }
    if(document.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches){
      try{
        transition=document.startViewTransition(commit);
        transition.ready.catch(()=>{});
      }catch{commit()}
    }else commit();
  }
  const maybePrefetch=event=>{
    const link=event.target.closest?.('a[href]');
    if(!link)return;
    try{prefetch(new URL(link.href))}catch{}
  };
  document.addEventListener('pointerover',maybePrefetch,{passive:true});
  document.addEventListener('touchstart',maybePrefetch,{passive:true});
  document.addEventListener('focusin',maybePrefetch,{passive:true});
  document.addEventListener('click',event=>{
    const link=event.target.closest?.('a[href]');
    if(!link || event.defaultPrevented || event.button!==0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || link.hasAttribute('download') || link.target && link.target!=='_self')return;
    const url=new URL(link.href);
    if(!resolve(url))return;
    event.preventDefault();
    const anchor=url.hash&&url.pathname===location.pathname&&document.getElementById(decodeURIComponent(url.hash.slice(1)));
    if(anchor){history.replaceState(history.state,'',url);scrollToElement(anchor);return}
    navigate(url);
  });
  window.addEventListener('popstate',()=>navigate(new URL(location.href),true));
  window.addEventListener('isep:navigate',event=>{
    const url=new URL(event.detail,base);
    if(resolve(url)){event.preventDefault();navigate(url)}
  });
  return navigate;
}

export function followLink(href){
  if(window.dispatchEvent(new CustomEvent('isep:navigate',{detail:href,cancelable:true})))location.assign(href);
}

