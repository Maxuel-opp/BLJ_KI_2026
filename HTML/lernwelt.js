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
Lernmethoden.setup(lessons);
const learningRoutes = ['zusammenfassung','karten','hoeren','wortaudio','memory','zuordnen','reihenfolge','lernimport'];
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



const illustrations = {
  mathematik: `<g transform="rotate(-9 32 32)">
    <rect x="12" y="5" width="40" height="54" rx="7" fill="var(--cream)"/>
    <rect x="19" y="12" width="26" height="12" rx="2" fill="var(--mint)"/>
    <path d="M20 33h8m-4-4v8m12-4h8M21 44l6 6m0-6-6 6m15-8h8m-8 6h8"/></g>`,
  deutsch: `<path fill="var(--pink)" d="M4 16h56v39H4z"/>
    <path fill="var(--cream)" d="M32 16Q22 8 7 10v39q15-2 25 5 10-7 25-5V10q-15-2-25 6v38"/>
    <path d="M14 22q6-1 11 2m-11 7q6-1 11 2m14-9q5-3 11-2m-11 11q5-3 11-2"/>`,
  englisch: `<path fill="var(--sun)" d="M38 23Q60 23 60 39q0 8-8 13l2 8-12-6Q22 54 22 39Z"/>
    <path fill="white" d="M27 5C-1 5-3 31 13 38l-3 10 14-7C56 43 57 5 27 5Z"/>
    <path d="M18 16v14m11-14v14m-11-7h11m7-2v9m0-15v1"/>`,
  biologie: `<path fill="var(--mint)" d="M30 43Q16 13 57 5q5 38-27 38Z"/>
    <path fill="#79c79c" d="M26 49Q5 52 4 24q26 3 22 25Z"/>
    <path d="M24 59q2-20 23-40M15 36l10 13m12-17 12-2"/>`,
  goal: `<circle cx="29" cy="35" r="25" fill="var(--pink)"/><circle cx="29" cy="35" r="16" fill="white"/>
    <circle cx="29" cy="35" r="7" fill="var(--pink)"/><path d="M29 35 48 16"/><path fill="var(--sun)" d="M45 19V11l10-9v7h7l-9 10Z"/>`,
  star: `<path fill="var(--sun)" d="M32 4 41 22 61 25 46 39 50 59 32 49 14 59 18 39 3 25 23 22Z"/>
    <path d="M25 30v3m14-3v3m-11 6q4 5 8 0"/>`
};

function illustration(name) {
  return `<svg aria-hidden="true" width="56" height="56" viewBox="0 0 64 64" fill="none"
    stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${illustrations[name]}</svg>`;
}

function chooseMessage(group, messages) {
  const key = 'blj-motivation:' + group;
  let previous;
  try { previous = sessionStorage.getItem(key); } catch { /* Speicher ist optional. */ }
  const choices = messages.filter(message => message !== previous);
  const message = choices[Math.floor(Math.random() * choices.length)];
  try { sessionStorage.setItem(key, message); } catch { /* Zufallsauswahl bleibt möglich. */ }
  return message;
}

const motivation = {
  start: chooseMessage('start', [
    'Auch ein schlauer Fuchs fängt klein an!',
    'Trau dich! Aus Fehlern wirst du schlau.',
    'Jede Frage macht dich ein bisschen schlauer!',
    'Du darfst dir Zeit lassen. Jeder Schritt zählt!',
    'Was du heute übst, fällt dir morgen leichter.'
  ]),
  resume: chooseMessage('resume', [
    'Bleib dran, du schaffst das!',
    'Schön, dass du wieder da bist!',
    'Du bist schon mittendrin. Weiter so!'
  ]),
  goal: chooseMessage('goal', [
    'Stark! Du hast dein Tagesziel geschafft!',
    'Tagesziel erreicht! Gib dir selbst ein High Five!',
    'Du hast dein Ziel für heute erreicht. Sei stolz auf dich!'
  ])
};

function home() {
  const today = new Date().toDateString();
  const profile = kinder.aktiv();
  const count = topics.filter(key => new Date(states[key].result?.date).toDateString() === today).length;
  const remaining = profile.ziel - count;
  const reached = remaining <= 0;
  const reminder = profile.erinnerung && !reached
    ? '<br>Für dein Tagesziel fehlen dir noch ' + remaining + (remaining === 1 ? ' Modul.' : ' Module.') : '';
  const latest = topics.filter(key => answered(key)).sort((a,b) => states[b].updated - states[a].updated)[0];
  const done = completed();
  const message = reached ? motivation.goal : latest ? motivation.resume : motivation.start;
  const courses = Object.entries(subjects).map(([route, subject]) => {
    const keys = Object.keys(subject.modules);
    return `<a class="subject" href="#${route}">
      ${illustration(route)}
      <h3>${subject.title}</h3>
      <small>${completed(keys)} von ${keys.length} Modulen</small>
      <span aria-hidden="true">→</span>
    </a>`;
  }).join('');

  return `<div class="home">
    <section class="hero">
      <div><h1>Hallo, ${sicher(profile.name)}!</h1>
        <p>${message}${reminder}${latest ? '<br>Mach weiter mit «' + lessons[latest].titel + '».' : ''}</p>
        ${link(latest ? 'quiz/' + latest : 'kurse', latest ? 'Weiterlernen →' : 'Kurse entdecken →', 'dark')}
      </div>
      <div class="mascot">
        <img src="assets/lesefuchs.png" alt="">
        <svg aria-hidden="true" viewBox="0 0 300 200" fill="var(--sun)" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round">
          <path d="M29 37q2 16 15 18-13 2-15 18-2-16-15-18 13-2 15-18Z"/>
          <path d="M264 75q2 15 14 17-12 2-14 17-2-15-14-17 12-2 14-17Z"/>
          <path d="M241 33v20m-10-10h20M39 132v16m-8-8h16" stroke-linecap="round"/>
        </svg>
      </div>
    </section>
    <section><div class="row section"><h2>Deine Kurse</h2><a href="#kurse">Alle Kurse →</a></div>
      <div class="subjects">${courses}</div>
    </section>
    <section><h2 class="section">Dein Lernstand</h2>
      <div class="cards">
        <div class="card">${illustration('goal')}<div>
          <h3>Tagesziel</h3><small>${reached ? 'Super! ' : ''}${Math.min(count, profile.ziel)} von ${profile.ziel} abgeschlossen</small>
          ${bar(Math.min(count, profile.ziel), profile.ziel, 'Tagesziel')}
        </div></div>
        <a class="card" href="ABCD-Fortschritt-und-Erfolge/fortschritt.html">${illustration('star')}<div>
          <div class="row"><h3>Fortschritt</h3><b>${Math.round(100 * done / topics.length)} %</b></div>
          <small>${done} von ${topics.length} Modulen abgeschlossen</small>
          ${bar(done, topics.length, 'Lernfortschritt')}
        </div></a>
      </div>
    </section>
  </div>`;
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
  const available = Lernmethoden.has(id);
  return back(subjectOf(id),'Modulübersicht') + '<h1>' + topic().titel + '</h1><h2 class="section">Lernmethoden</h2>' +
    course(path('quiz'),'?',answered(id) ? 'Quiz fortsetzen' : 'Quiz starten',status(id)) +
    course(path('zusammenfassung'),'≡','Zusammenfassung','Merksätze und ein Beispiel') +
    course(path('karten'),'↻','Karteikarten','Fragen aufdecken und Wissen prüfen') +
    course(path('uebungen'),'✎','Übungen','Anwendungsaufgaben selber lösen') +
    (available.hoeren ? course(path('hoeren'),'♪','Zuhören und lernen','Höre dir kurze Lerntexte an.') : '') +
    (available.hoerwoerter ? course(path('wortaudio'),'♫','Wörter anhören','Höre zu und sprich nach.') : '') +
    (available.paare ? course(path('memory'),'◇','Memory','Finde die passenden Kartenpaare.') +
      course(path('zuordnen'),'⇄','Paare zuordnen','Verbinde die Begriffe.') : '') +
    (available.schritte ? course(path('reihenfolge'),'1·2','Reihenfolge','Ordne die Schritte.') : '') +
    course(path('lernimport'),'＋','Lerndatei laden','Eigene Lerninhalte auf diesem Gerät verwenden.') +
    (states[id].result ? course(path('ergebnis'),'★','Letztes Ergebnis','Antworten und Erklärungen') : '') +
    (states[id].result || answered(id) || practiceState(id).length ? '<div class="actions"><button class="button" id="reset-module">Fortschritt zurücksetzen</button></div>' : '') +
    '<p id="reset-status" role="status"></p>';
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
  start: home, modul: methods, uebungen: practice, quiz, ergebnis: finish,
  ...Object.fromEntries(learningRoutes.map(route => [route, () => Lernmethoden.shell(route,id)])),
  eltern: eltern.view, zaehlen,
  kurse: () => '<h1>Deine Kurse</h1>' + course('zaehlen','🍎','Früchte zählen','Ein einfacher Einstieg für jüngere Kinder') + subjectCards(),
  fortschritt: () => '<h1>Dein Lernfortschritt</h1><p>' + completed() + ' von ' + topics.length + ' Modulen abgeschlossen</p>' +
    Object.values(subjects).map(subject => '<h2 class="section">' + subject.title + '</h2>' +
      Object.keys(subject.modules).map(key => course((states[key].result && !answered(key) ? 'ergebnis/' : 'modul/') + key, lessons[key].symbol, lessons[key].titel, status(key))).join('')).join('')
};

function render() {
  Lernmethoden.dispose();
  const [hash, key = 'gleichungen'] = location.hash.slice(1).split('/');
  id = topics.includes(key) ? key : 'gleichungen';
  const isSubject = Object.hasOwn(subjects, hash);
  const route = isSubject || Object.hasOwn(pages, hash) ? hash : 'start';
  const p = kinder.aktiv();
  if (route !== 'eltern') eltern.lock();
  if (route !== 'zaehlen') zaehlrunde = null;
  const gated = !p && !['neuesprofil','eltern'].includes(route);
  profilDarstellung(gated || route === 'profilwahl' ? null : p);
  main.innerHTML = gated ? profilwahl() : isSubject ? modules(subjects[route]) : pages[route]();
  if (!gated && learningRoutes.includes(route)) Lernmethoden.mount(main,route,id);
  document.querySelector('header nav').hidden = gated || !p || route === 'neuesprofil' || route === 'profilwahl';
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
  const aufgabe = topic().aufgaben[round.index];
  round.answers[round.index] = aufgabe.antworten[Number(event.target.value)];
  if (round.answers[round.index] === aufgabe.richtig) profilErfolgston();
  main.querySelector('[type=submit]').disabled = false;
  save();
});

main.addEventListener('click', async event => {
  if (event.target.id === 'reset-module') {
    if (!confirm('Quizstand, Ergebnis und Übungen für «' + topic().titel + '» in deinem Profil zurücksetzen?')) return;
    states[id] = { round: blankRound(id), result: null, updated: 0 };
    practiceProgress.set(id, []);
    save();
    storePractice(id);
    render();
    document.querySelector('#reset-status').textContent = 'Der Fortschritt in diesem Modul wurde zurückgesetzt.';
    return;
  }
  if (event.target.id === 'cloud-delete') {
    const session = cloud.current;
    if (!session || !confirm('Online-Profil mit allen gespeicherten Ergebnissen endgültig löschen?')) return;
    event.target.disabled = true;
    try {
      const response = await fetch('/api/profile', {
        method: 'DELETE', headers: { Authorization: 'Bearer ' + session.token }
      });
      if (!response.ok) throw Error();
      if (cloud.current === session) {
        kinder.abmelden();
        history.replaceState(null, '', 'index.html#profilwahl');
        location.reload();
      }
    } catch {
      document.querySelector('#sync-note').textContent = 'Löschung nicht bestätigt. Bitte versuche es erneut.';
      event.target.disabled = false;
    }
    return;
  }
  if (event.target.id === 'eltern-sperren') { eltern.lock(); render(); return; }
  if (event.target.id === 'zaehl-weiter') {
    zaehlrunde = neueZaehlrunde();
    render();
    main.querySelector('[data-zaehl]')?.focus();
    return;
  }
  if (event.target.matches('[data-zaehl]') && zaehlrunde) {
    if (Number(event.target.dataset.zaehl) === zaehlrunde.n) {
      zaehlrunde.geloest = true;
      profilErfolgston();
      render();
      main.querySelector('#zaehl-weiter')?.focus();
    } else main.querySelector('#zaehl-meldung').textContent = 'Zähle nochmals langsam.';
    return;
  }
  if (event.target.id === 'profil-ton-test') {
    profilErfolgston({ ton: true, lautstaerke: Number(event.target.form.elements.lautstaerke.value) });
    return;
  }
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
  if (['eltern-login','eltern-kind'].includes(form.id)) { await eltern.submit(form); return; }
  if (form.id==='cloud-login') { const b=form.querySelector('button'); b.disabled=true; try { await cloud.login(form.elements.code.value); } catch (e) { document.querySelector('#profilmeldung').textContent=e.message; b.disabled=false; } return; }
  if (form.id === 'profil-form' || form.id === 'option-form') {
    try {
      const neu = form.dataset.neu === 'true';
      const p = neu ? { ...kinder.standard, id: crypto.randomUUID() } : kinder.aktiv();
      if (form.id === 'profil-form') {
        p.name = form.elements.kindname.value.trim();
        if (!p.name) { form.elements.kindname.focus(); throw Error('Gib einen Namen ein.'); }
        p.tier = form.elements.tier.value;
        if (!neu) {
          p.farbe = form.elements.farbe.value;
          p.ziel = Number(form.elements.ziel.value);
          p.lautstaerke = Number(form.elements.lautstaerke.value);
          for (const [key] of profilOptionen) p[key] = form.elements.namedItem(key).checked;
        }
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
