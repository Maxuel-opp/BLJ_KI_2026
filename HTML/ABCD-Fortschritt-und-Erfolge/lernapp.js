"use strict";

const demoSubjects = [
  { name: "Mathe", abgeschlossen: 3, gesamt: 6 },
  { name: "Deutsch", abgeschlossen: 2, gesamt: 5 },
  { name: "Alltag", abgeschlossen: 1, gesamt: 5 },
  { name: "Spiele", abgeschlossen: 0, gesamt: 4 },
];
const subjectSymbols = new Map([
  ["Mathe", "123"], ["Mathematik", "123"], ["Deutsch", "Aa"], ["Alltag", "⌂"], ["Spiele", "★"],
]);
const subjectColors = new Map([
  ["Mathe", "mint"], ["Mathematik", "mint"], ["Deutsch", "blue"], ["Alltag", "pink"], ["Spiele", "yellow"],
]);
const achievements = [
  { name: "Lernstarter", modules: 1, description: "Schliesse dein erstes Modul ab." },
  { name: "Wissenssammler", modules: 3, description: "Schliesse 3 Module ab." },
  { name: "Lernprofi", modules: 5, description: "Schliesse 5 Module ab." },
];

function element(tag, className, value) {
  const item = document.createElement(tag);
  if (className) item.className = className;
  if (value !== undefined) item.textContent = value;
  return item;
}

function emblem(symbol, className) {
  const item = element("span", "emblem " + className, symbol);
  item.setAttribute("aria-hidden", "true");
  return item;
}

function normalizeSubjects(data) {
  return data
    .filter((subject) => subject && typeof subject.name === "string" && subject.name.trim())
    .map((subject) => {
      const name = subject.name.trim();
      const total = Number.isSafeInteger(subject.gesamt) && subject.gesamt > 0 ? subject.gesamt : 0;
      const done = Number.isSafeInteger(subject.abgeschlossen) ? subject.abgeschlossen : 0;
      return { name, total, done: Math.max(0, Math.min(total, done)) };
    });
}

function progressPercent(done, total) {
  return total === 0 ? 0 : Math.round(done / total * 100);
}

function renderProgress(subjects, done, total) {
  const percent = progressPercent(done, total);
  document.querySelector(".ring").style.setProperty("--percent", percent + "%");
  document.querySelector("#ring-percent").textContent = percent + " %";
  document.querySelector("#progress-summary").textContent = total
    ? percent + " % erreicht · " + done + " von " + total + " Modulen abgeschlossen"
    : "Noch keine Module vorhanden.";
  document.querySelector("#stat-done").textContent = done;
  document.querySelector("#stat-open").textContent = total - done;
  const finished = subjects.filter((subject) => subject.total > 0 && subject.done === subject.total).length;
  document.querySelector("#stat-subjects").textContent = finished + " / " + subjects.length;

  const rows = subjects.map(({ name, total, done }) => {
    const row = element("li");
    const details = element("div", "row-text");
    details.append(element("strong", "", name));
    if (total > 0) {
      const progress = element("progress");
      progress.max = total;
      progress.value = done;
      progress.setAttribute("aria-label", "Abgeschlossene Module in " + name);
      details.append(progress);
    }
    const symbol = subjectSymbols.get(name) ?? Array.from(name)[0].toUpperCase();
    row.append(emblem(symbol, "subject-" + (subjectColors.get(name) ?? "neutral")), details);
    const figures = element("div", "subject-figures");
    figures.append(element("strong", "", progressPercent(done, total) + " %"));
    figures.append(element("span", "", total ? done + " / " + total : "Keine Module"));
    row.append(figures);
    return row;
  });
  document.querySelector("#subjects").replaceChildren(
    ...(rows.length ? rows : [element("li", "empty", "Es sind noch keine Fächer vorhanden.")])
  );
}

function renderAchievements(done) {
  const unlockedCount = achievements.filter((award) => done >= award.modules).length;
  document.querySelector("#awards-summary").textContent =
    unlockedCount + " von " + achievements.length + " Auszeichnungen freigeschaltet";
  const rows = achievements.map((award) => {
    const unlocked = done >= award.modules;
    const row = element("li", unlocked ? "" : "locked");
    const details = element("div", "row-text");
    const goal = Math.min(done, award.modules) + "/" + award.modules;
    details.append(element("strong", "", award.name));
    details.append(element("small", "", award.description + " (" + goal + ")"));
    row.append(emblem("★", "award"), details);
    const status = element("span", "status");
    const statusIcon = element("span", "", unlocked ? "✓" : "○");
    statusIcon.setAttribute("aria-hidden", "true");
    status.append(statusIcon, unlocked ? " Erreicht" : " Offen");
    row.append(status);
    return row;
  });
  document.querySelector("#awards").replaceChildren(...rows);
}

function render() {
  const connected = Array.isArray(window.lernstandDaten);
  const subjects = normalizeSubjects(connected ? window.lernstandDaten : demoSubjects);
  const done = subjects.reduce((sum, subject) => sum + subject.done, 0);
  const total = subjects.reduce((sum, subject) => sum + subject.total, 0);
  document.querySelector("#data-note").hidden = connected;

  if (document.querySelector("main").dataset.page === "progress") {
    renderProgress(subjects, done, total);
  } else {
    renderAchievements(done);
  }
}

const viewButtons = document.querySelectorAll("[data-view]");
viewButtons.forEach((button) => {
  button.addEventListener("click", () => {
    viewButtons.forEach((viewButton) => {
      const active = button === viewButton;
      viewButton.setAttribute("aria-pressed", String(active));
      document.getElementById(viewButton.dataset.view).hidden = !active;
    });
  });
});
window.addEventListener("lernstand:aktualisiert", render);
render();
