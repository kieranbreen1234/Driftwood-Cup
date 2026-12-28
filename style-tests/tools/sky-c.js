// cotton wool clouds for the paper backdrop
const f=x=>x<.04045?x/12.92:((x+.055)/1.055)**2.4,gl3=(hex,m=1)=>{const h=parseInt(hex.slice(1),16);return'vec3('+[h>>16&255,h>>8&255,h&255].map(v=>(f(v/255)*m).toFixed(4)).join(',')+')'};
const az=62/57.29578,el=44/57.29578;let s=5;const R=()=>{s=s*16807%2147483647;return s/2147483647};const C=[],T=[];
const add=(az,el0,w,h)=>{const d=6,b=Math.tan(el0/57.3)*d;C.push({az,d,w,h,b,n:6,t:[[R()*.5-.4,1,.5],[R()*.5,.75,.42]],amp:.17,edge:.07});T.push([az,el0+h/d*52])};
// in view at the test spot, left to right
add(11,17,1.5,.62);add(-4,24.5,1.1,.5);add(-12,14,1.05,.46);add(-22,20.5,.7,.32);add(-47,22,1.35,.6);add(-55,13,.9,.42);add(-73,15.5,1.9,.86);add(-88,24,1.3,.56);add(-93,11,1.1,.5);add(-30,29,1.2,.5);add(-65,27,.8,.36);
for(let i=0;i<14;i++)add(-112-i*17+R()*8,9+R()*14,.8+R()*.8,.34+R()*.32);
module.exports={seed:23,sky:`#define SKY(d) vec3(.8)
#define AMB0 ${gl3('#ecd2c4',.62)}
#define AMB1 ${gl3('#f2f6fb',.80)}`,sun:[Math.sin(az)*Math.cos(el),Math.sin(el),Math.cos(az)*Math.cos(el)],sunC:[.86,.82,.76],clouds:C,threads:T,near:99,haze:1e9,range:1.5,steps:64,dens:16,bottom:.35,multi:.78,soft:.24,fine:.34};
