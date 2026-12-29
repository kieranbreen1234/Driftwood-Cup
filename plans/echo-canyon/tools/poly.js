const {walk,soften,even,dress,solve,clamp,lerp,sst,rad,wrapd}=require('./geo.js');
// a line through corners [x,y,radius]; the first and last are plain points
function poly(C,st=1){const P=[],add=(x,y)=>{const l=P[P.length-1];const u=l?l.u+Math.hypot(x-l.x,y-l.y):0;P.push({x,y,u})},turns=[];
 for(let i=0;i<C.length;i++){const p=C[i];if(!i||i===C.length-1){add(p[0],p[1]);continue}const a=C[i-1],b=C[i+1],la=Math.hypot(p[0]-a[0],p[1]-a[1]),lb=Math.hypot(b[0]-p[0],b[1]-p[1]),ax=(p[0]-a[0])/la,ay=(p[1]-a[1])/la,bx=(b[0]-p[0])/lb,by=(b[1]-p[1])/lb,t=Math.atan2(ax*by-ay*bx,ax*bx+ay*by),R=p[2],d=R*Math.tan(Math.abs(t)/2),s=Math.sign(t);
  const ox=ay*s*R,oy=-ax*s*R,cx=p[0]-ax*d-ox,cy=p[1]-ay*d-oy,n=Math.max(2,Math.ceil(Math.abs(t)*R/st));for(let j=0;j<=n;j++){const w=t*j/n,c=Math.cos(w),q=Math.sin(w);add(cx+ox*c-oy*q,cy+ox*q+oy*c)}turns.push({i,deg:t*180/Math.PI,d,R})}
 // tangent lengths must fit between corners
 const room=[];for(let i=0;i<C.length-1;i++){const l=Math.hypot(C[i+1][0]-C[i][0],C[i+1][1]-C[i][1]),a=turns.find(q=>q.i===i),b=turns.find(q=>q.i===i+1);room.push(l-(a?a.d:0)-(b?b.d:0))}
 return{P,len:P[P.length-1].u,turns,room}}
module.exports={poly};
