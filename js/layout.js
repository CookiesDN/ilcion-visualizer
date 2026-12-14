/* js/layout.js
 * 48-column layout engine and aspect-ratio morph.
 */

try{const s=JSON.parse(localStorage.getItem('vizlay')||'null');if(s){AR0=AR[s.ar]?s.ar:'1:1';LAY=s.LAY||{};if(s.v!==2)fixOverlaps()}}catch(e){}

const saveLay=()=>{try{localStorage.setItem('vizlay',JSON.stringify({ar:AR0,LAY,v:2}))}catch(e){}},
 getLay=()=>{const L=LAY[AR0]||(LAY[AR0]=JSON.parse(JSON.stringify(DEF[AR0])));if(!L.hd)L.hd=DEF[AR0].hd.slice();shareExtras(AR0,L);return L},
 geo=()=>{const[pw,ph]=AR[AR0],H0=1000*ph/pw,N=Math.round(48*ph/pw);return{H0,N,cw:1000/48,rh:H0/N}};

/* a module added (not part of the default layout) in one aspect ratio is carried into the others
   (unless it was removed there on purpose: L.x lists those). It goes into free space when there is
   some; otherwise a band is opened at the bottom and the other modules are compressed to make room. */
function rowsOf(a){return Math.round(48*AR[a][1]/AR[a][0])}

function shareExtras(ar,L){
 const x=L.x||[],Nt=rowsOf(ar),near=a=>Math.abs(AR[a][0]/AR[a][1]-AR[ar][0]/AR[ar][1]),miss=[];
 Object.keys(WT).forEach(id=>{if(L[id]||DEF[ar][id]||x.includes(id))return;
  const src=Object.keys(AR).filter(a=>a!==ar&&LAY[a]&&LAY[a][id]).sort((a,b)=>near(a)-near(b))[0];if(!src)return;
  const[sx,sy,sw,sh]=LAY[src][id],k=Nt/rowsOf(src);miss.push({id,x:sx,y:Math.round(sy*k),w:Math.max(6,Math.min(48,sw)),h:Math.max(3,Math.min(Nt,Math.round(sh*k)))})});
 if(!miss.length)return;
 const occ=Array.from({length:Nt},()=>new Array(48).fill(0)),mark=(r,v)=>{for(let j=r[1];j<Math.min(Nt,r[1]+r[3]);j++)for(let i=r[0];i<Math.min(48,r[0]+r[2]);i++)occ[j][i]=v};
 Object.keys(WT).forEach(id=>L[id]&&mark(L[id],1));
 const fits=(i,j,w,h)=>{if(i+w>48||j+h>Nt)return false;for(let b=j;b<j+h;b++)for(let a=i;a<i+w;a++)if(occ[b][a])return false;return true},left=[];
 miss.forEach(m=>{let done=false;
  for(const f of[1,.85,.7,.55]){const w=Math.max(6,Math.round(m.w*f)),h=Math.max(3,Math.round(m.h*f));let best=null;
   for(let j=0;j<=Nt-h;j++)for(let i=0;i<=48-w;i++)if(fits(i,j,w,h)){const d=Math.hypot(i-m.x,j-m.y);if(!best||d<best[0])best=[d,i,j,w,h]}
   if(best){L[m.id]=[best[1],best[2],best[3],best[4]];mark(L[m.id],1);done=true;break}}
  if(!done)left.push(m)});
 if(!left.length)return;
 const per=4,rows=Math.ceil(left.length/per),bh=Math.max(6,Math.min(Math.round(Nt*.3),Math.max(...left.map(m=>m.h)))),hd=L.hd?L.hd[3]:3,R=Nt-bh*rows;
 if(R<hd+6){left.forEach(m=>{L[m.id]=[Math.max(0,Math.min(48-m.w,m.x)),Math.max(0,Math.min(Nt-m.h,m.y)),m.w,m.h]});return}   // no room at all: fall back to overlapping
 const sc=(R-hd)/(Nt-hd),ed=v=>hd+Math.round((v-hd)*sc);
 Object.keys(WT).forEach(id=>{const r=L[id];if(!r||id==='hd')return;const y0=ed(r[1]),h=Math.max(3,ed(r[1]+r[3])-y0);L[id]=[r[0],Math.min(y0,R-h),r[2],h]});
 left.forEach((m,n)=>{const row=Math.floor(n/per),cols=Math.min(per,left.length-row*per),c=n%per,cw=Math.floor(48/cols),px=c*cw;L[m.id]=[px,R+row*bh,c===cols-1?48-px:cw,bh]})}

/* layouts saved before modules were carried across ratios can hold carried modules dropped on top of others: re-place those */
function fixOverlaps(){
 Object.keys(LAY).forEach(ar=>{const L=LAY[ar];if(!L||!AR[ar])return;
  Object.keys(WT).forEach(id=>{const r=L[id];if(!r||DEF[ar][id]||!Object.keys(LAY).some(o=>o!==ar&&LAY[o]&&LAY[o][id]))return;
   const ov=Object.keys(WT).reduce((t,o)=>{const q=L[o];if(o===id||!q)return t;const w=Math.min(r[0]+r[2],q[0]+q[2])-Math.max(r[0],q[0]),h=Math.min(r[1]+r[3],q[1]+q[3])-Math.max(r[1],q[1]);return t+(w>0&&h>0?w*h:0)},0);
   if(ov>.15*r[2]*r[3])delete L[id]})})}

function place(id){const{cw,rh}=geo(),r=getLay()[id],e=$('w_'+id);if(!r)return;e.style.left=r[0]*cw+'px';e.style.top=r[1]*rh+'px';e.style.width=r[2]*cw+'px';e.style.height=r[3]*rh+'px'}

function applyLayout(){const{H0}=geo(),L=getLay();$('sq').style.height=H0+'px';$('ar').value=AR0;Object.keys(WT).forEach(id=>{VIS[id]=!!L[id];$('w_'+id).classList.toggle('off',!L[id]);place(id)});stageFit();fit()}

const fitSoon=()=>{cancelAnimationFrame(fz);fz=requestAnimationFrame(fit)};

$('ar').onchange=()=>morphTo($('ar').value);

$('rl').onclick=()=>{LAY[AR0]=JSON.parse(JSON.stringify(DEF[AR0]));saveLay();applyLayout()};

$('adb').onclick=()=>{const L=getLay(),m=$('addm'),hid=Object.keys(WT).filter(id=>!L[id]);m.innerHTML=hid.length?hid.map(id=>`<button class="g" data-a="${id}">+ ${WT[id]}</button>`).join(''):'<span style="opacity:.6;padding:6px">ALL VISUALS ARE ON</span>';m.hidden=!m.hidden};

$('addm').onclick=e=>{const id=e.target.dataset.a;if(!id)return;const{N}=geo(),[w,h]=NEWSZ[id]||[16,10],L=getLay();L.x=(L.x||[]).filter(i=>i!==id);L[id]=[Math.max(0,(48-w)>>1),Math.max(0,(N-h)>>1),Math.min(48,w),Math.min(N,h)];$('w_'+id).style.zIndex=++ZI;saveLay();applyLayout();$('addm').hidden=true;document.body.classList.add('edit');$('ed').textContent='DONE'};

let mq=0;

function morphTo(nar){if(nar===AR0)return;cancelAnimationFrame(mq);if(HO!=null){HO=null;applyLayout()}
 const oG=geo(),oL=JSON.parse(JSON.stringify(getLay()));AR0=nar;saveLay();const nG=geo(),nL=getLay(),ids=Object.keys(WT),px=(L,G,id)=>L[id]?[L[id][0]*G.cw,L[id][1]*G.rh,L[id][2]*G.cw,L[id][3]*G.rh]:null,tm=performance.now(),DUR=560;
 $('ar').value=AR0;ids.forEach(id=>{const e=$('w_'+id);e.classList.remove('snapping');e.classList.toggle('off',!(oL[id]||nL[id]));VIS[id]=!!(oL[id]||nL[id])});
 const step=now=>{const u=Math.min(1,(now-tm)/DUR),k=u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2;HO=oG.H0+(nG.H0-oG.H0)*k;$('sq').style.height=HO+'px';
  ids.forEach(id=>{const e=$('w_'+id),a=px(oL,oG,id),b=px(nL,nG,id);let r,o=1;
   if(a&&b)r=a.map((v,i)=>v+(b[i]-v)*k);else if(b){const s=.6+.4*k;r=[b[0]+b[2]*(1-s)/2,b[1]+b[3]*(1-s)/2,b[2]*s,b[3]*s];o=k}else if(a){const s=1-.4*k;r=[a[0]+a[2]*(1-s)/2,a[1]+a[3]*(1-s)/2,a[2]*s,a[3]*s];o=1-k}else return;
   e.style.left=r[0]+'px';e.style.top=r[1]+'px';e.style.width=r[2]+'px';e.style.height=r[3]+'px';e.style.opacity=o});
  stageFit();if(u<1)mq=requestAnimationFrame(step);else{HO=null;ids.forEach(id=>$('w_'+id).style.opacity='');applyLayout()}};
 mq=requestAnimationFrame(step)}
