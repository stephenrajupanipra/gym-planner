import { useEffect, useState } from 'react'

const TABS = [
  { id: 'library', label: 'Library' },
  { id: 'plan', label: 'Plan' }
]

function useOnline() {
  const [online, setOnline] = useState(navigator.onLine)
  useEffect(() => {
    const on = () => setOnline(true)
    const off = () => setOnline(false)
    window.addEventListener('online', on)
    window.addEventListener('offline', off)
    return () => {
      window.removeEventListener('online', on)
      window.removeEventListener('offline', off)
    }
  }, [])
  return online
}

function useInstall() {
  const [prompt, setPrompt] = useState(null)
  const installed = window.matchMedia('(display-mode: standalone)').matches
  useEffect(() => {
    const handler = (e) => {
      e.preventDefault()
      setPrompt(e)
    }
    window.addEventListener('beforeinstallprompt', handler)
    return () => window.removeEventListener('beforeinstallprompt', handler)
  }, [])
  const install = async () => {
    if (!prompt) return
    prompt.prompt()
    await prompt.userChoice
    setPrompt(null)
  }
  return { installed, canInstall: !!prompt, install }
}

export default function App() {
  const [tab, setTab] = useState('library')
  const online = useOnline()
  const { installed, canInstall, install } = useInstall()

  return (
    <div className="flex h-full flex-col bg-stone-50 text-stone-900 dark:bg-stone-950 dark:text-stone-100">
      <header className="flex items-center justify-between bg-[#0f6e7a] px-4 pb-3 pt-[calc(0.75rem+env(safe-area-inset-top))] text-white">
        <h1 className="text-xl font-semibold">Gym Planner</h1>
        <span className="rounded-full bg-white/20 px-3 py-1 text-sm">
          {online ? 'Online' : 'Offline'}
        </span>
      </header>

      <main className="flex-1 overflow-y-auto p-4">
        <h2 className="mb-2 text-lg font-semibold">
          {tab === 'library' ? 'Exercise library' : 'Weekly plan'}
        </h2>
        <p className="mb-4 text-stone-600 dark:text-stone-400">
          {tab === 'library'
            ? 'Coming in the next phase.'
            : 'Coming in a later phase.'}
        </p>

        <div className="rounded-xl border border-stone-200 p-4 dark:border-stone-800">
          <p className="mb-3 font-medium">App status</p>
          <ul className="mb-3 space-y-1 text-sm text-stone-600 dark:text-stone-400">
            <li>Installed: {installed ? 'yes' : 'no'}</li>
            <li>Offline shell: ready after first load</li>
          </ul>
          {canInstall && (
            <button
              onClick={install}
              className="h-12 w-full rounded-xl bg-[#0f6e7a] font-medium text-white active:opacity-80"
            >
              Install app
            </button>
          )}
        </div>
      </main>

      <nav className="grid grid-cols-2 border-t border-stone-200 bg-white pb-[env(safe-area-inset-bottom)] dark:border-stone-800 dark:bg-stone-900">
        {TABS.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={
              'h-14 text-base font-medium ' +
              (tab === t.id
                ? 'text-[#0f6e7a] dark:text-teal-300'
                : 'text-stone-500')
            }
          >
            {t.label}
          </button>
        ))}
      </nav>
    </div>
  )
}
