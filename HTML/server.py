"""Serve Lernwelt and revision-checked profile backups on the Railway volume."""
import hashlib
import json
import os
import re
import sqlite3
import time
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit

DATA = Path(os.environ.get("RAILWAY_VOLUME_MOUNT_PATH", "/data"))
DATA.mkdir(parents=True, exist_ok=True)
DB = DATA / "lernwelt.sqlite"
with sqlite3.connect(DB) as db:
    db.execute("CREATE TABLE IF NOT EXISTS profiles (id TEXT PRIMARY KEY, rev INTEGER, data TEXT, created INTEGER)")
    db.execute("CREATE INDEX IF NOT EXISTS created_idx ON profiles(created)")


class App(SimpleHTTPRequestHandler):
    timeout = 15

    def end_headers(self):
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("Referrer-Policy", "no-referrer")
        self.send_header("Content-Security-Policy",
                         "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; "
                         "object-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'")
        super().end_headers()

    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory="public", **kwargs)

    def list_directory(self, path):
        self.send_error(404)

    def translate_path(self, path):
        if urlsplit(path).path == "/":
            path = "/landing.html"
        return super().translate_path(path)

    def reply(self, status, payload):
        data = json.dumps(payload).encode()
        self.send_response(status)
        self.send_header("Content-Type", "application/json")
        self.send_header("Cache-Control", "no-store")
        self.send_header("Content-Length", str(len(data)))
        self.end_headers()
        self.wfile.write(data)

    def do_GET(self):
        path = urlsplit(self.path).path
        if path == "/health":
            try:
                with sqlite3.connect(DB, timeout=2) as db:
                    db.execute("SELECT rev FROM profiles LIMIT 1").fetchone()
                self.reply(200, {"status": "ok"})
            except sqlite3.Error:
                self.reply(503, {"status": "unavailable"})
        elif path == "/api/profile":
            self.profile(False)
        else:
            super().do_GET()

    def do_PUT(self):
        if self.path != "/api/profile":
            return self.send_error(404)
        self.profile(True)

    def do_DELETE(self):
        if self.path != "/api/profile":
            return self.send_error(404)
        key = self.profile_key()
        if key is None:
            return self.reply(401, {})
        with sqlite3.connect(DB, timeout=8) as db:
            db.execute("DELETE FROM profiles WHERE id=?", (key,))
        self.reply(200, {"deleted": True})

    def profile_key(self):
        auth = self.headers.get("Authorization", "")
        if not re.fullmatch(r"Bearer [a-f0-9]{32}", auth):
            return None
        return hashlib.sha256(auth.encode()).hexdigest()

    def profile(self, write):
        key = self.profile_key()
        if key is None:
            return self.reply(401, {})
        if write:
            try:
                size = int(self.headers.get("Content-Length", "0"))
                if not 0 < size <= 65536:
                    return self.reply(413, {})
                request = json.loads(self.rfile.read(size))
                rev, snapshot = request["revision"], request["snapshot"]
                if type(rev) is not int or not isinstance(snapshot, dict) or not isinstance(snapshot.get("profil"), dict):
                    raise ValueError()
                entries = snapshot.get("data")
                if not isinstance(entries, dict) or not all(isinstance(v, str) for v in entries.values()):
                    raise ValueError()
                data = json.dumps(snapshot, ensure_ascii=False)
                data.encode("utf-8")
            except (ValueError, KeyError, TypeError, RecursionError):
                return self.reply(400, {})
        with sqlite3.connect(DB, timeout=8) as db:
            if write:
                db.execute("BEGIN IMMEDIATE")
            row = db.execute("SELECT rev,data FROM profiles WHERE id=?", (key,)).fetchone()
            if not write:
                if row is None:
                    return self.reply(404, {})
                return self.reply(200, {"revision": row[0], "snapshot": json.loads(row[1])})
            if rev != (row[0] if row else 0):
                if row and rev + 1 == row[0] and data == row[1]:
                    return self.reply(200, {"revision": row[0]})
                return self.reply(409, {})
            if row is None:
                recent = db.execute("SELECT count(*) FROM profiles WHERE created>?", (time.time()-3600,)).fetchone()[0]
                if recent >= 100:
                    return self.reply(429, {})
                db.execute("INSERT INTO profiles VALUES (?,1,?,?)", (key,data,int(time.time())))
            else:
                db.execute("UPDATE profiles SET rev=?,data=? WHERE id=?", (rev+1,data,key))
        self.reply(200, {"revision": rev+1})


if __name__ == "__main__":
    ThreadingHTTPServer(("0.0.0.0", int(os.environ.get("PORT", "8080"))), App).serve_forever()
