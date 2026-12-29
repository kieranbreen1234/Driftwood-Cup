# sets the speed pads and the pace of each road in the work copy: PACE='[...]' python3 pads.py '{"0":[[s,l],...],...}'
import os,re,json,sys
P=os.environ['GAMEF'];s=open(P,encoding='utf8').read();D=json.loads(sys.argv[1]);f=lambda v:json.dumps(v,separators=(',',':'))
m=re.search(r'CPADS=\[.*?\]\.map\(q=>q\.map\(\(\[s,l\]\)=>\(\{s,l\}\)\)\)',s);assert m
s=s[:m.start()]+'CPADS='+f([D.get(str(i),[]) for i in range(10)])+'.map(q=>q.map(([s,l])=>({s,l})))'+s[m.end():]
if os.environ.get('PACE'):
    m=re.search(r" PACE=\[.*?\];\n",s);assert m
    s=s[:m.start()]+' PACE='+os.environ['PACE'].replace(' ','')+';\n'+s[m.end():]
open(P,'w',encoding='utf8').write(s)
