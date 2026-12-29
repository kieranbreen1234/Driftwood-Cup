// second picture: one switch close up, and both roads seen from the side
const fs=require('fs'),D=require('./sheet3.js'),{lerp,clamp,sst}=require('./geo.js');const{A,B,LN,Q,INK,TEAL,HIGH,LOW,UP,DOWN,FLOOR,MESA,RIM,CREAM,num}=D,f1=v=>v.toFixed(1);
const near=(a,u)=>a.reduce((m,p)=>Math.abs(p.u-u)<Math.abs(m.u-u)?p:m,a[0]);
// crossing 1, turned so that you drive upwards
const u0=Q.h[1]-118,u1=Q.h[2]+62,p0=near(A,u0),p1=near(A,u1),h=Math.atan2(p1.y-p0.y,p1.x-p0.x),Z=4.05,W=1240,HT=1300,cx=(p0.x+p1.x)/2,cy=(p0.y+p1.y)/2;
const X=(x,y)=>{const a=(x-cx)*Math.cos(h)+(y-cy)*Math.sin(h),b=(x-cx)*Math.sin(h)-(y-cy)*Math.cos(h);return[W/2+72+b*Z,HT/2-84-a*Z]};
const edge=(a,m,add=0)=>a.map(p=>X(p.x+p.rx*(p.w+add)*m,p.y+p.ry*(p.w+add)*m)),poly=q=>'M'+q.map(p=>f1(p[0])+' '+f1(p[1])).join('L')+'Z',band=(a,add=0)=>poly(edge(a,-1,add).concat(edge(a,1,add).reverse())),line=a=>'M'+a.map(p=>X(p.x,p.y).map(f1).join(' ')).join('L');
const part=(a,u,v)=>a.filter(p=>p.u>=u&&p.u<=v),H=part(A,u0-60,u1+60),L=part(B,Q.l[1]-196,Q.l[2]+110),dn=LN.find(q=>q.k.c===1&&q.k.way==='down').a,up=LN.find(q=>q.k.c===1&&q.k.way==='up').a;
const arrow=(p,c,z,w)=>{const[x,y]=X(p.x,p.y),[x2,y2]=X(p.x-p.ry,p.y+p.rx),a=Math.atan2(y2-y,x2-x)*180/Math.PI;return`<path transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(a)})" d="M${f1(-z*.55)} ${-z}L${f1(z*.55)} 0L${f1(-z*.55)} ${z}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`};
let s=`<defs><clipPath id="c"><rect width="${W}" height="${HT}" rx="34"/></clipPath></defs><g clip-path="url(#c)"><rect width="${W}" height="${HT}" fill="${MESA}"/>`;
for(const[c,w]of[[RIM,64],[FLOOR,58]])for(const a of[H,L,dn,up])s+=`<path d="${line(a)}" fill="none" stroke="${c}" stroke-width="${w*Z}" stroke-linejoin="round" stroke-linecap="round"/>`;
{const g=(a,t)=>a[Math.round(t*(a.length-1))];for(let i=0;i<=60;i++)s+=`<path d="${line([g(H,i/60),g(L,i/60)])}" stroke="${FLOOR}" stroke-width="${16*Z}" stroke-linecap="round"/>`}
s+=`<path d="${band(L,1.1)}" fill="#fff"/>`;for(const a of[dn,up])s+=`<path d="${band(a,1.1)}" fill="#fff"/>`;
s+=`<path d="${band(L)}" fill="${LOW}"/><path d="${band(dn)}" fill="${DOWN}"/><path d="${band(up)}" fill="${UP}"/>`;
s+=`<path d="${band(H,1.1)}" fill="#fff"/><path d="${band(H)}" fill="${HIGH}"/>`;
for(const[e,c]of[[dn.slice(0,23),DOWN],[up.slice(-23),UP]])s+=`<path d="${poly(edge(e,-1).concat(edge(e,1).reverse()))}" fill="${c}"/>`;
// the bridge
let BR;
{let b=1e9,q=0;H.forEach((p,i)=>{for(const z of L){const d=Math.hypot(p.x-z.x,p.y-z.y);if(d<b){b=d;q=i}}});BR=H[q];const a=H.slice(q-11,q+12);for(const m of[-1,1])s+=`<path d="M${edge(a,m,1).map(p=>p.map(f1).join(' ')).join('L')}" fill="none" stroke="${INK}" stroke-width="9" stroke-linecap="round"/>`}
const every=(a,c,z,w,st,skip)=>{for(let i=skip||4;i<a.length-3;i+=st)if(a!==L||Math.hypot(a[i].x-BR.x,a[i].y-BR.y)>13)s+=arrow(a[i],c,z,w)};every(H,'#fff',14,8,16);every(L,'#fff',14,8,16,9);every(dn.slice(24,-24),INK,12,7,12);every(up.slice(24,-24),INK,12,7,12);
// the rock where the lane parts from the road
const rock=(p,side)=>{const[x,y]=X(p.x+p.rx*side*9.2,p.y+p.ry*side*9.2),o=[];for(let k=0;k<9;k++){const a=k/9*6.283,q=19*(1+.14*Math.sin(k*2.4+1));o.push([x+Math.cos(a)*q*.72,y-16+Math.sin(a)*q*1.35])}return`<path d="${poly(o)}" fill="#b5653a" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`};
const kd=LN.find(q=>q.k.c===1&&q.k.way==='down').k,ku=LN.find(q=>q.k.c===1&&q.k.way==='up').k;s+=rock(near(A,kd.from+7),-1);s+=rock(near(B,ku.from+7),1);
// the sign: a bar across the road with an arrow to the left
const sign=(p,c,dir)=>{const[x,y]=X(p.x,p.y),a=Math.atan2(X(p.x+p.rx,p.y+p.ry)[1]-y,X(p.x+p.rx,p.y+p.ry)[0]-x)*180/Math.PI;return`<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(a)})"><rect x="-54" y="-23" width="108" height="46" rx="10" fill="#fff" stroke="${INK}" stroke-width="6"/><path d="${dir<0?'M-14 -11L-32 0L-14 11M-32 0H30':'M14 -11L32 0L14 11M32 0H-30'}" fill="none" stroke="${c}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/></g>`};
s+=sign(near(A,kd.from-108),LOW,-1);s+=sign(near(B,ku.from-108),HIGH,1);
s+='</g>';
const text=(x,y,t,o={})=>t.split('|').map((q,i)=>`<text x="${f1(x)}" y="${f1(y+i*49)}" font-size="${o.z||40}" font-weight="700" text-anchor="${o.a||'middle'}" fill="${o.c||INK}" stroke="#fff" stroke-width="12" stroke-linejoin="round" paint-order="stroke">${q}</text>`).join('');
const at=(a,u,o)=>{const p=near(a,u);return X(p.x+p.rx*o,p.y+p.ry*o)};
const sg=at(A,kd.from-108,0),ln=at(A,kd.from-22,-15),wd=X(dn[Math.round(dn.length*.52)].x,dn[Math.round(dn.length*.52)].y),br=at(A,(Q.h[1]+Q.h[2])/2,0);
const lead=(x,y,x2,y2)=>`<path d="M${f1(x)} ${f1(y)}L${f1(x2)} ${f1(y2)}" stroke="#fff" stroke-width="12" stroke-linecap="round"/><path d="M${f1(x)} ${f1(y)}L${f1(x2)} ${f1(y2)}" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`;
console.log('sign',sg.map(f1),'lane',ln.map(f1),'way',wd.map(f1),'bridge',br.map(f1));
s+=lead(sg[0]-62,sg[1],sg[0]-120,sg[1])+text(sg[0]-132,sg[1]-14,'A sign, 3 seconds|before the switch',{a:'end'});
s+=lead(ln[0]-22,ln[1],ln[0]-84,ln[1])+text(ln[0]-96,ln[1]-14,'A lane opens|beside your road',{a:'end'});
s+=lead(wd[0]-30,wd[1],wd[0]-66,wd[1])+text(wd[0]-78,wd[1]-36,'Steer into it|before the rock,|and you switch',{a:'end'});
s+=lead(br[0]+44,br[1]-8,br[0]+232,br[1]-60)+text(br[0]+244,br[1]-96,'Do nothing,|and you stay|on your road',{a:'start'});
// both roads from the side
const V=`${''}`;const SW=1240,SH=430,T=t=>70+t*1100,Y=m=>320-m*21,hi=[4.5,9.5,10,9.5,9.5,4.5,9.5,9.5,10,9.5,4.5],lo=[4.5,1.5,1.2,1.2,1.6,4.5,1.4,1.2,1.2,1.6,4.5];
const tt=c=>c.map(v=>v/c[c.length-1]),th=Q.h.map((v,i)=>(v/Q.h[10]+Q.l[i]/Q.l[10])/2);
const curve=(y)=>{const o=[];for(let i=0;i<=400;i++){const t=i/400;let j=0;while(j<9&&th[j+1]<t)j++;const k=(t-th[j])/(th[j+1]-th[j]);let v;const flatS=.10,a=y[j],b=y[j+1];const mid0=j===0||j===5,mid1=j===4||j===9;v=mid0?lerp(a,b,sst(.12,.75,k)):mid1?lerp(a,b,sst(.25,.88,k)):lerp(a,b,sst(0,1,k));o.push([T(t),Y(v)])}return'M'+o.map(p=>p.map(f1).join(' ')).join('L')};
let e=`<rect width="${SW}" height="${SH}" rx="34" fill="#cfe6ee"/><path d="M0 ${Y(0)}H${SW}V${SH-34}Q${SW} ${SH} ${SW-34} ${SH}H34Q0 ${SH} 0 ${SH-34}Z" fill="${FLOOR}"/>`;
const strip=(d,c,w)=>`<path d="${d}" fill="none" stroke="#fff" stroke-width="${w+8}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
const ways=[];for(const[g,m]of[[1,2],[3,4],[6,7],[8,9]]){const a=T(th[g]-.004),b=T(th[m]+.006),c=(b-a)*.35;ways.push([`M${f1(a)} ${f1(Y(9.6))}C${f1(a+c)} ${f1(Y(9.6))} ${f1(b-c)} ${f1(Y(1.4))} ${f1(b)} ${f1(Y(1.4))}`,DOWN],[`M${f1(a)} ${f1(Y(1.4))}C${f1(a+c)} ${f1(Y(1.4))} ${f1(b-c)} ${f1(Y(9.6))} ${f1(b)} ${f1(Y(9.6))}`,UP])}
for(const[d,c]of ways)e+=strip(d,c,12);
e+=strip(curve(lo),LOW,17)+strip(curve(hi),HIGH,17);
for(const[g,m,n]of[[1,2,1],[3,4,2],[6,7,3],[8,9,4]])e+=num(T((th[g]+th[m])/2),58,n);
const lab=(x,t,a)=>`<text x="${f1(x)}" y="${SH-24}" font-size="40" font-weight="700" text-anchor="${a}" fill="${INK}">${t}</text>`;for(const t of[0,1,th[5]]){e+=`<path d="M${T(t)} ${Y(4.5)-22}V${Y(0)+34}" stroke="${INK}" stroke-width="5" stroke-dasharray="${t===th[5]?'9 9':'none'}"/>`}
e+=lab(T(0)-22,'Start','start')+lab(T(th[5]),'Halfway','middle')+lab(T(1)+22,'Finish','end');
const font="font-family:'DejaVu Sans',Verdana,sans-serif";
fs.writeFileSync('switch.html',`<html><body style="margin:0;background:${CREAM};width:1320px;${font};color:${INK}"><div style="padding:46px 40px 50px"><div style="font-size:52px;font-weight:800;color:${TEAL};line-height:1.1;margin-bottom:22px">How a switch works</div>
<svg width="${W}" height="${HT}" style="display:block">${s}</svg><div style="font-size:42px;line-height:1.36;margin:22px 0 44px">Here you come from the high road. From the low road it works the same way, with a lane on the other side that takes you up.</div>
<div style="font-size:52px;font-weight:800;color:${TEAL};line-height:1.1;margin-bottom:22px">One lap from the side</div><svg width="${SW}" height="${SH}" style="display:block">${e}</svg><div style="font-size:42px;line-height:1.36;margin-top:22px">The high road runs about 8 meters above the low one. They meet at the start and halfway.</div></div></body></html>`);
