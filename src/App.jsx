import { useEffect, useRef, useState } from 'react'
import Header from './components/Header.jsx'
import WaterDecisionCard from './components/WaterDecisionCard.jsx'
import SoilDepthPanel from './components/SoilDepthPanel.jsx'
import WeatherForecastBar from './components/WeatherForecastBar.jsx'
import DemoSimulatorDrawer from './components/DemoSimulatorDrawer.jsx'
import { mockFields } from './data/mockFields.js'
import { calculateIrrigation } from './utils/aiCalculator.js'
import './App.css'

function App() {
  const [selectedFieldId, setSelectedFieldId] = useState(mockFields[0].id)
  const [soilMoisture, setSoilMoisture] = useState(mockFields[0].soilMoisture)
  const [rainMm, setRainMm] = useState(mockFields[0].rainMm)
  const [tempC, setTempC] = useState(mockFields[0].tempC)
  const [weakSignal, setWeakSignal] = useState(false)
  const [isWatering, setIsWatering] = useState(false)
  const timeoutRef = useRef(null)
  const selectedField = mockFields.find((field) => field.id === selectedFieldId)
  const recommendation = calculateIrrigation(
    soilMoisture,
    selectedField.targetMoisture,
    rainMm,
    tempC,
  )

  useEffect(() => () => window.clearTimeout(timeoutRef.current), [])

  function selectField(fieldId) {
    const field = mockFields.find((item) => item.id === fieldId)
    if (!field) return
    window.clearTimeout(timeoutRef.current)
    setIsWatering(false)
    setSelectedFieldId(fieldId)
    setSoilMoisture(field.soilMoisture)
    setRainMm(field.rainMm)
    setTempC(field.tempC)
  }

  function startWatering() {
    if (recommendation.liters <= 0 || isWatering) return
    setIsWatering(true)
    timeoutRef.current = window.setTimeout(() => {
      setSoilMoisture(selectedField.targetMoisture)
      setIsWatering(false)
    }, 3600)
  }

  return (
    <main className="app-backdrop">
      <section className="phone-shell" aria-label="Tsveti irrigation assistant">
        <div className="phone-screen">
          <Header
            fields={mockFields}
            selectedField={selectedField}
            onFieldChange={selectField}
            offline={weakSignal}
            onConnectionToggle={() => setWeakSignal((value) => !value)}
          />
          <div className="dashboard-content">
            <div className="welcome-row">
              <div>
                <p className="eyebrow">FIELD CHECK · TODAY</p>
                <h1>Good morning, Giorgi</h1>
              </div>
              <div className="avatar" aria-label="Giorgi">G</div>
            </div>
            <p className="field-subtitle">{selectedField.subtitle}</p>
            <WaterDecisionCard
              liters={recommendation.liters}
              reason={recommendation.reason}
              isWatering={isWatering}
              onWater={startWatering}
            />
            <SoilDepthPanel
              moisture={soilMoisture}
              targetMoisture={selectedField.targetMoisture}
            />
            <WeatherForecastBar
              rainProbability={selectedField.rainProbability(rainMm)}
              rainMm={rainMm}
              tempC={tempC}
              humidity={selectedField.humidity}
            />
            <div className="bottom-note">
              <span className="live-dot" />
              Last synced just now <span className="note-divider">·</span> 3 sensors active
            </div>
          </div>
          <DemoSimulatorDrawer
            soilMoisture={soilMoisture}
            rainMm={rainMm}
            tempC={tempC}
            weakSignal={weakSignal}
            onSoilMoistureChange={setSoilMoisture}
            onRainChange={setRainMm}
            onTemperatureChange={setTempC}
            onWeakSignalChange={setWeakSignal}
          />
        </div>
      </section>
      <p className="presentation-caption">SMART IRRIGATION · PRESENTER DEMO</p>
    </main>
  )
}

export default App
