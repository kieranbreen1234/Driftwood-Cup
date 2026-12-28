/* ---------- style A: a painting from a picture book. Broad brush strokes, light in three steps, violet shade and soft ink lines ---------- */
Object.assign(LOOK,{id:'a',soft:.012,mirror:2,cut:1.6,aoR:1.3,glow:1.25,near:120,spread:.8,extra:[1,1],tuft:{a:0x2e7d5b,b:0xc9d85c},palm:{leaves:13,k:9,len:5.6,lw:.21,wide:1.65,bend:1.75,dark:0x1f7a55,light:0xb7d24c,dry:0xe0b44e,rib:0xd9d36a,bark:0xb98a5e,bark2:0x8a5a45}});
{const t=TRACKS[0],a=28/57.29578,e=36/57.29578;t.sun=[0xffffff,1,Math.sin(a)*Math.cos(e)*100,Math.sin(e)*100,Math.cos(a)*Math.cos(e)*100];t.haze=0xdcefe6;t.soft=1.3;t.fog=[170,820]}
LU.kSunC.value.set(1,1,1);
LOOK.lib=`
vec3 kSkyC(vec3 d){float h=clamp(d.y,0.,1.);return mix(mix(${gl3('#e9efd2',1.)},${gl3('#8fd0dc',1.)},smoothstep(0.,.22,h)),${gl3('#3a86c4',1.)},smoothstep(.15,.75,h));}
vec4 kPaint(vec3 d,float lod){return textureLod(kCld,vec2(atan(d.x,d.z)/6.2831853+.5,(asin(clamp(d.y,-1.,1.))*57.29578+2.)/47.),lod);}
vec3 kAmb(vec3 n,vec3 P){return vec3(.5,.55,.8);}
vec3 kEnv(vec3 d,float r,vec3 P){return kSkyC(vec3(d.x,abs(d.y),d.z));}
vec3 kHaze(vec3 c,vec3 P){vec3 e=P-cameraPosition;float d=length(e);float f=1.-exp(-pow(max(0.,d-60.)*.0022,1.25));return mix(c,mix(${gl3('#bcdde4',1.)},${gl3('#e6efd6',1.)},smoothstep(200.,700.,d)),min(f,.80));}
// strokes that stay about the same size on the screen, near or far: two sizes of the same brush, blended
vec3 kUV;float kUS;
vec4 kDab(vec2 u,float sz){float D=max(-(viewMatrix*vec4(kP,1.)).z,1.5)*sz,l=log2(D),f=fract(l),s=exp2(floor(l));return mix(texture2D(kDet,u/(s*.62)),texture2D(kDet,u/(s*1.24)+.37),smoothstep(.15,.85,f));}
vec2 kFace(vec3 P,vec3 N){vec3 n=abs(N);return n.y>max(n.x,n.z)*1.1?P.xz:vec2(n.x>n.z?P.z:P.x,P.y);}
vec3 kLight(M m,vec3 V,vec3 P,float sh){vec3 N=m.n;vec4 q=kDab(kUS>0.?kUV.xy:kFace(P,N),kUS>0.?kUS:1.);float b=q.b-.5,nl=dot(N,kSun),nv=clamp(dot(N,V),0.,1.),k=clamp(nl,0.,1.)*mix(.15,1.,sh);
 float s1=smoothstep(.17,.25,k+b*.30),s2=smoothstep(.58,.68,k+b*.34);vec3 a=m.a*(1.+b*.34)+vec3(.020,-.004,.016)*b*1.6;
 vec3 shd=a*mix(vec3(.46,.46,.86),vec3(.56,.62,.98),N.y*.5+.5)+vec3(.008,.008,.034),mid=a*vec3(.92,.89,.98),lit=a*vec3(1.22,1.13,.92)+vec3(.024,.014,0.);
 if(m.t>0.){float bk=smoothstep(-.1,.9,dot(-V,kSun))*.5+.5;shd=mix(shd,a*vec3(.95,1.10,.42),m.t*.55*bk);}
 vec3 c=mix(mix(shd,mid,s1),lit,s2);c=mix(c,c*1.10+.012,smoothstep(.72,.80,1.-nv+b*.5)*s1*.6);
 if(m.c>0.||m.m>0.){vec3 H=normalize(V+kSun);float g=pow(max(dot(N,H),0.),38.)*sh;c=mix(c,vec3(1.),smoothstep(.34,.46,g+b*.35)*max(m.c,m.m)*.92);float f=pow(1.-nv,2.5);c=mix(c,kEnv(reflect(-V,N),0.,P),(f*.40+.02)*m.c+m.m*.35);}
 return c;}
`;
LOOK.after='outgoingLight+=em;';
const EM='vec3 em=vec3(0.);kUS=0.;';
LOOK.surf={
 plain:EM,plainT:EM,
 move:EM+`float kd=floor(kM.x+.5),h=kM.y,b=texture2D(kDet,kO.xy*.3+h).b-.5;kUV=vec3(kO.x+h*7.,kO.y+kO.z,0.);kUS=1.;
  if(kd==2.){m.t=.9;m.a*=mix(vec3(.86,.95,1.02),vec3(1.10,1.05,.82),h);}else if(kd==1.||kd==9.){float g=texture2D(kDet,kd==9.?vec2(kO.y*1.2,kO.x*.12):vec2(kO.x*.08+h,(kO.y+kO.z)*.22)).b;m.a*=.62+.75*g;}else if(kd==3.){m.t=.7;}else if(kd==4.){m.a*=.78+.5*texture2D(kDet,kFace(kP,m.n)*.13).b;}else if(kd==5.){m.a*=.55+.9*texture2D(kDet,vec2(kO.x*.2+h,kO.y*.6)).b;}else if(kd==6.)m.m=1.;else if(kd==7.){m.c=1.;}else if(kd==10.)em=m.a*.8;`,
 road:EM+`float l=vR.x,d=vR.y,pw=1.15,wob=(texture2D(noi,vec2(l*.06,d*.02)).r-.5)*.5,q=(d+wob)/pw,id=floor(q),x=fract(q)-.5,fw=fwidth(q),fine=1.-smoothstep(.2,.7,fw),g=texture2D(kDet,vec2(l*.055+kHash(id)*9.,q*.21+kHash(id)*.4)).b,ab=abs(l);
  float len=7.,k=(l+kHash(id)*len)/len,i2=floor(k)+id*17.,y=abs(fract(k)-.5)*len;vec3 w=mix(${gl3('#d59a66',1.)},${gl3('#f8d9a4',1.)},g*.75+.25*kHash(i2))*mix(.90,1.08,kHash(i2+4.));w=mix(w,w*vec3(.92,.90,1.10),kHash(i2+9.)*.45);
  float wl=fwidth(l)+.012,ch=texture2D(kDet,vec2(l*.2,d*.07)).b,E=smoothstep(.22+wl,.20-wl,abs(ab-8.05)+(g-.5)*.08),D=smoothstep(.20+wl,.20-wl,ab+(g-.5)*.09)*smoothstep(2.4,2.3,abs(fract(d/per)-.5)*per);w=mix(w,vec3(.95,.93,.86),E*smoothstep(.10,.3,ch));w=mix(w,kLin(paint)*1.05,D*smoothstep(.10,.3,ch));
  float s=smoothstep(6.0,9.8,ab+(texture2D(noi,vR.xy*.105).r-.5)*6.+(g-.5)*2.5);w=mix(w,${gl3('#f6dba6',1.)},smoothstep(.35,.62,s));
  float gap=max(smoothstep(.455-fw*.7,.485,abs(x)),smoothstep(len*.5-.10,len*.5-.03,y))*fine*(1.-smoothstep(.3,.6,s))*smoothstep(.12,.4,ch+.1);w=mix(w,${gl3('#6d4350',1.)},gap*.82);m.a=w;kUV=vec3(l*.7,d,0.);kUS=.8;`,
 planks:EM+'float g=texture2D(kDet,vec2(vR.x*.055,vR.y*.18)).b;m.a*=.75+.5*g;',deck:EM+`float g=texture2D(kDet,vec2(vG.x*.06+vG.y*.05,vG.y*.16)).b;m.a=mix(m.a,${gl3('#f0c78e',1.)},.55)*(.80+.45*g);`,
 kerb:EM+`float dd=vR.y+(texture2D(kDet,vR.xy*.2).b-.5)*.35,w=fwidth(dd)*.8+.02,f=abs(fract(dd/per)-.5)*per-per*.25;m.a=mix(${gl3('#e8513f',1.)},${gl3('#fdf3df',1.)},smoothstep(-w,w,f));kUV=vec3(vR.xy,0.);kUS=.7;`,
 paint:EM,
 sand:EM+`vec4 n=texture2D(noi,vG*.021),w=texture2D(noi,vG*.13);float b=kDab(vG,1.6).b,grass=smoothstep(.46,.52,vC.z+(w.r-.5)*.6+(b-.5)*.25);vec3 sd=mix(${gl3('#f3cf97',1.)},${gl3('#fbe3b4',1.)},smoothstep(.25,.75,n.g*.55+b*.45));sd=mix(sd,${gl3('#eab795',1.)},smoothstep(.60,.80,n.b*.6+b*.4)*.4);
  float damp=smoothstep(4.8,3.2,vC.x+(w.g-.5)*3.+(b-.5)*1.5);sd=mix(sd,${gl3('#c99a78',1.)},damp*.75);vec3 gs=mix(${gl3('#4d9a62',1.)},${gl3('#b9d45e',1.)},smoothstep(.25,.75,b*.7+w.g*.3));m.a=mix(sd,gs,grass);kUS=0.;`,
 bed:EM,searoad:EM,thing:EM+'m.c=.8;em=m.a*.15;kUV=vec3(kO.xy,0.);kUS=1.;',
 kart:EM+`kUV=vec3(kO.xy+kO.z*.7,0.);kUS=.8;if(vS<.5){float g=texture2D(kDet,kO.xy*.9+kO.z).b;m.a*=.80+.4*g;}else if(vS<1.5){m.c=1.;}else if(vS<2.5){m.a=m.a*1.05+vec3(.006,.008,.022);}else m.m=.7;em=m.a*(vS<.5?.20:.42);`,
};
LOOK.sky=()=>{const m=new T.Mesh(new T.SphereGeometry(1300,48,24),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,fog:false,uniforms:{...U,...LU},vertexShader:'varying vec3 kP,kO;varying vec2 kM;void main(){kP=(modelMatrix*vec4(position,1.)).xyz;kO=vec3(0.);kM=vec2(0.);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:'uniform float t;uniform sampler2D noi;'+KLIB()+`void main(){vec3 e=normalize(kP-cameraPosition);vec3 c=kLin(kPaint(e,0.).rgb);float el=asin(clamp(e.y,-1.,1.))*57.29578;vec4 q=texture2D(kDet,vec2(atan(e.x,e.z)*1.1,el*.034));c=mix(c,${gl3('#2f7fc0',1.)}*(.92+.16*q.b),smoothstep(38.,44.,el));gl_FragColor=vec4(c,1.);}`}));m.material.lkOwn=1;m.material.lkSky=1;m.renderOrder=-3;m.frustumCulled=false;W.add(m)};
LOOK.clouds=()=>{};LOOK.ridges=()=>{};
// the sea, painted: bands of colour with brushed edges, light and dark dabs, white dashes and a scalloped line of foam
LOOK.water=still=>{const m=new T.ShaderMaterial({side:T.DoubleSide,uniforms:{...U,...LU,...(still?{tide:{value:-.36}}:{}),skyC:{value:new T.Color(0xc6ecec)}},vertexShader:'attribute vec3 gd;varying vec3 vC,kP,kO;varying vec2 vG,kM;uniform float t;void main(){vC=gd;vG=position.xz;kO=vec3(0.);kM=vec2(0.);vec3 p=position;p.y+=.075*sin(t*.8+p.x*.035)+.05*sin(t*.53+p.z*.05);vec4 w=modelMatrix*vec4(p,1.);kP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',
 fragmentShader:'varying vec3 vC;varying vec2 vG;uniform float t,lo,tide;uniform sampler2D noi;'+KLIB()+`void main(){vec3 e=kP-cameraPosition;float far=length(e);vec3 V=-e/far;float dp=max(tide-vC.x+.04,0.),d=dp<3.64?sqrt(max(0.,dp+.36)*25.)-3.:7.+(dp-3.64)*5.;
  vec3 r=normalize(vec3(viewMatrix[0][0],0.,viewMatrix[2][0])),f=vec3(r.z,0.,-r.x);vec2 u=vec2(dot(kP,r),dot(kP,f)*.42);vec4 b=kDab(u+vec2(sin(t*.25)*.4,t*.10),1.1),b2=kDab(u*.45+vec2(-t*.08,t*.03),1.3);vec4 n=texture2D(noi,vG*.03+t*.006);float w=(b.b-.5)*1.5+(n.g-.5)*2.2;
  vec3 c=mix(${gl3('#a9ead0',1.)},${gl3('#45c3bd',1.)},smoothstep(.5,1.0,dp*.7+w*.42));c=mix(c,${gl3('#1f93b4',1.)},smoothstep(1.7,2.5,dp*.7+w*.7));c=mix(c,${gl3('#1f6aa6',1.)},smoothstep(3.6,4.8,dp*.7+w*.8));
  c*=1.+(b.b-.5)*.40+(b2.b-.5)*.25;vec2 su=gl_FragCoord.xy/kRes;vec4 q=textureLod(kRef,clamp(su+vec2((b.b-.5)*.03,-abs(b2.b-.5)*.05),.002,.998),1.);c=mix(c,q.rgb*.92,(1.-smoothstep(.90,.96,q.a))*smoothstep(.35,.62,b2.b)*.55);
  float sh=kShade(kP,vec3(0.,1.,0.),1.);c*=mix(vec3(.60,.68,.92),vec3(1.),smoothstep(.35,.6,sh+(b.b-.5)*.5));
  float dash=smoothstep(.735,.80,b.b*.72+b2.b*.28)*smoothstep(1.2,3.,d);c=mix(c,vec3(1.,.99,.95),dash*.85);
  float n1=texture2D(noi,vG*.10+vec2(-t*.012,t*.01)).g,sc=abs(sin(vG.x*.55+n1*7.))*abs(cos(vG.y*.55-n1*7.)),e0=d+sin(t*.6+n1*8.)*.5-sc*1.7-(b.b-.5)*1.3;float foam=smoothstep(.55,.25,e0),line=smoothstep(.95,.6,e0)*(1.-foam),e2=abs(e0-3.2-sc)-.16,f2=smoothstep(.14,.0,e2+(b.b-.5)*.5)*step(.38,b2.b);
  c=mix(c,${gl3('#2d93a8',1.)},line*.45);c=mix(c,vec3(1.,.985,.94)*mix(vec3(.72,.78,.98),vec3(1.),sh)*(.93+.12*b.b),clamp(foam+f2*.9,0.,1.)*step(-6.,d));gl_FragColor=vec4(kHaze(c,kP),kDepth(kP));}`});m.lkOwn=1;m.lkWater=1;return m};
LOOK.puffF=`void main(){float d=length(q),a,w=atan(q.y,q.x);vec3 o=kLin(k);float m=texture2D(noi,q*.35+j*7.).r*.6+texture2D(noi,q*1.3+j*3.).g*.4;
  if(n<1.){a=smoothstep(.0,.35,(1.-abs(q.x))*(1.-q.y*q.y));o=mix(o*1.15,vec3(1.,.97,.85),smoothstep(.5,.8,(1.-abs(q.x))*(1.-q.y*q.y)));gl_FragColor=vec4(o*a,a);return;}
  if(n<2.){float r=d+(m-.5)*.6;a=smoothstep(.86,.72,r)*smoothstep(0.,.4,l)*.88;o=mix(o,vec3(1.,.97,.9),.62);o*=mix(vec3(.72,.76,.98),vec3(1.05,1.02,.96),smoothstep(-.35,.05,q.y+q.x*-.5+(m-.5)*1.2));gl_FragColor=vec4(o*a,a);return;}
  if(n<3.){float r=d+(m-.5)*.55;a=smoothstep(.92,.78,r)*smoothstep(0.,.3,l);o=mix(o*1.02,vec3(1.,.80,.22),smoothstep(.70,.60,r));o=mix(o,vec3(1.,.97,.72),smoothstep(.42,.34,r)*l);gl_FragColor=vec4(o*a,a);return;}
  if(n<4.){a=step(max(abs(q.x),abs(q.y))+abs(q.x*q.y)*.35,.92);}
  else if(n<5.){a=smoothstep(.60,.70,d+(m-.5)*.2)*(1.-smoothstep(.86,.96,d))*l;}
  else if(n<6.){float s=1.-abs(q.x);a=smoothstep(.1,.5,s-(m-.5)*.9)*smoothstep(1.,.5,abs(q.y))*.8*smoothstep(0.,.3,l)*smoothstep(1.,.8,l);gl_FragColor=vec4(vec3(1.,.98,.93)*a,a);return;}
  else{float p=abs(mod(atan(q.x,q.y)+.6283,1.2566)-.6283),e=.4/max(.4*cos(p)+.76*sin(p),.01)*.98;a=step(d,e);o=mix(o,vec3(1.,.97,.8),step(d,e*.5)*.6);}
  if(a<.01)discard;gl_FragColor=vec4(o*a,a);}`;
// a painter's eye: each dot takes the calmest patch of colour next to it, which turns fine detail into strokes
const calmM=step2('uniform float r;void main(){vec3 best=vec3(0.);float mv=1e9;vec4 c0=texture2D(a,u);for(int k=0;k<4;k++){vec2 s=vec2(k==0||k==3?1.:-1.,k<2?1.:-1.);vec3 m=vec3(0.),q=vec3(0.);for(int i=0;i<4;i++)for(int j=0;j<4;j++){vec3 c=texture2D(a,u+s*vec2(float(i),float(j))*r*px).rgb;m+=c;q+=c*c;}m/=16.;q=abs(q/16.-m*m);float v=q.r+q.g+q.b;if(v<mv){mv=v;best=m;}}gl_FragColor=vec4(best,c0.a);}',{r:{value:1}});
LOOK.finalM=finalPass(`uniform sampler2D noi,det;uniform float dpr;
 float N(vec2 p){return texture2D(det,p).b;}
 void main(){vec2 fp=gl_FragCoord.xy/dpr;vec4 q=texture2D(a,u);vec3 c=q.rgb;float o=texture2D(ao,u).r;c*=mix(vec3(.55,.52,.84),vec3(1.),smoothstep(.30,.92,o));
  // soft ink where one thing ends and another begins. The line swells and thins like a brush pen
  float wv=texture2D(noi,fp*.0031).r,pr=texture2D(noi,fp*.017+.3).g;vec2 r=px*dpr*(.55+1.0*wv);vec2 ju=u+(vec2(texture2D(noi,fp*.006).g,texture2D(noi,fp*.006+.5).g)-.5)*px*dpr*2.2;float z=D(ju),e=0.;for(int i=0;i<4;i++){float an=float(i)*.7854;vec2 k=vec2(cos(an),sin(an))*r;float A=D(ju+k),B=D(ju-k);e=max(e,(min(A,1500.)+min(B,1500.)-2.*min(z,1500.))/z);}
  float ink=smoothstep(.05,.16,e)*(1.-smoothstep(50.,420.,z)*.8)*(.60+.40*smoothstep(.25,.6,pr));c=mix(c,c*c*.35+vec3(.010,.012,.045),ink*.86);
  c+=texture2D(glow,u).rgb*.004;float l=dot(c,vec3(.25,.6,.15));c=mix(vec3(l),c,1.16);c=clamp(c,0.,1.2);c=c*(1.+c*.10);c=mix(c*12.92,1.055*pow(max(c,0.),vec3(1./2.4))-.055,step(.0031308,c));
  // the tooth of the paper
  float pa=texture2D(det,fp/330.).a;c*=.955+.09*pa;vec2 v=abs(u-.5)*2.;gl_FragColor=vec4(c+(fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.067,.0058))))-.5)/255.,1.);}`,{noi:U.noi,det:LU.kDet,dpr:{value:1}});
LOOK.mid=(o,f)=>{const d=R.getPixelRatio();calmM.uniforms.r.value=.62*d;lkPass(calmM,o.main,o.more[0]);f.uniforms.a.value=o.more[0].texture;f.uniforms.dpr.value=d};
LU.kCld.value=artT('sky');LU.kCld.value.flipY=true;
