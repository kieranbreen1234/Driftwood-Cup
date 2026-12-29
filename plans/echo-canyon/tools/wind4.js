// how much does switching with the wind win? links: [gate, end, from, to] in steps, on a lap of N steps. shared zones: no wind
function lapTimes({N,links,shared,V=25,gain=.09,ints,warn=3,first=0,cost=0}){
 // wind schedule: list of change times, starts on road w0
 const change=[];let t=0;for(const d of ints){t+=d;change.push(t)}
 const wind=t=>{let n=0;for(const c of change)if(t>=c)n++;return(first+n)%2};
 const split=shared.map(q=>q[1]%N),inShared=s=>shared.some(([a,b])=>{const u=((s-a)%N+N)%N;return u<b-a});
 const step=(s,t,road)=>{const sh=inShared(s%N);return V*(1+(!sh&&wind(t)===road?gain:0))};
 const T=3*N;
 // run with a policy: choose(road,s,t,kind) -> true to switch / the road to take at a split
 const run=pol=>{let s=0,t=0,road=pol.start,rd=pol.start,n=0,laps=[],last=0,used={},w=0,on=0;while(s<T){const u=s%N;for(const[g,e,a,b]of links){const k=Math.floor(s/N)+':'+g+a;if(rd===a&&!used[k]&&u>=g&&u<g+1.2){used[k]=1;if(pol.go(rd,b,s,t)){rd=b;n++;t+=cost}}}
   for(const g of split){const k=Math.floor((s-g+N)/N)+':z'+g;const d=((u-g)%N+N)%N;if(!used[k]&&d<1.2){used[k]=1;const r=pol.pick(rd,s,t);if(r!==rd)n++;rd=r}}
   const v=step(s,t,rd);if(!inShared(u)){on++;if(wind(t)===rd)w++}s+=v*.02;t+=.02;if(Math.floor(s/N)>laps.length){laps.push(t-last);last=t}}return{t,laps,n,share:w/on}};
 const stay=r=>run({start:r,go:()=>false,pick:()=>r});
 // a player who looks at the wind, how long it has been there (they get a warning 'warn' s before it turns) and how long until their next chance
 const next=t=>{for(const c of change)if(c>t)return c-t;return 99};
 const smart=know=>run({start:first,go:(a,b,s,t)=>{const w=wind(t),n=next(t);const eff=n<know?1-w:w;return eff===b},pick:(r,s,t)=>{const w=wind(t),n=next(t);return n<know?1-w:w}});
 // best possible, by trying everything: dynamic programming over the decision points
 const memo=new Map();const best=(s,t,rd)=>{ // from just after a decision at s
  const key=Math.round(s)+'|'+Math.round(t*20)+'|'+rd;if(memo.has(key))return memo.get(key);let S=s,q=t;let r=null;while(S<T){const v=step(S,q,rd),S2=S+v*.02;q+=.02;let hit=null;for(const[g,e,a,b]of links)if(a===rd){const k=Math.floor((S2-g)/N)>Math.floor((S-g)/N);if(k)hit={b}}for(const g of split)if(Math.floor((S2-g)/N)>Math.floor((S-g)/N))hit={z:1};S=S2;if(hit){r=Math.min(best(S,q,rd),best(S,q,hit.z?1-rd:hit.b));break}}
  if(r===null)r=q;memo.set(key,r);return r};
 const B=Math.min(best(0,0,0),best(0,0,1));
 return{high:stay(0),low:stay(1),warned:smart(warn),plan:smart(6),best:B}}
module.exports={lapTimes};
if(require.main===module){const N=1070,ints=[12,11,13,11,12,13,11,12,8,7,8,7,8,7,8,7,8,7,8];
 const show=(n,o)=>{for(const first of[0,1])for(const sh of[0,5]){const r=lapTimes({N,first,ints:[ints[0]-sh,...ints.slice(1)],gain:.09,...o});const f=x=>x.t.toFixed(1);console.log(n,'wind first on',first?'low ':'high',sh,'| high',f(r.high),(r.high.share*100).toFixed(0)+'%','low',f(r.low),(r.low.share*100).toFixed(0)+'%','| reacts to the warning',f(r.warned),(r.warned.share*100).toFixed(0)+'%',r.warned.n,'x | best',r.best.toFixed(1),'=> a lap',((Math.min(r.high.t,r.low.t)-r.warned.t)/3).toFixed(2),((Math.min(r.high.t,r.low.t)-r.best)/3).toFixed(2))}};
 show('4 links',{links:[[262,340,0,1],[355,560,1,0],[785,860,0,1],[925,1020,1,0]],shared:[[628,676],[1035,1110]]});
 show('5 links',{links:[[262,340,0,1],[355,560,1,0],[770,845,1,0],[865,1010,0,1],[1030,1100,1,0]],shared:[[628,676],[1135,1210]]});
}
