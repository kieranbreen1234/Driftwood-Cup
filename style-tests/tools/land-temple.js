// Mossfall Temple: steep towers of old limestone with jungle on their heads, standing behind each other in the morning mist. The gap between them is where the sun comes up, over the far end of the causeway. Used with landpic.js
const {sun,glv,sky}=require('./sky-of')('MORN');
const D=Math.PI/180,SA=Math.atan2(sun[0],sun[2])/D;
// each tower: how far round from the sun (degrees), how far away, how high and how thick (kilometres), and a number that makes it differ. Those lower than .4 are hills covered in trees
const L=[[-9,6.8,1.10,.42,1],[6,8.2,1.02,.55,2],[-20,4.7,1.12,.36,3],[17,5.0,1.06,.40,4],[-33,3.1,1.02,.34,5],[29,3.3,1.12,.38,6],[-47,4.2,1.35,.44,7],[41,4.6,1.40,.46,8],[-60,2.8,.96,.36,9],[55,3.0,1.00,.33,10],[-73,4.4,1.50,.46,11],[69,4.0,1.38,.42,12],[-88,3.0,1.16,.42,13],[83,2.9,1.06,.40,14],[-101,4.8,1.62,.50,15],[97,4.3,1.52,.48,16],[-114,2.8,1.02,.35,17],[111,3.0,1.22,.41,18],[-127,4.0,1.42,.44,19],[125,4.5,1.62,.50,20],[-141,3.1,1.22,.42,21],[139,2.9,1.00,.36,22],[-156,4.5,1.72,.52,23],[152,3.7,1.42,.44,24],[-169,2.9,1.10,.38,25],[166,4.9,1.62,.50,26],[178,3.4,1.30,.41,27],[-26,7.5,1.30,.55,28],[23,9.0,1.45,.62,29],[-54,8.0,2.05,.70,30],[48,8.4,2.10,.72,31],[-80,8.6,2.40,.75,32],[76,8.2,2.20,.70,33],[-108,8.8,2.60,.78,34],[104,8.6,2.50,.80,35],[-134,8.4,2.45,.76,36],[132,8.8,2.60,.80,37],[-163,8.6,2.55,.78,38],[159,8.4,2.50,.74,39],[-40,8.8,1.75,.62,40],[36,9.4,1.95,.66,41]];
let s=11;const R=()=>(s=s*16807%2147483647)/2147483647;for(let i=0;i<30;i++)L.push([-180+i*12+R()*6,1.9+R()*1.5,.17+R()*.16,.62+R()*.45,50+i]);
const P=L.map(([a,d,h,r,f])=>[Math.sin((a+SA)*D)*d,Math.cos((a+SA)*D)*d,h,r,f]),n=P.length;
exports.rows=320;exports.ss=2;exports.uni={};
exports.frag=(SS,show=0)=>`#version 300 es
precision highp float;precision highp int;uniform vec2 res;out vec4 o;
${sky}
const float PI=3.14159265;const int NT=${n};
const vec4 TW[NT]=vec4[NT](${P.map(p=>`vec4(${p.slice(0,4).map(v=>v.toFixed(3)).join()})`).join()});const float SD[NT]=float[NT](${P.map(p=>p[4].toFixed(1)).join()});
float H3(ivec3 p){uint n=uint(p.x)*1597334677u^uint(p.y)*3812015801u^uint(p.z)*2798796415u;n=(n^(n>>15))*2246822519u;n^=n>>13;n*=3266489917u;n^=n>>16;return float(n&0xffffffu)/16777215.;}
float no(vec3 x){ivec3 i=ivec3(floor(x));vec3 f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(H3(i),H3(i+ivec3(1,0,0)),f.x),mix(H3(i+ivec3(0,1,0)),H3(i+ivec3(1,1,0)),f.x),f.y),mix(mix(H3(i+ivec3(0,0,1)),H3(i+ivec3(1,0,1)),f.x),mix(H3(i+ivec3(0,1,1)),H3(i+ivec3(1,1,1)),f.x),f.y),f.z);}
int G[10];int gn=0;
float smax(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return max(a,b)+h*h*k*.25;}
// one tower: a leaning column that bulges, with a round head. A hill is a flat dome
float tower(vec3 p,vec4 T,float sd){float y=clamp(p.y/T.z,0.,1.);
 if(T.z<.4){vec2 q=p.xz-T.xy;float k=length(q)/T.w*(1.+.14*sin(atan(q.y,q.x)*3.+sd));return(p.y-T.z*max(0.,1.-k*k*.8)*(.86+.14*sin(k*5.+sd)))*.55;}
 vec2 q=p.xz-T.xy-T.w*.32*y*vec2(sin(sd*5.1),cos(sd*3.7));float l=length(q),a=atan(q.y,q.x);
 float f1=fract(sd*.618),r=T.w*.80*(1.16-(.22+.42*f1)*y*y*y+.14*sin(y*8.5+sd*7.)*(1.-y*.6)+.17*sin(a*2.+sd*3.)+.10*sin(a*3.+sd*11.+y*2.)+.06*sin(a*7.+sd*2.)),k=l/max(r,.001);
 float c=.16+.30*f1,g=2.*T.z*c*min(k,1.2)/max(r,.05);return smax(l-r,(p.y-T.z*(1.04-c*k*k+.07*sin(a*3.+sd*9.)*k))/sqrt(1.+g*g)*.9,T.w*.34);}
float base(vec3 p){float m=9.;for(int i=0;i<gn;i++)m=min(m,tower(p,TW[G[i]],SD[G[i]]));return m;}
// cracks that run down, ledges that run round, and the heads of trees
float rough(vec3 p,int n){float s=0.,a=.5;vec3 q=p*vec3(5.2,2.0,5.2)+3.;for(int i=0;i<n;i++){float v=no(q);s+=a*(1.-abs(v*2.-1.));q=q*vec3(2.05,1.85,2.05)+vec3(1.7,9.2,4.3);a*=.5;}return s;}
float map(vec3 p,int n){float d=base(p);if(d>.16)return d-.07;d+=(.52-rough(p,n))*.135;d+=(no(vec3(p.x*2.,p.y*13.,p.z*2.))-.5)*.030;return d;}
vec3 nor(vec3 p,float e,int n){vec2 E=vec2(e,0.);return normalize(vec3(map(p+E.xyy,n)-map(p-E.xyy,n),map(p+E.yxy,n)-map(p-E.yxy,n),map(p+E.yyx,n)-map(p-E.yyx,n)));}
vec3 shade(vec3 r){vec3 ro=vec3(0.,.035,0.);float t=1.1;bool hit=false;vec3 p;gn=0;
 vec2 rh=normalize(r.xz);for(int i=0;i<NT&&gn<10;i++){vec4 T=TW[i];if(dot(rh,T.xy)>0.&&abs(rh.x*T.y-rh.y*T.x)<T.w*1.75+.12)G[gn++]=i;}
 float y0=max(r.y,-.02);for(int i=0;i<210;i++){p=ro+r*t;if(p.y>2.9||t>11.)break;float d=map(p,3);if(d<.0009*t){hit=true;break;}t+=max(d*.55,.0010*t);}
 vec3 hz=skyC(normalize(vec3(r.x,.035,r.z)))*vec3(.97,.985,1.);if(!hit)return vec3(-1.);
 float e=.0010*t;vec3 n=nor(p,e,6),n2=nor(p,.05,2);float mu=max(dot(r,sunD),0.);
 float sh=1.,s=.03;for(int i=0;i<26;i++){vec3 q=p+n2*.02+sunD*s;float d=map(q,2);sh=min(sh,.5+9.*d/s);if(sh<0.)break;s+=clamp(d*.7,.02,.3);if(s>1.8)break;}sh=smoothstep(0.,1.,clamp(sh,0.,1.));
 float a=no(p*vec3(7.,5.,7.)),b=no(p*41.),c1=no(p*vec3(26.,3.2,26.)),veg=smoothstep(.06,.36,n2.y+(a-.5)*.85+(b-.5)*.25+.16*smoothstep(.75,1.,p.y));
 vec3 rock=mix(${glv('#5d665f',.80)},${glv('#b9b59c',.80)},c1*.62+.38*a)*(.66+.5*no(vec3(p.x*3.,p.y*30.,p.z*3.)));rock=mix(rock,${glv('#4f7050',.66)},smoothstep(.40,.66,no(p*vec3(11.,2.4,11.)+5.))*.80);
 vec3 lf=mix(${glv('#1d5038',.55)},${glv('#6f9440',.70)},b*.65+a*.35),alb=mix(rock,lf,veg);n=normalize(mix(n,normalize(n+vec3(b-.5,no(p*53.)-.3,no(p*47.+7.)-.5)*1.1),veg));
 float nl=dot(n,sunD);vec3 am=mix(${glv('#86a45c',.34)},${glv('#9ec8d8',.86)},n.y*.5+.5)+${glv('#ffd692',.42)}*pow(.5+.5*dot(n,normalize(vec3(sunD.x,.1,sunD.z))),2.);
 vec3 col=alb*(${glv('#ffdc9e',2.7)}*(max(nl,0.)*sh+veg*.20*sh*max(.4+nl,0.))+am);
 // mist between here and there, thicker low down, and a bank of it that the feet of the towers stand in
 float dd=max(0.,t-1.2),f=1.-exp(-dd*(.080+.20*exp(-max(p.y,0.)*2.6)));vec3 hz2=skyC(normalize(vec3(r.x,.03+max(r.y,0.)*.35,r.z)));col=mix(col,mix(hz,hz2,.5)*mix(vec3(.93,.965,1.),vec3(1.06),mu*mu),f);
 float v=no(vec3(p.x*1.6,t*.7,p.z*1.6))*.6+no(vec3(p.x*4.6,3.,p.z*4.6))*.4;col=mix(col,hz*vec3(1.03),smoothstep(.40,.03,p.y+(v-.5)*.34-.018*t)*.96);
 return max(col,0.);}
vec3 grade(vec3 c){float l=dot(c,vec3(.25,.6,.15));c=mix(vec3(l),c,1.14);c=pow(max(c,0.),vec3(1.10,1.08,1.05))*1.10;float x=min(c.r,min(c.g,c.b)),of=x<.08?x-6.25*x*x:.04;c-=of;float p=max(c.r,max(c.g,c.b)),s=.72;if(p>=s){float d=1.-s,n=1.-d*d/(p+d-s);c*=n/p;c=mix(c,vec3(n),1.-1./(.05*(p-n)+1.));}return mix(c*12.92,1.055*pow(max(c,0.),vec3(1./2.4))-.055,step(.0031308,c));}
void main(){vec3 S=vec3(0.);float A=0.;const int n=${SS};for(int j=0;j<n;j++)for(int i=0;i<n;i++){vec2 f=(gl_FragCoord.xy-.5+(vec2(float(i),float(j))+.5)/float(n))/res;float a=(f.x-.5)*2.*PI,e=(f.y*${exports.rows}./512.*47.-2.)*PI/180.;vec3 r=vec3(sin(a)*cos(e),sin(e),cos(a)*cos(e)),c=shade(r);
  ${show?'if(c.x<0.)c=skyC(normalize(vec3(r.x,max(r.y,0.),r.z)));S+=c;A+=1.;':'if(c.x>=0.){S+=min(c,vec3(3.9));A+=1.;}'}}
 float N=float(n*n);${show?'o=vec4(grade(S/N),1.);':'vec3 q=clamp(S/max(A,1.)/4.,0.,1.);q=mix(q*12.92,1.055*pow(q,vec3(1./2.4))-.055,step(.0031308,q));o=vec4(q,A/N);'}}`;
