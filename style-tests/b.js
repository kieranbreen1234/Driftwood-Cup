/* ---------- style B: golden light. The low sun does the work: long shadows, glowing leaves and cloth, shining water, warm against cool ---------- */
Object.assign(LOOK,{id:'b',soft:.022,mirror:2,cut:1.15,aoR:1.0,glow:2.2,near:110,bulbs:true,spread:.95,puffs:'(n<1.?7.:n>2.&&n<3.?5.:n>1.&&n<2.?1.25:1.)',palm:{leaves:16,k:15,len:5.6,dark:0x1c5a3c,light:0x8fbf45,bend:1.7},tuft:{a:0x2f6b45,b:0xb4c765}});
{const t=TRACKS[0];t.sun=[0xffffff,1,-520,163,866];t.haze=0xffd9ae;t.soft=2.2;t.fog=[170,820]}
LU.kSunC.value.set(...lin3('#ffc27a',3.7));
LOOK.lib=`
#define ZEN ${gl3('#1f5aa8',.95)}
#define MID ${gl3('#5fa8d0',1.0)}
vec3 kSkyC(vec3 d){float h=d.y,s=max(dot(d,kSun),0.),z=.5+.5*dot(normalize(d.xz+1e-5),normalize(kSun.xz));z=z*z*z;
 vec3 low=mix(${gl3('#e3a3a8',.85)},${gl3('#ffc47c',1.45)},z),c=mix(low,mix(${gl3('#b7a9cc',.95)},${gl3('#ffdcae',1.1)},z),smoothstep(.0,.13,h));
 c=mix(c,MID,smoothstep(.05,.25+.10*z,h));c=mix(c,ZEN,smoothstep(.20,.80,h));
 return c+${gl3('#ff9a4a',1.)}*pow(s,10.)*.38+${gl3('#ffcf8a',1.)}*pow(s,70.)*1.25+${gl3('#ffe9c4',1.)}*pow(s,900.)*4.;}
vec2 kPano(vec3 d){return vec2(atan(d.x,d.z)/6.2831853+.5,(asin(clamp(d.y,-1.,1.))*57.29578+2.)/47.);}
vec4 kCloud(vec3 d,float lod){vec2 u=kPano(d);if(u.y>1.)return vec4(0.);vec4 c=textureLod(kCld,u,lod);c.rgb=kLin(c.rgb/max(c.a,.004))*c.a*4.;c*=1.-smoothstep(.8,1.,u.y);return c;}
vec3 kAmb(vec3 n,vec3 P){vec3 s=normalize(vec3(kSun.x,.12,kSun.z));float u=n.y*.5+.5,f=.5+.5*dot(n,s);vec3 c=mix(${gl3('#d9a878',.36)},${gl3('#8fb4e6',.86)},smoothstep(.05,1.,u));return c+mix(${gl3('#c79ab8',.30)},${gl3('#ffb56e',.62)},f*f)*(1.-n.y*n.y*.8);}
vec3 kEnv(vec3 d,float r,vec3 P){vec3 e=vec3(d.x,max(d.y,.004),d.z);e=normalize(e);vec3 c=kSkyC(e);vec4 k=kCloud(e,1.+r*7.);c=c*(1.-k.a)+k.rgb;c=min(c,vec3(9.));
 c=mix(${gl3('#7d94a8',.75)},c,smoothstep(.015,.075+r*.3,d.y));vec3 g=mix(${gl3('#c79a68',.55)},${gl3('#6b5a58',.35)},smoothstep(-.05,-.7,d.y));return mix(g,c,smoothstep(-.03-.5*r,.02+.5*r,d.y));}
vec3 kHaze(vec3 c,vec3 P){vec3 e=P-cameraPosition;float d=length(e);e/=d;float f=1.-exp(-pow(max(0.,d-26.)*.0021,1.25));vec3 k=kSkyC(normalize(vec3(e.x,.028+max(e.y,0.),e.z)));return mix(c,min(k,vec3(3.))*vec3(.92,.94,1.),min(f,.93));}
`+KPBR;
LOOK.after='outgoingLight+=em;';
const EM='vec3 em=vec3(0.);';
LOOK.surf={
 plain:EM+'m.r=.55;m.c=.15;',plainT:EM+'m.r=.55;m.c=.2;',
 move:EM+`float kd=floor(kM.x+.5),h=kM.y,near=smoothstep(70.,12.,fogDepth);vec3 L=kO;
  if(kd==1.){float g=texture2D(kDet,vec2(L.x*.11+h*5.,(L.y+L.z)*.33+h*3.)).r;m.a*=mix(.55,1.28,g)*mix(.9,1.1,h);m.r=.62-.2*g;m.n=kBump(kP,m.n,g*.02*near);}
  else if(kd==0.){float q=texture2D(noi,L.xy*.21+h).r*.6+texture2D(noi,L.xz*.5+h).b*.4,g=texture2D(kDet,vec2(L.x*.08+h,(L.y+L.z)*.2)).r;m.a*=mix(.86,1.08,q)*mix(.94,1.05,g);m.r=.42;m.c=.3;}
  else if(kd==2.){m.t=.95;m.r=.42;m.c=.12;m.a*=vec3(1.,1.02,.9)*mix(.8,1.18,h);}
  else if(kd==3.){float g=texture2D(kDet,L.xy*.5).g;m.t=.75;m.r=.9;m.f=.25;m.a*=.88+.24*g;}
  else if(kd==4.){float q=texture2D(noi,kP.xz*.13+kP.y*.21).r,g=texture2D(kDet,vec2(kP.x+kP.z,kP.y*1.7)*.16).a;m.a*=.62+.5*q+.28*g;m.r=.85;m.n=kBump(kP,m.n,(q*.5+g*.16)*near);}
  else if(kd==5.){float g=texture2D(kDet,vec2(L.x*.2+h,(L.y+L.z)*.9)).r;m.a*=.5+.8*g;m.r=.9;m.n=kBump(kP,m.n,g*.05*near);}
  else if(kd==6.){m.m=.92;m.r=.24;}
  else if(kd==7.){m.a*=.35;m.r=.1;m.c=1.;}
  else if(kd==8.){float g=texture2D(kDet,L.xy*.6+h).g;m.f=.9;m.r=.95;m.a*=.75+.5*g;}
  else if(kd==9.){float g=texture2D(kDet,vec2(L.y*1.5,L.x*.13)).r,k=abs(fract(L.x*1.9+.12*sin(L.y*12.6))-.5);m.a*=(.6+.75*g)*mix(.62,1.05,smoothstep(.02,.2,k));m.r=.85;m.n=kBump(kP,m.n,(g*.02+smoothstep(0.,.3,k)*.05)*near);}
  else if(kd==10.){em=m.a*vec3(5.,3.6,1.9);}`,
 road:EM+`float l=vR.x,d=vR.y,pw=.74,q=d/pw,id=floor(q),x=fract(q)-.5,near=smoothstep(55.,7.,fogDepth),fw=fwidth(q),g=texture2D(kDet,vec2(l*.085+kHash(id)*9.,q*.115+kHash(id)*.4)).r,g2=texture2D(kDet,vec2(l*.31+kHash(id+3.)*9.,q*.3)).r;
  vec3 gr=kGrad(kP,m.n,d),Td=gr/max(length(gr),1e-4);float dust=smoothstep(5.6,9.6,abs(l)+(texture2D(noi,vR.xy*.105).r-.5)*5.5),fine=1.-smoothstep(.12,.5,fw),e=smoothstep(.34,.5,abs(x));
  m.a*=mix(mix(.72,1.22,g*.65+g2*.35)*mix(.90,1.08,kHash(id+7.)),1.,dust*.8)*vec3(1.02,.97,.90);
  float gap=smoothstep(.455-fw,.5,abs(x))*fine;m.a*=1.-gap*.55*(1.-dust*.5);
  m.n=normalize(m.n+Td*((kHash(id)-.5)*.045+e*e*sign(x)*.22*fine*(1.-dust*.6)));m.n=kBump(kP,m.n,g*.004*near*(1.-dust));
  m.r=mix(mix(.27,.44,g),.8,dust);m.c=.45*(1.-dust)*(1.-gap);`,
 planks:EM+'float g=texture2D(kDet,vec2(vR.x*.085,vR.y*.19)).r;m.a*=mix(.66,1.26,g);m.r=.42;m.c=.3;',
 deck:EM+'float g=texture2D(kDet,vec2(vG.x*.09+vG.y*.06,vG.y*.2)).r;m.a*=mix(.78,1.18,g);m.r=.4;m.c=.35;',
 kerb:EM+`float dd=vR.y,w=fwidth(dd)*.7+.01,f=abs(fract(dd/per)-.5)*per-per*.25;vec3 kc=mix(${gl3('#e0301f',1.)},${gl3('#fff1de',1.)},smoothstep(-w,w,f));m.a=mix(m.a,kc*(.86+.2*texture2D(noi,vR.xy*.31).b),.85);m.r=.92;m.c=0.;em=m.a*.10;`,paint:EM+'m.r=.5;m.c=.15;',
 sand:EM+`float near=smoothstep(60.,8.,fogDepth);vec4 n=texture2D(noi,vG*.021),w=texture2D(noi,vG*.13),f=texture2D(kDet,vG*.35);float grass=smoothstep(.40,.56,vC.z+(w.r-.5)*.62);
  float rp=texture2D(noi,vG*.06).g*2.6,ph=dot(vG,vec2(1.25,1.9))+rp*3.+w.r*1.7,h=pow(.5+.5*sin(ph*1.7),1.6)*.045*(1.-grass)*smoothstep(.2,.6,n.b)+f.a*.012+w.g*.10;
  m.n=kBump(kP,m.n,h*near);m.a*=mix(vec3(1.),vec3(.98,.90,.80),1.-grass)*(.90+.2*f.a);m.r=.92;m.f=.12;
  float damp=smoothstep(6.4,1.0,vC.x+(w.g-.5)*2.6)*step(-90.,vP.y),mir=smoothstep(3.6,.8,vC.x+(w.g-.5)*1.6);m.a*=mix(1.,.62,damp);m.r=mix(m.r,.16,mir);m.c=mir*.9;m.n=normalize(mix(m.n,vec3(0.,1.,0.),mir*.85));
  float sp=step(.9965,texture2D(noi,vG*3.1).a)*step(.4,texture2D(noi,vG*1.7+cameraPosition.xz*.02).b);em=vec3(1.,.85,.6)*sp*near*2.2*(1.-grass)*(1.-damp);`,
 bed:EM+'m.r=.4;m.c=.4;',searoad:EM+'m.r=.4;m.c=.4;',
 thing:EM+'m.r=.32;m.c=.8;em=m.a*.16;',
 kart:EM+`float g=texture2D(kDet,kO.xy*1.6+kO.z).g;if(vS<.5){m.f=1.;m.r=.95;m.a*=.72+.6*g;}else if(vS<1.5){m.r=.34;m.c=1.;}else if(vS<2.5){m.r=.62;m.c=.12;}else{m.m=.95;m.r=.22;m.a=m.a*.8+.12;}
  em=(m.a+.012)*(1.-m.m)*(${gl3('#ffe6cf',.95)}*pow(max(dot(m.n,normalize(V+vec3(0.,.5,0.))),0.),1.3)+${gl3('#c9c4ff',.12)});`,
};
// the sky: colours from the sun outwards, a panorama of tall clouds, and thin streaks high up that move faster
LOOK.sky=()=>{const m=new T.Mesh(new T.SphereGeometry(1300,48,24),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,fog:false,uniforms:{...U,...LU},vertexShader:'varying vec3 d,kP,kO;varying vec2 kM;void main(){d=position;kP=(modelMatrix*vec4(position,1.)).xyz;kO=vec3(0.);kM=vec2(0.);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:'varying vec3 d;uniform float t;uniform sampler2D noi;'+KLIB()+`void main(){vec3 e=normalize(kP-cameraPosition);vec3 c=kSkyC(vec3(e.x,max(e.y,0.),e.z));
  float h=max(e.y,0.);vec2 u=e.xz/(h+.12);float s=max(dot(e,kSun),0.);
  // streaks of ice cloud, two sheets at different speeds
  float a=texture2D(noi,u*vec2(.026,.075)+vec2(t*.0016,0.)).r*.6+texture2D(noi,u*vec2(.09,.24)+vec2(t*.0022,t*.0004)).g*.28+texture2D(noi,u*vec2(.3,.8)).b*.12,b=smoothstep(.47,.80,a)*smoothstep(.05,.26,h);
  c=mix(c,mix(${gl3('#e9c3cf',1.05)},${gl3('#ffe3b8',2.3)},clamp(pow(s,3.)+.18,0.,1.)),b*.62);
  float disc=smoothstep(.99972,.99984,s);c+=${gl3('#fff0cf',1.)}*disc*34.;
  vec4 k=kCloud(e,0.);c=c*(1.-k.a)+k.rgb;gl_FragColor=vec4(c,1.);}`}));m.material.lkOwn=1;m.material.lkSky=1;m.renderOrder=-3;m.frustumCulled=false;W.add(m)};
LOOK.clouds=()=>{};LOOK.ridges=()=>{};
// the sea: clear and green over the sand, deep blue further out, a mirror for the sky, and a path of light under the sun
LOOK.puffF=`uniform vec3 kSunC;void main(){float d=length(q),a;vec3 o=kLin(k);
  if(n<1.){a=(1.-abs(q.x))*(1.-q.y*q.y);a=smoothstep(0.,.8,a);o=mix(o*4.,vec3(9.,7.,4.5),smoothstep(.55,1.,a));gl_FragColor=vec4(o*a,a*.5);return;}
  if(n<2.){vec2 p=q*.23+j*7.;float m=texture2D(noi,p).r*.6+texture2D(noi,p*2.7).g*.4,r=d+(m-.5)*.75;a=smoothstep(1.,.12,r)*.5*smoothstep(0.,.6,l);vec3 N=normalize(vec3(q+(m-.5)*.9,sqrt(max(.05,1.-d*d))));float w=clamp(N.y*.6+.55,0.,1.);o=mix(o,vec3(1.),.35)*mix(${gl3('#8f9fd0',.95)},${gl3('#ffd9a8',2.1)},w);gl_FragColor=vec4(o*a,a);return;}
  if(n<3.){a=smoothstep(1.,.05,d);float c=smoothstep(.62,.0,d)*l;vec3 h=mix(o*3.2,vec3(11.,7.6,3.4),c);a*=a*smoothstep(0.,.35,l);gl_FragColor=vec4(h*a,a*.35);return;}
  if(n<4.){a=step(max(abs(q.x),abs(q.y))+abs(q.x*q.y)*.35,.92);o*=1.3;}
  else if(n<5.){a=smoothstep(.5,.84,d)*(1.-smoothstep(.84,1.,d))*l;gl_FragColor=vec4(o*3.*a,a*.4);return;}
  else if(n<6.){a=smoothstep(0.,1.,1.-abs(q.x))*smoothstep(1.,.0,abs(q.y))*.55*smoothstep(0.,.3,l)*smoothstep(1.,.8,l);gl_FragColor=vec4(vec3(1.,.93,.82)*1.6*a,a*.3);return;}
  else{float w=atan(q.x,q.y),p=abs(mod(w+.6283,1.2566)-.6283),e=.4/max(.4*cos(p)+.76*sin(p),.01)*.98;a=step(d,e);o*=2.;}
  if(a<.01)discard;gl_FragColor=vec4(o*a,a);}`;
LOOK.fur={n:8,len:.042,fine:88,shade:'mix(.84,1.12,vH)*mix(.94,1.06,h)'};LOOK.surf.fur=EM+`m.f=1.;m.r=.95;em=(m.a+.01)*(${gl3('#ffe6cf',.95)}*pow(max(dot(m.n,normalize(V+vec3(0.,.5,0.))),0.),1.3)+${gl3('#c9c4ff',.12)});`;
LOOK.water=still=>{const m=new T.ShaderMaterial({side:T.DoubleSide,uniforms:{...U,...LU,...(still?{tide:{value:-.36}}:{}),skyC:{value:new T.Color(0xc6ecec)},still:{value:still?1:0}},vertexShader:'attribute vec3 gd;varying vec3 vC,kP,kO;varying vec2 vG,kM;uniform float t;void main(){vC=gd;vG=position.xz;kO=vec3(0.);kM=vec2(0.);vec3 p=position;p.y+=.075*sin(t*.8+p.x*.035)+.05*sin(t*.53+p.z*.05);vec4 w=modelMatrix*vec4(p,1.);kP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',
 fragmentShader:'varying vec3 vC;varying vec2 vG;uniform float t,lo,tide;uniform sampler2D noi;'+KLIB()+`void main(){vec3 e=kP-cameraPosition;float far=length(e);vec3 V=-e/far;float dp=max(tide-vC.x+.04,0.),d=dp<3.64?sqrt(max(0.,dp+.36)*25.)-3.:7.+(dp-3.64)*5.;
  vec4 a=texture2D(kWav,vG*.017+t*vec2(.008,.0045)),b=texture2D(kWav,vG.yx*.047+t*vec2(-.013,.010)),c=texture2D(kWav,vG*.16+t*vec2(.026,-.021));float fd=smoothstep(12.,240.,far),sh=smoothstep(.1,2.2,dp);
  vec2 s=((a.rg*2.-1.)*.17+(b.rg*2.-1.)*.15*(1.-fd*.6)+(c.rg*2.-1.)*.10*(1.-fd))*mix(.45,1.,sh);vec3 N=normalize(vec3(-s.x,1.,-s.y));float nv=max(dot(N,V),.02),F=.02+.90*pow(1.-min(1.,nv+.07+.09*fd),5.);
  vec3 R=reflect(-V,N);R.y=abs(R.y)+.05+.20*fd;vec3 rf=kEnv(normalize(R),.0,kP);vec2 su=gl_FragCoord.xy/kRes;vec4 q=textureLod(kRef,clamp(su+vec2(s.x*.10,-abs(s.y)*.16)*mix(1.,.35,fd),.002,.998),1.+fd);rf=mix(rf,min(q.rgb,vec3(6.)),1.-smoothstep(.90,.96,q.a));
  vec3 L=${gl3('#ffc27a',3.7)},sand=${gl3('#f0cf9c',1.)}*(.8+.35*texture2D(noi,vG*.11).r),ex=exp(-dp*vec3(1.05,.30,.24)*(1.+.6/max(V.y+.25,.3)));
  float net=min(texture2D(kWav,vG*.085+t*.010).a,texture2D(kWav,vG*.11-t*.012+.3).a);
  vec3 body=mix(${gl3('#22c4b0',1.0)},${gl3('#0a6d96',.95)},smoothstep(.6,6.5,dp+a.b*1.2)),und=sand*(L*.30+kAmb(vec3(0.,1.,0.),kP)*.75+L*net*1.2*exp(-dp*.8)*smoothstep(90.,15.,far))*ex+body*(1.-ex)*(.75+.5*pow(max(dot(-V,kSun),0.),2.));
  // light shining through the tops of the waves
  und+=${gl3('#7ff0c8',.5)}*smoothstep(.55,.95,a.b*.6+b.b*.4)*sh*(1.-fd)*pow(max(dot(-V,kSun),0.),2.);
  vec3 o=mix(und,rf,F);
  vec3 H=normalize(V+kSun);float nh=max(dot(N,H),0.),sw=kShade(kP,vec3(0.,1.,0.),lo>9.?0.:1.);o+=L*min(kGGX(nh,.17+.10*fd),60.)*.05*sw;float gl=pow(c.b*.5+b.b*.5,3.);o+=L*6.*smoothstep(.30,.42,gl)*pow(nh,60.)*sw;
  // foam: a lacy edge that comes and goes, and broken lines rolling in
  float n1=texture2D(noi,vG*.17+vec2(-t*.02,t*.016)).g,n2=texture2D(noi,vG*.62+t*.01).r,lace=smoothstep(.30,.75,n1*.55+n2*.45),roll=pow(.5+.5*sin(d*.55+t*.62+a.b*5.),14.)*smoothstep(20.,5.,d)*smoothstep(1.2,3.,d),edge=smoothstep(1.7+sin(t*.7+a.b*9.)*.8,-.3,d+(n1-.5)*2.2);
  float fm=clamp(edge*(.45+.55*lace)+roll*smoothstep(.40,.62,n1*.6+n2*.4)*.85,0.,1.)*step(-6.,d);o=mix(o,(L*.55*sw+kAmb(vec3(0.,1.,0.),kP))*vec3(.96,.97,1.),fm);
  gl_FragColor=vec4(kHaze(o,kP),kDepth(kP));}`});m.lkOwn=1;m.lkWater=1;return m};
// colour grading: gentle glow, rays, cool shade against warm light, darker corners
LOOK.finalM=finalPass(`
 vec3 tone(vec3 c){float x=min(c.r,min(c.g,c.b)),o=x<.08?x-6.25*x*x:.04;c-=o;float p=max(c.r,max(c.g,c.b)),s=.72;if(p<s)return c;float d=1.-s,n=1.-d*d/(p+d-s);c*=n/p;return mix(c,vec3(n),1.-1./(.16*(p-n)+1.));}
 void main(){vec4 q=texture2D(a,u);vec3 c=q.rgb;float o=texture2D(ao,u).r;c*=mix(vec3(o),vec3(1.),.12)*mix(vec3(.93,.96,1.06),vec3(1.),o);
  vec3 g=texture2D(glow,u).rgb;c+=g*.030;c+=texture2D(rays,u).rgb*vec3(1.,.78,.50)*.13;
  c*=1.02;float l=dot(c,vec3(.25,.6,.15));c=mix(vec3(l),c,1.14);c+=vec3(-.006,.001,.012)*(1.-smoothstep(0.,.30,l));c=pow(max(c,0.),vec3(1.10,1.08,1.05))*1.08;
  vec2 v=u-.5;c*=1.-dot(v,v)*.42;c=tone(c);c=mix(c*12.92,1.055*pow(max(c,0.),vec3(1./2.4))-.055,step(.0031308,c));gl_FragColor=vec4(c+(fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.067,.0058))))-.5)/255.,1.);}`);
LU.kCld.value=artT('clouds',{premultiplyAlpha:true});
