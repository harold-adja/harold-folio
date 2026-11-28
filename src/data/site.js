// ─────────────────────────────────────────────────────────────
//  Informations réelles du site — à modifier ici uniquement.
//  Un champ vide ("") masque automatiquement le bouton correspondant.
// ─────────────────────────────────────────────────────────────

export const SITE = {
  name: 'HAROLD ADJA',
  url: 'https://harold-folio.onrender.com',
  city: 'Cotonou, Bénin',
  email: 'adjaharoldgael@gmail.com',
  github: 'https://github.com/harod-dev',
  // Format international sans "+" ni espaces, ex. "22901XXXXXXXX"
  whatsapp: '2290140126857',
  // Ex. "https://www.linkedin.com/in/ton-profil"
  linkedin: 'https://www.linkedin.com/in/harold-adja-1b9a1226a/',
};

// Captures : déposer les images dans /public/projects/ (format .webp conseillé, 1600×1000).
// Chemin relatif (sans / au début). Si une image est absente, une couverture typographique s'affiche à la place.
export const PROJECTS = [
  {
    id: 'roosevelt',
    name: 'Roosevelt House',
    url: 'https://roosevelt-house.netlify.app/',
    image: 'projects/roosevelt-house.webp',
    tone: '#16130f',
    tags: ['WhatsApp', 'Mobile'], // technologies : uniquement si vérifiées
  },
  {
    id: 'ocd',
    name: 'OCD Live',
    url: 'https://ocd-live-site.netlify.app/',
    image: '',
    tone: '#0f1420',
    tags: ['FR / EN'],
  },
  {
    id: 'salon',
    name: 'Salon Éclat',
    url: 'landing-salon/',
    image: 'projects/salon-eclat.webp',
    tone: '#241629',
    tags: ['HTML', 'CSS', 'JavaScript', 'WhatsApp'],
  },
  {
    id: 'braise',
    name: "La Braise d'Or",
    url: 'landing-restaurant/',
    image: 'projects/la-braise-dor.webp',
    tone: '#1f130b',
    tags: ['HTML', 'CSS', 'JavaScript', 'WhatsApp'],
  },
  {
    id: 'suivivol',
    name: 'Suivi de vols',
    url: 'https://suivi-de-vols.onrender.com/',
    image: 'projects/suivi-vols.webp',
    tone: '#0d1a22',
    tags: ['JavaScript', 'Three.js', '3D'],
  },
];

export const SKILLS = ['HTML5', 'CSS3', 'JavaScript', 'React', 'Bootstrap', 'Responsive Web Design'];

export const ACCENTS = [
  { id: 'blue', hex: '#2563EB', label: { fr: 'Bleu électrique', en: 'Electric blue' } },
  { id: 'orange', hex: '#F2581C', label: { fr: 'Orange', en: 'Orange' } },
  { id: 'green', hex: '#0E9F6E', label: { fr: 'Vert', en: 'Green' } },
  { id: 'violet', hex: '#7C3AED', label: { fr: 'Violet', en: 'Violet' } },
  { id: 'gold', hex: '#C8961E', label: { fr: 'Or', en: 'Gold' } },
];
