// Lantern City: what lies round the horizon at night. Dark hills with a few lights on them, then two rows of rooftops with lit windows, each paler with the mist in front of it. Used with landpic.js
const {sun,glv,sky}=require('./sky-of')('RAIN');
exports.rows=160;exports.ss=3;exports.uni={};
exports.frag=(SS,show=0)=>`#version 300 es
precision highp float;precision highp int;uniform vec2 res;out vec4 o;
${sky}
float H(float x,float y){uint n=uint(int(x)+4096)*1597334677u^uint(int(y)+4096)*3812015801u;n=(n^(n>>15))*2246822519u;n^=n>>13;n*=3266489917u;n^=n>>16;return float(n&0xffffffu)/16777215.;}
float no(float x,float p,float s){float i=floor(x),f=x-i;f=f*f*(3.-2.*f);return mix(H(mod(i,p),s),H(mod(i+1.,p),s),f);}
float no2(vec2 x,float p,float s){float j=floor(x.y),f=x.y-j;f=f*f*(3.-2.*f);return mix(no(x.x,p,s+j*17.),no(x.x,p,s+j*17.+17.),f);}
vec3 lamp(float h){return h<.62?vec3(1.,.50,.16):h<.88?vec3(1.,.72,.36):h<.95?vec3(1.,.36,.30):vec3(.30,.86,.72);}
vec3 low(float a){return skyC(normalize(vec3(sin(a*.0174533),.035,cos(a*.0174533))));}
// hills, far off. Lights in little groups along their feet
void hill(inout vec4 S,float a,float e,float h,float n,float s,float fog){float x=a/360.*n,y=h*(.25+.95*no(x,n,s)*no(x*.5+.3,n*.5,s+3.)+.22*no(x*3.,n*3.,s+1.)+.07*no(x*11.,n*11.,s+2.)+.03*no(x*37.,n*37.,s+5.));if(e>y)return;
 vec3 q=low(a),c=mix(${glv('#10183a',.55)},q,fog*(1.-.35*smoothstep(0.,h,e)))+q*.25*exp(-e*1.1);
 vec2 g=vec2(a/.42,e/.34),i=floor(g),f=fract(g)-.5;float r=H(i.x,i.y+s*31.),w=no2(vec2(a/360.*40.,e*.8),40.,s+40.);if(r<.34*smoothstep(.45,.85,w)*smoothstep(y,y*.35,e)){vec2 d=f-.5*vec2(H(i.x,i.y+7.)-.5,H(i.x,i.y+9.)-.5);c+=lamp(H(i.x,i.y+5.))*(smoothstep(.16,.05,length(d))*1.6+exp(-dot(d,d)*18.)*.18)*(1.-fog);}
 S=vec4(c,1.);}
// a row of houses and towers. n: how many round the whole horizon, h: how tall (degrees)
void town(inout vec4 S,float a,float e,float n,float h,float s,float fog,float lit){float x=a/360.*n;vec3 q=low(a);
 for(int k=-1;k<=1;k++){float c=floor(x)+float(k),id=mod(c+n,n),h1=H(id,s),h2=H(id,s+1.),h3=H(id,s+2.),h4=H(id,s+3.),cx=(c+.5+(h1-.5)*.8)*360./n,big=no(c/n*24.,24.,s+9.),tw=step(.90,h4),w=(.34+.36*h2)*360./n*mix(1.,.42,tw),top=h*(.30+.42*h3+.55*big*big)*mix(1.,1.55,tw),u=(a-cx)/w,A=abs(u);if(A>1.12)continue;
  float rf=tw>.5?w*mix(2.4,1.3,step(.95,h4)):h4<.55?w*1.05:h4<.75?w*.55:h4<.84?0.:w*.8,lim=tw>.5&&h4>.95?top+rf*sqrt(max(0.,1.-A*A)):h4>=.84&&tw<.5?top+rf*sqrt(max(0.,1.-A*A)):h4<.75&&h4>=.55?top+rf*min(1.,(1.12-A)*2.2):top+rf*(1.12-A)*(tw>.5?(1.12-A):1.);
  // chimneys and flagpoles
  float ch=abs(a-cx-w*.45*(h2>.5?1.:-1.));if(ch<w*.09&&h4<.75)lim=max(lim,top+rf*.95);if(tw>.5&&A<.05)lim=top+rf*1.9;
  if(e>lim||(A>1.&&e<top-.12))continue;bool roof=e>top;float mist=fog*(1.15-.45*smoothstep(0.,h,e));
  vec3 base=mix(${glv('#20264e',.42)},${glv('#3a2c4e',.42)},h2)*(roof?.62:1.)*(.8+.4*h3),c1=mix(base,q,clamp(mist,0.,1.))+vec3(1.,.50,.22)*.055*exp(-e*1.0)*(1.-fog*.5);
  if(!roof){vec2 z=vec2(max(w*.36,.20),.36),g=vec2((a-cx)/z.x,e/z.y),i=floor(g),f=fract(g)-.5;float r=H(i.x+id*13.,i.y+s*7.);if(r<lit&&A<.92&&e<top-.10){float b=H(i.x+id*5.,i.y+s*3.);c1+=lamp(H(i.x+id,i.y+s*11.))*(.35+1.7*b*b)*(step(abs(f.x),.24)*step(abs(f.y),.30)+exp(-dot(f,f)*7.)*.16)*(1.-fog*.72);}}
  // the towers carry a lantern at their top
  if(tw>.5){vec2 d=vec2((a-cx)/w,(e-top-.10)/w);c1+=vec3(1.,.55,.20)*(smoothstep(.62,.40,length(d*vec2(1.,1.2)))*2.2+exp(-dot(d,d)*.9)*.35)*(1.-fog*.5);}
  S=vec4(c1,1.);}}
void main(){vec4 T=vec4(0.);const int n=${SS};for(int j=0;j<n;j++)for(int i=0;i<n;i++){vec2 f=(gl_FragCoord.xy-.5+(vec2(float(i),float(j))+.5)/float(n))/res;float a=(f.x-.5)*360.,e=f.y*${(160/512*47).toFixed(4)}-2.;vec4 S=vec4(0.);
 // the harbour lies to the south, so the far side of the bay is low there. Inland the hills stand higher
 float in1=.55+.45*cos((a-172.)*.0174533);hill(S,a,e,mix(2.6,9.2,in1),18.,3.,.80);hill(S,a,e,mix(1.9,6.4,in1),26.,12.,.60);town(S,a,e,230.,mix(1.9,4.3,in1),21.,.50,.30);town(S,a,e,132.,mix(2.2,5.6,in1),37.,.26,.32);T+=vec4(S.rgb*S.a,S.a);}
 T/=float(n*n);${show?'{float a=(gl_FragCoord.x/res.x-.5)*6.2831853,e=(gl_FragCoord.y/res.y*'+(160/512*47).toFixed(4)+'-2.)/57.29578;vec3 r=vec3(sin(a)*cos(e),max(0.,sin(e)),cos(a)*cos(e)),c=skyC(normalize(r))*(1.-T.a)+T.rgb;c=pow(max(c,0.),vec3(1.10,1.08,1.05))*1.10;c=c/(1.+max(c-.6,0.));o=vec4(mix(c*12.92,1.055*pow(max(c,0.),vec3(1./2.4))-.055,step(.0031308,c)),1.);}':'vec3 q=clamp(T.rgb/max(T.a,.002)/1.5,0.,1.);q=mix(q*12.92,1.055*pow(q,vec3(1./2.4))-.055,step(.0031308,q));o=vec4(q,T.a);'}}`;
