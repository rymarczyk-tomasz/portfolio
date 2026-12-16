import { useI18n } from "./i18n";

export function Examples() {
    const { lang } = useI18n();
    const pl = lang === "pl";
    return (
        <section>
            <h2>{pl ? "Dwie koncepcje strony firmowej" : "Two business website concepts"}</h2>
            <p>
                {pl
                    ? "To przykładowe projekty dla fikcyjnych firm. Rozwiń ofertę, żeby zobaczyć, co klient może sprawdzić przed telefonem."
                    : "These are fictional businesses. Expand their services to see what customers can find before calling."}
            </p>
            <div className="concept motor">
                <small>01 / PORT AUTO · ELBLĄG</small>
                <h3>{pl ? "Serwis auta przed długą trasą" : "Road trip vehicle check"}</h3>
                <p>{pl ? "Pon.–pt. 7–17 · sob. 8–13" : "Mon–Fri 7–17 · Sat 8–13"}</p>
                <details>
                    <summary>{pl ? "Co obejmuje przegląd?" : "What’s included?"}</summary>
                    <p>
                        {pl
                            ? "Sprawdzimy hamulce, opony, oświetlenie i poziom płynów. Przed rozmową przygotuj markę, model i rok produkcji auta."
                            : "We check brakes, tyres, lights and fluids. Have your make, model and year ready when calling."}
                    </p>
                </details>
            </div>
            <div className="concept studio">
                <small>02 / STUDIO LIPA · ELBLĄG</small>
                <h3>{pl ? "Ceramika od pierwszej miski" : "Your first pottery workshop"}</h3>
                <p>{pl ? "Warsztaty dla początkujących · 2 godziny" : "Beginners’ class · 2 hours"}</p>
                <details>
                    <summary>{pl ? "Terminy i koszt warsztatów" : "Dates and fees"}</summary>
                    <p>
                        {pl
                            ? "Środy o 18.00 i soboty o 10.00. W cenie 160 zł od osoby są materiały i wypał. Przy zapisie podaj termin i liczbę osób."
                            : "Wednesdays at 6 pm and Saturdays at 10 am. PLN 160 per person includes materials and firing. Include date and group size when booking."}
                    </p>
                </details>
            </div>
        </section>
    );
}
