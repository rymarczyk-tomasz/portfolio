import { useI18n } from "./i18n";

const screens = [
    { file: "dashboard", pl: "Pulpit", en: "Dashboard", title: "Liczba zgłoszeń, wolne miejsca i sprawy do rozpatrzenia", description: "Application counts, available places and pending tasks" },
    { file: "zgloszenia", pl: "Zgłoszenia", en: "Applications", title: "Lista aut i podgląd zgłoszenia z decyzją organizatora", description: "Car list and application review with organiser decisions" },
    { file: "raport", pl: "Raport", en: "Report", title: "Podsumowanie edycji z opłatami i godzinami wjazdów", description: "Event summary with fees and entry times" },
];

export function PanelGallery() {
    const { root, lang } = useI18n();
    const pl = lang === "pl";
    return (
        <section className="panel-preview">
            <h2>{pl ? "Panel organizatora" : "Organiser dashboard"}</h2>
            <p>{pl ? "Zobacz, jak organizator obsługuje wydarzenie. Zrzuty przedstawiają wersję demonstracyjną z przykładowymi danymi. Grafiki samochodów wygenerowano przy użyciu AI." : "Explore the organiser tools. These screenshots use demonstration data and AI-generated car images."}</p>
            <fieldset>
                <legend>{pl ? "Wybierz widok" : "Choose a view"}</legend>
                {screens.map((screen, i) => (
                    <label key={screen.file}>
                        <input type="radio" name="panel" value={screen.file} defaultChecked={i === 0}/>
                        {screen[lang]}
                    </label>
                ))}
                {screens.map((screen) => {
                    const url = root + "street-show/" + screen.file + ".webp";
                    return (
                        <figure key={screen.file} className={screen.file}>
                            <a href={url} target="_blank" rel="noopener noreferrer" className="more">
                                <img src={url} alt={pl ? screen.title : screen.description} width="1400" height={screen.file === "raport" ? 1080 : 910} loading="lazy"/>
                                {pl ? "Otwórz pełny rozmiar" : "Open full size"} ↗
                            </a>
                        </figure>
                    );
                })}
            </fieldset>
        </section>
    );
}
