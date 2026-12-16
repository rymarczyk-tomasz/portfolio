# Widoczność w wyszukiwarce

| Potrzeba użytkownika | Strona docelowa |
| --- | --- |
| Tworzenie stron internetowych w Elblągu | /strony-internetowe-elblag/ |
| Sklep dla firmy | /sklepy-internetowe/ |
| Strona kampanii | /landing-page/ |
| Aplikacja dla firmy | /aplikacje-dla-firm/ |
| Obsługa zgłoszeń na zlot | /system-obslugi-wydarzen/ |
| Koszt strony | /wycena/ |

Adresy PL i EN definiuje src/pages.ts. Sprawdź metadane w src/entry-server.tsx oraz generowanie mapy w scripts/prerender.mjs. Dla każdej nowej strony zapewnij link wewnętrzny, własny tytuł, opis, jeden H1, canonical i wzajemne odnośniki hreflang. Zachowaj przekierowania dawnych adresów w public/.htaccess.

Po publikacji sprawdź https://tomaszrymarczyk.pl/sitemap.xml i test opublikowanego adresu w Search Console. Przy wykluczeniu zapisz przyczynę, datę ostatniego skanowania i kanoniczny adres Google, jeśli dostępny. Rozdzielaj wykrycie, skanowanie i indeksowanie.
