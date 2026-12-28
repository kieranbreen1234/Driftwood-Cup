// Snowdrift Peak: a ring of snowy mountains at dawn, standing out of a sea of cloud. The gap in the ring is where the sun comes up, straight down the open slope
const {sun,glv,sky}=require('./sky-of')('DAWN');
const D=Math.PI/180,SA=Math.atan2(sun[0],sun[2])/D;
// each mountain: how far round from the sun (degrees), how far away, how high above the clouds, how wide (kilometres), and which way its ridges run
const L=[[-9,30,1.35,5,.3],[9,27,1.1,4.6,1.2],[-27,17,1.95,5.2,2.2],[-44,12.5,2.55,5.4,.7],[-66,16,3.1,6.4,1.7],[-90,11,2.2,5.0,.2],[-112,14.5,3.4,6.6,2.5],[-137,10,2.1,4.6,1.1],[-160,15,3.3,6.8,.5],[179,11,2.3,4.8,1.9],[154,14,3.2,6.4,2.8],[130,10.5,2.2,4.8,.9],[108,15.5,3.6,7.0,1.5],[84,11.5,2.4,5.2,2.3],[62,15.5,3.2,6.2,.4],[43,13,2.35,5.0,1.4],[26,19,1.95,5.4,2.6],[-78,24,3.4,8,.9],[118,25,4.1,9,.1],[-150,26,4.4,9,1.3],[-18,38,1.9,7,.6],[17,40,2.1,7.5,2.0]];
const P=L.map(([a,d,h,r,f])=>[Math.sin((a+SA)*D)*d,Math.cos((a+SA)*D)*d,h*.70,r,f]);
exports.rows=224;exports.ss=3;exports.uni={};
exports.frag=(SS,show=0)=>`#version 300 es
precision highp float;precision highp int;uniform vec2 res;out vec4 o;
${sky}
const float PI=3.14159265;
float H2(ivec2 p){uint n=uint(p.x)*1597334677u^uint(p.y)*3812015801u;n=(n^(n>>15))*2246822519u;n^=n>>13;n*=3266489917u;n^=n>>16;return float(n&0xffffffu)/16777215.;}
vec3 nd(vec2 x){ivec2 i=ivec2(floor(x));vec2 f=fract(x),u=f*f*f*(f*(f*6.-15.)+10.),du=30.*f*f*(f*(f-2.)+1.);float a=H2(i),b=H2(i+ivec2(1,0)),c=H2(i+ivec2(0,1)),d=H2(i+ivec2(1,1));return vec3(a+(b-a)*u.x+(c-a)*u.y+(a-b-c+d)*u.x*u.y,du*(vec2(b-a,c-a)+(a-b-c+d)*u.yx));}
float terr(vec2 x,int n){vec2 p=x*.42+vec2(17.3,-9.1),d=vec2(0.);float a=0.,b=1.;for(int i=0;i<n;i++){vec3 q=nd(p);d+=q.yz;a+=b*q.x/(1.+dot(d,d));b*=.49;p=mat2(.8,.6,-.6,.8)*p*2.03;}return a;}
// the mountains: steep pyramids with sharp ridges, worn down by weather
float mass(vec2 p){float m=-1.;${P.map(([x,z,h,r,f])=>`{vec2 q=p-vec2(${x.toFixed(3)},${z.toFixed(3)});float d=length(q),t=atan(q.y,q.x),k=.70+.30*pow(abs(cos(1.5*t+${f.toFixed(2)}+.35*sin(d*1.7+t*2.))),1.6);m=max(m,${h.toFixed(3)}*(1.18-1.25*pow(d/(${r.toFixed(2)}*k),.80)));}`).join('\n')}return m;}
float hgt(vec2 p,int n){vec2 w=vec2(nd(p*.31).x,nd(p*.31+7.).x)-.5;float m=mass(p+w*1.3);return m+(terr(p,n)-.42)*(.80+.5*max(m,0.))*smoothstep(-1.,.5,m);}
vec3 shade(vec3 r,vec2 px){vec3 ro=vec3(0.,.42,0.);float t=3.,pt=t,h=0.;bool hit=false;vec3 p;
 for(int i=0;i<190;i++){p=ro+r*t;if(p.y>5.4||t>52.)break;h=p.y-hgt(p.xz,7);if(h<.0012*t){hit=true;break;}pt=t;t+=max(.012*t*.35,h*.36);}
 vec3 sk=skyC(normalize(vec3(r.x,max(r.y,0.),r.z)));if(!hit){float tc=(.0-ro.y)/min(r.y,-1e-5);if(r.y>=0.||tc>90.)return vec3(-1.);}
 // where the clouds lie: a soft floor that fills the valleys
 float tc=r.y<0.?-ro.y/r.y:1e9;vec3 hz=skyC(normalize(vec3(r.x,.03,r.z)))*vec3(.96,.97,1.);vec3 col=hz;
 if(hit){for(int i=0;i<6;i++){float m=(pt+t)*.5;vec3 q=ro+r*m;if(q.y-hgt(q.xz,9)<0.)t=m;else pt=m;}p=ro+r*t;float e=.0011*t;vec2 E=vec2(e,0.);
  vec3 n=normalize(vec3(hgt(p.xz-E.xy,11)-hgt(p.xz+E.xy,11),2.*e,hgt(p.xz-E.yx,11)-hgt(p.xz+E.yx,11))),n2=normalize(vec3(hgt(p.xz-E.xy*7.,7)-hgt(p.xz+E.xy*7.,7),14.*e,hgt(p.xz-E.yx*7.,7)-hgt(p.xz+E.yx*7.,7)));
  float sh=1.,s=.05;for(int i=0;i<44;i++){vec3 q=p+sunD*s;if(q.y>5.2)break;float d=q.y-hgt(q.xz,6);sh=min(sh,.5+14.*d/s);if(sh<0.)break;s+=clamp(d*.55,.03,.8);}sh=smoothstep(0.,1.,clamp(sh,0.,1.));
  float a=nd(p.xz*3.1).x,b=nd(p.xz*11.+p.y*9.).x,sn=smoothstep(.40,.62,n.y+(a-.5)*.22+(b-.5)*.16+.10*smoothstep(1.,2.6,p.y));
  vec3 rock=mix(${glv('#6a5a68',.9)},${glv('#a98a86',.9)},b*.6+.4*fract(p.y*2.3+a)),alb=mix(rock,vec3(.70,.76,.86),sn);
  float nl=dot(n,sunD),wr=max((dot(n2,sunD)+.25)/1.25,0.);vec3 am=mix(${glv('#a9b3dc',.42)},${glv('#7f9cf0',.86)},n.y*.5+.5)+${glv('#ffb48c',.40)}*pow(.5+.5*dot(n,normalize(vec3(sunD.x,.1,sunD.z))),2.);
  col=alb*(${glv('#ffb673',2.55)}*max(nl,0.)*sh+am*mix(1.,.72,max(nl,0.)*sh))*(.62+.38*smoothstep(-.10,.10,p.y-(hgt(p.xz+vec2(.16,.05),6)+hgt(p.xz-vec2(.16,.05),6)+hgt(p.xz+vec2(-.05,.16),6)+hgt(p.xz-vec2(-.05,.16),6))*.25));
  // haze between here and there, thicker low down
  float mu=max(dot(r,sunD),0.),dd=max(0.,t-4.),f=1.-exp(-dd*.034*(.40+1.0*exp(-max(p.y,0.)*1.1)));col=mix(col,hz*mix(1.,1.12,mu),f);
  float v=nd(p.xz*.9+3.).x*.6+nd(p.xz*2.7).x*.4;col=mix(col,hz*vec3(1.02,1.02,1.04),smoothstep(.62,.02,p.y+(v-.5)*.55)*.97);}
 if(tc<(hit?t:1e8)){vec2 q=r.xz*tc;float v=nd(q*vec2(.55)).x*.55+nd(q*1.7).x*.3+nd(q*4.9).x*.15,u=nd((q+sunD.xz*.5)*.55).x*.55+nd((q+sunD.xz*.5)*1.7).x*.3;vec3 cl=hz*(.90+.55*(v*.85-u)*1.6);col=mix(cl,hz,1.-exp(-tc*.05));}
 return max(col,0.);}
vec3 grade(vec3 c){float l=dot(c,vec3(.25,.6,.15));c=mix(vec3(l),c,1.14);c=pow(max(c,0.),vec3(1.10,1.08,1.05))*1.10;float x=min(c.r,min(c.g,c.b)),of=x<.08?x-6.25*x*x:.04;c-=of;float p=max(c.r,max(c.g,c.b)),s=.72;if(p>=s){float d=1.-s,n=1.-d*d/(p+d-s);c*=n/p;c=mix(c,vec3(n),1.-1./(.05*(p-n)+1.));}return mix(c*12.92,1.055*pow(max(c,0.),vec3(1./2.4))-.055,step(.0031308,c));}
void main(){vec3 S=vec3(0.);float A=0.;const int n=${SS};for(int j=0;j<n;j++)for(int i=0;i<n;i++){vec2 f=(gl_FragCoord.xy-.5+(vec2(float(i),float(j))+.5)/float(n))/res;float a=(f.x-.5)*2.*PI,e=(f.y*${exports.rows}./512.*47.-2.)*PI/180.;vec3 r=vec3(sin(a)*cos(e),sin(e),cos(a)*cos(e)),c=shade(r,f);
  ${show?'if(c.x<0.)c=skyC(normalize(vec3(r.x,max(r.y,0.),r.z)));S+=c;A+=1.;':'if(c.x>=0.){S+=min(c,vec3(3.9));A+=1.;}'}}
 float N=float(n*n);${show?'o=vec4(grade(S/N),1.);':'vec3 q=clamp(S/max(A,1.)/4.,0.,1.);q=mix(q*12.92,1.055*pow(q,vec3(1./2.4))-.055,step(.0031308,q));o=vec4(q,A/N);'}}`;
