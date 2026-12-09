import { useEffect, useMemo, useRef, useState } from 'react'
import { useLibrary } from './data/data.js'
import { usePlan, DAYS } from './plan.js'
import Library from './Library.jsx'
import Detail from './Detail.jsx'
import Plan from './Plan.jsx'
import AddSheet from './AddSheet.jsx'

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
  const [sheet, setSheet] = useState(null)
  const [toast, setToast] = useState(null)
  const timer = useRef()
  const online = useOnline()
  const install = useInstall()
  const lib = useLibrary()
  const P = usePlan()
  const byId = useMemo(() => new Map(lib.items.map((i) => [i.id, i])), [lib.items])
  const item = byId.get(detail)

  useEffect(() => {
    const f = () => setDetail(null)
    addEventListener('popstate', f)
    return () => removeEventListener('popstate', f)
  }, [])
  const open = (id) => { history.pushState({}, ''); setDetail(id) }
  const notify = (msg, action) => {
    clearTimeout(timer.current)
    setToast({ msg, action })
    timer.current = setTimeout(() => setToast(null), 4000)
  }
  const doAdd = (days, sets, reps) => {
    P.add(sheet.id, days, sets, reps)
    notify('Added to ' + days.map((i) => DAYS[i]).join(', '))
    setSheet(null)
  }
  const showBar = tab === 'library' && !item

  return (
    <div className="flex h-full flex-col bg-cream text-ink">
      <header className="flex items-center justify-between gap-2 bg-sage px-4 pb-2 pt-[calc(0.5rem+env(safe-area-inset-top))]">
        <h1 className="text-xl font-extrabold">Gym Planner</h1>
        <div className="flex items-center gap-2">
          {install && <button onClick={install} className="h-10 bg-cream px-4 text-sm font-extrabold">Install</button>}
          <span className="bg-mist px-2 py-1 text-sm font-bold">{online ? 'Online' : 'Offline'}</span>
        </div>
      </header>

      <main className="flex-1 overflow-y-auto px-4 pb-4">
        <div className={tab === 'library' && !item ? '' : 'hidden'}>
          <Library {...lib} onOpen={open} onAdd={setSheet} />
        </div>
        {tab === 'library' && item && <Detail item={item} onBack={() => history.back()} onAdd={setSheet} />}
        {tab === 'plan' && <Plan P={P} byId={byId} notify={notify} goLibrary={() => setTab('library')} />}
      </main>

      {showBar && (
        <button onClick={() => setTab('plan')}
          className="fixed inset-x-4 bottom-[calc(3.5rem+env(safe-area-inset-bottom)+1rem)] z-20 flex h-12 items-center justify-between bg-ink px-4 font-extrabold text-cream">
          <span>Plan ({P.total})</span><span>View →</span>
        </button>
      )}

      {toast && (
        <div role="status" className="fixed inset-x-4 top-[calc(4rem+env(safe-area-inset-top))] z-40 flex items-center justify-between gap-2 bg-ink pl-4 text-cream">
          <span className="py-2 font-bold">{toast.msg}</span>
          {toast.action && (
            <button onClick={() => { toast.action.run(); setToast(null) }} className="h-12 px-4 font-extrabold underline">
              {toast.action.label}
            </button>
          )}
        </div>
      )}

      {sheet && <AddSheet ex={sheet} onClose={() => setSheet(null)} onAdd={doAdd} />}

      <nav className="grid grid-cols-2 gap-2 border-t border-mist bg-cream p-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))]">
        {[['library', 'Library'], ['plan', 'Plan']].map(([id, label]) => (
          <button key={id} aria-current={tab === id} onClick={() => { setTab(id); setDetail(null) }}
            className={'h-12 ' + (tab === id ? 'bg-mist font-extrabold' : 'font-bold')}>
            {label}
          </button>
        ))}
      </nav>
    </div>
  )
}
