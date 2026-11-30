#!/usr/bin/env python3
"""Uso: python tools/set-endpoint.py https://invitacion-rsvp.usuario.workers.dev
Escribe rsvpEndpoint en assets/js/config.js y deja SOLO ese origen extra en connect-src de la CSP."""
import re, sys, pathlib
from urllib.parse import urlparse
root = pathlib.Path(__file__).resolve().parent.parent
if len(sys.argv) != 2: sys.exit(__doc__)
url = sys.argv[1].strip()
u = urlparse(url)
local = u.scheme == "http" and u.hostname in ("localhost", "127.0.0.1")
if not ((u.scheme == "https" or local) and u.netloc and not u.username):
    sys.exit("La URL debe ser https:// (o http://localhost para pruebas).")
origin = f"{u.scheme}://{u.netloc}"
cfg = root / "assets/js/config.js"; t = cfg.read_text(encoding="utf-8")
old = re.search(r'rsvpEndpoint:\s*"([^"]*)"', t)
old_origin = (lambda p: f"{p.scheme}://{p.netloc}")(urlparse(old.group(1))) if old and old.group(1) else ""
t2, n = re.subn(r'rsvpEndpoint:\s*"[^"]*"', f'rsvpEndpoint: "{url}"', t)
if n != 1: sys.exit("No encontré rsvpEndpoint en config.js")
cfg.write_text(t2, encoding="utf-8", newline="")
idx = root / "index.html"; h = idx.read_text(encoding="utf-8")
m = re.search(r"connect-src ([^;\"]*)", h)
if not m: sys.exit("No encontré connect-src en la CSP")
keep = [x for x in m.group(1).split() if not (x.startswith("http") and ".workers.dev" in x) and x != origin and x != old_origin]
h2 = h.replace(m.group(0), "connect-src " + " ".join(keep + [origin]))
idx.write_text(h2, encoding="utf-8", newline="")
print("Listo. rsvpEndpoint =", url, "| connect-src +", origin)
