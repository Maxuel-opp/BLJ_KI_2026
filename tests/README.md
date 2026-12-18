# Testpyramide für ABCD · Lernwelt

| Ebene | Anzahl | Geprüft |
| --- | ---: | --- |
| Unit | 17 | Punkte, Prozentwert, neuer Quizstand, Wiederherstellung und ungültige Speicherdaten |
| Integration | 4 | HTTP-Server mit temporärem SQLite: Status, Speichern/Laden, Versionskonflikt und Validierung |
| End-to-End | 1 | Quiz im Browser starten, offline neu laden und fortsetzen, 80 % erreichen und Ergebnis nach Neuladen sehen |

Die Unit-Tests messen **Zeilen, Verzweigungen und Funktionen von `HTML/quizlogik.js`**, nicht von der gesamten App. Integration und Browser erhöhen diese Kennzahl nicht. Es werden keine Produktionsdaten verwendet.

## Lokal ausführen

Mit Node.js 24 und Python 3.12 oder 3.13, ab dem Repository-Hauptordner (Linux, wie in GitHub Actions):

```sh
node --test --experimental-test-coverage --test-coverage-include=HTML/quizlogik.js tests/quizlogik.test.cjs
python -m unittest discover -s tests -p test_integration.py
python -m pip install -r tests/requirements.txt
python -m playwright install chromium
python -m unittest discover -s tests -p test_e2e.py
```
