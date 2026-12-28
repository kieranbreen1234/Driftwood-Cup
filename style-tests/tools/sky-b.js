// golden hour: a low sun left of the middle of the view, with tall clouds either side of it
const fs=require('fs'),path=require('path');const src=fs.readFileSync(path.join(__dirname,'../b.js'),'utf8');
const f=x=>x<.04045?x/12.92:((x+.055)/1.055)**2.4,gl3=(hex,m=1)=>{const h=parseInt(hex.slice(1),16);return'vec3('+[h>>16&255,h>>8&255,h&255].map(v=>(f(v/255)*m).toFixed(4)).join(',')+')'};
const lib=src.match(/LOOK\.lib=`([\s\S]*?)vec2 kPano/)[1];const sky=eval('`'+lib+'`').replace(/kSun/g,'sun').replace(/kSkyC/g,'SKY');
const az=-31/57.29578,el=9.5/57.29578;let s=3;const R=()=>{s=s*16807%2147483647;return s/2147483647};
const C=[];const add=(az,d,w,h,b,o={})=>C.push({az,d,w,h,b,...o});
// in view at the test spot, from left to right (0 left edge .. -95 right edge)
add(13,9,3.4,2.1,.62,{t:[[-.3,.8,.5],[.25,1,.55]]});add(-4,13,3.2,1.9,.72,{t:[[0,1,.5],[.5,.55,.4]]});add(-15,20,3.6,1.5,.8,{t:[[-.2,1,.4],[.4,.6,.4]]});
add(-24,34,5,1.7,.9);add(-39,30,5,2.2,.9,{t:[[.1,1,.4],[-.5,.6,.4]]});add(-47,22,4.4,2.0,.8,{t:[[-.3,.7,.4],[.3,1,.45]]});
add(-63,10.5,5.6,4.0,.62,{t:[[-.45,.62,.46],[.05,1,.5],[.5,.55,.42]],n:9,lean:.04});add(-86,8,3.8,2.5,.6,{t:[[.2,1,.55],[-.4,.6,.45]]});add(-74,24,5,2.6,.85);
for(let i=0;i<15;i++)add(-24-i*24+R()*12,30+R()*16,4+R()*5,1.1+R()*1.6,.95,{t:[[R()-.5,1,.4],[R()*.8-.1,.6,.4]]});
for(let i=0;i<9;i++)add(-120-i*24+R()*12,9+R()*9,2.6+R()*3,1.5+R()*2,.65+R()*.2,{t:[[R()*.6-.6,.7,.45],[R()*.6,1,.5]]});
// little loose ones higher up
for(let i=0;i<16;i++)add(i<6?[-12,-20,-52,3,-93,-33][i]:-110-i*21,3.6+R()*3,.55+R()*.7,.22+R()*.22,1.0+R()*.5,{n:5,dens:13,edge:.12,amp:.34,t:[[R()-.5,.8,.4]]});
module.exports={seed:11,sky:sky+`
#define AMB0 ${gl3('#c9a0c4',1.0)}
#define AMB1 ${gl3('#b4c6ee',1.35)}`,sun:[Math.sin(az)*Math.cos(el),Math.sin(el),Math.cos(az)*Math.cos(el)],sunC:[2.6,1.72,.95],multi:.72,soft:.26,fine:.26,clouds:C,near:7,haze:34,range:4,steps:72,dens:30};
