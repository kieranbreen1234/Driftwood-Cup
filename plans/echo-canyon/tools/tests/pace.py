# set how quick each road is: python3 pace.py 'high row json' low w2 w3 ... w11
import sys,re,json
f='w.html';s=open(f).read();a=s.index(' PACE=[[[');b=s.index('];',a);h=sys.argv[1]
if h=='-':h=s[a+7:s.index(']],',a)+2]
else:h=json.dumps(json.loads(h),separators=(',',':'))
s=s[:a]+' PACE=['+h+','+','.join(sys.argv[2:])+s[b:];open(f,'w').write(s);print(s[a:a+420].split('\n')[0])
