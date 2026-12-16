import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import "@fontsource-variable/inter/wght.css";
import "@fontsource-variable/space-grotesk/wght.css";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";
import "./index.css";
import App from "./App";
import type { Lang } from "./i18n";

// Język ustawia prerendering w <html lang>, w dev robi to plugin w vite.config.ts.
const lang: Lang = document.documentElement.lang === "en" ? "en" : "pl";
const root = document.getElementById("root")!;
const app = (
    <StrictMode>
        <App lang={lang} />
    </StrictMode>
);

// Po buildzie #root zawiera gotowy HTML i React go tylko ożywia; w dev jest pusty.
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);
