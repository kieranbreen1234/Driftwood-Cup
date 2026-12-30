// the layers of the rock, from the top down: [where one ends, how far it sticks out]. They lie at the same height everywhere, so the ledges of one cliff go on in the next
const BANDS=[[60,0],[43,.5],[41,-.25],[34.6,.45],[33,-.3],[28.4,.55],[27.2,-.25],[23.2,.4],[22,-.3],[18.4,.5],[17.3,-.25],[13.6,.45],[12.7,-.3],[9.7,.35],[8.9,-.28],[6.6,.42],[5.8,-.2],[3.2,.3],[2.2,-.15],[-3,.35]];
// cuts the land out of a grid of squares. which: the area a spot belongs to, A.top: how high it is there. Squares that lie in two areas are cut along the line between them, and where one side is higher, a cliff with ledges goes down to the other.
// Every point has: where it is, which way it faces, k: [cliffs: how far along, flat parts: how far from the edge of the nearest road], [0 a cliff, 1 and up: the area + 1], how high above the foot, how much sun reaches it, and c: how open it is to the sky.
// hang: where a cliff ends in the air instead of on the ground, as over the mouth of a cave. skip: flat parts nobody sees. lid: a ceiling over them. sunny: from which height up a spot is in the sun
function carve(A,[X0,Z0,G,NX,NZ],{which=A.which,labels=null,cell=28,hang=()=>null,skip=()=>false,lid=null,sunny,open=()=>1,box=null}={}){const W1=NX+1,nv=W1*(NZ+1),lab=labels||new Uint8Array(nv).fill(NOLAND),P=[],Q=[],K=[],C=[],I={},ids=new Map(),cuts=new Map(),segs=[],cols=new Map();
 if(!labels)for(let j=0,v=0;j<=NZ;j++)for(let i=0;i<=NX;i++,v++)if(!box||box(X0+i*G,Z0+j*G))lab[v]=which(X0+i*G,Z0+j*G,v);
 const lit3=(x,y,z)=>sunny?sst(-1.6,1.6,y-sunny(x,z)):1,spot=(a,p,up=0)=>{const k=(p.id*32+a)*2+up;let n=ids.get(k);if(n===undefined){n=P.length/3;const y=up?lid(p.x,p.z,p.v):A.top(a,p.x,p.z,p.v);P.push(p.x,y,p.z);Q.push(0,0,0);K.push(up?0:Math.min(a<12?Math.max(-6,A.D):9,60),up?0:a+1,up?6:0,lit3(p.x,y,p.z));{const o=open(p.x,y,p.z,a,up);C.push(o[0]??o,o[1]||0,o[2]||0)};ids.set(k,n)}return n},
  tri=(L,a,b,c,down=false)=>{const ax=P[b*3]-P[a*3],ay=P[b*3+1]-P[a*3+1],az=P[b*3+2]-P[a*3+2],bx=P[c*3]-P[a*3],by=P[c*3+1]-P[a*3+1],bz=P[c*3+2]-P[a*3+2],nx=ay*bz-az*by,ny=az*bx-ax*bz,nz=ax*by-ay*bx,s=ny<0!==down?-1:1;if(Math.abs(nx)+Math.abs(ny)+Math.abs(nz)<1e-7)return;for(const i of[a,b,c]){Q[i*3]+=nx*s;Q[i*3+1]+=ny*s;Q[i*3+2]+=nz*s}s>0?L.push(a,b,c):L.push(a,c,b)},
  flat=(L,a,ps)=>{if(a===BED||a===NOLAND||a===INROCK||ps.length<3)return;for(let up=0;up<(lid?2:1);up++){const n=ps.map(p=>spot(a,p,up));if(!up&&skip(a,n.map(i=>K[i*4])))continue;for(let i=2;i<n.length;i++)tri(up?L.c:L.f,n[0],n[i-1],n[i],!!up)}},
  corner=v=>({id:v,x:X0+v%W1*G,z:Z0+(v/W1|0)*G,v,a:lab[v]}),
  // where between p and q the area of p ends
  cut=(id,p,q)=>{let c=cuts.get(id);if(c)return c;if(p.id>q.id)[p,q]=[q,p];let x0=p.x,z0=p.z,x1=q.x,z1=q.z;for(let i=0;i<6;i++){const x=(x0+x1)/2,z=(z0+z1)/2;if(which(x,z,p.v)===p.a){x0=x;z0=z}else{x1=x;z1=z}}c={id:nv+id,x:(x0+x1)/2,z:(z0+z1)/2,v:p.v};cuts.set(id,c);return c},
  // the line between areas a and b, from p to q. m: a point on the side of b
  edge=(a,b,p,q,m,L)=>{if(a===NOLAND||b===NOLAND)return;const pa=A.top(a,p.x,p.z,p.v),pb=A.top(b,p.x,p.z,p.v),qa=A.top(a,q.x,q.z,q.v),qb=A.top(b,q.x,q.z,q.v),up=pa+qa>pb+qb,hi=up?a:b,lo=up?b:a;if(Math.abs(pa-pb)+Math.abs(qa-qb)<.02)return;let nx=q.z-p.z,nz=p.x-q.x;if((nx*(m.x-p.x)+nz*(m.z-p.z)>0)!==up){nx=-nx;nz=-nz}
   const col=(o,T,B)=>{const k=o.id*1024+hi*32+lo;let c=cols.get(k);if(!c){const h=hang(hi,lo,o.x,o.z,o.v);A.look(o.x,o.z,o.v);const f=lo<12?A.B[lo]:9;if(h!=null)B=Math.min(T,h);cols.set(k,c={x:o.x,z:o.z,T:Math.max(T,B),B:Math.min(T,B),nx:0,nz:0,u:-1,to:[],room:h!=null?.25:lo<12?clamp(Math.min(f,A.D<f&&A.a!==hi?A.D:9)-.45,0,2.6):2.6,hi,lo,air:h!=null})}c.nx+=nx;c.nz+=nz;return c};const c0=col(p,up?pa:pb,up?pb:pa),c1=col(q,up?qa:qb,up?qb:qa);if(c0===c1)return;c0.to.push(c1);c1.to.push(c0);segs.push([c0,c1,L])},
  // one square or triangle: its corners in order, and the numbers of its sides
  piece=(L,c,e,J)=>{const n=c.length,x=[];let k=0;for(let i=0;i<n;i++){const p=c[i],q=c[(i+1)%n];x[i]=p.a!==q.a?(k++,cut(e[i],p,q)):null}if(!k)return flat(L,c[0].a,c);
   if(k===2){const a=c[0].a,b=c.find(p=>p.a!==a).a,A1=[],B1=[],X=[];for(let i=0;i<n;i++){(c[i].a===a?A1:B1).push(c[i]);if(x[i]){A1.push(x[i]);B1.push(x[i]);X.push(x[i])}}flat(L,a,A1);flat(L,b,B1);edge(a,b,X[0],X[1],c.find(p=>p.a===b),L);return}
   // three areas meet: a point in the middle where their lines come together
   const m={id:J,x:0,z:0,v:c[0].v};for(const p of x){m.x+=p.x/3;m.z+=p.z/3}for(let i=0;i<3;i++){flat(L,c[i].a,[c[i],x[i],m,x[(i+2)%3]]);edge(c[i].a,c[(i+1)%3].a,x[i],m,c[(i+1)%3],L)}};
 for(let J=0;J<NZ;J+=8)for(let I0=0;I0<NX;I0+=8){const go=(i0,j0,M)=>{if(i0>=NX||j0>=NZ)return;const key=(i0/cell|0)+(j0/cell|0)*64,L=I[key]||(I[key]={f:[],w:[],s:[],h:[],c:[]});
   if(M>2&&i0+M<=NX&&j0+M<=NZ){const a=lab[j0*W1+i0];let same=M<8||a>11;for(let j=0;j<=M&&same;j++)for(let i=0;i<=M;i++)if(lab[(j0+j)*W1+i0+i]!==a){same=false;break}
    if(same&&(a===BED||a===NOLAND||a===INROCK))return;
    if(same&&!lid){const c=corner((j0+M/2)*W1+i0+M/2),r=[];for(let i=0;i<M;i++)r.push(corner(j0*W1+i0+i));for(let i=0;i<M;i++)r.push(corner((j0+i)*W1+i0+M));for(let i=M;i>0;i--)r.push(corner((j0+M)*W1+i0+i));for(let i=M;i>0;i--)r.push(corner((j0+i)*W1+i0));const m=spot(a,c),n=r.map(p=>spot(a,p));if(skip(a,[...n,m].map(i=>K[i*4])))return;for(let i=0;i<n.length;i++)tri(L.f,m,n[i],n[(i+1)%n.length]);return}}
   if(M>4){for(const[p,q]of[[0,0],[4,0],[0,4],[4,4]])go(i0+p,j0+q,4);return}
   for(let j=j0;j<Math.min(j0+M,NZ);j++)for(let i=i0;i<Math.min(i0+M,NX);i++){const v=j*W1+i,c=[corner(v),corner(v+1),corner(v+W1+1),corner(v+W1)],e=[v*8,(v+1)*8+1,(v+W1)*8,v*8+1];let k=0;for(let s=0;s<4;s++)if(c[s].a!==c[(s+1)%4].a)k++;
    if(k<3)piece(L,c,e);else{const x=X0+(i+.5)*G,z=Z0+(j+.5)*G,m={id:nv*10+v,x,z,v,a:which(x,z,v)};for(let s=0;s<4;s++)piece(L,[c[s],c[(s+1)%4],m],[e[s],v*8+2+(s+1)%4,v*8+2+s],nv*11+v*4+s)}}};go(I0,J,8)}
 // the cliffs: first how far along each one a point lies, then its ledges
 for(const loop of[false,true])for(const c of cols.values())if(c.u<0&&(loop||c.to.length!==2)){let p=c,u=0;c.u=0;for(;;){const q=p.to.find(o=>o.u<0);if(!q)break;u+=Math.hypot(q.x-p.x,q.z-p.z);q.u=u;p=q}}
 const nb=BANDS.length;
 for(const c of cols.values()){const L=Math.hypot(c.nx,c.nz)||1,pin=c.to.length===2?1:0,H=c.T-c.B;c.nx/=L;c.nz/=L;const big=sst(1.2,5,H)*pin*(c.air?.4:1),tal=c.air?0:Math.min(H*.42,c.room*.72,(.5+2.1*vn(c.x*.07,c.z*.07+30))*sst(1.5,6,H))*pin,F=c.B+tal,y=c.y=[c.T],o=c.o=[0];let last=0;
  // each layer also has bays and buttresses of its own
  for(let j=1;j<nb;j++){const b=BANDS[j-1][0],a=BANDS[j][0],w=(BANDS[j][1]*(.45+1.1*vn(c.x*.10+j*3.7,c.z*.10))+(vn(c.x*.23+j*1.9,c.z*.23+j)-.5)*.95+(vn(c.x*.06+50,c.z*.06+20)-.5)*1.1)*big;if(a>=c.T){y.push(c.T,c.T);o.push(0,0)}else if(b<=F){y.push(F,F);o.push(last,last)}else{last=Math.min(w,c.room+.35);y.push(Math.min(b,c.T),Math.max(a,F));o.push(last,last)}}
  y.push(c.air?c.B:c.B-.25);o.push(c.air?0:last+tal*1.45);c.k=new Int32Array(y.length*2).fill(-1);c.h=sunny?sunny(c.x+c.nx*2,c.z+c.nz*2):-99;}
for(let i=0;i<3;i++){for(const c of cols.values()){let s=c.h*2,n=2;for(const o of c.to){s+=o.h;n++}c.g2=s/n}for(const c of cols.values())c.h=c.g2}
 const glowAt=(c,y)=>{const o=open(c.x+c.nx,y,c.z+c.nz,c.lo,0);C.push(o[0]??o,o[1]||0,o[2]||0)};
 const pt=(c,r,s)=>{let n=c.k[r*2+s];if(n<0){const i=r+s,y=c.y[i],o=c.o[i];n=c.k[r*2+s]=P.length/3;P.push(c.x+c.nx*o,y,c.z+c.nz*o);Q.push(c.nx*1e-3,0,c.nz*1e-3);K.push(c.u,0,y-c.B,sst(-2.2,2.2,y-c.h));glowAt(c,y)}return n},
  // one point of the plain cliff at row r. It keeps exactly to the edge of the ground above and to the foot, so there is no crack to see through
  far=(c,r)=>{const f=c.f||(c.f={});if(f[r]===undefined){const y=c.y[r],m=c.y.length;let o=c.o[r];if(r&&r<m-2){if(y>=c.T-.004)o=0;else for(let i=r-2;i<=r+2;i++)if(c.y[i]<c.T-.004)o=Math.min(o,c.o[i])}f[r]=P.length/3;P.push(c.x+c.nx*o,y,c.z+c.nz*o);Q.push(c.nx,0,c.nz);K.push(c.u,0,y-c.B,sst(-2.2,2.2,y-c.h));glowAt(c,y)}return f[r]},
  down=c=>{if(c.g===undefined){let o=0;for(let i=0;i<c.o.length-1;i++)o=Math.min(o,c.o[i]);o-=.05;c.g=P.length/3;for(const y of[c.T,c.air?c.B:c.B-.3]){P.push(c.x+c.nx*o,y,c.z+c.nz*o);Q.push(0,1,0);K.push(0,0,0,0);C.push(0,0,0)}}return c.g},
  quad=(p,q,L,a,b,c,d,flatly,add)=>{const f=(i,j,k)=>{const ax=P[j*3]-P[i*3],ay=P[j*3+1]-P[i*3+1],az=P[j*3+2]-P[i*3+2],bx=P[k*3]-P[i*3],by=P[k*3+1]-P[i*3+1],bz=P[k*3+2]-P[i*3+2];const x=ay*bz-az*by,y=az*bx-ax*bz,z=ax*by-ay*bx,e=Math.hypot(x,y,z);if(e<1e-6)return;
   // which side of it is outside: away from the rock, or up on a ledge that sticks out, or down under one that hangs over
   const g=(flatly===null?x*(p.nx+q.nx)+z*(p.nz+q.nz):y*flatly)<0?-1:1;if(add)for(const n of[i,j,k]){Q[n*3]+=x*g;Q[n*3+1]+=y*g;Q[n*3+2]+=z*g}g>0?L.push(i,j,k):L.push(i,k,j)};f(a,b,c);f(b,d,c)};
 for(const[p,q,L]of segs){const n=p.y.length;for(let r=0;r<n-1;r++){const tall=Math.abs(p.y[r]-p.y[r+1])>.004||Math.abs(q.y[r]-q.y[r+1])>.004;if(!tall&&Math.abs(p.o[r]-p.o[r+1])<.004&&Math.abs(q.o[r]-q.o[r+1])<.004)continue;quad(p,q,L.w,pt(p,r,0),pt(q,r,0),pt(p,r,1),pt(q,r,1),tall?null:p.o[r+1]+q.o[r+1]-p.o[r]-q.o[r],true)}
  // from far away, and for shadows: every third layer, without the ledges between them
  for(let r=0,e;r<n-2;r=e){e=Math.min(n-2,r+6);if(p.y[r]-p.y[e]<.004&&q.y[r]-q.y[e]<.004)continue;quad(p,q,L.s,far(p,r),far(q,r),far(p,e),far(q,e),null,false)}
  if(!p.air||!q.air)quad(p,q,L.s,pt(p,n-2,0),pt(q,n-2,0),pt(p,n-2,1),pt(q,n-2,1),null,false);const a=down(p),b=down(q);L.h.push(a,b,a+1,b,b+1,a+1)}
 const nn=new Int8Array(P.length/3*4);for(let i=0,j=0;i<Q.length;i+=3,j+=4){const e=127/(Math.hypot(Q[i],Q[i+1],Q[i+2])||1);nn[j]=Q[i]*e;nn[j+1]=Q[i+1]*e;nn[j+2]=Q[i+2]*e}
 return{P:new Float32Array(P),Q:nn,K:new Float32Array(K),C:colours(C),I,lab}}
const colours=C=>{const c=new Uint8Array(C.length/3*4);for(let i=0,j=0;i<C.length;i+=3,j+=4){c[j]=clamp(C[i],0,1)*255;c[j+1]=clamp(C[i+1],0,1)*255;c[j+2]=clamp(C[i+2],0,1)*255}return c};
// how high the sun has to climb over what stands in its way: for a spot, the height from which up it is lit. H: the land as rough heights on the grid, sun: where it stands
function horizon(H,[X0,Z0,G,NX,NZ],sun){const W1=NX+1,L=Math.hypot(sun.x,sun.z),dx=sun.x/L,dz=sun.z/L,k=sun.y/L,st=G*.9;return(x,z)=>{let m=-99;for(let i=1;i<34;i++){const d=i*st,u=(x+dx*d-X0)/G,v=(z+dz*d-Z0)/G,a=Math.floor(u),b=Math.floor(v);if(a<0||b<0||a>=NX||b>=NZ)break;const n=b*W1+a,e=u-a,f=v-b,h=(H[n]*(1-e)+H[n+1]*e)*(1-f)+(H[n+W1]*(1-e)+H[n+W1+1]*e)*f-d*k;if(h>m)m=h}return m}}
