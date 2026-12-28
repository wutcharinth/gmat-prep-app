import {teachingFigure} from './TeachingFigure';
import {useCurrentFrame,useVideoConfig} from 'remotion';
import {AudioLines,ChartNoAxesCombined,Clock3,FilePenLine,MessagesSquare,ScanText,ListChecks,Scale,Search,BookOpen,Target,Link2,UserRound,MapPinned,Lightbulb} from 'lucide-react';
import type {VideoSlideDiagram} from './LessonVideoComposition';

function symbol(text:string) {
  if(/time|minutes?|pacing|speed|เวลา|นาที|วินาที|เร็ว/i.test(text))return Clock3;
  if(/listen|audio|sound|ฟัง|เสียง/i.test(text))return AudioLines;
  if(/speak|interview|dialogue|discuss|talk|conversation|พูด|สนทนา|สัมภาษณ์/i.test(text))return MessagesSquare;
  if(/write|writing|essay|letter|grammar|เขียน|จดหมาย|ไวยากรณ์/i.test(text))return FilePenLine;
  if(/reason|logic|judge|weigh|เหตุผล|ตัดสิน/i.test(text))return Scale;
  if(/number|score|band|graph|trend|data|คะแนน|ตัวเลข|กราฟ|แนวโน้ม/i.test(text))return ChartNoAxesCombined;
  if(/locat|map|route|แผนที่|ตำแหน่ง/i.test(text))return MapPinned;
  if(/scan|evidence|match|หลักฐาน|สแกน|จับคู่/i.test(text))return ScanText;
  if(/search|find|look|ตรวจ|ค้นหา/i.test(text))return Search;
  if(/check|test|exam|สอบ|เช็ก/i.test(text))return ListChecks;
  if(/read|word|vocab|lexical|อ่าน|ศัพท์/i.test(text))return BookOpen;
  if(/person|reader|candidate|ผู้รับ|ผู้สอบ/i.test(text))return UserRound;
  if(/goal|target|focus|จุดประสงค์|เป้าหมาย/i.test(text))return Target;
  if(/connect|link|relat|เชื่อม/i.test(text))return Link2;
  return Lightbulb;
}
export function IdeaFlow({slide}:{slide:VideoSlideDiagram}) {
  const t=useCurrentFrame()/useVideoConfig().fps;
  const ease=(start:number)=>1-Math.pow(1-Math.min(1,Math.max(0,(t-start)/.48)),3);
  const cues=slide.revealOffsetsSec!;
  const count=cues.length;
  const last=cues.reduce((v,s,i)=>t>=s?i:v,-1);
  const conclusion=slide.calloutOffsetSec ?? slide.durationSec;
  const detail=last<0?'':slide.nodes[last].detail;
  const span=last<0?0:(cues[last+1]??conclusion)-cues[last];
  const duplicate=['รูปย่อ|รูปเต็ม','Subject|Verbs','Condition|Consequence'].includes(slide.nodes.map(n=>n.title).join('|'));
  const readable=!duplicate&&span>=Math.max(3.4,detail.split(/\s+/).length/2.65+.6,detail.length/10+.6);
  return <div style={{position:'relative',height:454}}>
    <svg width="100%" viewBox="0 0 1428 156">
      {cues.map((at,i)=>{
        const x=(i+.5)*1428/count;
        const p=ease(at);
        const Icon=symbol(slide.nodes[i].title);
        const figure=teachingFigure(slide.nodes.map(n=>n.title).join('|'),i,p);
        if(figure)return <g data-teaching={i} key={i} opacity={p} transform={'translate('+x+' 78)'}>{figure}</g>;
        return <g key={i}>
          {i>0&&!slide.nodes.some(n=>n.title==="5–30–5 Clock"||n.title==="ลดเวลาเดินทางครึ่งหนึ่ง")&&<path d={'M'+(x-1428/count+65)+' 78H'+(x-65)} stroke="#ac5735" strokeWidth="8" pathLength="1" strokeDasharray="1" strokeDashoffset={1-p}/>}
          <circle cx={x} cy="78" r="62" fill="#eadbd1"/>
          <g opacity={p} transform={'translate('+x+' 78) scale('+(.72+.28*p)+')'}>
            <circle r="62" fill={i===last?'#984629':'#3a241d'}/>
            <Icon x="-34" y="-34" size={68} color="#fff6df" strokeWidth={1.8}/>
          </g>
        </g>;
      })}
    </svg>
    <div style={{display:'flex',textAlign:'center',fontWeight:800,fontSize:45,lineHeight:1.25}}>
      {slide.nodes.map((node,i)=><div key={i} style={{width:100/count+'%',padding:'0 12px',opacity:ease(cues[i])}}>{node.title}</div>)}
    </div>
    <div style={{position:'absolute',bottom:0,width:'100%',borderRadius:22,padding:'16px 28px',textAlign:'center',fontSize:43,lineHeight:1.25,fontWeight:750,background:t>=conclusion?'#2e614e':'#36201c',color:'#fff9ec',opacity:t>=conclusion?ease(conclusion):!readable?0:ease(cues[last])}}>
      {t>=conclusion?slide.callout:detail}
    </div>
  </div>;
}
export function fitsFlow(s:VideoSlideDiagram){
 const cues=s.revealOffsetsSec;
 if(!cues||(s.callout && !s.calloutOffsetSec)||cues.length!==s.nodes.length||cues.length<2||cues.length>3||(s.callout?.length??0)>85||s.factNote)return false;
 return s.nodes.every(({title,detail},i)=>title.length<=34&&detail.length<=85&&
    ((cues[i+1]??s.calloutOffsetSec??s.durationSec)-cues[i]>=Math.max(3.4,detail.split(/\s+/).length/2.65+.6,detail.length/10+.6)
     || !/[0-9“”"=→]/.test(detail)));
}
