import {UsersRound,UserRound,Coffee,TreeDeciduous,TramFront,Flame,Volume2} from 'lucide-react';

// Exact node pairings keep each figure tied to its verified teaching example.
export function teachingFigure(key:string,i:number,p:number) {
 const ink='#36201c',accent='#a3472b',green='#29604d';
 const fill=i?green:accent;
 const line={stroke:fill,fill:'none',strokeWidth:10,pathLength:1,strokeDasharray:1,strokeDashoffset:1-p};
 const style={fontSize:48,fontWeight:800,fill:ink};
 switch(key){
  case 'จบความคิด ↘|ยังมีรายการต่อ ↗':
   return <g><Volume2 x={-246} y={-40} size={78} color={ink}/><path {...line} d={i?'M-140 32 Q45 40 172 -54':'M-140 -32 Q45 -40 172 54'}/>
    <path d={i?'M135 -55H174V-16':'M135 55H174V16'} stroke={fill} strokeWidth={10} fill="none" opacity={p**4}/></g>;
  case '5–30–5 Clock|5 Blueprints|Templates':
   if(i!==0)return null;
   return <g transform={'scale('+p+' 1)'}>{[5,30,5].map((v,j)=><g key={j}><rect x={[-208,-150,154][j]} y="-45" width={v*10} height="90" rx="9" fill={j===1?ink:accent}/><text x={[-183,0,179][j]} y="17" textAnchor="middle" style={{...style,fill:'white'}}>{v}</text></g>)}</g>
  case 'เปิดจดหมาย|ลงท้าย':
   return <g><rect x="-192" y="-72" width="384" height="144" fill="#fff" stroke={ink} strokeWidth="4" rx="10"/>
   {[-45,-15,15,45].map((y,j)=><path key={j} d={'M-170 '+y+'h'+([150,340,310,140][j])} stroke={j===i*3?fill:'#decac0'} strokeWidth="15" pathLength="1" strokeDasharray="1" strokeDashoffset={j===i*3?1-p:0}/>)}</g>
  case 'Explain|Example':
   return <g>{['P','E','E','L'].map((v,j)=><g key={j} transform={'translate('+(j*120-180)+' 0)'}><rect x="-50" y="-52" width="100" height="104" rx="16" fill={j===i+1?fill:'#ead9cc'}/><text textAnchor="middle" y="18" style={{...style,fill:j===i+1?'white':ink}}>{v}</text></g>)}</g>
  case 'สะดวก|ลดเวลาเดินทางครึ่งหนึ่ง':
   if(!i)return null;
   return <g><rect x="-190" width="380" y="-50" height="36" rx="12" fill={ink}/><rect x="-190" width={380-190*p} y="16" height="36" rx="12" fill={green}/></g>
  case 'One person|Wider claim':
  case 'ภาพแคบ|ภาพกว้าง':
  case 'Content words|Function words':
  case 'คำหลัก|คำสั้น ๆ':
  case 'วันนี้|ปีหน้า':
  case 'Now|Next':
  case 'ตอนนี้|ตอนเด็ก': {
   const words=key.startsWith('Content')||key.startsWith('คำหลัก');
   if(words)return <g>{Array.from({length:17},(_,j)=><rect key={j} x={(j-8)*(i?13:23)} y={-(i?22:66)*(.6+.4*Math.cos(j*2.4))*p} width={i?9:16} height={(i?44:132)*(.6+.4*Math.cos(j*2.4))*p} fill={fill} rx={6}/>)}</g>;
   const Icon=key==='ตอนนี้|ตอนเด็ก'?(i?TreeDeciduous:TramFront):key==='วันนี้|ปีหน้า'||key==='Now|Next'?(i?Flame:Coffee):i?UsersRound:UserRound;
   return <Icon x={-70} y={-70} size={140} color={fill} strokeWidth={1.8}/>
  }
  case 'Subject|Verbs':
  case 'technology|develops / brings':
  case 'commit a crime|commit an offence':
  case 'Opening|Main clause':
  case 'Condition|Consequence':
  case 'รูปย่อ|รูปเต็ม':
  case 'Although / While|ประโยคหลัก': {
   const pair=({
    'Subject|Verbs':['Technology','develops · brings'],
    'technology|develops / brings':['1','+ s'],
    'commit a crime|commit an offence':['commit + a crime','commit + an offence'],
    'Opening|Main clause':['While … ,','…'],
    'Condition|Consequence':['If they subsidised …','… drivers would consider …'],
    'รูปย่อ|รูปเต็ม':["I'm   ·   can't",'I am   ·   cannot'],
    'Although / While|ประโยคหลัก':['Although … ,','…']
   } as Record<string,string[]>)[key];
   return <g transform={'translate('+((1-p)*(i?60:-60))+' 0)'}>
    <rect x="-342" y="-53" width="684" height="106" rx="30" fill={fill}/>
    <text textAnchor="middle" y="16" style={{...style,fontSize:46,fill:'white'}}>{pair[i]}</text>
   </g>;
  }
  case 'Word|Chunk':
   return <g>{(i?[-158,0,158]:[0]).map(x=><rect key={x} x={x*(2-p)-74} y="-52" width="148" height="104" rx="16" fill={x===0?accent:green}/>)}</g>;
  default:return null;
 }
}
