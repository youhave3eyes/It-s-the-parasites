
(()=>{const chips=[...document.querySelectorAll('.chip')],cards=[...document.querySelectorAll('.pf')],count=document.getElementById('count');
  chips.forEach(c=>c.addEventListener('click',()=>{chips.forEach(x=>x.classList.toggle('on',x===c));const f=c.dataset.f;let n=0;
    cards.forEach(k=>{const show=f==='all'||k.dataset.src.split(' ').includes(f);k.hidden=!show;if(show)n++});
    count.textContent=f==='all'?'Showing all '+n:'Showing '+n+' from '+c.textContent.toLowerCase()}));
  if(location.hash){const t=document.querySelector(location.hash+' details');if(t)t.open=true}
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
