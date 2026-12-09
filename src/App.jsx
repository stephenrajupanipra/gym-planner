import { useEffect, useState } from 'react'
import { useLibrary } from './data/data.js'
import Library from './Library.jsx'
import Detail from './Detail.jsx'

const TABS = [{ id: 'library', label: 'Library' }, { id: 'plan', label: 'Plan' }]

function useOnline() {
  const [on, setOn] = useState(navigator.onLine)
  useEffect(() => {
    const u = () => setOn(navigator.onLine)
    addEventListener('online', u); addEventListener('offline', u)
    return () => { removeEventListener('online', u); removeEventListener('offline', u) }
  }, [])
  return on
}

function useInstall() {
  const [p, setP] = useState(null)
  useEffect(() => {
    const h = (e) => { e.preventDefault(); setP(e) }
    addEventListener('beforeinstallprompt', h)
    return () => removeEventListener('beforeinstallprompt', h)
  }, [])
  return p && (async () => { p.prompt(); await p.userChoice; setP(null) })
}

export default function App() {
  const [tab, setTab] = useState('library')
  const [detail, setDetail] = useState(null)
  const online = useOnline()
  const install = useInstall()
  const lib = useLibrary()
  const item = lib.items.find((i) => i.id === detail)

  useEffect(() => {
    const f = () => setDetail(null)
    addEventListener('popstate', f)
    return () => removeEventListener('popstate', f)
  }, [])
  const open = (id) => { history.pushState({}, ''); setDetail(id) }

  return (
    <div className="flex h-full flex-col bg-stone-50 text-stone-900 dark:bg-stone-950 dark:text-stone-100">
      <header className="flex items-center justify-between bg-[#0f6e7a] px-4 pb-3 pt-[calc(0.75rem+env(safe-area-inset-top))] text-white">
        <h1 className="text-xl font-semibold">Gym Planner</h1>
        <div className="flex items-center gap-2">
          {install && <button onClick={install} className="h-9 rounded-full bg-white px-3 text-sm font-medium text-[#0f6e7a]">Install</button>}
          <span className="rounded-full bg-white/20 px-3 py-1 text-sm">{online ? 'Online' : 'Offline'}</span>
        </div>
      </header>
      <main className="flex-1 overflow-y-auto px-4 pb-4">
        <div className={tab === 'library' && !item ? '' : 'hidden'}>
          <Library {...lib} onOpen={open} />
        </div>
        {tab === 'library' && item && <Detail item={item} onBack={() => history.back()} />}
        {tab === 'plan' && <p className="py-6 text-stone-500">Plan builder arrives in the next phase.</p>}
      </main>
      <nav className="grid grid-cols-2 border-t border-stone-200 bg-white pb-[env(safe-area-inset-bottom)] dark:border-stone-800 dark:bg-stone-900">
        {TABS.map((t) => (
          <button key={t.id} onClick={() => { setTab(t.id); setDetail(null) }}
            className={'h-14 text-base font-medium ' + (tab === t.id ? 'text-[#0f6e7a] dark:text-teal-300' : 'text-stone-500')}>
            {t.label}
          </button>
        ))}
      </nav>
    </div>
  )
}
