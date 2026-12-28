"""Build WebVTT from released timed speech. Run from repository root."""
from pathlib import Path
import json,math,re,html,hashlib,unicodedata
load=lambda p: json.loads(Path(p).read_text())
release=load('shared/video-release.json')['videos']
manifest={}
out=Path('public/captions')
out.mkdir(exist_ok=True)
def ts(sec):
 m,ms=divmod(round(sec*1000),1000)
 h,s=divmod(m,3600)
 return f'{h:02}:{s//60:02}:{s%60:02}.{ms:03}'
def split(x,limit):
 if len(x)<=limit:return [x]
 parts=[]
 while len(x)>limit:
  goal=len(x)/math.ceil(len(x)/limit)
  choices=[m.start() for m in re.finditer(r' ',x[:limit+1])]
  if not choices:break
  j=min(choices,key=lambda n:abs(n-goal)-(4 if x[n-1] in '?!.,;' else 0))
  parts.append(x[:j]);x=x[j+1:]
 return parts+[x]
def cues(rows):
 # Keep recorded boundaries. Split long speech proportionally inside that segment.
 for i,(a,b,x) in enumerate(rows):
  b=min(b,rows[i+1][0]) if i+1<len(rows) else b
  if b<=a:raise ValueError((a,b,x))
  chunks=split(x,68)
  total=sum(map(len,chunks))
  t=a
  for piece in chunks:
   end=t+(b-a)*len(piece)/total
   yield [t,end,'\n'.join(split(piece,37))]
   t=end
def consolidate(items,duration):
 result=[]
 for a,b,x in items:
  if result:
   t,u,y=result[-1]
   if (u-t<1.05 or b-a<.85) and a-u<.3 and b-t<5.8 and max(len(x),len(y))<=37:
    result[-1]=[t,b,y+'\n'+x];continue
  result.append([a,b,x])
 for i,(a,b,x) in enumerate(result):
  stop=result[i+1][0] if i+1<len(result) else duration
  yield a,min(stop,max(b,min(a+1.12,b+.45))),x
def publish(k,sha,data):
 assert sha==release[k]['sha']
 prev=0;vtt='WEBVTT\n\n'
 for a,b,x in data:
  assert round(a,3)>=round(prev,3) and round(b,3)>round(a,3) and x.strip() and '�' not in x,(k,a,b,x)
  prev=b
  vtt+=f'{ts(a)} --> {ts(b)}\n{html.escape(x,quote=False)}\n\n'
 assert abs(prev-release[k]['duration'])<5
 name=hashlib.sha256(vtt.encode()).hexdigest()[:20]
 (out/(name+'.vtt')).write_text(vtt)
 manifest[k]=[sha,name]
for k,(sha,file) in load('shared/transcripts.json').items():
 if not k.endswith('-en'):continue
 path=Path('scripts/data/transcripts')/(file+'.json')
 assert hashlib.sha256(path.read_bytes()).hexdigest()[:20]==file
 rows=load(path)
 assert all(not re.search('[ก-๙]',x) for _,_,x in rows)
 data=list(consolidate(cues(rows),release[k]['duration']))
 norm=lambda l:''.join(''.join(x.split()) for _,_,x in l)
 assert norm(data)==norm(rows)
 publish(k,sha,data)
assert len(manifest)==22
for p in Path('scripts/data/thai-cc').glob('*.json'):
 d=load(p)
 if d['reviewed']:publish(p.stem,d['sha'],d['cues'])
Path('shared/captions.json').write_text(json.dumps(manifest,indent=2)+'\n')
print(len(manifest),'tracks')
