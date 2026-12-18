"""Exercise HTTP, profile validation, and the real SQLite database together."""
import json
import unittest
from urllib.error import HTTPError
from urllib.request import Request, urlopen

from local_server import local_server


class ProfileIntegration(unittest.TestCase):
    def setUp(self):
        self.base = self.enterContext(local_server())

    def request(self, path, method="GET", token=None, body=None):
        headers = {"Authorization": f"Bearer {token}"} if token else {}
        data = None if body is None else json.dumps(body).encode()
        req = Request(self.base + path, data=data, headers=headers, method=method)
        try:
            with urlopen(req, timeout=5) as response:
                return response.status, json.load(response)
        except HTTPError as response:
            with response:
                return response.code, json.load(response)

    def test_health_reads_database(self):
        self.assertEqual(self.request("/health"), (200, {"status": "ok"}))

    def test_saved_progress_can_be_loaded(self):
        path, token = "/api/profile", "1" * 32
        draft = json.dumps({"round": {"index": 1, "answers": [2, None, None, None, None]}})
        snapshot = {"profil": {"name": "Testprofil"}, "data": {"quiz": draft}}
        self.assertEqual(self.request(path, token=token), (404, {}))
        self.assertEqual(self.request(path, "PUT", token, {"revision": 0, "snapshot": snapshot}),
                         (200, {"revision": 1}))
        self.assertEqual(self.request(path, token=token),
                         (200, {"revision": 1, "snapshot": snapshot}))

    def test_stale_revision_does_not_overwrite_progress(self):
        path, token = "/api/profile", "2" * 32
        current = {"profil": {}, "data": {"quiz": "aktuell"}}
        stale = {"profil": {}, "data": {"quiz": "veraltet"}}
        self.assertEqual(self.request(path, "PUT", token, {"revision": 0, "snapshot": current})[0], 200)
        self.assertEqual(self.request(path, "PUT", token, {"revision": 0, "snapshot": stale}), (409, {}))
        self.assertEqual(self.request(path, token=token),
                         (200, {"revision": 1, "snapshot": current}))

    def test_malformed_snapshot_is_not_saved(self):
        path, token = "/api/profile", "3" * 32
        malformed = {"profil": {}, "data": {"quiz": {"index": 1}}}
        self.assertEqual(self.request(path, "PUT", token, {"revision": 0, "snapshot": malformed}), (400, {}))
        self.assertEqual(self.request(path, token=token), (404, {}))


if __name__ == "__main__":
    unittest.main()
