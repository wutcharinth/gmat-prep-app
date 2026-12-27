"""Screen teaching copy. Run against a storyboard, optionally compare an older one."""
import csv,json,sys,re,math,os
from pathlib import Path
rate=float(os.getenv("WORDS_PER_SECOND","2.65"))
thai=float(os.getenv("THAI_CHARS_PER_SECOND","10"))
def flatten(x):
 if isinstance(x,dict):return ' '.join(flatten(v) for k,v in x.items() if k not in ('tone','listen','color'))
 if isinstance(x,list):return ' '.join(map(flatten,x))
 return str(x)
def audit(board):
 out={}
 for s in board['slides']:
  a,b=s['startSec'],s['endSec'];g=s.get('guide',{});swap=g.get('untilSec',0); beats=[]
  def add(role,v,t=0,last=None,head=False):
   txt=flatten(v).strip()
   if not txt:return
   offset=t if head else max(t,swap)
   # 98% settling at 24 fps, measured with Remotion measureSpring.
   ready=round(a*24)+max(12,round(offset*24)+13 if offset or not head else 12)
   beats.append((role,txt,round(a+offset,3),ready/24,(round((a+last if last else b)*24)-ready)/24))
  for k in ('headline','eyebrow'):add(k,s.get(k,''),head=True)
  if g:
   add('guide',g['subject'],0,swap,True);add('guide-question',g['question'],g['cueSec'],swap,True)
  for k in ('badge','operator','legendLeft','legendRight','yPrefix','ySuffix','prompt','statement','subline','leftTitle','rightTitle','title','subtitle','body'):add(k,s.get(k,''))
  for k,key in [('tiles','tile'),('series','reveal'),('lines','line'),('nodes','reveal'),('rows','reveal'),('metrics','reveal'),('milestones','reveal'),('steps','step'),('items','item')]:
   for j,v in enumerate(s.get(k,[])):
    times=s.get(key+'OffsetsSec',[])
    add(k+str(j),v,times[j] if j<len(times) else 0)
  for k,key in [('factNote','factNote'),('footnote','footnote'),('callout','callout'),('takeaway','takeaway'),('answerReveal','answer'),('result','result')]:
   add(k,s.get(k,''),s.get(key+'OffsetSec',0),head=k=='factNote')
  for role,text,t,r,d in beats:
   def cost(v):
    letters=len(re.findall('[ก-๛]',v));words=len(re.findall("[a-zA-Z0-9]+",v))
    return letters/thai+words/rate
   extra=sum(cost(v) for k,v,_,rr,_ in beats if k!=role and abs(rr-r)<1.2)
   need=max(2 if cost(text)<1.7 else 3.5,cost(text)+.5)+min(extra*.6,5)
   if role.startswith(('nodes','items','series','rows','steps','answer','result')):need+=.8
   out[(s['id'],role)]=[t,round(r,3),round(d,3),round(need,3),d<need,text]
 return out
if __name__=='__main__':
 new=audit(json.load(open(sys.argv[1])));old=audit(json.load(open(sys.argv[2]))) if len(sys.argv)>2 else {}
 for k,v in new.items():
  if v[4] and k in old and not old[k][4]:print('Regression',k,v)
 if any(v[2]<=0 or v[4] and k in old and not old[k][4] for k,v in new.items()):sys.exit(1)

