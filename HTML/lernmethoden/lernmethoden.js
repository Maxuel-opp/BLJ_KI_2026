'use strict';

// Wiederverwendbare Lernmethoden. Keine Bibliothek, kein KI-Dienst nötig.
window.Lernmethoden = (() => {
  const KEY = 'abcd-lernmethoden-inhalte-v1';
  const escape = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const own = (obj, key) => Object.hasOwn(obj || {}, key);
  const object = x => x !== null && typeof x === 'object' && !Array.isArray(x);
  const cleanText = (value, name, max = 1200) => {
    if (typeof value !== 'string' || !value.trim() || value.length > max) throw new Error(name + ': Bitte einen Text mit 1 bis ' + max + ' Zeichen eingeben.');
    return value.trim();
  };
  const list = (value, min, max, name) => {
    if (!Array.isArray(value) || value.length < min || value.length > max) throw new Error(name + ': Bitte ' + min + ' bis ' + max + ' Einträge angeben.');
    return value;
  };
  const fields = (item, name, keys) => {
    if (!object(item)) throw new Error(name + ': Ein Objekt wird erwartet.');
    for (const key of Object.keys(item)) if (!keys.includes(key)) throw new Error(name + ': Unbekanntes Feld «' + key + '».');
    return item;
  };
  function media(item, name) {
    const result = {};
    if (own(item,'symbol')) result.symbol = cleanText(item.symbol, name + '.symbol', 60);
    if (own(item,'bild')) {
      const image = cleanText(item.bild, name + '.bild', 240);
      if (!/^assets\/(?:[a-zA-Z0-9_-]+\/)*[a-zA-Z0-9_.-]+\.(png|jpe?g|webp|gif)$/i.test(image) || image.includes('..')) {
        throw new Error(name + '.bild: Bitte einen lokalen Bildpfad unter assets/ verwenden.');
      }
      result.bild = image;
    }
    return result;
  }
  function tile(value, name) {
    if (typeof value === 'string') return {text:cleanText(value,name)};
    fields(value,name,['text','symbol','bild','sprache']);
    const language = own(value,'sprache') ? cleanText(value.sprache,name + '.sprache',12) : undefined;
    if (language && !['de-CH','de-DE','en-GB','en-US'].includes(language)) throw new Error(name + '.sprache: Erlaubt sind de-CH, de-DE, en-GB und en-US.');
    return {text:cleanText(value.text,name + '.text'), ...media(value,name), ...(language ? {sprache:language} : {})};
  }
  function validate(data, topics) {
    fields(data,'Lerndatei',['version','module']);
    if (data.version !== 1 || !object(data.module)) throw new Error('Die Datei benötigt version: 1 und ein module-Objekt.');
    const result = {version:1,module:Object.create(null)};
    for (const [id, value] of Object.entries(data.module)) {
      if (!own(topics,id)) throw new Error('Unbekanntes Modul «' + id + '». Erlaubt: ' + Object.keys(topics).join(', ') + '.');
      const name = 'module.' + id;
      fields(value,name,['karten','abschnitte','paare','schritte','beispiel','hoerwoerter']);
      if (!Object.keys(value).length) throw new Error(name + ': Bitte mindestens ein Lernfeld angeben.');
      const next = {};
      if (own(value,'karten')) next.karten = list(value.karten,1,40,name+'.karten').map((item,i) => {
        const n = name+'.karten['+i+']';
        fields(item,n,['frage','antwort','symbol','bild']);
        return {frage:cleanText(item.frage,n+'.frage'), antwort:cleanText(item.antwort,n+'.antwort'), ...media(item,n)};
      });
      if (own(value,'abschnitte')) next.abschnitte = list(value.abschnitte,1,40,name+'.abschnitte').map((item,i) => {
        const n = name+'.abschnitte['+i+']';
        fields(item,n,['titel','text','symbol','bild']);
        return {titel:cleanText(item.titel,n+'.titel',160),text:cleanText(item.text,n+'.text'), ...media(item,n)};
      });
      if (own(value,'paare')) {
        next.paare = list(value.paare,2,8,name+'.paare').map((item,i) => {
          const n = name+'.paare['+i+']';
          fields(item,n,['links','rechts']);
          return {links:tile(item.links,n+'.links'),rechts:tile(item.rechts,n+'.rechts')};
        });
        for (const side of ['links','rechts']) {
          const texts = next.paare.map(item => item[side].text.toLocaleLowerCase('de'));
          if (new Set(texts).size !== texts.length) throw new Error(name+'.paare: Die Texte auf der '+(side === 'links' ? 'linken' : 'rechten')+' Seite müssen eindeutig sein.');
        }
      }
      if (own(value,'schritte')) {
        next.schritte = list(value.schritte,2,8,name+'.schritte').map((item,i) => tile(item,name+'.schritte['+i+']'));
        if (new Set(next.schritte.map(item=>item.text)).size !== next.schritte.length) throw new Error(name+'.schritte: Jeder Schritt braucht einen eindeutigen Text.');
      }
      if (own(value,'hoerwoerter')) next.hoerwoerter = list(value.hoerwoerter,1,40,name+'.hoerwoerter').map((item,i)=>tile(item,name+'.hoerwoerter['+i+']'));
      if (own(value,'beispiel')) next.beispiel = cleanText(value.beispiel,name+'.beispiel');
      result.module[id] = next;
    }
    return result;
  }
  let topics = {};
  let bundled = {version:1,module:{}};
  let imported = null;
  let storageAvailable = true;
  let root = null, session = null, abort = null, timer = null, speechId = 0, muted = false;
  let activeUtterance = null;

  function setup(allTopics) {
    topics = allTopics;
    try { bundled = validate(window.ABCD_LERNINHALTE || {version:1,module:{}}, topics); }
    catch (error) { console.error('ABCD-Lerndatei:',error.message); }
    try {
      muted = localStorage.getItem('abcd-lernmethoden-ton') === 'aus';
      const saved = localStorage.getItem(KEY);
      if (saved) imported = validate(JSON.parse(saved),topics);
    } catch { /* Eine beschädigte oder nicht verfügbare Speicherung blockiert den Lernweg nicht. */ }
  }
  function dataFor(id) {
    const base = topics[id];
    const custom = imported?.module[id] || bundled.module[id] || null;
    const originalCards = (base.karten || []).map(([frage,antwort]) => ({frage,antwort}));
    const cards = custom?.karten || (custom?.abschnitte?.map(({titel,text,...rest})=>({frage:titel,antwort:text,...rest}))) || originalCards;
    const example = custom?.beispiel ?? (custom?.karten || custom?.abschnitte ? '' : base.beispiel || '');
    const sections = custom?.abschnitte || [
      ...cards.map(({frage,antwort,...rest}) => ({titel:frage,text:antwort,...rest})),
      ...(example ? [{titel:'Zum Beispiel',text:example}] : [])
    ];
    const fallbackPairs = cards.map(({frage,antwort,...rest})=>({links:{text:frage,...rest},rechts:{text:antwort}}));
    const left = new Set(), right = new Set();
    const distinct = fallbackPairs.filter(pair=>{
      const a = pair.links.text.toLocaleLowerCase('de'), b = pair.rechts.text.toLocaleLowerCase('de');
      if (left.has(a) || right.has(b)) return false;
      left.add(a); right.add(b); return true;
    }).slice(0,6);
    const pairs = custom?.paare || (custom?.karten || custom?.abschnitte ? null : window.ABCD_STANDARDPAARE?.[id]) || distinct;
    const steps = custom?.schritte || (custom?.karten || custom?.abschnitte ? [] : window.ABCD_STANDARDSCHRITTE?.[id]) || [];
    const pairWords = pairs.flatMap(p => [p.links,p.rechts]).filter(entry=>entry.sprache);
    const words = custom?.hoerwoerter || (!custom?.karten && !custom?.abschnitte && !custom?.paare && window.ABCD_STANDARDHOERWOERTER?.[id]) || pairWords;
    return {cards,sections,pairs,steps,words,example,source: imported?.module[id] ? 'Datei' : bundled.module[id] ? 'Projektdatei' : 'Standard'};
  }
  const has = id => {
    const d = dataFor(id);
    return {karten:d.cards.length > 0,hoeren:d.sections.length > 0,paare:d.pairs.length >= 2,schritte:d.steps.length >= 2,hoerwoerter:d.words.length > 0};
  };
  function shuffled(values, avoidOriginal = false) {
    const result = values.slice();
    for (let i = result.length-1; i>0; i--) {
      const j = Math.floor(Math.random()*(i+1));
      [result[i],result[j]] = [result[j],result[i]];
    }
    if (avoidOriginal && result.length>1 && result.every((v,i)=>v===values[i])) result.push(result.shift());
    return result;
  }
  const button = (label,action,extra = '',style='') => '<button type="button" class="button '+style+'" data-lm-action="'+escape(action)+'" '+extra+'>'+escape(label)+'</button>';
  const link = (id,route,text,style='') => '<a class="button '+style+'" href="#'+route+'/'+encodeURIComponent(id)+'">'+escape(text)+'</a>';
  const image = entry => entry.bild ? '<img class="lm-illustration" src="'+escape(entry.bild)+'" alt="" loading="lazy">' : entry.symbol ? '<span class="lm-symbol" aria-hidden="true">'+escape(entry.symbol)+'</span>' : '';
  const tileHtml = entry => image(entry)+'<span>'+escape(entry.text)+'</span>';
  const audioButton = (text,label='Vorlesen',language='de-CH') => button('🔊 '+label,'speak','data-speech="'+escape(text)+'" data-lang="'+escape(language)+'"','lm-speak');
  const speechToolbar = () => '<div class="lm-audio-tools">'+button(muted ? 'Ton einschalten' : 'Ton ausschalten','mute','aria-pressed="'+muted+'"','lm-small')+button('Stopp','stop','','lm-small')+'</div><div class="lm-voice-feedback" role="status"></div><div class="lm-speech" hidden><img src="assets/lesefuchs.png" alt=""><p></p></div>';
  const instructions = (text,showAudio = true) => '<div class="lm-guide"><img src="assets/lesefuchs.png" alt=""><div><p>'+escape(text)+'</p>'+(showAudio?audioButton(text,'Anhören'):'')+'</div></div>';
  const meter = (n,max,label) => '<div class="lm-meter"><span>'+n+' von '+max+'</span><progress value="'+n+'" max="'+max+'" aria-label="'+escape(label)+'"></progress></div>';
  const feedback = () => '<p class="lm-feedback" role="status" aria-live="polite"></p>';
  const footer = id => '<div class="actions lm-footer">'+link(id,'modul','Lernmethoden')+link(id,'quiz','Zum Quiz','primary')+'</div>';
  const heading = {zusammenfassung:'Zusammenfassung',karten:'Lernkarten',hoeren:'Zuhören und lernen',wortaudio:'Wörter anhören',memory:'Memory',zuordnen:'Paare zuordnen',reihenfolge:'Reihenfolge',lernimport:'Lerndatei laden'};
  function shell(route,id) {
    return '<div class="lm-page"><a class="back" href="#modul/'+encodeURIComponent(id)+'">‹ &nbsp; Lernmethoden</a><h1>'+heading[route]+'</h1><p class="lm-topic">'+escape(topics[id].titel)+'</p><div id="lm-app"></div></div>';
  }
  function stopSpeech() {
    speechId++;
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    activeUtterance = null;
    const speech = root?.querySelector('.lm-speech');
    if (speech) speech.hidden = true;
  }
  function voiceMessage(text) {
    const el = root?.querySelector('.lm-voice-feedback');
    if (el) el.textContent = text;
  }
  function speak(text, language='de-CH') {
    stopSpeech();
    if (muted) {voiceMessage('Der Ton ist ausgeschaltet. Schalte ihn ein, um zuzuhören.');return;}
    if (!('speechSynthesis' in window) || !('SpeechSynthesisUtterance' in window)) {voiceMessage('Dieser Browser unterstützt kein Vorlesen. Du kannst den Text lesen.');return;}
    const voices = window.speechSynthesis.getVoices();
    const normalize = lang => lang.toLowerCase().replace('_','-');
    const target = normalize(language);
    const prefix = target.split('-')[0];
    const voice = voices.find(v=>normalize(v.lang)===target) || voices.find(v=>normalize(v.lang).split('-')[0]===prefix);
    if (voices.length && !voice) {
      voiceMessage(prefix==='en'?'Es ist keine englische Stimme verfügbar. Installiere eine englische Systemstimme oder lies das Wort.':'Es ist keine deutsche Stimme verfügbar. Installiere eine deutsche Systemstimme oder lies den Text.');
      return;
    }
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = voice?.lang || language;
    if (voice) utterance.voice = voice;
    utterance.rate = .86;
    const token = speechId;
    activeUtterance = utterance;
    const bubble = root?.querySelector('.lm-speech');
    voiceMessage('Vorlesen wird gestartet …');
    utterance.onstart = () => {if (token!==speechId) return; voiceMessage(''); if(bubble){bubble.querySelector('p').textContent=text;bubble.querySelector('p').lang=language;bubble.hidden=false;}};
    utterance.onend = () => {if(token!==speechId)return; activeUtterance=null;if(bubble)bubble.hidden=true;voiceMessage('');};
    utterance.onerror = () => {if(token!==speechId)return;activeUtterance=null;if(bubble)bubble.hidden=true;voiceMessage('Vorlesen ist momentan nicht verfügbar. Du kannst den Text lesen.');};
    try {window.speechSynthesis.speak(utterance);} catch {voiceMessage('Vorlesen ist momentan nicht verfügbar.');}
  }
  function dispose() {
    stopSpeech();
    if (abort) abort.abort();
    if (timer) clearTimeout(timer);
    timer = null;
    root = null; session = null;
  }
  const success = () => '<div class="lm-win"><img src="assets/sternenfuchs.png" alt=""><div><h2>Super gemacht!</h2><p>Du hast alles geschafft. ★</p></div></div>';
  function setFeedback(message, good = false) {
    const el=root?.querySelector('.lm-feedback');
    if(el){el.textContent=message;el.className='lm-feedback '+(good?'good':'');}
  }
  function show() {
    const {id,route,data,state} = session;
    const s=state, d=data;
    let content='';
    if(route==='lernimport') {
      content='<section class="panel"><h2>Neue Lerninhalte</h2><p>Wähle eine vorbereitete JSON-Datei aus. Sie ändert nur die Lernmethoden, nicht das Quiz.</p><label class="lm-file">JSON-Datei auswählen<input data-lm-file type="file" accept=".json,application/json"></label><p class="lm-import-status" role="status"></p><p>Aktive Quelle: <strong>'+escape(d.source)+'</strong></p><div class="actions">'+button('Import zurücksetzen','resetimport','','')+'</div><p><small>Die Datei wird nur lokal in diesem Browser gespeichert, sofern der Browserspeicher verfügbar ist.</small></p><p><a href="lernmethoden/lerninhalte-vorlage.json" download>JSON-Vorlage herunterladen</a></p></section>'+footer(id);
      root.innerHTML=content; return;
    }
    if(route==='zusammenfassung') {
      content=d.sections.map(part=>'<section class="panel lm-summary">'+image(part)+'<div><h3>'+escape(part.titel)+'</h3><p>'+escape(part.text)+'</p>'+audioButton(part.titel+'. '+part.text)+'</div></section>').join('')+footer(id);
    }
    if(route==='hoeren') {
      const max=d.sections.length;
      if(!max)content='<p>Für dieses Modul sind noch keine Hörtexte vorhanden.</p>'+footer(id);
      else {
        const part=d.sections[s.page];
        content=meter(s.page+1,max,'Hörabschnitt')+'<section class="panel lm-learning-card blue">'+image(part)+'<h2>'+escape(part.titel)+'</h2><p>'+escape(part.text)+'</p>'+audioButton(part.titel+'. '+part.text,'Anhören')+'</section><div class="actions">'+button('Zurück','prev',s.page===0?'disabled':'')+(s.page<max-1?button('Weiter →','next','','primary'):link(id,'karten','Mit Karten üben','primary'))+'</div>'+footer(id);
      }
    }
    if(route==='wortaudio') {
      content = d.words.length ? instructions('Tippe auf ein Wort und sprich es nach.') +
        '<div class="lm-word-grid">'+d.words.map(word=>'<div class="panel lm-word-card">'+image(word)+
          '<button type="button" class="button lm-word-button" lang="'+escape(word.sprache||'de-CH')+'" data-lm-action="speak" data-speech="'+escape(word.text)+'" data-lang="'+escape(word.sprache||'de-CH')+'"><span aria-hidden="true">🔊</span>'+escape(word.text)+'</button></div>').join('')+'</div>'+footer(id) :
        '<p>Für dieses Modul sind noch keine Hörwörter hinterlegt.</p>'+footer(id);
    }
    if(route==='karten') {
      const max=d.cards.length;
      if(!max)content='<p>Für dieses Modul sind noch keine Lernkarten vorhanden.</p>'+footer(id);
      else {
        const card=d.cards[s.page];
        content=meter(s.page+1,max,'Lernkarte')+'<section class="panel lm-learning-card blue">'+image(card)+'<h2>'+escape(card.frage)+'</h2>'+audioButton(card.frage,'Frage anhören')+(s.revealed?'<div class="lm-answer"><p>'+escape(card.antwort)+'</p>'+audioButton(card.antwort,'Antwort anhören')+'</div>':'<div class="lm-answer-placeholder">'+button('Antwort aufdecken','reveal','','primary')+'</div>')+'</section><div class="actions">'+button('Zurück','prev',s.page===0?'disabled':'')+(s.page<max-1?button('Nächste Karte →','next','','primary'):link(id,'hoeren','Nochmals anhören','primary'))+'</div>'+footer(id);
      }
    }
    if(route==='memory') {
      if(d.pairs.length<2)content='<p>Für Memory braucht es mindestens zwei eindeutige Paare.</p>'+footer(id);
      else {
        const max=d.pairs.length;
        content=instructions('Decke zwei Karten auf. Finde die Karten, die zusammengehören.')+meter(s.done.size,max,'Gefundene Paare')+
          '<div class="lm-memory" aria-label="Memory">'+s.deck.map((card,i)=>{
            const done=s.done.has(card.pair), open=done||s.flips.includes(i);
            return '<button type="button" class="lm-tile lm-memory-card '+(done?'lm-matched':open?'lm-open':'')+'" data-lm-action="flip" data-index="'+i+'" aria-label="'+escape(open?card.entry.text+(done?', gefunden':''):'Verdeckte Karte '+(i+1))+'" '+(done||open||s.flips.length===2?'disabled':'')+'>'+(open?tileHtml(card.entry):'<span class="lm-cover" aria-hidden="true">?</span>')+'</button>';
          }).join('')+'</div>'+feedback()+(s.done.size===max?success():'')+'<div class="actions">'+button('Neu spielen','restart')+'</div>'+footer(id);
      }
    }
    if(route==='zuordnen') {
      if(d.pairs.length<2)content='<p>Für diese Übung braucht es mindestens zwei eindeutige Paare.</p>'+footer(id);
      else {
        const max=d.pairs.length;
        const side=(order,which)=>order.map(i=>'<button type="button" class="lm-tile '+(s.done.has(i)?'lm-matched':which==='links'&&s.selected===i?'lm-selected':'')+'" data-lm-action="match-'+which+'" data-index="'+i+'" '+(s.done.has(i)?'disabled':'')+' '+(which==='links'?'aria-pressed="'+(s.selected===i)+'" draggable="'+!s.done.has(i)+'"':'')+'>'+tileHtml(d.pairs[i][which])+(s.done.has(i)?'<span aria-hidden="true">✓</span>':'')+'</button>').join('');
        content=instructions('Wähle links eine Karte und rechts die passende Karte. Du kannst die Karten auch ziehen.')+meter(s.done.size,max,'Zugeordnete Paare')+'<div class="lm-match"><div><h3>Karte</h3>'+side(s.left,'links')+'</div><div><h3>Passt dazu</h3>'+side(s.right,'rechts')+'</div></div>'+feedback()+(s.done.size===max?success():'')+'<div class="actions">'+button('Neu spielen','restart')+'</div>'+footer(id);
      }
    }
    if(route==='reihenfolge') {
      if(d.steps.length<2)content='<p>Für diese Übung sind noch keine geordneten Schritte hinterlegt.</p>'+footer(id);
      else {
        const max=d.steps.length;
        content=instructions('Tippe auf die Schritte in der richtigen Reihenfolge.')+meter(s.done.size,max,'Schritte in Reihenfolge')+'<div class="lm-order"><div><h3>Wähle den nächsten Schritt</h3>'+s.order.filter(i=>!s.done.has(i)).map(i=>'<button type="button" class="lm-tile" data-lm-action="step" data-index="'+i+'">'+tileHtml(d.steps[i])+'</button>').join('')+'</div><div><h3>Deine Reihenfolge</h3><ol>'+Array.from({length:max},(_,i)=>'<li class="'+(s.done.has(i)?'lm-matched':'lm-empty')+'"><span class="lm-order-num">'+(i+1)+'</span>'+ (s.done.has(i)?tileHtml(d.steps[i]):'<span>…</span>')+'</li>').join('')+'</ol></div></div>'+feedback()+(s.done.size===max?success():'')+'<div class="actions">'+button('Neu spielen','restart')+'</div>'+footer(id);
      }
    }
    root.innerHTML=speechToolbar()+content;
  }
  function fresh(route,data) {
    const indexes=data.pairs.map((_,i)=>i);
    return {page:0,revealed:false,done:new Set(),selected:null,flips:[],
      deck:shuffled(data.pairs.flatMap((p,i)=>[{pair:i,entry:p.links},{pair:i,entry:p.rechts}])),
      left:shuffled(indexes),right:shuffled(indexes,true),order:shuffled(data.steps.map((_,i)=>i),true), mistakes:0};
  }
  function rerender(message='',good=false,selector='') {
    stopSpeech(); show(); if(message)setFeedback(message,good);
    const next=selector && root.querySelector(selector);
    if(next && !next.disabled)next.focus({preventScroll:true});
  }
  function wrong(message) {
    session.state.mistakes++;
    if(session.state.mistakes>=3){setFeedback('Versuch es nochmals. '+message);root.querySelector('.lm-feedback')?.classList.add('miss');}
    else setFeedback('Fast! '+message);
  }
  function match(i) {
    const s=session.state;
    if(s.done.has(i))return;
    if(s.selected===null){setFeedback('Wähle zuerst eine Karte links.');return;}
    if(s.selected===i){s.done.add(i);s.selected=null;s.mistakes=0;rerender('Richtig! ★',true,'[data-lm-action="match-links"]:not(:disabled)');}
    else {wrong('Wähle eine andere Karte.');}
  }
  async function readFile(file) {
    const current=session;
    if(!file)return;
    const status=root.querySelector('.lm-import-status');
    try {
      if(file.size>1024*1024)throw new Error('Die Datei darf höchstens 1 MB gross sein.');
      const validated=validate(JSON.parse(await file.text()),topics);
      if(session!==current)return;
      if(!Object.keys(validated.module).length)throw new Error('Die Datei enthält keine Module.');
      imported=validated;
      storageAvailable=true;
      try{localStorage.setItem(KEY,JSON.stringify(validated));}catch{storageAvailable=false;}
      session.data=dataFor(session.id);
      show();
      root.querySelector('.lm-import-status').textContent='✓ '+Object.keys(validated.module).length+' Modul(e) geladen. '+(storageAvailable?'Die Lerndatei ist in diesem Browser gespeichert.':'Die Lerndatei gilt bis zum Neuladen.');
    }catch(error){
      if(session!==current)return;
      status.textContent='Datei konnte nicht geladen werden: '+(error instanceof SyntaxError?'Ungültiges JSON.':error.message);
      status.classList.add('miss');
    }
  }
  function mount(page,route,id) {
    root=page.querySelector('#lm-app');
    if(!root)return;
    const data=dataFor(id);
    const state=fresh(route,data);
    const requested=Number(location.hash.split('/')[2]||1);
    if(route==='karten'&&Number.isInteger(requested)&&requested>=1&&requested<=data.cards.length)state.page=requested-1;
    session={id,route,data,state};
    abort=new AbortController();
    const opts={signal:abort.signal};
    show();
    root.addEventListener('click',event=>{
      const btn=event.target.closest('[data-lm-action]');
      if(!btn||btn.disabled)return;
      const action=btn.dataset.lmAction,i=Number(btn.dataset.index),s=session.state,d=session.data;
      if(action==='speak'){speak(btn.dataset.speech,btn.dataset.lang);return;}
      if(action==='stop'){stopSpeech();voiceMessage('Vorlesen gestoppt.');return;}
      if(action==='mute'){
        muted=!muted;stopSpeech();
        try{localStorage.setItem('abcd-lernmethoden-ton',muted?'aus':'an');}catch{}
        btn.textContent=muted?'Ton einschalten':'Ton ausschalten';btn.setAttribute('aria-pressed',String(muted));
        voiceMessage(muted?'Ton ausgeschaltet.':'Ton eingeschaltet.');return;
      }
      if(action==='restart'){
        if(timer)clearTimeout(timer);timer=null;
        session.state=fresh(route,d);rerender('Neues Spiel gestartet.');return;
      }
      if(action==='resetimport'){
        imported=null;storageAvailable=true;try{localStorage.removeItem(KEY);}catch{storageAvailable=false;}
        session.data=dataFor(id);show();
        root.querySelector('.lm-import-status').textContent=storageAvailable?'✓ Import zurückgesetzt.':'Import für diese Sitzung zurückgesetzt. Der Browserspeicher ist nicht verfügbar.';return;
      }
      if(action==='prev'||action==='next'){
        s.page+=action==='prev'?-1:1;s.revealed=false;rerender('',false,'[data-lm-action="speak"]');return;
      }
      if(action==='reveal'){s.revealed=true;rerender('',false,'.lm-answer [data-lm-action="speak"]');return;}
      if(action==='flip'&&s.flips.length<2&&!s.flips.includes(i)&&!s.done.has(s.deck[i].pair)){
        s.flips.push(i);
        if(s.flips.length===1){rerender('Wähle noch eine Karte.',false,'.lm-memory-card:not(:disabled)');return;}
        const [a,b]=s.flips.map(n=>s.deck[n]);
        if(a.pair===b.pair){s.done.add(a.pair);s.flips=[];s.mistakes=0;rerender('Richtig! Ein Paar gefunden. ★',true,'.lm-memory-card:not(:disabled)');}
        else {
          rerender();wrong('Merke dir die Karten.');
          timer=setTimeout(()=>{if(session?.state===s){s.flips=[];rerender('Versuch es nochmals.',false,'.lm-memory-card:not(:disabled)');}timer=null;},1500);
        }
        return;
      }
      if(action==='match-links'){if(s.done.has(i))return;s.selected=i;rerender('Wähle die passende Karte rechts.',false,'[data-lm-action="match-rechts"]:not(:disabled)');return;}
      if(action==='match-rechts'){match(i);return;}
      if(action==='step'){
        if(i===s.done.size){s.done.add(i);s.mistakes=0;rerender('Richtig! ★',true,'[data-lm-action="step"]');}
        else wrong('Welcher Schritt kommt zuerst?');
      }
    },opts);
    root.addEventListener('change',e=>{if(e.target.matches('[data-lm-file]'))readFile(e.target.files[0]);},opts);
    root.addEventListener('dragstart',e=>{
      const b=e.target.closest('[data-lm-action="match-links"]');
      if(!b||b.disabled)return;
      session.state.selected=Number(b.dataset.index);e.dataTransfer.setData('text/plain',b.dataset.index);e.dataTransfer.effectAllowed='move';
      root.querySelectorAll('[data-lm-action="match-links"]').forEach(el=>{const selected=el===b;el.classList.toggle('lm-selected',selected);el.setAttribute('aria-pressed',String(selected));});
    },opts);
    root.addEventListener('dragover',e=>{if(e.target.closest('[data-lm-action="match-rechts"]:not(:disabled)')&&session.state.selected!==null){e.preventDefault();e.dataTransfer.dropEffect='move';}},opts);
    root.addEventListener('drop',e=>{const b=e.target.closest('[data-lm-action="match-rechts"]:not(:disabled)');if(b&&session.state.selected!==null){e.preventDefault();match(Number(b.dataset.index));}},opts);
  }
  return {setup,dataFor,has,validate,shell,mount,dispose};
})();
