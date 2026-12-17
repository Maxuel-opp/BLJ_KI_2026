const biologieModule = {
  pflanzen: {
    titel: "Pflanzen entdecken", symbol: "🌱",
    beispiel: "Bei einer Sonnenblume siehst du den Stängel, die Blätter und die Blüte. Die Wurzeln liegen meist unter der Erde.",
    karten: [
      ["Was tun Wurzeln?","Sie halten die Pflanze fest und nehmen Wasser aus dem Boden auf."],
      ["Wozu dienen grüne Blätter?","Mit Licht, Wasser und einem Gas aus der Luft kann die Pflanze in ihren grünen Blättern Zucker herstellen."],
      ["Was kann aus einem Samen wachsen?","Unter passenden Bedingungen kann aus ihm eine junge Pflanze wachsen."]
    ],
    aufgaben: [
      frage("Welcher Teil nimmt bei einer Sonnenblume Wasser aus der Erde auf?", ["Die Wurzeln","Die Blütenblätter","Die Samen"], "Die Wurzeln", "Die Wurzeln nehmen Wasser aus dem Boden auf."),
      frage("Was trägt die Blüte einer Sonnenblume?", ["Ein Stein","Ein Blattstiel","Der Stängel"], "Der Stängel", "Die Blüte sitzt oben am Stängel."),
      frage("Was brauchen grüne Blätter, um mit Wasser und Luft Zucker zu bilden?", ["Sandkörner","Licht","Federn"], "Licht", "Licht liefert der Pflanze dafür Energie."),
      frage("Was kann aus einem Bohnensamen wachsen?", ["Eine Bohnenpflanze","Ein Apfelbaum","Ein Moospolster"], "Eine Bohnenpflanze", "Im Bohnensamen steckt der Anfang einer neuen Bohnenpflanze."),
      frage("Ein Keimling bekommt zuerst eine kleine Wurzel. Wobei hilft sie?", ["Fliegen","Töne hören","Wasser aufnehmen"], "Wasser aufnehmen", "Die junge Wurzel versorgt den Keimling mit Wasser.")
    ]
  },
  tiere: {
    titel: "Tiere und ihre Merkmale", symbol: "🐾",
    beispiel: "Ein Spatz und ein Pinguin sehen verschieden aus. Beide tragen Federn und gehören zu den Vögeln.",
    karten: [
      ["Woran erkennst du Vögel?","Alle Vögel haben Federn. Manche können fliegen, andere schwimmen besonders gut."],
      ["Was haben Insekten gemeinsam?","Erwachsene Insekten haben sechs Beine. Dazu gehören Käfer und Ameisen."],
      ["Was ist typisch für Säugetiere?","Ihre Jungen trinken am Anfang Milch der Mutter."]
    ],
    aufgaben: [
      frage("Welches Tier trägt Federn?", ["Ameise","Spatz","Fuchs"], "Spatz", "Der Spatz ist ein Vogel und hat Federn."),
      frage("Wie viele Beine hat eine erwachsene Ameise?", ["Sechs","Vier","Acht"], "Sechs", "Ameisen sind Insekten. Sie haben drei Beinpaare."),
      frage("Welches Tier ist ein Säugetier?", ["Frosch","Amsel","Igel"], "Igel", "Igeljunge trinken Milch von ihrer Mutter."),
      frage("Ein Pinguin kann nicht fliegen. Woran erkennst du trotzdem den Vogel?", ["An seinen Fühlern","An seinen Federn","An seinem Fell"], "An seinen Federn", "Auch das dichte Kleid des Pinguins besteht aus Federn."),
      frage("Du zählst acht Beine an einer Spinne. Zu welcher Gruppe gehört sie?", ["Zu den Spinnentieren","Zu den Insekten","Zu den Vögeln"], "Zu den Spinnentieren", "Spinnen haben acht Beine. Erwachsene Insekten haben sechs.")
    ]
  },
  lebensraeume: {
    titel: "Wald, Wiese und Teich", symbol: "☘",
    beispiel: "An einem Teich findest du Wasser, feuchte Ufer und Pflanzen. Dort können unterschiedliche Lebewesen Nahrung und Schutz finden.",
    karten: [
      ["Was ist ein Lebensraum?","Das ist ein Ort, an dem ein Lebewesen passende Bedingungen zum Leben findet."],
      ["Wer lebt im Teich?","Dort leben zum Beispiel Fische und Kaulquappen. Am Ufer wachsen oft Schilfpflanzen."],
      ["Was bietet eine Blumenwiese?","Blüten liefern vielen Insekten Nahrung. Zwischen den Halmen finden kleine Tiere Schutz."]
    ],
    aufgaben: [
      frage("Wo kann eine Kaulquappe schwimmen?", ["In einem Teich","In einer trockenen Baumhöhle","Auf einem Kiesweg"], "In einem Teich", "Kaulquappen leben im Wasser."),
      frage("Was sucht eine Biene oft in Blüten?", ["Kiesel und Sand","Federn und Fell","Nektar und Pollen"], "Nektar und Pollen", "Viele Blüten bieten Bienen Nektar und Pollen als Nahrung."),
      frage("Was bietet eine Baumhöhle einem Vogel?", ["Eine offene Wiese","Einen geschützten Platz","Einen tiefen Teich"], "Einen geschützten Platz", "Einige Vögel bauen ihr Nest geschützt in einer Baumhöhle."),
      frage("Wo lebt ein Regenwurm meist?", ["In feuchter Erde","Auf trockenem Glas","Hoch in der Luft"], "In feuchter Erde", "Im feuchten Boden findet der Regenwurm passende Bedingungen."),
      frage("Wie beobachtest du einen Frosch am Teich?", ["Du jagst ihn durchs Schilf.","Du trägst ihn nach Hause.","Ruhig vom Ufer aus"], "Ruhig vom Ufer aus", "Vom Ufer kannst du den Frosch sehen und lässt ihn in seinem Lebensraum.")
    ]
  },
  sinne: {
    titel: "Meine fünf Sinne", symbol: "✋",
    beispiel: "Wenn du eine Orange anschaust und an ihrer Schale riechst, nutzt du zwei Sinne gleichzeitig.",
    karten: [
      ["Womit siehst und hörst du?","Mit den Augen nimmst du Licht und Farben wahr. Mit den Ohren hörst du Geräusche."],
      ["Womit riechst und schmeckst du?","Die Nase hilft dir beim Riechen und die Zunge beim Schmecken."],
      ["Womit fühlst du eine raue Oberfläche?","Mit der Haut kannst du zum Beispiel glatt, rau, warm oder kühl wahrnehmen."]
    ],
    aufgaben: [
      frage("Du hörst eine Glocke. Welches Sinnesorgan hilft dir?", ["Augen","Nase","Ohren"], "Ohren", "Deine Ohren nehmen den Klang wahr."),
      frage("Du erkennst einen roten Ball an seiner Farbe. Was nutzt du?", ["Deinen Tastsinn","Deinen Sehsinn","Deinen Hörsinn"], "Deinen Sehsinn", "Mit den Augen kannst du Farben unterscheiden."),
      frage("Womit nimmst du den Duft einer Rose wahr?", ["Mit der Nase","Mit dem Ellbogen","Mit den Ohren"], "Mit der Nase", "Die Nase hilft dir, Gerüche wahrzunehmen."),
      frage("Du fühlst mit den Fingern eine raue Baumrinde. Welchen Sinn nutzt du?", ["Geschmackssinn","Hörsinn","Tastsinn"], "Tastsinn", "Die Haut deiner Finger nimmt die Oberfläche wahr."),
      frage("Du schmeckst, dass ein Stück Apfel süss ist. Was hilft dabei?", ["Das Auge","Die Zunge","Das Ohr"], "Die Zunge", "Auf der Zunge sitzen Geschmacksknospen, mit denen du unter anderem süss wahrnimmst.")
    ]
  }
};
