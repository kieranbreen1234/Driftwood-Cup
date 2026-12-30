/* ---------- the rock of Echo Canyon ---------- */
// Everything beside the roads is cut out of rock, worked out from where the roads lie. Each spot belongs to an area: one of the roads with the ground beside it (0 to 11), the river, a step of the mesas in the middle, or a step of the canyon's outer wall.
// Where two areas meet and one lies higher, there is a cliff.
const BED=12,MESA0=13,MESA1=14,MESA2=15,MESA3=16,WALL1=17,WALL2=18,WALL3=19,PLAIN=20,ROOF=21,SPIRE=22,NOLAND=23,INROCK=24,RIVY=.45; // INROCK: solid rock between and beside the roads in a cave. RIVY: how high the river stands
// smooth random numbers over the map, 0 to 1. The same everywhere, every time
const vn=(x,z)=>{const i=Math.floor(x),j=Math.floor(z),u=x-i,v=z-j,a=u*u*(3-2*u),b=v*v*(3-2*v),h=(p,q)=>{let n=Math.imul(p,374761393)+Math.imul(q,668265263)|0;n=Math.imul(n^n>>>13,1274126177);return((n^n>>>16)>>>0)/4294967295};return lerp(lerp(h(i,j),h(i+1,j),a),lerp(h(i,j+1),h(i+1,j+1),a),b)};
// the roads as plain lists of numbers: the middle, which way is right, how high, and how far to each side karts can go. gone: stretches where the ground is something else, [from, to, 1 a bridge, 2 a cave]
function roadLines(gone){const L=ROADS.map((_,c)=>{onto(c);const q=c>1?LINKS[c-2]:null,w=c>9?SLIM:LW,lane=HW+w,a=q?q[2]-(q[5]||50):0,b=q?q[3]+(q[7]||36):N-1,n=b-a+1,f=()=>new Float32Array(n),o={c,a,b,n,loop:!q,d:q?q[1]:0,X:f(),Z:f(),RX:f(),RZ:f(),Y:f(),L:f(),R:f(),gone:gone[c]||[]},m=c>9?.3:2.8;
  for(let i=0;i<n;i++){const s=(a+i)%N,p=PT[s];o.X[i]=p.x;o.Z[i]=p.z;o.RX[i]=-Math.cos(p.h);o.RZ[i]=Math.sin(p.h);o.Y[i]=high(s);if(q){const g=a+i<q[2]?ROADS[q[0]].LAY:a+i>q[3]?ROADS[c>9?q[0]:1-q[0]].LAY:null,e=g?clamp(Math.abs(q[1]<0?g.eL[s]:g.eR[s])-lane,-w,w):w;o.L[i]=-(q[1]<0?e:w)-m;o.R[i]=(q[1]<0?w:e)+m}else{o.L[i]=LAY.own[0][s]-m;o.R[i]=LAY.own[1][s]+m}}
  return o});onto(0);return L}
// where x, z lies on road q, looking from its point i on. s: how far along (a point, with a fraction), l: how far to the right, b: how far beyond the edge of play (below 0: inside), y: how high the road is there
const NR={i:0,s:0,l:0,b:0,y:0};
function nearRoad(q,x,z,i){const X=q.X,Z=q.Z,n=q.n,o=q.loop;let d=(x-X[i])**2+(z-Z[i])**2;for(let k=0;k<80;k++){let j=i+1;if(j>=n)j=o?0:i;let e=(x-X[j])**2+(z-Z[j])**2;if(e<d){i=j;d=e;continue}j=i-1;if(j<0)j=o?n-1:i;e=(x-X[j])**2+(z-Z[j])**2;if(e<d){i=j;d=e;continue}break}
 const u=((x-X[i])*q.RZ[i]-(z-Z[i])*q.RX[i])/STEP;let j=i+(u>0?1:-1),f=0;NR.i=i;if(j<0||j>=n){if(o)j=(j+n)%n;else{if(Math.abs(u)>1){NR.s=i;NR.l=0;NR.b=1e3;NR.y=q.Y[i];return NR}j=i}}
 const ax=X[j]-X[i],az=Z[j]-Z[i],L=ax*ax+az*az;if(L)f=clamp(((x-X[i])*ax+(z-Z[i])*az)/L,0,1);const rx=lerp(q.RX[i],q.RX[j],f),rz=lerp(q.RZ[i],q.RZ[j],f),l=((x-X[i]-ax*f)*rx+(z-Z[i]-az*f)*rz)/Math.hypot(rx,rz);
 NR.s=u>0?i+f:i-f;NR.l=l;NR.y=lerp(q.Y[i],q.Y[j],f);NR.b=Math.max(lerp(q.L[i],q.L[j],f)-l,l-lerp(q.R[i],q.R[j],f));return NR}
// which area each spot belongs to (which), and how high it is there (top). grid: [x, z, size of a square, how many across, how many down]
function areas(RL,[X0,Z0,G,NX,NZ],own){const W1=NX+1,nv=W1*(NZ+1),HI=RL.map(()=>new Int16Array(nv).fill(-1)),best=new Float32Array(nv),R=84;
 // for every corner of the grid, the nearest point of each road within reach
 RL.forEach((q,c)=>{best.fill(R*R);const st=4,h=HI[c];for(let i=0;i<q.n;i+=st){const x=q.X[i],z=q.Z[i],a=Math.max(0,Math.ceil((x-R-X0)/G)),b=Math.min(NX,Math.floor((x+R-X0)/G)),e=Math.max(0,Math.ceil((z-R-Z0)/G)),f=Math.min(NZ,Math.floor((z+R-Z0)/G));for(let j=e;j<=f;j++){const dz=(Z0+j*G-z)**2;let v=j*W1+a;for(let k=a;k<=b;k++,v++){const d=(X0+k*G-x)**2+dz;if(d<best[v]){best[v]=d;h[v]=i}}}}});
 const B=new Float32Array(12),Y=new Float32Array(12),S=new Float32Array(12),l=new Float32Array(12);let D=0,a=0,roof=-1,rb=0,ub=0;
 // measures x, z against every road near corner v: D is how far it is beyond the nearest edge of play, a that road, roof: the cave it lies over, ub: how far it is beside the nearest way that is a bridge there. inner: caves count as roads
 function look(x,z,v,inner=false){D=1e3;a=-1;roof=-1;rb=ub=1e3;for(let c=0;c<12;c++){B[c]=1e3;const i=HI[c][v];if(i<0){S[c]=-1e4;continue}const q=RL[c],r=nearRoad(q,x,z,i),s=r.s+q.a;S[c]=s;l[c]=r.l;Y[c]=r.y;let k=0;for(const g of q.gone)if(s>g[0]&&s<g[1])k=g[2];if(k===2&&r.b<rb){rb=r.b;roof=c}if(k===1&&r.b<ub)ub=r.b;if(k&&!(inner&&k===2)){continue}B[c]=r.b;if(r.b<D){D=r.b;a=c}}}
 const n1=(x,z)=>vn(x*.11+3.1,z*.11),n2=(x,z)=>vn(x*.045+9.4,z*.045+2.2)*.72+vn(x*.13,z*.13+7)*.28,n3=(x,z)=>vn(x*.026+1.7,z*.026+5.5)*.74+vn(x*.09+4,z*.09)*.26;
 // a way that has a road beside it on the side facing x, z
 const inGap=()=>{for(let c=2;c<12;c++)if(B[c]<34&&S[c]>LINKS[c-2][2]-1&&S[c]<LINKS[c-2][3]+1&&-RL[c].d*l[c]>0)return true;return false};
 // the ground beside a river road slopes down to the water. How wide it is
 const bank=(x,z)=>lerp(2.2+5*n2(x,z)**1.5,1.4+1.2*n1(x,z),sst(2.6,5.4,Y[a]));
 function which(x,z,v){look(x,z,v);const r0=S[0]>-1e3,r1=S[1]>-1e3,in0=r0?l[0]>0:!r1||l[1]>0,in1=r1?l[1]>0:in0;if(D>80&&rb>80)return in0&&in1&&x>-560&&x<-60&&z>-140&&z<90?MESA3:NOLAND;if(roof>=0&&rb<3+3.4*n1(x,z)&&D>.9)return ROOF;if(a<0)return in0&&in1?MESA2:WALL2;const o=own.which(x,z,D,a,B,S,l,Y);if(o>=0)return o;if(ub<4+2.5*n1(x,z)&&D>1.2)return D<4.5&&a>=0&&Y[a]<6?a:BED;
  if(in0!==in1||inGap()){let k=-1,e=1e3;for(let c=0;c<12;c++)if(c!==a&&B[c]<e){e=B[c];k=c}if(k<0)return a;const hi=Y[a]>Y[k]?a:k,lo=hi===a?k:a,half=(D+e)/2;return B[hi]<lerp(half,Math.min(half,1.3+1.9*n1(x,z)),sst(1,4,Y[hi]-Y[lo]))?hi:lo}
  if(in0){const b=bank(x,z);if(D<b)return a;if(D>62+6*n1(x,z))return MESA3;const w=b+15+12*n3(x,z)+46*sst(-150,-84,x)+9*sst(-500,-545,x);if(D<w)return BED;const m=w+2+6*n1(x,z);if(D<m)return MESA0;const p=m+5+13*n2(x+40,z);if(D<p)return MESA1;return D<p+8+17*n3(x,z+90)?MESA2:MESA3}
  const f=1.3+1.5*n1(x,z)+own.flat(x,z,S,a);if(D<f)return a;const s0=S[0]+7*(n2(x,z)-.5)*sst(4,30,D);if(s0>505&&s0<611)return PLAIN;
  const p=f+7+17*n2(x,z);if(D<p)return WALL1;return D<p+10+20*n3(x,z)?WALL2:WALL3}
 // the ceiling of a cave: an arch from wall to wall, uneven above
 const vault=(x,z,v)=>{look(x,z,v,true);const t=clamp((.9-D)/7.6,0,1);return(a<0?1.5:Y[a])+2.7+6.3*Math.sqrt(t*(2-t))+(1.5*vn(x*.13,z*.13+40)+.7*vn(x*.37+9,z*.37)-1)*t};
 // the inside of the caves: the roads with the ground beside them, and solid rock around
 function inside(x,z,v){if(which(x,z,v)!==ROOF)return NOLAND;look(x,z,v,true);return D<.9&&a>=0?a:INROCK}
 // how high area k is at x, z
 function top(k,x,z,v){if(k===BED)return-1.35;if(k===PLAIN){look(x,z,v);return-27.2+3.2*vn(x*.03,z*.03)*sst(80,46,D)}if(k===INROCK)return vault(x,z,v);const n=vn(x*.05+7,z*.05);if(k===MESA0)return 2.4+2.6*n;if(k===MESA1)return 14.2+1.3*n;if(k===MESA2)return 25.4+1.4*n;if(k===MESA3)return 36+2.5*n;if(k===WALL1)return 15.4+1.2*n;if(k===WALL2)return 26.6+1.5*n;if(k===WALL3)return 38.4+3*n;if(k===SPIRE)return 45+n;
  look(x,z,v);if(k===ROOF)return 14.2+1.5*(n-.5);
  const r=HI[k][v]<0?null:nearRoad(RL[k],x,z,HI[k][v]);if(!r)return 0;const b=r.b,y=r.y-.03-.09*sst(-1.4,-2.6,b);if(b<.5)return y;const u=vn(x*.21,z*.21);
  if(D<b-.01&&b>9)return y+.4*(u-.5);const in0=S[0]<-1e3||l[0]>0,in1=S[1]<-1e3||l[1]>0;
  if(in0&&in1&&r.y<3.4&&!inGap())return lerp(y+.25*(u-.4)*sst(.6,2,b),RIVY-.75,sst(.7,Math.max(2,bank(x,z)),b));
  return y+(.55*(u-.42)+.02*b)*sst(.6,3.4,b)}
 return{which,inside,top,look,vault,B,S,l,Y,HI,n1,n2,get D(){return D},get a(){return a},get roof(){return roof}}}
