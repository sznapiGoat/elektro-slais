export const site = {
  name: 'Elektroinstalace Pavel Šlais',
  short: 'Pavel Šlais',
  tagline: 'Elektroinstalace a revize',
  phone: '605 165 434',
  phoneHref: '+420605165434',
  email: 'elektroinstalacepavelslais@gmail.com',
  url: 'https://elektroinstalace-pavel-slais.cz',
} as const;

export type Offer = {
  title: string;
  body: string;
  price: string;
  unit?: string;
};

/** Služby a ceny v jednom seznamu. Čísla jsou z původního ceníku klienta. */
export const offer: Offer[] = [
  {
    title: 'Opravy a údržba',
    body: 'Od výměny zásuvky nebo montáže světla po dohledání poruchy. Zařízení do 1000 V střídavých a 1500 V stejnosměrných.',
    price: '600 Kč',
    unit: 'za započatou hodinu + materiál',
  },
  {
    title: 'Revize spotřebičů',
    body: 'Do 50 kusů 60 Kč za kus, nad 50 kusů podle domluvy.',
    price: '80 Kč',
    unit: 'za kus, do 20 kusů',
  },
  {
    title: 'Revize elektroinstalace, hromosvodů a strojů',
    body: 'Výchozí i pravidelné revize rodinných a bytových domů, provozoven a průmyslových budov.',
    price: 'Dle rozsahu',
  },
  {
    title: 'Elektroinstalace bytů, domů a provozoven',
    body: 'Hrubá instalace, drážkování, tahání kabelů, uzemnění, vystrojení rozvaděče až po revizi.',
    price: 'Po domluvě',
  },
  {
    title: 'Elektroměrové rozvaděče',
    body: 'Výměna i montáž nového elektroměrového rozvaděče včetně navýšení hlavního jističe.',
    price: 'Po domluvě',
  },
  {
    title: 'Přípojky ČEZ a pilíře',
    body: 'Přípojkový pilíř na hranici pozemku, osazení a vše až po připojení k distribuční síti.',
    price: 'Po domluvě',
  },
  {
    title: 'Vysoké napětí',
    body: 'Servis, údržba a kontroly VN, dodávka VN a NN rozvoden, revize trafostanic.',
    price: 'Po domluvě',
  },
];

export const surcharges = [
  { label: 'Pohotovostní výjezd po 18:00', value: '+ 800 Kč' },
  { label: 'Sobota, neděle a svátky', value: '+ 400 Kč' },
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

export const nav = [
  { href: '#sluzby', label: 'Služby a ceny' },
  { href: '#galerie', label: 'Fotogalerie' },
  { href: '#revize', label: 'Revize' },
  { href: '#o-mne', label: 'O mně' },
  { href: '#kontakt', label: 'Kontakt' },
];
