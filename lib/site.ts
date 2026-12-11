export const site = {
  name: 'Elektroinstalace Pavel Šlais',
  short: 'Pavel Šlais',
  tagline: 'Elektroinstalace a revize',
  phone: '605 165 434',
  phoneHref: '+420605165434',
  email: 'elektroinstalacepavelslais@gmail.com',
  url: 'https://elektroinstalace-pavel-slais.cz',
} as const;

export type Service = {
  id: string;
  title: string;
  lead: string;
  points: string[];
  photo: string;
  photoAlt: string;
};

export const services: Service[] = [
  {
    id: 'elektroinstalace',
    title: 'Elektroinstalace',
    lead: 'Kompletní elektroinstalace bytů, domů, průmyslových a komerčních prostor i veřejného osvětlení.',
    points: [
      'Byty, rodinné domy, bytové domy',
      'Obchody, kanceláře, prodejny, restaurace',
      'Průmyslové prostory a veřejné osvětlení',
    ],
    photo: '/fotky/rozvadec-cihlova-stena.jpg',
    photoAlt:
      'Nový uzavřený rozvaděč osazený na cihlové stěně, kabely vedené v chráničkách',
  },
  {
    id: 'opravy',
    title: 'Opravy a údržba',
    lead: 'Kompletní opravy elektroinstalací a zařízení do 1000 V střídavých a 1500 V stejnosměrných.',
    points: [
      'Od výměny zásuvky po dohledání poruchy',
      'Montáž svítidel a nových okruhů',
      'Pravidelná údržba zařízení',
    ],
    photo: '/fotky/rozvadec-prestavba-stykace.jpg',
    photoAlt:
      'Rozpracovaný rozvaděč se stykači, svorkovnicemi a dočasně vyvedenými vodiči',
  },
  {
    id: 'rozvadece',
    title: 'Elektroměrové rozvaděče',
    lead: 'Kompletní výměna i montáž zcela nového elektroměrového rozvaděče, včetně navýšení hlavního jističe.',
    points: [
      'Výměna a montáž elektroměrového rozvaděče',
      'Navýšení hlavního jističe před elektroměrem',
      'Přípojky ČEZ a přípojkové pilíře',
    ],
    photo: '/fotky/pilir-elektromerovy-osazeny.jpg',
    photoAlt:
      'Nová pilířová skříň osazená jističi, zapojená a připravená k zazdění',
  },
  {
    id: 'revize',
    title: 'Revize',
    lead: 'Revize vyhrazených elektrických zařízení bez omezení napětí v rozsahu E1A.',
    points: [
      'Elektroinstalace a hromosvody',
      'Trafostanice a VN přípoje',
      'Spotřebiče, stroje a strojní zařízení',
    ],
    photo: '/fotky/rozvadec-bytovy-dum.jpg',
    photoAlt:
      'Vysoký rozvaděč bytového domu s několika řadami jističů a svazky vodičů',
  },
  {
    id: 'vn',
    title: 'Vysoké napětí',
    lead: 'Kompletní služby v oblasti VN od servisu, údržby a kontrol po dodávku VN a NN rozvoden.',
    points: [
      'Servis, údržba a kontroly VN',
      'Dodávka VN a NN rozvoden',
      'Revize trafostanic a VN přípojů',
    ],
    photo: '/fotky/rozvadec-rady-jisticu.jpg',
    photoAlt:
      'Vystrojený rozvaděč s pěti řadami jističů a proudových chráničů',
  },
];

export const revizePoints = [
  {
    title: 'Bez omezení napětí, rozsah E1A',
    body: 'Revize vyhrazených elektrických zařízení včetně trafostanic a VN přípojů.',
  },
  {
    title: 'Elektroinstalace a hromosvody',
    body: 'Rodinné domy, bytové domy i průmyslové budovy, výchozí i pravidelné revize.',
  },
  {
    title: 'Spotřebiče a stroje',
    body: 'Revize a kontroly spotřebičů, kontrola strojů a strojních zařízení.',
  },
];

export const steps = [
  {
    label: 'Přípojka',
    title: 'Přípojka ČEZ',
    body: 'Přípojkový pilíř na hranici pozemku, osazení a vše až po připojení distribuční sítí.',
    photo: '/fotky/pilir-pripojka-hranice-pozemku.jpg',
    photoAlt:
      'Zděný pilíř s přípojkovou skříní na hranici pozemku u komunikace',
  },
  {
    label: 'Hrubá',
    title: 'Hrubá elektroinstalace',
    body: 'Drážkování, tahání kabelů, osazení krabic a příprava všech okruhů před omítkami.',
    photo: '/fotky/krabice-zasuvky-vodice.jpg',
    photoAlt:
      'Tři přístrojové krabice ve stěně s vyvedenými vodiči a rozebraná zásuvka',
  },
  {
    label: 'Zemnění',
    title: 'Uzemnění',
    body: 'Zemnící soustava a pospojování, základ, na kterém stojí bezpečnost celé instalace.',
    photo: '/fotky/rozvadec-elektromerovy-montaz.jpg',
    photoAlt:
      'Elektroměrová skříň s hlavními pojistkami a zemnícím vodičem během montáže',
  },
  {
    label: 'Rozvaděč',
    title: 'Vystrojení a usazení rozvaděče',
    body: 'Vystrojení jističi a chrániči, popis okruhů, ukončení vodičů a usazení na místě.',
    photo: '/fotky/rozvadec-rady-jisticu.jpg',
    photoAlt:
      'Vystrojený rozvaděč s pěti řadami jističů a proudových chráničů',
  },
  {
    label: 'Elektroměr',
    title: 'Elektroměrový rozvaděč',
    body: 'Výměna nebo montáž nového elektroměrového rozvaděče včetně navýšení hlavního jističe.',
    photo: '/fotky/pilir-elektromer-jistic.jpg',
    photoAlt:
      'Otevřená pilířová skříň s osazeným elektroměrem, hlavním jističem a dokumentací',
  },
  {
    label: 'Revize',
    title: 'Revize a předání',
    body: 'Proměření, revizní zpráva a předání hotové instalace se vším, co k ní patří.',
    photo: '/fotky/revize-mereni-zasuvky.jpg',
    photoAlt:
      'Revizní přístroj měřící impedanci zásuvkového okruhu, adaptér zapojený v zásuvce',
  },
];

export type PhotoGroup = 'rozvadece' | 'pripojky' | 'instalace';

export type Photo = {
  src: string;
  alt: string;
  caption: string;
  group: PhotoGroup;
  w: number;
  h: number;
};

export const photoGroups: Array<{ id: PhotoGroup | 'vse'; label: string }> = [
  { id: 'vse', label: 'Vše' },
  { id: 'rozvadece', label: 'Rozvaděče' },
  { id: 'pripojky', label: 'Přípojky a elektroměry' },
  { id: 'instalace', label: 'Instalace a revize' },
];

export const photos: Photo[] = [
  {
    src: '/fotky/rozvadec-bytovy-zapojeni.jpg',
    alt: 'Otevřený rozvaděč rodinného domu s jističi a proudovými chrániči, vodiče připravené k ukončení',
    caption: 'Rozvaděč rodinného domu při zapojování',
    group: 'rozvadece',
    w: 1440,
    h: 1920,
  },
  {
    src: '/fotky/pilir-elektromer-jistic.jpg',
    alt: 'Otevřená pilířová skříň s osazeným elektroměrem, hlavním jističem a dokumentací',
    caption: 'Elektroměrový pilíř před předáním',
    group: 'pripojky',
    w: 1440,
    h: 1920,
  },
  {
    src: '/fotky/rozvadec-puvodni-pojistky.jpg',
    alt: 'Starší elektroměrový rozvaděč s pojistkovými odpojovači a pásovinami před výměnou',
    caption: 'Původní stav před výměnou rozvaděče',
    group: 'rozvadece',
    w: 1920,
    h: 1440,
  },
  {
    src: '/fotky/rozvadec-rady-jisticu.jpg',
    alt: 'Vystrojený rozvaděč s pěti řadami jističů a proudových chráničů',
    caption: 'Vystrojený rozvaděč, pět řad okruhů',
    group: 'rozvadece',
    w: 1436,
    h: 1920,
  },
  {
    src: '/fotky/revize-mereni-zasuvky.jpg',
    alt: 'Revizní přístroj měřící impedanci zásuvkového okruhu, adaptér zapojený v zásuvce',
    caption: 'Měření impedance smyčky při revizi',
    group: 'instalace',
    w: 1440,
    h: 1920,
  },
  {
    src: '/fotky/pripojnice-hlavni-jistic.jpg',
    alt: 'Přípojnicový systém s hlavním jističem, měděnými pásovinami a nářadím při montáži',
    caption: 'Hlavní jistič na přípojnicovém systému',
    group: 'rozvadece',
    w: 1445,
    h: 1920,
  },
  {
    src: '/fotky/krabice-zasuvky-vodice.jpg',
    alt: 'Tři přístrojové krabice ve stěně s vyvedenými vodiči a rozebraná zásuvka',
    caption: 'Příprava zásuvkového okruhu',
    group: 'instalace',
    w: 1436,
    h: 1920,
  },
  {
    src: '/fotky/rozvadec-cihlova-stena.jpg',
    alt: 'Nový uzavřený rozvaděč osazený na cihlové stěně, kabely vedené v chráničkách',
    caption: 'Rozvaděč osazený na hrubé stavbě',
    group: 'rozvadece',
    w: 1445,
    h: 1920,
  },
  {
    src: '/fotky/pilir-pripojka-hranice-pozemku.jpg',
    alt: 'Zděný pilíř s přípojkovou skříní na hranici pozemku u komunikace',
    caption: 'Přípojkový pilíř na hranici pozemku',
    group: 'pripojky',
    w: 1440,
    h: 1920,
  },
  {
    src: '/fotky/rozvadec-prestavba-stykace.jpg',
    alt: 'Rozpracovaný rozvaděč se stykači, svorkovnicemi a dočasně vyvedenými vodiči',
    caption: 'Přestavba stávajícího rozvaděče',
    group: 'rozvadece',
    w: 1436,
    h: 1920,
  },
  {
    src: '/fotky/rozvadec-bytovy-dum.jpg',
    alt: 'Vysoký rozvaděč bytového domu s několika řadami jističů a svazky vodičů',
    caption: 'Rozvaděč bytového domu',
    group: 'rozvadece',
    w: 913,
    h: 1920,
  },
  {
    src: '/fotky/pilir-elektromerovy-osazeny.jpg',
    alt: 'Nová pilířová skříň osazená jističi, zapojená a připravená k zazdění',
    caption: 'Osazená pilířová skříň',
    group: 'pripojky',
    w: 1440,
    h: 1920,
  },
  {
    src: '/fotky/rozvadec-elektromerovy-montaz.jpg',
    alt: 'Elektroměrová skříň s hlavními pojistkami a přívodním kabelem během montáže',
    caption: 'Montáž elektroměrové skříně',
    group: 'pripojky',
    w: 913,
    h: 1920,
  },
  {
    src: '/fotky/rozvadec-hotovy-chodba.jpg',
    alt: 'Dokončený rozvaděč se zavřenými dvířky na stěně chodby domu',
    caption: 'Hotový rozvaděč po dokončení',
    group: 'rozvadece',
    w: 1440,
    h: 1920,
  },
  {
    src: '/fotky/rozvadec-zapusteny-stena.jpg',
    alt: 'Zapuštěný rozvaděč se zavřeným bílým krytem, zarovnaný do stěny',
    caption: 'Zapuštěný rozvaděč po předání',
    group: 'rozvadece',
    w: 1440,
    h: 1920,
  },
];

export type PriceGroup = {
  title: string;
  lead: { label: string; price: string; unit: string };
  note: string;
  rows: Array<{ label: string; value: string }>;
};

export const priceGroups: PriceGroup[] = [
  {
    title: 'Opravy',
    lead: {
      label: 'Běžná oprava',
      price: '600 Kč',
      unit: 'za každou započatou hodinu',
    },
    note: 'K hodinové sazbě se připočítává materiál potřebný k opravě.',
    rows: [
      { label: 'Pohotovostní výjezd po 18:00', value: '+ 800 Kč' },
      { label: 'Sobota, neděle a svátky', value: '+ 400 Kč' },
    ],
  },
  {
    title: 'Revize',
    lead: {
      label: 'Revize spotřebičů',
      price: '80 Kč',
      unit: 'za kus, do 20 kusů',
    },
    note: 'Do 50 kusů 60 Kč za kus, nad 50 kusů dle domluvy a počtu spotřebičů.',
    rows: [
      { label: 'Revize elektroinstalace', value: 'Dle rozsahu' },
      { label: 'Revize hromosvodů a strojů', value: 'Dle rozsahu' },
    ],
  },
  {
    title: 'Zakázky na míru',
    lead: {
      label: 'Elektroinstalace bytu nebo domu',
      price: 'Po domluvě',
      unit: 'podle velikosti a rozsahu',
    },
    note: 'Cenu domluvíme telefonicky nebo e-mailem, podle toho, co je potřeba udělat.',
    rows: [
      { label: 'Výměna elektroměrového rozvaděče', value: 'Po domluvě' },
      { label: 'Přípojka ČEZ a pilíř', value: 'Po domluvě' },
    ],
  },
];

export const nav = [
  { href: '#o-mne', label: 'O mně' },
  { href: '#sluzby', label: 'Služby' },
  { href: '#cenik', label: 'Ceník' },
  { href: '#revize', label: 'Revize' },
  { href: '#prace', label: 'Naše práce' },
  { href: '#galerie', label: 'Fotogalerie' },
  { href: '#kontakt', label: 'Kontakt' },
];
