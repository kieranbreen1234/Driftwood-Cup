// Makes the picture of far land that lies round the horizon of a map: mountains, worked out one by one from every point of the picture, with their own light and shadows.
// Run once on a computer, never on the phone. It uses the colours of the sky straight from index.html, so the haze fits.
// node landpic.js <settings.js> <out.png> [size of the preview, 1 is full]
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const [,,cfg,out,K=1]=process.argv,C=require(path.resolve(cfg));
const W=Math.round(4096*K),H=Math.round(C.rows*K),SS=C.ss||3;
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const p=await b.newPage();p.on('console',m=>console.log(m.text().slice(0,1500)));p.on('pageerror',e=>console.log('PAGE',String(e).slice(0,500)));
 await p.setContent('<canvas id=c></canvas>');const t0=Date.now();
 const url=await p.evaluate(async([W,H,SS,frag,uni])=>{const c=document.getElementById('c');c.width=W;c.height=H;const g=c.getContext('webgl2',{alpha:true,premultipliedAlpha:false,preserveDrawingBuffer:true});
  const sh=(t,s)=>{const q=g.createShader(t);g.shaderSource(q,s);g.compileShader(q);if(!g.getShaderParameter(q,g.COMPILE_STATUS))console.log(g.getShaderInfoLog(q));return q},q=g.createProgram();g.attachShader(q,sh(g.VERTEX_SHADER,'#version 300 es\nin vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'));g.attachShader(q,sh(g.FRAGMENT_SHADER,frag));g.linkProgram(q);if(!g.getProgramParameter(q,g.LINK_STATUS))console.log(g.getProgramInfoLog(q));
  g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);g.bindAttribLocation(q,0,'p');g.enableVertexAttribArray(0);g.vertexAttribPointer(0,2,g.FLOAT,false,0,0);g.useProgram(q);g.uniform2f(g.getUniformLocation(q,'res'),W,H);for(const k in uni)g.uniform3fv(g.getUniformLocation(q,k),uni[k]);
  g.enable(g.SCISSOR_TEST);const T=128;for(let y=0;y<H;y+=T)for(let x=0;x<W;x+=T){g.scissor(x,y,T,T);g.drawArrays(g.TRIANGLES,0,3);g.finish()}return c.toDataURL('image/png')},[W,H,SS,C.frag(SS,+process.env.SHOW||0),C.uni]);
 fs.writeFileSync(out,Buffer.from(url.split(',')[1],'base64'));console.log(out,W+'x'+H,Date.now()-t0,'ms');await b.close()})();
