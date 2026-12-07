import CampusStrip from './CampusStrip.jsx';
import {sitePath} from './routes.js';
import {courses,courseNames} from './SiteChrome.jsx';
import {pages,pageLink} from './routes.js';
import MessageForm from './MessageForm.jsx';
import Icon,{iconNames} from './Icon.jsx';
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
export function Catalog(){return <div className="catalog-list">{courses.map((p,i)=><a href={pageLink(p)} key={p.key}><strong>{p.label}</strong><span>{courseNames[i]}</span><b aria-hidden="true">↗</b></a>)}</div>}
function Item({item,hero=false,current}){
 if(item.form)return <MessageForm admission={item.form==='admissions'}/>;
 if(item.image?.endsWith('9aeb95da-83f4-4031-94e6-7448586e3e37.png'))return <figure className="graduation-panorama" data-composed-section=""><img src={item.image} alt="Promotion de l’ISEP lors de la remise des diplômes" width="2048" height="1418"/></figure>;
 if(item.image)return <figure className="motion-photo"><img className="article-image" alt="" loading="lazy" width={item.width} height={item.height} src={item.image}/></figure>;
 if(iconNames.includes(item.text))return <span className="compact-icon"><Icon name={item.text} size={48}/></span>;
 if(hero&&item.size>=32)return <h1>{item.text}</h1>;
 const url=/^découvrir le programme$/i.test(item.text)?pageLink(current)+'#programme':linkFor(item);
 if(url)return <a className="article-link" href={url}>{item.text}</a>;
 if(item.size>=32){const Tag=hero?'h1':'h2';return <Tag>{item.text}</Tag>}
 if(item.size>=20)return <h3>{item.text}</h3>;
 return <p>{item.text}</p>;
}
function NewsSection({items}){
 const stories=[];
 for(const item of items.slice(3)){
   if(item.image)stories.push({photo:item,lines:[]});
   else stories.at(-1)?.lines.push(item.text);
 }
 const href=sitePath('./actualites/');
 return <section className="compact-news"><h2>{items[0].text}</h2>
 <div className="news-intro"><p>{items[1].text}</p><a href={href}>{items[2].text}</a></div>
 <div className="news-grid">{stories.map(({photo,lines:[category,title,description,action]})=><article key={title}>
 <img src={photo.image} alt="" width={photo.width} height={photo.height}/>
 <div><small>{category}</small><h3>{title}</h3><p>{description}</p><a href={href}>{action}</a></div>
 </article>)}</div></section>
}
export default function CompactPage({content,current}){
 return <main className="compact-page" data-page={current.key}><section className="compact-hero">
 {content.cover&&<img className="compact-cover" src={content.cover} alt="" fetchPriority="high"/>}
 <div>{content.hero.filter(i=>!i.image).map((item,i)=><Item key={i} item={item} current={current} hero/>)}</div></section>
 {current.key==='formations'&&<section className="article-section"><div><h2>Les filières</h2><Catalog/></div></section>}
 {content.sections.map((items,i)=>current.key==='accueil'&&items[0]?.text==='Actualités'?<NewsSection key={i} items={items}/>:
 items[0]?.text?.startsWith('RENTRÉE OCTOBRE')?
 <CampusStrip key={i} items={items.map(item=>item.text)}/>:
 <section className="article-section" data-technological-poles={current.key==="accueil"&&i===3?"":undefined} id={current.key==='a-propos'&&i===0?'notre-histoire':current.key==='accueil'&&i===7?'campus-figures-title':undefined} data-composed-section={current.key==='a-propos'&&i===0?'':undefined} key={i}><div>{items.map((item,j)=><Item key={j} item={item} current={current}/>)}</div></section>)}</main>;
}

