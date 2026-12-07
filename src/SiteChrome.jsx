import {sitePath} from './routes.js';
import {useState,useLayoutEffect} from 'react';
import {followLink} from './navigation.js';
import {pages,pageLink} from './routes.js';

export const mainPages=pages.filter(p=>!p.path.includes('/'));
export const courses=pages.filter(p=>p.path.includes('/'));
export const logo='./assets/ad2591a3-8324-4b91-b744-a17435266fc6.png';
const contact=sitePath("./contact/");
export const courseNames=['Analyse de performance digitale','Développement front-end','Développement back-end','Réseaux, sécurité et Internet des objets','Administration systèmes, sécurité et cloud','Administration des bases de données','Électromécanique automobile','Électricité et électronique automobile','Carrosserie et peinture automobile','Froid et climatisation'];
const searchable=pages.map(p=>({...p,title:courseNames[courses.indexOf(p)]||p.label}));
function normalize(value){return value.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();}
export function Header({current}){
 const [open,setOpen]=useState(false),[query,setQuery]=useState('');
 useLayoutEffect(()=>{setOpen(false);setQuery('')},[current.key]);
 const matches=searchable.filter(p=>normalize(p.label+' '+p.title).includes(normalize(query)));
 return <header className="site-header"><div className="nav-inner">
 <a className="brand" href={sitePath("./")}><img src={logo} alt=""/><strong>ISEP-AT DIAMNIADIO</strong></a>
 <button className="menu-switch" aria-controls="site-navigation" aria-expanded={open} onClick={()=>setOpen(!open)}>{open?'Fermer':'Menu'}</button>
 <div id="site-navigation" className={open?'navigation expanded':'navigation'}>
 <nav aria-label="Navigation principale">{['accueil','formations','actualites','a-propos','contact'].map(key=>{const p=pages.find(p=>p.key===key);return <a key={key} href={pageLink(p)} aria-current={current.key===key||key==='formations'&&courses.includes(current)?'page':undefined}>{p.label}</a>})}</nav>
 <div className="search-box"><input type="search" value={query} aria-label="Rechercher dans le site" placeholder="Rechercher…" onKeyDown={e=>{if(e.key==='Escape')setQuery('');if(e.key==='Enter'&&matches.length)followLink(pageLink(matches[0]))}} onChange={e=>setQuery(e.target.value)}/>{query.trim()&&<div className="search-results">{matches.length?matches.map(p=><a href={pageLink(p)} key={p.key}>{p.title}</a>):<p>Aucun résultat</p>}</div>}</div>
 <a className="action" href={contact+'#admissions'}>Candidater</a></div></div></header>;
}
const network=[['ISEP · Thiès','https://www.isep-thies.sn/'],['ISEP · Mbacké','https://www.isepmbacke.sn/'],['ISEP · Richard-Toll','https://iseprichardtoll.sn/'],['ISEP · Bignona','https://isep-bignona.edu.sn/'],['ISEP · Matam','https://isepmatam.sn/']];
const socials=[
 ['TikTok','https://www.tiktok.com/search?q=ISEP%20Diamniadio','./assets/4e6332c5-8184-4c2f-928a-104ba79ac0f2.png'],
 ['YouTube','https://www.youtube.com/c/ISEPDiamniadio','./assets/afe8c230-25d9-47c7-8ebb-8a8c1260c8ad.png'],
 ['Facebook','https://web.facebook.com/ISEPDD/','./assets/cf973a80-e3ee-4c13-92a5-896e6f48298e.png'],
 ['LinkedIn','https://www.linkedin.com/company/isep-amadou-traware-diamniadio','./assets/2f8a09d2-94b2-4f20-a306-8ea882df5430.png']];
const shortNames=['Digital','DevFront','DevBack','Réseaux','Cloud & Sécurité','Data Center','Maintenance','Électronique','Carrosserie','Climatisation Auto'];
const external=url=>/^https?:/.test(url)?{target:'_blank',rel:'noopener'}:{};
function Links({title,items}){return <div className="foot-column" data-reveal=""><h3>{title}</h3><ul>{items.map(([label,url])=><li key={label}><a href={url} {...external(url)}>{label}</a></li>)}</ul></div>}
function Newsletter(){
 const [sent,setSent]=useState(false);
 function join(event){
  event.preventDefault();
  const address=new FormData(event.currentTarget).get('email');
  location.href='mailto:contact@isepat.edu.sn?subject='+encodeURIComponent('Inscription aux actualités')+'&body='+encodeURIComponent('Bonjour, je souhaite recevoir les actualités de l’ISEP à cette adresse : '+address);
  setSent(true);
 }
 return <form className="newsletter" data-reveal="" onSubmit={join}>
 <div><h3>Restez informé</h3><p id="news-hint">Inscrivez-vous pour recevoir les dernières actualités et opportunités.</p></div>
 <div className="newsletter-field"><input type="email" name="email" required placeholder="votre@email.com" aria-label="Votre adresse e-mail" aria-describedby="news-hint" autoComplete="email"/><button>Rejoindre</button></div>
 {sent&&<p className="newsletter-status" role="status">Merci ! Terminez l’envoi depuis votre messagerie.</p>}
 </form>;
}
const contactDetails=[
 ['./assets/c88c4ebd-1e38-4c63-95a3-4dafcc830e0d.svg','Siège social',[['Cité du Savoir, Diamniadio,'],['Dakar, Sénégal']],'https://www.google.com/maps/search/?api=1&query=ISEP+Amadou+Traware+Diamniadio'],
 ['./assets/411b99f6-aa58-40c7-a768-ebbd1a51ce89.svg','Téléphone',[['+221 33 800 00 00','tel:+221338000000']]],
 ['./assets/962a2119-bb8c-421d-8906-feeabd0efd77.svg','Email support',[['contact@isep-amadoutraore.sn','mailto:contact@isep-amadoutraore.sn'],['admission@isep-at.sn','mailto:admission@isep-at.sn']]],
 ['./assets/1f12c4f6-e5b6-40f5-92c0-bc2f25a6292f.svg','Horaires',[['Accueil : 24h/7j'],['Administration : 24h/7j'],['Cours : lundi – vendredi, 08h – 16h30'],['Samedi : 09h – 13h']]]];
export function Footer(){return <footer className="site-footer"><div className="footer-inner">
 <div className="footer-intro">
  <div className="footer-identity" data-reveal="">
   <a className="footer-brand" href={sitePath("./")}><img alt="" src={logo}/><div><h2>ISEP AMADOU<br/>TRAORÉ</h2><p>Excellence • Innovation • Professionnalisation</p></div></a>
   <p className="footer-about">Institut Supérieur d’Enseignement Professionnel, une institution d’élite dédiée à l’ingénierie et aux technologies avancées, façonnant le paysage industriel africain.</p>
   <div className="social-links">{socials.map(([name,url,icon])=><a key={name} href={url} target="_blank" rel="noopener" aria-label={name+' – ISEP Diamniadio'}><img src={icon} alt=""/></a>)}</div>
  </div>
  <Newsletter/>
 </div>
 <div className="foot-links"><Links title="Institution" items={['accueil','a-propos','partenariat','actualites','contact'].map(key=>{const p=pages.find(p=>p.key===key);return [p.label,pageLink(p)]})}/><Links title="Pôle TIC" items={courses.slice(0,6).map((p,i)=>[p.label.toUpperCase()+' - '+shortNames[i],pageLink(p)])}/><Links title="Pôle Auto" items={courses.slice(6).map((p,i)=>[p.label+' - '+shortNames[i+6],pageLink(p)])}/><Links title="Admissions" items={[['Scolarité',contact+'#scolarite'],['FAQ',contact+'#faq'],['Bourses','https://portaildb.sn/'],['Vie étudiante',sitePath("./actualites/")],['Candidater',contact+'#admissions']]}/><Links title="Réseau ISEP - RISEP" items={network}/></div>
 <div className="foot-contact">{contactDetails.map(([icon,title,lines,href])=><div key={title} className="foot-contact-item" data-reveal=""><span className="foot-icon"><img src={icon} alt=""/></span><div><h4>{title}</h4>{lines.map(([text,url])=><p key={text}>{url||href?<a href={url||href} {...external(url||href)}>{text}</a>:text}</p>)}</div></div>)}</div>
 <div className="foot-bottom"><div><p>© 2026 ISEP Amadou Traoré. Tous droits réservés.</p><small>Excellence &amp; innovation.</small></div><nav aria-label="Informations légales"><a href={sitePath("./informations/")+"#mentions"}>Mentions légales</a><a href={sitePath("./informations/")+"#plan"}>Plan du site</a><a href={sitePath("./informations/")+"#confidentialite"}>Politique de confidentialité</a></nav></div></div></footer>}

