/*
  Tous les mots du site français. Même forme que content.en.ts.

  Ce n’est pas une traduction mot à mot. Chaque ligne est écrite comme un
  propriétaire de commerce de Montréal la dirait : « site web », « prenez
  rendez-vous », « soumission », et les prix à la québécoise (1 900 $).
  On dit « on » quand une personne dirait « on ».
*/
import type { Dict, Plan } from './content.en'

export const fr: Dict = {
  brand: {
    name: 'Utiligo',
    tagline: 'Un site web qui vous apporte des appels.',
    email: 'hello@utiligo.ca',
    city: 'Montréal, Québec',
  },

  images: {
    /* ?v=2 is the sharp set. A new address is a new cache entry everywhere. */
    hero: '/images/hero.webp?v=2',
    heroSmall: '/images/hero-1280.webp?v=2',
    heroFront: '/images/hero-front.webp?v=2',
    heroFrontSmall: '/images/hero-front-1280.webp?v=2',
    heroWork: '/images/hero-work.webp',
    meadowPath: '/images/meadow-path.webp',
    loneTree: '/images/lone-tree.webp',
    street: '/images/street.webp',
    sampleBarber: '/images/sample-barber.webp',
    sampleClinic: '/images/sample-clinic.webp',
    sampleShop: '/images/sample-shop.webp',
    spotCall: '/images/spot-call.webp',
    spotPlan: '/images/spot-plan.webp',
    spotLaunch: '/images/spot-launch.webp',
    baBefore: '/images/ba-before-fr.webp',
    baAfter: '/images/ba-after-fr.webp',
  },

  nav: [
    { label: 'Exemples', href: '/fr/exemples' },
    { label: 'Démarche', href: '/fr/processus' },
    { label: 'Tarifs', href: '/fr/tarifs' },
    { label: 'Vérification gratuite', href: '/fr/verification' },
    { label: 'Questions', href: '/fr/faq' },
    { label: 'Contact', href: '/fr/contact' },
  ],

  hero: {
    title: ['Un site web qui', 'vous apporte des appels'],
    lede: 'Pour le barbier, la clinique, le dépanneur, le plombier. Le plus souvent, on est en ligne en deux semaines.',
    primary: { label: 'Réservez un appel gratuit de 15 minutes', href: '/fr/contact' },
    secondary: { label: 'Voir les tarifs', href: '/fr/tarifs' },
    priceItems: ['Nouveau site à partir de 1 900 $', 'Refonte à partir de 1 200 $', 'Page unique 650 $'],
    priceHref: '/fr/tarifs',
    clientsLabel: 'Des sites pour les commerces de votre rue',
  },

  clients: [
    { name: 'Barbiers', style: 'italic-serif' },
    { name: 'Cliniques', style: 'light' },
    { name: 'Commerces', style: 'heavy' },
    { name: 'Plombiers', style: 'regular' },
    { name: 'Dépanneurs', style: 'bold' },
  ],

  pillars: {
    eyebrow: 'Sites démo',
    title: 'Sept démos, sept métiers',
    lede: 'Chacun est une démo que j’ai bâtie pour cette page, pas un client. Trois sont ci-dessous, et les sept sont sur la page des exemples.',
    items: [
      {
        id: 'new',
        title: 'Un barbier à Rosemont',
        who: 'Deux fauteuils. Six jours par semaine. Les rendez-vous se prennent au téléphone.',
        before: 'Le site avait cinq ans. Lent sur un téléphone. Les heures étaient fausses.',
                now: 'Rendez-vous par téléphone, cinq prix sur la page, les heures à un clic.',
        href: '/fr/tarifs',
        demo: '/demos/barber',
        word: 'Barbier',
        kicker: 'Sans rendez-vous ou sur rendez-vous',
        action: 'Réserver un fauteuil',
        image: '/demos/barber/hero-480.webp',
      },
      {
        id: 'redesign',
        title: 'Une clinique dentaire à Villeray',
        who: 'Deux dentistes, une réception. Les nouveaux patients appellent pour savoir si la clinique en prend d’autres.',
        before: 'Le site donnait juste la liste des services. Pas d’heures, pas de formulaire, pas de stationnement.',
                now: 'Services avec prix, assurance expliquée, heures à un clic.',
        href: '/fr/tarifs',
        demo: '/demos/dental',
        word: 'Clinique',
        kicker: 'Rendez-vous et itinéraire',
        action: 'Prendre rendez-vous',
        image: '/demos/dental/hero-480.webp',
      },
      {
        id: 'landing',
        title: 'Un dépanneur du coin',
        who: 'Ouvert sept jours. Café, pain, bière froide.',
        before: 'Aucun site. Les gens le trouvaient sur la carte, ou pas du tout.',
                now: 'Les heures, ce qui est en stock et un numéro pour appeler d’avance.',
        href: '/fr/tarifs',
        demo: '/demos/shop',
        word: 'Dépanneur',
        kicker: 'Commander pour emporter',
        action: 'Commander d’avance',
        image: '/demos/shop/hero-480.webp',
      },
    ],
  },

  exemples: {
    eyebrow: 'Exemples',
    title: 'Sept sites de démonstration à parcourir.',
    lede: 'Sept petits commerces, sept designs différents. Ouvrez-en un et cliquez partout sur votre téléphone. Rien ne s’envoie, et les chiffres sont des exemples.',
    href: '/fr/exemples',
    homeLine: 'Sept sites de démonstration à parcourir',
    filterLabel: 'Filtrer les démos par métier',
    showing: 'sites de démonstration affichés',
    showingOne: 'site de démonstration affiché',
    trades: [
      { id: 'all', label: 'Tout' },
      { id: 'food', label: 'Restauration' },
      { id: 'trades', label: 'Métiers' },
      { id: 'health', label: 'Santé' },
      { id: 'retail', label: 'Commerce' },
      { id: 'beauty', label: 'Beauté' },
    ],
    items: [
      {
        id: 'resto',
        name: 'Café Bécane',
        trade: 'food',
        tradeLabel: 'Restauration',
        line: 'Un café-bistro à Rosemont. Le menu, les heures et une table à réserver.',
        demo: '/demos/resto',
        image: '/demos/resto/hero-960.webp',
        alt: 'Un café peint : une machine à espresso sur un comptoir de bois et un vélo devant la fenêtre.',
      },
      {
        id: 'contractor',
        name: 'Rivet Électrique',
        trade: 'trades',
        tradeLabel: 'Métiers',
        line: 'Un électricien à Villeray. Six services avec les prix, les heures et une soumission au téléphone.',
        demo: '/demos/contractor',
        image: '/demos/contractor/hero-960.webp',
        alt: 'La camionnette peinte d’un électricien, un panneau de fusibles ouvert et un câble enroulé.',
      },
      {
        id: 'salon',
        name: 'Studio Mèche',
        trade: 'beauty',
        tradeLabel: 'Beauté',
        line: 'Un salon sur Mont-Royal. Coupe, couleur et ongles, avec les prix à côté.',
        demo: '/demos/salon',
        image: '/demos/salon/hero-960.webp',
        alt: 'Un poste de salon peint avec un miroir rond, un fauteuil vert et des plantes.',
      },
      {
        id: 'barber',
        name: 'Rue Wellington Barbers',
        trade: 'beauty',
        tradeLabel: 'Beauté',
        line: 'Un barbier à Verdun. Les heures, cinq prix et un seul bouton pour appeler.',
        demo: '/demos/barber',
        image: '/demos/barber/hero-960.webp',
        alt: 'La vitrine peinte d’un barbier avec deux fauteuils de cuir, une enseigne rayée et un vélo.',
      },
      {
        id: 'dental',
        name: 'Clinique Dentaire Villeray',
        trade: 'health',
        tradeLabel: 'Santé',
        line: 'Une clinique dentaire. Nouveaux patients, assurance, heures et formulaire sur une page.',
        demo: '/demos/dental',
        image: '/demos/dental/hero-960.webp',
        alt: 'La façade peinte d’une clinique dentaire avec une fenêtre, un fauteuil et une plante.',
      },
      {
        id: 'plumber',
        name: 'Plomberie Bélanger',
        trade: 'trades',
        tradeLabel: 'Métier',
        line: 'Un plombier de La Petite-Patrie. Six travaux avec les prix, une ligne de nuit et un prix par écrit avant le travail.',
        demo: '/demos/plumber',
        image: '/demos/plumber/hero-960.webp',
        alt: 'Un coin de sous-sol peint, avec des tuyaux de cuivre, un robinet rouge et un seau sous une fuite.',
      },
      {
        id: 'shop',
        name: 'Marché Saint-Zotique',
        trade: 'retail',
        tradeLabel: 'Commerce',
        line: 'Un dépanneur ouvert sept jours. Ce qu’il vend et un numéro pour appeler d’avance.',
        demo: '/demos/shop',
        image: '/demos/shop/hero-960.webp',
        alt: 'Une épicerie de coin peinte avec des caisses de pommes et un chat sur le perron.',
      },
    ],
        byTrade: 'Par métier',
    moreTitle: 'Vous en voulez un comme ça ?',
    moreBody: 'Quinze minutes au téléphone, et on sait lequel fait votre affaire.',
    moreCta: 'Appel gratuit de 15 minutes',
  },

  /*
    /fr/processus : le contrat au complet, une étape à la fois. Chaque étape
    dit ce que le client a dans les mains à la fin. Aucune promesse qui n’est
    pas déjà ailleurs sur le site.
  */
  processPage: {
    href: '/fr/processus',
    eyebrow: 'Démarche',
    title: 'Du premier appel au lancement',
    lede: 'Sept étapes, dans l’ordre. Vous savez ce qui s’en vient, et ce que vous avez entre les mains à la fin de chaque étape.',
    getLabel: 'Vous avez\u00a0:',
    steps: [
      {
        title: 'Le premier appel',
        body: 'Une quinzaine de minutes au téléphone ou en personne. Je demande ce que fait votre commerce, qui vous appelle et ce que vous voulez que le site fasse. Vous n’avez rien à préparer.',
        get: 'Rien à préparer. Juste l’appel.',
      },
      {
        title: 'Un prix par écrit',
        body: 'Une page, un montant fixe, convenu avant le début du travail. Pas de facturation à l’heure et pas de ligne qui grossit après. Si le travail change, on s’entend sur un nouveau prix avant que j’y touche.',
        get: 'La soumission, à garder.',
      },
      {
        title: 'Les textes',
        body: 'J’écris le texte de chaque page à partir de l’appel et de ce que vous avez déjà\u00a0: votre Instagram, votre menu, votre vieux site. Vous lisez et vous corrigez ce qui est faux, dans vos mots.',
        get: 'Le brouillon dans un document partagé.',
      },
      {
        title: 'La construction',
        body: 'Je construis les pages, la version téléphone et le côté français ou anglais si vous avez besoin des deux. Le site se monte sur un lien privé\u00a0: vous le voyez se faire au lieu d’attendre la fin.',
        get: 'Un lien privé pour voir le site pendant qu’il se construit.',
      },
      {
        title: 'La révision',
        body: 'Une ronde de changements sur les textes et les photos. Vous dites ce qu’il faut changer\u00a0; je le change. C’est l’étape où le site arrête de sonner comme moi et commence à sonner comme votre commerce.',
        get: 'Les changements faits, avant la mise en ligne.',
      },
      {
        title: 'Le lancement',
        body: 'Je déménage le site vers votre domaine et je le vérifie sur un téléphone. Ensuite, j’envoie les fichiers et une courte note sur la suite. Le domaine, les fichiers et les textes sont à vous.',
        get: 'Le lien en ligne, les fichiers et la suite.',
      },
      {
        title: 'Après la mise en ligne, si vous voulez',
        body: 'Le forfait entretien à 70\u00a0$ par mois couvre les petits changements, les vérifications et les correctifs. Sans lui, une correction ponctuelle, c’est un court courriel et un prix avant de commencer. Rien ne se facture à l’heure.',
        get: 'Un site qui reste en ligne, ou un prix pour le prochain changement.',
      },
    ],
    worriesTitle: 'Trois questions que les propriétaires posent avant de commencer',
    worriesLede: 'Les mêmes réponses qu’au téléphone. Rien ne change quand vous dites oui.',
    worries: [
      {
        q: '«\u00a0Et si ça ne me plaît pas\u00a0?\u00a0»',
        a: 'Vous voyez les textes avant la construction et le site avant le lancement, et l’étape de révision est là pour ça. Si quelque chose ne fait pas, on le corrige avant que ça parte en ligne.',
      },
      {
        q: '«\u00a0Qu’est-ce que je dois vous donner\u00a0?\u00a0»',
        a: 'Le nom de votre commerce, le numéro et l’adresse que vous voulez afficher, puis les photos et les textes que vous avez déjà. Si vous n’en avez pas, j’écris à partir de l’appel.',
      },
      {
        q: '«\u00a0Et si j’ai déjà un site\u00a0?\u00a0»',
        a: 'Vous le gardez en ligne jusqu’à ce que le nouveau soit prêt. Si Google connaît déjà certaines de ses pages, on garde ces adresses et on les envoie vers les nouvelles.',
      },
    ],
    closingTitle: 'Ça commence par l’appel.',
    closingBody: 'Quinze minutes suffisent pour savoir si un nouveau site est la bonne dépense cette année.',
    closingCta: 'Réservez un appel gratuit de 15 minutes',
  },

  /*
    Les trois pages par métier. Écrites une par une, en français d’ici :
    aucun paragraphe n’est copié d’une page à l’autre.
  */
  trades: {
    barber: {
      label: 'Barbiers',
      path: '/fr/barbiers',
      demo: '/demos/barber',
      eyebrow: 'Barbiers',
      headline: 'Des sites web pour les barbiers de Montréal',
      lede: 'Une page qui montre vos coupes et prend les rendez-vous pendant que vous coupez.',
      needsTitle: 'Ce qu’un site de barbier doit faire',
      needsLede: 'Trois choses décident si le monde réserve chez vous ou chez le barbier du coin.',
      needs: [
        {
          title: 'Des rendez-vous qui marchent sur un téléphone',
          body: 'Le monde réserve avec le pouce, en attendant son café. Deux clics, une heure, c’est fait. Pas d’application à installer, pas de compte à créer.',
        },
        {
          title: 'Des photos de coupes fraîches',
          body: 'Une page avec vos coupes, dans votre chaise, de cette semaine. C’est ça qui fait choisir votre salon plutôt que celui deux rues plus loin.',
        },
        {
          title: 'Une fiche Google qui concorde',
          body: 'Mêmes heures, même adresse, même numéro que le site. Quelqu’un cherche «\u00a0barbier Verdun\u00a0»\u00a0: la fiche et le site ne doivent pas se contredire.',
        },
      ],
      demoLine: 'Voyez une démo faite pour un barbier.',
      demoNote: 'Les heures, cinq prix et un bouton pour appeler. Ouvrez-la sur votre téléphone.',
      pricesTitle: 'Ce que ça coûte',
      prices: [
        { lead: 'À partir de', amount: 1900, note: 'pour un nouveau site' },
        { lead: '', amount: 650, note: 'pour une page unique' },
        { lead: '', amount: 70, note: 'par mois pour le forfait entretien' },
      ],
      pricesNote: 'La moitié au départ. La moitié quand le site part en ligne.',
      questionsTitle: 'Trois questions que les barbiers posent',
      questions: [
        {
          q: '«\u00a0Est-ce qu’on peut réserver à partir de mon lien Instagram\u00a0?\u00a0»',
          a: 'Oui. La page de rendez-vous s’ouvre sur un téléphone, alors le lien dans votre bio tombe dessus. Vous gardez le lien que vous avez\u00a0; il arrête juste de mener à un formulaire fait pour un ordinateur.',
        },
        {
          q: '«\u00a0Est-ce qu’il me faut de nouvelles photos\u00a0?\u00a0»',
          a: 'Non. Des photos de téléphone font la job si la lumière est bonne. Je prends celles de votre Instagram, ou vous m’en envoyez quelques-unes. Une vraie séance, c’est un plus, jamais une condition pour partir.',
        },
        {
          q: '«\u00a0Qu’est-ce qui arrive à mon vieux site\u00a0?\u00a0»',
          a: 'Vous le gardez jusqu’à ce que le nouveau soit en ligne. Si Google connaît déjà certaines de ses pages, on garde ces adresses et on les envoie vers les nouvelles. Rien ne tombe le jour du lancement.',
        },
      ],
      closingTitle: 'Envoyez-moi l’adresse de votre salon.',
      closingBody: 'Je regarde votre Instagram, votre fiche Google et votre site. Ensuite, vous avez un prix par écrit.',
      closingCta: 'Réservez un appel gratuit de 15 minutes',
    },
    plumber: {
      label: 'Plombiers',
      path: '/fr/plombiers',
      demo: '/demos/plumber',
      eyebrow: 'Plombiers',
      headline: 'Des sites web pour les plombiers de Montréal',
      lede: 'Un site qui met votre numéro là où le pouce tombe, et qui dit où vous vous rendez.',
      needsTitle: 'Ce qu’un site de plombier doit faire',
      needsLede: 'Quand l’eau monte dans un sous-sol, personne ne lit. Voici les trois choses qu’on cherche.',
      needs: [
        {
          title: 'Un numéro que le pouce peut frapper',
          body: 'Un numéro, gros comme un bouton, en haut de chaque écran. Pas dans un menu, pas en bas de page. C’est la seule chose qu’on cherche avec de l’eau dans le sous-sol.',
        },
        {
          title: 'Une ligne d’urgence, dite clairement',
          body: 'Ce qui compte comme une urgence, ce que coûte un appel la nuit, et en combien de temps vous répondez. Dites-le une fois, dans vos mots, pour que personne n’ait à deviner à 23\u00a0h.',
        },
        {
          title: 'Des secteurs sur toute l’île',
          body: 'Les quartiers que vous faites, et ceux que vous ne faites pas. Quelqu’un de Pointe-aux-Trembles veut savoir si vous vous rendez là avant de composer.',
        },
      ],
      demoLine: 'Voyez une démo faite pour un plombier.',
      demoNote: 'Plomberie Bélanger\u00a0: six travaux avec les prix, les heures, une ligne de nuit, et un prix dit avant que les outils sortent.',
      pricesTitle: 'Ce que ça coûte',
      prices: [
        { lead: 'À partir de', amount: 1900, note: 'pour un nouveau site' },
        { lead: '', amount: 650, note: 'pour une page unique' },
        { lead: '', amount: 70, note: 'par mois pour le forfait entretien' },
      ],
      pricesNote: 'Un prix convenu avant le début du travail. Pas de facturation à l’heure.',
      questionsTitle: 'Trois questions que les plombiers posent',
      questions: [
        {
          q: '«\u00a0J’ai déjà des appels. Pourquoi un site\u00a0?\u00a0»',
          a: 'Parce que l’appel que vous recevez est celui qui vous a trouvé. Quand deux plombiers sont nommés dans un groupe Facebook, c’est celui qui a un site qu’on va voir. Un site, c’est ce qui fait appeler un inconnu au lieu du nom suivant sur la liste.',
        },
        {
          q: '«\u00a0Est-ce que je peux montrer mon secteur\u00a0?\u00a0»',
          a: 'Oui, et vous devriez. Une liste de quartiers, et une carte si vous en voulez une. Ça vous évite les appels que vous refusez de toute façon.',
        },
        {
          q: '«\u00a0En combien de temps c’est en ligne\u00a0?\u00a0»',
          a: 'Deux semaines pour la plupart des sites d’une page, quand les textes sont prêts. Un plus gros site prend plus de temps\u00a0; vous avez la date par écrit avant que je commence.',
        },
      ],
      closingTitle: 'Dites-moi ce que vous réparez et où vous vous rendez.',
      closingBody: 'Une courte liste suffit. Je réponds avec un prix et une date, et vous décidez après.',
      closingCta: 'Réservez un appel gratuit de 15 minutes',
    },
    depanneur: {
      label: 'Dépanneurs',
      path: '/fr/depanneurs',
      demo: '/demos/shop',
      eyebrow: 'Dépanneurs',
      headline: 'Des sites web pour les dépanneurs de Montréal',
      lede: 'Une page qui dit vos heures, votre livraison, et ce qu’il y a dans le frigidaire ce soir.',
      needsTitle: 'Ce qu’un site de dépanneur doit faire',
      needsLede: 'Un dépanneur ne vend pas de la navigation. Il vend ce dont quelqu’un a besoin dans les dix prochaines minutes.',
      needs: [
        {
          title: 'Des heures qui incluent ce soir',
          body: 'Ouvert jusqu’à 23\u00a0h, ouvert le dimanche, fermé le 1er juillet. Les heures sont la première chose qu’on demande à un dépanneur, au téléphone comme dans la rue.',
        },
        {
          title: 'Un téléphone pour l’article dans votre main',
          body: 'Appelez d’avance et on met l’article derrière le comptoir. Un numéro en haut de la page, assez gros pour un pouce, épargne un déplacement sous la pluie.',
        },
        {
          title: 'Deux langues sur une page',
          body: 'La moitié des clients disent «\u00a0dépanneur\u00a0», l’autre moitié «\u00a0corner store\u00a0». La page s’ouvre dans les deux, et le changement est en haut, là où le regard va d’abord.',
        },
      ],
      demoLine: 'Voyez une démo faite pour un dépanneur.',
      demoNote: 'Le Marché Saint-Zotique est le dépanneur de cette page\u00a0: la marchandise, les heures et un numéro pour appeler d’avance.',
      pricesTitle: 'Ce que ça coûte',
      prices: [
        { lead: 'À partir de', amount: 1900, note: 'pour un nouveau site' },
        { lead: '', amount: 650, note: 'pour une page unique' },
        { lead: '', amount: 70, note: 'par mois pour le forfait entretien' },
      ],
      pricesNote: 'Un prix convenu avant le début du travail. Un nouveau prix ou une nouvelle ligne d’heures, c’est le forfait entretien.',
      questionsTitle: 'Trois questions que les dépanneurs posent',
      questions: [
        {
          q: '«\u00a0Est-ce que le site peut montrer ce qui est en stock\u00a0?\u00a0»',
          a: 'Une courte liste de ce que vous avez toujours\u00a0: pain, œufs, lait, bière, glace, loterie. Une liste en direct ne vaut pas le travail. Une courte liste vraie vaut beaucoup.',
        },
        {
          q: '«\u00a0Et la bière, et la loterie\u00a0?\u00a0»',
          a: 'On suit les règles\u00a0: pas de publicité de bière qui promet un prix que vous n’avez peut-être pas, pas de promesse de loterie, et l’avis de Loto-Québec dans les mots que vous utilisez déjà au comptoir.',
        },
        {
          q: '«\u00a0Est-ce que je peux prendre les commandes au téléphone\u00a0?\u00a0»',
          a: 'Oui\u00a0: le numéro en haut, et une ligne qui dit ce que vous gardez et pour combien de temps. Si vous livrez, la zone et le minimum ont leur propre ligne.',
        },
      ],
      closingTitle: 'Envoyez-moi vos heures.',
      closingBody: 'C’est la première chose à corriger. Ensuite la liste de marchandise, le téléphone et les deux langues.',
      closingCta: 'Réservez un appel gratuit de 15 minutes',
    },
    clinic: {
      label: 'Cliniques',
      path: '/fr/cliniques',
      demo: '/demos/dental',
      eyebrow: 'Cliniques',
      headline: 'Des sites web pour les cliniques de Montréal',
      lede: 'Un site qui prend la demande de rendez-vous, affiche les heures et répond aux questions que les patients posent avant d’appeler.',
      needsTitle: 'Ce qu’un site de clinique doit faire',
      needsLede: 'Les patients vous cherchent avant d’appeler, et ils vous cherchent sur un téléphone, dans la salle d’attente d’une autre clinique.',
      needs: [
        {
          title: 'Des demandes de rendez-vous',
          body: 'Un court formulaire\u00a0: nom, téléphone, ce que c’est. Pas tout le monde peut appeler pendant sa journée de travail. La demande arrive dans la boîte courriel que votre réception lit déjà.',
        },
        {
          title: 'Les heures et le chemin',
          body: 'Les heures du jour, la porte, le métro et où se stationner. Ces trois choses décident si le patient arrive à l’heure ou s’il appelle de son char.',
        },
        {
          title: 'Une page par service',
          body: 'Une page pour chaque chose que vous traitez, dans les mots que les patients tapent\u00a0: douleur au dos, nettoyage dentaire, un genou qui fait mal. C’est comme ça qu’un nouveau patient vous trouve.',
        },
      ],
      demoLine: 'Voyez une démo faite pour une clinique dentaire.',
      demoNote: 'Clinique Dentaire Villeray\u00a0: nouveaux patients, assurance, heures et formulaire de rendez-vous sur une page.',
      pricesTitle: 'Ce que ça coûte',
      prices: [
        { lead: 'À partir de', amount: 1900, note: 'pour un nouveau site' },
        { lead: '', amount: 650, note: 'pour une page unique' },
        { lead: '', amount: 70, note: 'par mois pour le forfait entretien' },
      ],
      pricesNote: 'La soumission est fixe pour le travail convenu. Elle ne grossit pas en cours de route.',
      questionsTitle: 'Trois questions que les cliniques posent',
      questions: [
        {
          q: '«\u00a0Est-ce que les patients peuvent demander une heure en ligne\u00a0?\u00a0»',
          a: 'Oui. Un formulaire de demande, pas un calendrier en direct. Votre réception confirme l’heure, alors il n’y a pas de double réservation ni de plage laissée vide par un patient qui a changé d’idée.',
        },
        {
          q: '«\u00a0Est-ce que c’est en français et en anglais\u00a0?\u00a0»',
          a: 'Les deux, sur le même site. Le patient choisit la langue en haut et chaque page existe en double. Les formulaires et le courriel de confirmation marchent dans les deux langues.',
        },
        {
          q: '«\u00a0Est-ce que vous vous occupez du domaine\u00a0?\u00a0»',
          a: 'Oui. Je transfère le domaine et je configure le courriel, et les deux restent en marche pendant le déménagement. Le nom reste dans votre compte, à votre nom.',
        },
      ],
      closingTitle: 'Dites-moi qui sont vos patients.',
      closingBody: 'Une clinique qui reçoit des familles et une qui reçoit des sportifs n’ont pas les mêmes mots. Quinze minutes suffisent pour trouver les vôtres.',
      closingCta: 'Réservez un appel gratuit de 15 minutes',
    },
    electrician: {
      label: 'Électriciens',
      path: '/fr/electriciens',
      demo: '/demos/contractor',
      eyebrow: 'Électriciens',
      headline: 'Des sites web pour les électriciens de Montréal',
      lede: 'Un site qui montre ce que vous branchez, ce que ça coûte, et en combien de temps vous répondez à un panneau mort.',
      needsTitle: 'Ce qu’un site d’électricien doit faire',
      needsLede: 'Trois choses décident si quelqu’un devant un disjoncteur qui saute appelle vous ou ouvre une vidéo.',
      needs: [
        {
          title: 'Les travaux que vous prenez, nommés',
          body: 'Changement de panneau, une prise neuve, un recâblage de cuisine, une inspection de propriétaire. Six lignes avec un prix de départ valent mieux qu’un «\u00a0tous travaux électriques\u00a0». Quelqu’un avec un circuit mort veut savoir que vous faites cette job cette semaine.',
        },
        {
          title: 'La preuve que vous êtes licencié et assuré',
          body: 'Votre numéro de licence, la RBQ ou la CMEQ, et la ligne d’assurance, en texte clair près du haut. Un propriétaire ne peut pas engager un électricien sans licence\u00a0: c’est la première chose qu’il vérifie avant d’appeler.',
        },
        {
          title: 'Un numéro pour le panneau mort',
          body: 'Un numéro en haut de chaque écran, et une ligne sur ce que vous chargez pour un appel en soirée. Une lumière de corridor qui ne revient pas, c’est un problème de soirée\u00a0: le site doit y répondre à huit heures.',
        },
      ],
      demoLine: 'Voyez une démo faite pour un électricien.',
      demoNote: 'Rivet Électrique\u00a0: six services avec les prix, les heures, la ligne de licence et une soumission au téléphone. Ouvrez-la sur votre téléphone.',
      pricesTitle: 'Ce que ça coûte',
      prices: [
        { lead: 'À partir de', amount: 1900, note: 'pour un nouveau site' },
        { lead: '', amount: 650, note: 'pour une page unique' },
        { lead: '', amount: 70, note: 'par mois pour le forfait entretien' },
      ],
      pricesNote: 'La soumission est fixe. Une pièce est en extra seulement si vous l’approuvez avant.',
      questionsTitle: 'Trois questions que les électriciens posent',
      questions: [
        {
          q: '«\u00a0Est-ce qu’il faut une page par service\u00a0?\u00a0»',
          a: 'Six services sur une page suffisent au départ, chacun avec un prix de départ. Une page par service vaut la peine quand le monde cherche cette job par son nom, comme «\u00a0changement de panneau Villeray\u00a0».',
        },
        {
          q: '«\u00a0Le site peut-il prendre une photo du panneau\u00a0?\u00a0»',
          a: 'Oui. Le client envoie une photo du panneau avant la visite, et vous voyez dans quoi vous entrez. Le formulaire garde la photo avec la demande\u00a0: personne ne cherche dans les textos.',
        },
        {
          q: '«\u00a0Et si je travaille seul et que je réponds sur le chantier\u00a0?\u00a0»',
          a: 'Alors dites quand vous répondez. «\u00a0Textos jusqu’à 16\u00a0h, appels après 16\u00a0h\u00a0», c’est honnête et ça marche. Un site qui dit «\u00a0toujours disponible\u00a0» et qui ne répond pas vous coûte l’appel suivant.',
        },
      ],
      closingTitle: 'Dites-moi ce que vous branchez et où vous travaillez.',
      closingBody: 'Une courte liste de travaux et les quartiers suffisent. Vous avez un prix et une date par écrit.',
      closingCta: 'Réservez un appel gratuit de 15 minutes',
    },
    salon: {
      label: 'Salons',
      path: '/fr/salons',
      demo: '/demos/salon',
      eyebrow: 'Salons',
      headline: 'Des sites web pour les salons de coiffure de Montréal',
      lede: 'Un site qui montre vos coupes, vos prix et votre chaise, et qui prend le rendez-vous pendant que vous colorez.',
      needsTitle: 'Ce qu’un site de salon doit faire',
      needsLede: 'Une cliente choisit un salon en trois écrans\u00a0: une photo, un prix, une heure. S’il en manque un, elle réserve au salon du coin.',
      needs: [
        {
          title: 'Des photos de votre travail, pas des banques d’images',
          body: 'Une galerie de vraies coupes et de vraies couleurs, de la saison, avec le nom de la coiffeuse sous chaque photo. On demande la personne, pas juste le salon\u00a0: «\u00a0c’est qui qui a fait ce balayage\u00a0?\u00a0», c’est la question à laquelle la page répond.',
        },
        {
          title: 'Une liste de prix qui tient sur un écran',
          body: 'Coupe, couleur, mèches, brushing, mariage. Un prix de départ pour chaque, et une note quand les cheveux longs ou une première visite changent le prix. Une cliente qui doit appeler pour un prix souvent n’appelle pas.',
        },
        {
          title: 'Une réservation au nom de la coiffeuse',
          body: 'Choisir le service, choisir la coiffeuse, choisir l’heure. Le lien de réservation s’ouvre sur un téléphone et montre le vrai calendrier\u00a0: personne ne traverse l’île pour une plage qui n’était pas libre.',
        },
      ],
      demoLine: 'Voyez une démo faite pour un salon.',
      demoNote: 'Studio Mèche\u00a0: coupe, couleur et ongles avec les prix à côté, et un bouton de réservation sur le premier écran.',
      pricesTitle: 'Ce que ça coûte',
      prices: [
        { lead: 'À partir de', amount: 1900, note: 'pour un nouveau site' },
        { lead: '', amount: 650, note: 'pour une page unique' },
        { lead: '', amount: 70, note: 'par mois pour le forfait entretien' },
      ],
      pricesNote: 'La moitié au départ, la moitié au lancement. Les photos sont à vous\u00a0; une séance est en extra et optionnelle.',
      questionsTitle: 'Trois questions que les salons posent',
      questions: [
        {
          q: '«\u00a0Est-ce que la cliente peut choisir sa coiffeuse\u00a0?\u00a0»',
          a: 'Oui. Chaque coiffeuse a un nom et une photo, et l’étape de réservation demande laquelle. Les sans-rendez-vous restent possibles\u00a0; la page dit juste quelles chaises les prennent et quand.',
        },
        {
          q: '«\u00a0Est-ce qu’il me faut de nouvelles photos\u00a0?\u00a0»',
          a: 'Pas pour partir. Des photos de téléphone près de la fenêtre suffisent. Je place les douze meilleures en ordre et je les découpe en carré pour que la galerie soit égale. Une vraie séance peut venir plus tard.',
        },
        {
          q: '«\u00a0Et les cartes-cadeaux et les produits\u00a0?\u00a0»',
          a: 'Un court bloc chacun, avec le prix et une ligne sur comment se les procurer. Une vraie boutique en ligne, c’est un autre contrat\u00a0; la plupart des salons vendent plus au comptoir que par un panier.',
        },
      ],
      closingTitle: 'Envoyez-moi votre Instagram et votre liste de prix.',
      closingBody: 'Je regarde le travail que vous publiez et les prix que vous chargez. Ensuite, vous avez un prix par écrit, avec une date.',
      closingCta: 'Réservez un appel gratuit de 15 minutes',
    },
    restaurant: {
      label: 'Restaurants',
      path: '/fr/restaurants',
      demo: '/demos/resto',
      eyebrow: 'Restaurants',
      headline: 'Des sites web pour les restaurants et les cafés de Montréal',
      lede: 'Un site avec les heures du jour, le menu que vous servez vraiment, et une table qu’on peut réserver de la rue.',
      needsTitle: 'Ce qu’un site de restaurant doit faire',
      needsLede: 'Quelqu’un sur le coin de la rue, avec un téléphone, veut trois choses\u00a0: êtes-vous ouvert, qu’est-ce qu’il y a au menu, puis-je avoir une table. Donnez ça en premier.',
      needs: [
        {
          title: 'Des heures qui changent quand vous changez',
          body: 'Les heures du jour en haut, la dernière commande de la cuisine, et une semaine fermée en juillet, dite avant que ça arrive. Les résultats de recherche et les cartes copient ce que la page dit\u00a0: la page doit être juste.',
        },
        {
          title: 'Le menu en texte, avec le prix du jour',
          body: 'Du texte, pas la photo d’une page plastifiée. Un téléphone peut le lire, un lecteur d’écran aussi, et un prix se change en une minute. Dites ce qui est parti au lieu de le laisser affiché.',
        },
        {
          title: 'Une table, un appel, ou une commande pour emporter',
          body: 'Un bouton pour le système de réservation que vous utilisez déjà, un pour le téléphone, et une ligne sur le takeout. Un groupe de six à sept heures a besoin d’une porte, pas d’un formulaire.',
        },
      ],
      demoLine: 'Voyez une démo faite pour un café-bistro.',
      demoNote: 'Café Bécane\u00a0: le menu, les heures et une table à réserver, sur une page. La démo ne prend pas de vraies réservations.',
      pricesTitle: 'Ce que ça coûte',
      prices: [
        { lead: 'À partir de', amount: 1900, note: 'pour un nouveau site' },
        { lead: '', amount: 650, note: 'pour une page unique' },
        { lead: '', amount: 70, note: 'par mois pour le forfait entretien' },
      ],
      pricesNote: 'Un prix convenu avant le travail. Les menus et les heures restent à vous, ou je les change pour vous.',
      questionsTitle: 'Trois questions que les restaurants posent',
      questions: [
        {
          q: '«\u00a0Est-ce qu’il me faut un site si j’ai déjà une plateforme de réservation\u00a0?\u00a0»',
          a: 'Oui, parce que la page de la plateforme n’est pas à vous. Votre site, c’est là que vous montrez la salle, le menu et l’histoire, puis il passe le client au système que vous payez déjà.',
        },
        {
          q: '«\u00a0Le menu peut-il changer chaque semaine\u00a0?\u00a0»',
          a: 'Oui. Je construis le menu comme une liste simple que vous pouvez modifier, ou le forfait entretien couvre une mise à jour par semaine. Un menu qui reste faux un mois coûte plus cher que la mise à jour.',
        },
        {
          q: '«\u00a0Le site est-il en français et en anglais\u00a0?\u00a0»',
          a: 'Les deux, écrits pour chaque langue. Un menu ne se traduit pas mot pour mot\u00a0: «\u00a0grilled cheese\u00a0» reste «\u00a0grilled cheese\u00a0», et le reste se lit comme s’il avait été écrit dans la langue de l’écran.',
        },
      ],
      closingTitle: 'Envoyez-moi le menu et les heures que vous faites.',
      closingBody: 'Je lis les deux, et le site dit ce que vous servez aujourd’hui, pas ce que vous serviez en 2023.',
      closingCta: 'Réservez un appel gratuit de 15 minutes',
    },
  },

  metrics: [
    { value: 1900, prefix: '', suffix: ' $', label: 'pour un nouveau site', decimals: 0 },
    { value: 1200, prefix: '', suffix: ' $', label: 'pour une refonte', decimals: 0 },
    { value: 650, prefix: '', suffix: ' $', label: 'pour une page unique', decimals: 0 },
    { value: 70, prefix: '', suffix: ' $', label: 'par mois pour les petits changements', decimals: 0 },
  ],

  process: {
    eyebrow: 'Comment ça marche',
    title: 'Trois étapes, aucune surprise',
    lede: 'Pas de longs documents. Pas de facturation à l’heure. Vous connaissez le prix avant la fin de la deuxième étape.',
  },

  steps: [
    {
      n: '01',
      title: 'Un appel de 15 minutes',
      body: 'Vous me parlez de votre commerce. Je vous dis si un nouveau site vaut la dépense cette année.',
      spot: '/images/spot-call.webp',
      spotAlt: 'Un téléphone peint avec un bouton d’appel.',
    },
    {
      n: '02',
      title: 'Une page, un prix',
      body: 'Vous recevez une courte liste : ce que je construis, ce que ça coûte, quand ça part en ligne. Vous dites oui avant que je commence.',
      spot: '/images/spot-plan.webp',
      spotAlt: 'Une page peinte avec une courte liste de travail.',
    },
    {
      n: '03',
      title: 'Bâtir, vérifier, lancer',
      body: 'Vous voyez le design sur votre téléphone. Ensuite le vrai site. On lance, et les fichiers sont à vous.',
      spot: '/images/spot-launch.webp',
      spotAlt: 'Une fusée peinte et une petite devanture.',
    },
  ],

  trust: {
    title: 'Pas d’agence. Pas de modèle. Pas de facture surprise.',
    lede: 'Quatre choses vraies avant de commencer.',
    facts: [
      { title: 'Fait à Montréal', body: 'Je travaille ici. Je connais les rues, les clients et l’hiver.' },
      { title: 'Fait à la main', body: 'Chaque site est fait pour un commerce. Pas un modèle avec votre nom dessus.' },
      { title: 'Une seule personne', body: 'Vous me parlez du premier appel jusqu’au jour du lancement.' },
      { title: 'Prix connu d’avance', body: 'Le prix est sur cette page avant qu’on se parle. La soumission ne change pas en cours de route.' },
    ],
  },

  includes: [
    'Fonctionne sur un téléphone',
    'Textes écrits pour vous',
    'Un clic pour appeler',
    'Formulaire de contact',
    'Hébergement installé',
    'Les fichiers sont à vous',
  ],

  cta: {
    title: 'Parlez-moi de votre commerce.',
    lede: 'Ce que vous faites, où vous travaillez et ce que le site devrait vous apporter. Une phrase suffit.',
    primary: { label: 'Réservez un appel gratuit de 15 minutes', href: '/fr/contact' },
    secondary: { label: 'Écrivez à hello@utiligo.ca', href: 'mailto:hello@utiligo.ca' },
  },

  faq: [
    {
      q: 'Combien de temps ça prend, un site ?',
      a: 'Une page unique prend environ une semaine. Un site complet prend deux à trois semaines.',
    },
    {
      q: 'Combien ça coûte, et pourquoi ?',
      a: 'Une page unique, 650 $. Un nouveau site part à 1 900 $. Une refonte, à 1 200 $. Le prix couvre la construction, la version téléphone, le domaine et la mise en ligne. Pas de facturation à l’heure.',
    },
    {
      q: 'Qui écrit les textes ?',
      a: 'C’est moi, après un court appel sur votre commerce. Vous corrigez ce que je comprends mal. Vous connaissez votre métier. Je sais ce qui fait qu’un client appelle au lieu de défiler.',
    },
    {
      q: 'À qui appartient le site ?',
      a: 'À vous. Le domaine, les fichiers et les textes sont à vous. Rien n’est retenu. Vous pouvez confier le site à quelqu’un d’autre n’importe quand.',
    },
    {
      q: 'Qu’est-ce qui se passe après le lancement ?',
      a: 'Je mets l’hébergement en place et je vérifie le site sur un téléphone. Vous recevez les fichiers et une courte note sur la suite. Après ça, vous pouvez envoyer le lien à vos clients.',
    },
    {
      q: 'Qui fait les mises à jour ?',
      a: 'Vous pouvez le faire, ou je peux le faire. Les petits changements passent par le forfait entretien à 70 $ par mois, ou par un court courriel pour une correction unique. Les changements plus gros ont un prix avant de commencer.',
    },
  ],

  plans: [
    {
      id: 'landing',
      name: 'Page unique',
      blurb: 'Une page pour une offre.',
      price: 650,
      unit: 'une fois',
      cta: 'Réservez un appel',
      href: '/fr/contact',
      features: ['Textes retouchés pour vous', 'Fait pour un téléphone', 'Un clic pour appeler ou un formulaire', 'En ligne en une semaine environ'],
    },
    {
      id: 'new',
      name: 'Nouveau site',
      blurb: 'Cinq à sept pages pour un commerce qui veut être trouvé.',
      price: 1900,
      unit: 'une fois',
      from: true,
      cta: 'Réservez un appel',
      href: '/fr/contact',
      featured: true,
      features: ['Structure et textes, bâtis avec vous', 'Conseils pour les photos', 'Domaine, hébergement et SSL', 'Fichiers et notes à la fin'],
    },
    {
      id: 'redesign',
      name: 'Refonte',
      blurb: 'On garde les pages que Google connaît. On refait le reste.',
      price: 1200,
      unit: 'une fois',
      from: true,
      cta: 'Réservez un appel',
      href: '/fr/contact',
      features: ['Vitesse et version téléphone d’abord', 'Anciens liens redirigés vers les nouvelles pages', 'Contenu vérifié, pas réécrit'],
    },
  ] as Plan[],

  comparison: {
    groups: [
      {
        name: 'Le travail',
        rows: [
          { label: 'Pages', values: ['1', '5 à 7', 'Vos pages actuelles'] },
          { label: 'Versions téléphone et ordinateur', values: [true, true, true] },
          { label: 'Domaine, hébergement et SSL installés', values: [true, true, 'Gardé tel quel'] },
          { label: 'En ligne en', values: ['Environ une semaine', '2 à 3 semaines', '2 à 3 semaines'] },
        ],
      },
      {
        name: 'Textes et design',
        rows: [
          { label: 'Structure et textes, bâtis avec vous', values: [false, true, true] },
          { label: 'Textes retouchés pour vous', values: [true, true, true] },
          { label: 'Conseils pour les photos', values: [false, true, false] },
          { label: 'Anciens liens redirigés', values: [false, true, true] },
        ],
      },
      {
        name: 'Après le lancement',
        rows: [
          { label: 'Fichiers et notes à la fin', values: [true, true, true] },
          { label: 'Forfait entretien', values: ['70 $ / mois', '70 $ / mois', '70 $ / mois'] },
          { label: 'Petites modifications chaque mois', values: ['Avec le forfait entretien', 'Avec le forfait entretien', 'Avec le forfait entretien'] },
          { label: 'Délai de réponse', values: ['1 jour ouvrable', '1 jour ouvrable', '1 jour ouvrable'] },
        ],
      },
    ],
  },

  pricing: {
    eyebrow: 'Tarifs',
    title: 'Combien ça coûte',
    lede: 'Ce sont les prix de départ. La soumission est fixe pour le travail qu’on a convenu. Elle ne bouge pas en cours de route.',
    note: 'Le forfait entretien est de 70 $ par mois. Annulez quand vous voulez.',
        care: { name: 'Forfait entretien', amount: '70 $', per: '/ mois', blurb: 'Hébergement, petits changements et une vérification de temps en temps.' },
    carePlan: {
      title: 'Le forfait entretien, 70 $ par mois',
      lede: 'Pour un site qui reste juste après la mise en ligne. Annulation en tout temps.',
      items: [
        'L’hébergement maintenu en marche',
        'Petits changements de texte et de photo, par courriel',
        'Une vérification de la vitesse, sur ordinateur et sur téléphone',
        'Un court rapport par mois',
        'Annulation en tout temps',
      ],
    },
  },

  pricingFaq: [
    {
      q: 'Pourquoi chaque prix dit « à partir de » ?',
      a: 'Un site de trois pages et un site de sept pages, ce n’est pas le même travail. C’est l’appel qui décide.',
    },
    {
      q: 'Est-ce que je paie un dépôt ?',
      a: 'La moitié au départ. La moitié quand le site part en ligne. Le forfait entretien est facturé chaque mois. Vous pouvez l’arrêter n’importe quand.',
    },
    {
      q: 'Qu’est-ce qui n’est pas inclus ?',
      a: 'La publicité, les photos, le logo et la prise de rendez-vous en ligne sont facturés à part. Je le dis avant le début du travail, pas après.',
    },
  ],

  faqPage: {
    eyebrow: 'Questions',
    title: 'Douze réponses avant de payer.',
    lede: 'Les questions que les propriétaires posent au premier appel. Des réponses courtes, sans argumentaire.',
    href: '/fr/faq',
    items: [
      {
        q: 'Combien de temps ça prend ?',
        a: 'Une page unique prend environ une semaine. Un nouveau site prend deux à trois semaines, et une refonte à peu près le même temps. On fixe la date de mise en ligne au premier appel. Si elle bouge, je vous le dis tôt.',
      },
      {
        q: 'Qui écrit les textes ?',
        a: 'C’est moi, après un court appel sur votre commerce. Vous corrigez ce que je comprends mal. Vous connaissez votre métier, et je sais ce qui fait qu’un client appelle au lieu de défiler.',
      },
      {
        q: 'Qui prend les photos ?',
        a: 'Vous, avec votre téléphone. Je vous dis quelles deux ou trois photos comptent, et où vous placer. Si vos photos ne sont pas utilisables, je fais avec et je vous le dis avant de commencer.',
      },
      {
        q: 'Qu’est-ce qui se passe après la mise en ligne ?',
        a: 'Je mets l’hébergement en place, je vérifie le site sur un téléphone, puis je vous envoie le lien et les fichiers. La première semaine, je garde un œil sur les liens brisés et les pages lentes. Ensuite, les petits changements passent par courriel ou par le forfait entretien.',
      },
      {
        q: 'Est-ce que le site est à moi ?',
        a: 'Oui. Le domaine, les fichiers et les textes sont à vous. Vous pouvez confier le site à un autre créateur ou à un autre hébergeur n’importe quand, et je ne garde rien.',
      },
      {
        q: 'Est-ce que je peux le modifier moi-même ?',
        a: 'Le site est bâti à la main. Les petits changements font partie du forfait mensuel. Les plus gros changements sont chiffrés avant le début du travail.',
      },
      {
        q: 'Est-ce que le site va apparaître sur Google ?',
        a: 'Chaque page a un titre, une description et sa place dans le plan du site. Le site est rapide sur un téléphone, et Google aime ça. Je ne peux pas promettre de position : ça dépend de la concurrence, des avis et des liens, et ce n’est pas moi qui décide.',
      },
      {
        q: 'Est-ce que j’ai besoin du forfait à 70 $ par mois ?',
        a: 'Non. Le site fonctionne sans. Le forfait paie l’hébergement, les petits changements et une vérification de temps en temps. Vous pouvez l’arrêter n’importe quel mois. Si vous l’arrêtez, vous reprenez l’hébergement et je vous aide à le déménager.',
      },
      {
        q: 'Est-ce que vous travaillez avec mon domaine actuel ?',
        a: 'Oui. Je pointe votre domaine vers le nouveau site et je garde les anciens liens en marche. Si le domaine est chez un registraire qui vous convient, il reste là.',
      },
      {
        q: 'Est-ce que vous faites le français et l’anglais ?',
        a: 'Oui, les deux. Chaque version est écrite pour son lecteur, pas traduite mot à mot. Ce site a une version anglaise et une version française : vous êtes sur l’une des deux.',
      },
      {
        q: 'Et si ça ne me plaît pas ?',
        a: 'Vous voyez la première maquette sur votre téléphone avant que je bâtisse les pages, et vous me donnez une liste de changements. Si ce n’est toujours pas juste après, on arrête là et vous payez le travail fait jusqu’à ce point.',
      },
      {
        q: 'À qui est-ce que je parle ?',
        a: 'À moi. Utiligo, c’est une personne à Montréal, pas une agence. Vous écrivez à hello@utiligo.ca et je réponds, la plupart du temps en un jour ouvrable.',
      },
    ],
    endTitle: 'Toujours pas sûr ?',
    endBody: 'Appelez-moi 15 minutes. C’est gratuit, et sans argumentaire.',
    endLabel: 'Réservez un appel gratuit de 15 minutes',
    pricesHref: '/fr/tarifs',
    pricesLabel: 'Voir les tarifs',
    contactTitle: 'Avant de m’écrire',
    contactBody: 'Les prix, les délais, qui écrit les textes : la plupart des réponses sont sur une page.',
    contactLink: 'Lire les questions',
    pricingLink: 'Douze réponses avant de payer',
  },

  check: {
    eyebrow: 'Vérification gratuite',
    title: 'Huit questions sur votre propre site.',
    lede: 'Répondez oui ou non. Une minute, sur votre téléphone. Rien n’est envoyé et rien n’est enregistré.',
    noSite: 'Pas de site du tout ? Répondez non à chaque question.',
    href: '/fr/verification',
    homeLine: 'Vérifiez votre propre site en une minute',
    yes: 'Oui',
    no: 'Non',
    groupLabel: 'Questions sur votre site web',
    rowLabel: 'Réponse',
    progress: 'sur 8 répondues',
    scoreTitle: 'Réponses oui',
    pending: 'Répondez aux huit questions pour voir votre bande.',
    reset: 'Effacer les réponses',
    bandsTitle: 'Les trois bandes',
    bandsLede: 'Comptez vos réponses oui. Chaque bande dit ce que ça veut dire et quoi faire ensuite.',
    bandHere: 'Votre bande',
    questions: [
      {
        q: 'Votre site s’ouvre-t-il en moins de trois secondes sur votre téléphone ?',
        hint: 'Ouvrez-le sur votre téléphone, sans Wi-Fi, et comptez.',
      },
      { q: 'Votre numéro de téléphone est-il sur le premier écran ?' },
      { q: 'Peut-on vous appeler, ou prendre rendez-vous, en un seul clic ?' },
      { q: 'Le premier écran dit-il clairement ce que vous faites ?' },
      { q: 'Affichez-vous vos prix, ou un prix « à partir de » ?', hint: 'Un prix « à partir de » suffit.' },
      { q: 'Vos heures et votre adresse se trouvent-elles facilement ?' },
      { q: 'Le site a-t-il l’air correct sur un téléphone ?' },
      { q: 'Avez-vous changé quelque chose sur le site dans la dernière année ?', hint: 'Une nouvelle photo, de nouvelles heures, un nouveau prix.' },
    ] as { q: string; hint?: string }[],
    bands: [
      {
        id: 'job',
        range: '7 ou 8 oui',
        name: 'Votre site fait sa job.',
        meaning:
          'Presque tout ce qu’un client cherche est sur la page, sur un téléphone, et c’est à jour. Ce qui reste, ce sont de petits changements, pas une reconstruction.',
        step: 'Le forfait entretien fait votre affaire ici.',
        cta: 'Voir le forfait entretien',
        href: '/fr/tarifs',
      },
      {
        id: 'calls',
        range: '4 à 6 oui',
        name: 'Il vous fait perdre des appels.',
        meaning:
          'La moitié des réponses sont non, alors un client doit deviner ou rappeler avant de vous joindre. Les pages que Google connaît déjà valent la peine d’être gardées.',
        step: 'Une refonte fait votre affaire ici.',
        cta: 'Voir la refonte',
        href: '/fr/tarifs',
      },
      {
        id: 'weekly',
        range: '0 à 3 oui',
        name: 'Il vous coûte des appels chaque semaine.',
        meaning:
          'Sept réponses sur huit sont non, ou plus. Le site ne dit pas ce que vous faites, quand vous êtes ouvert, ni comment vous joindre.',
        step: 'Un nouveau site fait votre affaire ici.',
        cta: 'Voir le nouveau site',
        href: '/fr/tarifs',
      },
    ] as { id: string; range: string; name: string; meaning: string; step: string; cta: string; href: string }[],
    callTitle: 'Vous ne savez pas quoi faire avec le score ?',
    callBody: 'Quinze minutes au téléphone suffisent. C’est gratuit, et sans argumentaire.',
    callLabel: 'Réservez un appel gratuit de 15 minutes',
    sendTitle: 'Envoyez ceci à quelqu’un',
    sendBody: 'Copiez le lien, ou envoyez-le par courriel avec une courte phrase déjà écrite.',
    copy: 'Copier le lien',
    copied: 'Lien copié',
    copyFail: 'La copie n’a pas fonctionné. Sélectionnez l’adresse ici :',
    mail: 'Envoyer par courriel',
    mailSubject: 'Huit questions sur votre site web',
    mailBody:
      'Une vérification d’une minute pour un site de commerce : huit réponses oui ou non, et un score sur 8. Rien n’est enregistré. https://utiligo.ca/fr/verification',
    privacy: 'Vos réponses restent sur cet écran. Rien n’est enregistré et rien n’est envoyé.',
  },

  contact: {
    title: 'Parlez-moi de votre commerce.',
    lede: 'Ce que vous faites, où vous travaillez et ce que le site devrait vous apporter. Une phrase suffit.',
    needs: [
      { value: 'new', label: 'Un nouveau site' },
      { value: 'redesign', label: 'Une refonte' },
      { value: 'landing', label: 'Une page unique' },
      { value: 'care', label: 'Un forfait entretien' },
      { value: 'unsure', label: 'Je ne sais pas encore' },
    ],
    when: [
      { value: 'soon', label: 'Le plus tôt possible' },
      { value: 'month', label: 'Dans le mois qui vient' },
      { value: 'quarter', label: 'Dans deux ou trois mois' },
      { value: 'planning', label: 'Encore en réflexion' },
    ],
    expect: [
      { title: 'Une réponse claire', body: 'Je vous dis si un nouveau site est la bonne dépense cette année.' },
      { title: 'Un prix, par écrit', body: 'Ce que je construis, ce que ça coûte, quand ça part en ligne.' },
      { title: 'Pas de vente forcée', body: 'Une courte soumission par courriel. Ensuite, vous décidez.' },
    ],
  },

  /*
    Les trois guides à /fr/guides. Écrits en français, pas traduits. Chaque
    guide mène à la page de métier qui convient, aux tarifs et à la démarche.
  */
  guides: {
    href: '/fr/guides',
    eyebrow: 'Guides',
    title: 'Six guides pour les propriétaires qui veulent plus d’appels',
    lede: 'Des lectures courtes sur ce qui fait sonner le téléphone\u00a0: ce qu’un site de métier doit faire, pourquoi un site reste tranquille, combien coûte un site, comment la carte choisit un commerce, ce qu’Instagram ne peut pas faire, et comment demander un avis.',
    read: 'Lire le guide',
    toc: 'Sur cette page',
    byline: 'Utiligo, Montréal',
    date: '9 décembre 2026',
    related: 'La suite',
    endLabel: 'Réservez un appel gratuit de 15 minutes',
    items: [
      {
        id: 'barbershop',
        href: '/fr/guides/site-pour-un-barbier',
        title: 'Ce qu’un site de barbier doit faire',
        line: 'Montrez les coupes, les prix et les heures, puis faites sonner le téléphone.',
        description:
          'Des photos de vos vraies coupes, les prix d’une coupe et d’une barbe, vos heures, sans rendez-vous ou sur rendez-vous, une carte avec le stationnement et un seul geste pour appeler.',
        lede: 'Un site de barbier a un seul travail\u00a0: aider une personne à décider de s’asseoir dans votre chaise. Voici ce qui fait ce travail, dans l’ordre où le client le cherche.',
        sections: [
          {
            id: 'photos',
            heading: 'Montrez les coupes avec de vraies photos',
            body: [
              'Ce sont vos photos qui vendent. Une personne veut voir la coupe qu’elle a en tête\u00a0: un fade, une ligne de barbe, une coupe aux ciseaux sur des cheveux longs. Les photos de banque d’images se reconnaissent tout de suite, et elles donnent l’air d’un commerce en carton.',
              'Dix à quinze photos suffisent. Prenez-les avec la lumière que vous avez déjà dans le salon, sans lisser la peau. Placez votre meilleure photo en haut et écrivez le prix de cette coupe juste à côté. Une photo avec un prix répond à deux questions d’un coup.',
              'Demandez au client la permission de prendre la photo à la fin de la coupe. La plupart disent oui, et la photo ressemble à votre travail parce que c’est le vôtre.',
            ],
          },
          {
            id: 'prices',
            heading: 'Mettez les prix près du haut',
            body: [
              'La plupart des gens cherchent une chose en premier\u00a0: le prix d’une coupe. Écrivez une courte liste près du haut\u00a0: une coupe, une coupe et barbe, une taille de barbe, une coupe d’enfant si vous en faites. Dites si les cheveux longs ou une première visite changent le prix.',
              'Si vous ne voulez pas afficher la liste complète, écrivez le prix de départ d’une coupe. Une page sans chiffre envoie le lecteur au prochain salon sur la carte, et ce salon coupe peut-être moins bien que vous.',
              'Gardez la liste en texte, pas dans une photo de menu. Sur un téléphone, le texte se lit à n’importe quelle taille, et un lecteur d’écran peut le lire à voix haute.',
            ],
          },
          {
            id: 'hours',
            heading: 'Écrivez vos heures, et ce qui arrive après',
            body: [
              'Les heures d’ouverture vont haut dans la page. Écrivez-les comme le client les lit\u00a0: du lundi au vendredi, puis le samedi, puis le dimanche. Si vous fermez le mardi midi, écrivez-le aussi.',
              'La personne qui lit à dix heures du soir a besoin d’une ligne de plus\u00a0: quand vous rouvrez, et comment laisser un message que vous allez voir. Cette ligne transforme un salon fermé en salon qui répond.',
            ],
          },
          {
            id: 'booking',
            heading: 'Sans rendez-vous ou sur rendez-vous\u00a0: choisissez et dites-le',
            body: [
              'Certains salons prennent sans rendez-vous. D’autres prennent sur rendez-vous. Certains font les deux. Un visiteur ne peut pas deviner lequel vous êtes, alors écrivez-le\u00a0: une file d’attente, des chaises sur rendez-vous, ou un lien de réservation qui s’ouvre sur un téléphone.',
              'Si vous prenez sur rendez-vous, la page de réservation doit se faire avec un seul pouce. Essayez-la vous-même sur un téléphone, dans la rue, pas sur le wifi du salon.',
              'Si vous prenez sans rendez-vous, dites à quoi ressemble un samedi après-midi. Une ligne sur l’attente épargne un appel et prépare la personne avant qu’elle pousse la porte.',
            ],
          },
          {
            id: 'map',
            heading: 'Une carte, le stationnement et le métro',
            body: [
              'Quand quelqu’un regarde la carte, il a déjà décidé. Facilitez le dernier pas\u00a0: l’adresse complète, une carte, la station de métro la plus proche et où stationner.',
              '« Stationnement gratuit derrière le salon » vaut plus qu’un paragraphe sur le quartier. Si la porte est difficile à trouver, dites sur quel coin elle donne.',
            ],
          },
          {
            id: 'call',
            heading: 'Un seul geste pour appeler',
            body: [
              'Mettez le numéro en haut, écrit en texte, pas seulement dans une image. Sur un téléphone, le numéro est un lien\u00a0: un seul geste lance l’appel. Un lecteur d’écran peut lire un vrai numéro. Il ne peut pas lire la photo d’un numéro.',
              'Ne cachez pas le numéro derrière un formulaire. Une personne qui veut demander s’il reste une chaise à quatre heures ne remplira pas un formulaire pour attendre un courriel.',
              'Le même numéro doit être dans votre fiche Google, mot pour mot. Deux numéros différents donnent l’air de deux commerces différents.',
            ],
          },
        ],
        links: [
          { label: 'Sites pour barbiers', href: '/fr/barbiers' },
          { label: 'Les trois prix', href: '/fr/tarifs' },
          { label: 'Comment se déroule un contrat', href: '/fr/processus' },
          { label: 'Réservez un appel', href: '/fr/contact' },
        ],
        endTitle: 'Quinze minutes suffisent',
        endBody: 'Parlez-moi de votre salon et je vous dis ce que le site doit faire, et ce que ça coûte.',
      },
      {
        id: 'calls',
        href: '/fr/guides/plus-d-appels',
        title: 'Pourquoi un commerce d’ici ne reçoit pas d’appels de son site',
        line: 'Six raisons pour lesquelles le téléphone reste tranquille, et quoi corriger en premier.',
        description:
          'Six raisons pour lesquelles le site d’un commerce ne reçoit pas d’appels\u00a0: le numéro est caché, le formulaire ouvre le courriel, pas de prix, une page lente, rien qui prouve le commerce, une seule langue.',
        lede: 'Le site est en ligne, le commerce est plein, et le téléphone reste tranquille. Voici les six raisons que je vois le plus souvent, et quoi faire pour chacune.',
        sections: [
          {
            id: 'number',
            heading: 'Le numéro n’est pas en haut',
            body: [
              'Une personne qui veut appeler regarde en haut de la page, puis en bas, puis s’en va. Si le numéro est dans le pied de page, en petit gris, bien des gens ne le trouveront pas.',
              'Mettez le numéro sur le premier écran, en texte foncé sur fond clair, assez gros pour se lire sans zoomer. Sur un téléphone, faites-en un lien. Un seul geste lance l’appel.',
              'Si le site n’a qu’une page contact avec un formulaire, l’appelant n’a aucune porte. Le numéro est le chemin le plus court jusqu’à vous, et il ne devrait pas être caché.',
            ],
          },
          {
            id: 'form',
            heading: 'Le formulaire ouvre le courriel, et c’est la seule porte',
            body: [
              'Bien des petits sites utilisent un formulaire qui ouvre l’application de courriel du visiteur. Si la personne lit le site sur un téléphone de travail, ou dans un navigateur sans application de courriel, le bouton ne fait rien. Le visiteur voit un écran vide et ferme l’onglet.',
              'Gardez le formulaire s’il vous convient. Ajoutez à côté le numéro et une adresse courriel écrite en texte. Un formulaire est une façon lente de poser une question, et certaines personnes ne l’utiliseront pas.',
              'Dites ce qui arrive après l’envoi, et quand. « Je réponds dans un jour ouvrable » est une promesse avec laquelle on peut planifier.',
            ],
          },
          {
            id: 'prices',
            heading: 'Il n’y a pas de prix',
            body: [
              'Une page sans prix dit une chose à un inconnu\u00a0: ça va coûter cher, et je vais devoir demander. Certains propriétaires cachent les prix parce qu’ils changent, ou parce qu’ils pensent que la concurrence lit la page.',
              'Un prix de départ répond à la question et garde l’appel. Vous n’êtes pas obligé d’afficher la liste complète. Écrivez le prix de départ d’un travail, et ce que ce prix comprend.',
              'Un visiteur qui voit un prix avant d’appeler arrive avec un budget, pas avec un espoir. L’appel devient plus court et plus utile pour les deux.',
            ],
          },
          {
            id: 'speed',
            heading: 'La page est lente sur un téléphone',
            body: [
              'Un téléphone dans l’autobus n’a pas une connexion rapide. Une page avec cinq grosses photos et une vidéo en haut peut prendre dix secondes avant d’afficher quoi que ce soit. Les gens n’attendent pas. Ils reviennent en arrière et ouvrent le commerce suivant.',
              'Compressez les photos, enlevez la vidéo et essayez la page sur un téléphone dans la rue, avec le réseau que vous avez vraiment. Une page qui s’affiche en deux secondes garde son lecteur.',
            ],
          },
          {
            id: 'proof',
            heading: 'Rien ne prouve que le commerce existe',
            body: [
              'Un inconnu cherche un signe que le commerce existe\u00a0: une adresse complète, une photo de la devanture, le nom des personnes qui y travaillent et l’année d’ouverture. Les prix et le numéro font le même travail.',
              'Un site sans adresse et sans photo donne l’air d’un modèle vide. C’est la page qui ne reçoit pas d’appels, même quand le commerce est bon et que les coupes sont les meilleures de la rue.',
            ],
          },
          {
            id: 'language',
            heading: 'Le site ne parle qu’une langue',
            body: [
              'Montréal parle deux langues. Un visiteur qui lit en français et tombe sur une page anglaise essaie souvent le résultat suivant. C’est vrai aussi dans l’autre sens, dans certains quartiers plus que dans d’autres.',
              'Une version française n’a pas à être mot pour mot. Elle doit avoir l’air écrite par une personne, avec les mots de vos clients\u00a0: « rendez-vous », « soumission », « sans rendez-vous ».',
              'Le changement de langue se met là où le visiteur le voit, en haut, avec le nom de l’autre langue. Pas un petit drapeau au bas de la page.',
            ],
          },
        ],
        links: [
          { label: 'Sites pour plombiers', href: '/fr/plombiers' },
          { label: 'Les trois prix', href: '/fr/tarifs' },
          { label: 'Comment se déroule un contrat', href: '/fr/processus' },
          { label: 'Réservez un appel', href: '/fr/contact' },
        ],
        endTitle: 'Quinze minutes suffisent',
        endBody: 'Montrez-moi la page et je nomme les deux ou trois corrections qui comptent le plus, en mots simples.',
      },
      {
        id: 'cost',
        href: '/fr/guides/prix-site-web-montreal',
        title: 'Combien coûte un site web pour un petit commerce à Montréal',
        line: 'Ce qui fait bouger le prix, et ce que comprennent les trois prix d’ici.',
        description:
          'Ce qui fait changer le prix d’un site pour un petit commerce à Montréal\u00a0: les pages, les photos, les textes, les deux langues, les rendez-vous et le domaine. Les trois prix Utiligo et ce que chacun comprend.',
        lede: 'Un site n’a pas un seul prix. C’est un ensemble de choix. Voici ce qui fait bouger le chiffre, ce que comprennent les trois prix d’ici, et comment lire une soumission d’un autre studio.',
        sections: [
          {
            id: 'changes',
            heading: 'Ce qui fait bouger le prix',
            body: [
              'Six choses décident de la plus grande partie du coût\u00a0: le nombre de pages, les photos, qui écrit les textes, la présence de deux langues, la prise de rendez-vous, et le déménagement d’une ancienne adresse.',
              'Un site d’une page avec vos photos, c’est un petit travail. Un site de sept pages en deux langues, avec un lien de réservation et un déménagement depuis un vieil hébergeur, c’est une semaine de travail ou plus. Les deux sont des contrats normaux. Ils ne devraient pas coûter la même chose.',
              'Les photos et les textes sont ce qui fait grossir une soumission. Si vous avez déjà les deux, dites-le au premier appel. Si vous n’avez ni l’un ni l’autre, ce travail fait partie du contrat et doit être nommé dans la soumission, pas découvert après.',
              'Deux langues, c’est deux jeux de textes et deux versions de chaque page. La prise de rendez-vous, c’est un lien qui fonctionne sur un téléphone. Le déménagement d’une adresse, ce sont les anciens liens à rediriger vers les nouvelles pages, pour que Google garde ce qu’il connaît. Chacun ajoute du travail, et ça se voit dans la soumission.',
            ],
          },
          {
            id: 'pricing',
            heading: 'Les trois prix d’ici',
            body: [
              'Une page unique, c’est 650\u00a0$. Une page pour une offre, avec les textes retouchés pour vous, faite pour un téléphone, et un bouton d’appel ou un formulaire. Elle part en ligne en une semaine environ.',
              'Un nouveau site commence à 1\u00a0900\u00a0$. C’est cinq à sept pages, avec la structure et les textes bâtis avec vous, des conseils pour les photos, et le domaine, l’hébergement et le SSL installés. Il part en ligne en deux ou trois semaines.',
              'Une refonte commence à 1\u00a0200\u00a0$. Elle garde les pages que Google connaît, redirige les anciens liens vers les nouvelles pages et met la vitesse et la version téléphone en premier. Le contenu est vérifié, pas réécrit.',
              'Ce sont des prix de départ. La soumission que vous recevez est fixe pour le travail convenu, et elle couvre la construction, la version téléphone, le domaine et la mise en ligne.',
            ],
          },
          {
            id: 'care',
            heading: 'Le forfait entretien',
            body: [
              'Le forfait entretien, c’est 70\u00a0$ par mois. Il couvre les petits changements dont un commerce a besoin pendant l’année\u00a0: un nouveau prix, de nouvelles heures, une photo remplacée, une semaine fermée en juillet. Vous envoyez un mot et je fais le changement.',
              'Vous n’en avez pas besoin. Une correction unique, c’est un court courriel et un prix avant de commencer. Rien ici n’est facturé à l’heure.',
            ],
          },
          {
            id: 'fixed',
            heading: 'Pourquoi un prix fixe, pas un tarif horaire',
            body: [
              'Un tarif horaire récompense le travail lent. Un prix fixe non, alors je donne un montant après le premier appel et il ne bouge plus. La moitié au départ, la moitié quand le site part en ligne.',
              'Si le contrat change en cours de route, on convient d’un nouveau prix avant que je fasse le travail. C’est le seul moment où le chiffre bouge.',
            ],
          },
          {
            id: 'compare',
            heading: 'Comment lire une soumission d’un autre studio',
            body: [
              'Demandez ce que le montant comprend\u00a0: le domaine, l’hébergement, les textes, la version téléphone, les fichiers à la fin. Une soumission basse sans textes et sans hébergement, ce n’est pas le même travail qu’une plus haute qui a les deux.',
              'Demandez quand ça part en ligne, et ce qui arrive après. Un site que personne ne peut mettre à jour dans deux ans coûte plus cher que le premier prix le laisse croire.',
              'Je ne sais pas ce que les autres studios chargent aujourd’hui, alors je ne le devine pas. Comparez la liste du travail, pas le total.',
            ],
          },
        ],
        links: [
          { label: 'Sites pour cliniques', href: '/fr/cliniques' },
          { label: 'Les trois prix', href: '/fr/tarifs' },
          { label: 'Comment se déroule un contrat', href: '/fr/processus' },
          { label: 'Réservez un appel', href: '/fr/contact' },
        ],
        endTitle: 'Quinze minutes suffisent',
        endBody: 'Dites-moi le nombre de pages et ce que vous avez comme photos, et vous aurez un prix par écrit.',
      },
      {
        id: 'maps',
        href: '/fr/guides/google-maps',
        title: 'Comment un commerce de Montréal se fait trouver sur Google Maps',
        line: 'La fiche gratuite, la bonne catégorie, vingt photos et des avis honnêtes.',
        description:
          'Revendiquez votre fiche d’établissement Google, choisissez la bonne catégorie, ajoutez vingt vraies photos, gardez vos heures exactes et demandez des avis de la bonne façon. Un court guide pour les commerces de Montréal.',
        lede: 'À Montréal, la plupart des gens trouvent un commerce sur la carte, pas sur le web. La carte est gratuite à utiliser, et gratuite pour y apparaître. Voici ce qui décide si votre commerce s’affiche, et dans quel ordre.',
        sections: [
          {
            id: 'profile',
            heading: 'Commencez par la fiche gratuite',
            body: [
              'Google affiche une fiche d’établissement sur la carte, au-dessus des résultats. C’est gratuit. Vous la revendiquez une fois, Google envoie une carte ou un appel avec un code, et la fiche est à vous à modifier.',
              'Remplissez chaque champ\u00a0: le nom exactement comme sur votre enseigne, l’adresse avec le numéro de local, le téléphone, le site web, les heures et une courte ligne sur ce que vous faites. Une fiche à moitié remplie perd contre une fiche remplie dans la même rue.',
              'Si vous travaillez chez le client, indiquez la zone desservie\u00a0: un plombier couvre une partie de l’île, pas une vitrine. Mettez un rayon ou la liste des quartiers. Une fiche sans zone, c’est une fiche qu’on saute.',
            ],
          },
          {
            id: 'category',
            heading: 'Choisissez la bonne catégorie',
            body: [
              'La catégorie principale décide des recherches que vous pouvez gagner. « Barbier » et « Salon de coiffure » sont deux listes différentes. Une personne qui tape « barbier près de moi » à quatre heures voit les barbiers en premier.',
              'Choisissez une catégorie principale et jusqu’à neuf catégories secondaires. Un salon qui coupe les cheveux des hommes peut ajouter « Barbier » en secondaire, mais la principale doit être le travail que vous voulez le plus.',
              'Regardez les commerces de votre rue. Ouvrez trois fiches et lisez leurs catégories. Celui qui s’affiche en premier est souvent celui qui a le plus d’avis et le plus de photos, pas la meilleure coupe.',
            ],
          },
          {
            id: 'photos',
            heading: 'Vingt vraies photos, puis une par semaine',
            body: [
              'Sur la carte, les photos font plus de travail que les mots. Une personne ouvre la fiche, fait glisser trois images et décide. Vingt photos, c’est le nombre où une fiche commence à ressembler à un vrai commerce.',
              'Prenez la devanture depuis la rue, pour qu’on reconnaisse la porte. Ensuite l’intérieur, les chaises ou le comptoir, le travail lui-même, l’équipe et le stationnement. À la lumière du jour, sans filtre.',
              'Ajoutez une nouvelle photo par semaine. Une fiche avec des photos de ce mois a l’air vivante. Une fiche avec quarante photos d’il y a deux ans a l’air fermée, et les gens passent tout droit.',
              'N’utilisez pas de photos de banque d’images. La carte montre votre commerce à côté de la photo, et une coupe générique dans une rue de Montréal, ça se voit comme une erreur.',
            ],
          },
          {
            id: 'hours',
            heading: 'Des heures qui restent exactes',
            body: [
              'La carte répond à « est-ce ouvert maintenant » plus souvent qu’à toute autre question. Des heures fausses coûtent une visite et un appel, et la personne ne vous le dit pas\u00a0; elle s’en va.',
              'Mettez vos vraies heures, avec la fermeture du midi et la journée de congé. Puis changez la fiche le jour même où un congé bouge quelque chose, et changez votre site en même temps. Deux endroits, une seule réponse.',
              'Si vous fermez une semaine en juillet, changez les heures avant de partir, pas après. Un commerce qui affiche « ouvert » avec les lumières éteintes reçoit un avis là-dessus.',
            ],
          },
          {
            id: 'reviews',
            heading: 'Les avis, demandés de la bonne façon',
            body: [
              'Les avis sont le signal le plus fort sur la carte. Un commerce avec 60 avis honnêtes bat un commerce avec 6, même avec un meilleur site. Le nombre compte, et la façon de demander compte aussi.',
              'Demandez à un client à la fois, à la fin du travail, quand il est content. Un court texto avec un lien, envoyé le jour même, fonctionne mieux qu’une affiche près de la porte.',
              'Ne payez jamais un avis, n’offrez jamais un rabais pour un avis, et ne demandez jamais seulement aux clients qui vont donner cinq étoiles. Google retire les avis qui brisent ces règles, et une fiche qui perd des avis descend.',
              'Répondez à tous les avis, les bons comme les mauvais. Deux lignes, signées d’un nom, suffisent. Un commerce qui répond a l’air d’un commerce qui répond au téléphone.',
            ],
          },
          {
            id: 'site',
            heading: 'Envoyez la fiche vers votre site',
            body: [
              'Le champ du site web est une des premières choses qu’on touche. Envoyez-le vers la page du travail qu’on a cherché, pas vers une page sociale ni une liste de liens. Une personne qui touche « site web » et tombe sur un menu de liens s’en va.',
              'Gardez le même nom, la même adresse et le même téléphone sur la carte, sur votre site et dans le pied de page. Google les compare, et un numéro différent à deux endroits sépare votre commerce en deux.',
              'Un site avec les prix, les heures et un seul geste pour appeler transforme une visite de carte en appel. C’est le travail de la fiche\u00a0: obtenir le geste. Le site doit le terminer.',
            ],
          },
        ],
        links: [
          { label: 'Sites pour restaurants', href: '/fr/restaurants' },
          { label: 'Sites pour salons', href: '/fr/salons' },
          { label: 'Les trois prix', href: '/fr/tarifs' },
          { label: 'Réservez un appel', href: '/fr/contact' },
        ],
        endTitle: 'Quinze minutes suffisent',
        endBody: 'Envoyez-moi votre fiche et je nomme les trois choses à corriger en premier, en mots simples.',
      },
      {
        id: 'instagram',
        href: '/fr/guides/instagram-ou-site-web',
        title: 'Avez-vous besoin d’un site si vous avez Instagram\u00a0?',
        line: 'Ce qu’Instagram fait bien, ce qu’il ne peut pas faire, et ce qu’un petit site ajoute.',
        description:
          'Une réponse honnête\u00a0: Instagram est bon pour les photos et les messages, mais il ne se trouve pas sur Google, ne garde pas une liste de prix qui dure et n’affiche pas vos heures. Ce qu’un petit site ajoute à un commerce qui publie déjà.',
        lede: 'La question est juste, et la réponse n’est pas toujours oui. Instagram fait certaines choses mieux qu’un site. Il ne peut pas faire quatre choses dont un client a besoin. Voici le partage honnête.',
        sections: [
          {
            id: 'good',
            heading: 'Ce qu’Instagram fait bien',
            body: [
              'Instagram montre votre travail aux personnes qui vous suivent déjà, gratuitement, là où elles regardent tous les jours. Une photo d’une coupe fraîche est vue en dix minutes. Une nouvelle page de site, personne ne la voit avant de la chercher.',
              'Les messages sont rapides. Un client envoie une photo, demande un prix et prend rendez-vous en trois lignes. Pour un commerce plein qui vit de ses habitués, c’est un système qui marche.',
              'C’est aussi facile à commencer. Pas de domaine, pas d’hébergement, pas de facture. Vous publiez, et c’est en ligne.',
            ],
          },
          {
            id: 'owned',
            heading: 'La page appartient à quelqu’un d’autre',
            body: [
              'Votre compte n’est pas à vous comme votre commerce est à vous. Instagram peut le limiter, le geler ou le fermer, sans avoir à s’expliquer. Un compte fermé emporte les abonnés, les messages et les photos.',
              'Les règles changent sans préavis. Une publication qui a rejoint 2\u00a0000 personnes l’an dernier en rejoint 200 cette année, parce que l’application a changé ce qu’elle montre. Vous ne pouvez pas déménager dans une autre application en gardant votre public.',
              'Le nom d’utilisateur peut être pris par quelqu’un d’autre si vous fermez le compte un jour, et le seul lien dans la bio est loué d’une application qui ne vous doit aucun avertissement.',
            ],
          },
          {
            id: 'cannot',
            heading: 'Ce qu’il ne peut pas faire',
            body: [
              'Il ne se trouve pas sur Google. Une personne qui tape « barbier Rosemont » ou « plombier urgence Verdun » arrive sur une carte, pas sur Instagram. Si vous n’êtes pas sur la carte, vous n’êtes pas dans cette recherche.',
              'Il ne garde pas une liste de prix qui dure. La bio tient un seul lien, et une publication avec les prix descend et disparaît. Un client qui veut savoir le prix d’une coupe doit demander, et certains ne demanderont pas.',
              'Il n’affiche pas vos heures. Instagram n’a pas d’heures d’ouverture, pas de « ouvert maintenant », pas de congé fermé. Un client à dix heures du soir n’a aucun moyen de savoir que vous ouvrez à neuf.',
              'Il ne parle pas deux langues. Une bio, une légende, une langue. À Montréal, des commerces perdent des clients là-dessus chaque jour.',
              'Il ne peut pas être l’adresse qu’on imprime sur une carte, ni celle qu’un client tape de mémoire après une recommandation.',
            ],
          },
          {
            id: 'adds',
            heading: 'Ce qu’un petit site ajoute',
            body: [
              'Trois pages font presque tout le travail\u00a0: ce que vous faites et où, les prix, et comment vous joindre. Ajoutez les heures et une photo de la porte, et le client peut décider sans vous poser de question.',
              'Le site se trouve dans la recherche que le client tape\u00a0: votre métier, votre quartier, le problème. C’est aussi l’adresse que vous pouvez imprimer, texter et dire à voix haute\u00a0: votrenom.ca.',
              'Les deux travaillent ensemble. Mettez l’adresse du site dans la bio. Publiez le travail sur Instagram et faites le lien vers la page des prix. Le client qui vous trouve sur la carte lit le site, et celui qui vous suit reçoit la nouvelle photo.',
            ],
          },
          {
            id: 'answer',
            heading: 'La réponse honnête',
            body: [
              'Si tous vos clients viennent par les messages Instagram, que votre commerce est plein et que vous ne voulez pas être trouvé dans une recherche, vous pouvez attendre. Instagram suffit à ce commerce.',
              'Si vous voulez le client qui vous cherche en ce moment, sur la carte, à neuf heures du soir, dans un quartier où personne ne connaît votre nom, il vous faut une page qu’on peut trouver. Cette page, c’est un petit site.',
              'Un site d’une page, c’est 650\u00a0$ et il part en ligne en une semaine environ. Un site de cinq à sept pages commence à 1\u00a0900\u00a0$ et prend deux à trois semaines. Les deux laissent votre Instagram exactement où il est.',
            ],
          },
        ],
        links: [
          { label: 'Sites pour barbiers', href: '/fr/barbiers' },
          { label: 'Les trois prix', href: '/fr/tarifs' },
          { label: 'Réservez un appel', href: '/fr/contact' },
        ],
        endTitle: 'Quinze minutes suffisent',
        endBody: 'Dites-moi où vos clients vous trouvent aujourd’hui, et je vous dis si un site ajoute quelque chose cette année.',
      },
      {
        id: 'reviews',
        href: '/fr/guides/comment-demander-un-avis',
        title: 'Comment demander un avis, sans briser les règles',
        line: 'À qui demander, quand, les mots exacts, et quoi faire avec un mauvais avis.',
        description:
          'Une façon simple pour un propriétaire de demander des avis Google\u00a0: à qui demander, le bon moment, le texte exact à envoyer, quoi faire avec un mauvais avis, et ce qu’il ne faut jamais faire.',
        lede: 'Un bon avis prend deux minutes à obtenir et deux ans à mériter. Voici une méthode simple, avec les mots à envoyer, que vous pouvez utiliser cette semaine.',
        sections: [
          {
            id: 'who',
            heading: 'Demandez au client qui vient de dire merci',
            body: [
              'La meilleure personne à qui demander, c’est celle qui est devant vous, à la fin du travail, qui vient de dire « parfait » ou « c’est exactement ça ». Elle est contente maintenant, et elle ne s’en souviendra pas le mois prochain.',
              'Demandez aussi aux habitués, mais pas à chaque visite\u00a0; une fois par année suffit. Demandez au nouveau client après la première visite, quand la surprise est encore fraîche.',
              'Ne demandez pas à la personne qui s’est plainte, ni à celle qui a attendu. Un client calme écrit un avis calme. Un client fâché écrit l’avis auquel vous répondrez pendant un an.',
            ],
          },
          {
            id: 'when',
            heading: 'Le jour même, au comptoir',
            body: [
              'Demandez le jour même, et envoyez le lien avant que la personne quitte le commerce. Un texto envoyé à quatre heures reçoit un avis à quatre heures dix. Le même texto deux jours plus tard reçoit un « plus tard » qui n’arrive jamais.',
              'Une petite carte au comptoir avec un code QR fait aussi le travail, quand le téléphone est déjà dans la main du client. Dites les mots à voix haute\u00a0: « Si vous avez une minute, un avis nous aide beaucoup. »',
              'Ne demandez jamais à un client d’écrire l’avis devant vous, dans votre chaise. Ça transforme un service en test, et l’avis se lit comme un test.',
            ],
          },
          {
            id: 'words',
            heading: 'Les mots exacts à envoyer',
            body: [
              'Deux lignes, le nom du commerce, et le lien sur sa propre ligne\u00a0: « Merci encore d’être passé aujourd’hui, [prénom]. Si vous avez une minute, un court avis Google nous aide beaucoup\u00a0: [lien] ».',
              'Par courriel, une phrase de plus\u00a0: « Merci d’avoir choisi [commerce] aujourd’hui. Si vous avez une minute, un court avis sur Google aide les gens du quartier à nous trouver\u00a0: [lien]. Aucune obligation. »',
              'Utilisez le prénom du client, et jamais un modèle où le mauvais prénom est resté. Envoyez le lien du formulaire d’avis, pas de la fiche\u00a0: un geste, puis la personne écrit.',
            ],
          },
          {
            id: 'rules',
            heading: 'Ce que Google n’accepte pas',
            body: [
              'Pas de paiement, pas de rabais, pas de café gratuit, pas de participation à un tirage. Les règles de Google interdisent les avantages en échange d’un avis, et Google retire les avis quand il les trouve. Une fiche qui perd vingt avis du jour au lendemain descend sur la carte.',
              'Pas de filtre\u00a0: ne demandez pas « avez-vous été content ? » pour envoyer seulement les clients contents chez Google. Ça brise les règles et ça se voit, parce que les avis arrivent tous le même jour avec cinq étoiles.',
              'N’écrivez pas d’avis pour votre propre commerce, et ne demandez pas aux employés, à la famille ni aux amis. Google les retire et peut suspendre la fiche. Le commerce se retrouve alors sans aucun avis, et sans fiche sur la carte.',
            ],
          },
          {
            id: 'bad',
            heading: 'Quoi faire avec un mauvais avis',
            body: [
              'Répondez dans la journée, en deux ou trois lignes, dans la langue de l’avis. Remerciez, dites ce que vous allez faire, et donnez un moyen de vous joindre\u00a0: « Désolé pour l’attente samedi. Nous ajoutons une deuxième chaise l’après-midi. Appelez le salon et je vais arranger ça. »',
              'Ne discutez pas, n’expliquez pas toute la journée, et ne nommez pas l’employé. Une réponse calme est lue par tous les futurs clients, et elle fait plus pour vous que le mauvais avis ne fait contre vous.',
              'Si l’avis est faux ou brise les règles, signalez-le et attendez. Ne demandez pas à dix amis de le signaler\u00a0; ça paraît pire. La plupart des vraies plaintes se règlent avec un appel et une visite gratuite.',
              'Ne fermez jamais la fiche et n’en ouvrez pas une nouvelle pour perdre un mauvais avis. Les anciens avis et l’ancienne adresse vous suivent, et Google traite la nouvelle fiche comme un nouveau commerce sans histoire.',
            ],
          },
          {
            id: 'never',
            heading: 'Ce qu’il ne faut jamais faire',
            body: [
              'N’achetez jamais d’avis, n’en échangez pas avec un autre commerce, et n’offrez pas de carte-cadeau pour un avis. Le compte monte, la confiance baisse, et Google est bon pour trouver les motifs.',
              'Ne demandez jamais seulement aux clients qui vont donner cinq étoiles. Un commerce avec 80 avis à 4,8 a l’air vrai. Un commerce avec 12 avis à 5,0 a l’air neuf, ou acheté.',
              'Ne répondez jamais à un mauvais avis avec les affaires privées du client. Deux lignes en public, et le reste au téléphone.',
            ],
          },
        ],
        links: [
          { label: 'Sites pour barbiers', href: '/fr/barbiers' },
          { label: 'Les trois prix', href: '/fr/tarifs' },
          { label: 'Réservez un appel', href: '/fr/contact' },
        ],
        endTitle: 'Quinze minutes suffisent',
        endBody: 'Dites-moi combien d’avis vous avez et je vous dis quoi demander ensuite, en mots simples.',
      },
    ],
  },

  footer: {
    blurb: 'Des sites web pour les commerces d’ici, à Montréal. Un prix convenu avant le début du travail.',
    ctaNote: 'Du lundi au vendredi. Montréal et les environs.',
    columns: [
      {
        title: 'Site',
        links: [
          { label: 'Exemples', href: '/fr/exemples' },
          { label: 'Démarche', href: '/fr/processus' },
          { label: 'Tarifs', href: '/fr/tarifs' },
          { label: 'Guides', href: '/fr/guides' },
        ],
      },
      {
        title: 'Par métier',
        links: [
          { label: 'Barbiers', href: '/fr/barbiers' },
          { label: 'Électriciens', href: '/fr/electriciens' },
          { label: 'Salons', href: '/fr/salons' },
          { label: 'Restaurants', href: '/fr/restaurants' },
          { label: 'Dépanneurs', href: '/fr/depanneurs' },
          { label: 'Plombiers', href: '/fr/plombiers' },
          { label: 'Cliniques', href: '/fr/cliniques' },
          { label: 'Dépanneurs', href: '/fr/depanneurs' },
        ],
      },
      {
        title: 'Plus',
        links: [
          { label: 'Questions', href: '/fr/faq' },
          { label: 'Vérification gratuite', href: '/fr/verification' },
          { label: 'Réservez un appel', href: '/fr/contact' },
          { label: 'Courriel', href: 'mailto:hello@utiligo.ca' },
        ],
      },
      {
        title: 'Tarifs',
        links: [
          { label: 'Nouveau site 1 900 $', href: '/fr/tarifs' },
          { label: 'Refonte 1 200 $', href: '/fr/tarifs' },
          { label: 'Page unique 650 $', href: '/fr/tarifs' },
        ],
      },
    ],
    legal: '© 2026 Utiligo, Montréal, Québec.',
  },

  /*
    La feuille à imprimer, à /fr/feuillet. Phrases courtes seulement : elle se
    remet à la main, alors chaque ligne doit mériter sa place.
  */
  onePager: {
    href: '/fr/feuillet',
    print: 'Imprimer cette feuille',
    printHint: 'Format A4, une feuille. Le menu et les boutons ne s’impriment pas.',
    factsTitle: 'Ce que je fais',
    pricesTitle: 'Les quatre prix',
    examplesTitle: 'Trois des six exemples',
    examplesMore: 'Six autres à utiligo.ca/exemples',
    startTitle: 'Comment commencer',
    phoneLabel: 'Téléphone',
    phoneNote: 'Laissé vide exprès. Écrivez votre numéro à la main avant de remettre la feuille.',
    qrLabel: 'Code QR qui ouvre le site',
    qrCaption: 'Scannez pour ouvrir le site sur un téléphone.',
    url: 'https://utiligo.ca',
    contactLink: 'Envoyez cette feuille à un ami, ou imprimez-la',
    faqLink: 'Une feuille à imprimer',
  },

  compare: {
    eyebrow: 'Avant et après',
    title: 'Même commerce. Mêmes mots. Un autre site.',
    lede: 'Un exemple, bâti deux fois. Le commerce, les heures et le prix n’ont pas bougé. Seul le site a changé.',
    before: 'Avant',
    after: 'Après',
    note: 'Un exemple, pas un vrai client. Même commerce, mêmes mots, deux constructions.',
    slider: 'Glissez pour comparer l’ancien site et le nouveau',
    beforeAlt: 'L’ancien site de Plomberie Drolet : petits textes gris, aucun bouton clair, photo effacée.',
    afterAlt: 'Le nouveau site de Plomberie Drolet : couleurs chaudes, un bouton d’appel clair, grande photo.',
  },

  wizard: {
    eyebrow: 'Trouver mon forfait',
    title: 'Trois questions, puis un prix',
    lede: 'Pas de courriel, pas de pistage. Vos réponses restent sur cette page.',
    progress: 'Question',
    of: 'sur',
    back: 'Retour',
    next: 'Suivant',
    restart: 'Recommencer',
    resultTitle: 'C’est ça qu’il vous faut',
    start: 'Commencer avec ça',
    startCall: 'Réservez l’appel gratuit',
    questions: [
      {
        key: 'site',
        q: 'Avez-vous un site web en ce moment ?',
        options: [
          { value: 'none', label: 'Non, rien du tout' },
          { value: 'old', label: 'Oui, mais il est vieux' },
          { value: 'redesign', label: 'Oui, et je veux une refonte' },
        ],
      },
      {
        key: 'job',
        q: 'Qu’est-ce qu’il doit faire ?',
        options: [
          { value: 'info', label: 'Montrer mes heures et mon adresse' },
          { value: 'book', label: 'Prendre des rendez-vous ou des appels' },
          { value: 'menu', label: 'Montrer mon menu ou ce que je vends' },
          { value: 'all', label: 'Tout ça' },
        ],
      },
      {
        key: 'when',
        q: 'Pour quand ?',
        options: [
          { value: 'month', label: 'Ce mois-ci' },
          { value: 'quarter', label: 'Dans deux ou trois mois' },
          { value: 'looking', label: 'Je regarde seulement' },
        ],
      },
    ],
    results: {
      landing: {
        name: 'Page unique',
        price: '650 $',
        why: ['Une page suffit pour les heures, l’adresse et un bouton pour appeler.', 'En ligne en une semaine environ.'],
        msg: 'J’ai répondu aux trois questions de la page des tarifs. Mon choix : la page unique à 650 $.',
        need: 'landing',
      },
      redesign: {
        name: 'Refonte',
        price: 'à partir de 1 200 $',
        why: ['Vous gardez les pages que Google connaît déjà.', 'La vitesse et la version téléphone passent en premier.'],
        msg: 'J’ai répondu aux trois questions de la page des tarifs. Mon choix : une refonte, à partir de 1 200 $.',
        need: 'redesign',
      },
      new: {
        name: 'Nouveau site',
        price: 'à partir de 1 900 $',
        why: ['Les rendez-vous, le menu et les heures demandent plus d’une page.', 'Cinq à sept pages, bâties avec vous.'],
        msg: 'J’ai répondu aux trois questions de la page des tarifs. Mon choix : un nouveau site, à partir de 1 900 $.',
        need: 'new',
      },
      care: {
        name: 'Forfait entretien',
        price: '70 $ par mois',
        why: ['Gardez le site que vous avez pendant que vous décidez.', 'Annulez quand vous voulez.'],
        msg: 'J’ai répondu aux trois questions de la page des tarifs. Mon choix : le forfait entretien à 70 $ par mois.',
        need: 'care',
      },
      call: {
        name: 'Appel gratuit de 15 minutes',
        price: 'Gratuit',
        why: ['Pas encore de site, et pas de presse.', 'Quinze minutes au téléphone suffisent pour le savoir.'],
        msg: 'J’ai répondu aux trois questions de la page des tarifs. Je ne sais pas encore, alors je voudrais l’appel gratuit de 15 minutes.',
        need: 'unsure',
      },
    },
  },

  ui: {
    skip: 'Aller au contenu',
    openMenu: 'Ouvrir le menu',
    menu: 'Menu',
    closeMenu: 'Fermer le menu',
    mainNav: 'Principal',
    mobileNav: 'Mobile',
    clientsNav: 'Commerces pour lesquels je construis des sites',
    home: 'Accueil Utiligo',
    before: 'Avant',
    now: 'Après',
    openDemo: 'Ouvrir la démo',
    seeCosts: 'Voir le prix',
    everySiteIncludes: 'Chaque site comprend',
    faqEyebrow: 'FAQ',
    faqTitle: 'Six questions que les propriétaires posent',
    faqLede: 'Autre chose en tête ?',
    faqLedeLink: 'Réservez un appel',
    pricingFaqTitle: 'Questions sur les tarifs',
    compareLink: 'Comparer toutes les options',
    freeNote: 'Gratuit. Quinze minutes. Du lundi au vendredi.',
    onePayment: 'Un seul paiement, sauf si c’est indiqué par mois.',
    halfToStart: 'La moitié au départ. La moitié quand le site part en ligne.',
    whichFits: 'Lequel vous convient ?',
    whichFitsBody: 'Une page unique, c’est une offre. Un nouveau site couvre tout. Une refonte garde les pages que Google connaît.',
    compareTitle: 'Comparez le travail',
    compareLede: 'Chaque projet a une version téléphone, un formulaire de contact et les fichiers à la fin. Le reste dépend de vos besoins.',
    compareTableLabel: 'Tableau de comparaison des projets',
    caption: 'Ce qui est inclus dans chaque projet',
    includedCol: 'Inclus',
    included: 'Inclus',
    notIncluded: 'Non inclus',
    notSure: 'Vous ne savez pas ce qu’il vous faut ? Quinze minutes au téléphone suffisent.',
    notice:
      'Ce formulaire ouvre votre application de courriel avec les détails déjà remplis. Rien n’est envoyé depuis la page. Si l’application ne s’ouvre pas, écrivez à',
    doneTitle: 'Votre application de courriel devrait être ouverte.',
    doneBody:
      'Le message est prêt. Appuyez sur envoyer dans votre application et je réponds dans un jour ouvrable. Si l’application ne s’est pas ouverte, écrivez directement à',
    writeTo: 'Écrire à',
    backToForm: 'Retour au formulaire',
    name: 'Votre nom',
    email: 'Courriel',
    business: 'Nom du commerce',
    need: 'De quoi avez-vous besoin ?',
    when: 'Quand voulez-vous commencer ?',
    message: 'Message',
    messageHint: 'Ce que fait votre commerce, où vous travaillez et ce que le site devrait vous apporter.',
    submit: 'Ouvrir l’application de courriel',
    privacy: 'Je ne partage jamais vos renseignements.',
    packageLabel: 'Forfait',
    installTitle: 'Ajoutez Utiligo à l’écran d’accueil',
    installHint: 'Un seul geste. Ensuite, il s’ouvre comme une application, même sans réseau.',
    installButton: 'Installer',
    installClose: 'Fermer',
    expectTitle: 'À quoi vous attendre',
    emailLabel: 'Courriel',
    copyEmail: 'Copier l’adresse',
    copied: 'Copié',
    fallback: 'Si rien ne s’ouvre, écrivez à',
    weekdays: 'En semaine. Montréal et les environs.',
    errName: 'Ajoutez votre nom.',
    errEmail: 'Ajoutez un courriel où je peux répondre.',
    errMessage: 'Une phrase ou deux suffisent.',
    optional: 'Facultatif',
    showPassword: 'Afficher le mot de passe',
    hidePassword: 'Masquer le mot de passe',
    errForm: 'Vérifiez les champs en surbrillance.',
    nfEyebrow: 'Erreur 404',
    nfTitle: 'Cette page s’est égarée',
    nfBody: 'Rien ne vit à',
    nfBody2: 'Elle a peut-être déménagé, ou le lien a une faute de frappe.',
    backHome: 'Retour à l’accueil',
    nfPrices: 'Voir les tarifs',
    emailUs: 'Écrivez-nous',
    send: 'Envoyer',
    useAnother: 'Utiliser un autre courriel',
    emailPlaceholder: 'vous@entreprise.com',
    mailSubject: 'Une note au sujet de mon site web',
    enquirySubject: 'Demande de site web',
    savedPrefix: 'Votre application de courriel devrait s’ouvrir pour',
    savedSuffix: 'Sinon, écrivez à',
    from: 'à partir de',
    altHero: 'Une prairie peinte avec la camionnette d’un plombier, une maison et des collines vertes.',
    altMeadow: 'Un chemin peint dans une prairie verte.',
    altStreet: 'Une rue peinte avec de petits commerces, des auvents et des vélos.',
    altTree: 'Un arbre seul peint dans un grand champ.',
    altPhoneSite: 'Site exemple avec une photo peinte en haut.',
    altWork: 'Site exemple pour un plombier, avec un bouton d’appel et une maison peinte.',
    mockUrl: 'plomberie.exemple',
    mockBrand: 'Plomberie',
    mockNav: ['Services', 'À propos', 'Heures'],
    mockSection: {
      title: 'Services',
      hint: 'Choisissez-en un pour voir le prix.',
      items: [
        { name: 'Coupe', price: 'À partir de 35 $' },
        { name: 'Coupe et barbe', price: 'À partir de 50 $' },
        { name: 'Taille de barbe', price: 'À partir de 22 $' },
      ],
    },
    mockCall: 'Appelez-nous',
    mockBadge: 'Dépannage le jour même',
    mockTitle: 'Un drain bouché ? On répond au téléphone.',
    mockPrimary: 'Appeler',
    mockSecondary: 'Demander un prix',
    mockMeta: 'Montréal · Ouvert 7 jours',
    langLabel: 'Langue',
    langSwitch: 'Passer à l’anglais',
    processLink: 'Voir comment se déroule un contrat',
    langOther: 'EN',
    barLabel: 'Actions de la page',
    barPrices: 'Voir les prix',
    barStart: 'Partir un projet',
    callShort: 'Réservez un appel',
    callLabel: 'Réservez un appel gratuit de 15 minutes',
    contactHref: '/fr/contact',
    pricingHref: '/fr/tarifs',
    fitLink: 'Vous ne savez pas lequel choisir ? Répondez à trois questions.',
    locale: 'fr-CA',
    pricePrefix: '',
    priceSuffix: ' $',
  },
}
