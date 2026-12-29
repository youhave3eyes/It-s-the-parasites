#!/usr/bin/env python3
"""Print-ready files for It's The Parasites: bottle labels (with bleed), 45-day fridge calendar, quick-start card."""
from reportlab.pdfgen import canvas
from reportlab.lib.units import inch
from reportlab.lib.colors import HexColor, white
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import Paragraph, Frame
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.pagesizes import letter
import os

G = '/usr/share/fonts/truetype/google-fonts/'
for n, f in [('Pop', 'Poppins-Regular.ttf'), ('PopM', 'Poppins-Medium.ttf'), ('PopB', 'Poppins-Bold.ttf'),
             ('PopL', 'Poppins-Light.ttf'), ('PopI', 'Poppins-Italic.ttf'), ('LoraI', 'Lora-Italic-Variable.ttf')]:
    pdfmetrics.registerFont(TTFont(n, G + f))
from reportlab.lib.fonts import addMapping
addMapping('Pop', 0, 0, 'Pop'); addMapping('Pop', 1, 0, 'PopB'); addMapping('Pop', 0, 1, 'PopI'); addMapping('Pop', 1, 1, 'PopB')

OUT = '/mnt/user-data/outputs/print'
os.makedirs(OUT, exist_ok=True)
INK = HexColor('#2F3A2C'); CREAM = HexColor('#FFFCF5'); MUTED = HexColor('#5F675B'); LINE = HexColor('#E4DCCB')
GREEN = HexColor('#1E9E4A'); TERRA = HexColor('#AC4E1D')
BLEED = 0.125 * inch

TINCT_WARN = ('Do not use if pregnant, nursing or trying to conceive. Not for children. Ask your doctor before use if you take '
              'medication or have a medical condition. Keep out of reach of children. Store in a cool, dark place.')
FDA = ('*These statements have not been evaluated by the Food and Drug Administration. This product is not intended to '
       'diagnose, treat, cure, or prevent any disease.')

BIND_WARN = ('Can block absorption of medicine and supplements: take 2 hours apart. Drink plenty of water. Stop if no bowel '
             'movement for 2 days. Not for pregnancy, nursing or children. Keep out of reach of children.')
STEPS = [
 dict(n=1, name='BIND', job='Keeps you safe', color='#1E9E4A', deep='#1E9E4A', numc=white, kind='c',
      subline='100% organic · no fillers',
      claim='Binds and carries out what gets released in the gut.*',
      dirs='Take 3 capsules at midday with a full glass of water, 2 hours apart from food, medicine and the other bottles. Days 1 to 30.',
      serv='Serving Size 3 capsules', per='Servings Per Container 30',
      facts=[('Organic chlorella (broken cell wall)', '1,050 mg'), ('Organic apple pectin', '300 mg')],
      other='Other ingredients: organic pullulan capsule.', warn=BIND_WARN),
 dict(n=2, name='DRAIN', job='Opens the exits', color='#FFF1A8', deep='#8a6d00', numc=INK, kind='t',
      claim='Supports healthy liver, lymph and bowel function.*',
      dirs='1 dropperful (1 mL) each morning, days 1 to 30. Shake well.',
      herbs=['Dandelion root', 'Burdock root', 'Milk thistle seed', 'Cleavers', 'Red root'], warn=TINCT_WARN),
 dict(n=3, name='BREAK', job='Breaks the shield', color='#F7B7C3', deep='#b0385a', numc=INK, kind='t',
      claim='Supports a healthy gut environment.*',
      dirs='1 dropperful (1 mL) each morning, days 6 to 30. Shake well.',
      herbs=['Oregon grape root', 'Oregano leaf', 'Garlic', 'Clove bud'], warn=TINCT_WARN),
 dict(n=4, name='EVICT', job='The main formula', color='#FFD1A8', deep='#b85a14', numc=INK, kind='t',
      claim='Supports a clean, healthy digestive tract.*',
      dirs='1 dropperful (1 mL) morning and night, days 11 to 30. Shake well. Not for long-term use.',
      herbs=['Green black walnut hull', 'Wormwood', 'Clove bud', 'Papaya seed', 'Neem leaf'],
      warn='CONTAINS TREE NUT (black walnut). ' + TINCT_WARN + ' Not for seizure disorders.'),
 dict(n=5, name='RESTORE', job='Rebuilds the gut', color='#B8D8F8', deep='#2f6fa8', numc=INK, kind='p',
      subline='100% organic · no fillers',
      claim='Supports a healthy gut lining.*',
      dirs='Mix 1 scoop in 8 oz of water. Take morning and midday, days 31 to 45.',
      serv='Serving Size 1 scoop (3 g)', per='Servings Per Container 30',
      facts=[('Calories', '10'), ('Total Carbohydrate', '3 g'), ('Organic slippery elm bark', '1,500 mg'), ('Organic marshmallow root', '1,000 mg'),
             ('Organic plantain leaf', '400 mg'), ('Organic aloe vera inner leaf', '100 mg')],
      other='Other ingredients: none.',
      warn='Take 2 hours apart from medicine. Not for pregnancy, nursing or children. Keep out of reach of children.'),
 dict(n=6, name='CLEAR MIND', job='Calms the nerves', color='#D7C4F2', deep='#6b4fb0', numc=INK, kind='t',
      claim='Supports a calm, relaxed nervous system.*',
      dirs='1 dropperful (1 mL) each night, days 1 to 45. Shake well.',
      herbs=['Lemon balm', 'Blue vervain', 'Gotu kola', 'Skullcap'],
      warn=TINCT_WARN + ' May cause drowsiness.'),
]
# label sizes: standard containers (W x H inches, net contents)
SIZES = {'t': (4.0, 2.0, '2 fl oz (60 mL)'), 'c': (5.75, 2.25, '90 capsules'), 'p': (7.75, 2.25, 'Net wt 3.2 oz (90 g)'),
         'l': (6.5, 3.0, '16 fl oz (473 mL)')}

import copy
TINCT_LINE = copy.deepcopy(STEPS)
TINCT_LINE[0] = dict(n=1, name='BIND', job='Keeps you safe', color='#1E9E4A', deep='#1E9E4A', numc=white, kind='l',
      subline='100% organic chlorella · no fillers', claim='Binds and carries out what gets released in the gut.*',
      dirs='Shake well. Take 1 tablespoon (15 mL) at midday in water, 2 hours apart from food, medicine and the other bottles. Days 1 to 30. Refrigerate after opening.',
      serv='Serving Size 1 tablespoon (15 mL)', per='Servings Per Container 31',
      facts=[('Organic chlorella (broken cell wall)', '1,500 mg')],
      other='Other ingredients: organic vegetable glycerin, purified water.', warn=BIND_WARN)
TINCT_LINE[4] = dict(n=5, name='RESTORE', job='Rebuilds the gut', color='#B8D8F8', deep='#2f6fa8', numc=INK, kind='t',
      claim='Supports a healthy gut lining.*', serv='Serving Size 2 mL (2 dropperfuls)', per='Servings Per Container 30', mg='400 mg',
      dirs='2 dropperfuls (2 mL) morning and midday, days 31 to 45. Shake well.',
      herbs=['Marshmallow root', 'Plantain leaf', 'Slippery elm bark', 'Calendula'], warn=TINCT_WARN)


def P(text, size=5.4, font='Pop', color=INK, lead=None, align=0):
    st = ParagraphStyle('x', fontName=font, fontSize=size, leading=lead or size * 1.22, textColor=color, alignment=align)
    return Paragraph(text, st)


OVER = []
def frame(c, x, y, w, h, flow, tag=''):
    f = Frame(x, y, w, h, leftPadding=0, rightPadding=0, topPadding=0, bottomPadding=0, showBoundary=0)
    lst = list(flow); f.addFromList(lst, c)
    if lst: OVER.append((tag, len(lst)))


def dots(c, x, y, n, r=2.6, gap=8.2):
    for k, s in enumerate(STEPS):
        c.setFillColor(HexColor(s['color']))
        c.setStrokeColor(INK if k + 1 == n else HexColor(s['color']))
        c.setLineWidth(0.8)
        c.circle(x + k * gap, y, r, stroke=1, fill=1)


# per-kind layout: color panel width, middle width (fractions), font scale
LAY = {'t': (0.21, 0.355, 0.86), 'c': (0.24, 0.33, 1.0), 'p': (0.19, 0.33, 1.0), 'l': (0.22, 0.34, 1.25)}


def facts_panel(c, x, y_top, w, s, k):
    """Supplement Facts box drawn from y_top down; returns (bottom, other-ingredients line)."""
    if s['kind'] == 't':
        serving = (s.get('serv', 'Serving Size 1 mL (1 dropperful)'), s.get('per', 'Servings Per Container 60'))
        items = [('Herbal blend', s.get('mg', '200 mg'), '†')]
        sub = '(herb equivalent) ' + ', '.join(s['herbs'])
        other = 'Other ingredients: organic vegetable glycerin, purified water.'
    else:
        serving = (s['serv'], s['per'])
        dvmap = {'Calories': '', 'Total Carbohydrate': '1%'}
        items = [(a, b, dvmap.get(a, '†')) for a, b in s['facts']]; sub = None
        other = s['other']
    fs = 5.2 * k
    pad = 2.6 * k
    yy = y_top - 8.6 * k
    c.setFillColor(INK); c.setStrokeColor(INK)
    c.setFont('PopB', 8.2 * k); c.drawString(x + pad, yy, 'Supplement Facts')
    yy -= fs * 1.3; c.setFont('Pop', fs); c.drawString(x + pad, yy, serving[0])
    yy -= fs * 1.2; c.drawString(x + pad, yy, serving[1])
    yy -= 3; c.setLineWidth(2.2 * k); c.line(x + 1.5, yy, x + w - 1.5, yy)
    yy -= fs * 1.15; c.setFont('PopB', fs * .9); c.drawRightString(x + w - pad, yy, '% DV')
    c.drawString(x + pad, yy, 'Amount Per Serving')
    c.setLineWidth(0.4); c.line(x + 1.5, yy - 1.6, x + w - 1.5, yy - 1.6)
    for a, b, dv in items:
        yy -= fs * 1.32
        c.setFont('Pop', fs); c.drawString(x + pad, yy, a)
        c.setFont('PopB', fs)
        c.drawRightString(x + w - pad - 9 * k, yy, b); c.drawRightString(x + w - pad, yy, dv)
        c.setLineWidth(0.3); c.line(x + 1.5, yy - 1.6, x + w - 1.5, yy - 1.6)
    if sub:
        p = P('<i>' + sub + '</i>', size=fs * .92, lead=fs * 1.1)
        pw, ph = p.wrap(w - 2 * pad, 60)
        p.drawOn(c, x + pad, yy - 2.5 - ph)
        yy -= ph + 2.5
    c.setLineWidth(1.6 * k); c.line(x + 1.5, yy - 2, x + w - 1.5, yy - 2)
    yy -= fs * 1.3 + 1
    c.setFont('Pop', fs * .9); c.drawString(x + pad, yy, '† Daily Value not established.')
    bottom = yy - 3
    c.setLineWidth(0.7); c.rect(x, bottom, w, y_top - bottom, stroke=1, fill=0)
    return bottom, other


LOGO = '../logo/logo-horizontal-light.png'


def label(c, s, logo=False):
    W, H, net = SIZES[s['kind']]
    TW, TH = W * inch, H * inch
    lwf, mwf, k = LAY[s['kind']]
    c.setPageSize((TW + 2 * BLEED, TH + 2 * BLEED))
    c.translate(BLEED, BLEED)
    col = HexColor(s['color']); deep = HexColor(s['deep'])
    bind = s['name'] == 'BIND'
    safe = 0.09 * inch
    c.setFillColor(CREAM); c.rect(-BLEED, -BLEED, TW + 2 * BLEED, TH + 2 * BLEED, stroke=0, fill=1)
    # color panel
    lw = TW * lwf
    c.setFillColor(col); c.rect(-BLEED, -BLEED, lw + BLEED, TH + 2 * BLEED, stroke=0, fill=1)
    c.setFillColor(s['numc'])
    if not logo:
        c.setFont('PopM', 4.8 * k); c.drawCentredString(lw / 2, TH - safe - 6 * k, "IT'S THE PARASITES")
    nsize = min(TH * 0.5, lw * 1.05)
    c.setFont('PopB', nsize); c.drawCentredString(lw / 2, TH * 0.40, str(s['n']))
    c.setFont('PopM', 4.8 * k); c.drawCentredString(lw / 2, safe + 3, 'STEP %d OF 6' % s['n'])
    if bind:
        bh = 12 * k
        c.setFillColor(INK); c.rect(-BLEED, safe + 11 * k, lw + BLEED, bh, stroke=0, fill=1)
        c.setFillColor(white); c.setFont('PopB', 6.4 * k * (0.92 if lw < 70 else 1))
        c.drawCentredString(lw / 2, safe + 11 * k + bh * 0.32, 'TAKE EVERY TIME')
    # middle
    mx = lw + 0.08 * inch
    mw = TW * mwf - 0.05 * inch
    ytop = TH - safe - 1
    if logo:
        lgw = min(mw, 1.5 * inch * k)
        lgh = lgw * 282 / 1924
        c.drawImage(LOGO, mx - 2, ytop - lgh + 1, width=lgw, height=lgh, mask='auto')
        ytop -= lgh + 3 * k
    nm = s['name']
    fsize = (15 if len(nm) <= 5 else 13 if len(nm) <= 7 else 11) * k
    c.setFillColor(INK); c.setFont('PopB', fsize); c.drawString(mx, ytop - fsize * 0.8, nm)
    c.setFillColor(deep); c.setFont('LoraI', 7.2 * k)
    c.drawString(mx, ytop - fsize * 0.8 - 9 * k, s['job'] + ('  ·  the healthy binder' if bind and s['kind'] != 't' else ''))
    kind_txt = {'t': 'Herbal supplement · Alcohol-free', 'c': 'Binder supplement', 'p': 'Gut supplement powder', 'l': 'Liquid binder · Shake well'}[s['kind']]
    sub_txt = s.get('subline', 'Made with organic herbs · no fillers')
    flow = [P(f"<b>{kind_txt}</b>", 5.2 * k, lead=6.2 * k), P(sub_txt, 5.0 * k, color=MUTED, lead=6 * k),
            P(s['claim'], 5.4 * k, lead=6.6 * k), P('&nbsp;', 2), P('<b>Directions:</b> ' + s['dirs'], 5.0 * k, lead=6.1 * k)]
    if bind:
        flow.insert(0, P('<b>Green = safe. Take green with every other color.</b>', 5.2 * k, color=GREEN, lead=6.3 * k))
    top_of_flow = ytop - fsize * 0.8 - 13 * k
    frame(c, mx, safe + 17 * k, mw, top_of_flow - safe - 17 * k, flow, s['name'] + ' mid')
    dots(c, mx + 3, safe + 11.5 * k, s['n'], r=2.3 * k, gap=7.2 * k)
    c.setFillColor(INK); c.setFont('PopB', 5.6 * k); c.drawString(mx, safe + 1, net)
    # right panel
    rx = mx + mw + 0.06 * inch
    rw = TW - rx - safe
    split = s['kind'] == 'p'
    fw = rw * 0.52 if split else rw
    bottom, other = facts_panel(c, rx, TH - safe, fw, s, k * (0.92 if s['kind'] == 't' else 1))
    kk = k * (0.92 if s['kind'] == 't' else 1)
    rest = [P(other, 4.7 * kk, lead=5.5 * kk), P('<b>Warning:</b> ' + s['warn'], 4.7 * kk, lead=5.5 * kk),
            P(FDA, 4.5 * kk, lead=5.2 * kk, color=MUTED), P("Distributed by It's The Parasites · itstheparasites.com", 4.7 * kk, lead=5.5 * kk)]
    if split:
        tx, tw_, ttop = rx + fw + 5, rw - fw - 5, TH - safe
    else:
        tx, tw_, ttop = rx, rw, bottom - 2.5
    lot_h = 7 * k
    frame(c, tx, safe + lot_h + 1, tw_, ttop - safe - lot_h - 1, rest, s['name'] + ' right')
    c.setFillColor(MUTED); c.setFont('Pop', 4.6 * kk)
    c.drawString(tx, safe + 1, 'LOT ________   EXP ________')
    c.showPage()


def labels():
    for fn, line, logo, title in [
        ('its-the-parasites-bottle-labels.pdf', STEPS, False, 'bottle labels'),
        ('its-the-parasites-bottle-labels-logo.pdf', STEPS, True, 'bottle labels with logo'),
        ('its-the-parasites-tincture-labels.pdf', TINCT_LINE, False, 'tincture line labels'),
        ('its-the-parasites-tincture-labels-logo.pdf', TINCT_LINE, True, 'tincture line labels with logo')]:
        c = canvas.Canvas(f'{OUT}/{fn}', initialFontName='Pop')
        c.setTitle("It's The Parasites - %s (print-ready, 0.125 in bleed)" % title)
        for st in line:
            label(c, st, logo)
        c.save()


# ---------------- 45-day fridge calendar (letter) ----------------
SCHED = []
for d in range(1, 46):
    if d <= 30:
        m = [2] + ([3] if d >= 6 else []) + ([4] if d >= 11 else [])
        mid = [1]
    else:
        m, mid = [5], [5]
    night = ([4] if 11 <= d <= 30 else []) + [6]
    SCHED.append((d, m, mid, night))


def num_dot(c, x, y, n, r=6.2):
    s = STEPS[n - 1]
    c.setFillColor(HexColor(s['color'])); c.setStrokeColor(HexColor('#b9b2a0') if n != 1 else GREEN); c.setLineWidth(0.5)
    c.circle(x, y, r, stroke=1, fill=1)
    c.setFillColor(s['numc']); c.setFont('PopB', r * 1.2); c.drawCentredString(x, y - r * 0.42, str(n))


def calendar():
    W, H = letter
    c = canvas.Canvas(f'{OUT}/its-the-parasites-45-day-calendar.pdf', pagesize=letter, initialFontName='Pop')
    c.setTitle("It's The Parasites - 45-day calendar")
    c.setFillColor(HexColor('#FBF4E2')); c.rect(0, 0, W, H, stroke=0, fill=1)
    m = 0.5 * inch
    c.setFillColor(INK); c.setFont('PopB', 26); c.drawString(m, H - m - 20, 'Your 45 days')
    c.setFont('LoraI', 15); c.setFillColor(TERRA); c.drawString(m + c.stringWidth('Your 45 days', 'PopB', 26) + 10, H - m - 20, 'just follow the dots.')
    c.setFillColor(MUTED); c.setFont('Pop', 9)
    c.drawString(m, H - m - 36, 'Check off each slot. Green BIND goes alone, 2 hours away from the other bottles.')
    c.drawRightString(W - m, H - m - 20, 'Name: ____________________')
    c.drawRightString(W - m, H - m - 36, 'Start date: ______________')
    # legend
    lx, ly = m, H - m - 58
    for s in STEPS:
        num_dot(c, lx + 7, ly + 3, s['n'], 7)
        c.setFillColor(INK); c.setFont('PopB', 8.5); c.drawString(lx + 18, ly, s['name'])
        lx += 18 + c.stringWidth(s['name'], 'PopB', 8.5) + 16
    # grid: 5 columns x 9 rows
    cols, rows = 5, 9
    gx, gy0 = m, m + 34
    gw = W - 2 * m; gh = ly - 14 - gy0
    cw, ch = gw / cols, gh / rows
    for i, (d, mo, mid, ni) in enumerate(SCHED):
        r, k = divmod(i, cols)
        x = gx + k * cw; y = gy0 + gh - (r + 1) * ch
        phase = HexColor('#FFFCF5')
        c.setFillColor(phase); c.setStrokeColor(LINE); c.setLineWidth(0.8)
        c.roundRect(x + 3, y + 3, cw - 6, ch - 6, 7, stroke=1, fill=1)
        c.setFillColor(INK); c.setFont('PopB', 11); c.drawString(x + 9, y + ch - 18, 'Day %d' % d)
        c.setFillColor(MUTED); c.setFont('Pop', 6.2)
        rowsy = [y + ch - 31, y + ch - 46, y + ch - 61]
        for lab, items, yy in zip(['AM', 'MID', 'PM'], [mo, mid, ni], rowsy):
            c.setFillColor(MUTED); c.setFont('PopM', 6.2); c.drawString(x + 9, yy - 2, lab)
            xx = x + 30
            for n in items:
                num_dot(c, xx, yy, n, 5.6); xx += 14
            c.setStrokeColor(HexColor('#b9b2a0')); c.setLineWidth(0.6)
            c.rect(x + cw - 19, yy - 4, 8, 8, stroke=1, fill=0)
    c.setFillColor(MUTED); c.setFont('Pop', 7.2)
    c.drawString(m, m + 16, 'Days 1-5: BIND + DRAIN.  Days 6-10: add BREAK.  Days 11-30: add EVICT (and ZAP if you have it).  Days 31-45: rebuild with RESTORE.')
    c.drawString(m, m + 5, 'Feel very sick, feverish, or no bowel movement for 2 days? Pause the herbs, keep water and BIND going, and call your doctor.  itstheparasites.com')
    c.showPage(); c.save()


# ---------------- quick-start card 5x7 with bleed (2 pages) ----------------
def card():
    W, H = 5 * inch, 7 * inch
    c = canvas.Canvas(f'{OUT}/its-the-parasites-quick-start-card-5x7.pdf', pagesize=(W + 2 * BLEED, H + 2 * BLEED), initialFontName='Pop')
    c.setTitle("It's The Parasites - quick-start card 5x7 (0.125 in bleed)")
    # front
    c.translate(BLEED, BLEED)
    c.setFillColor(HexColor('#2F3A2C')); c.rect(-BLEED, -BLEED, W + 2 * BLEED, H + 2 * BLEED, stroke=0, fill=1)
    m = 0.35 * inch
    c.setFillColor(HexColor('#FBF4E2')); c.setFont('PopM', 8); c.drawString(m, H - m - 6, "IT'S THE PARASITES")
    c.setFont('PopB', 30); c.drawString(m, H - m - 46, 'Just follow')
    c.setFont('LoraI', 30); c.setFillColor(HexColor('#C6D1A8')); c.drawString(m, H - m - 80, 'the numbers.')
    y = H - m - 112
    rows = [(1, 'BIND', 'Midday, on its own, days 1-30'), (2, 'DRAIN', 'Every morning, days 1-30'), (3, 'BREAK', 'Every morning, days 6-30'),
            (4, 'EVICT', 'Morning + night, days 11-30'), (5, 'RESTORE', 'Morning + midday, days 31-45'), (6, 'CLEAR MIND', 'Every night, days 1-45')]
    for n, nm, when in rows:
        s = STEPS[n - 1]
        c.setFillColor(HexColor(s['color'])); c.roundRect(m, y - 26, W - 2 * m, 30, 9, stroke=0, fill=1)
        c.setFillColor(s['numc']); c.setFont('PopB', 20); c.drawString(m + 10, y - 18, str(n))
        c.setFont('PopB', 11.5); c.drawString(m + 38, y - 10, nm)
        c.setFont('Pop', 8); c.drawString(m + 38, y - 21, when)
        if n == 1:
            c.setFillColor(INK); c.roundRect(W - m - 92, y - 18, 84, 14, 7, stroke=0, fill=1)
            c.setFillColor(white); c.setFont('PopB', 6.8); c.drawCentredString(W - m - 50, y - 13.5, 'TAKE EVERY TIME')
        y -= 36
    c.setFillColor(HexColor('#FBF4E2')); c.setFont('Pop', 8.6)
    p = P('<b>Green = safe.</b> Whatever color you take, take green too: BIND on its own, 2 hours away from the pastel bottles and any medicine.',
          9, color=HexColor('#FBF4E2'), lead=12)
    p.wrap(W - 2 * m, 60); p.drawOn(c, m, m + 18)
    c.setFont('Pop', 7); c.setFillColor(HexColor('#C6D1A8')); c.drawString(m, m + 2, 'Calendar, videos and the full guide: itstheparasites.com')
    c.showPage()
    # back
    c.translate(BLEED, BLEED)
    c.setFillColor(HexColor('#FBF4E2')); c.rect(-BLEED, -BLEED, W + 2 * BLEED, H + 2 * BLEED, stroke=0, fill=1)
    c.setFillColor(INK); c.setFont('PopB', 22); c.drawString(m, H - m - 20, 'Before you start')
    flow = [
        P('<b>Drink water.</b> At least 8 glasses a day. BIND needs water to work.', 10.6, lead=14.6), P('&nbsp;', 7),
        P('<b>Go to the bathroom every day.</b> Toxins leave when you do. No bowel movement in 2 days? Pause EVICT and BREAK and fix that first.', 10.6, lead=14.6), P('&nbsp;', 7),
        P('<b>Die-off can feel like a hangover:</b> headache, foggy, tired, achy. Slow down the herbs for a few days. Never drop BIND.', 10.6, lead=14.6), P('&nbsp;', 7),
        P('<b>ZAP (optional):</b> days 11-30. 7 minutes on, 20 off, three times.', 10.6, lead=14.6), P('&nbsp;', 10),
        P('<b>Do not use this kit if</b> you are pregnant, nursing or trying to conceive; it is for a child; you have a tree-nut allergy (black walnut); or you have a seizure disorder, kidney or liver disease.', 9.8, color=TERRA, lead=13.4), P('&nbsp;', 7),
        P('<b>Talk to your doctor first</b> if you take any medicine. If you think you have a parasite, ask for a stool test. Feel very sick, get a fever or see blood in your stool? Stop and call your doctor.', 9.8, lead=13.4), P('&nbsp;', 10),
        P(FDA, 7.6, color=MUTED, lead=10),
    ]
    frame(c, m, m + 10, W - 2 * m, H - 2 * m - 40, flow, 'card back')
    c.showPage(); c.save()


if __name__ == '__main__':
    labels(); calendar(); card()
    print(os.listdir(OUT)); print('OVERFLOW', OVER)
