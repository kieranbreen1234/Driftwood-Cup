# put a picture into the menu: setpic.py name file.png [quality] [dots to cut off below]
import sys,re,base64,io
from PIL import Image
n,f=sys.argv[1:3];q=int(sys.argv[3]) if len(sys.argv)>3 else 80;cut=int(sys.argv[4]) if len(sys.argv)>4 else 0
a=Image.open(f).convert('RGB');w,h=a.size;H=h-cut;W=round(H*576/321);x=(w-W)//2
a=a.crop((x,0,x+W,H)).resize((576,321),Image.LANCZOS);b=io.BytesIO();a.save(b,'WEBP',quality=q,method=6)
P='/home/user/Driftwood-Cup/index.html';t=open(P).read();i=t.index('const PICS={');m=re.compile(r"(\b"+n+r":')data:image/\w+;base64,[^']+'").search(t,i)
s=m.group(1)+'data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode()+"'"
open(P,'w').write(t[:m.start()]+s+t[m.end():]);print(n,len(b.getvalue()),'bytes, was',m.end()-m.start(),'now',len(s))
