import { useMemo, useState } from 'react'
import { GROUPS } from './data/data.js'
import ExImg from './ExImg.jsx'

function Chips({ options, value, onChange }) {
  return (
    <div className="no-bar -mx-4 flex gap-2 overflow-x-auto px-4 pb-2">
      {['All', ...options].map((o) => (
        <button key={o} onClick={() => onChange(o === 'All' ? '' : o)}
          className={'h-10 shrink-0 rounded-full border px-4 text-sm capitalize ' +
            ((value || 'All') === o
              ? 'border-[#0f6e7a] bg-[#0f6e7a] text-white'
              : 'border-stone-300 dark:border-stone-700')}>
          {o}
        </button>
      ))}
    </div>
  )
}

export default function Library({ items, status, retry, onOpen }) {
  const [q, setQ] = useState('')
  const [group, setGroup] = useState('')
  const [muscle, setMuscle] = useState('')
  const muscles = useMemo(() => [...new Set(items.flatMap((i) => i.primary))].sort(), [items])
  const list = items.filter((i) =>
    (!group || i.group === group) &&
    (!muscle || i.primary.includes(muscle)) &&
    (i.name + ' ' + i.primary.join(' ')).toLowerCase().includes(q.trim().toLowerCase()))

  if (status === 'loading') return <p className="p-4 text-stone-500">Loading exercises…</p>
  if (status === 'error')
    return (
      <div className="p-4">
        <p className="mb-3">Couldn't load exercises. Check your connection and try again.</p>
        <button onClick={retry} className="h-12 rounded-xl bg-[#0f6e7a] px-6 font-medium text-white">Retry</button>
      </div>
    )
  return (
    <div>
      <div className="sticky top-0 z-10 -mx-4 bg-stone-50 px-4 pt-1 dark:bg-stone-950">
        <input value={q} onChange={(e) => setQ(e.target.value)} type="search" placeholder="Search exercise or muscle"
          className="mb-2 h-12 w-full rounded-xl border border-stone-300 bg-white px-4 dark:border-stone-700 dark:bg-stone-900" />
        <Chips options={GROUPS} value={group} onChange={setGroup} />
        <Chips options={muscles} value={muscle} onChange={setMuscle} />
      </div>
      {list.length === 0 && <p className="py-8 text-center text-stone-500">No exercises match. Clear a filter or search.</p>}
      <ul className="space-y-3 pt-2">
        {list.map((i) => (
          <li key={i.id} className="flex items-center gap-3 rounded-xl border border-stone-200 p-2 dark:border-stone-800">
            <button onClick={() => onOpen(i.id)} className="flex min-w-0 flex-1 items-center gap-3 text-left">
              <ExImg images={i.images} name={i.name} className="h-20 w-20 shrink-0 rounded-lg" />
              <span className="min-w-0">
                <span className="block font-medium">{i.name}</span>
                <span className="block truncate text-sm capitalize text-stone-500">{i.primary.join(', ')}</span>
              </span>
            </button>
            <button disabled title="Plan builder arrives in the next phase"
              className="h-12 shrink-0 rounded-xl bg-stone-200 px-4 font-medium text-stone-400 dark:bg-stone-800">
              Add
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
