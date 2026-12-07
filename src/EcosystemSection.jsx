import {sitePath} from './routes.js';

const photo='./assets/1ac0d0ed-dd03-438a-b205-f31c6e897d5c.png';
const features=[
  ['./assets/1d1a8a55-3b0f-411e-8b30-1f21e71f1e07.svg','Espaces collaboratifs','Des zones de co-working flexibles pour vos projets de groupe et startups.'],
  ['./assets/69c78ac4-9ac2-4d52-9886-e4f789c605cc.svg','Salles intelligentes','Équipements interactifs de dernière génération pour un apprentissage hybride.'],
];

// Home page « Un écosystème d'apprentissage » block, rebuilt for the desktop art.
export default function EcosystemSection(){
  return <section className="ecosystem absolute left-0 top-[3222px] w-[1440px]" data-node-id="495:6526" aria-labelledby="ecosystem-title">
    <div className="ecosystem-copy">
      <p className="ecosystem-eyebrow" data-reveal="rise">Campus de Diamniadio</p>
      <h2 id="ecosystem-title" data-reveal="title"><span>Un écosystème d’apprentissage</span><span>de classe mondiale</span></h2>
      <p className="ecosystem-lead" data-reveal="rise">Situé au cœur du pôle urbain de Diamniadio, notre campus offre des infrastructures à la pointe de la technologie. Chaque espace est conçu pour stimuler l’intelligence collective et la créativité.</p>
      <ul className="ecosystem-features">
        {features.map(([icon,title,text])=><li key={title} data-reveal="card"><span className="ecosystem-icon"><img src={icon} alt=""/></span><div><h3>{title}</h3><p>{text}</p></div></li>)}
      </ul>
      <a className="ecosystem-link" href={sitePath('./a-propos/')} data-reveal="rise">En savoir plus sur le campus <span aria-hidden="true">→</span></a>
    </div>
    <figure className="ecosystem-media" data-reveal="photo">
      <img className="ecosystem-photo" src={photo} alt="Étudiants travaillant dans un espace collaboratif du campus" loading="lazy"/>
      <figcaption className="ecosystem-badge"><strong>5 000 m²</strong><span>dédiés à l’innovation</span></figcaption>
    </figure>
  </section>;
}
