// the drawing for the owner: both roads of Echo Canyon with every switch point. node sheet2.js best-w.json -> map.html
const fs=require('fs'),{plan,cuts}=require('./fit.js'),{links,flat,MID}=require('./links.js'),{soften,sst,lerp,clamp}=require('./geo.js');
const f=process.argv[2]||'best-w.json',P=plan(JSON.parse(fs.readFileSync(f)).v),Q=cuts(P),adj={};for(const n of fs.readdirSync('.'))if(n.startsWith(f.replace('.json','-pick-')))for(const[k,a,b]of JSON.parse(fs.readFileSync(n)))adj[k]=[a,b];adj['1up']=[-30,30];adj['2up']=[-30,30];
const R=links(P,{adj,bow:{'2up':12},big:{'2up':60}});
const INK='#1c2a36',TEAL='#0f7f9b',HIGH='#e8562a',LOW='#1b6fb3',UP='#ffa36b',DOWN='#6cbcec',FLOOR='#f7dfb4',MESA='#d08a5b',RIM='#a9613b',CREAM='#fffaf0';
// turned a quarter so that it fills an upright phone: the start is at the top and runs to the right
const S=2.7,W=1240,HT=1960,ox=686,oy=166,X=(x,y)=>[ox+y*S,oy+x*S],f1=v=>v.toFixed(1);
// a road as points every 2 m, a little rounded, as the game does it
const run=(q,closed)=>{const n=Math.round(q.len/2),o=[];for(let i=0;i<=n;i++){const u=i/n*q.len,p=flat(q,clamp(u,1.6,q.len-1.6));o.push({x:p.x,y:p.y,u})}const s=soften(o,3);return dir(s.map((p,i)=>({...p,u:o[i].u})),closed)};
function dir(a,closed){const n=a.length;return a.map((p,i)=>{const b=a[closed&&i===0?n-2:Math.max(0,i-1)],c=a[closed&&i===n-1?1:Math.min(n-1,i+1)],l=Math.hypot(c.x-b.x,c.y-b.y)||1,tx=(c.x-b.x)/l,ty=(c.y-b.y)/l;return{...p,rx:ty,ry:-tx}})}
const H=run(R.H,true),L=run(R.L,true),mH=Q.h[5],mL=Q.l[5];
// at the start and halfway both share one road, each on its own half: move each to its side and let it get narrower
function half(a,b,side,len){const o=a.map(p=>{const t=Math.min(p.u,len-p.u),m=Math.abs(p.u-(side<0?mH:mL));let d=99;if(t<130||m<120)for(const q of b)d=Math.min(d,Math.hypot(q.x-p.x,q.y-p.y));const k=1-sst(2,17,d);return{...p,s:k*4.3*side,w:8.6-k*4.3}});
 // ease in and out
 const n=o.length-1,g=(i,k)=>o[((i%n)+n)%n][k],w=9;return dir(o.map((p,i)=>{let s=0,v=0,c=0;for(let j=-w*2;j<=w*2;j++){const e=Math.exp(-j*j/(2*w*w));s+=g(i+j,'s')*e;v+=g(i+j,'w')*e;c+=e}s/=c;return{x:p.x+p.rx*s,y:p.y+p.ry*s,u:p.u,w:v/c}}),true)}
const A=half(H,L,-1,R.H.len),B=half(L,H,1,R.L.len);
const edge=(a,m,add=0)=>a.map(p=>X(p.x+p.rx*(p.w+add)*m,p.y+p.ry*(p.w+add)*m));
const poly=q=>'M'+q.map(p=>f1(p[0])+' '+f1(p[1])).join('L')+'Z',band=(a,add=0)=>poly(edge(a,-1,add).concat(edge(a,1,add).reverse())),line=a=>'M'+a.map(p=>X(p.x,p.y).map(f1).join(' ')).join('L');
// a way across: it opens beside the old road, and closes beside the new one
const K=36;function lane(k){const from=k.way==='down'?H:L,to=k.way==='down'?L:H,near=(a,u)=>a.reduce((m,p)=>Math.abs(p.u-u)<Math.abs(m.u-u)?p:m,a[0]),o=[];
 const put=(p,c,w)=>o.push({x:p.x+p.rx*k.side*c,y:p.y+p.ry*k.side*c,w});
 for(let i=0;i<22;i++){const t=i/22,g=sst(0,1,t);put(near(from,k.from-K*(1-t)),8.6+6*g,6*g+.05)}
 const q=k.K,n=Math.round(q.len/2);for(let i=0;i<=n;i++){const p=flat(q,clamp(i/n*q.len,1.6,q.len-1.6));o.push({x:p.x,y:p.y,w:6})}
 for(let i=1;i<=22;i++){const t=i/22,g=sst(0,1,1-t);put(near(to,k.to+K*t),8.6+6*g,6*g+.05)}
 const s=soften(o,3);return dir(s.map((p,i)=>({x:p.x,y:p.y,w:o[i].w})))}
const LN=R.links.map(k=>({k,a:lane(k)}));
const arrow=(p,c,z,w)=>{const[x,y]=X(p.x,p.y),[x2,y2]=X(p.x-p.ry,p.y+p.rx),a=Math.atan2(y2-y,x2-x)*180/Math.PI;return`<path transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(a)})" d="M${f1(-z*.55)} ${-z}L${f1(z*.55)} 0L${f1(-z*.55)} ${z}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`};
let s=`<rect width="${W}" height="${HT}" rx="34" fill="${MESA}"/>`;
const all=[A,B,...LN.map(q=>q.a)];
for(const[c,w]of[[RIM,60],[FLOOR,54]])for(const a of all)s+=`<path d="${line(a)}" fill="none" stroke="${c}" stroke-width="${w*S}" stroke-linejoin="round" stroke-linecap="round"/>`;
{const g=(a,u)=>a.reduce((m,p)=>Math.abs(p.u-u)<Math.abs(m.u-u)?p:m,a[0]);for(let i=0;i<10;i++)for(let j=0;j<30;j++){const t=j/30;s+=`<path d="${line([g(A,lerp(Q.h[i],Q.h[i+1],t)),g(B,lerp(Q.l[i],Q.l[i+1],t))])}" stroke="${FLOOR}" stroke-width="${15*S}" stroke-linecap="round"/>`}}
// the low road first, then the ways across, then the high road on top
s+=`<path d="${band(B,1.5)}" fill="#fff"/>`;
for(const{a}of LN)s+=`<path d="${band(a,1.5)}" fill="#fff"/>`;
s+=`<path d="${band(B)}" fill="${LOW}"/>`;
for(const{k,a}of LN)s+=`<path d="${band(a)}" fill="${k.way==='down'?DOWN:UP}"/>`;
s+=`<path d="${band(A,1.5)}" fill="#fff"/><path d="${band(A)}" fill="${HIGH}"/>`;
// the mouths of the ways lie against the high road without a white line between them
for(const{k,a}of LN){const e=k.way==='down'?a.slice(0,23):a.slice(-23);s+=`<path d="${poly(edge(e,-1).concat(edge(e,1).reverse()))}" fill="${k.way==='down'?DOWN:UP}"/>`;
 for(const t of[.3,.44,.58,.72])s+=arrow(a[Math.round((a.length-1)*t)],INK,8,5)}
// one risky shortcut on each road, across the inside of a bend shortly before the finish
const cutOver=(a,u0,u1,side)=>{const g=u=>a.reduce((m,p)=>Math.abs(p.u-u)<Math.abs(m.u-u)?p:m,a[0]),p=g(u0),q=g(u1),n=24,o=[];const S0=[p.x+p.rx*side*6,p.y+p.ry*side*6],S1=[q.x+q.rx*side*6,q.y+q.ry*side*6],L0=Math.hypot(S1[0]-S0[0],S1[1]-S0[1])*.42,t0=[-p.ry,p.rx],t1=[-q.ry,q.rx];for(let i=0;i<=n;i++){const t=i/n,b=(1-t)**3,c=3*(1-t)**2*t,d=3*(1-t)*t*t,e=t**3;o.push({x:b*S0[0]+c*(S0[0]+t0[0]*L0)+d*(S1[0]-t1[0]*L0)+e*S1[0],y:b*S0[1]+c*(S0[1]+t0[1]*L0)+d*(S1[1]-t1[1]*L0)+e*S1[1]})}return o};
const CUT=[cutOver(A,Q.h[9]+46,Q.h[9]+126,1),cutOver(B,Q.l[9]+30,Q.l[9]+92,-1)];
for(const c of CUT)s+=`<path d="${line(c)}" fill="none" stroke="${INK}" stroke-width="19" stroke-linecap="round"/><path d="${line(c)}" fill="none" stroke="#ffd23f" stroke-width="10" stroke-dasharray="17 9"/>`;
// where the high road passes over the low one
const X4=[];for(const[lo,hi]of[[Q.h[1],Q.h[2]],[Q.h[3],Q.h[4]],[Q.h[6],Q.h[7]],[Q.h[8],Q.h[9]]]){let b=1e9,q=0;A.forEach((p,i)=>{if(p.u<lo||p.u>hi)return;for(const z of B){const d=Math.hypot(p.x-z.x,p.y-z.y);if(d<b){b=d;q=i}}});X4.push(q)}
for(const i of X4){const a=A.slice(i-11,i+12);for(const m of[-1,1])s+=`<path d="M${edge(a,m,1).map(p=>p.map(f1).join(' ')).join('L')}" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>`}
// arrows along both roads, not where something else is
for(const[a,n]of[[A,15],[B,15]])for(let i=0;i<n;i++){const j=Math.round((a.length-1)*(i+.5)/n);if(a===B&&X4.some(x=>Math.hypot(A[x].x-a[j].x,A[x].y-a[j].y)<24))continue;s+=arrow(a[j],'#fff',a[j].w<7?8:10.5,5.5)}
// the start line
{const h=17.2*S,n=10,z=h/n,y0=oy,x0=ox-h/2;for(let i=0;i<n;i++)for(let j=0;j<2;j++)s+=`<rect x="${f1(oy*0+ox-9+j*9)}" y="${f1(oy-h/2+i*z)}" width="9" height="${f1(z+.3)}" fill="${(i+j)%2?INK:'#fff'}"/>`}
const text=(x,y,t,o={})=>`<text x="${f1(x)}" y="${f1(y)}" font-size="${o.z||40}" font-weight="700" text-anchor="${o.a||'middle'}" fill="${o.c||INK}" stroke="#fff" stroke-width="${o.h||10}" stroke-linejoin="round" paint-order="stroke">${t}</text>`;
const num=(x,y,n)=>`<circle cx="${f1(x)}" cy="${f1(y)}" r="35" fill="${TEAL}" stroke="#fff" stroke-width="6"/><text x="${f1(x)}" y="${f1(y+15)}" font-size="42" font-weight="800" text-anchor="middle" fill="#fff">${n}</text>`;
const rockAt=(x,y,r)=>{const o=[],i=[];for(let k=0;k<9;k++){const a=k/9*6.283,q=r*(1+.14*Math.sin(k*2.4+1));o.push([x+Math.cos(a)*q,y+Math.sin(a)*q]);i.push([x-r*.16+Math.cos(a)*q*.55,y-r*.2+Math.sin(a)*q*.55])}return`<path d="${poly(o)}" fill="#b5653a" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><path d="${poly(i)}" fill="#d98f5f"/>`};
const cr=X4.map(i=>X(A[i].x,A[i].y)),names=['The Ramp','The Bridge','The Spiral','The Cave'];
module.exports={A,B,LN,X4,X,H,L,Q,R,P,band,line,arrow,text,num,edge,poly,dir,INK,TEAL,HIGH,LOW,UP,DOWN,FLOOR,MESA,RIM,CREAM,S,W,HT,s:()=>s};
if(require.main===module){
 {const k=LN.find(q=>q.k.c===3&&q.k.way==='up').a,m=k[Math.round(k.length*.5)],[x,y]=X(m.x-m.rx*(6+11),m.y-m.ry*(6+11));s+=rockAt(x,y,24)}
 cr.forEach(([x,y],i)=>{const d=i<2?-1:1,nx=x+d*[232,250,232,222][i],yy=y+[0,-46,10,20][i];s+=num(nx,yy-10,i+1)+text(nx,yy+76,names[i],{z:43})});
 s+=text(ox,oy-54,'Start and finish: the roads meet');const m=A.reduce((q,p)=>Math.abs(p.u-mH)<Math.abs(q.u-mH)?p:q,A[0]),[mx,my]=X(m.x,m.y);s+=text(Math.max(400,mx),my+92,'Halfway: the roads meet again');
 console.log('crossings',cr.map(p=>p.map(v=>v.toFixed(0)).join(',')).join('  '),'middle',mx.toFixed(0),my.toFixed(0));const b=all.flat().map(p=>X(p.x,p.y));console.log('drawing x',Math.min(...b.map(p=>p[0])).toFixed(0),Math.max(...b.map(p=>p[0])).toFixed(0),'y',Math.min(...b.map(p=>p[1])).toFixed(0),Math.max(...b.map(p=>p[1])).toFixed(0));
 const font="font-family:'DejaVu Sans',Verdana,sans-serif";
 const key=(x,c,t,k)=>`<g transform="translate(${x} 0)">${k?`<rect x="0" y="9" width="70" height="26" rx="6" fill="${c}"/><path d="M28 13l12 9-12 9" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`:`<rect x="0" y="4" width="70" height="36" rx="6" fill="${c}"/>`}<text x="86" y="34" font-size="40" font-weight="700" fill="${INK}">${t}</text></g>`;
 const list=[['1','The Ramp','Down a broad ramp of sand, or up a track cut into the cliff.'],['2','The Bridge','Both ways are bridges across the river.'],['3','The Spiral','Up around Echo Rock, or down along the canyon wall.'],['4','The Cave','Down through the hole in its roof, or up and out through its bright mouth.']];
 fs.writeFileSync('map.html',`<html><body style="margin:0;background:${CREAM};width:1320px;${font};color:${INK}"><div style="padding:46px 40px 50px"><div style="font-size:66px;font-weight:800;color:${TEAL};line-height:1.1">Echo Canyon</div>
 <div style="font-size:42px;font-weight:700;line-height:1.35;margin:16px 0 22px">Two roads side by side, and a wind that keeps changing roads. Switch at the right moment.</div>
 <svg width="1240" height="176" style="display:block;margin-bottom:22px">${key(0,HIGH,'High road')}${key(600,LOW,'Low road')}<g transform="translate(0 62)">${key(0,DOWN,'Way down',1)}${key(600,UP,'Way up',1)}</g><g transform="translate(0 124)"><path d="M10 22H60" stroke="${INK}" stroke-width="19" stroke-linecap="round"/><path d="M8 22H64" stroke="#ffd23f" stroke-width="10" stroke-dasharray="17 9"/><text x="86" y="34" font-size="40" font-weight="700" fill="${INK}">Risky shortcut</text><g transform="translate(600 0)"><rect y="9" width="70" height="26" fill="${HIGH}"/><path d="M2 6H68M2 38H68" stroke="${INK}" stroke-width="7" stroke-linecap="round"/><text x="86" y="34" font-size="40" font-weight="700" fill="${INK}">High road passes over</text></g></g></svg>
 <svg width="${W}" height="${HT}" style="display:block">${s}</svg>
 <div style="font-size:42px;line-height:1.34;margin-top:26px">${list.map(q=>`<div style="display:flex;gap:18px;margin-top:14px"><div style="flex:none;width:56px;height:56px;border-radius:50%;background:${TEAL};color:#fff;font-weight:800;text-align:center;line-height:56px;font-size:35px">${q[0]}</div><div><b>${q[1]}.</b> ${q[2]}</div></div>`).join('')}</div></div></body></html>`)}
