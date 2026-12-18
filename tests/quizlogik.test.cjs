const assert = require('node:assert/strict');
const { test } = require('node:test');
const { neueRunde, punkte, prozent, laden } = require('../HTML/quizlogik.js');

const fragen = Array.from({ length: 5 }, (_, i) => ({
  richtig: i + 1, antworten: [i + 1, 99],
}));
const leer = () => ({ round: { index: 0, answers: Array(5).fill(null) }, result: null, updated: 0 });
const ladenAus = daten => laden(fragen, () => JSON.stringify(daten));

for (const [richtig, prozentsatz] of [[0, 0], [4, 80], [5, 100]]) {
  test(`${richtig} von 5 Antworten ergeben ${prozentsatz} %`, () => {
    const antworten = fragen.map((frage, i) => i < richtig ? frage.richtig : 99);
    assert.equal(punkte(fragen, antworten), richtig);
    assert.equal(prozent(richtig, fragen.length), prozentsatz);
  });
}
test('Prozentwert wird gerundet', () => assert.equal(prozent(2, 3), 67));
test('Neue Runden teilen keine Antworten', () => {
  const runde = neueRunde(fragen);
  runde.answers[0] = 1;
  assert.deepEqual(neueRunde(fragen), leer().round);
});
test('Ein Entwurf behält Antworten, Index und Zeitstempel', () => {
  const stand = { round: { index: 2, answers: [1, 99, null, null, null] }, result: null, updated: 123 };
  assert.deepEqual(ladenAus(stand), stand);
});
test('Ein vollständiges früheres Ergebnis bleibt erhalten', () => {
  const result = { answers: [1, 2, 3, 4, 5], date: 123 };
  assert.deepEqual(ladenAus({ result }), { ...leer(), result });
});
test('Ohne gespeicherte Daten startet ein leeres Quiz', () =>
  assert.deepEqual(laden(fragen, () => null), leer()));
test('Ungültiges JSON wird ignoriert', () =>
  assert.deepEqual(laden(fragen, () => '{'), leer()));
test('Nicht verfügbarer Speicher blockiert das Quiz nicht', () =>
  assert.deepEqual(laden(fragen, () => { throw new Error('Speicher blockiert'); }), leer()));
for (const index of [-1, 5, 1.5]) {
  test(`Ein ungültiger Aufgabenindex (${index}) wird verworfen`, () => {
    assert.deepEqual(ladenAus({ round: { index, answers: [1, null, null, null, null] } }), leer());
  });
}
test('Entwurf in falscher Länge wird verworfen', () =>
  assert.deepEqual(ladenAus({ round: { index: 0, answers: [1] } }), leer()));
test('Fremde Antwortoption wird verworfen', () =>
  assert.deepEqual(ladenAus({ round: { index: 0, answers: [100, null, null, null, null] } }), leer()));
test('Unvollständiges Ergebnis zählt nicht als Abschluss', () =>
  assert.deepEqual(ladenAus({ result: { answers: [1, 2, 3, 4, null], date: 123 } }), leer()));
test('Ergebnis mit ungültigem Datum und Zeitstempel wird nicht übernommen', () =>
  assert.deepEqual(ladenAus({ result: { answers: [1, 2, 3, 4, 5], date: 'gestern' }, updated: 'gestern' }), leer()));
