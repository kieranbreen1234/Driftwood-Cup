// where the ground is not simply the road: rope bridges (1), and caves (2), whose roofs are ground as well
const CAVES=[[868,912],[955,1000]],GONE=()=>[ROADS.twin.cross.map(s=>[s-15.5,s+15.5,1]),CAVES.map(q=>[...q,2]),,,[[369,425,1]],[[387,421,1]],,,[[946,990,2]],[[840,914,2]],[[1009,1049,1]]],ECHO={x:-393,z:-125,r:11},
 // a side stream: out of the outer wall, under one bridge, the low road and two more bridges, into the river
 STREAM=[[-488,126],[-474,106],[-459,84],[-451,66],[-447,50]];
// what is special about some places. which: areas of their own, flat: how much wider the ground beside the high road is, for people to stand on
const OWNLAND={which(x,z,D,a,B,S,l){
  if(S[10]>1010&&S[10]<1048&&l[0]>9.7&&l[0]<18.5+1.5*vn(x*.3,z*.3)&&B[1]>1)return BED;
  if(S[1]>380&&S[1]<412||S[5]>384&&S[5]<424){let b=1e3;for(let i=1;i<STREAM.length;i++){const[ax,az]=STREAM[i-1],ex=STREAM[i][0]-ax,ez=STREAM[i][1]-az,u=clamp(((x-ax)*ex+(z-az)*ez)/(ex*ex+ez*ez),0,1);b=Math.min(b,Math.hypot(x-ax-ex*u,z-az-ez*u))}if(b<5.6+2.2*vn(x*.12,z*.12+9))return BED}
  if(D<.25)return-1;if(S[8]>916&&S[8]<948&&B[8]>.9&&B[8]<3.4+3*vn(x*.11+3.1,z*.11)&&Math.abs(l[0])>14.5)return ROOF;
  if(S[11]>594&&S[11]<654&&B[11]>.25&&B[11]<6+3*vn(x*.2,z*.2)&&B[1]>1.2)return MESA1;if(D>1&&Math.hypot(x-ECHO.x,z-ECHO.z)<ECHO.r*(.82+.36*vn(x*.16+3,z*.16)))return SPIRE;return-1},
 flat(x,z,S,a){const s=((S[0]+N/2)%N+N)%N-N/2;return 9*sst(-34,-22,s)*(1-sst(34,48,s))}};
// how high the ground of each area is, roughly
const ROUGH=[];ROUGH[BED]=-1;ROUGH[MESA0]=3.6;ROUGH[MESA1]=14.8;ROUGH[MESA2]=26;ROUGH[MESA3]=37;ROUGH[WALL1]=16;ROUGH[WALL2]=27.3;ROUGH[WALL3]=40;ROUGH[PLAIN]=-26;ROUGH[ROOF]=14.2;ROUGH[SPIRE]=45;ROUGH[NOLAND]=-26;
// a road with its kerbs, as a strip that follows it: rd [metres to the right, metres along, where most karts drive, how worn it is], ed [how far inside its left and its right edge, and how wide the kerb is on each side], rk [0 red earth to 1 river sand, planks, colour of the kerbs, how dark it is]
const TINT=c=>c>9?2:leads(c),earth=c=>c>9?LINKS[c-2][0]:leads(c);
function laneG(c,a,b,o={}){onto(c);const L=LAY,line=wornLine(),v=[],rd=[],ed=[],rk=[],ix=[],free=(k,i)=>L.t[k][i]>=0&&Math.abs(L.b[k][i])<90&&L.iG[i]<.4,kw=k=>{const q=[];for(let i=0;i<N;i++)q.push(free(k,i)?0:.95);return i=>Math.min(q[(i+N-1)%N],q[i%N],q[(i+1)%N])},KL=kw(0),KR=kw(1),F=[0,.22,.5,.78,1],M=11;let r=0;
 for(let s=a;s<=b;s++,r++){const i=((s%N)+N)%N,el=L.own[0][i],er=Math.max(L.own[1][i],el+.02),g=high(s),kl=KL(i),kr=KR(i),wood=o.wood?o.wood(s):0,dark=o.dark?o.dark(s):1,put=(l,y)=>{const p=at(s,l);v.push(p.x,g+y,p.z);rd.push(l,s*DS,line.l[i],line.w[i]);ed.push(l-el,er-l,kl,kr);rk.push(o.sand??earth(c),wood,o.tint??TINT(c),dark)};
  put(el-kl,-.05);put(el-kl*.82,.08);put(el-kl*.18,.08);for(const f of F)put(lerp(el,er,f),.02);put(er+kr*.18,.08);put(er+kr*.82,.08);put(er+kr,-.05);
  if(r)for(let j=1;j<M;j++){const q=r*M+j;ix.push(q-1,q-M,q,q-M,q-1,q-M-1)}}
 const g=geoOf(v,null,null,ix);for(const[n,q]of[['rd',rd],['ed',ed],['rk',rk]])g.setAttribute(n,new T.Float32BufferAttribute(q,4));return g}
// cuts a long shape into pieces of n triangles, so the phone can skip the ones out of sight
function pieces(g,mat,n){const ix=g.index.array,p=g.attributes.position,out=[];for(let a=0;a<ix.length;a+=n*3){const q=new T.BufferGeometry(),c=new T.Box3(),k=ix.slice(a,a+n*3);q.attributes=g.attributes;q.setIndex(new T.BufferAttribute(k,1));for(const i of k)c.expandByPoint(t1.fromBufferAttribute(p,i));q.boundingBox=c;q.boundingSphere=c.getBoundingSphere(new T.Sphere());const m=new T.Mesh(q,mat);W.add(m);out.push(m)}return out}
function canyon(){seed=4409;const t0=performance.now(),grid=[-702,-300,3,268,184],[X0,Z0,G,NX,NZ]=grid,RL=roadLines(GONE()),A=areas(RL,grid,OWNLAND),W1=NX+1,sun=v3b.set(...TRK.sun.slice(2)).clone(),
 lab=new Uint8Array(W1*(NZ+1)),H=new Float32Array(lab.length);for(let j=0,v=0;j<=NZ;j++)for(let i=0;i<=NX;i++,v++){const a=lab[v]=A.which(X0+i*G,Z0+j*G,v);H[v]=a<12?RL[a].Y[Math.max(0,A.HI[a][v])]:ROUGH[a]}
 const sunny=horizon(H,grid,sun),
 // the front of a cave: the cliff over its mouth ends at the ceiling
 hang=(hi,lo,x,z,v)=>{if(hi!==ROOF||lo>11)return null;A.look(x,z,v,true);if(A.D>.75)return null;for(const g of RL[A.a].gone)if(g[2]===2&&A.S[A.a]>g[0]-1.5&&A.S[A.a]<g[1]+1.5)return A.vault(x,z,v);return null},
 skip=(a,d)=>a<12&&Math.max(...d)<-3.4,
 // how dark it gets inside a cave: s along road c
 deep=(c,s)=>{let o=1;for(const g of RL[c].gone)if(g[2]===2){const d=Math.min(s-g[0],g[1]-s)*DS;if(d>0)o=Math.min(o,lerp(1,.30,sst(-2,17,d)))}return o},
 L1=carve(A,grid,{labels:lab,hang,skip,sunny}),
 inCave=(x,z)=>x>-268&&x<-40&&z>-215&&z<-85,
 L2=carve(A,grid,{which:A.inside,box:inCave,lid:A.vault,skip,open:(x,y,z,a,up)=>{const v=Math.round((z-Z0)/G)*W1+Math.round((x-X0)/G);A.look(x,z,v,true);return A.a<0?.3:deep(A.a,A.S[A.a])*(up?.8:1)}});
 dome(TRK,-300,-20);
 // the land, in pieces of about 85 m. Each has a plain copy for far away, and one that only throws shadows
 const landM=Object.assign(gold('land',{v0:'attribute vec4 gk,gc;varying vec4 vK,vC;varying vec2 vG;',v:'vK=gk;vC=gc;vG=position.xz;',f0:'varying vec4 vK,vC;varying vec2 vG;'+STRATA}),{isGold:true});TRK.land=[];TRK.cast2=[];let tri=0,far=0;
 for(const L of[L1,L2]){const at={position:new T.BufferAttribute(L.P,3),normal:new T.BufferAttribute(L.Q,4,true),gk:new T.BufferAttribute(L.K,4),gc:new T.BufferAttribute(L.C,4,true)},shape=(...q)=>{const ix=q.flat(),g=new T.BufferGeometry(),b=new T.Box3();g.attributes=at;g.setIndex(new T.BufferAttribute(new Uint32Array(ix),1));for(const i of ix)b.expandByPoint(t1.fromArray(L.P,i*3));g.boundingBox=b;g.boundingSphere=b.getBoundingSphere(new T.Sphere());return g},add=(g,on)=>{const m=new T.Mesh(g,landM);m.renderOrder=1.2;if(on)m.layers.enable(1);W.add(m);return m};
  for(const k in L.I){const{f,w,s,c}=L.I[k];if(!f.length&&!w.length&&!c.length)continue;tri+=(f.length+w.length+c.length)/3;const n=add(shape(f,w,c),false);if(w.length>s.length){const m=add(shape(f,s,c),true),b=n.geometry.boundingSphere;far+=(f.length+s.length+c.length)/3;TRK.far.push({m:n,low:m,x:b.center.x,z:b.center.z,d:b.radius+38,dl:b.radius+8,end:1e4})}else n.layers.enable(1);TRK.land.push(n);
   if(s.length||c.length){const q=new T.Mesh(shape(s,c),landM);q.visible=false;q.back=.2;W.add(q);TRK.cast2.push(q)}}}
 river(A,lab,grid);trails(deep);
 TRK.info={tri,far,pts:(L1.P.length+L2.P.length)/3,pieces:TRK.land.length,ms:performance.now()-t0};onto(0)}
// the water: a level sheet a little wider than the river bed, hidden under the banks. u: which way it runs, how far from the bank, and how quickly
function river(A,lab,[X0,Z0,G,NX,NZ]){const W1=NX+1,near=new Uint8Array(lab.length),D=new Float32Array(lab.length),v=[],u=[],id=new Int32Array(lab.length).fill(-1),ix=[];
 for(let i=0;i<lab.length;i++)D[i]=lab[i]===BED?1e3:0;for(let j=1;j<NZ;j++)for(let i=1;i<NX;i++){const k=j*W1+i;D[k]=Math.min(D[k],D[k-1]+G,D[k-W1]+G,D[k-W1-1]+G*1.414,D[k-W1+1]+G*1.414)}for(let j=NZ-1;j>0;j--)for(let i=NX-1;i>0;i--){const k=j*W1+i;D[k]=Math.min(D[k],D[k+1]+G,D[k+W1]+G,D[k+W1+1]+G*1.414,D[k+W1-1]+G*1.414)}
 for(let j=2;j<NZ-1;j++)for(let i=2;i<NX-1;i++){const k=j*W1+i;for(const[a,b]of[[0,0],[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]])if(lab[k+a+b*W1]===BED){near[k]=1;break}}
 const put=k=>{if(id[k]<0){id[k]=v.length/3;const i=k%W1,j=k/W1|0,x=X0+i*G,z=Z0+j*G;v.push(x,RIVY,z);A.look(x,z,k);const c=A.S[1]>-1e3&&(A.S[0]<-1e3||Math.abs(A.l[1])<Math.abs(A.l[0]))?1:0;onto(c);const h=A.S[c]>-1e3?at(A.S[c]).h:0,q=clamp(1.5-D[k]/42,.35,1);u.push(Math.sin(h)*q,Math.cos(h)*q,D[k]>0?D[k]-G*.5:-G,q)}return id[k]};
 for(let j=0;j<NZ;j++)for(let i=0;i<NX;i++){const k=j*W1+i;if(near[k]&&near[k+1]&&near[k+W1]&&near[k+W1+1])ix.push(put(k),put(k+W1),put(k+1),put(k+1),put(k+W1),put(k+W1+1))}
 const g=geoOf(v,null,null,ix);g.setAttribute('u',new T.Float32BufferAttribute(u,4));
 // sorted into squares, so that only what is near is drawn
 const cell={},P=g.attributes.position;for(let i=0;i<ix.length;i+=3){const c=Math.floor(P.getX(ix[i])/110)+Math.floor(P.getZ(ix[i])/110)*50;(cell[c]=cell[c]||[]).push(ix[i],ix[i+1],ix[i+2])}const m=riverM();TRK.river=[];for(const c in cell){const q=new T.BufferGeometry(),b=new T.Box3();q.attributes=g.attributes;q.setIndex(cell[c]);for(const i of cell[c])b.expandByPoint(t1.fromBufferAttribute(P,i));q.boundingBox=b;q.boundingSphere=b.getBoundingSphere(new T.Sphere());const w=new T.Mesh(q,m);w.renderOrder=1.15;W.add(w);TRK.river.push(w)}}
// all roads and ways, with their kerbs
function trails(deep){const m=Object.assign(gold('trail',{v0:'attribute vec4 rd,ed,rk;varying vec4 vR,vE,vS;varying vec2 vG;',v:'vR=rd;vE=ed;vS=rk;vG=position.xz;',f0:'varying vec4 vR,vE,vS;varying vec2 vG;'}),{isGold:true}),cross=ROADS.twin.cross,over=s=>cross.some(c=>Math.abs(s-c)<16)?1:0;TRK.deck=[];
 const wood=[over,s=>s>388&&s<404?1:0,,,s=>s>369&&s<425?1:0,s=>s>387&&s<421?1:0,,,,,s=>s>1008&&s<1050?1:0];
 for(let c=0;c<12;c++){const q=LINKS[c-2],[a,b]=c<2?[0,N]:[q[2]-(q[5]||50),q[3]+(q[7]||36)];TRK.deck.push(...pieces(laneG(c,a,b,{wood:wood[c],dark:s=>deep(c,s)}),m,20*38))}
 for(let c=0;c<12;c++){onto(c);if(PADS.length){const p=pads(PADS);p.renderOrder=1;W.add(p)}}onto(0)}
