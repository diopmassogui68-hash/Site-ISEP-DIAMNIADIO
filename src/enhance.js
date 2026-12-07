// The desktop pages are exported from Figma, so their fields and some buttons
// are drawings. This module turns them into working controls.
import {followLink} from './navigation.js';
import {sitePath} from './routes.js';
import {scrollToElement} from './smooth.js';

const chrome='[data-name="Main Footer Body"],[data-name="TopNavBar"]';
const MAIL='contact@isepat.edu.sn';
const norm=s=>(s||'').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/[’']/g,"'").replace(/\s+/g,' ').trim();
const flat=s=>norm(s).replace(/\s/g,'');

let toastTimer;
export function toast(text,error=false){
  let t=document.querySelector('.site-toast');
  if(!t){t=document.createElement('div');t.className='site-toast';t.setAttribute('role','status');document.body.append(t)}
  t.textContent=text;t.classList.toggle('error',error);
  requestAnimationFrame(()=>t.classList.add('show'));
  clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove('show'),4200);
}

function mailto(subject,body){location.href='mailto:'+MAIL+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body)}

// Place a real <input>/<textarea> exactly over a drawn field.
function liveField(box){
  if(box.dataset.live)return box.querySelector('.live-field');
  box.dataset.live='field';
  const lines=[...box.querySelectorAll('p')];
  const hint=lines.map(p=>p.textContent.trim()).join(' ');
  const multi=box.dataset.name==='Textarea';
  const field=document.createElement(multi?'textarea':'input');
  if(!multi)field.type=/@|e-?mail/i.test(hint)?'email':'text';
  field.placeholder=hint;field.required=true;field.className='live-field';
  if(field.type==='email')field.autocomplete='email';
  const label=box.parentElement&&[...box.parentElement.querySelectorAll('p')].find(p=>!box.contains(p));
  field.setAttribute('aria-label',(label?.textContent||hint).trim());
  const first=lines[0];
  if(first){
    const k=box.getBoundingClientRect().width/box.offsetWidth||1;
    const b=box.getBoundingClientRect(),r=first.getBoundingClientRect(),cs=getComputedStyle(first);
    field.style.font=cs.font;field.style.letterSpacing=cs.letterSpacing;
    field.style.setProperty('--hint',cs.color);
    field.style.color=cs.color==='rgb(255, 255, 255)'?'#fff':'#321607';
    field.style.paddingLeft=Math.max(0,(r.left-b.left)/k)+'px';
    field.style.paddingRight='12px';
    if(multi)field.style.paddingTop=Math.max(0,(r.top-b.top)/k)+'px';
  }
  if(getComputedStyle(box).position==='static')box.style.position='relative';
  lines.forEach(p=>p.style.visibility='hidden');
  box.classList.add('live-box');box.append(field);
  return field;
}

function check(fields){
  for(const f of fields){
    if(!f.value.trim()){f.focus();toast('Merci de remplir le champ « '+f.getAttribute('aria-label')+' ».',true);return false}
    if(!f.checkValidity()){f.focus();toast('Cette adresse e-mail ne semble pas valide.',true);return false}
  }
  return true;
}

function control(node,action,label){
  if(node.dataset.live)return;
  node.dataset.live='control';
  node.classList.add('live-control');
  if(!/^(A|BUTTON)$/.test(node.tagName)){node.setAttribute('role','button');node.tabIndex=0}
  if(label)node.setAttribute('aria-label',label);
  node.addEventListener('click',action);
  node.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();action(e)}});
}

const go=href=>()=>followLink(href);
const toText=(root,pattern)=>()=>{
  const hit=[...root.querySelectorAll('p')].find(p=>pattern.test(norm(p.textContent)));
  scrollToElement(hit);
};

function partnershipForm(art){
  const form=art.querySelector('[data-name="Section - Partnership Form"]');
  if(!form)return;
  const fields=[...form.querySelectorAll('[data-name="Input"],[data-name="Textarea"]')].map(liveField);
  const send=[...form.querySelectorAll('[data-name="Button"]')].find(b=>/envoyer/.test(norm(b.textContent)));
  if(send)control(send,()=>{
    if(!check(fields))return;
    const [company,name,email,message]=fields.map(f=>f.value.trim());
    mailto('Demande de partenariat – '+company,[message,'','Entreprise : '+company,'Contact : '+name,'E-mail : '+email].join('\n'));
    toast('Votre messagerie s’ouvre : il ne reste plus qu’à envoyer la demande.');
  });
}

function newsTools(art){
  const filters=art.querySelector('[data-name="Section - Categories Filter"]');
  const grid=art.querySelector('[data-name="Section - News Feed - Bento Grid Layout"]');
  if(filters&&grid){
    const buttons=[...filters.querySelectorAll('[data-name="Button"]')];
    const cards=[...grid.querySelectorAll('[data-name^="Featured Article"],[data-name^="Side Article"],[data-name="Article"],[data-name^="Row "]')].filter((c,_,all)=>!all.some(o=>o!==c&&o.contains(c)));
    cards.forEach(c=>c.dataset.newsCard='');
    const look=b=>{const s=getComputedStyle(b);return {background:s.backgroundColor,color:getComputedStyle(b.querySelector('p')||b).color,borderColor:s.borderColor}};
    const on=look(buttons[0]),off=look(buttons[1]||buttons[0]);
    const paint=active=>buttons.forEach(b=>{
      const s=b===active?on:off;
      b.style.transition='background-color .45s ease,color .45s ease,translate .5s cubic-bezier(.16,1,.3,1)';
      b.style.backgroundColor=s.background;b.style.borderColor=s.borderColor;
      b.querySelectorAll('p').forEach(p=>{p.style.color=s.color;p.style.transition='color .45s ease'});
      b.setAttribute('aria-pressed',String(b===active));
    });
    buttons.forEach((b,i)=>control(b,()=>{
      paint(b);
      const key=norm(b.textContent).replace(/s\b/g,'');
      let shown=0;
      cards.forEach(card=>{
        const match=i===0||norm(card.textContent).replace(/s\b/g,'').includes(key);
        card.classList.toggle('news-dimmed',!match);
        if(match){shown++;card.animate([{scale:.97,opacity:.6},{scale:1,opacity:1}],{duration:700,easing:'cubic-bezier(.16,1,.3,1)'})}
      });
      if(i&&!shown)toast('Aucune actualité dans cette catégorie pour le moment.');
    }));
  }
  const pager=art.querySelector('[data-name="Section - Pagination"]');
  pager?.querySelectorAll('[data-name="Button"]').forEach(b=>{
    if(b.textContent.trim()==='1'){b.setAttribute('aria-current','page');return}
    b.dataset.live='control';b.classList.add('live-control');b.setAttribute('aria-disabled','true');
    b.title='Toutes les actualités sont affichées sur cette page';
  });
  const letter=art.querySelector('[data-name="Newsletter Section"]');
  if(letter&&!letter.closest(chrome)){
    const field=letter.querySelector('[data-name="Input"]');
    const input=field&&liveField(field);
    const join=[...letter.querySelectorAll('[data-name="Button"]')].find(b=>/abonner/.test(norm(b.textContent)));
    if(input&&join){
      const submit=()=>{if(!check([input]))return;mailto('Inscription à la newsletter','Bonjour, je souhaite recevoir la newsletter de l’ISEP à cette adresse : '+input.value.trim());toast('Merci ! Terminez l’inscription depuis votre messagerie.')};
      control(join,submit);
      input.addEventListener('keydown',e=>{if(e.key==='Enter')submit()});
    }
  }
}

export function enhanceDesktop(main){
  const art=main.querySelector('.desktop-art');
  if(!art)return;
  partnershipForm(art);
  newsTools(art);
  const actions=[
    [/^explorer les poles$/,toText(art,/^filieres tic$/)],
    [/^voir le detail des filieres$/,go(sitePath('./formations/apd/'))],
    [/^consulter la brochure$/,go(sitePath('./formations/ema/'))],
    [/^voir tout l'album$/,go(sitePath('./actualites/'))],
    [/^devenirpartenaire$/,()=>scrollToElement(art.querySelector('[data-name="Section - Partnership Form"]'))],
    [/^contacterl'isep$/,go(sitePath('./contact/'))],
    [/^consulter l'annuaire partenaires$/,()=>scrollToElement(art.querySelector('[data-name="Section - Partners Gallery"]'))],
  ];
  for(const node of art.querySelectorAll('[data-name="Button"],[data-name="Link"],button')){
    if(node.dataset.live||node.closest(chrome)||node.closest('a[href],form')||node.onclick)continue;
    const text=norm(node.textContent),squashed=flat(node.textContent);
    const hit=actions.find(([pattern])=>pattern.test(text)||pattern.test(squashed));
    if(hit)control(node,hit[1]);
  }
  // « Suivez-nous » icons on the contact page.
  const follow=[['495:10966','LinkedIn','https://www.linkedin.com/company/isep-amadou-traware-diamniadio'],['495:10969','Facebook','https://web.facebook.com/ISEPDD/'],['495:10972','YouTube','https://www.youtube.com/c/ISEPDiamniadio']];
  for(const [id,name,url] of follow){
    const link=art.querySelector('[data-node-id="'+id+'"]')?.closest('[data-name="Link"]');
    if(link)control(link,()=>window.open(url,'_blank','noopener'),'ISEP Diamniadio sur '+name);
  }
  // Any drawn field left (e.g. a search box) still accepts typing.
  art.querySelectorAll('[data-name="Input"],[data-name="Textarea"]').forEach(box=>{if(!box.closest(chrome))liveField(box)});
}
