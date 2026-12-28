/* ---------- shader pieces ---------- */
const KLIB=()=>`
#define KPI 3.14159265
uniform vec3 kSun,kSunC,kSmS,kSmR,kSmU;uniform sampler2D kSm,kSky,kCld,kWav,kDet,kRef;uniform mat4 kSmM;uniform vec2 kRes;uniform float kFill;varying vec3 kP,kO;varying vec2 kM;
struct M{vec3 a,n;float r,c,m,t,f,o;}; // colour, which way it faces, roughness, lacquer, metal, light coming through, fuzz, open to the sky
vec3 kLin(vec3 c){c=max(c,0.);return c*(c*(c*.305306011+.682171111)+.012522878);}
float kIgn(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
float kHash(float n){return fract(sin(n*12.9898)*43758.5453);}
float kHash2(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
float kDepth(vec3 P){float d=max(0.,-(viewMatrix*vec4(P,1.)).z);return d/(d+80.);}
vec3 kBump(vec3 P,vec3 N,float h){vec3 x=dFdx(P),y=dFdy(P),a=cross(y,N),b=cross(N,x);float d=dot(x,a);vec3 g=sign(d)*(dFdx(h)*a+dFdy(h)*b);return normalize(abs(d)*N-g+N*1e-9);}
vec3 kGrad(vec3 P,vec3 N,float h){vec3 x=dFdx(P),y=dFdy(P),a=cross(y,N),b=cross(N,x);float d=dot(x,a);return(dFdx(h)*a+dFdy(h)*b)/(abs(d)<1e-9?1e-9:d);}
float kShade(vec3 P,vec3 N,float away){vec3 q=(kSmM*vec4(P+N*.05,1.)).xyz;vec2 e=abs(q.xy-.5)*2.;float edge=smoothstep(.84,.98,max(e.x,e.y));if(edge>=1.||q.z>=1.||q.z<=0.)return away;
 float nl=dot(N,kSun);if(nl<=-.2)return 0.;vec2 g=vec2(dot(N,kSmR),dot(N,kSmU))/max(nl,.07);g*=min(1.,9./max(length(g),.001));
 float a=kIgn(gl_FragCoord.xy)*6.2832,b=.05,zb=0.,n=0.,z=q.z*kSmS.z;for(int i=0;i<8;i++){float f=float(i)+.5,w=f*2.39996+a;vec2 o=vec2(cos(w),sin(w))*sqrt(f/8.)*${((LOOK.soft||.03)*22).toFixed(3)};float y=texture2D(kSm,q.xy+o*kSmS.xy).r*kSmS.z;if(y<z+dot(o,g)-b-.1){zb+=y;n+=1.;}}
 if(n<.5)return mix(1.,away,edge);float r=clamp((z-zb/n)*${(LOOK.soft||.03).toFixed(4)},.03,${((LOOK.soft||.03)*30).toFixed(3)}),s=0.;
 for(int i=0;i<16;i++){float f=float(i)+.5,w=f*2.39996+a;vec2 o=vec2(cos(w),sin(w))*sqrt(f/16.)*r;s+=step(z+dot(o,g)-b-r*.12,texture2D(kSm,q.xy+o*kSmS.xy).r*kSmS.z);}return mix(s/16.,away,edge);}
float kGGX(float h,float r){float a=r*r,b=a*a,d=h*h*(b-1.)+1.;return b/(KPI*d*d);}
`+(LOOK.lib||'');
const KPBR=`
vec3 kLight(M m,vec3 V,vec3 P,float sh){vec3 N=m.n;float nl=dot(N,kSun),nv=clamp(dot(N,V),.001,1.),d=max(nl,0.)*sh;vec3 H=normalize(V+kSun);float nh=max(dot(N,H),0.),vh=max(dot(V,H),0.),bk=max(dot(-V,kSun),0.);
 vec3 f0=mix(vec3(.04),m.a,m.m),dif=m.a*(1.-m.m),c;float wr=max((nl+.45)/1.45,0.);
 c=dif*(kSunC*mix(d,wr*wr*sh,min(1.,m.f+m.t*.5))+kAmb(N,P)*m.o);
 if(m.t>0.)c+=m.t*(dif*sqrt(dif+.002)*1.5)*kSunC*sh*(max(-nl,0.)*1.1+pow(bk,4.)*.9)*vec3(1.12,1.04,.62);
 float k=(m.r+1.)*(m.r+1.)*.125,vis=1./((max(nl,0.)*(1.-k)+k)*(nv*(1.-k)+k));
 c+=min(kGGX(nh,m.r)*vis*.785,40.)*(f0+(1.-f0)*pow(1.-vh,5.))*kSunC*d;
 vec3 R=reflect(-V,N),E=f0+(max(vec3(1.-m.r),f0)-f0)*pow(1.-nv,5.);c+=kEnv(R,m.r,P)*E*(m.o*.6+.4)*(1.-.6*m.r);
 if(m.c>0.){float q=m.c*(.045+.955*pow(1.-nv,5.));c=c*(1.-q)+q*kEnv(R,.04,P)*(m.o*.5+.5)+m.c*min(kGGX(nh,.10)*vis*.785,90.)*(.045+.955*pow(1.-vh,5.))*kSunC*d;}
 if(m.f>0.)c+=m.f*(dif*.9+.03)*pow(1.-nv,2.2)*(kAmb(N,P)*.8+kSunC*sh*(.25+2.2*bk*bk));
 return c;}
`;
// every material goes through here. key says what it is
function patch(m,key,o,uni){m.lk={key,o:o||{},uni:uni||{}};m.onBeforeCompile=s=>lkDress(m,s);m.customProgramCacheKey=()=>key+'|'+LOOK.id+(m.lk.blend||'');return m}
const NOLIT=/outgoingLight\*=mix\(dark,vec3\(1\.\),lit\(vG\)\);/g;
function lkDress(m,s){const{key,o,uni}=m.lk,{v0='',n='',v='',f0='',c='',l=''}=o,kind=key.startsWith('tar')?'road':key.startsWith('kerb')?'kerb':key.startsWith('planks')?'planks':key,surf=LOOK.surf[kind]||LOOK.surf.plain||'',grd=/varying vec2 vG/.test(f0)&&kind!=='kart'&&kind!=='fur';Object.assign(s.uniforms,U,LU,uni);
 s.vertexShader='uniform float t;varying vec3 kP,kO;varying vec2 kM;attribute vec3 lp;attribute vec2 mt;\n'+v0+'\n'+s.vertexShader.replace('#include <beginnormal_vertex>','#include <beginnormal_vertex>\n'+n).replace('#include <begin_vertex>','#include <begin_vertex>\nkO=lp;kM=mt;\n'+v).replace('#include <project_vertex>','#include <project_vertex>\n{vec4 kw=vec4(transformed,1.);\n#ifdef USE_INSTANCING\nkw=instanceMatrix*kw;\n#endif\nkP=(modelMatrix*kw).xyz;}');
 let f='uniform float t,lo;uniform sampler2D noi,shade;uniform vec4 box;uniform vec3 dark;float lit(vec2 p){return texture2D(shade,(p-box.xy)*box.z*vec2(1.,abs(box.w))+.5).r;}\n'+KLIB()+f0+'\n'+s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n'+c);
 const out=m.transparent?'':'gl_FragColor.a=kDepth(kP);';
 if(m.isMeshBasicMaterial)f=f.replace('#include <envmap_fragment>',`outgoingLight=kLin(outgoingLight)*${(LOOK.glow||1.6).toFixed(2)};${/vF/.test(f0)?'':''}`);
 else f=f.replace('#include <envmap_fragment>',`{vec3 V=normalize(cameraPosition-kP);M m;m.a=kLin(diffuseColor.rgb);m.n=normalize((vec4(normal,0.)*viewMatrix).xyz);m.r=.75;m.c=0.;m.m=0.;m.t=0.;m.f=0.;m.o=1.;float away=${grd?'lit(vG)':'1.'},sh=-1.;
  ${surf}
  if(sh<0.)sh=kShade(kP,m.n,away);outgoingLight=kLight(m,V,kP,sh);
  ${LOOK.after||''}}`+(kind==='thing'||kind==='kart'||kind==='fur'?'':l.replace(NOLIT,'')));
 s.fragmentShader=f.replace('#include <fog_fragment>',(m.fog===false?'':'gl_FragColor.rgb=kHaze(gl_FragColor.rgb,kP);')+out)}
// see-through things must leave the distance beside each dot alone
function keepFar(m){if(m.lkA)return;m.lkA=1;const N=T;if(m.blending===N.NormalBlending){m.blending=N.CustomBlending;m.blendSrc=N.SrcAlphaFactor;m.blendDst=N.OneMinusSrcAlphaFactor}else if(m.blending===N.AdditiveBlending){m.blending=N.CustomBlending;m.blendSrc=N.SrcAlphaFactor;m.blendDst=N.OneFactor}else if(m.blending===N.MultiplyBlending){m.blending=N.CustomBlending;m.blendSrc=N.ZeroFactor;m.blendDst=N.SrcColorFactor}m.blendSrcAlpha=N.ZeroFactor;m.blendDstAlpha=N.OneFactor}
// materials that belong to things built elsewhere in the game
function adopt(){S.traverse(q=>{if(!q.isMesh)return;for(const m of Array.isArray(q.material)?q.material:[q.material]){if(m.lkDone)continue;m.lkDone=1;if(m.isShaderMaterial){if(!m.lkOwn){const solid=!m.transparent;m.fragmentShader='vec3 kLin(vec3 c){c=max(c,0.);return c*(c*(c*.305306011+.682171111)+.012522878);}\n'+m.fragmentShader.replace(/}\s*$/,`gl_FragColor.rgb=kLin(gl_FragColor.rgb)*${m===pg.material?LOOK.puffs||'1.':'1.'};${solid?'gl_FragColor.a=.97;':''}}`);m.needsUpdate=true}}else if(!m.lk){patch(m,'plain'+(m.map?'T':'')+(m.isMeshBasicMaterial?'B':''),{});m.needsUpdate=true}if(m.transparent)keepFar(m)}})}

/* ---------- pictures the shaders look things up in ---------- */
const tileNoise=(n,fx,fy)=>{const g=Float32Array.from({length:fx*fy},sr),a=new Float32Array(n*n),q=t=>t*t*(3-2*t);for(let y=0;y<n;y++){const v=y/n*fy,j=v|0,b=q(v-j),j0=j*fx,j1=(j+1)%fy*fx;for(let x=0;x<n;x++){const u=x/n*fx,i=u|0,s=q(u-i),k=(i+1)%fx;a[y*n+x]=(g[j0+i]*(1-s)+g[j0+k]*s)*(1-b)+(g[j1+i]*(1-s)+g[j1+k]*s)*b}}return a};
// r: wood grain that runs along u. g: felt, little hairs lying every way. b: dabs of a broad brush along u. a: paper
function details(){const n=512,d=new Uint8Array(n*n*4),put=(c,f)=>{let lo=9e9,hi=-9e9;for(const v of f){if(v<lo)lo=v;if(v>hi)hi=v}for(let i=0;i<n*n;i++)d[i*4+c]=(f[i]-lo)/(hi-lo)*255},add=(...L)=>{const o=new Float32Array(n*n);for(const[f,k]of L)for(let i=0;i<n*n;i++)o[i]+=f[i]*k;return o};
 {const w=tileNoise(n,3,5),w2=tileNoise(n,6,14),a=tileNoise(n,5,96),b=tileNoise(n,9,200),p=tileNoise(n,40,256),o=new Float32Array(n*n);for(let y=0;y<n;y++)for(let x=0;x<n;x++){const i=y*n+x,r=.5+.5*Math.sin((y/n*11+w[i]*2.6+w2[i]*.5)*6.2832);o[i]=r**1.6*.42+a[i]*.34+b[i]*.24-(p[i]>.80?(p[i]-.8)*1.9:0)}put(0,o)}
 const canv=(f)=>{const c=document.createElement('canvas');c.width=c.height=n;const g=c.getContext('2d');f(g);const q=g.getImageData(0,0,n,n).data,o=new Float32Array(n*n);for(let i=0;i<n*n;i++)o[i]=q[i*4];return o},wrapd=(g,x,y,r,f)=>{for(const X of[0,x<r?n:x>n-r?-n:null])for(const Y of[0,y<r?n:y>n-r?-n:null])if(X!==null&&Y!==null){g.save();g.translate(X,Y);f();g.restore()}};
 put(1,canv(g=>{g.fillStyle='#777';g.fillRect(0,0,n,n);g.lineCap='round';for(let i=0;i<9000;i++){const x=sr()*n,y=sr()*n,a=sr()*6.3,l=sn(9,34),b=sn(-1.1,1.1),k=sr()*i/9000*170+60|0;g.strokeStyle=`rgba(${k},${k},${k},.5)`;g.lineWidth=sn(.7,1.7);wrapd(g,x,y,40,()=>{g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+Math.cos(a)*l*.5,y+Math.sin(a)*l*.5,x+Math.cos(a+b)*l,y+Math.sin(a+b)*l);g.stroke()})}}));
 put(2,canv(g=>{g.fillStyle='#808080';g.fillRect(0,0,n,n);for(let i=0;i<1500;i++){const x=sr()*n,y=sr()*n,a=sn(-.28,.28),l=sn(46,120),h=sn(7,19),k=sn(40,215);wrapd(g,x,y,140,()=>{g.translate(x,y);g.rotate(a);const m=Math.round(h/1.3);for(let j=0;j<m;j++){const u=j/(m-1)*2-1,e=Math.sqrt(1-u*u*.8),v=k+sn(-26,26)|0;g.strokeStyle=`rgba(${v},${v},${v},${sn(.25,.85)})`;g.lineWidth=sn(1,2.4);g.beginPath();g.moveTo(-l*.5*e+sn(-5,5),u*h*.5);g.quadraticCurveTo(0,u*h*.5+sn(-2,2),l*.5*e+sn(-14,8),u*h*.5+sn(-1,1));g.stroke()}})}}));
 {const f=tileNoise(n,256,256),e=tileNoise(n,128,128),h=tileNoise(n,48,40),q=tileNoise(n,512,512);put(3,add([f,.4],[e,.45],[h,.35],[q,.35]))}
 const t=new T.DataTexture(d,n,n,T.RGBAFormat);t.wrapS=t.wrapT=T.RepeatWrapping;t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=8;t.needsUpdate=true;return t}
// small waves: rg how the water slopes, b its height, a a net of light
function waveTex(){const n=256,W=[],H=new Float32Array(n*n),X=new Float32Array(n*n),Y=new Float32Array(n*n);for(let i=0;i<44;i++){const k=Math.round(sn(2,6)+(i/44)**2*26),a=sn(-1.25,1.25)+(sr()<.25?3.14:0),kx=Math.round(Math.cos(a)*k),ky=Math.round(Math.sin(a)*k),K=Math.hypot(kx,ky)||1;W.push([kx*6.28319/n,ky*6.28319/n,sr()*6.283,1/K**1.25,kx,ky])}
 for(const[a,b,p,h,kx,ky]of W)for(let y=0;y<n;y++)for(let x=0;x<n;x++){const f=a*x+b*y+p,s=Math.sin(f),c=Math.cos(f),i=y*n+x;H[i]+=s*h;X[i]+=c*h*kx;Y[i]+=c*h*ky}
 let m=0,q=0;for(let i=0;i<n*n;i++){m=Math.max(m,Math.abs(H[i]));q=Math.max(q,Math.abs(X[i]),Math.abs(Y[i]))}
 // net: light bent by the waves gathers in thin lines, the edges of a grid of wobbly cells
 const P=Array.from({length:64},(_,i)=>[(i%8+sr())/8,((i>>3)+sr())/8]),d=new Uint8Array(n*n*4);for(let y=0;y<n;y++)for(let x=0;x<n;x++){const i=y*n+x;let a=9,b=9;const u=x/n+X[i]/q*.02,v=y/n+Y[i]/q*.02;for(const[px,py]of P){let dx=Math.abs(u-px),dy=Math.abs(v-py);dx=Math.min(dx,Math.abs(1-dx));dy=Math.min(dy,Math.abs(1-dy));const e=Math.hypot(dx,dy);if(e<a){b=a;a=e}else if(e<b)b=e}
  d[i*4]=(X[i]/q*.5+.5)*255;d[i*4+1]=(Y[i]/q*.5+.5)*255;d[i*4+2]=(H[i]/m*.5+.5)*255;d[i*4+3]=Math.max(0,1-(b-a)*17)*255}
 const t=new T.DataTexture(d,n,n,T.RGBAFormat);t.wrapS=t.wrapT=T.RepeatWrapping;t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=8;t.needsUpdate=true;return t}
const artT=(name,o={})=>{const t=new T.Texture();if(ART[name]){const im=new Image();im.onload=()=>{t.image=im;t.needsUpdate=true;LOOK.loaded=(LOOK.loaded||0)+1};LOOK.wants=(LOOK.wants||0)+1;im.src=ART[name]}t.wrapS=T.RepeatWrapping;t.wrapT=T.ClampToEdgeWrapping;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=4;return Object.assign(t,o)};

/* ---------- shadows, as seen from the sun ---------- */
const SMR=2048,smT=new T.WebGLRenderTarget(SMR,SMR,{minFilter:T.NearestFilter,magFilter:T.NearestFilter,stencilBuffer:false});smT.depthTexture=new T.DepthTexture(SMR,SMR,T.UnsignedIntType);smT.depthTexture.minFilter=smT.depthTexture.magFilter=T.NearestFilter;LU.kSm.value=smT.depthTexture;
const smS=new T.Scene(),smC=new T.OrthographicCamera(-1,1,1,-1,0,320),castM=new T.ShaderMaterial({side:T.DoubleSide,uniforms:U,vertexShader:'uniform float t;'+MOVE.v0+'void main(){vec3 transformed=position;'+MOVE.v+'vec4 w=vec4(transformed,1.);\n#ifdef USE_INSTANCING\nw=instanceMatrix*w;\n#endif\ngl_Position=projectionMatrix*viewMatrix*modelMatrix*w;}',fragmentShader:'void main(){gl_FragColor=vec4(1.);}'}),
 kartCast=bone=>new T.ShaderMaterial({side:T.DoubleSide,uniforms:{bone:{value:bone}},vertexShader:'uniform mat4 bone[10];attribute vec4 mv;void main(){gl_Position=projectionMatrix*viewMatrix*modelMatrix*(bone[int(mv.x+.5)]*vec4(position,1.));}',fragmentShader:'void main(){gl_FragColor=vec4(1.);}'});
function castAll(){smS.clear();for(const m of TRK.cast){const c=m.isInstancedMesh?new T.InstancedMesh(m.geometry,castM,m.count):new T.Mesh(m.geometry,castM);if(m.isInstancedMesh)c.instanceMatrix=m.instanceMatrix;m.updateWorldMatrix(true,false);c.matrixAutoUpdate=false;c.matrix.copy(m.matrixWorld);c.frustumCulled=m.frustumCulled;smS.add(c)}
 for(const m of models){const c=new T.Mesh(m.full,kartCast(m.bone));c.frustumCulled=false;c.matrixAutoUpdate=false;c.of=m;smS.add(c)}}
const smB=new T.Matrix4().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1);
function sunPic(){for(const c of smS.children)if(c.of){c.visible=c.of.g.visible;c.geometry=c.of.skin.geometry;c.matrix.copy(c.of.g.matrixWorld)}
 const f=v3b.set(0,0,-1).applyQuaternion(cam.quaternion);f.y=0;f.normalize();const HX=LOOK.reach||44,e=LU.kSun.value.y,c=new T.Vector3(cam.position.x+f.x*HX*.72,0,cam.position.z+f.z*HX*.72),HY=HX*e+13*Math.sqrt(1-e*e);c.y=6;
 smC.left=-HX;smC.right=HX;smC.top=HY;smC.bottom=-HY;smC.near=0;smC.far=340;smC.position.copy(c).addScaledVector(LU.kSun.value,190);smC.up.set(0,1,0);smC.lookAt(c);smC.updateProjectionMatrix();smC.updateMatrixWorld();smC.matrixWorldInverse.copy(smC.matrixWorld).invert();
 LU.kSmM.value.copy(smB).multiply(smC.projectionMatrix).multiply(smC.matrixWorldInverse);LU.kSmS.value.set(.5/HX,.5/HY,340);LU.kSmR.value.setFromMatrixColumn(smC.matrixWorld,0);LU.kSmU.value.setFromMatrixColumn(smC.matrixWorld,1);R.setRenderTarget(smT);R.render(smS,smC);R.setRenderTarget(null)}
const v3b=new T.Vector3();

/* ---------- the last steps: glow, rays, shade in corners, colour ---------- */
const HF={type:T.HalfFloatType,format:T.RGBAFormat,minFilter:T.LinearFilter,magFilter:T.LinearFilter,stencilBuffer:false,depthBuffer:false},qS=new T.Scene(),qM=new T.Mesh(new T.PlaneGeometry(2,2));qM.frustumCulled=false;qS.add(qM);
const step2=(frag,uni={})=>new T.ShaderMaterial({uniforms:{a:{value:null},px:{value:new T.Vector2()},...uni},vertexShader:'varying vec2 u;void main(){u=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'varying vec2 u;uniform sampler2D a;uniform vec2 px;'+frag,depthTest:false,depthWrite:false});
function lkPass(m,from,to){if(from){m.uniforms.a.value=from.texture||from;m.uniforms.px.value.set(1/(from.width||1),1/(from.height||1))}qM.material=m;R.setRenderTarget(to||null);R.render(qS,cam)}
const downM=step2('uniform float cut;void main(){vec3 s=vec3(0.);float w=0.;for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){vec3 c=min(texture2D(a,u+vec2(float(i),float(j))*px*1.5).rgb,vec3(60.));float k=(i==0?2.:1.)*(j==0?2.:1.);if(cut>0.){float l=max(c.r,max(c.g,c.b));c*=max(l-cut,0.)/max(l,.001);k/=1.+l*.25;}s+=c*k;w+=k;}gl_FragColor=vec4(s/w,1.);}',{cut:{value:0}}),
 upM=step2('uniform sampler2D b;uniform float k;void main(){vec3 s=vec3(0.);for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++)s+=texture2D(b,u+vec2(float(i),float(j))*px).rgb*(i==0?2.:1.)*(j==0?2.:1.);gl_FragColor=vec4(texture2D(a,u).rgb+s/16.*k,1.);}',{b:{value:null},k:{value:1}});
// shade in corners and under things: how much of the space in front of each dot is filled, judged from the distances
const aoM=step2(`uniform vec4 P;uniform vec2 full;uniform float rad;float D(vec2 p){float q=texture2D(a,p).a;return 80.*q/max(1.-q,.0005);}vec3 V(vec2 p){float z=D(p);return vec3((p*2.-1.+P.zw)*z/P.xy,z);}
 void main(){vec3 p=V(u);if(p.z>260.){gl_FragColor=vec4(1.,900.,0.,1.);return;}vec2 e=1./full;vec3 r=V(u+vec2(e.x,0.)),l=V(u-vec2(e.x,0.)),d=V(u+vec2(0.,e.y)),b=V(u-vec2(0.,e.y));vec3 x=abs(r.z-p.z)<abs(l.z-p.z)?r-p:p-l,y=abs(d.z-p.z)<abs(b.z-p.z)?d-p:p-b;vec3 n=normalize(cross(y,x));if(n.z>0.)n=-n;
 float A=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.2832,s=0.,R=clamp(rad*(1.+p.z*.02),0.,4.),k=min(R*P.x/p.z*.5,.16);for(int i=0;i<14;i++){float f=float(i)+.5,w=f*2.39996+A,q=f/14.;vec2 o=vec2(cos(w),sin(w))*q*k;o.y*=full.x/full.y;vec3 v=V(u+o)-p;float vv=dot(v,v);s+=max(0.,dot(v,n)-.02-p.z*.0012)/(vv+.02*R*R)*max(0.,1.-vv/(R*R))*R;}
 gl_FragColor=vec4(clamp(1.-s*2.2/14.,0.,1.),p.z,0.,1.);}`,{P:{value:new T.Vector4()},full:{value:new T.Vector2()},rad:{value:1.1}}),
 aoB=step2('void main(){vec2 c=texture2D(a,u).rg;float s=0.,w=0.;for(int i=-2;i<=1;i++)for(int j=-2;j<=1;j++){vec2 q=texture2D(a,u+(vec2(float(i),float(j))+.5)*px).rg;float k=max(.001,1.-abs(q.g-c.g)/(.05*c.g+.12));s+=q.r*k;w+=k;}gl_FragColor=vec4(s/w,c.g,0.,1.);}');
const rayM=step2('uniform vec2 s;uniform float k;void main(){vec2 d=(s-u)*k;vec3 c=vec3(0.);float w=1.,q=0.;for(int i=0;i<10;i++){c+=texture2D(a,u+d*float(i)/10.).rgb*w;q+=w;w*=.93;}gl_FragColor=vec4(c/q,1.);}',{s:{value:new T.Vector2()},k:{value:1}}),
 skyM=step2('uniform vec2 s;uniform float asp;void main(){vec4 c=texture2D(a,u);vec2 d=(u-s)*vec2(asp,1.);float f=exp(-dot(d,d)*7.);gl_FragColor=vec4(min(c.rgb,vec3(12.))*smoothstep(.93,.985,c.a)*f,1.);}',{s:{value:new T.Vector2()},asp:{value:1}});
let RT=null;const blk=new T.DataTexture(new Uint8Array([0,0,0,255]),1,1,T.RGBAFormat);blk.needsUpdate=true;
function targets(w,h){if(RT&&RT.w===w&&RT.h===h)return RT;const mk=(d,o)=>new T.WebGLRenderTarget(Math.max(2,Math.round(w/d)),Math.max(2,Math.round(h/d)),{...HF,...o}),main=new T.WebGLMultisampleRenderTarget(w,h,{...HF,depthBuffer:true});main.samples=4;return RT={w,h,main,ref:LOOK.mirror?mk(LOOK.mirror,{depthBuffer:true,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter}):null,ao:[mk(2),mk(2)],ray:[mk(4),mk(4)],d:[2,4,8,16,32,64].map(d=>mk(d)),u:[2,4,8,16,32].map(d=>mk(d)),more:(LOOK.extra||[]).map(d=>mk(d))}}
const sunAt=new T.Vector3();
function lkDraw(){const s=R.getDrawingBufferSize(new T.Vector2()),w=s.x,h=s.y,o=targets(w,h);R.setClearColor(0,1);LU.kRes.value.set(w,h);sunPic();if(LOOK.before)LOOK.before(o);
 if(o.ref)mirrorPic(o.ref);
 R.setRenderTarget(o.main);R.render(S,cam);
 const e=cam.projectionMatrix.elements;aoM.uniforms.P.value.set(e[0],e[5],e[8],e[9]);aoM.uniforms.full.value.set(w/2,h/2);aoM.uniforms.rad.value=LOOK.aoR||1.1;lkPass(aoM,o.main,o.ao[0]);lkPass(aoB,o.ao[0],o.ao[1]);
 sunAt.copy(cam.position).addScaledVector(LU.kSun.value,1000).project(cam);const behind=LU.kSun.value.dot(v3b.set(0,0,-1).applyQuaternion(cam.quaternion))<.05,sx=sunAt.x*.5+.5,sy=sunAt.y*.5+.5;
 if(!behind){skyM.uniforms.s.value.set(sx,sy);skyM.uniforms.asp.value=w/h;lkPass(skyM,o.main,o.ray[0]);rayM.uniforms.s.value.set(sx,sy);rayM.uniforms.k.value=.9;lkPass(rayM,o.ray[0],o.ray[1]);rayM.uniforms.k.value=.12;lkPass(rayM,o.ray[1],o.ray[0])}
 downM.uniforms.cut.value=LOOK.cut||1;lkPass(downM,o.main,o.d[0]);downM.uniforms.cut.value=0;for(let i=1;i<o.d.length;i++)lkPass(downM,o.d[i-1],o.d[i]);
 let up=o.d[5];for(let i=4;i>=0;i--){upM.uniforms.b.value=up.texture;upM.uniforms.k.value=LOOK.spread||1;upM.uniforms.a.value=o.d[i].texture;upM.uniforms.px.value.set(1/up.width,1/up.height);lkPass(upM,null,o.u[i]);up=o.u[i]}
 const f=LOOK.finalM;f.uniforms.a.value=o.main.texture;f.uniforms.px.value.set(1/w,1/h);f.uniforms.glow.value=o.u[0].texture;f.uniforms.rays.value=behind?blk:o.ray[0].texture;f.uniforms.ao.value=o.ao[1].texture;f.uniforms.sunS.value.set(sx,sy,behind?0:1);if(LOOK.mid)LOOK.mid(o,f);lkPass(f,null,null)}
const finalPass=(frag,uni={})=>step2('uniform sampler2D glow,rays,ao;uniform vec3 sunS;float D(vec2 p){float q=texture2D(a,p).a;return 80.*q/max(1.-q,.0005);}'+frag,{glow:{value:null},rays:{value:null},ao:{value:null},sunS:{value:new T.Vector3()},...uni});
// what stands by the water, upside down, for the water to show. The ground, the road and the water itself are left out
const mirC=new T.PerspectiveCamera(),mirQ=new T.Matrix4();
function mirrorPic(rt){const y=TRK.sea?U.tide.value:-.36,hide=[];S.traverse(q=>{if(q.lkFlat&&q.visible){q.visible=false;hide.push(q)}});mirQ.set(1,0,0,0,0,-1,0,2*y,0,0,1,0,0,0,0,1);mirC.projectionMatrix.copy(cam.projectionMatrix);mirC.projectionMatrixInverse.copy(cam.projectionMatrixInverse);mirC.matrixAutoUpdate=false;mirC.matrixWorldInverse.copy(cam.matrixWorldInverse).multiply(mirQ);mirC.matrixWorld.copy(mirC.matrixWorldInverse).invert();mirC.updateMatrixWorld=()=>{};
 R.setRenderTarget(rt);LOOK.inMirror=true;R.render(S,mirC);LOOK.inMirror=false;for(const q of hide)q.visible=true;LU.kRef.value=rt.texture}
function flatParts(){S.traverse(q=>{if(!q.isMesh)return;const m=Array.isArray(q.material)?q.material[0]:q.material,k=m.lk&&m.lk.key||'';if(/^(tar|kerb|sand|bed|searoad|paint|skid|deck)/.test(k)||m.lkWater||m===pg.material||m===shM.material||m===padM||m.transparent&&!m.lkSky)q.lkFlat=1})}
const furG={};function furOf(m){const g=m.skin.geometry;if(furG[g.uuid])return furG[g.uuid];const q=new T.InstancedBufferGeometry(),n=LOOK.fur.n,k=g.attributes.mt.array,ix=[],I=g.index.array;for(let i=0;i<I.length;i+=3)if(k[I[i]*2]>.01)ix.push(I[i],I[i+1],I[i+2]);Object.assign(q.attributes,g.attributes);q.setIndex(ix);q.setAttribute('sh',new T.InstancedBufferAttribute(Float32Array.from({length:n},(_,i)=>(i+1)/n),1));q.instanceCount=n;return furG[g.uuid]=q}
function furs(){for(const m of models){const M=patch(new T.MeshPhongMaterial({vertexColors:true,side:T.DoubleSide}),'fur',{v0:'uniform mat4 bone[10];attribute vec4 mv;attribute float sh;varying float vH,vF;varying vec3 vB;',n:'mat4 J=bone[int(mv.x+.5)];objectNormal=mat3(J)*objectNormal;',v:`vH=sh;vF=mt.x;vB=position;transformed+=normal*sh*mt.x*${LOOK.fur.len.toFixed(3)}+vec3(0.,-.35,-.5)*sh*sh*mt.x*${(LOOK.fur.len*.7).toFixed(3)};transformed+=vec3(.55,.45,0.)*sin(t*12.+position.z*7.)*mv.z*max(0.,-position.z-.5)*.22;transformed=(J*vec4(transformed,1.)).xyz;`,f0:'varying float vH,vF;varying vec3 vB;',c:`{vec3 c=vB*${LOOK.fur.fine.toFixed(1)},i=floor(c),f=fract(c)-.5;float h=fract(sin(dot(i,vec3(12.99,78.23,37.7)))*43758.5);if(h*.9+.1<vH||dot(f,f)>.30*(1.15-vH))discard;diffuseColor.rgb*=${LOOK.fur.shade||'mix(.60,1.22,vH)*mix(.86,1.12,h)'};}`},{bone:{value:m.bone}}),q=new T.Mesh(furOf(m),M);q.frustumCulled=false;m.g.add(q);m.furry=q;q.lkFur=1}}
LOOK.draw=()=>{if(LOOK.fur)for(const m of models)if(m.furry){const d=m.g.position.distanceTo(cam.position);m.furry.visible=d<22;m.furry.geometry=furOf(m)}lkDraw()};LOOK.ready=()=>{if(LOOK.fur)furs();if(LOOK.puffF){pg.material.lkOwn=1;Object.assign(pg.material.uniforms,U,LU);pg.material.fragmentShader=`varying vec2 q;varying vec3 k;varying float l,n,j;uniform sampler2D noi;uniform float t;vec3 kLin(vec3 c){c=max(c,0.);return c*(c*(c*.305306011+.682171111)+.012522878);}`+LOOK.puffF;pg.material.needsUpdate=true}adopt();flatParts();castAll();shM.material.visible=false;LU.kSun.value.copy(U.sunD.value);LOOK.after2&&LOOK.after2()};
{const s0=seed;seed=991;LU.kDet.value=details();LU.kWav.value=waveTex();seed=s0}
// anything built with random numbers of its own must leave the game's row of random numbers where it was, or the scenery moves
const lkApart=f=>function(...a){const s0=seed;seed=4242;try{return f.apply(this,a)}finally{seed=s0}};
