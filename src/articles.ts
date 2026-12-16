export const topics = ["materials", "hosting", "costs"] as const;
export const articles = {
    library: {
        pl: [
            "Baza wiedzy dla małych firm",
            "Zanim zamówisz stronę, sprawdź, co przygotować, jak porównać hosting i ile odłożyć na utrzymanie. Po ustaleniu zakresu przejdź do interaktywnego poradnika.",
        ],
        en: [
            "Small business website guides",
            "Before commissioning a site, gather content, compare hosting and plan recurring costs. Once your scope is agreed, use the interactive launch checklist.",
        ],
    },
    materials: {
        pl: [
            "Jak przygotować materiały do strony firmowej?",
            "Zacznij od jednego zdania o kliencie i czynności, którą ma wykonać. Dla warsztatu może to być telefon z pytaniem o termin wymiany opon.",
            "Przygotuj opis pierwszej usługi",
            "Napisz, komu pomagasz, co obejmuje usługa i co wpływa na cenę. Dodaj odpowiedź na pytanie, które często słyszysz przez telefon. Ten opis posłuży jako wzór dla pozostałych usług.",
            "Uporządkuj zdjęcia",
            "W jednym udostępnionym folderze załóż katalogi z logo, zdjęciami i tekstami. Zachowaj oryginalną rozdzielczość i nazwij pliki według usługi. Wybierz materiały, które możesz publicznie pokazać.",
            "Przed wysłaniem",
            "Sprawdź numer telefonu, adres, obszar działania i godziny pracy. Podaj adres obecnej strony i zaznacz, które treści muszą zostać. Brak zdjęć zgłoś już przy wycenie.",
        ],
        en: [
            "What to prepare for a business website",
            "Identify the customer and the next step. For a garage this could be calling to book a tyre change.",
            "Describe one service",
            "Explain who it helps, what is included and what affects cost. Answer a common customer question and use this as a template.",
            "Organise images",
            "Group original photos, logos and copy in a shared folder. Name images by service and confirm permission to publish.",
            "Before sending",
            "Check phone, address, service area and hours. Include your current URL, priority content and any missing assets.",
        ],
    },
    hosting: {
        pl: [
            "Hosting współdzielony czy VPS dla sklepu i strony?",
            "Najpierw ustal, co musi działać po stronie serwera. Sama liczba podstron lub obecność koszyka nie wystarczy do wyboru pakietu.",
            "Strona wizytówka",
            "Jeśli przeglądarka pobiera gotowe pliki, a formularz obsługuje zewnętrzna usługa, zwykle wystarczy prosty hosting z własną domeną i HTTPS. Sprawdź możliwość przesłania plików i odnowienie poczty.",
            "Sklep z panelem",
            "Poproś wykonawcę o nazwę i wersję środowiska oraz rodzaj bazy danych. Dla WooCommerce porównaj ofertę WordPress i WooCommerce. Przy własnym backendzie sprawdź też zadania w tle i sposób odtworzenia zamówień z kopii.",
            "Kiedy wybrać VPS?",
            "Gdy potrzebujesz własnych usług systemowych lub konfiguracji niedostępnej w gotowym planie, dolicz czas administratora. Ustal na piśmie, kto aktualizuje system, reaguje na awarie i testuje odzyskiwanie danych. Porównaj tę sumę z ofertą zarządzaną.",
        ],
        en: [
            "Shared hosting or VPS for your website?",
            "Start with server requirements. Page count and a shopping cart alone cannot determine a plan.",
            "Static websites",
            "A custom domain, HTTPS and file uploads are usually enough when forms use an external service. Check mailbox renewal fees.",
            "Online shops",
            "Confirm runtime, database, background jobs and order recovery. Compare WordPress and WooCommerce plans if using that platform.",
            "When to choose VPS",
            "Custom system services may justify a VPS. Agree who handles patches, outages and restore tests. Include administration when comparing managed plans.",
        ],
    },
    costs: {
        pl: [
            "Ile kosztuje utrzymanie strony przez rok?",
            "Policz dwa lata oddzielnie. Cena promocyjna bywa podana za miesiąc, choć przy zakupie trzeba opłacić cały okres z góry.",
            "Zapisz daty i kwoty odnowień",
            "Wypisz domenę, hosting, skrzynki i licencje. Obok każdej pozycji zapisz kwotę do zapłaty dziś, długość pierwszego okresu i cenę kolejnego. Nie doliczaj ponownie domeny, jeśli jest już w pakiecie.",
            "Przykład dla firmy usługowej",
            "Strona od 2200 zł i dwanaście miesięcy opieki po 150 zł dają łącznie od 4000 zł za pierwszy rok pracy wykonawcy. W drugim roku przy tej samej stawce sama opieka to 1800 zł. Do obu kwot dodaj należne opłaty dostawców.",
            "Co zmienia sklep?",
            "Rozdziel opłaty stałe od prowizji. Przygotuj przykładową liczbę zamówień i miesięczną sprzedaż. Porównaj opłatę za transakcję i procent od obrotu z ofert operatorów.",
        ],
        en: [
            "How much does a website cost to run each year?",
            "Compare two separate years. A monthly advertised rate may require a longer upfront commitment.",
            "List renewals",
            "Note domains, hosting, mailboxes and licences. Record the upfront total, term and renewal price. Avoid counting bundled services twice.",
            "Business site example",
            "PLN 2200 plus twelve months at PLN 150 starts at PLN 4000 in year one. Maintenance alone at that rate costs PLN 1800 in year two. Add provider fees separately.",
            "Shop costs",
            "Separate fixed costs and commissions. Compare per-order and percentage fees using your estimated sales volume.",
        ],
    },
};
