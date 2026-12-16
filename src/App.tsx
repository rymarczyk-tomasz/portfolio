import { eventPlans, eventCosts } from "./eventPlans";
import { useEffect, useState, type ReactNode } from "react";
import { I18nProvider, useI18n, type Lang } from "./i18n";
import { projects, stack, type Project } from "./data/projects";
import { ContactForm } from "./components/ContactForm";
import { GitHubIcon, LinkedInIcon, MailIcon, PhoneIcon } from "./components/Icons";
import { EMAIL, GITHUB, LINKEDIN, NAME, PHONE, PHONE_DISPLAY } from "./config";
import { privacy } from "./privacy";
import {rateLabel,rates,setupFee} from "./prices";
import { offers, PAGE_PATH, rootFor, type SubPage } from "./pages";
import streetshowHero from "./assets/projects/streetshow-hero.webp";
import { shotSrcSet } from "./shots";

declare const __BUILD_YEAR__: number;

// Zrzuty po buildzie mają adres „assets/…” (renderBuiltUrl w vite.config.ts), liczony od katalogu głównego strony,
// więc ten sam na serwerze i w przeglądarce. W dev adres jest bezwzględny i zostaje bez zmian.
function useAsset() {
    const { root } = useI18n();
    return (src: string) => (/^(\/|[a-z]+:)/.test(src) ? src : root + src);
}

// Dwie wersje językowe pod osobnymi adresami: / (PL) i /en/ (EN); na polityce prywatności jej dwie wersje.
function LangSwitch({ paths = { pl: "", en: "en/" } }: { paths?: Record<Lang, string> }) {
    const { lang, root } = useI18n();
    const href: Record<Lang, string> = { pl: root + paths.pl, en: root + paths.en };
    return (
        <nav className="lang-switch" aria-label="Language">
            {(["pl", "en"] as Lang[]).map((l) => (
                <a key={l} href={href[l]} hrefLang={l} lang={l} aria-current={lang === l ? "page" : undefined}>
                    {l.toUpperCase()}
                </a>
            ))}
        </nav>
    );
}

function MobileMenu({ page }: { page?: SubPage }) {
    const { t, lang, root } = useI18n();
    const pl = lang === "pl";
    const home = useHome();
    const section = page ? home : "";
    return (
        <details className="mobile-menu">
            <summary>
                <span aria-hidden="true" />
                Menu
            </summary>
            <nav aria-label={pl ? "Nawigacja główna" : "Main navigation"}>
                <a href={root + PAGE_PATH.guide[lang]} aria-current={page === "guide" ? "page" : undefined}>
                    {pl ? "Poradnik klienta" : "Client guide"}
                </a>
                <a href={root + PAGE_PATH.library[lang]} aria-current={page === "library" ? "page" : undefined}>
                    {pl ? "Baza wiedzy" : "Resources"}
                </a>
                <a href={root + PAGE_PATH.pricing[lang]} aria-current={page === "pricing" ? "page" : undefined}>
                    {pl ? "Cennik i kalkulator" : "Pricing calculator"}
                </a>
                <a href={section + "#services"}>{t.nav.services}</a>
                <a href={section + "#projects"}>{t.nav.projects}</a>
                <a href={section + "#about"}>{t.nav.about}</a>
                <a href={section + "#faq"}>{t.nav.faq}</a>
                <a href={section + "#contact"}>{pl ? "Kontakt i wycena" : "Contact and quote"}</a>
            </nav>
        </details>
    );
}

function Header() {
    const { t, lang, root } = useI18n();
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 8);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
        <header className={`header band-dark${scrolled ? " scrolled" : ""}`}>
            <div className="container header-inner">
                {/* nazwa dostępna z treści (bez aria-label, które różniłoby się od widocznego tekstu) */}
                <a href="#top" className="logo">
                    <span className="logo-mark" aria-hidden="true">
                        TR
                    </span>
                    <span className="logo-name">{NAME}</span>
                </a>
                <nav className="nav">
                    <a href="#projects">{t.nav.projects}</a>
                    <a href="#services">{t.nav.services}</a>
                    <a href="#about">{t.nav.about}</a>
                    <a href={root + PAGE_PATH.guide[lang]}>{lang === "pl" ? "Poradnik" : "Guide"}</a>
                </nav>
                <a href={`tel:${PHONE}`} className="header-phone">
                    <PhoneIcon size={16} /> {PHONE_DISPLAY}
                </a>
                <a href="#contact" className="header-quote">
                    {t.nav.quote}
                </a>
                <LangSwitch />
                <MobileMenu />
            </div>
        </header>
    );
}

// Kolaż w hero: duży zrzut Street Show (osobny plik 8:7, w Realizacjach zostaje 16:10), mały Przytulanek (dane z projects.ts).
const heroMain = projects.find((p) => p.slug === "streetshow")!;
const heroSide = projects.find((p) => p.slug === "przytulanki");

// Opis zrzutu dla wyszukiwarki grafik, np. „Street Show: strona wydarzenia + panel organizatora, widok główny”.
// Linki ze zrzutami są aria-hidden, więc czytniki ekranu go nie powtarzają.
function useShotAlt() {
    const { lang, t } = useI18n();
    return (project: Project) => {
        const category = project.category[lang];
        return `${project.name}: ${category[0].toLowerCase()}${category.slice(1)}, ${t.projects.shotView}`;
    };
}

// Poniżej 861px kolaż jest ukryty (display: none), ale przeglądarka i tak pobrałaby zrzuty.
// Źródło z pustym GIF-em 1×1 sprawia, że na telefonie nie pobiera żadnego pliku.
function HiddenOnMobile() {
    return <source media="(max-width: 860px)" srcSet="data:image/gif;base64,R0lGODlhAQABAAAAACw=" />;
}

function Hero() {
    const { t, lang } = useI18n();
    const asset = useAsset();
    const shotAlt = useShotAlt();
    return (
        <section className="hero band-dark" id="top">
            <div className="container hero-inner">
                <div className="hero-copy">
                    <p className="status">
                        <span className="dot" /> {t.hero.available}
                    </p>
                    <h1>{t.hero.title}</h1>
                    <p className="hero-lead">{t.hero.lead}</p>
                    <div className="hero-actions">
                        <a href="#contact" className="btn btn-primary">
                            {t.hero.ctaContact}
                        </a>
                        <a href="#projects" className="btn btn-ghost">
                            {t.nav.projects}
                        </a>
                    </div>
                    <p className="promise">{lang === "pl" ? "Odpowiem w ciągu 24 godzin. Wycena do niczego nie zobowiązuje." : "I reply within 24 hours. No obligation."}</p>
                </div>
                <div className="hero-shots" aria-hidden="true">
                    <a href={heroMain.live} target="_blank" rel="noopener noreferrer" className="hero-shot hero-shot-main" tabIndex={-1}>
                        <picture>
                            <HiddenOnMobile />
                            <img
                                src={asset(streetshowHero)}
                                srcSet={shotSrcSet("streetshow-hero", streetshowHero, 1120, asset)}
                                sizes="(max-width: 1120px) 50vw, 520px"
                                alt={shotAlt(heroMain)}
                                width={1120}
                                height={980}
                                loading="eager"
                                fetchPriority="high"
                            />
                        </picture>
                    </a>
                    {heroSide && (
                        <a href={heroSide.live} target="_blank" rel="noopener noreferrer" className="hero-shot hero-shot-side" tabIndex={-1}>
                            <picture>
                                <HiddenOnMobile />
                                <img
                                    src={asset(heroSide.image)}
                                    srcSet={shotSrcSet(heroSide.slug, heroSide.image, 960, asset)}
                                    sizes="230px"
                                    alt={shotAlt(heroSide)}
                                    width={960}
                                    height={600}
                                    loading="lazy"
                                />
                            </picture>
                        </a>
                    )}
                </div>
            </div>
        </section>
    );
}

function SectionTitle({ children }: { children: string }) {
    return <h2 className="section-title">{children}</h2>;
}

function Services() {
    const { t, root, lang } = useI18n();
    return (
        <section id="services" className="section">
            <div className="container services-inner">
                <SectionTitle>{t.services.title}</SectionTitle>
                <div>
                    <div className="service-list">
                        {t.services.items.map((s, i) => {
                            const example = projects.find((p) => p.slug === s.exampleSlug);
                            return (
                                <article key={s.name} className="service-row">
                                    <h3><a className="more" href={root + PAGE_PATH[offers[i]][lang]}>{s.name}</a></h3>
                                    <div className="service-desc">
                                        <strong className="rate">{rateLabel(offers[i],lang)}</strong>
                                        <p className="service-for">{s.forWhom}</p>
                                        <p className="service-points">{s.points.join(" · ")}</p>
                                        <a className="more" href="#contact" onClick={() => chooseService(i)}>{lang === "pl" ? "Zapytaj o wycenę" : "Get a quote"}</a>
                                    </div>
                                    {example && (
                                        <a href={`#project-${example.slug}`} className="service-example" aria-label={`${t.services.example}: ${example.name}`}>
                                            →
                                        </a>
                                    )}
                                </article>
                            );
                        })}
                        <article className="service-row">
                            <h3><a className="more" href={root + PAGE_PATH.events[lang]}>{lang === "pl" ? "System do obsługi wydarzeń" : "Event management system"}</a></h3>
                            <div className="service-desc">
                                <strong className="rate">{lang === "pl" ? `Pierwszy rok od ${eventCosts(eventPlans[0]).first} zł` : `First year from PLN ${eventCosts(eventPlans[0]).first}`}</strong>
                                <p className="service-for">{lang === "pl" ? "Zloty i wystawy motoryzacyjne" : "Car meets and motor shows"}</p>
                                <p className="service-points">{lang === "pl" ? "Od formularza zgłoszeń po weryfikację wjazdu kodem QR w pakietach Standard i Pro." : "From registrations to QR entry checks on Standard and Pro."}</p>
                                <a className="more" href={root + PAGE_PATH.events[lang] + "#calculator"}>{lang === "pl" ? "Porównaj koszty sezonów" : "Compare annual costs"}</a>
                            </div>
                        </article>
                    </div>
                    <div className="services-cta">
                        <p>{t.services.cta} <a className="more" href={root + PAGE_PATH.pricing[lang]}>{lang === "pl" ? "Cennik i kalkulator" : "Pricing calculator"}</a></p>
                        <a href="#contact" className="btn btn-primary">
                            {t.services.ctaButton}
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}

// Szerokość zrzutu na stronie: wyróżnione realizacje (1.35fr z 1080 px) i karty w siatce (3 kolumny).
const shotSizes = {
    featured: "(max-width: 860px) calc(100vw - 32px), 600px",
    card: "(max-width: 560px) calc(100vw - 32px), (max-width: 1020px) 50vw, 340px",
};

// Zrzut realizacji jako link do strony; dla czytników ekranu wystarcza link w treści karty.
// eager: pierwszy zrzut w Realizacjach to na telefonie największy element ekranu (LCP), bo kolaż w hero jest tam ukryty.
function ProjectShot({ project, sizes, eager = false }: { project: Project; sizes: string; eager?: boolean }) {
    const asset = useAsset();
    const shotAlt = useShotAlt();
    return (
        <a href={project.live} target="_blank" rel="noopener noreferrer" className="project-shot" tabIndex={-1} aria-hidden="true">
            <img
                src={asset(project.image)}
                srcSet={shotSrcSet(project.slug, project.image, 960, asset)}
                sizes={sizes}
                alt={shotAlt(project)}
                loading={eager ? "eager" : "lazy"}
                fetchPriority={eager ? "high" : undefined}
                width={960}
                height={600}
            />
        </a>
    );
}

function Projects() {
    const { t, lang, root } = useI18n();
    const featured = projects.filter((p) => p.featured);
    const rest = projects.filter((p) => !p.featured);
    return (
        <section id="projects" className="section">
            <div className="container">
                <div className="projects-head">
                    <SectionTitle>{t.projects.title}</SectionTitle>
                    <p className="projects-count">{t.projects.count(projects.length)}</p>
                </div>
                <div className="featured-list">
                    {featured.map((p, i) => (
                        <article key={p.slug} id={`project-${p.slug}`} className="featured">
                            <ProjectShot project={p} sizes={shotSizes.featured} eager={i === 0} />
                            <div className="featured-body">
                                <p className="project-category">{p.category[lang]}</p>
                                <h3>{p.name}</h3>
                                <p className="featured-summary">{p.summary[lang]}</p>
                                {p.highlights && (
                                    <ul className="featured-highlights">
                                        {p.highlights.map((h) => (
                                            <li key={h.pl}>{h[lang]}</li>
                                        ))}
                                    </ul>
                                )}
                                {p.note && <p className="project-note">{p.note[lang]}</p>}
                                {p.slug === "streetshow" && <p><a className="more" href={root + PAGE_PATH.story[lang]}>{lang === "pl" ? "Jak działa panel organizatora?" : "Explore the organiser dashboard"}</a></p>}
                                <a href={p.live} target="_blank" rel="noopener noreferrer" className="project-link">
                                    {p.linkLabel === "demo" ? t.projects.demo : t.projects.live}
                                </a>
                            </div>
                        </article>
                    ))}
                </div>
                <div className="projects-grid">
                    {rest.map((p) => (
                        <article key={p.slug} id={`project-${p.slug}`} className="project-card">
                            <ProjectShot project={p} sizes={shotSizes.card} />
                            <p className="project-category">{p.category[lang]}</p>
                            <h3>
                                <a href={p.live} target="_blank" rel="noopener noreferrer">
                                    {p.name}
                                </a>
                            </h3>
                            <p className="project-summary">{p.summary[lang]}</p>
                            {p.note && <p className="project-note">{p.note[lang]}</p>}
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}

function Process() {
    const { t } = useI18n();
    return (
        <section id="process" className="section">
            <div className="container">
                <SectionTitle>{t.process.title}</SectionTitle>
                <ol className="steps">
                    {t.process.steps.map((step, i) => (
                        <li key={step.name} className="process-step">
                            <span className="step-no mono">{String(i + 1).padStart(2, "0")}</span>
                            <h3>{step.name}</h3>
                            <p>{step.text}</p>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
}

function About() {
    const { t } = useI18n();
    return (
        <section id="about" className="section">
            <div className="container about">
                <SectionTitle>{t.about.title}</SectionTitle>
                <AboutBody />
            </div>
        </section>
    );
}

// Treść „O mnie”: sekcja na stronie głównej i podstrona about/.
function AboutBody() {
    const { t, root } = useI18n();
    return (
        <div className="about-grid">
            <img className="portrait" src={root+"tomasz-rymarczyk.webp"} width="640" height="640" alt={NAME} loading="lazy" />
            <div className="about-text">
                <p>{t.about.p1}</p>
                <p>{t.about.p2}</p>

                <p>{t.about.p3}</p>
            </div>
            <div className="card stack">
                <h3 className="mono small muted">{t.about.stack}</h3>
                <ul className="tags">
                    {stack.map((s) => (
                        <li key={s}>{s}</li>
                    ))}
                </ul>
            </div>
        </div>
    );
}

function Faq() {
    const { t } = useI18n();
    return (
        <section id="faq" className="section">
            <div className="container">
                <SectionTitle>{t.faq.title}</SectionTitle>
                <div className="faq">
                    {t.faq.items.map((item) => (
                        <details key={item.q} className="faq-item">
                            <summary>{item.q}</summary>
                            <p>{item.a}</p>
                        </details>
                    ))}
                </div>
            </div>
        </section>
    );
}

function Contact() {
    const { t } = useI18n();
    return (
        <section id="contact" className="section">
            <div className="container contact">
                <SectionTitle>{t.contact.title}</SectionTitle>
                <div className="contact-grid">
                    <div>
                        <ContactDetails />
                    </div>
                    <div className="card">
                        <ContactForm />
                    </div>
                </div>
            </div>
        </section>
    );
}

// Telefon, e-mail, profile i podpowiedzi: sekcja kontaktu na stronie głównej i podstrona contact/.
function ContactDetails() {
    const { t } = useI18n();
    return (
        <>
            <p className="lead">{t.contact.lead}</p>
            <a href={`tel:${PHONE}`} className="contact-phone">
                <PhoneIcon size={22} /> {PHONE_DISPLAY}
            </a>
            <p className="mono muted small">{t.contact.or}</p>
            <ul className="socials">
                <li>
                    <a href={`mailto:${EMAIL}`}>
                        <MailIcon /> {EMAIL}
                    </a>
                </li>
                <li>
                    <a href={GITHUB} target="_blank" rel="noopener noreferrer">
                        <GitHubIcon /> github.com/rymarczyk-tomasz
                    </a>
                </li>
                <li>
                    <a href={LINKEDIN} target="_blank" rel="noopener noreferrer">
                        <LinkedInIcon /> LinkedIn
                    </a>
                </li>
            </ul>
            <div className="contact-hints">
                <h3>{t.contact.hintsTitle}</h3>
                <ul>
                    {t.contact.hints.map((hint) => (
                        <li key={hint}>{hint}</li>
                    ))}
                </ul>
                <p className="muted">{t.contact.hintsNote}</p>
            </div>
        </>
    );
}

// Na telefonie: przypięty pasek „Zadzwoń / Napisz”, widoczny po zjechaniu z hero i schowany przy sekcji kontaktu.
function MobileCta() {
    const { t } = useI18n();
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const contact = document.getElementById("contact");
        let pastHero = false;
        let atContact = false;
        const update = () => setVisible(pastHero && !atContact);

        const onScroll = () => {
            pastHero = window.scrollY > window.innerHeight * 0.6;
            update();
        };
        const observer = new IntersectionObserver(([entry]) => {
            atContact = entry.isIntersecting;
            update();
        });
        if (contact) observer.observe(contact);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => {
            observer.disconnect();
            window.removeEventListener("scroll", onScroll);
        };
    }, []);

    return (
        <div className={`mobile-cta band-dark${visible ? " visible" : ""}`} aria-hidden={!visible}>
            <a href={`tel:${PHONE}`} className="btn btn-ghost" tabIndex={visible ? 0 : -1}>
                <PhoneIcon size={18} /> {t.mobileCta.call}
            </a>
            <a href="#contact" className="btn btn-primary" tabIndex={visible ? 0 : -1}>
                <MailIcon size={18} /> {t.mobileCta.write}
            </a>
        </div>
    );
}

export default function App({ lang }: { lang: Lang }) {
    return (
        <I18nProvider lang={lang}>
            <Page />
        </I18nProvider>
    );
}

function chooseService(index: number) {
    const field = document.querySelector<HTMLSelectElement>("select#type");
    if (field && offers[index]) field.selectedIndex = index;
}

function Page() {
    const { lang, root, t } = useI18n();
    const eventLabel = t.contact.types[t.contact.types.length - 1];
    const pl = lang === "pl";
    useEffect(() => {
        const params = new URLSearchParams(location.search);
        if (params.get("service") === "events") {
            const select = document.querySelector<HTMLSelectElement>("select#type");
            if (select) select.value = eventLabel;
            const message = document.querySelector<HTMLTextAreaElement>("#message");
            const plan = eventPlans.find(p => p.id === params.get("plan"));
            if (message && !message.value && plan) {
                const { first, annual } = eventCosts(plan);
                message.value = pl
                    ? `Dzień dobry, proszę o wycenę systemu do obsługi wydarzenia w pakiecie ${plan.name}.\nPierwszy rok od ${first} zł, odnowienie przy obecnych stawkach od ${annual} zł.\n\nTermin, miejsce i przewidywana liczba aut: `
                    : `Hello, please quote the ${plan.name} event package.\nFirst year from PLN ${first}, renewal at current rates from PLN ${annual}.\n\nDate, venue and estimated vehicle count: `;
            }
            return;
        }
        const index = offers.findIndex(key => key === params.get("service"));
        if (index < 0) return;
        chooseService(index);
        const field = document.querySelector<HTMLTextAreaElement>("textarea#message");
        if (!field || field.value || params.get("estimate") !== "1") return;
        const key = offers[index];
        const name = document.querySelector<HTMLSelectElement>("select#type")?.value;
        const lines = [pl ? "Dzień dobry, proszę o szczegółową wycenę." : "Hello, I’d like a detailed quote.", "", name + " · " + rateLabel(key,lang)];
        if (params.get("setup") === "1") lines.push(pl ? `Konfiguracja domeny i hostingu od ${setupFee} zł` : `Setup from PLN ${setupFee}`);
        if (params.get("care") === "1") lines.push(pl ? `Opieka przez rok od ${rates[key].care} zł/mies.` : `Annual care from PLN ${rates[key].care}/month`);
        field.value = lines.join("\n") + "\n\n";
    }, [lang, pl, eventLabel]);
    return (
        <>
            <Header />
            <main>
                <Hero />
                <Services />
                <Projects />
                <section className="section band-dark">
                    <div className="container">
                        <SectionTitle>{pl ? "Ile czasu tracisz na przepisywanie danych z Excela?" : "How much time do you spend copying spreadsheet data?"}</SectionTitle>
                        <p className="hero-lead">{pl ? "Pracuję w produkcji. Tworzę kalkulatory wycen i narzędzia do planowania pracy maszyn. Opowiedz mi o jednym zadaniu, które regularnie wykonujesz ręcznie." : "I work in manufacturing and build quoting and scheduling tools. Tell me about one recurring manual task."}</p>
                        <a className="btn btn-primary" href={root + PAGE_PATH.apps[lang]}>{pl ? "Zobacz przykłady aplikacji" : "Explore business tools"}</a>
                    </div>
                </section>
                <Process />
                <div className="container"><a className="more" href={root + PAGE_PATH.guide[lang]}>{pl ? "Jak przygotować domenę, hosting i materiały? Otwórz poradnik klienta →" : "Prepare your domain, hosting and content with the client guide →"}</a></div>
                <About />
                <Faq />
                <Contact />
            </main>
            <Footer />
            <MobileCta />
        </>
    );
}

// Stopka z linkami do podstron „O mnie”, „Kontakt” i polityki prywatności: agenty AI szukają ich na stronie głównej,
// żeby ocenić, czy za stroną stoi prawdziwa firma (rozpoznają je po adresach, kotwice #about i #contact nie wystarczą).
function Footer() {
    const { t, lang, root } = useI18n();
    return (
        <footer className="footer band-dark">
            <div className="container footer-inner mono small muted">
                <span>
                    © {__BUILD_YEAR__} · {t.footer}
                </span>
                <nav className="footer-nav" aria-label={t.footerNav.label}>
                    <a href={root + PAGE_PATH.guide[lang]}>{lang === "pl" ? "Poradnik" : "Guide"}</a>
                    <a href={root + PAGE_PATH.library[lang]}>{lang === "pl" ? "Baza wiedzy" : "Resources"}</a>
                    <a href={root + PAGE_PATH.about[lang]}>{t.footerNav.about}</a>
                    <a href={root + PAGE_PATH.contact[lang]}>{t.footerNav.contact}</a>
                    <a href={root + PAGE_PATH.privacy[lang]} rel="privacy-policy">
                        {t.privacyLink}
                    </a>
                </nav>
            </div>
        </footer>
    );
}

// Podstrony (o mnie, kontakt, polityka prywatności): renderowane tylko przy buildzie (scripts/prerender.mjs), bez JavaScriptu.
export function StaticPage({ lang, page, children }: { lang: Lang; page: SubPage; children?: ReactNode }) {
    return (
        <I18nProvider lang={lang} root={rootFor(PAGE_PATH[page][lang])}>
            <SubPageLayout page={page}>
                {children}
                {page === "about" && <AboutPage />}
                {page === "contact" && <ContactPage />}
                {page === "privacy" && <PrivacyContent />}
            </SubPageLayout>
        </I18nProvider>
    );
}

/** Adres strony głównej w bieżącym języku. */
function useHome() {
    const { lang, root } = useI18n();
    return root + (lang === "en" ? "en/" : "");
}

function SubPageLayout({ page, children }: { page: SubPage; children: ReactNode }) {
    const home = useHome();
    return (
        <>
            <header className="header band-dark">
                <div className="container header-inner">
                    <a href={home} className="logo">
                        <span className="logo-mark" aria-hidden="true">
                            TR
                        </span>
                        <span className="logo-name">{NAME}</span>
                    </a>
                    <LangSwitch paths={PAGE_PATH[page]} />
                    <MobileMenu page={page} />
                </div>
            </header>
            <main className="section">{children}</main>
            <Footer />
        </>
    );
}

function AboutPage() {
    const { t, lang, root } = useI18n();
    return (
        <div className="container about">
            <h1 className="page-title">{t.about.title}</h1>
            <AboutBody />
            <a href={root + PAGE_PATH.contact[lang]} className="btn btn-primary subpage-cta">
                {t.services.ctaButton}
            </a>
        </div>
    );
}

function ContactPage() {
    const { t } = useI18n();
    const home = useHome();
    return (
        <div className="container contact subpage">
            <h1 className="page-title">{t.contact.title}</h1>
            <ContactDetails />
            <a href={`${home}#contact`} className="btn btn-primary subpage-cta">
                {t.contact.formLink}
            </a>
        </div>
    );
}

function PrivacyContent() {
    const { lang } = useI18n();
    const p = privacy[lang];
    const home = useHome();
    return (
        <article className="container privacy">
            <h1>{p.title}</h1>
            <p className="mono small muted">{p.updated}</p>
            {p.sections.map((s) => (
                <section key={s.title}>
                    <h2>{s.title}</h2>
                    {s.blocks.map((block, i) =>
                        typeof block === "string" ? (
                            <p key={i}>{block}</p>
                        ) : (
                            <ul key={i}>
                                {block.map((item) => (
                                    <li key={item}>{item}</li>
                                ))}
                            </ul>
                        ),
                    )}
                </section>
            ))}
            <p>
                <a href={home}>{p.back}</a>
            </p>
        </article>
    );
}
