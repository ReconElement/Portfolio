#!/usr/bin/env python3
"""Generate the project cover images in public/images/projects/.

Each cover is an original architecture sketch of the project, drawn in the
site's dark style. Re-run after editing: python3 scripts/project-covers.py
"""
from pathlib import Path
from html import escape

W, H = 1200, 632  # the card frame is ~1.9:1
OUT = Path(__file__).resolve().parent.parent / "public" / "images" / "projects"
FONT = "Inter, 'Segoe UI', Helvetica, Arial, sans-serif"
MONO = "'JetBrains Mono', 'SFMono-Regular', Menlo, Consolas, monospace"


def frame(accent, title, subtitle, body):
    return f"""<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}">
  <defs>
    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
      <path d="M40 0H0V40" fill="none" stroke="#ffffff" stroke-opacity="0.04"/>
    </pattern>
    <radialGradient id="glow" cx="78%" cy="18%" r="70%">
      <stop offset="0" stop-color="{accent}" stop-opacity="0.22"/>
      <stop offset="1" stop-color="{accent}" stop-opacity="0"/>
    </radialGradient>
    <marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M0 0L10 5L0 10z" fill="{accent}"/>
    </marker>
  </defs>
  <rect width="{W}" height="{H}" fill="#0b0b0d"/>
  <rect width="{W}" height="{H}" fill="url(#grid)"/>
  <rect width="{W}" height="{H}" fill="url(#glow)"/>
  <text x="64" y="92" font-family="{MONO}" font-size="20" fill="{accent}" letter-spacing="3">{escape(subtitle.upper())}</text>
  <text x="64" y="142" font-family="{FONT}" font-size="46" font-weight="600" fill="#f2f2f2">{escape(title)}</text>
{body}
</svg>
"""


def box(x, y, w, h, label, sub="", accent="#888", strong=False):
    fill = accent if strong else "#16161a"
    fo = "0.16" if strong else "1"
    out = [f'  <rect x="{x}" y="{y}" width="{w}" height="{h}" rx="14" fill="{fill}" fill-opacity="{fo}" stroke="{accent}" stroke-opacity="{0.9 if strong else 0.45}" stroke-width="2"/>']
    cy = y + h / 2 + (-8 if sub else 9)
    out.append(f'  <text x="{x + w/2}" y="{cy}" text-anchor="middle" font-family="{FONT}" font-size="26" font-weight="600" fill="#ececec">{escape(label)}</text>')
    if sub:
        out.append(f'  <text x="{x + w/2}" y="{cy + 32}" text-anchor="middle" font-family="{MONO}" font-size="17" fill="#9a9aa2">{escape(sub)}</text>')
    return "\n".join(out)


def arrow(x1, y1, x2, y2, accent, label="", both=False, dashed=False, lx=None, ly=None):
    dash = ' stroke-dasharray="8 8"' if dashed else ""
    start = ' marker-start="url(#arrow)"' if both else ""
    s = f'  <path d="M{x1} {y1}L{x2} {y2}" stroke="{accent}" stroke-width="2.5"{dash} fill="none" marker-end="url(#arrow)"{start}/>'
    if label:
        tx = lx if lx is not None else (x1 + x2) / 2
        ty = ly if ly is not None else (y1 + y2) / 2 - 12
        s += f'\n  <text x="{tx}" y="{ty}" text-anchor="middle" font-family="{MONO}" font-size="16" fill="#b9b9c0">{escape(label)}</text>'
    return s


def chips(x, y, items, accent):
    out, cx = [], x
    for it in items:
        w = 22 + len(it) * 11
        out.append(f'  <rect x="{cx}" y="{y}" width="{w}" height="36" rx="18" fill="{accent}" fill-opacity="0.10" stroke="{accent}" stroke-opacity="0.4"/>')
        out.append(f'  <text x="{cx + w/2}" y="{y + 24}" text-anchor="middle" font-family="{MONO}" font-size="16" fill="#d6d6dc">{escape(it)}</text>')
        cx += w + 12
    return "\n".join(out)


covers = {}

a = "#22c55e"
candles = []
for i, (o, c, hi, lo) in enumerate([(70, 40, 85, 30), (45, 62, 70, 38), (60, 50, 66, 42), (52, 78, 84, 48), (76, 66, 90, 60), (66, 92, 98, 62)]):
    x = 900 + i * 40
    top, bot = 160 - max(o, c), 160 - min(o, c)
    col = a if c > o else "#ef4444"
    candles.append(f'  <line x1="{x+9}" y1="{160-hi}" x2="{x+9}" y2="{160-lo}" stroke="{col}" stroke-width="2"/><rect x="{x}" y="{top}" width="18" height="{max(bot-top,3)}" fill="{col}" rx="2"/>')
covers["croctrade"] = frame(a, "CrocTrade", "multi-service trading platform", "\n".join([
    "\n".join(candles),
    box(64, 260, 220, 100, "React UI", "orders · balances", a),
    box(364, 260, 240, 100, "Backend API", "Express · REST", a),
    box(684, 230, 260, 160, "Redis Streams", "replayable log", a, strong=True),
    box(1004, 260, 150, 100, "Engine", "matching", a),
    box(684, 480, 260, 100, "Poller", "SOL · BTC · ETH", a),
    box(1004, 480, 150, 100, "Postgres", "truth", a),
    arrow(284, 310, 360, 310, a),
    arrow(604, 310, 680, 310, a, "orders"),
    arrow(944, 310, 1000, 310, a),
    arrow(814, 480, 814, 394, a, "prices", lx=868, ly=444),
    arrow(1079, 360, 1079, 476, a, "reconcile", both=True, lx=1079, ly=430),
]))

a = "#3b82f6"
covers["hire"] = frame(a, "Hire", "hiring platform · full stack", "\n".join([
    box(64, 250, 250, 110, "React", "Zustand state", a),
    box(394, 250, 280, 110, "Express API", "TypeScript · RBAC", a, strong=True),
    box(754, 250, 180, 110, "Prisma", "ORM", a),
    box(1000, 250, 150, 110, "Postgres", "", a),
    arrow(314, 305, 390, 305, a, "JWT cookie"),
    arrow(674, 305, 750, 305, a),
    arrow(934, 305, 996, 305, a),
    chips(64, 440, ["HR", "Engineer", "Admin"], a),
    chips(64, 500, ["GET /jobs?page=3&limit=20", "POST /applications"], a),
    '  <text x="64" y="600" font-family="' + MONO + '" font-size="18" fill="#7d7d86">roles · pagination · CRUD · hard deletes</text>',
]))

a = "#f97316"
covers["rust-auth"] = frame(a, "Auth service in Rust", "embeddable authentication", "\n".join([
    box(64, 260, 220, 110, "Client", "browser / app", a),
    box(400, 230, 330, 170, "auth-service", "issue · verify · refresh", a, strong=True),
    box(860, 200, 290, 90, "GET /admin", "role: admin", a),
    box(860, 320, 290, 90, "GET /me", "role: user", a),
    arrow(284, 315, 396, 315, a, "HttpOnly JWT", both=True),
    arrow(730, 290, 856, 245, a),
    arrow(730, 345, 856, 365, a),
    '  <text x="64" y="500" font-family="' + MONO + '" font-size="20" fill="#b9b9c0">#[require_role("admin")]</text>',
    '  <text x="64" y="540" font-family="' + MONO + '" font-size="20" fill="#7d7d86">async fn admin_panel(session: Session) -&gt; impl Responder</text>',
    '  <text x="64" y="600" font-family="' + MONO + '" font-size="18" fill="#7d7d86">sessions · RBAC per route · token rotation</text>',
]))

a = "#a855f7"
covers["video-conf"] = frame(a, "Video & Screen Conferencing", "peer-to-peer over WebRTC", "\n".join([
    box(64, 230, 300, 190, "Peer A", "video · audio · screen", a),
    box(836, 230, 300, 190, "Peer B", "video · audio · screen", a),
    box(450, 500, 300, 100, "Signaling", "Node · WebSocket", a, strong=True),
    arrow(364, 300, 832, 300, a, "media (WebRTC, direct)", both=True),
    arrow(220, 420, 446, 540, a, "offer", dashed=True),
    arrow(754, 540, 980, 420, a, "answer", dashed=True),
    '  <circle cx="214" cy="320" r="34" fill="none" stroke="' + a + '" stroke-opacity="0.6" stroke-width="2"/>',
    '  <path d="M160 400c10-36 98-36 108 0" fill="none" stroke="' + a + '" stroke-opacity="0.6" stroke-width="2"/>',
    '  <rect x="900" y="290" width="170" height="96" rx="8" fill="none" stroke="' + a + '" stroke-opacity="0.6" stroke-width="2"/>',
    '  <path d="M960 386v18M940 404h40" stroke="' + a + '" stroke-opacity="0.6" stroke-width="2"/>',
]))

a = "#14b8a6"
covers["crm"] = frame(a, "CRM Integrations", "OAuth 2.0 · FastAPI", "\n".join([
    box(64, 290, 240, 110, "Web app", "connect →", a),
    box(394, 260, 300, 170, "FastAPI", "auth code · state · refresh", a, strong=True),
    box(880, 190, 270, 80, "Airtable", "", a),
    box(880, 305, 270, 80, "HubSpot", "", a),
    box(880, 420, 270, 80, "Notion", "", a),
    box(394, 510, 300, 90, "Token store", "Redis", a),
    arrow(304, 345, 390, 345, a),
    arrow(694, 300, 876, 230, a),
    arrow(694, 345, 876, 345, a, "OAuth 2.0", ly=332, lx=790),
    arrow(694, 390, 876, 460, a),
    arrow(544, 430, 544, 506, a, both=True),
]))

a = "#eab308"
nodes = {"bread": (230, 300), "milk": (230, 470), "butter": (560, 385), "jam": (880, 260), "eggs": (880, 510)}
edges = [("bread", "butter", "conf 0.72"), ("milk", "butter", "conf 0.64"), ("butter", "jam", "lift 1.8"), ("butter", "eggs", "lift 1.4")]
body = []
for s, t, lab in edges:
    (x1, y1), (x2, y2) = nodes[s], nodes[t]
    body.append(arrow(x1 + 70, y1, x2 - 74, y2, a, lab))
for n, (x, y) in nodes.items():
    strong = n == "butter"
    body.append(f'  <circle cx="{x}" cy="{y}" r="68" fill="{a}" fill-opacity="{0.18 if strong else 0.06}" stroke="{a}" stroke-opacity="{0.9 if strong else 0.45}" stroke-width="2"/>')
    body.append(f'  <text x="{x}" y="{y + 9}" text-anchor="middle" font-family="{FONT}" font-size="26" font-weight="600" fill="#ececec">{n}</text>')
body.append(f'  <text x="64" y="620" font-family="{MONO}" font-size="18" fill="#7d7d86">Apriori · FP-growth · support · confidence · lift</text>')
covers["market-basket"] = frame(a, "Market Basket Analysis", "association rules", "\n".join(body))

a = "#ec4899"
covers["face-mask"] = frame(a, "Face Mask Detection", "MobileNetV2 · real time", "\n".join([
    f'  <ellipse cx="420" cy="400" rx="120" ry="150" fill="none" stroke="#9a9aa2" stroke-opacity="0.6" stroke-width="3"/>',
    f'  <circle cx="375" cy="360" r="10" fill="#9a9aa2" fill-opacity="0.7"/><circle cx="465" cy="360" r="10" fill="#9a9aa2" fill-opacity="0.7"/>',
    f'  <path d="M318 420q102 -30 204 0l-14 80q-88 40 -176 0z" fill="{a}" fill-opacity="0.25" stroke="{a}" stroke-width="3"/>',
    f'  <rect x="270" y="225" width="300" height="350" rx="6" fill="none" stroke="{a}" stroke-width="3" stroke-dasharray="14 8"/>',
    f'  <rect x="270" y="187" width="190" height="38" rx="6" fill="{a}"/>',
    f'  <text x="285" y="214" font-family="{MONO}" font-size="20" font-weight="700" fill="#0b0b0d">mask 0.97</text>',
    box(720, 230, 420, 90, "Video frame", "OpenCV capture", a),
    box(720, 360, 420, 90, "MobileNetV2", "CNN classifier", a, strong=True),
    box(720, 490, 420, 90, "mask / no mask", "per face, per frame", a),
    arrow(930, 320, 930, 356, a),
    arrow(930, 450, 930, 486, a),
]))

OUT.mkdir(parents=True, exist_ok=True)
for name, svg in covers.items():
    (OUT / f"{name}.svg").write_text(svg)
    print("wrote", OUT / f"{name}.svg")
