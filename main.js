// Treść w dwóch językach — edytuj teksty tutaj, a nie w HTML.
const STRINGS = {
  pl: {
    "meta.title": "Marek Nowak — programista",
    "meta.desc":
      "Projektuję i piszę aplikacje webowe: TypeScript, Node, Postgres. Dostępny od lutego 2027.",
    skip: "Przejdź do treści",
    "nav.about": "O mnie",
    "nav.work": "Projekty",
    "nav.stack": "Stack",
    "nav.contact": "Kontakt",
    "hero.status": "Dostępny od lutego 2027 · zdalnie / Kraków",
    "hero.title": "Backend, który da się utrzymać. Front, który da się używać.",
    "hero.lead":
      "Jestem Marek — programista od siedmiu lat. Biorę odpowiedzialność za całą ścieżkę: model danych, API, wdrożenie i to, co użytkownik faktycznie klika.",
    "hero.ctaMail": "Napisz do mnie",
    "hero.ctaWork": "Zobacz projekty",
    "facts.years": "Lata doświadczenia",
    "facts.projects": "Wdrożone projekty",
    "facts.team": "Rozmiar zespołu",
    "about.title": "O mnie",
    "about.p1":
      "Zaczynałem od skryptów automatyzujących pracę w małej firmie logistycznej. Dziś projektuję systemy, w których jeden zespół odpowiada za całość: schemat bazy, API, panel i wdrożenie.",
    "about.p2":
      "Lubię problemy, w których da się policzyć efekt — czas odpowiedzi, koszt zapytania, liczbę kroków w formularzu. Reszta to dyscyplina: małe zmiany, testy na granicy modułów i logi, które coś mówią.",
    "about.now": "Czym zajmuję się teraz",
    "about.p3":
      "Pracuję nad migracją platformy danych klienta z MongoDB do PostgreSQL, w zespole czterech osób. Poza pracą prowadzę małe narzędzie open source do monitorowania jobów cron.",
    "work.title": "Wybrane projekty",
    "work.p1.role": "Tech lead",
    "work.p1.title": "Migracja danych do PostgreSQL",
    "work.p1.desc":
      "Przeniesienie 40 mln dokumentów do relacyjnego modelu bez przerwy w działaniu. Dwukierunkowa replikacja, potem przełączenie ruchu.",
    "work.p1.result":
      "Wynik: brak przestoju, zapytania raportowe 9× szybsze, koszty bazy −35%.",
    "work.p2.role": "Programista",
    "work.p2.title": "Panel dla wypożyczalni sprzętu",
    "work.p2.desc":
      "Rezerwacje, harmonogramy i umowy dla 60 oddziałów. Wcześniej papier i trzy arkusze.",
    "work.p2.result":
      "Wynik: rezerwacja w 4 krokach zamiast 11, mniej telefonów do biura o połowę.",
    "work.p3.role": "Projekt open source",
    "work.p3.title": "Cronwatch — monitoring jobów",
    "work.p3.desc":
      "Małe CLI + endpoint do wysyłania pingów z harmonogramów cron. Alert, gdy job milczy, zanim ktoś zauważy to w danych.",
    "work.p3.result":
      "Wynik: 1,2 tys. gwiazdek, używane m.in. przez dwa banki i jeden uniwersytet.",
    "work.note":
      "Nie wszystko można pokazać publicznie. Kilka projektów opiszę na rozmowie — kod mam w repozytorium prywatnym.",
    "stack.title": "Stack",
    "stack.lang": "Języki",
    "stack.back": "Backend",
    "stack.front": "Frontend",
    "stack.ops": "Infrastruktura",
    "stack.test": "Testy",
    "contact.title": "Kontakt",
    "contact.lead":
      "Szukasz osoby do projektu, zespołu albo konsultacji? Napisz dwa zdania o tym, co budujecie — odpowiadam w ciągu jednego dnia roboczego.",
    "contact.copy": "Kopiuj",
    "foot.rights": "© 2026 Marek Nowak",
    "foot.role": "programista",
    "foot.built": "HTML, CSS i trochę JS. Bez frameworka.",
    "foot.top": "Do góry ↑",
    "lang.btn": "Przełącz na angielski",
    menu: "Menu",
    copied: "Skopiowano adres e-mail.",
    copyFailed: "Nie udało się skopiować — zaznacz adres ręcznie.",
  },
  en: {
    "meta.title": "Marek Nowak — software engineer",
    "meta.desc":
      "I design and build web applications: TypeScript, Node, Postgres. Available from February 2027.",
    skip: "Skip to content",
    "nav.about": "About",
    "nav.work": "Work",
    "nav.stack": "Stack",
    "nav.contact": "Contact",
    "hero.status": "Available from February 2027 · remote / Kraków",
    "hero.title": "Backends that stay maintainable. Frontends that stay usable.",
    "hero.lead":
      "I'm Marek, a software engineer with seven years of experience. I own the whole path: data model, API, deployment, and the thing the user actually clicks.",
    "hero.ctaMail": "Email me",
    "hero.ctaWork": "See the work",
    "facts.years": "Years of experience",
    "facts.projects": "Shipped projects",
    "facts.team": "Typical team size",
    "about.title": "About",
    "about.p1":
      "I started out writing scripts that automated the work of a small logistics company. Today I design systems where one team is responsible for everything: database schema, API, admin panel and deployment.",
    "about.p2":
      "I like problems where the outcome can be counted — response time, query cost, number of steps in a form. The rest is discipline: small changes, tests at module boundaries, and logs that say something.",
    "about.now": "What I'm working on now",
    "about.p3":
      "I'm migrating a client's data platform from MongoDB to PostgreSQL in a team of four. Outside work I maintain a small open-source tool for monitoring cron jobs.",
    "work.title": "Selected projects",
    "work.p1.role": "Tech lead",
    "work.p1.title": "Data migration to PostgreSQL",
    "work.p1.desc":
      "Moving 40 million documents to a relational model with no downtime. Two-way replication first, then a traffic switch.",
    "work.p1.result":
      "Result: zero downtime, reporting queries 9× faster, database costs down 35%.",
    "work.p2.role": "Engineer",
    "work.p2.title": "Equipment rental admin panel",
    "work.p2.desc":
      "Bookings, schedules and contracts for 60 branches. Previously paper and three spreadsheets.",
    "work.p2.result":
      "Result: a booking in 4 steps instead of 11, office calls cut in half.",
    "work.p3.role": "Open source",
    "work.p3.title": "Cronwatch — cron job monitoring",
    "work.p3.desc":
      "A small CLI plus an endpoint that accepts pings from cron schedules. Alerts when a job goes silent, before anyone notices in the data.",
    "work.p3.result":
      "Result: 1.2k stars, used by two banks and a university, among others.",
    "work.note":
      "Not everything can be shown publicly. I'll walk through a few more projects in an interview — that code lives in a private repo.",
    "stack.title": "Stack",
    "stack.lang": "Languages",
    "stack.back": "Backend",
    "stack.front": "Frontend",
    "stack.ops": "Infrastructure",
    "stack.test": "Testing",
    "contact.title": "Contact",
    "contact.lead":
      "Looking for someone for a project, a team, or a consultation? Send two sentences about what you're building — I reply within one working day.",
    "contact.copy": "Copy",
    "foot.rights": "© 2026 Marek Nowak",
    "foot.role": "software engineer",
    "foot.built": "HTML, CSS and a little JS. No framework.",
    "foot.top": "Back to top ↑",
    "lang.btn": "Switch to Polish",
    menu: "Menu",
    copied: "Email address copied.",
    copyFailed: "Couldn't copy — please select the address manually.",
  },
};

const STORAGE_KEY = "site-lang";
const nodes = document.querySelectorAll("[data-i18n]");
const html = document.documentElement;

// Na start: zapamiętany wybór, inaczej język przeglądarki, domyślnie polski.
function initialLang() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved === "pl" || saved === "en") return saved;
  return /^en\b/i.test(navigator.language || "") ? "en" : "pl";
}

function applyLang(lang) {
  const dict = STRINGS[lang];
  if (!dict) return;

  nodes.forEach((el) => {
    const text = dict[el.dataset.i18n];
    if (typeof text !== "string") return;
    el.textContent = text;
  });

  html.lang = lang;
  document.title = dict["meta.title"];
  const desc = document.querySelector('meta[name="description"]');
  if (desc) desc.setAttribute("content", dict["meta.desc"]);

  const toggle = document.getElementById("lang-toggle");
  if (toggle) {
    toggle.setAttribute("aria-label", dict["lang.btn"]);
    toggle.querySelector(".lang__cur").textContent = lang.toUpperCase();
    toggle.querySelector(".lang__alt").textContent = lang === "pl" ? "EN" : "PL";
  }

  document.dispatchEvent(new CustomEvent("langchange", { detail: { lang, dict } }));
}

applyLang(initialLang());

document.getElementById("lang-toggle")?.addEventListener("click", () => {
  const next = html.lang === "pl" ? "en" : "pl";
  try {
    localStorage.setItem(STORAGE_KEY, next);
  } catch {
    // prywatny tryb przeglądarki — język działa, tylko nie zostaje zapamiętany
  }
  applyLang(next);
});

// ---------- menu mobilne ----------
const menuBtn = document.getElementById("menu-btn");
const nav = document.getElementById("nav");

function setMenu(open) {
  if (!menuBtn || !nav) return;
  menuBtn.setAttribute("aria-expanded", String(open));
  nav.classList.toggle("is-open", open);
}

menuBtn?.addEventListener("click", () => {
  setMenu(menuBtn.getAttribute("aria-expanded") !== "true");
});

nav?.addEventListener("click", (event) => {
  if (event.target.closest("a")) setMenu(false);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setMenu(false);
});

// ---------- aktywna pozycja w nawigacji ----------
const sections = [...document.querySelectorAll("main section[id]")];
const navLinks = [...document.querySelectorAll(".nav a[href^='#']")];

if ("IntersectionObserver" in window && navLinks.length) {
  const byId = new Map(navLinks.map((a) => [a.getAttribute("href").slice(1), a]));
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const link = byId.get(entry.target.id);
        if (!link) return;
        if (entry.isIntersecting) {
          navLinks.forEach((a) => a.removeAttribute("aria-current"));
          link.setAttribute("aria-current", "true");
        }
      });
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );
  sections.forEach((s) => observer.observe(s));
}

// ---------- kopiowanie adresu e-mail ----------
const copyBtn = document.getElementById("copy-mail");
const copyStatus = document.getElementById("copy-status");
let copyTimer;

function say(message) {
  if (!copyStatus) return;
  copyStatus.textContent = message;
  clearTimeout(copyTimer);
  copyTimer = setTimeout(() => {
    copyStatus.textContent = "";
  }, 4000);
}

copyBtn?.addEventListener("click", async () => {
  const email = copyBtn.dataset.email;
  const dict = STRINGS[html.lang] || STRINGS.pl;
  try {
    await navigator.clipboard.writeText(email);
    say(dict.copied);
  } catch {
    say(dict.copyFailed);
  }
});
