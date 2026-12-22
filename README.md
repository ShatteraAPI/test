# Budka z zapiekankami — strona wizytówka

Jednostronicowa witryna dla budki z zapiekankami: menu, godziny otwarcia, dojazd i telefon.
Zbudowana w Astro 7 + TypeScript + Tailwind CSS 4 (Vite), bez wartości zależnych od JS w treści.

## Uruchomienie

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # wynik w dyst/
npm run preview  # podgląd builda
```

## Co trzeba podmienić przed publikacją

Wszystkie dane są w jednym pliku: `src/lib/site.ts`. Pola z komentarzem `TODO` to przykłady,
nie prawdziwe informacje o budce.

| Pole | Co wpisać |
| --- | --- |
| `name`, `tagline` | nazwa budki i jedno zdanie o niej |
| `address.street`, `city`, `note` | adres i wskazówka dojazdu |
| `hours` | dni, godziny otwarcia i zamknięcia (etykiety w `label`, dni wg `Date.getDay()`) |
| `phone`, `email`, `mapsUrl` | telefon, e-mail i link do wyznaczania trasy |
| `menu` | pozycje i ceny z aktualnego cennika |

Zdjęcie budki: wrzuć plik do `public/` (np. `public/budka.jpg`) i w `src/pages/index.astro`
zamień blok `.slot` w `<figure class="hero-slot">` na:

```html
<img src="/budka.jpg" alt="Budka z zapiekankami" width="1200" height="900" />
```

Godziny w tabeli i odznaka „Dziś” liczą się z daty w przeglądarce (bez stref czasowych serwera).
Linki menu w nagłówku i stopce są zapisane jako `#sekcja` w `src/lib/site.ts` i działają z każdej
podstrony (Layout zamienia je na `/#sekcja`), ale sekcje są tylko na stronie głównej.
