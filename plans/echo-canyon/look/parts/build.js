/* ---------- what people built in Echo Canyon ---------- */
const HIGHC=0xf2701f,LOWC=0x2a86d6,DARE=0xffc21a,INK=0x2c242c,ROPE=0xe0bd8a,POSTC=[0x8a6242,0x7a5338,0x9a6540],tone=c=>c>9?DARE:leads(c)?LOWC:HIGHC;
// a flat shape from a row of points, as a thin plate that faces z
const plateG=(pts,d=.05)=>new T.ExtrudeGeometry(new T.Shape(pts.map(p=>new T.Vector2(...p))),{depth:d,bevelEnabled:false,steps:1}),
 // arrows: straight up, and one that bends off to the right. h: how high, w: how wide
 ARROW=[[-.17,-1],[.17,-1],[.17,.12],[.62,.12],[0,1],[-.62,.12],[-.17,.12]],
 BEND=(()=>{const o=[],i=[],n=8;for(let k=0;k<=n;k++){const a=Math.PI-k/n*1.05;o.push([Math.cos(a)*1.28+.62,Math.sin(a)*1.28-.62]);i.push([Math.cos(a)*.86+.62,Math.sin(a)*.86-.62])}const e=1.05,q=[Math.cos(Math.PI-e),Math.sin(Math.PI-e)],t=[Math.sin(Math.PI-e),-Math.cos(Math.PI-e)],p=(r,u)=>[q[0]*r+t[0]*u+.62,q[1]*r+t[1]*u-.62];return[[-.66,-1.15],...o,p(1.62,0),p(1.07,.72),p(.52,0),...i.reverse(),[-.24,-1.15]]})();
// a rope with a dip between two spots. a, b: [x, y, z]
const cordG=(a,b,dip,r=.045,n=6,m=5)=>tubeG(Array.from({length:n+1},(_,i)=>{const t=i/n;return[lerp(a[0],b[0],t),lerp(a[1],b[1],t)-dip*4*t*(1-t),lerp(a[2],b[2],t)]}),()=>r,m);
function built(RL,A,grid,B){const put=(...p)=>B.put(p,0,0,0),K=(p,k)=>{p.k=k;return p},wood=i=>POSTC[Math.round(i)%3],
 // a spot beside road c, and the ground's height there on the road
 on=(c,s,l)=>{onto(c);const p=at(s,l);return[p.x,high(s),p.z,p.h]},
 // boards from one side to the other, wider than the road itself, with beams below, a post every few steps and two ropes. w: how far it reaches to the left and right. tall: towers at both ends that carry it
 bridge=(c,s0,s1,w,{tall=0,col=tone(c),gap=5}={})=>{const n=Math.round((s1-s0)/gap),g=(s1-s0)/n,pt=(s,l,y)=>{const p=on(c,s,l);return[p[0],p[1]+y,p[2]]};
  {const v=[],rd=[],ed=[],rk=[],ix=[],cl=[-w[0],-w[0]*.5,0,w[1]*.5,w[1]];onto(c);for(let s=s0-1,r=0;s<=s1+1;s++,r++){for(const l of cl){const p=on(c,s,l);v.push(p[0],p[1]-.07,p[2]);rd.push(l,s*DS,0,0);ed.push(9,9,1,1);rk.push(earth(c),1,TINT(c),1)}if(r)for(let j=1;j<5;j++){const q=r*5+j;ix.push(q-1,q-5,q,q-5,q-1,q-6)}}const G=geoOf(v,null,null,ix);for(const[k,q]of[['rd',rd],['ed',ed],['rk',rk]])G.setAttribute(k,new T.Float32BufferAttribute(q,4));const m=new T.Mesh(G,trailM);m.back=.12;W.add(m);TRK.deck.push(m);TRK.cast2.push(m)}
  for(let s=s0+1;s<s1;s+=3){const a=pt(s,-w[0]+.1,-.32),b=pt(s,w[1]-.1,-.32),h=on(c,s,0)[3];put(K(P(box(w[0]+w[1]-.2,.26,.3),wood(s),[(a[0]+b[0])/2,a[1],(a[2]+b[2])/2],[0,h,0]),WOOD))}
  for(const k of[0,1]){const e=k?w[1]-.12:-w[0]+.12,L=[];for(let i=0;i<=n;i++)L.push(s0+g*i);put(K(P(tubeG(Array.from({length:Math.round((s1-s0)/3)+1},(_,i)=>pt(s0+i*3,e,-.36)),()=>.24,4),wood(k)),WOOD));
   L.forEach((s,i)=>{const p=pt(s,e,0);put(K(P(cyl(.12,.16,1.75,7),wood(i),[p[0],p[1]+.7,p[2]]),WOOD),K(P(cyl(.17,.17,.22,8),col,[p[0],p[1]+1.42,p[2]]),PAINT));if(i)for(const[y,d]of[[1.42,.2],[.78,.14]]){const a=pt(L[i-1],e,y),b=pt(s,e,y),q=K(P(cordG(a,b,d,y>1?.055:.04),ROPE),CLOTH);put(q)}});
   if(tall){const T0=[s0+.4,s1-.4],top=tall+.1;for(const s of T0){const a=pt(s,e,0),h=on(c,s,0)[3];put(K(P(cyl(.24,.36,tall+3,8),wood(1),[a[0],a[1]+tall/2-1.2,a[2]]),WOOD),K(P(cyl(.34,.34,.7,9),col,[a[0],a[1]+tall-.9,a[2]]),CLOTH),K(P(cyl(.05,.42,.5,8),wood(2),[a[0],a[1]+tall+.5,a[2]]),WOOD));for(const u of[0,1,2])put(K(P(cyl(.37,.37,.16,9),0xfff3df,[a[0],a[1]+1.8+u*.9,a[2]]),CLOTH));
     const o=pt(s+(s<s1-5?-7:7),e+(k?.6:-.6),-.2);put(K(P(cordG([a[0],a[1]+tall-.2,a[2]],o,.25,.07,5),ROPE),CLOTH))}
    const m=22,main=Array.from({length:m+1},(_,i)=>{const t=i/m;return pt(lerp(T0[0],T0[1],t),e,1.75+(top-2)*(2*t-1)**2)});put(K(P(tubeG(main,()=>.085,6),ROPE),CLOTH));for(let i=1;i<m;i++){const a=main[i],b=pt(lerp(T0[0],T0[1],i/m),e,.1);if(a[1]-b[1]>1.9)put(K(P(cordG(a,b,0,.03,1,4),ROPE),CLOTH));if(i%2)AIR.put(flagG([HIGHC,0xffc83d,0xfff3df][(i>>1)%3],1.15,.60),2,0,a[0],a[1]-.34,a[2],on(c,lerp(T0[0],T0[1],i/m),0)[3]-Math.PI/2)}}}
  if(tall)for(const s of[s0+.4,s1-.4]){const a=pt(s,-w[0]+.12,tall-.35),b=pt(s,w[1]-.12,tall-.35),h=on(c,s,0)[3];put(K(P(box(w[0]+w[1]+1.1,.3,.34),wood(0),[(a[0]+b[0])/2,a[1],(a[2]+b[2])/2],[0,h,0]),WOOD))}},
 // a sign over the road: who does nothing stays on the road straight on, and to the side goes the way to the other one. d: which side
 gantry=(c,s,d,to)=>{const p=on(c,s,0),q=RL[c],i=((s-q.a)%q.n+q.n)%q.n,l=q.L[i]-1.9,r=q.R[i]+1.9,H=8.1,h=p[3],at2=(x,y,z=0)=>[p[0]-Math.cos(h)*x+Math.sin(h)*z,p[1]+y,p[2]+Math.sin(h)*x+Math.cos(h)*z],R=[0,h+Math.PI,0],
   post=(x,k)=>{put(K(P(cyl(.24,.32,H+3.4,8),wood(k),at2(x,H/2-1.5)),WOOD),K(P(cyl(.33,.33,1.1,9),tone(to),at2(x,1.6)),PAINT),K(P(cyl(.05,.36,.45,8),wood(2),at2(x,H+.4)),WOOD))},
   board=(x,y,w,g,shape,col,flip)=>{put(K(P(box(w+.34,g+.34,.12),wood(1),at2(x,y),R),WOOD),K(P(box(w,g,.1),0xfff8ea,at2(x,y,-.07),R),PAINT),K(P(plateG(shape),col,at2(x,y+(flip!==0?.05:0),-.13),R,[g*.40*(flip||1),g*.40,1]),PAINT));for(const e of[-1,1])put(K(P(cordG(at2(x+e*w*.36,y+g/2),at2(x+e*w*.36,H-.3),0,.05,1,5),ROPE),CLOTH))};
  post(l,0);post(r,1);put(K(P(cyl(.2,.2,r-l+1.2,8),wood(2),at2((l+r)/2,H-.3),[0,h,Math.PI/2]),WOOD),K(P(cyl(.2,.2,r-l+.6,8),wood(0),at2((l+r)/2,H-.95),[0,h,Math.PI/2]),WOOD));
  board(-d*2.6,6.15,2.7,2.7,ARROW,tone(c),0);board(d*6.3,6.15,3.7,3.1,BEND,tone(to),d);
   // a windmill over each board: the one that turns shows which road has the wind
   for(const[x,q]of[[-d*2.6,leads(c)],[d*6.3,leads(to)]]){const e=at2(x,H+1.35,-.42);put(K(P(cyl(.07,.09,1.7,6),wood(0),at2(x,H+.6)),WOOD),K(P(cyl(.05,.05,.5,5),INK,at2(x,H+1.35,-.2),[Math.PI/2,0,0]),METAL));AIR.put(millG(q?LOWC:HIGHC),1,q,e[0],e[1],e[2],h+Math.PI,1.35,-.16,p[1])}},
 // where two lanes part or come together: striped logs along the gap, and where they part a board that says in colours which side leads where. p: the road, q: the lane, d: its side, s: where the gap begins, w: which way it opens (1 ahead, -1 behind)
 wedge=(p,q,d,s0,w,sign)=>{const edge=(c,s,o)=>{const r=RL[c],i=r.loop?((s-r.a)%r.n+r.n)%r.n:s-r.a;if(i<0||i>=r.n)return null;const m=c>9?.3:2.8,l=o>0?r.R[i]-m:r.L[i]+m;return[r.X[i]+r.RX[i]*l,r.Y[i],r.Z[i]+r.RZ[i]*l,r.RX[i],r.RZ[i]]};let n=0,last=null,first=true;
  for(let j=-8;j<34;j++){const s=s0+w*j,a=edge(p,s,d),b=edge(q,s,-d);if(!a||!b)continue;const g=((b[0]-a[0])*a[3]+(b[2]-a[2])*a[4])*d;if(g<.42){last=null;continue}if(g>2.7||Math.abs(a[1]-b[1])>1.4)break;const m=[(a[0]+b[0])/2,Math.max(a[1],b[1]),(a[2]+b[2])/2];
   if(last){const r=clamp(g*.4,.16,.34),e=q=>[q[0],q[1]+r*.8,q[2]];put(K(P(tubeG([e(last),e(m)],()=>r,9),n%2?0xfff3df:0xd8402e),PAINT));n++}
   if(first&&sign&&g>.5){first=false;const h=Math.atan2(a[4],-a[3]),R=[0,h+Math.PI,0],y=m[1],L=d>0?p:q,Q=d>0?q:p,o=(x,u,z=0)=>[m[0]+a[3]*x+Math.sin(h)*z,y+u,m[2]+a[4]*x+Math.cos(h)*z];put(K(P(cyl(.13,.15,3.4,8),INK,o(0,1.5)),PAINT),K(P(cyl(.16,.16,.34,8),0xfff3df,o(0,.9)),PAINT),K(P(cyl(.16,.16,.34,8),0xfff3df,o(0,1.6)),PAINT),K(P(box(2.9,1.5,.12),0xfff8ea,o(0,2.75),R),PAINT));for(const[c,x]of[[L,-1],[Q,1]])put(K(P(box(1.32,1.32,.1),tone(c),o(x*.7,2.75,-.06),R),PAINT),K(P(plateG(ARROW),c>9?INK:0xfff8ea,o(x*.7,2.75,-.12),[0,h+Math.PI,-x*1.15],[.52,.52,1]),PAINT))}
   last=m}};
 ROADS.twin.cross.forEach(s=>bridge(0,s-15.5,s+15.5,[10.3,10.3],{tall:7.6}));bridge(4,369,425,[9.9,9.9],{col:LOWC});bridge(5,387,421,[9.9,9.9],{col:HIGHC});bridge(1,388,404,[12.4,12.4],{gap:4});bridge(10,1009,1049,[3.5,3.5],{gap:4});
 LINKS.forEach(([a,d,f,t],k)=>{const q=k+2;wedge(a,q,d,f,1,true);wedge(leads(q),q,d,t,-1,false);if(q<10)gantry(a,f-62,d,q)});
 for(const[s,w]of[[38,1],[N-36,-1],[549,-1],[616,1]])wedge(0,1,1,s,w,w>0);
 // arrows painted on every lane that leads away
 // in the colour of the road it leads to, long enough to be read from the road beside it
 {const v=[],c3=[],u=[],ix=[],lay=(c,s,A,B,m,col)=>{tc.set(col);const h=.12*A,o=v.length/3;[[-A-m,B*.27+m],[-A*.55,B*.27+m],[-A*.2,B*.27+m],[h-m,B*.27+m],[h-m,B+m*2.4],[lerp(h,A,.5),B*.5+m*1.9],[A+m*1.9,0]].forEach(([t,w],i)=>{for(const e of[-1,1]){const p=roadAt(c,s+t/DS,e*w);v.push(p[0],p[1]+.085,p[2]);u.push(.625,.75);c3.push(tc.r,tc.g,tc.b)}if(i&&i!==4){const k=o+i*2;ix.push(k-2,k,k-1,k-1,k,k+1)}})};
  LINKS.forEach(([,,f,,,o=50],k)=>{const c=k+2,dare=c>9,A=dare?3.2:4.8,B=dare?1.35:2.1;for(let s=f-o+(dare?14:21);s<=f+8;s+=dare?10:13){lay(c,s,A,B,.24,dare?DARE:0xfff3df);lay(c,s,A,B,0,dare?0x2a2228:leads(c)?0x1f78cc:0xe8590f)}});
  painted([]);const m=W.children[W.children.length-1],g=geoOf(v,null,c3,ix);g.setAttribute('uv',new T.Float32BufferAttribute(u,2));g.computeVertexNormals();m.geometry.dispose();m.geometry=g;m.frustumCulled=false}
 // a board well before each shortcut: yellow, with a warning edge
 for(const[c,s,d]of[[0,LINKS[8][2]-LINKS[8][5]-19,1],[1,LINKS[9][2]-LINKS[9][5]-19,1]]){const p=roadAt(c,s,d*13.4),q=roadAt(c,s,d*12.0),h=p[3]+Math.PI,R=[0,h,0],o=(x,y,z=0)=>[p[0]-Math.cos(h)*x*-1+Math.sin(h)*z,p[1]+y,p[2]-Math.sin(h)*x+Math.cos(h)*z];for(const e of[-1,1])put(K(P(cyl(.11,.13,3.6,8),INK,o(e*1.1,1.6)),PAINT));put(K(P(box(3.5,2.7,.14),INK,o(0,3.9),R),PAINT),K(P(box(3.2,2.4,.12),0xffd034,o(0,3.9,.05),R),PAINT),K(P(plateG(BEND),INK,o(0,3.95,.14),R,[d*.92,.92,1]),PAINT));for(let i=0;i<6;i++)put(K(P(box(.3,.46,.04),i%2?0xfff3df:0xd8402e,o(-1.5+i*.6,2.42,.06),R),PAINT))}
 onto(0)}

// striped windsocks beside both roads, from one to the next in view
function windsocks(A,grid,B){const spot2=footing(A,grid),G=[sockG(HIGHC),sockG(LOWC)];for(const c of[0,1]){let d=1;for(let s=14;s<N-14;s+=49){let o=null,h=0;for(const u of[0,6,-6,12,-12,18]){for(const e of[d,-d]){onto(c);const E=e<0?-LAY.own[0][spotOf(s+u)]:LAY.own[1][spotOf(s+u)],p=at(s+u,e*(E+4.6)),q=spot2(p.x,p.z);if(q&&q.D>1.2&&q.D<6&&Math.abs(q.y-high(s+u))<1.3){o=q;h=p.h;d=-e;break}}if(o)break}
  if(!o)continue;const y=o.y,H=6.2;B.put([Object.assign(P(cyl(.075,.115,H+.6,7),0xf3e6cd,[0,H/2-.3,0]),{k:PAINT}),...[.9,2.1].map(q=>Object.assign(P(cyl(.125,.125,.42,8),c?LOWC:HIGHC,[0,q,0]),{k:PAINT})),Object.assign(P(new T.TorusGeometry(.44,.035,5,12),INK,[0,H,.12]),{k:METAL}),Object.assign(P(roundG(.11,0),0xffc21a,[0,H+.4,0]),{k:PAINT})],o.x,y,o.z,h);AIR.put(G[c],0,c,o.x,y+H,o.z,h,1,2.7,y)}}onto(0)}
