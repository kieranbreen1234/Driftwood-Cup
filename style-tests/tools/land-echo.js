// Echo Canyon: the desert round the canyon. Mesas, buttes and thin towers of layered rock, standing on wide slopes of rubble, each paler the further off it is. Used with landpic.js
const {sun,glv,sky}=require('./sky-of')('MESA');
const D=Math.PI/180,SA=Math.atan2(sun[0],sun[2])/D;
// each one: how far round from the sun (degrees), how far away, how high, how wide (kilometres), how much longer than wide, and which way it lies
const L=[[-7.5,6.2,.62,.34,1.3,.4],[-3.6,7.0,.58,.13,1,0],[7,5.4,.60,.62,1.5,1.2],[13.2,5.8,.50,.10,1,0],[17.5,8.4,.70,1.3,1.6,.2],[-17,9.5,.66,1.5,1.5,2.6],[-26,5.4,.50,.40,1.2,.8],[-31.5,5.8,.46,.09,1,0],[31,6.4,.56,.52,1.3,2.1],[41,9.5,.72,1.8,1.4,.3],[-42,8.5,.70,1.6,1.7,1.4],[-55,5.6,.52,.45,1.2,.2],[-60,6.0,.46,.10,1,0],[53,5.6,.50,.38,1.2,1.0],[58,6.2,.50,.11,1,0],[68,8,.70,1.5,1.5,2.7],[-72,9,.76,1.9,1.5,.6],[-86,5.8,.56,.50,1.4,2.2],[-99,8.5,.74,1.7,1.3,.1],[84,5.6,.52,.42,1.3,.7],[97,9,.78,2.0,1.4,1.9],[112,5.8,.56,.55,1.2,.5],[118.5,6.2,.50,.10,1,0],[-113,5.6,.52,.36,1.2,1.7],[-119,6,.50,.11,1,0],[-130,9,.80,2.1,1.5,2.4],[-146,5.8,.58,.60,1.3,.9],[128,8.5,.74,1.6,1.6,.4],[142,5.6,.54,.44,1.2,2.8],[155,9,.80,2.0,1.4,1.1],[169,6,.58,.50,1.4,.3],[-160,8.8,.76,1.8,1.4,2.0],[-173,5.7,.52,.12,1,0],[-178,9.6,.74,1.7,1.5,.7],
 [0,15,.95,3.0,2.2,1.9],[-35,16,1.05,3.4,1.8,.5],[29,15.5,1.0,3.2,2.0,2.4],[60,16,1.1,3.6,1.7,1.0],[-64,15,1.05,3.2,2.0,2.9],[91,15.5,1.1,3.4,1.9,.3],[-94,16,1.1,3.6,1.8,1.6],[122,15.5,1.05,3.3,2.0,2.2],[-125,15.5,1.1,3.4,1.9,.8],[152,16,1.1,3.6,1.8,1.3],[-155,15.5,1.1,3.4,1.9,2.7],[180,16,1.05,3.3,2.0,.1]];
const M=L.map(([a,d,h,r],i)=>[Math.sin((a+SA)*D)*d,Math.cos((a+SA)*D)*d,h,r]),Q=L.map(([,,,,e,f],i)=>[Math.cos(f),Math.sin(f),e,i*7.31]),v4=q=>`vec4(${q.map(v=>v.toFixed(4)).join(',')})`;
exports.rows=160;exports.ss=3;exports.uni={};
exports.frag=(SS,show=0)=>`#version 300 es
precision highp float;precision highp int;uniform vec2 res;out vec4 o;
${sky}
const float PI=3.14159265;const vec4 M[${L.length}]=vec4[](${M.map(v4).join(',')}),Q[${L.length}]=vec4[](${Q.map(v4).join(',')});
float H2(ivec2 p){uint n=uint(p.x)*1597334677u^uint(p.y)*3812015801u;n=(n^(n>>15))*2246822519u;n^=n>>13;n*=3266489917u;n^=n>>16;return float(n&0xffffffu)/16777215.;}
float no(vec2 x){ivec2 i=ivec2(floor(x));vec2 f=fract(x);f=f*f*(3.-2.*f);return mix(mix(H2(i),H2(i+ivec2(1,0)),f.x),mix(H2(i+ivec2(0,1)),H2(i+ivec2(1,1)),f.x),f.y);}
int id[7];int cnt=0;
// how high the land is. g: how much of it is loose slope (0) or rock (1)
float hgt(vec2 p,out float g){float H=.012*no(p*2.1)+.016*no(p*.7);g=0.;for(int j=0;j<cnt;j++){int k=id[j];vec4 m=M[k],q=Q[k];vec2 w=p-m.xy;w=vec2(w.x*q.x+w.y*q.y,(w.y*q.x-w.x*q.y)*q.z);float d=length(w),r=m.w;if(d>r*1.9+m.z*1.6)continue;vec2 u=w/max(d,1e-4);
  float R=r*(.80+.34*no(u*1.5+q.w)+.16*no(u*4.2+q.w*1.7)+.07*no(u*13.+q.w*2.3)),s=(R-d)/mix(1.,q.z,.4),t=no(u*22.+q.w)*.5+no(u*47.+q.w)*.3;
  float foot=clamp(1.+s/(m.z*1.45),0.,1.);foot=foot*foot*(.75+.25*t)*.40;float c1=smoothstep(0.,.018,s),c2=smoothstep(.030+.05*no(u*3.+q.w),.052+.05*no(u*3.+q.w),s),c3=r>.2?smoothstep(.10+.25*r*no(u*2.2+q.w+5.),.12+.25*r*no(u*2.2+q.w+5.),s):0.;
  float h=m.z*(s<0.?foot:.40*(.75+.25*t)+(1.-.40*(.75+.25*t))*(c1*.55+c2*.27+c3*.18))+(s>.05?.010*no(p*9.):0.);if(h>H){H=h;g=s<0.?0.:1.;}}return H;}
float hg(vec2 p){float g;return hgt(p,g);}
vec3 grade(vec3 c){float l=dot(c,vec3(.25,.6,.15));c=mix(vec3(l),c,1.14);c=pow(max(c,0.),vec3(1.10,1.08,1.05))*1.10;float x=min(c.r,min(c.g,c.b)),of=x<.08?x-6.25*x*x:.04;c-=of;float p=max(c.r,max(c.g,c.b)),s=.72;if(p>=s){float d=1.-s,n=1.-d*d/(p+d-s);c*=n/p;c=mix(c,vec3(n),1.-1./(.05*(p-n)+1.));}return mix(c*12.92,1.055*pow(max(c,0.),vec3(1./2.4))-.055,step(.0031308,c));}
vec3 shade(vec3 r){vec3 ro=vec3(0.,.085,0.);vec2 dr=normalize(r.xz);cnt=0;for(int k=0;k<${L.length};k++){vec2 c=M[k].xy;float al=dot(c,dr),sd=abs(c.x*dr.y-c.y*dr.x);if(al>0.&&sd<M[k].w*1.3+M[k].z*1.6&&cnt<7)id[cnt++]=k;}
 float t=1.6,pt=t,h=0.;bool hit=false;vec3 p;for(int i=0;i<230;i++){p=ro+r*t;if(p.y>1.3||t>21.)break;h=p.y-hg(p.xz);if(h<.0006*t){hit=true;break;}pt=t;t+=max(.0035*t,h*.42);}
 vec3 hz=skyC(normalize(vec3(r.x,.022,r.z)));if(!hit)return r.y<0.?hz*vec3(.95,.93,.94):vec3(-1.);
 for(int i=0;i<7;i++){float m=(pt+t)*.5;vec3 q=ro+r*m;if(q.y-hg(q.xz)<0.)t=m;else pt=m;}p=ro+r*t;float g,e=.0009*t;hgt(p.xz,g);vec2 E=vec2(e,0.);
 vec3 n=normalize(vec3(hg(p.xz-E.xy)-hg(p.xz+E.xy),2.*e,hg(p.xz-E.yx)-hg(p.xz+E.yx))),n2=normalize(vec3(hg(p.xz-E.xy*9.)-hg(p.xz+E.xy*9.),18.*e,hg(p.xz-E.yx*9.)-hg(p.xz+E.yx*9.)));
 float sh=1.,s=.012;for(int i=0;i<40;i++){vec3 q=p+sunD*s;if(q.y>1.3)break;float d=q.y-hg(q.xz);sh=min(sh,.5+26.*d/s);if(sh<0.)break;s+=clamp(d*.5,.010,.25);}sh=smoothstep(0.,1.,clamp(sh,0.,1.));
 float y=p.y+.012*no(p.xz*1.7),b=no(vec2(y*46.,no(p.xz*.6)*3.)),b2=no(vec2(y*17.+3.,1.)),cr=no(p.xz*31.+p.y*7.);vec3 rock=mix(${glv('#8f4a36')},${glv('#d39a72')},b*.55+b2*.45);rock=mix(rock,${glv('#e6c6a0')},smoothstep(.72,.9,b2)*.7);rock*=.72+.5*cr;
 vec3 slope=mix(${glv('#a5674a')},${glv('#c99870')},no(p.xz*7.))*(.8+.35*no(p.xz*37.)),alb=mix(slope,rock,smoothstep(.86,.60,n.y)*step(.03,p.y));if(p.y<.05&&g<.5)alb=mix(alb,mix(${glv('#8c8a62')},${glv('#c08f66')},smoothstep(.35,.65,no(p.xz*5.)*.6+no(p.xz*19.)*.4)),.6);
 float nl=max(dot(n,sunD),0.)*.65+max(dot(n2,sunD),0.)*.35;vec3 am=mix(${glv('#d99a74',.34)},${glv('#b0a8e2',.74)},n.y*.5+.5)+mix(${glv('#9a92dc',.30)},${glv('#e9bfae',.40)},.5+.5*dot(n,normalize(vec3(sunD.x,.05,sunD.z))));
 vec3 col=alb*(${glv('#ffdcb2',2.9)}*nl*sh+am);
 // haze: the further off, the paler, and thickest over the ground. It glows towards the sun
 float mu=max(dot(r,sunD),0.),f=1.-exp(-max(0.,t-1.2)*(.078+.080*exp(-p.y*7.)));f=min(f*(1.+.25*pow(mu,5.)),.93);col=mix(col,hz*mix(.93,1.0,mu),f);return max(col,0.);}
void main(){vec3 S=vec3(0.);float A=0.;const int n=${SS};for(int j=0;j<n;j++)for(int i=0;i<n;i++){vec2 f=(gl_FragCoord.xy-.5+(vec2(float(i),float(j))+.5)/float(n))/res;float a=(f.x-.5)*2.*PI,e=(f.y*${exports.rows}./512.*47.-2.)*PI/180.;vec3 r=vec3(sin(a)*cos(e),sin(e),cos(a)*cos(e)),c=shade(r);
  ${show?'if(c.x<0.)c=skyC(normalize(vec3(r.x,max(r.y,0.),r.z)));S+=c;A+=1.;':'if(c.x>=0.){S+=min(c,vec3(3.9));A+=1.;}'}}
 float N=float(n*n);${show?'o=vec4(grade(S/N),1.);':'vec3 q=clamp(S/max(A,1.)/4.,0.,1.);q=mix(q*12.92,1.055*pow(q,vec3(1./2.4))-.055,step(.0031308,q));o=vec4(q,A/N);'}}`;
