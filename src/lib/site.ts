// Wszystkie dane budki w jednym miejscu. Podmień wartości na prawdziwe,
// zanim cokolwiek opublikujesz. Pola oznaczone TODO nie zostały podane przez właściciela.
export type HoursRow = {
  label: string;
  /** Numery dni wg Date.getDay(): 0 = niedziela, 1 = poniedziałek, ... 6 = sobota. */
  days: number[];
  open: string;
  close: string;
};

export const site = {
  name: 'Budka z zapiekankami', // TODO: prawdziwa nazwa
  tagline: 'Zapiekanki z grilla, na miejscu i na wynos', // TODO: zdanie o budce swoimi słowami
  // TODO: jedno zdanie dla wyszukiwarki (ok. 155 znaków). Bez zmyślonych faktów.
  metaDescription:
    'Budka z zapiekankami z grilla: menu, godziny otwarcia, dojazd i telefon. Na miejscu i na wynos.',
  address: {
    street: 'ul. Przykładowa 12', // TODO
    city: '00-000 Miasto', // TODO
    note: 'Przy skwerze, obok przystanku', // TODO
  },
  hours: [
    { label: 'Poniedziałek – piątek', days: [1, 2, 3, 4, 5], open: '11:00', close: '21:00' }, // TODO
    { label: 'Sobota', days: [6], open: '12:00', close: '22:00' }, // TODO
    { label: 'Niedziela', days: [0], open: '12:00', close: '20:00' }, // TODO
  ] satisfies HoursRow[],
  phone: '+48 000 000 000', // TODO: prawdziwy numer
  email: 'kontakt@przyklad.pl', // TODO: prawdziwy adres
  mapsUrl: 'https://maps.google.com/?q=ul.+Przykładowa+12', // TODO: link do wyznaczania trasy

  // Menu i ceny są przykładowe. Podmień na aktualny cennik.
  menu: [
    { name: 'Zapiekanka klasyczna', desc: 'Bagietka z pieca, ser, pieczarki, sos', price: '12 zł' },
    { name: 'Zapiekanka z szynką', desc: 'Klasyczna z szynką i dodatkową warstwą sera', price: '15 zł' },
    { name: 'Zapiekanka ostra', desc: 'Klasyczna z papryczką i sosem czosnkowym', price: '14 zł' },
  ],
};

export const nav = [
  { href: '#menu', label: 'Menu' },
  { href: '#godziny', label: 'Godziny' },
  { href: '#dojazd', label: 'Dojazd' },
  { href: '#kontakt', label: 'Kontakt' },
];

export const phoneHref = `tel:${site.phone.replace(/[^\d+]/g, '')}`;

/** Wiersz godzin dla danego dnia (0 = niedziela). */
export function hoursForDay(day: number): HoursRow | undefined {
  return site.hours.find((row) => row.days.includes(day));
}
