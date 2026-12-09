import { ytUrl } from './data/data.js'
import ExImg from './ExImg.jsx'

export default function Detail({ item, onBack, onAdd }) {
  return (
    <div className="space-y-4 pb-4 pt-4">
      <button onClick={onBack} className="h-12 font-bold">← Back</button>
      <ExImg images={item.images} name={item.name} className="aspect-[4/3] w-full" />
      <div>
        <h2 className="text-2xl font-extrabold">{item.name}</h2>
        <p className="text-sm">{item.group} · {item.equipment}</p>
      </div>
      <p className="bg-blush p-4">{item.benefits}</p>
      <div className="capitalize">
        <p><b>Primary:</b> {item.primary.join(', ') || '-'}</p>
        <p><b>Secondary:</b> {item.secondary.join(', ') || '-'}</p>
      </div>
      <div>
        <h3 className="mb-2 font-extrabold">How to do it</h3>
        <ol className="list-decimal space-y-2 pl-4">{item.steps.map((s, k) => <li key={k}>{s}</li>)}</ol>
      </div>
      <a href={ytUrl(item)} target="_blank" rel="noreferrer"
        className="flex h-12 items-center justify-center border border-sage font-bold">Watch form on YouTube</a>
      <button onClick={() => onAdd(item)} className="h-12 w-full bg-sage font-extrabold">Add to plan</button>
    </div>
  )
}
