// Style tests for the new look. Builds one test page per art style out of the real game (../index.html), without touching it.
// node make.js <folder> [a b c]   writes a.html, b.html and c.html there. Only used to choose a style: not part of the game.
const fs=require('fs'),path=require('path'),here=f=>path.join(__dirname,f);
const src=fs.readFileSync(here('../index.html'),'utf8'),[,,out='.',...ids]=process.argv;
const swap=(s,a,b)=>{const n=s.split(a).length-1;if(n!==1)throw Error(n+' times: '+a.slice(0,70));return s.replace(a,()=>b)};
const pic=f=>`data:image/${f.endsWith('jpg')?'jpeg':f.split('.').pop()};base64,`+fs.readFileSync(here(f)).toString('base64');
for(const id of ids.length?ids:['a','b','c']){let s=src;
 // the drawing functions that the styles replace keep their old name with a 0 behind it
 for(const f of['merge','patch','sky','clouds','ridges'])s=swap(s,`\nfunction ${f}(`,`\nfunction ${f}0(`);
 s=s.split('new T.MeshLambertMaterial(').join('new T.MeshPhongMaterial('); // light worked out for every dot instead of every corner
 s=swap(s,'thin();shadows();R.render(S,cam)}','thin();shadows();LOOK.draw()}');
 s=swap(s,'const water=still=>new T.ShaderMaterial(','const water=still=>LOOK.water?LOOK.water(still):new T.ShaderMaterial(');
 s=swap(s,'scatter(merge(palm),dMat,palms,130,true,false,[40,merge(palm2)]);','LOOK.palms(palms,palm,palm2);');
 s=swap(s,'scatter(merge(shrub),dMat,bush,240,true,false,[50]);','LOOK.bushes(bush,shrub);');
 s=swap(s,'scatter(merge(boat),dMat,fleet)','scatter(merge(LOOK.boat?LOOK.boat(boat):boat),dMat,fleet)');
 s=swap(s,'\nfunction buildBridge(B,q,{posts,rope,lamps,towers,legs}){','\nfunction buildBridge(B,q,o){if(o.towers&&LOOK.bridge)return LOOK.bridge(B,q,o);return buildBridge0(B,q,o)}\nfunction buildBridge0(B,q,{posts,rope,lamps,towers,legs}){');
 s=swap(s,'\nuseTrack(pref.track,pref.flip);size();menu();','\n/* ===== style test '+id+' ===== */\nconst ART='+JSON.stringify(Object.fromEntries(fs.existsSync(here('art'))?fs.readdirSync(here('art')).filter(f=>f.startsWith(id+'-')||f.startsWith('x-')).map(f=>[f.slice(2).split('.')[0],pic('art/'+f)]):[]))+';\n'+['base.js','models.js',id+'.js'].map(f=>fs.readFileSync(here(f),'utf8')).join('\n')+'\nLOOK.start();\nuseTrack(pref.track,pref.flip);LOOK.ready();size();menu();');
 s=swap(s,'({...p,mv:[j,gl,fl]})','({...p,mv:[j,gl,fl],kart:1})');
 s=swap(s,'\n/* ---------- renderer and mesh helpers ---------- */','\n'+fs.readFileSync(here('pre.js'),'utf8')+'/* ---------- renderer and mesh helpers ---------- */');
 const css=here(id+'.css');if(fs.existsSync(css))s=s.replace('</body>','<style>'+fs.readFileSync(css,'utf8')+'</style></body>');
 fs.mkdirSync(out,{recursive:true});fs.writeFileSync(path.join(out,id+'.html'),s);console.log(id,(s.length/1e6).toFixed(2)+' MB')}
