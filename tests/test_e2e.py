"""Play the actual quiz, including recovery after a reload and result rendering."""
import os
import re
import unittest

from playwright.sync_api import expect, sync_playwright

from local_server import local_server


class LernweltE2E(unittest.TestCase):
    def test_quiz_reload_and_result(self):
        base = self.enterContext(local_server())
        pw = self.enterContext(sync_playwright())
        browser = pw.chromium.launch(executable_path=os.environ.get("CHROMIUM_EXECUTABLE"))
        self.addCleanup(browser.close)
        context = browser.new_context(viewport={"width": 800, "height": 1024}, has_touch=True)
        page = context.new_page()
        errors = []
        page.on("pageerror", lambda error: errors.append(str(error)))
        page.goto(base)
        page.get_by_role("button", name=re.compile("Lernfuchs")).click()
        page.goto(f"{base}/#quiz/gleichungen")
        # Vier richtige Antworten und absichtlich eine falsche (4 statt 3).
        for i, antwort in enumerate([3, 2, 2, 8, 4]):
            expect(page.get_by_text(f"Aufgabe {i + 1} von 5", exact=True)).to_be_visible()
            page.get_by_role("radio", name=str(antwort), exact=True).check()
            page.get_by_role("button", name="Zum Ergebnis" if i == 4 else "Weiter →").click()
            if i == 0:
                page.wait_for_function("navigator.serviceWorker.controller !== null")
                context.set_offline(True)
                page.reload()
        expect(page.get_by_text("80 %", exact=True)).to_be_visible()
        expect(page.get_by_text(re.compile("4 von 5 richtig"))).to_be_visible()
        page.reload()
        expect(page.get_by_text("80 %", exact=True)).to_be_visible()
        self.assertEqual(errors, [])


if __name__ == "__main__":
    unittest.main()
