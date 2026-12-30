# puts the parts of the canyon together with the rest of the game
import re,sys,os
H=os.path.dirname(os.path.abspath(__file__));P=os.path.join(H,'parts');b=open(os.path.join(H,'base.html'),encoding='utf-8').read()
rd=lambda n:open(os.path.join(P,n),encoding='utf-8').read().rstrip('\n') if os.path.exists(os.path.join(P,n)) else ''
def sw(o,n,c=1):
    global b
    k=b.count(o)
    if k!=c: sys.exit(f'{k} times instead of {c}: {o[:90]}')
    b=b.replace(o,n)
# the bare builder goes, the new one takes its place
i=b.index('function canyon(){const M=');j=b.index('/* ---------- choosing a track ---------- */')
old=b[i:j]
b=b[:i]+'\n'.join(rd(n) for n in('land.js','carve.js','build.js','nature.js','wind.js','sights.js','beasts.js','canyon.js'))+'\n\n'+b[j:]
exec(rd('patch.py'))
open(os.path.join(H,'w.html'),'w',encoding='utf-8').write(b);print(len(b),'bytes, old builder',len(old))
