// test drivers for Echo Canyon, run inside the game's own scope (__ev). They look at the road the way a person does, and can follow a plan for when to switch
// cut: true to take the risky shortcuts as well
// __windy(k): a driver who goes where the wind will be. Adds up the wind on both roads from the next choice to the one after it. worth: how many seconds of wind a change has to win, bias: how many more to go down than to go up, for somebody who is quicker on the high road
window.LINKS2=LINKS.map(q=>q[0]);window.__windy=(worth=1,bias=0)=>{const Z=[[1,38,161,193],[2,161,350,355],[3,350,560,560],[4,616,702,735],[5,702,882,886],[6,882,1090,1090],[7,1090,1113+161,1113+193]];
 const sum=(r,t0,t1)=>{let a=0;for(let t=t0;t<t1;t+=.1){const g=gustAt(t,{});if(g.r===r)a+=g.a*.1}return a},v=()=>Math.max(30,me.v)/DS*1.12;
 const at=(k,a,b)=>{const u=step0(k.total),d=x=>{let e=x-u;if(e<-40)e+=N;return Math.max(0,e)/v()};const t0=clock+d(a),t1=clock+d(b)+(b<a?N/v():0),mine=leads(k.c),o=sum(1-mine,t0,t1)-sum(mine,t0,t1);window.__say&&window.__say.push([k.total.toFixed(0),mine,o.toFixed(1)]);return o>worth+(mine?-bias:bias)};
 return{start:k=>{const m=leads(k.c);return at(k,6,170)?1-m:m},half:k=>{const m=leads(k.c);return at(k,560,712)?1-m:m},take:(j,k)=>{const f=LINKS[j][2],n={0:352,1:352,2:560,3:560,4:884,5:884,6:1113+0,7:1113+0}[j];return at(k,f,n>1113?n-1113:n)}}};
// W: {start: road to take at the start (0 high, 1 low, null: whichever), half: the same for halfway round, take: 'all', 'none', a list of links (0 to 7), or a function (link, k) => true or false}
window.__twin=(kind,W)=>{const drift=kind!=='plain',R=(s=>()=>{s=(s*1103515245+12345)&0x7fffffff;return s/0x7fffffff})((window.__tseed=(window.__tseed||12344)+1)),st={skip:false,was:false,w:0,wt:0,q:[],rest:0,think:0,plan:null};
 const wants=j=>j>7?!!(typeof W.cut==='function'?W.cut(j,me):W.cut):typeof W.take==='function'?W.take(j,me):W.take==='all'||Array.isArray(W.take)&&W.take.includes(j);
 const bot=()=>{const k=me,i=k.idx,c=cls(),K=j=>PT[(i+j+N*2)%N].k,cl=clamp;let a=0;for(let j=3;j<18;j++)a+=K(j);a/=15;const v=Math.max(k.v,8),n=Math.round(v*.35/DS),q=PT[(i+n)%N],p=PT[i],u=step0(k.total),M=ROADS.twin.meet;
  let line=cl(a*110,-4.5,4.5),side=0,go=false;st.jam=false;
  // which way next?
  if(k.c<2){const mz=u>N+M[0][0]+2||u<M[0][1]-8?1:u>M[1][0]+2&&u<M[1][1]-8?2:0;if(mz!==st.mz){st.mz=mz;const f=mz===1?W.start:mz===2?W.half:null;st.to=typeof f==='function'?f(me,mz):f}const inM=mz?st.to:null;
   if(inM!=null&&inM!==k.c){for(const s of[0,1])if(LAY.t[s][i]===inM){side=s?1:-1;go=true}}
   if(!side)LINKS.forEach(([A,d0,f,t,,o=50],j)=>{if(A!==k.c||u<f-o-40||u>f-1)return;if(st.j!==j){st.j=j;st.yes=wants(j)}if(!st.yes)return;side=FLIP?-d0:d0;go=u>f-o+4})}
  else{const L=LINKS[k.c-2],d=(FLIP?-1:1)*L[1];if(u>L[3]-20&&u<L[3]+40){side=-d;go=u>L[3]}}
  if(dodge){const q0=dodge(k,line,1.4);if(q0!==line&&k.jam&&k.jam.length){st.jam=Math.abs(q0-k.lat)>2.2;line=q0}}
  k.side=side||k.side;const sd0=side>0?1:0,aim=side&&go&&LAY.t[sd0][i]>=0&&Math.abs(LAY.b[sd0][i])<90?LAY.o[sd0][i]:k.lat,g=keepTo(road(k.total+v*.45/DS,aim,{}),k.total+v*.45/DS,go?side:0);
  if(side){const s=side>0?1:0;const j=(i+4)%N,wide=(s?LAY.eR[j]:-LAY.eL[j]);line=go&&LAY.t[s][i]>=0&&Math.abs(LAY.b[s][i])<90?LAY.o[s][i]+freeSide(k,LAY.t[s][i]):go&&k.c>1&&LAY.t[s][i]>=0?LAY.o[s][i]:go&&k.c<2&&wide>HW+1.5?side*Math.min(LANE,wide-1.5):side*(HW-2.6)}
  const m=Math.min(1.6,g.w*.4);line=g.c+cl(line-g.c,-g.w+m,g.w-m);{const far=side&&go&&k.c<2&&LAY.t[side>0?1:0][i]>9?8:3.5;if(Math.abs(line-k.lat)>far)line=k.lat+cl(line-k.lat,-far,far)}
  if(k.c>9){const fs=freeSide(k,k.c);if(fs)line=fs}
  // steer
  const he=wrap(q.h-k.mv),lat=k.lat-line,want=v*K(Math.round(n*.6))-lat*(side&&go&&k.c<2&&!k.dir&&!(LAY.t[side>0?1:0][i]>9)?.42:.22)-he*1.6,in1=Math.sin(wrap(p.h-k.mv))*v,soon=k.lat+in1*.5;inp.brake=false;inp.keys=false;
  if(k.dir){const w=want*k.dir/c,mid=1.12;inp.steer=cl(w>=mid?(w-mid)/(TUNE.driftTight-mid):(w-mid)/(mid-TUNE.driftWide),-1,1)*k.dir;let f=0;for(let j=4;j<14;j++)f+=K(j);f/=10;
   inp.drift=!(f*k.dir<(window.__thr||[.016,.009])[1]||st.jam||side&&(soon-line)*k.dir>4&&w<.6)}
  else{inp.steer=cl(want/(1.4*c),-1,1);let f=0;for(let j=5;j<16;j++)f+=K(j);f/=11;const F=Math.sign(f);
   if(drift&&!st.jam&&he*F<.26&&Math.abs(f)>(window.__thr||[.016,.009])[0]&&k.v>18&&!(k.hurt>0)&&Math.abs(k.lat-g.c)<g.w-.2&&!(side&&(soon-line)*F>2.5)&&!(side&&go&&side!==F)){if(!inp.drift||k.held){if(st.rest>0)st.rest--;else{inp.drift=!inp.drift||!k.held;if(k.held&&!k.armed){inp.drift=false;st.rest=6}}}inp.steer=cl(F*Math.max(.6,Math.abs(inp.steer)),-1,1)}else inp.drift=false}};
 window.__st=st;return()=>{bot();const k=me;
  if(state==='count'){if(st.plan===null)st.plan=Math.random()<(kind==='good'?.7:kind==='mid'?.4:0)?.25:Math.random()<(kind==='mid'?.15:0)?1.2:-1;inp.drift=window.__nostart?false:st.plan>0&&count-.6<st.plan&&count-.6>st.plan-.12;return}
  if(kind==='mid'){if(inp.drift&&!st.was)st.skip=R()<.35;st.was=inp.drift;if(st.skip)inp.drift=false;if((st.wt-=1)<0){st.wt=20+R()*30;st.w=(R()-.5)*.5}st.q.push([inp.steer,inp.drift]);const p=st.q.length>8?st.q.shift():st.q[0];inp.steer=clamp(p[0]+st.w,-1,1);inp.drift=p[1]}
  if(k.item&&!(k.hurt>0)&&!window.__noitems){st.think+=1/60;if(st.think>.5){let B=0;for(let j=6;j<24;j+=3)B+=Math.abs(PT[(k.idx+j)%N].k);B/=6;const late=st.think>6,D=(o,s)=>s*(o.total-k.total)*DS,o1=all.filter(o=>o!==k&&o.fin==null),nw=o1.some(o=>!apart(o,k)&&D(o,1)>6&&D(o,1)<30&&Math.abs(latOf(o,k)-k.lat)<4),ah=o1.some(o=>!apart(o,k)&&D(o,1)>4&&D(o,1)<60),be=o1.some(o=>!apart(o,k)&&D(o,-1)>3&&D(o,-1)<25);
   if(late||(k.item==='soda'?B<.012:k.item==='coco'?ah:k.item==='ring'?!(k.ring>0):k.item==='wave'?nw:be)){useItem(k);st.think=0}}}else st.think=0}};
