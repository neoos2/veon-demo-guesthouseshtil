// Day switch «Пн–чт / Пт–нд»: shows the room prices of the chosen days and marks matching prices
// of the water house and the bathhouse. Without scripts every price is visible with its days.
const root = document.documentElement;
const buttons = Array.from(document.querySelectorAll<HTMLButtonElement>("[data-days] .days__btn"));
const status = document.querySelector<HTMLElement>("[data-days-status]");
const labels: Record<string, string> = { wk: "Показано ціни з понеділка по четвер", we: "Показано ціни з п'ятниці по неділю" };

function setDay(day: string, announce: boolean): void {
  root.dataset.day = day;
  for (const b of buttons) b.setAttribute("aria-pressed", String(b.dataset.day === day));
  if (announce && status) status.textContent = labels[day] ?? "";
  if (!announce) return;
  for (const p of document.querySelectorAll<HTMLElement>("[data-price]")) {
    p.classList.remove("is-swapped");
    void p.offsetWidth; // restart the short swap animation
    p.classList.add("is-swapped");
  }
}

if (buttons.length) {
  const wd = new Date().getDay(); // 0 = Sunday
  setDay(wd === 0 || wd >= 5 ? "we" : "wk", false);
  for (const b of buttons) b.addEventListener("click", () => setDay(b.dataset.day ?? "wk", true));
}
