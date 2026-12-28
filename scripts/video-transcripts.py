"""Usage: python scripts/video-transcripts.py IELTS_WORKSPACE GMAT_SYNC from project root."""
import csv,json,sys,hashlib,re
from pathlib import Path as P
root,g=map(P,sys.argv[1:])
def load(p):return json.loads(p.read_text())
release=load(P('shared/video-release.json'))
v=release['videos']
files=P('scripts/data/transcripts');files.mkdir(exist_ok=True)
index={}
edits=load(P('scripts/transcript-edits.json'))
def save(k,s,sha):
 if sha!=v[k]['sha']:
  assert release['priorVisuals']['versions'][k]==sha
  updated=load(root/'visual-out'/(n+'.pass.json'))
  assert updated['sha']==v[k]['sha'] and updated['aac']==proof.get('aac',proof.get('audio')),k
 duration=v[k]['duration']
 rows=[]
 for a,b,x in s:
  x=re.sub(r'\s+',' ',x.strip())
  x=re.sub(r'\bG[ -]?(?:MAT|Map|Mat|mat) Focus\b','GMAT Focus',x)
  if not x or a>=duration:continue
  if rows and a<=rows[-1][0]:
   assert rows[-1][0]-a<.5
   rows[-1][1]=max(b,rows[-1][1]);rows[-1][2]+=' '+x
  else:rows.append([round(a,3),round(min(duration,b),3),x])
 if k in edits:
  source,patches=edits[k]
  assert sha==source
  for lo,hi,z in reversed(patches):
   assert abs(z[0][0]-rows[lo][0])<1 and abs(z[-1][1]-rows[hi][1])<1.6,k
   rows[lo:hi+1]=z
 for i,(a,b,x) in enumerate(rows):
  assert 0<=a<b<=duration+.1 and x.strip() and '�' not in x,(k,i)
  assert not i or rows[i-1][0]<a<=rows[i-1][1]+4,(k,i)
 assert rows[0][0]<10 and abs(rows[-1][1]-duration)<5 and len(rows)>100,k
 assert ('-th' in k)==(sum(bool(re.search('[ก-๙]',x)) for a,b,x in rows)>len(rows)*.15),k
 data=json.dumps(rows,ensure_ascii=False,separators=(',',':')).encode()
 name=hashlib.sha256(data).hexdigest()[:20]
 (files/(name+'.json')).write_bytes(data)
 index[k]=[v[k]['sha'],name]
 print(k,len(rows),round(max(b[0]-a[1] for a,b in zip(rows,rows[1:])),2))
for r in csv.DictReader(open(g/'final/verified.csv')):
 k=r['url'].split('key=')[1].split('&')[0];s=load(g/'speech'/(r['id']+'.json'))
 assert s['audio']==r['audioSHA']
 save(k,[(a,b,x) for a,b,x,*_ in s['segments']],r['sha'])
for r in csv.DictReader(open(root/'delivery.csv')):
 n=r['episode'];k=r['video'].split('.')[0];f=root/'pickups/final'/(n+'.transcript.json')
 if f.exists():
  proof=load(root/'pickups/final'/(n+'.pass.json'))
  latest=root/'note-size'/(n+'.pass.json')
  if latest.exists():
   updated=load(latest);assert proof['aac']==updated['aac'];proof=updated
 else:
  proof=load(root/'mobileqa/proof'/(n+'.json'))
  f=(root/'asr' if int(n[:2])>=8 else P.home()/'elofocus-ielts/review-delivery')/(k.removesuffix('-th')+'.transcript.json')
 d=load(f)
 if n=='01th':
  # Two overlapping ASR passes. Checked against the published recording.
  d=[i for i in d if not 493.18<=i['start']<504.5]
  d.extend(dict(start=a,end=b,text=x) for a,b,x in [
   (493.18,497.16,'ซึ่งเอกสารเรียกว่า ภูมิคุ้มกันกับดักเปลี่ยนคำตอบครับ'),
   (497.16,500.74,'มันคือการที่เขาตั้งใจวางคำตอบผิดมาหลอกเราก่อนใช่ไหมคะ'),
   (501.18,501.92,'ใช่ครับ'),(502.1,503.94,'เขาตั้งใจวางหลอกไว้ก่อนเสมอเลย')])
  d.sort(key=lambda i:i['start'])
 save(k,[(i['start'],i['end'],i['text']) for i in d],proof['sha'])
assert set(index)==set(v) and len(index)==44
P('shared/transcripts.json').write_text(json.dumps(index,indent=2)+'\n')
