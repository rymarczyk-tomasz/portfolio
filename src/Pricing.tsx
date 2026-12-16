import { useI18n } from "./i18n";
import { offers, PAGE_PATH } from "./pages";
import { rates, rateLabel, setupFee } from "./prices";

export function Pricing() {
    const { lang, t, root } = useI18n();
    const pl = lang === "pl";
    return (
        <>
            <div className="rates">
                {offers.map((key, i) => {
                    const r = rates[key];
                    return (
                        <div key={key}>
                            <a href={root + PAGE_PATH[key][lang]} className="more">
                                {t.services.items[i].name}
                            </a>
                            <strong>{rateLabel(key, lang)}</strong>
                            <span>
                                {pl
                                    ? `Opieka od ${r.care} zł/mies. · ${r.minutes} min zmian`
                                    : `Care from PLN ${r.care}/month · ${r.minutes} min of edits`}
                            </span>
                        </div>
                    );
                })}
            </div>
            <h2>{pl ? "Oblicz koszt pierwszego roku" : "Estimate your first year"}</h2>
            <div className="estimate" hidden>
                <div className="estimate-options">
                    <label htmlFor="kind">{pl ? "Co chcesz zlecić?" : "What are you building?"}</label>
                    <select id="kind">
                        {offers.map((key, i) => (
                            <option key={key} value={key} data-price={rates[key].price} data-care={rates[key].care}>
                                {t.services.items[i].name}
                            </option>
                        ))}
                    </select>
                    <label className="extra">
                        <input type="checkbox" id="setup" value={setupFee} />
                        <span>
                            {pl ? "Konfiguracja domeny i hostingu" : "Domain and hosting setup"}
                            <small>{pl ? `Od ${setupFee} zł jednorazowo · 1–2 dni` : `From PLN ${setupFee} once · 1–2 days`}</small>
                        </span>
                    </label>
                    <label className="extra">
                        <input type="checkbox" id="care" />
                        <span>
                            {pl ? "Opieka przez 12 miesięcy" : "12 months of maintenance"}
                            <small id="monthly" />
                        </span>
                    </label>
                </div>
                <div className="estimate-result band-dark">
                    <span id="sum-label">{pl ? "Pierwszy rok" : "First year"}</span>
                    <output id="sum" htmlFor="kind setup care" aria-live="polite" />
                    <dl>
                        <div>
                            <dt>{pl ? "Wykonanie" : "Development"}</dt>
                            <dd id="amount-base" />
                        </div>
                        <div>
                            <dt>{pl ? "Konfiguracja" : "Setup"}</dt>
                            <dd id="amount-setup" />
                        </div>
                        <div>
                            <dt>{pl ? "Opieka roczna" : "Annual care"}</dt>
                            <dd id="amount-care" />
                        </div>
                    </dl>
                    <a className="btn btn-primary" id="estimate-link" href={root + (pl ? "" : "en/") + "#contact"}>
                        {pl ? "Przenieś do zapytania" : "Use in enquiry"}
                    </a>
                    <small>{pl ? "Przed wysłaniem możesz zmienić treść." : "You can edit the message before sending."}</small>
                </div>
            </div>
            <script type="module" src={root + "estimate.js"} />
            <p>
                {pl
                    ? "To orientacyjne kwoty za moją pracę. Opłaty dostawców za domenę, hosting, pocztę i licencje oraz rozbudowę funkcji rozliczamy osobno. Ostateczną cenę i termin potwierdzam przed startem."
                    : "Estimates cover my work. Provider fees, licences and new features are separate. I confirm cost and timing before work begins."}
            </p>
            <h2>{pl ? "Co obejmuje opcjonalna opieka?" : "What does optional maintenance cover?"}</h2>
            <p>
                {pl
                    ? "Sprawdzam działanie strony, SSL i kopie zapasowe, wykonuję aktualizacje techniczne. Limit minut dotyczy drobnych zmian treści w miesiącu. Możesz też zlecać pojedyncze zmiany bez abonamentu."
                    : "I check site functionality, SSL and backups and apply technical updates. Minutes cover small content changes per month. One-off changes are also available."}
            </p>
            <p>
                {pl
                    ? "W sklepie i aplikacji sprawdzam też backend, integracje i płatności, jeśli występują. Typowy zakres to 300–400 zł miesięcznie. Większe projekty i administrację VPS wyceniam indywidualnie. Opieka nie obejmuje dyżuru całodobowego."
                    : "For shops and apps I also check the backend, integrations and payments where applicable. Typical fees are PLN 300–400 per month. Larger projects and VPS administration are quoted separately. No 24/7 on-call service."}
            </p>
        </>
    );
}
