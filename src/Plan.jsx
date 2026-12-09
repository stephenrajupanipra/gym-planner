import { useState } from 'react'
import { DAYS } from './plan.js'
import { Field } from './ui.jsx'

const btn = 'h-12 border border-mist bg-white font-bold disabled:opacity-40'

export default function Plan({ P, byId, notify, goLibrary }) {
  const [d, setD] = useState((new Date().getDay() + 6) % 7)
  const day = P.plan.days[d]
  const name = (i) => byId.get(i.exId)?.name ?? i.exId

  const remove = (item) => {
    const idx = day.items.findIndex((x) => x.uid === item.uid)
    P.remove(d, item.uid)
    notify('Removed ' + name(item), { label: 'Undo', run: () => P.insert(d, idx, item) })
  }
  const exportPlan = () => {
    const a = document.createElement('a')
    a.href = URL.createObjectURL(new Blob([JSON.stringify(P.plan, null, 1)], { type: 'application/json' }))
    a.download = 'gym-plan.json'
    a.click()
    setTimeout(() => URL.revokeObjectURL(a.href), 1000)
  }
  const importPlan = async (e) => {
    const f = e.target.files[0]
    e.target.value = ''
    if (!f || !confirm('Replace your current plan with this file?')) return
    try { notify(P.load(JSON.parse(await f.text())) ? 'Plan imported' : 'That file is not a valid plan') }
    catch { notify('Could not read that file') }
  }

  return (
    <div className="space-y-4 pt-4">
      <div className="grid grid-cols-7 gap-2">
        {DAYS.map((n, i) => (
          <button key={n} onClick={() => setD(i)} aria-pressed={d === i}
            className={'flex h-12 flex-col items-center justify-center border ' +
              (d === i ? 'border-sage bg-sage font-extrabold' : 'border-mist bg-white')}>
            <span className="text-sm">{n}</span>
            <span className="text-xs">{P.plan.days[i].rest ? 'Rest' : P.plan.days[i].items.length}</span>
          </button>
        ))}
      </div>

      <div className="flex items-end gap-2">
        <Field label="Day label" placeholder="e.g. Push" value={day.label} onChange={(e) => P.label(d, e.target.value)} />
        <button aria-pressed={day.rest} onClick={() => P.rest(d, !day.rest)}
          className={'h-12 shrink-0 border px-4 font-bold ' + (day.rest ? 'border-blush bg-blush' : 'border-mist bg-white')}>
          Rest day
        </button>
      </div>

      {day.rest ? (
        <p className="bg-blush p-4 font-bold">Rest day. Recovery is part of the plan.</p>
      ) : day.items.length === 0 ? (
        <p className="border border-mist bg-white p-4">No exercises yet. Add some from the library.</p>
      ) : (
        <ul className="space-y-4">
          {day.items.map((it, k) => {
            const cardio = byId.get(it.exId)?.group === 'Cardio'
            return (
              <li key={it.uid} className="space-y-2 border border-mist bg-white p-2">
                <div className="flex items-center gap-2">
                  <span className="min-w-0 flex-1 font-extrabold">{name(it)}</span>
                  <button aria-label="Move up" disabled={k === 0} onClick={() => P.move(d, it.uid, -1)} className={btn + ' w-12'}>↑</button>
                  <button aria-label="Move down" disabled={k === day.items.length - 1} onClick={() => P.move(d, it.uid, 1)} className={btn + ' w-12'}>↓</button>
                  <button aria-label={'Remove ' + name(it)} onClick={() => remove(it)} className={btn + ' w-12'}>✕</button>
                </div>
                <div className="flex gap-2">
                  {!cardio && <Field label="Sets" inputMode="numeric" value={it.sets} onChange={(e) => P.edit(d, it.uid, { sets: e.target.value })} />}
                  <Field label={cardio ? 'Distance' : 'Reps'} value={it.reps} onChange={(e) => P.edit(d, it.uid, { reps: e.target.value })} />
                </div>
                <Field label="Note" placeholder="Optional" value={it.note} onChange={(e) => P.edit(d, it.uid, { note: e.target.value })} />
              </li>
            )
          })}
        </ul>
      )}

      <button onClick={goLibrary} className="h-12 w-full bg-sage font-extrabold">+ Add exercises</button>

      <section className="space-y-2 border-t border-mist pt-4">
        <h2 className="font-extrabold">Backup</h2>
        <div className="grid grid-cols-3 gap-2">
          <button onClick={exportPlan} className={btn}>Export</button>
          <label className={btn + ' flex cursor-pointer items-center justify-center'}>
            Import
            <input type="file" accept=".json,application/json" onChange={importPlan} className="sr-only" />
          </label>
          <button onClick={() => confirm('Reset to the default plan? Your changes will be lost.') && (P.reset(), notify('Plan reset'))} className={btn}>Reset</button>
        </div>
      </section>
    </div>
  )
}
