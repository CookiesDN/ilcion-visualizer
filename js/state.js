/* js/state.js
 * Shared global state (loaded track, playback, rendering, colours).
 */

let D=null;

let rec=null,cancelRec=false,PR=[36,84],RW=1080,RH=1080,rendering=false,PK=new Float32Array(1),HZ=60,rafAvg=0,lastT=0,rc,rcx,rd,midi=null,titleStr='',ft,FF='ui-monospace,Menlo,Consolas,monospace';

let ac,buf,src,t0=0,rate=1,NS=1,DS=1,BEATS=4,DEN=4,UBL=.4,DT=.016,BASS=0,RUN=false,SMODE=4,CORR=0,HO=null,gain,an,anL,anR,WC,S=1,ST,BL,BAR,STEP,T0,TB,F=new Float32Array(4096).fill(-120),Td=new Float32Array(8192),Tl=new Float32Array(2048),Tr=new Float32Array(2048),lr=.5,lo=0,hi=0;

const C={};

let AR0='1:1',LAY={},ZI=10,zm=1,px=0,py=0,Z=1,zt,fz,VIS={};

let lastVid=null;

let CORNER={style:'round',v:.6};
