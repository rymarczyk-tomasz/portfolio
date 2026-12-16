const pl = document.documentElement.lang === "pl";
const form = document.querySelector(".estimate");
const select = form.querySelector("#kind");
const setup = form.querySelector("#setup");
const care = form.querySelector("#care");
const link = form.querySelector("#estimate-link");
const target = new URL(link.href);
const preset = new URLSearchParams(location.search).get("service");
if ([...select.options].some((option) => option.value === preset)) select.value = preset;
function update() {
    const { price, care: fee } = select.selectedOptions[0].dataset;
    const monthly = care.checked ? Number(fee) : 0;
    const upfront = Number(price) + (setup.checked ? Number(setup.value) : 0);
    const total = upfront + monthly * 12;
    const custom = Number(price) === 0;
    const prefix = custom ? (pl ? "Wycena aplikacji indywidualna. Dodatki" : "App quoted separately. Extras") : pl ? "Pierwszy rok" : "First year";
    form.querySelector("#sum").textContent = pl
        ? `${prefix} od ${total} zł · ${upfront} zł jednorazowo + ${monthly} zł/mies.`
        : `${prefix} from PLN ${total} · PLN ${upfront} once + PLN ${monthly}/month`;
    if (custom && !total) form.querySelector("#sum").textContent = pl ? "Aplikację wyceniam indywidualnie." : "Custom app quote required.";
    target.searchParams.set("service", select.value);
    link.href = target.href;
}
form.addEventListener("change", update);
update();
form.hidden = false;
