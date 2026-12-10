/*
  The small site inside the hero window. Seven trades, two languages, one
  shape. Each trade gets its own words, prices and hours so the demo reads
  like that business and not like a template with the name swapped.

  The phone numbers use the 555 range, which is reserved for fiction: they
  cannot ring a real person. Nothing here is a claim about a real client.
*/
import type { Lang } from '../content'

export type DemoView = 'home' | 'services' | 'about' | 'hours' | 'call'

export type Demo = {
  brand: string
  url: string
  badge: string
  title: string
  meta: string
  nav: { services: string; about: string; hours: string }
  call: string
  primary: string
  secondary: string
  services: { name: string; price: string }[]
  about: string
  hours: { day: string; time: string }[]
  phone: string
  phoneNote: string
}

export type DemoTrade = 'plumber' | 'barber' | 'clinic' | 'depanneur' | 'electrician' | 'restaurant' | 'salon'

const en: Record<DemoTrade, Demo> = {
  plumber: {
    brand: 'Plumbing',
    url: 'plumbing.example',
    badge: 'Same-day call-outs',
    title: 'Blocked drain? We answer the phone.',
    meta: 'Montreal · Open 7 days',
    nav: { services: 'Services', about: 'About', hours: 'Hours' },
    call: 'Call us',
    primary: 'Call now',
    secondary: 'Get a quote',
    services: [
      { name: 'Drain unblocking', price: '$180' },
      { name: 'Leak repair', price: '$140' },
      { name: 'Water heater', price: '$260' },
    ],
    about: 'A family plumber in Rosemont. Two vans, one phone, no call centre.',
    hours: [
      { day: 'Monday to Friday', time: '7:00 – 19:00' },
      { day: 'Saturday', time: '8:00 – 17:00' },
      { day: 'Sunday', time: 'On call' },
    ],
    phone: '514 555 0100',
    phoneNote: 'A person answers, not a menu.',
  },
  barber: {
    brand: 'Barber',
    url: 'barber.example',
    badge: 'Walk-ins welcome',
    title: 'A chair when you need one.',
    meta: 'Montreal · Tuesday to Saturday',
    nav: { services: 'Services', about: 'About', hours: 'Hours' },
    call: 'Call us',
    primary: 'Call now',
    secondary: 'See prices',
    services: [
      { name: 'Cut', price: '$35' },
      { name: 'Cut and beard', price: '$50' },
      { name: 'Beard trim', price: '$22' },
    ],
    about: 'Two chairs on Saint-Denis. Cash, card, or a nod at the door.',
    hours: [
      { day: 'Tuesday to Friday', time: '9:00 – 19:00' },
      { day: 'Saturday', time: '9:00 – 17:00' },
      { day: 'Sunday and Monday', time: 'Closed' },
    ],
    phone: '514 555 0110',
    phoneNote: 'Leave a name and a time. We call back.',
  },
  clinic: {
    brand: 'Clinic',
    url: 'clinic.example',
    badge: 'New patients',
    title: 'Book a visit in one minute.',
    meta: 'Montreal · Monday to Saturday',
    nav: { services: 'Services', about: 'About', hours: 'Hours' },
    call: 'Call us',
    primary: 'Call now',
    secondary: 'See services',
    services: [
      { name: 'Check-up', price: '$95' },
      { name: 'Follow-up', price: '$70' },
      { name: 'Vaccination', price: '$45' },
    ],
    about: 'A family clinic on Jean-Talon. Six doctors and a waiting room that moves.',
    hours: [
      { day: 'Monday to Friday', time: '8:00 – 20:00' },
      { day: 'Saturday', time: '9:00 – 13:00' },
      { day: 'Sunday', time: 'Closed' },
    ],
    phone: '514 555 0120',
    phoneNote: 'Ask for the next free appointment.',
  },
  depanneur: {
    brand: 'Dépanneur',
    url: 'depanneur.example',
    badge: 'Open until 23:00',
    title: 'Open late, on your corner.',
    meta: 'Montreal · Every day',
    nav: { services: 'What we sell', about: 'About', hours: 'Hours' },
    call: 'Call us',
    primary: 'Call now',
    secondary: 'See the shop',
    services: [
      { name: 'Coffee', price: '$2.50' },
      { name: 'Bag of ice', price: '$4' },
      { name: 'Lottery counter', price: 'In shop' },
    ],
    about: 'A corner shop on Beaubien. Bread, ice, and a word about the weather.',
    hours: [
      { day: 'Monday to Friday', time: '7:00 – 23:00' },
      { day: 'Saturday', time: '8:00 – 23:00' },
      { day: 'Sunday', time: '8:00 – 22:00' },
    ],
    phone: '514 555 0130',
    phoneNote: 'Call before you walk over.',
  },
  electrician: {
    brand: 'Electrician',
    url: 'electrician.example',
    badge: 'Licensed and insured',
    title: 'No power? We come today.',
    meta: 'Montreal · 24 hours',
    nav: { services: 'Services', about: 'About', hours: 'Hours' },
    call: 'Call us',
    primary: 'Call now',
    secondary: 'Get a quote',
    services: [
      { name: 'Outlet repair', price: '$120' },
      { name: 'Panel upgrade', price: '$1,400' },
      { name: 'Light install', price: '$180' },
    ],
    about: 'A master electrician in Villeray. Small jobs, old buildings, clear quotes.',
    hours: [
      { day: 'Monday to Sunday', time: '7:00 – 21:00' },
      { day: 'Emergency call-out', time: '24 hours' },
      { day: 'Holidays', time: 'On call' },
    ],
    phone: '514 555 0140',
    phoneNote: 'Say what stopped working. We bring the part.',
  },
  restaurant: {
    brand: 'Restaurant',
    url: 'restaurant.example',
    badge: 'Table for two',
    title: 'Book a table for tonight.',
    meta: 'Montreal · Wednesday to Sunday',
    nav: { services: 'Menu', about: 'About', hours: 'Hours' },
    call: 'Call us',
    primary: 'Call now',
    secondary: 'See the menu',
    services: [
      { name: 'Lunch', price: '$24' },
      { name: 'Dinner', price: '$38' },
      { name: 'Tasting menu', price: '$65' },
    ],
    about: 'A small kitchen on Ontario Street. Twelve tables, one menu, market produce.',
    hours: [
      { day: 'Wednesday to Sunday', time: '17:00 – 22:00' },
      { day: 'Monday and Tuesday', time: 'Closed' },
      { day: 'Groups', time: 'By phone' },
    ],
    phone: '514 555 0150',
    phoneNote: 'We hold a table for ten minutes.',
  },
  salon: {
    brand: 'Salon',
    url: 'salon.example',
    badge: 'By appointment',
    title: 'Hair that holds its shape.',
    meta: 'Montreal · Tuesday to Saturday',
    nav: { services: 'Services', about: 'About', hours: 'Hours' },
    call: 'Call us',
    primary: 'Call now',
    secondary: 'See prices',
    services: [
      { name: 'Cut', price: '$55' },
      { name: 'Colour', price: '$120' },
      { name: 'Blow-dry', price: '$40' },
    ],
    about: 'A salon on Mont-Royal. Four chairs, quiet music, no upsell.',
    hours: [
      { day: 'Tuesday to Friday', time: '10:00 – 19:00' },
      { day: 'Saturday', time: '9:00 – 17:00' },
      { day: 'Sunday and Monday', time: 'Closed' },
    ],
    phone: '514 555 0160',
    phoneNote: 'Ask for the next free chair.',
  },
}

const fr: Record<DemoTrade, Demo> = {
  plumber: {
    brand: 'Plomberie',
    url: 'plomberie.exemple',
    badge: 'Dépannage le jour même',
    title: 'Un drain bouché ? On répond au téléphone.',
    meta: 'Montréal · Ouvert 7 jours',
    nav: { services: 'Services', about: 'À propos', hours: 'Heures' },
    call: 'Appelez-nous',
    primary: 'Appeler',
    secondary: 'Demander un prix',
    services: [
      { name: 'Débouchage', price: '180 $' },
      { name: 'Réparation de fuite', price: '140 $' },
      { name: 'Chauffe-eau', price: '260 $' },
    ],
    about: 'Un plombier de famille à Rosemont. Deux camions, un téléphone, pas de centre d’appels.',
    hours: [
      { day: 'Lundi au vendredi', time: '7 h – 19 h' },
      { day: 'Samedi', time: '8 h – 17 h' },
      { day: 'Dimanche', time: 'Sur appel' },
    ],
    phone: '514 555 0100',
    phoneNote: 'Une personne répond, pas un menu.',
  },
  barber: {
    brand: 'Barbier',
    url: 'barbier.exemple',
    badge: 'Sans rendez-vous',
    title: 'Une chaise quand vous en avez besoin.',
    meta: 'Montréal · Mardi au samedi',
    nav: { services: 'Services', about: 'À propos', hours: 'Heures' },
    call: 'Appelez-nous',
    primary: 'Appeler',
    secondary: 'Voir les prix',
    services: [
      { name: 'Coupe', price: '35 $' },
      { name: 'Coupe et barbe', price: '50 $' },
      { name: 'Taille de barbe', price: '22 $' },
    ],
    about: 'Deux chaises sur Saint-Denis. Comptant, carte, ou un signe de tête à la porte.',
    hours: [
      { day: 'Mardi au vendredi', time: '9 h – 19 h' },
      { day: 'Samedi', time: '9 h – 17 h' },
      { day: 'Dimanche et lundi', time: 'Fermé' },
    ],
    phone: '514 555 0110',
    phoneNote: 'Laissez un nom et une heure. On rappelle.',
  },
  clinic: {
    brand: 'Clinique',
    url: 'clinique.exemple',
    badge: 'Nouveaux patients',
    title: 'Prenez rendez-vous en une minute.',
    meta: 'Montréal · Lundi au samedi',
    nav: { services: 'Services', about: 'À propos', hours: 'Heures' },
    call: 'Appelez-nous',
    primary: 'Appeler',
    secondary: 'Voir les services',
    services: [
      { name: 'Examen', price: '95 $' },
      { name: 'Suivi', price: '70 $' },
      { name: 'Vaccination', price: '45 $' },
    ],
    about: 'Une clinique de famille sur Jean-Talon. Six médecins et une salle d’attente qui avance.',
    hours: [
      { day: 'Lundi au vendredi', time: '8 h – 20 h' },
      { day: 'Samedi', time: '9 h – 13 h' },
      { day: 'Dimanche', time: 'Fermé' },
    ],
    phone: '514 555 0120',
    phoneNote: 'Demandez le prochain rendez-vous libre.',
  },
  depanneur: {
    brand: 'Dépanneur',
    url: 'depanneur.exemple',
    badge: 'Ouvert jusqu’à 23 h',
    title: 'Ouvert tard, sur votre coin.',
    meta: 'Montréal · Tous les jours',
    nav: { services: 'Ce qu’on vend', about: 'À propos', hours: 'Heures' },
    call: 'Appelez-nous',
    primary: 'Appeler',
    secondary: 'Voir le magasin',
    services: [
      { name: 'Café', price: '2,50 $' },
      { name: 'Sac de glace', price: '4 $' },
      { name: 'Comptoir de loterie', price: 'En magasin' },
    ],
    about: 'Un dépanneur sur Beaubien. Du pain, de la glace, et un mot sur la température.',
    hours: [
      { day: 'Lundi au vendredi', time: '7 h – 23 h' },
      { day: 'Samedi', time: '8 h – 23 h' },
      { day: 'Dimanche', time: '8 h – 22 h' },
    ],
    phone: '514 555 0130',
    phoneNote: 'Appelez avant de vous déplacer.',
  },
  electrician: {
    brand: 'Électricien',
    url: 'electricien.exemple',
    badge: 'Licencié et assuré',
    title: 'Pas de courant ? On vient aujourd’hui.',
    meta: 'Montréal · 24 heures',
    nav: { services: 'Services', about: 'À propos', hours: 'Heures' },
    call: 'Appelez-nous',
    primary: 'Appeler',
    secondary: 'Demander un prix',
    services: [
      { name: 'Réparation de prise', price: '120 $' },
      { name: 'Changement de panneau', price: '1 400 $' },
      { name: 'Installation de lumière', price: '180 $' },
    ],
    about: 'Un maître électricien à Villeray. Petits travaux, vieux bâtiments, prix clairs.',
    hours: [
      { day: 'Lundi au dimanche', time: '7 h – 21 h' },
      { day: 'Urgence', time: '24 heures' },
      { day: 'Jours fériés', time: 'Sur appel' },
    ],
    phone: '514 555 0140',
    phoneNote: 'Dites ce qui ne marche plus. On apporte la pièce.',
  },
  restaurant: {
    brand: 'Restaurant',
    url: 'restaurant.exemple',
    badge: 'Table pour deux',
    title: 'Réservez une table pour ce soir.',
    meta: 'Montréal · Mercredi au dimanche',
    nav: { services: 'Menu', about: 'À propos', hours: 'Heures' },
    call: 'Appelez-nous',
    primary: 'Appeler',
    secondary: 'Voir le menu',
    services: [
      { name: 'Dîner', price: '24 $' },
      { name: 'Souper', price: '38 $' },
      { name: 'Menu dégustation', price: '65 $' },
    ],
    about: 'Une petite cuisine sur la rue Ontario. Douze tables, un menu, produits du marché.',
    hours: [
      { day: 'Mercredi au dimanche', time: '17 h – 22 h' },
      { day: 'Lundi et mardi', time: 'Fermé' },
      { day: 'Groupes', time: 'Par téléphone' },
    ],
    phone: '514 555 0150',
    phoneNote: 'On garde la table dix minutes.',
  },
  salon: {
    brand: 'Salon',
    url: 'salon.exemple',
    badge: 'Sur rendez-vous',
    title: 'Des cheveux qui tiennent leur forme.',
    meta: 'Montréal · Mardi au samedi',
    nav: { services: 'Services', about: 'À propos', hours: 'Heures' },
    call: 'Appelez-nous',
    primary: 'Appeler',
    secondary: 'Voir les prix',
    services: [
      { name: 'Coupe', price: '55 $' },
      { name: 'Couleur', price: '120 $' },
      { name: 'Brushing', price: '40 $' },
    ],
    about: 'Un salon sur Mont-Royal. Quatre chaises, musique douce, aucune vente forcée.',
    hours: [
      { day: 'Mardi au vendredi', time: '10 h – 19 h' },
      { day: 'Samedi', time: '9 h – 17 h' },
      { day: 'Dimanche et lundi', time: 'Fermé' },
    ],
    phone: '514 555 0160',
    phoneNote: 'Demandez la prochaine chaise libre.',
  },
}

export function demoFor(trade: DemoTrade, lang: Lang): Demo {
  return (lang === 'fr' ? fr : en)[trade]
}
