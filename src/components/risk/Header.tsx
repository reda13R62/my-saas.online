import { useState } from 'react'
import { Calendar, ChevronDown, Bell, Shield } from 'lucide-react'

export default function Header() {
  const [on, setOn] = useState(true)
  return (
    <header style={{
      display:'flex', alignItems:'center', justifyContent:'space-between',
      padding:'12px 24px', flexShrink:0,
      background:'rgba(9,13,22,0.97)',
      borderBottom:'1px solid rgba(255,122,0,0.11)',
    }}>
      {/* Left */}
      <div style={{ display:'flex', alignItems:'center', gap:14 }}>
        <div style={{
          width:48, height:48, borderRadius:16, flexShrink:0,
          background:'rgba(255,122,0,0.1)',
          border:'1.5px solid rgba(255,122,0,0.3)',
          display:'flex', alignItems:'center', justifyContent:'center',
          boxShadow:'0 0 20px rgba(255,122,0,0.12)',
        }}>
          <Shield size={22} style={{ color:'#FF7A00' }}/>
        </div>
        <div>
          <h1 style={{ color:'#fff', fontSize:24, fontWeight:900, letterSpacing:'.12em', textTransform:'uppercase', lineHeight:1.1 }}>
            Risk Management
          </h1>
          <p style={{ color:'#6B7280', fontSize:12, marginTop:2 }}>
            Advanced risk analytics and position management system
          </p>
        </div>
      </div>

      {/* Right */}
      <div style={{ display:'flex', alignItems:'center', gap:10 }}>
        <button className="btn-outline">
          <Calendar size={13} style={{ color:'#FF7A00' }}/>
          May 18 – May 24, 2025
          <ChevronDown size={12} style={{ color:'#6B7280' }}/>
        </button>

        <button style={{
          width:36, height:36, borderRadius:10, flexShrink:0, position:'relative',
          background:'rgba(15,23,42,0.8)', border:'1px solid rgba(255,122,0,0.18)',
          display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer',
        }}>
          <Bell size={16} style={{ color:'#CBD5E1' }}/>
          <span style={{
            position:'absolute', top:7, right:7, width:7, height:7, borderRadius:'50%',
            background:'#FF7A00', boxShadow:'0 0 6px rgba(255,122,0,1)',
          }}/>
        </button>

        <div style={{ display:'flex', alignItems:'center', gap:8 }}>
          <span style={{ color:'#9CA3AF', fontSize:12, fontWeight:500 }}>Terminal Mode</span>
          <div className={`tgl ${on ? 'on' : ''}`} onClick={() => setOn(v => !v)}/>
        </div>
      </div>
    </header>
  )
}
