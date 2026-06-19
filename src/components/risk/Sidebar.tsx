import { LayoutDashboard, TrendingUp, BookOpen, ShieldAlert, BarChart3, BookMarked, FileText, Settings, Zap, HelpCircle } from 'lucide-react'

const NAV = [
  { icon: LayoutDashboard, label: 'Dashboard' },
  { icon: TrendingUp,      label: 'Markets'   },
  { icon: BookOpen,        label: 'Trades'    },
  { icon: ShieldAlert,     label: 'Risk',    active: true },
  { icon: BarChart3,       label: 'Analytics' },
  { icon: BookMarked,      label: 'Journal'   },
  { icon: FileText,        label: 'Reports'   },
]

export default function Sidebar() {
  return (
    <aside style={{
      position: 'fixed', left: 0, top: 0, width: 164, height: '100vh',
      background: '#090D16',
      borderRight: '1px solid rgba(255,122,0,0.12)',
      display: 'flex', flexDirection: 'column', zIndex: 50,
    }}>
      {/* Logo */}
      <div style={{ padding: '18px 14px 16px', borderBottom: '1px solid rgba(255,122,0,0.1)', display:'flex', alignItems:'center', gap:10 }}>
        <div style={{
          width:38, height:38, borderRadius:10, flexShrink:0,
          background:'linear-gradient(135deg,#FF7A00,#FF3D00)',
          boxShadow:'0 0 18px rgba(255,122,0,0.55)',
          display:'flex', alignItems:'center', justifyContent:'center',
        }}>
          <Zap size={17} fill="white" stroke="white"/>
        </div>
        <div>
          <div style={{ color:'#fff', fontWeight:800, fontSize:13, lineHeight:1.2, letterSpacing:'.02em' }}>PropPulse</div>
          <div style={{ color:'#FF7A00', fontWeight:700, fontSize:10, letterSpacing:'.12em' }}>TRADING</div>
        </div>
      </div>

      {/* Nav */}
      <nav style={{ flex:1, padding:'10px 8px', display:'flex', flexDirection:'column', gap:2 }}>
        {NAV.map(({ icon: Icon, label, active }) => (
          <button key={label} style={{
            display:'flex', alignItems:'center', gap:10,
            padding:'9px 10px', borderRadius:10, width:'100%', textAlign:'left',
            border: active ? '0' : '0',
            borderLeft: active ? '2px solid #FF7A00' : '2px solid transparent',
            background: active ? 'rgba(255,122,0,0.12)' : 'transparent',
            cursor:'pointer', transition:'all .2s',
          }}>
            <Icon size={16} style={{ color: active ? '#FF7A00' : '#4B5563', flexShrink:0 }}/>
            <span style={{ color: active ? '#FF7A00' : '#9CA3AF', fontSize:13, fontWeight: active ? 600 : 500 }}>{label}</span>
          </button>
        ))}
      </nav>

      {/* Bottom */}
      <div style={{ borderTop:'1px solid rgba(255,122,0,0.1)' }}>
        <div style={{ padding:'6px 8px' }}>
          <button style={{ display:'flex', alignItems:'center', gap:10, padding:'8px 10px', borderRadius:10, width:'100%', background:'transparent', cursor:'pointer' }}>
            <Settings size={15} style={{ color:'#4B5563' }}/>
            <span style={{ color:'#9CA3AF', fontSize:13, fontWeight:500 }}>Settings</span>
          </button>
          <button style={{ display:'flex', alignItems:'center', gap:10, padding:'8px 10px', borderRadius:10, width:'100%', background:'transparent', cursor:'pointer' }}>
            <HelpCircle size={15} style={{ color:'#4B5563' }}/>
            <span style={{ color:'#9CA3AF', fontSize:13, fontWeight:500 }}>Help</span>
          </button>
        </div>

        {/* User card */}
        <div style={{ margin:'0 8px 8px', padding:'10px', borderRadius:12, background:'rgba(255,122,0,0.06)', border:'1px solid rgba(255,122,0,0.1)' }}>
          <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:10 }}>
            <div style={{ width:34, height:34, borderRadius:'50%', overflow:'hidden', flexShrink:0, border:'2px solid rgba(255,122,0,0.3)' }}>
              <img src="https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&dpr=1" alt="" style={{ width:'100%', height:'100%', objectFit:'cover' }}/>
            </div>
            <div style={{ minWidth:0 }}>
              <div style={{ color:'#fff', fontSize:12, fontWeight:700, lineHeight:1.3 }}>Alex Trader</div>
              <div style={{ display:'flex', alignItems:'center', gap:4 }}>
                <span style={{ color:'#FF7A00', fontSize:11, fontWeight:600 }}>Pro Trader</span>
                <span style={{ width:6, height:6, borderRadius:'50%', background:'#10B981', display:'inline-block' }}/>
              </div>
            </div>
          </div>

          <div style={{ marginBottom:8 }}>
            <div style={{ color:'#6B7280', fontSize:10, marginBottom:2 }}>Account Balance</div>
            <div style={{ color:'#fff', fontSize:14, fontWeight:800 }}>$102,450.75</div>
          </div>

          <div style={{ display:'flex', justifyContent:'space-between', marginBottom:8 }}>
            <div>
              <div style={{ color:'#6B7280', fontSize:10 }}>Daily P/L</div>
              <div style={{ color:'#10B981', fontSize:12, fontWeight:700 }}>+$1,245.60</div>
            </div>
            <div style={{ textAlign:'right' }}>
              <div style={{ color:'#6B7280', fontSize:10 }}>Loss Limit</div>
              <div style={{ color:'#EF4444', fontSize:12, fontWeight:700 }}>-$2,500.00</div>
            </div>
          </div>

          <div>
            <div style={{ display:'flex', justifyContent:'space-between', marginBottom:3 }}>
              <span style={{ color:'#6B7280', fontSize:10 }}>Utilization</span>
              <span style={{ color:'#F59E0B', fontSize:10, fontWeight:700 }}>49.8%</span>
            </div>
            <div style={{ height:4, borderRadius:2, background:'#1F2937' }}>
              <div style={{ height:'100%', width:'49.8%', borderRadius:2, background:'linear-gradient(90deg,#FF7A00,#F59E0B)' }}/>
            </div>
          </div>
        </div>

        {/* Plan badge */}
        <div style={{ margin:'0 8px 10px', padding:'8px 10px', borderRadius:10, background:'rgba(255,122,0,0.08)', border:'1px solid rgba(255,122,0,0.18)' }}>
          <div style={{ display:'flex', alignItems:'center', gap:6 }}>
            <Zap size={11} style={{ color:'#FF7A00' }}/>
            <span style={{ color:'#FF7A00', fontSize:11, fontWeight:700 }}>Pro Trader Plan</span>
          </div>
          <div style={{ color:'#6B7280', fontSize:10, marginTop:2 }}>Renews in 24 days</div>
        </div>
      </div>
    </aside>
  )
}
