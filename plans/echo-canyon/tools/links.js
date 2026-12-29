// the eight connecting roads: at each of the four crossings one from the high road to the low road and one the other way round, always on the outer side, away from the crossing
const {poly}=require('./poly.js'),{plan,lite}=require('./fit.js'),{even,dress,clamp,lerp,sst}=require('./geo.js');
const HALF=6,MID=8.6+HALF; // a lane is 12 m wide and starts right beside the road
// a point of a line at u metres, with its direction and the way to its right
const at=(q,u)=>{const P=q.P;let a=0,b=P.length-1;while(b-a>1){const m=a+b>>1;if(P[m].u<=u)a=m;else b=m}const A=P[a],B=P[b],l=B.u-A.u||1,t=(u-A.u)/l;const h=Math.atan2(B.y-A.y,B.x-A.x);return{x:lerp(A.x,B.x,t),y:lerp(A.y,B.y,t),h,rx:Math.sin(h),ry:-Math.cos(h)}};
const flat=(q,u)=>{const a=at(q,u-1.5),b=at(q,u+1.5);const h=Math.atan2(b.y-a.y,b.x-a.x),m=at(q,u);return{x:m.x,y:m.y,h,rx:Math.sin(h),ry:-Math.cos(h)}};
// where each road enters and leaves a crossing: corner numbers in the two lists
const X=[[3,4,5,6],[6,7,10,11],[13,14,21,22],[16,17,26,27]];
// which side the lane of each road is on: 1 right, -1 left
const SIDE=[[-1,1],[1,-1],[-1,1],[1,-1]];
function links(P,o={}){const H={...poly(P.HC),...{}},L={...poly(P.LC)},hl=lite(P.HC),ll=lite(P.LC),out=[];
 const begin=(q,i)=>q.at[i-1]+q.d[i-1]+q.room[i-1],end=(q,i)=>q.at[i]+q.d[i]; // where a corner's bend begins and ends
 const near=(q,x,y,u0,u1)=>{let m=1e9;for(const p of q.P)if(p.u>=u0&&p.u<=u1){const d=Math.hypot(p.x-x,p.y-y);if(d<m)m=d}return m};
 X.forEach(([hi,ho,li,lo],c)=>[[H,hl,hi,ho,L,ll,li,lo,SIDE[c][0],'down'],[L,ll,li,lo,H,hl,hi,ho,SIDE[c][1],'up']].forEach(([A,al,ai,ao,B,bl,bi,bo,side,way],w)=>{
  if(o.only&&o.only!==c+way)return;const adj=(o.adj&&o.adj[c+way])||[0,0],s0=begin(al,ai)+adj[0],s1=end(bl,bo)+adj[1],p=flat(A,s0),q=flat(B,s1),S=[p.x+p.rx*side*MID,p.y+p.ry*side*MID],E=[q.x+q.rx*side*MID,q.y+q.ry*side*MID];
  // a bendy band between the two ends that keeps its distance from both roads
  const D=Math.hypot(E[0]-S[0],E[1]-S[1]),n=Math.round(D/4),Q=[];for(let i=0;i<=n;i++){const t=i/n,h0=D*.5,a=2*t**3-3*t*t+1,b=t**3-2*t*t+t,c2=-2*t**3+3*t*t,d=t**3-t*t;Q.push([a*S[0]+b*D*Math.cos(p.h)+c2*E[0]+d*D*Math.cos(q.h),a*S[1]+b*D*Math.sin(p.h)+c2*E[1]+d*D*Math.sin(q.h)])}
  const step=D/n;const fix=()=>{Q[0]=S.slice();Q[n]=E.slice();const l0=Math.hypot(Q[2][0]-Q[0][0],Q[2][1]-Q[0][1])/2,l1=Math.hypot(Q[n][0]-Q[n-2][0],Q[n][1]-Q[n-2][1])/2;Q[1]=[S[0]+Math.cos(p.h)*l0,S[1]+Math.sin(p.h)*l0];Q[n-1]=[E[0]-Math.cos(q.h)*l1,E[1]-Math.sin(q.h)*l1]};
  const need=o.need||17.2,LA=[s0-10,s0+110],LB=[s1-110,s1+10];
  const bow=(o.bow&&o.bow[c+way])||0,big=(o.big&&o.big[c+way])||48,ch=Math.atan2(E[1]-S[1],E[0]-S[0]),nx=Math.sin(ch)*side,ny=-Math.cos(ch)*side,Cx=(S[0]+E[0])/2+nx*(bow-big),Cy=(S[1]+E[1])/2+ny*(bow-big);
  if(bow)for(let i=2;i<=n-2;i++){const t=Math.sin(Math.PI*i/n)**2;Q[i][0]+=nx*bow*t;Q[i][1]+=ny*bow*t}
  for(let it=0;it<(o.it||2500);it++){const F=Q.map(()=>[0,0]);
   for(let i=2;i<=n-2;i++)for(const k of[0,1])F[i][k]=-(Q[i-2][k]-4*Q[i-1][k]+6*Q[i][k]-4*Q[i+1][k]+Q[i+2][k])*.09;
   if(it%2===0)for(let i=2;i<=n-2;i++){const t=Math.min(i,n-i)*step,g=lerp(MID,need,clamp(t/14,0,1));for(const[q2,r]of[[A,LA],[B,LB]]){let m=1e9,mx=0,my=0;for(let j=0;j<q2.P.length;j+=2){const pp=q2.P[j];if(pp.u<r[0]||pp.u>r[1])continue;const d=Math.hypot(pp.x-Q[i][0],pp.y-Q[i][1]);if(d<m){m=d;mx=pp.x;my=pp.y}}if(m<g){const f=(g-m)*.35/m;F[i][0]+=(Q[i][0]-mx)*f;F[i][1]+=(Q[i][1]-my)*f}}}
   if(bow)for(let i=2;i<=n-2;i++){const dx=Q[i][0]-Cx,dy=Q[i][1]-Cy,d=Math.hypot(dx,dy);if(d<big){F[i][0]+=dx/d*(big-d)*.5;F[i][1]+=dy/d*(big-d)*.5}}
   for(let i=2;i<=n-2;i++){Q[i][0]+=F[i][0];Q[i][1]+=F[i][1]}
   // even spacing
   if(it%5===0){const u=[0];for(let i=1;i<=n;i++)u.push(u[i-1]+Math.hypot(Q[i][0]-Q[i-1][0],Q[i][1]-Q[i-1][1]));const T=u[n],R=[];let j=0;for(let i=0;i<=n;i++){const d=i/n*T;while(j<n-1&&u[j+1]<d)j++;const t=(d-u[j])/(u[j+1]-u[j]||1);R.push([lerp(Q[j][0],Q[j+1][0],t),lerp(Q[j][1],Q[j+1][1],t)])}for(let i=0;i<=n;i++)Q[i]=R[i]}
   fix()}
  let u=0;const K={P:Q.map(([x,y],i)=>{if(i)u+=Math.hypot(x-Q[i-1][0],y-Q[i-1][1]);return{x,y,u}})};K.len=u;
  // tightest bend, and the closest it comes to either road (middle to middle)
  let r=1e9,turn=0;for(let i=1;i<n;i++){const a=Q[i-1],b=Q[i],c3=Q[i+1],h1=Math.atan2(b[1]-a[1],b[0]-a[0]),h2=Math.atan2(c3[1]-b[1],c3[0]-b[0]),d=Math.atan2(Math.sin(h2-h1),Math.cos(h2-h1));turn+=d;r=Math.min(r,step/Math.max(1e-6,Math.abs(d)))}
  let gA=1e9,gB=1e9;for(let i=0;i<=n;i++){const t=Math.min(i,n-i)*step;if(t<14)continue;gA=Math.min(gA,near(A,Q[i][0],Q[i][1],...LA));gB=Math.min(gB,near(B,Q[i][0],Q[i][1],...LB))}
  out.push({c:c+1,way,side,from:s0,to:s1,A,B,K,len:K.len,r,turn:turn*180/Math.PI,gA,gB})}));
 return{H,L,hl,ll,links:out}}
module.exports={links,at,flat,MID,HALF,X,SIDE};
if(require.main===module){const fs=require('fs'),{svg}=require('./plot.js'),{atLen}=require('./br.js');const f=process.argv[2],P=plan(JSON.parse(fs.readFileSync(f)).v),R=links(P);
 // the same stretch by staying: from the lane's start to the place level with the end
 for(const k of R.links){const o=R.links.find(q=>q.c===k.c&&q.way!==k.way),stayA=o.to-k.from,stayB=k.to-o.from;console.log('crossing',k.c,k.way.padEnd(4),'side',k.side>0?'right':'left ','length',k.len.toFixed(0),'m | staying on the old road',stayA.toFixed(0),'the other road',stayB.toFixed(0),'| tightest bend',k.r.toFixed(0),'m, turns',k.turn.toFixed(0),'| nearest to old road',k.gA.toFixed(1),'new road',k.gB.toFixed(1),'| slope',(7.5/(k.len-16)*100).toFixed(1)+'%')}
 svg([{...R.H,c:'#e07b3a'},{...R.L,c:'#3a8fb0'},...R.links.map(k=>({P:k.K.P,len:k.len,c:k.way==='down'?'#7a3fb0':'#2f8f3a',w:12,o:.7}))],f.replace('.json','-links.html'),atLen,1.475)}
