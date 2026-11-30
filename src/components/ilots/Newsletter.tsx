import { useId, useState, type FormEvent } from 'react';

type Props = {
  surtitre: string; titre: string; texte: string; label: string; placeholder: string;
  bouton: string; erreur: string; succes: string; mentions: string;
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Newsletter(p: Props) {
  const id = useId();
  const [email, setEmail] = useState('');
  const [etat, setEtat] = useState<'idle' | 'erreur' | 'succes'>('idle');

  const envoyer = (e: FormEvent) => {
    e.preventDefault();
    if (!EMAIL.test(email)) { setEtat('erreur'); return; }
    // Branchement à un vrai service d'e-mailing à prévoir (Brevo, Mailchimp, Netlify Forms…).
    setEtat('succes');
    setEmail('');
  };

  return (
    <section className="newsletter">
      <p className="eyebrow">{p.surtitre}</p>
      <h2>{p.titre}</h2>
      <p className="newsletter-texte">{p.texte}</p>
      <form onSubmit={envoyer} noValidate>
        <label htmlFor={`${id}-email`}>
          <span>{p.label}</span>
          <input
            id={`${id}-email`} type="email" autoComplete="email" value={email} placeholder={p.placeholder}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={etat === 'erreur'} aria-describedby={`${id}-message`}
          />
        </label>
        <button className="button" type="submit">{p.bouton}</button>
      </form>
      <p id={`${id}-message`} className={etat === 'succes' ? 'form-success' : 'form-message'} role="status">
        {etat === 'erreur' ? p.erreur : etat === 'succes' ? p.succes : ''}
      </p>
      <p className="muted newsletter-mentions">{p.mentions}</p>
    </section>
  );
}
