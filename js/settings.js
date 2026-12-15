/* js/settings.js
 * Font and colour settings.
 */

let cfg={f:0,c:PRE.Original.slice(),uf:null};

const save=()=>{try{localStorage.setItem('viz',JSON.stringify({f:cfg.f,c:cfg.c,fv:1}))}catch(e){}};

function paint(){KEYS.forEach((k,i)=>document.documentElement.style.setProperty('--'+k,cfg.c[i]));$('cl').querySelectorAll('input').forEach((el,i)=>el.value=cfg.c[i])}

function setFont(){FF=cfg.uf?'"UserFont",sans-serif':FONTS[cfg.f][1];document.documentElement.style.setProperty('--ff',FF);const gf=FONTS[cfg.f][2];
 if(!cfg.uf&&gf&&!document.getElementById('gf'+cfg.f)){const l=document.createElement('link');l.id='gf'+cfg.f;l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family='+gf+':wght@400;600&display=swap';document.head.appendChild(l)}}

$('fs').innerHTML=FONTS.map((f,i)=>`<option value="${i}">${f[0]}</option>`).join('');

$('cl').innerHTML=CN.map((n,i)=>`<label><input type="color" data-i="${i}">${n}</label>`).join('');

$('pre').innerHTML=Object.keys(PRE).map(k=>`<button class="g" data-p="${k}">${k.toUpperCase()}</button>`).join('');

/* palette changes glide from the current colours to the new ones (manual picks stay instant) */
const h2r=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),r2h=a=>'#'+a.map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0')).join('');
let palRaf=0;
function setPal(to,ms){
 cancelAnimationFrame(palRaf);to=to.slice();ms=ms??(matchMedia('(prefers-reduced-motion: reduce)').matches?0:550);
 try{localStorage.setItem('viz',JSON.stringify({f:cfg.f,c:to,fv:1}))}catch(e){}
 if(!ms){cfg.c=to;paint();return}
 const from=cfg.c.map(h2r),tgt=to.map(h2r),t0=performance.now();
 const step=now=>{const u=Math.min(1,(now-t0)/ms),k=u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2;
  if(u<1){cfg.c=from.map((f,i)=>r2h(f.map((v,j)=>v+(tgt[i][j]-v)*k)));paint();palRaf=requestAnimationFrame(step)}else{cfg.c=to;paint()}};
 palRaf=requestAnimationFrame(step)}

$('cl').oninput=e=>{cancelAnimationFrame(palRaf);cfg.c[+e.target.dataset.i]=e.target.value;paint();save()};

$('pre').onclick=e=>{const k=e.target.dataset.p;if(k)setPal(PRE[k])};

$('fs').onchange=()=>{cfg.f=+$('fs').value;cfg.uf=null;setFont();save()};

$('fu').onclick=()=>$('ff').click();

$('ff').onchange=async e=>{const f=e.target.files[0];if(!f)return;try{const ff=new FontFace('UserFont',await f.arrayBuffer());await ff.load();document.fonts.add(ff);cfg.uf=f.name;setFont();flash('FONT · '+f.name.toUpperCase())}catch(x){flash('COULD NOT LOAD FONT')}};

$('rs').onclick=()=>{CORNER={style:'round',v:.6};CLAST.round=CLAST.bevel=undefined;applyCorners();NS=DS=1;spdSync();cfg={f:0,c:cfg.c,uf:null};$('fs').value=0;setFont();setPal(PRE.Original)};

$('gr').onclick=()=>$('set').hidden=!$('set').hidden;

$('scl').onclick=()=>$('set').hidden=true;

try{const s=JSON.parse(localStorage.getItem('viz')||'null');if(s){cfg.f=s.fv?(s.f||0):(s.f?s.f+1:0);cfg.c=s.c||cfg.c}}catch(e){}

$('fs').value=cfg.f;

paint();

setFont();

/* settings window: drag it by its title bar; the window eases toward the pointer */
(()=>{const w=$('set'),h=w.querySelector('.sh');let tx=0,ty=0,cx=0,cy=0,raf=0,drag=null;
 const clamp=()=>{if(w.hidden)return;const r=w.getBoundingClientRect(),bx=r.left-cx,by=r.top-cy;
  tx=Math.max(6-bx,Math.min(tx,innerWidth-r.width-bx-6));ty=Math.max(6-by,Math.min(ty,innerHeight-r.height-by-6))};
 const loop=()=>{cx+=(tx-cx)*.2;cy+=(ty-cy)*.2;const done=!drag&&Math.abs(tx-cx)<.1&&Math.abs(ty-cy)<.1;if(done){cx=tx;cy=ty}
  w.style.transform=cx||cy?`translate(${cx}px,${cy}px)`:'';raf=done?0:requestAnimationFrame(loop)};
 const go=()=>{if(!raf)raf=requestAnimationFrame(loop)};
 h.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;drag={x:e.clientX-tx,y:e.clientY-ty};h.setPointerCapture(e.pointerId);w.classList.add('dragging');e.preventDefault();go()});
 h.addEventListener('pointermove',e=>{if(!drag)return;tx=e.clientX-drag.x;ty=e.clientY-drag.y;clamp()});
 const end=()=>{drag=null;w.classList.remove('dragging');go()};
 h.addEventListener('pointerup',end);h.addEventListener('pointercancel',end);
 addEventListener('resize',()=>{clamp();go()});
 new MutationObserver(()=>{if(!w.hidden){clamp();go()}}).observe(w,{attributes:true,attributeFilter:['hidden']})})();
