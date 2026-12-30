// where the ground is not simply the road: rope bridges (1), and caves (2), whose roofs are ground as well
const CAVES=[[868,912],[955,1000]],GONE=()=>[ROADS.twin.cross.map(s=>[s-15.5,s+15.5,1]),CAVES.map(q=>[...q,2]),,,[[369,425,1]],[[387,421,1]],,,[[946,990,2]],[[840,914,2]],[[1009,1049,1]]],ECHO={x:-393,z:-125,r:11},
 // a side stream: out of the outer wall, under one bridge, the low road and two more bridges, into the river
 STREAM=[[-488,126],[-474,106],[-459,84],[-451,66],[-447,50]];
// what is special about some places. which: areas of their own, flat: how much wider the ground beside the high road is, for people to stand on
const OWNLAND={which(x,z,D,a,B,S,l){
  {const f=inFalls(x,z,D,a);if(f>=0)return f}
  if(S[10]>1010&&S[10]<1048&&l[0]>9.7&&l[0]<18.5+1.5*vn(x*.3,z*.3)&&B[1]>1)return BED;
  if(S[1]>380&&S[1]<412||S[5]>384&&S[5]<424){let b=1e3;for(let i=1;i<STREAM.length;i++){const[ax,az]=STREAM[i-1],ex=STREAM[i][0]-ax,ez=STREAM[i][1]-az,u=clamp(((x-ax)*ex+(z-az)*ez)/(ex*ex+ez*ez),0,1);b=Math.min(b,Math.hypot(x-ax-ex*u,z-az-ez*u))}if(b<5.6+2.2*vn(x*.12,z*.12+9))return BED}
  if(D<.25)return-1;if(S[8]>916&&S[8]<948&&B[8]>.9&&B[8]<3.4+3*vn(x*.11+3.1,z*.11)&&Math.abs(l[0])>14.5)return ROOF;
  if(S[11]>594&&S[11]<654&&B[11]>.25&&B[11]<6+3*vn(x*.2,z*.2)&&B[1]>1.2)return MESA1;if(D>1&&Math.hypot(x-ECHO.x,z-ECHO.z)<ECHO.r*(.82+.36*vn(x*.16+3,z*.16)))return SPIRE;return-1},
 flat(x,z,S,a){const s=((S[0]+N/2)%N+N)%N-N/2;return 9*sst(-34,-22,s)*(1-sst(34,48,s))}};
// how high the ground of each area is, roughly
const ROUGH=[];ROUGH[BED]=-1;ROUGH[MESA0]=3.6;ROUGH[MESA1]=14.8;ROUGH[MESA2]=26;ROUGH[MESA3]=37;ROUGH[WALL1]=16;ROUGH[WALL2]=27.3;ROUGH[WALL3]=40;ROUGH[PLAIN]=-26;ROUGH[ROOF]=14.2;ROUGH[SPIRE]=45;ROUGH[NOLAND]=-26;
// the layers of the rock as a picture: 64 m from bottom to top, colour (as its square root) and how hard the rock is. The thick layers stick out, the thin soft ones between them are worn away (BANDS). The other way round it only wanders a little
const LAYC=['#c08a62','#74403a','#c98f68','#7c453c','#a9604a','#6d3a34','#dcb991','#8f4f40','#bf8264','#cfa684','#a15a44','#673631','#d9b48c','#87483a','#b26f52','#693833','#9d5542','#c89c78','#7a4338'];
const LAYM=new T.Color('#b0745a').convertSRGBToLinear();
function layerPic(){const W=32,H=1024,d=new Uint8Array(W*H*4),c=LAYC.map(q=>new T.Color(q).convertSRGBToLinear());for(let i=0;i<H;i++)for(let j=0;j<W;j++){const a=j/W*6.2832,u=Math.cos(a)*1.6+7,v=Math.sin(a)*1.6+4,y=i/H*64-4,q=y+(vn(u,v+y*.07)-.5)*1.1+(vn(u*2.3+9,v*2.3+y*.4)-.5)*.35;let k=1;while(k<BANDS.length-1&&q<BANDS[k][0])k++;
  const top=BANDS[k-1][0],end=BANDS[k][0],w=.16,m=c[k-1],e=q>top-w&&k>1?[c[k-2],.5*(1-(top-q)/w)]:q<end+w&&k<BANDS.length-1?[c[k],.5*(1-(q-end)/w)]:[m,0],z=vn(u*1.4+k*5.1,v*1.4)*.62,f=(.80+.40*vn(3.3,q*3.1+vn(u,v)*.8))*(.88+.24*vn(8.1+u*.2,q*9.3))*(vn(1.7,q*1.45)>.80?.72:1),o=(i*W+j)*4;
  for(let n=0;n<3;n++){const g=['r','g','b'][n];d[o+n]=255*Math.sqrt(clamp(lerp(lerp(m[g],LAYM[g],z),e[0][g],e[1])*f,0,1))}d[o+3]=255*clamp((BANDS[k][1]>0?.72:.25)+.5*(vn(3.3,q*3.1+vn(u,v)*.8)-.5)+.3*(vn(8.1+u*.2,q*9.3)-.5),0,1)}
 const x=new T.DataTexture(d,W,H,T.RGBAFormat);x.wrapS=T.RepeatWrapping;x.wrapT=T.ClampToEdgeWrapping;x.magFilter=T.LinearFilter;x.minFilter=T.LinearMipmapLinearFilter;x.generateMipmaps=true;x.anisotropy=4;x.needsUpdate=true;(TRK.pics=TRK.pics||[]).push(x);return x}
// a road with its kerbs, as a strip that follows it. q: its line (roadLines). A: the areas, to find what lies beside it: where another lane touches there is no kerb, and where the gap is narrow a slim one.
// rd [metres to the right, metres along, where most karts drive, how worn it is], ed [how far inside its left and its right edge, and how wide the kerb is on each side], rk [0 red earth to 1 river sand, planks, colour of the kerbs, how dark it is]
const TINT=c=>c>9?2:leads(c),earth=c=>c>9?LINKS[c-2][0]:leads(c);
function laneG(q,RL,A,[X0,Z0,G,NX],o={}){const c=q.c;onto(c);const m=c>9?.3:2.8,line=wornLine(),v=[],rd=[],ed=[],rk=[],ix=[],n=q.n+(q.loop?1:0),F=[0,.22,.5,.78,1],M=11,W=[[],[]];
 // how far it is from the edge to the next lane
 const gap=(i,l)=>{const x=q.X[i]+q.RX[i]*l,z=q.Z[i]+q.RZ[i]*l,V=Math.round((z-Z0)/G)*(NX+1)+Math.round((x-X0)/G);let b=9;for(const p of RL)if(p!==q&&A.HI[p.c][V]>=0){const r=nearRoad(p,x,z,A.HI[p.c][V]);if(Math.abs(r.y-q.Y[i])<2.2)b=Math.min(b,r.b+(p.c>9?.3:2.8))}return b};
 for(let i=0;i<q.n;i++)for(const k of[0,1])W[k].push(clamp((gap(i,k?q.R[i]-m:q.L[i]+m)-.2)/2.1,0,.95));const near=(w,i)=>q.loop?Math.min(w[(i+q.n-1)%q.n],w[i],w[(i+1)%q.n]):Math.min(w[Math.max(0,i-1)],w[i],w[Math.min(q.n-1,i+1)]);
 for(let r=0;r<n;r++){const i=r%q.n,s=q.a+r,el=q.L[i]+m,er=Math.max(q.R[i]-m,el+.02),g=q.Y[i],kl=near(W[0],i),kr=near(W[1],i),wood=o.wood?o.wood(s):0,dark=o.dark?o.dark(s):1,st=((s%N)+N)%N,put=(l,y)=>{v.push(q.X[i]+q.RX[i]*l,g+y,q.Z[i]+q.RZ[i]*l);rd.push(l,s*DS,line.l[st],line.w[st]);ed.push(l-el,er-l,kl,kr);rk.push(earth(c),wood,TINT(c),dark)};
  put(el-kl,-.05);put(el-kl*.82,.08*Math.min(1,kl*3));put(el-kl*.18,.08*Math.min(1,kl*3));for(const f of F)put(lerp(el,er,f),.02);put(er+kr*.18,.08*Math.min(1,kr*3));put(er+kr*.82,.08*Math.min(1,kr*3));put(er+kr,-.05);
  if(r)for(let j=1;j<M;j++){const p=r*M+j;ix.push(p-1,p-M,p,p-M,p-1,p-M-1)}}
 const g=geoOf(v,null,null,ix);for(const[n,q]of[['rd',rd],['ed',ed],['rk',rk]])g.setAttribute(n,new T.Float32BufferAttribute(q,4));return g}
// several shapes of the same kind as one
function joinG(L){const g=new T.BufferGeometry(),ix=[];for(const k in L[0].attributes){const w=L[0].attributes[k].itemSize,F=new Float32Array(L.reduce((a,q)=>a+q.attributes[k].array.length,0));let o=0;for(const q of L){F.set(q.attributes[k].array,o);o+=q.attributes[k].array.length}g.setAttribute(k,new T.BufferAttribute(F,w))}let o=0;for(const q of L){const n=q.attributes.position.count;if(q.index)for(const i of q.index.array)ix.push(i+o);else for(let i=0;i<n;i++)ix.push(i+o);o+=n}g.setIndex(ix);return g}
// all lanes together, cut into stretches of the canyon so the phone can skip the ones out of sight. From far away only the edges and the kerbs of every third row are left
function stretches(L,mat){const all=joinG(L),P=all.attributes.position,C={},M=11,J=[0,3,7,10];let o=0;for(const g of L){const R=g.attributes.position.count/M;for(let r=0;r<R-1;r+=3){const e=Math.min(r+3,R-1),a=o+r*M,b=o+e*M,k=Math.floor((P.getX(a+5)+702)/145)+Math.floor((P.getZ(a+5)+300)/150)*9,c=C[k]=C[k]||{f:[],w:[]};
  for(let i=r+1;i<=e;i++)for(let j=1;j<M;j++){const p=o+i*M+j;c.w.push(p-1,p-M,p,p-M,p-1,p-M-1)}for(let j=1;j<4;j++)c.f.push(b+J[j-1],a+J[j],b+J[j],a+J[j],b+J[j-1],a+J[j-1])}o+=R*M}
 for(const k in C){const mk=ix=>{const q=new T.BufferGeometry(),b=new T.Box3();q.attributes=all.attributes;q.setIndex(ix);for(const i of ix)b.expandByPoint(t1.fromBufferAttribute(P,i));q.boundingBox=b;q.boundingSphere=b.getBoundingSphere(new T.Sphere());const m=new T.Mesh(q,mat);W.add(m);TRK.deck.push(m);return m},m=mk(C[k].w),low=mk(C[k].f),b=m.geometry.boundingSphere;TRK.far.push({m,low,x:b.center.x,z:b.center.z,d:b.radius+45,dl:b.radius+12,end:1e4})}}
const CRYSTALS=[[1,879,10.6,1.5,0],[1,893,11,1.1,1],[1,905,10.8,1.4,0],[9,868,-10,1.3,1],[9,884,-10.4,1.6,0],[9,902,-10.2,1.2,1],[1,963,-10.8,1.4,1],[1,975,-11,1.6,0],[1,988,-10.8,1.2,1],[8,956,10,1.3,0],[8,970,10.4,1.5,1],[1,990,10.8,1.5,0]];
function canyon(){seed=4409;const t0=performance.now(),grid=[-702,-300,3,268,184],[X0,Z0,G,NX,NZ]=grid,RL=roadLines(GONE()),A=areas(RL,grid,OWNLAND),W1=NX+1,sun=v3b.set(...TRK.sun.slice(2)).clone(),
 lab=new Uint8Array(W1*(NZ+1)),H=new Float32Array(lab.length);for(let j=0,v=0;j<=NZ;j++)for(let i=0;i<=NX;i++,v++){const a=lab[v]=A.which(X0+i*G,Z0+j*G,v);H[v]=a<12?RL[a].Y[Math.max(0,A.HI[a][v])]:ROUGH[a]}
 const sunny=horizon(H,grid,sun),
 // the front of a cave: the cliff over its mouth ends at the ceiling
 hang=(hi,lo,x,z,v)=>{if(hi!==ROOF||lo>11)return null;A.look(x,z,v,true);if(A.D>.75)return null;for(const g of RL[A.a].gone)if(g[2]===2&&A.S[A.a]>g[0]-1.5&&A.S[A.a]<g[1]+1.5)return A.vault(x,z,v);return null},
 skip=(a,d)=>a<12&&Math.max(...d)<-3.4,
 // how dark it gets inside a cave: s along road c
 deep=(c,s)=>{let o=1;for(const g of RL[c].gone)if(g[2]===2){const d=Math.min(s-g[0],g[1]-s)*DS;if(d>0)o=Math.min(o,lerp(1,.42,sst(-2,17,d)))}return o},
 // the crystals: [road, step, side, how big, 0 turquoise or 1 violet]. gleam: how much of their light reaches a spot
 gems=CRYSTALS.map(([c,s,l,g,k])=>{onto(c);const p=at(s,l);return[p.x,high(s)+g*.9,p.z,g,k]}),gleam=(x,y,z)=>{const o=[0,0];for(const[a,b,c,g,k]of gems){const d=(x-a)**2+(y-b)**2+(z-c)**2;if(d<400)o[k]+=g*.42/(1+d*.055)*(1-d/400)}return o},
 L1=carve(A,grid,{labels:lab,hang,skip,sunny}),
 inCave=(x,z)=>x>-268&&x<-40&&z>-215&&z<-85,
 L2=carve(A,grid,{which:A.inside,box:inCave,lid:A.vault,skip,open:(x,y,z,a,up)=>{const v=Math.round((z-Z0)/G)*W1+Math.round((x-X0)/G);A.look(x,z,v,true);return[A.a<0?.36:deep(A.a,A.S[A.a])*(up?.85:1),...gleam(x,y,z)]}});
 if(GOLD){dome(TRK,-300,-20);desert()}else{sky({top:0x2f7fc4,mid:0x86b9dc,low:0xf4d8ac,warm:0xffd9a0,glow:0xffe0ac,wisp:0xffffff,wa:.5,sun:TRK.sun.slice(2)});TRK.veil=W.children[W.children.length-1];TRK.veil.position.set(-300,0,-20);const g=new T.RingGeometry(60,1290,48,1);g.rotateX(-Math.PI/2);const m=new T.Mesh(g,new T.MeshLambertMaterial({color:0xd3a070}));m.position.set(-300,-27,-20);m.renderOrder=1.3;W.add(m)}
 // the land, in pieces of about 85 m. Each has a plain copy for far away, and one that only throws shadows
 const lay={lay:{value:layerPic()}};landM=GOLD?Object.assign(gold('land',{v0:'attribute vec4 gk,gc;varying vec4 vK,vC;varying vec2 vG;',v:'vK=gk;vC=gc;vG=position.xz;',f0:'varying vec4 vK,vC;varying vec2 vG;uniform sampler2D lay;'},lay),{isGold:true}):
  // (for phones that can't draw the new look: the same rock and sand, plainer)
  patch0(new T.MeshLambertMaterial({side:T.DoubleSide}),'canyonland',{v0:'attribute vec4 gk,gc;varying vec4 vK,vC;varying vec3 vP;',v:'vK=gk;vC=gc;vP=position;',f0:'varying vec4 vK,vC;varying vec3 vP;uniform sampler2D lay;',c:'{vec4 r=texture2D(noi,vP.xz*.017),r2=texture2D(noi,vP.xz*.083);if(vK.y<.5)diffuseColor.rgb=texture2D(lay,vec2(dot(vP.xz,vec2(.0021,.0034)),(vP.y+4.)/64.)).rgb*(.90+.22*r.r);else diffuseColor.rgb=sqrt(mix(mix(vec3(.365,.262,.168),vec3(.540,.415,.280),r.r*.5+r2.g*.5),mix(vec3(.300,.140,.082),vec3(.460,.255,.155),r.g*.45+r2.r*.55),smoothstep(2.4,6.5,vP.y)));}',l:'outgoingLight*=mix(dark,vec3(1.),vK.y<.5||vK.y>21.5&&vK.y<22.5?vK.w:lit(vP.xz))*mix(.5,1.08,vC.x);outgoingLight+=diffuseColor.rgb*(vC.y*vec3(.10,.95,.85)+vC.z*vec3(.50,.30,.95));'},lay);TRK.land=[];TRK.cast2=[];let tri=0,far=0;
 for(const L of[L1,L2]){const four={},at={position:new T.BufferAttribute(L.P,3),normal:new T.BufferAttribute(L.Q,4,true),gk:new T.BufferAttribute(L.K,4),gc:new T.BufferAttribute(L.C,4,true)},shape=(...q)=>{const ix=q.flat(),g=new T.BufferGeometry(),b=new T.Box3();g.attributes=at;g.setIndex(new T.BufferAttribute(new Uint32Array(ix),1));for(const i of ix)b.expandByPoint(t1.fromArray(L.P,i*3));g.boundingBox=b;g.boundingSphere=b.getBoundingSphere(new T.Sphere());return g},add=(g,on)=>{const m=new T.Mesh(g,landM);m.renderOrder=1.2;if(on)m.layers.enable(1);W.add(m);return m};
  for(const k in L.I){const{f,w,s,h,c}=L.I[k];if(!f.length&&!w.length&&!c.length)continue;tri+=(f.length+w.length+c.length)/3;const n=add(shape(f,w,c),false),b=n.geometry.boundingSphere,o={n,m:null,x:b.center.x,z:b.center.z,r:b.radius,ix:[f,s,c]};if(w.length>s.length){o.m=add(shape(f,s,c),true);far+=(f.length+s.length+c.length)/3;TRK.far.push({m:n,low:o.m,x:o.x,z:o.z,d:o.r+38,dl:o.r+8,end:1e4})}else n.layers.enable(1);TRK.land.push(n);{const q=(k%64>>1)+'_'+(k>>7);(four[q]=four[q]||[]).push(o)}
   if(h.length||c.length){const q=new T.Mesh(shape(h,c),landM);q.visible=false;q.back=.2;W.add(q);TRK.cast2.push(q)}}
  // from further off, four neighbours are drawn as one
  for(const q in four){const l=four[q];if(l.length<2)continue;const g=new T.Group(),m=add(shape(...l.flatMap(o=>o.ix)),true),b=m.geometry.boundingSphere.center;W.add(g);let d=0;for(const o of l){g.add(o.n);if(o.m)g.add(o.m);d=Math.max(d,Math.hypot(o.x-b.x,o.z-b.z)+o.r)}TRK.far.push({m:g,low:m,x:b.x,z:b.z,d:d+40,dl:d+10,end:1e4})}}
 river(A,lab,grid);trails(RL,A,grid,deep);const B=batch(150,dMat,250);built(RL,A,grid,B);windsocks(A,grid,B);sights(A,grid,B);B.done(true);AIR.done();gustG(RL);growth(A,grid);canyonLife(A,grid,B);
 TRK.info={tri,far,pts:(L1.P.length+L2.P.length)/3,pieces:TRK.land.length,ms:performance.now()-t0};onto(0)}
// the water: a level sheet a little wider than the river bed, hidden under the banks. u: which way it runs, how far from the bank, and how quickly
function river(A,lab,[X0,Z0,G,NX,NZ]){const W1=NX+1,near=new Uint8Array(lab.length),D=new Float32Array(lab.length),v=[],u=[],id=new Int32Array(lab.length).fill(-1),ix=[];
 for(let i=0;i<lab.length;i++)D[i]=lab[i]===BED?1e3:0;for(let j=1;j<NZ;j++)for(let i=1;i<NX;i++){const k=j*W1+i;D[k]=Math.min(D[k],D[k-1]+G,D[k-W1]+G,D[k-W1-1]+G*1.414,D[k-W1+1]+G*1.414)}for(let j=NZ-1;j>0;j--)for(let i=NX-1;i>0;i--){const k=j*W1+i;D[k]=Math.min(D[k],D[k+1]+G,D[k+W1]+G,D[k+W1+1]+G*1.414,D[k+W1-1]+G*1.414)}
 for(let j=2;j<NZ-1;j++)for(let i=2;i<NX-1;i++){const k=j*W1+i;for(const[a,b]of[[0,0],[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]])if(lab[k+a+b*W1]===BED){near[k]=1;break}}
 const put=k=>{if(id[k]<0){id[k]=v.length/3;const i=k%W1,j=k/W1|0,x=X0+i*G,z=Z0+j*G;v.push(x,RIVY,z);A.look(x,z,k);const c=A.S[1]>-1e3&&(A.S[0]<-1e3||Math.abs(A.l[1])<Math.abs(A.l[0]))?1:0;onto(c);const h=A.S[c]>-1e3?at(A.S[c]).h:0,q=clamp(1.5-D[k]/42,.35,1);u.push(Math.sin(h)*q,Math.cos(h)*q,D[k]>0?D[k]-G*.5:-G,q)}return id[k]};
 for(let j=0;j<NZ;j++)for(let i=0;i<NX;i++){const k=j*W1+i;if(near[k]&&near[k+1]&&near[k+W1]&&near[k+W1+1])ix.push(put(k),put(k+W1),put(k+1),put(k+1),put(k+W1),put(k+W1+1))}
 const g=geoOf(v,null,null,ix);g.setAttribute('u',new T.Float32BufferAttribute(u,4));
 // sorted into squares, so that only what is near is drawn
 const cell={},P=g.attributes.position;for(let i=0;i<ix.length;i+=3){const c=Math.floor(P.getX(ix[i])/320)+Math.floor(P.getZ(ix[i])/200)*50;(cell[c]=cell[c]||[]).push(ix[i],ix[i+1],ix[i+2])}const m=GOLD?riverM():new T.MeshLambertMaterial({color:0x2aa9a6,emissive:0x0c3a3c,transparent:true,opacity:.9});TRK.river=[];for(const c in cell){const q=new T.BufferGeometry(),b=new T.Box3();q.attributes=g.attributes;q.setIndex(cell[c]);for(const i of cell[c])b.expandByPoint(t1.fromBufferAttribute(P,i));q.boundingBox=b;q.boundingSphere=b.getBoundingSphere(new T.Sphere());const w=new T.Mesh(q,m);w.renderOrder=1.15;W.add(w);TRK.river.push(w)}}
// all roads and ways, with their kerbs
let trailM=null;
function trails(RL,A,grid,deep){const v0='attribute vec4 rd,ed,rk;varying vec4 vR,vE,vS;varying vec2 vG;',v='vR=rd;vE=ed;vS=rk;vG=position.xz;',m=trailM=GOLD?Object.assign(gold('trail',{v0,v,f0:'varying vec4 vR,vE,vS;varying vec2 vG;uniform vec4 kGust;'}),{isGold:true}):
  patch0(new T.MeshLambertMaterial({side:T.DoubleSide}),'canyontrail',{v0,v,f0:'varying vec4 vR,vE,vS;varying vec2 vG;',c:`{float e=min(vE.x,vE.y),w=fwidth(e)+.01,d=vR.y;vec4 n=texture2D(noi,vG*.031),q=texture2D(noi,vG*.19);vec3 a=mix(mix(vec3(.66,.44,.33),vec3(.79,.59,.46),n.r*.5+q.g*.5),mix(vec3(.72,.63,.52),vec3(.86,.78,.66),n.g*.5+q.r*.5),step(.5,vS.x));
   if(vS.y>.02)a=mix(a,mix(vec3(.50,.37,.27),vec3(.68,.54,.41),q.r)*(abs(fract(d/.58)-.5)>.44?.62:1.),vS.y);float o=e==vE.x?vE.z:vE.w;if(o<.4&&e<.3&&abs(fract(d/5.6)-.5)<.3)a=vec3(.94,.90,.80);
   if(e<0.){float s=step(.25,abs(fract(d/3.4)-.5));a=vS.z<.5?mix(vec3(.96,.42,.11),vec3(1.,.95,.87),s):vS.z<1.5?mix(vec3(.14,.50,.81),vec3(1.,.95,.87),s):mix(vec3(1.,.76,.10),vec3(.17,.13,.16),s);}diffuseColor.rgb=a;}`,l:'outgoingLight*=mix(dark,vec3(1.),lit(vG))*mix(.55,1.06,vS.w);'}),cross=ROADS.twin.cross,over=s=>cross.some(c=>Math.abs(s-c)<16)?1:0;TRK.deck=[];
 const wood=[over,s=>s>387&&s<405?1:0,,,s=>s>368&&s<426?1:0,s=>s>386&&s<422?1:0,,,,,s=>s>1008&&s<1050?1:0];
 stretches(RL.map((q,c)=>laneG(q,RL,A,grid,{wood:wood[c],dark:s=>deep(c,s)})),m);
 {let p;const L=[];for(let c=0;c<12;c++){onto(c);if(PADS.length){p=pads(PADS);L.push(p.geometry)}}p.geometry=joinG(L);p.renderOrder=1;p.frustumCulled=false;W.add(p)}
 // the start line right across both roads, and the places on the grid
 onto(0);const Q=[],n=24,b=28.4/n/2;for(let j=0;j<2;j++)for(let i=0;i<n;i++)Q.push([6,(j-.5)*b*2/DS,-8.2+b+i*b*2,b/DS,b,(i+j)%2?0x2c242c:0xfff8ea]);for(let j=0;j<4;j++)for(const l of[-3,3,9,15])if(l<6||j<3)Q.push([5,-5-j*4.5+1.2,l,1.25,1.3,0xfff3df]);painted(Q)}
