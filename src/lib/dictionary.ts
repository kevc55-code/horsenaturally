import type { Locale } from './i18n'

// Interface wording (buttons, footer, labels). Page texts live in content/.
const fr = {
  home: 'Accueil',
  contact: 'Contact',
  menuToggle: 'Ouvrir ou fermer le menu',
  language: 'Langue',
  legalHeading: 'Mentions légales',
  legalNotice: 'Mentions légales',
  terms: "Conditions générales d'utilisation (CGU)",
  cookies: 'Politique de gestion des cookies',
  newsletterHeading: 'Newsletter',
  newsletterText: "Recevez toute l'actualité de Horse naturally directement par mail.",
  subscribe: "S'abonner",
  newsletterMailSubject: 'Inscription à la newsletter',
  readMore: 'Lire la suite…',
  close: 'Fermer',
  previous: 'Précédent',
  next: 'Suivant',
  photo: 'Photo',
  showMap: 'Afficher la carte',
  mapNotice: "La carte est fournie par Google Maps : elle ne se charge que si vous cliquez, et Google peut alors déposer des cookies.",
  openInMaps: 'Ouvrir dans Google Maps',
  otherNews: 'Autres actualités',
  videoNotice: 'La vidéo se charge depuis YouTube ou Vimeo au clic.',
  backToTop: 'Retour en haut',
  notFound: "Cette page n'existe pas ou a été déplacée.",
  backHome: "Retour à l'accueil",
  copyright: 'Horse Naturally',
  phone: 'Téléphone',
}

const de: typeof fr = {
  home: 'Startseite',
  contact: 'Kontakt',
  menuToggle: 'Menü öffnen oder schließen',
  language: 'Sprache',
  legalHeading: 'Impressum',
  legalNotice: 'Impressum',
  terms: 'Nutzungsbedingungen',
  cookies: 'Cookie-Verwaltungsrichtlinie',
  newsletterHeading: 'Newsletter',
  newsletterText: 'Erhalten Sie alle Neuigkeiten von Horse naturally direkt per E-Mail.',
  subscribe: 'Abonnieren',
  newsletterMailSubject: 'Anmeldung zum Newsletter',
  readMore: 'Weiterlesen…',
  close: 'Schließen',
  previous: 'Zurück',
  next: 'Weiter',
  photo: 'Foto',
  showMap: 'Karte anzeigen',
  mapNotice: 'Die Karte stammt von Google Maps: Sie wird erst beim Klicken geladen, Google kann dann Cookies setzen.',
  openInMaps: 'In Google Maps öffnen',
  otherNews: 'Weitere Neuigkeiten',
  videoNotice: 'Das Video wird beim Klicken von YouTube oder Vimeo geladen.',
  backToTop: 'Nach oben',
  notFound: 'Diese Seite existiert nicht oder wurde verschoben.',
  backHome: 'Zur Startseite',
  copyright: 'Horse Naturally',
  phone: 'Telefon',
}

const dictionaries: Record<Locale, typeof fr> = { fr, de }

export function getDictionary(locale: Locale) {
  return dictionaries[locale] ?? fr
}
