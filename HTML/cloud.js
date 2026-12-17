'use strict';

const cloud = (() => {
  const key = 'abcd-online-session';
  let session = JSON.parse(sessionStorage.getItem(key) || 'null');
  let sending = false;
  function persist() {
    if (session) sessionStorage.setItem(key, JSON.stringify(session));
    else sessionStorage.removeItem(key);
  }
  function note(message) {
    const box = document.getElementById('sync-note');
    if (box) box.textContent = message;
  }
  async function request(token, change) {
    const response = await fetch('/api/profile', {
      method: change ? 'PUT' : 'GET', cache: 'no-store',
      headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' },
      body: change ? JSON.stringify(change) : undefined
    });
    if (!response.ok) throw Error(response.status===409 ? 'conflict' : response.status===404 ? 'Dieser Code wurde nicht gefunden.' : 'Der Server ist gerade nicht erreichbar.');
    return response.json();
  }
  async function sync() {
    if (!session || sending || !session.dirty) return;
    sending = true;
    const s = session;
    try {
      while (s === session && s.dirty) {
        const snapshot = structuredClone(s.snapshot);
        const result = await request(s.token, { revision:s.revision, snapshot });
        if (s !== session) break;
        s.revision = result.revision;
        s.dirty = JSON.stringify(snapshot)!==JSON.stringify(s.snapshot);
        persist();
      }
      note('Online gespeichert.');
    } catch (e) {
      note(e.message==='conflict' ? 'Ein anderes Gerät hat gespeichert. Melde dich mit deinem Code erneut an, um dessen Stand zu laden. Deine letzten Änderungen sind nur in diesem Tab.' : 'Noch nicht online gespeichert. Lass diesen Tab offen. Die App versucht es erneut.');
    } finally { sending = false; }
  }
  function changed() { session.dirty = true; persist(); note('Wird gespeichert …'); sync(); }
  function install(token, result) {
    session = { token, ...result, dirty:false };
    persist();
    sessionStorage.setItem('abcd-aktives-kind','online');
    history.replaceState(null,'',location.pathname + '#profil');
    location.reload();
  }
  async function login(code) {
    const token = code.replace(/[-\s]/g,'').toLowerCase();
    if (!/^[a-f0-9]{32}$/.test(token)) throw Error('Prüfe den vollständigen Anmeldecode.');
    install(token, await request(token));
  }
  async function create() {
    const p = kinder.aktiv();
    if (!p || p.id==='online') return;
    const snapshot = { profil:{...p,id:'online'}, data:{} };
    for (const k of topics) {
      for (const base of ['blj-lernfortschritt:'+subjectOf(k)+':'+k,'blj-uebungen:'+k]) {
        const value = localStorage.getItem(kinder.schluessel(base));
        if (value !== null) snapshot.data[base] = value;
      }
    }
    const token = Array.from(crypto.getRandomValues(new Uint8Array(16)),b=>b.toString(16).padStart(2,'0')).join('');
    const result = await request(token,{ revision:0,snapshot });
    install(token,{ revision:result.revision,snapshot });
  }
  function forget() { session=null; persist(); note(''); }
  function read(k) { return session.snapshot.data[k] ?? null; }
  function write(k,v) { session.snapshot.data[k]=v; changed(); }
  window.addEventListener('online',sync);
  window.addEventListener('load',sync);
  setInterval(sync,15000);
  window.addEventListener('beforeunload', e=>{if(session?.dirty){e.preventDefault();e.returnValue='';}});
  return { get current(){return session;}, sync, login, create, forget, read, write, changed };
})();

function lernLesen(key) {
  return key.startsWith('abcd-daten:online:') ? cloud.read(key.slice('abcd-daten:online:'.length)) : localStorage.getItem(key);
}
function lernSchreiben(key,value) {
  if (key.startsWith('abcd-daten:online:')) cloud.write(key.slice('abcd-daten:online:'.length),value);
  else localStorage.setItem(key,value);
}
