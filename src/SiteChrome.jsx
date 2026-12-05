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
const network=[['Thiès','https://www.isep-thies.sn/'],['Mbacké','https://www.isepmbacke.sn/'],['Richard-Toll','https://iseprichardtoll.sn/'],['Bignona','https://isep-bignona.edu.sn/'],['Matam','https://isepmatam.sn/']];
function Links({title,items}){return <div><h3>{title}</h3><ul>{items.map(([label,url])=><li key={label}><a href={url}>{label}</a></li>)}</ul></div>}
export function Footer(){return <footer className="site-footer"><div className="footer-inner">
 <div className="footer-intro"><div><div className="footer-brand"><img alt="" src={logo}/><div><h2>ISEP AMADOU TRAORÉ</h2><p>Excellence • Innovation • Professionnalisation</p></div></div>
 <p>Institut Supérieur d’Enseignement Professionnel, une institution d’élite dédiée à l’ingénierie et aux technologies avancées, façonnant le paysage industriel africain.</p>
 <div className="social-links"><a href="https://web.facebook.com/ISEPDD/">Facebook</a><a href="https://www.youtube.com/c/ISEPDiamniadio">YouTube</a><a href="https://www.linkedin.com/company/isep-amadou-traware-diamniadio">LinkedIn</a></div></div>
 <form className="newsletter" onSubmit={event=>{event.preventDefault();const address=new FormData(event.currentTarget).get('email');location.href='mailto:contact@isepat.edu.sn?subject='+encodeURIComponent('Demande d’inscription aux actualités')+'&body='+encodeURIComponent('Bonjour, je souhaite recevoir les actualités de l’ISEP à cette adresse : '+address);}}>
 <h3>Restez informé</h3><label htmlFor="news-email">Recevoir les actualités et opportunités</label><input id="news-email" type="email" name="email" required placeholder="votre@email.com"/><button>Rejoindre par e-mail</button></form></div>
 <div className="foot-links"><Links title="Institution" items={mainPages.map(p=>[p.label,pageLink(p)])}/><Links title="Pôle TIC" items={courses.slice(0,6).map((p,i)=>[p.label+' – '+courseNames[i],pageLink(p)])}/><Links title="Pôle automobile" items={courses.slice(6).map((p,i)=>[p.label+' – '+courseNames[i+6],pageLink(p)])}/><Links title="Admissions" items={ [['Scolarité',contact+'#scolarite'],['FAQ',contact+'#faq'],['Bourses','https://portaildb.sn/'],['Vie étudiante',sitePath("./actualites/")],['Candidater',contact+'#admissions']] }/><Links title="Réseau ISEP – RISEP" items={network}/></div>
 <div className="foot-contact"><div><h3>Siège social</h3><a href="https://www.google.com/maps/search/?api=1&query=ISEP+Amadou+Traware+Diamniadio">Cité du Savoir, Diamniadio, Dakar, Sénégal</a></div><div><h3>Téléphone</h3><a href="tel:+221338000000">+221 33 800 00 00</a></div><div><h3>Email support</h3><a href="mailto:contact@isep-amadoutraore.sn">contact@isep-amadoutraore.sn</a><br/><a href="mailto:admission@isep-at.sn">admission@isep-at.sn</a></div><div><h3>Restez informé</h3><a href={sitePath("./actualites/")}>Actualités du campus</a><br/><a href="https://www.linkedin.com/company/isep-amadou-traware-diamniadio">LinkedIn</a></div></div>
 <div className="foot-bottom"><span>© 2026 ISEP Amadou Traoré</span><a href={sitePath("./informations/")+"#mentions"}>Mentions légales</a><a href={sitePath("./informations/")+"#plan"}>Plan du site</a><a href={sitePath("./informations/")+"#confidentialite"}>Confidentialité</a></div></div></footer>}

