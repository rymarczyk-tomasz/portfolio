// Build z prerenderingiem: dist/index.html (PL) i dist/en/index.html (EN) zawierają gotowy HTML,
// a React w przeglądarce tylko go ożywia (hydrateRoot w src/entry-client.tsx).
// Podstrony z src/pages.ts (about/, contact/, privacy-policy.html i ich wersje w en/) to sam HTML, bez JavaScriptu.
// Uruchom: npm run build
import { execSync } from "node:child_process";
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { fileURLToPath, pathToFileURL } from "node:url";
import { build } from "vite";

const root = fileURLToPath(new URL("..", import.meta.url));
const dist = `${root}dist`;
const distSsr = `${root}dist-ssr`;

execSync("npx tsc -b", { cwd: root, stdio: "inherit" });

// 1. Klient do dist/
await build({ root });

// 2. Wersja serwerowa, tylko do wygenerowania HTML
await build({ root, publicDir: false, logLevel: "warn", build: { ssr: "src/entry-server.tsx", outDir: distSsr } });

// 3. HTML dla każdego języka (treść z render(), tagi w <head> z head(); oba w src/entry-server.tsx)
const { render, renderPage, head, robots, sitemap, llms, SITE_URL, PAGE_PATH, rootFor } = await import(pathToFileURL(`${distSsr}/entry-server.js`).href);
let template = await readFile(`${dist}/index.html`, "utf-8");

// CSS (ok. 14 kB) wklejony w <head> zamiast osobnego pliku: strona rysuje się bez czekania na drugie zapytanie.
template = await replaceAsync(template, /<link rel="stylesheet" crossorigin href="\.\/(assets\/[^"]+\.css)">/, async (_, file) => `<style>${await readFile(`${dist}/${file}`, "utf-8")}</style>`);

// Podstrony (o mnie, kontakt, polityka prywatności) bez skryptu aplikacji
const staticTemplate = template.replace(/\n\s*<script type="module"[^>]*><\/script>/, "");

const pages = [
    { lang: "pl", path: "index.html", html: () => render("pl"), head: () => head("pl"), template },
    { lang: "en", path: "en/index.html", html: () => render("en"), head: () => head("en"), template },
    ...Object.entries(PAGE_PATH).flatMap(([page, paths]) =>
        Object.entries(paths).map(([lang, path]) => ({
            lang,
            // katalog (about/) dostaje index.html, plik (privacy-policy.html) zostaje
            path: path.endsWith("/") ? `${path}index.html` : path,
            html: () => renderPage(lang, page),
            head: () => head(lang, { page }),
            template: staticTemplate,
        })),
    ),
];

for (const page of pages) {
    const file = `${dist}/${page.path}`;
    let html = page.template.replace('<html lang="pl">', `<html lang="${page.lang}">`);
    // base "./": strona w podkatalogu (en/, about/, en/about/) musi z każdą ścieżką do pliku wyjść odpowiednio wyżej.
    const up = rootFor(page.path);
    if (up !== "./") html = html.replaceAll('="./', `="${up}`);
    html = html.replace("<!--app-head-->", page.head).replace("<!--app-html-->", page.html);
    await mkdir(fileURLToPath(new URL(".", pathToFileURL(file))), { recursive: true });
    await writeFile(file, html);
    console.log(`prerender: dist/${page.path} (${page.lang})`);
}

// Hostinger (ErrorDocument w public/.htaccess) i GitHub Pages pokazują 404.html dla nieznanych adresów: wersja PL z noindex.
// Z SITE_URL dostaje <base href>, żeby względne ścieżki do plików działały pod dowolnym adresem.
let notFound = template.replace("<!--app-head-->", () => head("pl", { notFound: true })).replace("<!--app-html-->", () => render("pl"));
if (SITE_URL) notFound = notFound.replace('<meta charset="UTF-8" />', (m) => `${m}\n        <base href="${SITE_URL.replace(/\/+$/, "")}/" />`);
await writeFile(`${dist}/404.html`, notFound);

// robots.txt zawsze, sitemap.xml i llms.txt tylko z SITE_URL
await writeFile(`${dist}/robots.txt`, robots());
const map = sitemap(new Date().toISOString().slice(0, 10));
if (map) await writeFile(`${dist}/sitemap.xml`, map);
const markdown = llms();
if (markdown) await writeFile(`${dist}/llms.txt`, markdown);
console.log(`robots.txt${map ? ", sitemap.xml, llms.txt" : " (bez SITE_URL: bez sitemap.xml i llms.txt)"}`);

// 4. Sprzątanie
await rm(distSsr, { recursive: true, force: true });

async function replaceAsync(text, pattern, replacer) {
    const match = text.match(pattern);
    return match ? text.slice(0, match.index) + (await replacer(...match)) + text.slice(match.index + match[0].length) : text;
}
