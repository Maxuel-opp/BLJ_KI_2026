'use strict';

const profilfarben = [
  ['mint', 'Mint'], ['blau', 'Blau'], ['rosa', 'Rosa'], ['gelb', 'Gelb'], ['flieder', 'Flieder']
];
const profilOptionen = [
  ['sterne', 'Sterne anzeigen', 'Auch ohne Anzeige sammelst du weiter.'],
  ['gross', 'Grosse Schrift', 'Die Wörter werden grösser.'],
  ['kontrast', 'Mehr Kontrast', 'Texte und Ränder werden dunkler.'],
  ['ton', 'Erfolgston', 'Bei einer richtigen Quizantwort hörst du einen Ton.'],
  ['wenigerBewegung', 'Weniger Bewegung', 'Animationen werden reduziert.'],
  ['hintergrund', 'Auch den Hintergrund färben', 'Die Lernwelt erhält einen leichten Farbton.'],
  ['erinnerung', 'An mein Tagesziel erinnern', 'Zeigt auf der Startseite, wie viele Module noch fehlen.']
];

// Das erste Profil verwendet die bisherigen Schlüssel. Dadurch bleiben alte Lernstände lesbar.
const kinder = (() => {
  const prefix = 'abcd-kind:';
  const sessionKey = 'abcd-aktives-kind';
  const tiere = ['🦊', '🐰', '🐻', '🐼', '🐱', '🦉'];
  const standard = { id: 'erstes', name: 'Lernfuchs', tier: tiere[0], ziel: 1, erinnerung: false,
    farbe: 'mint', sterne: true, gross: false, kontrast: false, ton: false, lautstaerke: 3,
    wenigerBewegung: false, hintergrund: false };
  function lesen(id) {
    const online = id === 'online' && cloud.current;
    if (!online && !/^(erstes|[a-f0-9-]{36})$/.test(id || '')) return null;
    const raw = online ? JSON.stringify(online.snapshot.profil) : localStorage.getItem(prefix + id);
    if (!raw) return id === 'erstes' ? { ...standard } : null;
    const p = JSON.parse(raw);
    return { id, name: String(p.name || 'Lernfuchs').slice(0,32), tier: tiere.includes(p.tier) ? p.tier : tiere[0],
      ziel: [1,2,3].includes(p.ziel) ? p.ziel : 1, erinnerung: p.erinnerung === true,
      farbe: profilfarben.some(([key]) => key === p.farbe) ? p.farbe : 'mint',
      sterne: p.sterne !== false, gross: p.gross === true, kontrast: p.kontrast === true,
      ton: p.ton === true, lautstaerke: [1,2,3,4,5].includes(p.lautstaerke) ? p.lautstaerke : 3,
      wenigerBewegung: p.wenigerBewegung === true, hintergrund: p.hintergrund === true };
  }
  function aktiv() {
    try { return lesen(sessionStorage.getItem(sessionKey)); } catch { return null; }
  }
  function alle() {
    const ids = ['erstes'];
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key?.startsWith(prefix) && key !== prefix + 'erstes') ids.push(key.slice(prefix.length));
    }
    return ids.map(lesen).filter(Boolean);
  }
  function waehlen(id) {
    if (!lesen(id)) throw Error('Profil nicht gefunden.');
    if (cloud.current) { if (cloud.current.dirty) throw Error('Speicherung ausstehend.'); cloud.forget(); }
    sessionStorage.setItem(sessionKey,id);
  }
  function speichern(p) { if (p.id === 'online') { cloud.current.snapshot.profil=p; cloud.changed(); return; } localStorage.setItem(prefix + p.id, JSON.stringify(p)); }
  function schluessel(key) {
    const p = aktiv();
    if (!p) throw Error('Wähle ein Profil.');
    return p.id === 'erstes' ? key : 'abcd-daten:' + p.id + ':' + key;
  }
  function abmelden() { cloud.forget(); sessionStorage.removeItem(sessionKey); }
  return { aktiv, alle, waehlen, speichern, schluessel, abmelden, tiere, standard };
})();

function sicher(text) {
  return String(text).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[char]);
}

function profilDarstellung(p) {
  const root = document.documentElement;
  root.dataset.profilfarbe = p?.farbe ?? 'mint';
  for (const [attr, key] of [['profil-gross','gross'], ['profil-kontrast','kontrast'],
    ['profil-ruhig','wenigerBewegung'], ['profil-hintergrund','hintergrund']]) {
    root.toggleAttribute('data-' + attr, !!p?.[key]);
  }
}

let profilAudio;
function profilErfolgston(p = kinder.aktiv()) {
  if (!p?.ton) return;
  try {
    const ctx = profilAudio ??= new AudioContext();
    if (ctx.state === 'suspended') void ctx.resume().catch(() => {});
    const ton = ctx.createOscillator(), pegel = ctx.createGain(), now = ctx.currentTime;
    ton.frequency.setValueAtTime(660, now);
    ton.frequency.setValueAtTime(880, now + .13);
    pegel.gain.setValueAtTime([0,.008,.022,.045,.075,.11][p.lautstaerke], now);
    pegel.gain.exponentialRampToValueAtTime(.0001, now + .5);
    ton.connect(pegel).connect(ctx.destination);
    ton.start(now);
    ton.stop(now + .5);
  } catch { /* Ton ist optional. */ }
}

function profilwahl() {
  let liste;
  try { liste = kinder.alle(); } catch {
    return '<h1>Profile</h1><p>Bitte erlaube dieser Seite, Daten im Browser zu speichern. Lade sie danach neu.</p>';
  }
  return '<div class="lesson"><h1>Wer lernt heute?</h1><p>Wähle dein Tier oder lege ein eigenes Profil an.</p>' +
    liste.map(p => `<button class="course profilwahl" data-kind="${p.id}"><span class="symbol">${p.tier}</span><strong>${sicher(p.name)}</strong></button>`).join('') +
    '<form id="cloud-login" class="panel"><label for="cloud-code">Auf diesem Gerät mit Anmeldecode weiterlernen</label><input id="cloud-code" name="code" class="practice-input" type="password" required autocomplete="off"><button class="button primary">Mit Code anmelden</button></form><div class="actions">' + link('neuesprofil','Profil anlegen') + link('eltern','Für Erwachsene','') + '</div><p role="status" id="profilmeldung"></p></div>';
}

function profilForm(neu) {
  const p = neu ? { ...kinder.standard, name: '' } : kinder.aktiv();
  return `<div class="lesson">${neu ? back('profilwahl','Profilwahl') : profilTabs(true)}
    <h1>${neu ? 'Profil anlegen' : 'Einstellungen'}</h1>
    <form class="panel" id="profil-form" data-neu="${neu}">
    <label for="kind-name">Dein Rufname oder Spitzname</label>
    <input class="practice-input" id="kind-name" name="kindname" maxlength="32" required autocomplete="off" value="${sicher(p.name)}">
    <fieldset class="section"><legend>Dein Tier</legend><div class="tierwahl">${kinder.tiere.map((tier,i) =>
      `<label><input type="radio" name="tier" value="${tier}" ${p.tier===tier?'checked':''}><span>${tier}</span><small>${['Fuchs','Hase','Bär','Panda','Katze','Eule'][i]}</small></label>`).join('')}</div></fieldset>
    ${neu ? '' : profilEinstellungen(p)}
    <div class="actions"><button class="button primary">${neu ? 'Profil erstellen' : 'Speichern'}</button></div></form><p role="status" id="profilmeldung"></p></div>`;
}

function profilTabs(einstellungen) {
  return `<div class="profil-tabs"><a class="button" href="#profil" ${einstellungen ? '' : 'aria-current="page"'}>Mein Profil</a>
    <a class="button" href="#einstellungen" ${einstellungen ? 'aria-current="page"' : ''}>Einstellungen</a></div>`;
}

function profilEinstellungen(p) {
  return `<fieldset class="section"><legend>Meine Lieblingsfarbe</legend><div class="profil-palette">
    ${profilfarben.map(([key,titel]) => `<label class="profil-farbe farbe-${key}"><input type="radio" name="farbe" value="${key}" ${p.farbe===key?'checked':''}>${titel}</label>`).join('')}
  </div></fieldset>
  <fieldset class="section"><legend>Mein Tagesziel</legend><label for="profil-ziel">Wie viele verschiedene Module möchtest du heute abschliessen?</label>
    <select id="profil-ziel" name="ziel" class="practice-input">${[1,2,3].map(n => `<option value="${n}" ${p.ziel===n?'selected':''}>${n} ${n===1?'Modul':'Module'}</option>`).join('')}</select>
  </fieldset>
  <fieldset class="section"><legend>So lerne ich am liebsten</legend>
    ${profilOptionen.map(([name,titel,beschreibung]) => `<label class="profil-option"><span><strong>${titel}</strong><small>${beschreibung}</small></span>
    <input type="checkbox" role="switch" name="${name}" ${p[name]?'checked':''}></label>`).join('')}
    <div class="profil-lautstaerke"><label for="lautstaerke">Lautstärke</label><input id="lautstaerke" name="lautstaerke" type="range" min="1" max="5" step="1" value="${p.lautstaerke}">
    <button type="button" class="button" id="profil-ton-test">♫ Anhören</button></div>
  </fieldset>`;
}

function profil() {
  const p = kinder.aktiv();
  const punkte = topics.reduce((sum,key) => sum + (states[key].result ? score(key) * 10 : 0),0);
  const heute = topics.filter(key => new Date(states[key].result?.date).toDateString() === new Date().toDateString()).length;
  const faecher = Object.values(subjects);
  const geschafft = faecher.filter(fach => Object.keys(fach.modules).every(key => states[key].result)).length;
  return `<div class="lesson">${profilTabs(false)}<h1>Mein Profil</h1><section class="panel profil-identitaet"><span class="num">${p.tier}</span>
    <h2>${sicher(p.name)}</h2><p>Stufe ${1+Math.floor(punkte/100)} · ${punkte} Lernpunkte</p>${p.sterne ? `<strong>★ ${punkte/10} ${punkte===10?'Stern':'Sterne'}</strong>` : ''}</section>
    <div class="profil-karten"><section class="panel yellow"><h2>Mein Tagesziel</h2><p>${Math.min(heute,p.ziel)} von ${p.ziel} geschafft</p>
    ${bar(Math.min(heute,p.ziel),p.ziel,'Tagesziel')}<a class="button" href="#einstellungen">Ziel ändern →</a></section>
    <section class="panel blue"><h2>Meine Fächer</h2><p>${geschafft} von ${faecher.length} geschafft</p>
    ${bar(geschafft,faecher.length,'Fächer')}<a class="button" href="#kurse">Zu den Kursen →</a></section></div>
    ${p.id==='online' ? `<details class="panel"><summary>Persönlichen Anmeldecode anzeigen</summary><p>Bewahre den Code privat auf. Wer ihn hat, kann dein Profil öffnen.</p><code>${cloud.current.token.match(/.{4}/g).join('-')}</code></details>` : '<section class="panel"><h2>Auf anderen Geräten lernen</h2><p>Übernimm deinen Namen, deine Einstellungen und deinen Lernstand in ein Online-Profil. Bewahre anschliessend deinen persönlichen Anmeldecode auf.</p><button id="cloud-create" class="button primary">Online-Profil aktivieren</button></section>'}
    ${course('ziele','◎','Meine Ziele','Dein Tagesziel festlegen')}
    ${course('einstellungen','⚙','Einstellungen','Name, Tier und Lernansicht ändern')}
    ${course('hinweise','♢','Benachrichtigungen','Erinnerung auf deiner Startseite')}
    ${course('hilfe','?','Hilfe zum Profil','Lernpunkte und Speicherung')}
    ${course('eltern','⚿','Für Erwachsene','Lokale Profile und Lernstand')}
    <div class="actions">${link('profilwahl','Profil wechseln','')}<button type="button" class="button" id="abmelden">Abmelden</button></div>
    ${p.id==='online' ? '<details class="panel"><summary>Online-Profil löschen</summary><p>Dadurch werden dein Online-Profil und dein gespeicherter Lernstand auf dem Server dauerhaft gelöscht. Ein früheres lokales Profil bleibt auf dem Gerät.</p><button type="button" class="button" id="cloud-delete">Online-Profil endgültig löschen</button></details>' : ''}</div>`;
}

function profilOption(view) {
  const p = kinder.aktiv();
  const intro = '<div class="lesson">' + back('profil','Profil');
  if (view === 'hilfe') return intro + '<h1>Hilfe zum Profil</h1><section class="panel"><h2>Wie sammle ich Punkte?</h2><p>Jede richtige Antwort im letzten Quiz eines Moduls zählt zehn Punkte. Je hundert Punkte steigst du eine Stufe auf.</p><h2>Wo ist mein Lernstand?</h2><p>Ein lokales Profil bleibt in diesem Browser. Ein aktiviertes Online-Profil speichert deinen Lernstand auf Railway. Mit deinem persönlichen Code kannst du ihn auf einem anderen Gerät laden. Wenn ihr euch ein Gerät teilt, wählt vor dem Lernen euer eigenes Tier. Bewahre den Anmeldecode ausserhalb des Browsers auf.</p></section></div>';
  const ziel = view === 'ziele';
  return intro + `<h1>${ziel ? 'Meine Ziele' : 'Benachrichtigungen'}</h1><form class="panel" id="option-form">
    ${ziel ? '<label for="ziel">Wie viele verschiedene Module möchtest du heute abschliessen?</label><select class="practice-input" id="ziel" name="ziel">' +
    [1,2,3].map(n => `<option value="${n}" ${p.ziel===n?'selected':''}>${n} ${n===1?'Modul':'Module'}</option>`).join('')+'</select>' :
    `<label class="choice"><input type="checkbox" name="hinweis" ${p.erinnerung?'checked':''}>Auf der Startseite an mein Tagesziel erinnern</label>`}
    <div class="actions"><button class="button primary">Speichern</button></div></form><p role="status" id="profilmeldung"></p></div>`;
}
