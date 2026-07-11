import { Info, ChevronDown } from 'lucide-react'
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip } from 'recharts'

const DATA = [
  { s:'Volatility',  cur:72, opt:55 },
  { s:'Correlation', cur:65, opt:40 },
  { s:'Leverage',    cur:30, opt:50 },
  { s:'Liquidity',   cur:80, opt:70 },
  { s:'Market Risk', cur:60, opt:50 },
]

const CTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null
  return (
    <div style={{ background:'#0F172A', border:'1px solid rgba(255,122,0,0.35)', borderRadius:10, padding:'8px 12px' }}>
      {payload.map((p,i)=>(
        <div key={i} style={{ display:'flex', alignItems:'center', gap:6, marginBottom:i<payload.length-1?3:0 }}>
          <span style={{ width:8, height:8, borderRadius:'50%', background:p.color, display:'inline-block' }}/>
          <span style={{ color:'#9CA3AF', fontSize:10 }}>{p.name}:</span>
          <span style={{ color:'#E5E7EB', fontSize:10, fontWeight:700 }}>{p.value}%</span>
        </div>
      ))}
    </div>
  )
}

export default function SpiderChart() {
  return (
    <div className="bg-card border border-border rounded-xl" style={{ padding:'18px 16px', display:'flex', flexDirection:'column', gridArea:'spider', minHeight: '500px' }}>
      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:8, flexShrink:0 }}>
        <div style={{ display:'flex', alignItems:'center', gap:7 }}>
          <span style={{ color:'#fff', fontSize:12, fontWeight:800, letterSpacing:'.08em', textTransform:'uppercase' }}>Risk Factors Spider Chart</span>
          <Info size={13} style={{ color:'#4B5563' }}/>
        </div>
        <button className="btn-outline" style={{ fontSize:11 }}>
          Current <ChevronDown size={11}/>
        </button>
      </div>

      <div style={{ flex:1, minHeight:'350px', width: '100%', position: 'relative' }}>
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart data={DATA} margin={{ top:8, right:32, bottom:8, left:32 }} outerRadius="85%">
            <defs>
              <radialGradient id="spiderGrad" cx="50%" cy="50%" r="50%">
                <stop offset="0%"   stopColor="#FF7A00" stopOpacity={0.4}/>
                <stop offset="100%" stopColor="#FF7A00" stopOpacity={0.04}/>
              </radialGradient>
            </defs>
            <PolarGrid stroke="rgba(255,255,255,0.07)" gridType="polygon"/>
            <PolarAngleAxis dataKey="s" tick={{ fill:'#9CA3AF', fontSize:13, fontWeight:700 }}/>
            <PolarRadiusAxis angle={90} domain={[0,100]} tick={false} axisLine={false} tickCount={5}/>
            <Tooltip content={<CTooltip/>}/>
            <Radar name="Optimal Range" dataKey="opt"
              stroke="rgba(255,255,255,0.2)" fill="rgba(255,255,255,0.04)"
              strokeWidth={1.5} strokeDasharray="5 4"/>
            <Radar name="Current Risk" dataKey="cur"
              stroke="#FF7A00" fill="url(#spiderGrad)"
              strokeWidth={2.5}
              dot={({ cx, cy }) => (
                <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={3.5} fill="#FF7A00" stroke="#FF7A00"/>
              )}
            />
          </RadarChart>
        </ResponsiveContainer>
      </div>

      <div style={{ display:'flex', alignItems:'center', justifyContent:'center', gap:28, marginTop:10, flexShrink:0 }}>
        <div style={{
          display:'flex', alignItems:'center', gap:8,
          padding:'10px 18px', borderRadius:10,
          background:'linear-gradient(135deg, rgba(255,122,0,0.12), rgba(255,122,0,0.04))',
          border:'1px solid rgba(255,122,0,0.25)',
        }}>
          <div style={{ width:18, height:11, borderRadius:4, background:'linear-gradient(135deg, #FF7A00, #FF9A40)', boxShadow:'0 0 8px rgba(255,122,0,0.5)' }}/>
          <span style={{ color:'#FF7A00', fontSize:14, fontWeight:800, letterSpacing:'.05em', textShadow:'0 0 10px rgba(255,122,0,0.4)' }}>Current Risk</span>
        </div>
        <div style={{
          display:'flex', alignItems:'center', gap:8,
          padding:'10px 18px', borderRadius:10,
          background:'rgba(255,255,255,0.03)',
          border:'1px solid rgba(255,255,255,0.12)',
        }}>
          <div style={{ width:18, height:11, borderRadius:4, background:'rgba(255,255,255,0.08)', border:'1px dashed rgba(255,255,255,0.35)' }}/>
          <span style={{ color:'#E5E7EB', fontSize:14, fontWeight:700, letterSpacing:'.05em' }}>Optimal Range</span>
        </div>
      </div>
    </div>
  )
}
