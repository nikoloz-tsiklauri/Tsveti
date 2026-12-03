import { ChevronDown, SlidersHorizontal, WifiOff } from 'lucide-react'
import { useState } from 'react'

function DemoSimulatorDrawer({
  soilMoisture,
  rainMm,
  tempC,
  weakSignal,
  onSoilMoistureChange,
  onRainChange,
  onTemperatureChange,
  onWeakSignalChange,
}) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <section className={`demo-drawer ${isOpen ? 'drawer-open' : ''}`}>
      <button
        type="button"
        className="drawer-toggle"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((open) => !open)}
      >
        <span className="drawer-title-icon"><SlidersHorizontal size={17} /></span>
        <span className="drawer-heading">
          <strong>Live Demo Controls</strong>
          <small>Presenter Mode</small>
        </span>
        <ChevronDown className="drawer-chevron" size={19} />
      </button>
      {isOpen && (
        <div className="drawer-body">
          <SliderControl
            label="Current Soil Moisture"
            value={soilMoisture}
            min={15}
            max={75}
            unit="%"
            onChange={(value) => onSoilMoistureChange(Number(value))}
          />
          <SliderControl
            label="Tomorrow’s Rain Forecast"
            value={rainMm}
            min={0}
            max={25}
            unit="mm"
            onChange={(value) => onRainChange(Number(value))}
          />
          <SliderControl
            label="Ambient Temperature"
            value={tempC}
            min={12}
            max={38}
            unit="°C"
            onChange={(value) => onTemperatureChange(Number(value))}
          />
          <div className="signal-setting">
            <div className="signal-setting-icon"><WifiOff size={16} /></div>
            <div className="signal-setting-copy">
              <strong>Simulate Weak Signal</strong>
              <span>Switch to SMS mode</span>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={weakSignal}
              aria-label="Simulate Weak Signal (SMS Mode)"
              className={`toggle-switch ${weakSignal ? 'toggle-on' : ''}`}
              onClick={() => onWeakSignalChange(!weakSignal)}
            >
              <span />
            </button>
          </div>
        </div>
      )}
    </section>
  )
}

function SliderControl({ label, value, min, max, unit, onChange }) {
  const progress = ((value - min) / (max - min)) * 100

  return (
    <label className="slider-control">
      <span className="slider-label-row">
        <span>{label}</span>
        <strong>{value}{unit}</strong>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step="1"
        value={value}
        style={{ '--range-progress': `${progress}%` }}
        onChange={(event) => onChange(event.target.value)}
      />
      <span className="slider-range"><span>{min}{unit}</span><span>{max}{unit}</span></span>
    </label>
  )
}

export default DemoSimulatorDrawer
