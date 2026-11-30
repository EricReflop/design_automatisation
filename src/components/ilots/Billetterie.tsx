import { useEffect, useState } from 'react';

export type PassOption = { id: string; nom: string; prix: number; resume: string; vedette: boolean };
type Textes = {
  tagVedette: string; recapSurtitre: string; quantite: string; total: string; bouton: string; mentions: string;
  confirmation: { surtitre: string; titre: string; texte: string; bouton: string };
};

const MAX = 10;

export default function Billetterie({ pass, textes }: { pass: PassOption[]; textes: Textes }) {
  const parDefaut = (pass.find((p) => p.vedette) ?? pass[0]).id;
  const [choix, setChoix] = useState(parDefaut);
  const [quantite, setQuantite] = useState(1);
  const [confirme, setConfirme] = useState(false);

  // Pré-sélection depuis l'URL : /billetterie?pass=vip
  useEffect(() => {
    const demande = new URLSearchParams(window.location.search).get('pass');
    if (demande && pass.some((p) => p.id === demande)) setChoix(demande);
  }, [pass]);

  const selection = pass.find((p) => p.id === choix) ?? pass[0];
  const total = selection.prix * quantite;

  if (confirme) {
    const texte = textes.confirmation.texte.replace('{quantite}', String(quantite)).replace('{pass}', selection.nom);
    return (
      <section className="confirmation" aria-live="polite">
        <div className="confirmation-mark" aria-hidden="true">✓</div>
        <p className="eyebrow">{textes.confirmation.surtitre}</p>
        <h1>{textes.confirmation.titre}</h1>
        <p>{texte}</p>
        <strong>{textes.total} : {total} €</strong>
        <button className="button button--secondaire" type="button" onClick={() => setConfirme(false)}>{textes.confirmation.bouton}</button>
      </section>
    );
  }

  return (
    <section className="ticketing">
      <fieldset className="ticket-choice">
        <legend className="visually-hidden">Formule</legend>
        {pass.map((p) => (
          <label className={choix === p.id ? 'choice active' : 'choice'} key={p.id}>
            <input type="radio" name="pass" value={p.id} checked={choix === p.id} onChange={() => setChoix(p.id)} />
            <span>
              {p.vedette && <span className="tag">{textes.tagVedette}</span>}
              <strong>{p.nom}</strong>
              <em>{p.resume}</em>
            </span>
            <b>{p.prix} €</b>
          </label>
        ))}
      </fieldset>
      <aside className="order" aria-label={textes.recapSurtitre}>
        <p className="eyebrow">{textes.recapSurtitre}</p>
        <h2>{selection.nom}</h2>
        <p>{selection.resume}</p>
        <div className="quantity">
          <span id="label-quantite">{textes.quantite}</span>
          <div role="group" aria-labelledby="label-quantite">
            <button type="button" aria-label="Retirer un billet" disabled={quantite <= 1} onClick={() => setQuantite(Math.max(1, quantite - 1))}>−</button>
            <output aria-live="polite">{quantite}</output>
            <button type="button" aria-label="Ajouter un billet" disabled={quantite >= MAX} onClick={() => setQuantite(Math.min(MAX, quantite + 1))}>+</button>
          </div>
        </div>
        <div className="total"><span>{textes.total}</span><strong>{total} €</strong></div>
        <button className="button" type="button" onClick={() => setConfirme(true)}>{textes.bouton}</button>
        <p className="muted">{textes.mentions}</p>
      </aside>
    </section>
  );
}
