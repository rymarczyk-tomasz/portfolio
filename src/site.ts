// Adres strony bez końcowego ukośnika, np. "https://twojadomena.pl" (base "./" — może to też być podkatalog).
// Pusty = build pomija wszystko, co wymaga pełnego adresu: canonical, hreflang, og:url, og:image,
// url w JSON-LD, sitemap.xml, linię Sitemap: w robots.txt i <base href> w 404.html.
export const SITE_URL = "https://tomaszrymarczyk.pl";
