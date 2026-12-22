// Cała treść strony w jednym miejscu. Podmień adres, telefon, ceny i zdjęcia.

export const site = {
  name: 'Zapiekarnia',
  tagline: 'Zapiekanki bez ceregieli',
  phoneLabel: '+48 000 000 000',
  phoneHref: 'tel:+48000000000',
  email: 'kontakt@example.com',
  address: 'ul. Przykładowa 1, 00-000 Miasto',
  addressNote: 'Adres do podmiany — wpisz swój',
  hours: ['pon.–czw. 11:00–21:00', 'pt.–sob. 11:00–23:00', 'nd. 12:00–20:00'],
} as const;

export type MenuItem = {
  id: string;
  name: string;
  ingredients: string;
  price: string;
  tag?: string;
};

// Ceny i nazwy są przykładowe — podmień na swoje.
export const menu: MenuItem[] = [
  {
    id: 'klasyk',
    name: 'Klasyk',
    ingredients: 'Bułka, pieczarki, cebula, ser, keczup',
    price: '14 zł',
  },
  {
    id: 'serowa',
    name: 'Serowa',
    ingredients: 'Bułka, ser, ser, ser — i jeszcze trochę sera',
    price: '16 zł',
  },
  {
    id: 'z-cheddarem',
    name: 'Z cheddarem',
    ingredients: 'Bułka, pieczarki, cebula, cheddar, keczup',
    price: '17 zł',
  },
  {
    id: 'hawajska',
    name: 'Hawajska',
    ingredients: 'Bułka, pieczarki, szynka, ananas, ser, sos',
    price: '18 zł',
  },
  {
    id: 'vege',
    name: 'Vege',
    ingredients: 'Bułka, pieczarki, papryka, cebula, ser, majonez czosnkowy',
    price: '16 zł',
  },
  {
    id: 'sos-kaczka',
    name: 'Sos z kaczki',
    ingredients: 'Bułka, pieczarki, cebula, ser, sos z kaczki',
    price: '19 zł',
  },
];

export type Photo = {
  src: string;
  alt: string;
  author: string;
  license: string;
  source: string;
};

// Zdjęcia z Wikimedia Commons; autor i licencja z metadanych pliku (dane z 2026-12-22).
export const photos = {
  hero: {
    src: '/images/zapiekanka-klasyczna.jpg',
    alt: 'Zapiekanka z pieczarkami i roztopionym serem w podłużnej bułce, obok keczup',
    author: 'MichalPL',
    license: 'CC BY-SA 4.0',
    source: 'https://commons.wikimedia.org/wiki/File:Polish_zapiekanka,_June_2021.jpg',
  },
  market: {
    src: '/images/plac-nowy.jpg',
    alt: 'Budki z zapiekankami na placu Nowym w Krakowie, widziane z góry',
    author: 'Kpalion',
    license: 'CC BY-SA 4.0',
    source: 'https://commons.wikimedia.org/wiki/File:Zapiekanki,_Plac_Nowy,_Krak%C3%B3w.jpg',
  },
  close: {
    src: '/images/zapiekanka-z-bliska.jpg',
    alt: 'Zapiekanka widziana z bliska, ze stopionym serem i kawałkami pieczarek',
    author: 'Mariuszjbie',
    license: 'CC BY-SA 3.0',
    source: 'https://commons.wikimedia.org/wiki/File:Zapiekanka_3_(270%C2%B0).jpg',
  },
  war: {
    src: '/images/zapiekanka-warszawa.jpg',
    alt: 'Zapiekanka z pieczarkami i serem w papierku zapiekanym na papierze, ujęcie z boku',
    author: 'Аимаина хикари',
    license: 'CC0',
    source: 'https://commons.wikimedia.org/wiki/File:Zapiekanka_Warszawa.jpg',
  },
} satisfies Record<string, Photo>;
