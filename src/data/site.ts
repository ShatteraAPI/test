// Cała treść strony w jednym miejscu. Podmień adres, telefon, ceny i zdjęcia
// — nic poza tym plikiem nie wymaga zmian przy codziennej aktualizacji.

export const site = {
  name: 'Zapiekarnia',
  tagline: 'Budka z zapiekankami',

  // PODMIEŃ: dane kontaktowe
  phone: '+48 000 000 000',
  phoneHref: 'tel:+48000000000',
  email: 'kontakt@example.com',
  address: 'ul. Przykładowa 1, 00-000 Miasto',
  addressNote: 'Przy targu, po prawej stronie od głównego wejścia',
  mapsUrl: 'https://www.google.com/maps',

  // PODMIEŃ: godziny otwarcia
  hours: [
    { days: 'pon.–czw.', time: '11:00–21:00' },
    { days: 'pt.–sob.', time: '11:00–23:00' },
    { days: 'niedziela', time: '12:00–20:00' },
  ],

  orderCta: 'Zamów telefonicznie',
  menuCta: 'Zobacz menu',
} as const;

export type MenuItem = {
  id: string;
  name: string;
  ingredients: string;
  price: string;
};

// PODMIEŃ: nazwy, skład i ceny. Ceny są przykładowe.
export const menu: MenuItem[] = [
  {
    id: 'klasyczna',
    name: 'Klasyczna',
    ingredients: 'Bułka, pieczarki, cebula, ser, keczup',
    price: '14 zł',
  },
  {
    id: 'serowa',
    name: 'Serowa',
    ingredients: 'Bułka, ser podwójnie, masło ziołowe',
    price: '16 zł',
  },
  {
    id: 'z-cheddarem',
    name: 'Z cheddarem',
    ingredients: 'Bułka, pieczarki, cebula, cheddar, keczup',
    price: '17 zł',
  },
  {
    id: 'z-szynka',
    name: 'Z szynką i ananasem',
    ingredients: 'Bułka, pieczarki, szynka, ananas, ser, sos',
    price: '18 zł',
  },
  {
    id: 'wegetarianska',
    name: 'Wegetariańska',
    ingredients: 'Bułka, pieczarki, papryka, cebula, ser, sos czosnkowy',
    price: '16 zł',
  },
  {
    id: 'sos-z-kaczki',
    name: 'Z sosem z kaczki',
    ingredients: 'Bułka, pieczarki, cebula, ser, sos z kaczki',
    price: '19 zł',
  },
];

// PODMIEŃ: jeśli u siebie wydajesz dodatki, dopisz je tutaj.
export const extras = 'Sos czosnkowy, keczup, ostre — po 1 zł.';

// Sekcja „Jak robimy”. Trzy kroki, bez marketingowego zadęcia.
export const steps = [
  {
    title: 'Bułka z pieca',
    text: 'Podłużna, wypiekana u piekarza po sąsiedzku. Rozkrojona, nie przecięta na pół.',
  },
  {
    title: 'Pieczarki i ser',
    text: 'Pieczarki duszone na patelni z cebulą, na to ser, który ma się ciągnąć.',
  },
  {
    title: 'Osiem minut w piecu',
    text: 'Do zrumienienia. Wychodzi na papierze, gorąca, z keczupem albo sosem.',
  },
];

export type Photo = {
  src: string;
  alt: string;
  width: number;
  height: number;
  author: string;
  license: string;
  licenseUrl: string;
  source: string;
};

// Zdjęcia z Wikimedia Commons, użyte na licencji podanej obok autora.
// Aby użyć własnych zdjęć: wrzuć pliki do public/images/ i podmień `src`
// na '/images/nazwa-pliku.jpg' (wtedy podpis autora w stopce możesz usunąć).
export const photos = {
  hero: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/21/Polish_zapiekanka%2C_June_2021.jpg/1600px-Polish_zapiekanka%2C_June_2021.jpg',
    alt: 'Zapiekanka w podłużnej bułce, z pieczarkami i roztopionym serem',
    width: 1600,
    height: 900,
    author: 'MichalPL',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    source: 'https://commons.wikimedia.org/wiki/File:Polish_zapiekanka,_June_2021.jpg',
  },
  closeUp: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d1/Zapiekanka_3_%28270%C2%B0%29.jpg/1200px-Zapiekanka_3_%28270%C2%B0%29.jpg',
    alt: 'Zapiekanka z bliska: stopiony ser i kawałki pieczarek na bułce',
    width: 1200,
    height: 577,
    author: 'Mariuszjbie',
    license: 'CC BY-SA 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
    source: 'https://commons.wikimedia.org/wiki/File:Zapiekanka_3_(270%C2%B0).jpg',
  },
  stall: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/fd/Zapiekanki%2C_Plac_Nowy%2C_Krak%C3%B3w.jpg/1600px-Zapiekanki%2C_Plac_Nowy%2C_Krak%C3%B3w.jpg',
    alt: 'Rząd budek z zapiekankami, widziany z góry',
    width: 1600,
    height: 1000,
    author: 'Kpalion',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    source: 'https://commons.wikimedia.org/wiki/File:Zapiekanki,_Plac_Nowy,_Krak%C3%B3w.jpg',
  },
} satisfies Record<string, Photo>;
