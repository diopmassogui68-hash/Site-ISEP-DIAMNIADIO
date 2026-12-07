import {useEffect,useLayoutEffect,useRef,useState} from 'react';
import {createRoot} from 'react-dom/client';
import {flushSync} from 'react-dom';
import {installNavigation,followLink} from './navigation.js';
import {Header,Footer} from './SiteChrome.jsx';
import CompactPage,{linkFor} from './CompactPage.jsx';
import Information from './Information.jsx';
import {pages,pageLink} from './routes.js';
import {observeReveals} from './motion.js';
import {enhanceDesktop} from './enhance.js';
import {startSmoothScroll,scrollToElement} from './smooth.js';

function getViewport(){return document.documentElement.clientWidth}
function App({Page,current,content}){
 const [width,setWidth]=useState(getViewport);
 const compact=width<1024, root=useRef(null);
 useEffect(()=>{const observer=new ResizeObserver(()=>setWidth(getViewport()));observer.observe(document.documentElement);return ()=>observer.disconnect()},[]);
 useLayoutEffect(()=>{
 const main=root.current;
 if(!main)return;
 const normalize=s=>s.trim().replace(/\s+/g,' ');
 const blocks=[...main.querySelectorAll('p,h1,h2,h3')];
 const bookmarks={'Questions fréquentes':'faq','Candidature Rapide':'admissions','Contacts par Département':'scolarite','Parcours Académique':'programme','Cursus Académique':'programme'};
 for(const block of blocks){const name=bookmarks[normalize(block.textContent)];if(name&&!main.querySelector('#'+name))block.id=name}
 if(!compact){
 for(const block of blocks){
 if(block.closest('a,button,[data-name="Main Footer Body"],[data-name="TopNavBar"]')||block.querySelector('a'))continue;
 const text=normalize(block.textContent);
 const href=/^découvrir le programme$/i.test(text)&&main.querySelector('#programme')?pageLink(current)+'#programme':linkFor({text});
 if(!href||text==='Contactez-nous')continue;
 const a=document.createElement('a');a.href=href;a.append(...block.childNodes);block.append(a);
 }
 for(const control of main.querySelectorAll('a:not([href]),button:not([data-local])')){
 const text=normalize(control.textContent);
 let href=linkFor({text});
 if(!href && /^découvrir le programme$/i.test(text)&&main.querySelector('#programme'))href=pageLink(current)+'#programme';
 if(href){if(control.tagName==='A')control.setAttribute('href',href);else control.onclick=()=>followLink(href)}
 }
 enhanceDesktop(main);
 }
 const fragment=location.hash.slice(1);if(fragment)scrollToElement(document.getElementById(decodeURIComponent(fragment)),{instant:true});
 const stopMotion=observeReveals(main,content?.cover);
 window.dispatchEvent(new CustomEvent('isep:ready',{detail:content?.cover}));
 return stopMotion;
 },[compact,current]);
 const home=current.key==='accueil';
 const screenWidth=Math.min(width,document.documentElement.getBoundingClientRect().width);
 const scale=home?screenWidth/1440:Math.min(width/1440,1.25);
 const frameHeight=(current.height-1155-81)*scale;
 // The desktop export reserves 734 design pixels for the hero and 408 for the
 // graduation photograph. Let each use a viewport and shift later sections by the difference.
 const homeStyle=home?{'--home-screen-width':screenWidth+'px','--art-screen-height':`calc(100svh / ${scale})`}:undefined;
 return <><Header current={current}/><div ref={root} className={home?'home-layout':undefined} style={homeStyle}>{!Page?<Information/>:compact?<CompactPage content={content} current={current}/>:<main className="desktop-frame" style={{width:1440*scale,height:home?`calc(${frameHeight-(734+408)*scale}px + 200svh)`:frameHeight}}><div className="desktop-art" style={{height:current.height,transform:'scale('+scale+')',top:-81*scale}}><Page/></div></main>}</div><Footer/></>;
}
function initialRoute(key){
 const legacy=new URLSearchParams(location.search).get('page');
 const match=pages.find(p=>p.key===legacy);
 if(match){location.replace(pageLink(match)+location.hash);return null}
 if(/^https?:$/.test(location.protocol)&&location.pathname.endsWith('/index.html')){
   history.replaceState(history.state,'',location.pathname.slice(0,-10)+location.search+location.hash);
 }
 return pages.find(p=>p.key===key)||{key:'informations'};
}
export function mount(key,Page,content){
 const current=initialRoute(key);if(!current)return;
 startSmoothScroll();
 createRoot(document.getElementById('root')).render(<App current={current} Page={Page} content={content}/>);
}
export async function startSite(loaders){
 const current=initialRoute(document.documentElement.dataset.page);if(!current)return;
 startSmoothScroll();
 const cache=new Map();
 function load(key){
   if(!cache.has(key))cache.set(key,loaders[key]().catch(error=>{cache.delete(key);throw error}));
   return cache.get(key);
 }
 const root=createRoot(document.getElementById('root'));
 const render=(current,data)=>flushSync(()=>root.render(<App current={current} {...data}/>));
 render(current,await load(current.key));
 installNavigation(load,render);
}

