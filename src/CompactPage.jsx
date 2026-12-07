import {useState} from 'react';
import CampusStrip from './CampusStrip.jsx';
import {sitePath} from './routes.js';
import {courses,courseNames} from './SiteChrome.jsx';
import {pages,pageLink} from './routes.js';
import MessageForm from './MessageForm.jsx';
import Icon,{iconNames} from './Icon.jsx';

// A long quotation (the director's letter) opens on demand.
function Quote({block}){
 const [open,setOpen]=useState(false);
 const text=block.quote.replace(/^["«“]\s*|\s*["»”]$/g,''),long=text.length>420;
 return <figure className={'m-pullquote'+(long?' m-letter':'')} data-open={open?'':undefined} data-reveal="card"><blockquote>{text}</blockquote>
  {long&&<button type="button" className="m-letter-toggle" aria-expanded={open} onClick={()=>setOpen(o=>!o)}>{open?'Réduire':'Lire toute la lettre'}</button>}
  {block.sign.length>0&&<figcaption>{block.sign.map((s,i)=>i?<span key={i}>{s}</span>:<strong key={i}>{s}</strong>)}</figcaption>}</figure>;
}

export function linkFor(item){
 const legacy=item.href?.match(/page=([^&]+)/)?.[1];
 const course=courses.find(p=>new RegExp('\\b'+p.label+'\\b','i').test(item.text||''));
 if(legacy){const p=pages.find(p=>p.key===legacy);if(p)return pageLink(p)}
 if(course && item.text.length<85 && !item.text.includes('?'))return pageLink(course);
 if(/^(candidater|postuler|déposer une candidature)/i.test(item.text))return sitePath("./contact/")+"#admissions";
 if(/^(découvrir (nos filières|les formations)|explorer les pôles)/i.test(item.text))return sitePath("./formations/");
 if(/^(devenir partenaire|nos partenaires)/i.test(item.text))return sitePath("./partenariat/");
 if(/^(toute l.actualité|voir les actualités)/i.test(item.text))return sitePath("./actualites/");
 if(/^(nous contacter|contactez-nous)$/i.test(item.text))return sitePath("./contact/");
 if(/^contacter l.isep$/i.test(item.text))return sitePath("./contact/");
 if(/^(en savoir \+|voir plus|objectifs stratégiques)/i.test(item.text))return sitePath("./a-propos/");
 if(/^(visiter nos départements|pôle informatique|pôle automobile|explorer les pôles)$/i.test(item.text))return sitePath("./formations/");
 if(/^lire la suite$/i.test(item.text))return sitePath("./actualites/");
 if(/^12\+ partenaires tech$/i.test(item.text))return sitePath("./partenariat/");
 if(/^itinéraire$/i.test(item.text))return 'https://www.google.com/maps/search/?api=1&query=ISEP+Amadou+Traware+Diamniadio';
 if(/^[\w.+-]+@[\w.-]+\.[a-z]{2,}$/i.test(item.text))return 'mailto:'+item.text;
}
export function Catalog(){return <div className="catalog-list">{courses.map((p,i)=><a href={pageLink(p)} key={p.key} data-reveal="card"><strong>{p.label}</strong><span>{courseNames[i]}</span><b aria-hidden="true">↗</b></a>)}</div>}

// ---------- Reading the exported content ----------
// The page content is a flat list of lines. These helpers recognise what each
// group of lines is (key figures, cards, testimonials…) so mobile gets real components.
const GRADUATION='9aeb95da-83f4-4031-94e6-7448586e3e37';
const isNumber=t=>/^[+]?\d[\d\s.,]*[+%]?(\s?m²)?$/.test(t.trim());
const isUpper=t=>t===t.toUpperCase()&&/[A-ZÀ-Ý]/.test(t)&&t.length<48;
const isQuote=t=>/^["«“]/.test(t.trim());
const closesQuote=t=>/["»”]\s*$/.test(t.trim());
const isCourse=t=>/\s[-–]\s?[A-Z][A-Za-z]{1,6}$/.test(t.trim());

function kind(item,current){
 if(item.form)return 'form';
 if(item.image)return 'img';
 const t=item.text.trim();
 if(iconNames.includes(t))return 'icon';
 if(/^découvrir le programme$/i.test(t)||linkFor(item))return 'link';
 if(isNumber(t))return 'num';
 if(item.size>=32)return 'H';
 if(item.size>=19)return 'h';
 if(isQuote(t))return 'quote';
 if(isUpper(t))return 'label';
 return t.length<42?'short':'text';
}

function parse(items,current){
 const tokens=items.map(item=>({item,k:kind(item,current),t:(item.text||'').trim()}));
 const blocks=[];
 let i=0;
 const at=(n,...ks)=>tokens[n]&&ks.includes(tokens[n].k);
 const push=(type,data)=>{const last=blocks.at(-1);if(last&&last.type===type&&last.list)last.items.push(data);else blocks.push({type,list:true,items:[data]})};
 while(i<tokens.length){
  const tk=tokens[i];
  // Contact details: « Téléphone » + value.
  // A form drawn in the design: small uppercase labels with placeholders, then « Envoyer ».
  if(tk.k==='label'&&tk.item.size<=11&&tokens[i+1]&&tokens[i+2]?.item.size<=11){
   const fields=[];let j=i;
   while(tokens[j]&&tokens[j].item.size<=11&&tokens[j+1]){fields.push({label:tokens[j].t,placeholder:tokens[j+1].t});j+=2}
   const send=/^envoyer/i.test(tokens[j]?.t||'')?tokens[j++].t:'Envoyer';
   blocks.push({type:'drawnForm',fields,send});i=j;continue;
  }
  // Key figures written as headings: « 2 Départements », « 1509 Apprenants »…
  const big=t=>/^\+?\d[\d\s.,]*[+%]?\s+\D/.test(t);
  if(tk.k==='H'&&big(tk.t)&&(big(tokens[i+1]?.t||'')||big(tokens[i-1]?.t||''))){
   const m=tk.t.match(/^(\+?\d[\d\s.,]*[+%]?)\s+(.+)$/);push('stats',{value:m[1].trim(),label:m[2]});i++;continue;
  }
  // Title + description pairs without a heading size: cards.
  if(at(i,'short')&&at(i+1,'text')&&((at(i+2,'short')&&at(i+3,'text'))||blocks.at(-1)?.type==='features')&&!/^(adresse|téléphone|email)/iu.test(tk.t)){
   push('features',{title:tk.t,text:tokens[i+1].t});i+=2;continue;
  }
  if(/^(adresse|téléphone|tél|email|e-mail|horaires)\s*:?$/iu.test(tk.t)&&tokens[i+1]&&tokens[i+1].t&&!at(i+1,'H','h')){
   push('info',{label:tk.t,value:tokens[i+1].t});i+=2;continue;
  }
  // Newsletter: email placeholder + subscribe action.
  if(/adresse e-?mail/i.test(tk.t)&&/abonner/i.test(tokens[i+1]?.t||'')){
   blocks.push({type:'newsletter',placeholder:tk.t,action:tokens[i+1].t});i+=2;continue;
  }
  // Key figure: number + short label.
  if(tk.k==='num'&&at(i+1,'label','short','h')&&!(at(i+2,'text')&&tokens[i+2].t.length>40)){
   push('stats',{value:tk.t,label:tokens[i+1].t});i+=2;continue;
  }
  // Numbered card: « 01 » + title + description.
  if(tk.k==='num'&&at(i+1,'short','h','label')&&at(i+2,'text')){
   push('numbered',{num:tk.t,title:tokens[i+1].t,text:tokens[i+2].t});i+=3;continue;
  }
  // Media card: picture + optional label + title + optional text + optional action.
  if(tk.k==='img'&&!tk.item.image.includes(GRADUATION)){
   let j=i+1,label,title,text,action,role;
   if(at(j,'label','short')&&at(j+1,'h')){label=tokens[j].t;j++}
   if(at(j,'h')){title=tokens[j].t;j++;
     if(at(j,'label')){role=tokens[j].t;j++}
     else{
      if(at(j,'text','short')&&!at(j+1,'h')){text=tokens[j].t;j++}
      if(at(j,'link','short')&&(!at(j+1,'h')||at(j,'link'))){action=tokens[j];j++}
     }
     if(role&&!label&&!text){push('people',{image:tk.item,name:title,role});i=j;continue}
     push('media',{image:tk.item,label,title,text,action});i=j;continue;
   }
  }
  // Testimonial: name + role + quote (possibly over several lines), in either order.
  if((tk.k==='short'||tk.k==='h')&&at(i+1,'label','short')&&at(i+2,'quote')||(tk.k==='h'&&at(i+1,'short')&&at(i+2,'quote'))){
   let j=i+2,quote=tokens[j].t;j++;
   while(!closesQuote(quote)&&at(j,'text','short')){quote+=' '+tokens[j].t;j++}
   let role=tokens[i+1].t;
   if(at(j,'label')){role=tokens[j].t;j++}
   push('testimonials',{name:tk.t,role,quote});i=j;continue;
  }
  // Pull quote, optionally signed.
  if(tk.k==='quote'){
   let j=i+1,quote=tk.t;
   while(!closesQuote(quote)&&at(j,'text','short')&&!isQuote(tokens[j].t)){quote+=' '+tokens[j].t;j++}
   const sign=[];
   while(sign.length<2&&at(j,'short','text','label')&&tokens[j].t.length<90){sign.push(tokens[j].t);j++}
   blocks.push({type:'quote',quote,sign});i=j;continue;
  }
  // Feature card: (icon) + title + description.
  if((tk.k==='icon'&&at(i+1,'h','short')&&at(i+2,'text'))||(tk.k==='h'&&at(i+1,'text')&&blocks.at(-1)?.type!=='heading-lead')){
   const icon=tk.k==='icon'?tk.t:null;const j=icon?i+1:i;
   push('features',{icon,title:tokens[j].t,text:tokens[j+1].t});i=j+2;continue;
  }
  if(tk.k==='link'){
   push(isCourse(tk.t)?'courses':'buttons',tk);i++;continue;
  }
  if(tk.k==='img'){
   const run=[];let j=i;
   while(at(j,'img')){run.push(tokens[j].item);j++}
   if(run.length>1){blocks.push({type:'gallery',images:run});i=j;continue}
   if(at(j,'num')&&at(j+1,'label','short')){blocks.push({type:'figure',image:run[0],badge:[tokens[j].t,tokens[j+1].t]});i=j+2;continue}
   blocks.push({type:'figure',image:run[0]});i=j;continue;
  }
  if(tk.k==='label'&&at(i+1,'H')){blocks.push({type:'eyebrow',text:tk.t});i++;continue}
  if(tk.k==='H'){blocks.push({type:'heading',text:tk.t});i++;continue}
  if(tk.k==='h'){blocks.push({type:'subheading',text:tk.t});i++;continue}
  if(tk.k==='form'){blocks.push({type:'form',admission:tk.item.form==='admissions'});i++;continue}
  // Runs of short lines become chips (stack, filters) or a tidy list.
  if(tk.k==='short'||tk.k==='label'){
   const run=[];let j=i;
   while(at(j,'short','label')){run.push(tokens[j].t);j++}
   if(run.length>=3){blocks.push({type:run.every(t=>t.length<=26)?'chips':'rows',items:run});i=j;continue}
  }
  blocks.push({type:tk.k==='label'?'label':'text',text:tk.t});i++;
 }
 return blocks;
}

function Action({tk,current,className='m-button'}){
 const href=/^découvrir le programme$/i.test(tk.t)?pageLink(current)+'#programme':linkFor(tk.item);
 return href?<a className={className} href={href}>{tk.t}</a>:<span className={className}>{tk.t}</span>;
}

function Block({block,current,page}){
 switch(block.type){
  case 'heading':return <h2 className="m-title" data-reveal="title">{block.text}</h2>;
  case 'subheading':return <h3 className="m-subtitle" data-reveal="rise">{block.text}</h3>;
  case 'eyebrow':return <p className="m-eyebrow" data-reveal="rise">{block.text}</p>;
  case 'label':return <p className="m-label" data-reveal="rise">{block.text}</p>;
  case 'text':return <p className="m-text" data-reveal="rise">{block.text}</p>;
  case 'form':return <div className="m-form" data-reveal="card"><MessageForm admission={block.admission}/></div>;
  case 'stats':return <dl className={'m-stats'+(block.items.length%2?' odd':'')}>{block.items.map(s=><div key={s.label} data-reveal="card"><dt>{s.label}</dt><dd className="m-stat-value">{s.value}</dd></div>)}</dl>;
  case 'info':return <dl className="m-info" data-reveal="card">{block.items.map(r=>{const href=/@/.test(r.value)?'mailto:'+r.value:/^\+?\d[\d\s]{6,}$/.test(r.value)?'tel:'+r.value.replace(/\s/g,''):null;return <div key={r.label}><dt>{r.label}</dt><dd>{href?<a href={href}>{r.value}</a>:r.value}</dd></div>})}</dl>;
  case 'drawnForm':return <form className="m-form m-drawn-form" data-reveal="rise" onSubmit={e=>{e.preventDefault();const d=new FormData(e.currentTarget);const body=block.fields.map((f,k)=>f.label+' : '+(d.get('f'+k)||'')).join('\n');location.href='mailto:contact@isepat.edu.sn?subject='+encodeURIComponent('Demande de partenariat')+'&body='+encodeURIComponent(body)}}>{block.fields.map((f,k)=><label key={f.label}><span>{f.label.toLowerCase()}</span>{f.placeholder.length>50?<textarea name={'f'+k} rows="4" placeholder={f.placeholder}/>:<input name={'f'+k} type={/email/i.test(f.label)?'email':'text'} required={k<2} placeholder={f.placeholder.replace(/^Ex\s*:\s*/,'')}/>}</label>)}<button className="m-button">{block.send.charAt(0)+block.send.slice(1).toLowerCase()}</button></form>;
  case 'newsletter':return <form className="m-newsletter" data-reveal="rise" onSubmit={e=>{e.preventDefault();const f=e.currentTarget;f.dataset.done='1';f.querySelector('button').textContent='Merci, à bientôt !'}}><input type="email" required placeholder={block.placeholder} aria-label={block.placeholder}/><button className="m-button">{block.action}</button></form>;
  case 'numbered':return <ol className="m-numbered">{block.items.map(n=><li key={n.num+n.title} data-reveal="card"><span>{n.num}</span><div><h3>{n.title}</h3><p>{n.text}</p></div></li>)}</ol>;
  case 'features':return <div className="m-features">{block.items.map(f=><article key={f.title} data-reveal="card">{f.icon&&<span className="m-feature-icon"><Icon name={f.icon} size={28}/></span>}<h3>{f.title}</h3><p>{f.text}</p></article>)}</div>;
  case 'media':return <div className={'m-media'+(block.items.length>2?' m-carousel':'')}>{block.items.map((m,i)=><article key={i} className="m-media-card" data-reveal="card" data-category={m.label}>
   <div className="m-media-photo"><img src={m.image.image} alt="" loading="lazy" width={m.image.width} height={m.image.height}/>{m.label&&<span>{m.label}</span>}</div>
   <div className="m-media-body"><h3>{m.title}</h3>{m.text&&<p>{m.text}</p>}{m.action&&<Action tk={m.action} current={current} className="m-text-link"/>}</div></article>)}</div>;
  case 'people':return <div className="m-people">{block.items.map(p=><figure key={p.name} data-reveal="card"><img src={p.image.image} alt={p.name} loading="lazy"/><figcaption><strong>{p.name}</strong><span>{p.role}</span></figcaption></figure>)}</div>;
  case 'testimonials':return <div className="m-testimonials m-carousel">{block.items.map(t=><figure key={t.name} data-reveal="card"><span className="m-quote-mark" aria-hidden="true">“</span><blockquote>{t.quote.replace(/^["«“]\s*|\s*["»”]$/g,'')}</blockquote><figcaption><strong>{t.name}</strong><span>{t.role}</span></figcaption></figure>)}</div>;
  case 'quote':return <Quote block={block}/>;
  case 'courses':return <ul className="m-courses">{block.items.map(tk=>{const [name,code]=tk.t.split(/\s[-–]\s?(?=[A-Z][A-Za-z]{1,6}$)/);return <li key={tk.t} data-reveal="rise"><a href={linkFor(tk.item)}><span className="m-course-code">{code}</span><span className="m-course-name">{name}</span><span aria-hidden="true">→</span></a></li>})}</ul>;
  case 'buttons':return <div className="m-buttons" data-reveal="rise">{block.items.map((tk,i)=><Action key={tk.t} tk={tk} current={current} className={'m-button'+(i?' secondary':'')}/>)}</div>;
  case 'gallery':return <div className="m-gallery m-carousel">{block.images.map(img=><figure key={img.image} data-reveal="card"><img src={img.image} alt="" loading="lazy" width={img.width} height={img.height}/></figure>)}</div>;
  case 'figure':return <figure className="m-figure" data-reveal="photo"><img src={block.image.image} alt="" loading="lazy" width={block.image.width} height={block.image.height}/>{block.badge&&<figcaption><strong>{block.badge[0]}</strong><span>{block.badge[1]}</span></figcaption>}</figure>;
  case 'chips':return <ul className={'m-chips'+(page==='actualites'?' m-filters':'')} data-reveal="rise">{block.items.map(c=><li key={c}>{c}</li>)}</ul>;
  case 'rows':return <ul className="m-rows">{block.items.map(r=><li key={r} data-reveal="rise">{/@/.test(r)?<a href={'mailto:'+r.match(/[\w.+-]+@[\w.-]+\.[a-z]{2,}/i)?.[0]}>{r}</a>:r}</li>)}</ul>;
 }
 return null;
}


function Section({items,index,current}){
 const page=current.key;
 if(items.every(it=>/^(\d+|\.\.\.|…)$/.test((it.text||'').trim())))return null; // pagination drawing
 if(items.some(it=>it.image?.includes(GRADUATION)))
  return <><SectionBody items={items.filter(it=>!it.image?.includes(GRADUATION))} index={index} current={current}/>
   <figure className="graduation-panorama" data-composed-section=""><img src={items.find(it=>it.image?.includes(GRADUATION)).image} alt="Promotion de l’ISEP lors de la remise des diplômes" width="2048" height="1418"/></figure></>;
 return <SectionBody items={items} index={index} current={current}/>;
}

function SectionBody({items,index,current}){
 const page=current.key;
 const blocks=parse(items,current);
 const dark=blocks.some(b=>b.type==='stats'&&b.items.length>=3);
 const id=page==='a-propos'&&index===0?'notre-histoire':page==='accueil'&&index===7?'campus-figures-title':undefined;
 return <section className={'m-section'+(dark?' m-dark':index%2?' m-tint':'')} id={id} data-page-section={index}>
  <div className="m-inner">{blocks.map((b,i)=><Block key={i} block={b} current={current} page={page}/>)}</div>
 </section>;
}

function Hero({content,current}){
 const items=content.hero.filter(i=>!i.image);
 const title=items.find(i=>i.size>=32);
 const before=items.slice(0,items.indexOf(title)).filter(i=>!linkFor(i));
 const rest=items.slice(items.indexOf(title)+1);
 const links=rest.filter(i=>linkFor(i)||/^découvrir le programme$/i.test(i.text));
 const texts=rest.filter(i=>!links.includes(i));
 return <section className="compact-hero">
  {content.cover&&<img className="compact-cover" src={content.cover} alt="" fetchPriority="high"/>}
  <div>
   {before.map((i,n)=><p key={n} className="m-hero-eyebrow">{i.text}</p>)}
   {title&&<h1>{title.text}</h1>}
   {texts.map((i,n)=><p key={n} className="m-hero-text">{i.text}</p>)}
   {links.length>0&&<div className="m-hero-actions">{links.map((i,n)=><Action key={n} tk={{item:i,t:i.text}} current={current} className={'m-button'+(n?' ghost':' light')}/>)}</div>}
  </div>
 </section>;
}

export default function CompactPage({content,current}){
 const [filter,setFilter]=useState(null);
 return <main className="compact-page" data-page={current.key} data-filter={filter||undefined} onClick={e=>{
   const chip=e.target.closest('.m-filters li');if(!chip)return;
   const value=chip.textContent.trim();setFilter(/^toutes$/i.test(value)?null:value);
   chip.parentElement.querySelectorAll('li').forEach(li=>li.toggleAttribute('data-active',li===chip));
   const norm=s=>(s||'').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/s\b/g,'');
   document.querySelectorAll('.m-media-card').forEach(card=>card.classList.toggle('m-hidden',!/^toutes$/i.test(value)&&!norm(card.dataset.category).includes(norm(value))));
  }}>
  <Hero content={content} current={current}/>
  {current.key==='formations'&&<section className="m-section"><div className="m-inner"><h2 className="m-title" data-reveal="title">Les filières</h2><Catalog/></div></section>}
  {content.sections.map((items,i)=>items[0]?.text?.startsWith('RENTRÉE OCTOBRE')?<CampusStrip key={i} items={items.map(item=>item.text)}/>:<Section key={i} items={items} index={i} current={current}/>)}
 </main>;
}
