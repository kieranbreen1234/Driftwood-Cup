/* ---------- the new way of drawing, shared by the three styles ----------
 1. Everything is drawn into a picture with room for very bright light (half-float), with the distance of each dot kept beside its colour.
 2. A picture taken from the sun gives real, soft shadows near the camera, on everything. Further off the shadows baked into the ground take over.
 3. A last step adds glow, sun rays, shade in corners, haze and colour grading. */
var LOOK={id:'?',on:{},surf:{},sun:null,start(){},ready(){},water:null,bridge:null};
const LU={kSun:{value:new T.Vector3(0,1,0)},kSunC:{value:new T.Vector3(1,1,1)},kSm:{value:null},kSmM:{value:new T.Matrix4()},kSmS:{value:new T.Vector3(.01,.01,300)},kSmR:{value:new T.Vector3()},kSmU:{value:new T.Vector3()},kSky:{value:null},kCld:{value:null},kWav:{value:null},kDet:{value:null},kRef:{value:null},kRefM:{value:new T.Matrix4()},kRes:{value:new T.Vector2(1,1)},kFill:{value:0}};
const lin3=(hex,m=1)=>{const c=new T.Color(hex),f=x=>x<.04045?x/12.92:((x+.055)/1.055)**2.4;return[f(c.r)*m,f(c.g)*m,f(c.b)*m]},gl3=(hex,m=1)=>'vec3('+lin3(hex,m).map(x=>x.toFixed(4)).join(',')+')';
// kinds of surface a model part can be. Worked out from its colour, so the game's own models can be used as they are
const PAINT=0,WOOD=1,LEAF=2,CLOTH=3,ROCK=4,STRAW=5,METAL=6,GLASS=7,FUR=8,BARK=9,SHINE=10;
const WOODS=new Set([0xb98a5a,0xa9794c,0xc79b6b,0x7a5a3c,0x946640,0x8a6242,0x7a4a2c,0x9a7148,0xb58a5c,0xa67c50,0x8a5633,0x7a5338,0xd8b98a,0x9a6540,0x5a4a3c,0x8d6540,0xc49a63]),STRAWS=new Set([0xb68a4a,0xd0a55e]);
function kindOf(p){if(p.k!=null)return p.k;if(p.own)return ROCK;let w=p.mv;if(typeof w==='function')try{w=w(.5,.5,.5)}catch{w=0}if(w&&(w[0]===3||w[0]===4))return FUR;if(w&&w[0]===2)return CLOTH;const h=p.c.getHex();if(WOODS.has(h))return WOOD;if(STRAWS.has(h))return STRAW;const q=p.c.getHSL({});if(q.h>.19&&q.h<.45&&q.s>.16&&q.l<.7)return LEAF;if(h===0x8fdbe4||h===0x9be6ea||h===0x8fe0e4||h===0xbfeef0)return GLASS;return PAINT}
const furry=(p,z)=>{if(p.mv[1]!==0||p.mv[0]<1||p.mv[0]>4||z<.2)return 0;const h=p.c.getHSL({});return h.l>.93||h.l<.12&&z<.3?0:p.mv[2]?.35:clamp((z-.15)*3,.35,1)};
// joins parts as before, and also remembers for every point what it is made of (mt) and where on its own part it lies, in metres, longest side first (lp)
function merge(parts){const g=merge0(parts),n=g.attributes.position.count,L=new Float32Array(n*3),K=new Float32Array(n*2);let o=0,i0=0;for(const p of parts){const q=p.g.attributes.position,e=p.m.elements,s=[0,4,8].map(i=>Math.hypot(e[i],e[i+1],e[i+2]));if(!p.g.boundingBox)p.g.computeBoundingBox();const b=p.g.boundingBox,z=['x','y','z'].map((a,i)=>(b.max[a]-b.min[a])*s[i]),r=[0,1,2].sort((a,c)=>z[c]-z[a]),k=p.kart?furry(p,Math.max(...z)):kindOf(p),lq=p.g.attributes.lp,h=(i0++*.618034+e[12]*.013+e[14]*.017)%1;
  for(let i=0;i<q.count;i++){const j=(o+i)*3;if(lq){L[j]=lq.array[i*3];L[j+1]=lq.array[i*3+1];L[j+2]=lq.array[i*3+2]}else{const v=[q.array[i*3]*s[0],q.array[i*3+1]*s[1],q.array[i*3+2]*s[2]];L[j]=v[r[0]];L[j+1]=v[r[1]];L[j+2]=v[r[2]]}K[(o+i)*2]=k;K[(o+i)*2+1]=Math.abs(h)}o+=q.count}
 g.setAttribute('lp',new T.BufferAttribute(L,3));g.setAttribute('mt',new T.BufferAttribute(K,2));return g}
// a style's own sky or hills. The game's own is still worked out and thrown away, so the row of random numbers that places the scenery stays the same
const ghost=(name,old)=>(...a)=>{if(!LOOK[name])return old(...a);const keep=W,n=['cast','hi','far','tick'].map(k=>[k,(TRK[k]||[]).length]);W=new T.Group();old(...a);W=keep;for(const[k,l]of n)if(TRK[k])TRK[k].length=l;const s0=seed;LOOK[name](...a);seed=s0};
function sky(o){return ghost('sky',sky0)(o)}function clouds(...a){return ghost('clouds',clouds0)(...a)}function ridges(L){return ghost('ridges',ridges0)(L)}

