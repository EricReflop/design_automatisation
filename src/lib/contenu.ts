import { getCollection, type CollectionEntry } from 'astro:content';
import { z } from 'astro/zod';
import siteJson from '../content/site.json';
import accueilJson from '../content/pages/accueil.json';
import programmationJson from '../content/pages/programmation.json';
import billetterieJson from '../content/pages/billetterie.json';
import infosJson from '../content/pages/infos-pratiques.json';
import artisteJson from '../content/pages/artiste.json';

/* Schémas des réglages et des textes de pages (src/content/site.json et src/content/pages/*.json). */

const lien = z.object({ label: z.string(), href: z.string() });

const siteSchema = z.object({
  nom: z.string(),
  logo: z.string(),
  dates: z.string(),
  lieu: z.string(),
  ouverture: z.iso.datetime({ offset: true }),
  contact: z.email(),
  description: z.string(),
  navigation: z.array(lien),
  boutonReserver: z.string(),
  barreMobile: lien,
  reseaux: z.array(lien),
  footer: z.object({ accroche: z.string(), liens: z.array(lien), mentions: z.string() }),
  newsletter: z.object({
    surtitre: z.string(), titre: z.string(), texte: z.string(), label: z.string(),
    placeholder: z.string(), bouton: z.string(), erreur: z.string(), succes: z.string(), mentions: z.string(),
  }),
});

const accueilSchema = z.object({
  titreSeo: z.string(),
  hero: z.object({ titre: z.array(z.string()), texte: z.array(z.string()), boutonPrincipal: lien, boutonSecondaire: lien }),
  compteARebours: z.object({ surtitre: z.string(), texte: z.string() }),
  programmation: z.object({ surtitre: z.string(), titre: z.string(), nombre: z.number().int().positive() }),
  chiffres: z.object({
    items: z.array(z.object({ valeur: z.string(), label: z.string() })),
    titre: z.array(z.string()),
    note: z.string(),
  }),
  billetterie: z.object({ surtitre: z.string(), titre: z.string(), tagVedette: z.string(), boutonVedette: z.string(), bouton: z.string() }),
  infos: z.object({
    surtitre: z.string(), titre: z.string(),
    blocs: z.array(z.object({ label: z.string(), lignes: z.array(z.string()) })),
    bouton: lien,
  }),
});

const programmationSchema = z.object({
  titreSeo: z.string(), surtitre: z.string(), titre: z.string(), intro: z.string(),
  filtreJour: z.string(), filtreScene: z.string(), tousLesJours: z.string(), toutesLesScenes: z.string(),
});

const billetterieSchema = z.object({
  titreSeo: z.string(), surtitre: z.string(), titre: z.string(), intro: z.string(), tagVedette: z.string(),
  recapSurtitre: z.string(), quantite: z.string(), total: z.string(), bouton: z.string(), mentions: z.string(),
  confirmation: z.object({ surtitre: z.string(), titre: z.string(), texte: z.string(), bouton: z.string() }),
});

const infosSchema = z.object({
  titreSeo: z.string(), surtitre: z.string(), titre: z.string(), intro: z.string(),
  blocs: z.array(z.object({ surtitre: z.string(), titre: z.string(), lignes: z.array(z.string()) })),
  faq: z.object({ surtitre: z.string(), titre: z.string() }),
});

const artisteSchema = z.object({
  filAriane: z.string(),
  labels: z.object({ jour: z.string(), heure: z.string(), scene: z.string() }),
  bouton: z.string(),
  mention: z.string(),
  ecoute: z.object({ surtitre: z.string(), titre: z.string(), texte: z.array(z.string()), boutonIndisponible: z.string(), bouton: z.string() }),
  similaires: z.object({ surtitre: z.string(), titre: z.string(), nombre: z.number().int().positive() }),
});

function valider<T>(schema: z.ZodType<T>, data: unknown, fichier: string): T {
  const res = schema.safeParse(data);
  if (!res.success) throw new Error(`Contenu invalide dans ${fichier} :\n${res.error.message}`);
  return res.data;
}

export const site = valider(siteSchema, siteJson, 'src/content/site.json');
export const pages = {
  accueil: valider(accueilSchema, accueilJson, 'src/content/pages/accueil.json'),
  programmation: valider(programmationSchema, programmationJson, 'src/content/pages/programmation.json'),
  billetterie: valider(billetterieSchema, billetterieJson, 'src/content/pages/billetterie.json'),
  infos: valider(infosSchema, infosJson, 'src/content/pages/infos-pratiques.json'),
  artiste: valider(artisteSchema, artisteJson, 'src/content/pages/artiste.json'),
};

/* Accès aux collections */

export type Artiste = CollectionEntry<'artistes'>;

const fmtJour = new Intl.DateTimeFormat('fr-FR', { weekday: 'long', timeZone: 'UTC' });
const fmtDate = new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const majuscule = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/** « Vendredi » */
export const jourDe = (d: Date) => majuscule(fmtJour.format(d));
/** « 16 juillet 2027 » */
export const dateLongue = (d: Date) => fmtDate.format(d);
/** « Vendredi 16 juillet » */
export const jourCourt = (d: Date) => `${jourDe(d)} ${fmtDate.format(d).replace(/ \d{4}$/, '')}`;

export async function getArtistes() {
  const liste = await getCollection('artistes', ({ data }) => !data.brouillon);
  return liste.sort((a, b) => a.data.date.getTime() - b.data.date.getTime() || a.data.heure.localeCompare(b.data.heure));
}

export async function getArtistesEnAvant(nombre: number) {
  const liste = await getArtistes();
  const enAvant = liste.filter((a) => a.data.enAvant).sort((a, b) => a.data.enAvant! - b.data.enAvant!);
  return [...enAvant, ...liste.filter((a) => !a.data.enAvant)].slice(0, nombre);
}

export async function getPass() {
  return (await getCollection('pass')).sort((a, b) => a.data.ordre - b.data.ordre);
}

export async function getFaq() {
  return (await getCollection('faq')).sort((a, b) => a.data.ordre - b.data.ordre);
}

export const altArtiste = (a: Artiste) => a.data.altImage ?? `Portrait du groupe ${a.data.nom}`;
