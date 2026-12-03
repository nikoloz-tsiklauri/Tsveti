import { CloudRain, Droplets, Thermometer, Wind } from 'lucide-react'

function WeatherForecastBar({ rainProbability, rainMm, tempC, humidity }) {
  const items = [
    { icon: CloudRain, label: 'RAIN CHANCE', value: `${rainProbability}%` },
    { icon: Droplets, label: 'EXPECTED RAIN', value: `${rainMm} mm` },
    { icon: Thermometer, label: 'TEMPERATURE', value: `${tempC}°C` },
    { icon: Wind, label: 'HUMIDITY', value: `${humidity}%` },
  ]

  return (
    <section className="surface-card weather-card" aria-label="Tomorrow's weather forecast">
      <div className="weather-title">
        <div>
          <p className="eyebrow">TOMORROW’S FORECAST</p>
          <h2>Weather outlook</h2>
        </div>
        <span className="weather-day">TOMORROW</span>
      </div>
      <div className="weather-grid">
        {items.map(({ icon: Icon, label, value }) => (
          <div className="weather-metric" key={label}>
            <Icon size={15} aria-hidden="true" />
            <span className="weather-metric-label">{label}</span>
            <strong>{value}</strong>
          </div>
        ))}
      </div>
    </section>
  )
}

export default WeatherForecastBar
