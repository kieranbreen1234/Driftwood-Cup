// three kinds of test driver, all of whom use items. good: drifts every bend. mid: reacts late, wobbles, skips some drifts. plain: never drifts
window.__driver=(d,kind)=>{window.__wv={good:.7,mid:.25,plain:.1}[kind];window.__tr={good:1,mid:.45,plain:.25}[kind];const bot=__bot(d,kind!=='plain'),q=[];let skip=false,was=false,w=0,wt=0,think=0;let s=12345,plan=null;const R=()=>{s=(s*1103515245+12345)&0x7fffffff;return s/0x7fffffff};
 return()=>{bot();const k=d.me,i=d.inp;
  // start: good gets it right 7 times in 10, mid 4 in 10 (and 1 in 10 too early), plain never tries
  if(d.state==='count'){if(plan===null)plan=Math.random()<(kind==='good'?.7:kind==='mid'?.4:0)?.25:Math.random()<(kind==='mid'?.15:0)?1.2:-1;i.drift=window.__nostart?false:plan>0&&d.count-.6<plan&&d.count-.6>plan-.12;return}
  if(kind==='mid'){if(i.drift&&!was){skip=R()<.35}was=i.drift;if(skip)i.drift=false;if((wt-=1)<0){wt=20+R()*30;w=(R()-.5)*.5}q.push([i.steer,i.drift]);const p=q.length>8?q.shift():q[0];i.steer=Math.max(-1,Math.min(1,p[0]+w));i.drift=p[1]}
  // items: about half a second to think, then use it when it makes sense, or anyway after 6 seconds
  if(k.item&&!(k.hurt>0)){think+=1/60;if(think>.5){const B=(()=>{let b=0;for(let j=6;j<24;j+=3)b+=Math.abs(d.PT[(k.idx+j)%d.N].k);return b/6})(),late=think>6,nw=d.all.some(o=>{const x=(o.total-k.total)*d.DS;return o!==k&&o.fin==null&&x>6&&x<30&&Math.abs(o.lat-k.lat)<4}),ah=d.all.some(o=>{const x=(o.total-k.total)*d.DS;return o!==k&&o.fin==null&&x>4&&x<60}),be=d.all.some(o=>{const x=(k.total-o.total)*d.DS;return o!==k&&x>3&&x<25});
   if(late||(k.item==='soda'?B<.012:k.item==='coco'?ah:k.item==='ring'?!(k.ring>0):k.item==='wave'?nw:be)){d.useItem(k);think=0}}}else think=0}};
