import { useState } from 'react'
import { DAYS } from './plan.js'
import { Field } from './ui.jsx'

export default function AddSheet({ ex, onClose, onAdd }) {
  const cardio = ex.group === 'Cardio'
  const [days, setDays] = useState([])
  const [sets, setSets] = useState(cardio ? '' : '3')
  const [reps, setReps] = useState(cardio ? '5 km' : '8-12')
  const toggle = (i) => setDays((d) => (d.includes(i) ? d.filter((x) => x !== i) : [...d, i]))
  return (
    <div className="fixed inset-0 z-30 flex items-end bg-ink/40" onClick={onClose}>
      <div role="dialog" aria-label={'Add ' + ex.name} onClick={(e) => e.stopPropagation()}
        className="w-full border-t-4 border-sage bg-cream p-4 pb-[calc(1rem+env(safe-area-inset-bottom))]">
        <h2 className="mb-4 text-lg font-extrabold">Add {ex.name}</h2>
        <p className="mb-2 text-sm font-bold">Days</p>
        <div className="mb-4 grid grid-cols-7 gap-2">
          {DAYS.map((d, i) => (
            <button key={d} aria-pressed={days.includes(i)} onClick={() => toggle(i)}
              className={'h-12 border text-sm ' + (days.includes(i) ? 'border-sage bg-sage font-extrabold' : 'border-mist bg-white')}>
              {d}
            </button>
          ))}
        </div>
        <div className="mb-4 flex gap-2">
          {!cardio && <Field label="Sets" inputMode="numeric" value={sets} onChange={(e) => setSets(e.target.value)} />}
          <Field label={cardio ? 'Distance' : 'Reps'} value={reps} onChange={(e) => setReps(e.target.value)} />
        </div>
        <div className="flex gap-2">
          <button onClick={onClose} className="h-12 flex-1 border border-sage font-bold">Cancel</button>
          <button disabled={!days.length} onClick={() => onAdd(days, sets.trim(), reps.trim())}
            className="h-12 flex-[2] bg-sage font-extrabold disabled:opacity-40">
            {days.length ? `Add to ${days.length} day${days.length > 1 ? 's' : ''}` : 'Pick a day'}
          </button>
        </div>
      </div>
    </div>
  )
}
