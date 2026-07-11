import { Info, ArrowRight, AlertTriangle, TrendingUp, Activity } from 'lucide-react'

const ALERTS = [
  {
    id:1, Icon:Activity,
    iconBg:'rgba(239,68,68,0.15)', iconColor:'#EF4444',
    title:'CORRELATION ALERT', titleColor:'#EF4444',
    badge:'HIGH RISK', badgeBg:'rgba(239,68,68,0.15)', badgeBorder:'rgba(239,68,68,0.45)', badgeColor:'#EF4444',
    desc:'High correlation detected between EUR/USD and GBP/USD positions. Consider reducing exposure.',
    conf:92, confColor:'#EF4444', confTrack:'#2D1515', time:'2m ago',
  },
  {
    id:2, Icon:AlertTriangle,
    iconBg:'rgba(245,158,11,0.14)', iconColor:'#F59E0B',
    title:'RISK LIMIT WARNING', titleColor:'#F59E0B',
    badge:'MEDIUM RISK', badgeBg:'rgba(245,158,11,0.12)', badgeBorder:'rgba(245,158,11,0.45)', badgeColor:'#F59E0B',
    desc:'You are approaching your daily loss limit. Current usage: 78% of daily limit.',
    conf:78, confColor:'#F59E0B', confTrack:'#2D2410', time:'5m ago',
  },
  {
    id:3, Icon:TrendingUp,
    iconBg:'rgba(16,185,129,0.14)', iconColor:'#10B981',
    title:'POSITIVE INSIGHT', titleColor:'#10B981',
    badge:'LOW RISK', badgeBg:'rgba(16,185,129,0.12)', badgeBorder:'rgba(16,185,129,0.4)', badgeColor:'#10B981',
    desc:'Your risk-adjusted returns are optimal. Keep maintaining your discipline.',
    conf:85, confColor:'#10B981', confTrack:'#0D2018', time:'12m ago',
  },
]

export default function AICommandCenter() {
  return (
    <div className="bg-card border border-border rounded-xl" style={{ padding:'18px 16px', display:'flex', flexDirection:'column', gridArea:'ai' }}>
      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:12, flexShrink:0 }}>
        <div style={{ display:'flex', alignItems:'center', gap:7 }}>
          <span style={{ color:'#fff', fontSize:12, fontWeight:800, letterSpacing:'.08em', textTransform:'uppercase' }}>AI Command Center</span>
          <Info size={13} style={{ color:'#4B5563' }}/>
        </div>
        <button style={{ display:'flex', alignItems:'center', gap:4, color:'#FF7A00', fontSize:11, fontWeight:600, background:'none', border:'none', cursor:'pointer' }}>
          View All Insights <ArrowRight size={12}/>
        </button>
      </div>

      <div style={{ display:'flex', flexDirection:'column', gap:10, flex:1 }}>
        {ALERTS.map(({ id, Icon, iconBg, iconColor, title, titleColor, badge, badgeBg, badgeBorder, badgeColor, desc, conf, confColor, confTrack, time })=>(
          <div key={id} style={{
            padding:'12px 14px', borderRadius:16,
            background:'rgba(15,23,42,0.7)',
            border:'1px solid rgba(255,255,255,0.05)',
            backdropFilter:'blur(10px)',
            cursor:'pointer', transition:'transform .15s, border-color .15s',
            flex:1, display:'flex', flexDirection:'column', justifyContent:'center',
          }}
          onMouseOver={e=>{e.currentTarget.style.transform='scale(1.01)';e.currentTarget.style.borderColor='rgba(255,122,0,0.2)'}}
          onMouseOut={e=>{e.currentTarget.style.transform='scale(1)';e.currentTarget.style.borderColor='rgba(255,255,255,0.05)'}}
          >
            <div style={{ display:'flex', gap:10 }}>
              <div style={{ width:36, height:36, borderRadius:10, background:iconBg, display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0, marginTop:1 }}>
                <Icon size={15} style={{ color:iconColor }}/>
              </div>
              <div style={{ flex:1, minWidth:0 }}>
                <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', gap:6, marginBottom:4 }}>
                  <span style={{ color:titleColor, fontSize:11, fontWeight:800, letterSpacing:'.06em' }}>{title}</span>
                  <span style={{
                    padding:'2px 7px', borderRadius:6, fontSize:9, fontWeight:800,
                    letterSpacing:'.07em', textTransform:'uppercase', flexShrink:0,
                    background:badgeBg, border:`1px solid ${badgeBorder}`, color:badgeColor,
                  }}>{badge}</span>
                </div>
                <p style={{ color:'#9CA3AF', fontSize:11, lineHeight:1.55, marginBottom:8 }}>{desc}</p>
                <div style={{ display:'flex', alignItems:'center', gap:8 }}>
                  <div style={{ flex:1 }}>
                    <div style={{ display:'flex', justifyContent:'space-between', marginBottom:3 }}>
                      <span style={{ color:'#6B7280', fontSize:9, fontWeight:600 }}>Confidence</span>
                      <span style={{ color:confColor, fontSize:9, fontWeight:700 }}>{conf}%</span>
                    </div>
                    <div style={{ height:4, borderRadius:2, background:confTrack }}>
                      <div style={{ height:'100%', borderRadius:2, width:`${conf}%`, background:`linear-gradient(90deg, ${confColor}, ${confColor}aa)` }}/>
                    </div>
                  </div>
                  <span style={{ color:'#374151', fontSize:10, flexShrink:0 }}>{time}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
