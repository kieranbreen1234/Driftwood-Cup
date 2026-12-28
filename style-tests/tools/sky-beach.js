// golden hour on the beach: a low sun, tall clouds either side of it, and the rest of the sky set out by hand so that every direction has a clear shape in it
const fs=require('fs'),path=require('path');const src=fs.readFileSync(path.join(__dirname,'../b.js'),'utf8');
const f=x=>x<.04045?x/12.92:((x+.055)/1.055)**2.4,gl3=(hex,m=1)=>{const h=parseInt(hex.slice(1),16);return'vec3('+[h>>16&255,h>>8&255,h&255].map(v=>(f(v/255)*m).toFixed(4)).join(',')+')'};
const lib=src.match(/LOOK\.lib=`([\s\S]*?)vec2 kPano/)[1];const sky=eval('`'+lib+'`').replace(/kSun/g,'sun').replace(/kSkyC/g,'SKY');
const D=Math.PI/180,SA=-31,az=SA*D,el=9.5*D;let s=7;const R=()=>{s=s*16807%2147483647;return s/2147483647};
const dir=(a,e)=>[Math.sin(a*D)*Math.cos(e*D),Math.sin(e*D),Math.cos(a*D)*Math.cos(e*D)];
const C=[],add=(a,d,w,h,b,o={})=>{
 // the further round from the sun, the more the light comes from the side and from above, never straight from behind the viewer: shapes stay round
 let g=((a-SA)%360+540)%360-180;const m=Math.abs(g),sd=g<0?1:-1;if(m>62){const k=Math.min(1,(m-62)/50),e=9.5+k*20,q=m-k*Math.max(0,m-(o.li||104));o={sun:dir(a+sd*q,e),sunC:[2.9-.1*k,1.92+.02*k,1.06+.2*k],...o}}
 C.push({az:a,d,w,h,b,...o})};
// near the sun, as in the picture that was chosen
add(13,9,3.4,2.1,.62,{t:[[-.3,.8,.5],[.25,1,.55]]});add(-4,13,3.2,1.9,.72,{t:[[0,1,.5],[.5,.55,.4]]});add(-15,20,3.6,1.5,.8,{t:[[-.2,1,.4],[.4,.6,.4]]});
add(-24,34,5,1.7,.9);add(-39,30,5,2.2,.9,{t:[[.1,1,.4],[-.5,.6,.4]]});add(-47,22,4.4,2.0,.8,{t:[[-.3,.7,.4],[.3,1,.45]]});
add(-63,10.5,5.6,4.0,.62,{t:[[-.45,.62,.46],[.05,1,.5],[.5,.55,.42]],n:9,lean:.04});add(-86,8,3.8,2.5,.6,{t:[[.2,1,.55],[-.4,.6,.45]]});add(-74,24,5,2.6,.85);
// the rest of the way round: great heaps with a clear gap between them, each like a hill with one summit
const hill=(a,d,w,h,p,o)=>add(a,d,w,h,.58+.011*d,{hill:1,n:7,amp:.135,edge:.040,sc:h*.66,ms:.62,so:.36,ab:.92,t:[[p,1,.56],[p-.46,.64,.50],[p+.46,.56,.48],[p>0?p-.82:p+.82,.34,.36]],...o});
hill(52,11,4.4,2.6,.15);hill(83,13.5,7.2,4.6,-.12,{lean:.04});hill(116,10,3.7,1.8,.2);hill(149,12.5,8.2,6.3,.10,{lean:-.03,t:[[.10,1,.50],[-.34,.72,.50],[.52,.60,.46],[-.74,.40,.38]]});hill(186,10.5,4.2,2.3,-.2);hill(216,13,7,4.4,-.05,{lean:.04});hill(247,10,3.8,2.0,.15);
// small ones far away along the horizon, behind everything
for(let i=0;i<20;i++){const a=54+i*10.2+R()*6,h=1.1+R()*1.4;add(a,30+R()*14,5+R()*5,h,.95,{hill:1,n:7,amp:.14,edge:.05,sc:h*.8,t:[[R()*.8-.4,1,.40],[R()*1.2-.6,.6,.36]]})}
// long thin ones higher up, only where the sky behind them is empty
for(const[a,d,w,h,b]of[[66,6.4,1.5,.26,2.0],[100,5,1.7,.28,1.35],[127,6.2,1.5,.24,2.1],[170,5.2,1.8,.28,1.5],[199,6.4,1.4,.24,2.15],[234,5,1.7,.28,1.45]])add(a,d,w,h,b,{n:8,dens:11,edge:.16,amp:.30,sc:h*1.1,t:[[R()-.5,.8,.32],[R()-.5,.6,.28]]});
module.exports={seed:11,sky:sky+`
#define AMB0 ${gl3('#c08fbe',1.0)}
#define AMB1 ${gl3('#b4c6ee',1.30)}`,sun:dir(SA,9.5),sunC:[2.6,1.72,.95],multi:.70,soft:.28,fine:.20,clouds:C,near:7,haze:34,range:4,steps:72,dens:30};
