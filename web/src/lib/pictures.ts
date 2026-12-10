import type { TradeId } from '../pages/TradePage'

/*
  One painted picture per trade, drawn for this site in the paper, ink and lime
  palette. Each is a WebP under 80 KB at 1200 px wide, served from /pictures/.
  The alt text is written in each language, not translated word for word.
*/
export const tradePicture: Record<TradeId, { src: string; alt: { en: string; fr: string } }> = {
  barber: {
    src: '/pictures/barber.webp',
    alt: {
      en: 'A painted barbershop window on Rue Wellington in Verdun: a striped pole, two chairs and a mirror inside, a bicycle outside.',
      fr: 'Une vitrine de barbier peinte sur la rue Wellington à Verdun : une enseigne rayée, deux chaises et un miroir à l’intérieur, un vélo dehors.',
    },
  },
  plumber: {
    src: '/pictures/plumber.webp',
    alt: {
      en: 'A painted basement corner: copper pipes, a red valve wheel, a bucket under a drip and an open toolbox.',
      fr: 'Un coin de sous-sol peint : tuyaux de cuivre, robinet rouge, chaudière sous une fuite et coffre à outils ouvert.',
    },
  },
  clinic: {
    src: '/pictures/clinic.webp',
    alt: {
      en: 'A painted clinic waiting room: two pale chairs, a plant, a reception counter and a window onto a snowy street.',
      fr: 'Une salle d’attente de clinique peinte : deux chaises pâles, une plante, un comptoir d’accueil et une fenêtre sur une rue enneigée.',
    },
  },
  depanneur: {
    src: '/pictures/depanneur.webp',
    alt: {
      en: 'A painted corner dépanneur: a fruit crate outside, a newspaper rack, shelves in the window and a red awning.',
      fr: 'Un dépanneur de coin peint : caisse de fruits dehors, présentoir à journaux, tablettes dans la vitrine et auvent rouge.',
    },
  },
  electrician: {
    src: '/pictures/electrician.webp',
    alt: {
      en: 'A painted workbench: a coil of cable, a breaker panel, a ladder and a yellow hard hat.',
      fr: 'Un établi peint : rouleau de câble, panneau de disjoncteurs, échelle et casque de sécurité jaune.',
    },
  },
  salon: {
    src: '/pictures/salon.webp',
    alt: {
      en: 'A painted hair salon: a styling chair, a round mirror, a shelf of bottles and a tall plant by the window.',
      fr: 'Un salon de coiffure peint : fauteuil de coiffure, miroir rond, tablette de flacons et grande plante près de la fenêtre.',
    },
  },
  restaurant: {
    src: '/pictures/restaurant.webp',
    alt: {
      en: 'A painted neighbourhood restaurant: two tables, bentwood chairs, a chalkboard menu and a window onto a snowy street.',
      fr: 'Un restaurant de quartier peint : deux tables, chaises en bois courbé, menu sur ardoise et fenêtre sur une rue enneigée.',
    },
  },
}

/*
  A second picture for each trade, inside the page rather than at the top: a
  close view of the tools and the counter of that trade. It sits where the page
  used to be three cards of words. Same palette, WebP, under 80 KB.
*/
export const tradeInside: Record<TradeId, { src: string; alt: { en: string; fr: string } }> = {
  barber: {
    src: '/pictures/inside-barber.webp',
    alt: {
      en: 'A painted barber counter: clippers, a wooden comb, a folded towel and a bottle of tonic in front of a mirror.',
      fr: 'Un comptoir de barbier peint : tondeuse, peigne de bois, serviette pliée et flacon de tonic devant un miroir.',
    },
  },
  plumber: {
    src: '/pictures/inside-plumber.webp',
    alt: {
      en: 'A painted space under a kitchen sink: copper pipes, a shut-off valve, a P-trap and a wrench against the cabinet.',
      fr: 'Un dessous d’évier peint : tuyaux de cuivre, robinet d’arrêt, siphon et clé contre l’armoire.',
    },
  },
  clinic: {
    src: '/pictures/inside-clinic.webp',
    alt: {
      en: 'A painted dental counter: a clean sink, a tray of instruments, folded paper towels and a green plant.',
      fr: 'Un comptoir dentaire peint : lavabo propre, plateau d’instruments, serviettes de papier pliées et plante verte.',
    },
  },
  electrician: {
    src: '/pictures/inside-electrician.webp',
    alt: {
      en: 'A painted electrical panel on a wall: neat rows of breakers, a screwdriver and a roll of wire on a stool.',
      fr: 'Un panneau électrique peint sur un mur : rangées de disjoncteurs, tournevis et rouleau de fil sur un tabouret.',
    },
  },
  salon: {
    src: '/pictures/inside-salon.webp',
    alt: {
      en: 'A painted salon shelf: bottles of polish and hair product, a folded towel, a round hand mirror and a comb.',
      fr: 'Une tablette de salon peinte : flacons de vernis et de produit, serviette pliée, miroir à main rond et peigne.',
    },
  },
  restaurant: {
    src: '/pictures/inside-restaurant.webp',
    alt: {
      en: 'A painted café counter: an espresso machine, two small cups, a stack of saucers and a sprig in a vase.',
      fr: 'Un comptoir de café peint : machine à espresso, deux petites tasses, pile de soucoupes et brin dans un vase.',
    },
  },
  depanneur: {
    src: '/pictures/inside-depanneur.webp',
    alt: {
      en: 'A painted corner shop shelf: loaves of bread, a few cans, a jar of local honey and a wooden crate.',
      fr: 'Une tablette de dépanneur peinte : pains, quelques conserves, pot de miel d’ici et caisse de bois.',
    },
  },
}

export const streetPicture = {
  src: '/pictures/street.webp',
  alt: {
    en: 'A painted row of Montreal shop fronts seen from the sidewalk: three awnings, a bicycle and a snowbank.',
    fr: 'Une rangée de vitrines montréalaises peinte depuis le trottoir : trois auvents, un vélo et un banc de neige.',
  },
}

export const processPicture = {
  src: '/pictures/process.webp',
  alt: {
    en: 'A painted desk from above: a sketchbook of page layouts, a pencil, a phone showing a simple page, a cup of coffee and a small plant.',
    fr: 'Un bureau peint vu de dessus : carnet de maquettes, crayon, téléphone montrant une page simple, tasse de café et petite plante.',
  },
}
