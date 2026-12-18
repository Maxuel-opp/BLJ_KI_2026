"""Start the production HTTP handler with disposable test data."""
from contextlib import contextmanager
import os
from pathlib import Path
import subprocess
import sys
import tempfile
import time
from urllib.error import URLError
from urllib.request import urlopen

APP = Path(__file__).resolve().parents[1] / "HTML"
BOOT = """
import runpy
from pathlib import Path
from http.server import ThreadingHTTPServer

app = runpy.run_path(str(Path.cwd().resolve().joinpath("server.py")))
with ThreadingHTTPServer(("127.0.0.1", 0), app["App"]) as server:
    print(server.server_port, flush=True)
    server.serve_forever()
"""


@contextmanager
def local_server():
    with tempfile.TemporaryDirectory() as folder:
        root = Path(folder)
        (root / "public").symlink_to(APP, target_is_directory=True)
        (root / "server.py").symlink_to(APP / "server.py")
        with subprocess.Popen(
            [sys.executable, "-c", BOOT],
            cwd=root,
            env={**os.environ, "RAILWAY_VOLUME_MOUNT_PATH": str(root / "db")},
            stdout=subprocess.PIPE,
            text=True,
        ) as process:
            try:
                port = process.stdout.readline().strip()
                if not port.isdecimal():
                    raise RuntimeError("Der lokale Testserver konnte nicht starten.")
                base = f"http://127.0.0.1:{port}"
                for _ in range(50):
                    try:
                        with urlopen(base + "/health", timeout=1) as response:
                            assert response.status == 200
                        break
                    except URLError:
                        time.sleep(.05)
                else:
                    raise RuntimeError("Der lokale Testserver ist nicht erreichbar.")
                yield base
            finally:
                process.terminate()
                try:
                    process.wait(timeout=5)
                except subprocess.TimeoutExpired:
                    process.kill()
                    process.wait()
