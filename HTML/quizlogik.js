'use strict';

const quizLogik = (() => {
  const neueRunde = fragen => ({ index: 0, answers: fragen.map(() => null) });
  const punkte = (fragen, antworten) =>
    antworten.filter((antwort, index) => fragen[index].richtig === antwort).length;
  const prozent = (richtig, anzahl) => Math.round(100 * richtig / anzahl);

  function laden(fragen, lesen) {
    const gueltig = (antworten, entwurf) =>
      Array.isArray(antworten) && antworten.length === fragen.length &&
      antworten.every((antwort, i) => (entwurf && antwort === null) || fragen[i].antworten.includes(antwort));
    const stand = { round: neueRunde(fragen), result: null, updated: 0 };
    try {
      const gespeichert = JSON.parse(lesen());
      const runde = gespeichert?.round;
      if (gueltig(runde?.answers, true) && Number.isInteger(runde.index) &&
          runde.index >= 0 && runde.index < fragen.length) stand.round = runde;
      const ergebnis = gespeichert?.result;
      if (gueltig(ergebnis?.answers, false) && Number.isFinite(ergebnis.date)) stand.result = ergebnis;
      if (Number.isFinite(gespeichert?.updated)) stand.updated = gespeichert.updated;
    } catch { /* Das Quiz funktioniert auch ohne Browserspeicher. */ }
    return stand;
  }

  return { neueRunde, punkte, prozent, laden };
})();

if (typeof module !== 'undefined') module.exports = quizLogik;
