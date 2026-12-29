// runs inside the page: test driver. drift=true uses drifts, false never drifts
window.__bot=(d,drift)=>{const cl=(x,a,b)=>x<a?a:x>b?b:x,wr=a=>Math.atan2(Math.sin(a),Math.cos(a)),D=d,st={};
 return()=>{const k=D.me,PT=D.PT,N=D.N,DS=Math.hypot(PT[1].x-PT[0].x,PT[1].z-PT[0].z),i=k.idx,K=j=>PT[(i+j+N*2)%N].k,c=D.pref.cls;
  let a=0;for(let j=3;j<18;j++)a+=K(j);a/=15;
  const v=Math.max(k.v,8),n=Math.round(v*.35/DS),q=PT[(i+n)%N];
  let line=cl(a*110,-4.5,4.5);let dan=false,jam=false,slim=false;const FK=D.LAY&&D.LAY.forks.find(f=>{const u=((k.total-f.a)%N+N*2)%N;return u>N-34||u<f.len-6});if(FK){const w=k.lat<FK.c?-1:1;slim=true}if(D.tracks&&D.PIECES.OPEN)line=D.tracks(k,line,window.__tr==null?1:window.__tr);if(D.follow&&D.bigs&&D.bigs.length&&!k.dir)line=D.follow(k,line,window.__tr==null?1:window.__tr);if(D.heed&&D.PIECES.GLOW){const tr=window.__tr==null?1:window.__tr;const l0=line;line=D.heed(k,line,tr,window.__dare==null?.9*tr:window.__dare,5*tr);if(line!==l0)line=k.lat+cl(line-k.lat,-(window.__lim||2.5),window.__lim||2.5)}if(D.dodge){const g=D.road(k.total+v*.45/DS,k.lat,{});{const q=D.dodge(k,line,window.__ahead||1.4);jam=k.jam&&k.jam.length>0;dan=jam&&Math.abs(q-k.lat)>2.2;line=q;for(const w of k.jam||[])if(!w.wet){if(q>=w.b-.05&&q<w.b+1.3)line=Math.max(line,w.b+1.3);else if(q<=w.a+.05&&q>w.a-1.3)line=Math.min(line,w.a-1.3)}for(const w of k.jam||[])if(!w.wet&&line>w.a&&line<w.b&&!(q>w.a&&q<w.b))line=(line+q*2)/3}if(window.__plan&&!jam)line=__plan(k,line);line=g.c+cl(line-g.c,-g.w+1.6,g.w-1.6);if(window.__wv&&D.toWave&&k.c!=null&&!k.dir){const w=D.toWave(k,NaN,{risk:window.__wv});if(w===w&&!(k.jam||[]).some(q=>w>q.a&&w<q.b)){line=cl(w,g.lo+.6,g.hi-.6);dan=true}}}
  // want: yaw rate to follow road + correct lateral error
  const he=wr(q.h-k.mv),lat=k.lat-line; // + lat = right of the line
  let want=v*K(Math.round(n*.6))+(-lat*.22)-( -wr(PT[i].h-k.mv))*0;
  want+= -he*1.6;if(jam)want+=-lat*.3; // he>0 means road is further left (heading increases to the left)
  const inp=D.inp;inp.brake=false;inp.keys=false;
  if(k.dir){const w=want*k.dir/c,T=D.TUNE,mid=1.12;let t=w>=mid?(w-mid)/(T.driftTight-mid):(w-mid)/(mid-T.driftWide);inp.steer=cl(t,-1,1)*k.dir;
   let f=0;for(let j=4;j<14;j++)f+=K(j);f/=10;st.t=(st.t||0)+1;
   if(f*k.dir<.009||dan||slim&&(k.lat-line)*k.dir>-.4){inp.drift=false}else inp.drift=true}
  else{inp.steer=cl(want/(1.4*c),-1,1);st.t=0;
   let f=0;for(let j=5;j<16;j++)f+=K(j);f/=11;
   const shut=jam&&k.jam.some(w=>w.t<1.3&&(w.a+w.b)/2*Math.sign(f)>2);if(drift&&!dan&&!shut&&he*Math.sign(f)<.26&&!(slim&&(line-k.lat)*Math.sign(f)<1.2)&&Math.abs(f)>.016&&k.v>18&&!(k.hurt>0)&&Math.abs(k.lat)<8.4){if(!inp.drift||k.held){if(st.w>0)st.w--;else{inp.drift=!inp.drift||!k.held;if(k.held&&!k.armed){inp.drift=false;st.w=6}}}inp.steer=cl(Math.sign(f)*Math.max(.6,Math.abs(inp.steer)),-1,1)}else inp.drift=false}}};
window.__seed=s=>{Math.random=()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
