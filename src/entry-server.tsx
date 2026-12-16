import { renderToString } from "react-dom/server";
import { Resource, resources } from "./Resource";
import App, { StaticPage } from "./App";
import { CITY, EMAIL, GITHUB, LINKEDIN, NAME, PHONE } from "./config";
import { projects } from "./data/projects";
import { dict, type Lang } from "./i18n";
import { PAGE_PATH, rootFor, type SubPage } from "./pages";
import { privacy } from "./privacy";
import { SITE_URL } from "./site";

export { SITE_URL, PAGE_PATH, rootFor };

type Page = "home" | SubPage;
const pageList: Page[] = ["home", ...Object.keys(PAGE_PATH) as SubPage[]];

// Wywoływane przez scripts/prerender.mjs dla każdej wersji językowej.
export function render(lang: Lang) {
    return renderToString(<App lang={lang} />);
}

/** Podstrona (o mnie, kontakt, polityka prywatności): HTML generowany podczas budowania. */
export function renderPage(lang: Lang, page: SubPage) {
    return renderToString(<StaticPage lang={lang} page={page}>{page in resources && <Resource page={page} />}</StaticPage>);
}

const langs: Lang[] = ["pl", "en"];
const locales: Record<Lang, string> = { pl: "pl_PL", en: "en_GB" };
const site = SITE_URL.replace(/\/+$/, "");

/** Pełny adres podstrony w danym języku; pusty, dopóki nie ma SITE_URL. */
export const pageUrl = (lang: Lang, page: Page = "home") => {
    if (!site) return "";
    return page === "home" ? `${site}/${lang === "en" ? "en/" : ""}` : `${site}/${PAGE_PATH[page][lang]}`;
};

/** Tytuł i opis podstrony do <head>. */
function pageMeta(lang: Lang, page: Page) {
    const t = dict[lang];
    if (page in resources) {
        const [title, description] = resources[page as keyof typeof resources][lang];
        return { title: title + " | " + NAME, description };
    }
    switch (page) {
        case "about":
            return { title: `${t.about.title} · ${NAME}`, description: t.about.p1 };
        case "contact":
            return { title: `${t.contact.title} · ${NAME}`, description: t.contact.lead };
        case "privacy":
            return { title: `${privacy[lang].title} · ${NAME}`, description: privacy[lang].description };
        default:
            return { title: t.meta.title, description: t.meta.description };
    }
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
// JSON w <script>: bez „</script>” w treści
const ldJson = (data: object) => `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, "\\u003c")}</script>`;

// Tagi w <head> dla danego języka (scripts/prerender.mjs wstawia je w miejsce <!--app-head-->).
// notFound: wersja do 404.html — noindex, bez canonical i hreflang.
// page inny niż "home": podstrona — własny tytuł i opis, bez danych strukturalnych.
export function head(lang: Lang, { notFound = false, page = "home" }: { notFound?: boolean; page?: Page } = {}) {
    const t = dict[lang];
    const url = pageUrl(lang, page);
    const { title, description } = pageMeta(lang, page);
    const meta = (attr: "name" | "property", key: string, content: string) => `<meta ${attr}="${key}" content="${esc(content)}" />`;
    const tags = [
        `<title>${esc(title)}</title>`,
        meta("name", "description", description),
        notFound && meta("name", "robots", "noindex"),
        meta("property", "og:type", "website"),
        meta("property", "og:title", title),
        meta("property", "og:description", description),
        meta("property", "og:locale", locales[lang]),
        ...langs.filter((l) => l !== lang).map((l) => meta("property", "og:locale:alternate", locales[l])),
    ];

    if (site) {
        if (!notFound) {
            tags.push(
                `<link rel="canonical" href="${url}" />`,
                ...langs.map((l) => `<link rel="alternate" hreflang="${l}" href="${pageUrl(l, page)}" />`),
                `<link rel="alternate" hreflang="x-default" href="${pageUrl("pl", page)}" />`,
                meta("property", "og:url", url),
                // Wersja strony dla agentów AI (Markdown) i polityka prywatności jako standardowe typy linków
                `<link rel="alternate" type="text/markdown" href="${site}/llms.txt" />`,
                `<link rel="privacy-policy" href="${pageUrl(lang, "privacy")}" />`,
            );
        }
        tags.push(
            meta("property", "og:image", `${site}/og-image.png`),
            meta("property", "og:image:width", "1200"),
            meta("property", "og:image:height", "630"),
            meta("name", "twitter:card", "summary_large_image"),
        );
    }

    if (page !== "home") return tags.filter(Boolean).join("\n        ");

    // Firma, osoba i strona jako jeden graf: obiekty odwołują się do siebie przez @id (bez SITE_URL — sama firma).
    const id = (name: string) => (site ? { "@id": `${site}/#${name}` } : {});
    const business = {
        "@type": ["ProfessionalService", "LocalBusiness"],
        ...id("business"),
        name: `${NAME} · Web Developer`,
        description: t.meta.description,
        ...(site && { url, image: `${site}/og-image.png` }),
        telephone: PHONE,
        email: EMAIL,
        founder: site ? id("person") : { "@type": "Person", name: NAME },
        address: { "@type": "PostalAddress", addressLocality: CITY, addressRegion: "warmińsko-mazurskie", addressCountry: "PL" },
        areaServed: [
            { "@type": "City", name: CITY },
            { "@type": "Country", name: lang === "pl" ? "Polska" : "Poland" },
        ],
        knowsLanguage: langs,
        sameAs: [GITHUB, LINKEDIN],
    };
    const person = {
        "@type": "Person",
        ...id("person"),
        name: NAME,
        jobTitle: "Web Developer",
        worksFor: id("business"),
        knowsAbout: ["React", "TypeScript", "Node.js", ...(lang === "pl" ? ["strony internetowe", "sklepy internetowe"] : ["websites", "online shops"])],
        sameAs: [GITHUB, LINKEDIN],
    };
    const website = { "@type": "WebSite", ...id("website"), name: NAME, url: pageUrl("pl"), inLanguage: langs, publisher: id("business") };

    tags.push(
        ldJson(site ? { "@context": "https://schema.org", "@graph": [business, person, website] } : { "@context": "https://schema.org", ...business }),
        // Te same pytania i odpowiedzi co w sekcji FAQ na stronie
        ldJson({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            inLanguage: lang,
            mainEntity: t.faq.items.map((item) => ({
                "@type": "Question",
                name: item.q,
                acceptedAnswer: { "@type": "Answer", text: item.a },
            })),
        }),
    );

    return tags.filter(Boolean).join("\n        ");
}

/** sitemap.xml: strona główna i podstrony w obu wersjach językowych; null bez SITE_URL. */
export function sitemap(lastmod: string) {
    if (!site) return null;
    const urls = pageList
        .flatMap((page) => {
            const alternates = [...langs.map((l) => [l, pageUrl(l, page)]), ["x-default", pageUrl("pl", page)]]
                .map(([hreflang, href]) => `    <xhtml:link rel="alternate" hreflang="${hreflang}" href="${href}" />`)
                .join("\n");
            return langs.map((l) => `  <url>\n    <loc>${pageUrl(l, page)}</loc>\n    <lastmod>${lastmod}</lastmod>\n${alternates}\n  </url>`);
        })
        .join("\n");
    return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>
`;
}

/** robots.txt; Content-Signal: treści można pokazywać w wyszukiwarkach i odpowiedziach AI, ale nie trenować na nich modeli. Linia Sitemap: tylko z SITE_URL. */
export function robots() {
    return ["User-agent: *", "Content-Signal: search=yes, ai-input=yes, ai-train=no", "Allow: /", ...(site ? [`Sitemap: ${site}/sitemap.xml`] : [])].join("\n") + "\n";
}

/** llms.txt: treść strony (PL) w Markdownie dla agentów AI; null bez SITE_URL. Ten sam plik dostaje agent, który prosi o text/markdown (public/.htaccess). */
export function llms() {
    if (!site) return null;
    const t = dict.pl;
    const tagline = t.hero.title.replace(/\u00A0/g, " ");
    return `# ${NAME} · ${tagline[0].toLowerCase()}${tagline.slice(1)}

> ${t.meta.description}

Pracuję sam, bez pośredników: ${CITY} i zdalnie. Wersja angielska strony: ${pageUrl("en")}

## ${t.services.title}

${t.services.items.map((s) => `- **${s.name}** (${s.forWhom}): ${s.points.join("; ")}`).join("\n")}

## ${t.projects.title}

${projects.map((p) => `- [${p.name}](${p.live}): ${p.category.pl}. ${p.summary.pl}${p.note ? ` (${p.note.pl})` : ""}`).join("\n")}

## Współpraca

${t.process.steps.map((s, i) => `${i + 1}. **${s.name}**: ${s.text}`).join("\n")}

## ${t.about.title}

${t.about.p1}

${t.about.p3}

## FAQ

${t.faq.items.map((f) => `- **${f.q}** ${f.a}`).join("\n")}

## ${t.contact.title}

- Telefon: ${PHONE}
- E-mail: ${EMAIL}
- Formularz: ${pageUrl("pl")}#contact
- [${t.privacyLink}](${pageUrl("pl", "privacy")})
- [GitHub](${GITHUB}), [LinkedIn](${LINKEDIN})
`;
}
