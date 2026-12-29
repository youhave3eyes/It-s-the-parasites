
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const REDUCE=matchMedia('(prefers-reduced-motion: reduce)').matches;
function sprite(rgb,size){const c=document.createElement('canvas');c.width=c.height=size;const g=c.getContext('2d');const r=g.createRadialGradient(size/2,size/2,0,size/2,size/2,size/2);r.addColorStop(0,`rgba(${rgb},1)`);r.addColorStop(.15,`rgba(${rgb},.6)`);r.addColorStop(.45,`rgba(${rgb},.14)`);r.addColorStop(1,`rgba(${rgb},0)`);g.fillStyle=r;g.fillRect(0,0,size,size);return c}
const CY='10,156,196',MG='227,38,111',AM='217,132,0',WH='255,255,255';

/* ================= ORGANISM ART (shared by the opening swarm and the nerve network) ================= */
const ORG=(()=>{
  const PAL={m:[227,38,111],a:[217,132,0],c:[10,156,196],g:[23,163,95]};
  const rgba=(k,a)=>`rgba(${PAL[k].join(',')},${a})`;
  const cache={};
  function mk(key,size,draw){if(cache[key])return cache[key];const cv=document.createElement('canvas');cv.width=cv.height=size;const g=cv.getContext('2d');g.translate(size/2,size/2);g.lineJoin='round';g.lineCap='round';draw(g,size/2*.86);return cache[key]=cv}
  const dot=(g,x,y,r,f)=>{g.beginPath();g.arc(x,y,r,0,6.283);g.fillStyle=f;g.fill()};
  // Toxoplasma: crescent with nucleus, pointed conoid end, club-shaped organelles and granules
  function toxo(k){return mk('toxo'+k,128,(g,s)=>{
    g.beginPath();g.moveTo(-s,s*.12);g.bezierCurveTo(-s*.62,-s*.78,s*.62,-s*.78,s,s*.12);g.bezierCurveTo(s*.45,-s*.22,-s*.45,-s*.22,-s,s*.12);g.closePath();
    const gr=g.createLinearGradient(0,-s*.62,0,s*.12);gr.addColorStop(0,rgba(k,.40));gr.addColorStop(1,rgba(k,.12));g.fillStyle=gr;g.fill();g.lineWidth=s*.05;g.strokeStyle=rgba(k,.95);g.stroke();
    g.beginPath();g.moveTo(-s*.8,s*.02);g.bezierCurveTo(-s*.5,-s*.55,s*.5,-s*.55,s*.8,s*.02);g.lineWidth=s*.02;g.strokeStyle=rgba(k,.35);g.stroke();
    g.beginPath();g.ellipse(s*.04,-s*.3,s*.17,s*.12,-.05,0,6.283);g.fillStyle='rgba(255,255,255,.92)';g.fill();g.lineWidth=s*.025;g.strokeStyle=rgba(k,.85);g.stroke();
    dot(g,s*.07,-s*.31,s*.05,rgba(k,.95));
    g.beginPath();g.moveTo(s*.86,0);g.lineTo(s*1.02,s*.12);g.lineTo(s*.84,s*.16);g.closePath();g.fillStyle=rgba(k,.9);g.fill();
    g.strokeStyle=rgba(k,.6);g.lineWidth=s*.03;for(const o of [-.05,.05]){g.beginPath();g.moveTo(s*.78,s*(.04+o));g.lineTo(s*.48,s*(-.12+o));g.stroke()}
    for(const [x,y] of [[-.6,-.05],[-.45,-.22],[-.3,-.1],[.32,-.22],[-.15,-.36],[.22,-.08]])dot(g,x*s,y*s,s*.035,rgba(k,.65));
  })}
  // Roundworm-style egg: bumpy outer shell, inner shell, dividing embryo cells
  function egg(k){return mk('egg'+k,128,(g,s)=>{
    g.beginPath();const N=48;for(let i=0;i<=N;i++){const a=i/N*6.283,r=1+.05*Math.sin(a*16);const x=Math.cos(a)*s*.95*r,y=Math.sin(a)*s*.66*r;i?g.lineTo(x,y):g.moveTo(x,y)}g.closePath();
    g.fillStyle=rgba(k,.14);g.fill();g.lineWidth=s*.035;g.strokeStyle=rgba(k,.85);g.stroke();
    g.beginPath();g.ellipse(0,0,s*.76,s*.5,0,0,6.283);g.fillStyle='rgba(255,255,255,.8)';g.fill();g.lineWidth=s*.025;g.strokeStyle=rgba(k,.55);g.stroke();
    for(const [x,y,r] of [[-.18,-.08,.2],[.16,-.1,.19],[-.02,.16,.18],[.3,.14,.13],[-.34,.14,.12]]){g.beginPath();g.arc(x*s,y*s,r*s,0,6.283);g.fillStyle=rgba(k,.26);g.fill();g.lineWidth=s*.02;g.strokeStyle=rgba(k,.7);g.stroke();dot(g,x*s,y*s,r*s*.28,rgba(k,.8))}
  })}
  // Protozoan cyst: thick wall, four nuclei, fiber
  function cyst(k){return mk('cyst'+k,128,(g,s)=>{
    g.beginPath();g.arc(0,0,s*.8,0,6.283);g.fillStyle=rgba(k,.10);g.fill();g.lineWidth=s*.07;g.strokeStyle=rgba(k,.75);g.stroke();
    g.beginPath();g.arc(0,0,s*.66,0,6.283);g.lineWidth=s*.02;g.strokeStyle=rgba(k,.45);g.stroke();
    for(const [x,y] of [[-.28,-.22],[.26,-.26],[-.24,.24],[.28,.2]]){g.beginPath();g.arc(x*s,y*s,s*.13,0,6.283);g.fillStyle='rgba(255,255,255,.92)';g.fill();g.lineWidth=s*.025;g.strokeStyle=rgba(k,.8);g.stroke();dot(g,x*s,y*s,s*.045,rgba(k,.95))}
    g.beginPath();g.moveTo(-s*.42,s*.05);g.quadraticCurveTo(0,-s*.08,s*.42,s*.05);g.lineWidth=s*.02;g.strokeStyle=rgba(k,.5);g.stroke();
  })}
  // Giardia body: teardrop, sucking disc, two nuclei, median bodies
  function giardiaBody(k){return mk('gia'+k,128,(g,s)=>{
    g.beginPath();g.moveTo(s*.9,0);g.bezierCurveTo(s*.4,-s*.25,-s*.2,-s*.7,-s*.62,-s*.42);g.bezierCurveTo(-s*.95,-s*.2,-s*.95,s*.2,-s*.62,s*.42);g.bezierCurveTo(-s*.2,s*.7,s*.4,s*.25,s*.9,0);g.closePath();
    const gr=g.createRadialGradient(-s*.3,0,s*.1,-s*.2,0,s*.9);gr.addColorStop(0,'rgba(255,255,255,.9)');gr.addColorStop(1,rgba(k,.22));g.fillStyle=gr;g.fill();g.lineWidth=s*.045;g.strokeStyle=rgba(k,.9);g.stroke();
    g.beginPath();g.ellipse(-s*.38,0,s*.36,s*.33,0,0,6.283);g.lineWidth=s*.02;g.strokeStyle=rgba(k,.45);g.stroke();
    for(const y of [-.15,.15]){g.beginPath();g.ellipse(-s*.42,y*s,s*.12,s*.09,0,0,6.283);g.fillStyle='rgba(255,255,255,.95)';g.fill();g.lineWidth=s*.025;g.strokeStyle=rgba(k,.85);g.stroke();dot(g,-s*.44,y*s,s*.04,rgba(k,.95))}
    g.strokeStyle=rgba(k,.75);g.lineWidth=s*.04;g.beginPath();g.moveTo(-s*.12,-s*.08);g.lineTo(-s*.02,s*.04);g.moveTo(-s*.12,s*.08);g.lineTo(-s*.02,-s*.04);g.stroke();
    g.lineWidth=s*.015;g.strokeStyle=rgba(k,.45);g.beginPath();g.moveTo(-s*.3,-s*.04);g.lineTo(s*.85,-s*.01);g.moveTo(-s*.3,s*.04);g.lineTo(s*.85,s*.01);g.stroke();
  })}
  // Giardia's whip-like flagella, drawn live so they wiggle
  function flagella(g,x,y,ang,sz,k,t,al){
    g.save();g.translate(x,y);g.rotate(ang);g.strokeStyle=rgba(k,.7*al);g.lineWidth=Math.max(.7,sz*.05);
    for(const [fx,fy,L,sp] of [[sz*.77,0,1.3,0],[-sz*.15,-sz*.4,.9,-1],[-sz*.15,sz*.4,.9,1],[sz*.25,-sz*.16,.8,-1],[sz*.25,sz*.16,.8,1]]){
      g.beginPath();g.moveTo(fx,fy);for(let i=1;i<=10;i++){const u=i/10;g.lineTo(fx+u*sz*L,fy+Math.sin(u*7+t*.25+fx)*sz*.09*u+sp*u*sz*.3)}g.stroke()}
    g.restore();
  }
  // Worm larva: tapered body, gut line, ring marks, rounded head
  function worm(g,x,y,ang,sz,k,t,ph,al){
    const n=22,pts=[];for(let i=0;i<=n;i++){const u=i/n;pts.push([(u-.5)*sz*2.8,Math.sin(u*7+t*.09+ph)*sz*.2*(.4+u*.6)])}
    const L=[],R=[];for(let i=0;i<=n;i++){const a=pts[Math.max(0,i-1)],b=pts[Math.min(n,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],m=Math.hypot(dx,dy)||1,nx=-dy/m,ny=dx/m;const u=i/n;const w=sz*.16*(u<.18?.3+u/.18*.7:u>.9?1-(u-.9)/.1*.25:1);L.push([pts[i][0]+nx*w,pts[i][1]+ny*w]);R.push([pts[i][0]-nx*w,pts[i][1]-ny*w])}
    g.save();g.translate(x,y);g.rotate(ang);g.globalAlpha=al;
    g.beginPath();L.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));for(let i=R.length-1;i>=0;i--)g.lineTo(R[i][0],R[i][1]);g.closePath();
    g.fillStyle=rgba(k,.16);g.fill();g.lineWidth=Math.max(.8,sz*.06);g.strokeStyle=rgba(k,.9);g.stroke();
    g.beginPath();pts.slice(3,n-1).forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.lineWidth=Math.max(.5,sz*.035);g.strokeStyle=rgba(k,.45);g.stroke();
    g.lineWidth=Math.max(.4,sz*.02);g.strokeStyle=rgba(k,.3);for(let i=5;i<n-1;i+=2){g.beginPath();g.moveTo(L[i][0],L[i][1]);g.lineTo(R[i][0],R[i][1]);g.stroke()}
    const h=pts[n];g.beginPath();g.arc(h[0],h[1],sz*.07,0,6.283);g.fillStyle=rgba(k,.9);g.fill();
    g.restore();
  }
  return {PAL,rgba,toxo,egg,cyst,giardiaBody,flagella,worm};
})();

function onScreen(el,cb){const io=new IntersectionObserver(e=>cb(e[0].isIntersecting));io.observe(el)}

/* ================= HERO NEURAL NETWORK (neurons with dendrites) ================= */
(()=>{
  const c=$('#net'),x=c.getContext('2d');
  let W,H,dpr,nodes=[],edges=[],sig=[],trail=[],t=0,vis=true,raf;
  const P={x:0,y:0,vx:0,vy:0},ptr={x:0,y:0,at:-1e9};
  const TEAL=[10,156,196],PINK=[227,38,111];
  const mix=(f,a)=>`rgba(${TEAL.map((v,i)=>Math.round(v+(PINK[i]-v)*f)).join(',')},${a})`;
  function dendrites(){const br=[];const k=4+(Math.random()*3|0);for(let i=0;i<k;i++){const a=i/k*6.283+Math.random()*.7;const len=12+Math.random()*16;const p=new Path2D();
      const ex=Math.cos(a)*len,ey=Math.sin(a)*len,mx=Math.cos(a+.3)*len*.55,my=Math.sin(a+.3)*len*.55;
      p.moveTo(0,0);p.quadraticCurveTo(mx,my,ex,ey);const fa=a+(Math.random()<.5?-.7:.7),fl=len*.45;p.moveTo(mx,my);p.lineTo(mx+Math.cos(fa)*fl,my+Math.sin(fa)*fl);br.push(p)}return br}
  function build(){
    dpr=Math.min(devicePixelRatio||1,2);W=c.clientWidth;H=c.clientHeight;c.width=W*dpr;c.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0);
    const n=Math.max(30,Math.min(110,Math.round(W*H/10000)));
    nodes=Array.from({length:n},()=>({bx:Math.random()*W,by:Math.random()*H,x:0,y:0,inf:0,r:3.2+Math.random()*2.6,ph:Math.random()*6.28,rot:Math.random()*6.28,br:dendrites(),fl:0}));
    nodes.forEach(o=>{o.x=o.bx;o.y=o.by});
    const seen=new Set();edges=[];
    nodes.forEach((a,i)=>{nodes.map((b,j)=>({j,d:Math.hypot(a.bx-b.bx,a.by-b.by)})).filter(o=>o.j!==i&&o.d<190).sort((p,q)=>p.d-q.d).slice(0,3).forEach(o=>{const k=Math.min(i,o.j)+'-'+Math.max(i,o.j);if(!seen.has(k)){seen.add(k);edges.push({a:i,b:o.j,bend:(Math.random()-.5)*.5})}})});
    P.x=W*.72;P.y=H*.4;sig=[];trail=[];
  }
  function cp(e){const a=nodes[e.a],b=nodes[e.b];const mx=(a.x+b.x)/2,my=(a.y+b.y)/2,dx=b.x-a.x,dy=b.y-a.y;return{a,b,cx:mx-dy*e.bend,cy:my+dx*e.bend}}
  function q(p,k){const u=1-k;return{x:u*u*p.a.x+2*u*k*p.cx+k*k*p.b.x,y:u*u*p.a.y+2*u*k*p.cy+k*k*p.b.y}}
  function frame(){
    t++;
    for(const o of nodes){o.x=o.bx+Math.sin(t*.008+o.ph)*4;o.y=o.by+Math.cos(t*.007+o.ph)*4}
    let tx,ty;
    if(performance.now()-ptr.at<2600){tx=ptr.x;ty=ptr.y}else{tx=W*(.62+.28*Math.sin(t*.0042));ty=H*(.42+.3*Math.sin(t*.0061+1.3))}
    P.vx+=(tx-P.x)*.0035;P.vy+=(ty-P.y)*.0035;P.vx*=.9;P.vy*=.9;P.x+=P.vx;P.y+=P.vy;
    trail.push({x:P.x,y:P.y});if(trail.length>36)trail.shift();
    for(const o of nodes){const d=Math.hypot(o.x-P.x,o.y-P.y);if(d<110)o.inf=Math.min(1,o.inf+.06*(1-d/110));o.inf*=.9975}
    for(let i=0;i<2;i++){if(Math.random()<.35&&edges.length){const e=edges[Math.random()*edges.length|0];const inf=(nodes[e.a].inf+nodes[e.b].inf)/2;sig.push({e,k:0,dir:Math.random()<.5?1:-1,sp:(inf>.35?.028:.011)+Math.random()*.008,m:inf>.35})}}
    nodes.forEach((n,ni)=>{if(n.inf>.5&&Math.random()<.035){const es=edges.filter(e=>e.a===ni||e.b===ni);if(es.length){const e=es[Math.random()*es.length|0];sig.push({e,k:0,dir:e.a===ni?1:-1,sp:.032,m:true})}}});
    x.fillStyle='#fbf4e2';x.fillRect(0,0,W,H);
    // axons
    x.lineCap='round';
    for(const e of edges){const p=cp(e),inf=(p.a.inf+p.b.inf)/2;x.beginPath();x.moveTo(p.a.x,p.a.y);x.quadraticCurveTo(p.cx,p.cy,p.b.x,p.b.y);x.lineWidth=inf>.3?1.4:1;x.strokeStyle=mix(Math.min(1,inf*1.4),inf>.3?.42:.2);x.stroke()}
    // neurons
    for(const o of nodes){const f=Math.min(1,o.inf*1.3);
      x.save();x.translate(o.x,o.y);x.rotate(o.rot);
      x.lineWidth=1.1;x.strokeStyle=mix(f,.5);for(const b of o.br)x.stroke(b);
      x.restore();
      const g=x.createRadialGradient(o.x-o.r*.3,o.y-o.r*.3,o.r*.2,o.x,o.y,o.r*1.4);g.addColorStop(0,'#ffffff');g.addColorStop(1,mix(f,.55));
      x.beginPath();x.arc(o.x,o.y,o.r*1.4,0,6.283);x.fillStyle=g;x.fill();x.lineWidth=1.2;x.strokeStyle=mix(f,.9);x.stroke();
      x.beginPath();x.arc(o.x,o.y,o.r*.45,0,6.283);x.fillStyle=mix(f,.85);x.fill();
      if(o.fl>.02){x.beginPath();x.arc(o.x,o.y,o.r*1.4+(1-o.fl)*12,0,6.283);x.lineWidth=1.5;x.strokeStyle=mix(f,o.fl*.55);x.stroke();o.fl*=.92}
      if(o.inf>.55){x.beginPath();x.arc(o.x+o.r*.9,o.y-o.r*.9,o.r*.75,0,6.283);x.fillStyle='rgba(172,78,29,.18)';x.fill();x.lineWidth=1;x.strokeStyle='rgba(172,78,29,.85)';x.stroke();
        for(const [dx,dy] of [[-.25,-.1],[.2,-.2],[.05,.22]]){x.beginPath();x.arc(o.x+o.r*.9+dx*o.r,o.y-o.r*.9+dy*o.r,o.r*.13,0,6.283);x.fillStyle='rgba(172,78,29,.9)';x.fill()}}
    }
    // signals with short tails
    for(let i=sig.length-1;i>=0;i--){const s=sig[i];s.k+=s.sp;if(s.k>=1){const tgt=s.dir>0?nodes[s.e.b]:nodes[s.e.a];tgt.fl=1;sig.splice(i,1);continue}
      const p=cp(s.e);for(let j=3;j>=0;j--){const kk=Math.max(0,s.k-j*s.sp*1.5);const pt=q(p,s.dir>0?kk:1-kk);x.beginPath();x.arc(pt.x,pt.y,(s.m?3:2.4)*(1-j*.2),0,6.283);x.fillStyle=s.m?`rgba(172,78,29,${.9-j*.2})`:`rgba(79,122,116,${.9-j*.2})`;x.fill()}}
    if(sig.length>380)sig.splice(0,sig.length-380);
    trail.forEach((p,i)=>{x.beginPath();x.arc(p.x,p.y,1+i*.08,0,6.283);x.fillStyle=`rgba(172,78,29,${i/trail.length*.35})`;x.fill()});
    const ang=Math.atan2(P.vy,P.vx)||0,sz=22;
    x.beginPath();x.arc(P.x,P.y,sz*1.6,0,6.283);x.fillStyle='rgba(172,78,29,.07)';x.fill();
    x.save();x.translate(P.x,P.y);x.rotate(ang);x.drawImage(ORG.toxo('m'),-sz,-sz,sz*2,sz*2);x.restore();
    if(!REDUCE&&vis)raf=requestAnimationFrame(frame);
  }
  build();
  if(REDUCE){frame()}else{raf=requestAnimationFrame(frame)}
  let rt;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(build,150)});
  const hero=$('.hero');
  hero.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();ptr.x=e.clientX-r.left;ptr.y=e.clientY-r.top;ptr.at=performance.now()});
  onScreen(hero,v=>{const was=vis;vis=v;if(v&&!was&&!REDUCE)raf=requestAnimationFrame(frame)});
})();

/* ================= TOP: PARASITES EVERYWHERE ================= */
(()=>{
  const c=$('#swarm'),x=c.getContext('2d');
  const KEYS=['m','a','c','g'];
  let W,H,dpr,ps=[],t=0,vis=true,raf;const ptr={x:0,y:0,at:-1e9},L={x:0,y:0};
  function build(){
    dpr=Math.min(devicePixelRatio||1,2);W=c.clientWidth;H=c.clientHeight;c.width=W*dpr;c.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0);
    const n=Math.max(50,Math.min(170,Math.round(W*H/6500)));
    ps=Array.from({length:n},()=>{const r=Math.random();return{x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.25,vy:(Math.random()-.5)*.25,a:Math.random()*6.28,va:(Math.random()-.5)*.008,s:8+Math.random()*9,
      type:r<.28?'toxo':r<.48?'gia':r<.72?'worm':r<.88?'egg':'cyst',col:KEYS[Math.random()*4|0],ph:Math.random()*6.28}});
    L.x=W*.7;L.y=H*.45;
  }
  function frame(){
    t++;
    let tx,ty;if(performance.now()-ptr.at<2600){tx=ptr.x;ty=ptr.y}else{tx=W*(.66+.24*Math.sin(t*.005));ty=H*(.45+.3*Math.sin(t*.0073+.8))}
    L.x+=(tx-L.x)*.06;L.y+=(ty-L.y)*.06;
    x.fillStyle='#fbf4e2';x.fillRect(0,0,W,H);
    const R=Math.max(150,Math.min(W,H)*.32);
    const lg=x.createRadialGradient(L.x,L.y,0,L.x,L.y,R);lg.addColorStop(0,'rgba(255,255,255,1)');lg.addColorStop(.85,'rgba(255,255,255,.65)');lg.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=lg;x.fillRect(0,0,W,H);
    for(const p of ps){
      p.x+=p.vx+Math.sin(t*.01+p.ph)*.12;p.y+=p.vy+Math.cos(t*.012+p.ph)*.12;p.a+=p.va;
      if(p.x<-30)p.x=W+30;if(p.x>W+30)p.x=-30;if(p.y<-30)p.y=H+30;if(p.y>H+30)p.y=-30;
      const d=Math.hypot(p.x-L.x,p.y-L.y),k=Math.max(0,1-d/R),al=.14+.86*Math.pow(k,1.3),sz=p.s*(1+k*.45);
      if(p.type==='worm'){ORG.worm(x,p.x,p.y,p.a,sz,p.col,t,p.ph,al);continue}
      if(p.type==='gia')ORG.flagella(x,p.x,p.y,p.a,sz,p.col,t,al);
      const spr=p.type==='toxo'?ORG.toxo(p.col):p.type==='egg'?ORG.egg(p.col):p.type==='cyst'?ORG.cyst(p.col):ORG.giardiaBody(p.col);
      x.save();x.translate(p.x,p.y);x.rotate(p.a);x.globalAlpha=al;x.drawImage(spr,-sz,-sz,sz*2,sz*2);x.restore();
    }
    x.globalAlpha=1;
    x.strokeStyle='rgba(79,122,116,.55)';x.lineWidth=1.5;x.beginPath();x.arc(L.x,L.y,R*.98,0,6.283);x.stroke();
    x.strokeStyle='rgba(79,122,116,.35)';x.lineWidth=1;for(let i=0;i<60;i++){const a=i/60*6.283,r1=R*.98,r2=R*(i%5?1.01:1.04);x.beginPath();x.moveTo(L.x+Math.cos(a)*r1,L.y+Math.sin(a)*r1);x.lineTo(L.x+Math.cos(a)*r2,L.y+Math.sin(a)*r2);x.stroke()}
    x.fillStyle='rgba(79,122,116,.8)';x.font='500 10px "Geist Mono",ui-monospace,monospace';x.textAlign='center';x.fillText('× 400',L.x,L.y+R+18);
    if(!REDUCE&&vis)raf=requestAnimationFrame(frame);
  }
  build();frame();
  if(!REDUCE)raf=requestAnimationFrame(frame);
  let rt;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>{build();if(REDUCE)frame()},150)});
  const top=$('.top');
  top.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();ptr.x=e.clientX-r.left;ptr.y=e.clientY-r.top;ptr.at=performance.now()});
  onScreen(top,v=>{const was=vis;vis=v;if(v&&!was&&!REDUCE)raf=requestAnimationFrame(frame)});
  // ticker
  const words=['the food you eat.','the water you drink.','the soil in your garden.','the pets you love.','the sushi you order.','the salad you didn\'t wash.','your gut. Right now?'];
  let wi=0;const tk=$('#tick');
  if(!REDUCE)setInterval(()=>{tk.classList.add('out');setTimeout(()=>{wi=(wi+1)%words.length;tk.textContent=words[wi];tk.classList.remove('out')},350)},2200);
  // quick check
  const btns=$$('#qc button'),n=$('#qc-n'),msg=$('#qc-msg span');
  btns.forEach(b=>b.addEventListener('click',()=>{b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');
    const k=btns.filter(z=>z.getAttribute('aria-pressed')==='true').length;n.textContent=k;
    msg.textContent=k===0?'Tap any that fit.':k<3?'Worth a closer look. Keep scrolling.':'Your body may be trying to tell you something.';}));
})();



/* ================= ROOT OF DISEASE WEB ================= */
(()=>{const DATA={"bile": {"t": "Bile duct cancer", "k": "proven", "p": "Liver flukes (Opisthorchis, Clonorchis)", "w": "Caught from raw or undercooked freshwater fish. Years of infection inflame the bile ducts.", "r": "The WHO's cancer agency (IARC) classifies these flukes as Group 1 carcinogens, the same category as tobacco smoke."}, "bladder": {"t": "Bladder cancer", "k": "proven", "p": "Blood fluke (Schistosoma haematobium)", "w": "Larvae enter through the skin in infected fresh water. Eggs lodge in the bladder wall.", "r": "Also an IARC Group 1 carcinogen. A leading cause of bladder cancer in parts of Africa and the Middle East."}, "epilepsy": {"t": "Epilepsy", "k": "proven", "p": "Pork tapeworm larvae (Taenia solium)", "w": "Swallowed eggs grow into cysts in the brain (neurocysticercosis).", "r": "The WHO links it to up to 30% of epilepsy cases where the parasite is common."}, "anemia": {"t": "Anemia", "k": "proven", "p": "Hookworm, whipworm", "w": "Worms feed on blood from the gut wall, draining iron.", "r": "Hookworm is one of the world's leading causes of iron-deficiency anemia."}, "blind": {"t": "Blindness", "k": "proven", "p": "River blindness worm (Onchocerca), Toxocara", "w": "Worm larvae migrate into the eye and scar it.", "r": "River blindness has blinded hundreds of thousands of people in Africa and Latin America."}, "heart": {"t": "Heart failure", "k": "proven", "p": "Chagas parasite (Trypanosoma cruzi)", "w": "Spread by \"kissing bugs.\" It can damage heart muscle 10\u201330 years after infection.", "r": "The CDC estimates around 300,000 people in the U.S. carry it, most without knowing."}, "nerve": {"t": "Nerve damage", "k": "proven", "p": "Fish tapeworm", "w": "Absorbs vitamin B12, which nerves need for their insulation.", "r": "B12 deficiency causes numbness, tingling, balance and memory problems."}, "mening": {"t": "Meningitis", "k": "proven", "p": "Rat lungworm, threadworm", "w": "Larvae travel to the brain and its lining.", "r": "Rat lungworm is the leading cause of eosinophilic meningitis worldwide."}, "liver": {"t": "Liver disease", "k": "proven", "p": "Liver flukes, amoeba, hydatid tapeworm", "w": "Flukes, amoeba abscesses and fluid-filled tapeworm cysts damage the liver.", "r": "Well documented. Hydatid cysts can grow for years before causing symptoms."}, "gut": {"t": "Lasting gut problems", "k": "proven", "p": "Giardia and others", "w": "Damages the lining that absorbs food.", "r": "Giardia can leave post-infectious IBS and lactose intolerance after it's gone."}, "growth": {"t": "Stunted growth", "k": "proven", "p": "Soil worms (roundworm, whipworm, hookworm)", "w": "Steal nutrients in children's guts.", "r": "The WHO links heavy worm loads to poor growth, nutrition and learning in kids."}, "malaria": {"t": "Malaria", "k": "proven", "p": "Plasmodium", "w": "Spread by mosquitoes. Destroys red blood cells.", "r": "Kills hundreds of thousands of people every year, mostly young children."}, "lymph": {"t": "Elephantiasis", "k": "proven", "p": "Filarial worms", "w": "Mosquito-spread worms block the lymph system, causing severe swelling.", "r": "A WHO-targeted neglected tropical disease."}, "mood": {"t": "Mood & behavior", "k": "proven", "p": "Toxoplasma", "w": "Forms lifelong cysts in the brain.", "r": "Studies link infection to behavior changes and higher schizophrenia risk. Cause and effect is still being studied."}, "cancers": {"t": "All cancers", "k": "clark", "p": "Intestinal fluke (Fasciolopsis buski)", "w": "Some holistic practitioners teach that cancer comes from this fluke plus pollutants, and that clearing them stops the cancer.", "r": "Specific parasites cause specific cancers (see bile duct and bladder). Research hasn't found a parasite behind most cancers. Fasciolopsis buski is mainly found in Asia."}, "diabetes": {"t": "Diabetes", "k": "clark", "p": "Flukes", "w": "Some holistic practitioners blame it on flukes.", "r": "No parasite cause has been found. Type 1 is autoimmune; type 2 is tied to insulin resistance."}, "hiv": {"t": "HIV / AIDS", "k": "clark", "p": "Flukes", "w": "Some holistic practitioners blame it on flukes.", "r": "HIV is a virus, identified in 1983, and is controlled with antiviral medicine."}, "alz": {"t": "Alzheimer's", "k": "clark", "p": "Flukes", "w": "Some holistic practitioners blame it on flukes.", "r": "No parasite cause has been found. Research focuses on amyloid, tau, genes and blood vessels."}, "ms": {"t": "Multiple sclerosis", "k": "clark", "p": "Flukes", "w": "Some holistic practitioners blame it on flukes.", "r": "Considered autoimmune. The Epstein-Barr virus is a strong suspected trigger."}, "lupus": {"t": "Lupus", "k": "clark", "p": "Flukes", "w": "Some holistic practitioners blame it on flukes.", "r": "An autoimmune disease. No parasite cause has been found."}, "endo": {"t": "Endometriosis", "k": "clark", "p": "Flukes", "w": "Some holistic practitioners blame it on flukes.", "r": "No parasite cause has been found. Hormones and immune factors are studied."}, "hodg": {"t": "Hodgkin's disease", "k": "clark", "p": "Flukes", "w": "Some holistic practitioners blame it on flukes.", "r": "A lymphoma. The Epstein-Barr virus is linked to many cases."}, "dep": {"t": "Depression", "k": "clark", "p": "Hookworms", "w": "Some holistic practitioners blame depression on hookworms.", "r": "Hookworm anemia does cause fatigue and low energy. A direct cause of depression isn't proven."}};
  const nodes=$$('.rn'),chips=$$('.rchip'),card=document.getElementById('rcard'),lines=$$('.r-lines path');if(!card)return;
  let cur=null,filt='all';
  function show(id){cur=id;const d=DATA[id];const pro=d.k==='proven';
    card.innerHTML=`<span class="tagx" style="background:${pro?'var(--cyan)':'var(--magenta)'}">${pro?'Proven link':'Holistic claim'}</span><h3>${d.t}</h3><dl>
      <div><dt>Parasite</dt><dd>${d.p}</dd></div>
      <div><dt>${pro?'How it happens':'The holistic claim'}</dt><dd>${d.w}</dd></div>
      <div><dt>What research shows</dt><dd>${d.r}</dd></div></dl>`;
    nodes.forEach(n=>n.classList.toggle('on',n.dataset.id===id));chips.forEach(c=>c.classList.toggle('on',c.dataset.id===id));}
  function filter(f){filt=f;$$('.r-filter button').forEach(b=>b.classList.toggle('on',b.dataset.f===f));
    nodes.forEach((n,i)=>{const hide=f!=='all'&&n.dataset.k!==f;n.classList.toggle('dim',hide);if(lines[i])lines[i].classList.toggle('dim',hide)});
    chips.forEach(c=>c.hidden=f!=='all'&&DATA[c.dataset.id].k!==f);
    if(f!=='all'&&DATA[cur].k!==f){const first=Object.keys(DATA).find(k=>DATA[k].k===f);show(first)}}
  nodes.forEach(n=>{n.addEventListener('click',()=>show(n.dataset.id));n.addEventListener('mouseenter',()=>show(n.dataset.id));n.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();show(n.dataset.id)}})});
  chips.forEach(c=>c.addEventListener('click',()=>show(c.dataset.id)));
  $$('.r-filter button').forEach(b=>b.addEventListener('click',()=>filter(b.dataset.f)));
  show('cancers');
})();

/* ================= HOW THEY MAKE YOU SICK ================= */
(()=>{
  const moves=$$('.move'),spots=$$('.spot');
  const zs=$$('.zs'),zl=document.getElementById('zline1');
  function pick(i){moves.forEach(m=>m.classList.toggle('on',+m.dataset.i===i));spots.forEach(s=>s.classList.toggle('on',+s.dataset.i===i));
    zs.forEach(z=>z.style.display=+z.dataset.i===i?'':'none');
    const zc=document.getElementById('zcap');if(zc)zc.textContent=["Worms take your nutrients first", "Giardia clings to the villi", "Your liver filters their waste", "White blood cells swarm in", "Larvae ride the bloodstream"][i]||'';
    const sp=spots.find(s=>+s.dataset.i===i);if(sp&&zl){const c=sp.querySelector('.core');const x1=+c.getAttribute('cx')+20,y1=+c.getAttribute('cy');const a=Math.atan2(y1-215,x1-410);
      zl.setAttribute('x1',x1);zl.setAttribute('y1',y1);zl.setAttribute('x2',410+Math.cos(a)*128);zl.setAttribute('y2',215+Math.sin(a)*128)}}
  moves.forEach(m=>{m.addEventListener('click',()=>pick(+m.dataset.i));m.addEventListener('mouseenter',()=>pick(+m.dataset.i))});
  spots.forEach(s=>{s.style.cursor='pointer';s.addEventListener('click',()=>pick(+s.dataset.i))});
  pick(0);
})();


/* ================= CANNABIS LAB DISH ================= */
(()=>{
  const ns='http://www.w3.org/2000/svg',cells=document.getElementById('cbcells'),mol=document.getElementById('cbmol');if(!cells)return;
  const R=110,cx=160,cy=160,list=[];
  for(let i=0;i<14;i++){const a=Math.random()*6.28,r=Math.sqrt(Math.random())*R*.85;const g=document.createElementNS(ns,'g');
    const x=cx+Math.cos(a)*r,y=cy+Math.sin(a)*r,rot=Math.random()*360;g.setAttribute('transform',`translate(${x} ${y}) rotate(${rot})`);
    g.innerHTML='<path d="M-11 1 Q0 -12 11 1 Q0 -4 -11 1Z" fill="#ac4e1d"/><circle cx="1.5" cy="-4" r="1.8" fill="#fff"/>';cells.appendChild(g);list.push({g,x,y,rot,life:1})}
  const ms=[];for(let i=0;i<9;i++){const c=document.createElementNS(ns,'g');c.innerHTML='<circle r="4" fill="#5a6b3a"/><circle r="8" fill="#5a6b3a" opacity=".18"/>';mol.appendChild(c);ms.push({c,a:Math.random()*6.28,r:R+20,v:.4+Math.random()*.5,t:null})}
  function frame(){
    for(const m of ms){
      if(!m.t||m.t.life<=0){const alive=list.filter(l=>l.life>0);m.t=alive[Math.random()*alive.length|0]||null}
      let tx=cx+Math.cos(m.a)*m.r,ty=cy+Math.sin(m.a)*m.r;
      if(m.t){m.x=(m.x??tx);m.y=(m.y??ty);const dx=m.t.x-m.x,dy=m.t.y-m.y,d=Math.hypot(dx,dy);if(d>1){m.x+=dx/d*m.v*1.6;m.y+=dy/d*m.v*1.6}if(d<8){m.t.life-=.012}}
      else{m.a+=.01;m.x=tx;m.y=ty}
      m.c.setAttribute('transform',`translate(${m.x} ${m.y})`);
    }
    for(const l of list){if(l.life<1&&l.life>0){l.g.setAttribute('opacity',Math.max(.15,l.life));}
      if(l.life<=0&&!l.dead){l.dead=1;l.g.setAttribute('opacity',.12);setTimeout(()=>{l.life=1;l.dead=0;l.g.setAttribute('opacity',1)},4000)}}
    if(!REDUCE)requestAnimationFrame(frame);
  }
  frame();
})();

/* ================= AXIS SIGNALS ================= */
(()=>{
  const g=$('#sigs'),ns='http://www.w3.org/2000/svg';
  [['vg','#4f7a74',2.2],['bl','#ac4e1d',3],['im','#c8861e',3.6]].forEach(([id,col,dur])=>{
    const d=$('#'+id).getAttribute('d');
    for(let i=0;i<3;i++){
      const c=document.createElementNS(ns,'circle');c.setAttribute('r',5);c.setAttribute('fill',col);c.setAttribute('filter','url(#glow)');
      const m=document.createElementNS(ns,'animateMotion');m.setAttribute('dur',dur+'s');m.setAttribute('repeatCount','indefinite');m.setAttribute('begin',(-i*dur/3).toFixed(2)+'s');m.setAttribute('path',d);
      c.appendChild(m);g.appendChild(c);
    }
  });
})();

/* ================= RISK LADDER ================= */
(()=>{
  const data=[
    ['Cooked grains & beans','Boiled through',4],
    ['Peeled fruit','Banana, orange, mango',5],
    ['Nuts & seeds','Dry, low moisture',8],
    ['Washed tree fruit','Apples, pears, grapes',13],
    ['Well-cooked meat','To safe temperature',18],
    ['Washed greens','Rinsed leaf by leaf',24],
    ['Unwashed greens & herbs','Soil, slugs, cat waste',50],
    ['Rare beef','Tapeworm cysts, toxoplasma',60],
    ['Raw sushi & ceviche','Anisakis, fish tapeworm',72],
    ['Undercooked pork','Trichinella, tapeworm',82],
    ['Undercooked wild game','Bear, boar, venison',91],
    ['Raw snails & slugs','Rat lungworm, goes to the brain',97]
  ];
  const box=$('#rows');
  box.innerHTML=data.map(([n,s,v])=>{const k=v<34?'var(--leaf)':v<67?'var(--amber)':'var(--magenta)';return `<div class="lrow"><div class="nm">${n}<small>${s}</small></div><div class="track"><span class="dot" style="--k:${k};left:${v}%" data-v="${v}"></span></div></div>`}).join('');
  if(!REDUCE){
    const dots=$$('#rows .dot');let done=false;
    // start from the left only once the ladder is near view, so the resting frame already shows true positions
    onScreen($('#ladder'),v=>{if(v&&!done){done=true;dots.forEach(d=>{d.style.transition='none';d.style.left='0%'});requestAnimationFrame(()=>requestAnimationFrame(()=>dots.forEach((d,i)=>{d.style.transition='';d.style.transitionDelay=(i*50)+'ms';d.style.left=d.dataset.v+'%'})))}});
  }
})();

/* ================= MEAT LENS ================= */
(()=>{
  const c=$('#lens'),x=c.getContext('2d');
  const sM=sprite(MG,96),sA=sprite(AM,96);
  const MEATS={
    pork:{bg:'#c97179',fib:['#e7a0a4','#b75d66','#f0bdb9'],fat:'rgba(252,238,230,.8)',kind:'trich',n:7,ang:-.18,
      title:'Pork',parasites:'<b>Trichinella spiralis</b>, a roundworm whose larvae coil inside muscle cells. <b>Taenia solium</b>, the pork tapeworm. <b>Toxoplasma gondii.</b>',
      hide:'Invisible to the eye. Trichinella larvae are under 1 mm long and sit in a capsule inside a muscle cell.',
      nerve:'Heavy trichinella infections can reach the heart and brain. Pork tapeworm eggs can grow into brain cysts, the leading preventable cause of epilepsy worldwide.',
      safe:'Cook whole cuts to <b>145°F (63°C)</b> and rest 3 minutes. Ground pork to <b>160°F (71°C)</b>.',
      note:'Trichinella in U.S. commercial pork is now rare. Risk is higher with home-raised pigs, wild boar, and pork from places without meat inspection.'},
    beef:{bg:'#8a2330',fib:['#b23b48','#6d1824','#c9525c'],fat:'rgba(240,226,210,.75)',kind:'cyst',n:6,ang:.12,
      title:'Beef',parasites:'<b>Taenia saginata</b>, the beef tapeworm, which can grow 4 to 10 meters long in the gut. <b>Toxoplasma gondii</b> in undercooked beef.',
      hide:'Tapeworm cysts look like small pale spots about the size of a grain of rice. Inspectors call infected beef "measly."',
      nerve:'Toxoplasma from undercooked meat forms cysts in the brain that can stay for life.',
      safe:'Cook steaks and roasts to <b>145°F (63°C)</b> and rest 3 minutes. Ground beef to <b>160°F (71°C)</b>.',
      note:'Rare and blue steaks, beef tartare and carpaccio skip the kill zone completely.'},
    fish:{bg:'#ee8e74',fib:['#ffc2ae','#e2735a','#ffd9cb'],fat:'rgba(255,246,238,.85)',kind:'anis',n:6,ang:0,flake:true,
      title:'Raw fish',parasites:'<b>Anisakis</b>, a roundworm whose larvae burrow into the stomach wall. <b>Diphyllobothrium</b>, the fish tapeworm, which can grow over 10 meters.',
      hide:'Anisakis larvae coil up like a watch spring, about 2 cm long, often in the belly flesh near the organs.',
      nerve:'The fish tapeworm steals vitamin B12, which nerves need to keep their insulation. A shortage causes numbness and tingling.',
      safe:'Cook to <b>145°F (63°C)</b>, or freeze at <b>−4°F (−20°C) for 7 days</b> before eating raw.',
      note:'Wild salmon and freshwater fish are the main sources of fish tapeworm. Lime juice in ceviche doesn\'t kill parasites.'},
    game:{bg:'#561419',fib:['#7d252d','#3d0c10','#94343b'],fat:'rgba(220,204,190,.6)',kind:'trich',n:9,ang:-.4,
      title:'Wild game',parasites:'<b>Trichinella</b>. Bear, wild boar and walrus are now the top U.S. sources. <b>Toxoplasma</b> in venison.',
      hide:'Invisible to the eye, and spread throughout the most-used muscles: tongue, jaw, diaphragm and legs.',
      nerve:'Heavy trichinella infections can cause inflammation of the brain and heart muscle.',
      safe:'Cook all wild game to <b>160°F (71°C)</b>.',
      note:'Freezing doesn\'t reliably kill the cold-resistant trichinella found in bears and other northern wildlife. Only cooking does.'}
  };
  let W,H,dpr,cur='pork',geo,base,rev,lx=0,ly=0,last=-1e9,found=0,vis=true,t=0,raf;
  function rng(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
  function makeGeo(m,seed){
    const R=rng(seed),M=MEATS[m];
    const fibers=Array.from({length:340},()=>({x:R()*1.2-.1,y:R()*1.2-.1,l:.1+R()*.3,w:.6+R()*2.4,c:R()*3|0,a:M.ang+(R()-.5)*.12,amp:(R()-.5)*.02}));
    const fats=Array.from({length:7},()=>({x:R(),y:R(),l:.2+R()*.5,w:4+R()*16,a:M.ang+(R()-.5)*.9,b:(R()-.5)*.25}));
    const paras=[];let tries=0;
    while(paras.length<M.n&&tries<500){tries++;const p={x:.08+R()*.84,y:.12+R()*.78,a:R()*6.28,s:.85+R()*.4,f:false};if(paras.every(q=>Math.hypot(q.x-p.x,(q.y-p.y)*.75)>.13))paras.push(p)}
    return{fibers,fats,paras};
  }
  function drawCoil(g,s,turns,col,lw){
    g.beginPath();
    for(let i=0;i<=120;i++){const u=i/120*Math.PI*2*turns,r=s*(1-i/120*.62);const px=Math.cos(u)*r,py=Math.sin(u)*r*.62;i?g.lineTo(px,py):g.moveTo(px,py)}
    g.strokeStyle=col;g.lineWidth=lw;g.lineCap='round';g.stroke();
  }
  function paint(g,mode){
    const M=MEATS[cur];const w=W,h=H;
    g.setTransform(dpr,0,0,dpr,0,0);
    if(mode==='base'){
      g.fillStyle=M.bg;g.fillRect(0,0,w,h);
      if(M.flake){for(let i=-2;i<16;i++){const x0=i*w/12;g.beginPath();g.moveTo(x0,0);g.quadraticCurveTo(x0+w*.06,h*.25,x0,h*.5);g.quadraticCurveTo(x0+w*.06,h*.75,x0,h);g.strokeStyle='rgba(255,246,238,.55)';g.lineWidth=3;g.stroke()}}
    }else{g.fillStyle='#03070c';g.fillRect(0,0,w,h)}
    for(const f of geo.fibers){
      const x0=f.x*w,y0=f.y*h,x1=x0+Math.cos(f.a)*f.l*w,y1=y0+Math.sin(f.a)*f.l*w;
      g.beginPath();g.moveTo(x0,y0);g.quadraticCurveTo((x0+x1)/2,(y0+y1)/2+f.amp*h,x1,y1);
      if(mode==='base'){g.strokeStyle=M.fib[f.c];g.globalAlpha=M.flake?.25:.42}else{g.strokeStyle=f.c===1?'#1b6f86':'#4f7a74';g.globalAlpha=f.c===1?.35:.16}
      g.lineWidth=f.w;g.stroke();
    }
    g.globalAlpha=1;
    if(!M.flake)for(const f of geo.fats){
      const x0=f.x*w,y0=f.y*h,x1=x0+Math.cos(f.a)*f.l*w,y1=y0+Math.sin(f.a)*f.l*w;
      g.beginPath();g.moveTo(x0,y0);g.quadraticCurveTo((x0+x1)/2+f.b*w,(y0+y1)/2-f.b*h,x1,y1);
      g.strokeStyle=mode==='base'?M.fat:'rgba(90,107,58,.12)';g.lineWidth=f.w;g.lineCap='round';g.stroke();
      g.strokeStyle=mode==='base'?M.fat:'rgba(90,107,58,.08)';g.lineWidth=f.w*.35;g.globalAlpha=.6;g.stroke();g.globalAlpha=1;
    }
    const S=Math.min(w,h)*.032;
    for(const p of geo.paras){
      g.save();g.translate(p.x*w,p.y*h);g.rotate(p.a);const s=S*p.s;
      if(mode==='base'){
        if(M.kind==='cyst'){g.globalAlpha=.32;g.fillStyle='#f6e8e0';g.beginPath();g.ellipse(0,0,s*.7,s*.45,0,0,6.28);g.fill()}
        if(M.kind==='anis'){g.globalAlpha=.35;drawCoil(g,s*.75,2.6,'#fff6ea',1.4)}
      }else{
        g.globalCompositeOperation='multiply';
        const sp=M.kind==='anis'?sA:sM;g.drawImage(sp,-s*3,-s*3,s*6,s*6);
        g.globalCompositeOperation='source-over';
        if(M.kind==='trich'){
          g.beginPath();g.ellipse(0,0,s*1.15,s*.62,0,0,6.28);g.strokeStyle='rgba(172,78,29,.85)';g.lineWidth=1.2;g.stroke();
          g.fillStyle='rgba(172,78,29,.12)';g.fill();
          drawCoil(g,s*.85,2.3,'#ffd1e3',1.6);
        }else if(M.kind==='cyst'){
          g.beginPath();g.ellipse(0,0,s*1.05,s*.72,0,0,6.28);g.fillStyle='rgba(172,78,29,.2)';g.fill();g.strokeStyle='#ac4e1d';g.lineWidth=1.3;g.stroke();
          g.beginPath();g.arc(s*.25,0,s*.28,0,6.28);g.fillStyle='#ffe3ee';g.fill();
          g.fillStyle='#ac4e1d';for(let k=0;k<6;k++){const a=k/6*6.28;g.beginPath();g.arc(s*.25+Math.cos(a)*s*.18,Math.sin(a)*s*.18,.9,0,6.28);g.fill()}
        }else{
          drawCoil(g,s*1.05,3,'#ffe2b0',2);
        }
      }
      g.restore();
    }
    g.globalAlpha=1;
    if(mode==='base'){
      const v=g.createRadialGradient(w*.5,h*.45,Math.min(w,h)*.2,w*.5,h*.5,Math.max(w,h)*.75);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,.55)');g.fillStyle=v;g.fillRect(0,0,w,h);
      const s=g.createLinearGradient(0,0,w,h);s.addColorStop(0,'rgba(255,255,255,.10)');s.addColorStop(.4,'rgba(255,255,255,0)');g.fillStyle=s;g.fillRect(0,0,w,h);
    }
  }
  function setup(){
    dpr=Math.min(devicePixelRatio||1,2);W=c.clientWidth;H=c.clientHeight;if(!W||!H)return;
    c.width=W*dpr;c.height=H*dpr;
    base=document.createElement('canvas');rev=document.createElement('canvas');
    base.width=rev.width=W*dpr;base.height=rev.height=H*dpr;
    paint(base.getContext('2d'),'base');paint(rev.getContext('2d'),'rev');
    if(!lx){lx=W*.4;ly=H*.5}
  }
  function choose(m){
    cur=m;geo=makeGeo(m,{pork:7,beef:19,fish:33,game:51}[m]);found=0;
    $$('.tab').forEach(b=>b.setAttribute('aria-selected',b.dataset.m===m));
    const M=MEATS[m];
    $('#dossier').innerHTML=`<div class="tagrow"><span class="tag a">Carrier food</span></div><h4>${M.title}</h4><dl>
      <div><dt>What hides in it</dt><dd>${M.parasites}</dd></div>
      <div><dt>Can you see it?</dt><dd>${M.hide}</dd></div>
      <div><dt class="n">What it does to nerves</dt><dd>${M.nerve}</dd></div>
      <div><dt class="k">How to make it safe</dt><dd>${M.safe}</dd></div></dl>
      <p class="note">${M.note}</p>`;
    setup();updateFound();
  }
  function updateFound(){$('#found').textContent=found>=geo.paras.length?`All ${found} found`:`Found ${found} / ${geo.paras.length}`}
  const R=()=>Math.min(W,H)*.22,MAG=2;
  function draw(){
    if(!base)return;
    t++;
    if(performance.now()-last>2200){lx=W*(.5+.36*Math.sin(t*.011));ly=H*(.5+.3*Math.sin(t*.017+1))}
    const r=R();
    x.setTransform(1,0,0,1,0,0);x.drawImage(base,0,0);
    x.setTransform(dpr,0,0,dpr,0,0);
    // found markers
    for(const p of geo.paras){if(!p.f)continue;const px=p.x*W,py=p.y*H;x.beginPath();x.arc(px,py,10,0,6.28);x.strokeStyle='rgba(172,78,29,.95)';x.lineWidth=1.5;x.stroke();x.beginPath();x.arc(px,py,2.2,0,6.28);x.fillStyle='#ac4e1d';x.fill()}
    // check finds
    let changed=false;
    for(const p of geo.paras){if(!p.f&&Math.hypot(p.x*W-lx,p.y*H-ly)<r/MAG*.9){p.f=true;found++;changed=true}}
    if(changed)updateFound();
    // lens
    x.save();x.beginPath();x.arc(lx,ly,r,0,6.28);x.clip();
    const sw=2*r/MAG;x.drawImage(rev,(lx-sw/2)*dpr,(ly-sw/2)*dpr,sw*dpr,sw*dpr,lx-r,ly-r,2*r,2*r);
    // scan line
    const sy=ly-r+((t*2)%(2*r));const sg=x.createLinearGradient(0,sy-24,0,sy);sg.addColorStop(0,'rgba(79,122,116,0)');sg.addColorStop(1,'rgba(79,122,116,.22)');x.fillStyle=sg;x.fillRect(lx-r,sy-24,2*r,24);
    x.strokeStyle='rgba(79,122,116,.35)';x.lineWidth=1;x.beginPath();x.moveTo(lx-r,ly);x.lineTo(lx-8,ly);x.moveTo(lx+8,ly);x.lineTo(lx+r,ly);x.moveTo(lx,ly-r);x.lineTo(lx,ly-8);x.moveTo(lx,ly+8);x.lineTo(lx,ly+r);x.stroke();
    x.restore();
    // ring
    x.beginPath();x.arc(lx,ly,r,0,6.28);x.strokeStyle='rgba(0,0,0,.5)';x.lineWidth=8;x.stroke();
    x.strokeStyle='#4f7a74';x.lineWidth=1.6;x.stroke();
    x.save();x.translate(lx,ly);for(let i=0;i<48;i++){x.rotate(6.28/48);x.beginPath();x.moveTo(r+4,0);x.lineTo(r+(i%4===0?12:7),0);x.strokeStyle='rgba(79,122,116,.6)';x.lineWidth=1;x.stroke()}x.restore();
    if(!REDUCE&&vis)raf=requestAnimationFrame(draw);
  }
  function pt(e){const b=c.getBoundingClientRect();lx=Math.max(0,Math.min(W,e.clientX-b.left));ly=Math.max(0,Math.min(H,e.clientY-b.top));last=performance.now();if(REDUCE)draw()}
  c.addEventListener('pointermove',pt);c.addEventListener('pointerdown',e=>{pt(e);c.setPointerCapture&&c.setPointerCapture(e.pointerId)});
  $$('.tab').forEach(b=>b.addEventListener('click',()=>{choose(b.dataset.m);if(REDUCE)draw()}));
  $('.tabs').addEventListener('keydown',e=>{if(e.key!=='ArrowRight'&&e.key!=='ArrowLeft')return;const tabs=$$('.tab'),i=tabs.findIndex(b=>b.dataset.m===cur),n=tabs[(i+(e.key==='ArrowRight'?1:tabs.length-1))%tabs.length];n.focus();n.click()});
  let rt;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>{setup();if(REDUCE)draw()},150)});
  choose('pork');
  onScreen(c,v=>{const was=vis;vis=v;if(v&&!was&&!REDUCE)raf=requestAnimationFrame(draw)});
  requestAnimationFrame(draw);
})();


/* ================= REAL-LIFE FOOTAGE ================= */
/* ===== HOW TO ADD VIDEOS (each entry below has two blanks) =====
   youtube:"..."  paste a YouTube link (youtu.be/... or youtube.com/watch?v=...). It plays right in the pop-up.
   video:"..."    your own file, e.g. "videos/rat.mp4" (upload it to the videos folder). Your file wins if both are set.
   Leave both empty and the pop-up shows a "Watch" button that opens the link in a new tab. */
(()=>{
  const yt=q=>'https://www.youtube.com/results?search_query='+encodeURIComponent(q);
  const REAL={
    rat:{youtube:'',video:'',t:'Toxoplasma and the fearless rat',see:'Lab experiments where infected rats explore areas marked with cat urine instead of avoiding them, plus how the parasite cycles between rats and cats.',
      main:{u:yt('toxoplasma rat cat urine fear experiment'),l:'Watch on YouTube'},more:[['Read: Stanford study (ScienceDaily)','https://www.sciencedaily.com/releases/2011/08/110819141519.htm'],['Read: Science News','https://www.sciencenews.org/?p=32381']]},
    cricket:{youtube:'',video:'',t:'Hairworm leaves a cricket',see:'PBS Deep Look filmed a hairworm many times longer than its cricket host sliding out of the body once the cricket reaches water.',
      main:{u:'https://www.pbs.org/video/these-hairworms-eat-a-cricket-alive-and-control-its-mind-uwrojq',l:'Watch on PBS Deep Look'},more:[['KQED article + video','https://www.kqed.org/science/1937775/these-hairworms-eat-a-cricket-alive-and-control-its-mind'],['More footage on YouTube',yt('hairworm emerging from cricket water')]]},
    ant:{youtube:'',video:'',t:'Cordyceps takes over an ant',see:'BBC Planet Earth time-lapse with David Attenborough: an infected ant climbs, clamps onto a plant and a fungal stalk grows out of its head.',
      main:{u:'https://curious.science.org.au/video/killer-fungi',l:'Watch the BBC clip'},more:[['On YouTube',yt('Cordyceps attack of the killer fungi Planet Earth BBC')],['Read: EarthSky on zombie ants','https://earthsky.org/earth/zombie-ants/']]},
    brain:{youtube:'',video:'',t:'Tapeworm cysts in the human brain',see:'Brain scans showing pork tapeworm cysts, and real patient cases where seizures and headaches turned out to be cysts.',
      main:{u:'https://nutritionfacts.org/video/pork-tapeworms-on-the-brain/',l:'Watch on NutritionFacts'},more:[['UCLA Health case report','https://www.uclahealth.org/news/parasitic-tapeworms-cause-unusual-neurological-symptoms'],['More on YouTube',yt('neurocysticercosis brain cyst MRI explained')]]},
    pork:{youtube:'',video:'',t:'Trichinella larvae in pork muscle',see:'Meat inspectors press thin slices of muscle between glass and find larvae coiled inside the muscle fibers under the microscope.',
      main:{u:yt('trichinella spiralis larvae muscle microscope'),l:'Watch on YouTube'},more:[['How meat is tested (Microscope World)','https://www.microscopeworld.com/p-4451-using-microscopes-to-test-meat-for-the-presence-of-trichinella-threadworms.aspx'],['CDC image library','https://wwwn.cdc.gov/phil/Details.aspx?pid=5234']]},
    beef:{youtube:'',video:'',t:'Tapeworm cysts in beef ("beef measles")',see:'Small pale cysts spotted through the meat, the way inspectors find them at the slaughterhouse.',
      main:{u:yt('beef measles cysticercus bovis meat inspection'),l:'Watch on YouTube'},more:[['Oregon State Extension: meat measles','https://extension.oregonstate.edu/catalog/how-prevent-meat-measles-livestock']]},
    fish:{youtube:'',video:'',t:'Live worm in a salmon fillet',see:'A shopper films a live Anisakis worm wriggling out of a store-bought salmon fillet.',
      main:{u:'https://www.livescience.com/63096-salmon-fillet-live-worm.html',l:'Watch on Live Science'},more:[['NutritionFacts: allergenic fish worms','https://nutritionfacts.org/video/allergenic-fish-worms/'],['More on YouTube',yt('anisakis worm found in fish')]]},
    game:{youtube:'',video:'',t:'Trichinella in wild game',see:'Hunters and labs testing bear and wild boar meat, where trichinella is most common today.',
      main:{u:yt('trichinella bear meat wild game testing'),l:'Watch on YouTube'},more:[['CDC image library','https://wwwn.cdc.gov/phil/Details.aspx?pid=5234']]}
  };
  const d=$('#rl'),media=$('#rl-media');
  function open(key){
    if(key==='meat'){const sel=$('.tab[aria-selected="true"]');key=sel?sel.dataset.m:'pork'}
    const r=REAL[key];if(!r)return;
    $('#rl-h').textContent=r.t;$('#rl-see').textContent=r.see;
    const yid=(r.youtube||'').match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/);
    if(r.video){media.innerHTML='<video controls playsinline preload="metadata"></video>';media.firstChild.src=r.video}
    else if(yid){media.innerHTML=`<iframe src="https://www.youtube-nocookie.com/embed/${yid[1]}?rel=0&playsinline=1&modestbranding=1" title="${r.t}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen style="position:absolute;inset:0;width:100%;height:100%;border:0"></iframe>`}
    else{media.innerHTML=`<div class="grain"></div><a class="rl-play" href="${r.main.u}" target="_blank" rel="noopener"><div class="ring"></div><b>${r.main.l}</b><span>Opens in a new tab</span></a>`}
    $('#rl-links').innerHTML=r.more.map(([l,u])=>`<a href="${u}" target="_blank" rel="noopener">${l} ↗</a>`).join('');
    d.showModal();
  }
  function close(){const v=media.querySelector('video');if(v)v.pause();media.innerHTML='';d.close()}
  $$('.real').forEach(b=>b.addEventListener('click',()=>open(b.dataset.real)));
  $('.rl-x').addEventListener('click',close);
  d.addEventListener('click',e=>{if(e.target===d)close()});
  d.addEventListener('close',()=>{const v=media.querySelector('video');if(v)v.pause();if(media.querySelector('iframe'))media.innerHTML=''});
})();


/* ================= PARASITE DEFENSE GAME ================= */
(()=>{
  if(REDUCE)return;
  const layer=document.getElementById('pz'),hud=document.getElementById('pzhud'),btn=document.getElementById('pzbtn'),nEl=document.getElementById('pzn'),infEl=document.getElementById('pzinf'),tip=document.getElementById('pztip');
  if(!layer)return;
  let paused=false;try{paused=localStorage.getItem('pz-paused')==='1'}catch(e){}
  try{if(localStorage.getItem('pz-tip')==='1')tip.hidden=true}catch(e){}
  document.getElementById('pzok').addEventListener('click',()=>{tip.hidden=true;try{localStorage.setItem('pz-tip','1')}catch(e){}});
  const MAX=3,KINDS=['worm','toxo','worm','gia'];let cleared=0,list=[],next=performance.now()+3500,t=0;
  const SEL='main h2, main h3, main h4, main p, main li, .root-head h2, .root-head .lead, .top h1, .ticker, .ask';
  const BAD='.menu,.pz-hud,.pz-tip,#rcard,#qc,#qc-msg,#count,svg,.r-chips,.r-filter,dialog,.qc-cta,button,.tabs,.hud,.real';
  function setPaused(p){paused=p;btn.textContent=p?'Resume':'Pause';btn.setAttribute('aria-pressed',p);hud.classList.toggle('paused',p);
    try{localStorage.setItem('pz-paused',p?'1':'0')}catch(e){}
    if(p){list.slice().forEach(o=>fling(o,0,-1,true))}}
  btn.addEventListener('click',()=>setPaused(!paused));setPaused(paused);
  function targets(){return [...document.querySelectorAll(SEL)].filter(el=>{if(el.closest(BAD)||el.classList.contains('pz-inf')||el.dataset.pzT)return false;
    const r=el.getBoundingClientRect();return r.width>120&&r.height>14&&r.top>70&&r.bottom<innerHeight-40&&el.textContent.trim().length>12})}
  function spawn(near){
    const ts=targets();if(!ts.length)return;const el=ts[Math.random()*ts.length|0];el.dataset.pzT='1';
    const r=el.getBoundingClientRect();const off={x:Math.random()*Math.min(r.width,500),y:Math.min(r.height,24)*Math.random()};
    let x,y;if(near){x=near.x;y=near.y}else{const side=Math.random()*4|0;x=side===0?-40:side===1?innerWidth+40:Math.random()*innerWidth;y=side===2?-40:side===3?innerHeight+40:Math.random()*innerHeight;if(side<2)y=Math.random()*innerHeight;}
    const d=document.createElement('div');d.className='pzp';const c=document.createElement('canvas');c.width=c.height=116;d.appendChild(c);layer.appendChild(d);
    const o={d,c,g:c.getContext('2d'),x,y,el,off,kind:KINDS[Math.random()*KINDS.length|0],col:Math.random()<.7?'m':'a',sp:70+Math.random()*40,ph:Math.random()*6,ang:0,latched:false,lt:0,lvl:0,fly:null,born:performance.now()};
    bindDrag(o);list.push(o);
  }
  function infect(o){const el=o.el;if(el.classList.contains('pz-inf'))return;
    el.dataset.pzOrig=el.innerHTML;el.classList.add('pz-inf');el.dataset.l='1';
    const walk=n=>{[...n.childNodes].forEach(ch=>{if(ch.nodeType===3){const f=document.createDocumentFragment();for(const k of ch.textContent){if(k===' '||k==='\n'){f.appendChild(document.createTextNode(k));continue}const s=document.createElement('span');s.className='pzc';s.textContent=k;s.dataset.o=k;f.appendChild(s)}ch.replaceWith(f)}else if(ch.nodeType===1)walk(ch)})};
    walk(el);updInf();}
  const SWAP={a:'@4ɑα',e:'3ɘ€ε',i:'1!ìɪ',o:'0øσ°',s:'5$ʂ',t:'7†ţ',l:'1|ł',r:'ɾя',n:'ηñ',u:'μυ',c:'¢(',g:'9ɠ',b:'ß6',y:'¥ү',h:'ħ#',d:'ð∂',m:'ɱ',k:'ҡ',p:'ρþ',w:'ѡ'};
  const ZAL=['́','̀','̶','̴','͒','̕','̛'];
  function corrupt(el,n){const cs=el.querySelectorAll('.pzc:not(.j)');for(let i=0;i<n&&cs.length;i++){const s=cs[Math.random()*cs.length|0];const o=s.dataset.o,lo=o.toLowerCase(),r=Math.random();
      if(SWAP[lo]&&r<.45){const opts=SWAP[lo];s.textContent=opts[Math.random()*opts.length|0]}
      else if(r<.65)s.textContent=Math.random()<.5?o.toUpperCase():o.toLowerCase();
      else if(r<.82)s.textContent=o+ZAL[Math.random()*ZAL.length|0];
      else s.textContent=o+o;
      s.classList.add(Math.random()<.75?'j':'f');s.style.setProperty('--dx',(Math.random()*4-2).toFixed(1)+'px');s.style.setProperty('--dy',(Math.random()*4-2).toFixed(1)+'px');s.style.setProperty('--r',(Math.random()*16-8).toFixed(0)+'deg')}}
  function heal(el){if(!el)return;delete el.dataset.pzT;if(!el.classList.contains('pz-inf'))return;el.innerHTML=el.dataset.pzOrig;delete el.dataset.pzOrig;el.classList.remove('pz-inf');delete el.dataset.l;
    el.classList.add('pz-heal');setTimeout(()=>el.classList.remove('pz-heal'),900);updInf()}
  function updInf(){const n=document.querySelectorAll('.pz-inf').length;infEl.textContent=n+' infected'}
  function fling(o,vx,vy,quiet){if(o.fly)return;const s=Math.hypot(vx,vy);if(s<1){const a=Math.random()*6.28;vx=Math.cos(a);vy=Math.sin(a)}else{vx/=s;vy/=s}
    o.fly={vx:vx*1400,vy:vy*1400,t:0,spin:(Math.random()-.5)*20};o.d.style.pointerEvents='none';heal(o.el);
    if(!quiet){cleared++;nEl.textContent=cleared}}
  function bindDrag(o){let st=null,last=null;
    o.d.addEventListener('pointerdown',e=>{e.preventDefault();o.d.setPointerCapture(e.pointerId);st={x:e.clientX,y:e.clientY,t:performance.now()};last={x:e.clientX,y:e.clientY,t:st.t,vx:0,vy:0};o.held=true});
    o.d.addEventListener('pointermove',e=>{if(!st)return;const now=performance.now(),dt=Math.max(1,now-last.t);last={x:e.clientX,y:e.clientY,t:now,vx:(e.clientX-last.x)/dt,vy:(e.clientY-last.y)/dt};o.x=e.clientX;o.y=e.clientY});
    const up=()=>{if(!st)return;o.held=false;const sp=Math.hypot(last.vx,last.vy);fling(o,sp>.15?last.vx:0,sp>.15?last.vy:0);st=null};
    o.d.addEventListener('pointerup',up);o.d.addEventListener('pointercancel',up);
  }
  function draw(o){const g=o.g;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,116,116);
    if(o.kind==='worm'){ORG.worm(g,58,58,0,34,o.col,t*(o.latched?2.2:1),o.ph,1);ORG.worm(g,58,58,0,34,o.col,t*(o.latched?2.2:1),o.ph,.6)}
    else{if(o.kind==='gia')ORG.flagella(g,58,58,0,30,'c',t,1);const spr=o.kind==='toxo'?ORG.toxo(o.col):ORG.giardiaBody('c');g.save();g.translate(58,58);g.drawImage(spr,-44,-44,88,88);g.globalAlpha=.6;g.drawImage(spr,-44,-44,88,88);g.globalAlpha=1;g.restore()}}
  let lastT=performance.now();
  function frame(now){const dt=Math.min(.05,(now-lastT)/1000);lastT=now;t++;
    if(!paused&&!document.hidden&&now>next&&list.filter(o=>!o.fly).length<MAX){spawn();next=now+6000+Math.random()*5000}
    for(let i=list.length-1;i>=0;i--){const o=list[i];
      if(o.fly){o.fly.t+=dt;o.x+=o.fly.vx*dt;o.y+=o.fly.vy*dt;o.ang+=o.fly.spin*dt;o.d.style.opacity=Math.max(0,1-o.fly.t/.6);
        if(o.fly.t>.6){o.d.remove();list.splice(i,1);continue}}
      else if(!o.held){const r=o.el.getBoundingClientRect();const tx=r.left+o.off.x,ty=r.top+o.off.y;
        if(!o.el.isConnected){fling(o,0,-1,true);continue}
        if(!o.latched){const dx=tx-o.x,dy=ty-o.y,d=Math.hypot(dx,dy);const wob=Math.sin(now/300+o.ph)*.6;
          o.ang=Math.atan2(dy,dx)+wob*.3;const step=o.sp*dt;if(d<=step+2){o.latched=true;o.d.classList.add('latched');o.lt=now;infect(o)}else{o.x+=dx/d*step+Math.cos(o.ang+1.57)*wob*.8;o.y+=dy/d*step+Math.sin(o.ang+1.57)*wob*.8}}
        else{o.x=tx;o.y=ty;o.ang=Math.PI/2+Math.sin(now/200+o.ph)*.25;const lv=Math.min(4,1+Math.floor((now-o.lt)/2200));
          if(lv!==+o.el.dataset.l){o.el.dataset.l=lv}
          if(Math.random()<.12)corrupt(o.el,1+lv);
          if(now-o.lt>16000&&!o.spread&&list.filter(q=>!q.fly).length<MAX){o.spread=true;spawn({x:o.x,y:o.y})}}}
      o.d.style.transform=`translate(${o.x}px,${o.y}px) rotate(${o.ang}rad)`;draw(o)}
    requestAnimationFrame(frame)}
  requestAnimationFrame(frame);
})();


/* ================= FASTING SLIDER ================= */
(()=>{const tr=document.getElementById('fstrack');if(!tr)return;const cards=[...tr.children],dots=[...document.querySelectorAll('.fs-dot')],prev=document.getElementById('fsprev'),next=document.getElementById('fsnext');
  const step=()=>cards[0].getBoundingClientRect().width+14;
  const idx=()=>Math.round(tr.scrollLeft/step());
  function upd(){const i=idx();dots.forEach((d,j)=>d.classList.toggle('on',j===i));prev.disabled=tr.scrollLeft<4;next.disabled=tr.scrollLeft+tr.clientWidth>=tr.scrollWidth-4}
  const go=i=>tr.scrollTo({left:Math.max(0,i)*step()});
  prev.addEventListener('click',()=>go(idx()-1));next.addEventListener('click',()=>go(idx()+1));
  dots.forEach((d,j)=>d.addEventListener('click',()=>go(j)));
  tr.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();go(idx()+1)}if(e.key==='ArrowLeft'){e.preventDefault();go(idx()-1)}});
  tr.addEventListener('scroll',()=>requestAnimationFrame(upd),{passive:true});addEventListener('resize',upd);upd();
})();

/* ================= NAV + PROGRESS ================= */
(()=>{
  const bar=$('#progress'),links=$$('.menu a[href^="#"]');
  const secs=links.map(a=>$(a.getAttribute('href')));
  function upd(){
    const h=document.documentElement,max=h.scrollHeight-innerHeight;bar.style.width=(max>0?scrollY/max*100:0)+'%';
    let on=-1;secs.forEach((s,i)=>{if(s.getBoundingClientRect().top<innerHeight*.4)on=i});
    links.forEach((a,i)=>a.classList.toggle('on',i===on));
  }
  addEventListener('scroll',upd,{passive:true});upd();
})();

;

/* site menu: show the menu row under the logo once scrolling starts */
(()=>{const m=document.getElementById('menu');if(!m)return;const ul=m.querySelector('ul');let on=false;
  const upd=()=>{const y=scrollY;if(!on&&y>40){on=true;document.body.classList.add('scrolled')}else if(on&&y<8){on=false;document.body.classList.remove('scrolled')}
    const a=m.querySelector('a.on');if(a&&a!==upd.last){upd.last=a;ul.scrollTo({left:a.offsetLeft-ul.clientWidth/2+a.clientWidth/2,behavior:'smooth'})}};
  addEventListener('scroll',upd,{passive:true});upd();
  m.addEventListener('focusin',()=>document.body.classList.add('scrolled'));
  const pg=document.body.dataset.page;if(pg){const a=m.querySelector(`[data-page="${pg}"]`);if(a)a.classList.add('on')}
})();

;

/* real stories: filter + click-to-load YouTube */
(()=>{const root=document.getElementById('stories');if(!root)return;
  const chips=[...root.querySelectorAll('.vchip')],cards=[...root.querySelectorAll('.vc')];
  chips.forEach(c=>c.addEventListener('click',()=>{chips.forEach(x=>{x.classList.toggle('on',x===c);x.setAttribute('aria-pressed',x===c)});
    cards.forEach(k=>k.hidden=!(c.dataset.g==='all'||k.dataset.g===c.dataset.g))}));
  root.addEventListener('click',e=>{const b=e.target.closest('.vthumb');if(!b)return;
    const f=document.createElement('iframe');f.src='https://www.youtube-nocookie.com/embed/'+b.dataset.yt+'?autoplay=1&rel=0';
    f.title=b.getAttribute('aria-label');f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';f.allowFullscreen=true;f.loading='lazy';
    b.replaceWith(f)});
})();

;

/* binders: circulation animation */
(()=>{const cv=document.getElementById('bdcan');if(!cv)return;const ctx=cv.getContext('2d');
  const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
  let W=0,H=0,stacked=false,lanes=[],t0=0,running=false,raf=0,simT=0;
  const DPR=Math.min(2,devicePixelRatio||1);
  function size(){const w=cv.clientWidth||600;stacked=w<640;W=w;H=stacked?Math.round(w*1.25):Math.round(w*.46);
    cv.width=W*DPR;cv.height=H*DPR;cv.style.height=H+'px';ctx.setTransform(DPR,0,0,DPR,0,0);
    const lw=stacked?W:W/2,lh=stacked?H/2:H;
    lanes.forEach((L,i)=>{L.x=stacked?0:i*lw;L.y=stacked?i*lh:0;L.w=lw;L.h=lh})}
  function P(L,u,v){return [L.x+u*L.w,L.y+v*L.h]}
  const VEIN=[[.30,.72],[.24,.54],[.26,.38],[.40,.28],[.52,.26]];
  const BILE=[[.68,.32],[.76,.42],[.78,.56],[.72,.72]];
  function along(path,s){const n=path.length-1;const f=Math.min(n-1e-6,s*n);const i=Math.floor(f),r=f-i;const a=path[i],b=path[i+1];return [a[0]+(b[0]-a[0])*r,a[1]+(b[1]-a[1])*r]}
  function rnd(a,b){return a+Math.random()*(b-a)}
  function gutV(u){return .80+Math.sin(u*9)*.025}
  function mk(bind){return {bind,dots:[],binders:[],worms:[0,1,2,3].map(k=>({u:.18+k*.18+rnd(-.03,.03),v:0,ph:rnd(0,6),alive:1,die:1.2+k*1.6})),load:0}}
  function reset(){lanes=[mk(false),mk(true)];for(let k=0;k<10;k++){const u=.08+k*.08;lanes[1].binders.push({u,v:gutV(u),n:0,vu:rnd(.035,.05)})}lanes.forEach(L=>L.worms.forEach(w=>w.v=gutV(w.u)));size();simT=0}
  function step(dt){simT+=dt;
    lanes.forEach(L=>{
      L.worms.forEach(w=>{if(simT>w.die&&w.alive>0){w.alive=Math.max(0,w.alive-dt*.18);
        if(Math.random()<dt*9&&L.dots.length<150)L.dots.push({st:'gut',u:w.u+rnd(-.02,.02),v:w.v+rnd(-.02,.02),s:0,vu:rnd(.01,.03)})}});
      if(L.bind&&Math.random()<dt*3&&L.binders.length<18){const u=rnd(.06,.5);L.binders.push({u,v:gutV(u),n:0,vu:rnd(.035,.05)})}
      L.binders.forEach(b=>{b.u+=b.vu*dt;b.v=gutV(b.u)+Math.sin(b.u*30)*.01});
      L.binders=L.binders.filter(b=>b.u<=.95);
      L.dots.forEach(d=>{
        if(d.st==='gut'){d.u+=d.vu*dt;d.v+=(gutV(d.u)-d.v)*dt*.8+rnd(-.02,.02)*dt;
          if(L.bind){for(const b of L.binders){const du=(b.u-d.u)*L.w,dv=(b.v-d.v)*L.h;if(du*du+dv*dv<900&&b.n<12){d.st='stuck';d.b=b;b.n++;d.ou=rnd(-.012,.012);d.ov=rnd(-.02,.02);break}}}
          if(d.st==='gut'&&d.u>.24&&d.u<.62&&Math.random()<dt*.55){d.st='vein';d.s=0}
          if(d.u>.95)d.st='gone'}
        else if(d.st==='vein'){d.s+=dt*.45;if(d.s>=1){d.st='liver';d.s=0;d.wait=rnd(.4,1.4)}}
        else if(d.st==='liver'){d.s+=dt;if(d.s>d.wait){d.st='bile';d.s=0}}
        else if(d.st==='bile'){d.s+=dt*.5;if(d.s>=1){d.st='gut';d.u=.70;d.v=gutV(.70);d.vu=rnd(-.03,.02)}}
        else if(d.st==='stuck'){if(!L.binders.includes(d.b))d.st='gone'}});
      L.dots=L.dots.filter(d=>d.st!=='gone');
      const circ=L.dots.filter(d=>d.st==='vein'||d.st==='liver'||d.st==='bile').length+L.dots.filter(d=>d.st==='gut').length*.2;
      L.load+=(Math.min(1,circ/40)-L.load)*Math.min(1,dt*1.5);
    })}
  function line(L,path,col,wid){ctx.beginPath();path.forEach((p,i)=>{const [x,y]=P(L,p[0],p[1]);i?ctx.lineTo(x,y):ctx.moveTo(x,y)});ctx.strokeStyle=col;ctx.lineWidth=wid;ctx.lineCap='round';ctx.lineJoin='round';ctx.stroke()}
  function feel(x){return x<.22?['Feels fine','#5a6b3a']:x<.45?['Foggy, tired','#c99a12']:x<.7?['Headache, nausea','#e07a22']:['Sick, wiped out','#ac4e1d']}
  function draw(){ctx.clearRect(0,0,W,H);const s=Math.min(stacked?W:W/2,stacked?H/2:H)/440;
    lanes.forEach(L=>{
      ctx.save();ctx.beginPath();ctx.rect(L.x,L.y,L.w,L.h);ctx.clip();
      ctx.fillStyle=L.bind?'#eefaf2':'#fff6f8';ctx.fillRect(L.x+4,L.y+4,L.w-8,L.h-8);
      const gp=[];for(let u=.05;u<=.951;u+=.01)gp.push([u,gutV(u)]);
      line(L,gp,'#f3c9b8',Math.max(26,L.h*.13));line(L,gp,'#f9dfd4',Math.max(18,L.h*.09));
      line(L,VEIN,'#f2b3ad',9*s+4);line(L,VEIN,'#d9463b',3*s+1.5);
      line(L,BILE,'#d5e6b4',9*s+4);line(L,BILE,'#7fae2a',3*s+1.5);
      const [lx,ly]=P(L,.60,.26);ctx.beginPath();ctx.ellipse(lx,ly,L.w*.11,L.h*.085,-.2,0,7);ctx.fillStyle='#a0453b';ctx.fill();
      ctx.beginPath();ctx.ellipse(lx-L.w*.03,ly-L.h*.025,L.w*.05,L.h*.03,-.2,0,7);ctx.fillStyle='rgba(255,255,255,.18)';ctx.fill();
      ctx.font=`600 ${Math.max(10,11*s+3)}px Geist Mono,ui-monospace,monospace`;ctx.textAlign='center';
      const lab=(u,v,c,t)=>{const p=P(L,u,v);ctx.fillStyle=c;ctx.fillText(t,p[0],p[1])};
      lab(.60,.42,'#5f675b','LIVER');lab(.15,.48,'#d9463b','BLOOD');lab(.89,.56,'#6f9a22','BILE');lab(.12,.95,'#5f675b','GUT');lab(.91,.95,L.bind?'#1e9e4a':'#a39d8c','OUT →');
      L.worms.forEach(w=>{if(w.alive<=0)return;const [x,y]=P(L,w.u,w.v);ctx.globalAlpha=w.alive;ctx.beginPath();
        for(let k=0;k<=10;k++){const xx=x+(k-5)*5*s+(k-5)*.6,yy=y+Math.sin(k*.9+simT*3+w.ph)*(4*s+1);k?ctx.lineTo(xx,yy):ctx.moveTo(xx,yy)}
        ctx.strokeStyle='#e88aa9';ctx.lineWidth=5*s+1.5;ctx.stroke();ctx.globalAlpha=1});
      L.binders.forEach(b=>{const [x,y]=P(L,b.u,b.v);const r=10*s+5;ctx.beginPath();for(let k=0;k<9;k++){const a=k/9*6.283,rr=r*(.82+.18*Math.sin(k*2.3));ctx.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr)}ctx.closePath();ctx.fillStyle='#2b2f36';ctx.fill();
        ctx.fillStyle='#14171c';[[-.35,-.2],[.3,.1],[-.05,.38]].forEach(o=>{ctx.beginPath();ctx.arc(x+o[0]*r,y+o[1]*r,r*.17,0,7);ctx.fill()})});
      ctx.fillStyle='#ac4e1d';const dr=3.2*s+1.6;
      L.dots.forEach(d=>{let x,y;
        if(d.st==='gut'){[x,y]=P(L,d.u,d.v)}
        else if(d.st==='vein'){const a=along(VEIN,d.s);[x,y]=P(L,a[0],a[1])}
        else if(d.st==='liver'){[x,y]=P(L,.60+Math.cos(d.s*4+d.wait*9)*.05,.26+Math.sin(d.s*3+d.wait*7)*.035)}
        else if(d.st==='bile'){const a=along(BILE,d.s);[x,y]=P(L,a[0],a[1])}
        else{[x,y]=P(L,d.b.u+d.ou,d.b.v+d.ov)}
        ctx.beginPath();ctx.arc(x,y,dr,0,7);ctx.fill()});
      ctx.textAlign='left';ctx.font=`800 ${Math.max(14,15*s+5)}px Poppins,Helvetica Neue,Arial,sans-serif`;ctx.fillStyle='#2f3a2c';
      ctx.fillText(L.bind?'With binder':'Without binder',L.x+16,L.y+28);
      const mx=L.x+16,my=L.y+40,mw=Math.min(L.w*.36,170),mh=10;
      ctx.fillStyle='#ece3d0';ctx.fillRect(mx,my,mw,mh);const [fl,fc]=feel(L.load);ctx.fillStyle=fc;ctx.fillRect(mx,my,mw*Math.min(1,L.load),mh);
      ctx.font=`500 ${Math.max(9,9*s+3)}px Geist Mono,ui-monospace,monospace`;ctx.fillStyle='#5f675b';ctx.fillText('TOXINS IN CIRCULATION',mx,my+mh+13);
      ctx.fillStyle=fc;ctx.font=`700 ${Math.max(12,12*s+3)}px Geist,system-ui,sans-serif`;ctx.fillText(fl,mx,my+mh+30);
      ctx.restore()});
    ctx.fillStyle='#e4dccb';if(stacked)ctx.fillRect(8,H/2-1,W-16,2);else ctx.fillRect(W/2-1,8,2,H-16)}
  function loop(t){if(!running)return;const dt=Math.min(.05,(t-(t0||t))/1000);t0=t;step(dt);if(simT>26)reset();draw();raf=requestAnimationFrame(loop)}
  function still(){for(let k=0;k<360;k++)step(1/30);draw()}
  reset();
  if(RM)still();
  else new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting&&!running){running=true;t0=0;raf=requestAnimationFrame(loop)}else if(!e.isIntersecting){running=false;cancelAnimationFrame(raf)}})},{threshold:.15}).observe(cv);
  document.getElementById('bdreplay').addEventListener('click',()=>{reset();if(RM)still();else draw()});
  new ResizeObserver(()=>{size();draw()}).observe(cv);
})();

/* binders: BAC-style simulator */
(()=>{const svg=document.getElementById('bdchart');if(!svg)return;
  let K=1,B=1;
  function model(k,b){const out=[];let L=0;const dt=.25;const kEff=b?1.0:.28;
    for(let t=0;t<=21.001;t+=dt){const R=k*.055*t*Math.exp(-t/2.4)*(t<14?1:Math.exp(-(t-14)));L+=(R-kEff*L)*dt;out.push([t,L])}return out}
  let SC=1;{const p=model(1,0).reduce((m,q)=>Math.max(m,q[1]),0);SC=.12/p}
  function feel(v){return v<.02?'You\'d feel about normal.':v<.05?'Like one drink: a bit tired and foggy.':v<.08?'Like a solid buzz: headache, brain fog, low energy.':v<.15?'Past the legal driving limit: nausea, aches, irritable, wiped out.':'Like being very drunk: flu-like and miserable. This is too fast.'}
  function draw(){const w=svg.clientWidth||600,h=svg.clientHeight||300;svg.setAttribute('viewBox',`0 0 ${w} ${h}`);
    const pl=40,pr=12,pt=12,pb=30,X=t=>pl+t/21*(w-pl-pr),YMAX=.2,Y=v=>pt+(1-Math.min(v,YMAX)/YMAX)*(h-pt-pb);
    const cur=model(K,B).map(([t,v])=>[t,v*SC]),alt=model(K,!B).map(([t,v])=>[t,v*SC]);
    const zones=[[0,.02,'#eaf6ef'],[.02,.05,'#fbf5e2'],[.05,.08,'#fdecdc'],[.08,.15,'#fde3e8'],[.15,.2,'#fbd3dd']];
    let s='';zones.forEach(([a,b,c])=>s+=`<rect x="${pl}" y="${Y(b)}" width="${w-pl-pr}" height="${Y(a)-Y(b)}" fill="${c}"/>`);
    [.02,.05,.08,.15].forEach(v=>{s+=`<line x1="${pl}" x2="${w-pr}" y1="${Y(v)}" y2="${Y(v)}" stroke="${v==.08?'#ac4e1d':'#d6cbb3'}" stroke-dasharray="${v==.08?'0':'3 4'}"/><text x="${pl-6}" y="${Y(v)+4}" text-anchor="end" font-size="11" fill="#5f675b" font-family="Geist Mono,monospace">${v.toFixed(2).replace(/^0/,'')}</text>`});
    s+=`<text x="${w-pr-4}" y="${Y(.08)-5}" text-anchor="end" font-size="10.5" fill="#ac4e1d" font-family="Geist Mono,monospace">LEGAL DRIVING LIMIT</text>`;
    [0,7,14,21].forEach(d=>s+=`<text x="${X(d)}" y="${h-10}" text-anchor="${d?d==21?'end':'middle':'start'}" font-size="11" fill="#5f675b" font-family="Geist Mono,monospace">Day ${d}</text>`);
    const pth=a=>a.map(([t,v],i)=>(i?'L':'M')+X(t).toFixed(1)+' '+Y(v).toFixed(1)).join('');
    s+=`<path d="${pth(alt)}" fill="none" stroke="#a39d8c" stroke-width="2" stroke-dasharray="5 5"/>`;
    s+=`<path d="${pth(cur)}" fill="none" stroke="${B?'#1e9e4a':'#ac4e1d'}" stroke-width="3.5" stroke-linejoin="round"/>`;
    const pk=cur.reduce((m,p)=>p[1]>m[1]?p:m),pa=alt.reduce((m,p)=>p[1]>m[1]?p:m);
    s+=`<circle cx="${X(pk[0])}" cy="${Y(pk[1])}" r="5" fill="${B?'#1e9e4a':'#ac4e1d'}"/>`;
    const lx=Math.min(X(pa[0])+10,w-pr-110);s+=`<text x="${lx}" y="${Math.max(pt+12,Y(pa[1])-8)}" font-size="11.5" fill="#5f675b" font-family="Geist,system-ui,sans-serif">${B?'without binder':'with binder'}</text>`;
    svg.innerHTML=s;
    const pe=document.getElementById('bdpeak');pe.textContent=pk[1].toFixed(2).replace(/^0/,'');
    pe.style.color=pk[1]>=.08?'#ac4e1d':pk[1]>=.05?'#c8861e':'#5a6b3a';
    document.getElementById('bdfeel').textContent='Peak "feels like" BAC. '+feel(pk[1])}
  document.querySelectorAll('#binders .seg').forEach(g=>g.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
    g.querySelectorAll('button').forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b)});
    if(b.dataset.k)K=+b.dataset.k;if(b.dataset.b)B=+b.dataset.b;draw()}));
  document.querySelectorAll('#binders .seg button').forEach(x=>x.setAttribute('aria-pressed',x.classList.contains('on')));
  new ResizeObserver(draw).observe(svg);draw();
})();
