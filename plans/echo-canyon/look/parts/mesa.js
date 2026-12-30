// the river is a mirror wherever some of it is near and in view
const riverLevel=()=>{U.kScr.value.w=1;for(const m of TRK.river||[])if(m.near)return RIVY;return null};
// Echo Canyon: an hour after sunrise. The low sun shines straight along the canyon. Apricot and rust where it falls, lilac in the shade, and turquoise water
const MESA={hush:'(1.-kDust.y)',pan:'art/echo-sky.webp',land:160,tall:12,now:{sun:[0xffffff,1,-880,430,-225],haze:0xf0cfa8,soft:2},sun:['#ffdcb2',3.05],AU:['#b0a8e2',.86],AD:['#d99a74',.42],AW:['#e9bfae',.42],AC:['#9a92dc',.40],G0:['#d0a88c',.70],G1:['#b5734c',.52],G2:['#5e3d36',.38],haze:[34,.0019],level:riverLevel,end:[1,.035,.16,.42,1.2],ray:[1,.80,.52],top:[.40,.21,.10,1],mist:[2,.22,.0010,.8],mistC:[['#e6c2aa',.9],['#ffcf8e',1.2]],
 sky:`vec3 blown(vec3 d,float s,float z){return mix(mix(${glv('#c4926c',.92)},${glv('#eab075',1.22)},z),mix(${glv('#cda07c',1.0)},${glv('#f3c48c',1.32)},z),smoothstep(.0,.55,d.y))+${glv('#ffc983')}*pow(s,5.)*.45;}
 vec3 skyC(vec3 d){float h=d.y,s=max(dot(d,sunD),0.),z=.5+.5*dot(normalize(d.xz+1e-5),normalize(sunD.xz));z=z*z*z;
  vec3 low=mix(${glv('#e2bcb2',1.0)},${glv('#ffd694',1.5)},z),c=mix(low,mix(${glv('#d9c6cc',1.0)},${glv('#ffe4b6',1.25)},z),smoothstep(.0,.12,h));
  c=mix(c,mix(${glv('#8fbdd8',1.0)},${glv('#c2dde0',1.08)},z),smoothstep(.06,.30+.12*z,h));c=mix(c,${glv('#4b9cc8',.98)},smoothstep(.24,.62,h));c=mix(c,${glv('#2468a6',.92)},smoothstep(.48,.98,h));
  c+=${glv('#ffae5c')}*pow(s,9.)*.30+${glv('#ffd996')}*pow(s,60.)*1.1+${glv('#ffeec8')}*pow(s,800.)*4.;return kDust.y>0.?mix(c,blown(d,s,z),kDust.y*.99):c;}
 vec3 streaks(vec3 c,vec3 e,float s){float h=max(e.y,0.);vec2 v=e.xz/(h+.12);v=vec2(v.x*.9+v.y*.4,v.y*.9-v.x*.4);float a=texture2D(noi,v*vec2(.018,.075)+vec2(t*.0014,0.)).r*.6+texture2D(noi,v*vec2(.07,.26)+vec2(t*.002,t*.0004)).g*.28+texture2D(noi,v*vec2(.24,.9)).b*.12,b=smoothstep(.48,.82,a)*smoothstep(.06,.30,h);
  return mix(c,mix(${glv('#e6d3d8',1.1)},${glv('#ffe8c2',2.1)},clamp(pow(s,3.)+.14,0.,1.)),b*.55*(1.-kDust.y));}
 // the far land, and on lap 2 the wall of dust behind it: heaps upon heaps, bright where the sun meets them. On lap 3 it rises over everything
 vec3 hills(vec3 c,vec3 e){vec4 q=land(e);float s=max(dot(e,sunD),0.);if(kDust.x>.002&&kDust.y<.995){float a=mod(atan(e.x*sign(box.w),e.z)-1.88+9.42477796,6.2831853)-3.14159265,g=.34+kDust.x*.66,w=smoothstep(1.30+kDust.x*.75,.25,abs(a));vec2 p=vec2(a*1.9,e.y*2.6)/g;
   vec2 d1=vec2(t*.0016,-t*.0060),d2=vec2(-t*.0025,-t*.0110),l=vec2(.030,.055);float f=texture2D(noi,p*.31+d1).r*.50+texture2D(noi,p*.83+d2).g*.31+texture2D(noi,p*2.3+d2*1.7).b*.19,k=texture2D(noi,(p+l)*.31+d1).r*.50+texture2D(noi,(p+l)*.83+d2).g*.31+texture2D(noi,(p+l)*2.3+d2*1.7).b*.19;
   float H=kDust.x*w*(.20+.20*(texture2D(noi,vec2(a*.17,.37)).r-.5)),u=(H-e.y)/(.012+H*.30),al=smoothstep(.10,.62,u*.75+(f-.5)*1.7)*smoothstep(0.,.05,H),li=clamp(.46+(f-k)*3.4+(f-.5)*.9,0.,1.);vec3 b=mix(${glv('#84544a',.80)},${glv('#f7c48c',1.35)},li)*mix(.70,1.06,clamp(e.y/max(H,.02),0.,1.));c=mix(c,b,al*.97);q.a*=1.-smoothstep(.95,1.5,kDust.x)*al;}
  c=mix(c,q.rgb,q.a);if(kDust.y>0.){float z=.5+.5*dot(normalize(e.xz+1e-5),normalize(sunD.xz));z=z*z*z;vec2 p=e.xz/(max(e.y,0.)+.16);float f=texture2D(noi,p*vec2(.10,.16)+t*vec2(.031,.006)).r*.6+texture2D(noi,p*vec2(.31,.42)+t*vec2(.058,.012)).g*.4;c=mix(c,blown(vec3(e.x,max(e.y,0.),e.z),s,z)*(.86+.28*f),kDust.y*.995)+${glv('#ffe2b0')}*smoothstep(.9985,.9994,s)*kDust.y*.55;}return c;}
 vec3 sunDisc(float s){return ${glv('#fff2d2')}*smoothstep(.99968,.99983,s)*34.*(1.-kDust.y);}
 `};
