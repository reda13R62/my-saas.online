import { Info, ChevronDown } from 'lucide-react'
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ReferenceLine, ResponsiveContainer
} from 'recharts'

const DATA = [
  {d:'May 1', v:-0.8},{d:'May 2',v:-1.2},{d:'May 3',v:-0.6},{d:'May 4',v:-1.5},
  {d:'May 5', v:-2.1},{d:'May 6',v:-1.8},{d:'May 7',v:-1.3},{d:'May 8',v:-0.9},
  {d:'May 9', v:-1.6},{d:'May 10',v:-2.3},{d:'May 11',v:-1.9},{d:'May 12',v:-1.4},
  {d:'May 13',v:-2.0},{d:'May 14',v:-2.8},{d:'May 15',v:-3.2},{d:'May 16',v:-2.7},
  {d:'May 17',v:-2.1},{d:'May 18',v:-2.6},{d:'May 19',v:-3.5},{d:'May 20',v:-4.1},
  {d:'May 21',v:-3.8},{d:'May 22',v:-4.72},{d:'May 23',v:-3.2},{d:'May 24',v:-2.35},
]

const CTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div style={{ background:'#0F172A', border:'1px solid rgba(255,122,0,0.35)', borderRadius:10, padding:'8px 12px' }}>
      <div style={{ color:'#9CA3AF', fontSize:10, marginBottom:2 }}>{label}</div>
      <div style={{ color:'#FF7A00', fontSize:13, fontWeight:800 }}>{payload[0].value.toFixed(2)}%</div>
    </div>
  )
}

const STATS = [
  { label:'Max Drawdown',      val:'-4.72%', color:'#EF4444' },
  { label:'Current Drawdown',  val:'-2.35%', color:'#EF4444' },
  { label:'Recovery Factor',   val:'2.14',   color:'#10B981' },
  { label:'Drawdown Duration', val:'7d 4h',  color:'#E5E7EB' },
]

export default function DrawdownPulse() {
  return (
    <div className="bg-card border border-border rounded-xl" style={{ padding:'18px 16px', display:'flex', flexDirection:'column', gridArea:'pulse' }}>
      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:12, flexShrink:0 }}>
        <div style={{ display:'flex', alignItems:'center', gap:7 }}>
          <span style={{ color:'#fff', fontSize:12, fontWeight:800, letterSpacing:'.08em', textTransform:'uppercase' }}>Drawdown Pulse</span>
          <Info size={13} style={{ color:'#4B5563' }}/>
        </div>
        <button className="btn-outline" style={{ fontSize:11 }}>
          This Month <ChevronDown size={11}/>
        </button>
      </div>

      <div style={{ flex:1, minHeight:0 }}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={DATA} margin={{ top:6, right:6, left:-28, bottom:0 }}>
            <defs>
              <linearGradient id="ddGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%"   stopColor="#FF7A00" stopOpacity={0.35}/>
                <stop offset="100%" stopColor="#FF7A00" stopOpacity={0.01}/>
              </linearGradient>
            </defs>
            <CartesianGrid stroke="rgba(255,255,255,0.04)" strokeDasharray="3 3"/>
            <XAxis dataKey="d" tick={{ fill:'#4B5563', fontSize:9 }} axisLine={false} tickLine={false} interval={4}/>
            <YAxis tick={{ fill:'#4B5563', fontSize:9 }} axisLine={false} tickLine={false}
              tickFormatter={v=>`${v}%`} domain={[-10,0]} ticks={[0,-2,-4,-6,-8,-10]}/>
            <Tooltip content={<CTooltip/>} cursor={{ stroke:'rgba(255,122,0,0.3)', strokeWidth:1 }}/>
            <ReferenceLine y={-7} stroke="#EF4444" strokeDasharray="6 3" strokeWidth={1.5}
              label={{ value:'Danger Zone', fill:'#EF4444', fontSize:9, position:'insideTopRight', offset:4 }}/>
            <Area type="monotone" dataKey="v" stroke="#FF7A00" strokeWidth={2.5}
              fill="url(#ddGrad)" dot={false}
              activeDot={{ r:4, fill:'#FF7A00', strokeWidth:0 }}/>
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:8, marginTop:12, paddingTop:16, borderTop:'1px solid rgba(255,122,0,0.1)', flexShrink:0 }}>
        {STATS.map(({ label, val, color }) => (
          <div key={label} style={{ textAlign:'center' }}>
            <div style={{ color:'#6B7280', fontSize:9, fontWeight:600, letterSpacing:'.07em', textTransform:'uppercase', marginBottom:3 }}>{label}</div>
            <div style={{ color, fontSize:16, fontWeight:800 }}>{val}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
