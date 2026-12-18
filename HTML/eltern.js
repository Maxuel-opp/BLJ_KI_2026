'use strict';

// Eine lokale Kindersperre, keine serverseitige Zugriffskontrolle.
const eltern = (() => {
  const authKey = 'abcd:eltern:v1';
  const dateKey = 'abcd:alter:';
  let unlocked = false;
  let busy = false;
  let failed = 0;
  let waitUntil = 0;
  const hex = a => Array.from(a, n => n.toString(16).padStart(2,'0')).join('');
  const today = () => {
    const d = new Date();
    return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
  };

  function alter(id) {
    if (!id || id === 'online') return null;
    try {
      const wert = localStorage.getItem(dateKey + id);
      if (!wert) return null;
      const jetzt = today();
      return Number(jetzt.slice(0,4)) - Number(wert.slice(0,4)) - (jetzt.slice(5) < wert.slice(5) ? 1 : 0);
    } catch { return null; }
  }
  async function pinHash(pin, salt) {
    const enc = new TextEncoder();
    const key = await crypto.subtle.importKey('raw', enc.encode(pin), 'PBKDF2', false, ['deriveBits']);
    const bytes = await crypto.subtle.deriveBits({
      name:'PBKDF2', salt:enc.encode(salt), iterations:210000, hash:'SHA-256'
    }, key, 256);
    return hex(new Uint8Array(bytes));
  }
  function config() { return JSON.parse(localStorage.getItem(authKey) || 'null'); }
  function status(text) {
    const node = document.getElementById('eltern-meldung');
    if (node) node.textContent = text;
  }
  function modulAnzahl(profil) {
    return topics.filter(key => {
      const basis = 'blj-lernfortschritt:' + subjectOf(key) + ':' + key;
      const speicher = profil.id === 'erstes' ? basis : 'abcd-daten:' + profil.id + ':' + basis;
      try { return !!JSON.parse(localStorage.getItem(speicher))?.result; } catch { return false; }
    }).length;
  }
  function view() {
    const nav = back(kinder.aktiv() ? 'profil' : 'profilwahl',kinder.aktiv() ? 'Profil' : 'Profilwahl');
    const kopf = '<div class="lesson">' + nav + '<h1>Für Erwachsene</h1>';
    const hinweis = '<p>Nur für dieses Gerät. Die PIN ist eine lokale Kindersperre. Geburtsdaten bleiben auf diesem Gerät.</p>';
    if (!unlocked) {
      let eingerichtet;
      try { eingerichtet = !!config(); } catch { return kopf + '<p>Der lokale Speicher ist nicht verfügbar.</p></div>'; }
      return kopf + hinweis + `<form id="eltern-login" class="panel">
        <h2>${eingerichtet ? 'Anmelden' : 'Erwachsenenzugang einrichten'}</h2>
        <label for="eltern-name">Benutzername</label><input class="practice-input" id="eltern-name" name="benutzer" maxlength="32" autocomplete="username" required>
        <label for="eltern-pin">PIN (6 Ziffern)</label><input class="practice-input" type="password" id="eltern-pin" name="pin" inputmode="numeric" pattern="[0-9]{6}" maxlength="6" autocomplete="${eingerichtet?'current-password':'new-password'}" required>
        <div class="actions"><button class="button primary">${eingerichtet ? 'Entsperren' : 'Zugang einrichten'}</button></div></form><p id="eltern-meldung" role="status"></p></div>`;
    }
    const profile = kinder.alle();
    return kopf + hinweis + `<button type="button" class="button" id="eltern-sperren">Bereich sperren</button>
      <section class="panel"><h2>Lokaler Lernstand</h2><ul>${profile.map(p => `<li><strong>${sicher(p.name)}</strong>: ${modulAnzahl(p)} von ${topics.length} Modulen abgeschlossen</li>`).join('')}</ul></section>
      <form id="eltern-kind" class="panel"><h2>Lokales Kinderprofil anlegen</h2>
      <label for="eltern-kindname">Spitzname</label><input class="practice-input" id="eltern-kindname" name="kindname" maxlength="32" required>
      <label for="eltern-geburtstag">Geburtsdatum</label><input class="practice-input" id="eltern-geburtstag" type="date" name="geburtstag" min="1900-01-01" max="${today()}" required>
      <div class="actions"><button class="button primary">Kinderprofil anlegen</button></div></form><p id="eltern-meldung" role="status"></p></div>`;
  }
  async function submit(form) {
    if (busy) return;
    const button = form.querySelector('button');
    busy = true;
    button.disabled = true;
    try {
      if (form.id === 'eltern-login') {
        if (Date.now() < waitUntil) { status('Bitte warte 30 Sekunden und versuche es nochmals.'); return; }
        const user = form.elements.benutzer.value.trim();
        const pin = form.elements.pin.value;
        if (!user || !/^\d{6}$/.test(pin)) { status('Gib einen Benutzernamen und eine sechsstellige PIN ein.'); return; }
        const c = config();
        if (!c) {
          const salt = hex(crypto.getRandomValues(new Uint8Array(16)));
          localStorage.setItem(authKey,JSON.stringify({user,salt,hash:await pinHash(pin,salt)}));
        } else {
          const hash = await pinHash(pin,c.salt);
          if (c.user !== user || c.hash !== hash) {
            if (++failed >= 5) { failed=0; waitUntil=Date.now()+30000; }
            status('Benutzername oder PIN stimmt nicht.');
            form.elements.pin.value = '';
            return;
          }
        }
        if (location.hash !== '#eltern') return;
        failed=0;
        unlocked=true;
        render();
      } else if (form.id === 'eltern-kind' && unlocked) {
        const name = form.elements.kindname.value.trim();
        const date = form.elements.geburtstag.value;
        if (!name || !/^\d{4}-\d{2}-\d{2}$/.test(date) || date > today() || date < '1900-01-01') {
          status('Bitte prüfe den Spitznamen und das Geburtsdatum.');
          return;
        }
        const id = crypto.randomUUID();
        localStorage.setItem(dateKey + id,date);
        try { kinder.speichern({...kinder.standard,id,name}); }
        catch (e) { localStorage.removeItem(dateKey+id); throw e; }
        render();
        status('Das lokale Profil wurde angelegt.');
      }
    } catch { status('Der lokale Speicher oder die PIN-Funktion ist nicht verfügbar.'); }
    finally { busy=false; button.disabled=false; }
  }
  function lock() { unlocked=false; }
  return { alter, view, submit, lock };
})();

let zaehlrunde;
function neueZaehlrunde() {
  const alter = eltern.alter(kinder.aktiv()?.id);
  const [min,max] = alter === null ? [1,5] : alter < 5 ? [1,3] : alter < 7 ? [1,6] : [4,10];
  const n = min + Math.floor(Math.random()*(max-min+1));
  const auswahl = Math.max(1,n-1);
  return {n,wahl:[auswahl,auswahl+1,auswahl+2],geloest:false};
}
function zaehlen() {
  const r = zaehlrunde ??= neueZaehlrunde();
  return `<div class="lesson">${back('kurse','Kurse')}<h1>Früchte zählen</h1>
    <section class="panel yellow"><h2>Wie viele Äpfel siehst du?</h2>
    <p class="zaehl-obst" role="img" aria-label="${r.n} ${r.n===1?'Apfel':'Äpfel'}">${'🍎 '.repeat(r.n).trim()}</p>
    <div class="actions">${r.wahl.map(n => `<button type="button" class="button" data-zaehl="${n}" ${r.geloest?'disabled':''}>${n}</button>`).join('')}</div>
    <p id="zaehl-meldung" role="status">${r.geloest?'Richtig!':''}</p>
    ${r.geloest?'<button type="button" id="zaehl-weiter" class="button primary">Nächste Aufgabe</button>':''}</section></div>`;
}
