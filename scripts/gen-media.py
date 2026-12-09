"""Generate project mockup images + demo videos for the portfolio.

Run via `make media` (needs python3, rsvg-convert and ffmpeg).
Usage: gen-media.py <out: public/projects> <tmp dir> <fonts.conf> [preview]

Each project has a scene(t, view) that returns SVG markup for a 1600x1000 frame.
t in [0,1] drives the animation for the demo video; view picks a screen.
"""
import math, os, subprocess, sys, shutil

W, H = 1600, 1000
OUT = sys.argv[1]           # public/projects
TMP = sys.argv[2]           # scratch dir for frames
ENV = dict(os.environ, FONTCONFIG_FILE=sys.argv[3])

# palette
CREAM, CARD, INK, MUTED = "#fef3e2", "#fffdf8", "#2a1a0e", "#8a6a4e"
AMBER, ORANGE, RUST, CORAL, PEACH, LINE = "#f3ac53", "#d4621a", "#9a3412", "#f4776a", "#f7c6a3", "#efd2a8"
DARK, DARK2, DARK3 = "#140d09", "#1e140d", "#2a1d14"
SANS, SERIF = "Inter", "Fraunces"

def ease(x): x = max(0, min(1, x)); return x * x * (3 - 2 * x)
def seg(t, a, b): return ease((t - a) / (b - a))

def txt(x, y, s, size=16, fill=INK, weight=400, family=SANS, anchor="start", op=1):
    return f'<text x="{x}" y="{y}" font-family="{family}" font-size="{size}" font-weight="{weight}" fill="{fill}" text-anchor="{anchor}" opacity="{op}">{s}</text>'

def rect(x, y, w, h, fill, r=8, stroke=None, op=1):
    st = f' stroke="{stroke}" stroke-width="1.5"' if stroke else ""
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{fill}"{st} opacity="{op}"/>'

def bar(x, y, w, h=10, fill=LINE, op=1): return rect(x, y, w, h, fill, h / 2, op=op)

def backdrop(dark=False):
    if dark:
        return (f'<rect width="{W}" height="{H}" fill="{DARK}"/>'
                f'<circle cx="1350" cy="80" r="520" fill="{ORANGE}" opacity=".35" filter="url(#blur)"/>'
                f'<circle cx="200" cy="950" r="420" fill="{AMBER}" opacity=".22" filter="url(#blur)"/>')
    return (f'<rect width="{W}" height="{H}" fill="{CREAM}"/>'
            f'<circle cx="1400" cy="60" r="560" fill="{AMBER}" opacity=".55" filter="url(#blur)"/>'
            f'<circle cx="150" cy="980" r="460" fill="{CORAL}" opacity=".35" filter="url(#blur)"/>'
            f'<circle cx="800" cy="500" r="300" fill="{PEACH}" opacity=".35" filter="url(#blur)"/>')

def window(x, y, w, h, url, body, dark=False):
    bg, bar_bg, stroke = (DARK2, DARK3, "#ffffff18") if dark else (CARD, "#f6e6cf", LINE)
    dots = "".join(f'<circle cx="{x + 26 + i * 20}" cy="{y + 22}" r="6" fill="{c}"/>' for i, c in enumerate(["#f4776a", AMBER, "#9cc78a"]))
    return (f'<g filter="url(#shadow)">{rect(x, y, w, h, bg, 16, stroke)}</g>'
            f'<path d="M{x} {y + 16}a16 16 0 0 1 16-16h{w - 32}a16 16 0 0 1 16 16v28h-{w}z" fill="{bar_bg}"/>'
            f'{dots}{rect(x + w / 2 - 160, y + 10, 320, 24, "#00000010" if not dark else "#ffffff10", 12)}'
            f'{txt(x + w / 2, y + 27, url, 12, MUTED if not dark else "#bfa58a", anchor="middle")}'
            f'<g transform="translate({x},{y + 44})">{body}</g>')

def cursor(x, y, dark=False):
    f, s = ("#fff", "#000") if dark else ("#000", "#fff")
    return f'<path transform="translate({x - 5.66},{y - 4.11}) scale(1.6)" d="M8.82 20.36L5.66 4.11L20.14 12.14L13.01 14.23Z" fill="{f}" stroke="{s}" stroke-width="1" stroke-linejoin="round"/>'

def svg(body):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}">'
            '<defs><filter id="blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="90"/></filter>'
            '<filter id="shadow" x="-10%" y="-10%" width="120%" height="130%"><feDropShadow dx="0" dy="24" stdDeviation="28" flood-color="#5a2a0a" flood-opacity=".22"/></filter>'
            '<filter id="soft" x="-10%" y="-10%" width="120%" height="140%"><feDropShadow dx="0" dy="6" stdDeviation="8" flood-color="#5a2a0a" flood-opacity=".14"/></filter>'
            f'<linearGradient id="ember" x1="0" x2="1"><stop offset="0" stop-color="{ORANGE}"/><stop offset=".5" stop-color="{AMBER}"/><stop offset="1" stop-color="{RUST}"/></linearGradient>'
            f'<linearGradient id="vgrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{AMBER}"/><stop offset="1" stop-color="{ORANGE}"/></linearGradient>'
            '</defs>' + body + '</svg>')

# ---------------------------------------------------------------- Monokit
def monokit(t, view):
    dark = view == "dark"
    ink, muted, card, line = (("#f8ecdc", "#bfa58a", DARK3, "#ffffff14") if dark else (INK, MUTED, "#fff", LINE))
    w, h = 1280, 760
    side = rect(0, 0, 220, h - 44, "#00000008" if not dark else "#ffffff06", 0)
    side += txt(28, 44, "Monokit", 22, ink, 600, SERIF)
    for i, (label, on) in enumerate([("Pages", True), ("Posts", False), ("Products", False), ("Media", False), ("Settings", False)]):
        y = 90 + i * 44
        if on: side += rect(14, y - 24, 192, 36, AMBER if not dark else ORANGE, 8, op=.35)
        side += txt(32, y, label, 15, ink if on else muted, 500 if on else 400)
    canvas = txt(260, 52, "Home page", 28, ink, 500, SERIF) + txt(260, 80, "Drag blocks to build the page", 14, muted)
    canvas += rect(1100, 30, 140, 40, ORANGE, 8) + txt(1170, 56, "Publish", 15, "#fff", 600, anchor="middle")
    blocks = [("Hero", 150), ("Feature grid", 120), ("Testimonials", 100), ("Call to action", 90)]
    y = 110
    for i, (name, bh) in enumerate(blocks):
        appear = 1 if view != "video" else seg(t, 0.12 + i * 0.16, 0.26 + i * 0.16)
        if appear <= 0: break
        dy = (1 - appear) * -40
        g = f'<g transform="translate(0,{dy:.1f})" opacity="{appear:.2f}">'
        g += f'<g filter="url(#soft)">{rect(260, y, 680, bh, card, 12, line)}</g>'
        g += txt(284, y + 30, name, 13, muted, 600)
        if name == "Hero":
            g += f'<rect x="284" y="{y + 44}" width="360" height="22" rx="6" fill="url(#ember)"/>' + bar(284, y + 80, 520) + bar(284, y + 100, 420) + rect(284, y + 118, 110, 22, ORANGE, 6)
        elif name == "Feature grid":
            g += "".join(rect(284 + k * 218, y + 46, 200, 56, "#f9e2c2" if not dark else "#33241a", 8) for k in range(3))
        elif name == "Testimonials":
            g += f'<circle cx="304" cy="{y + 62}" r="16" fill="{PEACH}"/>' + bar(332, y + 52, 420) + bar(332, y + 70, 300)
        else:
            g += bar(284, y + 50, 300, 12, AMBER) + rect(800, y + 36, 110, 34, ORANGE, 8)
        g += "</g>"
        canvas += g
        y += bh + 20
    # inspector
    insp = rect(970, 100, 280, 580, card, 12, line) + txt(994, 132, "Block settings", 15, ink, 600)
    for i, lab in enumerate(["Layout", "Background", "Spacing", "Animation"]):
        yy = 170 + i * 110
        insp += txt(994, yy, lab, 12, muted, 500) + rect(994, yy + 12, 232, 40, "#00000006" if not dark else "#ffffff08", 8, line)
        if i != 1: insp += bar(1010, yy + 28, 120 + (i * 37) % 80, 8, LINE if not dark else "#ffffff20")
    insp += "".join(f'<circle cx="{1008 + k * 30}" cy="{312}" r="10" fill="{c}"/>' for k, c in enumerate([CREAM, AMBER, ORANGE, RUST, INK]))
    body = side + canvas + insp
    cur = ""
    if view == "video":
        k = seg(t, 0.75, 0.95)
        cx, cy = 700 + (1170 - 700) * k, 600 + (96 - 600) * k
        cur = cursor(160 + cx, 120 + cy)
        if t > 0.95:
            body += rect(1080, 640, 170, 44, INK, 10) + txt(1165, 668, "✓ Published", 14, "#fff", 500, anchor="middle")
    return svg(backdrop(dark) + window(160, 120, w, h, "monokit.app/admin/pages/home", body, dark) + cur)

# ---------------------------------------------------------------- Ledger
def ledger(t, view):
    dark = view == "dark"
    ink, muted, card, line = (("#f8ecdc", "#bfa58a", DARK3, "#ffffff14") if dark else (INK, MUTED, "#fff", LINE))
    grow = 1 if view != "video" else seg(t, 0.05, 0.55)
    body = txt(36, 52, "Spending", 30, ink, 500, SERIF) + txt(36, 80, "Design team · December", 14, muted)
    body += rect(1050, 30, 190, 40, "#00000008" if not dark else "#ffffff08", 20, line) + txt(1145, 56, "This month ▾", 14, ink, 500, anchor="middle")
    stats = [("Total spent", 48230), ("Budget left", 21770), ("Transactions", 312)]
    for i, (lab, val) in enumerate(stats):
        x = 36 + i * 300
        body += f'<g filter="url(#soft)">{rect(x, 104, 280, 110, card, 14, line)}</g>' + txt(x + 22, 136, lab, 13, muted, 500)
        v = int(val * grow)
        s = f"${v:,}" if i < 2 else f"{v}"
        body += txt(x + 22, 186, s, 34, ink, 600)
    body += f'<g filter="url(#soft)">{rect(36, 238, 880, 440, card, 14, line)}</g>' + txt(60, 274, "Weekly spend", 15, ink, 600)
    vals = [.45, .62, .38, .74, .58, .86, .66, .92, .7, .8, .55, .97]
    for i, v in enumerate(vals):
        g = 1 if view != "video" else seg(t, 0.05 + i * 0.035, 0.3 + i * 0.035)
        bh = 320 * v * g
        x = 70 + i * 70
        fill = "url(#vgrad)" if i == len(vals) - 1 else (AMBER if not dark else "#7a4a22")
        body += rect(x, 650 - bh, 44, bh, fill, 8, op=1 if i == len(vals) - 1 else .55)
    body += f'<line x1="60" y1="651" x2="900" y2="651" stroke="{line}" stroke-width="2"/>'
    # transactions
    body += f'<g filter="url(#soft)">{rect(940, 104, 300, 574, card, 14, line)}</g>' + txt(962, 140, "Live transactions", 15, ink, 600)
    tx = [("Figma", "−$45", CORAL), ("AWS", "−$1,204", ORANGE), ("Linear", "−$96", AMBER), ("Vercel", "−$240", RUST), ("Notion", "−$64", CORAL), ("Slack", "−$180", AMBER), ("GitHub", "−$420", ORANGE)]
    shown = len(tx) if view != "video" else int(2 + seg(t, 0.2, 0.9) * (len(tx) - 2) + .999)
    for i, (n, a, c) in enumerate(tx[:shown][::-1][:7]):
        y = 170 + i * 70
        fresh = view == "video" and i == 0 and t < 0.95
        if fresh: body += rect(952, y - 6, 276, 60, AMBER, 10, op=.18)
        body += f'<circle cx="980" cy="{y + 24}" r="18" fill="{c}" opacity=".85"/>' + txt(980, y + 29, n[0], 14, "#fff", 700, anchor="middle")
        body += txt(1010, y + 20, n, 15, ink, 500) + txt(1010, y + 40, "Card •• 4821", 12, muted)
        body += txt(1220, y + 28, a, 15, ink, 600, anchor="end")
    return svg(backdrop(dark) + window(160, 120, 1280, 760, "ledger.app/team/design", body, dark))

# ---------------------------------------------------------------- Atlas
def atlas(t, view):
    dark = view == "dark"
    ink, muted, card, line = (("#f8ecdc", "#bfa58a", DARK3, "#ffffff14") if dark else (INK, MUTED, "#fff", LINE))
    query = "deploy checklist"
    n = len(query) if view != "video" else int(seg(t, 0.08, 0.5) * len(query))
    q = query[:n]
    blink = view != "video" or int(t * 12) % 2 == 0
    # faint app behind
    body = "".join(bar(40, 40 + i * 34, 300 - (i * 53) % 140, 12, line, .7) for i in range(18))
    body += "".join(rect(380 + (k % 3) * 290, 40 + (k // 3) * 220, 270, 200, "#00000005" if not dark else "#ffffff05", 12, line) for k in range(9))
    body += rect(0, 0, 1280, 716, "#2a1a0e" if not dark else "#000", 0, op=.28)
    # palette
    px, py, pw = 290, 90, 700
    body += f'<g filter="url(#shadow)">{rect(px, py, pw, 520, card, 16, line)}</g>'
    body += txt(px + 28, py + 46, "⌕", 22, muted) + txt(px + 62, py + 46, q if q else "Search wikis, tickets, repos…", 20, ink if q else muted, 400)
    if blink and view == "video": body += rect(px + 64 + len(q) * 10.6, py + 26, 2, 26, ORANGE, 1)
    body += f'<line x1="{px}" y1="{py + 72}" x2="{px + pw}" y2="{py + 72}" stroke="{line}" stroke-width="1.5"/>'
    results = [("Wiki", "Deploy checklist — production", "Engineering / Runbooks"),
               ("Ticket", "OPS-482 Update deploy checklist for v3", "Linear · In progress"),
               ("Repo", "infra/docs/deploy.md", "GitHub · main"),
               ("Wiki", "Release process &amp; rollback", "Engineering / Runbooks"),
               ("Ticket", "OPS-377 Checklist: DB migrations", "Linear · Done")]
    show = 1 if view != "video" else seg(t, 0.45, 0.65)
    sel = 0 if view != "video" else min(2, int(seg(t, 0.7, 0.95) * 3))
    for i, (kind, title, sub) in enumerate(results):
        y = py + 96 + i * 76
        op = show if view != "video" else max(0, min(1, show * 5 - i))
        if op <= 0: continue
        if i == sel: body += rect(px + 12, y - 8, pw - 24, 66, AMBER if not dark else ORANGE, 10, op=.25 * op)
        col = {"Wiki": AMBER, "Ticket": CORAL, "Repo": ORANGE}[kind]
        body += rect(px + 28, y + 6, 40, 40, col, 10, op=.9 * op) + txt(px + 48, y + 32, kind[0], 15, "#fff", 700, anchor="middle", op=op)
        hl = title.replace("Deploy checklist", "<tspan font-weight='700'>Deploy checklist</tspan>").replace("deploy checklist", "<tspan font-weight='700'>deploy checklist</tspan>")
        body += txt(px + 84, y + 22, hl, 16, ink, 500, op=op) + txt(px + 84, y + 44, sub, 13, muted, op=op)
        if i == sel: body += txt(px + pw - 32, y + 32, "↵", 18, muted, anchor="end", op=op)
    body += txt(px + 28, py + 500, "↑↓ navigate   ↵ open   esc close", 12, muted) + txt(px + pw - 28, py + 500, "5 results · 38 ms", 12, muted, anchor="end")
    return svg(backdrop(dark) + window(160, 120, 1280, 760, "atlas.internal/search", body, dark))

# ---------------------------------------------------------------- Glass Color Picker
def _hex(c): return "#%02x%02x%02x" % tuple(max(0, min(255, round(v))) for v in c)
def _rgb(h): return tuple(int(h[i:i + 2], 16) for i in (1, 3, 5))
def _mix(a, b, k): return tuple(x + (y - x) * k for x, y in zip(a, b))

ART = (300, 190, 1000, 600)   # x, y, w, h of the picture being sampled
SKY_T, SKY_B, SUN, HILL1, HILL2, SEA = "#3b2a5c", "#f4776a", "#ffd27a", "#9a3412", "#5a1f12", "#2a1a3a"
def _sun(): return ART[0] + 640, ART[1] + 300, 110
def _hill(x, k): return ART[1] + (380 if k == 1 else 450) + (40 if k == 1 else 28) * math.sin((x - ART[0]) / (170 if k == 1 else 120) + k)

def art_color(x, y):
    ax, ay, aw, ah = ART
    if not (ax <= x < ax + aw and ay <= y < ay + ah): return _rgb(DARK2)
    if y >= _hill(x, 2): return _mix(_rgb(HILL2), _rgb(SEA), (y - _hill(x, 2)) / 200)
    if y >= _hill(x, 1): return _rgb(HILL1)
    sx, sy, sr = _sun(); d = math.hypot(x - sx, y - sy)
    if d <= sr: return _mix(_rgb(SUN), _rgb("#ffb35c"), (y - sy + sr) / (2 * sr))
    sky = _mix(_rgb(SKY_T), _rgb(SKY_B), (y - ay) / 400)
    return _mix(_rgb("#ffb35c"), sky, min(1, (d - sr) / 60)) if d < sr + 60 else sky

def art_svg():
    ax, ay, aw, ah = ART; sx, sy, sr = _sun()
    def hill(k, fill):
        pts = " ".join(f"{x},{_hill(x, k):.1f}" for x in range(ax, ax + aw + 1, 8))
        return f'<polygon points="{ax},{ay + ah} {pts} {ax + aw},{ay + ah}" fill="{fill}"/>'
    return (f'<clipPath id="artclip"><rect x="{ax}" y="{ay}" width="{aw}" height="{ah}" rx="6"/></clipPath>'
            f'<linearGradient id="sky" x1="0" y1="{ay}" x2="0" y2="{ay + 400}" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="{SKY_T}"/><stop offset="1" stop-color="{SKY_B}"/></linearGradient>'
            f'<radialGradient id="glow" cx="{sx}" cy="{sy}" r="{sr + 60}" gradientUnits="userSpaceOnUse"><stop offset="{sr / (sr + 60):.3f}" stop-color="#ffb35c"/><stop offset="1" stop-color="#ffb35c" stop-opacity="0"/></radialGradient>'
            f'<linearGradient id="sun" x1="0" y1="{sy - sr}" x2="0" y2="{sy + sr}" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="{SUN}"/><stop offset="1" stop-color="#ffb35c"/></linearGradient>'
            f'<g clip-path="url(#artclip)"><rect x="{ax}" y="{ay}" width="{aw}" height="{ah}" fill="url(#sky)"/>'
            f'<circle cx="{sx}" cy="{sy}" r="{sr + 60}" fill="url(#glow)"/><circle cx="{sx}" cy="{sy}" r="{sr}" fill="url(#sun)"/>'
            f'<linearGradient id="sea" x1="0" y1="{ay + 420}" x2="0" y2="{ay + 620}" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="{HILL2}"/><stop offset="1" stop-color="{SEA}"/></linearGradient>'
            f'{hill(1, HILL1)}{hill(2, "url(#sea)")}</g>')

def lens(cx, cy, dark, fmt="hex"):
    N, C = 15, 13                       # cells across, px per cell
    R = N * C / 2; lx, ly = cx + 40 + R, cy - R * 0.2   # right of cursor
    cells = "".join(f'<rect x="{lx - R + i * C:.1f}" y="{ly - R + j * C:.1f}" width="{C + .6}" height="{C + .6}" fill="{_hex(art_color(cx + (i - N // 2) * 3, cy + (j - N // 2) * 3))}"/>'
                    for i in range(N) for j in range(N))
    col = art_color(cx, cy); hx = _hex(col).upper()
    label = hx if fmt == "hex" else "rgb(%d, %d, %d)" % tuple(round(v) for v in col)
    c0 = lx - C / 2
    g = (f'<clipPath id="lens"><circle cx="{lx}" cy="{ly}" r="{R}"/></clipPath>'
         f'<g filter="url(#shadow)"><circle cx="{lx}" cy="{ly}" r="{R + 6}" fill="#ffffff30"/></g>'
         f'<g clip-path="url(#lens)">{cells}'
         + "".join(f'<line x1="{lx - R}" y1="{ly - R + k * C:.1f}" x2="{lx + R}" y2="{ly - R + k * C:.1f}" stroke="#00000018"/>'
                   f'<line x1="{lx - R + k * C:.1f}" y1="{ly - R}" x2="{lx - R + k * C:.1f}" y2="{ly + R}" stroke="#00000018"/>' for k in range(N + 1))
         + f'<rect x="{c0}" y="{ly - C / 2}" width="{C}" height="{C}" fill="none" stroke="#fff" stroke-width="2.5"/>'
         f'<rect x="{c0 - 1.5}" y="{ly - C / 2 - 1.5}" width="{C + 3}" height="{C + 3}" fill="none" stroke="#000" stroke-width="1" opacity=".6"/>'
         f'<ellipse cx="{lx - R * .25}" cy="{ly - R * .55}" rx="{R * .75}" ry="{R * .38}" fill="#fff" opacity=".16"/></g>'
         f'<circle cx="{lx}" cy="{ly}" r="{R}" fill="none" stroke="#ffffffcc" stroke-width="5"/>'
         f'<circle cx="{lx}" cy="{ly}" r="{R + 3}" fill="none" stroke="#00000030" stroke-width="1.5"/>')
    bw = 132 if fmt == "hex" else 196; by = ly + R + 18
    g += (f'<g filter="url(#soft)">{rect(lx - bw / 2, by, bw, 38, "#1e140dE6" if dark else "#fffdf8F0", 19, "#ffffff22" if dark else LINE)}</g>'
          f'<circle cx="{lx - bw / 2 + 20}" cy="{by + 19}" r="10" fill="{hx}" stroke="#ffffff88" stroke-width="1.5"/>'
          + txt(lx - bw / 2 + 38, by + 25, label, 15, "#f8ecdc" if dark else INK, 600, "monospace"))
    return g, hx

def panel(dark, last, history, popup):
    bg, ink, muted = ("#1e140dEE", "#f8ecdc", "#bfa58a") if dark else ("#fffdf8EE", INK, MUTED)
    g = rect(0, H - 52, W, 52, bg, 0) + f'<line x1="0" y1="{H - 52}" x2="{W}" y2="{H - 52}" stroke="{"#ffffff14" if dark else LINE}"/>'
    g += "".join(rect(24 + i * 48, H - 42, 32, 32, c, 8, op=.85) for i, c in enumerate([ORANGE, "#5b8def", "#9cc78a", AMBER]))
    g += txt(W - 28, H - 20, "14:32", 15, ink, 500, anchor="end")
    # widget: pipette + last colour dot
    wx = W - 150
    g += rect(wx - 8, H - 44, 64, 36, "#ffffff10" if dark else "#00000008", 8)
    g += f'<path transform="translate({wx},{H - 37}) scale(1.05)" d="M17 3l4 4-2 2-1-1-8 8H7v-3l8-8-1-1z" fill="none" stroke="{ink}" stroke-width="1.8" stroke-linejoin="round"/>'
    g += f'<circle cx="{wx + 40}" cy="{H - 26}" r="8" fill="{last}" stroke="{"#ffffff66" if dark else "#00000022"}" stroke-width="1.5"/>'
    if popup > 0:
        pw, ph = 300, 64 + 44 * len(history); px, py = W - 330, H - 66 - ph + (1 - popup) * 20
        g += f'<g opacity="{popup:.2f}"><g filter="url(#shadow)">{rect(px, py, pw, ph, "#1e140d" if dark else CARD, 14, "#ffffff18" if dark else LINE)}</g>'
        g += txt(px + 20, py + 36, "Colour history", 17, ink, 600, SERIF)
        for i, (hx, fmt) in enumerate(history):
            y = py + 58 + i * 44
            if i == 0: g += rect(px + 10, y, pw - 20, 38, AMBER if not dark else ORANGE, 8, op=.22)
            g += rect(px + 20, y + 7, 24, 24, hx, 6, "#00000022") + txt(px + 56, y + 25, hx, 15, ink, 500, "monospace")
            g += txt(px + pw - 22, y + 25, fmt, 12, muted, anchor="end")
        g += "</g>"
    return g

def glass_color_picker(t, view):
    dark = view == "dark"
    if view == "video":
        path = [(420, 300), (640, 250), (800, 380), (852, 431)]
        k = seg(t, 0.05, 0.7) * (len(path) - 1); i = min(int(k), len(path) - 2); f = ease(k - i)
        cx, cy = _mix(path[i], path[i + 1], f)
    else:
        cx, cy = 852, 431
    cx, cy = round(cx), round(cy)
    picked = view != "video" or t > 0.8
    fmt = "rgb" if view == "video" and 0.42 < t < 0.6 else "hex"
    win_bg, chrome, ink = (DARK2, DARK3, "#f8ecdc") if dark else (CARD, "#f6e6cf", INK)
    body = backdrop(dark)
    body += f'<g filter="url(#shadow)">{rect(ART[0] - 20, ART[1] - 64, ART[2] + 40, ART[3] + 84, win_bg, 14, "#ffffff14" if dark else LINE)}</g>'
    body += f'<path d="M{ART[0] - 20} {ART[1] - 50}a14 14 0 0 1 14-14h{ART[2] + 12}a14 14 0 0 1 14 14v30h-{ART[2] + 40}z" fill="{chrome}"/>'
    body += txt(W / 2, ART[1] - 38, "sunset.png — Gwenview", 14, ink, 500, anchor="middle")
    body += art_svg()
    lens_g, hx = lens(cx, cy, dark, fmt)
    history = [(hx, "HEX"), ("#F3AC53", "HEX"), ("#5B8DEF", "RGB"), ("#9A3412", "HSL")]
    show_lens = view == "video" and t <= 0.8 or view == "light"
    if show_lens: body += lens_g
    body += cursor(cx, cy, True)
    hint = "Scroll zoom · F format · Tab lens · ←→ 1 px · Enter pick · Esc cancel"
    if show_lens: body += f'<g filter="url(#soft)">{rect(W / 2 - 300, 40, 600, 40, "#1e140dD9", 20)}</g>' + txt(W / 2, 66, hint, 14, "#f8ecdc", 500, anchor="middle")
    if view == "video" and 0.8 < t:
        op = seg(t, 0.8, 0.86) * (1 - seg(t, 0.97, 1.0) * 0)
        body += f'<g opacity="{op:.2f}"><g filter="url(#soft)">{rect(W / 2 - 150, 40, 300, 44, "#1e140dE6", 22)}</g>'
        body += f'<circle cx="{W / 2 - 118}" cy="62" r="10" fill="{hx}" stroke="#ffffff88" stroke-width="1.5"/>' + txt(W / 2 - 98, 68, f"Copied {hx}", 16, "#f8ecdc", 600) + "</g>"
    popup = 1 if view == "dark" else seg(t, 0.86, 0.95) if view == "video" else 0
    body += panel(dark, hx if picked else "#F3AC53", history if picked else history[1:], popup)
    return svg(body)

# ---------------------------------------------------------------- Unikey Direct
UK_STATES = ["T", "Ti", "Tie", "Tiê", "Tiên", "Tiêng", "Tiếng", "Tiếng ", "Tiếng V", "Tiếng Vi", "Tiếng Vie",
             "Tiếng Viê", "Tiếng Viêt", "Tiếng Việt", "Tiếng Việt ", "Tiếng Việt g", "Tiếng Việt gõ",
             "Tiếng Việt gõ ", "Tiếng Việt gõ t", "Tiếng Việt gõ th", "Tiếng Việt gõ tha", "Tiếng Việt gõ thăn",
             "Tiếng Việt gõ thăng", "Tiếng Việt gõ thẳng"]
UK_MODES = ["Preedit", "Surrounding text", "Forward key · BackSpace", "Forward key · Shift+Left",
            "Forward as commit", "XTest", "Off (English)"]

def _uk_editor(x, y, w, h, title, text, preedit, dark, caret_on):
    bg, chrome, ink, muted, line = (DARK2, DARK3, "#f8ecdc", "#bfa58a", "#ffffff14") if dark else (CARD, "#f6e6cf", INK, MUTED, LINE)
    g = f'<g filter="url(#shadow)">{rect(x, y, w, h, bg, 14, line)}</g>'
    g += f'<path d="M{x} {y + 14}a14 14 0 0 1 14-14h{w - 28}a14 14 0 0 1 14 14v30h-{w}z" fill="{chrome}"/>'
    g += txt(x + 22, y + 29, title, 15, ink, 600)
    tag, tc = ("preedit underline", CORAL) if preedit else ("typed straight in", "#5f9b4a")
    g += rect(x + w - 190, y + 12, 170, 24, tc, 12, op=.18) + txt(x + w - 105, y + 29, tag, 12, tc, 600, anchor="middle")
    size, tx, ty = 40, x + 36, y + 120
    car = f'<tspan fill="{ORANGE}" font-weight="300" dx="1">|</tspan>' if caret_on else ""
    if preedit and not text.endswith(" ") and text:
        head, word = text.rsplit(" ", 1) if " " in text else ("", text)
        head = head + " " if head else ""
        body = f'{head}<tspan text-decoration="underline" style="text-decoration-color:{CORAL}">{word}</tspan>{car}'
    else:
        body = text.replace(" ", " ") + car
    g += f'<text x="{tx}" y="{ty}" font-family="{SERIF}" font-size="{size}" fill="{ink}" xml:space="preserve">{body}</text>'
    g += txt(tx, y + h - 26, "Kate · fcitx5", 13, muted)
    return g

def unikey_direct(t, view):
    dark = view == "dark"
    n = len(UK_STATES)
    k = n if view != "video" else int(seg(t, 0.04, 0.66) * n)
    text = UK_STATES[max(0, k - 1)] if k else ""
    caret = view != "video" or int(t * 10) % 2 == 0
    body = backdrop(dark)
    body += _uk_editor(150, 150, 620, 300, "Unikey", text, True, dark, caret)
    body += _uk_editor(830, 150, 620, 300, "Unikey Direct", text, False, dark, caret)
    ink, muted = ("#f8ecdc", "#bfa58a") if dark else (INK, MUTED)
    keys = "Tieengs Vieetj gox thawngr"
    shown = keys if view != "video" else keys[:int(seg(t, 0.04, 0.66) * len(keys))]
    body += txt(W / 2, 520, "keys", 13, muted, 600, anchor="middle")
    body += txt(W / 2, 556, shown.replace(" ", "  ·  "), 24, ink, 500, "monospace", anchor="middle")
    pop = 1 if view in ("light", "dark") else seg(t, 0.72, 0.8)
    if pop > 0:
        px, py, pw = W / 2 - 220, 600, 440
        sel = 1 if view != "video" else (1 if t < 0.86 else 2)
        card, line = (DARK3, "#ffffff18") if dark else ("#fff", LINE)
        body += f'<g opacity="{pop:.2f}"><g filter="url(#shadow)">{rect(px, py, pw, 44 + 36 * len(UK_MODES), card, 14, line)}</g>'
        body += txt(px + 22, py + 30, "Input mode for Kate", 16, ink, 600) + txt(px + pw - 22, py + 30, "Ctrl+~", 13, muted, 500, "monospace", anchor="end")
        for i, m in enumerate(UK_MODES):
            yy = py + 44 + i * 36
            if i == sel: body += rect(px + 10, yy, pw - 20, 32, AMBER if not dark else ORANGE, 8, op=.28)
            body += txt(px + 26, yy + 22, f"{i + 1}", 13, muted, 600, "monospace") + txt(px + 52, yy + 22, m, 15, ink, 500 if i == sel else 400)
        body += "</g>"
    return svg(body)

# Unikey Direct: going back into a word with the arrow keys or a click and fixing its tone
UK_RESTORE = [  # (text, caret, key shown): same letters, two meanings — bàn học (desk), bạn học (classmate)
    ("", 0, ""), ("ban hoc ban hoc", 15, "ban hoc ban hoc"),
    ("ban hoc ban hoc", 3, "click"), ("bàn hoc ban hoc", 3, "f"),
    ("bàn hoc ban hoc", 7, "→ → → →"), ("bàn học ban hoc", 7, "j"),
    ("bàn học ban hoc", 11, "click"), ("bàn học bạn hoc", 11, "j"),
    ("bàn học bạn hoc", 15, "End"), ("bàn học bạn học", 15, "j"), ("bàn học bạn học", 15, ""),
]

def unikey_restore(t, view):
    dark = view == "dark"
    n = len(UK_RESTORE)
    i = n - 1 if view != "video" else min(n - 1, int(seg(t, 0.03, 0.85) * n))
    text, caret, key = UK_RESTORE[i]
    bg, chrome, ink, muted, line = (DARK2, DARK3, "#f8ecdc", "#bfa58a", "#ffffff14") if dark else (CARD, "#f6e6cf", INK, MUTED, LINE)
    body = backdrop(dark)
    x, y, w, h = 300, 170, 1000, 400
    body += f'<g filter="url(#shadow)">{rect(x, y, w, h, bg, 14, line)}</g>'
    body += f'<path d="M{x} {y + 14}a14 14 0 0 1 14-14h{w - 28}a14 14 0 0 1 14 14v30h-{w}z" fill="{chrome}"/>'
    body += txt(x + 22, y + 29, "Untitled — KWrite", 15, ink, 600)
    blink = view != "video" or int(t * 10) % 2 == 0
    before, full = text[:caret].replace(" ", "\u00a0"), text.replace(" ", "\u00a0")
    tx, ty = x + 50, y + 190
    body += f'<text x="{tx}" y="{ty}" font-family="{SERIF}" font-size="64" fill="{ink}" xml:space="preserve">{full}</text>'
    # The caret sits after an invisible copy of the text before it, so it takes no room in the line.
    if blink:
        body += (f'<text x="{tx}" y="{ty}" font-family="{SERIF}" font-size="64" xml:space="preserve">'
                 f'<tspan fill-opacity="0">{before}</tspan><tspan fill="{ORANGE}" font-weight="300" dx="-6">|</tspan></text>')
    if key:
        kw = 40 + 22 * len(key)
        body += f'<g filter="url(#soft)">{rect(W / 2 - kw / 2, 640, kw, 64, "#1e140dE6" if not dark else DARK3, 14)}</g>'
        body += txt(W / 2, 683, key, 28, "#f8ecdc", 600, "monospace" if key.isascii() else SANS, anchor="middle")
    note = "bàn học = desk · bạn học = classmate. Go back into any word and fix its tone."
    body += txt(W / 2, 780, note, 20, muted, 500, anchor="middle")
    return svg(body)

PROJECTS = {"monokit": monokit, "ledger": ledger, "atlas": atlas, "glass-color-picker": glass_color_picker, "fcitx5-unikey-direct": unikey_direct, "fcitx5-unikey-direct/restore": unikey_restore}
ONLY = os.environ.get("ONLY")
if ONLY: PROJECTS = {k: v for k, v in PROJECTS.items() if k in ONLY.split(",")}

def render(svg_text, png, w=None):
    args = ["rsvg-convert", "-o", png] + (["-w", str(w)] if w else [])
    subprocess.run(args, input=svg_text.encode(), check=True, env=ENV)

def to_webp(png, webp, q=82):
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", png, "-c:v", "libwebp", "-quality", str(q), webp], check=True)

if len(sys.argv) > 4 and sys.argv[4] == "preview":
    import time
    for slug, scene in PROJECTS.items():
        t0 = time.time(); render(scene(0.62, "video"), os.path.join(TMP, f"p-{slug.replace('/', '-')}.png"), 800); print(slug, round(time.time() - t0, 2))
    sys.exit()

for slug, scene in PROJECTS.items():
    d = os.path.join(OUT, slug); os.makedirs(d, exist_ok=True)
    # stills: cover (finished state), light screen at a mid moment, dark screen
    stills = {"cover": scene(1, "light"), "screen-1": scene(1, "light"), "screen-2": scene(0.62, "video"), "screen-3": scene(1, "dark")}
    for name, s in stills.items():
        png = os.path.join(TMP, f"{slug.replace('/', '-')}-{name}.png")
        render(s, png, 1600)
        to_webp(png, os.path.join(d, f"{name}.webp"))
    # video: 6s @ 24fps, 1280x800, ends on a held final frame
    fdir = os.path.join(TMP, f"{slug.replace('/', '-')}-frames"); shutil.rmtree(fdir, ignore_errors=True); os.makedirs(fdir)
    N = 144
    for i in range(N):
        t = min(1, i / (N * 0.85))
        render(scene(t, "video"), os.path.join(fdir, f"{i:04d}.png"), 1280)
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-framerate", "24", "-i", os.path.join(fdir, "%04d.png"),
                    "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "26", "-preset", "slow", "-movflags", "+faststart",
                    os.path.join(d, "demo.mp4")], check=True)
    to_webp(os.path.join(fdir, f"{N - 1:04d}.png"), os.path.join(d, "poster.webp"), 70)
    print(slug, "done")
