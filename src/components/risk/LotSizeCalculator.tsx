import { useState, useMemo } from 'react'
import { ChevronDown, Plus, Minus, Zap, TrendingUp, MoreHorizontal } from 'lucide-react'

const PAIRS = ['EUR/USD','GBP/USD','USD/JPY','USD/CHF','AUD/USD','NZD/USD','USD/CAD','XAU/USD']

/* ── Holographic Dial ── */
function HoloDial({ lots, riskAmt }) {
  return (
    <div style={{ display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', flex:1 }}>
      <style>{`
        @keyframes spin-cw {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes spin-ccw {
          from { transform: rotate(0deg); }
          to { transform: rotate(-360deg); }
        }
        .spin-cw {
          animation: spin-cw 20s linear infinite;
          transform-origin: center;
        }
        .spin-ccw {
          animation: spin-ccw 12s linear infinite;
          transform-origin: center;
        }
      `}</style>
      <div style={{ position:'relative', width:'100%', maxWidth:220, aspectRatio:'1 / 1', display:'flex', alignItems:'center', justifyContent:'center' }}>
        {/* Ring 1 – outer slow CW */}
        <svg className="spin-cw" style={{ position:'absolute', inset:0, width:'100%', height:'100%' }} viewBox="0 0 220 220">
          <circle cx="110" cy="110" r="104" fill="none" stroke="rgba(255,122,0,0.1)" strokeWidth="1"/>
          <circle cx="110" cy="110" r="104" fill="none" stroke="rgba(255,122,0,0.55)" strokeWidth="1.5" strokeDasharray="32 68" strokeLinecap="round"/>
        </svg>
        {/* Ring 2 – inner fast CCW */}
        <svg className="spin-ccw" style={{ position:'absolute', inset:0, width:'100%', height:'100%' }} viewBox="0 0 220 220">
          <circle cx="110" cy="110" r="88" fill="none" stroke="rgba(255,122,0,0.08)" strokeWidth="1"/>
          <circle cx="110" cy="110" r="88" fill="none" stroke="rgba(255,122,0,0.35)" strokeWidth="1" strokeDasharray="20 80" strokeLinecap="round"/>
        </svg>
        {/* Ring 3 – subtle static */}
        <svg style={{ position:'absolute', inset:0, width:'100%', height:'100%' }} viewBox="0 0 220 220">
          <circle cx="110" cy="110" r="72" fill="none" stroke="rgba(255,122,0,0.06)" strokeWidth="12"/>
          <circle cx="110" cy="110" r="72" fill="none" stroke="rgba(255,122,0,0.12)" strokeWidth="1"/>
        </svg>

        {/* Face */}
        <div style={{
          width:150, height:150, borderRadius:'50%', zIndex:10,
          background:'radial-gradient(circle at 40% 35%, rgba(255,122,0,0.14) 0%, rgba(9,13,22,0.97) 60%)',
          border:'1.5px solid rgba(255,122,0,0.2)',
          boxShadow:'0 0 40px rgba(255,122,0,0.15), inset 0 0 30px rgba(255,122,0,0.04)',
          display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center',
        }}>
          <div style={{ color:'#4B5563', fontSize:9, fontWeight:600, letterSpacing:'.1em', textTransform:'uppercase', marginBottom:4, textAlign:'center', lineHeight:1.3 }}>
            Recommended<br/>Lot Size
          </div>
          <div className="lot-num" style={{ color:'#FF7A00', fontSize:52, fontWeight:900, lineHeight:1 }}>
            {lots}
          </div>
          <div style={{ color:'#FF9A40', fontSize:11, fontWeight:700, letterSpacing:'.2em', marginTop:4 }}>LOTS</div>
        </div>
      </div>

      {/* Below dial */}
      <div style={{ display:'flex', gap:0, width:'100%', marginTop:14, borderRadius:12, overflow:'hidden', border:'1px solid rgba(255,122,0,0.15)' }}>
        <div style={{ flex:1, padding:'10px 14px', background:'rgba(255,122,0,0.06)', borderRight:'1px solid rgba(255,122,0,0.12)', textAlign:'center' }}>
          <div style={{ color:'#6B7280', fontSize:10, fontWeight:600, letterSpacing:'.06em', textTransform:'uppercase' }}>Potential Risk</div>
          <div style={{ color:'#FF7A00', fontSize:14, fontWeight:800, marginTop:2 }}>${riskAmt}</div>
        </div>
        <div style={{ flex:1, padding:'10px 14px', background:'rgba(239,68,68,0.06)', textAlign:'center' }}>
          <div style={{ color:'#6B7280', fontSize:10, fontWeight:600, letterSpacing:'.06em', textTransform:'uppercase' }}>Max Loss</div>
          <div style={{ color:'#EF4444', fontSize:14, fontWeight:800, marginTop:2 }}>${riskAmt}</div>
        </div>
      </div>

      {/* CTA */}
      <button style={{
        width:'100%', marginTop:12, padding:'13px',
        borderRadius:14, border:'none', cursor:'pointer',
        background:'linear-gradient(135deg, #FF7A00 0%, #FF4500 100%)',
        boxShadow:'0 0 28px rgba(255,122,0,0.45), 0 4px 16px rgba(255,69,0,0.3)',
        color:'#fff', fontSize:12, fontWeight:800, letterSpacing:'.1em', textTransform:'uppercase',
        display:'flex', alignItems:'center', justifyContent:'center', gap:8,
        transition:'transform .15s',
      }}
      onMouseOver={e => e.currentTarget.style.transform='scale(1.02)'}
      onMouseOut={e  => e.currentTarget.style.transform='scale(1)'}
      >
        <Zap size={14} fill="white" stroke="white"/>
        Calculate Position Size
      </button>
    </div>
  )
}

/* ── Risk Summary ── */
function RiskSummary({ balance, riskPct, riskAmt, sl, tp, lots }) {
  const rows = [
    ['Account Balance',   `$${Number(balance||0).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2})}`],
    ['Risk Percentage',   `${riskPct.toFixed(2)}%`],
    ['Risk Amount',       `$${riskAmt}`, '#FF7A00'],
    ['Stop Loss',         `${sl} pips`],
    ['Take Profit',       `${tp} pips`],
    ['Lot Size',          `${lots} lots`],
    ['Pip Value',         `$${((parseFloat(balance)||0)*riskPct/100/sl/10).toFixed(2)}`],
    ['Margin Required',   `$${(lots*100000/100).toFixed(2)}`],
    ['Risk Reward Ratio', `1:${sl>0?(tp/sl).toFixed(2):'—'}`],
  ]
  return (
    <div style={{ display:'flex', flexDirection:'column', height:'100%' }}>
      <div style={{ color:'#6B7280', fontSize:10, fontWeight:700, letterSpacing:'.1em', textTransform:'uppercase', marginBottom:10 }}>Risk Summary</div>
      <div style={{ display:'flex', flexDirection:'column', gap:5, flex:1 }}>
        {rows.map(([k,v,c]) => (
          <div key={k} style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
            <span style={{ color:'#9CA3AF', fontSize:11 }}>{k}</span>
            <span style={{ color:c||'#E5E7EB', fontSize:11, fontWeight:700 }}>{v}</span>
          </div>
        ))}
      </div>
      {/* Status */}
      <div style={{
        marginTop:10, padding:'10px 12px', borderRadius:12,
        background:'rgba(16,185,129,0.07)', border:'1px solid rgba(16,185,129,0.2)',
      }}>
        <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:4 }}>
          <div style={{ width:28, height:28, borderRadius:8, background:'rgba(16,185,129,0.15)', display:'flex', alignItems:'center', justifyContent:'center' }}>
            <TrendingUp size={13} style={{ color:'#10B981' }}/>
          </div>
          <div>
            <div style={{ color:'#6B7280', fontSize:9, textTransform:'uppercase', letterSpacing:'.08em' }}>Risk Status</div>
            <div style={{ color:'#10B981', fontSize:13, fontWeight:800, letterSpacing:'.05em' }}>OPTIMAL</div>
          </div>
        </div>
        <p style={{ color:'#9CA3AF', fontSize:10, lineHeight:1.5 }}>
          Your risk parameters are within the optimal range.
        </p>
      </div>
    </div>
  )
}

export default function LotSizeCalculator() {
  const [balance, setBalance] = useState('102450.75')
  const [riskPct, setRiskPct] = useState(1.0)
  const [sl,      setSl]      = useState(50)
  const [tp,      setTp]      = useState(100)
  const [pair,    setPair]    = useState('EUR/USD')
  const [open,    setOpen]    = useState(false)

  const { lots, riskAmt } = useMemo(() => {
    const bal  = parseFloat(balance) || 0
    const risk = bal * riskPct / 100
    const raw  = sl > 0 ? Math.max(0.01, risk / (sl * 10)) : 0
    return {
      lots:    (Math.round(raw * 100) / 100).toFixed(2),
      riskAmt: risk.toLocaleString('en-US',{ minimumFractionDigits:2, maximumFractionDigits:2 }),
    }
  }, [balance, riskPct, sl])

  const pct = `${Math.round(((riskPct-0.25)/1.75)*100)}%`

  return (
    <div className="bg-card border border-border rounded-xl" style={{ padding:'18px 20px', display:'flex', flexDirection:'column', gridArea:'calc', overflow:'hidden' }}>
      {/* Header */}
      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:16, flexShrink:0 }}>
        <div style={{ display:'flex', alignItems:'center', gap:10 }}>
          <span style={{ color:'#fff', fontSize:12, fontWeight:800, letterSpacing:'.1em', textTransform:'uppercase' }}>Advanced Lot Size Calculator</span>
          <span style={{ background:'rgba(255,122,0,0.18)', border:'1px solid rgba(255,122,0,0.35)', color:'#FF7A00', fontSize:10, fontWeight:800, padding:'2px 7px', borderRadius:6 }}>PRO</span>
        </div>
        <MoreHorizontal size={16} style={{ color:'#4B5563', cursor:'pointer' }}/>
      </div>

      {/* Body: 3 columns */}
      <div style={{ display:'flex', gap:20, flex:1, minHeight:0, minWidth:0 }}>

        {/* ── Left: Inputs ── */}
        <div style={{ flexBasis:208, minWidth:160, flexShrink:1, display:'flex', flexDirection:'column', gap:11, overflowY:'auto' }}>

          {/* Balance */}
          <div>
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:5 }}>
              <label className="sec-label">Account Balance</label>
              <span style={{ background:'#0F172A', border:'1px solid rgba(255,122,0,0.18)', borderRadius:6, color:'#9CA3AF', fontSize:10, fontWeight:600, padding:'2px 7px' }}>USD</span>
            </div>
            <input className="inp" value={balance} onChange={e=>setBalance(e.target.value)}/>
          </div>

          {/* Risk % */}
          <div>
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:5 }}>
              <label className="sec-label">Risk Percentage</label>
              <span style={{ color:'#FF7A00', fontSize:13, fontWeight:800 }}>{riskPct.toFixed(2)}%</span>
            </div>
            <input type="range" min={0.25} max={2.0} step={0.01} value={riskPct}
              onChange={e=>setRiskPct(parseFloat(e.target.value))}
              className="slider" style={{ '--p': pct }}/>
            <div style={{ display:'flex', justifyContent:'space-between', marginTop:4 }}>
              {['0.25%','0.50%','1.00%','1.50%','2.00%'].map(v=>(
                <span key={v} style={{ color:'#374151', fontSize:9, fontWeight:500 }}>{v}</span>
              ))}
            </div>
          </div>

          {/* Stop Loss */}
          <div>
            <label className="sec-label" style={{ display:'block', marginBottom:5 }}>Stop Loss (Pips)</label>
            <div style={{ display:'flex', alignItems:'center', gap:5 }}>
              <input className="inp" type="number" value={sl} onChange={e=>setSl(Number(e.target.value))} style={{ flex:1 }}/>
              <span style={{ color:'#6B7280', fontSize:11, flexShrink:0 }}>pips</span>
              <button onClick={()=>setSl(v=>Math.max(1,v-1))} style={{ width:28, height:28, borderRadius:8, background:'#0F172A', border:'1px solid rgba(255,122,0,0.18)', display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer', flexShrink:0 }}>
                <Minus size={11} style={{ color:'#9CA3AF' }}/>
              </button>
              <button onClick={()=>setSl(v=>v+1)} style={{ width:28, height:28, borderRadius:8, background:'#0F172A', border:'1px solid rgba(255,122,0,0.18)', display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer', flexShrink:0 }}>
                <Plus size={11} style={{ color:'#9CA3AF' }}/>
              </button>
            </div>
          </div>

          {/* Take Profit */}
          <div>
            <label className="sec-label" style={{ display:'block', marginBottom:5 }}>Take Profit (Pips)</label>
            <div style={{ display:'flex', alignItems:'center', gap:5 }}>
              <input className="inp" type="number" value={tp} onChange={e=>setTp(Number(e.target.value))} style={{ flex:1 }}/>
              <span style={{ color:'#6B7280', fontSize:11, flexShrink:0 }}>pips</span>
              <button onClick={()=>setTp(v=>Math.max(1,v-1))} style={{ width:28, height:28, borderRadius:8, background:'#0F172A', border:'1px solid rgba(255,122,0,0.18)', display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer', flexShrink:0 }}>
                <Minus size={11} style={{ color:'#9CA3AF' }}/>
              </button>
              <button onClick={()=>setTp(v=>v+1)} style={{ width:28, height:28, borderRadius:8, background:'#0F172A', border:'1px solid rgba(255,122,0,0.18)', display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer', flexShrink:0 }}>
                <Plus size={11} style={{ color:'#9CA3AF' }}/>
              </button>
            </div>
          </div>

          {/* R:R */}
          <div>
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:5 }}>
              <label className="sec-label">Risk Reward Ratio</label>
              <span style={{ color:'#E5E7EB', fontSize:11, fontWeight:700 }}>1:{sl>0?(tp/sl).toFixed(2):'—'}</span>
            </div>
            <div style={{ display:'flex', height:6, borderRadius:3, overflow:'hidden', gap:1 }}>
              <div style={{ flex:1, background:'#EF4444', borderRadius:'3px 0 0 3px' }}/>
              <div style={{ flex:1, background:'#F59E0B' }}/>
              <div style={{ flex:1, background:'#10B981', borderRadius:'0 3px 3px 0', opacity: Math.min(1, sl>0?(tp/sl)*0.35+0.3:0.3) }}/>
            </div>
          </div>

          {/* Pair */}
          <div>
            <label className="sec-label" style={{ display:'block', marginBottom:5 }}>Currency Pair</label>
            <div style={{ position:'relative' }}>
              <button onClick={()=>setOpen(v=>!v)} className="inp" style={{
                display:'flex', alignItems:'center', justifyContent:'space-between',
                cursor:'pointer', width:'100%',
              }}>
                <span>{pair}</span>
                <ChevronDown size={13} style={{ color:'#6B7280' }}/>
              </button>
              {open && (
                <div style={{
                  position:'absolute', top:'calc(100% + 4px)', left:0, right:0, zIndex:50,
                  background:'#0F172A', border:'1px solid rgba(255,122,0,0.22)', borderRadius:10, overflow:'hidden',
                }}>
                  {PAIRS.map(p=>(
                    <button key={p} onClick={()=>{setPair(p);setOpen(false)}} style={{
                      display:'block', width:'100%', textAlign:'left', padding:'8px 12px',
                      background: p===pair?'rgba(255,122,0,0.1)':'transparent',
                      color: p===pair?'#FF7A00':'#D1D5DB', fontSize:12, fontWeight:500,
                      cursor:'pointer', transition:'background .15s',
                    }}>
                      {p}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* ── Center: Dial ── */}
        <div style={{ flex:1, display:'flex', alignItems:'center', justifyContent:'center' }}>
          <HoloDial lots={lots} riskAmt={riskAmt}/>
        </div>

        {/* ── Right: Summary ── */}
        <div style={{ flexBasis:180, minWidth:140, flexShrink:1 }}>
          <RiskSummary balance={balance} riskPct={riskPct} riskAmt={riskAmt} sl={sl} tp={tp} lots={lots}/>
        </div>
      </div>
    </div>
  )
}
