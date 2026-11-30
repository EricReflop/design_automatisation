import { useEffect, useState } from 'react';

type Props = { ouverture: string; surtitre: string; texte: string };

const UNITES = [
  ['jours', 'Jours'],
  ['heures', 'Heures'],
  ['minutes', 'Minutes'],
  ['secondes', 'Secondes'],
] as const;

function calculer(cible: number) {
  const reste = Math.max(0, cible - Date.now());
  return {
    jours: Math.floor(reste / 86_400_000),
    heures: Math.floor(reste / 3_600_000) % 24,
    minutes: Math.floor(reste / 60_000) % 60,
    secondes: Math.floor(reste / 1000) % 60,
  };
}

export default function CompteARebours({ ouverture, surtitre, texte }: Props) {
  const cible = new Date(ouverture).getTime();
  // Calculé côté client uniquement : le HTML statique affiche « -- » pour éviter un écart d'hydratation.
  const [temps, setTemps] = useState<ReturnType<typeof calculer> | null>(null);

  useEffect(() => {
    setTemps(calculer(cible));
    const id = window.setInterval(() => setTemps(calculer(cible)), 1000);
    return () => window.clearInterval(id);
  }, [cible]);

  return (
    <div className="countdown">
      <p className="eyebrow">{surtitre}</p>
      <div className="countdown-grid" role="timer" aria-label={temps ? `${temps.jours} jours, ${temps.heures} heures et ${temps.minutes} minutes avant l’ouverture` : undefined}>
        {UNITES.map(([cle, label]) => (
          <div key={cle} aria-hidden="true">
            <strong>{temps ? String(temps[cle]).padStart(2, '0') : '--'}</strong>
            <span className="label">{label}</span>
          </div>
        ))}
      </div>
      <p className="muted">{texte}</p>
    </div>
  );
}
