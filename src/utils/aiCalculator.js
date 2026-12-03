export function calculateIrrigation(soilMoisture, targetMoisture, rainMm, tempC) {
  if (rainMm >= 8) {
    return {
      liters: 0,
      reason: `Soil at ${soilMoisture}%, ${rainMm} mm rain forecast tomorrow — skip watering.`,
    }
  }

  if (soilMoisture >= targetMoisture) {
    return {
      liters: 0,
      reason: `Optimal moisture (${soilMoisture}%) reached — no watering needed.`,
    }
  }

  const liters = Math.round(
    ((targetMoisture - soilMoisture) * 0.18 + (tempC > 25 ? 0.4 : 0)) * 10,
  ) / 10

  return {
    liters,
    reason: `Soil at ${soilMoisture}%, ${rainMm} mm rain forecast tomorrow.`,
  }
}
