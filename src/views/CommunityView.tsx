import { useEffect, useState } from 'react';
import { ArrowBigUp, CheckCircle2, Flag, MessagesSquare, Search } from 'lucide-react';
import { CURRICULUM_LESSONS } from '../data/curriculum';

type Kind = 'question' | 'feedback';
interface Post {
  id: number; parent: number | null; kind: Kind | 'reply'; lesson: string; body: string;
  created: number; alias: string; mine: number; voted: number; reported: number;
  accepted: number | null; votes: number;
}
type Board = { posts: Post[]; admin: boolean };
async function read(before?: number, signal?: AbortSignal): Promise<Board> {
  const response = await fetch('/api/community' + (before ? '?before=' + before : ''), {signal});
  if (!response.ok) throw Error();
  return response.json();
}

export function CommunityView({ th, signedIn, onSignIn, initialLesson, onLesson }: {
  th:boolean; signedIn:boolean; onSignIn:()=>void; initialLesson:string; onLesson:(id:string)=>void;
}) {
  const t = (en:string, thai:string) => th ? thai : en;
  const lang = th ? 'th' : 'en';
  const [board, setBoard] = useState<Board>();
  const [failure, setFailure] = useState(0);
  const [busy, setBusy] = useState(false);
  const [kind, setKind] = useState<Kind>('question');
  const [lesson, setLesson] = useState(initialLesson);
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('recent');
  const [draft, setDraft] = useState('');
  const [open, setOpen] = useState<number>();
  const [reply, setReply] = useState('');
  const [more, setMore] = useState(false);
  const posts = board?.posts ?? [];
  const roots = posts.filter(p=>!p.parent);
  const before = roots.at(-1)?.id;
  useEffect(()=>{
    const abort = new AbortController();
    read(undefined,abort.signal).then(data=>{
      setBoard(data);
      setMore(data.posts.filter(p=>!p.parent).length===30);
    }).catch(()=>{if(!abort.signal.aborted)setFailure(503)});
    return ()=>abort.abort();
  },[]);
  async function refresh(append=false) {
    setBusy(true);
    setFailure(0);
    try {
      const data = await read(append ? before : undefined);
      setMore(data.posts.filter(p=>!p.parent).length===30);
      setBoard(append ? {...data, posts:[...posts,...data.posts]} : data);
    } catch {setFailure(503)}
    finally {setBusy(false)}
  }
  async function send(action:string, id?:number) {
    if (!signedIn) return onSignIn();
    if (busy || (action==='hide' && !window.confirm(t('Remove this post and its replies?','ลบข้อความนี้และคำตอบทั้งหมดหรือไม่')))) return;
    setBusy(true);
    setFailure(0);
    try {
      const res=await fetch('/api/community',{method:'POST',headers:{'Content-Type':'application/json'},
        body:JSON.stringify({action,id,lesson,body:action==='reply'?reply:action===kind?draft:''})});
      if (!res.ok) {setFailure(res.status);return}
      if (action===kind) {
        setDraft(''); setQuery(''); setSort('recent');
        await refresh();
      } else if (board) {
        const { post } = await res.json() as { post?: Post };
        if(action==='reply')setReply('');
        const updated=posts.filter(p=>action!=='hide'||(p.id!==id && p.parent!==id)).map(p=>{
          if(action==='accept' && posts.find(a=>a.id===id)?.parent===p.id)return {...p,accepted:id!};
          if(p.id!==id)return p;
          if(action==='report'||action==='dismiss')return {...p,reported:Number(action==='report')};
          if(action==='vote'||action==='unvote')return {...p,voted:Number(action==='vote'),votes:p.votes+(action==='vote'?1:-1)};
          return p;
        });
        setBoard({...board,posts:post?[post,...updated]:updated});
      }
    } catch {setFailure(503)}
    finally {setBusy(false)}
  }
  const replies=(p:Post)=>posts.filter(a=>a.parent===p.id).reverse();
  const topic=(id:string)=>CURRICULUM_LESSONS.find(l=>l.id===id)?.title[lang];
  const matches=roots.filter(p=>p.kind===kind && (kind==='feedback'||!lesson||p.lesson===lesson)
    && [p,...replies(p)].some(a=>a.body.toLowerCase().includes(query.trim().toLowerCase()))
    && (sort!=='reported'||[p,...replies(p)].some(a=>a.reported))
    && (sort!=='open'||!replies(p).length));
  if(sort==='top')matches.sort((a,b)=>b.votes-a.votes);
  function entry(p: Post, parent?: Post) {
    const accepted=parent?.accepted===p.id;
    return <div className="thread-entry" key={p.id}>
      <div className="thread-meta">
        <b>{p.mine?t('You','คุณ'):'Elo · '+p.alias}</b>
        <time>{new Date(p.created*1000).toLocaleDateString(lang,{day:'numeric',month:'short',year:'numeric'})}</time>
        {accepted && <strong><CheckCircle2 size={15}/> {t('Accepted','คำตอบที่เลือก')}</strong>}
        {p.lesson && topic(p.lesson) && <button onClick={()=>onLesson(p.lesson)}>{topic(p.lesson)}</button>}
      </div>
      <p>{p.body}</p>
      <div className="thread-actions">
        <button disabled={busy} aria-label={t('Upvote','โหวต')} aria-pressed={!!p.voted} onClick={()=>send(p.voted?'unvote':'vote',p.id)}><ArrowBigUp size={18}/>{p.votes}</button>
        {!parent && <button aria-expanded={open===p.id} onClick={()=>{setOpen(open===p.id?undefined:p.id);setReply('')}}>
          <MessagesSquare size={16}/>{t('Reply','ตอบ')} · {replies(p).length}</button>}
        {!!parent?.mine && parent.kind==='question' && !accepted && <button disabled={busy} onClick={()=>send('accept',p.id)}>{t('Accept answer','เลือกคำตอบ')}</button>}
        {!p.mine && <button disabled={busy||!!p.reported} onClick={()=>send('report',p.id)}><Flag size={14}/>{p.reported?t('Reported','รายงานแล้ว'):t('Report','รายงาน')}</button>}
        {board?.admin && !!p.reported && <button disabled={busy} onClick={()=>send('dismiss',p.id)}>{t('Dismiss report','ปิดรายงาน')}</button>}
        {(p.mine||board?.admin) && <button disabled={busy} onClick={()=>send('hide',p.id)}>{t('Remove','ลบ')}</button>}
      </div>
    </div>;
  }
  return <div className="board">
    <header><h1>{t('Community','ชุมชน')}</h1><p>{t('Compare solutions, share ideas and help shape EloFocus.','แลกเปลี่ยนวิธีทำโจทย์และช่วยกันพัฒนา EloFocus')}</p></header>
    <section className="study-panel">
      <div className="board-tabs">{(['question','feedback'] as const).map(k=>
        <button key={k} aria-pressed={kind===k} onClick={()=>{setKind(k);setOpen(undefined);setDraft('');setQuery('')}}>
          {k==='question'?t('GMAT questions','ถามโจทย์ GMAT'):t('App feedback','ข้อเสนอแนะ')}</button>)}</div>
      {kind==='question' && <select aria-label={t('Lesson','บทเรียน')} value={lesson} onChange={e=>setLesson(e.target.value)}>
        <option value="">{t('All lessons','ทุกบทเรียน')}</option>
        {CURRICULUM_LESSONS.map(l=><option key={l.id} value={l.id}>{l.title[lang]}</option>)}</select>}
      {signedIn ? <form onSubmit={e=>{e.preventDefault();void send(kind)}}>
        <textarea aria-label={t('New post','โพสต์ใหม่')} value={draft} onChange={e=>setDraft(e.target.value)} maxLength={1200}
          placeholder={kind==='question'?t('Where did you get stuck? Share your reasoning.','ติดตรงไหน ลองเล่าวิธีคิดของคุณ'):t('What would make studying easier?','อยากให้ปรับปรุงอะไรบ้าง')}/>
        <small>{t('Public under an alias. Use your own words and leave out personal details.','แสดงนามแฝงต่อสาธารณะ โปรดใช้คำของคุณเองและงดข้อมูลส่วนตัว')}</small>
        <button className="btn btn-primary" disabled={!board||busy||!draft.trim()}>{t('Post','โพสต์')}</button>
      </form> : <button className="btn btn-primary" onClick={onSignIn}>{t('Sign in to post or vote','เข้าสู่ระบบเพื่อโพสต์หรือโหวต')}</button>}
    </section>
    <div className="board-filter"><label><Search size={16}/><input type="search" aria-label={t('Search','ค้นหา')} placeholder={t('Search loaded discussions','ค้นหาในการสนทนาที่โหลดแล้ว')} value={query} onChange={e=>setQuery(e.target.value)}/></label>
      <select aria-label={t('Order','เรียง')} value={sort} onChange={e=>setSort(e.target.value)}>
        <option value="recent">{t('Newest','ล่าสุด')}</option><option value="top">{t('Top voted','โหวตสูงสุด')}</option>
        <option value="open">{t('No replies','ยังไม่มีคำตอบ')}</option>
        {board?.admin && <option value="reported">{t('Reported','ถูกรายงาน')}</option>}
      </select>
    </div>
    {!!failure && <p role="alert" className="study-panel">{failure===429?t('Posting too quickly. Try again in a minute.','กรุณารอสักครู่แล้วลองใหม่'):failure===401?t('Please sign in again.','กรุณาเข้าสู่ระบบอีกครั้ง'):t('Couldn’t connect to the board.','ไม่สามารถเชื่อมต่อชุมชนได้')} <button className="text-link" onClick={()=>refresh()}>{t('Refresh','โหลดใหม่')}</button></p>}
    {!failure && !matches.length && <p className="study-panel">{!board?t('Loading…','กำลังโหลด…'):t('No discussions here yet.','ยังไม่มีการสนทนา')}</p>}
    {matches.map(p=><article className="study-panel" key={p.id}>
      {entry(p)}
      {replies(p).filter(r=>open===p.id||p.accepted===r.id||sort==='reported').sort((a,b)=>Number(b.id===p.accepted)-Number(a.id===p.accepted)).map(r=>entry(r,p))}
      {open===p.id && (signedIn?<form onSubmit={e=>{e.preventDefault();void send('reply',p.id)}}>
        <textarea aria-label={t('Your reply','คำตอบของคุณ')} maxLength={1200} value={reply} onChange={e=>setReply(e.target.value)}/>
        <button className="btn btn-primary" disabled={busy||!reply.trim()}>{t('Send reply','ส่งคำตอบ')}</button>
      </form>:<button className="text-link" onClick={onSignIn}>{t('Sign in to reply','เข้าสู่ระบบเพื่อตอบ')}</button>)}
    </article>)}
    {more && <button className="text-link" disabled={busy} onClick={()=>refresh(true)}>{t('Load older discussions','โหลดการสนทนาเก่า')}</button>}
  </div>;
}
