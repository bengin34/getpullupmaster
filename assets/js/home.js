// Same rule as the app (pullUpMaster src/engine/estimate.ts, profile.current = 0, no sessions yet).
const estimateWeeks = (days, kit) =>
  Math.min(20, Math.max(2, Math.ceil((10 * (kit === "None" ? 1 : 0.9)) / (days / 3))));

// Example spread of training days, Monday = 0.
const TRAINING_DAYS = { 2: [0, 3], 3: [0, 2, 4], 4: [0, 1, 3, 5], 5: [0, 1, 2, 4, 5] };

// Whole weeks from the Monday before `start` to the Sunday after the target day.
function planDays(start, weeks, days) {
  const at = (n) => new Date(start.getFullYear(), start.getMonth(), start.getDate() + n);
  const lead = (start.getDay() + 6) % 7;
  const target = weeks * 7;
  const last = target + 6 - lead;
  return Array.from({ length: lead + last + 1 }, (_, i) => {
    const n = i - lead;
    const kind = n === target ? "goal" : n < 0 || n > target ? "out" : TRAINING_DAYS[days].includes(i % 7) ? "on" : "off";
    return { date: at(n), kind };
  });
}

if (typeof module !== "undefined") module.exports = { estimateWeeks, planDays };

if (typeof document !== "undefined") {
  const lang = document.documentElement.lang;
  const $ = (name) => document.querySelector("[data-" + name + "]");
  const form = $("picker");
  const long = new Intl.DateTimeFormat(lang, { day: "numeric", month: "long" });
  const month = new Intl.DateTimeFormat(lang, { month: "short" });

  const render = () => {
    const days = Number(form.elements.days.value);
    const weeks = estimateWeeks(days, form.elements.kit.value);
    const cells = planDays(new Date(), weeks, days);
    const date = long.format(cells.find((c) => c.kind === "goal").date);

    $("date").textContent = date;
    $("date").style.setProperty("--chars", date.length);
    $("out").textContent = $("out").dataset.out.replace("{w}", weeks);
    $("sessions").textContent = weeks * days;
    $("days").replaceChildren(
      ...cells.map(({ date, kind }, i) => {
        const cell = document.createElement("span");
        cell.className = kind;
        cell.style.setProperty("--i", i);
        cell.textContent = date.getDate();
        if (i === 0 || date.getDate() === 1) cell.dataset.month = month.format(date).replace(".", "");
        return cell;
      })
    );
  };
  form.addEventListener("change", render);
  form.addEventListener("submit", (event) => event.preventDefault());
  $("sheet").hidden = false;
  render();

  // The pinned store bar is noise while the page's own store buttons are on screen.
  const bar = document.querySelector(".sticky-cta");
  const seen = new Set();
  const watcher = new IntersectionObserver((entries) => {
    entries.forEach((entry) => seen[entry.isIntersecting ? "add" : "delete"](entry.target));
    bar.classList.toggle("is-away", seen.size > 0);
  });
  document.querySelectorAll(".stores").forEach((node) => watcher.observe(node));
}
