// for each connecting road: where it is best to leave the old road and to join the new one. node pick.js file.json link(0down..3up) 
const fs=require('fs'),{plan,cuts}=require('./fit.js'),{links,X,flat}=require('./links.js');const f=process.argv[2],P=plan(JSON.parse(fs.readFileSync(f)).v),Q=cuts(P);
// how far round the lap a place on a road is, as a number that means the same on both roads
const lvl=(c,u)=>{let i=0;while(i<c.length-2&&c[i+1]<u)i++;return i+(u-c[i])/(c[i+1]-c[i])},inv=(c,p)=>{const i=Math.min(c.length-2,Math.floor(p));return c[i]+(p-i)*(c[i+1]-c[i])};
const res=[];for(const only of(process.argv[3]||'0down,0up,1down,1up,2down,2up,3down,3up').split(',')){const all=[];
 for(let a=-60;a<=15;a+=15)for(let b=-15;b<=75;b+=15){let k;try{k=links(P,{only,adj:{[only]:[a,b]},it:500}).links[0]}catch(e){continue}
  const down=k.way==='down',cA=down?Q.h:Q.l,cB=down?Q.l:Q.h,pa=lvl(cA,k.from),pb=lvl(cB,k.to);if(pb-pa<.3)continue;
  const stay=((inv(cA,pb)-k.from)+(k.to-inv(cB,pa)))/2,late=k.len-stay;
  // no bend towards the lane that would make the lane too tight while it opens or closes
  const A=k.A,B=k.B,bend=(q,u0,u1)=>{let m=0;for(let u=u0;u<u1;u+=4){const x=flat(q,u),y=flat(q,u+4),d=Math.atan2(Math.sin(y.h-x.h),Math.cos(y.h-x.h));m=Math.max(m,-d/4*k.side)}return m};const kA=bend(A,k.from-36,k.from),kB=bend(B,k.to,k.to+28);
  const rA=kA>0?1/kA-14.6:999,rB=kB>0?1/kB-14.6:999;
  const c=Math.max(0,55-k.r)**2*.05+Math.max(0,17-k.gA)**2*2+Math.max(0,17-k.gB)**2*2+Math.abs(late)*.5+Math.max(0,26-rA)**2*.05+Math.max(0,26-rB)**2*.05+Math.max(0,85-k.len)**2*.02+('02'.includes(only[0])?Math.max(0,b-30)*.2:Math.max(0,-30-a)*.2);
  all.push({c,a,b,k,late,rA,rB,pa,pb})}
 all.sort((x,y)=>x.c-y.c);for(const q of all.slice(0,2))console.log(only.padEnd(6),'leave',q.a,'join',q.b,'cost',q.c.toFixed(1),'length',q.k.len.toFixed(0),'longer than staying by',q.late.toFixed(0),'m, tightest',q.k.r.toFixed(0),'turns',q.k.turn.toFixed(0),'gaps',q.k.gA.toFixed(0),q.k.gB.toFixed(0),'lane bends',Math.min(999,q.rA).toFixed(0),Math.min(999,q.rB).toFixed(0),'level',q.pa.toFixed(2),q.pb.toFixed(2));res.push([only,all[0].a,all[0].b])}
fs.writeFileSync(f.replace('.json','-pick-'+(process.argv[3]||'all').replace(/,/g,'_')+'.json'),JSON.stringify(res));
