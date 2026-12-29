// find a braid that fits: both roads equally long piece by piece, room for every lane, and corners that fit
const {line,pt,meet}=require('./br.js'),{rad}=require('./geo.js');const DS=1.475;
// corners only: how much they turn, how much straight is left between them, and how far along the road each straight begins
function lite(C){const n=C.length,E=[],t=[],d=[],arc=[];for(let i=0;i<n-1;i++)E.push(Math.hypot(C[i+1][0]-C[i][0],C[i+1][1]-C[i][1]));t[0]=t[n-1]=d[0]=d[n-1]=arc[0]=arc[n-1]=0;
 for(let i=1;i<n-1;i++){const ax=(C[i][0]-C[i-1][0])/E[i-1],ay=(C[i][1]-C[i-1][1])/E[i-1],bx=(C[i+1][0]-C[i][0])/E[i],by=(C[i+1][1]-C[i][1])/E[i];t[i]=Math.atan2(ax*by-ay*bx,ax*bx+ay*by);d[i]=C[i][2]*Math.tan(Math.min(1.5,Math.abs(t[i])/2));arc[i]=Math.abs(t[i])*C[i][2]}
 const room=[],at=[0];let u=0;for(let i=0;i<n-1;i++){room.push(E[i]-d[i]-d[i+1]);at[i]=u-d[i];u+=room[i]+arc[i+1]}return{t,room,at,len:u,E,d,arc}}
// where the pieces i of A and j of B cross
function cut(A,i,B,j){const a=A[i],b=A[i+1],c=B[j],e=B[j+1],rx=b[0]-a[0],ry=b[1]-a[1],sx=e[0]-c[0],sy=e[1]-c[1],q=rx*sy-ry*sx,dx=c[0]-a[0],dy=c[1]-a[1];return[(dx*sy-dy*sx)/q*Math.hypot(rx,ry),(dx*ry-dy*rx)/q*Math.hypot(sx,sy)]}
const N0=['a','x1','b','x2','c','m','d','x3','e','x4','f'];
function plan(v){const D=v.D,h2=D/2,T=N0.map(n=>v.t[n]);
 // lengths: the smallest change that closes the loop
 let h=90;const dir=[];for(let i=0;i<=11;i++){dir.push([Math.cos(rad(h)),Math.sin(rad(h))]);if(i<11)h-=T[i]}
 const l=v.l.slice();for(let it=0;it<2;it++){let ex=0,ey=0,a=0,b=0,c=0;dir.forEach((q,i)=>{ex+=q[0]*l[i];ey+=q[1]*l[i];const w=v.w?v.w[i]:1;a+=q[0]*q[0]*w;b+=q[0]*q[1]*w;c+=q[1]*q[1]*w});const g=a*c-b*b,p=(c*ex-b*ey)/g,r=(a*ey-b*ex)/g;dir.forEach((q,i)=>{const w=v.w?v.w[i]:1;l[i]-=w*(p*q[0]+r*q[1])})}
 let p=[0,0];h=90;const V={},hi={},ho={};N0.forEach((n,i)=>{p=pt(line(p,h),l[i]);V[n]=p;hi[n]=h;h-=T[i];ho[n]=h});
 const off=(L,q)=>line([L.x,L.y],L.h,q),IN=(n,s)=>off(line(V[n],hi[n]),s*h2),OUT=(n,s)=>off(line(V[n],ho[n]),s*h2);
 const {R,R2,r,be,bl,zs,zm}=v;const s1=[0,zs],s0=[0,-zs],m0=pt(line(V.m,hi.m),-zm),m1=pt(line(V.m,ho.m),zm);
 const HC=[[0,0],[...s1,100],[...meet(line(s1,90+be),OUT('a',-1)),v.Ra||R],
  [...pt(IN('x1',-1),-v.qh),R],[...pt(OUT('x1',1),v.qh),R2],[...meet(OUT('x1',1),OUT('b',1)),120],[...pt(IN('x2',1),-v.qh),R2],[...pt(OUT('x2',-1),v.qh),R],
  [...meet(IN('c',-1),line(m0,hi.m-be)),v.Rs||R],[...m0,100],[...V.m,70],[...m1,100],[...meet(line(m1,ho.m+be),OUT('d',-1)),v.Rd||R],
  [...pt(IN('x3',-1),-v.qh),R],[...pt(OUT('x3',1),v.qh),R2],[...meet(OUT('x3',1),OUT('e',1)),R],[...pt(IN('x4',1),-v.qh),R2],[...pt(OUT('x4',-1),v.qh),R],
  [...meet(IN('f',-1),line(s0,90-be)),v.Rs||v.Ra||R],[...s0,100],[0,0]];
 // the low road: corners with a zigzag in every part. z: [how far to the side, how far along] for parts A to F
 const z=v.z,q=v.ql,bump=(L,d,s)=>pt(off(L,s),d),bent=(n,sd,d,s)=>{const k=Math.max(-1,Math.min(1,d/12))*.5+.5,a=bump(IN(n,sd),d,s),b=bump(OUT(n,sd),d,s),c=meet(IN(n,sd),OUT(n,sd));const cor=Math.hypot(c[0]-V[n][0],c[1]-V[n][1]);return[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k]};
 const LC=[[0,0],[...s1,80],[...meet(line(s1,90-bl),OUT('a',1)),v.ra||r],
  [...bump(IN('x1',1),-z[0][1]-z[0][2],z[0][0]),r],[...bump(IN('x1',1),-z[0][1],0),r],[...pt(IN('x1',1),-q),r],[...pt(OUT('x1',-1),q),r],
  [...bent('b',-1,z[1][1]-z[1][2],0),r],[...bent('b',-1,z[1][1],-z[1][0]),r],[...bent('b',-1,z[1][1]+z[1][2],0),r],
  [...pt(IN('x2',-1),-q),r],[...pt(OUT('x2',1),q),r],[...bump(OUT('x2',1),z[2][1],0),r],[...bump(OUT('x2',1),z[2][1]+z[2][2],z[2][0]),r],
  [...meet(IN('c',1),line(m0,hi.m+bl)),v.rc||r],[...m0,80],[...V.m,70],[...m1,80],[...meet(line(m1,ho.m-bl),OUT('d',1)),v.rd||r],
  [...bump(IN('x3',1),-z[3][1]-z[3][2],z[3][0]),r],[...bump(IN('x3',1),-z[3][1],0),r],[...pt(IN('x3',1),-q),r],[...pt(OUT('x3',-1),q),r],
  [...bump(OUT('x3',-1),z[4][1],0),r],[...bump(OUT('x3',-1),z[4][1]+z[4][2],-z[4][0]),r],[...bump(OUT('e',-1),z[4][3],0),r],
  [...pt(IN('x4',-1),-q),r],[...pt(OUT('x4',1),q),r],[...bump(OUT('x4',1),z[5][1],0),r],[...bump(OUT('x4',1),z[5][1]+z[5][2],z[5][0]),r],
  [...meet(IN('f',1),line(s0,90+bl)),v.rf||r],[...s0,80],[0,0]];
 return{V,hi,ho,l,HC,LC,IN,OUT,off,D,v}}
module.exports={lite,cut,plan,N0,DS};
// where the switch points lie along both roads, in metres: gates 75 m before a crossing, joins 75 m after it, and the middle of the middle meeting
module.exports.cuts=P=>{const o=P.v,H=lite(P.HC),L=lite(P.LC),mid=(q,i)=>q.at[i]+q.d[i]-q.arc[i]/2,inc=(q,i)=>q.at[i]+2*q.d[i]-q.arc[i],h=[0],l=[0],K=75,Y=(p,q,i,j)=>{h.push(inc(H,p)-(K-o.qh),H.at[q]+K-o.qh);l.push(inc(L,i)-(K-o.ql),L.at[j]+K-o.ql)};
 Y(3,4,5,6);Y(6,7,10,11);h.push(mid(H,10));l.push(mid(L,16));Y(13,14,21,22);Y(16,17,26,27);h.push(H.len);l.push(L.len);return{h,l,H,L}};
