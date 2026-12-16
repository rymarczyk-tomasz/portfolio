import { useI18n } from "./i18n";
import { EMAIL } from "./config";

const hosting = "https://www.hostinger.com/pl/hosting";
const sharing = "https://www.hostinger.com/support/1583535-how-to-create-multiple-logins-to-your-account-at-hostinger-for-friends-or-customers/";

export function Guide() {
    const { lang, root } = useI18n();
    const t = (pl: string, en: string) => (lang === "pl" ? pl : en);
    const steps = [
        [
            "account",
            "all",
            t("Załóż konto na firmę", "Create your account"),
            t(
                "Użyj działającego adresu e-mail niezależnego od nowej domeny. Wpisz dane nabywcy, potwierdź adres i włącz logowanie dwuetapowe. Jeśli masz konto, sprawdź dostęp i dane rozliczeniowe.",
                "Use an email independent of the new domain. Confirm your billing details and email, and enable two-step login. Check existing accounts before creating a new one.",
            ),
        ],
        [
            "register",
            "newdomain",
            t("Wybierz adres strony", "Choose a domain"),
            t(
                "W sekcji Domeny wybierz Wyszukaj domeny. Wpisz nazwę firmy, sprawdź pisownię i koszt odnowienia .pl. Zanim zapłacisz, sprawdź, czy hosting obejmuje wybraną domenę w pierwszym roku. Zarejestruj ją na swoje dane i potwierdź e-mail.",
                "Search Domains for your business name. Check spelling and renewal costs. Check whether hosting includes your chosen domain before paying separately. Register in your name and confirm your email.",
            ),
            hosting,
        ],
        [
            "existing",
            "domain",
            t("Sprawdź obecną domenę", "Check your current domain"),
            t(
                "Zapisz nazwę rejestratora i datę odnowienia. Prześlij mi adres strony oraz informację, czy działa na niej poczta. Zostaw obecne ustawienia DNS do czasu uzgodnienia przełączenia.",
                "Note your registrar and renewal date. Send me the URL and tell me if you use email on this domain. Leave DNS unchanged until migration.",
            ),
        ],
        [
            "static",
            "site",
            t("Wybierz hosting dla strony statycznej", "Choose static site hosting"),
            t(
                "Jeśli ustaliliśmy Hostinger, otwórz Hosting stron → Premium → Wybierz plan. Sprawdź okres, pełną kwotę płatną dziś i odnowienie. Pomiń dodatkowy kreator, VPS i płatne dodatki, których nie ustaliliśmy. Wybierz własny kod, jeśli panel pyta o sposób tworzenia strony.",
                "If we agreed on Hostinger, open Web hosting → Premium → Choose plan. Check term, total due and renewal. Skip unrequested extras, site builders and VPS. Choose custom code if asked.",
            ),
            hosting,
        ],
        [
            "managed",
            "managed",
            t("Zamów hosting zarządzany", "Order managed hosting"),
            t(
                "Otwórz ofertę dołączoną do wyceny. Dla WooCommerce wybierz uzgodniony plan WooCommerce. Dla aplikacji sprawdź nazwę środowiska, wersję Node.js, bazę danych i kopie zapasowe z wyceny. Jeśli baza jest osobno, dolicz jej koszt. Jeśli brakuje parametrów, wstrzymaj zakup.",
                "Follow your quote. For WooCommerce use the agreed WooCommerce plan. For apps match runtime, Node.js version, database and backups. Include separate database fees. Wait if specifications are missing.",
            ),
        ],
        [
            "vps",
            "vps",
            t("Sprawdź konfigurację VPS", "Check the VPS configuration"),
            t(
                "W standardowym VPS Hostinger aktualizacje Ubuntu nadzoruje administrator serwera. Narzędzia AI mogą pomóc w konserwacji. Zamów VPS tylko po ustaleniu administratora, aktualizacji i kopii. Porównaj z wyceną liczbę procesorów wirtualnych, RAM, dysk, region, system i odnowienie. Pomiń dodatkowe panele. Konfigurację serwera wykonuje administrator.",
                "Standard Hostinger VPS plans are self-managed. AI tools may help with maintenance. Confirm who manages updates and backups first. Match vCPU, memory, disk, region, OS and renewal to your quote. Skip extra panels. Leave setup to the administrator.",
            ),
        ],
        [
            "specification",
            "pending",
            t("Poczekaj z zakupem serwera", "Wait before ordering a server"),
            t(
                "Prześlij przewidywaną liczbę produktów lub użytkowników i listę integracji. Dobiorę plan oraz bazę danych. Gdy otrzymasz specyfikację, wybierz powyżej hosting zarządzany lub VPS.",
                "Send expected product or user counts and integrations. Once you have the specifications, select managed hosting or VPS above.",
            ),
        ],
        [
            "verify",
            "host",
            t("Sprawdź obecny pakiet", "Verify existing hosting"),
            t(
                "Podaj dostawcę, nazwę planu i termin odnowienia. Sprawdzę zgodność z projektem. Nie rezygnuj z obecnego hostingu przed przeniesieniem danych i poczty.",
                "Send your provider, plan and renewal date. I’ll check compatibility. Keep existing hosting until files and mail are migrated.",
            ),
        ],
        [
            "access",
            "all",
            t("Zaproś mnie do obsługi strony", "Invite me to manage the site"),
            t(
                "W Hostinger otwórz profil → Udostępnianie konta → Przyznaj dostęp. Wpisz " +
                    EMAIL +
                    ". Wybierz tylko potrzebną usługę i zarządzanie bez zakupów. Dostęp może objąć wszystkie strony w pakiecie. Jeśli są tam inne projekty, najpierw ustalmy osobny dostęp. Nie wysyłaj haseł ani kodów.",
                "In Hostinger open Profile → Account sharing → Grant access. Enter " +
                    EMAIL +
                    ". Grant management only, without purchases. Access may cover every site on the plan. Arrange separate access if other sites are present. Never send passwords or codes.",
            ),
            sharing,
        ],
        [
            "content",
            "all",
            t("Prześlij materiały", "Send content"),
            t(
                "W jednym folderze umieść logo, zdjęcia, opisy usług, godziny pracy i dane kontaktowe. Dodaj listę osób do akceptacji. Udostępnij folder na " +
                    EMAIL +
                    ".",
                "Share a folder with logo, photos, service descriptions, hours, contacts and reviewers with " + EMAIL + ".",
            ),
        ],
        [
            "catalog",
            "shop",
            t("Przygotuj katalog", "Prepare products"),
            t(
                "Jeden wiersz na wariant produktu. Dodaj kod, nazwę, opis, cenę, stan, wagę i nazwę zdjęcia. Zacznij od jednego produktu, żebyśmy sprawdzili import.",
                "Use one row per variant with SKU, name, description, price, stock, weight and image filename. Test one product first.",
            ),
        ],
        [
            "pay",
            "shop",
            t("Uruchom płatności i dostawy", "Set up payments and shipping"),
            t(
                "Załóż konto sprzedawcy u wybranego operatora, dokończ weryfikację i sprawdź status. Podaj metody dostawy, stawki i próg darmowej wysyłki. Przygotuj treści o zwrotach, reklamacjach, prywatności i regulamin. Nie przesyłaj kluczy API e-mailem.",
                "Verify your merchant account. List shipping rates and free shipping thresholds. Prepare returns, complaints, privacy and store terms. Never email API keys.",
            ),
        ],
        [
            "roles",
            "app",
            t("Opisz role i dane testowe", "Define roles and test data"),
            t(
                "Wypisz, kto może przeglądać, edytować i zatwierdzać dane. Dołącz anonimowy przykład obliczenia i oczekiwany wynik. Sprawdzimy go dla każdej roli.",
                "List read, edit and approval permissions. Send anonymised test inputs with expected results. We will verify each role.",
            ),
        ],
        [
            "launch",
            "all",
            t("Wspólnie sprawdzamy wersję testową", "Review the staging site together"),
            t(
                "Otwórz podgląd na telefonie i komputerze. Sprawdź dane, linki, formularze i odbiór wiadomości. W sklepie wykonaj zamówienie testowe, w aplikacji sprawdź role. Wyślij jedną listę uwag lub zgodę na publikację.",
                "Check mobile and desktop, links, forms and email. Test checkout or app roles as applicable. Send feedback or approve launch.",
            ),
        ],
        [
            "handover",
            "all",
            t("Odbierz stronę po publikacji", "Complete handover"),
            t(
                "Po publikacji sprawdzimy HTTPS, pocztę i formularz. Zapisz daty odnowień, potwierdź, kto odpowiada za kopie i wsparcie. Cofnij zbędne dostępy.",
                "Check HTTPS, email and forms together. Record renewal dates, confirm backup and support responsibilities and revoke unnecessary access.",
            ),
        ],
    ];
    return (
        <div id="guide">
            <p>
                {t(
                    "Dostawcę wybierasz samodzielnie. Hostinger to przykład. Jeśli masz już hosting, zaznacz go poniżej, a sprawdzę, czy wystarczy.",
                    "Choose any provider. Hostinger is an example. If you have hosting, select it below and I’ll check compatibility.",
                )}
            </p>
            <div className="settings" hidden>
                <label>
                    {t("Rodzaj projektu", "Project")}
                    <select id="project">
                        <option value="site">{t("Strona statyczna", "Static site")}</option>
                        <option value="shop">{t("Sklep", "Shop")}</option>
                        <option value="app">{t("Aplikacja", "App")}</option>
                    </select>
                </label>
                <label id="server">
                    {t("Wariant z wyceny", "Hosting in quote")}
                    <select id="plan">
                        <option value="pending">{t("Do ustalenia", "Undecided")}</option>
                        <option value="managed">{t("Hosting zarządzany", "Managed")}</option>
                        <option value="vps">VPS</option>
                    </select>
                </label>
                <label>
                    <input id="domain" type="checkbox" /> {t("Mam domenę", "I have a domain")}
                </label>
                <label>
                    <input id="host" type="checkbox" /> {t("Mam hosting", "I have hosting")}
                </label>
                <button type="button" className="more" id="share">
                    {t("Kopiuj link do wariantu", "Copy setup link")}
                </button>
                <label>
                    <input id="save" type="checkbox" /> {t("Zapamiętaj na tym urządzeniu", "Remember on this device")}
                </label>
                <output id="feedback" aria-live="polite" />
                <progress max="1" value="0" aria-label={t("Postęp", "Progress")} />
                <output id="count" aria-live="polite" />
            </div>
            <noscript>
                {t("Wszystkie warianty poniżej. Wykonaj tylko kroki ze swojej wyceny.", "All options shown. Follow only the steps in your quote.")}
            </noscript>
            {steps.map(([id, group, title, body, url]) => (
                <div key={id} className="step" data-group={group}>
                    <input type="checkbox" id={id} aria-label={title} />
                    <details>
                        <summary>{title}</summary>
                        <p>{body}</p>

                        {url && (
                            <a href={url} target="_blank" rel="noopener noreferrer" className="more">
                                {id === "access" ? t("Instrukcja udostępniania", "Sharing instructions") : "Hostinger"} ↗
                            </a>
                        )}
                    </details>
                </div>
            ))}
            <script type="module" src={root + "guide.js"} />
        </div>
    );
}
