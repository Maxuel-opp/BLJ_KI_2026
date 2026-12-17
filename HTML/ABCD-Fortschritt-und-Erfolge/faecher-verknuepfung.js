"use strict";

(() => {
  const courses = [
    ["mathematik", "Mathematik", matheModule],
    ["deutsch", "Deutsch", deutschModule],
    ["englisch", "Englisch", englischModule],
    ["biologie", "Biologie", biologieModule],
  ];
  if (!kinder.aktiv()) {
    const view = document.querySelector('main').dataset.page === 'progress' ? 'fortschritt' : 'erfolge';
    location.replace('../index.html?ansicht=' + view + '#profilwahl');
    return;
  }
  const prefix = kinder.schluessel("blj-lernfortschritt:");

  function isComplete(course, key, module) {
    try {
      const result = JSON.parse(localStorage.getItem(prefix + course + ":" + key))?.result;
      return Number.isFinite(result?.date) &&
        Array.isArray(result.answers) &&
        result.answers.length === module.aufgaben.length &&
        result.answers.every((answer, index) => module.aufgaben[index].antworten.includes(answer));
    } catch {
      return false;
    }
  }

  function refresh() {
    if (!kinder.aktiv() || kinder.schluessel('blj-lernfortschritt:') !== prefix) {
      location.reload();
      return;
    }
    document.querySelector('#profilname').textContent = kinder.aktiv().tier + ' ' + kinder.aktiv().name;
    window.lernstandDaten = courses.map(([id, name, modules]) => {
      const entries = Object.entries(modules);
      return {
        name,
        gesamt: entries.length,
        abgeschlossen: entries.filter(([key, module]) => isComplete(id, key, module)).length,
      };
    });
    window.dispatchEvent(new Event("lernstand:aktualisiert"));
  }

  window.addEventListener("storage", (event) => {
    if (event.key === null || event.key.startsWith(prefix) || event.key.startsWith('abcd-kind:')) refresh();
  });
  window.addEventListener("pageshow", refresh);
  refresh();
})();
