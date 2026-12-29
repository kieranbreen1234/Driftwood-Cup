// Lantern City: low rain clouds over the town at night. A sheet of real, thick cloud with holes in it, lit from below by the lanterns and from above by a hidden moon. Used with landpic.js
const {sun,glv,sky}=require('./sky-of')('RAIN');
exports.rows=512;exports.ss=2;exports.uni={};
exports.frag=(SS,show=0)=>`#version 300 es
precision highp float;precision highp int;uniform vec2 res;out vec4 o;
${sky}
float H3(ivec3 p){uint n=uint(p.x)*1597334677u^uint(p.y)*3812015801u^uint(p.z)*2798796415u;n=(n^(n>>15))*2246822519u;n^=n>>13;n*=3266489917u;n^=n>>16;return float(n&0xffffffu)/16777215.;}
float no(vec3 x){ivec3 i=ivec3(floor(x));vec3 f=fract(x);f=f*f*f*(f*(f*6.-15.)+10.);
 return mix(mix(mix(H3(i),H3(i+ivec3(1,0,0)),f.x),mix(H3(i+ivec3(0,1,0)),H3(i+ivec3(1,1,0)),f.x),f.y),mix(mix(H3(i+ivec3(0,0,1)),H3(i+ivec3(1,0,1)),f.x),mix(H3(i+ivec3(0,1,1)),H3(i+ivec3(1,1,1)),f.x),f.y),f.z);}
const float A=1.,B=1.62;
// how thick the cloud is at a place: big heaps, eaten away by smaller ones, flat below and round on top
float den(vec3 p,int n){vec3 q=p*vec3(.86,1.45,.86)+vec3(3.1,0.,7.7);q.xz+=.55*vec2(no(q*.8+9.),no(q*.8+31.));float s=0.,a=.5,u=0.;for(int i=0;i<n;i++){s+=a*no(q);u+=a;q=q*2.07+vec3(1.7,9.2,4.3);a*=.52;}s/=u;
 float h=(p.y-A)/(B-A),big=no(vec3(p.xz*.23,4.2)),e=smoothstep(0.,.16,h)*smoothstep(1.,.35,h);return clamp((s*1.05+(big-.5)*.46-.362-(1.-e)*.30)*4.6,0.,1.);}
vec3 grade(vec3 c){float l=dot(c,vec3(.25,.6,.15));c=mix(vec3(l),c,1.14);c+=vec3(-.006,.001,.012)*(1.-smoothstep(0.,.30,l));c=pow(max(c,0.),vec3(1.10,1.08,1.05))*1.10;float x=min(c.r,min(c.g,c.b)),of=x<.08?x-6.25*x*x:.04;c-=of;float p=max(c.r,max(c.g,c.b)),s=.72;if(p>=s){float d=1.-s,n=1.-d*d/(p+d-s);c*=n/p;c=mix(c,vec3(n),1.-1./(.05*(p-n)+1.));}return mix(c*12.92,1.055*pow(max(c,0.),vec3(1./2.4))-.055,step(.0031308,c));}
vec4 cloud(vec3 d,float jit){if(d.y<.012)return vec4(0.);float y=max(d.y,.02),t0=A/(y+.018),t1=B/(y+.018),lim=min(t1,t0+7.),dt=(lim-t0)/40.,T=1.;vec3 C=vec3(0.);
 for(int i=0;i<40;i++){float t=t0+(float(i)+jit)*dt;vec3 p=vec3(d.x*t,A+(B-A)*(float(i)+jit)/40.*((lim-t0)/(t1-t0)),d.z*t);float q=den(p,5);if(q<.01)continue;
  float a=1.-exp(-q*dt*9.*min(1.,y*3.+.25)),r=length(p.xz),h=(p.y-A)/(B-A);
  // light from the town below: strongest over its middle, amber, turning to plum further off. Less of it gets into the heaps from their sides
  float dn=den(p-vec3(0.,.10,0.),3)+den(p-vec3(d.x,.0,d.z)*.16,3)*.8,up=den(p+vec3(sunD.x,sunD.y,sunD.z)*.16,3)+den(p+vec3(sunD.x,sunD.y,sunD.z)*.34,3),w=exp(-dn*1.15)*exp(-h*1.9),g=.16+1.05*exp(-r*r/26.);
  vec3 warm=mix(${glv('#8f7090',.30)},${glv('#e0a884',.40)},smoothstep(.25,1.1,g))*g*w,cold=${glv('#9db0ea',.17)}*exp(-up*1.7)*(.45+1.3*pow(max(dot(d,sunD),0.),3.)),dim=mix(${glv('#4c5078',.26)},${glv('#2c3458',.34)},h);
  vec3 c=dim+warm*.80+cold;c=mix(skyC(normalize(vec3(d.x,max(d.y,.01),d.z))),c,exp(-r*.075));C+=T*a*c;T*=1.-a;if(T<.01)break;}
 return vec4(C,1.-T)*vec4(vec3(1.),1.)*smoothstep(.004,.085,d.y);}
void main(){vec4 S=vec4(0.);const int n=${SS};for(int j=0;j<n;j++)for(int i=0;i<n;i++){vec2 f=(gl_FragCoord.xy-.5+(vec2(float(i),float(j))+.5)/float(n))/res;float a=(f.x-.5)*6.2831853,e=(f.y*47.-2.)*.0174533;vec3 d=vec3(sin(a)*cos(e),sin(e),cos(a)*cos(e));S+=cloud(d,H3(ivec3(gl_FragCoord.xy,i+j*7)));}
 S/=float(n*n);${show?'{float a=(gl_FragCoord.x/res.x-.5)*6.2831853,e=(gl_FragCoord.y/res.y*47.-2.)/57.29578;vec3 r=vec3(sin(a)*cos(e),max(0.,sin(e)),cos(a)*cos(e));o=vec4(grade(skyC(normalize(r))*(1.-S.a)+S.rgb),1.);}':'vec3 q=clamp(S.rgb/max(S.a,.002)/1.5,0.,1.);q=mix(q*12.92,1.055*pow(q,vec3(1./2.4))-.055,step(.0031308,q));o=vec4(q,S.a);'}}`;
