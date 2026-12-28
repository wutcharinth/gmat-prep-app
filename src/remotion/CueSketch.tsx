import {useCurrentFrame,useVideoConfig} from 'remotion';
import {UserRound, MessagesSquare, Highlighter, TextSearch, FilePenLine, ListTree} from 'lucide-react';
import type {VideoSlideStatement} from './LessonVideoComposition';

export function sketchFor(s:VideoSlideStatement){
 if(s.guide||s.tiles||s.factNote||s.takeaway||s.lineOffsetsSec?.length!==2||s.lines.length!==2||s.lines.some(x=>x.length>68))return;
 const [a,b]=s.lines;
 if(b.startsWith('A fact →'))return; if(/[?？]|ไหม|หรือเปล่า/.test(a))return 'question';
 if(/paraphras|instead of|rephrase|synonym|แทนคำ|ถอดความ|คำพ้อง|พูดใหม่|เปลี่ยนคำ/i.test([s.headline,a,b].join(' ')))return 'rephrase';
 if(/paragraph|thesis|essay|introduction|topic sentence|ย่อหน้า|บทนำ|เรียงความ|บทสรุป/i.test([s.headline,a,b].join(' ')))return 'outline';
 if(/evidence|passage|keyword|หลักฐาน|คำสำคัญ|บทความ|เนื้อเรื่อง|ข้อความ/i.test(a+' '+b))return 'evidence';
}
export function CueSketch({slide:s}:{slide:VideoSlideStatement}){
 const time=useCurrentFrame()/useVideoConfig().fps;
 const kind=sketchFor(s);
 const dialogue=kind==='question';
 const outline=kind==='outline';
 return <div data-sketch={kind} style={{height:460,display:'flex',flexDirection:'column',justifyContent:'center',gap:24}}>
  {s.lines.map((line,i)=>{
   const f=Math.min(1,Math.max(0,(time-s.lineOffsetsSec![i])/.44));
   const p=f*f*(3-2*f);
   const Icon=dialogue?(i?MessagesSquare:UserRound):outline?(i?ListTree:FilePenLine):i?Highlighter:TextSearch;
   const right=i===1&&dialogue;
   return <div key={i} style={{display:'flex',alignItems:'center',flexDirection:right?'row-reverse':'row',gap:30,opacity:p,transform:'translateX('+((1-p)*(right?60:-60))+'px)',marginLeft:i&&!right?112:0}}>
    <div style={{background:i?'#984629':'#36201c',borderRadius:90,padding:26,display:'flex'}}><Icon color="#fff5e9" size={74}/></div>
    <div style={{position:'relative',fontSize:48,lineHeight:1.26,fontWeight:750,maxWidth:1110,padding:'20px 36px',background:i?'#295c4a':'#36201c',color:'#fff8ef',borderRadius:dialogue?(right?'38px 38px 0 38px':'38px 38px 38px 0'):22}}>
     {line}
     {!dialogue&&<div style={{position:'absolute',left:30,bottom:6,height:6,width:82*p+'%',background:'#f4bc82',borderRadius:10}}/>}
    </div>
   </div>
  })}
 </div>
}
