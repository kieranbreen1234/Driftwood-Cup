# the ways as shaped by the tool go into the game file (turned half round, like everything else)
import json,re,os
P=os.environ['GAMEF'];W=json.load(open('/tmp/claude-0/s/310907360945/scratchpad/ec2/ways.json'))
n=lambda v:0 if v==0 else (-v if not float(-v).is_integer() else int(-v))
opt=json.loads(os.environ.get('OPT','{}'))
f=lambda v:json.dumps(v,separators=(',',':'))
rows=[[a,d,p,q,[[n(x),n(z)] for x,z in Q]]+opt.get(str(i+2),[]) for i,(a,d,p,q,Q) in enumerate(W)]
s=open(P,encoding='utf8').read()
m=re.search(r' LINKS=\[(\[[01],-?1,.*?)\],\n // MEET:',s,re.S);assert m
s=s[:m.start()]+' LINKS=['+',\n  '.join(f(r) for r in rows)+'],\n // MEET:'+s[m.end():]
open(P,'w',encoding='utf8').write(s);print([r[:4]+r[5:] for r in rows])
