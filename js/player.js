/* js/player.js
 * Playback, keyboard shortcuts and drag-and-drop.
 */

const pos=()=>Math.min(buf.duration,Math.max(0,(ac.currentTime-t0)*rate));

function start(off){if(src){try{src.stop()}catch(e){}}src=ac.createBufferSource();src.buffer=buf;src.connect(gain);src.playbackRate.value=rate;src.start(0,off);t0=ac.currentTime-off/rate}

const toggle=()=>{if(!buf)return;if(!src||pos()>=buf.duration-.05){start(0);ac.resume()}else if(ac.state==='running')ac.suspend();else ac.resume()};

$('pl').onclick=toggle;

onkeydown=e=>{if(e.code==='Space'&&!/INPUT|SELECT|TEXTAREA|BUTTON/.test(e.target.tagName)&&!e.target.isContentEditable){e.preventDefault();toggle()}};

ondragover=e=>e.preventDefault();

ondrop=e=>{e.preventDefault();const fs=[...e.dataTransfer.files],isM=f=>/\.midi?$/i.test(f.name),au=fs.filter(f=>!isM(f)),md=fs.filter(isM);(au.length?imp(au):Promise.resolve()).then(()=>md.length&&midiLoad(md))};

$('st').onclick=e=>{if(!buf)return;const r=e.target.getBoundingClientRect(),n=WC[0].length*3;start(Math.max(0,Math.min(1,((e.clientX-r.left)/Z-LW)/n))*buf.duration);ac.resume()};
