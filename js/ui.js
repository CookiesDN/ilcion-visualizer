/* js/ui.js
 * Loading overlay, toasts and Escape handling.
 */

function flash(m){$('ttl').textContent=m;clearTimeout(ft);ft=setTimeout(()=>$('ttl').textContent=titleStr,3500)}

function load(msg,f){$('ld').classList.remove('off');$('lt').textContent=msg;if(f!=null)$('lf').style.width=Math.round(f*100)+'%'}

function unload(){$('lf').style.width='100%';setTimeout(()=>$('ld').classList.add('off'),250)}

addEventListener('keydown',e=>{if(e.key==='Escape'){if(!$('rd').hidden)$('rd').hidden=true;else if(!$('set').hidden)$('set').hidden=true;else if(!$('tp').hidden)$('tp').hidden=true;else endRec(true)}});
