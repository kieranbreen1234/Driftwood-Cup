const {chromium}=require('playwright'),fs=require('fs');
const S='/tmp/claude-0/s/310907360945/scratchpad';
exports.S=S;
exports.open=async(file,{w=390,h=680,touch=true,dpr=1,pref,store}={})=>{
 const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist','--use-angle=swiftshader']});
 const c=await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:dpr,hasTouch:touch,isMobile:touch});
 const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push('PAGE '+e.message+'\n'+e.stack));p.on('console',m=>{if(m.type()==='error'||m.type()==='warning')errs.push((m.type()+' '+m.text()).slice(0,260))});
 await p.route('**/three.min.js',r=>r.fulfill({contentType:'text/javascript',body:fs.readFileSync(S+'/three/package/build/three.min.js')}));
 await p.route('http://game.test/**',r=>r.fulfill({contentType:'text/html',body:fs.readFileSync(file,'utf8').replace('window.driftwood={paint,','window.__ev=s=>eval(s);window.driftwood={paint,')}));
 if(pref||store)await p.addInitScript(([pr,st])=>{if(pr)localStorage.setItem('dwc_pref',JSON.stringify(pr));for(const k in st||{})localStorage.setItem('dwc_'+k,JSON.stringify(st[k]))},[pref,store]);
 await p.goto('http://game.test/');await p.waitForFunction(()=>window.driftwood&&!document.getElementById('race').disabled,null,{timeout:9000}).catch(e=>{console.log(errs.slice(0,4));throw e});
 return{b,p,errs}};
