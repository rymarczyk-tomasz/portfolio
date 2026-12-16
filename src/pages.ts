import type { Lang } from "./i18n";

/** Podstrony poza stroną główną: sam HTML z scripts/prerender.mjs, poradnik i wycena mają dodatkowe skrypty. */
export const offers = ["website", "landing", "shop", "apps"] as const;
export type SubPage =
    "library" | "materials" | "hosting" | "costs" | (typeof offers)[number] | "guide" | "story" | "pricing" | "about" | "contact" | "privacy";

// Adresy względem katalogu głównego strony. Angielskie słowa w adresach (about, contact, privacy) są celowo
// także w wersji polskiej: po nich agenty AI i testy (np. „widoczność AI” Hostingera) rozpoznają te strony.
// Treść jest w języku danej wersji.
export const PAGE_PATH: Record<SubPage, Record<Lang, string>> = {
    library: { pl: "baza-wiedzy/", en: "en/resources/" },
    materials: { pl: "baza-wiedzy/materialy-do-strony/", en: "en/resources/website-content/" },
    hosting: { pl: "baza-wiedzy/hosting-czy-vps/", en: "en/resources/hosting-or-vps/" },
    costs: { pl: "baza-wiedzy/koszt-utrzymania-strony/", en: "en/resources/running-costs/" },
    website: { pl: "strony-internetowe-elblag/", en: "en/business-websites/" },
    landing: { pl: "landing-page/", en: "en/landing-page/" },
    shop: { pl: "sklepy-internetowe/", en: "en/online-shops/" },
    apps: { pl: "aplikacje-dla-firm/", en: "en/business-apps/" },
    story: { pl: "realizacje/street-show/", en: "en/work/street-show/" },
    pricing: { pl: "wycena/", en: "en/pricing/" },
    guide: { pl: "poradnik/", en: "en/guide/" },
    about: { pl: "about/", en: "en/about/" },
    contact: { pl: "contact/", en: "en/contact/" },
    privacy: { pl: "privacy-policy.html", en: "en/privacy-policy.html" },
};

/** Ścieżka z podstrony do katalogu głównego: "" → "./", "en/" i "about/" → "../", "en/about/" → "../../". */
export const rootFor = (path: string) => "../".repeat(path.split("/").length - 1) || "./";
