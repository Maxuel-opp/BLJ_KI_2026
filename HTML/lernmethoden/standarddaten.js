// Kurze Übungspaare aus den bereits vorhandenen Mathematikmodulen.
// Neue Module können automatisch aus ihren Karteikarten lernen.
window.ABCD_STANDARDPAARE = {
  brueche: [
    {links:{text:'Ein Halb',symbol:'½'},rechts:{text:'1 von 2 Teilen'}},
    {links:{text:'Ein Viertel',symbol:'¼'},rechts:{text:'1 von 4 Teilen'}},
    {links:{text:'Drei Viertel',symbol:'¾'},rechts:{text:'3 von 4 Teilen'}}
  ],
  prozentrechnung: [
    {links:{text:'100 %'},rechts:{text:'Das Ganze'}},
    {links:{text:'50 %'},rechts:{text:'Die Hälfte'}},
    {links:{text:'25 %'},rechts:{text:'Ein Viertel'}},
    {links:{text:'75 %'},rechts:{text:'Drei Viertel'}}
  ],
  gleichungen: [
    {links:{text:'2 + □ = 5'},rechts:{text:'3'}},
    {links:{text:'□ + 4 = 6'},rechts:{text:'2'}},
    {links:{text:'□ − 3 = 5'},rechts:{text:'8'}}
  ],
  funktionen: [
    {links:{text:'4 + 1'},rechts:{text:'5'}},
    {links:{text:'3 verdoppeln'},rechts:{text:'6'}},
    {links:{text:'4 Fahrräder'},rechts:{text:'8 Räder'}}
  ],
  geometrie: [
    {links:{text:'Dreieck',symbol:'△'},rechts:{text:'3 Ecken'}},
    {links:{text:'Quadrat',symbol:'□'},rechts:{text:'4 Ecken'}},
    {links:{text:'Kreis',symbol:'○'},rechts:{text:'Keine Ecken'}},
    {links:{text:'Kugel',symbol:'⚽'},rechts:{text:'Wie ein Ball'}}
  ]
};

window.ABCD_STANDARDSCHRITTE = {
  gleichungen: [
    {text:'Setze deine Zahl ins Kästchen ein.',symbol:'1 + 3 = 4'},
    {text:'Rechne beide Seiten aus.',symbol:'4 = 4'},
    {text:'Prüfe, ob beide Ergebnisse gleich sind.',symbol:'✓'}
  ]
};

// Kurze, eindeutige Lernpaare aus den neuen Kursdaten.
(() => {
  const pair = (a,b,sa,sb,lang) => ({
    links:{text:a,...(sa?{symbol:sa}:{}),...(lang?{sprache:lang}:{})},
    rechts:{text:b,...(sb?{symbol:sb}:{})}
  });
  const en = (a,b,sa,sb) => pair(a,b,sa,sb,'en-GB');
  Object.assign(window.ABCD_STANDARDPAARE, {
    laute:[
      pair('Banane','Drei Silben','🍌'),
      pair('Fisch','Eine Silbe','🐟'),
      pair('Lampe','Zwei Silben','💡')
    ],
    nomen:[
      pair('Hund','der','🐕'),
      pair('Sonne','die','☀️'),
      pair('Heft','das','📓')
    ],
    verben:[
      pair('hüpft','hüpfen'),
      pair('male','malen'),
      pair('spielt','spielen'),
      pair('singt','singen')
    ],
    satzzeichen:[
      pair('Aussagesatz','.',null,''),
      pair('Fragesatz','?'),
      pair('Ausruf','!')
    ],
    lesen:[
      pair('Wer?','Person oder Tier'),
      pair('Wo?','Ort'),
      pair('Warum?','Grund'),
      pair('Was zuerst?','Erste Handlung')
    ],
    hello:[
      en('Hello!','Hallo!','👋'),
      en('Good morning!','Guten Morgen!','☀️'),
      en('Goodbye!','Auf Wiedersehen!'),
      en('Thank you!','Danke!','🎁'),
      en('What is your name?','Wie heisst du?')
    ],
    colours:[
      en('Red','Rot','🔴',''),
      en('Blue','Blau','🔵',''),
      en('Yellow','Gelb','🟡',''),
      en('Green','Grün','🟢',''),
      en('Orange','Orange','🟠','')
    ],
    numbers:[
      en('One','Eins'), en('Two','Zwei'), en('Three','Drei'),
      en('Four','Vier'), en('Five','Fünf')
    ],
    animals:[
      en('Dog','Hund','🐕'),en('Cat','Katze','🐈'),en('Bird','Vogel','🐦'),
      en('Fish','Fisch','🐟'),en('Frog','Frosch','🐸'),en('Duck','Ente','🦆')
    ],
    school:[
      en('Book','Buch','📕'),en('Bag','Tasche','🎒'),en('Pencil','Bleistift','✏️'),
      en('Paper','Papier','📄'),en('Listen','Zuhören'),en('Read','Lesen')
    ],
    pflanzen:[
      pair('Wurzeln','Wasser aufnehmen','🌱'),
      pair('Stängel','Trägt die Blüte'),
      pair('Grüne Blätter','Zucker herstellen','🍃'),
      pair('Samen','Neue Pflanze')
    ],
    tiere:[
      pair('Spatz','Vogel','🐦'),pair('Ameise','Insekt','🐜'),
      pair('Igel','Säugetier','🦔'),pair('Spinne','Spinnentier','🕷️')
    ],
    lebensraeume:[
      pair('Kaulquappe','Teich'),
      pair('Biene','Blumenwiese','🐝','🌼'),
      pair('Regenwurm','Feuchte Erde','🪱'),
      pair('Vogel im Nest','Baumhöhle','🐦')
    ],
    sinne:[
      pair('Augen','Sehen','👀'),pair('Ohren','Hören','👂'),
      pair('Nase','Riechen','👃'),pair('Zunge','Schmecken','👅'),
      pair('Haut','Fühlen','✋')
    ]
  });
  Object.assign(window.ABCD_STANDARDSCHRITTE,{
    laute:[
      {text:'Sprich das Wort «Banane» langsam.'},
      {text:'Klatsche für jeden Sprechtakt: Ba-na-ne.'},
      {text:'Zähle die drei Silben.'}
    ],
    lesen:[
      {text:'Lies den ganzen Satz.'},
      {text:'Suche einen Hinweis zur Frage.'},
      {text:'Prüfe deine Antwort an der Textstelle.'}
    ],
    hello:[
      {text:'Begrüsse die Person: Hello!'},
      {text:'Frage nach dem Namen: What is your name?'},
      {text:'Verabschiede dich: Goodbye!'}
    ],
    numbers:[
      {text:'One',sprache:'en-GB'},{text:'Two',sprache:'en-GB'},
      {text:'Three',sprache:'en-GB'},{text:'Four',sprache:'en-GB'},
      {text:'Five',sprache:'en-GB'}
    ],
    pflanzen:[
      {text:'Ein Samen gelangt in die Erde.'},
      {text:'Eine kleine Wurzel wächst.'},
      {text:'Der Keimling wächst über die Erde.'}
    ]
  });
  window.ABCD_STANDARDHOERWOERTER = {
    hello:['Hello','Hi','Good morning','Goodbye','Bye','Thank you','What is your name?','My name is Sam.'].map(text=>({text,sprache:'en-GB'})),
    numbers:['One','Two','Three','Four','Five','Six','Seven','Eight','Nine','Ten'].map(text=>({text,sprache:'en-GB'})),
    school:['Book','Bag','Pencil','Paper','Listen','Read','Open your book','Take your pencil'].map(text=>({text,sprache:'en-GB'}))
  };
})();
