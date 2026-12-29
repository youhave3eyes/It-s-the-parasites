import re,pathlib
R=pathlib.Path('/home/claude/it-s-the-parasites')
MAP={'#f5f8fa':'#fbf4e2','#12171f':'#2f3a2c','#3b4552':'#3a4238','#5b6675':'#5f675b','#dfe5ec':'#e4dccb','#c9d2dc':'#d6cbb3','#9aa6b4':'#a39d8c',
 '#0a9cc4':'#4f7a74','#e3266f':'#ac4e1d','#d98400':'#c8861e','#17a35f':'#5a6b3a',
 '#dff3fa':'#eef0dc','#e6f6fb':'#f1f5dc','#fde3ec':'#f6e2d4','#fff5f8':'#fdf1e8','#fdeef3':'#f9e9dd','#e8ecf1':'#ece3d0'}
RGBA={'rgba(245,248,250':'rgba(251,244,226','rgba(18,23,31':'rgba(47,58,44','rgba(10,156,196':'rgba(79,122,116','rgba(227,38,111':'rgba(172,78,29',
 'rgba(23,163,95':'rgba(90,107,58','rgba(217,132,0':'rgba(200,134,30','rgba(20,60,110':'rgba(90,107,58'}
FONT_OLD='https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wdth,wght@12..96,75..100,300..800&family=Instrument+Serif:ital@0;1&family=Geist:wght@300..700&family=Geist+Mono:wght@400;500&display=swap'
FONT_NEW='https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&family=Lora:ital,wght@0,400;0,500;1,400;1,500&family=Geist+Mono:wght@400;500&display=swap'
THEME='''
/* ---------- moldco-style theme: cream, forest, terracotta, pill buttons ---------- */
:root{--f-display:"Poppins",system-ui,-apple-system,"Segoe UI",sans-serif;--f-serif:"Lora",Georgia,serif;--f-body:"Poppins",system-ui,-apple-system,"Segoe UI",sans-serif;--forest:#2f3a2c;--cream:#fbf4e2;--card:#fffcf5;--sand:#f0e6d5;--moss:#5a6b3a;--terra:#ac4e1d}
body{background:#fbf4e2;color:#2f3a2c}
h1,h2,h3,h4{font-weight:600!important;letter-spacing:-.02em!important;font-variation-settings:normal!important}
em.s{font-family:"Lora",Georgia,serif!important;font-style:italic;font-weight:400}
.bar,.menu::before{background:rgba(251,244,226,.96)!important}
.btn,.bd-btn,.vchip,.chip,.seg button,.pz-btn,.fs-nav button,button.rf,.filter button,.rfilter button{border-radius:999px!important}
.btn{padding:12px 24px!important;font-family:"Poppins",sans-serif!important;font-size:.82rem!important;letter-spacing:.01em!important;text-transform:none!important;font-weight:600!important;background:#fffcf5;border-color:#e4dccb!important;color:#2f3a2c}
.btn.go{background:#5a6b3a!important;border-color:#5a6b3a!important;color:#fbf4e2!important}
.btn:hover{filter:brightness(.97)}
.seg button{margin-left:6px!important;margin-bottom:6px}
.seg button.on,.vchip.on,.chip.on{background:#2f3a2c!important;border-color:#2f3a2c!important;color:#fbf4e2!important}
.bd-btn{padding:12px 22px!important;background:#2f3a2c!important}
.menu ul{gap:6px!important;padding-top:8px!important;padding-bottom:8px!important}
.menu li,.menu li:last-child{border:0!important;flex:0 0 auto!important}
.menu a{border-radius:999px!important;padding:9px 16px!important;font-family:"Poppins",sans-serif!important;font-size:.8rem!important;letter-spacing:0!important;text-transform:none!important;font-weight:500!important}
.menu a:hover{background:#f0e6d5!important}
.menu a.on{background:#2f3a2c!important;color:#fbf4e2!important}
.menu a.guide{background:#5a6b3a;color:#fbf4e2!important}
.menu a.shop{background:#ac4e1d;color:#fffcf5!important}
.panel,.pf,.box,.leg,.move,.stage-card,.ally,.food,.sc,.dv,.kit,.vc,.slot,.wk,.bd-col,.safe div,.bd-rules li,.bd-ladder,.cal,.fs-card{background:#fffcf5;border-color:#e4dccb!important;box-shadow:0 1px 2px rgba(47,58,44,.04),0 12px 30px rgba(47,58,44,.06)!important}
.kit.top,.join{background:#2f3a2c!important}
a{color:#5a6b3a}
::selection{background:#c6d1a8}
'''
for f in ['index.html','guide.html','parasites.html','shop.html']:
    p=R/f;s=p.read_text()
    if 'moldco-style theme' in s: continue
    for a,b in MAP.items(): s=re.sub(re.escape(a),b,s,flags=re.I)
    for a,b in RGBA.items(): s=s.replace(a,b)
    s=s.replace(FONT_OLD,FONT_NEW).replace('Bricolage Grotesque','Poppins').replace('Instrument Serif','Lora')
    s=re.sub(r'background:#fff([;}])',r'background:#fffcf5\1',s)
    i=s.index('</head>');j=s.rindex('</style>',0,i);s=s[:j]+THEME+s[j:]
    p.write_text(s);print(f,'ok')
