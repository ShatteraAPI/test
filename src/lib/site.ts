// Wszystkie dane podmiotu w jednym miejscu. Podmień wartości na prawdziwe,
// zanim cokolwiek opublikujesz. Pola oznaczone TODO nie zostały podane przez właściciela.
export const site = {
  name: 'Budka z zapiekankami', // TODO: prawdziwa nazwa
  tagline: 'Zapiekanki z grilla, dwa kroki od rynku',
  address: {
    street: 'ul. Przykładowa 12', // TODO
    city: '00-000 Miasto', // TODO
    note: 'Przy skwerze, obok przystanku', // TODO
  },
  hours: [
    { days: 'Poniedziałek – piątek', open: '11:00', close: '21:00' }, // TODO
    { days: 'Sobota', open: '12:00', close: '22:00' }, // TODO
    { days: 'Niedziela', open: '12:00', close: '20:00' }, // TODO
  ],
  phone: '+48 000 000 000', // TODO: prawdziwy numer
  email: 'kontakt@przyklad.pl', // TODO: prawdziwy adres
  mapsUrl: 'https://maps.google.com/?q=ul.+Przykładowa+12', // TODO: link do wyznaczania trasy

  // Menu i ceny są przykładowe. Podmień na aktualny cennik.
  menu: [
    { name: 'Zapiekanka klasyczna', desc: 'Bagietka z pieca, ser, pieczarki, sos z własnej receptury', price: '12 zł' },
    { name: 'Zapiekanka z szynką', desc: 'Klasyczna z szynką i dodatkową warstwą sera', price: '15 zł' },
    { name: 'Zapiekanka ostra', desc: 'Klasyczna z papryczką i sosem czosnkowym', price: '14 zł' },
  ],
};
