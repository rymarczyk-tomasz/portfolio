// Treść polityki prywatności (polityka-prywatnosci.html i en/privacy-policy.html, bez JavaScriptu).
// Po zmianie sposobu przetwarzania danych (hosting, formularz, poczta, czcionki, statystyki) zaktualizuj treść i datę w `updated`.
import { CITY, EMAIL, NAME, PHONE_DISPLAY } from "./config";
import type { Lang } from "./i18n";

/** Adres polityki względem katalogu głównego strony (HTML zapisuje scripts/prerender.mjs). */
export const PRIVACY_PATH = { pl: "polityka-prywatnosci.html", en: "en/privacy-policy.html" } as const;

/** akapit albo lista punktów */
type Block = string | string[];

type Policy = {
    title: string;
    description: string;
    updated: string;
    back: string;
    sections: { title: string; blocks: Block[] }[];
};

export const privacy: Record<Lang, Policy> = {
    pl: {
        title: "Polityka prywatności",
        description: `Jak ${NAME} przetwarza dane osobowe przesłane przez formularz kontaktowy, e-mail i telefon.`,
        updated: "Ostatnia aktualizacja: 3 listopada 2026",
        back: "← Wróć na stronę główną",
        sections: [
            {
                title: "Kto jest administratorem danych",
                blocks: [
                    `Administratorem Twoich danych osobowych jestem ${NAME}, ${CITY}. Prowadzę działalność nierejestrowaną. W sprawach danych osobowych napisz na ${EMAIL} albo zadzwoń: ${PHONE_DISPLAY}.`,
                ],
            },
            {
                title: "Jakie dane zbieram i po co",
                blocks: [
                    [
                        "Formularz kontaktowy: imię, adres e-mail, telefon (opcjonalnie), rodzaj projektu i treść wiadomości. Używam ich, żeby odpowiedzieć na Twoje zapytanie i przygotować wycenę.",
                        "Kontakt e-mailem lub telefonicznie: dane, które sam podasz, w tym samym celu.",
                        "Jeśli zawrzemy umowę: dane potrzebne do jej wykonania i rozliczenia, np. do wystawienia faktury.",
                    ],
                    "Podstawą przetwarzania jest podjęcie działań na Twoje żądanie przed zawarciem umowy i jej wykonanie (art. 6 ust. 1 lit. b RODO), mój prawnie uzasadniony interes, czyli prowadzenie korespondencji (art. 6 ust. 1 lit. f RODO), a przy rozliczeniach obowiązki wynikające z przepisów podatkowych (art. 6 ust. 1 lit. c RODO).",
                    "Podanie danych jest dobrowolne, ale bez adresu e-mail lub numeru telefonu nie będę mógł odpowiedzieć.",
                ],
            },
            {
                title: "Komu przekazuję dane",
                blocks: [
                    "Korzystam z usług zewnętrznych firm, które przetwarzają dane w moim imieniu:",
                    [
                        "Web3Forms: dostarcza wiadomości z formularza na moją skrzynkę e-mail.",
                        "Google (Gmail): skrzynka pocztowa, w której przechowuję korespondencję.",
                        "Hostinger: hosting strony. Serwer zapisuje logi techniczne (adres IP, datę, odwiedzony adres, rodzaj przeglądarki) potrzebne do działania i ochrony strony.",
                        "Google Fonts: czcionki strony są pobierane z serwerów Google, więc Google otrzymuje adres IP Twojego urządzenia.",
                    ],
                    "Część z tych firm może przetwarzać dane poza Europejskim Obszarem Gospodarczym, m.in. w USA. Odbywa się to na podstawie decyzji Komisji Europejskiej (EU-US Data Privacy Framework) lub standardowych klauzul umownych.",
                    "Nie sprzedaję danych i nie przekazuję ich nikomu w celach marketingowych.",
                ],
            },
            {
                title: "Jak długo przechowuję dane",
                blocks: [
                    [
                        "Zapytania, po których nie zawarliśmy umowy: do 12 miesięcy od ostatniego kontaktu.",
                        "Dane związane z umową: przez czas jej realizacji, a potem przez okres wymagany przepisami (np. podatkowymi) lub do przedawnienia ewentualnych roszczeń.",
                        "Logi serwera: przez krótki okres ustalony przez dostawcę hostingu.",
                    ],
                ],
            },
            {
                title: "Twoje prawa",
                blocks: [
                    `Masz prawo do dostępu do swoich danych, ich sprostowania, usunięcia, ograniczenia przetwarzania i przeniesienia, a także do sprzeciwu wobec przetwarzania opartego na prawnie uzasadnionym interesie. Wystarczy, że napiszesz na ${EMAIL}.`,
                    "Jeśli uważasz, że przetwarzam Twoje dane niezgodnie z prawem, możesz złożyć skargę do Prezesa Urzędu Ochrony Danych Osobowych (ul. Stawki 2, 00-193 Warszawa, uodo.gov.pl).",
                ],
            },
            {
                title: "Pliki cookies i analityka",
                blocks: [
                    "Strona nie używa plików cookies ani narzędzi analitycznych i nie zapisuje niczego w Twojej przeglądarce. Nie podejmuję wobec Ciebie zautomatyzowanych decyzji i nie profiluję Cię.",
                ],
            },
            {
                title: "Zmiany polityki",
                blocks: ["Gdy zmieni się sposób przetwarzania danych, zaktualizuję tę stronę. Data ostatniej zmiany jest podana na górze."],
            },
        ],
    },
    en: {
        title: "Privacy policy",
        description: `How ${NAME} processes personal data sent through the contact form, by email or by phone.`,
        updated: "Last updated: 3 November 2026",
        back: "← Back to the home page",
        sections: [
            {
                title: "Who is the data controller",
                blocks: [
                    `The controller of your personal data is me, ${NAME}, ${CITY}, Poland. I run an unregistered sole-trader activity. For anything related to your data, email ${EMAIL} or call ${PHONE_DISPLAY}.`,
                ],
            },
            {
                title: "What data I collect and why",
                blocks: [
                    [
                        "Contact form: name, email address, phone number (optional), project type and message. I use them to reply to your enquiry and prepare a quote.",
                        "Email or phone contact: the data you choose to share, for the same purpose.",
                        "If we sign an agreement: the data needed to carry it out and settle it, e.g. to issue an invoice.",
                    ],
                    "The legal bases are taking steps at your request before entering into a contract and performing it (Art. 6(1)(b) GDPR), my legitimate interest in handling correspondence (Art. 6(1)(f) GDPR) and, for invoicing, legal obligations under tax law (Art. 6(1)(c) GDPR).",
                    "Providing your data is voluntary, but without an email address or phone number I cannot reply.",
                ],
            },
            {
                title: "Who I share data with",
                blocks: [
                    "I use external providers that process data on my behalf:",
                    [
                        "Web3Forms: delivers contact form messages to my inbox.",
                        "Google (Gmail): the mailbox where I keep correspondence.",
                        "Hostinger: website hosting. The server keeps technical logs (IP address, date, requested address, browser type) needed to run and protect the site.",
                        "Google Fonts: the site's fonts are loaded from Google servers, so Google receives your device's IP address.",
                    ],
                    "Some of these providers may process data outside the European Economic Area, including in the USA, under a European Commission adequacy decision (EU-US Data Privacy Framework) or standard contractual clauses.",
                    "I do not sell your data or share it with anyone for marketing.",
                ],
            },
            {
                title: "How long I keep data",
                blocks: [
                    [
                        "Enquiries that did not lead to an agreement: up to 12 months after our last contact.",
                        "Data related to an agreement: while it is carried out, then for the period required by law (e.g. tax law) or until any claims become time-barred.",
                        "Server logs: for a short period set by the hosting provider.",
                    ],
                ],
            },
            {
                title: "Your rights",
                blocks: [
                    `You have the right to access, rectify and erase your data, to restrict its processing, to data portability and to object to processing based on legitimate interest. Just email ${EMAIL}.`,
                    "If you believe I process your data unlawfully, you can lodge a complaint with the Polish supervisory authority, the President of the Personal Data Protection Office (UODO, ul. Stawki 2, 00-193 Warszawa, uodo.gov.pl).",
                ],
            },
            {
                title: "Cookies and analytics",
                blocks: [
                    "This site does not use cookies or analytics tools and does not store anything in your browser. I do not make automated decisions about you or profile you.",
                ],
            },
            {
                title: "Changes to this policy",
                blocks: ["If the way I process data changes, I will update this page. The date of the last change is shown at the top."],
            },
        ],
    },
};
