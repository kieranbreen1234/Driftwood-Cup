# puts new shapes of the two shortcuts into the game: cuts.py '<road side f t need open full close>' '<...>'
import sys,json,subprocess,re;sys.path.insert(0,'../gold')
from ed import Ed
e=Ed();rows=[]
for a in sys.argv[1:3]:
    c,d,f,t,need,o,w,z,*how=a.split()
    out=subprocess.run(['node','herm.js',c,d,f,t,need] if how else ['node','cut.js',c,d,f,t,'2.8',need,'0'],capture_output=True,text=True,env={'OUTP':'1','PATH':'/usr/bin:/bin:/usr/local/bin:/opt/node22/bin:'+__import__('os').environ['PATH']}).stdout.strip().split('\n')
    print(out[0]);print(out[1]);rows.append(f"  [{c},{d},{f},{t},{out[-1]},{o},{w},{z}]")
i=e.t.index("  // the last two are the risky shortcuts");i=e.t.index("\n",i)+1;j=e.t.index("]],\n",e.t.index("\n",i)+1)
e.t=e.t[:i]+",\n".join(rows)+e.t[j+1:]
e.save()
