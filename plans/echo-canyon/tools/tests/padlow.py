# put pads on the low road in a copy: python3 padlow.py out.html 'json' lowpace
import sys,re,json
s=open('w.html').read();i=s.index('CPADS=[');j=s.index('.map(q=>q.map(([s,l])=>({s,l})))',i)
P=json.loads(s[i+6:j]);P[1]=json.loads(sys.argv[2]);s=s[:i]+'CPADS='+json.dumps(P,separators=(',',':'))+s[j:]
if len(sys.argv)>3:
    a=s.index(' PACE=[[[');k=s.index(']],',a)+3;e=s.index(',',k);s=s[:k]+sys.argv[3]+s[e:]
open(sys.argv[1],'w').write(s)
