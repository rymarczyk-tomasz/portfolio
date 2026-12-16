import { useI18n } from "./i18n";
import { EMAIL } from "./config";

const hosting = "https://www.hostinger.com/pl/hosting";
const sharing = "https://www.hostinger.com/support/1583777-how-to-share-access-to-your-account-at-hostinger/";

export function Guide() {
    const { lang, root } = useI18n();
    const t = (pl: string, en: string) => (lang === "pl" ? pl : en);
    const accessSteps = [
        t(
            "W hPanel kliknij ikonę profilu → Udostępnianie konta (Account Sharing) → Przyznaj dostęp (Give access).",
            "In hPanel open your profile → Account Sharing → Give access.",
        ),
        t(
            "Wpisz adres konta Hostinger, który podam w wiadomości dotyczącej wdrożenia. Jeśli go nie masz, poproś mnie o niego przed wysłaniem zaproszenia.",
            "Enter the Hostinger account email I send privately for this deployment. Ask me for it if you haven’t received it.",
        ),
        t(
            "Wybierz rolę Współpracownik (Collaborator), bez uprawnień do zakupów. Zaznacz właściwy hosting. Dostęp do samej domeny nie pozwala wgrać plików strony.",
            "Choose Collaborator without purchasing privileges. Select the hosting plan. Domain access alone does not allow website uploads.",
        ),
        t(
            "Domenę dodaj tylko po uzgodnieniu zmian DNS. Sprawdź listę udostępnianych stron. Jeśli pakiet zawiera inne projekty, wstrzymaj zaproszenie i ustalmy zakres.",
            "Include the domain only for agreed DNS work. Review shared sites. If the plan includes unrelated projects, pause and confirm scope.",
        ),
        t(
            "Wyślij zaproszenie. Potwierdzę je e-mailem. Po zakończeniu współpracy obok mojego adresu wybierz ⋮ → Usuń dostęp.",
            "Send the invitation. I’ll accept it by email. When work ends, use ⋮ → Remove access next to my address.",
        ),
    ];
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
            "renewals",
            "all",
            t("Sprawdź koszyk i odnowienia", "Review renewals and the order total"),
            t(
                "Porównaj sumę do zapłaty z okresem rozliczenia. Przy ofercie na 48 miesięcy sprawdź kwotę za pełne cztery lata. Usuń nieuzgodnione dodatki. Zapisz daty i ceny odnowienia domeny, hostingu oraz każdej skrzynki. Jeśli już je masz, sprawdź je w panelu rozliczeń.",
                "Check the full amount due for the term, especially on four-year offers. Remove extras you did not request. Record renewal dates and costs for the domain, plan and mailboxes. For existing services, use the billing panel.",
            ),
        ],
        [
            "mailboxes",
            "all",
            t("Zabezpiecz ciągłość poczty", "Keep email working"),
            t(
                "Jeśli używasz poczty w domenie, podaj dostawcę i listę potrzebnych skrzynek oraz przekierowań. Zostaw stary pakiet aktywny. Po zmianach wyślij wiadomość z innego adresu i odpowiedz na nią z firmowej skrzynki. Jeśli nie potrzebujesz poczty, pomiń ten krok.",
                "List the email provider, mailboxes and forwarding rules. Keep the old service active. After switching, send a test from another address and reply from your business mailbox. Skip if no email is needed.",
            ),
        ],
        [
            "access",
            "all",
            t("Zaproś mnie do obsługi strony", "Invite me to manage the site"),
            t(
                "Jeśli korzystasz z Hostingera, wykonaj poniższe kroki. U innego dostawcy wybierz zaproszenie współpracownika. Nigdy nie przesyłaj hasła ani kodów logowania.",
                "For Hostinger, follow the steps below. Elsewhere, invite a collaborator. Never share passwords or sign-in codes.",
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
            "order",
            "shop",
            t("Przejdź przez zamówienie testowe", "Run a test order"),
            t(
                "W wersji testowej wybierz produkt z wariantem. Sprawdź dostawę poniżej i powyżej progu bezpłatnej wysyłki. Użyj trybu testowego płatności. Porównaj stan magazynu, kwotę w panelu i wiadomość do kupującego. Sprawdź również anulowanie.",
                "Choose a product variant in staging. Check shipping above and below the free threshold, then use sandbox payments. Compare inventory, totals and the customer email. Test cancellation too.",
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
            "restore",
            "app",
            t("Ustal zasady odzyskiwania danych", "Agree on data recovery"),
            t(
                "Określ, ile ostatnich zmian można stracić i jak szybko trzeba wrócić do pracy. Zapisz osobę odpowiedzialną za kopie i termin próbnego odtworzenia na środowisku testowym.",
                "Define acceptable data loss and downtime. Record who runs backups and schedule a restore test in staging.",
            ),
        ],
        [
            "event-config",
            "events",
            t("Przygotuj edycję i dostęp do serwera", "Prepare the edition and server access"),
            t(
                "Potwierdź wariant serwera z wyceny przed zakupem. Ustalmy dostęp administracyjny do VPS, domenę i adres nadawcy powiadomień. Prześlij datę, lokalizację, limit miejsc, zasady kwalifikacji i regulamin. Przy ewidencji przelewów przygotuj też kwotę oraz termin wpłaty.",
                "Confirm server specifications before buying. Arrange VPS access, domain and sender address. Provide the date, location, capacity, selection rules and terms. For transfer tracking, include the fee and deadline.",
            ),
        ],
        [
            "event-team",
            "events",
            t("Przetestuj zgłoszenie z zespołem", "Test an application with your team"),
            t(
                "Przygotuj listę organizatorów i ich ról. Dodaj zgłoszenie testowe ze zdjęciem, sprawdź wiadomości i widok w panelu. W Standard i Pro przejdź też przez akceptację, oznaczenie testowej wpłaty i wydanie wejściówki.",
                "List staff and roles. Submit a test vehicle with a photo, then check emails and the dashboard. For Standard and Pro, test approval, marking a test transfer and issuing a pass.",
            ),
        ],
        [
            "event-gate",
            "events",
            t("Przygotuj bramę w Standard i Pro", "Prepare the gate on Standard and Pro"),
            t(
                "W pakiecie Start pomiń ten krok. Przed wydarzeniem pobierz aktualną listę na każdy telefon obsługi. Wyłącz internet, zeskanuj wejściówkę testową, przywróć połączenie i sprawdź zapis wjazdu w panelu. Przygotuj naładowane urządzenia oraz wydruk listy awaryjnej.",
                "Skip this for Start. Download the latest list on each gate phone, disconnect, scan a test pass, reconnect and verify the entry record. Charge devices and print a backup list.",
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
            <p>
                {t("Rozważasz hosting w Hostingerze? ", "Considering Hostinger? ")}
                <a className="more" href={root + (lang === "pl" ? "" : "en/") + "#contact"}>
                    {t("Napisz do mnie przed zakupem", "Contact me before you buy")}
                </a>
                {t(
                    ". Pomogę dobrać plan i prywatnie prześlę link polecający ze zniżką, jeśli oferta obejmuje Twój zakup. Mogę otrzymać prowizję za polecenie.",
                    ". I’ll help you choose a plan and send you a referral link privately if your purchase qualifies for a discount. I may earn a commission.",
                )}
            </p>
            <div className="settings" hidden>
                <label>
                    {t("Rodzaj projektu", "Project")}
                    <select id="project">
                        <option value="site">{t("Strona statyczna", "Static site")}</option>
                        <option value="shop">{t("Sklep", "Shop")}</option>
                        <option value="events">{t("Zlot lub wystawa", "Car meet or show")}</option>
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
                        {id === "access" && (
                            <ol>
                                {accessSteps.map((item) => (
                                    <li key={item}>{item}</li>
                                ))}
                            </ol>
                        )}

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
