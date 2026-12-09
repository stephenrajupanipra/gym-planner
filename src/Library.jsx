import { useMemo, useState } from 'react'
import { GROUPS } from './data/data.js'
import ExImg from './ExImg.jsx'

function Chips({ options, value, onChange }) {
  return (
    <div className="no-bar -mx-4 flex gap-2 overflow-x-auto px-4 pb-2">
      {['All', ...options].map((o) => (
        <button key={o} onClick={() => onChange(o === 'All' ? '' : o)} aria-pressed={(value || 'All') === o}
          className={'h-10 shrink-0 border px-4 text-sm capitalize ' +
            ((value || 'All') === o ? 'border-sage bg-sage font-extrabold' : 'border-mist bg-white')}>
          {o}
        </button>
      ))}
    </div>
  )
}

export default function Library({ items, status, retry, onOpen, onAdd }) {
  const [q, setQ] = useState('')
  const [group, setGroup] = useState('')
  const [muscle, setMuscle] = useState('')
  const muscles = useMemo(() => [...new Set(items.flatMap((i) => i.primary))].sort(), [items])
  const list = items.filter((i) =>
    (!group || i.group === group) &&
    (!muscle || i.primary.includes(muscle)) &&
    (i.name + ' ' + i.primary.join(' ')).toLowerCase().includes(q.trim().toLowerCase()))

  if (status === 'loading') return <p className="py-4">Loading exercises…</p>
  if (status === 'error')
    return (
      <div className="space-y-4 py-4">
        <p>Couldn't load exercises. Check your connection and try again.</p>
        <button onClick={retry} className="h-12 bg-sage px-4 font-extrabold">Retry</button>
      </div>
    )
  return (
    <div>
      <div className="sticky top-0 z-10 -mx-4 bg-cream px-4 pb-2 pt-4">
        <input value={q} onChange={(e) => setQ(e.target.value)} type="search" placeholder="Search exercise or muscle"
          className="mb-2 h-12 w-full border border-mist bg-white px-2 text-base" />
        <Chips options={GROUPS} value={group} onChange={setGroup} />
        <Chips options={muscles} value={muscle} onChange={setMuscle} />
      </div>
      {list.length === 0 && <p className="py-4 text-center">No exercises match. Clear a filter or search.</p>}
      <ul className="space-y-2 pb-20">
        {list.map((i) => (
          <li key={i.id} className="flex items-center gap-2 border border-mist bg-white p-2">
            <button onClick={() => onOpen(i.id)} className="flex min-w-0 flex-1 items-center gap-2 text-left">
              <ExImg images={i.images} name={i.name} className="h-20 w-20 shrink-0" />
              <span className="min-w-0">
                <span className="block font-extrabold">{i.name}</span>
                <span className="block truncate text-sm capitalize">{i.primary.join(', ')}</span>
              </span>
            </button>
            <button onClick={() => onAdd(i)} aria-label={'Add ' + i.name}
              className="h-12 shrink-0 bg-sage px-4 font-extrabold">
              Add
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
