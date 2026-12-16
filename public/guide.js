const el = (id) => document.getElementById(id);
const pl = document.documentElement.lang === "pl";
const url = new URL(location.href);
const steps = [...document.querySelectorAll("#guide .step")];
const project = el("project"),
    plan = el("plan"),
    save = el("save");
for (const field of [project, plan]) {
    const value = url.searchParams.get(field.id);
    if ([...field.options].some((o) => o.value === value)) field.value = value;
}
for (const id of ["domain", "host"]) el(id).checked = url.searchParams.get(id) === "1";
const key = "tr-guide-v1";
let saved = {};
function fail() {
    save.checked = false;
    el("feedback").textContent = pl ? "Pamięć niedostępna. Sprawdź dane witryny w przeglądarce." : "Storage unavailable. Check browser site data.";
}
try {
    const raw = localStorage.getItem(key);
    if (raw) {
        const data = JSON.parse(raw);
        for (const id of ["site", "app", "shop", "events"]) if (Array.isArray(data?.[id])) saved[id] = data[id];
        save.checked = true;
    }
} catch {
    fail();
}
function update(restore = false) {
    const type = project.value;
    const host = el("host").checked;
    el("server").hidden = host || type === "site" || type === "events";
    const groups = [
        "all",
        type,
        el("domain").checked ? "domain" : "newdomain",
        host ? "host" : type === "site" ? "site" : type === "events" ? "vps" : plan.value,
    ];
    let done = 0,
        total = 0;
    const completed = [];
    for (const row of steps) {
        const box = row.querySelector("input");
        row.hidden = !groups.includes(row.dataset.group) || (host && row.dataset.group === "site");
        if (restore) box.checked = saved[type]?.includes(box.id) ?? false;
        if (box.checked) completed.push(box.id);
        if (!row.hidden) {
            total++;
            if (box.checked) done++;
        }
    }
    saved[type] = completed;
    el("count").textContent = done + " / " + total + (done === total ? (pl ? " · Gotowe" : " · Done") : "");
    const bar = document.querySelector("progress");
    bar.max = total;
    bar.value = done;
    const link = new URL(location.pathname, location.origin);
    link.searchParams.set("project", type);
    if (!el("server").hidden) link.searchParams.set("plan", plan.value);
    for (const id of ["domain", "host"]) if (el(id).checked) link.searchParams.set(id, "1");
    history.replaceState(null, "", link);
    document.querySelectorAll("[hreflang]").forEach((a) => {
        if (a.tagName === "A") a.search = link.search;
    });
    if (save.checked)
        try {
            localStorage.setItem(key, JSON.stringify(saved));
        } catch {
            fail();
        }
}
el("guide").addEventListener("change", (e) => {
    el("feedback").textContent = "";
    if (e.target === save && !save.checked)
        try {
            localStorage.removeItem(key);
        } catch {
            fail();
        }
    update(e.target === project);
});
el("share").onclick = async () => {
    try {
        await navigator.clipboard.writeText(location.href);
        el("feedback").textContent = pl ? "Skopiowano link bez postępu." : "Setup link copied without progress.";
    } catch {
        el("feedback").textContent = location.href;
    }
};
update(true);
document.querySelector(".settings").hidden = false;
