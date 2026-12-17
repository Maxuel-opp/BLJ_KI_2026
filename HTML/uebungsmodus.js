'use strict';

const practiceProgress = new Map();

function practiceState(key) {
  if (!practiceProgress.has(key)) {
    let outcomes = [];
    try {
      const saved = JSON.parse(localStorage.getItem(kinder.schluessel('blj-uebungen:' + key)));
      if (Array.isArray(saved) && saved.length <= practiceSets[key].length &&
          saved.every(value => value === 'solved' || value === 'shown')) outcomes = saved;
    } catch { /* Üben funktioniert auch ohne Browserspeicher. */ }
    practiceProgress.set(key, outcomes);
  }
  return practiceProgress.get(key);
}

function storePractice(key) {
  try { localStorage.setItem(kinder.schluessel('blj-uebungen:' + key), JSON.stringify(practiceState(key))); }
  catch { /* Die aktuelle Runde bleibt im Fenster erhalten. */ }
}

function practice() {
  const tasks = practiceSets[id];
  const outcomes = practiceState(id);
  const index = outcomes.length;
  const intro = back(path('modul'), 'Lernmethoden') + '<h1>Übungen</h1>';
  if (index === tasks.length) {
    const solved = outcomes.filter(value => value === 'solved').length;
    return `<div class="lesson">${intro}<section class="card yellow section">
      <h2>Übungsrunde geschafft!</h2><p>${topic().titel} · ${solved} von ${tasks.length} selbst gelöst</p>
      <small>Lösung angeschaut: ${tasks.length - solved}</small></section>
      <div class="actions">${link(path('modul'), 'Zu den Lernmethoden')}
      <button class="button" id="practice-restart">Nochmals üben</button></div></div>`;
  }
  return `<div class="lesson">${intro}<p>${topic().titel} · Übung ${index + 1} von ${tasks.length}</p>
    ${bar(index, tasks.length, 'Bearbeitete Übungen')}
    <section class="panel blue"><h2 id="practice-task">${tasks[index].prompt}</h2></section>
    <form id="practice-form"><label for="practice-answer">Deine Antwort</label>
    <input class="practice-input" id="practice-answer" name="answer" required maxlength="100"
      aria-describedby="practice-task practice-feedback" autocomplete="off">
    <p id="practice-feedback" role="status"></p>
    <div class="actions"><button class="button primary" type="submit">Antwort prüfen</button>
    <button class="button" type="button" id="practice-show" hidden>Lösung anschauen</button></div></form></div>`;
}

function normalizeAnswer(value) {
  const clean = value.normalize('NFKC').toLocaleLowerCase('de-CH').trim().replace(/\s+/g, ' ')
    .replace(/⁄/g, '/').replace(/\s*([/%])\s*/g, '$1')
    .replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss');
  return /[\p{L}\d]/u.test(clean) ? clean.replace(/[.!?]+$/, '').trim() : clean;
}

function checkPractice(form, showAnswer = false) {
  const outcomes = practiceState(id);
  const task = practiceSets[id][outcomes.length];
  const input = form.elements.answer;
  const feedback = form.querySelector('[role=status]');
  const answer = normalizeAnswer(input.value);
  if (!showAnswer && !task.answers.some(value => normalizeAnswer(value) === answer)) {
    feedback.className = 'miss';
    feedback.textContent = 'Versuch es nochmals. Tipp: ' + task.hint;
    form.querySelector('#practice-show').hidden = false;
    input.focus();
    input.select();
    return;
  }
  outcomes.push(showAnswer ? 'shown' : 'solved');
  storePractice(id);
  input.readOnly = true;
  feedback.className = showAnswer ? '' : 'good';
  feedback.textContent = (showAnswer ? 'Die Lösung ist ' : '✓ Richtig! Deine Lösung: ') + task.answers[0];
  const actions = form.querySelector('.actions');
  actions.innerHTML = '<button type="button" class="button primary" id="practice-next">' +
    (outcomes.length === practiceSets[id].length ? 'Zur Auswertung' : 'Nächste Übung') + '</button>';
  actions.firstElementChild.focus();
}
