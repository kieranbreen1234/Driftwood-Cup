// takes the colours of a map's sky out of index.html. name: DAWN, RAIN, MIST. Gives the text for a shader, with sunD as a fixed way
const fs=require('fs'),path=require('path');const f=x=>x<.04045?x/12.92:((x+.055)/1.055)**2.4;
const glv=(hex,m=1)=>{const h=parseInt(hex.slice(1),16);return'vec3('+[h>>16&255,h>>8&255,h&255].map(v=>(f(v/255)*m).toFixed(4)).join(',')+')'};
module.exports=name=>{const s=fs.readFileSync(process.env.GAMEF||path.join(__dirname,'../../index.html'),'utf8'),i=s.indexOf('const '+name+'={'),a=s.indexOf('sky:`',i)+4,z=s.indexOf('`',s.indexOf('sunDisc(float',a)),n=s.slice(i,a).match(/sun:\[0x[0-9a-f]+,[\d.]+,(-?[\d.]+),(-?[\d.]+),(-?[\d.]+)\]/).slice(1).map(Number),l=Math.hypot(...n),sun=n.map(v=>v/l);
 const text=eval(s.slice(a,z+1)),sky=text.slice(0,text.indexOf('vec3 streaks('));return{sun,glv,sky:`const vec3 sunD=vec3(${sun.map(v=>v.toFixed(6)).join(',')});\n`+sky}};
