/* js/heart.js
 * The heart icons pulse on every metronome beat while the track plays (stronger on the downbeat).
 */

const HT=[...document.querySelectorAll('.ht')],HB='drop-shadow(0 0 1px rgba(255,255,255,.55))';
let hbN=null,hbOn=false;

function heartTick(p,run){
 if(run!==hbOn){hbOn=run;document.body.classList.toggle('beat',run);if(!run)hbN=null}
 if(!run||!(BAR>0)||!(BEATS>0))return;
 const n=Math.floor((p-T0)/BAR*BEATS);if(n===hbN)return;hbN=n;
 const down=((n%BEATS)+BEATS)%BEATS===0,d=Math.max(140,Math.min(420,BAR/BEATS/rate*800)),s=down?1.5:1.3,g=down?'drop-shadow(0 0 6px #ff4d7d) drop-shadow(0 0 16px #ff4d7d)':'drop-shadow(0 0 4px #ff4d7d) drop-shadow(0 0 10px #ff4d7d)';
 HT.forEach(el=>el.animate([{transform:'scale(1)',filter:HB},{transform:'scale('+s+')',filter:g,offset:.18},{transform:'scale(1)',filter:HB}],{duration:d,easing:'ease-out'}))}
