// ---- echo canyon ----
// the cliffs: layers, dark streaks that run down from the ledges, cracks, sand on every ledge. The ground: red earth up high, pale river sand down low, damp by the water
SURF['echo land']=`float near=smoothstep(46.,7.,kD)*(1.-lo),mid=smoothstep(170.,40.,kD);vec4 r=texture2D(noi,vG*.017),r2=texture2D(noi,vG*.083);m.o=vC.x;
 if(vK.y<.5){away=vK.w;vec2 s=vec2(vK.x,kP.y),u=vec2(dot(vG,vec2(.0021,.0034)),(kP.y+4.)/64.);vec4 L=texture2D(lay,u),v=texture2D(noi,s*vec2(.045,.012)+.3),w=texture2D(noi,s*vec2(.21,.05));float up=smoothstep(.45,.85,gn.y);
  m.a=L.rgb*L.rgb;m.a=mix(m.a,vec3(dot(m.a,vec3(.4,.4,.2)))*vec3(1.30,.94,.74),smoothstep(.48,.72,r.b)*.5);m.a*=.76+.36*v.r+.16*w.g;m.a*=mix(vec3(1.),vec3(.60,.52,.52),smoothstep(.50,.80,v.g*.55+w.r*.45)*(1.-up)*.75);
  m.a=mix(m.a,vec3(.54,.33,.19)*(.75+.5*r2.g),up*.8);m.a*=mix(.62,1.,smoothstep(0.,2.6,vK.z));m.r=.88;m.o*=mix(.72,1.,smoothstep(0.,4.,vK.z));
  if(lo<.5){float e=texture2D(lay,u+vec2(0.,.0032)).a-texture2D(lay,u-vec2(0.,.0032)).a;vec4 h=texture2D(kDet,s*.19);m.a*=mix(1.,.76+.46*h.a,near);m.n=kTip(m.n,kLump(s*vec2(.050,.018))*vec2(.44,.18)+(kLump(s*vec2(.16,.055)+.4)*vec2(.28,.13)+vec2(0.,e*.55))*mid+kLump(s*vec2(.62,.40))*.18*near);}}
 else{vec4 f=texture2D(kDet,vG*.21);float hi=smoothstep(2.4,6.5,kP.y);vec3 lo1=mix(vec3(.45,.345,.235),vec3(.62,.505,.360),r.r*.5+r2.g*.5),hi1=mix(vec3(.300,.140,.082),vec3(.460,.255,.155),r.g*.45+r2.r*.55);m.a=mix(lo1,hi1,hi);
  m.a=mix(m.a,vec3(.56,.40,.27)*(.8+.4*r2.b),smoothstep(3.4,.2,vK.x+(r2.g-.5)*3.)*.45);m.a*=.84+.32*r2.b;m.a*=mix(1.,.70+.58*f.a,near);float wet=smoothstep(1.05,.55,kP.y+(r2.r-.5)*.5);m.a*=1.-.55*wet;
  m.n=kTip(m.n,(kLump(vG*.12)*.22+kWind(vG*.10)*.18*(1.-hi)+kLump(vG*.63)*.20*near)*(1.-lo)*mid);m.r=mix(.9,.35,wet);m.c=wet*.35;if(vK.y>21.5&&vK.y<22.5)away=vK.w;}
 m.a*=mix(.8,1.,smoothstep(.2,.9,vC.x));em=(m.a+.02)*(vC.y*vec3(.10,.95,.85)+vC.z*vec3(.62,.32,1.25))*1.6;`;
// both roads and every way between them. vS.x: 0 red earth, baked hard, with cracked plates where nobody drives, 1 pale river sand with ripples. vS.y: boards. The kerbs are orange on whatever leads to the high road, blue for the low one, black and yellow for the shortcuts
SURF['echo trail']=`float l=vR.x,d=vR.y,near=smoothstep(40.,7.,kD)*(1.-lo),mid=smoothstep(150.,40.,kD),e=min(vE.x,vE.y),w=fwidth(e)+.008,wd=fwidth(d)+.01;vec4 n=texture2D(noi,vG*.031),q=texture2D(noi,vG*.19),f=texture2D(kDet,vG*.33);m.o=vS.w;
 float o=l-vR.z,rub=exp(-pow((abs(o)-.85)/.42,2.))*(.35+.65*vR.w)*smoothstep(.15,.65,texture2D(noi,vec2(l*.55,d*.021)).b),worn=exp(-o*o/14.),side=smoothstep(3.2,.2,e+(n.r-.5)*4.);
 float sd=smoothstep(.42,.58,vS.x+(q.r-.5)*.25);
 vec4 c=texture2D(kDet,vG*.115+.3);float plate=smoothstep(.0,.16,c.b);vec3 clay=mix(vec3(.400,.195,.115),vec3(.555,.310,.190),n.r*.5+q.g*.5);clay=mix(clay,vec3(.625,.390,.250),worn*.45);clay*=mix(1.,.60+.42*plate,side*mid);clay*=1.-.22*rub;clay=mix(clay,vec3(.60,.42,.28),side*.35*q.b);
 float rip=texture2D(kBmp,vG*.12).b;vec3 sand=mix(vec3(.560,.450,.325),vec3(.720,.610,.465),n.g*.45+q.r*.55);sand*=1.-.26*rub;sand*=mix(1.,.86+.28*rip,mid*(1.-worn*.6));sand=mix(sand,sand*vec3(.72,.70,.68),smoothstep(.60,.75,n.b*.6+q.b*.4)*.5);
 m.a=mix(clay,sand,sd)*mix(1.,.76+.46*f.a,near);m.r=mix(.72,.86,sd);
 vec2 tip=(kLump(vG*.42)*.05+kLump(vG*1.4)*mix(.10,.16,sd))*near+kWind(vG*.12)*.14*sd*(1.-worn*.7)*mid*(1.-lo);
 if(vS.y>.02){float pw=.58,b=d/pw,id=floor(b),x=fract(b)-.5,fw=fwidth(b),g=texture2D(kDet,vec2(l*.085+kHash(id)*9.,b*.115+kHash(id)*.4)).r;vec3 wood=mix(vec3(.205,.120,.066),vec3(.440,.290,.170),g*.6+kHash(id+3.)*.4)*(.86+.28*q.g);float gap=smoothstep(.40,.48,abs(x))*(1.-smoothstep(.25,.8,fw));wood*=1.-.72*gap;wood=mix(wood,vec3(.55,.36,.21),.30*side*q.r);m.a=mix(m.a,wood,vS.y);m.r=mix(m.r,.68,vS.y);tip*=1.-vS.y;}
 // a dashed line where the next lane is open
 float open=e==vE.x?1.-smoothstep(.0,.5,vE.z):1.-smoothstep(.0,.5,vE.w),dash=smoothstep(1.7+wd,1.7-wd,abs(fract(d/5.6)-.5)*5.6);m.a=mix(m.a,vec3(.86,.78,.62)*(.85+.25*q.b),open*dash*smoothstep(.30+w,.30-w,e)*smoothstep(.16,.36,q.g*.6+n.b*.4+.08)*.92);
 if(e<w){float a=smoothstep(w,-w,e),per=3.4,z=fract(d/per),st=smoothstep(.5-wd/per,.5+wd/per,abs(z-.5)*2.);vec3 A=vS.z<.5?${glv('#f4691c')}:vS.z<1.5?${glv('#2380cf')}:${glv('#ffc21a')},B=vS.z<1.5?${glv('#fff3df',.92)}:${glv('#2a2228')};vec3 kc=mix(A,B,st)*(.82+.24*q.b);kc*=1.-.35*smoothstep(.05+wd,.0,min(abs(z-.25),abs(z-.75))*per);kc=mix(kc,mix(clay,sand,sd),smoothstep(-.70,-.98,e+(q.g-.5)*.3)*.7);m.a=mix(m.a,kc,a);m.r=mix(m.r,.5,a);m.c=.2*a;em=m.a*.12*a*vS.w;tip*=1.-a;}
 m.a*=mix(.8,1.,smoothstep(.2,.9,vS.w));float fa=smoothstep(12.,75.,kD);m.r=mix(m.r,.92,fa*.85);m.a*=1.-.20*fa*max(-dot(V,sunD),0.);m.g=mix(.8-.55*vS.y,.05,smoothstep(3.,20.,kD));m.n=kTip(m.n,tip);`;
