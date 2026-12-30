// does a driver who wants to switch get across? node want.js [kinds] [races each]. Alone on the road, every switch in turn
const{open,S}=require('../t/lib');(async()=>{const[,,kinds='good,plain,mid',R='2']=process.argv;
 const{b,p}=await open(process.env.GAMEF||__dirname+'/w.html',{w:300,h:150,dpr:1,pref:{who:0,cls:+(process.env.CLS||1),help:+(process.env.HELP||2),diff:1,sens:100,tight:100,swap:false,snd:false,track:4,gfx:0,flip:process.env.FLIP==='1'},store:{coach2:9,won:[true,true,true]}});
 for(const f of['/t/bot13.js','/t/drivers.js'])await p.addScriptTag({path:S+f});await p.evaluate(q=>{__ev(q)},require('fs').readFileSync(__dirname+'/bot24.js','utf8'));
 for(const kind of kinds.split(','))console.log(await p.evaluate(([kind,R])=>{const d=driftwood,N=d.N,out=[];d.hold=true;d.setup('solo');const LK=__ev('LINKS');__ev('window.__leads=leads');
  for(let j=-2;j<10;j++)for(const a of j<0?[0,1]:[LK[j][0]]){let ok=0,n=0,bump=0;for(let sd=0;sd<R;sd++){__seed(sd*97+11);d.setup('solo');const to=j===-2?1-a:a,go=__twin(kind,{start:j===-2?k=>k.total>N?1-a:a:a,half:j===-1?1-a:a,take:j>=0&&j<8?[j]:'none',cut:j>7?q=>q===j:false});let lap=0,seen={},m=0;while(d.me.total<N*3+60&&m++<60*160){const u0=((d.me.total%N)+N)%N;go();d.run(1/60);const k=d.me,u=((k.total%N)+N)%N,L=Math.floor(k.total/N);if(k.total<60)continue;
    const at=j===-2?90:j===-1?640:LK[j][2]+8;if(u0<at&&u>=at){const r=__leads(k.c),yes=j>=0?k.c===j+2:r===1-a,was=true;if(j>=0?k.c===j+2||k.c===a:seen['f'+L]===a){n++;if(yes)ok++}}
    const f=j===-2?1050:j===-1?530:null;if(f!=null&&u0<f&&u>=f)seen['f'+(j===-2?L+1:L)]=r0(k);function r0(k){return __leads(k.c)}
    if(j>=0&&k.c<2&&k.c!==a&&(u>1080||u<30||(u>560&&u<600))){}
   }}out.push((j===-2?'start '+a+'>'+(1-a):j===-1?'half '+a+'>'+(1-a):'way '+(j+2))+' '+ok+'/'+n)}
  return kind+': '+out.join(', ')},[kind,+R]));await b.close()})().catch(e=>{console.log('FAILED',e.message.slice(0,900));process.exit(1)});
