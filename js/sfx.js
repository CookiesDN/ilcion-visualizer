/* js/sfx.js
 * UI sound effects: button hover / press, picking up and dropping modules, render finished.
 * Played through plain <audio> elements, never through the recorder's audio graph, and blocked
 * completely while a render is running.
 */

const SFX_VOL={hover:.35,press:.6,pick:.6,snap:.6,finish:.8};
const SFX={};

for(const n in SFX_VOL){const a=new Audio('assets/sfx/'+n+'.mp3');a.preload='auto';a.volume=SFX_VOL[n];SFX[n]=a}

function sfx(n){
 if(rec||rendering)return;                    // never during a render
 const a=SFX[n];if(!a)return;
 try{a.currentTime=0;const p=a.play();if(p&&p.catch)p.catch(()=>{})}catch(e){}
}

const sfxBtn=e=>{const b=e.target.closest&&e.target.closest('button');return b&&!b.disabled&&b.id!=='rgo'?b:null};   // CONFIRM&START begins a render: silent

document.addEventListener('pointerover',e=>{if(e.pointerType==='touch')return;const b=sfxBtn(e);if(b&&!b.contains(e.relatedTarget))sfx('hover')});
document.addEventListener('pointerdown',e=>{if(sfxBtn(e))sfx('press')},true);
