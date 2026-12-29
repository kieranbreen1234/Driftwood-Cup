const {lite,cut,plan,N0,DS}=require('./fit.js'),fs=require('fs');
const seed=+(process.argv[2]||1),secs=+(process.argv[3]||25),RHO=+(process.env.RHO||1),LEN=+(process.env.LEN||1590),RHOS=process.env.RHOS&&process.env.RHOS.split(',').map(Number);
let z=seed*7919+13;const rnd=()=>{z=(z*1103515245+12345)&0x7fffffff;return z/0x7fffffff},gs=()=>Math.sqrt(-2*Math.log(rnd()+1e-9))*Math.cos(6.2832*rnd());
const needH=[40,2,44,14,30,44,14,10,2,0,0,2,44,14,30,44,14,10,2,40],needL=[30,3,1,1,46,1,30,1,1,46,1,42,1,1,3,0,0,3,1,1,46,1,30,1,1,46,1,42,1,1,3,30];
const deg=x=>x*180/Math.PI;
// what the shape has to look like: start values, and how far each number may go
const S={t:{a:[80,60,96],x1:[6,-8,14],b:[0,-28,26],x2:[6,-8,14],c:[80,60,96],m:[+(process.env.M0||30),+(process.env.M1||8),+(process.env.M2||55)],d:[80,60,96],x3:[6,-8,14],e:[+(process.env.E0||-8),+(process.env.E1||-40),+(process.env.E2||22)],x4:[6,-8,14],f:[80,60,96]},
 l:[[110,85,150],[205,130,260],[138,100,210],[138,100,210],[165,100,260],[85,50,140],[85,50,140],[205,130,260],[138,100,210],[138,100,210],[170,100,260],[118,95,170]],
 ra:[28,22,30],rc:[28,22,30],rd:[28,22,30],rf:[28,22,30],Ra:[52,44,56],Rs:[52,44,56],Rd:[52,44,56],D:[36,32,42],qh:[46,38,56],ql:[34,27,44],zs:[52,46,66],zm:[40,32,50],
 z:[[[46,10,78],[62,50,120],[32,24,50]],[[26,8,52],[0,-30,30],[32,24,50]],[[40,10,72],[66,50,120],[32,24,50]],[[46,10,78],[62,50,120],[32,24,50]],[[26,6,52],[62,50,110],[30,20,50],[24,10,95]],[[40,10,72],[66,50,120],[32,24,50]]]};
const flat=o=>{const r=[];const go=x=>{if(Array.isArray(x)&&typeof x[0]==='number')r.push(x);else for(const k in x)go(x[k])};go(o);return r};const B=flat(S);
const unf=v=>{let i=0;const go=x=>{if(Array.isArray(x)&&typeof x[0]==='number')return v[i++];const o=Array.isArray(x)?[]:{};for(const k in x)o[k]=go(x[k]);return o};const o=go(S);const q=N0.reduce((a,n)=>a+o.t[n],0)-360;for(const n of['a','c','d','f'])o.t[n]-=q/4;return Object.assign(o,{R:+(process.env.RH||50),R2:100,r:+(process.env.RL||30),be:13,bl:10})};
const cost=(v,why)=>{const o=unf(v),P=plan(o),H=lite(P.HC),L=lite(P.LC);let c=0;const add=(n,x)=>{c+=x;if(why&&x>.5)why.push(n+' '+x.toFixed(1))};
 const sq=(x,k)=>x>0?x*x*k:0;
 needH.forEach((n,i)=>add('high '+i,sq(n-H.room[i],.05)));needL.forEach((n,i)=>add('low '+i,sq(n-L.room[i],.05)));
 // no two bends may overlap
 H.room.forEach((x,i)=>add('high overlap '+i,sq(1-x,1)));L.room.forEach((x,i)=>add('low overlap '+i,sq(1-x,1)));
 
 // bends on the high road that are long enough for one long drift, metres
 const LONG=+(process.env.LONG||78);add('long a',sq(LONG-H.arc[2],.02));add('long c',sq(LONG-H.arc[8],.02));add('long d',sq(LONG-H.arc[12],.02));add('long f',sq(LONG-H.arc[18],.02));
 // a loop that is not stretched out of its limits after closing
 P.l.forEach((x,i)=>{add('piece '+i,sq(S.l[i][1]-x,.02)+sq(x-S.l[i][2],.02))});
 for(let i=1;i<P.LC.length-1;i++)add('low corner '+i,sq(Math.abs(deg(L.t[i]))-92,.05));
 for(let i=1;i<P.HC.length-1;i++)add('high corner '+i,sq(Math.abs(deg(H.t[i]))-95,.02));
 // the big corners of the low road are worth a drift
 for(const i of[3,8,13,19,24,29])add('drift corner '+i,sq(58-Math.abs(deg(L.t[i])),.03));
 // equally long, piece by piece
 const mid=(q,i)=>q.at[i]+q.d[i]-q.arc[i]/2,inc=(q,i)=>q.at[i]+2*q.d[i]-q.arc[i]; // inc: where a corner would lie coming in
 const h=[0],l=[0],K=75,Y=(p,q,i,j)=>{h.push(inc(H,p)-(K-o.qh),H.at[q]+K-o.qh);l.push(inc(L,i)-(K-o.ql),L.at[j]+K-o.ql)};
 Y(3,4,5,6);Y(6,7,10,11);h.push(mid(H,10));l.push(mid(L,16));Y(13,14,21,22);Y(16,17,26,27);h.push(H.len);l.push(L.len);
 const be=(q,i)=>q.at[i-1]+q.d[i-1]+q.room[i-1],en=(q,i)=>q.at[i]+q.d[i],BT=+(process.env.BT||138);[[H,4,6,'h1'],[L,7,10,'l1'],[H,14,16,'h2'],[L,22,26,'l2']].forEach(([q,a,b,n])=>{const g=be(q,b)-en(q,a);add('between '+n+' '+g.toFixed(0),sq(BT-g,.04))});
 const X=(i,j)=>{const[a,b]=cut(P.HC,i,P.LC,j);add('cross '+i,sq(H.d[i]+2-a,.1)+sq(a-H.E[i]+H.d[i+1]+2,.1)+sq(L.d[j]-b,.1)+sq(b-L.E[j]+L.d[j+1],.1))};X(3,5);X(6,10);X(13,21);X(16,26);
 const part=h.slice(1).map((x,i)=>[x-h[i],l[i+1]-l[i]]);part.forEach((p,i)=>add('part '+i+' '+p.map(x=>x.toFixed(0)).join('/'),(p[1]-p[0]*(RHOS?RHOS[i]:RHO))**2*.05));
 // never closer than 28 m from one road's middle to the other's, away from the crossings
 const sd=(p,a,b)=>{const x=b[0]-a[0],y=b[1]-a[1],t=Math.max(0,Math.min(1,((p[0]-a[0])*x+(p[1]-a[1])*y)/(x*x+y*y)));return Math.hypot(p[0]-a[0]-x*t,p[1]-a[1]-y*t)};
 [[2,3,4],[4,7,8],[5,8,9],[7,12,13],[12,19,20],[14,23,24],[15,24,25],[17,28,29]].forEach(([i,...j])=>j.forEach(j=>add('close '+i+'/'+j,sq(28.5-sd(P.LC[j],P.HC[i],P.HC[i+1]),.2))));
 add('length',(H.len-LEN)**2*.004);
 // the far sides of the loop stay well apart
 const{V}=P;add('apart',sq(+(process.env.GAP||215)-(V.b[1]-V.e[1]),.02));
 const xs=P.HC.concat(P.LC).map(p=>p[0]),ys=P.HC.concat(P.LC).map(p=>p[1]),W=Math.max(...xs)-Math.min(...xs),Q=Math.max(...ys)-Math.min(...ys);add('tall '+Q.toFixed(0),sq(Q-+(process.env.TALL||400),.02));add('wide '+W.toFixed(0),sq(W-600,.02));
 const G=[0,h[1],h[3],h[5],h[6],h[8],LEN];[[1,220,262],[3,450,540],[5,770,850],[6,970,1070],[8,1220,1310]].map(([i,a,b])=>[i,a*LEN/1600,b*LEN/1600]).forEach(([i,a,b])=>add('gate at '+h[i].toFixed(0),sq(a-h[i],.01)+sq(h[i]-b,.01)));
 if(why)why.info={H,L,h,l,P,o,W,Q};return c===c?c:1e9};
const from=o=>{const r=[];const go=(x,y)=>{if(Array.isArray(x)&&typeof x[0]==='number'){r.push(typeof y==='number'?Math.max(x[1],Math.min(x[2],y)):x[0]);return}for(const k in x)go(x[k],y&&y[k])};go(S,o);return r};let best=process.env.INIT?from(JSON.parse(fs.readFileSync(process.env.INIT)).v):B.map(b=>b[0]),bc=cost(best);const t0=Date.now();let cur=best.slice(),cc=bc,n=0;
while(Date.now()-t0<secs*1000){const f=(Date.now()-t0)/(secs*1000),T=20*Math.pow(1-f,3)+.001,w=cur.slice();const m=1+Math.floor(rnd()*3);for(let k=0;k<m;k++){const i=Math.floor(rnd()*w.length),b=B[i];w[i]+=gs()*(b[2]-b[1])*(.25*(1-f)+.01);if(w[i]<b[1]||w[i]>b[2])w[i]=b[1]+rnd()*(b[2]-b[1])}
 const c=cost(w);n++;if(c<cc||rnd()<Math.exp((cc-c)/T)){cur=w;cc=c;if(c<bc){bc=c;best=w.slice()}}}
const why=[];cost(best,why);console.log('cuts',why.info.h.map(x=>x.toFixed(0)).join(' '),'size',why.info.W.toFixed(0)+'x'+why.info.Q.toFixed(0));console.log('seed',seed,'tries',n,'cost',bc.toFixed(1),why.join(' | '));console.log('  at a limit:',(()=>{const names=[];const go=(x,p)=>{if(Array.isArray(x)&&typeof x[0]==='number')names.push(p);else for(const k in x)go(x[k],p+'.'+k)};go(S,'');return best.map((v,i)=>[v,i]).filter(([v,i])=>v-B[i][1]<(B[i][2]-B[i][1])*.03||B[i][2]-v<(B[i][2]-B[i][1])*.03).map(([v,i])=>names[i]+'='+v.toFixed(0)).join(' ')})());fs.writeFileSync((fs.existsSync('/dev/null')?'':'')+'fit-'+seed+(process.env.TAG||'')+'.json',JSON.stringify({cost:bc,v:unf(best)}));
