import sys
from PIL import Image,ImageDraw
out,n,*f=sys.argv[1:];n=min(int(n),len(f));ims=[Image.open(q).convert('RGB') for q in f];w,h=ims[0].size;o=Image.new('RGB',(w*n,h*((len(f)+n-1)//n)))
for i,m in enumerate(ims):
    o.paste(m,((i%n)*w,(i//n)*h));ImageDraw.Draw(o).text(((i%n)*w+8,(i//n)*h+6),str(i+1),fill=(255,255,255),stroke_width=2,stroke_fill=(0,0,0),font_size=22)
o.save(out);print(out,o.size)
