/* js/player.js
 * Playback, keyboard shortcuts and drag-and-drop.
 */

const pos=()=>Math.min(buf.duration,Math.max(0,(ac.currentTime-t0)*rate));

/* declicker: every pause / resume / seek fades over DK seconds instead of cutting the waveform mid-cycle */
const DK=.012;let srcG=null,dkT=0,dkP=false;

function pauseAudio(){
 if(!ac)return;clearTimeout(dkT);
 if(ac.state!=='running'){ac.suspend();return}
 const t=ac.currentTime,g=gain.gain;g.cancelScheduledValues(t);g.setValueAtTime(g.value,t);g.linearRampToValueAtTime(0,t+DK);
 dkP=true;dkT=setTimeout(()=>{dkP=false;ac.suspend()},DK*1000+15)}

function resumeAudio(){
 clearTimeout(dkT);dkP=false;
 const t=ac.currentTime,g=gain.gain;g.cancelScheduledValues(t);g.setValueAtTime(ac.state==='running'?g.value:0,t);g.linearRampToValueAtTime(1,t+DK);
 return ac.resume()}

function start(off){
 const t=ac.currentTime;
 if(src){const o=src,og=srcG;try{if(og){og.gain.cancelScheduledValues(t);og.gain.setValueAtTime(og.gain.value,t);og.gain.linearRampToValueAtTime(0,t+DK)}o.stop(t+DK+.005)}catch(e){}}
 src=ac.createBufferSource();src.buffer=buf;srcG=ac.createGain();srcG.gain.setValueAtTime(0,t);srcG.gain.linearRampToValueAtTime(1,t+DK);src.connect(srcG);srcG.connect(gain);
 src.playbackRate.value=rate;src.start(0,off);t0=t-off/rate}

const toggle=()=>{if(!buf)return;if(!src||pos()>=buf.duration-.05){start(0);resumeAudio()}else if(ac.state==='running'&&!dkP)pauseAudio();else resumeAudio()};

$('pl').onclick=toggle;

onkeydown=e=>{if(e.code==='Space'&&!/INPUT|SELECT|TEXTAREA|BUTTON/.test(e.target.tagName)&&!e.target.isContentEditable){e.preventDefault();toggle()}};

ondragover=e=>e.preventDefault();

ondrop=e=>{e.preventDefault();const fs=[...e.dataTransfer.files],isM=f=>/\.midi?$/i.test(f.name),au=fs.filter(f=>!isM(f)),md=fs.filter(isM);(au.length?imp(au):Promise.resolve()).then(()=>md.length&&midiLoad(md))};

$('st').onclick=e=>{if(!buf)return;const r=e.target.getBoundingClientRect(),n=WC[0].length*3;start(Math.max(0,Math.min(1,((e.clientX-r.left)/Z-LW)/n))*buf.duration);resumeAudio()};
