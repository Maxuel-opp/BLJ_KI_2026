'use strict';

// Das erste Profil verwendet die bisherigen Schlüssel. Dadurch bleiben alte Lernstände lesbar.
const kinder = (() => {
  const prefix = 'abcd-kind:';
  const sessionKey = 'abcd-aktives-kind';
  const tiere = ['🦊', '🐰', '🐻', '🐼', '🐱', '🦉'];
  const standard = { id: 'erstes', name: 'Lernfuchs', tier: tiere[0], ziel: 1, erinnerung: false };
  function lesen(id) {
    const online = id === 'online' && cloud.current;
    if (!online && !/^(erstes|[a-f0-9-]{36})$/.test(id || '')) return null;
    const raw = online ? JSON.stringify(online.snapshot.profil) : localStorage.getItem(prefix + id);
    if (!raw) return id === 'erstes' ? { ...standard } : null;
    const p = JSON.parse(raw);
    return { id, name: String(p.name || 'Lernfuchs').slice(0,32), tier: tiere.includes(p.tier) ? p.tier : tiere[0],
      ziel: [1,2,3].includes(p.ziel) ? p.ziel : 1, erinnerung: p.erinnerung === true };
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

function profilwahl() {
  let liste;
  try { liste = kinder.alle(); } catch {
    return '<h1>Profile</h1><p>Bitte erlaube dieser Seite, Daten im Browser zu speichern. Lade sie danach neu.</p>';
  }
  return '<div class="lesson"><h1>Wer lernt heute?</h1><p>Wähle dein Tier oder lege ein eigenes Profil an.</p>' +
    liste.map(p => `<button class="course profilwahl" data-kind="${p.id}"><span class="symbol">${p.tier}</span><strong>${sicher(p.name)}</strong></button>`).join('') +
    '<form id="cloud-login" class="panel"><label for="cloud-code">Auf diesem Gerät mit Anmeldecode weiterlernen</label><input id="cloud-code" name="code" class="practice-input" type="password" required autocomplete="off"><button class="button primary">Mit Code anmelden</button></form><div class="actions">' + link('neuesprofil','Profil anlegen') + '</div><p role="status" id="profilmeldung"></p></div>';
}

function profilForm(neu) {
  const p = neu ? { ...kinder.standard, name: '' } : kinder.aktiv();
  return `<div class="lesson">${back(neu ? 'profilwahl' : 'profil',neu ? 'Profilwahl' : 'Profil')}
    <h1>${neu ? 'Profil anlegen' : 'Einstellungen'}</h1>
    <form class="panel" id="profil-form" data-neu="${neu}">
    <label for="kind-name">Dein Rufname oder Spitzname</label>
    <input class="practice-input" id="kind-name" name="kindname" maxlength="32" required autocomplete="off" value="${sicher(p.name)}">
    <fieldset class="section"><legend>Dein Tier</legend><div class="tierwahl">${kinder.tiere.map((tier,i) =>
      `<label><input type="radio" name="tier" value="${tier}" ${p.tier===tier?'checked':''}><span>${tier}</span><small>${['Fuchs','Hase','Bär','Panda','Katze','Eule'][i]}</small></label>`).join('')}</div></fieldset>
    <div class="actions"><button class="button primary">${neu ? 'Profil erstellen' : 'Speichern'}</button></div></form><p role="status" id="profilmeldung"></p></div>`;
}

function profil() {
  const p = kinder.aktiv();
  const punkte = topics.reduce((sum,key) => sum + (states[key].result ? score(key) * 10 : 0),0);
  return `<div class="lesson"><h1>Profil</h1><section class="panel blue"><span class="num">${p.tier}</span>
    <h2>${sicher(p.name)}</h2><p>Stufe ${1+Math.floor(punkte/100)} · ${punkte} Lernpunkte</p></section>
    ${p.id==='online' ? `<details class="panel"><summary>Persönlichen Anmeldecode anzeigen</summary><p>Bewahre den Code privat auf. Wer ihn hat, kann dein Profil öffnen.</p><code>${cloud.current.token.match(/.{4}/g).join('-')}</code></details>` : '<section class="panel"><h2>Auf anderen Geräten lernen</h2><p>Übernimm deinen Namen, deine Einstellungen und deinen Lernstand in ein Online-Profil. Bewahre anschliessend deinen persönlichen Anmeldecode auf.</p><button id="cloud-create" class="button primary">Online-Profil aktivieren</button></section>'}
    ${course('ziele','◎','Meine Ziele','Dein Tagesziel festlegen')}
    ${course('einstellungen','⚙','Einstellungen','Name und Tier ändern')}
    ${course('hinweise','♢','Benachrichtigungen','Erinnerung auf deiner Startseite')}
    ${course('hilfe','?','Hilfe zum Profil','Lernpunkte und Speicherung')}
    <div class="actions">${link('profilwahl','Profil wechseln','')}<button type="button" class="button" id="abmelden">Abmelden</button></div></div>`;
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
