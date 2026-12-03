import { ChevronDown, Droplets, Radio, SignalZero } from 'lucide-react'

function Header({ fields, selectedField, onFieldChange, offline, onConnectionToggle }) {
  return (
    <header className="app-header">
      <div className="brand-row">
        <div className="brand-mark"><Droplets size={21} strokeWidth={2.7} /></div>
        <span className="brand-name">tsveti<span>.</span></span>
        <button
          type="button"
          className={`connection-badge ${offline ? 'connection-offline' : ''}`}
          onClick={onConnectionToggle}
          aria-label={`Connection status: ${offline ? 'Offline / SMS Fallback' : 'LoRaWAN Online'}. Toggle status`}
        >
          {offline ? <SignalZero size={13} /> : <Radio size={13} />}
          {offline ? 'Offline / SMS Fallback' : 'LoRaWAN Online'}
        </button>
      </div>
      <label className="field-select-wrap">
        <span className="sr-only">Choose a field</span>
        <select value={selectedField.id} onChange={(event) => onFieldChange(event.target.value)}>
          {fields.map((field) => (
            <option key={field.id} value={field.id}>{field.name}</option>
          ))}
        </select>
        <ChevronDown className="field-select-chevron" size={16} aria-hidden="true" />
      </label>
    </header>
  )
}

export default Header
