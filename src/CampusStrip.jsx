import React from 'react';

export default function CampusStrip({items}){
 return <aside className="campus-strip" aria-label="Le campus en bref">
   <div className="campus-strip-track">{[0,1,2,3].map(copy=><div className="campus-strip-set" key={copy} aria-hidden={copy?true:undefined}>
     {items.map(text=><span key={text}>{text}</span>)}</div>)}</div>
 </aside>;
}

