/*
  Builds the seven demo sites in web/public/demos/<slug>/index.html.
  One shared stylesheet (demo.css) and one shared script (demo.js), so each
  demo is a single small HTML file plus its own hero image.

  Run: node scripts/build-demos.mjs
*/
import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const out = join(here, '..', 'public', 'demos')

const t = (en, fr) => ({ en, fr })
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

/* Text that swaps with the FR/EN button. English is in the HTML. */
const bi = (v) => `<span data-en="${esc(v.en)}" data-fr="${esc(v.fr)}">${esc(v.en)}</span>`

/* A second picture for each demo, shown beside the hours: a close detail of
   the trade, drawn in the same palette as the hero. */
const detail = {
  plumber: {
    src: '/demos/plumber/detail.webp',
    alt: t('An open toolbox on a basement floor: a pipe wrench, a coil of white tape and a brass fitting.', 'Coffre à outils ouvert sur un plancher de sous-sol : clé à tuyau, rouleau de ruban blanc et raccord en laiton.'),
    cap: t('The kit in the van: a pipe wrench, tape and a brass fitting.', 'La trousse dans la camionnette : clé à tuyau, ruban et raccord en laiton.'),
  },
  barber: {
    src: '/demos/barber/detail.webp',
    alt: t('Barber tools on a cream towel: scissors, a straight razor, a comb and a small bottle of oil.', 'Outils de barbier sur une serviette crème : ciseaux, rasoir droit, peigne et petit flacon d’huile.'),
    cap: t('The tools, cleaned between chairs.', 'Les outils, nettoyés entre deux chaises.'),
  },
  dental: {
    src: '/demos/dental/detail.webp',
    alt: t('A dental chair armrest with a tray of clean instruments and a folded pale towel.', 'Accoudoir de fauteuil dentaire avec plateau d’instruments propres et serviette pâle pliée.'),
    cap: t('Instruments come out of the sterilizer for every patient.', 'Les instruments sortent du stérilisateur pour chaque patient.'),
  },
  shop: {
    src: '/demos/shop/detail.webp',
    alt: t('A wooden crate of apples and green grapes beside a paper bag and a glass bottle on a shop counter.', 'Caisse de bois de pommes et de raisins verts à côté d’un sac de papier et d’une bouteille de verre sur un comptoir.'),
    cap: t('Fruit comes in twice a week, from a farm in Lanaudière.', 'Les fruits arrivent deux fois par semaine, d’une ferme de Lanaudière.'),
  },
  contractor: {
    src: '/demos/contractor/detail.webp',
    alt: t('An open electrical panel with neat rows of breakers, a coil of cable and a yellow voltage tester.', 'Panneau électrique ouvert avec rangées de disjoncteurs, rouleau de câble et testeur de tension jaune.'),
    cap: t('The cable goes through the wall, not around it.', 'Le câble passe dans le mur, pas autour.'),
  },
  salon: {
    src: '/demos/salon/detail.webp',
    alt: t('A salon shelf with three glass bottles, a folded towel and a small vase with one stem.', 'Tablette de salon avec trois flacons de verre, serviette pliée et petit vase avec une tige.'),
    cap: t('The products on the shelf are the ones we use in the chair.', 'Les produits de la tablette sont ceux qu’on utilise au fauteuil.'),
  },
  resto: {
    src: '/demos/resto/detail.webp',
    alt: t('A small table set for two: two plates, folded napkins, a candle and a glass of water.', 'Petite table dressée pour deux : deux assiettes, serviettes pliées, chandelle et verre d’eau.'),
    cap: t('Table four, set for the first sitting.', 'La table quatre, dressée pour le premier service.'),
  },
}

const demos = [
  {
    slug: 'plumber',
    theme: '#f4f6f7',
    layout: 'list',
    mark: 'PB',
    name: 'Plomberie Bélanger',
    trade: t('Plumber · Villeray', 'Plombier · Villeray'),
    phone: '514-555-0117',
    tel: '+15145550117',
    addr: ['6812 Rue Drolet', 'Montréal, QC H2S 2R9'],
    area: t('Villeray, Rosemont, La Petite-Patrie and Le Plateau.', 'Villeray, Rosemont, La Petite-Patrie et Le Plateau.'),
    metro: t('Metro Jean-Talon, then a four-minute walk.', 'Métro Jean-Talon, puis quatre minutes à pied.'),
    kicker: t('Emergency calls, seven days', 'Dépannage, sept jours'),
    h1: t('Water where it should not be? We are there within the hour.', 'De l’eau où il ne devrait pas y en avoir? On arrive dans l’heure.'),
    lede: t('Two plumbers, one van, and a price on the phone before we drive. Most jobs are done the same day.', 'Deux plombiers, une camionnette, et un prix au téléphone avant de partir. La plupart des travaux se font le jour même.'),
    cta: t('Call 514-555-0117', 'Appeler le 514-555-0117'),
    trust: [t('Same-day visits', 'Visite le jour même'), t('Price before we start', 'Prix avant de commencer'), t('Licensed and insured', 'Licencié et assuré')],
    alt: t('A plumber’s hands on a pipe wrench under a kitchen sink, the cabinet open and tools on the floor.', 'Les mains d’un plombier sur une clé à tuyau sous un évier de cuisine, armoire ouverte et outils au sol.'),
    caption: t('A sink on Rue Drolet, photographed for this demo.', 'Un évier de la rue Drolet, photographié pour cette démo.'),
    servicesTitle: t('What we fix', 'Ce qu’on répare'),
    servicesSub: t('Prices are for a standard job in a house or a triplex. We confirm the price on the phone.', 'Les prix visent un travail standard dans une maison ou un triplex. On confirme le prix au téléphone.'),
    services: [
      { name: t('Blocked drain', 'Débouchage d’évier'), note: t('Sink, bath or floor drain, cleared with a snake.', 'Évier, bain ou drain de sol, débouché au furet.'), price: '145 $' },
      { name: t('Burst pipe', 'Tuyau éclaté'), note: t('Shut-off, repair, and a check of the rest of the line.', 'Fermeture, réparation et vérification du reste de la ligne.'), price: '190 $' },
      { name: t('Water heater', 'Chauffe-eau'), note: t('40 or 60 gallons, old tank taken away.', '40 ou 60 gallons, vieux réservoir emporté.'), price: '1 150 $' },
      { name: t('Faucet', 'Robinet'), note: t('Kitchen or bathroom, cartridge or whole tap.', 'Cuisine ou salle de bain, cartouche ou robinet complet.'), price: '95 $' },
      { name: t('Toilet', 'Toilette'), note: t('Reset, seal, or a new bowl installed.', 'Remise en place, joint ou nouvelle cuvette.'), price: '120 $' },
      { name: t('Night call', 'Appel de nuit'), note: t('Between 22:00 and 6:00, seven days.', 'Entre 22 h et 6 h, sept jours.'), price: '260 $' },
    ],
    hoursTitle: t('When we answer', 'Quand on répond'),
    hours: [
      [t('Monday to Friday', 'Du lundi au vendredi'), '7:00 – 17:00'],
      [t('Saturday', 'Samedi'), '8:00 – 12:00'],
      [t('Sunday', 'Dimanche'), t('Closed', 'Fermé')],
      [t('Emergency line', 'Ligne d’urgence'), t('Seven days', 'Sept jours')],
    ],
    hoursNote: t('The phone is answered by a plumber, not a call centre.', 'C’est un plombier qui répond, pas un centre d’appels.'),
    short: t('Mon–Fri 7–17 · Sat 8–12 · emergency line seven days', 'Lun–ven 7–17 · sam 8–12 · urgence sept jours'),
    placeTitle: t('Where we work', 'Où on travaille'),
    quote: t('They came at eleven on a Sunday, found the leak behind the wall, and gave me the price before cutting.', 'Ils sont venus un dimanche à onze heures, ont trouvé la fuite derrière le mur et m’ont donné le prix avant de couper.'),
    quoteBy: t('Marie-Claude, Villeray', 'Marie-Claude, Villeray'),
    callTitle: t('Call a plumber now', 'Appelez un plombier'),
    callBody: t('Say what is leaking and where. If it is an emergency, we leave right away.', 'Dites ce qui coule et où. Si c’est une urgence, on part tout de suite.'),
    callFine: t('Example number for this demo. It does not reach a real plumber.', 'Numéro d’exemple pour cette démo. Il ne joint pas un vrai plombier.'),
    desc: t('Demo site: a plumber in Villeray, Montreal. Prices, hours and how to call. Made by Utiligo.', 'Site démo : un plombier à Villeray, Montréal. Prix, heures et comment appeler. Fait par Utiligo.'),
  },
  {
    slug: 'barber',
    theme: '#f6efe3',
    layout: 'list',
    mark: 'RW',
    name: 'Rue Wellington Barbers',
    trade: t('Barbershop · Verdun', 'Barbier · Verdun'),
    phone: '514-555-0142',
    tel: '+15145550142',
    addr: ['4460 Rue Wellington', 'Verdun, Montréal, QC H4G 1W5'],
    area: t('Verdun, Pointe-Saint-Charles and LaSalle.', 'Verdun, Pointe-Saint-Charles et LaSalle.'),
    metro: t('Metro De l’Église, then a five-minute walk.', 'Métro De l’Église, puis cinq minutes à pied.'),
    kicker: t('Walk-ins welcome', 'Sans rendez-vous'),
    h1: t('Two chairs, sharp cuts, no appointment needed.', 'Deux chaises, des coupes nettes, sans rendez-vous.'),
    lede: t('A neighbourhood barbershop on Rue Wellington. Open six days, coffee while you wait, and the same barber every time you come back.', 'Un barbier de quartier sur la rue Wellington. Ouvert six jours, café pendant l’attente, et le même barbier chaque fois.'),
    cta: t('Call the shop', 'Appeler le salon'),
    trust: [t('Walk in, sit down', 'Entrez, asseyez-vous'), t('Cash or card', 'Comptant ou carte'), t('Kids welcome', 'Enfants bienvenus')],
    alt: t('A black leather barber chair in front of a mirror, with clippers and bottles on the shelf behind.', 'Fauteuil de barbier en cuir noir devant un miroir, tondeuses et flacons sur la tablette derrière.'),
    caption: t('The chair on Wellington, photographed for this demo.', 'Le fauteuil sur Wellington, photographié pour cette démo.'),
    servicesTitle: t('Prices', 'Prix'),
    servicesSub: t('Prices include tax. A cut takes twenty-five to forty minutes.', 'Les prix incluent les taxes. Une coupe prend de vingt-cinq à quarante minutes.'),
    services: [
      { name: t('Cut', 'Coupe'), note: t('Scissor or clipper, washed and styled.', 'Ciseaux ou tondeuse, lavée et coiffée.'), price: '35 $' },
      { name: t('Cut and beard', 'Coupe et barbe'), note: t('The full chair, about fifty minutes.', 'La chaise au complet, environ cinquante minutes.'), price: '50 $' },
      { name: t('Beard trim', 'Taille de barbe'), note: t('Line, shape and oil.', 'Ligne, forme et huile.'), price: '20 $' },
      { name: t('Cut for a child', 'Coupe enfant'), note: t('Twelve and under.', 'Douze ans et moins.'), price: '25 $' },
      { name: t('Hot towel shave', 'Rasage serviette chaude'), note: t('Straight razor, hot towel, balm.', 'Rasoir droit, serviette chaude, baume.'), price: '40 $' },
      { name: t('Grey blend', 'Camouflage des gris'), note: t('Colour that fades out, not in.', 'Une couleur qui s’estompe, sans repousse marquée.'), price: '30 $' },
    ],
    hoursTitle: t('Opening hours', 'Heures d’ouverture'),
    hours: [
      [t('Monday', 'Lundi'), t('Closed', 'Fermé')],
      [t('Tuesday to Thursday', 'Du mardi au jeudi'), '9:00 – 18:00'],
      [t('Friday', 'Vendredi'), '9:00 – 20:00'],
      [t('Saturday', 'Samedi'), '8:30 – 17:00'],
      [t('Sunday', 'Dimanche'), '10:00 – 15:00'],
    ],
    hoursNote: t('Last cut thirty minutes before closing.', 'Dernière coupe trente minutes avant la fermeture.'),
    short: t('Tue–Thu 9–18 · Fri 9–20 · Sat 8:30–17 · Sun 10–15', 'Mar–jeu 9–18 · ven 9–20 · sam 8 h 30–17 · dim 10–15'),
    placeTitle: t('Where to find us', 'Où nous trouver'),
    quote: t('Walked in on a Thursday, waited eight minutes, and got the best fade I have had in Verdun.', 'Entré un jeudi, huit minutes d’attente, et la meilleure coupe que j’ai eue à Verdun.'),
    quoteBy: t('Marc-André, Verdun', 'Marc-André, Verdun'),
    callTitle: t('Book a chair', 'Réservez une chaise'),
    callBody: t('Call and we give you a time, or walk in and take the next chair.', 'Appelez et on vous donne une heure, ou entrez et prenez la prochaine chaise.'),
    callFine: t('Example number for this demo. It does not reach a real shop.', 'Numéro d’exemple pour cette démo. Il ne joint pas un vrai salon.'),
    desc: t('Demo site: a barbershop on Rue Wellington in Verdun, Montreal. Prices, hours and how to book. Made by Utiligo.', 'Site démo : un barbier de la rue Wellington à Verdun, Montréal. Prix, heures et réservation. Fait par Utiligo.'),
  },
  {
    slug: 'dental',
    theme: '#f5faf8',
    layout: 'cards',
    mark: 'DV',
    name: 'Clinique Dentaire Villeray',
    trade: t('Dentistry · Villeray', 'Dentisterie · Villeray'),
    phone: '514-555-0188',
    tel: '+15145550188',
    addr: ['6720 Rue Jean-Talon Est', 'Montréal, QC H1S 1N2'],
    area: t('Villeray, Saint-Michel and Rosemont.', 'Villeray, Saint-Michel et Rosemont.'),
    metro: t('Bus 141 stops at the door. Parking on Rue de Châteaubriand.', 'L’autobus 141 arrête devant la porte. Stationnement sur la rue de Châteaubriand.'),
    kicker: t('New patients welcome', 'Nouveaux patients bienvenus'),
    h1: t('Dental care that fits around your work day.', 'Des soins dentaires qui s’adaptent à votre journée.'),
    lede: t('Two dentists, one quiet office, and appointments that start on time. Most insurance plans accepted, and the cost is explained before the work starts.', 'Deux dentistes, un cabinet calme, et des rendez-vous qui commencent à l’heure. La plupart des assurances sont acceptées, et le coût est expliqué avant les soins.'),
    cta: t('Call the clinic', 'Appeler la clinique'),
    trust: [t('Evening hours on Wednesday', 'Heures du soir le mercredi'), t('Claims sent for you', 'Réclamations envoyées pour vous'), t('Emergency slots each morning', 'Plages d’urgence chaque matin')],
    alt: t('A pale dental chair under an overhead lamp, with a clean instrument tray beside it.', 'Fauteuil dentaire pâle sous une lampe suspendue, plateau d’instruments propres à côté.'),
    caption: t('A room on Jean-Talon Est, photographed for this demo.', 'Une salle sur Jean-Talon Est, photographiée pour cette démo.'),
    servicesTitle: t('Services and prices', 'Services et prix'),
    servicesSub: t('Prices are for patients without insurance. We tell you what your plan covers before we begin.', 'Prix pour les patients sans assurance. On vous dit ce que votre régime couvre avant de commencer.'),
    services: [
      { name: t('Check-up and cleaning', 'Examen et nettoyage'), note: t('Full look at teeth and gums, then a gentle clean.', 'Examen complet des dents et des gencives, puis un nettoyage doux.'), price: '120 $' },
      { name: t('Filling', 'Plombage'), note: t('One tooth, one visit.', 'Une dent, une visite.'), price: t('from 180 $', 'à partir de 180 $') },
      { name: t('Whitening', 'Blanchiment'), note: t('Take-home kit with a custom tray.', 'Trousse à domicile avec gouttière sur mesure.'), price: '320 $' },
      { name: t('Emergency visit', 'Visite d’urgence'), note: t('Pain, a broken tooth or a lost filling.', 'Douleur, dent cassée ou plombage perdu.'), price: '95 $' },
      { name: t('Crown', 'Couronne'), note: t('Ceramic, made in a Montreal lab.', 'Céramique, fabriquée dans un laboratoire de Montréal.'), price: t('from 900 $', 'à partir de 900 $') },
      { name: t('Night guard', 'Gouttière'), note: t('For grinding, fitted in one visit.', 'Contre le grincement, ajustée en une visite.'), price: '280 $' },
    ],
    hoursTitle: t('Opening hours', 'Heures d’ouverture'),
    hours: [
      [t('Monday and Tuesday', 'Lundi et mardi'), '8:00 – 17:00'],
      [t('Wednesday', 'Mercredi'), '8:00 – 20:00'],
      [t('Thursday and Friday', 'Jeudi et vendredi'), '8:00 – 16:00'],
      [t('Saturday', 'Samedi'), '9:00 – 13:00'],
      [t('Sunday', 'Dimanche'), t('Closed', 'Fermé')],
    ],
    hoursNote: t('We answer the phone during opening hours.', 'On répond au téléphone pendant les heures d’ouverture.'),
    short: t('Mon–Tue 8–17 · Wed 8–20 · Thu–Fri 8–16 · Sat 9–13', 'Lun–mar 8–17 · mer 8–20 · jeu–ven 8–16 · sam 9–13'),
    placeTitle: t('Find the clinic', 'Trouver la clinique'),
    quote: t('The first dentist who told me the bill before the drill came out.', 'Le premier dentiste qui m’a donné la facture avant de sortir la fraise.'),
    quoteBy: t('Simon, Villeray', 'Simon, Villeray'),
    callTitle: t('Request an appointment', 'Demander un rendez-vous'),
    callBody: t('Call the clinic. A person answers during opening hours, and calls you back if the line is busy.', 'Appelez la clinique. Une personne répond pendant les heures d’ouverture et vous rappelle si la ligne est occupée.'),
    callFine: t('Example number for this demo. It does not reach a real clinic.', 'Numéro d’exemple pour cette démo. Il ne joint pas une vraie clinique.'),
    desc: t('Demo site: a dental clinic in Villeray, Montreal. Services, prices, hours and how to book. Made by Utiligo.', 'Site démo : une clinique dentaire à Villeray, Montréal. Services, prix, heures et rendez-vous. Fait par Utiligo.'),
  },
  {
    slug: 'shop',
    theme: '#fbf3e6',
    layout: 'shelf',
    mark: 'SZ',
    name: 'Marché Saint-Zotique',
    trade: t('Corner grocery · La Petite-Patrie', 'Épicerie de quartier · La Petite-Patrie'),
    phone: '514-555-0163',
    tel: '+15145550163',
    addr: ['1234 Rue Saint-Zotique Est', 'Montréal, QC H2S 1K8'],
    area: t('La Petite-Patrie, Rosemont and Mile End.', 'La Petite-Patrie, Rosemont et Mile End.'),
    metro: t('Two minutes from Rue Saint-Denis. Bike rack at the door.', 'À deux minutes de la rue Saint-Denis. Support à vélo devant la porte.'),
    kicker: t('Open seven days', 'Ouvert sept jours'),
    h1: t('Open at seven, bread on the shelf by eight.', 'Ouvert à sept heures, le pain en tablette à huit.'),
    lede: t('A small shop on Rue Saint-Zotique. Fresh bread in the morning, cold beer until close, and a phone number for when you are two minutes away.', 'Une petite épicerie sur la rue Saint-Zotique. Pain frais le matin, bière froide jusqu’à la fermeture, et un numéro pour quand vous êtes à deux minutes.'),
    cta: t('Call ahead: 514-555-0163', 'Appeler d’avance : 514-555-0163'),
    trust: [t('Bread baked in the neighbourhood', 'Pain cuit dans le quartier'), t('Local produce', 'Produits locaux'), t('Open until 22:00', 'Ouvert jusqu’à 22 h')],
    alt: t('Glass jars of grains, dried fruit and preserves on wooden shelves, with paper bags below.', 'Bocaux de verre de grains, fruits séchés et conserves sur des tablettes de bois, sacs de papier en dessous.'),
    caption: t('The shelves on Saint-Zotique, photographed for this demo.', 'Les tablettes sur Saint-Zotique, photographiées pour cette démo.'),
    servicesTitle: t('What is on the shelf', 'Ce qu’on a en tablette'),
    servicesSub: t('A short list of what people ask for most. Call and we will say what is in today.', 'Une courte liste de ce qu’on demande le plus. Appelez et on vous dit ce qui est arrivé aujourd’hui.'),
    services: [
      { name: t('Bread', 'Pain'), note: t('Baked on Rue Saint-Denis, delivered at eight.', 'Cuit sur la rue Saint-Denis, livré à huit heures.'), price: '4,50 $' },
      { name: t('Eggs, dozen', 'Œufs, douzaine'), note: t('From a farm in Lanaudière.', 'D’une ferme de Lanaudière.'), price: '5,25 $' },
      { name: t('Coffee beans', 'Café en grains'), note: t('Roasted in Rosemont, 340 g.', 'Torréfié à Rosemont, 340 g.'), price: '16 $' },
      { name: t('Six-pack', 'Six pack'), note: t('Quebec microbreweries, cold.', 'Microbrasseries du Québec, froid.'), price: '14 $' },
      { name: t('Local cheese', 'Fromage local'), note: t('Cheddar or a soft cheese, cut to order.', 'Cheddar ou fromage à pâte molle, coupé à la demande.'), price: '9 $' },
      { name: t('Produce basket', 'Panier de légumes'), note: t('Whatever is best that week, about 4 kg.', 'Ce qui est meilleur cette semaine, environ 4 kg.'), price: '22 $' },
    ],
    hoursTitle: t('Opening hours', 'Heures d’ouverture'),
    hours: [
      [t('Monday to Wednesday', 'Du lundi au mercredi'), '7:00 – 21:00'],
      [t('Thursday and Friday', 'Jeudi et vendredi'), '7:00 – 22:00'],
      [t('Saturday', 'Samedi'), '8:00 – 22:00'],
      [t('Sunday', 'Dimanche'), '8:00 – 20:00'],
    ],
    hoursNote: t('Bread arrives at eight. The last delivery of the day is at six.', 'Le pain arrive à huit heures. La dernière livraison de la journée est à dix-huit heures.'),
    short: t('Mon–Wed 7–21 · Thu–Fri 7–22 · Sat 8–22 · Sun 8–20', 'Lun–mer 7–21 · jeu–ven 7–22 · sam 8–22 · dim 8–20'),
    placeTitle: t('Find the shop', 'Trouver le magasin'),
    quote: t('I call from the corner, and by the time I get there the bread is bagged and the coffee is ground.', 'J’appelle du coin de la rue, et le temps d’arriver le pain est dans le sac et le café est moulu.'),
    quoteBy: t('Julie, La Petite-Patrie', 'Julie, La Petite-Patrie'),
    callTitle: t('Call before you walk over', 'Appelez avant de venir'),
    callBody: t('Ask what is in stock, and we put it aside behind the counter.', 'Demandez ce qui est en stock, on le met de côté derrière le comptoir.'),
    callFine: t('Example number for this demo. It does not reach a real shop.', 'Numéro d’exemple pour cette démo. Il ne joint pas un vrai magasin.'),
    desc: t('Demo site: a corner grocery on Rue Saint-Zotique in Montreal. Hours, stock and how to call ahead. Made by Utiligo.', 'Site démo : une épicerie de quartier sur la rue Saint-Zotique à Montréal. Heures, stock et comment appeler. Fait par Utiligo.'),
  },
  {
    slug: 'contractor',
    theme: '#f2f1ec',
    layout: 'list',
    mark: 'RE',
    name: 'Rivet Électrique',
    trade: t('Electricians · Villeray', 'Électriciens · Villeray'),
    /* Its own number: the plumber already uses 0117. */
    phone: '514-555-0129',
    tel: '+15145550129',
    addr: ['7420 Rue Saint-Denis', 'Montréal, QC H2R 2E6'],
    area: t('Villeray, Parc-Extension, Rosemont, Ahuntsic, Le Plateau and Mile End.', 'Villeray, Parc-Extension, Rosemont, Ahuntsic, Le Plateau et Mile End.'),
    metro: t('Metro Jean-Talon. We park on the street and carry the tools in.', 'Métro Jean-Talon. On se stationne dans la rue et on entre les outils.'),
    kicker: t('Licensed and insured', 'Licencié et assuré'),
    h1: t('Your panel is old. We change it in a day.', 'Votre panneau est vieux. On le change en une journée.'),
    lede: t('Two licensed electricians and a small crew. We pull the permit, do the Hydro-Québec paperwork, and leave the site clean.', 'Deux électriciens licenciés et une petite équipe. On sort le permis, on fait les papiers d’Hydro-Québec et on laisse le chantier propre.'),
    cta: t('Call for a quote', 'Appeler pour une soumission'),
    trust: [t('Written price the same day', 'Prix écrit le jour même'), t('Permit and inspection included', 'Permis et inspection inclus'), t('Evening work available', 'Travail de soir disponible')],
    alt: t('An open electrical panel with rows of breakers, a yellow voltage tester on the edge and a coil of copper cable below.', 'Panneau électrique ouvert avec rangées de disjoncteurs, testeur de tension jaune sur le rebord et rouleau de câble de cuivre en dessous.'),
    caption: t('A panel on Rue Saint-Denis, photographed for this demo.', 'Un panneau de la rue Saint-Denis, photographié pour cette démo.'),
    servicesTitle: t('What we do', 'Ce qu’on fait'),
    servicesSub: t('Prices are starting points for a house or a triplex. A written quote follows the visit, and the visit is free on the island.', 'Les prix sont des points de départ pour une maison ou un triplex. Une soumission écrite suit la visite, et la visite est gratuite sur l’île.'),
    services: [
      { name: t('Panel upgrade', 'Changement de panneau'), note: t('60 to 200 amps, new breakers, Hydro forms.', '60 à 200 ampères, nouveaux disjoncteurs, formulaires Hydro.'), price: t('from 1 450 $', 'à partir de 1 450 $') },
      { name: t('Outlets and circuits', 'Prises et circuits'), note: t('Kitchen, garage, basement, wall fishing.', 'Cuisine, garage, sous-sol, passage dans les murs.'), price: t('from 185 $', 'à partir de 185 $') },
      { name: t('EV charger', 'Borne de recharge'), note: t('Level 2, 40 or 48 amps, permit and inspection.', 'Niveau 2, 40 ou 48 ampères, permis et inspection.'), price: t('from 1 150 $', 'à partir de 1 150 $') },
      { name: t('Kitchen rewire', 'Recâblage de cuisine'), note: t('Knob-and-tube out, GFCI in, walls closed.', 'Vieux filage retiré, GFCI installé, murs refermés.'), price: t('from 2 600 $', 'à partir de 2 600 $') },
      { name: t('Small commercial', 'Petit commercial'), note: t('Café, shop or office, after hours.', 'Café, commerce ou bureau, après les heures.'), price: t('Quoted per job', 'Soumission par projet') },
      { name: t('Emergency call', 'Appel d’urgence'), note: t('No power, burning smell, a tripping main.', 'Pas de courant, odeur de brûlé, disjoncteur principal qui saute.'), price: t('from 220 $', 'à partir de 220 $') },
    ],
    hoursTitle: t('When we work', 'Quand on travaille'),
    hours: [
      [t('Monday to Friday', 'Du lundi au vendredi'), '7:00 – 17:00'],
      [t('Saturday', 'Samedi'), '8:00 – 14:00'],
      [t('Sunday', 'Dimanche'), t('Closed', 'Fermé')],
      [t('Emergency line', 'Ligne d’urgence'), t('Seven days', 'Sept jours')],
    ],
    hoursNote: t('The emergency line is the same number, seven days.', 'La ligne d’urgence est le même numéro, sept jours.'),
    short: t('Mon–Fri 7–17 · Sat 8–14 · emergency line seven days', 'Lun–ven 7–17 · sam 8–14 · urgence sept jours'),
    placeTitle: t('Where we work', 'Où on travaille'),
    quote: t('Panel change in one day, Hydro papers done, no surprise on the bill.', 'Changement de panneau en une journée, papiers d’Hydro faits, aucune surprise sur la facture.'),
    quoteBy: t('Karine, Villeray', 'Karine, Villeray'),
    callTitle: t('Call for a quote', 'Appelez pour une soumission'),
    callBody: t('Three lines: the job, the address, what you want it to do. A written price the same day.', 'Trois lignes : le travail, l’adresse, ce que vous voulez obtenir. Un prix écrit le jour même.'),
    callFine: t('Example number for this demo. It does not reach a real electrician.', 'Numéro d’exemple pour cette démo. Il ne joint pas un vrai électricien.'),
    desc: t('Demo site: licensed electricians in Villeray, Montreal. Panel upgrades, EV chargers, prices and hours. Made by Utiligo.', 'Site démo : électriciens licenciés à Villeray, Montréal. Panneaux, bornes de recharge, prix et heures. Fait par Utiligo.'),
  },
  {
    slug: 'salon',
    theme: '#faf5f1',
    layout: 'list',
    mark: 'SM',
    name: 'Studio Mèche',
    trade: t('Hair and nails · Mont-Royal', 'Coiffure et ongles · Mont-Royal'),
    phone: '514-555-0164',
    tel: '+15145550164',
    addr: ['1245 Avenue du Mont-Royal Est', 'Montréal, QC H2J 1Y4'],
    area: t('Le Plateau, Mile End and Rosemont.', 'Le Plateau, Mile End et Rosemont.'),
    metro: t('Metro Mont-Royal, then three minutes east on foot.', 'Métro Mont-Royal, puis trois minutes à pied vers l’est.'),
    kicker: t('Since 2019 · Mont-Royal', 'Depuis 2019 · Mont-Royal'),
    h1: t('A chair, an hour, and hair that holds its shape.', 'Une chaise, une heure, et des cheveux qui tiennent la forme.'),
    lede: t('Four chairs, two sinks and a small team that knows your hair. Colour, cuts and gel nails, by appointment.', 'Quatre chaises, deux lavabos et une petite équipe qui connaît vos cheveux. Couleur, coupes et ongles en gel, sur rendez-vous.'),
    cta: t('Book a chair', 'Réserver une chaise'),
    trust: [t('Colour specialists', 'Spécialistes de la couleur'), t('Gel nails on site', 'Ongles en gel sur place'), t('Open Thursday and Friday nights', 'Ouvert jeudi et vendredi soir')],
    alt: t('A round brass mirror over a stone counter with brushes and amber bottles, a pale chair in front.', 'Miroir rond en laiton au-dessus d’un comptoir de pierre avec brosses et flacons ambrés, chaise pâle devant.'),
    caption: t('The station on Mont-Royal, photographed for this demo.', 'Le poste sur Mont-Royal, photographié pour cette démo.'),
    servicesTitle: t('Prices', 'Prix'),
    servicesSub: t('Prices depend on hair length and how much colour you need. We confirm before we start.', 'Les prix varient selon la longueur et la quantité de couleur. On confirme avant de commencer.'),
    services: [
      { name: t('Cut and finish', 'Coupe et coiffage'), note: t('Wash, cut, blow-dry.', 'Lavage, coupe, brushing.'), price: '55 $' },
      { name: t('Colour', 'Coloration'), note: t('Root to end, one colour.', 'Racines à pointes, une couleur.'), price: '140 $' },
      { name: t('Balayage', 'Balayage'), note: t('Hand-painted, about three hours.', 'Peint à la main, environ trois heures.'), price: '210 $' },
      { name: t('Gel nails', 'Ongles en gel'), note: t('Shape, colour, cured under the lamp.', 'Forme, couleur, séchés sous la lampe.'), price: '65 $' },
      { name: t('Blow-dry', 'Brushing'), note: t('Wash and style, no cut.', 'Lavage et coiffage, sans coupe.'), price: '40 $' },
      { name: t('Bridal', 'Mariage'), note: t('Trial, then the day, at your place or ours.', 'Essai, puis le jour même, chez vous ou chez nous.'), price: '180 $' },
    ],
    hoursTitle: t('Opening hours', 'Heures d’ouverture'),
    hours: [
      [t('Monday', 'Lundi'), t('Closed', 'Fermé')],
      [t('Tuesday and Wednesday', 'Mardi et mercredi'), '10:00 – 18:00'],
      [t('Thursday and Friday', 'Jeudi et vendredi'), '10:00 – 20:00'],
      [t('Saturday', 'Samedi'), '9:00 – 17:00'],
      [t('Sunday', 'Dimanche'), t('Closed', 'Fermé')],
    ],
    hoursNote: t('Colour and balayage need a longer slot. Call two days ahead.', 'La couleur et le balayage demandent plus de temps. Appelez deux jours d’avance.'),
    short: t('Tue–Wed 10–18 · Thu–Fri 10–20 · Sat 9–17', 'Mar–mer 10–18 · jeu–ven 10–20 · sam 9–17'),
    placeTitle: t('Find the studio', 'Trouver le studio'),
    quote: t('I came in with a photo and left with hair that actually looked like the photo.', 'Je suis arrivée avec une photo et je suis repartie avec des cheveux qui ressemblaient vraiment à la photo.'),
    quoteBy: t('Élise, Le Plateau', 'Élise, Le Plateau'),
    callTitle: t('Book a chair', 'Réservez une chaise'),
    callBody: t('Tell us what you want and how much time you have. We find the slot.', 'Dites-nous ce que vous voulez et le temps dont vous disposez. On trouve la plage.'),
    callFine: t('Example number for this demo. It does not reach a real salon.', 'Numéro d’exemple pour cette démo. Il ne joint pas un vrai salon.'),
    desc: t('Demo site: a hair salon and nail bar on Avenue du Mont-Royal, Montreal. Prices, hours and booking. Made by Utiligo.', 'Site démo : un salon de coiffure et d’ongles sur l’avenue du Mont-Royal, Montréal. Prix, heures et réservation. Fait par Utiligo.'),
  },
  {
    slug: 'resto',
    theme: '#fbf4e8',
    layout: 'menu',
    mark: 'CB',
    name: 'Café Bécane',
    trade: t('Café-bistro · Rosemont', 'Café-bistro · Rosemont'),
    phone: '514-555-0182',
    tel: '+15145550182',
    addr: ['6123 Rue Beaubien Est', 'Montréal, QC H1K 3B8'],
    area: t('Rosemont, La Petite-Patrie and Saint-Michel.', 'Rosemont, La Petite-Patrie et Saint-Michel.'),
    metro: t('Metro Beaubien, then the 18 bus east. Bikes on the pole out front.', 'Métro Beaubien, puis l’autobus 18 vers l’est. Vélos sur le poteau devant.'),
    kicker: t('Breakfast, lunch, natural wine', 'Déjeuner, dîner, vin nature'),
    h1: t('A small room on Beaubien, warm from seven.', 'Une petite salle sur Beaubien, chaude dès sept heures.'),
    lede: t('Twelve tables, one kitchen, bread from the bakery across the street. Breakfast at seven, lunch until three, wine on Thursday, Friday and Saturday nights.', 'Douze tables, une cuisine, le pain de la boulangerie d’en face. Déjeuner à sept heures, dîner jusqu’à quinze heures, vin les jeudis, vendredis et samedis soirs.'),
    cta: t('Book a table', 'Réserver une table'),
    trust: [t('28 seats', '28 places'), t('Bread from across the street', 'Pain de la boulangerie d’en face'), t('Wine nights Thursday to Saturday', 'Soirées vin du jeudi au samedi')],
    alt: t('A steel espresso machine and a glass case of croissants on a wooden café counter.', 'Machine à espresso en acier et vitrine de croissants sur un comptoir de café en bois.'),
    caption: t('The counter, photographed for this demo.', 'Le comptoir, photographié pour cette démo.'),
    servicesTitle: t('The menu, this week', 'Le menu, cette semaine'),
    servicesSub: t('Served from seven. The kitchen closes at three. Prices in Canadian dollars, tax extra.', 'Servi dès sept heures. La cuisine ferme à quinze heures. Prix en dollars canadiens, taxes en sus.'),
    services: [
      { name: t('Two eggs, sourdough, brown butter', 'Deux œufs, pain au levain, beurre noisette'), note: t('The plate most tables order.', 'L’assiette que la plupart des tables commandent.'), price: '11 $' },
      { name: t('Soft eggs, chives, dark rye', 'Œufs mollets, ciboulette, seigle noir'), note: t('Two eggs, toasted rye, a little salt.', 'Deux œufs, seigle grillé, un peu de sel.'), price: '13 $' },
      { name: t('Croissant, cultured butter, plum jam', 'Croissant, beurre de culture, confiture de prunes'), note: t('Baked on Beaubien, warmed to order.', 'Cuit sur Beaubien, réchauffé à la commande.'), price: '5,50 $' },
      { name: t('Soup of the day', 'Soupe du jour'), note: t('With a thick slice of bread.', 'Avec une épaisse tranche de pain.'), price: '9 $' },
      { name: t('Chicken and leek pie', 'Tourte poulet et poireau'), note: t('Green salad on the side.', 'Salade verte en accompagnement.'), price: '18 $' },
      { name: t('Chocolate tart', 'Tarte au chocolat'), note: t('Crème fraîche, sea salt.', 'Crème fraîche, sel de mer.'), price: '7 $' },
    ],
    hoursTitle: t('Opening hours', 'Heures d’ouverture'),
    hours: [
      [t('Monday', 'Lundi'), t('Closed', 'Fermé')],
      [t('Tuesday and Wednesday', 'Mardi et mercredi'), '7:00 – 15:00'],
      [t('Thursday and Friday', 'Jeudi et vendredi'), '7:00 – 22:00'],
      [t('Saturday', 'Samedi'), '8:00 – 22:00'],
      [t('Sunday', 'Dimanche'), '8:00 – 15:00'],
    ],
    hoursNote: t('Wine and small plates from five on Thursday, Friday and Saturday. No reservations for breakfast.', 'Vin et petites assiettes dès dix-sept heures les jeudis, vendredis et samedis. Pas de réservation pour le déjeuner.'),
    short: t('Tue–Wed 7–15 · Thu–Fri 7–22 · Sat 8–22 · Sun 8–15', 'Mar–mer 7–15 · jeu–ven 7–22 · sam 8–22 · dim 8–15'),
    placeTitle: t('Find us', 'Nous trouver'),
    quote: t('The chicken and leek pie at noon is the best lunch in Rosemont.', 'La tourte poulet-poireau du midi est le meilleur dîner de Rosemont.'),
    quoteBy: t('Camille, Rosemont', 'Camille, Rosemont'),
    callTitle: t('Book a table', 'Réservez une table'),
    callBody: t('Call and we will tell you what is free tonight. For a party over eight, call two days ahead.', 'Appelez et on vous dit ce qui reste ce soir. Pour un groupe de plus de huit, appelez deux jours d’avance.'),
    callFine: t('Example number for this demo. It does not reach a real café.', 'Numéro d’exemple pour cette démo. Il ne joint pas un vrai café.'),
    desc: t('Demo site: a 28-seat café-bistro on Rue Beaubien in Rosemont, Montreal. Menu, hours and a table to book. Made by Utiligo.', 'Site démo : un café-bistro de 28 places sur la rue Beaubien à Rosemont, Montréal. Menu, heures et réservation. Fait par Utiligo.'),
  },
]

/* Street names near each business, for the small plan below the address. */
const place = {
  plumber: { cross: 'Rue Bélanger', hood: 'Villeray' },
  barber: { cross: 'Rue Gordon', hood: 'Verdun' },
  dental: { cross: 'Rue de Châteaubriand', hood: 'Villeray' },
  shop: { cross: 'Rue Saint-Denis', hood: 'La Petite-Patrie' },
  contractor: { cross: 'Rue Jean-Talon', hood: 'Villeray' },
  salon: { cross: 'Rue Papineau', hood: 'Le Plateau' },
  resto: { cross: 'Rue de Lorimier', hood: 'Rosemont' },
}

/* Contact page copy: a title, one line, and three things to say on the phone. */
const extra = {
  plumber: {
    contactTitle: t('Call, or come by the office', 'Appelez, ou passez au bureau'),
    contactSub: t('A plumber answers the phone. If water is running, call; do not write.', 'C’est un plombier qui répond. Si l’eau coule, appelez; n’écrivez pas.'),
    say: [t('What is leaking, and where.', 'Ce qui coule, et où.'), t('Your address and the floor.', 'Votre adresse et l’étage.'), t('Whether the water is shut off.', 'Si l’eau est fermée.')],
  },
  barber: {
    contactTitle: t('Find the shop, or call the chair', 'Trouvez le salon, ou appelez la chaise'),
    contactSub: t('Walk in and take the next chair, or call and we give you a time.', 'Entrez et prenez la prochaine chaise, ou appelez et on vous donne une heure.'),
    say: [t('The cut you want, in a few words.', 'La coupe que vous voulez, en quelques mots.'), t('When you can come.', 'Quand vous pouvez venir.'), t('Whether it is for a child.', 'Si c’est pour un enfant.')],
  },
  dental: {
    contactTitle: t('Book a visit, or ask a question', 'Prenez rendez-vous, ou posez une question'),
    contactSub: t('A person answers during opening hours. If the line is busy, we call you back the same day.', 'Une personne répond pendant les heures d’ouverture. Si la ligne est occupée, on vous rappelle le jour même.'),
    say: [t('Whether it is pain or a check-up.', 'Si c’est une douleur ou un examen.'), t('Your insurance plan, if you have one.', 'Votre régime d’assurance, si vous en avez un.'), t('The days that suit you.', 'Les jours qui vous conviennent.')],
  },
  shop: {
    contactTitle: t('Call before you walk over', 'Appelez avant de venir'),
    contactSub: t('Ask what is in stock and we put it aside behind the counter.', 'Demandez ce qui est en stock, on le met de côté derrière le comptoir.'),
    say: [t('What you want, and how much.', 'Ce que vous voulez, et en quelle quantité.'), t('When you will come by.', 'Quand vous passerez.'), t('Whether we can hold it until close.', 'Si on peut le garder jusqu’à la fermeture.')],
  },
  contractor: {
    contactTitle: t('Call for a quote', 'Appelez pour une soumission'),
    contactSub: t('Three lines on the phone are enough for a written price the same day.', 'Trois lignes au téléphone suffisent pour un prix écrit le jour même.'),
    say: [t('The job, in one line.', 'Le travail, en une ligne.'), t('The address and the age of the building.', 'L’adresse et l’âge du bâtiment.'), t('What you want it to do.', 'Ce que vous voulez obtenir.')],
  },
  salon: {
    contactTitle: t('Book a chair', 'Réservez une chaise'),
    contactSub: t('Tell us what you want and how much time you have. We find the slot.', 'Dites-nous ce que vous voulez et le temps dont vous disposez. On trouve la plage.'),
    say: [t('Cut, colour or nails.', 'Coupe, couleur ou ongles.'), t('Your hair length, if it is colour.', 'La longueur de vos cheveux, s’il s’agit de couleur.'), t('The day and the hour you want.', 'Le jour et l’heure que vous voulez.')],
  },
  resto: {
    contactTitle: t('Book a table, or ask what is on', 'Réservez une table, ou demandez le menu'),
    contactSub: t('We answer between services. For a party over eight, call two days ahead.', 'On répond entre les services. Pour un groupe de plus de huit, appelez deux jours d’avance.'),
    say: [t('How many people, and when.', 'Combien de personnes, et quand.'), t('Whether anyone eats no meat.', 'Si quelqu’un ne mange pas de viande.'), t('Whether you want the wine night.', 'Si vous voulez la soirée vin.')],
  },
}

/* One phone glyph, defined once per page and used three times. */
const phoneIcon = '<svg class="ico" aria-hidden="true"><use href="#ph" /></svg>'
const phoneSprite = '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><symbol id="ph" viewBox="0 0 24 24"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.2a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z"/></symbol></svg>'

/* The menu across a demo's own pages. The page you are on is marked. */
const navLabel = { home: t('Home', 'Accueil'), services: t('Services', 'Services'), contact: t('Contact', 'Contact') }

function nav(d, current) {
  const links = [
    ['home', `/demos/${d.slug}/`],
    ['services', `/demos/${d.slug}/services.html`],
    ['contact', `/demos/${d.slug}/contact.html`],
  ]
  return links
    .map(([k, href]) => `<a href="${href}"${k === current ? ' aria-current="page"' : ''}>${bi(navLabel[k])}</a>`)
    .join('\n      ')
}

function hoursTable(d) {
  return d.hours
    .map(([day, time]) => `            <tr><th scope="row">${bi(day)}</th><td>${typeof time === 'string' ? time : bi(time)}</td></tr>`)
    .join('\n')
}

/* A price list: name, price, one line under it. Right for a barber, a salon,
   a plumber and an electrician. */
function priceRows(d, list) {
  return list
    .map(
      (s) => `          <li>
            <span class="name">${bi(s.name)}</span>
            <span class="price">${typeof s.price === 'string' ? s.price : bi(s.price)}</span>
            <span class="note">${bi(s.note)}</span>
          </li>`,
    )
    .join('\n')
}

/* The same six prices, laid out the way that business would lay them out:
   a list, treatment cards, a shelf, or a menu with dotted leaders. */
function servicesList(d) {
  if (d.layout === 'cards') {
    return `<ul class="svc-cards">
${d.services
  .map(
    (s) => `          <li>
            <h3>${bi(s.name)}</h3>
            <p>${bi(s.note)}</p>
            <span class="price">${typeof s.price === 'string' ? s.price : bi(s.price)}</span>
          </li>`,
  )
  .join('\n')}
        </ul>`
  }
  if (d.layout === 'shelf') {
    return `<ul class="svc-shelf">
${d.services
  .map(
    (s) => `          <li>
            <span class="name">${bi(s.name)}</span>
            <span class="price">${typeof s.price === 'string' ? s.price : bi(s.price)}</span>
            <small>${bi(s.note)}</small>
          </li>`,
  )
  .join('\n')}
        </ul>`
  }
  if (d.layout === 'menu') {
    return `<ul class="svc-menu">
${d.services
  .map(
    (s) => `          <li>
            <span class="name">${bi(s.name)}</span>
            <span class="dots" aria-hidden="true"></span>
            <span class="price">${typeof s.price === 'string' ? s.price : bi(s.price)}</span>
            <small>${bi(s.note)}</small>
          </li>`,
  )
  .join('\n')}
        </ul>`
  }
  return `<div class="prices">
        <ul>
${priceRows(d, d.services)}
        </ul>
      </div>`
}

/* There used to be a drawn map here, the same four blocks and green dot on
   every demo. It read as a placeholder, not a map, so the address block stands
   on its own: street, phone, transit, and nothing faked in between. */

function callBlock(d, withSay) {
  const say = withSay
    ? `      <div>
        <p class="saytitle">${bi(t('What to say', 'Quoi dire'))}</p>
        <ul class="say">
${extra[d.slug].say.map((x) => `          <li>${bi(x)}</li>`).join('\n')}
        </ul>
        <p class="callhours">${bi(d.short)}</p>
      </div>`
    : `      <p class="callhours">${bi(d.short)}</p>`

  return `<section class="call-block" id="call">
    <div class="wrap rise">
      <div>
        <h2>${bi(d.callTitle)}</h2>
        <p>${bi(d.callBody)}</p>
        <a class="btn" href="tel:${d.tel}">${phoneIcon}${bi(d.cta)}</a>
        <p class="fine">${bi(d.callFine)}</p>
      </div>
${say}
    </div>
  </section>`
}

function shell(d, { path, current, title, desc, body }) {
  return `<!doctype html>
<html lang="en" data-title-en="${esc(title.en)}" data-title-fr="${esc(title.fr)}" data-desc-en="${esc(desc.en)}" data-desc-fr="${esc(desc.fr)}">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>${esc(title.en)}</title>
<meta name="description" content="${esc(desc.en)}" />
<link rel="canonical" href="https://utiligo.ca${path}" />
<meta name="robots" content="index, follow" />
<meta name="theme-color" content="${d.theme}" />
<meta property="og:type" content="website" />
<meta property="og:site_name" content="Utiligo" />
<meta property="og:locale" content="en_CA" />
<meta property="og:locale:alternate" content="fr_CA" />
<meta property="og:url" content="https://utiligo.ca${path}" />
<meta property="og:title" content="${esc(title.en)}" />
<meta property="og:description" content="${esc(desc.en)}" />
<meta property="og:image" content="https://utiligo.ca/share/demo-${d.slug}.jpg" />
<meta property="og:image:type" content="image/jpeg" />
<meta property="og:image:width" content="1200" />
<meta property="og:image:height" content="630" />
<meta property="og:image:alt" content="${esc(d.name)} — ${esc(d.trade.en)}" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:image" content="https://utiligo.ca/share/demo-${d.slug}.jpg" />
<meta name="twitter:image:alt" content="${esc(d.name)} — ${esc(d.trade.en)}" />
<link rel="icon" href="/favicon.svg" type="image/svg+xml" />
<link rel="icon" href="/favicon.ico" sizes="16x16 32x32 48x48" />
<link rel="apple-touch-icon" sizes="180x180" href="/icon-180.png" />
<link rel="preload" href="/fonts/plus-jakarta-sans.woff2" as="font" type="font/woff2" crossorigin />
<link rel="stylesheet" href="/demos/demo.css" />
</head>
<body data-trade="${d.slug}">
${phoneSprite}

<aside class="strip" aria-label="Démo / Demo">
  <div class="wrap">
    <span>${bi(t('Demo site made by Utiligo', 'Site de démonstration fait par Utiligo'))}</span>
    <span class="tools">
      <button type="button" data-lang-toggle aria-label="Lire ce site en français">FR</button>
      <a href="/" data-home>${bi(t('Back to Utiligo', 'Retour à Utiligo'))}</a>
    </span>
  </div>
</aside>

<header class="site-head">
  <div class="wrap bar">
    <a class="brand" href="/demos/${d.slug}/">
      <span class="mark" aria-hidden="true">${d.mark}</span>
      <span>
        <b>${esc(d.name)}</b>
        <small>${bi(d.trade)}</small>
      </span>
    </a>
    <nav class="top" aria-label="Pages">
      ${nav(d, current)}
    </nav>
    <a class="head-call" href="tel:${d.tel}">${phoneIcon}${d.phone}</a>
  </div>
</header>

${body}

<footer class="site">
  <div class="wrap">
    <p>${bi(t('Demo site made by Utiligo', 'Site de démonstration fait par Utiligo'))} — <a href="/" data-home>utiligo.ca</a></p>
    <p><a href="/contact/" data-contact>${bi(t('Want one like this?', 'Vous en voulez un comme ça?'))}</a></p>
  </div>
</footer>

<script src="/demos/demo.js" defer></script>
</body>
</html>
`
}

function homeBody(d) {
  const trust = d.trust.map((x) => `<li>${bi(x)}</li>`).join('')
  const teaser = d.services.slice(0, 3)

  return `<main id="top">
  <div class="wrap hero">
    <div class="rise">
      <p class="kicker">${bi(d.kicker)}</p>
      <h1>${bi(d.h1)}</h1>
      <p class="lede">${bi(d.lede)}</p>
      <a class="btn" href="tel:${d.tel}">${phoneIcon}${bi(d.cta)}</a>
      <ul class="trust">${trust}</ul>
    </div>
    <figure class="hero-art rise" style="--d:80ms">
      <img src="/demos/${d.slug}/hero.webp"
           srcset="/demos/${d.slug}/hero-700.webp 700w, /demos/${d.slug}/hero.webp 1400w"
           sizes="(min-width: 860px) 520px, 92vw"
           width="1400" height="875" fetchpriority="high" decoding="async"
           data-alt-en="${esc(d.alt.en)}" data-alt-fr="${esc(d.alt.fr)}" alt="${esc(d.alt.en)}" />
      <figcaption>${bi(d.caption)}</figcaption>
    </figure>
  </div>

  <section id="services">
    <div class="wrap rise">
      <p class="eyebrow">${bi(t('Prices', 'Prix'))}</p>
      <h2>${bi(d.servicesTitle)}</h2>
      <p class="sub">${bi(d.servicesSub)}</p>
      <div class="prices">
        <ul>
${priceRows(d, teaser)}
        </ul>
      </div>
      <p class="more"><a href="/demos/${d.slug}/services.html">${bi(t('All prices and services', 'Tous les prix et services'))} →</a></p>
    </div>
  </section>

  <section id="hours">
    <div class="wrap rise">
      <div class="split">
        <div>
          <p class="eyebrow">${bi(t('Hours', 'Heures'))}</p>
          <h2>${bi(d.hoursTitle)}</h2>
          <table class="hours">
            <tbody>
${hoursTable(d)}
            </tbody>
          </table>
          <p class="fine">${bi(d.hoursNote)}</p>
          <figure class="detail">
            <img src="${detail[d.slug].src}"
                 width="1400" height="1050" loading="lazy" decoding="async"
                 data-alt-en="${esc(detail[d.slug].alt.en)}" data-alt-fr="${esc(detail[d.slug].alt.fr)}"
                 alt="${esc(detail[d.slug].alt.en)}" />
            <figcaption>${bi(detail[d.slug].cap)}</figcaption>
          </figure>
        </div>
        <div class="place" id="place">
          <p class="eyebrow">${bi(t('Visit', 'Visiter'))}</p>
          <h2>${bi(d.placeTitle)}</h2>
          <p class="addr" style="margin-top:1rem">${esc(d.addr[0])}</p>
          <p>${esc(d.addr[1])}</p>
          <p><a class="tel-link" href="tel:${d.tel}">${d.phone}</a></p>
          <p>${bi(d.area)}</p>
          <p>${bi(d.metro)}</p>
        </div>
      </div>
    </div>
  </section>

  <section class="quote">
    <div class="wrap rise">
      <blockquote>
        <span class="mark-q" aria-hidden="true">“</span>
        <p>${bi(d.quote)}</p>
        <cite>${bi(d.quoteBy)}</cite>
      </blockquote>
    </div>
  </section>

  ${callBlock(d, false)}
</main>`
}

function servicesBody(d) {
  return `<main id="top">
  <div class="wrap page-head rise">
    <p class="eyebrow">${bi(t('Services', 'Services'))}</p>
    <h1>${bi(d.servicesTitle)}</h1>
    <p class="lede">${bi(d.servicesSub)}</p>
    <a class="btn" href="tel:${d.tel}">${phoneIcon}${bi(d.cta)}</a>
  </div>

  <section class="svc">
    <div class="wrap rise">
      ${servicesList(d)}
      <p class="fine">${bi(d.callFine)}</p>
    </div>
  </section>

  <section class="quote">
    <div class="wrap rise">
      <blockquote>
        <span class="mark-q" aria-hidden="true">“</span>
        <p>${bi(d.quote)}</p>
        <cite>${bi(d.quoteBy)}</cite>
      </blockquote>
    </div>
  </section>

  ${callBlock(d, false)}
</main>`
}

function contactBody(d) {
  return `<main id="top">
  <div class="wrap page-head rise">
    <p class="eyebrow">${bi(t('Contact', 'Contact'))}</p>
    <h1>${bi(extra[d.slug].contactTitle)}</h1>
    <p class="lede">${bi(extra[d.slug].contactSub)}</p>
    <a class="btn" href="tel:${d.tel}">${phoneIcon}${d.phone}</a>
  </div>

  <section id="hours">
    <div class="wrap rise">
      <div class="split">
        <div class="place">
          <p class="eyebrow">${bi(t('Address', 'Adresse'))}</p>
          <h2>${bi(d.placeTitle)}</h2>
          <p class="addr" style="margin-top:1rem">${esc(d.addr[0])}</p>
          <p>${esc(d.addr[1])}</p>
          <p><a class="tel-link" href="tel:${d.tel}">${d.phone}</a></p>
          <p>${bi(d.area)}</p>
          <p>${bi(d.metro)}</p>
        </div>
        <div>
          <p class="eyebrow">${bi(t('Hours', 'Heures'))}</p>
          <h2>${bi(d.hoursTitle)}</h2>
          <table class="hours">
            <tbody>
${hoursTable(d)}
            </tbody>
          </table>
          <p class="fine">${bi(d.hoursNote)}</p>
          <figure class="detail">
            <img src="${detail[d.slug].src}"
                 width="1400" height="1050" loading="lazy" decoding="async"
                 data-alt-en="${esc(detail[d.slug].alt.en)}" data-alt-fr="${esc(detail[d.slug].alt.fr)}"
                 alt="${esc(detail[d.slug].alt.en)}" />
            <figcaption>${bi(detail[d.slug].cap)}</figcaption>
          </figure>
        </div>
      </div>
    </div>
  </section>

  ${callBlock(d, true)}
</main>`
}

for (const d of demos) {
  const dir = join(out, d.slug)
  mkdirSync(dir, { recursive: true })

  const pages = [
    {
      file: 'index.html',
      path: `/demos/${d.slug}/`,
      current: 'home',
      title: { en: `${d.name} — demo site by Utiligo`, fr: `${d.name} — site de démonstration par Utiligo` },
      desc: d.desc,
      body: homeBody(d),
    },
    {
      file: 'services.html',
      path: `/demos/${d.slug}/services.html`,
      current: 'services',
      title: { en: `${d.servicesTitle.en} — ${d.name}`, fr: `${d.servicesTitle.fr} — ${d.name}` },
      desc: {
        en: `${d.servicesTitle.en} at ${d.name}, ${d.trade.en}. ${d.servicesSub.en}`,
        fr: `${d.servicesTitle.fr} chez ${d.name}, ${d.trade.fr}. ${d.servicesSub.fr}`,
      },
      body: servicesBody(d),
    },
    {
      file: 'contact.html',
      path: `/demos/${d.slug}/contact.html`,
      current: 'contact',
      title: { en: `Contact and hours — ${d.name}`, fr: `Contact et heures — ${d.name}` },
      desc: {
        en: `${d.addr[0]}, ${d.addr[1]}. ${d.phone}. ${d.hoursNote.en}`,
        fr: `${d.addr[0]}, ${d.addr[1]}. ${d.phone}. ${d.hoursNote.fr}`,
      },
      body: contactBody(d),
    },
  ]

  for (const pg of pages) {
    const html = shell(d, pg)
    writeFileSync(join(dir, pg.file), html)
    console.log(d.slug, pg.file, Buffer.byteLength(html), 'bytes')
  }
}
