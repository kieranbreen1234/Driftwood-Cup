// Snowdrift Peak: the clouds that only stand over mountains, smooth lenses stacked on each other, with long feathered ends. The low sun lights them from below. Used with landpic.js
const {sun,glv,sky}=require('./sky-of')('DAWN');const D=Math.PI/180,SA=Math.atan2(sun[0],sun[2])/D;
// each lens: how far round from the sun, how high up, half its width, its thickness (degrees), which way it leans, how thick to see through
const L=[],stack=(a,e,w,h,n,dx=0,lean=0,al=.95)=>{for(let i=0;i<n;i++)L.push([a+dx*i*(1+.3*i),e+h*(.70+.05*n)*i,w*(1-.17*i-.03*i*i),h*(1.05-.16*i),lean,al*(1-.13*i)])};
stack(-33,17,21,3.0,2,2.6,.025);stack(31,20.5,19,2.3,2,-3.4,-.03,.9);stack(5,27,14,1.4,1,0,.02,.6);stack(-74,23.5,17,2.1,2,-2.5,.04,.85);stack(-109,18.5,23,3.1,3,3.2,-.03);stack(-151,23.5,18,2.2,2,-3,.03,.9);stack(171,18.5,24,3.0,3,-2.8,.02);stack(130,24,17,1.9,2,2.6,-.04,.85);stack(94,18,22,2.9,3,-3.0,.03);stack(60,15.5,13,1.7,1,0,-.02,.85);
for(const[a,e,w,h]of[[-15,33,15,.9],[52,31,17,1.0],[-55,34,16,.9],[-92,33,14,.8],[-128,31,17,1.0],[-172,34,15,.8],[152,33,16,.9],[112,34,14,.8],[78,33,13,.8],[18,13,9,.7],[-8,10.5,8,.55],[-128,14,10,.8],[150,14,11,.8],[80,12.5,9,.7],[-62,13,9,.7]])L.push([a,e,w,h,0,.55]);
L.sort((p,q)=>q[1]-p[1]);
exports.rows=512;exports.ss=2;exports.uni={};
exports.frag=(SS,show=0)=>`#version 300 es
precision highp float;precision highp int;uniform vec2 res;out vec4 o;
${sky}
float H2(ivec2 p){uint n=uint(p.x)*1597334677u^uint(p.y)*3812015801u;n=(n^(n>>15))*2246822519u;n^=n>>13;n*=3266489917u;n^=n>>16;return float(n&0xffffffu)/16777215.;}
float no(vec2 x,int px){ivec2 i=ivec2(floor(x));vec2 f=fract(x);f=f*f*(3.-2.*f);int a=((i.x%px)+px)%px,b=(a+1)%px;return mix(mix(H2(ivec2(a,i.y)),H2(ivec2(b,i.y)),f.x),mix(H2(ivec2(a,i.y+1)),H2(ivec2(b,i.y+1)),f.x),f.y);}
// long, combed noise. a: degrees round, e: degrees up
float fb(float a,float e,float k){float s=0.,w=.5;float fx=45.,fy=k;for(int i=0;i<5;i++){s+=w*no(vec2((a+180.)/360.*fx+float(i)*0.,e*fy+float(i)*7.3),int(fx));fx*=2.;fy*=1.9;w*=.52;}return s/.96;}
vec4 lens(vec4 back,float a,float e,vec4 q,vec2 r){float u=mod(a-q.x+540.,360.)-180.;if(abs(u)>q.z*1.25)return back;e-=q.y+u*r.x;u/=q.z;
 float w1=fb(a,e,.55),w2=fb(a+40.,e*1.0+9.,2.2),x=u+(w1-.5)*.16,m=max(0.,1.-x*x),top=q.w*pow(m,.95)*(1.+(w1-.5)*.35),bot=-q.w*.30*pow(m,.75)*(1.+(w2-.5)*.4),v=(e-bot)/max(top-bot,.001);
 float ed=.05+.10*abs(u)+.05*(1.-q.w/2.5),al=smoothstep(-ed*.6,ed*.9,v)*smoothstep(1.+ed,1.-ed*2.2,v)*smoothstep(1.02,.35,abs(u)+(w2-.5)*.75*smoothstep(.2,1.,abs(u)));al*=r.y*mix(1.,.45+.75*w2,smoothstep(.35,1.,abs(u))*.9+.12);if(al<.002)return back;
 vec3 d=normalize(vec3(sin(a*.0174533)*cos((e+q.y)*.0174533),sin((e+q.y)*.0174533),cos(a*.0174533)*cos((e+q.y)*.0174533)));float s=max(dot(d,sunD),0.),toS=mod(${SA.toFixed(3)}-a+540.,360.)-180.,far=abs(toS)/180.,sd=mix(clamp(u*sign(toS)*.5+.5,0.,1.),.5,smoothstep(.75,.97,far));
 // the underside and the side towards the sun glow, the middle is lilac, the top shows the sky. Fine layers run along it
 float lay=.5+.5*sin(v*17.+w1*7.+u*2.),glow=smoothstep(.62,-.05,v+(w2-.5)*.35)*.85+.35*sd*sd;glow=clamp(glow*(.86+.22*lay),0.,1.);
 vec3 body=mix(${glv('#8f8fd0',.95)},${glv('#b6b4e6',1.05)},v),lit=mix(${glv('#ff9f86',1.7)},${glv('#ffc98a',2.5)},pow(s,2.)*.75+.12*(1.-far)),c=mix(body,lit,glow);
 c+=${glv('#ffdcb0')}*pow(s,6.)*2.2*(1.-al*.6);c=mix(c,skyC(d),.16+.10*(1.-r.y));return vec4(mix(back.rgb,c,al),1.-(1.-back.a)*(1.-al));}
vec3 grade(vec3 c){float l=dot(c,vec3(.25,.6,.15));c=mix(vec3(l),c,1.14);c=pow(max(c,0.),vec3(1.10,1.08,1.05))*1.10;float x=min(c.r,min(c.g,c.b)),of=x<.08?x-6.25*x*x:.04;c-=of;float p=max(c.r,max(c.g,c.b)),s=.72;if(p>=s){float d=1.-s,n=1.-d*d/(p+d-s);c*=n/p;c=mix(c,vec3(n),1.-1./(.05*(p-n)+1.));}return mix(c*12.92,1.055*pow(max(c,0.),vec3(1./2.4))-.055,step(.0031308,c));}
void main(){vec4 S=vec4(0.);const int n=${SS};for(int j=0;j<n;j++)for(int i=0;i<n;i++){vec2 f=(gl_FragCoord.xy-.5+(vec2(float(i),float(j))+.5)/float(n))/res;float a=(f.x-.5)*360.,e=f.y*47.-2.;vec4 c=vec4(0.);vec3 P=vec3(0.);
 // premultiplied by hand: P is the colour times how much of it there is
 ${L.map(([a,e,w,h,l,al])=>{let q=((a+SA)%360+540)%360-180;return`{vec4 b=vec4(0.),z=lens(b,a,e,vec4(${q.toFixed(3)},${e.toFixed(3)},${w.toFixed(3)},${h.toFixed(3)}),vec2(${l.toFixed(3)},${al.toFixed(3)}));P=P*(1.-z.a)+z.rgb;c.a=1.-(1.-c.a)*(1.-z.a);}`}).join('\n')}
 S+=vec4(P,c.a);}
 S/=float(n*n);${show?'{float a=(gl_FragCoord.x/res.x-.5)*6.2831853,e=(gl_FragCoord.y/res.y*47.-2.)/57.29578;vec3 r=vec3(sin(a)*cos(e),max(0.,sin(e)),cos(a)*cos(e));o=vec4(grade(skyC(normalize(r))*(1.-S.a)+S.rgb),1.);}':'vec3 q=clamp(S.rgb/max(S.a,.002)/4.,0.,1.);q=mix(q*12.92,1.055*pow(q,vec3(1./2.4))-.055,step(.0031308,q));o=vec4(q,S.a);'}}`;
