# Portfolio — Tomasz Rymarczyk

React 19 + TypeScript + Vite. Portfolio z podstronami usług, realizacji i poradnikiem z przełącznikiem PL/EN.

```bash
npm install
npm run dev       # podgląd na http://localhost:5173
npm run build     # gotowa strona w folderze dist/
```

## Gdzie co zmieniać

| Plik | Zawartość |
|---|---|
| `src/i18n.tsx` | wszystkie teksty PL i EN (usługi, kroki współpracy, FAQ, pola formularza) |
| `src/data/projects.ts` | realizacje (dla kogo / zadanie / co zrobiłem, PL/EN, tagi, linki) i lista technologii |
| `src/config.ts` | e-mail, telefon, miasto, GitHub, LinkedIn |
| `src/pages.ts` | adresy podstron (`about/`, `contact/`, `privacy-policy.html` i ich wersje w `en/`); angielskie słowa w adresach są celowe, po nich agenty AI rozpoznają te strony |
| `src/privacy.ts` | polityka prywatności PL/EN; po zmianie hostingu, formularza, poczty, czcionek albo dodaniu statystyk zaktualizuj treść i datę |
| `public/.htaccess` | Hostinger: strona 404, HTTPS bez www, Markdown (`llms.txt`) dla agentów AI, cache plików z `assets/` |
| `scripts/og-image.mjs` | grafika podglądu linku; po zmianie: `node scripts/og-image.mjs` |
| `src/assets/projects/` | zrzuty ekranu projektów (WebP, 960 px; w hero `streetshow-hero.webp`, 1120×980); po dodaniu lub podmianie zrzutu: `node scripts/shots.mjs` (mniejsze wersje do `srcset`) |
| `src/index.css` | wygląd, kolory w `:root` |

## Formularz kontaktowy (Web3Forms)

1. Wejdź na https://web3forms.com, wpisz `kontakt@tomaszrymarczyk.pl` i odbierz klucz z maila.
2. Skopiuj `.env.example` do `.env` i wklej klucz: `VITE_WEB3FORMS_KEY=...`
3. Zbuduj ponownie (`npm run build`). Klucz jest publiczny z założenia, więc może trafić do kodu strony.

Bez klucza przycisk „Wyślij” otwiera program pocztowy odwiedzającego z gotową wiadomością.
Formularz ma ukryte pole-pułapkę na boty (`botcheck`).

## SEO i domena

Meta tagi, Open Graph i dane strukturalne (schema.org `ProfessionalService` i `FAQPage`) powstają dla każdego
języka w `head()` w `src/entry-server.tsx`, a `robots.txt` i `404.html` (z `noindex`) w `scripts/prerender.mjs`.

`llms.txt` (treść strony w Markdownie dla agentów AI) powstaje z tych samych danych w `llms()`, a `robots.txt`
ma `Content-Signal`: wyszukiwarki i odpowiedzi AI tak, trenowanie modeli nie.

Adres strony jest w `src/site.ts` (`SITE_URL = "https://tomaszrymarczyk.pl"`). Dzięki niemu build dodaje `canonical`, `hreflang`, `og:url`, `og:image` (bez pełnego adresu Facebook i Messenger
nie pokażą obrazka), `url` w JSON-LD, `sitemap.xml`, linię `Sitemap:` w `robots.txt` i `<base href>` w `404.html`.
Po wdrożeniu zgłoś sitemapę w Google Search Console.

## Wdrożenie

Po `npm run build` cała strona to statyczne pliki w `dist/` (ścieżki względne, działa też w podkatalogu).
`scripts/prerender.mjs` zapisuje gotowy HTML obu wersji: `dist/index.html` (PL) i `dist/en/index.html` (EN).

- **Hostinger:** hPanel → Menedżer plików → `public_html` → wgraj **zawartość** folderu `dist/`.
  Po zakupie domeny podepnij ją w hPanelu i włącz darmowy SSL.
- **Netlify:** podłącz repo z GitHuba, build command `npm run build`, publish directory `dist`,
  a w *Site settings → Environment variables* dodaj `VITE_WEB3FORMS_KEY`.
- **Mikrus:** skopiuj `dist/` na serwer (`scp -r dist/* ...`) i serwuj przez nginx/Caddy jako pliki statyczne.

## Poradnik klienta i oferta

Po `npm run build` uruchom `npm run preview`. Nowe podstrony korzystają z prerenderingu, więc sprawdzaj je w preview, nie w serwerze deweloperskim.

1. Otwórz `/poradnik/`, wybierz rodzaj projektu oraz zaznacz posiadane usługi.
2. Dla sklepu lub aplikacji ustaw wariant z wyceny. Możesz zostawić „Do ustalenia”.
3. Kliknij „Kopiuj link do wariantu”. Przykład dla sklepu z własną domeną to `/poradnik/?project=shop&plan=managed&domain=1`. Link nie przenosi zaznaczonych kroków ani danych klienta.
4. Do wyceny dołącz konkretny plan, okres, koszty odnowień, parametry bazy i osobę odpowiedzialną za utrzymanie. Przed wysłaniem sprawdź ofertę dostawcy.

Teksty i adresy dostawcy zmienisz w `src/Guide.tsx`. Hostinger jest opcjonalny. Publiczny poradnik nie zawiera kodu polecającego. Instrukcja udostępniania prowadzi bezpośrednio do pomocy. Skrypt `public/guide.js` przechowuje postęp osobno dla typu projektu w tej samej przeglądarce po wybraniu zapisu. Wyłączenie zapisu usuwa wszystkie zapisane warianty.

Opisy usług i metadane pochodzą z `src/Resource.tsx`. Przy zmianie kolejności usług zachowaj zgodność listy offers w `src/pages.ts`, kart usług i pierwszych czterech opcji formularza w `src/i18n.tsx`.

Przed publikacją przetestuj odbiór wiadomości z formularza na docelowym hostingu. Jeśli brak klucza Web3Forms, formularz wyjaśnia, że wysłanie odbywa się w programie pocztowym.

## Cennik i baza wiedzy

Stawki, czas i limity zmian są w `src/prices.ts`. Przy zmianach sprawdź też odpowiedzi FAQ w `src/i18n.tsx` i przykład roczny w `src/articles.ts`. Kalkulator na `/wycena/` sumuje wdrożenie, opcjonalną konfigurację oraz dwanaście miesięcy opieki bez opłat dostawców. Dla aplikacji pokazuje tylko dodatki. Artykuły są dostępne pod `/baza-wiedzy/`. Koncepcje na stronie usługi są fikcyjne. Statystyki Street Show w `src/Resource.tsx` mają datę pomiaru.
