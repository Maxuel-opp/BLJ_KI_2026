'use strict';

const main = document.querySelector('main');
const subjects = {
  mathematik: { title: 'Mathematik', icon: '123', modules: matheModule },
  deutsch: { title: 'Deutsch', icon: 'Aa', modules: deutschModule },
  englisch: { title: 'Englisch', icon: 'Hi', modules: englischModule },
  biologie: { title: 'Biologie', icon: '☘', modules: biologieModule }
};
const lessons = { ...matheModule, ...deutschModule, ...englischModule, ...biologieModule };
const topics = Object.keys(lessons);
const subjectOf = key => Object.keys(subjects).find(subject => Object.hasOwn(subjects[subject].modules, key));
const storageKey = key => kinder.schluessel('blj-lernfortschritt:' + subjectOf(key) + ':' + key);
const blankRound = key => ({ index: 0, answers: lessons[key].aufgaben.map(() => null) });
function loadState(key) {
  const questions = lessons[key].aufgaben;
  const valid = (answers, draft) => Array.isArray(answers) && answers.length === questions.length &&
    answers.every((a,i) => (draft && a === null) || questions[i].antworten.includes(a));
  const state = { round: blankRound(key), result: null, updated: 0 };
  try {
    const saved = JSON.parse(lernLesen(storageKey(key)));
    if (valid(saved?.round?.answers,true) && Number.isInteger(saved.round.index) &&
        saved.round.index >= 0 && saved.round.index < questions.length) state.round = saved.round;
    if (valid(saved?.result?.answers,false) && Number.isFinite(saved.result.date)) state.result = saved.result;
    if (Number.isFinite(saved?.updated)) state.updated = saved.updated;
  } catch { /* Das Quiz funktioniert auch ohne Browserspeicher. */ }
  return state;
}
const states = Object.fromEntries(topics.map(key => [key, loadState(key)]));
let id = 'gleichungen';
const topic = () => lessons[id];
const path = view => view + '/' + id;
const completed = (keys = topics) => keys.filter(key => states[key].result).length;
const answered = key => states[key].round.answers.filter(a => a !== null).length;
const score = key => states[key].result.answers.filter((a,i) => lessons[key].aufgaben[i].richtig === a).length;
function save() {
  states[id].updated = Date.now();
  try { lernSchreiben(storageKey(id),JSON.stringify(states[id])); }
  catch { /* Die Antworten bleiben im geöffneten Fenster erhalten. */ }
}

const bar = (value, max, label) => `<progress value="${value}" max="${max}" aria-label="${label}"></progress>`;
const link = (route, label, style = 'primary') => `<a class="button ${style}" href="#${route}">${label}</a>`;
const back = (route, label) => `<a class="back" href="#${route}">‹ &nbsp; ${label}</a>`;
const hero = (title, subtitle, action = '', success = false) => `
  <section class="hero ${success ? 'success' : ''}"><div><h1>${title}</h1><p>${subtitle}</p>${action}</div>
  <img src="assets/${success ? 'sternenfuchs' : 'lesefuchs'}.png" alt=""></section>`;
const course = (route, symbol, title, subtitle) => `<a class="course" href="#${route}"><span class="symbol" aria-hidden="true">${symbol}</span>
  <span><strong>${title}</strong><small>${subtitle}</small></span><b aria-hidden="true">›</b></a>`;



function home() {
  const p = kinder.aktiv();
  const today = topics.filter(key => new Date(states[key].result?.date).toDateString() === new Date().toDateString()).length;
  const latest = topics.filter(key => answered(key)).sort((a,b) => states[b].updated - states[a].updated)[0];
  return hero('Hallo, ' + sicher(p.name) + '!', p.erinnerung && today < p.ziel ? 'Für dein Tagesziel fehlen dir noch ' + (p.ziel-today) + ((p.ziel-today)===1?' Modul.':' Module.') : 'Mit welchem Fach möchtest du heute starten?',
    link(latest ? 'quiz/' + latest : 'kurse', latest ? 'Weiterlernen →' : 'Kurse entdecken →', 'dark')) +
    `<h2 class="section">Heute</h2><div class="cards">
    <section class="card yellow"><div class="row"><h3>Dein Tagesziel</h3><span aria-hidden="true">★</span></div>
    <p>${p.ziel===1?'Ein Modul':p.ziel+' Module'} abschliessen</p>${bar(Math.min(today,p.ziel), p.ziel, 'Tagesziel')}<small>${Math.min(today,p.ziel)} von ${p.ziel} geschafft</small></section>
    <section class="card blue"><div class="row"><h3>Dein Lernfortschritt</h3><span aria-hidden="true">⚑</span></div>
    <p>Alle Fächer</p>${bar(completed(), topics.length, 'Lernfortschritt')}<small>${completed()} von ${topics.length} Modulen abgeschlossen</small></section></div>
    <h2 class="section">Deine Kurse</h2>` + subjectCards();
}



function status(key) {
  const n = answered(key);
  if (n) return 'Fortsetzen · ' + n + ' von ' + lessons[key].aufgaben.length + ' beantwortet';
  if (states[key].result) return '✓ Abgeschlossen · ' + score(key) + ' von ' + lessons[key].aufgaben.length + ' richtig';
  return lessons[key].aufgaben.length + ' Aufgaben';
}
function subjectCards() {
  return Object.entries(subjects).map(([route, subject]) => {
    const keys = Object.keys(subject.modules);
    return course(route, subject.icon, subject.title, completed(keys) + ' von ' + keys.length + ' Modulen abgeschlossen');
  }).join('');
}
function modules(subject) {
  const keys = Object.keys(subject.modules);
  return back('kurse','Kurse') + hero(subject.title,'Wähle ein Modul und lerne in deinem Tempo.') +
    `<h2 class="section">Deine Module</h2>${bar(completed(keys),keys.length,'Kursfortschritt')}
     <small>${completed(keys)} von ${keys.length} Modulen abgeschlossen</small>` +
    keys.map((key,i) => course('modul/' + key,lessons[key].symbol,lessons[key].titel,'Modul ' + (i+1) + ' · ' + status(key))).join('');
}
function methods() {
  return back(subjectOf(id),'Modulübersicht') + '<h1>' + topic().titel + '</h1><h2 class="section">Lernmethoden</h2>' +
    course(path('quiz'),'?',answered(id) ? 'Quiz fortsetzen' : 'Quiz starten',status(id)) +
    course(path('zusammenfassung'),'≡','Zusammenfassung','Merksätze und ein Beispiel') +
    course(path('karten'),'↻','Karteikarten','Fragen aufdecken und Wissen prüfen') +
    course(path('uebungen'),'✎','Übungen','Anwendungsaufgaben selber lösen') +
    (states[id].result ? course(path('ergebnis'),'★','Letztes Ergebnis','Antworten und Erklärungen') : '');
}
function summary() {
  return back(path('modul'),topic().titel) + '<h1>Zusammenfassung</h1><h2 class="section">' + topic().titel + '</h2>' +
    topic().karten.map(([q,a]) => `<section class="panel"><h3>${q}</h3><p>${a}</p></section>`).join('') +
    `<section class="card yellow"><h3>Zum Beispiel</h3><p>${topic().beispiel}</p></section>
     <div class="actions">${link(path('karten'),'Mit Karten üben')}${link(path('quiz'),'Zum Quiz','')}</div>`;
}
function flashcards() {
  const cards = topic().karten;
  const n = Number(location.hash.split('/')[2] || 1);
  const page = Number.isInteger(n) && n >= 1 && n <= cards.length ? n : 1;
  const [question,answer] = cards[page-1];
  return `<div class="lesson">${back(path('modul'),topic().titel)}<h1>Karteikarten</h1>
    <p>${topic().titel} · Karte ${page} von ${cards.length}</p>${bar(page,cards.length,'Karte im Set')}
    <section class="panel blue"><h2>${question}</h2><details><summary>Antwort ansehen</summary><p>${answer}</p></details></section>
    <div class="actions">${page > 1 ? link(path('karten') + '/' + (page-1),'Zurück','') : ''}
    ${page < cards.length ? link(path('karten') + '/' + (page+1),'Nächste Karte') : link(path('quiz'),'Zum Quiz')}</div></div>`;
}

function quiz() {
  const {round} = states[id];
  const count = topic().aufgaben.length;
  const i = round.index;
  const q = topic().aufgaben[i];
  return `<div class="lesson">${back(path('modul'), 'Lernmethoden')}<h1>${topic().titel}</h1>
    <p>Aufgabe ${i + 1} von ${count}</p>${bar(i + 1, count, 'Aufgabe im Modul')}
    <section class="panel blue"><h2>${q.text || 'Welche Zahl fehlt?'}</h2>${q.formel ? `<div class="formula" aria-label="${q.formel.replace('□', 'Lücke')}">${q.formel}</div>` : ''}</section>
    <form><fieldset><legend>Wähle deine Antwort.</legend>${q.antworten.map((a, index) => `
      <label class="choice"><input type="radio" name="antwort" value="${index}" ${round.answers[i] === a ? 'checked' : ''}>${a}</label>`).join('')}
    </fieldset><div class="actions"><button type="button" class="button" id="back">Zurück</button>
    <button class="button primary" type="submit" ${round.answers[i] === null ? 'disabled' : ''}>${i === count - 1 ? 'Zum Ergebnis' : 'Weiter →'}</button></div></form></div>`;
}

function finish() {
  const {result} = states[id];
  if (!result) return methods();
  const count = topic().aufgaben.length;
  const points = score(id);
  const feedback = topic().aufgaben.map((q, i) => {
    const correct = q.richtig === result.answers[i];
    return `<section class="review"><h3>${q.text || q.formel.replace('□', q.richtig)}</h3>
      <p class="${correct ? 'good' : 'miss'}">${correct ? '✓ Richtig!' : '✕ Deine Antwort war ' + result.answers[i] + '.'}</p><strong>Lösung: ${q.richtig}</strong><p>${q.weg}</p></section>`;
  }).join('');
  const subject = subjectOf(id);
  const keys = Object.keys(subjects[subject].modules);
  const next = keys[keys.indexOf(id) + 1];
  return back(subject, 'Modulübersicht') + hero('Modul abgeschlossen!', topic().titel + ' · Du hast alle Aufgaben bearbeitet.', '', true) +
    `<section class="panel"><div class="row"><h2>Dein Ergebnis</h2><b class="num">${Math.round(100 * points / count)} %</b></div>
    <p>${points} von ${count} richtig · ${points} ${points === 1 ? 'Stern' : 'Sterne'}</p>${bar(points, count, 'Richtige Antworten')}
    <details><summary>Antworten und Erklärungen ansehen</summary>${feedback}</details></section>
    <div class="actions">${next ? link('modul/' + next, 'Zum nächsten Modul') : link('kurse','Zu den Kursen')}${link(subject, 'Zur Modulübersicht', '')}${link(path('quiz'), 'Zum Quiz', '')}</div>`;
}



const pages = {
  profil, profilwahl, neuesprofil: () => profilForm(true), einstellungen: () => profilForm(false),
  ziele: () => profilOption('ziele'), hinweise: () => profilOption('hinweise'), hilfe: () => profilOption('hilfe'),
  start: home, modul: methods, zusammenfassung: summary, karten: flashcards, uebungen: practice, quiz, ergebnis: finish,
  kurse: () => '<h1>Deine Kurse</h1>' + subjectCards(),
  fortschritt: () => '<h1>Dein Lernfortschritt</h1><p>' + completed() + ' von ' + topics.length + ' Modulen abgeschlossen</p>' +
    Object.values(subjects).map(subject => '<h2 class="section">' + subject.title + '</h2>' +
      Object.keys(subject.modules).map(key => course((states[key].result && !answered(key) ? 'ergebnis/' : 'modul/') + key, lessons[key].symbol, lessons[key].titel, status(key))).join('')).join('')
};

function render() {
  const [hash, key = 'gleichungen'] = location.hash.slice(1).split('/');
  id = topics.includes(key) ? key : 'gleichungen';
  const isSubject = Object.hasOwn(subjects, hash);
  const route = isSubject || Object.hasOwn(pages, hash) ? hash : 'start';
  const gated = !kinder.aktiv() && route !== 'neuesprofil';
  main.innerHTML = gated ? profilwahl() : isSubject ? modules(subjects[route]) : pages[route]();
  document.querySelector('header nav').hidden = gated || route === 'neuesprofil' || route === 'profilwahl';
  document.title = main.querySelector('h1').textContent + ' · ABCD';
  for (const a of document.querySelectorAll('nav a')) {
    const active = ['profil','einstellungen','ziele','hinweise','hilfe'].includes(route) ? 'profil' :
      !['start','fortschritt'].includes(route) ? 'kurse' : route;
    if (a.hash === '#' + active) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  }
  main.focus({ preventScroll: true });
  window.scrollTo(0, 0);
}

main.addEventListener('change', event => {
  if (event.target.name !== 'antwort') return;
  const {round} = states[id];
  round.answers[round.index] = topic().aufgaben[round.index].antworten[Number(event.target.value)];
  main.querySelector('[type=submit]').disabled = false;
  save();
});

main.addEventListener('click', async event => {
  if (event.target.id==='cloud-create') { event.target.disabled=true; try { await cloud.create(); } catch { document.querySelector('#sync-note').textContent='Online-Profil konnte nicht erstellt werden. Versuche es erneut.'; event.target.disabled=false; } return; }
  const pick = event.target.closest('[data-kind]');
  if (pick) {
    try { openChild(pick.dataset.kind); } catch { document.querySelector('#profilmeldung').textContent = 'Das Profil konnte nicht geöffnet werden.'; }
    return;
  }
  if (event.target.id === 'abmelden') {
    if (cloud.current?.dirty) { document.querySelector('#sync-note').textContent='Bitte warte auf die Online-Speicherung.'; return; }
    kinder.abmelden();
    location.hash = 'profilwahl';
    return;
  }
  if (event.target.id === 'practice-show') {
    checkPractice(event.target.form, true);
    return;
  }
  if (event.target.id === 'practice-restart') {
    practiceProgress.set(id, []);
    storePractice(id);
    render();
    return;
  }
  if (event.target.id === 'practice-next') {
    render();
    return;
  }
  if (event.target.id !== 'back') return;
  const {round} = states[id];
  if (round.index === 0) { location.hash = path('modul'); return; }
  round.index--;
  save();
  render();
});

main.addEventListener('submit', async event => {
  event.preventDefault();
  const form = event.target;
  if (form.id==='cloud-login') { const b=form.querySelector('button'); b.disabled=true; try { await cloud.login(form.elements.code.value); } catch (e) { document.querySelector('#profilmeldung').textContent=e.message; b.disabled=false; } return; }
  if (form.id === 'profil-form' || form.id === 'option-form') {
    try {
      const neu = form.dataset.neu === 'true';
      const p = neu ? { ...kinder.standard, id: crypto.randomUUID() } : kinder.aktiv();
      if (form.id === 'profil-form') {
        p.name = form.elements.kindname.value.trim();
        if (!p.name) { form.elements.kindname.focus(); throw Error('Gib einen Namen ein.'); }
        p.tier = form.elements.tier.value;
      } else if (form.elements.ziel) p.ziel = Number(form.elements.ziel.value);
      else p.erinnerung = form.elements.hinweis.checked;
      kinder.speichern(p);
      if (neu) openChild(p.id);
      else location.hash = 'profil';
    } catch (error) {
      document.querySelector('#profilmeldung').textContent = error.message === 'Gib einen Namen ein.' ? error.message : 'Speichern fehlgeschlagen. Bitte prüfe den Browserspeicher.';
    }
    return;
  }
  if (event.target.id === 'practice-form') {
    if (!event.target.elements.answer.readOnly) checkPractice(event.target);
    return;
  }
  const {round} = states[id];
  const count = topic().aufgaben.length;
  if (round.answers[round.index] === null) return;
  if (round.index < count - 1) {
    round.index++;
    save();
    render();
    return;
  }
  states[id].result = { answers: round.answers.slice(), date: Date.now() };
  states[id].round = blankRound(id);
  save();
  location.hash = path('ergebnis');
});

function openChild(childId) {
  kinder.waehlen(childId);
  practiceProgress.clear();
  for (const key of topics) states[key] = loadState(key);
  const target = new URLSearchParams(location.search).get('ansicht');
  if (['fortschritt','erfolge'].includes(target)) {
    location.replace('ABCD-Fortschritt-und-Erfolge/' + target + '.html');
    return;
  }
  if (['#profilwahl','#neuesprofil'].includes(location.hash)) location.hash = 'start';
  else render();
}
window.addEventListener('pageshow', event => { if (event.persisted) location.reload(); });
window.addEventListener('hashchange', render);
render();
