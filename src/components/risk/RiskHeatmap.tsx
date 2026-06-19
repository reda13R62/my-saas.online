import { Info, ChevronDown } from 'lucide-react'

const ROWS = [
  { asset:'FOREX',       pct:'1.35%', levels:[2,2,1,0] },
  { asset:'CRYPTO',      pct:'0.65%', levels:[2,1,0,0] },
  { asset:'INDICES',     pct:'0.35%', levels:[1,0,0,0] },
  { asset:'COMMODITIES', pct:'0.25%', levels:[1,0,0,0] },
  { asset:'EQUITIES',    pct:'0.15%', levels:[0,0,0,0] },
]

// level: 0=empty, 1=dim, 2=bright
const COLS = [
  { label:'Low Risk',      dim:'rgba(255,122,0,0.15)', bright:'rgba(255,122,0,0.38)', text:'#FF9A40',  textDim:'#FF7A00' },
  { label:'Moderate Risk', dim:'rgba(255,122,0,0.28)', bright:'rgba(255,122,0,0.62)', text:'#FF7A00',  textDim:'#FF6600' },
  { label:'High Risk',     dim:'rgba(239,68,68,0.22)', bright:'rgba(239,68,68,0.55)', text:'#EF4444',  textDim:'#DC2626' },
  { label:'Extreme Risk',  dim:'rgba(239,68,68,0.4)',  bright:'rgba(239,68,68,0.72)', text:'#DC2626',  textDim:'#B91C1C' },
]

const VALS = [
  ['1.35%','—','—','—'],
  ['0.65%','1.80%','—','—'],
  ['0.35%','—','—','—'],
  ['0.25%','—','—','—'],
  ['0.15%','—','—','—'],
]

function HeatCell({ level, colIdx, val }) {
  const col = COLS[colIdx]
  if (level === 0) return (
    <td style={{ padding:'5px 6px', textAlign:'center' }}>
      <div style={{
        height:34, borderRadius:8, display:'flex', alignItems:'center', justifyContent:'center',
        background:'rgba(15,23,42,0.4)', border:'1px solid rgba(255,255,255,0.04)',
        color:'#2D3748', fontSize:11, fontWeight:600,
      }}>—</div>
    </td>
  )
  const bg = level===2
    ? `linear-gradient(135deg, ${col.bright}, ${col.dim})`
    : `linear-gradient(135deg, ${col.dim}, rgba(15,23,42,0.3))`
  const border = level===2 ? col.text : col.dim
  const textColor = level===2 ? col.text : col.textDim
  return (
    <td style={{ padding:'5px 6px', textAlign:'center' }}>
      <div style={{
        height:34, borderRadius:8, display:'flex', alignItems:'center', justifyContent:'center',
        background:bg,
        border:`1px solid ${border}`,
        color:textColor, fontSize:11, fontWeight:700,
        boxShadow: level===2 ? `0 0 10px ${col.dim}` : 'none',
      }}>{val}</div>
    </td>
  )
}

export default function RiskHeatmap() {
  return (
    <div className="glass" style={{ padding:'18px 16px', display:'flex', flexDirection:'column', gridArea:'heat' }}>
      {/* Header */}
      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:14, flexShrink:0 }}>
        <div style={{ display:'flex', alignItems:'center', gap:7 }}>
          <span style={{ color:'#fff', fontSize:12, fontWeight:800, letterSpacing:'.08em', textTransform:'uppercase' }}>Risk Exposure Heatmap</span>
          <Info size={13} style={{ color:'#4B5563', cursor:'pointer' }}/>
        </div>
        <button className="btn-outline" style={{ fontSize:11 }}>
          By Asset Class <ChevronDown size={11}/>
        </button>
      </div>

      {/* Table */}
      <div style={{ flex:1, overflowX:'auto' }}>
        <table style={{ width:'100%', borderCollapse:'separate', borderSpacing:0 }}>
          <thead>
            <tr>
              <th style={{ textAlign:'left', paddingBottom:8, paddingRight:10, color:'#6B7280', fontSize:10, fontWeight:700, letterSpacing:'.08em', textTransform:'uppercase', whiteSpace:'nowrap' }}>Asset Class</th>
              {COLS.map(c=>(
                <th key={c.label} style={{ textAlign:'center', paddingBottom:8, paddingLeft:6, paddingRight:6, color:'#6B7280', fontSize:10, fontWeight:700, letterSpacing:'.06em', textTransform:'uppercase', whiteSpace:'nowrap' }}>{c.label}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {ROWS.map((r,ri)=>(
              <tr key={r.asset}>
                <td style={{ paddingRight:10, paddingTop:5, paddingBottom:5 }}>
                  <div style={{ display:'flex', alignItems:'center', gap:6 }}>
                    <span style={{ color:'#E5E7EB', fontSize:12, fontWeight:700 }}>{r.asset}</span>
                    <span style={{ color:'#6B7280', fontSize:11 }}>{r.pct}</span>
                  </div>
                </td>
                {r.levels.map((lv,ci)=>(
                  <HeatCell key={ci} level={lv} colIdx={ci} val={VALS[ri][ci]}/>
                ))}
              </tr>
            ))}
            {/* Total */}
            <tr style={{ borderTop:'1px solid rgba(255,122,0,0.12)' }}>
              <td style={{ paddingTop:10, paddingBottom:4, paddingRight:10 }}>
                <span style={{ color:'#FF7A00', fontSize:12, fontWeight:800 }}>TOTAL</span>
              </td>
              <td colSpan={4} style={{ paddingTop:10 }}>
                <span style={{ color:'#FF7A00', fontSize:12, fontWeight:800 }}>2.35%</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Footer */}
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginTop:12, paddingTop:12, borderTop:'1px solid rgba(255,122,0,0.1)', flexShrink:0 }}>
        <span style={{ color:'#9CA3AF', fontSize:11 }}>Total Exposure</span>
        <div>
          <span style={{ color:'#FF7A00', fontSize:13, fontWeight:800 }}>2.35%</span>
          <span style={{ color:'#6B7280', fontSize:11, marginLeft:6 }}>($2,406.15)</span>
        </div>
      </div>
    </div>
  )
}
