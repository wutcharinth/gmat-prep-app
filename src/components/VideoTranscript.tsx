import { useEffect, useId, useRef, useState, type RefObject } from 'react';
import index from '../../shared/transcripts.json';

type Cue = [number,number,string];
const files: Record<string,string[]> = index;
const stamp = (t:number) => Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');

export function VideoTranscript({mediaKey, sha, video, thai}:{
  mediaKey:string; sha:string; video:RefObject<HTMLVideoElement|null>; thai:boolean
}) {
  const [show,setShow]=useState(false);
  const [rows,setRows]=useState<Cue[]>([]);
  const [failed,setFailed]=useState(false);
  const [retry,setRetry]=useState(0);
  const [query,setQuery]=useState('');
  const [active,setActive]=useState(-1);
  const [follow,setFollow]=useState(true);
  const list=useRef<HTMLDivElement>(null);
  const id=useId();
  const [hash,file]=files[mediaKey]??[];
  useEffect(()=>{
    if(!show || rows.length || hash!==sha)return;
    const control=new AbortController();
    fetch('/transcripts/'+file+'.json',{signal:control.signal})
      .then(r=>{if(!r.ok)throw Error();return r.json()})
      .then(data=>{
        if(!Array.isArray(data)||!data.length||!data.every(c=>Array.isArray(c)&&Number.isFinite(c[0])&&typeof c[2]==='string'))throw Error();
        if(!control.signal.aborted)setRows(data);
      }).catch(()=>{if(!control.signal.aborted)setFailed(true)});
    return ()=>control.abort();
  },[show,file,hash,sha,retry,rows.length]);
  useEffect(()=>{
    const el=video.current;
    if(!show||!el||!rows.length)return;
    function update(){
      const t=el!.currentTime;
      let lo=0,hi=rows.length;
      while(lo<hi){const mid=(lo+hi)>>1;if(rows[mid][0]<=t)lo=mid+1;else hi=mid}
      setActive(lo && t<rows[lo-1][1]+0.3?lo-1:-1);
    }
    update();
    el.addEventListener('timeupdate',update);
    el.addEventListener('seeking',update);
    return ()=>{el.removeEventListener('timeupdate',update);el.removeEventListener('seeking',update)};
  },[show,rows,video]);
  useEffect(()=>{
    const box=list.current;
    const item=box?.querySelector<HTMLElement>('[aria-current]');
    if(box&&item&&follow&&!query)box.scrollTop=item.offsetTop-box.clientHeight/3;
  },[active,follow,query,show]);
  if(!file||hash!==sha)return null;
  const q=query.trim().toLowerCase();
  const matches=rows.map((c,i)=>({c,i})).filter(({c})=>!q||c[2].toLowerCase().includes(q));
  const search=thai?'ค้นหาในบทพูด':'Search transcript';
  return <>
    <button className="btn btn-secondary" aria-expanded={show} aria-controls={id} onClick={()=>{setShow(!show);setFailed(false);setFollow(true);setQuery('')}}>
      {thai?(show?'ซ่อนบทพูด':'แสดงบทพูด'):(show?'Hide transcript':'Show transcript')}
    </button>
    {show&&<aside id={id} className="spoken" aria-label={thai?'บทพูด':'Transcript'}>
      <small>{thai?'ถอดเสียงอัตโนมัติ อาจมีข้อผิดพลาด':'Automatic transcript · May contain errors'}</small>
      {failed?<button className="btn" onClick={()=>{setFailed(false);setRetry(retry+1)}}>{thai?'โหลดไม่ได้ ลองอีกครั้ง':'Could not load transcript. Retry'}</button>:
      !rows.length?<div role="status">{thai?'กำลังโหลด…':'Loading…'}</div>:<>
        <input type="search" aria-label={search} placeholder={search} value={query} onChange={e=>setQuery(e.target.value)}/>
        {(!follow||query)&&<button className="btn btn-sm" onClick={()=>{setFollow(true);setQuery('')}}>{thai?'กลับไปยังช่วงที่เล่น':'Follow playback'}</button>}
        {!matches.length&&<div role="status">{thai?'ไม่พบคำที่ค้นหา':'No matches'}</div>}
        <div className="spoken-list" ref={list} onWheel={()=>setFollow(false)} onTouchMove={()=>setFollow(false)}
          onKeyDown={e=>{
            setFollow(false);
            if(e.key==='ArrowDown'||e.key==='ArrowUp'){
              e.preventDefault();
              const target=e.target as HTMLElement;
              ((e.key==='ArrowDown'?target.nextElementSibling:target.previousElementSibling) as HTMLElement|null)?.focus();
            }
          }}>
          {matches.map(({c:[start,,text],i})=><button key={i} aria-current={active===i?'time':undefined}
            onClick={()=>{if(video.current)video.current.currentTime=start;setFollow(true)}}>
            <time>{stamp(start)}</time><span lang={mediaKey.slice(-2)}>{text}</span>
          </button>)}
        </div>
      </>}
    </aside>}
  </>;
}
