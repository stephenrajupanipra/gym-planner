import { ytUrl } from './data/data.js'
import ExImg from './ExImg.jsx'

export default function Detail({ item, onBack }) {
  return (
    <div className="pb-6">
      <button onClick={onBack} className="mb-2 h-12 pr-4 font-medium text-[#0f6e7a] dark:text-teal-300">← Back</button>
      <ExImg images={item.images} name={item.name} className="mb-4 aspect-[4/3] w-full rounded-xl" />
      <h2 className="text-2xl font-semibold">{item.name}</h2>
      <p className="mb-3 text-sm text-stone-500">{item.group} · {item.equipment}</p>
      <p className="mb-4 rounded-xl bg-teal-50 p-3 dark:bg-teal-950">{item.benefits}</p>
      <p className="capitalize"><b>Primary:</b> {item.primary.join(', ') || '-'}</p>
      <p className="mb-4 capitalize"><b>Secondary:</b> {item.secondary.join(', ') || '-'}</p>
      <h3 className="mb-1 font-semibold">How to do it</h3>
      <ol className="mb-5 list-decimal space-y-2 pl-5">
        {item.steps.map((s, k) => <li key={k}>{s}</li>)}
      </ol>
      <a href={ytUrl(item)} target="_blank" rel="noreferrer"
        className="mb-3 flex h-12 items-center justify-center rounded-xl border border-stone-300 font-medium dark:border-stone-700">
        Watch form on YouTube
      </a>
      <button disabled className="h-12 w-full rounded-xl bg-stone-200 font-medium text-stone-400 dark:bg-stone-800">
        Add to plan (next phase)
      </button>
    </div>
  )
}
