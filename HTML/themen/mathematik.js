// Die Merksätze bilden die Kurzfassung und die Rückseiten der Lernkarten.
const matheModule = {
  brueche: {
    titel: 'Brüche', symbol: '½', beispiel: 'Eine Pizza hat vier gleich grosse Stücke. Isst du eines, hast du ein Viertel der Pizza gegessen.',
    karten: [
      ['Was bedeutet ein Halb?', 'Ein Ganzes wird in zwei gleich grosse Teile geteilt. Ein Teil ist die Hälfte.'],
      ['Was verrät die untere Zahl im Bruch?', 'Der Nenner zeigt, in wie viele gleich grosse Teile das Ganze geteilt wurde.'],
      ['Was verrät die obere Zahl?', 'Der Zähler sagt, wie viele dieser Teile du nimmst.']
    ],
    aufgaben: [
      frage('Du teilst einen Apfel in zwei gleich grosse Stücke. Welcher Bruch steht für ein Stück?', ['1/4','1/2','2/2'], '1/2', 'Du nimmst einen von zwei gleich grossen Teilen.'),
      frage('Eine Tafel hat vier gleich grosse Stücke. Du isst drei. Welchen Anteil isst du?', ['1/4','3/4','4/4'], '3/4', 'Drei von vier Stücken sind drei Viertel.'),
      frage('Welcher Bruch ist so gross wie eine Hälfte?', ['1/4','3/4','2/4'], '2/4', 'Teile vier gleiche Stücke in zwei gleiche Gruppen. Zwei Stücke bilden eine Hälfte.'),
      frage('Wie viele Viertel brauchst du für einen ganzen Kuchen?', [4,2,3], 4, 'Alle vier Viertel zusammen ergeben den ganzen Kuchen.'),
      frage('Du hast acht Erdbeeren. Wie viele sind ein Viertel davon?', [4,2,6], 2, 'Verteile acht Beeren auf vier gleiche Gruppen. In jeder liegen zwei.')
    ]
  },
  prozentrechnung: {
    titel: 'Prozentrechnung', symbol: '%', beispiel: 'In einer Schachtel liegen zehn Stifte. Fünf sind blau. Das ist die Hälfte der Stifte, also 50 %.',
    karten: [
      ['Was bedeutet Prozent?', 'Prozent bedeutet «von hundert». 10 % sind zehn von hundert gleich grossen Teilen.'],
      ['Wie findest du 50 % einer Menge?', 'Teile die Menge in zwei gleich grosse Gruppen. Eine Gruppe ist die Hälfte, also 50 %.'],
      ['Wie findest du 25 %?', 'Teile die Menge in vier gleich grosse Gruppen. Eine Gruppe ist ein Viertel, also 25 %.']
    ],
    aufgaben: [
      frage('Alle Felder eines Bildes sind bunt. Wie viel Prozent sind das?', ['10 %','50 %','100 %'], '100 %', 'Das ganze Bild entspricht hundert von hundert Teilen.'),
      frage('Die Hälfte eines Kreises ist gelb. Wie viel Prozent sind gelb?', ['25 %','50 %','75 %'], '50 %', 'Eine Hälfte sind fünfzig von hundert Teilen.'),
      frage('Du verschenkst 50 % deiner acht Murmeln. Wie viele verschenkst du?', [2,4,6], 4, 'Die Hälfte von acht Murmeln sind vier.'),
      frage('Ein Beet hat zwölf Blumen. 25 % sind rot. Wie viele sind rot?', [3,4,6], 3, 'Ein Viertel von zwölf sind drei Blumen.'),
      frage('Von vier gleich grossen Feldern sind drei blau. Wie viel Prozent sind blau?', ['25 %','50 %','75 %'], '75 %', 'Jedes Feld entspricht 25 %. Drei Felder ergeben 25 % + 25 % + 25 % = 75 %.')
    ]
  },
  gleichungen: {
    titel: 'Gleichungen', symbol: '=', beispiel: 'Bei 1 + □ = 4 suchst du die Zahl 3. Setze sie ein: 1 + 3 ergibt 4.',
    karten: [
      ['Was sagt das Gleichheitszeichen?', 'Auf beiden Seiten steht gleich viel.'],
      ['Was bedeutet das Kästchen?', 'Es steht für eine fehlende Zahl. Du kannst zum Beispiel vorwärts oder rückwärts zählen, um sie zu finden.'],
      ['Wie prüfst du deine Lösung?', 'Setze deine Zahl ins Kästchen ein und rechne beide Seiten aus. Beide Ergebnisse müssen gleich sein.']
    ],
    aufgaben: gleichungen
  },
  funktionen: {
    titel: 'Funktionen', symbol: '↦', beispiel: 'In die Zahlenmaschine kommt die 3. Die Regel lautet «plus 2». Heraus kommt die 5.',
    karten: [
      ['Was macht eine Zahlenmaschine?', 'Sie ordnet jeder Startzahl nach einer festen Regel genau eine Zielzahl zu.'],
      ['Was heisst verdoppeln?', 'Nimm die Startzahl zweimal. Aus 4 wird zum Beispiel 4 + 4, also 8.'],
      ['Wie prüfst du eine vermutete Regel?', 'Probiere sie mit jedem gezeigten Zahlenpaar aus. Die Zielzahl muss jedes Mal passen.']
    ],
    aufgaben: [
      frage('Die Regel ist «plus 1». Was kommt heraus, wenn du 4 hineingibst?', [3,4,5], 5, 'Rechne 4 + 1 = 5.'),
      frage('Die Maschine verdoppelt. Was wird aus 3?', [5,6,9], 6, 'Nimm die 3 zweimal. 3 + 3 = 6.'),
      frage('Aus 2 wird 5, aus 4 wird 7. Welche Regel passt zu beiden Paaren?', ['Plus 3','Minus 2','Verdoppeln'], 'Plus 3', '2 + 3 ergibt 5 und 4 + 3 ergibt 7.'),
      frage('Die Regel ist «minus 2». Welche Startzahl ergibt 5?', [3,5,7], 7, 'Gehe rückwärts durch die Maschine: 5 + 2 = 7. Zur Probe: 7 − 2 = 5.'),
      frage('Jedes Fahrrad hat zwei Räder. Wie viele Räder gehören zu vier Fahrrädern?', [6,8,10], 8, 'Zähle zu jedem Fahrrad zwei Räder: 2, 4, 6, 8.')
    ]
  },
  geometrie: {
    titel: 'Geometrie', symbol: '△', beispiel: 'Fahre mit dem Finger um ein quadratisches Blatt. Du folgst vier gleich langen Seiten und wechselst an vier Ecken die Richtung.',
    karten: [
      ['Woran erkennst du ein Dreieck?', 'Ein Dreieck hat drei gerade Seiten und drei Ecken.'],
      ['Woran erkennst du ein Quadrat?', 'Ein Quadrat hat vier gleich lange Seiten und vier rechte Winkel, wie die Ecke eines Blattes Papier.'],
      ['Was ist der Unterschied zwischen Kreis und Kugel?', 'Ein Kreis ist eine flache Form. Eine Kugel ist ein Körper wie ein Ball.']
    ],
    aufgaben: [
      frage('Welche Form hat drei Ecken?', ['Kreis','Dreieck','Quadrat'], 'Dreieck', 'Ein Dreieck hat drei Seiten, die sich an drei Ecken treffen.'),
      frage('Wie viele Ecken hat ein Kreis?', [0,1,4], 0, 'Der Rand des Kreises ist rund und hat keine Ecke.'),
      frage('Welche Form hat vier gleich lange Seiten und vier rechte Winkel?', ['Dreieck','Kreis','Quadrat'], 'Quadrat', 'Das sind die beiden Merkmale eines Quadrats.'),
      frage('Welcher Körper hat die Form eines Balls?', ['Würfel','Kugel','Quader'], 'Kugel', 'Ein Ball ist rund wie eine Kugel.'),
      frage('Du gehst einmal um einen quadratischen Sandkasten. Jede Seite ist zwei Schritte lang. Wie viele Schritte gehst du?', [4,6,8], 8, 'Der Sandkasten hat vier Seiten. 2 + 2 + 2 + 2 ergibt 8 Schritte.')
    ]
  }
};

function frage(text, antworten, richtig, weg) {
  return { text, antworten, richtig, weg };
}
