// the braid: a canyon axis made of straight pieces, both roads beside it, crossing over four times, with a way up and a way down at each crossing
const {poly}=require('./poly.js'),{rad,lerp,clamp}=require('./geo.js');
const line=(p,h,o=0)=>{const c=Math.cos(rad(h)),s=Math.sin(rad(h));return{x:p[0]+s*o,y:p[1]-c*o,c,s,h}}; // o: metres to the right of the axis
const pt=(l,d)=>[l.x+l.c*d,l.y+l.s*d];
const meet=(a,b)=>{const q=a.c*b.s-a.s*b.c;if(Math.abs(q)<.03)return[b.x,b.y];const dx=b.x-a.x,dy=b.y-a.y,t=(dx*b.s-dy*b.c)/q;return[a.x+a.c*t,a.y+a.s*t]};
const atLen=(w,u)=>{let lo=0,hi=w.P.length-1;while(hi-lo>1){const m=(lo+hi)>>1;if(w.P[m].u<=u)lo=m;else hi=m}const a=w.P[lo],b=w.P[lo+1]||w.P[lo],t=(u-a.u)/(b.u-a.u||1);const hx=b.x-a.x,hy=b.y-a.y,l=Math.hypot(hx,hy)||1;return{x:lerp(a.x,b.x,t),y:lerp(a.y,b.y,t),h:Math.atan2(hy,hx)*180/Math.PI,rx:hy/l,ry:-hx/l}};
// where on a line is the point closest to (x,y)
const near=(w,x,y,u0=0,u1=1e9)=>{let b=1e9,r=0;for(const p of w.P){if(p.u<u0||p.u>u1)continue;const d=(p.x-x)**2+(p.y-y)**2;if(d<b){b=d;r=p.u}}return{u:r,d:Math.sqrt(b)}};
module.exports={line,pt,meet,atLen,near,poly};
