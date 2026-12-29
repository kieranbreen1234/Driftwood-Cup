// Mossfall Temple: a field of small morning clouds in loose rows, high over the mist, with gaps of clear sky. The low sun lights them from the side and shines through their edges. Used with landpic.js
const {sun,glv,sky}=require('./sky-of')('MORN');
exports.rows=512;exports.ss=2;exports.uni={};
exports.frag=(SS,show=0)=>`#version 300 es
precision highp float;precision highp int;uniform vec2 res;out vec4 o;
${sky}
float H3(ivec3 p){uint n=uint(p.x)*1597334677u^uint(p.y)*3812015801u^uint(p.z)*2798796415u;n=(n^(n>>15))*2246822519u;n^=n>>13;n*=3266489917u;n^=n>>16;return float(n&0xffffffu)/16777215.;}
float no(vec3 x){ivec3 i=ivec3(floor(x));vec3 f=fract(x);f=f*f*f*(f*(f*6.-15.)+10.);
 return mix(mix(mix(H3(i),H3(i+ivec3(1,0,0)),f.x),mix(H3(i+ivec3(0,1,0)),H3(i+ivec3(1,1,0)),f.x),f.y),mix(mix(H3(i+ivec3(0,0,1)),H3(i+ivec3(1,0,1)),f.x),mix(H3(i+ivec3(0,1,1)),H3(i+ivec3(1,1,1)),f.x),f.y),f.z);}
const float A=1.,B=1.30;
// how thick the cloud is at a place: round puffs in rows, flat below, eaten away by finer lumps, and only where the big field lets them be
float den(vec3 p,int n){vec2 g=vec2(p.x*.80+p.z*.60,p.z*.80-p.x*.60);g+=.30*vec2(no(vec3(g*.9,2.))-.5,no(vec3(g*.9,8.))-.5);
 float field=no(vec3(g*.62,5.5))*.55+no(vec3(g*1.5,9.5))*.45,h=(p.y-A)/(B-A),row=.5+.5*sin(g.y*11.+2.2*no(vec3(g*.8,3.)));
 vec3 q=vec3(g.x*4.6,p.y*5.6,g.y*5.8);float s=0.,a=.5,u=0.;for(int i=0;i<n;i++){float v=no(q);s+=a*(i==0?v:1.-abs(v*2.-1.));u+=a;q=q*2.13+vec3(1.7,9.2,4.3);a*=.47;}s/=u;
 float cov=smoothstep(.40,.74,field)*.46+row*.14;return clamp((s+cov-1.00-.42*max(0.,h-.35)-.5*max(0.,.10-h)*4.)*5.5,0.,1.)*smoothstep(0.,.10,h);}
vec3 grade(vec3 c){float l=dot(c,vec3(.25,.6,.15));c=mix(vec3(l),c,1.14);c=pow(max(c,0.),vec3(1.10,1.08,1.05))*1.10;float x=min(c.r,min(c.g,c.b)),of=x<.08?x-6.25*x*x:.04;c-=of;float p=max(c.r,max(c.g,c.b)),s=.72;if(p>=s){float d=1.-s,n=1.-d*d/(p+d-s);c*=n/p;c=mix(c,vec3(n),1.-1./(.05*(p-n)+1.));}return mix(c*12.92,1.055*pow(max(c,0.),vec3(1./2.4))-.055,step(.0031308,c));}
vec4 cloud(vec3 d,float jit){if(d.y<.03)return vec4(0.);float t0=A/d.y,t1=B/d.y,dt=(t1-t0)/30.,T=1.;vec3 C=vec3(0.);float mu=max(dot(d,sunD),0.);
 for(int i=0;i<30;i++){float t=t0+(float(i)+jit)*dt;vec3 p=d*t;float q=den(p,5);if(q<.01)continue;
  float a=1.-exp(-q*dt*34.*min(1.,d.y*2.+.2)),dn=0.;for(int k=1;k<4;k++)dn+=den(p+sunD*float(k*k)*.030,3)*(k==1?1.:1.5);float h=(p.y-A)/(B-A),up=den(p+vec3(0.,.07,0.),3);
  float li=exp(-dn*.95)*(1.-.45*exp(-q*3.))+.10;vec3 c=mix(${glv('#ffdcae',1.75)},${glv('#ffe9c4',2.3)},mu*mu)*li+mix(${glv('#7fa3bd',.60)},${glv('#b4d2de',.90)},exp(-up*1.2)*(.4+.6*h));
  c+=${glv('#ffd591')}*pow(mu,14.)*exp(-dn*.7)*1.9;c=mix(c,skyC(d),1.-exp(-max(0.,t-1.2)*.17));C+=T*a*c;T*=1.-a;if(T<.01)break;}
 return vec4(C,1.-T)*smoothstep(.13,.32,d.y);}
void main(){vec4 S=vec4(0.);const int n=${SS};for(int j=0;j<n;j++)for(int i=0;i<n;i++){vec2 f=(gl_FragCoord.xy-.5+(vec2(float(i),float(j))+.5)/float(n))/res;float a=(f.x-.5)*6.2831853,e=(f.y*47.-2.)*.0174533;vec3 d=vec3(sin(a)*cos(e),sin(e),cos(a)*cos(e));S+=cloud(d,H3(ivec3(gl_FragCoord.xy,i+j*7)));}
 S/=float(n*n);${show?'{float a=(gl_FragCoord.x/res.x-.5)*6.2831853,e=(gl_FragCoord.y/res.y*47.-2.)/57.29578;vec3 r=vec3(sin(a)*cos(e),max(0.,sin(e)),cos(a)*cos(e));o=vec4(grade(skyC(normalize(r))*(1.-S.a)+S.rgb),1.);}':'vec3 q=clamp(S.rgb/max(S.a,.002)/4.,0.,1.);q=mix(q*12.92,1.055*pow(q,vec3(1./2.4))-.055,step(.0031308,q));o=vec4(q,S.a);'}}`;
