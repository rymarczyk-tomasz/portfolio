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
    const money = (n) => (pl ? `${n} zł` : `PLN ${n}`);
    const from = pl ? "Od " : "From ";
    const individual = pl ? "Indywidualnie" : "Custom quote";
    form.querySelector("#monthly").textContent = from + money(fee) + (pl ? " miesięcznie" : " per month");
    form.querySelector("#amount-base").textContent = custom ? individual : money(price);
    form.querySelector("#amount-setup").textContent = setup.checked ? money(setup.value) : "—";
    form.querySelector("#amount-care").textContent = monthly ? money(monthly * 12) : "—";
    form.querySelector("#sum-label").textContent =
        custom && total ? (pl ? "Same dodatki · pierwszy rok" : "Extras only · first year") : pl ? "Pierwszy rok" : "First year";
    form.querySelector("#sum").textContent = custom && !total ? individual : from + money(total);
    target.searchParams.set("service", select.value);
    target.searchParams.set("estimate", "1");
    target.searchParams.set("setup", setup.checked ? "1" : "0");
    target.searchParams.set("care", care.checked ? "1" : "0");
    link.href = target.href;
}
form.addEventListener("change", update);
update();
form.hidden = false;
