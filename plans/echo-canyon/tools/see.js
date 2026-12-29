const {poly}=require('./poly.js'),{plan,lite}=require('./fit.js'),{atLen}=require('./br.js'),{svg}=require('./plot.js'),fs=require('fs');const DS=1.475;
const f=process.argv[2],o=JSON.parse(fs.readFileSync(f)),P=plan(o.v),H=poly(P.HC),L=poly(P.LC);
const say=(n,q)=>console.log(n,'len',q.len.toFixed(0),'steps',(q.len/DS).toFixed(0),'\n  turns',q.turns.map(t=>t.deg.toFixed(0)).join(' '),'\n  straights',q.room.map(x=>x.toFixed(0)).join(' '));say('high',H);say('low ',L);
console.log('axis',P.l.map(x=>x.toFixed(0)).join(' '));
svg([{...H,c:'#e07b3a',tick:1},{...L,c:'#3a8fb0',tick:1}],f.replace('json','html'),atLen,DS);
