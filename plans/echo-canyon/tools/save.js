// the final numbers of both roads and the eight ways between them, for building the map
const fs=require('fs'),{plan,cuts}=require('./fit.js'),{links}=require('./links.js');const P=plan(JSON.parse(fs.readFileSync('best-w.json')).v),Q=cuts(P),adj={};for(const n of fs.readdirSync('.'))if(n.startsWith('best-w-pick-'))for(const[k,a,b]of JSON.parse(fs.readFileSync(n)))adj[k]=[a,b];adj['1up']=[-30,30];adj['2up']=[-30,30];
const R=links(P,{adj,bow:{'2up':12},big:{'2up':60}}),r1=v=>Math.round(v*10)/10,conv=C=>C.slice(0,-1).map(c=>[r1(c[0]),r1(-c[1]),r1(c[2]||0)]);
const o={about:'Echo Canyon, map view as in the game: x to the right, z down (north is -z), meters. Corners are [x, z, radius], a closed loop for fromCorners(), driven clockwise from [0, 0] heading north.',
 high:{length:r1(R.H.len),corners:conv(P.HC),pads:[65,190,345,560,880,1100,1470]},low:{length:r1(R.L.len),corners:conv(P.LC),pads:[]},
 places:{about:'meters along each road at the start, gate and join of 1 and 2, halfway, gate and join of 3 and 4, finish. The same step on both roads',high:Q.h.map(r1),low:Q.l.map(r1)},
 ways:R.links.map(k=>({crossing:k.c,way:k.way,side:k.side<0?'left':'right',leaves:r1(k.from),joins:r1(k.to),length:r1(k.len),tightest:Math.round(k.r),middle:k.K.P.map(p=>[r1(p.x),r1(-p.y)])}))};
fs.writeFileSync('roads.json','{\n'+Object.entries(o).map(([k,v])=>' '+JSON.stringify(k)+': '+(k==='ways'?'[\n'+v.map(w=>'  '+JSON.stringify(w)).join(',\n')+'\n ]':JSON.stringify(v))).join(',\n')+'\n}\n');
