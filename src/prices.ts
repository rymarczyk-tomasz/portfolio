export const rates = {
    website: { price: 2200, care: 150, minutes: 30, pl: "2–3 tygodnie", en: "2–3 weeks" },
    landing: { price: 1200, care: 100, minutes: 15, pl: "5–10 dni", en: "5–10 days" },
    shop: { price: 4500, care: 300, minutes: 60, pl: "3–6 tygodni", en: "3–6 weeks" },
    apps: { price: 0, care: 300, minutes: 60, pl: "Termin po konsultacji", en: "Timing by agreement" },
};
export const setupFee = 250;
export function rateLabel(key: keyof typeof rates, lang: "pl" | "en") {
    const rate = rates[key];
    const label = lang === "pl" ? (rate.price ? `Od ${rate.price} zł` : "Indywidualnie") : rate.price ? `From PLN ${rate.price}` : "Custom quote";
    return label + " · " + rate[lang];
}
