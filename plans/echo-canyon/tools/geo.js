// tools to design roads as a drawing: everything in map view, x to the right, y up, headings in degrees (0 = right, 90 = up). Metres
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,t)=>a+(b-a)*t,sst=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)},rad=d=>d*Math.PI/180,wrapd=d=>((d%360)+540)%360-180;
// walk along straights and bends. moves: ['s',metres], ['l',degrees,radius], ['r',degrees,radius]. A mark: ['m',name]
function walk(p,moves,st=1){let{x,y,h}=p,len=0;const P=[{x,y,h,u:0}],marks={};const put=()=>P.push({x,y,h,u:len});
 for(const m of moves){if(m[0]==='m'){marks[m[1]]=len;continue}
  if(m[0]==='s'){const n=Math.max(1,Math.round(m[1]/st)),d=m[1]/n;for(let i=0;i<n;i++){x+=Math.cos(rad(h))*d;y+=Math.sin(rad(h))*d;len+=d;put()}}
  else{const s=m[0]==='l'?1:-1,L=rad(m[1])*m[2],n=Math.max(1,Math.round(L/st)),a=m[1]/n;for(let i=0;i<n;i++){const c=2*m[2]*Math.sin(rad(a)/2);h+=s*a/2;x+=Math.cos(rad(h))*c;y+=Math.sin(rad(h))*c;h+=s*a/2;len+=L/n;put()}}}
 return{P,end:{x,y,h},len,marks}}
// smooth like the game does (a soft blur over about 5 m), without moving the ends
function soften(P,w=5){const n=P.length,k=[];for(let j=-w*3;j<=w*3;j++)k.push([j,Math.exp(-j*j/(2*w*w))]);return P.map((p,i)=>{let x=0,y=0,t=0;const e=Math.min(1,Math.min(i,n-1-i)/(w*3));if(e<=0)return{...p};for(const[j,g]of k){const jj=Math.round(j*e),q=P[clamp(i+jj,0,n-1)];x+=q.x*g;y+=q.y*g;t+=g}return{x:x/t,y:y/t}})}
// spread n+1 points evenly
function even(P,n){const L=[0];for(let i=1;i<P.length;i++)L.push(L[i-1]+Math.hypot(P[i].x-P[i-1].x,P[i].y-P[i-1].y));const T=L[L.length-1],o=[];let j=0;for(let i=0;i<=n;i++){const d=i/n*T;while(j<L.length-2&&L[j+1]<d)j++;const u=(d-L[j])/(L[j+1]-L[j]||1);o.push({x:lerp(P[j].x,P[j+1].x,u),y:lerp(P[j].y,P[j+1].y,u)})}o.len=T;return o}
// headings and bend (1/radius, + is right) of an open or closed line
function dress(P,closed){const n=P.length,g=i=>closed?P[(i%n+n)%n]:P[clamp(i,0,n-1)];P.forEach((p,i)=>{const a=g(i-1),b=g(i+1),l=Math.hypot(b.x-a.x,b.y-a.y)||1;p.tx=(b.x-a.x)/l;p.ty=(b.y-a.y)/l;p.a=Math.atan2(p.ty,p.tx)*180/Math.PI});
 P.forEach((p,i)=>{const w=4,a=g(i-w),b=g(i+w);let L=0;for(let j=i-w;j<i+w;j++){const u=g(j),v=g(j+1);L+=Math.hypot(v.x-u.x,v.y-u.y)}p.k=L?-rad(wrapd(b.a-a.a))/L:0});return P}
// find the numbers v that make f(v) zero (a few unknowns, Newton with least squares)
function solve(f,v,o={}){const n=v.length;for(let it=0;it<(o.it||60);it++){const r=f(v),e=Math.hypot(...r);if(e<(o.tol||1e-4))return v;const J=v.map((q,i)=>{const w=v.slice(),d=1e-3;w[i]+=d;return f(w).map((x,j)=>(x-r[j])/d)});
  const A=[],B=[];for(let i=0;i<n;i++){A.push([]);for(let j=0;j<n;j++){let s=i===j?1e-9:0;for(let k=0;k<r.length;k++)s+=J[i][k]*J[j][k];A[i].push(s)}let s=0;for(let k=0;k<r.length;k++)s-=J[i][k]*r[k];B.push(s)}
  for(let i=0;i<n;i++){let p=i;for(let j=i+1;j<n;j++)if(Math.abs(A[j][i])>Math.abs(A[p][i]))p=j;[A[i],A[p]]=[A[p],A[i]];[B[i],B[p]]=[B[p],B[i]];for(let j=i+1;j<n;j++){const q=A[j][i]/A[i][i];for(let k=i;k<n;k++)A[j][k]-=q*A[i][k];B[j]-=q*B[i]}}
  const d=Array(n);for(let i=n-1;i>=0;i--){let s=B[i];for(let k=i+1;k<n;k++)s-=A[i][k]*d[k];d[i]=s/A[i][i]}
  const m=Math.max(...d.map(Math.abs)),q=Math.min(1,(o.max||30)/m);v=v.map((x,i)=>x+d[i]*q)}const r=f(v);if(Math.hypot(...r)>.05)console.log('  not solved, still off by',Math.hypot(...r).toFixed(2));return v}
module.exports={clamp,lerp,sst,rad,wrapd,walk,soften,even,dress,solve};
