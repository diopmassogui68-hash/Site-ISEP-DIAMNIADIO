import {useState} from 'react';

export default function MessageForm({admission=false}){
 const [opened,setOpened]=useState(false);
 function prepare(event){
  event.preventDefault();
  const values=new FormData(event.currentTarget);
  const subject=admission?'Candidature – '+values.get('nom'):values.get('sujet');
  const body=[values.get('message'),'','Nom : '+values.get('nom'),'E-mail : '+values.get('email')].join('\n');
  location.href='mailto:contact@isepat.edu.sn?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
  setOpened(true);
 }
 return <form className="message-form" onSubmit={prepare}>
 <label>Nom complet<input required autoComplete="name" name="nom" placeholder="Votre nom"/></label>
 <label>Email<input required autoComplete="email" type="email" name="email" placeholder="votre@email.com"/></label>
 {!admission&&<label>Sujet<input required name="sujet" placeholder="Objet de votre demande"/></label>}
 <label>Message<textarea required name="message" rows={admission?2:3} placeholder={admission?'Indiquez la filière souhaitée':'Comment pouvons-nous vous aider ?'}/></label>
 {admission&&<p>Joignez votre CV et votre lettre de motivation au courriel.</p>}
 <button className="action">Préparer {admission?'ma candidature':'mon message'}</button>
 {opened&&<p role="status">Terminez l’envoi dans votre messagerie. Vous pouvez aussi écrire à contact@isepat.edu.sn.</p>}
 </form>
}
