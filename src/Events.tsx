import { useI18n } from "./i18n";
import { PAGE_PATH } from "./pages";
import { eventCosts, eventPlans, launchFee } from "./eventPlans";

export function Events() {
    const { lang, root } = useI18n();
    const pl = lang === "pl";
    const t = (a: string, b: string) => (pl ? a : b);
    const money = (n: number) => (pl ? n + " zł" : "PLN " + n);
    const descriptions = [
        t(
            "Strona wydarzenia, edycja treści, formularz zgłoszeń, powiadomienia e-mail i panel z podstawowymi statystykami.",
            "Event website, content editing, application form, email notifications and dashboard with basic statistics.",
        ),
        t(
            "Wszystko ze Start oraz konta uczestników, oceny zgłoszeń, lista rezerwowa, ewidencja przelewów, wejściówki QR, skanowanie offline i raporty.",
            "Start plus participant accounts, application reviews, waiting list, transfer tracking, QR passes, offline check-in and reports.",
        ),
        t(
            "Wszystko ze Standard oraz indywidualne integracje w uzgodnionym zakresie. Przed wyceną omawiamy systemy, które trzeba połączyć.",
            "Standard plus custom integrations within an agreed scope. We review the systems to connect before quoting.",
        ),
    ];
    const questions = [
        [
            t("Czy kupuję kod źródłowy?", "Do I buy the source code?"),
            t(
                "Otrzymujesz licencję na 12 miesięcy dla uzgodnionego wydarzenia. Prawa do oprogramowania zostają u mnie. Zachowujesz własne materiały i domenę.",
                "You receive a 12-month licence for the agreed event. I retain the software rights. You keep your content and domain.",
            ),
        ],
        [
            t("Co obejmuje utrzymanie?", "What does maintenance include?"),
            t(
                "Administruję serwerem, dbam o kopie zapasowe, SSL i aktualizacje bezpieczeństwa oraz usuwam błędy. Limit godzin dotyczy drobnych zmian i nie przechodzi na następny miesiąc. Dodatkowe funkcje wyceniam przed pracą.",
                "I manage the server, backups, SSL, security updates and bug fixes. Monthly edit hours do not roll over. I quote extra features before starting work.",
            ),
        ],
        [
            t("Czy system sprzedaje bilety?", "Does it sell tickets?"),
            t(
                "Nie. Od pakietu Standard możesz śledzić przelewy na własne konto i potwierdzać wpłaty w panelu. Wejściówka QR służy do sprawdzania wjazdu.",
                "No. From Standard, you track transfers to your own account and confirm payments in the dashboard. QR passes are for vehicle entry.",
            ),
        ],
        [
            t("Co jeśli przy bramie zabraknie internetu?", "What if there is no connection at the gate?"),
            t(
                "W Standard i Pro obsługa pobiera wcześniej listę na telefon. Przed otwarciem bramy sprawdzamy skanowanie w trybie offline i przygotowujemy listę do druku. Dyżur w dniu imprezy wymaga osobnego uzgodnienia.",
                "With Standard or Pro, staff download the list in advance. We test offline scans and prepare a printable backup. Event-day support is agreed separately.",
            ),
        ],
        [
            t("Co po zakończeniu sezonu?", "What happens after the season?"),
            t(
                "Przed końcem licencji ustalamy cenę i zakres kolejnego okresu. Przedłużenie wymaga zgody obu stron. Jeśli kończymy współpracę, przekazuję eksport danych, zdjęć i treści na zasadach ustalonych w umowie.",
                "We agree on pricing and scope before renewal. Both parties must agree to renew. If you leave, I provide an export of data, photos and content under the agreed terms.",
            ),
        ],
    ];
    return (
        <>
            <a className="more" href={root + PAGE_PATH.story[lang]}>
                {t("Zobacz panel organizatora Street Show", "Explore the Street Show dashboard")} →
            </a>
            <h2>{t("Porównaj pakiety", "Compare plans")}</h2>
            <p>
                {t(
                    "Każdy pakiet obejmuje administrację VPS. Serwer, domenę i płatne usługi zewnętrzne opłacasz osobno u wybranych dostawców.",
                    "VPS administration is included. Pay your chosen providers separately for hosting, domain and paid third-party services.",
                )}
            </p>
            <div className="event-plans">
                {eventPlans.map((plan, i) => (
                    <div key={plan.id}>
                        <h3>{plan.name}</h3>
                        <strong>
                            {t("Od ", "From ")}
                            {money(eventCosts(plan).annual)}
                            {t("/rok", "/year")}
                        </strong>
                        <p>{descriptions[i]}</p>
                        <small>
                            {t("Drobne zmiany", "Minor edits")} · {plan.hours} {t("h/mies.", "h/month")}
                        </small>
                    </div>
                ))}
            </div>
            <h2 id="calculator">{t("Ile zapłacisz za pierwszy rok?", "What will the first year cost?")}</h2>
            <fieldset className="event-calc band-dark">
                <legend>{t("Wybierz pakiet", "Select a plan")}</legend>
                {eventPlans.map((plan) => (
                    <label key={plan.id}>
                        <input type="radio" name="plan" value={plan.id} defaultChecked={plan.id === "start"} />
                        {plan.name}
                    </label>
                ))}
                {eventPlans.map((plan) => {
                    const { first, annual, upkeep } = eventCosts(plan);
                    return (
                        <div key={plan.id} className={"plan-total " + plan.id}>
                            <dl>
                                <div>
                                    <dt>{t("Roczna licencja", "Annual licence")}</dt>
                                    <dd>{money(plan.licence)}</dd>
                                </div>
                                <div>
                                    <dt>
                                        {t("Utrzymanie", "Maintenance")} · 12 × {money(plan.monthly)}
                                    </dt>
                                    <dd>{money(upkeep)}</dd>
                                </div>
                                <div>
                                    <dt>{t("Jednorazowe wdrożenie", "One-time setup")}</dt>
                                    <dd>
                                        {t("od ", "from ")}
                                        {money(launchFee)}
                                    </dd>
                                </div>
                                <div>
                                    <dt>{t("Pierwszy rok", "First year")}</dt>
                                    <dd>
                                        {t("od ", "from ")}
                                        {money(first)}
                                    </dd>
                                </div>
                                <div>
                                    <dt>{t("Kolejny rok przy tych stawkach", "Renewal at current rates")}</dt>
                                    <dd>
                                        {t("od ", "from ")}
                                        {money(annual)}
                                    </dd>
                                </div>
                            </dl>
                            <a className="btn btn-primary" href={root + (pl ? "" : "en/") + "?service=events&plan=" + plan.id + "#contact"}>
                                {t("Zapytaj o pakiet ", "Enquire about ")}
                                {plan.name}
                            </a>
                        </div>
                    );
                })}
            </fieldset>
            <p>
                {t(
                    "Kalkulacja zakłada ten sam zakres przez dwa lata. Wdrożenie obejmuje konfigurację gotowego systemu, dopasowanie do marki i testy. Ostateczną cenę ustalamy po omówieniu wydarzenia.",
                    "This assumes unchanged scope for two years. Setup includes configuration, branding and testing of the existing system. Final pricing depends on your event.",
                )}
            </p>
            <a className="more" href={root + PAGE_PATH.guide[lang] + "?project=events"}>
                {t("Lista przygotowań dla organizatora", "Organiser checklist")} →
            </a>
            <h2>{t("Pytania organizatorów", "Organiser FAQ")}</h2>
            {questions.map(([q, a]) => (
                <details key={q} className="faq-item">
                    <summary>{q}</summary>
                    <p>{a}</p>
                </details>
            ))}
        </>
    );
}
