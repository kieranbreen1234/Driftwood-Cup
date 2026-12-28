// a fresh morning: big white clouds with blue shade, painted over afterwards by paint.js
const f=x=>x<.04045?x/12.92:((x+.055)/1.055)**2.4,gl3=(hex,m=1)=>{const h=parseInt(hex.slice(1),16);return'vec3('+[h>>16&255,h>>8&255,h&255].map(v=>(f(v/255)*m).toFixed(4)).join(',')+')'};
const az=28/57.29578,el=36/57.29578;let s=9;const R=()=>{s=s*16807%2147483647;return s/2147483647};const C=[];const add=(az,d,w,h,b,o={})=>C.push({az,d,w,h,b,amp:.26,...o});
add(8,8,4.2,2.6,.75,{t:[[-.35,.75,.5],[.2,1,.55],[.6,.5,.4]],n:9});add(-13,15,4.4,2.2,.9,{t:[[.1,1,.5],[-.5,.6,.45]]});add(-33,24,6,2.4,1.0,{t:[[-.4,.7,.4],[.2,1,.42]]});add(-49,13,3.6,1.9,.85,{t:[[.3,1,.5],[-.4,.6,.45]]});
add(-70,8.5,5.4,3.9,.7,{t:[[-.4,.66,.46],[.05,1,.52],[.5,.52,.42]],n:9});add(-92,13,4.4,2.6,.85,{t:[[0,1,.5],[.5,.6,.4]]});add(-26,7,1.8,.5,1.75,{n:7,t:[[0,.9,.4]]});add(-57,5.6,1.5,.42,1.8,{n:7,t:[[.2,.9,.4]]});add(-3,5,1.2,.34,1.9,{n:7,t:[[-.3,.9,.4]]});
for(let i=0;i<13;i++)add(-112-i*18+R()*9,8+R()*16,3.4+R()*2.6,1.7+R()*1.8,.8,{t:[[R()*.6-.6,.7,.45],[R()*.6,1,.5]]});
module.exports={seed:31,sky:`#define SKY(d) ${gl3('#cfe9ea',1)}
#define AMB0 ${gl3('#c3c6f4',1.22)}
#define AMB1 ${gl3('#dfe8fb',1.06)}`,sun:[Math.sin(az)*Math.cos(el),Math.sin(el),Math.cos(az)*Math.cos(el)],sunC:[.70,.62,.48],clouds:C,near:12,haze:40,range:1,steps:60,dens:28,multi:.62,soft:.32,fine:.16};
