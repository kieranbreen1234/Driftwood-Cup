/* ---------- style C: a little world made by hand. Craft sticks, felt, paper, wool, twine and resin on a table, under one soft studio lamp ---------- */
Object.assign(LOOK,{id:'c',soft:.055,mirror:2,cut:1.25,aoR:1.5,glow:1.7,near:120,spread:.85,extra:[2,2,4],cableR:.2,cableC:0xe2c48e,cableK:STRAW,sunK:CLOTH,tuft:{a:0x4d8a52,b:0xa9c96a}});
{const t=TRACKS[0],a=62/57.29578,e=44/57.29578;t.sun=[0xffffff,1,Math.sin(a)*Math.cos(e)*100,Math.sin(e)*100,Math.cos(a)*Math.cos(e)*100];t.haze=0xf6e4cc;t.soft=2.6;t.fog=[170,820]}
LU.kSunC.value.set(...lin3('#fff0da',1.62));
const CKEY=[62,44].map(v=>v/57.29578);
LOOK.lib=`
vec3 kSkyC(vec3 d){float h=clamp(d.y,0.,1.);return mix(mix(${gl3('#f7dcc0',.93)},${gl3('#bfe3e0',.90)},smoothstep(.0,.20,h)),${gl3('#6fbfcb',.86)},smoothstep(.12,.75,h));}
vec2 kPano(vec3 d){return vec2(atan(d.x,d.z)/6.2831853+.5,(asin(clamp(d.y,-1.,1.))*57.29578+2.)/47.);}
vec4 kCloud(vec3 d,float lod){vec2 u=kPano(d);if(u.y>1.)return vec4(0.);vec4 c=textureLod(kCld,u,lod);c.rgb=kLin(c.rgb/max(c.a,.004))*c.a*1.5;return c;}
vec3 kAmb(vec3 n,vec3 P){float u=n.y*.5+.5,s=.5+.5*dot(n,vec3(${Math.sin(CKEY[0]).toFixed(3)},0.,${Math.cos(CKEY[0]).toFixed(3)}));return mix(${gl3('#d9a883',.34)},${gl3('#dff0ff',.56)},u)*mix(vec3(.72,.80,1.02),vec3(1.12,1.04,.94),s);}
// what shiny things show: a pale room, and the big soft window the light comes from
vec3 kEnv(vec3 d,float r,vec3 P){vec3 L=kSun,X=normalize(cross(vec3(0.,1.,0.),L)),Y=cross(L,X);float z=dot(d,L),k=.015+r*.5;vec2 q=vec2(dot(d,X),dot(d,Y))/max(z,.001);vec2 w=smoothstep(vec2(.42,.34)+k,vec2(.42,.34)-k,abs(q));float bar=1.-(smoothstep(.030+k*.4,.012,abs(q.x))+smoothstep(.030+k*.4,.012,abs(q.y)))*step(r,.3);
 float win=z>0.?w.x*w.y*clamp(bar,0.,1.):0.;vec3 c=mix(mix(${gl3('#e9c9a6',.52)},${gl3('#fff4e2',.80)},smoothstep(-.05,.35,d.y)),${gl3('#cfe6ea',.95)},smoothstep(.3,1.,d.y));c=mix(${gl3('#b98f68',.42)},c,smoothstep(-.06-r*.5,.03+r*.5,d.y));return c+win*vec3(6.4,6.1,5.6)*(1.-r*.75);}
vec3 kHaze(vec3 c,vec3 P){vec3 e=P-cameraPosition;float d=length(e);float f=1.-exp(-pow(max(0.,d-60.)*.0016,1.3));return mix(c,${gl3('#f3dcc2',.92)},min(f,.62));}
float kFib(vec2 p){return texture2D(kDet,p).g;}
`+KPBR;
LOOK.after='outgoingLight+=em;';
const EM='vec3 em=vec3(0.);',THREAD=(k)=>`{vec2 s=${k};`;
// felt: little hairs every way, a soft edge, no shine
const FELT=(uv,sc='1.')=>`{float g=kFib(${uv});m.a*=.70+.62*g;m.r=1.;m.f=.85;m.n=kBump(kP,m.n,g*.035*${sc}*near);}`;
LOOK.surf={
 plain:EM+'m.r=.6;m.c=.1;',plainT:EM+'m.r=.7;',
 move:EM+`float kd=floor(kM.x+.5),h=kM.y,near=smoothstep(80.,10.,fogDepth);vec3 L=kO;
  if(kd==1.){float g=texture2D(kDet,vec2(L.x*.07+h*5.,(L.y+L.z)*.24+h*3.)).r;m.a=mix(m.a,${gl3('#d9ab74',1.)},.35)*mix(.62,1.25,g);m.r=.72;m.n=kBump(kP,m.n,g*.03*near);}
  else if(kd==0.){float g=texture2D(kDet,vec2(L.x*.06+h*3.,(L.y+L.z)*.2)).r,b=texture2D(kDet,vec2(L.x*.12+h,(L.y+L.z)*.3)).b,p=texture2D(kDet,L.xy*.22+L.z*.1).a;m.a*=mix(.86,1.10,b)*mix(.95,1.04,p);m.a=mix(m.a,m.a*${gl3('#e7b98a',1.)}*1.15,smoothstep(.80,.92,g)*.5);m.r=.55;m.c=.16;m.n=kBump(kP,m.n,(b*.018+p*.012)*near);}
  else if(kd==2.){float g=kFib(L.xz*.34+h);m.a*=.72+.6*g;m.r=1.;m.f=.9;m.t=.12;m.n=kBump(kP,m.n,g*.04*near);
    float st=smoothstep(.055,.035,abs(L.y))*smoothstep(.30,.24,abs(fract(L.x*2.1)-.5))*step(.001,L.z)*near;m.a=mix(m.a,${gl3('#fff3d6',1.)},st);}
  else if(kd==3.){float w=sin(L.x*95.)*sin(L.y*95.),g=kFib(L.xy*.4);m.a*=(.86+.24*g)*(1.+.05*w*near);m.r=.95;m.f=.5;m.t=.22;}
  else if(kd==4.){float q=texture2D(noi,kP.xz*.16+kP.y*.2).r,p=texture2D(kDet,vec2(kP.x+kP.z,kP.y*1.6)*.12).a;m.a*=.70+.45*q+.2*p;m.r=.8;m.c=.08;m.n=kBump(kP,m.n,(q*.4+p*.1)*near);}
  else if(kd==5.){float a=fract(L.x*3.1+L.y*2.),k=abs(a-.5)*2.;m.a*=mix(1.12,.55,k*k)*(.85+.3*kFib(L.xy*vec2(.5,1.)));m.r=.95;m.f=.5;m.n=kBump(kP,m.n,-(k*k)*.045*near);}
  else if(kd==6.){m.m=.85;m.r=.26;m.a*=vec3(1.05,.97,.85);}
  else if(kd==7.){m.r=.08;m.c=1.;}
  else if(kd==8.){float g=kFib(L.xy*.5+h);m.a*=.7+.6*g;m.r=1.;m.f=1.;}
  else if(kd==9.){float a=fract(L.x*4.2+L.y),k=abs(a-.5)*2.,s=abs(fract(L.y*9.+L.x*4.2*2.)-.5)*2.;m.a=mix(${gl3('#d8b07a',1.)},${gl3('#b98650',1.)},s*.6)*mix(1.15,.42,k*k);m.r=.95;m.f=.45;m.n=kBump(kP,m.n,(-(k*k)*.10+s*.02)*near);}
  else if(kd==10.){em=m.a*vec3(2.4,1.9,1.2);}`,
 // craft sticks laid side by side, with round ends, little brass nails and brushed-on paint
 road:EM+`float l=vR.x,d=vR.y,ab=abs(l),pw=1.02,q=d/pw,id=floor(q),x=fract(q)-.5,fw=fwidth(q),near=smoothstep(60.,8.,fogDepth),fine=1.-smoothstep(.16,.62,fw),len=7.4,k=(l+kHash(id)*len)/len,i2=floor(k)+id*17.,y=(fract(k)-.5)*len;
  float g=texture2D(kDet,vec2(l*.05+kHash(i2)*9.,x*pw*.13+kHash(i2+2.)*7.)).r;float kh=kHash(i2+5.);vec3 w=mix(${gl3('#b57f49',1.)},${gl3('#efcf9c',1.)},smoothstep(.1,.85,g))*mix(.80,1.14,kh)*mix(vec3(1.04,1.01,.95),vec3(1.05,.92,.78),kHash(i2+8.));
  vec2 b=vec2(abs(y)-(len*.5-pw*.5),abs(x)*pw);float rr=b.x>0.?length(b):b.y,R0=pw*.5,af=fw*pw,ed=smoothstep(R0-.12-af,R0-.01,rr)*fine,hole=smoothstep(R0-.034-af,R0-.006,rr)*fine;
  vec3 gr=kGrad(kP,m.n,d),Td=gr/max(length(gr),1e-4),Tl=normalize(cross(m.n,Td));float fl=dot(kGrad(kP,m.n,l),Tl)<0.?-1.:1.;vec2 dr=normalize(vec2(max(b.x,0.)*sign(y),x*pw)+1e-5);
  // paint: a line either side and dashes down the middle
  float brs=texture2D(kDet,vec2(l*.2,d*.05)).b,wl=fwidth(l)+.012,E=smoothstep(.24+wl,.24-wl,abs(ab-8.05)),D=smoothstep(.21+wl,.21-wl,ab)*smoothstep(2.4,2.36,abs(fract(d/per)-.5)*per);
  m.a=mix(w,vec3(.93,.90,.84)*(.9+.12*g),E*smoothstep(.12,.35,brs+.12));m.a=mix(m.a,kLin(paint)*(.86+.2*g),D*smoothstep(.12,.35,brs+.1));
  m.a*=1.-hole*.80;m.n=normalize(m.n+(Tl*fl*dr.x+Td*dr.y)*ed*.75*(1.-hole*.5));m.n=kBump(kP,m.n,g*.012*near);m.r=.62;m.c=.12*(1.-hole);
  vec2 nq=vec2(abs(y)-(len*.5-pw*.62),x*pw);float nr=length(nq),nl=smoothstep(.115,.095,nr)*smoothstep(46.,18.,fogDepth);if(nl>0.){m.a=mix(m.a,vec3(.72,.50,.22),nl);m.m=nl*.9;m.r=mix(m.r,.3,nl);m.n=normalize(m.n+(Tl*fl*nq.x*sign(y)+Td*nq.y)*9.*nl);}
  // grains of sand along the sides
  float n0=texture2D(noi,vR.xy*.105).r,sp=texture2D(kDet,vR.xy*.42).a,sa=smoothstep(6.4,9.9,ab+(n0-.5)*5.);float gs=smoothstep(1.02-sa*.92,1.10-sa*.92,sp+.12);m.a=mix(m.a,${gl3('#ecd0a0',1.)}*(.72+.6*texture2D(kDet,vR.yx*.6).a),gs);m.r=mix(m.r,.95,gs);m.c*=1.-gs;m.m*=1.-gs;`,
 planks:EM+'float g=texture2D(kDet,vec2(vR.x*.06,vR.y*.15)).r;m.a*=mix(.66,1.26,g);m.r=.66;m.c=.1;',
 deck:EM+'float g=texture2D(kDet,vec2(vG.x*.06+vG.y*.05,vG.y*.15)).r;m.a*=mix(.76,1.2,g);m.r=.66;m.c=.1;',
 // felt edging, sewn down with thick white thread
 kerb:EM+`float near=smoothstep(80.,10.,fogDepth),x=abs(abs(vR.x)-${(HW+.5).toFixed(2)})*2.,dd=vR.y,w=fwidth(dd)*.7+.01,f=abs(fract(dd/per)-.5)*per-per*.25;m.a=mix(kLin(kA),kLin(kB),smoothstep(-w,w,f));${FELT('vec2(vR.x,dd)*.36','1.4')}
  m.a*=1.-.45*smoothstep(.1,.0,abs(f))*near;float s=smoothstep(.17,.11,abs(x-.60))*smoothstep(.31,.26,abs(fract(dd*1.55)-.5));vec3 th=mix(${gl3('#fff6e4',1.)},${gl3('#d9473a',1.)},smoothstep(-w,w,f)*.0);m.a=mix(m.a,th*(.8+.2*sin(dd*60.+x*30.)),s*near);m.n=kBump(kP,m.n,s*.05*near);`,
 paint:EM+'float g=texture2D(kDet,vG*.13).b;m.a*=.9+.2*g;m.r=.6;',
 sand:EM+`float near=smoothstep(70.,8.,fogDepth);vec4 n=texture2D(noi,vG*.021),w=texture2D(noi,vG*.13);float f=texture2D(kDet,vG*.33).a,f2=texture2D(kDet,vG.yx*.71).a,grass=smoothstep(.44,.52,vC.z+(w.r-.5)*.5);
  float ph=dot(vG,vec2(.9,1.3))+n.g*9.+w.r*1.5,rp=pow(.5+.5*sin(ph*1.5),1.4)*.10*smoothstep(.25,.6,n.b);vec3 sd=mix(${gl3('#e2bd86',1.)},${gl3('#fbe6bf',1.)},f*.65+f2*.35)*(.90+.2*n.r);sd*=1.-.5*smoothstep(.86,.95,f2);
  float gf=kFib(vG*.16);vec3 gs=mix(${gl3('#5d9a55',1.)},${gl3('#a8cc6c',1.)},gf*.7+.3*w.g);m.a=mix(sd,gs,grass);m.r=.95;m.f=.15+.7*grass;m.n=kBump(kP,m.n,((f*.045+f2*.03+rp)*(1.-grass)+(gf*.07+.25*smoothstep(.44,.52,vC.z+(w.r-.5)*.5))*grass)*near);
  float damp=smoothstep(4.6,1.4,vC.x+(w.g-.5)*2.);m.a*=mix(1.,.72,damp*(1.-grass));m.c=damp*.35*(1.-grass);
  float sp=step(.992,texture2D(noi,vG*2.3).a);em=vec3(1.,.95,.85)*sp*near*1.4*(1.-grass)*pow(max(dot(normalize(vec3(kHash2(floor(vG*18.))-.5,.6,kHash2(floor(vG*18.)+7.)-.5)),normalize(V+kSun)),0.),30.);`,
 bed:EM+'m.r=.5;m.c=.4;',searoad:EM+'m.r=.5;m.c=.4;',
 thing:EM+'m.r=.42;m.c=.7;em=m.a*.12;',
 // karts: enamelled tin and turned wood. Drivers: felted wool
 kart:EM+`float near=1.,g=kFib(kO.xy*1.5+kO.z);if(vS<.5){m.f=1.;m.r=1.;m.a*=.72+.6*g;m.n=kBump(kP,m.n,g*.012);}else if(vS<1.5){m.r=.36;m.c=1.;m.a*=.96+.08*texture2D(kDet,kO.xy*.6).b;}else if(vS<2.5){m.r=.7;m.c=.1;}else{m.m=.9;m.r=.28;m.a=m.a*.85+.08;}em=m.a*(1.-m.m)*.10;`,
 fur:EM+'m.f=1.;m.r=1.;em=m.a*.06;',
};
LOOK.fur={n:7,len:.036,fine:70,shade:'mix(.80,1.14,vH)*mix(.90,1.08,h)'};
// palm leaves cut from felt: one piece each, with snips along both edges and a seam down the middle
function feltLeaf(e,L,k,old,o={}){const v=[],c=[],ix=[],lp=[],n=k*2,A=new T.Color(old>.6?0x3f8a4f:0x5aa757),B2=new T.Color(old>.6?0x6aa84e:0x97cb5c),q=new T.Color();let y=0,z=0,a=e;const W=(o.wide||1.15);for(let i=0;i<=n;i++){const u=i/n,w=W*Math.sin(Math.PI*Math.min(1,.10+u*.88))**.75*(i%2&&i<n?.60:1)+.02,fold=.32+.25*u;q.copy(A).lerp(B2,u*.7+(i%2?.0:.1));for(const s of[-1,-.5,0,.5,1]){v.push(s*w,y-Math.abs(s)*w*fold*(1-.3*Math.abs(s)),z-(i%2?0:Math.abs(s)*-.16));lp.push(u*L,s*w,1);c.push(q.r,q.g,q.b)}if(i)for(let j=1;j<5;j++){const b=i*5+j;ix.push(b-6,b-5,b,b-6,b,b-1)}y+=Math.sin(a)*L/n;z+=Math.cos(a)*L/n;a-=(1.7)/n*(.45+u*1.1)}const g=geoOf(v,null,c,ix);g.setAttribute('lp',new T.Float32BufferAttribute(lp,3));return g}
LOOK.palm={leaf:feltLeaf,leaves:11,k:9,len:5.0,wide:1.05,nuts:4,nut:0x8a5a38};
// backdrop: a painted paper sky, hills cut from coloured paper, a paper sun, and cotton clouds hung on threads
LOOK.sky=()=>{const m=new T.Mesh(new T.SphereGeometry(1300,48,24),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,fog:false,uniforms:{...U,...LU},vertexShader:'varying vec3 kP,kO;varying vec2 kM;void main(){kP=(modelMatrix*vec4(position,1.)).xyz;kO=vec3(0.);kM=vec2(0.);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:'uniform float t;uniform sampler2D noi;'+KLIB()+`
 float hill(float a,float s){return .5+.27*sin(a*3.+s)+.18*sin(a*7.+s*2.3)+.10*sin(a*13.+s*3.1);}
 // one sheet of paper: white where it was torn, and a shadow on what lies behind it
 vec3 sheet(vec3 c,vec3 p,float a,float el,float base,float hgt,float s,vec2 u){float r=(texture2D(noi,u*vec2(9.,3.)+s).g-.5)*.32+(texture2D(noi,u*vec2(41.,9.)+s).r-.5)*.16,H=base+hgt*hill(a,s),Hs=base+hgt*hill(a+.022,s)+.55;c*=1.-.34*smoothstep(Hs+.55,Hs-.7,el);float e=el-H-r*.55,w=fwidth(el)*.8+.01;c=mix(c,vec3(.95,.92,.87),smoothstep(w,-w,e-.24-r*.30));return mix(c,p*(.92+.16*texture2D(kDet,u*vec2(46.,6.)).a),smoothstep(w,-w,e));}
 void main(){vec3 e=normalize(kP-cameraPosition);float a=atan(e.x,e.z),el=asin(clamp(e.y,-1.,1.))*57.29578;vec2 u=vec2(a/6.2831853,el/57.);float pa=texture2D(kDet,vec2(a*7.3,el*.127)).a,fi=texture2D(kDet,vec2(a*1.9,el*.033)).g;
  vec3 c=kSkyC(vec3(e.x,max(e.y,0.),e.z));float br=texture2D(kDet,vec2(a*.9,el*.028)).b;c*=(.95+.10*pa)*(.955+.09*br)*(.98+.05*fi);
  // the sun: a disc on a wheel of points, each its own piece of card
  vec2 q=vec2((a+.541)*57.29578*cos(el/57.3),el-13.5);for(int i=0;i<3;i++){float f=float(i),R=i==0?7.6:i==1?5.9:4.1,am=i==0?.90:i==1?.62:0.;vec2 z=q-vec2(-.35,-.42)*(i==2?.8:1.),z2=q;float sp=t*(i==0?.05:-.04)+f;
   float an=atan(z.y,z.x)+sp,rr=length(z),e1=rr-(R+am*(abs(fract(an*(i==0?2.8648:2.5465))-.5)*4.-1.));c*=1.-.30*smoothstep(.75,-.55,e1);an=atan(z2.y,z2.x)+sp;rr=length(z2);e1=rr-(R+am*(abs(fract(an*(i==0?2.8648:2.5465))-.5)*4.-1.));float w=fwidth(el)*.8+.01;
   vec3 p=i==0?${gl3('#f6a04d',1.)}:i==1?${gl3('#fbc65a',1.)}:${gl3('#ffe9a8',1.02)};c=mix(c,vec3(.98,.95,.88),smoothstep(w,-w,e1));c=mix(c,p*(.92+.16*pa),smoothstep(w,-w,e1+.10));}
  c=sheet(c,${gl3('#a3cdd6',.98)},a,el,3.4,8.0,1.3,u);c=sheet(c,${gl3('#5fa9ae',.98)},a,el,1.6,5.8,4.1,u);c=sheet(c,${gl3('#7fb872',.98)},a,el,-.2,4.2,8.2,u);
  vec4 k=kCloud(e,0.);vec4 ks=kCloud(normalize(e+vec3(-.012,.012,.004)),2.);c*=1.-ks.a*.20;c=c*(1.-k.a)+k.rgb;gl_FragColor=vec4(c,1.);}`}));m.material.lkOwn=1;m.material.lkSky=1;m.renderOrder=-3;m.frustumCulled=false;W.add(m)};
LOOK.clouds=()=>{};LOOK.ridges=()=>{};
// the sea: clear resin poured over sand and paint, with a wool edge
LOOK.water=still=>{const m=new T.ShaderMaterial({side:T.DoubleSide,uniforms:{...U,...LU,...(still?{tide:{value:-.36}}:{}),skyC:{value:new T.Color(0xc6ecec)}},vertexShader:'attribute vec3 gd;varying vec3 vC,kP,kO;varying vec2 vG,kM;uniform float t;void main(){vC=gd;vG=position.xz;kO=vec3(0.);kM=vec2(0.);vec3 p=position;p.y+=.06*sin(t*.8+p.x*.035)+.04*sin(t*.53+p.z*.05);vec4 w=modelMatrix*vec4(p,1.);kP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',
 fragmentShader:'varying vec3 vC;varying vec2 vG;uniform float t,lo,tide;uniform sampler2D noi;'+KLIB()+`void main(){vec3 e=kP-cameraPosition;float far=length(e);vec3 V=-e/far;float dp=max(tide-vC.x+.04,0.),d=dp<3.64?sqrt(max(0.,dp+.36)*25.)-3.:7.+(dp-3.64)*5.;
  vec4 a=texture2D(kWav,vG*.021+t*vec2(.006,.0035)),b=texture2D(kWav,vG.yx*.052+t*vec2(-.009,.007));float fd=smoothstep(20.,260.,far);
  vec2 s=(a.rg*2.-1.)*.20+(b.rg*2.-1.)*.12*(1.-fd*.6);vec3 N=normalize(vec3(-s.x,1.,-s.y));float nv=max(dot(N,V),.02),F=.035+.62*pow(1.-min(1.,nv+.05),4.);
  vec3 R=reflect(-V,N);R.y=abs(R.y)+.04;vec3 rf=kEnv(normalize(R),.05,kP);vec2 su=gl_FragCoord.xy/kRes;vec4 q=textureLod(kRef,clamp(su+vec2(s.x*.08,-abs(s.y)*.12)*mix(1.,.4,fd),.002,.998),1.);rf=mix(rf,min(q.rgb,vec3(3.)),(1.-smoothstep(.90,.96,q.a))*.85);
  vec3 sand=${gl3('#f3d9a8',1.)}*(.75+.45*texture2D(kDet,vG*.2).a),ex=exp(-dp*vec3(1.5,.36,.30));float sw=kShade(kP,vec3(0.,1.,0.),1.);vec3 L=kSunC*.72*sw+kAmb(vec3(0.,1.,0.),kP);
  vec3 body=mix(${gl3('#3cc6bd',1.)},${gl3('#0f7f9c',1.)},smoothstep(.4,5.,dp+a.b));body*=.88+.30*smoothstep(.35,.8,a.b*.6+b.b*.4);vec3 o=(sand*ex+body*(1.-ex))*L;o=mix(o,rf,F);
  vec3 H=normalize(V+kSun);o+=kSunC*min(kGGX(max(dot(N,H),0.),.12),30.)*.05*sw;
  // wool: a thick fluffy line at the shore and thinner ones further out
  float n1=texture2D(noi,vG*.09+vec2(-t*.01,t*.008)).g,n2=texture2D(kDet,vG*.30).g,m1=texture2D(noi,vG*.4).r,e0=d-.5-sin(t*.6+n1*9.)*.35+(n1-.5)*2.2,w1=smoothstep(.95,.15,abs(e0)+(n2-.5)*.5+(m1-.5)*.3),e2=abs(fract(d*.115-t*.035+n1*.55)-.5)*8.7,w2=smoothstep(.42,.12,e2+(n2-.5)*.4)*smoothstep(26.,8.,d)*smoothstep(2.4,4.,d)*smoothstep(.40,.56,m1+n1*.4-.15);
  float fm=clamp(w1+w2,0.,1.)*step(-6.,d);vec3 wn=normalize(vec3((n2-.5)*1.1,1.,(m1-.5)*1.1));vec3 wool=vec3(.93,.92,.89)*(.74+.42*n2)*(kSunC*max(dot(wn,kSun),0.)*sw+kAmb(wn,kP));o=mix(o,wool,fm);
  gl_FragColor=vec4(kHaze(o,kP),kDepth(kP));}`});m.lkOwn=1;m.lkWater=1;return m};
LOOK.puffF=`uniform vec3 kSunC;void main(){float d=length(q),a;vec3 o=kLin(k);vec3 N=vec3(q,sqrt(max(.02,1.-min(1.,dot(q,q)))));float lt=clamp(dot(N,normalize(vec3(-.55,.7,.45))),0.,1.);
  if(n<1.){a=(1.-abs(q.x))*(1.-q.y*q.y);a=smoothstep(0.,.5,a);gl_FragColor=vec4(o*1.8*a,a);return;}
  if(n<2.){float m=texture2D(noi,q*.33+j*7.).r*.6+texture2D(noi,q*1.1+j*3.).g*.4,r=d+(m-.5)*.5;a=smoothstep(.90,.66,r)*smoothstep(0.,.45,l)*.95;o=mix(o,vec3(1.,.98,.95),.86)*(.66+.42*lt)*(.88+.24*m);gl_FragColor=vec4(o*a,a);return;}
  if(n<3.){float w=atan(q.y,q.x),r=d*(1.+.13*cos(w*7.+j*20.));a=smoothstep(.88,.84,r)*smoothstep(0.,.12,l);float i1=smoothstep(.60,.57,r),i2=smoothstep(.34,.31,r),pg=.92+.16*texture2D(noi,q*1.7+j).a;o=mix(mix(vec3(.86,.20,.09),o,.35),vec3(1.,.62,.13),i1)*(1.-.35*smoothstep(.72,.60,r)*(1.-i1));o=mix(o,vec3(1.,.90,.52),i2)*(1.-.30*smoothstep(.45,.34,r)*(1.-i2)*i1);gl_FragColor=vec4(o*pg*(.82+.34*lt)*a,a);return;}
  if(n<4.){a=step(max(abs(q.x),abs(q.y))+abs(q.x*q.y)*.35,.92);o*=1.05;}
  else if(n<5.){a=smoothstep(.58,.70,d)*(1.-smoothstep(.88,1.,d))*l;}
  else if(n<6.){a=smoothstep(.2,.7,1.-abs(q.x))*smoothstep(1.,.6,abs(q.y))*.8*smoothstep(0.,.3,l)*smoothstep(1.,.8,l)*step(.35,fract(q.y*7.));gl_FragColor=vec4(vec3(.97,.95,.9)*a,a);return;}
  else{float w=atan(q.x,q.y),p=abs(mod(w+.6283,1.2566)-.6283),e=.4/max(.4*cos(p)+.76*sin(p),.01)*.98;a=step(d,e);o*=1.2;}
  if(a<.01)discard;gl_FragColor=vec4(o*a,a);}`;
// like a photograph of something small: only what is far away goes soft
const cocM=step2('void main(){vec4 c=vec4(0.);float w=0.;for(int i=0;i<4;i++){vec4 s=texture2D(a,u+(vec2(mod(float(i),2.),floor(float(i)/2.))-.5)*px);float z=80.*s.a/max(1.-s.a,.0005),k=smoothstep(75.,300.,z);c+=vec4(min(s.rgb,vec3(12.))*(k+.001),k);w+=k+.001;}gl_FragColor=vec4(c.rgb/w,c.a*.25);}'),
 bokM=step2('uniform float r;void main(){vec4 c0=texture2D(a,u);vec3 s=c0.rgb*c0.a;float w=c0.a;float A=fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))))*6.28;for(int i=0;i<28;i++){float f=float(i)+.5,g=f*2.39996+A;vec2 o=vec2(cos(g),sin(g))*sqrt(f/28.)*r*px;vec4 c=texture2D(a,u+o);float k=c.a*step(length(o/px),r*c.a+1.);k*=1.+dot(c.rgb,vec3(.12));s+=c.rgb*k;w+=k;}gl_FragColor=vec4(w>0.?s/w:c0.rgb,min(1.,w/9.));}',{r:{value:7}});
LOOK.finalM=finalPass(`uniform sampler2D far;
 vec3 tone(vec3 c){float x=min(c.r,min(c.g,c.b)),o=x<.08?x-6.25*x*x:.04;c-=o;float p=max(c.r,max(c.g,c.b)),s=.74;if(p<s)return c;float d=1.-s,n=1.-d*d/(p+d-s);c*=n/p;return mix(c,vec3(n),1.-1./(.15*(p-n)+1.));}
 void main(){vec4 q=texture2D(a,u);vec3 c=q.rgb;float z=D(u),o=texture2D(ao,u).r;c*=mix(pow(vec3(o),vec3(.85,1.05,1.2)),vec3(1.),.04);
  vec4 f=texture2D(far,u);float k=smoothstep(75.,300.,z);c=mix(c,f.rgb,smoothstep(.02,.30,k));
  vec3 g=texture2D(glow,u).rgb;c+=g*.016;float l=dot(c,vec3(.25,.6,.15));c=mix(vec3(l),c,1.12);c=pow(max(c,0.),vec3(1.10,1.11,1.12))*1.07;
  vec2 v=u-.5;c*=1.06-dot(v,v)*.62;c=tone(c);c=mix(c*12.92,1.055*pow(max(c,0.),vec3(1./2.4))-.055,step(.0031308,c));gl_FragColor=vec4(c+(fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.067,.0058))))-.5)/255.,1.);}`,{far:{value:null}});
LOOK.mid=(o,f)=>{lkPass(cocM,o.main,o.more[0]);bokM.uniforms.r.value=Math.min(o.w,o.h)/430;lkPass(bokM,o.more[0],o.more[1]);f.uniforms.far.value=o.more[1].texture;f.uniforms.a.value=o.main.texture};
LU.kCld.value=artT('clouds',{premultiplyAlpha:true});
