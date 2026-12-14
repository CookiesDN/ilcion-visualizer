/* js/visuals/meters.js
 * Loudness bars and oscilloscope.
 */

const LB=[-90,-90,-90];

function dLb(p){const[x,w,h]=g('lb'),f=p*10,i=Math.min(D.lufs.length-1,Math.floor(f)),j=Math.min(D.lufs.length-1,i+1),fr=f-i,ip=a=>Math.max(-90,a[i]+(a[j]-a[i])*fr);
 [ip(D.lufs),ip(D.ilufs),ip(D.pk)].forEach((v,k)=>{LB[k]+=(v-LB[k])*(Math.abs(v-LB[k])>25?1:.14)});
 const rows=[['MOMENTARY',LB[0],'LUFS',C.pu],['INTEGRATED',LB[1],'LUFS',C.bl],['PEAK',LB[2],'dBFS',C.fg]];
 // the rows sit inside a module with rounded / beveled corners: inset them as the corner radius grows
 // (mitered = 4px inset, same as before)
 const ir=12*cornerK(),ix=Math.max(4,.5*ir+1),iy=4+.245*ir,gap=Math.max(4,8-(iy-4)*.4),bh=(h-2*iy-2*gap)/3,fs=Math.min(11,Math.max(8.5,bh+2.2)),lp=Math.max(8,12-(ix-4)*.2),bw=w-2*ix;
 rows.forEach(([n,v,u,c],k)=>{const y=iy+k*(bh+gap);rr(x,ix,y,bw,bh,10,C.mt);rr(x,ix,y,Math.max(bh,bw*Math.max(0,Math.min(1,(v+50)/50))),bh,10,c);
  x.font=fs+'px '+FF;x.fillStyle=c===C.fg?C.pn:C.fg;x.fillText(w<300?n.slice(0,3):n,ix+lp,y+bh/2+fs*.36);x.textAlign='right';x.fillText((v>-89?v.toFixed(1):'–')+(w<300?'':' '+u),w-ix-lp,y+bh/2+fs*.36);x.textAlign='left'})}

function dSc(){const[x,w,h]=g('sc');let s=0;while(s<2000&&!(Td[s]<0&&Td[s+1]>=0))s++;x.strokeStyle=C.pu;x.lineWidth=2;x.beginPath();
 for(let i=0;i<1024;i++){const X=i/1023*w,Y=h/2-Td[s+i]*h*.9;i?x.lineTo(X,Y):x.moveTo(X,Y)}x.stroke();tag(x,'SCOPE')}
