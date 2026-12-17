const deutschModule = {
  laute: {
    titel: "Laute und Silben", symbol: "Aa",
    beispiel: "Sprich «Banane» langsam und klatsche bei Ba-na-ne dreimal.",
    karten: [
      ["Was ist ein Anlaut?","Der Anlaut ist der Laut, den du am Anfang eines Wortes hörst."],
      ["Wie hörst du Silben?","Sprich das Wort langsam. Klatsche einmal für jeden Sprechtakt."],
      ["Was ist ein Reim?","Reimwörter klingen vom letzten betonten Vokal an gleich, zum Beispiel Maus und Haus."]
    ],
    aufgaben: [
      frage("Welches Wort beginnt mit M wie Maus?", ["Hund","Ball","Mond"], "Mond", "Bei Maus und Mond hörst du am Anfang ein M."),
      frage("Wie viele Silben hat «Banane»?", ["Eine","Drei","Zwei"], "Drei", "Sprich Ba-na-ne. Das sind drei Sprechtakte."),
      frage("Was reimt sich auf «Haus»?", ["Maus","Hase","Baum"], "Maus", "Haus und Maus enden beide mit dem Klang «aus»."),
      frage("Welches Wort hat nur eine Silbe?", ["Lampe","Rakete","Fisch"], "Fisch", "Für Fisch klatschst du einmal, für Lam-pe zweimal und für Ra-ke-te dreimal."),
      frage("Welches Wort endet mit einem L-Laut?", ["Bus","Ball","Boot"], "Ball", "Sprich Ball langsam. Ganz am Ende hörst du ein L.")
    ]
  },
  nomen: {
    titel: "Nomen und Artikel", symbol: "N",
    beispiel: "Du siehst eine Katze. Im Satz «Die Katze schläft» ist Katze das Nomen.",
    karten: [
      ["Was ist ein Nomen?","Ein Nomen benennt zum Beispiel ein Tier, ein Ding oder einen Menschen."],
      ["Wie schreibst du ein Nomen?","Nomen beginnen mit einem grossen Buchstaben, auch mitten im Satz."],
      ["Welche bestimmten Artikel gibt es?","In der Einzahl heissen sie der, die und das."]
    ],
    aufgaben: [
      frage("Welches Wort benennt ein Tier?", ["weich","Fuchs","rennt"], "Fuchs", "Fuchs ist der Name einer Tierart und damit ein Nomen."),
      frage("Welcher Artikel passt vor «Sonne»?", ["die","der","das"], "die", "Man sagt «die Sonne»."),
      frage("Wie schreibst du das Tier in «Ich sehe einen …»?", ["hund","hUnd","Hund"], "Hund", "Hund ist ein Nomen und beginnt mit einem grossen H."),
      frage("Was passt in «Hier liegen drei …»?", ["Buch","Bücher","Buches"], "Bücher", "Ein Buch ist die Einzahl. Mehrere davon heissen Bücher."),
      frage("Was passt in «Auf dem Tisch liegt … Heft»?", ["das","der","die"], "das", "Der passende bestimmte Artikel zu Heft ist «das».")
    ]
  },
  verben: {
    titel: "Verben entdecken", symbol: "V",
    beispiel: "Im Satz «Mia hüpft» erzählt «hüpft», was Mia tut.",
    karten: [
      ["Was kann ein Verb erzählen?","Es kann sagen, was jemand tut oder was passiert."],
      ["Was ist die Grundform?","Die Grundform findest du zum Beispiel im Wörterbuch. Ein Beispiel ist «spielen»."],
      ["Wieso ändert sich ein Verb?","Die Form passt sich der Person an. Du sagst «ich male» und «du malst»."]
    ],
    aufgaben: [
      frage("Was tut der Hund in «Der Hund bellt»?", ["Er schläft.","Er liest.","Er bellt."], "Er bellt.", "Das Verb «bellt» nennt seine Tätigkeit."),
      frage("Was passt zu «Ich … ein Bild»?", ["malt","male","malst"], "male", "Zur Person «ich» passt hier «male»."),
      frage("Wie lautet die Grundform von «hüpft»?", ["hüpfen","Hüpfer","hüpfend"], "hüpfen", "Im Wörterbuch findest du das Verb unter «hüpfen»."),
      frage("Was passt in «Wir … im Garten»?", ["spielt","spielst","spielen"], "spielen", "Bei «wir» heisst die Form «spielen»."),
      frage("Welches Wort ist das Verb in «Am Morgen singt Lina»?", ["Lina","singt","Morgen"], "singt", "Lina tut etwas. Sie singt.")
    ]
  },
  satzzeichen: {
    titel: "Sätze und Satzzeichen", symbol: "?!",
    beispiel: "«Wo ist der Ball?» fragt nach einem Ort. Das Fragezeichen zeigt dir das schon beim Lesen.",
    karten: [
      ["Wie beginnt ein Satz?","Sein erstes Wort beginnt mit einem grossen Buchstaben."],
      ["Wann setzt du einen Punkt?","Ein einfacher Aussagesatz endet mit einem Punkt."],
      ["Was zeigt ein Ausrufezeichen?","Ein Ausruf oder eine nachdrückliche Aufforderung kann damit enden."]
    ],
    aufgaben: [
      frage("Wie endet die Frage «Wie heisst du»?", ["?",".",","], "?", "Hier fragt jemand nach einem Namen. Dafür setzt du ein Fragezeichen."),
      frage("Welcher Anfang ist richtig?", ["heute regnet es.","hEute regnet es.","Heute regnet es."], "Heute regnet es.", "Das erste Wort im Satz beginnt gross."),
      frage("Welches Zeichen passt zu einem einfachen Bericht wie «Mia malt ein Bild»?", ["Komma","Punkt","Fragezeichen"], "Punkt", "Der Satz berichtet etwas und endet mit einem Punkt."),
      frage("Welcher Satz stellt eine Frage?", ["Wo ist Tim?","Tim spielt.","Komm her!"], "Wo ist Tim?", "«Wo» fragt nach einem Ort."),
      frage("Welches Zeichen passt zu dem lauten Warnruf «Halt»?", ["Fragezeichen","Komma","Ausrufezeichen"], "Ausrufezeichen", "Mit «Halt!» ruft jemand nachdrücklich zum Anhalten auf.")
    ]
  },
  lesen: {
    titel: "Lesespürnasen", symbol: "Ab",
    beispiel: "«Nora stellt ihre nassen Stiefel vor die Tür.» Das Wort «nassen» verrät dir etwas über die Stiefel.",
    karten: [
      ["Wie findest du heraus, wer etwas tut?","Suche die Person oder das Tier, das im Satz handelt."],
      ["Woran erkennst du die Reihenfolge?","Wörter wie zuerst, dann und zuletzt helfen dir."],
      ["Wie prüfst du eine Antwort?","Lies die passende Stelle noch einmal und suche einen Hinweis für deine Antwort."]
    ],
    aufgaben: [
      frage("«Milo legt den Schlüssel unter die Matte.» Wo liegt er?", ["In der Tasche","Hinter der Tür","Unter der Matte"], "Unter der Matte", "Die Wörter «unter die Matte» verraten den Ort."),
      frage("«Erst malt Ida, dann liest sie.» Was tut Ida zuerst?", ["Sie schläft.","Sie malt.","Sie liest."], "Sie malt.", "«Erst» steht hier vor «malt»."),
      frage("«Ben trägt einen Schirm, weil es regnet.» Warum trägt Ben ihn?", ["Es regnet.","Es schneit.","Es ist heiss."], "Es regnet.", "Nach «weil» steht der Grund."),
      frage("«Der Hase knabbert. Der Igel schläft.» Wer schläft?", ["Der Hase","Beide Tiere","Der Igel"], "Der Igel", "Der zweite Satz sagt ausdrücklich, dass der Igel schläft."),
      frage("«Lina pflanzt einen Samen. Bald wächst ein Blatt.» Welche Überschrift passt?", ["Eine Katze schläft","Eine Pflanze wächst","Ein Ball rollt"], "Eine Pflanze wächst", "Beide Sätze erzählen vom Wachsen einer Pflanze.")
    ]
  }
};
