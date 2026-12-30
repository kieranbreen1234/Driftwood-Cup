// the river is a mirror wherever some of it is near and in view
const riverLevel=()=>{U.kScr.value.w=1;for(const m of TRK.river||[])if(m.near)return RIVY;return null};
// Echo Canyon: an hour after sunrise. The low sun shines straight along the canyon. Apricot and rust where it falls, lilac in the shade, and turquoise water
const MESA={tall:12,now:{sun:[0xffffff,1,-880,430,-225],haze:0xf0cfa8,soft:2},sun:['#ffdcb2',3.05],AU:['#b0a8e2',.86],AD:['#d99a74',.42],AW:['#e9bfae',.42],AC:['#9a92dc',.40],G0:['#d0a88c',.70],G1:['#b5734c',.52],G2:['#5e3d36',.38],haze:[34,.0019],level:riverLevel,end:[1,.035,.16,.42,1.2],ray:[1,.80,.52],top:[.40,.21,.10,1],mist:[2,.22,.0010,.8],mistC:[['#e6c2aa',.9],['#ffcf8e',1.2]],
 sky:`vec3 skyC(vec3 d){float h=d.y,s=max(dot(d,sunD),0.),z=.5+.5*dot(normalize(d.xz+1e-5),normalize(sunD.xz));z=z*z*z;
  vec3 low=mix(${glv('#e2bcb2',1.0)},${glv('#ffd694',1.5)},z),c=mix(low,mix(${glv('#d9c6cc',1.0)},${glv('#ffe4b6',1.25)},z),smoothstep(.0,.12,h));
  c=mix(c,mix(${glv('#8fbdd8',1.0)},${glv('#c2dde0',1.08)},z),smoothstep(.06,.30+.12*z,h));c=mix(c,${glv('#4b9cc8',.98)},smoothstep(.24,.62,h));c=mix(c,${glv('#2468a6',.92)},smoothstep(.48,.98,h));
  return c+${glv('#ffae5c')}*pow(s,9.)*.30+${glv('#ffd996')}*pow(s,60.)*1.1+${glv('#ffeec8')}*pow(s,800.)*4.;}
 vec3 streaks(vec3 c,vec3 e,float s){float h=max(e.y,0.);vec2 v=e.xz/(h+.12);v=vec2(v.x*.9+v.y*.4,v.y*.9-v.x*.4);float a=texture2D(noi,v*vec2(.018,.075)+vec2(t*.0014,0.)).r*.6+texture2D(noi,v*vec2(.07,.26)+vec2(t*.002,t*.0004)).g*.28+texture2D(noi,v*vec2(.24,.9)).b*.12,b=smoothstep(.48,.82,a)*smoothstep(.06,.30,h);
  return mix(c,mix(${glv('#e6d3d8',1.1)},${glv('#ffe8c2',2.1)},clamp(pow(s,3.)+.14,0.,1.)),b*.55);}
 vec3 hills(vec3 c,vec3 e){return c;}
 vec3 sunDisc(float s){return ${glv('#fff2d2')}*smoothstep(.99968,.99983,s)*34.;}
 `};
