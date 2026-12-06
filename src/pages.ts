import type { Lang } from "./i18n";

/** Podstrony poza stroną główną: sam HTML z scripts/prerender.mjs, bez JavaScriptu. */
export type SubPage = "about" | "contact" | "privacy";

// Adresy względem katalogu głównego strony. Angielskie słowa w adresach (about, contact, privacy) są celowo
// także w wersji polskiej: po nich agenty AI i testy (np. „widoczność AI” Hostingera) rozpoznają te strony.
// Treść jest w języku danej wersji.
export const PAGE_PATH: Record<SubPage, Record<Lang, string>> = {
    about: { pl: "about/", en: "en/about/" },
    contact: { pl: "contact/", en: "en/contact/" },
    privacy: { pl: "privacy-policy.html", en: "en/privacy-policy.html" },
};

/** Ścieżka z podstrony do katalogu głównego: "" → "./", "en/" i "about/" → "../", "en/about/" → "../../". */
export const rootFor = (path: string) => "../".repeat(path.split("/").length - 1) || "./";
