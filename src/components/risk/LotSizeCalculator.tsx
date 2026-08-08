import { useState, useMemo, useRef, useEffect, Fragment } from 'react'
import { ChevronDown, Plus, Minus, Zap, TrendingUp, MoreHorizontal } from 'lucide-react'

const MARKETS = [
  { group: 'Forex · Majors',     items: ['EUR/USD','GBP/USD','USD/JPY','USD/CHF','AUD/USD','NZD/USD','USD/CAD'] },
  { group: 'Forex · Crosses',    items: ['EUR/GBP','EUR/JPY','EUR/CHF','EUR/AUD','EUR/CAD','EUR/NZD','GBP/JPY','GBP/CHF','GBP/AUD','GBP/CAD','GBP/NZD','AUD/JPY','AUD/CAD','AUD/CHF','CAD/JPY','CAD/CHF','CHF/JPY','NZD/JPY','NZD/CAD','NZD/CHF'] },
  { group: 'Forex · Exotics',    items: ['USD/MXN','USD/ZAR','USD/TRY','USD/SGD','USD/HKD','USD/SEK','USD/NOK','USD/DKK','USD/PLN','USD/HUF','USD/CZK','USD/CNH','USD/INR','USD/BRL'] },
  { group: 'Indices',            items: ['US500','US30','NAS100','NASDAQ100','ES500','SPX500','GER40','UK100','JPN225','HKG50','AUS200','EU50','FRA40','ESP35','VIX','DXY'] },
  { group: 'Futures',            items: ['ES (E-mini S&P 500)','NQ (Nasdaq 100)','YM (Dow Jones)','RTY (Russell 2000)','CL (WTI Crude Oil)','GC (Gold)','SI (Silver)','HG (Copper)','ZN (US 10Y T-Note)','ZB (US 30Y Bond)','6E (Euro FX)','6J (Japanese Yen FX)','NG (Natural Gas)'] },
  { group: 'Bonds & Rates',      items: ['US10Y','US30Y','DE10Y','GB10Y','JP10Y'] },
  { group: 'Commodities & Metals', items: ['XAU/USD','XAG/USD','XPT/USD','XPD/USD','WTI CRUDE','BRENT','NATURAL GAS','COPPER','SUGAR','COFFEE'] },
  { group: 'Crypto',             items: ['BTC/USD','ETH/USD','SOL/USD','XRP/USD','BNB/USD','ADA/USD','DOGE/USD','LTC/USD','DOT/USD','AVAX/USD','MATIC/USD'] },
]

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

      {/* rows use the existing flex:1 space, just spread evenly instead of clumping at the top */}
      <div style={{ display:'flex', flexDirection:'column', flex:1, justifyContent:'space-between' }}>
        {rows.map(([k,v,c]) => (
          <div key={k} style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
            <span style={{ color:'#9CA3AF', fontSize:12.5, fontWeight:500 }}>{k}</span>
            <span style={{ color:c||'#E5E7EB', fontSize:13, fontWeight:700 }}>{v}</span>
          </div>
        ))}
      </div>

      {/* Status — unchanged, same size/position as before */}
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
  const btnRef = useRef<HTMLButtonElement | null>(null)
  const menuRef = useRef<HTMLDivElement | null>(null)
  const [menuPos, setMenuPos] = useState<{ top: number; left: number; width: number } | null>(null)

  const toggleMenu = () => {
    if (open) {
      setOpen(false)
      return
    }
    const r = btnRef.current?.getBoundingClientRect()
    if (r) setMenuPos({ top: r.bottom + 6, left: r.left, width: r.width })
    setOpen(true)
  }

  useEffect(() => {
    if (!open) return
    const close = () => setOpen(false)
    const onScroll = (e: Event) => {
      // Ignore scrolls that originate inside the open menu so you can scroll the list freely
      if (menuRef.current && e.target instanceof Node && menuRef.current.contains(e.target)) return
      close()
    }
    window.addEventListener('scroll', onScroll, true)
    window.addEventListener('resize', close)
    return () => {
      window.removeEventListener('scroll', onScroll, true)
      window.removeEventListener('resize', close)
    }
  }, [open])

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
      <style>{`
        .prem-numfield { transition: border-color .15s ease, box-shadow .15s ease; }
        .prem-numfield:focus-within { border-color: rgba(255,122,0,0.6) !important; box-shadow: 0 0 0 1px rgba(255,122,0,0.28), 0 0 16px rgba(255,122,0,0.18) !important; }
        .prem-numfield input::-webkit-outer-spin-button,
        .prem-numfield input::-webkit-inner-spin-button { -webkit-appearance: none; margin: 0; }
        .prem-numfield input[type=number] { -moz-appearance: textfield; appearance: textfield; }
      `}</style>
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
            <label className="sec-label" style={{ display:'flex', alignItems:'center', gap:7, marginBottom:7, color:'#E5E7EB', fontSize:11, fontWeight:700, letterSpacing:'.06em', textTransform:'uppercase' }}>
              <span style={{ width:7, height:7, borderRadius:'50%', background:'#EF4444', boxShadow:'0 0 8px rgba(239,68,68,0.65)' }} />
              Stop Loss (Pips)
            </label>
            <div className="prem-numfield" style={{ display:'flex', alignItems:'center', height:40, borderRadius:10, background:'linear-gradient(180deg, rgba(15,23,42,0.95), rgba(9,13,22,0.95))', border:'1px solid rgba(255,122,0,0.22)', overflow:'hidden' }}>
              <input type="number" value={sl} onChange={e=>setSl(Number(e.target.value))}
                style={{ flex:1, minWidth:0, height:'100%', background:'transparent', border:'none', outline:'none', color:'#FFFFFF', fontSize:15, fontWeight:700, padding:'0 12px', fontVariantNumeric:'tabular-nums' }} />
              <span style={{ color:'#9CA3AF', fontSize:11, fontWeight:600, paddingRight:12, flexShrink:0 }}>pips</span>
              <div style={{ width:1, height:20, background:'rgba(255,255,255,0.08)', flexShrink:0 }} />
              <button onClick={()=>setSl(v=>Math.max(1,v-1))} aria-label="Decrease stop loss" style={{ width:34, height:40, background:'transparent', border:'none', display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer', flexShrink:0, transition:'background .15s' }} onMouseEnter={e=>e.currentTarget.style.background='rgba(255,122,0,0.12)'} onMouseLeave={e=>e.currentTarget.style.background='transparent'}>
                <Minus size={11} style={{ color:'#9CA3AF' }}/>
              </button>
              <button onClick={()=>setSl(v=>v+1)} aria-label="Increase stop loss" style={{ width:34, height:40, background:'transparent', border:'none', display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer', flexShrink:0, transition:'background .15s' }} onMouseEnter={e=>e.currentTarget.style.background='rgba(255,122,0,0.12)'} onMouseLeave={e=>e.currentTarget.style.background='transparent'}>
                <Plus size={11} style={{ color:'#9CA3AF' }}/>
              </button>
            </div>
          </div>

          {/* Take Profit */}
          <div>
            <label className="sec-label" style={{ display:'flex', alignItems:'center', gap:7, marginBottom:7, color:'#E5E7EB', fontSize:11, fontWeight:700, letterSpacing:'.06em', textTransform:'uppercase' }}>
              <span style={{ width:7, height:7, borderRadius:'50%', background:'#22C55E', boxShadow:'0 0 8px rgba(34,197,94,0.65)' }} />
              Take Profit (Pips)
            </label>
            <div className="prem-numfield" style={{ display:'flex', alignItems:'center', height:40, borderRadius:10, background:'linear-gradient(180deg, rgba(15,23,42,0.95), rgba(9,13,22,0.95))', border:'1px solid rgba(255,122,0,0.22)', overflow:'hidden' }}>
              <input type="number" value={tp} onChange={e=>setTp(Number(e.target.value))}
                style={{ flex:1, minWidth:0, height:'100%', background:'transparent', border:'none', outline:'none', color:'#FFFFFF', fontSize:15, fontWeight:700, padding:'0 12px', fontVariantNumeric:'tabular-nums' }} />
              <span style={{ color:'#9CA3AF', fontSize:11, fontWeight:600, paddingRight:12, flexShrink:0 }}>pips</span>
              <div style={{ width:1, height:20, background:'rgba(255,255,255,0.08)', flexShrink:0 }} />
              <button onClick={()=>setTp(v=>Math.max(1,v-1))} aria-label="Decrease take profit" style={{ width:34, height:40, background:'transparent', border:'none', display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer', flexShrink:0, transition:'background .15s' }} onMouseEnter={e=>e.currentTarget.style.background='rgba(34,197,94,0.12)'} onMouseLeave={e=>e.currentTarget.style.background='transparent'}>
                <Minus size={11} style={{ color:'#9CA3AF' }}/>
              </button>
              <button onClick={()=>setTp(v=>v+1)} aria-label="Increase take profit" style={{ width:34, height:40, background:'transparent', border:'none', display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer', flexShrink:0, transition:'background .15s' }} onMouseEnter={e=>e.currentTarget.style.background='rgba(34,197,94,0.12)'} onMouseLeave={e=>e.currentTarget.style.background='transparent'}>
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
              <button ref={btnRef} onClick={toggleMenu} className="inp" style={{
                display:'flex', alignItems:'center', justifyContent:'space-between',
                cursor:'pointer', width:'100%',
              }}>
                <span>{pair}</span>
                <ChevronDown size={13} style={{ color:'#6B7280', transform: open?'rotate(180deg)':'none', transition:'transform .15s' }}/>
              </button>

              {open && menuPos && (
                <>
                  {/* Click-outside backdrop */}
                  <div style={{ position:'fixed', inset:0, zIndex:90 }} onClick={()=>setOpen(false)} />
                  {/* Floating scrollable market menu */}
                  <div ref={menuRef} style={{
                    position:'fixed', top:menuPos.top, left:menuPos.left, width:menuPos.width,
                    zIndex:100, background:'#0F172A', border:'1px solid rgba(255,122,0,0.28)',
                    borderRadius:12, boxShadow:'0 18px 50px rgba(0,0,0,0.55)',
                    maxHeight: typeof window !== 'undefined' ? Math.min(320, window.innerHeight - menuPos.top - 8) : 320,
                    overflowY:'auto',
                  }}>
                    {MARKETS.map(g => (
                      <Fragment key={g.group}>
                        <div style={{ padding:'10px 12px 4px', color:'#6B7280', fontSize:9.5, fontWeight:800, letterSpacing:'.08em', textTransform:'uppercase' }}>{g.group}</div>
                        {g.items.map(p => (
                          <button key={p} onClick={()=>{setPair(p);setOpen(false)}} style={{
                            display:'block', width:'100%', textAlign:'left', padding:'7px 12px',
                            background: p===pair?'rgba(255,122,0,0.1)':'transparent',
                            color: p===pair?'#FF7A00':'#D1D5DB', fontSize:12, fontWeight:500,
                            cursor:'pointer', transition:'background .15s',
                          }}>
                            {p}
                          </button>
                        ))}
                      </Fragment>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        {/* ── Center: Dial ── */}
        <div style={{ flex:1, display:'flex', alignItems:'center', justifyContent:'center' }}>
          <HoloDial lots={lots} riskAmt={riskAmt}/>
        </div>

        {/* ── Right: Summary ── */}
        <div style={{ flexBasis:210, minWidth:170, flexShrink:1 }}>
          <RiskSummary balance={balance} riskPct={riskPct} riskAmt={riskAmt} sl={sl} tp={tp} lots={lots}/>
        </div>
      </div>
    </div>
  )
}