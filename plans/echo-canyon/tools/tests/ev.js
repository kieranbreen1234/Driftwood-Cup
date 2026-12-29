// run any code in the game's scope on the canyon: node ev.js 'code'
const{open,S}=require('../t/lib');(async()=>{const{b,p,errs}=await open(process.env.GAMEF||__dirname+'/w.html',{pref:{who:0,cls:1,help:2,diff:1,sens:100,tight:100,snd:false,track:+(process.env.TRACK||4),flip:process.env.FLIP==='1'},store:{coach2:9}});
 const r=await p.evaluate(c=>__ev(c),process.argv[2]);console.log(typeof r==='string'?r:JSON.stringify(r));if(errs.length)console.log('errors',errs.slice(0,3));await b.close()})().catch(e=>{console.log('FAILED',e.message.slice(0,900));process.exit(1)});
