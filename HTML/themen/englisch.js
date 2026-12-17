const englischModule = {
  hello: {
    titel: "Hello! Begrüssungen", symbol: "Hi",
    beispiel: "Mia trifft Ben. Sie sagt «Hello!» und Ben antwortet «Hi!».",
    karten: [
      ["Wie begrüsst du jemanden?","Hello und Hi bedeuten Hallo."],
      ["Wie fragst du nach dem Namen?","Du fragst «What is your name?». Die Antwort kann «My name is Sam» sein."],
      ["Wie verabschiedest du dich?","Goodbye oder kurz Bye bedeutet Auf Wiedersehen."]
    ],
    aufgaben: [
      frage("Du triffst eine Freundin. Wie sagst du Hallo?", ["Goodbye!","Thank you!","Hello!"], "Hello!", "Hello ist eine Begrüssung."),
      frage("Wie sagst du «Guten Morgen»?", ["Goodbye!","Good morning!","Good night!"], "Good morning!", "Morning bedeutet Morgen."),
      frage("Ben fragt «What is your name?». Was passt?", ["My name is Mia.","Good night.","It is red."], "My name is Mia.", "Mia nennt ihren Namen."),
      frage("Dein Freund geht nach Hause. Wie sagst du Tschüss?", ["Hi!","Please!","Bye!"], "Bye!", "Bye ist eine kurze Verabschiedung."),
      frage("Du bekommst ein Geschenk. Was sagst du zum Dank?", ["My name is Jo.","Thank you!","Good evening!"], "Thank you!", "Thank you bedeutet Danke.")
    ]
  },
  colours: {
    titel: "Colours · Farben", symbol: "●",
    beispiel: "«The leaf is green» bedeutet «Das Blatt ist grün».",
    karten: [
      ["Was heisst rot?","Red bedeutet rot. Eine rote Tasche ist «a red bag»."],
      ["Was heisst blau?","Blue bedeutet blau. Ein blauer Stift ist «a blue pencil»."],
      ["Was heisst gelb?","Yellow bedeutet gelb. Eine gelbe Blume ist «a yellow flower»."]
    ],
    aufgaben: [
      frage("Welche Farbe bedeutet «green»?", ["Blau","Rot","Grün"], "Grün", "Green heisst grün, wie ein grünes Blatt."),
      frage("Wie sagst du «gelb» auf Englisch?", ["Blue","Yellow","Red"], "Yellow", "Eine gelbe Banane ist «a yellow banana»."),
      frage("Welche Tasche ist «a blue bag»?", ["Eine blaue Tasche","Eine gelbe Tasche","Eine rote Tasche"], "Eine blaue Tasche", "Blue beschreibt die Farbe Blau."),
      frage("Welche Farbe hat der Ball im Satz «The ball is red»?", ["Grün","Blau","Rot"], "Rot", "Das Wort red bedeutet rot."),
      frage("Du mischst rote und gelbe Malfarbe. Wie heisst die neue Farbe auf Englisch?", ["Green","Orange","Blue"], "Orange", "Die neue Farbe ist Orange. Auf Englisch schreibt man sie orange.")
    ]
  },
  numbers: {
    titel: "Numbers · Zahlen", symbol: "10",
    beispiel: "Du zählst fünf Finger auf Englisch: one, two, three, four, five.",
    karten: [
      ["Wie zählst du bis drei?","One, two, three bedeutet eins, zwei, drei."],
      ["Was kommt nach three?","Four und five bedeuten vier und fünf."],
      ["Wie zählst du von sechs bis zehn?","Six, seven, eight, nine, ten."]
    ],
    aufgaben: [
      frage("Was heisst «two»?", ["Drei","Zehn","Zwei"], "Zwei", "Die Reihe beginnt mit one, two."),
      frage("Welches Wort fehlt in «one, two, …, four»?", ["ten","three","five"], "three", "Three steht zwischen two und four."),
      frage("Du siehst fünf Sterne. Was passt?", ["Five stars","Four stars","Six stars"], "Five stars", "Five bedeutet fünf und stars bedeutet Sterne."),
      frage("Welche Zahl kommt nach «seven»?", ["six","nine","eight"], "eight", "Die Reihenfolge lautet six, seven, eight."),
      frage("Wie sagst du «zehn»?", ["three","ten","two"], "ten", "Ten ist das englische Wort für zehn.")
    ]
  },
  animals: {
    titel: "Animals · Tiere", symbol: "🐾",
    beispiel: "«The dog runs» bedeutet «Der Hund rennt». Dog ist das Tierwort.",
    karten: [
      ["Wie heissen Hund und Katze?","Dog bedeutet Hund und cat bedeutet Katze."],
      ["Wie heissen Vogel und Fisch?","Bird bedeutet Vogel und fish bedeutet Fisch."],
      ["Wie heissen Frosch und Ente?","Frog bedeutet Frosch und duck bedeutet Ente."]
    ],
    aufgaben: [
      frage("Welches Tier ist «a cat»?", ["Eine Katze","Ein Hund","Ein Frosch"], "Eine Katze", "Cat ist das englische Wort für Katze."),
      frage("Wie heisst ein Hund auf Englisch?", ["Duck","Bird","Dog"], "Dog", "Dog bedeutet Hund. Duck ist eine Ente."),
      frage("Welche Karte passt zu «fish»?", ["Ein Vogel","Ein Fisch","Ein Fuchs"], "Ein Fisch", "Fish bedeutet Fisch."),
      frage("«A bird sits in the tree.» Welches Tier sitzt im Baum?", ["Ein Vogel","Eine Katze","Ein Frosch"], "Ein Vogel", "Bird bezeichnet einen Vogel."),
      frage("Du siehst eine Ente. Wie nennst du sie auf Englisch?", ["Dog","Frog","Duck"], "Duck", "Das englische Wort für Ente ist duck.")
    ]
  },
  school: {
    titel: "At school · In der Schule", symbol: "✎",
    beispiel: "«Open your book» bedeutet «Öffne dein Buch». So bittet dich jemand, dein Buch aufzuschlagen.",
    karten: [
      ["Was ist ein book?","Book heisst Buch. Bag bedeutet Tasche."],
      ["Womit schreibst du?","Ein pencil ist ein Bleistift. Paper bedeutet Papier."],
      ["Was bedeutet listen?","Listen bedeutet zuhören. Read bedeutet lesen."]
    ],
    aufgaben: [
      frage("Was holst du bei «Take your pencil» hervor?", ["Dein Buch","Deine Tasche","Deinen Bleistift"], "Deinen Bleistift", "Pencil ist der Bleistift."),
      frage("Was bedeutet «book»?", ["Tasche","Buch","Blatt"], "Buch", "Book ist das englische Wort für Buch."),
      frage("Du hörst «Listen, please». Was sollst du tun?", ["Zuhören","Zeichnen","Aufstehen"], "Zuhören", "Listen bedeutet zuhören und please bedeutet bitte."),
      frage("Wie sagst du «meine Tasche»?", ["My book","My pencil","My bag"], "My bag", "My bedeutet mein oder meine. Bag bedeutet Tasche."),
      frage("Auf einer Karte steht «Read». Was passt?", ["Laufen","Lesen","Malen"], "Lesen", "Read ist das englische Verb für lesen.")
    ]
  }
};
