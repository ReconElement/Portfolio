#!/usr/bin/env python3
"""Generate the project cover sketches in public/images/projects/.

Hand-drawn, Excalidraw-style diagrams in its dark theme: wobbly double strokes, hachure fills,
hand-drawn arrows and the Virgil handwriting font (scripts/fonts, SIL OFL 1.1,
embedded in each SVG so it renders inside an <img>). Drawing is seeded per
image, so re-running gives the same pictures.

Run: python3 scripts/project-covers.py
"""
import base64
import math
import random
from html import escape
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "images" / "projects"
FONT_B64 = base64.b64encode((ROOT / "scripts" / "fonts" / "Virgil.woff2").read_bytes()).decode()
W, H = 1200, 632

# Excalidraw dark theme
BG = "#121212"
INK = "#dee2e6"
SUB = "#adb5bd"     # secondary labels
MUTED = "#868e96"   # notes
ACCENT = "#ff8787"  # the face-mask score
FILL = {  # Excalidraw's palette, darkened for a dark canvas
    "blue": "#2f5d80", "green": "#2f6b45", "yellow": "#7a6520", "red": "#7a3a40",
    "violet": "#574590", "orange": "#7a5028", "teal": "#23695c", "gray": "#495057",
}


class Sketch:
    def __init__(self, seed):
        self.r = random.Random(seed)
        self.parts = []
        self.clips = 0

    # -- primitives -------------------------------------------------------
    def _j(self, s):
        return self.r.uniform(-s, s)

    def _stroke(self, x1, y1, x2, y2, rough=1.0):
        """One wobbly pass of a line as a cubic Bézier."""
        length = math.hypot(x2 - x1, y2 - y1) or 1
        off = min(2.2, 0.6 + length * 0.006) * rough
        nx, ny = -(y2 - y1) / length, (x2 - x1) / length
        a = (x1 + self._j(off), y1 + self._j(off))
        b = (x2 + self._j(off), y2 + self._j(off))
        k1, k2 = self._j(off * 1.6), self._j(off * 1.6)
        c1 = (x1 + (x2 - x1) * 0.33 + nx * k1, y1 + (y2 - y1) * 0.33 + ny * k1)
        c2 = (x1 + (x2 - x1) * 0.66 + nx * k2, y1 + (y2 - y1) * 0.66 + ny * k2)
        return f"M{a[0]:.1f} {a[1]:.1f} C{c1[0]:.1f} {c1[1]:.1f} {c2[0]:.1f} {c2[1]:.1f} {b[0]:.1f} {b[1]:.1f}"

    def line(self, x1, y1, x2, y2, color=INK, width=2.2, dashed=False, passes=2):
        d = " ".join(self._stroke(x1, y1, x2, y2) for _ in range(passes))
        dash = ' stroke-dasharray="10 9"' if dashed else ""
        self.parts.append(f'<path d="{d}" fill="none" stroke="{color}" stroke-width="{width}" stroke-linecap="round"{dash}/>')

    def _hachure(self, x, y, w, h, color, gap=10, angle=-41, clip=None):
        """Diagonal hatch lines clipped to a rectangle."""
        t = math.tan(math.radians(angle))
        segs = []
        span = w + h
        c = -span
        while c < span * 2:
            pts = []
            for xx in (x, x + w):  # intersections with the vertical edges
                yy = y + (xx - x) * t + c
                if y <= yy <= y + h:
                    pts.append((xx, yy))
            for yy in (y, y + h):  # and with the horizontal edges
                xx = x + (yy - y - c) / t
                if x <= xx <= x + w:
                    pts.append((xx, yy))
            if len(pts) >= 2:
                pts.sort()
                (ax, ay), (bx, by) = pts[0], pts[-1]
                if math.hypot(bx - ax, by - ay) > 4:
                    segs.append(self._stroke(ax + 2, ay, bx - 2, by, rough=0.5))
            c += gap
        path = f'<path d="{" ".join(segs)}" fill="none" stroke="{color}" stroke-width="2.6" stroke-linecap="round"/>'
        if clip:  # keep the hatching inside a non-rectangular shape
            self.clips += 1
            cid = f"c{self.clips}"
            path = f'<clipPath id="{cid}">{clip}</clipPath><g clip-path="url(#{cid})">{path}</g>'
        self.parts.append(path)

    def box(self, x, y, w, h, label="", sub="", fill=None, dashed=False, size=30):
        if fill:
            self._hachure(x + 3, y + 3, w - 6, h - 6, FILL[fill])
        o = 4  # corners overshoot a little, like a quick pen stroke
        self.line(x - o * 0.5, y, x + w + o, y, dashed=dashed)
        self.line(x + w, y - o * 0.5, x + w, y + h + o, dashed=dashed)
        self.line(x + w + o * 0.5, y + h, x - o, y + h, dashed=dashed)
        self.line(x, y + h + o * 0.5, x, y - o, dashed=dashed)
        if label:
            cy = y + h / 2 + (size * 0.35 if not sub else -2)
            self.text(x + w / 2, cy, label, size)
            if sub:
                self.text(x + w / 2, cy + size * 0.95, sub, size * 0.7, color=SUB)

    def ellipse(self, cx, cy, rx, ry, label="", fill=None, size=30):
        if fill:
            self._hachure(cx - rx, cy - ry, rx * 2, ry * 2, FILL[fill],
                          clip=f'<ellipse cx="{cx}" cy="{cy}" rx="{rx - 3}" ry="{ry - 3}"/>')
        for _ in range(2):
            pts = []
            start = self.r.uniform(0, math.tau)
            for i in range(0, 27):
                a = start + i * math.tau / 24
                k = 1 + self._j(0.03)
                pts.append((cx + rx * k * math.cos(a), cy + ry * k * math.sin(a)))
            d = "M" + " L".join(f"{px:.1f} {py:.1f}" for px, py in pts)
            self.parts.append(f'<path d="{d}" fill="none" stroke="{INK}" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>')
        if label:
            self.text(cx, cy + size * 0.35, label, size)

    def arrow(self, x1, y1, x2, y2, label="", dashed=False, both=False, label_dy=-14):
        self.line(x1, y1, x2, y2, dashed=dashed)
        self._head(x1, y1, x2, y2)
        if both:
            self._head(x2, y2, x1, y1)
        if label:
            self.text((x1 + x2) / 2, (y1 + y2) / 2 + label_dy, label, 22, color=SUB)

    def _head(self, x1, y1, x2, y2, size=16):
        a = math.atan2(y2 - y1, x2 - x1)
        for s in (-1, 1):
            ang = a + math.pi + s * math.radians(28)
            self.line(x2, y2, x2 + size * math.cos(ang), y2 + size * math.sin(ang))

    def elbow(self, pts, label="", dashed=False, label_at=0):
        for (ax, ay), (bx, by) in zip(pts, pts[1:]):
            self.line(ax, ay, bx, by, dashed=dashed)
        (ax, ay), (bx, by) = pts[-2], pts[-1]
        self._head(ax, ay, bx, by)
        if label:
            (lx1, ly1), (lx2, ly2) = pts[label_at], pts[label_at + 1]
            self.text((lx1 + lx2) / 2 + 26, (ly1 + ly2) / 2, label, 22, color=SUB, anchor="start")

    def text(self, x, y, s, size, color=INK, anchor="middle"):
        self.parts.append(f'<text x="{x:.1f}" y="{y:.1f}" text-anchor="{anchor}" font-family="Virgil, \'Comic Sans MS\', cursive" font-size="{size:.1f}" fill="{color}">{escape(s)}</text>')

    def title(self, s, note=""):
        self.text(56, 76, s, 46, anchor="start")
        if note:
            self.text(58, 116, note, 24, color=MUTED, anchor="start")

    def svg(self):
        return (f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}">'
                f'<defs><style>@font-face{{font-family:"Virgil";src:url(data:font/woff2;base64,{FONT_B64}) format("woff2");}}</style></defs>'
                f'<rect width="{W}" height="{H}" fill="{BG}"/>' + "".join(self.parts) + "</svg>")


covers = {}

# ---------------------------------------------------------------- CrocTrade
s = Sketch(11)
s.title("CrocTrade", "SOL · BTC · ETH trading, split into services")
s.box(56, 250, 180, 96, "React UI", fill="violet")
s.box(290, 250, 236, 96, "Backend API", "express", fill="orange")
s.box(586, 226, 220, 144, "Redis", "streams", fill="red")
s.box(886, 250, 170, 96, "Engine", "matching", fill="blue")
s.box(586, 470, 220, 96, "Poller", "market prices", fill="yellow")
s.box(886, 470, 170, 96, "Postgres", fill="green")
s.arrow(240, 298, 284, 298)
s.arrow(530, 298, 580, 298)
s.arrow(810, 298, 880, 298)
s.arrow(696, 464, 696, 376)
s.text(708, 428, "prices", 22, color=SUB, anchor="start")
s.arrow(971, 352, 971, 464, both=True)
s.text(984, 414, "source of truth", 19, color=MUTED, anchor="start")
covers["croctrade"] = s

# ---------------------------------------------------------------- Hire
s = Sketch(23)
s.title("Hire", "connecting HR folks with engineers")
s.box(56, 250, 210, 110, "React", "zustand", fill="violet")
s.box(346, 250, 250, 110, "Express API", "typescript", fill="orange")
s.box(676, 250, 170, 110, "Prisma", fill="teal")
s.box(926, 250, 200, 110, "Postgres", fill="green")
s.arrow(270, 305, 340, 305)
s.text(305, 240, "jwt", 22, color=SUB)
s.arrow(600, 305, 670, 305)
s.arrow(850, 305, 920, 305)
s.text(346, 450, "roles: HR · engineer · admin", 24, anchor="start")
s.text(346, 494, "GET /jobs?page=3&limit=20", 24, anchor="start", color=SUB)
covers["hire"] = s

# ---------------------------------------------------------------- Rust auth
s = Sketch(37)
s.title("Auth service in Rust", "drop-in login, sessions and roles")
s.box(56, 270, 190, 100, "Client", fill="violet")
s.box(386, 236, 300, 168, "auth service", "issue · verify · refresh", fill="orange")
s.box(846, 196, 270, 90, "GET /admin", "role: admin", fill="red")
s.box(846, 356, 270, 90, "GET /me", "role: user", fill="green")
s.arrow(250, 320, 380, 320, both=True)
s.text(315, 290, "jwt", 22, color=SUB)
s.text(315, 360, "httponly", 22, color=SUB)
s.arrow(690, 290, 840, 245)
s.arrow(690, 350, 840, 400)
s.text(386, 500, "#[require_role(\"admin\")]", 24, anchor="start", color=SUB)
covers["rust-auth"] = s

# ---------------------------------------------------------------- Video conferencing
s = Sketch(41)
s.title("Video & screen conferencing", "peer to peer over WebRTC")
s.box(56, 196, 270, 190, "Peer A", "video · audio · screen", fill="blue")
s.box(874, 196, 270, 190, "Peer B", "video · audio · screen", fill="blue")
s.box(465, 452, 270, 110, "Signaling", "node · websocket", fill="yellow")
s.arrow(330, 260, 868, 260, "media goes direct", both=True)
s.elbow([(191, 392), (191, 507), (459, 507)], "offer", dashed=True)
s.elbow([(741, 507), (1009, 507), (1009, 392)], "answer", dashed=True, label_at=1)
covers["video-conf"] = s

# ---------------------------------------------------------------- CRM integrations
s = Sketch(53)
s.title("CRM integrations", "one OAuth flow, many providers")
s.box(56, 262, 190, 100, "Web app", fill="violet")
s.box(336, 236, 260, 152, "FastAPI", "oauth 2.0", fill="orange")
s.box(716, 156, 220, 80, "Airtable", fill="yellow")
s.box(716, 272, 220, 80, "HubSpot", fill="red")
s.box(716, 388, 220, 80, "Notion", fill="gray")
s.box(336, 470, 260, 96, "token store", "redis", fill="green")
s.arrow(250, 312, 330, 312)
s.arrow(600, 270, 710, 196)
s.arrow(600, 312, 710, 312)
s.arrow(600, 354, 710, 428)
s.arrow(466, 394, 466, 464, both=True)
s.text(962, 320, "+ more by config", 21, color=MUTED, anchor="start")
covers["crm"] = s

# ---------------------------------------------------------------- Market basket
s = Sketch(67)
s.title("Market basket analysis", "apriori · fp-growth")
s.ellipse(230, 270, 100, 56, "bread", fill="yellow")
s.ellipse(230, 470, 100, 56, "milk", fill="blue")
s.ellipse(590, 370, 116, 64, "butter", fill="orange")
s.ellipse(960, 250, 100, 56, "jam", fill="red")
s.ellipse(960, 490, 100, 56, "eggs", fill="green")
s.arrow(330, 286, 478, 346, "conf 0.72", label_dy=-24)
s.arrow(330, 454, 478, 394, "conf 0.64", label_dy=40)
s.arrow(704, 346, 862, 274, "lift 1.8", label_dy=-24)
s.arrow(704, 394, 862, 470, "lift 1.4", label_dy=40)
covers["market-basket"] = s

# ---------------------------------------------------------------- Face mask
s = Sketch(79)
s.title("Face mask detection", "mobilenetv2, frame by frame")
s.ellipse(300, 380, 120, 150)
s.ellipse(258, 336, 10, 10)
s.ellipse(342, 336, 10, 10)
s.box(218, 392, 164, 86, fill="blue")
s.box(150, 196, 300, 360, dashed=True)
s.text(152, 184, "mask 0.97", 26, anchor="start", color=ACCENT)
s.box(640, 186, 420, 92, "video frame", fill="gray")
s.box(640, 338, 420, 92, "MobileNetV2", "cnn", fill="orange")
s.box(640, 490, 420, 92, "mask / no mask", fill="green")
s.arrow(850, 282, 850, 332)
s.arrow(850, 434, 850, 484)
covers["face-mask"] = s

OUT.mkdir(parents=True, exist_ok=True)
for name, sk in covers.items():
    (OUT / f"{name}.svg").write_text(sk.svg())
    print("wrote", f"{name}.svg")
