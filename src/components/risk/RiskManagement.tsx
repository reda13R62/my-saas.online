import Header from './Header'
import LotSizeCalculator from './LotSizeCalculator'
import RiskHeatmap from './RiskHeatmap'
import DrawdownPulse from './DrawdownPulse'
import SpiderChart from './SpiderChart'
import AICommandCenter from './AICommandCenter'

export default function RiskManagement() {
  return (
    <div style={{ display:'flex', flexDirection:'column', height:'100%', overflow:'hidden' }}>
      <Header/>

      <main style={{
        flex:1, minHeight:0, overflowY:'auto',
        padding:'14px 16px 14px',
        background:'#000000',
        display:'flex', flexDirection:'column', gap:12,
      }}>
        {/* Top row */}
        <div style={{
          display:'grid',
          gridTemplateColumns:'1fr 370px',
          gridTemplateAreas:'"calc heat"',
          gap:12,
          flex:'0 0 auto',
          minHeight:330,
        }}>
          <LotSizeCalculator/>
          <RiskHeatmap/>
        </div>

        {/* Bottom row */}
        <div style={{
          display:'grid',
          gridTemplateColumns:'1fr 1fr 370px',
          gridTemplateAreas:'"pulse spider ai"',
          gap:12,
          flex:'1 1 0',
          minHeight:290,
        }}>
          <DrawdownPulse/>
          <SpiderChart/>
          <AICommandCenter/>
        </div>
      </main>
    </div>
  )
}
