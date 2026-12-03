# Tsveti

Tsveti is a mobile-first smart irrigation demo for farmer Giorgi. It includes a
deterministic irrigation recommendation, three soil-depth readings, a compact
weather outlook, and presenter controls for simulating field and signal changes.

## Run locally

```sh
npm install
npm run dev
```

## Demo interactions

- Switch between the greenhouse tomato and Rkatsiteli vineyard fields.
- Open **Live Demo Controls** to adjust moisture, forecast rain, temperature,
  and signal status.
- Use **Water Now** to simulate watering; the shallow-zone moisture updates to
  the target when the progress animation completes.
- Rain forecasts of 8 mm or more skip watering. Otherwise, moisture at or above
  the target also skips watering; remaining recommendations use a deterministic
  deficit-and-temperature calculation.

Run `npm run build` for a production build and `npm run lint` for Oxlint.
