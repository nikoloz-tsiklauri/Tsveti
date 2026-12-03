import { Check, Droplet, Droplets, Sparkles } from 'lucide-react'

function WaterDecisionCard({ liters, reason, isWatering, onWater }) {
  const shouldWater = liters > 0

  return (
    <section className={`decision-card ${!shouldWater ? 'decision-skip' : ''}`} aria-live="polite">
      <div className="decision-card-top">
        <span className="ai-label"><Sparkles size={13} /> AI WATER PLAN</span>
        <span className="today-label">TODAY</span>
      </div>
      <p className="decision-kicker">{isWatering ? 'Watering in progress' : 'Recommended for this field'}</p>
      <div className="recommendation-value">
        {isWatering ? 'Watering…' : shouldWater ? `${liters.toFixed(1)} Liters` : 'Skip Today'}
      </div>
      <p className="decision-reason">{reason}</p>
      <button
        type="button"
        className={`water-button ${isWatering ? 'watering-active' : ''}`}
        disabled={!shouldWater || isWatering}
        onClick={onWater}
      >
        {isWatering ? <><Droplets size={19} className="water-button-icon" /> Watering field</> :
          shouldWater ? <><Droplet size={19} fill="currentColor" /> Water Now</> :
            <><Check size={18} /> Field is on track</>}
      </button>
      {isWatering && (
        <div className="watering-progress" role="progressbar" aria-label="Watering progress">
          <span />
        </div>
      )}
      {!isWatering && shouldWater && <p className="zone-hint">Estimated amount per plant zone</p>}
    </section>
  )
}

export default WaterDecisionCard
