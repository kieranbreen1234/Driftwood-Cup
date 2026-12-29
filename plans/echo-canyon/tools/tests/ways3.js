// the eight ways, relaxed between the two real roads. usage: node ways3.js [which] -> ways.json
const fs=require('fs');const file=process.argv[3]||'plan1.js';const G=require('./core')(undefined,fs.readFileSync(file,'utf8')+'\n'+fs.readFileSync('plan2.js','utf8'));
const P=G.ev('echoPlan()'),{A,B,n}=P,lerp=(a,b,t)=>a+(b-a)*t,clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const cum=q=>{const u=[0];q.forEach((p,i)=>{const b=q[(i+1)%n];u.push(u[i]+Math.hypot(b.x-p.x,b.z-p.z))});return u},uA=cum(A),uB=cum(B),step=(u,m)=>u.findIndex(v=>v>=m);
// [from road, side, leaves at metres of that road, joins at metres of the other, bow, big]
const W=JSON.parse(fs.readFileSync('want.json'));const HALF=6,MID=14.6;const out=[];
W.forEach(([a,side,m0,m1,bow=0,big=48],w)=>{if(process.argv[2]&&process.argv[2]!=='all'&&+process.argv[2]!==w)return;
 const q=a?B:A,r=a?A:B,T0=step(a?uB:uA,m0),T1=step(a?uA:uB,m1),p=q[T0],e=r[T1],S=[p.x+p.rx*side*MID,p.z+p.rz*side*MID],E=[e.x+e.rx*side*MID,e.z+e.rz*side*MID];
 const D=Math.hypot(E[0]-S[0],E[1]-S[1]),N=Math.round(D/4),Q=[];for(let i=0;i<=N;i++){const t=i/N,h0=2*t**3-3*t*t+1,b=t**3-2*t*t+t,c=-2*t**3+3*t*t,d=t**3-t*t;Q.push([h0*S[0]+b*D*p.tx+c*E[0]+d*D*e.tx,h0*S[1]+b*D*p.tz+c*E[1]+d*D*e.tz])}
 const st=D/N,fix=()=>{Q[0]=S.slice();Q[N]=E.slice();const l0=Math.hypot(Q[2][0]-Q[0][0],Q[2][1]-Q[0][1])/2,l1=Math.hypot(Q[N][0]-Q[N-2][0],Q[N][1]-Q[N-2][1])/2;Q[1]=[S[0]+p.tx*l0,S[1]+p.tz*l0];Q[N-1]=[E[0]-e.tx*l1,E[1]-e.tz*l1]};
 const need=17.2,ch=Math.atan2(E[1]-S[1],E[0]-S[0]),nx=-Math.sin(ch)*side,nz=Math.cos(ch)*side,Cx=(S[0]+E[0])/2+nx*(bow-big),Cz=(S[1]+E[1])/2+nz*(bow-big);
 if(bow)for(let i=2;i<=N-2;i++){const t=Math.sin(Math.PI*i/N)**2;Q[i][0]+=nx*bow*t;Q[i][1]+=nz*bow*t}
 const LA=[],LB=[];for(let i=T0-10;i<T1+10;i++){if(i<T0+75)LA.push(q[(i+n)%n]);if(i>T1-75)LB.push(r[(i+n)%n])}
 for(let it=0;it<6000;it++){const F=Q.map(()=>[0,0]);
  for(let i=2;i<=N-2;i++)for(const k of[0,1])F[i][k]=-(Q[i-2][k]-4*Q[i-1][k]+6*Q[i][k]-4*Q[i+1][k]+Q[i+2][k])*.09;
  if(it%2===0)for(let i=2;i<=N-2;i++){const t=Math.min(i,N-i)*st,g=lerp(MID,need,(x=>x*x*(3-2*x))(clamp(t/44,0,1)));for(const L of[LA,LB]){let m=1e9,o;for(const c of L){const d=(c.x-Q[i][0])**2+(c.z-Q[i][1])**2;if(d<m){m=d;o=c}}m=Math.sqrt(m);if(m<g){const f=(g-m)*.35/m;F[i][0]+=(Q[i][0]-o.x)*f;F[i][1]+=(Q[i][1]-o.z)*f}}}
  if(bow)for(let i=2;i<=N-2;i++){const dx=Q[i][0]-Cx,dz=Q[i][1]-Cz,d=Math.hypot(dx,dz);if(d<big){F[i][0]+=dx/d*(big-d)*.5;F[i][1]+=dz/d*(big-d)*.5}}
  for(let i=2;i<=N-2;i++){Q[i][0]+=F[i][0];Q[i][1]+=F[i][1]}
  if(it%5===0){const u=[0];for(let i=1;i<=N;i++)u.push(u[i-1]+Math.hypot(Q[i][0]-Q[i-1][0],Q[i][1]-Q[i-1][1]));const T=u[N],R=[];let j=0;for(let i=0;i<=N;i++){const d=i/N*T;while(j<N-1&&u[j+1]<d)j++;const t=(d-u[j])/(u[j+1]-u[j]||1);R.push([lerp(Q[j][0],Q[j+1][0],t),lerp(Q[j][1],Q[j+1][1],t)])}for(let i=0;i<=N;i++)Q[i]=R[i]}
  fix()}
 let len=0,rad=1e9;for(let i=1;i<=N;i++)len+=Math.hypot(Q[i][0]-Q[i-1][0],Q[i][1]-Q[i-1][1]);for(let i=1;i<N;i++){const h1=Math.atan2(Q[i][1]-Q[i-1][1],Q[i][0]-Q[i-1][0]),h2=Math.atan2(Q[i+1][1]-Q[i][1],Q[i+1][0]-Q[i][0]),d=Math.atan2(Math.sin(h2-h1),Math.cos(h2-h1));rad=Math.min(rad,len/N/Math.max(1e-6,Math.abs(d)))}
 const near=(L,x)=>Math.min(...L.map(c=>Math.hypot(c.x-x[0],c.z-x[1])));let gA=1e9,gB=1e9;for(let i=4;i<=N-4;i++){gA=Math.min(gA,near(LA,Q[i]));gB=Math.min(gB,near(LB,Q[i]))}
 if(process.env.SHOW){const r=[];for(let i=1;i<N;i++){const h1=Math.atan2(Q[i][1]-Q[i-1][1],Q[i][0]-Q[i-1][0]),h2=Math.atan2(Q[i+1][1]-Q[i][1],Q[i+1][0]-Q[i][0]),d=Math.atan2(Math.sin(h2-h1),Math.cos(h2-h1));r.push((d*57.3).toFixed(1))}console.error('  turns, degrees:',r.join(' '))}
 // points about 12 m apart, without the two ends
 const k=Math.round(len/12),o=[];for(let i=1;i<k;i++){const u=i/k*N,j=Math.floor(u),t=u-j;o.push([lerp(Q[j][0],Q[j+1][0],t),lerp(Q[j][1],Q[j+1][1],t)].map(v=>+v.toFixed(1)))}
 out.push([a,side,T0,T1,o]);
 const stay=(a?uB:uA),oth=(a?uA:uB);console.error(w,a?'up  ':'down',side<0?'left ':'right','steps',T0,'to',T1,'('+(T1-T0)+')','length',len.toFixed(1),'a step',(len/(T1-T0)).toFixed(3),'| tightest',rad.toFixed(0),'| nearest',gA.toFixed(1),gB.toFixed(1),'| the same steps on the road it leaves',(stay[T1]-stay[T0]).toFixed(0),'and joins',(oth[T1]-oth[T0]).toFixed(0))});
console.log(JSON.stringify(out));
