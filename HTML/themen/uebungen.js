const practiceSets = {
  brueche: [
    { prompt: "Ein Apfel ist in vier gleich grosse Stücke geteilt. Zwei davon liegen auf deinem Teller. Schreibe den Anteil als Bruch.", answers: ["2/4","1/2","½","zwei viertel","ein halb"], hint: "Schreibe zuerst die Anzahl auf deinem Teller und darunter die Anzahl aller Stücke." },
    { prompt: "Du teilst zwölf Trauben gerecht auf drei Teller. Wie viele Trauben liegen auf einem Teller?", answers: ["4","vier"], hint: "Verteile die Trauben der Reihe nach auf alle drei Teller." },
    { prompt: "Von acht gleich grossen Pizzastücken bleibt eines übrig. Schreibe den übrigen Anteil als Bruch.", answers: ["1/8","⅛","ein achtel"], hint: "Ein einziges Stück von insgesamt acht ist übrig." }
  ],
  prozentrechnung: [
    { prompt: "Die Hälfte deiner zehn Buntstifte ist neu. Wie viele neue Stifte hast du?", answers: ["5","fünf"], hint: "Teile zehn Stifte in zwei gleich grosse Gruppen." },
    { prompt: "Von vier gleichen Kästchen malst du eines an. Wie viel Prozent sind angemalt?", answers: ["25","25%","25 Prozent"], hint: "Jedes der vier Kästchen ist ein Viertel des ganzen Bildes." },
    { prompt: "Auf einem Blech liegen zwanzig Kekse. Du verschenkst 25 %. Wie viele Kekse verschenkst du?", answers: ["5","fünf"], hint: "25 % ist ein Viertel. Teile zwanzig durch vier." }
  ],
  gleichungen: [
    { prompt: "Im Bus sitzen Kinder. Drei steigen ein, jetzt sind es acht. Wie viele waren zuerst im Bus?", answers: ["5","fünf"], hint: "Gehe von acht drei Schritte zurück." },
    { prompt: "Ergänze die fehlende Zahl in 9 − □ = 6.", answers: ["3","drei"], hint: "Zähle von sechs bis neun. Wie viele Schritte sind es?" },
    { prompt: "Zwei Tüten enthalten gleich viele Murmeln. Zusammen sind es zehn. Wie viele liegen in jeder Tüte?", answers: ["5","fünf"], hint: "Verteile zehn Murmeln gerecht auf zwei Tüten." }
  ],
  funktionen: [
    { prompt: "Deine Zahlenmaschine rechnet «plus 3». Du schiebst eine 5 hinein. Welche Zahl kommt heraus?", answers: ["8","acht"], hint: "Zähle ab fünf noch drei Schritte weiter." },
    { prompt: "Die Regel ist «verdoppeln». Welche Startzahl brauchst du für das Ergebnis 10?", answers: ["5","fünf"], hint: "Suche die Zahl, die zweimal zusammen zehn ergibt." },
    { prompt: "An jedem Tisch sitzen drei Kinder. Wie viele Kinder sitzen an vier vollen Tischen?", answers: ["12","zwölf"], hint: "Zähle in Dreierschritten, einmal für jeden Tisch." }
  ],
  geometrie: [
    { prompt: "Du legst ein Dreieck aus Stäbchen. Jedes Stäbchen bildet eine ganze Seite. Wie viele brauchst du?", answers: ["3","drei"], hint: "Fahre den Rand eines Dreiecks einmal entlang." },
    { prompt: "Ein Beet ist quadratisch. Jede Seite ist drei Schritte lang. Wie viele Schritte gehst du einmal rundherum?", answers: ["12","zwölf"], hint: "Addiere drei Schritte für jede der vier Seiten." },
    { prompt: "Du zeichnest eine flache, runde Form ohne Ecken mit einem Zirkel. Wie heisst sie?", answers: ["Kreis","ein Kreis","Kreislinie"], hint: "Denke an die Form einer Münze, wenn du von oben darauf schaust." }
  ],
  laute: [
    { prompt: "Klatsche das Wort «Tomate». Wie viele Silben hörst du?", answers: ["3","drei"], hint: "Sprich langsam To-ma-te." },
    { prompt: "Sprich «Rose» laut. Schreibe den ersten Buchstaben.", answers: ["R"], hint: "Höre auf den Laut, mit dem das Wort beginnt." },
    { prompt: "Welches Tier reimt sich auf Haus und knabbert gern am Käse?", answers: ["Maus","eine Maus","die Maus"], hint: "Ersetze das H in Haus durch ein M." }
  ],
  nomen: [
    { prompt: "Ergänze den bestimmten Artikel in «… Blume wächst».", answers: ["Die"], hint: "Blume hat denselben bestimmten Artikel wie Sonne." },
    { prompt: "Eine Maus, zwei …? Schreibe das fehlende Nomen in der Mehrzahl.", answers: ["Mäuse"], hint: "Das au in Maus wird in der Mehrzahl zu äu." },
    { prompt: "Welches Wort ist das Nomen in «Der Fuchs schläft»? Schreibe das Tierwort.", answers: ["Fuchs"], hint: "Das gesuchte Wort benennt ein Tier." }
  ],
  verben: [
    { prompt: "Ergänze das Verb «malen» in «Du … ein Bild».", answers: ["malst"], hint: "Bei du hängt am Wortstamm mal- ein -st." },
    { prompt: "Schreibe die Grundform von «springt».", answers: ["springen"], hint: "Denke an den Satz «Wir können weit …»." },
    { prompt: "Setze «spielen» passend ein. «Wir … im Hof.»", answers: ["spielen"], hint: "Bei wir hat das Verb hier dieselbe Form wie im Wörterbuch." }
  ],
  satzzeichen: [
    { prompt: "Tippe das fehlende Satzzeichen hinter «Wann kommst du nach Hause».", answers: ["?"], hint: "Der Satz fragt nach einer Zeit." },
    { prompt: "Tippe das Satzzeichen für den ruhigen Aussagesatz «Im Garten blüht eine Rose».", answers: ["."], hint: "Der Satz berichtet etwas." },
    { prompt: "Tippe das Satzzeichen für den lauten Warnruf «Stopp».", answers: ["!"], hint: "Der Ruf soll jemanden sofort zum Anhalten bewegen." }
  ],
  lesen: [
    { prompt: "«Ada steckt den Ball in die Tasche. Das Seil bleibt im Korb.» Was liegt im Korb?", answers: ["Seil","das Seil"], hint: "Lies den zweiten Satz noch einmal." },
    { prompt: "«Vor dem Schlafen liest Noa ein Buch.» Was liest Noa?", answers: ["Buch","ein Buch","ein buch."], hint: "Suche das Wort direkt hinter «ein»." },
    { prompt: "«Mila füttert zuerst den Hund und danach den Kater.» Welches Tier bekommt zuerst Futter?", answers: ["Hund","der Hund","den Hund"], hint: "Achte auf das Wort «zuerst»." }
  ],
  hello: [
    { prompt: "Du triffst Kim am Morgen. Ergänze «Good …!».", answers: ["morning"], hint: "Gesucht ist das englische Wort für Morgen." },
    { prompt: "Jemand schenkt dir einen Stift. Ergänze «Thank …!».", answers: ["you"], hint: "Der ganze Ausdruck bedeutet Danke." },
    { prompt: "Stelle dich vor. Ergänze «My … is Sam».", answers: ["name"], hint: "Das fehlende Wort bedeutet Name." }
  ],
  colours: [
    { prompt: "Übersetze die Farbe einer reifen gelben Banane ins Englische.", answers: ["yellow"], hint: "Das englische Wort für gelb beginnt mit y." },
    { prompt: "Vervollständige «Der Ball ist blau» auf Englisch. «The ball is …».", answers: ["blue"], hint: "Das Wort beginnt mit bl-." },
    { prompt: "Schreibe das englische Wort für grün, wie ein frisches Blatt.", answers: ["green"], hint: "Das englische Farbwort beginnt mit gr- und hat zwei e." }
  ],
  numbers: [
    { prompt: "Fülle die Lücke mit einem englischen Zahlwort. «Two, three, …, five».", answers: ["four"], hint: "Gesucht ist die Zahl nach drei." },
    { prompt: "Schreibe die Anzahl der Finger einer Hand als englisches Zahlwort.", answers: ["five"], hint: "Das Zahlwort beginnt mit f und endet auf -ive." },
    { prompt: "Zähle auf Englisch zurück. «Ten, nine, …».", answers: ["eight"], hint: "Gesucht ist das englische Wort für acht." }
  ],
  animals: [
    { prompt: "Schreibe das englische Wort für die Katze, die auf dem Sofa schläft.", answers: ["cat","a cat"], hint: "Das Wort hat drei Buchstaben und beginnt mit c." },
    { prompt: "Ein Frosch springt in den Teich. Wie heisst Frosch auf Englisch?", answers: ["frog","a frog"], hint: "Das gesuchte Wort beginnt mit fr-." },
    { prompt: "Ergänze «The … swims». Das fehlende Wort bedeutet Fisch.", answers: ["fish"], hint: "Der Anfang klingt wie bei Fisch, aber das englische Wort endet auf -sh." }
  ],
  school: [
    { prompt: "Packe deinen Bleistift ein. Ergänze «my …» mit dem englischen Wort für Bleistift.", answers: ["pencil"], hint: "Das Wort beginnt mit pen- und endet mit -cil." },
    { prompt: "«Open your …» bedeutet «Öffne dein Buch». Schreibe das fehlende Wort.", answers: ["book"], hint: "Im englischen Wort für Buch stehen zwei o." },
    { prompt: "Du möchtest «meine Tasche» sagen. Ergänze «my …».", answers: ["bag"], hint: "Das englische Wort beginnt mit b und hat drei Buchstaben." }
  ],
  pflanzen: [
    { prompt: "Welche Teile verankern einen Baum in der Erde? Schreibe das Wort in der Mehrzahl.", answers: ["Wurzeln","die Wurzeln"], hint: "Sie wachsen meist unter der Erde und nehmen Wasser auf." },
    { prompt: "Du säst eine Bohne. Welche Pflanze kann daraus wachsen?", answers: ["Bohnenpflanze","eine Bohnenpflanze","Bohne"], hint: "Überlege, zu welcher Pflanzenart der Samen gehört." },
    { prompt: "Ergänze das Wort mit L. Grüne Blätter nutzen … von der Sonne, um Zucker herzustellen.", answers: ["Licht","Sonnenlicht"], hint: "Es macht einen dunklen Platz hell." }
  ],
  tiere: [
    { prompt: "Du zählst die Beine von zwei erwachsenen Ameisen. Wie viele sind es zusammen?", answers: ["12","zwölf"], hint: "Jede Ameise hat sechs Beine." },
    { prompt: "Was bedeckt den Körper eines Spatzes? Schreibe das Wort mit F.", answers: ["Federn","Federkleid","das Federkleid"], hint: "Es ist die typische Körperbedeckung eines Vogels." },
    { prompt: "Ein Igeljunges trinkt bei seiner Mutter. Was bekommt es dort?", answers: ["Milch","Muttermilch"], hint: "Wie andere Säugetiere säugt der Igel seine Jungen." }
  ],
  lebensraeume: [
    { prompt: "Ergänze den Lebensraum mit T. «Die Kaulquappe schwimmt im …».", answers: ["Teich"], hint: "Das gesuchte Wort steht für ein kleines, stehendes Gewässer." },
    { prompt: "Eine Biene trinkt süssen Saft aus einer Blüte. Wie heisst der Saft?", answers: ["Nektar","Blütennektar"], hint: "Das Wort beginnt mit N. Pollen sind der Blütenstaub." },
    { prompt: "Ein Vogel sucht ein geschütztes Loch im Stamm. Ergänze «Er nistet in einer Baum…». Schreibe nur den fehlenden Wortteil.", answers: ["Höhle"], hint: "Ein hohler Raum mit Eingang heisst auch Höhle." }
  ],
  sinne: [
    { prompt: "Du schliesst die Augen und erkennst eine Glocke am Klang. Welchen Sinn benutzt du?", answers: ["Hörsinn","Gehör","den Hörsinn"], hint: "Überlege, was deine Ohren machen." },
    { prompt: "Du riechst an einer Blüte. Ergänze «Ich rieche mit der …».", answers: ["Nase"], hint: "Das Sinnesorgan sitzt mitten im Gesicht." },
    { prompt: "Mit geschlossenen Augen ertastest du eine raue Rinde. Wie heisst dieser Sinn?", answers: ["Tastsinn","den Tastsinn","Fühlsinn"], hint: "Der Name beginnt mit dem Wortstamm von «tasten»." }
  ]
};
