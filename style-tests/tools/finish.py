# turns a cloud picture into the small file the game loads, and hangs the clouds of the handmade style on threads
import sys,json,subprocess
from PIL import Image,ImageDraw
src,cfg,out=sys.argv[1:4];im=Image.open(src).convert('RGBA');W,H=im.size
t=json.loads(subprocess.check_output(['node','-e',"console.log(JSON.stringify(require(require('path').resolve(process.argv[1])).threads||[]))",cfg]))
if t:
    k=3;lay=Image.new('RGBA',(W*k//1,H*k//1),(150,120,90,0)) if W<=2048 else Image.new('RGBA',(W,H),(150,120,90,0));d=ImageDraw.Draw(lay);w=lay.size[0]/W
    for az,el in t:
        x=(az/360+.5)%1*lay.size[0];y=(1-(el+2)/47)*lay.size[1];d.line([(x,0),(x,y+30*w)],fill=(150,120,92,205),width=max(1,int(1*w)))
    lay=lay.resize((W,H),Image.LANCZOS);lay.alpha_composite(im);im=lay
im.save(out,quality=86,method=6)
