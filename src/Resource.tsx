import { Events } from "./Events";
import { PanelGallery } from "./PanelGallery";
import { Examples } from "./Examples";
import { topics, articles, related } from "./articles";
import { useI18n } from "./i18n";
import { PAGE_PATH, type SubPage } from "./pages";
import { projects } from "./data/projects";
import { Pricing } from "./Pricing";
import { rates, rateLabel } from "./prices";
import { Guide } from "./Guide";

export const resources = {
    ...articles,
    events: {
        pl: [
            "System do obsługi zlotów i wystaw samochodowych",
            "Zbieraj zgłoszenia aut ze zdjęciami i obsługuj je w panelu organizatora. Wybierz zakres od prostych zapisów po kontrolę wjazdu telefonem bez internetu.",
        ],
        en: [
            "Event management for car meets and motor shows",
            "Collect vehicle applications with photos and review them in one place. Choose from simple registration to offline QR entry checks on phones.",
        ],
    },
    website: {
        pl: [
            "Strony internetowe dla firm w Elblągu",
            "Prowadzisz warsztat, gabinet lub firmę usługową? Zaprojektuję stronę, na której klient sprawdzi zakres usług, znajdzie dojazd i zadzwoni z telefonu.",
            "Przykładowy układ strony warsztatu",
            "Na pierwszym ekranie pokazujemy, jakie auta serwisujesz, godziny otwarcia i przycisk telefonu. Dalej klient wybiera usługę, ogląda zdjęcia napraw i otwiera trasę do warsztatu.",
            "Co przygotować do wyceny?",
            "Podaj obszar działania i listę usług. Napisz, czy chcesz samodzielnie aktualizować ofertę. Jeżeli masz już stronę, dołącz adres. Sprawdzimy, które treści warto zachować.",
        ],
        en: [
            "Business websites in Elbląg",
            "I build mobile-friendly sites that help local customers find your services, get directions and call you.",
            "Example layout for a garage",
            "Start with makes serviced, opening hours and a call button. Follow with service details, photos of repairs and directions.",
            "For a quote",
            "Send your service area, services and existing URL. Tell me if you need to edit content yourself.",
        ],
    },
    landing: {
        pl: [
            "Landing page do kampanii i zapisów",
            "Jedna strona prowadzi do konkretnego działania, na przykład zapisu na wydarzenie lub umówienia konsultacji.",
            "Od reklamy do zgłoszenia",
            "Powtarzamy obietnicę reklamy, pokazujemy termin i warunki udziału. Formularz zbiera tylko informacje potrzebne do obsługi zgłoszenia. Na końcu uczestnik otrzymuje potwierdzenie.",
            "Co ustalamy przed startem?",
            "Podaj datę kampanii, skąd przyjdą odwiedzający i gdzie mają trafiać zgłoszenia. Jeśli potrzebujesz zdjęć lub akceptacji przez organizatora, uwzględnię to w wycenie.",
        ],
        en: [
            "Landing pages for campaigns and events",
            "Give visitors one clear next step, from booking a call to registering for an event.",
            "From ad to application",
            "Match the ad, explain dates and terms, collect essential details and confirm registration.",
            "Before launch",
            "Send your deadline, audience and where applications should go. Mention file uploads or approval workflows.",
        ],
    },
    shop: {
        pl: [
            "Sklepy internetowe dla małych firm",
            "Pomagam przejść od sprzedaży przez wiadomości do sklepu z katalogiem, płatnościami online i wyborem Paczkomatu.",
            "Jak wygląda zamówienie?",
            "Klient wybiera wariant produktu, dostawę i płatność. W panelu sprawdzasz zamówienie i zmieniasz jego status. W demonstracyjnym sklepie Przytulanki z nitki zobaczysz przykład dla rękodzieła.",
            "Co wpływa na koszt?",
            "Liczba wariantów, import produktów, integracje z magazynem i przewoźnikami. Prześlij przykładowy produkt oraz listę dostaw i płatności. Przed startem przejdziemy przez zamówienie testowe.",
        ],
        en: [
            "Online shops for small businesses",
            "Move from orders in messages to a catalogue, online payments and locker delivery.",
            "Order workflow",
            "Customers choose variants, delivery and payment. Manage orders in your dashboard. See the handmade shop demo below.",
            "Pricing factors",
            "Send a sample product, variants, import needs, payment and delivery options. We’ll test an order before launch.",
        ],
    },
    apps: {
        pl: [
            "Aplikacje dla firm i planowanie produkcji",
            "Jeśli kilka osób poprawia kopie tego samego arkusza, zacznijmy od jednego procesu. Sprawdzimy, gdzie powstają błędy i co można policzyć automatycznie.",
            "Od arkusza do kalkulatora",
            "Ustalamy dane wejściowe, jednostki i reguły obliczeń. Wynik porównujemy z ręcznie sprawdzonym przykładem. Kalkulator normatywu pokazuje, jak przenieść tabele do przeglądarki.",
            "Planowanie pracy maszyn",
            "W prototypie FactoryOps awaria przesuwa kolejne zlecenia na osi czasu. Do wyceny wystarczy opis jednego typowego dnia, liczba użytkowników i zanonimizowany przykład danych.",
        ],
        en: [
            "Business apps and production planning",
            "Start with one spreadsheet workflow. Identify errors, repeated data entry and opportunities to automate.",
            "From spreadsheet to calculator",
            "Define units and rules, then compare the result with a verified example. Explore the calculator below.",
            "Machine scheduling",
            "The FactoryOps prototype shifts jobs after a breakdown. Send user counts, a typical workflow and an anonymised sample.",
        ],
    },
    story: {
        pl: [
            "Street Show – od zgłoszenia auta do wjazdu",
            "Na wydarzeniu motoryzacyjnym na Polsat Plus Arenie Gdańsk organizator potrzebuje listy zgłoszeń, zdjęć aut i możliwości sprawdzania wjazdówek bez stałego internetu.",
            "Przed wydarzeniem",
            "Uczestnik zgłasza auto ze zdjęciami. Organizator przegląda zgłoszenia i podejmuje decyzję w panelu. Może też sam zmieniać treści strony. Galeria pobiera zdjęcia z folderów na Dysku Google.",
            "Na bramie i po wydarzeniu",
            "Obsługa sprawdza kod QR wjazdówki do strefy Select także offline. Po wydarzeniu organizator ma raport wjazdów i opłat oraz porównanie kolejnych edycji.",
        ],
        en: [
            "Street Show – from application to entry",
            "A motoring event at Polsat Plus Arena Gdańsk needed photo applications and entry checks without reliable internet.",
            "Before the event",
            "Drivers submit photos. Organisers review applications and edit content in one panel. Gallery photos come from Google Drive.",
            "At the gate and afterwards",
            "Staff check Select entry QR codes offline. Reports show entries, fees and comparisons across editions.",
        ],
    },
    pricing: {
        pl: [
            "Ile kosztuje strona internetowa?",
            "Wycena jest bezpłatna. Przed rozpoczęciem prac poznasz zakres, cenę i termin. Żeby porównać oferty, oddziel wykonanie strony od wydatków na jej utrzymanie.",
            "Jednorazowy koszt wykonania",
            "Wizytówka z mapą i telefonem wymaga mniej pracy niż strona z rezerwacjami. W sklepie dodatkowo liczą się warianty, migracja produktów, płatności i dostawy. Termin zależy też od gotowości tekstów i zdjęć.",
            "Co będzie wracać co roku?",
            "Sprawdź odnowienie domeny, hostingu, poczty i licencji po promocji. Dodaj uzgodnioną opiekę i ewentualne prowizje od sprzedaży. Porównaj łączny koszt pierwszego i drugiego roku.",
            "Przykładowe zapytanie",
            "Prowadzę salon w Elblągu. Chcę pokazać pięć usług, zdjęcia i cennik, który zmienię samodzielnie. Mam domenę i logo. Czy zdążymy przed otwarciem za miesiąc?",
        ],
        en: [
            "How much does a website cost?",
            "Get a free quote covering scope, cost and timing before work begins.",
            "One-off costs",
            "Booking, product migration, variants and integrations affect the quote. Content readiness affects timing.",
            "Recurring costs",
            "Compare domain, hosting, email and licence renewals, support and transaction fees across two years.",
            "Sample enquiry",
            "My salon needs five services, photos and an editable price list. I have a domain and logo. Can we launch next month?",
        ],
    },
    guide: {
        pl: [
            "Poradnik klienta",
            "Przygotuj domenę, hosting i materiały do publikacji. Wybierz wariant ustalony przy wycenie. Jeśli dopiero porównujesz oferty, wstrzymaj się z zakupami.",
        ],
        en: [
            "Client launch guide",
            "Prepare your domain, hosting and content. Use the option agreed in your quote. Wait for project confirmation before buying.",
        ],
    },
};

export function Resource({ page }: { page: SubPage }) {
    const { root, lang } = useI18n();
    const pl = lang === "pl";
    const [title, lead, ...parts] = resources[page as keyof typeof resources][lang];
    const home = root + (pl ? "" : "en/");
    const destination = related[page as keyof typeof related];
    const service = page === "story" ? "events" : page;
    const samples = projects.filter((p) =>
        page === "apps"
            ? ["calculator", "factoryops"].includes(p.slug)
            : page === "shop"
              ? p.slug === "przytulanki"
              : page === "story" && p.slug === "streetshow",
    );
    return (
        <article className="container subpage resource">
            <a className="more" href={home}>
                {pl ? "← Strona główna" : "← Home"}
            </a>
            <h1 className="page-title">{title}</h1>
            <p className="intro">{lead}</p>
            {page === "events" && <Events />}
            {(page === "story" || page === "pricing") && (
                <p>
                    <a className="more" href={root + PAGE_PATH.events[lang]}>
                        {pl
                            ? "Organizujesz zlot? Zobacz pakiety i koszty obsługi wydarzenia"
                            : "Planning a car meet? Compare event packages and costs"}{" "}
                        →
                    </a>
                </p>
            )}
            {page === "pricing" && <Pricing />}
            {page in rates && (
                <p className="rate">
                    {rateLabel(page as keyof typeof rates, lang)} ·{" "}
                    <a className="more" href={root + PAGE_PATH.pricing[lang] + "?service=" + page}>
                        {pl ? "Oblicz koszt pierwszego roku" : "Estimate first-year cost"}
                    </a>
                </p>
            )}
            {page === "story" && (
                <>
                    <div className="rates">
                        <div>
                            <strong>22</strong>
                            {pl ? "zgłoszenia aut" : "vehicle applications"}
                        </div>
                        <div>
                            <strong>3</strong>
                            {pl ? "osoby korzystające z panelu, w tym ja" : "dashboard users, including me"}
                        </div>
                    </div>
                    <p>
                        {pl
                            ? "Stan na 16 grudnia 2026 r. Samodzielnie zaprojektowałem i wykonałem system, korzystając ze wsparcia AI."
                            : "As of 16 December 2026. I designed and built the system myself with AI assistance."}
                    </p>
                </>
            )}
            {parts.map((part, i) => (i % 2 ? <p key={i}>{part}</p> : <h2 key={i}>{part}</h2>))}
            {page === "story" && <PanelGallery />}
            {page === "website" && <Examples />}
            {page === "guide" && <Guide />}
            {samples.map((p) => (
                <a key={p.slug} href={p.live} className="more sample">
                    <img src={root + p.image} loading="lazy" alt={p.name} />
                    {p.name} · {p.note?.[lang] || (pl ? "Zobacz stronę" : "Visit site")} ↗
                </a>
            ))}
            {page === "landing" && (
                <a className="more" href={root + PAGE_PATH.story[lang]}>
                    Street Show →
                </a>
            )}
            {destination && (
                <p>
                    <a className="more" href={root + PAGE_PATH[destination][lang]}>
                        {resources[destination][lang][0]} →
                    </a>
                </p>
            )}
            {page === "library" ? (
                <nav className="reading">
                    {topics.map((key) => (
                        <a key={key} className="more" href={root + PAGE_PATH[key][lang]}>
                            {articles[key][lang][0]} →
                        </a>
                    ))}
                </nav>
            ) : (
                <a className="more" href={root + PAGE_PATH.library[lang]}>
                    {pl ? "Baza wiedzy" : "Resources"} →
                </a>
            )}
            <div className="next">
                <a
                    className="btn btn-primary"
                    href={home + (page in articles || ["guide", "pricing"].includes(page) ? "" : "?service=" + service) + "#contact"}
                >
                    {pl ? "Poproś o bezpłatną wycenę" : "Request a free quote"}
                </a>
                {page !== "guide" && page !== "events" && (
                    <a
                        className="more"
                        href={
                            root +
                            PAGE_PATH.guide[lang] +
                            "?project=" +
                            (page === "shop" ? "shop" : page === "apps" ? "app" : page === "story" ? "events" : "site")
                        }
                    >
                        {pl ? "Poradnik klienta" : "Client guide"}
                    </a>
                )}
                {page !== "pricing" && (
                    <a className="more" href={root + PAGE_PATH.pricing[lang]}>
                        {pl ? "Koszty i terminy" : "Costs and timing"}
                    </a>
                )}
            </div>
        </article>
    );
}
