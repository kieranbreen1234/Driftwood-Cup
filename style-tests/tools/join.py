# puts the clouds of a map (512 rows) and its far land below them into one small picture for the art folder
# python3 join.py clouds.png land.png out.webp [quality]
import sys
from PIL import Image
a,b=Image.open(sys.argv[1]).convert('RGBA'),Image.open(sys.argv[2]).convert('RGBA');q=int(sys.argv[4]) if len(sys.argv)>4 else 72
o=Image.new('RGBA',(a.width,a.height+b.height));o.paste(a,(0,0));o.paste(b,(0,a.height));o.save(sys.argv[3],quality=q,method=6,alpha_quality=70)
import os;print(o.size,os.path.getsize(sys.argv[3]),'bytes')
