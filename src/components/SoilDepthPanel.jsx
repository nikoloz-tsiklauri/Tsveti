import { ArrowDown, Check, Droplet, ShieldCheck } from 'lucide-react'

function SoilDepthPanel({ moisture, targetMoisture }) {
  const clamp = (value) => Math.max(10, Math.min(90, value))
  const depths = [
    {
      depth: '15–20 cm',
      title: 'Shallow Root Zone',
      value: moisture,
      detail: `Trigger at ${targetMoisture}%`,
      icon: Droplet,
      tone: 'sensor-green',
    },
    {
      depth: '30 cm',
      title: 'Mid Root Zone',
      value: clamp(moisture + 4),
      detail: 'Absorption check',
      icon: ArrowDown,
      tone: 'sensor-blue',
    },
    {
      depth: '45–60 cm',
      title: 'Deep Zone',
      value: clamp(moisture + 9),
      detail: 'No runoff',
      icon: ShieldCheck,
      tone: 'sensor-deep',
    },
  ]

  return (
    <section className="surface-card soil-panel" aria-label="Soil sensor depths">
      <div className="section-heading">
        <div>
          <p className="eyebrow">LIVE SENSOR READINGS</p>
          <h2>Soil depth</h2>
        </div>
        <span className="sensor-count"><span /> 3 active</span>
      </div>
      <div className="depth-list">
        {depths.map(({ depth, title, value, detail, icon: Icon, tone }) => (
          <div className="depth-row" key={depth}>
            <div className={`depth-icon ${tone}`}><Icon size={16} /></div>
            <div className="depth-copy">
              <div className="depth-title-line"><strong>{depth}</strong><span>{title}</span></div>
              <div className="depth-bar-track"><span className={tone} style={{ width: `${value}%` }} /></div>
              <span className="depth-detail"><Check size={11} /> {detail}</span>
            </div>
            <strong className="depth-value">{value}<small>%</small></strong>
          </div>
        ))}
      </div>
    </section>
  )
}

export default SoilDepthPanel
