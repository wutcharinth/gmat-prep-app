import {useCurrentFrame,useVideoConfig} from 'remotion';

function ease(time:number,start:number) {
  const f=Math.min(1,Math.max(0,(time-start)/.48));
  return f*f*(3-2*f);
}
export function BandAverage({thai}:{thai:boolean}) {
  const t=useCurrentFrame()/useVideoConfig().fps;
  const values=[8,7.5,6.5,7];
  const starts=thai?[6.69,7.04,9.61,12.9]:[5.62,6.88,7.84,8.92];
  const total=ease(t,thai?13.6:11.6);
  const mean=ease(t,thai?17.3:17);
  const rounded=ease(t,thai?33.45:24.46);
  const x=940+185*rounded;
  return <svg viewBox="0 0 1420 510" width="100%" style={{display:'block',fontSize:44,fontWeight:700,fill:'#36201c'}}>
    <rect width="690" height="510" rx="32" fill="#36201c"/>
    {values.map((v,i)=>{
      const y=74+i*116;
      const p=ease(t,starts[i]);
      return <g key={i}>
        <text x="34" y={y+12} fill="#fff7ed">{['Listening','Reading','Writing','Speaking'][i]}</text>
        <rect x="268" y={y-20} width="255" height="36" rx="18" fill="#725044"/>
        <rect x="268" y={y-20} width={255*v*p/9} height="36" rx="18" fill="#f4bf80"/>
        <text x="650" y={y+15} textAnchor="end" fill="#fff7ed" opacity={p}>{v.toFixed(1)}</text>
      </g>;
    })}
    <rect x="720" width="700" height="510" rx="32" fill="#f5e5d9"/>
    <g textAnchor="middle">
      <text x="1070" y="74">{thai?'หาค่าเฉลี่ย 4 ทักษะ':'Average the four scores'}</text>
      <text x="1070" y="173" fontSize="64" opacity={total}>29 ÷ 4<tspan opacity={mean}> = 7.25</tspan></text>
      <path d="M755 332H1310" stroke="#805547" strokeWidth="7" strokeLinecap="round"/>
      {[0,1,2,3].map(i=><path key={i} d={'M'+(755+i*185+0)+' 320v25'} stroke="#805547" strokeWidth="6"/>)}
      <g opacity={mean}><circle cx={x} cy="332" r="19" fill="#994628"/><text x={x} y="283" fill="#883719">{rounded>.9?'7.5':'7.25'}</text></g>
      <g opacity={rounded}><rect x="775" y="389" width="590" height="90" rx="24" fill="#2f684f"/><text x="1070" y="451" fill="white" fontSize="52">{thai?'ปัดขึ้นเป็น':'Overall band'} 7.5</text></g>
    </g>
  </svg>;
}
