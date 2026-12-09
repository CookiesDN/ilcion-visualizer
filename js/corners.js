/* js/corners.js
 * Corner style (Mitered / Round / Beveled) and corner size. Drives the panels (CSS),
 * the canvas shapes (rr/rpath in utils.js) and the video export from one setting.
 */

const CMAX={mitered:1,round:1,bevel:.45};   // beveled corners are capped at 45%
const CLAST={};                             // last size used per style, restored when you switch back

try{const s=JSON.parse(localStorage.getItem('vizcorner')||'null');if(s&&CMAX[s.style]){CORNER.style=s.style;CORNER.v=Math.max(0,Math.min(CMAX[s.style],+s.v||0))}}catch(e){}

function applyCorners(){
  const sq=$('sq'),mitered=CORNER.style==='mitered',mx=CMAX[CORNER.style];
  CORNER.v=Math.min(CORNER.v,mx);
  const pr=mitered?0:CORNER.v*32,reach=CORNER.style==='bevel'?.8:.6;
  sq.style.setProperty('--pr',pr+'px');
  sq.style.setProperty('--ir',(mitered?0:12*cornerK())+'px');
  // panel padding grows with the corner size, so titles AND modules stay clear of the corners
  // (the modules shrink instead of the titles sliding over them)
  // titles sit over rounded modules: shift them in so they line up with where the curve visibly starts
  sq.style.setProperty('--tx',(mitered?0:6*cornerK())+'px');
  sq.style.setProperty('--ty',(mitered?0:3.24*cornerK())+'px');   // titles ride up a little
  sq.style.setProperty('--pp',Math.max(12,reach*pr+4)+'px');
  sq.classList.toggle('c-bevel',CORNER.style==='bevel');
  $('crv').max=Math.round(mx*100);
  $('crv').value=Math.round(CORNER.v*100);
  $('crv').disabled=mitered;
  $('crv').closest('.sl').classList.toggle('off',mitered);
  $('crvv').textContent=mitered?'N/A':Math.round(CORNER.v*100)+'%';
  document.querySelectorAll('.cbtn').forEach(b=>b.classList.toggle('on',b.dataset.s===CORNER.style));
  try{localStorage.setItem('vizcorner',JSON.stringify(CORNER))}catch(e){}
  if(typeof fit==='function')fit();   // re-size the canvases to the new padding
}

function setCornerStyle(s){
  CLAST[CORNER.style]=CORNER.v;
  CORNER.style=s;
  CORNER.v=Math.min(CLAST[s]??CORNER.v,CMAX[s]);
  applyCorners();
}

document.querySelectorAll('.cbtn').forEach(b=>b.onclick=()=>setCornerStyle(b.dataset.s));
$('crv').oninput=()=>{CORNER.v=+$('crv').value/100;applyCorners()};
applyCorners();
