// ---- echo canyon ----
// layers of rock, the same at the same height everywhere. y: how high, g: where, because they wander a little
const STRATA=`vec3 strata(float y,vec2 g){float q=y+(texture2D(noi,g*.0042).r-.5)*3.4+(texture2D(noi,g*.021).g-.5)*.8;vec4 a=texture2D(noi,vec2(.17,q*.0135)),b=texture2D(noi,vec2(.63,q*.052)),c=texture2D(noi,vec2(.41,q*.19));
 vec3 k=mix(vec3(.225,.066,.036),vec3(.400,.152,.074),smoothstep(.30,.66,a.r*.5+b.r*.5));k=mix(k,vec3(.560,.330,.190),smoothstep(.54,.68,b.g*.55+a.g*.45)*.9);k=mix(k,vec3(.110,.040,.032),smoothstep(.60,.76,b.b*.4+a.b*.6)*.75);return k*(.80+.42*c.b);}
`;
// the cliffs: layers, dark streaks that run down from the ledges, cracks, sand on every ledge. The ground: red earth up high, pale river sand down low, damp by the water
SURF['echo land']=`float near=smoothstep(46.,7.,kD)*(1.-lo),mid=smoothstep(170.,40.,kD);vec2 s=abs(gn.y)>.8?kP.xz:abs(gn.x)>abs(gn.z)?kP.zy:kP.xy;vec4 r=texture2D(noi,vG*.017),r2=texture2D(noi,vG*.083),f=texture2D(kDet,vG*.21);m.o=vC.x;
 if(vK.y<.5){away=vK.w;vec4 v=texture2D(noi,vec2(vK.x*.045,kP.y*.012+.3)),w=texture2D(noi,vec2(vK.x*.21,kP.y*.05)),z=texture2D(noi,s*.16),h=texture2D(kDet,s*.19);float up=smoothstep(.45,.85,gn.y);
  m.a=strata(kP.y,kP.xz);m.a*=.70+.62*z.r*.6+.38*w.g;m.a*=1.-.50*smoothstep(.54,.74,v.g*.55+w.r*.45)*(1.-up);
  m.a=mix(m.a,vec3(.50,.28,.145)*(.75+.5*z.g),up*.85);m.a*=mix(.62,1.,smoothstep(0.,2.6,vK.z));m.a*=mix(1.,.72+.55*h.a,near);m.n=kTip(m.n,(kLump(s*.085)*.42+kLump(s*.31)*.34*mid+kLump(s*1.1)*.22*near)*(1.-lo));m.r=.88;m.o*=mix(.72,1.,smoothstep(0.,4.,vK.z));}
 else{float hi=smoothstep(2.4,6.5,kP.y);vec3 lo1=mix(vec3(.47,.330,.200),vec3(.64,.485,.315),r.r*.5+r2.g*.5),hi1=mix(vec3(.290,.110,.056),vec3(.450,.215,.110),r.g*.45+r2.r*.55);m.a=mix(lo1,hi1,hi);
  m.a=mix(m.a,vec3(.56,.37,.22)*(.8+.4*r2.b),smoothstep(3.4,.2,vK.x+(r2.g-.5)*3.)*.45);m.a*=.84+.32*r2.b;m.a*=mix(1.,.70+.58*f.a,near);float wet=smoothstep(1.05,.55,kP.y+(r2.r-.5)*.5);m.a*=1.-.55*wet;
  m.n=kTip(m.n,(kLump(vG*.12)*.22+kWind(vG*.10)*.18*(1.-hi)+kLump(vG*.63)*.20*near)*(1.-lo)*mid);m.r=mix(.9,.35,wet);m.c=wet*.35;if(vK.y>21.5&&vK.y<22.5)away=vK.w;}
 m.a*=mix(.55,1.,smoothstep(.2,.9,vC.x));`;
// both roads and every way between them. vS.x: 0 red earth, baked hard, with cracked plates where nobody drives, 1 pale river sand with ripples. vS.y: boards. The kerbs are orange on whatever leads to the high road, blue for the low one, black and yellow for the shortcuts
SURF['echo trail']=`float l=vR.x,d=vR.y,near=smoothstep(40.,7.,kD)*(1.-lo),mid=smoothstep(150.,40.,kD),e=min(vE.x,vE.y),w=fwidth(e)+.008,wd=fwidth(d)+.01;vec4 n=texture2D(noi,vG*.031),q=texture2D(noi,vG*.19),f=texture2D(kDet,vG*.33);m.o=vS.w;
 float o=l-vR.z,rub=exp(-pow((abs(o)-.85)/.42,2.))*(.35+.65*vR.w)*smoothstep(.15,.65,texture2D(noi,vec2(l*.55,d*.021)).b),worn=exp(-o*o/14.),side=smoothstep(3.2,.2,e+(n.r-.5)*4.);
 float sd=smoothstep(.42,.58,vS.x+(q.r-.5)*.25);
 vec4 c=texture2D(kDet,vG*.115+.3);float plate=smoothstep(.0,.16,c.b);vec3 clay=mix(vec3(.420,.165,.085),vec3(.600,.290,.160),n.r*.5+q.g*.5);clay=mix(clay,vec3(.66,.365,.215),worn*.45);clay*=mix(1.,.60+.42*plate,side*mid);clay*=1.-.22*rub;clay=mix(clay,vec3(.62,.38,.22),side*.35*q.b);
 float rip=texture2D(kBmp,vG*.12).b;vec3 sand=mix(vec3(.590,.440,.285),vec3(.760,.600,.410),n.g*.45+q.r*.55);sand*=1.-.26*rub;sand*=mix(1.,.86+.28*rip,mid*(1.-worn*.6));sand=mix(sand,sand*vec3(.72,.70,.68),smoothstep(.60,.75,n.b*.6+q.b*.4)*.5);
 m.a=mix(clay,sand,sd)*mix(1.,.76+.46*f.a,near);m.r=mix(.72,.86,sd);
 vec2 tip=(kLump(vG*.42)*.05+kLump(vG*1.4)*mix(.10,.16,sd))*near+kWind(vG*.12)*.14*sd*(1.-worn*.7)*mid*(1.-lo);
 if(vS.y>.02){float pw=.58,b=d/pw,id=floor(b),x=fract(b)-.5,fw=fwidth(b),g=texture2D(kDet,vec2(l*.085+kHash(id)*9.,b*.115+kHash(id)*.4)).r;vec3 wood=mix(vec3(.205,.120,.066),vec3(.440,.290,.170),g*.6+kHash(id+3.)*.4)*(.86+.28*q.g);float gap=smoothstep(.40,.48,abs(x))*(1.-smoothstep(.25,.8,fw));wood*=1.-.72*gap;wood=mix(wood,vec3(.55,.36,.21),.30*side*q.r);m.a=mix(m.a,wood,vS.y);m.r=mix(m.r,.55,vS.y);tip*=1.-vS.y;}
 // a dashed line where the next lane is open
 float open=e==vE.x?1.-smoothstep(.0,.5,vE.z):1.-smoothstep(.0,.5,vE.w),dash=smoothstep(1.7+wd,1.7-wd,abs(fract(d/5.6)-.5)*5.6);m.a=mix(m.a,vec3(.86,.78,.62)*(.85+.25*q.b),open*dash*smoothstep(.30+w,.30-w,e)*smoothstep(.16,.36,q.g*.6+n.b*.4+.08)*.92);
 if(e<w){float a=smoothstep(w,-w,e),per=3.4,z=fract(d/per),st=smoothstep(.5-wd/per,.5+wd/per,abs(z-.5)*2.);vec3 A=vS.z<.5?${glv('#f4691c')}:vS.z<1.5?${glv('#2380cf')}:${glv('#ffc21a')},B=vS.z<1.5?${glv('#fff3df',.92)}:${glv('#2a2228')};vec3 kc=mix(A,B,st)*(.82+.24*q.b);kc*=1.-.35*smoothstep(.05+wd,.0,min(abs(z-.25),abs(z-.75))*per);kc=mix(kc,mix(clay,sand,sd),smoothstep(-.70,-.98,e+(q.g-.5)*.3)*.7);m.a=mix(m.a,kc,a);m.r=mix(m.r,.5,a);m.c=.2*a;em=m.a*.12*a*vS.w;tip*=1.-a;}
 m.a*=mix(.55,1.,smoothstep(.2,.9,vS.w));float fa=smoothstep(12.,75.,kD);m.r=mix(m.r,.92,fa*.85);m.a*=1.-.20*fa*max(-dot(V,sunD),0.);m.g=mix(.8,.05,smoothstep(3.,20.,kD));m.n=kTip(m.n,tip);`;
