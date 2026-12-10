/*
  Every word on the English site. The French site has the same shape in
  content.fr.ts. Nothing is translated word for word: each language is written
  for its own reader.

  Prices are the starting prices agreed with the owner. The numbers in the case
  stories are examples, marked as examples on the page.
*/

export type Plan = {
  id: string
  name: string
  blurb: string
  price: number
  unit: string
  from?: boolean
  cta: string
  href: string
  features: string[]
  featured?: boolean
}

export const en = {
  brand: {
    name: 'Utiligo',
    tagline: 'A website that brings you calls.',
    email: 'hello@utiligo.ca',
    city: 'Montreal, Quebec',
  },

  /* Every photo/illustration goes through this map: swap in your own files. */
  images: {
    /* ?v=2 is the sharp set. A new address is a new cache entry everywhere:
       the browser, the service worker and the host all fetch it fresh. */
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
    baBefore: '/images/ba-before-en.webp',
    baAfter: '/images/ba-after-en.webp',
  },

  nav: [
    { label: 'Work', href: '/exemples' },
    { label: 'Process', href: '/process' },
    { label: 'Prices', href: '/pricing' },
    { label: 'Free check', href: '/check' },
    { label: 'Questions', href: '/faq' },
    { label: 'Contact', href: '/contact' },
  ],

  hero: {
    title: ['A website that', 'brings you calls'],
    lede: 'For the barber, the clinic, the dépanneur, the plumber. Usually live in two weeks.',
    primary: { label: 'Book a free 15-minute call', href: '/contact' },
    secondary: { label: 'See the prices', href: '/pricing' },
    priceItems: ['New site from $1,900', 'Redesign from $1,200', 'Landing page $650'],
    priceHref: '/pricing',
    clientsLabel: 'Sites for the shops on your street',
  },

  /* Trade words on the grass. Types of business, not client names. */
  clients: [
    { name: 'Barbers', style: 'italic-serif' },
    { name: 'Clinics', style: 'light' },
    { name: 'Shops', style: 'heavy' },
    { name: 'Plumbers', style: 'regular' },
    { name: 'Dépanneurs', style: 'bold' },
  ] as { name: string; style: 'italic-serif' | 'light' | 'heavy' | 'regular' | 'bold' }[],

  pillars: {
    eyebrow: 'Demo sites',
    title: 'Seven demos, seven trades',
    lede: 'Each one is a demo I built for this page, not a client. Three are below, and all seven are on the work page.',
    items: [
      {
        id: 'new',
        title: 'A barber in Rosemont',
        who: 'Two chairs. Six days a week. Bookings come by phone.',
        before: 'The site was five years old. Slow on a phone. The hours were wrong.',
        now: 'Bookings by phone, five prices on the page, hours one tap away.',
        href: '/pricing',
        demo: '/demos/barber',
        word: 'Barber',
        kicker: 'Walk-ins and bookings',
        action: 'Book a chair',
        image: '/demos/barber/hero-480.webp',
      },
      {
        id: 'redesign',
        title: 'A dental clinic in Villeray',
        who: 'Two dentists, one front desk. New patients call to ask if they take new files.',
        before: 'The site listed services only. No hours, no form, no parking.',
        now: 'Services with prices, insurance explained, hours one tap away.',
        href: '/pricing',
        demo: '/demos/dental',
        word: 'Clinic',
        kicker: 'Appointments and directions',
        action: 'Book a visit',
        image: '/demos/dental/hero-480.webp',
      },
      {
        id: 'landing',
        title: 'A dépanneur on the corner',
        who: 'Open seven days. Coffee, bread, cold beer.',
        before: 'No site at all. People found it on the map, or not at all.',
        now: 'Hours, what is in stock, and a number to call ahead.',
        href: '/pricing',
        demo: '/demos/shop',
        word: 'Shop',
        kicker: 'Order for pickup',
        action: 'Order ahead',
        image: '/demos/shop/hero-480.webp',
      },
    ],
  },

  /* The list page. Six demo sites, one filter row, one link out to each. */
  exemples: {
    eyebrow: 'Work',
    title: 'Seven demo sites to look through.',
    lede: 'Seven small businesses, seven different designs. Open one and tap around on your phone. Nothing is sent anywhere, and the numbers are examples.',
    href: '/exemples',
    homeLine: 'Seven demo sites to look through',
    filterLabel: 'Filter the demos by trade',
    showing: 'demo sites shown',
    showingOne: 'demo site shown',
    trades: [
      { id: 'all', label: 'All' },
      { id: 'food', label: 'Food' },
      { id: 'trades', label: 'Trades' },
      { id: 'health', label: 'Health' },
      { id: 'retail', label: 'Retail' },
      { id: 'beauty', label: 'Beauty' },
    ],
    items: [
      {
        id: 'resto',
        name: 'Café Bécane',
        trade: 'food',
        tradeLabel: 'Food',
        line: 'A café-bistro in Rosemont. The menu, the hours, and a table to book.',
        demo: '/demos/resto',
        image: '/demos/resto/hero-960.webp',
        alt: 'A painted café interior: an espresso machine on a wooden counter and a bicycle outside the window.',
      },
      {
        id: 'contractor',
        name: 'Rivet Électrique',
        trade: 'trades',
        tradeLabel: 'Trades',
        line: 'An electrician in Villeray. Six services with prices, hours, and a quote by phone.',
        demo: '/demos/contractor',
        image: '/demos/contractor/hero-960.webp',
        alt: 'A painted electrician’s van at the curb, an open fuse panel on the wall and a coil of cable.',
      },
      {
        id: 'salon',
        name: 'Studio Mèche',
        trade: 'beauty',
        tradeLabel: 'Beauty',
        line: 'A salon on Mont-Royal. Cut, colour and nails, with the prices beside them.',
        demo: '/demos/salon',
        image: '/demos/salon/hero-960.webp',
        alt: 'A painted salon station with a round mirror, a green chair and plants.',
      },
      {
        id: 'barber',
        name: 'Rue Wellington Barbers',
        trade: 'beauty',
        tradeLabel: 'Beauty',
        line: 'A barbershop in Verdun. Hours, five prices, and one button to call.',
        demo: '/demos/barber',
        image: '/demos/barber/hero-960.webp',
        alt: 'A painted barbershop window with two leather chairs, a barber pole and a bicycle.',
      },
      {
        id: 'dental',
        name: 'Clinique Dentaire Villeray',
        trade: 'health',
        tradeLabel: 'Health',
        line: 'A dental clinic. New patients, insurance, hours and a request form on one page.',
        demo: '/demos/dental',
        image: '/demos/dental/hero-960.webp',
        alt: 'A painted dental clinic front with a window, a dental chair and a plant.',
      },
      {
        id: 'plumber',
        name: 'Plomberie Bélanger',
        trade: 'trades',
        tradeLabel: 'Trades',
        line: 'A plumber in La Petite-Patrie. Six jobs with prices, a night line and a written price before work starts.',
        demo: '/demos/plumber',
        image: '/demos/plumber/hero-960.webp',
        alt: 'A painted basement corner with copper pipes, a red valve and a bucket under a drip.',
      },
      {
        id: 'shop',
        name: 'Marché Saint-Zotique',
        trade: 'retail',
        tradeLabel: 'Retail',
        line: 'A dépanneur open seven days. What is in stock and a number to call ahead.',
        demo: '/demos/shop',
        image: '/demos/shop/hero-960.webp',
        alt: 'A painted corner grocery with crates of apples and a cat on the step.',
      },
    ],
    byTrade: 'By trade',
    moreTitle: 'Want one like these?',
    moreBody: 'Fifteen minutes on the phone is enough to know which of these fits your trade.',
    moreCta: 'Free 15-minute call',
  },

  /*
    /process: the whole job as one line of steps. Every step says what the
    client gets at the end, so nothing about the money or the timing is left
    to guess. No promise here that the rest of the site does not already make.
  */
  processPage: {
    href: '/process',
    eyebrow: 'How a job runs',
    title: 'From the first call to launch',
    lede: 'Seven steps, in order. You know what comes next, and what you have in hand at the end of each one.',
    getLabel: 'You get:',
    steps: [
      {
        title: 'The first call',
        body: 'About fifteen minutes on the phone or in person. I ask what the business does, who calls you, and what you want the site to do. You do not have to prepare anything.',
        get: 'Nothing to prepare. Just the call.',
      },
      {
        title: 'A price in writing',
        body: 'One page, one fixed amount, agreed before any work starts. No hourly billing and no line that grows later. If the job changes, we agree on a new price before I touch it.',
        get: 'The quote, to keep.',
      },
      {
        title: 'The words',
        body: 'I write the text for each page from the call and the material you already have: your Instagram, your menu, your old site. You read it and mark what is wrong, in your own words.',
        get: 'The draft in a shared document.',
      },
      {
        title: 'The build',
        body: 'I build the pages, the phone layout, and the French or English side if you need both. The site goes up on a private link, so you watch it come together instead of waiting for a big reveal.',
        get: 'A private link to the site while it is built.',
      },
      {
        title: 'The review',
        body: 'One round of changes on the text and the pictures. You say what to change and I change it. This is the step where the site stops sounding like me and starts sounding like your business.',
        get: 'The changes, done, before launch.',
      },
      {
        title: 'The launch',
        body: 'I move the site to your domain and check it on a phone. Then I send the files and a short note on what to do next. You own the domain, the files and the words.',
        get: 'The live link, the files and a short note on what to do next.',
      },
      {
        title: 'After launch, if you want it',
        body: 'The care plan at $70 a month covers small changes, checks and fixes. Without it, a one-off fix is a short email and a price before I start. Nothing is billed by the hour.',
        get: 'A site that stays online, or a price for the next change.',
      },
    ],
    worriesTitle: 'Three things owners ask before they start',
    worriesLede: 'Same answers on the phone. Nothing changes once you say yes.',
    worries: [
      {
        q: 'What if I don’t like it?',
        a: 'You see the words before the build and the site before launch, and the review step is there for that. If something is wrong, we fix it before it goes live.',
      },
      {
        q: 'What do I need to give you?',
        a: 'Your business name, the phone number and address you want shown, and the photos or text you already have. If you have none, I write from the call.',
      },
      {
        q: 'What if I already have a website?',
        a: 'You keep it running until the new one is live. If Google already knows some of its pages, we keep those addresses and point them at the new pages.',
      },
    ],
    closingTitle: 'It starts with the call.',
    closingBody: 'Fifteen minutes is enough to know if a new site is the right spend this year.',
    closingCta: 'Book a free 15-minute call',
  },

  /*
    The three trade pages, one per trade, both languages. Same keys in
    content.fr.ts. Each one is written for that trade only: no paragraph is
    copied between them, and the demo named is the demo that trade can open.
  */
  trades: {
    barber: {
      label: 'Barbers',
      path: '/barbers',
      demo: '/demos/barber',
      eyebrow: 'Barbers',
      headline: 'Websites for Montreal barbers',
      lede: 'One page that shows your cuts and takes a booking while you cut hair.',
      needsTitle: 'What a barbershop site has to do',
      needsLede: 'Three things decide whether someone books your chair or the shop on the next corner.',
      needs: [
        {
          title: 'Booking that works on a phone',
          body: 'Most of your clients book with a thumb, in line for a coffee. Two taps, a time, done. No app to install, no account to create.',
        },
        {
          title: 'Photos of fresh cuts',
          body: 'A page of your own work: a cut, in your chair, from this week. That is what makes someone pick you over the shop two streets away.',
        },
        {
          title: 'A Google listing that matches',
          body: 'Same hours, same address, same phone number as the site. Someone searches “barber Verdun” and the listing and the site should not disagree.',
        },
      ],
      demoLine: 'See a demo built for a barber.',
      demoNote: 'Hours, five prices and one button to call. Open it on your phone.',
      pricesTitle: 'What it costs',
      prices: [
        { lead: 'From', amount: 1900, note: 'for a new site' },
        { lead: '', amount: 650, note: 'for a one-page site' },
        { lead: '', amount: 70, note: 'a month for the care plan' },
      ],
      pricesNote: 'Half to start. Half when the site goes live.',
      questionsTitle: 'Three questions barbers ask',
      questions: [
        {
          q: 'Can people book from my Instagram link?',
          a: 'Yes. The booking page opens on a phone, so the link in your bio lands on it. You keep the link you have; it just stops going to a form that was built for a laptop.',
        },
        {
          q: 'Do I need new photos?',
          a: 'No. Phone photos are fine if the light is good. I use the ones on your Instagram, or you send me a few. A real shoot is a nice extra, never a condition to launch.',
        },
        {
          q: 'What happens to my old site?',
          a: 'You keep it until the new one is live. If Google already knows some of its pages, we keep those addresses and point them at the new pages. Nothing goes dark on launch day.',
        },
      ],
      closingTitle: 'Send me your shop address.',
      closingBody: 'I look at your Instagram, your Google listing and your site. Then you get a price in writing.',
      closingCta: 'Book a free 15-minute call',
    },
    plumber: {
      label: 'Plumbers',
      path: '/plumbers',
      demo: '/demos/plumber',
      eyebrow: 'Plumbers',
      headline: 'Websites for Montreal plumbers',
      lede: 'A site that puts your number where a thumb lands, and says where you drive.',
      needsTitle: 'What a plumber’s site has to do',
      needsLede: 'When water is coming up through a floor, nobody reads. These are the three things they look for.',
      needs: [
        {
          title: 'A phone number the thumb can hit',
          body: 'One number, the size of a button, at the top of every screen. Not inside a menu, not at the bottom of a page. It is the only thing someone with a flooded basement is looking for.',
        },
        {
          title: 'An emergency line, said plainly',
          body: 'What counts as an emergency, what a night call costs, and how fast you answer. Say it once, in your words, so nobody has to guess at 11 pm.',
        },
        {
          title: 'Service areas across the island',
          body: 'The boroughs you cover, and the ones you do not. Someone in Pointe-aux-Trembles wants to know you drive that far before they dial.',
        },
      ],
      demoLine: 'See a demo built for a plumber.',
      demoNote: 'Plomberie Bélanger: six jobs with prices, hours, a night line, and a price said before the tools come out.',
      pricesTitle: 'What it costs',
      prices: [
        { lead: 'From', amount: 1900, note: 'for a new site' },
        { lead: '', amount: 650, note: 'for a one-page site' },
        { lead: '', amount: 70, note: 'a month for the care plan' },
      ],
      pricesNote: 'One price, agreed before the work starts. No hourly billing.',
      questionsTitle: 'Three questions plumbers ask',
      questions: [
        {
          q: 'I get calls already. Why a site?',
          a: 'Because the call you get is the one that found you. When two plumbers are named in a Facebook group, the one with a site gets looked up. A site is what makes a stranger call you instead of the next name on the list.',
        },
        {
          q: 'Can I show my service area?',
          a: 'Yes, and you should. A list of the boroughs, and a map if you want one. It saves you the calls you turn down anyway.',
        },
        {
          q: 'How fast can it be live?',
          a: 'Two weeks for most one-page sites, once the words are ready. A bigger site takes longer; you get the date in writing before I start.',
        },
      ],
      closingTitle: 'Tell me what you fix and where you drive.',
      closingBody: 'A short list is enough. I answer with a price and a date, and you decide after that.',
      closingCta: 'Book a free 15-minute call',
    },
    depanneur: {
      label: 'Corner shops',
      path: '/depanneurs',
      demo: '/demos/shop',
      eyebrow: 'Dépanneurs',
      headline: 'Websites for Montreal corner shops',
      lede: 'A page that says your hours, your delivery, and what is in the cooler tonight.',
      needsTitle: 'What a corner shop site has to do',
      needsLede: 'A dépanneur does not sell browsing. It sells what someone needs in the next ten minutes.',
      needs: [
        {
          title: 'Hours that include tonight',
          body: 'Open until 23:00, open on Sunday, closed on the first of July. Hours are the first thing a corner shop is asked, on the phone and on the street.',
        },
        {
          title: 'A phone for the item in your hand',
          body: 'Call ahead and we put it behind the counter. One number at the top of the page, big enough for a thumb, saves a walk in the rain.',
        },
        {
          title: 'Two languages on one page',
          body: 'Half the customers say “dépanneur”, half say “corner store”. The page opens in both, and the switch sits at the top, where a person looks first.',
        },
      ],
      demoLine: 'See a demo built for a corner shop.',
      demoNote: 'Marché Saint-Zotique is the corner shop on this page: the stock, the hours, and a number to call ahead.',
      pricesTitle: 'What it costs',
      prices: [
        { lead: 'From', amount: 1900, note: 'for a new site' },
        { lead: '', amount: 650, note: 'for a one-page site' },
        { lead: '', amount: 70, note: 'a month for the care plan' },
      ],
      pricesNote: 'One price, agreed before the work starts. A new price or a new hours line is a care plan job.',
      questionsTitle: 'Three questions corner shops ask',
      questions: [
        {
          q: 'Can the site show what is in stock?',
          a: 'A short list of what you always carry: bread, eggs, milk, beer, ice, lottery. A live stock list is not worth the work. A short list that is true is worth a lot.',
        },
        {
          q: 'What about the beer and the lottery?',
          a: 'We follow the rules: no beer ad that promises a price you may not have, no lottery claim, and the Loto-Québec notice in words you already use at the counter.',
        },
        {
          q: 'Can I take orders by phone?',
          a: 'Yes: the number at the top, and one line that says what you hold and for how long. If you deliver, the zone and the minimum get their own line.',
        },
      ],
      closingTitle: 'Send me your hours.',
      closingBody: 'That is the first thing to fix. Then the stock list, the phone number and the two languages.',
      closingCta: 'Book a free 15-minute call',
    },
    clinic: {
      label: 'Clinics',
      path: '/clinics',
      demo: '/demos/dental',
      eyebrow: 'Clinics',
      headline: 'Websites for Montreal clinics',
      lede: 'A site that takes the appointment request, shows the hours, and answers what patients ask before they call.',
      needsTitle: 'What a clinic site has to do',
      needsLede: 'Patients look you up before they call, and they look you up on a phone in the waiting room of another clinic.',
      needs: [
        {
          title: 'Appointment requests',
          body: 'A short form: name, phone, what it is about. Not everyone can call during a workday. The request lands in the inbox your reception already reads.',
        },
        {
          title: 'Hours and directions',
          body: 'Today’s hours, the door, the metro and where to park. Those three things decide whether a patient arrives on time or calls from the car.',
        },
        {
          title: 'A page per service',
          body: 'One page for each thing you treat, in the words patients type: back pain, teeth cleaning, a sore knee. Those pages are how a new patient finds you.',
        },
      ],
      demoLine: 'See a demo built for a dental clinic.',
      demoNote: 'Clinique Dentaire Villeray: new patients, insurance, hours and a request form on one page.',
      pricesTitle: 'What it costs',
      prices: [
        { lead: 'From', amount: 1900, note: 'for a new site' },
        { lead: '', amount: 650, note: 'for a one-page site' },
        { lead: '', amount: 70, note: 'a month for the care plan' },
      ],
      pricesNote: 'The quote is fixed for the work we agree. It does not grow halfway.',
      questionsTitle: 'Three questions clinics ask',
      questions: [
        {
          q: 'Can patients ask for a time online?',
          a: 'Yes. A request form, not a live calendar. Your reception confirms the time, so there are no double bookings and no empty slots left open by a patient who changed their mind.',
        },
        {
          q: 'Is it in French and English?',
          a: 'Both, on one site. The patient picks the language at the top and every page exists twice. The forms and the confirmation email work in both.',
        },
        {
          q: 'Do you handle the domain?',
          a: 'Yes. I move the domain and set the email, and both keep working during the move. The name stays in your account, in your name.',
        },
      ],
      closingTitle: 'Tell me who your patients are.',
      closingBody: 'A clinic that sees families and one that sees athletes need different words. Fifteen minutes is enough to find yours.',
      closingCta: 'Book a free 15-minute call',
    },
    electrician: {
      label: 'Electricians',
      path: '/electricians',
      demo: '/demos/contractor',
      eyebrow: 'Electricians',
      headline: 'Websites for Montreal electricians',
      lede: 'A site that shows what you wire, what it costs, and how fast you answer a dead panel.',
      needsTitle: 'What an electrician’s site has to do',
      needsLede: 'Three things decide whether someone with a tripped breaker calls you or opens a video app.',
      needs: [
        {
          title: 'The jobs you take, named',
          body: 'Panel change, a new outlet, a kitchen rewire, a landlord’s inspection. Six lines with a starting price beat one line that says “all electrical work”. Someone with a dead circuit wants to know you do that job this week.',
        },
        {
          title: 'Proof you are licensed and covered',
          body: 'Your licence number, the RBQ or the CMEQ, and the insurance line, in plain text near the top. A landlord cannot hire an unlicensed electrician, so this is the first thing they check before they dial.',
        },
        {
          title: 'A number for the panel that is dead',
          body: 'One number at the top of every screen, and a line on what you charge for an evening call. A hall light that will not come back on is an evening problem, and the site should answer it at eight o’clock.',
        },
      ],
      demoLine: 'See a demo built for an electrician.',
      demoNote: 'Rivet Électrique: six services with prices, hours, the licence line and a quote by phone. Open it on your phone.',
      pricesTitle: 'What it costs',
      prices: [
        { lead: 'From', amount: 1900, note: 'for a new site' },
        { lead: '', amount: 650, note: 'for a one-page site' },
        { lead: '', amount: 70, note: 'a month for the care plan' },
      ],
      pricesNote: 'The quote is fixed. A part is extra only if you approve it first.',
      questionsTitle: 'Three questions electricians ask',
      questions: [
        {
          q: 'Do I need a page for each service?',
          a: 'Six services on one page is enough at the start, each with a price that starts at. A separate page per service pays off when people search for that job by name, like “panel change Villeray”.',
        },
        {
          q: 'Can the site take a photo of the panel?',
          a: 'Yes. The client sends a photo of the panel before the visit, and you see what you walk into. The form keeps the photo with the request, so nobody scrolls through texts to find it.',
        },
        {
          q: 'What if I work alone and answer on the job?',
          a: 'Then say when you answer. “Texts until four, calls after four” is honest and it works. A site that says “always available” and then does not answer costs you the next call.',
        },
      ],
      closingTitle: 'Tell me what you wire and where you work.',
      closingBody: 'A short list of jobs and the boroughs is enough. You get a price and a date in writing.',
      closingCta: 'Book a free 15-minute call',
    },
    salon: {
      label: 'Salons',
      path: '/salons',
      demo: '/demos/salon',
      eyebrow: 'Salons',
      headline: 'Websites for Montreal hair salons',
      lede: 'A site that shows your work, your prices and your chair, and takes the booking while you colour.',
      needsTitle: 'What a salon site has to do',
      needsLede: 'A client picks a salon in three screens: a photo, a price, a time. If one is missing, she books the salon on the next corner.',
      needs: [
        {
          title: 'Photos of your work, not stock',
          body: 'A gallery of real cuts and colours from this season, with the stylist’s name under each one. Clients ask for a person, not just a salon: “who did that balayage?” is the question the page answers.',
        },
        {
          title: 'A price list that fits on one screen',
          body: 'Cut, colour, highlights, blow-dry, bridal. A starting price for each, and a note when long hair or a first visit changes it. A client who has to call for a price often does not call.',
        },
        {
          title: 'Booking with the stylist’s name on it',
          body: 'Pick the service, pick the stylist, pick the time. The booking link opens on a phone and shows the real calendar, so nobody crosses the island for a slot that was never free.',
        },
      ],
      demoLine: 'See a demo built for a salon.',
      demoNote: 'Studio Mèche: cut, colour and nails with the prices beside them, and a booking button on the first screen.',
      pricesTitle: 'What it costs',
      prices: [
        { lead: 'From', amount: 1900, note: 'for a new site' },
        { lead: '', amount: 650, note: 'for a one-page site' },
        { lead: '', amount: 70, note: 'a month for the care plan' },
      ],
      pricesNote: 'Half to start, half at launch. Your photos stay yours; a shoot is extra and optional.',
      questionsTitle: 'Three questions salons ask',
      questions: [
        {
          q: 'Can clients choose the stylist?',
          a: 'Yes. Each stylist gets a name and a photo, and the booking step asks which one. Walk-ins still work; the page just says which chairs take them and when.',
        },
        {
          q: 'Do I need new photos?',
          a: 'Not for launch. Phone photos by the window are enough. I put the best twelve in order and crop them square so the gallery looks even. A real shoot can come later.',
        },
        {
          q: 'What about gift cards and products?',
          a: 'One short block each, with the price and one line on how to get them. A full online shop is a different job; most salons sell more at the desk than through a cart.',
        },
      ],
      closingTitle: 'Send me your Instagram and your price list.',
      closingBody: 'I look at the work you post and the prices you charge. Then you get a price in writing, with a date.',
      closingCta: 'Book a free 15-minute call',
    },
    restaurant: {
      label: 'Restaurants',
      path: '/restaurants',
      demo: '/demos/resto',
      eyebrow: 'Restaurants',
      headline: 'Websites for Montreal restaurants and cafés',
      lede: 'A site with today’s hours, the menu you actually serve, and a table you can book from the street.',
      needsTitle: 'What a restaurant site has to do',
      needsLede: 'Someone standing on the corner with a phone wants three things: are you open, what is on the menu, can I get a table. Give those first.',
      needs: [
        {
          title: 'Hours that change when you change them',
          body: 'Today’s hours at the top, the kitchen’s last order, and a week closed in July, said before it happens. Search results and maps copy what the page says, so the page has to be right.',
        },
        {
          title: 'The menu as text, with today’s price',
          body: 'Text, not a photo of a laminated page. A phone can read it, a screen reader can read it, and a price takes a minute to change. Say what is sold out instead of leaving it up.',
        },
        {
          title: 'A table, a call, or a takeout order',
          body: 'One button for the reservation system you already use, one for the phone, and a line on takeout. A group of six at seven o’clock needs a door, not a contact form.',
        },
      ],
      demoLine: 'See a demo built for a café-bistro.',
      demoNote: 'Café Bécane: the menu, the hours and a table to book, on one page. The demo takes no real reservations.',
      pricesTitle: 'What it costs',
      prices: [
        { lead: 'From', amount: 1900, note: 'for a new site' },
        { lead: '', amount: 650, note: 'for a one-page site' },
        { lead: '', amount: 70, note: 'a month for the care plan' },
      ],
      pricesNote: 'One price, agreed before the work. The menu and the hours stay yours to change, or I change them for you.',
      questionsTitle: 'Three questions restaurants ask',
      questions: [
        {
          q: 'Do I need a site if I use a booking platform?',
          a: 'Yes, because the platform page is not yours. Your site is where you show the room, the menu and the story, and then it hands the client to the system you already pay for.',
        },
        {
          q: 'Can the menu change every week?',
          a: 'Yes. I build the menu as a simple list you can edit, or the care plan covers a weekly update. A menu that stays wrong for a month costs more than the update.',
        },
        {
          q: 'Is the site in French and English?',
          a: 'Both, written for each. A menu is not translated word for word: “grilled cheese” stays “grilled cheese”, and the rest reads like someone wrote it in the language on screen.',
        },
      ],
      closingTitle: 'Send me the menu and the hours you keep.',
      closingBody: 'I read both, and the site says what you serve today, not what you served in 2023.',
      closingCta: 'Book a free 15-minute call',
    },
  },

  metrics: [
    { value: 1900, prefix: '$', suffix: '', label: 'for a new site', decimals: 0 },
    { value: 1200, prefix: '$', suffix: '', label: 'for a redesign', decimals: 0 },
    { value: 650, prefix: '$', suffix: '', label: 'for a landing page', decimals: 0 },
    { value: 70, prefix: '$', suffix: '', label: 'a month for small changes', decimals: 0 },
  ],

  process: {
    eyebrow: 'How it works',
    title: 'Three steps, no surprises',
    lede: 'No long documents. No hourly billing. You know the price before the second step ends.',
  },

  steps: [
    {
      n: '01',
      title: 'A 15-minute call',
      body: 'You tell me about your business. I tell you if a new site is worth the money this year.',
      spot: '/images/spot-call.webp',
      spotAlt: 'A painted phone with a call button.',
    },
    {
      n: '02',
      title: 'One page, one price',
      body: 'You get a short list: what I build, what it costs, when it goes live. You say yes before I start.',
      spot: '/images/spot-plan.webp',
      spotAlt: 'A painted page with a short list of work.',
    },
    {
      n: '03',
      title: 'Build, check, launch',
      body: 'You see the design on your phone. Then the real site. We launch, and the files are yours.',
      spot: '/images/spot-launch.webp',
      spotAlt: 'A painted rocket and a small shop front.',
    },
  ],

  /* Honest facts. Nothing here is a customer count, a star rating or a quote. */
  trust: {
    title: 'No agency. No template. No surprise invoice.',
    lede: 'Four things that are true before we start.',
    facts: [
      { title: 'Built in Montreal', body: 'I work here. I know the streets, the customers and the winter.' },
      { title: 'Built by hand', body: 'Every site is built for one business. Not a template with your name on it.' },
      { title: 'One person', body: 'You talk to me from the first call to the day we launch.' },
      { title: 'Price up front', body: 'The price is on this page before we talk. The quote does not change halfway.' },
    ],
  },

  includes: ['Works on a phone', 'Words written for you', 'Click to call', 'Contact form', 'Hosting set up', 'The files are yours'],

  cta: {
    title: 'Tell me about your business.',
    lede: 'What do you do, where do you work, and what should the site bring you? One sentence is enough.',
    primary: { label: 'Book a free 15-minute call', href: '/contact' },
    secondary: { label: 'Write to hello@utiligo.ca', href: 'mailto:hello@utiligo.ca' },
  },

  faq: [
    {
      q: 'How long does a site take?',
      a: 'A landing page takes about a week. A full site takes two to three weeks.',
    },
    {
      q: 'What does it cost, and why?',
      a: 'A landing page is $650. A new site starts at $1,900. A redesign starts at $1,200. The price pays for the build, the phone layout, the domain and the launch. There is no hourly billing.',
    },
    {
      q: 'Who writes the words?',
      a: 'I do, after a short call about your business. You correct what I get wrong. You know your trade. I know what makes a person call instead of scroll past.',
    },
    {
      q: 'Who owns the site?',
      a: 'You do. The domain, the files and the words are yours. Nothing is held back. You can take the site to another builder at any time.',
    },
    {
      q: 'What happens after launch?',
      a: 'I set up hosting and check the site on a phone. You get the files and a short note on what to do next. Then you can send the link to your customers.',
    },
    {
      q: 'Who updates it?',
      a: 'You can, or I can. Small changes go through the care plan at $70 a month, or a short email for a one-off fix. Bigger changes get a price first.',
    },
  ],

  plans: [
    {
      id: 'landing',
      name: 'Landing page',
      blurb: 'One page for one offer.',
      price: 650,
      unit: 'one-off',
      cta: 'Book a free call',
      href: '/contact',
      features: ['Words edited for you', 'Built for a phone', 'Click to call or a form', 'Live in about a week'],
    },
    {
      id: 'new',
      name: 'New website',
      blurb: 'Five to seven pages for a business that needs to be found.',
      price: 1900,
      unit: 'one-off',
      from: true,
      cta: 'Book a free call',
      href: '/contact',
      featured: true,
      features: ['Structure and words, made with you', 'Photo advice', 'Domain, hosting and SSL', 'Files and notes at the end'],
    },
    {
      id: 'redesign',
      name: 'Redesign',
      blurb: 'Keep the pages Google knows. Rebuild the rest.',
      price: 1200,
      unit: 'one-off',
      from: true,
      cta: 'Book a free call',
      href: '/contact',
      features: ['Speed and phone layout first', 'Old links sent to the new pages', 'Content checked, not rewritten'],
    },
  ] as Plan[],

  comparison: {
    groups: [
      {
        name: 'The work',
        rows: [
          { label: 'Pages', values: ['1', '5 to 7', 'Your current pages'] },
          { label: 'Phone and desktop layouts', values: [true, true, true] },
          { label: 'Domain, hosting and SSL set up', values: [true, true, 'Kept as is'] },
          { label: 'Live in', values: ['About a week', '2 to 3 weeks', '2 to 3 weeks'] },
        ],
      },
      {
        name: 'Words and design',
        rows: [
          { label: 'Structure and words, made with you', values: [false, true, true] },
          { label: 'Words edited for you', values: [true, true, true] },
          { label: 'Photo advice', values: [false, true, false] },
          { label: 'Old links sent to the new pages', values: [false, true, true] },
        ],
      },
      {
        name: 'After launch',
        rows: [
          { label: 'Files and notes at the end', values: [true, true, true] },
          { label: 'Care plan', values: ['$70 / month', '$70 / month', '$70 / month'] },
          { label: 'Small edits each month', values: ['With care plan', 'With care plan', 'With care plan'] },
          { label: 'Reply time', values: ['1 working day', '1 working day', '1 working day'] },
        ],
      },
    ] as { name: string; rows: { label: string; values: (string | boolean)[] }[] }[],
  },

  pricing: {
    eyebrow: 'Prices',
    title: 'What it costs',
    lede: 'These are the starting prices. The quote you get is fixed for the work we agree. It does not grow halfway.',
    note: 'The care plan is $70 a month. Cancel any time.',
    care: { name: 'Care plan', amount: '$70', per: '/ month', blurb: 'Hosting, small changes and a check now and then.' },
    carePlan: {
      title: 'The care plan, $70 a month',
      lede: 'For a site that stays right after launch. Cancel any time.',
      items: [
        'Hosting kept running',
        'Small text and photo changes, by email',
        'A speed check on the site and on a phone',
        'One short report a month',
        'Cancel any time',
      ],
    },
  },

  pricingFaq: [
    {
      q: 'Why does every price say "from"?',
      a: 'A three-page site and a seven-page site are not the same job. The call decides.',
    },
    {
      q: 'Do I pay a deposit?',
      a: 'Half to start. Half when the site goes live. The care plan is billed each month. You can stop it any time.',
    },
    {
      q: 'What is not included?',
      a: 'Ads, photos, a logo and online booking are priced separately. I say so before any work starts, not after.',
    },
  ],

  /* The full question page. Every answer is only what is true today. */
  faqPage: {
    eyebrow: 'Questions',
    title: 'Twelve answers before you pay.',
    lede: 'The questions owners ask on the first call. Short answers, no sales pitch.',
    href: '/faq',
    items: [
      {
        q: 'How long does it take?',
        a: 'A landing page takes about a week. A new site takes two to three weeks, and a redesign takes about the same. We agree the launch date on the first call, and I tell you early if it moves.',
      },
      {
        q: 'Who writes the words?',
        a: 'I do, after a short call about your business. You correct what I get wrong. You know your trade, and I know what makes a person call instead of scroll past.',
      },
      {
        q: 'Who takes the pictures?',
        a: 'You do, with your phone, and I tell you which two or three shots matter and where to stand. If your photos are not usable, I build around that and say so before the work starts.',
      },
      {
        q: 'What happens after launch?',
        a: 'I set up the hosting, check the site on a phone and send you the link and the files. In the first week I watch for broken links and slow pages. After that, small changes come by email or through the care plan.',
      },
      {
        q: 'Do I own the site?',
        a: 'Yes. The domain, the files and the words are yours. You can take the site to another builder or another host at any time, and I keep nothing back.',
      },
      {
        q: 'Can I change it myself?',
        a: 'The site is built by hand. Small changes are part of the monthly plan. Bigger changes are quoted before any work starts.',
      },
      {
        q: 'Will it show up on Google?',
        a: 'Every page gets a title, a description and a place in the sitemap, and the site is fast on a phone, which Google likes. I cannot promise a position. Where you rank depends on your competition and on reviews and links I do not control.',
      },
      {
        q: 'Do I need the $70 a month plan?',
        a: 'No. The site works without it. The plan pays for hosting, small changes and a check now and then, and you can stop it any month. If you stop, you take over the hosting and I help you move it.',
      },
      {
        q: 'Can you work with my existing domain?',
        a: 'Yes. I point your domain at the new site and keep the old links working. If the domain sits with a registrar you like, it stays there.',
      },
      {
        q: 'Do you do French and English?',
        a: 'Yes, both, and each one is written for its own reader, not translated word for word. This site has an English and a French version; you are on one of them now.',
      },
      {
        q: 'What if I do not like it?',
        a: 'You see the first design on your phone before I build the pages, and you get a change list on it. If it is still not right after that, we stop there and you pay for the work done to that point.',
      },
      {
        q: 'Whom am I talking to?',
        a: 'Me. Utiligo is one person in Montreal, not an agency. You write to hello@utiligo.ca and I answer, usually within one working day.',
      },
    ] as { q: string; a: string }[],
    endTitle: 'Still not sure?',
    endBody: 'Call me for 15 minutes. No charge, and no sales pitch.',
    endLabel: 'Book a free 15-minute call',
    pricesHref: '/pricing',
    pricesLabel: 'See the prices',
    contactTitle: 'Before you write to me',
    contactBody: 'Prices, times, who writes the words: most answers are on one page.',
    contactLink: 'Read the questions',
    pricingLink: 'Twelve answers before you pay',
  },

  /*
    The free self-check. Eight questions an owner can answer alone, and eight
    yes answers mean a site that works. Each band names the work that fits,
    with no urgency and no discount.
  */
  check: {
    eyebrow: 'Free check',
    title: 'Eight questions about your own site.',
    lede: 'Answer yes or no. One minute, on your phone. Nothing is sent, and nothing is saved.',
    noSite: 'No site at all? Answer no to each one.',
    href: '/check',
    homeLine: 'Check your own site in one minute',
    yes: 'Yes',
    no: 'No',
    groupLabel: 'Questions about your website',
    rowLabel: 'Answer',
    progress: 'of 8 answered',
    scoreTitle: 'Yes answers',
    pending: 'Answer all eight to see your band.',
    reset: 'Clear the answers',
    bandsTitle: 'The three bands',
    bandsLede: 'Count your yes answers. Each band says what it means and what to do next.',
    bandHere: 'Your band',
    questions: [
      {
        q: 'Does your site open in under three seconds on your phone?',
        hint: 'Open it on your phone, off Wi-Fi, and count.',
      },
      { q: 'Is your phone number on the first screen?' },
      { q: 'Can someone call you, or book, in one tap?' },
      { q: 'Does the first screen say clearly what you do?' },
      { q: 'Do you show your prices, or a price "from"?', hint: 'A "from" price is enough.' },
      { q: 'Are your hours and address easy to find?' },
      { q: 'Does the site look right on a phone?' },
      { q: 'Did you change anything on it in the last year?', hint: 'A new photo, new hours, a new price.' },
    ] as { q: string; hint?: string }[],
    bands: [
      {
        id: 'job',
        range: '7 or 8 yes',
        name: 'Your site is doing its job.',
        meaning:
          'Most of what a customer needs is on the page, on a phone, and it is up to date. What is left is small changes, not a rebuild.',
        step: 'The care plan fits here.',
        cta: 'See the care plan',
        href: '/pricing',
      },
      {
        id: 'calls',
        range: '4 to 6 yes',
        name: 'It is losing you calls.',
        meaning:
          'Half of the answers are no, so a customer has to guess or try again before they reach you. The pages Google already knows are worth keeping.',
        step: 'A redesign fits here.',
        cta: 'See the redesign',
        href: '/pricing',
      },
      {
        id: 'weekly',
        range: '0 to 3 yes',
        name: 'It is costing you calls every week.',
        meaning:
          'Seven or more of the eight answers are no. The site is not telling people what you do, when you are open, or how to reach you.',
        step: 'A new site fits here.',
        cta: 'See the new site',
        href: '/pricing',
      },
    ] as { id: string; range: string; name: string; meaning: string; step: string; cta: string; href: string }[],
    callTitle: 'Not sure what to do with the score?',
    callBody: 'Fifteen minutes on the phone is enough. No charge, and no sales pitch.',
    callLabel: 'Book a free 15-minute call',
    sendTitle: 'Send this to someone',
    sendBody: 'Copy the link, or send it by email with a short line already written.',
    copy: 'Copy the link',
    copied: 'Link copied',
    copyFail: 'The copy did not work. Select the address here:',
    mail: 'Send by email',
    mailSubject: 'Eight questions about your website',
    mailBody:
      'A one-minute check for a business website: eight yes or no answers, and a score out of 8. Nothing is saved. https://utiligo.ca/check',
    privacy: 'Your answers stay on this screen. Nothing is saved and nothing is sent.',
  },

  contact: {
    title: 'Tell me about your business.',
    lede: 'What do you do, where do you work, and what should the site bring you? One sentence is enough.',
    needs: [
      { value: 'new', label: 'A new website' },
      { value: 'redesign', label: 'A redesign' },
      { value: 'landing', label: 'A landing page' },
      { value: 'care', label: 'A care plan' },
      { value: 'unsure', label: 'Not sure yet' },
    ],
    when: [
      { value: 'soon', label: 'As soon as possible' },
      { value: 'month', label: 'In the next month' },
      { value: 'quarter', label: 'In two or three months' },
      { value: 'planning', label: 'Still planning' },
    ],
    expect: [
      { title: 'A straight answer', body: 'I tell you if a new site is the right spend this year.' },
      { title: 'One price, in writing', body: 'What I build, what it costs, when it goes live.' },
      { title: 'No sales pitch', body: 'A short quote by email. Then you decide.' },
    ],
  },

  /*
    The three guides at /guides. Short sections, no number the site does not
    already use, and one next step at the end. Each guide links to the trade
    page that fits, to the prices and to /process.
  */
  guides: {
    href: '/guides',
    eyebrow: 'Guides',
    title: 'Six guides for owners who want more calls',
    lede: 'Short reads on the things that bring calls: what a trade site must do, why a site stays quiet, what a site costs, how the map chooses a shop, what Instagram cannot do, and how to ask for a review.',
    read: 'Read the guide',
    toc: 'On this page',
    byline: 'Utiligo, Montreal',
    date: 'December 9, 2026',
    related: 'Where to go next',
    endLabel: 'Book a free 15-minute call',
    items: [
      {
        id: 'barbershop',
        href: '/guides/website-for-a-barbershop',
        title: 'What a barbershop website must do',
        line: 'Show the cuts, the prices and the hours, then make the phone ring.',
        description:
          'Real photos of your cuts, prices for a cut and a beard, your hours, walk-ins or booking, a map with parking, and one tap to call. What a barbershop website must do.',
        lede: 'A barbershop site has one job: help a person decide to sit in your chair. Here is what does that job, in the order a client looks for it.',
        sections: [
          {
            id: 'photos',
            heading: 'Show the cuts with real photos',
            body: [
              'Your photos do most of the selling. A person wants to see the cut they are thinking about: a fade, a beard line, a scissor cut on longer hair. Photos from a stock library are easy to spot, and they make a real shop look like a picture of a shop.',
              'Ten to fifteen photos are enough. Use the light you already have in the shop and do not smooth the skin. Put your best photo at the top, and write the price of that cut beside it. One photo with a price answers two questions at once.',
              'Ask a client if you can take the photo at the end of the cut. Most say yes, and the photo looks like your work because it is.',
            ],
          },
          {
            id: 'prices',
            heading: 'Put the prices near the top',
            body: [
              'Most people look for one thing first: what a cut costs. Write a short list near the top: a cut, a cut and beard, a beard trim, a child’s cut if you do them. Say if long hair or a first visit changes the price.',
              'If you do not want a full list on the page, write the number a cut starts at. A page with no number sends the reader to the next shop on the map, and that shop may cut worse than you.',
              'Keep the list in text, not in a photo of a menu. A person on a phone can read text at any size, and a screen reader can read it aloud.',
            ],
          },
          {
            id: 'hours',
            heading: 'Say your hours, and what happens after them',
            body: [
              'Hours belong high on the page. Write them the way a client reads them: Monday to Friday, then Saturday, then Sunday. If you close for lunch on Tuesday, write that too.',
              'The person reading at ten at night needs one more line: when you open again, and how to leave a message you will see. That line turns a closed shop into a shop that answers.',
            ],
          },
          {
            id: 'booking',
            heading: 'Walk-ins or booking: pick one and say so',
            body: [
              'Some shops take walk-ins. Some take bookings. Some do both. A visitor cannot guess which one you are, so write it: a queue, booked chairs, or a booking link that opens on a phone.',
              'If you take bookings, the booking page has to work with one thumb. Test it yourself on a phone, in the street, not on the shop wifi.',
              'If you take walk-ins, say what a Saturday afternoon usually looks like. One line about the wait saves a call and sets the right expectation before the door opens.',
            ],
          },
          {
            id: 'map',
            heading: 'A map, parking, and the metro',
            body: [
              'By the time someone reads the map, they have decided. Make the last step easy: the full street address, a map, the nearest metro station, and where to park.',
              '“Free parking behind the shop” is worth more than a paragraph about the neighbourhood. If the door is hard to find, say which corner it is on.',
            ],
          },
          {
            id: 'call',
            heading: 'One tap to call',
            body: [
              'Put the number at the top, and write it as text, not only inside an image. On a phone the number is a link, so one tap starts the call. A screen reader can read a real number. It cannot read a picture of one.',
              'Do not put the number behind a form. A person who wants to ask about a chair at four in the afternoon will not fill in a form and wait for an email.',
              'The same number belongs in your Google listing, word for word. Two different numbers look like two different shops.',
            ],
          },
        ],
        links: [
          { label: 'Websites for barbers', href: '/barbers' },
          { label: 'The three prices', href: '/pricing' },
          { label: 'How a job runs', href: '/process' },
          { label: 'Book a free call', href: '/contact' },
        ],
        endTitle: 'Fifteen minutes is enough',
        endBody: 'Tell me about your shop and I will say what the site needs, and what it costs.',
      },
      {
        id: 'calls',
        href: '/guides/getting-more-calls',
        title: 'Why a local business gets no calls from its site',
        line: 'Six reasons the phone stays quiet, and what to fix first.',
        description:
          'Six reasons a local business site gets no calls: the number is hard to find, the form opens an email app, no prices, a slow page, no proof, one language.',
        lede: 'The site is up, the shop is busy, and the phone stays quiet. Here are the six reasons I see most, and what to do about each one.',
        sections: [
          {
            id: 'number',
            heading: 'The number is not at the top',
            body: [
              'A person who wants to call looks at the top of the page, then at the bottom, then leaves. If the number sits in the footer in small grey type, many people will not find it.',
              'Put the number on the first screen, in dark text on a light background, big enough to read without zooming. On a phone, make it a link. One tap starts the call.',
              'If the site has a contact page with a form and nothing else, a caller has no way in. The number is the shortest path to you, and it should not be hidden.',
            ],
          },
          {
            id: 'form',
            heading: 'The form opens an email app, and it is the only way in',
            body: [
              'Many small sites use a form that opens the visitor’s email app. If the person reads the site on a work phone, or in a browser with no mail app, the button does nothing. The visitor sees a blank screen and closes the tab.',
              'Keep the form if it works for you. Add the number and a plain email address next to it, written as text. A form is a slow way to ask a question, and some people will not use it.',
              'Say what happens after the form is sent, and when. “I reply within one working day” is a promise a caller can plan around.',
            ],
          },
          {
            id: 'prices',
            heading: 'There are no prices',
            body: [
              'A page with no price says one thing to a stranger: this will be expensive, and I will have to ask. Some owners hide prices because they change, or because they expect the competition to read the page.',
              'A starting price answers the question and keeps the call. You do not have to publish a full list. Write the number a job starts at, and what that number includes.',
              'A visitor who sees a price before calling arrives with a budget, not a hope. The call gets shorter and more useful for both of you.',
            ],
          },
          {
            id: 'speed',
            heading: 'The page is slow on a phone',
            body: [
              'A phone on a bus is not a fast connection. A page with five large photos and a video at the top can take ten seconds to show anything. People do not wait that long. They press back and tap the next shop.',
              'Compress the photos, drop the video, and test the page on a phone in the street with the signal you really have. A page that loads in two seconds keeps the reader.',
            ],
          },
          {
            id: 'proof',
            heading: 'There is nothing to prove the shop is real',
            body: [
              'A stranger wants a sign that the shop exists: a full address, a photo of the storefront, the names of the people who work there, and the year it opened. The prices and the number do the same work.',
              'A site with no address and no photo reads like a template. That is the page that gets no calls, even when the shop is good and the cuts are the best on the street.',
            ],
          },
          {
            id: 'language',
            heading: 'It speaks only one language',
            body: [
              'Montreal is a two-language city. A visitor who reads in French and lands on an English page will often try the next result. The same is true in the other direction, in some boroughs more than others.',
              'A French version does not have to be word for word. It has to read like a person wrote it in French, with the words your clients use: “rendez-vous”, “soumission”, “sans rendez-vous”.',
              'The language switch belongs where a visitor can see it, at the top, with the name of the other language. Not a small flag at the bottom of the page.',
            ],
          },
        ],
        links: [
          { label: 'Websites for plumbers', href: '/plumbers' },
          { label: 'The three prices', href: '/pricing' },
          { label: 'How a job runs', href: '/process' },
          { label: 'Book a free call', href: '/contact' },
        ],
        endTitle: 'Fifteen minutes is enough',
        endBody: 'Show me the page and I will name the two or three fixes that matter most, in plain words.',
      },
      {
        id: 'cost',
        href: '/guides/website-cost-montreal',
        title: 'What a website costs for a small business in Montreal',
        line: 'What moves the number, and what the three prices here include.',
        description:
          'What changes the price of a small business website in Montreal: pages, photos, words, two languages, booking and the domain. The three Utiligo prices and what each includes.',
        lede: 'A site is not one price. It is a set of choices. Here is what moves the number, what the three prices here include, and how to read a quote from another studio.',
        sections: [
          {
            id: 'changes',
            heading: 'What moves the price',
            body: [
              'Six things decide most of the cost: the number of pages, the photos, who writes the words, whether the site speaks two languages, whether it takes bookings, and whether an old address has to move.',
              'A one-page site with your own photos is small work. A seven-page site in two languages, with a booking link and a move from an old host, is a week or more of work. Both are normal jobs. They should not cost the same.',
              'The photos and the words are where a quote grows. If you already have both, say so on the first call. If you have neither, that work is part of the job and should be named in the quote, not discovered later.',
              'Two languages mean two sets of words and two versions of every page. Booking means a link that works on a phone. Moving an old address means the old links have to point at the new pages, so Google keeps what it knows. Each one adds work, and each one shows in the quote.',
            ],
          },
          {
            id: 'pricing',
            heading: 'The three prices here',
            body: [
              'A landing page is $650. It is one page for one offer, with the words edited for you, built for a phone, and a call button or a form. It usually goes live in about a week.',
              'A new website starts at $1,900. It is five to seven pages, with the structure and the words made with you, photo advice, and the domain, hosting and SSL set up. It usually goes live in two to three weeks.',
              'A redesign starts at $1,200. It keeps the pages Google already knows, sends the old links to the new pages, and puts speed and the phone layout first. The content is checked, not rewritten.',
              'These are starting prices. The quote you get is fixed for the work we agree, and it covers the build, the phone layout, the domain and the launch.',
            ],
          },
          {
            id: 'care',
            heading: 'The care plan',
            body: [
              'The care plan is $70 a month. It covers the small changes a shop needs through the year: a new price, new hours, a photo swap, a week closed in July. You send a note and I make the change.',
              'You do not need it. A one-off fix is a short email and a price before I start. Nothing here is billed by the hour.',
            ],
          },
          {
            id: 'fixed',
            heading: 'Why the price is fixed, not hourly',
            body: [
              'An hourly price rewards a slow job. A fixed price does not, so I give one amount after the first call and it stays. Half to start, half when the site goes live.',
              'If the job changes in the middle, we agree on a new price before I do the work. That is the only time the number moves.',
            ],
          },
          {
            id: 'compare',
            heading: 'How to read a quote from another studio',
            body: [
              'Ask what the amount includes: the domain, the hosting, the words, the phone layout, the files at the end. A low quote with no words and no hosting is not the same job as a higher one that has both.',
              'Ask when it goes live, and what happens after. A site that nobody can update in two years costs more than the first price suggests.',
              'I do not know what other studios charge today, so I will not guess. Compare the list of work, not the total.',
            ],
          },
        ],
        links: [
          { label: 'Websites for clinics', href: '/clinics' },
          { label: 'The three prices', href: '/pricing' },
          { label: 'How a job runs', href: '/process' },
          { label: 'Book a free call', href: '/contact' },
        ],
        endTitle: 'Fifteen minutes is enough',
        endBody: 'Tell me the number of pages and what you have for photos, and you will have one price in writing.',
      },
      {
        id: 'maps',
        href: '/guides/google-maps-for-local-business',
        title: 'How a Montreal shop gets found on Google Maps',
        line: 'The free listing, the right category, twenty photos and honest reviews.',
        description:
          'Claim your Google Business Profile, pick the right category, add twenty real photos, keep your hours correct and ask happy customers for reviews the right way. A short guide for Montreal shops.',
        lede: 'Most people in Montreal find a shop on the map, not on the web. The map is free to use, and free to appear in. Here is what decides whether your shop shows up, and in what order.',
        sections: [
          {
            id: 'profile',
            heading: 'Start with the free listing',
            body: [
              'Google shows a business profile on the map, above the search results. It costs nothing. You claim it once, Google sends a card or a call with a code, and the listing is yours to edit.',
              'Fill every field: the name exactly as it is on your sign, the address with the suite number, the phone, the website, the hours, and a short line about what you do. A half-filled profile loses to a filled one on the same street.',
              'If you work at the customer’s place, set the service area: a plumber covers a part of the island, not a storefront. Set a radius or list the boroughs. A profile with no area is a profile people skip.',
            ],
          },
          {
            id: 'category',
            heading: 'Pick the right category',
            body: [
              'The main category decides which searches you can win. “Barber shop” and “Hair salon” are two different lists. A person who types “barber near me” at four in the afternoon sees the barber shops first.',
              'Choose one main category and up to nine extra. A salon that cuts men’s hair can add “Barber shop” as an extra, but the main one should be the work you want most.',
              'Look at the shops on your street. Open three profiles and read their categories. The one that shows up first is often the one with the most reviews and the most photos, not the best cut.',
            ],
          },
          {
            id: 'photos',
            heading: 'Twenty real photos, then one a week',
            body: [
              'Photos do more work than words on the map. A person taps the profile, swipes three pictures and decides. Twenty photos is the number where a listing starts to look like a real shop.',
              'Shoot the storefront from the street, so people recognise the door. Then the inside, the chairs or the counter, the work itself, the team, and the parking. Use daylight and no filter.',
              'Add one new photo a week. A profile with photos from this month looks alive. A profile with forty photos from two years ago looks closed, and people scroll past it.',
              'Do not use stock photos. The map shows your shop beside the picture, and a stock haircut on a Montreal street reads as a mistake.',
            ],
          },
          {
            id: 'hours',
            heading: 'Hours that stay correct',
            body: [
              'The map answers “are they open now” more often than any other question. Wrong hours cost you a visit and a call, and the person does not tell you; they just leave.',
              'Put your real hours in, with the lunch closing and the day off. Then change the profile the same day a holiday moves something, and change your site at the same time. Two places, one answer.',
              'If you close for a week in July, change the hours before you leave, not after. A shop that shows “open” with the lights off gets a review about it.',
            ],
          },
          {
            id: 'reviews',
            heading: 'Reviews, asked for the right way',
            body: [
              'Reviews are the strongest signal on the map. A shop with 60 honest reviews beats a shop with 6, even with a better website. The count matters, and so does the way you ask.',
              'Ask one customer at a time, at the end of the job, when they are happy. A short text with a link, sent the same day, works better than a sign by the door.',
              'Never pay for a review, never offer a discount for one, and never ask only the customers who will give five stars. Google removes reviews that break those rules, and a listing that loses reviews drops.',
              'Reply to every review, the good ones and the bad. Two lines, signed with a name, are enough. A shop that answers looks like a shop that picks up the phone.',
            ],
          },
          {
            id: 'site',
            heading: 'Point the profile at your site',
            body: [
              'The website field is one of the first things a person taps. Send it to the page for the work they searched, not to a social page or a list of links. A person who taps “website” and lands on a menu of links leaves.',
              'Keep the name, address and phone the same on the map, on your site and in the footer. Google matches them, and a different number in two places splits your shop in two.',
              'A site with prices, hours and one tap to call turns a map view into a call. That is the job of the listing: get the tap. The site has to finish it.',
            ],
          },
        ],
        links: [
          { label: 'Websites for restaurants', href: '/restaurants' },
          { label: 'Websites for salons', href: '/salons' },
          { label: 'The three prices', href: '/pricing' },
          { label: 'Book a free call', href: '/contact' },
        ],
        endTitle: 'Fifteen minutes is enough',
        endBody: 'Send me your map listing and I will name the three things to fix first, in plain words.',
      },
      {
        id: 'instagram',
        href: '/guides/instagram-or-website',
        title: 'Do you need a website if you have Instagram?',
        line: 'What Instagram does well, what it cannot do, and what a small site adds.',
        description:
          'An honest answer: Instagram is good at photos and messages, but it cannot be found on Google, keep a price list that lasts, or show your hours. What a small site adds to a shop that already posts.',
        lede: 'This is a fair question, and the answer is not always yes. Instagram does some things better than a website. It also cannot do four things a customer needs. Here is the honest split.',
        sections: [
          {
            id: 'good',
            heading: 'What Instagram does well',
            body: [
              'Instagram puts your work in front of people who already follow you, for free, in the place they look at every day. A photo of a fresh fade is seen in ten minutes. A new page on a website is seen by nobody until someone searches for it.',
              'The messages are fast. A customer sends a photo, asks a price and books in three lines. For a shop that is full and lives on regulars, that is a system that works.',
              'It is also easy to start. No domain, no hosting, no invoice. You post, and it is live.',
            ],
          },
          {
            id: 'owned',
            heading: 'The page belongs to someone else',
            body: [
              'Your account is not yours the way your shop is. Instagram can limit it, freeze it or close it, and it does not have to explain. A closed account takes the followers, the messages and the photos with it.',
              'The rules change without notice. A post that reached 2,000 people last year reaches 200 this year, because the app changed what it shows. You cannot move to a different app and keep your audience.',
              'The handle can be taken by someone else if you ever close the account, and the one link in the bio is rented from an app that does not owe you a warning.',
            ],
          },
          {
            id: 'cannot',
            heading: 'What it cannot do',
            body: [
              'It cannot be found on Google. A person who types “barbier Rosemont” or “plombier urgence Verdun” lands on a map, not on Instagram. If you are not on the map, you are not in that search.',
              'It cannot keep a price list that lasts. The bio holds one link, and a post with prices scrolls down and disappears. A customer who wants to know what a cut costs has to ask, and some will not ask.',
              'It cannot show your hours. Instagram has no opening hours, no “open now”, no closed holiday. A customer at ten at night has no way to know you open at nine.',
              'It cannot speak two languages. One bio, one caption, one language. Montreal shops lose people on that every day.',
              'It cannot be the address you print on a card, or the one a customer types from memory after a friend recommends you.',
            ],
          },
          {
            id: 'adds',
            heading: 'What a small site adds',
            body: [
              'Three pages do most of the work: what you do and where, the prices, and how to reach you. Add the hours and one photo of the door, and a customer can decide without asking you anything.',
              'The site is found in the search the customer types: your trade, your borough, the problem. It is also the address you can print, text and say out loud: yourname.ca.',
              'The two work together. Put the site address in the bio. Post the work on Instagram, and link the price page. The customer who finds you on the map reads the site, and the customer who follows you gets the new photo.',
            ],
          },
          {
            id: 'answer',
            heading: 'The honest answer',
            body: [
              'If every customer comes from Instagram messages, your shop is full, and you do not want to be found in a search, you can wait. Instagram is enough for that shop.',
              'If you want the customer who is looking for you right now, on the map, at nine at night, in a borough where nobody knows your name, you need a page that can be found. That page is a small site.',
              'A one-page site is $650 and goes live in about a week. A five to seven page site starts at $1,900 and takes two to three weeks. Both leave your Instagram exactly where it is.',
            ],
          },
        ],
        links: [
          { label: 'Websites for barbers', href: '/barbers' },
          { label: 'The three prices', href: '/pricing' },
          { label: 'Book a free call', href: '/contact' },
        ],
        endTitle: 'Fifteen minutes is enough',
        endBody: 'Tell me where your customers find you now, and I will say if a site adds anything this year.',
      },
      {
        id: 'reviews',
        href: '/guides/how-to-ask-for-reviews',
        title: 'How to ask for a review, without breaking the rules',
        line: 'Who to ask, when, the exact words, and what to do with a bad one.',
        description:
          'A simple way for a shop owner to ask for Google reviews: who to ask, the best moment, the exact text to send, what to do with a bad review, and what never to do.',
        lede: 'A good review takes two minutes to get and two years to earn. Here is a plain method you can use this week, with the words to send.',
        sections: [
          {
            id: 'who',
            heading: 'Ask the customer who just said thank you',
            body: [
              'The best person to ask is the one in front of you, at the end of the job, who has just said “perfect” or “that is exactly it”. They are happy now, and they will not remember next month.',
              'Ask regulars too, but not on every visit; once a year is enough. Ask the new customer after the first visit, when the surprise is still fresh.',
              'Do not ask the person who complained, and do not ask the person who had to wait. A calm customer writes a calm review. An annoyed one writes the review you will answer for a year.',
            ],
          },
          {
            id: 'when',
            heading: 'The same day, at the counter',
            body: [
              'Ask the same day, and send the link before they leave the shop. A text sent at four gets a review at ten past four. The same text two days later gets a “later” that never comes.',
              'A small card by the counter with a QR code works too, when the phone is already in the customer’s hand. Say the words out loud: “If you have a minute, a review helps us a lot.”',
              'Never ask a customer to write the review in front of you, in your chair. That turns a favour into a test, and the review reads like one.',
            ],
          },
          {
            id: 'words',
            heading: 'The exact words to send',
            body: [
              'Keep it to two lines, name the shop, and put the link on its own line: “Thanks again for coming in today, [first name]. If you have a minute, a short Google review helps us a lot: [link]”.',
              'By email, one sentence longer: “Thank you for choosing [shop] today. If you have a minute, a short review on Google helps other people in the neighbourhood find us: [link]. No pressure either way.”',
              'Use the customer’s first name, and never a template with the wrong name still in it. Send the link to the review form, not the profile page: one tap, then they type.',
            ],
          },
          {
            id: 'rules',
            heading: 'What Google does not allow',
            body: [
              'No payment, no discount, no free coffee, no entry in a draw. Google’s rules forbid incentives for reviews, and it removes the reviews when it finds them. A listing that loses twenty reviews overnight drops in the map.',
              'No review gating: do not ask “were you happy?” and send only the happy ones to Google. That breaks the rules and it is easy to spot, because the reviews all arrive on the same day with five stars.',
              'Do not write reviews for your own shop, and do not ask staff, family or friends. Google removes them and can suspend the listing. The shop then has no reviews at all, and no map profile.',
            ],
          },
          {
            id: 'bad',
            heading: 'What to do with a bad review',
            body: [
              'Answer within a day, in two or three lines, in the language of the review. Thank them, say what you will do, and give one way to reach you: “Sorry the wait was long on Saturday. We are adding a second chair in the afternoon. Call the shop and I will make it right.”',
              'Do not argue, do not explain the whole day, and do not name the employee. A calm answer is read by every future customer, and it does more for you than the bad review does against you.',
              'If the review is fake or breaks the rules, report it and wait. Do not ask ten friends to flag it; that looks worse. Most real complaints can be fixed with one phone call and one free visit.',
              'Never close the profile and open a new one to lose a bad review. The old reviews and the old address follow you, and Google treats the new listing as a new shop with no history.',
            ],
          },
          {
            id: 'never',
            heading: 'What never to do',
            body: [
              'Never buy reviews, never trade them with another shop, and never offer a gift card for one. The count goes up, the trust goes down, and Google is good at finding patterns.',
              'Never ask only the customers who will give five stars. A shop with 80 reviews at 4.8 looks real. A shop with 12 reviews at 5.0 looks new, or bought.',
              'Never answer a bad review with the customer’s private business. Two lines in public, and the rest on the phone.',
            ],
          },
        ],
        links: [
          { label: 'Websites for barbers', href: '/barbers' },
          { label: 'The three prices', href: '/pricing' },
          { label: 'Book a free call', href: '/contact' },
        ],
        endTitle: 'Fifteen minutes is enough',
        endBody: 'Tell me how many reviews you have and I will say what to ask next, in plain words.',
      },
    ],
  },

  footer: {
    blurb: 'Websites for local businesses in Montreal. One price, agreed before the work starts.',
    ctaNote: 'Monday to Friday. Montreal and nearby.',
    columns: [
      {
        title: 'Site',
        links: [
          { label: 'Work', href: '/exemples' },
          { label: 'Process', href: '/process' },
          { label: 'Prices', href: '/pricing' },
          { label: 'Guides', href: '/guides' },
        ],
      },
      {
        title: 'By trade',
        links: [
          { label: 'Barbers', href: '/barbers' },
          { label: 'Plumbers', href: '/plumbers' },
          { label: 'Clinics', href: '/clinics' },
          { label: 'Electricians', href: '/electricians' },
          { label: 'Salons', href: '/salons' },
          { label: 'Restaurants', href: '/restaurants' },
          { label: 'Corner shops', href: '/depanneurs' },
        ],
      },
      {
        title: 'More',
        links: [
          { label: 'Questions', href: '/faq' },
          { label: 'Free check', href: '/check' },
          { label: 'Book a free call', href: '/contact' },
          { label: 'Email', href: 'mailto:hello@utiligo.ca' },
        ],
      },
      {
        title: 'Prices',
        links: [
          { label: 'New website $1,900', href: '/pricing' },
          { label: 'Redesign $1,200', href: '/pricing' },
          { label: 'Landing page $650', href: '/pricing' },
        ],
      },
    ],
    legal: '© 2026 Utiligo, Montreal, Quebec.',
  },

  /*
    The one-page leave-behind at /one-pager. Short lines only: it is printed
    and handed over, so every line has to earn its place on the sheet.
  */
  onePager: {
    href: '/one-pager',
    print: 'Print this page',
    printHint: 'A4, one sheet. The menu and the buttons do not print.',
    factsTitle: 'What I do',
    pricesTitle: 'The four prices',
    examplesTitle: 'Three of the six demos',
    examplesMore: 'Six more at utiligo.ca/exemples',
    startTitle: 'How to start',
    phoneLabel: 'Phone',
    phoneNote: 'Left blank on purpose. Write your number here by hand before you hand the sheet over.',
    qrLabel: 'QR code that opens the site',
    qrCaption: 'Scan to open the site on a phone.',
    url: 'https://utiligo.ca',
    contactLink: 'Send this to a friend, or print it',
    faqLink: 'One page to print',
  },

  /* One plumber, two builds. Same business, same content. */
  compare: {
    eyebrow: 'Before and after',
    title: 'Same shop. Same words. A different site.',
    lede: 'One example, built twice. The business, the hours and the price did not change. Only the site did.',
    before: 'Before',
    after: 'After',
    note: 'An example, not a real client. Same business, same words, two builds.',
    slider: 'Drag to compare the old site and the new site',
    beforeAlt: 'The old Drolet Plumbing site: small grey text, no clear button, a faded photo.',
    afterAlt: 'The new Drolet Plumbing site: warm colours, one clear call button, a large photo.',
  },

  /*
    The three questions on the prices page. Every answer ends on one of the
    four real prices, or on the free call. Nothing is invented.
  */
  wizard: {
    eyebrow: 'Find my fit',
    title: 'Three questions, then a price',
    lede: 'No email, no tracking. Your answers stay on this page.',
    progress: 'Question',
    of: 'of',
    back: 'Back',
    next: 'Next',
    restart: 'Start again',
    resultTitle: 'This is the one for you',
    start: 'Start with this',
    startCall: 'Book the free call',
    questions: [
      {
        key: 'site',
        q: 'Do you have a website now?',
        options: [
          { value: 'none', label: 'No, nothing' },
          { value: 'old', label: 'Yes, but it is old' },
          { value: 'redesign', label: 'Yes, and I want a redesign' },
        ],
      },
      {
        key: 'job',
        q: 'What must it do?',
        options: [
          { value: 'info', label: 'Show my hours and address' },
          { value: 'book', label: 'Take bookings or calls' },
          { value: 'menu', label: 'Show my menu or stock' },
          { value: 'all', label: 'All of it' },
        ],
      },
      {
        key: 'when',
        q: 'How soon?',
        options: [
          { value: 'month', label: 'This month' },
          { value: 'quarter', label: 'In two or three months' },
          { value: 'looking', label: 'Just looking' },
        ],
      },
    ] as { key: 'site' | 'job' | 'when'; q: string; options: { value: string; label: string }[] }[],
    results: {
      landing: {
        name: 'Landing page',
        price: '$650',
        why: ['One page covers hours, an address and a call button.', 'Live in about a week.'],
        msg: 'I used the three questions on the prices page. My pick: the landing page at $650.',
        need: 'landing',
      },
      redesign: {
        name: 'Redesign',
        price: 'from $1,200',
        why: ['You keep the pages Google already knows.', 'Speed and the phone layout come first.'],
        msg: 'I used the three questions on the prices page. My pick: a redesign, from $1,200.',
        need: 'redesign',
      },
      new: {
        name: 'New website',
        price: 'from $1,900',
        why: ['Bookings, a menu and hours need more than one page.', 'Five to seven pages, built with you.'],
        msg: 'I used the three questions on the prices page. My pick: a new website, from $1,900.',
        need: 'new',
      },
      care: {
        name: 'Care plan',
        price: '$70 a month',
        why: ['Keep the site you have running while you decide.', 'Cancel any time.'],
        msg: 'I used the three questions on the prices page. My pick: the care plan at $70 a month.',
        need: 'care',
      },
      call: {
        name: 'Free 15-minute call',
        price: 'Free',
        why: ['No site yet, and no rush.', 'Fifteen minutes on the phone is enough to know.'],
        msg: 'I used the three questions on the prices page. I am not sure yet, so I would like the free 15-minute call.',
        need: 'unsure',
      },
    },
  },

  /* Strings that live inside components. Same keys in both languages. */
  ui: {
    skip: 'Skip to content',
    openMenu: 'Open menu',
    menu: 'Menu',
    closeMenu: 'Close menu',
    mainNav: 'Main',
    mobileNav: 'Mobile',
    clientsNav: 'Businesses I build for',
    home: 'Utiligo home',
    before: 'Before',
    now: 'Now',
    openDemo: 'Open the demo',
    seeCosts: 'See what this costs',
    everySiteIncludes: 'Every site includes',
    faqEyebrow: 'FAQ',
    faqTitle: 'Six questions owners ask',
    faqLede: 'Something else on your mind?',
    faqLedeLink: 'Book a free call',
    pricingFaqTitle: 'Pricing questions',
    compareLink: 'Compare every option',
    freeNote: 'Free. Fifteen minutes. Monday to Friday.',
    onePayment: 'One payment, unless it says monthly.',
    halfToStart: 'Half to start. Half when the site goes live.',
    whichFits: 'Which one fits?',
    whichFitsBody: 'A landing page is one offer. A new site covers everything. A redesign keeps the pages Google knows.',
    compareTitle: 'Compare the work',
    compareLede: 'Every project gets a phone layout, a contact form and the files at the end. The rest depends on what you need.',
    compareTableLabel: 'Project comparison table',
    caption: 'What is included in each project',
    includedCol: 'Included',
    included: 'Included',
    notIncluded: 'Not included',
    notSure: 'Not sure what you need? Fifteen minutes on a call is enough.',
    notice:
      'This form opens your email app with the details filled in. Nothing is sent from the page. If your app does not open, write to',
    doneTitle: 'Your email app should be open.',
    doneBody:
      'The message is ready. Press send in your email app and I will reply within one working day. If the app did not open, write to',
    writeTo: 'Write to',
    backToForm: 'Back to the form',
    name: 'Your name',
    email: 'Email',
    business: 'Business name',
    need: 'What do you need?',
    when: 'When do you want to start?',
    message: 'Message',
    messageHint: 'What your business does, where you work, and what the site should bring you.',
    submit: 'Open email app',
    privacy: 'I never share your details.',
    packageLabel: 'Package',
    installTitle: 'Add Utiligo to your home screen',
    installHint: 'One tap. Then it opens like any app, even with no signal.',
    installButton: 'Install',
    installClose: 'Dismiss',
    expectTitle: 'What to expect',
    emailLabel: 'Email',
    copyEmail: 'Copy the address',
    copied: 'Copied',
    fallback: 'If nothing opens, write to',
    weekdays: 'Weekdays. Montreal and nearby.',
    errName: 'Add your name.',
    errEmail: 'Add an email address I can reply to.',
    errMessage: 'A sentence or two is enough.',
    optional: 'Optional',
    showPassword: 'Show password',
    hidePassword: 'Hide password',
    errForm: 'Check the highlighted fields.',
    nfEyebrow: 'Error 404',
    nfTitle: 'This page wandered off',
    nfBody: 'Nothing lives at',
    nfBody2: 'It may have moved, or the link has a typo.',
    backHome: 'Back to home',
    nfPrices: 'See the prices',
    emailUs: 'Email us',
    send: 'Send',
    useAnother: 'Use another email',
    emailPlaceholder: 'you@company.com',
    mailSubject: 'A note about my website',
    enquirySubject: 'Website enquiry',
    savedPrefix: 'Your email app should be opening for',
    savedSuffix: 'If not, write to',
    from: 'from',
    altHero: "A painted meadow with a plumber's van, a house and green hills.",
    altMeadow: 'A painted path through a green meadow.',
    altStreet: 'A painted street of small shops, with awnings and bicycles.',
    altTree: 'A painted lone tree in a wide field.',
    altPhoneSite: 'Example site with a painted photo at the top.',
    altWork: 'Example site for a plumber, with a call button and a painted house.',
    mockUrl: 'plumbing.example',
    mockBrand: 'Plumbing',
    mockNav: ['Services', 'About', 'Hours'],
    mockSection: {
      title: 'Services',
      hint: 'Pick one to see the price.',
      items: [
        { name: 'Cut', price: 'From $35' },
        { name: 'Cut and beard', price: 'From $50' },
        { name: 'Beard trim', price: 'From $22' },
      ],
    },
    mockCall: 'Call us',
    mockBadge: 'Same-day call-outs',
    mockTitle: 'Blocked drain? We answer the phone.',
    mockPrimary: 'Call now',
    mockSecondary: 'Get a quote',
    mockMeta: 'Montreal · Open 7 days',
    langLabel: 'Language',
    langSwitch: 'Switch to French',
    processLink: 'See how a whole job runs',
    langOther: 'FR',
    barLabel: 'Page actions',
    barPrices: 'See prices',
    barStart: 'Start a project',
    callShort: 'Book a free call',
    callLabel: 'Book a free 15-minute call',
    contactHref: '/contact',
    pricingHref: '/pricing',
    fitLink: 'Not sure which one fits? Answer three questions.',
    locale: 'en-US',
    pricePrefix: '$',
    priceSuffix: '',
  },
}

export type Dict = typeof en
