#!/usr/bin/env python3
"""shop.html: The It's The Parasites line. 6 numbered bottles, pastels + bold green BIND (TAKE EVERY TIME), ZAP/Manual/PULSE add-ons."""
import re, html, pathlib
R = pathlib.Path('/home/claude/it-s-the-parasites')

# color = cap/band, deep = readable text accent, ink = number color on band
STEPS = [
 dict(n=1, name='BIND', job='Keeps you safe', color='#1E9E4A', deep='#1e9e4a', ink='#ffffff', fmt='Capsules · 90 count · 100% organic', starts='Day 1, every day', when='3 capsules at midday, on its own, 2 hours from the others',
      what='The healthy binder that keeps you safe. It catches the toxins the other bottles release, in your gut, so they leave instead of going back into your blood.', herbs=['Organic chlorella (broken cell wall)','Organic apple pectin','Organic pullulan capsule · no fillers'], ev=('Binding is proven','#17a35f')),
 dict(n=2, name='DRAIN', job='Opens the exits', color='#FFF1A8', deep='#8a6d00', ink='#12171f', fmt='Tincture · 2 fl oz', starts='Day 1', when='Morning, days 1 to 30',
      what='Opens your liver, lymph and bowels first, so whatever gets released has a way out.', herbs=['Dandelion root','Burdock root','Milk thistle','Cleavers','Red root'], ev=('Traditional use','#a87d00')),
 dict(n=3, name='BREAK', job='Breaks the shield', color='#F7B7C3', deep='#b0385a', ink='#12171f', fmt='Tincture · 2 fl oz', starts='Day 6', when='Morning, days 6 to 30',
      what='Breaks down biofilm, the slimy shield microbes hide under, so the next bottle can reach them.', herbs=['Oregon grape root','Oregano leaf','Garlic','Clove bud'], ev=('Lab studies','#0a9cc4')),
 dict(n=4, name='EVICT', job='The main formula', color='#FFD1A8', deep='#b85a14', ink='#12171f', fmt='Tincture · 2 fl oz', starts='Day 11', when='Morning and night, days 11 to 30',
      what='The classic herbal trio plus seeds used against worms across many cultures.', herbs=['Green black walnut hull','Wormwood','Clove','Papaya seed','Neem leaf'], ev=('Traditional use','#a87d00')),
 dict(n=5, name='RESTORE', job='Rebuilds the gut', color='#B8D8F8', deep='#2f6fa8', ink='#12171f', fmt='Powder · 30 scoops · 100% organic', starts='Day 31', when='Morning and midday, days 31 to 45',
      what='Soothes and rebuilds your gut lining after the clear-out.', herbs=['Organic slippery elm','Organic marshmallow root','Organic plantain leaf','Organic aloe vera'], ev=('Some human studies','#0a9cc4')),
 dict(n=6, name='CLEAR MIND', job='Calms the nerves', color='#D7C4F2', deep='#6b4fb0', ink='#12171f', fmt='Tincture · 2 fl oz', starts='Day 1, nightly', when='Every night, days 1 to 45',
      what='Calming herbs for your nervous system while your body works through the cleanse.', herbs=['Lemon balm','Blue vervain','Gotu kola','Skullcap'], ev=('Traditional use','#a87d00')),
]
S = {s['n']: s for s in STEPS}


def bottle(s, uid=''):
    c, n, i = s['color'], s['n'], f"{s['n']}{uid}"
    bind = n == 1
    nm = s['name']; fs = 24 if len(nm) <= 5 else (19 if len(nm) <= 7 else 15.5)
    band = (f'<rect x="36" y="186" width="128" height="20" fill="#12171f"/><text x="100" y="200" text-anchor="middle" font-family="Geist Mono,ui-monospace,monospace" font-weight="600" font-size="8.6" letter-spacing="1.4" fill="#fff">TAKE EVERY TIME</text>' if bind else '')
    y_name, y_job = (226, 240) if bind else (212, 228)
    return f'''<svg class="btl{' bind' if bind else ''}" viewBox="0 0 200 300" role="img" aria-label="Bottle {n}, {nm.title()}{', take every time' if bind else ''}">
  <defs><linearGradient id="bg{i}" x1="0" x2="1"><stop offset="0" stop-color="#e9edf1"/><stop offset=".18" stop-color="#fff"/><stop offset=".55" stop-color="#f6f8fa"/><stop offset="1" stop-color="#d9dfe6"/></linearGradient>
  <clipPath id="lc{i}"><rect x="36" y="98" width="128" height="168" rx="6"/></clipPath></defs>
  <ellipse cx="100" cy="292" rx="70" ry="6" fill="#12171f" opacity=".10"/>
  <rect x="48" y="10" width="104" height="48" rx="9" fill="{c}"/>
  <g stroke="#000" stroke-opacity=".10" stroke-width="2">{''.join(f'<path d="M{x} 15v38"/>' for x in range(58, 146, 8))}</g>
  <rect x="48" y="10" width="104" height="9" rx="4.5" fill="#fff" opacity=".25"/>
  <rect x="58" y="56" width="84" height="10" fill="#d3d9e0"/>
  <rect x="28" y="64" width="144" height="226" rx="28" fill="url(#bg{i})" stroke="#cfd6de"/>
  <g clip-path="url(#lc{i})">
    <rect x="36" y="98" width="128" height="168" fill="#fff"/>
    <rect x="36" y="98" width="128" height="88" fill="{c}"/>
    <text x="100" y="114" text-anchor="middle" font-family="Geist Mono,ui-monospace,monospace" font-size="7.2" letter-spacing="1.6" fill="{s['ink']}" opacity=".75">IT'S THE PARASITES</text>
    <text x="100" y="176" text-anchor="middle" font-family="Bricolage Grotesque,Helvetica Neue,Arial,sans-serif" font-weight="800" font-size="70" fill="{s['ink']}">{n}</text>
    {band}
    <text x="100" y="{y_name}" text-anchor="middle" font-family="Bricolage Grotesque,Helvetica Neue,Arial,sans-serif" font-weight="800" font-size="{fs}" letter-spacing="-.4" fill="#12171f">{nm}</text>
    <text x="100" y="{y_job}" text-anchor="middle" font-family="Geist Mono,ui-monospace,monospace" font-size="7.4" letter-spacing="1.2" fill="{s['deep']}">{s['job'].upper()}</text>
    <g>{''.join(f'<circle cx="{62+k*15.2:.1f}" cy="252" r="3.4" fill="{STEPS[k]["color"]}" stroke="{"#12171f" if k+1==n else "none"}" stroke-width="1.2"/>' for k in range(6))}</g>
  </g>
  <rect x="31" y="80" width="5" height="196" rx="2.5" fill="#fff" opacity=".8"/>
</svg>'''


ZAP = '''<svg viewBox="0 0 260 170" class="dev" role="img" aria-label="ZAP frequency device with two copper hand grips">
  <ellipse cx="130" cy="160" rx="110" ry="6" fill="#12171f" opacity=".08"/>
  <path d="M96 84 C70 96,54 110,40 124" stroke="#d83b3b" stroke-width="3" fill="none"/><path d="M164 84 C190 96,206 110,220 124" stroke="#12171f" stroke-width="3" fill="none"/>
  <rect x="14" y="120" width="52" height="20" rx="10" fill="#c7793c"/><rect x="194" y="120" width="52" height="20" rx="10" fill="#c7793c"/>
  <rect x="80" y="22" width="100" height="72" rx="14" fill="#D9D9DE" stroke="#b9bcc4"/>
  <rect x="88" y="30" width="84" height="30" rx="6" fill="#12171f"/><text x="130" y="50" text-anchor="middle" font-family="Geist Mono,monospace" font-size="12" fill="#3fe0ff">30 kHz</text>
  <circle cx="104" cy="76" r="6" fill="#1e9e4a"/><circle cx="130" cy="76" r="6" fill="#9aa0aa"/><circle cx="156" cy="76" r="6" fill="#9aa0aa"/>
</svg>'''
MANUAL = '''<svg viewBox="0 0 260 170" class="dev" role="img" aria-label="Frequency manual booklet">
  <ellipse cx="130" cy="160" rx="90" ry="6" fill="#12171f" opacity=".08"/>
  <rect x="70" y="18" width="120" height="136" rx="6" fill="#FAF6EE" stroke="#e2dccd"/>
  <rect x="70" y="18" width="12" height="136" fill="#efe8d6"/>
  <text x="136" y="52" text-anchor="middle" font-family="Bricolage Grotesque,Arial,sans-serif" font-weight="800" font-size="15" fill="#12171f">FREQUENCY</text>
  <text x="136" y="69" text-anchor="middle" font-family="Bricolage Grotesque,Arial,sans-serif" font-weight="800" font-size="15" fill="#12171f">MANUAL</text>
  <path d="M96 104 q8 -20 16 0 t16 0 t16 0 t16 0" fill="none" stroke="#9aa0aa" stroke-width="2"/>
  <g>''' + ''.join(f'<circle cx="{100+k*12}" cy="132" r="4" fill="{s["color"]}"/>' for k, s in enumerate(STEPS)) + '''</g>
</svg>'''
PULSE = '''<svg viewBox="0 0 260 170" class="dev" role="img" aria-label="PULSE PEMF mat with coils">
  <ellipse cx="130" cy="158" rx="118" ry="6" fill="#12171f" opacity=".08"/>
  <path d="M20 120 L60 60 L240 60 L200 120 Z" fill="#CDE8E8" stroke="#a9cfcf"/><path d="M20 120 L200 120 L200 132 L20 132 Z" fill="#a9cfcf"/><path d="M200 120 L240 60 L240 72 L200 132 Z" fill="#94c1c1"/>
  <g fill="none" stroke="#2f6f6f" stroke-opacity=".6" stroke-width="2"><ellipse cx="78" cy="90" rx="18" ry="8"/><ellipse cx="130" cy="90" rx="18" ry="8"/><ellipse cx="182" cy="90" rx="18" ry="8"/></g>
  <g fill="none" stroke="#2f6f6f" stroke-width="1.5" class="pulse"><ellipse cx="130" cy="90" rx="40" ry="17"/></g>
</svg>'''


def card(s):
    herbs = ''.join(f'<li>{html.escape(h)}</li>' for h in s['herbs'])
    bind = s['n'] == 1
    return f'''<article class="sc{' sc-bind' if bind else ''}" id="b{s['n']}" style="--k:{s['color']};--kd:{s['deep']};--ki:{s['ink']}">
      {'<div class="tet">Take every time</div>' if bind else ''}
      <div class="sc-top"><span class="sc-n">{s['n']}</span><div><h3>{s['name'].title() if s['n']!=6 else 'Clear Mind'}</h3><span class="mono">{s['job']} · {s['fmt']}</span></div></div>
      <p>{html.escape(s['what'])}</p>
      <div class="sc-in"><span class="mono">Inside</span><ul>{herbs}</ul></div>
      <div class="sc-when"><span class="mono">When</span><b>{html.escape(s['when'])}</b></div>
      <div><span class="ev" style="--e:{s['ev'][1]}">{s['ev'][0]}</span></div>
    </article>'''


def dot(n): s = S[n]; return f'<span class="dot{" g" if n==1 else ""}" style="background:{s["color"]};color:{s["ink"]}" title="{s["name"]}">{n}</span>'


CSS = '''
.logo svg.wm{height:42px;width:auto;flex:none;display:block;max-width:62vw}
.shero{padding-block:clamp(56px,8vw,110px) clamp(30px,5vw,60px);background:radial-gradient(55% 70% at 90% 0%,rgba(30,158,74,.10),transparent 70%),radial-gradient(50% 60% at 0% 100%,rgba(247,183,195,.25),transparent 70%);overflow:hidden}
.shero .mono{color:#1e9e4a}
.shero h1{margin-top:16px;font-size:clamp(3rem,9vw,6.8rem);font-weight:700;line-height:.86;letter-spacing:-.045em;font-variation-settings:"wdth" 78}
.shero h1 em.s{color:#1e9e4a}
.shero p.dek{margin-top:20px;font-size:1.18rem;color:var(--soft);max-width:56ch}
.lineup{margin-top:clamp(30px,5vw,56px);display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:clamp(2px,1.4vw,18px);align-items:end}
.lineup a{display:grid;justify-items:center;gap:8px;text-decoration:none;color:var(--ink)}
.lineup .btl{width:100%;height:auto;max-width:180px;transition:transform .35s cubic-bezier(.2,.8,.2,1);animation:bob 5s ease-in-out infinite}
.lineup a:nth-child(2) .btl{animation-delay:-1s}.lineup a:nth-child(3) .btl{animation-delay:-2s}.lineup a:nth-child(4) .btl{animation-delay:-3s}.lineup a:nth-child(5) .btl{animation-delay:-4s}.lineup a:nth-child(6) .btl{animation-delay:-2.5s}
.lineup .btl.bind{filter:drop-shadow(0 14px 22px rgba(30,158,74,.35))}
.lineup a:hover .btl{transform:translateY(-10px) rotate(-2deg)}
.lineup .lbl{font-family:var(--f-mono);font-size:.6rem;letter-spacing:.1em;text-transform:uppercase;color:var(--muted);text-align:center}
@keyframes bob{0%,100%{translate:0 0}50%{translate:0 -6px}}
.green-rule{margin-top:24px;display:flex;gap:14px;align-items:center;background:#1e9e4a;color:#fff;border-radius:16px;padding:16px 20px}
.green-rule b{font-family:var(--f-display);font-size:1.3rem;white-space:nowrap}
.green-rule p{color:#e6f7ec;font-size:.98rem}
.sec{padding-block:clamp(56px,8vw,96px);border-top:1px solid var(--line)}
.sec h2{font-size:clamp(2rem,5vw,3.4rem);font-weight:650;line-height:.95;font-variation-settings:"wdth" 85}
.sec h2 em.s{color:#1e9e4a}
.sec p.lead{margin-top:14px;color:var(--soft);max-width:62ch;font-size:1.05rem}
.scgrid{margin-top:30px;display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:14px}
.sc{position:relative;background:#fff;border:1px solid var(--line);border-top:8px solid var(--k);border-radius:16px;padding:20px;display:grid;gap:12px;align-content:start;scroll-margin-top:130px;box-shadow:0 1px 2px rgba(18,23,31,.04),0 10px 30px rgba(18,23,31,.05)}
.sc-bind{border:2px solid #1e9e4a;border-top:8px solid #1e9e4a;box-shadow:0 16px 40px rgba(30,158,74,.18)}
.tet{position:absolute;top:-8px;right:16px;transform:translateY(-50%);background:#12171f;color:#fff;font-family:var(--f-mono);font-size:.62rem;letter-spacing:.12em;text-transform:uppercase;padding:6px 10px}
.sc-top{display:flex;gap:14px;align-items:center}
.sc-n{flex:none;width:54px;height:54px;border-radius:12px;background:var(--k);color:var(--ki);display:grid;place-items:center;font-family:var(--f-display);font-weight:800;font-size:2rem}
.sc h3{font-size:1.5rem;font-weight:700;line-height:1}
.sc-top .mono{color:var(--kd);font-size:.6rem}
.sc p{font-size:.94rem;color:var(--soft)}
.sc-in{background:color-mix(in srgb,var(--k) 22%,#fff);border-radius:10px;padding:10px 12px}
.sc-in .mono,.sc-when .mono{color:var(--muted);font-size:.58rem}
.sc-in ul{margin:6px 0 0;padding-left:18px;font-size:.88rem;display:grid;gap:2px}
.sc-when{display:grid;gap:2px}.sc-when b{font-size:.92rem;font-weight:600}
.ev{display:inline-block;font-family:var(--f-mono);font-size:.58rem;letter-spacing:.08em;text-transform:uppercase;padding:4px 8px;border:1px solid var(--e);color:var(--e)}
.cal{margin-top:30px;border:1px solid var(--line);border-radius:16px;overflow:hidden;background:#fff}
.cal>div{display:grid;grid-template-columns:110px repeat(3,minmax(0,1fr));gap:10px;padding:14px 16px;align-items:center}
.cal>div+div{border-top:1px solid var(--line)}
.cal .h{font-family:var(--f-mono);font-size:.6rem;letter-spacing:.1em;text-transform:uppercase;color:var(--muted);background:#f5f8fa}
.cal .d{font-family:var(--f-display);font-weight:700;font-size:1.05rem}
.dots{display:flex;gap:6px;flex-wrap:wrap;align-items:center}
.dot{width:34px;height:34px;border-radius:9px;display:grid;place-items:center;font-family:var(--f-display);font-weight:800;font-size:1.05rem;border:1px solid rgba(18,23,31,.08)}
.dot.g{box-shadow:0 0 0 3px rgba(30,158,74,.25)}
.dots small{font-size:.78rem;color:var(--muted)}
.devs{margin-top:30px;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}
.dv{background:#fff;border:1px solid var(--line);border-radius:18px;padding:22px;display:grid;gap:10px;align-content:start;box-shadow:0 1px 2px rgba(18,23,31,.04),0 10px 30px rgba(18,23,31,.05)}
.dv .dev{width:100%;max-width:260px;height:auto;justify-self:center}
.dv .mono{color:var(--muted)}
.dv h3{font-size:1.45rem;font-weight:700;line-height:1}
.dv p,.dv dd{font-size:.9rem;color:var(--soft)}
.dv dl{margin:0;display:grid;gap:8px}.dv dt{font-family:var(--f-mono);font-size:.58rem;letter-spacing:.12em;text-transform:uppercase;color:var(--muted)}.dv dd{margin:2px 0 0}
.pulse{transform-origin:130px 90px;animation:pls 2.4s ease-out infinite}
@keyframes pls{0%{transform:scale(.6);opacity:.9}100%{transform:scale(1.5);opacity:0}}
.kits{margin-top:30px;display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:12px}
.kit{background:#fff;border:1px solid var(--line);border-radius:16px;padding:18px;display:grid;gap:8px;align-content:start}
.kit.top{background:#12171f;color:#f5f8fa;border-color:#12171f}
.kit b{font-family:var(--f-display);font-size:1.15rem}
.kit .p{font-family:var(--f-display);font-weight:800;font-size:2rem;line-height:1}
.kit p{font-size:.88rem;color:var(--soft)}.kit.top p{color:#c9d2dc}
.soon{font-family:var(--f-mono);font-size:.62rem;letter-spacing:.12em;text-transform:uppercase;color:var(--muted);margin-top:14px}
.safe{margin-top:30px;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}
.safe div{border:1px solid var(--line);border-radius:16px;padding:18px;background:#fff}
.safe .mono{color:var(--magenta)}
.safe ul{margin:8px 0 0;padding-left:18px;font-size:.9rem;color:var(--soft);display:grid;gap:4px}
.fda{margin-top:18px;font-size:.8rem;color:var(--muted);border:1px dashed var(--line-2);padding:12px 14px}
footer{border-top:1px solid var(--line);padding-block:40px 56px;color:var(--muted);font-size:.85rem}
footer .wrap{display:grid;gap:8px}
@media (max-width:900px){.devs{grid-template-columns:1fr}}
@media (max-width:760px){.safe{grid-template-columns:1fr}.lineup{grid-template-columns:repeat(3,minmax(0,1fr));row-gap:18px}.cal>div{grid-template-columns:70px repeat(3,minmax(0,1fr));gap:6px;padding:12px 10px}.dot{width:28px;height:28px;font-size:.9rem}.green-rule{flex-direction:column;align-items:flex-start}}
@media (prefers-reduced-motion:reduce){.lineup .btl,.pulse{animation:none}}
'''


def page():
    src = (R / 'parasites.html').read_text()
    head = src[:src.index('</style>')]
    a = head.index('/* files page */'); b = head.index('/* ---------- site menu')
    head = head[:a] + head[b:]
    head = head.replace('<title>The Parasite Files</title>', '<title>The Line · itstheparasites.com</title>')
    head = re.sub(r'<meta name="description" content="[^"]*">', '<meta name="description" content="Six numbered, color-coded bottles: Bind, Drain, Break, Evict, Restore, Clear Mind. Green BIND is number 1 and goes with every one. Plus ZAP, the Frequency Manual and PULSE.">', head)
    bar = src[src.index('<header class="bar">'):src.index('</header>') + 9]
    footer = src[src.index('<footer>'):src.index('</footer>') + 9]
    mj = src.index('<script>\n/* site menu'); menu_js = src[mj:src.index('</script>', mj) + 9]
    lineup = ''.join(f'<a href="#b{s["n"]}">{bottle(s, "h")}<span class="lbl">{s["n"]} · {s["name"].title()}</span></a>' for s in STEPS)
    cards = ''.join(card(s) for s in STEPS)
    body = f'''{CSS}</style>
</head>
<body data-page="shop">
{bar}

<header class="shero">
  <div class="wrap">
    <span class="mono">The line · Launching soon</span>
    <h1>Just follow <em class="s">the numbers.</em></h1>
    <p class="dek">Six numbered bottles. Number 1 is BIND, the bold green binder that goes with every other bottle. The pastels are the herbs, numbered in the order you start them.</p>
    <div class="lineup">{lineup}</div>
    <div class="green-rule"><b>Green = safe.</b><p>Whatever color you take, take green too: BIND on its own, 2 hours away from the pastels. It catches what the others release. <a href="index.html#binders" style="color:#fff">See why</a></p></div>
  </div>
</header>

<main>
  <section class="sec" id="bottles"><div class="wrap">
    <span class="mono" style="color:var(--muted)">The bottles</span>
    <h2>What each one <em class="s">does</em></h2>
    <p class="lead">BIND comes first because it matters most: never release toxins without a binder to catch them. Then Drain, Break, Evict and Restore, plus Clear Mind every night.</p>
    <div class="scgrid">{cards}</div>
  </div></section>

  <section class="sec" id="plan"><div class="wrap">
    <span class="mono" style="color:var(--muted)">The calendar</span>
    <h2>Your <em class="s">45 days</em></h2>
    <p class="lead">The box calendar shows these dots for each day. Take the colors you see. Green shows up every single day.</p>
    <div class="cal">
      <div class="h"><span>Days</span><span>Morning</span><span>Midday</span><span>Night</span></div>
      <div><span class="d">1 to 5</span><span class="dots">{dot(2)}</span><span class="dots">{dot(1)}</span><span class="dots">{dot(6)}</span></div>
      <div><span class="d">6 to 10</span><span class="dots">{dot(2)}{dot(3)}</span><span class="dots">{dot(1)}</span><span class="dots">{dot(6)}</span></div>
      <div><span class="d">11 to 30</span><span class="dots">{dot(2)}{dot(3)}{dot(4)}</span><span class="dots">{dot(1)}<small>+ ZAP</small></span><span class="dots">{dot(4)}{dot(6)}</span></div>
      <div><span class="d">31 to 45</span><span class="dots">{dot(5)}</span><span class="dots">{dot(5)}</span><span class="dots">{dot(6)}</span></div>
    </div>
  </div></section>

  <section class="sec" id="tools"><div class="wrap">
    <span class="mono" style="color:var(--muted)">Frequency line</span>
    <h2>ZAP, the manual <em class="s">and</em> PULSE</h2>
    <p class="lead">Optional add-ons for the holistic route. We label what's proven and what isn't, so you can decide.</p>
    <div class="devs">
      <article class="dv">{ZAP}<span class="mono">Add-on · Pastel gray</span><h3>ZAP</h3>
        <p>A handheld frequency device based on the 30 kHz zapper design made popular by Dr. Hulda Clark. Hold the copper grips; it sends a tiny low-voltage pulse through your hands.</p>
        <dl><div><dt>When</dt><dd>Days 11 to 30, alongside EVICT. Classic session: 7 minutes on, 20 off, three times.</dd></div>
        <div><dt>Do not use if</dt><dd>You have a pacemaker or implanted electronics, are pregnant, or have epilepsy.</dd></div></dl>
        <div><span class="ev" style="--e:#a87d00">Holistic claim · no human trials</span></div></article>
      <article class="dv">{MANUAL}<span class="mono">Add-on · Cream</span><h3>Frequency Manual</h3>
        <p>Our guide to Clark and Rife frequency methods: how to use ZAP, how to run frequencies on a generator or app, color-coded tables and a 45-day log.</p>
        <dl><div><dt>Format</dt><dd>PDF download, printed in the Deluxe Kit. Every number cites where it came from.</dd></div></dl>
        <div><span class="ev" style="--e:#a87d00">Traditional methods · no clinical proof</span></div></article>
      <article class="dv">{PULSE}<span class="mono">Add-on · Pastel teal</span><h3>PULSE mat</h3>
        <p>A mat with coils that make gentle pulsed electromagnetic fields (PEMF) while you rest. Use it to relax and recover during the cleanse.</p>
        <dl><div><dt>What the science says</dt><dd>The FDA has cleared some PEMF devices for slow-healing fractures and pain and swelling after surgery. It hasn't been tested against parasites.</dd></div></dl>
        <div><span class="ev" style="--e:#17a35f">Proven for other uses</span></div></article>
    </div>

    <div class="kits">
      <div class="kit top"><b>Full Eviction Kit</b><span class="p">$179</span><p>All 6 bottles, the e-book and the printed 45-day calendar.</p></div>
      <div class="kit"><b>Deluxe Eviction Kit</b><span class="p">$279</span><p>All 6 bottles, ZAP, the Frequency Manual and the e-book.</p></div>
      <div class="kit"><b>Core Kit</b><span class="p">$139</span><p>BIND, DRAIN, BREAK, EVICT and the e-book.</p></div>
      <div class="kit"><b>Round 2 Refill</b><span class="p">$99</span><p>BIND, DRAIN and EVICT for your next round.</p></div>
    </div>
    <p class="soon">Launching soon · prices may change · <a href="guide.html">read the guide while you wait</a></p>

    <div class="safe">
      <div><span class="mono">Don't take the line if</span><ul>
        <li>You're pregnant, breastfeeding or trying to get pregnant (wormwood is not safe in pregnancy)</li>
        <li>It's for a child under 18</li>
        <li>You have a tree-nut allergy (black walnut)</li>
        <li>You have a seizure disorder, or kidney or liver disease</li></ul></div>
      <div><span class="mono">Talk to your doctor first if</span><ul>
        <li>You take any prescription medicine (green BIND can stop it from absorbing)</li>
        <li>You think you have a parasite: ask for a stool test (3 samples) or blood test</li>
        <li>You feel very sick, have a fever or blood in your stool during the cleanse</li></ul></div>
    </div>
    <p class="fda">*These statements have not been evaluated by the Food and Drug Administration. These products are not intended to diagnose, treat, cure, or prevent any disease.</p>
  </div></section>
</main>

{footer}
{menu_js}
</body>
</html>
'''
    return head + body


if __name__ == '__main__':
    (R / 'shop.html').write_text(page()); print('shop ok')
